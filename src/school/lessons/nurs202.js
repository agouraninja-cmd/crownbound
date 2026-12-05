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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs202-5',
    title: 'The focused assessment: breathing and chest',
    minutes: 14,
    goals: [
      'Run a focused assessment for a patient who is short of breath',
      'Count a respiratory rate correctly and compare it with the patient’s baseline',
      'Name the usual mistakes in a focused exam and how to avoid them',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned the full head-to-toe. Now you practice the exam nurses use most: the focused one.',
        board: {
          title: 'NURS 202 · Lesson 5: The focused assessment',
          lines: [
            'Full exam at shift start; focused exam when things change',
            'Start with airway, breathing and circulation',
            'Then history (OLDCARTS) and a targeted exam',
            'Compare with this patient’s baseline',
          ],
        },
      },
      { say: 'A focused assessment looks hard at one problem and the systems tied to it. The patient says, I cannot catch my breath. Where do you start?' },
      {
        say: 'You start with the patient, not the chart. Look first from the doorway, then use a fixed order so that you do not skip anything when you feel rushed.',
        board: {
          title: 'Short of breath: the order',
          lines: [
            '1. Look: color, effort, can he speak a full sentence?',
            '2. Vital signs, including oxygen saturation (SpO₂)',
            '3. OLDCARTS: onset, what helps, what else goes with it',
            '4. Chest: listen to all lobes, front and back, both sides',
            '5. Heart, ankles and neck veins; then report',
          ],
        },
      },
      { say: 'In a real hospital you will also check the chart: his usual oxygen level, his lung history and any orders about oxygen.' },
      { say: 'Watch the effort of breathing. Neck muscles pulling, nostrils flaring, sitting bolt upright and leaning forward: these tell you more than the number.' },
      { say: 'Count the respiratory rate by watching the chest, not by telling him. People change their breathing when they know it is being counted.' },
      {
        say: 'A resting adult usually breathes 12 to 20 times a minute. Count a full minute if it is irregular. If it is steady, count 30 seconds and double it.',
        board: {
          title: 'Counting the respiratory rate',
          lines: [
            'Keep your fingers on the wrist as if taking a pulse',
            'One rise and fall of the chest is one breath',
            'Steady rhythm: 30 seconds × 2, or 15 seconds × 4',
            'Irregular: count a full 60 seconds',
            'Write the rate and what you saw: shallow, labored, quiet',
          ],
        },
      },
      {
        solve: {
          title: 'Counting breaths',
          prompt: 'You count 7 breaths in 15 seconds in a patient whose breathing is steady. What is the respiratory rate in breaths per minute?',
          answer: 28,
          unit: 'breaths per minute',
          hints: ['There are four 15-second periods in a minute.', 'Multiply the count by 4.'],
          solution: '7 breaths × 4 = 28 breaths per minute. That is fast for an adult at rest (usual 12 to 20), so check the rest of the picture and report it.',
          after: 'Fast breathing is often the first sign that something is wrong, earlier than a falling oxygen level.',
        },
      },
      {
        check: {
          ask: 'A patient’s SpO₂ reads 95%, but his rate is 30 and he uses his neck muscles. What is the best reading of this?',
          replies: [
            'He is fine. 95% is normal',
            'He is working hard to keep that number up, so report it',
            'The monitor is wrong and should be replaced',
          ],
          right: 1,
          why: 'A good number can hide hard work. Fast breathing and neck muscles mean he is straining to keep his oxygen up. Report the whole picture.',
        },
      },
      { say: 'Compare with baseline. A patient with long-term lung disease may live at 90% and be fine. What matters is change from his usual.' },
      {
        lab: {
          title: 'A focused exam: Ms. Grant',
          at: 1,
          intro: 'Come to the patient bed. Ms. Grant, sixty-eight, has just said she is short of breath. Use the order on the board.',
          steps: [
            { do: 'Look from the foot of the bed', see: 'She sits upright, leaning forward, and speaks in short phrases. Her lips are a little dusky. Her chart says she was breathing easily yesterday.' },
            {
              do: 'Choose your first action',
              ask: 'She is working hard to breathe. What do you do first?',
              replies: [
                'Finish charting the last visit',
                'Stay with her, raise the head of the bed and call for help while you assess',
                'Send her for a chest X-ray without telling anyone',
              ],
              right: 1,
              why: 'Stay with her and sit her up, which makes breathing easier. Ask for help right away. Charting and imaging can wait while she struggles.',
            },
            { do: 'Take vitals', see: 'Respiratory rate 28, heart rate 108, BP 146/88, SpO₂ 90% on room air. Yesterday: rate 16, heart rate 80, SpO₂ 96%.' },
            { do: 'Listen to the lungs, front and back', see: 'Air moves well at the top. At both bases you hear fine, crackling sounds, like hair rubbed between fingers, that do not clear with a cough.' },
            {
              do: 'Look at her ankles and neck',
              ask: 'Both ankles show pitting edema and her neck veins bulge when she sits at 45 degrees. What does this add?',
              replies: [
                'It points to fluid backing up, so report all of it together',
                'Nothing, because ankles are unrelated to the lungs',
                'It means she needs less oxygen',
              ],
              right: 0,
              why: 'Crackles, swollen ankles and full neck veins together suggest fluid backing up. You do not diagnose it. You report the pattern so the provider can act.',
            },
          ],
          record: 'In your own words: what changed from yesterday, and what would you tell the provider first?',
          after: 'You looked, measured, listened and compared with yesterday. That is a focused exam, and it took only a few minutes.',
        },
      },
      { say: 'Four mistakes catch beginners, so name them now.' },
      { say: 'Notice how much of this exam is looking and counting. You have not yet touched a machine, and you already know a great deal.' },
      {
        say: 'Mistake one is anchoring: deciding it is only anxiety and then not looking. Mistake two is listening through a gown, which muffles the sounds.',
        board: {
          title: 'Mistakes in a focused exam',
          lines: [
            'Anchoring: it is just anxiety, so stop looking',
            'Listening through clothing',
            'Skipping the back of the chest',
            'Trusting one number and ignoring the effort',
            'Forgetting to compare with baseline',
          ],
        },
      },
      { say: 'Much of the lung lies toward the back. Always listen to the back too, with the patient sitting up if he can.' },
      {
        check: {
          ask: 'You are about to listen to a patient’s lungs. Which is the best way?',
          replies: [
            'Through his shirt, to save time',
            'On bare skin, front and back, comparing left with right',
            'Only at the front, since it is faster',
          ],
          right: 1,
          why: 'Cloth rubs and muffles. Bare skin gives clean sounds, and comparing sides lets you catch what is different. Keep the patient covered and warm between steps.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-step order for a patient who says he is short of breath. Add one thing that tells you to call for help.',
          example: 'Look, vitals with SpO₂, OLDCARTS, listen front and back, check ankles and neck veins. Cannot finish a sentence: call now.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you move from single numbers to trends. A number is a snapshot. A trend is the story.' },
    ],
    recap: [
      'A focused assessment looks hard at one problem: airway, breathing and circulation first, then OLDCARTS, then a targeted exam.',
      'Count the respiratory rate without telling the patient. A usual adult rate at rest is about 12 to 20.',
      'Work of breathing matters as much as the numbers. Always compare with this patient’s baseline.',
      'Listen on bare skin, front and back, and report the whole pattern rather than one finding.',
    ],
    words: [
      { term: 'focused assessment', means: 'a targeted exam of one problem and the systems tied to it' },
      { term: 'baseline', means: 'what is usual for this patient, used to see change' },
      { term: 'SpO₂', means: 'oxygen saturation read by a clip on the finger, as a percent' },
      { term: 'accessory muscles', means: 'neck and shoulder muscles used to breathe when it is hard' },
      { term: 'crackles', means: 'fine popping lung sounds, often from fluid in the small air sacs' },
      { term: 'anchoring', means: 'settling on the first explanation and ignoring other clues' },
    ],
    homework: {
      deed: 'Count three people’s breathing rates and write your method',
      how: '1. With permission, ask a family member or friend to sit and rest for five minutes. 2. Without telling them what you are counting, watch the chest for 30 seconds and double it. 3. Do it for two more people or on two different days. 4. Write each rate, whether the rhythm was steady, and what you noticed about effort. 5. Add one sentence on why you counted without telling them. Keep it private. This is practice, not diagnosis.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs202-6',
    title: 'Vital signs in context: trends and traps',
    minutes: 14,
    goals: [
      'Read a set of vital signs as a trend instead of a single number',
      'Work out mean arterial pressure and shock index',
      'Spot measurement errors before you act on a number',
    ],
    steps: [
      {
        say: 'Vital signs are the quickest data a nurse gets, and the easiest to misread. Today you learn to read them in context.',
        board: {
          title: 'NURS 202 · Lesson 6: Vitals in context',
          lines: [
            'One number is a snapshot. The trend is the story',
            'Two useful calculations: MAP and shock index',
            'Why a number can be wrong',
            'Treat the patient, not just the monitor',
          ],
        },
      },
      { say: 'Think of vital signs as a conversation the body is having over hours, and your job is to follow it.' },
      { say: 'A heart rate of 96 means almost nothing alone. Is it 96 after sleeping at 62, or after being 120 and settling? The direction is the information.' },
      {
        say: 'Always ask three questions of any vital sign. They keep you from reacting to a single reading.',
        board: {
          title: 'Three questions for any number',
          lines: [
            'Is it normal for this patient? (baseline)',
            'Which way is it moving? (trend)',
            'Does the rest of the patient agree? (context)',
          ],
        },
      },
      {
        say: 'Mean arterial pressure, or MAP, is the average pressure pushing blood through the organs. Below about 65, many organs may not get enough blood.',
        board: {
          title: 'Mean arterial pressure (MAP)',
          lines: [
            'MAP = (systolic + 2 × diastolic) ÷ 3',
            'Diastole lasts longer, so it counts twice',
            'About 70 to 100 is a usual range',
            'Below 65 can mean organs are short of blood',
          ],
        },
      },
      {
        solve: {
          title: 'Find the MAP',
          prompt: 'A patient’s blood pressure is 84/48. Use MAP = (systolic + 2 × diastolic) ÷ 3. What is the MAP, in mmHg?',
          answer: 60,
          unit: 'mmHg',
          hints: ['Double the diastolic number first: 2 × 48.', '84 + 96 = 180. Divide by 3.'],
          solution: '2 × 48 = 96. 84 + 96 = 180. 180 ÷ 3 = 60 mmHg. That is under 65, so report it right away.',
          after: 'The top number alone looked only a little low. The MAP shows how little pressure is left for the organs.',
        },
      },
      {
        say: 'Shock index is the heart rate divided by the systolic pressure. A rising heart rate and falling pressure cross over, and the index shows it early.',
        board: {
          title: 'Shock index',
          lines: [
            'Shock index = heart rate ÷ systolic BP',
            'About 0.5 to 0.7 is usual at rest',
            'Climbing toward 1.0 or above is a warning',
            'Example: HR 110, BP 100 systolic gives 1.1',
          ],
        },
      },
      {
        check: {
          ask: 'A patient’s heart rate rose from 80 to 110 while his systolic fell from 130 to 100. What does the trend suggest?',
          replies: [
            'His body is working harder to hold up his pressure, so report it',
            'He is improving, because his pressure is lower',
            'Nothing, since each number is still near normal',
          ],
          right: 0,
          why: 'Heart rate up and pressure down together is a warning pattern, often from losing fluid or blood. Each number alone looked acceptable, but the trend does not.',
        },
      },
      {
        check: {
          ask: 'A patient’s BP reads 168/96 on a small cuff, with his arm hanging by his side while he talks. What do you do first?',
          replies: [
            'Report it as a hypertensive emergency',
            'Fix the cuff and arm, let him rest, and recheck',
            'Give his blood pressure medicine early',
          ],
          right: 1,
          why: 'A small cuff, a low arm and talking all push the reading up. Fix the technique first. Then report what the recheck shows. Never give medicine on a doubtful number.',
        },
      },
      { say: 'Now the traps. Many vital sign errors come from how it was measured. Check these before you act on an odd number.' },
      {
        say: 'A blood pressure cuff that is too small reads high. An arm hanging below the heart reads high. Talking and a full bladder raise it too.',
        board: {
          title: 'Why a blood pressure reads wrong',
          lines: [
            'Cuff too small: reads too high. Too large: too low',
            'Arm below heart level: reads high',
            'Legs crossed, talking, full bladder: reads high',
            'Over clothing: unreliable. Use bare arm',
            'Odd automatic reading? Recheck by hand',
          ],
        },
      },
      {
        say: 'Oxygen readings go wrong too. Cold fingers, nail polish, poor circulation and movement can make a false number.',
        board: {
          title: 'Why SpO₂ misleads',
          lines: [
            'Cold or poorly perfused fingers',
            'Dark nail polish or artificial nails',
            'Movement or a loose probe',
            'Can read higher than the true oxygen in darker skin',
            'Always look at the patient',
          ],
        },
      },
      { say: 'Read the chart before you read the monitor. The flowsheet shows where the numbers have been, and that is half the answer.' },
      { say: 'Medicines hide things too. Beta-blockers slow the heart rate, so a patient on one may not speed up even when he is in trouble. Know his medicines.' },
      {
        lab: {
          title: 'Reading Mr. Alder’s trend',
          at: 2,
          intro: 'Come to the medication cart. His vital signs flowsheet is there. Read it the way a nurse does at the start of a shift.',
          steps: [
            { do: 'Read the trend from 6 AM to 2 PM', see: 'Heart rate: 76, 84, 96, 108. Systolic BP: 132, 124, 114, 104. Temperature: 98.6, 99.4, 100.1, 100.8 degrees F. Respirations: 16, 18, 20, 22.' },
            {
              do: 'Name the pattern',
              ask: 'Which is the best one-sentence summary of this trend?',
              replies: [
                'He is stable. Every number is near normal',
                'He is getting worse over eight hours and needs reporting now',
                'The thermometer is broken',
              ],
              right: 1,
              why: 'Every number moved the wrong way together: faster heart and breathing, falling pressure, rising temperature. A trend like this should be reported before a single number crosses a line.',
            },
            { do: 'Check his medicines list', see: 'He takes no beta-blocker. His heart rate is rising honestly, so it is not masked by a drug. A fever of 100.4°F (38°C) or more is usually counted as a fever.' },
            {
              do: 'Rule out the traps',
              ask: 'The last BP was taken over his sleeve, on a small cuff. What is the right move?',
              replies: [
                'Chart it and stop',
                'Recheck on a bare arm with the right cuff, then report',
                'Ignore it, since the trend is clear',
              ],
              right: 1,
              why: 'A bad measurement could hide how low the pressure is, so fix it. In a real trend you report while you recheck, not after.',
            },
          ],
          record: 'In your own words: which numbers in the flowsheet moved together, and what would you say first?',
          after: 'Nothing on that chart crossed an alarm line, yet the picture is clear. Reading trends is how nurses catch trouble hours early.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a trend more useful than a single vital sign, and what should you do with an odd reading?',
          look: ['baseline', 'trend', 'recheck', 'patient', 'cuff'],
          model: 'A single number lacks context. A trend shows direction and pace, so it catches trouble early. If a reading is odd, check how it was measured, recheck it, look at the patient, and report if the picture still worries you.',
        },
      },
      { pause: PAUSE },
      { say: 'Numbers support your eyes. They never replace them. If the patient looks worse than the monitor says, believe your eyes and report.' },
    ],
    recap: [
      'Ask of any number: is it normal for this patient, which way is it moving, and does the rest of the patient agree?',
      'MAP = (systolic + 2 × diastolic) ÷ 3. Below about 65 can mean organs are short of blood.',
      'Shock index = heart rate ÷ systolic BP. Climbing toward 1.0 or higher is a warning.',
      'Check cuff size, arm position, nail polish and medicines before trusting an odd reading, and recheck.',
    ],
    words: [
      { term: 'trend', means: 'the direction and speed a measurement is moving over time' },
      { term: 'MAP', means: 'mean arterial pressure, the average pressure that pushes blood to the organs' },
      { term: 'shock index', means: 'heart rate divided by systolic blood pressure' },
      { term: 'perfusion', means: 'blood flow reaching the tissues' },
      { term: 'beta-blocker', means: 'a medicine that slows the heart and can hide a fast pulse' },
      { term: 'flowsheet', means: 'the chart page where vital signs and findings are recorded over time' },
    ],
    homework: {
      deed: 'Log your own resting pulse three times and chart the trend',
      how: '1. Sit quietly for five minutes. 2. Find your pulse at the wrist with two fingers, never your thumb. 3. Count for 30 seconds and double it. 4. Do this at the same time on three days and write each result with the date, time and what you did before. 5. Write one sentence: is the trend up, down or flat, and what could explain any change, such as coffee or poor sleep? This is practice on yourself only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs202-7',
    title: 'Pain and the patient who cannot tell you',
    minutes: 13,
    goals: [
      'Choose a pain tool that fits the patient',
      'Score pain in a child or a patient with dementia from what you observe',
      'Adjust an assessment for an older adult or a child',
    ],
    steps: [
      {
        say: 'Pain has long been called the fifth vital sign. It is also one of the most personal things you measure. Today you practice.',
        board: {
          title: 'NURS 202 · Lesson 7: Pain and special patients',
          lines: [
            'Pain is whatever the patient says it is',
            'Different tools for different patients',
            'When the patient cannot tell you, you observe',
            'Older adults and children are assessed differently',
          ],
        },
      },
      { say: 'Pain also has a cost. Untreated, it slows breathing, sleep, healing and moving, so people recover slower.' },
      { say: 'The usual standard is simple. Pain is what the person says it is, whenever he says it is. You do not decide how much it should hurt.' },
      {
        say: 'Pick the tool for the patient. An adult who talks can use numbers. A child may point to faces. Someone who cannot speak needs a behavior scale.',
        board: {
          title: 'Choosing a pain tool',
          lines: [
            'Adult who can talk: 0 to 10 rating scale',
            'Child about 4 to 12 who can point: faces scale',
            'Infant or toddler: FLACC (watch behavior)',
            'Advanced dementia: PAINAD (watch behavior)',
            'Always add OLDCARTS and the patient’s own words',
          ],
        },
      },
      {
        say: 'FLACC scores five things from 0 to 2 each: Face, Legs, Activity, Cry and Consolability. Zero is relaxed, and ten is the most distress.',
        board: {
          title: 'FLACC, scored 0 to 2 for each',
          lines: [
            'Face: 0 none, 1 grimace, 2 frequent quivering chin',
            'Legs: 0 relaxed, 1 restless, 2 kicking',
            'Activity: 0 quiet, 1 squirming, 2 arched or stiff',
            'Cry: 0 none, 1 moans, 2 steady crying',
            'Consolability: 0 content, 1 can be soothed, 2 cannot',
          ],
        },
      },
      {
        solve: {
          title: 'Scoring FLACC',
          prompt: 'A toddler after surgery: occasional grimace (1), kicking legs (2), squirming (1), moaning (1), and can be soothed by a touch or a voice (1). What is the FLACC total?',
          answer: 6,
          hints: ['Add the five scores: Face, Legs, Activity, Cry, Consolability.', '1 + 2 + 1 + 1 + 1.'],
          solution: 'Face 1, Legs 2, Activity 1, Cry 1, Consolability 1. The total is 6 out of 10. That is moderate pain, so follow the pain plan and report it if the care plan asks.',
          after: 'A score is a starting point. You then act and score again after the medicine has had time to work.',
        },
      },
      {
        check: {
          ask: 'A man with advanced dementia is calling out, grimacing and pulling his knee up when you move his leg. What is the best next step?',
          replies: [
            'He says nothing, so chart no pain',
            'Use a behavior scale such as PAINAD, treat the signs as possible pain, and report',
            'Ask him to rate it from 0 to 10 again and again',
          ],
          right: 1,
          why: 'Calling out, grimacing and guarding are the way he tells you. A behavior scale gives you something to chart and to compare after treatment.',
        },
      },
      {
        say: 'Older adults need a few changes. Illness may look different. New confusion can be the first sign of infection or a drug reaction.',
        board: {
          title: 'The older adult',
          lines: [
            'Set up for hearing and sight: glasses, hearing aid, light',
            'Allow more time; ask one thing at a time',
            'Illness may show as confusion, falls or not eating',
            'Heart attacks may bring fatigue or nausea, not chest pain',
            'Ask about all medicines; many people take many',
          ],
        },
      },
      {
        say: 'Children need a different approach. Keep a parent in sight, explain in words they know, and do the exam in the order that upsets them least.',
        board: {
          title: 'The child',
          lines: [
            'Talk to the child and parent; let the child hold the scope',
            'Listen to the heart and lungs first, while calm',
            'Leave the ears and throat for last',
            'Heart and breathing rates are faster in young children',
            'Use ranges for the child’s age',
          ],
        },
      },
      { say: 'For a patient who cannot speak, ask the family or caregiver what his usual behavior is. They know what a bad day looks like.' },
      { say: 'Ask about pain at every contact, not once a shift. It changes, and people often will not mention it unless asked.' },
      { say: 'Normal numbers change with age. A heart rate that is ordinary in a toddler would be a fast one in an adult. Look up the range for the age.' },
      {
        lab: {
          title: 'Scoring a patient who cannot speak',
          at: 0,
          intro: 'Come to the demonstration table. The model patient is a man with dementia. Watch what he does, and score pain without asking him.',
          steps: [
            { do: 'Watch at rest for one minute', see: 'He is breathing evenly and quietly. His face is calm and his body is relaxed. At rest you score 0 on every item.' },
            { do: 'Gently move his left leg', see: 'His face tightens, he calls out sharply, and his body stiffens. He settles when you stop.' },
            {
              do: 'Score the movement',
              ask: 'He grimaces and calls out when moved but calms when you stop. Which is the best chart note?',
              replies: [
                'No pain',
                'Grimaced, called out, stiffened when left leg moved; calm at rest',
                'Difficult patient, refuses care',
              ],
              right: 1,
              why: 'It states what you saw, when it happened and what stopped it. Labels like difficult hide the pain and block his care.',
            },
            { do: 'Report and reassess', see: 'You tell the nurse in charge. He gets medicine ordered for pain. Thirty minutes later you move the leg again and he is calm: the score drops.' },
          ],
          record: 'In your own words: what did you watch for, and how did you know the treatment helped?',
          after: 'He never said a word, and you still found his pain. Careful observation is a way of listening.',
        },
      },
      {
        check: {
          ask: 'A 7-year-old says her tummy hurts and points to the frowning face on the faces scale. She is smiling at her mother. What do you chart?',
          replies: [
            'No pain, because she is smiling',
            'Her own report: she chose the frowning face; note her smile too',
            'Pain level 10, because children exaggerate',
          ],
          right: 1,
          why: 'Her own pick is the main data. Chart it and what you saw. Do not change her answer because of how she looks. Reassess and report as the plan says.',
        },
      },
      {
        note: {
          prompt: 'Write which pain tool you would use for a toddler, an adult who talks, and a man with dementia, and one reason for each.',
          example: 'Toddler: FLACC, since he cannot say it. Adult: 0 to 10. Man with dementia: PAINAD, since I must watch him.',
        },
      },
      { pause: PAUSE },
      { say: 'Write what you saw, not a label. Grimaced and guarded the left leg is useful. Drug seeking or dramatic is a judgment that closes the door on care.' },
      { say: 'Pain is real whether or not you can measure it. Your job is to ask, observe, treat as ordered, and look again.' },
    ],
    recap: [
      'Pain is what the patient says it is. Choose a tool that fits: numbers for adults who talk, faces for children, behavior scales for those who cannot.',
      'FLACC and PAINAD score behavior from 0 to 10. Reassess after treatment so you know it worked.',
      'Older adults may show illness as confusion, falls or fatigue. Allow time and set up for hearing and sight.',
      'With a child, keep a parent near, examine the least upsetting parts first, and use ranges for the child’s age.',
    ],
    words: [
      { term: 'FLACC', means: 'a pain scale for young children from Face, Legs, Activity, Cry and Consolability' },
      { term: 'PAINAD', means: 'a pain scale for patients with dementia that scores behavior' },
      { term: 'self-report', means: 'the patient’s own description of pain, the best source' },
      { term: 'guarding', means: 'protecting a painful area by tensing or pulling away' },
      { term: 'reassess', means: 'check again after treatment to see if it worked' },
      { term: 'delirium', means: 'a sudden change in thinking and attention, often a sign of illness' },
    ],
    homework: {
      deed: 'Practice a pain interview on a relative using OLDCARTS',
      how: '1. Ask a willing relative about an ache they had in the past, such as a headache or sore back. 2. Use an open question first, then OLDCARTS. 3. Ask them to rate it from 0 to 10 and write the number and their own words. 4. Write one question you asked that gave you the most useful answer. 5. Write what you would observe if they could not speak. Do not suggest treatment or a cause. This is interview practice only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs202-8',
    title: 'Neuro checks and skin: GCS and Braden',
    minutes: 14,
    goals: [
      'Score the Glasgow Coma Scale from eye, verbal and motor responses',
      'Add a Braden score and say what it means',
      'Tell a blanching red area from one that does not blanch',
    ],
    steps: [
      {
        say: 'Two checks that nurses repeat all day: how awake and aware a patient is, and what his skin is telling you. Both change early.',
        board: {
          title: 'NURS 202 · Lesson 8: Neuro and skin',
          lines: [
            'Glasgow Coma Scale: how awake and responsive',
            'Braden scale: how likely is a pressure injury',
            'Blanching test for red skin',
            'Repeat and compare: change is the finding',
          ],
        },
      },
      { say: 'A nurse checks level of consciousness first, because it is the earliest sign that the brain is short of oxygen, sugar or blood flow.' },
      { say: 'The Glasgow Coma Scale, or GCS, gives a number from 3 to 15. Fifteen is fully awake and responding. Three is no response at all.' },
      {
        say: 'You score three things and add them. A fully responsive person scores 4, 5 and 6, which is 15. Learn the steps in order.',
        board: {
          title: 'Glasgow Coma Scale',
          lines: [
            'Eyes: 4 open on their own · 3 to voice · 2 to pain · 1 none',
            'Verbal 5 oriented · 4 confused · 3 odd words · 2 sounds · 1 none',
            'Motor: 6 obeys · 5 localizes pain · 4 pulls away',
            '3 bends abnormally · 2 extends · 1 none',
            'Add them: 3 to 15',
          ],
        },
      },
      {
        solve: {
          title: 'Add a GCS',
          prompt: 'A patient opens his eyes only when you call his name (3). He answers questions but is confused about the date and place (4). He squeezes your hand when asked (6). What is his GCS total?',
          answer: 13,
          hints: ['Add the three scores: eyes, verbal, motor.', '3 + 4 + 6.'],
          solution: 'Eyes 3, verbal 4, motor 6. The total is 13. Chart the parts too, such as E3 V4 M6, since the parts say more than the sum.',
          after: 'Always write the parts. A 13 made of E4 V4 M5 tells a different story.',
        },
      },
      {
        check: {
          ask: 'At 8 AM a patient scored GCS 15. At 10 AM he scores 13, with new confusion. What is the right action?',
          replies: [
            'Chart it and recheck at the next shift',
            'Report the drop right away; a new change is the finding',
            'Wait to see whether he sleeps it off',
          ],
          right: 1,
          why: 'A fall of two points, especially with new confusion, can mean something serious like bleeding or low oxygen. Report it at once, even if each number looks mild.',
        },
      },
      {
        check: {
          ask: 'To score the motor part of GCS, which request do you use first?',
          replies: [
            'Squeeze my fingers with your hand',
            'Say your full name out loud',
            'Open your eyes',
          ],
          right: 0,
          why: 'Squeezing a hand tests motor response to a command. Opening the eyes tests the eye score, and speaking tests the verbal score. Obeying commands is the top motor score, 6.',
        },
      },
      {
        say: 'Now skin. Pressure injuries form where bone presses on a bed or chair for hours. The Braden scale tells you who is likely to get one.',
        board: {
          title: 'Braden scale: six parts',
          lines: [
            'Sensory perception · Moisture · Activity',
            'Mobility · Nutrition (each scored 1 to 4)',
            'Friction and shear (scored 1 to 3)',
            'Add them: 6 to 23. Lower means more risk',
            '18 or less: at risk. Under 10: very high risk',
          ],
        },
      },
      {
        solve: {
          title: 'Add a Braden score',
          prompt: 'Scores: sensory perception 3, moisture 3, activity 2, mobility 2, nutrition 3, friction and shear 2. What is the total Braden score?',
          answer: 15,
          hints: ['Add all six scores.', '3 + 3 + 2 + 2 + 3 + 2.'],
          solution: '3 + 3 = 6. 6 + 2 = 8. 8 + 2 = 10. 10 + 3 = 13. 13 + 2 = 15. A score of 15 to 18 is mild risk. Plan to reposition, protect the skin and look at it every day.',
          after: 'The score tells you how closely to watch. It does not replace looking at the skin.',
        },
      },
      { say: 'Moisture, poor nutrition and not moving all raise the risk. Heels and the tailbone are the usual places, because bone sits just under the skin.' },
      { say: 'Prevention is mostly small things. Turn the patient often, often every two hours or as the care plan says. Keep skin clean and dry. Lift, never drag.' },
      {
        say: 'Look at the skin over bones: the lower back, the tailbone, the heels, the hips. A red area that stays red when pressed is a warning.',
        board: {
          title: 'The blanching test',
          lines: [
            'Press a red area with a finger for a few seconds',
            'Blanches (turns white, then red again): usually okay',
            'Does not blanch: skin damage may have begun',
            'Intact skin, red and non-blanchable: stage 1 injury',
            'Report it and offload pressure right away',
          ],
        },
      },
      {
        lab: {
          title: 'Checking Mr. Alder’s skin and alertness',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder has been in bed for three days. Check how alert he is, then look at his skin.',
          steps: [
            { do: 'Ask his name, where he is and the day', see: 'He opens his eyes when you speak. He gives the right name and place, but says the wrong day. He squeezes your hand when asked.' },
            {
              do: 'Score his GCS',
              ask: 'Eyes open to voice (3), wrong day (confused, 4), obeys commands (6). What is the total?',
              replies: ['11', '13', '15'],
              right: 1,
              why: '3 + 4 + 6 = 13. Compare with his chart: yesterday he was 15, so this is a new drop to report.',
            },
            { do: 'Roll him gently onto his side and look at his tailbone', see: 'Over the tailbone is a red patch about the size of a coin. The skin is not broken.' },
            { do: 'Press the red patch with a finger', see: 'The patch stays red. It does not turn white when pressed. It feels a little warm.' },
            {
              do: 'Decide what to do',
              ask: 'The red patch does not blanch and the skin is intact. What is the best action?',
              replies: [
                'Rub it firmly to improve blood flow',
                'Keep pressure off it, turn him, and report a possible stage 1 pressure injury',
                'Cover it and say nothing',
              ],
              right: 1,
              why: 'Rubbing damages the tissue. The right move is to offload pressure, change position often and report it so a plan is made. Early action stops it from worsening.',
            },
          ],
          record: 'In your own words: which two findings would you report first, and to whom?',
          after: 'A new drop in alertness and a new skin finding, both found because you compared with yesterday.',
        },
      },
      {
        note: {
          prompt: 'Write the three parts of the GCS and what a total of 15 means. Then write how you test whether red skin blanches.',
          example: 'Eyes, verbal, motor. 15 is fully alert and responding. Press a red area: if it stays red, it does not blanch and I report it.',
        },
      },
      { pause: PAUSE },
      { say: 'Check the pupils and the strength of both hands and feet along with the GCS. Together they make a neuro check, and you repeat it as ordered.' },
      { say: 'Never drag a patient up the bed. Use a draw sheet or help, and lift. Dragging causes shear, which damages the skin from below.' },
      { say: 'Pressure injuries are often avoidable, which is why hospitals track them. The nurse who looks closely is the best prevention there is.' },
      { say: 'Unit 2 is done: focused exams, trends, pain tools, GCS and Braden. In Unit 3 you will use all of them on the job.' },
    ],
    recap: [
      'GCS adds eyes (1 to 4), verbal (1 to 5) and motor (1 to 6) for a total of 3 to 15. Chart the parts, and report any new drop.',
      'The Braden scale adds six parts, 6 to 23. A lower score means more risk of a pressure injury; 18 or less is at risk.',
      'Check over bones for red skin that does not blanch. That is a warning, and you offload pressure and report.',
      'Never rub a red area. Turn, lift and protect, and compare with yesterday.',
    ],
    words: [
      { term: 'GCS', means: 'Glasgow Coma Scale, a 3 to 15 score of eyes, speech and movement' },
      { term: 'Braden scale', means: 'a score that shows risk of pressure injury' },
      { term: 'pressure injury', means: 'damage to skin and tissue from long pressure, once called a bedsore' },
      { term: 'blanching', means: 'skin turning white when pressed and returning to red when released' },
      { term: 'shear', means: 'skin dragged against a surface, as when sliding down in bed' },
      { term: 'offloading', means: 'taking pressure off an area by turning or cushioning' },
    ],
    homework: {
      deed: 'Score yourself on GCS and write a skin check routine',
      how: '1. Write the three GCS parts and their top scores from memory, then check the board to see what you missed. 2. Make a one-page card that lists them, with the total. 3. Write the blanching test as two sentences. 4. List four places on the body where bone is close to the skin and pressure injuries start. 5. Keep the card; you will use it in the project. Use it only for learning, not to assess other people.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs202-9',
    title: 'Starting a shift: bedside handoff and safety check',
    minutes: 14,
    goals: [
      'Take and give a bedside handoff in a clear, ordered way',
      'Run a quick safety check of the room and the patient',
      'Write a short handoff for a patient you are leaving in someone else’s care',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Here you see how working nurses use assessment today. We start where every shift starts: the handoff.',
        board: {
          title: 'NURS 202 · Lesson 9: Handoff and safety check',
          lines: [
            'Shift change is a risk point: facts get lost',
            'Bedside handoff: both nurses, at the patient’s side',
            'A script keeps it short: I-PASS',
            'Then your own first look and safety check',
          ],
        },
      },
      { say: 'Picture a medical-surgical floor at 7 AM. The night nurse has twelve hours of knowledge about Mr. Alder, and she is about to go home.' },
      { say: 'Studies of hospital errors keep finding the same weak point: information lost when care passes from one person to another.' },
      {
        say: 'Many hospitals do handoff at the bedside. The patient hears it, can correct it, and both nurses see the same patient, lines and alarms together.',
        board: {
          title: 'Why at the bedside?',
          lines: [
            'The patient can add or correct facts',
            'You both see the patient, the lines and the pumps',
            'It builds trust: he sees a plan',
            'Keep your voice low, and ask if he wants visitors to step out',
          ],
        },
      },
      {
        say: 'I-PASS is a handoff script used in many hospitals. It puts the most important thing, how sick he is, first, so that it cannot be missed.',
        board: {
          title: 'I-PASS',
          lines: [
            'I: Illness severity: stable, watcher, or unstable',
            'P: Patient summary: who, why here, what happened so far',
            'A: Action list: what must be done this shift, with times',
            'S: Situation awareness: what to watch and what to do if',
            'S: Synthesis by receiver: you say it back',
          ],
        },
      },
      { say: 'Watcher means a patient who is stable now but could change. Name him a watcher out loud. It tells the next nurse to look more often.' },
      {
        check: {
          ask: 'In I-PASS, which part is said first and why?',
          replies: [
            'Illness severity, so the most important fact cannot be lost',
            'Action list, because the tasks are what matter most',
            'Patient summary, since the story comes before anything else',
          ],
          right: 0,
          why: 'Starting with how sick he is sets how closely the next nurse must look. Details follow. The summary and tasks come after.',
        },
      },
      { say: 'Synthesis by receiver means you repeat what you heard. It feels slow. It is the quickest way to find out what was misheard.' },
      {
        say: 'Then do your own check. Do not assume the last nurse got everything right, and do not take it personally when you find something she missed.',
        board: {
          title: 'The first-look safety check',
          lines: [
            'Two identifiers: check the wristband and ask his name',
            'Allergy band on and matching the chart',
            'Bed low, brakes on, call light in reach',
            'Lines and tubes: where they go, no kinks',
            'Alarms on; oxygen at the ordered flow',
          ],
        },
      },
      {
        lab: {
          title: 'A bedside handoff for Mr. Alder',
          at: 1,
          intro: 'Come to the patient bed. The night nurse is giving you her report. Listen, then check what she said against what you see.',
          steps: [
            { do: 'Listen to the night nurse’s I-PASS', see: 'She says: Mr. Alder is a watcher. Day 2 after surgery. Needs his dressing checked at 8 and a walk by 10. Watch his breathing; he had low oxygen at 4 AM that came back up.' },
            {
              do: 'Say it back',
              ask: 'Which read-back is best?',
              replies: [
                'Okay, he is fine',
                'Watcher, day 2 post-op. Dressing at 8, walk by 10, watch breathing since low oxygen at 4',
                'Dressing and a walk. Got it',
              ],
              right: 1,
              why: 'It names his severity, the actions with times, and the watch item. A good read-back repeats the key facts so mistakes show up now.',
            },
            { do: 'Check the wristband and ask his name', see: 'The band reads Alder, with the same name and date of birth as the chart. He says his name and birth date correctly. The red allergy band is on his wrist.' },
            {
              do: 'Look at the room',
              ask: 'The bed is high, the call light is on the floor and his oxygen tubing is kinked. What do you do?',
              replies: [
                'Fix all three now: lower the bed, put the call light in reach, straighten the tube',
                'Note them for later',
                'Ask the night nurse to come back and fix them',
              ],
              right: 0,
              why: 'These are quick and they prevent harm. A fall from a high bed, an out-of-reach call light and a kinked line are the usual causes of avoidable problems.',
            },
            { do: 'Check his oxygen and breathing', see: 'Oxygen saturation 92% on 2 liters, respiratory rate 20. You note the morning number and compare it with the 4 AM dip the nurse mentioned.' },
          ],
          record: 'In your own words: what did the handoff tell you, and what did you check yourself?',
          after: 'A script, a read-back and your own eyes. That is how a shift begins safely.',
        },
      },
      {
        check: {
          ask: 'During handoff you find the allergy band is missing from his wrist, though the chart lists an allergy. What do you do?',
          replies: [
            'Chart the allergy and move on',
            'Get a correct band on before any medicine, and tell the nurse in charge',
            'Ask him to remember it for you',
          ],
          right: 1,
          why: 'The band is a safety net that others rely on. Fix it before any drug is given, and report the gap so the team knows how it happened.',
        },
      },
      { say: 'Handoff also happens when a patient moves to another unit or goes to surgery. The same script works, so practice it until it is a habit.' },
      { say: 'Be fair to the nurse leaving. Ask questions kindly, and write down what you learn. Everyone has been the tired one at 7 AM.' },
      { say: 'Do not discuss patients in the hallway, the elevator or the cafeteria. Keep handoff where only the people who need to hear can hear.' },
      {
        code: {
          title: 'Write a short handoff',
          kind: 'write',
          prompt: 'You are leaving at 3 PM. Write an I-PASS handoff of 40 to 130 words for a made-up patient, one line each starting I:, P:, A: and S:. Give his severity and one task with a time.',
          starter: '',
          tests: [
            { name: 'Starts four lines with I:, P:, A: and S: in order', uses: '^\\s*I:[\\s\\S]*^\\s*P:[\\s\\S]*^\\s*A:[\\s\\S]*^\\s*S:', flags: 'm' },
            { name: 'Names severity: stable, watcher or unstable', uses: '\\b(stable|watcher|unstable)\\b', flags: 'i' },
            { name: 'Gives a time for a task, such as 4 PM or by 5', uses: '\\b\\d{1,2}(:\\d{2})?\\s*(am|pm)?\\b', flags: 'i' },
            { name: 'Says what to watch for or do if it changes', uses: '\\b(if|watch|call)\\b', flags: 'i' },
            { name: 'Between 40 and 130 words', words: [40, 130] },
          ],
          hints: [
            'Start each of four lines with the letter and a colon: I:, P:, A:, S:.',
            'Put the severity word in the I line. In the A line give a task and a time. In the S line say what to watch and what to do if it changes.',
          ],
          solution: 'I: Watcher. He is stable now but could change.\nP: Mr. Chen, 74, admitted yesterday with pneumonia, on antibiotics by IV, oxygen at 2 liters, alert and oriented.\nA: Recheck oxygen level at 4 PM. Give his 5 PM antibiotic. Walk him once with help before dinner.\nS: Watch his breathing. If oxygen drops below 90% or he becomes confused, raise the head of the bed and call the provider right away.',
          review: 'Look for four labeled lines in order, a severity word first, a task with a time, and a clear what-to-watch-for and what-to-do-if line. No filler.',
          after: 'Short, ordered and specific. The next nurse can act on that in the first minute.',
        },
      },
      {
        note: {
          prompt: 'Write what I-PASS stands for, and the one thing you will always do after hearing a handoff.',
          example: 'Illness severity, patient summary, action list, situation awareness, synthesis. I will say it back and check the patient myself.',
        },
      },
      { pause: PAUSE },
      { say: 'Handoff is where your assessment skills pass to the next person. Done well, no one starts from scratch.' },
    ],
    recap: [
      'Handoff is a risk point. Do it at the bedside when you can, with a script, so that nothing is lost.',
      'I-PASS: illness severity, patient summary, action list, situation awareness, synthesis by the receiver.',
      'After handoff, check the patient yourself: two identifiers, allergy band, bed low, call light in reach, lines clear, alarms on.',
      'Keep it private and kind. Say it back to find mistakes now.',
    ],
    words: [
      { term: 'handoff', means: 'passing a patient’s care and information from one nurse to the next' },
      { term: 'I-PASS', means: 'a handoff script: illness severity, patient summary, action list, situation awareness, synthesis' },
      { term: 'watcher', means: 'a patient who is stable now but could get worse' },
      { term: 'read-back', means: 'repeating what you heard so errors are caught' },
      { term: 'two identifiers', means: 'two ways to confirm identity, such as name and date of birth' },
      { term: 'contingency', means: 'what to do if something changes' },
    ],
    homework: {
      deed: 'Write and say aloud an I-PASS handoff for a made-up patient',
      how: '1. Invent a patient with one problem, such as a day-2 hip surgery. 2. Write four lines, I, P, A, S, with a severity word and one task with a time. 3. Say it aloud to a friend and ask them to read it back. 4. Note what they got wrong or missed, and fix your wording. 5. Keep the final version to show later. Use no real person’s details.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs202-10',
    title: 'Admission assessment and the electronic chart',
    minutes: 14,
    goals: [
      'Complete the main parts of an admission nursing assessment',
      'Compare a home medicine list with the hospital orders',
      'Add up a fall-risk score and say what it means for care',
    ],
    steps: [
      {
        say: 'When a patient is admitted, the nurse does the first full assessment, and it begins the record that the whole team will read.',
        board: {
          title: 'NURS 202 · Lesson 10: Admission assessment',
          lines: [
            'The admission assessment sets the baseline',
            'It is entered in the electronic health record (EHR)',
            'Medicine reconciliation: home list versus orders',
            'Risk screens: falls, skin, pain, safety',
          ],
        },
      },
      { say: 'Our case is Mr. Chen, 74, sent up from the emergency department with pneumonia. You have about an hour to learn who he is and what he needs.' },
      {
        say: 'Nearly every U.S. hospital charts in an electronic health record. The admission assessment is forms and flowsheets that you fill in as you go.',
        board: {
          title: 'What the admission assessment covers',
          lines: [
            'Reason for admission, in his words, and the history',
            'Full head-to-toe, vital signs, height and weight',
            'Allergies and reactions · home medicines',
            'Fall risk, skin risk, pain, nutrition',
            'Advance directive, who to call, what he needs at home',
          ],
        },
      },
      { say: 'Before you start, wash your hands, introduce yourself and tell him what you are doing. A calm start makes a better history.' },
      { say: 'Enter what you find as you find it. Notes written hours later are less accurate, and the record is a legal document.' },
      { say: 'Ask who lives with him, who can help after discharge, and whether he feels safe at home. Planning to go home starts on the first day.' },
      {
        say: 'Allergies deserve special care. Record the drug and what actually happened: a rash, swelling, trouble breathing. A side effect is not an allergy.',
        board: {
          title: 'Recording an allergy',
          lines: [
            'The drug, food or latex',
            'The reaction: rash, hives, swelling, breathing trouble',
            'When it happened, if he remembers',
            'Check the allergy band matches the chart',
            'Ask again if the story sounds different',
          ],
        },
      },
      {
        check: {
          ask: 'A patient says he is allergic to penicillin because it upset his stomach as a child. How do you chart it?',
          replies: [
            'Penicillin allergy, with no detail',
            'Penicillin: nausea and stomach upset as a child; no rash or breathing trouble',
            'Leave it off because it is not a true allergy',
          ],
          right: 1,
          why: 'Chart exactly what he reported. The provider and pharmacist decide whether it is an allergy or a side effect. Detail also helps avoid stopping a good drug without a reason.',
        },
      },
      {
        say: 'Medicine reconciliation means comparing what he takes at home with what the hospital ordered. Differences go to the provider or pharmacist.',
        board: {
          title: 'Medicine reconciliation',
          lines: [
            'Get the list from the patient, a family member, bottles',
            'Check the pharmacy record when possible',
            'Compare with the admission orders',
            'Missing, duplicated, or changed doses: report',
            'Include over-the-counter drugs and herbs',
          ],
        },
      },
      {
        lab: {
          title: 'Reconciling Mr. Chen’s medicines',
          at: 2,
          intro: 'Come to the medication cart. Mr. Chen’s home list and his new hospital orders are both here. Compare them, line by line.',
          steps: [
            { do: 'Read the home list', see: 'Home list: lisinopril 10 mg daily, metformin 500 mg twice a day, aspirin 81 mg daily, and a daily herbal supplement, St. John’s wort.' },
            { do: 'Read the hospital orders', see: 'Orders: an IV antibiotic, lisinopril 10 mg daily, and insulin as needed. There are no orders for metformin, aspirin or the supplement.' },
            {
              do: 'Find the gaps',
              ask: 'Which is the right way to handle the metformin, aspirin and supplement that are not ordered?',
              replies: [
                'Assume the provider meant to stop them and say nothing',
                'Report each one to the provider or pharmacist and ask what to do',
                'Give them from his own bottles',
              ],
              right: 1,
              why: 'Not ordered might be on purpose or it might be an omission. Only the provider decides, so report each one. Never give drugs without an order.',
            },
            {
              do: 'Check the herb',
              ask: 'Why does the St. John’s wort matter?',
              replies: [
                'It does not, since herbs are harmless',
                'Herbs can interact with prescribed drugs, so the pharmacist should know',
                'It must be stopped by the nurse',
              ],
              right: 1,
              why: 'St. John’s wort changes how many medicines work. Herbs and supplements count as medicines for this purpose. The pharmacist and provider decide what to do.',
            },
          ],
          record: 'In your own words: what three differences did you find, and who did you tell?',
          after: 'Nothing was missed, because you checked every line. That is a safe admission.',
        },
      },
      {
        say: 'Falls are a leading cause of harm in hospitals. The Morse Fall Scale is one common screen. Facilities set their own cutoffs, and many use 45.',
        board: {
          title: 'Morse Fall Scale (points)',
          lines: [
            'History of falling: 25 · Second diagnosis: 15',
            'Walking aid: none 0 · cane or walker 15 · furniture 30',
            'IV or heparin lock: 20',
            'Gait: normal 0 · weak 10 · impaired 20',
            'Mental status: knows limits 0 · forgets limits 15',
          ],
        },
      },
      {
        solve: {
          title: 'Score a fall risk',
          prompt: 'Mr. Chen fell last year (25), has a second diagnosis (15), uses a cane (15), has no IV (0), walks normally (0) and knows his limits (0). What is his Morse score?',
          answer: 55,
          hints: ['Add the six scores.', '25 + 15 + 15 + 0 + 0 + 0.'],
          solution: '25 + 15 = 40. 40 + 15 = 55. The rest are zero. A score of 55 is above 45, a common cutoff for high risk, so use the fall precautions in your hospital’s plan.',
          after: 'A high score means bed alarm, non-slip socks, help to the bathroom and the call light in reach.',
        },
      },
      {
        check: {
          ask: 'Mr. Chen scores high for falls. Which action fits best?',
          replies: [
            'Keep the bed high so he can see out',
            'Non-slip socks, bed low, call light close, and help when he gets up',
            'Tell him to stay in bed and say nothing else',
          ],
          right: 1,
          why: 'These steps match the risks of weak balance and new surroundings. Telling him to stay in bed without a plan does not work when he needs the bathroom.',
        },
      },
      { say: 'Chart in the unit’s standard places, since the next nurse will look there. Flowsheets for vitals, a history form, and a notes section for the rest.' },
      { say: 'Ask about his own goals too: who will help him at home, whether he has an advance directive, and what matters most to him. Care is for a person.' },
      {
        explain: {
          ask: 'In your own words: why do you compare the home medicine list with the hospital orders, and what do you do with a difference?',
          look: ['home', 'orders', 'difference', 'report', 'provider'],
          model: 'Comparing the two lists finds medicines that were left out, duplicated or changed by accident. A difference is not fixed by the nurse. You report it to the provider or pharmacist, who decide, and you chart that you did.',
        },
      },
      { pause: PAUSE },
      { say: 'The admission assessment is the baseline. Every later nurse will compare against what you write today.' },
    ],
    recap: [
      'The admission assessment sets the baseline: history, exam, allergies, home medicines and risk screens, entered in the EHR as you go.',
      'Record an allergy with the drug and the actual reaction. Chart exactly what the patient said.',
      'Medicine reconciliation compares the home list with orders. Report every difference to the provider or pharmacist.',
      'Add the Morse Fall Scale and act on a high score with bed low, call light close, non-slip socks and help up.',
    ],
    words: [
      { term: 'EHR', means: 'electronic health record, the digital chart' },
      { term: 'admission assessment', means: 'the first full nursing assessment when a patient enters the hospital' },
      { term: 'reconciliation', means: 'comparing the home medicine list with hospital orders' },
      { term: 'Morse Fall Scale', means: 'a common score for the risk of a fall in the hospital' },
      { term: 'advance directive', means: 'a written statement of a person’s wishes for future care' },
      { term: 'precautions', means: 'steps taken to prevent a harm, such as a fall' },
    ],
    homework: {
      deed: 'Make a medicine and allergy list for yourself or a relative',
      how: '1. With permission, gather every prescription bottle, over-the-counter drug, vitamin and herb a household member takes. 2. For each write the name, strength, how often and what it is for. 3. Write any allergy with the exact reaction. 4. Add the doctor’s or pharmacy’s phone. 5. Note any one thing you would ask a pharmacist. Do not change any medicines. Keep the list private and up to date.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs202-11',
    title: 'When a patient gets worse: escalating care',
    minutes: 14,
    goals: [
      'Recognize the signs that a patient is getting worse',
      'Use the chain of command and a rapid response call',
      'Write a factual note about a change in condition',
    ],
    steps: [
      {
        say: 'Hospitals track patients who suddenly get worse. Most of them show warning signs for hours first. Your assessment is how those signs are found.',
        board: {
          title: 'NURS 202 · Lesson 11: Escalating care',
          lines: [
            'Warning signs usually come hours before a crisis',
            'Early warning scores and your own judgment',
            'Rapid response and the chain of command',
            'Document what you saw and who you told',
          ],
        },
      },
      { say: 'Our case is a patient, one day after surgery, who was well at noon. By 2 PM his heart rate is up, his pressure is down, and he seems confused.' },
      {
        say: 'Look for the pattern from Lesson 6: faster heart and breathing, falling pressure, new confusion, less urine. Any new change in thinking is a red flag.',
        board: {
          title: 'Signs a patient is getting worse',
          lines: [
            'Heart rate rising, blood pressure falling',
            'Breathing faster, or harder work to breathe',
            'New confusion or sleepiness',
            'Urine much lower than usual',
            'The nurse’s own feeling that something is wrong',
          ],
        },
      },
      { say: 'Many hospitals use an early warning score, like NEWS or MEWS, with points for each vital sign. A high total triggers a call. Learn yours.' },
      { say: 'But a score is not the only trigger. Nurses are taught: if you are worried, call. A nurse’s worry is a recognized early signal.' },
      {
        say: 'A rapid response team is a group, often an ICU nurse, a respiratory therapist and a physician, who come to any bedside when any staff member calls.',
        board: {
          title: 'Rapid response',
          lines: [
            'Any staff member can call it',
            'Many hospitals also let family call',
            'Call for changes in breathing, heart rate, pressure',
            'Call for new confusion or a feeling of danger',
            'Calling is never wrong if you were worried',
          ],
        },
      },
      {
        check: {
          ask: 'A patient seems more sleepy than an hour ago, though his numbers are all within normal ranges. What do you do?',
          replies: [
            'Wait, because the numbers are normal',
            'Call the provider or rapid response, since new sleepiness is a change',
            'Wake him up and chart that he is fine',
          ],
          right: 1,
          why: 'Numbers can lag behind the patient. New sleepiness or confusion is a change in condition and deserves a call. You are never wrong to ask for help.',
        },
      },
      {
        solve: {
          title: 'Urine output check',
          prompt: 'A patient weighs 70 kg. A common warning level is less than 0.5 mL of urine per kg per hour. What is the least urine you would expect in 4 hours?',
          answer: 140,
          unit: 'mL',
          hints: ['Find the hourly amount first: 0.5 × 70.', '35 mL per hour, for 4 hours.'],
          solution: '0.5 mL × 70 kg = 35 mL per hour. 35 × 4 = 140 mL in 4 hours. Less than that is a reason to report, along with the other findings.',
          after: 'Low urine means the kidneys are short of blood flow, which is often an early sign.',
        },
      },
      {
        check: {
          ask: 'Which description of a change in condition is most useful when you call?',
          replies: [
            'He looks worse and I am concerned',
            'Heart rate 118, up from 84 at noon; BP 96/54; new confusion since 2 PM',
            'His numbers are a little off',
          ],
          right: 1,
          why: 'Specific numbers, the change from before and the time give the provider something to act on. Worry matters, but numbers with a trend make the call stick.',
        },
      },
      {
        say: 'The chain of command is how you get an answer if the first person does not respond or does not act. It protects the patient, not your pride.',
        board: {
          title: 'The chain of command',
          lines: [
            'Call the provider using SBAR',
            'No answer, or no action? Call again, with the numbers',
            'Next: charge nurse or the nurse manager',
            'Still worried: rapid response or the next level',
            'Document each call, with the time and the reply',
          ],
        },
      },
      { say: 'Infection and bleeding are two common causes behind this pattern, but the nurse’s job is to notice and report, not to name the cause.' },
      {
        say: 'Use plain, specific words. A useful phrase is: I am worried about this patient, and I need you to come see him now. It is clear and respectful.',
      },
      {
        lab: {
          title: 'Mr. Alder gets worse',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder was fine at noon. Now something has changed. Assess, then decide how to call.',
          steps: [
            { do: 'Take his vital signs', see: 'Heart rate 118, BP 96/54, respiratory rate 26, temperature 101.2°F, SpO₂ 91%. At noon: heart rate 84, BP 128/76, rate 18.' },
            {
              do: 'Look at him',
              ask: 'He answers slowly and does not know the day. What does this add?',
              replies: [
                'Nothing, because he is old',
                'A new change in thinking. Report it as part of the pattern',
                'It means he needs more sleep',
              ],
              right: 1,
              why: 'New confusion with these numbers is serious. Do not blame age. A change from how he was at noon is the finding.',
            },
            { do: 'Work out the shock index', see: 'Heart rate 118 divided by systolic 96 is about 1.2. At noon it was 84 divided by 128, about 0.7. It has climbed well past 1.0.' },
            {
              do: 'Choose how to call',
              ask: 'The provider does not call back in ten minutes. What is the best next step?',
              replies: [
                'Keep waiting, since doctors are busy',
                'Call again, say the numbers, and follow the chain of command or call rapid response',
                'Chart that you called and move on',
              ],
              right: 1,
              why: 'A change this fast cannot wait. Call again with the numbers and use the chain of command or rapid response. Charting is needed, but it does not replace action.',
            },
          ],
          record: 'In your own words: what did you see, and which two facts would open your call?',
          after: 'You saw the pattern before a crisis. That is what the early signs are for.',
        },
      },
      { say: 'Families notice too. Many hospitals let a family member call rapid response if they see something wrong, and it is wise to tell them how.' },
      { say: 'While you wait, stay with him. Keep his head raised if breathing is hard, give oxygen as ordered, and have the chart ready for the team.' },
      {
        code: {
          title: 'Write a factual event note',
          kind: 'write',
          prompt: 'Write a note of 35 to 110 words about this change. Give the time, two measures, who you called, and what was ordered or said. Use facts, not guesses.',
          starter: '',
          tests: [
            { name: 'Gives a time, such as 2:15 PM', uses: '\\b\\d{1,2}:\\d{2}\\b', flags: 'i' },
            { name: 'Includes at least two numbers for vital signs', count: '\\b\\d{2,3}(/\\d{2,3})?\\b', min: 4 },
            { name: 'Says who you called', uses: '\\b(Dr\\.|provider|physician|charge nurse|rapid response|notified|called)\\b', flags: 'i' },
            { name: 'Avoids guesses like seems or appears anxious', lacks: '\\b(seems|seemed|appears|appeared|probably|anxious|dramatic)\\b', flags: 'i' },
            { name: 'Between 35 and 110 words', words: [35, 110] },
          ],
          hints: [
            'Start with the time and what you found: numbers and plain description.',
            'Then say who you called and what they said or ordered. Leave out opinions about why.',
          ],
          solution: '2:15 PM: Heart rate 118, BP 96/54, respiratory rate 26, SpO₂ 91%, temperature 101.2°F. Patient answered slowly and did not know the day. At 2:20 PM I called Dr. Lee using SBAR and gave these numbers. Dr. Lee ordered a blood test and a chest X-ray and said to come see him. Oxygen was raised to 3 liters as ordered. Patient stayed in bed with the head raised. I will recheck vital signs every 15 minutes.',
          review: 'Look for a time, numbers, plain description, who was called, what they said or ordered, and no guesses or labels about the patient.',
          after: 'Facts, times and names. That note will still make sense to a stranger a year from now.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-step plan for when you are worried about a patient and the first call gets no action.',
          example: 'Recheck and gather numbers, call again with SBAR, then use the chain of command or call rapid response. Chart each step.',
        },
      },
      { pause: PAUSE },
      { say: 'Speaking up is part of the job. The patients who do best are often those who had a nurse who noticed, and who would not stay quiet.' },
    ],
    recap: [
      'Warning signs, such as a rising heart rate, falling pressure, faster breathing, new confusion and low urine, usually come hours before a crisis.',
      'Any staff member can call a rapid response team. A worried nurse should always call.',
      'Use SBAR, then the chain of command if the first call gets no action. Document each call with time and reply.',
      'Write notes in facts and numbers, not guesses. Stay with the patient while help comes.',
    ],
    words: [
      { term: 'rapid response team', means: 'a hospital team that comes to any bedside when anyone calls' },
      { term: 'early warning score', means: 'a point system on vital signs that triggers a call when high' },
      { term: 'chain of command', means: 'the steps for getting action if the first call does not help' },
      { term: 'change in condition', means: 'a new worsening in how the patient is doing' },
      { term: 'urine output', means: 'how much urine a patient makes, a sign of kidney blood flow' },
      { term: 'event note', means: 'a factual chart entry about something that changed' },
    ],
    homework: {
      deed: 'Write a short plan for escalating a worsening patient',
      how: '1. Make up a patient with three worrying numbers. 2. Write the SBAR you would give on the first call. 3. Write what you would say if the first call gets no action. 4. List the people in your chain of command, using a hospital, an assisted living home, or a school nurse’s office as your model. 5. Write a three-line event note using only facts. Keep it as a page you can show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs202-12',
    title: 'Privacy, consent and care across cultures',
    minutes: 14,
    goals: [
      'Protect patient privacy in the hospital and outside it',
      'Examine a patient with consent, modesty and dignity',
      'Use teach-back and interpreters to be sure a patient understands',
    ],
    steps: [
      {
        say: 'Assessment means touching people and learning private things. That trust is a privilege. Today we practice how to keep it.',
        board: {
          title: 'NURS 202 · Lesson 12: Privacy and respect',
          lines: [
            'Privacy: who may know what',
            'Consent and dignity during an exam',
            'Culture, language and health literacy',
            'Teach-back: how you know he understood',
          ],
        },
      },
      { say: 'In the U.S., a law called HIPAA protects patient information. The simple idea: share only what is needed, only with people who need it for care.' },
      {
        say: 'Privacy is not only a rule about computers. It is also what you say in the hall, what you post online, and what you leave on a screen.',
        board: {
          title: 'Everyday privacy',
          lines: [
            'Look up only the patients you are caring for',
            'No talk about patients in halls, elevators or cafeterias',
            'Never post patient details or photos on social media',
            'Lock the screen when you step away',
            'Share the minimum needed for care',
          ],
        },
      },
      { say: 'The same goes for the patient’s own devices. A phone photo of a wound or a screen can be a breach, even if it was meant to help.' },
      { say: 'Even without a name, a story can identify a patient in a small town. When in doubt, leave it out.' },
      {
        check: {
          ask: 'A woman phones and says she is a patient’s daughter and asks for his test results. What is the best response?',
          replies: [
            'Give the results, since she is family',
            'Say you cannot share without his permission, then offer to ask him or take a message',
            'Hang up without saying anything',
          ],
          right: 1,
          why: 'Family is not automatic permission. Follow your hospital’s policy. Offer to ask the patient or pass a message, and be kind about it.',
        },
      },
      {
        say: 'Consent for an exam is simple and constant. Explain what you will do, ask permission, and give him the choice to say stop. Do this every time.',
        board: {
          title: 'Consent and dignity at the bedside',
          lines: [
            'Knock, introduce yourself, and say what you will do',
            'Ask: may I listen to your chest now?',
            'Close the door or curtain; expose only one area at a time',
            'Tell him before touching; stop if he asks',
            'Offer a chaperone if he or you would feel better',
          ],
        },
      },
      { say: 'Be aware that some patients have experienced harm or abuse. Telling them step by step what you will do, and asking, helps everyone feel safe.' },
      {
        lab: {
          title: 'An exam with consent and dignity',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder needs a chest and abdominal exam. Do it so he stays comfortable and in control.',
          steps: [
            { do: 'Knock and introduce yourself', see: 'He looks up. You say your name and role, wash your hands, and check his wristband. He says he is a little nervous.' },
            {
              do: 'Explain and ask permission',
              ask: 'Which is the best way to begin the exam?',
              replies: [
                'Lift his gown and begin listening',
                'Explain what you will do and ask: May I listen to your chest now?',
                'Tell him it will only take a second',
              ],
              right: 1,
              why: 'He has a right to know and to say no. Explaining, then asking, builds trust. It also makes him more likely to tell you what hurts.',
            },
            { do: 'Close the curtain and cover him', see: 'You pull the curtain and keep the blanket over his legs. You expose only his chest, and then cover it again before moving to the abdomen.' },
            {
              do: 'He says it hurts when you press',
              ask: 'He flinches and says stop. What do you do?',
              replies: [
                'Press once more to be sure',
                'Stop at once, thank him, and note where it hurt and what he said',
                'Tell him it is just part of the exam',
              ],
              right: 1,
              why: 'Stopping respects him and is part of the finding. Chart where it hurt and what he said. Telling him to hold on breaks trust.',
            },
          ],
          record: 'In your own words: what three words or actions made him feel safe?',
          after: 'Consent and dignity cost seconds and buy trust. Patients tell nurses more when they feel respected.',
        },
      },
      { say: 'Ask what name he likes and what pronouns he uses. Small signs of respect open people up faster than any technique.' },
      { say: 'People come to care with different languages, customs and fears. Cultural humility means asking, not assuming, and learning from the patient.' },
      {
        say: 'Use a qualified interpreter for any patient who needs one. Most hospitals provide one by phone or video. Do not rely on a child or a stranger.',
        board: {
          title: 'Language and understanding',
          lines: [
            'Use a trained interpreter; look at the patient, not the screen',
            'Speak in short, plain sentences',
            'Ask what the patient calls his illness and what worries him',
            'Teach-back: ask him to explain it in his own words',
            'Say: I want to be sure I explained it well',
          ],
        },
      },
      {
        check: {
          ask: 'You explain a new pill and ask, Do you understand? He says yes. What is the best next step?',
          replies: [
            'Move on, since he said yes',
            'Ask him to tell you in his own words how he will take it',
            'Repeat the same explanation louder',
          ],
          right: 1,
          why: 'A yes does not prove understanding. Teach-back shows what he heard, and any gap is yours to fix kindly.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is teach-back, and why use it instead of asking, do you understand?',
          look: ['own words', 'explain', 'understand', 'nod', 'check'],
          model: 'Teach-back means asking the patient to explain the plan in his own words. People often nod and say yes even when they are lost. Teach-back shows whether my explanation worked, and puts the blame on me, not on him.',
        },
      },
      {
        code: {
          title: 'Reply to a caller',
          kind: 'write',
          prompt: 'A caller says she is a patient’s sister and wants to know how he is doing. Write what you say, in 30 to 90 words: kind, firm, and offering a next step.',
          starter: '',
          tests: [
            { name: 'Says you cannot share without his permission or policy', uses: '\\b(cannot|can’t|can\'t|not able|unable|not allowed)\\b[\\s\\S]*\\b(permission|policy|consent|share|release|tell)\\b', flags: 'i' },
            { name: 'Offers a next step: ask him, take a message or give a number', uses: '\\b(ask him|ask the patient|message|number|call back|contact|nurse in charge|ask)\\b', flags: 'i' },
            { name: 'Shows kindness', uses: '\\b(thank|sorry|understand|worried|glad|appreciate)\\b', flags: 'i' },
            { name: 'Does not give any medical details like blood pressure or results', lacks: '\\b(blood pressure|results|diagnosis|resting comfortably|surgery went)\\b', flags: 'i' },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Begin kindly, then say you are not able to share details without his permission.',
            'Finish with something you can do: ask him if he wants you to call her, or take a message.',
          ],
          solution: 'Thank you for calling. I understand you are worried about your brother. I am sorry, but I am not able to share any information about a patient without his permission. What I can do is ask him whether he would like me to call you, or I can take a message and give it to him. Please leave your name and number, and I will make sure the nurse in charge knows you called.',
          review: 'Look for kindness first, a clear no to sharing, no hint of his condition (even confirming he is here may be policy-limited), and a real next step.',
          after: 'A kind no with a real offer. People remember how they were treated more than what they were told.',
        },
      },
      { say: 'Written materials help, but only if he can read them. Use plain words, large print and pictures, and check that he can read what you give him.' },
      { pause: PAUSE },
      { say: 'Privacy, consent and respect are not extras. They are what make people willing to tell you the truth, and the truth is what you assess.' },
    ],
    recap: [
      'Share only the minimum needed, only with people involved in care. Do not talk about patients in public or post online.',
      'Explain, ask permission and cover him at every exam. Stop if he asks and chart what he said.',
      'Use a trained interpreter, plain short sentences and respect for his customs and beliefs.',
      'Teach-back asks him to explain the plan in his own words, so you know it worked.',
    ],
    words: [
      { term: 'HIPAA', means: 'a U.S. law that protects the privacy of health information' },
      { term: 'consent', means: 'a patient’s informed agreement to care' },
      { term: 'chaperone', means: 'a second staff member present during a sensitive exam' },
      { term: 'cultural humility', means: 'respectful curiosity about each person’s background and beliefs' },
      { term: 'health literacy', means: 'how well a person can find and use health information' },
      { term: 'teach-back', means: 'asking the patient to explain the plan in his own words' },
    ],
    homework: {
      deed: 'Practice teach-back with someone about a simple plan',
      how: '1. Choose a simple health instruction, such as how to use a pill organizer or when to call a doctor about a fever. 2. Explain it in plain words to a willing friend or relative in under two minutes. 3. Ask them to explain it back in their own words. 4. Write what they got right and what you need to say better. 5. Explain it again and write the improvement. Do not give medical advice about their own health.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs202-13',
    title: 'Project: plan your personal health baseline',
    minutes: 13,
    goals: [
      'Choose the parts of a personal health baseline record and why each matters',
      'Set up a method for measuring that you can repeat the same way each day',
      'Plan the privacy and safety rules for a project about your own health',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you will build one real thing in your own life: a Personal Health Baseline Record. Today we plan it.',
        board: {
          title: 'NURS 202 · Lesson 13: Plan the project',
          lines: [
            'The project: a Personal Health Baseline Record',
            'It is about you, built from what you have learned',
            'Four sittings: plan, do, check, show',
            'You will keep it, and use it',
          ],
        },
      },
      { say: 'Every skill in this class comes back to one idea: know what is normal for this person, so you can spot a change. This project applies it to you.' },
      { say: 'It is practice and a useful record. It is not a medical test and it will not diagnose anything. If you feel unwell, see a real clinician.' },
      {
        say: 'The record has four parts. Each one uses a skill from this course, and each one is something a real nurse or a real patient would use.',
        board: {
          title: 'The four parts of your record',
          lines: [
            '1. A 7-day baseline: resting pulse and breathing rate',
            '2. A one-page history: past illness, family, habits',
            '3. A medicine and allergy list, with reactions',
            '4. A visit script: SBAR for a real appointment',
          ],
        },
      },
      { say: 'Part one is a baseline from your own pulse and breathing. Part two uses Lesson 1, part three Lesson 10 and part four the SBAR of Lesson 4.' },
      {
        say: 'Good data needs a fixed method. If you measure after coffee one day and after sleep the next, the numbers differ for reasons that are not health.',
        board: {
          title: 'A repeatable method',
          lines: [
            'Same time of day, once a day for 7 days',
            'Sit quietly for 5 minutes first',
            'Same position, same wrist, same clock or timer',
            'Pulse: two fingers, never the thumb',
            'Write the number and what you did before',
          ],
        },
      },
      { say: 'Choose a fixed time that fits your life, such as before dinner, and set a phone reminder. A project that relies on memory fails by day three.' },
      {
        solve: {
          title: 'Count a pulse from 15 seconds',
          prompt: 'You count 19 beats at the wrist in 15 seconds while sitting at rest. What is your pulse, in beats per minute?',
          answer: 76,
          unit: 'beats per minute',
          hints: ['There are four 15-second periods in a minute.', '19 × 4.'],
          solution: '19 × 4 = 76 beats per minute. For a steady pulse, counting 15 seconds and multiplying by 4 is quick. Count 30 seconds and double it for better accuracy, or a full minute if the rhythm is uneven.',
          after: 'Your result will vary a few beats from day to day. That is normal, and it is exactly why you need a week of data.',
        },
      },
      {
        check: {
          ask: 'You measure your pulse on Monday right after climbing stairs, and on Tuesday after resting. What is wrong with this plan?',
          replies: [
            'Nothing. Pulse is always the same',
            'Conditions differ, so the numbers cannot be fairly compared',
            'You should use your thumb',
          ],
          right: 1,
          why: 'Activity changes the pulse. A baseline needs the same conditions each time: rested, seated, same time. Otherwise you are measuring what you did, not how you are.',
        },
      },
      { say: 'Part two is your history. Fill in what you know, and ask a family member for the rest. Ask with respect, and stop if they prefer not to say.' },
      { say: 'Keep each part to one page. A short record that you finish is worth more than a long one you abandon.' },
      {
        say: 'Part four is a visit script. If you have a real checkup soon, write it for that. If not, write it for a made-up visit about a common problem.',
        board: {
          title: 'A short SBAR for an appointment',
          lines: [
            'S: why I am here, in a sentence',
            'B: what I have had, what I take, my allergies',
            'A: what I have noticed and for how long',
            'R: what I would like to ask or decide',
          ],
        },
      },
      {
        say: 'Privacy matters when the subject is you, too. Do not put a social security number, insurance number or full birth date in anything you will share.',
        board: {
          title: 'Safety and privacy rules',
          lines: [
            'This is practice, not diagnosis or treatment',
            'Chest pain, fainting, or trouble breathing: get help, not a log',
            'No ID numbers in anything you share',
            'Ask relatives before using their health stories',
            'Do not change any medicine without a clinician',
          ],
        },
      },
      {
        check: {
          ask: 'On day 4 of your log, you feel chest pain and dizziness. What do you do?',
          replies: [
            'Finish the log first, so the project is complete',
            'Stop the project and get medical help right away',
            'Note it in the log and wait to see if it passes',
          ],
          right: 1,
          why: 'Symptoms like chest pain or fainting need real medical help right away. No project matters more than that. Your record can wait, and you can add what happened later.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in four numbered lines (1. to 4.), 40 to 120 words in all: what you will measure, when, how, and one privacy or safety rule.',
          starter: '',
          tests: [
            { name: 'Four numbered lines: 1. 2. 3. 4.', uses: '^\\s*1[.)][\\s\\S]*^\\s*2[.)][\\s\\S]*^\\s*3[.)][\\s\\S]*^\\s*4[.)]', flags: 'm' },
            { name: 'Mentions pulse or breathing', uses: '\\b(pulse|breathing|respiratory)\\b', flags: 'i' },
            { name: 'Gives a time of day and seven days', uses: '\\b(7|seven)\\b[\\s\\S]*\\b(day|days)\\b|\\b(day|days)\\b[\\s\\S]*\\b(7|seven)\\b', flags: 'i' },
            { name: 'States a privacy or safety rule', uses: '\\b(private|privacy|safe|safety|permission|not share|no id|doctor|clinician)\\b', flags: 'i' },
            { name: 'Between 40 and 120 words', words: [40, 120] },
          ],
          hints: [
            'Number four lines. Line 1 might say what you measure, line 2 when, line 3 how, line 4 your rule.',
            'Include the number of days and a rule such as: if I feel unwell I see a clinician, and I keep this private.',
          ],
          solution: '1. I will measure my resting pulse and breathing rate once a day.\n2. I will do it for seven days at 6 PM, before dinner, after sitting quietly for five minutes.\n3. I will count my pulse for 30 seconds at the wrist and double it, and then count breaths for 30 seconds with my fingers still on my wrist, so I do not change my breathing on purpose, then write what I did before.\n4. This is practice, not diagnosis. If I feel unwell I will see a clinician, and I will keep the record private.',
          review: 'Look for four numbered lines, one clear measure, a repeatable time and method, and a real safety or privacy rule.',
          after: 'A clear plan is half the project. Tomorrow you start collecting real data.',
        },
      },
      {
        note: {
          prompt: 'Write the time of day you will measure each day, and the one thing that will remind you.',
          example: 'Before dinner, 6 PM. A phone reminder and my pulse card by the kitchen table.',
        },
      },
      { pause: PAUSE },
      { say: 'Good plans are small. Seven days, two measures and one page of history is enough to be useful and finish.' },
    ],
    recap: [
      'The project is a Personal Health Baseline Record: seven days of pulse and breathing, a history page, a medicine list and an SBAR for a visit.',
      'A baseline needs the same conditions each time: rested, seated, same time of day and the same method, with notes on what you did before.',
      'Count a steady pulse for 15 seconds and multiply by 4, or count 30 seconds and double it.',
      'This is practice, not diagnosis. Chest pain, fainting or trouble breathing means get help now. Keep your record private.',
    ],
    words: [
      { term: 'baseline', means: 'what is usual for a person, used to notice change' },
      { term: 'resting pulse', means: 'heartbeats per minute after sitting quietly for several minutes' },
      { term: 'protocol', means: 'a fixed method that is repeated the same way each time' },
      { term: 'SBAR', means: 'situation, background, assessment, recommendation' },
      { term: 'health record', means: 'a written account of a person’s health and care' },
    ],
    homework: {
      deed: 'Write your project plan and set a daily reminder',
      how: '1. Write your four-line plan, as in the exercise. 2. Choose a time of day and set a daily phone alarm for the next seven days. 3. Make a log: a sheet of paper or spreadsheet with columns for date, time, pulse, breaths per minute and what you did before. 4. Draw a rough outline of the one-page history with headings from Lesson 1. 5. Write the safety rule at the top of the page. Keep all of this for the next lessons.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs202-14',
    title: 'Project: collect your baseline and history',
    minutes: 14,
    goals: [
      'Measure a pulse and a breathing rate correctly on yourself',
      'Fill in a health history page using open and closed questions',
      'Average a week of readings and record what you did before each one',
    ],
    steps: [
      {
        say: 'Today you collect. Seven days of readings, a history page and a medicine list. We start with the technique, then talk about the data.',
        board: {
          title: 'NURS 202 · Lesson 14: Collect your data',
          lines: [
            'Technique: a clean pulse and breathing count',
            'Part 1: seven days of numbers, each with a note',
            'Parts 2 and 3: history and medicine list',
            'Be honest with the data, even if it looks odd',
          ],
        },
      },
      { say: 'You begin the log today, and it will take about two minutes a day. The history and lists take one sitting. Do the log first, because it needs days.' },
      {
        lab: {
          title: 'Taking a clean pulse and breathing rate',
          at: 0,
          intro: 'Come to the demonstration table. We will practice on the model: find a pulse, count it, and count breathing without announcing it.',
          steps: [
            { do: 'Find the radial pulse', see: 'Turn the palm up. Lay two fingers on the thumb side of the wrist, just below the crease. You feel a steady tap. Your thumb has its own pulse, so never use it.' },
            {
              do: 'Count for 30 seconds',
              ask: 'You count 36 beats in 30 seconds with a steady rhythm. What is the rate?',
              replies: ['36 beats per minute', '72 beats per minute', '18 beats per minute'],
              right: 1,
              why: '36 in half a minute is 72 in a minute. Doubling a 30-second count works only if the rhythm is steady. If it is irregular, count a full minute.',
            },
            { do: 'Note the rhythm and strength', see: 'The beats are evenly spaced and the same strength each time. That is regular and strong. You chart it as regular rhythm, strong.' },
            { do: 'Keep your fingers on the wrist and watch the chest', see: 'You do not announce it. The chest rises and falls 4 times in 15 seconds. That is 16 breaths a minute, within the usual range for an adult at rest.' },
            {
              do: 'Write down what you did before',
              ask: 'Why record what you did before each reading?',
              replies: [
                'It does not matter, so skip it',
                'Coffee, stairs or poor sleep change the numbers, and the note explains them',
                'It makes the log look longer',
              ],
              right: 1,
              why: 'A note turns an odd number into an explained one. Without it, a high reading just looks like a problem.',
            },
          ],
          record: 'In your own words: what are the three steps of getting a clean reading, and which one is easiest to get wrong?',
          after: 'Clean technique is what makes seven small numbers worth keeping.',
        },
      },
      { say: 'Do the measures at the same time each day, and do not look at the clock until you start counting. Start the timer and begin with the next beat.' },
      { say: 'A usual adult resting pulse is about 60 to 100 beats a minute, and breathing about 12 to 20. Some healthy people, such as athletes, sit outside it.' },
      {
        say: 'Part two is the history page. Use the parts of Lesson 1, written in short lines, and ask a relative for what you do not know.',
        board: {
          title: 'Your one-page history',
          lines: [
            'Past illnesses, surgeries and injuries, with years',
            'Family history: parents, siblings, grandparents',
            'Habits: sleep, activity, tobacco, alcohol, caffeine',
            'Vaccines you know of, and what you do not know',
            'Questions you want to ask a clinician',
          ],
        },
      },
      {
        say: 'Write the history in short lines, and date it. If you do not know something, write unknown. That is a fine answer, and it shows what to ask.',
        board: {
          title: 'Good record keeping',
          lines: [
            'Date and time beside every reading',
            'Short lines, plain words',
            'Unknown is an honest answer',
            'A missed day stays blank',
            'Photograph the page as a backup',
          ],
        },
      },
      { say: 'For family history, use open questions with a relative: tell me about health problems in our family. Then close in on ages and conditions.' },
      {
        check: {
          ask: 'You ask a relative, Does heart disease run in our family? He says, Not really. What is a better follow-up?',
          replies: [
            'Accept it and write none',
            'Ask who had heart trouble, what and at what age, with open and closed questions',
            'Tell him that he is wrong',
          ],
          right: 1,
          why: 'Not really is vague. Specific follow-ups find the heart attack at 55 that he forgot to mention. Ages matter, because early disease in family is what counts most.',
        },
      },
      {
        say: 'Part three is the list from Lesson 10. Gather every bottle you take, vitamins too. Write name, strength, how often and why, then allergies.',
        board: {
          title: 'Medicine and allergy list',
          lines: [
            'Name, strength, how often, what it is for',
            'Over-the-counter drugs, vitamins and herbs too',
            'Allergy: the substance and the actual reaction',
            'Date of the list; update when anything changes',
            'Pharmacy and clinician phone numbers',
          ],
        },
      },
      {
        check: {
          ask: 'You count 17 beats in 15 seconds with a steady rhythm. What is the pulse?',
          replies: ['17 beats per minute', '34 beats per minute', '68 beats per minute'],
          right: 2,
          why: '17 beats in 15 seconds is 17 × 4 = 68 per minute. Multiplying by 2 would be for a 30-second count, and the raw count is not a rate.',
        },
      },
      {
        solve: {
          title: 'Average a week of pulses',
          prompt: 'Resting pulses over 7 days: 72, 74, 70, 76, 73, 75, 72. What is the average, to one decimal place?',
          answer: 73.1,
          tolerance: 0.1,
          unit: 'beats per minute',
          hints: ['Add all seven numbers first.', 'The sum is 512. Divide by 7.'],
          solution: '72 + 74 + 70 + 76 + 73 + 75 + 72 = 512. 512 ÷ 7 = 73.1 beats per minute. Your baseline is the average and also the range: here 70 to 76.',
          after: 'Report your baseline as a range, not one number: usually about 73, within 70 to 76.',
        },
      },
      { say: 'Small details count. Write the date and time next to every reading, and note poor sleep, stress, illness, caffeine or exercise before it.' },
      { say: 'If you miss a day, leave it blank and say so. Never fill in a number you did not measure. An honest gap is better than a made-up reading.' },
      {
        explain: {
          ask: 'In your own words: why do you write down what you did before each reading, and why must you never invent a missing day?',
          look: ['explain', 'coffee', 'honest', 'gap', 'trust'],
          model: 'Notes explain odd numbers, like a high pulse after stairs or coffee. And a made-up number ruins the data, and your trust in it. An honest gap is useful, because it shows what really happened.',
        },
      },
      { pause: PAUSE },
      { say: 'Back up your work. A photo of your paper log each day means a spilled drink cannot cost you the week.' },
      { say: 'You are now your own first patient. Treat the data with the same care you would give anyone else’s chart.' },
    ],
    recap: [
      'Find a radial pulse with two fingers, never the thumb. Count 30 seconds and double for a steady rhythm, or count a full minute.',
      'Count breathing without announcing it. A usual adult range at rest is about 12 to 20 breaths a minute.',
      'Record what you did before each reading. Notes explain odd numbers.',
      'Never invent a missing day. Report your baseline as an average and a range.',
    ],
    words: [
      { term: 'radial pulse', means: 'the pulse felt on the thumb side of the wrist' },
      { term: 'rhythm', means: 'whether beats are evenly spaced or irregular' },
      { term: 'average', means: 'the sum of readings divided by how many there are' },
      { term: 'range', means: 'the lowest and highest readings' },
      { term: 'family history', means: 'health conditions that run in a person’s blood relatives' },
    ],
    homework: {
      deed: 'Start the 7-day log and draft your history and medicine list',
      how: '1. At your set time each day, sit five minutes, count pulse for 30 seconds and double it, then count breaths for 30 seconds and double it. 2. Write both numbers and what you did before. 3. Write a first draft of your one-page history. 4. Gather your medicine bottles and write the list with allergies and reactions. 5. Ask one relative one family history question, using an open question first. Do not skip days; mark missed ones blank.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs202-15',
    title: 'Project: check your data and improve it',
    minutes: 13,
    goals: [
      'Look for patterns and outliers in your week of readings',
      'Decide which numbers to keep, explain or retake',
      'Know which changes need a clinician and which need only a note',
    ],
    steps: [
      {
        say: 'You have a week of data. Today you check it the way a nurse checks a flowsheet: look for patterns, spot the odd ones out, and ask what they mean.',
        board: {
          title: 'NURS 202 · Lesson 15: Check and improve',
          lines: [
            'Look at the whole week: the trend and the range',
            'Find outliers and ask why',
            'Fix what is fixable: method, not numbers',
            'Know what needs a clinician',
          ],
        },
      },
      { say: 'Seven numbers will not prove anything. They show a pattern for you, in a week. Longer records are stronger, so you may keep going.' },
      { say: 'First lay out the log and read it from top to bottom. Do the numbers hold steady, drift up or down, or jump around? Say it in a sentence.' },
      {
        say: 'An outlier is a reading far from the others. Do not delete it. Read your note: stairs, coffee, a poor night’s sleep, a rushed count?',
        board: {
          title: 'Checking one odd reading',
          lines: [
            'Read the note: what happened before?',
            'Was the method the same as other days?',
            'Retake it after proper rest if you can',
            'If it is explained, mark it and report it separately',
            'If it is not explained, keep it and watch',
          ],
        },
      },
      {
        solve: {
          title: 'The average without the outlier',
          prompt: 'Pulses over 7 days: 72, 74, 70, 98, 73, 75, 72. The 98 was taken right after climbing stairs. Without that reading, what is the average of the other six, to one decimal place?',
          answer: 72.7,
          tolerance: 0.1,
          unit: 'beats per minute',
          hints: ['Leave out the 98 and add the other six: 72, 74, 70, 73, 75, 72.', 'The sum is 436. Divide by 6.'],
          solution: '72 + 74 + 70 + 73 + 75 + 72 = 436. 436 ÷ 6 = 72.7. Report both: the average of properly rested readings is 72.7, and one reading of 98 after stairs is marked and explained.',
          after: 'You did not hide the 98. You explained it, and kept the baseline fair.',
        },
      },
      {
        check: {
          ask: 'One day’s pulse was 98 and your note says nothing. All other days were 70 to 76. What is the best move?',
          replies: [
            'Delete it so the log looks clean',
            'Keep it, mark it as unexplained, and retake it after proper rest',
            'Raise all the other numbers to match',
          ],
          right: 1,
          why: 'Never delete data to look tidy. Mark it, try to explain it, and recheck under the right conditions. The honest record is worth more than a perfect one.',
        },
      },
      { say: 'Compare the first days with the last. People often relax into the routine, so later days can run lower. That is worth a sentence.' },
      { say: 'Next check the method. Did you measure at the same time each day? Did your counts look rushed? If your technique changed, say so in your notes.' },
      {
        say: 'Improve what you can. Maybe a better time of day, a timer instead of a clock, or a clearer note. You may extend the log for another week, too.',
        board: {
          title: 'Improving your record',
          lines: [
            'Fix the method: same time, timer, rested',
            'Add missing notes while you still remember',
            'Fill gaps honestly: blank, not guessed',
            'Add a second week if the first was patchy',
            'Ask someone to read it for clarity',
          ],
        },
      },
      { say: 'If you have a smartwatch, you may compare it with your count. Differences of a few beats are normal. Trust your hands for the project.' },
      {
        say: 'Now the key limit. Your baseline tells you what is usual for you. It cannot tell you what is wrong. Only a clinician can interpret symptoms.',
        board: {
          title: 'When to get real help',
          lines: [
            'Chest pain, pressure, fainting, trouble breathing: now',
            'Resting pulse often above 100 or below 50 with symptoms',
            'Sudden confusion, weakness on one side, trouble speaking',
            'Anything that worries you: call a clinician',
            'Do not wait for the log to decide',
          ],
        },
      },
      { say: 'In an emergency in the U.S., call 911. For advice that is not urgent, call your clinic or a nurse advice line, which many offer.' },
      {
        check: {
          ask: 'Your resting pulse log is steady at 74, but today you feel dizzy and your chest feels tight. What is the right step?',
          replies: [
            'Log it and compare tomorrow',
            'Treat it as an emergency possibility and call for help; the log does not decide',
            'Wait an hour and recount your pulse',
          ],
          right: 1,
          why: 'Symptoms outweigh any past numbers. Chest tightness with dizziness needs urgent help. A steady baseline cannot reassure you when you feel this way.',
        },
      },
      {
        code: {
          title: 'Write what your log shows',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences (40 to 110 words) saying what a week of pulse readings shows: the average or range, one odd reading and why, and what you would still ask a clinician.',
          starter: '',
          tests: [
            { name: 'Gives at least two numbers', count: '\\b\\d{2,3}(\\.\\d)?\\b', min: 2 },
            { name: 'Mentions average, range or between', uses: '\\b(average|range|between|from)\\b', flags: 'i' },
            { name: 'Explains an odd reading', uses: '\\b(because|after|due to|explained|stairs|coffee|sleep)\\b', flags: 'i' },
            { name: 'Mentions a clinician or doctor', uses: '\\b(clinician|doctor|nurse|provider)\\b', flags: 'i' },
            { name: 'Between 3 and 5 sentences', sentences: [3, 5] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'First sentence: the average or range. Second: the odd reading and the reason from your note.',
            'End by saying what you would ask a clinician, and that this is practice and not a diagnosis.',
          ],
          solution: 'Over seven days my resting pulse averaged 72.7 beats per minute, with a range from 70 to 75 for the six rested readings. One reading of 98 was taken right after climbing stairs, so I marked it and kept it separately. The pattern was steady with no upward drift. This is practice, not a diagnosis, but I would still ask a clinician what a usual range is for someone my age and activity level.',
          review: 'Look for numbers, a clear summary, one outlier explained honestly, and a sensible limit: it does not claim a diagnosis and names a clinician.',
          after: 'A clear, honest summary. That is the paragraph that goes at the top of your record.',
        },
      },
      {
        note: {
          prompt: 'Write the one thing you would change about your method for the next week, and why.',
          example: 'Use a phone timer for the 30 seconds, because I rushed on Thursday.',
        },
      },
      { say: 'A reviewer helps. Ask a friend to read your summary and say what they understood. If they are confused, your wording needs work, not them.' },
      { pause: PAUSE },
      { say: 'Checking your own work is a habit that makes you trusted. Next lesson you finish the record and show it.' },
    ],
    recap: [
      'Read the whole log first: steady, drifting or jumping. Report the average and the range.',
      'Never delete an outlier. Read the note, retake it under good conditions, and mark it explained or unexplained.',
      'Improve the method, not the numbers: same time, timer, rested, honest gaps.',
      'A baseline cannot say what is wrong. Chest pain, fainting or trouble breathing means get help now, whatever the log says.',
    ],
    words: [
      { term: 'outlier', means: 'a reading far from the others' },
      { term: 'drift', means: 'a slow change in one direction over days' },
      { term: 'unexplained', means: 'a result with no known cause in your notes' },
      { term: 'emergency', means: 'a danger needing immediate help, such as calling 911 in the U.S.' },
      { term: 'interpret', means: 'decide what a finding means, which only a clinician does' },
    ],
    homework: {
      deed: 'Review your log, fix your method, and write a summary paragraph',
      how: '1. Read your seven days of readings from top to bottom. 2. Work out the average and the range of the properly rested readings. 3. Find any outlier, read its note, and retake it under good conditions if you can. 4. Write a 3 to 5 sentence summary using numbers. 5. Write one change you will make to your method. Keep the log and the summary together for the final lesson.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs202-16',
    title: 'Project: finish it, show it and say it well',
    minutes: 13,
    goals: [
      'Assemble your Personal Health Baseline Record into one clear page set',
      'Describe it on a résumé or in an interview honestly',
      'Choose what to learn next on the road to nursing',
    ],
    steps: [
      {
        say: 'This is the last lesson of the course. Today you finish your record, you learn to talk about it honestly, and you plan what comes next.',
        board: {
          title: 'NURS 202 · Lesson 16: Finish and show',
          lines: [
            'Assemble the four parts into a short packet',
            'Make it clear and private',
            'Say it honestly on a résumé and in an interview',
            'Choose the next step',
          ],
        },
      },
      {
        say: 'Put it together in this order: a short summary, the log with its average and range, the history, the medicine list and the visit script.',
        board: {
          title: 'The packet, in order',
          lines: [
            'Summary: three sentences with numbers',
            'Log: seven days, average, range, notes',
            'One-page history',
            'Medicine and allergy list, dated',
            'Visit script: SBAR for an appointment',
          ],
        },
      },
      { say: 'Read your own packet once as if you were a stranger. If you would not know what a number means, add a label.' },
      { say: 'Make it easy to read. Large headings, short lines, the date at the top. A clinician has two minutes, and a clear page respects that.' },
      {
        say: 'Before you share anything, strip out what is not needed. Leave identifying numbers, like insurance or social security, out of any copy.',
        board: {
          title: 'Before you share it',
          lines: [
            'Remove ID, insurance and account numbers',
            'Share only the parts the person needs',
            'Keep one private copy of everything',
            'Never share another person’s story without permission',
            'Update it when something changes',
          ],
        },
      },
      {
        check: {
          ask: 'You want to show your packet to a clinic. Which is the best way?',
          replies: [
            'Post it online so any clinic can find it',
            'Bring a copy with no ID numbers and share only the parts that matter',
            'Give them your only copy',
          ],
          right: 1,
          why: 'Share with intention, remove identifiers, and keep your own copy. The packet is yours, and you decide who sees it.',
        },
      },
      { say: 'You can also show it in a portfolio or a nursing school application as an example of care and organization, with the same honest wording.' },
      { say: 'Now the honest part. You can describe what you did and what you learned. You cannot claim clinical experience you did not have.' },
      {
        say: 'On a résumé or application, name the project, the skills and a number. Never call yourself a nurse or say you assessed patients.',
        board: {
          title: 'Saying it honestly',
          lines: [
            'Name the work: personal health baseline record',
            'Name the skills: pulse, breathing, history, SBAR',
            'Give a number: seven days, two measures',
            'Do not claim patient care or clinical hours',
            'Say what you learned, plainly',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the most honest and useful on an application?',
          replies: [
            'Performed patient assessments and reported to physicians',
            'Built a 7-day personal health record; practiced pulse counts and an SBAR script',
            'Expert in health assessment',
          ],
          right: 1,
          why: 'It says what you did, how long and which skills. The others claim experience on real patients that a course project is not.',
        },
      },
      { say: 'In an interview you may hear, tell me about a project. A good answer has four parts: the aim, what you did, what you found, what you learned.' },
      {
        explain: {
          ask: 'In your own words: how would you describe this project in an interview, honestly, in four parts?',
          look: ['problem', 'did', 'found', 'learned', 'honest'],
          model: 'I wanted to learn what a baseline is, so I measured my resting pulse and breathing for seven days, wrote a history and a medicine list, and prepared an SBAR for a visit. I found that readings vary a few beats and that notes explain odd ones. I learned to be careful and honest with data.',
        },
      },
      { say: 'This course is a first look. Nursing programs teach assessment with real equipment and real supervision, and you should not skip that.' },
      {
        say: 'Good next steps are a CPR and first aid course from a group like the American Red Cross, and the next courses in this program, such as Adult Health.',
        board: {
          title: 'What to learn next',
          lines: [
            'A CPR and first aid class from a real instructor',
            'NURS 301: Adult Health, the next course here',
            'Review anatomy and physiology: it is the base',
            'Volunteer where you can learn from nurses',
            'Talk to a nurse about the job',
          ],
        },
      },
      {
        code: {
          title: 'Write a résumé line and an interview answer',
          kind: 'write',
          prompt: 'In 40 to 110 words, write a one-sentence résumé bullet and then a short interview answer about your project. Be honest: no patient care claims.',
          starter: '',
          tests: [
            { name: 'Mentions the project: baseline or health record', uses: '\\b(baseline|health record|record)\\b', flags: 'i' },
            { name: 'Gives a number such as seven days', uses: '\\b(7|seven|two|three|four)\\b', flags: 'i' },
            { name: 'Names a skill: pulse, breathing, history, SBAR or medicine list', uses: '\\b(pulse|breathing|respiration|history|SBAR|medicine list)\\b', flags: 'i' },
            { name: 'Does not claim patient care or a nursing job', lacks: '\\b(treated|diagnosed|my patients|as a nurse|clinical hours|worked with patients)\\b', flags: 'i' },
            { name: 'Says what you learned', uses: '\\b(learned|found|noticed|taught)\\b', flags: 'i' },
            { name: 'Between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the bullet: a verb, the project, a number and skills.',
            'Then answer in a few lines: what you did, what you found and what you learned.',
          ],
          solution: 'Résumé: Built a seven-day personal health baseline record, practicing pulse and respiration counts, a health history, a medicine list and an SBAR script.\nInterview: I wanted to learn what a baseline is, so I measured my resting pulse and breathing for seven days. I found that readings vary a few beats and that my notes explained the odd ones. I learned to be careful and honest with data, and to know when only a clinician can say what a number means.',
          review: 'Look for a clear bullet with a number and skills, an honest tone with no patient care claims, and a short interview answer covering what was done, found and learned.',
          after: 'Honest, specific and short. That is what a hiring manager or a nursing admissions reader remembers.',
        },
      },
      { pause: PAUSE },
      { say: 'You began by learning to ask a question. You finish with a record of your own, an honest way to describe it, and a habit: look, compare, report.' },
    ],
    recap: [
      'Assemble the packet: a summary, the 7-day log with average and range, a history page, a dated medicine list and an SBAR script.',
      'Remove ID and insurance numbers before sharing, share only what is needed and keep a private copy.',
      'Describe the project honestly: what you did, the skills and a number. Never claim patient care or clinical hours you did not have.',
      'Next steps: a real CPR and first aid class, the next nursing courses, and time with working nurses.',
    ],
    words: [
      { term: 'packet', means: 'a short set of pages put together to share' },
      { term: 'identifier', means: 'a detail that points to one person, such as an ID number' },
      { term: 'résumé bullet', means: 'a one-line description of work and its result' },
      { term: 'clinical hours', means: 'supervised time caring for real patients, earned in a program' },
      { term: 'first aid', means: 'basic help given in an emergency before a professional arrives' },
    ],
    homework: {
      deed: 'Assemble your health baseline packet and write your résumé line',
      how: '1. Put your summary, the 7-day log, the history page, the medicine and allergy list and the visit script into one packet, in that order. 2. Remove any ID or insurance numbers from the copy you share. 3. Write one honest résumé bullet and a four-part interview answer. 4. Look up a CPR and first aid class near you and write down the date and cost. 5. Show the packet to one person and ask what was unclear.',
      link: 'https://www.redcross.org/take-a-class',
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
  {
    ask: 'A patient is short of breath. Which sequence is the best focused assessment?',
    replies: [
      'Chart the visit, then take a full history, then look at him',
      'Look first, take vital signs including SpO₂, ask OLDCARTS, then listen front and back',
      'Order a chest X-ray, then examine him',
      'Listen to the lungs through the gown, then leave',
    ],
    right: 1,
    why: 'Breathing problems start with looking and vital signs, then history and a targeted exam. Charting and images wait. Cloth muffles lung sounds.',
  },
  {
    ask: 'A patient’s blood pressure is 90/50. What is the mean arterial pressure (MAP)?',
    replies: ['63', '70', '50', '90'],
    right: 0,
    why: 'MAP = (systolic + 2 × diastolic) ÷ 3 = (90 + 100) ÷ 3, about 63. That is under 65, so organs may be short of blood. Report it.',
  },
  {
    ask: 'A patient’s heart rate is 120 and his systolic blood pressure is 100. What is his shock index, and what does it suggest?',
    replies: [
      '0.8, which is usual',
      '2.2, which means a healthy patient',
      '1.2, a warning sign',
      '1.2, which is a normal result',
    ],
    right: 2,
    why: '120 ÷ 100 = 1.2. A shock index at or above about 1.0 is a warning that the body is struggling to hold up pressure, so report it.',
  },
  {
    ask: 'A toddler after surgery scores Face 2, Legs 2, Activity 1, Cry 2, Consolability 1 on FLACC. What is the total and what do you do?',
    replies: [
      '6; do nothing, since it is moderate',
      '10; follow the pain plan and report',
      '8; follow the pain plan and report',
      '5; the child is probably fine',
    ],
    right: 2,
    why: '2 + 2 + 1 + 2 + 1 = 8, a high score. Pain at this level calls for treatment under the pain plan and a report, then a reassessment.',
  },
  {
    ask: 'A man has a GCS of eyes 3, verbal 4, motor 6. What is his total?',
    replies: ['15', '13', '11', '12'],
    right: 1,
    why: '3 + 4 + 6 = 13. A drop from 15 would be a new change and should be reported.',
  },
  {
    ask: 'You press a red patch over a patient’s tailbone. It stays red and the skin is not broken. What does that suggest?',
    replies: [
      'Normal skin that needs rubbing',
      'A stage 1 pressure injury is possible. Take pressure off and report',
      'A rash that needs a cream you choose',
      'Nothing. Only open sores matter',
    ],
    right: 1,
    why: 'Red skin that does not blanch is an early sign of pressure damage. Never rub it. Offload pressure and report.',
  },
  {
    ask: 'In an I-PASS handoff, what does the first I stand for, and why is it said first?',
    replies: [
      'Identification, so everyone knows the room number',
      'Insurance, so billing is correct',
      'Illness severity, so the receiver knows how closely to watch',
      'Interventions, so every task is listed first',
    ],
    right: 2,
    why: 'Illness severity (stable, watcher, unstable) sets how closely the next nurse must look, so it is said before the details.',
  },
  {
    ask: 'On admission a patient’s home list includes aspirin, but the hospital orders do not. What is the right action?',
    replies: [
      'Give it from his own bottle',
      'Assume it was stopped on purpose and say nothing',
      'Tell him to skip it at home',
      'Report the difference to the provider or pharmacist and ask',
    ],
    right: 3,
    why: 'Only the provider decides whether a missing medicine is intended. Report every difference and never give a drug without an order.',
  },
  {
    ask: 'A nurse is worried about a patient who is more sleepy than before. His vital signs are all in the normal range. What is the best action?',
    replies: [
      'Call the provider or rapid response and give the specifics',
      'Wait until the next vital signs',
      'Chart sleepy and say nothing',
      'Wake him fully and hope he stays awake',
    ],
    right: 0,
    why: 'New sleepiness is a change in condition. Numbers can lag behind the patient. A worried nurse should call, and give specifics.',
  },
  {
    ask: 'In your own seven-day pulse log, one reading is far higher, and your note says it was right after climbing stairs. What do you do?',
    replies: [
      'Delete it so the log looks tidy',
      'Raise the other readings to match',
      'Keep it, mark it as explained, and report the average of the rested readings',
      'Treat it as an emergency',
    ],
    right: 2,
    why: 'Never delete data. Mark the outlier with its explanation and report the average of properly rested readings. Stairs plainly raise a pulse.',
  },
];
