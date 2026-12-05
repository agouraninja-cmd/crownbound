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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sc201-5',
    title: 'Loads, percentages and plate math',
    minutes: 12,
    goals: [
      'Estimate a one-rep max from a clean set of several reps',
      'Turn a percentage into a weight you can really load on a bar',
      'Work in pounds and kilograms without mixing them up',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one was the lifts. Now we practice. Technique first, plan second, weight third, and today is the weight part: the numbers.',
        board: {
          title: 'SC 201 · Lesson 5: Loads and plate math',
          lines: [
            'One-rep max (1RM): the most for one clean rep',
            'Estimate it, do not test it',
            'Percent of max gives the target weight',
            'Target, bar, plates: then round to what you can load',
          ],
        },
      },
      { say: 'Coaches write programs in percentages so one plan fits many lifters. "Three sets at 70 percent" is a different weight for each of them.' },
      { say: 'A one-rep max is the most weight a lifter can move once with good form. Testing a true max needs a warm-up, a rack, spotters and rest.' },
      { say: 'So most coaches estimate it from a hard set of a few reps. You know the weight and the reps, and a formula does the rest.' },
      {
        say: 'One common formula is Epley. Multiply the weight by one plus the reps divided by thirty. It is a planning number, not a promise.',
        board: {
          title: 'Estimating a max (Epley)',
          lines: [
            'Estimated 1RM = weight × (1 + reps ÷ 30)',
            'Example: 135 lb for 10 reps',
            '135 × (1 + 10/30) = 135 × 1.333 = 180 lb',
            'Use clean reps, 2 to 8 are the most reliable',
          ],
        },
      },
      { say: 'Why only clean reps? A set where the back rounds or the bar bounces says nothing true about strength. Garbage in, garbage out.' },
      { say: 'The formulas agree fairly well near five reps and drift apart past ten. Use a set of eight reps or fewer when you can.' },
      {
        say: 'Now percent to plates. Take the percent of the max for the target, subtract the bar, split what is left between two sides, then fit plates.',
        board: {
          title: 'Percent to plates',
          lines: [
            '1. Target = max × percent',
            '2. Subtract the bar (45 lb, or 20 kg)',
            '3. Divide by 2: the plates on each side',
            '4. Fit plates, biggest nearest the lifter',
            '5. Round to the nearest weight you can load',
          ],
        },
      },
      { say: 'Worked case. A lifter squats 300 pounds. Eighty percent is 240. Take off the 45 pound bar: 195. Half is 97.5 pounds a side.' },
      { say: '97.5 pounds a side is a 45, a 45, a 5 and a 2.5. Check it by adding it back: two sides of 97.5 is 195, plus the bar is 240.' },
      {
        check: {
          ask: 'The target is 237 lb. The bar is 45 lb and the smallest plate is 2.5 lb. What is the closest weight you can load?',
          replies: ['232.5 lb', '235 lb', '237.5 lb', '240 lb'],
          right: 1,
          why: 'The smallest plates go on in pairs, so the weight moves in 5 lb steps from 45: 235, 240. And 237 is only 2 lb from 235 and 3 lb from 240.',
        },
      },
      {
        solve: {
          title: 'Load for 75 percent',
          prompt: 'A lifter’s squat max is 280 lb. Her program says 75 percent. The bar is 45 lb. How many pounds of plates go on EACH side?',
          answer: 82.5,
          tolerance: 0.1,
          unit: 'lb per side',
          hints: [
            'First 75 percent of 280: 0.75 × 280.',
            'The target is 210 lb. Subtract the 45 lb bar, then halve what is left.',
          ],
          solution: '0.75 × 280 = 210 lb. Take off the bar: 210 − 45 = 165 lb of plates. Half for each side: 82.5 lb. That is a 45, a 25, a 10 and a 2.5.',
          after: 'Good. Notice how often the half-pound step lands on a 2.5 plate.',
        },
      },
      {
        say: 'Kilograms. Most gyms outside the United States and all competitions use them. A men’s bar is 20 kilograms and a women’s bar is 15.',
        board: {
          title: 'Pounds and kilograms',
          lines: [
            '1 kg = 2.2 lb (more exactly 2.205)',
            'Pounds to kilograms: divide by 2.2',
            'Kilograms to pounds: multiply by 2.2',
            'Men’s bar 20 kg, women’s 15 kg (US bars: 45, 35 lb)',
            'Write the unit on every number',
          ],
        },
      },
      { say: 'The commonest load mistakes are dull ones: forgetting the bar, counting one side only, or mixing pounds and kilograms in one program.' },
      {
        check: {
          ask: 'A lifter squats 5 reps at 185 lb, all clean. Which estimated 1RM is right using Epley?',
          replies: ['About 185 lb', 'About 216 lb', 'About 250 lb', 'About 925 lb'],
          right: 1,
          why: '185 × (1 + 5/30) = 185 × 1.167, about 216 lb. The max must be more than the weight lifted for 5 reps, but 250 would be far more than five clean reps suggests.',
        },
      },
      {
        solve: {
          title: 'A kilogram bar',
          prompt: 'A lifter in a kilogram gym wants 85 kg on the bar. The bar is 20 kg. How many kilograms of plates go on EACH side?',
          answer: 32.5,
          tolerance: 0.1,
          unit: 'kg per side',
          hints: [
            'Subtract the bar first: 85 − 20.',
            'Halve what is left. A 25 kg plate and a small plate make up the side.',
          ],
          solution: '85 − 20 = 65 kg of plates. Half for each side: 32.5 kg. That is a 25, a 5 and a 2.5.',
          after: 'Right. Same steps, different bar. Say the unit out loud as you go.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn a percentage of a max into the plates on one side?',
          look: ['percent', 'bar', 'half', 'plates'],
          model: 'Multiply the max by the percent to get the target, subtract the bar, divide by two for each side, then fit plates and round to the nearest weight you can load.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we get back to lifters themselves: how to read a squat and a deadlift, and what to do when you see a fault.' },
    ],
    recap: [
      'A one-rep max is best estimated from a set of 2 to 8 clean reps: weight × (1 + reps ÷ 30).',
      'Target = max × percent. Subtract the bar, halve it, fit plates, then round to a weight you can load.',
      'Kilogram gyms use a 20 kg bar and a 15 kg women’s bar. Never mix units in one program.',
      'Add the numbers back up to check: both sides, plus the bar.',
    ],
    words: [
      { term: '1RM', means: 'one-rep max: the most weight a lifter can move once with good form' },
      { term: 'working weight', means: 'the load used for the main sets of a session' },
      { term: 'percent of max', means: 'a load written as a share of the lifter’s 1RM' },
      { term: 'per side', means: 'the plates on one end of the bar, not both' },
    ],
    homework: {
      deed: 'Build a load chart from one lift’s numbers',
      how: '1. Pick a lift and a recent set of 2 to 8 clean reps (yours, or make up a lifter). 2. Estimate the max with weight × (1 + reps ÷ 30). 3. On paper or in a spreadsheet make a table: 60, 70, 80 percent, the target, the plates per side, and the nearest weight you can load. 4. Add it back up to check each row. Do not test a max.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sc201-6',
    title: 'Reading the squat and deadlift: faults and regressions',
    minutes: 14,
    goals: [
      'Tell a mobility limit from a pattern fault by changing the task',
      'Choose a regression that fits the fault you see',
      'Know when a problem is a reason to refer, not to coach',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson four gave you common faults. Today the harder skill: finding out why a fault happens and choosing a simpler lift to fix it.',
        board: {
          title: 'SC 201 · Lesson 6: Squat and deadlift faults',
          lines: [
            'Why is the fault happening?',
            'Change the task and watch again',
            'Regression: a simpler version of the lift',
            'Progress back once the pattern holds',
          ],
        },
      },
      { say: 'First watch the lifter cold, with no cue. What you see on rep one, before any coaching, is the honest picture of the pattern.' },
      { say: 'A fault has causes. Heels rising might be tight ankles, a bad stance, or a bar too far forward. The same cue will not fix all three.' },
      { say: 'A good coach tests the cause by changing one thing and watching again. Put a small plate under the heels. Did the squat get better?' },
      {
        say: 'That is the idea of a regression. Take a simpler version of the lift and see whether the fault disappears. If it does, you have learned the cause.',
        board: {
          title: 'Squat regressions',
          lines: [
            'Goblet squat: weight held at the chest, easier to stay upright',
            'Box squat: sit back to a box, gives a depth target',
            'Heels raised a little: for tight ankles',
            'Tempo squat: three seconds down, for rushed lifters',
          ],
        },
      },
      { say: 'Next the deadlift. If the back rounds off the floor, the bar may be too low for the lifter’s body. Raising it a few inches changes the geometry.' },
      {
        say: 'Hinge regressions work the same way: raise the bar on blocks, pull a kettlebell between the feet, or learn the hinge with a dowel on the back.',
        board: {
          title: 'Hinge regressions',
          lines: [
            'Dowel on the back: head, upper back and tailbone touch it',
            'Kettlebell deadlift: weight between the feet, easy to set',
            'Bar on blocks: start higher, shorter pull',
            'Romanian deadlift: from the top, hips back, shins near vertical',
          ],
        },
      },
      { say: 'Do not rush back to the full lift. Move up a step only when the lifter does the easier one cleanly for every rep of a set.' },
      { say: 'Watch the lockout too. Some lifters finish by leaning back and hanging on their spine. The cue is "finish tall", ribs down, squeeze the glutes.' },
      {
        check: {
          ask: 'A lifter’s heels rise in the squat. With a small plate under his heels the squat looks clean. What does that suggest?',
          replies: [
            'He needs a heavier bar',
            'Limited ankle mobility is a likely cause, so raise the heels for now',
            'His lats are weak',
            'He should stop squatting for good',
          ],
          right: 1,
          why: 'Changing one thing and seeing the fault vanish points to the cause. A heel lift is a fair short-term fix while mobility work improves the ankle.',
        },
      },
      {
        lab: {
          title: 'Diagnose Dev by changing the task',
          at: 1,
          intro: 'Come over to the lifting platforms. Dev’s squat has a fault. Mele will let you change one thing at a time and watch.',
          steps: [
            {
              do: 'Watch Dev back squat',
              see: 'At the bottom Dev’s heels lift and his torso folds forward. His feet are shoulder width and his weight is moderate.',
            },
            {
              do: 'Put plates under his heels',
              see: 'Dev squats again with a pair of small plates under his heels. The heels stay down and his chest stays up.',
            },
            {
              do: 'Name the likely cause',
              ask: 'What is the most likely cause of the fault?',
              replies: ['Tight ankles', 'A weak grip', 'A bar that is too light'],
              right: 0,
              why: 'The fault went away when his heels were raised, which gives the ankles more room to bend. Grip and a light bar do not cause rising heels.',
            },
            {
              do: 'Pick the plan',
              ask: 'Which plan fits best?',
              replies: [
                'Keep the heel lift for now, add a goblet squat for depth, and work on ankle mobility',
                'Add 20 lb so he stays down',
                'Tell him to squat shallower for good',
              ],
              right: 0,
              why: 'It keeps him lifting safely, trains the pattern with a regression and fixes the cause over time. More weight or a shallow squat leave the cause alone.',
            },
          ],
          record: 'In your own words: how did you find the cause of the fault?',
          after: 'You tested the cause instead of guessing. That habit alone makes a coach better than most.',
        },
      },
      { say: 'A rounded back is not always dangerous. But sudden sharp pain, numbness or tingling down a leg is not a coaching problem.' },
      {
        say: 'Your scope as a coach is movement, not medicine. Pain, numbness or dizziness means stop, rest, and send the person to a doctor or therapist.',
        board: {
          title: 'Stop and refer when',
          lines: [
            'Sharp or sudden pain',
            'Numbness or tingling in an arm or leg',
            'Dizziness, chest pain or trouble breathing',
            'Pain that lasts after the session',
            'You are not sure: refer',
          ],
        },
      },
      {
        check: {
          ask: 'A lifter says her leg tingles after her deadlifts. What do you do?',
          replies: [
            'Tell her it is normal and add weight',
            'Stop the lift, do not diagnose, and suggest she see a doctor or physical therapist',
            'Suggest a new stretch from the internet',
            'Switch her to the squat and say nothing',
          ],
          right: 1,
          why: 'Tingling can mean a nerve is involved. A coach does not diagnose or treat it. Stop and send her to someone trained to assess it.',
        },
      },
      {
        code: {
          title: 'Write the plan for a rounding back',
          kind: 'write',
          prompt: 'A lifter’s back rounds at the start of every deadlift. In two to four sentences, write what you change first (a regression) and the one cue you give.',
          starter: 'Her back is bad. Keep pulling and get stronger and it will fix itself.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names a regression (blocks, kettlebell, dowel or Romanian)', uses: 'block|kettlebell|dowel|romanian|higher|raise' },
            { name: 'Gives a cue about the floor, the chest or the hips', uses: 'floor|chest|hips|tall|flat' },
            { name: 'Does not tell her to keep pulling', lacks: 'keep pulling' },
          ],
          hints: [
            'A regression makes the lift easier to set up: raise the bar or use a kettlebell.',
            'The cue should say what to do, such as "push the floor away" or "chest and hips up together".',
          ],
          solution: 'I would raise the bar on blocks so she can set her back flat from the start. The cue is "push the floor away", with chest and hips rising together. Once the back stays flat for every rep, we lower the bar again.',
          review: 'A regression that fits the fault, one short positive cue, and a plan to progress back, with no blame and no medical claims.',
          after: 'A regression, one cue, and a way back. That is a complete plan.',
        },
      },
      {
        note: {
          prompt: 'Pick one fault you have seen or had yourself. Write the regression you would try and what you would watch for.',
          example: 'Heels rise in the squat: heels on small plates, watch whether the chest stays up.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the press and the row, and how to read them in the same careful way.' },
    ],
    recap: [
      'Find the cause of a fault by changing one thing, such as raising the heels, and watching again.',
      'A regression is a simpler version of a lift that lets the pattern be learned: goblet squat, box squat, blocks, kettlebell deadlift.',
      'Progress back to the full lift once the pattern holds.',
      'Sharp pain, numbness or tingling means stop and refer. A coach does not diagnose.',
    ],
    words: [
      { term: 'regression', means: 'an easier version of a lift used to learn or fix a pattern' },
      { term: 'progression', means: 'a step toward the full lift once the easier version is sound' },
      { term: 'goblet squat', means: 'a squat holding one weight against the chest' },
      { term: 'scope of practice', means: 'the work a coach may do, which does not include diagnosing or treating injuries' },
      { term: 'lockout', means: 'the finish of a lift, standing tall with hips and knees extended' },
    ],
    homework: {
      deed: 'Film a goblet squat with a light weight and compare to bodyweight',
      how: '1. Use a light weight you can hold at your chest (a jug of water or a backpack is fine). 2. Film five bodyweight squats from the side, then five goblet squats. 3. Watch both: do your heels, torso or depth change? 4. Write two sentences on which looked better and what that suggests. Stay well within your own strength.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sc201-7',
    title: 'Reading the bench, press and row',
    minutes: 13,
    goals: [
      'Spot the faults in a bench press, overhead press and row',
      'Pick a cue and a fix for each',
      'Track a lift’s volume so progress can be checked',
    ],
    steps: [
      {
        say: 'Welcome back. The legs get the glory, but the bench, the press and the row cause plenty of sore shoulders. Reading them well keeps lifters training.',
        board: {
          title: 'SC 201 · Lesson 7: Bench, press and row',
          lines: [
            'Bench: setup, bar path, elbows',
            'Overhead press: ribs, glutes, bar path',
            'Row: hinge, back, pull to the ribs',
            'Track the work so you can check progress',
          ],
        },
      },
      { say: 'Start with the bench. Most of the problems start before the bar moves: feet loose, shoulder blades flat, butt floating, bar over the wrong spot.' },
      {
        say: 'A good bench is a tight setup. Feet planted, shoulder blades pinched down and back, a natural arch, and the bar lowered to the lower chest.',
        board: {
          title: 'Bench faults and fixes',
          lines: [
            'Elbows flared to 90°: tuck to about 45–75°, "bend the bar"',
            'Bar bounces off chest: pause one second on the chest',
            'Butt leaves bench: lighter load, "feet into the floor"',
            'Uneven press: lighter load, check grip is centered',
            'Wrists bent back: "knuckles up", wrist over the elbow',
          ],
        },
      },
      { say: 'Ask the lifter to film the first set from the side. Seeing the bar path on a phone beats any amount of talking about it.' },
      { say: 'Watch the bar path. A good bench is a slight curve: down to the lower chest, then back up toward the shoulders over the eyes.' },
      {
        check: {
          ask: 'A lifter flares his elbows straight out and his shoulders ache. Which is the best change?',
          replies: [
            'Press with a wider grip and heavier weight',
            'Tuck the elbows to about 45 to 75 degrees and use a lighter load',
            'Bounce the bar off the chest to save the shoulders',
            'Lift the butt to take pressure off',
          ],
          right: 1,
          why: 'A tucked elbow puts the shoulder in a stronger, safer position. Heavier weight, bouncing and lifting the butt all make the shoulder’s job harder.',
        },
      },
      {
        say: 'The overhead press is a standing lift, so the whole body is part of it. The common fault is leaning back and pressing with the lower back.',
        board: {
          title: 'Overhead press',
          lines: [
            'Grip just outside the shoulders, elbows slightly forward',
            'Squeeze glutes, ribs down, a stiff trunk',
            'Move the head back, press the bar straight up',
            'Finish with the bar over the mid-foot, head through',
            'Leaning back means the weight is too heavy',
          ],
        },
      },
      { say: 'The cue "squeeze your glutes, ribs down" stops the lean. If the lifter still arches, the weight is likely too heavy, so drop it.' },
      { say: 'The row is a hinge with a pull. The fault is momentum: the torso swings up and down and the arms barely work.' },
      { say: 'Grip on the row matters too. Hands just outside the knees, wrists straight, and pull the elbows back as if putting them in your back pockets.' },
      {
        lab: {
          title: 'Coaching a bench and a row',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele has Kai on the bench and then the barbell row. Watch the set and pick the fix.',
          steps: [
            {
              do: 'Watch Kai bench',
              see: 'Kai’s elbows point straight out to the sides and the bar lands high on his chest. He says his shoulders feel pinchy.',
            },
            {
              do: 'Choose the cue',
              ask: 'What do you tell Kai?',
              replies: [
                '"Tuck your elbows a bit, lower to your lower chest"',
                '"Do not flare your elbows"',
                '"Push harder"',
              ],
              right: 0,
              why: 'It says what to do and where the bar goes. The negative cue names the error, and "push harder" does nothing for the setup.',
            },
            {
              do: 'Watch Kai row',
              see: 'Kai’s torso rises with each rep and the bar swings toward his belly. His arms do very little.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best first fix?',
              replies: [
                'Lower the weight and cue "hold your back still"',
                'Add weight so he cannot cheat',
                'Tell him to row faster',
              ],
              right: 0,
              why: 'Swinging means the load is too heavy for a still back. A lighter bar and a cue to hold the torso still make the back muscles do the work.',
            },
          ],
          record: 'In your own words: how do you tell the difference between a lift that is too heavy and one that is badly set up?',
          after: 'Too heavy shows up as swinging, arching and bouncing. A bad setup shows up before the rep begins.',
        },
      },
      { say: 'Now how to know a lifter is getting better. Write down every set. Volume load is sets times reps times weight, a simple way to compare sessions.' },
      {
        solve: {
          title: 'Volume load',
          prompt: 'Maya does 3 sets of 8 bench presses at 95 lb. Last week she did 3 sets of 8 at 90 lb. How many more pounds of volume did she lift this week?',
          answer: 120,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            'Volume load is sets × reps × weight. Work out each week.',
            'This week 3 × 8 × 95 = 2,280. Last week 3 × 8 × 90 = 2,160. Subtract.',
          ],
          solution: 'This week: 3 × 8 × 95 = 2,280 lb. Last week: 3 × 8 × 90 = 2,160 lb. The difference is 120 lb. That is an increase of 5 lb across 24 reps.',
          after: 'Small steady jumps like that add up. Over a year they make a strong lifter.',
        },
      },
      {
        say: 'Volume is only one number. Read it with form. More weight with worse form is not progress. The same weight done better is.',
        board: {
          title: 'Log every set',
          lines: [
            'Date, lift, weight, sets × reps',
            'A note on form: clean, shaky, or a fault named',
            'Volume = sets × reps × weight',
            'Raise the load only when the reps are clean',
          ],
        },
      },
      {
        check: {
          ask: 'A lifter adds 10 lb to her bench but her butt now leaves the bench on every rep. Is that progress?',
          replies: [
            'Yes, the number is bigger',
            'No, the form broke down; go back to the clean weight and build again',
            'Yes, but only if she lifts her feet',
            'It cannot be judged without a max test',
          ],
          right: 1,
          why: 'A rep with a fault is not a clean rep. Progress means more weight with the same form, so she goes back to the weight she can control.',
        },
      },
      {
        note: {
          prompt: 'Write the last three faults you have noticed in your own pressing or rowing, and the cue you would give yourself.',
          example: 'Row: the torso swings. Cue "hold your back still", drop 10 lb.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the Olympic lifts again, with the faults that coaches spend years learning to see.' },
    ],
    recap: [
      'On the bench, tight setup, tucked elbows (about 45 to 75 degrees) and a bar to the lower chest solve most problems.',
      'On the overhead press, glutes and ribs keep the lower back out of it; leaning back usually means too much weight.',
      'On the row, swinging means the load is too heavy for a still back.',
      'Log every set with a note on form. Volume load is sets × reps × weight, and counts only when the reps are clean.',
    ],
    words: [
      { term: 'flare', means: 'elbows pointing straight out to the sides in a press' },
      { term: 'bar path', means: 'the line the bar travels, seen from the side' },
      { term: 'volume load', means: 'sets × reps × weight for a lift' },
      { term: 'momentum', means: 'swinging the body to move the weight instead of the target muscles' },
    ],
    homework: {
      deed: 'Start a lift log with five sets and a form note each',
      how: '1. Start a notebook page or a phone note called "Lift Log". 2. At your next session, write each set: date, lift, weight, sets × reps, and a short form note such as "clean" or "elbows flared". 3. Work out the volume load for each lift. 4. Do only what you already do safely, and add no extra weight.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sc201-8',
    title: 'Teaching the clean: faults and the safe bail',
    minutes: 13,
    goals: [
      'Spot the faults that wreck a clean from the hang',
      'Teach a lifter how to bail safely from a missed lift',
      'Load a bar in kilograms for a teaching session',
    ],
    steps: [
      {
        say: 'Welcome back. You know the teaching steps. Today you practice reading a clean and teaching the skill that keeps lifters safe: how to miss.',
        board: {
          title: 'SC 201 · Lesson 8: Clean faults and the bail',
          lines: [
            'Faults from the hang position',
            'One cue, then try again',
            'Missing a lift safely',
            'Loading in kilograms',
          ],
        },
      },
      { say: 'Most beginners get the clean wrong in a few predictable ways. If you know them, you can see them even at full speed.' },
      {
        say: 'The usual four: the arms bend too early, the bar swings away from the body, the lifter jumps forward, and the elbows drop in the catch.',
        board: {
          title: 'Four clean faults',
          lines: [
            'Early arm bend: "long arms", then jump and shrug',
            'Bar swings out: "brush the thighs", keep it close',
            'Jumps forward: "jump straight up", feet land in place',
            'Elbows drop in the catch: "elbows up and forward"',
          ],
        },
      },
      { say: 'Always teach the clean from the hang first, with a dowel or an empty bar. The floor start adds a long pull that beginners rarely control.' },
      { say: 'Notice that each cue is short and about where the body or the bar goes. That is the same craft as in lesson four.' },
      { say: 'Pick the biggest fault, the one that causes the others. If the bar swings away, the jump goes forward too, so fix the bar path first.' },
      {
        check: {
          ask: 'A lifter’s elbows bend as soon as the bar passes the knee, and the bar stays low. What is the fault?',
          replies: [
            'Elbows dropping in the catch',
            'Arms bending too early',
            'Jumping forward',
            'The grip is too narrow',
          ],
          right: 1,
          why: 'Bending the arms before the hips finish extending is an early arm pull. The cue is "long arms": the arms stay straight until the legs and hips have done their work.',
        },
      },
      {
        lab: {
          title: 'Coaching the clean with a dowel',
          at: 0,
          intro: 'Come to the demonstration table. We have a dowel and a lifter, and the lifter’s clean has a fault. Watch, cue, and watch again.',
          steps: [
            {
              do: 'Watch the dowel clean',
              see: 'The lifter pulls from the hang. As the dowel passes the knees the elbows bend and the dowel swings away from the thighs.',
            },
            {
              do: 'Name the fault',
              ask: 'Which fault do you see first?',
              replies: ['Early arm bend', 'Jumping forward', 'A narrow grip'],
              right: 0,
              why: 'The elbows bend too soon, and that sends the dowel away from the body. Fix the arms first and the bar path usually follows.',
            },
            {
              do: 'Give the cue',
              ask: 'Which cue is best?',
              replies: ['"Long arms, then jump and shrug"', '"Do not bend your arms"', '"Pull harder"'],
              right: 0,
              why: 'It is short, positive and tells the lifter what to do and in what order. Negative cues name the error and "pull harder" makes the early pull worse.',
            },
            {
              do: 'Watch the next try',
              see: 'The arms stay long, the dowel brushes the thighs, and the lifter jumps and catches it on the front of the shoulders with the elbows up.',
            },
          ],
          record: 'In your own words: why do you fix the arms before the catch?',
          after: 'A clean is a chain. Fix the first broken link and the rest often fix themselves.',
        },
      },
      { say: 'Now the safest thing you can teach. Every lifter will miss a lift sometime, and the miss should be a non-event, because the lifter knows how to bail.' },
      {
        say: 'Rule one: bumper plates and a platform. Rule two: if the bar is lost in front, let go and step back. If it is lost overhead, step away from it.',
        board: {
          title: 'The safe bail',
          lines: [
            'Bumper plates on a platform, collars on',
            'Never fight a bar you have lost: let go',
            'Clean lost in front: push the bar away, step back',
            'Snatch lost overhead: push it back, step forward',
            'Clear the area: nobody beside or behind the lifter',
          ],
        },
      },
      {
        say: 'Set the platform for the day: clear space, bumper plates and collars checked, and nobody within an arm’s length of either side.',
        board: {
          title: 'Before a clean session',
          lines: [
            'Platform dry and clear of plates and bags',
            'Bumpers, not iron plates, for dropping',
            'Collars on, both sides loaded evenly',
            'Lifters spaced so no bar can reach another',
          ],
        },
      },
      { say: 'Teach the bail with an empty bar first. Have the lifter drop it on purpose and step clear a few times. It takes two minutes and removes the fear.' },
      { say: 'Make sure the lifter has room: nobody next to the platform, a clear space behind, and the bar cannot roll into the next lifter.' },
      {
        check: {
          ask: 'A lifter loses a snatch overhead and the bar tips behind her. What is the safest move?',
          replies: [
            'Chase the bar and grab it',
            'Let go, step forward away from it and let it fall on the platform',
            'Squat down and hold it on her back',
            'Throw it forward at the coach',
          ],
          right: 1,
          why: 'Let go and step out of its way. Bumper plates and a platform are made for this. Chasing the bar or catching it on the back hurts people.',
        },
      },
      { say: 'Last, kilograms. Competition bumper plates come in a color code and a kilogram weight, which makes loading quick once you know them.' },
      {
        solve: {
          title: 'Loading 85 kilograms',
          prompt: 'A lifter will clean 85 kg. The bar is 20 kg and each competition collar weighs 2.5 kg. How many kilograms of plates go on EACH side, not counting the collars?',
          answer: 30,
          tolerance: 0.1,
          unit: 'kg per side',
          hints: [
            'Take off the bar and both collars from 85: 20 + 2.5 + 2.5.',
            'That leaves 60 kg of plates in all. Halve it.',
          ],
          solution: 'Bar plus two collars: 20 + 2.5 + 2.5 = 25 kg. 85 − 25 = 60 kg of plates. Half for each side: 30 kg, a 25 and a 5.',
          after: 'Careful: collars count. Many gyms use light clips, so check which kind you have.',
        },
      },
      {
        note: {
          prompt: 'Write the three-line bail talk you would give a new lifter before their first heavy clean.',
          example: 'If it gets away, let go. Step clear, do not chase it. The platform is built for this.',
        },
      },
      { pause: PAUSE },
      { say: 'Next unit we leave the practice room and go to work: how coaches run a first session, a weight room, and a class. Bring your clipboard.' },
    ],
    recap: [
      'The four common clean faults: early arm bend, bar swinging out, jumping forward, dropping the elbows in the catch.',
      'Fix the first broken link in the chain; the others often follow.',
      'Teach every lifter how to bail: let go and step clear, with bumper plates on a platform.',
      'Count the collars when you load in kilograms, if they are the heavy competition kind.',
    ],
    words: [
      { term: 'bail', means: 'to let go of a missed lift and step away from the bar' },
      { term: 'bumper plate', means: 'a solid rubber plate made to be dropped on a platform' },
      { term: 'hang position', means: 'the bar held at the thighs or knees before the pull' },
      { term: 'catch', means: 'receiving the bar on the shoulders or overhead after the pull' },
    ],
    homework: {
      deed: 'Film ten dowel hang cleans and name one fault',
      how: '1. Use a broomstick or dowel, no weight. 2. Film ten hang cleans from the side: start at the thighs, long arms, jump and shrug, catch on the front of the shoulders. 3. Watch the film and write down which of the four faults you see most. 4. Write the cue you would give yourself and film five more with the cue.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sc201-9',
    title: 'The first session with a new client',
    minutes: 14,
    goals: [
      'Run an intake with a health questionnaire and a goal conversation',
      'Decide when a client needs a doctor’s clearance before lifting',
      'Plan a first session and write it up for the client',
    ],
    steps: [
      {
        say: 'Welcome to unit three. We leave the practice floor and go to work. Our first case: a new client walks in, and you have one hour to meet him.',
        board: {
          title: 'SC 201 · Lesson 9: The first session',
          lines: [
            'Intake: goals, history, health questionnaire',
            'Clearance: when a doctor comes first',
            'A simple movement check',
            'Write the plan down and send it',
          ],
        },
      },
      { say: 'His name is Tomás. He is 34, he tests software at a desk all day, and he wants to learn to squat and deadlift without hurting himself.' },
      { say: 'Before a single rep, you talk. A first session is mostly questions: what he wants, what he has done, what has hurt him, and what his week is like.' },
      {
        say: 'Most gyms use a written intake and a short health questionnaire. A common one, the PAR-Q+, asks about the heart, chest pain, bones and joints.',
        board: {
          title: 'The intake, in order',
          lines: [
            'Goal: what does he want, and by when?',
            'History: lifting, sports, past injuries or surgery',
            'Health questionnaire (such as the PAR-Q+)',
            'Week: how many days, how long, what equipment',
            'Consent form signed before he lifts',
          ],
        },
      },
      { say: 'A "yes" on the questionnaire means he follows up: more questions, then his doctor or a qualified exercise professional if the form says so.' },
      { say: 'Ask him, too, what he has enjoyed and what he hated. Someone who loved running and hated machines needs a different plan.' },
      { say: 'You are not the one to decide whether a heart or a joint is fit to train. Your job is to notice, record it, and send him to someone who can.' },
      {
        check: {
          ask: 'Tomás answers yes to the question about a bone or joint problem. He had knee surgery two years ago. What do you do?',
          replies: [
            'Ask him to squat to see if the knee hurts',
            'Follow the form and ask for his doctor’s okay before loading the knee',
            'Ignore it, since two years is a long time',
            'Tell him he cannot ever squat',
          ],
          right: 1,
          why: 'A yes means a professional should clear it first. You record it, follow the form, and ask for the okay. Testing it yourself or banning the squat both go beyond your role.',
        },
      },
      {
        lab: {
          title: 'Intake with Tomás',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele will play Tomás. Run the intake as you would on a real first day.',
          steps: [
            {
              do: 'Ask about his goal',
              see: 'Tomás says: "I want to feel strong and not throw my back out. I would like to deadlift my own body weight by the summer."',
            },
            {
              do: 'Write the goal down',
              ask: 'Which version of the goal is best to write?',
              replies: [
                'Deadlift body weight by June, three sessions a week',
                'Get fit',
                'Look better',
              ],
              right: 0,
              why: 'A goal with a number and a date can be planned and checked. "Get fit" and "look better" cannot be measured, so the plan has no target.',
            },
            {
              do: 'Read his questionnaire',
              see: 'Tomás has answered no to every question except one: he has had knee surgery. He says it has felt fine for a year and a half.',
            },
            {
              do: 'Decide about the lifts',
              ask: 'What is the best plan for today?',
              replies: [
                'Start with bodyweight and hinge work; get his doctor’s okay before loaded squats',
                'Load the bar and test the knee',
                'Send him home with no training',
              ],
              right: 0,
              why: 'Work the parts that are safe while the okay is pending: the hinge, upper body, bodyweight patterns. The knee waits for the clearance and then builds up slowly.',
            },
            {
              do: 'Check his hinge',
              see: 'You ask Tomás to hinge with a dowel on his back. His back rounds and his hips barely move. This is the first thing to coach.',
            },
          ],
          record: 'In your own words: what did you write down, and what did you decide to wait on?',
          after: 'Goal with a number, one open question for the doctor, and a first thing to teach. That is a good first hour.',
        },
      },
      {
        say: 'Next, a short movement check. Have him do a bodyweight squat, a hip hinge, a push-up or a plank, and a reach. You are watching, not diagnosing.',
        board: {
          title: 'A simple movement check',
          lines: [
            'Bodyweight squat: depth, knees, heels',
            'Hip hinge with a dowel: flat back, hips back',
            'Push-up or plank: trunk stays straight',
            'Note what you see, never what you "think is wrong"',
          ],
        },
      },
      { say: 'Write what you see in plain words: "heels rise at the bottom", not "tight ankles". You observe movement; you do not diagnose the cause.' },
      { say: 'Then plan the session. A common shape is a warm-up, one or two main lifts taught with light loads, a little accessory work, and a short cooldown.' },
      {
        say: 'Keep the first session light. If he leaves a little under-worked and keen to return, that is a win. If he cannot walk on Tuesday, he will quit.',
        board: {
          title: 'A first session, 60 minutes',
          lines: [
            '10 min: intake and questions',
            '10 min: warm-up and movement check',
            '30 min: teach one hinge and one push, light',
            '5 min: cooldown, how it felt',
            '5 min: write the plan, book the next session',
          ],
        },
      },
      {
        check: {
          ask: 'After a first session a client says he is a bit sore but happy. How did the session likely go?',
          replies: [
            'Too easy, so load more next time',
            'About right: he learned the lifts and wants to come back',
            'Too hard, so cancel the program',
            'Impossible to say without a max test',
          ],
          right: 1,
          why: 'A little sore and keen is the target for a first session. Too hard makes people quit, and a max test has no place in the first week.',
        },
      },
      {
        code: {
          title: 'Write the follow-up email',
          kind: 'write',
          prompt: 'Write a short email to Tomás after the session: thank him, name the goal, say what you will start with, and ask him to get his doctor’s okay for the knee.',
          starter: 'Hi. Great session. You have a bad back and a bad knee, so we should be careful.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names the goal or deadlift', uses: 'goal|deadlift|body ?weight' },
            { name: 'Asks about a doctor or therapist', uses: 'doctor|therapist|physician|clear' },
            { name: 'Does not tell him what is wrong with him', lacks: 'bad back|bad knee|you have a|diagnos' },
          ],
          hints: [
            'Start with thanks, then the goal in his own words.',
            'Say what you will start with and ask him to check the knee with his doctor before you add load to squats.',
          ],
          solution: 'Hi Tomás, thanks for coming in today. Your goal is to deadlift your body weight by June, and we will build toward it three times a week. We will start with the hinge and some upper-body work, and keep everything light. Because of your knee surgery, please check with your doctor or physical therapist before we add weight to squats. Send me a note when you hear back, and I will have your next session ready for Thursday.',
          review: 'A warm, clear email that names the goal and the plan, asks for a clearance without diagnosing, and ends with a next step.',
          after: 'Warm, specific, and clear about what happens next. A client keeps an email like that.',
        },
      },
      {
        note: {
          prompt: 'Write the five questions you would always ask a new client before the first lift.',
          example: 'What is your goal and date? Any injuries or surgery? Any health condition? How many days can you train? What lifting have you done?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you take a job running a weight room, and learn what a careful coach checks before the doors open.' },
    ],
    recap: [
      'A first session is mostly questions: a goal with a number, history, a health questionnaire and the client’s week.',
      'A yes on the questionnaire means a doctor or qualified professional clears it first. You record it and follow the form.',
      'Check movement and write what you see in plain words. You observe, you do not diagnose.',
      'Keep the first session light, then write it up and send the plan.',
    ],
    words: [
      { term: 'intake', means: 'the first meeting where a coach gathers a client’s goals and history' },
      { term: 'PAR-Q+', means: 'a short health questionnaire used before starting exercise' },
      { term: 'clearance', means: 'a doctor’s or qualified professional’s okay to start or resume training' },
      { term: 'informed consent', means: 'a signed form showing the client understands the risks and what will be done' },
      { term: 'movement check', means: 'a short look at basic movements to plan the first sessions' },
    ],
    homework: {
      deed: 'Run a mock intake with a friend and write the plan',
      how: '1. Ask a friend or family member to be a pretend client. 2. Ask their goal (with a number and date), history, injuries, and their week. 3. Have them read a PAR-Q+ (free at the link) and tell you whether any answer is yes; do not clear anyone, just note it. 4. Write a one-page plan and a short follow-up email. Do no lifting; this is an interview.',
      link: 'https://eparmedx.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sc201-10',
    title: 'Running a weight room safely',
    minutes: 13,
    goals: [
      'Walk a weight room with a checklist and name what to fix or report',
      'Write a plain, factual incident report',
      'State the basics of an emergency plan and the training it needs',
    ],
    steps: [
      {
        say: 'Welcome back. New job: weight room attendant at a small college gym. You open at six. Today: what a careful coach checks before anyone lifts.',
        board: {
          title: 'SC 201 · Lesson 10: A safe weight room',
          lines: [
            'The opening walk-through',
            'Equipment: inspect, tag, report',
            'The incident report',
            'The emergency plan',
          ],
        },
      },
      { say: 'Most gym injuries are small and avoidable. A loose collar, a frayed cable or a bar left on the floor does more harm than a heavy deadlift.' },
      { say: 'So you open with a walk-through, the same one every day, from the door to the back wall. Habit beats memory when you are rushed.' },
      {
        say: 'Look at floors, racks, benches, bars, plates, cables and the exits. Anything that could trip, slip, slide or snap is on your list.',
        board: {
          title: 'The opening walk-through',
          lines: [
            'Floors clear and dry, no plates or bags left out',
            'Racks: pins, hooks and safeties move and lock',
            'Benches steady, pads not torn',
            'Bars straight, collars work, cables not frayed',
            'Exits clear, first aid kit and AED in place',
          ],
        },
      },
      { say: 'If something is unsafe, take it out of use. Tag it, tell your manager in writing, and never repair it yourself unless you are trained to.' },
      {
        lab: {
          title: 'The opening walk-through',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele has set up a few problems on purpose. Walk it as you would at six in the morning.',
          steps: [
            {
              do: 'Check the first rack',
              see: 'One safety pin on the rack will not lock. It slides out of its hole when you let go of it.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right call for this rack?',
              replies: [
                'Take it out of use, tag it, and report it',
                'Tell lifters to be careful with it',
                'Wedge the pin in with a plate',
              ],
              right: 0,
              why: 'A safety that does not catch is not a safety. Put a tag on it, keep people off it, and report it. A warning or a wedge leaves it dangerous.',
            },
            {
              do: 'Check the platform',
              see: 'A pair of bumper plates and a loose collar lie under the bench. A water bottle has leaked beside the platform.',
            },
            {
              do: 'Choose the first fix',
              ask: 'What do you do first?',
              replies: [
                'Mop the water, then stow the plates and collar',
                'Leave it, the lifters will see it',
                'Take a photo and tell the manager at lunch',
              ],
              right: 0,
              why: 'Fix what is quick and dangerous now: a wet floor and loose plates are trip hazards. Report the rack, and still report the rest in writing later.',
            },
            {
              do: 'Check the exits and the AED',
              see: 'The back door is blocked by a stack of plates. The AED case on the wall is in place and its light shows green.',
            },
          ],
          record: 'In your own words: list the three things you fixed or reported and why.',
          after: 'A clear exit and a tagged rack are worth the whole morning. Write it in the log.',
        },
      },
      { say: 'Write down every unsafe thing you find and what you did. A log shows the gym takes safety seriously, and it reminds you what you told the manager.' },
      {
        check: {
          ask: 'A cable on a machine is frayed near the handle. What do you do?',
          replies: [
            'Use it carefully and tape the end',
            'Take it out of use, tag it, and report it to the manager in writing',
            'Wait until someone complains',
            'Cut the frayed part off',
          ],
          right: 1,
          why: 'A frayed cable can snap. Take it out of service and report it so a qualified person can replace it. Taping or cutting it is a repair you are not trained to make.',
        },
      },
      { say: 'Now suppose someone does get hurt. A lifter drops a plate on a foot. First you help; then you write it up while it is fresh.' },
      {
        say: 'An incident report states facts: who, when, where, what happened, what was done. It does not guess, blame or diagnose.',
        board: {
          title: 'An incident report',
          lines: [
            'Date, time and exact place',
            'Who was involved, who saw it',
            'What happened, in plain order',
            'What was done: first aid, who was called',
            'Facts only: no blame, no guesses about injury',
          ],
        },
      },
      {
        say: 'Compare "He was careless, he broke his foot" with "A 25 lb plate fell on his left foot; he reported pain; ice was applied." Only that is a report.',
        board: {
          title: 'Fact, not opinion',
          lines: [
            'Fact: "A plate fell on his left foot."',
            'Opinion: "He was careless."',
            'Fact: "He said it hurt to put weight on it."',
            'Guess: "It looks broken."',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: [
            '"The lifter was showing off and got what he deserved."',
            '"The bar looked broken and probably caused the accident."',
            '"A lifter said his left ankle hurt after landing from a box jump; ice was applied."',
            '"He definitely has a sprain."',
          ],
          right: 2,
          why: 'It says what was said and done, and nothing more. The others blame, guess at a cause or diagnose, none of which a coach can know or should write.',
        },
      },
      {
        say: 'Finally the emergency plan. Every facility should have one: where the phone is, who calls 911, where the AED and first aid kit are, and who does what.',
        board: {
          title: 'An emergency plan',
          lines: [
            'Call 911 for a serious injury or collapse',
            'One person stays with the person hurt',
            'One person fetches the AED and meets the ambulance',
            'Know the gym’s street address by heart',
            'Hold current CPR and AED certification',
          ],
        },
      },
      { say: 'Many coaching jobs expect a current CPR and AED certificate. The American Red Cross and the American Heart Association both teach it.' },
      {
        code: {
          title: 'Write an incident report',
          kind: 'write',
          prompt: 'A lifter dropped a 45 lb plate on his right foot at 5:40 PM at platform 2. Write the facts in three to five sentences. He said it hurt. You gave him ice and he went home.',
          starter: 'A careless lifter dropped a plate and probably broke his foot at some point.',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the time and the place', uses: '5:40|platform ?2' },
            { name: 'Says what was done (ice)', uses: 'ice' },
            { name: 'No blame or diagnosis', lacks: 'careless|broke|broken|fault|showing off|sprain' },
          ],
          hints: [
            'Start with the time and place, then what happened.',
            'Say what he told you and what you did. Leave out words like careless or broken.',
          ],
          solution: 'At 5:40 PM at platform 2, a lifter dropped a 45 lb plate on his right foot. He told me it hurt. I gave him an ice pack. He decided to go home.',
          review: 'Facts in order, with time and place, what the lifter said and what the coach did, and no blame or diagnosis.',
          after: 'That report would stand up in any manager’s office. Facts, in order, nothing more.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line opening walk-through for a gym you know, in the order you would walk it.',
          example: 'Floors and exits, racks and pins, benches and pads, bars and collars, first aid and AED.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: coaching more than one person at once, from a team of ten to a class on a budget.' },
    ],
    recap: [
      'Walk the room the same way every opening: floors, racks, benches, bars, cables, exits, first aid and AED.',
      'Take unsafe equipment out of use, tag it and report it in writing. Do not repair what you are not trained to.',
      'An incident report is facts only: who, when, where, what happened, what was done.',
      'Know the emergency plan, and hold current CPR and AED training.',
    ],
    words: [
      { term: 'walk-through', means: 'a set routine of checking the room before opening' },
      { term: 'out of service', means: 'taken out of use and tagged until repaired' },
      { term: 'incident report', means: 'a written record of an injury or near miss, with facts only' },
      { term: 'AED', means: 'automated external defibrillator, a device that can restart a heart in an emergency' },
      { term: 'emergency plan', means: 'a written plan for who does what when someone is badly hurt' },
    ],
    homework: {
      deed: 'Do a safety walk of a gym or home setup and write it up',
      how: '1. Use your own gym, school gym or home lifting spot. 2. Walk it with the lesson’s checklist: floors, racks and pins, benches, bars and collars, cables, exits, first aid and AED. 3. Write down three things that are fine and any that are not. 4. If something looks unsafe, tell the staff and do not touch or repair it yourself. 5. Find the address and nearest AED and write them on your page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sc201-11',
    title: 'Coaching a group of ten',
    minutes: 14,
    goals: [
      'Plan a group session with stations, time and equipment in mind',
      'Give each lifter a version of the lift that fits them',
      'Coach a room by watching, moving and choosing one cue',
    ],
    steps: [
      {
        say: 'Welcome back. Now the case most coaches meet sooner or later: ten people, three racks, and fifty minutes. How do you coach a room instead of a person?',
        board: {
          title: 'SC 201 · Lesson 11: Coaching a group',
          lines: [
            'Plan the room: stations, time, equipment',
            'Scale the lift to each lifter',
            'Move, watch, one cue at a time',
            'Keep everyone busy and safe',
          ],
        },
      },
      { say: 'Your group is a ninth-grade strength class. Some have lifted before, some have not. Nobody may stand around, or wait ten minutes for a rack.' },
      { say: 'The answer is stations. Split the class so every minute of the session someone is working, someone is resting, and you can watch them all.' },
      {
        say: 'The first job is arithmetic: how many lifters, how many racks, how long a set takes. Do the math before the class, not during it.',
        board: {
          title: 'Plan the room',
          lines: [
            'Lifters ÷ racks = lifters per rack',
            'Time per set, with rest and swap, in minutes',
            'Sets per lifter × lifters per rack × time per set',
            'Leave a few minutes for warm-up and cleanup',
          ],
        },
      },
      {
        solve: {
          title: 'How long does the squat block take?',
          prompt: '12 lifters share 4 racks, 3 to a rack. Each lifter does 4 sets of squats, and a set with the rest and the swap takes 2 minutes. How many minutes does the squat block take?',
          answer: 24,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'Lifters per rack: 12 ÷ 4 = 3.',
            'One rack does 3 lifters × 4 sets = 12 sets, at 2 minutes each.',
          ],
          solution: '12 ÷ 4 = 3 lifters per rack. Each does 4 sets, so a rack does 3 × 4 = 12 sets. At 2 minutes a set, 12 × 2 = 24 minutes. All racks work at once, so 24 is the whole block.',
          after: 'Good. If your hour is short, you now know what to cut: sets, lifters per rack, or rest.',
        },
      },
      { say: 'Write the plan on a board where everyone can see it: who is at which rack, and when each group moves. A clear rotation means fewer questions.' },
      { say: 'Stations also solve space. While three lifters squat, another group might do rows, another planks or jumps. No one idles and no one crowds the rack.' },
      {
        say: 'Next, scaling. A group is never the same level, so each station has three versions: an easier one, the standard one, and a harder one.',
        board: {
          title: 'Three versions of one lift',
          lines: [
            'Easier: goblet squat to a box, light',
            'Standard: back squat to depth, empty bar or light load',
            'Harder: tempo squat, pause at the bottom',
            'Move a lifter up only when the clean reps are there',
          ],
        },
      },
      {
        check: {
          ask: 'In a class of mixed levels, a beginner and a lifter with a year of experience are at the same squat station. What is the best plan?',
          replies: [
            'Give both the same bar and weight',
            'Give each a fitting version: goblet squat for him, the bar for her',
            'Send the beginner to sit out',
            'Make the experienced lifter do the beginner’s version',
          ],
          right: 1,
          why: 'Scaling keeps everyone working at a safe level and still moving forward. The same weight is too much for one and too little for the other, and a held-back lifter gets bored.',
        },
      },
      { say: 'A word on young lifters. Lifting is safe for teenagers when it is coached, built up slowly and focused on technique. The danger is ego, not iron.' },
      {
        lab: {
          title: 'Coaching three racks at once',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele has three lifters on three racks. You have a few minutes. Decide where to stand and what to say.',
          steps: [
            {
              do: 'Look at the room from the middle',
              see: 'Rack one has a lifter with caving knees. Rack two is fine. Rack three has a lifter who has put on too much weight, and his back is rounding.',
            },
            {
              do: 'Choose who to go to first',
              ask: 'Who do you go to first?',
              replies: [
                'Rack three: the load is unsafe for him',
                'Rack one, since knees are more important',
                'Rack two, since it is closest',
              ],
              right: 0,
              why: 'Safety comes first. A rounding back under too much weight is the risk to fix now. Caving knees at a moderate load can wait a minute.',
            },
            {
              do: 'Go to rack three',
              see: 'You tell him to rack the bar. He takes off a 10 lb plate on each side and sets up again with a flat back.',
            },
            {
              do: 'Choose your position',
              ask: 'Where do you stand to watch all three racks?',
              replies: [
                'Back in the middle, where I can see all three',
                'Beside rack one for the whole session',
                'At the door',
              ],
              right: 0,
              why: 'From the middle you see every lifter and can reach any of them. Standing beside one rack leaves the others unwatched.',
            },
          ],
          record: 'In your own words: what makes someone go first when several people need you?',
          after: 'Safety first, then the biggest fault, then the next. Keep moving and keep your head up.',
        },
      },
      {
        say: 'Cue for the room, too. One simple cue said to the whole class often works better than ten different ones said to ten people.',
        board: {
          title: 'Coaching a room',
          lines: [
            'Stand where you can see every lifter',
            'Walk the room, do not park at one rack',
            'Say one cue to the whole class at a time',
            'Go to a lifter when you see a safety fault',
            'Praise a lifter by name when a cue works',
          ],
        },
      },
      { say: 'Set rules on day one: bar goes back on the rack before anyone walks away, plates are loaded evenly, and nobody lifts without a spot or safeties.' },
      { say: 'Name your lifters. "Jaden, nice depth" lands harder than "good job, everyone". People work for a coach who knows who they are.' },
      {
        check: {
          ask: 'At rack two a lifter is lifting well. What is the most useful thing a busy coach can do?',
          replies: [
            'Nothing, since silence means good',
            'Give a quick, specific praise by name and move on',
            'Add weight without asking',
            'Stay and watch the whole session',
          ],
          right: 1,
          why: 'Specific praise by name tells a lifter what to repeat and keeps him engaged, and it takes five seconds. Staying at one rack leaves the others unattended.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you keep ten lifters safe and busy with only three racks?',
          look: ['stations', 'scale', 'rack', 'time'],
          model: 'Plan the math first, use stations so someone is always working or resting, give each lifter a version that fits, and walk the room, going first to any safety fault.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what a coach writes down, who a coach may share it with, and what to do when a client’s problem is beyond a coach’s scope.' },
    ],
    recap: [
      'Plan the room with arithmetic: lifters per rack, sets, and minutes per set, so the block fits the clock.',
      'Use stations so everyone is working or resting, and scale each lift to an easier, standard or harder version.',
      'Go first to safety faults, stand where you can see everyone, and cue the room with one simple cue.',
      'Name your lifters and praise specifically.',
    ],
    words: [
      { term: 'station', means: 'a spot in the room where a group does one exercise' },
      { term: 'scaling', means: 'changing a lift’s difficulty to fit each person' },
      { term: 'rotation', means: 'a group’s turn to move from one station to the next' },
      { term: 'tempo', means: 'the speed of each part of a rep, such as three seconds down' },
    ],
    homework: {
      deed: 'Write a 45-minute group plan and teach one station to a friend',
      how: '1. Write a plan for 8 people, 3 racks or stations, 45 minutes, using bodyweight or light movements only. 2. Do the arithmetic: lifters per station, minutes per set, and total time. 3. For each station write an easier, standard and harder version. 4. Teach one station (bodyweight only) to a friend and note one cue you used. Stay within your own fitness.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sc201-12',
    title: 'Records, referrals and scope of practice',
    minutes: 13,
    goals: [
      'Keep a short session record a coach and a client can both use',
      'Handle client information with care',
      'Refer a client to a doctor or therapist and tell them clearly',
    ],
    steps: [
      {
        say: 'Welcome back. Today: what a coach writes down, who may see it, and the moment a coach says, "This is not mine to fix." It protects client and coach.',
        board: {
          title: 'SC 201 · Lesson 12: Records and referrals',
          lines: [
            'A short session record',
            'Client information is private',
            'Scope: what a coach does and does not do',
            'The referral message',
          ],
        },
      },
      { say: 'Your case: Priya, 41, has trained with you for six weeks. Today her right shoulder hurts when she presses overhead, and she asks what is wrong.' },
      { say: 'Before today she mentioned nothing. That is common: people often say it only when asked, so ask every session how the body feels.' },
      { say: 'You cannot say. You do not diagnose, and you do not treat. What you can do is notice, record, adjust the training, and refer.' },
      {
        say: 'First, the record. After each session a coach notes what was done, how it went and anything to watch. A spreadsheet or notes app is enough.',
        board: {
          title: 'A short session record',
          lines: [
            'Date, client, session number',
            'Lifts, sets × reps × weight',
            'How it went: form notes, how she felt',
            'Anything reported: pain, illness, missed sleep',
            'Plan for next time',
          ],
        },
      },
      { say: 'Write what you saw and what she said, in her words: "She said her right shoulder hurt on the overhead press." Do not write what you think it is.' },
      {
        check: {
          ask: 'Which line is best for a session record?',
          replies: [
            '"Priya has a torn rotator cuff."',
            '"Priya said her right shoulder hurt during overhead press at 45 lb; stopped the lift."',
            '"Priya is lazy about warming up."',
            '"Shoulder is bad."',
          ],
          right: 1,
          why: 'It records what she said and what was done. A diagnosis is beyond a coach, a judgment about her is an opinion, and "bad" says nothing a reader can use.',
        },
      },
      { say: 'Records are private. Priya’s health and training belong to her. Share them only with her permission, or where the law or your workplace requires it.' },
      {
        say: 'Keep notes where only you and the gym can reach them, not in a group chat or a camera roll. Ask before you post any client’s name or progress.',
        board: {
          title: 'Client information',
          lines: [
            'Private by default: health, weight, injuries, photos',
            'Share only with permission, in writing if you can',
            'Keep records in a protected place',
            'Never post a client’s name or progress without asking',
          ],
        },
      },
      {
        say: 'Scope of practice: a coach teaches lifts and writes training plans. Diagnosing, treating injuries and diets for disease are for the licensed.',
        board: {
          title: 'Scope of practice',
          lines: [
            'Coach: teaches lifts, writes training plans, cues',
            'Doctor: diagnoses and treats illness and injury',
            'Physical therapist: treats movement problems',
            'Dietitian: diets for medical conditions',
            'When unsure, refer',
          ],
        },
      },
      {
        lab: {
          title: 'Priya’s shoulder',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele plays Priya. Her shoulder hurts on the overhead press. Take it step by step.',
          steps: [
            {
              do: 'Hear what she says',
              see: 'Priya says: "My right shoulder pinches when I press overhead. It started last week. I do not remember hurting it."',
            },
            {
              do: 'Choose your first move',
              ask: 'What do you do first?',
              replies: [
                'Stop the press, and ask whether she has pain at rest or other symptoms',
                'Tell her it is probably a rotator cuff tear',
                'Tell her to push through it',
              ],
              right: 0,
              why: 'Stop the lift and ask what she feels. You collect information for the referral, but you do not name a condition or push through pain.',
            },
            {
              do: 'Decide about her program',
              ask: 'What do you do with her training this week?',
              replies: [
                'Skip pressing overhead, train what is pain-free, and ask her to see a doctor or therapist',
                'Do the same program with lighter weight and a bandage',
                'Stop all training for a month',
              ],
              right: 0,
              why: 'Train around it with pain-free work and send her to someone who can assess it. Pressing through pain risks more harm, and cancelling everything is not needed.',
            },
            {
              do: 'Write the record',
              ask: 'Which line goes in the record?',
              replies: [
                'Priya said right shoulder pinched on overhead press; skipped it; advised doctor.',
                'Priya hurt her rotator cuff on overhead press.',
                'Priya is injured.',
              ],
              right: 0,
              why: 'It states what she said, what you did and what you advised. The others diagnose or say nothing a future reader can use.',
            },
          ],
          record: 'In your own words: what did you do and what did you leave to a professional?',
          after: 'Notice, stop, train around it, record, refer. That order protects Priya and it protects you.',
        },
      },
      { say: 'After a referral, ask her for the answer, in her words. If the doctor or therapist sets limits, follow them exactly and write them in her record.' },
      { say: 'A referral is a message with a few simple parts. Tell the client plainly what you saw and what you suggest, and keep it kind and short.' },
      {
        code: {
          title: 'Write the referral message',
          kind: 'write',
          prompt: 'Write a short, kind message to Priya: say her shoulder pain needs a doctor or physical therapist, say you will train around it, and name your next step.',
          starter: 'Your shoulder is torn, I think. Stop lifting until it heals.',
          tests: [
            { name: 'Between 45 and 100 words', words: [45, 100] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Suggests a doctor or physical therapist', uses: 'doctor|physical therapist|therapist|physician' },
            { name: 'Says you will keep training what is pain-free', uses: 'pain-free|train|program|lower body|legs|around' },
            { name: 'Does not diagnose or say "torn"', lacks: 'torn|tear|rotator|diagnos|I think' },
          ],
          hints: [
            'Start by thanking her for telling you, then say a doctor or therapist should look at it.',
            'Tell her what you will do in the meantime: skip overhead pressing and train what is pain-free.',
          ],
          solution: 'Hi Priya, thank you for telling me about your shoulder. Pain that pinches like that should be looked at by a doctor or a physical therapist, so please book a visit this week. Until then I will take out the overhead press and keep you training everything that feels fine, like squats and rows. Please let me know what they say, and I will adjust your plan to fit. See you Thursday.',
          review: 'Warm, plain, a clear referral with no diagnosis, a plan for the meantime and a next step.',
          after: 'Kind, clear and short. A client reads that and feels looked after, not alarmed.',
        },
      },
      {
        check: {
          ask: 'A client asks you to put her on a special diet for her diabetes. What is the best reply?',
          replies: [
            'Write a diet and tell her it will help',
            'Say medical diets are for a doctor or dietitian, and offer to work with them',
            'Tell her to ignore her doctor',
            'Refuse to train her any more',
          ],
          right: 1,
          why: 'A diet for a disease is beyond a coach’s scope. A referral is kind and honest, and you can still support her training and share your plan with her care team if she agrees.',
        },
      },
      {
        note: {
          prompt: 'Write the two sentences you will say the first time a client asks you something outside your scope.',
          example: 'That is a question for your doctor, and I want you to get a good answer. I will keep your training safe in the meantime.',
        },
      },
      { pause: PAUSE },
      { say: 'Next unit: your own project. You will build something real from everything you have learned, and keep it.' },
    ],
    recap: [
      'After each session record the lifts, how it went, anything reported, and the plan for next time, in facts and her own words.',
      'Client information is private: share only with permission, and keep records protected.',
      'A coach teaches lifts and writes training plans; diagnosing, treating injuries and medical diets belong to licensed professionals.',
      'When something hurts or is unclear: stop the lift, train around it, record it and refer.',
    ],
    words: [
      { term: 'session record', means: 'a short written note of what was done in a training session' },
      { term: 'scope of practice', means: 'the work a coach is trained and allowed to do' },
      { term: 'referral', means: 'sending a client to the right professional for a problem' },
      { term: 'confidential', means: 'private information that is not shared without permission' },
    ],
    homework: {
      deed: 'Write a session record and a referral message, and find a CPR class',
      how: '1. Make a session record template (a page or spreadsheet) with the five fields from the lesson. 2. Fill it in for a pretend session using only facts. 3. Write a short, kind referral message for a client with a sore shoulder, with no diagnosis. 4. Look up a CPR and AED class near you and write down the date and cost.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sc201-13',
    title: 'Project: plan your technique study',
    minutes: 13,
    goals: [
      'Pick one lift you can do safely and set a goal you can measure',
      'Build a short yes-or-no checklist from the standards you learned',
      'Film a baseline you can compare with later',
    ],
    steps: [
      {
        say: 'Welcome to unit four. Now the work is yours. You will study one lift on one person, you, from a first film to a finished coaching guide you can show.',
        board: {
          title: 'SC 201 · Lesson 13: Plan the project',
          lines: [
            'The project: one lift, filmed, coached, improved',
            'You are the lifter and the coach',
            'Four sittings: plan, do, check, finish',
            'Today: choose, set the goal, film the baseline',
          ],
        },
      },
      { say: 'Here is the project in a sentence. You pick a lift, film it, coach yourself with cues, check your progress, and write a one-page guide for it.' },
      { say: 'Why this one? Because it is real work. Strength coaches judge a lift by eye, give a cue, and see whether it changed. You will do that, with proof.' },
      { say: 'First, pick the lift. Choose one you can do safely with bodyweight or a light weight. A bodyweight squat or a goblet squat is a good choice.' },
      {
        say: 'Safety first, as always. Nothing heavy, no max attempts, and nothing that hurts. If you have a health concern, check with a doctor before you begin.',
        board: {
          title: 'Your safety rules',
          lines: [
            'Bodyweight or a light load you can control',
            'Clear space, good shoes, a surface that does not slip',
            'No max attempts and no training to failure',
            'Stop at any sharp pain, and see a professional',
            'Heavier lifting only with a coach and a spotter',
          ],
        },
      },
      {
        say: 'Next, a goal with a number and a date. "Squat better" cannot be checked. "Hit seven of eight checklist items on five reps by session four" can.',
        board: {
          title: 'A goal you can measure',
          lines: [
            'Say what you will do, how much, and by when',
            'Use something you can count: checklist items, reps, depth',
            'Make it small enough for four sittings',
            'Weak: "improve my squat"',
            'Strong: "7 of 8 items, 5 reps, by session 4"',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal fits a four-sitting technique project?',
          replies: [
            'Squat heavier than anyone I know',
            'Meet seven of eight checklist items on five filmed reps by my fourth sitting',
            'Become a better lifter',
            'Never get hurt',
          ],
          right: 1,
          why: 'It has a number and a date, and it can be checked on film. The others are too vague, too big, or impossible to prove.',
        },
      },
      { say: 'Now the checklist. Take the standards from unit one and turn each into a yes-or-no question about one rep. Six to eight is plenty.' },
      {
        say: 'For a squat, start with five: heels down, knees follow toes, depth, a steady back, and a clean stand. Add a sixth of your own, like even speed.',
        board: {
          title: 'A squat checklist (yes or no)',
          lines: [
            '1. Heels stay flat',
            '2. Knees follow the toes',
            '3. Hip crease passes below top of knee (if you can)',
            '4. Back stays flat and chest steady',
            '5. Stands up with chest and hips rising together',
          ],
        },
      },
      { say: 'Keep the list short on purpose. Eight items on five reps is forty ticks to judge, and you will do it more than once.' },
      { say: 'A good checklist item is one a stranger could answer from the film. "Heels flat" is checkable. "Looks strong" is not.' },
      {
        lab: {
          title: 'Film the baseline',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele will show you how to film a squat so the film can be judged. Set the camera, then watch the clip.',
          steps: [
            {
              do: 'Place the camera',
              ask: 'Where should a phone go to film a squat from the side?',
              replies: [
                'About hip height, far enough to see the whole body, flat to the lifter',
                'On the floor, pointing up',
                'Right in the lifter’s face',
              ],
              right: 0,
              why: 'At hip height and flat to the lifter, you see depth and the bar path without strange angles. A floor or close-up view distorts the body.',
            },
            {
              do: 'Film five reps',
              see: 'Mele squats five reps while you film from the side, and again from the front. Both clips show her whole body, feet to head.',
            },
            {
              do: 'Score the first rep',
              ask: 'On rep one her hip crease passes below the top of her knee. Which item do you tick?',
              replies: ['Depth: yes', 'Depth: no', 'Cannot tell from the side'],
              right: 0,
              why: 'The crease below the top of the knee is the standard depth, and you can see it from the side. A tick needs something you can point to on the film.',
            },
            {
              do: 'Score the last rep',
              see: 'On rep five Mele’s heels lift and her knees drift in. She passes three of six items on that rep.',
            },
          ],
          record: 'In your own words: write the checklist items you will use for your own baseline.',
          after: 'Film, checklist, tick. That is how a coach turns "it looks off" into something he can fix.',
        },
      },
      {
        solve: {
          title: 'Scoring the baseline',
          prompt: 'You film five reps and score each on a six-item checklist. In all you tick 21 of the 30 possible items. What percent of the items did you meet?',
          answer: 70,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Five reps times six items is 30 items in all.',
            'Divide 21 by 30, then multiply by 100.',
          ],
          solution: '5 × 6 = 30 items. 21 ÷ 30 = 0.7, which is 70 percent. That is your baseline: the number you will try to beat.',
          after: 'Write it at the top of your page. Seventy percent is a fine place to start.',
        },
      },
      {
        check: {
          ask: 'Which checklist item can a stranger answer from a film?',
          replies: ['Looks strong', 'Heels stay flat on the floor', 'Feels good', 'Has good energy'],
          right: 1,
          why: 'Heels flat is something you can see and point at. Strong, good and energetic are impressions, so two people would score them differently.',
        },
      },
      { say: 'Keep the baseline honest. Do not warm up extra or try to look good for the camera. You are measuring where you are, not showing off.' },
      {
        note: {
          prompt: 'Write your lift, your goal with a number and a date, and your checklist, in your own words.',
          example: 'Goblet squat. Goal: 7 of 8 items on 5 reps by session 4. Checklist: heels, knees, depth, chest, back, stand-up.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you do the work. Cues, a log, and filming the one set that tells the truth.' },
    ],
    recap: [
      'The project: one lift, filmed, coached with cues, checked and written up as a one-page guide, in four sittings.',
      'Pick a lift you can do safely with bodyweight or a light load, and follow your safety rules.',
      'Set a goal with a number and a date, such as seven of eight checklist items on five reps by sitting four.',
      'Turn the unit-one standards into yes-or-no items, film a baseline, and score it honestly.',
    ],
    words: [
      { term: 'baseline', means: 'your starting measurement, used to see change later' },
      { term: 'checklist', means: 'a short list of yes-or-no questions about a lift' },
      { term: 'measurable goal', means: 'a goal with a number and a date that can be checked' },
      { term: 'portfolio', means: 'a set of work you can show to others' },
    ],
    homework: {
      deed: 'Choose your lift, write your goal and checklist, film a baseline',
      how: '1. Choose a lift you can do safely (a bodyweight or light goblet squat is fine). 2. Write a goal with a number and a date. 3. Write six to eight yes-or-no checklist items. 4. Prop your phone at hip height and film five reps from the side and five from the front. 5. Score the films against your checklist (side for heels and depth, front for knees) and write the percent at the top of a page. No heavy loads, and stop at any sharp pain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sc201-14',
    title: 'Project: practice, cue and keep a log',
    minutes: 13,
    goals: [
      'Run a short practice session with a warm-up, cues and a filmed set',
      'Log each session in facts and keep what you changed',
      'Know when to add reps, when to add weight, and when to stop',
    ],
    steps: [
      {
        say: 'Welcome back. You have a goal, a checklist and a baseline. Today you do the work: a practice session that is short, careful and written down.',
        board: {
          title: 'SC 201 · Lesson 14: Do the work',
          lines: [
            'A session: warm-up, practice, film, cool-down',
            'One cue at a time',
            'The log: facts, not feelings',
            'Add reps first, weight last',
          ],
        },
      },
      { say: 'Keep sessions short, about twenty to thirty minutes. A short session you repeat beats a long one you dread.' },
      {
        say: 'Start with a warm-up of five minutes: easy walking or marching, hip circles, a few slow bodyweight squats. Muscles work better when they are warm.',
        board: {
          title: 'A practice session',
          lines: [
            '5 min: warm-up, easy movement, a few light reps',
            '15 min: three sets of five to eight reps, one cue at a time',
            'Film the last set from the side',
            '5 min: cool-down and write the log',
            'Rest at least a day between sessions',
          ],
        },
      },
      { say: 'Set up your space first: a clear floor, shoes that grip, the phone propped at hip height, and water close by. A tidy start prevents silly mistakes.' },
      { say: 'Choose one cue for the whole session, from the fault your baseline showed most: "push the floor apart" for the knees, "whole foot down" for the heels.' },
      { say: 'Say the cue before each set, and think it during. One cue is easy to follow. Three at once is a mess, and you know why: unit one said so.' },
      {
        check: {
          ask: 'Your baseline shows heels lifting and knees caving. What is the best plan for session one?',
          replies: [
            'Use both cues on every rep',
            'Pick the fault that causes the other, work one cue, and film',
            'Add weight to make you balance',
            'Skip the warm-up to save time',
          ],
          right: 1,
          why: 'One cue on the biggest fault, then film. Two faults at once are easier to fix one at a time. Weight and skipped warm-ups only add risk.',
        },
      },
      {
        lab: {
          title: 'Run a practice session',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele will run you through a practice session. Follow the plan and log what you see.',
          steps: [
            {
              do: 'Warm up for five minutes',
              see: 'You march in place, circle your hips and do six slow bodyweight squats. Your knees feel loose and your breathing is easy.',
            },
            {
              do: 'Pick the cue',
              ask: 'Your baseline fault was knees drifting in. Which cue do you use?',
              replies: ['"Push the floor apart"', '"Do not let the knees cave"', '"Squat better"'],
              right: 0,
              why: 'It is short, positive and about the floor. The negative cue names the error and "squat better" gives you nothing to do.',
            },
            {
              do: 'Do three sets of five',
              see: 'With the cue in mind, your knees stay out on sets one and two. On set three they drift in again on the last rep.',
            },
            {
              do: 'Decide what to do next',
              ask: 'Rep five of set three slipped. What do you do?',
              replies: [
                'Stop the set there, note it in the log, and keep the weight the same next time',
                'Add weight to fix it',
                'Do ten more reps to push through',
              ],
              right: 0,
              why: 'The slip tells you where your limit is today. Note it and repeat the same load until all reps are clean. Pushing through teaches the fault.',
            },
            {
              do: 'Write the log',
              see: 'You write: "Goblet squat 10 lb, 3×5. Cue: push the floor apart. Knees good sets 1–2, drifted on rep 5 of set 3. Felt fine, no pain."',
            },
          ],
          record: 'In your own words: write the log entry for a session of your own.',
          after: 'Cue, set, slip, note. The log turns today’s work into tomorrow’s plan.',
        },
      },
      {
        say: 'The log is simple: the date, what you did, the cue, what the film showed and how you felt. Write facts, not verdicts.',
        board: {
          title: 'The session log',
          lines: [
            'Date, lift, weight, sets × reps',
            'The cue you used',
            'What the film showed: ticks on the checklist',
            'How it felt: any pain, tiredness, sleep',
            'One change for next time',
          ],
        },
      },
      { say: 'Rest matters. Muscles and habits both settle between sessions, so train every other day rather than every day at first.' },
      { say: 'Fact: "knees drifted in on the last rep of set three". Verdict: "I was bad today". The first can be acted on. The second only makes you feel worse.' },
      {
        say: 'When do you progress? Add reps first, up to eight, while the checklist stays clean. Add weight last, and only a little: five pounds, or a heavier jug.',
        board: {
          title: 'How to progress',
          lines: [
            'Clean reps on every set? Add a rep next time',
            'Clean at 8 reps on all sets? Add a little weight',
            'Form slipped? Repeat the same load',
            'Pain? Stop and see a professional',
          ],
        },
      },
      {
        solve: {
          title: 'Volume in one session',
          prompt: 'Your session is a goblet squat with a 15 lb weight, three sets of eight. How many total pounds do you lift (sets × reps × weight)?',
          answer: 360,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            'Sets times reps is the number of reps in all.',
            '3 × 8 = 24 reps, each with 15 lb.',
          ],
          solution: '3 sets × 8 reps = 24 reps. 24 × 15 lb = 360 lb of volume load. Compare it with your next session’s number.',
          after: 'Good. Next week, if the form holds, you will beat it by a rep or a few pounds.',
        },
      },
      {
        check: {
          ask: 'You hit three sets of eight with clean form at 15 lb. What is the best next step?',
          replies: [
            'Jump to 45 lb to make progress fast',
            'Add about 5 lb next session and keep the cue',
            'Stop training for a week',
            'Add three more sets at the same weight',
          ],
          right: 1,
          why: 'A small step keeps the form clean. A large jump breaks form and risks a strain. More sets at the same load is more volume, not better technique.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether to add reps, add weight or repeat?',
          look: ['clean', 'reps', 'weight', 'form'],
          model: 'If every rep is clean, add a rep. If all sets are clean at the top of the rep range, add a little weight. If form slips, repeat the same load. If anything hurts, stop.',
        },
      },
      { pause: PAUSE },
      { say: 'One more thing: if you miss a session, just do the next one. The log has no streak to break, and the work still counts.' },
      { say: 'Next time: you compare your films. You will see what changed, and let another pair of eyes check you.' },
    ],
    recap: [
      'A practice session is short: a warm-up, three sets of five to eight with one cue, a filmed set, and a cool-down.',
      'Use one cue at a time, aimed at the biggest fault from your baseline.',
      'Log the facts: what you did, the cue, what the film showed, how it felt, and one change.',
      'Add reps first, weight last and little by little. If form slips, repeat the load. Pain means stop.',
    ],
    words: [
      { term: 'session log', means: 'a short record of what you did and what changed' },
      { term: 'warm-up', means: 'easy movement before training to prepare the body' },
      { term: 'progression', means: 'making a lift a little harder when the current version is clean' },
      { term: 'rep range', means: 'the span of reps you aim for, such as five to eight' },
    ],
    homework: {
      deed: 'Do a practice session, film the last set, and log it',
      how: '1. Warm up for five minutes. 2. Do three sets of five to eight of your lift (bodyweight or light) with ONE cue you chose from your baseline. 3. Film the last set from the side. 4. Write the log: date, weight, sets × reps, cue, ticks on the checklist, how it felt, and one change for next time. Repeat on another day if you can. Stop at any sharp pain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sc201-15',
    title: 'Project: compare, get feedback, improve',
    minutes: 13,
    goals: [
      'Compare two films against the same checklist and find the real change',
      'Ask another person to check you and use what they say',
      'Choose the single next change that will help most',
    ],
    steps: [
      {
        say: 'Welcome back. You have a baseline and some practice. Today you check: is it better, how do you know, and what is the one thing to fix next?',
        board: {
          title: 'SC 201 · Lesson 15: Check and improve',
          lines: [
            'Same checklist, same camera angle, two films',
            'Count the ticks and compare',
            'Ask someone else to score it',
            'Pick one change and try it',
          ],
        },
      },
      { say: 'The comparison only works if the films are fair: same lift, same camera spot, same light, same reps. Otherwise you compare angles, not squats.' },
      {
        say: 'Score both films with the same checklist. Do the new one without looking at your old scores first, so wishing does not move your pencil.',
        board: {
          title: 'A fair comparison',
          lines: [
            'Same lift, same camera place, same reps',
            'Score each film with the same checklist',
            'Score before you look at the old score',
            'Write ticks out of the total, and a percent',
            'Then compare',
          ],
        },
      },
      {
        solve: {
          title: 'Did it improve?',
          prompt: 'Your baseline was 21 of 30 checklist items. After two sessions you score 26 of 30. By how many percentage points did your score rise?',
          answer: 16.7,
          tolerance: 0.5,
          unit: 'percentage points',
          hints: [
            'Work out each score as a percent: 21 ÷ 30 and 26 ÷ 30.',
            '21 ÷ 30 = 70 percent. 26 ÷ 30 is about 86.7 percent. Subtract.',
          ],
          solution: '21 ÷ 30 = 70 percent. 26 ÷ 30 ≈ 86.7 percent. The difference is about 16.7 percentage points.',
          after: 'Good. Percentage points is the honest way to say it: the score moved from 70 to about 87 percent.',
        },
      },
      { say: 'Do not trust memory for this. How you felt on the day is not the same as what the film shows, and the film is what you can show other people.' },
      { say: 'Look at which items changed, not just the total. If depth improved but the knees did not, you know what to work on next.' },
      {
        check: {
          ask: 'Your total score rose, but the knees item is still failing on every rep. What does that tell you?',
          replies: [
            'The project is finished',
            'Other items improved, and the knees are the next thing to coach',
            'The checklist is broken',
            'You should stop squatting',
          ],
          right: 1,
          why: 'A total hides which part is stuck. A failing item that did not move is the best choice for the next cue.',
        },
      },
      { say: 'Now get a second pair of eyes. A friend, a teammate or a trainer can score the same film using your checklist. We all miss things in our own movement.' },
      {
        say: 'Ask them to score each item without knowing your scores, and to tell you what they saw, not what they think you should do.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Give them the checklist and the film',
            'Ask them to score, not to coach',
            'Ask: what did you see on rep three?',
            'Compare their ticks with yours',
            'Where you disagree, look at the film together',
          ],
        },
      },
      { say: 'Take feedback calmly. If their score is lower than yours, they may have seen something you missed. Look again before you argue.' },
      {
        lab: {
          title: 'Two sets of eyes',
          at: 0,
          intro: 'Come to the demonstration table. We have two scores of the same squat film, one by the lifter and one by Mele. Compare them.',
          steps: [
            {
              do: 'Compare the totals',
              see: 'The lifter scored 26 of 30. Mele scored 22 of 30. Most items match, but the knees item does not.',
            },
            {
              do: 'Find the disagreement',
              ask: 'The lifter ticked the knees item on all five reps. Mele ticked it on two. What is the best next step?',
              replies: [
                'Watch the film together, frame by frame, at the knees',
                'Go with the higher score',
                'Drop the knees item from the checklist',
              ],
              right: 0,
              why: 'The film is the evidence. Looking together settles it and shows the lifter what the coach sees. Choosing the nicer score or deleting the item hides the fault.',
            },
            {
              do: 'Watch the knees together',
              see: 'On reps three to five Mele points to the knees: they drift inward on the way up. The lifter had been watching the depth, not the knees.',
            },
            {
              do: 'Choose the next cue',
              ask: 'What is the best next change?',
              replies: [
                'Add one cue for the knees: "push the floor apart"',
                'Add 20 lb to strengthen the legs',
                'Stop squatting until the knees are strong',
              ],
              right: 0,
              why: 'One new cue on the one item that did not move. Heavy weight would deepen the fault, and stopping is not needed for a fixable pattern.',
            },
          ],
          record: 'In your own words: what did the second pair of eyes catch that you missed?',
          after: 'Two scorers and one film beats one scorer and a feeling. Keep the habit.',
        },
      },
      {
        say: 'Choose just one change for the next sitting. Not a new program, not a new lift, one change: a cue, a regression, a camera angle or a slower tempo.',
        board: {
          title: 'The next change',
          lines: [
            'Find the item that did not improve',
            'Pick ONE change that targets it',
            'Try it for the next two sessions',
            'Film and score again, the same way',
          ],
        },
      },
      { say: 'Improvement is rarely a straight line. A weaker session after a good one is normal, so judge by two or three sessions, not one.' },
      { say: 'If a fault stays after a couple of tries, consider a regression, a simpler version. Or ask a qualified coach to look in person.' },
      {
        check: {
          ask: 'After two sessions with a cue, one checklist item has not improved. What is the best move?',
          replies: [
            'Drop that item from the checklist',
            'Try a regression or a different cue, and ask a qualified coach to look in person',
            'Stop the project',
            'Add weight until it improves',
          ],
          right: 1,
          why: 'Change the approach, not the standard. A regression or a new cue is the next test, and a coach in person can see what a phone camera cannot.',
        },
      },
      {
        code: {
          title: 'Write the comparison',
          kind: 'write',
          prompt: 'Write three to five sentences comparing your baseline and new film: the scores, what improved, what did not, and the one change you will try next.',
          starter: 'I think I got much better and everything looks great now.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives numbers (a score or a percent)', uses: '\\d' },
            { name: 'Names something that did not improve', uses: 'did not|didn.?t|still|not yet' },
            { name: 'Names the next change', uses: 'next|try|cue|change' },
          ],
          hints: [
            'Start with the two scores, such as 21 of 30 and then 26 of 30.',
            'Say which item is still failing, then the one change you will try.',
          ],
          solution: 'My baseline was 21 of 30 items, or 70 percent, and my new film scored 26 of 30, about 87 percent. Depth and heel position improved. My knees still drift inward on the last two reps, and my friend saw the same thing. Next I will add one cue, push the floor apart, and film again after two sessions.',
          review: 'Numbers, honest about what did not improve, and one specific next change.',
          after: 'Numbers, one honest fault, one next step. That is a coach’s report.',
        },
      },
      {
        note: {
          prompt: 'Write the one change you will try next, and the checklist item it should move.',
          example: 'Add the cue push the floor apart. It should move the knees item from 2 of 5 reps to 5 of 5.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you finish, and decide how to show it, from a one-page guide to a few lines on a résumé.' },
    ],
    recap: [
      'Compare films fairly: same lift, camera place and reps, scored with the same checklist.',
      'Look at which items changed, not only the total. Use percentage points to report a change.',
      'Ask another person to score the film, and settle disagreements by watching it together.',
      'Pick one change for the next sitting. If a fault stays, try a regression or ask a qualified coach.',
    ],
    words: [
      { term: 'percentage points', means: 'the difference between two percents, such as 70 to 87 percent' },
      { term: 'feedback', means: 'what another person sees or thinks about your work' },
      { term: 'fair comparison', means: 'two measurements made the same way so they can be compared' },
      { term: 'regression', means: 'an easier version of a lift used to fix a pattern' },
    ],
    homework: {
      deed: 'Score your new film, get a second score, and pick one change',
      how: '1. Film five reps from the side in the same spot as your baseline. 2. Score both films with your checklist and write the totals and the percent change. 3. Ask a friend to score the new film without seeing your scores, and compare. 4. Write three sentences: what improved, what did not, and the ONE change you will try. 5. Try it in one more practice session. Stop at any sharp pain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sc201-16',
    title: 'Project: finish it and show it',
    minutes: 14,
    goals: [
      'Write a one-page coaching guide for your lift',
      'Describe the project honestly on a résumé and in an interview',
      'Name the next steps toward coaching work',
    ],
    steps: [
      {
        say: 'Last lesson. You planned, practiced, checked and improved. Today you finish the project and learn to show it so others can see what you did.',
        board: {
          title: 'SC 201 · Lesson 16: Finish and show',
          lines: [
            'A one-page coaching guide',
            'A short clip as proof',
            'A résumé line and an interview answer',
            'What to learn and do next',
          ],
        },
      },
      { say: 'The guide is a page a stranger could use to learn your lift: what it is, how to set up, what good looks like, what goes wrong and how to fix it.' },
      {
        say: 'One page is plenty. Short headings, plain words, the cues you tested, and a safety note. If it does not fit on a page, cut it.',
        board: {
          title: 'The one-page guide',
          lines: [
            'Title and who it is for (a beginner, light load)',
            'Setup: feet, stance, camera angle',
            'The path: three to five steps in order',
            'Three common faults, each with a short cue',
            'Safety: stop at pain, check with a doctor if unsure',
          ],
        },
      },
      { say: 'Use the cues you tested, not ones you read. "Push the floor apart" counts because you tried it, filmed it, and saw it work.' },
      {
        check: {
          ask: 'Which belongs in a one-page coaching guide?',
          replies: [
            'A cue you tried on yourself and saw work on film',
            'A medical diagnosis for common knee pain',
            'A promise that the guide prevents injury',
            'Every cue you have ever read',
          ],
          right: 0,
          why: 'A tested cue is your evidence. Diagnosing and promising results are beyond a coach, and a pile of cues makes a page nobody can use.',
        },
      },
      { say: 'Name the sources of your cues if you borrowed any, and say which you tested yourself. Honest credit is part of being a professional.' },
      { say: 'Keep personal details out of anything you share online. A first name and a clip of your reps are enough; no address, no gym schedule.' },
      { say: 'Add a short clip. Sixty seconds is enough: your best rep from the side, your best from the front, and one voice-over line on the main cue.' },
      {
        lab: {
          title: 'Review the finished guide',
          at: 0,
          intro: 'Come to the demonstration table. A student has laid out a guide and a clip. Review them as an employer would.',
          steps: [
            {
              do: 'Read the guide’s title',
              see: 'The title reads: "Goblet Squat for Beginners: a one-page guide." Below it are a setup, five steps, three faults with cues and a safety note.',
            },
            {
              do: 'Check the safety note',
              ask: 'The note says "This guide prevents knee injuries." What is wrong?',
              replies: [
                'It promises a result no guide can guarantee',
                'It is too short',
                'Nothing, it is a good note',
              ],
              right: 0,
              why: 'No page can promise to prevent injury. A good note says stop at pain and check with a doctor if unsure, and it makes no promise.',
            },
            {
              do: 'Watch the clip',
              see: 'The clip is 55 seconds. It shows five clean reps from the side and front, with one line: "Push the floor apart."',
            },
            {
              do: 'Judge the whole thing',
              ask: 'Would you show this to an employer?',
              replies: [
                'Yes, after fixing the safety note',
                'No, it needs to be ten pages',
                'No, since coaching needs weights above 200 lb',
              ],
              right: 0,
              why: 'It is short, tested and clear, and one wrong line is easy to fix. Length and heavy weight are not what employers look for.',
            },
          ],
          record: 'In your own words: what would you change in your own guide after this review?',
          after: 'A short, honest page with proof beats a long one without. Fix the note and it is ready.',
        },
      },
      {
        say: 'Now the résumé. A good line says what you did and what the result was, in numbers, and it never claims more than the truth.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Wrote, Filmed, Scored, Coached',
            'Say what you made, and how much',
            'Add a number: reps, sessions, score change',
            'Never claim a title or certificate you do not have',
          ],
        },
      },
      { say: 'For example: "Wrote and tested a one-page squat guide; filmed 20 reps over four sessions and raised my technique score from 70 to 87 percent."' },
      {
        check: {
          ask: 'Which résumé line is honest and useful?',
          replies: [
            'Certified strength coach with extensive experience',
            'Trained many athletes to elite levels',
            'Wrote a squat guide and raised my filmed score from 70 to 87 percent',
            'Expert in all lifts',
          ],
          right: 2,
          why: 'It says what you did, with numbers you can back up. The others claim a certificate, results or expertise you have not earned.',
        },
      },
      {
        say: 'In an interview you may be asked, "Tell me about a project." Use four parts: the problem, what you did, the result, and what you learned.',
        board: {
          title: 'Telling it in an interview',
          lines: [
            'Problem: my squat had a fault I could not feel',
            'Action: filmed it, wrote a checklist, tried one cue at a time',
            'Result: score up from 70 to 87 percent',
            'Lesson: film and a second pair of eyes beat guessing',
          ],
        },
      },
      {
        code: {
          title: 'Your 30-second answer',
          kind: 'write',
          prompt: 'Write your answer to "Tell me about a project you did": the problem, what you did, the result with a number, and what you learned, in four to six sentences.',
          starter: 'I did a squat project and it went great and I learned a lot about lifting.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what you did (film, checklist, cue)', uses: 'film|checklist|cue|log' },
            { name: 'Says what you learned', uses: 'learn|lesson|next time|realized' },
          ],
          hints: [
            'Open with the problem: what was wrong or unknown at the start.',
            'Give the number, then end with what you would do differently.',
          ],
          solution: 'I wanted to improve my squat, but I could not feel what was wrong. I filmed five reps, wrote an eight-item checklist and scored 70 percent. Over four sessions I practiced one cue at a time and logged each one. My score rose to 87 percent, and a friend scored it the same way. I learned that film and a second pair of eyes show what feeling cannot.',
          review: 'A clear problem, action, number and lesson in plain words, with no claims beyond the project.',
          after: 'Problem, action, result, lesson. Practice it out loud and it will come easily.',
        },
      },
      {
        say: 'Next steps. Many coaching jobs ask for a current CPR and AED certificate, and some a certification from a recognized body. Check each one’s rules.',
        board: {
          title: 'Where to go next',
          lines: [
            'CPR and AED certificate: Red Cross or Heart Association',
            'Personal trainer certificates (NSCA, ACE, ACSM and others)',
            'NSCA’s CSCS: check its current degree requirement',
            'Volunteer to assist a school or club coach',
            'Next at Highstrand: SC 301 and KIN 205',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the one line you will put on your résumé about this project, with a number you can back up.',
          example: 'Wrote and tested a one-page squat guide; raised my filmed technique score from 70 to 87 percent over four sessions.',
        },
      },
      { pause: PAUSE },
      { say: 'You began by learning what a squat is. You leave with a tested guide, a record of improving, and the habit that makes coaches good: watch, cue, check.' },
    ],
    recap: [
      'A one-page guide has a setup, the steps in order, three faults with tested cues, and a safety note with no promises.',
      'A short clip of your best reps is proof; keep it to about a minute.',
      'A résumé line says what you did with a number, and never claims a title or certificate you do not have.',
      'Tell the project as problem, action, result and lesson. Next: CPR and AED, a recognized certificate, and volunteering.',
    ],
    words: [
      { term: 'coaching guide', means: 'a short page that teaches someone how to do and fix a lift' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'certification', means: 'a credential from a recognized body after training or an exam' },
      { term: 'CPR and AED', means: 'the first-aid skills and device used when a person’s heart stops' },
    ],
    homework: {
      deed: 'Finish your guide and clip, and write a résumé line and your answer',
      how: '1. Write the one-page guide: title, setup, steps, three faults with the cues you tested, and a safety note with no promises. 2. Cut a 60-second clip of your best reps. 3. Write one résumé line with a number and a 30-second interview answer. 4. Show the guide to a friend or family member and ask what is unclear. 5. Look up the CPR and AED class you found last time and write down the date to book.',
      link: 'https://www.redcross.org/take-a-class',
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
  {
    ask: 'A lifter does 6 clean reps at 100 lb. Using the Epley formula, weight × (1 + reps ÷ 30), what is the estimated one-rep max?',
    replies: ['106 lb', '160 lb', '120 lb', '600 lb'],
    right: 2,
    why: '100 × (1 + 6/30) = 100 × 1.2 = 120 lb. A max has to be above the weight lifted for six reps, but 160 would be far more than the set suggests.',
  },
  {
    ask: 'A program calls for 70 percent of a 200 lb squat max. The bar is 45 lb. How many pounds of plates go on EACH side?',
    replies: ['47.5 lb', '70 lb', '95 lb', '140 lb'],
    right: 0,
    why: '70 percent of 200 is 140. Take off the 45 lb bar: 95 lb of plates. Half for each side is 47.5 lb. 95 is both sides together.',
  },
  {
    ask: 'A lifter’s heels rise in the squat, but with small plates under them the squat looks clean. What is the best plan?',
    replies: [
      'Add weight so the heels stay down',
      'Have him squat only to a quarter depth for good',
      'Tell him to stop squatting',
      'Keep the heel lift for now, add a goblet squat, and work on ankle mobility',
    ],
    right: 3,
    why: 'The fault went away when the heels were raised, so limited ankle motion is a likely cause. A heel lift and a regression keep him training while the cause improves.',
  },
  {
    ask: 'A lifter loses a clean in front of her on a platform with bumper plates. What should she do?',
    replies: [
      'Hold on and fight the bar back up',
      'Let go and step back, away from the bar',
      'Catch it with her lower back',
      'Roll under it and stay down',
    ],
    right: 1,
    why: 'Letting go and stepping clear is the safe bail, and bumper plates on a platform are made for it. Fighting or catching a lost bar is how people get hurt.',
  },
  {
    ask: 'A new client answers yes to the health questionnaire’s question about a joint problem. What should a coach do?',
    replies: [
      'Test the joint with a heavy squat',
      'Skip the questionnaire',
      'Tell him he can never lift',
      'Follow the form and ask for his doctor’s okay before loading that joint',
    ],
    right: 3,
    why: 'A yes means a qualified professional should clear it. The coach records it and follows the form. Testing the joint or banning lifting both go beyond a coach’s role.',
  },
  {
    ask: '15 lifters share 5 racks. Each does 3 sets of squats, and a set with its rest and swap takes 2 minutes. How long is the squat block?',
    replies: ['18 minutes', '6 minutes', '30 minutes', '45 minutes'],
    right: 0,
    why: '15 ÷ 5 = 3 lifters per rack, each doing 3 sets: 9 sets per rack at 2 minutes each is 18 minutes. All racks run at once.',
  },
  {
    ask: 'A client says her shoulder pinches on overhead presses. Which line is best in the session record?',
    replies: [
      'Client has a torn rotator cuff.',
      'Client is weak and lazy about warm-ups.',
      'Client said right shoulder pinched on overhead press; skipped it; advised to see a doctor.',
      'Shoulder bad.',
    ],
    right: 2,
    why: 'It records what she said and what was done. A diagnosis is beyond a coach, an opinion about her is not a fact, and "bad" says nothing a reader can use.',
  },
  {
    ask: 'Which goal fits a four-sitting technique project on one lift?',
    replies: [
      'Squat more than anyone in the gym',
      'Meet seven of eight checklist items on five filmed reps by sitting four',
      'Become a great lifter',
      'Never make a form mistake again',
    ],
    right: 1,
    why: 'It has a number and a date and can be checked on film. The others are too vague, too big, or impossible to prove.',
  },
  {
    ask: 'You scored the knees checklist item yes on all five reps, but your friend scored it yes on only two. What should you do?',
    replies: [
      'Watch the film together at the knees and decide from what you both see',
      'Take the higher score',
      'Remove the knees item',
      'Ask someone else until you hear yes',
    ],
    right: 0,
    why: 'The film is the evidence, and looking together settles it and teaches you what to watch. Picking the nicer score or hiding the item keeps the fault.',
  },
  {
    ask: 'Which résumé line is honest and useful for a student who finished a squat coaching project?',
    replies: [
      'Certified strength coach with years of experience',
      'Made dozens of athletes elite',
      'Wrote a one-page squat guide and raised my filmed technique score from 70 to 87 percent over four sessions',
      'Expert in every lift',
    ],
    right: 2,
    why: 'It states what was done with a number he can back up. The others claim a certificate, results or expertise he has not earned.',
  },
];
