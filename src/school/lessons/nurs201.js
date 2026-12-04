// NURS 201 — Fundamentals of Nursing. Professor Meera Tiwari, the Nursing Ward
// (the Teaching Infirmary at Heartsease). Vital signs and hand hygiene; moving,
// positioning and mobility; hygiene, wounds and skin care; documentation and the
// nursing process — the first bedside skills, as nurses use them in the U.S.
// today. Its stations: 0 the demonstration table (the glow-germ lamp, the body
// mechanics box, the dressings), 1 the patient bed (Mr. Alder, the mannequin),
// 2 the medication cart (Caleb, the student nurse). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs201-1',
    title: 'Vital signs and hand hygiene',
    minutes: 14,
    goals: [
      'Take and chart a pulse, breathing rate and blood pressure',
      'Say what a reading means by comparing it with normal and with the last one',
      'Clean your hands the right way, at the right moments',
    ],
    steps: [
      {
        say: "Welcome to the Nursing Ward. I'm Professor Tiwari. Twenty-two years on a hospital floor, and this lesson is what I did every hour of every shift.",
        board: {
          title: 'NURS 201 · Lesson 1: Vital signs and clean hands',
          lines: [
            'Vital signs: the quickest look inside a patient',
            'How to take a pulse, a breathing rate, a blood pressure',
            'What the numbers mean, and what to do about them',
            'Hand hygiene: the cheapest lifesaver in the hospital',
          ],
        },
      },
      { say: 'Vital signs are a few numbers taken in a minute or two. They often change before the patient looks any different. That is why we take them.' },
      {
        say: 'Here are the five. Memorize the typical resting ranges for a healthy adult. Pain is called the fifth vital sign in many hospitals.',
        board: {
          title: 'Adult vital signs: typical resting ranges',
          lines: [
            'Temperature: about 36.1–37.2 °C (97–99 °F) by mouth',
            'Pulse: 60–100 beats per minute',
            'Respirations: 12–20 breaths per minute',
            'Blood pressure: under 120/80 mmHg',
            'SpO₂ (oxygen saturation): 95–100%',
          ],
        },
      },
      { say: 'These are ranges, not rules. A trained runner may rest at 50 beats a minute and be perfectly well. A nurse learns what is normal for this patient.' },
      { say: 'Always compare a set with the last set. A pulse that climbs from 72 to 104 over six hours matters more than either number by itself.' },
      {
        check: {
          ask: 'Mr. Lee had a pulse of 70 at 8 AM. At noon it is 112. He says he feels fine. What is the best next step?',
          replies: [
            'Chart it. He says he feels fine',
            'Wait for the next scheduled set at 4 PM',
            'Recheck it, look at him and his other vitals, and report the change',
          ],
          right: 2,
          why: 'A jump from 70 to 112 is a change worth acting on, whatever he says. Recheck, look for a cause such as pain, fever or bleeding, and tell the provider.',
        },
      },
      {
        say: 'Pulse first. Use the two or three fingertips of one hand on the thumb side of the wrist. Your own thumb has a pulse, and you could count yourself.',
        board: {
          title: 'Pulse and breathing',
          lines: [
            'Radial pulse: two or three fingertips, never your thumb',
            'Regular rhythm: count 30 seconds, multiply by 2',
            'Irregular rhythm: count a full 60 seconds',
            'Count breaths right after, fingers still on the wrist',
            'Why: people breathe differently when they know',
          ],
        },
      },
      { say: 'Note three things about a pulse: the rate, the rhythm (regular or not) and the strength (weak, normal or bounding).' },
      {
        say: 'Blood pressure next. The top number, systolic, is the pressure as the heart squeezes. The bottom, diastolic, is the pressure as it rests.',
        board: {
          title: 'Blood pressure by cuff',
          lines: [
            'Cuff bladder should wrap about 80% of the arm',
            'Bare upper arm, arm at heart level, feet flat, back supported',
            'Rest 5 minutes first. No talking, legs uncrossed',
            'First sound = systolic · last sound = diastolic',
            'High: 130–139 or 80–89 (stage 1) · 140/90 or more (stage 2)',
          ],
        },
      },
      { say: 'Cuff size matters more than beginners expect. A cuff that is too small reads falsely high. A cuff that is too big reads a little low.' },
      {
        check: {
          ask: 'A patient with a very large arm is measured with a standard adult cuff. It reads 152/94. What is the best response?',
          replies: [
            'The cuff may be too small, so the number is falsely high. Get a larger cuff and repeat',
            'Chart 152/94 as his pressure',
            'Cuffs cannot be wrong, so he has hypertension',
          ],
          right: 0,
          why: 'An undersized cuff reads high. Fix the equipment first, then judge the number. One reading, from the wrong cuff, tells you very little.',
        },
      },
      { say: 'Now the thing that prevents more harm than any drug: clean hands. Germs travel from patient to patient on hands, and you touch many patients a day.' },
      {
        say: 'Two ways. Alcohol rub is quick and gentle on skin. Soap and water is needed when hands look dirty, and after caring for a patient with C. diff.',
        board: {
          title: 'Hand hygiene',
          lines: [
            'Alcohol rub (60%+ alcohol): rub about 20 seconds, until dry',
            'Soap and water: scrub at least 20 seconds, rinse, dry',
            'Use soap and water for visible dirt and for C. diff',
            'Before and after touching any patient',
            'Before a clean task · after body fluids · after gloves',
          ],
        },
      },
      {
        lab: {
          title: 'Where the germs hide',
          at: 0,
          intro: 'Come to the demonstration table. The glow lotion under this lamp stands in for germs. Let us see how well people really wash.',
          steps: [
            { do: 'Rub in the glow lotion', see: 'You coat both hands. In the room light the lotion is invisible, just like germs.' },
            { do: 'Wash for five seconds', see: 'A quick scrub and rinse, the way many people wash in a rush. You dry your hands on a paper towel.' },
            {
              do: 'Look under the lamp',
              ask: 'Where does the glow still show?',
              replies: [
                'Only on the palms',
                'Thumbs, fingertips, between the fingers and the backs of the hands',
                'Nowhere. Five seconds is enough',
              ],
              right: 1,
              why: 'Palms get washed because they meet the water. Thumbs, fingertips, between the fingers and the backs of the hands are missed most.',
            },
            { do: 'Wash again for a full 20 seconds', see: 'Soap on palms, backs, between fingers, thumbs, fingertips and wrists, then rinse. Under the lamp almost all of the glow is gone.' },
          ],
          record: 'In your own words: which part of your own hands do you tend to miss?',
          after: 'Twenty seconds feels long until you count it. Humming Happy Birthday twice is a fair timer.',
        },
      },
      {
        lab: {
          title: 'A full set of vital signs',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is today’s patient. Clean your hands, introduce yourself, and check his wristband first.',
          steps: [
            {
              do: 'Clean your hands and check his wristband',
              see: 'You use the rub, give your name and role, and check two identifiers: his full name and date of birth. A room number is not an identifier.',
            },
            {
              do: 'Count his radial pulse for 30 seconds',
              ask: 'The rhythm is regular. You count 37 beats in 30 seconds. What rate do you chart?',
              replies: ['37 beats per minute', '74 beats per minute', '111 beats per minute'],
              right: 1,
              why: 'A regular rhythm counted for 30 seconds is doubled: 37 × 2 = 74. The 37 is only the half-minute count.',
            },
            {
              do: 'Count his breathing for 30 seconds',
              ask: 'You count 8 breaths in 30 seconds. What is his respiratory rate?',
              replies: ['16 breaths per minute', '8 breaths per minute', '4 breaths per minute'],
              right: 0,
              why: '8 × 2 = 16 breaths per minute, inside the normal adult range of 12–20.',
            },
            {
              do: 'Inflate the cuff and listen',
              ask: 'With the right cuff and after rest, the first sound is at 146 and the last at 92. Best action?',
              replies: [
                'Chart 92/146',
                'Chart 146/92 only. Pressure needs no follow-up',
                'Chart 146/92, recheck in a few minutes, and report it if it stays high',
              ],
              right: 2,
              why: 'Systolic goes first. A reading in the stage 2 range gets a recheck, and if it stays high the provider needs to know.',
            },
            { do: 'Check his temperature and SpO₂', see: 'The oral thermometer reads 37.0 °C (98.6 °F). The pulse oximeter clipped to his finger reads 97%. Both are in the normal range.' },
          ],
          record: 'Write Mr. Alder’s full set the way you would chart it, with the time.',
          after: 'That is a full set. Anyone can learn to take them. A good nurse learns what they mean.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you compare a vital sign with the patient’s last one, and not only with the normal range?',
          look: ['change', 'trend', 'normal', 'baseline'],
          model: 'A normal range fits most people, but not everyone. A patient’s own earlier numbers show what is normal for them, and a change over time can warn of trouble before any single number looks out of range.',
        },
      },
      { pause: PAUSE },
      { say: 'Count carefully, size the cuff, clean your hands, and compare with the last set. Those four habits are most of this lesson.' },
    ],
    recap: [
      'The five vitals: temperature, pulse, respirations, blood pressure and SpO₂. Pain is often added as the fifth.',
      'Count a regular pulse or breathing for 30 seconds and double it. Count a full minute if the rhythm is irregular.',
      'Use the right cuff size, rest the patient first, and recheck a high or odd reading.',
      'Clean hands before and after every patient: 20 seconds of soap and water, or alcohol rub until dry.',
    ],
    words: [
      { term: 'vital signs', means: 'measurements of the body’s basic functions: temperature, pulse, breathing, blood pressure, SpO₂' },
      { term: 'systolic', means: 'the top blood pressure number: pressure as the heart squeezes' },
      { term: 'diastolic', means: 'the bottom blood pressure number: pressure as the heart rests' },
      { term: 'SpO₂', means: 'the percent of hemoglobin carrying oxygen, read by a pulse oximeter' },
      { term: 'radial pulse', means: 'the pulse felt on the thumb side of the wrist' },
      { term: 'hand hygiene', means: 'cleaning hands with soap and water or an alcohol-based rub' },
      { term: 'identifier', means: 'something used to confirm who a patient is, such as full name and date of birth' },
    ],
    homework: {
      deed: 'Take a full set of vitals on a family member',
      how: 'With their permission and a clock with a second hand, count a radial pulse for 30 seconds and double it, then count breaths for 30 seconds and double that. If you have a home cuff, take a pressure seated after 5 minutes of rest. Write it as a chart entry with the time. Then wash your hands for a full 20 seconds, timed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs201-2',
    title: 'Moving, positioning and mobility',
    minutes: 14,
    goals: [
      'Use body mechanics that protect your back and the patient',
      'Position a patient in common positions and turn them on a schedule',
      'Move a patient from bed to chair with a gait belt',
    ],
    steps: [
      {
        say: 'Lesson two is about your body and theirs. Nurses have some of the highest rates of back injury of any job. Safe moving protects both of you.',
        board: {
          title: 'NURS 201 · Lesson 2: Moving and mobility',
          lines: [
            'Why a bed-bound patient needs to move',
            'Body mechanics: how to protect your back',
            'Positions and the two-hour turn',
            'Bed to chair with a gait belt',
          ],
        },
      },
      { say: 'Why move patients at all? Because lying still does harm. Bed rest is not harmless, and nurses are the people who prevent its damage.' },
      {
        say: 'Look at what immobility can do, system by system. Almost every item here is prevented by moving, a little and often.',
        board: {
          title: 'What lying still does',
          lines: [
            'Skin: pressure injuries over bony parts',
            'Muscles and joints: weakness, stiffness, contractures',
            'Lungs: mucus pools, so pneumonia and collapse',
            'Veins: blood pools, so clots (DVT) can form',
            'Also: constipation, low mood, confusion',
          ],
        },
      },
      { say: 'So the goal is not rest. It is the most movement a patient can safely do, as soon as it is safe, within the provider’s orders and their limits.' },
      {
        say: 'Now your own body. Before you move anyone, set yourself up. This is body mechanics, and it is a habit, not a trick.',
        board: {
          title: 'Body mechanics',
          lines: [
            'Wide base: feet shoulder-width, one foot a little forward',
            'Bend at the knees and hips. Keep your back straight',
            'Keep the load close to your body',
            'Slide, roll or pivot. Do not lift or twist',
            'Bed at hip height, brakes on, help or a lift for heavy work',
          ],
        },
      },
      { say: 'NIOSH research suggests about 35 pounds as the most a person should lift by hand in patient handling. A patient is far over that, so use equipment.' },
      {
        lab: {
          title: 'Feel the difference body mechanics makes',
          at: 0,
          intro: 'Come to the demonstration table. We have a weighted 20-pound box. Let us feel what posture does to the same weight.',
          steps: [
            { do: 'Lift it with a bent back and arms out', see: 'Straight legs, bent waist, box at arm’s length. You feel a pull low in your back almost at once.' },
            { do: 'Lift it with a wide stance, knees bent, box close', see: 'One foot a little forward, back straight, box against your body. Your legs do the work and the same box feels much lighter.' },
            {
              do: 'Turn around while carrying it',
              ask: 'You must turn with a load. What do you do?',
              replies: [
                'Keep your feet planted and twist at the waist',
                'Pivot on your feet so hips and shoulders turn together',
                'Turn your head and let your body follow',
              ],
              right: 1,
              why: 'Twisting with a load is a classic way to hurt the spine. Move your feet so the whole body turns as one piece.',
            },
            {
              do: 'Slide the box instead of lifting it',
              ask: 'Which puts the least strain on your back when you move a heavy thing across a surface?',
              replies: [
                'Lift it high, then set it down',
                'Slide or roll it, keeping your back straight',
                'Lean over and drag it by one corner',
              ],
              right: 1,
              why: 'Sliding or rolling uses less force than lifting. That is why we use slide sheets, rollers and lifts with patients.',
            },
          ],
          record: 'In your own words: what changed between the first lift and the second?',
          after: 'Your back has to last decades of shifts. The habits you build now are the ones you will still have at fifty.',
        },
      },
      {
        check: {
          ask: 'You must move a heavy patient up in bed. Which is the safest approach?',
          replies: [
            'Stand at the foot and pull by the ankles',
            'Raise the bed to hip height, and use a slide sheet and a second person',
            'Lift under the arms by yourself, bending at the waist',
          ],
          right: 1,
          why: 'Hip-height bed, a slide sheet and a helper keep forces low and the patient’s skin from dragging. Pulling by the ankles and lifting alone both risk injury.',
        },
      },
      {
        say: 'Positions have names, and each has a use. Some are for comfort and breathing, some for skin, some for a procedure.',
        board: {
          title: 'Common positions',
          lines: [
            'Supine: flat on the back',
            'Lateral: on the side, tilted about 30°, pillow behind the back',
            'Prone: on the stomach',
            'Semi-Fowler’s: head up 30–45° · high Fowler’s: 60–90°',
            'Sit up to eat; sit high if short of breath',
          ],
        },
      },
      { say: 'Turn and reposition a patient who cannot move on their own at least every two hours, or as their care plan says. Check the skin each time.' },
      { say: 'Look first at the heels, the base of the spine called the sacrum, the hips, the elbows and the back of the head. Bone sits right under the skin there.' },
      { say: 'Before a patient stands, sit them on the edge of the bed for a minute. Standing too fast can drop blood pressure and make a person faint.' },
      {
        say: 'A gait belt gives you a safe handle on a patient who is standing or walking. Here is the bed-to-chair transfer, step by step.',
        board: {
          title: 'Bed to chair with a gait belt',
          lines: [
            '1. Clean hands, explain, chair brakes locked',
            '2. Bed low, brakes on. Sit at the edge a minute',
            '3. Non-slip footwear. Belt snug over clothes at the waist',
            '4. Block their knees; grip the belt from underneath',
            '5. Count 1-2-3, stand, pivot, lower. Chair on the strong side',
          ],
        },
      },
      {
        lab: {
          title: 'Bed to chair with Mr. Alder',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is going to the chair. Take it one step at a time.',
          steps: [
            {
              do: 'Prepare the room and the patient',
              ask: 'What do you do before he moves?',
              replies: [
                'Raise the bed and unlock the wheels to save time',
                'Skip the checks. It is only two feet',
                'Lock bed and chair brakes, lower the bed, put on non-slip shoes',
              ],
              right: 2,
              why: 'Brakes and non-slip footwear prevent the slide and the fall. Most falls happen in exactly this kind of short, rushed move.',
            },
            { do: 'Sit him at the edge of the bed', see: 'You raise the head of the bed, help him swing his legs over, and let him sit a minute. You check his color and ask if he is dizzy. He says no.' },
            {
              do: 'Apply the gait belt',
              ask: 'Where does the gait belt go?',
              replies: ['Snug over clothes at the waist', 'Loose across the chest', 'Under the arms'],
              right: 0,
              why: 'At the waist, over clothing, snug enough that your hand grips it firmly. Across the chest or under the arms can injure and gives a poor grip.',
            },
            { do: 'Stand and pivot him to the chair', see: 'You block his knees with yours, grip the belt from underneath, count three and stand together. You pivot toward the chair, bend your knees and lower him.' },
            { do: 'Settle him', see: 'You check he is back in the chair, put the call light in reach and show him how to use it. Then you clean your hands. A move ends with the call light and clean hands.' },
          ],
          record: 'Write the steps of the transfer in your own words, so you can do them in order.',
          after: 'That is the move you will do many times a week. Go slowly now and it will be smooth later.',
        },
      },
      {
        check: {
          ask: 'A patient turns gray and says he is dizzy after standing up from the bed. What do you do first?',
          replies: [
            'Help him sit back down or lower him safely, then check his vitals',
            'Tell him to walk it off',
            'Finish the transfer quickly so he can sit in the chair',
          ],
          right: 0,
          why: 'Dizziness on standing can be low blood pressure. Get him down safely, then check vitals. Never push on through a faint.',
        },
      },
      {
        note: {
          prompt: 'Write the checks you make before you move any patient, in the order you would do them.',
          example: 'Clean hands, explain what I will do, brakes locked, bed low, footwear on, belt on, helper if needed, call light after.',
        },
      },
      { pause: PAUSE },
      { say: 'Protect your back, protect their skin, and keep them moving. Those three ideas are the whole lesson.' },
    ],
    recap: [
      'Lying still harms skin, muscles, lungs and veins. The goal is safe movement, as early as it is allowed.',
      'Good body mechanics: wide base, bent knees, load close, no twisting. Slide or roll instead of lifting.',
      'Reposition a patient who cannot move at least every two hours, checking the bony areas each time.',
      'For a transfer: brakes on, sit at the bed edge, gait belt at the waist, pivot toward the strong side.',
    ],
    words: [
      { term: 'body mechanics', means: 'using your body in ways that protect your back and joints while you work' },
      { term: 'gait belt', means: 'a belt worn at the patient’s waist to give the nurse a safe handle' },
      { term: 'supine', means: 'lying flat on the back' },
      { term: 'Fowler’s position', means: 'the head of the bed raised, from semi- (30–45°) to high (60–90°)' },
      { term: 'contracture', means: 'a shortened, stiff muscle or joint that cannot straighten' },
      { term: 'DVT', means: 'deep vein thrombosis: a blood clot in a deep vein, often in the leg' },
    ],
    homework: {
      deed: 'Practice safe lifting and a 30-degree side-lying position',
      how: 'Lift a 15–20 pound bag of rice or a similar box ten times using a wide stance, bent knees, the load close, and no twisting. Then, with a willing friend lying on a bed, practice turning them to a side-lying position tilted about 30°, with a pillow behind the back and one between the knees. Ask how it felt.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs201-3',
    title: 'Hygiene, wounds and skin care',
    minutes: 14,
    goals: [
      'Give a bath that cleans, protects privacy and checks the skin',
      'Name the stages of a pressure injury and score risk on the Braden scale',
      'Describe wound drainage and the signs of infection',
    ],
    steps: [
      {
        say: 'Lesson three is about skin. It is the largest organ and the first defense. A nurse who really looks at the skin finds problems days earlier.',
        board: {
          title: 'NURS 201 · Lesson 3: Hygiene, wounds, skin',
          lines: [
            'A bath is care and an assessment',
            'Pressure injuries: stages and the Braden score',
            'Wounds: drainage and signs of infection',
            'Changing a dressing cleanly',
          ],
        },
      },
      { say: 'A bath is more than getting clean. While you wash, you look at every inch of skin, move every joint and ask how the patient feels.' },
      {
        say: 'Principles for a bed bath. They protect dignity and prevent infection at the same time.',
        board: {
          title: 'Bathing principles',
          lines: [
            'Privacy first: door closed, uncover one part at a time',
            'Test the water on your wrist, then ask the patient',
            'Wash clean to dirty: face first, perineum last',
            'Eyes: inner corner to outer corner, a clean part of cloth each',
            'Perineal care: front to back; dry skin folds well',
          ],
        },
      },
      { say: 'Let patients do what they can for themselves. A person washing their own face keeps their strength and their independence.' },
      { say: 'Mouth care counts too. Brushing keeps germs from being breathed into the lungs, which matters most for patients who cannot swallow well.' },
      { say: 'Now the big danger in skin care: pressure injury. Pressure squeezes skin against bone, blood cannot reach it, and tissue can die within hours.' },
      {
        say: 'Stages describe how deep it goes. Stage 1 is the one to catch. On darker skin, redness is hard to see, so look for a darker patch and feel for warmth.',
        board: {
          title: 'Pressure injury stages',
          lines: [
            'Stage 1: intact skin, red or darker area that does not blanch',
            'Stage 2: shallow open area, partial skin loss',
            'Stage 3: full-thickness loss, fat may show',
            'Stage 4: muscle, tendon or bone may show',
            'Unstageable: base hidden by dead tissue',
          ],
        },
      },
      {
        check: {
          ask: 'A red area over a patient’s heel turns white when you press it, then turns red again right away. What does that tell you?',
          replies: [
            'It blanches, so it is not stage 1. Relieve the pressure and watch it',
            'It is a stage 3 pressure injury',
            'It is a stage 1 injury because it is red',
          ],
          right: 0,
          why: 'Skin that blanches is reacting normally to pressure. A stage 1 injury is red skin that stays red when you press. Press every red area to find out which you have.',
        },
      },
      {
        say: 'To find patients at risk before the skin breaks, we score them. The Braden scale has six parts. Lower scores mean more danger.',
        board: {
          title: 'The Braden scale',
          lines: [
            'Sensory, moisture, activity, mobility, nutrition: each 1–4',
            'Friction and shear: 1–3. Add all six: total 6 to 23',
            'Lower is worse. 19–23: not at risk · 15–18: mild',
            '13–14: moderate · 10–12: high · 9 or less: very high',
          ],
        },
      },
      {
        solve: {
          title: 'Scoring Mrs. Cole on the Braden scale',
          prompt: 'Mrs. Cole scores: sensory perception 3, moisture 2, activity 2, mobility 2, nutrition 3, friction and shear 2. What is her total Braden score?',
          answer: 14,
          unit: 'points',
          hints: [
            'There are six numbers to add. Write them in a column.',
            '3 + 2 + 2 + 2 + 3 + 2: add the first four, then the last two.',
          ],
          solution: '3 + 2 + 2 + 2 + 3 + 2 = 14. On the usual bands, 13–14 is moderate risk: a turning schedule, a pressure-relieving surface, moisture care and nutrition help.',
          after: 'A score of 14 is not a sentence. It is a list of jobs for you.',
        },
      },
      { say: 'Wounds heal best when they are clean, kept moist and protected from germs. Your job: assess, clean, cover and watch for trouble.' },
      {
        say: 'You describe what comes out of a wound. The color and thickness of the drainage are clues, and the chart should name them.',
        board: {
          title: 'Wound drainage',
          lines: [
            'Serous: clear, thin, watery',
            'Sanguineous: bright red, blood',
            'Serosanguineous: pale pink, thin',
            'Purulent: thick; yellow, green or tan; often a smell',
            'Chart the color, the amount and the odor',
          ],
        },
      },
      { say: 'Signs of infection: spreading redness, more warmth, swelling, new or worse pain, pus, a bad smell and fever. Even one sign deserves a closer look.' },
      {
        check: {
          ask: 'Day 3 after surgery, an incision has spreading redness, thick yellow drainage and a temperature of 38.4 °C. What is the best action?',
          replies: [
            'Cover it and mention it at the end of the shift',
            'Report these signs to the provider now and document them',
            'Take out a stitch to let it drain',
          ],
          right: 1,
          why: 'Spreading redness, purulent drainage and fever together suggest infection. Report now, and chart exactly what you saw. Never remove stitches yourself.',
        },
      },
      {
        lab: {
          title: 'Read the dressings, then change one',
          at: 0,
          intro: 'Come to the demonstration table. Three used dressings are laid out. Read each one, then we will change a dressing the clean way.',
          steps: [
            {
              do: 'Look at dressing A',
              ask: 'It has a thin, clear yellow stain with no smell. What drainage is this?',
              replies: ['Purulent', 'Serous', 'Sanguineous'],
              right: 1,
              why: 'Clear, thin and watery is serous. It is common early in healing and not worrying by itself.',
            },
            {
              do: 'Look at dressing B',
              ask: 'It is stiff with thick yellow-green drainage and smells bad. What drainage is this?',
              replies: ['Purulent, and it should be reported', 'Serosanguineous', 'Serous, which is normal'],
              right: 0,
              why: 'Thick, colored and foul-smelling is purulent. It points to infection, so you report it and chart it.',
            },
            { do: 'Look at dressing C', see: 'A thin pale-pink stain. That is serosanguineous: a mix of clear fluid and a little blood, common in the first days.' },
            {
              do: 'Change a dressing',
              see: 'You clean your hands, put on gloves, loosen the old dressing, look at the wound, and clean from the incision outward with fresh gauze. Then you cover it and write the date and time on it.',
            },
          ],
          record: 'In your own words: why do you clean a wound from the center outward, with fresh gauze each time?',
          after: 'Clean toward dirty, never back. That one rule runs through all of wound care.',
        },
      },
      {
        note: {
          prompt: 'List what you would check on a patient’s skin at every bath, and which areas you would press on.',
          example: 'Heels, sacrum, hips, elbows, back of the head, behind the ears: color, warmth, moisture, breaks, and whether red areas blanch.',
        },
      },
      { pause: PAUSE },
      { say: 'A bath, a turn, a look at the skin. Quiet work, and some of the most important you will do.' },
    ],
    recap: [
      'A bath is also an assessment: wash clean to dirty, protect privacy, and look at all of the skin.',
      'Pressure injuries run from stage 1 (red that does not blanch) to stage 4. Catch them at stage 1.',
      'The Braden scale adds six scores. Under 19 means at risk, and the lower the score, the more action.',
      'Serous, sanguineous, serosanguineous and purulent describe drainage. Spreading redness, pus, a smell and fever signal infection.',
    ],
    words: [
      { term: 'pressure injury', means: 'damage to skin and the tissue under it, caused by pressure over bone' },
      { term: 'blanch', means: 'turn white when pressed, then regain color; normal skin does this' },
      { term: 'Braden scale', means: 'a six-part score that predicts the risk of a pressure injury' },
      { term: 'serous', means: 'drainage that is clear, thin and watery' },
      { term: 'purulent', means: 'drainage that is thick, colored and often foul-smelling: pus' },
      { term: 'incision', means: 'a cut made on purpose, as in surgery' },
      { term: 'perineal care', means: 'washing of the genital and anal area, done front to back' },
    ],
    homework: {
      deed: 'Learn the stages and the Braden scale, then quiz yourself',
      how: 'Search for the National Pressure Injury Advisory Panel’s free staging pictures and look at each stage. Then write the six Braden parts and their score ranges from memory. Check yourself against your notes, redo what you missed, and score a made-up patient out loud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs201-4',
    title: 'Documentation and the nursing process',
    minutes: 14,
    goals: [
      'Chart care that is accurate, objective and timely',
      'Use the 24-hour clock and total a simple intake and output',
      'Walk through the five steps of the nursing process on a case',
    ],
    steps: [
      {
        say: 'Last lesson. There is an old saying: if it was not written down, it did not happen. The chart is how care is shared, checked and defended.',
        board: {
          title: 'NURS 201 · Lesson 4: Charting and the nursing process',
          lines: [
            'Good charting: accurate, objective, timely',
            'The 24-hour clock and intake and output',
            'The nursing process: ADPIE',
            'Charting a medication pass',
          ],
        },
      },
      { say: 'A chart is a legal record and a conversation. The next nurse reads it before meeting the patient. A clear note keeps people safe.' },
      {
        say: 'Four rules cover most charting. Keep them in your head and your notes will be good.',
        board: {
          title: 'Good charting',
          lines: [
            'Accurate: what you saw, measured, said and did',
            'Objective: facts, not opinions or labels',
            'Timely: soon after, never before you do it',
            'Include the patient’s response to what you did',
            'Never alter an old entry silently: add a labeled correction',
          ],
        },
      },
      { say: 'Subjective is what the patient tells you: my stomach hurts. Objective is what you observe or measure: belly firm, pulse 112. Chart both, labeled.' },
      {
        check: {
          ask: 'Which of these is an objective entry?',
          replies: [
            'Patient is anxious and difficult',
            'Patient says pain is 7 out of 10',
            'Patient grimacing, pulse 112, holding the right side of the abdomen',
          ],
          right: 2,
          why: 'Objective means you can see or measure it. A pain rating is subjective, because only the patient knows it. Labels like difficult are opinions.',
        },
      },
      {
        say: 'Hospitals chart on the 24-hour clock so that 3:00 can never be mistaken for the afternoon. After noon, add 12.',
        board: {
          title: 'The 24-hour clock',
          lines: [
            'Morning stays the same: 9:15 AM is 0915',
            '12:00 noon is 1200 · 1:00 PM is 1300 (add 12)',
            '2:35 PM is 1435 · 11:50 PM is 2350',
            'Midnight is 0000 · 12:30 AM is 0030',
          ],
        },
      },
      {
        solve: {
          title: 'Chart the time',
          prompt: 'A dose is given at 4:10 PM. Write the time the way it is charted on the 24-hour clock, four digits.',
          answer: '1610',
          accept: ['16:10'],
          hints: ['After noon, add 12 to the hour.', '4 + 12 = 16, then the minutes: 10.'],
          solution: '4 PM is 16:00 (4 + 12). With 10 minutes: 1610.',
        },
      },
      {
        say: 'Now the nursing process. It is five steps that organize all of nursing. You will use it with every patient for your whole career.',
        board: {
          title: 'The nursing process: ADPIE',
          lines: [
            'Assess: collect data, subjective and objective',
            'Diagnose: name a problem the nurse can treat',
            'Plan: set goals and choose actions',
            'Implement: carry out the plan',
            'Evaluate: did it work? If not, revise',
          ],
        },
      },
      { say: 'A nursing diagnosis is not a medical diagnosis. The provider diagnoses pneumonia. The nurse may diagnose ineffective airway clearance and treat that.' },
      {
        say: 'A case. After surgery, Mr. Park rates his pain 7 of 10, grimaces and will not cough. That is assessment. Diagnosis: acute pain from the incision.',
      },
      {
        say: 'A plan needs a goal you can check. Vague goals cannot be evaluated, and that is how care drifts.',
        board: {
          title: 'A good goal is SMART',
          lines: [
            'Specific · Measurable · Achievable · Relevant · Time-bound',
            'Weak: Patient will have less pain',
            'Strong: Pain 3 or less on 0–10 within 1 hour of the dose',
            'Then evaluate at that time: met, partly met or not met',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best goal for a patient with pain?',
          replies: [
            'Pain 3 or less out of 10 within one hour of the medication',
            'The patient will be more comfortable',
            'The nurse will give pain medication',
          ],
          right: 0,
          why: 'It has a measure (3 or less) and a time (one hour). The second cannot be checked. The third is a nurse’s action, not a result for the patient.',
        },
      },
      { say: 'Most charting errors are hurry, not ignorance. Chart right after you act, and look at the clock before you write a time.' },
      { say: 'Evaluation closes the loop. If his pain is still 7 an hour later, the plan did not work. Reassess, tell the provider, and change the plan.' },
      {
        lab: {
          title: 'Charting a medication pass',
          at: 2,
          intro: 'Come to the medication cart. Caleb is mid-pass. Let us give one dose and chart it the way it is really done.',
          steps: [
            { do: 'Read the order and the allergy band', see: 'The order: acetaminophen 650 mg by mouth every 6 hours as needed for pain. Mr. Alder’s band and chart both list a penicillin allergy. Acetaminophen is not a penicillin.' },
            {
              do: 'Confirm the patient',
              ask: 'How do you confirm you have the right patient?',
              replies: [
                'Check the room number on the door',
                'Ask are you Mr. Alder? and accept a nod',
                'Use two identifiers: full name and date of birth, against the order',
              ],
              right: 2,
              why: 'Room numbers change and people nod when they are confused. Two identifiers, checked against the record, is the standard.',
            },
            {
              do: 'Check the label against the order',
              ask: 'The order is 650 mg. The tablets are 325 mg each. How many do you give?',
              replies: ['One tablet', 'Two tablets', 'Half a tablet'],
              right: 1,
              why: '650 ÷ 325 = 2 tablets. Check the drug, the dose, the route and the time too, each against the order.',
            },
            { do: 'Give it and watch him swallow', see: 'You explain what it is for, give water and watch him swallow both tablets. A pill left in the cup or the bedside drawer is not a pill given.' },
            {
              do: 'Chart it right away',
              ask: 'What belongs in the record?',
              replies: [
                'Medication given',
                'Drug, dose, route, time on the 24-hour clock, and your signature',
                'Nothing until the end of the shift',
              ],
              right: 1,
              why: 'The record must be complete enough for someone else to know exactly what was given and when. Chart right away so no one gives it twice.',
            },
            { do: 'Return in an hour', see: 'His pain was 6 before the dose and is 3 now. You chart the response: that is the evaluation step of the nursing process, written down.' },
          ],
          record: 'In your own words: which check on the medication pass would you be most tempted to skip, and why must you not?',
          after: 'Slow on purpose. A medication error is among the easiest ones to prevent and among the hardest to take back.',
        },
      },
      {
        solve: {
          title: 'Intake and output',
          prompt: 'A patient drinks 6 oz of juice and 240 mL of water. His urine output is 450 mL. Use 1 oz ≈ 30 mL. What is his balance (intake minus output) in mL?',
          answer: -30,
          unit: 'mL',
          hints: ['Change ounces to milliliters first: 6 oz × 30 mL.', 'Intake is 180 + 240 = 420 mL. Now subtract the 450 mL of output.'],
          solution: '6 oz × 30 = 180 mL. Intake 180 + 240 = 420 mL. Balance 420 − 450 = −30 mL: slightly more out than in.',
          after: 'Nurses keep these tallies all shift. Small daily balances add up fast.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name the five steps of the nursing process and say why the last one is not really the last.',
          look: ['assess', 'diagnose', 'plan', 'implement', 'evaluate'],
          model: 'Assess, diagnose, plan, implement and evaluate. Evaluation checks whether the goal was met. If it was not, you go back and reassess and revise the plan, so the process is a loop.',
        },
      },
      { pause: PAUSE },
      { say: 'That is NURS 201: look, measure, move, protect, write it down. Do those well and the rest of nursing has a foundation.' },
    ],
    recap: [
      'Chart what you saw and did, objectively and soon after, and include the patient’s response.',
      'Use the 24-hour clock: after noon, add 12. 4:10 PM is 1610.',
      'ADPIE: assess, diagnose, plan, implement, evaluate. Goals must be specific and measurable.',
      'On a medication pass, use two identifiers and check the drug, dose, route and time before you give it.',
    ],
    words: [
      { term: 'objective data', means: 'what the nurse can observe or measure, such as vitals and appearance' },
      { term: 'subjective data', means: 'what the patient reports, such as pain or nausea' },
      { term: 'nursing process', means: 'the five-step method: assess, diagnose, plan, implement, evaluate' },
      { term: 'nursing diagnosis', means: 'a problem a nurse can identify and treat, such as acute pain' },
      { term: 'intake and output', means: 'a tally of fluid taken in and fluid lost, such as urine' },
      { term: 'MAR', means: 'medication administration record: the chart of drugs ordered and given' },
    ],
    homework: {
      deed: 'Write a nursing-process plan for a common problem',
      how: 'Pick a simple, common problem, such as pain after a minor injury or trouble sleeping. On paper, write one assessment note with a subjective and an objective line, one diagnosis, one SMART goal with a time, two actions, and how you would evaluate it. Then write three times in 24-hour clock from your own day.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient’s rhythm is regular. You count 41 beats at the wrist in 30 seconds. What pulse do you chart?',
    replies: ['41 beats per minute', '82 beats per minute', '123 beats per minute', '20 beats per minute'],
    right: 1,
    why: 'A regular pulse counted for 30 seconds is doubled: 41 × 2 = 82 beats per minute. Count a full minute only if the rhythm is irregular.',
  },
  {
    ask: 'A blood pressure cuff that is too small for the patient’s arm will usually give what kind of reading?',
    replies: ['A falsely low reading', 'An exact reading', 'A reading that varies only with the clock', 'A falsely high reading'],
    right: 3,
    why: 'An undersized cuff does not compress the artery evenly, so the reading comes out too high. Choose the cuff to fit the arm first.',
  },
  {
    ask: 'You must move a heavy patient up in bed. What best protects your back?',
    replies: [
      'Raise the bed to hip height, and use a slide sheet and a helper',
      'Lean across the rail and pull with your arms',
      'Twist to pull the patient toward you',
      'Keep the bed low so he is close to the floor',
    ],
    right: 0,
    why: 'Hip-height work, a slide sheet and a helper keep the forces low. Leaning, twisting and working at a low bed are the habits that injure backs.',
  },
  {
    ask: 'The head of a patient’s bed is raised about 30 to 45 degrees. What is this position called?',
    replies: ['Supine', 'Prone', 'Semi-Fowler’s', 'High Fowler’s'],
    right: 2,
    why: 'Semi-Fowler’s is 30–45°. High Fowler’s is 60–90°. Supine is flat on the back, and prone is on the stomach.',
  },
  {
    ask: 'A red patch over a patient’s hip stays red when you press it, and the skin is not broken. What is it?',
    replies: ['A stage 2 pressure injury', 'A stage 1 pressure injury', 'A stage 3 pressure injury', 'An unstageable pressure injury'],
    right: 1,
    why: 'Intact skin with redness that does not blanch is stage 1. Stage 2 has a shallow open area. Catching stage 1 lets you act before the skin breaks.',
  },
  {
    ask: 'A patient’s Braden score is 11. What does that tell you?',
    replies: [
      'Low risk, so routine care is enough',
      'No risk, so nothing needs to be done',
      'A score that cannot occur, since the lowest is 12',
      'High risk, so start a turning schedule and a pressure-relieving surface',
    ],
    right: 3,
    why: 'Scores of 10–12 are high risk. The lower the score, the greater the danger, so you act: turn, relieve pressure, manage moisture and nutrition.',
  },
  {
    ask: 'A dressing is stiff with thick yellow-green drainage that smells foul. How do you describe and handle it?',
    replies: [
      'Purulent drainage that may mean infection: report and document it',
      'Serous drainage that is normal',
      'Sanguineous drainage, which is expected',
      'Serosanguineous drainage that needs no action',
    ],
    right: 0,
    why: 'Thick, colored and smelly is purulent, a sign of possible infection. Report it, and chart the color, amount and odor.',
  },
  {
    ask: 'A nurse names ineffective airway clearance as a patient’s problem. Which step of the nursing process is this?',
    replies: ['Assessment', 'Implementation', 'Diagnosis', 'Evaluation'],
    right: 2,
    why: 'Naming the problem the nurse will treat is the diagnosis step. Assessment collected the data. Planning, implementing and evaluating come after.',
  },
  {
    ask: 'Which chart entry is best?',
    replies: [
      'Patient seemed upset',
      'Tearful, states “I am scared of the surgery.” Pulse 108',
      'Patient had a bad night',
      'Patient is a difficult person',
    ],
    right: 1,
    why: 'It records what the nurse saw, the patient’s own words and a number. The others are vague impressions or labels.',
  },
  {
    ask: 'What is 7:45 PM on the 24-hour clock?',
    replies: ['0745', '1545', '1745', '1945'],
    right: 3,
    why: 'After noon, add 12 to the hour: 7 + 12 = 19, so 7:45 PM is 1945. 0745 would be 7:45 in the morning.',
  },
];
