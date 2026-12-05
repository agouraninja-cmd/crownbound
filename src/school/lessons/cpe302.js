// CPE 302 — Embedded Systems. Professor Tomasz Wieczorek, the Logic Loft (the
// Coilworks, Coppercrown). A microcontroller programmed in C (the ATmega328P of
// the Arduino Uno is the worked chip), digital and analog inputs, timers, PWM
// and interrupts, and the three small buses: UART, I2C and SPI. Stations: 0 the
// demonstration table (the logic analyzer, lesson 4), 1 the logic bench (the
// microcontroller kit: blink, knob, button), 2 the glass processor (Henryk's
// lever: an interrupt taken, lesson 3). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cpe302-1',
    title: 'Microcontrollers and C: Blinking a Light',
    minutes: 13,
    goals: [
      'Say what a microcontroller is and what is on the chip',
      'Set, clear, toggle and read single bits of a register in C',
      'Read a blink program and say what every line does',
    ],
    steps: [
      {
        say: 'Welcome to Embedded Systems. Today you write the program that runs inside a thing: no screen, no keyboard, just a chip and a light.',
        board: {
          title: 'CPE 302 · Lesson 1: Microcontrollers and C',
          lines: [
            'A microcontroller: a whole small computer on one chip',
            'Pins connect it to the real world',
            'Registers control the pins',
            'Today: blink a light, in C',
          ],
        },
      },
      { say: 'Your microwave, your car key, your thermostat and your toothbrush each hide a small computer. Nobody calls them computers. They are embedded.' },
      {
        say: 'The chip is a microcontroller, or MCU. Our example is the ATmega328P, the chip on the Arduino Uno. It holds everything.',
        board: {
          title: 'The ATmega328P',
          lines: [
            'CPU: 8-bit, 16 MHz on the Uno',
            'Flash 32 KB: your program, kept with the power off',
            'SRAM 2 KB: variables, lost when the power goes off',
            'EEPROM 1 KB: a few settings that must survive',
            'Peripherals: pins, timers, ADC, UART, I2C, SPI',
          ],
        },
      },
      { say: 'Compare: one photo on your phone is several megabytes. This chip has 2 KB of RAM. Dalia is right: you learn to count every byte.' },
      { say: 'There is no operating system. Your program starts when power arrives and runs until power leaves. We call a program like that firmware.' },
      { say: 'We write it in C. It is small, fast and close to the hardware. You build on your laptop with a cross-compiler, then flash the result into the chip.' },
      {
        say: 'The chip talks to the world through pins, grouped in ports. Three registers belong to each port, and a register is just a byte you can read and write.',
        board: {
          title: 'GPIO: general purpose input/output',
          lines: [
            'DDRB: direction. A 1 bit makes that pin an output',
            'PORTB: output value. A 1 bit drives the pin high (5 V)',
            'PINB: reads what the pin is doing right now',
            'Uno pin 13 is bit 5 of port B, written PB5',
            'After a reset, every pin is an input',
          ],
        },
      },
      { say: 'To light an LED on PB5 you do two things: make bit 5 an output, then drive it high. Each means changing one bit and leaving seven alone.' },
      {
        say: 'C does that with shifts and masks. 1 << 5 is a byte with only bit 5 set: 00100000. The other tools combine it with the register.',
        board: {
          title: 'One bit at a time',
          lines: [
            'set bit 5:     PORTB |= (1 << 5);',
            'clear bit 5:   PORTB &= ~(1 << 5);',
            'toggle bit 5:  PORTB ^= (1 << 5);',
            'read bit 5:    (PINB >> 5) & 1',
            'Never write PORTB = ...  unless you mean the whole port',
          ],
        },
      },
      {
        check: {
          ask: 'PORTB holds 00100100. Which line clears bit 2 and leaves the other bits alone?',
          replies: ['PORTB |= (1 << 2);', 'PORTB &= ~(1 << 2);', 'PORTB = 1 << 2;', 'PORTB ^= ~(1 << 2);'],
          right: 1,
          why: '~(1 << 2) is 11111011: a mask with one zero. AND with it clears bit 2 and keeps the rest. OR would set the bit, and plain = would wipe the other pins.',
        },
      },
      {
        say: 'Now the whole program. F_CPU tells the delay routine how fast the chip runs, so it knows how long a millisecond is.',
        board: {
          title: 'Blink',
          code: `#define F_CPU 16000000UL
#include <avr/io.h>
#include <util/delay.h>

int main(void) {
  DDRB |= (1 << DDB5);       // PB5 = output
  while (1) {
    PORTB ^= (1 << PORTB5);  // flip the LED
    _delay_ms(500);          // wait 0.5 s
  }
}`,
        },
      },
      { say: 'The while(1) never ends, and that is on purpose. Nothing is waiting for main to return. If the loop stopped, the chip would have nothing left to do.' },
      { say: 'The delay is just a loop that burns clock cycles. At 16 MHz there are 16 million per second, so 500 ms is 8 million cycles spent doing nothing.' },
      {
        check: {
          ask: 'You forget the DDRB line. The rest of the program is right. What happens at pin 13?',
          replies: [
            'The LED blinks, just slower',
            'The compiler refuses to build it',
            'The pin is still an input, so the LED stays off or glows faintly',
            'The LED stays on all the time',
          ],
          right: 2,
          why: 'After reset the pin is an input, and the compiler has no idea what you meant to wire. Toggling PORTB on an input only switches a weak pull-up. The code runs; the pin never drives.',
        },
      },
      {
        lab: {
          title: 'Flash it and break it',
          at: 1,
          intro: 'Come over to the logic bench. A microcontroller kit is wired to one LED. We will flash the blink program, then change it.',
          steps: [
            {
              do: 'Flash the blink program',
              see: 'The LED on pin 13 comes on for half a second, then off for half a second, over and over. The board has no screen. The light is all it can say.',
            },
            {
              do: 'Change 500 to 100 and flash again',
              ask: 'The LED is now on 100 ms and off 100 ms. How many blinks a second?',
              replies: ['2.5', '5', '10'],
              right: 1,
              why: 'One full blink is 100 ms on plus 100 ms off, 200 ms. A second holds five of those.',
            },
            {
              do: 'Delete the DDRB line and flash',
              see: 'The LED stays dark, or glows so faintly you must look close. The board is not broken and the program runs. Pin 13 is still an input, so nothing drives it.',
            },
            {
              do: 'Put DDRB back, change ^= to |=',
              ask: 'Now the loop says PORTB |= (1 << PORTB5). What do you see?',
              replies: ['The LED lights and stays on', 'The LED blinks as before', 'The LED stays off'],
              right: 0,
              why: 'OR only sets a bit; it never clears one. The first pass sets bit 5 and every later pass sets it again. The delay still runs but nothing changes.',
            },
          ],
          record: 'In your own words: why blink one light first when a new board arrives?',
          after: 'If the light blinks, the board, the cable, the compiler and your wiring all work. Then you add the hard part.',
        },
      },
      {
        code: {
          title: 'Bit helpers',
          kind: 'js',
          prompt: 'Write four helpers that work on a register held in a number, the way the C lines do. `setBit(reg, n)` sets bit n. `clearBit(reg, n)` clears it. `toggleBit(reg, n)` flips it. `readBit(reg, n)` returns 0 or 1. Each returns the new value.',
          starter: `function setBit(reg, n) {
  return reg;
}
function clearBit(reg, n) {
  return reg;
}
function toggleBit(reg, n) {
  return reg;
}
function readBit(reg, n) {
  return 0;
}

console.log(setBit(0, 5));`,
          tests: [
            { name: 'setBit(0, 5) logs 32', logs: ['32'] },
            { name: 'setBit(0b0100, 0) is 5', run: 'setBit(0b0100, 0)', expect: 5 },
            { name: 'setBit on a bit already set changes nothing', run: 'setBit(0b0100, 2)', expect: 4 },
            { name: 'clearBit(0b0110, 1) is 4', run: 'clearBit(0b0110, 1)', expect: 4 },
            { name: 'clearBit on a clear bit changes nothing', run: 'clearBit(0b0110, 0)', expect: 6 },
            { name: 'toggleBit flips 0 to 1', run: 'toggleBit(0b1010, 0)', expect: 11 },
            { name: 'toggleBit flips 1 to 0', run: 'toggleBit(0b1011, 0)', expect: 10 },
            { name: 'readBit sees a 1', run: 'readBit(0b0100, 2)', expect: 1 },
            { name: 'readBit sees a 0', run: 'readBit(0b0100, 1)', expect: 0 },
          ],
          hints: [
            'Start with setBit. 1 << n is the mask. Which operator combines a mask with a register so it sets a bit?',
            'setBit: reg | (1 << n). clearBit: reg & ~(1 << n). toggleBit: reg ^ (1 << n).',
            'readBit shifts the bit down to position 0 and masks everything else away: (reg >> n) & 1.',
          ],
          solution: `function setBit(reg, n) {
  return reg | (1 << n);
}
function clearBit(reg, n) {
  return reg & ~(1 << n);
}
function toggleBit(reg, n) {
  return reg ^ (1 << n);
}
function readBit(reg, n) {
  return (reg >> n) & 1;
}

console.log(setBit(0, 5));`,
          after: 'Those four ideas are most of what firmware does: read a bit here, change a bit there.',
        },
      },
      {
        solve: {
          title: 'Cycles in a millisecond',
          prompt: 'The chip runs at 16 MHz: 16 million clock cycles each second. How many clock cycles pass in one millisecond?',
          answer: 16000,
          unit: 'cycles',
          accept: ['16,000'],
          hints: [
            'There are 1,000 milliseconds in a second.',
            '16,000,000 cycles ÷ 1,000 = ?',
          ],
          solution: '16 MHz = 16,000,000 cycles per second. One millisecond is 1/1,000 of a second, so 16,000,000 ÷ 1,000 = 16,000 cycles.',
          after: 'So _delay_ms(500) spends 500 × 16,000 = 8 million cycles. A busy loop hogs the whole chip.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does PORTB |= (1 << 5) change only pin 13 and leave the other seven pins alone?',
          look: ['mask', 'OR', 'bit', 'other'],
          model: '1 << 5 makes a byte with only bit 5 set. OR with the register turns that bit on, and OR with 0 leaves every other bit as it was, so the other pins are untouched.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: an embedded program is a loop that flips bits in registers, and the pins do the rest.' },
    ],
    recap: [
      'A microcontroller is a small computer on one chip: CPU, flash for the program, a little RAM, and peripherals.',
      'Embedded C has no operating system: main runs forever, and registers control the pins.',
      'Set a bit with |=, clear with &= ~, toggle with ^=, read with a shift and & 1.',
      'A new pin must be made an output in DDR before PORT can drive it.',
    ],
    words: [
      { term: 'microcontroller', means: 'a small computer on one chip: processor, memory and pins for the real world' },
      { term: 'firmware', means: 'the program stored in a device’s flash memory, with no operating system under it' },
      { term: 'register', means: 'a byte of the chip you read and write to control hardware' },
      { term: 'GPIO', means: 'general purpose input/output: pins your program can read or drive' },
      { term: 'bit mask', means: 'a number with chosen bits set, used with & | ^ to change or read only those bits' },
      { term: 'flash', means: 'memory that keeps the program with the power off' },
    ],
    homework: {
      deed: 'Blink an LED in the free Wokwi simulator, twice',
      how: 'Open wokwi.com and start a new Arduino Uno project. First blink the built-in LED the Arduino way: pinMode, digitalWrite, delay. Then rewrite it with DDRB and PORTB and bit shifts, as in class. Change the delay and watch the blink speed change.',
      link: 'https://wokwi.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cpe302-2',
    title: 'Inputs: Buttons, Sensors and the ADC',
    minutes: 14,
    goals: [
      'Read a button correctly with a pull-up, and debounce it',
      'Turn a voltage into a number with the ADC and back again',
      'Convert a temperature sensor’s reading into degrees',
    ],
    steps: [
      {
        say: 'Last time the chip spoke. Today it listens: to a button, which is on or off, and to a sensor, which can be anything in between.',
        board: {
          title: 'CPE 302 · Lesson 2: Inputs',
          lines: [
            'Digital input: one bit, high or low',
            'Buttons: pull-ups and bounce',
            'Analog input: a voltage turned into a number',
            'The ADC, and reading a temperature sensor',
          ],
        },
      },
      { say: 'A digital pin reads 1 if the voltage is high and 0 if it is low. On a 5 V chip, above about 3 V is a 1, below about 1.5 V a 0. Between is a guess.' },
      { say: 'Wire a button between a pin and ground. Pressed, the pin touches ground: a clean 0. Released, the pin is connected to nothing. Nothing is not a 1.' },
      {
        say: 'A pin connected to nothing floats. It picks up noise like an antenna and reads 1, then 0, at random. The fix is a pull-up resistor to 5 V.',
        board: {
          title: 'The pull-up',
          lines: [
            'Pull-up resistor (about 10 kΩ) from the pin to 5 V',
            'Button released: the resistor pulls the pin high: 1',
            'Button pressed: the pin touches ground: 0',
            'Pressed reads 0. We call that active low.',
            'The chip has pull-ups inside. Turn one on in software.',
          ],
        },
      },
      {
        say: 'To use the inside pull-up you make the pin an input, then write a 1 to its PORT bit. Reading is PIN. Here it is for pin 2, which is PD2.',
        board: {
          title: 'Reading a button',
          code: `DDRD  &= ~(1 << DDD2);   // pin 2: input
PORTD |=  (1 << PORTD2); // pull-up on

if (!(PIND & (1 << PIND2))) {
  // reads 0: the button is pressed
}`,
        },
      },
      {
        check: {
          ask: 'A button is wired between a pin and ground, with the pull-up on. The program reads the pin and gets 0. What is the button doing?',
          replies: ['Released', 'Pressed', 'Broken', 'It cannot be told'],
          right: 1,
          why: 'With a pull-up, released reads 1 because the resistor pulls it high. A 0 means the button connected the pin to ground: pressed.',
        },
      },
      {
        say: 'A button is two bits of metal. They bounce for a few milliseconds when they meet, closing and opening. The chip reads in microseconds and sees it all.',
        board: {
          title: 'Bounce, one press',
          lines: [
            'What your finger did:   1 1 1 0 0 0 0 0 0 0 1 1 1 1',
            'What the pin did:       1 1 1 0 1 0 1 0 0 0 1 0 1 1',
            'One press: the program sees several',
            'Fix: accept a change only when it holds for ~20 ms',
          ],
        },
      },
      { say: 'So you debounce. Read every few milliseconds and believe a new state only after it repeats several times in a row. A one-off glitch is thrown away.' },
      {
        check: {
          ask: 'A loop adds 1 to a counter whenever the button reads pressed. You press once, cleanly, for a tenth of a second. What is wrong?',
          replies: [
            'Nothing: the counter reads 1',
            'It counts the level, not the change: it should count the move to pressed',
            'The pull-up is on the wrong pin',
          ],
          right: 1,
          why: 'The loop runs far faster than your finger. Each pass sees "pressed" again. Compare with the last reading and count only the move from released to pressed: an edge.',
        },
      },
      {
        lab: {
          title: 'The knob and the button',
          at: 1,
          intro: 'Back to the logic bench. The kit now has a knob, a button, and a small display that prints what the chip reads.',
          steps: [
            {
              do: 'Turn the knob fully to ground',
              see: 'The display prints 0. The knob’s middle pin sits at 0 volts, so the chip reads the lowest number it can.',
            },
            {
              do: 'Turn the knob to the middle',
              ask: 'The reference is 5 V. About what does the display print?',
              replies: ['2', '512', '1023'],
              right: 1,
              why: 'Half the voltage is half the range. 2.5 V out of 5 V is about 512 out of 1,024.',
            },
            {
              do: 'Turn the knob fully to 5 V',
              ask: 'What does the display print?',
              replies: ['1024', '1023', '5000'],
              right: 1,
              why: 'Ten bits hold 1,024 values, but they start at 0. The top one is 1,023.',
            },
            {
              do: 'Read the button with no pull-up',
              see: 'Released, the number flickers between 0 and 1 by itself. Touch the wire and it jumps about. A floating pin is an antenna.',
            },
            {
              do: 'Turn the pull-up on, press once, no debounce',
              ask: 'The program counts each change it sees. You press once. What does the counter show?',
              replies: ['Always 1', 'Often more than 1', 'Always 0'],
              right: 1,
              why: 'The contacts bounce. The program sees the pin drop, rise and drop again several times within a few milliseconds, and counts each one.',
            },
          ],
          record: 'In your own words: what are the two things that go wrong when you read a bare button?',
          after: 'A floating pin and a bouncing switch fool every beginner once. Now you will not be fooled.',
        },
      },
      {
        say: 'Now analog. Heat, light, sound and a knob are not just on or off. The ADC, the analog-to-digital converter, measures a voltage and gives you a number.',
        board: {
          title: 'The ADC (10 bits, 5 V reference)',
          lines: [
            'reading = Vin ÷ Vref × 1024, rounded down',
            'Range: 0 to 1023. Each step is about 4.88 mV',
            'Vin = reading × Vref ÷ 1024',
            'Example: 1.25 V → 1.25 ÷ 5 × 1024 = 256',
            'Example: reading 512 → 512 × 5 ÷ 1024 = 2.5 V',
          ],
        },
      },
      {
        say: 'Many sensors are just resistors that change, like a light sensor or a thermistor. In a voltage divider, resistance becomes a voltage the ADC can read.',
        board: {
          title: 'Voltage divider and a temperature sensor',
          lines: [
            'Vout = Vin × R2 ÷ (R1 + R2)',
            '10 kΩ and 10 kΩ on 5 V: Vout = 2.5 V',
            'TMP36 sensor: 10 mV for each °C, with 0.5 V at 0 °C',
            '25 °C gives 0.5 + 0.25 = 0.75 V',
            'Temperature (°C) = (volts − 0.5) × 100',
          ],
        },
      },
      { say: 'This chip has no floating-point hardware, so use whole numbers. Millivolts = reading × 5000 ÷ 1024. For a TMP36, mV minus 500 is tenths of a degree.' },
      {
        check: {
          ask: 'A sensor outputs 3.3 V and the ADC reference is 5 V. About what reading do you get?',
          replies: ['330', '675', '1023', '3300'],
          right: 1,
          why: '3.3 ÷ 5 = 0.66 of full scale, and 0.66 × 1024 is about 675. The other values mix up units or the maximum.',
        },
      },
      { say: 'Real readings jitter by a count or two from noise. The usual cure is to read several times and average. It trades a little time for a steadier number.' },
      {
        code: {
          title: 'Count presses, ignore bounce',
          kind: 'js',
          prompt: 'The chip reads the button every 5 ms into an array: 1 released, 0 pressed. Write `countPresses(samples)`. A new state is believed only after it shows 3 samples in a row. Count how many times the believed state becomes pressed (0). Start believing released.',
          starter: `function countPresses(samples) {
  let stable = 1;   // the state we believe
  let run = 0;      // samples in a row that disagree with it
  let presses = 0;
  for (const s of samples) {
    // your code here
  }
  return presses;
}

console.log(countPresses([1, 1, 0, 0, 0, 1, 1, 1]));`,
          tests: [
            { name: 'one clean press logs 1', logs: ['1'] },
            { name: 'bounce on the way down is one press', run: 'countPresses([1, 1, 0, 1, 0, 0, 0, 0, 1, 1, 1])', expect: 1 },
            { name: 'two presses are two', run: 'countPresses([1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1])', expect: 2 },
            { name: 'a one-sample glitch is no press', run: 'countPresses([1, 0, 1, 1, 1])', expect: 0 },
            { name: 'nothing pressed is zero', run: 'countPresses([1, 1, 1, 1, 1, 1])', expect: 0 },
          ],
          hints: [
            'If the sample equals the stable state, reset run to 0. Otherwise add 1 to run.',
            'When run reaches 3, the new state is believed: set stable = s and run = 0.',
            'Add to presses only when the believed state has just become 0.',
          ],
          solution: `function countPresses(samples) {
  let stable = 1;
  let run = 0;
  let presses = 0;
  for (const s of samples) {
    if (s === stable) {
      run = 0;
    } else {
      run++;
      if (run === 3) {
        stable = s;
        run = 0;
        if (stable === 0) presses++;
      }
    }
  }
  return presses;
}

console.log(countPresses([1, 1, 0, 0, 0, 1, 1, 1]));`,
          after: 'That is a real debouncer. Firmware runs it hundreds of times a second without anyone noticing.',
        },
      },
      {
        solve: {
          title: 'Temperature from a reading',
          prompt: 'A TMP36 sensor is read by a 10-bit ADC with a 5 V reference. The reading is 154. Use 10 mV per °C with 0.5 V at 0 °C. What is the temperature?',
          answer: 25.2,
          tolerance: 0.3,
          unit: '°C',
          hints: [
            'First turn the reading into volts: 154 × 5 ÷ 1024.',
            'That is about 0.752 V. Subtract the 0.5 V offset, then multiply by 100 to get degrees.',
          ],
          solution: 'Volts = 154 × 5 ÷ 1024 = 0.752 V. Take off the 0.5 V offset: 0.252 V. At 10 mV per °C that is 0.252 × 100 = 25.2 °C.',
          after: 'Room temperature. A reading of 154 out of 1,023 is a number you can now read like a thermometer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a button wired to ground need a pull-up resistor?',
          look: ['floating', 'pull-up', 'high', 'ground'],
          model: 'When the button is open the pin is connected to nothing and floats, so it reads random noise. The pull-up ties it to 5 V so it reads a steady 1, and pressing connects it to ground for a clean 0.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: a pin reads two states and the ADC reads a thousand, and both lie a little until you tame them.' },
    ],
    recap: [
      'A bare button pin floats. Use a pull-up, and a pressed button reads 0 (active low).',
      'Contacts bounce for a few milliseconds. Debounce by waiting, and count changes, not levels.',
      'A 10-bit ADC returns 0 to 1023: reading = Vin ÷ Vref × 1024.',
      'A divider or a sensor turns resistance or temperature into a voltage; average readings to cut noise.',
    ],
    words: [
      { term: 'pull-up resistor', means: 'a resistor tying a pin to the supply so it reads 1 when nothing else drives it' },
      { term: 'active low', means: 'a signal that is on when it reads 0, like a button wired to ground' },
      { term: 'debounce', means: 'filtering a switch’s contact bounce so one press counts once' },
      { term: 'ADC', means: 'analog-to-digital converter: turns a voltage into a number' },
      { term: 'reference voltage', means: 'the voltage that reads as full scale on the ADC' },
      { term: 'voltage divider', means: 'two resistors in series that give a fraction of the input voltage' },
    ],
    homework: {
      deed: 'Read a knob and a button in the Wokwi simulator',
      how: 'In wokwi.com make an Arduino Uno project with a potentiometer on A0 and a button on pin 2 using INPUT_PULLUP. Print analogRead(A0) and the button to the serial monitor. Turn the knob and write down the readings at 0, the middle and the top. Compute the voltage for each.',
      link: 'https://wokwi.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cpe302-3',
    title: 'Timers, PWM and Interrupts',
    minutes: 14,
    goals: [
      'Work out a timer’s compare value from the clock and prescaler',
      'Use PWM to dim a light or set a motor’s speed',
      'Write an interrupt handler the safe way, with volatile and a flag',
    ],
    steps: [
      {
        say: 'A real device does many things at once: blinks, watches a button, answers a sensor. Delay loops cannot. Today you meet the hardware that can.',
        board: {
          title: 'CPE 302 · Lesson 3: Timers, PWM, interrupts',
          lines: [
            'Timers: counters that run without your code',
            'PWM: fake an in-between voltage by switching fast',
            'Interrupts: the hardware taps your program on the shoulder',
            'A program that never freezes',
          ],
        },
      },
      { say: 'Say your loop calls _delay_ms(1000). For that whole second the chip is stuck. A button pressed for 50 ms in the middle of it is never seen.' },
      {
        say: 'A timer is a counter inside the chip. The clock makes it count, with no code running. A prescaler divides the clock so it counts slower.',
        board: {
          title: 'A timer at 16 MHz',
          lines: [
            'Prescaler 64: 16 MHz ÷ 64 = 250,000 ticks a second',
            'One tick = 4 µs',
            'An 8-bit timer counts 0 to 255, then wraps to 0',
            '256 ticks × 4 µs = 1.024 ms between wraps',
            'The Arduino’s millis() counts on exactly this',
          ],
        },
      },
      {
        say: 'You can also give the timer a number to stop at. When the count equals it, the hardware raises a flag and starts over. You choose the round.',
        board: {
          title: 'Compare match: pick the period',
          lines: [
            'compare = F_CPU ÷ (prescaler × wanted Hz) − 1',
            'Why − 1: counting runs 0 to compare, one extra tick',
            'Want 1,000 Hz (1 ms) at prescaler 64:',
            '16,000,000 ÷ (64 × 1000) − 1 = 250 − 1 = 249',
          ],
        },
      },
      {
        check: {
          ask: 'The clock is 16 MHz and the prescaler is 8. How long is one timer tick?',
          replies: ['0.5 µs', '8 µs', '62.5 ns', '0.125 µs'],
          right: 0,
          why: '16 MHz ÷ 8 = 2 MHz, and a 2 MHz tick is 1 ÷ 2,000,000 = 0.5 µs. A tick of 62.5 ns would be no prescaler, and 8 µs mixes up multiplying with dividing.',
        },
      },
      { say: 'The same counter that keeps time can also switch a pin on and off by itself, with no code. That is how a chip dims a light.' },
      {
        say: 'Next, PWM: pulse-width modulation. A pin cannot output 2.5 V. It can switch between 0 and 5 V very fast, and the time it spends on does the rest.',
        board: {
          title: 'PWM',
          lines: [
            'Duty cycle = time on ÷ total period',
            'Average voltage = duty × supply voltage',
            '25% duty on 5 V: average 1.25 V',
            'An LED looks dimmer; a motor turns slower',
            '8-bit PWM: value 0 to 255, so duty ≈ value ÷ 255',
          ],
        },
      },
      { say: 'The switching must be too fast for an LED or a motor to follow: hundreds of times a second or more. Slow it down and you would see the blinks.' },
      { say: 'A hobby servo reads pulses too, but by width: a pulse every 20 ms, about 1 to 2 ms wide, sets the angle. Same hardware, different meaning.' },
      {
        check: {
          ask: 'A 5 V pin runs PWM at 40% duty. About what average voltage does an LED see?',
          replies: ['0.4 V', '2.0 V', '4.0 V', '5.0 V'],
          right: 1,
          why: 'Average voltage is duty times supply: 0.40 × 5 V = 2.0 V. The pin itself only ever outputs 0 V or 5 V.',
        },
      },
      {
        say: 'Now the interrupt. Instead of asking the pin over and over (polling), you let the hardware tap you. When the event comes, your handler, the ISR, runs.',
        board: {
          title: 'What an interrupt does',
          lines: [
            'An event happens: timer match, pin change, byte arrived',
            'The CPU finishes the instruction it is on',
            'It saves where it was and jumps to your ISR',
            'The ISR runs, then returns to exactly that spot',
            'The main program never knew',
          ],
        },
      },
      {
        lab: {
          title: 'An interrupt, one tick at a time',
          at: 2,
          intro: 'Come over to the glass processor. Henryk’s lever steps the clock, and the lamps show the program counter. We will watch an interrupt arrive.',
          steps: [
            {
              do: 'Pull the lever a few times',
              see: 'The program counter lamps walk through the main loop, one instruction for each pull. Every lamp has an address on its label.',
            },
            {
              do: 'Press the timer button',
              see: 'The timer’s lamp lights: a match happened, and its flag is set. Nothing else changes yet. The processor must finish the instruction it is on.',
            },
            {
              do: 'Pull the lever once more',
              see: 'The counter lamps jump to the ISR’s address, and the spot where main left off is saved on the stack. On this chip, further interrupts are switched off for now.',
            },
            {
              do: 'Pull until the ISR returns',
              ask: 'The ISR ends with a return-from-interrupt. Where does the program counter point afterwards?',
              replies: ['The start of main', 'The instruction after the one that was interrupted', 'The start of the ISR'],
              right: 1,
              why: 'The saved address is popped back. The interrupted instruction already finished, so main carries on right after it, as if nothing happened.',
            },
            {
              do: 'Press the button during an ISR',
              see: 'Nothing happens at first. On this chip interrupts are off while an ISR runs. The press is kept as a flag and served once the ISR returns. So an ISR must be short.',
            },
          ],
          record: 'In your own words: what does the chip save when an interrupt arrives, and why?',
          after: 'Every device you own does this thousands of times a second. The main loop just never feels it.',
        },
      },
      {
        say: 'The rules for an ISR. Keep it tiny. No delays, no long loops, no printing. Do the least, set a flag, and let the main loop do the real work.',
        board: {
          title: 'The flag pattern',
          code: `volatile uint8_t flag = 0;
ISR(TIMER0_COMPA_vect) { flag = 1; }   // 1 ms

while (1) {
  if (flag) {
    flag = 0;
    if (++count == 500) { count = 0; toggle(); }
  }
  // buttons are still read here
}`,
        },
      },
      {
        check: {
          ask: 'Why must the variable the ISR sets, and main reads, be declared volatile?',
          replies: [
            'It stores the variable in flash',
            'It makes the variable bigger',
            'The compiler may keep a copy in a register, and main never sees the ISR’s change',
            'It turns interrupts on',
          ],
          right: 2,
          why: 'The compiler sees no code in main that changes flag, so it may read it once and reuse that copy. volatile says: this can change at any time, so read it from memory every time.',
        },
      },
      { say: 'One more trap. On an 8-bit chip, reading a 16-bit variable takes two steps, and an interrupt can land between them. Switch interrupts off to copy it.' },
      {
        code: {
          title: 'Timer and PWM numbers',
          kind: 'js',
          prompt: 'Write two helpers. `compareValue(fCpu, prescaler, hz)` returns the compare number for a timer that should fire `hz` times a second: fCpu ÷ (prescaler × hz) − 1. `pwmValue(percent)` returns the 8-bit PWM value for a duty cycle, rounded: percent ÷ 100 × 255.',
          starter: `function compareValue(fCpu, prescaler, hz) {
  return 0;
}
function pwmValue(percent) {
  return 0;
}

console.log(compareValue(16000000, 64, 1000));`,
          tests: [
            { name: '1 kHz at prescaler 64 logs 249', logs: ['249'] },
            { name: '1 kHz at prescaler 8 is 1999', run: 'compareValue(16000000, 8, 1000)', expect: 1999 },
            { name: '1 Hz at prescaler 1024 is 15624', run: 'compareValue(16000000, 1024, 1)', expect: 15624 },
            { name: '250 Hz at prescaler 256 is 249', run: 'compareValue(16000000, 256, 250)', expect: 249 },
            { name: '100% is 255', run: 'pwmValue(100)', expect: 255 },
            { name: '0% is 0', run: 'pwmValue(0)', expect: 0 },
            { name: '25% is 64', run: 'pwmValue(25)', expect: 64 },
            { name: '50% is 128', run: 'pwmValue(50)', expect: 128 },
          ],
          hints: [
            'compareValue is one line of arithmetic. Divide by the prescaler and by hz, then subtract 1.',
            'pwmValue: percent / 100 * 255, then Math.round it.',
          ],
          solution: `function compareValue(fCpu, prescaler, hz) {
  return fCpu / (prescaler * hz) - 1;
}
function pwmValue(percent) {
  return Math.round(percent / 100 * 255);
}

console.log(compareValue(16000000, 64, 1000));`,
          after: 'Notice 1 kHz at prescaler 8 needs 1999. That does not fit in 8 bits, so you would use the 16-bit timer.',
        },
      },
      {
        solve: {
          title: 'A motor at 75%',
          prompt: 'A small motor runs from a 12 V supply through a transistor that PWM switches fully on and fully off. The duty cycle is 75%. What average voltage does the motor see?',
          answer: 9,
          unit: 'volts',
          hints: [
            'Average voltage = duty cycle × supply voltage.',
            '75% is 0.75. Multiply by 12.',
          ],
          solution: 'Average = duty × supply = 0.75 × 12 V = 9 V. The motor behaves roughly as if it were fed a steady 9 V, though the supply only ever shows 0 V or 12 V.',
          after: 'The same trick runs dimmers, fans and every battery charger.',
        },
      },
      {
        note: {
          prompt: 'Name a device with a button and something that blinks or moves at once. Which job would use a timer, and which an interrupt?',
          example: 'A microwave: a timer counts down the cooking seconds, and the door switch is an interrupt that must stop the magnetron at once.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: timers keep the beat, PWM fakes the in-between, and interrupts let the chip listen while it works.' },
    ],
    recap: [
      'A timer counts clock ticks in hardware. The prescaler slows it, and a compare value sets the period.',
      'compare = F_CPU ÷ (prescaler × wanted Hz) − 1.',
      'PWM varies the duty cycle: average voltage = duty × supply.',
      'An ISR must be short: set a flag, mark shared variables volatile, and do the work in main.',
    ],
    words: [
      { term: 'prescaler', means: 'a divider that slows the clock before it reaches a timer' },
      { term: 'PWM', means: 'pulse-width modulation: switching on and off fast, with the on-time setting the average' },
      { term: 'duty cycle', means: 'the fraction of each period a signal is on' },
      { term: 'interrupt', means: 'a hardware signal that makes the CPU pause main code and run a handler' },
      { term: 'ISR', means: 'interrupt service routine: the handler an interrupt runs' },
      { term: 'volatile', means: 'a C keyword: this variable may change behind the compiler’s back, so read it every time' },
      { term: 'polling', means: 'checking an input again and again instead of waiting for an interrupt' },
    ],
    homework: {
      deed: 'Fade an LED, then blink without delay',
      how: 'In wokwi.com, wire an LED to a PWM pin (3, 5, 6, 9, 10 or 11) of an Arduino Uno. Fade it up and down with analogWrite from 0 to 255. Then make a second LED blink with millis() instead of delay(), so the fade never stops.',
      link: 'https://wokwi.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cpe302-4',
    title: 'Talking to Other Chips: UART, I2C and SPI',
    minutes: 14,
    goals: [
      'Describe the frame a UART sends and compute how long it takes',
      'Explain how I2C addresses devices on two shared wires',
      'Pick UART, I2C or SPI for a given job',
    ],
    steps: [
      {
        say: 'A chip rarely works alone. It talks to a sensor, a display, a memory card, a radio. A few wiring standards do almost all of that.',
        board: {
          title: 'CPE 302 · Lesson 4: Buses',
          lines: [
            'UART: two wires, one friend',
            'I2C: two wires, many friends, each with an address',
            'SPI: more wires, much faster',
            'Which one fits which job',
          ],
        },
      },
      { say: 'Why standards? Chips from different companies must agree on the wires, the timing and the order of the bits. A standard is that agreement.' },
      { say: 'UART is the oldest and simplest. Two chips, two wires crossed: my transmit goes to your receive, and yours to my receive. Plus a shared ground.' },
      { say: 'There is no clock wire. Both sides agree on a speed, the baud rate. If they disagree, the receiver samples at the wrong moments and gets garbage.' },
      {
        say: 'Each byte travels in a frame. The line rests high. A drop low is the start bit. Then eight data bits, lowest bit first, then a high stop bit.',
        board: {
          title: 'A UART frame: sending A (0x41 = 01000001)',
          lines: [
            'idle high',
            'start: 0',
            'data, lowest bit first: 1 0 0 0 0 0 1 0',
            'stop: 1',
            'Ten bits on the wire for one byte of data',
          ],
        },
      },
      { say: 'At 9600 baud the line sends 9600 bits a second. A byte costs ten bits, so about 960 bytes a second. Each bit lasts about 104 microseconds.' },
      {
        check: {
          ask: 'Your terminal shows random garbage characters from the board. The wiring is right. What do you check first?',
          replies: [
            'The terminal and the board use different baud rates',
            'The board has too little RAM',
            'The LED is too bright',
            'The ground wire is too long',
          ],
          right: 0,
          why: 'With no clock wire, matching baud rates is the whole contract. A mismatch gives the classic garbage. The other causes are rare by comparison.',
        },
      },
      { say: 'UART links two things: a GPS module, a Bluetooth module, or your laptop through a USB-serial chip. It is how a board prints messages to debug.' },
      {
        say: 'I2C uses two shared wires for many chips: SDA for data, SCL for the clock. Each chip has a 7-bit address. The controller calls one; only it answers.',
        board: {
          title: 'I2C: read one byte from the chip at 0x48',
          lines: [
            'START (SDA falls while SCL is high)',
            '0x48 + write bit (0)   → byte 0x90 · target ACKs',
            'register number · target ACKs',
            'RESTART · 0x48 + read bit (1) → byte 0x91 · ACK',
            'target sends a byte · controller NACKs · STOP',
          ],
        },
      },
      { say: 'ACK means the receiver pulls the data line low for one bit: got it. Chips only pull low, never drive high, so each wire needs a pull-up resistor.' },
      { say: 'Standard speed is 100 kHz and fast mode 400 kHz. Older books say master and slave. Today it is controller and target. Same bus.' },
      {
        check: {
          ask: 'Two identical sensors, both at I2C address 0x48, share one bus. What happens?',
          replies: [
            'They take turns automatically',
            'The faster one wins',
            'Both answer at once and the data is garbage; change one address or use another bus',
            'The controller reads their average',
          ],
          right: 2,
          why: 'An address picks one chip. Two with the same address both respond. Many chips have an address pin you tie high or low for this reason.',
        },
      },
      {
        say: 'SPI is the fast one. Four wires: a clock, data out, data in, and a chip select. No addresses: the controller pulls one chip’s select line low.',
        board: {
          title: 'SPI',
          lines: [
            'SCK: clock, driven by the controller',
            'MOSI: controller out, target in',
            'MISO: controller in, target out',
            'CS: chip select, low = this chip is listening',
            'Each clock pulse moves one bit each way at once',
          ],
        },
      },
      { say: 'SPI runs at megahertz, much faster than I2C. The price is one chip-select wire for every device. SD cards, displays and flash memory all like SPI.' },
      {
        say: 'So which to choose? Look at the job, then at the pins you have left.',
        board: {
          title: 'Choosing a bus',
          lines: [
            'UART: 2 devices, no clock wire. GPS, debug text',
            'I2C: 2 wires, many devices, ~100–400 kbit/s',
            'SPI: 3 wires + 1 per device, the fastest',
            'Slow sensors, few pins: I2C',
            'Big data, speed: SPI',
          ],
        },
      },
      {
        check: {
          ask: 'You must send a screenful of pixels to a display many times a second. Which bus fits best?',
          replies: ['UART at 9600 baud', 'I2C at 100 kHz', 'SPI', 'None: use a larger chip'],
          right: 2,
          why: 'A display needs lots of data, fast. SPI runs at megahertz with one bit moving every clock. I2C at 100 kHz and a slow UART would show visible lag.',
        },
      },
      {
        lab: {
          title: 'Reading the wires with a logic analyzer',
          at: 0,
          intro: 'Come to the demonstration table. A logic analyzer is hooked to three buses and draws what each wire does over time, a slow-motion camera for bits.',
          steps: [
            {
              do: 'Look at the UART trace',
              see: 'The line sits high. Then it drops low for exactly one bit time: the start bit. Eight bits follow, and the line rises high again and rests: the stop bit.',
            },
            {
              do: 'Read the eight data bits',
              ask: 'After the start bit, the line goes 1 0 0 1 0 0 1 0, lowest bit first. Which ASCII letter is that?',
              replies: ['Nothing printable, 0x92', 'H, 0x48', 'I, 0x49', 'Z, 0x5A'],
              right: 2,
              why: 'Lowest bit first: bits 0, 3 and 6 are set. 1 + 8 + 64 = 73 = 0x49, which is I. Read the other way round you would get 0x92 and nothing printable.',
            },
            {
              do: 'Open the I2C trace',
              see: 'Two lines. SCL ticks steadily. SDA changes only while SCL is low and is read while it is high. Only start (SDA falls) and stop (SDA rises) happen while SCL is high.',
            },
            {
              do: 'Read the first byte on SDA',
              ask: 'The first byte after start is 1 0 0 1 0 0 0 0, highest bit first. Which 7-bit address, and what direction?',
              replies: ['0x48, a write', '0x48, a read', '0x90, a write'],
              right: 0,
              why: 'The top seven bits, 1001000, are 0x48. The last bit is the direction: 0 means the controller will write. A 1 would make the byte 0x91, a read.',
            },
            {
              do: 'Open the SPI trace',
              see: 'CS drops low. Then each clock pulse moves one bit out on MOSI and one bit in on MISO at the same moment. After eight pulses, a byte has moved each way. CS rises and it is over.',
            },
          ],
          record: 'In your own words: how does each of the three buses tell the receiver where one piece of data starts?',
          after: 'Every serial bug is solved by looking at the wires. A logic analyzer is the best twenty dollars an embedded engineer spends.',
        },
      },
      {
        code: {
          title: 'Build and read a UART frame',
          kind: 'js',
          prompt: 'Write `uartFrame(byte)` returning an array of 10 bits: a start bit 0, the 8 data bits with the lowest bit first, then a stop bit 1. Then write `uartDecode(bits)`, which takes such an array and returns the byte.',
          starter: `function uartFrame(byte) {
  return [];
}
function uartDecode(bits) {
  return 0;
}

console.log(uartFrame(0x41).join(''));`,
          tests: [
            { name: 'A (0x41) logs 0100000101', logs: ['0100000101'] },
            { name: '0x00 is a start, eight zeros, a stop', run: 'uartFrame(0x00)', expect: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1] },
            { name: '0xFF is a start, eight ones, a stop', run: 'uartFrame(0xFF)', expect: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
            { name: 'lowest bit goes first (0x01)', run: 'uartFrame(0x01)', expect: [0, 1, 0, 0, 0, 0, 0, 0, 0, 1] },
            { name: 'decoding what you built gives the byte back', run: '[0x41, 0x7F, 0x80].map((b) => uartDecode(uartFrame(b)))', expect: [65, 127, 128] },
          ],
          hints: [
            'Loop i from 0 to 7. The bit to send is (byte >> i) & 1, and i = 0 is the lowest bit.',
            'Build [0, ...eight bits, 1]. For decoding, bits[1] is bit 0, bits[2] is bit 1, and so on.',
            'Decode: add bits[i + 1] << i for each i from 0 to 7.',
          ],
          solution: `function uartFrame(byte) {
  const bits = [0];
  for (let i = 0; i < 8; i++) {
    bits.push((byte >> i) & 1);
  }
  bits.push(1);
  return bits;
}
function uartDecode(bits) {
  let byte = 0;
  for (let i = 0; i < 8; i++) {
    byte |= bits[i + 1] << i;
  }
  return byte;
}

console.log(uartFrame(0x41).join(''));`,
          after: 'The chip’s UART peripheral does this in hardware. Now you know exactly what it is doing.',
        },
      },
      {
        solve: {
          title: 'Sending twenty bytes',
          prompt: 'A UART runs at 9600 baud with 8 data bits, no parity and one stop bit: 10 bits for every byte. How many milliseconds does it take to send 20 bytes?',
          answer: 20.83,
          tolerance: 0.05,
          unit: 'ms',
          hints: [
            'Each byte is 10 bits on the wire, so 20 bytes is 200 bits.',
            'Bits ÷ bits per second gives seconds. 200 ÷ 9600, then multiply by 1000 for milliseconds.',
          ],
          solution: '20 bytes × 10 bits = 200 bits. 200 ÷ 9600 bits per second = 0.02083 s, which is 20.83 ms.',
          after: 'That is why serial debug text slows a fast loop. Printing costs real time, in the milliseconds.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does UART need both sides to agree on a baud rate while I2C and SPI do not?',
          look: ['clock', 'wire', 'baud', 'agree'],
          model: 'UART has no clock wire, so the receiver times the bits itself and both sides must agree on the speed beforehand. I2C and SPI send a clock on a wire, and the receiver just follows it.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: UART for a pair, I2C for a crowd of slow friends, SPI when speed matters, and a datasheet always tells you which.' },
    ],
    recap: [
      'UART: two crossed wires, no clock. Both sides agree on baud. A frame is start 0, eight bits lowest first, stop 1.',
      'I2C: two shared wires with pull-ups. Each chip has a 7-bit address, and ACKs show the data was received.',
      'SPI: clock, MOSI, MISO and a chip select for each device. It is fast, with no addresses.',
      'Pick by the job: UART for a pair, I2C for several slow chips, SPI for speed. Check a datasheet for the details.',
    ],
    words: [
      { term: 'UART', means: 'universal asynchronous receiver/transmitter: a two-wire serial link with no clock' },
      { term: 'baud rate', means: 'the speed of a serial line in bits per second' },
      { term: 'I2C', means: 'a two-wire bus (SDA data, SCL clock) that addresses many chips' },
      { term: 'SPI', means: 'a fast bus with clock, MOSI, MISO and one chip-select wire per chip' },
      { term: 'ACK', means: 'acknowledge: the receiver pulls the line low to say it got the byte' },
      { term: 'chip select', means: 'a wire a controller pulls low to say which SPI chip should listen' },
      { term: 'datasheet', means: 'a chip maker’s manual: pins, registers, addresses and timing' },
    ],
    homework: {
      deed: 'Find an I2C sensor’s address in its datasheet',
      how: 'Pick a real sensor, like a TMP102 or BME280, and find its datasheet online. On one page of paper write its supply voltage, its I2C address (and how to change it), and its maximum I2C speed. Then write the first byte on the wire to read it, in binary.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which line makes pin PB3 an output without changing the other pins of port B?',
    replies: ['DDRB = 1 << 3;', 'PORTB |= (1 << 3);', 'DDRB |= (1 << 3);', 'DDRB &= ~(1 << 3);'],
    right: 2,
    why: 'DDRB picks the direction, and OR with a one-bit mask sets only bit 3. Plain = would turn every other pin into an input, and PORTB drives a value, not a direction.',
  },
  {
    ask: 'PORTD holds 00001100. After PORTD ^= (1 << 2); what does it hold?',
    replies: ['00001100', '00001000', '00001110', '00000100'],
    right: 1,
    why: 'XOR with a mask flips only bit 2. It was 1, so it becomes 0, giving 00001000. Applying it again would bring it back.',
  },
  {
    ask: 'A 10-bit ADC has a 5 V reference and reads 256. About what is the input voltage?',
    replies: ['1.25 V', '0.25 V', '2.56 V', '5.00 V'],
    right: 0,
    why: 'Vin = reading × Vref ÷ 1024 = 256 × 5 ÷ 1024 = 1.25 V. A quarter of the range is a quarter of the reference.',
  },
  {
    ask: 'A button wired to ground has its internal pull-up on. Which reading means it is NOT pressed?',
    replies: ['0', '0 for a moment, then 1', '1', 'The reading flickers randomly'],
    right: 2,
    why: 'The pull-up holds the pin high when nothing else drives it, so released reads 1. A random flicker means there is no pull-up.',
  },
  {
    ask: 'A program counts presses by adding 1 each loop pass the button reads 0. One long, clean press adds hundreds. What is the fix?',
    replies: [
      'Count the move from 1 to 0, not the level, and debounce',
      'Use a slower chip',
      'Remove the pull-up',
      'Read the ADC instead',
    ],
    right: 0,
    why: 'The loop runs far faster than a finger. Compare the new reading with the last and count only the edge, after the reading has held for a few samples.',
  },
  {
    ask: 'At 16 MHz with a prescaler of 1024, how many timer ticks make one second?',
    replies: ['16,000', '15,625', '1,024', '62,500'],
    right: 1,
    why: '16,000,000 ÷ 1024 = 15,625 ticks each second. 62,500 is the same sum with a prescaler of 256.',
  },
  {
    ask: 'A fan runs from 12 V through a PWM transistor at 25% duty. About what average voltage does the fan see?',
    replies: ['25 V', '12 V', '6 V', '3 V'],
    right: 3,
    why: 'Average voltage is duty × supply = 0.25 × 12 V = 3 V. The supply never shows anything in between: it is only on or off.',
  },
  {
    ask: 'Which is the best way to handle a timer interrupt every millisecond?',
    replies: [
      'Do all the work inside the ISR, with delays',
      'Set a volatile flag in the ISR, and do the work in the main loop',
      'Disable interrupts for the whole program',
      'Poll the timer in main and ignore the ISR',
    ],
    right: 1,
    why: 'An ISR should be tiny, because other interrupts wait while it runs. A volatile flag lets main see the event and do the longer work in its own time.',
  },
  {
    ask: 'How many bytes per second can a UART at 115200 baud send, with 8 data bits, no parity and one stop bit?',
    replies: ['115,200', '14,400', '12,800', '11,520'],
    right: 3,
    why: 'Each byte takes 10 bits on the wire: start, eight data bits and stop. 115,200 ÷ 10 = 11,520 bytes a second.',
  },
  {
    ask: 'A board has two spare pins and must talk to a temperature sensor, an EEPROM and a clock chip, all slow. Which bus suits best?',
    replies: ['SPI with three chip selects', 'Three UARTs', 'I2C, one address for each chip', 'A wire for each bit'],
    right: 2,
    why: 'I2C gives many chips two shared wires, and each answers to its own address. SPI would need a chip-select wire per chip, and the board has too few pins.',
  },
];
