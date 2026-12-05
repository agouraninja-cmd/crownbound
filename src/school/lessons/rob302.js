// ROB 302 — Robot Mechanisms & Dynamics. Professor Hiroshi Tanigawa, the Servo
// Shop, in the Proving Works. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'rob302-1',
    title: 'Joints, links, gears and transmissions',
    minutes: 13,
    goals: [
      'Tell revolute and prismatic joints apart and count degrees of freedom',
      'Pick a gear ratio and say what it does to speed and torque',
      'Compare common transmissions: spur, planetary, harmonic, belt and screw',
    ],
    steps: [
      {
        say: 'Welcome back to the Servo Shop. In 301 we treated an arm as math. Today it becomes metal: joints, links and the gears that move them.',
        board: {
          title: 'Joints, Links, Gears',
          lines: [
            'Links are the rigid parts; joints let them move',
            'Revolute turns. Prismatic slides.',
            'A gear ratio trades speed for torque',
            'Real gears have losses and backlash',
          ],
        },
      },
      { say: 'A link is a rigid piece. A joint connects two links and allows one kind of motion. The simplest joints allow exactly one degree of freedom.' },
      {
        say: 'A revolute joint turns about an axis, like an elbow or a door hinge. A prismatic joint slides along a line, like a drawer or a telescope mast.',
        board: {
          title: 'Two basic joints',
          lines: [
            'Revolute (R): turns about an axis. Elbow, hinge.',
            'Prismatic (P): slides along a line. Drawer, gantry.',
            'Each gives one degree of freedom',
            'Six revolute joints: six degrees of freedom',
          ],
        },
      },
      { say: 'Count the joints and you count the freedoms. A gantry with three sliding axes has three. A typical industrial arm has six revolute joints, so six.' },
      { say: 'Now the problem: a motor spins fast and weak. A joint has to move slowly and hard. A gearbox sits between the two and trades one for the other.' },
      {
        say: 'The gear ratio N is the motor’s turns per turn of the joint. The output turns N times slower and pushes N times harder, minus some loss to friction.',
        board: {
          title: 'The gear ratio N',
          lines: [
            'N = teeth on output gear / teeth on input gear',
            'Output speed = input speed / N',
            'Output torque = input torque × N × η',
            'η (eta) = efficiency, often 0.7 to 0.95 for a gearbox',
            'Power in ≈ power out + losses',
          ],
        },
      },
      { say: 'Notice the trade. Speed goes down by N, torque goes up by N. Power, which is torque times speed, stays about the same. Gears do not make energy.' },
      {
        lab: {
          title: 'A gear train on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have a small gear train with a 12-tooth pinion and a 36-tooth gear. Turn the input by hand and watch.',
          steps: [
            {
              do: 'Turn the 12-tooth pinion once',
              see: 'The 36-tooth gear it drives moves only a third of a turn. Twelve teeth pass the mesh, a third of the big gear’s 36. The ratio is 36 ÷ 12 = 3.',
            },
            {
              do: 'Turn the input three full turns',
              ask: 'How far does the big gear turn?',
              replies: ['One full turn', 'Three full turns', 'Nine full turns'],
              right: 0,
              why: 'Output turns = input turns ÷ N = 3 ÷ 3 = 1. The big gear is slower by exactly the ratio. If it were driving a joint, that joint would have three times the torque.',
            },
            {
              do: 'Watch the direction',
              see: 'The two gears turn in opposite directions. Adding a third gear between them, an idler, makes the output turn the same way as the input without changing the ratio.',
            },
            {
              do: 'Wiggle the input gently back and forth',
              see: 'The pinion moves a hair before the big gear starts: that is backlash, the small gap between meshing teeth. A robot joint with backlash shakes and loses precision.',
            },
          ],
          record: 'In your own words: what does a 3:1 gear train do to speed, torque and direction?',
          after: 'Slower, stronger, reversed. And a little loose. Every gearbox in every arm is a version of this table.',
        },
      },
      { pause: 'Questions on ratios so far? Getting the direction of the trade right is half of this course.' },
      {
        say: 'Spur gears are simple and cheap, but a single pair is limited to roughly 10:1. For more, designers stack stages or use other types.',
        board: {
          title: 'Common transmissions',
          lines: [
            'Spur gears: simple, cheap, some backlash',
            'Planetary: compact, strong, in-line, 3:1 to 10:1 a stage',
            'Harmonic drive: very high ratio, almost no backlash',
            'Belt or chain: long reach, quiet, some stretch',
            'Lead screw: turns rotation into a straight push',
          ],
        },
      },
      { say: 'Harmonic drives, a thin flexible cup deformed inside a ring, give ratios like 50:1 to 160:1 in a tiny package.' },
      { say: 'That is why wrists and many arm joints use them.' },
      { say: 'The cost of a big ratio is that the joint becomes hard to push backward by hand.' },
      { say: 'We call that low backdrivability. It holds loads well and absorbs shocks poorly.' },
      {
        check: {
          ask: 'A joint needs more torque but the motor cannot be changed. What does raising the gear ratio do?',
          replies: ['More torque and more output speed', 'More torque but slower output speed', 'Less torque but faster output', 'Same torque, quieter'],
          right: 1,
          why: 'Output torque rises by N and output speed falls by N. You cannot get more of both from a gearbox. Efficiency, not the ratio, decides how much torque you lose along the way.',
        },
      },
      {
        check: {
          ask: 'A camera gimbal must hold a position to a fraction of a degree with no shake. Which transmission suits it best?',
          replies: ['A harmonic drive, with almost no backlash', 'A loose spur gear pair', 'A long chain with stretch', 'A direct belt with no tensioner'],
          right: 0,
          why: 'Backlash and stretch both let the load wander before the motor can correct it. A harmonic drive has almost none, so precision positioning is its classic job.',
        },
      },
      {
        solve: {
          title: 'Torque at the joint',
          prompt: 'A motor makes 0.4 N·m. It drives a joint through a 50:1 gearbox that is 80% efficient. What torque reaches the joint, in N·m?',
          answer: 16,
          unit: 'N·m',
          hints: [
            'Output torque = input torque × N × η.',
            '0.4 × 50 = 20, then take 80% of that.',
          ],
          solution: 'τ_out = 0.4 × 50 × 0.80 = 16 N·m. Speed check: a motor at 3000 rpm gives a joint speed of 3000 ÷ 50 = 60 rpm, one turn a second.',
          after: '16 N·m from a motor you could hold in one hand. That is gearing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a gear ratio of N do to speed and torque, and what do you give up with a big one?',
          example: 'Speed divides by N and torque multiplies by N, minus losses. The price is slower motion, friction losses, backlash, and a joint that is hard to push backward.',
        },
      },
    ],
    recap: [
      'A revolute joint turns, a prismatic joint slides. Each simple joint gives one degree of freedom.',
      'A gearbox with ratio N divides speed by N and multiplies torque by N, times its efficiency.',
      'Spur, planetary, harmonic, belt and screw each trade cost, size, backlash and ratio.',
      'Backlash costs precision; a high ratio holds well but is hard to backdrive.',
    ],
    words: [
      { term: 'revolute joint', means: 'a joint that turns about an axis' },
      { term: 'prismatic joint', means: 'a joint that slides along a line' },
      { term: 'gear ratio', means: 'the motor’s turns for each turn of the joint' },
      { term: 'backlash', means: 'the small gap between meshing teeth that lets a gear move before the next one follows' },
      { term: 'backdrivability', means: 'how easily the load can turn the motor backward' },
      { term: 'harmonic drive', means: 'a flexible-cup gearbox with a very high ratio and almost no backlash' },
    ],
    homework: {
      deed: 'Find the gear ratio of something you own',
      how: 'Pick a bike (chainring and cog teeth), a hand drill, or an electric toothbrush you can open safely. Count the teeth on the driving and driven gears. Compute N, then check it by turning the input a known number of turns and counting the output turns.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'rob302-2',
    title: 'Choosing actuators and sizing torque',
    minutes: 13,
    goals: [
      'Read a motor’s torque–speed line: stall torque and no-load speed',
      'Compare the common actuator types for a joint',
      'Size a motor and gearbox for a required torque and speed',
    ],
    steps: [
      {
        say: 'An actuator makes a joint move. Choosing one is matching: the joint asks for a torque and a speed, and you find a motor and ratio that give both.',
        board: {
          title: 'Choosing Actuators',
          lines: [
            'Torque is what holds and pushes. Speed is how fast.',
            'Power = torque × angular speed',
            'Motors have a torque–speed line',
            'Size with margin, then check heat',
          ],
        },
      },
      { say: 'Think of it as a menu with two columns: what the joint needs, and what the motor can give. Today we learn to read both columns.' },
      { say: 'In a DC motor, torque is proportional to current. Double the current, double the torque. The constant is Kt, in newton-meters per amp.' },
      { say: 'The motor also acts like a generator. Spinning produces a back voltage, proportional to speed.' },
      { say: 'The faster it spins, the less voltage is left to push current.' },
      {
        say: 'That explains the motor’s line. At zero speed, all the voltage drives current: stall torque. At top speed, back voltage cancels the supply: no torque.',
        board: {
          title: 'The torque–speed line',
          lines: [
            'Stall torque τ_s: at zero speed (the most torque)',
            'No-load speed ω_0: at zero torque (the most speed)',
            'In between: a straight line',
            'Peak power at half of each: P = τ_s × ω_0 / 4',
          ],
        },
      },
      { say: 'Stall torque is a peak, not a rating. At stall the current is highest and the windings heat fast. The continuous torque rating is lower, set by heat.' },
      {
        say: 'Angular speed in rad/s is rpm × 2π / 60. Mechanical power is torque times that. Keep units honest: N·m times rad/s gives watts.',
        board: {
          title: 'Power of a joint',
          lines: [
            'ω (rad/s) = rpm × 2π / 60',
            'P (W) = τ (N·m) × ω (rad/s)',
            'Joint: 10 N·m at 30 rpm',
            'ω = 30 × 2π / 60 = 3.14 rad/s,  P ≈ 31.4 W',
          ],
        },
      },
      {
        check: {
          ask: 'A motor with a straight-line torque–speed curve stalls at 2 N·m and spins freely at 300 rad/s. At what point does it produce the most power?',
          replies: ['At stall, 2 N·m and 0 rad/s', 'At no-load, 0 N·m and 300 rad/s', 'Near 1 N·m and 150 rad/s', 'It is the same everywhere'],
          right: 2,
          why: 'At stall the speed is zero, so power is zero. At no load the torque is zero, so power is zero again. Between them the product peaks at the midpoint: 1 × 150 = 150 W.',
        },
      },
      {
        lab: {
          title: 'Current is torque',
          at: 1,
          intro: 'Back at the arm bench. The forearm is out horizontal, 0.30 m long, with a hook at the tip and a current meter on the motor. Its own weight is zeroed.',
          steps: [
            {
              do: 'Hang a 1 kg weight on the hook',
              see: 'The motor holds the arm level and the meter reads 1.0 A extra. The torque on the joint is 1 kg × 9.81 × 0.30 m, about 2.9 N·m.',
            },
            {
              do: 'Hang a 2 kg weight instead',
              ask: 'What will the meter read?',
              replies: ['About 1.4 A', 'About 2.0 A', 'About 4.0 A'],
              right: 1,
              why: 'Current is proportional to torque: Kt is a constant. Twice the weight, twice the torque, twice the current. Not four times: that would be a squared law.',
            },
            {
              do: 'Lock the joint and command a big push',
              see: 'The current jumps to the driver’s limit. After a few seconds the driver trips to protect the windings. This is stall: maximum torque, heat building, no motion.',
            },
            {
              do: 'Run the arm free, unloaded, at full command',
              see: 'It swings fast and the current is small. Under load it slows: the torque–speed line, felt from the bench.',
            },
          ],
          record: 'In your own words: why does the meter read twice as much with twice the weight, and why must you not stall for long?',
          after: 'Current tells you torque. When someone says a joint is drawing a lot, they are saying it is working hard.',
        },
      },
      { pause: 'Any questions? The torque–speed line is the key picture for the next part.' },
      {
        say: 'Other actuators exist. Brushless motors last longer and run cooler. Steppers move in set steps. Hydraulics give huge force. Pneumatics are springy.',
        board: {
          title: 'Actuator types',
          lines: [
            'Brushed DC: cheap, simple, brushes wear',
            'Brushless DC: efficient, long life, needs a driver',
            'Stepper: simple positioning, can lose steps',
            'Hydraulic: huge force, pumps and leaks',
            'Pneumatic: fast and light, springy, hard to position',
          ],
        },
      },
      { say: 'The steady, quiet choice for most arms today is a brushless motor with a planetary or harmonic gearbox. It is the default, not a law.' },
      { say: 'A servo is not a motor type but a package: a motor, gearing, an encoder and a controller. Hobby servos and industrial servo drives are both this idea.' },
      {
        say: 'Here is the sizing recipe. Find the joint’s torque and speed. Pick a ratio. Convert back to what the motor must make. Add margin for losses.',
        board: {
          title: 'Sizing a motor',
          lines: [
            'Joint needs 12 N·m. Gearbox 50:1, η = 0.80',
            'Motor torque = 12 / (50 × 0.80) = 0.30 N·m',
            'Joint at 30 rpm needs the motor at 30 × 50 = 1500 rpm',
            'Check both against the motor’s torque–speed line',
            'Then keep margin: a continuous rating above the need',
          ],
        },
      },
      {
        check: {
          ask: 'A joint needs 12 N·m. A gearbox with 100:1 at 80% replaces a 50:1 one. What happens to the motor torque needed?',
          replies: ['It doubles', 'It stays the same', 'It halves', 'It drops to zero'],
          right: 2,
          why: 'Motor torque = joint torque ÷ (N × η). Doubling N halves it: 12 ÷ (100 × 0.8) = 0.15 N·m. But the motor must spin twice as fast for the same joint speed, so check the top speed too.',
        },
      },
      {
        solve: {
          title: 'Power a joint needs',
          prompt: 'A joint must deliver 10 N·m while turning at 30 rpm. How much mechanical power is that, in watts?',
          answer: 31.4,
          tolerance: 0.2,
          unit: 'W',
          hints: [
            'First convert speed: ω = rpm × 2π / 60.',
            'ω = 30 × 2π / 60 = 3.14 rad/s. Now P = τ × ω.',
          ],
          solution: 'ω = 30 × 2π / 60 = 3.1416 rad/s. P = τ × ω = 10 × 3.1416 = 31.4 W. The motor must supply more than this, since the gearbox wastes some: at 80%, about 39 W.',
          after: 'About 31 watts out, about 39 in. The gap is heat in the gearbox.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the steps to choose a motor and gear ratio for a joint?',
          example: 'Find the joint’s torque and speed. Pick a ratio. Divide torque by N × efficiency and multiply speed by N. Check against the motor’s torque–speed line and its continuous rating, with margin.',
        },
      },
    ],
    recap: [
      'Motor torque is proportional to current, and speed is limited by back voltage: a straight torque–speed line.',
      'Stall torque is a peak. The continuous rating, set by heat, is lower.',
      'Power is torque times angular speed, with speed in rad/s.',
      'To size a drive: joint torque ÷ (N × η) for the motor’s torque, joint speed × N for its speed, plus margin.',
    ],
    words: [
      { term: 'actuator', means: 'a part that makes something move, such as a motor' },
      { term: 'stall torque', means: 'the torque at zero speed, a motor’s peak' },
      { term: 'no-load speed', means: 'how fast a motor spins with nothing to turn' },
      { term: 'continuous torque', means: 'the torque a motor can give without overheating' },
      { term: 'servo', means: 'a motor package with gearing, an encoder and a controller' },
    ],
    homework: {
      deed: 'Size a motor for a real joint on paper',
      how: 'Imagine a small arm that lifts a 1 kg load at the end of a 0.5 m link. Compute the torque, pick a gear ratio, and divide to find the motor torque. Then look up one real motor’s datasheet online (stall and continuous torque) and see if it fits.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'rob302-3',
    title: 'Inertia, gravity and the dynamics of an arm',
    minutes: 14,
    goals: [
      'Compute the torque gravity puts on a joint',
      'Estimate the torque needed to accelerate a link',
      'Say how a gear ratio changes the inertia the motor sees',
    ],
    steps: [
      {
        say: 'Kinematics describes motion. Dynamics asks what it costs. To move an arm you pay twice: once to hold it up against gravity, once to speed it up.',
        board: {
          title: 'Arm Dynamics',
          lines: [
            'Holding: torque against gravity',
            'Accelerating: torque = inertia × angular acceleration',
            'Total: τ = I·α + gravity torque (+ friction)',
            'A gear ratio shrinks the load’s inertia by N²',
          ],
        },
      },
      {
        say: 'Gravity first. A link of mass m has its weight acting at its center, a distance r from the joint. The torque is weight times the horizontal distance.',
        board: {
          title: 'Gravity torque on a joint',
          lines: [
            'τ_g = m · g · r · cos θ    (θ from horizontal)',
            'Horizontal: cos 0° = 1, the most torque',
            'Straight up: cos 90° = 0, no torque at all',
            'Rod 2 kg, 0.5 m long, horizontal: r = 0.25 m',
            'τ_g = 2 × 9.81 × 0.25 = 4.9 N·m',
          ],
        },
      },
      { say: 'That is why robot arms are built light, with motors kept near the base. Every kilogram out at the hand costs torque at every joint behind it.' },
      { say: 'A uniform rod’s center is halfway along it. Add a payload at the tip and its weight acts at the full length: m g L. Heavy loads far out are expensive.' },
      { say: 'When the arm points straight up or straight down, gravity pulls along the link and the joint feels no torque. The motor barely works to hold it there.' },
      {
        lab: {
          title: 'Holding current at different angles',
          at: 1,
          intro: 'Back at the arm bench. The motor is holding the shoulder and the meter shows its holding current. We will move the arm and watch the meter.',
          steps: [
            {
              do: 'Hold the arm horizontal',
              see: 'The meter reads its highest holding current, about 2.0 A. The arm’s weight acts at its full horizontal distance from the shoulder.',
            },
            {
              do: 'Raise the arm to 60° above horizontal',
              ask: 'cos 60° is 0.5. What will the meter read now?',
              replies: ['About 1.0 A', 'About 1.7 A', 'About 0.3 A'],
              right: 0,
              why: 'Gravity torque scales with cos θ, and cos 60° = 0.5, so the torque and the current halve. The weight has not changed: only its leverage.',
            },
            {
              do: 'Raise the arm straight up',
              see: 'The current falls to nearly zero. The weight now acts straight down through the joint. The little that remains is friction.',
            },
            {
              do: 'Hang a 1 kg payload at the tip and go horizontal',
              see: 'The current jumps again. The payload’s weight acts at the full 0.30 m, far from the joint, so it adds more torque than its own mass suggests.',
            },
          ],
          record: 'In your own words: why does the holding current change with the arm’s angle?',
          after: 'Same arm, same weight, different leverage. Every arm program has to account for that.',
        },
      },
      {
        say: 'Now acceleration. Newton’s law for rotation: torque equals inertia times angular acceleration, τ = I α. Inertia I is the rotational version of mass.',
        board: {
          title: 'Rotational inertia',
          lines: [
            'τ = I · α      (α in rad/s²)',
            'Point mass at distance r:  I = m r²',
            'Uniform rod about its end: I = (1/3) m L²',
            'Rod 2 kg, 0.5 m: I = (1/3)(2)(0.25) = 0.167 kg·m²',
            'Distance counts squared: reach is costly',
          ],
        },
      },
      { say: 'Distance counts squared. Double the length of a link and its inertia goes up fourfold, or eightfold if the mass grows with it.' },
      { say: 'Long arms are hard to speed up.' },
      {
        say: 'Put both together, and add friction. For one joint of an arm with gravity, the torque the motor must make at each instant is:',
        board: {
          title: 'One joint, both costs',
          lines: [
            'τ = I·α + m·g·r·cos θ + friction',
            'The first term is for speeding up or slowing down',
            'The second is for holding against gravity',
            'Multi-link arms add coupling between the joints',
            'Full form: M(q) q″ + C(q, q′) q′ + G(q) = τ',
          ],
        },
      },
      { pause: 'Questions? The full matrix equation is the same story with every joint and their coupling included. We will not solve it by hand.' },
      { say: 'Now the gearbox. Seen from the motor’s shaft, the load inertia shrinks by N squared.' },
      { say: 'A 50:1 gearbox makes the load feel 2,500 times lighter to the motor.' },
      { say: 'That is a big reason arms work. It also means the motor’s own rotor inertia matters: with a high ratio it can dominate what the controller feels.' },
      {
        check: {
          ask: 'A 50:1 gearbox joins a motor to a load of inertia 0.25 kg·m². What load inertia does the motor see?',
          replies: ['0.25 kg·m²', '0.005 kg·m²', '0.0001 kg·m²', '12.5 kg·m²'],
          right: 2,
          why: 'Reflected inertia is J ÷ N². 0.25 ÷ 2,500 = 0.0001 kg·m². Dividing by N alone (0.005) is the common slip: that is for speed, not for inertia.',
        },
      },
      {
        check: {
          ask: 'The same arm is asked to reach the same point twice as fast, with the same motion shape. What happens to the acceleration torque?',
          replies: ['It stays the same', 'It doubles', 'It halves', 'It roughly quadruples'],
          right: 3,
          why: 'Doing the same move in half the time needs four times the acceleration, since distance goes with time squared. Torque for acceleration, I·α, grows to match: about 4 times.',
        },
      },
      {
        solve: {
          title: 'Torque to start lifting',
          prompt: 'A uniform rod of 2 kg and 0.5 m is held horizontal. It starts to rotate upward about its end at 6 rad/s². Ignoring friction, what torque must the motor make at that instant, in N·m?',
          answer: 5.9,
          tolerance: 0.05,
          unit: 'N·m',
          hints: [
            'Gravity: 2 × 9.81 × 0.25 = 4.9 N·m (horizontal, cos 0° = 1).',
            'Acceleration: I = (1/3)(2)(0.5²) = 0.167, so I·α = 0.167 × 6 = 1.0 N·m. Add them.',
          ],
          solution: 'Gravity: m g (L/2) = 2 × 9.81 × 0.25 = 4.905 N·m. Acceleration: I = (1/3) m L² = 0.1667 kg·m², so I α = 0.1667 × 6 = 1.0 N·m. Total about 5.9 N·m.',
          after: 'About 5.9 N·m. Most of it holds the rod up, which is why many arm joints carry a brake for when the power goes out.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the two jobs a joint motor has, and how arm angle and gearing change each.',
          look: ['gravity', 'acceleration', 'inertia', 'angle', 'ratio'],
          model: 'The motor holds the arm against gravity, which depends on the angle through cos θ and is zero when the link is vertical. It also accelerates the arm, which depends on inertia and acceleration. A gear ratio makes the load’s inertia look N² times smaller to the motor.',
        },
      },
    ],
    recap: [
      'Gravity torque is m g r cos θ: biggest when horizontal, zero when vertical, and a far payload costs more.',
      'Torque to accelerate is I α. A rod about its end has I = (1/3) m L², and distance counts squared.',
      'A joint’s motor must make both: τ = I α + gravity torque + friction.',
      'A gear ratio N makes the load inertia look N² times smaller to the motor.',
    ],
    words: [
      { term: 'inertia', means: 'how strongly something resists a change in its spin; the rotational version of mass' },
      { term: 'angular acceleration', means: 'how fast the spin rate is changing, in rad/s²' },
      { term: 'gravity torque', means: 'the twist the weight of a link puts on a joint' },
      { term: 'reflected inertia', means: 'the load’s inertia as the motor feels it through the gearbox' },
      { term: 'payload', means: 'the load a robot carries at its tool' },
    ],
    homework: {
      deed: 'Hold a weight at arm’s length and calculate the torque',
      how: 'Hold a 1 kg bag (a 1-liter bottle of water is about 1 kg) at your side, then straight out. Measure the distance from your shoulder to the bag, compute m g d for the straight-out case, and compare with the near-zero case. Notice which one is harder to hold.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'rob302-4',
    title: 'Grippers, wheels and legs',
    minutes: 13,
    goals: [
      'Compare parallel-jaw, vacuum and soft grippers for a task',
      'Work out the grip force needed to hold an object by friction',
      'Choose between wheels, tracks and legs for a terrain, and find a wheeled robot’s turn rate',
    ],
    steps: [
      {
        say: 'A robot is only as useful as its hand and its feet. Today: how robots grip things, and how they get around.',
        board: {
          title: 'Grippers, Wheels, Legs',
          lines: [
            'Grippers: jaws, suction, soft fingers',
            'Friction holds the load: 2·μ·N ≥ m·g',
            'Wheels: simple and efficient on flat ground',
            'Legs: rough ground, at a price',
          ],
        },
      },
      { say: 'Whatever sits at the end of an arm is its end effector. The most common is the parallel-jaw gripper: two fingers that close on a part.' },
      { say: 'Simple, strong and cheap, but each one fits a limited range of shapes.' },
      { say: 'A vacuum gripper uses suction cups. It handles boxes and flat sheets fast, with no squeezing.' },
      { say: 'But it needs a sealed, fairly smooth surface, and it fails on porous things.' },
      { say: 'Soft grippers use flexible fingers that wrap around odd shapes. They are gentle on fruit and bags.' },
      { say: 'They hold lighter loads than steel jaws and are harder to control precisely.' },
      {
        lab: {
          title: 'What a gripper can hold',
          at: 0,
          intro: 'Back at the demonstration table. I have a small parallel gripper on a stand, a steel gauge block, a cardboard box and a vacuum cup.',
          steps: [
            {
              do: 'Grip the gauge block with bare steel jaws',
              see: 'The block slips out when you lift. It is smooth and the steel jaws have little friction on it. The block drops back onto the table.',
            },
            {
              do: 'Glue rubber pads on the jaws and try again',
              ask: 'The grip force is the same. Will it hold now?',
              replies: ['Yes, rubber raises the friction coefficient', 'No, the weight is unchanged', 'Only if the jaws are heavier'],
              right: 0,
              why: 'Holding force is 2·μ·N from two jaws. Same N, higher μ, more holding force. That is why industrial jaws carry soft or textured pads.',
            },
            {
              do: 'Lift the cardboard box with the vacuum cup',
              see: 'The cup seals on the flat top and lifts the box with a hiss. No squeezing, so a delicate box is fine.',
            },
            {
              do: 'Try the cup on a rough, porous block of foam',
              see: 'Air leaks through the foam and the cup cannot hold a vacuum. It lets go. A different tool is the right answer there.',
            },
          ],
          record: 'In your own words: how did you decide which gripper fit each object?',
          after: 'Match the hand to the part. The surface, the weight and the shape choose the gripper.',
        },
      },
      {
        say: 'Now the math. Friction force is μ times the normal force. A two-finger gripper has two contacts, and together they must support the weight.',
        board: {
          title: 'Friction grip',
          lines: [
            'Hold: 2 · μ · N ≥ m · g',
            'N = force of each finger',
            'm = 1 kg, μ = 0.5:  N ≥ 9.81 / (2 × 0.5) = 9.8 N',
            'Use a safety factor, 2 or more, for bumps and acceleration',
          ],
        },
      },
      {
        check: {
          ask: 'A gripper holds a part by friction and must also lift it fast upward. What should happen to the grip force?',
          replies: ['It can drop, because the part is moving', 'It should rise, since acceleration adds to the load', 'It does not matter', 'It should be zero'],
          right: 1,
          why: 'Accelerating upward, the fingers must support m(g + a), more than the weight alone. Real designs use a safety factor on top of that so a bump does not drop the part.',
        },
      },
      {
        solve: {
          title: 'Grip force with a margin',
          prompt: 'A two-finger gripper holds a 1 kg part with rubber pads, μ = 0.5. Using a safety factor of 2, what normal force must each finger apply, in newtons?',
          answer: 19.6,
          tolerance: 0.2,
          unit: 'N',
          hints: [
            'Minimum: N = m g / (2μ) = 9.81 / 1 = 9.81 N.',
            'Multiply the minimum by the safety factor of 2.',
          ],
          solution: 'Minimum: 2 μ N = m g, so N = 9.81 ÷ (2 × 0.5) = 9.81 N per finger. With a safety factor of 2: 2 × 9.81 = 19.6 N per finger.',
          after: 'About 20 newtons a finger, a firm pinch. Safety factors are cheap compared with a dropped part.',
        },
      },
      { pause: 'Questions on grippers? Next we leave the hand and talk about getting around.' },
      {
        say: 'Wheels are simple and efficient on flat ground. A differential drive has two driven wheels and a caster, and steers by running one faster.',
        board: {
          title: 'Differential drive',
          lines: [
            'Forward speed v = (v_R + v_L) / 2',
            'Turn rate ω = (v_R − v_L) / W   (W = wheel spacing)',
            'v_R = 0.6, v_L = 0.4 m/s, W = 0.3 m',
            'v = 0.5 m/s,  ω = 0.2 / 0.3 = 0.67 rad/s',
            'Equal speeds: straight. Opposite: spin in place.',
          ],
        },
      },
      { say: 'Wheels climb poorly. A rough rule: a wheel struggles with a step much taller than its own radius.' },
      { say: 'Big wheels and soft tires help. Tracks spread the load and grip loose ground.' },
      {
        say: 'Legs handle stairs, rubble and gaps, because they only need footholds. The price is many motors, harder control and less efficiency on flat floors.',
        board: {
          title: 'Wheels, tracks or legs?',
          lines: [
            'Wheels: flat floors, speed, efficiency, low cost',
            'Tracks: loose or muddy ground, slow, strong grip',
            'Legs: stairs, rubble, steps; many motors',
            'Choose by the terrain and the job, not by looks',
          ],
        },
      },
      { say: 'A common answer is a hybrid: wheels on legs, or tracked bases with arms.' },
      { say: 'Engineers pick the simplest body that does the job. Mina’s rule: wheels until proven otherwise.' },
      {
        check: {
          ask: 'A robot must deliver packages down a smooth hospital hallway and in the elevator. Which body is the best first choice?',
          replies: ['A legged walker with twelve motors', 'A wheeled base', 'A flying robot', 'A tracked tank'],
          right: 1,
          why: 'Smooth floors are exactly where wheels shine: fewer motors, less energy, simpler control. Legs add cost and complexity for terrain this job does not have.',
        },
      },
      {
        note: {
          prompt: 'In your own words: choose a gripper and a way to move for a robot that sorts laundry in a warehouse, and say why.',
          example: 'Soft or vacuum grippers for floppy cloth, on a wheeled base because the floor is flat. Legs and steel jaws would cost more and add nothing.',
        },
      },
    ],
    recap: [
      'Parallel jaws are strong and simple, vacuum suits flat sealed surfaces, soft fingers adapt to odd shapes.',
      'A friction grip holds when 2 μ N is at least m g; add a safety factor, and more for fast motion.',
      'A differential-drive robot has v = (v_R + v_L)/2 and turn rate ω = (v_R − v_L)/W.',
      'Wheels win on flat ground, tracks on loose ground, legs on stairs and rubble, at the cost of complexity.',
    ],
    words: [
      { term: 'end effector', means: 'the hand or tool at the end of an arm' },
      { term: 'parallel-jaw gripper', means: 'a gripper with two flat fingers that close on a part' },
      { term: 'friction coefficient', means: 'a number, μ, that says how strongly two surfaces grip each other' },
      { term: 'differential drive', means: 'steering by driving two wheels at different speeds' },
      { term: 'safety factor', means: 'extra capacity beyond the minimum needed' },
    ],
    homework: {
      deed: 'Find how much pinch force it takes to hold something',
      how: 'Hold a 1-liter water bottle between two fingers. Then dry your fingers and try wet ones, and again with a rubber band around the bottle. Write what changes. Then compute N = m g / (2 μ) for μ = 0.5 and for μ = 0.2 and compare the numbers.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A motor turns at 4,000 rpm and drives a joint through a 40:1 gearbox. How fast does the joint turn?',
    replies: ['100 rpm', '160,000 rpm', '40 rpm', '10 rpm'],
    right: 0,
    why: 'Output speed = input speed ÷ N = 4,000 ÷ 40 = 100 rpm. Multiplying instead would give 160,000, which is what you would see if the gearbox raised speed.',
  },
  {
    ask: 'A joint needs 18 N·m through a 30:1 gearbox that is 80% efficient. What torque must the motor make?',
    replies: ['0.54 N·m', '0.60 N·m', '0.75 N·m', '1.2 N·m'],
    right: 2,
    why: 'Motor torque = 18 ÷ (30 × 0.80) = 18 ÷ 24 = 0.75 N·m. Ignoring efficiency would give 0.60 and leave the motor short.',
  },
  {
    ask: 'Why is a harmonic drive often chosen for the wrist of a precision arm?',
    replies: ['It is the cheapest gearbox', 'It lets the load be pushed backward easily', 'It runs without any friction', 'It gives a high ratio in a compact package with almost no backlash'],
    right: 3,
    why: 'A flexible cup deformed inside a ring gives ratios of 50:1 or more with almost no backlash in a tiny size. It is not cheap, and its high ratio makes it hard to backdrive.',
  },
  {
    ask: 'A DC motor spins freely at 400 rad/s and stalls at 3 N·m. Roughly where is its peak power?',
    replies: ['At stall', 'At no load', 'About 1.5 N·m and 200 rad/s', 'About 3 N·m and 400 rad/s'],
    right: 2,
    why: 'Power is torque times speed and is zero at both ends of the line. The product peaks at the midpoint: 1.5 × 200 = 300 W, one quarter of 3 × 400.',
  },
  {
    ask: 'A joint turns at 60 rpm and delivers 8 N·m. About how much mechanical power is that?',
    replies: ['8 W', '50 W', '480 W', '2 W'],
    right: 1,
    why: 'ω = 60 × 2π / 60 = 6.28 rad/s. P = 8 × 6.28 = 50 W. Using rpm directly would give 480, which mixes units.',
  },
  {
    ask: 'A 3 kg uniform arm link is 0.6 m long. About how much gravity torque does it put on its joint when horizontal?',
    replies: ['17.7 N·m', '8.8 N·m', '1.8 N·m', '5.9 N·m'],
    right: 1,
    why: 'Its weight acts at the center, 0.3 m out: 3 × 9.81 × 0.3 = 8.8 N·m. Using the full length gives 17.7, which would be a payload at the tip.',
  },
  {
    ask: 'The same link is held straight up. What gravity torque does the joint feel?',
    replies: ['The same as horizontal', 'Half of horizontal', 'Almost none', 'Double'],
    right: 2,
    why: 'Gravity torque is m g r cos θ with θ measured from horizontal. Straight up is 90°, and cos 90° is zero: the weight acts through the joint.',
  },
  {
    ask: 'A load has inertia 0.18 kg·m² and is driven through a 30:1 gearbox. What inertia does the motor see?',
    replies: ['0.006 kg·m²', '5.4 kg·m²', '0.18 kg·m²', '0.0002 kg·m²'],
    right: 3,
    why: 'Reflected inertia = J ÷ N² = 0.18 ÷ 900 = 0.0002 kg·m². Dividing by N alone gives 0.006, the usual slip.',
  },
  {
    ask: 'A two-finger gripper must hold a 2 kg part, μ = 0.4, with no safety factor. About how much force does each finger need?',
    replies: ['24.5 N', '49 N', '12 N', '6 N'],
    right: 0,
    why: 'N = m g / (2μ) = 19.6 ÷ 0.8 = 24.5 N per finger. In practice you would double it for safety. Forgetting there are two fingers gives 49 N.',
  },
  {
    ask: 'A differential-drive robot has its wheels 0.4 m apart. The right wheel moves at 0.5 m/s and the left at 0.3 m/s. What is its turn rate?',
    replies: ['0.2 rad/s', '0.5 rad/s', '0.8 rad/s', '0.4 rad/s'],
    right: 1,
    why: 'ω = (v_R − v_L) / W = (0.5 − 0.3) / 0.4 = 0.5 rad/s, turning toward the slower wheel, to the left. Its forward speed is the average, 0.4 m/s.',
  },
];
