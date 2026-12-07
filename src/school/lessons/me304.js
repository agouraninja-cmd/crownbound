// ME 304 — Mechatronics. Professor Aylin Demirtas, the Machine Shop (the
// Foundry). Sensors, actuators and drivers, the microcontroller, and the
// feedback loop that holds a speed: where machines meet electronics and code.
// Its stations: 0 the demonstration table (a potentiometer and voltmeter; three
// motors on a board; a fan thermostat), 1 the lathe (Hollis's spindle with an
// encoder, held at a speed by a loop). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'me304-1',
    title: 'Sensors: Turning Motion into a Signal',
    minutes: 13,
    goals: [
      'Explain how a sensor turns a physical quantity into a voltage',
      'Convert an analog-to-digital reading into a voltage',
      'Turn encoder counts into a shaft speed in rpm',
    ],
    steps: [
      {
        say: "Welcome back to the Machine Shop. Today a machine learns to feel. I'm Professor Demirtas, and this is the part of engineering I love most.",
        board: {
          title: 'ME 304 · Lesson 1: Sensors',
          lines: [
            'Sense → decide → act, over and over',
            'Sensor: a physical quantity in, a voltage out',
            'Controller: reads the voltage as a number',
            'Actuator: turns the decision into motion',
            'Today: the senses. Next: the muscles.',
          ],
        },
      },
      { say: "Think of cruise control. A sensor measures speed, a computer compares it with your setting, a motor moves the throttle. That is this whole class." },
      {
        say: "A sensor turns something physical, like angle, speed or heat, into an electrical signal a computer can read. Usually, a voltage.",
        board: {
          title: 'Common sensors',
          lines: [
            'Potentiometer: shaft angle → voltage',
            'Encoder: shaft turning → a train of pulses',
            'Hall sensor: a magnet passing → a pulse',
            'Thermistor: temperature → resistance',
            'Strain gauge: stretch → a tiny resistance change',
          ],
        },
      },
      {
        say: "The simplest is a potentiometer: a resistor track with a sliding contact, the wiper. Put 5 volts on one end, ground on the other.",
        board: {
          title: 'The potentiometer as a voltage divider',
          lines: [
            'Wires: 5 V · ground · wiper to an analog pin',
            'Vout = 5 V × (fraction of the way from the ground end)',
            'Wiper 50% of the way → 2.5 V',
            'Wiper 75% of the way → 3.75 V',
            'The knob’s total resistance does not change this',
          ],
        },
      },
      { say: "Wiring takes three wires: one outer pin to 5 volts, the other to ground, the middle pin to an analog input. Turn the knob and that input moves." },
      {
        check: {
          ask: 'A potentiometer has 5 V across it. You turn the wiper to 20% of the way up from the ground end. About what voltage is on the wiper?',
          replies: ['1.0 V', '2.0 V', '4.0 V', '0.2 V'],
          right: 0,
          why: 'The wiper voltage is the fraction of the way times the supply: 0.20 × 5 V = 1.0 V. The knob’s resistance value cancels out; only the position matters.',
        },
      },
      { say: "The controller cannot read volts. It reads numbers. An analog-to-digital converter, an ADC, chops the voltage into steps and reports the step." },
      {
        say: 'A common small board has a 10-bit ADC. Ten bits is 1,024 steps, numbered 0 to 1,023. With a 5-volt reference, 0 V reads 0 and 5 V reads 1,023.',
        board: {
          title: 'Reading the ADC',
          lines: [
            'reading = 1023 × Vin ÷ 5 V',
            'Vin = reading × 5 V ÷ 1023',
            'One step ≈ 5 ÷ 1024 ≈ 4.9 mV (the resolution)',
            'Example: reading 307 → 307 × 5 ÷ 1023 = 1.50 V',
            '10 bits = 2¹⁰ = 1024 steps',
          ],
        },
      },
      { say: "That 4.9 millivolts is the resolution: the smallest change the ADC can see. Remember it before you promise anyone precision." },
      {
        check: {
          ask: 'A 10-bit ADC with a 5 V reference gives a reading of 818. About what voltage is that?',
          replies: ['About 0.8 V', 'About 1.6 V', 'About 4.0 V', 'About 5.0 V'],
          right: 2,
          why: '818 × 5 ÷ 1023 ≈ 4.0 V. A quick check: 818 is about four-fifths of 1023, and four-fifths of 5 V is 4 V.',
        },
      },
      { say: "Every sensor has a spec sheet. Range is the most and least it can measure. Resolution is its smallest change. Accuracy is closeness to true." },
      { say: "Noise is random jitter on the reading. Response time is how fast it follows a change. Readings wobble a count or two, so we often average." },
      { say: "Time to see one work. At the demonstration table I have a potentiometer, a voltmeter on the wiper, and the number the controller sees." },
      {
        lab: {
          title: 'From a knob to a number',
          at: 0,
          intro: 'Come over to the demonstration table. A potentiometer is wired to a board, with a voltmeter on the wiper and a display of the ADC reading.',
          steps: [
            {
              do: 'Turn the knob fully counterclockwise',
              see: 'The voltmeter reads 0.00 V, and the display shows an ADC reading of 0. The wiper is sitting at the ground end of the track.',
            },
            {
              do: 'Turn it to the middle',
              see: 'The voltmeter reads about 2.50 V, and the display shows about 512. Half the voltage, half the steps.',
            },
            {
              do: 'Turn it fully clockwise',
              see: 'The voltmeter reads 5.00 V and the display shows 1023, the top of the scale. No voltage can read higher. The converter has run out of steps.',
            },
            {
              do: 'Predict a reading',
              ask: 'You set the knob 60% of the way round. About what reading do you expect on the display?',
              replies: ['About 614', 'About 300', 'About 1023', 'About 60'],
              right: 0,
              why: 'The reading scales with the knob: 0.60 × 1023 ≈ 614. The 60 would be the percentage, not the count of steps.',
            },
          ],
          record: 'In your own words: what does the ADC do, and why can the controller not read the knob’s voltage directly?',
          after: 'That is a sensor chain: knob, voltage, number. Almost every sensor in every machine ends this way.',
        },
      },
      { say: "Now motion. Machines need to know how fast a shaft turns. The workhorse is the rotary encoder: a slotted disk, a light beam and a detector." },
      {
        say: 'As the disk turns, each slot lets the light through once. The detector sees a pulse. Count the pulses and you know how far the shaft has turned.',
        board: {
          title: 'The rotary encoder',
          lines: [
            'Sheets differ: PPR is cycles, CPR counts all four edges',
            'Each slot passing = one pulse',
            'PPR = pulses per revolution (a spec on the sheet)',
            'Two channels, A and B, a quarter-slot apart',
            'Which channel leads tells you the direction',
          ],
        },
      },
      { say: "Counting every edge of both channels gives four counts per pulse. A 600 PPR encoder then gives 2,400 counts a turn: 0.15 degrees each." },
      {
        say: 'Speed is just counts in a short window of time. Divide by the counts in a revolution, divide by the time, and multiply by 60 for rpm.',
        board: {
          title: 'Encoder counts → speed',
          lines: [
            'revolutions = counts ÷ counts per revolution',
            'rev/s = revolutions ÷ time in seconds',
            'rpm = rev/s × 60',
            'Example: 2400 counts/rev, 1200 counts in 0.5 s',
            '= 0.5 rev in 0.5 s = 1 rev/s = 60 rpm',
          ],
        },
      },
      {
        check: {
          ask: 'An encoder gives 2,000 counts per revolution. The shaft turns a quarter turn. How many counts does the controller see?',
          replies: ['2,000 counts', '500 counts', '250 counts', '8,000 counts'],
          right: 1,
          why: 'A quarter turn is one-fourth of a revolution: 2,000 ÷ 4 = 500 counts. The counts per revolution is only the count for a full turn.',
        },
      },
      {
        solve: {
          title: 'How fast is the shaft turning?',
          prompt: 'A 600 PPR encoder is read with all four edges counted, so 2,400 counts per revolution. In a window of 0.1 s the controller counts 480. What is the shaft speed?',
          answer: 120,
          tolerance: 0.5,
          unit: 'rpm',
          hints: [
            'Revolutions in the window: 480 ÷ 2,400 = ?',
            'That is 0.2 rev in 0.1 s. Divide by 0.1 to get revolutions per second, then multiply by 60.',
          ],
          solution: '480 ÷ 2400 = 0.2 rev. 0.2 rev ÷ 0.1 s = 2 rev/s. 2 × 60 = 120 rpm.',
          after: 'A hundred and twenty rpm, from nothing but a count and a clock. Speed is always a count over a time.',
        },
      },
      {
        explain: {
          ask: 'In your own words: an ADC reading of 512 does not mean 512 volts. What does it mean?',
          look: ['step', '1023', 'fraction', 'reference', 'volts'],
          model: 'It is a step number from 0 to 1023. 512 is about half of the range, so with a 5 V reference it means about 2.5 V. The ADC reports which step the voltage falls in, not the voltage itself.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole front end of a machine: a physical thing, a voltage, a number. Next time we build the muscles.' },
    ],
    recap: [
      'A sensor turns a physical quantity into a voltage; an ADC turns that voltage into a number.',
      'A 10-bit ADC has 1,024 steps. With a 5 V reference, voltage = reading × 5 ÷ 1023, and one step is about 4.9 mV.',
      'A quadrature encoder gives pulses and direction. Counts per revolution = 4 × PPR when every edge is counted.',
      'Speed is counts ÷ counts per revolution ÷ time, then × 60 for rpm.',
    ],
    words: [
      { term: 'sensor', means: 'a part that turns a physical quantity into an electrical signal' },
      { term: 'ADC', means: 'analog-to-digital converter; turns a voltage into a whole number' },
      { term: 'resolution', means: 'the smallest change a sensor or ADC can show' },
      { term: 'potentiometer', means: 'a knob-turned resistor with a sliding wiper; a voltage divider' },
      { term: 'encoder', means: 'a sensor that gives pulses as a shaft turns, so you can count position and speed' },
      { term: 'PPR', means: 'pulses per revolution; an encoder’s basic spec' },
      { term: 'quadrature', means: 'two pulse channels a quarter-cycle apart, which also tell the direction' },
    ],
    homework: {
      deed: 'Wire a potentiometer to a virtual Arduino and read it',
      how: 'Open Tinkercad Circuits (free, in a browser) and start a new circuit. Add an Arduino Uno and a potentiometer. Wire one outer pin to 5V, the other to GND, and the middle pin to A0. In the Code panel, choose Text and enter: void setup() { Serial.begin(9600); } void loop() { Serial.println(analogRead(A0)); delay(200); } Start the simulation, open the Serial Monitor and turn the knob. Check that fully one way reads 0 and fully the other reads 1023, and that halfway is about 512.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'me304-2',
    title: 'Actuators: Motors, Servos and Drivers',
    minutes: 13,
    goals: [
      'Explain why a microcontroller pin needs a driver to run a motor',
      'Choose between a DC motor, a servo and a stepper for a job',
      'Work out the steps a stepper needs for a given move',
    ],
    steps: [
      {
        say: 'Sensors are the senses. Actuators are the muscles. An actuator takes a small electrical signal from the controller and turns it into real motion.',
        board: {
          title: 'ME 304 · Lesson 2: Actuators',
          lines: [
            'DC motor: spins freely, speed follows voltage',
            'Servo: goes to an angle and holds it',
            'Stepper: moves in exact steps',
            'Driver: the muscle between the brain and the motor',
            'Rule: the controller decides, the driver delivers',
          ],
        },
      },
      { say: 'Start with the DC motor. Current runs through coils in a magnetic field, the field pushes on the coils, and the shaft turns.' },
      {
        say: 'Two rules cover most of what you need. Speed follows voltage. Torque follows current. Swap the two wires and it runs the other way.',
        board: {
          title: 'The DC motor, two rules',
          lines: [
            'No-load speed is roughly proportional to voltage',
            'Torque is proportional to current',
            'Reverse the voltage → reverse the direction',
            'Example: 6000 rpm at 12 V → about 3000 rpm at 6 V',
            'Stalled (held still): it draws its biggest current',
          ],
        },
      },
      { say: "Stalling matters. A spinning motor makes its own opposing voltage, called back-EMF. Hold it still and the current climbs, and it can overheat." },
      {
        check: {
          ask: 'A DC motor turns 4,000 rpm with no load on 12 V. Roughly what speed do you expect on 9 V, still with no load?',
          replies: ['2,000 rpm', '3,000 rpm', '4,000 rpm', '5,300 rpm'],
          right: 1,
          why: 'No-load speed is about proportional to voltage. 9 V is three-fourths of 12 V, so about three-fourths of 4,000 rpm is 3,000 rpm.',
        },
      },
      { say: "Now the catch. A controller pin gives about 20 milliamps. A small motor can pull an amp or more. Wire it straight to a pin and you can ruin the chip." },
      { say: "So a driver sits between them. A transistor is an electronic switch: a tiny signal turns a big current from a separate supply on and off." },
      {
        say: 'A few rules keep a driver circuit alive. Give the motor its own supply, join the grounds, and protect the transistor from the motor’s own kick.',
        board: {
          title: 'Driving a motor safely',
          lines: [
            'The pin signals; the driver carries the current',
            'Motor on its own supply (battery or power adapter)',
            'Join the grounds: controller and motor supply share one',
            'Flyback diode across the motor, against the voltage spike',
            'H-bridge: four switches that let the current go both ways',
          ],
        },
      },
      { say: "A motor is a coil, and coils fight sudden changes in current. Switch it off and it spikes. A flyback diode gives that spike a safe path." },
      {
        check: {
          ask: 'Why should a 1 A motor not be wired directly to a microcontroller pin?',
          replies: [
            'The motor would spin too fast',
            'The pin can only produce alternating current',
            'The pin can supply only tens of milliamps, so a driver must carry the current',
            'The motor needs a 12 V signal wire',
          ],
          right: 2,
          why: 'A pin is meant for signals, roughly 20 mA. A motor needs an amp. The driver switches the motor’s own supply, and the pin only tells the driver when.',
        },
      },
      { say: "A hobby servo packs a small DC motor, gears, a pot on the output shaft and a control circuit in one case. Give it an angle and it holds there." },
      {
        say: 'A servo has three wires: power, ground and signal. The signal is a pulse repeated every 20 milliseconds. The width of the pulse tells it the angle.',
        board: {
          title: 'The hobby servo',
          lines: [
            '3 wires: power, ground, signal',
            'Signal: one pulse about every 20 ms (50 Hz)',
            'Pulse width sets the angle',
            'About 1 ms → 0° · 1.5 ms → 90° · 2 ms → 180°',
            'Inside: motor, gears, pot, and its own feedback loop',
          ],
        },
      },
      { say: "Notice a servo already has a control loop inside: the pot reads the angle, the circuit compares it with your command, the motor corrects." },
      { say: "A stepper turns in fixed steps. Its coils are energized in sequence, and the shaft jumps to each next position. A common size takes 200 steps a turn." },
      {
        say: 'Two hundred steps a turn is 1.8 degrees a step. To move a known angle, you count steps. Microstepping can split each step into finer ones.',
        board: {
          title: 'The stepper motor',
          lines: [
            '1.8° per step → 200 steps per revolution',
            'Steps = angle ÷ 1.8°',
            'A stepper driver energizes the coils in order',
            'Open loop: it counts steps and never checks',
            'Overload it and it skips steps, and loses its place',
          ],
        },
      },
      { say: "Steppers pair well with a lead screw. Its lead is how far the nut moves per turn. A lead of 8 mm and 200 steps a turn gives 0.04 mm a step." },
      {
        check: {
          ask: 'A stepper with 1.8° steps must turn a dial through 45°. How many steps should the controller send?',
          replies: ['25 steps', '45 steps', '81 steps', '250 steps'],
          right: 0,
          why: 'Steps = angle ÷ step size = 45 ÷ 1.8 = 25. Sending 45 steps would turn it 81 degrees.',
        },
      },
      { say: "Rule of thumb: to spin freely, a DC motor. To go to an angle and hold, a servo. For exact moves with no sensor, a stepper. Now see all three." },
      {
        lab: {
          title: 'Three motors, one board',
          at: 0,
          intro: 'Come over to the demonstration table. A DC motor, a hobby servo and a stepper are wired to a board, each with its driver.',
          steps: [
            {
              do: 'Give the DC motor 3 V, then 6 V',
              see: 'At 3 V the motor turns slowly. At 6 V it runs about twice as fast and with a higher whine. Speed follows voltage.',
            },
            {
              do: 'Swap the motor’s two wires',
              see: 'It spins the other way. Reversing a DC motor is just reversing the voltage across it. An H-bridge does this swap electronically.',
            },
            {
              do: 'Send the servo 1.0, 1.5, then 2.0 ms pulses',
              see: 'The arm swings to one end, then the middle, then the other end, and holds firm against your finger. It fights to stay where you told it.',
            },
            {
              do: 'Send the stepper 100 steps',
              ask: 'The stepper takes 200 steps per revolution. Where does the shaft stop after 100 steps?',
              replies: ['Half a turn', 'A quarter turn', 'A full turn'],
              right: 0,
              why: '100 steps out of 200 is half a revolution, 180 degrees.',
            },
            {
              do: 'Hold the stepper’s shaft and send more steps',
              see: 'It buzzes and the shaft jerks as the stepper skips steps against your grip. The controller still thinks it knows the position. It is wrong, and nothing tells it.',
            },
          ],
          record: 'In your own words: when would you pick a servo over a stepper, and when a stepper over a servo?',
          after: 'Three motors, three jobs. Picking the right one is half of mechatronic design.',
        },
      },
      {
        solve: {
          title: 'Move a carriage with a stepper',
          prompt: 'A stepper with 200 steps per revolution turns a lead screw whose lead is 8 mm. How many steps does the controller send to move the carriage 12 mm?',
          answer: 300,
          unit: 'steps',
          hints: [
            'Each revolution moves the carriage 8 mm. How many revolutions is 12 mm?',
            '12 ÷ 8 = 1.5 revolutions. Multiply by 200 steps per revolution.',
          ],
          solution: '12 mm ÷ 8 mm per revolution = 1.5 revolutions. 1.5 × 200 steps = 300 steps. Check: 0.04 mm per step × 300 = 12 mm.',
          after: 'Three hundred steps, no sensor needed. That is why 3D printers use steppers: exact moves, counted.',
        },
      },
      {
        note: {
          prompt: 'Pick a device in your home that has a motor. Which kind do you think it uses, and why?',
          example: 'A desktop fan: a DC motor, because it only needs to spin freely.',
        },
      },
      { pause: PAUSE },
      { say: 'Muscles are easy to buy. The hard part is deciding when to flex them. That is the controller, and that is next.' },
    ],
    recap: [
      'A DC motor’s no-load speed follows voltage and its torque follows current. Reverse the voltage and it reverses.',
      'A pin gives only about 20 mA, so a driver (a transistor or an H-bridge, with a flyback diode) carries the motor’s current.',
      'A servo goes to an angle set by pulse width, usually 1 to 2 ms every 20 ms, and holds it with its own loop.',
      'A stepper moves in counted steps (200 a turn is 1.8° each) but never checks, so an overload makes it skip.',
    ],
    words: [
      { term: 'actuator', means: 'a part that turns a controller’s signal into motion or force' },
      { term: 'driver', means: 'a circuit that switches a motor’s current on command from a small signal' },
      { term: 'back-EMF', means: 'the voltage a spinning motor generates against its supply' },
      { term: 'H-bridge', means: 'four switches that let a driver run a motor either way' },
      { term: 'flyback diode', means: 'a diode across a coil that gives its voltage spike a safe path' },
      { term: 'servo', means: 'a motor with sensor and loop inside that holds a commanded angle' },
      { term: 'stepper', means: 'a motor that turns in fixed steps, counted by the controller' },
      { term: 'lead', means: 'how far a lead screw’s nut moves in one revolution' },
    ],
    homework: {
      deed: 'Make a virtual servo sweep in Tinkercad Circuits',
      how: 'In Tinkercad Circuits, add an Arduino Uno and a Micro servo. Wire the servo’s red to 5V, brown or black to GND, and the signal wire to pin 9. In the Code panel choose Text and enter: #include <Servo.h> Servo s; void setup() { s.attach(9); } void loop() { s.write(0); delay(1000); s.write(90); delay(1000); s.write(180); delay(1000); } (delay is fine for a demo like this one.) Run it and watch the horn. Then write down how many steps a 1.8° stepper needs for a 270° move.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'me304-3',
    title: 'The Controller: Reading, Deciding, Driving',
    minutes: 13,
    goals: [
      'Describe the read, decide, drive loop every controller runs',
      'Write the decide step as a rule with two thresholds',
      'Convert a power percentage into a PWM value and an average voltage',
    ],
    steps: [
      {
        say: 'The controller is the brain. It is a small computer on one chip, a microcontroller, and it does one job: read, decide, drive.',
        board: {
          title: 'ME 304 · Lesson 3: The Controller',
          lines: [
            'Microcontroller: a computer on one chip',
            'It reads inputs, runs your program, sets outputs',
            'Its memory is tiny: kilobytes, not gigabytes',
            'It runs one program, forever',
            'Read → decide → drive, over and over',
          ],
        },
      },
      { say: "A popular beginner board uses the ATmega328P: 16 megahertz, 2 kilobytes of working memory. Your phone has millions of times more." },
      { say: "The chip has pins. Some are digital: on or off. Some are analog inputs into the ADC. Some do PWM, how a digital pin fakes an analog output." },
      {
        say: 'Here is the shape of every controller program. Setup runs once. Then loop runs forever: read the sensor, decide, drive the output, again.',
        board: {
          title: 'Read, decide, drive',
          lines: ['setup() runs once; loop() runs forever'],
          code: 'void setup() {\n  pinMode(9, OUTPUT);\n}\nvoid loop() {\n  int raw = analogRead(A0);\n  if (raw > 600) {\n    digitalWrite(9, HIGH);\n  } else {\n    digitalWrite(9, LOW);\n  }\n}',
        },
      },
      { say: 'Read the sensor. Decide with a rule. Drive the output. Then do it again, thousands of times a second. That really is all a controller does.' },
      { say: 'The rule in that code is a threshold: above 600, the output goes on. It works for easy cases. Here is where it fails.' },
      {
        say: 'Say a fan comes on above 28 degrees. The temperature hovers near 28. The reading flickers across the line, and the fan clicks on and off, on and off.',
        board: {
          title: 'Chatter and hysteresis',
          lines: [
            'One threshold: reading jitters across it → on, off, on, off',
            'That is chatter, and it wears out relays and motors',
            'Fix: hysteresis, two thresholds',
            'On above 28 °C. Off below 26 °C.',
            'Between 26 and 28: keep doing whatever you were doing',
          ],
        },
      },
      { say: "Between the thresholds the controller must remember what it was doing. That memory is called state. A relay clicking ten times a second dies fast." },
      {
        check: {
          ask: 'A fan turns on above 28 °C and off below 26 °C. It is running, and the temperature has dropped to 27 °C. What should the controller do?',
          replies: ['Turn the fan off', 'Alternate on and off every pass', 'Leave the fan running', 'Raise both thresholds'],
          right: 2,
          why: '27 is between the thresholds, so the controller keeps its state. The fan was on, so it stays on until the reading falls below 26.',
        },
      },
      { say: "Now the output. A pin is on or off. To get 60 percent power, switch it on 60 percent of the time, very fast: pulse-width modulation, or PWM." },
      {
        say: 'The fraction of each cycle the pin is on is the duty cycle. On this kind of board, analogWrite takes a number from 0 to 255, where 255 is always on.',
        board: {
          title: 'PWM',
          lines: [
            'Duty cycle = time on ÷ time of one cycle',
            'analogWrite(pin, value): 0 = off, 255 = fully on',
            'value = 255 × duty',
            '60% duty → 255 × 0.6 = 153',
            'Average voltage = duty × supply: 0.6 × 12 V = 7.2 V',
          ],
        },
      },
      { say: "On most pins, these boards switch about 490 times a second. The motor's inertia smooths that into a steady speed. An LED fades the same way." },
      { say: "One trap. The delay command freezes the whole program: no sensor reads, no decisions. A controller that waits a second is deaf for a second." },
      { say: 'Instead, check the clock each time through the loop and act only when enough time has passed. The loop stays quick, and the controller stays awake.' },
      {
        check: {
          ask: 'Why is delay(1000) a poor choice in a motor controller?',
          replies: [
            'It slows the PWM down',
            'The controller cannot read or react for the whole second',
            'It makes the motor draw more current',
            'It resets the sensors',
          ],
          right: 1,
          why: 'While delay runs, the program does nothing else: no sensor reads, no decisions. A jammed motor would run a full second before the controller noticed.',
        },
      },
      {
        lab: {
          title: 'A fan thermostat, with and without hysteresis',
          at: 0,
          intro: 'Come over to the demonstration table. A small fan, a temperature sensor and a controller are set up, with the two thresholds on dials.',
          steps: [
            {
              do: 'Warm the sensor with your fingers',
              see: 'The reading climbs. The moment it passes the on threshold, the fan starts and a green light comes on.',
            },
            {
              do: 'Let the sensor cool a little',
              ask: 'The reading is now below the on threshold but still above the off threshold. What does the fan do?',
              replies: ['Keeps running', 'Switches off', 'Pulses on and off'],
              right: 0,
              why: 'Between the two thresholds the controller keeps its state. The fan was on, so it stays on until the reading drops below the off threshold.',
            },
            {
              do: 'Cool it past the off threshold',
              see: 'The fan stops. It stays off, even as the reading creeps up, until you warm the sensor past the on threshold again.',
            },
            {
              do: 'Set both thresholds to the same value',
              see: 'The fan stutters on and off as the reading jitters across the single line. You can hear the relay chattering. That is exactly why we use two thresholds.',
            },
          ],
          record: 'In your own words: what is chatter, and how do two thresholds stop it?',
          after: 'Hysteresis is one of the cheapest fixes in engineering. Every thermostat in your home has it.',
        },
      },
      {
        solve: {
          title: 'The PWM number',
          prompt: 'A pump on a 12 V supply must run at 60% power using PWM on this board. What value do you give analogWrite? (The range is 0 to 255.)',
          answer: 153,
          hints: [
            'The value is 255 times the duty cycle as a fraction.',
            'The duty cycle is 0.60, so 255 × 0.60 = ?',
          ],
          solution: 'value = 255 × 0.60 = 153. The average voltage at the pump is about 0.6 × 12 V = 7.2 V.',
          after: 'One-fifty-three. Now the other way around.',
        },
      },
      {
        solve: {
          title: 'The average voltage',
          prompt: 'The code runs analogWrite(9, 204) to a driver on a 12 V supply. What is the average voltage the motor sees?',
          answer: 9.6,
          tolerance: 0.1,
          unit: 'volts',
          hints: [
            'First find the duty cycle: 204 ÷ 255.',
            '204 ÷ 255 = 0.80. The average voltage is duty × supply.',
          ],
          solution: 'Duty = 204 ÷ 255 = 0.80. Average voltage = 0.80 × 12 V = 9.6 V.',
          after: '9.6 volts on average, from a pin that only knows on and off.',
        },
      },
      {
        note: {
          prompt: 'Describe the decide step for a rice cooker in plain words. What does it read, what is its rule, and what does it drive?',
          example: 'It reads the pot temperature. The rule: when it is near boiling for a while, stop. It drives the heater relay.',
        },
      },
      { pause: PAUSE },
      { say: 'The controller can now read, decide and drive. But so far it only reacts. Next time it learns to correct itself, and that is where the loop closes.' },
    ],
    recap: [
      'A microcontroller runs one program forever: read the sensors, decide with a rule, drive the outputs.',
      'A single threshold chatters. Hysteresis uses two thresholds, so the controller keeps its state in between.',
      'PWM fakes a variable output: value = 255 × duty, and average voltage = duty × supply.',
      'Never freeze the loop with a long delay. Check the clock each pass so the controller can still react.',
    ],
    words: [
      { term: 'microcontroller', means: 'a small computer on one chip that reads inputs and sets outputs' },
      { term: 'threshold', means: 'a reading at which the controller switches its decision' },
      { term: 'hysteresis', means: 'using two thresholds so the output does not chatter' },
      { term: 'chatter', means: 'rapid on-off switching when a reading jitters across one threshold' },
      { term: 'state', means: 'what the controller remembers about what it was doing' },
      { term: 'PWM', means: 'pulse-width modulation: switching fast to give an average power' },
      { term: 'duty cycle', means: 'the fraction of each cycle that the output is on' },
    ],
    homework: {
      deed: 'Fade an LED with a knob in Tinkercad Circuits',
      how: 'In Tinkercad Circuits, add an Arduino Uno, a potentiometer (outer pins to 5V and GND, middle to A0), and an LED with a 220 ohm resistor from pin 9 to GND, with the LED’s long leg toward the pin. In the Code panel choose Text and enter: void setup() { pinMode(9, OUTPUT); } void loop() { analogWrite(9, analogRead(A0) / 4); } Run it and turn the knob. Then write why the code divides by 4 (1023 ÷ 4 is about 255).',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'me304-4',
    title: 'Closing the Loop: A Machine That Holds Its Speed',
    minutes: 14,
    goals: [
      'Tell open-loop control from closed-loop control',
      'Calculate a proportional controller’s output and its steady-state error',
      'Explain what the integral and derivative terms add',
    ],
    steps: [
      {
        say: 'Everything so far has been open loop: set a command and hope. Today the machine learns to look at the result and correct itself. That is feedback.',
        board: {
          title: 'ME 304 · Lesson 4: Closing the loop',
          lines: [
            'Open loop: set the command and hope',
            'Closed loop: measure, compare, correct',
            'Setpoint: what you want',
            'Error = setpoint − measurement',
            'The controller acts on the error',
          ],
        },
      },
      { say: "A fan on a speed dial is open loop; it does not know how much air it moves. A thermostat is closed loop: it measures, compares and corrects." },
      { say: 'Open loop works until something changes: a hill, a heavier load, a weak battery. Then the speed changes, and the controller never finds out.' },
      {
        say: "Closed loop adds a sensor and a comparison. Measure the speed, subtract it from the setpoint, and turn that error into a new command.",
        board: {
          title: 'One trip around the loop',
          lines: [
            'Setpoint 100 rpm minus measured 80 rpm',
            '= error of 20 rpm',
            'The controller turns the error into a command',
            'The driver applies it; the motor changes speed',
            'The encoder measures the new speed. Go round again.',
          ],
        },
      },
      { say: "The simplest controller is proportional control: command = a gain times the error. Big error, big push. Small error, small push. The gain is Kp." },
      {
        say: 'Say the motor turns 1 rpm for every count of command, with no load, and the command is limited to 0 to 255. Setpoint 100, Kp of 4.',
        board: {
          title: 'Proportional control, worked',
          lines: [
            'command = Kp × error, limited to 0 to 255',
            'Start: speed 0, error 100 → 4 × 100 = 400 → limited to 255',
            'Later: speed 80, error 20 → 4 × 20 = 80',
            'Motor: 1 rpm per count (no load)',
            'A command of 80 holds 80 rpm. The error stays at 20.',
          ],
        },
      },
      { say: "See the catch? At the setpoint the error is zero, so the command is zero and the motor slows. It needs some error to keep pushing." },
      {
        say: 'We can predict where it settles. At steady state, speed equals command, and command is Kp times the leftover error.',
        board: {
          title: 'Steady-state error',
          lines: [
            'Steady: speed = Kp × (100 − speed)',
            'So speed = 100 × Kp ÷ (1 + Kp)',
            'Kp = 4 → 400 ÷ 5 = 80 rpm (error 20)',
            'Kp = 9 → 900 ÷ 10 = 90 rpm (error 10)',
            'Higher Kp shrinks the error but never removes it',
          ],
        },
      },
      {
        check: {
          ask: 'With Kp = 4 the speed settles at 80 rpm for a setpoint of 100. If you raise Kp to 19, what happens to the leftover error?',
          replies: ['It grows above 20 rpm', 'It stays exactly 20 rpm', 'It becomes exactly zero', 'It shrinks to about 5 rpm'],
          right: 3,
          why: 'Speed = 100 × 19 ÷ 20 = 95 rpm, so the error is 5 rpm. A bigger Kp shrinks the error, but it never reaches zero.',
        },
      },
      { say: "Why not a huge Kp? Real motors lag. The push lands late, the controller overcorrects, and the speed rings up and down. Too much gain oscillates." },
      { say: "The cure for leftover error is the integral term. It adds up error over time, so the command keeps growing until the error is gone." },
      {
        say: 'Put the three together and you have PID: proportional, integral, derivative.',
        board: {
          title: 'PID',
          lines: [
            'P: push by how big the error is now',
            'I: push by how long the error has lasted',
            'D: push against how fast the error is changing',
            'command = Kp·e + Ki·(sum of e·dt) + Kd·(de/dt)',
            'Speed loops are often PI. Position loops often use PID.',
          ],
        },
      },
      { say: 'The derivative term brakes you before you overshoot. But it also amplifies sensor noise, so many speed controllers leave it out.' },
      { say: "Another real-world problem is windup. At full power, the integral keeps growing for nothing. Good controllers cap the sum so the loop can recover." },
      { say: "Tuning: raise Kp until the speed just starts to oscillate, then back off. Add a little Ki to clear the leftover error. Change one thing at a time." },
      {
        check: {
          ask: 'A cruise control settles 3 mph under the set speed and stays there. Which control term is built to fix that?',
          replies: ['Derivative', 'Integral', 'A lower proportional gain', 'A longer delay()'],
          right: 1,
          why: 'A steady leftover error is what the integral term removes: it keeps accumulating while the error remains, and pushes until the error is zero.',
        },
      },
      {
        check: {
          ask: 'Your speed loop overshoots and rings up and down around the setpoint, and the motor whines. What do you try first?',
          replies: ['Lower Kp', 'Raise Kp', 'Add a long delay', 'Remove the encoder'],
          right: 0,
          why: 'Ringing is a sign of too much gain for the motor’s delay and inertia. Lower Kp, then add Ki or Kd only as needed.',
        },
      },
      {
        lab: {
          title: 'Holding a spindle’s speed against a load',
          at: 1,
          intro: 'Come over to the lathe. Hollis has rigged a small spindle motor with an encoder and a loop. Sleeves up, hands clear.',
          steps: [
            {
              do: 'Run open loop at the 600 rpm setting',
              see: 'With nothing on it, the spindle turns at 600 rpm, and the encoder readout agrees. The controller never looks at that readout.',
            },
            {
              do: 'Press a brake pad on the spindle',
              see: 'The speed sags to about 520 rpm and stays there. The controller does not know. In open loop, a load simply wins.',
            },
            {
              do: 'Switch to proportional control, a healthy Kp',
              ask: 'The loop now acts on the error. Under the same drag, where do you expect the speed to settle?',
              replies: [
                'Back at exactly 600',
                'Closer to 600 than 520, but a little under',
                'Even lower than 520',
              ],
              right: 1,
              why: 'The error makes the controller push harder, so the sag is smaller. But a proportional loop needs some error to keep pushing, so it settles a little under 600.',
            },
            {
              do: 'Add the integral term and repeat',
              see: 'The speed dips when the pad touches, then climbs back and settles at 600. The integral kept adding up the error and pushing until the error was gone.',
            },
            {
              do: 'Turn Kp up very high',
              see: 'The speed rings up and down around 600 and the motor whines. The loop is correcting too hard and too late. Too much gain oscillates.',
            },
          ],
          record: 'In your own words: what did the integral term do that proportional control alone could not?',
          after: 'That is a real speed loop. Your washing machine runs one in every spin cycle.',
        },
      },
      {
        solve: {
          title: 'Where does it settle?',
          prompt: 'A speed loop uses proportional control only. The setpoint is 100 rpm, Kp = 9, and the motor turns 1 rpm per count of command with no load. At what speed does it settle?',
          answer: 90,
          tolerance: 0.5,
          unit: 'rpm',
          hints: [
            'At steady state, speed = Kp × (100 − speed).',
            'Solve: speed = 900 − 9 × speed, so 10 × speed = 900.',
          ],
          solution: 'speed = 9 × (100 − speed) = 900 − 9 × speed. Then 10 × speed = 900, so speed = 90 rpm. The leftover error is 10 rpm.',
          after: 'Ninety. Closer, but not there. That ten rpm is what the integral term goes after.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a proportional-only controller usually leave some error, and what does the integral term do about it?',
          look: ['proportional', 'error', 'integral', 'accumulates', 'zero'],
          model: 'A proportional controller pushes in proportion to the error, so with zero error it pushes nothing. It must keep some error to hold the load. The integral term adds up the error over time and keeps pushing until the error is zero.',
        },
      },
      { pause: PAUSE },
      { say: 'Four lessons: sense, move, decide, correct. Put them in one box and you have a machine that holds its own speed. That is mechatronics.' },
    ],
    recap: [
      'Open loop sets a command and hopes. Closed loop measures the result, finds the error, and corrects.',
      'Proportional control: command = Kp × error. It leaves steady-state error: speed = setpoint × Kp ÷ (1 + Kp) in a simple case.',
      'The integral term adds up error over time and removes the leftover error. The derivative term brakes against overshoot.',
      'Too much gain makes a loop oscillate, so tune by raising Kp until it just rings, backing off, then adding Ki.',
    ],
    words: [
      { term: 'feedback', means: 'measuring the output and using it to correct the command' },
      { term: 'setpoint', means: 'the value you want the system to hold' },
      { term: 'error', means: 'the setpoint minus the measurement' },
      { term: 'proportional gain', means: 'Kp; the command per unit of error' },
      { term: 'steady-state error', means: 'the error that remains after the system settles' },
      { term: 'integral term', means: 'a push that grows with the accumulated error until it is gone' },
      { term: 'PID', means: 'a controller that sums proportional, integral and derivative pushes' },
      { term: 'windup', means: 'the integral growing without limit while the output is saturated' },
    ],
    homework: {
      deed: 'Simulate a proportional speed loop in a spreadsheet',
      how: 'In a spreadsheet, make columns: step (0 to 30), speed (start 0), command, next speed. Command = Kp × (100 − speed), limited to 0 to 255. Next speed = speed + 0.2 × (command − speed). Fill down for Kp = 1, 4 and 8. You should see the speed settle near 50, 80 and 89. Then try Kp = 12 and watch the speed ring up and down instead of settling. Write one sentence on what the Kp = 12 run shows.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'me304-5',
    title: 'Practice: Readings You Can Trust',
    minutes: 13,
    goals: [
      'Scale any ADC reading to volts and then to a real unit',
      'Calibrate a sensor against two known points',
      'Smooth a noisy reading and know what it costs you',
    ],
    steps: [
      {
        say: 'Welcome to unit 2. You met sensors, motors, the controller and the loop. Now we practice them on real parts until you are sure of them.',
        board: {
          title: 'ME 304 · Lesson 5: Readings you can trust',
          lines: [
            'Unit 2: Practice. Same skills, real parts',
            'A raw reading is not a measurement yet',
            'Scale it: counts → volts → units',
            'Calibrate it: against something you trust',
            'Smooth it: average away the noise',
          ],
        },
      },
      {
        say: 'Start with scaling. Not every board is an Uno. Many newer boards have a 12-bit ADC on 3.3 volts. The rule is the same; only the numbers change.',
        board: {
          title: 'Scaling any ADC',
          lines: [
            'Steps = 2^bits: 10 bits → 1024, 12 bits → 4096',
            'Vin = reading × Vref ÷ (steps − 1)',
            'Uno: 5 V and 10 bits · many 3.3 V boards: 12 bits',
            'Check the board’s datasheet for its reference',
            'Then turn volts into the real unit',
          ],
        },
      },
      {
        check: {
          ask: 'A board has a 12-bit ADC with a 3.3 V reference. It reads 2048. About what voltage is on the pin?',
          replies: ['About 0.8 V', 'About 1.65 V', 'About 2.5 V', 'About 3.3 V'],
          right: 1,
          why: '2048 is half of the 4,095 top reading, and half of 3.3 V is 1.65 V. Vin = 2048 × 3.3 ÷ 4095 ≈ 1.65 V.',
        },
      },
      {
        say: 'A worked example. The TMP36 temperature sensor gives 0.5 volts at 0 °C, and 10 millivolts more for every degree.',
        board: {
          title: 'The TMP36, worked',
          lines: [
            'V = 0.5 V + 0.010 V per °C × T',
            'So T = (V − 0.5) × 100',
            'Reading 164 on an Uno: V = 164 × 5 ÷ 1023 = 0.80 V',
            'T = (0.80 − 0.5) × 100 = 30 °C',
            'At 25 °C it gives 0.75 V',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a TMP36 reading',
          prompt: 'A TMP36 is wired to an Uno (10-bit ADC, 5 V reference). The reading is 174. What temperature is that, in °C?',
          answer: 35,
          tolerance: 0.3,
          unit: '°C',
          hints: [
            'First the voltage: V = 174 × 5 ÷ 1023.',
            'V ≈ 0.850 V. Then T = (0.850 − 0.5) × 100.',
          ],
          solution: 'V = 174 × 5 ÷ 1023 = 0.8504 V. T = (0.8504 − 0.5) × 100 = 35.0 °C.',
          after: 'Thirty-five degrees. Counts, then volts, then degrees: always in that order.',
        },
      },
      { say: 'Now the most common mistake. On an Uno the reference is the supply. A USB port may give 4.8 volts, not 5, and every reading shifts with it.' },
      { say: 'At 4.8 volts, a true 0.75 volts reads 160, not 153. Your code, still assuming 5 volts, then says 28 degrees in a 25 degree room.' },
      { say: 'The fix: measure the real supply with a meter and use that number, or give the ADC a steady reference of its own.' },
      {
        say: 'Scaling trusts the datasheet. Calibration trusts the world. Read the sensor at two known points and draw a straight line between them.',
        board: {
          title: 'Two-point calibration',
          lines: [
            'Point 1: ice water, truly 0 °C',
            'Point 2: boiling water, about 100 °C at sea level',
            'true = T1 + (reading − r1) × (T2 − T1) ÷ (r2 − r1)',
            'Example: reads 2 in ice and 97 in boiling water',
            'A reading of 40 → 0 + 38 × 100 ÷ 95 = 40 °C',
          ],
        },
      },
      { say: 'Water boils cooler up high: about 95 °C at 1,500 meters. Use the right number for your altitude, or a trusted thermometer instead.' },
      {
        lab: {
          title: 'Calibrating a temperature probe',
          at: 0,
          intro: 'Come over to the demonstration table. A probe is wired to a board, with an ice bath, a kettle just off the boil and a reference thermometer.',
          steps: [
            {
              do: 'Put the probe in the stirred ice bath',
              see: 'After a minute the display settles at 2.0 °C. The reference thermometer in the same bath reads 0.0 °C. The probe reads 2 degrees high here.',
            },
            {
              do: 'Move the probe to the hot water',
              see: 'The display settles at 97.0 °C. The reference reads 100.0 °C, since we are near sea level. At this end the probe reads 3 degrees low.',
            },
            {
              do: 'Predict a corrected reading',
              ask: 'Using the two points, what is the true temperature when the probe shows 50.0 °C?',
              replies: ['About 48.0 °C', 'About 50.5 °C', 'About 53.0 °C'],
              right: 1,
              why: 'true = 0 + (50 − 2) × 100 ÷ 95 = 50.5 °C. The probe’s slope is a little shallow, so the correction grows as you go up.',
            },
            {
              do: 'Check it at room temperature',
              see: 'The probe shows 21.0 °C. Corrected: (21 − 2) × 100 ÷ 95 = 20.0 °C. The reference thermometer on the bench reads 20.0 °C.',
            },
          ],
          record: 'In your own words: why do two points fix a sensor’s error, and what kind of error can they not fix?',
          after: 'Two points fix an offset and a slope. If the sensor’s line bends, you need more points. Always check one point in the middle.',
        },
      },
      { say: 'Notice the probe was off by a different amount at each end. Two points fix an offset and a slope together, in one straight line.' },
      {
        solve: {
          title: 'Correct a reading with your calibration',
          prompt: 'A probe reads 2 °C in ice water (truly 0 °C) and 97 °C in boiling water (truly 100 °C). Now it reads 59 °C. What is the true temperature?',
          answer: 60,
          unit: '°C',
          hints: [
            'true = 0 + (59 − 2) × (100 − 0) ÷ (97 − 2).',
            '57 × 100 ÷ 95 = ?',
          ],
          solution: 'true = 0 + (59 − 2) × 100 ÷ 95 = 57 × 100 ÷ 95 = 60 °C.',
          after: 'Sixty. A one-line formula, and your sensor now agrees with the world.',
        },
      },
      {
        say: 'Last, noise. Readings jitter a count or two. Average several and the jitter shrinks, but the average also lags behind a real change.',
        board: {
          title: 'Smoothing',
          lines: [
            'Average N readings: random noise falls by about √N',
            '4 readings → half the noise · 16 → a quarter',
            'Moving average: keep the last N, drop the oldest',
            'Cost: lag. A big N reacts slowly',
            'Fast loops use a small N; slow temperatures can use more',
          ],
        },
      },
      {
        check: {
          ask: 'You average 16 readings instead of using one. Roughly how much random noise is left?',
          replies: ['The same amount', 'About half', 'About a quarter', 'About a sixteenth'],
          right: 2,
          why: 'Random noise falls with the square root of the count. √16 = 4, so about a quarter is left. Averaging cannot remove a steady offset; only calibration does.',
        },
      },
      { say: 'Check your own work the same way every time. Does zero read zero? Does full scale read full? Does one known point read what it should?' },
      {
        note: {
          prompt: 'Write your three-question check for any new sensor, in your own words.',
          example: 'Does zero read zero? Does the top read the top? Does one known middle point read right?',
        },
      },
      { pause: PAUSE },
      { say: 'A number you can trust is where every good machine starts. Next time we size the muscles to match.' },
    ],
    recap: [
      'Scale in order: counts → volts (reading × Vref ÷ (2^bits − 1)) → the real unit from the datasheet.',
      'On an Uno the reference is the supply. If USB gives 4.8 V, every reading shifts. Measure it.',
      'Two-point calibration fixes offset and slope: true = T1 + (r − r1) × (T2 − T1) ÷ (r2 − r1).',
      'Averaging N readings cuts random noise by about √N, but it adds lag and cannot fix an offset.',
    ],
    words: [
      { term: 'reference voltage', means: 'the voltage an ADC treats as its full-scale reading' },
      { term: 'calibration', means: 'comparing a sensor with known values and correcting its readings' },
      { term: 'offset', means: 'an error that is the same size at every reading' },
      { term: 'gain error', means: 'an error in slope, growing as the reading grows' },
      { term: 'moving average', means: 'the average of the last N readings, updated as each new one arrives' },
      { term: 'TMP36', means: 'a common analog temperature sensor: 0.5 V at 0 °C, 10 mV per °C' },
    ],
    homework: {
      deed: 'Read a TMP36 in Tinkercad and print the temperature in °C',
      how: '1. In Tinkercad Circuits, add an Arduino Uno and a Temperature Sensor [TMP36].\n2. Wire its left pin (flat side facing you) to 5V, its right pin to GND, and its middle pin to A0.\n3. In Text code, read A0 every 500 ms, turn it into volts (reading × 5.0 / 1023.0), then into °C ((volts − 0.5) × 100), and print both.\n4. Start the simulation, click the sensor, and set its slider to three temperatures.\n5. Write a small table: slider value, your printout, the difference. Save a screenshot of it.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'me304-6',
    title: 'Practice: Sizing a Motor and Its Driver',
    minutes: 13,
    goals: [
      'Work out the torque and speed a motor must give through a gearbox',
      'Find the power a motion needs',
      'Choose a driver and supply that survive the motor’s stall current',
    ],
    steps: [
      {
        say: 'Today you size a motor the way an engineer does: from the job backward. What must move, how hard, how fast? Then the motor. Then its driver.',
        board: {
          title: 'ME 304 · Lesson 6: Sizing a motor',
          lines: [
            '1. The load: force and radius → torque',
            '2. The speed it must move at',
            '3. Through the gearbox: ratio and efficiency',
            '4. The motor, with margin',
            '5. The driver and supply, sized for stall',
          ],
        },
      },
      {
        say: 'A worked example. A small conveyor belt needs a pull of 20 newtons. Its drive pulley has a 25 millimeter radius. Torque is force times radius.',
        board: {
          title: 'Worked: a small conveyor',
          lines: [
            'Pulley torque = 20 N × 0.025 m = 0.50 N·m',
            'Belt 0.2 m/s: ω = v ÷ r = 0.2 ÷ 0.025 = 8 rad/s',
            '8 rad/s × 60 ÷ 2π = 76 rpm at the pulley',
            'Gearbox 10:1 at 80%: motor torque = 0.5 ÷ (10 × 0.8)',
            '= 0.0625 N·m at 764 rpm',
          ],
        },
      },
      { say: 'A gearbox trades speed for torque. The motor spins ten times faster than the pulley, and needs about a tenth of the torque, plus its losses.' },
      { say: 'That efficiency is easy to forget. Small spur gearboxes often lose 10 to 30 percent. Worm gears can lose half. Use the number on the datasheet.' },
      {
        say: 'Power tells you if the motor is big enough at all. Power is torque times angular speed, in radians a second.',
        board: {
          title: 'Power',
          lines: [
            'P = T × ω  (watts = N·m × rad/s)',
            'ω = rpm × 2π ÷ 60',
            'Conveyor: 0.5 N·m × 8 rad/s = 4 W at the pulley',
            'Motor must give 4 ÷ 0.8 = 5 W',
            'Choose a motor rated well above that',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: power at the output',
          prompt: 'A turntable must turn at 60 rpm against a torque of 0.5 N·m. How much mechanical power does that take, in watts?',
          answer: 3.14,
          tolerance: 0.05,
          unit: 'W',
          hints: [
            'First turn rpm into rad/s: 60 × 2π ÷ 60.',
            'ω = 6.283 rad/s. P = 0.5 × 6.283.',
          ],
          solution: 'ω = 60 × 2π ÷ 60 = 6.283 rad/s. P = T × ω = 0.5 × 6.283 = 3.14 W.',
          after: 'About three watts. Small. The torque is the hard part, and a gearbox handles that.',
        },
      },
      {
        solve: {
          title: 'One more on your own: a small hoist',
          prompt: 'A small hoist lifts 2 kg (g = 9.81) on a drum of 15 mm radius, through a 30:1 gearbox that is 70% efficient. What torque must the motor give, in mN·m (thousandths of a newton-meter)?',
          answer: 14,
          tolerance: 0.3,
          unit: 'mN·m',
          hints: [
            'Drum torque = 2 × 9.81 × 0.015 N·m.',
            'Drum torque = 0.294 N·m. Divide by (30 × 0.70), then multiply by 1000 for mN·m.',
          ],
          solution: 'Load = 2 × 9.81 = 19.62 N. Drum torque = 19.62 × 0.015 = 0.294 N·m. Motor torque = 0.294 ÷ (30 × 0.7) = 0.0140 N·m = 14.0 mN·m.',
          after: 'Fourteen millinewton-meters: a tiny motor can lift two kilograms, slowly, through a big gearbox.',
        },
      },
      {
        say: 'Watch the units. Catalogs mix them. Convert everything to newton-meters before you compare two motors.',
        board: {
          title: 'Torque units you will meet',
          lines: [
            '1 kg·cm ≈ 0.098 N·m',
            '1 oz·in ≈ 0.00706 N·m',
            '1 lb·ft ≈ 1.356 N·m',
            '1 mN·m = 0.001 N·m',
            'Convert first, compare second',
          ],
        },
      },
      {
        check: {
          ask: 'A hobby gearmotor is rated 10 kg·cm. About how much is that in N·m?',
          replies: ['About 0.1 N·m', 'About 1 N·m', 'About 10 N·m', 'About 98 N·m'],
          right: 1,
          why: 'One kg·cm is about 0.098 N·m, so 10 kg·cm is about 0.98 N·m, roughly 1 N·m.',
        },
      },
      { say: 'Now you have the need at the shaft. The motor catalog comes last, never first. That order saves a lot of returned parts.' },
      { say: 'Margin next. Pick a motor whose rated torque is one and a half to two times your need. Never plan to run near stall. It overheats there.' },
      { say: 'Now the driver. A motor draws its stall current every time it starts, and whenever it jams. The driver must survive that.' },
      {
        say: 'Read two numbers on the driver’s datasheet: continuous current and peak current. Compare them with the motor’s stall current.',
        board: {
          title: 'Choosing the driver and supply',
          lines: [
            'Motor sheet: rated voltage, stall current',
            'Driver: continuous and peak current, max voltage',
            'Driver must handle stall, or limit the current',
            'Supply: the motor’s voltage, current to spare',
            'A weak supply sags and can reset the controller',
          ],
        },
      },
      {
        check: {
          ask: 'A 12 V gearmotor runs at 0.4 A but stalls at 3.5 A. Which driver rating matters most when you choose?',
          replies: [
            'Its running current, 0.4 A',
            'Its stall current, 3.5 A',
            'Its no-load speed',
            'The color of its wires',
          ],
          right: 1,
          why: 'Every start and every jam pulls the stall current. A driver rated only for 0.4 A, or even 1.2 A, will overheat or shut down. Size it for stall, or use one with a current limit.',
        },
      },
      { say: 'Many modern drivers have a current limit you can set. Set it below what the motor and driver can stand, and a jam just stalls safely.' },
      { say: 'That is the most common mistake: sizing for the running current. The second is forgetting the gearbox loss. The third is a mix of units.' },
      {
        explain: {
          ask: 'In your own words: why do you size a motor’s driver for its stall current and not its running current?',
          look: ['start', 'jam', 'stall', 'current', 'overheat'],
          model: 'A motor pulls its stall current every time it starts and whenever it jams. If the driver can only take the running current, those moments overheat or trip it. So the driver must handle stall, or limit the current.',
        },
      },
      { pause: PAUSE },
      { say: 'From the job, to the torque, to the motor, to the driver. Next time we teach the controller to do many things at once.' },
    ],
    recap: [
      'Torque = force × radius. Through a gearbox, motor torque = load torque ÷ (ratio × efficiency).',
      'Power = torque × ω, with ω = rpm × 2π ÷ 60. It tells you if a motor is big enough at all.',
      'Convert every torque to N·m first: 1 kg·cm ≈ 0.098 N·m, 1 oz·in ≈ 0.00706 N·m.',
      'Size the driver and supply for the stall current, with margin, or limit the current.',
    ],
    words: [
      { term: 'gear ratio', means: 'how many turns the motor makes for one turn of the output' },
      { term: 'efficiency', means: 'the share of the input power that reaches the output' },
      { term: 'stall current', means: 'the current a motor draws when held still at its rated voltage' },
      { term: 'stall torque', means: 'the most torque a motor gives, at zero speed' },
      { term: 'continuous current', means: 'the current a driver can carry for as long as you like without overheating' },
      { term: 'angular speed', means: 'ω, how fast a shaft turns in radians per second' },
    ],
    homework: {
      deed: 'Read a real gearmotor’s specs and choose a driver for it on paper',
      how: '1. Find a real small DC gearmotor on a maker store such as Pololu or Adafruit. Their product pages list the specs.\n2. Write down its rated voltage, gear ratio, no-load speed, stall torque and stall current.\n3. Convert the stall torque to N·m.\n4. Find one motor driver board on the same site. Write its continuous and peak current and its voltage range.\n5. In two sentences, say whether that driver can handle this motor’s stall current, and what supply you would use. Keep the page.',
      link: 'https://www.pololu.com/category/51/pololu-metal-gearmotors',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'me304-7',
    title: 'Practice: Timing Without Blocking',
    minutes: 13,
    goals: [
      'Run several jobs at different rates with millis() instead of delay()',
      'Debounce a push button so one press counts once',
      'Describe a machine as states and the events that move it between them',
    ],
    steps: [
      {
        say: 'A real machine does many things at once. It reads a sensor, runs a loop, blinks a light, watches a button. Today: how one small chip does it all.',
        board: {
          title: 'ME 304 · Lesson 7: Timing without blocking',
          lines: [
            'delay() freezes everything',
            'millis(): check the clock, do what is due, move on',
            'Debounce: one press counts once',
            'State machine: what mode am I in?',
            'The loop() runs thousands of times a second',
          ],
        },
      },
      { say: 'Here is the trap. delay(1000) stops the chip for a whole second. A button pressed in that second is missed. A motor loop stops correcting.' },
      {
        say: 'The fix is to look at the clock. millis() counts milliseconds since the board started. Each job keeps the time it last ran.',
        board: {
          title: 'The millis() pattern',
          code: 'unsigned long lastRead = 0, lastBlink = 0;\nvoid loop() {\n  unsigned long now = millis();\n  if (now - lastRead >= 10) {   // every 10 ms\n    lastRead = now;\n    readSensorAndControl();\n  }\n  if (now - lastBlink >= 500) { // every 500 ms\n    lastBlink = now;\n    toggleLed();\n  }\n}',
        },
      },
      { say: 'Write it as now minus last, never as now against a target time. millis() rolls back to zero after about 49.7 days, and the subtraction still works.' },
      {
        check: {
          ask: 'A speed loop must run at 100 Hz. What interval do you check against in the millis() pattern?',
          replies: ['1 ms', '10 ms', '100 ms', '1,000 ms'],
          right: 1,
          why: 'The period is 1 ÷ frequency: 1 ÷ 100 Hz = 0.01 s = 10 ms.',
        },
      },
      { say: 'A loop that runs on a steady interval also makes your math right. Speed is counts over time, and the time must really be that time.' },
      {
        say: 'Next, how fast your inputs come. An encoder can send counts faster than loop() looks. Work it out before you choose how to count.',
        board: {
          title: 'How fast do counts arrive?',
          lines: [
            'counts per second = rpm ÷ 60 × counts per revolution',
            'Worked: 300 rpm, 2400 counts/rev',
            '= 5 rev/s × 2400 = 12,000 counts a second',
            'Too fast to poll in loop(): use interrupts',
            'Faster still: a chip with a hardware counter',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the count rate',
          prompt: 'A motor turns at 1,800 rpm. Its encoder gives 1,000 counts per revolution. How many counts arrive each second?',
          answer: 30000,
          unit: 'counts/s',
          hints: [
            '1,800 rpm ÷ 60 = revolutions per second.',
            '30 rev/s × 1,000 counts per revolution.',
          ],
          solution: '1800 ÷ 60 = 30 rev/s. 30 × 1000 = 30,000 counts a second, one every 33 microseconds. That needs interrupts or a hardware counter.',
          after: 'Thirty thousand a second. No loop() full of print statements keeps up with that.',
        },
      },
      { say: 'So count encoder pulses with an interrupt, and let loop() just read the total each time its interval comes round.' },
      { say: 'Now the button. Inside a push button, metal contacts bounce for a few milliseconds. The chip sees a burst of presses for one push.' },
      {
        say: 'To debounce, accept a new button state only after it has held steady for about 20 to 50 milliseconds. Use the millis() pattern again.',
        board: {
          title: 'Debouncing a button',
          lines: [
            'Read the pin; if it changed, note the time',
            'If it has held steady 20–50 ms, accept it',
            'Act on the edge: the moment it becomes pressed',
            'INPUT_PULLUP: the pin reads LOW when pressed',
            'Or a small capacitor across the contacts',
          ],
        },
      },
      {
        check: {
          ask: 'A start button sometimes counts one press as three. What is the likely cause?',
          replies: [
            'The chip is too slow',
            'The contacts bounce, and the code is not debounced',
            'The button needs more voltage',
            'The motor is stalled',
          ],
          right: 1,
          why: 'Contacts bounce for a few milliseconds, and a fast loop reads each bounce as a press. Accept the change only after it holds steady.',
        },
      },
      {
        say: 'Last, the state machine. A machine is always in one mode: idle, running, stopping, fault. Events move it from one to the next.',
        board: {
          title: 'A conveyor as a state machine',
          lines: [
            'IDLE --START pressed--> RUNNING',
            'RUNNING --STOP pressed--> IDLE',
            'RUNNING --jam sensor--> FAULT',
            'FAULT --RESET pressed, jam clear--> IDLE',
            'In code: a variable, and a switch on it',
          ],
        },
      },
      { say: 'Notice that FAULT goes back to IDLE, not straight to RUNNING. A machine should never restart on its own after a fault. A person decides.' },
      {
        code: {
          title: 'Write the states of a filling machine',
          kind: 'write',
          prompt: 'A machine fills a bottle: it waits, fills until a level sensor trips, then waits for the bottle to be taken. A STOP button or an overflow sensor sends it to FAULT. Write its transitions, one per line, as STATE --event--> STATE.',
          starter: 'IDLE --bottle in place--> FILLING',
          tests: [
            { name: 'Has an IDLE, a FILLING and a FAULT state', uses: 'IDLE[\\s\\S]*FILLING[\\s\\S]*FAULT' },
            { name: 'At least five transitions', count: '-->', min: 5 },
            { name: 'Names the level sensor', uses: 'level', flags: 'i' },
            { name: 'Names the overflow or STOP event', uses: 'overflow|stop', flags: 'i' },
            { name: 'A reset leads out of FAULT', uses: 'FAULT\\s*--[^\\n]*reset[^\\n]*-->', flags: 'i' },
          ],
          hints: [
            'You need a state for waiting for the bottle to be taken. Call it DONE.',
            'Lines like: FILLING --level sensor trips--> DONE, DONE --bottle removed--> IDLE, FILLING --overflow or STOP--> FAULT, FAULT --RESET pressed--> IDLE.',
          ],
          solution: 'IDLE --bottle in place--> FILLING\nFILLING --level sensor trips--> DONE\nDONE --bottle removed--> IDLE\nFILLING --overflow sensor or STOP--> FAULT\nDONE --STOP pressed--> FAULT\nFAULT --RESET pressed, fault cleared--> IDLE',
          after: 'Six lines, and the whole behavior of the machine is on one page. Anyone can check it before a line of code is written.',
        },
      },
      {
        note: {
          prompt: 'Pick a machine at home, such as a washer or a microwave. Write its states and what moves it between them.',
          example: 'Microwave: IDLE, COOKING, PAUSED (door opened), DONE. The door switch moves it to PAUSED.',
        },
      },
      { pause: PAUSE },
      { say: 'No delay(), a clock for every job, clean buttons and clear states. That is how real firmware is shaped. Next, we tune the loop.' },
    ],
    recap: [
      'delay() freezes the chip. Use millis(): if (now − last >= interval) { last = now; do the job; }.',
      'Work out how fast inputs arrive: an encoder can give tens of thousands of counts a second, so use interrupts.',
      'Debounce a button: accept a change only after it holds steady for 20 to 50 ms.',
      'A state machine names the modes and the events between them. After a fault, a person restarts it.',
    ],
    words: [
      { term: 'blocking', means: 'code that stops everything else until it finishes, like delay()' },
      { term: 'millis()', means: 'the Arduino function that gives milliseconds since the board started' },
      { term: 'interrupt', means: 'a signal that makes the chip pause its loop at once to handle an event' },
      { term: 'bounce', means: 'the rapid on-off flicker of switch contacts as they close' },
      { term: 'debounce', means: 'ignoring the flicker so one press counts once' },
      { term: 'state machine', means: 'a design where the system is in one named state and events move it between them' },
    ],
    homework: {
      deed: 'Build a blink-without-delay and a debounced button in Tinkercad',
      how: '1. In Tinkercad Circuits, add an Arduino Uno, two LEDs (each through a 220 Ω resistor to pins 12 and 13) and a pushbutton from pin 2 to GND.\n2. Set pin 2 to INPUT_PULLUP. Blink LED 12 every 300 ms and LED 13 every 700 ms using millis(), with no delay() anywhere.\n3. Count button presses with a 30 ms debounce and print the count to the Serial Monitor.\n4. Run it: press the button ten times and check the count reads 10 while both LEDs keep blinking.\n5. Save the link or a screenshot of the code and the Serial Monitor.',
      link: 'https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'me304-8',
    title: 'Practice: Tuning a Loop by Its Step Response',
    minutes: 14,
    goals: [
      'Read a step response: rise time, overshoot, settling time and error',
      'Tune a PI speed loop by a safe, simple recipe',
      'Spot integral windup and stop it',
    ],
    steps: [
      {
        say: 'In lesson 4 you closed the loop. Today you tune it. You will change one gain at a time and read the result like a doctor reads a chart.',
        board: {
          title: 'ME 304 · Lesson 8: Tuning by the step response',
          lines: [
            'Step: jump the setpoint, record the output',
            'Rise time: how fast it gets there',
            'Overshoot: how far past it goes',
            'Settling time: when it stays within 2%',
            'Steady-state error: what is left at the end',
          ],
        },
      },
      { say: 'A step test is simple. The motor is at rest. You jump the setpoint, say to 1,000 rpm, and log the speed every few milliseconds.' },
      {
        say: 'Overshoot is the peak above the final value, as a percent of the final value. It is the first number to read on any step response.',
        board: {
          title: 'Overshoot, worked',
          lines: [
            'Overshoot % = (peak − final) ÷ final × 100',
            'Setpoint 1000 rpm, peak 1100, settles at 1000',
            '= 100 ÷ 1000 × 100 = 10%',
            'A little (under 10–20%) is often fine',
            'A lot, with ringing: the gains are too high',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: read the overshoot',
          prompt: 'A spindle’s setpoint jumps to 1,000 rpm. The speed peaks at 1,180 rpm, rings, and settles at 1,000 rpm. What is the percent overshoot?',
          answer: 18,
          unit: '%',
          hints: [
            'Peak minus final = 1,180 − 1,000.',
            '180 ÷ 1,000 × 100 = ?',
          ],
          solution: 'Overshoot = (1180 − 1000) ÷ 1000 × 100 = 18%.',
          after: 'Eighteen percent. Usable for a fan, too much for a machine tool that must not dig into the part.',
        },
      },
      {
        say: 'Now the recipe most technicians use by hand. Start safe, change one thing at a time, and write down every try.',
        board: {
          title: 'A hand-tuning recipe for a PI loop',
          lines: [
            '1. Ki = 0, Kd = 0. Raise Kp until it rings a little',
            '2. Back Kp off to about half of that',
            '3. Raise Ki slowly until the steady error is gone',
            '4. Too much Ki: overshoot and a slow wobble',
            '5. Log each try: gains, overshoot, settling time',
          ],
        },
      },
      { say: 'Why halve Kp? A loop that just starts to ring is near its edge. Half gives room for a heavier load or a warmer motor.' },
      { say: 'Most speed loops are PI. The derivative term reacts to noise in the speed reading, so it is often left out, or used with a filter.' },
      {
        lab: {
          title: 'Tuning Hollis’s spindle loop',
          at: 1,
          intro: 'Come over to the lathe. Hollis has the spindle on a speed loop, with a laptop plotting each step from 0 to 600 rpm.',
          steps: [
            {
              do: 'Run a step with Kp low, Ki at zero',
              see: 'The speed rises smoothly and stops at about 520 rpm. No overshoot, but 80 rpm short. A proportional loop alone leaves an error.',
            },
            {
              do: 'Raise Kp a lot and step again',
              see: 'The speed shoots to 690 rpm, swings down, up again, and settles at about 585 rpm. Closer, but it rings. Hollis halves Kp.',
            },
            {
              do: 'Add a little Ki and step again',
              see: 'The speed rises to 615 rpm, about 2.5% over, and settles at 600 rpm in under a second. The integral has eaten the error.',
            },
            {
              do: 'Predict what too much Ki does',
              ask: 'You make Ki five times bigger. What will the step response most likely show?',
              replies: ['Less overshoot and faster settling', 'More overshoot and a slow wobble', 'No change at all'],
              right: 1,
              why: 'The integral keeps pushing until the error has been negative long enough to undo it. Too much of it overshoots and swings slowly before it settles.',
            },
          ],
          record: 'In your own words: what did each gain change in the plot, and which setting would you keep?',
          after: 'That is real tuning: one gain at a time, a plot each time, and a log. Hollis keeps the middle setting.',
        },
      },
      { say: 'Now a trap called windup. Command a speed the motor cannot reach and the output pins at its limit. The error stays, and the integral keeps growing.' },
      { say: 'When the motor finally catches up, that huge integral drives it far past the setpoint. It can take seconds to unwind.' },
      {
        say: 'The cure is simple. Stop adding to the integral while the output is at its limit. That is called anti-windup, or clamping.',
        board: {
          title: 'Stopping windup',
          lines: [
            'Clamp the output: 0 to 255 for analogWrite',
            'If the output is at a limit, do not add to the integral',
            'Or cap the integral itself',
            'Reset the integral when the machine stops',
            'Run the loop at a fixed interval, so Ki means the same',
          ],
        },
      },
      {
        check: {
          ask: 'A PI loop overshoots badly only after a long climb at full power. What is the most likely cause?',
          replies: ['Kp is set to zero', 'Integral windup', 'The encoder counts too slowly', 'The setpoint is too low'],
          right: 1,
          why: 'At full power the error stays large and the integral grows without limit. It must then unwind, so the speed overshoots. Stop integrating while the output is saturated.',
        },
      },
      {
        check: {
          ask: 'A loop with only Kp settles 40 rpm below its setpoint. Which change removes that error?',
          replies: ['Add a derivative term', 'Add an integral term', 'Lower Kp', 'Slow down the loop'],
          right: 1,
          why: 'The integral grows while any error remains, so it keeps pushing until the error is zero. A derivative only reacts to change, and lowering Kp makes the error bigger.',
        },
      },
      { say: 'Your step log is your evidence. Save the plot and the gains for every try. The next person to touch the machine will need them.' },
      { say: 'Check your own tuning with two more tests: change the load, and step down as well as up. A good tune handles both without drama.' },
      {
        solve: {
          title: 'Where does the P-only loop settle?',
          prompt: 'Use lesson 4’s motor: it turns 1 rpm per count of command. A proportional loop has Kp = 9 and a setpoint of 200 rpm. Where does the speed settle, in rpm?',
          answer: 180,
          unit: 'rpm',
          hints: [
            'At steady state, speed = Kp × (setpoint − speed).',
            'speed = 9 × (200 − speed), so 10 × speed = 1800.',
          ],
          solution: 'speed = 9 × (200 − speed). 10 × speed = 1800. speed = 180 rpm, leaving 20 rpm of error for an integral term to remove.',
          after: 'One hundred and eighty, twenty short. That is the gap the integral closes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is integral windup, and how do you stop it?',
          look: ['integral', 'limit', 'saturated', 'overshoot', 'stop adding'],
          model: 'When the output is stuck at its limit, the error stays and the integral keeps growing. When the motor catches up, the big integral makes it overshoot. You stop adding to the integral while the output is at its limit, or you cap it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit 2 done: trusted readings, a sized motor, clean timing and a tuned loop. Next unit, you go to work.' },
    ],
    recap: [
      'Step test: jump the setpoint, log the output. Read rise time, overshoot, settling time and steady-state error.',
      'Overshoot % = (peak − final) ÷ final × 100.',
      'Tune PI by hand: raise Kp until it rings a little, halve it, then add Ki until the error is gone.',
      'Windup: the integral grows while the output is at its limit. Stop integrating then.',
    ],
    words: [
      { term: 'step response', means: 'how a system’s output behaves after a sudden jump in its setpoint' },
      { term: 'rise time', means: 'how long the output takes to climb most of the way to the new setpoint' },
      { term: 'overshoot', means: 'how far the output goes past its final value, often as a percent' },
      { term: 'settling time', means: 'how long until the output stays within a small band, often 2%, of its final value' },
      { term: 'PI controller', means: 'a controller with proportional and integral terms, and no derivative' },
      { term: 'anti-windup', means: 'stopping or capping the integral while the output is at its limit' },
    ],
    homework: {
      deed: 'Tune a PI speed loop in a spreadsheet and save the plots',
      how: '1. Start from your lesson 4 sheet: speed starts at 0, next speed = speed + 0.2 × (command − speed), setpoint 100.\n2. Add an integral column: integral = previous integral + Ki × error, but only when the previous step’s command was not stuck at 0 or 255 (that is your anti-windup).\n3. Command = Kp × error + integral, limited to 0 to 255. Fill down 40 steps.\n4. Use Kp = 2 and try Ki = 0, 0.2, 0.5 and 1.5. You should see about 67 with no integral, a slow creep toward 100 with 0.2, a clean settle at 100 with 0.5, and an overshoot past 105 that swings back with 1.5.\n5. Chart each run. Under the charts, write which you would keep and its overshoot.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'me304-9',
    title: 'On the Job: From a Datasheet to a Parts List',
    minutes: 13,
    goals: [
      'Read the parts of a datasheet that decide whether a part will work',
      'Write a bill of materials a buyer can order from',
      'Tell your manager what you chose and why, in a short message',
    ],
    steps: [
      {
        say: 'Welcome to unit 3, on the job. Each lesson is a case like one you will meet at work. Today your manager walks over with a request.',
        board: {
          title: 'ME 304 · Lesson 9: Datasheet to parts list',
          lines: [
            'Unit 3: On the Job',
            'The case: a bottle-capping line needs a sensor',
            '“Pick one, and send me a parts list with costs by Friday”',
            'Tools: datasheets, a distributor, a spreadsheet',
            'Result: a BOM and a short email',
          ],
        },
      },
      { say: 'The company builds bottle-capping machines. A new model needs a sensor to see each bottle on the conveyor, and the motor and driver to match.' },
      { say: 'Engineers buy parts from distributors such as Digi-Key and Mouser, or straight from the maker. Every part has a datasheet. Read it before you buy.' },
      {
        say: 'A datasheet has a standard shape. Learn where the important parts live and you can read one in minutes.',
        board: {
          title: 'Reading a datasheet',
          lines: [
            'Absolute maximum ratings: never go near these',
            'Recommended operating conditions: design inside these',
            'Electrical characteristics: min, typical, max',
            'Design to min and max, not to typical',
            'Pinout and the mechanical drawing: will it fit?',
          ],
        },
      },
      { say: 'The absolute maximum is where damage starts, not a target. A part run there will fail early, or at once. Stay inside the recommended conditions.' },
      {
        check: {
          ask: 'A sensor’s absolute maximum supply is 6 V. Its recommended range is 3.0 to 5.5 V. Your supply is 5 V ± 10%. Is that fine?',
          replies: [
            'No, because 5.5 V is close to 6 V',
            'Yes: the supply stays between 4.5 and 5.5 V, inside the recommended range',
            'Only if you run it at the typical value',
            'No, because it must run at exactly 6 V',
          ],
          right: 1,
          why: '5 V ± 10% runs from 4.5 to 5.5 V, all inside 3.0 to 5.5 V. You designed to the limits of your supply, which is the right habit.',
        },
      },
      { say: 'Factory sensors are not hobby parts. Most run on 24 volts DC and come in a sealed case. A photoelectric sensor sees a bottle break its light beam.' },
      { say: 'Their outputs come in two kinds, called PNP, which sources current, and NPN, which sinks it. The sensor must match the input card it plugs into.' },
      {
        say: 'Now the bill of materials, the BOM. It is the list a buyer orders from, so every line must name one exact part.',
        board: {
          title: 'A bill of materials',
          lines: [
            'Item · Qty · Manufacturer · Manufacturer part number',
            'Description · Supplier · Unit price · Extended price',
            'Extended price = quantity × unit price',
            'Lead time: how long until it ships',
            'A second source for parts that might run out',
          ],
        },
      },
      { say: 'The manufacturer part number is what matters. A description like “a 24 volt sensor” could be a hundred different parts. The number is one.' },
      {
        solve: {
          title: 'Total the parts list',
          prompt: 'Your BOM has 2 photoelectric sensors at $38.50 each, 1 gearmotor at $64.00, 1 motor driver at $22.75, and 4 connectors at $1.20 each. What is the total cost for one machine?',
          answer: 168.55,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$168.55'],
          hints: [
            'Extended price for each line = quantity × unit price.',
            '77.00 + 64.00 + 22.75 + 4.80 = ?',
          ],
          solution: 'Sensors 2 × 38.50 = 77.00. Motor 64.00. Driver 22.75. Connectors 4 × 1.20 = 4.80. Total = 77.00 + 64.00 + 22.75 + 4.80 = $168.55.',
          after: 'One hundred sixty-eight fifty-five. A buyer can order that line by line without asking you a thing.',
        },
      },
      {
        say: 'Before you send it, check the BOM like a stranger will read it. These are the mistakes that cost a week.',
        board: {
          title: 'BOM checks before you send',
          lines: [
            'Every line has a full manufacturer part number',
            'Quantities match the drawing',
            'The part is in stock, or the lead time is known',
            'The part is active, not “not recommended for new designs”',
            'Voltages match: a 24 V sensor on a 24 V supply',
          ],
        },
      },
      {
        check: {
          ask: 'A part’s page says “Not recommended for new designs.” What should you do?',
          replies: [
            'Buy it; it is cheaper now',
            'Choose a current part, or note the risk and a replacement',
            'Ignore it, since it is in stock',
            'Order a hundred spares and hide them',
          ],
          right: 1,
          why: 'The maker is winding the part down, and it may soon be gone. A new machine should use active parts, or the BOM should flag the risk and name a replacement.',
        },
      },
      { say: 'Last, tell your manager. Name the choice, the cost, the risk and what you need from them. Keep it to a few lines; attach the BOM.' },
      {
        note: {
          prompt: 'Write the three lines you would put first in the email to your manager about the sensor you chose.',
          example: 'I chose the 24 V photoelectric sensor in the BOM. One machine costs $168.55 in parts. Lead time is two weeks; I need your OK to order by Wednesday.',
        },
      },
      { pause: PAUSE },
      { say: 'Datasheet, BOM, email. That is a real day of engineering work, and you have just done one. Next, safety on the factory floor.' },
    ],
    recap: [
      'Design inside the recommended operating conditions, and to the min and max values, never to the absolute maximum.',
      'Factory sensors usually run on 24 V DC; a PNP or NPN output must match the input it plugs into.',
      'A BOM names each exact part by manufacturer part number, with quantity, supplier, price and lead time.',
      'Tell your manager the choice, the cost, the risk and what you need, in a few lines.',
    ],
    words: [
      { term: 'datasheet', means: 'the maker’s document giving a part’s ratings, behavior, pins and size' },
      { term: 'absolute maximum rating', means: 'a limit past which the part may be damaged; never a design target' },
      { term: 'BOM', means: 'bill of materials: the list of every part, with numbers, quantities and prices' },
      { term: 'MPN', means: 'manufacturer part number: the code that names exactly one part' },
      { term: 'lead time', means: 'how long a part takes to arrive after you order it' },
      { term: 'photoelectric sensor', means: 'a sensor that detects an object when it breaks or reflects a light beam' },
      { term: 'PNP / NPN output', means: 'a sensor output that sources (PNP) or sinks (NPN) current to its input' },
    ],
    homework: {
      deed: 'Write a real BOM for a small mechatronic build, with prices',
      how: '1. Choose a small build: an Arduino-controlled fan, or a robot car with two gearmotors.\n2. In a spreadsheet, make columns: item, qty, manufacturer, part number, description, supplier, unit price, extended price, link.\n3. Fill in at least six real parts from a distributor such as Digi-Key, Mouser or Adafruit. Use the real part numbers and today’s prices.\n4. Add a total. Mark any part that is out of stock.\n5. Write a three-line email to an imaginary manager: what it is, what it costs, what the risk is. Save both.',
      link: 'https://www.digikey.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'me304-10',
    title: 'On the Job: Guards, E-Stops and Lockout',
    minutes: 14,
    goals: [
      'Name the safeguards a moving machine needs and the U.S. rules behind them',
      'Explain why an emergency stop must not rely on ordinary code',
      'Work out how far a light curtain must stand from a hazard',
    ],
    steps: [
      {
        say: 'Today’s case: the plant’s safety lead asks you to review the safeguards on the new capping machine before it ships. Lives depend on this lesson.',
        board: {
          title: 'ME 304 · Lesson 10: Guards, e-stops, lockout',
          lines: [
            'First: design the hazard out',
            'Then: guards and interlocks keep people out',
            'Then: an e-stop anyone can reach',
            'For repair: lockout/tagout',
            'Last: warnings, training, protective gear',
          ],
        },
      },
      { say: 'That order is called the hierarchy of controls. Removing the hazard beats guarding it, and guarding beats a warning sign. Work from the top.' },
      { say: 'In the U.S., OSHA sets the law. Its machine guarding rule, 29 CFR 1910.212, says to guard points that pinch, cut or rotate.' },
      {
        say: 'A fixed guard is bolted on and needs a tool to remove. An interlocked guard is a door with a switch: open it and the machine stops.',
        board: {
          title: 'Guards and interlocks',
          lines: [
            'Fixed guard: needs a tool to remove',
            'Interlocked guard: opening it stops the hazard',
            'Light curtain: a beam grid that stops it when broken',
            'Never bypass an interlock to keep the line running',
            'Safety circuits use rated parts, not ordinary code',
          ],
        },
      },
      { say: 'Here is the ethics part. If someone tapes over an interlock to save time, you stop the line and report it. A guard bypassed is a guard missing.' },
      {
        say: 'The emergency stop is a red mushroom button on a yellow background. It latches when pressed and must be twisted or pulled to release.',
        board: {
          title: 'The emergency stop',
          lines: [
            'Red button, yellow background, easy to reach',
            'Latches down; releasing it must not restart',
            'Stop category 0: cut power at once',
            'Stop category 1: brake under control, then cut power',
            'U.S. machine wiring: NFPA 79 · e-stop design: ISO 13850',
          ],
        },
      },
      { say: 'An e-stop must work even if the microcontroller has crashed. So it is hardwired, through a safety relay or a safety-rated controller, not a pin.' },
      {
        check: {
          ask: 'A designer wires the e-stop to an Arduino input, and the code turns the motor off when it sees it. What is wrong?',
          replies: [
            'Nothing, as long as the code is tested',
            'If the code hangs, the stop fails; it must be hardwired through safety parts',
            'The button should be green',
            'It should restart the motor when released',
          ],
          right: 1,
          why: 'Ordinary code can hang, and ordinary pins can fail. An e-stop must cut the hazard through a safety relay or safety-rated controller that works on its own.',
        },
      },
      {
        say: 'A light curtain must stand far enough away that a hand cannot reach the hazard before it stops. The standard ISO 13855 gives the distance.',
        board: {
          title: 'Safety distance for a light curtain',
          lines: [
            'S = K × T + C',
            'K = 2000 mm/s, the speed of a reaching hand',
            'T = curtain response + machine stopping time',
            'C = 8 × (d − 14) mm, d = the beam spacing',
            'If S > 500 mm, recompute with K = 1600',
          ],
        },
      },
      { say: 'In the U.S., OSHA and the ANSI B11.19 standard use a similar formula with a hand speed of 63 inches a second. Measure the real stopping time.' },
      {
        solve: {
          title: 'How far away must the curtain be?',
          prompt: 'A light curtain has beams 30 mm apart (d = 30). Its response time plus the machine’s stopping time is 0.15 s. Using S = 2000 × T + 8 × (d − 14), how far from the hazard must it be, in mm?',
          answer: 428,
          unit: 'mm',
          hints: [
            '2000 mm/s × 0.15 s = 300 mm.',
            'C = 8 × (30 − 14) = 128 mm. Add them.',
          ],
          solution: 'K × T = 2000 × 0.15 = 300 mm. C = 8 × (30 − 14) = 128 mm. S = 300 + 128 = 428 mm, under 500, so K = 2000 stands.',
          after: 'Four hundred twenty-eight millimeters. Closer than that, and a fast hand gets there first.',
        },
      },
      { say: 'Now repair. Before anyone reaches into a machine, they lock out every energy source. OSHA’s rule for that is 29 CFR 1910.147.' },
      {
        lab: {
          title: 'Testing the safeguards on the test bench',
          at: 2,
          intro: 'Come over to the test bench. Its pull tester has a guard door with an interlock, an e-stop and a lockout point on its disconnect.',
          steps: [
            {
              do: 'Start a slow pull, then open the guard door',
              see: 'The crosshead stops within a fraction of a second. The screen says “Guard open.” Closing the door does not restart it; you must press Start again.',
            },
            {
              do: 'Start again, then hit the e-stop',
              see: 'Everything stops and the mushroom stays down. Twisting it to release only clears the stop. The machine waits, still, for a new start.',
            },
            {
              do: 'Lock out the disconnect',
              see: 'You switch the disconnect off, put your own padlock and tag on it, and keep the key. The hydraulic gauge drops to zero as the stored pressure bleeds off.',
            },
            {
              do: 'Decide the last step before reaching in',
              ask: 'The lock is on. What do you do before you put your hands in the machine?',
              replies: ['Try to start it, to prove it is dead', 'Nothing; the lock is enough', 'Ask someone to watch the switch'],
              right: 0,
              why: 'You verify. Press Start and check the gauges: nothing should move. Then return the controls to off. A lock on the wrong switch is a very common accident.',
            },
          ],
          record: 'In your own words: list the lockout steps you just did, in order.',
          after: 'Off, lock, tag, release stored energy, try to start. Every time, and every person puts on their own lock.',
        },
      },
      {
        check: {
          ask: 'Three technicians will work inside a machine. How many padlocks go on the disconnect?',
          replies: ['One, from the supervisor', 'Three, one from each person', 'None, if they work fast', 'Two, one each side'],
          right: 1,
          why: 'Each person puts on their own lock and keeps the key. The machine cannot be restarted until the last one takes theirs off.',
        },
      },
      { say: 'Your review goes back as a short report: each hazard, the safeguard that handles it, and anything still open. Sign it with the date.' },
      {
        explain: {
          ask: 'In your own words: why must releasing an e-stop or closing a guard never restart the machine by itself?',
          look: ['restart', 'surprise', 'person', 'start', 'reset'],
          model: 'Someone may still be in the machine, or think it is off. If it restarted on its own it could catch them. A person must deliberately press Start, once they know it is safe.',
        },
      },
      { pause: PAUSE },
      { say: 'Safety is not a section of the report. It is the reason for the report. Next time, a machine that misbehaves, and how to find out why.' },
    ],
    recap: [
      'Work down the hierarchy: remove the hazard, guard it, then e-stops, lockout, warnings and gear.',
      'In the U.S., OSHA 29 CFR 1910.212 covers machine guarding and 1910.147 lockout/tagout.',
      'An e-stop is hardwired through rated safety parts, latches, and never restarts the machine on release.',
      'Light curtain distance (ISO 13855): S = 2000 × T + 8 × (d − 14) mm; if over 500, recompute with 1600.',
    ],
    words: [
      { term: 'hierarchy of controls', means: 'the order of safety measures, from removing a hazard down to protective gear' },
      { term: 'interlock', means: 'a switch that stops the hazard when a guard is opened' },
      { term: 'e-stop', means: 'emergency stop: a latching red button that stops the machine in an emergency' },
      { term: 'light curtain', means: 'a grid of light beams that stops a machine when something breaks it' },
      { term: 'lockout/tagout', means: 'locking off and labeling every energy source before anyone works inside a machine' },
      { term: 'stored energy', means: 'energy left after power is off: springs, air or oil pressure, capacitors, raised parts' },
      { term: 'safety relay', means: 'a rated device that watches safety inputs and cuts power reliably' },
    ],
    homework: {
      deed: 'Do a safeguard review of one motorized machine in your home',
      how: '1. Pick a machine at home with a motor: a blender, a paper shredder, a washing machine or a garage door opener.\n2. Do not open it, take off any cover or defeat any switch. Look and read the manual only.\n3. Make a table: each hazard (pinch, cut, spin, crush), the safeguard that handles it (guard, interlock, lid switch, sensor), and how it stops.\n4. Find the manual online if you need it, and note any safety tests it tells the owner to do.\n5. Write two lines at the end: what is done well, and one thing you would improve. Save the page.',
      link: 'https://www.osha.gov/machine-guarding',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'me304-11',
    title: 'On the Job: Troubleshooting a Misbehaving Machine',
    minutes: 14,
    goals: [
      'Follow a step-by-step method to find a fault instead of guessing',
      'Check power, grounds and wiring first, with a multimeter',
      'Write a fault log that someone else can follow',
    ],
    steps: [
      {
        say: 'Today’s case is a service ticket: “The spindle on lathe 2 hunts and stutters at speed. Sometimes the controller resets.” You are sent to fix it.',
        board: {
          title: 'ME 304 · Lesson 11: Troubleshooting',
          lines: [
            '1. Reproduce it and describe it exactly',
            '2. Power and grounds first',
            '3. Split the system: sensor, controller, driver, motor',
            '4. Measure, do not guess; change one thing at a time',
            '5. Fix the cause, retest, and log it',
          ],
        },
      },
      { say: 'Most people start swapping parts. That is slow and costly, and it hides the real cause. A method finds it faster almost every time.' },
      { say: 'First, reproduce it. When does it happen? Cold or warm, at low speed or high, under load or empty? Write down exactly what you see.' },
      {
        say: 'Then check power first. Many strange faults are a supply sagging under the motor’s pull, or a ground that is loose.',
        board: {
          title: 'Power first',
          lines: [
            'Measure the supply at the board, not at the supply',
            'Measure it with the motor running and loaded',
            'Check every ground is joined and tight',
            'A sag below the controller’s minimum resets it',
            'Motor current and logic should not share thin wires',
          ],
        },
      },
      { say: 'Safety first, as always. On this machine we measure only the low-voltage control side. Mains wiring is for a qualified electrician, under lockout.' },
      {
        check: {
          ask: 'The controller resets each time the motor starts. What should you measure first?',
          replies: [
            'The encoder’s counts per revolution',
            'The supply voltage at the controller while the motor starts',
            'The motor’s no-load speed',
            'The color of the indicator LED',
          ],
          right: 1,
          why: 'A start pulls the stall current, which can drag the supply below what the controller needs. Measure at the controller, during the start. That points straight at power or wiring.',
        },
      },
      {
        say: 'Wires have resistance. Thin, long wires carrying motor current drop voltage, and every other part on them sees less.',
        board: {
          title: 'Voltage drop in a wire',
          lines: [
            'Drop = current × resistance of the whole loop',
            'Loop length = there and back',
            '22 AWG copper ≈ 0.053 Ω per meter',
            '18 AWG copper ≈ 0.021 Ω per meter',
            'Lower AWG number = thicker wire',
          ],
        },
      },
      {
        solve: {
          title: 'How much does the wire drop?',
          prompt: 'A motor draws 3 A through a cable 2 m long (so 4 m of wire, there and back) of 22 AWG copper at 0.053 Ω per meter. How many volts are lost in the wire?',
          answer: 0.64,
          tolerance: 0.02,
          unit: 'V',
          hints: [
            'Resistance of the loop = 4 m × 0.053 Ω/m.',
            'R = 0.212 Ω. Drop = 3 A × 0.212 Ω.',
          ],
          solution: 'R = 4 × 0.053 = 0.212 Ω. Drop = I × R = 3 × 0.212 = 0.636 V, about 0.64 V. With 18 AWG it would be 3 × 4 × 0.021 = 0.25 V.',
          after: 'Two-thirds of a volt gone in the wire. On a 5 V line that is enough to reset a controller.',
        },
      },
      { say: 'The fix for a drop like that: thicker wire, shorter runs, and a separate supply or separate wires for the motor and the logic.' },
      { say: 'Next, split the system in half. Does the controller see the right speed? If not, the fault is on the sensor side. If so, look at the output side.' },
      {
        lab: {
          title: 'Finding the fault on lathe 2',
          at: 1,
          intro: 'Come over to the lathe. Hollis has the stuttering spindle running, a meter and a laptop plotting the encoder’s speed reading.',
          steps: [
            {
              do: 'Run the spindle at 600 rpm and watch the plot',
              see: 'The plotted speed drops from 600 to 350 every few seconds. Hollis’s handheld tachometer shows no dip, only a surge to 680 just after each drop. The reading fails first.',
            },
            {
              do: 'Measure the encoder supply while it runs',
              see: 'The meter reads 4.95 V, steady. Power to the encoder is good, so you move on to its signal wiring.',
            },
            {
              do: 'Wiggle the encoder connector gently',
              see: 'The plot drops out each time you touch it. Hollis unplugs it: the ground pin is pushed back in its housing and barely touching.',
            },
            {
              do: 'Decide the fix',
              ask: 'What is the right fix before you close the ticket?',
              replies: [
                'Reseat or replace the pin, then retest at several speeds',
                'Raise the loop’s Kp so it ignores the drops',
                'Tape the connector and leave',
              ],
              right: 0,
              why: 'Fix the cause and prove it is fixed. Retuning the loop would hide a bad reading, not cure it, and tape is not a repair.',
            },
          ],
          record: 'In your own words: what told you the fault was in the reading and not in the spindle?',
          after: 'A loose pin, found in ten minutes by a method. Swapping the motor would have cost a day and fixed nothing.',
        },
      },
      { say: 'Notice the loop made it worse. The bad reading said the spindle was slow, so the loop pushed harder. A loop is only as good as its sensor.' },
      {
        check: {
          ask: 'You changed the driver and retuned the loop at the same time, and the fault went away. What is the problem with that?',
          replies: [
            'Nothing; it works now',
            'You do not know which change fixed it, or whether it will come back',
            'Drivers cannot be changed',
            'You should have changed the motor too',
          ],
          right: 1,
          why: 'Change one thing at a time and retest. Otherwise you cannot tell the cause, and the next person cannot learn from your fix.',
        },
      },
      { say: 'Good troubleshooters also ask what changed. A new part, a move, a software update, a new operator: faults often start the day after.' },
      {
        say: 'Last, the fault log. It goes into the machine’s maintenance record, so the next person starts where you finished.',
        board: {
          title: 'A fault log entry',
          lines: [
            'Date, machine, who',
            'Symptom: what, when, how often',
            'Tests done and what each showed',
            'Root cause, and the fix',
            'Retest result, and anything still to watch',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the fault log entry for lathe 2, in five short lines.',
          example: 'Dec 6, lathe 2. Speed reading dropped to 350 at 600 rpm; tach steady. Encoder supply 4.95 V, OK. Ground pin backed out of connector. Reseated pin; steady at 200, 600 and 1000 rpm.',
        },
      },
      { pause: PAUSE },
      { say: 'Reproduce, power first, split it, measure, fix the cause, log it. That method makes you the one they call. Next: the factory’s own computers.' },
    ],
    recap: [
      'Do not swap parts at random. Reproduce, check power and grounds, split the system, measure, change one thing.',
      'Measure the supply at the board, under load. A sag on start can reset the controller.',
      'Wire drop = current × loop resistance; 22 AWG copper is about 0.053 Ω per meter.',
      'Fix the root cause, retest, and write a log entry the next person can follow.',
    ],
    words: [
      { term: 'troubleshooting', means: 'finding the cause of a fault by a careful, step-by-step method' },
      { term: 'root cause', means: 'the real reason a fault happens, not just its symptom' },
      { term: 'multimeter', means: 'a handheld meter that measures voltage, current and resistance' },
      { term: 'voltage drop', means: 'the voltage lost across a wire or part as current flows through it' },
      { term: 'AWG', means: 'American Wire Gauge: a wire size; a smaller number is a thicker wire' },
      { term: 'fault log', means: 'a written record of a fault, the tests done, the fix and the retest' },
    ],
    homework: {
      deed: 'Break a Tinkercad circuit three ways and write a fault log for each',
      how: '1. Rebuild one of your earlier Tinkercad circuits that works, such as the TMP36 reader or the servo sweep. Save a copy.\n2. Ask a friend to make three faults, one at a time, without telling you what, or make them yourself: a missing ground, a wire on the wrong pin, a wrong number in the code.\n3. For each, run it, describe the symptom, then find the fault by the method: power and grounds, then the signal path, then the code.\n4. Write a five-line fault log entry for each: symptom, tests, cause, fix, retest. Save the page.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'me304-12',
    title: 'On the Job: PLCs and the Factory Floor',
    minutes: 14,
    goals: [
      'Explain what a PLC does and how its scan cycle works',
      'Read a start/stop rung of ladder logic',
      'Scale a 4–20 mA signal into a real value',
    ],
    steps: [
      {
        say: 'Today’s case: you join a plant’s controls team. The machines here are not run by hobby boards. They are run by PLCs.',
        board: {
          title: 'ME 304 · Lesson 12: PLCs on the factory floor',
          lines: [
            'PLC: programmable logic controller',
            'A rugged computer for machines, built to run for years',
            'Inputs and outputs on 24 V DC cards',
            'Programmed in ladder logic and other IEC 61131-3 languages',
            'Common makers: Rockwell Allen-Bradley, Siemens, and others',
          ],
        },
      },
      { say: 'A PLC is the same idea as your microcontroller: read, decide, drive. But it is built for heat, dust and electrical noise, and for a decade of shifts.' },
      {
        say: 'It runs in a scan cycle. Read every input, solve the program top to bottom, write every output, and start again, often every few milliseconds.',
        board: {
          title: 'The scan cycle',
          lines: [
            '1. Read all inputs into memory',
            '2. Solve the program, rung by rung, top to bottom',
            '3. Write all outputs at once',
            '4. Housekeeping, then repeat',
            'Scan time: often a few to tens of milliseconds',
          ],
        },
      },
      { say: 'The standard for PLC languages is IEC 61131-3. Ladder logic is the most used in the U.S., because it looks like the relay wiring electricians know.' },
      {
        say: 'Here is the most common rung in the world: start and stop a motor. Power flows left to right, through the contacts, to the coil.',
        board: {
          title: 'The start/stop seal-in rung',
          code: '  STOP      START         MOTOR\n--] [---+---] [---+-------( )--\n        |         |\n        +---] [---+\n            MOTOR',
        },
      },
      { say: 'Press START and the MOTOR coil turns on. Its own contact, below START, then holds the rung true when you let go. That is the seal-in.' },
      { say: 'The STOP button is wired normally closed, so the input is on until pressed. A broken wire then stops the motor, instead of making it unstoppable.' },
      {
        check: {
          ask: 'Why is the stop button wired normally closed, so that the input is on until you press it?',
          replies: [
            'It uses less power',
            'A cut wire then stops the machine instead of disabling the stop',
            'PLCs cannot read open contacts',
            'It makes the motor start faster',
          ],
          right: 1,
          why: 'If the wire breaks, the input goes off, exactly as if STOP were pressed. The failure is safe. A normally open stop with a broken wire could never stop the motor.',
        },
      },
      {
        say: 'Factory sensors often send a current, 4 to 20 milliamps, instead of a voltage. The voltage lost along a long wire does not change the current.',
        board: {
          title: 'The 4–20 mA signal',
          lines: [
            '4 mA = bottom of the range · 20 mA = top',
            'value = low + (mA − 4) ÷ 16 × (high − low)',
            'Worked: 0–10 bar sensor reads 12 mA',
            '= 0 + (12 − 4) ÷ 16 × 10 = 5 bar',
            '0 mA means a broken wire, not zero',
          ],
        },
      },
      { say: 'That last line is why industry chose 4, not 0. A dead wire reads 0 milliamps, which is not a valid value, so the PLC can raise an alarm.' },
      {
        solve: {
          title: 'Scale a 4–20 mA temperature',
          prompt: 'A temperature transmitter sends 4 mA at 0 °C and 20 mA at 150 °C. The PLC reads 9.6 mA. What is the temperature, in °C?',
          answer: 52.5,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            'value = 0 + (9.6 − 4) ÷ 16 × 150.',
            '5.6 ÷ 16 = 0.35. Multiply by 150.',
          ],
          solution: '(9.6 − 4) ÷ 16 = 0.35 of the range. 0.35 × 150 = 52.5 °C.',
          after: 'Fifty-two and a half degrees. The same straight line as your ADC, just with a live zero.',
        },
      },
      {
        check: {
          ask: 'A 4–20 mA pressure sensor suddenly reads 0 mA. What is the most likely meaning?',
          replies: ['Zero pressure', 'A broken wire or a failed sensor', 'Full pressure', 'The PLC is in a fast scan'],
          right: 1,
          why: 'Zero pressure would read 4 mA. Below about 3.6 mA the signal is out of range, so something is broken. The program should alarm, not act on it.',
        },
      },
      { say: 'The same pattern of scaling runs through this whole class: a raw signal, a straight line, a real value you can trust.' },
      {
        explain: {
          ask: 'In your own words: why does a 4–20 mA signal start at 4 mA and not at 0?',
          look: ['broken', 'wire', 'zero', 'fault', 'alarm'],
          model: 'So a real zero reads 4 mA, and 0 mA can only mean a fault such as a broken wire or a dead sensor. The PLC can tell the two apart and raise an alarm.',
        },
      },
      { say: 'Changes on a running line are controlled. You test offline, follow the plant’s change process, and leave a clear handoff for the next shift.' },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'You added a jam sensor to conveyor 3. It stops the motor if a bottle is stuck for 2 seconds; an operator presses RESET to restart. Write a short handoff note to the night shift lead.',
          starter: 'hi, did some stuff on the conveyor, should be ok',
          tests: [
            { name: '40 to 120 words', words: [40, 120] },
            { name: 'Names conveyor 3', uses: 'conveyor 3', flags: 'i' },
            { name: 'Says what the jam sensor does', uses: 'jam', flags: 'i' },
            { name: 'Gives the 2-second time', uses: '2[- ]?s(ec)?|two seconds|2 seconds', flags: 'i' },
            { name: 'Tells them how to restart', uses: 'reset', flags: 'i' },
            { name: 'Says how it was tested', uses: 'test', flags: 'i' },
          ],
          hints: [
            'Start with what changed, then what the operators will see, then how to restart, then how you tested it.',
            'End with who to call if something is wrong, and when you will be back.',
          ],
          solution: 'Hi Dana,\n\nToday I added a jam sensor to conveyor 3. If a bottle stays stuck in front of it for 2 seconds, the conveyor stops and the panel shows “Jam.” Clear the bottle, then press RESET to restart; it will not restart by itself. I tested it ten times with a stuck bottle and it stopped every time. If anything looks wrong, call me on my cell. I am back at 7 a.m.\n\nThanks,\nSam',
          review: 'Clear, short, and useful at 2 a.m.: what changed, what operators will see, how to recover, how it was tested, and who to call.',
          after: 'That note will save someone a confused night. Handoffs are part of the job, not extra to it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit 3: a parts list, a safety review, a fault found and a factory handoff. Next unit, a project of your own, from plan to proof.' },
    ],
    recap: [
      'A PLC is a rugged controller for machines: read all inputs, solve the program, write all outputs, repeat.',
      'Ladder logic, defined in IEC 61131-3, is the common U.S. PLC language; the seal-in rung starts and holds a motor.',
      'Stop buttons are wired normally closed, so a broken wire stops the machine.',
      '4–20 mA: value = low + (mA − 4) ÷ 16 × span; 0 mA means a fault, not zero.',
    ],
    words: [
      { term: 'PLC', means: 'programmable logic controller: a rugged industrial computer that runs machines' },
      { term: 'scan cycle', means: 'a PLC’s repeating loop: read inputs, solve the program, write outputs' },
      { term: 'ladder logic', means: 'a PLC language drawn like relay wiring, with contacts and coils on rungs' },
      { term: 'seal-in', means: 'a contact from the output that holds the rung on after the start button is released' },
      { term: 'normally closed', means: 'a contact that conducts until it is pressed or operated' },
      { term: '4–20 mA', means: 'an industrial signal where 4 mA is the bottom of the range and 20 mA the top' },
    ],
    homework: {
      deed: 'Draw a start/stop rung with a jam stop and write a handoff note',
      how: '1. On paper or in a free online ladder simulator, draw the start/stop seal-in rung from class.\n2. Add a normally closed jam-sensor contact in series with STOP, so a jam stops the motor too.\n3. Walk through it in writing: what happens on START, on STOP, on a jam, and on a broken STOP wire.\n4. Write a five-line handoff note to an imaginary night-shift lead about the change.\n5. Photograph the drawing and keep it with the note.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'me304-13',
    title: 'Project: Plan a Fan That Holds a Temperature',
    minutes: 14,
    goals: [
      'Write requirements for a small machine as numbers you can test',
      'Draw its block diagram, pin map and parts list',
      'Work out the control law before you wire anything',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will build a fan that switches on and speeds up as it gets warm. At the end you keep it and show it.',
        board: {
          title: 'ME 304 · Lesson 13: Plan the project',
          lines: [
            'The project: a temperature-controlled fan',
            'Sensor: a TMP36 · Controller: an Arduino Uno',
            'Actuator: a DC fan motor through a transistor',
            'Built free in Tinkercad Circuits (or on a real kit)',
            'Today: requirements, diagram, parts, control law',
          ],
        },
      },
      { say: 'Why a fan? It uses every unit: a sensor you scale, a motor and its driver, timing without delay, and a control law. Computers and cars use one.' },
      { say: 'Build it free in Tinkercad Circuits. Own a starter kit? Build it in real life, low voltage only: a small 5 V fan on a AA battery pack.' },
      {
        say: 'Requirements first. Each one a number, each one testable. Here is my set. You may choose your own numbers.',
        board: {
          title: 'Requirements: my sample',
          lines: [
            'R1: at or below 25 °C the fan is off',
            'R2: above 25 °C, duty = 51 × (T − 25), full at 30 °C',
            'R3: when on, duty is at least 80, so the fan turns',
            'R4: prints temperature and duty once a second',
            'R5: an impossible reading runs the fan full and says so',
          ],
        },
      },
      { say: 'R3 is from real life. A small fan will not start at a low duty; it just hums. So once it is on, we never give it less than 80 out of 255.' },
      { say: 'R5 is a fail-safe. If the sensor wire falls off, the safe guess is that it is hot. A fan running for no reason is better than a part cooking.' },
      { say: 'A loose input pin floats and can read anything. So a 100 kΩ resistor from A0 to ground pulls it to 0, which reads as −50 °C: plainly a fault.' },
      {
        check: {
          ask: 'Which of these is a requirement you can test?',
          replies: [
            'The fan should respond nicely to heat',
            'At or below 25 °C the fan is off',
            'The code should be clean',
            'It should feel quick',
          ],
          right: 1,
          why: 'You can set 25 °C and look: off or not. The others are opinions, and you could never prove you had met them.',
        },
      },
      {
        say: 'Now the block diagram. Draw it left to right, the way the signal flows, and label every wire with its pin.',
        board: {
          title: 'Block diagram and pin map',
          lines: [
            'TMP36 → A0 (100 kΩ to GND) → Uno → pin 9 → 1 kΩ → base',
            'Transistor switches the motor’s low side to ground',
            'Motor on its own supply, flyback diode across it',
            'Grounds joined: Uno GND and motor supply −',
            'USB to a laptop: the Serial Monitor log',
          ],
        },
      },
      { say: 'Never mains power for this project. A fan that plugs into the wall is a job for a licensed electrician, not a first build.' },
      { say: 'Each block is a lesson you have had. Sensor and scaling from lessons 1 and 5. Driver from 2 and 6. Timing from 7. The control law from 4 and 8.' },
      {
        say: 'Here is the control law worked for one temperature, so you know what to expect before you test.',
        board: {
          title: 'The control law, worked',
          lines: [
            'At 27 °C: 51 × (27 − 25) = 102 → duty 102',
            '102 ÷ 255 = 40% of the time on',
            'At 25.5 °C: 51 × 0.5 = 25.5 → raised to 80 (R3)',
            'At 31 °C: 306 → capped at 255 (full)',
            'This is proportional control with limits',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the duty at 28 °C',
          prompt: 'Using R2 and R3 (duty = 51 × (T − 25), at least 80 when on, at most 255), what duty does the fan get at 28 °C?',
          answer: 153,
          unit: 'out of 255',
          hints: [
            'T − 25 = 3.',
            '51 × 3 = 153. Is that between 80 and 255?',
          ],
          solution: '51 × (28 − 25) = 153. It is above 80 and below 255, so the duty is 153, which is 60% on.',
          after: 'One hundred fifty-three. Write that in your test table now; in lesson 15 you will check it.',
        },
      },
      {
        check: {
          ask: 'The sensor wire comes loose and the code reads −50 °C. What should the fan do under R5?',
          replies: ['Stay off, since it is cold', 'Run full and report a fault', 'Run at duty 80', 'Turn on and off each second'],
          right: 1,
          why: '−50 °C is impossible indoors, so it means a fault. The safe choice for cooling is full speed, plus a message so a person fixes it.',
        },
      },
      { say: 'Last, the parts list and the plan: which file, which pins, which tests. A short plan now saves an hour of rewiring later.' },
      {
        note: {
          prompt: 'Write your own five requirements for the fan, each with a number you can test.',
          example: 'R1 off at or below 24 °C. R2 duty = 60 × (T − 24), full at 28 °C. R3 minimum 90. R4 log every second. R5 fault → full.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step done in real life. Choose your numbers; they need not match mine. Next time, you build it.' },
    ],
    recap: [
      'The project: a TMP36, an Uno and a fan through a transistor, holding a temperature by proportional control.',
      'Write requirements as numbers you can test, including a minimum duty and a fail-safe for a bad sensor.',
      'Draw the block diagram with pins, and work out the control law at a few temperatures before you build.',
      'Duty = 51 × (T − 25), at least 80 when on, at most 255: 102 at 27 °C, 153 at 28 °C.',
    ],
    words: [
      { term: 'requirement', means: 'a target written as a number or test the design must meet' },
      { term: 'block diagram', means: 'a drawing of a system as boxes joined by the signals between them' },
      { term: 'pin map', means: 'a list of which wire goes to which pin of the controller' },
      { term: 'control law', means: 'the rule that turns a measurement into a command' },
      { term: 'fail-safe', means: 'a design that goes to the safest state when something breaks' },
      { term: 'duty', means: 'the PWM value, 0 to 255, that sets the share of time the output is on' },
    ],
    homework: {
      deed: 'Write the fan’s requirements, block diagram, pin map and parts list',
      how: '1. Choose your numbers: an off temperature, a gain, a full-speed temperature and a minimum duty.\n2. Write five requirements, each with a number and a way to test it.\n3. Draw the block diagram by hand or in a free drawing tool, with every pin labeled.\n4. List the parts: Uno, TMP36, NPN transistor, 1 kΩ and 100 kΩ resistors, diode, DC motor, battery or supply.\n5. Work out the duty at three temperatures and write them in a test table with an empty “measured” column. Save it all as one page.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'me304-14',
    title: 'Project: Build and Code the Fan',
    minutes: 14,
    goals: [
      'Wire the sensor, the transistor driver and the motor correctly',
      'Write the code with millis() timing and the control law',
      'Bring it up one block at a time',
    ],
    steps: [
      {
        say: 'Today you build it. The rule for bringing up any machine: one block at a time. Sensor first, then the motor, then join them with the law.',
        board: {
          title: 'ME 304 · Lesson 14: Build it',
          lines: [
            'Block 1: the sensor, printed in °C',
            'Block 2: the motor, at a fixed duty',
            'Block 3: the control law joining them',
            'Test each block before adding the next',
            'Save a copy after each one works',
          ],
        },
      },
      { say: 'Why one block at a time? If you wire it all and it fails, the fault could be anywhere. One block, and it can only be in the new part.' },
      { say: 'Block 1 is your lesson 5 homework: TMP36 to A0, printed in degrees. Check it reads what the slider says before you go on.' },
      {
        say: 'Block 2 is the driver. A low-side switch: the transistor sits between the motor and ground, and pin 9 turns it on through a resistor.',
        board: {
          title: 'Wiring the driver',
          lines: [
            'Pin 9 → 1 kΩ → transistor base',
            'Emitter → ground',
            'Collector → motor → motor supply +',
            'Diode across the motor, stripe to the + side',
            'Motor supply − joined to Uno GND',
          ],
        },
      },
      { say: 'The diode’s stripe is its cathode. It goes to the positive side, so the diode only conducts the motor’s spike when the transistor turns off.' },
      {
        check: {
          ask: 'You wire the flyback diode the wrong way round, stripe to ground side. What happens when the transistor turns on?',
          replies: [
            'Nothing different',
            'The diode shorts the supply through the transistor, and parts may burn',
            'The motor runs faster',
            'The sensor reads higher',
          ],
          right: 1,
          why: 'Backwards, the diode conducts the full supply straight through the transistor to ground, bypassing the motor. Stripe to the positive side.',
        },
      },
      {
        say: 'The resistor sets the base current. A pin gives 5 volts, and the base drops about 0.7. Ohm’s law gives the rest.',
        board: {
          title: 'Base current, worked',
          lines: [
            'Ib = (5 V − 0.7 V) ÷ R',
            'With 1 kΩ: 4.3 ÷ 1000 = 4.3 mA',
            'Well under the pin’s 20 mA',
            'Enough to switch a small motor fully on',
            'For bigger motors: a logic-level MOSFET',
          ],
        },
      },
      { say: 'Test block 2 alone: write a fixed analogWrite of 150 and check the motor turns. Then 0, and check it stops.' },
      {
        solve: {
          title: 'Your turn: base current with 2.2 kΩ',
          prompt: 'You use a 2.2 kΩ base resistor instead. The pin gives 5 V and the base drops 0.7 V. What is the base current, in mA?',
          answer: 1.95,
          tolerance: 0.05,
          unit: 'mA',
          hints: [
            'Ib = (5 − 0.7) ÷ 2200.',
            '4.3 ÷ 2200 = 0.00195 A. Turn it into mA.',
          ],
          solution: 'Ib = (5 − 0.7) ÷ 2200 = 0.00195 A = 1.95 mA.',
          after: 'About 2 mA. Less drive, so check the transistor’s datasheet that it is still enough to switch your motor fully on.',
        },
      },
      {
        say: 'Block 3 is the code. Keep the law in its own small function, so you can test it alone. Here is my version of the core.',
        board: {
          title: 'The core of the code',
          code: 'float readC() {\n  float v = analogRead(A0) * 5.0 / 1023.0;\n  return (v - 0.5) * 100.0;\n}\nint dutyFor(float t) {\n  if (t < -40 || t > 125) return 255; // fault\n  if (t <= 25) return 0;\n  int d = 51 * (t - 25);\n  if (d > 255) d = 255;\n  if (d < 80) d = 80;   // so it turns\n  return d;\n}',
        },
      },
      { say: 'In loop(), every 1,000 milliseconds by millis(): read the temperature, work out the duty, analogWrite it to pin 9, and print both. No delay().' },
      {
        check: {
          ask: 'Where should the fault test for an impossible temperature go in dutyFor()?',
          replies: [
            'First, before any other rule',
            'Last, after the limits',
            'Only in setup()',
            'Nowhere; the sensor cannot fail',
          ],
          right: 0,
          why: 'Check the impossible case first. If it came after “t <= 25 return 0”, a reading of −50 would turn the fan off, the opposite of fail-safe.',
        },
      },
      { say: 'Test dutyFor() on its own too. Print what it returns for 20, 26, 28 and 35 degrees and compare with your table from last time.' },
      { say: 'Bring-up mistakes I see every term: the motor wired to the Uno’s 5 V pin, grounds not joined, the sensor turned backward. Check those three first.' },
      {
        lab: {
          title: 'The real fan on the bench',
          at: 0,
          intro: 'Come to the demonstration table. Here it is built in hardware: an Uno, a TMP36 with a 100 kΩ pull-down on A0, a transistor, a diode, a 5 V fan.',
          steps: [
            {
              do: 'Power it up in a 22 °C room',
              see: 'The Serial Monitor prints “22.0 C duty 0” every second. The fan is still. Block 1 and the off rule work.',
            },
            {
              do: 'Hold the sensor between your fingers',
              see: 'The reading climbs: 25.4, 26.9, 28.3 °C. The fan kicks on and speeds up, and the printed duty climbs with it: 80, 96, 168.',
            },
            {
              do: 'Pull the sensor’s signal wire out',
              see: 'The pull-down drags A0 to 0, the reading drops to −50 °C, and the fan runs full. The monitor prints “SENSOR FAULT.” The fail-safe works.',
            },
            {
              do: 'Predict the duty at 29 °C',
              ask: 'Using duty = 51 × (T − 25), at least 80, at most 255, what duty do you expect at 29 °C?',
              replies: ['80', '204', '255'],
              right: 1,
              why: '51 × (29 − 25) = 204. That is between 80 and 255, so the duty is 204.',
            },
          ],
          record: 'In your own words: which block did you test first, and why does that order matter?',
          after: 'It works because it was brought up one block at a time. When something broke, you knew which block to look in.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you bring a machine up one block at a time instead of wiring it all and pressing run?',
          look: ['block', 'test', 'fault', 'find', 'one at a time'],
          model: 'If you build it all at once and it fails, the fault could be anywhere. Testing each block before adding the next means a new problem can only be in the part you just added, so it is quick to find.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is to build it in Tinkercad. Next time, we test it against every requirement and make it better.' },
    ],
    recap: [
      'Bring it up one block at a time: sensor, then motor at a fixed duty, then the control law.',
      'Low-side driver: pin 9 → 1 kΩ → base; emitter to ground; motor to supply +; diode stripe to +; grounds joined.',
      'Base current = (5 − 0.7) ÷ R: 4.3 mA with 1 kΩ, well under a pin’s limit.',
      'Keep the law in its own function, test the fault case first, and run it on millis(), not delay().',
    ],
    words: [
      { term: 'bring-up', means: 'getting a new machine working for the first time, one block at a time' },
      { term: 'low-side switch', means: 'a transistor between the load and ground that turns the load on and off' },
      { term: 'base resistor', means: 'the resistor that limits the current from a pin into a transistor’s base' },
      { term: 'cathode', means: 'the end of a diode marked with a stripe; current leaves it' },
      { term: 'MOSFET', means: 'a transistor switched by voltage, used for larger motor currents' },
    ],
    homework: {
      deed: 'Build and code the temperature-controlled fan in Tinkercad',
      how: '1. In Tinkercad Circuits, add an Uno, a TMP36, an NPN transistor, a 1 kΩ resistor, a 100 kΩ resistor (A0 to GND), a diode, a DC motor and a 9V battery.\n2. Wire block 1 (the sensor) and test it. Then block 2: the driver from class, with pin 9 at a fixed analogWrite of 150. Test it.\n3. Add the control law with your own numbers, on a 1,000 ms millis() timer, printing temperature and duty.\n4. Run it and move the sensor slider through your range.\n5. Save the design and a screenshot of the circuit and the Serial Monitor.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'me304-15',
    title: 'Project: Test It and Make It Better',
    minutes: 14,
    goals: [
      'Test the fan against every requirement and record pass or fail',
      'Find the chatter at the switch-on point and cure it with hysteresis',
      'Improve the design and save it as revision B',
    ],
    steps: [
      {
        say: 'Your fan runs. Now prove it meets what you promised, find where it does not, and make it better. That is what a test engineer does.',
        board: {
          title: 'ME 304 · Lesson 15: Test and improve',
          lines: [
            'Test every requirement, one row each',
            'Expected, measured, pass or fail',
            'Test the edges: just below, at, just above',
            'Test the faults on purpose',
            'Fix, retest, save as revision B',
          ],
        },
      },
      {
        say: 'Here is my test table. Each row sets the slider, waits two seconds, and writes down the printed duty.',
        board: {
          title: 'Test table: my sample',
          lines: [
            '20 °C → expect 0 · measured 0 · PASS',
            '26 °C → expect 80 · measured 80 · PASS',
            '28 °C → expect 153 · measured 153 · PASS',
            '35 °C → expect 255 · measured 255 · PASS',
            'Wire off → expect 255 + fault · PASS',
          ],
        },
      },
      { say: 'Write the expected value before you run each test. If you write it after, you will talk yourself into whatever you see.' },
      { say: 'Do not test only the middle. Faults hide at the edges: right at 25 °C, right at the top, and when the sensor is unplugged.' },
      { say: 'Now the problem my test found. Near 25 °C the fan clicks on, off, on, off, every second or two. Why? Look at the ADC’s resolution.' },
      {
        say: 'One ADC count is 4.9 millivolts, and the TMP36 gives 10 millivolts a degree. So one count is about half a degree.',
        board: {
          title: 'Why it chatters',
          lines: [
            '1 count = 5 V ÷ 1023 ≈ 4.89 mV',
            'TMP36: 10 mV per °C → 1 count ≈ 0.49 °C',
            'Noise of one count swings 24.8 ↔ 25.3 °C',
            'One threshold at 25 °C → on, off, on, off',
            'The cure: hysteresis, and averaging',
          ],
        },
      },
      {
        solve: {
          title: 'Degrees per count',
          prompt: 'An Uno (10-bit, 5 V reference) reads a TMP36, which gives 10 mV per °C. How many °C is one ADC count?',
          answer: 0.49,
          tolerance: 0.01,
          unit: '°C',
          hints: [
            'One count = 5 V ÷ 1023 in volts.',
            '0.00489 V ÷ 0.010 V per °C = ?',
          ],
          solution: 'One count = 5 ÷ 1023 = 0.00489 V = 4.89 mV. 4.89 mV ÷ 10 mV per °C = 0.49 °C per count.',
          after: 'About half a degree. Your fan cannot tell 25.0 from 25.3, and now you know why.',
        },
      },
      { say: 'Hysteresis is the cure from lesson 3: two thresholds. Turn on above 26 °C, turn off below 25 °C. In between, keep doing what you were doing.' },
      { say: 'Chatter is not just annoying. Every start pulls stall current, heats the driver and wears a fan’s bearings. A relay would wear out fast.' },
      {
        lab: {
          title: 'Curing the chatter',
          at: 0,
          intro: 'Come over to the demonstration table. The real fan is running with one threshold at 25 °C, and I have warmed the room a little.',
          steps: [
            {
              do: 'Watch the fan near 25 °C for a minute',
              see: 'The reading flips between 24.8 and 25.3 °C. The fan clicks on and off eleven times in a minute. That wears the fan and annoys everyone.',
            },
            {
              do: 'Load revision B: on above 26, off below 25',
              see: 'The fan stays off at 25.3. Warm the sensor to 26.2 and it turns on; it stays on as the reading wobbles between 25.3 and 25.8, and turns off only at 24.8.',
            },
            {
              do: 'Add an average of 8 readings',
              see: 'The printed temperature now moves smoothly in steps of a tenth or two, instead of jumping half a degree.',
            },
            {
              do: 'Predict the cost of a big average',
              ask: 'What would averaging 256 readings, read once a second, cost you?',
              replies: ['Nothing at all', 'The fan would react minutes late', 'The fan would run backward'],
              right: 1,
              why: 'A moving average of 256 one-second readings spans over four minutes. It would be very smooth and very late. Keep N small for things that must react.',
            },
          ],
          record: 'In your own words: what did hysteresis change, and what did averaging change?',
          after: 'Hysteresis stopped the switching. Averaging steadied the number. Two small changes, and the machine feels finished.',
        },
      },
      {
        check: {
          ask: 'Revision B turns the fan on above 26 °C and off below 25 °C. The fan is off and the reading is 25.6 °C. What happens?',
          replies: ['It turns on', 'It stays off', 'It runs full', 'It reports a fault'],
          right: 1,
          why: '25.6 °C is between the thresholds, so the fan keeps its state. It was off, so it stays off until the reading goes above 26 °C.',
        },
      },
      {
        say: 'Average the readings too. Keep the last eight in a small array, and use their mean. Then retest every row, not just the one you fixed.',
        board: {
          title: 'A moving average of four, worked',
          lines: [
            'Readings: 150, 154, 152, 156',
            'Sum = 612',
            'Mean = 612 ÷ 4 = 153',
            '153 counts → 0.748 V → 24.8 °C',
            'Change one thing, then rerun the whole table',
          ],
        },
      },
      {
        check: {
          ask: 'You fixed the chatter. Which tests should you run again?',
          replies: [
            'Only the test at 25 °C',
            'Every row of the test table',
            'None; it is fixed',
            'Only the fault test',
          ],
          right: 1,
          why: 'A fix in one place can break another. Rerunning every row is called regression testing, and it is how you know revision B is better and not just different.',
        },
      },
      { say: 'Your fan passed my five rows, but passing is not the same as good. The chatter passed every row and still needed fixing. Watch it run.' },
      { say: 'Write a short revision note: what changed, why, and the new test results. A design with a history is a design people trust.' },
      {
        note: {
          prompt: 'Write the revision note for your fan: what you changed from A to B, why, and the result.',
          example: 'Rev B: on above 26 °C, off below 25 °C, and an 8-reading average. Rev A chattered 11 times a minute near 25 °C; rev B none. All 6 tests pass.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step done in real life: run the table, find what fails, fix it and save revision B. Next time, you finish it and show it.' },
    ],
    recap: [
      'Test every requirement in a table: input, expected, measured, pass or fail. Test the edges and the faults.',
      'One ADC count on a TMP36 is about 0.49 °C, so a single threshold chatters.',
      'Hysteresis (on above 26, off below 25) stops chatter; a small moving average steadies the reading.',
      'After any fix, rerun every test, and write a revision note.',
    ],
    words: [
      { term: 'test table', means: 'a list of tests, each with its input, expected result, measured result and pass or fail' },
      { term: 'edge case', means: 'a test at the limit of a range, where faults often hide' },
      { term: 'chatter', means: 'rapid on-off switching around a single threshold' },
      { term: 'hysteresis', means: 'using two thresholds, one to turn on and a lower one to turn off' },
      { term: 'regression testing', means: 'rerunning all the old tests after a change, to catch new breaks' },
      { term: 'revision', means: 'a saved, named version of a design, with a note of what changed' },
    ],
    homework: {
      deed: 'Test your fan against every requirement, fix it and save revision B',
      how: '1. Make a copy of your Tinkercad design and call it revision B.\n2. Run your test table: at least six rows, including just below and just above your switch-on point, full speed, and the sensor wire removed.\n3. Fill in measured and pass or fail for each row.\n4. Add hysteresis (two thresholds) and a moving average of 4 to 8 readings. Rerun every row.\n5. Write a four-line revision note: what changed, why, and the new results. Save the table and both designs.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'me304-16',
    title: 'Project: Finish It and Show It',
    minutes: 13,
    goals: [
      'Package the project as a short report, a demo and a shared design',
      'Write résumé bullets and tell the project as an interview story',
      'Choose what to learn next in mechatronics',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. Your fan works and has been tested. Today you package it so other people can see what you did.',
        board: {
          title: 'ME 304 · Lesson 16: Finish and show',
          lines: [
            'A one-page report: the README',
            'A 30- to 60-second demo video',
            'The shared design and the code',
            'Résumé bullets and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The README is the front page. Someone should understand it in one minute. Keep these parts, in this order.',
        board: {
          title: 'The README',
          lines: [
            'What it is, in one sentence, with a picture',
            'Requirements, and the test table with results',
            'Block diagram, pin map and parts list',
            'What you changed in revision B, and why',
            'What you would do next, and honest limits',
          ],
        },
      },
      { say: 'Honest limits matter. Built it in a simulator? Say so. Say it uses proportional control, no integral. People trust those who say what they left out.' },
      { say: 'The demo video: 30 to 60 seconds, a screen recording is fine. Show it off, warm it, watch it speed up, pull the sensor wire, show the fault.' },
      { say: 'Share the design. Tinkercad lets you share a link to it. Put the code in a GitHub repository or a shared folder, with the README beside it.' },
      {
        say: 'Now the résumé. A project goes under a Projects heading. Each bullet starts with a verb, says what you did, and gives a number.',
        board: {
          title: 'Résumé bullets',
          lines: [
            'Verb + what you did + the result, with a number',
            'Weak: “Worked on a fan project”',
            'Strong: “Designed and tested a temperature-',
            ' controlled fan (Arduino, TMP36, PWM); 6/6 tests pass”',
            'Simulated? Say so: “in Tinkercad Circuits”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Responsible for a fan',
            'Did Arduino stuff',
            'Built an Arduino fan controller; hysteresis cut its chatter from 11 to 0 a minute',
            'Passionate about mechatronics',
          ],
          right: 2,
          why: 'It starts with a verb, names the tools, and gives a measured result. A reader can picture the work and ask about it.',
        },
      },
      {
        code: {
          title: 'Write two résumé bullets for your fan',
          kind: 'write',
          prompt: 'Write two résumé bullets for your fan project, each on its own line starting with "- ". Start with a verb, name the tools, and give at least one number.',
          starter: '- Did a fan project.',
          tests: [
            { name: 'Two or three bullets', count: '^- ', min: 2, max: 3, flags: 'm' },
            { name: 'Names the controller', uses: 'Arduino|microcontroller|Uno', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Uses a strong verb', uses: '\\b(designed|built|wired|programmed|tested|tuned|coded|developed)\\b', flags: 'i' },
            { name: '20 to 70 words', words: [20, 70] },
          ],
          hints: [
            'One bullet for the build, one for the testing and the improvement.',
            'For example: "- Designed and coded an Arduino fan controller..." and "- Tested it against 6 requirements; added hysteresis..."',
          ],
          solution: '- Designed and coded an Arduino Uno fan controller in Tinkercad Circuits, reading a TMP36 sensor and driving a DC motor by PWM through a transistor.\n- Tested it against 6 written requirements and added hysteresis and averaging, cutting on-off chatter from 11 times a minute to none.',
          review: 'Each bullet should start with a verb, name the tools, and give a number a reader can ask about. Simulated work should say so.',
          after: 'Those two lines can start a twenty-minute conversation in an interview. That is their whole job.',
        },
      },
      {
        say: 'In an interview, tell it as a short story. One common shape is called STAR: situation, task, action, result.',
        board: {
          title: 'The project as a STAR story',
          lines: [
            'Situation: I wanted a fan that ran only when needed',
            'Task: hold a temperature with a sensor and a motor',
            'Action: built it a block at a time, tested 6 needs',
            'Result: it passed; I found chatter and fixed it',
            'End with what you learned',
          ],
        },
      },
      { say: 'Keep it to about two minutes. Practice it out loud once or twice, so it sounds like you and not like a script.' },
      { say: 'Interviewers love the problem you found. The chatter is your best part. It shows you test your own work and fix what you find.' },
      {
        check: {
          ask: 'An interviewer asks, “What went wrong?” What is the best answer?',
          replies: [
            'Nothing went wrong',
            'The fan chattered near 25 °C; I traced it to ADC resolution and fixed it with hysteresis',
            'The software was bad',
            'I ran out of time',
          ],
          right: 1,
          why: 'A real problem, its cause and your fix show how you think. “Nothing” sounds untested, and blaming the tools says nothing about you.',
        },
      },
      {
        say: 'What next? Mechatronics is wide. Pick one path and build one more thing.',
        board: {
          title: 'What to learn next',
          lines: [
            'A real starter kit: the same fan, with real noise',
            'A gearmotor with an encoder, and a full PI loop',
            'PLC programming and ladder logic',
            'Embedded C, or ROS 2 for robots',
            'CAD, so you can design the parts around the circuit',
          ],
        },
      },
      { say: 'For each next thing, do what you did here: requirements, a block at a time, a test table, a revision, and a page that shows it.' },
      {
        note: {
          prompt: 'Write your STAR story for the fan in four short lines, and the one thing you will learn next.',
          example: 'S: I wanted a fan that ran only when needed. T: hold 25 °C. A: built it a block at a time and tested 6 needs. R: all passed after I fixed chatter. Next: an encoder motor and a PI loop.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class with a knob and a number. You end it with a machine that senses, decides and acts. Well done. Go build the next one.' },
    ],
    recap: [
      'Package the project: a README, a short demo video, a shared design and the code.',
      'Say honestly what you did and did not do, such as working in a simulator.',
      'Résumé bullets start with a verb, name the tools and give a number. Tell the project as a STAR story.',
      'Next: a real kit, an encoder and a PI loop, PLCs, embedded C or ROS 2, and CAD.',
    ],
    words: [
      { term: 'README', means: 'the front page of a project, saying what it is and how it was done' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show others' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for telling a story in an interview' },
      { term: 'demo', means: 'a short showing of a working project' },
      { term: 'ROS 2', means: 'Robot Operating System 2: free, widely used software for building robots' },
    ],
    homework: {
      deed: 'Finish the fan’s README and demo, and write your résumé bullets and story',
      how: '1. Write a one-page README: what it is, the requirements and test table, the block diagram and pins, revision B and why, and honest limits.\n2. Record a 30- to 60-second screen video of the fan: off, warming up, speeding up, and the sensor fault.\n3. Share the Tinkercad design by link and put the code and README in a GitHub repository or a shared folder.\n4. Write two résumé bullets and a four-line STAR story.\n5. Pick one thing to learn next and write down the first step you will take.',
      link: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories',
    },
  },
];

export const EXAM = [
  {
    ask: 'A 10-bit ADC uses a 5 V reference. A sensor puts 1.25 V on the input. About what reading does the controller get?',
    replies: ['128', '256', '512', '1023'],
    right: 1,
    why: '1.25 V is one-fourth of 5 V, and one-fourth of 1023 is about 256. Reading = 1023 × Vin ÷ 5.',
  },
  {
    ask: 'A robot must know both how fast a wheel turns and which way. Which sensor gives both from one disk?',
    replies: [
      'A Hall sensor with one magnet',
      'A thermistor on the axle',
      'A strain gauge on the wheel',
      'A quadrature encoder with channels A and B',
    ],
    right: 3,
    why: 'A quadrature encoder gives pulses to count for speed. Which channel leads the other tells the direction. One Hall pulse per turn gives speed but no direction.',
  },
  {
    ask: 'A 2 A motor is to be run from a microcontroller. What is the right way to connect it?',
    replies: [
      'Wire it to a pin, since 5 V is enough',
      'Wire it to a pin through a resistor',
      'Switch it with a transistor or driver on its own supply, with a flyback diode',
      'Wire it to the ADC pin',
    ],
    right: 2,
    why: 'A pin gives only tens of milliamps. A driver switches the motor’s own supply, and the flyback diode protects against the coil’s voltage spike.',
  },
  {
    ask: 'A DC motor turns 6,000 rpm at 12 V with no load. About what speed do you expect on 6 V with no load?',
    replies: ['3,000 rpm', '6,000 rpm', '1,500 rpm', '12,000 rpm'],
    right: 0,
    why: 'No-load speed is roughly proportional to voltage. Half the voltage gives about half the speed.',
  },
  {
    ask: 'A hobby servo gets a pulse every 20 ms. The pulse is 1.5 ms wide. Where does the servo horn go?',
    replies: ['To 0°, one end', 'To 180°, the other end', 'To about 90°, the middle', 'It spins freely'],
    right: 2,
    why: 'Pulse width sets the angle: about 1 ms for one end, 2 ms for the other, and 1.5 ms is the middle. Check your servo’s sheet for its exact range.',
  },
  {
    ask: 'A stepper has 200 steps per revolution and drives a lead screw with a 4 mm lead. How many steps move the nut 10 mm?',
    replies: ['250 steps', '500 steps', '800 steps', '2,000 steps'],
    right: 1,
    why: '10 mm ÷ 4 mm per revolution = 2.5 revolutions. 2.5 × 200 = 500 steps.',
  },
  {
    ask: 'A heater turns on below 18 °C and off above 20 °C. It is currently on, and the reading is 19 °C. What does the controller do?',
    replies: ['Leaves the heater on', 'Turns the heater off', 'Switches it on and off each pass', 'Resets both thresholds'],
    right: 0,
    why: '19 °C is between the thresholds, so the controller keeps its state. The heater stays on until the reading passes 20 °C.',
  },
  {
    ask: 'The code runs analogWrite(9, 51) to a driver on a 12 V supply. What is the average voltage at the motor?',
    replies: ['0.2 V', '5.1 V', '1.2 V', '2.4 V'],
    right: 3,
    why: 'Duty = 51 ÷ 255 = 0.20. Average voltage = 0.20 × 12 V = 2.4 V.',
  },
  {
    ask: 'Which of these is a closed-loop system?',
    replies: [
      'A fan on a speed dial',
      'A lamp on a timer',
      'A stepper counting steps with no sensor',
      'A thermostat that measures the room and switches the heat',
    ],
    right: 3,
    why: 'Closed loop means the output is measured and compared with a setpoint. The thermostat does that. The others act without checking the result.',
  },
  {
    ask: 'A proportional-only speed loop has Kp = 3, a setpoint of 100 rpm, and a motor that turns 1 rpm per count. Where does it settle?',
    replies: ['100 rpm', '75 rpm', '60 rpm', '97 rpm'],
    right: 1,
    why: 'At steady state speed = 3 × (100 − speed), so 4 × speed = 300 and speed = 75 rpm. The leftover error is 25 rpm.',
  },
  {
    ask: 'A probe reads 4 °C in ice water (truly 0 °C) and 99 °C in boiling water (truly 100 °C). It now reads 23 °C. What is the true temperature?',
    replies: ['20 °C', '19 °C', '23 °C', '25 °C'],
    right: 0,
    why: 'true = 0 + (23 − 4) × 100 ÷ (99 − 4) = 19 × 100 ÷ 95 = 20 °C. Two points fix both the offset and the slope.',
  },
  {
    ask: 'A pulley needs 0.6 N·m. It is driven through a 20:1 gearbox that is 75% efficient. What torque must the motor give?',
    replies: ['0.03 N·m', '0.0225 N·m', '0.04 N·m', '12 N·m'],
    right: 2,
    why: 'Motor torque = load torque ÷ (ratio × efficiency) = 0.6 ÷ (20 × 0.75) = 0.6 ÷ 15 = 0.04 N·m. Forgetting the efficiency gives 0.03, too small.',
  },
  {
    ask: 'A controller uses delay(1000) in its loop, and a stop button pressed briefly is often missed. What is the right fix?',
    replies: [
      'Make the delay longer',
      'Ask the operator to hold the button for two seconds',
      'Use a faster microcontroller',
      'Replace delay() with a millis() check so the loop keeps running',
    ],
    right: 3,
    why: 'delay() freezes the chip. Checking millis() lets the loop run thousands of times a second and see the button, while each timed job still runs on schedule.',
  },
  {
    ask: 'A speed loop pins its output at full power during a long climb, then overshoots badly. What is the cure?',
    replies: [
      'Add a derivative term',
      'Stop adding to the integral while the output is at its limit',
      'Raise the integral gain',
      'Remove the encoder',
    ],
    right: 1,
    why: 'That is integral windup. While the output is saturated the integral keeps growing, then must unwind. Anti-windup stops or caps it while the output is at its limit.',
  },
  {
    ask: 'A part’s datasheet lists an absolute maximum of 36 V and a recommended range of 4.5 to 28 V. How should you use these?',
    replies: [
      'Run it at 36 V for the most output',
      'Design to the typical value only',
      'Anywhere up to 36 V is fine',
      'Design inside 4.5 to 28 V; 36 V is where damage may start',
    ],
    right: 3,
    why: 'The absolute maximum is a damage limit, not a target. Stay inside the recommended operating conditions, using their min and max values.',
  },
  {
    ask: 'Why must an emergency stop be hardwired through safety-rated parts instead of read as an ordinary input by the program?',
    replies: [
      'Because ordinary code can hang or a pin can fail, and the stop must still work',
      'Because buttons cannot be read by code',
      'Because it is cheaper',
      'Because the program would restart the machine too slowly',
    ],
    right: 0,
    why: 'An e-stop has to work when everything else has failed. A safety relay or safety-rated controller cuts the hazard even if the main program has crashed.',
  },
  {
    ask: 'Using S = 2000 × T + 8 × (d − 14) mm, a light curtain has 14 mm beam spacing and a total stopping time of 0.2 s. How far must it be from the hazard?',
    replies: ['200 mm', '512 mm', '400 mm', '28 mm'],
    right: 2,
    why: 'C = 8 × (14 − 14) = 0. S = 2000 × 0.2 = 400 mm, under 500 mm, so the 2000 mm/s hand speed stands.',
  },
  {
    ask: 'A controller resets every time a motor starts. Which test should come first?',
    replies: [
      'Replace the controller',
      'Measure the supply at the controller while the motor starts',
      'Retune the loop gains',
      'Rewrite the code',
    ],
    right: 1,
    why: 'A start pulls stall current, which can sag the supply below the controller’s minimum. Check power and grounds first, measured at the board, under load.',
  },
  {
    ask: 'A 4–20 mA transmitter covers 0 to 200 °C. The PLC reads 12 mA. What temperature is that?',
    replies: ['100 °C', '120 °C', '60 °C', '0 °C'],
    right: 0,
    why: '(12 − 4) ÷ 16 = 0.5 of the range, and 0.5 × 200 = 100 °C. Zero degrees would read 4 mA; 0 mA would mean a broken wire.',
  },
  {
    ask: 'A fan turns on at 25 °C and off below 25 °C, and near 25 °C it clicks on and off every second. What is the best fix?',
    replies: [
      'A bigger fan',
      'A faster loop',
      'Printing the reading more often',
      'Hysteresis: on above 26 °C, off below 25 °C, plus a small average',
    ],
    right: 3,
    why: 'One threshold plus half a degree of reading noise makes it chatter. Two thresholds give a band where it keeps its state, and averaging steadies the reading.',
  },
];
