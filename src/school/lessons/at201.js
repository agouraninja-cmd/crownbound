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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'at201-5',
    title: 'Practice: counting exposures and comparing rates',
    minutes: 11,
    goals: [
      'Count athlete-exposures correctly when some athletes sit out',
      'Compare practice and game injury rates and say what the gap means',
      'Pick the one pattern in a season’s numbers worth acting on first',
    ],
    steps: [
      {
        say: 'Back at the treatment tables. You learned the injury rate in Lesson 2. Today you use it on messy, realistic numbers, as a trainer does in May.',
        board: {
          title: 'AT 201 · Lesson 5: Practice with rates',
          lines: [
            'Count the exposures honestly',
            'Compare practices with games',
            'Find the pattern worth acting on',
            'Check your own arithmetic',
          ],
        },
      },
      { say: 'Most beginners get the top of the fraction right and the bottom wrong. Injuries are easy to count. Exposures are where the mistakes hide.' },
      { say: 'Remember the rule: one exposure is one athlete taking part in one practice or game. If she was home with the flu, she did not have an exposure.' },
      {
        say: 'Here is a worked case. Twenty athletes, twelve practices. Three athletes each missed four practices. How many exposures?',
        board: {
          title: 'Counting exposures, worked',
          lines: [
            'Full count: 20 athletes × 12 practices = 240',
            'Missed: 3 athletes × 4 practices = 12',
            'Exposures: 240 − 12 = 228',
            'Not 240. Absent athletes were not exposed.',
          ],
        },
      },
      {
        solve: {
          title: 'Count the exposures',
          prompt: 'A team has 24 athletes and holds 10 practices. Two athletes each missed 3 practices with a cold. How many athlete-exposures did the team log?',
          answer: 234,
          unit: 'AE',
          hints: [
            'First find the full count: 24 athletes at 10 practices.',
            '24 × 10 = 240. The two athletes missed 3 practices each: how many exposures is that in all?',
          ],
          solution: '24 × 10 = 240. Missed: 2 × 3 = 6. 240 − 6 = 234 athlete-exposures.',
          after: 'Good. Small errors in the bottom number change every rate you report.',
        },
      },
      { say: 'Keep a sit-out list as you go. Counting back from memory in March is how a team ends up with numbers nobody trusts.' },
      {
        check: {
          ask: 'A coach says, "We had 12 injuries and 40 athletes, so the injury rate is 30 percent." What is wrong with comparing it to another team that way?',
          replies: [
            'Nothing, athletes are the right unit',
            'It ignores how much each athlete actually played or practiced',
            'The coach should have used the number of games only',
            'It counts too few athletes',
          ],
          right: 1,
          why: 'Injuries per athlete hides how long they were exposed. A team that practices twice as often will show more injuries per athlete. Rates per 1,000 exposures put teams on one scale.',
        },
      },
      { say: 'Now the comparison trainers care about most: practices against games. Games are faster and harder, so the gap is usually large.' },
      {
        say: 'Worked case: practices, 8 injuries in 6,400 exposures. Games, 9 injuries in 600 exposures. Work out each rate, then divide one by the other.',
        board: {
          title: 'Practice vs game, worked',
          lines: [
            'Practice: 8 ÷ 6,400 × 1,000 = 1.25',
            'Game: 9 ÷ 600 × 1,000 = 15.0',
            'Ratio: 15.0 ÷ 1.25 = 12',
            'A game hour carries about 12 times the risk',
          ],
        },
      },
      { say: 'The raw counts were nearly equal, 8 and 9. Look only at counts and you would call practices and games equally risky. They are not.' },
      {
        solve: {
          title: 'Practice versus game',
          prompt: 'In one season a soccer team had 5 injuries in 4,000 practice exposures and 12 injuries in 800 game exposures. How many times higher is the game rate than the practice rate?',
          answer: 12,
          unit: 'times',
          hints: [
            'Practice rate is 5 ÷ 4,000 × 1,000. Game rate is 12 ÷ 800 × 1,000.',
            'Practice 1.25, game 15. Now divide the game rate by the practice rate.',
          ],
          solution: 'Practice: 5 ÷ 4,000 × 1,000 = 1.25. Game: 12 ÷ 800 × 1,000 = 15. 15 ÷ 1.25 = 12 times.',
          after: 'Twelve times. That is why games get the best coverage, and why practices still need a plan.',
        },
      },
      {
        say: 'Last step: where do the injuries cluster? A table of injuries by body part tells you what to do on Monday.',
        board: {
          title: 'Finding the pattern',
          lines: [
            'Ankle 9 · Knee 4 · Hamstring 5 · Shoulder 2 · Other 4',
            'Total 24. Ankle is 9 of 24 = 37.5%',
            'Biggest slice first: ankles',
            'Then ask: tape, braces, warm-up, shoes, field?',
          ],
        },
      },
      {
        check: {
          ask: 'Your table shows ankles at 37.5 percent of injuries, and most came in games on a wet field. What is the best first move?',
          replies: [
            'Do nothing, ankles always happen',
            'Retest every athlete’s shoulders',
            'Work on ankle prevention and the wet field: shoes, tape or braces, warm-up, field care',
            'Cancel all games',
          ],
          right: 2,
          why: 'Act on the biggest pattern with the causes you can change. Taping, bracing, warm-up work and field conditions are all within a trainer’s reach. Cancelling games is not.',
        },
      },
      { say: 'One caution. A small team gives small numbers, and a rate from six injuries can swing wildly from year to year. Say "this season" and never "always."' },
      {
        check: {
          ask: 'You compute a rate of 2.4 per 1,000 AE, but the team had only 5 injuries. Which statement is fair?',
          replies: [
            'It proves our program is the safest in the state',
            'It is one season of small numbers, so report it plainly and watch next season',
            'It proves our warm-up does not work',
            'Throw it out, because five is not enough to count',
          ],
          right: 1,
          why: 'A rate from a few injuries is real but shaky. Report it, compare it with your own history, and do not draw big conclusions from a few cases.',
        },
      },
      { say: 'Write the count and its source beside every rate you report. A rate with no stated exposures behind it is just a rumor.' },
      {
        note: {
          prompt: 'Write one question that injury numbers alone cannot answer about your team or a team you know.',
          example: 'Numbers show how many ankles, but not whether the tape was applied right or the shoes fit.',
        },
      },
      { pause: PAUSE },
      { say: 'So: count honestly, compare like with like, act on the biggest pattern, and be humble about small numbers.' },
    ],
    recap: [
      'Exposures are athletes who actually took part. Subtract sit-outs before you divide.',
      'Compare practice rates with game rates. Raw counts can hide a large gap in risk.',
      'Look for the largest slice, then ask what you can change about it.',
      'Small numbers swing from year to year. State what you saw this season without big claims.',
    ],
    words: [
      { term: 'exposure', means: 'one athlete taking part in one practice or game' },
      { term: 'rate', means: 'a count divided by what it was counted over, here injuries per 1,000 exposures' },
      { term: 'pattern', means: 'a kind of injury, place or time that shows up more than the rest' },
      { term: 'surveillance', means: 'keeping a regular count of injuries so you can see trends' },
    ],
    homework: {
      deed: 'Build a small injury log and work out one rate',
      how: '1. Open a spreadsheet (Google Sheets or Excel) with columns: date, athlete number (not a name), activity, body part. 2. Use a team you belong to, or a made-up team of 15, and enter 10 injuries real or pretend. 3. Add a second tab with the exposure count: athletes × sessions, less sit-outs. 4. Work out the rate per 1,000 exposures with a formula and write one sentence on what the biggest body-part slice suggests. Keep the file: it is the start of a tool a trainer really uses.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'at201-6',
    title: 'Practice: taping faults and brace fit',
    minutes: 12,
    goals: [
      'Spot the common faults in a taping job and name the fix',
      'Run the circulation and comfort check, and know when to take tape off',
      'Say what must be right before an athlete borrows or buys a brace',
    ],
    steps: [
      {
        say: 'Marcus has been taping for a month, and today he lends us his bench. You know the order from Lesson 2. Today is about finding faults.',
        board: {
          title: 'AT 201 · Lesson 6: Taping faults',
          lines: [
            'The faults people really make',
            'Checking circulation and comfort',
            'When tape comes off at once',
            'Brace fit',
          ],
        },
      },
      { say: 'A beginner’s tape often looks neat from three feet away and fails up close. Neat is not the test. Does it support, and is it safe?' },
      {
        say: 'Here are the usual faults. Most come from rushing or from pulling too hard to feel strong.',
        board: {
          title: 'Common taping faults',
          lines: [
            'Wrinkles or folds: rub the skin raw, then bleed through',
            'Gaps: skin pinches between strips and blisters',
            'Too tight: toes go pale, cold or tingly',
            'Foot not at a right angle: tape fights the joint',
            'Tape over a wound, rash or heavy hair, with no prep',
          ],
        },
      },
      { say: 'Say the common cause out loud: most faults come from rushing or from pulling hard to feel strong. Slow hands tape better.' },
      { say: 'Wrinkles and gaps are cosmetic only if you ignore blisters. On a long practice they turn into the sore spot an athlete remembers you for.' },
      {
        lab: {
          title: 'Find the faults in Marcus’s tape',
          at: 2,
          intro: 'Come to the taping bench. Marcus taped Bea’s ankle in a hurry before class. Let us inspect it like a trainer, and check it too.',
          steps: [
            {
              do: 'Look at the tape closely',
              see: 'The heel anchor is wrinkled, and a thin gap shows skin on the outer ankle between two stirrups. The lower anchors are neat.',
            },
            {
              do: 'Choose the first fix',
              ask: 'What is the best next step with this tape?',
              replies: ['Add more tape over the top', 'Take it off and re-tape with smooth, overlapped strips', 'Leave it, since it is only cosmetic'],
              right: 1,
              why: 'Wrinkles and gaps cause blisters and weak support. More tape on top just adds bulk. Starting clean takes five minutes, and a blister can cost days.',
            },
            {
              do: 'Check the toes',
              see: 'You press a toenail until it turns white and let go. The pink returns in about two seconds. Her toes are warm, and she feels all of them.',
            },
            {
              do: 'Ask about 20 minutes later',
              ask: 'Bea says her toes feel cold and tingly after warm-up. What do you do?',
              replies: ['Tell her to ignore it for now', 'Cut the tape off right away and check the foot', 'Add an ice pack over the tape'],
              right: 1,
              why: 'Cold, tingly or numb toes mean the tape is cutting off blood or pressing a nerve. It comes off at once. Nothing about practice is worth a damaged foot.',
            },
            {
              do: 'Check the skin underneath',
              see: 'Under the tape the skin is pink and dry, with no rash. A small itchy patch would be a reason to stop and use hypoallergenic tape and underwrap next time.',
            },
          ],
          record: 'In your own words: which fault would you check for first on the next tape job, and how?',
          after: 'Good. Marcus is going to redo this one. The best trainers look at their own work the way you just did.',
        },
      },
      {
        say: 'The circulation check has three parts. Color and warmth of the toes. Feeling: tingling or numbness. And capillary refill, the quick press on a nail.',
        board: {
          title: 'The check after any tape',
          lines: [
            'Toes pink and warm, not pale, blue or cold',
            'No numbness, tingling or burning',
            'Nail press: color back in about 2 seconds',
            'Foot still moves up and down',
            'Re-check after 10 minutes of activity',
          ],
        },
      },
      { say: 'Some things stop the tape: an open wound, a rash, an allergic reaction to the adhesive. A fresh, swollen, sore joint needs a professional, not tape.' },
      { say: 'Ask the athlete, "Firm or tight?" and believe the answer. He feels what you cannot see, and he is the one who has to practice in it.' },
      {
        check: {
          ask: 'A basketball player arrives with a fresh swollen, painful ankle and says, "Just tape it so I can play." What do you do?',
          replies: [
            'Tape it very tightly for compression',
            'Tape it and give him a brace on top',
            'Not tape it as a quick fix, and get a trained assessment first',
            'Tell him to run it out first',
          ],
          right: 2,
          why: 'Tape is not treatment for a fresh injury. A swollen, painful joint needs an assessment, and a physician may need to see it. Taping it hides the sign that something may be broken.',
        },
      },
      { say: 'Braces. Two things matter most: the right size and the right type for the job. A brace that is too loose does nothing. One that is too tight pinches.' },
      {
        say: 'Lace-up braces go over a sock, inside the shoe. Sizes come from the maker’s chart, usually by shoe size or the ankle’s circumference.',
        board: {
          title: 'Brace fit',
          lines: [
            'Use the maker’s size chart, not a guess',
            'Worn over a sock; laced from the bottom up',
            'Snug, no pinching, foot color and feeling normal',
            'Check the shoe still fits with it on',
            'Not shared: each athlete gets a brace of his own',
          ],
        },
      },
      {
        check: {
          ask: 'A teammate offers her old brace to a friend who wears a different shoe size. What is the right call?',
          replies: [
            'Fine, a brace is a brace',
            'No. Braces are sized to the athlete, so size him from the maker’s chart',
            'Fine, if he loosens the laces all the way',
            'Fine for practice but not games',
          ],
          right: 1,
          why: 'A stretched brace sized for someone else gives less support and can rub. Size the athlete from the maker’s chart, and note that hygiene is another reason braces are not shared.',
        },
      },
      { say: 'Feedback is part of the craft. You will teach student trainers some day, and how you say it decides whether they listen.' },
      {
        code: {
          title: 'Feedback for a student trainer',
          kind: 'write',
          prompt: 'A student trainer taped an ankle with wrinkles and left the athlete’s toes tingling. Write two to four sentences of feedback that are kind, specific, and tell him what to do next time.',
          starter: 'Your tape was bad.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names a fault: wrinkles, gaps or too tight', uses: 'wrinkle|gap|too tight|tight', flags: 'i' },
            { name: 'Mentions checking toes, circulation or feeling', uses: 'toes|circulation|tingl|numb', flags: 'i' },
            { name: 'Says what to do next time', uses: 'next time|re-?tape|loosen|check', flags: 'i' },
          ],
          hints: [
            'Start with something he did well, then name one fault in plain words.',
            'Finish with the habit you want: check the toes after taping, and loosen or re-tape at once if they tingle.',
          ],
          solution: 'Your anchors were smooth and neat, which is a good base. The heel had wrinkles, and the tape was too tight, because the athlete’s toes tingled. Next time, lay each strip flat, check the toes right after taping, and loosen or re-tape at once if anything feels off.',
          review: 'Specific faults, one thing praised, a habit for next time, kind in tone. It must teach, not scold.',
          after: 'That is how a good senior trainer talks. Kind, specific and short.',
        },
      },
      {
        note: {
          prompt: 'In your own words, list the toe checks you would make after taping, in the order you would do them.',
          example: 'Look at the color, feel for warmth, ask about tingling, press a nail and count to two.',
        },
      },
      { pause: PAUSE },
      { say: 'So: neat is not the test. Smooth, supportive and safe is. Check every tape job, and remove it at once when the toes complain.' },
    ],
    recap: [
      'Common faults are wrinkles, gaps, tape that is too tight, a bad foot position and tape over skin problems.',
      'After any tape check toe color and warmth, feeling, and nail-press refill of about two seconds.',
      'Cold, tingling or numb toes mean the tape comes off at once.',
      'A brace needs the right size from the maker’s chart, belongs to one athlete, and does not replace an assessment.',
    ],
    words: [
      { term: 'capillary refill', means: 'how fast color returns to a pressed nail, about two seconds when blood flow is good' },
      { term: 'underwrap', means: 'a thin foam layer put under tape to protect the skin' },
      { term: 'hypoallergenic', means: 'made to cause fewer allergic reactions, as some tapes are' },
      { term: 'circulation', means: 'blood flow, which tight tape can cut off' },
    ],
    homework: {
      deed: 'Practice the tape check on your own healthy ankle',
      how: '1. Buy a roll of white athletic tape and, if you can, a roll of underwrap. 2. Practice anchors and stirrups first on a rolled towel or a water bottle until strips lie flat. 3. If you have a healthy ankle and no skin problems, tape your own, with underwrap, for no more than 15 minutes. 4. Do the full toe check at the start, and at 5 and 10 minutes. Cut it off at once if you feel tingling or numbness. 5. Never tape an injured ankle on yourself or anyone else: a hurt joint needs a professional. Photograph your tape and write down what you would fix.',
      link: 'https://www.nata.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'at201-7',
    title: 'Practice: running a cardiac arrest drill',
    minutes: 13,
    goals: [
      'Run the first minutes of a collapse with clear roles on a team',
      'Keep pauses short and measure how much of a cycle is compressions',
      'Use an AED in the right order, including when it says no shock',
    ],
    steps: [
      {
        say: 'You learned CPR and the AED in Lesson 3. Knowing the steps is not the same as running them under stress. Today we run a drill, then pick it apart.',
        board: {
          title: 'AT 201 · Lesson 7: The cardiac arrest drill',
          lines: [
            'Roles on a small team',
            'Fewer, shorter pauses',
            'The AED in order',
            'Common mistakes to catch',
          ],
        },
      },
      { say: 'In a real arrest, one trained person cannot do everything well. The best results come from a few people who each know one job.' },
      {
        say: 'On a field with four helpers, here is a typical split. Whoever arrives first starts compressions. Everyone else takes a job.',
        board: {
          title: 'Four jobs',
          lines: [
            'Compressor: hard, fast, in the center of the chest',
            'Caller: dials 911 and gives the address and gate',
            'AED runner: gets it, and then runs the pads',
            'Gate person: meets EMS and shows the way in',
            'Switch compressors about every 2 minutes',
          ],
        },
      },
      { say: 'Say the jobs aloud as you give them, with a name. "You in the red shirt, call 911" works. "Somebody call" does not.' },
      { say: 'Compressions are tiring, and quality drops fast. By two minutes most people are pushing too shallow, even when they feel strong.' },
      {
        lab: {
          title: 'Run the arrest drill',
          at: 0,
          intro: 'Come to the demonstration table. The manikin is a player who collapsed at practice. You are first there, and three helpers are coming.',
          steps: [
            {
              do: 'Check response and breathing',
              ask: 'He does not answer and is making slow gasping sounds every few seconds. What does that mean?',
              replies: ['He is breathing normally, so wait', 'Gasping is not normal breathing, so treat it as cardiac arrest', 'He is asleep'],
              right: 1,
              why: 'Slow, noisy gasps can happen in the first minutes of cardiac arrest and are not real breathing. If someone is unresponsive with no normal breathing, start CPR.',
            },
            {
              do: 'Send helpers and start compressions',
              see: 'You point and name each person: call 911, bring the AED, meet the ambulance at the gate. Then you start hard, fast compressions in the middle of the chest.',
            },
            {
              do: 'Apply the AED pads',
              ask: 'The chest is wet with sweat. What do you do before applying the pads?',
              replies: ['Nothing, pads stick to wet skin', 'Dry the chest quickly with a towel, then place the pads', 'Wait until it dries on its own'],
              right: 1,
              why: 'Pads stick poorly to wet skin, and the shock may not go where it should. A quick towel wipe takes seconds. Then follow the AED’s voice.',
            },
            {
              do: 'Let the AED analyze',
              see: 'The AED says, "Analyzing, do not touch the patient." Everyone’s hands come off. Two seconds later it says, "Shock advised, stand clear." You look around the whole patient, say, "Clear," and press the button.',
            },
            {
              do: 'Go straight back to compressions',
              ask: 'The shock is delivered. What happens next?',
              replies: ['Check for a pulse for 30 seconds', 'Start compressions again right away and follow the AED', 'Wait for the next analysis'],
              right: 1,
              why: 'After a shock the heart needs blood pumped through it, which only compressions do. Do not stop to check for a pulse. Resume at once and follow the voice prompts.',
            },
          ],
          record: 'In your own words: what are the three jobs, other than compressor, that save time at a collapse?',
          after: 'Smooth. The drill is only done when each person can say what they did and what they would do faster.',
        },
      },
      {
        say: 'Now numbers. Resuscitation teams measure how much of each minute the hands are actually pushing. Every pause takes blood flow with it.',
        board: {
          title: 'Chest compression fraction',
          lines: [
            'Compressions run ÷ total time',
            'Example: 120 s cycle, pauses add up to 24 s',
            '120 − 24 = 96 s of pushing',
            '96 ÷ 120 = 0.80, or 80%',
            'Keep each pause under 10 seconds',
          ],
        },
      },
      { say: 'Now the first number. How many compressions does a rescuer really deliver in one two-minute stretch before the team should swap?' },
      {
        solve: {
          title: 'How many compressions?',
          prompt: 'A rescuer compresses at a steady 110 a minute for two minutes without stopping. How many compressions is that?',
          answer: 220,
          hints: [
            'Rate times time: 110 a minute for 2 minutes.',
            '110 × 2 = ?',
          ],
          solution: '110 compressions a minute × 2 minutes = 220 compressions.',
          after: 'That is why a team swaps every two minutes: 220 deep compressions is hard work.',
        },
      },
      {
        solve: {
          title: 'Fraction of the cycle pushing',
          prompt: 'In a 2-minute cycle (120 seconds) the hands were off the chest for 9 seconds to switch rescuers and 9 seconds for an AED analysis. What percent of the cycle was spent compressing?',
          answer: 85,
          unit: '%',
          hints: [
            'Add up the pauses first: 9 + 9.',
            '120 − 18 = 102 seconds of pushing. Divide by 120 and multiply by 100.',
          ],
          solution: 'Pauses: 9 + 9 = 18 s. Compressing: 120 − 18 = 102 s. 102 ÷ 120 = 0.85, which is 85%.',
          after: 'Resuscitation groups aim for at least 60 percent, and higher is better. 85 is a strong cycle, and both pauses stayed under 10 seconds.',
        },
      },
      {
        say: 'A fast, smooth swap is a skill of its own. The next rescuer kneels ready on the other side, and the handoff happens on a count.',
        board: {
          title: 'A clean swap',
          lines: [
            'Next rescuer kneels ready, hands in position',
            'Say "switch on the next count"',
            'Old compressor slides out, new one starts',
            'Under 10 seconds with no talk',
          ],
        },
      },
      {
        check: {
          ask: 'During a switch, the new rescuer takes 25 seconds to get into position and the AED is on the grass beside them. What is the best fix?',
          replies: [
            'Switch less often, to avoid pauses',
            'Practice swaps so the new rescuer is kneeling ready before the first one stops',
            'Have the compressor do five minutes alone',
            'Skip the AED until the swap is done',
          ],
          right: 1,
          why: 'Swapping is right; slow swapping is the problem. The next rescuer gets ready beside the first and takes over inside a few seconds. Long solo runs get shallow.',
        },
      },
      { say: 'Mistakes I see every class: leaning on the chest between pushes, giving a street but not the gate, and stopping to look for a pulse.' },
      {
        check: {
          ask: 'The AED analyzes and says, "No shock advised." What do you do?',
          replies: [
            'Stop, the heart is fine now',
            'Wait ten minutes and check again',
            'Resume compressions right away and keep following the AED',
            'Remove the pads and start over',
          ],
          right: 2,
          why: 'No shock advised does not mean the heart is working. It means a shock would not help, so he still needs compressions until EMS or an obvious sign of life.',
        },
      },
      { say: 'The AED is patient and clear. It will tell you what to do, so listen to it over the noise, and let one person repeat its prompts out loud.' },
      { say: 'After every drill, and every real call, ask the team two questions: what went well, and what would we do faster next time?' },
      {
        note: {
          prompt: 'In your own words, write the one mistake in this drill you are most likely to make, and how you would fix it.',
          example: 'I would hold my breath and rush. I would count out loud to keep a steady rhythm.',
        },
      },
      { pause: PAUSE },
      { say: 'So: roles ahead of time, short pauses, quick swaps, and follow the AED. The skills are Lesson 3’s. The calm is practice.' },
    ],
    recap: [
      'Give jobs: compressor, caller, AED runner and gate person. Switch compressors about every 2 minutes.',
      'Measure the compression fraction: minutes pushing divided by total time. Keep pauses under 10 seconds.',
      'Dry a wet chest before the pads go on. After a shock, go straight back to compressions.',
      'Gasping is not normal breathing. "No shock advised" still means keep going.',
    ],
    words: [
      { term: 'compression fraction', means: 'the share of a CPR cycle spent actually pressing on the chest' },
      { term: 'agonal gasps', means: 'slow, noisy gasping seen in early cardiac arrest, which is not real breathing' },
      { term: 'analyze', means: 'what an AED does as it reads the heart’s rhythm, during which nobody touches the patient' },
      { term: 'role assignment', means: 'naming each helper’s job out loud so nothing is forgotten' },
    ],
    homework: {
      deed: 'Practice compressions to a beat and sign up for a CPR class',
      how: '1. Set a metronome app, or a music app with a 110-per-minute beat. 2. Kneel and push hard on a firm pillow or a stack of cushions (never on a person) for two full minutes, in time with the beat. 3. Write down how many pushes you reached and when your arms tired. 4. Find a real CPR and AED course near you from the Red Cross or the American Heart Association and register for it. 5. Save the confirmation. A real certificate is part of any athletic training résumé.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'at201-8',
    title: 'Practice: weather calls and fluid math',
    minutes: 12,
    goals: [
      'Work out an athlete’s sweat rate and percent of body weight lost',
      'Turn a weight loss into a fluid plan',
      'Apply the lightning rule, including the 30-minute reset',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you heat, cold and storms. Today you use the numbers as a trainer does after a hot practice. Same ideas, a little harder.',
        board: {
          title: 'AT 201 · Lesson 8: Weather and fluids',
          lines: [
            'Sweat rate and percent lost',
            'The fluid plan for tomorrow',
            'Lightning, and the reset rule',
            'Catching the common mistakes',
          ],
        },
      },
      { say: 'Two athletes can sweat very differently in the same heat. Measuring beats guessing, and the scale is the cheapest tool in the room.' },
      {
        say: 'Worked case. A player weighs 200.0 pounds before a 90-minute practice and 196.0 after. He drank 32 ounces and did not use the bathroom.',
        board: {
          title: 'Sweat rate, worked',
          lines: [
            'Lost on the scale: 200.0 − 196.0 = 4.0 lb',
            '4.0 lb × 16 = 64 oz',
            'Add what he drank: 64 + 32 = 96 oz of sweat',
            '96 oz ÷ 1.5 hours = 64 oz per hour',
            '4.0 ÷ 200 = 2.0% of body weight',
          ],
        },
      },
      { say: 'Do the arithmetic slowly and write each step. A misplaced decimal on a fluid plan is a mistake you can catch by checking it twice.' },
      { say: 'Two percent is a common line. Past it, many athletes slow down or struggle to think clearly. So one workout tells you what tomorrow needs.' },
      {
        solve: {
          title: 'Sweat rate per hour',
          prompt: 'A runner weighs 190.0 lb before a 90-minute run and 187.0 lb after. She drank 30 oz and did not urinate. About how many ounces per hour did she sweat? Use 1 lb = 16 oz.',
          answer: 52,
          tolerance: 1,
          unit: 'oz per hour',
          hints: [
            'Weight lost is 3.0 lb. Convert to ounces, then add the 30 oz she drank.',
            '3.0 × 16 = 48 oz. 48 + 30 = 78 oz in 1.5 hours. Divide by 1.5.',
          ],
          solution: 'Lost: 190.0 − 187.0 = 3.0 lb = 48 oz. Sweat: 48 + 30 = 78 oz. 78 ÷ 1.5 hours = 52 oz per hour.',
          after: 'Fifty-two ounces an hour. If she drinks 20 oz an hour she falls behind by about 32 an hour.',
        },
      },
      {
        solve: {
          title: 'Percent of body weight lost',
          prompt: 'The same runner lost 3.0 lb from a starting weight of 190.0 lb. What percent of her body weight is that? Round to one decimal.',
          answer: 1.6,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Divide the weight lost by the starting weight.',
            '3.0 ÷ 190.0 = 0.0158. Multiply by 100.',
          ],
          solution: '3.0 ÷ 190.0 = 0.0158. × 100 = about 1.6 percent.',
          after: 'Under 2 percent is a decent day. Now the plan: replace what she lost with 16 to 24 ounces per pound.',
        },
      },
      {
        check: {
          ask: 'An athlete weighs in wearing a wet, sweat-soaked shirt after practice. What is wrong with that weigh-in?',
          replies: [
            'Nothing, wet clothes are fine',
            'The wet clothes add weight, so the loss looks smaller than it was',
            'The clothes make the loss look bigger',
            'It only matters on cold days',
          ],
          right: 1,
          why: 'Soaked clothes hold sweat that is still weight. Weigh in the same light clothes before and after, towel-dried, or the numbers will lie.',
        },
      },
      { say: 'Use the same scale, the same clothes and the same spot each time. Small errors in the weigh-in grow into big ones in the plan.' },
      { say: 'Another common mistake: forgetting the drinks. If you do not count what was drunk, you undercount the sweat, as you saw in the problem.' },
      {
        say: 'Now the plan. Thirst is a poor guide, so trainers set targets by the scale. Replace the loss over the next few hours, with food and some salt.',
        board: {
          title: 'The fluid plan',
          lines: [
            'Lost 3.0 lb after practice',
            'Replace 16 to 24 oz per pound lost',
            '3.0 × 16 = 48 oz to 3.0 × 24 = 72 oz',
            'Sip over the next few hours, with a meal',
            'Pale-lemonade urine means it is working',
          ],
        },
      },
      {
        check: {
          ask: 'A player lost 2.5 lb in practice. Using 16 to 24 oz a pound, about how much should he drink in the hours afterward?',
          replies: [
            '16 to 24 oz in total',
            '40 to 60 oz',
            '100 to 120 oz',
            'Whatever he feels like',
          ],
          right: 1,
          why: '2.5 × 16 = 40 and 2.5 × 24 = 60. Sip it over the next few hours with food. Drinking a huge amount at once just passes through.',
        },
      },
      {
        say: 'Lightning now. You know the 30-30 rule. The detail people miss is the reset: every new thunder you hear restarts the 30 minutes.',
        board: {
          title: 'The lightning clock',
          lines: [
            'Flash to bang 30 s or less: go indoors now',
            'Last thunder starts a 30-minute clock',
            'New thunder at minute 25? The clock restarts at 0',
            'Resume only after 30 quiet minutes',
            'Name one person who makes the call',
          ],
        },
      },
      {
        check: {
          ask: 'The last thunder was at 4:10. At 4:32 you hear another rumble. When may play resume at the earliest?',
          replies: [
            '4:40',
            '4:42',
            '5:02',
            '5:32',
          ],
          right: 2,
          why: 'New thunder restarts the 30-minute clock. 4:32 plus 30 minutes is 5:02. Waiting from 4:10 would send athletes out while storms are still close.',
        },
      },
      { say: 'Settle the rule in advance. It is hard to stop a game in front of a crowd, so the person making the call must have already decided.' },
      { say: 'Cold works the same way. Put the number or sign in the plan beforehand, so a wet, windy practice does not run on guesswork either.' },
      {
        note: {
          prompt: 'In your own words, write your own rule for a hot practice: who checks the weather, and what number or sign makes you change the plan?',
          example: 'I check the forecast at noon. If it is hot and humid I shorten practice and add water breaks.',
        },
      },
      { pause: PAUSE },
      { say: 'So: weigh honestly, count the drinks, replace by the pound, and let the lightning clock restart every time it rumbles.' },
    ],
    recap: [
      'Sweat lost = pounds lost × 16 plus ounces drunk. Divide by hours for a rate per hour.',
      'Percent lost = pounds lost ÷ starting weight × 100. Two percent is a common warning line.',
      'Replace 16 to 24 oz per pound lost over the next hours, with food, and weigh in the same clothes each time.',
      'Every new thunder restarts the 30-minute lightning clock, and one named person makes the call.',
    ],
    words: [
      { term: 'sweat rate', means: 'how many ounces of sweat an athlete loses in an hour of activity' },
      { term: 'percent body weight lost', means: 'weight lost in exercise divided by starting weight, times 100' },
      { term: 'fluid replacement', means: 'drinking back what was lost, planned by weight rather than thirst' },
      { term: 'reset', means: 'in the lightning rule, starting the 30 minutes again with each new thunder' },
    ],
    homework: {
      deed: 'Measure your own sweat rate over one workout',
      how: '1. Before a workout of 45 minutes or more, weigh yourself in light clothes, towel-dried, and write the number. 2. Note how much you drink during it, in ounces. 3. Weigh yourself again in the same clothes, towel-dried. 4. Work out ounces lost, sweat per hour and percent of body weight lost. 5. Write a one-sentence plan for next time. If you feel dizzy, confused or sick during exercise, stop and get help. This is for a healthy adult. Check with a doctor if you have a medical condition.',
      link: 'https://ksi.uconn.edu',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'at201-9',
    title: 'On the job: a day in the athletic training room',
    minutes: 12,
    goals: [
      'Walk through a school athletic trainer’s afternoon in order',
      'Name the records and checklists the room runs on',
      'Plan a supply order from how much the team really uses',
    ],
    steps: [
      {
        say: 'Unit 3 is the job as people are paid to do it. Meet Dana, a high school athletic trainer. We follow her through one afternoon.',
        board: {
          title: 'AT 201 · Lesson 9: A day in the room',
          lines: [
            '1:30 open and stock the room',
            '2:15 treatments, tape and rehab',
            '3:00 practice coverage',
            '5:30 records and lock-up',
          ],
        },
      },
      { say: 'Dana is the only athletic trainer at a school of 900 students, with eleven teams. She works with a team physician who visits on Tuesdays.' },
      {
        say: 'Dana starts before anyone arrives. She opens the room, checks it, and sees what the afternoon will need.',
        board: {
          title: 'Opening the room',
          lines: [
            'Lights, tables wiped, ice machine running',
            'Supplies low? Tape, gauze, ice bags, gloves',
            'AED indicator green; pads and battery dated',
            'Phone and radio charged',
            'Today’s practice, location and forecast',
          ],
        },
      },
      { say: 'Notice that half the list is safety. A room that looks tidy but has an AED with a dead battery is not ready.' },
      {
        say: 'At 2:15 athletes come in. Each one signs in. Dana keeps a daily treatment log, a simple record of who was seen, for what, and what was done.',
        board: {
          title: 'The daily treatment log',
          lines: [
            'Date and time, athlete, sport',
            'What the athlete told you',
            'What you saw and measured',
            'What you did',
            'Your initials',
          ],
        },
      },
      { say: 'Many schools keep this in Google Sheets or Excel. Larger programs use athletic training record software. The habits are the same.' },
      {
        check: {
          ask: 'Which belongs in a treatment log entry?',
          replies: [
            'What you saw and measured, such as swelling at the outer ankle',
            'Your guess about what the athlete’s parents will say',
            'Your opinion of the coach',
            'A promise that he will play Friday',
          ],
          right: 0,
          why: 'A log records facts you observed and measured and what you did. Guesses, opinions and promises do not belong, and they can cause trouble if the record is ever read by someone else.',
        },
      },
      {
        lab: {
          title: 'Open the room',
          at: 0,
          intro: 'Come to the demonstration table. A checklist for opening the room is laid out, and a few things on it are not right. Find them.',
          steps: [
            {
              do: 'Check the AED',
              see: 'The status light is green. The pads in their pouch are dated eleven months from now. The battery indicator reads good.',
            },
            {
              do: 'Check the supplies',
              ask: 'The tape shelf has two rolls left and 14 players are usually taped before practice. What do you do?',
              replies: ['Nothing, two rolls will do', 'Tell the athletic director today and order more', 'Borrow tape from the trash'],
              right: 1,
              why: 'Run out of tape mid-afternoon and the team goes untaped or gets poor tape. Reorder before you run out, and tell the person who buys it today.',
            },
            {
              do: 'Check the ice machine',
              see: 'The ice bin is half full and the scoop sits on a clean hook, not in the ice. Clean tools keep the room safe.',
            },
            {
              do: 'Look at today’s forecast',
              ask: 'The forecast shows a thunderstorm coming near 4:30. Practice is on the field at 3:00. What do you do?',
              replies: ['Wait and see', 'Tell the coach now, and agree who makes the call and where the team goes', 'Cancel practice without telling anyone'],
              right: 1,
              why: 'Settling the plan before the storm arrives avoids an argument on the field. The coach and trainer agree on a shelter and who makes the lightning call.',
            },
          ],
          record: 'In your own words: which opening check would you never skip, and why?',
          after: 'That is a good opening. Dana does these in ten minutes, every day, and she has never regretted them.',
        },
      },
      { say: 'At 3:00 she is at the field. She carries a kit, a radio, and a cold-water source, and she stands where she can see the whole team.' },
      { say: 'Next, the file every athlete needs before they play. It holds a pre-participation physical, signed by a physician, and an emergency information card.' },
      {
        say: 'The emergency information card is what she grabs when someone is hurt. It is one page per athlete, and she keeps copies at practice.',
        board: {
          title: 'Emergency information card',
          lines: [
            'Name, age, sport',
            'Parent or guardian phone numbers',
            'Allergies and medicines',
            'Known conditions: asthma, diabetes, a heart condition',
            'Doctor’s name and phone',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete collapses with a bee sting and trouble breathing. Which item on the card matters most right now?',
          replies: [
            'His grade point average',
            'Allergies and medicines, such as an epinephrine auto-injector',
            'His jersey number',
            'His address',
          ],
          right: 1,
          why: 'Allergies and the medicines he carries tell you what he may need and what paramedics must hear. Call 911 for trouble breathing, and follow your plan and state law.',
        },
      },
      {
        say: 'Finally supplies. A good trainer does not order by feel. She knows what the team uses, then rounds up to a whole case.',
        board: {
          title: 'Ordering by use',
          lines: [
            'Players taped each day: 12',
            'Tape per player: 0.4 roll',
            'Practice days: 5 a week × 10 weeks',
            '12 × 0.4 × 50 = 240 rolls',
            'Cases of 32: 240 ÷ 32 = 7.5, so order 8',
          ],
        },
      },
      {
        solve: {
          title: 'Order the tape',
          prompt: 'A team tapes 10 players a day and each uses 0.5 roll. There are 40 practice days this season. Tape comes in cases of 24 rolls. How many whole cases should Dana order?',
          answer: 9,
          unit: 'cases',
          hints: [
            'Rolls needed: 10 players × 0.5 roll × 40 days.',
            '10 × 0.5 × 40 = 200 rolls. Divide by 24 and round up to a whole case.',
          ],
          solution: '10 × 0.5 × 40 = 200 rolls. 200 ÷ 24 = 8.33, so you need 9 whole cases. You cannot order a third of one.',
          after: 'Round up, not down. Running out in week eight costs more than a spare roll.',
        },
      },
      { say: 'At 5:30 the last athlete leaves. She finishes her notes the same day, wipes the tables and locks up, with the AED ready for morning.' },
      {
        note: {
          prompt: 'Write one thing in Dana’s day that surprised you, and one that you would want to be good at.',
          example: 'I did not expect so much paperwork. I would want to be calm at the field.',
        },
      },
      { pause: PAUSE },
      { say: 'So: a trainer’s day is mostly small habits. Check the room, keep honest records, know your athletes’ risks, and order ahead.' },
    ],
    recap: [
      'A school trainer’s day runs: open and check the room, treat and tape, cover practice, then finish records.',
      'The treatment log holds facts: who, what was seen and measured, what was done. No guesses or promises.',
      'Each athlete needs a physical on file and an emergency information card with allergies and conditions.',
      'Order supplies from real use, rounded up to a whole case, before they run out.',
    ],
    words: [
      { term: 'treatment log', means: 'a daily record of who was seen, what was found and what was done' },
      { term: 'pre-participation physical', means: 'a medical check by a physician before an athlete plays' },
      { term: 'emergency information card', means: 'a one-page record of an athlete’s contacts, allergies, medicines and conditions' },
      { term: 'inventory', means: 'a count of supplies on hand, kept so you can order before running out' },
    ],
    homework: {
      deed: 'Build a one-page opening checklist for a room or locker area',
      how: '1. Pick a place where you train: a gym, a locker room, a team bag or a first aid kit. 2. In a document or spreadsheet, list 8 to 10 things to check before use, such as supplies, exits, phone, AED light if there is one, and the weather. 3. Add a column for the date checked and your initials. 4. Use it once in real life, in person, and mark it. 5. Save it. A clear checklist is a real work sample.',
      link: 'https://www.nata.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'at201-10',
    title: 'On the job: covering a game',
    minutes: 12,
    goals: [
      'Run the pre-game checks of venue, equipment and weather',
      'Pack and inspect a field kit and say what each piece is for',
      'Agree with coaches, officials and EMS who does what before play',
    ],
    steps: [
      {
        say: 'Friday night. Dana covers a home football game. She starts three hours before kickoff, because most of her work happens before the whistle.',
        board: {
          title: 'AT 201 · Lesson 10: Game coverage',
          lines: [
            'Before: venue, kit, weather',
            'Meet: coaches, officials, EMS',
            'During: where to stand',
            'After: report and restock',
          ],
        },
      },
      { say: 'Coverage is the most visible part of the job and easy to do badly. A trainer who arrives late has already lost the first minute of any emergency.' },
      {
        say: 'First, the venue. She walks the field and the sideline and checks that her plan matches what is really there tonight.',
        board: {
          title: 'The venue walk-through',
          lines: [
            'Gate for the ambulance: unlocked and clear',
            'Where the AED will sit, and who guards it',
            'Cold-water tub or tub and ice, hose and shade',
            'Distance from the field to a phone with signal',
            'Where the team goes if lightning is called',
          ],
        },
      },
      { say: 'At many fields a locked gate or a parked car blocks the ambulance. Walking the route finds that out before the game, not during it.' },
      {
        say: 'Next the kit. She packs one bag for the sideline, the same way every time, so she can find anything with her eyes closed.',
        board: {
          title: 'A sideline kit',
          lines: [
            'Gloves, CPR mask, trauma shears',
            'Gauze, tape, bandages, a tourniquet',
            'Ice bags, cold packs, a thermometer',
            'Splints and slings, a penlight',
            'The emergency information cards',
          ],
        },
      },
      {
        lab: {
          title: 'Pack and check the field kit',
          at: 0,
          intro: 'Come to the demonstration table. The kit is laid out open. Pack it for tonight’s game and find what is missing or out of date.',
          steps: [
            {
              do: 'Check the AED and its pads',
              see: 'The AED indicator is green. The pad pouch is dated three months past its expiry date, and a spare set is in the bag.',
            },
            {
              do: 'Decide about the pads',
              ask: 'The pads in the AED are past their date. What do you do?',
              replies: ['Use them anyway, since it is only a date', 'Swap in the spare, and tell the school to replace the pads', 'Take the AED off the list'],
              right: 1,
              why: 'Expired pads may not stick or conduct well. Put in the dated spare before play, and tell whoever buys supplies so the AED is ready at every event.',
            },
            {
              do: 'Check the bleeding supplies',
              see: 'The tourniquet is in a pouch near the top. The trauma shears are with it. You can reach both with one hand.',
            },
            {
              do: 'Check the cold-water tub',
              ask: 'It is 90 °F and humid on Friday. Where should the cold-water tub be?',
              replies: ['In the locker room, down a long hall', 'At the field, filled and ready before the team arrives', 'Nowhere, a heat problem is unlikely'],
              right: 1,
              why: 'Heat stroke needs cooling within minutes. A tub that is filled and at the field is what saves a life. One in a locker room is too far away to help.',
            },
            {
              do: 'Pack the cards and radio',
              see: 'You put the emergency information cards for both teams in a plastic sleeve. The radio is charged and tested with the press box.',
            },
          ],
          record: 'In your own words: which piece of this kit would be hardest to replace in the middle of a game, and why?',
          after: 'Good. Packing the kit the same way each time, with every date checked, is what makes it work when you are rushed.',
        },
      },
      {
        say: 'Two hours before kickoff Dana meets people. She talks to the coach, the officials, the EMS crew if there is one, and the visiting team’s trainer.',
        board: {
          title: 'The pre-game huddle',
          lines: [
            'Where EMS parks and which gate they use',
            'Who calls lightning, and where everyone goes',
            'Who may stop play for a safety concern',
            'Visiting trainer: where the AED and tub are',
            'A signal for "I need help now"',
          ],
        },
      },
      { say: 'The point is that nobody has to guess. If a player goes down in the third quarter, every adult already knows who runs where.' },
      {
        check: {
          ask: 'At the pre-game huddle, which question matters most for an emergency?',
          replies: [
            'Which team wears the home colors',
            'Where the ambulance enters, and who meets it',
            'How loud the band will be',
            'Who sells the best concessions',
          ],
          right: 1,
          why: 'Access decides how fast a patient gets care. Knowing where EMS enters, and having a person waiting there, saves time that nobody gets back.',
        },
      },
      { say: 'During play she stands where she sees the whole field and can reach the team fast. She watches every player, not just the ball.' },
      { say: 'When a player goes down she watches first. If he is clearly hurt she goes on at once. She does not wait for the coach to wave her over.' },
      {
        say: 'Water is part of the job too. A cooler runs out sooner than you think, so she works out how much the team will drink and brings enough.',
        board: {
          title: 'How much water?',
          lines: [
            '45 players × 40 oz each = 1,800 oz',
            '1 gallon = 128 oz',
            'A 10-gallon cooler holds 1,280 oz',
            '1,800 ÷ 1,280 = 1.4, so bring 2 coolers',
          ],
        },
      },
      {
        solve: {
          title: 'How many coolers?',
          prompt: 'A team of 50 players will drink about 36 ounces each during a game. A cooler holds 10 gallons, and 1 gallon is 128 ounces. How many whole coolers should Dana bring?',
          answer: 2,
          unit: 'coolers',
          hints: [
            'First total ounces: 50 players × 36 oz.',
            '50 × 36 = 1,800 oz. A cooler holds 10 × 128 = 1,280 oz. Divide and round up.',
          ],
          solution: '50 × 36 = 1,800 oz. One cooler: 10 × 128 = 1,280 oz. 1,800 ÷ 1,280 = 1.4, so you need 2 whole coolers.',
          after: 'Always round up. A spare cooler costs nothing, and an empty one on a hot night costs a lot.',
        },
      },
      {
        check: {
          ask: 'During the game you notice lightning in the distance and count 25 seconds between flash and thunder. Who acts?',
          replies: [
            'Nobody, wait for the crowd to leave',
            'The person named in the plan, who stops play and sends everyone to shelter',
            'The visiting coach only',
            'Whoever speaks first on the radio',
          ],
          right: 1,
          why: 'Thirty seconds or less means act. The plan names one person with the authority, so there is no argument and no delay.',
        },
      },
      { say: 'After the game the work continues. She writes up every injury, restocks the kit, empties the tub and tells the coach who needs a follow-up.' },
      {
        note: {
          prompt: 'Write the three things you would want settled before a game starts, in your own words.',
          example: 'Where the ambulance comes in, who calls lightning, and where the AED is.',
        },
      },
      { pause: PAUSE },
      { say: 'So: arrive early, walk the route, pack the same kit every time, and meet the people before the whistle, not after.' },
    ],
    recap: [
      'Coverage starts hours before play: walk the venue, check the AED and its dates, fill the cold tub, check the weather.',
      'Pack the sideline kit the same way every time, and replace anything out of date before the event.',
      'Meet coaches, officials, EMS and the visiting trainer: where EMS enters, who calls lightning, who may stop play.',
      'Plan supplies from real numbers, such as ounces of water for a team, and round up.',
    ],
    words: [
      { term: 'event coverage', means: 'an athletic trainer’s planned presence at a game or meet, with a kit and a plan' },
      { term: 'sideline kit', means: 'the bag of supplies a trainer carries to the field' },
      { term: 'pre-game huddle', means: 'a meeting before play where staff agree who does what in an emergency' },
      { term: 'stop-play authority', means: 'the person named in advance who may halt an event for safety' },
    ],
    homework: {
      deed: 'Pack a first aid kit and check every item and date',
      how: '1. Buy or gather a small first aid kit for your gym bag or car. 2. List what it holds: gloves, gauze, tape, bandages, scissors, an ice pack, an emergency card. 3. Check every date and replace what has expired. 4. Add an emergency card with your name, phone numbers, allergies and medicines. 5. Photograph the open kit and keep the list. Do not add prescription medicine for others, and do not rely on it in place of calling 911.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'at201-11',
    title: 'On the job: telling the story to coach, parent and EMS',
    minutes: 12,
    goals: [
      'Hand off a patient to EMS in a short, clear order',
      'Write a message to a parent that states facts and not a diagnosis',
      'Tell a coach what he needs to know and where your role stops',
    ],
    steps: [
      {
        say: 'A good trainer treats well and also tells it well. Good care fails when the wrong person hears the wrong thing. Today: three listeners.',
        board: {
          title: 'AT 201 · Lesson 11: Telling the story',
          lines: [
            'EMS: fast and in order',
            'Parent: facts, kindly, no diagnosis',
            'Coach: what he needs, no more',
            'Everyone: plain words',
          ],
        },
      },
      { say: 'The case: a player lands on his outstretched wrist. It swells and he cannot make a fist. Dana splints it and sends for EMS.' },
      {
        say: 'First, EMS. Paramedics arrive with questions and no time. Dana gives the same order every time, in about thirty seconds.',
        board: {
          title: 'The handoff to EMS',
          lines: [
            'Who: age, sex, name if known',
            'What happened and when',
            'What you found: pain, swelling, any numbness',
            'What you did: splint, ice, vital signs',
            'Allergies, medicines, who is with him',
          ],
        },
      },
      { say: 'Practice it out loud before you need it. Under stress, people who have never said a handoff aloud tend to ramble or leave out the numbers.' },
      { say: 'Keep it in that order, and stop talking when you are done. Hand over the emergency information card, so paramedics read what you do not say.' },
      {
        check: {
          ask: 'You hand off to EMS. Which line is best?',
          replies: [
            '"He is probably broken, I would guess, but who knows."',
            '"16-year-old male, fell on his left wrist 6 minutes ago, swollen, no numbness, splinted."',
            '"Something is wrong with his arm."',
            '"The coach thinks he is fine."',
          ],
          right: 1,
          why: 'It gives age, what happened and when, what you found and what you did, in order, with numbers. Guesses and vague words cost the crew time.',
        },
      },
      { say: 'Next, the parent. Parents are scared and want an answer, so the temptation is to name the injury. Do not. A diagnosis belongs to a physician.' },
      {
        say: 'Say what you saw, say what you did, say what happens next, and say how to reach you. Four short parts.',
        board: {
          title: 'The message to a parent',
          lines: [
            'What happened, in a sentence',
            'What you saw and what you did',
            'Next step: a doctor visit, with the time',
            'He is not cleared to play until a doctor says so',
            'How to reach you',
          ],
        },
      },
      { say: 'Send it while you are calm, and read it once before you send. Parents will read every word, more than once, that night.' },
      { say: 'Notice what is missing. No "it is only a sprain," and no promise about next week. Those words come back on you if they turn out to be wrong.' },
      {
        code: {
          title: 'Message to a parent',
          kind: 'write',
          prompt: 'Write a short text to a parent after her son hurt his wrist in a game. State what happened and what you saw, say he should see a doctor, and say he is not cleared to play until a doctor says so. Do not name an injury.',
          starter: 'Hi, he just hurt his wrist, it is probably nothing.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Says what you saw: swelling or pain', uses: 'swell|pain|sore|tender', flags: 'i' },
            { name: 'Sends him to a doctor', uses: 'doctor|physician|exam', flags: 'i' },
            { name: 'Says he is not cleared until a doctor says so', uses: 'not (be )?cleared|until (a|the) (doctor|physician)|cleared to play', flags: 'i' },
            { name: 'Does not name an injury', lacks: 'broken|fractur|sprain|dislocat|torn|just a bruise|nothing', flags: 'i' },
          ],
          hints: [
            'Open with who you are and what happened: "This is Dana, the athletic trainer. Sam fell on his wrist in the second quarter."',
            'Then say what you saw, that he needs a doctor to look at it, and that he cannot return to play until a doctor clears him. End with your phone number.',
          ],
          solution: 'Hello, this is Dana, the athletic trainer. Sam fell on his left wrist in the second quarter. It was swollen and sore, and he could not make a fist, so I splinted it and put ice on it. Please have a doctor examine it this weekend. He is not cleared to play until a doctor says so. Call me any time at 555-0142.',
          review: 'Facts seen, what was done, a doctor named, the clearance rule, no diagnosis and no reassurance. A clear contact. Kind, short, plain.',
          after: 'That message is calm and honest. It is also the one you will not regret on Monday.',
        },
      },
      { say: 'Third listener: the coach. A coach needs availability, not a medical file. Is the athlete in, limited or out, and when will you know more?' },
      {
        say: 'Coaches often press for more. That is human, and it is not a crime. Your answer should stay short, steady and the same each time.',
        board: {
          title: 'What a coach needs',
          lines: [
            'Out, limited or cleared: his status',
            'When you will know more',
            'What he can do to help: rest, fewer reps',
            'Not: the diagnosis or private detail',
            'Not: promises about a game',
          ],
        },
      },
      {
        check: {
          ask: 'The coach asks, "Can he play next Friday?" The physician has not seen him. What is the best answer?',
          replies: [
            '"Yes, it is only a sprain."',
            '"No, he is done for the year."',
            '"The physician decides. He is out for now, and I will tell you when I know."',
            '"Ask his parents."',
          ],
          right: 2,
          why: 'A truthful answer gives his status now and who decides. Promises either way can be wrong, and a coach who is told the same thing every time learns to trust it.',
        },
      },
      { say: 'Write it down. After any injury Dana files an incident report the same day: facts, times, what was done, who was told. It protects everyone.' },
      {
        note: {
          prompt: 'Write the first line you would say to a worried parent, and the one phrase you would avoid.',
          example: 'I would say, "He is okay right now, and a doctor needs to look at it." I would avoid, "It is nothing."',
        },
      },
      { pause: PAUSE },
      { say: 'So: tell EMS in order, tell parents what you saw and what comes next, tell coaches status, and let the physician name the injury.' },
    ],
    recap: [
      'To EMS: who, what and when, what you found, what you did, allergies and medicines. Short, in order, with numbers.',
      'To a parent: what happened, what you saw and did, the next step, and not cleared to play until a doctor says so.',
      'Do not name or minimize an injury. A diagnosis is a physician’s job.',
      'To a coach: status and when you will know more. File an incident report the same day.',
    ],
    words: [
      { term: 'handoff', means: 'passing a patient’s information to the next caregiver, such as EMS, in a set order' },
      { term: 'incident report', means: 'a written, factual record of an injury filed the same day' },
      { term: 'clearance', means: 'a physician’s permission for an athlete to return to play' },
      { term: 'status', means: 'whether an athlete is out, limited or cleared' },
    ],
    homework: {
      deed: 'Write a handoff script and a parent message for a made-up injury',
      how: '1. Invent a simple injury at a game, such as a fall on an outstretched hand. 2. Write a 30-second handoff to EMS in this order: who, what and when, what you found, what you did, allergies and medicines. 3. Write a short text to the athlete’s parent: what happened, what you saw and did, a doctor visit, not cleared until a doctor says so. 4. Read both aloud and time the handoff. 5. Ask a friend to listen and tell you what they remember. Keep both as work samples. Practice on made-up cases only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'at201-12',
    title: 'On the job: scope, privacy and saying no',
    minutes: 12,
    goals: [
      'Say what is inside and outside an athletic trainer’s scope of practice',
      'Decide who may be told what about an athlete’s health',
      'Say no to pressure in words that are firm and kind',
    ],
    steps: [
      {
        say: 'Skills get you the job. Judgment keeps it. Today’s lesson is about knowing what you may do, what you may share, and how to say no without a fight.',
        board: {
          title: 'AT 201 · Lesson 12: Scope and ethics',
          lines: [
            'Scope: what the job allows',
            'Privacy: who may be told what',
            'Pressure: how to answer it',
            'When to refer to someone else',
          ],
        },
      },
      { say: 'Scope of practice is what your credential and your state’s law allow you to do. It is set by law and your employer, and it differs by state.' },
      {
        say: 'Here is the general picture in the U.S. Check your own state, because the details differ, and your physician’s written protocols also apply.',
        board: {
          title: 'Scope, in general',
          lines: [
            'Inside: prevention, first care, assessment, rehab plans',
            'Inside: working under a physician’s orders',
            'Outside: diagnosing the way a physician does',
            'Outside: prescribing or handing out medicine',
            'Outside: care outside your training or license',
          ],
        },
      },
      { say: 'The rules are not meant to make you timid. They protect the athlete first and you second, and they keep the profession trusted.' },
      { say: 'A sign you are near the edge: you are asked to do something you were never trained for, or you are doing it only because someone is pushing.' },
      {
        check: {
          ask: 'A parent asks you to give her son some of your own prescription painkillers for a sore shoulder. What do you do?',
          replies: [
            'Give a small dose, since it is only one pill',
            'Say no, and suggest she talks to his physician or pharmacist',
            'Give him half and watch him',
            'Ask the coach to decide',
          ],
          right: 1,
          why: 'Handing out medicine is outside a trainer’s scope unless a physician’s protocol and state law allow it. Your own prescription is never for someone else. Send her to his doctor or pharmacist.',
        },
      },
      { say: 'Next, privacy. An athlete’s health information is his, not the team’s. Teammates, reporters and people in the stands are not entitled to it.' },
      {
        say: 'Who may be told what? Rules vary, and your school or employer sets the policy. This is the common pattern.',
        board: {
          title: 'Who may be told what',
          lines: [
            'The athlete: everything about himself',
            'Parents of a minor: usually yes',
            'Physician and treating staff: what they need',
            'Coach: status only, unless the athlete agrees',
            'Teammates and press: nothing without consent',
          ],
        },
      },
      { say: 'In the U.S., privacy laws such as HIPAA, and in schools FERPA, apply in different ways. Ask your employer which rules cover you.' },
      {
        lab: {
          title: 'Who may hear this?',
          at: 1,
          intro: 'Come to the treatment tables. Bea is the patient, and people keep asking you about her. For each one, decide what you may say.',
          steps: [
            {
              do: 'A teammate asks',
              ask: 'Bea’s friend asks, "What is wrong with her ankle? Is it broken?" What do you say?',
              replies: ['"It is a bad sprain, she will be out three weeks."', '"I cannot share an athlete’s health information. Ask her."', '"Probably broken, I would guess."'],
              right: 1,
              why: 'A teammate is not entitled to the answer. A short, kind refusal sends them to the person who owns the information, and it works every time.',
            },
            {
              do: 'A reporter asks',
              see: 'A student reporter asks for a quote on Bea’s injury for the school paper. You say, "I cannot comment on any athlete’s health. The athletic director handles the press."',
            },
            {
              do: 'The coach asks',
              ask: 'The coach asks whether Bea can practice tomorrow. What is the fair answer?',
              replies: ['Her whole medical history', 'Her status: limited today, and when you will know more', 'Nothing at all'],
              right: 1,
              why: 'A coach needs availability, so he can plan. He does not need the details unless she agrees to share them.',
            },
            {
              do: 'Her parent asks',
              see: 'Bea is a minor. Her mother calls for an update. You tell her what you saw and the next step, and you remind her the doctor will say when Bea may play.',
            },
          ],
          record: 'In your own words: how will you phrase a polite refusal when someone asks for health information they should not have?',
          after: 'Good. A short, polite refusal that never changes is the best privacy protection a trainer has.',
        },
      },
      { say: 'Now pressure. Coaches, parents and athletes will push for a quick return. Sometimes it is quiet, and sometimes a job is on the line.' },
      {
        say: 'You do not need to win an argument. You need a short script that you say the same way every time, and a person above you who will back you.',
        board: {
          title: 'Saying no and staying kind',
          lines: [
            '1. Say the rule: "Our physician clears return to play."',
            '2. Say what you can do: "I can set up a plan today."',
            '3. Say when you will know more',
            '4. Do not argue. Repeat it calmly.',
            '5. Tell your supervisor when pressure continues',
          ],
        },
      },
      {
        code: {
          title: 'Answering the coach’s text',
          kind: 'write',
          prompt: 'A coach texts, "He says he is fine. Put him in the second half." You have not cleared him and the physician has not seen him. Write a reply of two to four sentences that is firm, kind and offers something.',
          starter: 'No.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names the physician, a doctor or the clearance rule', uses: 'physician|doctor|clear', flags: 'i' },
            { name: 'Says he is not playing now', uses: 'not play|cannot play|can.t play|won.t play|sit|out', flags: 'i' },
            { name: 'Offers something helpful or a time', uses: 'plan|update|let you know|tell you|as soon as|by ', flags: 'i' },
          ],
          hints: [
            'Start with the rule in a calm tone: "I understand the second half matters, but he is not cleared yet."',
            'Then say the physician decides, and give the coach something: "I will update you after the doctor sees him."',
          ],
          solution: 'I understand the second half matters, but he is not cleared yet and he cannot play now. The physician decides when he returns, and I will tell you as soon as I know. In the meantime I will set up a plan so he can stay with the team.',
          review: 'A firm no, a kind tone, the physician named as decider, and something offered. No argument and no diagnosis.',
          after: 'Firm and kind together. That is the hardest sentence in the job to write, and you will write it often.',
        },
      },
      { say: 'Keep a number for your supervisor and the team physician in your phone. Asking for backup quickly is routine, not weakness.' },
      {
        check: {
          ask: 'You are unsure whether a problem is within your training. What is the right move?',
          replies: [
            'Do your best and hope it works',
            'Refer him to the physician or a specialist, and say so plainly',
            'Ask the coach what he thinks',
            'Wait to see if it passes',
          ],
          right: 1,
          why: 'Referring is a sign of skill and not a failure. Your job is the athlete’s safety, and part of safety is knowing when someone else should take over.',
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you will say whenever someone asks for health information they should not have.',
          example: 'I cannot share an athlete’s health information, but you can ask him.',
        },
      },
      { pause: PAUSE },
      { say: 'So: know your scope, protect the athlete’s privacy, answer pressure with a calm script, and refer when you are unsure.' },
    ],
    recap: [
      'Scope of practice is set by law and employer: first care and rehab inside, diagnosis and handing out medicine outside.',
      'Health information belongs to the athlete. Share it with parents of minors and treating staff, and give coaches status.',
      'Answer pressure with one calm script: the rule, what you can do, when you will know more.',
      'Referring is part of the job. When you are unsure, send him to a physician and say so.',
    ],
    words: [
      { term: 'scope of practice', means: 'what a credential and the law allow a professional to do' },
      { term: 'privacy', means: 'the athlete’s right to keep health information from people who have no need of it' },
      { term: 'referral', means: 'sending an athlete to a physician or another professional' },
      { term: 'code of ethics', means: 'a profession’s written standards for how its members must behave' },
    ],
    homework: {
      deed: 'Write your own three-sentence privacy and pressure script',
      how: '1. Write one sentence for a teammate or stranger who asks about someone’s health: you cannot share it, ask the person. 2. Write one for a coach or boss who pushes you to do something outside your training. 3. Write one for a worried parent: what you may say, and who decides. 4. Say each aloud twice until it sounds calm. 5. Look up the code of ethics of the National Athletic Trainers’ Association and find one line you agree with. Keep the page.',
      link: 'https://www.nata.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'at201-13',
    title: 'Your project: plan an emergency plan for a real place',
    minutes: 12,
    goals: [
      'Pick a real venue you can visit and a person who can answer for it',
      'Write the questions an emergency action plan must answer',
      'Lay out the project in four short sittings',
    ],
    steps: [
      {
        say: 'Now the part you keep. For four lessons you build one real thing: a one-page emergency action plan for a place where you train.',
        board: {
          title: 'AT 201 · Lesson 13: Plan the project',
          lines: [
            'The project: a venue emergency action plan',
            '13 Plan it',
            '14 Write it',
            '15 Test it and fix it',
            '16 Hand it in and show it',
          ],
        },
      },
      { say: 'Every school gym, field and rec center needs this document, and many have an old, vague one. Yours will be better, and it will carry your name.' },
      {
        say: 'First choose the venue. Pick a place you can visit more than once, where you can talk to a person in charge, and that you already know.',
        board: {
          title: 'Choosing the venue',
          lines: [
            'A place you already use: gym, field, rec center, track',
            'A person to ask: coach, manager, rec director',
            'Visitable in daylight, more than once',
            'Land-based for now: a pool needs lifeguard training',
            'Small enough to map on one page',
          ],
        },
      },
      { say: 'The point is not a perfect document. It is a real change in a real place, small enough to finish in a month of short sittings.' },
      { say: 'Be honest about your position. You are a student doing a project. You are not the manager, so you ask first and you do not touch or move anything.' },
      {
        check: {
          ask: 'Which is the best venue for this project?',
          replies: [
            'A place you have never been, so you notice more',
            'The gym or field you already use, where a coach or manager will talk to you',
            'A hospital, since it has the most equipment',
            'A friend’s backyard',
          ],
          right: 1,
          why: 'You need to visit it several times and ask a person questions. A place you already use, with someone who knows you, makes the project doable in four sittings.',
        },
      },
      {
        say: 'Next, the questions. An emergency plan answers a short list of things, and your visit is to find each answer. Write them down before you go.',
        board: {
          title: 'The questions to answer',
          lines: [
            'Exact street address and the best entrance for EMS',
            'Where is the AED, who checks it, when last?',
            'Where is the nearest phone with signal?',
            'Who is on duty and trained in CPR and AED?',
            'Is there a weather rule, and who makes the call?',
          ],
        },
      },
      { say: 'Add three more for your own venue: who has keys to locked gates, where a first aid kit sits, and which hospital is nearest and how to get there.' },
      { say: 'When you ask, say what you are doing: "I am a student making a one-page emergency plan. May I ask a few questions and walk the building?"' },
      { say: 'If the answer is no, thank them and pick another place. If it is "we have no AED," that is a result, not a failure. Write it down.' },
      {
        check: {
          ask: 'You find the AED in a locked office. What do you do?',
          replies: [
            'Break the lock to check it works',
            'Write it down as a finding, and ask the manager how someone would get to it fast',
            'Skip it and pretend it was in the hall',
            'Move it to the front desk yourself',
          ],
          right: 1,
          why: 'An AED behind a locked door is exactly what an emergency plan should catch. Report it plainly. Do not force a lock or move equipment that is not yours.',
        },
      },
      { say: 'Choose a day and an hour for the first visit before you leave this lesson. A plan with no date is a wish.' },
      {
        say: 'Then the schedule. Four sittings of 30 to 45 minutes each. Each lesson’s homework is one of them, so by the end you have the whole plan.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Sitting 1: choose, ask permission, first visit',
            'Sitting 2: draft the one-page plan',
            'Sitting 3: time it and fix what you find',
            'Sitting 4: hand it in, keep a copy, write it up',
          ],
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write three to six sentences: which venue you chose, who you will ask, three questions you will answer (use the AED as one), and the dates of your four sittings.',
          starter: 'I will do my project at the gym.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names the venue', uses: 'gym|field|center|track|court|hall', flags: 'i' },
            { name: 'Names who you will ask', uses: 'ask|coach|manager|director|interview', flags: 'i' },
            { name: 'Includes the AED as a question', uses: 'AED|defibrillator', flags: 'i' },
            { name: 'Gives dates or days for the sittings', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|day|by ', flags: 'i' },
          ],
          hints: [
            'Start with the place and the person: "I will make a plan for the campus gym and ask the recreation manager."',
            'Then list three questions, one about the AED, and the days you will do each sitting.',
          ],
          solution: 'I will make an emergency action plan for the campus gym and ask the recreation manager to talk with me. I will find the exact address and the best door for an ambulance, where the AED is and when it was last checked, and who on duty knows CPR. My first visit is Tuesday, I will draft the plan on Thursday, test it the next Tuesday, and hand it in by the end of the week after.',
          review: 'A real venue, a real person to ask, the AED among the questions and four dated sittings. Short and specific.',
          after: 'That is a project plan. Notice you could hand it to a stranger, and they would know what you are doing.',
        },
      },
      {
        note: {
          prompt: 'Write the first sentence you will say when you ask the manager for permission and a few minutes of their time.',
          example: 'Hi, I am a student working on a one-page emergency plan for a class project. May I ask you a few questions?',
        },
      },
      { pause: PAUSE },
      { say: 'So: pick a place you can visit, choose a person to ask, write the questions first, and plan four small sittings.' },
    ],
    recap: [
      'The project is a one-page emergency action plan for a real place where you train, tested and handed in.',
      'Choose a venue you already use and visit, with a person in charge who will talk to you.',
      'Write the questions before you go: address, entrance, AED, phone, trained people, weather rule.',
      'A missing or locked-away AED is a finding to report. Never force a lock or move what is not yours.',
    ],
    words: [
      { term: 'venue', means: 'the place where an activity happens, such as a gym or field' },
      { term: 'finding', means: 'something you discover and report, such as an AED behind a locked door' },
      { term: 'stakeholder', means: 'a person who has a stake in a plan, such as a manager or coach' },
      { term: 'scope', means: 'how much a project covers, kept small enough to finish' },
    ],
    homework: {
      deed: 'Project step 1: choose your venue, ask, and make the first visit',
      how: '1. Choose a gym, field or rec center you already use. 2. Ask the person in charge for a few minutes, saying you are a student making a one-page emergency plan. 3. On the first visit, write down: the street address, the entrance an ambulance would use, where the AED is and the date on its check tag, the nearest phone, and any posted weather rule. 4. Take a photo of the AED’s location, not of other people. 5. Do not touch or move equipment, and do not open locked doors. Save your notes.',
      link: 'https://www.ready.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'at201-14',
    title: 'Your project: write the one-page plan',
    minutes: 13,
    goals: [
      'Put the sections of an emergency action plan in a useful order',
      'Write a 911 call script that names the exact place',
      'Give every job in the plan to a named role',
    ],
    steps: [
      {
        say: 'You have your notes from the first visit. Today you turn them into the one page that someone can use in a bad moment. Readable beats complete.',
        board: {
          title: 'AT 201 · Lesson 14: Write the plan',
          lines: [
            'One page, big print',
            'Order by what happens first',
            'The 911 script, word for word',
            'Roles, not names alone',
          ],
        },
      },
      { say: 'A plan that nobody reads in a crisis is not a plan. A frightened teenager on a weekend shift has to find what to do in seconds. Write for that person.' },
      {
        say: 'Order the page by time. What happens first sits at the top, in a short list of steps with large type.',
        board: {
          title: 'The sections, in order',
          lines: [
            '1. Venue name, address, entrance for EMS',
            '2. First steps: call, CPR, AED, send someone',
            '3. The 911 script',
            '4. Roles: who does each job',
            '5. Map: AED, phone, gate, route, shelter',
          ],
        },
      },
      { say: 'Use short lines with verbs. "Send one person to the east door" beats "Someone should consider meeting the ambulance."' },
      { say: 'Put the date and the name of whoever checks the plan at the bottom. A plan with no date looks like it was forgotten.' },
      {
        lab: {
          title: 'Lay out the plan page',
          at: 0,
          intro: 'Come to the demonstration table. The sections of a plan are laid out as cards, out of order. Put them in the right order for the Maple Street Gym.',
          steps: [
            {
              do: 'Choose the top of the page',
              ask: 'Which goes first at the top, as the first thing a rescuer reads?',
              replies: ['The history of the gym', 'The address and the first steps: call, CPR, AED', 'The names of everyone on staff'],
              right: 1,
              why: 'In an emergency the first questions are where am I and what do I do. The address and the first steps belong at the top in large type.',
            },
            {
              do: 'Place the 911 script',
              see: 'You put a boxed script under the first steps, with blanks already filled: "214 Maple Street, east door by the parking lot." A rescuer can read it straight into the phone.',
            },
            {
              do: 'Assign the roles',
              ask: 'The card says "Role: gate person." What belongs on the line?',
              replies: ['Whoever is free', 'The job: unlock the east door, wait outside, and wave EMS in', 'A promise to be careful'],
              right: 1,
              why: 'Name the job and where to do it. On any shift, someone can fill that role. A plan that lists only one person’s name fails the day they are away.',
            },
            {
              do: 'Draw the map',
              see: 'You sketch the floor on a quarter page: the front desk, a star at the AED in the main hall, an arrow along the shortest path from the court to the east door, and a circle at the phone.',
            },
          ],
          record: 'In your own words: why is the plan ordered by what happens first, instead of by who is most important?',
          after: 'That is a page that works under stress. Clear order, big words, one map, and no spare detail.',
        },
      },
      { say: 'Now the 911 script. In a panic people forget the address. The script has the exact place already written, so they only fill in what happened.' },
      {
        say: 'Four parts, in order. The place first, because it lets the dispatcher send help even if the call drops.',
        board: {
          title: 'The 911 script',
          lines: [
            'Where: building name, street address, entrance',
            'What: a person collapsed, not breathing',
            'How many people and what is being done',
            'Callback number; stay on the line',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the script give the address and entrance before anything else?',
          replies: [
            'It sounds more professional',
            'Dispatch can send help even if the call is cut off',
            'It is the shortest part',
            'Dispatchers need it for a report',
          ],
          right: 1,
          why: 'Ambulances need a place to go. If the call drops after the first sentence, a dispatcher who has the address can still send help.',
        },
      },
      {
        code: {
          title: 'Write the 911 script',
          kind: 'write',
          prompt: 'Write the 911 script for the Maple Street Gym: 214 Maple Street, use the east door by the parking lot, a coach has collapsed, is not responding or breathing, CPR is being given, the AED is coming, callback 555-0100. Three to six sentences.',
          starter: 'Help, someone fell down at the gym.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the street address', uses: '214 Maple', flags: 'i' },
            { name: 'Names the east door', uses: 'east', flags: 'i' },
            { name: 'Says CPR is being given', uses: 'CPR|compressions', flags: 'i' },
            { name: 'Says he is not breathing or not responding', uses: 'not breathing|not responding|unresponsive|no response', flags: 'i' },
            { name: 'Gives the callback number', uses: '555.?0100' },
          ],
          hints: [
            'Start with where: "I am at the Maple Street Gym, 214 Maple Street. Come to the east door by the parking lot."',
            'Then what happened, what is being done, and the callback number, 555-0100.',
          ],
          solution: 'I am at the Maple Street Gym, 214 Maple Street. Please come to the east door by the parking lot. A coach has collapsed and is not responding or breathing. We are giving CPR and someone is bringing the AED. My number is 555-0100, and I will stay on the line.',
          review: 'Address and door first. The collapse stated plainly with not breathing, the care being given, a callback, and it is short enough to say in one breath.',
          after: 'Clear and complete. Put your own venue’s version in the box on your page.',
        },
      },
      {
        say: 'Roles go in a short table: the job, where to do it, and who usually fills it. Four jobs are enough for most venues.',
        board: {
          title: 'Roles on the page',
          lines: [
            'Caller: dial 911, read the script',
            'AED runner: bring it, apply the pads',
            'Gate person: open the east door, wave EMS in',
            'CPR lead: start and swap compressors',
            'Crowd: keep the area clear',
          ],
        },
      },
      { say: 'Last, roles. Write them as jobs, with the place to do each. Use a name only if you also have the job, so that it works when that person is away.' },
      { say: 'Print one copy and look at it from arm’s length. If you cannot read the first section from there, the print is too small.' },
      { say: 'Keep it to one page. If you need two, you have too much. Cut the paragraphs and keep the steps, the script, the roles and the map.' },
      {
        check: {
          ask: 'Your draft runs to two pages with long paragraphs. What is the best fix?',
          replies: [
            'Make the print smaller',
            'Cut to steps, a script, roles and a map on one page',
            'Staple the pages together',
            'Add more detail so nothing is missed',
          ],
          right: 1,
          why: 'A page people can read in seconds beats a longer one nobody reads. Shrinking the print makes it harder to read in a crisis. Keep the steps and cut the prose.',
        },
      },
      {
        note: {
          prompt: 'Write the three jobs, not names, that your venue’s plan needs filled on every shift.',
          example: 'Call 911, bring the AED, and meet the ambulance at the east door.',
        },
      },
      { pause: PAUSE },
      { say: 'So: order by what happens first, script the call word for word, give jobs not just names, and keep it to one page.' },
    ],
    recap: [
      'One page, in order of time: address and entrance, first steps, 911 script, roles, map.',
      'The 911 script gives the place first, then what happened, what is being done, and a callback number.',
      'Name jobs and where to do them, so the plan still works when a particular person is away.',
      'Cut to what a frightened person can use. Put the date and who checks the plan at the bottom.',
    ],
    words: [
      { term: 'call script', means: 'words prepared ahead for an emergency call so the key facts are not forgotten' },
      { term: 'role', means: 'a job in the plan that any trained person can fill' },
      { term: 'site map', means: 'a simple drawing that marks the AED, phone, entrances and routes' },
      { term: 'draft', means: 'a first version of a document, written to be improved' },
    ],
    homework: {
      deed: 'Project step 2: write your one-page emergency action plan',
      how: '1. Open a document and use 18-point or larger type for the top section. 2. Write the sections in order: venue and address with the EMS entrance, first steps, your 911 script, roles as jobs, and a simple map. 3. Sketch the map by hand and photograph it if easier, marking the AED, phone, gate and shelter. 4. Cut it down to one page. 5. Put today’s date at the bottom and a line for who checks it. Save it as a PDF. Read it aloud once to see if it is clear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'at201-15',
    title: 'Your project: time it, test it and fix it',
    minutes: 13,
    goals: [
      'Time the walk from the collapse spot to the AED and back',
      'Test a plan by having someone read it cold',
      'Turn each problem found into one concrete fix',
    ],
    steps: [
      {
        say: 'A plan on paper is a guess. Today you test it: time the routes, have a stranger read it, and fix what breaks. That makes it a plan.',
        board: {
          title: 'AT 201 · Lesson 15: Test and fix',
          lines: [
            'Time the AED run',
            'The cold read test',
            'Find the holes',
            'Fix, then test again',
          ],
        },
      },
      { say: 'Why time anything? The goal is a shock within a few minutes of the collapse. If the AED is too far, the plan fails however well it reads.' },
      {
        say: 'Resuscitation groups urge a first shock within about three to five minutes of a collapse. A good plan aims for the early end.',
        board: {
          title: 'The timing test',
          lines: [
            'Stand at the farthest point people play or work',
            'Walk to the AED, then back, with a stopwatch',
            'Add time to open the cabinet and get the pads on',
            'Target: pads on within about 3 minutes',
            'Over the target? Change something',
          ],
        },
      },
      { say: 'Do the whole test from the farthest place people use the building, not the nearest. The worst case decides whether the plan works.' },
      { say: 'Test by walking, never by acting out a collapse in front of people. Do not run through a crowd or shout, and tell the staff what you are doing.' },
      {
        lab: {
          title: 'Run the timing drill',
          at: 1,
          intro: 'Come to the treatment tables. A sample floor plan is laid out with a stopwatch beside it. Time the AED run for a collapse in the far corner.',
          steps: [
            {
              do: 'Start the clock at the collapse',
              see: 'The stopwatch starts at zero. Someone shouts for help, and the AED runner sets off 15 seconds later after the caller has been named.',
            },
            {
              do: 'Time the run to the AED',
              see: 'The AED is 360 feet away. A fast runner covers that in 40 seconds. At the cabinet it takes 10 seconds to open it and grab the AED.',
            },
            {
              do: 'Read the total',
              ask: 'The runner returns 40 seconds after leaving the cabinet. What time does the stopwatch show?',
              replies: ['65 seconds', '105 seconds', '145 seconds'],
              right: 1,
              why: '15 seconds before leaving, 40 seconds there, 10 at the cabinet and 40 back is 105 seconds, or 1 minute 45 seconds, before the pads can go on.',
            },
            {
              do: 'Compare with the target',
              ask: 'Applying the pads takes about 45 seconds after arrival. The target is 3 minutes. What do you see?',
              replies: ['Over the target', 'Inside the target, with about 30 seconds to spare', 'Impossible to tell'],
              right: 1,
              why: '105 plus 45 is 150 seconds, which is 2 minutes 30 seconds, so there are 30 seconds to spare. That is thin. A slower runner or a locked door would break it.',
            },
            {
              do: 'Write a fix',
              see: 'You note two ideas: a second AED near the far side, or a person posted at the far end during events. You will take both to the manager.',
            },
          ],
          record: 'In your own words: what does the stopwatch tell you that the written plan could not?',
          after: 'Now you have a number to show the manager. A number gets a decision faster than an opinion.',
        },
      },
      {
        solve: {
          title: 'Time to the AED',
          prompt: 'In your drill the runner leaves 15 seconds after the collapse, runs 360 feet at 9 feet a second to the cabinet, takes 10 seconds to grab the AED, and runs back the same way. After how many seconds does the AED reach the patient?',
          answer: 105,
          unit: 'seconds',
          hints: [
            'One way: 360 feet at 9 feet a second.',
            '360 ÷ 9 = 40 seconds each way. Add 15 to leave, 10 at the cabinet and the way back.',
          ],
          solution: '360 ÷ 9 = 40 s one way. 15 + 40 + 10 + 40 = 105 seconds.',
          after: 'That is 1 minute 45 seconds, and the pads are still to go on.',
        },
      },
      {
        solve: {
          title: 'Seconds to spare',
          prompt: 'The goal is pads on within 180 seconds of the collapse. The AED arrives at 105 seconds and the pads take 45 seconds to apply. How many seconds are to spare?',
          answer: 30,
          unit: 'seconds',
          hints: [
            'Pads on at 105 plus 45 seconds.',
            '105 + 45 = 150. The goal is 180. Subtract.',
          ],
          solution: '105 + 45 = 150 seconds. 180 − 150 = 30 seconds to spare.',
          after: 'Thirty seconds is thin. If a door is locked the plan fails, so plan for the bad day too.',
        },
      },
      {
        check: {
          ask: 'Your stopwatch test shows pads would go on at 4 minutes 20 seconds, past your 3-minute goal. What do you do?',
          replies: [
            'Keep the time quiet, since the plan is written',
            'Report it with a proposed fix, such as a closer AED or a posted runner',
            'Round it down to 3 minutes',
            'Change the goal to 5 minutes',
          ],
          right: 1,
          why: 'A test is only worth running if you act on what it finds. Report the number and propose a fix. Changing the goal or hiding the time protects the paper and not the patient.',
        },
      },
      { say: 'Fixes come in three sizes: change the page, change the place, or change who is where. Start with the cheapest that works.' },
      { say: 'Second test: the cold read. Give your page to someone who has never seen it, say "pretend someone collapsed," and watch where their eyes go.' },
      {
        say: 'Say nothing while they read. Watch for pauses and questions. Every question they ask is a hole in your page.',
        board: {
          title: 'The cold read test',
          lines: [
            'Give the page to someone who has not seen it',
            'Ask: where is the AED, and what do you say to 911?',
            'Say nothing; time their answers',
            'Write down every question they ask',
            'Fix each one on the page',
          ],
        },
      },
      {
        check: {
          ask: 'A tester takes two minutes to find the AED on your map. What does that tell you?',
          replies: [
            'The tester is slow',
            'The map is unclear, so change it and test again with someone else',
            'The AED is in the wrong building',
            'Nothing, since testers vary',
          ],
          right: 1,
          why: 'In an emergency, people are slower than testers. A map that costs a calm reader two minutes needs fixing. Simplify it and run the test again with a different person.',
        },
      },
      {
        say: 'After a fix, test again. Write each change on the page, and date the new version so the old one is not mistaken for it.',
        board: {
          title: 'Fix, then test again',
          lines: [
            'Problem: the AED is 360 feet from the court',
            'Cheap fix: post a runner near the far end at events',
            'Better fix: ask for a second AED nearby',
            'Then time it again and record the new number',
          ],
        },
      },
      { say: 'Keep your timing log with the plan. Dated numbers from before and after a fix are exactly what a manager wants to see.' },
      { say: 'A plan that has been tested twice and dated is far more trustworthy than a pretty one that has not been tested at all.' },
      {
        note: {
          prompt: 'Write the two biggest problems you expect your test to find, and how you will fix each.',
          example: 'The AED may be far from the court, so I will suggest a second one. The map may be crowded.',
        },
      },
      { pause: PAUSE },
      { say: 'So: time the run, test with a stranger, report what you find with a fix, and test again after changing it.' },
    ],
    recap: [
      'Time the walk from the farthest spot to the AED and back. Add the time to open the cabinet and place the pads.',
      'Aim for pads on within about three minutes of collapse. If you are over, report it with a proposed fix.',
      'Run a cold read test: a stranger reads the page and answers where the AED is and what to tell 911.',
      'Every question the tester asks is a hole to fix. Change it, then test again with someone new.',
    ],
    words: [
      { term: 'timing test', means: 'a walk-through with a stopwatch to see how fast help could reach a patient' },
      { term: 'cold read', means: 'a test where someone who has never seen a page tries to use it' },
      { term: 'spare time', means: 'the seconds left under a goal after all the steps are added up' },
      { term: 'revision', means: 'a changed version of a document made after testing' },
    ],
    homework: {
      deed: 'Project step 3: time the AED run and run a cold read test',
      how: '1. At your venue, stand at the farthest place people use. 2. Walk, do not run, to the AED and back with a stopwatch app, and write down both times. 3. Double the one-way time, add 15 seconds to set off, 10 for the cabinet and 45 for the pads, and compare to 180 seconds. A walker is slower than a runner, so this is the cautious number. 4. Give your page to one person who has not seen it and ask where the AED is and what they would tell 911. Write down every question. 5. Fix three things on the page and save a second version. Do not act out an emergency, run through people or touch the AED.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'at201-16',
    title: 'Your project: hand it in and show it',
    minutes: 12,
    goals: [
      'Hand the plan to the person in charge and ask for a decision',
      'Describe the project on a résumé and in an interview',
      'Name the next steps toward a career in athletic training',
    ],
    steps: [
      {
        say: 'Last step. A plan in a folder helps nobody. Today you give it to the person who can use it, and then you learn how to talk about it.',
        board: {
          title: 'AT 201 · Lesson 16: Finish and show',
          lines: [
            'Hand it to the person in charge',
            'Keep a copy and a record',
            'Put it on a résumé',
            'Say it in an interview',
          ],
        },
      },
      { say: 'Ask for something specific. "Would you post this by the AED and the front desk?" gets a yes or no. "What do you think?" gets a shrug.' },
      {
        say: 'Hand over the page, your timing numbers and any findings, in a short, friendly meeting or email. Keep it brief and factual.',
        board: {
          title: 'What to hand over',
          lines: [
            'The one-page plan, dated, as a PDF',
            'Your timing result with the numbers',
            'Findings, such as a locked AED or a far AED',
            'One request: post it, or review it yearly',
            'A thank-you for their time',
          ],
        },
      },
      { say: 'Hold the handoff to ten minutes. Bring a printed copy, so the manager can pin it up that day and does not need to find a printer.' },
      { say: 'Be gracious about problems. A manager who feels blamed stops listening. Say "here is what I found, and here is something that might help."' },
      {
        check: {
          ask: 'You found the AED battery indicator showing a warning. How do you tell the manager?',
          replies: [
            '"Your staff has been careless."',
            '"The AED showed a warning light. Could someone check it? I noted where and when."',
            'Say nothing, to avoid trouble',
            'Fix it yourself by opening it',
          ],
          right: 1,
          why: 'State what you saw and ask for a check. Do not blame, and do not open or repair equipment that is not yours. The warning light needs the person responsible to act.',
        },
      },
      { say: 'Keep your record. A folder with the plan, timing log, notes and a dated photo of the map is a small portfolio. Keep a paper copy too.' },
      {
        say: 'Now put it into words for a résumé. One or two lines, each starting with a verb, each with a number if you have one.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Start with a verb: wrote, timed, tested, presented',
            'Say what and for whom: a plan for a campus gym',
            'Add a number: a 105-second AED run',
            'Say the result: presented to the director',
            'Avoid: helped with, responsible for',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write one or two résumé bullet points about your emergency-plan project. Start each with a strong verb, include a number, and avoid "helped with" and "responsible for".',
          starter: 'Helped with safety stuff.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Starts with a strong verb', uses: '^\\W*(wrote|created|built|timed|tested|designed|presented|developed|mapped)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions the plan or AED', uses: 'plan|AED|emergency', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'helped with|responsible for|safety stuff', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as "Wrote" or "Timed", then say what and for where.',
            'Add a number, such as seconds or pages, and the result: "presented to the recreation director".',
          ],
          solution: 'Wrote and tested a one-page emergency action plan for a campus gym, timing the AED run at 105 seconds. Presented the plan and three findings to the recreation director, who agreed to post it by the front desk.',
          review: 'Strong verb, a specific venue, a number, a result. No weak phrases and no exaggeration.',
          after: 'That line is specific and checkable. The numbers and the result are the sample’s: write only what is true of your own project, because an employer can ask about every word.',
        },
      },
      { say: 'In an interview someone will say, "Tell me about a project." Use four parts: the situation, the task, what you did, and the result.' },
      {
        say: 'Say it out loud once or twice before you need it. Here is a sample, in about thirty seconds, with example numbers. Use only your own true ones.',
        board: {
          title: 'The interview answer',
          lines: [
            'Situation: the gym had an old, vague emergency plan',
            'Task: write one a stranger could follow',
            'Action: walked it, timed the AED run, tested it cold',
            'Result: 105 seconds, three fixes, posted by the desk',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what you would do differently. Which answer is best?',
          replies: [
            '"Nothing, it was perfect."',
            '"I would test with more people, since my first tester knew the building."',
            '"I do not remember."',
            '"I would pay someone else to do it."',
          ],
          right: 1,
          why: 'A real, specific lesson shows you looked critically at your own work. Claiming perfection sounds untrue, and a vague answer sounds unprepared.',
        },
      },
      { say: 'What to learn next. A real CPR and AED certificate, from the Red Cross or the American Heart Association, is step one. Many employers require it.' },
      {
        say: 'Then the road. In the U.S. an athletic trainer finishes an accredited master’s program and passes the BOC exam. Check the current list of programs.',
        board: {
          title: 'What to do next',
          lines: [
            'Get CPR/AED and first aid certified',
            'Take a Stop the Bleed class',
            'AT 202: Orthopedic Assessment, here in the Hall',
            'Shadow an athletic trainer for observation hours',
            'Accredited master’s program, then the BOC exam',
          ],
        },
      },
      {
        note: {
          prompt: 'Write what you are proudest of in this project, and the next step you will take toward athletic training.',
          example: 'I am proud I timed the AED run and found a real problem. Next I will sign up for a CPR class.',
        },
      },
      { pause: PAUSE },
      { say: 'So: hand it over with a request, keep your record, say it with a verb and a number, and take the next real step.' },
    ],
    recap: [
      'Hand the plan to the person in charge with your timing numbers, your findings and one specific request.',
      'Keep a portfolio: the dated plan, the timing log, your notes and a photo of the map.',
      'A résumé line starts with a verb, names what and for whom, and gives a number and a result.',
      'Next: CPR/AED certification, Stop the Bleed, shadowing a trainer, AT 202, then an accredited master’s program.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work samples that you can show an employer' },
      { term: 'résumé bullet', means: 'a short line that starts with a verb and states what you did and the result' },
      { term: 'observation hours', means: 'time spent watching a working athletic trainer, often required for applications' },
      { term: 'BOC exam', means: 'the national certification test an athletic trainer passes to earn the ATC credential' },
    ],
    homework: {
      deed: 'Project step 4: hand in the plan and write it up for your résumé',
      how: '1. Give the final plan to the manager or coach, with your timing result and findings, and ask for one thing: post it, or review it each year. 2. Thank them and ask if they can give one sentence of feedback. 3. Make a folder with the plan PDF, your timing log, your notes and a photo of the map. 4. Write two résumé lines for the project. 5. Look up a Red Cross or American Heart Association CPR course near you and book it. Keep the folder: it is your first portfolio piece.',
      link: 'https://www.bocatc.org',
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
  {
    ask: 'A team of 18 athletes holds 10 practices. Three athletes each miss 2 practices with the flu. How many athlete-exposures did the team log?',
    replies: ['180', '174', '168', '186'],
    right: 1,
    why: '18 × 10 = 180. The three athletes missed 3 × 2 = 6 practices, and absent athletes were not exposed. 180 − 6 = 174.',
  },
  {
    ask: 'A team had 4 injuries in 3,200 practice exposures and 6 injuries in 400 game exposures. What does the comparison show?',
    replies: [
      'Practices carry the higher rate because there were more of them',
      'The two rates are about equal because the counts are similar',
      'The game rate is about 12 times the practice rate',
      'The game rate is about twice the practice rate',
    ],
    right: 2,
    why: 'Practice rate: 4 ÷ 3,200 × 1,000 = 1.25. Game rate: 6 ÷ 400 × 1,000 = 15. 15 ÷ 1.25 = 12. Similar counts hide very different risk.',
  },
  {
    ask: 'A basketball player arrives with a fresh, swollen, painful ankle and says, "Just tape it so I can play." What do you do?',
    replies: [
      'Not tape it as a quick fix, and get a trained assessment first',
      'Tape it very tightly for compression',
      'Tape it and add a brace on top',
      'Tell him to run it out first',
    ],
    right: 0,
    why: 'Tape is not treatment for a fresh injury. A swollen, painful joint needs an assessment, and taping it can hide a sign that something is broken.',
  },
  {
    ask: 'During CPR the compressor’s pushes are getting shallow after two minutes. What is the best fix?',
    replies: [
      'Tell him to push harder and keep going alone',
      'Stop CPR so he can rest for a minute',
      'Wait until the AED arrives to swap',
      'Swap compressors on a count, with the next rescuer ready beside him',
    ],
    right: 3,
    why: 'Quality falls fast as rescuers tire. A quick swap about every two minutes, with the next person already in position, keeps pauses short and compressions deep.',
  },
  {
    ask: 'A player weighs 160.0 lb before practice and 157.6 lb after. What percent of his body weight did he lose?',
    replies: ['2.4%', '1.5%', '15%', '0.15%'],
    right: 1,
    why: 'He lost 2.4 lb. 2.4 ÷ 160.0 = 0.015, which is 1.5 percent of his body weight.',
  },
  {
    ask: 'Before a game you find the AED pads are past their expiry date and a dated spare set is in your bag. What do you do?',
    replies: [
      'Use them anyway, since a date is only a suggestion',
      'Take the AED off the equipment list',
      'Put in the spare set and tell the school to replace the pads',
      'Wait to see whether an emergency happens',
    ],
    right: 2,
    why: 'Expired pads may not stick or conduct well. Swap in the dated spare before play, and tell whoever buys supplies so the AED is ready for every event.',
  },
  {
    ask: 'A player hurt his wrist. Which is the best line in a text to his parent?',
    replies: [
      'He fell on his wrist and it is swollen. A doctor needs to see it, and he cannot play until cleared.',
      'It is only a sprain, and he will be fine by Friday.',
      'It is broken, and he is out for the season.',
      'There is nothing to worry about.',
    ],
    right: 0,
    why: 'It states what happened and what you saw, names the next step, and leaves the diagnosis and clearance to the physician. Reassurance and guesses can turn out wrong.',
  },
  {
    ask: 'A teammate asks you what is wrong with an injured player. What do you say?',
    replies: [
      'It looks like a bad sprain.',
      'Ask the coach.',
      'He may be out for the season.',
      'I cannot share an athlete’s health information. You could ask him.',
    ],
    right: 3,
    why: 'Health information belongs to the athlete. A short, kind refusal that sends the teammate to the person who owns the information protects his privacy.',
  },
  {
    ask: 'Your stopwatch test shows the AED round trip is much longer than your goal. What do you do?',
    replies: [
      'Leave it, since the plan is already written',
      'Report it to the person in charge with a fix, such as a closer AED or a posted runner',
      'Delete the number from your notes',
      'Change the goal to match the result',
    ],
    right: 1,
    why: 'A test matters only if you act on it. Report the number plainly and propose something that would fix it.',
  },
  {
    ask: 'Which résumé line best describes a student’s emergency-plan project?',
    replies: [
      'Helped with safety stuff.',
      'Responsible for emergencies at the gym.',
      'Wrote and timed a one-page emergency plan for a campus gym and presented it to its director.',
      'Wrote a plan.',
    ],
    right: 2,
    why: 'It starts with a strong verb, says what and for whom, and states a result. The others are vague or use weak phrases that give an employer nothing to ask about.',
  },
];
