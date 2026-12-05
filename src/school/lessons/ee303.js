// EE 303 — Control Systems. Professor Folake Ogunleye, the Spark Room (the Coilworks).
// Feedback (open versus closed loop); transfer functions and block diagrams; stability,
// poles and step response; PID control and tuning. Stations: 0 the demonstration table,
// 1 the circuit bench (Imani), 2 the spark tower (Teodor). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ee303-1',
    title: 'Feedback: Open Loop versus Closed Loop',
    minutes: 13,
    goals: [
      'Tell an open-loop system from a closed-loop one',
      'Name the parts of a feedback loop and draw its block diagram',
      'Compute the steady-state error of a proportional loop',
    ],
    steps: [
      {
        say: 'Welcome to Control Systems. Until now we asked what a system does when pushed. Now we make it do what we want, on its own, whatever happens.',
        board: {
          title: 'EE 303 · Lesson 1: Feedback',
          lines: [
            'Open loop: command it and hope',
            'Closed loop: measure, compare, correct',
            'Error = reference − output',
            'What feedback buys, and what it costs',
          ],
        },
      },
      { say: 'Start with open loop. Set a toaster timer for three minutes. It never looks at the bread. The command goes in, and the result is whatever happens.' },
      {
        say: 'Open loop works when you know the plant well and nothing disturbs it. The plant is the thing being controlled.',
        board: {
          title: 'Open loop',
          lines: [
            'Reference → Controller → Plant → Output',
            'No measurement of the output',
            'Fine if the plant is known and undisturbed',
            'Toaster timer, washer cycle, stepper motor',
          ],
        },
      },
      { say: 'Closed loop adds a sensor. Measure the output, subtract it from the reference, and let the controller act on the difference, which is the error.' },
      {
        say: 'The sign matters. If the output rises above the reference, the error goes negative and the controller backs off. That’s negative feedback.',
        board: {
          title: 'Closed loop',
          lines: [
            'e = r − y',
            'u = controller(e)',
            'Plant turns u into y, and the sensor measures y',
            'Rising output pulls the command down',
          ],
        },
      },
      { say: 'Your thermostat is a loop. You ask for 70 degrees. It measures the room. Below 70 the furnace runs; above, it stops. Measuring is the whole trick.' },
      { say: 'Disturbances are things you don’t control: an open window, a hill under a car, wind on a drone. Open loop can’t see them. Closed loop sees the result.' },
      {
        check: {
          ask: 'A dishwasher runs a fixed 45-minute wash, however dirty the dishes are. What kind of control is that?',
          replies: ['Closed loop, because it has a timer', 'Open loop, because nothing measures the result', 'Closed loop, because it has a controller', 'Neither, because there is no plant'],
          right: 1,
          why: 'A timer is not a sensor of the output. The cleanliness of the dishes never feeds back to the controller, so it is open loop. A dirty-water sensor would close the loop.',
        },
      },
      { say: 'Feedback also forgives bad models. If your plant gain is 20% off, open loop is 20% off. A high-gain loop leans on the reference and sensor.' },
      {
        say: 'Here’s a proportional controller of gain K around a plant of DC gain G. In steady state the loop settles at a fraction of the reference.',
        board: {
          title: 'Proportional loop, steady state',
          lines: [
            'y ÷ r = K G ÷ (1 + K G)',
            'Steady-state error:  e = r ÷ (1 + K G)',
            'G = 2, K = 10:  y ÷ r = 20 ÷ 21 = 0.952',
            'G = 2.4, K = 10:  y ÷ r = 0.96',
            'A 20% change in G moved the output 0.8%',
          ],
        },
      },
      { say: 'Look at that: a 20% error in the plant became under 1% at the output. That’s why engineers pay for a sensor.' },
      { say: 'But feedback has a price. The sensor costs money and brings noise, and too much gain can make a loop oscillate or run away. See lesson 3.' },
      { say: 'Learn the words. Reference or setpoint. Plant. Actuator. Sensor. Error. Disturbance. Every control engineer on Earth speaks them.' },
      {
        check: {
          ask: 'In a loop, the reference is 50 and the sensor reads 48. What is the error, and what should the controller do?',
          replies: ['−2, so it should lower the command', '98, so it should do nothing', '0.04, so it should shut off', '2, so it should raise the command'],
          right: 3,
          why: 'e = r − y = 50 − 48 = 2. The output is below the reference, so the controller raises the command. If the sensor read 53 the error would be −3 and it would back off.',
        },
      },
      {
        lab: {
          title: 'A water tank, two ways',
          at: 0,
          intro: 'Come over to the demonstration table. A tank with an inlet valve, a drain you can open, and a float sensor. Goal: hold the level at 60 cm.',
          steps: [
            {
              do: 'Set the inlet valve to 30% with no sensor',
              see: 'The tank fills and settles at 60 cm, as calibrated. Open loop works fine while nothing changes.',
            },
            {
              do: 'Open the drain a quarter turn',
              ask: 'The inlet valve stays at 30%. What happens to the level?',
              replies: ['It drops and stays low', 'It recovers by itself to 60 cm', 'It rises'],
              right: 0,
              why: 'The valve position is fixed, and nothing measures the level, so no one notices the loss. Open loop can’t correct for a disturbance it can’t see.',
            },
            {
              do: 'Switch to closed loop: the float drives the valve, K = 10',
              see: 'As the level falls the valve opens wider. The level dips and settles close to 60 cm. A small offset remains below the target.',
            },
            {
              do: 'Open the drain a second quarter turn',
              ask: 'With feedback, what happens this time?',
              replies: ['The level recovers exactly to 60 cm', 'It drops a little and settles a bit lower than before', 'It drains the tank dry'],
              right: 1,
              why: 'Proportional feedback needs an error to open the valve. A bigger disturbance needs a wider valve and so a larger error. The offset grows slightly. The integral term fixes that in lesson 4.',
            },
          ],
          record: 'In your own words: how did the float let the tank cope with a drain that the open-loop tank could not?',
          after: 'The same idea runs your thermostat, your cruise control and a refinery.',
        },
      },
      {
        solve: {
          title: 'Steady-state error',
          prompt: 'A proportional controller with K = 19 controls a plant with DC gain 1. For a unit step reference, what is the steady-state error, as a decimal?',
          answer: 0.05,
          tolerance: 0.001,
          accept: ['5%'],
          hints: [
            'Use e = r ÷ (1 + K G), with r = 1, K = 19 and G = 1.',
            'e = 1 ÷ (1 + 19) = 1 ÷ 20.',
          ],
          solution: 'The loop gain is K G = 19. e = r ÷ (1 + K G) = 1 ÷ 20 = 0.05, so the output settles at 0.95, a 5% shortfall. Raising K shrinks it but never reaches zero.',
          after: 'Raising the gain more would shrink it, but a high gain also makes the loop touchy.',
        },
      },
      {
        solve: {
          title: 'Closed-loop gain',
          prompt: 'A plant has a DC gain of 4. A proportional controller has K = 5 and the sensor is perfect. What fraction of the reference does the output reach? Give three decimals.',
          answer: 0.952,
          tolerance: 0.002,
          hints: [
            'Use y ÷ r = K G ÷ (1 + K G). First find K G.',
            'K G = 20, so y ÷ r = 20 ÷ 21.',
          ],
          solution: 'K G = 5 × 4 = 20. y ÷ r = 20 ÷ 21 = 0.952. The steady-state error is 1 ÷ 21 = 4.8% of the reference.',
          after: 'That 4.8% is what the integral term of a PID controller removes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a closed-loop system handle a disturbance that an open-loop system cannot?',
          look: ['measure', 'sensor', 'error', 'correct', 'output'],
          model: 'A closed-loop system measures the output and compares it to the reference. When a disturbance moves the output, the error appears, and the controller acts to remove it. An open-loop system never looks at the output, so it can’t tell anything went wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: measure the output, subtract it from the reference, and act on the error. That one idea runs every machine that steers itself.' },
    ],
    recap: [
      'Open loop sends a command without measuring the result. Closed loop measures the output and acts on the error e = r − y.',
      'Feedback copes with disturbances and plant errors that open loop cannot even see.',
      'For a proportional loop, y ÷ r = KG ÷ (1 + KG) and the steady-state error to a step is r ÷ (1 + KG).',
      'Feedback costs a sensor and brings noise, and a high gain can make the loop unstable.',
    ],
    words: [
      { term: 'open loop', means: 'control that sends a command without measuring the result' },
      { term: 'closed loop', means: 'control that measures the output and corrects using the error' },
      { term: 'plant', means: 'the thing being controlled: a motor, a tank, a room' },
      { term: 'error', means: 'reference minus measured output: e = r − y' },
      { term: 'disturbance', means: 'an outside influence on the plant that the controller does not command' },
      { term: 'negative feedback', means: 'feeding back the output so that a rise in it lowers the command' },
      { term: 'sensor', means: 'the device that measures the output and feeds it back, like a float or a thermometer' },
      { term: 'actuator', means: 'the part that acts on the plant on the controller’s command: a valve, heater or motor' },
    ],
    homework: {
      deed: 'Find five feedback loops in your daily life and sort them',
      how: 'List five machines or habits: a thermostat, cruise control, a toaster, a shower, steering a bike. For each write whether it is open or closed loop, and for the closed ones name the sensor, the actuator and the disturbance. Draw one as a block diagram.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ee303-2',
    title: 'Transfer Functions and Block Diagrams',
    minutes: 14,
    goals: [
      'Write a transfer function for a first-order system and read its gain and time constant',
      'Combine blocks in series, parallel and feedback',
      'Find the closed-loop transfer function and how gain moves its pole',
    ],
    steps: [
      {
        say: 'Last time was words and pictures. Today they become algebra. A transfer function packs a whole system into one fraction.',
        board: {
          title: 'EE 303 · Lesson 2: Transfer functions',
          lines: [
            'G(s) = Y(s) ÷ U(s)',
            'The Laplace variable s turns calculus into algebra',
            'Block diagrams combine by simple rules',
            'Loop formula:  T = C G ÷ (1 + C G)',
          ],
        },
      },
      { say: 'You met the Laplace transform in differential equations. Here is the payoff: with zero starting conditions, a derivative becomes multiplication by s.' },
      {
        say: 'Take the RC circuit. Its equation is RC dv/dt + v = v_in. Transform it, and the calculus turns into plain algebra.',
        board: {
          title: 'From equation to transfer function',
          lines: [
            'RC dv/dt + v = v_in',
            '(RC s + 1) V(s) = V_in(s)',
            'G(s) = V ÷ V_in = 1 ÷ (RC s + 1)',
            'Output over input, a ratio of polynomials in s',
          ],
        },
      },
      { say: 'Multiply G(s) by the input’s transform and you have the output’s transform. The fraction is the system’s whole character.' },
      {
        say: 'Many real systems are first order: a heated block, a motor’s speed, a filling tank. They all share one shape.',
        board: {
          title: 'First-order system',
          lines: [
            'G(s) = K ÷ (τ s + 1)',
            'K: DC gain, found by setting s = 0',
            'τ: time constant. Pole at s = −1 ÷ τ',
            'Step response: y = K (1 − e^(−t/τ))',
            '63% of K at t = τ;  98% at t = 4τ',
          ],
        },
      },
      { say: 'Example: a DC motor, volts in, speed out: 50 over (0.5 s + 1). DC gain 50, time constant half a second. Apply 2 V and it settles at 100 rad/s.' },
      { say: 'Poles are the roots of the denominator. A pole at −2 means a term e to the minus 2t, nearly gone in two seconds. Where the pole sits sets the speed.' },
      {
        check: {
          ask: 'A system has G(s) = 3 ÷ (0.2 s + 1). What are its DC gain and time constant?',
          replies: ['0.2 and 3 s', '3 and 0.2 s', '15 and 0.2 s', '3 and 5 s'],
          right: 1,
          why: 'Match K ÷ (τ s + 1): K = 3 and τ = 0.2 s. The pole is at −1 ÷ 0.2 = −5. The 5 is the pole’s place, not the time constant.',
        },
      },
      { say: 'Block diagrams draw each part as a box. Boxes in series multiply. Boxes joined at a summing junction add. Those are nearly all the rules.' },
      {
        say: 'The one new rule is the feedback loop. Derive it: y = G u, u = C e, e = r − H y. Substitute and solve.',
        board: {
          title: 'Block algebra',
          lines: [
            'Series:  G₁ × G₂',
            'Parallel:  G₁ + G₂',
            'Negative feedback:  G ÷ (1 + G H)',
            'With a controller:  T = C G ÷ (1 + C G H)',
            'H = 1 when the sensor is perfect',
          ],
        },
      },
      {
        say: 'Now a worked loop: a plant 1 over (s + 1), a proportional controller K, a perfect sensor. Work out T and look at its pole.',
        board: {
          title: 'A worked loop',
          lines: [
            'G = 1 ÷ (s + 1),  C = K,  H = 1',
            'T = K ÷ (s + 1 + K)',
            'DC gain = K ÷ (1 + K)',
            'Time constant = 1 ÷ (1 + K)',
            'K = 9: gain 0.9 and 0.1 s (open loop: 1 s)',
          ],
        },
      },
      { say: 'Feedback made the plant ten times faster. The pole moved from −1 to −10. Gain moves poles. That is the control engineer’s main lever.' },
      {
        check: {
          ask: 'Two blocks, 2 ÷ (s + 1) and 3 ÷ (s + 2), are in series. What is the combined transfer function?',
          replies: ['6 ÷ ((s + 1)(s + 2))', '5 ÷ ((s + 1)(s + 2))', '2 ÷ (s + 1) + 3 ÷ (s + 2)', '6 ÷ (s + 3)'],
          right: 0,
          why: 'Blocks in series multiply: (2 ÷ (s + 1)) × (3 ÷ (s + 2)) = 6 ÷ ((s + 1)(s + 2)). Adding would be a parallel connection.',
        },
      },
      {
        check: {
          ask: 'A unity-feedback loop has a loop gain C G of 4 at DC. What is the closed-loop DC gain?',
          replies: ['4', '0.2', '0.8', '1.25'],
          right: 2,
          why: 'T = C G ÷ (1 + C G) = 4 ÷ 5 = 0.8. The loop never quite reaches the reference. Large loop gain pushes this toward 1.',
        },
      },
      {
        lab: {
          title: 'The RC circuit’s step response',
          at: 1,
          intro: 'Come over to the circuit bench. Imani has an RC circuit with R = 10 kΩ and C = 10 µF, a 5 V step source and the scope. It’s a first-order system.',
          steps: [
            {
              do: 'Apply a 5 V step and watch the capacitor voltage',
              see: 'It climbs fast at first, then slower and slower toward 5 V. No overshoot and no ringing. That smooth rise is the signature of a first-order system.',
            },
            {
              do: 'Compute R × C',
              ask: 'What is the time constant R C, with R = 10 kΩ and C = 10 µF?',
              replies: ['0.1 s', '1 s', '0.01 s'],
              right: 0,
              why: 'R C = 10,000 × 0.00001 = 0.1 s. The scope shows the output hitting 63% of 5 V, about 3.2 V, at 0.1 s.',
            },
            {
              do: 'Read the output at 0.2 s, which is two time constants',
              ask: 'About what voltage do you read?',
              replies: ['About 3.2 V', 'About 4.3 V', 'About 5 V'],
              right: 1,
              why: 'V = 5 (1 − e⁻²) = 5 × 0.865 = 4.3 V. After four time constants it is within 2% of the final value.',
            },
            {
              do: 'Double C to 20 µF and repeat',
              ask: 'Where is the pole now, at −1 ÷ (R C)?',
              replies: ['At −5 per second, so slower', 'At −20 per second, so faster', 'Still at −10 per second'],
              right: 0,
              why: 'R C is now 0.2 s, so the pole is at −1 ÷ 0.2 = −5 per second. A pole nearer zero means a slower response. It was at −10 before.',
            },
          ],
          record: 'In your own words: how does the pole’s position tell you how fast the circuit responds?',
          after: 'Every first-order system you will meet, thermal or mechanical or electrical, behaves exactly like this circuit.',
        },
      },
      {
        solve: {
          title: 'A motor’s final speed',
          prompt: 'A DC motor has the transfer function G(s) = 50 ÷ (0.5 s + 1), in rad/s per volt. A constant 2 V is applied. What speed does it settle at, in rad/s?',
          answer: 100,
          tolerance: 1,
          unit: 'rad/s',
          hints: [
            'The final value of a first-order step response is the DC gain times the input.',
            'DC gain is G(0) = 50 ÷ 1. Multiply by 2 V.',
          ],
          solution: 'Set s = 0: G(0) = 50 ÷ 1 = 50 rad/s per volt. The step input is 2 V, so the final speed is 50 × 2 = 100 rad/s, about 955 rpm. It gets there with a time constant of 0.5 s.',
          after: 'It’s 63 rad/s after half a second, and nearly 100 after two.',
        },
      },
      {
        solve: {
          title: 'How fast is the loop?',
          prompt: 'A plant 1 ÷ (s + 1) is in a loop with a proportional controller K = 19 and a perfect sensor. What is the closed-loop time constant, in seconds?',
          answer: 0.05,
          tolerance: 0.001,
          unit: 's',
          hints: [
            'The closed loop is T = K ÷ (s + 1 + K). Write it as a DC gain over (τ s + 1).',
            'The pole is at −(1 + K) = −20, so τ = 1 ÷ 20.',
          ],
          solution: 'T = K ÷ (s + 1 + K) = 19 ÷ (s + 20). Divide by 20: 0.95 ÷ (0.05 s + 1). DC gain is 0.95 and the time constant is 1 ÷ 20 = 0.05 s, twenty times faster than the open-loop plant.',
          after: 'The price is the 5% steady-state error you computed in lesson 1.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a transfer function tell you, and how did feedback change the plant’s pole in our example?',
          look: ['input', 'output', 'pole', 'faster', 'gain'],
          model: 'A transfer function is the ratio of output to input as a function of s. It tells you the gain and, from the poles, how fast the system moves. In the example, feedback with gain K moved the pole from −1 to −(1 + K), so the loop responded faster.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: a transfer function is a fraction in s, blocks combine by algebra, and feedback moves the poles.' },
    ],
    recap: [
      'G(s) = Y(s) ÷ U(s). With zero starting conditions a derivative becomes multiplication by s.',
      'A first-order system is K ÷ (τ s + 1): DC gain K, time constant τ, pole at −1/τ, and 63% of the way at t = τ.',
      'Blocks in series multiply, parallel add, and negative feedback gives G ÷ (1 + GH).',
      'In a loop, gain moves poles: proportional control of 1/(s+1) put the pole at −(1 + K).',
    ],
    words: [
      { term: 'transfer function', means: 'the ratio of output to input in the s domain: G(s) = Y(s) ÷ U(s)' },
      { term: 'pole', means: 'a root of a transfer function’s denominator; it sets how the output moves in time' },
      { term: 'DC gain', means: 'the transfer function’s value at s = 0: the final output per unit of constant input' },
      { term: 'time constant', means: 'τ, the time a first-order system takes to cover 63% of its change' },
      { term: 'block diagram', means: 'a drawing of a system as boxes joined by arrows, with rules for combining them' },
      { term: 'loop gain', means: 'the product of every block around the loop, C × G × H' },
    ],
    homework: {
      deed: 'Measure the time constant of a cooling mug of warm water',
      how: 'Pour hot tap water into a mug. With a kitchen thermometer, log the temperature every 5 minutes for an hour, plus the room’s. Subtract room temperature from each reading. Find the time when that gap has fallen to 37% of its start. If it never gets there, use τ = t ÷ ln(starting gap ÷ gap at t).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ee303-3',
    title: 'Stability, Poles and Step Response',
    minutes: 14,
    goals: [
      'Judge stability from the location of the poles',
      'Use damping ratio and natural frequency to predict overshoot and settling',
      'Explain how raising loop gain can make a stable loop unstable',
    ],
    steps: [
      {
        say: 'A loop that makes things worse is worse than none. Poles tell you in advance. Today you learn to read them.',
        board: {
          title: 'EE 303 · Lesson 3: Stability and poles',
          lines: [
            'Poles in the left half-plane: stable',
            'Damping ratio ζ and natural frequency ωn',
            'Overshoot and settling time from the poles',
            'More gain can break a stable loop',
          ],
        },
      },
      { say: 'A pole is a value of s where the denominator is zero. Each pole adds a piece to the response, e raised to the pole times t.' },
      {
        say: 'The sign of a pole’s real part decides everything. Negative decays. Positive grows without limit. Zero just keeps going.',
        board: {
          title: 'Poles and behavior',
          lines: [
            'Pole at −a (real):  e^(−at) decays',
            'Pole at +a:  e^(at) grows without limit',
            'Pair at ±jω:  oscillation that never dies',
            'Pair at −σ ± jω:  decaying oscillation',
            'Stable only if every pole has a negative real part',
          ],
        },
      },
      { say: 'Picture the s-plane: real part across, imaginary up. Every pole left of the vertical axis, and the system is stable. One on the right, and it isn’t.' },
      { say: 'Some plants start with a pole on the right, like an inverted pendulum. Feedback can move it left. That’s how a Segway and a rocket’s steering stay up.' },
      {
        check: {
          ask: 'A closed-loop system has poles at −3, and −1 ± j2. Is it stable?',
          replies: ['No, the complex pair makes it unstable', 'No, −3 is too far from zero', 'Yes, every pole has a negative real part', 'It oscillates forever'],
          right: 2,
          why: 'The real parts are −3, −1 and −1. All negative, so every mode decays. The complex pair adds ringing but it dies out, and only a zero or positive real part would break stability.',
        },
      },
      { say: 'Second-order systems are the workhorse. Two numbers describe one: the natural frequency ωn, and the damping ratio ζ.' },
      {
        say: 'Damping is the key. Below 1 the poles are a complex pair and the step response rings. At 1 it’s critically damped. Above 1 it’s slow, no overshoot.',
        board: {
          title: 'Second-order system',
          lines: [
            'G = ωn² ÷ (s² + 2ζ ωn s + ωn²)',
            'Poles: s = −ζ ωn ± j ωn √(1 − ζ²)',
            'ζ < 1: underdamped, rings',
            'ζ = 1: critically damped',
            'ζ > 1: overdamped, slow, no overshoot',
          ],
        },
      },
      { say: 'Overshoot depends only on ζ. Less damping, more ringing. Half-damped, ζ of 0.5, overshoots about 16%. Near 0.7 it’s only about 4%.' },
      {
        say: 'Settling time depends on how far left the poles sit. The real part, sigma, sets the envelope e^(−σt). After about 4 over sigma you’re within 2%.',
        board: {
          title: 'Reading the step response',
          lines: [
            '%OS = 100 × exp(−π ζ ÷ √(1 − ζ²)) = 100 × exp(−π σ ÷ ω_d)',
            'ζ = 0.2: 52.7%   ζ = 0.5: 16.3%   ζ = 0.707: 4.3%',
            'Settling (2%):  T_s ≈ 4 ÷ σ',
            'Peak time:  T_p = π ÷ ω_d',
            'Poles −1 ± j1.73: ωn = 2, ζ = 0.5, T_s ≈ 4 s',
          ],
        },
      },
      {
        check: {
          ask: 'A closed-loop denominator is s² + 6s + 25, with poles at −3 ± j4. What does the step response do?',
          replies: ['It rings and decays, settling in about 1.3 s', 'It rises smoothly with no ringing', 'It grows without limit', 'It oscillates forever'],
          right: 0,
          why: 'Negative real parts mean stable. A complex pair means ringing. σ = 3, so the settling time is about 4 ÷ 3 ≈ 1.3 s. With ωn = 5 and ζ = 0.6 the overshoot is about 9.5%.',
        },
      },
      {
        say: 'More gain doesn’t always help. Put K over (s + 1) cubed in a loop. The closed-loop denominator is s³ + 3s² + 3s + (1 + K).',
        board: {
          title: 'Gain can break a loop',
          lines: [
            'Closed-loop:  s³ + 3s² + 3s + (1 + K)',
            'Routh test: all coefficients > 0 and 3 × 3 > 1 + K',
            'So stable only for K < 8',
            'K = 8: poles at −3 and ±j√3, oscillating forever',
            'K > 8: poles on the right, growing oscillation',
          ],
        },
      },
      { say: 'Each lag in the loop eats margin, and delay eats most. High gain with a slow part is how a microphone near a speaker ends up squealing.' },
      {
        check: {
          ask: 'Which damping ratio gives the second-order step response with no overshoot?',
          replies: ['ζ = 0.2', 'ζ = 0.5', 'ζ = 0.7', 'ζ = 1.2'],
          right: 3,
          why: 'Overshoot happens only when ζ is below 1. At 1.2 it is overdamped and just creeps up, but more slowly. Designers often pick ζ near 0.7 as a compromise.',
        },
      },
      {
        lab: {
          title: 'Damping a ringing circuit',
          at: 1,
          intro: 'Come over to the circuit bench. A series RLC: L = 10 mH, C = 1 µF, a box of resistors, a 5 V step. Here ωn = 10,000 rad/s and ζ = R ÷ 200.',
          steps: [
            {
              do: 'Set R = 20 Ω and step the input',
              ask: 'Here ζ = 0.1. What does the capacitor voltage do?',
              replies: ['It rings, overshooting the target by a lot', 'It rises smoothly with no overshoot', 'It stays at zero'],
              right: 0,
              why: 'ζ = 0.1 is lightly damped: overshoot is about 73%, and it rings for many cycles before settling. The poles sit close to the imaginary axis.',
            },
            {
              do: 'Set R = 100 Ω and step again',
              ask: 'Now ζ = 0.5. About how much overshoot?',
              replies: ['About 16%', 'About 73%', 'None'],
              right: 0,
              why: 'At ζ = 0.5 the overshoot formula gives 16.3%. One small ring and it’s settled in a few cycles.',
            },
            {
              do: 'Set R = 200 Ω and step again',
              see: 'ζ = 1, critically damped: the fastest rise with no overshoot at all. Many designs aim just under it for a quicker rise with a small overshoot.',
            },
            {
              do: 'Set R = 1 kΩ and step again',
              see: 'ζ = 5, overdamped: no overshoot, but a slow crawl toward the target. One pole sits near the origin and sets the slow pace.',
            },
          ],
          record: 'In your own words: what happened to the ringing as you raised the resistance, and what did it cost?',
          after: 'That is the damping trade: too little rings, too much crawls. Controller design is choosing where in between.',
        },
      },
      {
        solve: {
          title: 'Settling time from the poles',
          prompt: 'A closed loop has poles at −2 ± j3. Using the 2% rule, T_s ≈ 4 ÷ σ, what is the settling time in seconds?',
          answer: 2,
          tolerance: 0.05,
          unit: 's',
          hints: [
            'σ is the magnitude of the real part of the poles.',
            'σ = 2, so T_s = 4 ÷ 2.',
          ],
          solution: 'The poles are −σ ± jω_d with σ = 2 and ω_d = 3. The response decays like e^(−2t), so T_s ≈ 4 ÷ σ = 4 ÷ 2 = 2 s.',
          after: 'Push the poles further left and the loop settles faster. That is what a higher gain did in lesson 2.',
        },
      },
      {
        solve: {
          title: 'Overshoot from the poles',
          prompt: 'For the same poles, −2 ± j3, what is the percent overshoot of the step response? Use %OS = 100 × exp(−π σ ÷ ω_d).',
          answer: 12.3,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Here σ = 2 and ω_d = 3, so σ ÷ ω_d = 0.667.',
            'π × 0.667 = 2.094. Then 100 × e^(−2.094).',
          ],
          solution: '%OS = 100 × exp(−π × 2 ÷ 3) = 100 × exp(−2.094) = 100 × 0.123 = 12.3%. The same result comes from ζ = 2 ÷ √13 = 0.555.',
          after: 'The angle of the poles from the real axis sets the overshoot; their distance left sets the speed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a system with a pole in the right half-plane unstable?',
          look: ['grows', 'exponential', 'positive', 'real part', 'pole'],
          model: 'A pole at s = p adds a term e^(pt) to the response. If its real part is positive, that term grows without limit, so any small disturbance gets bigger and bigger. Only poles with negative real parts decay.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: poles on the left are stable. Their distance left sets the speed, their angle sets the ringing, and gain can push them across.' },
    ],
    recap: [
      'A system is stable if every pole has a negative real part. A pole at 0 or in the right half-plane is marginal or unstable.',
      'A second-order system has ωn and ζ. Poles −σ ± jω_d: overshoot is 100 exp(−πσ/ω_d) and T_s ≈ 4/σ.',
      'ζ = 0.5 gives about 16% overshoot, ζ = 0.707 about 4%, and ζ ≥ 1 none, but slower.',
      'Raising gain can push poles across the axis. A loop of K/(s+1)³ is stable only for K < 8.',
    ],
    words: [
      { term: 'stable', means: 'a system whose response decays; all poles have negative real parts' },
      { term: 'damping ratio', means: 'ζ: how strongly oscillation is suppressed; below 1 the response rings' },
      { term: 'natural frequency', means: 'ωn: the rate at which an undamped second-order system would oscillate' },
      { term: 'overshoot', means: 'how far the response goes past its final value, as a percent' },
      { term: 'settling time', means: 'the time to stay within 2% of the final value: about 4 ÷ σ' },
      { term: 'marginal stability', means: 'poles on the imaginary axis: oscillation that neither grows nor decays' },
    ],
    homework: {
      deed: 'Graph step responses for three damping ratios on Desmos',
      how: 'Open the free Desmos graphing calculator. For ωn = 10, plot y = 1 − e^(−ζ·10·t)·(cos(w·t) + (ζ/√(1−ζ²))·sin(w·t)) with w = 10√(1−ζ²), for ζ = 0.2, 0.5 and 0.9, using a slider for ζ. Note each overshoot and settling time, and compare them with the formulas.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ee303-4',
    title: 'PID Control: Tuning a Real Loop',
    minutes: 14,
    goals: [
      'Say what the proportional, integral and derivative terms each do',
      'Tune a loop with the Ziegler–Nichols rules',
      'Explain integral windup and noise, and how to handle them',
    ],
    steps: [
      {
        say: 'Last class. Everything so far leads here: the controller used in more loops than any other. Three terms, three knobs, and a lot of craft.',
        board: {
          title: 'EE 303 · Lesson 4: PID',
          lines: [
            'u = Kp e + Ki ∫e dt + Kd de/dt',
            'P looks at the present, I the past, D the future',
            'Windup, noise and sample time',
            'Tuning with Ziegler–Nichols',
          ],
        },
      },
      { say: 'Most control loops in real plants, for temperature, flow, level and pressure, are PID or a close cousin. You’ll meet it in nearly any engineering job.' },
      {
        say: 'The controller adds three pieces of the error. Engineers write it two ways: gains Kp, Ki, Kd, or Kp with an integral time Ti and derivative time Td.',
        board: {
          title: 'The PID law',
          lines: [
            'u = Kp e + Ki ∫ e dt + Kd de/dt',
            'C(s) = Kp + Ki ÷ s + Kd s',
            'Or:  Kp (1 + 1 ÷ (Ti s) + Td s)',
            'Ki = Kp ÷ Ti,   Kd = Kp × Td',
          ],
        },
      },
      { say: 'Proportional pushes in proportion to the error now. It is simple, but it needs an error to push, so a steady load leaves a steady offset.' },
      { say: 'Integral adds up the error over time. A tiny error that lasts makes the integral grow until the output moves. It is what removes the steady offset.' },
      { say: 'Derivative reacts to how fast the error is changing, a forecast. It brakes the approach and trims overshoot, but it amplifies noise, so it’s filtered.' },
      {
        check: {
          ask: 'A heater loop under P-only control sits 2°C below the setpoint indefinitely. Which term removes that offset?',
          replies: ['Derivative', 'Integral', 'A larger sensor', 'A lower gain'],
          right: 1,
          why: 'The integral keeps growing while any error remains, so it keeps raising the output until the error is zero. The derivative only reacts to change, and an offset isn’t changing.',
        },
      },
      {
        say: 'Here is what each knob does when you turn it up. This table is how most people tune by hand.',
        board: {
          title: 'Raise one gain, and…',
          lines: [
            'Kp ↑  faster rise, more overshoot, smaller offset',
            'Ki ↑  offset removed, more overshoot, slower settling',
            'Kd ↑  less overshoot, quicker settling, more noise',
            'No term can fix a delay that is too long',
          ],
        },
      },
      { say: 'Windup is a classic trap. An actuator can saturate: a valve wide open, a motor at full voltage. Meanwhile the integral keeps growing.' },
      { say: 'When the error flips sign, the integral must unwind first, so the output stays stuck. The fix is anti-windup: stop integrating while saturated.' },
      {
        say: 'A real controller runs on a computer at a fixed time step. The integral becomes a running sum and the derivative a difference.',
        board: {
          title: 'PID in code, every time step',
          lines: [
            'e = r − y',
            'I = I + e × dt',
            'D = (e − e_prev) ÷ dt',
            'u = Kp e + Ki I + Kd D,  then clamp u to its limits',
          ],
        },
      },
      { say: 'Tuning by hand: raise Kp until the loop just starts to ring, add Kd to calm it, then add a little Ki to remove the offset. Move one knob at a time.' },
      {
        say: 'In 1942, Ziegler and Nichols gave a recipe. Use P only and raise the gain until the output oscillates steadily. That gain is Ku and the period is Tu.',
        board: {
          title: 'Ziegler–Nichols closed-loop rules',
          lines: [
            'P only:  Kp = 0.5 Ku',
            'PI:  Kp = 0.45 Ku,  Ti = Tu ÷ 1.2',
            'PID:  Kp = 0.6 Ku,  Ti = Tu ÷ 2,  Td = Tu ÷ 8',
            'Then Ki = Kp ÷ Ti,  Kd = Kp × Td',
            'Ku = 8, Tu = 3 s:  Kp = 4.8, Ti = 1.5 s, Td = 0.375 s',
          ],
        },
      },
      { say: 'Those rules are aggressive. Expect large overshoot, often 25% or more. Treat them as a starting point, then ease off by hand. Real tuning is a craft.' },
      {
        check: {
          ask: 'The output of a PID loop sits at its upper limit for a long time, while its integral term keeps growing. What is this problem called?',
          replies: ['Derivative kick', 'Aliasing', 'Integral windup', 'Dead band'],
          right: 2,
          why: 'Windup. The integral accumulates error the saturated actuator can’t act on, then has to unwind before the output can come off its limit. Clamping the integral while saturated prevents it.',
        },
      },
      {
        check: {
          ask: 'You raise Kd a long way in a loop whose sensor is noisy. What is the most likely result?',
          replies: ['The offset goes to zero', 'The loop becomes slower', 'The overshoot grows', 'The output jitters because the derivative amplifies noise'],
          right: 3,
          why: 'The derivative responds to the slope of the error, and noise has steep slopes. A big Kd turns small sensor noise into a jittery output, so practical derivative terms are filtered.',
        },
      },
      {
        lab: {
          title: 'Tuning a heated block',
          at: 0,
          intro: 'Come over to the demonstration table. A small aluminum block with a heater and a thermometer. The goal is to hold it at 60°C.',
          steps: [
            {
              do: 'Run proportional only, with a low Kp',
              see: 'The block warms slowly and stops well short of 60°C. The heater needs an error to push with, so it settles where heat in equals heat lost, below the target.',
            },
            {
              do: 'Raise Kp a lot',
              ask: 'What happens as the gain gets large?',
              replies: ['The offset shrinks, until the loop starts to oscillate', 'The offset grows', 'Nothing changes'],
              right: 0,
              why: 'More gain gives more push per degree of error, so the offset falls. Too much gain, together with the block’s lag, and the loop overshoots and rings.',
            },
            {
              do: 'Add integral action',
              see: 'The offset creeps to zero and the block settles at exactly 60°C. But a slow overshoot appears, since the integral keeps pushing after the temperature crosses the target.',
            },
            {
              do: 'Add derivative action',
              ask: 'What happens to the overshoot and the settling?',
              replies: ['Both improve: the overshoot shrinks and it settles sooner', 'The overshoot grows', 'Nothing changes, since D only affects the offset'],
              right: 0,
              why: 'The derivative sees the temperature closing on the target fast, and brakes early. It adds damping, which cuts overshoot and settling time.',
            },
            {
              do: 'Raise P-only until steady oscillation: Ku = 8, Tu = 3 s',
              ask: 'Using Ziegler–Nichols PID, what Kp do you set?',
              replies: ['4.8', '8', '0.6'],
              right: 0,
              why: 'Kp = 0.6 × Ku = 0.6 × 8 = 4.8, with Ti = Tu ÷ 2 = 1.5 s and Td = Tu ÷ 8 = 0.375 s. Then ease off by hand if the overshoot is too large.',
            },
          ],
          record: 'In your own words: what did each of P, I and D contribute as you added them in turn?',
          after: 'That order, P then I then D, is how most real loops are tuned. Practice is what makes it quick.',
        },
      },
      {
        solve: {
          title: 'Ziegler–Nichols Kp',
          prompt: 'A P-only loop oscillates steadily at a gain of Ku = 8 with a period of Tu = 3 s. Using the Ziegler–Nichols PID rules, what is Kp?',
          answer: 4.8,
          tolerance: 0.05,
          hints: [
            'The PID rule is Kp = 0.6 Ku.',
            'Kp = 0.6 × 8.',
          ],
          solution: 'For PID, Z–N gives Kp = 0.6 × Ku = 0.6 × 8 = 4.8. Ti = Tu ÷ 2 = 1.5 s and Td = Tu ÷ 8 = 0.375 s.',
          after: 'Now the other gains follow from Ti and Td.',
        },
      },
      {
        solve: {
          title: 'Ziegler–Nichols Ki',
          prompt: 'Using the same loop (Ku = 8, Tu = 3 s, Kp = 4.8, Ti = Tu ÷ 2), what is the integral gain Ki = Kp ÷ Ti, in units of 1/s?',
          answer: 3.2,
          tolerance: 0.05,
          unit: '1/s',
          hints: [
            'Ti = Tu ÷ 2 = 1.5 s.',
            'Ki = 4.8 ÷ 1.5.',
          ],
          solution: 'Ti = 3 ÷ 2 = 1.5 s. Ki = Kp ÷ Ti = 4.8 ÷ 1.5 = 3.2 per second. The derivative gain is Kd = Kp × Td = 4.8 × 0.375 = 1.8.',
          after: 'Those three numbers, 4.8, 3.2 and 1.8, are a complete first tuning.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the P, I and D terms each help a car’s cruise control on a long hill?',
          look: ['proportional', 'integral', 'derivative', 'error', 'speed'],
          model: 'P pushes the throttle in proportion to how far the speed has dropped. I keeps adding throttle while any speed shortfall lasts, so the car returns to exactly the set speed on the hill. D reacts to how fast the speed is changing and smooths the response.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the class. You can model a system, read its poles, and tune a controller for it. That is the whole kit of a control engineer.' },
    ],
    recap: [
      'PID: u = Kp e + Ki ∫e dt + Kd de/dt. P acts on the present error, I removes steady offset, D adds damping.',
      'Raising Kp speeds the response and shrinks the offset but adds overshoot. Ki removes the offset and Kd trims overshoot but amplifies noise.',
      'Integral windup happens when an actuator saturates. Stop integrating while saturated.',
      'Ziegler–Nichols PID: Kp = 0.6 Ku, Ti = Tu/2, Td = Tu/8. It is a start, and usually needs easing off.',
    ],
    words: [
      { term: 'PID controller', means: 'a controller that adds terms proportional to the error, its integral and its derivative' },
      { term: 'integral windup', means: 'the integral growing while the actuator is saturated, causing a late recovery' },
      { term: 'anti-windup', means: 'a scheme that stops the integral from growing while the output is at a limit' },
      { term: 'ultimate gain', means: 'Ku: the P-only gain at which the loop oscillates steadily' },
      { term: 'Ziegler–Nichols', means: 'a set of rules that turns Ku and Tu into PID gains' },
      { term: 'setpoint', means: 'the target value the controller tries to hold' },
    ],
    homework: {
      deed: 'Simulate and tune a PID loop in a spreadsheet',
      how: 'In Google Sheets or Excel make a column of time steps (dt = 0.1). Model a plant: y[n+1] = y[n] + 0.1 × (u[n] − y[n]). Setpoint 1. Compute e, a running integral I and D = (e − e_prev) ÷ dt, then u = Kp e + Ki I + Kd D. Run 200 steps. Try Kp = 2 (y stalls near 0.67), then add Ki = 5 (y reaches 1, with some overshoot), then Kd = 0.2 (a little less overshoot). Chart y each time.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these is a closed-loop control system?',
    replies: [
      'A sprinkler that runs 20 minutes every morning',
      'A thermostat that measures the room and switches the furnace',
      'A toaster that pops up after a set time',
      'A stepper motor sent a fixed number of pulses with no position sensor',
    ],
    right: 1,
    why: 'Only the thermostat feeds the output, the room’s temperature, back to the controller. The others act on a command or a timer and never check the result.',
  },
  {
    ask: 'A proportional controller with K = 9 controls a plant with a DC gain of 1, with a perfect sensor. What is the steady-state error to a unit step?',
    replies: ['0.9', '0.01', '0.1', '0'],
    right: 2,
    why: 'e = r ÷ (1 + K G) = 1 ÷ (1 + 9) = 0.1. The output settles at 0.9, a 10% shortfall. Only an integral term brings that to zero.',
  },
  {
    ask: 'A system obeys 2 y′ + y = 5 u. What is its DC gain, and where is its pole?',
    replies: ['5, and −0.5', '5, and −2', '10, and −0.5', '2, and −5'],
    right: 0,
    why: 'Transform: (2 s + 1) Y = 5 U, so G = 5 ÷ (2 s + 1). The DC gain is 5, the time constant 2 s, and the pole is at −1 ÷ 2 = −0.5.',
  },
  {
    ask: 'A forward path has a total gain of 10 (a constant), with unity negative feedback. What is the closed-loop gain?',
    replies: ['10', '1.1', '0.91', '0.1'],
    right: 2,
    why: 'T = G ÷ (1 + G H) = 10 ÷ 11 = 0.91. The output reaches about 91% of the reference. A bigger forward gain pushes this toward 1.',
  },
  {
    ask: 'Which set of closed-loop poles describes a stable system?',
    replies: ['−1 ± j5 and +2', '0 and −3', '±j2 and −1', '−4 and −1 ± j3'],
    right: 3,
    why: 'Every pole must have a negative real part. The set with −4 and −1 ± j3 qualifies. +2 is on the right, 0 and ±j2 sit on the imaginary axis, which is marginal at best.',
  },
  {
    ask: 'A second-order system has a damping ratio of 0.5. About how much does its step response overshoot?',
    replies: ['About 16%', 'About 50%', 'About 5%', 'None'],
    right: 0,
    why: '%OS = 100 exp(−π ζ ÷ √(1 − ζ²)) = 100 exp(−1.81) = 16.3%. It takes ζ near 0.7 to bring it to about 4%.',
  },
  {
    ask: 'A closed loop has poles at −5 ± j10. About how long does its step response take to settle within 2%?',
    replies: ['0.2 s', '0.8 s', '2 s', '0.4 s'],
    right: 1,
    why: 'The real part σ = 5, so T_s ≈ 4 ÷ σ = 0.8 s. The imaginary part sets the ringing rate, not the settling time.',
  },
  {
    ask: 'A car’s cruise control with P-only control holds 5 mph below the set speed on a long hill. Which added term can bring it back to the set speed?',
    replies: ['A derivative term', 'A lower proportional gain', 'A faster speed sensor', 'An integral term'],
    right: 3,
    why: 'The integral keeps accumulating the 5 mph error and adds throttle until the error is zero. A derivative reacts only to change, and a steady offset isn’t changing.',
  },
  {
    ask: 'What does anti-windup protect against in a PID controller?',
    replies: [
      'The integral term growing while the actuator is saturated',
      'Noise being amplified by the derivative term',
      'The sample rate being too slow',
      'The proportional gain being set too high',
    ],
    right: 0,
    why: 'When an actuator is at its limit, the error can’t be corrected, but the integral keeps adding it up. Anti-windup stops that growth, so the loop recovers promptly once the error reverses.',
  },
  {
    ask: 'A loop’s P-only gain of 10 gives steady oscillation with a 2 s period. What are the Ziegler–Nichols PID Kp and Ti?',
    replies: ['Kp = 5, Ti = 2 s', 'Kp = 4.5, Ti = 1.7 s', 'Kp = 6, Ti = 0.25 s', 'Kp = 6, Ti = 1 s'],
    right: 3,
    why: 'Kp = 0.6 × Ku = 6 and Ti = Tu ÷ 2 = 1 s. Td = Tu ÷ 8 = 0.25 s, which is a different quantity. The other sets mix up the P-only or PI rules.',
  },
];
