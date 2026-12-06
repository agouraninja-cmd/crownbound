// AUTO 301 — Vehicle Dynamics. Professor Adaeze Okonjo, the Torque Room, in the
// Proving Works at Ironhold. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'auto301-1',
    title: 'Tires and the contact patch',
    minutes: 12,
    goals: [
      'Say what limits a tire’s grip, and why the contact patch is small',
      'Calculate the most force a tire can deliver from its load and friction',
      'Use the friction circle to share grip between braking and turning',
    ],
    steps: [
      {
        say: "Welcome to Vehicle Dynamics. Every force that moves, stops or steers a car passes through four patches of rubber. Today we study them.",
        board: {
          title: 'Tires and the Contact Patch',
          lines: [
            'Four patches of rubber, each about the size of a hand',
            'Grip is limited: F ≤ μ N',
            'Slip: how a tire makes force',
            'The friction circle',
          ],
        },
      },
      { say: "Look at your own hand. Each tire touches the road over an area about that size. Roughly 1,500 kilograms of car rides on four of those." },
      {
        say: "The patch is small because the tire is a pressurized bag. Air pressure pushes up on the road, so the patch area is the load divided by the pressure.",
        board: {
          title: 'Contact patch area',
          lines: [
            'area = load ÷ pressure',
            'Load 3,500 N, pressure 220 kPa (about 32 psi)',
            'area = 3,500 ÷ 220,000 = 0.0159 m²',
            '0.0159 m² = 159 cm², about 25 square inches',
          ],
        },
      },
      { say: "Pressure here means gauge pressure, the number on your tire gauge. It is a good estimate. A stiff sidewall changes it a little, but not much." },
      { say: "Pressure is a trade. Lower pressure gives a bigger patch but more flex, heat and drag. Use the pressure on the placard in your driver’s door jamb." },
      {
        say: "Friction is the other half. The most force a tire can push on the road is the friction coefficient mu times N, the load pressing down.",
        board: {
          title: 'The grip limit',
          lines: [
            'F max = μ × N',
            'N = the load on that tire, in newtons',
            'Good tires, dry road:  μ about 0.8 to 1.0',
            'Wet road:  about 0.5 to 0.7.  Packed snow:  about 0.2 to 0.3',
            'Ice:  about 0.1',
          ],
        },
      },
      {
        check: {
          ask: 'A tire carries 3,500 N on a dry road with μ = 0.9. What is the most force it can deliver?',
          replies: ['350 N', '3,150 N', '3,889 N', '31,500 N'],
          right: 1,
          why: 'F max = μ N = 0.9 × 3,500 = 3,150 N. Dividing by μ instead of multiplying gives 3,889, the common slip; 31,500 is a slipped decimal. A tire cannot deliver more than the road gives back.',
        },
      },
      { say: "Notice what is missing from the formula: the width of the tire. In the simple model, grip comes from load and rubber, not from area. Let’s test that." },
      {
        lab: {
          title: 'Pulling a rubber block',
          at: 0,
          intro: "Come over to the demonstration table. We have a 5 kilogram rubber block on a board and a spring scale. We pull it steadily and read the force.",
          steps: [
            { do: 'Weigh the block', see: 'The block is 5 kg, so its weight, the normal force on the board, is 5 × 9.81 = 49 N.' },
            {
              do: 'Pull it steadily on the dry board',
              ask: 'The scale reads about 40 N. What is the friction coefficient?',
              replies: ['0.08', '0.8', '8'],
              right: 1,
              why: 'μ = F ÷ N = 40 ÷ 49 = 0.82. That is a typical value for rubber on a clean, dry surface.',
            },
            { do: 'Stack a second identical block on top', see: 'The scale now reads about 80 N. Doubling the load doubled the friction force.' },
            {
              do: 'Remove the top block and stand the other on its edge',
              ask: 'One block again, but the area touching the board is half as big. What does the scale read?',
              replies: ['About 20 N', 'About 40 N', 'About 80 N'],
              right: 1,
              why: 'In this model, friction depends on the load, not the area. The same 40 N. Racing tires do bend this rule a little, but it is the right first model.',
            },
            { do: 'Wet the board and pull again', see: 'The scale drops to about 25 N, so μ is about 0.5. Water is a thin film between the rubber and the road, and it gives away more than a third of your grip.' },
          ],
          record: 'In your own words: what sets the most force a tire can deliver?',
          after: 'Load and friction. When the force you ask for goes over μ N, the tire slides. Everything else this course does is about managing that limit.',
        },
      },
      {
        say: "Now, a tire does not make force by sliding. It makes force by slipping a little. Braking slip ratio compares the wheel to the car’s speed.",
        board: {
          title: 'Slip',
          lines: [
            'slip ratio = (car speed − wheel speed) ÷ car speed',
            '0% = free rolling.  100% = wheel locked',
            'Force peaks at roughly 10 to 20% slip',
            'Past the peak, force falls: a locked wheel grips less',
          ],
        },
      },
      { say: "That is why antilock brakes exist. A locked wheel gives up grip and cannot steer. ABS pulses the brake many times a second to stay near the peak." },
      {
        say: "A tire has one budget of grip. Braking and turning both spend it. Draw a circle of radius mu N, and every combination of forces must stay inside.",
        board: {
          title: 'The friction circle',
          lines: [
            'sqrt( F braking² + F cornering² ) ≤ μ N',
            'N = 4,000 N, μ = 1.0: the circle has radius 4,000 N',
            'Cornering 2,400 N leaves  sqrt(4,000² − 2,400²) = 3,200 N',
            'All grip on cornering: nothing left to brake with',
          ],
        },
      },
      {
        check: {
          ask: 'A tire’s grip circle has radius 4,000 N. It is using 2,400 N to corner. How much braking force is left?',
          replies: ['1,600 N', '2,400 N', '3,200 N', '4,000 N'],
          right: 2,
          why: 'The forces add as the sides of a right triangle: 4,000² − 2,400² = 10,240,000, and its square root is 3,200 N. Subtracting straight (1,600) is the slip.',
        },
      },
      { say: "This is why you brake before the turn and not in it. Hard braking in a corner takes grip away from steering. The tires can only do so much at once." },
      {
        solve: {
          title: 'Size of the patch',
          prompt: 'A tire carries 4,400 N and is inflated to 220 kPa (220,000 pascals). Using area = load ÷ pressure, what is the contact patch area in square centimeters? (1 m² = 10,000 cm².)',
          answer: 200,
          unit: 'cm²',
          tolerance: 2,
          hints: [
            'Divide the load by the pressure, in newtons and pascals, to get square meters.',
            '4,400 ÷ 220,000 = 0.02 m². Now convert to square centimeters.',
          ],
          solution: 'Area = 4,400 N ÷ 220,000 Pa = 0.02 m². Multiply by 10,000 to get cm²: 200 cm², about 31 square inches.',
          after: 'A hand’s worth of rubber, holding a thousand pounds of car. Check your own tires’ pressure next time you fill them.',
        },
      },
      { pause: 'Any questions so far? Slip and the friction circle are worth asking about now, because the next three lessons all use them.' },
      {
        note: {
          prompt: 'In your own words: two things that limit a tire’s grip, and what happens when braking and cornering are both asked of it.',
          example: 'Grip is limited by the load and the friction coefficient: F max = μ N. Braking and cornering share that grip, so asking for both uses it up faster.',
        },
      },
      { say: "Next time: braking, and what happens to the load on each tire when you stand on the pedal." },
    ],
    recap: [
      'A tire’s contact patch is its load divided by its air pressure, about the size of a hand.',
      'The most force a tire can deliver is F max = μ N. Wet and icy roads cut μ sharply.',
      'A tire makes force by slipping a little. Peak force is near 10 to 20 percent slip; a locked wheel grips less.',
      'Braking and cornering share one grip budget, the friction circle.',
    ],
    words: [
      { term: 'contact patch', means: 'the small area of each tire touching the road; its area is load ÷ pressure' },
      { term: 'friction coefficient (μ)', means: 'a number saying how much force a surface can hold per newton of load' },
      { term: 'normal force', means: 'the load pressing a tire against the road' },
      { term: 'slip ratio', means: 'how much slower a wheel turns than the car travels, as a fraction' },
      { term: 'ABS', means: 'antilock brakes: they pulse the brake to keep each wheel near peak grip' },
      { term: 'friction circle', means: 'the limit on the combined braking and cornering force a tire can give' },
    ],
    homework: {
      deed: 'Measure a real tire’s contact patch and compare it with load ÷ pressure',
      how: 'Check a tire’s pressure with a gauge. Drive slowly onto a sheet of paper (or a dry spot after wetting the tire) and measure the footprint’s length and width in cm. Estimate area ≈ 0.8 × length × width. Then find the car’s weight in the manual, divide by four, and compute load ÷ pressure in the same units. How close are they?',
      link: 'https://www.nhtsa.gov/vehicle-safety/tires',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'auto301-2',
    title: 'Braking and weight transfer',
    minutes: 12,
    goals: [
      'Calculate braking deceleration and stopping distance',
      'Calculate how much weight moves to the front under braking',
      'Explain why front brakes are bigger and how brake bias is set',
    ],
    steps: [
      {
        say: "Last time we found a tire’s grip limit. Today we ask what happens to all four tires when you stand on the brake.",
        board: {
          title: 'Braking and Weight Transfer',
          lines: [
            'Maximum braking: a = μ g',
            'Stopping distance: d = v² ÷ (2 μ g)',
            'Weight transfer: ΔW = m a h ÷ L',
            'Brake bias',
          ],
        },
      },
      { say: "Start with Newton. If all four tires are at their limit, the total braking force is μ times the car’s weight, and the deceleration is μ times g." },
      {
        say: "From that, stopping distance follows. Speed must be in meters per second: divide kilometers per hour by 3.6.",
        board: {
          title: 'Stopping distance',
          lines: [
            'd = v² ÷ (2 μ g)',
            '100 km/h = 27.8 m/s, μ = 0.8, g = 9.81',
            'd = 27.8² ÷ (2 × 0.8 × 9.81) = 772 ÷ 15.7 = 49 m',
            'Add reaction: 1.5 s × 27.8 = 42 m. Total about 91 m',
          ],
        },
      },
      { say: "Speed is squared. Go twice as fast and the braking distance is four times as long. Reaction distance grows only in proportion to speed." },
      {
        check: {
          ask: 'A car stops from 50 km/h in 12 m on a dry road. About how far to stop from 100 km/h in the same conditions?',
          replies: ['24 m', '36 m', '48 m', '96 m'],
          right: 2,
          why: 'Distance goes with the square of speed. Doubling speed multiplies it by 4: 12 × 4 = 48 m. Choosing 24 treats it as proportional, the common mistake.',
        },
      },
      { say: "Now the part most drivers feel but cannot explain. Under braking, the nose dips. That is weight moving from the rear tires to the front." },
      {
        say: "The weight acts at the center of gravity, height h above the road. The tires push back at road level. Those two forces twist the car forward.",
        board: {
          title: 'Longitudinal weight transfer',
          lines: [
            'ΔW = m × a × h ÷ L',
            'm mass, a deceleration, h CG height, L wheelbase',
            '1,500 kg, a = 7.85 m/s² (0.8 g), h = 0.5 m, L = 2.7 m',
            'ΔW = 1,500 × 7.85 × 0.5 ÷ 2.7 = 2,180 N',
          ],
        },
      },
      {
        say: "Put it on real axles. Static weight 60 percent front is 8,830 newtons front, 5,890 rear. Braking adds 2,180 to the front and removes it from the rear.",
        board: {
          title: 'Axle loads, 1,500 kg car, 60/40',
          lines: [
            'Static:    front 8,830 N    rear 5,890 N',
            'Braking:   front 11,010 N   rear 3,710 N',
            'Front carries 11,010 ÷ 14,720 = 75% of the weight',
            'The rear tires are nearly unloaded',
          ],
        },
      },
      { say: "Weight is not lost, only moved. Front plus rear still add to the car’s full weight. The load just shifts between the axles." },
      { say: "Do you see the consequence? Braking force is limited by μ times load. The front tires can give far more than the rear, so the front must do the most." },
      {
        check: {
          ask: 'Two cars have the same mass and wheelbase. One has a higher center of gravity. Which transfers more weight forward under braking?',
          replies: ['The lower one', 'The higher one', 'They are the same', 'Whichever is faster'],
          right: 1,
          why: 'ΔW = m a h ÷ L, so a higher h gives a bigger transfer. That is why a tall SUV dives more than a low sports car at the same deceleration.',
        },
      },
      {
        say: "So brakes are sized to match. The ideal split of brake force follows the load on each axle: here, about 75 percent to the front.",
        board: {
          title: 'Brake bias',
          lines: [
            'Ideal front share = dynamic front load ÷ total weight',
            'Real cars: roughly 60 to 80% of braking at the front',
            'Front brakes: larger discs, bigger calipers',
            'EBD: the ABS computer trims the rear force electronically',
          ],
        },
      },
      { say: "If the rear brakes did too much, the rear tires would lock first, and a car with a locked rear and rolling front spins. So designers bias forward." },
      { pause: 'Any questions before we run the numbers? The formula for weight transfer is the new one.' },
      {
        solve: {
          title: 'Weight transfer',
          prompt: 'A 1,200 kg car brakes at 6 m/s². Its center of gravity is 0.55 m high and its wheelbase is 2.5 m. How much weight, in newtons, moves to the front axle? Use `ΔW = m a h ÷ L`.',
          answer: 1584,
          unit: 'N',
          tolerance: 10,
          hints: [
            'Multiply mass, deceleration and height: 1,200 × 6 × 0.55.',
            '1,200 × 6 × 0.55 = 3,960. Now divide by the wheelbase, 2.5.',
          ],
          solution: 'ΔW = m a h ÷ L = 1,200 × 6 × 0.55 ÷ 2.5 = 3,960 ÷ 2.5 = 1,584 N. The front axle carries 1,584 N more than at rest; the rear carries 1,584 N less.',
          after: 'About 160 kilograms’ worth of weight moved forward. A hard stop makes that much difference.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a car’s front brakes are bigger than its rear brakes.',
          look: ['weight', 'transfer', 'front', 'load', 'grip'],
          model: 'Under braking, weight moves forward, so the front tires carry far more load than the rear and can give much more braking force before they slide. The front brakes must do more work, so they are bigger.',
        },
      },
      { say: "Dev, at the engine stand, says brakes do not stop a car; tires do. Brakes turn speed into heat, and the tires hand the force to the road." },
    ],
    recap: [
      'At the limit a car decelerates at μ g, and stopping distance is d = v² ÷ (2 μ g). Doubling speed quadruples it.',
      'Braking moves weight forward: ΔW = m a h ÷ L. A higher center of gravity moves more.',
      'The front tires carry the most load, so front brakes are bigger and brake force is biased forward.',
      'ABS and EBD keep wheels near peak grip and trim the rear brake force.',
    ],
    words: [
      { term: 'deceleration', means: 'slowing down, written as a positive number in m/s²' },
      { term: 'center of gravity (CG)', means: 'the point where the car’s weight acts; its height is h' },
      { term: 'weight transfer', means: 'the shift of load between tires when a car accelerates, brakes or turns' },
      { term: 'wheelbase (L)', means: 'the distance between front and rear axles' },
      { term: 'brake bias', means: 'the share of braking force sent to the front axle' },
      { term: 'EBD', means: 'electronic brake-force distribution: the computer adjusts the rear brakes to the load' },
    ],
    homework: {
      deed: 'Estimate weight transfer for a real car from its specs',
      how: 'Look up a car’s curb weight and wheelbase (a manufacturer page or the owner’s manual). Assume h = 0.5 m for a sedan or 0.65 m for an SUV, and a braking deceleration of 7 m/s². Compute ΔW = m a h ÷ L in newtons and convert to kilograms by dividing by 9.81. Then repeat with the other h. Write down which car dives more and why.',
      link: 'https://www.iihs.org/ratings',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'auto301-3',
    title: 'Cornering, understeer and oversteer',
    minutes: 13,
    goals: [
      'Calculate the sideways acceleration and the top speed of a corner',
      'Tell understeer from oversteer, and name a fix for each',
      'Explain what electronic stability control does',
    ],
    steps: [
      {
        say: "Now we turn. Cornering is braking’s sideways cousin: the same grip limit, but the force acts toward the center of the curve.",
        board: {
          title: 'Cornering',
          lines: [
            'Sideways acceleration: a = v² ÷ r',
            'Top corner speed: v = sqrt( μ g r )',
            'Slip angle, understeer, oversteer',
            'Electronic stability control',
          ],
        },
      },
      { say: "To go around a circle of radius r at speed v, a car needs an acceleration toward the center of v squared over r. The tires must supply the force." },
      {
        say: "The most they can supply is mu times the weight. Set force equal to the limit, and you get the fastest a car can take that curve.",
        board: {
          title: 'Top speed in a corner',
          lines: [
            'm v² ÷ r = μ m g   so   v = sqrt( μ g r )',
            'μ = 0.8, r = 50 m:  v = sqrt(0.8 × 9.81 × 50)',
            'v = sqrt(392) = 19.8 m/s = 71 km/h',
            'Mass cancels: a heavy car and a light one corner alike',
          ],
        },
      },
      { say: "Mass cancels, but notice the radius. Double the radius and top speed rises only 1.4 times, not twice. Speed grows with the square root of radius." },
      {
        lab: {
          title: 'The turntable',
          at: 0,
          intro: "Back to the demonstration table. We have a turntable with two rubber pucks on it, one near the center and one near the edge. I will spin it up slowly.",
          steps: [
            { do: 'Start the turntable slowly', see: 'Both pucks ride along, held by friction. The friction force pulling each toward the center is all that keeps it on the circle.' },
            {
              do: 'Increase the speed steadily',
              ask: 'Which puck slides off first?',
              replies: ['The one near the center', 'The one near the edge', 'Both at once'],
              right: 1,
              why: 'The acceleration needed is ω² r. For the same turntable speed, the puck at the larger radius needs more, so it reaches the friction limit first.',
            },
            {
              do: 'Watch where the sliding puck goes',
              ask: 'Which way does it fly off?',
              replies: ['Straight outward along the radius', 'Straight on, along the tangent', 'It spirals inward'],
              right: 1,
              why: 'Nothing throws it outward. Once friction lets go, it keeps going in a straight line, the direction it was already traveling. That is a car going straight on in a corner.',
            },
            {
              do: 'Wet the turntable and start again',
              ask: 'At what speed will the puck slide, compared with dry?',
              replies: ['Higher', 'The same', 'Lower'],
              right: 2,
              why: 'v = sqrt(μ g r). Wet lowers μ, so the speed at which grip runs out is lower. Wet corners have a slower limit.',
            },
          ],
          record: 'In your own words: what does a tire have to do to hold a car on a curved path?',
          after: 'It has to supply a sideways force of m v² ÷ r. When the road cannot give that, the car goes straight on.',
        },
      },
      {
        say: "A tire turns a car by pointing slightly away from where it is going. The angle between where the tire points and where it travels is the slip angle.",
        board: {
          title: 'Slip angle',
          lines: [
            'Slip angle: where the tire points − where it travels',
            'Cornering force grows with slip angle up to a peak',
            'The peak is at roughly 6° to 10° for a road tire',
            'Past the peak the tire starts to slide',
          ],
        },
      },
      {
        say: "Every car has a front slip angle and a rear one. How they compare gives the car its character.",
        board: {
          title: 'Understeer and oversteer',
          lines: [
            'Understeer: front slip angle > rear.  Runs wide, nose pushes',
            'Oversteer: rear slip angle > front.  The tail swings out',
            'Neutral: about equal',
            'Road cars are built to understeer a little on purpose',
          ],
        },
      },
      { say: "Why design for understeer? It is predictable. A driver who runs wide just slows down. Oversteer asks for a quick correction most people do not know." },
      {
        check: {
          ask: 'Entering a curve too fast, the front tires slide and the car runs wide even though you keep steering. What is this?',
          replies: ['Oversteer', 'Understeer', 'Neutral steer', 'Hydroplaning'],
          right: 1,
          why: 'The front tires reached their limit first, so the car turns less than you ask. That is understeer. Oversteer would be the rear sliding.',
        },
      },
      {
        say: "What causes each one? Weight and drive. A front-heavy car loads its front tires, so it understeers. Hard throttle can break a rear-drive tail loose.",
        board: {
          title: 'Fixing it',
          lines: [
            'Understeer: ease off, unwind some steering, brake earlier',
            'Oversteer: steer into the slide, look where you want to go',
            'Design: stiffer front anti-roll bar understeers more',
            'Design: more rear grip (wider rear tires) understeers more',
          ],
        },
      },
      { say: "In a front-wheel-drive car the front tires both drive and steer, so throttle in a turn spends the circle’s budget. That is why they understeer." },
      { say: "The driver’s fix for oversteer is to steer into the slide, smoothly. Do not slam the brake or jerk the wheel; and keep looking where you want to go." },
      {
        say: "Cars now help. Stability control compares what you steer for with how the car is really rotating, and brakes single wheels to fix the difference.",
        board: {
          title: 'Stability control (ESC)',
          lines: [
            'Sensors: steering angle, yaw rate, wheel speeds',
            'Oversteer: brakes the outside front wheel',
            'Understeer: brakes the inside rear wheel',
            'Required on all new U.S. passenger cars since model year 2012',
          ],
        },
      },
      { pause: 'Any questions so far? Slip angle is the idea people most often need twice.' },
      {
        check: {
          ask: 'A car is turning too sharply: the rear is sliding out. What does stability control do?',
          replies: ['Brakes the inside rear wheel', 'Brakes the outside front wheel', 'Adds throttle', 'Locks all wheels'],
          right: 1,
          why: 'Braking the outside front wheel makes a force that turns the car back against the rotation. Locking all wheels would remove steering, and adding throttle would make it worse.',
        },
      },
      {
        solve: {
          title: 'Fastest through a curve',
          prompt: 'A curve has a radius of 100 m. The road is dry and the tires have μ = 0.9. What is the greatest speed, in meters per second, at which a car can take it? Use `v = sqrt(μ g r)` with g = 9.81.',
          answer: 29.7,
          unit: 'm/s',
          tolerance: 0.2,
          hints: [
            'Multiply μ, g and r: 0.9 × 9.81 × 100.',
            'That gives 882.9. Now take its square root.',
          ],
          solution: 'v = sqrt(μ g r) = sqrt(0.9 × 9.81 × 100) = sqrt(882.9) = 29.7 m/s, about 107 km/h or 66 mph. Wet, with μ = 0.5, it is sqrt(490) = 22 m/s.',
          after: 'About 107 kilometers an hour on a dry day. Add rain and the number falls fast. Respect the weather.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are understeer and oversteer, and what should a driver do about each?',
          example: 'Understeer: the front slides and the car runs wide, so ease off and unwind some steering. Oversteer: the rear slides, so steer into the slide and stay smooth.',
        },
      },
      { say: "Next time: the springs and dampers that connect the tires to the car, and why a car that grips well can still ride badly." },
    ],
    recap: [
      'A car needs a sideways force of m v² ÷ r to follow a curve, and the tires can give at most μ m g. So v max = sqrt(μ g r).',
      'Understeer is the front sliding first; oversteer is the rear sliding first.',
      'Weight distribution, anti-roll bars and tires set which a car does. Road cars are tuned to understeer a little.',
      'Stability control brakes individual wheels to correct a spin or a slide.',
    ],
    words: [
      { term: 'lateral acceleration', means: 'acceleration sideways, toward the center of a curve: v² ÷ r' },
      { term: 'slip angle', means: 'the angle between where a tire points and where it actually travels' },
      { term: 'understeer', means: 'the car turns less than steered because the front tires slide first' },
      { term: 'oversteer', means: 'the car turns more than steered because the rear tires slide first' },
      { term: 'yaw rate', means: 'how fast the car rotates about a vertical axis' },
      { term: 'stability control (ESC)', means: 'a system that brakes single wheels to keep the car pointed where the driver steers' },
    ],
    homework: {
      deed: 'Work out a real curve’s limit speed and compare it with its sign',
      how: 'Find a curve near you with a yellow advisory speed sign. On a satellite map, estimate its radius in meters (measure across the arc, or use a map tool). Compute v = sqrt(0.8 × 9.81 × r) and convert to mph (× 2.237). Compare it with the sign. Write one sentence on why signs are set so far below the limit. Do not test it on the road.',
      link: 'https://www.iihs.org/topics/electronic-stability-control',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'auto301-4',
    title: 'Suspension and ride comfort',
    minutes: 13,
    goals: [
      'Calculate the natural frequency a spring and a mass give',
      'Choose a spring rate for a target ride frequency',
      'Explain what dampers and anti-roll bars do',
    ],
    steps: [
      {
        say: "Last lesson: grip. This one: keeping the grip. Bumps push tires off the road, and a tire in the air has no grip. Springs and dampers decide how long.",
        board: {
          title: 'Suspension and Ride',
          lines: [
            'Spring: holds the car up.  Damper: kills the bounce',
            'Natural frequency: f = (1 ÷ 2π) sqrt(k ÷ m)',
            'Ride frequency about 1 to 1.5 Hz',
            'Anti-roll bars',
          ],
        },
      },
      { say: "A suspension has two jobs that pull against each other: isolate you from bumps, and keep the tires on the road. Comfort wants soft; control, stiff." },
      { say: "Start with one corner. Take the body mass one wheel carries, roughly a quarter, and sit it on one spring. This is the quarter-car model." },
      {
        say: "A mass on a spring bounces at a natural frequency set by only two things: the spring rate k, in newtons per meter, and the mass m.",
        board: {
          title: 'Natural frequency',
          lines: [
            'f = (1 ÷ 2π) × sqrt( k ÷ m )',
            'k in N/m, m in kg, f in hertz (bounces per second)',
            'k = 22,000 N/m, m = 400 kg',
            'f = 0.159 × sqrt(55) = 0.159 × 7.42 = 1.18 Hz',
          ],
        },
      },
      { say: "Here is a shortcut. A spring that sags 0.25 meters under the car’s weight gives about 1 hertz. More sag at rest means a softer, slower ride." },
      { say: "The spring seldom sits right at the wheel. It acts through a lever, so the rate at the wheel is the spring rate times the motion ratio squared." },
      {
        say: "Passenger cars are tuned to a ride frequency of roughly 1 to 1.5 hertz. That feels gentle and settled. Sports cars go higher, near 2 hertz.",
        board: {
          title: 'Choosing a spring rate',
          lines: [
            'Turn the formula around:  k = m (2π f)²',
            'm = 400 kg, target f = 1.2 Hz',
            'k = 400 × (7.54)² = 400 × 56.9 ≈ 22,700 N/m',
            'About 22.7 N per millimeter of compression',
          ],
        },
      },
      {
        check: {
          ask: 'A designer wants a softer ride, with the same mass on the spring. What should the spring rate do?',
          replies: ['Go up', 'Go down', 'Stay the same', 'Drop to zero'],
          right: 1,
          why: 'f depends on sqrt(k ÷ m). A lower frequency means a softer, slower ride, and for the same mass that needs a lower k.',
        },
      },
      { say: "Let’s see all of this on the bench, with real springs and a real damper, before we go further." },
      {
        lab: {
          title: 'Springs and masses',
          at: 0,
          intro: "Come back to the demonstration table. There is a coil spring hung from a frame, a set of masses, and a dashpot, a damper in a jar of oil.",
          steps: [
            { do: 'Hang 1 kg and give it a bounce', see: 'About ten bounces in ten seconds: roughly 1 Hz. The spring rate here is 39.5 newtons per meter.' },
            {
              do: 'Change to 4 kg on the same spring',
              ask: 'Predict the frequency.',
              replies: ['4 Hz', '2 Hz', '0.5 Hz'],
              right: 2,
              why: 'f goes with 1 ÷ sqrt(m). Four times the mass cuts the frequency to a half: ten bounces now take twenty seconds. A heavily loaded car rides slower and softer.',
            },
            {
              do: 'Swap to a spring four times stiffer, with 1 kg',
              ask: 'Predict the frequency.',
              replies: ['4 Hz', '2 Hz', '1 Hz'],
              right: 1,
              why: 'f goes with sqrt(k). Four times the stiffness doubles it: 2 Hz, ten bounces in five seconds. Stiffer springs ride faster and firmer.',
            },
            { do: 'Lower the damper into the oil and bounce again', see: 'The mass settles after about one or two swings instead of dozens. The damper turns the motion into heat.' },
            {
              do: 'Use a much thicker oil',
              ask: 'What would a damper that is too stiff do on a real car?',
              replies: ['Make the ride harsh', 'Make the car bouncier', 'Nothing'],
              right: 0,
              why: 'A too-stiff damper cannot let the wheel move, so every bump goes straight into the body. Too little, and the car keeps bouncing. Good dampers sit in between.',
            },
          ],
          record: 'In your own words: what does the spring do, and what does the damper do?',
          after: 'The spring stores energy and sets the frequency. The damper removes it. A suspension needs both.',
        },
      },
      { say: "A damper’s strength is its damping ratio. At 1 a bump brings no bounce at all. Road cars use much less, about 0.2 to 0.4: a mild bounce or two." },
      { say: "The wheel and axle are a second, small mass: the unsprung mass. It hops at about 10 to 15 hertz. Lighter wheels follow the road better." },
      {
        say: "Springs let the body roll in a turn. An anti-roll bar, a steel rod linking left and right wheels, resists roll without stiffening the ride.",
        board: {
          title: 'Anti-roll bars',
          lines: [
            'A bar joins left and right: it twists when the body rolls',
            'Both wheels bump together: the bar barely twists',
            'Stiffer front bar: more understeer',
            'Stiffer rear bar: more oversteer (tune it, do not guess)',
          ],
        },
      },
      {
        check: {
          ask: 'Why do tuners fit a stiffer anti-roll bar rather than just stiffer springs to cut body roll?',
          replies: ['It raises the ride frequency', 'It resists roll but not both-wheel bumps', 'It lowers the center of gravity', 'It reduces tire pressure'],
          right: 1,
          why: 'A bar only fights the difference between left and right, so body roll falls while the ride over a bump is almost unchanged. Stiffer springs resist both.',
        },
      },
      { pause: 'Any questions so far? The frequency formula is the one to be comfortable with.' },
      {
        solve: {
          title: 'Spring rate for a target ride',
          prompt: 'One corner of a car carries a sprung mass of 375 kg. The designer wants a ride frequency of 1.0 Hz. What spring rate, in newtons per meter, is needed? Use `k = m (2π f)²`.',
          answer: 14800,
          unit: 'N/m',
          tolerance: 100,
          hints: [
            '2π × 1.0 = 6.283. Square it to get 39.48.',
            'Multiply by the mass: 375 × 39.48.',
          ],
          solution: 'k = m (2π f)² = 375 × (6.283)² = 375 × 39.48 = 14,800 N/m, or about 14.8 N per millimeter.',
          after: 'A soft spring: 1 Hz is the ride of a large luxury car. Notice how little force it takes to move it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how a vehicle’s ride changes if you load it with passengers and cargo, and why.',
          example: 'More mass on the same spring lowers the natural frequency, so the ride gets slower and softer, but the car sits lower and has less room before it bottoms out.',
        },
      },
      { say: "That closes Vehicle Dynamics. Grip, braking, turning and ride are one system. Next, the powertrain: Engines and Powertrains." },
    ],
    recap: [
      'A spring and a mass bounce at f = (1 ÷ 2π) sqrt(k ÷ m). Road cars are tuned to about 1 to 1.5 Hz.',
      'Spring rate for a target frequency: k = m (2π f)². More mass or softer springs lower the frequency.',
      'Dampers remove the energy so the car stops bouncing; too soft bounces, too stiff is harsh.',
      'Anti-roll bars resist body roll without stiffening the ride, and help set understeer or oversteer.',
    ],
    words: [
      { term: 'spring rate (k)', means: 'the force a spring gives per meter it is compressed, in N/m' },
      { term: 'natural frequency', means: 'the rate, in hertz, at which a spring and mass bounce freely' },
      { term: 'damper', means: 'a shock absorber that turns the suspension’s motion into heat' },
      { term: 'damping ratio', means: 'how strongly a damper acts; 1 is the edge of no bounce at all' },
      { term: 'unsprung mass', means: 'the wheels, brakes and axle parts that move with the road, not the body' },
      { term: 'anti-roll bar', means: 'a twisting rod linking left and right wheels to resist body roll' },
    ],
    homework: {
      deed: 'Do a bounce test on a real car and note how it settles',
      how: 'Park on level ground. Push down hard on one corner of a car (a friend’s, or yours), release it, and count how many times the body rises and falls before it stops. Good dampers settle in one or two swings. Do each corner. Then find the car’s rated curb weight and estimate the spring rate for a 1.2 Hz ride from k = m(2πf)², with m a quarter of the weight.',
      link: 'https://www.sae.org/learn',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'auto301-5',
    title: 'Tire problems on real numbers',
    minutes: 12,
    goals: [
      'Turn a car’s mass and weight split into the load on one tire',
      'Find the grip limit of a tire on dry, wet and snowy roads',
      'Catch the usual slips in a tire problem before they reach your answer',
    ],
    steps: [
      {
        say: "Welcome to practice. Unit one gave you the tools: load, friction and the grip circle. Now we use them on numbers like the ones a real car gives you.",
        board: {
          title: 'Practice: tire problems',
          lines: [
            'Step 1: mass in kg × 9.81 = weight in newtons',
            'Step 2: split the weight: axle, then one tire',
            'Step 3: F max = μ × N, with μ for the road',
            'Step 4: check the size and the units of the answer',
          ],
        },
      },
      { say: "Most mistakes happen in step one. A spec sheet gives mass in kilograms, but the formulas want force in newtons. Multiply by 9.81 before anything else." },
      {
        say: "Worked case. A 1,400 kilogram car has 55 percent of its weight on the front axle. Find one front tire’s grip limit on a dry road, mu 0.9.",
        board: {
          title: 'Worked case: front tire',
          lines: [
            'Weight = 1,400 × 9.81 = 13,734 N',
            'Front axle = 0.55 × 13,734 = 7,554 N',
            'One front tire = 7,554 ÷ 2 = 3,777 N',
            'F max = 0.9 × 3,777 = 3,399 N',
          ],
        },
      },
      { say: "Read it as four short steps. Each line uses the line above it, and each number has a unit. If one step looks wrong, you know exactly where to look." },
      {
        check: {
          ask: 'Same car: 45 percent of the weight is on the rear axle. On a dry road, mu 0.9, what is the most force one rear tire can deliver?',
          replies: ['2,781 N', '3,090 N', '3,399 N', '6,180 N'],
          right: 0,
          why: 'Rear axle = 0.45 × 13,734 = 6,180 N, one tire = 3,090 N, and 0.9 × 3,090 = 2,781 N. 3,090 forgets mu; 6,180 forgets to split the axle in two.',
        },
      },
      { say: "Notice the rear tire has less to give than the front, just because less weight rests on it. That is true before braking even starts." },
      {
        solve: {
          title: 'Wet front tire',
          prompt: 'A 1,200 kg car has 60% of its weight on the front axle. Parked, on a wet road with mu = 0.6, what is the most force one front tire can deliver? Use g = 9.81.',
          answer: 2119,
          unit: 'N',
          tolerance: 10,
          hints: [
            'Weight = 1,200 × 9.81 = 11,772 N. The front axle takes 60% of it.',
            'Axle = 7,063 N. Split it across two tires, then multiply by 0.6.',
          ],
          solution: 'Weight = 11,772 N. Front axle = 0.6 × 11,772 = 7,063 N. One tire = 3,532 N. F max = 0.6 × 3,532 = 2,119 N.',
          after: 'Same car, dry road with mu 0.9, would give 3,178 N. Water costs a third of the grip.',
        },
      },
      { say: "Try snow in your head. At mu 0.25 that same 3,532 N tire gives only about 880 newtons, and a stop takes several times as far as on a dry road." },
      {
        say: "Keep a table of typical friction values in your notes. They are rough, so use them to estimate, never to take a risk.",
        board: {
          title: 'Rough friction values',
          lines: [
            'Dry asphalt, good tires: 0.8 to 1.0',
            'Wet asphalt: 0.5 to 0.7',
            'Packed snow: 0.2 to 0.3',
            'Ice: about 0.1',
            'Worn tires, cold rubber and polished road all lower them',
          ],
        },
      },
      {
        say: "Second problem type: contact patch area. Pressure changes it, and the size of the change is easy to get backward. Lower pressure means a bigger patch.",
        board: {
          title: 'Patch area when pressure changes',
          lines: [
            'area = load ÷ pressure',
            'Load 4,000 N at 250 kPa: 0.016 m², which is 160 cm²',
            'Same load at 200 kPa: 0.020 m², which is 200 cm²',
            'Lower pressure: bigger patch (25% more here)',
          ],
        },
      },
      {
        check: {
          ask: 'A tire carries 4,000 N. Pressure goes from 250 kPa to 200 kPa. What happens to the patch area?',
          replies: ['It shrinks by 20%', 'It grows by 25%', 'It stays the same', 'It grows by 20%'],
          right: 1,
          why: 'Area goes from 160 cm² to 200 cm². That is 40 more on a base of 160, which is 25 percent. The 20 percent answer measures against the new number instead of the old one.',
        },
      },
      { say: "A bigger patch does not mean more grip in this simple model. The load is the same. The tire just flexes more and runs hotter." },
      { say: "One more thing to see with your own eyes: how a forward pull and a sideways pull share the same grip." },
      {
        lab: {
          title: 'Sharing the grip on the board',
          at: 0,
          intro: "Back at the demonstration table. The 5 kilogram block is on its board again, with two spring scales: one pulls it forward, one pulls it sideways.",
          steps: [
            { do: 'Pull straight ahead until it slides', see: 'The scale peaks near 39 N before the block moves. That is mu N: 0.8 × 49 N.' },
            { do: 'Hold 30 N sideways with the second scale', see: 'The block stays put. 30 N of the 39 N budget is already spent on the side pull.' },
            {
              do: 'Now add forward pull until it slides',
              ask: 'About how much forward force can you add before it slips?',
              replies: ['9 N', '25 N', '39 N'],
              right: 1,
              why: 'The two pulls add as the sides of a right triangle: sqrt(39² − 30²) = about 25 N. Simple subtraction would say 9, the common slip.',
            },
            { do: 'Pull both scales at 45 degrees', see: 'It slides when the total of the two is again about 39 N. The grip budget is a circle, not two separate allowances.' },
          ],
          record: 'In your own words: why does braking in a corner use up steering grip?',
          after: 'One budget, spent in any direction. That is the friction circle at work on a table.',
        },
      },
      { say: "Before you trust any answer, run two quick checks. Is the unit right? Is the size sensible? A road tire cannot deliver much more than its own load." },
      {
        check: {
          ask: 'A tire’s grip circle has a radius of 3,400 N and it is using 1,600 N to corner. How much braking force is left?',
          replies: ['1,800 N', '2,000 N', '3,000 N', '5,000 N'],
          right: 2,
          why: 'sqrt(3,400² − 1,600²) = sqrt(9,000,000) = 3,000 N. Subtracting gives 1,800, the slip. And a result above the 3,400 radius, like 5,000, can never be right.',
        },
      },
      { pause: 'Any questions so far? Ask about the weight split if it is still fuzzy. Everything in this unit depends on it.' },
      {
        solve: {
          title: 'On your own: what is left to brake with',
          prompt: 'A tire’s grip circle has a radius of 2,600 N. It is already using 2,400 N to corner. How much braking force can it still give?',
          answer: 1000,
          unit: 'N',
          tolerance: 10,
          hints: [
            'Square the radius and the cornering force.',
            '2,600² = 6,760,000 and 2,400² = 5,760,000. Take the difference, then the square root.',
          ],
          solution: 'sqrt(2,600² − 2,400²) = sqrt(6,760,000 − 5,760,000) = sqrt(1,000,000) = 1,000 N.',
          after: 'Almost all of the grip is on steering. One thousand newtons is a gentle brake at best, so you can see why you brake before a corner.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four steps you will use on any tire problem, and the slip you are most likely to make.',
          example: 'Weight in newtons, split by axle then tire, F max = mu N, check units and size. My slip: forgetting to split the axle load in two.',
        },
      },
      { say: "Good work. Next time we put the same discipline on braking: distance, speed and weight transfer, with the checks that catch a slipped decimal." },
    ],
    recap: [
      'Turn mass into newtons first, then split the weight by axle and by tire before using F max = mu N.',
      'The same tire gives far less on a wet road, and a rear tire less than a front one.',
      'Lower pressure means a bigger patch, since area = load ÷ pressure.',
      'Grip is one circle: braking and cornering add as the sides of a right triangle, so check your answer stays inside the circle.',
    ],
    words: [
      { term: 'axle load', means: 'the share of the car’s weight that rests on one pair of wheels' },
      { term: 'static load', means: 'the load on a tire when the car is parked, before anything shifts it' },
      { term: 'grip limit', means: 'the largest force a tire can push on the road, mu times its load' },
      { term: 'gauge pressure', means: 'tire pressure as a gauge reads it, above the outside air' },
    ],
    homework: {
      deed: 'Make a grip table for a real car: load and force per tire',
      how: '1. Pick a car you can look up (your family’s, a friend’s). 2. Find its curb weight and front-to-rear weight split in the owner’s manual or on the maker’s site; if no split is given, assume 60/40 front-heavy for front-wheel-drive. 3. Compute the load on one front and one rear tire in newtons. 4. Make a small table of F max for dry (0.9), wet (0.6) and snow (0.25). 5. Save it as a photo or file with one sentence on what surprised you.',
      link: 'https://www.nhtsa.gov/vehicle-safety/tires',
    },
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'auto301-6',
    title: 'Braking problems: distance, speed and transfer',
    minutes: 12,
    goals: [
      'Work stopping distance from any speed, in the right units',
      'Compute weight transfer and the new load on each axle',
      'Sanity-check a braking answer before you trust it',
    ],
    steps: [
      {
        say: "Today is braking practice. You already have d = v² over 2 mu g, and the weight transfer formula. We use them on harder, messier numbers.",
        board: {
          title: 'Practice: braking',
          lines: [
            'Speeds first: km/h ÷ 3.6 = m/s',
            'Stopping distance: d = v² ÷ (2 μ g)',
            'Weight transfer: ΔW = m a h ÷ L',
            'Always add the reaction distance: v × reaction time',
          ],
        },
      },
      { say: "Slip number one is the speed unit. The formula wants meters per second. Divide kilometers per hour by 3.6, or you will be off by a factor of thirteen." },
      {
        check: {
          ask: 'A car is travelling at 36 km/h. What is its speed in meters per second?',
          replies: ['0.1 m/s', '10 m/s', '36 m/s', '129.6 m/s'],
          right: 1,
          why: '36 ÷ 3.6 = 10 m/s. Multiplying by 3.6 gives 129.6, the common slip. A speed of 36 m/s would be a hundred and thirty kilometers an hour.',
        },
      },
      {
        say: "Worked case. A car brakes from 50 km per hour on a road with mu 0.7. That is 13.89 meters per second.",
        board: {
          title: 'Worked case: 50 km/h, μ 0.7',
          lines: [
            'v = 50 ÷ 3.6 = 13.89 m/s',
            'v² = 192.9',
            '2 μ g = 2 × 0.7 × 9.81 = 13.73',
            'd = 192.9 ÷ 13.73 = 14.0 m',
          ],
        },
      },
      { say: "Fourteen meters is about three car lengths. Remember it: that is a gentle stop from city speed on a decent road." },
      {
        solve: {
          title: 'Wet stop at 72 km/h',
          prompt: 'A car brakes from 72 km/h to a stop on a wet road with mu = 0.5. What is the stopping distance, not counting reaction time? Use g = 9.81.',
          answer: 40.8,
          unit: 'm',
          tolerance: 0.5,
          hints: [
            '72 ÷ 3.6 = 20 m/s. Square it.',
            'd = 400 ÷ (2 × 0.5 × 9.81) = 400 ÷ 9.81.',
          ],
          solution: 'v = 20 m/s, so v² = 400. d = 400 ÷ (2 × 0.5 × 9.81) = 400 ÷ 9.81 = 40.8 m.',
          after: 'On a dry road at mu 0.8 the same stop takes about 25 meters. Water costs the difference.',
        },
      },
      {
        say: "Add up a whole stop at 100 kilometers an hour: the reaction distance, then the braking. The sum is what a driver actually needs.",
        board: {
          title: 'Whole stop at 100 km/h',
          lines: [
            'v = 27.8 m/s',
            'Reaction, 1.5 s: 27.8 × 1.5 = 42 m',
            'Braking at μ 0.8: 49 m',
            'Total: about 91 m',
          ],
        },
      },
      { say: "Two seconds of gap at that speed is 56 meters, more than the braking distance alone. That is why following distance matters." },
      {
        check: {
          ask: 'A driver takes 1.0 second to react at 108 km/h. How far does the car travel before the brakes are even touched?',
          replies: ['3 m', '30 m', '108 m', '300 m'],
          right: 1,
          why: '108 ÷ 3.6 = 30 m/s, so one second is 30 m. Using 108 straight gives 108 m. Reaction distance is a big share of the total at highway speed.',
        },
      },
      { say: "Now the second skill: weight transfer. Remember, ΔW is the amount of load that moves. Whatever the front gains, the rear loses, in the same amount." },
      {
        say: "Worked case. A 1,300 kilogram car, 52 percent of its weight on the front. It brakes at 8 meters per second squared. CG height 0.55, wheelbase 2.6.",
        board: {
          title: 'Worked case: axle loads in braking',
          lines: [
            'W = 1,300 × 9.81 = 12,753 N',
            'Static: front 6,632 N, rear 6,121 N',
            'ΔW = 1,300 × 8 × 0.55 ÷ 2.6 = 2,200 N',
            'Braking: front 8,832 N, rear 3,921 N',
          ],
        },
      },
      { say: "Check it two ways. The axle loads must still add to 12,753 N, and the rear load must stay above zero. Below zero, the rear wheels have lifted." },
      {
        solve: {
          title: 'On your own: weight transfer',
          prompt: 'A 1,600 kg car decelerates at 7 m/s². Its center of gravity is 0.6 m high and its wheelbase is 2.8 m. How much load, in newtons, moves to the front axle?',
          answer: 2400,
          unit: 'N',
          tolerance: 10,
          hints: [
            'Use delta W = m × a × h ÷ L.',
            '1,600 × 7 × 0.6 = 6,720. Divide by 2.8.',
          ],
          solution: 'ΔW = 1,600 × 7 × 0.6 ÷ 2.8 = 6,720 ÷ 2.8 = 2,400 N.',
          after: 'About 245 kilograms of weight, moved forward by braking alone.',
        },
      },
      { say: "In words: more height, harder braking or a shorter wheelbase all move more weight. A low car with a long wheelbase moves the least." },
      {
        check: {
          ask: 'A car’s front axle carries 7,000 N parked. Braking moves 2,000 N of weight forward. What is the front axle load now, and the rear’s change?',
          replies: ['9,000 N front; rear loses 2,000 N', '9,000 N front; rear gains 2,000 N', '5,000 N front; rear gains 2,000 N', '7,000 N front; rear loses 2,000 N'],
          right: 0,
          why: 'Weight moves, it is not created. The front gains 2,000 N and the rear loses the same 2,000 N, so the total weight does not change.',
        },
      },
      { say: "Last habit: size checks. A dry stop from 100 km/h is about 35 to 55 meters. If you got 5 or 500, a unit slipped." },
      {
        explain: {
          ask: 'Explain in your own words why the front brakes do most of the work when a car stops hard.',
          look: ['weight', 'transfer', 'front', 'load', 'grip'],
          model: 'Braking pitches the car forward, so load moves from the rear tires to the front. Tires with more load can give more grip, so the front tires can do more braking.',
        },
      },
      { pause: 'Any questions so far? The ΔW formula is the one most students need to run twice before it sticks.' },
      { say: "Good. Next we do the same for corners: top speed, banking, and the weight that moves from the inside wheels to the outside ones." },
    ],
    recap: [
      'Turn km/h into m/s by dividing by 3.6 before using d = v² ÷ (2 μ g).',
      'Add the reaction distance, speed times reaction time, to get the whole stop.',
      'Weight transfer moves load from rear to front: the front gains exactly what the rear loses.',
      'Check every answer for units, for total weight staying the same, and for a believable size.',
    ],
    words: [
      { term: 'reaction distance', means: 'how far the car travels while the driver notices and moves a foot' },
      { term: 'stopping distance', means: 'the distance the brakes need, once they are applied' },
      { term: 'sanity check', means: 'a quick test of whether an answer is a believable size' },
    ],
    homework: {
      deed: 'Build a stopping-distance chart in a spreadsheet',
      how: '1. Open Excel or Google Sheets. 2. In a column list speeds of 30, 50, 70 and 100 km/h; convert each to m/s. 3. Add formulas for braking distance d = v² ÷ (2 × μ × 9.81) for dry (0.8) and wet (0.5), and the reaction distance for 1.5 seconds. 4. Add a total column. 5. Make a simple bar chart and save the file or a screenshot. Write one sentence on which row surprised you.',
    },
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'auto301-7',
    title: 'Cornering problems: speed, banking and balance',
    minutes: 13,
    goals: [
      'Calculate the top speed of a curve flat and banked',
      'Work out how much weight moves to the outside wheels in a turn',
      'Choose the right fix for a car that pushes wide or swings out',
    ],
    steps: [
      {
        say: "Corners today. You know the top speed on a flat curve. We add banking, sideways weight transfer, and a few cases where you must decide what is wrong.",
        board: {
          title: 'Practice: cornering',
          lines: [
            'Flat curve top speed: v = sqrt( μ g r )',
            'Banked, no friction: tan θ = v² ÷ (g r)',
            'Weight moved sideways: ΔW = m a h ÷ t',
            't is track width, the distance between left and right wheels',
          ],
        },
      },
      {
        say: "Worked case. A curve with radius 80 meters and a wet road, mu 0.7. What is the top speed?",
        board: {
          title: 'Worked case: flat curve',
          lines: [
            'v² = μ g r = 0.7 × 9.81 × 80 = 549',
            'v = sqrt(549) = 23.4 m/s',
            '23.4 × 3.6 = 84 km/h',
            'Mass cancels: a heavy and a light car match',
          ],
        },
      },
      {
        solve: {
          title: 'On your own: curve speed',
          prompt: 'A curve has a radius of 60 m and a road with mu = 0.8. What is the top speed, in meters per second? Use g = 9.81.',
          answer: 21.7,
          unit: 'm/s',
          tolerance: 0.2,
          hints: [
            'Multiply μ, g and r first: 0.8 × 9.81 × 60.',
            'That gives 470.9. Now take the square root.',
          ],
          solution: 'v = sqrt(0.8 × 9.81 × 60) = sqrt(470.9) = 21.7 m/s, about 78 km/h.',
          after: 'Roughly 78 km an hour. Real roads post lower speeds, because the margin matters.',
        },
      },
      { say: "A tip: v² = μ g r means doubling the radius raises the top speed by only 1.4 times. Wider curves help, but not as much as you might hope." },
      { say: "Now banking. Engineers tilt the road so that part of the car’s weight pushes it toward the center, and the tires need less grip." },
      {
        say: "On a bank with no friction at all, there is one speed at which the car needs no sideways grip. Worked case: radius 100, speed 20 meters per second.",
        board: {
          title: 'Banked curve',
          lines: [
            'tan θ = v² ÷ (g r)',
            'v = 20 m/s, r = 100 m',
            'tan θ = 400 ÷ 981 = 0.408',
            'θ = about 22 degrees',
          ],
        },
      },
      {
        solve: {
          title: 'Bank angle for a ramp',
          prompt: 'A highway ramp has a radius of 50 m and should suit 15 m/s with no sideways grip needed. What bank angle, in degrees? Use tan θ = v² ÷ (g r), g = 9.81.',
          answer: 24.6,
          unit: 'degrees',
          tolerance: 0.4,
          hints: [
            'tan θ = 225 ÷ (9.81 × 50) = 225 ÷ 490.5.',
            'tan θ = 0.459. The angle is the arctan of that: use the inverse tan button.',
          ],
          solution: 'tan θ = 15² ÷ (9.81 × 50) = 225 ÷ 490.5 = 0.459. θ = arctan(0.459) = 24.6 degrees.',
          after: 'Road ramps are banked much less, a few degrees, because they must also work in ice and at other speeds.',
        },
      },
      { say: "Race ovals are banked far more than any road. The tilt lets cars go very fast while the tires carry a comfortable share of the load." },
      { say: "Next, weight moving sideways. In a turn the outside wheels carry more and the inside ones less. It is braking’s formula, with track for wheelbase." },
      {
        check: {
          ask: 'Which change reduces how much weight moves to the outside wheels in a turn?',
          replies: ['A higher center of gravity', 'A wider track', 'A narrower track', 'A heavy roof rack'],
          right: 1,
          why: 'ΔW = m a h ÷ t. A wider track divides the shift by a bigger number. Higher h, a narrower t or cargo up high all increase the shift.',
        },
      },
      {
        solve: {
          title: 'Weight shifted in a turn',
          prompt: 'A 1,200 kg car corners at 6 m/s² sideways. Its center of gravity is 0.5 m high and its track is 1.5 m. How much load, in newtons, moves from the inside to the outside wheels (both axles together)?',
          answer: 2400,
          unit: 'N',
          tolerance: 10,
          hints: [
            'Use delta W = m × a × h ÷ t.',
            '1,200 × 6 × 0.5 = 3,600. Divide by 1.5.',
          ],
          solution: 'ΔW = 1,200 × 6 × 0.5 ÷ 1.5 = 3,600 ÷ 1.5 = 2,400 N.',
          after: 'Weight is 11,772 N, so about a fifth of it just moved sideways. The inside tires are noticeably lighter.',
        },
      },
      { say: "Why does it matter? Grip grows a little less than in proportion to load, so moving weight sideways costs total grip and the car corners worse." },
      {
        check: {
          ask: 'A driver reports: “When I turn in fast, the front pushes wide and the car will not turn.” What is the car doing?',
          replies: ['Oversteering', 'Hydroplaning', 'Rolling over', 'Understeering'],
          right: 3,
          why: 'The front slides first and the car turns less than it is steered. That is understeer. Oversteer would be the rear swinging out.',
        },
      },
      { say: "Think about what the tires are doing. When the front slides first, its slip angle is larger than the rear’s. That is the definition of understeer." },
      {
        say: "Fixes. Understeer: slow down before the turn, then unwind steering. Oversteer: steer where you want to go and ease off. Never brake hard mid-slide.",
        board: {
          title: 'What to try',
          lines: [
            'Understeer: less speed in, unwind, brake before the bend',
            'Oversteer: ease off, steer where you want to go',
            'Setup: stiffer front bar understeers more',
            'Setup: stiffer rear bar oversteers more',
          ],
        },
      },
      { say: "Those are habits for the track and for setup. For everyday driving, only the first line matters: get your speed down before the corner." },
      {
        note: {
          prompt: 'In your own words: how a car’s weight and track width change what the tires feel in a turn.',
          example: 'A wide track and a low center of gravity move less weight to the outside, so all four tires stay evenly loaded and grip better.',
        },
      },
      { pause: 'Any questions so far? Banking and sideways transfer are both new, so ask if the geometry is unclear.' },
      { say: "Good. Next the suspension problems: ride frequency, passengers, and how much damping a car needs." },
    ],
    recap: [
      'A flat curve limit is v = sqrt(μ g r); mass cancels, so heavy and light cars match.',
      'On a banked curve with no friction, tan θ = v² ÷ (g r) sets the one speed that needs no sideways grip.',
      'Sideways weight transfer is ΔW = m a h ÷ t: a lower center of gravity and a wider track reduce it.',
      'Understeer is the front sliding, oversteer the rear; each has its own fix, in driving and in setup.',
    ],
    words: [
      { term: 'bank angle', means: 'how far the road surface tilts toward the inside of a curve' },
      { term: 'track width', means: 'the distance between the left and right wheels on one axle' },
      { term: 'lateral weight transfer', means: 'load moving from the inside to the outside wheels in a turn' },
      { term: 'turn-in', means: 'the moment a driver starts to steer into a corner' },
    ],
    homework: {
      deed: 'Estimate sideways weight transfer for a real car at three levels',
      how: '1. Pick a car and find its curb weight and track width (maker’s site or a car-spec page). 2. Assume the center of gravity is 0.5 m high for a sedan, 0.65 m for an SUV. 3. Compute ΔW = m a h ÷ t for a = 0.3 g, 0.6 g and 0.9 g, with g = 9.81. 4. Make a three-row table in a note or spreadsheet. 5. Write one sentence on how much the shift grows from a gentle turn to a hard one.',
      link: 'https://www.nhtsa.gov/ratings',
    },
  },
  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'auto301-8',
    title: 'Ride problems: frequency, load and damping',
    minutes: 12,
    goals: [
      'Find a corner’s ride frequency and see how passengers change it',
      'Use the motion ratio to find the rate the wheel really feels',
      'Work out a damping ratio and say whether a ride is bouncy or harsh',
    ],
    steps: [
      {
        say: "Ride practice. The frequency formula is easy; the traps are in the units and in which mass and which spring you use. We work three cases.",
        board: {
          title: 'Practice: the ride',
          lines: [
            'f = (1 ÷ 2π) × sqrt( k ÷ m )',
            'k in N/m (22.7 N per mm is 22,700 N/m)',
            'm is the mass on ONE corner, in kg',
            'Damping ratio: ζ = c ÷ (2 sqrt( k m ))',
          ],
        },
      },
      {
        say: "Worked case. A corner carries 350 kilograms on a 20,000 newton per meter spring. Compute k over m, take the root, then divide by two pi.",
        board: {
          title: 'Worked case: ride frequency',
          lines: [
            'k ÷ m = 20,000 ÷ 350 = 57.1',
            'sqrt(57.1) = 7.56',
            'f = 7.56 ÷ 6.283 = 1.20 Hz',
            'A healthy road-car value',
          ],
        },
      },
      { say: "Check the size. Road cars sit between 1 and 1.5 hertz, about a bounce a second. Under 0.5 or over 3 means a unit slipped, often mm for m." },
      {
        solve: {
          title: 'On your own: ride frequency',
          prompt: 'One corner of a car carries 300 kg on a spring of 18,000 N/m. What is its ride frequency in hertz?',
          answer: 1.23,
          unit: 'Hz',
          tolerance: 0.02,
          hints: [
            'k ÷ m = 18,000 ÷ 300 = 60.',
            'sqrt(60) = 7.746. Divide by 6.283.',
          ],
          solution: 'f = (1 ÷ 2π) × sqrt(18,000 ÷ 300) = 7.746 ÷ 6.283 = 1.23 Hz.',
          after: 'A normal family-car ride.',
        },
      },
      { say: "Unit habit: spring rate in newtons per millimeter times 1,000 is newtons per meter. Missing the 1,000 shifts the answer by a factor of thirty." },
      { say: "Now load. Passengers and luggage add mass to the corners, mostly the rear. More mass on the same spring lowers the frequency: a slower, softer ride." },
      {
        check: {
          ask: 'A corner’s frequency is 1.23 Hz at 300 kg. Loaded to 400 kg on the same spring, about what is it?',
          replies: ['1.07 Hz', '1.23 Hz', '1.64 Hz', '0.92 Hz'],
          right: 0,
          why: 'f varies as 1 ÷ sqrt(m): 1.23 × sqrt(300 ÷ 400) = 1.23 × 0.866 = 1.07 Hz. 1.64 would be the mistake of going the wrong way.',
        },
      },
      {
        say: "Here is the loaded corner in one place. Keep this rule of thumb: heavier load, lower frequency, softer ride.",
        board: {
          title: 'Loaded corner',
          lines: [
            'f goes with 1 ÷ sqrt(m)',
            '300 kg to 400 kg: multiply f by sqrt(300 ÷ 400)',
            '1.23 × 0.866 = 1.07 Hz',
            'Heavier load: lower frequency, softer ride',
          ],
        },
      },
      { say: "Second trap: the spring is not always at the wheel. On many cars it sits inboard on a lever, so the wheel moves further than the spring does." },
      {
        say: "The ratio of spring movement to wheel movement is the motion ratio. The wheel feels the spring’s rate times the motion ratio squared.",
        board: {
          title: 'Wheel rate',
          lines: [
            'Motion ratio MR = spring travel ÷ wheel travel',
            'Wheel rate = k × MR²',
            'k = 30,000 N/m, MR = 0.8',
            'Wheel rate = 30,000 × 0.64 = 19,200 N/m',
          ],
        },
      },
      {
        check: {
          ask: 'A coil spring of 25,000 N/m has a motion ratio of 0.8. What rate does the wheel feel?',
          replies: ['20,000 N/m', '16,000 N/m', '25,000 N/m', '39,000 N/m'],
          right: 1,
          why: 'Wheel rate = 25,000 × 0.8² = 25,000 × 0.64 = 16,000 N/m. Using 0.8 once gives 20,000, the common slip: the ratio counts twice, once for force and once for travel.',
        },
      },
      {
        lab: {
          title: 'Bouncing with and without the damper',
          at: 0,
          intro: "Back at the demonstration table. The spring-and-mass rig has a damper that can be locked out. We compare how the mass settles after a push.",
          steps: [
            { do: 'Push the mass down with no damper and let go', see: 'It bobs a dozen times before it quiets. The spring alone gives the energy back.' },
            { do: 'Put the damper in with light oil and push again', see: 'The mass makes two or three smaller bobs and stops. Good road-car damping.' },
            {
              do: 'Switch to the thick oil and push again',
              ask: 'What do you expect to feel at the mass?',
              replies: ['It slowly creeps back with no bob; a bump would feel harsh', 'It bounces more than before', 'No difference'],
              right: 0,
              why: 'Too much damping stops the wheel from following a bump, so the bump goes into the body. Past a ratio of 1, the mass does not oscillate at all.',
            },
            { do: 'Read the damper’s label: c = 1,800 N·s/m on this spring', see: 'The spring is 20,000 N/m under 350 kg, so the damper’s critical value is 2 × sqrt(20,000 × 350) = 5,291. The ratio is 1,800 ÷ 5,291 = 0.34.' },
          ],
          record: 'In your own words: what does a damping ratio of 0.3 feel like, and what does 1.5 feel like?',
          after: 'Road cars sit around 0.2 to 0.4. Race cars often run stiffer.',
        },
      },
      {
        solve: {
          title: 'Damping ratio',
          prompt: 'A corner has k = 22,000 N/m and a sprung mass of 400 kg. Its damper has c = 2,400 N·s/m. What is the damping ratio? Use ζ = c ÷ (2 sqrt(k m)).',
          answer: 0.4,
          unit: 'ratio',
          tolerance: 0.02,
          hints: [
            'k × m = 22,000 × 400 = 8,800,000. Take the square root.',
            'sqrt(8,800,000) = 2,966. Twice that is 5,933. Divide c by it.',
          ],
          solution: 'sqrt(22,000 × 400) = 2,966. Critical damping = 2 × 2,966 = 5,933 N·s/m. ζ = 2,400 ÷ 5,933 = 0.40.',
          after: 'A ratio of 0.4 is at the firm end of a normal road car.',
        },
      },
      { say: "Real dampers are tuned in two ranges: slow shaft speeds control the body’s motion, and fast speeds control the wheel as it hits a sharp bump." },
      { say: "Below 0.2 a car keeps bouncing. Around 0.3 is comfortable. Sports cars run firmer. Near 1 there is no bounce at all, but the ride is hard." },
      { say: "A common design habit: tuners often set the rear ride frequency a little above the front’s, so the rear settles in step with the front after a bump." },
      {
        explain: {
          ask: 'Explain in your own words why adding passengers makes a car ride softer, and what could go wrong with a very soft ride.',
          look: ['mass', 'frequency', 'lower', 'spring', 'bottom'],
          model: 'More mass on the same spring lowers the ride frequency, so the car feels softer. If the spring is too soft, the suspension can run out of travel and bottom out on big bumps.',
        },
      },
      { pause: 'Any questions so far? The motion-ratio squared is the part most people have not met before.' },
      { say: "That is practice. Next, unit three: how people paid to do this work do it. We start in a tire shop." },
    ],
    recap: [
      'Ride frequency is f = (1 ÷ 2π) sqrt(k ÷ m), with k in N/m and m the mass on one corner.',
      'More load on the same spring lowers the frequency: scale by sqrt(old mass ÷ new mass).',
      'The wheel feels the spring’s rate times the motion ratio squared.',
      'A damping ratio of 0.2 to 0.4 is a normal road car; near 1 or above is firm and may feel harsh.',
    ],
    words: [
      { term: 'motion ratio', means: 'how far the spring moves compared with how far the wheel moves' },
      { term: 'wheel rate', means: 'the spring stiffness as the wheel feels it, after the motion ratio' },
      { term: 'critical damping', means: 'the damping at which a bounce dies without a single overshoot' },
      { term: 'bottoming out', means: 'the suspension running out of travel and hitting its stop' },
    ],
    homework: {
      deed: 'Film a bounce test and measure a car’s ride frequency',
      how: '1. On level ground, with the car parked and the brake on, set a phone to film the side of one front corner. 2. Push down hard on the corner, release it, and film about ten seconds. 3. Play it back with a stopwatch and count the full up-and-down cycles until it settles, and the time they took. 4. Frequency = cycles ÷ seconds. 5. If you can, repeat with a friend sitting in the rear seat and compare the rear corner. Save the clip and your numbers. Stay clear of traffic and never put any part of your body under the car.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'auto301-9',
    title: 'On the job: the tire shop',
    minutes: 13,
    goals: [
      'Read a tire sidewall and the car’s placard like a tire technician',
      'Check that a replacement matches in size, load and speed',
      'Explain the result to a customer, safety first',
    ],
    steps: [
      {
        say: "Welcome to unit three: how people paid to do this work do it. Our first case is a tire shop, where vehicle dynamics meets a customer at the counter.",
        board: {
          title: 'On the job: the tire shop',
          lines: [
            'The case: a customer needs tires for a compact car',
            'The documents: the door placard and the sidewall',
            'The checks: size, load index, speed rating, age, tread',
            'The result: a clear quote, safety reason first',
          ],
        },
      },
      { say: "You are the new advisor. A customer says: my tires look old, what do I need? You start with the car, not the tire." },
      { say: "The placard is on the driver’s door jamb. It lists the size the maker chose and the cold pressure to use. It is the car’s own answer." },
      {
        say: "Now the sidewall. Every tire has the same code, and every number in it is something you can calculate with.",
        board: {
          title: 'Reading P225/45R17 91H',
          lines: [
            '225: width in millimeters',
            '45: sidewall height, as a percent of the width',
            'R: radial.  17: rim diameter in inches',
            '91: load index.  H: speed rating',
          ],
        },
      },
      { say: "Sidewall height is 45 percent of 225, about 101 millimeters. Overall diameter is the rim plus two sidewalls, and it must stay close to the original." },
      {
        say: "Here is the diameter for the customer’s size, and for a plausible substitute. Notice how small the difference looks, and what it does.",
        board: {
          title: 'Overall diameter',
          lines: [
            '225/45R17:  17 × 25.4 + 2 × 101.25 = 634 mm',
            '215/50R17:  17 × 25.4 + 2 × 107.5 = 647 mm',
            'Difference: 2% larger',
            'Speedometer then reads about 2% low',
            'Keep within about 3%, or check the maker',
          ],
        },
      },
      {
        check: {
          ask: 'A shop fits tires 4 percent larger in diameter. At a true 100 km/h, about what does the speedometer show?',
          replies: ['104 km/h', '96 km/h', '100 km/h', '92 km/h'],
          right: 1,
          why: 'A bigger tire covers more road per turn, but the speedometer counts turns. So it reads low: 100 ÷ 1.04 = about 96. Reading high is the usual reversal.',
        },
      },
      {
        say: "Load index and speed rating are safety numbers. A tire must carry at least the weight on its corner and survive the car’s top speed.",
        board: {
          title: 'Load index and speed rating',
          lines: [
            'Load index 82 = 475 kg,  84 = 500,  91 = 615,  94 = 670',
            'Speed rating: T 190,  H 210,  V 240,  W 270 km/h',
            'Never fit a lower load index or speed rating than the maker’s',
            'Sidewall max pressure is the tire’s limit, not the setting',
          ],
        },
      },
      { say: "Age matters too. Find the letters DOT, and the last four digits give the week and year. A code ending 2723 means the 27th week of 2023." },
      { say: "Rubber hardens with age even unused. Many carmakers advise replacing tires at six to ten years whatever the tread. Check your manual for the rule." },
      { say: "Tread: the legal minimum in most U.S. states is 2/32 inch, 1.6 millimeters. Wet grip falls well before that, so many shops advise replacing at 4/32." },
      {
        lab: {
          title: 'The tire shop bench',
          at: 0,
          intro: "Come over to the bench. Here is a customer’s old tire, with its sidewall facing up. We will read it the way the shop does.",
          steps: [
            { do: 'Read the size line on the sidewall', see: 'It says P215/55R17 94V. Width 215 mm, sidewall 55 percent of that, rim 17 inches.' },
            {
              do: 'Work out the sidewall height',
              ask: 'The sidewall is 55 percent of 215 mm. About how tall is it?',
              replies: ['118 mm', '55 mm', '215 mm'],
              right: 0,
              why: '0.55 × 215 = 118 mm. 55 mm treats the 55 as millimeters, a common slip: it is a percent of the width.',
            },
            { do: 'Find the DOT code and read the last four digits', see: 'They read 2723: the 27th week of 2023. Check today’s date to find the age.' },
            {
              do: 'Match the load index to the car',
              ask: 'The index is 94, which is 670 kg. The car’s heaviest corner carries 480 kg. Is the tire strong enough?',
              replies: ['No, 94 is too low', 'Yes, 670 kg is above 480 kg', 'It cannot be told'],
              right: 1,
              why: 'The tire’s capacity must be at least the load on its corner, and 670 kg is well above 480 kg. A match with the maker’s index is still the rule.',
            },
          ],
          record: 'In your own words: the five things a tire shop checks before it quotes a replacement.',
          after: 'Size, load index, speed rating, age and tread. Those five protect the customer.',
        },
      },
      { say: "Two shop rules from tire makers. Never mix sizes on one axle. And put the new pair on the rear, even if the old tires were at the front." },
      { say: "Why the rear? If the rear tires lose grip first, the car oversteers, and that is harder for most drivers to catch than a car that pushes wide." },
      {
        check: {
          ask: 'A car’s heaviest corner carries 480 kg. Which load index is the lowest you could accept?',
          replies: ['82 (475 kg)', '84 (500 kg)', '79 (437 kg)', 'Any; load index is only for trucks'],
          right: 1,
          why: 'The tire must carry at least 480 kg. 84 gives 500 kg; 82 is 5 kg short and 79 is far short. Load index applies to every road tire.',
        },
      },
      {
        explain: {
          ask: 'Explain to a customer, in plain words, what 225/45R17 91H tells you and why a replacement must match.',
          look: ['width', 'rim', 'load', 'speed', 'match'],
          model: 'It is a tire 225 mm wide with a sidewall 45% of that, for a 17 inch rim. 91 is how much it can carry and H how fast it can safely go. A replacement must match so the car handles and the speedometer stay right.',
        },
      },
      { pause: 'Any questions so far? Ask about anything in the code: it is the most useful thing to be able to read on a real car.' },
      {
        solve: {
          title: 'Overall diameter',
          prompt: 'A tire is 205/55R16. Find its overall diameter in millimeters: the rim (16 × 25.4) plus two sidewalls, each 55% of 205.',
          answer: 632,
          unit: 'mm',
          tolerance: 1.5,
          hints: [
            'Rim = 16 × 25.4 = 406.4 mm. Sidewall = 0.55 × 205 = 112.75 mm.',
            'Add the rim and two sidewalls: 406.4 + 225.5.',
          ],
          solution: 'Rim = 406.4 mm. Sidewall = 0.55 × 205 = 112.75 mm. Diameter = 406.4 + 2 × 112.75 = 631.9 mm.',
          after: 'About 632 millimeters. If you replace it with a 215/50R17 you can now see why a shop checks.',
        },
      },
      { say: "Finally, the result. Tell the customer the safety reason first: old, worn or cracked tires. Then the size, the price and when to come back." },
    ],
    recap: [
      'A sidewall code gives width, sidewall height as a percent of width, rim size, load index and speed rating.',
      'Overall diameter is the rim plus two sidewalls; keep it within about 3 percent, or the speedometer and handling drift.',
      'Never go below the maker’s load index or speed rating; check the DOT date and the tread depth.',
      'Do not mix sizes on one axle, put the new pair on the rear, and give the customer the safety reason first.',
    ],
    words: [
      { term: 'placard', means: 'the label in the door jamb with the car’s tire size and pressure' },
      { term: 'aspect ratio', means: 'sidewall height as a percent of the tire’s width' },
      { term: 'load index', means: 'a number code for the heaviest load one tire may carry' },
      { term: 'speed rating', means: 'a letter code for the top speed a tire is built for' },
      { term: 'DOT code', means: 'the stamped code whose last four digits are the week and year made' },
    ],
    homework: {
      deed: 'Audit the tires on a real car and write a short shop report',
      how: '1. Choose a car you may inspect (your family’s). 2. Photograph the placard in the door jamb and the sidewall of one tire. 3. Write down the size, load index, speed rating and DOT date. 4. Check the cold pressure with a gauge against the placard, and the tread depth with a tread gauge or the penny test (Lincoln’s head upside down: if you can see all of his head, the tread is under 2/32). 5. Compute the overall diameter. 6. Write three sentences like a shop advisor: what is fine, what needs attention, and why. Never drive on a damaged or very worn tire.',
      link: 'https://www.nhtsa.gov/vehicle-safety/tires',
    },
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'auto301-10',
    title: 'On the job: reading skid marks',
    minutes: 13,
    goals: [
      'Estimate a speed from a skid, with the right adjustments',
      'Report the result as a range with its limits',
      'Say what the evidence can and cannot show',
    ],
    steps: [
      {
        say: "Our second case is crash reconstruction, the work of engineers and traffic investigators. They use your formulas, and care about what they can prove.",
        board: {
          title: 'On the job: reading skid marks',
          lines: [
            'The case: a car left a 30 m skid before a collision',
            'The tools: tape, a friction test, a spreadsheet',
            'The formula: v = sqrt( 2 μ g d )',
            'The result: a range, with the words “at least”',
          ],
        },
      },
      { say: "Picture the report on your desk. A tape measure gave 30 meters of dark tire marks on dry asphalt. Someone wants to know how fast the car was going." },
      { say: "Here is why the formula works. Friction took the car’s kinetic energy and turned it into heat, over the length of the skid. Mass cancels." },
      {
        say: "Set the work done by friction equal to the energy lost: mu m g times d equals a half m v squared. Solve for the speed.",
        board: {
          title: 'Speed from a skid',
          lines: [
            'μ m g d = ½ m v²   so   v = sqrt( 2 μ g d )',
            'd = 30 m,  μ = 0.75',
            'v = sqrt(2 × 0.75 × 9.81 × 30) = 21.0 m/s',
            '21.0 × 3.6 = 75.6 km/h',
          ],
        },
      },
      { say: "In U.S. feet and miles per hour the same formula is S equals the square root of 30 times d times f. Police manuals often print it that way." },
      { say: "Where does mu come from? Investigators run a skid test on the same road, with a test car or a drag sled, or they use a table range for the surface." },
      {
        say: "A professional never gives one speed. They give a range from the low and high friction values, and say what the number means.",
        board: {
          title: 'Give a range',
          lines: [
            'Dry asphalt: μ from 0.65 to 0.85,  d = 30 m',
            'Low: sqrt(2 × 0.65 × 9.81 × 30) = 19.6 m/s = 70.4 km/h',
            'High: sqrt(2 × 0.85 × 9.81 × 30) = 22.4 m/s = 80.5 km/h',
            'Report: at least about 70 to 80 km/h at the start of the skid',
          ],
        },
      },
      {
        check: {
          ask: 'A skid is 40 m on a downhill grade of 5 percent, and the surface mu is 0.7. What friction value should the calculation use?',
          replies: ['0.75', '0.65', '0.70', '3.5'],
          right: 1,
          why: 'Going downhill, gravity helps the car along, so the effective friction is mu minus the grade: 0.7 − 0.05 = 0.65. Uphill, you would add it.',
        },
      },
      { say: "Notice the words “at least”. The car slowed before the marks began, and more energy went into the crash itself. So the skid gives a minimum." },
      { say: "Cars with antilock brakes do not lock the wheels, so they leave faint marks or none. Investigators then use other evidence, like an event recorder." },
      {
        solve: {
          title: 'Speed from a longer skid',
          prompt: 'A skid is 45 m long on a road with mu = 0.7. What was the speed at the start of the skid, in meters per second? Use g = 9.81.',
          answer: 24.9,
          unit: 'm/s',
          tolerance: 0.2,
          hints: [
            'Multiply 2 × 0.7 × 9.81 × 45 first.',
            'That is 618. Now take the square root.',
          ],
          solution: 'v = sqrt(2 × 0.7 × 9.81 × 45) = sqrt(618.0) = 24.9 m/s, about 90 km/h.',
          after: 'About 90 kilometers an hour at the start of the skid, at the very least.',
        },
      },
      {
        say: "Now the standards of the trade. A report holds the measurements and who took them, the formula, the friction range, the result and its limits.",
        board: {
          title: 'What a report holds',
          lines: [
            'The measurements, who made them, when',
            'The formula and the friction range used',
            'The result as a range, with “at least”',
            'The limits: grade, ABS, speed lost before the marks',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a professional report?',
          replies: [
            'The driver was doing exactly 82 km/h.',
            'The driver was speeding.',
            'From a 30 m skid, mu 0.65 to 0.85: at least about 70 to 80 km/h at the start.',
            'A skid length can tell us nothing.',
          ],
          right: 2,
          why: 'A report states what the evidence supports, with its inputs and limits. A single exact speed overclaims, “speeding” is a judgment for others, and saying nothing ignores real evidence.',
        },
      },
      { say: "Ethics: write what the evidence supports and no more. Blame belongs to investigators, courts and insurers. You report numbers, methods and limits." },
      {
        solve: {
          title: 'A wet road',
          prompt: 'A skid is 40 m long on a wet road with mu = 0.5. What was the speed at the start of the skid, in km/h? Use g = 9.81.',
          answer: 71.3,
          unit: 'km/h',
          tolerance: 0.6,
          hints: [
            'v = sqrt(2 × 0.5 × 9.81 × 40) = sqrt(392.4).',
            'That is 19.81 m/s. Multiply by 3.6 to get km/h.',
          ],
          solution: 'v = sqrt(2 × 0.5 × 9.81 × 40) = 19.81 m/s. 19.81 × 3.6 = 71.3 km/h.',
          after: 'About 71 km an hour, at least, on a wet road. Water makes the same skid mean a slower car.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three reasons a skid-based speed is only a minimum or a range, not an exact figure.',
          example: 'The car slowed before the marks, more energy went into the crash, and mu is only known within a range for the road.',
        },
      },
      { pause: 'Any questions so far? Ask if the energy argument is not clear. It is the heart of the method.' },
      { say: "Your handoff is one page: measurements, formula, friction range, result and limits, so someone who was not there can repeat it. Next, a loaded van." },
    ],
    recap: [
      'A skid turns kinetic energy into heat, so the speed at its start is v = sqrt(2 μ g d); mass cancels.',
      'Adjust friction for the road’s grade: subtract the grade going downhill, add it going uphill.',
      'Report a range from a low and a high friction value, and say “at least”: speed was lost before and after the marks.',
      'An engineer states methods, numbers and limits, and leaves blame to others.',
    ],
    words: [
      { term: 'skid marks', means: 'dark tire streaks left by wheels that lock and slide' },
      { term: 'grade', means: 'how steep a road is, as a fraction rise over run' },
      { term: 'event data recorder', means: 'a box in the car that stores speed and braking just before a crash' },
      { term: 'reconstruction', means: 'working out how a crash happened from the evidence left behind' },
    ],
    homework: {
      deed: 'Build a speed-from-skid calculator in a spreadsheet',
      how: '1. Open Excel or Google Sheets. 2. Make input cells for skid length (m), grade (percent) and two friction values (low and high). 3. Make cells that compute v = sqrt(2 × (μ ± grade) × 9.81 × d) in m/s and km/h for each friction value. 4. Test it on three made-up skids (for example 20 m, 30 m and 45 m on dry asphalt) and check one answer by hand against the calculator. 5. Add one sentence at the bottom saying which input changes the answer most. This is paperwork only: never test it by skidding a car.',
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'auto301-11',
    title: 'On the job: loading a delivery van',
    minutes: 14,
    goals: [
      'Work out a van’s payload from its GVWR and curb weight',
      'Find how a load changes the center of gravity and the rollover factor',
      'Write a short, clear loading answer for a fleet manager',
    ],
    steps: [
      {
        say: "Case three: a fleet manager at a flooring company wants to carry 1,000 kilograms of boxed tile in a delivery van. Your job is to say what is safe.",
        board: {
          title: 'On the job: the loaded van',
          lines: [
            'The case: can this van carry 1,000 kg of tile?',
            'The documents: the door placard and the owner’s manual',
            'The checks: payload, rollover, brakes, ride',
            'The result: a short reply with limits',
          ],
        },
      },
      { say: "Start with the paperwork. The door-jamb placard lists the GVWR, the gross vehicle weight rating: the most the loaded vehicle may weigh." },
      { say: "Payload is the GVWR minus the curb weight, the empty van with its fuel. Everything you add, driver included, counts against it." },
      {
        say: "Here is the arithmetic for our van. Notice that the driver counts, which is easy to forget.",
        board: {
          title: 'Payload',
          lines: [
            'GVWR 3,500 kg.  Curb weight 2,100 kg',
            'Payload = 3,500 − 2,100 = 1,400 kg',
            'Driver, passengers and cargo all count',
            'Driver 80 kg + tile 1,000 kg = 1,080 kg: inside',
          ],
        },
      },
      {
        check: {
          ask: 'A van has a GVWR of 3,500 kg and a curb weight of 2,100 kg. It carries a 90 kg driver and 1,350 kg of cargo. Where does it stand?',
          replies: ['Under the payload by 40 kg', 'Exactly at the limit', 'Over the payload by 40 kg', 'Over the payload by 1,440 kg'],
          right: 2,
          why: 'Payload is 1,400 kg. The load is 90 + 1,350 = 1,440 kg, so it is 40 kg over. Forgetting the driver would make it look 50 kg under.',
        },
      },
      { say: "Second check: rollover. Loading high lifts the center of gravity. The industry number is the static stability factor: track over twice the CG height." },
      {
        say: "A taller or narrower vehicle has a smaller factor. The factor is the sideways acceleration, in g, at which the vehicle would start to tip.",
        board: {
          title: 'Static stability factor',
          lines: [
            'SSF = t ÷ (2 h)',
            'Tips when sideways acceleration passes SSF × g',
            'Empty: t = 1.75 m, h = 0.75 m: SSF = 1.17',
            'Loaded high, h = 0.85 m: SSF = 1.03',
            'Tires slip near 0.8 g, but a curb or soft shoulder can trip it',
          ],
        },
      },
      { say: "To find the CG height of the loaded van, take a weighted average: each mass times its height, added up, divided by the total mass." },
      {
        solve: {
          title: 'CG height of a loaded van',
          prompt: 'A 1,800 kg van has its center of gravity 0.70 m high. It carries 600 kg of cargo whose center is 1.20 m high. What is the CG height of the loaded van, in meters?',
          answer: 0.825,
          unit: 'm',
          tolerance: 0.005,
          hints: [
            'Multiply each mass by its height: 1,800 × 0.70 and 600 × 1.20.',
            '1,260 + 720 = 1,980. Divide by the total mass, 2,400 kg.',
          ],
          solution: 'h = (1,800 × 0.70 + 600 × 1.20) ÷ (1,800 + 600) = (1,260 + 720) ÷ 2,400 = 0.825 m.',
          after: 'The cargo raised the center by 12.5 centimeters. That is what loading high does.',
        },
      },
      {
        solve: {
          title: 'The rollover factor',
          prompt: 'The loaded van has a track width of 1.70 m and a center of gravity 0.825 m high. What is its static stability factor? Use SSF = t ÷ (2 h).',
          answer: 1.03,
          unit: 'ratio',
          tolerance: 0.01,
          hints: [
            'Twice the height is 1.65 m.',
            'Divide 1.70 by 1.65.',
          ],
          solution: 'SSF = 1.70 ÷ (2 × 0.825) = 1.70 ÷ 1.65 = 1.03.',
          after: 'Still above the 0.8 g where the tires let go, but close enough that a curb or a ditch matters.',
        },
      },
      { say: "Third check: brakes. On paper, stopping distance does not depend on mass. But the brakes must turn kinetic energy into heat, and that grows with load." },
      {
        say: "Look at the heat the brakes must absorb in one stop from 20 meters per second, empty and loaded.",
        board: {
          title: 'Brake energy at 20 m/s',
          lines: [
            'KE = ½ m v²',
            'Empty, 2,100 kg: ½ × 2,100 × 400 = 420 kJ',
            'Loaded, 3,180 kg: ½ × 3,180 × 400 = 636 kJ',
            'About 51% more heat: brakes fade sooner on long hills',
          ],
        },
      },
      {
        lab: {
          title: 'The tilt table',
          at: 0,
          intro: "Come to the demonstration table. A model van sits on a tilt table. We raise one side slowly and watch for the angle where it starts to tip.",
          steps: [
            { do: 'Tilt the empty model: track 0.30 m, CG 0.15 m', see: 'It tips at about 45 degrees. The tangent of that angle is 1.0, which is 0.30 ÷ (2 × 0.15): the SSF.' },
            {
              do: 'Tape a block of cargo on its roof, so the CG rises to 0.20 m',
              ask: 'Predict the tip angle, using tan(angle) = t ÷ (2 h).',
              replies: ['About 37 degrees', 'About 53 degrees', 'About 45 degrees'],
              right: 0,
              why: 'tan(angle) = 0.30 ÷ 0.40 = 0.75, so the angle is about 37 degrees. Loading high lowers the angle at which it tips.',
            },
            { do: 'Move the same block to the floor of the model', see: 'It tips later. On the floor the CG is only about 0.16 m high, so tan(angle) = 0.30 ÷ 0.32 = 0.94: about 43 degrees. Where the load sits matters, not just how much of it there is.' },
            {
              do: 'Block back on the roof, and widen the wheels to 0.36 m',
              ask: 'Predict the tip angle now.',
              replies: ['About 37 degrees', 'About 56 degrees', 'About 42 degrees'],
              right: 2,
              why: 'tan(angle) = 0.36 ÷ 0.40 = 0.90, so about 42 degrees. A wider track recovers part of what the high load cost.',
            },
          ],
          record: 'In your own words: why does loading cargo on the roof make a van less stable than loading the same weight on the floor?',
          after: 'Height and width, not just weight. That is why heavy things go low.',
        },
      },
      { say: "Fourth, the ride. Extra mass sits mostly over the rear axle, so the rear frequency drops and springs may near their stops. Watch for bottoming out." },
      {
        check: {
          ask: 'What is the safest way to load a van with heavy boxes?',
          replies: ['On the roof rack', 'Low, close to the axles and strapped down', 'Light boxes low, heavy ones on top', 'Loose, so they can settle'],
          right: 1,
          why: 'Low keeps the center of gravity down, near the axles keeps load balanced, and straps stop a shift in a turn or a stop. Roof loads and loose cargo both make things worse.',
        },
      },
      { say: "Cargo restraint matters too. Loose cargo shifts in a turn and flies in a crash. Tie-downs and load bars are part of the job, not extras." },
      {
        explain: {
          ask: 'Explain to a fleet manager why where cargo sits matters as much as how much it weighs.',
          look: ['height', 'center of gravity', 'stability', 'low', 'rollover'],
          model: 'Cargo high up raises the center of gravity, which lowers the tip-over angle. Cargo low keeps it down. So weight on the floor is much safer than the same weight on the roof.',
        },
      },
      { pause: 'Any questions so far? The stability factor is the one with the most new ideas.' },
      { say: "Your reply: yes within 1,400 kilograms, load low and strapped, check each axle’s rating and tire pressures, and watch the brakes." },
    ],
    recap: [
      'Payload is GVWR minus curb weight, and the driver and every passenger count against it.',
      'Cargo raises the center of gravity; use a weighted average to find the new height.',
      'The static stability factor is t ÷ (2 h): a higher load or a narrower track lowers it.',
      'A load adds heat to the brakes and shortens the suspension’s travel; load low, close to the axles and strapped down.',
    ],
    words: [
      { term: 'GVWR', means: 'gross vehicle weight rating: the most a loaded vehicle may weigh' },
      { term: 'curb weight', means: 'the weight of the vehicle empty, with fuel and fluids' },
      { term: 'payload', means: 'the weight of people and cargo a vehicle may carry' },
      { term: 'static stability factor', means: 'track width over twice the CG height, a measure of rollover resistance' },
    ],
    homework: {
      deed: 'Write a one-page load plan for a real trip',
      how: '1. Choose a trip (a move, camping, a delivery). 2. Find the vehicle’s GVWR and curb weight on its door placard or in the manual, and compute its payload. 3. Weigh your items with a bathroom scale (hold and subtract your own weight if needed) and list them with weights. 4. Add up passengers and cargo and compare with the payload. 5. Write where each heavy item will sit (low, near the axles) and how it will be strapped. Never overload a real vehicle: if the total is over, remove things.',
    },
  },
  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'auto301-12',
    title: 'On the job: a test report and recommendation',
    minutes: 13,
    goals: [
      'Turn raw test data into cornering and braking figures in g',
      'Record test conditions so a result can be trusted and repeated',
      'Write a short recommendation that states its limits',
    ],
    steps: [
      {
        say: "Case four is a test engineer’s work: turn measurements into numbers people can compare, then write a short recommendation they can act on.",
        board: {
          title: 'On the job: a test report',
          lines: [
            'The case: two compact cars, one skidpad, one brake test',
            'The tools: cones, a GPS logger or stopwatch, a spreadsheet',
            'The math: a = v² ÷ r and a = v² ÷ (2 d)',
            'The result: a table and a recommendation email',
          ],
        },
      },
      { say: "Your manager hands you results for two cars, A and B. Each circled a 50 meter radius skidpad at its best steady speed, then braked from 97 km/h." },
      {
        say: "Here is the raw data. A skidpad is a flat, wide circle of paint on asphalt, used only for steady cornering.",
        board: {
          title: 'The raw data',
          lines: [
            'Skidpad, radius 50 m: A at 20.0 m/s,  B at 21.0 m/s',
            'Brake from 27.0 m/s: A stops in 38 m,  B in 40 m',
            'Dry asphalt, 20 °C, three runs each, the average shown',
          ],
        },
      },
      {
        say: "A test number means little without its conditions. Record them every time, so a stranger could repeat the test and get the same answer.",
        board: {
          title: 'What a test report holds',
          lines: [
            'Surface and temperature',
            'Tires, their pressure and wear',
            'Load and driver',
            'Number of runs, the average and the spread',
          ],
        },
      },
      { say: "Check the units before the math: speeds go in meters per second, distances in meters, and 97 kilometers an hour is 27 meters per second." },
      { say: "Lateral acceleration is v squared over r. Divide by 9.81 to give it in g, the unit everyone quotes." },
      {
        check: {
          ask: 'Car A circles a 50 m radius at 20.0 m/s. What is its lateral acceleration in g?',
          replies: ['0.41 g', '0.82 g', '8.0 g', '0.082 g'],
          right: 1,
          why: 'a = 20² ÷ 50 = 8.0 m/s², and 8.0 ÷ 9.81 = 0.82 g. Stopping at 8.0 forgets to convert to g.',
        },
      },
      {
        solve: {
          title: 'Car B’s cornering',
          prompt: 'Car B circles the 50 m radius at 21.0 m/s. What is its lateral acceleration, in g? Use a = v² ÷ r and g = 9.81.',
          answer: 0.9,
          unit: 'g',
          tolerance: 0.01,
          hints: [
            'v² = 21.0 × 21.0 = 441. Divide by 50.',
            '441 ÷ 50 = 8.82 m/s². Divide by 9.81.',
          ],
          solution: 'a = 21² ÷ 50 = 8.82 m/s². 8.82 ÷ 9.81 = 0.90 g.',
          after: 'Car B holds 0.90 g to Car A’s 0.82 g.',
        },
      },
      { say: "Braking works the same way: deceleration is v squared over twice the distance. From 27 m/s in 38 m, car A slows at 9.6 m/s², about 0.98 g." },
      {
        solve: {
          title: 'Car B’s braking',
          prompt: 'Car B stops from 27.0 m/s in 40 m. What is its deceleration, in g? Use a = v² ÷ (2 d) and g = 9.81.',
          answer: 0.93,
          unit: 'g',
          tolerance: 0.01,
          hints: [
            'v² = 27.0 × 27.0 = 729. Twice the distance is 80.',
            '729 ÷ 80 = 9.11 m/s². Divide by 9.81.',
          ],
          solution: 'a = 729 ÷ (2 × 40) = 9.11 m/s². 9.11 ÷ 9.81 = 0.93 g.',
          after: 'Car B brakes at 0.93 g to Car A’s 0.98 g.',
        },
      },
      { say: "Sanity check: both are under 1 g, believable for road cars on road tires. A result of 3 g would mean a mistake in the numbers." },
      {
        say: "Put the results in a table, and say plainly what each difference is worth. A table is what a manager will read first.",
        board: {
          title: 'Results',
          lines: [
            'Car A: 0.82 g cornering, 0.98 g braking',
            'Car B: 0.90 g cornering, 0.93 g braking',
            'B corners better by 0.08 g, about 10%',
            'A brakes better by 0.05 g, about 5%',
            'Gaps this small need repeat runs',
          ],
        },
      },
      { say: "One run is an anecdote. Report three or more, the average and the spread. If the gap between cars is smaller than the spread, say they tie." },
      {
        check: {
          ask: 'Car B corners 0.08 g better, but run-to-run spread is 0.10 g. What is the honest statement?',
          replies: ['B definitely wins', 'The difference is inside the spread, so more runs are needed', 'A definitely wins', 'The test is useless'],
          right: 1,
          why: 'A gap smaller than the scatter cannot be told from chance. The honest line says so and asks for more runs. Declaring a winner overclaims.',
        },
      },
      { say: "A recommendation picks its criterion first. For a delivery fleet, braking and stability matter more than cornering. For a sporty model, the reverse." },
      {
        note: {
          prompt: 'In your own words: what a test report must contain so a stranger could repeat it.',
          example: 'Surface, temperature, tires, load, driver, how many runs, the average and spread, and the formulas used.',
        },
      },
      {
        code: {
          title: 'The recommendation email',
          kind: 'write',
          prompt: 'Write a short email to your manager recommending which car to use as the benchmark for a delivery fleet. Use the cornering and braking numbers, name Car A and Car B, and say what extra testing you would do.',
          starter: 'Hi, I think Car B is better. Thanks.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Names Car A', uses: 'Car A' },
            { name: 'Names Car B', uses: 'Car B' },
            { name: 'Uses at least one number', uses: '\\d' },
            { name: 'Says it recommends', uses: 'recommend', flags: 'i' },
            { name: 'Says what more testing to do', uses: 'repeat|more runs|extra|further|additional', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: I recommend Car A because braking matters most for a delivery fleet.',
            'Give two numbers: A brakes at 0.98 g and B at 0.93 g; B corners at 0.90 g and A at 0.82 g.',
            'End with the caveat: the gaps are small, so I would repeat the tests with more runs.',
          ],
          solution: 'Hi Maria, I recommend Car A as our benchmark for the delivery fleet. In our dry-asphalt tests it brakes at 0.98 g against 0.93 g for Car B, and for vans that stop with loads, braking matters most. Car B corners better, 0.90 g against 0.82 g, but the gaps are small. Before we commit I would repeat the tests with more runs on both cars, loaded, and report the spread. Thanks, Sam',
          review: 'The professor looks for the answer first, two or more numbers from the data, a reason tied to the fleet, and an honest line about the limits of the test.',
          after: 'Answer first, numbers second, caveat last. That is the shape of a report people act on.',
        },
      },
      { pause: 'Any questions so far? Ask about the formulas or about how to handle a close result.' },
      { say: "That is the on-the-job unit: a tire shop, a skid, a van and a test report. In unit four you make a real project of your own." },
    ],
    recap: [
      'Lateral acceleration is v² ÷ r and braking deceleration is v² ÷ (2 d); divide by 9.81 to give either in g.',
      'A test report records surface, temperature, tires, load, driver, runs, average and spread.',
      'A gap smaller than the run-to-run spread is a tie; say so and ask for more runs.',
      'A recommendation names its criterion, gives its numbers, and states what extra testing is needed.',
    ],
    words: [
      { term: 'skidpad', means: 'a flat paved circle used to measure steady cornering grip' },
      { term: 'lateral g', means: 'sideways acceleration in units of g, as in a turn' },
      { term: 'spread', means: 'how much repeated test results differ from run to run' },
      { term: 'benchmark', means: 'a reference product that others are measured against' },
    ],
    homework: {
      deed: 'Compare two real cars from published tests and send your recommendation',
      how: '1. Find two cars that a friend or family member is considering, and look up a published road test for each (a car magazine or consumer site) with its braking distance from 60 mph or 100 km/h and a skidpad lateral g if given. 2. Convert speeds to m/s and compute braking deceleration in g with a = v² ÷ (2 d); compare with the skidpad figure. 3. Write an email of 80 to 140 words saying which you would pick for their purpose, with two numbers and a caveat about how published tests vary. 4. Send it to that person (or to yourself) and keep the sent copy as your proof.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'auto301-13',
    title: 'Project: plan your vehicle data sheet',
    minutes: 12,
    goals: [
      'Choose a real vehicle and the five numbers your sheet will report',
      'Sort every input into look up, measure or assume',
      'Write a plan you can finish in four sittings',
    ],
    steps: [
      {
        say: "Unit four is your own project. Over four lessons you build a one-page vehicle data sheet for a real car, and keep it. Today we plan.",
        board: {
          title: 'Your project: the data sheet',
          lines: [
            'One real car, one page, five results',
            'Look up what you can, measure what you can',
            'Only formulas from this course',
            'Four sittings: plan, do, check, show',
          ],
        },
      },
      { say: "Pick a car you can see and touch: your family’s, a friend’s, or one you can look up fully online. It stays parked. You never test it at its limit." },
      {
        say: "The sheet reports five things. Each one uses a formula you have already used, so the project is about care, not new theory.",
        board: {
          title: 'The five results',
          lines: [
            '1 Tire loads and grip limits, dry and wet',
            '2 Braking: distance from 100 km/h and weight transfer',
            '3 Cornering: top speed on a 50 m curve, sideways transfer',
            '4 Rollover: the static stability factor',
            '5 Ride: frequency from a bounce test',
          ],
        },
      },
      { say: "Some inputs you look up: curb weight, wheelbase, tire size, placard pressure. Some you measure. Some you must assume, and you say so." },
      {
        say: "Sort every input into one of three boxes. An honest sheet shows which box each number came from.",
        board: {
          title: 'Look up, measure, assume',
          lines: [
            'Look up: curb weight, weight split, tires, pressure',
            'Measure: track width, wheelbase, tire pressure, bounce',
            'Assume: CG height (0.5 m car, 0.65 m SUV, 0.8 m van)',
            'Assume: μ = 0.8 dry, 0.5 wet',
            'Write every assumption on the sheet',
          ],
        },
      },
      {
        check: {
          ask: 'Which input would you most likely ASSUME rather than look up or measure?',
          replies: ['Wheelbase', 'Tire pressure', 'Height of the center of gravity', 'Track width'],
          right: 2,
          why: 'Wheelbase and track can be measured with a tape, and pressure with a gauge. Without special equipment, the CG height is estimated from the type of vehicle, so you assume it and say so.',
        },
      },
      { say: "Collect everything in metric. If the manual gives pounds, one pound is 0.4536 kilograms. Inches times 25.4 gives millimeters." },
      {
        solve: {
          title: 'Convert a spec',
          prompt: 'A car’s spec page gives a curb weight of 3,300 pounds. What is that in kilograms? (1 lb = 0.4536 kg.)',
          answer: 1497,
          unit: 'kg',
          tolerance: 2,
          hints: [
            'Multiply the pounds by 0.4536.',
            '3,300 × 0.4536 is about 1,497.',
          ],
          solution: '3,300 × 0.4536 = 1,496.9 kg, about 1,497 kg.',
          after: 'About 1,500 kilograms: the sample car in the next lesson.',
        },
      },
      { say: "How to measure safely. Park on level ground, engine off, brake on, away from traffic. Use a tape. Never get under the car and never jack it up." },
      {
        check: {
          ask: 'Which of these is NOT part of the project?',
          replies: ['Measuring track width with a tape on level ground', 'Driving at the limit to test braking distance', 'Looking up the curb weight', 'Counting bounce cycles on a parked car'],
          right: 1,
          why: 'The project is done parked, with a tape, a gauge, a phone and a spreadsheet. Testing a car at its limits is dangerous and not needed: the formulas stand in for it.',
        },
      },
      { say: "Use a spreadsheet, Google Sheets or Excel, with one tab for inputs and one for results. Then one changed input redoes every number." },
      {
        say: "Here is the layout you will build. Every input will carry its source, and every result will show its formula.",
        board: {
          title: 'Layout of the workbook',
          lines: [
            'Tab 1, Inputs: each with its source, or “assumed”',
            'Tab 2, Results: each with its formula',
            'Tab 3, Checks and notes',
            'Page 1 of the PDF: the data sheet itself',
          ],
        },
      },
      { say: "Name the sittings in advance: this one is the plan, the next is the numbers, then the checks, then the page. Each is homework you can really finish." },
      { say: "Keep it small. A finished one-page sheet beats a huge unfinished plan every time." },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 160 words: which vehicle, what you will look up, what you will measure, what you will assume, and what you will do in each of the four sittings.',
          starter: 'I will do a car.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Says what you will look up', uses: 'look up|find|look it up', flags: 'i' },
            { name: 'Says what you will measure', uses: 'measure', flags: 'i' },
            { name: 'Says what you will assume', uses: 'assum', flags: 'i' },
            { name: 'Mentions the four sittings', uses: 'plan|check|show', flags: 'i' },
          ],
          hints: [
            'Name the vehicle and why you chose it.',
            'List the three boxes: look up (curb weight), measure (track width), assume (CG height).',
            'End with one line a sitting: plan, do, check, show.',
          ],
          solution: 'I will study my family’s 2018 sedan, because I can reach it every day. I will look up its curb weight, wheelbase, weight split and tire size. I will measure its track width, its tire pressures and its bounce frequency with a phone. I will assume a center of gravity 0.5 m high and a friction of 0.8 dry and 0.5 wet, and write that on the sheet. Sitting one is this plan, two is the spreadsheet, three is checking against a published test, and four is the PDF and my résumé line.',
          review: 'The professor looks for a named vehicle, the three kinds of input kept distinct, safe measuring, and one clear job for each of the four sittings.',
          after: 'A plan with inputs sorted and four sittings is most of the work.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which car did you choose, and which input do you most doubt?',
          example: 'My family’s sedan. I most doubt the center of gravity height, since I can only assume it.',
        },
      },
      { pause: 'Any questions so far? Ask about the car you chose, or about any input you cannot find.' },
      { say: "Next time you run the numbers, with a sample car so you can check your method against mine." },
    ],
    recap: [
      'The project is a one-page data sheet for one real car, with five results from formulas you know.',
      'Sort every input into look up, measure or assume, and say which on the sheet.',
      'Measure only on a parked car, on level ground; never test at the limit or get under it.',
      'Build one workbook with inputs, results and checks, and a plan of four short sittings.',
    ],
    words: [
      { term: 'data sheet', means: 'a one-page summary of a product’s key numbers and where they came from' },
      { term: 'assumption', means: 'a value you cannot measure and choose, then state openly' },
      { term: 'workbook', means: 'a spreadsheet file with several tabs' },
    ],
    homework: {
      deed: 'Write the project plan and gather the car’s inputs',
      how: '1. Choose your car and write your plan (the exercise’s paragraph) in a note or document. 2. Make a table of inputs in a spreadsheet: curb weight, weight split, wheelbase, track width, tire size, placard pressure. Next to each write its source: manual, maker’s site, measured, or assumed. 3. With the car parked on level ground, measure wheelbase and track width with a tape and check the pressure of one tire. Photograph the tape on the car. Stay out of traffic and never get under the car.',
    },
  },
  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'auto301-14',
    title: 'Project: run the numbers',
    minutes: 14,
    goals: [
      'Build the results tab with formulas that point at the inputs',
      'Check your method against a sample car',
      'Turn a bounce test into a ride frequency',
    ],
    steps: [
      {
        say: "Today you fill the sheet. The rule is simple: inputs in their own cells, and formulas that point at them. Never type a number twice.",
        board: {
          title: 'Doing it: the formulas',
          lines: [
            'Weight = mass × 9.81',
            'Axle load = weight × share',
            'Stopping distance = v² ÷ (2 μ g)',
            'ΔW = m a h ÷ L (braking)  or  ÷ t (sideways)',
          ],
        },
      },
      { say: "I will use a sample car so you can check your method: 1,500 kg, 60 percent of the weight on the front, wheelbase 2.7, track 1.55, CG 0.52 meters." },
      {
        say: "First the loads. Each result is one line of the formula above, with the number from the line before.",
        board: {
          title: 'Sample car: tire loads',
          lines: [
            'Weight = 1,500 × 9.81 = 14,715 N',
            'Front axle 60% = 8,829 N.  Rear = 5,886 N',
            'One front tire = 4,415 N',
            'Grip limit, μ 0.9: front tire 3,973 N',
          ],
        },
      },
      {
        say: "Now braking from 100 km an hour. The stopping distance uses μ 0.9; the weight transfer is worked for a hard 0.8 g stop.",
        board: {
          title: 'Sample car: braking',
          lines: [
            'v = 100 ÷ 3.6 = 27.8 m/s',
            'd = 771.6 ÷ (2 × 0.9 × 9.81) = 43.7 m',
            'ΔW = 1,500 × 7.848 × 0.52 ÷ 2.7 = 2,267 N',
            'Front 11,096 N, rear 3,619 N',
          ],
        },
      },
      {
        say: "Then cornering, rollover and ride.",
        board: {
          title: 'Sample car: corner, roll, ride',
          lines: [
            '50 m curve, μ 0.9: v = 21.0 m/s = 75.6 km/h',
            'Sideways ΔW at 0.8 g = 6,121 ÷ 1.55 = 3,949 N',
            'SSF = 1.55 ÷ (2 × 0.52) = 1.49',
            'Bounce test: 3 full bounces in 2.5 s is 1.2 Hz',
          ],
        },
      },
      { say: "Next to every input, note where it came from: a manual page, the maker’s site, your tape, or assumed. A number with no source is a guess." },
      {
        lab: {
          title: 'Building the sheet',
          at: 0,
          intro: "Come to the demonstration table, where a laptop shows an empty workbook. We will type the formulas the way you will on your own.",
          steps: [
            { do: 'Put speed in A2, friction in B2, and test them', see: 'A2 holds 27.8 (m/s), B2 holds 0.9. The inputs sit in plain cells, each labeled, so a formula can point at them.' },
            {
              do: 'Type the stopping-distance formula in C2',
              ask: 'Which formula in C2 gives v² ÷ (2 μ g)?',
              replies: ['=A2^2/2*B2*9.81', '=A2^2/(2*B2*9.81)', '=A2*2/(2*B2*9.81)'],
              right: 1,
              why: 'Brackets matter: the whole of 2 × μ × g must be divided into v². Without them, the spreadsheet divides by 2 and then multiplies by μ and g.',
            },
            {
              do: 'Put 100 in A3 and convert it to m/s',
              ask: 'Which formula turns km/h in A3 into m/s?',
              replies: ['=A3/3.6', '=A3*3.6', '=A3/9.81'],
              right: 0,
              why: 'Kilometers per hour divided by 3.6 gives meters per second. Multiplying by 3.6 does the reverse and gives a number thirteen times too big.',
            },
            { do: 'Change μ from 0.9 to 0.5', see: 'Every distance on the sheet updates at once. That is the point of formulas pointing at inputs: one change, every result redone.' },
          ],
          record: 'In your own words: why does every cell point at an input rather than hold a typed number?',
          after: 'Then you can change an assumption and see the whole sheet respond. That is how engineers explore.',
        },
      },
      { say: "Now your own car. Swap in your inputs one at a time. Compare each result with the sample’s size; if yours is ten times off, hunt the slip." },
      {
        check: {
          ask: 'Your sheet says the sideways weight shift is 39,490 N for a car weighing 14,715 N. What is the most likely cause?',
          replies: ['A unit or decimal slip in an input', 'It is a very stable car', 'Big cars shift that much', 'The friction is too low'],
          right: 0,
          why: 'Weight cannot shift by much more than the car weighs, so a result 2.7 times the weight signals a slip, such as track in millimeters or a misplaced decimal.',
        },
      },
      {
        solve: {
          title: 'Stopping distance from 80 km/h',
          prompt: 'In your sheet, what stopping distance does the formula give from 80 km/h on a dry road with mu = 0.9? Use g = 9.81.',
          answer: 28,
          unit: 'm',
          tolerance: 0.3,
          hints: [
            '80 ÷ 3.6 = 22.22 m/s. Square it: 493.8.',
            'Divide by 2 × 0.9 × 9.81 = 17.66.',
          ],
          solution: 'v = 22.22 m/s, v² = 493.8. d = 493.8 ÷ 17.66 = 28.0 m.',
          after: 'Twenty-eight meters from 80 km/h. Check the ratio: 100 km/h gave 43.7, and (100 ÷ 80)² is 1.56.',
        },
      },
      {
        solve: {
          title: 'Weight transfer for a different car',
          prompt: 'A car has m = 1,350 kg, h = 0.5 m and wheelbase 2.6 m. Braking at 0.8 g (7.848 m/s²), how much load, in newtons, moves to the front?',
          answer: 2038,
          unit: 'N',
          tolerance: 5,
          hints: [
            '1,350 × 7.848 = 10,595.',
            '10,595 × 0.5 = 5,297. Divide by 2.6.',
          ],
          solution: 'ΔW = 1,350 × 7.848 × 0.5 ÷ 2.6 = 5,297 ÷ 2.6 = 2,038 N.',
          after: 'About 208 kilograms moved forward.',
        },
      },
      { say: "For ride frequency, film the bounce test. Good dampers settle a car in a few bounces, so time three full bounces on video. Repeat it three times." },
      {
        check: {
          ask: 'You step through your video and count 3 full bounces in 2.5 seconds. What is the frequency?',
          replies: ['0.83 Hz', '1.2 Hz', '7.5 Hz', '2.5 Hz'],
          right: 1,
          why: 'Frequency is cycles divided by seconds: 3 ÷ 2.5 = 1.2 Hz. Dividing the other way gives 0.83, a common reversal.',
        },
      },
      { say: "Label everything with units: newtons, meters, meters per second, hertz. A column of bare numbers is how slips hide." },
      { say: "Write a few words beside each result saying what it means. A number without its meaning is not yet a result." },
      { say: "Round at the end, not in the middle. Keep four digits in your cells and show two or three on the page." },
      {
        explain: {
          ask: 'Explain why you build the sheet with formulas that point at input cells rather than typing the numbers.',
          look: ['formula', 'input', 'change', 'update', 'check'],
          model: 'If every result points at an input cell, changing one input updates everything, mistakes are easy to trace and assumptions can be tested. Typed numbers go stale and hide errors.',
        },
      },
      { pause: 'Any questions so far? Bring any result that looks wrong. We check numbers next time.' },
      { say: "Finish the sheet before next time. In the next lesson we test whether you can trust it." },
    ],
    recap: [
      'Put inputs in cells and point every formula at them; one change then updates the whole sheet.',
      'Check your method on the sample car, and mark each input’s source or “assumed”.',
      'A result far bigger than the car’s weight, or ten times the sample, points to a unit or decimal slip.',
      'Ride frequency is cycles counted divided by the seconds they took, averaged over three bounce tests.',
    ],
    words: [
      { term: 'cell reference', means: 'a spreadsheet formula’s pointer to another cell, such as A2' },
      { term: 'source', means: 'where an input came from: a manual, a measurement or an assumption' },
      { term: 'bounce test', means: 'pushing a corner down and counting how fast the car rises and falls' },
    ],
    homework: {
      deed: 'Complete the results tab with all five results for your car',
      how: '1. Open the workbook from the last lesson. 2. Make a Results tab with formulas pointing at your inputs for: front and rear tire load and dry and wet grip limit; stopping distance from 100 km/h at μ 0.8 and 0.5; weight transfer braking at 0.8 g; top speed on a 50 m curve; sideways transfer at 0.8 g; static stability factor. 3. Do the bounce test three times on one corner with the car parked: film it, step through the video and time three full bounces (cycles ÷ seconds), average the three results. 4. Next to each result write one line saying what it means. Save the file; do not drive the car to test any of it.',
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'auto301-15',
    title: 'Project: check and improve your numbers',
    minutes: 13,
    goals: [
      'Test each result for units, size, sensitivity and against a published figure',
      'Find which assumption changes your answers most',
      'Improve the sheet and keep a log of what changed',
    ],
    steps: [
      {
        say: "A result you have not checked is a guess. Today you test each number four ways, then improve the sheet.",
        board: {
          title: 'Four ways to check',
          lines: [
            'Units: does each number have the right unit?',
            'Size: is it a believable size for a car?',
            'Sensitivity: which input moves it most?',
            'Outside: does a published figure agree?',
          ],
        },
      },
      { say: "Start with size. Road cars have typical ranges, so a result far outside them points to a slip rather than a surprising car." },
      {
        say: "Keep these ranges in mind. They are about, not exact, and they come from road tests and the course.",
        board: {
          title: 'Believable ranges, road cars',
          lines: [
            'Stop from 100 km/h on test tires: about 35 to 45 m',
            'Steady cornering grip: about 0.8 to 1.0 g',
            'Ride frequency: about 1 to 1.5 Hz',
            'Passenger-car SSF about 1.3 to 1.5; tall vehicles 1.0 to 1.2',
          ],
        },
      },
      { say: "Now the outside check. A magazine tested a car like yours and measured 38 meters from 100 km an hour. Your sheet says 45. Is that close enough?" },
      {
        solve: {
          title: 'How far off is the model?',
          prompt: 'Your model gives a 45 m stop from 100 km/h. A published test measured 38 m. By what percent is your model longer than the test? (Percent error = (model − test) ÷ test × 100.)',
          answer: 18.4,
          unit: 'percent',
          tolerance: 0.3,
          hints: [
            'Model minus test is 45 − 38 = 7 m.',
            'Divide 7 by the test value, 38, and multiply by 100.',
          ],
          solution: '(45 − 38) ÷ 38 × 100 = 7 ÷ 38 × 100 = 18.4 percent.',
          after: 'Eighteen percent. Is that a slip, or an honest difference? The next step tells.',
        },
      },
      { say: "Work backward: what friction would the test tires need to stop in 38 meters? Rearrange d equals v squared over two mu g to give mu." },
      {
        solve: {
          title: 'The friction the test implies',
          prompt: 'A car stops from 27.78 m/s (100 km/h) in 38 m. What friction coefficient does that imply? Use μ = v² ÷ (2 g d) and g = 9.81.',
          answer: 1.035,
          unit: 'ratio',
          tolerance: 0.01,
          hints: [
            'v² = 27.78 × 27.78 = 771.7.',
            '2 × 9.81 × 38 = 745.6. Divide 771.7 by it.',
          ],
          solution: 'μ = 771.7 ÷ (2 × 9.81 × 38) = 771.7 ÷ 745.6 = 1.035.',
          after: 'About 1.0. Warm, new test tires give more than the 0.8 or 0.9 I told you to assume. The model was fine; my assumption was cautious.',
        },
      },
      { say: "That is the finding: not a bug, but an assumption that was low. You update it, say why on the sheet, and keep the old value in a notes column." },
      {
        say: "Next, sensitivity. Change one input by 20 percent and see how much each result moves. The input that moves most is your weak link.",
        board: {
          title: 'Sensitivity',
          lines: [
            'ΔW = m a h ÷ L',
            'h up 20%: ΔW up 20%',
            'L up 20%: ΔW down 17%',
            'Check the input you only assumed: that is the weak link',
          ],
        },
      },
      {
        check: {
          ask: 'The CG height rises from 0.50 m to 0.60 m. By how much does the braking weight transfer change, other inputs the same?',
          replies: ['Up 20%', 'Up 10%', 'Up 44%', 'No change'],
          right: 0,
          why: 'ΔW is proportional to h, and 0.60 is 20 percent more than 0.50. Squaring the change, 44 percent, would be needed only if h appeared squared.',
        },
      },
      { say: "Report the result as a range. If h is anywhere from 0.45 to 0.55, give the transfer for both ends, not one confident number." },
      {
        check: {
          ask: 'In the sheet you change friction from 0.8 to 0.9. What happens to the stopping distance?',
          replies: ['Up 11%', 'Down 11%', 'Down 25%', 'No change'],
          right: 1,
          why: 'Distance is proportional to 1 ÷ μ, and 0.8 ÷ 0.9 = 0.89, so it falls about 11 percent. More grip means a shorter stop.',
        },
      },
      {
        say: "Keep a change log. It shows how you think, and it lets you or a reviewer undo a mistake.",
        board: {
          title: 'Change log',
          lines: [
            'Date, the number changed, old → new, why',
            'Example: μ dry 0.8 → 1.0, matches test tires',
            'Never overwrite: keep the old value in a notes column',
            'A log shows a reviewer how you think',
          ],
        },
      },
      { say: "Hand the sheet to a friend and ask them to find one slip. A second reader sees what you cannot, and finding a slip is a success, not an insult." },
      { say: "Improve in this order: replace an assumption with a measurement if you can, fix any slip, then note what is still assumed." },
      {
        note: {
          prompt: 'In your own words: which of your numbers do you trust least, and what would firm it up?',
          example: 'The sideways transfer, because it depends on my assumed CG height. A published CG height would firm it up.',
        },
      },
      { pause: 'Any questions so far? If a check disagrees badly and you cannot see why, bring it.' },
      { say: "Next, the last lesson: finish the page, name it on a résumé and tell it in an interview." },
    ],
    recap: [
      'Check every result for units, a believable size, sensitivity to its inputs and agreement with a published figure.',
      'A 38 m stop from 100 km/h implies a friction near 1.0, which shows a cautious 0.8 assumption, not a broken model.',
      'The assumed input that moves your results most is the weak link; report a range, not one point.',
      'Keep a change log, ask a second reader to find a slip, and replace assumptions with measurements where you can.',
    ],
    words: [
      { term: 'percent error', means: 'the gap between model and test, as a percent of the test value' },
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
      { term: 'change log', means: 'a dated list of what you changed in the sheet and why' },
    ],
    homework: {
      deed: 'Check your sheet against a published test and log the changes',
      how: '1. Find a published road test for your car or a similar one (a car magazine or consumer site) with a stopping distance from 60 mph or 100 km/h. 2. Compare it with your sheet’s distance and compute the percent error. 3. Compute the friction the test implies with μ = v² ÷ (2 g d), and decide whether to update your assumed μ. 4. Change each assumed input by 20 percent and record which results move most. 5. Add a Change log tab with at least three dated rows. 6. Ask one person to look for a slip and write down what they found.',
    },
  },
  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'auto301-16',
    title: 'Project: finish and show your work',
    minutes: 13,
    goals: [
      'Lay out the one-page data sheet so a reader gets it in 30 seconds',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next in vehicle dynamics',
    ],
    steps: [
      {
        say: "Last lesson of the course. You have a checked workbook. Today you turn it into a page someone can read in thirty seconds, and a story you can tell.",
        board: {
          title: 'Finish: the one-page sheet',
          lines: [
            'Top: the car and the date',
            'Middle: the five results, each with a one-line meaning',
            'Bottom: assumptions, sources and the check against a test',
            'Save as a PDF so the layout holds',
          ],
        },
      },
      { say: "A reader gives you thirty seconds. Put the car, then the five results, then the assumptions. Everything else goes in a spare tab of the workbook." },
      { say: "Write each result with its unit and one plain line: “Stopping from 100 km/h: 44 m. Dry road; a test measured 38 m.” Numbers with meaning." },
      {
        say: "A portfolio is only a few things kept where you can share a link. Here is what goes in yours.",
        board: {
          title: 'Portfolio: what goes in',
          lines: [
            'The one-page PDF',
            'The workbook, shared view-only',
            'A photo of you measuring, without plates or faces',
            'Three sentences: question, method, finding',
          ],
        },
      },
      {
        say: "Now the résumé. A good line is a verb, what you did, how, and a result. Only claim what you actually did.",
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + method + result',
            'Modeled braking, cornering and ride of a family sedan',
            'in Google Sheets; checked within 15% of a road test',
            'Never “responsible for” or “helped with”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Responsible for car physics',
            'Modeled braking, cornering and ride of a sedan in Sheets; within 15% of a road test',
            'Know vehicle dynamics well',
            'Did a project about cars',
          ],
          right: 1,
          why: 'It begins with a verb and names the method and a checkable result. The others say nothing a reader can verify.',
        },
      },
      { say: "Be honest about assumptions. If you assumed the CG height, say so. An interviewer’s follow-up will find out, and honesty beats polish." },
      {
        say: "Practice a sixty-second story. Question, method, finding, next step. Use your own numbers.",
        board: {
          title: 'The 60-second story',
          lines: [
            'Question: how does my car brake and corner?',
            'Method: tape, bounce test, spreadsheet',
            'Finding: model 45 m, test 38 m; my μ was low',
            'Next: measure real tire grip; try a loaded car',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks: “Why did your braking estimate differ from the road test?” Which is the best answer?',
          replies: [
            'I do not know, it just did.',
            'The test must be wrong.',
            'Cars brake differently every day.',
            'The test used warm, new tires with more grip than I assumed, so I updated μ and noted it.',
          ],
          right: 3,
          why: 'It gives a reason you tested, shows you updated the model, and admits what was assumed. “I do not know” and blaming the test both end the conversation.',
        },
      },
      { say: "Pick the question you were asked most. Practice a short answer to it out loud before the real thing: it is the best preparation there is." },
      { say: "To go further: AUTO 302 and 303 here, student teams like Formula SAE and Baja SAE that build real vehicles, and Excel or Python for bigger models." },
      { say: "Industry uses simulation software such as CarSim and Adams for the same physics. The equations are yours, run with many more details." },
      { say: "Show it to a real person: a friend, a teacher, a mechanic or an engineer. Ask one question: what would you want added?" },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet of 15 to 40 words about your project. Start with a verb, name your method, and give one number.',
          starter: 'Responsible for a car project.',
          tests: [
            { name: '15 to 40 words', words: [15, 40] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Modeled|Built|Measured|Analyzed|Calculated|Compared|Created|Estimated|Tested)' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Names the method or tool', uses: 'spreadsheet|Excel|Sheets|model', flags: 'i' },
            { name: 'No “responsible for” or “helped with”', lacks: 'responsible for|helped with', flags: 'i' },
          ],
          hints: [
            'Begin with Modeled, Built or Measured.',
            'Name the tool, such as Google Sheets or Excel, and what you modeled.',
            'End with a result: a percent, a distance or a count of tests.',
          ],
          solution: 'Modeled the braking, cornering and ride of a family sedan in Google Sheets from measured and published inputs, and checked stopping distance within 15% of a published road test.',
          review: 'The professor looks for a strong verb, a named method, one checkable number and nothing the student did not do.',
          after: 'A line like that gets a conversation started. Keep it true, and be ready to explain every number.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the first two sentences of your 60-second story.',
          example: 'I wanted to know how my family’s car really brakes and corners. I measured it and built a spreadsheet model to find out.',
        },
      },
      { pause: 'Any questions? This is the last lesson. Ask about the project, a résumé or what to study next.' },
      { say: "You have done real vehicle dynamics: tires, braking, cornering, ride, and the work around them. Keep the sheet, and keep measuring things." },
    ],
    recap: [
      'A one-page sheet puts the car, five results with a plain line each, and the assumptions where a reader sees them in thirty seconds.',
      'A résumé line is a verb, what you did, your method and a number: only what you really did.',
      'Tell the project in sixty seconds: question, method, finding, next step, and be honest about assumptions.',
      'To go further: AUTO 302 and 303, student vehicle teams, and a modeling tool such as Excel or Python.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work kept where you can share it' },
      { term: 'résumé bullet', means: 'one line on a résumé describing what you did and what resulted' },
      { term: 'follow-up question', means: 'a question an interviewer asks to test what you really did' },
    ],
    homework: {
      deed: 'Make the one-page PDF, the résumé line and the 60-second story',
      how: '1. From your checked workbook, make a one-page PDF: the car and date at the top, the five results with one plain line each, assumptions and sources at the bottom, and a line comparing with a published test. 2. Write your résumé bullet (verb, method, number) in a document. 3. Write and say aloud your 60-second story once, timing it with a phone. 4. Show the PDF to one person, such as a friend, a teacher or a mechanic, and write down their reaction and one thing they would add. Keep everything in one folder.',
    },
  },
];

