// SC 201 — Resistance Training: Technique. Professor Dominic Tuilagi, the
// Strength Room (the Fieldhouse, Laurelcrest). The squat, hinge, press and
// pull and how each is done and coached; setting a rack and spotting; the
// Olympic lifts and the steps they are taught in; and the cues and fixes for
// the commonest faults. Its stations: 0 the demonstration table (a dowel for
// the Olympic lifts), 1 the lifting platforms (Mele: a squat, a rack, a
// lifter to coach). Needs KIN 101. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sc201-1',
    title: 'The big lifts: squat, hinge, press, pull',
    minutes: 14,
    goals: [
      'Name the four basic movement patterns and one lift for each',
      'Describe the setup, path and finish of the squat and the deadlift',
      'Add up plates to find the load on a barbell',
    ],
    steps: [
      {
        say: "Welcome to the Strength Room. I'm Professor Tuilagi. Here you learn to lift well, and to teach it, because a strong lifter who is hurt is not strong.",
        board: {
          title: 'SC 201 · Lesson 1: The big lifts',
          lines: [
            'Four patterns: squat, hinge, press, pull',
            'Squat and hinge: the legs and hips',
            'Press and pull: the upper body',
            'Technique first, then weight',
          ],
        },
      },
      { say: 'Almost every strength movement is one of four patterns. Learn those four and you can coach a stranger on any machine in any gym.' },
      {
        say: 'Squat: bend knees and hips together, then stand. Hinge: push the hips back, knees only slightly bent. Press: push away. Pull: bring toward you.',
        board: {
          title: 'The four patterns',
          lines: [
            'Squat: knees and hips bend together (back squat, front squat)',
            'Hinge: hips go back, shins stay near vertical (deadlift)',
            'Press: push the weight away (bench, overhead press)',
            'Pull: draw the weight in (barbell row, pull-up)',
          ],
        },
      },
      { say: 'Start with the squat. The bar rests across your upper back. High bar sits on the muscles at the top of the back, and low bar sits a little lower.' },
      {
        say: 'Feet about shoulder width, toes turned out a bit. Big breath into the belly, brace as if about to be poked, then sit down between your hips.',
        board: {
          title: 'Back squat: the setup and the path',
          lines: [
            'Bar tight on the upper back, elbows down',
            'Feet shoulder width, toes out 15–30°, whole foot down',
            'Breathe in and brace, hips and knees bend together',
            'Knees follow the toes. Depth: hip crease below top of knee',
            'Stand up with chest and hips rising together',
          ],
        },
      },
      { say: 'Bracing matters. A big breath and a tight midsection make a stiff trunk, so your spine stays steady while your legs drive the bar.' },
      {
        check: {
          ask: 'Which of these is the best way to tell whether a squat is deep enough?',
          replies: [
            'The thighs stop above parallel to the floor',
            'The hip crease passes below the top of the knee',
            'The bar reaches the height of the lifter\'s knees',
            'The lifter feels the thighs burn',
          ],
          right: 1,
          why: 'The standard depth is the hip crease below the top of the knee. Stopping above parallel is a partial squat, the bar height says nothing about depth, and burn is only effort.',
        },
      },
      {
        say: 'Now the hinge, shown by the deadlift. The bar starts on the floor over the middle of your foot. Hips go back, back flat, grip outside your legs.',
        board: {
          title: 'Deadlift',
          lines: [
            'Bar over mid-foot, shins close to the bar',
            'Hips back, spine flat from head to tailbone',
            'Shoulders over or just in front of the bar, lats tight',
            'Push the floor away; bar travels close to the legs',
            'Finish tall, hips and knees locked, no leaning back',
          ],
        },
      },
      { say: 'The hinge is different from the squat. In a squat the knees travel forward a lot. In a hinge the hips travel back and the shins stay nearly upright.' },
      {
        lab: {
          title: 'Watching a squat from two sides',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele is squatting an empty bar. Watch from the side and the front, as a coach should.',
          steps: [
            {
              do: 'Watch from the side',
              see: 'Mele sets her feet, braces and sits. Her torso leans forward a little, her heels stay flat, and the bar moves straight up and down over the middle of her foot.',
            },
            {
              do: 'Judge the bar path',
              ask: 'Where does a good squat keep the bar, seen from the side?',
              replies: ['Over the middle of the foot, in a straight line', 'Far in front of the toes', 'Over the heels'],
              right: 0,
              why: 'The bar and the body balance over the middle of the foot. If the bar drifts forward or back, the lifter loses balance and has to fight to stay up.',
            },
            {
              do: 'Watch from the front',
              see: 'Mele goes down again. This time her knees point in the same direction as her toes all the way, and they do not wobble inward.',
            },
            {
              do: 'Check the depth on the last rep',
              ask: 'On the last rep her hip crease dips just below the top of her knees. What is that?',
              replies: ['A full-depth squat', 'A quarter squat', 'Not enough, since it needs to touch the floor'],
              right: 0,
              why: 'Hip crease below the top of the knee is the standard depth. A quarter squat stays well above it, and nobody needs to touch the floor.',
            },
          ],
          record: 'In your own words: what do you check on a squat from the side, and what from the front?',
          after: 'Side for the bar path and depth, front for the knees. A coach moves around the lifter and does not stand in one place.',
        },
      },
      { say: 'A front squat holds the bar on the front of the shoulders. It keeps the torso more upright, and it is the position you will need for the clean.' },
      { say: 'Press and pull keep the upper body honest. The bench press and overhead press push. The row and the pull-up pull. You need both to stay balanced.' },
      {
        say: 'Bench: feet flat, shoulder blades pinched, bar to the lower chest, elbows about 45 to 75 degrees out. Row: hinge, back flat, pull to the lower ribs.',
        board: {
          title: 'Press and pull in short',
          lines: [
            'Bench: feet flat, shoulder blades back, butt on the bench',
            'Bar touches the lower chest, then presses up',
            'Overhead press: squeeze the glutes, bar close to the face',
            'Barbell row: hinge, flat back, pull to the lower ribs',
            'Pull-up: start hanging, chin over the bar',
          ],
        },
      },
      {
        check: {
          ask: 'A lifter hangs from a bar, then pulls until his chin is over it. Which pattern is that?',
          replies: ['Press', 'Squat', 'Pull', 'Hinge'],
          right: 2,
          why: 'Bringing the load toward the body is a pull. The pull-up is a vertical pull, and the barbell row is a horizontal one.',
        },
      },
      {
        solve: {
          title: 'The load on the bar',
          prompt: 'A lifter squats with a 45 lb barbell. On each side she puts two 45 lb plates, one 25 lb plate and one 10 lb plate. What is the total load, in pounds?',
          answer: 295,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            'Add up one side first: 45 + 45 + 25 + 10.',
            'One side is 125 lb. Double it for both sides, then add the 45 lb bar.',
          ],
          solution: 'One side: 45 + 45 + 25 + 10 = 125 lb. Two sides: 2 × 125 = 250 lb. Add the 45 lb bar: 250 + 45 = 295 lb. Always count both sides and the bar.',
          after: 'Count the bar every time. Beginners forget it and underrate the load.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a hinge different from a squat, and which lift shows each?',
          look: ['hips', 'knees', 'deadlift', 'squat'],
          model: 'In a squat the knees and hips both bend and the knees travel forward, as in the back squat. In a hinge the hips go back while the shins stay nearly upright and the back stays flat, as in the deadlift.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how to set up a rack and spot a lift, so the heavy weights are safe to try.' },
    ],
    recap: [
      'Almost every lift is a squat, a hinge, a press or a pull. Learn the four patterns.',
      'In a squat, brace, bend hips and knees together, keep the knees over the toes and reach hip crease below the top of the knee.',
      'In a deadlift the hips go back, the spine stays flat and the bar travels close to the legs.',
      'Total load is the plates on both sides plus the bar.',
    ],
    words: [
      { term: 'brace', means: 'to hold the trunk stiff with a big breath and a tight middle before a lift' },
      { term: 'hinge', means: 'bending at the hips with the back flat, as in a deadlift' },
      { term: 'hip crease', means: 'the fold at the front of the hip, used to judge squat depth' },
      { term: 'neutral spine', means: 'the natural curves of the back held steady under load' },
      { term: 'knurling', means: 'the rough cross-hatch on a barbell grip' },
    ],
    homework: {
      deed: 'Film a bodyweight squat from the side and the front',
      how: 'Prop your phone and film five bodyweight squats from the side and five from the front. Watch for: heels flat, knees over toes, hip crease below the top of the knee, back steady. Write one thing that looked good and one to improve.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sc201-2',
    title: 'Spotting, safety and rack setup',
    minutes: 13,
    goals: [
      'Set hooks and safety arms for a squat and a bench press',
      'Load a bar evenly and secure it',
      'Spot a bench press: signals, hand-off and when to touch the bar',
    ],
    steps: [
      {
        say: 'Welcome back. Rule one of a strength room: nobody should be afraid of the bar, and nobody should be surprised by it. Setup is how you make that true.',
        board: {
          title: 'SC 201 · Lesson 2: Spotting and safety',
          lines: [
            'The rack: hooks and safety arms',
            'Loading the bar evenly',
            'Spotting a bench',
            'A plan for the failed rep',
          ],
        },
      },
      { say: 'Before every set, take thirty seconds: look at the bar, the floor, the plates, the collars and the people nearby. It is cheap and it works.' },
      { say: 'Heavy lifting is not what hurts most people. Trouble comes when a lift goes wrong and nobody planned what would happen next.' },
      {
        say: 'A power rack has two parts that matter: the hooks the bar rests on, and the safety arms below it that catch it if a lift fails.',
        board: {
          title: 'The rack',
          lines: [
            'Hooks (J-hooks): hold the bar at the start of the lift',
            'Safety arms or pins: catch the bar if the lifter fails',
            'Squat: hooks about mid-chest, so you unrack with a small dip',
            'Squat: safeties just below your lowest depth',
            'Bench: safeties just above the chest',
          ],
        },
      },
      {
        say: 'Loading is part of safety. Slide plates on one at a time, biggest nearest the lifter, match both sides, and clamp the collars on.',
        board: {
          title: 'Loading the bar',
          lines: [
            'Check the bar and floor before you load',
            'Biggest plates inside, smaller ones outside',
            'Same plates on both sides, every time',
            'Collars on before the bar leaves the rack',
          ],
        },
      },
      { say: 'Set the hooks so the lifter can take the bar off with only a small dip. If they must stand on their toes to unrack it, the hooks are too high.' },
      { say: 'Set the safety arms just below the bottom of the squat. A stuck lifter sinks lower, the bar settles on the arms, and he steps out.' },
      {
        check: {
          ask: 'A lifter squats 3 inches below parallel and his safety arms are set a foot below that. What is the risk?',
          replies: [
            'None, lower is always safer',
            'If he fails at the bottom, the arms are too low to catch the bar and he is stuck under it',
            'The bar will not fit in the rack',
            'He will not be able to unrack it',
          ],
          right: 1,
          why: 'Safeties set far below his lowest depth cannot help a lifter stuck at the bottom: the bar is still on him and nothing takes it. They go just below the lowest depth.',
        },
      },
      {
        lab: {
          title: 'Set the rack for Dev',
          at: 1,
          intro: 'Come over to the lifting platforms. Dev is about to back squat, and Mele wants you to set the rack. Take your time.',
          steps: [
            {
              do: 'Set the hooks for Dev',
              ask: 'Dev is 5 foot 10. Where do you set the hooks?',
              replies: [
                'About mid-chest, so he unracks with a small dip',
                'At his knees, so he can pick it up easily',
                'Above his head, so he must stand tall',
              ],
              right: 0,
              why: 'Mid-chest lets him get under the bar and stand with a small dip. Lower hooks make him bend to unrack, and higher ones leave him on his toes.',
            },
            {
              do: 'Set the safety arms',
              ask: 'Where do the safety arms go?',
              replies: [
                'Just below the lowest point of his squat',
                'At the height of his hips when standing',
                'At the floor',
              ],
              right: 0,
              why: 'Just below his bottom position, so the bar lands on the arms if he is stuck. At the floor, or above his depth, defeats the purpose.',
            },
            {
              do: 'Load the bar',
              see: 'You load 45 lb and 25 lb on the left. On the right, Mele loads 45 lb and 45 lb. You look, and the bar is slightly tipped toward the heavier side.',
            },
            {
              do: 'Correct the load',
              ask: 'What is wrong, and what is the fix?',
              replies: [
                'Uneven plates; match both sides, then add collars',
                'Nothing; the lifter can balance it',
                'Only the collars are missing; add them and go',
              ],
              right: 0,
              why: 'Uneven loading tips the bar as soon as it leaves the rack. Match both sides, plate for plate, and secure them with collars so they cannot slide.',
            },
          ],
          record: 'In your own words: write your pre-lift rack checklist in five lines.',
          after: 'A thirty-second setup check prevents the long trip to the doctor. Make it a habit before every set.',
        },
      },
      {
        say: 'Now spotting. The bench is the lift where a spotter matters most. A bar on the chest can pin a person, so a spot or safety arms are not optional.',
        board: {
          title: 'Spotting a bench press',
          lines: [
            'Spotter stands behind the head, feet shoulder width',
            'Ask: "How many reps? Want a lift-off?"',
            'Lift-off: hands under the bar, help it out, let go',
            'During the set: hands close to the bar, not on it',
            'Touch only if the bar stops rising or the lifter signals',
          ],
        },
      },
      { say: 'A good spotter stays calm and quiet. They do not touch the bar during a normal rep. They are ready, and the lifter should hardly know they are there.' },
      { say: 'If the bar stalls, the spotter helps just enough to finish the rep, or to rack it, and the set is over. Do not turn a failed rep into a tug of war.' },
      { say: 'A heavy squat is different: one spotter cannot catch it. Use safety arms. Deadlifts and overhead presses are usually not spotted. The lifter lets go.' },
      {
        check: {
          ask: 'During a bench set the bar is moving slowly but still rising. When should the spotter touch it?',
          replies: [
            'Right away, to help the lifter finish',
            'Only when the bar stops moving up or the lifter asks',
            'Never, even if the lifter is pinned',
            'At the halfway point of every rep',
          ],
          right: 1,
          why: 'A slow rep is still a made rep, and a spotter who pulls too soon takes the set away from the lifter. Touch it only when it stops or when you are asked.',
        },
      },
      {
        solve: {
          title: 'Loading a bench press',
          prompt: 'A lifter wants to bench 185 lb on a 45 lb barbell, with the same plates on each side. How many pounds of plates go on each side?',
          answer: 70,
          tolerance: 0.5,
          unit: 'lb per side',
          hints: [
            'Subtract the bar first: 185 − 45.',
            'That leaves 140 lb of plates, shared by two sides: 140 ÷ 2.',
          ],
          solution: 'Plates total = 185 − 45 = 140 lb. Divide between two sides: 140 ÷ 2 = 70 lb each. That is a 45 lb plate and a 25 lb plate on each side.',
          after: 'Now check the arithmetic the other way: 45 + 2 × 70 = 185.',
        },
      },
      {
        note: {
          prompt: 'Write your own plan for a failed rep on the squat and on the bench: what you do, and what your spotter does.',
          example: 'Squat: sit onto the safeties and slide out. Bench: stop, spotter helps, rack it together.',
        },
      },
      { pause: PAUSE },
      { say: 'Last point: if you lift alone, you are your own spotter. Use the safety arms, and pick weights you can control. Pride is the thing that hurts people.' },
    ],
    recap: [
      'Set the hooks so the lifter unracks with a small dip, and the safety arms just below the lowest depth of the squat.',
      'Load both sides the same, and secure the plates with collars.',
      'A bench spotter stands behind the head, hands off the bar unless it stops or the lifter signals.',
      'Plan the failed rep before the set begins, and use safeties when lifting alone.',
    ],
    words: [
      { term: 'spotter', means: 'a person who stands ready to help if a lift fails' },
      { term: 'safety arms', means: 'bars in the rack that catch the barbell if a lift fails' },
      { term: 'J-hooks', means: 'the cups on the rack that hold the bar at the start' },
      { term: 'lift-off', means: 'the spotter\'s help taking the bar out of the hooks' },
      { term: 'collar', means: 'a clamp that holds plates on the bar' },
    ],
    homework: {
      deed: 'Walk a gym and check three racks against the setup list',
      how: 'In your gym, look at three racks or benches. For each, check: are safety arms or pins set, are the hooks at a sensible height, is the bar loaded evenly, are collars used. Write what you saw. Tell a staff member if something is unsafe.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sc201-3',
    title: 'Olympic lifts and their teaching steps',
    minutes: 13,
    goals: [
      'Name the snatch, the clean and the jerk, and what each one does',
      'List the positions and teaching steps in order, from simple to full lift',
      'Say why bumper plates, collars and a platform matter',
    ],
    steps: [
      {
        say: 'Welcome back. Today: the Olympic lifts. They are fast, athletic and technical, and the way to learn them is in small pieces.',
        board: {
          title: 'SC 201 · Lesson 3: Olympic lifts',
          lines: [
            'Snatch: floor to overhead in one move',
            'Clean: floor to the shoulders',
            'Jerk: shoulders to overhead',
            'Clean and jerk: the two together',
          ],
        },
      },
      { say: 'The two lifts contested in weightlifting are the snatch and the clean and jerk. Coaches use them to train power, speed and coordination.' },
      {
        say: 'Both start the same way: a pull from the floor, a violent extension of ankles, knees and hips, and then the lifter drops under the bar to catch it.',
        board: {
          title: 'The pull, in parts',
          lines: [
            'First pull: floor to just above the knee, bar close',
            'Transition: knees move back, bar to the mid-thigh',
            'Second pull: jump and shrug, ankles, knees, hips extend',
            'Turnover: pull under the bar',
            'Catch: front rack for the clean, overhead for the snatch',
          ],
        },
      },
      { say: 'Grip matters. Most lifters use a hook grip: the thumb goes under the fingers, so the bar cannot slip out of the hand during the pull.' },
      { say: 'Arms stay straight until the hips have finished extending. Then they bend. If the arms bend early, the bar stays low and the lifter swings it out.' },
      {
        check: {
          ask: 'In a clean, when should the arms bend?',
          replies: [
            'At the start of the pull from the floor',
            'After the hips and legs have finished extending',
            'Before the knees pass the bar',
            'Never; the arms stay straight in the catch',
          ],
          right: 1,
          why: 'The legs and hips make the power, and the arms are just hooks until they finish. Bending early wastes the power and swings the bar away.',
        },
      },
      { say: 'The way to teach it is to start at the end of the lift and work back. Teach the position first, then the jump, then the pull from the floor.' },
      {
        say: 'A common order for the clean: rack position and front squat, jump and shrug from the hang, a hang power clean, and last the full clean from the floor.',
        board: {
          title: 'Teaching the clean',
          lines: [
            '1. Front rack position and front squat',
            '2. Clean pull from the hang (jump and shrug)',
            '3. Hang power clean: catch the bar above parallel',
            '4. Full clean from the floor',
            'Jerk: push press, then push jerk, then split jerk',
          ],
        },
      },
      {
        lab: {
          title: 'The clean with a dowel',
          at: 0,
          intro: 'Come over to the demonstration table. We practice with a light dowel first, because no one learns the clean by trying it heavy.',
          steps: [
            {
              do: 'Take the hang position',
              see: 'You hold the dowel at the mid-thigh, knees slightly bent, hips back, shoulders over the bar, arms long and loose.',
            },
            {
              do: 'Jump and shrug',
              see: 'You drive the floor away, extend ankles, knees and hips, and shrug your shoulders. The dowel rises to about the belly with your arms still straight.',
            },
            {
              do: 'Pull under to the front rack',
              ask: 'Now the dowel is at belly height. What happens next?',
              replies: [
                'The elbows swing fast under the bar and up, and the bar lands on the shoulders',
                'The arms curl the bar up to the chin',
                'You lean back and let the bar fall',
              ],
              right: 0,
              why: 'The elbows whip under and up, so the bar lands on the front of the shoulders. A curl uses the arms and ends at the chin, which is not a clean.',
            },
            {
              do: 'Check the rack position',
              ask: 'In a good front rack, where are the elbows?',
              replies: ['Pointing forward and high, with the bar on the shoulders', 'Pointing down at the floor', 'Tucked behind the back'],
              right: 0,
              why: 'High elbows keep the upper back flat and the bar resting on the shoulders. If they drop, the bar rolls forward and falls.',
            },
          ],
          record: 'In your own words: why do we teach the clean in parts and not all at once?',
          after: 'Position first, speed later, weight last. That order protects the lifter, and it also speeds up learning.',
        },
      },
      { say: 'The snatch has the same logic. Start with the overhead squat, then a snatch balance, then the hang power snatch, then the full lift.' },
      { say: 'The jerk gets the bar from the shoulders to overhead. Dip a few inches, drive up hard, then split the feet or dip under to catch it with locked arms.' },
      { say: 'Those lifts demand mobility in the ankles, hips, upper back and shoulders. If a lifter cannot hold the rack or overhead position, work on that first.' },
      {
        say: 'Equipment matters. Use bumper plates, a platform, and collars. When a lift fails, the lifter lets go and steps away, and the bar bounces and rolls.',
        board: {
          title: 'Safety for the Olympic lifts',
          lines: [
            'Bumper plates and a platform: the bar can be dropped',
            'Collars on: plates must not slide in a drop',
            'Clear the space around the platform',
            'Missed lift: let go and step away, never ride the bar down',
            'Learn from a qualified coach (USA Weightlifting trains them)',
          ],
        },
      },
      {
        check: {
          ask: 'A snatch goes overhead but the lifter loses balance backward. What should he do?',
          replies: [
            'Hold on and try to bring it forward',
            'Let go of the bar and step out of its way',
            'Bend his arms to pull it back down',
            'Squat to protect the bar',
          ],
          right: 1,
          why: 'Let go and step clear. Holding on can twist the shoulders or drag the lifter into the bar. That is also why bumpers and a platform are required.',
        },
      },
      {
        solve: {
          title: 'Loading bumper plates in kilograms',
          prompt: 'A 20 kg barbell has a 25 kg, a 10 kg, a 5 kg and a 2.5 kg bumper plate on each side. What is the total load, in kilograms?',
          answer: 105,
          tolerance: 0.5,
          unit: 'kg',
          hints: [
            'Add one side first: 25 + 10 + 5 + 2.5.',
            'One side is 42.5 kg. Double it for both sides, then add the 20 kg bar.',
          ],
          solution: 'One side: 25 + 10 + 5 + 2.5 = 42.5 kg. Two sides: 85 kg. Add the 20 kg bar: 85 + 20 = 105 kg.',
          after: 'Weightlifters work in kilograms, so get used to it. A kilogram is about 2.2 pounds.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we start teaching an Olympic lift from the end position and work back to the floor?',
          look: ['position', 'simple', 'steps', 'speed'],
          model: 'The catch and the finish are the hardest positions to hold. If a lifter learns them first, light and slow, then every added piece builds on a position he already owns, and the fast pull from the floor comes last.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last piece: how to coach. What to say to a lifter, and how to fix what you see.' },
    ],
    recap: [
      'The snatch takes the bar floor to overhead. The clean takes it to the shoulders, and the jerk drives it overhead.',
      'The power comes from the ankles, knees and hips. The arms stay straight until the extension is done.',
      'Teach from the end: rack position, then the jump and shrug, then the hang, then the floor.',
      'Use bumpers, a platform and collars, and on a missed lift let go and step away.',
    ],
    words: [
      { term: 'snatch', means: 'an Olympic lift taking the bar from the floor to overhead in one movement' },
      { term: 'clean', means: 'an Olympic lift taking the bar from the floor to the shoulders' },
      { term: 'jerk', means: 'driving the bar from the shoulders to overhead with a dip and drive' },
      { term: 'front rack', means: 'the catch position: bar on the shoulders, elbows high' },
      { term: 'triple extension', means: 'ankles, knees and hips all extending in the second pull' },
      { term: 'bumper plates', means: 'thick rubber plates made to be dropped' },
    ],
    homework: {
      deed: 'Practice the clean position with a broomstick for 10 minutes',
      how: 'With a broomstick or light dowel, practice the hang position, then the jump and shrug, then catching in a front rack with high elbows. Film from the side. Check that your arms stay straight until your hips extend.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sc201-4',
    title: 'Coaching cues and fixing common faults',
    minutes: 14,
    goals: [
      'Give a short, useful cue that points at the effect of the movement',
      'Name the commonest faults in the squat, deadlift and bench',
      'Pick the right fix, and know when to stop and refer',
    ],
    steps: [
      {
        say: 'Welcome back. You know the lifts and the rack. Today is the part that makes a coach: what to say, and when, to a person who is lifting.',
        board: {
          title: 'SC 201 · Lesson 4: Cues and faults',
          lines: [
            'See the lift before you speak',
            'One cue at a time',
            'Say what to do, not what not to do',
            'Know when to stop and refer',
          ],
        },
      },
      { say: 'Watch the whole set first, from the side and the front. Do not talk during the rep. A lifter cannot listen with a heavy bar on the back.' },
      { say: 'A phone helps. Film a set from the side and show it. Lifters often cannot feel a fault until they see it.' },
      { say: 'Then pick the biggest fault, the one that causes the others. Fix that one. Fixing three at once means the lifter fixes none.' },
      {
        say: 'Cues work best short and about the effect. "Push the floor away" beats "extend your knees and hips." Learning research favors an external focus.',
        board: {
          title: 'Good cues',
          lines: [
            'Short: 2 to 5 words',
            'External: about the bar, the floor, the target',
            'Positive: say what to do',
            '"Push the floor apart" not "don\'t let your knees cave"',
            '"Chest up" and "hips back"',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the best cue for a lifter whose heels rise in the squat?',
          replies: [
            '"Do not lift your heels"',
            '"Press your whole foot into the floor"',
            '"Contract your quads harder"',
            '"Try to be more flexible"',
          ],
          right: 1,
          why: 'It is short, positive and about the floor. A negative cue names the error, and the others give no direction the lifter can act on in the middle of a rep.',
        },
      },
      { say: 'The squat has a few classic faults. Knees collapse inward. The heels rise. The hips shoot up first, so the squat turns into a good morning.' },
      {
        say: 'For caving knees: cue "push the floor apart", lower the weight, check the feet are turned out. For a good morning: "chest up, back into the bar."',
        board: {
          title: 'Common faults and first fixes',
          lines: [
            'Squat, knees cave: "push the floor apart", lighter load',
            'Squat, heels rise: "whole foot down", check stance',
            'Squat, hips rise first: "chest up", slower descent',
            'Deadlift, hips shoot up: "push the floor", lighter load',
            'Bench, bounce off chest: pause the bar on the chest',
          ],
        },
      },
      { say: 'Deadlift: if the hips shoot up first and the back rounds, the back is doing the work. Lower the load and cue "push the floor away".' },
      { say: 'Bench: if the lifter bounces the bar off the chest, ask for a one-second pause on the chest. If the butt comes off the bench, the weight is too heavy.' },
      {
        lab: {
          title: 'Coaching Kai at the platform',
          at: 1,
          intro: 'Come over to the lifting platforms. Kai is going to lift and Mele has asked you to coach. Watch first, then cue.',
          steps: [
            {
              do: 'Watch Kai squat from the front',
              see: 'On the way up, Kai\'s knees drift inward in each rep, and his feet are pointed straight forward. The weight is moderate.',
            },
            {
              do: 'Choose the cue',
              ask: 'Which cue do you give?',
              replies: ['"Push the floor apart"', '"Don\'t let your knees cave"', '"Activate your glute medius"'],
              right: 0,
              why: 'A short, positive cue about the floor is easy to use mid-rep. The negative cue names the fault and the anatomy lesson is too much to think about under a bar.',
            },
            {
              do: 'Watch Kai deadlift',
              see: 'Kai pulls and his hips rise first. His back rounds a little, and the bar swings out from his legs and stalls below the knee.',
            },
            {
              do: 'Decide the fix',
              ask: 'What is the best first change?',
              replies: [
                'Add weight so he focuses',
                'Lower the load, reset his setup and cue "push the floor away"',
                'Have him pull faster',
              ],
              right: 1,
              why: 'The load is too heavy for this setup. Lowering it, setting the back flat and cueing a push through the legs lets him learn the pattern safely.',
            },
            {
              do: 'Kai says his low back is stabbing',
              ask: 'Kai says he feels a sharp pain in his low back. What do you do?',
              replies: [
                'Tell him to push through a few more',
                'Stop the lift, ask him to rest, and send him to the athletic trainer or a doctor',
                'Have him stretch and try again',
              ],
              right: 1,
              why: 'Sharp pain is a reason to stop. A coach does not diagnose or push through it. Refer him to someone trained to assess it.',
            },
          ],
          record: 'In your own words: write one cue for each fault in this lab.',
          after: 'Watch, pick one thing, say it short, and stop for pain. That is the whole craft.',
        },
      },
      {
        say: 'How you say it matters too. A good rhythm is: praise what is right, give one cue, let them try it. Then check whether it changed.',
        board: {
          title: 'The coaching loop',
          lines: [
            '1. Watch the set from two angles',
            '2. Name one thing that was good',
            '3. Give one short cue',
            '4. Watch the next set: did it change?',
            '5. Repeat, or lighten the load',
          ],
        },
      },
      {
        check: {
          ask: 'A lifter has caving knees, heels rising and a rounded back all at once. What do you do first?',
          replies: [
            'Give all three cues together',
            'Pick the fault that causes the others, fix it, then move on',
            'Tell her to stop squatting',
            'Add weight so she learns to brace',
          ],
          right: 1,
          why: 'One thing at a time. The root problem, such as the stance or the load, often cures the rest. A pile of cues just confuses a lifter.',
        },
      },
      {
        code: {
          title: 'Write a cue for caving knees',
          kind: 'write',
          prompt: 'A lifter\'s knees cave inward as he stands out of the squat. Write two or three sentences of coaching: a short positive cue, and what you do about the load.',
          starter: 'Don\'t let your knees cave in, and stop leaning forward so much when you squat, and never go that heavy again.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Says what to do, with no "don\'t", "stop" or "never"', lacks: "don'?t|do not|stop|never" },
            { name: 'The cue points at the floor, the feet or the ground', uses: 'floor|feet|foot|ground' },
            { name: 'Says what to do about the weight', uses: 'weight|load|lighter|lower' },
          ],
          hints: [
            'Tell him what to do: push, press or spread something.',
            'Add a sentence on the load: lighten it, then build back up.',
          ],
          solution: 'Push the floor apart with your feet as you stand up. That should keep your knees tracking over your toes. I am going to lower the weight a little, and we will add it back once the knees stay out for every rep.',
          review: 'A short, positive, external cue and a sensible change to the load, without blame or a list of faults.',
          after: 'Short, positive and about the floor. Say that at the platform, and the lifter will hear it.',
        },
      },
      {
        note: {
          prompt: 'Pick the lift you teach most often. Write one fault you expect to see and the cue you will use.',
          example: 'Deadlift: hips rise first. Cue "push the floor away", chest and hips rising together.',
        },
      },
      { pause: PAUSE },
      { say: 'Ask more than you tell. After a cue say, "How did that feel?" A lifter who notices the change owns it.' },
      { say: 'Strength coaching is an act of care. Keep the lifters safe, keep them improving, and they will keep coming back for years.' },
    ],
    recap: [
      'Watch the whole set from two angles before you speak, and choose the one fault that causes the others.',
      'Cues are short, positive and external: "push the floor apart", not "don\'t let your knees cave".',
      'Knees caving, heels rising, hips shooting up and bouncing the bar are common faults, each with a first fix and often a lighter load.',
      'Sharp pain means stop and refer. A coach does not diagnose.',
    ],
    words: [
      { term: 'cue', means: 'a short phrase a coach says to change how a lifter moves' },
      { term: 'external focus', means: 'attention on the effect of the movement, such as the floor or the bar' },
      { term: 'fault', means: 'a movement error that makes a lift less safe or less effective' },
      { term: 'knee valgus', means: 'the knees collapsing inward during a squat' },
      { term: 'good morning (squat fault)', means: 'hips rising faster than the chest, turning the squat into a hinge' },
    ],
    homework: {
      deed: 'Coach a friend through five bodyweight squats',
      how: 'Ask a friend for five bodyweight squats. Watch from the side and front. Give one short positive cue, and watch whether it changes. Ask them how it felt. Write down the cue, the fault, and the result. If they feel pain, stop.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A lifter pulls a barbell from the floor by hinging at the hips with a flat back. Which pattern is this?',
    replies: ['Squat', 'Hinge', 'Press', 'Pull-up'],
    right: 1,
    why: 'The hips going back with a flat back and nearly upright shins is the hinge. A squat bends the knees much more. Press and pull-up are upper-body patterns.',
  },
  {
    ask: 'Which squat reaches the standard depth?',
    replies: ['The thighs stop above parallel', 'The hip crease reaches the height of the knee cap', 'The hip crease drops below the top of the knee', 'The knees bend about 45 degrees'],
    right: 2,
    why: 'The standard depth is the crease of the hip below the top of the knee. Stopping at the top of the knee or above is a partial squat, and a 45 degree bend is a quarter squat.',
  },
  {
    ask: 'A lifter wants 225 lb on the bench with a 45 lb bar. How many pounds of plates go on each side?',
    replies: ['90', '45', '135', '180'],
    right: 0,
    why: '225 − 45 = 180 lb of plates, shared by two sides: 90 lb each. That is two 45 lb plates on each side.',
  },
  {
    ask: 'Where should the safety arms go for a back squat in a power rack?',
    replies: ['At the floor, so the bar falls all the way', 'At shoulder height, above the lifter', 'Level with the hooks, to save adjustment', 'Just below the lowest depth of the squat'],
    right: 3,
    why: 'Just below the bottom position, so the bar lands on them when a lift fails and the lifter can slide out. Arms at the floor or above the depth do not protect.',
  },
  {
    ask: 'During a bench set the bar slows but still rises. What does a good spotter do?',
    replies: ['Pulls at once to finish the rep', 'Keeps hands close, ready, and touches only if the bar stops', 'Takes the bar and ends the set', 'Talks loudly to push the lifter'],
    right: 1,
    why: 'A slow rep is still the lifter\'s rep. The spotter stays near and calm, and helps only when it stops or the lifter signals.',
  },
  {
    ask: 'In a clean, what do the arms do during the second pull?',
    replies: ['Pull hard to start the bar moving', 'Curl the bar up to the chest', 'Stay straight until the hips have finished extending', 'Lock overhead'],
    right: 2,
    why: 'The legs and hips make the power. The arms bend only after the extension, to pull the lifter under the bar.',
  },
  {
    ask: 'Which is the best first step in teaching a beginner the clean?',
    replies: ['Front rack position and front squat, then the jump and shrug from the hang', 'A max single from the floor', 'The snatch, since it is simpler', 'Heavy deadlifts until it feels easy'],
    right: 0,
    why: 'Teach from simple positions toward the whole lift: rack position, jump and shrug, hang clean, then the floor. Starting with a heavy, full lift invites faults and injuries.',
  },
  {
    ask: 'A lifter fails a clean in front. What is the safest response?',
    replies: ['Hold the bar and lower it slowly', 'Turn around and catch the bar behind him', 'Throw the bar overhead', 'Let go and step away, with bumpers on a platform'],
    right: 3,
    why: 'Bumper plates on a platform let you drop it, so you let go and step clear. Trying to control a failed lift is how people get hurt.',
  },
  {
    ask: 'Which cue is best for a lifter whose knees collapse inward in the squat?',
    replies: ['"Don\'t let your knees cave in"', '"Push the floor apart"', '"Activate your glute medius"', '"Squat with more flexibility"'],
    right: 1,
    why: 'It is short, positive and aimed at the floor, the kind of external cue that helps learning. The others name the error, use jargon or give no action.',
  },
  {
    ask: 'During a deadlift, a lifter says he feels a sharp pain in his low back. What does a coach do?',
    replies: ['Have him do two more reps to warm up', 'Add a belt and continue', 'Stop the lift and send him to the athletic trainer or a doctor', 'Tell him it is just soreness'],
    right: 2,
    why: 'Sharp pain is a stop sign. A coach does not diagnose or push through it, and refers the lifter to someone trained to assess it.',
  },
];
