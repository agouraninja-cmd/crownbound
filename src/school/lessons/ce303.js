// CE 303 — Transportation Engineering. Professor Dana Yellowhorse, the Strong
// Floor, in the Builders' Yard. Four lessons and the final test; the shape is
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
];
