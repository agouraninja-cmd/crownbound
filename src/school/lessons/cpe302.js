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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cpe302-5',
    title: 'Practice: Driving Real Loads Safely',
    minutes: 13,
    goals: [
      'Work out the resistor an LED needs from its datasheet numbers',
      'Read a pin’s current limits and know when a transistor must take over',
      'Wire a motor or relay with a transistor and a flyback diode',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Unit 1 taught the ideas; now we use them on real parts until you are sure. Today: making a pin drive something real.',
        board: {
          title: 'CPE 302 · Lesson 5: Driving real loads',
          lines: [
            'An LED needs a resistor: work it out',
            'A pin can give only a little current',
            'Bigger loads: a transistor does the lifting',
            'Motors and relays kick back: the flyback diode',
          ],
        },
      },
      { say: 'In lesson 1 the LED on pin 13 already had its resistor on the board. Add your own LED and you must choose one. Skip it and the LED or the pin dies.' },
      {
        say: 'An LED drops a nearly fixed voltage, its forward voltage. The resistor takes the rest, and Ohm’s law sets the current.',
        board: {
          title: 'The LED resistor',
          lines: [
            'R = (Vsupply − Vforward) ÷ I',
            'Red LED: Vf about 2.0 V. Aim for about 10 mA',
            'On 5 V: (5 − 2) ÷ 0.010 = 300 Ω',
            'Pick the next standard value up: 330 Ω',
            'Blue and white LEDs drop about 3 V: less is left over',
          ],
        },
      },
      { say: 'The forward voltage and the current come from the LED’s datasheet. A typical small LED is rated about 20 mA; 5 to 10 mA is plenty bright indoors.' },
      {
        check: {
          ask: 'A green LED drops 2.2 V on a 5 V pin, and you want 14 mA. About what resistor?',
          replies: ['36 Ω', '200 Ω', '357 Ω', '2 kΩ'],
          right: 1,
          why: '(5 − 2.2) ÷ 0.014 = 2.8 ÷ 0.014 = 200 Ω. Using 5 V without taking off the LED’s drop gives 357 Ω: a dimmer LED, but no harm.',
        },
      },
      {
        solve: {
          title: 'A resistor for a white LED',
          prompt: 'A white LED drops 3.0 V and should run at 15 mA from a 5 V pin. What resistance, in ohms, does the formula give?',
          answer: 133.3,
          tolerance: 1,
          unit: 'Ω',
          hints: [
            'The resistor takes what the LED leaves: 5 − 3.0 = 2.0 V.',
            'R = 2.0 ÷ 0.015.',
          ],
          solution: 'R = (5 − 3.0) ÷ 0.015 = 2.0 ÷ 0.015 = 133.3 Ω. The next standard value up is 150 Ω, which gives about 13 mA.',
          after: 'Always round up to a standard value. A little less current only makes the LED a little dimmer.',
        },
      },
      {
        say: 'Now the pin’s side. The datasheet’s first table is Absolute Maximum Ratings. Those are not working numbers: they are the edge of damage.',
        board: {
          title: 'ATmega328P limits, from its datasheet',
          lines: [
            'Absolute maximum: 40 mA from one I/O pin',
            'Absolute maximum: 200 mA through all VCC and GND pins',
            'Design for about 20 mA a pin, well inside the edge',
            'A pin sags as it gives more: 5 V can read 4.2 V at 20 mA',
            'Read the Electrical Characteristics table, not just the max',
          ],
        },
      },
      { say: 'A small motor wants hundreds of milliamps. A relay coil wants 70 or more. A pin cannot give that. It must switch a transistor that does.' },
      {
        say: 'The usual answer is a logic-level N-channel MOSFET, low side. The load sits between the supply and the MOSFET; the MOSFET connects it to ground.',
        board: {
          title: 'Switching a motor from a pin',
          lines: [
            'Pin → about 100 Ω → MOSFET gate; 10 kΩ gate to ground',
            'Motor between +V and the MOSFET drain; source to ground',
            'Diode across the motor, its stripe toward +V',
            'Grounds of the chip and the motor supply joined',
            '“Logic-level”: fully on with only 5 V (or 3.3 V) on the gate',
          ],
        },
      },
      { say: 'Why the diode? A coil fights a change in current. Switch it off and it throws a spike of tens of volts. The diode gives that current a safe loop.' },
      {
        check: {
          ask: 'A relay clicks on fine, but the board resets each time it switches off. Nothing else changed. What is most likely missing?',
          replies: ['A pull-up on the button', 'A flyback diode across the coil', 'A faster baud rate', 'A bigger LED resistor'],
          right: 1,
          why: 'At switch-off the coil’s spike leaps back into the supply and ground, and the chip resets. A diode across the coil swallows it. It is one of the most common faults.',
        },
      },
      { say: 'And the 10 kΩ from gate to ground? At power-up the pin is an input and floats. The resistor holds the MOSFET off until your code takes charge.' },
      {
        lab: {
          title: 'An LED and a motor on the bench',
          at: 1,
          intro: 'To the logic bench. A meter is wired in series with an LED, and a small motor sits on a MOSFET board. Low voltage only: nothing here can hurt you.',
          steps: [
            {
              do: 'Light the LED through 330 Ω',
              ask: 'The meter reads the current. With a 2.0 V red LED on 5 V, about what should it show?',
              replies: ['About 9 mA', 'About 15 mA', 'About 30 mA'],
              right: 0,
              why: '(5 − 2) ÷ 330 = 9.1 mA. The meter reads 8.8 mA, a little lower because the pin sags slightly under load.',
            },
            {
              do: 'Swap in 100 Ω',
              see: 'The meter reads about 27 mA and the LED is bright. It works, but the pin is past the 20 mA design figure. Run that way all day and the chip runs hot and the pin weakens.',
            },
            {
              do: 'Run the motor through the MOSFET at 60% PWM',
              see: 'The motor hums and turns at a steady speed. The chip stays cool: the pin only charges the gate, and the motor’s current never passes through the chip.',
            },
            {
              do: 'Unclip the diode and switch the motor off',
              see: 'The scope on the drain shows a spike of about 40 V for a moment, far above the 12 V supply. With the diode clipped back on, the spike stops near 12.7 V.',
            },
          ],
          record: 'In your own words: what does the flyback diode do, and what happens without it?',
          after: 'Resistor, transistor, diode. Those three keep both the chip and the part it drives alive.',
        },
      },
      { say: 'The mistakes I see most: no LED resistor, a motor straight on a pin, the two grounds not joined, and the diode in backwards, which shorts the supply.' },
      { say: 'Check your own work before power goes on. Trace every wire against the diagram, measure the supply, and check the diode’s stripe faces +V.' },
      {
        explain: {
          ask: 'In your own words: why can’t a microcontroller pin run a small motor directly, and what do you add?',
          look: ['current', 'transistor', 'diode', 'limit'],
          model: 'A pin can safely give only about 20 mA, and a motor wants hundreds. A logic-level MOSFET switched by the pin carries the motor current, and a diode across the motor absorbs the spike when it turns off.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: a pin gives orders, not power. Resistors limit, transistors lift, and diodes catch the kick.' },
    ],
    recap: [
      'LED resistor: R = (Vsupply − Vforward) ÷ I, then round up to a standard value.',
      'Absolute maximum ratings are the edge of damage. Design for about 20 mA a pin on the ATmega328P.',
      'Loads that need more current go through a logic-level MOSFET, with a gate pull-down and joined grounds.',
      'Motors and relays need a flyback diode across them, stripe toward the positive supply.',
    ],
    words: [
      { term: 'forward voltage', means: 'the nearly fixed voltage an LED or diode drops when it conducts' },
      { term: 'absolute maximum rating', means: 'a datasheet limit past which a part may be damaged; never a working value' },
      { term: 'MOSFET', means: 'a transistor switched by the voltage on its gate, used to switch heavy loads' },
      { term: 'logic-level', means: 'a MOSFET fully turned on by the few volts a microcontroller pin gives' },
      { term: 'flyback diode', means: 'a diode across a coil that gives its switch-off spike a safe path' },
      { term: 'low-side switch', means: 'a transistor between the load and ground' },
    ],
    homework: {
      deed: 'Size the parts for an LED and a motor, then check them in Wokwi',
      how: '1. On paper, work out the resistor for a red LED (2.0 V) and a blue one (3.0 V) at 10 mA from 5 V, and pick standard values. 2. Draw a low-side MOSFET circuit for a 6 V motor with its diode and gate resistors. 3. In wokwi.com, wire both LEDs to an Uno with your resistors and fade them with analogWrite. Keep the page and a screenshot.',
      link: 'https://wokwi.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cpe302-6',
    title: 'Practice: State Machines Without Delays',
    minutes: 14,
    goals: [
      'Time several jobs at once with millis() and no delay',
      'Write firmware as a state machine with a switch statement',
      'Compare times so they stay right when the counter wraps',
    ],
    steps: [
      {
        say: 'Lesson 3 said delays freeze the chip. Today we build the cure every real device uses: a loop that never waits, and a state machine inside it.',
        board: {
          title: 'CPE 302 · Lesson 6: State machines',
          lines: [
            'The loop never waits',
            'millis(): a clock you check',
            'A state machine: where am I, what moves me on',
            'The one way to compare times that survives the wrap',
          ],
        },
      },
      { say: 'On the Arduino, millis() returns the milliseconds since power-up. A timer interrupt counts them, the one from lesson 3. You only read it.' },
      {
        say: 'The pattern: remember when you last did a job. Each pass of the loop, ask whether enough time has gone by. If yes, do it and note the time.',
        board: {
          title: 'Blink without delay',
          code: `unsigned long last = 0;
const unsigned long PERIOD = 500;

void loop() {
  unsigned long now = millis();
  if (now - last >= PERIOD) {
    last += PERIOD;
    toggleLed();
  }
  readButton();   // never blocked
}`,
        },
      },
      { say: 'Why last += PERIOD and not last = now? If one pass runs late, adding the period keeps the beat steady instead of letting the lateness pile up.' },
      { say: 'Two jobs with two periods are just two of those blocks. The loop runs thousands of times a second, and each job takes its turn when its time comes.' },
      {
        say: 'millis() is a 32-bit unsigned number. After about 49.7 days it wraps back to 0. The subtraction form keeps working across the wrap.',
        board: {
          title: 'Comparing times across the wrap',
          lines: [
            'Right:  if (now - last >= PERIOD)',
            'Wrong:  if (now >= last + PERIOD)',
            'Unsigned subtraction wraps too, so the gap stays right',
            'last + PERIOD can wrap past 0 and look small',
            '2^32 ms = 4,294,967,296 ms ≈ 49.7 days',
          ],
        },
      },
      {
        check: {
          ask: 'A device that compares with now >= last + PERIOD works for weeks, then one job stops or misfires. When?',
          replies: ['At random', 'Around day 49.7, when millis() wraps', 'After exactly one week', 'Only when the button is held'],
          right: 1,
          why: 'Near the wrap, last + PERIOD overflows to a small number, so the comparison goes wrong. now − last stays right through the wrap.',
        },
      },
      {
        say: 'Now the state machine. A device is always in one state. Events and time move it to another. Draw it first, as circles and arrows, then code it.',
        board: {
          title: 'A pedestrian crossing',
          lines: [
            'GREEN for cars: wait for the button',
            'button pressed → AMBER for 3 s',
            'AMBER done → RED: walk sign on for 10 s',
            'RED done → GREEN, and back to waiting',
            'Every arrow is an event or a time running out',
          ],
        },
      },
      {
        say: 'In C it is an enum for the states and a switch in the loop. Each case checks its own way out. Nothing in it ever waits.',
        board: {
          title: 'The crossing in C',
          code: `enum State { GREEN, AMBER, RED } st = GREEN;
switch (st) {
case GREEN:
  if (pressed()) { st = AMBER; t0 = now; }
  break;
case AMBER:
  if (now - t0 >= 3000) { st = RED; t0 = now; }
  break;
case RED:
  if (now - t0 >= 10000) st = GREEN;
  break;
}`,
        },
      },
      {
        check: {
          ask: 'In the AMBER case someone writes delay(3000); state = RED;. What breaks?',
          replies: ['Nothing, it is shorter', 'For three seconds nothing else runs: no buttons, no other jobs', 'The enum is wrong', 'millis() stops counting'],
          right: 1,
          why: 'The delay freezes the whole loop. The timer interrupt still counts, but no other job gets its turn. A state machine only works if no case waits.',
        },
      },
      { say: 'Common mistakes: not resetting t0, the time a state began, on entering it; a press counted again in the next state; a case with no way out.' },
      { say: 'Check your machine by walking every arrow on paper: from each state, what does each event do? A blank cell in that table is a bug waiting.' },
      { say: 'Here is a habit that pays: write the state logic as a pure step function. Given the state, the time and the inputs, it returns the next state.' },
      {
        code: {
          title: 'Step the crossing',
          kind: 'js',
          prompt: 'Write `step(s, now, pressed)` for the crossing. `s` is `{ state, since }` with state "GREEN", "AMBER" or "RED". Return the NEW object. GREEN goes to AMBER when pressed. AMBER goes to RED after 3000 ms. RED goes to GREEN after 10000 ms. A move sets `since` to now; otherwise return s as it was.',
          starter: `function step(s, now, pressed) {
  return s;
}

console.log(step({ state: 'GREEN', since: 0 }, 100, true).state);`,
          tests: [
            { name: 'a press in GREEN logs AMBER', logs: ['AMBER'] },
            { name: 'GREEN waits with no press', run: 'step({ state: "GREEN", since: 0 }, 5000, false)', expect: { state: 'GREEN', since: 0 } },
            { name: 'a press records the time', run: 'step({ state: "GREEN", since: 0 }, 700, true)', expect: { state: 'AMBER', since: 700 } },
            { name: 'AMBER holds before 3 s', run: 'step({ state: "AMBER", since: 1000 }, 3999, false)', expect: { state: 'AMBER', since: 1000 } },
            { name: 'AMBER moves at 3 s', run: 'step({ state: "AMBER", since: 1000 }, 4000, false)', expect: { state: 'RED', since: 4000 } },
            { name: 'RED ignores the button', run: 'step({ state: "RED", since: 4000 }, 5000, true)', expect: { state: 'RED', since: 4000 } },
            { name: 'RED goes back to GREEN after 10 s', run: 'step({ state: "RED", since: 4000 }, 14000, false)', expect: { state: 'GREEN', since: 14000 } },
          ],
          hints: [
            'Use a switch on s.state, with a case for each of the three.',
            'Time in a state is now - s.since. Compare it with >= 3000 or >= 10000.',
            'Return { state: "RED", since: now } when you move; return s when you stay.',
          ],
          solution: `function step(s, now, pressed) {
  switch (s.state) {
    case 'GREEN':
      if (pressed) return { state: 'AMBER', since: now };
      return s;
    case 'AMBER':
      if (now - s.since >= 3000) return { state: 'RED', since: now };
      return s;
    case 'RED':
      if (now - s.since >= 10000) return { state: 'GREEN', since: now };
      return s;
  }
  return s;
}

console.log(step({ state: 'GREEN', since: 0 }, 100, true).state);`,
          after: 'A step function you can test without hardware is gold. Real teams test their state machines exactly like this, on a laptop.',
        },
      },
      {
        solve: {
          title: 'When does millis() wrap?',
          prompt: 'millis() is a 32-bit unsigned count of milliseconds, so it wraps after 2^32 = 4,294,967,296 ms. How many days is that? Give one decimal place.',
          answer: 49.7,
          tolerance: 0.05,
          unit: 'days',
          hints: [
            'A day has 24 × 60 × 60 × 1000 = 86,400,000 ms.',
            '4,294,967,296 ÷ 86,400,000 = ?',
          ],
          solution: '4,294,967,296 ÷ 86,400,000 = 49.71 days. A device left on for seven weeks meets the wrap, so every time comparison must use now − last.',
          after: 'Fridges, routers and alarm panels run for years. The wrap is not a theory.',
        },
      },
      {
        note: {
          prompt: 'Pick a device at home with a button and a timed action. Draw its states and arrows, and name what moves it along each arrow.',
          example: 'A toaster: IDLE → (lever down) → TOASTING → (time up or cancel) → POP → IDLE.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: never wait, always check. A loop that asks "is it time?" and a switch that asks "where am I?" run nearly every device you own.' },
    ],
    recap: [
      'Replace delay() with "if (now − last >= PERIOD)": the loop never waits and other jobs keep running.',
      'millis() wraps after about 49.7 days. The subtraction form keeps time comparisons right across the wrap.',
      'A state machine is an enum and a switch; every case checks its own way out and never waits.',
      'Check a machine by walking every state against every event, on paper or in a test.',
    ],
    words: [
      { term: 'non-blocking', means: 'code that never waits, so other work keeps running' },
      { term: 'millis()', means: 'the Arduino function that returns milliseconds since power-up' },
      { term: 'state machine', means: 'a design where the device is in one state and events move it to the next' },
      { term: 'transition', means: 'a move from one state to another, caused by an event or a time' },
      { term: 'overflow', means: 'a counter running past its largest value and wrapping to zero' },
      { term: 'enum', means: 'a C type that gives names to a small set of values, such as states' },
    ],
    homework: {
      deed: 'Build the pedestrian crossing as a state machine in Wokwi',
      how: '1. In wokwi.com make an Uno project with three LEDs (with resistors) and a button on INPUT_PULLUP. 2. Code GREEN, AMBER and RED as an enum and a switch, using millis(), with no delay anywhere. 3. Add a fourth LED that blinks every 250 ms the whole time, to prove nothing blocks. 4. Save the project and copy its share link.',
      link: 'https://wokwi.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cpe302-7',
    title: 'Practice: Debugging Firmware With No Screen',
    minutes: 14,
    goals: [
      'Use serial prints, a spare pin and a logic analyzer to see inside firmware',
      'Measure how long code takes by toggling a pin',
      'Spot the classic firmware bugs: volatile, stack, floating pins, baud',
    ],
    steps: [
      {
        say: 'Firmware has no screen and often no debugger attached. Today you practice the tools that let you see inside a chip anyway.',
        board: {
          title: 'CPE 302 · Lesson 7: Debugging firmware',
          lines: [
            'Print: serial messages, and what they cost',
            'A spare pin: the fastest debug output there is',
            'A logic analyzer and a meter',
            'A list of the classic bugs, and how to catch each',
          ],
        },
      },
      { say: 'Rule one: hardware or software? Before you read code for an hour, measure the supply and look at the wires. Dalia’s cart taught her that.' },
      { say: 'Rule two: write down the symptom exactly. “It doesn’t work” cannot be tested. “The LED stays dark after the button is pressed twice” can.' },
      {
        say: 'Serial printing is the first tool. It is easy and it lies a little: each character costs time. That can hide a timing bug or make a new one.',
        board: {
          title: 'Serial prints, used well',
          lines: [
            'Serial.begin(115200): fast, and match it in the monitor',
            'Print a tag and a value: "adc=" 512',
            'At 115200 baud a character costs about 87 µs',
            'Never print inside an ISR',
            'Print less often: every 100th pass, or on change',
          ],
        },
      },
      {
        check: {
          ask: 'You add a 40-character print inside a 1 ms loop at 115200 baud. Roughly how long does it take to send?',
          replies: ['About 35 µs', 'About 3.5 ms', 'About 0.35 s', 'No time at all'],
          right: 1,
          why: 'Each character is 10 bits, so 40 × 10 = 400 bits. 400 ÷ 115,200 is about 3.5 ms. That is longer than the loop it is in: the print changes the timing.',
        },
      },
      {
        say: 'Faster still: a spare pin. Set it high at the start of the code you care about and low at the end. A scope or analyzer shows the time exactly.',
        board: {
          title: 'Timing with a pin',
          code: `ISR(TIMER1_COMPA_vect) {
  PORTB |= (1 << PB0);    // debug pin high
  readSensor();
  updateFilter();
  PORTB &= ~(1 << PB0);   // debug pin low
}
// pulse width = time in the ISR
// pulse spacing = how often it runs`,
        },
      },
      { say: 'Setting a bit takes one or two clock cycles, a tenth of a microsecond at 16 MHz. It barely changes what it measures. A print changes a lot.' },
      {
        lab: {
          title: 'How long is the ISR?',
          at: 0,
          intro: 'Come to the demonstration table. The kit runs a sensor ISR with a debug pin, and the logic analyzer is clipped to it.',
          steps: [
            {
              do: 'Capture the debug pin',
              see: 'A row of narrow high pulses. The spacing is exactly 1.000 ms: the timer fires on time. Each pulse is about 12 µs wide.',
            },
            {
              do: 'Measure the share of time',
              ask: 'Each pulse is 12 µs and they come every 1,000 µs. What share of the chip’s time does the ISR take?',
              replies: ['1.2%', '12%', '0.12%'],
              right: 0,
              why: '12 ÷ 1000 = 0.012, or 1.2%. Plenty of time is left for main. Measured, not guessed.',
            },
            {
              do: 'Add a Serial.print to the ISR and capture again',
              see: 'The pulses swell past a millisecond and the timer starts missing its beat. With interrupts off, the print must wait for the UART to send each character itself.',
            },
            {
              do: 'Move the print to main, behind a flag',
              see: 'The pulses shrink back to 12 µs, and the numbers print smoothly from main. The rule from lesson 3, seen on the wire.',
            },
          ],
          record: 'In your own words: why is toggling a pin a better timer than printing?',
          after: 'A pin and an analyzer settle arguments about timing in a minute.',
        },
      },
      {
        solve: {
          title: 'Cycles in a pulse',
          prompt: 'The debug pin is high for 12 µs and the chip runs at 16 MHz. How many clock cycles does the ISR spend?',
          answer: 192,
          unit: 'cycles',
          hints: [
            'At 16 MHz there are 16 cycles in each microsecond.',
            '12 × 16 = ?',
          ],
          solution: '16 MHz is 16 cycles per µs, so 12 µs × 16 = 192 cycles. Most instructions on this chip take one or two cycles, so that is roughly 100–190 instructions.',
          after: 'Now you can say how much work fits in an ISR, in numbers.',
        },
      },
      {
        say: 'Now the classic bugs, so you know them by their symptom. Most firmware bugs are one of a short list.',
        board: {
          title: 'Symptom → likely cause',
          lines: [
            'Garbage text → baud mismatch, or a wrong F_CPU',
            'Main never sees the ISR’s change → missing volatile',
            'Random input reads → floating pin, no pull-up',
            'Odd crashes as code grows → RAM full, stack hits data',
            'Resets when a motor starts → supply dips; diode, caps',
          ],
        },
      },
      { say: 'RAM deserves a word. 2 KB holds your variables, and the stack grows down to meet them. Long strings in prints eat that RAM.' },
      { say: 'The F() macro keeps a string in flash instead: Serial.print(F("Ready")). Flash has 32 KB; RAM has 2.' },
      {
        check: {
          ask: 'A sketch works, then crashes in odd ways after you add a few more Serial.print("long message") lines. What is a likely cause?',
          replies: ['The baud is too high', 'The strings fill the 2 KB of RAM, and the stack runs into them', 'The LED draws too much', 'millis() wrapped'],
          right: 1,
          why: 'On AVR, string literals are copied into RAM. Enough of them and the stack crashes into your data. Wrap them as Serial.print(F("…")) to keep them in flash.',
        },
      },
      { say: 'Work the problem like a scientist: guess one cause, change one thing, test. Write down each guess and result, or you will test the same idea twice.' },
      { say: 'And check your own fix: make the bug happen, apply the fix, make sure it is gone, then take the fix out once to see the bug come back.' },
      {
        note: {
          prompt: 'Start a debug log: a page with columns for symptom, guess, test, and result. Fill in one row from a bug you have met in any program.',
          example: 'Symptom: LED never lights. Guess: pin still an input. Test: print DDRB. Result: bit 5 was 0, the DDR line was missing.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: make the invisible visible. A pin, a print and an analyzer, used one change at a time, find nearly every bug.' },
    ],
    recap: [
      'Prints are easy but cost real time: about 87 µs a character at 115200 baud. Never print in an ISR.',
      'Toggle a spare pin around code and measure the pulse: the most accurate timer you have.',
      'Know the classic bugs by symptom: baud, volatile, floating pins, full RAM, supply dips.',
      'Change one thing at a time, keep a debug log, and prove a fix by making the bug come back without it.',
    ],
    words: [
      { term: 'logic analyzer', means: 'a tool that records many digital wires over time so you can read their timing' },
      { term: 'debug pin', means: 'a spare output toggled around code to show when and how long it runs' },
      { term: 'stack', means: 'RAM used for function calls and local variables, growing as calls nest' },
      { term: 'F() macro', means: 'an Arduino wrapper that keeps a string in flash instead of copying it into RAM' },
      { term: 'debug log', means: 'a written record of each guess, test and result while chasing a bug' },
    ],
    homework: {
      deed: 'Time a function with a debug pin in the Wokwi logic analyzer',
      how: '1. In wokwi.com add a Logic Analyzer part to an Uno project and connect it to pin 8. 2. Set pin 8 high, call a function that reads analogRead 10 times and averages, then set it low, in a loop. 3. Run, then open the capture (Wokwi saves a VCD file you can view in PulseView, free). 4. Write down the pulse width and work out the cycles at 16 MHz.',
      link: 'https://docs.wokwi.com/parts/wokwi-logic-analyzer',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cpe302-8',
    title: 'Practice: Power, Sleep and Battery Life',
    minutes: 14,
    goals: [
      'Estimate a device’s average current from its duty cycle',
      'Work out battery life, and know what the estimate leaves out',
      'Use sleep modes and wake-ups to make a battery last',
    ],
    steps: [
      {
        say: 'Last practice lesson. Many embedded devices run on a battery for months or years. That is no accident: it is arithmetic and sleep.',
        board: {
          title: 'CPE 302 · Lesson 8: Power and sleep',
          lines: [
            'Battery life = capacity ÷ average current',
            'Average current: awake a little, asleep a lot',
            'Sleep modes, and what wakes the chip',
            'Why a dev board is a poor battery device',
          ],
        },
      },
      { say: 'A battery’s capacity is in milliamp-hours. A 2,000 mAh cell can give 2,000 mA for an hour, or 1 mA for about 2,000 hours. Roughly.' },
      { say: 'Think of a door sensor, a weather station, a key fob. Each does a few milliseconds of work, then has nothing to do for a long time.' },
      {
        say: 'Most devices are asleep almost all the time. They wake, measure, maybe send, and sleep again. So you average the current over a cycle.',
        board: {
          title: 'Average current',
          lines: [
            'I_avg = (I_awake × t_awake + I_sleep × t_sleep) ÷ t_total',
            'Awake 10 mA for 10 ms each second',
            'Asleep 5 µA for the other 990 ms',
            '(10 × 10 + 0.005 × 990) ÷ 1000 ≈ 0.105 mA',
            '2,000 mAh ÷ 0.105 mA ≈ 19,000 hours: about 2 years',
          ],
        },
      },
      {
        check: {
          ask: 'In that example, which change would help battery life most?',
          replies: ['Halve the sleep current', 'Halve the time awake', 'Use a faster baud rate', 'Remove the pull-ups'],
          right: 1,
          why: 'Awake costs 10 × 10 = 100 units each second; asleep costs 0.005 × 990 ≈ 5. Halving the awake time saves about 50. Halving the sleep current saves about 2.5.',
        },
      },
      {
        solve: {
          title: 'A sensor that wakes once a minute',
          prompt: 'A sensor node is awake at 20 mA for 0.5 s once every 60 s, and asleep at 10 µA (0.01 mA) for the other 59.5 s. What is its average current in mA? Give three decimal places.',
          answer: 0.177,
          tolerance: 0.002,
          unit: 'mA',
          hints: [
            'Awake: 20 × 0.5 = 10 mA·s. Asleep: 0.01 × 59.5 = 0.595 mA·s.',
            'Add them and divide by the 60 s of the cycle.',
          ],
          solution: '(20 × 0.5 + 0.01 × 59.5) ÷ 60 = (10 + 0.595) ÷ 60 = 0.177 mA. On 2,000 mAh that is about 11,300 hours, roughly 15 months, before the real-world losses below.',
          after: 'The wake-up is nearly all of the cost. Shorter wake-ups are where the battery is won.',
        },
      },
      { say: 'Now be honest about the estimate. Batteries self-discharge, lose capacity in the cold, and sag at the end. Engineers knock off 20 to 30 percent.' },
      {
        say: 'The chip has sleep modes. Deeper sleep turns off more, and fewer things can wake it.',
        board: {
          title: 'ATmega328P sleep, roughly',
          lines: [
            'Active at 16 MHz, 5 V: about 10 mA for the chip alone',
            'Idle: CPU stops; timers and UART still run',
            'Power-down: almost all off: well under 1 µA, WDT off',
            'Wakes power-down: pin interrupt, watchdog, I2C address',
            'Turn off the ADC before sleep: it draws on its own',
          ],
        },
      },
      {
        say: 'In C you pick the mode and go to sleep with avr/sleep.h. The chip stops right there and carries on from the next line after waking.',
        board: {
          title: 'Sleeping in C',
          code: `#include <avr/sleep.h>

ADCSRA &= ~(1 << ADEN);   // ADC off
set_sleep_mode(SLEEP_MODE_PWR_DOWN);
sleep_mode();             // sleeps here
// a wake-up interrupt: carry on
ADCSRA |= (1 << ADEN);    // ADC back on`,
        },
      },
      { say: 'The watchdog timer can wake it every 8 seconds at most. Count wake-ups and do the real work every eighth: a reading about once a minute, nearly free.' },
      {
        check: {
          ask: 'An Arduino Uno in power-down sleep still drains a battery in days. The chip itself is under 1 µA. Where is the current going?',
          replies: ['The chip is lying', 'The board: its regulator, USB chip and power LED stay on', 'The sleep mode is too deep', 'The flash memory'],
          right: 1,
          why: 'An Uno’s regulator, USB-to-serial chip and power LED draw tens of milliamps together. Battery products use a bare chip, or a board made for low power.',
        },
      },
      {
        lab: {
          title: 'Measure awake and asleep',
          at: 1,
          intro: 'To the logic bench. This is a bare ATmega328P on a breadboard, no dev board, with a meter in its supply line.',
          steps: [
            {
              do: 'Run the busy loop at 16 MHz',
              see: 'The meter reads about 11 mA. Every clock edge costs a little charge, and there are 16 million of them each second.',
            },
            {
              do: 'Switch to idle sleep',
              see: 'About 3 mA. The CPU has stopped, but the clock and the peripherals still run.',
            },
            {
              do: 'Switch to power-down, ADC and watchdog off',
              ask: 'The meter’s microamp range shows the reading. What do you expect?',
              replies: ['About 0.1–1 µA', 'About 1 mA', 'About 5 mA'],
              right: 0,
              why: 'With the clock stopped and the ADC off, only leakage is left: a fraction of a microamp. The meter reads 0.3 µA.',
            },
            {
              do: 'Leave the ADC on and power down again',
              see: 'About a hundred microamps, hundreds of times more. One forgotten peripheral cost more than everything else asleep put together.',
            },
          ],
          record: 'In your own words: what made the biggest difference, and what would you check first on a new battery design?',
          after: 'Measure every state. The surprise is always one thing left switched on.',
        },
      },
      { say: 'Radios are the big spenders: a Wi-Fi or cellular send can draw hundreds of milliamps. Send less often, and batch readings into one message.' },
      { say: 'Lowering the clock helps too: current falls with frequency. And a 3.3 V supply draws less than 5 V. Each choice is in the datasheet’s charts.' },
      { say: 'Check your own estimate the same way: measure each state, time each state, and work the average again. If they disagree, find out why.' },
      {
        explain: {
          ask: 'In your own words: why do battery devices spend almost all their time asleep, and what decides how long the battery lasts?',
          look: ['average', 'awake', 'sleep', 'capacity'],
          model: 'Battery life is capacity divided by the average current. Awake current is thousands of times the sleep current, so the device wakes briefly, does its job, and sleeps. The time awake usually decides the average.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: battery life is arithmetic. Wake briefly, switch off what you do not use, and measure every state.' },
    ],
    recap: [
      'Average current = (awake current × awake time + sleep current × sleep time) ÷ cycle time.',
      'Battery life ≈ capacity ÷ average current, less 20–30% for self-discharge, cold and the end of the cell.',
      'Power-down sleep is under a microamp; a pin interrupt or the watchdog wakes it. Turn the ADC off first.',
      'Measure every state. A dev board’s regulator and LED can outweigh the chip.',
    ],
    words: [
      { term: 'mAh', means: 'milliamp-hours: how much charge a battery holds' },
      { term: 'average current', means: 'the current over a whole wake-and-sleep cycle, which sets battery life' },
      { term: 'sleep mode', means: 'a low-power state where parts of the chip are switched off' },
      { term: 'watchdog timer', means: 'an independent timer that can wake the chip, or reset it if the code hangs' },
      { term: 'self-discharge', means: 'the charge a battery loses on its own, even with nothing connected' },
    ],
    homework: {
      deed: 'Estimate the battery life of a sensor you design on paper',
      how: '1. Invent a sensor: what it measures and how often. 2. From the ATmega328P datasheet (or the figures in this lesson) list the awake current, awake time and sleep current. 3. Work out the average current and the battery life on two AA cells (about 2,000 mAh), then take off 25%. 4. Write which single change would help most, and why. Keep the page.',
      link: 'https://www.microchip.com/en-us/product/ATmega328P',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cpe302-9',
    title: 'On the Job: A Bug Report From the Field',
    minutes: 14,
    goals: [
      'Work a customer’s bug report from symptom to cause',
      'Read why a microcontroller reset, from its reset-cause register',
      'Write a clear report of what you found for your team',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Each lesson is a case like the ones paid engineers get. Here is the first, from support, on a Monday morning.',
        board: {
          title: 'CPE 302 · Lesson 9: A bug from the field',
          lines: [
            'The ticket: thermostats that restart themselves',
            'Reproduce it before you fix it',
            'Ask the chip why it reset',
            'The fix, and the note to the team',
          ],
        },
      },
      { say: 'The ticket says: “Several customers report the thermostat screen goes blank for a second, then comes back. Mostly when the heater turns on.”' },
      { say: 'First, gather facts: which units, which firmware version, how often, what was happening. The issue tracker holds the ticket; ask support for more.' },
      { say: 'Then reproduce it on your bench. A bug you cannot make happen is a bug you cannot prove you fixed. Here, switching the heater relay does it.' },
      {
        say: 'A blank screen and a restart sound like a reset. The chip can tell you which kind. On the ATmega328P, the MCUSR register keeps the reason.',
        board: {
          title: 'MCUSR: why did I reset?',
          lines: [
            'bit 0 PORF: power-on (the power was off)',
            'bit 1 EXTRF: the reset pin was pulled low',
            'bit 2 BORF: brown-out: the supply sagged too low',
            'bit 3 WDRF: the watchdog fired: the code hung',
            'Read it early in main, save it, then clear it',
          ],
        },
      },
      {
        check: {
          ask: 'The thermostat logs MCUSR = 0x04 after the blank screen. What happened?',
          replies: ['A power-on reset', 'A watchdog reset', 'A brown-out: the supply dipped below the limit', 'Someone pressed reset'],
          right: 2,
          why: '0x04 is 00000100: bit 2, BORF. The supply sagged below the brown-out level, and the chip held itself in reset until it recovered.',
        },
      },
      { say: 'Brown-out detection is a guard. Below a set voltage, often 2.7 V, the chip holds itself in reset instead of running garbage.' },
      { say: 'So the reset is not the bug. The real question is why the supply dips.' },
      {
        say: 'Back to the bench. A scope on the 5 V rail, triggered on the relay pin, shows the story in one capture.',
        board: {
          title: 'What the scope shows',
          lines: [
            'Relay coil switches on: the 5 V rail drops to 2.4 V',
            'It stays low for about 2 ms',
            'The coil shares the supply with the chip',
            'No bulk capacitor near the relay',
            'Cause: the supply cannot feed the coil’s inrush',
          ],
        },
      },
      { say: 'Lesson 5 said heavy loads go through a transistor. They also need their current fed: a big capacitor near the relay, or the coil on its own supply.' },
      {
        check: {
          ask: 'A teammate suggests turning off brown-out detection so the chip “stops resetting.” Why is that a bad fix?',
          replies: [
            'It costs more power',
            'The chip would run on a bad supply and could misbehave or corrupt its memory',
            'It is against the law',
            'It makes the code bigger',
          ],
          right: 1,
          why: 'Below its rated voltage the chip may execute wrong instructions or corrupt its memory. The reset is the symptom and the guard. Fix the supply, not the alarm.',
        },
      },
      {
        code: {
          title: 'Decode the reset cause',
          kind: 'js',
          prompt: 'Write `resetCauses(mcusr)` returning an array of names for each bit set in the low four bits, in bit order: bit 0 "power-on", bit 1 "external", bit 2 "brown-out", bit 3 "watchdog". Higher bits are ignored.',
          starter: `function resetCauses(mcusr) {
  return [];
}

console.log(resetCauses(0x04).join(','));`,
          tests: [
            { name: '0x04 logs brown-out', logs: ['brown-out'] },
            { name: '0x01 is power-on', run: 'resetCauses(0x01)', expect: ['power-on'] },
            { name: '0x08 is watchdog', run: 'resetCauses(0x08)', expect: ['watchdog'] },
            { name: '0x05 is two causes, in bit order', run: 'resetCauses(0x05)', expect: ['power-on', 'brown-out'] },
            { name: 'high bits are ignored', run: 'resetCauses(0xF2)', expect: ['external'] },
            { name: 'nothing set is an empty list', run: 'resetCauses(0)', expect: [] },
          ],
          hints: [
            'Keep the names in an array, index = bit number.',
            'Loop i from 0 to 3 and test (mcusr >> i) & 1, as in lesson 1.',
            'Push names[i] when the bit is 1.',
          ],
          solution: `function resetCauses(mcusr) {
  const names = ['power-on', 'external', 'brown-out', 'watchdog'];
  const out = [];
  for (let i = 0; i < 4; i++) {
    if ((mcusr >> i) & 1) out.push(names[i]);
  }
  return out;
}

console.log(resetCauses(0x04).join(','));`,
          after: 'Many products log this at every boot. Support can then read the reason off a returned unit in seconds.',
        },
      },
      { say: 'The fix goes in two places. Hardware: a capacitor at the relay and a note for the next board. Firmware: log the reset cause so the next one is quick.' },
      { say: 'Then verify. Switch the relay a thousand times with the fix and count resets. Zero in a thousand is evidence. “It seemed fine” is not.' },
      {
        say: 'Now tell the team. Write it in the ticket and send the link. Same shape as any good bug report.',
        board: {
          title: 'The ticket update',
          lines: [
            'Seen: resets when the heater relay switches on (v2.3.1)',
            'Cause: rail dips to 2.4 V; MCUSR shows brown-out',
            'Fix: 470 µF at the relay (rev C board); log reset cause',
            'Verified: 1,000 relay cycles, no resets; scope shot attached',
            'Until rev C: field units can’t be fixed by firmware alone',
          ],
        },
      },
      {
        solve: {
          title: 'Which bits are set?',
          prompt: 'A returned unit’s log shows MCUSR = 0x0C. Two bits are set. What is the sum of their bit numbers? (For example, bits 0 and 1 would give 1.)',
          answer: 5,
          hints: [
            '0x0C in binary is 00001100.',
            'Bits 2 and 3 are set: brown-out and watchdog. Add 2 + 3.',
          ],
          solution: '0x0C = 00001100, so bits 2 (brown-out) and 3 (watchdog) are set, and 2 + 3 = 5. Both happened since the last clear: the supply dipped, and at some point the code also hung long enough for the watchdog.',
          after: 'Two causes in one log is common. It is why you clear MCUSR after reading it.',
        },
      },
      {
        note: {
          prompt: 'Write the four lines of a ticket update for any bug you have fixed: what was seen, the cause, the fix, and how you verified it.',
          example: 'Seen: page froze on save. Cause: a loop never ended on an empty list. Fix: check for empty first. Verified: saved an empty list 20 times, no freeze.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: reproduce, ask the chip, fix the cause, prove it, and write it down so nobody has to find it twice.' },
    ],
    recap: [
      'Reproduce a field bug on the bench before you try to fix it.',
      'MCUSR tells why an ATmega328P reset: power-on, external, brown-out or watchdog. Read it, save it, clear it.',
      'A brown-out reset points at the supply. Fix the supply; never switch the guard off.',
      'A good ticket update says what was seen, the cause, the fix and how it was verified.',
    ],
    words: [
      { term: 'brown-out', means: 'the supply voltage sagging below what the chip needs, short of going off' },
      { term: 'brown-out detection', means: 'a guard that holds the chip in reset while its supply is too low' },
      { term: 'reset cause', means: 'the reason the chip last restarted, kept in a register such as MCUSR' },
      { term: 'inrush current', means: 'the large current a coil or capacitor draws in the moment it switches on' },
      { term: 'bulk capacitor', means: 'a large capacitor near a load that supplies its sudden current' },
      { term: 'issue tracker', means: 'the tool a team keeps bug reports and tasks in, such as Jira or GitHub Issues' },
    ],
    homework: {
      deed: 'Log the reset cause at boot in Wokwi and write a ticket update',
      how: '1. In wokwi.com, start an Uno sketch that reads MCUSR first thing in setup(), prints it in binary with Serial.println(MCUSR, BIN), then clears it with MCUSR = 0. 2. Run it and note the value. 3. Write a four-line ticket update (seen, cause, fix, verified) for the thermostat case in your own words. Keep both.',
      link: 'https://wokwi.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cpe302-10',
    title: 'On the Job: Reviewing Firmware Code',
    minutes: 13,
    goals: [
      'Review a firmware change against a team checklist',
      'Use fixed-width types and catch integer overflow',
      'Name the coding standards and tools embedded teams use',
    ],
    steps: [
      {
        say: 'Today’s case: a pull request. A new hire changed the fan controller, and your lead asks you to review it before it merges.',
        board: {
          title: 'CPE 302 · Lesson 10: Code review',
          lines: [
            'The case: a pull request on the fan controller',
            'A firmware review checklist',
            'Types, overflow and other quiet bugs',
            'The standards and tools of the trade',
          ],
        },
      },
      { say: 'A pull request is a proposed change on GitHub or GitLab. You read the diff, ask questions, and approve or ask for changes. Kindly and specifically.' },
      { say: 'Read the description first: what is it for, and how was it tested? A change with no word on testing gets that question before any other.' },
      {
        say: 'Firmware reviews have their own list. Desktop code can afford to be sloppy in ways a chip with 2 KB of RAM cannot.',
        board: {
          title: 'Firmware review checklist',
          lines: [
            'Types: fixed width (uint8_t, int16_t), and overflow',
            'Shared with an ISR: volatile, and read safely',
            'No delay() or long work in loops or ISRs',
            'No malloc; buffers sized and checked',
            'Magic numbers named; units in the names (tempC, ms)',
          ],
        },
      },
      {
        say: 'Here is the diff. Read it as a reviewer: what could go wrong on the day it ships?',
        board: {
          title: 'The pull request',
          code: `uint8_t fanSpeed = 0;      // 0..255
int     samples[10];
int     n;                 // samples taken

void addSample(int v) {
  samples[n++] = v;
}
void faster() {
  fanSpeed = fanSpeed + 10;
}`,
        },
      },
      {
        check: {
          ask: 'fanSpeed is a uint8_t at 250. faster() is called. What value does it hold?',
          replies: ['260', '255', '4', '0'],
          right: 2,
          why: 'A uint8_t holds 0 to 255. 250 + 10 = 260 wraps around: 260 − 256 = 4. The fan drops from nearly full to nearly off. Clamp it: if above 245, set 255.',
        },
      },
      {
        check: {
          ask: 'What happens on the eleventh call of addSample()?',
          replies: [
            'The compiler stops it',
            'It writes past the end of samples and corrupts whatever is next in RAM',
            'It wraps to samples[0] by itself',
            'Nothing, C arrays grow',
          ],
          right: 1,
          why: 'C does no bounds checking. samples[10] is past the end, so it overwrites the next variable, maybe n itself. Check n before writing, or wrap it with n = (n + 1) % 10.',
        },
      },
      { say: 'Note also that int is 16 bits on an AVR but 32 on most others. Fixed-width types like int16_t say exactly what you mean on every chip.' },
      { say: 'And why no malloc? With 2 KB, a heap that fragments can fail hours into a run. Firmware sizes its memory at build time, so it fails on your desk.' },
      {
        solve: {
          title: 'Where does it wrap?',
          prompt: 'A temperature in tenths of a degree is stored in an int16_t, which holds −32,768 to 32,767. What is the highest temperature in °C it can hold?',
          answer: 3276.7,
          tolerance: 0.05,
          unit: '°C',
          hints: [
            'The largest int16_t value is 32,767.',
            'Tenths of a degree: divide by 10.',
          ],
          solution: '32,767 tenths = 3,276.7 °C. Far more than any room needs. But in hundredths an int16_t tops out at 327.67 °C, too low for a kiln: sizes and units must be chosen together.',
          after: 'Write the unit in the variable’s name, like tempDeciC, and the reviewer can check the range at a glance.',
        },
      },
      {
        say: 'Teams write these rules down as a coding standard. Some are all but required: car makers expect MISRA C.',
        board: {
          title: 'Standards and tools',
          lines: [
            'MISRA C: rules for safer C, expected in automotive',
            'Barr Group Embedded C Coding Standard: free to read',
            'Compiler warnings on: -Wall -Wextra, and fix them all',
            'Static analysis: cppcheck (free), clang-tidy',
            'CI builds every pull request for the real target',
          ],
        },
      },
      { say: 'Tools catch many bugs before a person reads a line. A reviewer then spends their time on the design, which no tool judges.' },
      {
        lab: {
          title: 'Run the change on the bench',
          at: 1,
          intro: 'Back to the logic bench. A small fan is on a MOSFET board, running the code from the pull request. Let us watch the bug happen.',
          steps: [
            {
              do: 'Press “faster” until the speed reads 250',
              see: 'The fan spins nearly flat out. The display shows fanSpeed = 250.',
            },
            {
              do: 'Press “faster” once more',
              ask: 'What does the fan do?',
              replies: ['It nearly stops', 'It spins at full speed', 'It stays the same'],
              right: 0,
              why: 'fanSpeed wrapped to 4, so PWM is about 2% duty. The fan almost stops: on an overheating machine, the opposite of what “faster” should do.',
            },
            {
              do: 'Build with -Wall -Wextra -Wconversion; run cppcheck',
              see: '-Wconversion warns that fanSpeed + 10 may not fit a uint8_t. Nothing flags addSample: no tool can know how often it will be called. Tools help; review is still needed.',
            },
            {
              do: 'Apply the clamp and bounds check, run again',
              see: 'At 250, “faster” goes to 255 and stays there. The eleventh sample replaces the oldest. Both bugs are gone.',
            },
          ],
          record: 'In your own words: which bug did the tool find, which did it miss, and why does that matter?',
          after: 'Tools and people catch different things. Good teams use both on every change.',
        },
      },
      { say: 'Now write the review. Say what is good, point to the line, say the risk, and suggest a fix. Ask, do not command. Review the code, not the person.' },
      { say: 'For example: “Line 9: at 250, faster() wraps fanSpeed to 4 and the fan nearly stops. Could we clamp at 255? Happy to pair on it.”' },
      {
        explain: {
          ask: 'In your own words: why do firmware teams use fixed-width types like uint8_t and int16_t instead of plain int?',
          look: ['size', 'bits', 'range', 'overflow'],
          model: 'Plain int changes size between chips, 16 bits on an AVR and 32 on others. Fixed-width types say exactly how many bits a value has, so its range and where it overflows are clear on every chip and in every review.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: every review asks how it fails, not only whether it works. Overflow and bounds are where firmware quietly breaks.' },
    ],
    recap: [
      'A firmware review checks types, overflow, ISR safety, blocking code, buffers and named units.',
      'uint8_t wraps from 255 to 0; C never checks array bounds. Clamp values and check indexes.',
      'Fixed-width types (uint8_t, int16_t) say the range on every chip; plain int does not.',
      'MISRA C, the Barr Group standard, compiler warnings, cppcheck and CI catch much; people judge the rest.',
    ],
    words: [
      { term: 'pull request', means: 'a proposed change to shared code, reviewed before it is merged' },
      { term: 'fixed-width type', means: 'an integer type with a stated size, such as uint8_t (8 bits, unsigned)' },
      { term: 'integer overflow', means: 'a value going past the largest its type can hold and wrapping around' },
      { term: 'MISRA C', means: 'a widely used set of C rules for safety-related software, standard in cars' },
      { term: 'static analysis', means: 'checking code for bugs by reading it with a tool, without running it' },
      { term: 'clamp', means: 'limit a value to a range, such as 0 to 255' },
    ],
    homework: {
      deed: 'Review a small piece of firmware and write three review comments',
      how: '1. Open any small Arduino example you like (in the Arduino IDE, File → Examples), or the pull request from class. 2. Read it against the checklist: types, overflow, ISR safety, delays, buffers, names. 3. Write three review comments, each with the line, the risk, and a suggested fix, politely. Keep them in a document.',
      link: 'https://barrgroup.com/embedded-systems/books/embedded-c-coding-standard',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cpe302-11',
    title: 'On the Job: Safety, Watchdogs and Failing Safe',
    minutes: 14,
    goals: [
      'Design a device to fail safe when a sensor or the code breaks',
      'Set up a watchdog timer with a sensible timeout',
      'Name the safety standards for cars, medical devices and machines',
    ],
    steps: [
      {
        say: 'Today’s case is a heater controller for a small kiln. Your manager asks one question: what happens when something breaks?',
        board: {
          title: 'CPE 302 · Lesson 11: Failing safe',
          lines: [
            'The case: firmware that controls a heater',
            'Sensors break: detect it and fail safe',
            'Code hangs: the watchdog resets it',
            'The safety standards of the trade',
          ],
        },
      },
      { say: 'A heater that stays on can start a fire. So the design question is not “does it work?” but “when it fails, which way does it fail?”' },
      {
        say: 'Fail safe means the broken state is the harmless one. For a heater: off. The default, the reset state and every error path must all reach it.',
        board: {
          title: 'Failing safe, for a heater',
          lines: [
            'Heater pin low at reset; a pull-down on the MOSFET gate',
            'A sensor reading out of range → heater off, alarm on',
            'Code hangs → the watchdog resets → heater off',
            'A thermal fuse in the hardware, if all else fails',
            'Firmware is one layer of safety, never the only one',
          ],
        },
      },
      { say: 'Fail safe is not always off. A ventilator must keep breathing; a door lock may fail open for fire exits. The safe state is decided per product.' },
      { say: 'Teams list every failure in a table: what breaks, what happens, how it is caught. Formally that is an FMEA, failure modes and effects analysis.' },
      { say: 'Sensors fail in ways you can see. A thermistor divider with a broken wire reads 0 or 1023, the very ends. Real temperatures never sit there.' },
      {
        check: {
          ask: 'The kiln’s sensor reads 0 on the ADC. Its normal range is 150 to 900. What should the firmware do?',
          replies: [
            'Treat it as very cold and turn the heater to full',
            'Treat it as a sensor fault: heater off, raise an alarm',
            'Ignore it and use the last good reading forever',
            'Restart the chip',
          ],
          right: 1,
          why: 'A reading at the rail means a broken wire or a short, not a cold kiln. Believing it would run the heater flat out. Out of range means fault: go to the safe state.',
        },
      },
      {
        say: 'The watchdog guards against hung code. It counts down on its own clock. Your loop must reset it in time. If the loop hangs, it bites: the chip resets.',
        board: {
          title: 'The watchdog on AVR',
          code: `#include <avr/wdt.h>

void setup() {
  heaterOff();
  wdt_enable(WDTO_250MS);   // bite after 250 ms
}
void loop() {
  readSensor();
  control();
  wdt_reset();              // "still alive"
}`,
        },
      },
      { say: 'Choose the timeout from the slowest normal pass of the loop, with room to spare. The ATmega328P offers 16 ms, 32, 64, 125, 250, 500 ms, and 1 to 8 s.' },
      {
        solve: {
          title: 'Pick the watchdog timeout',
          prompt: 'The loop’s slowest normal pass, measured with a debug pin, is 140 ms. Rule: choose the smallest timeout at least 1.5 times that. Choices: 16, 32, 64, 125, 250, 500, 1000 ms. Which do you pick, in ms?',
          answer: 250,
          unit: 'ms',
          hints: [
            '1.5 × 140 = 210 ms.',
            'The smallest choice at or above 210 is …',
          ],
          solution: '1.5 × 140 = 210 ms. 125 is too short; 250 is the smallest choice above 210. A hung loop is then caught within a quarter of a second, and a slow normal pass never trips it.',
          after: 'Measured worst case, plus margin. Never guess a watchdog timeout.',
        },
      },
      {
        check: {
          ask: 'A teammate puts wdt_reset() inside the timer ISR, so the watchdog “never bites by accident.” What is wrong with that?',
          replies: [
            'Nothing, it is tidy',
            'The ISR keeps running even if the main loop hangs, so the hang is never caught',
            'ISRs cannot call functions',
            'It makes the timeout longer',
          ],
          right: 1,
          why: 'Timer interrupts carry on while main is stuck in a loop. Kicking the dog there proves only that the timer works. Kick it where it proves the real work ran.',
        },
      },
      {
        lab: {
          title: 'Break the sensor, hang the code',
          at: 1,
          intro: 'To the logic bench. The kit runs a heater model: a lamp stands in for the heater, with a sensor and a red alarm light.',
          steps: [
            {
              do: 'Run normally, set point 60 °C',
              see: 'The lamp turns on and off as the reading climbs and falls around 60 °C. The watchdog is kicked every loop.',
            },
            {
              do: 'Unplug the sensor wire',
              ask: 'The ADC now reads 0. With the fault check in the code, what happens?',
              replies: ['Heater lamp off, alarm on', 'Heater lamp full on', 'Nothing changes'],
              right: 0,
              why: 'The reading is outside 150–900, so the code calls it a fault and goes to the safe state. Without the check, 0 would look icy cold and the lamp would burn flat out.',
            },
            {
              do: 'Plug it back; press “hang” (an endless loop)',
              see: 'The loop freezes with the lamp on. About a quarter of a second later the chip resets, the pin falls low, and the lamp goes out. The watchdog bit.',
            },
            {
              do: 'Read the reset cause after the hang',
              see: 'The display shows MCUSR = 0x08: WDRF. Lesson 9’s register, telling you the watchdog caught a hang.',
            },
          ],
          record: 'In your own words: list each failure you saw and how the design reached the safe state.',
          after: 'That is what a safety review asks of every device: show me each way it fails, and where it ends up.',
        },
      },
      {
        say: 'Where lives are at stake, the work follows a standard, and auditors check it. Know their names; your employer will tell you which applies.',
        board: {
          title: 'Functional safety standards',
          lines: [
            'IEC 61508: the general standard for safety systems',
            'ISO 26262: road vehicles',
            'IEC 62304: medical device software',
            'In the U.S., the FDA reviews medical device software too',
            'They ask for requirements, tests and traceability',
          ],
        },
      },
      { say: 'Those standards ask you to show, in writing, that each requirement has code and a test. That record is called traceability.' },
      { say: 'Ethics, plainly. If you think a product is unsafe, say so in writing to your lead. Engineers are expected to speak up, and the record matters.' },
      {
        explain: {
          ask: 'In your own words: what does “fail safe” mean for a heater controller, and name two ways the firmware reaches it.',
          look: ['off', 'fault', 'watchdog', 'safe'],
          model: 'Fail safe means any failure leaves the device in its harmless state: for a heater, off. The firmware treats an out-of-range sensor reading as a fault and turns the heater off, and the watchdog resets a hung chip, which starts with the heater off.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: plan for broken parts. Every failure should end in the safe state, and firmware is only one of the guards.' },
    ],
    recap: [
      'Fail safe: every failure path ends in the harmless state. For a heater that is off.',
      'A reading at the ADC’s ends usually means a broken or shorted sensor. Treat it as a fault.',
      'Kick the watchdog in the main loop after the real work; set its timeout from the measured worst case plus margin.',
      'IEC 61508, ISO 26262 and IEC 62304 govern safety-related firmware. Raise safety worries in writing.',
    ],
    words: [
      { term: 'fail safe', means: 'designed so a failure leaves the device in its harmless state' },
      { term: 'watchdog reset', means: 'a restart forced by the watchdog when the code stops kicking it' },
      { term: 'kick the watchdog', means: 'reset its countdown to show the program is still running properly' },
      { term: 'functional safety', means: 'the discipline of making systems behave safely when parts fail' },
      { term: 'FMEA', means: 'failure modes and effects analysis: a table of what can fail, what follows, and how it is caught' },
      { term: 'traceability', means: 'being able to link each requirement to its code and its tests' },
    ],
    homework: {
      deed: 'Write a failure table for a device you own',
      how: '1. Pick a device at home with a sensor and something it drives: a kettle, a toaster, a fridge, a space heater. Do not open it. 2. Make a table: failure (sensor breaks, power dips, code hangs, button sticks), what could happen, how a good design keeps it safe. 3. Write five rows. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cpe302-12',
    title: 'On the Job: Shipping and Updating Firmware',
    minutes: 13,
    goals: [
      'Prepare a firmware release: a version, a build and release notes',
      'Explain bootloaders and safe over-the-air updates with rollback',
      'Name the basic security rules for connected devices',
    ],
    steps: [
      {
        say: 'Last case of the unit. The product is ready, and your manager says: “Ship 2.4.0 to the factory Friday, and plan how we update units in the field.”',
        board: {
          title: 'CPE 302 · Lesson 12: Shipping firmware',
          lines: [
            'A release: version, build, notes',
            'The bootloader and how code gets in',
            'Over-the-air updates that cannot brick a unit',
            'Security basics for connected devices',
          ],
        },
      },
      {
        say: 'A release has a version that means something. Most teams use semantic versioning: three numbers, each with a job.',
        board: {
          title: 'Semantic versioning: MAJOR.MINOR.PATCH',
          lines: [
            'PATCH: bug fixes only: 2.4.0 → 2.4.1',
            'MINOR: new features, old ones still work: 2.4.1 → 2.5.0',
            'MAJOR: breaks compatibility: 2.5.0 → 3.0.0',
            'Tag the commit in git: v2.4.0',
            'Put the version in the firmware, readable over serial',
          ],
        },
      },
      {
        check: {
          ask: 'You fix the brown-out logging bug and change nothing else. The current version is 2.4.0. What is the next version?',
          replies: ['2.4.1', '2.5.0', '3.0.0', '2.4.0 again'],
          right: 0,
          why: 'A bug fix with no new features and nothing broken is a patch. Reusing a version number for different code is the one thing never to do.',
        },
      },
      { say: 'The release build must be reproducible: from the tag, a clean machine makes the same file. CI builds it, and the file’s checksum goes in the notes.' },
      { say: 'Why a checksum? The factory compares the file it flashes with the one you released. One wrong byte, and the numbers will not match.' },
      { say: 'Release notes are for people: what changed, what was fixed, anything to watch. Manufacturing gets the file, the checksum and how to flash it.' },
      {
        say: 'How does new code get into a chip in the field? A bootloader: a small program in its own corner of flash that can write the rest.',
        board: {
          title: 'The bootloader',
          lines: [
            'Uno: Optiboot, 512 bytes, loads code over USB-serial',
            'At reset it waits briefly for a new program, then jumps',
            'Connected devices fetch the new image over the network',
            'That is an over-the-air (OTA) update',
            'Rule: a failed update must never leave a dead unit',
          ],
        },
      },
      {
        say: 'The safe way is two slots, A and B. Run from A, write the new image to B, check it, then boot B. If B fails its checks, go back to A.',
        board: {
          title: 'A/B updates with rollback',
          lines: [
            '1. Running from slot A; download into slot B',
            '2. Check B’s signature and checksum',
            '3. Mark B to try; reboot into B',
            '4. B confirms it works → B becomes the one to keep',
            '5. No confirmation (a crash, a watchdog) → back to A',
          ],
        },
      },
      {
        check: {
          ask: 'Power is cut halfway through writing slot B. What happens on the next boot?',
          replies: [
            'The unit is bricked',
            'It boots slot A, which was never touched, and can try again',
            'It boots the half-written B',
            'It erases both slots',
          ],
          right: 1,
          why: 'B was never marked good, and A was untouched. The bootloader boots A. That is the whole point of two slots: no moment exists with no working image.',
        },
      },
      {
        solve: {
          title: 'How big can each slot be?',
          prompt: 'A chip has 1,024 KB of flash. The bootloader takes 64 KB and settings take 32 KB. The rest is split into two equal slots, A and B. How big can each slot be, in KB?',
          answer: 464,
          unit: 'KB',
          hints: [
            'What is left: 1,024 − 64 − 32.',
            'That is 928 KB. Split it in two.',
          ],
          solution: '1,024 − 64 − 32 = 928 KB, and 928 ÷ 2 = 464 KB each. The application must fit in 464 KB, less than half the chip: the price of a safe update.',
          after: 'So the firmware size budget is set by the update design, on day one.',
        },
      },
      { say: 'Whatever the slot scheme, test the update itself as hard as the product: pull the power at every stage and see that the unit always comes back.' },
      { say: 'Signing matters. The image is signed with the company’s private key, and the bootloader checks it with the public key. Nobody else can load code.' },
      { say: 'Keep the private key off laptops: in a build server’s key store or a hardware security module. A leaked signing key lets anyone ship “your” firmware.' },
      {
        say: 'Security is now law in many places. The basics are short and they are expected.',
        board: {
          title: 'Security basics for connected devices',
          lines: [
            'No shared default passwords: banned in the UK since 2024',
            'Signed updates, and a way to deliver them for years',
            'A way to report vulnerabilities, and a support period',
            'U.S.: the FCC’s voluntary Cyber Trust Mark label',
            'EU: the Cyber Resilience Act, in full force from 2027',
          ],
        },
      },
      {
        lab: {
          title: 'An update that fails, safely',
          at: 0,
          intro: 'Come to the demonstration table. Two boards with A/B bootloaders. We will update one cleanly and sabotage the other.',
          steps: [
            {
              do: 'Send 2.4.1 to the first board',
              see: 'It downloads into slot B, checks the signature, reboots into B and reports v2.4.1 over serial. It confirms, and B is now its image.',
            },
            {
              do: 'Pull the power mid-download on the second',
              see: 'It powers up on v2.4.0 from slot A as if nothing happened. The half-written B is ignored and can be tried again.',
            },
            {
              do: 'Send an image signed with the wrong key',
              ask: 'What should the bootloader do?',
              replies: ['Refuse it and stay on the current version', 'Install it with a warning', 'Erase slot A'],
              right: 0,
              why: 'A bad signature means the image is not the company’s, or it was damaged. The bootloader refuses it, logs the reason and stays on A.',
            },
          ],
          record: 'In your own words: what makes an over-the-air update unable to brick a unit?',
          after: 'Two slots, a signature check and a confirmation. Phone and car updates are built on the same idea.',
        },
      },
      {
        note: {
          prompt: 'Draft release notes for a made-up version 2.4.1 of the thermostat: one fix, one note for support, the checksum line.',
          example: 'v2.4.1 — Fixed: the reset cause is logged at boot. Support: returned units now show why they reset in the service menu. SHA-256: (from CI).',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: ship versions that mean something, update in two slots, sign everything, and leave no unit dead.' },
    ],
    recap: [
      'Semantic versioning: MAJOR.MINOR.PATCH. Tag the commit, put the version in the firmware, never reuse a number.',
      'A release is a reproducible CI build, its checksum and release notes for people.',
      'A/B slots, a signature check and a confirm-or-roll-back boot make OTA updates safe from power cuts.',
      'Connected devices need unique passwords, signed updates, a support period and a way to report vulnerabilities.',
    ],
    words: [
      { term: 'semantic versioning', means: 'MAJOR.MINOR.PATCH version numbers, each changed for a stated kind of change' },
      { term: 'bootloader', means: 'a small program in flash that starts first and can load new firmware' },
      { term: 'OTA update', means: 'over-the-air: new firmware delivered and installed over a network' },
      { term: 'rollback', means: 'going back to the last working version when a new one fails' },
      { term: 'code signing', means: 'a cryptographic signature that proves an image came from its maker unchanged' },
      { term: 'brick', means: 'to leave a device unable to start, as useful as a brick' },
    ],
    homework: {
      deed: 'Write a release plan and notes for a small firmware change',
      how: '1. Take your crossing or LED project from earlier homework. 2. Make a small change and give it the right semantic version. 3. Write release notes: what changed, what was fixed, how to load it. 4. Add five lines on how you would update it safely in the field if it had Wi-Fi. If you use git, tag the commit. Keep the document.',
      link: 'https://semver.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cpe302-13',
    title: 'Your Project: Plan a Temperature Logger',
    minutes: 13,
    goals: [
      'Turn a project idea into must-have and nice-to-have requirements',
      'Make a pin map, a state diagram and a memory budget',
      'Write a one-page plan with a test plan and risks',
    ],
    steps: [
      {
        say: 'The last unit is yours. Over four lessons you build one real embedded device, test it, and show it. Today we plan it.',
        board: {
          title: 'CPE 302 · Lesson 13: Plan the project',
          lines: [
            'The project: a temperature logger with an alarm',
            'Requirements: must and nice',
            'Pin map, states and a memory budget',
            'The plan page, with tests and risks',
          ],
        },
      },
      { say: 'The device reads a temperature sensor, logs a reading every few seconds, shows a status light, and sounds an alarm above a limit you set.' },
      { say: 'You build it in Wokwi, which is free and simulates the Uno, LEDs, a button and a buzzer. If you own an Uno kit, build it in real life on USB power.' },
      { say: 'Wokwi has no TMP36, so a knob on A0 stands in for it: turn it to set the voltage the sensor would give. On real hardware, use a real TMP36.' },
      { say: 'Safety, once: USB or battery power only, five volts and less. No mains, no heaters. To test the alarm, warm the sensor in your hand.' },
      { say: 'Why this project? It uses every part of the class: an analog input, a button, PWM, timing, a state machine and a serial log. And it is useful.' },
      {
        say: 'Start with requirements, written so each can be tested. A requirement you cannot test is a wish.',
        board: {
          title: 'Requirements',
          lines: [
            'MUST: read the TMP36 every 10 s, to within 2 °C',
            'MUST: print time and temperature over serial each read',
            'MUST: buzz and flash red above the limit; button silences',
            'MUST: no delay(); the button always answers within 50 ms',
            'NICE: keep the last readings in EEPROM across power-off',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a testable requirement?',
          replies: [
            'The logger should be reliable',
            'The alarm sounds within 2 s of the reading passing 30 °C',
            'The code should be clean',
            'Users will like it',
          ],
          right: 1,
          why: 'It names an event, a time and a number. You can warm the sensor, start a stopwatch and see. The others are good wishes with no test.',
        },
      },
      {
        say: 'Next the pin map. Choose pins from what each job needs: the sensor on an analog pin, the buzzer and red LED on PWM pins.',
        board: {
          title: 'Pin map',
          lines: [
            'A0: TMP36 output (analog in); a knob in Wokwi',
            'D2: button to ground, INPUT_PULLUP (interrupt-capable)',
            'D9: buzzer (PWM, via a transistor on real hardware)',
            'D10: red LED + 330 Ω · D11: green LED + 330 Ω',
            'USB: power and the serial log',
          ],
        },
      },
      {
        say: 'Then the states, from lesson 6. Draw them before you code.',
        board: {
          title: 'States',
          lines: [
            'NORMAL: green on; reading ≤ limit',
            'ALARM: red flashes, buzzer sounds; reading > limit',
            'SILENCED: red steady, quiet; button pressed in ALARM',
            'Back to NORMAL when reading ≤ limit − 1 °C (hysteresis)',
            'FAULT: reading out of range → red fast, log it',
          ],
        },
      },
      { say: 'That last-but-one line is hysteresis. Without the 1 °C gap, a reading hovering at the limit would flip the alarm on and off every read.' },
      {
        check: {
          ask: 'The limit is 30 °C, with no hysteresis. The reading wobbles between 29.9 and 30.1. What happens?',
          replies: [
            'The alarm stays steady',
            'The alarm chatters on and off with every reading',
            'The alarm never sounds',
            'The chip resets',
          ],
          right: 1,
          why: 'Every reading crosses the line, so the state flips each time. A gap between the on and off points stops the chatter. Thermostats all use it.',
        },
      },
      {
        solve: {
          title: 'How long can EEPROM hold?',
          prompt: 'The nice-to-have saves readings in the 1,024-byte EEPROM, 2 bytes each, one every 10 seconds. How many minutes of readings fit before it is full? One decimal place.',
          answer: 85.3,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            '1,024 ÷ 2 = 512 readings.',
            '512 × 10 s = 5,120 s. Divide by 60.',
          ],
          solution: '1,024 ÷ 2 = 512 readings × 10 s = 5,120 s = 85.3 minutes. To keep a day you would save less often (every 3 minutes fits about 25 hours) or keep only the highs.',
          after: 'EEPROM also wears out after about 100,000 writes a cell. A ring buffer spreads the wear. Put that in your risks.',
        },
      },
      { say: 'Last, the plan page: the requirements, pin map, state diagram, a test for each must, and risks. One side of paper or a short document.' },
      { say: 'Keep the scope small. A finished logger with three good features beats a half-built weather station. Nice-to-haves wait until the musts pass.' },
      {
        lab: {
          title: 'Sketch the wiring and check it',
          at: 1,
          intro: 'Come to the logic bench. Before any code, we lay the parts out from your pin map and check each against lessons 2 and 5.',
          steps: [
            {
              do: 'Place the TMP36 on A0',
              see: 'Flat face toward you: 5 V on the left pin, output in the middle to A0, ground on the right. Backwards, it gets hot. Check the datasheet’s picture.',
            },
            {
              do: 'Check the button',
              ask: 'The button goes from D2 to ground. What must the code do for it to read properly?',
              replies: ['Turn on the internal pull-up', 'Set D2 as an output', 'Use analogRead'],
              right: 0,
              why: 'With INPUT_PULLUP the pin reads 1 released and 0 pressed. Without it the pin floats, as you saw in lesson 2.',
            },
            {
              do: 'Check the LEDs',
              see: 'Each LED has its 330 Ω resistor, long leg toward the pin. About 9 mA each, inside the pin’s design figure.',
            },
            {
              do: 'Count the pins left',
              see: 'Five pins used of twenty. Room left for a display on I2C (A4, A5) if you want one later.',
            },
          ],
          record: 'In your own words: which check on the wiring would you never skip, and why?',
          after: 'Ten minutes checking a pin map saves an evening hunting a wiring bug.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s three most important MUST requirements, each with how you will test it.',
          example: 'Alarm within 2 s of passing 30 °C: warm the sensor, time it. Button silences: press during alarm. No blocking: an LED blinks steadily all the time.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is your plan page, in real life. Next lesson you build it, one piece at a time.' },
    ],
    recap: [
      'Write requirements that can be tested: an event, a number and a time. Split them into must and nice.',
      'Make a pin map from what each part needs, and draw the states before coding.',
      'Hysteresis stops an alarm chattering at its limit.',
      'Budget memory up front: 1 KB of EEPROM holds 512 two-byte readings, and cells wear out.',
    ],
    words: [
      { term: 'requirement', means: 'a statement of what the device must do, written so it can be tested' },
      { term: 'pin map', means: 'a table of which pin connects to which part, and how it is used' },
      { term: 'hysteresis', means: 'a gap between the on and off points so a value near the line does not flip back and forth' },
      { term: 'EEPROM', means: 'memory that keeps data with the power off and can be rewritten byte by byte, a limited number of times' },
      { term: 'ring buffer', means: 'a fixed-size store that wraps around and overwrites the oldest entry' },
      { term: 'test plan', means: 'a list of how each requirement will be checked, and what counts as a pass' },
    ],
    homework: {
      deed: 'Write the plan page for your temperature logger',
      how: '1. Write your MUST and NICE requirements, each testable. 2. Make the pin map. 3. Draw the state diagram with every arrow labelled. 4. Write a test for each MUST and three risks. 5. Set up an empty Wokwi Uno project with the parts placed but no code yet. Save the page as plan.md (or a document) with the project link.',
      link: 'https://wokwi.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cpe302-14',
    title: 'Your Project: Build It One Piece at a Time',
    minutes: 14,
    goals: [
      'Bring up a device in small steps, each proven before the next',
      'Convert the sensor reading to degrees with whole-number math',
      'Join the pieces into the state machine without blocking',
    ],
    steps: [
      {
        say: 'Today you build. The rule of bring-up: add one piece, prove it works, save it, then add the next. Never write it all and hope.',
        board: {
          title: 'CPE 302 · Lesson 14: Build it',
          lines: [
            'Bring-up: one piece, proven, saved',
            'Blink → serial → sensor → button → alarm',
            'Whole-number math for the temperature',
            'The pieces joined in the state machine',
          ],
        },
      },
      {
        say: 'This is the order. Each step uses the one before to prove itself: once serial works, it reports on everything after it.',
        board: {
          title: 'Bring-up order',
          lines: [
            '1. Blink the green LED: board, tools and upload work',
            '2. Print "hello" over serial at 115200',
            '3. Print the raw ADC reading; warm the sensor: it rises',
            '4. Print degrees; compare with a real thermometer',
            '5. Button edges counted; 6. alarm by state machine',
          ],
        },
      },
      { say: 'Save after each step that works. With git, a commit each: “sensor prints degrees.” If step 5 breaks everything, you go back to step 4 in a second.' },
      { say: 'If a step fails, do not move on. Go back to the last thing that worked and change one thing at a time, as in lesson 7.' },
      {
        say: 'Now the conversion. No floats needed: work in tenths of a degree. From lesson 2: millivolts = reading × 5000 ÷ 1024, and tenths = mV − 500.',
        board: {
          title: 'Reading → tenths of a degree',
          code: `int16_t readTenths(void) {
  uint16_t r = analogRead(A0);
  // 32-bit math: 1023 × 5000 overflows 16 bits
  int32_t mv = (int32_t)r * 5000 / 1024;
  return (int16_t)(mv - 500);   // TMP36
}
// 154 → 751 mV → 251 tenths = 25.1 °C`,
        },
      },
      {
        check: {
          ask: 'Why cast to int32_t before multiplying the reading by 5000?',
          replies: [
            'To make it slower',
            'Because 1023 × 5000 is over 5 million, far too big for 16 bits, and would overflow',
            'Because analogRead returns a float',
            'To save RAM',
          ],
          right: 1,
          why: 'On an AVR, int is 16 bits: at most 32,767. 1023 × 5000 = 5,115,000. Done in 16 bits it overflows to nonsense. Lesson 10’s overflow, in your own code.',
        },
      },
      {
        solve: {
          title: 'Check the conversion by hand',
          prompt: 'The ADC reads 205. Using mV = reading × 5000 ÷ 1024 (whole-number division, round down) and tenths = mV − 500, what does readTenths() return?',
          answer: 500,
          unit: 'tenths of a °C',
          hints: [
            '205 × 5000 = 1,025,000. Divide by 1,024 and drop the fraction.',
            'That is 1,000 mV. Subtract 500.',
          ],
          solution: '205 × 5000 = 1,025,000; ÷ 1024 = 1,000.97, which whole-number division rounds down to 1,000 mV. 1,000 − 500 = 500 tenths = 50.0 °C.',
          after: 'Checking one value by hand is how you know the code is right, not just that it runs.',
        },
      },
      { say: 'Check step 4 against something real: a room thermometer, or in Wokwi, the knob at 0.75 V should print about 25 °C. One ADC count is half a degree.' },
      { say: 'The sensor jitters by a count or two. Average eight readings: add them and divide by eight. Read them quickly, back to back; that is not blocking.' },
      { say: 'Then the button, with your debouncer from lesson 2. Print each press. Then the state machine, with every timer done by millis() as in lesson 6.' },
      { say: 'The buzzer: tone(9, 2000) starts a 2 kHz note with a timer, and noTone(9) stops it. On real hardware a small transistor drives it, as in lesson 5.' },
      {
        say: 'The loop that joins it all is short. Each job checks whether it is its turn, and the switch decides the outputs.',
        board: {
          title: 'The main loop',
          code: `void loop() {
  uint32_t now = millis();
  if (now - lastRead >= 10000) {
    lastRead = now;
    tenths = readAverage();
    logReading(now, tenths);
  }
  bool pressed = buttonPressed(now);
  updateState(tenths, pressed, now);
  drive(now);  // LEDs and buzzer
}`,
        },
      },
      {
        check: {
          ask: 'Your alarm works, but the button only answers every 10 seconds. What is the likely cause?',
          replies: [
            'The button is checked only inside the 10-second reading block',
            'The pull-up is off',
            'millis() wrapped',
            'The LED resistor is too big',
          ],
          right: 0,
          why: 'Anything inside the “is it time to read?” block runs once per 10 s. The button must be read on every pass of the loop, outside that block.',
        },
      },
      {
        lab: {
          title: 'Bring it up on the bench',
          at: 1,
          intro: 'To the logic bench. Your parts are wired as planned. We bring the logger up step by step and prove each one.',
          steps: [
            {
              do: 'Upload the blink step',
              see: 'The green LED blinks once a second. Board, cable and tools are proven. Saved.',
            },
            {
              do: 'Upload the serial and sensor step',
              ask: 'Serial prints a raw reading of 153 in a room at about 25 °C. Is that right?',
              replies: ['Yes: about 0.75 V, 25 °C', 'No: it should be about 25', 'No: it should be 1023'],
              right: 0,
              why: '153 × 5000 ÷ 1024 ≈ 747 mV, so (747 − 500) ÷ 10 ≈ 24.7 °C. Room temperature. Saved.',
            },
            {
              do: 'Hold the sensor in your fingers',
              see: 'Over half a minute the reading climbs to about 31 °C. Above the 30 °C limit the red LED starts to flash and the buzzer sounds.',
            },
            {
              do: 'Press the button during the alarm',
              see: 'The buzzer stops at once, the red LED goes steady: SILENCED. Let go of the sensor and, below 29 °C, green comes back.',
            },
          ],
          record: 'Write which bring-up step took longest and what was wrong, if anything.',
          after: 'Each piece proven, then joined. That is how every new board in industry is brought up.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why bring a device up one piece at a time instead of writing everything and then testing?',
          look: ['step', 'prove', 'save', 'bug'],
          model: 'When only one new piece is added at a time, a new bug can only be in that piece, so it is quick to find. Each working step is saved, so you can always go back to something that worked.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a short build log as you go: the step, done or not, and any bug. Next lesson’s testing and your interview story both come from it.' },
      { say: 'Homework: build it, step by step, and save each step. Next lesson, you try to break it.' },
    ],
    recap: [
      'Bring-up order: blink, serial, raw sensor, degrees, button, then the state machine. Prove and save each.',
      'Work in tenths of a degree with 32-bit intermediate math; 1023 × 5000 overflows 16 bits.',
      'Average several readings to steady the value; read the button on every pass, outside timed blocks.',
      'Check one conversion by hand to know the code is right, not just running.',
    ],
    words: [
      { term: 'bring-up', means: 'getting a new board or device working one part at a time' },
      { term: 'commit', means: 'a saved snapshot of the code in git, with a message saying what changed' },
      { term: 'integer math', means: 'calculating in whole numbers, often in scaled units like tenths, to avoid slow floats' },
      { term: 'cast', means: 'telling C to treat a value as another type, such as (int32_t)' },
      { term: 'averaging', means: 'adding several readings and dividing, to smooth out noise' },
    ],
    homework: {
      deed: 'Build the logger in Wokwi, saving each working step',
      how: '1. In your Wokwi project (a knob on A0 in place of the TMP36) or on your Uno on USB power, follow the bring-up order: blink, serial, raw reading, degrees, button, alarm. 2. After each step works, save a copy or make a git commit with a clear message. 3. Check one reading by hand. 4. Keep a short log of each step: done, and any bug you hit.',
      link: 'https://docs.wokwi.com/parts/wokwi-potentiometer',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cpe302-15',
    title: 'Your Project: Test It, Break It, Improve It',
    minutes: 14,
    goals: [
      'Test every requirement against its pass mark and record the results',
      'Try the edge cases: a broken sensor, a held button, the timer wrap',
      'Measure memory and timing, and make one change that improves them',
    ],
    steps: [
      {
        say: 'It works. Now you try to break it, the way a customer will by accident. Then you fix what breaks and measure what you improved.',
        board: {
          title: 'CPE 302 · Lesson 15: Test and improve',
          lines: [
            'Run the test plan: pass or fail, written down',
            'Edge cases: what nobody does on purpose',
            'Measure memory and timing',
            'One improvement, measured before and after',
          ],
        },
      },
      {
        say: 'Start with your plan from lesson 13. Each MUST gets a test, a pass mark, and a result. Record what you saw, not what you hoped.',
        board: {
          title: 'Test results',
          lines: [
            'T1 reads every 10 s: log times 10.00 s apart: PASS',
            'T2 within 2 °C of a thermometer: 0.8 °C off: PASS',
            'T3 alarm within 2 s of 30 °C: 1.1 s: PASS',
            'T4 button answers within 50 ms: 30 ms: PASS',
            'T5 sensor unplugged → FAULT: shows 49.9 °C: FAIL',
          ],
        },
      },
      { say: 'T5 failed, and that is good news. A failed test on your desk is cheap. In Wokwi, delete the knob’s wire to A0; on hardware, pull the sensor’s.' },
      { say: 'Write the failure down before you fix it: what you did, what you expected, what you saw. Then fix it, and run the test again.' },
      {
        check: {
          ask: 'With the sensor pulled out, the pin floats and reads mid-range values. Why didn’t your fault check catch it?',
          replies: [
            'The check only catches readings at 0 or 1023, and a floating pin reads in between',
            'The ADC is broken',
            'The button was pressed',
            'millis() wrapped',
          ],
          right: 0,
          why: 'A floating input reads noise, often mid-scale, so a range check misses it. A weak pull-down resistor on A0 makes a missing sensor read near 0, which the check does catch.',
        },
      },
      { say: 'The fix: a 1 MΩ resistor from A0 to ground. It barely loads the sensor, but with the sensor gone it pulls the pin to 0, and FAULT is reached.' },
      { say: 'Then run every other test again too. A fix that breaks something else is called a regression, and only a full re-run catches it.' },
      {
        say: 'More edge cases, the ones testers love. Try each and note the result.',
        board: {
          title: 'Edge cases to try',
          lines: [
            'Hold the button down for a minute',
            'Press it 20 times fast',
            'Power off in the middle of a write to EEPROM',
            'The millis() wrap: start it near the top in a test',
            'A reading exactly at the limit, and one below the gap',
          ],
        },
      },
      { say: 'You cannot wait 49.7 days for the wrap. Test the step function on its own, as in lesson 6, with times just before and after 4,294,967,295.' },
      { say: 'Edge cases are where real products fail. Customers hold buttons, unplug things and leave devices on for months. Your tests should too.' },
      {
        say: 'Now measure. The Arduino compiler tells you the memory used: flash for the program, and global variables in RAM. Read it every build.',
        board: {
          title: 'The build report',
          lines: [
            'Sketch uses 6,420 bytes (19%) of program storage',
            'Global variables use 1,536 bytes (75%) of dynamic memory',
            'Leaving 512 bytes for local variables: the stack',
            'Too little stack → the odd crashes of lesson 7',
            'Fix: F("…") for strings, smaller buffers',
          ],
        },
      },
      {
        solve: {
          title: 'RAM back from the strings',
          prompt: 'The globals use 1,536 of 2,048 bytes. Moving 18 log messages of 24 bytes each into flash with F() frees their RAM. What percent of RAM do globals use after? Whole number.',
          answer: 54,
          tolerance: 0.5,
          unit: '%',
          hints: [
            '18 × 24 = 432 bytes freed.',
            '1,536 − 432 = 1,104 bytes. Divide by 2,048 and multiply by 100.',
          ],
          solution: '18 × 24 = 432 bytes. 1,536 − 432 = 1,104 bytes, and 1,104 ÷ 2,048 = 53.9%, about 54%. The stack now has 944 bytes, nearly twice as much room.',
          after: 'Measured before and after, with a number. That is what “improved” means.',
        },
      },
      {
        check: {
          ask: 'Your loop’s debug pin shows most passes take 0.1 ms, but one in every 10 s takes 9 ms. What is a good next step?',
          replies: [
            'Ignore it, the average is fine',
            'Find what runs in that slow pass — likely the serial log — and shorten or spread it',
            'Add delay(9) to every pass so they match',
            'Turn off the watchdog',
          ],
          right: 1,
          why: 'One slow pass sets the worst-case button response and the watchdog timeout. The log print is the usual culprit; send less, or send it a piece per pass.',
        },
      },
      {
        lab: {
          title: 'Break it on purpose',
          at: 0,
          intro: 'Come to the demonstration table. Your logger is here, with the logic analyzer on its debug pin. We run the edge cases and record each.',
          steps: [
            {
              do: 'Pull the sensor wire, before and after the pull-down',
              see: 'Before: the reading wanders around 40–60 °C, no fault. After the 1 MΩ to ground: the reading falls to 0 and the red LED flashes fast: FAULT, logged.',
            },
            {
              do: 'Hold the button for a minute',
              ask: 'Your debouncer counts edges. How many presses should it register?',
              replies: ['One', 'About 60', 'About 12,000'],
              right: 0,
              why: 'One move from released to pressed is one edge, however long it is held. If it counted more, it would be counting the level, the lesson 2 bug.',
            },
            {
              do: 'Capture the slow pass on the analyzer',
              see: 'Every 10 s one pulse is 9 ms wide: the serial log line. Print the shorter message and it drops to 3 ms.',
            },
          ],
          record: 'List every edge case you tried, what happened, and what you changed.',
          after: 'Testing is trying hard to prove yourself wrong. What survives, you can stand behind.',
        },
      },
      {
        note: {
          prompt: 'Write your results table: each test, its pass mark, what you measured, pass or fail, and the fix for any failure.',
          example: 'T5 sensor unplugged: should show FAULT. Before: 49.9 °C, FAIL. Fix: 1 MΩ pull-down on A0. After: FAULT within 10 s, PASS.',
        },
      },
      { pause: PAUSE },
      { say: 'An improvement only counts with two numbers: before and after, measured the same way. Without them it is a feeling.' },
      { say: 'Homework: run your tests in real life and improve one thing, with a number before and after. Next lesson, you finish it and show it.' },
    ],
    recap: [
      'Run every test in the plan and write down what you measured: a failure found on your desk is the cheap kind.',
      'A floating input reads mid-range noise. A weak pull-down makes a missing sensor read 0, which a range check catches.',
      'Read the build report: RAM left for the stack matters. F() moves strings to flash.',
      'Improve one thing at a time and measure it before and after.',
    ],
    words: [
      { term: 'edge case', means: 'an unusual input or situation at the limits of what a device expects' },
      { term: 'pass mark', means: 'the measured result that counts as passing a test' },
      { term: 'pull-down resistor', means: 'a resistor tying a pin to ground so it reads 0 when nothing drives it' },
      { term: 'regression', means: 'something that worked before and broke after a change' },
      { term: 'worst case', means: 'the slowest or largest a value gets, which a design must allow for' },
    ],
    homework: {
      deed: 'Test your logger, fix one failure and record before and after',
      how: '1. Run each test from your plan and fill in a results table: test, pass mark, measured, pass or fail. 2. Try at least three edge cases from class. 3. Fix one failure or improve one number (RAM, slowest loop pass, response time). 4. Re-run every test after the fix, to catch a regression. Save the table and the new version.',
      link: 'https://docs.arduino.cc/learn/programming/memory-guide/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cpe302-16',
    title: 'Your Project: Finish It and Show It',
    minutes: 13,
    goals: [
      'Write a README that lets someone else build and run your device',
      'Describe the project on a résumé and in an interview, with numbers',
      'Choose what to learn next in embedded systems',
    ],
    steps: [
      {
        say: 'Last lesson. A project nobody can see or rebuild is a project only you know about. Today you finish yours and show it.',
        board: {
          title: 'CPE 302 · Lesson 16: Finish and show',
          lines: [
            'The README: build, run, test',
            'A short demo video',
            'Your résumé line and your interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Put the code, the wiring and the documents in one place: a GitHub repository, with the Wokwi link. The README is its front door.',
        board: {
          title: 'The README',
          lines: [
            'What it does, in two sentences, and a photo or screenshot',
            'Parts list and pin map; the wiring diagram',
            'How to build and upload it; how to run it in Wokwi',
            'Requirements and test results, with your numbers',
            'Known limits and what you would do next',
          ],
        },
      },
      { say: 'Known limits are a strength, not a confession. “EEPROM holds 85 minutes of readings” shows you know your device better than anyone.' },
      {
        check: {
          ask: 'Which README line helps a stranger most?',
          replies: [
            '“It works great.”',
            '“Open the Wokwi link, press Start and turn the knob past 30 °C to hear the alarm.”',
            '“Code is in the folder.”',
            '“Thanks for looking.”',
          ],
          right: 1,
          why: 'It tells a stranger exactly how to see it work in under a minute. The others give them nothing to do.',
        },
      },
      { say: 'Then a demo video, under a minute. Show it normal, raise the temperature to trigger the alarm, silence it, then show the fault. Talk plainly.' },
      { say: 'Put the video link at the top of the README. Most people who look will watch thirty seconds and read three lines. Make those count.' },
      {
        say: 'Now the résumé. One line, starting with a verb, with what you built, the tools and a number.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Weak: Made an Arduino temperature project.',
            'Strong: Built a temperature logger with alarm on an',
            '  ATmega328P in C: non-blocking state machine, debounced',
            '  input, fault detection; cut RAM use from 75% to 54%.',
            'Link the repository next to it',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a bug you found.” Which answer is strongest?',
          replies: [
            '“I didn’t really have bugs.”',
            '“There were some bugs and I fixed them.”',
            '“My fault check missed an unplugged sensor; I found why, added a pull-down and retested.”',
            '“The simulator was buggy.”',
          ],
          right: 2,
          why: 'It has the situation, what you did and the result, with real detail. Interviewers ask about bugs to hear how you think. That is the STAR shape: situation, task, action, result.',
        },
      },
      { say: 'Practice that story aloud. Situation, task, action, result, in under two minutes. Your lesson 15 table already holds the facts.' },
      { say: 'Be honest about what you used. Say it was built in a simulator if it was. Interviewers respect a simulator project explained well.' },
      {
        solve: {
          title: 'The number for your résumé',
          prompt: 'Your logger’s worst loop pass was 9 ms before your fix and 3 ms after. By what percent did you cut the worst-case pass? Whole number.',
          answer: 67,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The cut is 9 − 3 = 6 ms.',
            '6 ÷ 9 × 100 = ?',
          ],
          solution: '(9 − 3) ÷ 9 = 6 ÷ 9 = 0.667, about 67%. “Cut the worst-case loop time by two-thirds, from 9 ms to 3 ms” is a line an interviewer can ask about.',
          after: 'Say the before and after numbers too. A percent alone can hide how small a thing was.',
        },
      },
      {
        say: 'What next? Embedded work is wide. Pick one direction and go one step deeper.',
        board: {
          title: 'What to learn next',
          lines: [
            'ESP32: Wi-Fi and Bluetooth, and real OTA updates',
            'STM32 (ARM Cortex-M): widely used in industry',
            'An RTOS: FreeRTOS or Zephyr, tasks instead of one loop',
            'Rust on microcontrollers: the Embassy and embedded-hal crates',
            'Read the Embedded Artistry and Interrupt (Memfault) blogs',
          ],
        },
      },
      { say: 'Embedded engineers work in cars, medical devices, appliances, toys, satellites and factories. Job ads ask for C, a microcontroller family, and buses.' },
      { say: 'You can now say all three, and show a project that proves it. That is what a first embedded job interview looks for.' },
      {
        lab: {
          title: 'Show it at the bench',
          at: 1,
          intro: 'Bring your logger to the logic bench. Demonstrate it to me as you would to an interviewer, in two minutes.',
          steps: [
            {
              do: 'Show normal running',
              see: 'Green LED steady, a reading logged every 10 s on serial. You name the chip, the language and the state machine in one sentence.',
            },
            {
              do: 'Trigger and silence the alarm',
              see: 'You warm the sensor, the alarm sounds in about a second, and the button silences it. You mention the hysteresis that stops it chattering.',
            },
            {
              do: 'Pull the sensor wire',
              ask: 'I ask: “Why does it show FAULT and not a temperature?” Which answer do you give?',
              replies: ['A pull-down sends the pin to 0, and the range check calls that a fault', 'The code guesses', 'The buzzer detects it'],
              right: 0,
              why: 'That is the real reason, in one line, and it shows you tested a failure on purpose. Interviewers remember a candidate who did.',
            },
          ],
          record: 'Write the two-minute demo script you would use in an interview.',
          after: 'Clear, honest and measured. You built a real embedded device. Keep it, and build the next one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe your project in three sentences as you would in an interview, with one number.',
          look: ['built', 'state machine', 'tested', 'number'],
          model: 'I built a temperature logger with an alarm on an ATmega328P in C. It runs a non-blocking state machine with a debounced button and detects a broken sensor. Testing found a fault the range check missed, and I cut RAM use from 75% to 54%.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Embedded Systems. You can make a chip read the world, keep time, talk to other chips, fail safely and ship. Well done.' },
    ],
    recap: [
      'A README says what it does, how to build, run and test it, the results, and its known limits.',
      'A short demo video and a repository link let anyone see it work.',
      'A résumé line starts with a verb and has the tools and a number; tell a bug story in STAR order.',
      'Next steps: ESP32, STM32, an RTOS such as FreeRTOS or Zephyr, or embedded Rust.',
    ],
    words: [
      { term: 'README', means: 'the front-page document of a project: what it is and how to use it' },
      { term: 'repository', means: 'a project’s folder of code and history, kept in git, often on GitHub' },
      { term: 'RTOS', means: 'real-time operating system: runs several tasks on a microcontroller with guaranteed timing' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for telling a work story in an interview' },
      { term: 'portfolio', means: 'a collection of your finished projects that others can look at' },
    ],
    homework: {
      deed: 'Publish your logger with a README, a demo video and a résumé line',
      how: '1. Put your code, plan page and test table in a GitHub repository (free), with the Wokwi link. 2. Write the README from class. 3. Record a demo under a minute with your phone or a screen recorder. 4. Write your résumé line and practise your STAR bug story aloud twice. Keep the link.',
      link: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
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
  {
    ask: 'A red LED drops 2.0 V and should run at about 10 mA from a 5 V pin. Which standard resistor is the usual choice?',
    replies: ['33 Ω', '330 Ω', '3.3 kΩ', '33 kΩ'],
    right: 1,
    why: '(5 − 2) ÷ 0.010 = 300 Ω, and the next standard value up is 330 Ω, about 9 mA. 33 Ω would push far past the pin’s limit; 3.3 kΩ gives under 1 mA.',
  },
  {
    ask: 'A microcontroller pin switches a small DC motor through a MOSFET. What must go across the motor?',
    replies: ['A flyback diode, stripe toward the positive supply', 'A pull-up resistor', 'A second motor', 'An LED with no resistor'],
    right: 0,
    why: 'A motor is a coil. At switch-off it throws a voltage spike that can reset or damage the circuit. A diode across it gives that current a safe loop.',
  },
  {
    ask: 'Which time comparison keeps working when millis() wraps around after about 49.7 days?',
    replies: ['if (now >= last + PERIOD)', 'if (now > PERIOD)', 'if (last + PERIOD < now)', 'if (now - last >= PERIOD)'],
    right: 3,
    why: 'Unsigned subtraction wraps too, so now − last is still the true gap. last + PERIOD can overflow to a small number near the wrap and make the comparison wrong.',
  },
  {
    ask: 'A debug pin goes high at the start of an ISR and low at the end. The pulse is 25 µs wide on a 16 MHz chip. How many clock cycles is that?',
    replies: ['25', '160', '400', '1,600'],
    right: 2,
    why: '16 MHz is 16 cycles per microsecond, so 25 × 16 = 400 cycles. A spare pin is the most accurate cheap timer firmware has.',
  },
  {
    ask: 'A sensor is awake at 10 mA for 10 ms each second and asleep at 5 µA the rest of the time. What sets its battery life most?',
    replies: ['The sleep current', 'The baud rate', 'The time it spends awake', 'The size of its flash'],
    right: 2,
    why: 'Awake costs 10 × 10 = 100 mA·ms each second; asleep about 5. Shortening the time awake does far more than lowering the sleep current.',
  },
  {
    ask: 'After a field unit restarted, its MCUSR register reads 0x08. What caused the reset?',
    replies: ['A power-on', 'A brown-out', 'The reset button', 'The watchdog: the code hung'],
    right: 3,
    why: '0x08 is bit 3, WDRF: the watchdog fired because the program stopped kicking it. Bit 2 would be a brown-out, bit 0 a power-on.',
  },
  {
    ask: 'A uint8_t holds 250. The code adds 10 to it. What value does it hold, and what is the usual fix?',
    replies: ['260; nothing to fix', '4; clamp it at 255 before adding', '255; it clamps by itself', '0; use a float'],
    right: 1,
    why: 'A uint8_t wraps past 255: 260 − 256 = 4. C never clamps for you, so check the value first, or use a wider type if larger values are real.',
  },
  {
    ask: 'A heater controller’s temperature sensor suddenly reads 0, far below its normal range. What should fail-safe firmware do?',
    replies: ['Treat it as a fault: heater off and an alarm', 'Turn the heater to full to warm up', 'Ignore it until it goes away', 'Disable the watchdog'],
    right: 0,
    why: 'A reading at the very end of the range usually means a broken or shorted sensor. Fail safe means the harmless state, heater off, and telling someone.',
  },
  {
    ask: 'Why do over-the-air updates use two firmware slots, A and B?',
    replies: [
      'To run two programs at once',
      'To double the speed of the chip',
      'So a failed or cut-off update falls back to the untouched working image',
      'Because flash can only be written once',
    ],
    right: 2,
    why: 'The new image goes into the spare slot, is checked, and is only kept once it confirms it works. At every moment one good image remains, so no unit is bricked.',
  },
  {
    ask: 'A logger’s alarm turns on above 30 °C. The reading hovers at 30.0 and the alarm chatters on and off. What fixes it?',
    replies: ['A faster ADC', 'A bigger LED resistor', 'A longer watchdog timeout', 'Hysteresis: turn the alarm off only below 29 °C'],
    right: 3,
    why: 'With one threshold, every small wobble crosses the line. A gap between the on point and the off point, hysteresis, stops the chatter.',
  },
];
