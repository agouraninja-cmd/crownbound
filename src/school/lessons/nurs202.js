// NURS 202 — Health Assessment. Professor Meera Tiwari, the Nursing Ward (the
// Teaching Infirmary at Heartsease). The health history interview; the head-to-
// toe exam; the heart, lungs and abdomen; documenting and reporting findings
// with SBAR — how a nurse gathers information, as it is done in the U.S. today.
// Its stations: 0 the demonstration table (a penlight and a model face), 1 the
// patient bed (Mr. Alder, the mannequin), 2 the medication cart (where the chart
// and the latest vitals are kept). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs202-1',
    title: 'The health history interview',
    minutes: 14,
    goals: [
      'Open an interview well and ask open and closed questions in the right places',
      'Describe a symptom completely using OLDCARTS',
      'Cover the parts of a health history, including medicines and allergies',
    ],
    steps: [
      {
        say: 'Welcome to Health Assessment. Today you learn a tool that costs nothing and finds more than any machine: a good conversation.',
        board: {
          title: 'NURS 202 · Lesson 1: The health history',
          lines: [
            'The history points the exam where to look',
            'The parts of a history',
            'Describing a symptom: OLDCARTS',
            'Questions that open people up',
          ],
        },
      },
      { say: 'Experienced clinicians often say the history gets you most of the way to the answer. The exam then confirms it. Listen first.' },
      {
        say: 'A full health history has parts. You will not always do all of them, but you should know them, so you know what you left out.',
        board: {
          title: 'Parts of a health history',
          lines: [
            'Name, age and the chief complaint, in the patient’s words',
            'History of present illness (HPI): the story of this problem',
            'Past illnesses and surgeries · medicines · allergies',
            'Family history · social history (work, home, tobacco, alcohol)',
            'Review of systems: a head-to-toe list of other symptoms',
          ],
        },
      },
      { say: 'The chief complaint is why the patient came, in their own words: my chest feels tight. Not angina. Quote them. It is the title of the story.' },
      {
        say: 'To describe any symptom fully, use a checklist. OLDCARTS is one. It turns a vague pain into a clear picture you can chart and report.',
        board: {
          title: 'Describing a symptom: OLDCARTS',
          lines: [
            'Onset: when did it start? Sudden or gradual?',
            'Location · Duration · Character (sharp, dull, burning)',
            'Aggravating and relieving factors: worse or better with what?',
            'Radiation: does it spread? · Timing: constant, or on and off?',
            'Severity: 0 to 10. And what else goes with it?',
          ],
        },
      },
      {
        check: {
          ask: 'A patient says, my belly hurts. You ask, Is it a sharp pain? What is wrong with that question?',
          replies: [
            'It is a closed, leading question that suggests an answer',
            'Pain questions are not allowed',
            'You should have asked why it hurts',
          ],
          right: 0,
          why: 'It can be answered yes or no, and it puts the word sharp in his mouth. Try: Tell me about the pain. What does it feel like?',
        },
      },
      { say: 'Open questions invite a story: tell me about the pain. Closed questions get one fact: do you have allergies? Start open, then narrow with closed ones.' },
      { say: 'Avoid leading questions and why questions. Why did you not take your pills? sounds like blame. What gets in the way of taking them? gets the truth.' },
      {
        say: 'Some habits make people talk. Others make them stop. Here are the ones to practice until they are automatic.',
        board: {
          title: 'Good interviewing',
          lines: [
            'Introduce yourself, check two identifiers, ask what to call them',
            'Private place, eye level, look at them, not the screen',
            'Open questions first; closed ones to fill the gaps',
            'Silence is fine. Reflect back what you heard',
            'Use a qualified interpreter if the language differs',
          ],
        },
      },
      { say: 'Use a trained medical interpreter if a patient speaks another language. A relative may leave things out, or the patient may hold back.' },
      {
        check: {
          ask: 'Which question about medicines will get the most complete answer?',
          replies: [
            'Are you taking anything?',
            'You do not take any herbs, right?',
            'What medicines, vitamins, supplements or herbs do you take, even without a prescription?',
          ],
          right: 2,
          why: 'It names every category people forget. Over-the-counter drugs, vitamins and herbs can all interact with prescriptions. St. John’s wort, for example, changes how many drugs work.',
        },
      },
      { say: 'Alcohol, drugs, sex and mood come up in every history. Ask plainly, like allergies, and say why you ask and who will see the answers.' },
      { say: 'Begin every interview the same way: clean your hands, knock, say your name and role, and ask what the patient likes to be called.' },
      {
        lab: {
          title: 'Taking Mr. Alder’s history',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is today’s patient. Introduce yourself, sit down at his eye level, and begin.',
          steps: [
            { do: 'Sit, introduce yourself, ask what brought him in', see: 'You sit at his level. He says: My chest has been tight since last night. You write that, in his words, as the chief complaint.' },
            {
              do: 'Ask about onset',
              ask: 'Which is the best question to learn the onset?',
              replies: [
                'Is it a heart attack?',
                'Did you cause this by shoveling snow?',
                'When did you first notice it, and what were you doing?',
              ],
              right: 2,
              why: 'It is open, neutral and asks for the start and the circumstances. The others suggest a cause or ask him to diagnose himself.',
            },
            {
              do: 'Ask what makes it better or worse',
              ask: 'He says stairs make it worse and it eases when he rests. Which OLDCARTS parts is that?',
              replies: ['Location and radiation', 'Aggravating and relieving factors', 'Onset and duration'],
              right: 1,
              why: 'Stairs worsen it and rest relieves it: aggravating and relieving factors. Pain that comes with effort and eases with rest is worth reporting.',
            },
            { do: 'Ask about severity and spread', see: 'You ask him to rate it from 0 to 10. He says 6, and that it spreads to his left arm. You write: 6 of 10, radiating to the left arm.' },
            {
              do: 'Ask about medicines and allergies',
              ask: 'He lists lisinopril and a little aspirin. What do you still need?',
              replies: [
                'Nothing. He named them',
                'Only the name of his pharmacy',
                'Doses, how often he takes them, and any allergy and the reaction',
              ],
              right: 2,
              why: 'A drug name is not enough. You need the dose, how often, and for allergies, what happened: a rash is not the same as trouble breathing.',
            },
            { do: 'Summarize it back to him', see: 'You say: tight chest since last night, 6 of 10, worse on stairs, eased by rest, spreading to the left arm. He says: Yes, exactly. You tell the nurse in charge now: this pattern needs prompt attention.' },
          ],
          record: 'In your own words: which question taught you the most, and why?',
          after: 'You gathered the story of a possible heart problem without touching him. Listening finds things that machines miss.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you begin an interview with open questions, and when do you switch to closed ones?',
          look: ['open', 'story', 'closed', 'fact', 'detail'],
          model: 'Open questions let the patient tell the story in their own words and often reveal things you would not have asked about. Once you have the story, closed questions fill in specific facts such as doses, dates and allergies.',
        },
      },
      { pause: PAUSE },
      { say: 'Listen, ask open, fill in the gaps, and say it back. A good history is mostly patience.' },
    ],
    recap: [
      'A history includes the chief complaint in the patient’s words, the HPI, past history, medicines, allergies, family, social and a review of systems.',
      'OLDCARTS describes a symptom: onset, location, duration, character, aggravating and relieving factors, radiation, timing, severity.',
      'Start with open questions, then use closed ones to fill in facts. Avoid leading and why questions.',
      'Ask about every medicine, including over-the-counter drugs and herbs. Use a trained interpreter when needed.',
    ],
    words: [
      { term: 'chief complaint', means: 'the reason the patient came, recorded in their own words' },
      { term: 'HPI', means: 'history of present illness: the story of the current problem' },
      { term: 'OLDCARTS', means: 'a checklist for a symptom: onset, location, duration, character, aggravating/relieving, radiation, timing, severity' },
      { term: 'open question', means: 'a question that invites a story rather than yes or no' },
      { term: 'leading question', means: 'a question that suggests the answer you expect' },
      { term: 'review of systems', means: 'a head-to-toe list of questions about symptoms in each body system' },
    ],
    homework: {
      deed: 'Interview a family member about one health problem',
      how: 'With permission, ask a relative about a health issue they have had. Begin with an open question, then use OLDCARTS to describe it. Write down their words for the chief complaint, one open and one closed question you asked, and any medicines and allergies. Keep it private; it is practice, not a diagnosis.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs202-2',
    title: 'Head-to-toe physical exam',
    minutes: 14,
    goals: [
      'Name the four examination techniques and use them in a sensible order',
      'Check the pupils with PERRLA and grade pulses and edema',
      'Compare one side with the other and decide what to report',
    ],
    steps: [
      {
        say: 'Now the exam. A head-to-toe assessment takes about ten minutes once you know it. You will do it at the start of every shift on every patient.',
        board: {
          title: 'NURS 202 · Lesson 2: Head-to-toe',
          lines: [
            'Four techniques: inspect, palpate, percuss, listen',
            'The general survey comes first',
            'Head and neck, then down to the toes',
            'Compare left with right',
          ],
        },
      },
      { say: 'The purpose is not to find a disease. It is to learn what normal looks like for this patient, so you catch change early.' },
      {
        say: 'Four tools, used with your senses. The order changes only for the abdomen, as you will see in the next lesson.',
        board: {
          title: 'Four techniques',
          lines: [
            'Inspection: look, with good light',
            'Palpation: touch, for warmth, texture, tenderness, pulses',
            'Percussion: tap, and the sound tells what is beneath',
            'Auscultation: listen with a stethoscope',
            'Abdomen: inspect, listen, tap, then press',
          ],
        },
      },
      { say: 'Inspection begins at the door. Is he breathing easily? Alert? Does he look like someone who is sick? That first look is the general survey.' },
      { say: 'Then check the skin. A blue tint, cyanosis, can mean too little oxygen. A yellow tint, jaundice, often points to the liver.' },
      { say: 'Ask his name, where he is and the date. Alert and oriented to person, place and time is normal. A new change here is early news.' },
      {
        say: 'Head and neck. Take them in order, and compare both sides each time.',
        board: {
          title: 'Head and neck',
          lines: [
            'Eyes: PERRLA — pupils equal, round, react to light, accommodate',
            'Ears, nose, mouth: look; moist mucous membranes, no sores',
            'Neck: windpipe in the middle; no swollen lymph nodes',
            'Bulging neck veins with head up 45° may mean fluid overload',
          ],
        },
      },
      {
        check: {
          ask: 'A patient’s pupils were equal this morning. Now the right is 5 mm and the left is 2 mm. What do you do?',
          replies: [
            'Report a new unequal-pupil finding right away',
            'Chart it as normal. Pupils always differ',
            'Recheck at the next shift',
          ],
          right: 0,
          why: 'Some people have slightly unequal pupils all their life, but a new change is a warning, for example of pressure on the brain. Report it right away.',
        },
      },
      {
        lab: {
          title: 'Checking pupils with PERRLA',
          at: 0,
          intro: 'Come to the demonstration table. We have a penlight and a model face. Let us check pupils the way you will on a real patient.',
          steps: [
            { do: 'Dim the room and look at the pupils', see: 'In dim light both pupils are wide, black and round, and the same size, about 5 millimeters.' },
            { do: 'Shine the light into one eye from the side', see: 'The lit pupil shrinks quickly, to about 2 mm. The other pupil shrinks too, though you did not light it. That is the consensual response.' },
            {
              do: 'Move a finger toward his nose',
              ask: 'As the finger comes close, his eyes turn in and the pupils narrow. Which part of PERRLA is this?',
              replies: ['Equal', 'Round', 'Accommodation'],
              right: 2,
              why: 'Accommodation is the eyes adjusting for a near object: they turn inward and the pupils narrow. R and L are reactive to light. The last A is this.',
            },
            {
              do: 'Note an unexpected finding',
              ask: 'After a fall, one pupil is wide and does not react to light. What do you do?',
              replies: [
                'Chart it and recheck in four hours',
                'Call for help and report it immediately',
                'Assume it is normal for him',
              ],
              right: 1,
              why: 'A fixed, wide pupil after a head injury can mean pressure on the brain. That is an emergency, so call for help now.',
            },
          ],
          record: 'In your own words: what does each letter of PERRLA mean?',
          after: 'A penlight and thirty seconds. It is one of the cheapest and most useful checks in nursing.',
        },
      },
      { say: 'Nerves: have him squeeze your fingers and push his feet against your hands. Strength should match. New one-sided weakness is an emergency.' },
      {
        say: 'Now the limbs. Pulses and edema have simple scales. Using the scale is what turns a feeling into a chart entry.',
        board: {
          title: 'Extremities',
          lines: [
            'Pulse scale: 0 absent · 1+ weak · 2+ normal · 3+ bounding',
            'Capillary refill: color returns in about 2–3 seconds or less',
            'Edema: press 5 seconds. A dent that stays is pitting',
            'Pitting: 1+ slight (about 2 mm) up to 4+ (about 8 mm, slow)',
            'Strength and feeling: compare grips, pushes and touch',
          ],
        },
      },
      { say: 'Chest and abdomen get their own lesson next. Today the pattern matters: survey, vitals, skin, head, neck, limbs, nerves, in the same order each time.' },
      { say: 'Compare left to right on everything. Each patient brings their own control: the other side.' },
      {
        lab: {
          title: 'Mr. Alder’s legs',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder says his left leg feels puffy. Let us describe what we see in numbers and words.',
          steps: [
            { do: 'Compare both legs', see: 'The left calf and ankle are swollen, warm, tender and a little red. The right leg looks normal. Swelling on one side only is itself a clue.' },
            { do: 'Press your thumb over the shin for 5 seconds', see: 'When you let go, a dent about 4 mm deep stays and slowly fills in.' },
            {
              do: 'Grade the swelling',
              ask: 'A dent of about 2 mm that fills in quickly is graded as what?',
              replies: ['3+', '4+', '1+'],
              right: 2,
              why: 'About 2 mm and quick to fill is 1+. The dent you pressed, about 4 mm, is 2+. 3+ is about 6 mm, and 4+ about 8 mm and slow to fill.',
            },
            { do: 'Check pulses and capillary refill', see: 'Pulses at the top of both feet are strong, 2+. Pressing a toenail, color returns in about a second. Blood is reaching both feet.' },
            {
              do: 'Decide what to report',
              ask: 'One calf is swollen, warm and tender. The other is normal. What do you do?',
              replies: [
                'Massage the calf to ease it',
                'Report it promptly. One-sided calf swelling can be a blood clot',
                'Chart it as normal',
              ],
              right: 1,
              why: 'One-sided swelling, warmth and tenderness can be a deep vein clot. Never massage it, because a clot could break free. Report it now.',
            },
          ],
          record: 'Describe Mr. Alder’s legs in objective words, with at least one number.',
          after: 'Left against right, plus a number. That one habit turns a vague worry into something a provider can act on.',
        },
      },
      {
        check: {
          ask: 'In the survey, a patient is breathing fast, using his neck muscles and cannot finish a sentence. What first?',
          replies: [
            'Finish the head-to-toe in order first',
            'Stay, sit him up, check his SpO₂ and call for help',
            'Leave to get your equipment from the supply room',
          ],
          right: 1,
          why: 'Breathing comes first. A good exam order never beats a patient in trouble: stay, help, and call for help while you assess.',
        },
      },
      {
        solve: {
          title: 'Body mass index',
          prompt: 'A patient weighs 80 kg and is 1.75 m tall. BMI = weight in kg ÷ (height in m)². What is her BMI, to one decimal place?',
          answer: 26.1,
          tolerance: 0.1,
          hints: ['First square the height: 1.75 × 1.75.', '1.75² = 3.0625. Now divide 80 by 3.0625.'],
          solution: '1.75 × 1.75 = 3.0625. 80 ÷ 3.0625 = 26.1. On the usual chart 25–29.9 is overweight. BMI is a screening number, not a diagnosis.',
          after: 'A screening number only. The rest of the exam tells you what it means for her.',
        },
      },
      {
        note: {
          prompt: 'Write the order of your head-to-toe exam, and the one finding in each part that you would report at once.',
          example: 'Survey, vitals, skin, head and neck (new unequal pupils), chest, abdomen, legs (one-sided swelling), nerves (new weakness).',
        },
      },
      { pause: PAUSE },
      { say: 'Use the same order every time. A routine is what stops you skipping a system on a busy shift.' },
    ],
    recap: [
      'Inspect, palpate, percuss, auscultate. In the abdomen, listen before you press.',
      'Start with the general survey and orientation, then work head to toe in a fixed order.',
      'PERRLA: pupils equal, round, reactive to light, and accommodating. A new unequal pupil is reported at once.',
      'Grade pulses 0 to 3+ and pitting edema 1+ to 4+. Always compare left with right.',
    ],
    words: [
      { term: 'PERRLA', means: 'pupils equal, round, reactive to light and accommodation' },
      { term: 'inspection', means: 'examining by looking' },
      { term: 'palpation', means: 'examining by touch' },
      { term: 'pitting edema', means: 'swelling that leaves a dent when pressed' },
      { term: 'capillary refill', means: 'how fast color returns to a pressed nail bed' },
      { term: 'cyanosis', means: 'a bluish color of the skin or lips from low oxygen' },
      { term: 'jaundice', means: 'a yellow color of the skin and eyes' },
    ],
    homework: {
      deed: 'Practice a gentle head-to-toe on a willing person',
      how: 'With permission and a penlight, check someone’s pupils in dim light, feel the pulse at the wrist and the top of the foot, press a nail bed and count how long color takes to return, and compare both legs. Write what you found in objective words. You are practicing, not diagnosing, so do not tell them they have a condition.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs202-3',
    title: 'Heart, lung and abdominal assessment',
    minutes: 14,
    goals: [
      'Use a stethoscope correctly and find the places to listen to the heart',
      'Name the main lung sounds and what each can mean',
      'Examine the abdomen in the right order and report a dangerous finding',
    ],
    steps: [
      {
        say: 'The stethoscope is the nurse’s best tool. You will learn what normal sounds like and a few sounds that are not. Practice matters more than reading.',
        board: {
          title: 'NURS 202 · Lesson 3: Heart, lungs, abdomen',
          lines: [
            'Using a stethoscope well',
            'Heart sounds and where to listen',
            'Lung sounds you can name',
            'The abdomen: look, listen, tap, press',
          ],
        },
      },
      {
        say: 'A few habits make you hear far more. Most beginners fail on the basics, not on the hard sounds.',
        board: {
          title: 'Using the stethoscope',
          lines: [
            'Diaphragm, pressed firmly: high sounds (lungs, S1, S2)',
            'Bell, resting lightly: low sounds (S3, S4)',
            'Warm it first. Place it on bare skin, not over clothes',
            'Quiet room. Listen to one thing at a time',
            'Clean it between patients',
          ],
        },
      },
      { say: 'The heart makes two main sounds. S1, the lub, is the valves between the upper and lower chambers closing. S2, the dub, is the exit valves closing.' },
      {
        say: 'You listen at four spots. ICS means an intercostal space, the gap between two ribs.',
        board: {
          title: 'Heart sounds: where to listen',
          lines: [
            'Aortic: 2nd ICS, right edge of the breastbone',
            'Pulmonic: 2nd ICS, left edge of the breastbone',
            'Tricuspid: 4th–5th ICS, left lower breastbone',
            'Mitral (apex): 5th ICS, left, below the middle of the collarbone',
            'Note rate, rhythm, extra sounds and murmurs (whooshing)',
          ],
        },
      },
      {
        check: {
          ask: 'A patient is short of breath with swollen ankles. After S2 you hear an extra low sound. What might it be?',
          replies: [
            'A normal S1',
            'An S3, which can be a sign of heart failure. Report it',
            'A lung crackle',
          ],
          right: 1,
          why: 'An extra low sound just after S2 is an S3. In an adult with these symptoms it can mean the heart is failing, so it needs to be reported.',
        },
      },
      { say: 'The apical pulse is counted at the apex for a full minute. If the wrist pulse is slower, some beats miss the wrist. That gap is the pulse deficit.' },
      {
        solve: {
          title: 'The pulse deficit',
          prompt: 'Apical pulse is 96 beats a minute and radial pulse is 84 for the same minute. The deficit is apical minus radial. What is it?',
          answer: 12,
          unit: 'beats',
          hints: ['A deficit is the difference between the two counts.', '96 − 84 = ?'],
          solution: 'Deficit = apical − radial = 96 − 84 = 12 beats. Twelve heartbeats a minute are not producing a pulse at the wrist. It is worth reporting.',
          after: 'You will see this with irregular rhythms. It reminds you that the wrist can undercount the heart.',
        },
      },
      { say: 'Lungs now. Listen to a full breath, in and out, at each spot, front and back. Compare side to side. The same place on each side should sound the same.' },
      { say: 'Ask him to breathe slowly through the mouth, a little deeper than usual. Listen to the whole breath, since crackles may come only at the very end.' },
      {
        say: 'You will meet five sounds again and again. Learn the names, the sound and what it often means.',
        board: {
          title: 'Lung sounds you can name',
          lines: [
            'Clear: soft and breezy. Normal over most of the chest',
            'Crackles: popping; fluid or collapsed air sacs',
            'Wheezes: high and musical; narrowed airways',
            'Rhonchi: low snore; mucus in big airways, may clear on cough',
            'Stridor: harsh, high, on breathing in: an emergency',
          ],
        },
      },
      {
        check: {
          ask: 'A patient has a low, snoring sound in the chest. After a strong cough it is gone. What was it likely?',
          replies: [
            'Rhonchi from mucus that the cough moved',
            'Stridor that has passed',
            'A pleural friction rub',
          ],
          right: 0,
          why: 'Rhonchi are low and snoring, from mucus in the large airways, and can clear when it moves. Stridor is high-pitched and does not clear with a cough.',
        },
      },
      { say: 'New fine crackles at the bases, with new shortness of breath, deserve early attention. Fluid in the lungs can worsen quickly.' },
      {
        say: 'The abdomen breaks the usual order. Look, then listen, then tap, then press. Pressing first can change the bowel sounds you came to hear.',
        board: {
          title: 'The abdomen: four quadrants',
          lines: [
            'RUQ: liver, gallbladder · LUQ: stomach, spleen',
            'RLQ: appendix · LLQ: lower colon',
            'Bowel sounds: clicks and gurgles, about 5–30 a minute',
            'Called absent only after listening 5 minutes in a spot',
            'Rigid, board-like belly or sudden severe pain: report now',
          ],
        },
      },
      { say: 'Palpate last, and start away from any pain. Light touch first, then deeper. Watch his face, not your hands. A rigid, board-like belly is an emergency.' },
      {
        lab: {
          title: 'Heart, lungs and belly: Mr. Alder',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is lying back. Warm the stethoscope, and we will listen to all three areas in turn.',
          steps: [
            { do: 'Listen at the apex', see: 'You find the 5th space and press the diaphragm on bare skin. Lub-dub, lub-dub, regular, about 74 a minute. No extra sounds and no murmur.' },
            { do: 'Listen to the lungs from the back, left to right', see: 'Soft, breezy sounds, matched on both sides. At the left base, at the end of a deep breath, you hear faint fine popping sounds.' },
            {
              do: 'Think about the popping sounds',
              ask: 'New crackles at one base. What do you do?',
              replies: [
                'Have him cough and breathe deeply, listen again, and report what you hear',
                'Ignore them because the rest is clear',
                'Call them wheezes in the chart',
              ],
              right: 0,
              why: 'Crackles can be fluid or small collapsed areas, and deep breathing sometimes clears them. Recheck, then report and chart exactly what you heard.',
            },
            { do: 'Inspect the belly, then listen in all four quadrants', see: 'The belly is flat and round and the skin is even. You hear soft gurgles every few seconds in all four quadrants. That is normal bowel activity.' },
            {
              do: 'Palpate gently',
              ask: 'He says the right lower side hurts. Where do you press last?',
              replies: [
                'The right lower side, first, to find the cause',
                'Press hardest at the right lower side',
                'The right lower side, last, after the other areas',
              ],
              right: 2,
              why: 'Start away from the pain and touch the painful spot last. Pressing there first makes the patient guard the whole belly.',
            },
          ],
          record: 'In your own words: why do you listen to the abdomen before you press on it?',
          after: 'Heart, lungs, belly. Ten careful minutes with a stethoscope, and you know more than any single number could tell you.',
        },
      },
      {
        note: {
          prompt: 'Write the order of an abdominal exam and one reason palpation comes last.',
          example: 'Inspect, listen, tap, then press. Pressing can change bowel sounds, and pain can make a patient tense so the rest of the exam is harder.',
        },
      },
      { pause: PAUSE },
      { say: 'Quiet room, warm stethoscope, bare skin, and the same order every time. That is how ears are trained.' },
    ],
    recap: [
      'Use the diaphragm for high sounds and the bell for low sounds. Always listen on bare skin.',
      'S1 and S2 are the two normal heart sounds. A new extra sound such as an S3 is reported.',
      'Know crackles, wheezes, rhonchi, clear sounds and stridor. Stridor is an emergency.',
      'In the abdomen, look, listen, tap, then press. Report a rigid belly or sudden severe pain.',
    ],
    words: [
      { term: 'auscultation', means: 'listening to body sounds with a stethoscope' },
      { term: 'murmur', means: 'a whooshing sound made by blood flowing through the heart' },
      { term: 'crackles', means: 'popping lung sounds, often from fluid or collapsed air sacs' },
      { term: 'wheeze', means: 'a high-pitched musical lung sound from narrowed airways' },
      { term: 'stridor', means: 'a harsh high sound on breathing in from a narrowed upper airway' },
      { term: 'pulse deficit', means: 'the apical pulse minus the radial pulse in the same minute' },
      { term: 'quadrant', means: 'one of the four parts of the abdomen: RUQ, LUQ, RLQ, LLQ' },
    ],
    homework: {
      deed: 'Practice finding and listening to the heart landmarks',
      how: 'Find the four heart listening landmarks on your own chest by feel, using the ribs as a guide. If you can borrow a stethoscope, listen to a willing person’s heart and lungs on bare skin, count the apical pulse for a full minute and compare it with the wrist. Write down rate, rhythm and what you heard in plain words.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs202-4',
    title: 'Documenting and reporting findings (SBAR)',
    minutes: 14,
    goals: [
      'Chart findings in specific, objective words',
      'Organize a report to a provider as Situation, Background, Assessment, Recommendation',
      'Prepare for a call and read back an order',
    ],
    steps: [
      {
        say: 'Finding something is half the job. The other half is getting it to the right person, fast, in a form they can act on.',
        board: {
          title: 'NURS 202 · Lesson 4: Charting and SBAR',
          lines: [
            'Charting findings so others can use them',
            'SBAR: a script for reporting',
            'Preparing for a call',
            'Read-back and rapid response',
          ],
        },
      },
      { say: 'Poor communication is a common cause of patient harm. A good report is a skill, and it is learned like any other.' },
      {
        say: 'Chart what you found in words that someone else can picture. The same finding can be charted well or badly.',
        board: {
          title: 'Charting a finding well',
          lines: [
            'Say what you saw, with a number or a measure',
            'Weak: Large amount of drainage',
            'Strong: Dressing soaked, 6 cm stain, thick yellow',
            'Quote the patient: States, My chest feels tight',
            'Name what you found, not just normal',
          ],
        },
      },
      { say: 'Words like denies and complains of can sound like doubt. Many nurses write reports or states, and put the patient’s own words in quotes.' },
      {
        check: {
          ask: 'Which chart entry is best?',
          replies: [
            'Wound looks bad',
            'Wound infected',
            'Incision 8 cm; edges red 2 cm outward, thick yellow drainage, warm to touch',
          ],
          right: 2,
          why: 'It can be pictured and checked by the next nurse. Infected is a diagnosis for the provider, and looks bad says nothing.',
        },
      },
      { say: 'Reporting is talking. A provider on the phone at 3 AM cannot see your patient. You need to give the whole picture quickly. For that there is a script.' },
      {
        say: 'SBAR was developed in healthcare to make reports short and complete. Four parts, in this order, every time.',
        board: {
          title: 'SBAR',
          lines: [
            'Situation: who you are, the patient, the problem, now',
            'Background: why admitted, history, medicines, allergies, code',
            'Assessment: vitals, findings and what you think is wrong',
            'Recommendation: what you want, and by when',
            'Read back any order. Chart the call',
          ],
        },
      },
      {
        say: 'Situation first. Say who you are, which patient and what is wrong, in one breath. Here is an example.',
        board: {
          title: 'An SBAR example: S and B',
          lines: [
            'S: Dr. Lee, this is Sam, a nurse on 4 West, about Mr. Alder',
            'in room 412. His oxygen saturation has dropped to 89%.',
            'B: He is day 2 after surgery, has asthma, no known allergies,',
            'and is a full code.',
          ],
        },
      },
      { say: 'Assessment is your findings and your best guess: respirations 28, pulse 112, BP 138 over 84, crackles at the left base. He needs more oxygen, I think.' },
      {
        say: 'Recommendation is the ask. Do not end with just letting you know. Ask for something specific and a time.',
        board: {
          title: 'An SBAR example: A and R',
          lines: [
            'A: Respirations 28, pulse 112, BP 138/84, crackles at the',
            'left base. I think he is not getting enough oxygen.',
            'R: Can you see him within 15 minutes? Should I raise his',
            'oxygen and get a chest X-ray?',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the Recommendation part of an SBAR?',
          replies: [
            'Please see him in the next 15 minutes and consider a chest X-ray',
            'His heart rate is 112',
            'He had surgery on Tuesday',
          ],
          right: 0,
          why: 'Recommendation is what you want done and when. The heart rate belongs in Assessment and the surgery date in Background.',
        },
      },
      { say: 'If a patient is crashing, do not wait for a call back. Use the rapid response team. Many hospitals let any staff member call it. Check your policy.' },
      { say: 'When a provider gives an order by phone, read it back: Let me read that back. Chart it as a telephone order, with the time and the provider’s name.' },
      {
        lab: {
          title: 'Getting ready to call',
          at: 2,
          intro: 'Come to the medication cart, where the chart sits. Before you phone, gather your facts. A prepared nurse gets an answer in one call.',
          steps: [
            { do: 'Pull the latest vitals and the trend', see: 'Mr. Alder’s SpO₂ was 96% at 8 AM, 93% at noon and is 89% now. The trend says more than one number.' },
            { do: 'Check his orders, allergies and code status', see: 'The chart says day 2 after surgery, asthma, no known drug allergies, full code. His oxygen is on at 2 liters a minute.' },
            {
              do: 'Sort your facts into SBAR',
              ask: 'Respirations are 28. Which part of SBAR does that belong to?',
              replies: ['Situation', 'Recommendation', 'Assessment'],
              right: 2,
              why: 'A measured finding is Assessment. Situation is who and what is wrong, in a breath, and Recommendation is what you want.',
            },
            {
              do: 'Decide what to ask for',
              ask: 'Which request is most useful?',
              replies: [
                'Please come see him within 15 minutes. Should I raise his oxygen?',
                'I just wanted to let you know.',
                'Can you do something?',
              ],
              right: 0,
              why: 'It asks for a specific action in a specific time and offers a next step. Vague requests get vague answers.',
            },
            { do: 'Make the call and read back', see: 'The provider orders a chest X-ray and a higher oxygen flow. You say, Let me read that back, repeat both, and she confirms. You chart it as a telephone order with the time.' },
          ],
          record: 'In your own words: which part of SBAR is hardest for you to say clearly, and why?',
          after: 'Facts first, then the call. You will make hundreds of these, and each one gets easier.',
        },
      },
      {
        code: {
          title: 'Write an SBAR report',
          kind: 'write',
          prompt: 'Report on Mr. Alder, room 412: SpO₂ 89%, respirations 28, pulse 112, BP 138/84, crackles at the left base, day 2 after surgery, asthma, no known allergies, full code. Write S:, B:, A: and R: each on its own line, with a time in the R line.',
          starter: 'Hi, I have a patient who is not doing well and I wanted to let you know about it. Please call me back.',
          tests: [
            { name: 'Four labeled lines: S, B, A and R', count: '^\\s*[SBAR]:', min: 4, max: 4, flags: 'm' },
            { name: 'Gives the oxygen saturation, 89', uses: '\\b89\\b' },
            { name: 'Gives the respiratory rate, 28', uses: '\\b28\\b' },
            { name: 'Asks for something in the R line, with a time', uses: '^\\s*R:.*\\b(now|stat|asap|immediately|minutes?|hours?|today)\\b', flags: 'im' },
            { name: 'In order: S, then B, then A, then R', uses: '^\\s*S:[\\s\\S]*^\\s*B:[\\s\\S]*^\\s*A:[\\s\\S]*^\\s*R:', flags: 'm' },
            { name: 'Between 40 and 130 words', words: [40, 130] },
          ],
          hints: [
            'Start a new line for each letter: S:, then B:, then A:, then R:.',
            'The S line names you, the patient and the problem. The R line asks for a specific thing, such as: Please see him within 15 minutes.',
          ],
          solution: 'S: Dr. Lee, this is Sam on 4 West about Mr. Alder in 412. His oxygen saturation has dropped to 89%.\nB: He is day 2 after surgery, has asthma, no known allergies, and is a full code.\nA: Respirations are 28, pulse 112, BP 138/84, with crackles at the left base. I think he is not getting enough oxygen.\nR: Please see him within 15 minutes. Should I raise his oxygen and get a chest X-ray?',
          review: 'Look for one line per letter in the right order, the key numbers in the right part, a clear ask with a time, and no filler such as just letting you know.',
          after: 'Short, ordered and specific. That report is something a tired provider can act on in the first thirty seconds.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is SBAR, and why must a report end with a recommendation?',
          look: ['situation', 'background', 'assessment', 'recommendation', 'ask'],
          model: 'SBAR stands for situation, background, assessment and recommendation. It keeps a report short and complete. The recommendation makes sure the provider knows what you need, so the call ends with an action and a time.',
        },
      },
      { pause: PAUSE },
      { say: 'That is NURS 202. Ask well, examine carefully, write it clearly and say it in SBAR. Catching a change early is the best thing a nurse does.' },
    ],
    recap: [
      'Chart findings with numbers and plain description, quote the patient, and avoid labels like infected or looks bad.',
      'SBAR: Situation, Background, Assessment, Recommendation. Say who, what, now, then the ask.',
      'Gather the latest vitals, orders, allergies and code status before you call.',
      'Read back any phone order, and use rapid response when a patient is getting worse fast.',
    ],
    words: [
      { term: 'SBAR', means: 'a report script: situation, background, assessment, recommendation' },
      { term: 'code status', means: 'whether a patient wants resuscitation, such as full code' },
      { term: 'read-back', means: 'repeating a verbal order to the person who gave it to confirm it' },
      { term: 'rapid response', means: 'a hospital team that any staff can call when a patient is getting worse' },
      { term: 'telephone order', means: 'an order given by phone, read back and documented by the nurse' },
      { term: 'trend', means: 'the direction a measurement is moving over time' },
    ],
    homework: {
      deed: 'Write and say aloud an SBAR for a made-up patient',
      how: 'Invent a short case, such as a patient with a fever after surgery. Write four lines, S, B, A and R, with numbers in the right places and a specific ask with a time. Then say it aloud to a friend or the mirror in under a minute. Time yourself and cut anything that is not needed.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient says, My chest feels tight when I climb stairs. In a health history, how is this best recorded?',
    replies: [
      'Angina on exertion',
      'Patient has a chest pain syndrome',
      'Chief complaint: “My chest feels tight when I climb stairs”',
      'Cardiac issues',
    ],
    right: 2,
    why: 'The chief complaint is recorded in the patient’s own words. Terms like angina are diagnoses and belong to the provider.',
  },
  {
    ask: 'You ask, Does anything make it better or worse? Which part of OLDCARTS are you asking about?',
    replies: ['Aggravating and relieving factors', 'Onset', 'Radiation', 'Timing'],
    right: 0,
    why: 'What makes a symptom worse or better is aggravating and relieving factors. Onset is when it began, radiation is where it spreads, timing is the pattern.',
  },
  {
    ask: 'Which of these is an open question?',
    replies: [
      'Do you smoke?',
      'Is the pain sharp?',
      'Do you have any allergies?',
      'Tell me how this has affected your sleep.',
    ],
    right: 3,
    why: 'An open question invites a story. The others can be answered with a single word, so they are closed questions.',
  },
  {
    ask: 'You press a patient’s fingernail and it takes about 5 seconds for color to return. What does this suggest?',
    replies: [
      'Normal circulation',
      'Delayed refill, which suggests poor blood flow to the hand. Report it',
      'Very fast refill',
      'Nothing. Refill is not a useful sign',
    ],
    right: 1,
    why: 'Color should return in about 2 to 3 seconds or less. A slow return can mean poor circulation, so check further and report it.',
  },
  {
    ask: 'In the pupil check PERRLA, what does the last A stand for?',
    replies: ['Accommodation', 'Alertness', 'Asymmetry', 'Awareness'],
    right: 0,
    why: 'PERRLA stands for pupils equal, round, reactive to light and accommodation. Accommodation is the response to a near object.',
  },
  {
    ask: 'What is the right order for an abdominal exam?',
    replies: [
      'Palpate, percuss, auscultate, inspect',
      'Inspect, palpate, auscultate, percuss',
      'Inspect, auscultate, percuss, palpate',
      'Percuss, inspect, palpate, auscultate',
    ],
    right: 2,
    why: 'In the abdomen you listen before touching, because pressing can change the bowel sounds. So: inspect, auscultate, percuss, palpate.',
  },
  {
    ask: 'A patient has a harsh, high-pitched sound when breathing in, loud enough to hear without a stethoscope. What do you do?',
    replies: [
      'Chart a wheeze and recheck in four hours',
      'Assume it is rhonchi and ask him to cough',
      'Treat it as normal for an older adult',
      'Call it stridor and get help immediately',
    ],
    right: 3,
    why: 'Harsh, high-pitched sound on inspiration is stridor, a sign of upper airway narrowing. It is an emergency, so call for help now.',
  },
  {
    ask: 'The apical pulse is 88 and the radial pulse is 76 in the same minute. What is the pulse deficit?',
    replies: ['164', '12', '10', '88'],
    right: 1,
    why: 'Deficit = apical minus radial = 88 − 76 = 12. Adding them or reporting only the apical rate would be wrong.',
  },
  {
    ask: 'In an SBAR report, the nurse says, Please come see him within 15 minutes. Which part is this?',
    replies: ['Situation', 'Background', 'Recommendation', 'Assessment'],
    right: 2,
    why: 'What the nurse wants done, and when, is the Recommendation. Situation names the patient and problem, background gives history, assessment gives findings.',
  },
  {
    ask: 'Which entry about a patient’s breathing is most useful to the next nurse?',
    replies: [
      'Breathing normal',
      'Respirations 22, shallow, using neck muscles, SpO₂ 90%',
      'Breathing was bad overnight',
      'Appears short of breath, probably anxious',
    ],
    right: 1,
    why: 'It has measures and plain descriptions that can be checked. The others are vague, or they guess at a cause.',
  },
];
