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
];
