// AT 201 — Foundations of Athletic Training. Professor Priya Raghunathan, the
// Treatment Room (the Training Hall, Laurelcrest). The athletic trainer and the
// team of care, preventing injury (screening, taping, bracing), emergency care
// (CPR, AED, bleeding, the spine) and heat, cold and lightning. Stations:
// 0 the demonstration table, 1 the treatment tables (Bea, the volunteer
// athlete), 2 the taping bench (Marcus, the student trainer). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'at201-1',
    title: 'The athletic trainer and the team of care',
    minutes: 12,
    goals: [
      'Describe what an athletic trainer does, and what the job is not',
      'Name the people on the team of care and who decides what',
      'Explain what an emergency action plan holds and why it is written ahead',
    ],
    steps: [
      {
        say: "Welcome to the Treatment Room. I'm Professor Raghunathan. For twenty years I was the person who ran onto the field when somebody went down.",
        board: {
          title: 'AT 201 · Lesson 1: The team of care',
          lines: [
            'What an athletic trainer does',
            'Who else is on the team, and who decides',
            'The emergency action plan',
            'Today: the job, the team, the plan',
          ],
        },
      },
      { say: 'People hear "trainer" and think of someone who counts your push-ups. An athletic trainer is a health care professional. It is a different job.' },
      {
        say: 'The profession describes its work in five areas. Notice how little of it is taping ankles, even though taping is what people see.',
        board: {
          title: 'Five areas of athletic training',
          lines: [
            '1. Prevention and wellness: screening, taping, conditioning',
            '2. Examination and diagnosis: what is hurt, and how badly',
            '3. Emergency and urgent care: the first minutes',
            '4. Treatment and rehab: getting an athlete back',
            '5. Administration: records, rules, supplies, planning',
          ],
        },
      },
      { say: 'In the U.S. you finish an accredited program, today a master’s degree, then pass the BOC national exam. The credential is ATC.' },
      { say: 'Nearly every state also licenses or regulates athletic trainers. Check your own state’s rules before you ever work. They differ.' },
      {
        say: 'You never work alone. An athletic trainer works with a physician and sits in the middle of a group. Here is the group for one college team.',
        board: {
          title: 'The team of care',
          lines: [
            'Team physician: diagnoses, orders imaging, clears return',
            'Athletic trainer: first on scene, daily care, rehab, records',
            'Physical therapist, dietitian, psychologist: specialists',
            'Strength coach and coach: train the athlete and the plan',
            'Athlete (and parents, if a minor): the center of it all',
          ],
        },
      },
      {
        check: {
          ask: 'A sophomore says her knee "gives way." Practice is in an hour and the coach wants her on the field. Who decides if she plays?',
          replies: [
            'The coach, since it is his team',
            'The athlete alone, since it is her body',
            'The athletic trainer and team physician, on medical grounds',
            'Whoever she asks first',
          ],
          right: 2,
          why: 'Medical decisions rest with medical people. The coach and athlete matter and are heard, but the athletic trainer works under the physician, and neither a coach nor a deadline outranks that.',
        },
      },
      { say: 'Good trainers work well with coaches. They also never let a game decide a diagnosis.' },
      { say: 'Athletic trainers work in high schools, colleges, pro teams, clinics, the military, even theater companies. The skills travel.' },
      { say: 'On a sideline you are often the only medical person within a hundred yards. That is why the next piece matters most.' },
      {
        say: 'Now the part that makes you valuable on the worst day: the emergency action plan, the EAP. It is written before anyone is hurt.',
        board: {
          title: 'The emergency action plan (EAP)',
          lines: [
            'Written for each venue: the field, the gym, the pool',
            'Who does what: first care, the call, the AED, meeting EMS',
            'Where the phone, the AED and the first aid kit are',
            'Exact address, gate and route for the ambulance',
            'Reviewed and rehearsed, at least once a year',
          ],
        },
      },
      { say: 'In an emergency your brain narrows. A plan that people have walked through is a plan that still works when your hands are shaking.' },
      {
        lab: {
          title: 'Walk the emergency action plan',
          at: 0,
          intro: 'Come to the demonstration table. A venue card is laid out for the football field. We will run it as if a player has just collapsed.',
          steps: [
            {
              do: 'Read the venue card',
              see: 'The card lists the field’s street address, the south gate as the ambulance entrance, the AED in the press box hallway, and the nearest hospital.',
            },
            {
              do: 'Assign the roles',
              ask: 'A player collapses and you start first care. Who should be sent to unlock the south gate and wait for the ambulance?',
              replies: ['Nobody, since EMS will find it', 'A named person, who waits at the gate and waves them in', 'The athlete’s teammate in the huddle'],
              right: 1,
              why: 'Every minute counts. A named person at the gate saves the time an ambulance spends looking for a locked entrance. Roles are given out in the plan, not made up on the spot.',
            },
            {
              do: 'Make the 911 call',
              see: 'You practice the call out loud: where you are (the address and gate), what happened, how many people are hurt, what care is being given, and your callback number.',
            },
            {
              do: 'Send for the AED',
              ask: 'The AED is a minute away on foot. When do you send someone for it?',
              replies: ['After you are sure the player is in cardiac arrest', 'At once, for any collapsed athlete who does not respond', 'Only if EMS asks'],
              right: 1,
              why: 'Sending for the AED costs nothing, and cardiac arrest is hard to rule out from a few feet away. If the player turns out to be fine, you wasted a walk. Waiting costs far more.',
            },
          ],
          record: 'In your own words: why is a plan written down and rehearsed, rather than decided on the field?',
          after: 'That is the whole value of an EAP. Nobody has to invent anything at the worst moment.',
        },
      },
      {
        check: {
          ask: 'Which of these is part of a good emergency action plan?',
          replies: [
            'The ambulance’s exact route and who waits at the gate',
            'A promise that nothing will happen at this venue',
            'A list of the coach’s favorite plays',
            'The athlete’s grades',
          ],
          right: 0,
          why: 'An EAP covers people, equipment, communication and access. Directions for the ambulance are as important as the first aid itself.',
        },
      },
      {
        code: {
          title: 'Explain the job to a parent',
          kind: 'write',
          prompt: 'A parent says, "So you are the team’s personal trainer?" Answer in two to five sentences: say what an athletic trainer actually does and who you work with.',
          starter: 'Good question. I am the personal trainer.',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Names the job: athletic trainer', uses: 'athletic trainer', flags: 'i' },
            { name: 'Mentions injuries, emergencies or rehab', uses: 'injur|emergenc|rehab|prevent', flags: 'i' },
            { name: 'Says who you work with (a doctor, coach or physician)', uses: 'physician|doctor|team of', flags: 'i' },
          ],
          hints: [
            'Start with the name of the job. "Actually, I am an athletic trainer, which is a health care profession."',
            'Then give two things you do (prevent injuries, give emergency care, help with rehab) and say you work with the team physician.',
          ],
          solution: 'Actually, I am an athletic trainer, which is a health care profession. I help prevent injuries, give emergency care when someone goes down, and guide rehab after an injury. I work under the team physician, along with the coaches, and the athlete’s health always comes before a game.',
          review: 'Plain words a parent can use. The role named correctly, a few real duties, the team physician, and no jargon.',
          after: 'Short, clear and kind. You will say some version of that sentence for your entire career.',
        },
      },
      {
        note: {
          prompt: 'In your own words, what is the difference between an athletic trainer and a personal trainer?',
          example: 'An athletic trainer is a health care professional who prevents, assesses and treats injuries and gives emergency care.',
        },
      },
      { pause: PAUSE },
      { say: 'So for today: the athletic trainer sits in the middle of a team, answers to medical judgment, and plans for the emergency before it comes.' },
    ],
    recap: [
      'An athletic trainer is a health care professional: prevention, examination, emergency care, rehab and administration.',
      'The athletic trainer works with and under a physician. Medical decisions are not the coach’s.',
      'Every venue needs a written, rehearsed emergency action plan with roles, equipment and ambulance access.',
      'Send for the AED early for any collapsed, unresponsive athlete.',
    ],
    words: [
      { term: 'athletic trainer', means: 'a licensed or regulated health care professional who prevents, assesses and treats injuries in athletes' },
      { term: 'ATC', means: 'the credential an athletic trainer earns by passing the national exam of the BOC' },
      { term: 'team of care', means: 'the physician, athletic trainer, therapists, coaches and athlete working together' },
      { term: 'emergency action plan', means: 'a written plan for a venue: roles, equipment, calls and ambulance access (EAP)' },
      { term: 'AED', means: 'automated external defibrillator, a device that shocks a heart in cardiac arrest' },
    ],
    homework: {
      deed: 'Find the emergency plan at a place where you train',
      how: 'Go to your gym, field or campus rec center. Ask who is in charge of emergencies. Find the AED and the nearest phone, and write down who meets an ambulance and where. If there is no plan, ask why. It is a fair question.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'at201-2',
    title: 'Preventing injury: screening and taping',
    minutes: 13,
    goals: [
      'Name risk factors that raise an athlete’s chance of injury',
      'Tape an ankle in the right order and check circulation after',
      'Calculate an injury rate per 1,000 athlete-exposures',
    ],
    steps: [
      {
        say: "The best injury is the one that never happens. Today: how we find who is at risk, how we lower the risk, and how we tape an ankle.",
        board: {
          title: 'AT 201 · Lesson 2: Preventing injury',
          lines: [
            'Risk factors: who gets hurt, and why',
            'Screening before the season',
            'Programs that lower risk',
            'Taping and bracing, then counting injuries',
          ],
        },
      },
      {
        say: 'Risk factors come in two kinds. Some belong to the athlete. Some belong to the world around the athlete.',
        board: {
          title: 'Risk factors',
          lines: [
            'Intrinsic (the athlete): past injury, weakness, poor balance',
            'Intrinsic: age, fatigue, flexibility, how they move',
            'Extrinsic (the world): surface, shoes, equipment, weather',
            'Extrinsic: workload, rules of the sport, coaching',
            'Best single predictor of an injury: a past injury there',
          ],
        },
      },
      { say: 'That last line matters. An ankle that has been sprained is more likely to be sprained again. We watch those athletes more closely.' },
      { say: 'A pre-participation exam is a health screen before the season. A physician looks at the heart, joints and history, often with the trainer.' },
      { say: 'Movement screens go a step further. Watch an athlete squat, balance and hop, and look for a side that cannot do what the other can.' },
      { say: 'Be honest about screens: they flag athletes to look at more closely. On their own, they do not predict injury well. Use them as a starting point.' },
      {
        check: {
          ask: 'Rain makes the field slick, and a player rolls an ankle. Is the wet field an intrinsic or an extrinsic risk factor?',
          replies: ['Intrinsic, because the ankle is hers', 'Extrinsic, because it is in the environment', 'Neither, because it is bad luck'],
          right: 1,
          why: 'Extrinsic factors are outside the athlete: surface, weather, gear, workload. Intrinsic ones live in the athlete. Both can be managed, which is why they are worth naming.',
        },
      },
      {
        say: 'Training itself can prevent injury. The FIFA 11+ warm-up lowers injuries in soccer, and the Nordic hamstring curl lowers hamstring strains.',
      },
      {
        say: 'Now numbers. To compare teams fairly we count exposures: one athlete taking part in one practice or game is one athlete-exposure.',
        board: {
          title: 'Injury rate',
          lines: [
            'AE = one athlete in one practice or game',
            'rate = injuries ÷ AE × 1,000',
            'Example: 12 injuries in 4,000 AE',
            '12 ÷ 4,000 × 1,000 = 3.0 per 1,000 AE',
          ],
        },
      },
      {
        solve: {
          title: 'The team’s injury rate',
          prompt: 'In one season a team logged 15 injuries over 6,000 athlete-exposures. What is the injury rate per 1,000 athlete-exposures?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'per 1,000 AE',
          hints: [
            'Divide the injuries by the exposures: 15 ÷ 6,000.',
            '15 ÷ 6,000 = 0.0025. Multiply by 1,000 to put it per 1,000 exposures.',
          ],
          solution: '15 ÷ 6,000 = 0.0025. 0.0025 × 1,000 = 2.5 injuries per 1,000 athlete-exposures.',
          after: 'A rate lets you compare a team of 20 with a team of 80, or this year with last year.',
        },
      },
      {
        say: 'Taping and bracing support a joint that has been hurt or is at risk. The ankle is the classic one.',
        board: {
          title: 'Ankle tape, in order',
          lines: [
            '1. Foot at 90°, a little turned out. Heel and lace pads.',
            '2. Anchors on the lower leg and the foot',
            '3. Stirrups from inside to outside, with horseshoes',
            '4. Figure-eights and heel locks, then close up',
            '5. Check: color, warmth, numbness, tingling',
          ],
        },
      },
      { say: 'Tape does not hold a ligament in place. It reminds the foot not to roll, and it loses much of its support after the first hour of play.' },
      {
        lab: {
          title: 'Tape an ankle',
          at: 2,
          intro: 'Come to the taping bench. Marcus has a roll of white tape ready. We will tape Bea’s ankle together, in the right order.',
          steps: [
            {
              do: 'Position the foot',
              ask: 'Where do you hold the foot before taping?',
              replies: ['Pointed down as far as it goes', 'At a right angle, as in standing, a little turned out', 'Turned in toward the other foot'],
              right: 1,
              why: 'Tape the foot where you want it to stay. A right angle with a slight turn out sets the ankle against the movement of a sprain, which is rolling in.',
            },
            {
              do: 'Place the anchors',
              see: 'Two strips go around the lower leg above the ankle, one around the foot’s mid-arch. They are firm, not tight, and the skin does not pinch. They are the base for the rest.',
            },
            {
              do: 'Lay stirrups and horseshoes',
              see: 'Strips run from the inside anchor, down under the heel and up the outside, pulling the foot slightly outward. Horseshoes cross them from the heel around. Each strip overlaps half the one before.',
            },
            {
              do: 'Close up and check circulation',
              ask: 'The tape is done. What do you check before Bea stands up?',
              replies: ['Toe color, warmth, and any numbness or tingling', 'Only that the tape looks neat', 'Whether the tape matches her sock'],
              right: 0,
              why: 'Tape that is too tight can cut off blood flow. Pink toes, warm skin and no numbness or tingling mean it is safe. Ask the athlete, too, and loosen it if anything feels wrong.',
            },
            {
              do: 'Watch her walk and cut',
              see: 'Bea walks, jogs a few steps and pivots. The tape feels like a firm hand on the ankle, and she can still bend the foot up and down.',
            },
          ],
          record: 'In your own words: what are you checking for after the tape is on, and why?',
          after: 'Well taped is firm, not tight. Marcus would tell you it takes a few dozen ankles before your hands stop thinking.',
        },
      },
      {
        say: 'Braces are the other choice. The athlete can put one on, and it keeps its support all practice. Fit matters as much as the type.',
        board: {
          title: 'Common braces and their fit',
          lines: [
            'Lace-up ankle brace: snug, mild to moderate support',
            'Semi-rigid (stirrup) brace: side shells that limit rolling',
            'Knee sleeve: light. Hinged knee brace: more support',
            'Fit: the maker’s size chart, over a sock, inside the shoe',
            'Check toe color and feeling. Re-check after the warm-up.',
          ],
        },
      },
      {
        check: {
          ask: 'A volleyball player has sprained the same ankle twice this year and has back-to-back matches. Which support makes the most sense?',
          replies: [
            'No support, since it will heal on its own',
            'A brace she can put on herself and keep firm for the whole match',
            'Tape applied once on Monday for the week',
          ],
          right: 1,
          why: 'A past sprain is the strongest risk factor, so support is wise. A brace holds its support through a long day, while tape loosens within an hour and cannot last a week.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we screen athletes before the season, and what can a screen not do?',
          look: ['risk', 'flag', 'predict', 'past injury'],
          model: 'A screen finds athletes who deserve a closer look, such as someone with a past injury or a weak side. It cannot predict who will get hurt, so it works as a starting point and not a verdict.',
        },
      },
      { pause: PAUSE },
      { say: 'So: find the risk, lower it with training, count your results, and support the joints that need it. Prevention is most of the job.' },
    ],
    recap: [
      'Risk factors are intrinsic (in the athlete) or extrinsic (in the setting). A past injury is the strongest one.',
      'Screens flag athletes for a closer look. They do not predict injury well on their own.',
      'Injury rate = injuries ÷ athlete-exposures × 1,000.',
      'Tape the ankle at a right angle, in order, firm but not tight, and check toe color, warmth and feeling.',
    ],
    words: [
      { term: 'intrinsic risk factor', means: 'a risk that belongs to the athlete, such as a past injury or weakness' },
      { term: 'extrinsic risk factor', means: 'a risk from outside the athlete, such as the surface, gear or workload' },
      { term: 'athlete-exposure', means: 'one athlete taking part in one practice or game, the unit for counting injury rates' },
      { term: 'anchor', means: 'the first strips of tape, around the leg and foot, that the rest is fastened to' },
      { term: 'stirrup', means: 'a strip of tape that runs under the heel from one side of the ankle to the other' },
    ],
    homework: {
      deed: 'Run a one-minute movement screen on a friend',
      how: 'Ask a friend to do ten bodyweight squats, then stand on each leg for 30 seconds with eyes open, then hop five times on each leg. Write down any difference between left and right. You are not diagnosing; you are practicing what to look at.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'at201-3',
    title: 'Emergency care: CPR, AED, bleeding, spine',
    minutes: 14,
    goals: [
      'Run the steps of CPR and an AED on an unresponsive athlete',
      'Control severe bleeding with pressure and a tourniquet',
      'Protect a possible spine injury until EMS arrives',
    ],
    steps: [
      {
        say: 'This is the lesson you hope never to use. I will go slowly, because what you practice here is what your hands do on the day.',
        board: {
          title: 'AT 201 · Lesson 3: Emergency care',
          lines: [
            'Cardiac arrest: CPR and the AED',
            'Severe bleeding: pressure, then a tourniquet',
            'The spine: protect it, do not move it',
            'Keep calm: sequence beats speed',
          ],
        },
      },
      { say: 'Sudden cardiac arrest is when the heart stops pumping blood. It is rare in athletes, and it is survivable only by speed.' },
      {
        say: 'Recognize it simply. The athlete is unresponsive and is not breathing normally. Gasping does not count as normal breathing.',
        board: {
          title: 'Adult cardiac arrest: the steps',
          lines: [
            '1. Tap and shout. No response? Call for help and the AED.',
            '2. Check for breathing and a pulse, for no more than 10 s',
            '3. CPR: push hard and fast, center of the chest',
            '4. AED on as soon as it arrives. Follow its voice.',
            '5. Do not stop until EMS takes over or he wakes up',
          ],
        },
      },
      {
        say: 'Good compressions: heel of the hand on the lower half of the breastbone, other hand on top, elbows locked, shoulders over your hands.',
        board: {
          title: 'Good compressions',
          lines: [
            'Rate: 100 to 120 a minute',
            'Depth: at least 2 inches (5 cm), no more than 2.4 (6 cm)',
            'Let the chest come all the way back up',
            'Few pauses. 30 compressions, then 2 breaths if you can give them',
            'Switch rescuers about every 2 minutes',
          ],
        },
      },
      { say: 'It will feel too hard. It is meant to. A broken rib can be fixed. A stopped heart cannot wait.' },
      {
        check: {
          ask: 'You are doing compressions and your arms tire after a minute and a half. What is best?',
          replies: [
            'Stop until you feel stronger',
            'Slow down so you can last',
            'Keep going and switch with another rescuer at the two-minute mark or sooner',
            'Switch to chest taps',
          ],
          right: 2,
          why: 'Tired rescuers push less deeply and more slowly. Swap quickly, with almost no pause, so the quality stays up.',
        },
      },
      {
        say: 'The AED does the thinking. Pads go on a bare, dry chest: one below the right collarbone, one on the left side below the armpit.',
      },
      { say: 'The AED reads the rhythm. If it advises a shock, everyone stands clear, you press the button, and go right back to compressions.' },
      {
        lab: {
          title: 'CPR and the AED on the manikin',
          at: 0,
          intro: 'Come to the demonstration table. The manikin on the table is an athlete who has just collapsed on the sideline.',
          steps: [
            {
              do: 'Check response and breathing',
              see: 'You tap the shoulders and shout. No answer. His chest is not moving, or only gasps now and then. You check the pulse for up to ten seconds and feel none.',
            },
            {
              do: 'Start compressions',
              ask: 'Which pace and depth do you use?',
              replies: ['60 a minute, about an inch deep', '100 to 120 a minute, at least 2 inches deep', '200 a minute, as fast as you can'],
              right: 1,
              why: 'Too slow or too shallow does not move enough blood. Too fast also hurts, because the heart cannot refill. 100 to 120 a minute and at least 2 inches is the standard.',
            },
            {
              do: 'Switch on the AED and attach the pads',
              ask: 'The chest is covered in sweat. What do you do before the pads go on?',
              replies: ['Nothing, press the pads on', 'Wipe the chest dry, and remove any chain or wet clothing', 'Wait for the sweat to dry by itself'],
              right: 1,
              why: 'Pads stick and conduct only on dry skin. Wipe it quickly. That takes seconds. Keep the pads away from a medication patch or jewelry in the way.',
            },
            {
              do: 'Stand clear and shock',
              see: 'The AED says: Analyzing. Do not touch the patient. Shock advised. You look all around, say "clear," and press the flashing button. A trainer AED gives no real shock, but the call-out is the habit.',
            },
            {
              do: 'Resume compressions at once',
              ask: 'The shock has been given. What is next?',
              replies: ['Check for a pulse for a full minute', 'Start compressions right away and keep going for 2 minutes', 'Wait for the AED to say go'],
              right: 1,
              why: 'The heart often needs the blood flow from compressions to restart well after a shock. Start at once, and let the AED check again after two minutes.',
            },
          ],
          record: 'In your own words: what are the first four things you do when an athlete drops and does not respond?',
          after: 'Each minute without CPR and a shock cuts survival by roughly 7 to 10 percent. Aim for a shock within three to five minutes.',
        },
      },
      {
        solve: {
          title: 'Compressions in a cycle',
          prompt: 'You compress at a steady 110 a minute, with almost no pauses, for one two-minute cycle before the AED checks again. About how many compressions is that?',
          answer: 220,
          tolerance: 5,
          hints: [
            'Two minutes at 110 compressions a minute.',
            '110 × 2 = ?',
          ],
          solution: '110 compressions a minute × 2 minutes = 220 compressions in the cycle. Rescuers swap about every cycle.',
          after: 'Two hundred and twenty. Now you know why you swap.',
        },
      },
      {
        say: 'Severe bleeding can be fatal in minutes. Put on gloves if you have them and push straight down on the wound with gauze.',
        board: {
          title: 'Controlling severe bleeding',
          lines: [
            '1. Gloves. Direct pressure with gauze, firm and straight down.',
            '2. Keep pressure on. Do not keep lifting to look.',
            '3. Arm or leg, and it will not stop: tourniquet',
            '4. Put it 2–3 inches above the wound, not on a joint',
            '5. Tighten until the bleeding stops. Write down the time.',
          ],
        },
      },
      { say: 'A tourniquet hurts and that is normal. It is safe for the short time until EMS arrives. A life matters more than a limb.' },
      { say: 'Do not take a tourniquet off once it is on. Leave that to the hospital. Tell EMS the time you put it on.' },
      {
        say: 'The spine. If a neck or back injury is possible, assume it. Do not move the athlete unless the airway is blocked or you must do CPR.',
        board: {
          title: 'Possible spine injury',
          lines: [
            'Suspect it: neck pain, numbness, weakness, or unconscious',
            'Hold the head and neck still, in the position found',
            'Football helmet and pads stay on; cut the facemask for airway',
            'Move only with a team: log roll with a leader at the head',
            'Keep calling the athlete; watch breathing; wait for EMS',
          ],
        },
      },
      {
        check: {
          ask: 'A gymnast lands on her neck off the vault. She is awake, her neck hurts and her hands tingle. A teammate offers to help her sit up. What do you do?',
          replies: [
            'Help her sit up slowly, to see if the pain eases',
            'Hold her head and neck in line, tell her to stay still, and wait for EMS',
            'Help her stand and walk to the bench',
          ],
          right: 1,
          why: 'Moving or bending an injured neck can turn a survivable injury into a permanent one. Hold the head and neck in line. Only a blocked airway or CPR justifies moving her.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we start CPR at once and send for the AED, instead of first working out exactly why the athlete collapsed?',
          look: ['minute', 'survival', 'heart', 'AED'],
          model: 'In cardiac arrest, survival falls with every minute without blood flow and a shock. We do not have time to diagnose, so we treat the worst case: CPR to keep blood moving and the AED to restart the heart.',
        },
      },
      { pause: PAUSE },
      { say: 'So: check, call, compress, shock. Pressure for bleeding. Stillness for the spine. Practice it until it needs no thought.' },
    ],
    recap: [
      'Unresponsive and not breathing normally means cardiac arrest: call, compress hard and fast, and use the AED at once.',
      'Compress 100 to 120 a minute, at least 2 inches deep, with few pauses, and switch rescuers about every 2 minutes.',
      'For severe bleeding: direct pressure, then a tourniquet 2–3 inches above a limb wound, and note the time.',
      'With a possible spine injury, hold the head and neck still and move the athlete only with a team.',
    ],
    words: [
      { term: 'sudden cardiac arrest', means: 'the heart stops pumping effectively; the person collapses and does not breathe normally' },
      { term: 'CPR', means: 'cardiopulmonary resuscitation: chest compressions, with breaths where trained' },
      { term: 'defibrillation', means: 'a shock that can restart a heart in a deadly rhythm' },
      { term: 'tourniquet', means: 'a band tightened above a limb wound to stop life-threatening bleeding' },
      { term: 'log roll', means: 'turning an injured person as one unit, with a leader holding the head' },
    ],
    homework: {
      deed: 'Take a CPR and AED class or run the free online refresher',
      how: 'Sign up for a CPR/AED course from the American Heart Association or the American Red Cross, with a hands-on skills session. Until you can, practice compressions on a firm cushion to a 110 beats-per-minute song for two minutes, and name each step aloud.',
      link: 'https://cpr.heart.org/en/cpr-courses-and-kits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'at201-4',
    title: 'Heat, cold and conditions on the field',
    minutes: 13,
    goals: [
      'Tell heat cramps, heat exhaustion and heat stroke apart, and treat each',
      'Estimate fluid lost in a workout and plan to replace it',
      'Respond to cold illness and lightning',
    ],
    steps: [
      {
        say: 'The weather is your teammate or your opponent. Heat is the one that kills young athletes, and it is entirely preventable.',
        board: {
          title: 'AT 201 · Lesson 4: Heat, cold, weather',
          lines: [
            'Heat illness: from cramps to heat stroke',
            'Fluids and getting used to the heat',
            'Cold: hypothermia and frostbite',
            'Lightning: the 30-second rule',
          ],
        },
      },
      {
        say: 'Heat illness is a ladder. The higher the rung, the more dangerous it is, and the faster it climbs on a hard day.',
        board: {
          title: 'The heat illness ladder',
          lines: [
            'Heat cramps: painful muscle cramps, still thinking clearly',
            'Heat exhaustion: weak, dizzy, nausea, heavy sweat, clear mind',
            'Heat stroke: core above 104 °F (40 °C), confused or collapsed',
            'Heat stroke may be sweaty or dry. Judge by the brain.',
            'Heat stroke is an emergency: cool first, transport second',
          ],
        },
      },
      { say: 'The line between exhaustion and stroke is the brain. A hot athlete who is confused or collapses has heat stroke until proven otherwise.' },
      { say: 'Cramps: rest, stretch, fluids with salt. Exhaustion: stop play, cool in shade with ice towels, sip fluids. Not better fast? Treat as stroke.' },
      { say: 'The key measure is core temperature, taken rectally. A forehead strip, an ear or an oral reading can be wrong by several degrees in heat and exercise.' },
      {
        check: {
          ask: 'A hot, wobbly lineman answers questions slowly and says the wrong day. His forehead reads 99 °F. What should you believe?',
          replies: [
            'The forehead number, since it is normal',
            'The athlete’s mental state and a rectal temperature',
            'That he is just tired and needs a seat',
          ],
          right: 1,
          why: 'Skin and ear readings are unreliable in the heat. A confused hot athlete may have heat stroke, and only a rectal temperature will tell you. Cool him while you check.',
        },
      },
      {
        lab: {
          title: 'Cool the collapsed lineman',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a lineman who collapsed at the end of a hot August practice. You are first on the scene.',
          steps: [
            {
              do: 'Look at what you see',
              see: 'Bea is on her side, confused, slurring words, skin hot and soaked in sweat. She does not know the day. Teammates say she was fine ten minutes ago.',
            },
            {
              do: 'Choose the measurement',
              ask: 'Which reading do you trust most for her core temperature?',
              replies: ['Rectal temperature', 'Oral thermometer', 'Ear or forehead scan'],
              right: 0,
              why: 'Rectal temperature is the one that stays accurate in heat and exercise. Other methods can read low while the core is dangerously hot. Use a lubricated probe and keep it respectful and private.',
            },
            {
              do: 'Take it',
              see: 'The rectal temperature reads 106.2 °F. That is well past 104 °F. With confusion, this is exertional heat stroke, and it is an emergency.',
            },
            {
              do: 'Decide: cool or transport?',
              ask: 'You have a cold-water tub next to you. EMS has been called. What do you do first?',
              replies: ['Wait for EMS and keep her still', 'Cool her in the cold-water tub now, then transport', 'Give her a hot drink to calm her'],
              right: 1,
              why: 'Brain damage depends on how long the body stays hot. Cold-water immersion cools faster than anything else, so cool first, transport second. EMS has been called, and you do not wait.',
            },
            {
              do: 'Cool and keep checking',
              ask: 'When do you take her out of the tub?',
              replies: ['After exactly 5 minutes', 'When rectal temperature is down to about 102 °F (38.9 °C)', 'When she asks to leave'],
              right: 1,
              why: 'Keep taking the temperature as you cool, and stop at about 102 °F (38.9 °C) so you do not overcool. A confused patient cannot tell you when.',
            },
          ],
          record: 'In your own words: why do we cool first and transport second with heat stroke?',
          after: 'Cooled within about thirty minutes of the collapse, athletes with heat stroke almost always survive. Speed is the treatment.',
        },
      },
      {
        say: 'Prevention beats treatment. First: acclimatization. Bodies need ten to fourteen days of gradual work in the heat to sweat earlier and lose less salt.',
        board: {
          title: 'Preventing heat illness',
          lines: [
            'Ease in over 10–14 days: less gear, shorter, more breaks',
            'Check weather, using the WBGT where you have it',
            'Water breaks and shade; ice towels and a cold tub on site',
            'Weigh before and after; 1 lb lost ≈ 16 oz of fluid',
            'Urine pale like lemonade is a good sign',
          ],
        },
      },
      {
        solve: {
          title: 'How much did he sweat?',
          prompt: 'A player weighs 185.0 lb before practice and 181.5 lb after. He drank 24 oz during it and did not urinate. About how many ounces of sweat did he lose? Use 1 lb = 16 oz.',
          answer: 80,
          tolerance: 1,
          unit: 'oz',
          hints: [
            'He lost 3.5 lb on the scale. Turn that into ounces of fluid.',
            '3.5 × 16 = 56 oz lost on the scale. But he also drank 24 oz, so he sweated that much more.',
          ],
          solution: 'Weight lost: 185.0 − 181.5 = 3.5 lb. 3.5 × 16 = 56 oz. He also took in 24 oz, which the scale hid, so he lost 56 + 24 = 80 oz of sweat.',
          after: 'Eighty ounces is five pints. And he lost 1.9% of his body weight, close to the level where performance starts to drop.',
        },
      },
      { say: 'To replace what the scale shows, drink 16 to 24 oz for every pound lost, here 56 to 84 oz, over the next few hours, with food and some salt.' },
      {
        say: 'Cold is a different danger. Hypothermia is when the core temperature drops. Early signs are shivering, clumsy hands, and slurred speech.',
        board: {
          title: 'Cold illness',
          lines: [
            'Mild hypothermia: shivering, clumsy, cold skin',
            'Worse: shivering stops, confusion, sleepy. Call 911.',
            'Handle gently; remove wet clothes; insulate; warm the trunk',
            'Frostnip: white, numb skin that recovers',
            'Frostbite: hard, waxy, numb skin. Do not rub it.',
          ],
        },
      },
      { say: 'Wet, wind and fatigue make cold worse. A soaked runner at 45 °F loses heat fast, so look for it in fall and spring, too.' },
      { say: 'For frostbite: get out of the cold, remove tight rings, and warm the area in warm, not hot, water, only if it will not freeze again.' },
      { say: 'Lightning kills people in the U.S. every year, and athletes outdoors are exposed. Every venue needs a clear rule and a person who calls it.' },
      {
        say: 'Lightning. Count the seconds from the flash to the thunder. Every five seconds is about a mile. Thirty seconds or less means everybody goes indoors.',
        board: {
          title: 'The 30-30 rule',
          lines: [
            'Flash to bang 30 s or less: lightning is near. Go inside.',
            'Seek a building or a hard-topped car, not a tree or a dugout',
            'Wait 30 minutes after the last thunder to resume',
            'Seconds ÷ 5 ≈ miles away',
          ],
        },
      },
      {
        solve: {
          title: 'How far is that storm?',
          prompt: 'You see a flash and count 20 seconds before the thunder. About how many miles away is the strike? Count 5 seconds as a mile.',
          answer: 4,
          hints: [
            'Five seconds of delay is roughly one mile.',
            '20 ÷ 5 = ?',
          ],
          solution: '20 seconds ÷ 5 seconds per mile = 4 miles. That is under the 30-second line, so everyone moves indoors now and waits 30 minutes after the last thunder.',
          after: 'Four miles sounds far. Lightning can strike miles from the storm, so the rule is generous on purpose.',
        },
      },
      {
        check: {
          ask: 'A cross-country runner is cold, shivering hard and clumsy but still talking sense. What is the best first step?',
          replies: [
            'Rub her arms hard with snow',
            'Get her out of the cold, into dry layers, and warm her up',
            'Have her run it off',
          ],
          right: 1,
          why: 'Mild hypothermia gets better when you stop the loss of heat: shelter, dry clothes, insulation, warm drinks if she is alert. Rubbing harms cold skin, and exercise in wet clothes loses more heat.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask yourself before a hot-weather practice starts.',
          example: 'How hot is it? Is the team acclimatized? Is there cold water and shade ready?',
        },
      },
      { pause: PAUSE },
      { say: 'So: heat stroke is a brain problem, cool before you carry, and let the weather make some of your decisions for you.' },
    ],
    recap: [
      'Heat stroke is confusion plus a core temperature above 104 °F. Take a rectal temperature, cool first and transport second.',
      'Acclimatize for 10 to 14 days. Weigh before and after practice: 1 lb lost is about 16 oz of fluid.',
      'Hypothermia: shelter, remove wet clothes, insulate. Do not rub frostbitten skin.',
      'Lightning: 30 seconds or less from flash to bang means go indoors, and wait 30 minutes after the last thunder.',
    ],
    words: [
      { term: 'heat exhaustion', means: 'weakness, dizziness and heavy sweating from heat, with a clear mind' },
      { term: 'exertional heat stroke', means: 'a core temperature above about 104 °F with confusion or collapse during activity' },
      { term: 'acclimatization', means: 'the body’s adjustment to heat over 10 to 14 days of gradual work' },
      { term: 'hypothermia', means: 'a core body temperature that has dropped too low' },
      { term: 'frostbite', means: 'tissue damage from freezing, with hard, waxy, numb skin' },
      { term: 'WBGT', means: 'wet-bulb globe temperature, a heat measure that counts humidity, sun and wind' },
    ],
    homework: {
      deed: 'Weigh yourself before and after a workout and work out the loss',
      how: 'Weigh before and after your next workout, in light clothes, and write down anything you drank. Pounds lost × 16 + ounces drank = ounces of sweat. Find your percent loss: pounds lost ÷ starting weight × 100.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A coach says a player is "fine to go back in" 15 minutes after a hard fall, but the athletic trainer sees a problem. Who has the final medical say?',
    replies: [
      'The athletic trainer and team physician',
      'The coach, since he runs the team',
      'The athlete’s teammates',
      'The athletic director',
    ],
    right: 0,
    why: 'Medical decisions rest with the health care team. A coach is heard but does not decide a health matter.',
  },
  {
    ask: 'Which item is a part of an emergency action plan?',
    replies: [
      'The season’s win-loss goals',
      'Which team’s uniforms are cleaned first',
      'The venue’s exact address and who meets the ambulance',
      'A list of each athlete’s favorite food',
    ],
    right: 2,
    why: 'An EAP holds roles, equipment locations, communication and access, so time is not lost finding the venue.',
  },
  {
    ask: 'At a track meet you see a flash, and the thunder follows 20 seconds later. What do you do?',
    replies: [
      'Finish the race, since the storm is miles away',
      'Wait until the storm is directly overhead',
      'Send everyone to shelter under the nearest tree',
      'Move everyone into a building or hard-topped cars, and wait 30 minutes after the last thunder',
    ],
    right: 3,
    why: 'Thirty seconds or less from flash to bang means lightning is near. Go indoors, avoid trees, and wait 30 minutes after the last thunder before resuming.',
  },
  {
    ask: 'A team logs 9 injuries over 6,000 athlete-exposures. What is the rate per 1,000 athlete-exposures?',
    replies: ['1.5', '0.15', '15', '9'],
    right: 0,
    why: '9 ÷ 6,000 = 0.0015, and × 1,000 gives 1.5. The rate puts different-sized teams on one scale.',
  },
  {
    ask: 'After taping an ankle, an athlete’s toes are pale and tingling. What is the right step?',
    replies: [
      'Leave it, it will loosen on its own',
      'Remove or loosen the tape and re-check circulation',
      'Add another layer of tape over the top',
      'Ask the athlete to walk it off',
    ],
    right: 1,
    why: 'Pale, tingling toes mean the tape may be cutting off blood flow. Loosen it right away and check again.',
  },
  {
    ask: 'A player drops on the field and does not respond or breathe normally. In what order do you act?',
    replies: [
      'Wait for EMS and keep him comfortable',
      'Call for help and an AED, start CPR, and use the AED as soon as it arrives',
      'Sit him up and give water',
      'Find out why he fell before you do anything',
    ],
    right: 1,
    why: 'Cardiac arrest is survivable only through fast CPR and defibrillation. Diagnosis can wait.',
  },
  {
    ask: 'What are the correct compressions for an adult in cardiac arrest?',
    replies: [
      '60 a minute, about 1 inch deep',
      '80 a minute, about 3 inches deep',
      '100 to 120 a minute, at least 2 inches deep',
      '200 a minute, as shallow as comfortable',
    ],
    right: 2,
    why: 'The standard is 100 to 120 a minute and at least 2 inches (5 cm), with the chest allowed to recoil fully.',
  },
  {
    ask: 'A cyclist’s leg wound is spurting blood and firm pressure does not stop it. You apply a tourniquet. Where does it go?',
    replies: [
      'Directly on the wound',
      'On the joint nearest the wound',
      'A few inches below the wound',
      'About 2 to 3 inches above the wound, not on a joint, tightened until bleeding stops',
    ],
    right: 3,
    why: 'Place it between the wound and the heart, 2 to 3 inches above the wound and not on a joint, then tighten until the bleeding stops. Write down the time.',
  },
  {
    ask: 'A football player lies still, with neck pain and tingling in both hands after a tackle. What do you do?',
    replies: [
      'Hold his head and neck still and wait for EMS, without moving him',
      'Remove his helmet and sit him up',
      'Pull him to the sideline by the arms',
      'Ask him to stand and test his balance',
    ],
    right: 0,
    why: 'Neck pain and tingling in both hands suggest a spine injury. Keep the head and neck still, and move him only with a team, if at all.',
  },
  {
    ask: 'During August practice a lineman is confused and collapses. His rectal temperature is 106 °F. What is the correct response?',
    replies: [
      'Rest him in the shade and watch for an hour',
      'Give him salt tablets',
      'Wait for EMS before starting any cooling',
      'Cool him in cold water at once and call EMS: cool first, transport second',
    ],
    right: 3,
    why: 'Exertional heat stroke is fatal unless the body is cooled quickly. Cold-water immersion is the fastest way, and it starts while EMS is on the way.',
  },
];
