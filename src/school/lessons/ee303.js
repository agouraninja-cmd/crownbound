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

  // ═════════════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ee303-5',
    title: 'Modeling a Real Plant from a Step Test',
    minutes: 13,
    goals: [
      'Run a safe open-loop step test and read gain, dead time and time constant from it',
      'Write the result as a first-order-plus-dead-time model',
      'Spot the mistakes that spoil a step test',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Real plants don’t come with equations, so you measure them. The tool is the step test, and every control engineer runs them.',
        board: {
          title: 'EE 303 · Lesson 5: The step test',
          lines: [
            'Put the loop in manual: you move the output',
            'Make one clean step in the input',
            'Record the output until it settles',
            'Read three numbers: K, θ and τ',
          ],
        },
      },
      { say: 'You met the first-order model in lesson 2. Real plants add one thing: dead time, a pure delay before the output starts to move at all.' },
      {
        say: 'Together that is the FOPDT model: first order plus dead time. It fits most temperature, level, flow and pressure loops well enough to tune.',
        board: {
          title: 'First order plus dead time',
          lines: [
            'G(s) = K e^(−θ s) ÷ (τ s + 1)',
            'K = Δy ÷ Δu, with units (°C per %)',
            'θ = time from the step until y starts to move',
            'τ = time from that moment to 63.2% of Δy',
          ],
        },
      },
      { say: 'A worked case. A heater sits steady at 20% power and 50°C. You step it to 30%. The temperature climbs and settles at 65°C.' },
      {
        say: 'Gain first: 15 degrees for a 10% step is 1.5 °C per percent. Then dead time and time constant straight off the chart.',
        board: {
          title: 'Worked: the heated block',
          lines: [
            'Δu = 30 − 20 = 10%,  Δy = 65 − 50 = 15°C',
            'K = 15 ÷ 10 = 1.5 °C per %',
            'Starts to rise 8 s after the step:  θ = 8 s',
            '63.2% point: 50 + 0.632 × 15 = 59.5°C at t = 38 s',
            'τ = 38 − 8 = 30 s',
          ],
        },
      },
      { say: 'A common mistake: measuring τ from the moment of the step. That folds the dead time into τ, and your model will look easier to control than it is.' },
      {
        check: {
          ask: 'A valve steps from 40% to 50% open and the flow settles from 120 to 150 L/min. What is the process gain?',
          replies: ['30 L/min', '0.33 % per L/min', '3 L/min per %', '15 L/min per %'],
          right: 2,
          why: 'K = Δy ÷ Δu = (150 − 120) ÷ (50 − 40) = 30 ÷ 10 = 3 L/min per %. Always keep the units: the gain links the controller’s output to what it moves.',
        },
      },
      { say: 'When the start is hard to see in noise, use two points instead. Find when the output reaches 28.3% and 63.2% of its change.' },
      {
        say: 'This is Smith’s method. It uses two clean points on the rising curve instead of one fuzzy start, so it’s steadier on real data.',
        board: {
          title: 'Two-point fit (Smith’s method)',
          lines: [
            't28: time to 28.3% of Δy;  t63: time to 63.2%',
            'τ = 1.5 × (t63 − t28)',
            'θ = t63 − τ',
            'Both times measured from the moment of the step',
          ],
        },
      },
      { say: 'Now the ratio θ ÷ τ. It tells you how hard the loop will be. Below about 0.2 is easy. Near 1 or above, dead time dominates and you must go gently.' },
      {
        say: 'Here are the mistakes that spoil real tests, and how people catch them.',
        board: {
          title: 'Spoiled step tests',
          lines: [
            'Step too small: lost in the noise',
            'Step too big: unsafe, or out of the normal range',
            'A disturbance arrived mid-test: repeat it',
            'Not steady before the step: wait first',
            'Step up AND down: a different K means nonlinear',
          ],
        },
      },
      { say: 'Always agree the step with the operator first, stay inside safe limits, and be ready to put it back. A plant is someone’s work and someone’s safety.' },
      {
        check: {
          ask: 'A step test gives θ = 40 s and τ = 20 s. What does that tell you?',
          replies: ['The loop will be easy to tune', 'Dead time dominates, so the loop must be tuned gently', 'The gain must be negative', 'The test proves the valve is broken'],
          right: 1,
          why: 'θ ÷ τ = 2. The controller can’t see the effect of a move for 40 s, so aggressive gains make it chase its own echo. Slow, careful tuning is the answer.',
        },
      },
      {
        lab: {
          title: 'A step test on a heated block',
          at: 1,
          intro: 'Come to the circuit bench. Imani has an aluminum block with a resistor heater and a thermistor, logged once a second. Let’s model it.',
          steps: [
            {
              do: 'Hold the heater at 20% and wait for steady',
              see: 'The trace flattens at 41.0°C. You wait two more minutes to be sure it isn’t still drifting. A test begun on a drift lies.',
            },
            {
              do: 'Step the heater to 40% and keep logging',
              see: 'Nothing for a few seconds, then a smooth rise that slows. After about five minutes it settles at 57.0°C.',
            },
            {
              do: 'Read the gain from the two steady values',
              ask: 'What is K for this block?',
              replies: ['0.8 °C per %', '16 °C per %', '1.25 °C per %'],
              right: 0,
              why: 'Δy = 57.0 − 41.0 = 16°C for Δu = 20%. K = 16 ÷ 20 = 0.8 °C per %.',
            },
            {
              do: 'Find the time it reached 51.1°C, the 63.2% point',
              ask: 'It started to rise at 6 s and passed 51.1°C at 66 s. What is τ?',
              replies: ['66 s', '60 s', '72 s'],
              right: 1,
              why: 'τ is measured from when the output starts to move: 66 − 6 = 60 s. The 6 s before that is the dead time θ.',
            },
          ],
          record: 'Write the block’s model as K e^(−θ s) ÷ (τ s + 1) with your numbers, and say how sure you are of each.',
          after: 'G(s) = 0.8 e^(−6s) ÷ (60s + 1). θ ÷ τ is 0.1, an easy loop. That model is enough to tune it.',
        },
      },
      {
        solve: {
          title: 'Two-point fit',
          prompt: 'After a step, the output reaches 28.3% of its change at 20 s and 63.2% at 44 s. Using τ = 1.5 (t63 − t28) and θ = t63 − τ, what is the dead time θ in seconds?',
          answer: 8,
          unit: 's',
          hints: [
            'First τ: 1.5 × (44 − 20).',
            'τ = 36 s. Then θ = 44 − 36.',
          ],
          solution: 'τ = 1.5 × (44 − 20) = 1.5 × 24 = 36 s. θ = t63 − τ = 44 − 36 = 8 s. So G(s) = K e^(−8s) ÷ (36s + 1).',
          after: 'θ ÷ τ is about 0.22. A friendly loop.',
        },
      },
      {
        note: {
          prompt: 'List the steps of a good step test in your own order, and one mistake you would watch for at each.',
          example: '1) Get the operator’s OK and the limits. 2) Wait for steady. 3) One clean step. 4) Log till settled. 5) Step back and compare.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: one clean step, three numbers. K is the size, θ the delay, τ the speed. And θ ÷ τ tells you how gently to go.' },
    ],
    recap: [
      'A step test in manual gives K = Δy ÷ Δu, the dead time θ, and τ from the start of motion to 63.2% of the change.',
      'Most process loops fit a first-order-plus-dead-time model: K e^(−θs) ÷ (τs + 1).',
      'Smith’s two-point fit: τ = 1.5 (t63 − t28), θ = t63 − τ. It copes better with noise.',
      'Start steady, step once, keep inside safe limits, and repeat in the other direction to check for nonlinearity.',
    ],
    words: [
      { term: 'step test', means: 'a single sudden change in a plant’s input, with the output recorded until it settles' },
      { term: 'dead time', means: 'θ: a pure delay between a change in the input and the first movement of the output' },
      { term: 'FOPDT', means: 'first order plus dead time: the model K e^(−θs) ÷ (τs + 1)' },
      { term: 'process gain', means: 'K: how much the output finally changes per unit change of the input, with units' },
      { term: 'manual mode', means: 'the controller switched off so a person sets the output directly' },
    ],
    homework: {
      deed: 'Step-test a cooling mug of water and fit a first-order model',
      how: '1) Fill a mug with hot tap water (not boiling) and put a kitchen thermometer in it. 2) Note the room temperature. 3) Read the water every minute for 30 minutes into a spreadsheet. 4) The change is from the start temperature toward room temperature: find when 63.2% of that change has happened. That time is τ. 5) Plot your data and your model y = room + (start − room) e^(−t/τ) on one chart and save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ee303-6',
    title: 'Steady-State Error and System Type',
    minutes: 12,
    goals: [
      'Use the final value theorem to find where a stable loop settles',
      'Count a loop’s type and predict its error to a step and a ramp',
      'Check the conditions that make the final value theorem valid',
    ],
    steps: [
      {
        say: 'In lesson 1 a proportional loop left an error. Today you predict that error for any loop and any common input, before you build a thing.',
        board: {
          title: 'EE 303 · Lesson 6: Steady-state error',
          lines: [
            'Final value theorem: y(∞) = lim (s→0) s Y(s)',
            'Loop gain L(s) = C(s) G(s)',
            'System type: integrators in L(s)',
            'Step, ramp: how big is the error at the end?',
          ],
        },
      },
      { say: 'The final value theorem says where a signal ends up: multiply its transform by s and let s go to zero. One rule first: the system must be stable.' },
      { say: 'Apply it to an unstable loop and it hands you a calm, finite answer for a system that is actually running away. It’s the most common misuse.' },
      {
        say: 'For a unity feedback loop, the error is E = R ÷ (1 + L). Feed in a step and a ramp and two constants fall out.',
        board: {
          title: 'Error constants (unity feedback)',
          lines: [
            'Step of size A:  e = A ÷ (1 + Kp),  Kp = L(0)',
            'Ramp of slope A:  e = A ÷ Kv,  Kv = lim s L(s)',
            'Kp here is the position constant, not a PID gain',
            'Both need a stable closed loop',
          ],
        },
      },
      { say: 'Watch the name clash. This Kp is the position error constant, an old textbook name. It has nothing to do with the proportional gain. Read the context.' },
      {
        say: 'The type of a loop is how many pure integrators, poles at s = 0, it holds. Type decides which inputs it can follow with no error.',
        board: {
          title: 'System type',
          lines: [
            'Type 0: step error A ÷ (1 + Kp); ramp error grows',
            'Type 1: step error 0; ramp error A ÷ Kv',
            'Type 2: step and ramp error 0',
            'An integral term in the controller adds one type',
          ],
        },
      },
      {
        check: {
          ask: 'A loop gain is L(s) = 5 ÷ (s + 2), with unity feedback. What is its steady-state error to a unit step?',
          replies: ['0', '1 ÷ 3.5, about 0.29', '0.2', '2.5'],
          right: 1,
          why: 'Type 0. Kp = L(0) = 5 ÷ 2 = 2.5. e = 1 ÷ (1 + 2.5) = 1 ÷ 3.5 = 0.286. No integrator, so some error remains.',
        },
      },
      { say: 'A worked case: a satellite dish tracking a satellite that crosses the sky. Its angle rises like a ramp, so the dish must follow a ramp.' },
      {
        say: 'Say the loop gain is 10 over s times (s + 2). One integrator, the motor turning speed into angle. Type 1.',
        board: {
          title: 'Worked: the tracking dish',
          lines: [
            'L(s) = 10 ÷ (s (s + 2))   →  type 1',
            'Step: zero error',
            'Kv = lim s L(s) = 10 ÷ 2 = 5',
            'Ramp of 0.5 °/s:  e = 0.5 ÷ 5 = 0.1°',
          ],
        },
      },
      { say: 'A tenth of a degree behind, all the way across the sky. If the beam is narrower than that, raise Kv, or add an integral term to make it type 2.' },
      { say: 'This is why nearly every industrial loop carries an integral term. A plant must end at its setpoint, not near it.' },
      { say: 'Now check your own work two ways. Is the closed loop stable? And does the answer make sense: more gain should mean less error, never more.' },
      {
        check: {
          ask: 'You add an integral term to a type 1 loop. What happens to its ramp error, if the loop stays stable?',
          replies: ['It doubles', 'It stays the same', 'It becomes infinite', 'It goes to zero'],
          right: 3,
          why: 'The integral adds a second integrator, making the loop type 2, which follows a ramp with zero error. The price is a harder loop to keep stable.',
        },
      },
      {
        solve: {
          title: 'Ramp error',
          prompt: 'A unity feedback loop has L(s) = 20 ÷ (s (s + 4)) and is stable. The reference is a ramp of slope 2 units per second. What is the steady-state error?',
          answer: 0.4,
          tolerance: 0.005,
          hints: [
            'Kv = lim s L(s) as s → 0. The s cancels the integrator.',
            'Kv = 20 ÷ 4 = 5. Then e = 2 ÷ 5.',
          ],
          solution: 'One integrator, so type 1. Kv = lim s × 20 ÷ (s (s + 4)) = 20 ÷ 4 = 5. e = A ÷ Kv = 2 ÷ 5 = 0.4 units.',
          after: 'Right. Same loop, step input: zero error.',
        },
      },
      {
        solve: {
          title: 'Step error, type 0',
          prompt: 'A stable unity feedback loop has L(s) = 4 (s + 3) ÷ ((s + 1)(s + 6)). What is the steady-state error to a unit step? Give three decimals.',
          answer: 0.333,
          tolerance: 0.003,
          accept: ['1/3'],
          hints: [
            'Kp = L(0): put s = 0 in every factor.',
            'L(0) = 4 × 3 ÷ (1 × 6) = 2. Then e = 1 ÷ (1 + 2).',
          ],
          solution: 'No integrator: type 0. Kp = L(0) = 12 ÷ 6 = 2. e = 1 ÷ (1 + 2) = 0.333. The output settles at two thirds of the step.',
          after: 'A third short. An integral term would take that to zero.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a type 1 loop follow a step with no error, but a type 0 loop can’t?',
          look: ['integrator', 'error', 'zero', 'keeps', 'gain'],
          model: 'A type 0 loop needs an error to produce its output, so some error must remain. A type 1 loop has an integrator that keeps adding up any error and changing the output until the error is zero. So it can hold the output with no error left.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: check stability, count the integrators, then use Kp or Kv. Every integrator in the loop removes one kind of steady error.' },
    ],
    recap: [
      'The final value theorem, y(∞) = lim s Y(s), works only for a stable system.',
      'Type = the number of integrators in L(s). Type 0 leaves a step error, type 1 none, and type 1 follows a ramp with error A ÷ Kv.',
      'Position constant Kp = L(0), step error A ÷ (1 + Kp). Velocity constant Kv = lim s L(s), ramp error A ÷ Kv.',
      'An integral term adds a type, removing one kind of error at some cost to stability.',
    ],
    words: [
      { term: 'final value theorem', means: 'y(∞) = lim s Y(s) as s → 0, valid only if the system is stable' },
      { term: 'system type', means: 'the number of integrators (poles at s = 0) in the loop gain' },
      { term: 'position error constant', means: 'Kp = L(0); the step error is A ÷ (1 + Kp)' },
      { term: 'velocity error constant', means: 'Kv = lim s L(s); the ramp error is A ÷ Kv' },
      { term: 'ramp input', means: 'a reference that rises at a steady rate, like a tracked target crossing the sky' },
    ],
    homework: {
      deed: 'Predict and check the steady error of three loops on one page',
      how: '1) Pick three loops: a home thermostat, cruise control on a hill, and a camera panning to follow a runner. 2) For each say what input it must follow (step or ramp) and whether it has an integrator, so its type. 3) Predict whether its error ends at zero, a fixed amount or growing. 4) In Desmos plot y = 1/(1 + x) for x from 0 to 50: the step error of a type 0 loop as its gain grows. Save the page and the graph.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ee303-7',
    title: 'Root Locus: Watching Poles Move with Gain',
    minutes: 13,
    goals: [
      'Sketch a root locus by hand from a few rules',
      'Pick the gain that gives a chosen damping ratio',
      'Find the gain at which a loop goes unstable, and check it with software',
    ],
    steps: [
      {
        say: 'In lesson 3 you saw gain push poles across the axis. A root locus draws that whole journey at once: every closed-loop pole, for every gain.',
        board: {
          title: 'EE 303 · Lesson 7: Root locus',
          lines: [
            'Closed-loop poles: roots of 1 + K L(s) = 0',
            'As K goes from 0 up, the poles trace paths',
            'A few rules sketch the paths by hand',
            'Then pick K where the poles sit well',
          ],
        },
      },
      { say: 'Write the loop as K times L(s), where L holds the open-loop poles and zeros. The closed-loop poles solve 1 + K L(s) = 0.' },
      {
        say: 'Five rules give you most of a sketch in two minutes. Learn them in this order.',
        board: {
          title: 'Sketching rules',
          lines: [
            'Starts (K = 0) at the open-loop poles',
            'Ends at the zeros, or heads off to infinity',
            'On the real axis: left of an odd count of poles + zeros',
            'Asymptotes: n − m of them, at (2k + 1) × 180° ÷ (n − m)',
            'They meet at (Σ poles − Σ zeros) ÷ (n − m)',
          ],
        },
      },
      { say: 'n is the number of poles, m the number of zeros. Two poles and no zeros means two branches heading off at plus and minus 90 degrees.' },
      {
        say: 'Worked case: L = 1 ÷ (s (s + 4)). The closed loop is s² + 4s + K. Watch the two poles walk.',
        board: {
          title: 'Worked: K ÷ (s (s + 4))',
          lines: [
            'Poles: s = −2 ± √(4 − K)',
            'K = 0: poles at 0 and −4',
            'K = 4: they meet at −2, the breakaway point',
            'K > 4: −2 ± j…, straight up and down',
            'ζ = 0.707 needs ωd = σ = 2:  K = 8',
          ],
        },
      },
      { say: 'Notice the real part never moves past −2. More gain makes this loop ring more, never settle faster. That is a fact the locus shows at a glance.' },
      {
        check: {
          ask: 'An open-loop L(s) has poles at 0, −1 and −5 and no zeros. Which part of the real axis is on the root locus?',
          replies: ['Between −1 and −5 only', 'Between 0 and −1, and to the left of −5', 'Everywhere to the right of 0', 'Nowhere on the real axis'],
          right: 1,
          why: 'Count poles and zeros to the right of a point. Between 0 and −1 there is one: odd, so on the locus. Between −1 and −5 two: even, off. Left of −5 three: on.',
        },
      },
      { say: 'Now a third pole. L = 1 ÷ (s (s + 2)(s + 4)). Three poles, no zeros, so three asymptotes at 60, 180 and 300 degrees.' },
      {
        say: 'The centroid is (0 − 2 − 4) ÷ 3 = −2. Two branches leave the real axis and bend toward the right half-plane. Gain will break this loop.',
        board: {
          title: 'Three poles: where it crosses',
          lines: [
            'Closed loop: s³ + 6s² + 8s + K = 0',
            'Asymptotes at 60°, 180°, 300°, from −2',
            'Breakaway near −0.85 (where dK/ds = 0)',
            'Crosses the jω axis at ω = √8 ≈ 2.83',
            'Routh: stable only for K < 48',
          ],
        },
      },
      { say: 'The crossing comes from putting s = jω into the equation. The real part gives K = 6ω², the imaginary part ω² = 8. So K = 48.' },
      { say: 'Hand sketches go wrong in two ways: miscounting for the real-axis rule, and forgetting a pole at zero. Always list every pole and zero first.' },
      { say: 'Then check with software. In Python, the free control library draws it with rlocus. MATLAB does the same. Your sketch tells you if the plot is sane.' },
      {
        check: {
          ask: 'A loop has four poles and one zero. How many asymptotes head off to infinity?',
          replies: ['Four', 'One', 'Three', 'Five'],
          right: 2,
          why: 'n − m = 4 − 1 = 3. One branch ends at the zero; the other three leave along asymptotes at 60°, 180° and 300°.',
        },
      },
      {
        solve: {
          title: 'Gain for a damping ratio',
          prompt: 'A unity feedback loop has K ÷ (s (s + 6)). Its closed loop is s² + 6s + K. What gain K gives a damping ratio of 0.5?',
          answer: 36,
          hints: [
            'Match s² + 6s + K to s² + 2ζωn s + ωn². So 2ζωn = 6 and ωn² = K.',
            'With ζ = 0.5, ωn = 6. Then K = ωn².',
          ],
          solution: '2ζωn = 6 with ζ = 0.5 gives ωn = 6. K = ωn² = 36. The poles are at −3 ± j5.2, about 16% overshoot.',
          after: 'That is root-locus design: choose where the poles go, then read off the gain.',
        },
      },
      {
        solve: {
          title: 'The edge of stability',
          prompt: 'A loop K ÷ (s (s + 1)(s + 5)) has the closed loop s³ + 6s² + 5s + K. By the Routh test (6 × 5 > K), what is the largest K before it goes unstable?',
          answer: 30,
          hints: [
            'For s³ + a s² + b s + c, stable needs a, b, c > 0 and a × b > c.',
            'a = 6, b = 5, so K must be below 6 × 5.',
          ],
          solution: 'Routh for a cubic: a b > c. 6 × 5 = 30 > K. At K = 30 the poles cross the axis at ω = √5 ≈ 2.24 rad/s; above it the loop oscillates and grows.',
          after: 'A real design keeps well below that edge, often by a factor of two or more.',
        },
      },
      {
        note: {
          prompt: 'Write the five sketching rules in your own words, with a tiny sketch beside each.',
          example: 'Real axis: stand at a point, count poles and zeros to the right. Odd = on the locus.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: the locus starts at poles, ends at zeros or infinity, and shows the one gain that puts the poles where you want them.' },
    ],
    recap: [
      'The root locus traces the closed-loop poles, the roots of 1 + K L(s), as K rises from 0.',
      'It starts at the open-loop poles and ends at zeros or along n − m asymptotes from the centroid.',
      'A point on the real axis is on the locus if an odd number of poles and zeros lie to its right.',
      'Match the closed loop to s² + 2ζωn s + ωn² to pick K; use Routh or s = jω to find where it crosses.',
    ],
    words: [
      { term: 'root locus', means: 'the paths the closed-loop poles follow in the s-plane as a gain rises from zero' },
      { term: 'asymptote', means: 'a straight line a root-locus branch approaches as the gain grows very large' },
      { term: 'centroid', means: 'where the asymptotes meet: (sum of poles − sum of zeros) ÷ (n − m)' },
      { term: 'breakaway point', means: 'where two branches meet on the real axis and leave it as a complex pair' },
      { term: 'Routh test', means: 'a check on a polynomial’s coefficients that tells whether any root lies in the right half-plane' },
    ],
    homework: {
      deed: 'Sketch a root locus by hand, then check it in Python',
      how: '1) On paper, sketch the root locus of K ÷ (s (s + 2)(s + 4)): mark the poles, the real-axis parts, the asymptotes from −2 and the crossing at K = 48. 2) Open a free Google Colab notebook. Run `!pip install control`, then `import control as ct`, `G = ct.tf([1], [1, 6, 8, 0])`, `ct.root_locus_plot(G)`. 3) Compare. Photograph your sketch beside a screenshot of the plot and save both.',
      link: 'https://python-control.readthedocs.io/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ee303-8',
    title: 'Bode Plots, Gain Margin and Phase Margin',
    minutes: 14,
    goals: [
      'Read gain and phase crossover from a Bode plot',
      'Compute phase margin and gain margin, and say what they promise',
      'Show how dead time eats phase margin',
    ],
    steps: [
      {
        say: 'Root locus works on poles. Industry also leans hard on the frequency view, because you can measure it on real hardware without a model.',
        board: {
          title: 'EE 303 · Lesson 8: Margins',
          lines: [
            'Bode plot: |L(jω)| in dB and ∠L(jω) against ω',
            'Gain crossover ωc: where |L| = 1 (0 dB)',
            'Phase margin: 180° + ∠L at ωc',
            'Gain margin: 1 ÷ |L| where the phase is −180°',
          ],
        },
      },
      { say: 'You met frequency response in Signals and Systems. Here we plot the open loop L = C G, and read off how close the closed loop is to trouble.' },
      { say: 'The danger point is a loop gain of exactly −1: magnitude one, phase −180 degrees. There a signal goes round the loop and comes back to feed itself.' },
      {
        say: 'Margins measure your distance from that point, in two directions.',
        board: {
          title: 'The two margins',
          lines: [
            'PM: how much more phase lag before instability',
            'GM: how much more gain before instability',
            'GM in dB = 20 log₁₀ (1 ÷ |L| at −180°)',
            'Common targets: PM 45–60°, GM at least 6 dB',
          ],
        },
      },
      { say: 'Phase margin also hints at the step response. For many loops, the damping ratio is roughly the phase margin in degrees divided by 100.' },
      {
        say: 'A worked case: L = 10 ÷ (s (s + 1)). Find where the magnitude drops to one, then read the phase there.',
        board: {
          title: 'Worked: 10 ÷ (s (s + 1))',
          lines: [
            '|L| = 10 ÷ (ω √(ω² + 1)) = 1  →  ω ≈ 3.08',
            '∠L = −90° − atan(3.08) = −162°',
            'PM = 180° − 162° = 18°',
            'ζ ≈ 0.18: about 60% overshoot',
          ],
        },
      },
      { say: 'Eighteen degrees is thin. The loop is stable, but it rings hard and a little extra lag would tip it over. You would cut the gain or add phase lead.' },
      { say: 'Phase lead means a compensator that adds phase near crossover. The D term of a PID does the same job, which is why it calms ringing.' },
      {
        check: {
          ask: 'At the gain crossover, a loop’s phase is −135°. What is its phase margin?',
          replies: ['135°', '−45°', '45°', '315°'],
          right: 2,
          why: 'PM = 180° + ∠L(jωc) = 180° − 135° = 45°. A healthy margin: about ζ = 0.45, modest overshoot.',
        },
      },
      {
        say: 'Now dead time. A delay θ leaves the magnitude alone, but it subtracts ωθ radians of phase. At the crossover, that comes straight off your margin.',
        board: {
          title: 'Dead time eats phase',
          lines: [
            'e^(−jωθ): magnitude 1, phase −ωθ radians',
            'Lost margin at ωc = ωc × θ × 180 ÷ π degrees',
            'Faster loop (higher ωc) loses more',
            'Why delay limits how fast any loop can be',
          ],
        },
      },
      { say: 'That is the reason behind lesson 5’s rule. When θ ÷ τ is large, you must keep the crossover low, so the loop is slow by necessity.' },
      {
        check: {
          ask: 'You add a pure time delay to a loop. What happens on its Bode plot?',
          replies: ['The magnitude drops and the phase stays the same', 'The phase lags more at every frequency; the magnitude is unchanged', 'Both shift up by 6 dB', 'Nothing changes below 1 rad/s'],
          right: 1,
          why: 'A delay has magnitude 1 at every frequency, so the magnitude plot is untouched. Its phase is −ωθ, growing with frequency, so it bites hardest near crossover.',
        },
      },
      {
        lab: {
          title: 'Measuring a frequency response',
          at: 1,
          intro: 'Back to the circuit bench. An RC low-pass, 1.59 kΩ and 100 nF, corner near 1 kHz. A signal generator in, both traces on the scope.',
          steps: [
            {
              do: 'Set the generator to 100 Hz and compare the traces',
              see: 'Output and input are almost the same height, ratio about 0.995. The output lags by a sliver, about 6 degrees.',
            },
            {
              do: 'Raise it to 1 kHz, the corner',
              ask: 'What should the gain and phase be at the corner frequency?',
              replies: ['About 0.707 (−3 dB) and −45°', 'About 0.5 and −90°', 'About 1 and 0°'],
              right: 0,
              why: 'At the corner of a first-order low-pass, |G| = 1 ÷ √2 = 0.707, which is −3 dB, and the phase is exactly −45°.',
            },
            {
              do: 'Raise it to 10 kHz',
              see: 'The output has shrunk to about a tenth, −20 dB, and lags by about 84 degrees. Ten times the frequency, a tenth the gain: −20 dB a decade.',
            },
            {
              do: 'Plot the three points on log paper',
              ask: 'Where would the phase settle at very high frequency?',
              replies: ['0°', '−90°', '−180°'],
              right: 1,
              why: 'One pole gives at most 90 degrees of lag. That is why a single first-order plant under P control can never be driven unstable by gain alone.',
            },
          ],
          record: 'Sketch the Bode plot you measured: three magnitude points and three phase points, and mark the corner.',
          after: 'Engineers do exactly this on real plants with a sine test, when there is no model to trust.',
        },
      },
      { say: 'Margins are also robustness. They say how far the real plant may drift from your model, in gain or in lag, before the loop breaks.' },
      {
        solve: {
          title: 'A delay’s cost',
          prompt: 'A loop crosses over at ωc = 2 rad/s with a phase margin of 50°. A 0.2 s delay is added. What is the new phase margin, in degrees? Use one decimal.',
          answer: 27.1,
          tolerance: 0.3,
          unit: '°',
          hints: [
            'Lost phase = ωc × θ radians = 2 × 0.2 = 0.4 rad.',
            '0.4 rad × 180 ÷ π = 22.9°. Subtract from 50°.',
          ],
          solution: 'The delay leaves |L| alone, so ωc stays 2 rad/s. Lost phase = 2 × 0.2 = 0.4 rad = 22.9°. New PM = 50 − 22.9 = 27.1°.',
          after: 'From comfortable to ringing, from a fifth of a second of delay.',
        },
      },
      {
        solve: {
          title: 'Gain margin in decibels',
          prompt: 'Where a loop’s phase reaches −180°, its magnitude |L| is 0.25. What is the gain margin in dB?',
          answer: 12,
          tolerance: 0.1,
          unit: 'dB',
          hints: [
            'GM = 1 ÷ |L| = 1 ÷ 0.25 = 4 as a ratio.',
            'In dB: 20 log₁₀ 4.',
          ],
          solution: 'GM = 1 ÷ 0.25 = 4. In decibels, 20 × log₁₀ 4 = 20 × 0.602 = 12.0 dB. The gain could rise four times before the loop goes unstable.',
          after: 'Twelve dB is a comfortable gain margin.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does dead time limit how fast a feedback loop can be made?',
          look: ['phase', 'delay', 'crossover', 'margin', 'frequency'],
          model: 'Dead time adds phase lag that grows with frequency, ωθ, without lowering the gain. A faster loop has a higher crossover frequency, so the delay takes more phase there and the margin shrinks. Past some speed there is no margin left, so the loop must stay slow.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: read the phase where the gain is one, and the gain where the phase is −180. Margins are your distance from oscillation.' },
    ],
    recap: [
      'Phase margin = 180° + ∠L at the gain crossover; gain margin = 1 ÷ |L| where the phase is −180°, often in dB.',
      'Common targets are PM 45–60° and GM of at least 6 dB. The damping ratio is roughly PM ÷ 100.',
      'Dead time leaves the magnitude alone but subtracts ωθ of phase, so it limits how fast a loop can be.',
      'A frequency response can be measured on real hardware with a sine test, no model needed.',
    ],
    words: [
      { term: 'Bode plot', means: 'a system’s gain in dB and phase in degrees, plotted against frequency on a log scale' },
      { term: 'gain crossover', means: 'the frequency where the loop gain’s magnitude is 1, or 0 dB' },
      { term: 'phase margin', means: '180° plus the loop’s phase at gain crossover: extra lag the loop can take before it oscillates' },
      { term: 'gain margin', means: 'how many times, or dB, the loop gain could rise before the loop goes unstable' },
      { term: 'decibel', means: 'a log measure of a ratio: 20 log₁₀ of an amplitude ratio' },
    ],
    homework: {
      deed: 'Find a loop’s margins in Python, with and without a delay',
      how: '1) In a free Google Colab notebook run `!pip install control`, then `import control as ct`. 2) `L = ct.tf([10], [1, 1, 0])`, then `ct.bode_plot(L)` and `print(ct.stability_margins(L))`. Check the phase margin is about 18°. 3) Add a 0.1 s delay with `d = ct.tf(*ct.pade(0.1, 3))` and repeat for `L * d`. 4) Write two sentences on what the delay did. Save the notebook.',
      link: 'https://python-control.readthedocs.io/',
    },
  },

  // ═════════════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ee303-9',
    title: 'On the Plant Floor: Fixing a Cycling Loop',
    minutes: 14,
    goals: [
      'Read a controller faceplate and trend the way plant staff do',
      'Check the valve and the sensor before touching the tuning',
      'Tune a PI loop from a step test with the lambda method',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. A real kind of request: a dairy’s pasteurizer hot-water loop has been cycling for a week. The manager wants it fixed.',
        board: {
          title: 'EE 303 · Lesson 9: A cycling loop',
          lines: [
            'The request: “TIC-101 swings ±3°C. Fix it.”',
            'Read the faceplate and the trend',
            'Check the hardware first',
            'Step test, then lambda tuning',
          ],
        },
      },
      { say: 'Plants run their loops on a PLC or a DCS, a distributed control system. Each loop has a faceplate on the operator’s screen and a trend behind it.' },
      {
        say: 'The tag tells you what the loop is, by the ISA-5.1 naming used across industry. Learn the faceplate’s three numbers and its modes.',
        board: {
          title: 'Reading the faceplate',
          lines: [
            'TIC-101: Temperature Indicating Controller, loop 101',
            'PV: process value, what the sensor reads',
            'SP: setpoint;  OP (or CV): output to the valve',
            'Modes: Manual, Auto, Cascade',
          ],
        },
      },
      { say: 'Before you touch a gain, ask the operators. When did it start? Did anything change? Operators know their loops better than any model.' },
      { say: 'Here is the hard truth of the trade: most badly behaved loops are hardware, not tuning. A sticking valve or a failing sensor won’t be tuned away.' },
      {
        say: 'Stiction is the classic. The valve stem sticks, then jumps. The trend shows a sawtooth output and a square-ish PV, cycling at a steady period.',
        board: {
          title: 'Check the hardware first',
          lines: [
            'Valve stiction: sawtooth OP, square PV',
            'Oversized valve: tiny moves make big changes',
            'Noisy or slow sensor: a ragged PV',
            'Test: in manual, move OP in 0.5% steps',
          ],
        },
      },
      {
        check: {
          ask: 'A loop cycles steadily. Its output trend is a sawtooth and its PV jumps in steps. What should you suspect first?',
          replies: ['The gain is too low', 'The setpoint is wrong', 'A sticking valve', 'The derivative is too large'],
          right: 2,
          why: 'A sawtooth output with a stepping PV is the fingerprint of stiction. The integral winds until the stem breaks free, overshoots, and winds back. That is maintenance, not tuning.',
        },
      },
      {
        lab: {
          title: 'Finding a sticky valve',
          at: 0,
          intro: 'Come to the demonstration table. A water loop with a control valve, a flow meter and a faceplate. It cycles. Let’s find out why.',
          steps: [
            {
              do: 'Switch the controller to Manual',
              see: 'The output freezes at 42%. The cycling stops at once. The loop itself was causing the swing, not something outside it.',
            },
            {
              do: 'Raise the output 0.5%, then another 0.5%',
              see: 'The flow doesn’t move at all. On the third step the flow jumps at once, far more than half a percent’s worth.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right next step?',
              replies: ['Raise the integral gain', 'Report the valve for maintenance and hold the loop in Manual', 'Lower the setpoint'],
              right: 1,
              why: 'The valve needs a 1.5% push to break free. No tuning fixes that. A work order goes in, and a gentler tuning or Manual holds it until the valve is repaired.',
            },
          ],
          record: 'In your own words: how did the manual test separate a hardware fault from a tuning fault?',
          after: 'Good engineers find this in ten minutes. Others retune for a week.',
        },
      },
      { say: 'Say the valve and sensor check out. Now the step test from lesson 5, done with the operator’s OK: a small step in Manual, inside safe limits.' },
      {
        say: 'With K, τ and θ, lambda tuning gives a PI controller in one line. You choose λ, the closed-loop time constant you want.',
        board: {
          title: 'Lambda (IMC) tuning for PI',
          lines: [
            'Kc = τ ÷ (K (λ + θ))',
            'Ti = τ',
            'λ = 1 to 3 × τ: smooth and robust',
            'Never choose λ smaller than θ',
            'Bigger λ: slower, but safe if the model is off',
          ],
        },
      },
      { say: 'Lambda tuning is popular in plants because it aims for a smooth response with no overshoot, and you can say plainly how fast the loop will be.' },
      { say: 'One trap: units. Many controllers want gain as percent output per percent of the sensor’s span, and some ask for proportional band, 100 ÷ Kc.' },
      {
        check: {
          ask: 'Why do plant engineers often pick λ bigger than τ rather than as small as possible?',
          replies: ['It makes the loop overshoot more', 'It removes the need for a sensor', 'It makes the loop robust to model errors and valve wear', 'It makes the dead time shorter'],
          right: 2,
          why: 'A slower, gentler loop keeps its margins if the gain or dead time changes with load, season or wear. Plants value a loop that is never in trouble over one that is fastest.',
        },
      },
      {
        solve: {
          title: 'Lambda tuning',
          prompt: 'A step test gives K = 2 °C per %, τ = 60 s and θ = 10 s. Using λ = 60 s, what is the controller gain Kc = τ ÷ (K (λ + θ)) in % per °C? Two decimals.',
          answer: 0.43,
          tolerance: 0.005,
          unit: '% per °C',
          hints: [
            'λ + θ = 60 + 10 = 70 s.',
            'Kc = 60 ÷ (2 × 70) = 60 ÷ 140.',
          ],
          solution: 'Kc = τ ÷ (K (λ + θ)) = 60 ÷ (2 × 70) = 60 ÷ 140 = 0.43 % per °C. Ti = τ = 60 s. The loop should settle a step in about 4λ, four minutes, with no overshoot.',
          after: 'Write down the old gains before you enter the new ones. Always.',
        },
      },
      { say: 'Last, tell people. A short note to the operators and the manager: what you found, what you changed, what to watch. Lesson 12 covers that note.' },
      {
        explain: {
          ask: 'In your own words: why check the valve and sensor before retuning a loop that cycles?',
          look: ['valve', 'sensor', 'stiction', 'manual', 'tuning'],
          model: 'Most loops that cycle have a hardware cause, like a sticking valve or a bad sensor. Tuning can’t fix that; it only hides it or makes it worse. A quick test in Manual shows whether the valve moves cleanly before you spend time on gains.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: ask the operators, test the hardware in Manual, then step-test and tune with λ. And record the old settings first.' },
    ],
    recap: [
      'Plants run loops on a PLC or DCS; the faceplate shows PV, SP and OP, and the mode: Manual, Auto or Cascade.',
      'Most cycling loops are hardware. Stiction shows a sawtooth output and a stepping PV; test the valve in Manual.',
      'Lambda tuning for PI: Kc = τ ÷ (K (λ + θ)), Ti = τ, with λ of 1 to 3 τ for a robust loop.',
      'Agree any test with the operators, stay in safe limits, and record the old tuning before changing it.',
    ],
    words: [
      { term: 'DCS', means: 'distributed control system: the computers and screens that run a plant’s control loops' },
      { term: 'faceplate', means: 'a loop’s small display on the operator screen: PV, SP, OP and mode' },
      { term: 'process value', means: 'PV: the measured value of the controlled variable' },
      { term: 'stiction', means: 'static friction in a valve that makes it stick and then jump, causing cycling' },
      { term: 'lambda tuning', means: 'a PI tuning method that sets the closed-loop time constant λ: Kc = τ ÷ (K (λ + θ)), Ti = τ' },
      { term: 'proportional band', means: 'an older way to state controller gain: 100 ÷ Kc, in percent' },
    ],
    homework: {
      deed: 'Write a one-page loop troubleshooting checklist for a technician',
      how: '1) Open a document titled “Before you retune a loop”. 2) Write ten checks in order: talk to the operators, read the trend, test the valve in Manual in small steps, check the sensor, run a step test, record old gains, and so on. 3) For each, one line on what a bad result looks like. 4) Add the lambda formula at the foot. Save it as a PDF.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ee303-10',
    title: 'Digital Control: PID in Firmware',
    minutes: 13,
    goals: [
      'Choose a sample rate for a digital control loop',
      'Write a discrete PID update that avoids derivative kick and windup',
      'Name the timing and noise mistakes that break real firmware',
    ],
    steps: [
      {
        say: 'Today’s case: a 3D-printer company. Its hotend overshoots 15°C on warm-up and the plastic scorches. The fix lives in firmware, the code on the chip.',
        board: {
          title: 'EE 303 · Lesson 10: PID in firmware',
          lines: [
            'The plant: a heater block and a thermistor',
            'The controller: a loop on a microcontroller',
            'Sample time, derivative kick, windup, noise',
            'Real firmware runs this every few milliseconds',
          ],
        },
      },
      { say: 'You saw the discrete PID in lesson 4. Real code adds four things that textbooks skip, and each one has burned a real product.' },
      {
        say: 'First, the sample time. Sample far faster than the loop moves: about ten to twenty samples per closed-loop rise time is a common rule.',
        board: {
          title: 'Choosing a sample time',
          lines: [
            'About 10–20 samples per closed-loop rise time',
            'Too slow: adds delay, eats phase margin',
            'Much too fast: derivative gets noisy',
            'Run on a timer, not after a delay()',
          ],
        },
      },
      { say: 'Timing must be steady. A loop that runs “whenever the code gets round to it” has a changing dt, and the I and D terms quietly go wrong.' },
      {
        say: 'Second, derivative kick. A setpoint step makes the error jump, so de/dt is huge for one sample. Take the derivative of the measurement instead.',
        board: {
          title: 'Firmware fixes',
          lines: [
            'D on measurement: D = −(y − y_prev) ÷ dt',
            'Filter D: a low-pass on it, cutting the noise',
            'Clamp u to its limits; stop I while clamped',
            'Fixed dt from a hardware timer',
          ],
        },
      },
      { say: 'The derivative of the measurement equals the derivative of the error, except when the setpoint jumps. So you lose the spike and keep the damping.' },
      {
        check: {
          ask: 'Firmware computes D from the error. Every setpoint change makes the output spike for one sample. What is the standard fix?',
          replies: ['Raise the sample time', 'Take the derivative of the measurement instead of the error', 'Remove the integral term', 'Use a bigger heater'],
          right: 1,
          why: 'With a constant setpoint, d(r − y)/dt = −dy/dt. Using −dy/dt gives the same damping but no spike when r jumps. This is called derivative on measurement.',
        },
      },
      { say: 'Third, windup, from lesson 4. A heater has a hard limit, 100% duty. Clamp the output, and freeze the integral while it is clamped.' },
      { say: 'The hotend’s 15° overshoot was this. During warm-up the heater sat at 100% for a minute and the integral grew the whole time.' },
      { say: 'Fourth, noise. A thermistor read through a converter flickers by a count or two. Filter the derivative, or the heater chatters.' },
      { say: 'Many printers run open-source firmware such as Marlin. Its autotune, M303, cycles the heater and computes PID gains, a cousin of Ziegler–Nichols.' },
      {
        say: 'Here is one update worked through, the very arithmetic the chip does each sample.',
        board: {
          title: 'One update, worked',
          lines: [
            'Kp = 2, Ki = 0.5, Kd = 0.1, dt = 0.1 s',
            'e_prev = 4, e = 3, I_prev = 10',
            'I = 10 + 3 × 0.1 = 10.3',
            'D = (3 − 4) ÷ 0.1 = −10',
            'u = 2 × 3 + 0.5 × 10.3 + 0.1 × (−10) = 10.15',
          ],
        },
      },
      {
        check: {
          ask: 'A loop’s closed-loop rise time is about 2 s. Which sample time fits the common rule?',
          replies: ['0.1 to 0.2 s', '2 s', '10 s', '0.0001 s'],
          right: 0,
          why: 'Ten to twenty samples per 2 s rise is a sample every 0.1 to 0.2 s. At 2 s the loop sees one sample per rise. At 0.1 ms the derivative turns to noise for no gain.',
        },
      },
      {
        lab: {
          title: 'A motor speed loop on a microcontroller',
          at: 1,
          intro: 'To the circuit bench. Imani has a small DC motor with an encoder, run by a microcontroller PID loop. We’ll break it three ways, safely.',
          steps: [
            {
              do: 'Step the speed setpoint with D computed on the error',
              see: 'The PWM output spikes to 100% for one sample at the step, and the motor gives a jerk. That is derivative kick.',
            },
            {
              do: 'Switch to D on measurement and step again',
              see: 'No spike. The response is just as damped, and the motor eases up to speed smoothly.',
            },
            {
              do: 'Slow the loop from 1 kHz to 10 Hz',
              ask: 'What happens to the speed response?',
              replies: ['It rings and overshoots more', 'Nothing changes', 'It settles faster'],
              right: 0,
              why: 'A slow sample rate adds about half a sample of delay, 50 ms here. That lag eats phase margin, and the same gains now ring.',
            },
          ],
          record: 'Write the three faults you saw and the fix for each, in one line apiece.',
          after: 'Every embedded engineer who writes a control loop learns these. Now you have seen them with your own eyes.',
        },
      },
      {
        solve: {
          title: 'One PID update',
          prompt: 'Kp = 2, Ki = 0.5, Kd = 0.1, dt = 0.1 s. Last error 4, this error 3, the integral was 10. With I = I + e dt and D = (e − e_prev) ÷ dt, what is u?',
          answer: 10.15,
          tolerance: 0.01,
          hints: [
            'I = 10 + 3 × 0.1 = 10.3, and D = (3 − 4) ÷ 0.1 = −10.',
            'u = 2 × 3 + 0.5 × 10.3 + 0.1 × (−10).',
          ],
          solution: 'I = 10 + 0.3 = 10.3. D = −1 ÷ 0.1 = −10. u = Kp e + Ki I + Kd D = 6 + 5.15 − 1 = 10.15.',
          after: 'That is all a PID does, thousands of times a second.',
        },
      },
      {
        note: {
          prompt: 'Write the four firmware fixes from today as a checklist you would give a new embedded engineer.',
          example: '1) Fixed dt from a timer. 2) D on measurement, filtered. 3) Clamp u and freeze I. 4) …',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: steady timing, derivative on measurement with a filter, a clamp that freezes the integral, and a sample rate the loop can live with.' },
    ],
    recap: [
      'Sample about 10–20 times per closed-loop rise time, from a hardware timer so dt is steady.',
      'Derivative on measurement, D = −dy/dt, damps the same as on error but gives no kick at a setpoint step.',
      'Clamp the output to the actuator’s limits and stop integrating while clamped.',
      'Filter the derivative: sensor noise times a big derivative gain makes the actuator chatter.',
    ],
    words: [
      { term: 'firmware', means: 'the program stored on a device’s microcontroller that runs its control loops' },
      { term: 'sample time', means: 'the fixed interval between a digital controller’s updates' },
      { term: 'derivative kick', means: 'a one-sample spike in the output when the setpoint jumps and D is taken from the error' },
      { term: 'derivative on measurement', means: 'computing D from −dy/dt instead of de/dt to avoid derivative kick' },
      { term: 'PWM', means: 'pulse-width modulation: setting average power by switching fully on and off at a varying duty' },
      { term: 'autotune', means: 'a routine that tests the plant, often by relay cycling, and computes PID gains from the result' },
    ],
    homework: {
      deed: 'Read the “Improving the Beginner’s PID” series and annotate the fixes',
      how: '1) Read Brett Beauregard’s free blog series, “Improving the Beginner’s PID”, linked from his Arduino PID library’s page below. 2) Write the beginner’s PID as five lines of pseudocode. 3) Beside it, mark where each fix goes: sample time, derivative kick, tuning changes, windup, on/off, initialization, direction. 4) Write one sentence on which fix you think matters most for a heater, and why. Save it.',
      link: 'https://github.com/br3ttb/Arduino-PID-Library',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ee303-11',
    title: 'Cascade and Feedforward: Beating Disturbances',
    minutes: 13,
    goals: [
      'Say when a cascade loop helps and how to commission one',
      'Size a static feedforward gain from two step tests',
      'Explain why feedforward always keeps a feedback trim',
    ],
    steps: [
      {
        say: 'Today’s case: a chemical plant’s jacketed reactor. Its temperature wanders every time the cooling-water pressure dips or the feed rate changes.',
        board: {
          title: 'EE 303 · Lesson 11: Two loop structures',
          lines: [
            'Cascade: an inner loop handles a fast disturbance',
            'Feedforward: measure a disturbance, act before it hits',
            'Both are used in nearly every large plant',
            'Both still need a feedback loop on top',
          ],
        },
      },
      { say: 'A single temperature loop sees a water-pressure dip only after the reactor has warmed, minutes later. By then the damage to the batch is done.' },
      {
        say: 'Cascade fixes it with two loops nested. The inner loop holds the cooling flow. The outer loop holds temperature by moving the inner loop’s setpoint.',
        board: {
          title: 'Cascade control',
          lines: [
            'Outer (master): TIC → sets the SP of …',
            'Inner (slave): FIC → moves the valve',
            'Inner must be 3–5 times faster than outer',
            'Tune inner first, in Auto; then outer',
            'Inner runs in Cascade mode: its SP comes from TIC',
          ],
        },
      },
      { say: 'Now the pressure dip changes the flow, the flow loop corrects it in seconds, and the reactor never feels it. The fast loop eats the fast disturbance.' },
      { say: 'Commissioning order matters. Inner loop first, tuned on its own. Then put it in cascade mode and step-test the outer loop through it.' },
      {
        check: {
          ask: 'Why must the inner loop of a cascade be much faster than the outer loop?',
          replies: ['So the outer loop sees it as a quick, simple part of its plant', 'So it uses less energy', 'So it can run without a sensor', 'So the outer loop can be removed'],
          right: 0,
          why: 'If the inner loop settles 3–5 times faster, the outer loop can treat it as nearly instant. If they are close in speed, they fight each other and the pair can oscillate.',
        },
      },
      { say: 'Feedforward is the other tool. If you can measure a disturbance, like the feed rate, you can act on it before the temperature moves at all.' },
      {
        say: 'The simplest is a static feedforward gain, from two step tests: how the disturbance moves the output, and how your actuator does.',
        board: {
          title: 'Static feedforward',
          lines: [
            'Disturbance gain Kdist: output change per unit of d',
            'Process gain Kproc: output change per unit of u',
            'Feedforward: Δu = −(Kdist ÷ Kproc) × Δd',
            'Add it to the feedback controller’s output',
          ],
        },
      },
      { say: 'Feedforward is never perfect. The model is off a little, and unmeasured disturbances remain. So feedback always stays on top, trimming what is left.' },
      { say: 'You have one at home if you have a modern boiler. Outdoor reset raises the water temperature as the outdoor air cools: feedforward from the weather.' },
      {
        say: 'A worked case on the reactor, with numbers you could get from two step tests.',
        board: {
          title: 'Worked: feed-rate feedforward',
          lines: [
            'Feed +1 kg/min → temperature −0.5°C  (Kdist = −0.5)',
            'Cooling valve +1% → temperature −2°C  (Kproc = −2)',
            'Δu = −(−0.5 ÷ −2) Δd = −0.25% per kg/min',
            'Feed rises 8 kg/min → close the cooling valve 2%',
          ],
        },
      },
      { say: 'If the disturbance and the actuator act at different speeds, a lead-lag block fixes the timing. Start static; add the dynamics only if the trend asks.' },
      {
        check: {
          ask: 'A plant has good feedforward from feed rate. Why keep the feedback loop?',
          replies: ['Feedback is required by law', 'Feedforward only works at night', 'To correct model errors and disturbances that are not measured', 'To make the loop slower'],
          right: 2,
          why: 'Feedforward acts only on what it measures, through a model that is never exact. Feedback sees the real output and cleans up whatever is left over.',
        },
      },
      {
        solve: {
          title: 'A feedforward move',
          prompt: 'Feed +1 kg/min lowers the temperature 0.5°C. Opening the cooling valve 1% lowers it 2°C. Using Δu = −(Kdist ÷ Kproc) Δd, by how many % should feedforward close the cooling valve when the feed rises 8 kg/min?',
          answer: 2,
          unit: '%',
          hints: [
            'Kdist = −0.5 °C per kg/min and Kproc = −2 °C per %. Both signs are negative.',
            '−(−0.5 ÷ −2) = −0.25 % per kg/min. Times 8.',
          ],
          solution: 'Feedforward gain = −(Kdist ÷ Kproc) = −(−0.5 ÷ −2) = −0.25 % per kg/min. Δu = −0.25 × 8 = −2%: close the valve 2%. The extra feed cools by 8 × 0.5 = 4°C; 2% less cooling water gives back 2 × 2 = 4°C.',
          after: 'The temperature barely moves, and feedback mops up the rest.',
        },
      },
      {
        solve: {
          title: 'How fast must the inner loop be?',
          prompt: 'An outer temperature loop has a closed-loop time constant of 50 s. If the inner flow loop must be at least 5 times faster, what is the largest inner time constant allowed, in seconds?',
          answer: 10,
          unit: 's',
          hints: [
            'Five times faster means a time constant five times smaller.',
            '50 ÷ 5.',
          ],
          solution: 'Faster by a factor of 5 means τ_inner ≤ τ_outer ÷ 5 = 50 ÷ 5 = 10 s. Flow loops usually settle in a few seconds, so this is easy to meet.',
          after: 'That is why flow is the favorite inner loop: it is fast by nature.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do cascade and feedforward each deal with a disturbance, and how are they different?',
          look: ['inner', 'measure', 'before', 'feedback', 'disturbance'],
          model: 'Cascade puts a fast inner loop around the part where the disturbance enters, so it is corrected before the main variable feels it. Feedforward measures the disturbance itself and acts at once through a model. Cascade still waits for an error in the inner loop; feedforward does not.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: a fast inner loop for a fast disturbance, feedforward for one you can measure, and feedback on top of both, always.' },
    ],
    recap: [
      'Cascade nests a fast inner loop under a slow outer one; the outer sets the inner’s setpoint. Inner 3–5 times faster.',
      'Commission a cascade inner first, then outer, with the inner in Cascade mode.',
      'Static feedforward: Δu = −(Kdist ÷ Kproc) Δd, added to the feedback output.',
      'Feedforward acts before the error appears but is never exact, so feedback always trims what is left.',
    ],
    words: [
      { term: 'cascade control', means: 'two nested loops: an outer loop sets the setpoint of a faster inner loop' },
      { term: 'master loop', means: 'the outer loop of a cascade, holding the main variable' },
      { term: 'slave loop', means: 'the inner loop of a cascade, also called the secondary loop' },
      { term: 'feedforward', means: 'acting on a measured disturbance before it changes the output' },
      { term: 'lead-lag', means: 'a block that shapes the timing of a feedforward signal to match the plant' },
      { term: 'outdoor reset', means: 'a boiler control that sets water temperature from the outdoor air temperature' },
    ],
    homework: {
      deed: 'Draw a cascade and a feedforward loop for a system you use',
      how: '1) Pick a system: a home heating boiler, a car’s climate control, or a shower that keeps steady when someone flushes. 2) Draw its block diagram with a cascade: name the inner and outer variables. 3) Draw a feedforward from one disturbance you could measure. 4) Under each, one line on why it helps. Photograph or save the page.',
      link: 'https://www.energy.gov/energysaver/furnaces-and-boilers',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ee303-12',
    title: 'Safety, Testing and the Handoff Note',
    minutes: 13,
    goals: [
      'Tell a basic control loop from a safety system, and why they are kept apart',
      'Follow a safe order for testing a change on a live process',
      'Write a handoff note that someone can act on',
    ],
    steps: [
      {
        say: 'A control loop that fails can hurt people. Today: how plants keep control and safety apart, how changes are tested, and how they are told.',
        board: {
          title: 'EE 303 · Lesson 12: Safe changes',
          lines: [
            'Basic control versus the safety system',
            'Fail-safe: what happens when power or air is lost',
            'Management of change and lockout/tagout',
            'The handoff note',
          ],
        },
      },
      { say: 'Your PID loops are the basic process control system, the BPCS. It keeps things on target. It is not what stops a disaster.' },
      {
        say: 'That job belongs to a separate safety instrumented system: its own sensors, logic and valves. Its standard is IEC 61511, ANSI/ISA-61511 in the U.S.',
        board: {
          title: 'Two layers, kept apart',
          lines: [
            'BPCS: holds the setpoint; tuned and changed often',
            'SIS: trips the process to safe when a limit is hit',
            'Separate sensors, logic and final elements',
            'A tuning change must never touch the SIS',
          ],
        },
      },
      { say: 'Why separate? If one sensor fails and both systems use it, the loop goes wrong and the safety trip is blind at the same moment.' },
      {
        say: 'Next, fail-safe action. Ask what each valve does when it loses air or power, and make that the safe state.',
        board: {
          title: 'Fail-safe action',
          lines: [
            'Air-to-open valve: fails closed on lost air',
            'Air-to-close valve: fails open',
            'Steam to a heater: usually fail closed',
            'Cooling water to a reactor: usually fail open',
          ],
        },
      },
      {
        check: {
          ask: 'A reactor’s cooling-water valve must stay open if the instrument air fails. Which valve do you choose?',
          replies: ['Air-to-open, so it fails closed', 'Air-to-close, so it fails open', 'Either; it makes no difference', 'A manual valve with no actuator'],
          right: 1,
          why: 'An air-to-close valve is held shut by air and springs open without it. Losing air then gives full cooling, the safe state for a reactor that can run away.',
        },
      },
      { say: 'Changes follow a written process. Many U.S. plants that handle hazardous chemicals must use management of change, under OSHA’s process safety rule.' },
      { say: 'Anyone working on equipment locks and tags out its energy first, under OSHA’s lockout/tagout rule. A retune is done from the screen.' },
      {
        say: 'A safe order for testing a tuning change on a live process:',
        board: {
          title: 'Testing a change',
          lines: [
            '1. Try it in simulation on your step-test model',
            '2. Get approval, and tell the operators when',
            '3. Record as-found settings; enter the new ones',
            '4. Small setpoint step, operator watching',
            '5. Record as-left settings and the result',
          ],
        },
      },
      { say: 'Choose a quiet time: not mid-batch, not at a product change. And agree beforehand what result means “put it back”.' },
      {
        check: {
          ask: 'Before entering new tuning on a live loop, what must you write down first?',
          replies: ['The as-found settings, so you can put them back', 'The operator’s home address', 'The weather', 'Nothing; the system remembers'],
          right: 0,
          why: 'As-found values let anyone restore the loop if the change misbehaves at 3 a.m. Many controllers keep no history of tuning changes.',
        },
      },
      { say: 'Last, the note. The operators and your manager need to know what you found, what you changed, what happened and what to do if it goes wrong.' },
      { say: 'Keep it short. Put the result first, the numbers plainly, and the way back in one line. A note nobody can act on at 3 a.m. is no note at all.' },
      {
        code: {
          title: 'The handoff email',
          kind: 'write',
          prompt: 'Write the email to the shift supervisor after retuning the pasteurizer loop TIC-101 in lesson 9: what you found, the old and new settings, the result with numbers, what to watch, and how to roll back.',
          starter: 'Subject: TIC-101 retuned\n\nHi,\n\n',
          tests: [
            { name: 'Between 100 and 220 words', words: [100, 220] },
            { name: 'At least three paragraphs', paragraphs: [3, null] },
            { name: 'Gives the old and then the new settings', uses: '(old|as-found|before)[\\s\\S]*(new|as-left|after)', flags: 'i' },
            { name: 'Reports a result with a number', uses: '\\d+(\\.\\d+)?\\s?(%|°C|seconds|minutes)' },
            { name: 'Says how to roll back', uses: 'roll ?back|revert|restore|put (it|them) back', flags: 'i' },
            { name: 'Says what to watch or when to call', uses: 'watch|call me|let me know', flags: 'i' },
          ],
          hints: [
            'Open with the result in one sentence, then the cause you found.',
            'Give both tunings side by side: “as-found Kc 1.2, Ti 20 s; as-left Kc 0.43, Ti 60 s”.',
            'End with what to watch, who to call, and one line on how to roll back.',
          ],
          solution: 'Subject: TIC-101 pasteurizer loop retuned, valve reported\n\nHi Dana,\n\nThe swing on TIC-101 is fixed for now. A test in Manual showed the hot-water valve sticking: it needed a 1.5% push before it moved. I raised a work order for the valve, and until it is repaired I retuned the loop more gently.\n\nThe as-found tuning was Kc 1.2 % per °C and Ti 20 s. The as-left tuning is Kc 0.43 % per °C and Ti 60 s. Over two hours the swing fell from 3°C to 0.4°C, and a 2°C setpoint step settled in about 4 minutes with no overshoot.\n\nPlease have the operators watch the trend at the next product change, and call me at extension 212 if the swing comes back. To roll back, enter the old values on the faceplate; nothing else was changed.\n\nThanks,\nSam',
          review: 'Look for the result first, both tunings stated plainly, a real number for the result, a clear thing to watch, and a one-line way back. Plain words an operator can act on.',
          after: 'That is a note a supervisor can forward as it is. Engineers are judged by notes like this.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps for testing a tuning change on a live process, in your own words.',
          example: 'Simulate it. Get the OK and tell the operators. Write down the old settings. Small step, watched. Write down the new ones and what happened.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: control and safety are separate layers, valves fail to the safe side, changes are tested in order, and every change ends in a clear note.' },
    ],
    recap: [
      'The basic control system holds setpoints; a separate safety instrumented system (IEC 61511) trips the process to safe.',
      'Choose each valve’s fail action so that losing air or power leaves the process safe.',
      'Test changes in order: simulate, approve, record as-found, small watched step, record as-left.',
      'A handoff note gives the result, the old and new settings, what to watch, and how to roll back.',
    ],
    words: [
      { term: 'BPCS', means: 'basic process control system: the everyday control loops that hold setpoints' },
      { term: 'SIS', means: 'safety instrumented system: separate sensors and logic that trip a process to a safe state' },
      { term: 'fail-safe', means: 'designed so that a loss of power or air leaves the equipment in its safe state' },
      { term: 'management of change', means: 'a written review and approval process for changes to a hazardous process' },
      { term: 'lockout/tagout', means: 'isolating and locking off a machine’s energy before anyone works on it' },
      { term: 'as-found / as-left', means: 'the settings recorded before and after a change, so it can be undone' },
    ],
    homework: {
      deed: 'Read OSHA’s lockout/tagout page and write the steps in your own words',
      how: '1) Read OSHA’s page on the control of hazardous energy, linked below. 2) Write the main steps of a lockout in your own words, in order, one line each. 3) Add two lines on why a control engineer who never touches a wrench still needs to know them. Save the page. Do not practice a lockout on real equipment without training.',
      link: 'https://www.osha.gov/control-hazardous-energy',
    },
  },

  // ═════════════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ee303-13',
    title: 'Project: Plan a Cruise Control Design',
    minutes: 13,
    goals: [
      'Write measurable requirements for a control loop before tuning it',
      'Model a car’s speed from its physics, with its limits',
      'Lay out a spreadsheet simulation and a plan to test it',
    ],
    steps: [
      {
        say: 'For the last four lessons you’ll carry one real project: design and tune a cruise control, simulated in a spreadsheet, start to finish.',
        board: {
          title: 'EE 303 · Lesson 13: Plan the project',
          lines: [
            'The goal: hold a car’s speed, on the flat and up a hill',
            'The tool: a spreadsheet simulation you build',
            'The deliverable: a one-page design report',
            'Plan · build · check and improve · show',
          ],
        },
      },
      { say: 'It’s a simulation, never a real car. Real cruise controls are safety-critical and built to the ISO 26262 standard. You will touch no vehicle for this.' },
      { say: 'Engineers write the requirements first. Tuning with no target is just fiddling until you tire. Every requirement must be something you can measure.' },
      {
        say: 'Here are the project’s requirements. Copy them; they are your test at the end.',
        board: {
          title: 'Requirements',
          lines: [
            'R1: 20 → 25 m/s: overshoot ≤ 5%, within 0.1 m/s in ≤ 15 s',
            'R2: a 3% hill at 25 m/s: dip ≤ 1 m/s, back in ≤ 25 s',
            'R3: drive force always 0 to 3,000 N',
            'R4: still meets R1–R3 with the car 20% heavier, or say so',
          ],
        },
      },
      { say: 'Now the model, from Newton. Mass times acceleration equals the drive force, less drag, less the pull of the hill.' },
      {
        say: 'Real air drag grows with speed squared. Near 25 m/s we treat it as a straight line, b times v. Say that assumption out loud in your report.',
        board: {
          title: 'The car’s model',
          lines: [
            'm dv/dt = F − b v − F_hill',
            'm = 1,200 kg,  b = 60 N per m/s',
            'F_hill = m g × grade = 1,200 × 9.81 × 0.03',
            'G(s) = (1 ÷ b) ÷ (τ s + 1),  τ = m ÷ b = 20 s',
          ],
        },
      },
      {
        check: {
          ask: 'The car’s model is m dv/dt = F − b v, with m = 1,200 kg and b = 60. What is its time constant?',
          replies: ['60 s', '0.05 s', '72,000 s', '20 s'],
          right: 3,
          why: 'Divide by b: (m ÷ b) dv/dt + v = F ÷ b. That is τ s + 1 with τ = m ÷ b = 1,200 ÷ 60 = 20 s. The same first-order shape as lesson 2.',
        },
      },
      { say: 'A heavy car and little drag mean a slow plant: twenty seconds. Your controller will make the loop much faster than that, about three seconds.' },
      { say: 'You’ll use a PI controller. A car’s speed is a first-order plant with no ringing to damp, so most cruise controls need no D term.' },
      {
        say: 'The sheet will step through time. Plan its columns now, one row per tenth of a second.',
        board: {
          title: 'The sheet’s layout',
          lines: [
            'Parameters at the top: m, b, Kp, Ti, dt, limits',
            'Columns: t · setpoint · v · error · integral · force',
            'Force clamped to 0–3,000 N',
            'Next speed: v + dt × (F − b v − F_hill) ÷ m',
            '600 rows: one minute at dt = 0.1 s',
          ],
        },
      },
      { say: 'Plan the tests too. One run for the speed change. One for the hill. One with the heavier car. Each run is a chart and three numbers.' },
      { say: 'And name the risks. A time step too big makes the sim lie. A missing force limit makes the car look better than physics allows. Plan to check both.' },
      {
        check: {
          ask: 'Which of these is a measurable requirement?',
          replies: ['The car should feel smooth', 'Overshoot no more than 5% for a 5 m/s change', 'The controller should be good', 'The speed should be about right'],
          right: 1,
          why: 'A number and a test: you can run the sim and say pass or fail. “Smooth” and “good” can’t be checked, so they can’t be met or missed.',
        },
      },
      {
        solve: {
          title: 'Force to hold speed',
          prompt: 'On the flat, how much drive force holds the car steady at 25 m/s, with drag b v and b = 60 N per m/s? Answer in newtons.',
          answer: 1500,
          unit: 'N',
          accept: ['1,500 N'],
          hints: [
            'Steady means dv/dt = 0, so F = b v.',
            'F = 60 × 25.',
          ],
          solution: 'At steady speed the acceleration is zero, so F = b v = 60 × 25 = 1,500 N. At 20 m/s it is 1,200 N: the force you start the sim with.',
          after: 'Half the force limit. There is room to accelerate.',
        },
      },
      {
        solve: {
          title: 'The hill’s pull',
          prompt: 'The car (1,200 kg) meets a 3% grade. Using F_hill = m g × grade with g = 9.81 m/s², how many newtons does the hill pull back? Round to the nearest newton.',
          answer: 353,
          tolerance: 2,
          unit: 'N',
          hints: [
            'For small slopes, sin of the angle is about the grade: 0.03.',
            '1,200 × 9.81 × 0.03.',
          ],
          solution: 'F_hill = 1,200 × 9.81 × 0.03 = 353.2 N, about 353 N. That is the disturbance your controller must beat in R2.',
          after: 'A quarter of the force needed just to cruise. A real disturbance.',
        },
      },
      {
        note: {
          prompt: 'Write your project plan in five lines: the goal, the model, the requirements, the three test runs, and the risks.',
          example: 'Goal: tune a PI cruise control. Model: m dv/dt = F − bv − F_hill. Tests: speed change, hill, heavy car. Risks: big dt, no force limit.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: requirements you can measure, a model you can defend, and a test for every requirement — before you tune anything.' },
    ],
    recap: [
      'Write measurable requirements first: overshoot, settling, disturbance recovery, limits and robustness.',
      'The car: m dv/dt = F − b v − F_hill, a first-order plant with τ = m ÷ b = 20 s, drag linearized near 25 m/s.',
      'Plan the sheet: parameters at the top, one row per 0.1 s, the force clamped to its limits.',
      'This is a simulation only; real vehicle controls are safety-critical and built to standards like ISO 26262.',
    ],
    words: [
      { term: 'requirement', means: 'a measurable statement of what a design must do, with a test that decides pass or fail' },
      { term: 'linearize', means: 'replace a curved relationship with a straight line near the point you operate at' },
      { term: 'grade', means: 'a road’s slope as rise over run: a 3% grade climbs 3 m in 100 m' },
      { term: 'simulation', means: 'a model stepped through time on a computer to predict how a system behaves' },
      { term: 'ISO 26262', means: 'the international standard for the functional safety of electronics in road vehicles' },
    ],
    homework: {
      deed: 'Write your cruise control plan and set up the sheet’s parameters',
      how: '1) Open Google Sheets or Excel. On a tab named Plan, write the goal, the model, R1–R4, the three test runs and the risks. 2) On a tab named Sim, put the parameters in named cells at the top: m 1200, b 60, Fmax 3000, dt 0.1, grade 0.03, Kp, Ti. 3) Label the columns t, setpoint, v, error, integral, force raw, force, hill. 4) Save it.',
      link: 'https://support.google.com/docs/answer/63824',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ee303-14',
    title: 'Project: Build and Run the Simulation',
    minutes: 14,
    goals: [
      'Step a plant through time with Euler’s method in a spreadsheet',
      'Code a PI controller with a clamp and anti-windup, starting steady',
      'Tune a first PI by pole cancellation and run it',
    ],
    steps: [
      {
        say: 'Today you build it. By the end of the lesson you’ll have a car on a spreadsheet, a controller driving it, and your first chart.',
        board: {
          title: 'EE 303 · Lesson 14: Build the sim',
          lines: [
            'Euler: next v = v + dt × dv/dt',
            'PI with a clamp and anti-windup',
            'Start steady at 20 m/s',
            'First tuning: cancel the car’s pole',
          ],
        },
      },
      { say: 'Euler’s method is the simplest simulator. Work out the slope now, take one small step along it, repeat. Each row is one step.' },
      {
        say: 'The time step must be small next to the fastest thing in the loop. Our loop will move in about 3 s, so 0.1 s gives thirty steps per time constant.',
        board: {
          title: 'One row of the sheet',
          lines: [
            'error = setpoint − v',
            'force raw = Kp × error + integral',
            'force = MIN(Fmax, MAX(0, force raw))',
            'next integral = integral + IF(clamped, 0, Kp ÷ Ti × error × dt)',
            'next v = v + dt × (force − b × v − hill) ÷ m',
          ],
        },
      },
      { say: 'Lock the parameter cells with absolute references, like $B$2, so every row reads the same Kp. A reference that slides down is the usual bug.' },
      { say: 'Write the formulas in the first row, check them by hand, then fill them down. Never copy a formula six hundred times before checking it once.' },
      { say: 'Here the integral is kept in newtons, so it is the force the I term is pushing with. That makes the next trick simple.' },
      {
        say: 'Start the car steady. At 20 m/s it needs 1,200 N, so start the integral at 1,200. Otherwise the controller starts at zero and the car slows first.',
        board: {
          title: 'Start steady (bumpless)',
          lines: [
            'v at t = 0: 20 m/s',
            'integral at t = 0: 1,200 N (= b × 20)',
            'setpoint: 20 until t = 1 s, then 25',
            'Real controllers do this when switched to Auto',
          ],
        },
      },
      {
        check: {
          ask: 'Your force formula reads Kp from cell B2, written plainly as B2, and you fill it down the column. What goes wrong?',
          replies: ['Nothing; the sheet knows', 'The chart turns blue', 'The speed doubles', 'Each row reads a different cell, so the gain changes down the sheet'],
          right: 3,
          why: 'A relative reference shifts as it is copied: B2 becomes B3, B4… Lock it as $B$2, or give the cell a name, so every row uses the same gain.',
        },
      },
      { say: 'First run: P only, Kp = 400 and the integral held at zero. Watch what happens. The car rises and stops near 21.7 m/s, well short of 25.' },
      { say: 'That is lesson 1’s offset: y ÷ r = KG ÷ (1 + KG), with KG = 400 ÷ 60. A cruise control 3 m/s slow is no cruise control. You need the integral.' },
      {
        say: 'For the PI, a classic first tuning: set Ti equal to the car’s τ, so the controller’s zero cancels the car’s pole. Then the loop is first order.',
        board: {
          title: 'First tuning: pole cancellation',
          lines: [
            'Ti = τ = 20 s',
            'Loop becomes Kp ÷ (m s): closed-loop τ = m ÷ Kp',
            'Want τ_cl = 3 s  →  Kp = 1,200 ÷ 3 = 400 N per m/s',
            'Ki = Kp ÷ Ti = 20',
            'Expect: no overshoot, 2% in about 12–14 s',
          ],
        },
      },
      { say: 'It is the same idea as lambda tuning in lesson 9, with λ = 3 s. You have now used one method in two places, which is how you know you understand it.' },
      {
        check: {
          ask: 'You halve dt from 0.1 to 0.05 s and the settling time moves from 13.6 to 13.5 s. What does that tell you?',
          replies: ['The time step was already small enough; the sim is trustworthy there', 'The sim is broken', 'You must halve it forever', 'The controller is unstable'],
          right: 0,
          why: 'If a smaller step barely changes the answer, the step was not distorting it. If it changed a lot, the first dt was too big. Always try one halving.',
        },
      },
      {
        solve: {
          title: 'One Euler step',
          prompt: 'The car is at 20 m/s with a force of 1,500 N, b = 60, m = 1,200 kg, no hill, dt = 0.1 s. Using v + dt × (F − b v) ÷ m, what is the next speed in m/s?',
          answer: 20.025,
          tolerance: 0.001,
          unit: 'm/s',
          hints: [
            'Acceleration = (1,500 − 60 × 20) ÷ 1,200.',
            'a = 300 ÷ 1,200 = 0.25 m/s². Then 20 + 0.1 × 0.25.',
          ],
          solution: 'a = (1,500 − 1,200) ÷ 1,200 = 0.25 m/s². Next v = 20 + 0.1 × 0.25 = 20.025 m/s. Check a row of your own sheet the same way, by hand.',
          after: 'Check your sheet against a hand calculation like this one. It catches most formula slips.',
        },
      },
      {
        solve: {
          title: 'Gain for the closed-loop speed',
          prompt: 'With Ti = τ, the closed loop has time constant m ÷ Kp. For m = 1,200 kg and a wanted closed-loop time constant of 3 s, what Kp do you need, in N per m/s?',
          answer: 400,
          unit: 'N per m/s',
          hints: [
            'τ_cl = m ÷ Kp, so Kp = m ÷ τ_cl.',
            'Kp = 1,200 ÷ 3.',
          ],
          solution: 'Kp = m ÷ τ_cl = 1,200 ÷ 3 = 400 N per m/s. Then Ki = Kp ÷ Ti = 400 ÷ 20 = 20 N per m.',
          after: 'Enter 400 and 20 s, run it, and chart speed and force.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the P-only cruise control settle short of 25 m/s, and how does the integral fix it?',
          look: ['error', 'force', 'drag', 'integral', 'offset'],
          model: 'Holding 25 m/s takes 1,500 N against drag. P-only makes force from the error, so it needs a lasting error to keep pushing, and settles short. The integral keeps adding force while any error remains, so it builds up the 1,500 N itself and the error goes to zero.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: Euler with a small step, locked references, a clamp that freezes the integral, and start the integral where the plant already is.' },
    ],
    recap: [
      'Euler’s method: next v = v + dt × dv/dt; a step 30 times smaller than the loop’s time constant is safe — test by halving it.',
      'Clamp the force to its limits and stop the integral while clamped; lock parameter cells with $ references.',
      'Start the integral at the steady force (1,200 N at 20 m/s) so the run begins without a bump.',
      'Pole cancellation: Ti = τ = 20 s, Kp = m ÷ τ_cl = 400 for a 3 s loop. P-only settles 3.3 m/s short.',
    ],
    words: [
      { term: 'Euler’s method', means: 'stepping a differential equation forward by its present slope times a small time step' },
      { term: 'time step', means: 'dt: the interval between rows of a simulation' },
      { term: 'absolute reference', means: 'a spreadsheet cell address locked with $, so it does not shift when copied' },
      { term: 'pole cancellation', means: 'choosing a controller zero on top of a plant pole so the loop becomes simpler' },
      { term: 'bumpless start', means: 'starting a controller from the plant’s present state so the output does not jump' },
    ],
    homework: {
      deed: 'Build the cruise control sheet and run P-only and the first PI',
      how: '1) In your Sim tab, fill 600 rows with the formulas from today. 2) Run P-only (Kp 400, integral held at 0): note where the speed settles. 3) Run PI with Kp 400, Ti 20, the integral starting at 1,200. 4) Check the row at t = 1 s by hand: raw force 1,200 + 400 × 5 = 3,200 N, clamped to 3,000, so the next speed must read 20.15 m/s. 5) Chart speed and force against time for both runs and save the charts.',
      link: 'https://support.google.com/docs/answer/190718',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ee303-15',
    title: 'Project: Test Against the Requirements, Then Improve',
    minutes: 14,
    goals: [
      'Measure overshoot, settling and recovery from simulation data',
      'Find which requirement fails and change one thing at a time to fix it',
      'Test robustness and report a miss honestly',
    ],
    steps: [
      {
        say: 'Today you test your design against R1 to R4, find what fails, and improve it. This is the part of engineering most people skip.',
        board: {
          title: 'EE 303 · Lesson 15: Check and improve',
          lines: [
            'Measure every requirement from the data',
            'Change one thing at a time',
            'Keep a table of every run',
            'Test the heavier car, and report what you find',
          ],
        },
      },
      {
        say: 'Measure with formulas, not by eye. MAX of the speed column gives the peak. The last time outside 25 ± 0.1 gives the settling time.',
        board: {
          title: 'Measuring from the sheet',
          lines: [
            'Peak: MAX of the speed column',
            'Overshoot: (peak − 25) ÷ (25 − 20) × 100',
            'Settling: last time outside 25 ± 0.1, less the step’s time',
            'Hill: the lowest speed, and the last time below 24.9',
          ],
        },
      },
      { say: 'Run A: last time’s pole-cancelling tuning, Kp 400 and Ti 20 s. The speed change is lovely: no overshoot, settled in about 13.6 s. R1 passes.' },
      { say: 'Now the hill. The speed dips 0.64 m/s, fine for R2. But it takes about 46 seconds to come back. R2 asks for 25. Run A fails.' },
      {
        say: 'Why so slow? Cancelling the car’s pole hid it from the setpoint, but not from the hill. A disturbance still recovers at the car’s own 20-second pace.',
        board: {
          title: 'Why the hill is slow',
          lines: [
            'Ti = τ cancels the pole for setpoint changes',
            'A load disturbance still sees the slow pole',
            'Recovery tail ≈ e^(−t ÷ 20): about 46 s',
            'A shorter Ti pulls the tail in',
          ],
        },
      },
      { say: 'This is a known weakness of pole cancellation and of lambda tuning on slow plants. Real tuners shorten Ti when load changes matter more.' },
      {
        check: {
          ask: 'Run A passes the speed change but recovers from the hill too slowly. Which single change targets that?',
          replies: ['Raise the force limit', 'Shorten the integral time Ti', 'Make dt larger', 'Remove the integral term'],
          right: 1,
          why: 'A shorter Ti makes the integral act faster on a lasting error, pulling the slow recovery tail in. Removing the integral would leave a permanent dip.',
        },
      },
      { say: 'Run B: Ti cut to 8 s, Kp still 400. The hill now recovers in about 19 s. But the speed change overshoots 7% and takes 23 s to settle. R1 fails.' },
      { say: 'Run C: raise Kp to 600 as well, Ti 10 s. Overshoot 1.1%, settled in about 7 s, hill dip 0.42 m/s, back in 19 s. All of R1 and R2 pass.' },
      {
        say: 'Keep every run in a table. Here is yours.',
        board: {
          title: 'The runs',
          lines: [
            'A  Kp 400, Ti 20: 0%, 13.6 s · hill 46 s   ✗ R2',
            'B  Kp 400, Ti 8:  7%, 23 s · hill 19 s    ✗ R1',
            'C  Kp 600, Ti 10: 1.1%, 7.1 s · hill 19 s  ✓',
            'C, no anti-windup: 7%, 23 s   ✗ R1',
            'C, car 20% heavier: 2.1%, 15.6 s   ✗ R1 by 0.6 s',
          ],
        },
      },
      { say: 'R3: at the speed change, run C asks for 4,200 N. The clamp holds it to 3,000. Turn anti-windup off and the overshoot climbs to 7%. It earns its place.' },
      { say: 'R4: with the car 20% heavier, run C settles in 15.6 s, too late for R1. Don’t hide it. Retune, or report the miss and why it may be acceptable.' },
      {
        check: {
          ask: 'Your design misses one requirement by about half a second in the heavy-car test. What does a good engineer do?',
          replies: ['Delete the heavy-car test', 'Change the requirement quietly', 'Report the miss, its size and the options to fix it', 'Round 15.6 s down to 15 s'],
          right: 2,
          why: 'A reported miss lets the team decide: accept it, retune, or change the spec openly. A hidden miss turns up later, in the field, where it costs far more.',
        },
      },
      {
        lab: {
          title: 'The same lesson on real hardware',
          at: 1,
          intro: 'Come to the circuit bench. Imani’s motor has a magnetic brake to load it, like your hill. The PI loop runs on her microcontroller.',
          steps: [
            {
              do: 'Run with Ti long, then apply the brake',
              see: 'The speed sags and crawls back over many seconds. The same slow tail your sheet showed in run A.',
            },
            {
              do: 'Shorten Ti and apply the brake again',
              see: 'The sag is smaller and the speed is back in about a third of the time. A small overshoot now shows on a setpoint step.',
            },
            {
              do: 'Turn off anti-windup and step the setpoint up hard',
              ask: 'The drive sits at 100% for a moment. What happens after?',
              replies: ['A big overshoot before it settles', 'It stops at exactly the setpoint', 'The motor reverses'],
              right: 0,
              why: 'While the drive was saturated the integral kept growing. Once the speed arrives, that stored-up integral must unwind, so the motor shoots past. Your sheet showed the same.',
            },
          ],
          record: 'Write one sentence on how the bench matched your spreadsheet, and one on anything it did that the sheet did not.',
          after: 'A model that predicts the hardware is a model you can trust. That is why engineers build both.',
        },
      },
      {
        solve: {
          title: 'Overshoot from the data',
          prompt: 'In run C the setpoint steps from 20 to 25 m/s, and the MAX of the speed column is 25.055 m/s. What is the percent overshoot?',
          answer: 1.1,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Overshoot is how far past the final value, divided by the size of the step.',
            '(25.055 − 25) ÷ (25 − 20) × 100.',
          ],
          solution: 'Overshoot = (peak − final) ÷ (final − start) × 100 = 0.055 ÷ 5 × 100 = 1.1%. Divide by the step, not by 25: the step is what the loop was asked to do.',
          after: 'Well inside R1’s 5%.',
        },
      },
      {
        solve: {
          title: 'The fastest the car can go',
          prompt: 'At 20 m/s with the force clamped at its 3,000 N limit, b = 60 and m = 1,200 kg, what is the car’s acceleration in m/s²?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'm/s²',
          hints: [
            'a = (F − b v) ÷ m.',
            '(3,000 − 1,200) ÷ 1,200.',
          ],
          solution: 'a = (3,000 − 60 × 20) ÷ 1,200 = 1,800 ÷ 1,200 = 1.5 m/s². So a 5 m/s change can never take less than about 3.3 s, whatever the gains.',
          after: 'Limits set a floor on speed that no tuning can beat. Say so in your report.',
        },
      },
      {
        note: {
          prompt: 'Copy your table of runs, and under it write which run you choose and the one sentence that justifies it.',
          example: 'Run C: it passes R1–R3 at the design weight, and misses R4 by 0.6 s, which I report.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: measure every requirement, change one thing at a time, keep the table, and report a miss as plainly as a pass.' },
    ],
    recap: [
      'Measure from the data with formulas: MAX for the peak, the last time outside the band for settling.',
      'Pole cancellation recovers from a load disturbance at the plant’s own slow pace; a shorter Ti speeds it up.',
      'Change one thing at a time and keep a table of every run. Anti-windup and limits change the result, so test with them on.',
      'Test robustness, here a heavier car, and report a miss with its size and the options.',
    ],
    words: [
      { term: 'verification', means: 'checking a design against each of its written requirements' },
      { term: 'robustness', means: 'how well a design still meets its requirements when the plant differs from the model' },
      { term: 'load disturbance', means: 'a disturbance that pushes on the plant itself, like a hill on a car' },
      { term: 'design iteration', means: 'one cycle of change, test and compare, kept in a record' },
      { term: 'saturation', means: 'an actuator held at its limit, so more command makes no more output' },
    ],
    homework: {
      deed: 'Test your cruise control against R1–R4 and improve it',
      how: '1) Add formulas for peak, overshoot, settling time, hill dip and recovery time. 2) Run A (Kp 400, Ti 20), B (400, 8) and C (600, 10); record each in a table. 3) Run C with anti-windup off, and with m = 1,440. 4) Try one tuning of your own that might beat C. 5) Write which run you choose and why. Save the table and charts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ee303-16',
    title: 'Project: Report It, Show It, and What Comes Next',
    minutes: 13,
    goals: [
      'Write a one-page design report that someone else can check',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in control engineering',
    ],
    steps: [
      {
        say: 'Last lesson. You have a working design and the evidence. Now you make it something another engineer, or an employer, can read in two minutes.',
        board: {
          title: 'EE 303 · Lesson 16: Finish and show',
          lines: [
            'A one-page design report',
            'Two charts, one table',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'A design report has a shape engineers expect. Follow it, and readers find what they want without hunting.' },
      {
        say: 'One page, these sections, in this order.',
        board: {
          title: 'The one-page report',
          lines: [
            'Goal and requirements (R1–R4)',
            'Model and assumptions (linear drag, no gears)',
            'Method: PI, anti-windup, how it was tuned',
            'Results: the table of runs, two charts',
            'Limits, misses and next steps',
          ],
        },
      },
      { say: 'Charts must stand alone. Label both axes with units, mark the setpoint and the requirement bands, and give each a title that says what it shows.' },
      { say: 'State the limits plainly: drag really grows as v squared, and there are no gears, no sensor noise, no wet roads. Honesty makes it believable.' },
      {
        check: {
          ask: 'Where in the report should the heavy-car miss go?',
          replies: ['Nowhere; it weakens the report', 'In the results table, and again under limits and next steps', 'Only in a footnote', 'In a separate secret file'],
          right: 1,
          why: 'Put it where the reader looks: in the results with the other runs, and under limits with what you would do about it. Readers trust a report that shows its misses.',
        },
      },
      { say: 'Now the résumé. One line, built as action, method and number. Numbers are what make a line believable.' },
      {
        say: 'Here is the shape, with your real numbers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Designed and tuned a PI cruise control in a',
            'spreadsheet simulation; cut hill recovery time',
            '59% (46 s to 19 s) with 1.1% overshoot,',
            'meeting 3 of 4 written requirements.',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the situation, your task, what you did, and the result. Then say what you would do differently. They always ask.' },
      { say: 'And share it. Put the sheet and the report in a portfolio, on GitHub or a personal site. A link you can send beats a line you have to explain.' },
      {
        say: 'Where to go next. Each of these is a real field, with free material to start.',
        board: {
          title: 'What to learn next',
          lines: [
            'State-space models and LQR: many inputs at once',
            'Kalman filters: estimating what you can’t measure',
            'Model predictive control: planning ahead with limits',
            'Tools: Python control library, MATLAB and Simulink',
            'Practice: a balancing robot or a drone’s flight loops',
          ],
        },
      },
      { say: 'For a job in this, look for titles like controls engineer, automation engineer and embedded firmware engineer. PLC and PID come up in all of them.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Familiar with control systems', 'Worked on a cruise control project', 'Passionate about PID', 'Tuned a PI cruise control in simulation, cutting hill recovery 59% with 1.1% overshoot'],
          right: 3,
          why: 'It names what you did, the method, and a measured result. The others claim a feeling or a topic, which every applicant can claim.',
        },
      },
      {
        solve: {
          title: 'The improvement, in percent',
          prompt: 'Your hill recovery time fell from 46.5 s with run A to 19 s with run C. By what percent did it fall? Round to the nearest whole percent.',
          answer: 59,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'Percent change = (old − new) ÷ old × 100.',
            '(46.5 − 19) ÷ 46.5 × 100.',
          ],
          solution: '(46.5 − 19) ÷ 46.5 = 27.5 ÷ 46.5 = 0.591, so about 59%. Divide by the old value: the change is measured against where you started.',
          after: 'That number goes on your résumé line.',
        },
      },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write the summary paragraph for your portfolio: what you built, how, the main result with numbers, one limit of the model, and what you would learn or do next.',
          starter: '',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names the controller (PI or PID)', uses: '\\bPID?\\b' },
            { name: 'Says it was a simulation', uses: 'simulat|spreadsheet', flags: 'i' },
            { name: 'Gives a result with a number', uses: '\\d+(\\.\\d+)?\\s?(%|s\\b|seconds)' },
            { name: 'Names a limit or a next step', uses: 'ignore|limit|assum|next|would|learn', flags: 'i' },
          ],
          hints: [
            'Start with what you built in one sentence, then the model and the method.',
            'Give the before and after numbers for the hill: “from 46 s to 19 s”.',
            'End with one honest limit and one thing you would do next.',
          ],
          solution: 'I designed and tuned a PI cruise control for a 1,200 kg car, simulated in a spreadsheet with a 0.1 s time step and a 3,000 N force limit. I wrote four measurable requirements before tuning. My first tuning cancelled the car’s 20 s time constant and met the speed-change requirement, but took 46 s to recover from a 3% hill. Shortening the integral time to 10 s and raising the gain cut that to 19 s, a 59% improvement, with 1.1% overshoot. Anti-windup proved essential: without it the overshoot rose to 7%. The model treats drag as a straight line and ignores gear changes and sensor noise, so next I would add noise and learn state-space design.',
          review: 'Look for what was built, the method, before-and-after numbers, one honest limit and a next step, in plain sentences a recruiter could follow.',
          after: 'That paragraph, the report and the sheet make a real portfolio piece. You built it yourself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the most important thing you learned from carrying this one design from plan to report?',
          look: ['requirements', 'test', 'model', 'tuning', 'trade-off'],
          model: 'Writing the requirements first told me when I was done. Testing against each one showed the first tuning failed the hill test, which I would never have seen by eye. Every change was a trade-off, so keeping a table of runs and reporting the miss honestly mattered as much as the tuning.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes EE 303. You can model a plant, read its poles and margins, tune a loop, test it, and show it. Go and make something steer itself.' },
    ],
    recap: [
      'A one-page report: goal and requirements, model and assumptions, method, results with charts, then limits and next steps.',
      'A résumé line is action, method and a measured number; an interview story is situation, task, action and result.',
      'Show the misses: readers trust a report that states its limits.',
      'Next: state-space and LQR, Kalman filters, model predictive control, and tools like Python control and Simulink.',
    ],
    words: [
      { term: 'design report', means: 'a short document that states a design’s goal, method, evidence and limits so others can check it' },
      { term: 'portfolio', means: 'a collection of your finished work, shared by link, that shows what you can do' },
      { term: 'state space', means: 'a model of a system as several first-order equations at once, used for many-input designs' },
      { term: 'Kalman filter', means: 'an algorithm that estimates a system’s hidden state from noisy measurements' },
      { term: 'model predictive control', means: 'control that plans the next moves ahead with a model, respecting limits' },
    ],
    homework: {
      deed: 'Finish the cruise control report and share it',
      how: '1) Write the one-page report in a document: goal and R1–R4, model and assumptions, method, the table of runs, two labeled charts, limits and next steps. 2) Add your summary paragraph and résumé line. 3) Save the report as a PDF beside the spreadsheet. 4) Put both in a portfolio folder or a GitHub repository, and send the link to one person whose opinion you trust.',
      link: 'https://python-control.readthedocs.io/',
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
  {
    ask: 'In a step test the heater moves from 20% to 30%, the temperature starts to rise 8 s later and reaches 63.2% of its change at 38 s. What are the dead time and time constant?',
    replies: ['θ = 38 s, τ = 8 s', 'θ = 0 s, τ = 38 s', 'θ = 8 s, τ = 30 s', 'θ = 8 s, τ = 38 s'],
    right: 2,
    why: 'Dead time is the delay before any movement: 8 s. τ is measured from that moment to the 63.2% point: 38 − 8 = 30 s. Counting from the step folds the delay into τ.',
  },
  {
    ask: 'A stable unity feedback loop has L(s) = 20 ÷ (s (s + 4)). What is its steady-state error to a ramp of slope 2?',
    replies: ['0.4', '0', '0.1', 'It grows without limit'],
    right: 0,
    why: 'One integrator makes it type 1. Kv = lim s L(s) = 20 ÷ 4 = 5, so the ramp error is 2 ÷ 5 = 0.4. Its step error would be zero.',
  },
  {
    ask: 'A loop K ÷ (s (s + 2)(s + 4)) has the closed loop s³ + 6s² + 8s + K. For what gains is it stable?',
    replies: ['All K > 0', '0 < K < 48', '0 < K < 8', 'Only K = 48'],
    right: 1,
    why: 'Routh for a cubic needs a b > c: 6 × 8 = 48 > K. At K = 48 the poles sit on the jω axis at √8 rad/s; above it they cross into the right half-plane.',
  },
  {
    ask: 'A loop crosses over at 2 rad/s with a 50° phase margin. A 0.2 s delay is added. About what is the new phase margin?',
    replies: ['50°, since a delay does not change the magnitude', '72°', '10°', '27°'],
    right: 3,
    why: 'The delay leaves the crossover where it was but subtracts ωθ = 0.4 rad, about 23°, of phase there. 50 − 23 ≈ 27°.',
  },
  {
    ask: 'A loop cycles with a sawtooth controller output and a PV that moves in jumps. What is the most likely cause?',
    replies: ['The integral time is too long', 'The setpoint is too high', 'A sticking control valve', 'The sample time is too short'],
    right: 2,
    why: 'That pattern is the fingerprint of stiction: the integral winds until the stem breaks free and jumps. A test in Manual confirms it, and the fix is maintenance, not tuning.',
  },
  {
    ask: 'Lambda tuning a PI loop: K = 2 °C per %, τ = 60 s, θ = 10 s, λ = 60 s. What are Kc and Ti?',
    replies: ['Kc = 0.5, Ti = 70 s', 'Kc ≈ 0.43 % per °C, Ti = 60 s', 'Kc = 6, Ti = 10 s', 'Kc ≈ 0.43, Ti = 10 s'],
    right: 1,
    why: 'Kc = τ ÷ (K (λ + θ)) = 60 ÷ (2 × 70) ≈ 0.43 % per °C, and Ti = τ = 60 s. The integral time matches the plant’s time constant, not its dead time.',
  },
  {
    ask: 'Firmware takes the derivative of the error, and every setpoint change makes the output spike. What is the standard fix?',
    replies: ['Take the derivative of the measurement instead', 'Raise the derivative gain', 'Remove the integral term', 'Sample less often'],
    right: 0,
    why: 'With a steady setpoint, de/dt = −dy/dt. Using −dy/dt keeps the same damping but gives no spike when the setpoint jumps. It is called derivative on measurement.',
  },
  {
    ask: 'In a cascade, why is the inner loop tuned first and made 3–5 times faster than the outer loop?',
    replies: ['So the outer loop can be switched off', 'So the inner loop uses less energy', 'So the two loops share one sensor', 'So the outer loop sees it as a quick, simple part of its plant'],
    right: 3,
    why: 'A fast, already-tuned inner loop looks nearly instant to the outer loop, which can then be tuned through it. Loops of similar speed fight each other and can oscillate.',
  },
  {
    ask: 'A reactor’s cooling-water valve must open fully if the instrument air fails. Which valve action is right?',
    replies: ['Air-to-open, so it fails closed', 'Either action; it makes no difference', 'Air-to-close, so it fails open', 'A valve with no spring'],
    right: 2,
    why: 'Air holds an air-to-close valve shut; without air its spring opens it. Full cooling on lost air is the safe state for a reactor that could overheat.',
  },
  {
    ask: 'A PI cruise control with Ti set equal to the car’s 20 s time constant meets its speed-change spec but recovers from a hill slowly. Why?',
    replies: ['The force limit is too high', 'A load disturbance still sees the slow plant pole that the cancellation hid only from the setpoint', 'The time step is too small', 'Cancellation removes the integral term'],
    right: 1,
    why: 'The controller zero cancels the plant pole only in the setpoint response. A hill acts on the plant itself, so it recovers at the car’s own slow pace. A shorter Ti speeds it up.',
  },
];
