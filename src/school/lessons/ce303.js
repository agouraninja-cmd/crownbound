// CE 303 — Transportation Engineering. Professor Dana Yellowhorse, the Strong
// Floor, in the Builders' Yard. Sixteen lessons in four units and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ce303-1',
    title: 'Traffic flow: speed, volume and density',
    minutes: 13,
    goals: [
      'Define flow, speed and density, and connect them with q = k × u',
      'Use a straight-line speed–density model to find capacity',
      'Explain why a road can jam when it is carrying its most traffic',
    ],
    steps: [
      {
        say: 'Welcome to Transportation. About 40,000 people die on U.S. roads each year. Good design saves lives, so we start with how traffic behaves.',
        board: {
          title: 'Traffic Flow',
          lines: [
            'Flow q: vehicles per hour past a point',
            'Speed u: miles per hour',
            'Density k: vehicles per mile, per lane',
            'The three are tied together by one equation',
          ],
        },
      },
      { say: 'Stand beside a road with a stopwatch and count cars for one minute. Multiply by 60. That is flow, in vehicles per hour. Engineers call it volume.' },
      { say: 'Now take a photograph from a helicopter. Count the cars in one mile of one lane. That is density: how crowded the road is right now.' },
      {
        say: 'The link is simple. If cars are k to the mile and each moves at u miles an hour, then k × u cars pass a point each hour.',
        board: {
          title: 'The fundamental equation',
          lines: [
            'q = k × u',
            'q: veh/h      k: veh/mi      u: mi/h',
            'k = 40 veh/mi, u = 50 mph',
            'q = 40 × 50 = 2,000 veh/h',
            'Average spacing = 5,280 ÷ k = 132 ft',
          ],
        },
      },
      {
        check: {
          ask: 'A lane holds 25 vehicles per mile and they move at 60 mph. What is the flow?',
          replies: ['85 veh/h', '2.4 veh/h', '1,500 veh/h', '15,000 veh/h'],
          right: 2,
          why: 'q = k × u = 25 × 60 = 1,500 veh/h. Units help here: vehicles per mile times miles per hour leaves vehicles per hour.',
        },
      },
      { say: 'Density and speed move in opposite ways. On an empty road drivers go fast. On a packed one they crawl. A simple model draws that as a straight line.' },
      {
        say: 'This is the Greenshields model. Free-flow speed is uf. Jam density kj is where traffic stops. In between, speed falls in a straight line.',
        board: {
          title: 'Greenshields model',
          lines: [
            'u = uf × (1 − k / kj)',
            'Example: uf = 60 mph, kj = 160 veh/mi',
            'k = 20:  u = 60 × (1 − 20/160) = 52.5 mph',
            'q = 20 × 52.5 = 1,050 veh/h',
          ],
        },
      },
      { say: 'It is a model, and real roads bend away from a perfect line. But it teaches the right shape, and engineers still use it for first estimates.' },
      { say: 'Bruce Greenshields proposed this straight line in 1935, after studying real traffic. It is still the classic starting point.' },
      {
        say: 'Put u into q = k × u and flow becomes a curve in k: it rises, peaks, then falls. The peak is capacity, and it sits at half the jam density.',
        board: {
          title: 'Capacity',
          lines: [
            'q = uf × k × (1 − k / kj)',
            'Peak at k = kj / 2, where u = uf / 2',
            'q max = uf × kj / 4',
            'uf = 60, kj = 160:  q max = 60 × 160 ÷ 4 = 2,400 veh/h',
          ],
        },
      },
      { say: 'Real freeway lanes carry roughly 2,000 to 2,400 passenger cars an hour at best. The model lands in the right neighborhood.' },
      { pause: 'Any questions so far? The idea that flow can fall as density rises is the part people find strangest.' },
      { say: 'Come over to the demonstration table. It has a ring track and a handful of toy cars. We will watch the curve happen.' },
      {
        lab: {
          title: 'Cars on a ring track',
          at: 0,
          intro: 'This ring track has a counting gate at one spot. We will add cars and watch what the gate counts each minute.',
          steps: [
            { do: 'Run 5 cars around the ring', see: 'They glide at top speed with big gaps. The gate counts few cars a minute, because there are few cars. Free flow, low density, low flow.' },
            {
              do: 'Add cars up to 20',
              ask: 'The cars slow a little, but there are many more of them. What happens to the gate count?',
              replies: ['It rises', 'It falls', 'It stays the same'],
              right: 0,
              why: 'More cars at only slightly lower speed means more cars past the gate each minute. We are climbing the left side of the flow curve.',
            },
            { do: 'Keep adding to the most the ring holds', see: 'The cars bunch up and start to stop and start in waves. The gate count drops. Squeezing in more vehicles has cut the number getting through.' },
            {
              do: 'Remove half the cars',
              ask: 'Traffic loosens and speeds up again. What does the gate do?',
              replies: ['Count falls to zero', 'Count rises again', 'Count stays exactly low'],
              right: 1,
              why: 'We came back down the crowded side of the curve. Less crowding means higher speed, and flow recovers. This is why ramp meters, which hold cars back, can raise flow.',
            },
          ],
          record: 'In your own words: why can flow go down when more cars enter a road?',
          after: 'That is a traffic jam in miniature. The road is busiest just before it breaks down.',
        },
      },
      {
        check: {
          ask: 'On a road where uf = 60 mph and kj = 160 veh/mi, at what density is flow at its maximum?',
          replies: ['160 veh/mi', '60 veh/mi', '40 veh/mi', '80 veh/mi'],
          right: 3,
          why: 'Maximum flow comes at half of jam density: 160 ÷ 2 = 80 veh/mi, with speed at half of free-flow, 30 mph. 80 × 30 = 2,400 veh/h.',
        },
      },
      {
        solve: {
          title: 'Flow at 40 veh/mi',
          prompt: 'Same road: `uf = 60 mph`, `kj = 160 veh/mi`. Traffic is at a density of 40 veh/mi in one lane. What is the flow, in vehicles per hour?',
          answer: 1800,
          tolerance: 5,
          unit: 'veh/h',
          hints: [
            'First find the speed: u = 60 × (1 − 40/160).',
            'That gives u = 45 mph. Now q = k × u.',
          ],
          solution: 'u = 60 × (1 − 40/160) = 60 × 0.75 = 45 mph. q = k × u = 40 × 45 = 1,800 veh/h. That is 75% of the 2,400 capacity. Spacing is 5,280 ÷ 40 = 132 ft.',
          after: 'Flow of 1,800 an hour is one car every two seconds. That gap is called the headway.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are flow, speed and density, and how are they related?',
          example: 'Flow is cars per hour past a point, speed is miles per hour, density is cars per mile. Flow equals density times speed, and flow peaks at about half jam density.',
        },
      },
      { say: 'Every road you drive on was designed around a number like that peak. Next time, watch the traffic ahead and ask where it is on the curve.' },
    ],
    recap: [
      'Flow q is vehicles per hour, speed u is miles per hour and density k is vehicles per mile: q = k × u.',
      'In the Greenshields model speed falls in a straight line as density rises, so flow is a curve with a peak.',
      'Capacity is the peak: q max = uf × kj ÷ 4, at half of jam density and half of free-flow speed.',
      'Past the peak, more cars on the road means fewer getting through. That is how a jam forms.',
    ],
    words: [
      { term: 'flow (volume)', means: 'Vehicles passing a point per hour, in veh/h.' },
      { term: 'density', means: 'Vehicles per mile of one lane at one moment.' },
      { term: 'free-flow speed', means: 'How fast drivers go when the road is nearly empty.' },
      { term: 'jam density', means: 'The density at which traffic stops, around 160 veh/mi in our model.' },
      { term: 'capacity', means: 'The greatest flow a road can carry, at the top of the flow curve.' },
      { term: 'headway', means: 'The time between one vehicle and the next passing a point.' },
    ],
    homework: {
      deed: 'Count traffic on a street for 15 minutes and work out the flow',
      how: 'Pick a road near you. Safely out of the way, count every vehicle passing in one direction for 15 minutes with a tally app or paper. Multiply by 4 to get vehicles per hour. Note the speed limit and write one sentence on whether it felt close to capacity.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ce303-2',
    title: 'Sight distance, curves and grades',
    minutes: 14,
    goals: [
      'Compute stopping sight distance from speed, reaction time and braking',
      'Find the minimum radius of a horizontal curve and lay out its stations',
      'Size a crest vertical curve from the change in grade',
    ],
    steps: [
      {
        say: 'A road has to be seen to be used safely. Today: how far ahead a driver must see, and how we shape a road so that they can.',
        board: {
          title: 'Seeing Far Enough',
          lines: [
            'Stopping sight distance (SSD)',
            'Horizontal curves: radius and layout',
            'Grades and vertical curves',
            'One rule: see the hazard before you reach it',
          ],
        },
      },
      { say: 'Picture a driver at 45 mph who sees a stalled car. Two things eat the distance: first the driver must notice and react, then the brakes must work.' },
      {
        say: 'Reaction first. AASHTO, the national road-design guide, assumes 2.5 seconds. Over that time the car does not slow at all.',
        board: {
          title: 'Stopping sight distance',
          lines: [
            'SSD = reaction distance + braking distance',
            'Reaction = 1.47 × V × t     (V mph, t = 2.5 s)',
            'Braking = 1.075 × V² ÷ a    (a = 11.2 ft/s²)',
            '1.47 turns mph into feet per second',
          ],
        },
      },
      {
        say: 'Work 60 mph with me. Reaction: 1.47 × 60 × 2.5 is 220 feet. Braking: 1.075 × 3,600 ÷ 11.2 is about 346 feet. Total, about 566 feet.',
        board: {
          title: 'Example: V = 60 mph',
          lines: [
            'Reaction = 1.47 × 60 × 2.5 = 220.5 ft',
            'Braking = 1.075 × 3600 ÷ 11.2 = 345.5 ft',
            'SSD = 566 ft (the design table rounds up to 570)',
            'Speed doubled costs braking distance 4x',
          ],
        },
      },
      {
        check: {
          ask: 'You raise the design speed from 30 mph to 60 mph. What happens to the braking distance?',
          replies: ['It doubles', 'It quadruples', 'It stays about the same', 'It triples'],
          right: 1,
          why: 'Braking distance goes with V squared. Double the speed and it is four times as long. (The reaction distance only doubles.)',
        },
      },
      { say: 'The 11.2 feet per second squared is a comfortable stop, not a panic stop. The design assumes a wet road and a driver who is not at their best.' },
      { say: 'Grades change it. Downhill, gravity fights the brakes. At 60 mph on a 6 percent downgrade, SSD grows from 566 feet to about 637.' },
      {
        solve: {
          title: 'SSD at 45 mph',
          prompt: 'Find the stopping sight distance on a level road at `V = 45 mph`, with `t = 2.5 s` and `a = 11.2 ft/s²`. Give feet.',
          answer: 360,
          tolerance: 5,
          unit: 'ft',
          hints: [
            'Reaction = 1.47 × 45 × 2.5 = about 165 ft.',
            'Braking = 1.075 × 45² ÷ 11.2 = about 194 ft. Add them.',
          ],
          solution: 'Reaction: 1.47 × 45 × 2.5 = 165.4 ft. Braking: 1.075 × 2,025 ÷ 11.2 = 194.4 ft. SSD = 359.8 ft, about 360 ft.',
          after: 'About 360 feet, longer than a football field. Remember that next time a sign shows 45.',
        },
      },
      { say: 'Now a horizontal curve. A car in a turn needs a sideways force. Two things provide it: tire friction, and a road tilted into the turn.' },
      {
        say: 'That tilt is called superelevation, e. Friction is f. Together they set the smallest safe radius for a design speed.',
        board: {
          title: 'Minimum radius',
          lines: [
            'R = V² ÷ ( 15 × (e + f) )     R in ft, V in mph',
            'V = 30 mph, e = 0.06, f = 0.20',
            'R = 900 ÷ (15 × 0.26) = 231 ft',
            'Faster design speed: a much bigger radius',
          ],
        },
      },
      { say: 'The friction values are deliberately low. They keep a turn comfortable, not just barely possible. The numbers come from AASHTO tables.' },
      {
        say: 'A curve is laid out between two straight lines. They meet at the PI. The curve starts at the PC and ends at the PT. Two formulas locate them.',
        board: {
          title: 'Laying out a curve',
          lines: [
            'T = R × tan(Δ/2)       tangent length',
            'L = π × R × Δ ÷ 180    arc length, Δ in degrees',
            'R = 1,000 ft, Δ = 30°, PI at station 12+00',
            'T = 268 ft, L = 523.6 ft',
            'PC = 12+00 − 268 = 9+32.   PT = PC + L = 14+55.6',
          ],
        },
      },
      { pause: 'Any questions? Stations read like this: 14+55.6 means 1,455.6 feet from the start of the job. The plus sign is just a separator.' },
      { say: 'Come over to the survey line. Ezra has the level and rod set up on a hill crest. We will see why crests need long curves.' },
      {
        lab: {
          title: 'What can you see over a crest?',
          at: 2,
          intro: 'Sight distance at a crest depends on the driver’s eye height and the height of the hazard. Ezra has both set on the line.',
          steps: [
            { do: 'Set the sight line at 3.5 ft', see: 'A driver’s eye is about 3.5 feet above the road in the design rules. Ezra clamps the level’s telescope at that height on a stand.' },
            { do: 'Put the rod 2 ft above the pavement', see: 'The design object is 2 feet high, about a car’s taillights. You raise the rod’s target to that mark.' },
            {
              do: 'Walk the rod back from the crest',
              ask: 'As the rod goes over the crest and moves away, what does Ezra see?',
              replies: ['The target vanishes at some distance', 'The target stays in view forever', 'The target gets bigger'],
              right: 0,
              why: 'The hill hides it. The distance at which it disappears is the sight distance for that crest. A hill cuts sight distance, so the road is smoothed with a vertical curve.',
            },
            {
              do: 'Make the hill gentler and try again',
              ask: 'With a flatter crest, the target vanishes at…',
              replies: ['a shorter distance', 'the same distance', 'a longer distance'],
              right: 2,
              why: 'A flatter, longer curve rises less sharply, so the line of sight clears the top farther out. Longer curve, more sight distance.',
            },
          ],
          record: 'In your own words: why can a driver not see a stopped car just beyond a hill crest?',
          after: 'That is the whole idea of a crest vertical curve: give the driver at least the stopping sight distance.',
        },
      },
      {
        say: 'A crest vertical curve connects two grades. Its length comes from A, the change in grade in percent, times a K value from the design tables.',
        board: {
          title: 'Crest vertical curve',
          lines: [
            'L = K × A',
            'A = |G2 − G1| in percent',
            'Design 50 mph: K = 84 ft per percent (AASHTO)',
            'G1 = +3%, G2 = −2%:  A = 5',
            'L = 84 × 5 = 420 ft',
          ],
        },
      },
      {
        check: {
          ask: 'Two grades meet at a crest: +4% then −3%, and K is 84. What is the curve length?',
          replies: ['84 ft', '588 ft', '252 ft', '336 ft'],
          right: 1,
          why: 'A = |−3 − 4| = 7 percent. L = K × A = 84 × 7 = 588 ft. The change in grade is the difference, and a crest has opposite signs, so the percents add.',
        },
      },
      {
        solve: {
          title: 'Where does the curve end?',
          prompt: 'A curve has `R = 1,000 ft`, `Δ = 30°`, and the PI at station 12+00 (1,200 ft). The PC is at 932.05 ft. What station does the PT fall at, in feet from the start?',
          answer: 1455.6,
          tolerance: 1,
          unit: 'ft',
          hints: [
            'Arc length L = π × R × Δ ÷ 180 = π × 1000 × 30 ÷ 180.',
            'L = 523.6 ft. The PT is the PC plus the arc length.',
          ],
          solution: 'L = π × 1,000 × 30 ÷ 180 = 523.6 ft. PT = PC + L = 932.05 + 523.6 = 1,455.65 ft, which is station 14+55.65.',
          after: 'Station 14+55.65. A crew stakes those points on the ground and builds the road between them.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a road is designed for stopping sight distance, and what two things add up to it.',
          look: ['reaction', 'braking', 'speed', 'see', 'hazard'],
          model: 'A driver must be able to see a hazard early enough to react and brake to a stop before reaching it. SSD adds the distance traveled during the reaction time to the braking distance, and both grow with speed.',
        },
      },
      { say: 'Curves, crests and grades all answer one question: can the driver see far enough to stop? Design for the wet road and the tired driver.' },
    ],
    recap: [
      'Stopping sight distance is reaction distance plus braking distance: 1.47 V t + 1.075 V² ÷ a. At 60 mph on a level road it is about 570 ft.',
      'A horizontal curve’s smallest radius comes from R = V² ÷ 15(e + f). Layout uses T = R tan(Δ/2) and L = πRΔ ÷ 180.',
      'A crest vertical curve has length L = K × A, with A the change in grade in percent.',
      'Everything is set so the driver sees a hazard in time to stop, even on a wet road.',
    ],
    words: [
      { term: 'stopping sight distance', means: 'The distance a driver needs to notice a hazard and stop.' },
      { term: 'superelevation', means: 'The road tilted into a curve so the car leans with the turn.' },
      { term: 'PI, PC, PT', means: 'Where the straights meet, and where the curve starts and ends.' },
      { term: 'station', means: 'Distance along the job in feet. Station 14+55 is 1,455 ft.' },
      { term: 'grade', means: 'Steepness of a road in percent: feet of rise per 100 feet.' },
      { term: 'K value', means: 'Feet of vertical curve per percent change in grade.' },
    ],
    homework: {
      deed: 'Pace off the stopping distance at a stop sign near you',
      how: 'Look up the speed limit of a street near you. Use SSD = 1.47 × V × 2.5 + 1.075 × V² ÷ 11.2. For 25 mph that is about 152 ft. Pace it off (about 2.5 ft a step) from a stop sign or crosswalk and note what is within that distance.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ce303-3',
    title: 'Intersections, signals and level of service',
    minutes: 13,
    goals: [
      'Explain why intersections are where roads conflict, and how signals separate movements',
      'Set a yellow time and a cycle length for a two-phase signal',
      'Read a level of service from average delay',
    ],
    steps: [
      {
        say: 'Intersections are where paths cross, and where many urban crashes happen. A signal shares one space among movements by taking turns in time.',
        board: {
          title: 'Intersections',
          lines: [
            'Conflicts: paths that cross, merge or diverge',
            'Four-leg intersection: 32 conflict points',
            'Single-lane roundabout: 8',
            'A signal separates the conflicts in time',
          ],
        },
      },
      { say: 'A plain four-way crossing has 32 conflict points. A single-lane roundabout has only 8, and none are head-on. That is why it is safer.' },
      { say: 'FHWA studies of conversions to roundabouts show roughly three-quarters fewer injury crashes. Check FHWA’s site for the exact figures.' },
      { say: 'But roundabouts do not fit everywhere. Many busy places need signals. So we time them.' },
      {
        say: 'A signal repeats a cycle. Each phase gives one set of movements a green, then yellow, then all-red, and the cycle starts over.',
        board: {
          title: 'The signal cycle',
          lines: [
            'Cycle length C: seconds for a full loop',
            'Phase: one set of movements going together',
            'Green → yellow (warn) → all-red (clear)',
            'Lost time L: seconds per cycle nobody moves',
          ],
        },
      },
      {
        say: 'Yellow lets a car that cannot stop in time get across. ITE’s formula uses 1 second of reaction and a gentle stop of 10 feet per second squared.',
        board: {
          title: 'Yellow time',
          lines: [
            'Y = t + v ÷ (2a),  level road',
            't = 1.0 s,  a = 10 ft/s²,  v in ft/s',
            '45 mph = 66 ft/s',
            'Y = 1.0 + 66 ÷ 20 = 4.3 s',
            'All-red = (street width + car length) ÷ v',
          ],
        },
      },
      {
        check: {
          ask: 'Using the formula, what is the yellow time at 35 mph? (35 mph is about 51.3 ft/s.)',
          replies: ['2.6 s', '5.1 s', '3.6 s', '1.0 s'],
          right: 2,
          why: 'Y = 1.0 + 51.3 ÷ 20 = 1.0 + 2.57 = 3.6 seconds. Faster approach speeds need longer yellows, which is why they are not all the same.',
        },
      },
      {
        check: {
          ask: 'A conflict point is…',
          replies: ['a place where two vehicle paths cross, merge or split', 'a place where a signal is broken', 'any place a car stops', 'a crosswalk'],
          right: 0,
          why: 'Conflicts are where paths meet. Fewer or milder conflicts mean fewer or milder crashes, which is why designs that remove crossing paths help.',
        },
      },
      { say: 'Now the cycle length. Too short and lost time eats the cycle: every few seconds, cars stop and start. Too long and people sit waiting.' },
      { say: 'Frank Webster found a good answer in 1958, and it is still the first estimate. It depends on lost time and on how busy the busiest lane is.' },
      {
        say: 'Each phase has a critical flow ratio: its busiest lane’s demand v over saturation flow s, about 1,900 veh/h of green per lane.',
        board: {
          title: 'Webster’s optimum cycle',
          lines: [
            'y = v ÷ s   (critical flow ratio of a phase)',
            'Y = sum of y over the phases',
            'C = (1.5 L + 5) ÷ (1 − Y)',
            'L = 10 s,  y = 0.35 and 0.30,  Y = 0.65',
            'C = (15 + 5) ÷ 0.35 = 57 s',
          ],
        },
      },
      { say: 'If Y gets near 1, the intersection has no spare room and the cycle shoots up. Y above 1 means no timing can serve the demand. It needs more lanes.' },
      {
        say: 'Green is shared in proportion to y. Of 57 seconds, 10 are lost, leaving 47 of green: about 25 for phase one and 22 for phase two.',
        board: {
          title: 'Splitting the green',
          lines: [
            'Effective green total = C − L = 57 − 10 = 47 s',
            'g1 = 47 × 0.35 ÷ 0.65 = 25 s',
            'g2 = 47 × 0.30 ÷ 0.65 = 22 s',
            'Lane capacity = s × g ÷ C',
            '1,900 × 25 ÷ 57 = 833 veh/h',
          ],
        },
      },
      { pause: 'Any questions so far? Capacity at a signal is a share of saturation flow: the green fraction. More green for a movement, more capacity.' },
      { say: 'Come over to the demonstration table. We have a model four-way with a timer. We will change the cycle and watch the queues.' },
      {
        lab: {
          title: 'Too short, too long, just right',
          at: 0,
          intro: 'This model crossing has two phases and a queue counter on each approach. We will try three cycle lengths with the same traffic.',
          steps: [
            { do: 'Run a 20-second cycle', see: 'Lights flip so often that every few seconds the lead cars start from rest and then stop. Lost time eats a large share of the cycle, and queues grow.' },
            {
              do: 'Run Webster’s 57-second cycle',
              ask: 'The queues now clear each cycle. How does the average wait compare with the 20-second cycle?',
              replies: ['It is lower', 'It is higher', 'It is the same'],
              right: 0,
              why: 'Near the optimum, less of each cycle is lost, so more cars get through per hour and the average delay is at its smallest.',
            },
            { do: 'Run a 120-second cycle', see: 'Each green clears the queue and then runs half-empty, while the other approach waits a very long red. The average wait climbs again.' },
            {
              do: 'Compare the three',
              ask: 'What does the average delay look like as the cycle goes from short to long?',
              replies: ['Highest at the very short end, lowest near 57 s, rising again', 'Always falling', 'Always rising'],
              right: 0,
              why: 'Delay has a shallow bowl shape. Webster’s cycle sits near the bottom, and being a bit off it costs little, but being far off costs a lot.',
            },
          ],
          record: 'In your own words: what goes wrong with a cycle that is too short, and with one that is too long?',
          after: 'That bowl is why real signals are retimed as traffic changes. The best cycle is not a constant.',
        },
      },
      {
        solve: {
          title: 'Webster cycle for a new signal',
          prompt: 'A signal has two phases and a total lost time of `L = 10 s`. The critical flow ratios are `y = 0.30` and `y = 0.20`. Use `C = (1.5L + 5) ÷ (1 − Y)`. What cycle length, in seconds?',
          answer: 40,
          tolerance: 1,
          unit: 's',
          hints: [
            'Y = 0.30 + 0.20 = 0.50. The numerator is 1.5 × 10 + 5 = 20.',
            'C = 20 ÷ (1 − 0.50) = 20 ÷ 0.5.',
          ],
          solution: 'Y = 0.30 + 0.20 = 0.50. Numerator: 1.5 × 10 + 5 = 20. Denominator: 1 − 0.5 = 0.5. C = 20 ÷ 0.5 = 40 s.',
          after: 'Forty seconds. If Y had been 0.9, the cycle would have been 200 seconds, so watch Y.',
        },
      },
      {
        say: 'Last, how good is the result? Engineers grade an intersection from A to F by average delay per vehicle. This is called level of service.',
        board: {
          title: 'Level of service, signals',
          lines: [
            'Average control delay per vehicle:',
            'A ≤ 10 s    B 10–20    C 20–35',
            'D 35–55     E 55–80    F > 80',
            'LOS D is a common design target in cities',
            'F: demand exceeds capacity, queues grow',
          ],
        },
      },
      {
        solve: {
          title: 'Grade the intersection',
          prompt: 'A signalized intersection has an average control delay of `42 s` per vehicle. What level of service is that? Answer with one letter.',
          answer: 'D',
          accept: ['d', 'LOS D'],
          hints: [
            'Look at the table. 35 up to 55 seconds is one band.',
            'Delay of 42 s sits between 35 and 55.',
          ],
          solution: 'The bands are A up to 10 s, B 10–20, C 20–35, D 35–55, E 55–80, F above 80. 42 s falls in 35–55, so it is LOS D.',
          after: 'LOS D: busy but tolerable. Many cities accept it downtown and demand better in the suburbs.',
        },
      },
      {
        check: {
          ask: 'A signal’s critical flow ratios add to Y = 0.95. What does that tell you?',
          replies: ['It is working well', 'It is almost out of room: the cycle gets very long', 'Cars will never wait', 'Yellow should be shorter'],
          right: 1,
          why: 'Y near 1 means demand nearly equals what the lanes can discharge. Webster’s cycle blows up as Y approaches 1, and above 1 no timing can serve the demand.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do cycle length, yellow time and level of service each tell you?',
          example: 'Cycle length is how long a full loop takes, yellow is time to clear cars that cannot stop, level of service is a grade from average delay.',
        },
      },
      { say: 'Signals and roundabouts: same job, different ways. Time the green, check the delay, and keep the conflict points low.' },
    ],
    recap: [
      'Conflict points are where crashes happen: 32 at a four-leg crossing, 8 at a single-lane roundabout.',
      'Yellow time is Y = t + v ÷ 2a. At 45 mph that is about 4.3 s, and faster approaches need more.',
      'Webster’s cycle is C = (1.5L + 5) ÷ (1 − Y). Green is split in proportion to the critical flow ratios.',
      'Level of service grades an intersection A to F by average delay. Signals: A under 10 s up to F over 80 s.',
    ],
    words: [
      { term: 'conflict point', means: 'A place where two vehicle paths cross, merge or split.' },
      { term: 'phase', means: 'A set of movements that get a green at the same time.' },
      { term: 'cycle length', means: 'Seconds for a signal to run through all its phases once.' },
      { term: 'saturation flow', means: 'Vehicles per hour one lane can discharge on continuous green, about 1,900.' },
      { term: 'critical flow ratio', means: 'Demand divided by saturation flow, for a phase’s busiest lane.' },
      { term: 'level of service', means: 'A grade from A to F for how well a road or intersection works.' },
    ],
    homework: {
      deed: 'Time one signal cycle and one pedestrian crossing near you',
      how: 'At a signalized intersection near you, use a stopwatch to time one full cycle: from green start on a street to the next green start. Write down the cycle length, and how long the walk and flashing hand last. Is it close to a number between 40 and 120 seconds?',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ce303-4',
    title: 'Pavement, and streets that are safe for everyone',
    minutes: 14,
    goals: [
      'Describe the layers of a pavement and why heavy axles do most of the damage',
      'Estimate relative pavement damage with the fourth-power rule',
      'Explain how speed, crossing distance and street design affect people on foot and bike',
    ],
    steps: [
      {
        say: 'Two last topics. What the road is made of and how long it lasts. And who the road is for, because a street is not only for cars.',
        board: {
          title: 'Pavement and People',
          lines: [
            'Flexible and rigid pavement',
            'Layers and why water is the enemy',
            'Axle loads and the fourth-power rule',
            'Safe streets: speed, crossings, bike lanes',
          ],
        },
      },
      { say: 'A pavement’s job is to spread a wheel’s load out until the soil underneath can carry it. Soil is weak. The layers share the work.' },
      {
        say: 'Flexible pavement is asphalt over granular layers. Rigid pavement is a concrete slab. Either one sits on the subgrade, the natural or compacted soil.',
        board: {
          title: 'Pavement layers (flexible)',
          lines: [
            'Asphalt surface:        wears, seals, spreads load',
            'Base course:            crushed stone',
            'Subbase:                cheaper granular fill',
            'Subgrade:               the soil, compacted',
            'Load spreads wider at each layer going down',
          ],
        },
      },
      { say: 'A concrete slab is stiff and carries load as a plate, with joints cut in it. Asphalt bends a little and spreads load through its thickness.' },
      { say: 'Water is the great enemy. It softens subgrade and weakens base. So designers drain the layers, seal cracks, and crown the surface to shed rain.' },
      { say: 'Traffic damages pavement, but not equally. Cars barely register. A loaded truck wears a road out. The proof came from a big test in the late 1950s.' },
      {
        say: 'The AASHO Road Test found damage grows roughly with the fourth power of axle load. The standard unit is the 18,000-pound single axle, or one ESAL.',
        board: {
          title: 'The fourth-power rule',
          lines: [
            'Damage factor ≈ (axle load ÷ 18 kip)^4',
            '18 kip single axle = 1 ESAL by definition',
            '36 kip axle:  (36/18)^4 = 16 ESALs',
            '2 kip car axle: (2/18)^4 = 0.00015',
            'Rule of thumb, from the Road Test',
          ],
        },
      },
      {
        check: {
          ask: 'A truck axle carries twice the load of another axle. About how much more damage per pass does it do?',
          replies: ['2 times', '4 times', '8 times', '16 times'],
          right: 3,
          why: 'Twice the load raised to the fourth power is 2⁴ = 16. That is why overloaded trucks, not cars, set a pavement’s life.',
        },
      },
      { say: 'Come over to the testing machine. Nadia has a pavement slab sample under a repeating wheel. We will see load do its work.' },
      {
        lab: {
          title: 'Light wheel, heavy wheel',
          at: 1,
          intro: 'This rig rolls a small wheel across a slab sample thousands of times. Nadia will run it at two loads.',
          steps: [
            { do: 'Run 10,000 passes at the light load', see: 'The surface shows a faint polish. No cracks. The sample could take many times more.' },
            {
              do: 'Double the wheel load and run again',
              ask: 'About how many passes does the heavier wheel need to cause the same damage?',
              replies: ['about half as many', 'about 1/16 as many', 'the same number'],
              right: 1,
              why: 'If damage per pass rises with load to the fourth power, a doubled load does 16 times the damage per pass, so about 1/16 the passes make the same damage.',
            },
            { do: 'Run the heavy load until the slab fails', see: 'Fine hairline cracks join into a pattern like the skin of an alligator. This fatigue cracking is how many flexible pavements wear out.' },
            { do: 'Add water at the cracks and repeat', see: 'Water pumps in and out under each pass, washing out fine material. The cracks widen and potholes start much sooner.' },
          ],
          record: 'In your own words: what does the fourth-power rule say about one heavy truck compared with a car?',
          after: 'Fatigue plus water. That is what you see on a road with potholes. Early repairs are cheap; late ones are not.',
        },
      },
      {
        solve: {
          title: 'Damage of a lighter axle',
          prompt: 'Use the fourth-power rule: damage factor = `(axle load ÷ 18 kip)^4`. What is the damage factor of a 12-kip single axle, in ESALs? Round to two decimals.',
          answer: 0.2,
          tolerance: 0.01,
          unit: 'ESAL',
          hints: [
            '12 ÷ 18 = 0.667, or 2/3.',
            '(2/3)^4 = 16/81.',
          ],
          solution: '12 ÷ 18 = 2/3. Raised to the fourth power: 16 ÷ 81 = 0.1975, about 0.20 ESAL. A 12-kip axle does about a fifth of the damage of an 18-kip one.',
          after: 'Two-thirds of the load gives a fifth of the damage. Small cuts in weight pay off a lot.',
        },
      },
      { pause: 'Questions on pavement before we turn to people? We will keep the same habit: let the physics tell us what to protect.' },
      { say: 'Now the people outside the car. Many of the roughly 40,000 who die each year were walking, biking or on a motorcycle. Design can change that.' },
      {
        say: 'Speed matters most. Energy goes with the square of speed, so 40 mph carries four times the crash energy of 20 mph.',
        board: {
          title: 'Speed and survival',
          lines: [
            'Crash energy ∝ speed²: 40 mph = 4 × the energy of 20',
            'AAA Foundation study of pedestrian crashes:',
            'about 1 in 10 killed at around 23 mph',
            'about 1 in 2 killed at around 42 mph',
          ],
        },
      },
      { say: 'So safer streets slow the drivers by design. Narrower lanes, curb extensions that shorten a crossing, speed humps, and roundabouts all work this way.' },
      {
        say: 'A crossing also has to give walkers time. The MUTCD clearance speed is 3.5 feet per second, and slower where older people or children cross.',
        board: {
          title: 'Crossing time',
          lines: [
            'Time = crossing distance ÷ walking speed',
            'Walking speed 3.5 ft/s (MUTCD); use less for slow walkers',
            '60 ft street:  60 ÷ 3.5 = 17 s',
            'A median or curb extension cuts the distance',
          ],
        },
      },
      {
        solve: {
          title: 'Time to cross',
          prompt: 'A four-lane street is 48 ft curb to curb. At the MUTCD design walking speed of `3.5 ft/s`, how many seconds does a pedestrian need to cross? Round to the nearest tenth.',
          answer: 13.7,
          tolerance: 0.2,
          unit: 's',
          hints: [
            'Time = distance ÷ speed.',
            '48 ÷ 3.5 = 13.7.',
          ],
          solution: 'Time = 48 ft ÷ 3.5 ft/s = 13.7 s. A 6-ft curb extension on each side would cut the crossing to 36 ft and 10.3 s.',
          after: 'Almost fourteen seconds in the open. A refuge island in the middle would cut the exposure in half.',
        },
      },
      {
        check: {
          ask: 'Which change most directly reduces crash severity for people walking across a wide street?',
          replies: ['A wider lane', 'Lower speed and a shorter crossing', 'A brighter billboard', 'More turn lanes'],
          right: 1,
          why: 'Lower speed cuts crash energy and gives drivers time. A shorter crossing means less time exposed. Wider lanes and turn lanes tend to raise speed and lengthen crossings.',
        },
      },
      {
        note: {
          prompt: 'Pick a street you walk or bike. Name one thing that makes it safe or unsafe, and the fix you would try first.',
          example: 'The crossing at Elm is 60 ft with no island and cars come fast. I would add curb extensions and a median refuge to shorten it.',
        },
      },
      { say: 'The best road design is the one where mistakes are survivable. Plan for people being human, then make the road forgive them.' },
    ],
    recap: [
      'A flexible pavement spreads load down through asphalt, base, subbase and subgrade. Water weakens all of it.',
      'Damage per pass goes roughly as (axle load ÷ 18 kip)^4. Heavy trucks, not cars, wear a road out.',
      'Crash energy rises with speed squared, so lower speeds save lives, especially for people on foot.',
      'Crossings are timed at 3.5 ft/s. Narrower roads, curb extensions and medians shorten the crossing and slow traffic.',
    ],
    words: [
      { term: 'flexible pavement', means: 'Asphalt over granular layers; spreads load through its thickness.' },
      { term: 'rigid pavement', means: 'A concrete slab with joints; carries load as a stiff plate.' },
      { term: 'subgrade', means: 'The soil under the pavement.' },
      { term: 'ESAL', means: 'Equivalent single axle load: damage equal to one 18,000-lb axle.' },
      { term: 'fatigue cracking', means: 'Cracks from repeated loading, often in an alligator pattern.' },
      { term: 'curb extension', means: 'A widened curb that shortens a crossing and slows turning cars.' },
    ],
    homework: {
      deed: 'Audit one street block for pavement and for people on foot',
      how: 'Walk a block near you. Photograph two pavement problems (cracks, patches, ruts, potholes, standing water). Measure a crossing by pacing (about 2.5 ft a step), divide by 3.5 ft/s for the time needed. Write three sentences on what you would fix first.',
    },
  },

  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ce303-5',
    title: 'Counting traffic: peak hours, AADT and average speeds',
    minutes: 14,
    goals: [
      'Find the peak hour and the peak hour factor from a 15-minute count',
      'Turn AADT into a directional design hour volume',
      'Tell time-mean speed from space-mean speed and compute both',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In Unit 1 you met flow, speed and density. Now we measure them the way a count crew does, and catch the usual mistakes.',
        board: {
          title: 'Counting Traffic',
          lines: [
            'A count is only as good as how it was taken',
            'The peak hour and the peak hour factor',
            'AADT: the average day of the year',
            'Two kinds of average speed',
          ],
        },
      },
      { say: 'Counts come from people with tally boards, rubber tubes across the road, video cameras and the detectors in the pavement at signals.' },
      {
        say: 'Counts are kept in 15-minute bins. The busiest four bins in a row make the peak hour. Here is one approach on a weekday afternoon.',
        board: {
          title: 'Worked: PM count, one approach',
          lines: [
            '4:30–4:45   410 vehicles',
            '4:45–5:00   480 vehicles',
            '5:00–5:15   520 vehicles',
            '5:15–5:30   430 vehicles',
            'Peak hour volume V = 1,840 vehicles',
          ],
        },
      },
      { say: 'Traffic is not smooth inside that hour. The busiest 15 minutes carried 520 cars. At that pace the road would carry 2,080 in an hour.' },
      {
        say: 'We design for the worst 15 minutes, not the hour’s average. The peak hour factor measures how lumpy the hour is.',
        board: {
          title: 'Peak hour factor (PHF)',
          lines: [
            'PHF = V ÷ (4 × V15)',
            'PHF = 1,840 ÷ (4 × 520) = 0.88',
            'Design flow rate = V ÷ PHF = 2,080 veh/h',
            'Near 1: an even hour. Near 0.7: very peaky',
            'Typical in towns and cities: 0.85 to 0.95',
          ],
        },
      },
      {
        check: {
          ask: 'An hour carried 1,200 vehicles and its busiest 15 minutes carried 400. What is the peak hour factor?',
          replies: ['0.75', '0.33', '1.33', '0.90'],
          right: 0,
          why: 'PHF = 1,200 ÷ (4 × 400) = 1,200 ÷ 1,600 = 0.75. That is a peaky hour, like a school letting out or a factory changing shifts.',
        },
      },
      { say: 'The most common mistake: one 15-minute count times 4, called the hour’s volume. That is a flow rate, and it can overstate the hour by a tenth or more.' },
      {
        say: 'Planners also want the average day of the whole year, AADT. Permanent counters run all year; a short count is adjusted with seasonal factors.',
        board: {
          title: 'AADT and the design hour',
          lines: [
            'AADT: vehicles in a year ÷ 365',
            'Short count × season and weekday factors → AADT',
            'DHV = K × AADT   (K often 8% to 12%)',
            'DDHV = D × DHV   (D: share in the busy direction)',
          ],
        },
      },
      { say: 'Your state’s department of transportation publishes AADT maps for most main roads, free online. A real study starts there.' },
      {
        solve: {
          title: 'Directional design hour volume',
          prompt: 'A road has an AADT of 24,000 vehicles. Its K factor is 10%, and 60% of the peak traffic goes one way (`D = 0.60`). What is the directional design hour volume, in vehicles per hour?',
          answer: 1440,
          tolerance: 5,
          unit: 'veh/h',
          hints: [
            'First the design hour: DHV = K × AADT = 0.10 × 24,000.',
            'DHV is 2,400. Now take 60% of it.',
          ],
          solution: 'DHV = 0.10 × 24,000 = 2,400 veh/h, both ways. DDHV = 0.60 × 2,400 = 1,440 veh/h in the busy direction.',
          after: 'At about 1,800 cars a lane an hour, one lane would be near its limit. Two lanes each way leave room.',
        },
      },
      {
        say: 'Now speed. There are two averages. Time-mean speed averages spot speeds at a point. Space-mean speed comes from travel times over a length.',
        board: {
          title: 'Two average speeds',
          lines: [
            'Time-mean: the average of radar speeds at one spot',
            'Space-mean: length ÷ average travel time',
            'Space-mean = the harmonic mean of the speeds',
            'q = k × u uses the space-mean speed',
            'Space-mean is never more than time-mean',
          ],
        },
      },
      { say: 'Two cars cross one mile, at 30 and at 60 mph. Time-mean is 45. But they take 2 minutes and 1 minute, 1.5 on average: space-mean is 40 mph.' },
      { pause: 'Any questions so far? The peak hour factor and the two speeds trip up even working engineers, so ask now.' },
      { say: 'Come to the demonstration table. It has a model street with a counter and a clock. We will run a rush hour and count it in bins.' },
      {
        lab: {
          title: 'Counting a model rush hour',
          at: 0,
          intro: 'The model street runs one hour in a few minutes. The counter keeps four 15-minute bins. Watch the display and keep the tally.',
          steps: [
            { do: 'Start the model rush hour', see: 'Little cars stream past the counter. The four bins fill: 210, 260, 300 and 230 vehicles.' },
            {
              do: 'Add up the four bins',
              ask: 'What is the hour’s volume?',
              replies: ['1,000 vehicles', '1,200 vehicles', '300 vehicles', '4,000 vehicles'],
              right: 0,
              why: '210 + 260 + 300 + 230 = 1,000 vehicles. The 1,200 is the busiest bin times four, which is a flow rate, not the hour.',
            },
            {
              do: 'Find the busiest bin and the PHF',
              ask: 'What is the peak hour factor?',
              replies: ['0.83', '0.92', '1.20', '0.75'],
              right: 0,
              why: 'PHF = 1,000 ÷ (4 × 300) = 1,000 ÷ 1,200 = 0.83. A fairly peaky hour.',
            },
            { do: 'Stop the counter for 2 minutes in the busy bin', see: 'The busiest bin now reads 260, not 300. A missed stretch flattens the peak and hides the worst of it. Real crews log every gap in their notes.' },
          ],
          record: 'In your own words: why do we design for the busiest 15 minutes, not the whole hour?',
          after: 'Every count you will ever read was taken like that. Ask how it was taken before you trust it.',
        },
      },
      {
        check: {
          ask: 'A radar gun at one spot reads 30, 40 and 60 mph, and you average the readings. Which speed have you found?',
          replies: ['Space-mean speed', 'Time-mean speed', 'Free-flow speed', 'Design speed'],
          right: 1,
          why: 'Spot speeds averaged at one point give time-mean speed. Space-mean speed needs travel times over a length of road.',
        },
      },
      {
        solve: {
          title: 'Space-mean speed',
          prompt: 'Three cars cross a 0.5-mile segment, at 30, 40 and 60 mph. What is the space-mean speed, in mph?',
          answer: 40,
          tolerance: 0.5,
          unit: 'mph',
          hints: [
            'Find each car’s travel time: 0.5 mile ÷ speed, in hours or minutes.',
            'The times are 1, 0.75 and 0.5 minutes. Average them, then divide 0.5 mile by that time.',
          ],
          solution: 'Times: 0.5 ÷ 30 h = 1 min, 0.5 ÷ 40 h = 0.75 min, 0.5 ÷ 60 h = 0.5 min. Average 0.75 min = 0.0125 h. Space-mean = 0.5 ÷ 0.0125 = 40 mph. The time-mean is 43.3 mph.',
          after: 'Forty, less than the plain average of 43.3. The slow car spends more time on the road, so it weighs more.',
        },
      },
      { say: 'Check your own count: the bins should add to the hour, a PHF should sit between about 0.7 and 1, and space-mean speed should be under time-mean.' },
      {
        note: {
          prompt: 'In your own words: what is the peak hour factor, and why does it matter when you design a road?',
          example: 'PHF is the hour’s volume over four times the busiest 15 minutes. We design for that busy 15 minutes, so a low PHF means a bigger design flow.',
        },
      },
    ],
    recap: [
      'Counts are kept in 15-minute bins. PHF = V ÷ (4 × V15), and the design flow rate is V ÷ PHF.',
      'A 15-minute count times four is a flow rate, not an hour’s volume. Do not mix the two.',
      'AADT is the average day of the year. DHV = K × AADT, and DDHV = D × DHV for the busy direction.',
      'Time-mean speed averages spot speeds; space-mean speed uses travel times and is never higher.',
    ],
    words: [
      { term: 'peak hour', means: 'The busiest four 15-minute bins in a row.' },
      { term: 'peak hour factor (PHF)', means: 'The hour’s volume ÷ four times its busiest 15 minutes.' },
      { term: 'AADT', means: 'Annual average daily traffic: a year’s vehicles divided by 365.' },
      { term: 'K factor', means: 'The share of AADT in the design hour, often 8% to 12%.' },
      { term: 'D factor', means: 'The share of the design hour in the busier direction.' },
      { term: 'time-mean speed', means: 'The average of spot speeds measured at one point.' },
      { term: 'space-mean speed', means: 'Length ÷ average travel time; the harmonic mean of the speeds.' },
    ],
    homework: {
      deed: 'Count one approach for an hour in 15-minute bins and find its PHF',
      how: '1. Pick a busy street near you and a weekday 4:30 to 5:30 PM, or a school-time morning hour. 2. Stand on the sidewalk well back from the curb, never in the road, and count one direction with a free tally app or paper, starting a new bin every 15 minutes. 3. Add the bins, find the busiest one and work out the PHF. 4. Look up the road’s AADT on your state DOT’s traffic count map and compare. 5. Keep your tally sheet and a one-paragraph note together.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ce303-6',
    title: 'Grades, superelevation and checking a curve',
    minutes: 14,
    goals: [
      'Compute stopping sight distance on an upgrade and a downgrade',
      'Find the superelevation a curve needs for its speed and radius',
      'Turn rod readings into a grade and catch the common slips',
    ],
    steps: [
      {
        say: 'Unit 1 gave you stopping distance and curve radius on flat ground. Real roads climb, fall and bank. Today we add all three and check our work.',
        board: {
          title: 'Curves and Grades, for Real',
          lines: [
            'Stopping sight distance on a grade',
            'Superelevation: how much bank a curve needs',
            'Rod readings to grades on the survey line',
            'The slips that put a curve in the wrong place',
          ],
        },
      },
      {
        say: 'On a grade we write braking with G, the grade as a decimal. Uphill helps you stop, so we add it. Downhill fights you, so we subtract it.',
        board: {
          title: 'SSD on a grade',
          lines: [
            'Braking = V² ÷ (30 × (a ÷ 32.2 ± G))',
            'a ÷ 32.2 = 11.2 ÷ 32.2 = 0.348',
            'G as a decimal: + uphill, − downhill',
            'Reaction is unchanged: 1.47 × V × t',
          ],
        },
      },
      { say: 'Notice the reaction part never changes with grade. The car rolls at full speed while the driver reacts; gravity only matters once braking starts.' },
      { say: 'Unit 1’s figure: 60 mph on a 6 percent downgrade. Braking is 3,600 ÷ (30 × 0.288), about 417 feet. Add 220 of reaction: 637 feet.' },
      {
        check: {
          ask: 'Same speed, same driver. Where is the stopping sight distance longest?',
          replies: ['On a 5% upgrade', 'On level ground', 'On a 5% downgrade', 'It is the same on all three'],
          right: 2,
          why: 'Downhill, gravity keeps pulling the car on, so braking takes longer. Uphill, gravity helps the brakes. Steep downgrades need the most sight distance.',
        },
      },
      {
        solve: {
          title: 'SSD on an upgrade',
          prompt: 'Find the stopping sight distance at `V = 50 mph` on a 4% upgrade, with `t = 2.5 s`. Use reaction = 1.47 × V × t and braking = V² ÷ (30 × (0.348 + G)). Give feet.',
          answer: 399,
          tolerance: 4,
          unit: 'ft',
          hints: [
            'Reaction = 1.47 × 50 × 2.5 = 183.75 ft.',
            'Braking = 2,500 ÷ (30 × 0.388) = 2,500 ÷ 11.64. Add the two.',
          ],
          solution: 'Reaction: 1.47 × 50 × 2.5 = 183.8 ft. Braking: 2,500 ÷ (30 × (0.348 + 0.04)) = 2,500 ÷ 11.64 = 214.8 ft. SSD = 398.6, about 399 ft. On the level it would be about 423 ft.',
          after: 'About 25 feet shorter than on the level. The hill does a little of the braking for you.',
        },
      },
      {
        say: 'Unit 1 found a radius from bank and friction. On the job it often runs the other way: the land fixes the radius, and you find the bank it needs.',
        board: {
          title: 'Superelevation',
          lines: [
            'e + f = V² ÷ (15 × R)',
            'So the bank: e = V² ÷ (15R) − f',
            'f falls as speed rises: about 0.14 at 50 mph',
            'Caps: 8% is common; 4% to 6% in town',
          ],
        },
      },
      { say: 'Work 50 mph on a 1,000-foot radius. V² over 15R is 2,500 over 15,000, which is 0.167. Take away f of 0.14 and the bank is 0.027, about 2.7 percent.' },
      { say: 'On a 24-foot road banked 2.7 percent, the outer edge sits about 0.65 feet above the inner edge. The crew builds it from that number.' },
      { say: 'AASHTO’s Green Book holds the tables of friction and bank by speed and radius. Design offices work from those tables, not the formula alone.' },
      {
        solve: {
          title: 'Bank for a curve',
          prompt: 'A curve has a radius `R = 700 ft` and a design speed of `45 mph`. The side friction factor is `f = 0.15`. What superelevation does it need, in percent?',
          answer: 4.3,
          tolerance: 0.15,
          unit: 'percent',
          hints: [
            'Compute V² ÷ (15R) = 2,025 ÷ 10,500.',
            'That is 0.193. Subtract f = 0.15 and turn the decimal into a percent.',
          ],
          solution: 'V² ÷ (15R) = 2,025 ÷ (15 × 700) = 2,025 ÷ 10,500 = 0.193. e = 0.193 − 0.15 = 0.043, or 4.3%. That is under an 8% cap, so the curve works at 45 mph.',
          after: 'Four point three percent: a gentle bank you would barely notice from the driver’s seat.',
        },
      },
      {
        check: {
          ask: 'Your bank for a curve comes out at 14%. What should you do first?',
          replies: ['Build it at 14%', 'Check the arithmetic; if it holds, use a bigger radius or a lower speed', 'Build it flat and post a sign', 'Raise f until e comes out to zero'],
          right: 1,
          why: 'Fourteen percent is past every state’s cap. First check units and arithmetic. If it is right, the curve is too sharp for that speed.',
        },
      },
      { say: 'The common slips: degrees left in a formula that wants radians, a grade typed as 6 instead of 0.06, and stations added as plain numbers.' },
      {
        say: 'Engineers carry a few numbers in their heads to catch slips. If your stopping distance at 60 mph comes out at 57 feet, something went wrong.',
        board: {
          title: 'Checking your work',
          lines: [
            'Units: mph, ft/s, ft, and grades as decimals',
            'Size: SSD at 60 mph is about 570 ft, not 57',
            'Sign: a downgrade makes SSD longer, never shorter',
            'Stations: 12+00 − 268 ft = 9+32',
            'Redo one number a second way',
          ],
        },
      },
      { pause: 'Any questions so far? Ask about the grade’s sign if it is not clear yet. It is the slip I see most often.' },
      { say: 'Come to the survey line. Ezra will take rod readings on a slope, and you will turn them into a grade, as a field crew does.' },
      {
        lab: {
          title: 'A grade from two rod readings',
          at: 2,
          intro: 'Ezra has the level set up between two stakes 200 feet apart along the line. We read the rod on each stake and find the grade.',
          steps: [
            { do: 'Read the rod on the near stake', see: 'At station 0+00 the rod reads 3.42 ft. A small reading means the ground is high, close under the level’s line of sight.' },
            { do: 'Read the rod on the far stake', see: 'At station 2+00 the rod reads 9.82 ft. The ground there lies farther below the line of sight.' },
            {
              do: 'Work out the grade',
              ask: 'The ground fell 9.82 − 3.42 = 6.40 ft over 200 ft. What is the grade going forward?',
              replies: ['−3.2%', '+3.2%', '−6.4%', '−0.032%'],
              right: 0,
              why: 'Grade = rise ÷ run = −6.40 ÷ 200 = −0.032, which is −3.2%. A bigger rod reading means lower ground, so it is a downgrade.',
            },
            { do: 'Swap the two readings in your notes', see: 'Now the grade comes out +3.2%. One swapped number turns a downhill into an uphill. That is why crews check every reading against a sketch.' },
          ],
          record: 'In your own words: why does a larger rod reading mean lower ground?',
          after: 'Every grade on a plan sheet began like that: two readings and a subtraction, checked twice.',
        },
      },
      {
        explain: {
          ask: 'Explain why a 6% downgrade needs more stopping sight distance than level ground.',
          look: ['gravity', 'braking', 'longer', 'downhill'],
          model: 'Going downhill, part of the car’s weight pulls it forward, so the brakes fight gravity as well as speed. Braking distance gets longer while reaction distance stays the same, so drivers need to see farther.',
        },
      },
      { say: 'Next time we time a whole signal from scratch. Bring today’s habit with you: units, size and sign, every time.' },
    ],
    recap: [
      'On a grade, braking = V² ÷ (30 × (0.348 ± G)): add an upgrade, subtract a downgrade. Reaction is unchanged.',
      'The bank a curve needs is e = V² ÷ (15R) − f. States cap it: 8% is common (12% at most, never where snow and ice are common), 4% to 6% in town.',
      'A grade from rod readings is the change in reading over the distance; a larger reading means lower ground.',
      'Check units, size and sign, and redo one key number a second way before anyone else sees it.',
    ],
    words: [
      { term: 'grade', means: 'Rise over run, as a percent: +4% climbs 4 ft in 100 ft.' },
      { term: 'superelevation', means: 'The bank of a road around a curve, e, as a decimal or percent.' },
      { term: 'side friction factor', means: 'f: the share of sideways force tires are counted on to carry.' },
      { term: 'rod reading', means: 'The number read on the leveling rod through the level.' },
      { term: 'sanity check', means: 'A quick test that a result has the right size, sign and units.' },
    ],
    homework: {
      deed: 'Find a real grade and a real curve, and run the numbers on each',
      how: '1. In a free map tool with elevations (Google Earth’s elevation profile, or a topographic map), find a road hill near you. Read the heights at two points and the distance between them, and compute the grade. 2. Find a curve on the same map, estimate its radius from the measuring tool, and note its speed limit. 3. Compute the stopping sight distance on that grade and the bank the curve would need with f = 0.15. 4. Write a half page with each number, how you checked it, and anything that surprised you.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ce303-7',
    title: 'Timing a signal from start to finish',
    minutes: 14,
    goals: [
      'Compute yellow and all-red times for each approach',
      'Set a cycle length that serves cars and people walking',
      'Split the green and check each movement’s volume-to-capacity ratio',
    ],
    steps: [
      {
        say: 'Unit 1 gave you each piece. Today you time a whole two-phase signal, the way a city traffic engineer does when a new one is switched on.',
        board: {
          title: 'Timing a Signal, Start to Finish',
          lines: [
            'Yellow and all-red for each approach',
            'A cycle length from Webster',
            'Minimum green for people walking',
            'Green splits, capacity and v/c',
          ],
        },
      },
      { say: 'Timing comes after a warrant study shows a signal is justified. The MUTCD lists nine warrants, and traffic volume is the usual one.' },
      {
        say: 'The case: Main Street meets Oak Avenue. Critical lane means the busiest lane of each phase. Lost time is about 4 seconds each phase.',
        board: {
          title: 'The case: Main and Oak',
          lines: [
            'Main: 35 mph, 48 ft wide, critical lane 560 veh/h',
            'Oak: 30 mph, 36 ft wide, critical lane 380 veh/h',
            'Saturation flow s = 1,900 veh/h per lane',
            'Lost time L = 4 s a phase, 8 s a cycle',
          ],
        },
      },
      {
        say: 'Main’s drivers get Main’s yellow. Their all-red uses the width they must cross, which is Oak’s 36 feet, plus a 20-foot car.',
        board: {
          title: 'Clearance times',
          lines: [
            'Main yellow: 1.0 + 51.3 ÷ 20 = 3.6 s',
            'Main all-red: (36 + 20) ÷ 51.3 = 1.1 s',
            'Oak yellow: 1.0 + 44 ÷ 20 = 3.2 s',
            'Oak all-red: (48 + 20) ÷ 44 = 1.5 s',
          ],
        },
      },
      {
        check: {
          ask: 'Why does Oak’s all-red come out longer than Main’s?',
          replies: ['Oak drivers cross the wider street, Main, at a lower speed', 'Oak has more traffic', 'Side streets always get longer all-reds', 'Oak’s yellow is shorter'],
          right: 0,
          why: 'All-red = (width crossed + car length) ÷ speed. Oak drivers cross 48 ft of Main at 44 ft/s; Main drivers cross only 36 ft of Oak, faster.',
        },
      },
      { say: 'Now the cycle. Main’s y is 560 ÷ 1,900 = 0.295. Oak’s is 380 ÷ 1,900 = 0.200. Add them: Y = 0.495.' },
      {
        solve: {
          title: 'Webster cycle for Main and Oak',
          prompt: 'With `L = 8 s` and `Y = 0.495`, use Webster’s formula C = (1.5L + 5) ÷ (1 − Y). What cycle length results, in seconds? Round to the nearest second.',
          answer: 34,
          tolerance: 0.5,
          unit: 's',
          hints: [
            'The top: 1.5 × 8 + 5 = 17.',
            'The bottom: 1 − 0.495 = 0.505. Divide.',
          ],
          solution: 'C = (1.5 × 8 + 5) ÷ (1 − 0.495) = 17 ÷ 0.505 = 33.7, which rounds to 34 s.',
          after: 'Thirty-four seconds works for cars. Now we check the people on foot.',
        },
      },
      {
        say: 'Here is the catch. A person crossing Main walks with Oak’s green. They need a walk signal and time to finish crossing at 3.5 feet a second.',
        board: {
          title: 'People walking set a floor',
          lines: [
            'Walk: at least 7 s (the MUTCD allows 4 s on quiet streets)',
            'Clearance: crosswalk length ÷ 3.5 ft/s',
            'Crossing Main: 48 ÷ 3.5 = 13.7 s',
            'Oak’s phase must cover about 7 + 14 = 21 s',
          ],
        },
      },
      { say: 'In a 34-second cycle Oak would get only about 10 seconds of green. Nobody on foot could cross Main safely. The cycle must grow.' },
      { say: 'So we choose 60 seconds. Green to share is 60 minus 8, or 52. Split by y: Main gets about 31 seconds, Oak about 21. Both walkers are served.' },
      {
        say: 'Last, check capacity. Each lane’s capacity is saturation flow times its share of green. Equal v/c ratios mean the split is balanced.',
        board: {
          title: 'Capacity and v/c',
          lines: [
            'Main capacity = 1,900 × 31 ÷ 60 = 982 veh/h',
            'Main v/c = 560 ÷ 982 = 0.57',
            'Oak capacity = 1,900 × 21 ÷ 60 = 665 veh/h',
            'Oak v/c = 380 ÷ 665 = 0.57',
          ],
        },
      },
      {
        solve: {
          title: 'Capacity with more green',
          prompt: 'Suppose Main gets `g = 34 s` of green in a `C = 60 s` cycle. With saturation flow `s = 1,900 veh/h`, what is the lane’s capacity, in vehicles per hour?',
          answer: 1077,
          tolerance: 3,
          unit: 'veh/h',
          hints: [
            'Capacity = s × g ÷ C.',
            '1,900 × 34 ÷ 60.',
          ],
          solution: 'Capacity = 1,900 × 34 ÷ 60 = 64,600 ÷ 60 = 1,077 veh/h. With 560 arriving, v/c = 0.52.',
          after: 'Every second of green you give one phase comes out of another. That trade is the whole art of timing.',
        },
      },
      {
        check: {
          ask: 'A lane’s v/c ratio is 1.15 in the peak. What does that mean?',
          replies: ['The lane has 15% spare room', 'Demand is over capacity, so the queue grows each cycle', 'The yellow is 15% too short', 'The lane is at level of service A'],
          right: 1,
          why: 'Above 1, more cars arrive than the green can serve. The queue builds cycle after cycle until the peak ends. Retiming or more lanes are the fixes.',
        },
      },
      { say: 'Slips to catch: adding all the lanes instead of using the critical lane, forgetting turning traffic, and leaving out the walkers’ minimum.' },
      { pause: 'Any questions so far? We have timed a whole signal. Ask about any step before we move on.' },
      { say: 'The rule book for signals and signs is the MUTCD, from the Federal Highway Administration. Many states add a supplement, so check yours.' },
      {
        note: {
          prompt: 'List, in order, the steps you would follow to time a new two-phase signal.',
          example: 'Clearances for each approach, critical flow ratios, Webster’s cycle, the walkers’ minimum, raise the cycle if needed, split the green, check v/c.',
        },
      },
      { say: 'Next lesson we work pavement loads and crash rates, and how to check them before anyone else does.' },
    ],
    recap: [
      'Yellow = 1.0 + v ÷ 20 on a level road; all-red = (width crossed + 20 ft) ÷ v.',
      'Webster gives a first cycle, but walk time plus crossing at 3.5 ft/s often sets a longer one.',
      'Share the green by each phase’s y. Capacity = s × g ÷ C, and v/c over 1 means a growing queue.',
      'Use the critical lane, count the turns, and never drop the walkers’ minimum.',
    ],
    words: [
      { term: 'critical lane', means: 'The busiest lane of a phase; it decides the green that phase needs.' },
      { term: 'all-red', means: 'A short interval when every approach is red, so the box can clear.' },
      { term: 'pedestrian clearance', means: 'Time to finish crossing at 3.5 ft/s after the walk ends, shown mostly as flashing don’t-walk.' },
      { term: 'v/c ratio', means: 'Volume over capacity; over 1 means demand exceeds what the green serves.' },
      { term: 'MUTCD', means: 'The Manual on Uniform Traffic Control Devices, the U.S. rule book for signs and signals.' },
      { term: 'signal warrant', means: 'A test in the MUTCD that shows a signal may be justified.' },
    ],
    homework: {
      deed: 'Time one real signal’s cycle and walk phase, and check the crossing',
      how: '1. Choose a signalized intersection you can watch from the sidewalk. 2. With a phone stopwatch, time three full cycles (start of one green to the next) and average them. 3. For one crossing, time the walk, and the clearance from the start of the flashing don’t-walk until cross traffic gets its green. 4. Pace the crosswalk (about 2.5 ft a step) while crossing legally on the walk signal, or measure it on a map, and divide by 3.5 ft/s. 5. Write a half page: is the clearance long enough by the 3.5 ft/s rule? Keep your timings with it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ce303-8',
    title: 'Pavement loads and crash rates, checked twice',
    minutes: 14,
    goals: [
      'Add up the design ESALs a pavement must carry',
      'Compute crash rates for a segment and an intersection',
      'Check a calculation sheet and find the errors in it',
    ],
    steps: [
      {
        say: 'Two numbers drive many road budgets: how many heavy loads a pavement must carry, and how often a spot has crashes. Today we compute both.',
        board: {
          title: 'Numbers Others Will Rely On',
          lines: [
            'ESALs: the traffic a pavement must carry',
            'Crash rates: is this spot worse than most?',
            'A checklist for your own work',
          ],
        },
      },
      { say: 'Unit 1 gave you the fourth-power rule: damage goes as load over 18 kips, to the fourth. Designers turn each kind of vehicle into ESALs.' },
      {
        say: 'A car barely counts. A loaded truck counts thousands of times more. So designers count trucks carefully and cars only roughly.',
        board: {
          title: 'Design ESALs',
          lines: [
            'Daily ESALs = Σ (vehicles a day × ESAL factor)',
            'Car: about 0.0003. Loaded truck: about 1 or more',
            'Design ESALs = daily ESALs × 365 × years',
            'With traffic growth, use a growth factor',
          ],
        },
      },
      { say: 'An empty truck counts for little. A fully loaded five-axle truck counts for roughly one to two ESALs on an asphalt road.' },
      { say: 'Worked: 300 trucks a day at 1.2 ESALs each is 360 a day. Over 20 years with no growth, 360 × 365 × 20 is about 2.6 million ESALs.' },
      {
        solve: {
          title: 'Design ESALs for a county road',
          prompt: 'A road carries 10,000 cars a day at `0.0003` ESAL each and 400 trucks a day at `1.1` ESAL each. Ignoring growth, how many design ESALs will it carry in 20 years? Give the answer in millions.',
          answer: 3.23,
          tolerance: 0.03,
          unit: 'million ESALs',
          hints: [
            'Daily: cars 10,000 × 0.0003 = 3; trucks 400 × 1.1 = 440.',
            'Daily total 443. Multiply by 365 and by 20, then divide by a million.',
          ],
          solution: 'Daily ESALs = 3 + 440 = 443. Design ESALs = 443 × 365 × 20 = 3,233,900, about 3.23 million.',
          after: 'Three point two million: the number the pavement designer will size the layers for.',
        },
      },
      { say: 'The designer then picks the layer thicknesses for that total, with AASHTO’s method or the state’s own. A wrong ESAL count means a wrong pavement.' },
      {
        check: {
          ask: 'On that road, about what share of the pavement damage comes from the cars?',
          replies: ['About half', 'Under 1%', 'About 25%', 'About 90%'],
          right: 1,
          why: 'Cars give 3 ESALs a day, trucks 440. Cars are 3 ÷ 443, under 1%, even though they are 96% of the vehicles.',
        },
      },
      {
        say: 'Now crashes. A count alone misleads: a busy road has more crashes just from more traffic. So we divide by exposure, the traffic that passed.',
        board: {
          title: 'Crash rates',
          lines: [
            'Segment: crashes × 10⁸ ÷ (365 × years × AADT × miles)',
            '   → crashes per 100 million vehicle miles',
            'Intersection: crashes × 10⁶ ÷ (365 × years × ADT in)',
            '   → crashes per million entering vehicles',
          ],
        },
      },
      { say: 'Worked: an intersection had 12 crashes in 3 years, with 20,000 vehicles entering a day. Rate = 12 million ÷ (365 × 3 × 20,000), about 0.55.' },
      {
        solve: {
          title: 'Crash rate on a segment',
          prompt: 'A 2-mile segment had 18 crashes in 3 years, with an AADT of 15,000. What is its crash rate, in crashes per 100 million vehicle miles?',
          answer: 54.8,
          tolerance: 0.5,
          unit: 'per 100 million veh-mi',
          hints: [
            'Vehicle miles: 365 × 3 × 15,000 × 2 = 32,850,000.',
            'Rate = 18 × 100,000,000 ÷ 32,850,000.',
          ],
          solution: 'Vehicle miles = 365 × 3 × 15,000 × 2 = 32.85 million. Rate = 18 × 10⁸ ÷ 32,850,000 = 54.8 crashes per 100 million vehicle miles.',
          after: 'A rate alone says little. Compare it with your state’s average for roads like this one.',
        },
      },
      { say: 'Crash data come from police reports, kept by state agencies. Minor crashes are undercounted, and one bad year can mislead. Use three to five years.' },
      {
        check: {
          ask: 'Intersection A had 10 crashes and B had 6 in the same 3 years. A carries 40,000 entering vehicles a day, B 10,000. Which has the higher rate?',
          replies: ['A', 'B', 'They are equal', 'It cannot be told without speeds'],
          right: 1,
          why: 'A: 10 × 10⁶ ÷ (365 × 3 × 40,000) = 0.23. B: 6 × 10⁶ ÷ (365 × 3 × 10,000) = 0.55. B has fewer crashes but more than twice the rate.',
        },
      },
      {
        say: 'Here is the checklist I use. In design offices a second engineer checks every calculation before it goes out. Check yourself first.',
        board: {
          title: 'Check before you send',
          lines: [
            'Units: per million, or per 100 million?',
            'Size: compare with a value you know',
            'Exposure: AADT, years and miles all in',
            'Redo one number another way',
            'Then a second person checks the sheet',
          ],
        },
      },
      { pause: 'Any questions so far? Exposure is the idea to hold on to. Ask about it now if it is cloudy.' },
      { say: 'Come to the demonstration table. A junior analyst’s crash sheet is open on the slate. We will find what a careless reader would miss.' },
      {
        lab: {
          title: 'Checking a crash rate sheet',
          at: 0,
          intro: 'Three intersections, three rates, due at the city tomorrow. We check each row before it goes out.',
          steps: [
            { do: 'Check the first row', see: 'Elm and 3rd: 9 crashes, 3 years, 15,000 entering a day, rate 0.55. 9 × 10⁶ ÷ (365 × 3 × 15,000) is 0.55. It checks.' },
            {
              do: 'Check the second row',
              ask: 'Pine and 5th: 6 crashes, 3 years, 12,000 a day, rate 0.00000046. What went wrong?',
              replies: ['The million was left off the top', 'Too many years were used', 'The crashes were counted twice', 'Nothing is wrong'],
              right: 0,
              why: '6 ÷ (365 × 3 × 12,000) = 0.00000046. Times a million it is 0.46 per million entering vehicles. The sheet forgot the 10⁶.',
            },
            {
              do: 'Check the third row',
              ask: 'Oak and Main: 8 crashes in 1 year, 18,000 a day, rate 0.41. Is it right?',
              replies: ['Yes', 'No: it used 3 years; the true rate is 1.22', 'No: it should read 4.1', 'No: a rate cannot be under 1'],
              right: 1,
              why: 'With 1 year, 8 × 10⁶ ÷ (365 × 18,000) = 1.22. The analyst used 3 years out of habit. This corner now tops the list.',
            },
            { do: 'Fix the sheet and sort it again', see: 'Oak and Main moves to the top. One wrong year would have sent the safety money to the wrong corner.' },
          ],
          record: 'In your own words: which check on the board would have caught each mistake?',
          after: 'That is why we check. A wrong number does not look wrong. It looks exactly like a right one.',
        },
      },
      {
        explain: {
          ask: 'Explain why we pick sites for safety work by crash rate, not just by crash count.',
          look: ['exposure', 'traffic', 'rate', 'compare'],
          model: 'A busy road has more crashes just because more vehicles use it. Dividing by exposure, the vehicles or vehicle miles, gives a rate that can be compared fairly between a busy spot and a quiet one.',
        },
      },
      { say: 'That ends Practice. Next unit you go to work: real requests, the tools of the trade, and reports that people act on.' },
    ],
    recap: [
      'Design ESALs = Σ(vehicles × ESAL factor) × 365 × years. Trucks do almost all the damage.',
      'Segment rate = crashes × 10⁸ ÷ (365 × years × AADT × miles), per 100 million vehicle miles.',
      'Intersection rate = crashes × 10⁶ ÷ (365 × years × entering ADT), per million entering vehicles.',
      'Check units, size and exposure, redo one number another way, then have someone else check.',
    ],
    words: [
      { term: 'ESAL factor', means: 'How many 18-kip single axles one pass of a vehicle equals in damage.' },
      { term: 'design ESALs', means: 'The total ESALs a pavement is designed to carry over its life.' },
      { term: 'exposure', means: 'How much traffic passed: vehicles or vehicle miles, the bottom of a rate.' },
      { term: 'crash rate', means: 'Crashes divided by exposure, so busy and quiet sites can be compared.' },
      { term: 'vehicle miles traveled', means: 'Vehicles times the miles each drove, often written VMT.' },
    ],
    homework: {
      deed: 'Compute a crash rate for one real intersection from public data',
      how: '1. Find your state’s public crash data dashboard or query tool (search your state DOT and “crash data”). 2. Pick one intersection you know and note the crashes for the last three full years. 3. Estimate the entering traffic by adding the AADTs of its approaches from the state’s count map and dividing by two. 4. Compute the rate per million entering vehicles. 5. Write how you checked it and keep the numbers in one file.',
    },
  },
  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ce303-9',
    title: 'On the job: a traffic impact study for a new store',
    minutes: 14,
    goals: [
      'Follow the five steps of a traffic impact study',
      'Estimate a new building’s trips, less the pass-by trips',
      'Tell a manager the findings in a short, honest email',
    ],
    steps: [
      {
        say: 'Welcome to the job. A developer wants to build a grocery store on a busy corner, and the city will not grant a permit without a traffic impact study.',
        board: {
          title: 'A Traffic Impact Study',
          lines: [
            'Who asks: the city, before it grants a permit',
            'Who pays: usually the developer',
            'Count, forecast, analyze, fix, report',
            'You work for the public’s safety either way',
          ],
        },
      },
      { say: 'Your manager’s email: a 40,000 square foot grocery store near Main and Oak. Study the evening peak in the opening year, with and without it.' },
      {
        say: 'Every traffic impact study follows the same steps. The city’s own guidelines say which intersections, hours and years to study.',
        board: {
          title: 'The steps of a study',
          lines: [
            '1. Count today’s traffic at nearby intersections',
            '2. Grow it to the opening year: the no-build case',
            '3. Add the new trips: the build case',
            '4. Analyze both: delay, LOS, queues',
            '5. Propose fixes and write the report',
          ],
        },
      },
      {
        say: 'How many trips will the store make? Engineers use ITE’s Trip Generation Manual, built from counts at real stores. Use its current edition.',
        board: {
          title: 'Trip generation',
          lines: [
            'Trips = rate × size (in 1,000 sq ft)',
            'Rates come from ITE’s Trip Generation Manual',
            'Example rate: 9 trips per 1,000 sq ft, PM peak',
            '40 × 9 = 360 trips in the peak hour',
          ],
        },
      },
      { say: 'Not every trip is new. Many shoppers stop on the way home and were already driving past. Those pass-by trips add turns, not new cars on the road.' },
      { say: 'For grocery stores the pass-by share is often around a third. Take 120 of the 360 as pass-by, and 240 are new trips, about half in and half out.' },
      {
        solve: {
          title: 'New trips for a pharmacy',
          prompt: 'A 15,000 sq ft pharmacy is planned. Use a rate of 10 trips per 1,000 sq ft in the PM peak hour, and a pass-by share of 40%. How many NEW trips does it add in the peak hour?',
          answer: 90,
          unit: 'trips',
          hints: [
            'Total trips: 15 × 10 = 150.',
            'Pass-by is 40%, so new trips are 60% of 150.',
          ],
          solution: 'Total = 15 × 10 = 150 trips. Pass-by = 0.40 × 150 = 60. New trips = 150 − 60 = 90 in the peak hour, about 45 in and 45 out.',
          after: 'Ninety new trips: about one more car every 40 seconds at the busiest hour.',
        },
      },
      {
        check: {
          ask: 'Why are pass-by trips taken out before the new traffic is added to the streets?',
          replies: ['They were already on the road, so they add turns but not new cars', 'They never really happen', 'They only happen on weekends', 'The developer asks for it'],
          right: 0,
          why: 'A pass-by shopper was driving past anyway. They do turn in and out at the driveway, but they are not new cars on the nearby roads.',
        },
      },
      { say: 'Next, distribution: where the new trips come from. Look at where people live and at the main roads. Say 60 percent from the north, 40 from the east.' },
      {
        say: 'Then you load the volumes into software. Synchro, HCS and Vistro are the common names. All of them apply the Highway Capacity Manual.',
        board: {
          title: 'Analysis tools',
          lines: [
            'Synchro, HCS and Vistro: signal and delay software',
            'All apply the Highway Capacity Manual’s methods',
            'Compare no-build with build',
            'Look at delay, LOS, v/c and the longest queues',
          ],
        },
      },
      { say: 'Our result: Main and Oak goes from LOS C to LOS D with the store, and the left-turn queue into the driveway backs into the through lane.' },
      { say: 'So we propose fixes: a left-turn lane long enough for the queue, and a retimed signal. The developer usually builds or pays for them.' },
      {
        check: {
          ask: 'The developer asks you to leave the queue finding out of the report. What do you do?',
          replies: ['Leave it out, since the developer pays', 'Keep it, explain it plainly, and tell your manager', 'Hide it in an appendix', 'Round the queue down until it fits'],
          right: 1,
          why: 'Engineers’ codes of ethics put the public’s safety first. A queue into a through lane is a crash risk. Report it honestly and raise it with your manager.',
        },
      },
      { pause: 'Any questions so far? Trip generation and pass-by are where most first studies go wrong, so ask now.' },
      { say: 'Last, you tell your manager. The full report comes later, but the manager needs the headline today, in a short email.' },
      {
        code: {
          title: 'An email to your manager',
          kind: 'write',
          prompt: 'Write an email of 80 to 160 words to your manager about the grocery store study. Give the trips, the change in level of service, the queue problem and the fix you recommend, and say when the report will come.',
          starter: 'Hi, the store is fine and traffic will be OK.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'In three to seven paragraphs', paragraphs: [3, 7] },
            { name: 'Gives the trips: 360 or 240', uses: '360|240' },
            { name: 'Names the level of service', uses: 'LOS|level of service', flags: 'i' },
            { name: 'Recommends a turn lane', uses: 'turn lane', flags: 'i' },
            { name: 'Says when the report comes', uses: 'report', flags: 'i' },
            { name: 'Makes no empty promise', lacks: 'guarantee|no problem|\\bfine\\b', flags: 'i' },
          ],
          hints: [
            'Start with the trips: how many in the peak hour, and how many are new.',
            'Then the finding: LOS before and after, and the queue into the through lane.',
            'Close with the fix you recommend and the day the report will be ready.',
          ],
          solution: 'Hi Jordan,\n\nI finished the first pass on the grocery store near Main and Oak. Using ITE rates, the 40,000 sq ft store makes about 360 trips in the PM peak hour, and about 240 of them are new once pass-by shoppers are taken out.\n\nWith the store, Main and Oak drops from LOS C to LOS D. The bigger worry is the left-turn queue into the driveway, which backs into the through lane at the peak.\n\nI recommend a left-turn lane long enough for that queue and a retimed signal. I will have the full report and the software files to you by Friday.\n\nThanks,\nSam',
          review: 'Look for the real numbers, the honest worry about the queue, a clear fix, and a date. A manager should be able to act on it in a minute.',
          after: 'That is an email a manager can act on: the numbers, the risk, the fix and when the rest arrives.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the five steps of a traffic impact study, and why pass-by trips are taken out.',
          example: 'Count, grow to the opening year, add the new trips, analyze with and without, then fix and report. Pass-by trips were already on the road.',
        },
      },
      { say: 'That is a real study in miniature. Junior engineers write dozens of them, and every one starts with a careful count.' },
    ],
    recap: [
      'A traffic impact study: count, grow to the opening year, add the new trips, analyze both cases, fix and report.',
      'Trips = rate × size from ITE’s Trip Generation Manual; take out pass-by trips before adding traffic.',
      'Software such as Synchro or HCS applies the Highway Capacity Manual to compare no-build and build.',
      'Report every safety finding honestly, even when the client pays: the public’s safety comes first.',
    ],
    words: [
      { term: 'traffic impact study', means: 'A study of how a new development changes traffic, and the fixes it needs.' },
      { term: 'trip generation', means: 'How many trips a building makes, from rates per 1,000 sq ft or per home.' },
      { term: 'pass-by trip', means: 'A stop made by a driver already passing; not a new car on the road.' },
      { term: 'no-build and build', means: 'The future without the project, and with it, compared side by side.' },
      { term: 'Highway Capacity Manual', means: 'The U.S. reference of methods for capacity, delay and level of service.' },
    ],
    homework: {
      deed: 'Estimate the trips a real new building near you will make',
      how: '1. Find a new store, clinic or apartment building being built or proposed near you; city planning agendas and local news list them. 2. Note its size. 3. Search for a published traffic study for it (many cities post them with the planning file), or estimate with a rate you find and say where it came from. 4. Take out a pass-by share if it is a shop. 5. Write a short email to yourself or a friend in the form of today’s exercise, with your numbers and their source.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ce303-10',
    title: 'On the job: a speed complaint on a neighborhood street',
    minutes: 14,
    goals: [
      'Run a speed study and find the 85th percentile speed',
      'Explain why stop signs are not used to control speed',
      'Choose traffic calming that slows drivers, and check it with the fire department',
    ],
    steps: [
      {
        say: 'This case lands in every city’s inbox. A resident writes: cars fly down Linden Street, my kids play here, please put in a stop sign.',
        board: {
          title: 'A Speed Complaint',
          lines: [
            'Listen to the resident',
            'Measure before you decide',
            'Choose a fix that works',
            'Answer in plain words',
          ],
        },
      },
      { say: 'Take it seriously. People who live on a street notice what counts miss. But the fix must come from data, not from who complains loudest.' },
      { say: 'Look the street up first: its speed limit, its traffic volume, its crash history, and whether it is a bus or fire route.' },
      {
        say: 'Then measure. A city technician lays rubber tubes across the street for a week, or stands with radar. The key number is the 85th percentile speed.',
        board: {
          title: 'A speed study',
          lines: [
            'Radar at a spot, or tubes on the road for a week',
            'Sort the speeds; find the 85th percentile',
            '85th: the speed 85% of drivers do not exceed',
            'Also: the volume, and how many go 10 mph over',
          ],
        },
      },
      {
        solve: {
          title: 'The 85th percentile speed',
          prompt: 'Twenty speeds on Linden Street, sorted, in mph: `22 24 25 26 27 27 28 28 29 29 30 30 31 31 32 33 34 36 38 41`. Count up to 85% of the readings. What is the 85th percentile speed?',
          answer: 34,
          unit: 'mph',
          hints: [
            '85% of 20 readings is 17.',
            'Count to the 17th speed in the sorted list.',
          ],
          solution: '0.85 × 20 = 17. The 17th of the sorted speeds is 34 mph. With a 25 mph limit, 85% of drivers go 34 or less, and 15% go faster.',
          after: 'Thirty-four on a 25 street. The resident was right to write.',
        },
      },
      {
        say: 'Now the hard part. The MUTCD says stop signs should not be used for speed control. Studies find drivers roll through them and speed up between.',
        board: {
          title: 'Why not a stop sign?',
          lines: [
            'The MUTCD: not for speed control',
            'Drivers speed up between signs and roll through',
            'Needless stops teach drivers to ignore them',
            'Stop signs settle right-of-way, not speed',
          ],
        },
      },
      {
        check: {
          ask: 'Why will the city likely not install the stop sign the resident asked for?',
          replies: ['Stop signs cost too much', 'Stop signs are not for speed control, and drivers speed between them', 'Only the state may install stop signs', 'Residents may not ask for signs'],
          right: 1,
          why: 'The MUTCD says stop signs are not to be used for speed control. They settle who goes first; drivers tend to roll through needless ones and speed up between.',
        },
      },
      {
        say: 'What does work is the street’s shape. Drivers slow down when the road asks them to. Engineers call it traffic calming.',
        board: {
          title: 'Traffic calming that works',
          lines: [
            'Speed humps and cushions, about 3 to 4 inches high',
            'Speed tables and raised crosswalks',
            'Chicanes, curb bump-outs and mini traffic circles',
            'Narrower lanes and street trees',
          ],
        },
      },
      { say: 'A lower limit helps most when the street is redesigned too. A new sign alone changes speeds by only a little.' },
      { say: 'Speed cushions have gaps for a fire engine’s wide wheels. Always ask the fire department about emergency routes before you add humps.' },
      { say: 'Volume matters too. A calm street with a few fast drivers may need enforcement for a while; a cut-through street may need a change to the route.' },
      { say: 'Most cities run a calming program: a petition, a speed and volume threshold, and support from the block. Check your own city’s rules.' },
      { pause: 'Any questions so far? The 85th percentile and the stop-sign rule are what residents ask about most.' },
      { say: 'Come to the survey line. We will run a speed trap like the ones crews used before radar: two marks, a stopwatch and simple math.' },
      {
        lab: {
          title: 'A speed trap with two marks',
          at: 2,
          intro: 'Ezra taped two marks 88 feet apart. At 60 mph a car covers 88 feet in one second, so its speed in mph is 60 divided by the seconds.',
          steps: [
            { do: 'Check the 88 feet with the tape', see: 'The tape reads 88.0 ft between the marks. Eighty-eight feet a second is exactly 60 mph, which is why crews chose this length.' },
            {
              do: 'Time the first model car',
              ask: 'It takes 2.0 seconds between the marks. How fast is it?',
              replies: ['30 mph', '44 mph', '20 mph', '60 mph'],
              right: 0,
              why: 'mph = 60 ÷ 2.0 = 30. Or: 88 ft ÷ 2 s = 44 ft/s, and 44 ÷ 1.467 = 30 mph.',
            },
            {
              do: 'Time the second car',
              ask: 'It takes 1.6 seconds. Is it over a 25 mph limit?',
              replies: ['No, it is about 25 mph', 'Yes, it is about 37.5 mph', 'Yes, it is about 55 mph'],
              right: 1,
              why: '60 ÷ 1.6 = 37.5 mph, well over 25.',
            },
            { do: 'Start the watch late on purpose', see: 'A 0.2 second late start turns 1.6 s into 1.4 s, and 37.5 mph into 43. Hand timing is rough; that is why radar and tubes replaced it.' },
          ],
          record: 'In your own words: how does a small stopwatch error change the speed you find?',
          after: 'You can run this from any sidewalk. Your timing will be rough, but your sense of speed will sharpen.',
        },
      },
      {
        check: {
          ask: 'Before adding speed humps to a street, whom must you ask about emergency response?',
          replies: ['The fire department and ambulance service', 'Only the post office', 'The nearest developer', 'No one at all'],
          right: 0,
          why: 'Humps slow fire engines and ambulances too. On an emergency route, engineers use cushions with gaps or other calming the responders agree to.',
        },
      },
      {
        explain: {
          ask: 'Explain to the resident, in a few sentences, why a speed hump would help more than a stop sign.',
          look: ['speed', 'stop sign', 'hump', 'slow'],
          model: 'A stop sign decides who goes first, and drivers tend to speed up between signs or roll through them. A speed hump makes every driver slow down at that spot, every time, so it lowers speeds along the street.',
        },
      },
      { say: 'Your reply to the resident should thank them, give the measured speeds, say what the city can and cannot do, and name the next step.' },
    ],
    recap: [
      'Answer a speed complaint with data: a speed study, its 85th percentile speed, the volume and the crashes.',
      'The MUTCD says stop signs are not for speed control. They settle right-of-way.',
      'Traffic calming changes the street’s shape: humps, cushions, raised crossings, chicanes, narrower lanes.',
      'Check emergency routes with the fire department, follow the city’s program, and reply in plain words.',
    ],
    words: [
      { term: '85th percentile speed', means: 'The speed that 85% of drivers do not exceed.' },
      { term: 'speed study', means: 'Measuring many drivers’ speeds at a spot, by radar or tubes.' },
      { term: 'traffic calming', means: 'Changes to a street’s shape that lead drivers to slow down.' },
      { term: 'speed cushion', means: 'A speed hump with gaps that wide emergency vehicles can straddle.' },
      { term: 'chicane', means: 'Bump-outs placed in turn so the street shifts side to side.' },
    ],
    homework: {
      deed: 'Read your city’s traffic calming rules and answer a speed complaint',
      how: '1. Find your city’s or county’s traffic calming or neighborhood traffic program online (search its name with “traffic calming”). 2. Note the steps: petition, speed and volume thresholds, who pays, and which devices it allows. 3. Pick a residential street you know and look up its limit; note whether it is a bus or fire route if the city says. 4. Using the Linden Street numbers from today (85th percentile 34 mph on a 25 limit), write a 150-word reply to the resident: thanks, the data, why not a stop sign, and the program’s next step. 5. Keep the reply and your notes on the program together.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ce303-11',
    title: 'On the job: a safety audit and proven countermeasures',
    minutes: 14,
    goals: [
      'Read a crash pattern and match it to proven countermeasures',
      'Use crash modification factors to estimate crashes after a fix',
      'Weigh a safety fix with a benefit–cost ratio and the engineer’s duty to the public',
    ],
    steps: [
      {
        say: 'A county engineer calls: a rural curve on Ridge Road has had nine run-off-road crashes in five years, two with serious injuries. What do we do?',
        board: {
          title: 'Safety on the Job',
          lines: [
            'A crash cluster on a rural curve',
            'Read the crash reports for a pattern',
            'Pick countermeasures that are proven',
            'Weigh the cost and the lives',
          ],
        },
      },
      { say: 'Start with the crash reports themselves: time of day, wet or dry, which direction, what kind of crash. The pattern points to the fix.' },
      { say: 'On Ridge Road most crashes are at night, eastbound, on wet pavement, leaving the road on the outside of the curve. Drivers misjudged the curve.' },
      { say: 'Night, wet and the outside of the curve point to two causes: the curve is hard to see coming, and the tires lose grip. The fixes should answer both.' },
      {
        say: 'The U.S. Department of Transportation adopted the Safe System approach in 2022. It starts from a plain fact: people make mistakes.',
        board: {
          title: 'The Safe System approach',
          lines: [
            'People make mistakes; design so they survive them',
            'Bodies can take only so much crash energy',
            'Many layers: roads, speeds, vehicles, care after',
            'Adopted in the U.S. national strategy in 2022',
          ],
        },
      },
      {
        say: 'FHWA keeps a short list of Proven Safety Countermeasures, each backed by research. Start there before you invent anything.',
        board: {
          title: 'FHWA Proven Safety Countermeasures',
          lines: [
            'Curves: chevron signs, wider edge lines, rumble strips',
            'High-friction surfacing on sharp, wet curves',
            'Roundabouts in place of stop signs or signals',
            'Medians, refuge islands, leading walk intervals',
            'Road diets: four lanes to three',
          ],
        },
      },
      { say: 'Roundabouts, for example, cut serious and fatal crashes sharply where they replace two-way stops, because they slow cars and end right-angle crashes.' },
      {
        say: 'Each countermeasure has a crash modification factor. FHWA’s CMF Clearinghouse lists them, with a star rating for how good each study was.',
        board: {
          title: 'Crash modification factors',
          lines: [
            'CMF = crashes with the fix ÷ crashes without',
            'CMF 0.70: about 30% fewer crashes',
            'Expected after = expected before × CMF',
            'Two fixes: multiply the CMFs, with caution',
          ],
        },
      },
      {
        check: {
          ask: 'A countermeasure has a CMF of 1.10. What does that mean?',
          replies: ['It cuts crashes by 10%', 'It is expected to raise crashes by 10%', 'It has no effect', 'It costs 10% more'],
          right: 1,
          why: 'A CMF is a multiplier on expected crashes. Under 1 means fewer; over 1 means more. Some changes raise one crash type while lowering another.',
        },
      },
      {
        solve: {
          title: 'Crashes after two fixes',
          prompt: 'The Ridge Road curve is expected to have 1.8 crashes a year. Chevron signs have a CMF of 0.75 and a high-friction surface a CMF of 0.60 for these crashes. Multiplying the two, how many crashes a year do you expect with both?',
          answer: 0.81,
          tolerance: 0.02,
          unit: 'crashes a year',
          hints: [
            'Combined CMF = 0.75 × 0.60.',
            'That is 0.45. Multiply by 1.8.',
          ],
          solution: 'Combined CMF = 0.75 × 0.60 = 0.45. Expected = 1.8 × 0.45 = 0.81 crashes a year, about one fewer crash every year.',
          after: 'Multiplying CMFs can overstate the gain when two fixes treat the same cause. Say so in the memo.',
        },
      },
      { say: 'Now the cost. A benefit–cost ratio compares the crash costs saved with what the work costs. Above 1, the money does more good than it costs.' },
      {
        solve: {
          title: 'Benefit–cost ratio',
          prompt: 'The two fixes cost $120,000 and last 10 years. They prevent about 1 crash a year, which the state values at $50,000 on average for this crash type. Ignoring interest, what is the benefit–cost ratio?',
          answer: 4.17,
          tolerance: 0.05,
          hints: [
            'Benefits over 10 years: 1 × $50,000 × 10.',
            'Divide $500,000 by $120,000.',
          ],
          solution: 'Benefits = 1 crash × $50,000 × 10 years = $500,000. B/C = 500,000 ÷ 120,000 = 4.17. Every dollar spent saves about four in crash costs.',
          after: 'Four to one is a strong case. Real studies discount future savings with interest, which lowers it some.',
        },
      },
      { say: 'Big projects get a road safety audit: a team that did not design the road walks it by day and by night, and lists every hazard it finds.' },
      {
        check: {
          ask: 'An audit finds a hazard, but this year’s budget is spent. What should the report do?',
          replies: ['Leave the hazard out', 'List it with its risk, and suggest a low-cost step in the meantime', 'Say it has been fixed', 'Wait for a crash to prove it'],
          right: 1,
          why: 'Engineers hold the public’s safety paramount. Name the hazard, rate it, and offer a cheap interim step like signs or markings. Hiding it helps no one.',
        },
      },
      { pause: 'Any questions so far? CMFs and benefit–cost ratios are how safety money gets spent in the real world.' },
      { say: 'In the U.S., plans that go to construction are sealed by a licensed Professional Engineer, who answers for them. That seal is why we check.' },
      {
        note: {
          prompt: 'In your own words: how a crash pattern leads you to a countermeasure, and how you estimate what it will save.',
          example: 'Night, wet, run-off crashes point to visibility and grip: chevrons and high-friction surface. Expected crashes times the CMFs gives crashes after; B/C weighs the cost.',
        },
      },
      { say: 'Your memo to the county: the pattern, the fixes, the crashes they should prevent and the cost, on one page.' },
    ],
    recap: [
      'Read the crash reports for a pattern of time, weather, direction and type; the pattern points to the fix.',
      'The Safe System approach designs roads so human mistakes are survivable. Start from FHWA’s Proven Safety Countermeasures.',
      'Expected crashes after = before × CMF. Multiply CMFs with caution, and weigh cost with a benefit–cost ratio.',
      'Report every hazard honestly, with an interim step if money waits. A PE’s seal means someone answers for it.',
    ],
    words: [
      { term: 'crash modification factor (CMF)', means: 'A multiplier on expected crashes after a change; 0.70 means 30% fewer.' },
      { term: 'Safe System approach', means: 'Designing roads so that human mistakes do not cost lives.' },
      { term: 'road safety audit', means: 'A review of a road or plan by an independent team, to find hazards.' },
      { term: 'benefit–cost ratio', means: 'Money saved by a project divided by what it costs.' },
      { term: 'chevron sign', means: 'A yellow arrow sign placed around a curve to show its shape.' },
      { term: 'high-friction surface', means: 'A hard, gritty layer on the pavement that gives tires more grip.' },
    ],
    homework: {
      deed: 'Match a real crash spot to two proven countermeasures',
      how: '1. Open FHWA’s Proven Safety Countermeasures page and read three of them. 2. Pick a spot near you with a known crash problem (local news or your state’s crash dashboard). 3. Note the pattern you can find: time, weather, crash type. 4. Choose two countermeasures that answer it and write why. 5. Write a one-page memo in the form of today’s lesson, saying you are a student and these are suggestions.',
      link: 'https://highways.dot.gov/safety/proven-safety-countermeasures',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ce303-12',
    title: 'On the job: rating pavements and stretching a budget',
    minutes: 14,
    goals: [
      'Read a Pavement Condition Index and match each street to a treatment',
      'Cost a treatment and compare fixes by cost per year of life',
      'Check concrete strength from a cylinder break against the spec',
    ],
    steps: [
      {
        say: 'The city’s public works director has $1 million for streets this year and asks which to fix, and how. Every city faces this question.',
        board: {
          title: 'Pavement Management',
          lines: [
            'Rate every street’s condition',
            'Pick the right fix at the right time',
            'Stretch the budget over the whole network',
            'Explain the plan to the council',
          ],
        },
      },
      {
        say: 'Cities rate their streets with a Pavement Condition Index. Raters walk or drive each street and count distress by type, size and severity.',
        board: {
          title: 'Pavement Condition Index',
          lines: [
            'PCI: 0 (failed) to 100 (new)',
            'Rated by distress: cracks, ruts, patches, potholes',
            'A standard method: ASTM D6433',
            'Many cities rate every street every few years',
          ],
        },
      },
      { say: 'The PCI comes from the distresses found. Alligator cracks and potholes take off many points; a few thin cracks take off only a few.' },
      { say: 'Pavements age slowly at first, then fast. Once water gets in through the cracks, a street can drop from 70 to 40 in a few years.' },
      {
        say: 'Each condition has its fix. The ranges vary by city, but the idea does not: cheap fixes on good roads keep them good.',
        board: {
          title: 'The right fix at the right time',
          lines: [
            'PCI 85–100: leave it, or seal its cracks',
            'PCI 70–85: crack seal, slurry seal or chip seal',
            'PCI 50–70: mill and overlay',
            'Below 50: rebuild, the costly fix',
          ],
        },
      },
      { say: 'The trap is fixing the worst streets first. They cost the most a mile, and meanwhile the good streets slide down into needing the costly fix too.' },
      { say: 'Studies have found that keeping good pavements good often costs several times less than letting them fail and rebuilding them.' },
      {
        check: {
          ask: 'Which treatment fits a street with a PCI of 60?',
          replies: ['Leave it alone', 'Crack seal only', 'Mill and overlay', 'A full rebuild'],
          right: 2,
          why: 'At 60 the surface is worn and cracked but the base is still sound, so a new asphalt layer fits. A seal is too little; a rebuild is for streets below about 50.',
        },
      },
      {
        solve: {
          title: 'Cost of a slurry seal',
          prompt: 'A street is 1 mile long and 36 ft wide, curb to curb. A slurry seal costs $3.00 a square yard. What will it cost? (1 mile = 5,280 ft; 1 square yard = 9 square feet.)',
          answer: 63360,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            'Area = 5,280 × 36 = 190,080 square feet.',
            'Divide by 9 for square yards, then multiply by $3.00.',
          ],
          solution: 'Area = 5,280 × 36 = 190,080 sq ft = 21,120 sq yd. Cost = 21,120 × $3.00 = $63,360.',
          after: 'About sixty thousand dollars a mile. A rebuild of the same street could run well over ten times that.',
        },
      },
      {
        say: 'Compare fixes by cost per year of life. Cheap and often can beat costly and rare. These prices are only an example; use your region’s.',
        board: {
          title: 'Cost per year of life',
          lines: [
            'Seal, $3 a sq yd, lasts 6 years: $0.50 a year',
            'Overlay, $30 a sq yd, lasts 15 years: $2.00 a year',
            'Compare in the same units: $ per sq yd per year',
            'Both are needed; timing decides which',
          ],
        },
      },
      { say: 'For concrete patches and bus pads, the lab checks the concrete itself. Come to the testing machine. Nadia has a cylinder from a street repair.' },
      {
        lab: {
          title: 'Breaking a cylinder from a street repair',
          at: 1,
          intro: 'This cylinder was cast from the concrete poured for a bus pad on Fourth Street. It has cured 7 days. We break it and read its strength.',
          steps: [
            { do: 'Measure the cylinder', see: 'It is 6 inches across and 12 inches tall. Its end area is π × 3² = 28.3 square inches.' },
            { do: 'Load it to failure behind the shield', see: 'The load climbs steadily, then the cylinder breaks with a bang into a cone. The peak load reads 85,000 pounds.' },
            {
              do: 'Work out the strength',
              ask: 'What is its compressive strength?',
              replies: ['About 3,000 psi', 'About 30,000 psi', 'About 300 psi', 'About 85,000 psi'],
              right: 0,
              why: 'Strength = load ÷ area = 85,000 ÷ 28.3 = 3,004 psi.',
            },
            {
              do: 'Compare it with the spec',
              ask: 'The spec asks for 4,000 psi at 28 days. Is a 3,000 psi break at 7 days a worry?',
              replies: ['Yes, tear the pad out now', 'Not yet: 7-day breaks often run about 65–75% of 28-day strength', 'No: the 7-day number is the one that counts'],
              right: 1,
              why: 'Concrete keeps gaining strength. 3,000 is 75% of 4,000, so it is on track. The 28-day break decides; if it falls short, cores are drilled from the slab.',
            },
          ],
          record: 'In your own words: why break cylinders at 7 days if the 28-day number is the one that counts?',
          after: 'The contract names the 28-day number. The 7-day break is the early warning, just as Nadia says.',
        },
      },
      { pause: 'Any questions so far? PCI ranges and cost per year are the two ideas that win budget arguments.' },
      { say: 'Cities run all this in pavement management software, from packages like StreetSaver and Cartegraph to a careful spreadsheet. The method matters more.' },
      { say: 'Some cities now rate streets with camera vans and even phone apps that feel the bumps. People still check the results by hand.' },
      {
        check: {
          ask: 'With a fixed budget, why seal some good streets before rebuilding the worst ones?',
          replies: ['The worst streets do not matter', 'Seals keep many good streets from sliding into costly rebuilds', 'Seals last forever', 'Rebuilds are not allowed'],
          right: 1,
          why: 'A seal costs little and buys years on a good street. Spending it all on rebuilds lets the rest of the network slide, and soon there are more rebuilds than money.',
        },
      },
      {
        explain: {
          ask: 'A council member asks why a street at PCI 78 gets sealed while hers, at PCI 45, waits. Explain in a few sentences.',
          look: ['seal', 'cheaper', 'rebuild', 'plan'],
          model: 'Sealing a good street now costs little and keeps it from sliding into a costly rebuild. If we spent it all on rebuilds, many more streets would fail. Yours is on the plan for a rebuild, and I can show you when.',
        },
      },
      { say: 'Your report to the council: the network’s average PCI, the treatment for each street, what the money buys, and what has to wait.' },
    ],
    recap: [
      'The Pavement Condition Index rates a street from 0 to 100 by its distresses, under a standard like ASTM D6433.',
      'Match the fix to the condition: seals on good streets, overlays on fair ones, rebuilds below about 50.',
      'Cost a treatment by area in square yards, and compare fixes by cost per square yard per year of life.',
      'A 7-day cylinder break is an early warning; the 28-day strength is the one the spec and contract name.',
    ],
    words: [
      { term: 'Pavement Condition Index (PCI)', means: 'A 0–100 rating of a pavement’s surface condition.' },
      { term: 'distress', means: 'A visible defect in a pavement: a crack, rut, patch or pothole.' },
      { term: 'slurry seal', means: 'A thin coat of asphalt and fine stone that seals an aging surface.' },
      { term: 'mill and overlay', means: 'Grinding off the top of the asphalt and paving a new layer.' },
      { term: 'pavement preservation', means: 'Low-cost treatments that keep good pavements good longer.' },
      { term: 'compressive strength', means: 'Load at failure ÷ area, in psi, from a cylinder break.' },
    ],
    homework: {
      deed: 'Rate three streets and recommend a treatment for each',
      how: '1. Choose three blocks of different streets you can walk safely on the sidewalk. 2. For each, photograph its worst distress and list what you see: cracks (thin or alligator), patches, ruts, potholes. 3. Give each a rough condition (good, fair, poor) and the treatment from today’s board. 4. Measure one block’s length and width from an online map and cost a slurry seal at $3 a square yard. 5. Put it on one page with the photos.',
    },
  },
  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ce303-13',
    title: 'Project: plan a study of one crossing near you',
    minutes: 13,
    goals: [
      'Choose a crossing and a real question about it',
      'Do a desk study from free maps and public data',
      'Plan what you will measure, when, and the safety rules you will keep',
    ],
    steps: [
      {
        say: 'Now the project that is yours to keep. Over four lessons you will study one street crossing near you and finish with a two-page memo.',
        board: {
          title: 'Your Project',
          lines: [
            'A two-page study of one crossing you know',
            'Four lessons: plan, do, check, finish',
            'Real counts, speeds and timings',
            'A study and suggestions, not a design',
          ],
        },
      },
      { say: 'Pick a place you pass often: a corner near your home, school or work, where people walk across. You must be able to watch it from the sidewalk.' },
      { say: 'Choose a real question. Is it safe to cross here on foot? Do drivers speed past the school? Is the walk signal long enough?' },
      { say: 'A question you truly care about keeps you going when the counting gets slow. Write it down in one sentence.' },
      {
        check: {
          ask: 'Your question is whether drivers speed past a school. Which measurement answers it best?',
          replies: ['A one-hour count of cars', 'Twenty timed speeds and their 85th percentile, at school times', 'The pavement’s condition', 'The signal’s cycle length'],
          right: 1,
          why: 'A speed question needs speeds. Twenty free-flowing cars, timed when children arrive or leave, and their 85th percentile against the school-zone limit, answer it.',
        },
      },
      {
        say: 'Every study starts at a desk. You can learn a lot before you leave home, from free maps and public data.',
        board: {
          title: 'The desk study',
          lines: [
            'Speed limit and lanes: a street-view map',
            'Widths and crosswalk lengths: a map’s ruler',
            'AADT: your state DOT’s traffic count map',
            'Crashes: your state’s public crash dashboard',
            'Save a screenshot of each, with the date',
          ],
        },
      },
      { say: 'Measure the crosswalk on the map. Most online maps have a distance tool. A crossing of 66 feet takes 66 ÷ 3.5, about 19 seconds to clear.' },
      {
        solve: {
          title: 'Time to clear your crosswalk',
          prompt: 'Your crosswalk measures 54 ft on the map, curb to curb. At the design walking speed of `3.5 ft/s`, how many seconds does it take to cross?',
          answer: 15.4,
          tolerance: 0.15,
          unit: 's',
          hints: [
            'Time = distance ÷ speed.',
            '54 ÷ 3.5.',
          ],
          solution: 'Time = 54 ft ÷ 3.5 ft/s = 15.4 s. That is the clearance this crossing should have after the walk interval ends: the flashing don’t-walk plus the steady don’t-walk before cross traffic gets its green.',
          after: 'Keep that number. In two lessons you will compare it with what the signal really gives.',
        },
      },
      {
        say: 'Here is what you will collect. Keep it small enough to do well in one or two outings.',
        board: {
          title: 'What you will collect',
          lines: [
            'Counts: 15-minute bins for one peak hour',
            'Speeds: 20 cars timed over a paced distance',
            'Signal: three cycles and the walk phase',
            'Notes: yielding, near misses, odd moves',
            'Photos from the sidewalk of the crossing',
          ],
        },
      },
      { say: 'Count people walking and biking as well. A count of cars alone tells only half the story at a crossing.' },
      {
        say: 'Your safety comes first. Professional crews wear vests and set up work zones. You will not, so you stay out of the road entirely.',
        board: {
          title: 'Safety rules for fieldwork',
          lines: [
            'Stay on the sidewalk, well back from the curb',
            'Go in daylight, in a bright shirt or vest',
            'Never step into the road to measure',
            'Do not distract drivers or wave cars through',
            'On private land, ask first',
          ],
        },
      },
      {
        check: {
          ask: 'You need the crosswalk’s length. What is the safe way to get it?',
          replies: ['Pace it while cars have a red light', 'Measure it on an online map, or pace it while crossing legally on the walk signal', 'Stretch a tape across the lanes', 'Guess it from the lane count'],
          right: 1,
          why: 'The map’s ruler is safe and close enough. If you pace it, do it only while crossing legally on the walk signal, at your normal step.',
        },
      },
      { say: 'Plan when: a weekday peak hour for the counts, and a calm time for speeds. Put both on your calendar now, with a second day in case of rain.' },
      { pause: 'Any questions so far? Ask about your own site if you are not sure it will work.' },
      { say: 'Now write your plan in one paragraph. It is the first thing a manager or a professor asks for, and it keeps you honest about what you will measure.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write a one-paragraph plan of 60 to 130 words: the crossing, your question, what you will measure and when, and how you will stay safe.',
          starter: 'I will look at a road.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: 'Asks a question', uses: '\\?|question', flags: 'i' },
            { name: 'Plans a count', uses: 'count', flags: 'i' },
            { name: 'Plans speeds or timings', uses: 'speed|tim', flags: 'i' },
            { name: 'Says how you will stay safe', uses: 'sidewalk|safe', flags: 'i' },
          ],
          hints: [
            'Start with the place and the question: “Is the crossing at Elm and 3rd safe for people walking?”',
            'Then list what you will measure, on which day and hour, and how you will stay out of the road.',
          ],
          solution: 'I will study the crosswalk at Elm Street and 3rd Avenue, near my school. My question is: do people on foot get enough time to cross, and do drivers yield to them? On a weekday from 3:00 to 4:00 PM I will count cars and people walking in 15-minute bins. I will time three signal cycles and the walk phase, and time 20 cars over a paced distance to find their speeds. I will stay on the sidewalk, well back from the curb, in daylight.',
          review: 'Look for one clear question, measurements that answer it, a day and hour, and a real safety rule.',
          after: 'That is a plan someone else could follow. That is the test of a good one.',
        },
      },
      {
        note: {
          prompt: 'Write your site, your question, and the one number you most want to find.',
          example: 'Elm and 3rd. Do people on foot get enough time? I most want the clearance time against 54 ÷ 3.5 = 15.4 s.',
        },
      },
      { say: 'Keep everything in one folder from today: screenshots, the plan and your notes. Next lesson you go out and collect the data.' },
    ],
    recap: [
      'Choose a crossing you can watch from the sidewalk and one real question about it.',
      'Do the desk study first: limit, lanes, widths, AADT and crash data, each saved with a date.',
      'Plan counts in 15-minute bins, 20 timed speeds, the signal’s timings and notes on what you see.',
      'Stay on the sidewalk, in daylight, out of the road, and never direct traffic.',
    ],
    words: [
      { term: 'desk study', means: 'What you learn about a site from maps and records before going there.' },
      { term: 'study question', means: 'The one thing your study sets out to answer.' },
      { term: 'fieldwork', means: 'Measurements and observations made at the site itself.' },
      { term: 'design walking speed', means: '3.5 ft/s, the pace used to time a crossing’s clearance.' },
    ],
    homework: {
      deed: 'Plan your crossing study: desk study, question and one-paragraph plan',
      how: '1. Choose your crossing. 2. On a free online map, measure the crosswalk and note the lanes and the speed limit; save screenshots. 3. Look up the AADT on your state DOT’s count map and the last three years of crashes on your state’s crash dashboard, if it has one. 4. Write your one-paragraph plan with a day and an hour for the fieldwork, plus a rain day. 5. Keep it all in one folder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ce303-14',
    title: 'Project: collect the counts, speeds and timings',
    minutes: 14,
    goals: [
      'Calibrate your pace and use it to measure a distance',
      'Take a count, timed speeds and a signal’s timings the way a crew does',
      'Record what happens, mistakes included, as it happens',
    ],
    steps: [
      {
        say: 'Today is field day. You will collect what your plan named, the same way a count crew does, and write everything down as it happens.',
        board: {
          title: 'Field Day',
          lines: [
            'Counts in 15-minute bins',
            'Speeds over a paced distance',
            'Signal and walk timings',
            'Notes on what you see',
          ],
        },
      },
      { say: 'Go on a normal weekday. Holidays, storms and school breaks change traffic, so write down the weather and the day.' },
      { say: 'Before you go, calibrate your pace: walk a known 100 feet, such as a marked track or a measured sidewalk, and count your steps.' },
      { say: 'Come to the survey line. Ezra has marked 100 feet. We will calibrate your step and then use it.' },
      {
        lab: {
          title: 'Calibrating your pace',
          at: 2,
          intro: 'Walk the 100 feet between Ezra’s marks at your normal step, three times, and count your steps each time.',
          steps: [
            { do: 'Walk the 100 feet and count', see: 'You take 40, 41 and 39 steps. The average is 40 steps.' },
            {
              do: 'Work out your pace',
              ask: 'How many feet is one of your steps?',
              replies: ['2.5 ft', '4.0 ft', '0.4 ft', '40 ft'],
              right: 0,
              why: '100 ft ÷ 40 steps = 2.5 ft a step.',
            },
            {
              do: 'Pace the line between two poles',
              ask: 'You count 48 steps between them. How far apart are the poles?',
              replies: ['120 ft', '96 ft', '19 ft', '48 ft'],
              right: 0,
              why: '48 × 2.5 = 120 ft. Check it on an online map; within a few percent is good pacing.',
            },
            { do: 'Walk it again, hurrying', see: 'Hurrying, you take 42 steps, which reads 105 ft by your pace. Your step changes with speed, so always pace at your calibrated walk.' },
          ],
          record: 'Write your own pace, and how close it came to the map’s distance.',
          after: 'Surveyors paced distances for centuries. With a calibrated step you can measure a block within a few percent.',
        },
      },
      { say: 'If you cannot pace a distance safely, use the map’s ruler instead and say so in your notes. Either is fine if it is written down.' },
      {
        say: 'Use a count sheet like this one, on paper or in a tally app. The notes column is the one people forget.',
        board: {
          title: 'The count sheet',
          lines: [
            'Date, place, weather, your name',
            'The time of each 15-minute bin',
            'Cars, trucks, buses, bikes, people walking',
            'Notes: anything odd, and any gap',
          ],
        },
      },
      { say: 'Count one approach or one crosswalk, not everything. One person can count one direction well. Trying to count four legs ruins all four.' },
      {
        say: 'For speeds, time cars driving freely. A car stuck behind another shows the leader’s speed, not its own driver’s choice.',
        board: {
          title: 'Speeds by stopwatch',
          lines: [
            'Two landmarks you can see from the sidewalk',
            'Pace or map the distance between them',
            'Start as the front bumper passes the first',
            'mph = feet ÷ seconds ÷ 1.467',
            'Time only cars driving freely',
          ],
        },
      },
      {
        solve: {
          title: 'A timed speed',
          prompt: 'Your two landmarks are 120 ft apart. A car covers the distance in 2.6 seconds. What is its speed, in mph?',
          answer: 31.5,
          tolerance: 0.3,
          unit: 'mph',
          hints: [
            'Feet per second first: 120 ÷ 2.6.',
            'That is 46.2 ft/s. Divide by 1.467 for mph.',
          ],
          solution: '120 ft ÷ 2.6 s = 46.2 ft/s. 46.2 ÷ 1.467 = 31.5 mph.',
          after: 'Thirty-one and a half. Over a 25 limit, and a typical reading on a wide neighborhood street.',
        },
      },
      {
        check: {
          ask: 'A car you are timing slows down behind a bus. What do you do?',
          replies: ['Record it as usual', 'Leave it out and note why; time only cars driving freely', 'Double its speed', 'Stop the study for the day'],
          right: 1,
          why: 'A car held up by a bus is not choosing its speed. Leave it out, write a note, and time the next free-flowing car.',
        },
      },
      { say: 'At a signal, time three cycles and the walk. Time the clearance from the first flash of don’t-walk until cross traffic gets its green.' },
      {
        say: 'At a crosswalk with no signal, watch yielding: how many drivers stop for a person waiting to cross.',
        board: {
          title: 'Yielding at a crosswalk',
          lines: [
            'Count drivers who could have stopped',
            'Count drivers who did stop',
            'Yielding rate = stopped ÷ could have',
            'Most states require yielding: check your own law',
          ],
        },
      },
      {
        solve: {
          title: 'Yielding rate',
          prompt: 'While someone waited at the crosswalk, 25 drivers reached it in time to stop. Nine stopped. What is the yielding rate, in percent?',
          answer: 36,
          unit: 'percent',
          hints: [
            'Rate = stopped ÷ could have stopped.',
            '9 ÷ 25, then times 100.',
          ],
          solution: '9 ÷ 25 = 0.36, a yielding rate of 36%. Almost two drivers in three did not stop.',
          after: 'A rate like that is a finding a city will act on. Proven fixes raise it a great deal.',
        },
      },
      {
        check: {
          ask: 'Your four bins read 380, 410, 0 and 395. What most likely happened?',
          replies: ['Traffic stopped for 15 minutes', 'A bin was missed or lost; check your notes before using the hour', 'The road closed', 'Nothing; use the total'],
          right: 1,
          why: 'Zero between two busy bins is almost always a recording slip. Your notes should say what happened. If you cannot recover it, count that hour again another day.',
        },
      },
      { say: 'Write everything down as it happens, mistakes too. A note that says “missed 2 minutes, phone call” is worth more than a perfect-looking sheet.' },
      { pause: 'Any questions so far? Ask now about anything you are unsure how to measure.' },
      {
        note: {
          prompt: 'Write three things you expect to see in the field that numbers alone would not show.',
          example: 'People crossing outside the crosswalk to reach the bus stop. A car turning right without looking left. Kids running when the hand starts flashing.',
        },
      },
      { say: 'Back home, type your numbers into a spreadsheet the same day, one row a bin and one row a timed car, while you still remember the details.' },
    ],
    recap: [
      'Calibrate your pace on a known 100 feet and use it, or the map’s ruler, to measure distances.',
      'Count one approach in 15-minute bins, with a notes column for anything odd or missed.',
      'Time only free-flowing cars over a known distance: mph = feet ÷ seconds ÷ 1.467.',
      'Time the signal’s cycles and walk phase, count yielding, and type it all up the same day.',
    ],
    words: [
      { term: 'pace', means: 'The length of one of your steps, found by walking a known distance.' },
      { term: 'count sheet', means: 'A form for a traffic count: bins, vehicle types and notes.' },
      { term: 'free-flowing car', means: 'One not held up by a car ahead, so its speed is its driver’s choice.' },
      { term: 'yielding rate', means: 'The share of drivers who stop for a person waiting to cross.' },
    ],
    homework: {
      deed: 'Collect your crossing data: a count, 20 speeds and the signal timings',
      how: '1. Calibrate your pace on a known 100 feet. 2. On your planned weekday hour, from the sidewalk and in daylight, count one approach and the people crossing in 15-minute bins. 3. Time 20 free-flowing cars over a paced or mapped distance. 4. If it is signalized, time three cycles, the walk, and the clearance from the first flash of don’t-walk to the cross street’s green; if not, count yielding. 5. Take a few photos from the sidewalk and type everything into a spreadsheet that day.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ce303-15',
    title: 'Project: check your data and choose improvements',
    minutes: 14,
    goals: [
      'Check your own data and catch its errors before you use it',
      'Turn data into findings and compare them with the standards',
      'Choose proven improvements and write an honest limitations paragraph',
    ],
    steps: [
      {
        say: 'Today you check your data and turn it into findings. Then, and only then, you suggest improvements.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Check every number before you use it',
            'Turn data into findings',
            'Compare them with the standards',
            'Choose improvements that are proven',
          ],
        },
      },
      {
        say: 'First the checks from Unit 2, now on your own data. A finding built on a bad number is worse than no finding at all.',
        board: {
          title: 'Checks on your data',
          lines: [
            'Bins add to the hour; no gap left unexplained',
            'PHF between about 0.7 and 1',
            'The 85th percentile above the median speed',
            'Crossing time = length ÷ 3.5 ft/s',
            'Every number has a unit and a date',
          ],
        },
      },
      {
        solve: {
          title: 'Your peak hour factor',
          prompt: 'Your four 15-minute bins of cars read 95, 120, 140 and 105. What is the peak hour factor? Give two decimal places.',
          answer: 0.82,
          tolerance: 0.01,
          hints: [
            'The hour: 95 + 120 + 140 + 105 = 460.',
            'PHF = 460 ÷ (4 × 140).',
          ],
          solution: 'V = 460 vehicles. PHF = 460 ÷ (4 × 140) = 460 ÷ 560 = 0.82. That is inside the usual range, so the count passes this check.',
          after: 'A fairly peaky hour. Say in your memo when the busy 15 minutes fell, such as the school letting out.',
        },
      },
      { say: 'If a number surprises you, look again before you report it. Surprises are usually mistakes, and now and then a real discovery.' },
      { say: 'Then findings. Each is a plain sentence with a number: 85% of drivers went 33 mph or less on a 25 mph street. Findings are facts, not opinions.' },
      { say: 'Write three to five findings, no more. A reader remembers a few clear facts, not twenty.' },
      { say: 'Keep findings apart from suggestions. A reader who doubts your fix should still be able to trust your numbers.' },
      {
        say: 'Then compare each finding with a standard or a rule of thumb. That turns a number into a judgment someone can act on.',
        board: {
          title: 'Compare with the standards',
          lines: [
            'Clearance: crossing length ÷ 3.5 ft/s (MUTCD)',
            'Walk: at least 7 s, or 4 s on quiet streets',
            'Speed: the 85th percentile against the limit',
            'Yielding: how often drivers stop',
            'Volume: near capacity at the peak or not',
          ],
        },
      },
      {
        solve: {
          title: 'How short is the clearance?',
          prompt: 'Your crosswalk is 63 ft long. From the first flash of don’t-walk until cross traffic got its green, you timed 14 seconds. By the 3.5 ft/s rule, how many seconds short is the clearance?',
          answer: 4,
          tolerance: 0.1,
          unit: 's',
          hints: [
            'Needed: 63 ÷ 3.5.',
            'That is 18 s. Subtract the 14 s it gives.',
          ],
          solution: 'Needed clearance = 63 ÷ 3.5 = 18 s. It gives 14 s, so it is 4 s short. That is a clear, checkable finding for a city.',
          after: 'Four seconds is a cheap fix: a change to the signal’s timing, not to the street.',
        },
      },
      {
        check: {
          ask: 'Your 85th percentile is 33 mph on a 25 mph street. Which suggestion fits best?',
          replies: ['A new stop sign', 'Traffic calming such as speed cushions, checked with the fire department', 'Wider lanes', 'Nothing at all'],
          right: 1,
          why: 'Calming changes the street’s shape and slows drivers. Stop signs are not for speed, and wider lanes tend to raise speeds.',
        },
      },
      { say: 'Choose improvements from Unit 3: proven countermeasures, calming and retiming. For each, say which finding it answers and what it would change.' },
      { say: 'Prefer fixes that are cheap and quick to try first: paint, signs, a retimed walk signal. A city can act on them this year.' },
      { say: 'Be honest about what you do not know. One hour on one day is a sample. Repeat a count on a second day if you can, and say how close the two came.' },
      {
        check: {
          ask: 'Two weekday counts at the same hour came to 460 and 610. What should your memo say?',
          replies: ['Use only the larger', 'Report both, give their average, and say traffic varies a lot here', 'Use only the smaller', 'Leave out the second count'],
          right: 1,
          why: 'Both are real data. Showing the spread is honest and useful: a design must handle the busier day, and the reader should know traffic swings.',
        },
      },
      {
        say: 'Every real report has a limitations section. Yours says what you measured, what you could not, and that a licensed engineer would design any change.',
        board: {
          title: 'Your limitations paragraph',
          lines: [
            'How much data, on which days',
            'What you could not measure',
            'That these are a student’s suggestions',
            'That a licensed engineer designs any change',
          ],
        },
      },
      { pause: 'Any questions so far? Bring your own numbers to the question if you like. Real data is the best teacher.' },
      {
        explain: {
          ask: 'Explain the difference between a finding and a recommendation, using your own project.',
          look: ['finding', 'number', 'recommend', 'fact'],
          model: 'A finding is a measured fact, like the clearance being 4 seconds short at 3.5 ft/s. A recommendation is what I suggest because of it, like retiming the signal. The finding should hold whatever anyone thinks of the fix.',
        },
      },
      { say: 'Ask someone to check your sheet: a classmate, a teacher, a friend good with numbers. Engineers never send work only they have checked.' },
    ],
    recap: [
      'Check your data first: bins, PHF, speeds, units and dates. Look again at any surprise.',
      'Write three to five findings, each a plain fact with a number, compared with a standard.',
      'Match each suggestion to a finding, using proven fixes, cheap and quick ones first.',
      'Say what you could not measure, and that a licensed engineer would design any change.',
    ],
    words: [
      { term: 'finding', means: 'A measured fact stated plainly, with its number.' },
      { term: 'recommendation', means: 'A suggested action, tied to a finding.' },
      { term: 'limitations', means: 'What a study did not or could not cover, said openly.' },
      { term: 'sample', means: 'The part you measured, standing in for the whole.' },
    ],
    homework: {
      deed: 'Check your data, write your findings and your limitations paragraph',
      how: '1. Run every check on today’s board through your spreadsheet and fix or note what fails. 2. If you can, repeat one count or speed sample on a second weekday. 3. Write three to five findings, each with a number and the standard it is compared with. 4. Match one or two proven improvements to them. 5. Write your limitations paragraph, then ask one person to check your numbers and note what they found.',
      link: 'https://highways.dot.gov/safety/proven-safety-countermeasures',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ce303-16',
    title: 'Project: finish the memo and show your work',
    minutes: 14,
    goals: [
      'Assemble a two-page memo with the answer first',
      'Send it to a reader who can act on it, with a short cover email',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the course. Today you finish a two-page memo, send it to someone who can use it, and learn to talk about it.',
        board: {
          title: 'Finish and Show',
          lines: [
            'A two-page memo, answer first',
            'Send it to a reader who can act',
            'Résumé, portfolio and interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the layout, from the top. It is the form transportation offices use every day.',
        board: {
          title: 'The two-page memo',
          lines: [
            'To, from, date, subject: the crossing and question',
            'Summary: three to five sentences, answer first',
            'A site map with the crossing and your marks',
            'Data table, findings, suggestions',
            'Limitations, and how to reach you',
          ],
        },
      },
      { say: 'Put the answer first. A reader gives a summary ten seconds. Say what you studied, what you found and what you suggest.' },
      { say: 'Use one table for your data and one clear photo or map. Every number gets a unit, and every page gets a date.' },
      {
        code: {
          title: 'Your memo’s summary',
          kind: 'write',
          prompt: 'Write the summary of your memo in three to five sentences and 50 to 120 words: what you studied, two findings with their numbers, and what you suggest.',
          starter: 'I looked at a road and it is bad.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives a measured number with a unit', uses: '\\d+\\s*(mph|seconds|s\\b|ft|feet|%|percent|vehicles)', flags: 'i' },
            { name: 'Makes a suggestion', uses: 'suggest|recommend', flags: 'i' },
            { name: 'Makes no guarantee', lacks: 'guarantee|always safe|never', flags: 'i' },
          ],
          hints: [
            'First sentence: the crossing, the day and what you measured.',
            'Then two findings, each with a number and the standard it falls short of.',
            'Last: what you suggest, and that a city engineer would design it.',
          ],
          solution: 'On a weekday afternoon I studied the crosswalk at Elm Street and 3rd Avenue, counting traffic and timing the signal and 20 cars. The clearance after the walk lasts 14 seconds, but the 63 ft crossing needs 18 seconds at 3.5 ft/s. Of the cars timed, 85% went 33 mph or less on a 25 mph street. I suggest lengthening the pedestrian clearance and studying speed cushions, for the city’s engineers to review and design.',
          review: 'Look for the answer first, real numbers with units, findings kept apart from suggestions, and no overclaiming.',
          after: 'Ten seconds of reading, and the reader knows what you found and what you ask. That is a summary.',
        },
      },
      { say: 'Who reads it? Cities take requests through 311, online forms or the transportation department’s email. A council member’s office is another door.' },
      { say: 'Keep the cover email short and polite: who you are, what you studied, one line of findings, the memo attached, and thanks.' },
      {
        check: {
          ask: 'Who is the best reader for a memo suggesting a longer walk signal?',
          replies: ['The city’s transportation or traffic engineering office', 'A car dealership', 'A national news desk', 'No one; keep it private'],
          right: 0,
          why: 'Signal timing belongs to the city or state agency that runs the signal. Send it there, through 311 or their own request form.',
        },
      },
      {
        say: 'On a résumé, name what you did, with numbers, and do not overclaim. You did a study and made suggestions; you did not design a signal.',
        board: {
          title: 'On a résumé',
          lines: [
            'Conducted a traffic and safety study of a crosswalk',
            'Counted 460 vehicles; timed 20 speeds (85th: 33 mph)',
            'Found walk clearance 4 s short of the 3.5 ft/s rule',
            'Wrote a 2-page memo sent to the city traffic office',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line overclaims?',
          replies: ['Measured 20 speeds and found the 85th percentile', 'Designed and installed a new traffic signal', 'Wrote a memo with suggestions to the city', 'Counted vehicles in 15-minute bins'],
          right: 1,
          why: 'You studied and suggested; a licensed engineer designs, and a city installs. Overclaiming is found out in the first interview question.',
        },
      },
      { say: 'In an interview, tell it as a story: the question, what you measured, a problem you hit and how you handled it, and what you found.' },
      { say: 'Put the memo, your data sheet and photos in one portfolio folder. A PDF you can send in a minute beats a folder you have to explain.' },
      {
        say: 'Where this leads. In the U.S., civil engineers pass the FE exam, work under a licensed engineer, then sit the PE exam. Check your state’s board.',
        board: {
          title: 'What to learn next',
          lines: [
            'The FE exam (NCEES), then work under a PE',
            'The PE exam, usually after about four years',
            'Tools: Synchro, Civil 3D, GIS (QGIS is free)',
            'Later certifications: PTOE, RSP',
            'Join an ITE student chapter',
          ],
        },
      },
      { say: 'Transportation is a wide field: traffic operations, safety, transit, planning, pavements and road design. Your project touched every one.' },
      { pause: 'Any questions? About the memo, the field, or the road from here to a license.' },
      {
        note: {
          prompt: 'Write the two or three sentences you would say about this project in an interview.',
          example: 'I studied a crosswalk near my school. Timing it, I found the clearance 4 seconds short of the standard, and drivers going 33 mph on a 25 street. I sent a memo to the city.',
        },
      },
      { say: 'You can count, time, measure and judge a street now, and say plainly what you found. Every street you walk will look different. Thank you.' },
    ],
    recap: [
      'A two-page memo: the answer first, one data table, findings, suggestions and limitations.',
      'Send it to the agency that can act, through 311 or its request form, with a short cover email.',
      'On a résumé, give what you did with numbers, and never claim a design you did not make.',
      'Next: the FE exam, work under a PE, the PE exam; tools like Synchro, Civil 3D and GIS; ITE.',
    ],
    words: [
      { term: 'memo', means: 'A short, formal document with a summary first, written to one reader.' },
      { term: '311', means: 'A city’s line or website for non-emergency service requests.' },
      { term: 'FE exam', means: 'Fundamentals of Engineering, the first exam toward a U.S. license.' },
      { term: 'PE', means: 'Professional Engineer: a licensed engineer who may seal designs.' },
      { term: 'ITE', means: 'The Institute of Transportation Engineers, the field’s professional society.' },
    ],
    homework: {
      deed: 'Finish your two-page memo and send it to the city or one reader',
      how: '1. Assemble the memo: to, from, date, subject; the summary; a site map; one data table; findings; suggestions; limitations. 2. Save it as a PDF. 3. Write two résumé lines in the form of the lesson. 4. Send it with a short cover email to your city’s transportation office, through 311 or its request form, or to a teacher, and ask for one comment. 5. Keep the PDF, the lines and any reply in your portfolio folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A lane carries 30 vehicles per mile at 50 mph. What is the flow in vehicles per hour?',
    replies: ['80 veh/h', '0.6 veh/h', '1,500 veh/h', '15,000 veh/h'],
    right: 2,
    why: 'q = k × u = 30 × 50 = 1,500 veh/h. Vehicles per mile times miles per hour leaves vehicles per hour.',
  },
  {
    ask: 'In the Greenshields model, where on the flow curve is capacity?',
    replies: [
      'At half the jam density',
      'At jam density',
      'At zero density',
      'At free-flow speed',
    ],
    right: 0,
    why: 'Flow is zero at both ends of the curve: no cars, or stopped cars. In between it peaks at half of jam density, where speed is half of free-flow speed.',
  },
  {
    ask: 'A road is at its busiest, just past the peak of the flow curve, and more cars keep entering. What is the most likely result?',
    replies: [
      'Flow rises steadily',
      'Speeds rise',
      'Nothing changes',
      'Flow falls and a jam forms',
    ],
    right: 3,
    why: 'Past the peak, extra density slows everyone so much that fewer vehicles pass each hour. That is how a jam starts.',
  },
  {
    ask: 'Stopping sight distance has two parts. What are they?',
    replies: [
      'Brake wear and tire grip',
      'Reaction distance and braking distance',
      'Road width and lane count',
      'Curve radius and grade',
    ],
    right: 1,
    why: 'The car travels at full speed during the reaction time, then slows during braking. Both grow with speed, and braking grows with its square.',
  },
  {
    ask: 'At 40 mph, level road, t = 2.5 s and a = 11.2 ft/s², about what is the stopping sight distance?',
    replies: ['150 ft', '200 ft', '300 ft', '450 ft'],
    right: 2,
    why: 'Reaction: 1.47 × 40 × 2.5 = 147 ft. Braking: 1.075 × 1,600 ÷ 11.2 = 154 ft. Total 301 ft, which the design table gives as 305.',
  },
  {
    ask: 'A curve is to carry 30 mph with e = 0.06 and f = 0.20. What is the smallest radius, using R = V² ÷ 15(e + f)?',
    replies: ['231 ft', '115 ft', '600 ft', '58 ft'],
    right: 0,
    why: 'R = 900 ÷ (15 × 0.26) = 900 ÷ 3.9 = 231 ft. A higher design speed would call for a much larger radius.',
  },
  {
    ask: 'A crest curve joins a +2% grade to a −3% grade. With K = 44 ft per percent, how long is it?',
    replies: ['44 ft', '88 ft', '132 ft', '220 ft'],
    right: 3,
    why: 'A = |−3 − 2| = 5 percent. L = K × A = 44 × 5 = 220 ft. The change in grade counts the full swing from uphill to downhill.',
  },
  {
    ask: 'A signal has L = 10 s of lost time and Y = 0.50. Using Webster’s formula, what cycle length results?',
    replies: ['40 s', '30 s', '60 s', '20 s'],
    right: 0,
    why: 'C = (1.5 × 10 + 5) ÷ (1 − 0.5) = 20 ÷ 0.5 = 40 s. The nearer Y gets to 1, the longer the cycle.',
  },
  {
    ask: 'An intersection’s average control delay is 70 s per vehicle. What is its level of service?',
    replies: ['LOS C', 'LOS D', 'LOS E', 'LOS F'],
    right: 2,
    why: 'Signals: E covers 55 to 80 seconds. D is 35–55. F is over 80, where demand exceeds capacity.',
  },
  {
    ask: 'Compared with an 18-kip single axle, about how much damage does a 36-kip single axle do per pass?',
    replies: ['2 times', '16 times', '4 times', '8 times'],
    right: 1,
    why: 'Using the fourth-power rule, (36 ÷ 18)^4 = 2^4 = 16 ESALs. Doubling the load multiplies damage by 16.',
  },
  {
    ask: 'An approach carried 1,600 vehicles in its peak hour, and 500 in its busiest 15 minutes. What is the peak hour factor?',
    replies: ['3.20', '0.31', '1.25', '0.80'],
    right: 3,
    why: 'PHF = V ÷ (4 × V15) = 1,600 ÷ (4 × 500) = 1,600 ÷ 2,000 = 0.80. The design flow rate is 1,600 ÷ 0.80 = 2,000 veh/h.',
  },
  {
    ask: 'Two cars drive the same mile, one at 30 mph and one at 60 mph. What is their space-mean speed?',
    replies: ['45 mph', '40 mph', '50 mph', '35 mph'],
    right: 1,
    why: 'Times are 2 and 1 minutes, 1.5 on average: 1 mile in 1.5 minutes is 40 mph. The plain average, 45, is the time-mean speed.',
  },
  {
    ask: 'A curve has R = 1,000 ft and a design speed of 50 mph, with f = 0.14. What superelevation does it need?',
    replies: ['About 2.7%', 'About 16.7%', 'About 14%', 'About 0.27%'],
    right: 0,
    why: 'e = V² ÷ (15R) − f = 2,500 ÷ 15,000 − 0.14 = 0.167 − 0.14 = 0.027, about 2.7%.',
  },
  {
    ask: 'A crosswalk is 70 ft long. At the design walking speed of 3.5 ft/s, how long should the pedestrian clearance be?',
    replies: ['10 s', '24.5 s', '20 s', '35 s'],
    right: 2,
    why: 'Clearance = length ÷ 3.5 ft/s = 70 ÷ 3.5 = 20 seconds, shown after the walk interval, mostly as flashing don’t-walk.',
  },
  {
    ask: 'An intersection had 6 crashes in 2 years with 15,000 vehicles entering a day. What is its rate per million entering vehicles?',
    replies: ['About 0.27', 'About 0.55', 'About 5.5', 'About 1.10'],
    right: 1,
    why: 'Rate = 6 × 10⁶ ÷ (365 × 2 × 15,000) = 6,000,000 ÷ 10,950,000 = 0.55 crashes per million entering vehicles.',
  },
  {
    ask: 'A 30,000 sq ft store makes 8 peak-hour trips per 1,000 sq ft, and 25% are pass-by. How many new trips does it add?',
    replies: ['240', '60', '320', '180'],
    right: 3,
    why: 'Total = 30 × 8 = 240 trips. Pass-by = 25% = 60. New trips = 240 − 60 = 180 in the peak hour.',
  },
  {
    ask: 'In a speed study of 40 speeds sorted from slowest to fastest, which reading is the 85th percentile speed?',
    replies: ['The 34th', 'The 6th', 'The 85th', 'The 20th'],
    right: 0,
    why: '0.85 × 40 = 34, so the 34th speed counted up from the slowest. The 20th would be the median.',
  },
  {
    ask: 'A site expects 4 crashes a year. A countermeasure with a CMF of 0.65 is installed. How many crashes a year are expected after?',
    replies: ['6.2', '1.4', '2.6', '3.35'],
    right: 2,
    why: 'Expected after = before × CMF = 4 × 0.65 = 2.6 crashes a year, a cut of 35%.',
  },
  {
    ask: 'Residents ask for stop signs to slow traffic on their street. Why do traffic engineers usually decline?',
    replies: ['Stop signs cost too much', 'Only the state may install them', 'They would make the street too quiet', 'The MUTCD advises against it; drivers speed between signs and roll through'],
    right: 3,
    why: 'The MUTCD says stop signs are not for speed control. Traffic calming that changes the street’s shape, like humps or chicanes, slows drivers instead.',
  },
  {
    ask: 'A street has a Pavement Condition Index of 80. Which treatment usually fits best?',
    replies: ['A full rebuild', 'A seal, such as a crack seal or slurry seal', 'Mill and overlay', 'Nothing, ever again'],
    right: 1,
    why: 'Good streets get cheap preservation, which keeps them good. Overlays fit fair streets, and rebuilds the failed ones below about 50.',
  },
];
