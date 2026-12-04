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
];
