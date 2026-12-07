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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs201-5',
    title: 'When the numbers look wrong',
    minutes: 14,
    goals: [
      'Tell a measurement error from a real change in the patient',
      'Work out a trend and a mean arterial pressure from a set of readings',
      'Decide when a reading needs a recheck, a report or both',
    ],
    steps: [
      {
        say: 'Welcome back to the ward. In unit one you learned to take vital signs. Now we practice on the readings that do not look right.',
        board: {
          title: 'NURS 201 · Lesson 5: When the numbers look wrong',
          lines: [
            'First question: is the reading real, or is it the method?',
            'Second question: what is the trend?',
            'Third question: who needs to know, and how fast?',
          ],
        },
      },
      { say: 'Every nurse has taken a pressure that looked impossible and found the cuff was wrong. Learn to tell a bad method from a real change.' },
      { say: "Two jobs, then. Measure well, and notice when measuring well is not the whole story." },
      {
        say: 'Before you believe a strange number, run this check. Most odd readings come from the method, not the patient.',
        board: {
          title: 'Check the method before the number',
          lines: [
            'Blood pressure: right cuff size, bare arm, arm at heart level',
            'Patient rested 5 minutes, not talking, feet flat',
            'SpO₂: warm finger, no thick polish, probe steady, good waveform',
            'Temperature: not right after hot or cold drinks (oral)',
            'Pulse: count a full minute if the rhythm is not regular',
          ],
        },
      },
      { say: 'But do not use this list as an excuse. If a patient looks unwell, treat the patient first. Fix the probe second.' },
      { say: "Think of the cases that fool people: icy fingers, a loose probe, a patient who just walked in from the hall." },
      {
        check: {
          ask: 'A patient is chatting comfortably. The finger probe reads SpO₂ 82%, and her hand is icy. What do you do first?',
          replies: [
            'Chart 82% and move on, since she looks fine',
            'Warm the hand, reseat the probe, check the waveform, look at her breathing, and recheck',
            'Start the highest oxygen flow at once without looking at her',
          ],
          right: 1,
          why: 'Cold fingers often give false lows. Check the method and look at the patient right away. If she were struggling to breathe, you would act and call for help first.',
        },
      },
      {
        say: 'Now trends. A single number is a photograph. A series is a film. The film is what tells you where the patient is heading.',
        board: {
          title: 'A trend: pulse over six hours',
          lines: [
            '0800: 74',
            '1000: 80',
            '1200: 92',
            '1400: 104',
            'Each number looks unremarkable alone. The pattern does not.',
          ],
        },
      },
      { say: "Look at the numbers on the board. None of them would make anyone gasp, which is exactly why a trend like this is easy to miss." },
      {
        solve: {
          title: 'How fast is the pulse climbing?',
          prompt: 'A pulse was 74 at 0800 and 104 at 1400, rising steadily. By about how many beats per minute does it rise each hour?',
          answer: 5,
          unit: 'beats per minute per hour',
          hints: ['First find the total change: 104 minus 74.', 'Then divide by the number of hours between 0800 and 1400, which is 6.'],
          solution: '104 − 74 = 30 beats per minute over 6 hours. 30 ÷ 6 = 5 beats per minute each hour.',
          after: 'A steady rise like that can mean pain, fever, bleeding or infection. It is a reason to look closer, even with every number still under 110.',
        },
      },
      { say: "Nothing alarmed anyone, and still the pulse climbed. Calculate the slope and the pattern becomes plain." },
      {
        say: 'One more calculation nurses use. Mean arterial pressure, MAP, is the average pressure pushing blood to the organs. Many units want it at 65 or above.',
        board: {
          title: 'Mean arterial pressure (MAP)',
          lines: [
            'MAP = (systolic + 2 × diastolic) ÷ 3',
            'Example: 120/80 → (120 + 160) ÷ 3 = 93',
            'Diastolic counts double: the heart spends longer resting',
            'Many units watch for a MAP below 65',
          ],
        },
      },
      {
        solve: {
          title: 'Find the MAP',
          prompt: 'A patient’s pressure is 110/70. What is the MAP? Round to one decimal.',
          answer: 83.3,
          tolerance: 0.5,
          unit: 'mmHg',
          hints: ['Double the diastolic: 2 × 70.', 'Add the systolic: 110 + 140 = 250. Now divide by 3.'],
          solution: '(110 + 2 × 70) ÷ 3 = (110 + 140) ÷ 3 = 250 ÷ 3 = 83.3 mmHg, above 65.',
        },
      },
      { say: "Keep the MAP formula on a card in your pocket. You will not need it daily, but when a pressure drops you want the number fast." },
      {
        say: 'Last, a trap. Targets differ. Many patients with long-term lung disease, such as COPD, get an oxygen target near 88 to 92 percent.',
      },
      { say: "The order is your map. If you are not sure what the target is for a patient, read the order or ask before you change anything." },
      {
        check: {
          ask: 'A patient with COPD has an order to keep SpO₂ at 88–92%. The probe reads 90% and he is calm. What is the best action?',
          replies: [
            'Turn the oxygen to maximum until he reads 100%',
            'Remove the oxygen because 90% is below 95%',
            'Continue as ordered, keep watching the trend, and report any change or distress',
          ],
          right: 2,
          why: 'His order sets a different target. Too much oxygen can be harmful in some COPD patients. Know the order for this patient, not only the textbook range.',
        },
      },
      {
        lab: {
          title: 'Three odd readings at the bedside',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder’s monitor has three readings that look wrong. Decide which are real.',
          steps: [
            {
              do: 'Take his pressure on his large arm, standard cuff',
              ask: 'It reads 168/102 on a large arm in a standard cuff. What now?',
              replies: [
                'Chart it and call the provider at once',
                'Use a larger cuff, rest him, and repeat before judging',
                'Ignore it because the cuff is wrong',
              ],
              right: 1,
              why: 'A too-small cuff reads high. Fix the method and recheck. If it stays high with the right cuff, then it is real and gets reported.',
            },
            { do: 'Warm his hand and reseat the probe', see: 'The SpO₂ goes from 84% to 96% and the waveform now rises and falls with his pulse. The first number was the probe, not the patient.' },
            {
              do: 'Compare his pulse with the earlier set',
              ask: 'His pulse is 108, up from 72 in the morning. The pressure is 98/60, down from 130/80. What stands out?',
              replies: [
                'Nothing: each number is inside a broad range',
                'The pattern: pulse up, pressure down. Recheck and report promptly',
                'Only the pulse, since pressure always varies',
              ],
              right: 1,
              why: 'A fast pulse with a falling pressure can be an early sign of bleeding, infection or dehydration. The pattern matters more than any one number.',
            },
          ],
          record: 'In your own words: which of the three would you have been most tempted to chart without a second look?',
          after: 'Two were method and one was real. Telling them apart is the skill.',
        },
      },
      { note: { prompt: 'Write the three things you will check before you believe a strange reading.', example: 'Cuff size, patient at rest, and a good waveform on the oximeter.' } },
      { say: "When you call, say what you saw, what you measured and what you did. In unit three you will practice the exact words." },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Method, trend, then report. When you are unsure whether to call, call. A careful recheck is never a mistake.' },
    ],
    recap: [
      'Check the method first: cuff size, rest, a warm finger and a good waveform. But never use that to ignore a patient who looks unwell.',
      'A trend tells you more than one number. Compare with the last set and with this patient’s own normal.',
      'MAP = (systolic + 2 × diastolic) ÷ 3, and many units watch for a MAP under 65.',
      'Targets differ by patient. Know the order, such as an oxygen target for COPD, before you react to a number.',
    ],
    words: [
      { term: 'trend', means: 'the direction a series of readings is moving over time' },
      { term: 'MAP', means: 'mean arterial pressure: (systolic + 2 × diastolic) ÷ 3' },
      { term: 'waveform', means: 'the moving line on an oximeter that shows each pulse; a good one rises and falls with the heartbeat' },
      { term: 'baseline', means: 'what is normal for this particular patient' },
      { term: 'COPD', means: 'chronic obstructive pulmonary disease, a long-term lung disease' },
    ],
    homework: {
      deed: 'Test how rest and cuff position change a reading',
      how: '1. Use your own pulse and, if you can borrow a home cuff, your blood pressure. 2. Sit quietly for 5 minutes, feet flat, arm resting at heart level, then take two readings a minute apart. 3. Then climb a flight of stairs or walk briskly for 2 minutes and measure again right away, and once more a minute later. 4. Write the four sets on a page with the times, and one sentence on what changed and why. This is practice, not a medical test.',
      link: 'https://www.cdc.gov/high-blood-pressure/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs201-6',
    title: 'Safe moves, turns and falls',
    minutes: 14,
    goals: [
      'Plan a repositioning schedule and keep to it through a shift',
      'Choose the right help and equipment for a move',
      'Respond correctly if a patient starts to fall',
    ],
    steps: [
      {
        say: 'Unit one gave you body mechanics. Today: repeated turns, heavy patients and the moment a patient starts to fall.',
        board: {
          title: 'NURS 201 · Lesson 6: Safe moves, turns, falls',
          lines: [
            'A turning schedule you can really keep',
            'Know your limits: ask for help and use equipment',
            'If a patient starts to fall: what to do and what not to do',
          ],
        },
      },
      { say: 'A patient who cannot move is turned about every two hours. The schedule is part of the plan of care, and skin breaks down quietly when it is skipped.' },
      {
        say: 'Here is the simple pattern. Each turn is a small tilt, not a roll onto the hip bone. Pillows hold the position.',
        board: {
          title: 'Repositioning pattern',
          lines: [
            'Rotate: right side, back, left side, and repeat',
            'Side-lying: about 30° tilt, so weight is off the hip bone',
            'Float the heels: pillow under the calves, not the ankles',
            'Keep the head of the bed at 30° or lower unless care needs more',
            'Look at the skin at each turn, then chart the turn',
          ],
        },
      },
      { say: "Try the schedule yourself. Write the times down in a column and the positions beside them, and the answer is hard to miss." },
      {
        solve: {
          title: 'Where is he at 1400?',
          prompt: 'A patient was turned onto his right side at 0800. He is turned every 2 hours in the order right side, back, left side, then right again. What position is he turned to at 1400? Type the answer as one word: right, back or left.',
          answer: 'right',
          hints: ['List the times: 0800, 1000, 1200, 1400.', 'The positions go right, back, left, right. Match them to the four times.'],
          solution: '0800 right, 1000 back, 1200 left, 1400 right again. The pattern repeats every three turns.',
          accept: ['right side'],
        },
      },
      { say: "Heels are the second most common place for a pressure injury, after the sacrum. They have very little padding over bone." },
      {
        check: {
          ask: 'Mrs. Reyes is on her back and her heels are red. Which setup best protects them?',
          replies: [
            'A pillow under the ankles so the heels press down',
            'A pillow under the calves so the heels float off the mattress',
            'A rolled towel under only the heel',
          ],
          right: 1,
          why: 'Heels need to be free of the bed. Support the whole calf and leave the heel floating, and never put pressure on the Achilles tendon or the back of the knee.',
        },
      },
      { say: "A schedule only works if you write it where everyone can see it. Many wards put a turning clock on the wall by the bed." },
      {
        say: 'Now your limits. Many hospitals use a no-manual-lift approach for heavy or dependent patients: sliding sheets, slide boards and mechanical lifts.',
        board: {
          title: 'Choosing help and equipment',
          lines: [
            'Move up in bed: draw sheet and two or more people on a count',
            'Heavy or fully dependent patient: mechanical lift',
            'Never drag a patient by the arms, and never lift alone',
            'Lock the bed and chair brakes before every move',
            'Explain, ask and give a count: ready, 1-2-3',
          ],
        },
      },
      { say: 'Asking for help is not weakness. It is the standard. A back injury can end a nursing career, and a dropped patient hurts two people.' },
      { say: "Picture it: a heavy patient is sliding down the bed, and you are alone. The urge to grab and pull is strong." },
      {
        check: {
          ask: 'You must move a 110-kg patient up in bed. Your coworker is busy for ten minutes. What is the best choice?',
          replies: [
            'Do it alone fast, so he is not left sliding down',
            'Pull him by the arms, one on each side',
            'Wait for help and the sliding sheet, and keep him safe and comfortable meanwhile',
          ],
          right: 2,
          why: 'A solo drag risks his skin and your back. A short wait with an explanation is safer than a rushed move.',
        },
      },
      { say: "Safe moving is mostly planning. You lock brakes, explain, count and have the path clear before anyone stands." },
      {
        say: 'Falls. A patient with a gait belt may suddenly go weak. The surprise is the dangerous part.',
        board: {
          title: 'If a patient starts to fall',
          lines: [
            'Do not try to hold the full weight or stop the fall',
            'Hold the gait belt, widen your stance, and bring them toward you',
            'Guide them down along your leg, protecting the head',
            'Call for help. Do not move them until they are assessed',
            'Then check, report and write an event report',
          ],
        },
      },
      { say: "Come with me to the bed, and let us rehearse the bad moment on purpose, so your body knows what to do." },
      {
        lab: {
          title: 'Stand, turn and a near fall',
          at: 1,
          intro: 'Come to the patient bed. We will walk Mr. Alder to the chair with a gait belt. Plan for the moment it goes wrong.',
          steps: [
            { do: 'Lock the brakes and put on the gait belt', see: 'You lock the bed, put the belt over his gown and snug at the waist, with two fingers under it. You explain every step before you do it.' },
            { do: 'Stand him on three', see: 'You count, "One, two, three," and he rises with your hands on the belt. He stands for a moment and says he is dizzy.' },
            {
              do: 'He sags toward the floor',
              ask: 'His knees give way. What do you do?',
              replies: [
                'Grab his arms and try to hold him upright',
                'Hold the belt, bring him close, lower him along your leg, and call for help',
                'Let go and step back so you are not hurt',
              ],
              right: 1,
              why: 'Trying to hold the full weight injures both of you. A controlled slide to the floor is the safe choice, with the head protected.',
            },
            {
              do: 'Check him before anyone moves him',
              ask: 'He is on the floor and awake. What is the first thing you do besides call for help?',
              replies: [
                'Lift him back to bed right away',
                'Ask him to stand up on his own',
                'Check for injury, breathing, pain and consciousness, then wait for help and orders',
              ],
              right: 2,
              why: 'Moving someone with a hidden injury can make it worse. Assess where he lies, report, and move him only with help and a plan.',
            },
          ],
          record: 'In your own words: what would you say to him after the fall?',
          after: 'Falls happen even to careful nurses. The response is what makes you safe.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a short wait for help better than moving a heavy patient quickly alone?',
          look: ['injury', 'back', 'skin', 'help', 'equipment'],
          model: 'A solo move risks tearing the patient’s skin and hurting my back, and a dropped patient hurts us both. A few minutes with a sliding sheet and a helper is far safer than a rushed move.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Plan the turn, ask for help, protect the head. Safe moving is a habit you build on easy days so it is there on bad ones.' },
    ],
    recap: [
      'Reposition about every two hours: tilt about 30°, float the heels, look at the skin, and chart the turn.',
      'Use sliding sheets, helpers and mechanical lifts. Never drag a patient and never lift alone.',
      'If a patient starts to fall, guide them down along your leg and protect the head. Do not try to hold the full weight.',
      'After a fall, assess before moving, call for help, report, and file an event report.',
    ],
    words: [
      { term: 'repositioning', means: 'changing a patient’s position on a schedule to relieve pressure' },
      { term: 'draw sheet', means: 'a sheet under the patient used to slide or turn them with helpers' },
      { term: 'mechanical lift', means: 'a sling and hoist that moves a patient without anyone lifting them by hand' },
      { term: 'event report', means: 'a written record of an unexpected incident, such as a fall, to help prevent the next one' },
    ],
    homework: {
      deed: 'Walk through your home for trip hazards and fix one',
      how: '1. Walk each room as if you were an older person with a walker: look for loose rugs, cords, clutter, poor light and wet floors. 2. List what you found on a page, with the room. 3. Fix or move at least one hazard that is safe and easy, such as clearing a cord or adding a night light. 4. Photograph or note the before and after. Do not climb ladders or lift heavy furniture.',
      link: 'https://www.cdc.gov/falls/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs201-7',
    title: 'Skin and wounds: assess and score',
    minutes: 14,
    goals: [
      'Score a patient on the Braden scale and say what the total means',
      'Describe a wound and its stage with measurements',
      'Choose which findings you would report at once',
    ],
    steps: [
      {
        say: 'Unit one gave you the Braden scale and the stages. Today you use them on cases, and describe a wound so others can follow it.',
        board: {
          title: 'NURS 201 · Lesson 7: Skin and wounds',
          lines: [
            'Score the risk: Braden, step by step',
            'Describe the wound: size, bed, edges, drainage',
            'What to report now, and how to say it',
          ],
        },
      },
      { say: "Pressure injuries are mostly preventable. That is why nurses score the risk on admission, and again as the patient changes." },
      { say: 'Score before the skin breaks down. Braden has six parts, and the lower the total, the higher the risk.' },
      {
        say: 'Here is the scale at a glance. Five parts run from 1 to 4. Friction and shear runs from 1 to 3.',
        board: {
          title: 'Braden scale: six parts, lower is worse',
          lines: [
            'Sensory perception 1–4 · Moisture 1–4',
            'Activity 1–4 · Mobility 1–4 · Nutrition 1–4',
            'Friction and shear 1–3 · Total 6–23',
            '19–23 no risk · 15–18 mild · 13–14 moderate',
            '10–12 high · 9 or less very high',
          ],
        },
      },
      { say: "Add the six numbers on the line carefully. A slip in adding is the most common error with this scale." },
      {
        solve: {
          title: 'Score Mr. Ortiz',
          prompt: 'Mr. Ortiz scores: sensory perception 3, moisture 2, activity 2, mobility 2, nutrition 3, friction and shear 2. What is his total Braden score?',
          answer: 14,
          hints: ['Add all six scores.', '3 + 2 + 2 + 2 + 3 + 2.'],
          solution: '3 + 2 + 2 + 2 + 3 + 2 = 14. A total of 13–14 is moderate risk.',
          after: 'Moderate risk means a turning schedule, a pressure-relieving surface and a nutrition check. A score is a prompt to act, not a label.',
        },
      },
      { say: "Think of what the total is for. A score on its own treats nobody. It tells the team how hard to work at prevention." },
      {
        check: {
          ask: 'A patient’s Braden total is 9. What does the score tell you?',
          replies: [
            'Very high risk, so start every prevention measure and tell the team',
            'No risk, so skin checks can wait',
            'Mild risk, so check again next week',
          ],
          right: 0,
          why: '9 or less is very high risk. That means turns, a special mattress, skin checks every shift, moisture and nutrition care, and a report to the team.',
        },
      },
      { say: "The next nurse may be on another shift, with a different pair of eyes. Your words are all they have to compare against." },
      {
        say: 'Now describe a wound. A good description lets the next nurse see the same thing. Measure the same way every time.',
        board: {
          title: 'Describing a wound',
          lines: [
            'Location: exactly where on the body',
            'Size in cm: length × width (head to toe, then across) × depth',
            'Wound bed: pink, red, yellow slough, black eschar',
            'Edges, skin around it, drainage amount and color, odor',
            'Pain, and the stage if it is a pressure injury',
          ],
        },
      },
      { say: "Measure with a paper ruler, and measure the same way every time. Head to toe is length, across is width, and depth is the deepest point." },
      {
        say: 'What would you report at once? A worse stage, new spreading redness, heat, a foul odor, heavy drainage, new pain or a fever.',
        board: {
          title: 'Report these at once',
          lines: [
            'The wound is bigger or deeper than yesterday',
            'Spreading redness, warmth or swelling around it',
            'New foul odor, or pus or heavy drainage',
            'Fever, or new pain, or the patient looks more unwell',
            'Dressing soaked through, or bleeding',
          ],
        },
      },
      {
        solve: {
          title: 'Wound area',
          prompt: 'A wound on the sacrum measures 4.0 cm long and 2.5 cm wide. What is its surface area in square centimeters, length × width?',
          answer: 10,
          unit: 'cm²',
          hints: ['Multiply the length by the width.', '4.0 × 2.5.'],
          solution: '4.0 × 2.5 = 10 cm². Measure the same way each time so a change in size is real.',
        },
      },
      { say: "Words like big, small, bad and some mean different things to different nurses. Numbers do not." },
      {
        check: {
          ask: 'Which description of a wound is best for the chart?',
          replies: [
            'Bad sore on his bottom, looks worse today',
            'Sacrum 4.0 × 2.5 × 0.5 cm, red bed, small serous drainage, no odor',
            'Large wound with some drainage',
          ],
          right: 1,
          why: 'It has a place, measurements, a bed, drainage and surrounding skin. Anyone can compare it with tomorrow’s. Words like bad and large mean different things to different people.',
        },
      },
      {
        lab: {
          title: 'Four wounds, four stages',
          at: 0,
          intro: 'Come to the demonstration table. Here are four mannequin wounds. Stage each one and decide what to do.',
          steps: [
            {
              do: 'First: red, unbroken, stays red when pressed',
              ask: 'What stage is this?',
              replies: ['Stage 1', 'Stage 3', 'Stage 4'],
              right: 0,
              why: 'Skin that is intact but red and non-blanchable is stage 1. It is the time to take the pressure off. Treated now, it can heal without breaking open.',
            },
            {
              do: 'Second: a shallow open sore with a pink bed',
              ask: 'Which stage fits a shallow open sore with a pink bed and no fat showing?',
              replies: ['Stage 2', 'Stage 4', 'Unstageable'],
              right: 0,
              why: 'Stage 2 is partial-thickness skin loss: a shallow open area or a blister, with no fat, muscle or bone showing.',
            },
            {
              do: 'Third: a deep crater, fat showing, no bone',
              ask: 'What stage is it?',
              replies: ['Stage 2', 'Stage 3', 'Stage 1'],
              right: 1,
              why: 'Stage 3 is full-thickness skin loss with fat visible. Stage 4 shows muscle, tendon or bone.',
            },
            {
              do: 'Look at the fourth: covered completely by black, hard tissue',
              ask: 'Why can you not give it a stage yet?',
              replies: [
                'Because the depth cannot be seen until the dead tissue is removed by the provider',
                'Because it is a stage 2 hidden by dressing',
                'Because black tissue is only a stain',
              ],
              right: 0,
              why: 'Dead tissue (slough or eschar) hides the wound bed. It is called unstageable, and a provider or wound specialist decides on treatment.',
            },
          ],
          record: 'In your own words: how would you explain to a family member why turning matters?',
          after: 'Notice that a stage 1 and a stage 4 are the same problem at different times. Early action is the whole point of scoring.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we measure and describe a wound the same way each time?',
          look: ['compare', 'change', 'heal', 'measure', 'same'],
          model: 'So a change is real and not just a different person’s guess. Measuring the same way each time shows whether the wound is healing or worsening, and that tells the team whether the plan is working.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Score the risk, measure the wound, report what is new. The skin tells the truth about care, day after day.' },
    ],
    recap: [
      'Add the six Braden parts. A total of 9 or less is very high risk, 13–14 moderate. A score is a prompt to act.',
      'Describe a wound by place, size in cm, bed, edges, drainage, odor and pain, measured the same way each time.',
      'Stage 1 is intact but non-blanchable; stage 2 is shallow; stage 3 shows fat; stage 4 shows muscle or bone; dead tissue hiding the base is unstageable.',
      'Report a worse stage, new odor or heavy drainage, spreading redness, fever or new pain at once.',
    ],
    words: [
      { term: 'non-blanchable', means: 'red skin that stays red when pressed, a sign of tissue damage' },
      { term: 'serous', means: 'thin, clear or pale yellow fluid' },
      { term: 'slough', means: 'yellow or tan dead tissue in a wound' },
      { term: 'eschar', means: 'dry black or brown dead tissue in a wound' },
      { term: 'wound bed', means: 'the tissue at the bottom of a wound' },
    ],
    homework: {
      deed: 'Score a made-up patient and describe a wound in words',
      how: '1. Look up the six Braden parts and their descriptions. 2. Invent a patient (not a real person), score each part, and add the total. 3. Write what you would do for that score, in two lines. 4. Use the wound-description list to write a chart-style description of an imagined wound, including measurements. Keep it as a page or file.',
      link: 'https://npiap.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs201-8',
    title: 'Charting and care plans, practiced',
    minutes: 14,
    goals: [
      'Write a clear, objective nursing note with a time and a result',
      'Convert times and total a patient’s intake and output',
      'Write a care plan goal a team can check',
    ],
    steps: [
      {
        say: 'Last lesson of the practice unit. The saying goes: if it was not charted, it was not done. Today you practice charting until it is a habit.',
        board: {
          title: 'NURS 201 · Lesson 8: Charting and care plans, practiced',
          lines: [
            'Write what you saw and did, not what you guess',
            'Times on the 24-hour clock; amounts with units',
            'A goal anyone can check: a number and a time',
          ],
        },
      },
      { say: 'A chart note is a legal record, and it is also a message to the next nurse. If it is vague, the next person starts from nothing.' },
      { say: "Think of your note as a gift to a stranger. They will read it at three in the morning, tired, and decide what to do next." },
      {
        say: 'Objective means what you can see, hear or measure. Subjective is the patient’s own words, in quotes. Leave your opinions of the person out.',
        board: {
          title: 'Objective versus opinion',
          lines: [
            'Write: "Patient stated, \'My leg feels heavy.\'"',
            'Write: "Walked 10 feet, stopped, rested on chair."',
            'Avoid: "Lazy," "difficult," "rude," "faking"',
            'Avoid: guesses about why, such as "just wants attention"',
            'A fact tells; a label judges',
          ],
        },
      },
      { say: "Which of these would you want to inherit from the last shift? The one with facts is the one you could act on." },
      {
        check: {
          ask: 'Which note is best?',
          replies: [
            'Patient was uncooperative and wouldn’t walk',
            'Declined walk: "My legs feel heavy." Pain 6/10, left knee. Chair; provider told 1430',
            'Patient is just lazy today',
          ],
          right: 1,
          why: 'It gives his words, a pain score, the place, what you did and who you told. The others are labels. A label can hurt a patient and cannot be checked.',
        },
      },
      {
        say: 'Time is where careless notes fail. Most hospitals use the 24-hour clock. After noon, add 12 to the hour.',
        board: {
          title: 'The 24-hour clock',
          lines: [
            '12:00 AM = 0000 · 6:00 AM = 0600 · 12:00 PM = 1200',
            'From 1 PM on, add 12: 3:15 PM = 1515',
            'Midnight can be 0000 or 2400; follow your hospital',
            'Chart when you gave it, not when you charted',
          ],
        },
      },
      { say: "Clocks cause real errors. A drug charted at the wrong hour can be given twice or never, so a time must be clear." },
      {
        solve: {
          title: 'Convert a time',
          prompt: 'A medication was given at 7:45 PM. How do you write the time on the 24-hour clock, with four digits and no colon?',
          answer: '1945',
          accept: ['19:45'],
          hints: ['7 PM is 7 + 12 = 19.', 'Then add the minutes: 19 and 45.'],
          solution: 'PM times after noon add 12 to the hour: 7 + 12 = 19, so 7:45 PM is 1945.',
        },
      },
      {
        say: 'Now intake and output. Every fluid in and out is counted in milliliters, and the balance helps the team judge kidneys, hydration and heart.',
        board: {
          title: 'Intake and output, I&O',
          lines: [
            'Intake: drinks, IV fluids, tube feeds, soup, ice chips (melted)',
            'Output: urine, vomit, drainage, liquid stool',
            '1 oz ≈ 30 mL · 1 cup = 240 mL',
            'Balance = total intake − total output',
            'Add up each shift, then each 24 hours',
          ],
        },
      },
      { say: "Add the intake and output as two separate columns first, then subtract. Mixing them as you go is how people lose count." },
      {
        solve: {
          title: 'Shift balance',
          prompt: 'Over a shift, a patient takes in 360 mL of water, 120 mL of broth and 500 mL by IV. He passes 650 mL of urine and 100 mL by vomit. What is his balance in mL, intake minus output?',
          answer: 230,
          unit: 'mL',
          hints: ['Add the intake: 360 + 120 + 500.', 'Add the output: 650 + 100. Then subtract output from intake.'],
          solution: 'Intake 360 + 120 + 500 = 980 mL. Output 650 + 100 = 750 mL. Balance 980 − 750 = +230 mL.',
          after: 'A positive balance means more in than out. Whether that is good depends on the patient, so report a trend, not just a number.',
        },
      },
      { say: "A balance is only a number. Judge it with the patient: weight, swelling, heart and kidney problems, and what the team is aiming for." },
      {
        say: 'Now the care plan. In unit one you learned ADPIE. A goal needs a measure and a time, or no one can say whether it was met.',
      },
      {
        check: {
          ask: 'Which goal is written best for a patient with pain 7 of 10?',
          replies: [
            'The patient will be comfortable',
            'The nurse will give a pain medication',
            'The patient will report pain of 3 or less within one hour of medication',
          ],
          right: 2,
          why: 'It names the patient as the one who changes, a measure and a time. The first cannot be checked and the second describes the nurse’s task, not the result.',
        },
      },
      { say: "Here is a poor note. Rewrite it at the writing desk. You are the nurse and you have the facts in your head." },
      {
        code: {
          title: 'Fix this note',
          kind: 'write',
          prompt: 'Rewrite the note as a clear, objective entry: give a time on the 24-hour clock, the patient’s own words in quotes, a pain score out of 10 with its place, what you did, and who you told. Leave out labels.',
          starter: 'Patient was difficult and refused his walk. Pain bad.',
          tests: [
            { name: '25–90 words', words: [25, 90] },
            { name: '3–8 sentences', sentences: [3, 8] },
            { name: 'A time on the 24-hour clock', uses: '\\b([01]\\d|2[0-3]):?[0-5]\\d\\b' },
            { name: 'The patient’s words in quotes', uses: '["“][^"”]{4,}["”]' },
            { name: 'A pain score out of 10', uses: '\\b\\d{1,2}\\s*(/|of|out of)\\s*10\\b', flags: 'i' },
            { name: 'Something you did or who you told', uses: 'notified|offered|reported|helped|called', flags: 'i' },
            { name: 'No labels', lacks: 'difficult|lazy|rude|uncooperative|noncompliant|faking|attention', flags: 'i' },
          ],
          hints: [
            'Start with the time: 1415: Patient …',
            'Put what he said in quotation marks, then give a pain score such as 6/10 and say where it hurts.',
            'End with what you did and who you told, for example: offered a chair; provider notified 1430.',
          ],
          solution: '1415: Patient declined a walk in the hall, stating, "My legs feel heavy." Pain reported as 6/10 in the left knee. Patient was offered a chair at the bedside and accepted. Vital signs taken and within his usual range. Provider notified at 1430.',
          review: 'Look for objective facts: a time, the patient’s own words, a pain score with its place, what the nurse did and who was told, and no labels or guesses about motive.',
          after: 'Notice how much shorter it feels to read and how much more it says. The next nurse can act on it.',
        },
      },
      {
        note: { prompt: 'Write one goal for a patient’s care using a measure and a time.', example: 'The patient will walk to the door and back with the walker twice by the end of the shift.' },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A clear note, an honest time, a goal that can be checked. If someone else can pick up the care from your page, you charted well.' },
    ],
    recap: [
      'Chart facts: times, measurements, the patient’s own words in quotes and what you did. Leave out labels and guesses about motive.',
      'Use the 24-hour clock and add 12 to the hour from 1 PM. Chart when you gave it, not when you wrote it.',
      'Intake minus output is the balance. 1 oz is about 30 mL. Report the trend and not just a number.',
      'A good goal has the patient as the subject, a measure and a time, so anyone can check it.',
    ],
    words: [
      { term: 'objective', means: 'based on what can be seen, heard or measured, not on opinion' },
      { term: 'subjective', means: 'what the patient says or feels, charted in their own words' },
      { term: '24-hour clock', means: 'time written 0000–2359, used so AM and PM are never confused' },
      { term: 'I&O', means: 'intake and output: a count of all fluids in and out' },
      { term: 'balance', means: 'total intake minus total output' },
    ],
    homework: {
      deed: 'Keep a 24-hour log of your own fluid intake and output',
      how: '1. On paper or a spreadsheet, make columns for time (24-hour clock), what you drank and the amount in mL, and each trip to the bathroom. 2. Measure with a marked cup if you can. 3. At the end of the day add intake, add output if you tracked it, and find the balance. 4. Write two sentences on what surprised you. This is practice with a charting habit, not a medical test.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs201-9',
    title: 'The shift: handoff and calling the provider',
    minutes: 14,
    goals: [
      'Give and receive a clear handoff at the start and end of a shift',
      'Call a provider with an SBAR message and read back an order',
      'Name the records a nurse works from and keep them accurate',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today’s case: a surgical floor, a Tuesday afternoon, and Mr. Alder, two days after surgery, with a climbing pulse.',
        board: {
          title: 'NURS 201 · Lesson 9: Handoff and calling the provider',
          lines: [
            'The shift begins and ends with a handoff',
            'SBAR: four parts for a call that gets action',
            'Read back every order. The record is the team’s memory',
          ],
        },
      },
      { say: 'Most of a nurse’s day is information moving between people. Where it is dropped, patients get hurt. Handoffs and calls are where it gets dropped most.' },
      {
        say: 'Handoff is the report you give the next nurse when your shift ends. It is the last thing you do for a patient and the first thing they learn.',
        board: {
          title: 'What a good handoff holds',
          lines: [
            'Who: name, age, room, allergies, code status',
            'Why they are here, and what has happened so far',
            'The latest vitals, and the trend since the shift began',
            'What is due next: tests, medications, dressing changes',
            'What worries you, and what to watch for tonight',
          ],
        },
      },
      { say: 'Many hospitals do handoff at the bedside, with the patient listening and free to add to it. Keep your voice low and private details out of the hall.' },
      { say: "Think of handoff as passing a baton. Dropping it costs a patient, so hold on until the next nurse has it." },
      {
        check: {
          ask: 'You are giving handoff on a patient. Which item is most dangerous to leave out?',
          replies: [
            'The patient’s favorite television show',
            'That he is allergic to penicillin, and that he is full code',
            'The color of his bedspread',
          ],
          right: 1,
          why: 'Allergies and code status can change what the next nurse does within minutes. Comfort facts are nice. Safety facts are required.',
        },
      },
      {
        say: 'Back to Mr. Alder. His pulse is 108, up from 72, and his pressure has dropped. You need the provider. A call that rambles gets delayed. Use SBAR.',
        board: {
          title: 'SBAR: say it in this order',
          lines: [
            'Situation: who you are, who the patient is, the problem',
            'Background: why they are here, what is new, allergies',
            'Assessment: what you found and what you think it might be',
            'Recommendation: what you want, and by when',
            'Have the chart, vitals and medication list in front of you',
          ],
        },
      },
      { say: 'Say the problem in the first sentence. A provider answering a page is often mid-task. Lead with the thing that makes them stop and listen.' },
      { say: 'When you get an order, write it down and read it back. Many hospitals require a read-back of verbal orders, and spelling out drugs that sound alike.' },
      {
        check: {
          ask: 'Which opening to the provider is best?',
          replies: [
            'Hi, are you busy? I have a patient and I’m not sure what to do',
            'Sam, 4 West. Mr. Alder: pulse 108, BP 98/60, from 72 and 130/80. Worried about bleeding',
            'Mr. Alder looks bad. Come now',
          ],
          right: 1,
          why: 'It names you, the patient, the numbers, the change and the worry in two sentences. The others waste the provider’s time or give nothing to act on.',
        },
      },
      { say: 'Be ready for questions. The provider may ask the last pressure, urine output, the latest labs and his allergies. Keep the chart open as you speak.' },
      {
        say: 'The tools of the day. Learn them by name. Each is a legal record, and logging in is your signature.',
        board: {
          title: 'The records a nurse works from',
          lines: [
            'EHR: the electronic health record, where you chart',
            'MAR: the medication administration record',
            'Orders: what the providers have asked you to do',
            'Care plan and kardex: the plan and a summary for handoff',
            'Never share your password and always log out',
          ],
        },
      },
      {
        lab: {
          title: 'Receive a handoff at the cart',
          at: 2,
          intro: 'Come to the medication cart. Caleb is leaving his shift and about to give you report on Mr. Alder. Listen for what is missing.',
          steps: [
            { do: 'Listen to Caleb’s report', see: 'Caleb says, "Mr. Alder is stable, vitals fine, pain okay, nothing due." He walks to the elevator.' },
            {
              do: 'Check what you were not told',
              ask: 'What is most important to ask Caleb before he leaves?',
              replies: [
                'Nothing. He said stable, so it is fine',
                'The last vitals and their trend, allergies, code status, and what is due',
                'Which cafeteria is open',
              ],
              right: 1,
              why: 'A word like stable is a summary, and summaries hide things. Ask for the numbers, the safety facts and the schedule.',
            },
            { do: 'Open the chart and compare', see: 'The EHR shows a pulse that has risen over the shift, a pain medication due at 1600 and a note that his drain output has dropped.' },
            {
              do: 'Decide who to tell',
              ask: 'What is the best next step?',
              replies: [
                'Wait until the next scheduled vitals',
                'See him now, recheck vitals, and call the provider with SBAR',
                'Tell the next nurse at shift change tomorrow',
              ],
              right: 1,
              why: 'The report said stable and the chart says otherwise. Trust the chart, see the patient and escalate now.',
            },
          ],
          record: 'In your own words: write the question you will always ask at handoff.',
          after: 'Handoff is a conversation, not a recitation. Ask until you could do the next hour yourself.',
        },
      },
      { say: 'Now you write the call. Use the numbers from the chart: pulse 108 and pressure 98/60 now, 72 and 130/80 this morning. Put it in SBAR.' },
      {
        code: {
          title: 'Write the SBAR',
          kind: 'write',
          prompt: 'Write the call to the provider about Mr. Alder in SBAR form, with the labels Situation, Background, Assessment and Recommendation. Include his pulse and blood pressure now and earlier, and say what you want.',
          starter: 'Hi, it’s Mr. Alder. He looks bad. Can you come?',
          tests: [
            { name: '60–150 words', words: [60, 150] },
            { name: 'Has a Situation part', uses: 'situation', flags: 'i' },
            { name: 'Has a Background part', uses: 'background', flags: 'i' },
            { name: 'Has an Assessment part', uses: 'assessment', flags: 'i' },
            { name: 'Has a Recommendation part', uses: 'recommendation', flags: 'i' },
            { name: 'Gives a blood pressure such as 98/60', uses: '\\b\\d{2,3}\\s*/\\s*\\d{2,3}\\b' },
            { name: 'Asks for something specific', uses: 'come|see him|order|within|minutes|labs', flags: 'i' },
            { name: 'No vague alarm words', lacks: 'looks bad|very sick|not good|something wrong', flags: 'i' },
          ],
          hints: [
            'Start with Situation: your name, the unit, the patient, and the problem in one sentence.',
            'Background: the surgery, the morning vitals (pulse 72, pressure 130/80) and the allergy. Assessment: what you see and fear.',
            'Recommendation: say what you want and when, for example that the provider come and see him within 15 minutes.',
          ],
          solution: 'Situation: This is Sam on 4 West about Mr. Alder in bed 12. His pulse is 108 and his blood pressure is 98/60. Background: He is two days after abdominal surgery. This morning his pulse was 72 and his pressure was 130/80. He is allergic to penicillin. Assessment: He is pale and reports belly pain at 7/10. I am worried about bleeding or infection. Recommendation: I would like you to see him within 15 minutes. Do you want labs drawn and fluids started, and how often should I take vital signs?',
          review: 'Look for the four parts in order, the problem stated first, real numbers with the change from earlier, a stated worry, and a specific request with a time. No vague phrases like looks bad.',
          after: 'That call can be said in under a minute and gets the provider to the bedside. Practice it until you do not have to think.',
        },
      },
      { note: { prompt: 'What will you always have in your hand or open on the screen before you call a provider?', example: 'The chart, the latest vitals, the allergy list and the medication list.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Hand over everything that matters, ask for what you were not told, and call with SBAR. Good information is the first treatment.' },
    ],
    recap: [
      'A handoff names the patient, allergies, code status, the vitals trend, what is due and what worries you.',
      'Ask at handoff until you could do the next hour yourself. A word like stable is not enough.',
      'SBAR: Situation, Background, Assessment, Recommendation. Lead with the problem and give numbers.',
      'Read back orders, chart from the EHR and the MAR, and never share your password.',
    ],
    words: [
      { term: 'handoff', means: 'the report a nurse gives the next one about each patient when the shift changes' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a way to structure a call' },
      { term: 'EHR', means: 'electronic health record, where care is charted' },
      { term: 'MAR', means: 'medication administration record, the list of medications given' },
      { term: 'code status', means: 'whether a patient wants resuscitation if the heart or breathing stops' },
      { term: 'read-back', means: 'repeating an order aloud to confirm it was heard correctly' },
    ],
    homework: {
      deed: 'Write an SBAR for a made-up call and say it to someone',
      how: '1. Invent a patient (not a real person) with a worsening problem, such as a rising pulse or new confusion. 2. Write it as Situation, Background, Assessment and Recommendation, with numbers. 3. Say it out loud to a friend or a family member in under a minute and ask them to repeat back what you asked for. 4. Save the page and note anything they did not catch.',
      link: 'https://www.ahrq.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs201-10',
    title: 'Isolation, protective gear and sharps',
    minutes: 14,
    goals: [
      'Match a precaution type to the way an infection spreads',
      'Put on and take off protective gear in the safe order',
      'Handle a needlestick or a sharp the way a hospital expects',
    ],
    steps: [
      {
        say: 'Case: Mrs. Cole has had two days of diarrhea after antibiotics, and her test is positive for C. diff. What do you put on before her door?',
        board: {
          title: 'NURS 201 · Lesson 10: Isolation, gear and sharps',
          lines: [
            'Standard precautions: everyone, always',
            'Extra precautions by how a germ spreads',
            'Gear in the right order, and sharps safely',
          ],
        },
      },
      { say: 'Hand hygiene was lesson one. This lesson builds on it. Gloves and gowns are not a replacement for clean hands. They are a second layer.' },
      { say: "The clue to the right gear is how the germ travels: by touch, in large droplets, or floating in the air." },
      {
        say: 'Standard precautions treat every patient as possibly infectious. Added to those are three transmission-based types, chosen by how the germ travels.',
        board: {
          title: 'Precaution types',
          lines: [
            'Standard: hand hygiene, gloves for body fluids, safe sharps',
            'Contact: gown and gloves (C. diff, MRSA, norovirus)',
            'Droplet: surgical mask (flu, many colds, whooping cough)',
            'Airborne: fit-tested N95 and a negative-pressure room',
            'Airborne examples: tuberculosis, measles, chickenpox',
          ],
        },
      },
      { say: 'C. diff makes tough spores that alcohol rub does not kill. So you use soap and water, and her room gets a cleaner that kills spores.' },
      {
        check: {
          ask: 'Mrs. Cole has C. diff. Which is the best set of actions as you leave her room?',
          replies: [
            'Remove gloves, then use alcohol rub on your hands',
            'Remove gloves and gown, then wash your hands with soap and water',
            'Keep the gown on and rub your hands with sanitizer',
          ],
          right: 1,
          why: 'C. diff spores survive alcohol rub, so scrubbing with soap and water is needed after gloves come off. Gown and gloves stay in the room.',
        },
      },
      { say: "Mrs. Cole’s door will have a sign. Read it every time. The sign is the plan the infection team made for her." },
      {
        say: 'Putting gear on, and taking it off, is the highest-risk step. Take it off in the order that touches the dirtiest things first.',
        board: {
          title: 'Putting on and taking off protective gear',
          lines: [
            'On: gown, then mask or respirator, then goggles, then gloves',
            'Gloves pull up over the cuffs of the gown',
            'Off: gloves, then goggles, then gown, then mask',
            'Peel gloves inside out. Touch only the clean inside',
            'Clean your hands right after you take everything off',
          ],
        },
      },
      { say: 'The order varies a little by hospital, so follow your unit’s poster. The idea is the same: outside surfaces are dirty, so touch them least.' },
      {
        lab: {
          title: 'Gown, mask and gloves in order',
          at: 0,
          intro: 'Come to the demonstration table. The glow lotion is back, this time on the front of a gown. We will take gear off and see what spreads.',
          steps: [
            { do: 'Put on gown, mask, goggles and gloves', see: 'Gown tied at the neck and waist, mask snug on your nose, goggles on, gloves pulled over the cuffs. The front of the gown is lightly coated with glow lotion.' },
            {
              do: 'Take off the gloves first',
              ask: 'How should you remove your first glove?',
              replies: [
                'Pinch the outside at the wrist and peel it off inside out',
                'Pull it off by the fingertips so it stays right-side out',
                'Touch only your bare skin with your other bare hand',
              ],
              right: 0,
              why: 'The outside of the glove is the dirty side. Pinch it at the wrist, peel it away inside out, and hold it in your other gloved hand.',
            },
            { do: 'Take off goggles, then the gown, then the mask', see: 'You touch only the straps of the goggles, pull the gown away from your shoulders so it folds inside out, and lift the mask off by its ties.' },
            {
              do: 'Clean your hands and check under the lamp',
              ask: 'Where is the lotion after you took everything off the right way?',
              replies: [
                'On your hands, since the gown touches them',
                'On your face from the mask',
                'Almost none on you: it stayed on the outside of the gear you discarded',
              ],
              right: 2,
              why: 'The order and the folding-inward habit keep the dirty outside away from your skin. Rushing is how it ends up on you.',
            },
          ],
          record: 'In your own words: which step would you be most likely to rush on a busy shift?',
          after: 'Slow is fast. A few extra seconds at the door save a patient, and you, from carrying a germ home.',
        },
      },
      {
        say: 'Now sharps. Needles and blades can carry blood-borne germs such as hepatitis B and C and HIV. Most needlesticks come from rushing or recapping.',
        board: {
          title: 'Sharps safety',
          lines: [
            'Never recap a used needle. Do not bend or break it',
            'Use safety devices that cover the needle after use',
            'Dispose right away in the sharps container, at the point of use',
            'Replace the container at the fill line. Never press down on it',
            'Check the Safety Data Sheet (SDS) before using a new chemical',
          ],
        },
      },
      { say: "Hospitals take needlesticks seriously and treat them as a safety event, not a personal failing." },
      {
        say: 'If you are stuck anyway, do not hide it. Wash the spot with soap and water, tell your supervisor, and go to occupational health quickly.',
      },
      {
        check: {
          ask: 'You prick your finger on a used needle. You feel fine and the unit is busy. What do you do?',
          replies: [
            'Wash the site, report it at once, and go to occupational health',
            'Say nothing, since you feel fine',
            'Finish your shift and report it on your day off',
          ],
          right: 0,
          why: 'Blood-borne infections have no symptoms at first. Reporting quickly gets you testing and, if needed, preventive medicine. Hiding it protects no one.',
        },
      },
      {
        code: {
          title: 'A sign for the door',
          kind: 'write',
          prompt: 'Write a short, friendly sign for visitors outside Mrs. Cole’s room. Tell them what to put on before they go in, to wash with soap and water on the way out, and who to ask for help. Use plain words.',
          starter: 'Contact precautions in effect.',
          tests: [
            { name: '30–80 words', words: [30, 80] },
            { name: 'Says gown and gloves', uses: 'gown', flags: 'i' },
            { name: 'Says soap and water', uses: 'soap and water', flags: 'i' },
            { name: 'Tells them who to ask', uses: 'ask|nurse|staff', flags: 'i' },
            { name: 'Plain words only', lacks: 'transmission-based|nosocomial|pathogen|fomite', flags: 'i' },
          ],
          hints: [
            'Say what to do first: please stop at the nurses’ station for a gown and gloves before you go in.',
            'Add how to leave: remove them inside the room, then wash your hands with soap and water, not hand rub.',
            'Finish with who to ask: if you have questions, ask any nurse. Keep it kind, not scary.',
          ],
          solution: 'Please stop. Put on a gown and gloves before you come into this room. These protect you and other patients. When you leave, take them off inside the room, put them in the trash, and wash your hands with soap and water for at least 20 seconds. Hand rub does not kill this germ. If you have any questions, ask a nurse. Thank you for helping us keep everyone safe.',
          review: 'Look for plain, kind words, the gear to wear, soap and water on the way out, and a person to ask. No scary or technical terms.',
          after: 'A good sign tells people what to do instead of what to fear. Visitors follow it more often.',
        },
      },
      { note: { prompt: 'In your own words: why do we take gear off in a set order, and why soap and water for C. diff?', example: 'The outside is dirty, so I touch it last. Spores survive alcohol rub, so I scrub.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Match the precaution to the germ, take gear off with care, and never recap a needle. Protecting yourself is part of caring for the patient.' },
    ],
    recap: [
      'Standard precautions are for everyone. Contact, droplet and airborne precautions are added by how a germ spreads.',
      'C. diff spores survive alcohol rub, so use soap and water after caring for that patient.',
      'Take gear off in the order that keeps the dirty outside off your skin, and clean your hands afterward.',
      'Never recap a needle. Use the sharps box at once, and report any needlestick right away.',
    ],
    words: [
      { term: 'standard precautions', means: 'basic infection control used with every patient' },
      { term: 'contact precautions', means: 'gown and gloves for germs spread by touch' },
      { term: 'droplet precautions', means: 'a surgical mask for germs spread by large droplets' },
      { term: 'airborne precautions', means: 'a fit-tested N95 and a negative-pressure room for germs that float in air' },
      { term: 'PPE', means: 'personal protective equipment, such as gowns, gloves, masks and goggles' },
      { term: 'SDS', means: 'Safety Data Sheet: the document that lists a chemical’s hazards and safe use' },
    ],
    homework: {
      deed: 'Make a one-page germ plan for when someone at home is sick',
      how: '1. Choose a common illness at home, such as the flu or a stomach bug. 2. On one page list: where the sick person stays, who cares for them, when to wash hands (and with soap and water for stomach bugs), which surfaces to clean, and what to do with laundry and dishes. 3. Compare your plan with how hospitals do it on the CDC page. 4. Keep it where your household can see it. Call a doctor for real symptoms.',
      link: 'https://www.cdc.gov/infection-control/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs201-11',
    title: 'Patient safety, falls and event reports',
    minutes: 14,
    goals: [
      'Find a patient’s fall risk and set up the room to lower it',
      'Say why restraints are a last resort and what they require',
      'Write a factual event report without blame',
    ],
    steps: [
      {
        say: 'Case: at 0345 a nurse finds Mrs. Cole on the floor by her bed, awake. She was going to the bathroom. Today: stopping that, and what comes next.',
        board: {
          title: 'NURS 201 · Lesson 11: Safety, falls, event reports',
          lines: [
            'Predict: who is likely to fall, and why',
            'Prevent: set up the room and the routine',
            'Report: tell the truth, without blame',
          ],
        },
      },
      { say: 'Falls are among the most common harms in hospitals. Many happen when a patient tries to get up alone, often to use the toilet.' },
      { say: "Many people who fall were not careless. They had a need, and no one had answered it in time." },
      {
        say: 'Hospitals score fall risk on arrival and as things change. One common tool is the Morse Fall Scale. Yours may differ.',
        board: {
          title: 'Morse Fall Scale: points',
          lines: [
            'History of falling: 25 · Second diagnosis: 15',
            'Walking aid: none 0 · cane or walker 15 · furniture 30',
            'IV or saline lock: 20',
            'Gait: normal 0 · weak 10 · impaired 20',
            'Mental status: knows limits 0 · forgets limits 15',
          ],
        },
      },
      {
        solve: {
          title: 'Score Mrs. Cole',
          prompt: 'Mrs. Cole has a history of falling (25), a second diagnosis (15), uses a walker (15), has an IV (20), a weak gait (10) and knows her limits (0). What is her Morse score?',
          answer: 85,
          hints: ['Add every part that applies.', '25 + 15 + 15 + 20 + 10 + 0.'],
          solution: '25 + 15 + 15 + 20 + 10 + 0 = 85. Many hospitals call 45 or more high risk, though each sets its own cutoff.',
          after: 'A score that high means every fall precaution at once. The number is a prompt, not a verdict.',
        },
      },
      { say: 'So what do you do with 85? Make the room safe and fit the routine to her, because she will keep getting up. Ask what she needs first.' },
      { say: "Notice that none of these cost much. A low bed, a light and a call light are cheap. A fall is not." },
      {
        say: 'Fall prevention is a bundle of small habits. None is hard. All together they cut falls. Leave the room the same way you want to find it.',
        board: {
          title: 'Fall-prevention bundle',
          lines: [
            'Bed low, brakes on, call light in reach, and show her how',
            'Non-skid socks, clear path, light on, alarm if ordered',
            'Offer the toilet on a schedule, before she has to ask',
            'Walking aids within reach. Glasses on, if she wears them',
            'Check medicines that cause dizziness, and report them',
          ],
        },
      },
      {
        check: {
          ask: 'Mrs. Cole is a high fall risk. Which is the most useful single habit?',
          replies: [
            'Tell her sternly to stay in bed and not to move',
            'Offer the toilet on a schedule and keep the call light and walker in reach',
            'Put the bed rail up and leave her alone',
          ],
          right: 1,
          why: 'Many falls are trips to the bathroom. Meeting that need ahead of time removes the reason to get up alone. Telling someone not to move rarely works.',
        },
      },
      {
        say: 'Restraints are a last resort, not a fall policy. A restraint takes away movement, which can bruise skin, agitate a patient and cause its own injuries.',
        board: {
          title: 'Restraints: last resort',
          lines: [
            'Try everything else first: sitter, toilet schedule, calm talk',
            'Needs a provider’s order, for a limited time, and a reason',
            'Use the least restrictive kind. Check skin and circulation often',
            'Loosen and move limbs on schedule. Offer fluids and toileting',
            'Reassess often, and remove as soon as it is safe',
          ],
        },
      },
      { say: 'Now back to 0345. After a fall: make sure she is safe, check her, call for help, tell the provider and family, and then write the event report.' },
      { say: 'The facts of the fall go in her chart too. The event report itself is kept out of the chart.' },
      { say: "After any fall the order is the same: she comes first, the provider is told, and then the paperwork is written." },
      {
        say: 'An event report, or incident report, is how a hospital learns. It is kept apart from the chart, and its job is learning, not punishment.',
      },
      {
        check: {
          ask: 'You are writing the event report for the fall. Which sentence is best?',
          replies: [
            'Found on floor 0345. She stated, "I was going to the bathroom." Bed low, call light near',
            'The night nurse ignored the call light and let her fall',
            'The patient was stupid to get up alone',
          ],
          right: 0,
          why: 'It gives time, place, her words and the conditions. Blame and insults help no one, and they are not facts.',
        },
      },
      {
        code: {
          title: 'The fall report',
          kind: 'write',
          prompt: 'Write a short, factual event report for the fall. Give the time on the 24-hour clock, where she was found, her own words in quotes, what you checked, and who you told. No blame and no guesses.',
          starter: 'The patient fell because the night nurse was not watching her.',
          tests: [
            { name: '40–110 words', words: [40, 110] },
            { name: 'Time on the 24-hour clock', uses: '\\b([01]\\d|2[0-3]):?[0-5]\\d\\b' },
            { name: 'Her words in quotes', uses: '["“][^"”]{4,}["”]' },
            { name: 'What you checked', uses: 'vital signs|assessed|checked|pain|injur', flags: 'i' },
            { name: 'Who was told', uses: 'notified|provider|family|supervisor|charge nurse', flags: 'i' },
            { name: 'No blame', lacks: 'fault|stupid|careless|ignored|lazy|should have', flags: 'i' },
          ],
          hints: [
            'Open with the time and what you found: 0345: Patient found on the floor beside the bed.',
            'Add her words in quotation marks, then what you checked and what you saw.',
            'End with who you told. Leave out opinions about why it happened.',
          ],
          solution: '0345: Patient found sitting on the floor beside her bed, awake and alert. She stated, "I was going to the bathroom." Bed was in the low position with brakes on and the call light was within reach. Vital signs taken and within her usual range. No visible injury and she denies pain. After assessment, helped back to bed with a lift and two staff. Provider and charge nurse notified at 0400. Daughter called at 0415.',
          review: 'Look for time, place, her own words, objective findings and who was told. Blame, opinions about the staff and guesses about cause should all be absent.',
          after: 'Notice the report tells what happened, not who to blame. That is what lets the hospital fix the real cause, such as an unmet toileting need.',
        },
      },
      { note: { prompt: 'In your own words: why is an event report written without blame?', example: 'People hide mistakes if they are punished. A report that says what happened helps the hospital fix the system.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Predict the risk, set up the room, report the truth. Safety is built out of small habits and honest reports, not heroics.' },
    ],
    recap: [
      'Score fall risk on arrival and as things change. A high score calls for the whole bundle of precautions.',
      'Offer the toilet on a schedule, keep the bed low, the call light and walker in reach, and the path clear.',
      'Restraints are a last resort: an order, the least restrictive kind, a time limit and frequent checks.',
      'An event report says what happened, with the time and her words, and names no one as at fault.',
    ],
    words: [
      { term: 'fall risk', means: 'how likely a patient is to fall, scored with a tool such as the Morse Fall Scale' },
      { term: 'restraint', means: 'a device or hold that limits a person’s movement' },
      { term: 'event report', means: 'a record of an unexpected incident, used to improve safety' },
      { term: 'near miss', means: 'a mistake caught before it reached the patient' },
      { term: 'call light', means: 'the button a patient presses to call a nurse' },
    ],
    homework: {
      deed: 'Write a no-blame report of a small mix-up from your own week',
      how: '1. Pick a small mistake or near miss from your own life, such as a missed deadline, a wrong turn or a forgotten item. 2. Write it up as facts: time, place, what happened, what you did right away. 3. Add two sentences on what in the situation made it likely, not who to blame. 4. Add one change that would make it less likely next time.',
      link: 'https://www.ahrq.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs201-12',
    title: 'Teaching, privacy and your scope',
    minutes: 14,
    goals: [
      'Teach a patient with plain words and teach-back',
      'Protect private health information in daily work',
      'Say what a nurse can delegate and what must stay with the nurse',
    ],
    steps: [
      {
        say: 'Case: Mr. Alder goes home tomorrow and you must teach him incision care. Then a stranger phones the unit asking how he is. Both are your job.',
        board: {
          title: 'NURS 201 · Lesson 12: Teaching, privacy, scope',
          lines: [
            'Teach so the patient can do it, not just hear it',
            'Privacy: who may know what',
            'Scope: what you may do, and what you may hand off',
          ],
        },
      },
      { say: 'Teaching is a core nursing skill. A patient goes home with the wound, the pills and the warning signs, and he has to manage them without you.' },
      { say: "Think of the last time you left a doctor’s office and forgot half of what you heard. Your patients feel that too." },
      {
        say: 'People forget most of what they are told. The fix is to use plain words, a few key points, and to check that they got them.',
        board: {
          title: 'Teaching that sticks',
          lines: [
            'Pick the 2–3 most important points. Say them first',
            'Plain words: "stitches," not "sutures"; "swelling," not "edema"',
            'Show it, then let him do it while you watch',
            'Use teach-back: "Tell me how you will do it at home"',
            'Give it in writing, large print, and an interpreter if needed',
          ],
        },
      },
      { say: 'Teach-back is not a test of him. It is a test of you. If he cannot say it back, you explained it badly, so explain it another way.' },
      {
        check: {
          ask: 'You have taught Mr. Alder how to change his dressing. What is the best way to check he understood?',
          replies: [
            'Ask, "Do you understand?" and accept a yes',
            'Ask him to show you how he will change it and say what he will watch for',
            'Give him the leaflet and ask nothing',
          ],
          right: 1,
          why: 'People say yes to be polite. Asking him to show you proves understanding, and shows what to explain again.',
        },
      },
      { say: 'If a patient speaks another language, use a qualified medical interpreter, in person, by phone or video. Do not rely on a child or relative.' },
      { say: "Trust is what a patient gives you first, before any treatment works. Privacy is how you keep it." },
      {
        say: 'Now privacy. In the U.S., HIPAA is the law that protects health information. Rule of thumb: share only what is needed to give or arrange care.',
        board: {
          title: 'Privacy in daily work',
          lines: [
            'Look only at charts of patients you are caring for',
            'No names or details in elevators, hallways or social media',
            'Screens turned away. Log out. Never share a password',
            'Ask the patient who may get information about him',
            'Unsure about a request? Ask your charge nurse or privacy office',
          ],
        },
      },
      {
        check: {
          ask: 'A caller says she is Mr. Alder’s neighbor and asks how his surgery went. What is the best reply?',
          replies: [
            'Tell her he is doing fine, since she seems concerned',
            'Say you cannot share information, and offer to pass on her message',
            'Give a few details but not his diagnosis',
          ],
          right: 1,
          why: 'You cannot confirm that she is who she says or that he wants her told. Take a message, and let him decide.',
        },
      },
      { say: 'Snooping is a quiet way nurses lose jobs. Reading a coworker’s, a famous person’s or a neighbor’s chart, even from kindness, is a violation.' },
      {
        say: 'Last, scope. Each state’s nurse practice act sets what nurses may do. A registered nurse may delegate tasks, but not the judgment behind them.',
        board: {
          title: 'Delegation: the five rights',
          lines: [
            'Right task: it must be within the helper’s training',
            'Right circumstance: a stable patient, a clear task',
            'Right person: the helper is trained and competent for it',
            'Right direction: say what, how, and when to report back',
            'Right supervision: you check, and you stay responsible',
          ],
        },
      },
      {
        say: 'You may ask a trained assistant to take vitals on a stable patient or help with a bath. You may not hand off assessment, teaching or judgment.',
      },
      {
        check: {
          ask: 'Which task can a registered nurse delegate to a trained nursing assistant for a stable patient?',
          replies: [
            'Deciding whether a patient’s new chest pain is serious',
            'Teaching a new diabetic patient how to inject insulin',
            'Taking routine vital signs and helping with a bath, then reporting back any change',
          ],
          right: 2,
          why: 'Routine measurements and care for a stable patient fit within the helper’s training. Assessment and teaching new skills stay with the nurse.',
        },
      },
      {
        code: {
          title: 'A teach-back conversation',
          kind: 'write',
          prompt: 'Write a short conversation in which you teach Mr. Alder one thing about caring for his incision at home, then use teach-back. Write both lines: Nurse and Patient. Use plain words and name a warning sign to report.',
          starter: 'Nurse: Keep the sutured area free of contamination.',
          tests: [
            { name: '60–140 words', words: [60, 140] },
            { name: 'Has a Nurse line and a Patient line', uses: 'nurse:[\\s\\S]*patient:', flags: 'i' },
            { name: 'Asks for teach-back', uses: 'show me|tell me|in your own words|how will you', flags: 'i' },
            { name: 'Names a warning sign', uses: 'redness|fever|swelling|pus|drainage|bleeding|pain', flags: 'i' },
            { name: 'Plain words', lacks: 'sutured|contamination|edema|erythema|purulent', flags: 'i' },
          ],
          hints: [
            'Start with Nurse: and one plain instruction, such as keep the cut clean and dry and wash your hands first.',
            'Then ask for teach-back: Tell me in your own words how you will do that at home.',
            'Write Patient: and his answer, then add a warning sign to report, such as fever or spreading redness.',
          ],
          solution: 'Nurse: When you get home, keep your cut clean and dry, and wash your hands before you touch it. Nurse: Now tell me in your own words how you will do that tomorrow morning. Patient: I will wash my hands with soap, look at the cut, and keep it dry when I shower. Nurse: That is right. Call us if you see spreading redness, pus, or a fever. Patient: Redness, pus, or fever. I will call.',
          review: 'Look for a plain instruction, an invitation to teach back in his own words, the patient’s answer, and a clear warning sign. No technical words.',
          after: 'Notice that you changed nothing about the facts. You changed how they were said, and you checked he had them.',
        },
      },
      { note: { prompt: 'In your own words: what will you say to a caller who asks about a patient, and why?', example: '"I cannot share information, but I can take a message." I cannot confirm who is asking or what he wants known.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Teach in plain words and check, guard privacy as you guard the patient, and stay inside your scope. Those are the habits that keep trust.' },
    ],
    recap: [
      'Teach two or three key points in plain words, show them, and use teach-back until the patient can say it in his own words.',
      'Use a qualified interpreter for a patient who speaks another language, not a family member.',
      'Share health information only with people who need it for care, and never look at charts you have no reason to see.',
      'A nurse may delegate tasks to trained helpers using the five rights, but never the assessment or judgment.',
    ],
    words: [
      { term: 'teach-back', means: 'asking the patient to explain or show what was taught, in his own words' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of health information' },
      { term: 'scope of practice', means: 'what a licensed professional may do under the law' },
      { term: 'delegation', means: 'handing a task to a trained helper while staying responsible for the result' },
      { term: 'interpreter', means: 'a trained person who translates between a patient and staff' },
    ],
    homework: {
      deed: 'Teach someone a simple skill with teach-back and record it',
      how: '1. Choose one simple health skill that is safe, such as washing hands properly or using a thermometer. 2. Teach it to a friend or family member in two or three plain points, with a demonstration. 3. Ask them to teach it back, and write what they got right and what you had to explain again. 4. Keep the page and write one thing you will say differently next time.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs201-13',
    title: 'Project: plan your Family Care Binder',
    minutes: 14,
    goals: [
      'Say what the project is for and who will use it',
      'Choose its three parts and set a plan for collecting readings',
      'Set it up so privacy and safety are built in from the start',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will build a Family Care Binder: a small record that helps a household stay safe and notice change.',
        board: {
          title: 'NURS 201 · Lesson 13: Plan your Family Care Binder',
          lines: [
            'Part 1: a baseline log of vital signs for willing people',
            'Part 2: a walk-through check of home fall hazards',
            'Part 3: an emergency information sheet',
            'You plan it today, build it, check it, then show it',
          ],
        },
      },
      { say: 'Why this one? Because it uses what you have learned: vital signs, safe moves, clear records and teaching. And it is useful long after the class ends.' },
      { say: 'It is honest work. You are not diagnosing or treating anyone. You are building a record so real clinicians get better information when it matters.' },
      { say: "Think of the person you most want safe at home. Keep that person in mind. A project with a real face is easier to finish." },
      {
        say: 'Start with purpose and users. A record with no reader is just paper. Write who will use this, and for what.',
        board: {
          title: 'Plan before you build',
          lines: [
            'Who is it for? Names, ages, who agreed to take part',
            'What will it help with? Noticing change, calling for help',
            'Who will read it? You, family, a visiting nurse or doctor',
            'Where will it live? A binder, or a locked file or phone',
            'How will you know it worked? Write a goal with numbers',
          ],
        },
      },
      { say: 'Ask first. Anyone whose health information goes in the binder must agree, and they decide who sees it. Even with family, consent comes first.' },
      {
        check: {
          ask: 'You want to include your grandmother’s medicine list in the binder. What do you do first?',
          replies: [
            'Copy the labels from her cabinet while she is out',
            'Ask her, explain why, and let her decide what goes in and who sees it',
            'Put it in a shared online folder so everyone can reach it',
          ],
          right: 1,
          why: 'It is her information. Asking respects her, builds trust, and teaches the habit you will need all your career.',
        },
      },
      { say: "Keep it small. A binder of three honest pages beats a thick one that is half empty." },
      {
        say: 'Now the baseline log. Baseline means what is normal for this person. You get it by measuring the same way, at the same time, several days in a row.',
        board: {
          title: 'Part 1: Baseline vitals log',
          lines: [
            'Same time each day, after 5 minutes of quiet rest',
            'Same arm, same position, same device',
            'Record: date, time, pulse, breathing, pressure if you can',
            'Note the conditions: after coffee, after a walk, poor sleep',
            'Five days or more, twice a day if you can',
          ],
        },
      },
      {
        solve: {
          title: 'How many sets?',
          prompt: 'You plan to take readings twice a day, for 5 days, on 2 willing people. How many full sets of readings is that in all?',
          answer: 20,
          hints: ['Readings per person: 2 a day times 5 days.', 'Then multiply by the 2 people.'],
          solution: '2 per day × 5 days = 10 sets per person. 10 × 2 people = 20 sets.',
          after: 'Twenty is plenty to see a pattern, and not so many that you will give up. A plan you can keep beats one you cannot.',
        },
      },
      { say: 'Parts two and three are simpler. The walk-through finds trip hazards, and the emergency sheet puts the facts a stranger would need in one place.' },
      { say: "The home walk-through is the easiest part. It costs nothing, and the fixes can prevent a fall that a hospital would otherwise treat." },
      {
        say: 'Here is what belongs on the emergency sheet. Think of a paramedic reading it at the door with a patient who cannot speak.',
        board: {
          title: 'Part 3: Emergency information sheet',
          lines: [
            'Name, date of birth, address, language spoken',
            'Allergies, and conditions the person has told you about',
            'Medicines exactly as the labels read, and pharmacy number',
            'Doctor and emergency contacts, with phone numbers',
            'Insurance details, and any written wishes they choose to share',
          ],
        },
      },
      {
        check: {
          ask: 'Which item on the emergency sheet could change what a paramedic does within seconds?',
          replies: [
            'The person’s favorite foods',
            'Allergies, current medicines and known conditions',
            'The color of the front door',
          ],
          right: 1,
          why: 'A known allergy or a blood thinner can change treatment at once. Keep the sheet short enough to read in ten seconds.',
        },
      },
      { say: 'One more choice: put when to call for help on the cover. Chest pain, trouble breathing, fainting, stroke signs or heavy bleeding means call 911.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write a short plan for your binder. Say who it is for and that they agreed, what its three parts are, how long you will collect readings and how often, and one goal with a number.',
          starter: 'I will make a health binder.',
          tests: [
            { name: '50–140 words', words: [50, 140] },
            { name: 'Says who agreed', uses: 'agree|permission|consent|asked', flags: 'i' },
            { name: 'Names the log, the safety walk-through and the emergency sheet', uses: 'log[\\s\\S]*(walk|hazard|safety)[\\s\\S]*emergency|emergency[\\s\\S]*(walk|hazard|safety)[\\s\\S]*log|(walk|hazard|safety)[\\s\\S]*log[\\s\\S]*emergency', flags: 'i' },
            { name: 'Gives a number of days', uses: '\\b(\\d+|five|six|seven|ten|three|four)\\s+(days|day)\\b', flags: 'i' },
            { name: 'Gives a goal with a number', uses: 'goal|aim|by\\s+\\w+day|complete[\\s\\S]*\\d', flags: 'i' },
            { name: 'Mentions privacy', uses: 'privacy|private|lock|share|only', flags: 'i' },
          ],
          hints: [
            'Open with who it is for and that they agreed: I asked my mother and brother and both agreed.',
            'List the three parts: a vital-signs log, a home fall-hazard walk-through and an emergency sheet.',
            'Add how many days and times a day you will take readings, one goal with a number, and how you will keep it private.',
          ],
          solution: 'I will build a Family Care Binder for my mother and my brother. I asked both and they agreed to take part, and they decide who may see it. It has three parts: a vital-signs log, a home safety walk-through of each room, and an emergency information sheet. I will take readings twice a day for five days after five minutes of rest. My goal is to finish all three parts by Sunday with every reading dated and timed. The binder stays at home in a drawer, and I will share it only with them and their doctors.',
          review: 'Look for consent, the three parts, a clear plan with days and times, a goal with a number and a word on privacy.',
          after: 'That plan is small enough to finish. Good projects start small and get done.',
        },
      },
      { note: { prompt: 'In your own words: who agreed to be in your binder, and how will you keep their information private?', example: 'My mother and I agreed. It stays in a drawer and only we two see it.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have a purpose, a plan and permission. That is a good start. Next lesson you begin taking readings and filling in the pages.' },
    ],
    recap: [
      'A good project has a purpose, a reader and a goal with a number you can check.',
      'Get permission from everyone whose health information goes in the binder, and let them decide who sees it.',
      'A baseline comes from measuring the same way, at the same time, over several days.',
      'The emergency sheet holds allergies, medicines, conditions, doctors and contacts, short enough to read in seconds.',
    ],
    words: [
      { term: 'baseline', means: 'what is normal for a particular person, found by repeated measuring' },
      { term: 'consent', means: 'a person’s clear agreement, given freely, to take part or share' },
      { term: 'emergency information sheet', means: 'one page of key facts a responder would need' },
      { term: 'scope', means: 'what a project will and will not cover' },
    ],
    homework: {
      deed: 'Ask permission and write your one-page binder plan',
      how: '1. Choose one or two people who live with you or a close relative, or choose yourself. 2. Ask each if they will take part and explain the three parts and who will see it. 3. Write your plan: who, the three parts, days and times for readings, one goal with a number, and where it will be kept. 4. Save the plan. If anyone says no, respect that and choose someone else, or yourself.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs201-14',
    title: 'Project: take the readings and build the pages',
    minutes: 14,
    goals: [
      'Take repeatable readings and record them with their conditions',
      'Work out an average and know when to stop interpreting',
      'Complete the safety walk-through and the emergency sheet',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You take the readings, make the pages and keep honest notes. Remember the line: you record, you do not diagnose.',
        board: {
          title: 'NURS 201 · Lesson 14: Build the pages',
          lines: [
            'Readings: same time, same way, noted conditions',
            'Average the readings to find a baseline',
            'Walk each room and list hazards',
            'Fill the emergency sheet from the real labels',
          ],
        },
      },
      { say: 'Good data is boring in the best way. Same chair, same arm, same time, and the same five minutes of quiet first.' },
      { say: "Pick a time you can keep, such as before breakfast, so the readings become part of the day." },
      {
        say: 'Here is your routine for each sitting. Keep the card next to your log. Doing it the same way every time is what makes the numbers comparable.',
        board: {
          title: 'Each sitting',
          lines: [
            'Clean your hands. Explain what you are doing',
            'Sit quietly for five minutes, feet flat, arm at heart level',
            'Pulse for 30 seconds ×2, then breathing, without telling them',
            'With a cuff: bare arm, right size, two readings a minute apart',
            'Write it down at once, with the time and the conditions',
          ],
        },
      },
      { say: 'Write what was true that morning. Coffee, a hurried walk, a poor night’s sleep or a cold hand all explain a number. Without notes it is a mystery.' },
      {
        check: {
          ask: 'Your brother’s pulse is 92 one morning, higher than other days. He ran for the bus. What is the best thing to chart?',
          replies: [
            'Pulse 92. Nothing else',
            'Pulse 92, taken right after running for the bus, with a note to repeat after rest',
            'Delete it because it does not match the others',
          ],
          right: 1,
          why: 'The number is real and the condition explains it. Keeping both, and repeating at rest, keeps the record honest. Deleting readings you dislike ruins a log.',
        },
      },
      { say: "Resist the urge to look at one number and decide what it means. One reading is a single frame of a long film." },
      {
        say: 'After several days, find the average. A baseline is not any single reading. It is where the readings usually sit.',
        board: {
          title: 'Average, range and honest limits',
          lines: [
            'Average = total of the readings ÷ how many there are',
            'Range = highest minus lowest',
            'A baseline is a rough guide, not a diagnosis',
            'Do not tell anyone they have a condition from your log',
            'Share a worrying pattern with their doctor, nurse or pharmacist',
          ],
        },
      },
      {
        solve: {
          title: 'Resting pulse baseline',
          prompt: 'Resting pulse over five mornings: 68, 72, 70, 74 and 66. What is the average, in beats per minute?',
          answer: 70,
          unit: 'beats per minute',
          hints: ['Add the five readings.', '68 + 72 + 70 + 74 + 66 = 350. Divide by 5.'],
          solution: '68 + 72 + 70 + 74 + 66 = 350. 350 ÷ 5 = 70 beats per minute.',
          after: 'Seventy is this person’s resting pulse. A morning at 92 stands out against it, and the note about the bus explains it.',
        },
      },
      { say: 'Now an important line. You record, you do not diagnose. Do not tell anyone a number means they are ill or fine, and never suggest medicines.' },
      {
        check: {
          ask: 'Your mother’s pressure has read higher than 140/90 on three mornings. What should you do?',
          replies: [
            'Tell her she has hypertension and should change her medicine',
            'Share the log with her doctor or nurse and let them interpret it',
            'Stop measuring so she does not worry',
          ],
          right: 1,
          why: 'Share the log with a clinician, who can judge it. You cannot diagnose or advise on medicines. 180/120 or higher, or chest pain or confusion, is a 911 call.',
        },
      },
      { say: "Before you do it at home, rehearse here. Mistakes made in practice cost nothing." },
      {
        lab: {
          title: 'Practice a baseline sitting',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder will stand in for your family member. Do one full sitting the way you will at home, and catch the mistakes.',
          steps: [
            { do: 'Seat him and rest him for five minutes', see: 'He sits with his back supported and feet flat, and the room is quiet. The clock on the wall reads 0735.' },
            {
              do: 'Take his pulse and breathing',
              ask: 'You count 35 beats and 8 breaths in 30 seconds each. What do you record?',
              replies: ['Pulse 35, breaths 8', 'Pulse 70, breaths 16', 'Pulse 105, breaths 24'],
              right: 1,
              why: 'A regular rhythm counted for 30 seconds is doubled: 35 × 2 = 70 and 8 × 2 = 16.',
            },
            {
              do: 'Spot the mistake in the setup',
              ask: 'His arm hangs by his side while you read his pressure. What is wrong?',
              replies: [
                'Nothing. Arm position does not matter',
                'The arm should rest supported at heart level, or the reading will be off',
                'He should stand during the reading',
              ],
              right: 1,
              why: 'An arm hanging below the heart reads falsely high. Support the arm at heart level and take it again.',
            },
            { do: 'Write the entry', see: 'You write: "0735, seated after 5 min rest, pulse 70 regular, breaths 16, no coffee yet, slept 7 hours." That is a log line anyone could use.' },
          ],
          record: 'Write your own log line in the same style.',
          after: 'Notice how much the note adds. Data with its conditions is worth ten times more than data without.',
        },
      },
      {
        say: 'Part two: the safety walk. In each room, look as if you were an older person with a walker. Note what you see, then fix only what is safe and easy.',
        board: {
          title: 'Part 2: Home safety walk',
          lines: [
            'Floors: loose rugs, cords, clutter, wet spots',
            'Light: night lights on the way to the bathroom',
            'Bathroom: non-slip mat, grab bar if needed (a pro installs it)',
            'Stairs: both rails, light on both ends, nothing on the steps',
            'Do not climb ladders or move heavy furniture',
          ],
        },
      },
      { say: 'For the emergency sheet, copy details from real sources: labels, cards and the person themselves. Never fill in from memory or guess.' },
      { note: { prompt: 'Write the three habits that make your readings trustworthy.', example: 'Same time, same arm after rest, and I write the conditions down at once.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Measure the same way, write the conditions, find the average, and stay in your lane. Your log will be better than most.' },
    ],
    recap: [
      'Take readings the same way each time, after rest, and write down the conditions that might change them.',
      'A baseline is the average of several readings, with the range, and not any single number.',
      'You record and share. You do not diagnose, and you do not advise on medicines.',
      'Walk each room for hazards, fix only what is safe and easy, and copy emergency details from real labels.',
    ],
    words: [
      { term: 'average', means: 'the total of the readings divided by how many there are' },
      { term: 'range', means: 'the highest reading minus the lowest' },
      { term: 'conditions', means: 'what was true at the time, such as rest, coffee or poor sleep' },
      { term: 'hazard', means: 'something in the environment that could cause an injury' },
    ],
    homework: {
      deed: 'Take your readings in real life and fill in the three pages',
      how: '1. Follow your plan from last lesson and take at least five days of readings, with times and conditions. 2. Walk each room with the hazard list and fix at least two easy things. 3. Fill in the emergency sheet from real labels and cards, with permission. 4. Work out the average pulse. If a reading is worrying, share it with a clinician. Chest pain, trouble breathing or fainting means call 911.',
      link: 'https://www.cdc.gov/falls/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs201-15',
    title: 'Project: check, correct and improve',
    minutes: 14,
    goals: [
      'Audit your own log for gaps, errors and surprises',
      'Check your device and your method',
      'Fix what you find and get a real person to review it',
    ],
    steps: [
      {
        say: 'Good nurses check their own work before anyone else does. Today you audit the binder like a charge nurse would, and fix what you find.',
        board: {
          title: 'NURS 201 · Lesson 15: Check and improve',
          lines: [
            'Audit the log: gaps, outliers, missing conditions',
            'Check the device and the method',
            'Fix it and note what you changed',
            'Ask a real person to review it',
          ],
        },
      },
      { say: 'An audit is not a punishment. It is a quick, honest look to ask what is missing and what could be wrong. Every hospital runs them.' },
      { say: "The most common problem is not a wrong number. It is a missing note, such as the time, the arm or what happened that morning." },
      {
        say: 'Use a checklist. Read your log from the first line, and test each entry against these questions.',
        board: {
          title: 'Audit checklist for the log',
          lines: [
            'Does every line have a date, a time and the units?',
            'Are the conditions written down, or does a number stand alone?',
            'Are there gaps? Missed days? Why?',
            'Is any reading far from the rest, and is it explained?',
            'Was the same method used each time?',
          ],
        },
      },
      {
        check: {
          ask: 'One log line says only "BP 150." What is missing that matters most?',
          replies: [
            'The color of the pen',
            'The diastolic number, the time, the arm, the position and the conditions',
            'Nothing. One number is enough',
          ],
          right: 1,
          why: 'A pressure has two numbers, and the time, arm, position and conditions say whether it is comparable. A single bare number is almost useless.',
        },
      },
      { say: "Take a pencil and circle anything you cannot explain. You will not find many, but each deserves a look." },
      {
        say: 'Outliers need a second look. An outlier is a reading far from the rest. It might be real, a result of conditions or a method error.',
        board: {
          title: 'Outliers: three possible causes',
          lines: [
            'Real: the person’s pressure truly rose that day',
            'Conditions: coffee, stairs, stress, a full bladder',
            'Method: wrong cuff, arm low, talking, a slip of the pen',
            'Find out which, and write it in the log',
          ],
        },
      },
      {
        solve: {
          title: 'The spread of the pressures',
          prompt: 'Five systolic pressures: 118, 120, 150, 121 and 119. What is the range, the highest minus the lowest?',
          answer: 32,
          unit: 'mmHg',
          hints: ['Find the highest and the lowest.', 'Highest 150, lowest 118. Subtract.'],
          solution: '150 − 118 = 32 mmHg. The 150 stands far from the other four, which sit between 118 and 121.',
          after: 'A single reading that far from its neighbors needs a note. Check what happened that day, and repeat it after rest.',
        },
      },
      { say: "Once the numbers pass, ask what would make a stranger trust this log, then add that." },
      { say: 'Next, the device. Home cuffs vary. A good one is validated, fits the arm and is checked against a clinic’s machine now and then.' },
      {
        check: {
          ask: 'One reading in your log is far from the others and has no note. What is the best step?',
          replies: [
            'Delete it quietly',
            'Look for what happened that day, repeat the reading after rest, and note what you find',
            'Average it in without a second look',
          ],
          right: 1,
          why: 'An outlier may be real, caused by conditions, or a method error. Find out which, repeat it after rest, and write the answer in the log.',
        },
      },
      {
        say: 'Check the method as well. Many log errors come from habits, not machines, and they can be fixed once you spot them.',
        board: {
          title: 'Common errors to look for',
          lines: [
            'Wrong cuff size, or cuff over clothing',
            'Arm below the heart, or the back unsupported',
            'Talking, a full bladder or a recent coffee',
            'Counting the pulse for less time than the rhythm needs',
            'Writing the number later, from memory',
          ],
        },
      },
      {
        lab: {
          title: 'Audit a sample log',
          at: 0,
          intro: 'Come to the demonstration table. Here is a log from another student with mistakes in it. Audit it as you would your own.',
          steps: [
            { do: 'Read the first line', see: 'It says: "Tues, pulse 72, BP 120/80." There is no time, no arm, no conditions and no units on the pulse.' },
            {
              do: 'Judge the first line',
              ask: 'What is the main fix?',
              replies: [
                'Add the time, the arm, the position, the units and the conditions',
                'Round the numbers off',
                'Erase it and start again',
              ],
              right: 0,
              why: 'The numbers may be fine. The missing context is what makes them unusable. Add what you can, and mark what you cannot recall as unknown, never invented.',
            },
            { do: 'Read the fourth line', see: 'It says: "Fri 0710, pulse 118, after the stairs, repeated 0720 at rest: 76." Good note. The stairs explain it and the repeat confirms it.' },
            {
              do: 'Decide about a missing day',
              ask: 'There is no entry for Saturday and the writer cannot remember it. What is the best fix?',
              replies: [
                'Make up a reading near the average',
                'Leave a note: "Saturday, no reading taken," and move on',
                'Copy Friday’s numbers',
              ],
              right: 1,
              why: 'An honest gap is better than a made-up number. Invented data ruins a record and the trust that goes with it.',
            },
          ],
          record: 'In your own words: what is the worst mistake in a record, and why?',
          after: 'Notice that you fixed the log without inventing anything. Honest gaps and clear notes are the mark of a careful record.',
        },
      },
      { say: 'Now improve it. Pick the two weakest parts of your binder and fix them: a missing note, a hazard you skipped, a phone number that was out of date.' },
      {
        explain: {
          ask: 'In your own words: why is it better to leave a gap in a log than to fill it with a number you guess?',
          look: ['honest', 'trust', 'record', 'guess', 'invented'],
          model: 'A guessed number looks real and can mislead the next person who reads the record. A gap is honest. People can work with a known gap, but they cannot work with a false number.',
        },
      },
      { say: 'Finally, get a real review. Ask a nurse, pharmacist or your doctor’s office to glance at the layout, without private data you have not cleared.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Audit, correct, ask for another pair of eyes. A binder that has been checked is worth much more than one that has not.' },
    ],
    recap: [
      'Audit with a checklist: date, time, units, conditions, gaps, outliers and one consistent method.',
      'A range is the highest minus the lowest, and an outlier needs a note and usually a repeat after rest.',
      'Fix what you find, but never invent data. An honest gap beats a made-up number.',
      'Ask a real nurse, pharmacist or clinic to review the layout, with the permission of everyone in it.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of a record against a list of questions' },
      { term: 'outlier', means: 'a reading far from the others' },
      { term: 'validated device', means: 'a monitor tested and shown to be accurate against a standard' },
      { term: 'unknown', means: 'what you write when you cannot recall something, rather than guessing' },
    ],
    homework: {
      deed: 'Audit your binder and fix its two weakest parts',
      how: '1. Read your log line by line with the audit checklist and mark every gap, missing note and odd number. 2. Repeat any odd reading after five minutes of rest. 3. Fix the two weakest parts, and write one line saying what you changed and why. 4. If you can, bring your cuff to a clinic or pharmacy visit and ask if they can compare it, or ask a nurse you know to look at the layout.',
      link: 'https://www.cdc.gov/high-blood-pressure/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs201-16',
    title: 'Project: finish it, show it, and what comes next',
    minutes: 14,
    goals: [
      'Assemble the binder with a clear cover and a privacy plan',
      'Describe the project truthfully on a résumé and in an interview',
      'Choose the next steps toward a nursing career',
    ],
    steps: [
      {
        say: 'Last lesson of the course. You finish the binder, learn to describe it truthfully, and look at what comes next on the road to nursing.',
        board: {
          title: 'NURS 201 · Lesson 16: Finish, show, and what is next',
          lines: [
            'Assemble: cover, three parts, privacy',
            'Show it: a résumé line and a short story',
            'Next: classes, certifications, experience',
          ],
        },
      },
      { say: 'A project is not finished until someone else can use it. Put yourself in a stranger’s shoes. Can they open it and know what to do?' },
      { say: "Check your work against the reader. A tired stranger at midnight should be able to use any page without help." },
      {
        say: 'Here is the order of the binder. The most urgent page goes first, because in an emergency no one reads past the first page.',
        board: {
          title: 'Assemble the binder',
          lines: [
            'Cover: purpose, date, and when to call 911',
            'Emergency information sheet, one page per person',
            'Baseline vitals log with the average and the date range',
            'Home safety walk-through and what was fixed',
            'Last page: privacy note and who agreed',
          ],
        },
      },
      { say: 'Put a plain note on the cover: this is a family record, not medical advice. It does not replace a doctor, and an emergency means calling 911.' },
      {
        check: {
          ask: 'Where should the emergency information sheet go in the binder?',
          replies: [
            'At the back, after everything else',
            'At the front, right after the cover, where a responder will see it first',
            'Nowhere. Keep it in your head',
          ],
          right: 1,
          why: 'In an emergency, speed matters. Put the page a responder needs where they will find it without searching.',
        },
      },
      {
        say: 'Now privacy. Keep it where the household can reach it, not strangers. Never post pages online or photograph others’ information without permission.',
      },
      { say: "There is a temptation to make a project sound bigger. Resist it. Real and specific is more impressive than inflated." },
      {
        say: 'Next, show it truthfully. A résumé line should say what you did, in numbers, and make no claim you cannot back up. You are not a nurse yet.',
        board: {
          title: 'A truthful résumé line',
          lines: [
            'Start with a verb: built, logged, designed, completed',
            'Say what: a household health and safety record',
            'Add numbers: people, days, readings, hazards fixed',
            'Say nothing like "provided medical care" or "monitored patients"',
            'Be ready to explain every word in an interview',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is truthful and strong?',
          replies: [
            'Provided nursing care to family members and monitored their health',
            'Built a home safety binder: logged vitals for 2 relatives over 5 days, fixed 4 hazards',
            'Hard worker with excellent health skills',
          ],
          right: 1,
          why: 'It says what you really did and gives numbers. The first claims care you were not licensed to give, and the third says nothing checkable.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines about your Family Care Binder. Start with an action verb, use at least two numbers, and make no claim of giving medical care.',
          starter: 'Responsible for the health of my family.',
          tests: [
            { name: '18–60 words', words: [18, 60] },
            { name: 'Begins with an action verb', uses: '^\\s*[•\\-]?\\s*(built|created|designed|logged|completed|organized|assembled|recorded|developed)', flags: 'i' },
            { name: 'Has at least two numbers', count: '\\b\\d+\\b', min: 2 },
            { name: 'Mentions vital signs, safety or emergency', uses: 'vital|safety|hazard|emergency', flags: 'i' },
            { name: 'No claim of giving care', lacks: 'provided (nursing|medical)|treated|diagnosed|monitored patients|responsible for', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Built or Logged.',
            'Add numbers: how many people, how many days, how many readings or hazards.',
            'Name the parts, such as vital signs, a home safety check and an emergency sheet, and stop there.',
          ],
          solution: 'Built a household health and safety binder: logged vital signs for 2 relatives over 5 days (20 readings), completed a room-by-room home hazard check with 4 fixes, and wrote an emergency information sheet for each person.',
          review: 'Look for a verb start, real numbers, the real parts of the project and no claim of medical care.',
          after: 'Truthful and specific beats impressive and vague. An interviewer can ask about every number and you can answer.',
        },
      },
      {
        say: 'In an interview, tell it as a short story. Use four beats: the situation, the task you set, what you did, and what you learned.',
        board: {
          title: 'A 60-second story',
          lines: [
            'Situation: why you started it',
            'Task: what you set out to do',
            'Action: what you did, with a number',
            'Result and lesson: what changed and what you learned',
          ],
        },
      },
      {
        say: 'Now the road ahead. Some nursing students work as nursing assistants first, since it builds the same skills and gives patient contact.',
      },
      {
        explain: {
          ask: 'In your own words: what is one thing from this project you could say honestly in a nursing school interview, and what did it teach you?',
          look: ['readings', 'safety', 'consent', 'record', 'learned'],
          model: 'I built a family safety binder, with permission, and logged readings for five days. I learned that notes about conditions matter as much as numbers, and that a record is only useful if it is honest and clear.',
        },
      },
      { say: 'Check your own state. Rules for nursing assistants, CPR and nursing programs vary, so look at your state board and the schools you like.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next steps: a CPR class, perhaps a nursing assistant course, then NURS 202, Health Assessment, where you learn to examine a patient. You have a start.' },
    ],
    recap: [
      'Assemble the binder with a cover, the emergency sheet first, the log, the safety walk and a privacy note.',
      'Write résumé lines that start with a verb, carry real numbers and never claim care you were not licensed to give.',
      'Tell the project as a short story: situation, task, action and result, with a lesson learned.',
      'Next steps: CPR training, a nursing assistant course if your state offers one, and NURS 202, Health Assessment.',
    ],
    words: [
      { term: 'CPR', means: 'cardiopulmonary resuscitation, a lifesaving skill taught in short classes' },
      { term: 'nursing assistant', means: 'a trained helper who gives basic care under a nurse; training and names vary by state' },
      { term: 'résumé', means: 'a one-page summary of your education, skills and experience' },
      { term: 'portfolio', means: 'a collection of work you can show to others' },
    ],
    homework: {
      deed: 'Finish the binder and write your résumé line and 60-second story',
      how: '1. Assemble the binder in the order from the board and put a plain cover note on it. 2. Write one or two truthful résumé lines with numbers. 3. Write and say aloud a 60-second story: situation, task, action, result. 4. Look up a local CPR class or your state’s nursing assistant requirements and note one next step with a date.',
      link: 'https://www.redcross.org/take-a-class',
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
  {
    ask: 'A patient is chatting comfortably, but the finger probe reads SpO₂ 82% and her hand is icy. What is the best first step?',
    replies: [
      'Chart 82% and move on, because she looks fine',
      'Warm the hand, reseat the probe, check the waveform and her breathing, then recheck',
      'Start the highest oxygen flow without looking at her',
      'Wait for the next scheduled vital signs',
    ],
    right: 1,
    why: 'Cold fingers often give false lows, so check the method. Look at the patient too. If she were struggling to breathe, you would act and call for help first.',
  },
  {
    ask: 'A patient’s blood pressure is 90/50. Using MAP = (systolic + 2 × diastolic) ÷ 3, what is the MAP and how does it compare with a common goal of 65?',
    replies: [
      'About 63 mmHg, just under the goal, so report it',
      'About 83 mmHg, well above the goal',
      'About 70 mmHg, exactly at the goal',
      'About 45 mmHg, which cannot be calculated',
    ],
    right: 0,
    why: '(90 + 2 × 50) ÷ 3 = 190 ÷ 3 ≈ 63. That is below 65, so it needs a recheck and a report according to the unit’s rules.',
  },
  {
    ask: 'A patient wearing a gait belt suddenly goes weak at the knees while standing. What should you do?',
    replies: [
      'Grab his arms and hold him upright',
      'Let go and step back to protect yourself',
      'Hold the belt, bring him close, lower him along your leg and call for help',
      'Pull him back onto the bed in one motion',
    ],
    right: 2,
    why: 'Trying to hold the full weight injures both of you. A controlled slide to the floor with the head protected is safest.',
  },
  {
    ask: 'A patient scores sensory perception 2, moisture 2, activity 2, mobility 2, nutrition 2 and friction and shear 1 on the Braden scale. What is the total and risk?',
    replies: [
      'Total 11, mild risk',
      'Total 9, no risk',
      'Total 21, no risk',
      'Total 11, high risk',
    ],
    right: 3,
    why: '2 + 2 + 2 + 2 + 2 + 1 = 11. A total of 10–12 is high risk, which calls for turns, a pressure-relieving surface and skin checks.',
  },
  {
    ask: 'Mrs. Cole has C. diff. What do you do with your hands when you leave her room?',
    replies: [
      'Remove gloves and gown, then rub with alcohol sanitizer',
      'Remove gloves and gown, then wash with soap and water',
      'Keep the gloves on so the germs stay covered',
      'Nothing, since gloves already protected you',
    ],
    right: 1,
    why: 'C. diff spores survive alcohol rub, so after gear comes off you scrub with soap and water.',
  },
  {
    ask: 'You call a provider about a patient whose pulse is rising and pressure falling. Which opening line is best SBAR practice?',
    replies: [
      'Hi, are you busy? I have a patient and I am not sure what to do',
      'He looks bad, please come as soon as you can',
      'Sam, 4 West. Mr. Alder’s pulse is 108 and pressure 98/60, down from 72 and 130/80. I fear bleeding',
      'Mr. Alder had surgery two days ago and is allergic to penicillin',
    ],
    right: 2,
    why: 'It names who you are, the patient, the numbers, the change and the worry in a few seconds. The others bury the problem or give nothing to act on.',
  },
  {
    ask: 'Measles spreads through the air and can linger in a room. Which precautions does a nurse use?',
    replies: [
      'Standard precautions only',
      'Gown and gloves',
      'A surgical mask and gloves',
      'A fit-tested N95 respirator and a negative-pressure room',
    ],
    right: 3,
    why: 'Germs that float in air need airborne precautions: a fit-tested N95 and a negative-pressure room. A surgical mask is for droplet spread.',
  },
  {
    ask: 'A caller says she is a patient’s neighbor and asks how his surgery went. What is the best reply?',
    replies: [
      'Say he is doing well, since she is clearly concerned',
      'Give a few details but not his diagnosis',
      'Say you cannot share information and offer to pass on her message',
      'Ask her to describe him so you can confirm who he is',
    ],
    right: 2,
    why: 'You cannot confirm who she is or that he wants her told. Take a message and let him decide, which protects his privacy.',
  },
  {
    ask: 'In your Family Care Binder you want to log readings for your aunt. What comes before taking the first reading?',
    replies: [
      'Ask her, explain what you will record and who will see it, and let her decide',
      'Start quietly so she does not worry',
      'Post the plan online so everyone can help',
      'Take the readings while she is asleep',
    ],
    right: 0,
    why: 'It is her health information. Consent comes first, and she decides who may see it. That habit is the base of ethical care.',
  },
  {
    ask: 'One of five logged resting pulses is 118 after the writer ran up stairs, while the others are about 70. What is the best way to handle it?',
    replies: [
      'Delete it so the average looks cleaner',
      'Change it to 70 to match the rest',
      'Keep it with a note about the stairs and repeat the reading after rest',
      'Tell the person they have a heart problem',
    ],
    right: 2,
    why: 'The reading is real and the condition explains it. A note and a repeat keep the record honest. Deleting or changing data, or diagnosing, is wrong.',
  },
];
