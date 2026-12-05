// AT 302 — Medical Conditions & Practice. Professor Priya Raghunathan, the
// Treatment Room (the Training Hall, Laurelcrest). Concussion, the illnesses
// an athletic trainer meets (asthma, diabetes, infection), the clinical record,
// the law and ethics of the work, and the three places the work is done. Its
// stations: 0 the demonstration table, 1 the treatment tables (Bea is the
// practice patient), 2 the taping bench (Marcus, the student trainer). Needs
// AT 202. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'at302-1',
    title: 'Concussion: recognizing and managing',
    minutes: 13,
    goals: [
      'Tell the signs and symptoms of a concussion from the red flags that mean 911',
      'Run a calm sideline check and keep the athlete out of play',
      'Lay out the stepwise return to learning and to sport',
    ],
    steps: [
      {
        say: "Welcome to the Treatment Room. I'm Professor Raghunathan. Today is the injury I was called to most, and the one that is easiest to miss.",
        board: {
          title: 'AT 302 · Lesson 1: Concussion',
          lines: [
            'What it is, and what it is not',
            'Signs you see, symptoms you hear about',
            'Red flags: the ones that mean 911',
            'Sideline check, then a stepwise return',
          ],
        },
      },
      { say: 'Twenty years on a sideline taught me this: the athlete who says "I am fine" is the one you watch hardest.' },
      {
        say: 'A concussion is a brain injury caused by a blow to the head, neck or body that sends force through the brain. It disturbs how the brain works.',
        board: {
          title: 'What a concussion is',
          lines: [
            'A blow to the head, neck or body shakes the brain',
            'The injury is to how the brain works, not its structure',
            'So CT and MRI scans are usually normal',
            'The diagnosis is made by history and exam',
            'No helmet prevents one completely',
          ],
        },
      },
      { say: 'Notice what is not on that board: being knocked out. Most athletes with a concussion never lose consciousness. Do not wait for it.' },
      {
        say: 'You will meet it two ways. Signs are what you can see. Symptoms are what the athlete tells you.',
        board: {
          title: 'Signs and symptoms',
          lines: [
            'SIGNS (you see): dazed, slow to get up, clumsy, blank stare',
            '  forgets plays or the score, answers slowly',
            'SYMPTOMS (they feel): headache, dizzy, nausea, foggy',
            '  light or noise bothers them, "I do not feel right"',
            'They can start minutes to hours after the hit',
          ],
        },
      },
      {
        check: {
          ask: 'After a collision, a lacrosse player stands slowly and says she is fine. She asks you, twice, what the score is. What is that?',
          replies: [
            'A sign of a possible concussion',
            'Nothing, since she was not knocked out',
            'A sign she is out of shape',
          ],
          right: 0,
          why: 'Repeating a question is a memory problem you can see. She is not unconscious, but she may have a concussion. Remove her and do a full check.',
        },
      },
      {
        say: 'The rule is short, and you will say it all your career: when in doubt, sit them out. Suspected means out. Not "out for a play" — out for the day.',
        board: {
          title: 'The rule',
          lines: [
            'Suspected concussion = removed from play, today',
            'An athlete may not return the same day',
            'Never leave the athlete alone',
            'The athlete\'s "I am fine" does not decide it',
            'A health care provider clears the return',
          ],
        },
      },
      {
        say: 'Now the dangerous ones. A small number of head injuries are bleeding or swelling, not a plain concussion. These are red flags.',
        board: {
          title: 'Red flags: call 911',
          lines: [
            'Drowsy, or cannot be woken',
            'Headache that gets worse; repeated vomiting',
            'Seizure, or weakness or numbness in arms or legs',
            'One pupil larger than the other; slurred speech',
            'More confused or agitated; loss of consciousness',
          ],
        },
      },
      {
        check: {
          ask: 'An hour after a head knock, a wrestler vomits twice and says his headache is getting worse. What do you do?',
          replies: [
            'Give him water and recheck in the morning',
            'Call 911 and keep him still',
            'Let him rest in the locker room',
          ],
          right: 1,
          why: 'Repeated vomiting and a worsening headache are red flags for bleeding in or around the brain. That is an emergency, and he is never left alone.',
        },
      },
      {
        lab: {
          title: 'The sideline check',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a player who took an elbow to the head. You run the check. Stay calm.',
          steps: [
            {
              do: 'Ask what she remembers about the game',
              see: 'Bea blinks, looks off, then says, "Um — we are playing — who are we playing?" She cannot say the score or what half it is.',
            },
            {
              do: 'Hear her out when she asks to go back in',
              ask: 'Bea says, "I am fine. Put me back in." What is your answer?',
              replies: [
                'Yes, if she can name today\'s date',
                'No. She is out for the day and stays with you',
                'Yes, after ten minutes if her headache fades',
              ],
              right: 1,
              why: 'Passing a few questions does not clear her. The rule is no return the same day, and a suspected concussion is never left alone.',
            },
            {
              do: 'Test balance: feet together, then one foot, then heel to toe',
              see: 'She tries each stance for 20 seconds with her hands on her hips and eyes closed. You count her errors: she steps out of the heel-to-toe stance twice and sways in the other two.',
            },
            {
              do: 'Check for red flags',
              ask: 'Which finding would turn this into a 911 call right now?',
              replies: [
                'Her headache is a little better',
                'She is tired after the hit',
                'One pupil is larger than the other and she is drowsy',
              ],
              right: 2,
              why: 'Unequal pupils and drowsiness suggest pressure inside the skull. A tired athlete with a mild headache is a concussion to manage. These two are an emergency.',
            },
            {
              do: 'Write the plan and tell her',
              see: 'No return today. She goes home with a responsible adult, not alone. Her parents get written instructions about warning signs, and she sees a physician before any return.',
            },
          ],
          record: 'In your own words: why do you take away the choice from an athlete who says she feels fine?',
          after: 'That is the job. You are kind, you are calm, and you do not move. Bea, thank you.',
        },
      },
      { say: 'At a game you use a standard form, the SCAT6: a symptom score, memory and orientation questions, months backward, a balance test and a neck exam.' },
      {
        say: 'Management has changed. Years ago the advice was a dark room for weeks. Now the evidence favors a short rest, then gradual, light activity.',
        board: {
          title: 'Return to sport: six steps',
          lines: [
            '1 symptom-limited daily activity',
            '2 light aerobic exercise (walking, stationary bike)',
            '3 sport-specific movement, no head-impact risk',
            '4 non-contact training drills',
            '5 full-contact practice, after medical clearance',
          ],
        },
      },
      { say: 'Step 6 is back to the game. Each step takes at least 24 hours, and symptoms must not return. If they do, drop back a step and try again.' },
      { say: 'School comes first. The brain also has to read and focus. A student eases back: light reading at home, then part days with breaks, then a full day.' },
      { say: 'Recovery varies. Many adults feel normal within a few weeks. Children and teens often take longer, up to a month, so patience is part of your care.' },
      {
        solve: {
          title: 'The earliest return',
          prompt: 'A player with no symptoms at rest starts step 2 (light aerobic exercise) on Monday morning. Each step lasts at least 24 hours and everything goes perfectly. On what day does he first start step 6, a full return to sport?',
          answer: 'Friday',
          accept: ['Fri'],
          hints: [
            'Count the steps from 2 to 6. Each one needs at least a day.',
            'Step 2 Monday, step 3 Tuesday, step 4 Wednesday, step 5 Thursday. So step 6 is the next day.',
          ],
          solution: 'Step 2 on Monday, step 3 on Tuesday, step 4 on Wednesday, step 5 on Thursday. Step 6 starts on Friday at the earliest. Any return of symptoms sends him back a step.',
          after: 'And Friday only if every step goes perfectly and a physician has cleared full contact. A real return often takes longer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is "when in doubt, sit them out" the rule, and why does the athlete not get a vote?',
          look: ['symptoms', 'report', 'brain', 'second', 'cleared'],
          model: 'Athletes under-report because they want to play, and the injury itself can cloud judgment. A second hit before the brain has recovered can make things worse. So the trainer removes the athlete and a health care provider clears the return.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: see the signs, take them out, watch for the red flags, and bring them back one step at a time.' },
    ],
    recap: [
      'A concussion is a brain injury from force to the head, neck or body. Scans are usually normal, and few athletes are knocked out.',
      'Signs are what you see, symptoms are what they report. Suspected means removed from play that day, and never alone.',
      'Red flags (worsening headache, repeated vomiting, seizure, unequal pupils, drowsiness) mean 911.',
      'Return is gradual: short rest, then six steps of at least a day each, with school first and a clinician clearing contact.',
    ],
    words: [
      { term: 'concussion', means: 'a brain injury from force to the head, neck or body that changes how the brain works' },
      { term: 'sign', means: 'something an observer can see or measure, like a stumble or a blank stare' },
      { term: 'symptom', means: 'something the athlete feels and reports, like a headache or fog' },
      { term: 'red flag', means: 'a finding that means a possible emergency, such as repeated vomiting or one pupil larger than the other' },
      { term: 'SCAT6', means: 'a standard sideline form for assessing a suspected concussion' },
      { term: 'graded return', means: 'a stepwise plan back to sport, where each step is passed before the next' },
    ],
    homework: {
      deed: 'Look up your state\'s youth concussion law and list its rules',
      how: 'Search for your state\'s youth sports concussion law (every state has one). On paper, write down what it requires: usually education for coaches, parents and athletes, removal from play when a concussion is suspected, and written clearance by a health care provider before return. Note anything your state does differently.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'at302-2',
    title: 'Illness, diabetes and asthma in athletes',
    minutes: 13,
    goals: [
      'Help an athlete in an asthma attack, and read a peak flow',
      'Treat low blood sugar with the rule of 15 and know when to call 911',
      'Decide when an athlete with an infection may practice',
    ],
    steps: [
      {
        say: 'Not every athlete at your table has a sore knee. Some have a cold, a rash, a low blood sugar. You are often the only health professional there.',
        board: {
          title: 'AT 302 · Lesson 2: Illness in athletes',
          lines: [
            'Asthma: air in, air out',
            'Diabetes: low and high blood sugar',
            'Infections: who plays, who rests',
            'Know your athlete before the whistle',
          ],
        },
      },
      {
        say: 'Asthma is a long-term condition where the airways inflame and narrow. It is common in athletes, even elite ones.',
        board: {
          title: 'Asthma in sport',
          lines: [
            'Airways swell and tighten: wheeze, cough, chest tight',
            'Triggers: exercise, cold dry air, pollen, smoke, colds',
            'Exercise-induced: starts 5–20 minutes in, or just after',
            'Warm-up and a pre-exercise puff can prevent it',
          ],
        },
      },
      { say: 'Two kinds of medicine. A controller is taken daily to calm the airways. A rescue inhaler, usually albuterol, opens them in minutes.' },
      { say: 'Use only the athlete\'s own prescribed inhaler, ideally with a spacer, and follow the written action plan. Never lend one athlete\'s medicine.' },
      {
        check: {
          ask: 'A cross-country runner starts to wheeze at mile two and can only say a few words at a time. Her daily controller inhaler is in her bag. What first?',
          replies: [
            'Give her the controller puffs',
            'Stop her, sit her up, and help her use her rescue inhaler',
            'Have her run it off slowly',
          ],
          right: 1,
          why: 'The controller does not work in an attack. Stop the activity, sit her up, and use her own rescue inhaler. Calling 911 is next if she does not improve.',
        },
      },
      {
        lab: {
          title: 'Helping an athlete in an attack',
          at: 1,
          intro: 'Bea is playing a swimmer who started wheezing on the pool deck. We will walk through it, step by step, at the treatment table.',
          steps: [
            {
              do: 'Stop her activity and sit her upright',
              see: 'Bea sits leaning forward with her hands on her knees. She speaks in short bursts: "Can\'t... catch... my breath." You hear a wheeze on each breath out.',
            },
            {
              do: 'Help her with her rescue inhaler and a spacer',
              see: 'You shake it, attach the spacer, and she exhales fully. One puff goes in, and she breathes in slowly and holds it for about ten seconds. You wait about a minute between puffs.',
            },
            {
              do: 'Watch her for five to ten minutes',
              ask: 'She still can only speak a word or two and her lips look bluish. What do you do?',
              replies: [
                'Wait another fifteen minutes',
                'Call 911 and keep helping her with her action plan',
                'Send her to the bench to rest',
              ],
              right: 1,
              why: 'Struggling to speak and blue lips mean the rescue medicine is not enough. That is an emergency. Call 911 and keep following her plan while you wait.',
            },
            {
              do: 'Document it',
              see: 'You write the time it started, what she was doing, the inhaler and number of puffs, how she responded, and who you told. The note is the same whether it ended at the pool or in the hospital.',
            },
          ],
          record: 'In your own words: how do you know the rescue inhaler is not working?',
          after: 'Good. Most attacks calm down with the plan. The skill is to recognize the one that does not.',
        },
      },
      {
        say: 'Some athletes track their breathing with a peak flow meter. It measures how fast they can blow air out. Their personal best is the benchmark.',
        board: {
          title: 'Peak flow zones',
          lines: [
            'Green: 80–100% of personal best. Go ahead.',
            'Yellow: 50–79%. Caution: use the rescue plan.',
            'Red: below 50%. Danger: medicine and medical help.',
            'percent = reading ÷ personal best × 100',
          ],
        },
      },
      {
        solve: {
          title: 'Reading a peak flow',
          prompt: 'An athlete\'s personal best peak flow is 520 L/min. Today she blows 338 L/min. What percent of her personal best is that?',
          answer: 65,
          unit: '%',
          hints: [
            'Divide her reading by her personal best.',
            '338 ÷ 520 = 0.65. Then multiply by 100.',
          ],
          solution: '338 ÷ 520 = 0.65, so 65% of her best. That is in the yellow zone (50 to 79%): caution, use the rescue plan.',
          after: 'Yellow. She uses her plan and you keep watching. Under 50% would be the red zone.',
        },
      },
      {
        say: 'Diabetes is the body\'s trouble with blood sugar. In type 1, the body makes no insulin, so the athlete takes it. In type 2, the body resists insulin.',
        board: {
          title: 'Diabetes and exercise',
          lines: [
            'Type 1: the body makes no insulin; insulin is taken',
            'Type 2: the body resists insulin',
            'Exercise lowers blood sugar, even hours afterward',
            'LOW is the danger: below 70 mg/dL',
            'Shaky, sweaty, hungry, pale, confused, irritable',
          ],
        },
      },
      {
        say: 'Low blood sugar is treated with fast sugar, right now. The standard is the rule of 15: fifteen grams of fast carbohydrate, then wait fifteen minutes.',
        board: {
          title: 'The rule of 15',
          lines: [
            '1 give 15 g fast carbs: 4 oz juice, or 3–4 glucose tablets',
            '2 wait 15 minutes, recheck the sugar',
            '3 still below 70? repeat',
            'Unconscious or cannot swallow: nothing by mouth, call 911',
            'Then food, and tell the athlete\'s doctor',
          ],
        },
      },
      {
        check: {
          ask: 'A diabetic soccer player is shaky and sweaty. His meter reads 58 mg/dL, and he can drink. After 15 minutes of juice it reads 64. What now?',
          replies: [
            'He is fine to play now',
            'Give another 15 grams and recheck in 15 minutes',
            'Give a large meal and send him back in',
          ],
          right: 1,
          why: '64 is still below 70, so you repeat the rule of 15. Only after he is back above 70 and feels well does the plan move on.',
        },
      },
      { say: 'Too high is a problem too. Very high sugar, especially with ketones, can make hard exercise unsafe. Follow the athlete\'s plan and call the doctor.' },
      { say: 'Low sugar comes on fast; high sugar builds over hours. You carry glucose, not insulin. Glucagon is only for the trained, as the athlete\'s plan says.' },
      {
        say: 'Infections run through teams. Start with the neck check: symptoms above the neck, like a stuffy nose, are often fine to train with.',
        board: {
          title: 'The neck check, and when to stop',
          lines: [
            'Above the neck only: light training may be OK',
            'Below the neck: chest congestion, body aches, vomiting',
            'Fever of 100.4°F (38°C) or higher: no practice',
            'Mono: no contact or heavy lifting for at least 3 weeks',
            'Skin sores: cover, report, do not share towels',
          ],
        },
      },
      { say: 'Mono can enlarge the spleen, and a hit there can rupture it. That is why contact waits until a physician says it is safe, often at least a month.' },
      {
        check: {
          ask: 'A basketball player has a fever of 101°F, a cough and body aches. He wants to play tonight. What is your call?',
          replies: [
            'He plays but only half the game',
            'He sits out: fever and a below-the-neck illness',
            'He plays if he takes a fever reducer',
          ],
          right: 1,
          why: 'Fever and body aches are below-the-neck signs. Training with a fever stresses the heart and spreads the illness. A fever reducer only hides the number.',
        },
      },
      {
        note: {
          prompt: 'Write the rule of 15 in your own words, as if telling a new trainer who has never seen low blood sugar.',
          example: 'Give 15 grams of fast sugar, like juice. Wait 15 minutes, recheck. Repeat until above 70. If they cannot swallow, call 911.',
        },
      },
      { pause: PAUSE },
      { say: 'In all three, the winning habit is the same: know the athlete\'s plan before the game, and have the tools in your bag.' },
    ],
    recap: [
      'In an asthma attack: stop activity, sit upright, use the athlete\'s own rescue inhaler. Trouble speaking or blue lips means 911.',
      'Peak flow is read against a personal best: green is 80% or more, yellow 50 to 79%, red below 50%.',
      'Low blood sugar is below 70 mg/dL. Give 15 grams of fast carbs, wait 15 minutes, recheck, repeat. If they cannot swallow, call 911.',
      'Use the neck check for illness. Fever or illness below the neck means rest, and mono means no contact until a physician clears it.',
    ],
    words: [
      { term: 'exercise-induced bronchoconstriction', means: 'airways narrowing during or after hard exercise' },
      { term: 'rescue inhaler', means: 'quick-acting medicine, usually albuterol, that opens the airways in an attack' },
      { term: 'peak flow', means: 'how fast a person can blow air out; a measure of how open the airways are' },
      { term: 'hypoglycemia', means: 'low blood sugar, below 70 mg/dL, treated with fast carbohydrate' },
      { term: 'rule of 15', means: '15 grams of fast carbs, wait 15 minutes, recheck, repeat if still low' },
      { term: 'neck check', means: 'a rule of thumb: symptoms only above the neck may allow light training, below the neck means rest' },
    ],
    homework: {
      deed: 'Write an asthma or low-blood-sugar action plan on one page',
      how: 'Choose asthma or low blood sugar. On one page, write the plan you would follow as a trainer: the signs, each step in order, the time limits, and exactly when you call 911. Show it to a friend or family member and ask them to find any step that is unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'at302-3',
    title: 'Documentation, law and ethics',
    minutes: 14,
    goals: [
      'Write a clear SOAP note of facts, not guesses',
      'Explain who may see an athlete\'s health information',
      'Name the four parts of negligence and how a good record protects everyone',
    ],
    steps: [
      {
        say: 'If it was not written down, in court it was not done. Today is the least glamorous lesson, and it protects you, the athlete and the team.',
        board: {
          title: 'AT 302 · Lesson 3: Records, law, ethics',
          lines: [
            'The SOAP note',
            'Keeping a clean record',
            'Privacy and consent',
            'Negligence and scope, and the code of ethics',
          ],
        },
      },
      {
        say: 'A record does four jobs. It tells the next provider what you found, shows progress, supports insurance, and is your legal memory.',
      },
      {
        say: 'Most injury notes follow one order, called SOAP: four headings in a fixed order, so anyone can find what they need.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S Subjective: what the athlete says; history, how it happened',
            'O Objective: what you see and measure (swelling, motion)',
            'A Assessment: your clinical impression',
            'P Plan: treatment, referral, follow-up, return status',
          ],
        },
      },
      { say: 'A trick: S is what they told you, O is what you could photograph or measure. If a camera could not record it, it is not O.' },
      {
        check: {
          ask: 'Which line belongs under O, Objective?',
          replies: [
            'She says it hurts when she jumps',
            'Swelling over the outer ankle; she walks four steps with a limp',
            'Probably a sprain from her old injury',
          ],
          right: 1,
          why: 'Swelling and a measured walk are things you observed. What she says is S, and "probably a sprain" is your impression, so it goes under A.',
        },
      },
      {
        say: 'Write facts, not opinions. Write what you saw and did, not what you suspect about the athlete\'s attitude or someone else\'s fault.',
        board: {
          title: 'A clean record',
          lines: [
            'Date, time and your signature on every entry',
            'Facts and measurements, not blame or guesses',
            'What you did, what you told the athlete and parents',
            'Note when advice was refused, and who was told',
            'Never erase: one line through, initial and date',
          ],
        },
      },
      { say: 'A late entry is allowed, but mark it as late, with today\'s date and time. Never backdate. A changed record looks like a hidden record.' },
      {
        lab: {
          title: 'Charting a sprain',
          at: 1,
          intro: 'Back to the treatment tables. Bea\'s ankle is ready, and we will chart it well, one line at a time.',
          steps: [
            {
              do: 'Take the history from Bea',
              see: 'Bea says she landed on another player\'s foot at 4:10 PM Tuesday and rolled her ankle. Her pain is 6 out of 10, and she heard no pop.',
            },
            {
              do: 'Examine her ankle',
              see: 'There is swelling over the outer ankle, tenderness over the ligament in front of the outer bone, and no tenderness at the tip of either bone. She takes four steps, limping.',
            },
            {
              do: 'Choose the entry for the Objective line',
              ask: 'Which is the best Objective line?',
              replies: [
                'Outer ankle is swollen; she limped four steps; no bone-tip tenderness',
                'Bad sprain; she is being dramatic',
                'She seems to have rolled it from the bad tape job',
              ],
              right: 0,
              why: 'Only the first states what was observed. The others are opinion and blame, which can be quoted back at you and have no place in a medical record.',
            },
            {
              do: 'Make a mistake in the note, then fix it',
              ask: 'You wrote "left ankle" but it was her right. How do you fix it?',
              replies: [
                'Scribble it out so it cannot be read',
                'One line through it, write "right," then initial and date',
                'Rewrite the whole note and throw out the first',
              ],
              right: 1,
              why: 'A single line keeps the original readable, and your initials and date show who changed it and when. Hiding or replacing a record can look like concealment.',
            },
          ],
          record: 'In your own words: why is "never erase" a rule?',
          after: 'Clean, factual, signed. That note will still make sense in five years.',
        },
      },
      {
        code: {
          title: 'Write the SOAP note',
          kind: 'write',
          prompt: 'Write a SOAP note for this case in four lines that begin S:, O:, A: and P:. Maya, 16, soccer. At 4:10 PM Tuesday she landed from a header and rolled her right ankle. Pain is 6 out of 10. There is swelling over the outer ankle, tenderness over the ligament, none over the bone tips, and she took four steps with a limp. Keep to the facts.',
          starter: 'S: \nO: \nA: \nP: ',
          tests: [
            { name: 'Has an S: line', uses: '^\\s*S:', flags: 'im' },
            { name: 'Has an O: line', uses: '^\\s*O:', flags: 'im' },
            { name: 'Has an A: line', uses: '^\\s*A:', flags: 'im' },
            { name: 'Has a P: line', uses: '^\\s*P:', flags: 'im' },
            { name: 'Records the pain as 6 out of 10', uses: '6\\s*(/|out of)\\s*10', flags: 'i' },
            { name: 'Records the four steps and the limp', uses: 'four steps|4 steps', flags: 'i' },
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'No opinion or blame words', lacks: 'obviously|clearly|dramatic|lazy|careless|faking|her fault', flags: 'i' },
            { name: 'The plan says when she is rechecked or referred', uses: 're-?check|refer|follow[- ]?up', flags: 'i' },
          ],
          hints: [
            'S is what Maya told you: who, what happened, when, her pain. O is what you saw and measured.',
            'A is your best impression in a few words, for example a likely ankle sprain. P says what you will do and when she is rechecked or referred.',
          ],
          solution: 'S: Maya, 16, soccer. Landed from a header at 4:10 PM Tuesday and rolled her right ankle. Pain 6 out of 10.\nO: Swelling over the outer right ankle. Tender over the ligament, no tenderness over the bone tips. Walked four steps with a limp.\nA: Likely lateral ankle sprain. No exam finding suggesting a fracture.\nP: Rest from practice, ice, compression, elevation. Re-check Wednesday. Refer to the team physician if she cannot bear weight or pain worsens.',
          review: 'Facts in S and O, an impression in A, a concrete plan in P. No blame, no guesses stated as facts.',
          after: 'Read it back: could another trainer pick up where you left off? Yes. That is the test.',
        },
      },
      {
        say: 'Privacy. In a clinic, records fall under the federal law HIPAA. In a school they are usually education records under another law, FERPA.',
        board: {
          title: 'Who may see the record',
          lines: [
            'Clinic or hospital: HIPAA',
            'School records: usually FERPA (check your employer)',
            'Share what each person needs to know',
            'Coach needs: playing status (full, limited, out)',
            'The diagnosis needs the athlete\'s OK (or parent\'s)',
          ],
        },
      },
      {
        check: {
          ask: 'A coach asks why your injured player is out of Saturday\'s game. The player has not agreed to share anything. What do you tell the coach?',
          replies: [
            'Everything in the chart, since he is the coach',
            'That the player is out, and when you expect to update the status',
            'Nothing, even whether the player can play',
          ],
          right: 1,
          why: 'A coach needs the playing status to run the team. The diagnosis and details belong to the athlete unless they agree, or a policy and the law allow more.',
        },
      },
      {
        say: 'Consent. A minor\'s parent or guardian gives consent, except in an emergency. An adult athlete can say no to your care, and you document that.',
      },
      {
        say: 'Your scope of practice is set by state law, and most states license trainers. You work under a physician\'s direction, within that scope.',
      },
      {
        say: 'Negligence is the legal idea behind most claims. It needs all four parts, shown on the board.',
        board: {
          title: 'Negligence: four parts',
          lines: [
            'Duty: you owed this athlete care',
            'Breach: you fell below the standard of care',
            'Causation: the breach caused the harm',
            'Damages: the athlete was actually harmed',
            'Standard: what a reasonable trainer would do',
          ],
        },
      },
      {
        say: 'Your record shows the standard of care. Ethics asks for more than the law: respect the athlete\'s choice, do good, avoid harm, be fair.',
      },
      {
        explain: {
          ask: 'A coach says the star player has to play Friday and your exam says she should sit. What do you do, and what do you write?',
          look: ['physician', 'document', 'athlete', 'health', 'supervisor'],
          model: 'I put the athlete\'s health first and follow the medical return rules, with the team physician making the final decision, not the coach. I tell the coach the status, notify my supervisor if there is pressure, and document the exam, my recommendation and who I told.',
        },
      },
      { pause: PAUSE },
      { say: 'Good records and honest ethics are boring most days. On the one day they are not, they are everything.' },
    ],
    recap: [
      'A SOAP note has four parts in order: what the athlete says (S), what you observe and measure (O), your impression (A), and your plan (P).',
      'Records are dated, timed, signed and factual. Never erase: one line, your initials and the date.',
      'A coach gets playing status. The diagnosis belongs to the athlete. HIPAA covers clinics and FERPA usually covers school records.',
      'Negligence needs duty, breach, causation and damages. The athlete\'s health comes first, and the physician makes the return decision.',
    ],
    words: [
      { term: 'SOAP note', means: 'a standard note: subjective, objective, assessment, plan' },
      { term: 'HIPAA', means: 'the federal law protecting health information held by clinics, hospitals and insurers' },
      { term: 'FERPA', means: 'the federal law protecting student education records, which usually covers school records' },
      { term: 'scope of practice', means: 'what a profession may legally do, set by state law and employer protocols' },
      { term: 'negligence', means: 'harm caused by failing to act as a reasonable professional would; needs duty, breach, causation and damages' },
      { term: 'standard of care', means: 'what a reasonably careful trainer would do in the same situation' },
    ],
    homework: {
      deed: 'Write a SOAP note about a minor injury you or a friend had',
      how: 'Think of a real small injury (a blister, a jammed finger, a sore knee). Write a SOAP note about it in four lines, with no names, using only facts in S and O. Then read your O line aloud and strike anything a camera could not have recorded.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'at302-4',
    title: 'Working in a school, college or clinic',
    minutes: 13,
    goals: [
      'Compare the athletic trainer\'s work in schools, colleges and clinics',
      'Say who decides when an athlete returns, and who does not',
      'Describe an emergency action plan and its parts',
    ],
    steps: [
      {
        say: 'You have the medicine. Now, where do you use it? Today is about the jobs, the chain of command and the plan for the worst day.',
        board: {
          title: 'AT 302 · Lesson 4: Where trainers work',
          lines: [
            'High school, college, clinic',
            'Who decides: the chain of command',
            'The emergency action plan',
            'The career: degree, exam, license, learning',
          ],
        },
      },
      {
        say: 'High school first. Often you are the only trainer for several teams, and sometimes you are employed by a local hospital that serves the school.',
        board: {
          title: 'The high school trainer',
          lines: [
            'One trainer, many teams and many practices',
            'Practices after school, games at night and weekends',
            'Parents are involved; athletes are minors',
            'Few resources: you teach, tape, treat and call',
          ],
        },
      },
      {
        say: 'Your athletes are teenagers, so you also work with parents and explain things at their level. You may notice trouble others miss.',
      },
      {
        say: 'College next: more staff and equipment, a team physician, often one sport each. Most athletes are adults and consent for themselves.',
        board: {
          title: 'College and clinic',
          lines: [
            'College: team physician, rehab staff, one sport each',
            'Travel with the team; heavy schedule',
            'Adult athletes consent for themselves',
            'Clinic: outpatient sports medicine, with PTs and doctors',
            'Clinic work is by appointment, with insurance billing',
          ],
        },
      },
      {
        say: 'Other jobs exist too: professional teams, military, the performing arts, industry. The skills are the same, and the setting changes.',
      },
      { say: 'Whatever the setting, the trainer is a member of a team, never the whole team. Knowing who to call is a clinical skill.' },
      {
        say: 'Now who decides. Athletic trainers work under a physician. A coach decides the lineup, never the medical question.',
        board: {
          title: 'Chain of command',
          lines: [
            'Team physician: medical authority, return decisions',
            'Athletic trainer: day-to-day care, first on scene',
            'Athletic director: your employer\'s side in many schools',
            'Coach: plays the athletes who are medically cleared',
            'Athlete: informed, and always the center',
          ],
        },
      },
      {
        check: {
          ask: 'It is a Friday night playoff and the coach says, "He says his ankle is fine. I need him in." Who decides whether the athlete plays?',
          replies: [
            'The coach, since it is his team',
            'The medical staff, using the return criteria',
            'The athlete alone, if he wants to play',
          ],
          right: 1,
          why: 'Return to play is a medical decision. The coach decides the lineup among the athletes who are cleared. Pressure on that line is exactly what a good plan prevents.',
        },
      },
      {
        say: 'The emergency action plan is a written plan for each venue: who calls, who brings the AED, where the ambulance enters. Practice it yearly.',
        board: {
          title: 'The emergency action plan (EAP)',
          lines: [
            'Written for each venue: field, gym, pool',
            'Who calls 911, who meets the ambulance, who does CPR',
            'Where the AED and phone are; a key to the locked gate',
            'The exact address and entrance for EMS',
            'Rehearsed and reviewed every year',
          ],
        },
      },
      {
        check: {
          ask: 'A school has an EAP for the stadium but none for the pool, since "the lifeguard handles it." What is wrong?',
          replies: [
            'Nothing: one plan covers the whole school',
            'Each venue needs its own written, practiced plan',
            'Only college programs need an EAP',
          ],
          right: 1,
          why: 'Each venue has its own address, entrance, phone and AED location. A plan written for the stadium will not help at the pool.',
        },
      },
      {
        lab: {
          title: 'Game day at the training room',
          at: 2,
          intro: 'Come to the taping bench. Marcus is setting up for a home game, the way you will on a Friday. Help him check the list.',
          steps: [
            {
              do: 'Stock the kit',
              see: 'Tape, wraps, ice, a pocket mask, gloves, a spacer, glucose tablets and a copy of each athlete\'s emergency information. Marcus ticks each one off a list on the wall.',
            },
            {
              do: 'Walk the emergency route',
              ask: 'During the walk, Marcus finds the gate to the field padlocked. What is the right move?',
              replies: [
                'Note it and fix it after the game',
                'Get it unlocked or a key assigned right now, and tell the staff',
                'Skip it: the ambulance can go around',
              ],
              right: 1,
              why: 'A locked gate on game day can cost minutes in an emergency. Fixing it before play begins is the whole reason for walking the route.',
            },
            {
              do: 'Meet the coach and the athletic director',
              see: 'You give the coach each athlete\'s status: full, limited or out. You do not share diagnoses. Everyone knows who calls 911 and who brings the AED.',
            },
            {
              do: 'Handle the late-game request',
              ask: 'In the fourth quarter, the coach asks you to "tape up" an athlete you removed earlier for a suspected concussion. What do you say?',
              replies: [
                'Tape him and send him back in',
                'No: he is out for the day, and I can explain the rule',
                'Ask the athlete whether he wants to go back in',
              ],
              right: 1,
              why: 'Tape does nothing for a concussion. The athlete stays out, and you stay calm, kind and firm. Your written plan and your supervisor back you up.',
            },
          ],
          record: 'In your own words: which line of your pre-game checklist would you least want to skip, and why?',
          after: 'That is the job: quiet preparation, so that the loud moment is handled by habit.',
        },
      },
      {
        say: 'Weather is part of the plan. For lightning the standard is flash-to-bang: thunder within 30 seconds of the flash sends everyone to shelter.',
        board: {
          title: 'The 30-30 lightning rule',
          lines: [
            'Count seconds from the flash to the bang',
            '30 seconds or less: go indoors to a safe shelter',
            'Wait 30 minutes after the LAST thunder before resuming',
            'Any new thunder restarts the 30 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'When play can resume',
          prompt: 'During a soccer match, the last thunder is heard at 4:12 PM. Under the 30-minute rule, what is the earliest time play can resume? Type it like 5:15.',
          answer: '4:42',
          accept: ['4:42 PM', '4:42pm'],
          hints: [
            'The clock restarts at the last thunder, and you wait 30 minutes.',
            '4:12 plus 30 minutes is 4:42. Any new thunder before then starts the clock again.',
          ],
          solution: 'Last thunder at 4:12 PM, plus 30 minutes, is 4:42 PM. If thunder is heard again at, say, 4:30, the clock restarts and play waits until 5:00.',
          after: 'Yes. Boring and strict is right. No game is worth a lightning strike.',
        },
      },
      {
        say: 'The career. In the U.S. you finish an accredited master\'s program, pass the national certification exam and, in most states, get a license.',
      },
      {
        say: 'Then you keep learning. Certification needs continuing education every two years. The best trainers say "I do not know" when they do not.',
      },
      {
        note: {
          prompt: 'Which setting would you like to work in: high school, college or clinic? Give two reasons and one thing that worries you.',
          example: 'High school: I like teaching teenagers. I worry about being the only trainer on a bad night.',
        },
      },
      { pause: PAUSE },
      { say: 'Whatever the setting, keep this order: the athlete, the plan, the chain of command, the record. Everything else follows from it.' },
    ],
    recap: [
      'High school trainers cover many teams and work with minors. College staffs are larger. Clinics work by appointment, with insurance.',
      'The team physician decides return to play with the medical staff. A coach chooses the lineup from cleared athletes.',
      'An emergency action plan is written for each venue, names who does what, and is practiced at least once a year.',
      'Lightning: 30 seconds flash-to-bang means shelter; wait 30 minutes after the last thunder. Certification and learning go on for a whole career.',
    ],
    words: [
      { term: 'emergency action plan', means: 'a written plan for a venue: who calls, who does CPR, where the AED is, and how EMS gets in' },
      { term: 'chain of command', means: 'who reports to whom and who makes which decisions' },
      { term: 'team physician', means: 'the doctor who leads the medical care and makes return-to-play decisions' },
      { term: 'flash-to-bang', means: 'the seconds between lightning and thunder; 30 or less means shelter' },
      { term: 'continuing education', means: 'required learning that trainers complete to keep their certification' },
    ],
    homework: {
      deed: 'Draw the emergency map for a place you play or watch sport',
      how: 'Pick a real field, gym or pool. Draw a simple map. Mark where an ambulance could enter, where the nearest phone is, and where an AED hangs (ask staff if you are not sure). Write the street address EMS would need, and who in the building you would ask to bring the AED.',
    },
  },
  // ═════════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'at302-5',
    title: 'Practice: scoring a concussion check',
    minutes: 13,
    goals: [
      'Score the SCAT6 symptom list and the balance test the same way every time',
      'Compare a post-injury score with the athlete’s own baseline',
      'Catch the common mistakes that send a concussed athlete back too soon',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one taught you to spot a concussion and pull the athlete. This unit is practice, until the check is the same every time.',
        board: {
          title: 'AT 302 · Lesson 5: Scoring the check',
          lines: [
            'The symptom list: count and severity',
            'The balance test: counting errors',
            'Baseline against today',
            'The mistakes that clear athletes too soon',
          ],
        },
      },
      {
        say: 'Start with the symptom list on the SCAT6. Twenty-two symptoms, each rated by the athlete from 0, none, to 6, severe.',
        board: {
          title: 'Two numbers from one list',
          lines: [
            '22 symptoms, each rated 0 to 6',
            'Number of symptoms: how many are above 0 (max 22)',
            'Symptom severity: add every rating (max 132)',
            'The athlete fills it in; you do not suggest answers',
          ],
        },
      },
      { say: 'Hand the athlete the list and let them answer. If you read it aloud with a hopeful tone, you will get the answer you wanted, not the true one.' },
      { say: 'Two numbers come from one list. The count tells you how widespread the symptoms are. The severity tells you how strongly they are felt.' },
      {
        solve: {
          title: 'Scoring the symptom list',
          prompt: 'After a hit, a hockey player rates headache 3, pressure in head 2, dizziness 2, sensitivity to light 1, and "don’t feel right" 4. Every other symptom is 0. What is his symptom severity score?',
          answer: 12,
          hints: [
            'Severity is the sum of all the ratings, including the zeros.',
            '3 + 2 + 2 + 1 + 4. The zeros add nothing.',
          ],
          solution: '3 + 2 + 2 + 1 + 4 = 12. His number of symptoms is 5, and his symptom severity is 12 out of 132.',
          after: 'Twelve, across five symptoms. Write both numbers down; you will compare them again tomorrow.',
        },
      },
      { say: 'Choose a firm, flat floor away from the bench and the noise. A soft field or a crowd shouting changes the score, so test in the same place each time.' },
      {
        say: 'Now balance. The modified balance test has three stances, 20 seconds each, eyes closed, hands on hips. You count errors.',
        board: {
          title: 'Counting balance errors',
          lines: [
            'Stances: feet together, one foot, heel to toe',
            'Error: hands off hips, eyes open, a step or stumble',
            'Error: forefoot or heel lifts; hip moves over 30°',
            'Out of position more than 5 seconds: also an error',
            'Up to 10 errors a stance; 30 at most in all',
          ],
        },
      },
      {
        check: {
          ask: 'During the one-foot stance an athlete opens her eyes, then steps down, then lifts her hands off her hips, all within two seconds. How many errors?',
          replies: [
            'One, since it was all one stumble',
            'Three: each listed error is counted',
            'None, if she recovers quickly',
          ],
          right: 1,
          why: 'Each error on the list counts once as it happens: eyes open, a step, hands off hips. Count the same way every time, or the comparison with baseline means nothing.',
        },
      },
      { say: 'Two trainers counting the same athlete should get the same number. Practice counting with a partner until your totals agree within one error.' },
      {
        say: 'A score alone means little. What matters is the change from this athlete’s own baseline, taken before the season while healthy.',
        board: {
          title: 'Baseline against today',
          lines: [
            'Baseline: the same test, healthy, before the season',
            'Compare today with THAT athlete, not with the team',
            'Worse than baseline supports a concussion',
            'Normal on paper does not clear a symptomatic athlete',
            'No baseline? Use your clinical exam and the norms',
          ],
        },
      },
      {
        lab: {
          title: 'Baseline against today',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a field hockey player, hit by a stick an hour ago. Her preseason baseline is in your folder.',
          steps: [
            {
              do: 'Read her baseline card',
              see: 'Preseason: 1 symptom, severity 1 (mild fatigue after exams). Balance: 3 errors in all. Months backward: correct, no errors.',
            },
            {
              do: 'Let her fill in the symptom list herself',
              see: 'Bea marks 7 symptoms with a severity of 16. She rates headache 4 and "feeling slowed down" 3.',
            },
            {
              do: 'Run the three balance stances',
              see: 'You count 2 errors in feet together, 5 on one foot and 4 heel to toe: 11 errors in all.',
            },
            {
              do: 'Compare and decide',
              ask: 'She says, "My months backward were perfect, so I am fine." What do you conclude?',
              replies: [
                'She is fine, since one part was normal',
                'Her symptoms and balance are far worse than baseline: she stays out',
                'Retest in ten minutes and let her play if better',
              ],
              right: 1,
              why: 'Symptoms went from 1 to 7 and balance errors from 3 to 11. One normal section does not cancel that. Suspected concussion means out for the day.',
            },
          ],
          record: 'Write her baseline and today’s numbers side by side, and one sentence on what changed.',
          after: 'That is why we take baselines. The numbers made the decision obvious, and they will be in her record for the physician.',
        },
      },
      {
        say: 'Now the mistakes. These are the real ones I have seen send athletes back too soon. Learn them so you never make them.',
        board: {
          title: 'Mistakes that clear athletes too soon',
          lines: [
            '"The CT was normal, so no concussion" — scans miss it',
            '"He passed the questions" — symptoms still count',
            'Retesting the same day until the athlete passes',
            'Leading the questions: "You feel fine, right?"',
            'Letting a teammate or parent speak for the athlete',
          ],
        },
      },
      {
        check: {
          ask: 'A parent brings a note: the emergency room CT scan was normal, so her son can play Saturday. He still has headaches. What do you tell her?',
          replies: [
            'A normal CT means no concussion, so he can play',
            'A CT rules out bleeding, not concussion; with symptoms he follows the return steps',
            'He can play if he takes a pain reliever first',
          ],
          right: 1,
          why: 'CT looks for bleeding and fractures. A concussion changes how the brain works and rarely shows on a scan. Symptoms mean he has not started the return to sport.',
        },
      },
      { say: 'Check your own work. Before you sign, add the column again, recount the stances on the sheet, and write the time of the test.' },
      { say: 'And retest the next day. Symptoms can grow over hours, so the first score may be the best one, not the worst.' },
      { say: 'One more check on yourself: if you find you want the athlete to pass, slow down. Wanting a result is how good trainers make bad calls.' },
      {
        explain: {
          ask: 'Why is comparing with the athlete’s own baseline better than comparing with what is normal for the whole team?',
          look: ['baseline', 'individual', 'change', 'normal'],
          model: 'People differ. Some athletes always make a few balance errors or report fatigue. The baseline shows what normal is for that person, so a change from it shows the injury, not just who they are.',
        },
      },
      { pause: PAUSE },
      { say: 'Score it the same way every time, compare with the baseline, and never let one good number cancel a bad one.' },
    ],
    recap: [
      'The SCAT6 symptom list gives two numbers: how many symptoms (out of 22) and their severity (the sum, out of 132).',
      'The balance test counts errors in three 20-second stances, eyes closed: up to 10 a stance, 30 in all.',
      'Compare with the athlete’s own healthy baseline. One normal section never cancels worse symptoms or balance.',
      'Scans miss concussion, same-day retesting is not allowed, and the athlete fills in the list without leading questions.',
    ],
    words: [
      { term: 'symptom severity score', means: 'the sum of all symptom ratings on the SCAT6 list, out of 132' },
      { term: 'baseline', means: 'a test taken while healthy, used to compare after an injury' },
      { term: 'mBESS', means: 'the modified balance error scoring system: three stances, errors counted' },
      { term: 'leading question', means: 'a question that suggests the answer, like “You feel fine, right?”' },
    ],
    homework: {
      deed: 'Take your own balance baseline with a friend counting errors',
      how: '1. Stand on a firm, clear floor with a chair or wall within reach. Your friend times 20 seconds and counts errors for each stance: feet together, one foot, heel to toe, eyes closed, hands on hips.\n2. Stop at once if you feel unsteady; safety first.\n3. Write your three error counts and the total on a card, dated. Then swap and count for your friend. Keep the card as your baseline.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'at302-6',
    title: 'Practice: asthma and diabetes cases',
    minutes: 13,
    goals: [
      'Use peak flow zones and an action plan to decide what an athlete does today',
      'Run a pre-exercise blood sugar check and act on the number',
      'Treat a low that comes back after practice',
    ],
    steps: [
      {
        say: 'Today is harder cases. Two athletes, real numbers, and a plan to follow. You learned the rules in lesson 2; now you use them under time.',
        board: {
          title: 'AT 302 · Lesson 6: Asthma and diabetes cases',
          lines: [
            'Read the action plan before you need it',
            'Peak flow: which zone is she in?',
            'Blood sugar before, during and after',
            'The late low, hours after practice',
          ],
        },
      },
      {
        say: 'Every athlete with asthma or diabetes should have a written plan from their own doctor. You follow it. You do not invent a new one.',
        board: {
          title: 'The written action plan',
          lines: [
            'From the athlete’s own doctor, signed',
            'Medicines, doses and when to use them',
            'The numbers that mean go, caution or stop',
            'When to call parents, and when to call 911',
            'A copy in your kit, checked before each season',
          ],
        },
      },
      {
        solve: {
          title: 'Which zone is she in?',
          prompt: 'A rower’s personal best peak flow is 450 L/min. Before practice on a cold morning she blows 230 L/min. What percent of her personal best is that, to the nearest whole number?',
          answer: 51,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'Divide today’s reading by her personal best, then multiply by 100.',
            '230 ÷ 450 = 0.511…',
          ],
          solution: '230 ÷ 450 = 0.511, so about 51%. That is the yellow zone, just above red: she follows her plan’s rescue steps and does not start practice until she is back in green.',
          after: 'Just above red, on a cold morning. Cold dry air is a trigger. She does not row until her plan says she can.',
        },
      },
      { say: 'Before practice is the best time to catch trouble. A low peak flow before the first stroke is a warning you can act on calmly.' },
      {
        check: {
          ask: 'Twenty minutes after her rescue inhaler, the rower blows 410 L/min and feels well. Her plan says green zone may train. What is that percent?',
          replies: [
            'About 91%: green, she may start with a long warm-up',
            'About 61%: still yellow, no practice',
            'About 45%: red, call 911',
          ],
          right: 0,
          why: '410 ÷ 450 is about 91%, which is green. Her plan allows training, and a long, easy warm-up helps prevent another attack. Keep her inhaler on the dock.',
        },
      },
      {
        say: 'A wheeze that does not answer the inhaler is not always asthma. Throat tightness with a harsh sound breathing IN can be a vocal cord problem.',
      },
      { say: 'You do not diagnose that. You note what you heard and when, follow the plan, call 911 if they are struggling, and send the record to their doctor.' },
      { say: 'A common mistake is the borrowed inhaler. Never let a teammate share one. The athlete without their own goes to their parents and doctor.' },
      {
        say: 'Now diabetes. An athlete with type 1 checks blood sugar before exercise. The number tells you what happens next, by their plan.',
        board: {
          title: 'A typical pre-exercise check (follow the plan)',
          lines: [
            'Below 70 mg/dL: treat the low first, no exercise yet',
            '70–90: eat some carbs before starting',
            '90–250: usually fine to start; recheck during',
            'Above 250: check ketones; with ketones, no exercise',
            'Carry fast sugar on the bench every time',
          ],
        },
      },
      { say: 'The ranges on that board are a common pattern from diabetes guidelines. The athlete’s own plan wins when it differs. Many wear a sensor and pump.' },
      { say: 'A sensor reads the fluid under the skin and lags a few minutes behind. If symptoms and sensor disagree, check with a fingerstick meter.' },
      { say: 'During long practices, a recheck every 30 to 60 minutes is common. The plan says how often, and you keep a quiet clock running for it.' },
      {
        check: {
          ask: 'A basketball player’s meter reads 285 mg/dL before practice, and the ketone strip is positive. She feels a little sick. What happens?',
          replies: [
            'She practices hard to bring the sugar down',
            'No exercise; follow her plan and contact her parents and doctor',
            'She skips water so the sugar concentrates less',
          ],
          right: 1,
          why: 'High sugar with ketones can worsen with exercise and lead to a dangerous state called ketoacidosis. She sits out, drinks water, and her plan and doctor guide the rest.',
        },
      },
      { say: 'Lows hide. Shaky hands look like nerves, and a sharp temper looks like a bad mood. When an athlete with diabetes seems off, check the number.' },
      {
        lab: {
          title: 'The late low',
          at: 1,
          intro: 'Bea is playing a swimmer with type 1 diabetes. Practice ended an hour ago. She comes back to the training room. Treat by the plan.',
          steps: [
            {
              do: 'Ask how she feels and look at her',
              see: 'She is pale and sweaty and snaps at a teammate. "I just feel off." Her sensor reads 61 mg/dL with an arrow pointing down.',
            },
            {
              do: 'Choose the first treatment',
              ask: 'She can talk and swallow. What do you give?',
              replies: [
                '15 grams of fast carbs: 4 ounces of juice or glucose tablets',
                'A chocolate bar, since fat keeps the sugar up',
                'Nothing until her parents arrive',
              ],
              right: 0,
              why: 'Fast carbohydrate works in minutes. Fat slows how quickly sugar is absorbed, so chocolate is a poor first choice for a low.',
            },
            {
              do: 'Wait 15 minutes and recheck',
              see: 'Her meter reads 68 mg/dL. Still below 70. You give another 15 grams and set the timer again.',
            },
            {
              do: 'Recheck once more',
              see: 'It reads 96 mg/dL and she feels better. She eats a snack with carbs and protein, and you note the times, readings and treatments.',
            },
            {
              do: 'Plan for tonight',
              see: 'Exercise can lower sugar for many hours afterward, even overnight. She agrees to check before bed and call her parents, and you tell her parents what happened.',
            },
          ],
          record: 'Write the times and readings from this case in order, as you would chart them.',
          after: 'Two rounds of the rule of 15 and a plan for the night. A late low after a hard practice is common. Expect it.',
        },
      },
      {
        say: 'If an athlete is unconscious, seizing or cannot swallow, nothing goes in the mouth. Call 911. Glucagon is used only if their plan provides it.',
        board: {
          title: 'Severe low: the emergency',
          lines: [
            'Unconscious, seizing, or cannot swallow',
            'Nothing by mouth: they could choke',
            'Call 911; turn them on their side',
            'Glucagon (nasal or injection) if it is in their plan',
            'Stay with them until help arrives',
          ],
        },
      },
      {
        note: {
          prompt: 'Make a pocket card: the asthma zones and the blood sugar numbers that change what an athlete does today.',
          example: 'Peak flow: green 80%+, yellow 50–79, red under 50. Sugar: under 70 treat; over 250 check ketones; ketones = no exercise.',
        },
      },
      { pause: PAUSE },
      { say: 'Know the plan before the whistle, read the number, act on it, and expect the late low. Next lesson: infections, and the skin check.' },
    ],
    recap: [
      'Follow the athlete’s own written action plan. Read peak flow as a percent of personal best and act on the zone.',
      'A common pre-exercise pattern: under 70 treat first; over 250 check ketones; ketones mean no exercise today.',
      'Exercise lowers sugar for hours afterward. A late low is treated with the rule of 15, repeated until above 70.',
      'Unconscious or cannot swallow: nothing by mouth, call 911, and use glucagon only if the plan provides it.',
    ],
    words: [
      { term: 'action plan', means: 'a written, signed plan from the athlete’s doctor for managing their condition' },
      { term: 'ketones', means: 'chemicals made when the body burns fat for lack of insulin; with high sugar they signal danger' },
      { term: 'diabetic ketoacidosis', means: 'a dangerous state of high blood sugar and ketones that needs emergency care' },
      { term: 'continuous glucose monitor', means: 'a small sensor worn on the body that reads blood sugar every few minutes' },
      { term: 'glucagon', means: 'a hormone given by nose or injection that raises blood sugar in a severe low' },
    ],
    homework: {
      deed: 'Make a pocket card of asthma zones and blood sugar numbers',
      how: '1. On an index card, write the peak flow zones and how to work out the percent.\n2. On the back, write the low blood sugar steps (rule of 15), the 911 signs, and the pre-exercise ranges, marked "the athlete’s own plan wins."\n3. Check each number against the American Diabetes Association’s page on exercise and the CDC’s asthma pages, and correct anything you got wrong. Keep the card.',
      link: 'https://diabetes.org/health-wellness/fitness',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'at302-7',
    title: 'Practice: infections and the skin check',
    minutes: 13,
    goals: [
      'Use the neck check and a fever reading to decide who practices',
      'Run a skin check and know which sores keep an athlete off the mat',
      'Stop an infection spreading through a team',
    ],
    steps: [
      {
        say: 'Infections are the quiet injuries. One sick athlete becomes six by Friday. Today you practice the calls that keep a team healthy.',
        board: {
          title: 'AT 302 · Lesson 7: Infections and skin',
          lines: [
            'The neck check, with real cases',
            'Fever: reading the number',
            'Skin: what to look for, who must wait',
            'Hygiene that actually stops spread',
          ],
        },
      },
      { say: 'Lesson 2 gave you the neck check. Above the neck only, light training may be fine. Below the neck, or a fever, means rest. Now the gray cases.' },
      { say: 'Ask, then look. Ask about fever, aches, cough, stomach. Then take a temperature with a clean thermometer, not a hand on the forehead.' },
      {
        check: {
          ask: 'A runner has a runny nose and mild sore throat, no fever, no aches. She wants to do an easy run. What is reasonable?',
          replies: [
            'An easy session, stopping if she feels worse',
            'A hard interval session to sweat it out',
            'A week in bed, no matter what',
          ],
          right: 0,
          why: 'Symptoms only above the neck, with no fever, often allow light training. She stops if it gets worse, and the plan changes if a fever or body aches appear.',
        },
      },
      {
        say: 'Fever is a number, and you will meet it in both scales. In sport medicine the line is 100.4°F, which is 38.0°C.',
        board: {
          title: 'Reading a fever',
          lines: [
            '100.4°F (38.0°C) or higher: a fever, no practice',
            '°F = °C × 9 ÷ 5 + 32',
            'A fever reducer hides the number, not the illness',
            'Back when fever-free for 24 hours without medicine',
            'Check your school’s or league’s own rule',
          ],
        },
      },
      {
        solve: {
          title: 'Converting a temperature',
          prompt: 'A visiting athlete’s thermometer reads 38.5°C. What is that in degrees Fahrenheit? Use °F = °C × 9 ÷ 5 + 32.',
          answer: 101.3,
          tolerance: 0.05,
          unit: '°F',
          hints: [
            'Multiply 38.5 by 9, then divide by 5, then add 32.',
            '38.5 × 9 ÷ 5 = 69.3. Then add 32.',
          ],
          solution: '38.5 × 9 = 346.5. 346.5 ÷ 5 = 69.3. 69.3 + 32 = 101.3°F. That is above 100.4°F, so no practice today.',
          after: 'Over the line. He rests, and he does not return until he has gone a full day without a fever and without medicine.',
        },
      },
      { say: 'The 24-hour rule is common in schools and colleges. It means no fever for a whole day with no fever reducer hiding it.' },
      { say: 'Mono needs its own care. The spleen can swell, and a blow can rupture it. No contact or heavy lifting until a physician clears it, often 3–4 weeks.' },
      {
        say: 'Now skin. Contact sports, wrestling most of all, pass infections skin to skin and through mats. You look before every practice and match.',
        board: {
          title: 'Skin infections in contact sport',
          lines: [
            'Bacterial: impetigo, boils, MRSA (red, warm, pus)',
            'Fungal: ringworm (tinea), a ring with a clear middle',
            'Viral: herpes gladiatorum, clusters of small blisters',
            'Any open, draining or crusting sore: not on the mat',
            'A physician decides; the skin form records it',
          ],
        },
      },
      { say: 'You do not name the infection for certain. You see a sore that could spread, keep the athlete off the mat, and send them to a physician.' },
      { say: 'A common mistake is checking only where the athlete points. Look everywhere, scalp to feet, because the athlete may not know it is there.' },
      { say: 'Wrestling rules use a skin form a physician signs. A bacterial infection, for example, needs at least 72 hours of antibiotics and no new sores.' },
      {
        lab: {
          title: 'The skin check before the match',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a wrestler at weigh-in. You check the skin, head to feet, with gloves on.',
          steps: [
            {
              do: 'Put on gloves and look in good light',
              see: 'You check her scalp, face, neck, arms, hands, back and legs. On her forearm is a round, red, scaly ring about 2 cm wide, with a clearer middle.',
            },
            {
              do: 'Decide what happens today',
              ask: 'The ring looks like ringworm. She says it does not itch much. What do you do?',
              replies: [
                'Cover it with tape and let her wrestle',
                'She does not wrestle until a physician has seen and cleared it',
                'Scrub it hard and let her compete',
              ],
              right: 1,
              why: 'A suspected skin infection keeps her off the mat until a physician treats it and signs the skin form. Covering an active lesion is not allowed under most wrestling rules.',
            },
            {
              do: 'Check the rest of the team',
              see: 'Two teammates who practiced with her are checked too. One has a similar spot on his neck. Both are sent to the physician that day.',
            },
            {
              do: 'Clean and record',
              see: 'You throw away the gloves, wash your hands, and ask the coach to have the mats cleaned with a registered disinfectant, left wet for the time the label says.',
            },
          ],
          record: 'Write the check in two lines: what you saw, where, its size, and what you did.',
          after: 'One sore found at weigh-in saved a team. That is the whole point of looking every time.',
        },
      },
      {
        check: {
          ask: 'Which habit does the most to stop skin infections spreading in a team?',
          replies: [
            'Sharing towels so laundry stays small',
            'Showering after practice, no shared towels or razors, and mats cleaned daily',
            'Wearing the same practice clothes all week',
          ],
          right: 1,
          why: 'Skin infections spread by contact and by shared things. Showers, your own towel and razor, clean gear and cleaned mats break that chain.',
        },
      },
      {
        say: 'Your own hands matter most. Gloves for any wound or body fluid, and hand washing or sanitizer between athletes. Every athlete, every time.',
        board: {
          title: 'Stopping the spread',
          lines: [
            'Gloves for wounds and body fluids; wash hands after',
            'Cover clean wounds; report new sores the same day',
            'No sharing: towels, razors, water bottles',
            'Clean mats and benches daily, label contact time',
            'Sick athlete home, not in the training room all day',
          ],
        },
      },
      {
        explain: {
          ask: 'Why is a fever reducer before practice not a way to clear an athlete with a fever?',
          look: ['fever', 'hides', 'illness', '24 hours'],
          model: 'The medicine lowers the number, but the illness is still there. Hard exercise with an infection strains the body and spreads it to teammates. The athlete returns after a full day fever-free without medicine.',
        },
      },
      { pause: PAUSE },
      { say: 'Look every time, keep the line on fever, and let the physician clear the skin. Next time: writing it all down clearly enough to hand on.' },
    ],
    recap: [
      'Above the neck with no fever: light training may be fine. A fever of 100.4°F (38°C) or below-the-neck illness means rest.',
      'Return after 24 hours fever-free without medicine. Mono means no contact until a physician clears it.',
      'Any open, draining or crusting sore keeps a wrestler off the mat until a physician signs the skin form.',
      'Gloves, hand washing, no shared towels or razors, and daily mat cleaning stop infections spreading.',
    ],
    words: [
      { term: 'MRSA', means: 'a staph bacterium resistant to common antibiotics, often a red, warm, painful sore' },
      { term: 'tinea', means: 'a fungal skin infection, often a scaly ring; called ringworm, though no worm is involved' },
      { term: 'herpes gladiatorum', means: 'a viral skin infection spread by contact in wrestling, seen as clustered blisters' },
      { term: 'skin form', means: 'a form a physician signs to say a skin condition is not contagious and an athlete may compete' },
      { term: 'contact time', means: 'how long a disinfectant must stay wet on a surface to work, as printed on its label' },
    ],
    homework: {
      deed: 'Write a one-page hygiene checklist for a team locker room',
      how: '1. Read the CDC page on preventing MRSA in athletic facilities.\n2. On one page, write a checklist a team could post: showers, own towel and razor, covering wounds, reporting sores, cleaning mats and benches.\n3. Pick a cleaner you have at home and read its label: find its contact time and write it down as an example (do not mix cleaners). Keep the checklist.',
      link: 'https://www.cdc.gov/mrsa/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'at302-8',
    title: 'Practice: the record and the handoff',
    minutes: 13,
    goals: [
      'Write a SOAP note for a medical case, not just an injury',
      'Hand an athlete on to a physician or EMS with SBAR',
      'Read your own note back and fix what another person could misread',
    ],
    steps: [
      {
        say: 'Last lesson of practice. Every case this unit ended with a note or a phone call. Today we make both clean enough to trust.',
        board: {
          title: 'AT 302 · Lesson 8: The record and the handoff',
          lines: [
            'SOAP for illness, not just injury',
            'SBAR: four parts for a handoff',
            'Reading your own note as a stranger',
            'The errors that cause harm',
          ],
        },
      },
      { say: 'You learned SOAP in lesson 3, for a sprained ankle. It works the same for asthma, a low sugar or a rash. The numbers go in O.' },
      { say: 'Write it soon. A note written that night from memory loses the times. Jot times and readings on a card as you go, then chart from the card.' },
      {
        say: 'A medical note lives on its times and numbers. A low blood sugar note without the readings and times is almost useless to a doctor.',
        board: {
          title: 'A medical SOAP note',
          lines: [
            'S: what the athlete reports, in their words',
            'O: readings with times: sugar, peak flow, temperature',
            'O: what you gave, how much, and when',
            'A: your impression, e.g. "low blood sugar, resolved"',
            'P: who was told, the follow-up, and when',
          ],
        },
      },
      {
        check: {
          ask: 'Which O line is the most useful for a physician reading a low blood sugar note?',
          replies: [
            '"Sugar was low, gave juice, she got better."',
            '"5:05 PM 61 mg/dL; 4 oz juice. 5:20 PM 68; 4 oz juice. 5:35 PM 96, alert."',
            '"Probably forgot to eat lunch again."',
          ],
          right: 1,
          why: 'Times, readings and doses let the physician see the whole course. The first is vague, and the last is a guess about blame, which does not belong in a record.',
        },
      },
      {
        say: 'Now the handoff. When you call a physician or hand over to EMS, use SBAR. It is short, ordered, and the listener knows what is coming.',
        board: {
          title: 'SBAR',
          lines: [
            'S Situation: who, and what is happening now',
            'B Background: what led here; history, medicines',
            'A Assessment: what you found, your concern',
            'R Recommendation: what you need, or ask for',
            'Then confirm: the listener repeats the key points',
          ],
        },
      },
      { say: 'SBAR came from aviation and the military and is now used across hospitals. It works because nobody has to guess where the important part is.' },
      { say: 'Keep it under a minute when someone is struggling. The paramedic needs the numbers and the medicines, not the story of the season.' },
      { say: 'End by asking them to repeat it back. If they say four puffs and you said two, you just caught an error before it reached the hospital.' },
      {
        code: {
          title: 'Write the SBAR handoff',
          kind: 'write',
          prompt: 'Write the SBAR you would give paramedics, in four lines beginning S:, B:, A: and R:. Jordan, 17, cross-country, known asthma. Wheezing started at 3:40 PM during a race. Two puffs of his own albuterol with a spacer at 3:45 and two more at 3:55. He can only say two or three words at a time and his lips look bluish.',
          starter: 'S: Jordan has asthma.\nB: \nA: \nR: ',
          tests: [
            { name: 'Has an S: line', uses: '^\\s*S:', flags: 'im' },
            { name: 'Has a B: line', uses: '^\\s*B:', flags: 'im' },
            { name: 'Has an A: line', uses: '^\\s*A:', flags: 'im' },
            { name: 'Has an R: line', uses: '^\\s*R:', flags: 'im' },
            { name: 'Names the medicine', uses: 'albuterol', flags: 'i' },
            { name: 'Gives at least two times', count: '\\d{1,2}:\\d{2}', min: 2 },
            { name: 'Says how he is speaking or his lips', uses: 'words|lips|blue', flags: 'i' },
            { name: 'Between 40 and 120 words', words: [40, 120] },
          ],
          hints: [
            'S is now: who he is and that he is in a severe asthma attack. B is the history: his asthma, when it began, what he was doing.',
            'A is what you see now: few words a breath, bluish lips, no better after four puffs at 3:45 and 3:55. R asks them to take over and transport.',
          ],
          solution: 'S: Jordan, 17, cross-country runner, in a severe asthma attack, not improving.\nB: Known asthma. Wheezing began at 3:40 PM during a race. Two puffs of his own albuterol with a spacer at 3:45 and two more at 3:55.\nA: Speaking only two or three words at a time, lips bluish, still wheezing. No improvement after four puffs.\nR: Please take over care and transport him now. His inhaler and action plan are here with him.',
          review: 'A clear order, the times and the medicine, what is happening now, and a direct request. No guessing at a diagnosis beyond what was seen.',
          after: 'Under a minute to say, and the paramedic has everything. That is a handoff.',
        },
      },
      {
        lab: {
          title: 'Reading a note as a stranger',
          at: 0,
          intro: 'Come to the demonstration table. Marcus wrote last night’s note on a dizzy swimmer. Read it as if you had never met her.',
          steps: [
            {
              do: 'Read Marcus’s note aloud',
              see: '"S: dizzy. O: low. A: ? P: told her to eat. — M." No date, no time, no reading, no name of who was told.',
            },
            {
              do: 'Find the biggest gap',
              ask: 'Which missing piece would worry a physician most?',
              replies: [
                'His full signature',
                'The reading and its time, and what she was given',
                'The name of her event',
              ],
              right: 1,
              why: '"Low" could mean 69 or 40. Without the reading, the time and the treatment, nobody can tell how serious it was or whether it was treated right.',
            },
            {
              do: 'Help him rewrite it',
              see: 'Date and time at the top. O: 7:10 PM sensor 64 mg/dL; 4 oz juice. 7:25 PM 92 mg/dL, steady. P: parent called 7:30 PM; check before bed. Signed in full.',
            },
            {
              do: 'Check the abbreviations',
              ask: 'Marcus wrote "pt c/o HA." Is that safe to leave?',
              replies: [
                'Yes, every reader knows it',
                'Write it out: "athlete reports headache"',
              ],
              right: 1,
              why: 'Abbreviations save seconds and cost clarity. Use only those your employer approves, and when in doubt, write the words out.',
            },
          ],
          record: 'Write the one rule for your own notes that you will keep after this lab.',
          after: 'Read every note as a stranger before you sign it. If they would have to ask you a question, the note is not done.',
        },
      },
      {
        check: {
          ask: 'You realize two hours later that you wrote the wrong time on a note. What is the right fix?',
          replies: [
            'Rip out the page and write it again',
            'A single line through, the correct time, your initials and today’s date',
            'Leave it, since only you will read it',
          ],
          right: 1,
          why: 'One line keeps the original readable, and your initials and date show who changed it and when. A rewritten page looks like a hidden record.',
        },
      },
      {
        say: 'Here are the errors that hurt people. A wrong side, a missing allergy, a dose with no unit, a note signed by no one, and a handoff nobody confirmed.',
        board: {
          title: 'Errors that cause harm',
          lines: [
            'Left and right mixed up',
            'Allergies or medicines left out',
            'A number with no unit or no time',
            'An unsigned or undated entry',
            'A handoff not repeated back',
          ],
        },
      },
      { say: 'Electronic records help: many teams use injury tracking software. The rules do not change on a screen. Date, time, facts, signature.' },
      { say: 'On a screen there is one more rule: log out. A record left open on a shared computer is a privacy breach waiting to happen.' },
      {
        note: {
          prompt: 'Write SBAR from memory, one line for each letter, with one example of what goes in it.',
          example: 'S: who and what now. B: history, medicines. A: what I found. R: what I need from you.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the practice unit. Next unit, we go to work: real cases from a real season, from first call to the last email.' },
    ],
    recap: [
      'A medical SOAP note carries readings, doses and times in O, and who was told in P.',
      'SBAR orders a handoff: Situation, Background, Assessment, Recommendation, then the listener repeats it back.',
      'Read every note as a stranger before you sign it, and write out abbreviations your employer has not approved.',
      'Fix a mistake with one line, the correction, your initials and the date. Never remove a page.',
    ],
    words: [
      { term: 'SBAR', means: 'situation, background, assessment, recommendation: an ordered way to hand over a patient' },
      { term: 'handoff', means: 'passing responsibility for an athlete’s care to another professional' },
      { term: 'read-back', means: 'the listener repeating the key points so both know they were heard right' },
      { term: 'injury tracking software', means: 'electronic record systems teams use for notes, injuries and treatments' },
    ],
    homework: {
      deed: 'Write an SBAR call for a made-up case and say it aloud in a minute',
      how: '1. Invent a case from this unit (a late low, an asthma attack or a fever), with times and numbers.\n2. Write it as SBAR on one card, four lines.\n3. Say it aloud to a friend or a phone recorder, timing it. Aim for under 60 seconds.\n4. Ask your listener to repeat back the key points; fix any line they got wrong. Keep the card and the recording.',
      link: 'https://www.ahrq.gov/teamstepps-program/index.html',
    },
  },

  // ═════════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'at302-9',
    title: 'On the job: Friday night to Monday class',
    minutes: 14,
    goals: [
      'Hand a concussed athlete home with clear written instructions',
      'Coordinate the return to learn with the school team',
      'Keep the return-to-sport log until a physician clears contact',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Our case: a Friday night football game, third quarter. Our receiver, Theo, 16, takes a helmet to the chin.',
        board: {
          title: 'AT 302 · Lesson 9: Friday to Monday',
          lines: [
            'Friday: the sideline and the handoff home',
            'Saturday: the morning call',
            'Monday: back to class, gently',
            'The weeks after: the return log',
          ],
        },
      },
      { say: 'You did the sideline check in units one and two. Theo has 6 symptoms, 9 balance errors against a baseline of 2, and no red flags. He is out.' },
      {
        say: 'He does not leave alone or drive himself. He goes home with a parent, and the parent goes home with words on paper.',
        board: {
          title: 'The home instruction sheet',
          lines: [
            'The red flags, and "call 911 if you see any"',
            'Rest for a day or two, then light daily activity',
            'No driving and no sport until cleared',
            'Medicine only as a doctor advises',
            'Your name and number, and the follow-up plan',
          ],
        },
      },
      { say: 'Parents remember little in a parking lot at night. A printed sheet, with the red flags at the top, is read again at 2 AM when it is needed.' },
      { say: 'Many teams use the CDC’s HEADS UP sheets or their own, approved by the team physician. You fill in the date, the time of injury and your number.' },
      {
        lab: {
          title: 'Talking to Theo’s mother',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing Theo’s mother, worried and in a hurry. Give her the plan in plain words.',
          steps: [
            {
              do: 'Tell her what happened, simply',
              see: 'You say: "Theo took a hit to the chin. He has signs of a concussion: headache, fogginess, and his balance is off. He is out of the game tonight."',
            },
            {
              do: 'Answer her first question',
              ask: 'She asks, "Should I keep him awake all night?" What is the best answer?',
              replies: [
                'Sleep is fine; the sheet lists signs that mean 911 or the ER',
                'Yes, wake him every hour no matter what',
                'Give him coffee so he stays alert',
              ],
              right: 0,
              why: 'Sleep helps recovery. Current advice does not require waking him every hour unless a doctor says so. The red flags on the sheet tell her when to call for help.',
            },
            {
              do: 'Go through the sheet with her',
              see: 'You point to the red flags at the top and read them aloud: worsening headache, repeated vomiting, unusual drowsiness, seizure, unequal pupils.',
            },
            {
              do: 'Ask for permission to talk to the school',
              see: 'She agrees in writing that you may tell the school nurse and his counselor that Theo has a concussion and may need lighter school days.',
            },
          ],
          record: 'Write the two sentences you would say first to a worried parent in the parking lot.',
          after: 'Calm words, a sheet in her hand, and permission to talk to the school. That is a good handoff home.',
        },
      },
      {
        check: {
          ask: 'Saturday morning you call. Theo’s headache is 3 out of 10 and screens make it worse. What is the best advice for the weekend?',
          replies: [
            'Complete bed rest in a dark room for two weeks',
            'Light daily activity and short walks, less screen time, no sport',
            'A light practice to test how he feels',
          ],
          right: 1,
          why: 'Current guidance is a day or two of relative rest, then light activity that does not make symptoms much worse. Long dark rest can slow recovery. Sport waits for the steps.',
        },
      },
      {
        say: 'Monday is school, and the brain must work there too. Return to learn comes before full return to sport.',
        board: {
          title: 'Return to learn: four steps',
          lines: [
            '1 daily activities at home that do not worsen symptoms',
            '2 school work at home: reading, short tasks',
            '3 back to school part time, with breaks',
            '4 full days, then catching up on missed work',
            'Most students need only short adjustments',
          ],
        },
      },
      { say: 'Adjustments are simple: rest breaks, extra time, no big tests for a while, sunglasses for bright rooms, notes from a classmate.' },
      { say: 'You do not set his grades or his schedule. The school team does: the nurse, the counselor, his teachers. You tell them what you see.' },
      {
        code: {
          title: 'Email the school team',
          kind: 'write',
          prompt: 'Write a short email to the school nurse and counselor about Theo, with his mother’s written permission. Say he has a concussion from Friday’s game, describe his current symptoms, suggest two or three classroom adjustments, and say how and when you will update them. Share only what they need.',
          starter: 'Hi,\n\nTheo got hurt.\n\nThanks',
          tests: [
            { name: 'Says it is a concussion', uses: 'concussion', flags: 'i' },
            { name: 'Mentions permission from a parent', uses: 'permission|consent', flags: 'i' },
            { name: 'Suggests at least two adjustments', count: 'break|extra time|test|quiz|screen|sunglasses|notes', min: 2, flags: 'i' },
            { name: 'Says when you will update them', uses: 'update|follow up|let you know|by (monday|tuesday|wednesday|thursday|friday)', flags: 'i' },
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'At least two paragraphs', paragraphs: [2, null] },
            { name: 'No game play-by-play or blame', lacks: 'dirty hit|ref|fault|idiot', flags: 'i' },
          ],
          hints: [
            'Open with who you are and that his mother gave written permission. Then the fact: a concussion on Friday, and how he is today.',
            'List two or three adjustments: rest breaks, extra time, no tests this week, less screen work. Close with when you will update them.',
          ],
          solution: 'Hi Ms. Lopez and Mr. Grant,\n\nI am the athletic trainer for the football team. With his mother’s written permission, I am letting you know that Theo has a concussion from Friday’s game. Today he still has a mild headache, and screens and bright light make it worse.\n\nFor the next week, he may need rest breaks in a quiet place, extra time on assignments, and no tests or quizzes for now. Less screen work would help.\n\nI will check on him daily and update you by Wednesday, or sooner if anything changes.\n\nThank you,\nJordan Reyes, ATC',
          review: 'Permission stated, the fact without extra detail, concrete adjustments, and a clear follow-up. Short enough to read between classes.',
          after: 'The school knows enough to help and no more. That is privacy and care at once.',
        },
      },
      {
        say: 'Back to sport, you keep a log of the six steps: the date of each, his symptom score, and whether symptoms came back.',
        board: {
          title: 'The return-to-sport log',
          lines: [
            'Date, step, what he did, for how long',
            'Symptom score before and after',
            'Symptoms back? Drop back a step',
            'Physician clearance before full contact',
            'Signed, and copied to his record',
          ],
        },
      },
      {
        check: {
          ask: 'On step 4 (non-contact drills), Theo’s headache comes back. He says it is tiny. What happens?',
          replies: [
            'He moves on to contact, since it is tiny',
            'He stops, rests, and repeats an earlier step once symptoms settle',
            'He is out for the rest of the season',
          ],
          right: 1,
          why: 'Returning symptoms mean the brain is not ready for that load. He drops back and tries again after at least 24 hours. You record it in the log.',
        },
      },
      { say: 'In most states the law requires written clearance from a licensed health care provider before he returns. Check your state’s law for who may sign.' },
      { say: 'From the field to the classroom to the field again, your job was mostly communication. The medicine was the easy part.' },
      {
        note: {
          prompt: 'List everyone you spoke to in Theo’s case, from Friday to his return, and what each of them needed to know.',
          example: 'Mother: red flags, sleep, no driving. Nurse and counselor: concussion and adjustments. Coach: status only. Physician: the exam and the log.',
        },
      },
      { pause: PAUSE },
      { say: 'Concussion care is a team sport: parents, school, physician, coach, and you holding the thread. Next case: an athlete with diabetes and asthma.' },
    ],
    recap: [
      'A concussed athlete goes home with a responsible adult and a written sheet with the red flags at the top.',
      'A day or two of relative rest, then light activity. Return to learn has four steps and usually comes before full sport.',
      'Tell the school team only what they need, with a parent’s permission, and suggest simple adjustments.',
      'Keep a dated return-to-sport log, drop back a step if symptoms return, and get written clearance before contact.',
    ],
    words: [
      { term: 'home instruction sheet', means: 'a written page for the family with red flags, rest advice and who to call' },
      { term: 'return to learn', means: 'a stepwise return to schoolwork after a concussion, with adjustments as needed' },
      { term: 'academic adjustments', means: 'short-term changes at school such as rest breaks, extra time or delayed tests' },
      { term: 'written clearance', means: 'a signed note from a licensed health care provider allowing return to sport' },
      { term: 'relative rest', means: 'a short period of reduced activity that avoids making symptoms much worse' },
    ],
    homework: {
      deed: 'Make a one-page concussion home sheet for a team you know',
      how: '1. Read the CDC HEADS UP pages for parents.\n2. On one page, write a home sheet: the red flags at the top in bold with "call 911," then rest and light activity, no driving or sport until cleared, and blanks for the date, time and a contact number.\n3. Ask a family member to read it in two minutes and tell you what they would do if they saw each red flag. Fix anything unclear and keep it.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'at302-10',
    title: 'On the job: the athlete with a care plan',
    minutes: 14,
    goals: [
      'Read a diabetes or asthma care plan and turn it into game-day actions',
      'Stock the kit and brief the coach without sharing too much',
      'Know what the school’s legal duties are and who writes the plan',
    ],
    steps: [
      {
        say: 'A new case. August, preseason. Nia, 15, is joining varsity soccer. She has type 1 diabetes and mild asthma. Her paperwork lands on your desk.',
        board: {
          title: 'AT 302 · Lesson 10: The care plan',
          lines: [
            'The paperwork: physical, plans, contacts',
            'The meeting: Nia, her parents, you',
            'The kit for every practice and game',
            'Who else must know, and how much',
          ],
        },
      },
      {
        say: 'Her file should hold three things before she plays: her physical exam, her doctor’s written care plans, and emergency contacts.',
        board: {
          title: 'What should be in her file',
          lines: [
            'Pre-participation physical, signed by a provider',
            'Diabetes care plan (often called a DMMP)',
            'Asthma action plan',
            'Emergency contacts and her doctor’s number',
            'Consent to treat in an emergency',
          ],
        },
      },
      { say: 'DMMP means diabetes medical management plan. Her own doctor writes it with her family. It is the rule book for her sugar at school and in sport.' },
      { say: 'You read it closely: her target range, the numbers that stop play, the snacks she uses, her pump or pens, and whether glucagon is prescribed.' },
      {
        check: {
          ask: 'Her care plan says: "If below 100 mg/dL before exercise, eat 15 g carbs and recheck." Your usual chart says 90. Which do you follow?',
          replies: [
            'Your usual chart, since you know it best',
            'Her own plan: it was written for her by her doctor',
            'Whichever number is lower',
          ],
          right: 1,
          why: 'General ranges are a starting point. An individual plan from her doctor reflects her insulin and her body, so it wins. Ask the family if anything is unclear.',
        },
      },
      {
        say: 'Then meet. Nia, her parents and you, before the first practice. Ask how her lows feel to her, and what she wants teammates to know.',
        board: {
          title: 'Questions for the preseason meeting',
          lines: [
            'How do your lows feel? How fast do they come?',
            'What do you carry, and where in your bag?',
            'Where is your glucagon, and who is trained?',
            'What should the coach and team know?',
            'How do we reach your parents fast?',
          ],
        },
      },
      { say: 'Teens manage their own diabetes more each year. Treat her as the expert on her body and you as the safety net, not the boss of her sugar.' },
      { say: 'Write down what she tells you in her own words. "I get quiet and my hands shake" on her card helps a coach far more than a textbook list.' },
      {
        solve: {
          title: 'Stocking the glucose tablets',
          prompt: 'Nia’s glucose tablets hold 4 grams of carbohydrate each. Her plan says to carry enough for three rounds of 15 grams. Rounding each round up to whole tablets, how many tablets go in the kit?',
          answer: 12,
          unit: 'tablets',
          hints: [
            '15 ÷ 4 = 3.75. You cannot give three-quarters of a tablet, so round each round up.',
            'Each round needs 4 tablets. Three rounds is 3 × 4.',
          ],
          solution: '15 ÷ 4 = 3.75, rounded up to 4 tablets a round (16 g). Three rounds: 3 × 4 = 12 tablets.',
          after: 'Twelve, plus juice in the cooler. Check the expiry dates before each season.',
        },
      },
      {
        lab: {
          title: 'Packing Nia’s game-day kit',
          at: 2,
          intro: 'Come to the taping bench. Marcus has laid out a kit for Nia. Check it against her plans before the first practice.',
          steps: [
            {
              do: 'Check the diabetes items',
              see: 'Glucose tablets, juice boxes, a snack with carbs and protein, a copy of her DMMP, and a note of where her own meter and glucagon are kept in her bag.',
            },
            {
              do: 'Check the asthma items',
              ask: 'Marcus packed a spare albuterol inhaler from the team supply for her. Is that right?',
              replies: [
                'Yes, any albuterol will do',
                'No: her own prescribed inhaler comes first; stock medicine only as policy allows',
              ],
              right: 1,
              why: 'Medicine is prescribed to a person. Some states let schools keep stock inhalers under a standing order, but only as their policy says. Her own inhaler, with a spacer, comes first.',
            },
            {
              do: 'Check the glucagon plan',
              see: 'Her plan prescribes nasal glucagon. You confirm it is in her bag, not expired, and that you and the head coach have been trained, as her school’s policy requires.',
            },
            {
              do: 'Write the emergency card',
              see: 'One card for your clipboard: her name, conditions, where her medicines are, her parents’ numbers, and the line "unconscious or cannot swallow: 911, glucagon, nothing by mouth."',
            },
          ],
          record: 'Write the three things on Nia’s emergency card you would check before every game.',
          after: 'Packed, checked, and on paper. On the day she needs it, nobody will have to look for anything.',
        },
      },
      {
        say: 'Who else needs to know? The coach needs to know what a low looks like and that she may stop to treat it. Not her A1c, not her history.',
      },
      {
        say: 'The law backs her. In the U.S., Section 504 and the ADA protect students with diabetes, so schools must let them take part safely.',
        board: {
          title: 'The law, in brief (U.S.)',
          lines: [
            'Section 504 and the ADA: no exclusion for diabetes',
            'A 504 plan lists her school accommodations',
            'She may check sugar and treat a low anywhere',
            'State laws say who may give glucagon or insulin',
            'Check your state and your school’s policy',
          ],
        },
      },
      {
        check: {
          ask: 'A coach says, "She can play, but not if she wears that pump. It might get hit." What is the right response?',
          replies: [
            'Agree: the coach sets the equipment rules',
            'Work with her, her parents and doctor on securing or removing it for games, per her plan',
            'Tell her to stop using insulin on game days',
          ],
          right: 1,
          why: 'Many athletes play with a pump, covered or taken off for a set time, as their doctor decides. Excluding her for diabetes is not allowed, and stopping insulin is dangerous.',
        },
      },
      { say: 'Asthma follows the same pattern: her action plan, her inhaler at the field, the coach briefed on what an attack looks like, the cold-weather warm-up.' },
      { say: 'Then put a date on the calendar to review it all midseason. Plans change: a new pump, a new dose, a new phone number for her mother.' },
      {
        explain: {
          ask: 'Why should the coach know what Nia’s low looks like, but not her full medical history?',
          look: ['need to know', 'privacy', 'safety', 'consent'],
          model: 'The coach is often closest to her and must recognize a low and let her treat it, so that is safety. Her history and test results are private health information, shared only with her consent and only as needed.',
        },
      },
      { pause: PAUSE },
      { say: 'Read the plan, meet the family, pack the kit, brief only what is needed. Then she plays like anyone else. Next case: an outbreak.' },
    ],
    recap: [
      'Before she plays: a physical, her doctor’s written care plans, emergency contacts and consent are in her file.',
      'Her own plan wins over general ranges. Meet her and her family before the first practice; she is the expert on her body.',
      'Pack her kit from the plan and keep an emergency card. Her own inhaler comes first.',
      'Section 504 and the ADA protect her right to play. Share only what each person needs, with consent.',
    ],
    words: [
      { term: 'DMMP', means: 'diabetes medical management plan: a doctor’s written plan for a student’s diabetes care' },
      { term: 'Section 504', means: 'a U.S. law that bars schools from excluding students with disabilities, including diabetes' },
      { term: '504 plan', means: 'a written list of a student’s school accommodations under Section 504' },
      { term: 'insulin pump', means: 'a small device worn on the body that delivers insulin through a thin tube' },
      { term: 'standing order', means: 'a physician’s written order letting trained staff give a medicine under set conditions' },
    ],
    homework: {
      deed: 'Make a game-day medical checklist for one condition',
      how: '1. Choose diabetes or asthma. Read the American Diabetes Association’s "Safe at School" pages, or the CDC’s asthma pages.\n2. Write a one-page checklist a trainer could use before each game: papers in the file, items in the kit, who is briefed and what they are told, and the 911 line.\n3. Mark each item with its source. Keep the checklist.',
      link: 'https://diabetes.org/advocacy/safe-at-school-state-laws',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'at302-11',
    title: 'On the job: a skin outbreak on the team',
    minutes: 14,
    goals: [
      'Manage a cluster of skin infections from the first sore to the all-clear',
      'Work with the coach, physician, school nurse and families in order',
      'Write a notice to families that informs without naming anyone',
    ],
    steps: [
      {
        say: 'Today’s case: Monday, wrestling season. At the skin check you find a boil on one athlete’s thigh. By Wednesday, two more have sores.',
        board: {
          title: 'AT 302 · Lesson 11: An outbreak',
          lines: [
            'One sore, then three: is it a cluster?',
            'Off the mat, to the physician, on the form',
            'Clean, check, teach, every day',
            'Tell families without naming anyone',
          ],
        },
      },
      { say: 'Two or more athletes with similar infections close together in time is treated as a possible cluster. Your job changes from one athlete to the team.' },
      {
        say: 'Here is the order I use. Write it down, because in an outbreak the order is what keeps you calm.',
        board: {
          title: 'The outbreak order',
          lines: [
            '1 Off the mat: each athlete with a sore',
            '2 Physician exam, treatment, a signed skin form',
            '3 Tell your supervisor, the coach and the nurse',
            '4 Clean mats, gear, benches; check the whole team daily',
            '5 Teach hygiene again, and inform families',
          ],
        },
      },
      { say: 'Many schools and health departments want to hear about clusters. Follow your school’s policy on whether the nurse or the health department is told.' },
      {
        solve: {
          title: 'How much of the team?',
          prompt: 'The wrestling team has 32 athletes. By Wednesday, 4 have skin sores. What percent of the team is affected?',
          answer: 12.5,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Divide the number affected by the team size, then multiply by 100.',
            '4 ÷ 32 = 0.125.',
          ],
          solution: '4 ÷ 32 = 0.125, so 12.5% of the team. That is a cluster worth acting on as a team, not one athlete at a time.',
          after: 'One in eight. Numbers like this go into your report to your supervisor and the physician.',
        },
      },
      {
        check: {
          ask: 'The coach says, "Tape over their sores and let them wrestle Saturday. It is the league final." What do you say?',
          replies: [
            'Agree, if the tape is tight',
            'No: each needs a physician’s signed skin form first, by the rules',
            'Let them wrestle only the first match',
          ],
          right: 1,
          why: 'Covering an active infection does not make it safe, and wrestling rules require a physician’s clearance. Wrestling now could spread it to the other team too.',
        },
      },
      { say: 'Be on the coach’s side about the goal: a healthy team on Saturday. A clean mat today is how more of his athletes make it to the final.' },
      {
        say: 'Cleaning is a real procedure, not a wipe-down. The label of the disinfectant is the instruction, and the mats are only part of the room.',
        board: {
          title: 'Cleaning the room',
          lines: [
            'Use a disinfectant registered with the EPA for the job',
            'Follow the label: dilution, and wet contact time',
            'Mats before every practice; benches, handles, scales',
            'Headgear and shared equipment wiped down too',
            'Never mix cleaners: some make toxic gas',
          ],
        },
      },
      { say: 'Your own kit counts too. Wipe your treatment table between athletes and keep a clean tape roll for each, not one roll passed down the line.' },
      {
        lab: {
          title: 'Running the daily skin log',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing each wrestler in turn. Check them and fill in the team’s daily skin log.',
          steps: [
            {
              do: 'Set up for the check',
              see: 'Good light, gloves, the log on a clipboard with columns: date, athlete number, area checked, finding, action, initials. You change gloves between athletes.',
            },
            {
              do: 'Check a returning athlete',
              ask: 'Athlete 7 had a boil. He brings a skin form signed by a physician yesterday. The sore is dry, with no drainage. What do you log?',
              replies: [
                'Cleared per the signed form; covered as the form allows; check daily',
                'Not cleared, since he once had a boil',
                'Cleared, and no need to check him again',
              ],
              right: 0,
              why: 'The physician’s signed form clears him under the rules. You note it, follow what the form says about covering, and keep checking him daily like everyone else.',
            },
            {
              do: 'Check a new athlete',
              see: 'Athlete 15 has a small cluster of blisters near his ear. You log it, keep him off the mat, and send him to the physician today.',
            },
            {
              do: 'Check the room',
              see: 'You confirm the mats were cleaned before practice with the registered disinfectant, left wet for its contact time, and that towels are not being shared.',
            },
          ],
          record: 'Write one line of the daily log for athlete 15, using numbers, not his name.',
          after: 'A log by number, filled in every day, shows exactly when the outbreak turned. It also protects privacy.',
        },
      },
      { say: 'Use the log to see if it is working. New sores should stop within days of cleaning and checking. If they do not, tell the physician.' },
      { say: 'And teach it again. A two-minute talk before practice on showers, towels and reporting sores early does more than a poster on the wall.' },
      {
        say: 'Now families. They will hear rumors. A short, calm notice from the school stops worry and teaches the habits that end the outbreak.',
        board: {
          title: 'A notice to families',
          lines: [
            'What: some athletes have skin infections',
            'What we are doing: checks, cleaning, physician care',
            'What you can do: watch for sores, washing, own towels',
            'Who to call with questions',
            'Never a name, and nothing that could identify one',
          ],
        },
      },
      { say: 'Have your supervisor or the school approve it before it goes out. In a school, letters to families usually go through the administration.' },
      {
        code: {
          title: 'Write the notice to families',
          kind: 'write',
          prompt: 'Write a short notice to the wrestling team’s families. Say some athletes have skin infections, what the team is doing about it, two or more things families can do at home, and who to contact. Do not name or identify any athlete.',
          starter: 'Dear families,\n\nJake and Sam have staph, so keep your kids away from them.',
          tests: [
            { name: 'Speaks of skin infections', uses: 'skin infection', flags: 'i' },
            { name: 'Says what the team is doing', uses: 'check|clean|disinfect|physician|doctor', flags: 'i' },
            { name: 'Gives at least two home habits', count: 'shower|wash|towel|razor|laundr|cover', min: 2, flags: 'i' },
            { name: 'Gives a contact', uses: 'contact|call|email|questions', flags: 'i' },
            { name: 'Names no athlete', lacks: '\\b(Jake|Sam)\\b' },
            { name: 'Calm: no alarm words', lacks: 'panic|epidemic|plague|disgusting|dirty kids', flags: 'i' },
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'At least two paragraphs', paragraphs: [2, null] },
          ],
          hints: [
            'Start with the fact in general words: "a few athletes on the team have skin infections." No names, no details that point to one.',
            'Then what the team is doing (daily checks, mat cleaning, physician care), then home habits (shower after practice, own towels and razors, wash gear), then a contact.',
          ],
          solution: 'Dear wrestling families,\n\nA few athletes on our team have skin infections. They are being treated by a physician and will return when they are cleared. To protect everyone, we are checking every athlete’s skin before each practice and cleaning mats and benches daily with a disinfectant.\n\nYou can help at home. Please have your athlete shower soon after practice, use their own towel and razor, and wash practice clothes after every use. Let us know about any new red, painful or blistered spot.\n\nIf you have questions, please contact the athletic training room at the school.\n\nThank you,\nThe athletic training staff',
          review: 'Calm and general, with no way to identify an athlete. Clear actions for the team and for families, and a contact.',
          after: 'Calm, private and useful. A notice like that ends rumors and starts habits.',
        },
      },
      {
        check: {
          ask: 'A parent calls and asks which athletes have the infection, "so my son can stay away from them." What do you say?',
          replies: [
            'Give the names, since it is for safety',
            'You cannot share who; explain the checks and cleaning keep everyone safer',
            'Say it is just one boy on the second team',
          ],
          right: 1,
          why: 'Health information is private, and even a hint can identify an athlete. The daily checks, cleaning and physician clearance are what protect her son.',
        },
      },
      {
        explain: {
          ask: 'Why do you keep an infected athlete off the mat even if the sore is small and covered?',
          look: ['contact', 'spread', 'physician', 'team'],
          model: 'Skin infections spread by skin-to-skin contact and through mats, and a cover can slip in a match. Keeping one athlete out until a physician clears him protects the whole team and the opponents.',
        },
      },
      { pause: PAUSE },
      { say: 'An outbreak is ended by boring habits done every day. Next case: the hardest conversations of the job, about pressure, privacy and the law.' },
    ],
    recap: [
      'Two or more similar infections close together are a possible cluster: act for the whole team.',
      'Off the mat, physician care and a signed skin form, tell the coach and nurse, clean and check daily, teach hygiene.',
      'Keep a daily skin log by athlete number, and tell the physician if new sores keep appearing.',
      'Notices to families are calm and general, approved by the school, and never name or identify an athlete.',
    ],
    words: [
      { term: 'cluster', means: 'two or more similar cases close together in time and place' },
      { term: 'skin log', means: 'a daily record of skin checks, findings and actions, by athlete number' },
      { term: 'disinfectant', means: 'a cleaner that kills germs on surfaces when used as its label directs' },
      { term: 'boil', means: 'a painful, pus-filled bump from a bacterial infection of a hair follicle' },
    ],
    homework: {
      deed: 'Write a calm, private notice about an illness going round a group',
      how: '1. Pick a group you know (a team, a class, a club) and imagine a cold or stomach bug is going round.\n2. Write a notice of under 150 words: what is happening in general terms, what the group is doing, two things people can do, and a contact. Name no one.\n3. Read it to someone and ask if they can guess who is sick. If they can, cut the clue. Keep it; do not send it unless the group really needs it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'at302-12',
    title: 'On the job: pressure, privacy and the report',
    minutes: 14,
    goals: [
      'Hold a medical decision under pressure from a coach or parent',
      'Answer requests for health information within the law',
      'Write an incident report and know when the law requires you to report',
    ],
    steps: [
      {
        say: 'Our last case of the unit is not a disease. It is a bad Saturday. A tournament, a star, a cut over her eye, and a lot of people who want things.',
        board: {
          title: 'AT 302 · Lesson 12: Pressure and the report',
          lines: [
            'The coach who wants her back in',
            'The reporter, the scout, the group chat',
            'The incident report',
            'When the law says you must report',
          ],
        },
      },
      { say: 'Maya, 17, takes an elbow over the eye. The cut needs closing, and her symptoms after the hit suggest a concussion. She is out.' },
      {
        say: 'The coach comes over angry. Your goal is not to win the argument. It is to keep her out, keep the relationship, and write it down.',
        board: {
          title: 'Holding the line, calmly',
          lines: [
            'Lower your voice; step away from the crowd',
            'Say the decision and the reason in one sentence',
            'Name the rule: medical staff decide return',
            'Offer what you can: a status update at halftime',
            'Tell your supervisor; document what was said',
          ],
        },
      },
      {
        lab: {
          title: 'The angry coach',
          at: 0,
          intro: 'Come to the demonstration table. Marcus will play the coach. He is loud and he is under pressure. Stay calm.',
          steps: [
            {
              do: 'Hear the coach out',
              see: 'Marcus: "She’s my best player and it’s a cut. Glue it and get her back out there. College scouts are here!"',
            },
            {
              do: 'Choose your first sentence',
              ask: 'Which opening keeps the decision and the relationship?',
              replies: [
                '"Coach, she has signs of a concussion, so she is out today. I’ll update you at halftime."',
                '"You never listen to me. She is out and that is final."',
                '"Fine, but it is on you if something happens."',
              ],
              right: 0,
              why: 'One calm sentence with the reason and an offer. The second starts a fight, and the third hands a medical decision to the coach, which you may not do.',
            },
            {
              do: 'Hold when he pushes again',
              see: 'Marcus pushes again. You repeat, calmly: "Return to play is a medical decision under our policy. She cannot go back in today." He walks away, still angry.',
            },
            {
              do: 'Close the loop',
              see: 'After the game you tell your supervisor, then write a factual note: the time, what the coach asked, what you said, and that the athlete stayed out.',
            },
          ],
          record: 'Write the one sentence you would repeat to a coach who will not take no for an answer.',
          after: 'Calm, short, repeated. You do not need the coach to agree. You need the athlete safe and the facts on paper.',
        },
      },
      { say: 'Pressure also comes from parents and from the athlete herself. The answer is the same: the medical decision, kindly, and the facts on paper.' },
      { say: 'Prepare before the season. A written policy, signed by the athletic director and the team physician, means you are quoting a rule, not your mood.' },
      {
        say: 'Then the information requests. A local reporter asks about her injury. A college scout asks. Her teammates ask in the group chat.',
        board: {
          title: 'Who gets what',
          lines: [
            'Reporter or scout: nothing without her written OK',
            'Coach: playing status only',
            'Teammates and group chats: nothing from you',
            'Parents of a minor: the full picture',
            'Your own social media: never about an athlete',
          ],
        },
      },
      {
        check: {
          ask: 'A college scout at the game asks you whether Maya has had concussions before. She has not given permission to share. What do you say?',
          replies: [
            'Yes, since it helps her recruiting',
            'You cannot discuss an athlete’s health; she or her family can share what they choose',
            'Tell him off the record',
          ],
          right: 1,
          why: 'Her health history is hers. With her written permission (and a parent’s, for a minor), she may share it. There is no off the record in health care.',
        },
      },
      { say: 'And never post. Not a photo of the training room with an athlete in the back, not "rough night for our #10." Trainers have lost jobs for less.' },
      {
        say: 'Now the incident report. It is not the medical note. It records an event for your employer: what happened, where, who, and what was done.',
        board: {
          title: 'The incident report',
          lines: [
            'Date, time, exact place',
            'Who was involved; witnesses and how to reach them',
            'What happened, in order, in plain facts',
            'What care was given, and who was told',
            'No guesses, no blame, signed and dated',
          ],
        },
      },
      {
        code: {
          title: 'Write the incident report',
          kind: 'write',
          prompt: 'Write the "description of the incident" section of an incident report for Maya’s injury. Include the date and time, the place, what happened in order, the care given, who was notified, and a witness. Use facts only, no opinions about the other player or the referee.',
          starter: 'Maya got elbowed by a dirty player and the ref did nothing.',
          tests: [
            { name: 'Gives a time', uses: '\\d{1,2}:\\d{2}' },
            { name: 'Gives a place', uses: 'court|field|gym|bench|sideline', flags: 'i' },
            { name: 'Says what care was given', uses: 'pressure|dressing|bandage|gauze|ice|assess|evaluat', flags: 'i' },
            { name: 'Says who was notified', uses: 'notified|informed|called|told', flags: 'i' },
            { name: 'Names a witness', uses: 'witness', flags: 'i' },
            { name: 'No blame or opinion', lacks: 'dirty|ref did nothing|on purpose|stupid|careless', flags: 'i' },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'Start with when and where: date, time, which court. Then what happened, as a camera would have seen it.',
            'Then the care in order (pressure, a sterile dressing, the concussion check), who you told (parent, coach, supervisor) and a witness’s name and role.',
          ],
          solution: 'On Saturday, March 8, at 2:15 PM, on Court 2 of the high school gym, during the second half, Maya (#10) was struck above the left eye by another player’s elbow while both went for a rebound. Bleeding began at once. The athletic trainer applied direct pressure with gauze and a sterile dressing. Maya was evaluated on the sideline for a possible concussion and removed from play. Her mother was notified at 2:25 PM and took her for medical care. The head coach and my supervisor were informed. Witness: Assistant Coach Dana Price, who was on the bench.',
          review: 'Facts in order, a time and a place, the care and the notifications, and a witness. No opinion about intent or the referee.',
          after: 'A camera’s account, in order, signed. That report will hold up whoever reads it.',
        },
      },
      {
        say: 'One more duty. In every U.S. state, people who work with children in schools must report suspected child abuse. Who exactly is named varies by state.',
      },
      { say: 'If an injury does not fit the story, or an athlete tells you someone hurts them, you report to the agency your state names. You do not investigate.' },
      { say: 'Do not promise to keep a secret you may have to share. Say: "Thank you for telling me. I need to get help to keep you safe."' },
      {
        check: {
          ask: 'A 14-year-old has bruises in odd places and says quietly that someone at home hurts her. What is your duty?',
          replies: [
            'Report it as your state law and school policy require, and support her',
            'Investigate first to make sure it is true',
            'Keep it secret, as she asked',
          ],
          right: 0,
          why: 'You report a reasonable suspicion; trained investigators decide what happened. Check your state’s law and your school’s procedure, and tell her honestly you must get help.',
        },
      },
      {
        explain: {
          ask: 'Why does the incident report leave out who was to blame, even when you are sure?',
          look: ['facts', 'opinion', 'legal', 'record'],
          model: 'A report is a record of facts that others may rely on, sometimes in a legal dispute. Opinions about blame can be wrong, can be quoted against you and the school, and do not help anyone care for the athlete.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the job unit. Next, your project: you build something real from all of this, and you keep it.' },
    ],
    recap: [
      'Hold a medical decision calmly: one sentence, the reason, the rule, an offer of an update. Tell your supervisor and document it.',
      'Reporters, scouts and teammates get nothing without the athlete’s written OK. Coaches get status. Never post about an athlete.',
      'An incident report records the event in facts: when, where, who, what happened, the care, who was told, witnesses.',
      'People who work with children must report suspected abuse as their state requires. Report; do not investigate.',
    ],
    words: [
      { term: 'incident report', means: 'an employer’s record of an event: what happened, where, who, and what was done' },
      { term: 'mandated reporter', means: 'a person the law requires to report suspected child abuse or neglect' },
      { term: 'release of information', means: 'a signed permission to share health information with a named person' },
      { term: 'witness', means: 'a person who saw the event and can describe it' },
    ],
    homework: {
      deed: 'Write a factual incident report for a small real event you saw',
      how: '1. Choose a small, real, harmless event (a spilled drink, a dropped phone, a missed bus).\n2. Write an incident report: date, time, place, what happened in order, what was done, who was told, a witness. Facts only.\n3. Circle every word that is an opinion and rewrite it as something a camera could record. Keep both versions.\n4. Look up your state’s mandated reporter rules on the Child Welfare Information Gateway and write two lines on who must report.',
      link: 'https://www.childwelfare.gov/',
    },
  },

  // ═════════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'at302-13',
    title: 'Project: plan your game-day medical binder',
    minutes: 13,
    goals: [
      'Choose a real venue and say what your binder is, and what it is not',
      'Pick the parts and the sources you will check every fact against',
      'Plan four sittings with a written finish line',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you build one real thing and keep it: a game-day medical binder for a place where you play or watch sport.',
        board: {
          title: 'AT 302 · Your Project: the binder',
          lines: [
            'An emergency action plan for one real venue',
            'Five quick cards: concussion, asthma, low sugar,',
            '  skin and illness, lightning',
            'A blank contact sheet and a 911 call script',
            'Checked, drilled, and shown',
          ],
        },
      },
      { say: 'Why this? Because every athletic trainer keeps one, and because building it makes you walk every step of this class in a real place.' },
      {
        say: 'Lesson 13 plans it. Lesson 14 builds it. Lesson 15 checks it on site and improves it. Lesson 16 finishes it and shows you how to talk about it.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: venue, scope, parts, sources, finish line',
            '14 Build: the venue plan, the cards, the call script',
            '15 Check: walk the route, time it, drill it, fix it',
            '16 Finish: assemble, date it, show it, say it',
          ],
        },
      },
      {
        say: 'First, the venue. Pick one you can visit freely: a school field, a park court, a community pool or gym. Ask staff before you walk behind doors.',
      },
      {
        say: 'Next, what it is and is not. Put this on the cover, word for word if you like.',
        board: {
          title: 'What the binder is, and is not',
          lines: [
            'Is: a study aid and a plan for one venue',
            'Is: checked against named, reliable sources',
            'Is not: medical advice, or permission to treat anyone',
            'Is not: a place for any real person’s health data',
            'Every card ends with "call 911 when…"',
          ],
        },
      },
      {
        check: {
          ask: 'A friend with asthma offers you her real action plan and medicines list for your binder. What do you do?',
          replies: [
            'Copy it in, since she offered',
            'Thank her, and use a blank template or a made-up example instead',
            'Copy it but leave off her last name',
          ],
          right: 1,
          why: 'Your binder is a study aid that others may see. Real health details do not belong in it, even offered. A blank template teaches the same thing safely.',
        },
      },
      { say: 'Now sources. Every fact on every card must come from a source you can name. Not memory, not a video. Pick them now.' },
      { say: 'A good source is written by a body that answers for it, is dated, and cites evidence. A stranger’s post with nice graphics is none of those.' },
      {
        say: 'These are the ones I trust for this binder. All are free and kept up to date.',
        board: {
          title: 'Sources for the binder',
          lines: [
            'Concussion: CDC HEADS UP',
            'Asthma and diabetes: CDC; American Diabetes Assn.',
            'Emergency plans, heat, lightning: NATA statements',
            'Lightning: National Weather Service safety pages',
            'CPR and AED: American Red Cross or AHA',
          ],
        },
      },
      {
        solve: {
          title: 'Budget your sittings',
          prompt: 'You have four 45-minute sittings, 180 minutes in all. You plan 60 minutes for the venue plan and visit, 15 minutes for each of the five cards, and 20 minutes for the call script. How many minutes are left for checking and finishing?',
          answer: 25,
          unit: 'minutes',
          hints: [
            'Add what you have planned, then take it from 180.',
            'Cards: 5 × 15 = 75. Then 60 + 75 + 20 = 155.',
          ],
          solution: '5 × 15 = 75 for the cards. 60 + 75 + 20 = 155 minutes planned. 180 − 155 = 25 minutes left for checking and finishing, which is tight. Trim or add a sitting now.',
          after: 'Twenty-five is thin for checking on site. Better to know that today than on the last evening.',
        },
      },
      {
        lab: {
          title: 'Scoping Marcus’s binder',
          at: 2,
          intro: 'Come to the taping bench. Marcus has a plan for his binder. Help him make it one he can finish and trust.',
          steps: [
            {
              do: 'Hear his plan',
              see: 'Marcus wants plans for every field in the county, twenty condition cards, and a list of the players on his brother’s team with their allergies.',
            },
            {
              do: 'Cut the scope',
              ask: 'What is the best advice?',
              replies: [
                'One venue he can visit, the five cards from class, and add more later',
                'Keep all of it; ambition is good',
                'Drop the cards and do only the county map',
              ],
              right: 0,
              why: 'One venue done properly teaches every step. Five checked cards beat twenty guessed ones. A finished small binder can grow.',
            },
            {
              do: 'Look at the player list',
              ask: 'What about the list of real players and their allergies?',
              replies: [
                'Keep it; allergies matter',
                'Take it out: real health data does not go in a study binder',
              ],
              right: 1,
              why: 'That information belongs to the players and their families, and a real team’s trainer keeps it securely with consent. A study binder uses a blank form.',
            },
            {
              do: 'Write his finish line',
              see: 'He writes: "Done = one venue plan, five cards, a blank contact sheet and a call script, each fact sourced, walked and drilled once, dated."',
            },
          ],
          record: 'Write what you cut from Marcus’s plan and why.',
          after: 'One venue, five cards, no real health data, a finish line on paper. Now it is a plan he can keep.',
        },
      },
      { say: 'Choose the format you will really carry. A thin folder, index cards on a ring, or a document on your phone that works with no signal.' },
      {
        check: {
          ask: 'Which source is best for the lightning card?',
          replies: [
            'A video from a sports fan channel',
            'The National Weather Service’s lightning safety pages',
            'What your old coach always said',
          ],
          right: 1,
          why: 'The National Weather Service is the official U.S. source on lightning safety and keeps its pages current. Memory and fan videos can be out of date or wrong.',
        },
      },
      { say: 'Last, a date. Write the day you checked each source on the card. Guidance changes, and a date tells the reader how fresh it is.' },
      { say: 'Write the plan down today, on one page. A plan in your head grows and shrinks. A plan on paper can be checked off.' },
      {
        note: {
          prompt: 'Write your plan: the venue, the format, the five cards, your sources and your finish line in one sentence.',
          example: 'Venue: Lincoln Park courts. Format: ring of index cards. Sources: CDC, ADA, NATA, NWS, Red Cross. Done = venue plan, five cards, script, all checked.',
        },
      },
      { pause: PAUSE },
      { say: 'One venue, honest cover, named sources, a written finish line. Next sitting, you build it.' },
    ],
    recap: [
      'The binder: an emergency plan for one real venue, five condition cards, a blank contact sheet and a 911 call script.',
      'It is a study aid, not medical advice. The cover says so, and no real person’s health data goes in it.',
      'Every fact comes from a named, reliable source: CDC, the ADA, NATA, the National Weather Service, the Red Cross or AHA.',
      'Pick a small scope you can finish, budget the sittings with numbers, and write the finish line down.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers, and what it leaves out' },
      { term: 'finish line', means: 'a written statement of what "done" means' },
      { term: 'template', means: 'a blank form with the headings, filled in only when it is really used' },
      { term: 'position statement', means: 'a professional body’s published, evidence-based advice on a topic, such as NATA’s' },
    ],
    homework: {
      deed: 'Write a one-page plan for your game-day medical binder',
      how: '1. Choose one venue you can visit freely, and write its name and street address.\n2. List the parts (venue plan, five cards, blank contact sheet, call script) and the format.\n3. Name a source for each card, and bookmark them.\n4. Write the cover line ("A study aid, not medical advice") and your finish line, and budget four sittings in minutes. Keep the page.',
      link: 'https://www.nata.org/news-publications/pressroom/statements/position',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'at302-14',
    title: 'Project: build the venue plan and the cards',
    minutes: 14,
    goals: [
      'Write an emergency action plan page for your venue',
      'Write a 911 call script anyone could read aloud',
      'Turn each condition into one card that ends in when to call 911',
    ],
    steps: [
      {
        say: 'Today you build. Start with the venue plan, because every card points back to it: when you call 911, this page says how help gets in.',
        board: {
          title: 'AT 302 · Lesson 14: Build it',
          lines: [
            'The venue plan: one page',
            'The 911 call script',
            'Five cards, one shape',
            'Sources written on every card',
          ],
        },
      },
      {
        say: 'Lesson 4 gave you the parts of an emergency action plan. Here they are as a page you can fill in for your venue.',
        board: {
          title: 'The venue plan page',
          lines: [
            'Venue name and full street address; nearest cross street',
            'Where EMS enters; gate, key, who unlocks it',
            'Nearest AED and phone; first aid kit',
            'Roles: caller, CPR, AED runner, meet the ambulance',
            'Nearest shelter for lightning',
          ],
        },
      },
      { say: 'Visit the venue to fill it in. If you cannot find the AED, ask the staff where it is. If there is none, write that down too: that is a finding.' },
      {
        say: 'Draw a map. A simple sketch: the field or court, the entrance for the ambulance, the AED, the phone, the shelter. Arrows, not art.',
      },
      {
        solve: {
          title: 'How long to fetch the AED?',
          prompt: 'At your venue the AED hangs in the lobby, 180 meters from the far end of the field. A runner covers about 3 meters per second. How many seconds to reach it and run back with it?',
          answer: 120,
          unit: 'seconds',
          hints: [
            'There and back is twice the distance.',
            '2 × 180 = 360 meters. Then divide by 3 meters per second.',
          ],
          solution: 'There and back is 2 × 180 = 360 meters. 360 ÷ 3 = 120 seconds, or 2 minutes, before anyone finds the door, the case or the way. Write it on the plan.',
          after: 'Two minutes at a run, at best. A shock within three to five minutes of collapse is the usual goal, so every second of that route matters.',
        },
      },
      {
        say: 'Next, the 911 call script. In a crisis people forget the address of a place they visit every week. The script reads it for them.',
        board: {
          title: 'The 911 call script',
          lines: [
            'Where: the address, and which entrance to use',
            'What: what happened, and how many are hurt',
            'Who: age, awake or not, breathing or not',
            'What is being done: CPR, the AED',
            'Do not hang up until the dispatcher says so',
          ],
        },
      },
      {
        code: {
          title: 'Write your 911 call script',
          kind: 'write',
          prompt: 'Write a 911 call script for your venue (make up a realistic address if you prefer). Start with the location and the entrance for the ambulance, then what happened, the person’s condition, what is being done, and a reminder to stay on the line.',
          starter: 'Hi, someone is hurt, please come quick.',
          tests: [
            { name: 'Gives a street address with a number', uses: '\\d+\\s+\\w+.*\\b(street|st|avenue|ave|road|rd|drive|dr|lane|ln|boulevard|blvd|way)\\b', flags: 'i' },
            { name: 'Names the entrance or gate', uses: 'entrance|gate|door|driveway|parking lot', flags: 'i' },
            { name: 'Asks about breathing or being awake', uses: 'breath|awake|conscious|respon', flags: 'i' },
            { name: 'Mentions CPR or the AED', uses: 'CPR|AED|defibrillator', flags: 'i' },
            { name: 'Says to stay on the line', uses: 'stay on the line|do not hang up|don’t hang up|don\'t hang up', flags: 'i' },
            { name: 'Between 50 and 150 words', words: [50, 150] },
          ],
          hints: [
            'Put the address first, with the street number, then the exact entrance the ambulance should use and any gate code or key holder.',
            'Then blanks for what happened and the person: age, awake or not, breathing or not. Then CPR or the AED in use, and "stay on the line."',
          ],
          solution: 'Location: Lincoln Park athletic field, 1420 Garden Street, at the corner of Fifth Avenue. Ambulance: use the north parking lot entrance; the gate is open on game days.\n\nWhat happened: a ___-year-old player collapsed on the field. Number of people hurt: ___.\n\nCondition: Is the person awake? ___ Breathing normally? ___\n\nWhat we are doing: CPR has started, and the AED is on its way from the lobby.\n\nStay on the line and follow the dispatcher’s instructions until they say to hang up. Someone is going to the north lot to meet the ambulance.',
          review: 'Location and entrance first, blanks for the facts a dispatcher asks, what is being done, and stay on the line. Readable aloud by a stranger in a panic.',
          after: 'Tape that to the back of the binder and beside the phone. The address will be there when your memory is not.',
        },
      },
      { say: 'Now the five cards. Give them all the same shape, so your eye knows where to look in a hurry.' },
      { say: 'Keep the numbers you learned: 100.4°F, 70 mg/dL, 15 grams and 15 minutes, 30 seconds flash to bang, peak flow zones. Numbers are what memory drops.' },
      {
        say: 'Here is the shape. Every card, the same five parts, front and back of one index card at most.',
        board: {
          title: 'One card, five parts',
          lines: [
            'Title: the condition, and one line on what it is',
            'Look for: the signs and symptoms',
            'Do: the steps, in order, with numbers and times',
            'Call 911 when: the red flags, in bold',
            'Source: where each fact came from, and the date',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs under "Call 911 when" on the low blood sugar card?',
          replies: [
            'Unconscious, seizing, or cannot swallow',
            'Feels hungry after practice',
            'Sugar reads 75 mg/dL before exercise',
          ],
          right: 0,
          why: 'Those are the signs of a severe low, where nothing goes by mouth and help is needed now. The others are managed with the plan and a snack.',
        },
      },
      {
        lab: {
          title: 'Reviewing a first draft card',
          at: 0,
          intro: 'Come to the demonstration table. Marcus has drafted his concussion card. Check it against the shape and the source.',
          steps: [
            {
              do: 'Read his "Look for" section',
              see: '"Knocked out, bleeding from the ears." Nothing about headache, fog, balance, or repeating questions.',
            },
            {
              do: 'Find the error',
              ask: 'What is the biggest problem with that section?',
              replies: [
                'It lists only rare, severe signs and misses the common ones',
                'It is too long',
                'It should be in red ink',
              ],
              right: 0,
              why: 'Most concussions happen without loss of consciousness. A card that waits for being knocked out will miss most of them. The common signs and symptoms come first.',
            },
            {
              do: 'Check the "Do" section against the source',
              see: 'He wrote "back the next day if they feel fine." The CDC page says no return the same day, then a stepwise return after clearance. He corrects it and notes the source.',
            },
            {
              do: 'Check the last line',
              see: 'He adds a source line: "CDC HEADS UP, read on the date he checked it." Now anyone can check his card.',
            },
          ],
          record: 'Write the "Call 911 when" section of your own concussion card.',
          after: 'Common signs first, the steps checked against the source, the red flags in bold, the source named. That card can be trusted.',
        },
      },
      { say: 'Write in your own words. Copying a page line by line teaches you nothing, and the card should sound like you explaining it at the field.' },
      { say: 'Keep the contact sheet blank: headings for name, condition, medicines and their location, parent phone. Fill it only if a real team asks you to.' },
      {
        check: {
          ask: 'Your venue has no AED anywhere. What goes on your venue plan?',
          replies: [
            'Leave the AED line off so the page looks complete',
            'Write "No AED on site" and the nearest one you could find, with its distance',
            'Write in the AED you think it should have',
          ],
          right: 1,
          why: 'A plan must tell the truth about the place. A missing AED is a real finding, and the nearest one and its distance may matter in a collapse.',
        },
      },
      { say: 'A plan that hides a gap is worse than none, because people trust it. Write what is really there.' },
      {
        explain: {
          ask: 'Why should all five cards have the same shape?',
          look: ['find', 'hurry', 'same place', 'red flags'],
          model: 'In an emergency there is no time to read. If every card puts the steps and the "call 911 when" in the same place, the eye goes straight to them, and nothing is missed on the card you use least.',
        },
      },
      { pause: PAUSE },
      { say: 'A venue page, a script, five cards of one shape, every fact sourced. Next sitting, you take it out and test it.' },
    ],
    recap: [
      'The venue plan page: address, EMS entrance and key, AED and phone, roles, lightning shelter, and a simple map.',
      'The 911 call script starts with the address and entrance, then what happened, the condition, what is being done, and stay on the line.',
      'Each card has the same five parts: what it is, look for, do, call 911 when, and the source with a date.',
      'Write in your own words, check every fact against the source, and keep the contact sheet a blank template.',
    ],
    words: [
      { term: 'AED', means: 'automated external defibrillator: a device that checks the heart’s rhythm and can shock it' },
      { term: 'dispatcher', means: 'the person who answers a 911 call, sends help and gives instructions' },
      { term: 'call script', means: 'a written guide for an emergency call so key facts are not forgotten' },
      { term: 'EMS', means: 'emergency medical services: the ambulance crew and paramedics' },
    ],
    homework: {
      deed: 'Build your venue plan page, 911 script and five condition cards',
      how: '1. Visit your venue in daylight. Write the address, the best entrance for an ambulance, where the AED and phone are (ask staff), and the nearest lightning shelter. Sketch a map.\n2. Write the 911 call script for it.\n3. Write the five cards in the same five-part shape, each fact checked against its source, with the source and date on the card.\n4. Keep everything together in your binder.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'at302-15',
    title: 'Project: walk it, drill it, fix it',
    minutes: 14,
    goals: [
      'Walk and time your venue’s emergency route on site',
      'Run a tabletop drill of your plan with two or three friends',
      'Check every card against its source and keep a fix list',
    ],
    steps: [
      {
        say: 'A plan nobody has tested is a guess. Today you test yours three ways: on foot, around a table, and against the sources.',
        board: {
          title: 'AT 302 · Lesson 15: Test it',
          lines: [
            'Walk the route and time it',
            'A tabletop drill with friends',
            'Every fact against its source',
            'A fix list, then the fixes',
          ],
        },
      },
      {
        say: 'First, the walk. Go to your venue, stand where a player would fall, and walk the route to the AED and back. Time it with your phone.',
        board: {
          title: 'The walk-through',
          lines: [
            'From the farthest spot to the AED, and back',
            'From the field to where the ambulance enters',
            'Is each gate open? Who has the key?',
            'Does your phone have signal there?',
            'Write every surprise on the fix list',
          ],
        },
      },
      { say: 'Walk it at a brisk pace; do not sprint on a route you do not know. Your planned speed from lesson 14 and your real time will differ.' },
      {
        solve: {
          title: 'Over the target',
          prompt: 'Your target is to have the AED at the far end of the field within 3 minutes. On the walk-through, the round trip takes 3 minutes 40 seconds. By how many seconds are you over the target?',
          answer: 40,
          unit: 'seconds',
          hints: [
            'Turn both times into seconds.',
            '3 minutes = 180 seconds; 3 minutes 40 seconds = 220 seconds.',
          ],
          solution: '3:40 is 220 seconds and the target is 180 seconds. 220 − 180 = 40 seconds over. On the fix list: send the runner the moment someone collapses, or find a nearer AED.',
          after: 'Forty seconds you only found by walking it. That is why we walk it.',
        },
      },
      { say: 'Ask yourself what would shorten it: a runner sent at once, a nearer AED in a coach’s bag, a door propped on game days. Write the ideas down.' },
      { say: 'Then walk the ambulance’s way in. Is the gate wide enough? Is it chained? Would a driver see the entrance from the street? Note what you find.' },
      {
        say: 'Next, a tabletop drill. Two or three friends sit with you and the binder. You read a scenario; each says what they would do. Nobody acts it out.',
        board: {
          title: 'A tabletop drill',
          lines: [
            'Read the scenario: "A player collapses at midfield."',
            'Each person names their role and first action',
            'Follow the plan page: who calls, who runs, who meets',
            'Read the 911 script aloud, with a timer',
            'Stop; ask what was missing; write it down',
          ],
        },
      },
      {
        lab: {
          title: 'The tabletop drill',
          at: 1,
          intro: 'Come to the treatment tables. Bea and Marcus will be your friends at the table. Run the drill on your own binder.',
          steps: [
            {
              do: 'Read the scenario aloud',
              see: '"Saturday, 3 PM. A player collapses at midfield and is not responding. A thunderstorm is forecast for later." You hand out the roles from your plan page.',
            },
            {
              do: 'Ask who calls 911',
              see: 'Bea picks up the script and reads it in 40 seconds. She stumbles at the entrance: your script says "the main gate" but there are two gates.',
            },
            {
              do: 'Ask who fetches the AED',
              ask: 'Marcus asks, "Where exactly is it?" Your plan says only "in the building." What goes on the fix list?',
              replies: [
                'Nothing; he can ask someone',
                'The exact spot: "lobby, left wall, by the trophy case," and the map marked',
              ],
              right: 1,
              why: 'In an emergency nobody has time to search. The exact location, on the plan and the map, saves the seconds a search would cost.',
            },
            {
              do: 'Add the storm',
              see: 'You read: "Thunder is heard 20 seconds after a flash." Everyone points to the shelter on the map, and someone checks the lightning card for when play can resume.',
            },
            {
              do: 'Debrief',
              see: 'You ask each friend what was confusing. The list: which gate, where the AED is, and the shelter has no key on weekends.',
            },
          ],
          record: 'Write the three items from your own drill’s fix list.',
          after: 'A ten-minute drill at a table found three gaps. On the real day, each of them would have cost time.',
        },
      },
      {
        check: {
          ask: 'During the drill a friend says, "Let’s practice CPR on each other to make it real." What is the right answer?',
          replies: [
            'Go ahead, gently',
            'No: never do compressions on a person; learn CPR on a manikin in a certified class',
          ],
          right: 1,
          why: 'Chest compressions on a healthy person can injure them. Real CPR practice is done on manikins in a certified course, such as one from the Red Cross or AHA.',
        },
      },
      {
        say: 'Third, the source check. Take each card and its source side by side. Read every number on the card and find it on the page.',
        board: {
          title: 'The source check',
          lines: [
            'Every number on the card, found in the source',
            'Every step in the right order',
            'Anything the source says that the card misses',
            'Source name and the date checked, on the card',
            'Anything you could not confirm: cut it',
          ],
        },
      },
      {
        check: {
          ask: 'Your skin card says "back on the mat after 24 hours of antibiotics." The rules you checked say at least 72 hours and a signed form. What do you do?',
          replies: [
            'Keep 24; it is close enough',
            'Correct it to the rule, add the signed form, and note the source',
            'Remove the skin card entirely',
          ],
          right: 1,
          why: 'Small number errors are the most dangerous kind on a card, because they look right. Fix it, name the source, and check the other cards for the same mistake.',
        },
      },
      { say: 'Then ask someone who knows more than you to look. A coach, a school nurse, a certified athletic trainer if you know one. Ask politely; accept a no.' },
      { say: 'When they point out a mistake, thank them and write it down. Do not argue at the table. Check it against the source later, calmly.' },
      { say: 'Keep the fix list as a table: the problem, where you found it, the fix, and the date fixed. Then work down it and tick each one.' },
      { say: 'Raise the version number when the fixes are in. Version 1 was your draft; version 2 is the one that survived a test.' },
      {
        note: {
          prompt: 'Write your fix list as a table: problem, where found, the fix, date fixed. Add at least three rows from your walk and drill.',
          example: 'Two gates, script says "main gate" | drill | "north gate on Fifth Ave" | Oct 12.',
        },
      },
      { pause: PAUSE },
      { say: 'Walked, drilled, checked, fixed. Your binder is better than it was this morning. Next sitting, you finish it and learn to show it.' },
    ],
    recap: [
      'Walk the emergency route on site and time it; write every surprise on a fix list.',
      'A tabletop drill reads a scenario aloud and assigns roles. Nobody does CPR on a person; that is learned on a manikin.',
      'Check every number and step on every card against its source, and cut what you cannot confirm.',
      'Ask someone who knows more to review it, keep the fix list as a table, and tick each fix with its date.',
    ],
    words: [
      { term: 'walk-through', means: 'going over an emergency route on site to find problems before they matter' },
      { term: 'tabletop drill', means: 'a practice where people talk through an emergency plan step by step, without acting it out' },
      { term: 'debrief', means: 'a short talk after a drill or event about what worked and what did not' },
      { term: 'fix list', means: 'a written list of problems found, their fixes and when each was done' },
    ],
    homework: {
      deed: 'Walk and time your venue route, run a tabletop drill, and fix three things',
      how: '1. At your venue, walk from the farthest spot to the AED and back at a brisk walk, and from the field to the ambulance entrance. Time both with your phone.\n2. Run a ten-minute tabletop drill with two or three friends or family, reading your scenario and the 911 script aloud. No hands-on CPR.\n3. Check every card against its source.\n4. Write a fix list of at least three problems, fix them, and date each fix.',
      link: 'https://www.weather.gov/safety/lightning',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'at302-16',
    title: 'Project: finish, show and what comes next',
    minutes: 14,
    goals: [
      'Assemble the binder with a date, a version and a review plan',
      'Describe the project honestly on a résumé and in an interview',
      'Choose your next step toward working in sports medicine',
    ],
    steps: [
      {
        say: 'Last sitting. You finish the binder, learn to talk about it, and pick what you do next. This is the part most people skip. Do not.',
        board: {
          title: 'AT 302 · Lesson 16: Finish and show',
          lines: [
            'Assemble: order, date, version',
            'Share it the right way',
            'Say it: résumé and interview',
            'Next: certification, shadowing, school',
          ],
        },
      },
      {
        say: 'Put it in the order you would reach for it. The emergency pages at the front, the learning at the back.',
        board: {
          title: 'The finished binder',
          lines: [
            'Cover: venue, your name, "a study aid, not advice"',
            '1 Venue plan and map; 2 the 911 script',
            '3 Five cards: concussion, asthma, low sugar,',
            '  skin and illness, lightning',
            '4 Blank contact sheet; 5 sources and fix list',
          ],
        },
      },
      { say: 'Date it and give it a version: "Version 2, checked October 12." Then set a review date a season away. Plans go stale when gates and AEDs move.' },
      {
        check: {
          ask: 'Six months from now, a new AED is put in at your venue. What should happen to your binder?',
          replies: [
            'Nothing; it was correct when it was made',
            'Update the plan and map, raise the version, and date the change',
            'Throw it away and start over',
          ],
          right: 1,
          why: 'An emergency plan is a living document. A dated version shows what changed and when, and keeps it trustworthy.',
        },
      },
      { say: 'Sharing it. You may offer a copy of the venue page to the facility’s manager or a coach, as a suggestion. It is their decision whether to use it.' },
      { say: 'Never present it as an official plan for a place, and never as medical advice. Official plans are approved by the people who run the venue.' },
      { say: 'Keep a photo of each page in your portfolio. A short folder of work you did beats a long list of things you say you can do.' },
      {
        say: 'Now how to say it. A résumé line names what you did, what it covered, and what changed because of it. Honest, specific, short.',
        board: {
          title: 'A résumé line that is true',
          lines: [
            'Built a game-day emergency plan and five condition',
            '  cards for a community field, checked against CDC,',
            '  NATA and NWS guidance',
            'Ran a timed walk-through and drill; fixed 5 gaps',
            'Never: "certified," "treated," "trainer" unless true',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé entry',
          kind: 'write',
          prompt: 'Write a résumé entry for your binder project: a one-line title with the place and season, then two or three bullet lines starting with a strong verb. Name what you built, the sources you checked, and one result with a number.',
          starter: 'Medical binder\n- I am basically an athletic trainer now',
          tests: [
            { name: 'Has two or more bullet lines', count: '^\\s*[-•*]\\s', min: 2, flags: 'm' },
            { name: 'Bullets start with a strong verb', uses: '^\\s*[-•*]\\s*(Built|Created|Wrote|Designed|Ran|Led|Mapped|Timed|Checked|Reviewed|Developed|Tested|Fixed|Organized)', flags: 'm' },
            { name: 'Names at least one source', uses: 'CDC|NATA|Weather Service|NWS|Red Cross|AHA|American Diabetes|ADA' },
            { name: 'Gives a number as a result', uses: '\\d' },
            { name: 'Makes no false claim', lacks: 'certified|licensed|treated|diagnosed|basically an athletic trainer', flags: 'i' },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Title line: "Game-Day Medical Binder, Lincoln Park Field — Fall 2026." Then bullets that begin with "Built," "Ran," "Fixed."',
            'Put a number in one bullet: five cards, a drill with three people, five gaps fixed, the route cut from 3:40 to 2:50.',
          ],
          solution: 'Game-Day Medical Binder, Lincoln Park Field — Fall 2026\n- Built an emergency action plan, map and 911 call script for a community sports field.\n- Wrote five condition cards (concussion, asthma, low blood sugar, skin infection, lightning), each checked against CDC, NATA and National Weather Service guidance.\n- Ran a timed walk-through and a tabletop drill with 3 people, and fixed 5 gaps.',
          review: 'Strong verbs, specific work, named sources, a number, and nothing claimed that is not true. No credential is implied.',
          after: 'Every word of that is true, and every word can be asked about. That is what you want.',
        },
      },
      {
        say: 'In an interview, tell it as a story: the situation, your task, what you did, and the result. Interviewers call it the STAR method.',
      },
      {
        lab: {
          title: 'The interview question',
          at: 0,
          intro: 'Come to the demonstration table. I will play an interviewer for a sports medicine aide job. Answer with your binder.',
          steps: [
            {
              do: 'Hear the question',
              see: 'I ask: "Tell me about a time you prepared for an emergency."',
            },
            {
              do: 'Choose your opening',
              ask: 'Which opening is strongest?',
              replies: [
                '"The field where I play had no written emergency plan, so I built one."',
                '"I know a lot about emergencies from my class."',
                '"I am basically a trainer already."',
              ],
              right: 0,
              why: 'It names a real situation and your task in one sentence. The second is vague, and the third claims a credential you do not have.',
            },
            {
              do: 'Tell what you did and the result',
              see: 'You say you mapped the route, wrote the script and cards from CDC and NATA sources, then timed the route and found the AED was 40 seconds too far, and fixed it.',
            },
            {
              do: 'Answer the follow-up',
              ask: 'I ask, "Would you treat an injured athlete with this?" What do you say?',
              replies: [
                '"Yes, the cards tell me what to do."',
                '"No. It is a plan and a study aid. I would call for trained help and follow the plan."',
              ],
              right: 1,
              why: 'Knowing your limits is the answer an employer in health care wants. A study binder does not make anyone a clinician.',
            },
          ],
          record: 'Write your own STAR answer in four lines: situation, task, action, result.',
          after: 'Clear, honest, specific, and you knew your limits. I would hire that student.',
        },
      },
      {
        say: 'And next? The first real step is a CPR, AED and first aid course with a certificate. The Red Cross and the AHA offer them for a modest fee.',
        board: {
          title: 'The road ahead (U.S.)',
          lines: [
            'Now: CPR, AED and first aid certification',
            'Shadow a certified athletic trainer, with permission',
            'Degree: a CAATE-accredited master’s program',
            'Pass the BOC exam; get your state license',
            'Keep learning: continuing education every 2 years',
          ],
        },
      },
      { say: 'To shadow, email a school’s or clinic’s athletic trainer, say who you are and what you hope to learn, and ask. Many say yes. Follow their rules.' },
      { say: 'While you shadow, you watch and help with what they ask, like stocking a kit. You do not treat athletes. Bring your binder; it starts good talks.' },
      {
        check: {
          ask: 'You want to become a certified athletic trainer in the U.S. Which path is right today?',
          replies: [
            'A weekend first aid course is enough',
            'A CAATE-accredited master’s program, then the BOC exam and a state license',
            'Work as a coach for five years, then apply',
          ],
          right: 1,
          why: 'Entry into the profession is now through an accredited master’s program. Graduates sit the Board of Certification exam, and most states also require a license.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did building this binder teach you that the first four lessons did not?',
          look: ['real', 'tested', 'source', 'gaps', 'plan'],
          model: 'The lessons taught the rules. Building the binder made me apply them to a real place, check every fact against a source, and test the plan, and the test found gaps I would never have seen on paper.',
        },
      },
      { pause: PAUSE },
      { say: 'You know the medicine, the record, the law and the plan. Keep the athlete first, stay calm, and never stop learning. Well done.' },
    ],
    recap: [
      'Assemble the binder with the emergency pages first, a version, a date and a review date. A plan is a living document.',
      'Offer the venue page to those who run the venue; never present it as official or as medical advice.',
      'Describe it honestly: strong verbs, named sources, a number, no false credentials. Tell it in an interview with STAR.',
      'Next steps in the U.S.: CPR and AED certification, shadowing, a CAATE master’s, the BOC exam and a state license.',
    ],
    words: [
      { term: 'version', means: 'a numbered, dated edition of a document, so changes can be tracked' },
      { term: 'STAR method', means: 'telling an example in four parts: situation, task, action, result' },
      { term: 'CAATE', means: 'the Commission on Accreditation of Athletic Training Education, which accredits AT programs' },
      { term: 'BOC', means: 'the Board of Certification, which runs the national athletic trainer certification exam' },
      { term: 'shadowing', means: 'watching a professional at work, with permission, to learn what the job is like' },
    ],
    homework: {
      deed: 'Finish your binder, write its résumé entry, and sign up or plan for CPR',
      how: '1. Assemble the binder in order, with a cover, a version number, today’s date and a review date.\n2. Write its résumé entry and a four-line STAR answer, and say the answer aloud once.\n3. Find a CPR, AED and first aid class near you from the Red Cross or the AHA, and write its date and cost, or sign up.\n4. Optional: offer a copy of the venue page to the venue’s manager or a coach, as a suggestion.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },

];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'A football player is hit, stands up slowly and walks to the sideline. He says he feels fine but is slow to answer and keeps repeating a question. What do you do?',
    replies: [
      'Remove him from play, check him, and do not let him return today',
      'Let him play through the half and recheck at halftime',
      'Wait to see whether he passes out before acting',
      'Let him return if he can name the day of the week',
    ],
    right: 0,
    why: 'Slow answers and repeating a question are signs of concussion. Suspected means out for the day. Loss of consciousness is not required.',
  },
  {
    ask: 'Which finding after a head injury is a red flag that calls for 911?',
    replies: [
      'A mild headache that fades after an hour',
      'Feeling tired after the game',
      'Repeated vomiting and a worsening headache',
      'A little light sensitivity that day',
    ],
    right: 2,
    why: 'Repeated vomiting with a worsening headache can mean bleeding or swelling in the head. Mild, fading symptoms are managed as a concussion.',
  },
  {
    ask: 'A student has had a concussion and is now symptom-free. What is the safest way back to sport?',
    replies: [
      'Full practice tomorrow to prove he is fine',
      'A stepwise return, at least 24 hours a step, with clearance before contact',
      'Two weeks of total darkness and no screens',
      'Return once the coach says he is ready',
    ],
    right: 1,
    why: 'The accepted plan is a graded return: each step takes at least a day, symptoms must not return, and a health care provider clears full contact.',
  },
  {
    ask: 'A wheezing athlete can speak only two words at a time and her lips look blue after her prescribed rescue inhaler. What is next?',
    replies: [
      'Let her rest on the bench for 15 minutes',
      'Give her the daily controller medicine',
      'Call 911 and continue following her action plan',
      'Have her walk slowly around the track',
    ],
    right: 2,
    why: 'Trouble speaking and blue lips mean the rescue medicine is not enough. It is an emergency, and you keep helping while you wait for EMS.',
  },
  {
    ask: 'A diabetic athlete is shaky and sweaty. His meter reads 62 mg/dL, and he can swallow. What do you do?',
    replies: [
      'Give 15 g of fast carbohydrate, then recheck in 15 minutes',
      'Give him insulin',
      'Have him finish the drill',
      'Give him a large meal and send him back to play',
    ],
    right: 0,
    why: 'Below 70 mg/dL is low. The rule of 15 gives 15 g of fast sugar, waits 15 minutes and rechecks, repeating if still low.',
  },
  {
    ask: 'A player has a runny nose and a mild sore throat, no fever and no body aches. What does the neck check suggest?',
    replies: [
      'He must rest for a week',
      'He may do a light workout and be watched for worsening',
      'He should skip practice and go to the hospital',
      'He plays at full intensity with no limits',
    ],
    right: 1,
    why: 'Symptoms only above the neck often allow light training. Fever, chest symptoms or body aches mean rest.',
  },
  {
    ask: 'Which belongs on the "Objective" line of a SOAP note?',
    replies: [
      'She says it hurt for two days',
      'Likely a mild sprain',
      'Plan: ice and recheck tomorrow',
      'Swelling over the outer ankle; she walked four steps with a limp',
    ],
    right: 3,
    why: 'Objective is what you observed or measured. What the athlete says is S, your impression is A, and the plan is P.',
  },
  {
    ask: 'During practice you count 20 seconds from a lightning flash to its thunder. What is the right call?',
    replies: [
      'Keep playing until the storm is closer',
      'Move everyone to a safe shelter and wait 30 minutes after the last thunder',
      'Move to shelter, then resume as soon as the thunder stops',
      'Send only the players who are afraid indoors',
    ],
    right: 1,
    why: 'Thunder within 30 seconds of the flash means shelter. Play waits until 30 minutes after the last thunder, and any new thunder restarts the count.',
  },
  {
    ask: 'What are the four parts a person must show to prove negligence?',
    replies: [
      'Duty, breach, causation and damages',
      'Anger, blame, loss and a lawyer',
      'Consent, scope, license and insurance',
      'Subjective, objective, assessment and plan',
    ],
    right: 0,
    why: 'Duty of care, a breach of the standard, a causal link, and actual harm. SOAP is the note format, and the others are not the legal test.',
  },
  {
    ask: 'The coach wants a player back in the game, but the athletic trainer and physician have not cleared him. Who makes the final return-to-play decision?',
    replies: [
      'The coach, who runs the team',
      'The athlete, who knows his body best',
      'The athletic director, to settle the dispute',
      'The medical staff, led by the team physician',
    ],
    right: 3,
    why: 'Return to play is a medical decision. The coach picks the lineup from athletes who have been cleared.',
  },
  {
    ask: 'On the SCAT6 symptom list an athlete rates five symptoms: 2, 3, 1, 4 and 2. All others are 0. What is her symptom severity score?',
    replies: [
      '12',
      '5',
      '22',
      '132',
    ],
    right: 0,
    why: 'Severity is the sum of every rating: 2 + 3 + 1 + 4 + 2 = 12. Five is the number of symptoms, and 132 is the highest possible severity.',
  },
  {
    ask: 'A parent says her son’s CT scan was normal, so he cannot have a concussion. He still has headaches. What is true?',
    replies: [
      'A normal CT rules out a concussion',
      'A CT looks for bleeding; a concussion rarely shows, and his symptoms keep him out',
      'He may play if the headache is mild',
      'He needs an MRI before anything else is decided',
    ],
    right: 1,
    why: 'A concussion changes how the brain works and usually leaves scans normal. Ongoing symptoms mean he has not started the return-to-sport steps.',
  },
  {
    ask: 'An athlete with type 1 diabetes reads 280 mg/dL before practice, and her ketone test is positive. What happens?',
    replies: [
      'She practices hard to burn off the sugar',
      'She practices, but only the warm-up',
      'No exercise today; follow her care plan and contact her parents and doctor',
      'She eats 15 grams of carbs and starts',
    ],
    right: 2,
    why: 'High sugar with ketones can get worse with exercise and lead to ketoacidosis. She sits out, and her own plan and doctor guide what comes next.',
  },
  {
    ask: 'A wrestler at weigh-in has a scaly red ring on his forearm. He has no signed skin form. What do you do?',
    replies: [
      'Cover it with tape and let him wrestle',
      'Let him wrestle if it does not itch',
      'Clean it with alcohol and let him compete',
      'Keep him off the mat until a physician treats it and signs the skin form',
    ],
    right: 3,
    why: 'A suspected skin infection keeps an athlete off the mat until a physician clears it in writing. Covering an active lesion does not make it safe.',
  },
  {
    ask: 'In an SBAR handoff to paramedics, what belongs in the R?',
    replies: [
      'The athlete’s season statistics',
      'The history of the injury',
      'What you need from them, such as "please take over care and transport him now"',
      'The time you arrived at the field',
    ],
    right: 2,
    why: 'R is the recommendation or request. Situation, background and assessment come first; then you say clearly what you need, and they repeat back the key points.',
  },
  {
    ask: 'With his mother’s permission, you email the school about a student’s concussion. What should the email contain?',
    replies: [
      'His full medical history and the game film',
      'That he has a concussion, his current symptoms, a few suggested adjustments, and when you will update them',
      'A request that he be excused from all classes for a month',
      'Nothing about symptoms, only that he is "out sick"',
    ],
    right: 1,
    why: 'The school team needs to know enough to help: the concussion, how he is, simple adjustments such as rest breaks and delayed tests, and a follow-up. No more.',
  },
  {
    ask: 'An athlete’s own diabetes care plan says to eat carbs if her sugar is below 100 before exercise. A general chart says 90. Which do you follow?',
    replies: [
      'The general chart',
      'The lower of the two numbers',
      'Whatever the coach prefers',
      'Her own plan, written by her doctor',
    ],
    right: 3,
    why: 'General ranges are a starting point. A plan written for her by her doctor reflects her insulin and her body, so it wins.',
  },
  {
    ask: 'Four of a team’s 32 wrestlers have skin sores this week. A parent asks which athletes are infected. What do you do?',
    replies: [
      'Decline to name anyone, and explain the daily checks and cleaning that protect her child',
      'Give the names so her son can avoid them',
      'Give hints without full names',
      'Refer her to the team’s group chat',
    ],
    right: 0,
    why: 'Health information is private, and even hints can identify an athlete. The checks, cleaning and physician clearance are what protect the team.',
  },
  {
    ask: 'Which belongs in an incident report?',
    replies: [
      '"The other player was dirty and the ref did nothing."',
      '"I think the coach should have subbed her out."',
      '"2:15 PM, Court 2: struck above the left eye by an elbow; pressure applied; mother notified at 2:25."',
      '"Probably her own fault for not watching."',
    ],
    right: 2,
    why: 'An incident report records facts a camera could confirm: time, place, what happened, care given and who was told. Blame and opinion do not belong.',
  },
  {
    ask: 'During a tabletop drill of your venue plan, your round trip to the AED takes 3 minutes 40 seconds against a 3-minute target. What is the best response?',
    replies: [
      'Change the target to 4 minutes',
      'Ignore it, since a real runner would be faster',
      'Remove the AED line from the plan',
      'Add it to the fix list and find a fix, such as sending a runner at once or a nearer AED',
    ],
    right: 3,
    why: 'Testing a plan exists to find gaps like this. A fix list turns each finding into a change, and the next version of the plan is better for it.',
  },
];
