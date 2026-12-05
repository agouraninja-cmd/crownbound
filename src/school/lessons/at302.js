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
];