// ───────────────────────── THE FINAL TEST ─────────────────────────
export const EXAM = [
  {
    ask: "A tire carries 5,000 N on a road where μ = 0.6. What is the most force it can deliver?",
    replies: ["8,333 N", "3,000 N", "5,000 N", "30,000 N"],
    right: 1,
    why: "F max = μ N = 0.6 × 5,000 = 3,000 N. Dividing instead of multiplying gives 8,333.",
  },
  {
    ask: "A tire uses 3,000 N of cornering force and has a total grip limit of 5,000 N. How much braking force remains?",
    replies: ["2,000 N", "3,000 N", "5,000 N", "4,000 N"],
    right: 3,
    why: "Forces combine like the sides of a right triangle: sqrt(5,000² − 3,000²) = 4,000 N. Plain subtraction (2,000) is the usual mistake.",
  },
  {
    ask: "The wheel locks under braking. Compared with a wheel at 10 to 20 percent slip, how much grip does it give?",
    replies: ["Less, and steering is lost", "More", "The same", "Exactly zero"],
    right: 0,
    why: "Force peaks near 10 to 20 percent slip; a locked wheel is past the peak, and a sliding tire cannot steer. That is what ABS is for.",
  },
  {
    ask: "A car stops from 30 km/h in 6 m. About how far will it take to stop from 90 km/h, other things equal?",
    replies: ["18 m", "36 m", "54 m", "12 m"],
    right: 2,
    why: "Three times the speed means nine times the distance: 6 × 9 = 54 m. Stopping distance goes with the square of speed.",
  },
  {
    ask: "A car’s weight transfer under braking is ΔW = m a h ÷ L. Which change reduces the transfer?",
    replies: ["A shorter wheelbase", "A higher center of gravity", "A heavier driver", "A lower center of gravity"],
    right: 3,
    why: "ΔW grows with h and shrinks with L. A lower h cuts it; a shorter L or a higher h increases it.",
  },
  {
    ask: "Why is more of a car’s braking force sent to the front brakes than to the rear?",
    replies: ["Front tires are bigger", "Weight moves forward under braking", "Engines weigh the rear", "Rear tires wear faster"],
    right: 1,
    why: "Under braking, load moves to the front tires, which can then deliver more braking force. The rear, nearly unloaded, would lock first if it did the most.",
  },
  {
    ask: "Using v = sqrt(μ g r), a curve of radius 40 m with μ = 0.8 has a top speed of about what?",
    replies: ["11 m/s", "14 m/s", "18 m/s", "31 m/s"],
    right: 2,
    why: "v = sqrt(0.8 × 9.81 × 40) = sqrt(314) = 17.7 m/s. Forgetting the square root gives 314.",
  },
  {
    ask: "In a front-wheel-drive car, you press the throttle hard in a tight curve and the car runs wide. What is it doing?",
    replies: ["Understeering", "Oversteering", "Hydroplaning", "Rolling over"],
    right: 0,
    why: "The front tires are asked to drive and to steer, which overspends their grip circle. The front slides first, so the car turns less than steered: understeer.",
  },
  {
    ask: "A body of 400 kg per corner sits on a spring of 22,700 N/m. About what is its ride frequency?",
    replies: ["0.6 Hz", "2.4 Hz", "1.2 Hz", "7.5 Hz"],
    right: 2,
    why: "f = (1 ÷ 2π) sqrt(22,700 ÷ 400) = 0.159 × 7.53 = 1.2 Hz. A passenger car rides at about 1 to 1.5 Hz.",
  },
  {
    ask: "What does a damper do that a spring cannot?",
    replies: ["Holds the car up", "Sets the ride height", "Raises the natural frequency", "Removes the energy so bouncing stops"],
    right: 3,
    why: "A spring stores energy and gives it back, which keeps the bouncing going. A damper turns the motion into heat so the body settles.",
  },
  {
    ask: "A 1,500 kg car has its weight split 50/50 between the axles. Parked, what load does one tire carry? Use g = 9.81.",
    replies: ["1,500 N", "7,358 N", "3,679 N", "14,715 N"],
    right: 2,
    why: "Weight = 1,500 × 9.81 = 14,715 N. Half to each axle is 7,358 N, and half of that per tire is 3,679 N. 7,358 forgets to split the axle in two.",
  },
  {
    ask: "A car brakes from 72 km/h to a stop on a road with μ = 0.8. About how far does it travel while braking?",
    replies: ["25.5 m", "20.4 m", "51 m", "12.7 m"],
    right: 0,
    why: "72 km/h is 20 m/s, so d = 400 ÷ (2 × 0.8 × 9.81) = 25.5 m. Forgetting the 2 in the denominator gives 51 m.",
  },
  {
    ask: "A 1,200 kg car brakes at 6 m/s² with its center of gravity 0.5 m high and a wheelbase of 2.5 m. How much weight moves forward?",
    replies: ["720 N", "1,200 N", "3,600 N", "1,440 N"],
    right: 3,
    why: "ΔW = m a h ÷ L = 1,200 × 6 × 0.5 ÷ 2.5 = 1,440 N. Forgetting to divide by the wheelbase gives 3,600 N.",
  },
  {
    ask: "A car circles a 50 m radius at 20 m/s. What is its lateral acceleration?",
    replies: ["0.4 m/s²", "8 m/s²", "400 m/s²", "20 m/s²"],
    right: 1,
    why: "a = v² ÷ r = 400 ÷ 50 = 8 m/s², about 0.82 g. Using v squared alone gives 400, and v itself is not an acceleration.",
  },
  {
    ask: "One corner carries 350 kg on a spring of 20,000 N/m. About what is its ride frequency?",
    replies: ["1.2 Hz", "7.6 Hz", "0.8 Hz", "2.4 Hz"],
    right: 0,
    why: "f = (1 ÷ 2π) sqrt(20,000 ÷ 350) = 7.56 ÷ 6.283 = 1.2 Hz. Forgetting to divide by 2π gives 7.6.",
  },
  {
    ask: "A corner has k = 20,000 N/m and a sprung mass of 350 kg, so critical damping is 5,291 N·s/m. Its damper has c = 1,800. What is the damping ratio?",
    replies: ["0.034", "2.9", "1.0", "0.34"],
    right: 3,
    why: "ζ = c ÷ critical = 1,800 ÷ 5,291 = 0.34, a normal road-car value. 2.9 is the ratio upside down.",
  },
  {
    ask: "A tire is marked 215/60R16 95H. What does the 60 mean?",
    replies: ["Width in millimeters", "Sidewall height as a percent of the width", "Rim diameter in inches", "Speed rating"],
    right: 1,
    why: "The first number is the width in mm, the second is the aspect ratio: sidewall height as a percent of width. R16 is the 16-inch rim, and H is the speed rating.",
  },
  {
    ask: "A 36 m skid on dry asphalt with μ between 0.6 and 0.8. Which sentence is best in a report?",
    replies: [
      "The car was going exactly 80 km/h.",
      "The car was under 60 km/h.",
      "The speed at the start was at least about 74 to 86 km/h, for μ of 0.6 to 0.8.",
      "The speed cannot be known at all.",
    ],
    right: 2,
    why: "At μ 0.6 the speed is 74 km/h and at 0.8 it is 86. A report gives that range with “at least”, since speed was also lost before and after the marks.",
  },
  {
    ask: "A van has a track width of 1.8 m and its center of gravity is 0.9 m high. What is its static stability factor?",
    replies: ["1.0", "2.0", "0.5", "1.62"],
    right: 0,
    why: "SSF = t ÷ (2 h) = 1.8 ÷ 1.8 = 1.0. Using t ÷ h gives 2.0, which forgets the 2.",
  },
  {
    ask: "Your model says a car stops from 100 km/h in 45 m, but a magazine measured 38 m. What is the best next step?",
    replies: [
      "Delete your model.",
      "Assume the magazine is wrong.",
      "Round both to 40 m.",
      "Check units, then assumptions: new test tires with more grip than you assumed explain 38 m.",
    ],
    right: 3,
    why: "A disagreement is information. After the units are checked, the friction you assumed is the likely cause: 38 m implies μ near 1.0. You update it and note why.",
  },
];
