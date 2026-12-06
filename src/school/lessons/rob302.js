// ROB 302 — Robot Mechanisms & Dynamics. Professor Hiroshi Tanigawa, the Servo
// Shop, in the Proving Works. Sixteen lessons in four units and the final test; the shape is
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

  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'rob302-5',
    title: 'Gear trains on harder jobs',
    minutes: 13,
    goals: [
      'Find the ratio and efficiency of a gear train with two or more stages',
      'Set the largest ratio a joint’s speed allows',
      'Pick a ratio that suits the load’s inertia, and catch the usual ratio mistakes',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know what a gear ratio does. Now we use it on real joints, where one stage is not enough and every choice costs something.',
        board: {
          title: 'Gear Trains in Practice',
          lines: [
            'Stages multiply: N = N1 × N2 × …',
            'Efficiencies multiply too: η = η1 × η2 × …',
            'Speed sets the top of the ratio',
            'Inertia suggests the middle',
          ],
        },
      },
      { say: 'A joint often needs 50:1 or 100:1. One spur pair tops out near 10:1, so designers stack stages. A two-stage planetary is a very common gearmotor.' },
      {
        say: 'Here is a worked example. A 4:1 stage drives a 5:1 stage. The total ratio is 4 × 5 = 20. Each stage is 95% efficient, so the train is 0.95 × 0.95.',
        board: {
          title: 'Worked example: two stages',
          lines: [
            'Stage 1: 4:1, η = 0.95. Stage 2: 5:1, η = 0.95',
            'N = 4 × 5 = 20',
            'η = 0.95 × 0.95 = 0.9025',
            'Motor 0.5 N·m → 0.5 × 20 × 0.9025 = 9.0 N·m',
          ],
        },
      },
      { say: 'The usual slip is to add the ratios, 4 + 5 = 9. Ratios multiply. A second slip is to use one stage’s efficiency for the whole train.' },
      { say: 'Check it with power. Output power is always a little less than input power. If your output power comes out larger, you slipped somewhere.' },
      {
        solve: {
          title: 'A three-stage gearmotor',
          prompt: 'A gearmotor has three planetary stages: 3:1, 4:1 and 4:1. Each stage is 94% efficient. The motor makes 0.25 N·m. What torque comes out, in N·m?',
          answer: 9.97,
          tolerance: 0.05,
          unit: 'N·m',
          hints: [
            'The total ratio is 3 × 4 × 4 = 48. The total efficiency is 0.94 × 0.94 × 0.94.',
            '0.94³ = 0.8306. Then 0.25 × 48 × 0.8306.',
          ],
          solution: 'N = 3 × 4 × 4 = 48. η = 0.94³ = 0.8306. τ_out = 0.25 × 48 × 0.8306 = 9.97 N·m. Without the losses you would have claimed 12 N·m, 20% too much.',
          after: 'Three stages lose about a sixth of the torque. That is why designers do not add stages they do not need.',
        },
      },
      {
        say: 'Now the top limit. The motor has a highest useful speed. The joint has a speed it must reach. The ratio cannot be more than their quotient.',
        board: {
          title: 'The largest ratio speed allows',
          lines: [
            'N_max = motor speed you can use ÷ joint speed needed',
            'Use rated speed, not no-load speed',
            'Example: 3000 rpm ÷ 30 rpm = 100',
            'Pick a catalog ratio at or below N_max',
          ],
        },
      },
      { say: 'Use the motor’s rated speed, not its no-load speed. Under load a motor runs slower, and a design built on no-load speed will miss its cycle time.' },
      { say: 'Leave a little speed in hand, too. A controller needs room above the target speed to catch up after a bump or a disturbance.' },
      {
        check: {
          ask: 'A motor is rated at 4000 rpm. The joint must turn at 50 rpm. Which ratio is the largest you may choose?',
          replies: ['200:1', '80:1', '50:1 only', '4050:1'],
          right: 1,
          why: 'N_max = 4000 ÷ 50 = 80. A higher ratio gives more torque, but then the joint can never reach 50 rpm. Catalog ratios at or below 80 are all candidates.',
        },
      },
      {
        say: 'Between too little torque and too little speed, inertia gives a good middle. The motor works least to accelerate a load when the inertias match.',
        board: {
          title: 'Matching inertia',
          lines: [
            'Load inertia seen by the motor: J_load / N²',
            'Least motor torque to accelerate: N = √(J_load / J_motor)',
            'Then the motor sees its own inertia again',
            'Real designs land within about 1:1 to 10:1 of match',
          ],
        },
      },
      { say: 'This is a guide, not a law. Many servo makers suggest keeping the reflected load inertia under about ten times the motor’s. Read your maker’s advice.' },
      {
        solve: {
          title: 'The matching ratio',
          prompt: 'An arm joint has a load inertia of 0.32 kg·m². The motor’s rotor inertia is 0.00005 kg·m² (5 × 10⁻⁵). What ratio matches the inertias?',
          answer: 80,
          unit: ':1',
          accept: ['80:1'],
          hints: [
            'N = √(J_load ÷ J_motor).',
            '0.32 ÷ 0.00005 = 6400. The square root of 6400 is …',
          ],
          solution: 'N = √(0.32 ÷ 0.00005) = √6400 = 80. With N = 80, the load looks like 0.32 ÷ 6400 = 0.00005 kg·m² to the motor, the same as its own rotor.',
        },
      },
      { say: 'At the matching ratio, half the motor’s torque spins its own rotor and half spins the load. Any other ratio wastes more of it on one side.' },
      { say: 'That is enough on paper. Let us see whether a real joint’s label tells the truth.' },
      {
        lab: {
          title: 'A spare joint on the arm bench',
          at: 1,
          intro: 'Come to the arm bench. Mina has a spare elbow joint opened up: a motor, a two-stage gearbox and an output flange. Let us read it like an engineer.',
          steps: [
            {
              do: 'Count the teeth on each stage',
              see: 'Stage one: a 14-tooth pinion drives a 56-tooth gear. Stage two: a 12-tooth pinion drives a 60-tooth gear. A label on the housing says 20:1.',
            },
            {
              do: 'Work out the ratio',
              ask: 'What is the total ratio of this train?',
              replies: ['20:1', '9:1', '4:1', '116:1'],
              right: 0,
              why: 'Stage one is 56 ÷ 14 = 4. Stage two is 60 ÷ 12 = 5. Stages multiply: 4 × 5 = 20, which matches the label. Always check a label against the parts.',
            },
            {
              do: 'Clamp the motor shaft and rock the output flange',
              see: 'A dial indicator on the flange edge, 50 mm from the axis, moves about 0.09 mm before the teeth take up. That is roughly 0.1° of backlash at the output.',
            },
            {
              do: 'Turn the motor by hand ten turns',
              see: 'The flange turns half a turn: 10 ÷ 20 = 0.5. The motor spins easily; the flange is stiff to push back. High ratio, low backdrivability.',
            },
          ],
          record: 'Write the ratio, the backlash you saw and one thing you would check before trusting this joint on a robot.',
          after: 'Count, compute, compare with the label, measure the backlash. That is how a joint gets inspected in a real shop.',
        },
      },
      { pause: 'Questions on stacking stages or on the two limits, speed and inertia? Those two bracket every ratio you will ever pick.' },
      { say: 'Your rule of thumb: start at the inertia match, stay under the speed limit, then check that the torque is enough. If it is not, change the motor.' },
      {
        check: {
          ask: 'A design note says “two stages, 6:1 and 8:1, so 14:1”. What is wrong?',
          replies: ['Nothing, ratios add', 'The ratios should be divided', 'Ratios multiply: it is 48:1', 'Only the larger stage counts'],
          right: 2,
          why: 'Each stage divides the speed again, so the ratios multiply: 6 × 8 = 48. Adding them is the most common slip in a gear train, and it understates the torque threefold.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you choose a gear ratio, from the speed limit, the inertia match and the torque check?',
          example: 'The ratio cannot exceed rated motor speed over joint speed. Inertia matching suggests √(J_load/J_motor). Then I check the torque, with every stage’s efficiency multiplied in.',
        },
      },
    ],
    recap: [
      'In a gear train the stage ratios multiply, and so do the stage efficiencies.',
      'The largest ratio is the motor’s rated speed divided by the speed the joint needs.',
      'Matching inertia, N = √(J_load / J_motor), gives the least motor torque to accelerate.',
      'Check a label against the parts, and measure backlash before trusting a joint.',
    ],
    words: [
      { term: 'gear train', means: 'two or more gear stages in a row, whose ratios multiply' },
      { term: 'stage', means: 'one pair or set of gears in a train, with its own ratio' },
      { term: 'rated speed', means: 'the speed a motor can hold under its rated load, lower than its no-load speed' },
      { term: 'inertia match', means: 'a ratio that makes the load’s inertia, seen through the gears, equal the motor’s' },
      { term: 'rotor inertia', means: 'the moment of inertia of the motor’s own spinning part' },
    ],
    homework: {
      deed: 'Check a real gearmotor’s datasheet: ratio, torque and speed',
      how: '1. Find a free online datasheet for a small gearmotor (hobby robotics shops publish them). 2. Write down the ratio, the motor’s no-load speed, the output speed and the stall torque. 3. Check that output speed × ratio ≈ motor speed. 4. If it lists stages, multiply their ratios and compare. 5. Write three lines on what you found, and keep the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'rob302-6',
    title: 'Sizing a motor for a whole move',
    minutes: 14,
    goals: [
      'Break a joint’s move into accelerate, cruise, decelerate and dwell',
      'Find the peak torque and the RMS torque of a move',
      'Check a motor against both its peak and its continuous ratings',
    ],
    steps: [
      {
        say: 'In lesson two you sized a motor for one torque. A real joint does a move again and again. Today we size it for the whole move.',
        board: {
          title: 'Sizing for a Move',
          lines: [
            'A move: accelerate, cruise, decelerate, dwell',
            'Peak torque: the worst instant',
            'RMS torque: the heat over a whole cycle',
            'Peak vs peak rating; RMS vs continuous rating',
          ],
        },
      },
      { say: 'Most moves follow a trapezoid in speed. Speed ramps up, holds steady, ramps down, then the joint waits. Each part asks for a different torque.' },
      {
        say: 'In each part, add the pieces you know: inertia times angular acceleration, plus friction, plus gravity if the joint lifts. Signs matter.',
        board: {
          title: 'Torque in each part of the move',
          lines: [
            'Accelerate: τ = J α + friction (+ gravity)',
            'Cruise: τ = friction (+ gravity)',
            'Decelerate: τ = −J α + friction (+ gravity)',
            'Dwell: τ = holding torque only',
          ],
        },
      },
      { say: 'When the joint slows down, friction helps you, so the torque is smaller than when it speeds up. Many people forget that sign and oversize the motor.' },
      {
        solve: {
          title: 'Peak torque of a move',
          prompt: 'A horizontal joint (no gravity) has load inertia 0.6 kg·m² and friction torque 0.7 N·m. It accelerates at 8 rad/s². What joint torque does it need while accelerating, in N·m?',
          answer: 5.5,
          tolerance: 0.02,
          unit: 'N·m',
          hints: [
            'τ = J α + friction.',
            '0.6 × 8 = 4.8, then add 0.7.',
          ],
          solution: 'τ_acc = J α + τ_f = 0.6 × 8 + 0.7 = 4.8 + 0.7 = 5.5 N·m. While slowing: −4.8 + 0.7 = −4.1 N·m. Cruising: 0.7 N·m.',
        },
      },
      {
        say: 'Peak torque is not the whole story. A motor heats with current squared, and current tracks torque. So heat follows the RMS torque.',
        board: {
          title: 'RMS torque',
          lines: [
            'τ_rms = √( Σ τ_i² t_i / t_total )',
            'Square each torque, weight by its time',
            'Average over the whole cycle, dwell included',
            'Take the square root',
          ],
        },
      },
      { say: 'RMS means root mean square: square each value, average, take the root. Squaring makes the high-torque parts count heavily, as heat does.' },
      { say: 'The dwell counts. A joint that rests half the cycle runs much cooler than one that never stops. Leave the dwell out and you oversize again.' },
      {
        solve: {
          title: 'RMS torque of the cycle',
          prompt: 'The same joint: 5.5 N·m for 0.2 s (accelerate), 0.7 N·m for 0.6 s (cruise), 4.1 N·m for 0.2 s (decelerate, sign does not matter once squared), then 0 for 1.0 s. What is the RMS torque, in N·m?',
          answer: 2.2,
          tolerance: 0.03,
          unit: 'N·m',
          hints: [
            'Squares times times: 30.25 × 0.2, 0.49 × 0.6, 16.81 × 0.2, 0 × 1.0.',
            'They sum to 9.706. Divide by 2.0 s, then take the square root.',
          ],
          solution: 'Σ τ² t = 6.05 + 0.294 + 3.362 + 0 = 9.706. Divide by 2.0 s: 4.853. √4.853 = 2.20 N·m. The peak is 5.5 N·m, but the heat is that of a steady 2.2 N·m.',
        },
      },
      {
        check: {
          ask: 'Which motor rating do you compare the RMS torque with?',
          replies: ['The stall torque', 'The continuous (rated) torque', 'The peak torque', 'The no-load speed'],
          right: 1,
          why: 'RMS torque measures heating over a cycle, so it goes against the continuous rating, which is set by heat. Peak torque goes against the peak rating.',
        },
      },
      { say: 'Now bring it back through the gearbox. Divide each joint torque by N times η to get motor torque, and multiply the joint speed by N for motor speed.' },
      {
        say: 'The last check is a picture. Plot each part of the move as a point, motor speed against torque, and see that every point sits inside the curve.',
        board: {
          title: 'The final checks',
          lines: [
            'Peak motor torque ≤ peak rating',
            'RMS motor torque ≤ continuous rating',
            'Top motor speed ≤ rated speed',
            'Every point inside the torque–speed curve',
            'Margin: aim for 20 to 30% to spare',
          ],
        },
      },
      {
        check: {
          ask: 'A motor passes the RMS check easily but the peak torque is 40% over its peak rating. What happens?',
          replies: ['It will run cool and fine', 'It cannot make the acceleration; the move slows or faults', 'The gearbox makes up the difference', 'Only the dwell gets longer'],
          right: 1,
          why: 'A drive limits current, so the motor simply cannot make the torque. The move falls behind, the controller faults on position error, or the cycle time is missed.',
        },
      },
      { say: 'If peak fails, slow the acceleration, raise the ratio, or pick a bigger motor. If RMS fails, add dwell, shorten the move, or pick a bigger motor.' },
      { pause: 'Questions on peak against RMS? Mixing those two up is the classic mistake in motor sizing.' },
      { say: 'Write down every assumption as you go: friction, payload, cycle time. When the robot changes later, you will know which numbers to redo.' },
      { say: 'Real engineers do this in a spreadsheet or a maker’s sizing tool. Do it by hand once, so you can tell when a tool’s answer is wrong.' },
      {
        explain: {
          ask: 'Explain why a motor needs both a peak check and an RMS check.',
          look: ['peak', 'RMS', 'heat', 'continuous', 'acceleration'],
          model: 'The peak check asks whether the motor can make the hardest instant of the move, the acceleration. The RMS check asks whether it overheats over many cycles, so it is compared with the continuous rating.',
        },
      },
    ],
    recap: [
      'Split a move into accelerate, cruise, decelerate and dwell, and find the torque in each.',
      'Peak torque is checked against the peak rating; RMS torque against the continuous rating.',
      'RMS = √(Σ τ² t / t_total), and the dwell time counts in t_total.',
      'Bring torques through the gearbox with N and η, and keep 20 to 30% margin.',
    ],
    words: [
      { term: 'move profile', means: 'how a joint’s speed changes over one move, often a trapezoid' },
      { term: 'dwell', means: 'the part of a cycle when the joint is at rest' },
      { term: 'RMS torque', means: 'the steady torque that would heat the motor as much as the real, changing one' },
      { term: 'continuous torque', means: 'the torque a motor can make all day without overheating' },
      { term: 'peak torque', means: 'the highest torque a motor can make for a short time' },
    ],
    homework: {
      deed: 'Build a spreadsheet that finds a move’s peak and RMS torque',
      how: '1. In a free spreadsheet (Google Sheets or LibreOffice), make rows for accelerate, cruise, decelerate and dwell. 2. Columns: torque, time, torque² × time. 3. Add a cell for RMS = SQRT(SUM(torque² × time) / SUM(time)). 4. Test it on today’s example: it should give 2.20 N·m. 5. Change the dwell to 0 and write down how much RMS grows. Save the file.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'rob302-7',
    title: 'Gravity torque on a two-link arm',
    minutes: 13,
    goals: [
      'Add up the gravity torque at a shoulder from every link, motor and payload',
      'Find the worst-case pose for a joint',
      'Catch the common slips: wrong distances, forgotten motors, sine for cosine',
    ],
    steps: [
      {
        say: 'Lesson three put one link on one joint. Real arms have two or more links, a payload and motors riding on the arm. The shoulder carries them all.',
        board: {
          title: 'Gravity on a Two-Link Arm',
          lines: [
            'Shoulder torque = g × Σ (mass × horizontal distance)',
            'Measure every distance from the shoulder axis',
            'Count links, motors, gripper and payload',
            'Worst case: everything stretched out level',
          ],
        },
      },
      { say: 'Gravity only pulls down, so only horizontal distance counts. A mass straight above or below the joint adds nothing, however far away it is.' },
      { say: 'Each mass pulls down at its center of mass. Its torque at the shoulder is its weight times its horizontal distance from the shoulder axis.' },
      {
        say: 'A worked example, arm level. Upper link 2 kg, 0.4 m. Forearm 1.5 kg, 0.3 m. Payload 1 kg at the tip. Each link’s center is at its middle.',
        board: {
          title: 'Worked example: arm level',
          lines: [
            'Upper link: 2 kg × 0.20 m = 0.40 kg·m',
            'Forearm: 1.5 kg × (0.40 + 0.15) m = 0.825 kg·m',
            'Payload: 1 kg × 0.70 m = 0.70 kg·m',
            'Sum 1.925 kg·m × 9.81 = 18.9 N·m',
          ],
        },
      },
      { say: 'Notice the forearm’s distance. It is 0.55 m from the shoulder, not 0.15 m. Measuring from the wrong joint is the first slip people make.' },
      {
        solve: {
          title: 'Your turn: the shoulder',
          prompt: 'Arm held level. Upper link: 3 kg, 0.5 m long. Forearm: 2 kg, 0.4 m long. Each center of mass is at the middle of its link. Payload 0.5 kg at the tip. What is the shoulder’s gravity torque, in N·m? Use g = 9.81.',
          answer: 25.5,
          tolerance: 0.15,
          unit: 'N·m',
          hints: [
            'Distances from the shoulder: 0.25 m, 0.5 + 0.2 = 0.7 m, and 0.9 m.',
            '3 × 0.25 + 2 × 0.7 + 0.5 × 0.9 = 2.6 kg·m. Multiply by 9.81.',
          ],
          solution: 'Σ m x = 3 × 0.25 + 2 × 0.70 + 0.5 × 0.90 = 0.75 + 1.40 + 0.45 = 2.60 kg·m. τ = 2.60 × 9.81 = 25.5 N·m.',
        },
      },
      {
        say: 'Now the second slip. The elbow motor rides on the arm, and it is often the heaviest single part. Leave it out and the shoulder is undersized.',
        board: {
          title: 'The forgotten parts',
          lines: [
            'Elbow motor and gearbox, at the elbow',
            'Wrist motors, near the tip',
            'Gripper, cables, brackets, bolts',
            'Tip: weigh real parts when you can',
          ],
        },
      },
      {
        solve: {
          title: 'Add the elbow motor',
          prompt: 'Same arm as before (25.5 N·m), but the elbow motor and gearbox, 0.8 kg, sit at the elbow, 0.5 m from the shoulder. What is the shoulder torque now, in N·m?',
          answer: 29.4,
          tolerance: 0.15,
          unit: 'N·m',
          hints: [
            'The motor adds 0.8 × 9.81 × 0.5.',
            'That is 3.92 N·m. Add it to 25.5.',
          ],
          solution: 'Extra = 0.8 × 9.81 × 0.5 = 3.92 N·m. Total = 25.51 + 3.92 = 29.4 N·m, about 15% more. One forgotten motor is a 15% error.',
        },
      },
      { say: 'In a real design review someone will ask, did you weigh the parts? A kitchen scale beats a guess. A CAD model beats both, if its materials are right.' },
      {
        say: 'Now poses. As in lesson three, a straight arm’s torque goes with the cosine of its angle from level. Level is the worst case; straight up is zero.',
        board: {
          title: 'Pose and the worst case',
          lines: [
            'Straight arm at angle θ from level: τ = τ_level × cos θ',
            'Level: cos 0° = 1, the most torque',
            'Straight up: cos 90° = 0',
            'Bent arms: compute each distance in that pose',
          ],
        },
      },
      { say: 'With a bent arm, find each center’s horizontal distance in that pose, link by link. Then multiply and add exactly as before.' },
      { say: 'The third slip: using sine where cosine belongs, or giving the calculator degrees while it expects radians. Check one easy angle by hand first.' },
      {
        lab: {
          title: 'Checking a two-link model on the arm',
          at: 1,
          intro: 'Come to the arm bench. This arm matches the worked example, and here 1 A of shoulder current makes about 10 N·m. Let us test the model.',
          steps: [
            {
              do: 'Stretch the arm out level, 1 kg payload on',
              see: 'The shoulder draws 2.2 A to hold still: about 22 N·m. The worked example, links and payload only, said 18.9 N·m. The model is about 3 N·m short.',
            },
            {
              do: 'Look for the missing torque',
              ask: 'The model is about 3 N·m low. What is the most likely cause?',
              replies: ['The elbow motor was left out of the model', 'Gravity is stronger at the bench', 'The payload is too light to count', 'The arm is pointing up'],
              right: 0,
              why: 'A 0.6 kg elbow motor 0.40 m out adds 0.6 × 9.81 × 0.40 = 2.4 N·m, giving 21.2 N·m. The last bit is friction and cables.',
            },
            {
              do: 'Keep the upper arm level; let the forearm hang down',
              ask: 'What happens to the shoulder torque?',
              replies: ['It falls: the forearm and payload now sit only 0.40 m out', 'It stays the same', 'It rises'],
              right: 0,
              why: 'Hanging straight down, the forearm and payload sit under the elbow, 0.40 m out instead of 0.55 and 0.70 m. The model now gives 1.64 kg·m × 9.81 = 16.1 N·m.',
            },
            {
              do: 'Read the current in that pose',
              see: 'About 1.7 A, or 17 N·m: the model’s 16.1 N·m plus a little friction. With the motor counted, the model holds in both poses.',
            },
          ],
          record: 'Write both poses, the measured and modeled torques, and what the first gap taught you.',
          after: 'Measure, compare with the model, explain the gap. Reading currents like this is how engineers check a dynamics model on a real robot.',
        },
      },
      { say: 'Real controllers use this. Many arms add a gravity term to their feedback, so the motors hold the weight and the PID loop only fixes the error.' },
      { pause: 'Questions on distances, forgotten masses or poses? Those three are where most arm calculations go wrong.' },
      {
        check: {
          ask: 'An engineer computes the forearm’s torque at the shoulder using 0.15 m, the forearm’s center measured from the elbow. What is the result?',
          replies: ['Correct, since the center is at 0.15 m', 'Too large', 'Correct only when the arm points up', 'Too small: the distance must be from the shoulder'],
          right: 3,
          why: 'Torque at a joint uses the distance from that joint. The forearm’s center is 0.40 + 0.15 = 0.55 m from the shoulder, so 0.15 m badly understates its torque.',
        },
      },
      {
        check: {
          ask: 'Where must you size a shoulder for holding torque?',
          replies: ['Straight up', 'At 45°', 'Stretched out level, with the full payload', 'Folded tight, with no payload'],
          right: 2,
          why: 'Level gives cos θ = 1 and the longest distances. With the payload at the tip, that is the largest gravity torque the joint will ever see.',
        },
      },
      { say: 'Check your own work every time: a level arm, every mass, every distance from the right joint. Then ask if the number is the size you expected.' },
      {
        note: {
          prompt: 'In your own words: list the three common slips in arm gravity torque and how you will catch each one.',
          example: 'Measuring from the wrong joint: I measure every distance from the joint I am sizing. Forgetting motors: I list every part. Sine for cosine: I check level by hand first.',
        },
      },
    ],
    recap: [
      'Shoulder gravity torque = g × Σ (mass × horizontal distance from the shoulder).',
      'Count every mass: links, motors on the arm, gripper and payload.',
      'A straight arm’s torque goes with cos θ; level is the worst case and straight up is zero.',
      'Joint current tracks torque, so it is a quick way to check a model on a real arm.',
    ],
    words: [
      { term: 'center of mass', means: 'the point where a part’s weight can be taken to act' },
      { term: 'moment arm', means: 'the horizontal distance from a joint to where a weight acts' },
      { term: 'worst-case pose', means: 'the position where a joint needs the most torque' },
      { term: 'payload', means: 'the load a robot carries, apart from its own parts' },
    ],
    homework: {
      deed: 'Work out your own shoulder’s torque holding a water bottle',
      how: '1. Fill a 1-liter bottle (about 1 kg). 2. Have someone measure from your shoulder joint to your hand with the arm straight and level (about 0.6 m for many adults). 3. Hold it level for a few seconds only, then lower it. 4. Compute τ = 1 × 9.81 × distance. 5. Do it again with the elbow bent so the bottle is half as far out. Write both torques. Skip this if your shoulder hurts.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'rob302-8',
    title: 'Grip and drive under real loads',
    minutes: 13,
    goals: [
      'Size a gripper’s force for a part that is being accelerated',
      'Find the wheel torque a mobile robot needs on a ramp',
      'Check your own answer with units, limits and a rough estimate',
    ],
    steps: [
      {
        say: 'Lesson four sized a grip for a part held still, and a robot on flat floor. Real robots lift fast and climb ramps. Today we add both.',
        board: {
          title: 'Grip and Drive, Loaded',
          lines: [
            'A part lifted fast feels more than its weight',
            'A ramp adds m g sin θ to the drive force',
            'Then check: units, limits, a rough estimate',
          ],
        },
      },
      { say: 'Then we check our own work, because a wrong number that looks tidy is the most dangerous kind.' },
      { say: 'When the arm lifts a part with upward acceleration a, the fingers must hold m times g plus a, not just m g. Fast pick-and-place arms reach several g.' },
      {
        say: 'So the grip formula grows. Two fingers, friction μ, a safety factor S. Many makers suggest S of 2 or more for a fast arm.',
        board: {
          title: 'Grip force with acceleration',
          lines: [
            'Each finger: N = S × m (g + a) / (2 μ)',
            'a: the upward acceleration of the lift',
            'S: safety factor, often 2 or more',
            'Sideways moves need their own check',
          ],
        },
      },
      {
        solve: {
          title: 'A fast lift',
          prompt: 'A two-finger gripper lifts a 1.5 kg part with an upward acceleration of 3 m/s². The friction coefficient is 0.5 and the safety factor is 2. What force must each finger make, in newtons? Use g = 9.81.',
          answer: 38.4,
          tolerance: 0.2,
          unit: 'N',
          hints: [
            'm (g + a) = 1.5 × 12.81 = 19.2 N.',
            'N = 2 × 19.2 / (2 × 0.5).',
          ],
          solution: 'm (g + a) = 1.5 × (9.81 + 3) = 19.2 N. N = S × 19.2 / (2μ) = 2 × 19.2 / 1.0 = 38.4 N per finger. Ignoring the acceleration would give 29.4 N.',
        },
      },
      { say: 'Now the mobile base. On a ramp, gravity pulls the robot back along the slope with force m g sin θ. The wheels must push at least that much.' },
      {
        say: 'Then the wheel torque is the force times the wheel radius, shared over the driven wheels. Add rolling resistance and acceleration when you know them.',
        board: {
          title: 'Wheel torque on a ramp',
          lines: [
            'Force along the slope: F = m g sin θ',
            'Per driven wheel: F / number of driven wheels',
            'Wheel torque: τ = (F per wheel) × wheel radius',
            'Then add rolling resistance and acceleration',
          ],
        },
      },
      {
        solve: {
          title: 'Climbing a 5° ramp',
          prompt: 'A 20 kg robot climbs a 5° ramp at steady speed on two driven wheels of radius 0.08 m. Ignore rolling resistance. What torque must each wheel make, in N·m? Use g = 9.81.',
          answer: 0.684,
          tolerance: 0.01,
          unit: 'N·m',
          hints: [
            'F = 20 × 9.81 × sin 5° = 196.2 × 0.0872.',
            'That is 17.1 N, so 8.55 N per wheel. Multiply by 0.08 m.',
          ],
          solution: 'F = m g sin θ = 196.2 × 0.0872 = 17.1 N. Per wheel: 8.55 N. τ = 8.55 × 0.08 = 0.684 N·m. Speeding up on the ramp would add m a to F.',
        },
      },
      { say: 'Ramps matter in real buildings. In the U.S., the ADA sets the steepest wheelchair ramp at 1 in 12, about 4.8°.' },
      { say: 'A robot that delivers inside a building should climb at least that, with margin for a heavy load and a slow start halfway up.' },
      {
        check: {
          ask: 'A grip calculation ignores that the arm lifts at 2 g of acceleration. By how much is the needed grip understated?',
          replies: ['Not at all', 'It should be twice as much', 'It should be three times as much', 'It should be half as much'],
          right: 2,
          why: 'The fingers must hold m (g + a). With a = 2g that is m × 3g, three times the weight alone. Fast arms drop parts when this is forgotten.',
        },
      },
      {
        say: 'Now, checking your own work. Every engineer has a short list they run before trusting a number. Here is mine.',
        board: {
          title: 'Check your own answer',
          lines: [
            'Units: do they come out right?',
            'Limits: θ = 0 or a = 0 gives the simple case?',
            'Size: is it about what you would guess?',
            'Second way: rework it another way',
          ],
        },
      },
      { say: 'Try the limits on today’s ramp: at 0° the force is zero, which is right for a level floor with no friction. At 90° it is m g, a straight lift.' },
      { say: 'Try the size: 0.68 N·m is roughly a small hobby gearmotor’s output. For a 20 kg robot on a gentle ramp, that feels right. A result of 68 would not.' },
      {
        check: {
          ask: 'Your answer for a wheel torque comes out in N/m. What does that tell you?',
          replies: ['Units do not matter', 'Something is wrong: torque is N·m, so you divided where you should multiply', 'It is correct for small wheels', 'You need more decimals'],
          right: 1,
          why: 'Torque is force times distance, N·m. A result in N/m means you divided by the radius instead of multiplying. A units check catches it in seconds.',
        },
      },
      { pause: 'Questions on the loaded grip, the ramp or the checks? That list of four is worth keeping on a card by your desk.' },
      { say: 'Unit two is done. You can size gears, motors, arms, grippers and wheels for real moves, and catch your own mistakes. Next, the work as it is paid for.' },
      {
        explain: {
          ask: 'Explain how you would check a wheel-torque answer before you trust it.',
          look: ['units', 'limit', 'estimate', 'zero', 'another way'],
          model: 'I check the units come out in N·m, try a limit like a flat floor where the torque should be near zero, compare with a rough guess, and rework it another way if it matters.',
        },
      },
    ],
    recap: [
      'A part lifted with acceleration a needs grip for m (g + a), times a safety factor.',
      'On a ramp, the wheels must supply m g sin θ, shared over the driven wheels, times the radius.',
      'Check answers with units, limits, a rough estimate and a second method.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test that an answer is about the right size and in the right units' },
      { term: 'limiting case', means: 'a simple extreme, like zero angle, where you already know the answer' },
      { term: 'rolling resistance', means: 'the small force that resists a wheel rolling on a surface' },
      { term: 'driven wheel', means: 'a wheel turned by a motor, as opposed to a free caster' },
    ],
    homework: {
      deed: 'Measure a friction coefficient with a book and a phone',
      how: '1. Lay a phone in a case (or an eraser) on a hardcover book. 2. Slowly tilt the book until the phone just starts to slide, with your hand ready to catch it. 3. Measure the angle with a phone level app, or the rise and length. 4. μ ≈ tan θ. Repeat three times and average. 5. Use your μ to find the grip force for a 0.5 kg part with S = 2, and check the units.',
    },
  },

  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'rob302-9',
    title: 'A customer’s request: specifying a joint',
    minutes: 14,
    goals: [
      'Turn a customer’s request into a written list of requirements',
      'Read the ratings on a real servo motor and gearbox datasheet',
      'Send the customer a short, clear summary of the joint you propose',
    ],
    steps: [
      {
        say: 'Unit three is the work as people are paid to do it. Each lesson is a case. Today’s comes in by email from a customer who packs boxes.',
        board: {
          title: 'The Case: a Box-Lifting Arm',
          lines: [
            'Customer: a small packing plant',
            'Lift boxes up to 3 kg onto a shelf',
            'Reach 0.6 m; one lift every 4 seconds',
            'Their question: what joint do we need?',
          ],
        },
      },
      { say: 'The customer speaks in boxes and seconds. Your job is to turn that into numbers a designer can check: torque, speed, cycle, life and safety.' },
      {
        say: 'Engineers write this as a requirements list. Each line can be tested. “Strong enough” is not a requirement; “holds 46 N·m” is.',
        board: {
          title: 'The requirements list',
          lines: [
            'Payload 3 kg plus a 1 kg gripper, at 0.6 m',
            'Arm link 2.5 kg, center at 0.3 m',
            'Move 90° in 1.0 s, dwell 3.0 s',
            'Safety factor 1.5 on holding torque',
            'Must not drop the load on power loss',
          ],
        },
      },
      { say: 'Each line also has a source. The payload came from the customer; the safety factor came from you. Mark which is which.' },
      { say: 'Ask about what the customer did not say. Heavier boxes next year? A dusty room? Two shifts or three? A question now saves a redesign later.' },
      {
        solve: {
          title: 'Holding torque with margin',
          prompt: 'The joint lifts horizontally out to 0.6 m. Payload and gripper together are 4 kg at 0.6 m; the arm link is 2.5 kg with its center at 0.3 m. With a safety factor of 1.5, what holding torque must the joint have, in N·m? Use g = 9.81.',
          answer: 46.4,
          tolerance: 0.2,
          unit: 'N·m',
          hints: [
            'Gravity torque = 9.81 × (4 × 0.6 + 2.5 × 0.3).',
            'That is 9.81 × 3.15 = 30.9 N·m. Multiply by 1.5.',
          ],
          solution: 'τ_g = 9.81 × (2.40 + 0.75) = 9.81 × 3.15 = 30.9 N·m. With S = 1.5: 30.9 × 1.5 = 46.4 N·m.',
        },
      },
      { say: 'Now to the catalogs. Motor and gearbox makers publish datasheets, and every engineer learns to read them fast. The numbers that matter are few.' },
      {
        say: 'Learn to tell rated from peak. Rated values are what the part does all day. Peak values are what it survives for a moment.',
        board: {
          title: 'Reading a datasheet',
          lines: [
            'Rated (continuous) torque: all day, at rated speed',
            'Peak torque: short bursts, often 3 × rated',
            'Rated speed, rotor inertia, Kt',
            'Gearbox: ratio, rated and peak output torque, η',
            'Holding brake: yes or no, and its torque',
          ],
        },
      },
      { say: 'The footnotes matter. A rating may assume a heat sink, 25 °C air, or a given duty cycle. A joint in a hot cabinet may get less than the page says.' },
      {
        check: {
          ask: 'A gearbox lists “rated output torque 50 N·m, peak 120 N·m”. Your joint holds 31 N·m for hours. Which number do you compare with?',
          replies: ['The peak, 120 N·m', 'Neither; only the ratio matters', 'The rated, 50 N·m', 'The average of the two'],
          right: 2,
          why: 'A long hold is continuous duty, so it goes against the rated torque. 31 is under 50 with margin. The peak covers brief starts and stops, not hours.',
        },
      },
      {
        solve: {
          title: 'Motor torque behind a harmonic drive',
          prompt: 'You pick a 100:1 harmonic drive that is 75% efficient. The joint needs 46.4 N·m. What torque must the motor make, in N·m?',
          answer: 0.619,
          tolerance: 0.005,
          unit: 'N·m',
          hints: [
            'Motor torque = joint torque ÷ (N × η).',
            '46.4 ÷ (100 × 0.75) = 46.4 ÷ 75.',
          ],
          solution: 'τ_m = 46.4 ÷ (100 × 0.75) = 46.4 ÷ 75 = 0.619 N·m. A small servo motor rated near 0.64 N·m continuous would fit, if its speed also passes.',
        },
      },
      { say: 'Check speed too. A 90° move in 1.0 s on a trapezoid peaks near 2.4 rad/s, about 23 rpm. Through 100:1 that is 2300 rpm, under a 3000 rpm motor.' },
      {
        check: {
          ask: 'Which of these is a requirement a test could prove or disprove?',
          replies: ['The arm should be strong', 'The arm should be fast enough', 'The joint holds 46 N·m at 0.6 m reach', 'The arm should be reliable'],
          right: 2,
          why: 'Only the third gives a number and a unit someone could measure. The others are wishes until they are turned into numbers.',
        },
      },
      { say: 'Check inertia too. Through 100:1 the load looks tiny to the motor, so this ratio favors holding over fast starts. That suits a slow shelf job.' },
      { say: 'The last line said the load must not drop on power loss. That calls for a motor with a holding brake, which clamps the shaft when power is off.' },
      { pause: 'Questions on requirements or datasheets? Next you tell the customer, in words they use.' },
      {
        say: 'The customer does not want your spreadsheet. They want to know it will work, what it is, and what you assumed. Keep the email short.',
        board: {
          title: 'The email to the customer',
          lines: [
            'One line: what you recommend',
            'The key numbers, with units',
            'What you assumed, so they can correct you',
            'The next step and when',
          ],
        },
      },
      {
        code: {
          title: 'Email the customer',
          kind: 'write',
          prompt: 'Write a short email to the packing-plant customer recommending a joint: the motor and gearbox, the key numbers, your assumptions, and the next step.',
          starter: 'Hi, the arm will be fine. Thanks.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Gives the torque in N·m', uses: 'N·m|Nm|newton', flags: 'i' },
            { name: 'Names the gearbox or ratio', uses: 'harmonic|gearbox|100:1|ratio', flags: 'i' },
            { name: 'States an assumption', uses: 'assum', flags: 'i' },
            { name: 'Mentions the brake or power loss', uses: 'brake|power', flags: 'i' },
            { name: 'Proposes a next step', uses: 'next|call|meet|confirm|review', flags: 'i' },
          ],
          hints: [
            'Start with the recommendation in one sentence: “We recommend a servo motor with a holding brake and a 100:1 harmonic gearbox.”',
            'Then the numbers (46 N·m with a 1.5 safety factor), your assumptions (3 kg boxes, 0.6 m, one lift every 4 s), and a next step such as a short call.',
          ],
          solution: 'Hi Dana,\n\nWe recommend a servo motor with a holding brake, driving the arm through a 100:1 harmonic gearbox. The joint needs about 31 N·m to hold a full box at 0.6 m; we sized it for 46 N·m, a 1.5 safety factor. The motor needs about 0.62 N·m and 2,300 rpm, well inside a standard servo.\n\nWe assumed boxes up to 3 kg, a 1 kg gripper, and one lift every 4 seconds. If boxes may get heavier, please tell us now. The brake holds the arm if power is lost.\n\nNext step: a 20-minute call this week to confirm these numbers.\n\nBest,\nSam',
          review: 'Look for a one-line recommendation, the key torque in N·m with the safety factor, the gearbox, the stated assumptions, the brake and a concrete next step, all in plain words.',
          after: 'Short, honest and testable. A customer can say yes to that, or correct an assumption before it costs anyone money.',
        },
      },
      {
        explain: {
          ask: 'Explain why you list your assumptions in the email instead of only the answer.',
          look: ['assumption', 'customer', 'correct', 'change', 'redesign'],
          model: 'The answer is only right if the assumptions are. Listing them lets the customer correct a wrong one, like heavier boxes, before parts are bought.',
        },
      },
    ],
    recap: [
      'Turn a request into requirements that can be tested, with numbers and units.',
      'Compare continuous loads with rated values, and brief bursts with peak values.',
      'A joint that holds a load against gravity needs a holding brake for power loss.',
      'Tell the customer the recommendation, key numbers, assumptions and next step.',
    ],
    words: [
      { term: 'requirement', means: 'a need written so it can be tested, with a number and a unit' },
      { term: 'datasheet', means: 'the maker’s page of ratings and dimensions for a part' },
      { term: 'rated torque', means: 'the torque a part can deliver continuously' },
      { term: 'holding brake', means: 'a brake on a motor that clamps the shaft when power is off' },
      { term: 'duty cycle', means: 'the share of time a part is working rather than resting' },
    ],
    homework: {
      deed: 'Write a one-page spec for a joint from a real datasheet',
      how: '1. Pick a real servo or smart actuator with a free datasheet online. 2. On one page, list its rated torque, peak torque, rated speed, weight, and whether it has a brake. 3. Under it, write a made-up job it could do (a payload and reach) and check the holding torque with a 1.5 safety factor. 4. End with a three-line email saying whether it fits. Save the page.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'rob302-10',
    title: 'Safety review: standards, brakes and stops',
    minutes: 14,
    goals: [
      'Name the main robot safety standards and what each covers',
      'Run a simple risk assessment and reduce risk in the right order',
      'Work out how far a moving arm travels before it stops',
    ],
    steps: [
      {
        say: 'Today’s case: your arm design goes to a design review before anything is built. The first question in every review is, how can it hurt someone?',
        board: {
          title: 'The Case: a Safety Review',
          lines: [
            'The box arm from last lesson',
            'A person loads the shelf nearby',
            'What can hurt them, and how do we stop it?',
            'Standards, risk assessment, stops and brakes',
          ],
        },
      },
      { say: 'Industrial robots have their own standards. They are long, but every robotics engineer knows what they cover and where to look.' },
      {
        say: 'Worldwide, ISO 10218 is the robot standard, in two parts. It was revised in 2025. In the U.S. the matching standard is ANSI/A3 R15.06.',
        board: {
          title: 'The standards',
          lines: [
            'ISO 10218-1: the robot itself',
            'ISO 10218-2: the robot cell and its integration',
            'U.S.: ANSI/A3 R15.06, adopting ISO 10218',
            'Cobots: ISO/TS 15066 first set body-contact limits',
            'OSHA: lockout/tagout, 29 CFR 1910.147',
          ],
        },
      },
      { say: 'You do not need to memorize them. You need to know which one applies, read the right clause, and show the reviewer you did.' },
      { say: 'OSHA has no rule just for robots, but its general rules apply. Before anyone services the arm, its energy is locked out and tagged.' },
      {
        say: 'A risk assessment lists each hazard and how bad and how likely it is. Then you reduce it, in a fixed order: design first, warnings last.',
        board: {
          title: 'Reduce risk in this order',
          lines: [
            '1 Design it out: less force, less speed, no pinch points',
            '2 Guard it: fences, light curtains, area scanners',
            '3 Warn and train: signs, procedures, training',
            'Then check what risk is left, and write it down',
          ],
        },
      },
      {
        check: {
          ask: 'The arm can pinch a hand between the link and the shelf. Which fix comes first in the order of risk reduction?',
          replies: ['Redesign so the gap is never smaller than a hand can be caught in', 'A warning sticker on the shelf', 'Training the operator', 'A note in the manual'],
          right: 0,
          why: 'Designing the hazard out comes first, because it works even when people forget. Guards come next, then warnings and training, which rely on people.',
        },
      },
      { say: 'Next, stopping. Cutting power does not stop an arm. It coasts, and a gravity-loaded joint falls. That is why stops are designed, not assumed.' },
      { say: 'IEC 60204-1 names three stop categories. Category 0 cuts power at once. Category 1 brakes under control, then cuts power.' },
      { say: 'Category 2 brakes under control and keeps power on, holding the arm still. The risk assessment decides which stop each case needs.' },
      {
        say: 'Every stop takes distance. The arm moves on through the reaction time, then slows. All of that space must be clear when it stops.',
        board: {
          title: 'Stopping distance',
          lines: [
            'd = v × t_r + v² / (2 a)',
            'v: speed when the stop is triggered',
            't_r: reaction time of sensors and controls',
            'a: deceleration while braking',
          ],
        },
      },
      {
        solve: {
          title: 'How far before it stops?',
          prompt: 'The arm’s tool moves at 1.5 m/s when a light curtain is broken. The system takes 0.1 s to react, then slows at 5 m/s². How far does the tool travel before it stops, in meters?',
          answer: 0.375,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'During the reaction: 1.5 × 0.1 = 0.15 m.',
            'While braking: 1.5² ÷ (2 × 5) = 2.25 ÷ 10.',
          ],
          solution: 'd = v t_r + v² / (2a) = 1.5 × 0.1 + 2.25 / 10 = 0.15 + 0.225 = 0.375 m. The tool can sweep that far after the beam breaks. Where the curtain itself goes is set by ISO 13855, from a hand’s approach speed and the whole stop time.',
          after: 'Almost 40 cm of travel after the beam is broken. That is why the space around a robot is planned, not guessed.',
        },
      },
      {
        lab: {
          title: 'Testing the stop and the brakes',
          at: 1,
          intro: 'Come to the arm bench. Mina runs a stop test every week. Safety glasses on, and stay behind the yellow line while the arm moves.',
          steps: [
            {
              do: 'Watch the arm run its test move at slow speed',
              see: 'The tool sweeps at about 0.25 m/s, the slow speed used for testing. Mina’s hand is on the emergency stop.',
            },
            {
              do: 'Mina presses the emergency stop',
              see: 'The arm halts within a few millimeters. You hear a click from each joint: the holding brakes engaging as power drops.',
            },
            {
              do: 'Look at the shoulder with power off',
              ask: 'The arm is stretched out level with power off. What keeps it from falling?',
              replies: ['The holding brakes on the joints', 'The motor’s magnets alone', 'Friction in the cables', 'Nothing; it is falling slowly'],
              right: 0,
              why: 'With power off the motor makes no torque. The spring-applied brakes clamp each shaft. That is why a gravity-loaded joint must have one.',
            },
            {
              do: 'Read the log of stop times',
              see: 'The log shows each week’s stop time and distance. This week matches last month within a few milliseconds. A growing stop time means worn brakes.',
            },
          ],
          record: 'Write what happened when the stop was pressed, and why a weekly log of stop times is useful.',
          after: 'Test, log, compare. A safety system you never test is only a hope.',
        },
      },
      { say: 'Brakes need sizing too. A common rule is a brake torque at least 1.5 to 2 times the largest gravity torque on that joint. Check your maker’s advice.' },
      { pause: 'Questions on standards, risk or stopping? Safety is the part of the job you never get to skip.' },
      {
        check: {
          ask: 'Why is lockout/tagout used before someone reaches into the robot cell to fix it?',
          replies: ['It makes the robot faster after the repair', 'It is only paperwork', 'It locks the controller’s software', 'So no one can turn the energy back on while a person is inside'],
          right: 3,
          why: 'The worker puts their own lock and tag on the energy source. Only they can remove it, so the robot cannot start while they are in its reach.',
        },
      },
      { say: 'Your review ends with a written record: hazards, the fix for each, the risk left over, and who signed it. That record protects people and you.' },
      {
        note: {
          prompt: 'In your own words: list two hazards of the box arm and how you would reduce each, in the right order.',
          example: 'Pinch at the shelf: design a gap a hand cannot be caught in. Being hit while loading: a light curtain that stops the arm, placed by ISO 13855 so the arm stops before a hand gets near.',
        },
      },
    ],
    recap: [
      'ISO 10218-1 and -2 cover robots and robot cells; in the U.S. ANSI/A3 R15.06 adopts them.',
      'Reduce risk in order: design it out, guard it, then warn and train.',
      'Stopping distance = v t_r + v² / (2a); that space must be clear, and ISO 13855 sets guard distances.',
      'Gravity-loaded joints need holding brakes, tested and logged on a schedule.',
    ],
    words: [
      { term: 'risk assessment', means: 'a written list of hazards, how bad and how likely each is, and how it is reduced' },
      { term: 'light curtain', means: 'a row of light beams that stops a machine when something crosses it' },
      { term: 'stopping distance', means: 'how far a machine moves after a stop is triggered' },
      { term: 'lockout/tagout', means: 'locking and tagging a machine’s energy off before working on it' },
      { term: 'stop category', means: 'how a machine stops: power cut at once, braked then cut, or braked with power kept' },
    ],
    homework: {
      deed: 'Write a risk assessment of a machine in your home',
      how: '1. Pick a machine you already use: a robot vacuum, a blender, a paper shredder. Do not open it or defeat any guard. 2. List three hazards (pinch, cut, trip, heat). 3. For each, write the safeguard the maker already designed in, and whether it is design, guard or warning. 4. Suggest one improvement. 5. Keep it as a one-page table.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'rob302-11',
    title: 'Field trouble: a joint that overheats and shakes',
    minutes: 14,
    goals: [
      'Find the root cause of an overheating joint from its data',
      'Estimate a joint’s natural frequency from its stiffness and inertia',
      'Write a short failure report a team can act on',
    ],
    steps: [
      {
        say: 'A service ticket arrives. A customer’s arm faults with “motor overtemperature” every afternoon, and the wrist shakes after fast moves.',
        board: {
          title: 'The Case: a Service Ticket',
          lines: [
            'Fault: elbow motor overtemperature, after 2 p.m.',
            'Also: wrist rings for half a second after stops',
            'Ran fine for a year',
            'What changed?',
          ],
        },
      },
      { say: 'The best first question in troubleshooting is what changed. A machine that ran fine for a year did not forget how to work.' },
      { say: 'Gather facts before theories. Pull the controller logs, ask the operators, look at the arm. Write down what you see, not what you guess.' },
      {
        say: 'Here is what the logs show. The cycle time was cut from 6 to 4 seconds last month. RMS current rose from 3 A to 4 A.',
        board: {
          title: 'What the data show',
          lines: [
            'Cycle time cut from 6 s to 4 s last month',
            'Elbow RMS current: 3 A before, 4 A now',
            'Afternoon: the room is 8 °C warmer',
            'Motor winding resistance: 0.8 Ω',
          ],
        },
      },
      { say: 'Heat in the windings goes with current squared: P = I²R. A third more current makes far more than a third more heat.' },
      {
        solve: {
          title: 'The heat in the windings',
          prompt: 'The winding resistance is 0.8 Ω. The RMS current rose from 3 A to 4 A. What is the copper loss now, in watts?',
          answer: 12.8,
          tolerance: 0.05,
          unit: 'W',
          hints: [
            'P = I² R.',
            '4² × 0.8 = 16 × 0.8.',
          ],
          solution: 'P = I²R = 4² × 0.8 = 12.8 W. Before it was 3² × 0.8 = 7.2 W. The heat rose by 78%, and the warmer afternoon air took away the last of the margin.',
        },
      },
      {
        check: {
          ask: 'What is the root cause of the overtemperature faults?',
          replies: ['The afternoon heat alone', 'A faulty temperature sensor', 'The faster cycle raised RMS torque beyond what the motor can shed in warm air', 'The motor got old'],
          right: 2,
          why: 'The shorter cycle cut the dwell, so RMS current rose and heat rose 78%. The warm afternoon is a contributor, not the cause; it ran fine in warm afternoons for a year.',
        },
      },
      { say: 'Notice the trap. The fault comes in the afternoon, so heat in the room looks guilty. But the room was just as warm last summer, and the arm was fine.' },
      { say: 'The fixes follow the cause: restore some dwell, ease the acceleration, add cooling, or fit a larger motor. Each has a cost; the customer picks.' },
      {
        say: 'Now the shaking wrist. A joint is a spring and a mass: the gearbox twists a little under load. It rings at its natural frequency.',
        board: {
          title: 'A joint is a spring',
          lines: [
            'k: torsional stiffness, N·m per radian',
            'J: inertia of the load on the joint',
            'f_n = (1 / 2π) × √(k / J)',
            'Heavier tool or softer joint: lower f_n',
          ],
        },
      },
      {
        solve: {
          title: 'The wrist’s ringing',
          prompt: 'The wrist gearbox has a torsional stiffness of 20,000 N·m/rad. The new, heavier tool gives an inertia of 0.5 kg·m² about the joint. What is the natural frequency, in hertz?',
          answer: 31.8,
          tolerance: 0.2,
          unit: 'Hz',
          hints: [
            '√(k / J) = √(20,000 / 0.5) = √40,000 = 200 rad/s.',
            'Divide by 2π to get hertz.',
          ],
          solution: '√(20,000 / 0.5) = 200 rad/s. f_n = 200 / (2π) = 31.8 Hz. The old, lighter tool rang higher, above what the hard stops stirred up. At 31.8 Hz the ringing sits low enough that every fast stop excites it.',
        },
      },
      { say: 'So a second change: the customer fitted a heavier tool. The fix may be a lighter tool, a stiffer gearbox, or retuning the controller for the new load.' },
      {
        check: {
          ask: 'The customer swaps to an even heavier tool, doubling the inertia. What happens to the wrist’s natural frequency?',
          replies: ['It doubles', 'It halves', 'It stays the same', 'It falls by about 30%, to 1/√2 of before'],
          right: 3,
          why: 'f_n goes with √(k / J). Doubling J divides f_n by √2, about 1.41, so 31.8 Hz becomes about 22.5 Hz: lower, but not half.',
        },
      },
      { say: 'Before you close the ticket, test the fix on the real arm and watch a full afternoon of logs. A fix you have not seen work is a guess.' },
      { pause: 'Questions on the heat or the ringing? Two symptoms, two changes, and both were in the data.' },
      { say: 'Ask why more than once. Why the fault? Heat. Why heat? More current. Why? A shorter cycle. Why? A new order. Teams call this the five whys.' },
      {
        say: 'Now the report. It goes to the customer and to your own team, so the next engineer does not start from zero.',
        board: {
          title: 'The failure report',
          lines: [
            'Problem: what happened, when, how often',
            'Root cause: with the data that prove it',
            'Fix: what we did or recommend',
            'Prevention: what stops it happening again',
          ],
        },
      },
      {
        code: {
          title: 'The failure report',
          kind: 'write',
          prompt: 'Write the failure report for the overheating elbow in four short paragraphs: problem, root cause, fix, prevention.',
          starter: 'The robot broke. We fixed it.',
          tests: [
            { name: 'Four or five paragraphs', paragraphs: [4, 5] },
            { name: 'Between 80 and 220 words', words: [80, 220] },
            { name: 'Names the root cause', uses: 'root cause|cause', flags: 'i' },
            { name: 'Uses the data: current, watts or cycle time', uses: '\\d+(\\.\\d+)?\\s?(A|W|s)\\b' },
            { name: 'Says how to prevent it', uses: 'prevent|future|again|check', flags: 'i' },
          ],
          hints: [
            'Paragraph one: the fault, when it happens and since when. Paragraph two: the cause, with the numbers (6 s to 4 s, 3 A to 4 A, 7.2 W to 12.8 W).',
            'Paragraph three: the fix you recommend. Paragraph four: how to prevent it, such as rechecking RMS torque whenever the cycle time changes.',
          ],
          solution: 'Problem: since last month the elbow motor faults on overtemperature most afternoons, after about 2 p.m.\n\nRoot cause: the cycle time was cut from 6 s to 4 s, which shortened the dwell. RMS current rose from 3 A to 4 A, so winding loss rose from 7.2 W to 12.8 W. The warmer afternoon air removed the last of the margin.\n\nFix: we recommend a 5 s cycle with gentler acceleration, which lowers RMS current; we will confirm it in the logs. If 4 s is required, a larger motor is needed.\n\nPrevention: any change to cycle time or payload must be checked against the motor’s continuous rating before it goes live.',
          review: 'Look for four clear parts, a root cause backed by real numbers, a fix that follows from the cause, and a prevention step that would catch it next time.',
          after: 'A report like that ends the argument and teaches the next engineer. Most of a field engineer’s value is in reports like it.',
        },
      },
      {
        explain: {
          ask: 'Explain why “the room was hot” is not the root cause, even though the faults came in the afternoon.',
          look: ['changed', 'cycle', 'current', 'contributor', 'a year'],
          model: 'The arm ran through warm afternoons for a year. What changed was the shorter cycle, which raised the current and heat. The warm room only removed the last margin, so it contributes but is not the cause.',
        },
      },
    ],
    recap: [
      'Troubleshoot by asking what changed, and gather data before theories.',
      'Winding heat goes with current squared, P = I²R; a small rise in current is a big rise in heat.',
      'A joint rings at f_n = (1/2π)√(k/J); a heavier tool lowers it.',
      'A failure report gives the problem, root cause with data, fix and prevention.',
    ],
    words: [
      { term: 'root cause', means: 'the change or fault that, if removed, stops the problem' },
      { term: 'copper loss', means: 'heat made in a motor’s windings by current, I²R' },
      { term: 'torsional stiffness', means: 'how much torque it takes to twist a part by one radian' },
      { term: 'natural frequency', means: 'the rate at which a spring and mass ring when disturbed' },
      { term: 'five whys', means: 'asking why again and again to get from a symptom to its root cause' },
    ],
    homework: {
      deed: 'Write a failure report for something that broke at home',
      how: '1. Pick something that failed: a zipper, a hinge, a phone cable, a toy. 2. Ask why five times and write each answer. 3. Write a four-part report: problem, root cause, fix, prevention, in under a page. 4. If you can, add a photo of the failed part. Do not take apart anything that plugs into the wall.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'rob302-12',
    title: 'Handoff to the shop: parts, fits and the BOM',
    minutes: 13,
    goals: [
      'Build a bill of materials that a shop and a buyer can use',
      'Choose a shaft-and-bore fit and read it with calipers',
      'Find the push a lead screw makes from its torque and lead',
    ],
    steps: [
      {
        say: 'The design passed review. Now it goes to people who will buy parts and machine them. Today’s case is the handoff, and it lives or dies on details.',
        board: {
          title: 'The Case: the Handoff',
          lines: [
            'A linear axis for the box arm’s shelf',
            'Bought parts: motor, lead screw, bearings',
            'Made parts: the housing, machined here',
            'You send: a BOM, drawings, a short note',
          ],
        },
      },
      { say: 'The bill of materials, the BOM, is a spreadsheet of every part. Buyers order from it, the shop builds from it, and service fixes from it.' },
      {
        say: 'A good BOM has one row a part and the same columns every time. Every part gets a number, and every number means one thing forever.',
        board: {
          title: 'A BOM row',
          lines: [
            'Item · Part number · Description · Qty',
            'Make or buy · Supplier · Unit cost · Total',
            'Revision of the drawing it was built to',
            'Example: 7 · 6001-2RS · bearing 12×28×8 · 2 · buy',
          ],
        },
      },
      { say: 'Revisions matter. When a drawing changes, its letter changes, and the BOM says which letter. Otherwise old and new parts get mixed.' },
      { say: 'Bearings and screws are bought, not made. Standard parts like a 6001 bearing are cheap and come from many suppliers. Use them where you can.' },
      {
        say: 'Today’s axis is a lead screw. Turning the screw pushes a nut along it. Its lead is how far the nut moves in one turn.',
        board: {
          title: 'Lead screw force',
          lines: [
            'F = 2π η T / L',
            'T: screw torque. L: lead, in meters a turn',
            'Lead screws (sliding nut): η often 0.3 to 0.7',
            'Ball screws: η about 0.9',
          ],
        },
      },
      {
        solve: {
          title: 'The push of a lead screw',
          prompt: 'A motor turns a lead screw with 0.3 N·m. The lead is 8 mm a turn and the efficiency is 40%. What force does the nut push with, in newtons?',
          answer: 94.2,
          tolerance: 0.5,
          unit: 'N',
          hints: [
            'Lead in meters: 0.008 m.',
            'F = 2π × 0.4 × 0.3 / 0.008.',
          ],
          solution: 'F = 2π η T / L = 6.283 × 0.4 × 0.3 / 0.008 = 0.754 / 0.008 = 94.2 N. A ball screw at 90% would push 212 N with the same motor.',
        },
      },
      { say: 'Check it with energy. In one turn the motor gives 2π T and the nut gives F × L. With η they match: the formula is just energy in and out.' },
      { say: 'A low-efficiency lead screw has a useful side: it often will not backdrive, so a load cannot push it back. A ball screw usually needs a brake.' },
      {
        say: 'Now the made part. The bearing sits in a bore in the housing. Too loose and it rattles; too tight and it cannot be pressed in. The fit is a choice.',
        board: {
          title: 'Fits',
          lines: [
            'Clearance fit: shaft smaller than hole; slides',
            'Transition fit: may be slightly loose or tight',
            'Interference (press) fit: shaft bigger; pressed in',
            'Standard fits are tabled in ISO 286 and ANSI B4.2',
          ],
        },
      },
      { say: 'Tolerance costs money. A tighter tolerance means slower cutting and more checking. Ask for tight only where the part needs it.' },
      {
        lab: {
          title: 'Checking a bore at the machining center',
          at: 2,
          intro: 'Come to the machining center. Gus just cut a bearing housing. Before it goes to assembly, we check the bore. Glasses on; the spindle is stopped.',
          steps: [
            {
              do: 'Zero the digital calipers, then measure the bore',
              see: 'The calipers read 27.99 mm. Gus says calipers are for a first look; for a bearing bore he uses a bore gauge set against a ring gauge.',
            },
            {
              do: 'Read the bore gauge',
              see: 'The bore gauge reads 27.993 mm. The drawing calls for 28 mm, −0.020 to +0.000, a light press for the 28 mm bearing’s outer ring.',
            },
            {
              do: 'Compare with the drawing',
              ask: 'Is the bore within its tolerance of 27.980 to 28.000 mm?',
              replies: ['Yes, 27.993 is inside the range', 'No, it is too large', 'No, it is too small', 'You cannot tell without the BOM'],
              right: 0,
              why: '27.993 lies between 27.980 and 28.000, so it passes. Gus writes the reading on the inspection sheet, with the gauge used and the date.',
            },
            {
              do: 'Look at the inspection sheet',
              see: 'Each feature on the drawing has a line: the size asked, the size measured, pass or fail, and initials. This sheet travels with the part.',
            },
          ],
          record: 'Write the bore size, its tolerance, and why you would use a bore gauge instead of calipers here.',
          after: 'A drawing with a tolerance, a gauge that can read it, and a record. That is how a part made here fits a bearing made across the world.',
        },
      },
      {
        check: {
          ask: 'A bearing must slide freely onto a shaft so it can be removed by hand. Which fit do you call for?',
          replies: ['An interference fit', 'A clearance fit', 'A press fit with heat', 'Any fit; it does not matter'],
          right: 1,
          why: 'A clearance fit leaves the shaft a little smaller than the hole, so the part slides on and off. Interference fits need a press, or heat, to assemble.',
        },
      },
      { say: 'Gus’s rule: if it is not on the drawing, the shop will guess. Put every size that matters on the drawing, with its tolerance.' },
      { pause: 'Questions on the BOM, the screw or the fit? These details are what the shop will call you about.' },
      { say: 'Last, the note. Tell the shop what matters most: the bearing bore, the screw alignment, and who to call. A good handoff gets fewer phone calls.' },
      {
        check: {
          ask: 'The shop orders the wrong bearing because two BOM rows used the same part number for different bearings. What rule was broken?',
          replies: ['Quantities must be even', 'Costs must be listed', 'One part number must mean one part, always', 'Bought parts need drawings'],
          right: 2,
          why: 'A part number must point to exactly one part, forever. If two parts share one, a buyer or assembler will eventually use the wrong one.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what three things must a handoff to the shop include, and why each matters?',
          example: 'A BOM so the right parts are bought, drawings with tolerances so made parts fit, and a short note saying what matters most and who to call.',
        },
      },
    ],
    recap: [
      'A BOM lists every part with a unique part number, quantity, make or buy, supplier and cost.',
      'A lead screw pushes F = 2π η T / L; ball screws are far more efficient than sliding nuts.',
      'Clearance fits slide, interference fits press; standard fits are tabled in ISO 286.',
      'Measure critical features with the right gauge and record them on an inspection sheet.',
    ],
    words: [
      { term: 'bill of materials', means: 'the list of every part in a product, with numbers, quantities and sources' },
      { term: 'lead', means: 'how far a screw’s nut moves in one turn' },
      { term: 'ball screw', means: 'a screw with balls rolling between screw and nut, about 90% efficient' },
      { term: 'clearance fit', means: 'a fit where the shaft is smaller than the hole, so it slides' },
      { term: 'interference fit', means: 'a fit where the shaft is larger than the hole, so it must be pressed in' },
      { term: 'tolerance', means: 'how far a size may vary from the drawing and still be accepted' },
    ],
    homework: {
      deed: 'Make a BOM spreadsheet for a click pen or a stapler',
      how: '1. Take apart a retractable ballpoint pen or a stapler that comes apart by hand (no tools that could slip and cut). 2. Lay out every part and take a photo. 3. In a spreadsheet, give each a row: item, your part number, description, quantity, material, make or buy. 4. Guess which parts are standard bought parts (the spring?). 5. Put it back together and save the sheet with the photo.',
    },
  },

  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'rob302-13',
    title: 'Plan your joint: the load, the numbers, the test',
    minutes: 14,
    goals: [
      'Write requirements for a robot joint that would lift a real object you own',
      'Predict its holding and accelerating torque before you test',
      'Plan a safe kitchen-table test that can prove you right or wrong',
    ],
    steps: [
      {
        say: 'Unit four is one project, yours to keep. You will design a robot joint to lift a real object from your home, and test the numbers on your table.',
        board: {
          title: 'Your project: a joint for a real load',
          lines: [
            '13 Plan: the load, the requirements, the test',
            '14 Do: the sizing sheet and the lever test',
            '15 Check and improve: compare, find errors, fix one',
            '16 Finish: report, résumé line, what next',
          ],
        },
      },
      { say: 'The arm is a ruler, pivoting at one end. The load is a mug of water, a small book, a jar. You size a hobby servo that could lift it.' },
      { say: 'You will not need to buy a motor. The design and the test of the gravity torque are the project. Building it is a fine next step if you want one.' },
      {
        say: 'Start with requirements, as in lesson nine. Each one has a number and a unit, and you know where each number came from.',
        board: {
          title: 'Your requirements',
          lines: [
            'Load: weighed on a kitchen scale, under 1 kg',
            'Reach: from the pivot to the load, in meters',
            'Move: 90° in 1.0 s, then rest',
            'Safety factor: 1.5 on torque',
            'Actuator: a hobby servo, rated in kg·cm',
          ],
        },
      },
      { say: 'Pick a safe load: under a kilogram, not hot, not glass, nothing that spills on electronics. A closed water bottle or a paperback works well.' },
      {
        say: 'Now the model, all from unit one and two. Gravity torque, then the torque to accelerate, then the total with your safety factor.',
        board: {
          title: 'The model',
          lines: [
            'Hold: τ_g = g (m r + m_arm × L/2), arm level',
            'Inertia: J = m r² + (1/3) m_arm L²',
            'Move 90° in t: α = 4θ / t² (half speeding up)',
            'Total: S × (τ_g + J α)',
          ],
        },
      },
      { say: 'Why 4θ over t squared? On the quickest smooth move, you speed up for half the time and slow down for the other half. Each half covers half the angle.' },
      {
        solve: {
          title: 'Predict the holding torque',
          prompt: 'Your load is a 0.35 kg mug hung 0.25 m from the pivot. The arm is a 0.30 m ruler of 0.03 kg, its center at 0.15 m. With the arm level, what holding torque does the joint need, in N·m, before any safety factor? Use g = 9.81.',
          answer: 0.903,
          tolerance: 0.01,
          unit: 'N·m',
          hints: [
            'τ = 9.81 × (0.35 × 0.25 + 0.03 × 0.15).',
            '0.0875 + 0.0045 = 0.092 kg·m. Multiply by 9.81.',
          ],
          solution: 'τ_g = 9.81 × (0.0875 + 0.0045) = 9.81 × 0.092 = 0.903 N·m. The ruler adds only 5%; the load at the tip does most of it.',
        },
      },
      {
        say: 'Hobby servos are rated in kilogram-centimeters, a torque unit outside SI. One kg·cm is 0.0981 N·m. Convert before you compare.',
        board: {
          title: 'Reading a hobby servo',
          lines: [
            'Torque in kg·cm: 1 kg·cm = 0.0981 N·m',
            'Speed in seconds per 60°, at no load',
            'Both at a stated voltage, often 6 V or 7.4 V',
            'The listed torque is near stall: a peak',
          ],
        },
      },
      {
        solve: {
          title: 'Convert a servo’s rating',
          prompt: 'A standard-size hobby servo is listed at 20 kg·cm at 6 V. What is that in N·m?',
          answer: 1.962,
          tolerance: 0.01,
          unit: 'N·m',
          hints: [
            'Multiply kg·cm by 0.0981.',
            '20 × 0.0981 = …',
          ],
          solution: '20 kg·cm × 0.0981 = 1.962 N·m. That is a stall figure, so treat it as a peak and plan to use well under it.',
        },
      },
      {
        check: {
          ask: 'A hobby servo is listed at 20 kg·cm. How should you treat that number in your design?',
          replies: ['As the torque it can hold all day', 'As a near-stall peak, and plan to use well under it', 'As its speed', 'As the weight it can lift at any reach'],
          right: 1,
          why: 'Hobby makers list the torque near stall, where current and heat are highest. A design that leans on it all day will overheat or strip gears.',
        },
      },
      {
        say: 'Now the test. Lay the ruler flat. One end rests on a pencil, the pivot. The far end rests on a kitchen scale. Hang the load between them.',
        board: {
          title: 'The lever test',
          lines: [
            'Pivot: ruler end on a pencil, taped down',
            'Far end on a kitchen scale, at length L',
            'Tare the scale with the ruler alone on it',
            'Hang the load at r; read the scale',
            'Moment of the load = reading × g × L',
          ],
        },
      },
      { say: 'The scale pushes up at the far end and holds the ruler level, as a motor would at the pivot. The moments balance, so the scale measures the torque.' },
      { say: 'Measure L and r from the pivot’s contact point, not from the ruler’s end. That point is where the turning really happens.' },
      { say: 'Decide now what counts as success. If your measured moment is within 5% of your prediction, the model works. If not, that is a finding.' },
      {
        check: {
          ask: 'Why tare the scale with the ruler alone on it?',
          replies: ['So the reading shows only the load’s share', 'To make the scale more accurate in general', 'To protect the scale', 'So the ruler weighs nothing in the model too'],
          right: 0,
          why: 'Taring removes the ruler’s own weight from the reading. What is left is the load’s moment alone, which you compare with g m r.',
        },
      },
      { say: 'Keep it safe and simple: the load hangs low over a towel, the ruler stays on the table, and nothing hot or sharp is near.' },
      { pause: 'Questions on the plan? Tonight you choose your load, weigh it and write the plan.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in two or three short paragraphs: the load and requirements, your predicted torque, and how the lever test will show if you were right.',
          starter: '',
          tests: [
            { name: 'Between 70 and 220 words', words: [70, 220] },
            { name: 'Two or three paragraphs', paragraphs: [2, 3] },
            { name: 'Gives a torque in N·m', uses: 'N·m|Nm|newton', flags: 'i' },
            { name: 'Names a prediction', uses: 'predict|expect', flags: 'i' },
            { name: 'Describes the scale test', uses: 'scale', flags: 'i' },
            { name: 'States what counts as success', uses: '%|percent|within', flags: 'i' },
          ],
          hints: [
            'First paragraph: “My load is a 0.35 kg mug at 0.25 m on a 0.30 m ruler. It must move 90° in 1.0 s.”',
            'Then your predicted torque in N·m, and the test: pivot on a pencil, far end on a scale, tared, and success if within 5%.',
          ],
          solution: 'My load is a 0.35 kg mug of water hung 0.25 m from the pivot of a 0.30 m ruler. The joint must lift it 90° in 1.0 s with a safety factor of 1.5, using a hobby servo.\n\nI predict a holding torque of 0.90 N·m with the arm level, and I will add the torque to accelerate in the sizing sheet.\n\nTo test it, I will rest one end of the ruler on a pencil and the other on a kitchen scale, tare it, hang the mug and read the scale. If the measured moment is within 5% of 0.86 N·m for the mug alone, the model works.',
          review: 'Look for a weighed load and a measured reach, numbered requirements, a prediction in N·m worked before the test, a test simple enough to repeat, and a success line set in advance.',
          after: 'That is a plan you can hand to anyone. Keep it; lesson sixteen turns it into your report.',
        },
      },
      {
        explain: {
          ask: 'Explain how the kitchen scale at the end of the ruler measures the torque a motor at the pivot would need.',
          look: ['moment', 'balance', 'pivot', 'distance', 'level'],
          model: 'The scale holds the ruler level, as the motor would. Moments about the pivot balance, so the scale force times the ruler length equals the load’s weight times its distance: the torque the motor needs.',
        },
      },
    ],
    recap: [
      'The project: size a joint for a real load, and test its gravity torque on the table.',
      'Predict first: τ_g = g (m r + m_arm L/2), J = m r² + (1/3) m_arm L², α = 4θ / t².',
      'Hobby servos list near-stall torque in kg·cm; 1 kg·cm = 0.0981 N·m.',
      'The lever test balances moments: scale reading × g × L is the load’s torque.',
    ],
    words: [
      { term: 'kilogram-centimeter', means: 'a hobby unit of torque, equal to 0.0981 N·m' },
      { term: 'tare', means: 'to zero a scale so it reads only what is added next' },
      { term: 'moment', means: 'the turning effect of a force about a point: force times distance' },
      { term: 'pivot', means: 'the point a lever or joint turns about' },
    ],
    homework: {
      deed: 'Choose your load, weigh it and write your joint’s plan',
      how: '1. Pick a safe load under 1 kg (a closed water bottle, a paperback, a mug of cold water). 2. Weigh it on a kitchen scale. 3. Choose a ruler or flat stick and weigh it too. 4. Pick the reach r and write your requirements. 5. Predict the holding torque. 6. Write the one-page plan: load, requirements, prediction, test and success line. Keep it for the next three lessons.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'rob302-14',
    title: 'Do it: the sizing sheet and the lever test',
    minutes: 14,
    goals: [
      'Build a sizing spreadsheet that finds hold, move and total torque',
      'Run the lever test and turn scale readings into torque',
      'Pick a servo from your sheet and say what margin it leaves',
    ],
    steps: [
      {
        say: 'Today you do the project. Two parts: a sizing sheet that predicts, and a lever test that measures. Then a servo picked from the numbers.',
        board: {
          title: 'Do it',
          lines: [
            'Part 1: the sizing sheet',
            'Part 2: the lever test, five readings',
            'Part 3: pick a servo and state its margin',
          ],
        },
      },
      { say: 'Build the sheet first, so your prediction is written down before you measure. It keeps you honest.' },
      {
        say: 'One cell for each input, one for each result. Inputs on top, in a color, so you can change the load later and watch everything update.',
        board: {
          title: 'The sizing sheet',
          lines: [
            'Inputs: m, r, m_arm, L, θ, t, S, g',
            'τ_g = g × (m × r + m_arm × L / 2)',
            'J = m × r² + m_arm × L² / 3',
            'α = 4 × θ / t² (θ in radians)',
            'Total = S × (τ_g + J × α)',
          ],
        },
      },
      { say: 'The slip from lesson seven waits here: θ in degrees. Spreadsheet trig and this formula want radians. 90° is π/2, about 1.571.' },
      {
        solve: {
          title: 'The angular acceleration',
          prompt: 'Your joint must move 90° in 1.0 s, speeding up for half the time and slowing for the other half. What angular acceleration does it need, in rad/s²?',
          answer: 6.28,
          tolerance: 0.05,
          unit: 'rad/s²',
          hints: [
            'θ = 90° = π/2 = 1.571 rad. Use α = 4θ / t².',
            '4 × 1.571 / 1.0².',
          ],
          solution: 'α = 4 × 1.571 / 1.0² = 6.28 rad/s². With J = 0.0228 kg·m² for the mug and ruler, that adds 0.0228 × 6.28 = 0.14 N·m.',
        },
      },
      { say: 'Notice how small the accelerating torque is next to the 0.90 N·m of holding torque. For a slow, light arm, gravity is the job.' },
      { say: 'For a fast arm it flips: inertia is the job. Halve the move time and the accelerating torque grows four times.' },
      {
        say: 'Now the test. Set the ruler level: pencil at one end, scale at the other, same height. A book under the pencil can make up the difference.',
        board: {
          title: 'The lever test, step by step',
          lines: [
            'Ruler level: pencil pivot, scale at L',
            'Tare with the ruler alone',
            'Hang the load at r by a string loop',
            'Read, lift off, rehang: five times',
            'Torque = reading (kg) × 9.81 × L',
          ],
        },
      },
      { say: 'Hang the load by a thin string loop, so you know exactly where its weight acts. A wide mug base resting on the ruler blurs r.' },
      {
        lab: {
          title: 'The lever test at the demonstration table',
          intro: 'Come to the demonstration table. I have set up the lever test with my own mug, so you can see it before you build yours.',
          steps: [
            {
              do: 'Rest the ruler on the pencil and the scale, and tare',
              see: 'The ruler is 0.30 m from pivot to scale. With it alone on the scale, I press tare, and it reads 0 g.',
            },
            {
              do: 'Hang the 0.35 kg mug at 0.25 m',
              see: 'The scale reads 292 g. I lift the mug and hang it again: 291 g, then 293 g. Small changes in where the string sits move it a gram or two.',
            },
            {
              do: 'Turn the reading into torque',
              ask: 'The scale reads 0.292 kg at L = 0.30 m. What torque does the load make about the pivot?',
              replies: ['About 0.86 N·m', 'About 0.088 N·m', 'About 2.9 N·m', 'About 0.29 N·m'],
              right: 0,
              why: 'Torque = reading × g × L = 0.292 × 9.81 × 0.30 = 0.859 N·m. The prediction for the mug alone was 0.35 × 9.81 × 0.25 = 0.858 N·m. A close match.',
            },
            {
              do: 'Slide the mug to 0.15 m',
              see: 'The scale drops to about 175 g. Torque goes with distance: 0.15 is 60% of 0.25, and 175 is 60% of 292.',
            },
          ],
          record: 'Write the five readings you would take at home and the torque each one gives.',
          after: 'A ruler, a pencil and a kitchen scale just measured a torque, with a scatter of a gram or two. Good testing is often that simple.',
        },
      },
      {
        solve: {
          title: 'From your reading to torque',
          prompt: 'At home, your ruler is 0.30 m from pivot to scale. After taring, your load makes the scale read 300 g. What torque does the load make about the pivot, in N·m? Use g = 9.81.',
          answer: 0.883,
          tolerance: 0.005,
          unit: 'N·m',
          hints: [
            'Turn grams into kilograms: 0.300 kg.',
            'τ = 0.300 × 9.81 × 0.30.',
          ],
          solution: 'τ = m_reading × g × L = 0.300 × 9.81 × 0.30 = 0.883 N·m.',
        },
      },
      {
        check: {
          ask: 'Why take five readings, rehanging the load each time, instead of one?',
          replies: ['Scales need warming up', 'To make the mug heavier', 'To see the scatter and average out small errors', 'Because the rule says five'],
          right: 2,
          why: 'Each rehang puts the string in a slightly different place. Five readings show how much that matters, and their average is more trustworthy than any one.',
        },
      },
      {
        say: 'Last, the servo. Put the total torque from your sheet beside the servo’s rating in N·m, and work out the margin.',
        board: {
          title: 'Pick the servo',
          lines: [
            'Total needed: S × (0.90 + 0.14) = 1.56 N·m',
            'Servo: 20 kg·cm = 1.96 N·m (near stall)',
            'Margin: 1.96 / 1.56 = 1.26 on top of S',
            'Fine for brief lifts; a bigger servo to hold long',
          ],
        },
      },
      { say: 'A servo that holds near its limit for minutes will heat and may strip its gears. If your arm must hold the load, pick the next size up.' },
      {
        check: {
          ask: 'Your sheet says the move needs 0.14 N·m and holding needs 0.90 N·m. What does that tell you about this arm?',
          replies: ['Gravity is most of the job; a counterweight would help most', 'Acceleration is most of the job', 'The two are equal', 'The servo is not needed'],
          right: 0,
          why: 'Holding is over six times the accelerating torque. For a slow, light arm like this, cutting the gravity load, with a counterweight or a shorter reach, helps most.',
        },
      },
      { say: 'Write every choice in your sheet with a reason. In lesson sixteen, the reasons are what an interviewer will ask about.' },
      { pause: 'Questions on the sheet, the test or the servo? Tonight you build both and take your readings.' },
      { say: 'If a reading surprises you, do not fix it in the sheet. Write it down as it was. Surprises are what lesson fifteen is for.' },
      {
        note: {
          prompt: 'Write your predicted torque, your five readings, their average torque and the servo you would choose.',
          example: 'Predicted 0.858 N·m for the mug. Readings 292, 291, 293, 290, 292 g; average 291.6 g = 0.858 N·m. Servo: 25 kg·cm, for margin if it holds.',
        },
      },
    ],
    recap: [
      'Build the sizing sheet first: inputs on top, hold, inertia, acceleration and total below.',
      'Use radians: 90° = π/2; α = 4θ / t² for the quickest smooth move.',
      'Lever test: torque = scale reading (kg) × g × L. Take five readings and average.',
      'Pick a servo with margin over S × (hold + move), more if it must hold for long.',
    ],
    words: [
      { term: 'sizing sheet', means: 'a spreadsheet that turns a joint’s inputs into torques and a part choice' },
      { term: 'input cell', means: 'a spreadsheet cell you type a value into, which other cells use' },
      { term: 'scatter', means: 'how much repeated readings of the same thing differ' },
      { term: 'margin', means: 'how much a part’s rating exceeds what the design needs' },
    ],
    homework: {
      deed: 'Build your sizing sheet and take five lever-test readings',
      how: '1. Make the sizing sheet in Google Sheets or LibreOffice, with your own load. 2. Write the predicted holding torque. 3. Set up the lever: ruler on a pencil at one end and a kitchen scale at the other, level. Tare it. 4. Hang the load with string at r and read the scale. Rehang and repeat five times. 5. Turn the average into torque and add it to the sheet. 6. Photo the setup.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'rob302-15',
    title: 'Check and improve: errors, a fix and a counterweight',
    minutes: 13,
    goals: [
      'Compare measured and predicted torque as a percent difference',
      'Find the likely sources of error and fix the largest one',
      'Cut the motor’s holding torque with a counterweight, and test it',
    ],
    steps: [
      {
        say: 'You have a prediction and a measurement. Today you compare them honestly, find what went wrong, and improve the design.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Compare: percent difference',
            'Find the errors, largest first',
            'Fix one and measure again',
            'Improve the design: a counterweight',
          ],
        },
      },
      {
        say: 'The percent difference is the gap divided by the prediction, times 100. Your plan said under 5% is a pass.',
        board: {
          title: 'Percent difference',
          lines: [
            '% diff = (measured − predicted) / predicted × 100',
            'Sign tells you which way the model misses',
            'Under 5%: the model works',
            'Over 5%: look for the cause, not a fudge',
          ],
        },
      },
      {
        solve: {
          title: 'How far off?',
          prompt: 'Your sheet predicted 0.86 N·m. Your lever test averaged 0.90 N·m. What is the percent difference, measured against predicted?',
          answer: 4.65,
          tolerance: 0.1,
          unit: '%',
          hints: [
            '(0.90 − 0.86) / 0.86.',
            '0.04 / 0.86 = 0.0465. Times 100.',
          ],
          solution: '(0.90 − 0.86) / 0.86 × 100 = 0.04 / 0.86 × 100 = 4.65%. Just inside 5%, and the measurement is higher, so something adds torque the model missed.',
        },
      },
      { say: 'A gap under 5% still deserves a look. If you can explain it, you understand your test. If you cannot, you were lucky.' },
      { say: 'Now hunt the cause. List every place an error could come in, then guess how big each is. Fix the biggest first.' },
      {
        say: 'Here are the usual suspects in this test. Most of them shift where the weight really acts.',
        board: {
          title: 'Sources of error',
          lines: [
            'Reach: where does the string really sit?',
            'Load: the mug’s handle and string add mass',
            'Level: a tilted ruler shortens the distances',
            'Pivot: the pencil rolls, so L changes',
            'Scale: 1 g steps, small here',
          ],
        },
      },
      { say: 'Try the reach. If the string sits at 0.26 m, not 0.25 m, the torque grows 4%. That alone explains our gap. A millimeter scale and care fix it.' },
      {
        check: {
          ask: 'Your measured torque is 4% above prediction. Which error would explain a measurement that is too high?',
          replies: ['The load hangs a little farther out than you wrote down', 'The scale was tared with the ruler on it', 'You used g = 9.81', 'You took five readings'],
          right: 0,
          why: 'Torque goes with distance, so a load 4% farther out gives 4% more torque. Taring, g and repeated readings are all correct practice, not errors.',
        },
      },
      { say: 'Fix one error, then measure again. If the gap shrinks, you found it. If not, try the next on the list. Write both results down.' },
      { say: 'Resist the fudge. Changing g or a mass until the numbers match teaches you nothing and is not honest. Find the real cause, or report the gap.' },
      {
        say: 'Now improve the design. Real arms often carry a counterweight or a spring behind the joint, so the motor does not hold the weight all day.',
        board: {
          title: 'A counterweight',
          lines: [
            'Put mass m_c behind the pivot, at distance d',
            'It makes torque m_c × g × d the other way',
            'To balance τ: d = τ / (m_c × g)',
            'Cost: more inertia to accelerate',
          ],
        },
      },
      {
        solve: {
          title: 'Where the counterweight goes',
          prompt: 'The load makes 0.86 N·m at the pivot. You have a 0.4 kg counterweight. How far behind the pivot must it sit to balance the load exactly, in meters? Use g = 9.81.',
          answer: 0.219,
          tolerance: 0.003,
          unit: 'm',
          hints: [
            'd = τ / (m_c × g).',
            '0.86 / (0.4 × 9.81) = 0.86 / 3.924.',
          ],
          solution: 'd = 0.86 / (0.4 × 9.81) = 0.86 / 3.924 = 0.219 m. Now the motor holds almost nothing, but it must accelerate the extra 0.4 kg × 0.219² = 0.019 kg·m².',
        },
      },
      { say: 'The trade is real. The counterweight nearly doubles the inertia here. For a slow arm that holds a lot, it wins. For a fast arm, it may lose.' },
      { say: 'Many robot arms use springs instead, because a spring adds force without adding much inertia. Gravity balancing is a whole field of design.' },
      {
        check: {
          ask: 'What does a counterweight cost the design, even though it cuts the holding torque?',
          replies: ['Nothing at all', 'More inertia, so more torque to accelerate, and more mass on the arm', 'It makes the arm longer only', 'It removes the need for a brake'],
          right: 1,
          why: 'A counterweight adds mass that must be accelerated. The motor holds less but works harder to start and stop, and the base must carry more weight.',
        },
      },
      { say: 'Test the counterweight the same way: the reading, in kg, should drop by its moment ÷ (g × L). If it does, your model of it is right too.' },
      { pause: 'Questions on the errors or the counterweight? Tonight you fix one error and try a counterweight on your own lever.' },
      {
        note: {
          prompt: 'Write your percent difference, the largest error you found, what you changed, and the new result.',
          example: 'Predicted 0.86, measured 0.90: 4.7%. The string sat 1 cm farther out than I wrote. Measured again at 0.25 m: 0.865 N·m, 0.6% off.',
        },
      },
    ],
    recap: [
      'Percent difference = (measured − predicted) / predicted × 100; set the pass line in advance.',
      'List error sources, estimate each, fix the biggest first, and measure again.',
      'Never fudge the numbers to match; find the cause or report the gap.',
      'A counterweight at d = τ / (m_c g) cuts holding torque but adds inertia.',
    ],
    words: [
      { term: 'percent difference', means: 'the gap between two values as a share of the expected one' },
      { term: 'source of error', means: 'a reason a measurement differs from the truth' },
      { term: 'counterweight', means: 'a mass placed behind a pivot to balance a load' },
      { term: 'gravity balancing', means: 'designing an arm so springs or weights carry its weight instead of its motors' },
    ],
    homework: {
      deed: 'Fix one error in your lever test and try a counterweight',
      how: '1. Compute your percent difference. 2. List the error sources and pick the biggest. 3. Fix it (measure the reach to the millimeter, level the ruler, tape the pivot) and take five new readings. 4. Tape a small known weight (a few coins in a bag, weighed) behind the pivot on an extended ruler, and see the scale reading fall. 5. Add the results and photos to your sheet.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'rob302-16',
    title: 'Finish and show it: report, résumé line, next steps',
    minutes: 13,
    goals: [
      'Write a one-page design report of your joint',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in robot mechanisms',
    ],
    steps: [
      {
        say: 'Last lesson. You designed a joint, predicted its torque, measured it, found an error and improved the design. Now you finish it and show it.',
        board: {
          title: 'Finish and Show It',
          lines: [
            'A one-page design report',
            'A résumé line with numbers',
            'A two-minute interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'The report is one page. Engineers who can say a lot on one page are the ones whose pages get read.' },
      {
        say: 'Use the same order every time. A reader who knows the order finds what they need in seconds.',
        board: {
          title: 'The one-page report',
          lines: [
            'Goal and requirements',
            'Prediction: torque, servo and margin',
            'Test: setup photo, readings, result',
            'Errors found and the fix; the counterweight',
            'Conclusion and what you would do next',
          ],
        },
      },
      { say: 'Put numbers with units in every section, and one photo of your lever setup. A photo proves the test was real.' },
      { say: 'Finish the design too. Your servo needs one more check: speed. Hobby servos list their speed as seconds per 60° with no load.' },
      {
        solve: {
          title: 'Can the servo move fast enough?',
          prompt: 'Your servo is listed at 0.15 s per 60° at no load. How long would it take to turn 90° at that speed, in seconds?',
          answer: 0.225,
          tolerance: 0.003,
          unit: 's',
          hints: [
            '90° is 1.5 times 60°.',
            '1.5 × 0.15 = …',
          ],
          solution: '90° / 60° = 1.5, so t = 1.5 × 0.15 = 0.225 s at no load. Under load it is slower, but your requirement is 1.0 s, so there is plenty of room.',
        },
      },
      {
        check: {
          ask: 'The no-load move takes 0.225 s and the requirement is 1.0 s. What is the honest way to state this in the report?',
          replies: ['The servo moves 90° in 0.225 s', 'Speed was not checked', 'The servo is too slow', 'At no load it is 0.225 s; loaded it is slower, but well within the 1.0 s needed'],
          right: 3,
          why: 'The datasheet speed is a no-load figure. Saying so, and that the margin is large, tells the reader exactly how far to trust it.',
        },
      },
      {
        say: 'Now the résumé line. Start with a strong verb, say what you did, and end with a number that shows the result.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + a number',
            'Designed and tested a servo-driven joint;',
            'predicted holding torque within 1% of a lever test',
            'Put it under Projects, with a link to the report',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, the result. Many people call that STAR.' },
      { say: 'Lead with the error you found. Interviewers love it, because it shows you test your own work instead of trusting it.' },
      {
        check: {
          ask: 'An interviewer asks about a time your numbers were wrong. Which answer shows the most?',
          replies: ['My numbers are never wrong', 'I adjusted the model until it matched', 'My test came out 4.7% high; I found the reach was off by 1 cm, fixed it, and got within 1%', 'I did not test it'],
          right: 2,
          why: 'It gives the size of the gap, the cause found, the fix and the result. That is exactly the habit an employer is hiring for.',
        },
      },
      { say: 'Keep it to two minutes. Practice it out loud twice. The first time is always too long.' },
      { say: 'For a portfolio, a page with three photos, your sheet and your report is plenty. A free GitHub page or a shared folder works.' },
      {
        say: 'What next? Here are paths that build on this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'ROB 303: perception and autonomy',
            'CAD: Onshape has a free plan; Fusion has one for hobbyists',
            'Build it: a servo, a microcontroller, your ruler arm',
            'ROS 2: the software most research robots run',
            'Mentor a FIRST robotics team near you',
          ],
        },
      },
      { say: 'If you build it, use a separate power supply for the servo, keep fingers out of the arm’s path, and start with a light load.' },
      { pause: 'Any last questions about the report, the résumé or what comes next?' },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short paragraph you could say in an interview about it, including the error you found.',
          starter: 'Did a robot project.',
          tests: [
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Built|Sized|Tested|Developed|Engineered|Modeled)' },
            { name: 'Gives a number with a unit or a percent', uses: '\\d+(\\.\\d+)?\\s?(%|N·m|Nm|kg|m\\b)' },
            { name: 'Mentions the error or fix', uses: 'error|fix|off by|wrong', flags: 'i' },
          ],
          hints: [
            'Line one: “Designed and tested a servo-driven robot joint; predicted holding torque within 1% of a lever test.”',
            'Then a paragraph: the goal, what you did, the 4.7% gap, the cause you found, the fix and the final result.',
          ],
          solution: 'Designed and tested a servo-driven robot joint for a 0.35 kg load; predicted holding torque within 1% of a kitchen-scale lever test.\n\nI wanted to size a hobby servo to lift a mug on a ruler arm. I built a sizing sheet for holding and accelerating torque, then measured the load’s torque with a lever and a kitchen scale. My first test came out 4.7% high. I found the string sat 1 cm farther out than I wrote, fixed it, and got within 1%. I also added a counterweight that cut the holding torque almost to zero.',
          review: 'Look for a résumé line that starts with a verb and ends with a number, and a short story with the goal, the method, an honest error, the fix and the result.',
          after: 'That is a real engineering story, with real numbers. Put it on your résumé tonight.',
        },
      },
      {
        explain: {
          ask: 'Explain what this project shows an employer that a grade alone does not.',
          look: ['predict', 'test', 'error', 'fix', 'report'],
          model: 'It shows I can turn a need into numbers, predict before testing, measure honestly, find and fix my own error, and report it clearly. A grade only says I passed.',
        },
      },
    ],
    recap: [
      'A one-page report: goal, prediction, test, errors and fix, conclusion.',
      'A résumé line starts with a verb and ends with a number.',
      'In an interview, tell the story and lead with the error you found and fixed.',
      'Next: ROB 303, free CAD, ROS 2, building the arm safely, or mentoring a FIRST team.',
    ],
    words: [
      { term: 'design report', means: 'a short document giving a design’s goal, numbers, tests and conclusion' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'portfolio', means: 'a collection of your projects, with photos and reports, to show employers' },
      { term: 'ROS 2', means: 'the Robot Operating System, free software used to build and run robots' },
    ],
    homework: {
      deed: 'Finish your one-page joint report and add it to your résumé',
      how: '1. Write the one-page report: goal and requirements, prediction, test with a photo, errors and fix, counterweight, conclusion. 2. Add the servo speed check. 3. Save it as a PDF. 4. Add one résumé line under Projects with a number in it. 5. Send the report to one person (a friend, a teacher, a mentor) and ask for one question they would ask.',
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
  {
    ask: 'A gearmotor has two stages, 5:1 and 6:1, each 95% efficient. The motor makes 0.2 N·m. About what torque comes out?',
    replies: ['2.0 N·m', '5.4 N·m', '6.0 N·m', '1.5 N·m'],
    right: 1,
    why: 'Ratios multiply, 5 × 6 = 30, and so do efficiencies, 0.95² = 0.9025. 0.2 × 30 × 0.9025 = 5.4 N·m. Adding the ratios to 11 gives about 2.0, the usual slip.',
  },
  {
    ask: 'A joint’s move needs 6 N·m for 0.2 s, 1 N·m for 0.6 s, then rests. Which motor rating do you check the RMS torque of this cycle against?',
    replies: ['The stall torque', 'The peak torque', 'The no-load speed', 'The continuous (rated) torque'],
    right: 3,
    why: 'RMS torque stands for the heat over the whole cycle, so it is compared with the continuous rating, which is set by heat. The 6 N·m peak is checked against the peak rating.',
  },
  {
    ask: 'Arm held level: a 2 kg link with its center 0.25 m from the shoulder, and a 1 kg payload 0.6 m out. What is the shoulder’s gravity torque?',
    replies: ['About 10.8 N·m', 'About 8.3 N·m', 'About 5.9 N·m', 'About 1.1 N·m'],
    right: 0,
    why: 'τ = 9.81 × (2 × 0.25 + 1 × 0.6) = 9.81 × 1.1 = 10.8 N·m. Forgetting g gives 1.1; each distance must be measured from the shoulder.',
  },
  {
    ask: 'A gripper lifts a part with an upward acceleration equal to g. Compared with holding it still, the grip force it needs is:',
    replies: ['The same', 'Half as much', 'Twice as much', 'Four times as much'],
    right: 2,
    why: 'The fingers must hold m (g + a). With a = g that is 2 m g, twice the static need, before any safety factor.',
  },
  {
    ask: 'A 30 kg robot climbs a ramp steadily on two driven wheels. Gravity along the slope is 25 N. With wheels of radius 0.1 m, what torque does each wheel need?',
    replies: ['2.5 N·m', '250 N·m', '125 N·m', '1.25 N·m'],
    right: 3,
    why: 'Each wheel pushes 25 ÷ 2 = 12.5 N, and τ = 12.5 × 0.1 = 1.25 N·m, ignoring rolling resistance. Forgetting to share the force gives 2.5.',
  },
  {
    ask: 'A design review finds a pinch point between the arm and a shelf. Which step does good practice try first?',
    replies: ['A warning sign', 'Changing the design so the pinch point no longer exists', 'Operator training', 'A note in the manual'],
    right: 1,
    why: 'Risk is reduced in order: design it out, then guard it, then warn and train. A design fix works even when people forget.',
  },
  {
    ask: 'An arm moves at 2 m/s when a light curtain trips. Reaction takes 0.1 s, then it slows at 8 m/s². How far does it travel before it stops?',
    replies: ['0.45 m', '0.25 m', '0.20 m', '0.70 m'],
    right: 0,
    why: 'd = v t_r + v² / (2a) = 2 × 0.1 + 4 / 16 = 0.20 + 0.25 = 0.45 m. That space around the arm must be clear while it stops.',
  },
  {
    ask: 'A joint’s RMS current rises from 2 A to 3 A after the cycle time is cut. By how much does the heat in its windings rise?',
    replies: ['By 50%', 'By 25%', 'By 125%', 'It does not change'],
    right: 2,
    why: 'Copper loss is I²R. (3/2)² = 2.25, so the heat rises by 125%. That is why a small rise in current can trip an overtemperature fault.',
  },
  {
    ask: 'A lead screw with an 8 mm lead and 50% efficiency is turned with 0.4 N·m. About what force does its nut push with?',
    replies: ['157 N', '0.16 N', '314 N', '25 N'],
    right: 0,
    why: 'F = 2π η T / L = 6.283 × 0.5 × 0.4 / 0.008 = 157 N. Leaving out the efficiency gives 314 N; forgetting to turn mm into m gives 0.16; leaving out 2π gives 25.',
  },
  {
    ask: 'In a lever test the predicted torque was 0.80 N·m and the measured average 0.84 N·m. What is the honest next step?',
    replies: ['Change g until they match', 'Drop the readings that are high', 'Report it as an exact match', 'Note the 5% gap and look for its cause, such as the reach'],
    right: 3,
    why: 'The gap is 5%. You look for a real cause, such as where the load hangs, fix it and measure again. Fudging inputs or dropping data teaches nothing and is not honest.',
  },
];
