// ST 302 — The Operating Room Team. Professor Tadeusz Kowalczuk, the Operating Room (the Teaching
// Infirmary, Heartsease). Roles on the team; the surgical safety checklist; emergencies in the
// operating room; certification and the first job. Its stations: 0 the demonstration table (who
// does what, the time out, the fire drill, the first day), 1 the instrument tray (the bleeding
// case), 2 the scrub sink (the team gathers). Sterile technique is ST 201, instruments and counts
// ST 202, the procedures and how a case changes ST 301. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'st302-1',
    title: 'Roles on the operating room team',
    minutes: 13,
    goals: [
      'Say what each member of the operating room team does',
      'Separate the sterile team members from the non-sterile ones',
      'Use closed-loop communication when a request is made',
    ],
    steps: [
      {
        say: 'Welcome back. For nineteen years I worked with teams. The best operations I saw were quiet, and every person knew exactly what their job was.',
        board: {
          title: 'ST 302 · Lesson 1: The team',
          lines: [
            'Surgeon · first assistant',
            'Anesthesia provider',
            'Circulating nurse',
            'Surgical technologist (you)',
            'And the people outside the room',
          ],
        },
      },
      { say: 'An operating room is a small crew with high stakes. Nobody does it alone, and the work only goes well when each person trusts the others to do theirs.' },
      {
        say: 'The surgeon leads the operation and is responsible for the surgical decisions. The first assistant works beside the surgeon at the table.',
        board: {
          title: 'At the table',
          lines: [
            'Surgeon: leads, decides, performs the operation',
            'First assistant: retracts, helps with sutures and bleeding',
            'May be a resident, a physician assistant or a nurse',
            'Or a certified surgical first assistant (CSFA)',
          ],
        },
      },
      {
        say: 'The anesthesia provider keeps the patient asleep, comfortable and alive: an anesthesiologist, who is a physician, or a nurse anesthetist, a CRNA.',
        board: {
          title: 'Anesthesia',
          lines: [
            'Anesthesiologist (physician) or CRNA',
            'Airway, breathing, medications, fluids',
            'Watches heart rate, blood pressure, oxygen, carbon dioxide',
            'At the head; calls the count when the patient is moved',
          ],
        },
      },
      { say: 'The circulating nurse is a registered nurse who is not sterile. Rosalind, over there, is the room’s eyes. She opens supplies, charts and watches.' },
      { say: 'Scrubbed, gowned and gloved means sterile: the surgeon, the first assistant and you. Anesthesia and the circulator are not, and stay off the field.' },
      {
        say: 'And you, the surgical technologist, run the sterile field. You hand instruments, anticipate, and keep count with the circulator.',
        board: {
          title: 'The scrub and the circulator',
          lines: [
            'Scrub (you): sterile; the field, instruments, counts',
            'Circulator: not sterile; supplies, charting, specimens',
            'They count together, aloud, every time',
            'Neither one leaves the other guessing',
          ],
        },
      },
      {
        check: {
          ask: 'Mid-case, the surgeon wants a sterile item that is not on your table yet. Who opens it onto the field?',
          replies: [
            'You reach out and take it from the shelf',
            'The circulating nurse opens it so you can take it without touching the outside',
            'The anesthesia provider',
          ],
          right: 1,
          why: 'The circulator is not sterile and keeps the outside of the package away from your field. You are sterile and may not walk around the room fetching things.',
        },
      },
      { say: 'Other people matter too. Sterile processing cleans and sterilizes your instruments. Radiology techs bring the X-ray. Pathology gets the specimen.' },
      {
        lab: {
          title: 'Who does what',
          at: 0,
          intro: 'Come to the demonstration table. Rosalind will play the case. For each need, tell me who handles it.',
          steps: [
            {
              do: 'The surgeon asks for a different suture',
              ask: 'The suture is not on the back table. Who gets it opened?',
              replies: ['The circulator, who opens it onto the field', 'The surgeon, who gets up for it', 'The anesthesia provider'],
              right: 0,
              why: 'The circulator is the one who is free to move. Your job is to stay at the field and say the request out loud so Rosalind can act.',
            },
            {
              do: 'The patient’s blood pressure drops',
              ask: 'Who responds first and treats it?',
              replies: ['The scrub technologist', 'The anesthesia provider', 'The circulating nurse'],
              right: 1,
              why: 'Anesthesia monitors and treats blood pressure. You tell them what you see at the field, such as sudden heavy bleeding, and keep your own job.',
            },
            {
              do: 'The surgeon removes tissue',
              see: 'You pass the specimen to Rosalind. She labels it with the patient’s name and what it is, reads it back aloud and sends it to pathology.',
            },
            {
              do: 'The case ends',
              see: 'You and Rosalind do the final count together. When it is right, the surgeon closes the skin. Nobody leaves the field until the dressing is on.',
            },
          ],
          record: 'In your own words: write one sentence for each team member, saying what only that person does.',
          after: 'Good. When a job is clear, the room is quiet. When a job is unclear, it gets done twice or not at all.',
        },
      },
      {
        say: 'Now how the team talks. In a quiet room it is easy to mishear. So we use closed-loop communication: say it, hear it repeated, then confirm.',
        board: {
          title: 'Closed-loop communication',
          lines: [
            'Sender: a clear request with a name and a number',
            'Receiver: repeats it back',
            'Sender: confirms ("Yes" or a correction)',
            'Medication and sizes get read back every time',
          ],
        },
      },
      { say: 'Example: the surgeon says, "Four-oh Vicryl." You say, "Four-oh Vicryl." The surgeon says, "Yes." Three seconds, and you both know it is right.' },
      {
        check: {
          ask: 'The surgeon tells anesthesia, "Give two grams of cefazolin." Which reply from anesthesia closes the loop?',
          replies: [
            '"Okay."',
            'Nothing; the drape screen is in the way',
            '"Two grams of cefazolin, giving it now."',
          ],
          right: 2,
          why: 'The receiver repeats the drug and the dose so the sender can confirm. A vague "okay" or silence leaves the loop open.',
        },
      },
      { say: 'You also speak up when something is wrong. On safety, rank does not matter. A good team lets a new tech say, "I want to check something."' },
      { say: 'The sterile team keeps a rhythm: they face the field, keep hands in sight above the waist, and say aloud when they pass behind someone.' },
      { say: 'But stay inside your own role. You do not decide treatments, and you do not change the plan. You report what you see and do your part.' },
      {
        explain: {
          ask: 'Explain what a circulating nurse does that you cannot do, and why the two of you count together.',
          look: ['sterile', 'circulator', 'supplies', 'count', 'both'],
          model: 'The circulator is not sterile, so she can move around the room, open supplies and chart. I stay sterile at the field. We count together so two people agree on every item.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The surgeon leads; the first assistant helps at the table; anesthesia keeps the patient safe.',
      'The circulating nurse is not sterile and runs the room; the scrub runs the sterile field.',
      'Closed loop: request, repeat, confirm. Name, size and dose get read back.',
      'Stay in your role, and speak up when you see a problem.',
    ],
    words: [
      { term: 'scrub', means: 'the sterile team member who runs the field' },
      { term: 'circulator', means: 'the non-sterile nurse who runs the room' },
      { term: 'CRNA', means: 'certified registered nurse anesthetist' },
      { term: 'closed loop', means: 'a request that is repeated back and confirmed' },
      { term: 'first assistant', means: 'the person who helps the surgeon at the table' },
    ],
    homework: {
      deed: 'Practice closed-loop talk for a day with someone at home or work',
      how: "Pick one person at home or work. For a day, whenever they ask for something specific (a time, a number, an order), repeat it back and wait for a yes. Note how often it caught a misunderstanding. Then write three sentences on how this would sound in an operating room.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'st302-2',
    title: 'The surgical safety checklist',
    minutes: 13,
    goals: [
      'Name the three pauses of the surgical safety checklist and when each happens',
      'Run a time out and say what each person confirms',
      'Speak up clearly when something does not match',
    ],
    steps: [
      {
        say: 'A short list can prevent big mistakes. The World Health Organization’s surgical safety checklist is used in operating rooms around the world.',
        board: {
          title: 'ST 302 · Lesson 2: The checklist',
          lines: [
            'Three pauses in every operation',
            'Sign in: before anesthesia starts',
            'Time out: before the first cut',
            'Sign out: before the patient leaves the room',
          ],
        },
      },
      { say: 'In the U.S. the same idea is part of the Joint Commission’s Universal Protocol: check the patient, mark the site, and take a time out.' },
      { say: 'Tested in hospitals in several countries, it came with fewer complications and deaths. A pause costs minutes. The mistakes cost far more.' },
      { say: 'The list is not a form to sign. It is spoken aloud, with eyes up, by the whole team. A box ticked in silence protects nobody.' },
      {
        say: 'Sign in happens before the patient is put to sleep. It is mostly the anesthesia provider and the nurse, with the patient still awake.',
        board: {
          title: 'Sign in',
          lines: [
            'Patient confirms name, site, procedure, consent',
            'Site marked, if it applies',
            'Anesthesia machine and medications checked',
            'Pulse oximeter on and working',
            'Allergies? Difficult airway? Risk of heavy bleeding?',
          ],
        },
      },
      { say: 'Sign in asks about blood loss too. If more than about 500 mL, roughly a pint, is possible, the team plans extra IV access and blood on hand.' },
      {
        say: 'The time out comes right before the first cut. Everybody stops. Everybody looks up and listens. Nothing else is done during it.',
        board: {
          title: 'Time out',
          lines: [
            'Everyone says their name and role',
            'Patient, site and procedure confirmed aloud',
            'Antibiotic given in the past 60 minutes?',
            'Surgeon: key steps and expected blood loss',
            'Scrub and circulator: sterility, equipment, imaging',
          ],
        },
      },
      { say: 'Antibiotics work best when already in the blood at the cut. Many are given within 60 minutes before the cut. Some have a longer window; follow policy.' },
      {
        solve: {
          title: 'Antibiotic timing',
          prompt: 'The antibiotic was started at 9:50. The time out finishes and the incision is made at 10:35. How many minutes passed between the antibiotic and the incision?',
          answer: 45,
          unit: 'minutes',
          hints: [
            'Count from 9:50 to 10:35.',
            'From 9:50 to 10:00 is 10 minutes, plus 35 more.',
          ],
          solution: '9:50 to 10:00 is 10 minutes. 10:00 to 10:35 is 35 minutes. Total: 45 minutes, which is inside the 60-minute window. If it had been 75, the team would raise the issue at the time out.',
          after: 'The time out is the last moment to catch it. Check the clock, not your memory.',
        },
      },
      {
        check: {
          ask: 'Which phase happens before the patient is put to sleep?',
          replies: ['Sign out', 'Time out', 'Sign in'],
          right: 2,
          why: 'Sign in is before induction of anesthesia, while the patient can still confirm their own name and what they came for. Time out is before the cut, and sign out is at the end.',
        },
      },
      {
        check: {
          ask: 'Who marks the surgical site on the skin, and when?',
          replies: [
            'The scrub, after the patient is asleep',
            'The circulator, after the drapes go on',
            'The person doing the operation, while the patient is awake and can confirm it',
          ],
          right: 2,
          why: 'The one performing the procedure marks the site before sedation, with the patient able to agree. A mark made after sleep or drapes cannot be checked by the patient.',
        },
      },
      {
        say: 'Sign out is the last pause, before the patient leaves the room. The nurse reads, and the team confirms.',
        board: {
          title: 'Sign out',
          lines: [
            'The procedure that was done, in words',
            'Counts of sponges, needles and instruments correct',
            'Specimens labeled: patient name, site, what it is',
            'Any equipment problems to report',
            'Key concerns for recovery',
          ],
        },
      },
      { say: 'A time out is also the moment to ask for what is missing: an implant, an image, a special instrument. Better said now than after the cut.' },
      { say: 'The pauses only work if every person feels free to stop the room. A team that punishes a question will one day miss a wrong site.' },
      {
        lab: {
          title: 'Running a time out',
          at: 0,
          intro: 'Come to the demonstration table. The patient is asleep, the field is draped, and the surgeon is ready for the knife. Rosalind calls the time out.',
          steps: [
            {
              do: 'Stop everything',
              see: 'Rosalind says, "Time out." You keep the scalpel on your table until it is done. Hands stop. Anesthesia looks up. The room is quiet.',
            },
            {
              do: 'Introduce yourself',
              see: 'One by one: "Dr. Hale, surgeon." "Mira, anesthesia." "Rosalind, circulating." You say your name and that you are the scrub.',
            },
            {
              do: 'Compare the paper to the site',
              ask: 'The consent says the right knee. The skin marker is on the left. What happens?',
              replies: ['The team stops and verifies before anyone cuts', 'The surgeon decides, and the team goes on', 'You mention it after the case'],
              right: 0,
              why: 'A mismatch is a hard stop. Wrong-site surgery is a never event, and every person in the room has the right to say stop.',
            },
            {
              do: 'Confirm the setup',
              see: 'You confirm the sterility indicators passed and your equipment is ready. Mira says the antibiotic went in 30 minutes ago. The imaging is on the screen.',
            },
          ],
          record: 'In your own words: write what you said in the time out, in your own role.',
          after: 'You paused the room for a minute. That minute is the whole point of the checklist.',
        },
      },
      {
        say: 'Speaking up can be hard. A short script helps. Teams use CUS: say you are Concerned, you are Uncomfortable, and it is a Safety issue.',
        board: {
          title: 'Speaking up: CUS',
          lines: [
            'I am Concerned about …',
            'I am Uncomfortable with …',
            'This is a Safety issue, so I ask that we stop',
            'Say the problem, not the person',
          ],
        },
      },
      {
        code: {
          title: 'Speak up with CUS',
          kind: 'write',
          prompt: 'At the time out the consent says the right knee, but the mark is on the left. As the scrub, tell the surgeon in two to five sentences, using the words concerned, uncomfortable and safety.',
          starter: 'Doctor, I think something is off.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Says you are concerned', uses: 'concerned', flags: 'i' },
            { name: 'Says you are uncomfortable', uses: 'uncomfortable', flags: 'i' },
            { name: 'Calls it a safety issue', uses: 'safety', flags: 'i' },
            { name: 'Names the mismatch (left or right)', uses: '\\b(left|right)\\b', flags: 'i' },
            { name: 'Blames no one', lacks: '\\byou (are|were) (wrong|stupid|careless)', flags: 'i' },
          ],
          hints: [
            'Start with "I am concerned that …" and name the left and right problem.',
            'Then add "I am uncomfortable going on until we check" and "this is a safety issue".',
          ],
          solution: 'Doctor, I am concerned that the consent says the right knee but the mark is on the left. I am uncomfortable going on until we check. This is a safety issue, so I ask that we stop and verify.',
          review: 'Look for a clear statement of the problem, the three CUS words, a request to stop, and a respectful tone.',
          after: 'Short and clear. Practice it until you could say it with a shaky voice.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three pauses, and who says what at each?',
          example: 'Sign in before sleep; time out before the cut, everyone speaks; sign out before leaving, counts and specimens.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Three pauses: sign in before anesthesia, time out before the cut, sign out before the patient leaves.',
      'At the time out everyone stops, says name and role, and confirms patient, site and procedure.',
      'A mismatch is a hard stop; any team member may call it.',
      'Use short, clear words to speak up: concerned, uncomfortable, safety.',
    ],
    words: [
      { term: 'sign in', means: 'the check before anesthesia begins' },
      { term: 'time out', means: 'the full-team stop before the first incision' },
      { term: 'sign out', means: 'the check before the patient leaves the room' },
      { term: 'Universal Protocol', means: 'U.S. rules for the right patient, site and procedure' },
      { term: 'wrong-site surgery', means: 'an operation on the wrong body part' },
    ],
    homework: {
      deed: 'Write your own version of the time out for one operation',
      how: "Pick an operation from ST 301. On one page, write what you would say in the time out as the scrub, in your own words, including your name and role, the setup items you confirm, and one thing you would speak up about. Read it aloud twice. Allow 15 to 20 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'st302-3',
    title: 'Emergencies in the operating room',
    minutes: 14,
    goals: [
      'Name the main operating room emergencies and their first signs',
      'Say what a scrub technologist does in a fire and in heavy bleeding',
      'Work out a malignant hyperthermia drug dose from a weight',
    ],
    steps: [
      {
        say: 'Emergencies are rare, but a prepared team has a plan for each one. Today we learn what to do when the quiet room is not quiet.',
        board: {
          title: 'ST 302 · Lesson 3: Emergencies',
          lines: [
            'Fire · Heavy bleeding',
            'Malignant hyperthermia · Allergic reaction',
            'Stay calm. Say what you see. Do your job.',
            'Patient safety comes before the sterile field',
          ],
        },
      },
      { say: 'In a crisis your voice stays low and your hands stay slow. A fast, calm tech is useful. A panicked one is a second problem.' },
      {
        say: 'First, fire. It needs three things: fuel, an oxidizer, and a source of ignition. An operating room has all three nearby.',
        board: {
          title: 'The fire triangle in the OR',
          lines: [
            'Fuel: drapes, gauze, the breathing tube, alcohol prep',
            'Oxidizer: oxygen, nitrous oxide',
            'Ignition: electrosurgery, lasers, fiber-optic light source',
            'Take away one side and there is no fire',
          ],
        },
      },
      { say: 'Much of prevention is yours: let alcohol prep dry, with no pools; holster the cautery pen; keep saline on the field. Anesthesia keeps oxygen low.' },
      {
        say: 'If a fire starts, stop everything. In an airway fire, anesthesia stops the gas and pulls the breathing tube. Burning drapes come off and are put out.',
        board: {
          title: 'If there is a fire',
          lines: [
            'Stop the procedure; say "Fire" clearly',
            'Airway fire: stop gases, remove the tube, pour saline',
            'Drape fire: remove drapes, smother with saline or wet towels',
            'Then check the patient: breathing, burns',
            'Extinguisher: Pull, Aim at the base, Squeeze, Sweep',
          ],
        },
      },
      {
        check: {
          ask: 'Cautery sparks a small flame on a drape near the patient’s chin. What is the right first move?',
          replies: [
            'Finish the stitch, then deal with it',
            'Stop, remove the burning drape and put it out with saline',
            'Run to the alarm and leave the table',
          ],
          right: 1,
          why: 'Act at once. Remove the fuel from the patient and put it out. Someone else may call the alarm. Do not leave the patient with fire on the field.',
        },
      },
      {
        lab: {
          title: 'A fire drill',
          at: 0,
          intro: 'Come to the demonstration table. We run a fire drill. Say what you do, and I will tell you how it goes.',
          steps: [
            {
              do: 'Notice smoke from the drapes',
              see: 'A thin curl of smoke rises from the drape by the cautery pen. A small flame licks up the edge. The surgeon yells, "Fire!"',
            },
            {
              do: 'Take the first action',
              ask: 'What do you do with your hands?',
              replies: ['Pull the burning drape clear of the patient and smother it with saline', 'Add more gauze', 'Hand the surgeon a sponge'],
              right: 0,
              why: 'Get the burning fuel off the patient and out. Saline is on your field for exactly this reason.',
            },
            {
              do: 'Watch the team act',
              see: 'Rosalind pulls the alarm and calls it in. Anesthesia turns off the oxygen to the circuit and checks the airway. The flame is out in seconds.',
            },
            {
              do: 'After it is out',
              ask: 'What comes next?',
              replies: ['Check the patient for burns and report what happened', 'Restart the case right away', 'Say nothing'],
              right: 0,
              why: 'The patient is examined first. The team reports the event, and the rest of the case follows the surgeon’s decision.',
            },
          ],
          record: 'In your own words: write the first two things you do when a drape catches fire, and what on your field puts it out.',
          after: 'Quick, calm, and the patient came first. That is the whole drill.',
        },
      },
      {
        say: 'Next, heavy bleeding. The first rule is pressure. Packs and sponges go into the wound, the suction runs, and the team asks for help.',
        board: {
          title: 'Heavy bleeding',
          lines: [
            'Pressure first: laparotomy sponges, a hand',
            'Suction ready; vascular clamps and sutures to hand',
            'Tell anesthesia and the circulator at once',
            'Blood from the blood bank; call for more hands',
            'Every sponge is counted',
          ],
        },
      },
      {
        lab: {
          title: 'The bleeding tray',
          at: 1,
          intro: 'Come to the instrument tray. The patient is bleeding fast. Watch the setup, and decide what you need.',
          steps: [
            {
              do: 'Ready the packing',
              see: 'Rosalind opens more laparotomy sponges onto your field. You count them aloud with her, then lay them within the surgeon’s reach.',
            },
            {
              do: 'Tell the room',
              ask: 'Who needs to hear that the bleeding is heavy?',
              replies: ['Only the surgeon', 'The surgeon, anesthesia and the circulator', 'The viewing gallery'],
              right: 1,
              why: 'Anesthesia has to give blood and fluids. The circulator calls for help and blood. Everyone must hear it.',
            },
            {
              do: 'Prepare the right instruments',
              see: 'You line up vascular clamps, long suture, and a suction tip. Rosalind sends for blood.',
            },
            {
              do: 'Count the sponges',
              ask: 'The surgeon packs the wound with many sponges. What happens to the count?',
              replies: ['Every sponge goes into the count; you track each one', 'Counts pause until the bleeding stops', 'Packed sponges do not need counting'],
              right: 0,
              why: 'Sponges left in a patient are a known danger in emergencies. Track and count every one, especially the ones in the wound.',
            },
          ],
          record: 'In your own words: write who you tell, and what you get ready, when the bleeding is heavy.',
          after: 'The calmer your hands, the faster the surgeon works.',
        },
      },
      {
        say: 'Malignant hyperthermia is a rare, life-threatening reaction to some anesthesia drugs. The muscles burn energy out of control and the body overheats.',
        board: {
          title: 'Malignant hyperthermia',
          lines: [
            'Triggers: volatile gases and succinylcholine',
            'Early signs: rising CO2, fast heart rate, stiff muscles',
            'Fever comes later; do not wait for it',
            'Treatment: stop triggers, dantrolene, cooling, help',
            'Dantrolene: 2.5 mg per kg of body weight',
          ],
        },
      },
      { say: 'Anesthesia leads. The surgeon stops or finishes fast. The circulator calls for help, and extra hands mix dantrolene, which is slow to dissolve.' },
      {
        solve: {
          title: 'Dantrolene dose',
          prompt: 'A patient weighs 80 kg. The first dose is 2.5 mg per kg. Each vial holds 20 mg. How many vials must be mixed for the first dose?',
          answer: 10,
          unit: 'vials',
          hints: [
            'Dose = weight × 2.5 mg per kg.',
            '80 × 2.5 = 200 mg. Each vial is 20 mg.',
          ],
          solution: 'Dose = 80 kg × 2.5 mg/kg = 200 mg. Vials = 200 mg ÷ 20 mg = 10. Each vial is mixed with 60 mL of sterile water, so the team prepares about 600 mL.',
          after: 'The anesthesia provider orders the dose. Knowing the arithmetic lets you help the team get ready before anyone asks.',
        },
      },
      {
        check: {
          ask: 'During a case the patient’s breathing-gas CO2 climbs, the heart races, and the jaw is stiff. Which is the likeliest cause to raise?',
          replies: [
            'A routine change in position',
            'Malignant hyperthermia, so tell anesthesia now',
            'The room is warm',
          ],
          right: 1,
          why: 'Rising CO2, a fast heart and stiff muscles are early signs of malignant hyperthermia. Fever is a late sign. Anesthesia needs to hear it at once.',
        },
      },
      { say: 'One more: a severe allergic reaction, anaphylaxis. Latex, antibiotics and other drugs can cause it. Signs: low blood pressure, hives, wheezing.' },
      { say: 'Epinephrine is the first-line treatment, given by anesthesia. You help remove a suspected cause if asked, such as latex gloves or an antibiotic rinse.' },
      { say: 'If the heart stops, a code is called and compressions start at once. You cover the wound as the surgeon directs. Know where the crash cart is.' },
      { say: 'After any emergency the team meets briefly. What went well, what did not, what to change. That is how a room gets safer.' },
      {
        note: {
          prompt: 'In your own words: for fire, bleeding and malignant hyperthermia, what is your first action?',
          example: 'Fire: take the burning drape off the patient. Bleeding: pressure and tell the room. MH: tell anesthesia now.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fire needs fuel, oxidizer and ignition; dry the prep, holster the pen, keep oxygen low.',
      'In heavy bleeding: pressure, suction, tell the room, count every sponge.',
      'Malignant hyperthermia: rising CO2, stiffness, fast heart; dantrolene is 2.5 mg per kg.',
      'Patient safety comes before the sterile field; stay calm and do your job.',
    ],
    words: [
      { term: 'fire triangle', means: 'fuel, oxidizer and ignition' },
      { term: 'malignant hyperthermia', means: 'a rare reaction to anesthesia with rising heat' },
      { term: 'dantrolene', means: 'the drug that treats malignant hyperthermia' },
      { term: 'anaphylaxis', means: 'a severe, fast allergic reaction' },
      { term: 'epinephrine', means: 'the first drug given for anaphylaxis' },
    ],
    homework: {
      deed: 'Find the emergency routes and equipment in a building you use',
      how: "At your school, work or home, find the fire extinguisher, the fire alarm and two exits. Check the extinguisher's tag and read the PASS steps on its label. Then say aloud what you would do first in a small fire. Write a short note of what you found. Takes 15 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'st302-4',
    title: 'Certification and your first job',
    minutes: 13,
    goals: [
      'Describe the Certified Surgical Technologist credential and how to prepare for it',
      'Say what to do on the first days of a new job',
      'Introduce yourself clearly to an employer in a few sentences',
    ],
    steps: [
      {
        say: 'You have come a long way. This last lesson is about what comes next: the credential employers ask for, and your first months on the job.',
        board: {
          title: 'ST 302 · Lesson 4: Certification and work',
          lines: [
            'The CST credential',
            'Preparing for the exam',
            'Your first job and first day',
            'Growing in the field',
          ],
        },
      },
      {
        say: 'The Certified Surgical Technologist, the CST, is a national credential from the National Board of Surgical Technology and Surgical Assisting, NBSTSA.',
        board: {
          title: 'The CST',
          lines: [
            'Given by the NBSTSA after a national exam',
            'Multiple-choice; some items are not scored',
            'Topics: care before, during and after surgery; basic science',
            'Eligibility: usually from an accredited program',
            'Always check the current rules at nbstsa.org',
          ],
        },
      },
      { say: 'Why it matters: many hospitals want it, and some states require it. Check your state. It shows an employer you met a national standard.' },
      { say: 'A program accredited by CAAHEP, which accredits allied health programs, includes real cases: 120 under its current standard. Check yours.' },
      {
        check: {
          ask: 'You want to know the exact number of exam questions and the current eligibility rules. Where do you look?',
          replies: [
            'In a friend’s old study guide',
            'On the NBSTSA website, which publishes the current rules',
            'On a forum where people compare scores',
          ],
          right: 1,
          why: 'Exam details and rules change. The certifying body is the source of truth. Always check it, and do not trust memory or hearsay.',
        },
      },
      {
        say: 'How to study. Use what you learned here and in your other classes. Spread study over weeks, not one night, and practice with questions.',
        board: {
          title: 'A study plan',
          lines: [
            'Weeks, not nights: 30 to 45 minutes a day',
            'Cover each area: anatomy, sterile technique, instruments, cases',
            'Practice questions; read the why behind each',
            'Keep a list of what you miss and revisit it',
            'Rest before the exam day',
          ],
        },
      },
      {
        check: {
          ask: 'You plan your study. Which plan is most likely to work?',
          replies: [
            'All of it in the last two nights',
            '40 minutes a day for six weeks, with practice questions and a list of what you miss',
            'Only your favorite topic',
          ],
          right: 1,
          why: 'Spread study sticks better. Practice questions show what you do not know, and a list of misses tells you where to go back.',
        },
      },
      { say: 'Certification is not the end. It must be renewed, usually every four years, by continuing education or by retaking the exam. Check current rules.' },
      {
        say: 'Now the job. Operating rooms hire in hospitals and in surgery centers. A hospital offers more variety. A surgery center often means set schedules.',
        board: {
          title: 'Where you can work',
          lines: [
            'Hospital: many specialties, on-call shifts',
            'Outpatient surgery center: set hours, same-day cases',
            'Later: specialties like heart or orthopedics',
            'Later: first assistant (CSFA) or education',
          ],
        },
      },
      {
        lab: {
          title: 'Your first day',
          at: 0,
          intro: 'Come to the demonstration table. It is your first day on the unit. Rosalind is your preceptor, the one who trains you. Let us walk it through.',
          steps: [
            {
              do: 'Arrive early and find the room',
              see: 'You get there thirty minutes ahead. Rosalind shows you where the sterile supplies, the extra instruments and the emergency equipment are.',
            },
            {
              do: 'Look at the day’s cases',
              see: 'The board lists three cases. Rosalind hands you the preference card for the first: the surgeon’s list of instruments, sutures and setup.',
            },
            {
              do: 'Meet an instrument you do not know',
              ask: 'The surgeon names an instrument you have never used. What do you do?',
              replies: ['Say, "I have not used that one, can you show me?"', 'Guess and hand something', 'Pretend you know it'],
              right: 0,
              why: 'Honesty is safe. A guess in a sterile field is not. Experienced staff would much rather show you than fix a mistake.',
            },
            {
              do: 'Do the count together',
              see: 'You and Rosalind count aloud, one item at a time. She watches your hands and says what you did well and what to tighten.',
            },
          ],
          record: 'In your own words: write three things you would want to learn on the first day of any new job.',
          after: 'Nobody expects a first day to be perfect. They expect a student who asks and who is careful.',
        },
      },
      { say: 'Be a good team member first. Help turn over the room, clean up, restock. People remember the new tech who pitched in without being asked.' },
      { say: 'For the first months: arrive early, ask for the preference cards, read them the night before, and write what you learn in a small notebook.' },
      { say: 'Keep a log of the cases you scrub. It shows your growth, and it helps if you later train as a first assistant.' },
      { say: 'Be steady, not fast. Speed comes with practice. Safety and sterile technique come first and always stay first.' },
      {
        say: 'Employers will ask you to tell them about yourself. A good answer is short, true and specific. It names what you can do and what you care about.',
        board: {
          title: 'A short answer: tell me about yourself',
          lines: [
            'Who you are: your training and credential',
            'What you do well: one or two skills, with an example',
            'What you care about: safety, teamwork, the patient',
            'Three to six sentences, said calmly',
          ],
        },
      },
      {
        code: {
          title: 'Tell me about yourself',
          kind: 'write',
          prompt: 'You are in an interview for a surgical technologist job. In three to six sentences, tell the interviewer about yourself: your training, one skill, and what you care about. Mention the patient and sterile technique.',
          starter: 'I am a student.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Mentions the patient', uses: 'patient', flags: 'i' },
            { name: 'Mentions sterile technique', uses: 'sterile', flags: 'i' },
            { name: 'Mentions your training or certification', uses: '(program|training|certif|student|graduat)', flags: 'i' },
          ],
          hints: [
            'Start with who you are: "I am finishing a surgical technology program …".',
            'Add one real skill and say why sterile technique and the patient matter to you.',
          ],
          solution: 'I am finishing a surgical technology program and plan to take the CST exam. In my clinical work I learned to keep a sterile field organized and to call out the count clearly. What I care about most is the patient, and I take sterile technique seriously in every case. I work well on a team and I ask when I am unsure.',
          review: 'Look for clear, truthful statements, one concrete skill, a mention of patient safety and sterile technique, and a calm tone with no inflated claims.',
          after: 'Short, honest and specific. Practice it aloud until it sounds like you.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the first thing you will do on day one, and why?',
          example: 'Learn where the emergency equipment is, so I can help if something goes wrong.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The CST is a national credential from the NBSTSA; check current rules on its website.',
      'Study steadily over weeks, cover every area, and learn from the questions you miss.',
      'On a new job, arrive early, read the preference cards, and say when you do not know something.',
      'In an interview, be short, true and specific.',
    ],
    words: [
      { term: 'CST', means: 'Certified Surgical Technologist' },
      { term: 'NBSTSA', means: 'the board that certifies surgical technologists' },
      { term: 'CAAHEP', means: 'the group that accredits allied health programs' },
      { term: 'preceptor', means: 'an experienced person who trains a new hire' },
      { term: 'preference card', means: 'a surgeon’s list of supplies and setup' },
    ],
    homework: {
      deed: 'Make a study calendar and say your interview answer aloud',
      how: "Write a six-week calendar for exam study, with one topic a week and 30 to 45 minutes a day. Then say your three-to-six-sentence 'tell me about yourself' answer aloud to a friend or a mirror, twice. Write the one line you stumbled on, and fix it. Takes 20 to 30 minutes.",
      link: 'https://www.nbstsa.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'st302-5',
    title: 'Read-backs for names, numbers and drugs',
    minutes: 14,
    goals: [
      'Read back a drug, a strength and an amount so nothing can be misheard',
      'Catch look-alike and sound-alike names before they reach the field',
      'Work out how many milligrams are in a local anesthetic from its percent',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned closed-loop talk. Today we practice it where it fails: noise, numbers and names that sound alike.',
        board: {
          title: 'ST 302 · Lesson 5: Read-backs',
          lines: [
            'Where loops break: numbers, names, noise',
            'Say numbers one digit at a time',
            'Spell or stress look-alike drug names',
            'If you did not hear it, say so',
          ],
        },
      },
      { say: 'An operating room is louder than people expect: suction, monitors, a saw, a mask over every mouth. Most misheard orders are ordinary, not careless.' },
      {
        say: 'Numbers first. "Fifteen" and "fifty" sound almost the same through a mask. So for sizes and doses, say each digit: one-five, or five-zero.',
        board: {
          title: 'Numbers',
          lines: [
            '15 blade → "one-five blade"',
            '50 mL → "five-zero milliliters"',
            'Say the unit every time: mg, mL, units',
            'Repeat the whole thing, not just the number',
          ],
        },
      },
      { say: 'Now names. Ephedrine and epinephrine look alike and sound alike. They are very different drugs, with very different doses. Mix-ups really happen.' },
      { say: 'When two names are close, say the letters. "Ephedrine, E-P-H-E-D-R-I-N-E." Hospitals keep lists of confusing pairs, and some print them in capitals.' },
      {
        say: 'Here is a worked case. The surgeon says, "Local, ten mils, one percent lidocaine with epi." Notice what a full read-back has in it.',
        board: {
          title: 'A full read-back',
          lines: [
            'Drug: lidocaine',
            'Strength: one percent',
            'With or without epinephrine: with',
            'Amount: ten milliliters',
          ],
        },
      },
      { say: 'You say, "One percent lidocaine with epinephrine, ten milliliters." The surgeon says, "Yes." Plain and with epinephrine are different products.' },
      { say: 'Use names too. "Rosalind, please open a five-zero Vicryl." Said to the air, a request is a request nobody owns. Said to a person, it gets done.' },
      { say: 'Noise is also why we avoid shorthand. "Epi," "local" and "the usual" are shortcuts that mean different things to different people.' },
      {
        check: {
          ask: 'The surgeon says, "Give me the epi." Two vials sit on your table. One is epinephrine, one is ephedrine. What do you do?',
          replies: [
            'Hand the nearest vial',
            'Read back the full name and strength, and check the label before you hand it',
            'Wait for the surgeon to say it again, louder',
          ],
          right: 1,
          why: 'Epi could mean either vial. Say the whole name, read the label, and have the surgeon confirm. A guess here can hurt the patient.',
        },
      },
      { say: 'The label is your second defense. Read it when the item arrives, and again before it leaves your hand. The order and the label must match.' },
      { say: 'Check your own work in two passes. Does my read-back match the order? Does the label match my read-back? Both answers must be yes.' },
      { say: 'Watch for another trap: a number that is wrong by a factor of ten. A missed decimal point is easy to hear past.' },
      {
        say: 'Now the math behind the label. A percent on a drug means grams in 100 mL. One percent is one gram in 100 mL, which is 10 milligrams in every mL.',
        board: {
          title: 'Percent to milligrams per mL',
          lines: [
            '1% = 10 mg in each mL',
            '2% = 20 mg in each mL',
            '0.5% = 5 mg in each mL',
            'Total mg = mg per mL × mL drawn up',
          ],
        },
      },
      {
        solve: {
          title: 'How much lidocaine?',
          prompt: 'The surgeon asks for 20 mL of 1% lidocaine. Remember, 1% means 10 mg in each mL. How many milligrams are in the 20 mL?',
          answer: 200,
          unit: 'mg',
          hints: [
            '1% is 10 mg per mL.',
            'Multiply 10 mg per mL by 20 mL.',
          ],
          solution: '1% = 10 mg/mL. 10 mg/mL × 20 mL = 200 mg. The surgeon decides the dose and its limit. You make sure the strength on the label is the strength that was asked for.',
          after: 'You are not choosing the dose. You are checking that what is on the field matches what was ordered.',
        },
      },
      {
        solve: {
          title: 'Your turn: bupivacaine',
          prompt: 'A vial reads 0.25% bupivacaine, which is 2.5 mg in each mL. The surgeon draws up 30 mL. How many milligrams is that?',
          answer: 75,
          unit: 'mg',
          hints: [
            'Use mg per mL times mL.',
            '2.5 × 30.',
          ],
          solution: '0.25% = 2.5 mg/mL. 2.5 mg/mL × 30 mL = 75 mg. If the vial had said 0.5%, the same 30 mL would be 150 mg, twice as much. That is why you read the strength aloud.',
          after: 'Same volume, double the strength, double the drug. The percent is not a detail.',
        },
      },
      {
        lab: {
          title: 'Read-back drill',
          at: 0,
          intro: 'Come to the demonstration table. Dr. Hale will give orders, and Rosalind holds the vials. Close each loop the right way.',
          steps: [
            {
              do: 'Hear the order',
              see: 'Dr. Hale says, "Ten mils, one percent lidocaine with epi." Rosalind holds up a vial so you can see the label.',
            },
            {
              do: 'Read it back',
              ask: 'Which read-back is complete?',
              replies: [
                '"Local, okay."',
                '"One percent lidocaine with epinephrine, ten milliliters."',
                '"One percent lidocaine, ten."',
              ],
              right: 1,
              why: 'It names the drug, the strength, with or without epinephrine, and the amount with its unit. Anything shorter leaves room for error.',
            },
            {
              do: 'Check the vial against the order',
              ask: 'The vial says 2% lidocaine, plain. What do you do?',
              replies: [
                'Use it. Local is local',
                'Say what the label shows and ask Rosalind for the right vial',
                'Cross out the label and write 1%',
              ],
              right: 1,
              why: 'The label and the order do not match, so stop and fix it. Never change a label to fit the order, and never use the wrong product.',
            },
            {
              do: 'Label the cup',
              see: 'Rosalind and you read the new label aloud, one reading while the other looks at the vial. Only then does the cup go on your field.',
            },
          ],
          record: 'In your own words: write the four parts of a full drug read-back.',
          after: 'Slow is fast here. A few extra seconds close the loop every time.',
        },
      },
      {
        check: {
          ask: 'Through the mask you cannot tell if the surgeon said "fifteen" or "fifty" blade. What is the best reply?',
          replies: [
            '"Say again: one-five or five-zero?"',
            'Pass a fifteen, since it is more common',
            '"Okay," and watch what the surgeon does',
          ],
          right: 0,
          why: 'Asking costs two seconds. A wrong blade wastes the field, and guessing in silence is how errors start. Say it digit by digit and let them confirm.',
        },
      },
      {
        check: {
          ask: 'Which habit makes read-backs fail?',
          replies: [
            'Repeating the order while looking at the surgeon',
            'Repeating it so fast that the receiver is not really listening',
            'Adding the unit to the number',
          ],
          right: 1,
          why: 'A read-back said on autopilot is just noise. The point is to hear what you said and notice if it is wrong. Slow down and listen to your own words.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own read-back for a drug order with a strength and an amount.',
          example: 'Order: "Ten mils of half percent bupivacaine." Me: "Zero point five percent bupivacaine, ten milliliters."',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Say numbers digit by digit and always say the unit: one-five, five-zero, milliliters.',
      'For look-alike names, spell or stress them, and check the label before it leaves your hand.',
      'A percent on a drug is grams per 100 mL: 1% is 10 mg in each mL.',
      'If you cannot hear it, say so. Never guess.',
    ],
    words: [
      { term: 'read-back', means: 'repeating an order exactly so the sender can confirm it' },
      { term: 'sound-alike', means: 'two drug names that are easy to confuse out loud' },
      { term: 'directed communication', means: 'a request made to a person by name' },
      { term: 'concentration', means: 'how much drug is in each mL of the liquid' },
      { term: 'epinephrine', means: 'a drug that is also in some local anesthetics' },
    ],
    homework: {
      deed: 'Keep a log of five read-backs you did in real life, digit by digit',
      how: "1. Today, whenever someone gives you a number (a phone number, a time, an address, an amount), repeat it back one digit at a time.\n2. Write each of the five in a short log: who, what was said, and what you read back.\n3. Mark any that you got wrong or that they corrected.\n4. Write two sentences on what the read-backs caught. Takes about 15 minutes spread over the day.",
      link: 'https://www.ismp.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'st302-6',
    title: 'Checklist cases that go wrong',
    minutes: 14,
    goals: [
      'Spot the mismatch in a sign in, a time out or a sign out',
      'Tell a hard stop from a problem that can be fixed before the cut',
      'Work out an antibiotic redose time and a sponge count gap',
    ],
    steps: [
      {
        say: 'In unit one you learned the three pauses. Now we practice with checklists that do not go smoothly. Real days are full of these.',
        board: {
          title: 'ST 302 · Lesson 6: When the list finds a problem',
          lines: [
            'A mismatch in who, where or what: hard stop',
            'A missing item: fix it before the cut',
            'A count that is off: do not close',
            'Speak up, then check, then go on',
          ],
        },
      },
      { say: 'The checklist works because it is boring when all is well, and loud when something is wrong. Your job is to notice the moment it stops being boring.' },
      { say: 'Each case today has the same shape: notice, say it plainly, name the fix, and check that it was fixed.' },
      {
        say: 'Case one. At sign in, the patient tells the nurse he is allergic to latex. His chart says no known allergies. What do you do with that difference?',
        board: {
          title: 'Case 1: the allergy',
          lines: [
            'Patient says latex allergy; chart says none',
            'Trust the patient until proven otherwise',
            'Circulator tells everyone and updates the record',
            'Room set up latex-safe before anesthesia starts',
          ],
        },
      },
      { say: 'The patient is the best source. Treat it as real, fix the chart, and swap gloves and supplies. The case waits a few minutes. That is fine.' },
      {
        say: 'Case two. At the time out, the implant the surgeon needs is not in the room. The sterile team is ready, and everyone is waiting.',
        board: {
          title: 'Case 2: the missing implant',
          lines: [
            'The right patient, site and procedure are confirmed',
            'But a needed item is not here',
            'Fixable: the circulator calls for it, and the team holds',
            'No incision until it is in the room and checked',
          ],
        },
      },
      { say: 'This is a hold, not a catastrophe. The time out is the cheapest moment to find a missing item. After the cut, a patient is under anesthesia, waiting.' },
      {
        check: {
          ask: 'At the time out the consent says left shoulder. The mark is on the right shoulder. What kind of problem is it?',
          replies: [
            'A hard stop: nothing is cut until the team verifies',
            'A small paperwork issue the circulator can fix later',
            'A matter the surgeon alone settles after the cut',
          ],
          right: 0,
          why: 'A mismatch in patient, site or procedure is a hard stop. Wrong-site surgery cannot be undone, so the whole team stops and checks.',
        },
      },
      {
        check: {
          ask: 'At the time out, the imaging the surgeon wanted is not on the screen. Everything else matches. What is the best move?',
          replies: [
            'Cut now and look for the images later',
            'Hold, have the images brought up, and go on once they are showing',
            'Cancel the case at once',
          ],
          right: 1,
          why: 'Everything that matters for identity is confirmed, so this is a fixable gap. Hold until the images are there. It takes minutes, and it is far safer than working without them.',
        },
      },
      {
        say: 'Now the clock. Antibiotics wear off. Many hospitals redose cefazolin every four hours in a long case. Anesthesia decides, and you watch the time.',
        board: {
          title: 'Redose timing',
          lines: [
            'Many hospitals: cefazolin again after 4 hours',
            'Count from when the first dose was given',
            'Anesthesia orders it. The team watches the clock',
            'Follow your hospital’s own policy',
          ],
        },
      },
      {
        solve: {
          title: 'When is the redose due?',
          prompt: 'The first dose of cefazolin was given at 8:15. The hospital redoses every 4 hours. The case is still going at 11:50. How many minutes remain until the redose is due?',
          answer: 25,
          unit: 'minutes',
          hints: [
            'Add 4 hours to 8:15.',
            'The redose is due at 12:15. How long is that after 11:50?',
          ],
          solution: '8:15 plus 4 hours is 12:15. From 11:50 to 12:15 is 25 minutes. A good scrub says at 11:50, "The redose is due in about 25 minutes," so anesthesia has time to get it ready.',
          after: 'Nobody had to guess. Reading the clock is a way of helping without leaving your role.',
        },
      },
      {
        say: 'Case three is at sign out. The team began with 20 sponges and added 10 during the case. The nurse reads the final count aloud.',
        board: {
          title: 'Case 3: the count',
          lines: [
            'Started with 20, added 10: 30 should be accounted for',
            'The count today finds 28',
            'Two sponges are missing',
            'Stop. Search. Recount. Imaging if not found',
          ],
        },
      },
      {
        solve: {
          title: 'How many are missing?',
          prompt: 'A case begins with 20 sponges and 10 more are opened during it. At sign out, the circulator and you account for 27. How many sponges are missing?',
          answer: 3,
          unit: 'sponges',
          hints: [
            'Add the sponges that were opened: 20 + 10.',
            'Subtract the 27 you can account for.',
          ],
          solution: '20 + 10 = 30 sponges should be accounted for. 30 − 27 = 3 missing. The team stops, searches the field, floor, trash and drapes, and recounts. If they are not found, imaging is the usual next step.',
          after: 'Three sponges is not a rounding error. It is a patient who might be carrying them.',
        },
      },
      {
        lab: {
          title: 'A checklist with traps',
          at: 0,
          intro: 'Come to the demonstration table. Rosalind will run the checklist. Some of what she says is wrong on purpose. Catch it.',
          steps: [
            {
              do: 'Listen to the sign in',
              ask: 'Rosalind says the patient is allergic to penicillin. The antibiotic ready is a penicillin-type drug. What do you say?',
              replies: [
                'Nothing. The nurse has it',
                'Say what you heard and ask to stop and check the antibiotic',
                'Wait until the time out',
              ],
              right: 1,
              why: 'Anyone can speak up, and the time to catch an allergy conflict is before the drug goes in. Say it plainly and ask the team to check.',
            },
            {
              do: 'Listen to the time out',
              ask: 'The patient is named Maria Lopez on the wristband and Maria Lopes on the consent. What is this?',
              replies: [
                'A spelling difference to ignore',
                'An identity mismatch that must be checked before the cut',
                'Something to sort out after the case',
              ],
              right: 1,
              why: 'Names must match. A one-letter difference may be a typo or a different patient. Stop, verify with the patient’s record and the patient if awake, then go on.',
            },
            {
              do: 'Watch the team stop',
              see: 'Dr. Hale lowers the knife. Rosalind reads the wristband and the consent side by side. They match on the birth date and record number. It was a typo on the consent, now corrected.',
            },
            {
              do: 'Hear the sign out',
              see: 'Rosalind reads the procedure done, and the count is correct. Two specimens are labeled with name, site and what each is. No equipment problems. The patient goes to recovery.',
            },
          ],
          record: 'In your own words: write one thing at each pause that you could catch from the scrub’s position.',
          after: 'Nobody got blamed, and nobody got hurt. The list did its job.',
        },
      },
      {
        say: 'Why do these go wrong? Hurry, tasks done during the pause, or a yes said without looking. A rubber-stamped checklist is worse than none.',
        board: {
          title: 'How checklists fail',
          lines: [
            'Hurry: the pause is cut short',
            'Multitasking: hands still working during it',
            'Rubber-stamping: "yes" without looking',
            'Fear: nobody dares to ask',
          ],
        },
      },
      { say: 'You catch these in yourself. Hands still. Eyes up. Say what you are confirming, not just "yes." And if the room is rushing you, say, "One moment."' },
      { say: 'One more rule about counts: nobody closes on a short count. The surgeon waits, and nobody is blamed for asking for another search.' },
      { say: 'When someone calls a stop, thank them, even if it turns out to be nothing. That keeps the next person willing to speak up.' },
      {
        note: {
          prompt: 'In your own words: which of the four failures is most likely to catch you, and what will you do about it?',
          example: 'Multitasking. I will put my hands on the table and look up for the whole time out.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A mismatch in patient, site or procedure is a hard stop; a missing item is fixed before the cut.',
      'Watch the clock: many hospitals redose cefazolin about four hours after the first dose.',
      'A count that does not match means stop, search, recount. Never close on a short count.',
      'Checklists fail through hurry, multitasking, rubber-stamping and fear. Hands still, eyes up.',
    ],
    words: [
      { term: 'hard stop', means: 'a problem that halts the case until it is solved' },
      { term: 'redose', means: 'giving another dose of a drug after some time' },
      { term: 'cefazolin', means: 'a common antibiotic given before surgery' },
      { term: 'latex-safe', means: 'set up with no natural rubber latex products' },
      { term: 'rubber-stamping', means: 'saying yes without really checking' },
    ],
    homework: {
      deed: 'Build and run a five-item checklist for a task in your own life',
      how: "1. Pick a task where a miss would hurt: leaving for a trip, a big test day, or packing for work.\n2. Write a checklist of five items, worded as short questions.\n3. Run it aloud, with your eyes up, before the task. Do not do anything else during it.\n4. Note one item that was missing or wrong, and fix the list. Takes about 20 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'st302-7',
    title: 'Handoffs and breaks: passing the field safely',
    minutes: 14,
    goals: [
      'Give a handoff that covers the field, the counts and the clock',
      'Use the SBAR pattern to tell a person what matters most',
      'Plan the timing of cases and relief breaks',
    ],
    steps: [
      {
        say: 'Cases are long, and people need breaks. Each time one person hands the field to another, something can be lost. Today we practice that moment.',
        board: {
          title: 'ST 302 · Lesson 7: Handoffs',
          lines: [
            'A handoff is a pass of responsibility',
            'Say it, show it, count it, confirm it',
            'SBAR: Situation, Background, Assessment, Request',
            'Do not leave until the relief says "I have it"',
          ],
        },
      },
      { say: 'Think of the field as a relay baton. If the baton is dropped between two runners, the race does not care that both were fast.' },
      { say: 'The baton drops most often when each person thinks the other one has it. So a handoff names the exact moment it changes hands.' },
      {
        say: 'SBAR is a simple pattern teams use for handoffs and urgent calls. It keeps you from rambling and from leaving out the one thing that mattered.',
        board: {
          title: 'SBAR',
          lines: [
            'Situation: what is happening now',
            'Background: what led to it',
            'Assessment: what you think the state is',
            'Request: what you need the person to do',
          ],
        },
      },
      {
        say: 'A relief handoff sounds like this: "Ninety minutes into an appendectomy. Counts done at start. Lidocaine and saline labeled. Next count at closing."',
        board: {
          title: 'What a field handoff covers',
          lines: [
            'Case, stage and the surgeon’s next step',
            'Counts done so far and the next one due',
            'Medications on the field, labeled',
            'Specimens already sent, and the antibiotic time',
            'Anything unusual: a dropped item, a changed plan',
          ],
        },
      },
      { say: 'The first scrub does not walk away yet. Both stand at the back table. The relief looks at the field, and the two of them count with the circulator.' },
      { say: 'Then the relief says, "I have the field." The first scrub says, "You have the field." Only then does the first scrub step back. Another closed loop.' },
      { say: 'Show, do not only tell. Point to the labeled cup, the sutures used and the sponge tally, so the relief sees what you describe.' },
      { say: 'Keep your report in the order of the field: the table, the back table, the counts, then the clock. A fixed order is easy to remember.' },
      {
        check: {
          ask: 'You are relieving a scrub for lunch. She says, "It is all set, nothing special," and starts to walk out. What do you do?',
          replies: [
            'Let her go. She said it is all set',
            'Ask her to stay for a count and a short report before she leaves',
            'Go to lunch yourself',
          ],
          right: 1,
          why: 'Vague words are not a handoff. You need the counts, the medications, the specimens and the next step. Ask her to stay until you can say, "I have the field."',
        },
      },
      {
        check: {
          ask: 'In SBAR, which part is "I need you to bring a second suction and call anesthesia"?',
          replies: ['Situation', 'Background', 'Request'],
          right: 2,
          why: 'The Request is what you want done. Without it, the listener has to guess what you need. State it last and plainly.',
        },
      },
      {
        say: 'The patient also moves on at the end. Anesthesia and the circulator report to the recovery nurse. You listen for anything you can add.',
        board: {
          title: 'Handoff to recovery',
          lines: [
            'Who the patient is and what was done',
            'Anesthesia used, any problems, any allergies',
            'Drains, dressings and lines',
            'What to watch for, and who to call',
          ],
        },
      },
      {
        solve: {
          title: 'The day’s schedule',
          prompt: 'Case 1 starts at 7:30 and runs 90 minutes. The turnover is 25 minutes. Case 2 is booked for 120 minutes. How many minutes after 7:30 does case 2 end?',
          answer: 235,
          unit: 'minutes',
          hints: [
            'Add the three pieces: case 1, the turnover, case 2.',
            '90 + 25 + 120.',
          ],
          solution: '90 + 25 + 120 = 235 minutes after 7:30, which is 11:25. Knowing this lets you see when a break fits, and when a relief should be asked for.',
          after: 'A scrub who can read the day plans a break before the call, not after it.',
        },
      },
      { say: 'Breaks matter for safety. A tired scrub makes more mistakes. Ask for relief early, and do not wait until you are shaking. Asking is part of the job.' },
      { say: 'Do not hand off a problem in silence. If a count was off earlier and then solved, say so. The next person should know, not guess.' },
      { say: 'Leave medicines, sharps and instruments where they were. Moving things during a handoff is how a tray gets lost.' },
      {
        code: {
          title: 'Write a field handoff',
          kind: 'write',
          prompt: 'You are leaving for a break during an appendectomy that began at 8:00. In four to eight sentences, hand the field to your relief. Cover the counts, the labeled medications and the next step.',
          starter: 'Hi, I am going on break. Everything is fine.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Mentions the count', uses: 'count', flags: 'i' },
            { name: 'Mentions labeled medications', uses: '(label|labeled|labelled)', flags: 'i' },
            { name: 'Gives a time', uses: '\\d', flags: 'i' },
            { name: 'Asks the relief to confirm', uses: '(confirm|take over|have the field|your turn)', flags: 'i' },
          ],
          hints: [
            'Start with the case and how long it has been going.',
            'Add the counts done, the labeled medications, what comes next, and ask the relief to say "I have the field."',
          ],
          solution: 'This is an appendectomy that began at 8:00. The first count was done at the start and was correct, and the next one is due at closing. The lidocaine and the saline on the field are labeled. The surgeon is about to close the fascia, so the closing count is next. Nothing unusual has happened. Please look over the field with me, count with Rosalind, and tell me when you have the field.',
          review: 'Look for the case and stage, the counts done and due, labeled medications, the next step, no vague words like fine, and a request for a confirmation.',
          after: 'Specific, short and checkable. That is a handoff the next person can use.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the four things you always say in a field handoff?',
          example: 'Where we are, the counts, the medications on the field, and what happens next.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A handoff is a pass of responsibility: say it, show it, count it, and confirm it.',
      'SBAR keeps a report short: Situation, Background, Assessment, Request.',
      'Never leave until the relief says "I have the field." Vague words are not a handoff.',
      'Read the day’s schedule so you can ask for a break early.',
    ],
    words: [
      { term: 'handoff', means: 'passing responsibility for a patient or a task' },
      { term: 'SBAR', means: 'situation, background, assessment, request' },
      { term: 'relief', means: 'the person who takes over during a break' },
      { term: 'turnover', means: 'the time to clean and reset the room between cases' },
      { term: 'recovery', means: 'the unit where a patient wakes up after surgery' },
    ],
    homework: {
      deed: 'Write and give a real handoff to a friend or family member',
      how: "1. Pick a task you can safely hand off: pet care, a chore, or a project at work or school.\n2. Write it in SBAR form on a note: situation, background, assessment, request.\n3. Give it aloud and ask the person to repeat the main points back.\n4. Write what they missed, and what you would add next time. Takes about 20 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'st302-8',
    title: 'Emergency drills: roles, doses and rates',
    minutes: 14,
    goals: [
      'Assign roles in the first thirty seconds of an emergency',
      'Work out dantrolene vials and water for different weights',
      'Name the steps for a building fire and for a patient fire',
    ],
    steps: [
      {
        say: 'In unit one you met the emergencies. Now we drill them. A drill is how a team learns who does what before the day it matters.',
        board: {
          title: 'ST 302 · Lesson 8: Drills',
          lines: [
            'First 30 seconds: say it, assign roles',
            'Know your own job, and the next person’s',
            'Check the numbers on paper before you need them',
            'Debrief after every real event or drill',
          ],
        },
      },
      { say: 'In an emergency, a team that has practiced looks calm. People are not less scared. They just know their next move.' },
      {
        say: 'The first thirty seconds decide a lot. Someone says what is happening, someone is named leader, and roles are given out loud, by name.',
        board: {
          title: 'Emergency roles',
          lines: [
            'Leader: anesthesia or the surgeon, by the problem',
            'Scrub: protect and cover the field, hand what is asked',
            'Circulator: call for help, bring the cart or the drug',
            'Everyone else: do one clear task. Record times',
          ],
        },
      },
      { say: 'Say it clearly and with names. "Rosalind, call for help and bring the dantrolene." Not, "Somebody get help." Somebody is nobody.' },
      { say: 'Each role has a limit. The scrub does not leave the field, and the circulator does not scrub in. Staying in role lets the others trust you.' },
      {
        say: 'Back to malignant hyperthermia, with a new skill: rounding. Many hospitals stock 20 mg vials. You cannot mix half a vial, so you round up.',
        board: {
          title: 'Dantrolene practice',
          lines: [
            'First dose: 2.5 mg per kg',
            'Each older vial: 20 mg, mixed with 60 mL of sterile water',
            'Vials = dose ÷ 20, then round UP',
            'Newer products differ. Follow the hospital’s kit',
          ],
        },
      },
      {
        solve: {
          title: 'Rounding up the vials',
          prompt: 'A patient weighs 65 kg. The first dose is 2.5 mg per kg, and each vial holds 20 mg. How many vials must be mixed? Round up to a whole vial.',
          answer: 9,
          unit: 'vials',
          hints: [
            '65 × 2.5 gives the dose in mg.',
            '162.5 mg ÷ 20 mg is 8.125. You cannot mix an eighth of a vial.',
          ],
          solution: 'Dose = 65 × 2.5 = 162.5 mg. 162.5 ÷ 20 = 8.125, so 9 vials, because 8 would be short. Anesthesia may give more later, so many teams mix extra.',
          after: 'Round up so the dose is never short. Anesthesia orders the exact dose.',
        },
      },
      {
        solve: {
          title: 'Your turn: vials and water',
          prompt: 'A patient weighs 96 kg. The first dose is 2.5 mg per kg, in 20 mg vials. Each vial is mixed with 60 mL of sterile water. How many mL of sterile water are needed in all?',
          answer: 720,
          unit: 'mL',
          hints: [
            'Dose = 96 × 2.5 = 240 mg. How many 20 mg vials?',
            '12 vials, and 12 × 60 mL.',
          ],
          solution: '96 × 2.5 = 240 mg. 240 ÷ 20 = 12 vials. 12 × 60 mL = 720 mL of sterile water. Mixing takes time, which is why extra hands start right away.',
          after: 'That much water to mix is why this is a team job. Many hands, one clear leader.',
        },
      },
      {
        check: {
          ask: 'During a malignant hyperthermia drill, the circulator is asked to call for help. Who mixes the dantrolene?',
          replies: [
            'The scrub, because the drug must be mixed on the sterile field',
            'Extra hands brought in by the circulator, working at a clean area away from the field',
            'The surgeon, while operating',
          ],
          right: 1,
          why: 'Mixing is slow and needs several people, but it does not belong on the sterile field. The circulator brings help, and the scrub stays with the patient and the surgeon.',
        },
      },
      { say: 'Many hospitals keep a malignant hyperthermia cart or kit with the drug, the water and a printed checklist. Learn where yours is on day one.' },
      { say: 'The same kit supports cooling: cold IV fluids and ice packed around the patient. That is why anesthesia asks for extra hands, not extra talk.' },
      {
        say: 'Fire has two plans. A building fire follows RACE: Rescue, Alarm, Contain, Extinguish. A fire on the patient is different: act on the patient first.',
        board: {
          title: 'Two fire plans',
          lines: [
            'Building fire: Rescue, Alarm, Contain, Extinguish',
            'Patient fire: stop, remove the fuel, put it out',
            'Airway fire: stop gases, pull the tube, pour saline',
            'Extinguisher: Pull, Aim, Squeeze, Sweep',
          ],
        },
      },
      { say: 'In a patient fire, there is no time to think of the alarm first. The burning item comes off the patient. The circulator calls it in while you act.' },
      { say: 'Cardiac arrest is the last emergency in the drill. Compressions go at 100 to 120 a minute, and the compressors swap about every two minutes.' },
      { say: 'Drills go wrong the way real events do: freezing, shouting, and forgetting the count. Name them now, and you are less likely to do them then.' },
      {
        lab: {
          title: 'Two emergencies in one case',
          at: 1,
          intro: 'Come to the instrument tray. An open abdominal case, and something goes wrong. Then something else. Work the roles.',
          steps: [
            {
              do: 'The bleeding starts',
              see: 'Dark blood fills the wound. Dr. Hale says, "Packs, now." You put laparotomy sponges in her hand while Rosalind calls aloud, "Heavy bleeding, I need blood and more hands."',
            },
            {
              do: 'Anesthesia reports a change',
              ask: 'Mira says the CO2 is climbing and the muscles feel stiff, while the bleeding goes on. What do you do?',
              replies: [
                'Keep it to yourself, since one emergency is enough',
                'Say what you heard so everyone knows, and keep your own job at the field',
                'Leave the table to help mix medication',
              ],
              right: 1,
              why: 'Two problems can happen together. Say what you notice, let the leader assign roles, and stay at the field. Leaving it unmanned is a third problem.',
            },
            {
              do: 'The leader sets roles',
              see: 'Mira calls, "Stop the gas. Rosalind, bring dantrolene and call the MH help line. Dr. Hale, pack and finish fast." You keep counting each sponge that goes in.',
            },
            {
              do: 'After it settles',
              ask: 'What must be done about every sponge packed in?',
              replies: [
                'Nothing until the case is over',
                'Each is counted in, and counted out before closing',
                'Packed sponges are not counted',
              ],
              right: 1,
              why: 'Emergencies are when things get left behind. Count every sponge in, and count it out before the surgeon closes.',
            },
          ],
          record: 'In your own words: write the roles of the leader, the scrub and the circulator in two emergencies at once.',
          after: 'You did not do everyone’s job. You did yours, and told the team what you saw.',
        },
      },
      { say: 'Afterward, the team debriefs: what went well, what to change and what to restock. Nobody leaves without it. That is how drills become habits.' },
      {
        check: {
          ask: 'A small fire starts on the drape over the patient’s chest. What comes first?',
          replies: [
            'Pull the building alarm and wait for the fire team',
            'Remove the burning fuel from the patient and put it out, while someone calls it in',
            'Finish the stitch',
          ],
          right: 1,
          why: 'In a patient fire the first move is to take the burning item off and put it out. The circulator calls for help at the same time. Do not leave the patient to hunt for an alarm.',
        },
      },
      {
        explain: {
          ask: 'Explain why a team names the leader and assigns roles out loud in the first thirty seconds of an emergency.',
          look: ['leader', 'roles', 'names', 'clear', 'time'],
          model: 'Naming a leader and giving each person a task by name stops people from doing the same thing twice or nothing at all. It saves seconds, and it keeps the room calm.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Name a leader and give roles by name in the first thirty seconds.',
      'Dantrolene: dose is 2.5 mg per kg; divide by the vial size and round up.',
      'Building fire is RACE; a patient fire means taking off the fuel first.',
      'In two emergencies at once, say what you see, keep your job, and count every sponge.',
    ],
    words: [
      { term: 'drill', means: 'practice of an emergency before it happens' },
      { term: 'RACE', means: 'rescue, alarm, contain, extinguish' },
      { term: 'debrief', means: 'a short talk after an event about what to improve' },
      { term: 'round up', means: 'to go to the next whole number so a dose is not short' },
      { term: 'leader', means: 'the one person who directs an emergency' },
    ],
    homework: {
      deed: 'Run a ten-minute fire drill at home and write what you learned',
      how: "1. Tell the people at home you will run a quick drill. Do not use a real flame or smoke.\n2. Practice leaving the house by two different ways and meeting at a spot outside. Time it.\n3. Check that each smoke alarm works by pressing its test button.\n4. Write the time, the meeting spot and one thing to fix. Takes 15 to 20 minutes.",
      link: 'https://www.nfpa.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'st302-9',
    title: 'The schedule, the preference card and the case cart',
    minutes: 14,
    goals: [
      'Read the day’s operating room schedule and match it to the consent',
      'Use a preference card and a case cart to plan a setup and spot a gap',
      'Write a short message to the charge nurse about a missing item',
    ],
    steps: [
      {
        say: 'Welcome to unit three: how the work is done today. It is Monday, 6:45 in the morning. Your first case is a gallbladder removal at 7:30.',
        board: {
          title: 'ST 302 · Lesson 9: Before the first case',
          lines: [
            'The operating room schedule',
            'The preference card',
            'The case cart from sterile processing',
            'A message when something is missing',
          ],
        },
      },
      { say: 'Good scrubs win the day before the first cut. Most of the trouble in an operating room can be seen on paper an hour earlier, if someone looks.' },
      {
        say: 'The schedule is the day’s map. It is posted on a board or a screen, and it tells each room who is coming, for what, and with whom.',
        board: {
          title: 'What the schedule lists',
          lines: [
            'Room, start time and the expected length',
            'Patient name and the procedure, in words',
            'Surgeon, and the side if there is one',
            'Type of anesthesia and special needs',
          ],
        },
      },
      { say: 'People type the schedule, so it can be wrong. A cesarean listed as a hysterectomy, a right knee typed as left. You read it, and later you match it.' },
      { say: 'Matching means the schedule, the consent form and the site mark all say the same thing. If one differs, tell the circulator now.' },
      {
        say: 'Next, the preference card. Each surgeon keeps one for each procedure. It is the recipe for the case, in the surgeon’s own habits.',
        board: {
          title: 'The preference card',
          lines: [
            'Surgeon and procedure, with the last update date',
            'Position, prep and drapes',
            'Instrument sets and sutures, by name and size',
            'Equipment, medications and supplies',
            'Notes: "Wants two suctions," "Latex-free"',
          ],
        },
      },
      { say: 'Cards go out of date. A surgeon changes a stitch, or a supplier changes a product. If a card is wrong, say so, and it is fixed after the case.' },
      { say: 'The night before, read tomorrow’s cards. Picture the case from the first drape to the last stitch, and write down what could be missing.' },
      {
        say: 'The case cart comes from sterile processing with the sets and supplies for one case. Check it against the card before you open anything.',
        board: {
          title: 'Checking the cart',
          lines: [
            'Every item on the card is on the cart, or noted as missing',
            'Wraps are dry, whole and not torn',
            'Indicator tape has changed color',
            'Dates and labels are in order, per hospital policy',
          ],
        },
      },
      { say: 'Anything that fails goes back, and you tell the circulator. Never use a doubtful item and hope. Replacing it takes minutes.' },
      { say: 'Some cases use implants or equipment brought by a company representative. They follow hospital rules and advise. They do not run your field.' },
      {
        say: 'When you find a gap, tell the right person early and with facts. A charge nurse can solve a missing item at 6:55. At 7:29 it is a delay.',
        board: {
          title: 'A good message',
          lines: [
            'Which case, which room, what time',
            'What is missing, in plain words',
            'What you need and by when',
            'Thank you. Short and calm',
          ],
        },
      },
      { say: 'The charge nurse runs the day’s rooms and staff, and decides what to do when supplies or people fall short. Messages go to that person first.' },
      {
        check: {
          ask: 'The schedule lists a left knee arthroscopy. The consent form says right knee. When do you speak up?',
          replies: [
            'Now, before the patient is in the room, to the circulator or the charge nurse',
            'At the time out, if nobody else mentions it',
            'After the case, when the paperwork is filed',
          ],
          right: 0,
          why: 'Catch it on paper, as early as you can. The time out is the last net, not the first. An early question costs a few minutes.',
        },
      },
      {
        check: {
          ask: 'A wrapped instrument set on the cart has indicator tape that did not change color. What do you do?',
          replies: [
            'Open it anyway. The tape is only a rule of thumb',
            'Set it aside and tell the circulator, so a good set is brought',
            'Rewrap it and put it back on the cart',
          ],
          right: 1,
          why: 'Unchanged tape means the set may not have been sterilized. Never use it or put it back. Tell the circulator so it can be traced and replaced.',
        },
      },
      {
        lab: {
          title: 'Check the cart against the card',
          at: 1,
          intro: 'Come to the instrument tray. The case cart for the gallbladder removal is here, and so is the preference card. Compare them.',
          steps: [
            {
              do: 'Read the card, then the cart',
              see: 'The card lists a laparoscopic set, a camera cable, two sizes of clips, and a bag of suction tubing. The cart holds the set, the cable and one size of clips.',
            },
            {
              do: 'Decide what is missing',
              ask: 'What is the gap between the card and the cart?',
              replies: [
                'The second size of clips and the suction tubing',
                'Nothing. The set is the main thing',
                'The camera cable',
              ],
              right: 0,
              why: 'Compare line by line. The set is only part of the case. The clips and tubing are on the card, so each one is either on the cart or reported missing.',
            },
            {
              do: 'Check a wrapped set',
              see: 'The wrap is dry and whole, the indicator tape has changed color, and the date is in order. This set passes.',
            },
            {
              do: 'Send the gap to the right person',
              ask: 'Who do you tell, and when?',
              replies: [
                'The circulator now, who calls sterile processing; the charge nurse if not found',
                'Nobody. Wait to see if the surgeon asks',
                'The surgeon at the time out',
              ],
              right: 0,
              why: 'Tell the person who can act, as early as possible. The circulator can get items fast. The charge nurse steps in if they cannot be found.',
            },
          ],
          record: 'In your own words: write the three checks you make on any case cart.',
          after: 'Ten minutes early, a gap is a small errand. At the time out it is a delay.',
        },
      },
      {
        code: {
          title: 'Message the charge nurse',
          kind: 'write',
          prompt: 'It is 6:55. The 7:30 gallbladder removal in OR 4 is short a second size of clips. In three to six sentences, write a message to the charge nurse.',
          starter: 'We are missing something.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Names the time of the case', uses: '7:30', flags: 'i' },
            { name: 'Names the room', uses: '(OR|room) ?4', flags: 'i' },
            { name: 'Says what is missing', uses: '(clip|missing|short)', flags: 'i' },
            { name: 'Asks for something', uses: '(please|need|could you|can you)', flags: 'i' },
          ],
          hints: [
            'Start with who you are, the room and the time of the case.',
            'Say what is missing, ask for it, and say when you need it.',
          ],
          solution: 'Hello, this is the scrub in OR 4. The 7:30 laparoscopic gallbladder removal is short a second size of clips. The preference card lists two sizes, and the cart has one. Could you please have one sent from supply by 7:15, or tell me where to find it? Thank you.',
          review: 'Look for the room and time, a plain statement of what is missing, a specific request with a time, and a calm, polite tone.',
          after: 'Short, specific and easy to act on. That message will get a quick answer.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is on a preference card, and why do you read it the night before?',
          example: 'Instruments, sutures, supplies and the surgeon’s habits. Reading it early shows what might be missing while there is still time.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Match the schedule, the consent and the site mark as early as you can.',
      'Read the preference card the night before, and check the cart against it line by line.',
      'Never use a doubtful item: unchanged indicator tape, a wet or torn wrap. Tell the circulator.',
      'Report a gap early, to the right person, with the case, the item, and the time you need it.',
    ],
    words: [
      { term: 'schedule', means: 'the day’s list of cases, rooms and surgeons' },
      { term: 'preference card', means: 'a surgeon’s list of instruments, supplies and setup' },
      { term: 'case cart', means: 'a cart with the sets and supplies for one case' },
      { term: 'charge nurse', means: 'the nurse who runs the day’s rooms and staff' },
      { term: 'sterile processing', means: 'the department that cleans and sterilizes instruments' },
    ],
    homework: {
      deed: 'Make a preference card for a home task and check it the night before',
      how: "1. Pick a task you do for yourself: a favorite meal, packing for the gym, or a school project.\n2. Write it up like a card: the task, the steps, the tools and supplies, and one note about how you like it done.\n3. The night before, gather what is on the card and check each item off.\n4. Send a text to someone (or write a note to yourself) about anything missing, in the four parts of a good message. Takes about 20 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'st302-10',
    title: 'When something goes wrong: report and learn',
    minutes: 14,
    goals: [
      'Tell a near miss, an adverse event and a never event apart',
      'Write a factual event report that blames no one',
      'Run a short debrief that leads to one change',
    ],
    steps: [
      {
        say: 'Tuesday, 7:10. You are setting up and find a medicine cup of clear liquid on the back table. It has no label. Nobody knows what is in it.',
        board: {
          title: 'ST 302 · Lesson 10: Reporting',
          lines: [
            'Near miss, adverse event, never event',
            'The event report: facts, no blame',
            'The debrief: what do we change?',
            'The chain of command',
          ],
        },
      },
      { say: 'What you do next shows your team. The wrong answer is to quietly pour it out and say nothing. The right answer is to remove it and tell someone.' },
      {
        say: 'Let us name the kinds of events. This cup is a near miss: it was caught before it reached the patient. Other events do reach the patient.',
        board: {
          title: 'Kinds of events',
          lines: [
            'Near miss: caught before it reaches the patient',
            'Adverse event: the patient is harmed',
            'Never event: a serious, preventable error',
            'Examples: wrong-site surgery, an item left inside',
          ],
        },
      },
      { say: 'Near misses are free lessons. Nobody was hurt, and the hospital can still fix the system. One report can fix it for everyone.' },
      { say: 'Good hospitals practice a just culture. An honest mistake gets help, not punishment. A reckless choice is held to account.' },
      {
        say: 'Here is what goes into an event report. Think of a reporter at a scene: only what you saw, in order, and what was done.',
        board: {
          title: 'An event report',
          lines: [
            'Who, what, when and where',
            'What happened, in plain facts, in order',
            'What was done right away',
            'Who was told, and when',
            'No guesses. No blame',
          ],
        },
      },
      { say: 'Facts are things you could film: "The cup had no label." Opinions are not: "Somebody was careless." Facts get problems fixed.' },
      {
        check: {
          ask: 'Which sentence belongs in an event report?',
          replies: [
            '"The new tech was sloppy again."',
            '"At 7:10 I found a medicine cup with no label on the back table."',
            '"Nobody here cares about labels."',
          ],
          right: 1,
          why: 'It states what, when and where, with no guess about why. Judgments about people have no place in a report. The facts speak for themselves.',
        },
      },
      { say: 'Where does the report go? Most hospitals have an electronic system or a form. Many keep it separate from the chart. Follow your hospital’s rule.' },
      { say: 'Tell your supervisor right away, and report within your shift. Memory fades by the next morning, and a few details can turn a puzzle into an answer.' },
      {
        say: 'After an event, even a small one, a good team holds a short debrief. Three minutes, standing up, with the people who were there.',
        board: {
          title: 'The debrief',
          lines: [
            'What went well?',
            'What did not?',
            'What will we change?',
            'Who does it, and by when?',
          ],
        },
      },
      { say: 'End a debrief with one change, not ten. "From now on, every cup is labeled when it is filled." One owned change beats a long list.' },
      { say: 'If something unsafe is not fixed, do not drop it. Go up the chain of command: the charge nurse, the manager, then the hospital’s safety office.' },
      { say: 'Reports and debriefs are private. They stay in the hospital’s system, not in hallway talk, group chats or social media.' },
      {
        check: {
          ask: 'The surgeon operates on the wrong side of the patient. What kind of event is it?',
          replies: [
            'A near miss',
            'A never event, and a serious adverse event',
            'A normal complication',
          ],
          right: 1,
          why: 'Wrong-site surgery is one of the never events: serious, preventable and harmful. It is exactly what the time out is meant to stop.',
        },
      },
      {
        lab: {
          title: 'A three-minute debrief',
          at: 0,
          intro: 'Come to the demonstration table. A case just ended with a ten-minute delay: the right clips were not in the room. Rosalind leads the debrief.',
          steps: [
            {
              do: 'Start with what went well',
              see: 'Dr. Hale says the time out was clean, and the count was right. You add that the team held calmly while the clips were found.',
            },
            {
              do: 'Say what did not go well',
              ask: 'Which statement helps the debrief most?',
              replies: [
                '"Supply never has what we ask for."',
                '"The cart was not checked against the card until 7:25."',
                '"Somebody should have caught this."',
              ],
              right: 1,
              why: 'It is a fact about the process, with a time, and it points to a fix. The other two blame a group or a person without saying what to change.',
            },
            {
              do: 'Agree on one change',
              ask: 'What is the best change to commit to?',
              replies: [
                'Everybody should try harder',
                'The scrub checks the cart against the card the evening before and flags gaps',
                'Nothing. It was a one-time thing',
              ],
              right: 1,
              why: 'A good change is specific, owned by a person, and done at a set time. "Try harder" changes nothing, and ignoring it means it will happen again.',
            },
            {
              do: 'Close the debrief',
              see: 'Rosalind writes the change on the unit board, with your name and the date it will start. Two minutes later the next patient is wheeled in.',
            },
          ],
          record: 'In your own words: write a one-line change that a team could really make after a delay.',
          after: 'Three minutes, one change, one owner. That is a debrief that works.',
        },
      },
      {
        code: {
          title: 'Write an event report',
          kind: 'write',
          prompt: 'At 7:10 in OR 4 you found a cup of clear liquid with no label on the back table. You removed it and told Rosalind, the circulator. In four to eight sentences, write the event report. Use facts only.',
          starter: 'Somebody left a cup out and it was dumb.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Gives a time', uses: '\\d:\\d\\d', flags: 'i' },
            { name: 'Says the cup had no label', uses: '(no label|unlabeled|unlabelled)', flags: 'i' },
            { name: 'Says who was told', uses: '(told|notified|informed|reported to)', flags: 'i' },
            { name: 'Has no blame words', lacks: '(careless|stupid|dumb|lazy|idiot|incompetent|sloppy)', flags: 'i' },
          ],
          hints: [
            'Begin with the time, the room and what you found.',
            'Say what you did right away, who you told, and that nothing was given to a patient. Leave out guesses about why.',
          ],
          solution: 'At 7:10 on the back table in OR 4, I found a medicine cup of clear liquid with no label. I did not know what it held. I took it off the field before the patient came into the room. I told Rosalind, the circulating nurse, right away, and she replaced it with a labeled cup of saline. Nothing from the cup was given to a patient. I am reporting it so the team can look at how cups are labeled during setup.',
          review: 'Look for the time and place, facts in order, what was done and who was told, no guesses about causes, and no blame.',
          after: 'Plain, in order, and fair to everyone. That is what a good report sounds like.',
        },
      },
      {
        explain: {
          ask: 'Explain why a hospital wants near misses reported even when nobody was hurt.',
          look: ['system', 'fix', 'learn', 'before', 'harm'],
          model: 'A near miss shows a weak spot in how we work. If we report it, the hospital can fix the system before the same slip reaches a patient. It costs nothing but a few minutes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A near miss is caught before harm; an adverse event harms; a never event is serious and preventable.',
      'An event report holds facts in order: who, what, when, where, what was done and who was told.',
      'A debrief asks what went well, what did not and what to change, and ends with one owned change.',
      'If a problem stays unsafe, go up the chain of command, and keep it out of hallway talk.',
    ],
    words: [
      { term: 'near miss', means: 'a mistake caught before it reaches the patient' },
      { term: 'adverse event', means: 'an event that harms a patient' },
      { term: 'never event', means: 'a serious, preventable error such as wrong-site surgery' },
      { term: 'just culture', means: 'fair treatment of honest mistakes and reckless acts' },
      { term: 'chain of command', means: 'the path up from a supervisor to higher leaders' },
    ],
    homework: {
      deed: 'Write a no-blame report of one real near miss from your own life',
      how: "1. Think of a real near miss: a late bill you caught in time, a wrong turn, a missed step in a task.\n2. Write a report of 4 to 8 sentences: when, where, what happened, what you did, who you told. Use facts only.\n3. Underline any sentence that is an opinion and rewrite it as a fact.\n4. End with one change you will make, and who owns it. Takes about 20 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'st302-11',
    title: 'Medications, specimens and implants: stay traceable',
    minutes: 14,
    goals: [
      'Say what must be labeled on the field and how two people check it',
      'Hand off a specimen so it cannot be mixed up',
      'Describe what goes into an implant record and why it matters',
    ],
    steps: [
      {
        say: 'Wednesday, a day of knee operations. In one case something goes in, something comes out and something stays. All three must be traceable.',
        board: {
          title: 'ST 302 · Lesson 11: Traceable',
          lines: [
            'In: medications and fluids',
            'Out: specimens',
            'Stays: implants',
            'Plus: the patient’s privacy',
          ],
        },
      },
      { say: 'Traceable means that if anyone asks later, "what was that, whose was it, and where did it go?", the answer is on paper, and it is right.' },
      {
        say: 'Start with medications. On a sterile field, every clear liquid looks alike. So everything gets a label, even when there is only one.',
        board: {
          title: 'Labeling on the field',
          lines: [
            'Every cup, syringe and basin that holds a liquid',
            'Name, strength and amount at least',
            'Many hospitals add initials, date and time',
            'Label when it is filled, not later',
          ],
        },
      },
      { say: 'In the U.S., the Joint Commission requires labels on medicines on and off the field. An unlabeled liquid is unknown and is discarded.' },
      { say: 'Two people check each label. The circulator reads it aloud, and you look at the container. Then you read it, and she looks. Out loud and by eye, both.' },
      {
        say: 'Now specimens. When the surgeon removes tissue for pathology, you hand it off the field and the circulator labels it. The tissue cannot be replaced.',
        board: {
          title: 'The specimen handoff',
          lines: [
            'Surgeon says what it is and where it came from',
            'Say it back, including left or right',
            'Circulator labels: name, number, what, site, time',
            'Read the label aloud to the team',
            'Right container, as the surgeon said',
          ],
        },
      },
      { say: 'The container depends on the tissue. Most go in formalin, a preservative. Some go fresh, for an answer during the case. Ask, never guess.' },
      { say: 'Trouble comes with two specimens, especially left and right. Handle one at a time, label each before the next arrives, and keep them apart.' },
      {
        check: {
          ask: 'The surgeon hands you a piece of tissue from the left knee. You still hold a labeled container from the right. What do you do?',
          replies: [
            'Put both in the same container',
            'Hand off each one separately, and have each labeled and read aloud before the next',
            'Label them both at the end of the case',
          ],
          right: 1,
          why: 'One specimen, one container, one label at a time. Two in one container, or labels made later, are how left and right get swapped.',
        },
      },
      {
        say: 'Last, what stays in: the implant. For the knee, that is a metal and plastic joint. Each piece has a manufacturer, a size, and lot and serial numbers.',
        board: {
          title: 'The implant record',
          lines: [
            'Manufacturer and product name',
            'Size, side and type',
            'Lot and serial numbers',
            'Expiration date',
            'Peel-off stickers go in the record',
          ],
        },
      },
      { say: 'Why does this matter? Years later a maker may recall a part. Hospitals use these records to find every patient who has it.' },
      { say: 'A final rule: patients are private. In the U.S. the law is HIPAA. No photos in the room, no names in the hallway, no stories online.' },
      { say: 'The patient is a person, even asleep. Talk in the room the way you would with the patient’s family standing there, and you will not go wrong.' },
      {
        check: {
          ask: 'A classmate posts a photo of a surgical tray on social media, with no patient in view. What is the risk?',
          replies: [
            'None. No patient is visible',
            'Dates, rooms or procedures can identify a patient, and photos in the room break policy',
            'Only that the picture is badly lit',
          ],
          right: 1,
          why: 'Private information can be identified from small details. Hospitals ban photos in the room. When in doubt, take no picture and post nothing.',
        },
      },
      {
        lab: {
          title: 'The label drill',
          at: 1,
          intro: 'Come to the instrument tray. The back table has a basin, a cup, a syringe and a bowl of irrigating saline. Rosalind asks you what needs a label.',
          steps: [
            {
              do: 'Look over the table',
              see: 'You see a basin of saline, a cup of local anesthetic, a syringe with it and a bowl of irrigation. Only the syringe has a label on it.',
            },
            {
              do: 'Decide what needs labels',
              ask: 'Which items need a label?',
              replies: [
                'Only the cup',
                'The basin, the cup and the bowl too. Every liquid, even saline',
                'Only drugs, not saline',
              ],
              right: 1,
              why: 'Every container with a liquid is labeled, saline included. Clear liquids look identical, and a mistake would be invisible.',
            },
            {
              do: 'Do the two-person check',
              see: 'Rosalind reads "Lidocaine 1 percent with epinephrine, 10 milliliters" aloud as you look at the cup. Then you read it back while she checks it. The label goes on.',
            },
            {
              do: 'Find the unlabeled one',
              ask: 'Under the towel you find an unlabeled syringe. What happens to it?',
              replies: [
                'Label it from memory',
                'Treat it as unknown, discard it safely, and use a new labeled one',
                'Use it. It looks like the same drug',
              ],
              right: 1,
              why: 'Nobody can say for sure what is inside. Never label from memory. Discard it, sharps in the sharps container, and start with a fresh, labeled syringe.',
            },
          ],
          record: 'In your own words: write how a two-person label check works.',
          after: 'Ten seconds a label. That is the price of never wondering what is in the cup.',
        },
      },
      {
        code: {
          title: 'Say the specimen handoff',
          kind: 'write',
          prompt: 'The surgeon removes a piece of tissue from the left knee. In three to six sentences, write what you say as you hand it to Rosalind so that nothing can be mixed up.',
          starter: 'Here is a thing from the knee.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Says it is a specimen', uses: 'specimen', flags: 'i' },
            { name: 'Says left', uses: '\\bleft\\b', flags: 'i' },
            { name: 'Mentions the label', uses: '(label|labeled)', flags: 'i' },
            { name: 'Asks for a read-back', uses: '(read|repeat|confirm)', flags: 'i' },
          ],
          hints: [
            'Say what it is and where it came from, with the side.',
            'Ask her to label it and read the label aloud so you both hear it.',
          ],
          solution: 'Rosalind, this is a specimen from the left knee. It is tissue from the joint, and the surgeon wants it in formalin. Please label it with the patient’s name, the number and the site. Read the label aloud so I can confirm that it says left.',
          review: 'Look for what the specimen is, the correct side, the container, a request to label it and a read-back for confirmation.',
          after: 'Said once, clearly, with the side. That is how a left stays a left.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what goes in, what comes out and what stays in, and how is each one tracked?',
          example: 'In: medicines, labeled and checked by two. Out: specimens, labeled and read aloud. Stays: implants, recorded with lot numbers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Label every container that holds a liquid on the field, and have two people check each label.',
      'Hand specimens off one at a time, with the side said, a label made and read aloud.',
      'An implant record holds the maker, size, side, lot and serial numbers so parts can be traced.',
      'Patient information is private: no photos, no names in the hallway, nothing online.',
    ],
    words: [
      { term: 'traceable', means: 'recorded so anyone can tell what it was and where it went' },
      { term: 'specimen', means: 'tissue taken for the pathology lab' },
      { term: 'formalin', means: 'a preservative used for most specimens' },
      { term: 'implant', means: 'a device left inside the patient' },
      { term: 'HIPAA', means: 'the U.S. law that protects patient privacy' },
    ],
    homework: {
      deed: 'Check the labels and dates on every medicine and cleaner at home',
      how: "1. Gather the medicines and cleaning products in your home. Do not open or mix anything.\n2. For each, read the label: is the name clear, is there a date, and is it in its own container?\n3. Make a list of anything unlabeled or past its date. Set expired medicines aside for a pharmacy take-back, out of reach of children.\n4. Do not change anyone’s doses. Ask a pharmacist if you have a question. Takes about 20 minutes.",
      link: 'https://www.fda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'st302-12',
    title: 'Keeping yourself safe: sharps, radiation and lifting',
    minutes: 14,
    goals: [
      'Use a neutral zone and a hands-free pass for sharps',
      'Say the first steps after a needlestick and why to act within hours',
      'Use time, distance and shielding to cut radiation exposure',
    ],
    steps: [
      {
        say: 'Thursday, an orthopedic case with an X-ray machine. Today is about you. A hurt scrub cannot protect a patient, and this job has real hazards.',
        board: {
          title: 'ST 302 · Lesson 12: You are part of the team',
          lines: [
            'Sharps: needles and blades',
            'Radiation: the X-ray machine',
            'Lifting and moving patients',
            'Chemicals, and your own limits',
          ],
        },
      },
      { say: 'Sharps first. Needle sticks and cuts are among the most common injuries in operating rooms. Blood can carry hepatitis B, hepatitis C and HIV.' },
      {
        say: 'The risk from one stick is small, but it is real, and almost all of it can be avoided by habits. Habits are what we train.',
        board: {
          title: 'Sharps habits',
          lines: [
            'A neutral zone: sharps are set down, not hand to hand',
            'Say "sharp" when you pass one',
            'Never recap a needle by hand',
            'Remove blades with a tool; sharps go in the container',
            'Many scrubs double-glove',
          ],
        },
      },
      { say: 'In the U.S., an OSHA standard requires employers to offer the hepatitis B vaccine free, and to supply gloves, sharps containers and training.' },
      {
        say: 'If you are stuck or cut, you act at once. Do not finish the stitch. Tell the surgeon, and step back.',
        board: {
          title: 'After a needlestick',
          lines: [
            'Say so aloud and step away from the field',
            'Wash the wound with soap and water',
            'Eyes or mouth: rinse with plenty of water',
            'Report to your supervisor and employee health now',
            'Some treatments work best within hours',
          ],
        },
      },
      { say: 'Why right away? Some preventive treatment works best within hours, so waiting costs you. Reporting also lets the patient’s status be checked.' },
      { say: 'The case may pause while you re-scrub, and a relief takes your place. That is the right outcome. Nobody worth working with will mind.' },
      { say: 'Fatigue is a hazard too. A tired scrub slips with sharps. Ask for relief, eat when you can, and say when you are at your limit.' },
      {
        check: {
          ask: 'You jab your finger on a suture needle near the end of a case. What is the right first move?',
          replies: [
            'Finish the case, then mention it',
            'Say so aloud, step back, wash the wound, and report right away',
            'Hide it. Reporting causes paperwork',
          ],
          right: 1,
          why: 'Treatment works best when started early, and the team can cover your place. Never hide an injury. Wash the wound and report it.',
        },
      },
      { say: 'Radiation next. Bone and spine cases use X-ray, often a C-arm that takes pictures during the case. Exposures add up over a career.' },
      {
        say: 'Three habits keep your dose small: less time in the beam, more distance, and shielding. They are simple, and they work.',
        board: {
          title: 'Time, distance, shielding',
          lines: [
            'Time: stay in the beam only as long as you must',
            'Distance: step back, as far as the job allows',
            'Shielding: lead apron and thyroid shield',
            'Wear your dosimeter badge as your hospital directs',
            'Dose rate falls with the square of the distance',
          ],
        },
      },
      {
        solve: {
          title: 'Stepping back',
          prompt: 'At 1 meter from the beam the dose rate is 12 units per minute. The rate falls with the square of the distance. What is it at 2 meters?',
          answer: 3,
          unit: 'units per minute',
          hints: [
            'Doubling the distance divides the rate by 2 × 2.',
            '12 ÷ 4.',
          ],
          solution: 'Twice the distance means the rate drops by 2² = 4. 12 ÷ 4 = 3 units per minute. One long step back makes a big difference.',
          after: 'Distance is free. Taking a step back costs nothing and cuts the dose sharply.',
        },
      },
      {
        solve: {
          title: 'Your turn: four meters',
          prompt: 'Using the same 12 units per minute at 1 meter, what is the dose rate at 4 meters? Give the number of units per minute.',
          answer: 0.75,
          tolerance: 0.01,
          unit: 'units per minute',
          hints: [
            'Four times the distance divides the rate by 4 × 4.',
            '12 ÷ 16.',
          ],
          solution: 'Four times the distance means the rate drops by 4² = 16. 12 ÷ 16 = 0.75 units per minute. Far from the beam, the dose is a small fraction of what it is close up.',
          after: 'Aprons do the rest. Hang your lead apron by its hanger. A folded apron can crack.',
        },
      },
      { say: 'Lifting and moving. Back injuries are common in the operating room. Moving a patient is a team task with a sliding board and a count.' },
      { say: 'Chemicals too. Each has a safety data sheet, an SDS, listing hazards, first aid and spill steps. Know where they are and where the eyewash is.' },
      {
        check: {
          ask: 'Why is a lead apron hung by its hanger rather than folded?',
          replies: [
            'It looks tidier',
            'Folds can crack the lead layer, which leaves gaps in the protection',
            'Folding makes it lighter',
          ],
          right: 1,
          why: 'Cracks in the lead let radiation through where you cannot see it. Aprons are also checked on a schedule. Report any damage.',
        },
      },
      {
        lab: {
          title: 'At the sink after a stick',
          at: 2,
          intro: 'Come to the scrub sink. In this drill you have just pricked your finger through your glove. Rosalind watches what you do first.',
          steps: [
            {
              do: 'Say it and step away',
              see: 'You say, "I am stuck. I need to break scrub." Dr. Hale lowers the instrument, and Rosalind calls for a relief scrub.',
            },
            {
              do: 'Remove glove and gown',
              ask: 'What is the right order at the sink?',
              replies: [
                'Take off your gloves, wash the wound with soap and water, and tell Rosalind',
                'Squeeze the wound hard, then put on new gloves',
                'Dip it in alcohol and go back to work',
              ],
              right: 0,
              why: 'Soap and running water is the standard first aid. Squeezing or scrubbing hard does not help, and going back to work delays treatment.',
            },
            {
              do: 'Report the exposure',
              see: 'Rosalind calls the charge nurse. You fill out an exposure report with the time, the instrument and the patient’s name for testing as policy says. Employee health sees you within the hour.',
            },
            {
              do: 'Think about what happened',
              ask: 'The needle was passed hand to hand. What habit would have helped?',
              replies: [
                'A neutral zone, and saying "sharp" before passing it',
                'Wearing thinner gloves',
                'Passing it faster',
              ],
              right: 0,
              why: 'Setting sharps down in a neutral zone means two hands are never near one point. Saying the word gives the other person a warning too.',
            },
          ],
          record: 'In your own words: write the first four things you do after a needlestick.',
          after: 'Your own safety is part of the patient’s. Report fast, treat fast, and come back safe.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should report a minor needlestick even if the wound looks tiny.',
          look: ['report', 'hours', 'treatment', 'exposure', 'tested'],
          model: 'A tiny stick can still carry an infection, and some preventive treatment works best within hours. Reporting gets me checked quickly, and lets the patient be tested so I know the risk.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Sharps habits: a neutral zone, say "sharp," never recap by hand, and the sharps container.',
      'After a stick: say so, wash with soap and water, and report right away. Some treatment works best within hours.',
      'Radiation: time, distance and shielding. Doubling the distance cuts the rate to a quarter.',
      'Know the SDS and the eyewash; move patients with devices and a team, not by hand alone.',
    ],
    words: [
      { term: 'neutral zone', means: 'a spot where sharps are set down instead of handed' },
      { term: 'bloodborne pathogen', means: 'a germ carried in blood, such as hepatitis B' },
      { term: 'C-arm', means: 'a C-shaped X-ray machine used during surgery' },
      { term: 'dosimeter', means: 'a badge that measures radiation exposure' },
      { term: 'SDS', means: 'safety data sheet: hazards, first aid and spill steps' },
    ],
    homework: {
      deed: 'Find the safety data sheet for a cleaner you own and make a safety card',
      how: "1. Pick one household cleaner. Do not open it or mix it with anything.\n2. Search the maker’s name and product name with the words safety data sheet, and open the PDF from the maker’s own site.\n3. Write a card with its main hazards (section 2), first-aid steps (section 4) and protective gear (section 8).\n4. Tape the card inside the cupboard where the cleaner lives. Takes about 20 minutes.",
      link: 'https://www.osha.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'st302-13',
    title: 'Plan your Operating Room Team Handbook',
    minutes: 13,
    goals: [
      'Say who your handbook is for and what each of its six pages must do',
      'Name what stays out of it: patient details, copied text, false claims',
      'Write a one-paragraph plan with a finish line and a time budget',
    ],
    steps: [
      {
        say: 'Welcome to unit four, your project. Over four lessons you will make one real thing, and keep it: your own Operating Room Team Handbook.',
        board: {
          title: 'ST 302 · Lesson 13: Plan it',
          lines: [
            'One handbook, six pages, one reader',
            'Four sittings: plan, build, test, finish',
            'Each lesson’s homework is that step, done in real life',
            'You keep it, and you can show it',
          ],
        },
      },
      { say: 'Why a project? A program director or hiring manager cannot see inside your head. A handbook shows how you think, and it helps on day one.' },
      { say: 'Who is it for? First, you: a scrub in training who wants one place to look before a clinical day. Second, a reader such as an instructor.' },
      {
        say: 'Here are the six pages. Each has one job. If you cannot say a page’s job in one sentence, it is not ready to be written.',
        board: {
          title: 'The six pages',
          lines: [
            '1. Team map: who does what, sterile or not',
            '2. Scripts: read-back, time out, speaking up',
            '3. Emergency cards: fire, bleeding, MH',
            '4. A practice case: card, setup, counts (made up)',
            '5. Study plan and 6. Your introduction',
          ],
        },
      },
      { say: 'Use the words from ST 201, 202, 301 and this class. Your own notes are your first source. It should sound like you, not like a manual.' },
      {
        say: 'Now what stays out. This matters as much as what goes in, and it keeps you honest and safe.',
        board: {
          title: 'What stays out',
          lines: [
            'No real patient details, ever, from any clinical day',
            'No photos taken in a hospital',
            'No pages copied from books. Write in your words',
            'No credential you do not hold',
          ],
        },
      },
      { say: 'Patient privacy is both law and ethics. Even initials and a room number can identify someone. Your practice case is made up, and the handbook says so.' },
      { say: 'Name your sources. Your notes, your instructor, and official pages such as the NBSTSA and the Joint Commission. A fact with no source is a rumor.' },
      { say: 'Keep one folder for everything: notes, drafts and sources. Hunting for a file at the start of a sitting wastes the time you planned.' },
      {
        check: {
          ask: 'For the practice-case page, you remember a real patient from a clinical day. What do you do?',
          replies: [
            'Use the case, but change only the name',
            'Make up a case instead, from your class material, with no real details',
            'Use initials and the date, since that is anonymous enough',
          ],
          right: 1,
          why: 'Small details can identify a real person. A made-up case teaches the same skills with no privacy risk. Keep real patients out of your handbook entirely.',
        },
      },
      {
        say: 'Next, a finish line. "Done" is a list you can check. Without one, a project is never finished, or it is finished by quitting.',
        board: {
          title: 'My handbook is done when…',
          lines: [
            'All six pages exist, one page each',
            'Every number has a named source',
            'No patient details anywhere',
            'A friend can read a page and say what it means',
          ],
        },
      },
      {
        say: 'Next, time. Guess how long each page takes, then add a quarter for surprises. Plans are almost always too short, and you will want slack.',
        board: {
          title: 'A time budget',
          lines: [
            'Pages × minutes per page',
            'Add 25% for surprises',
            'Split it across four sittings',
            'Put each sitting on your calendar',
          ],
        },
      },
      {
        solve: {
          title: 'The time budget',
          prompt: 'You estimate six pages at 20 minutes each. You add a quarter more time for surprises. How many minutes should you plan in all?',
          answer: 150,
          unit: 'minutes',
          hints: [
            '6 × 20 gives the base time.',
            '120 minutes, plus a quarter of 120.',
          ],
          solution: '6 × 20 = 120 minutes. A quarter of 120 is 30. 120 + 30 = 150 minutes. Spread over four sittings, that is about 40 minutes each.',
          after: 'Now four sittings of 40 minutes fit, with a little room to spare.',
        },
      },
      { say: 'Watch for two traps. One is perfectionism: a plain, finished page beats a perfect, missing one. The other is a plan too big to finish.' },
      {
        check: {
          ask: 'Which is the best "job" for the emergency-cards page?',
          replies: [
            'Everything I know about emergencies',
            'One card each for fire, bleeding and MH, each with steps I can read in ten seconds',
            'A long essay on hospital safety',
          ],
          right: 1,
          why: 'It is specific, short and checkable. A page with a job you can finish and test beats one that tries to hold everything.',
        },
      },
      {
        check: {
          ask: 'Your plan says, "Make a handbook someday." What is missing?',
          replies: [
            'A finish line and dates, so you can tell when it is done',
            'More adjectives',
            'A fancy cover',
          ],
          right: 0,
          why: 'A plan needs a clear "done" and dates on the calendar. Without them, someday never arrives.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In three to six sentences, write your plan: who the handbook is for, what the six pages are, when you will finish, and how you will know it is done.',
          starter: 'I will make a thing.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names the handbook', uses: 'handbook', flags: 'i' },
            { name: 'Mentions the pages', uses: 'pages?', flags: 'i' },
            { name: 'Gives a time frame', uses: '(week|day|friday|monday|saturday|sunday|by )', flags: 'i' },
            { name: 'Says what done means', uses: '(done|finish|complete)', flags: 'i' },
          ],
          hints: [
            'Start with who it is for, and say it has six pages.',
            'Add the date you will finish, and one thing you will check to say it is done.',
          ],
          solution: 'I am making an Operating Room Team Handbook for myself, so I can review it before clinical days. It has six pages: a team map, scripts, emergency cards, a practice case, a study plan and my introduction. I will work on it in four sittings of about 40 minutes and finish by the end of next week. It is done when every page exists, every number has a source and a friend can read a page and explain it.',
          review: 'Look for a clear reader, the six pages, a date, and a finish line that can be checked.',
          after: 'Now it has a reader, a date and a finish line. That is a plan.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the one-sentence job of each of the six pages.',
          example: 'Page 1: show who does what and who is sterile. Page 2: give me words I can say without thinking.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A project works with one reader, six pages with one job each, and a finish line you can check.',
      'Keep out real patient details, hospital photos, copied text and any credential you do not hold.',
      'Budget the time: pages times minutes, plus a quarter, split across four sittings.',
      'Write the plan down with dates, and put each sitting on your calendar.',
    ],
    words: [
      { term: 'handbook', means: 'a short guide you can look things up in' },
      { term: 'finish line', means: 'a checklist that says when the work is done' },
      { term: 'source', means: 'where a fact comes from' },
      { term: 'de-identified', means: 'with nothing that could identify a real patient' },
      { term: 'time budget', means: 'a plan for how much time each part will take' },
    ],
    homework: {
      deed: 'Write your handbook plan, a six-page outline and four sittings',
      how: "1. Write your plan paragraph: the reader, the six pages, the finish date and what done means.\n2. Make an outline: six headings with one sentence each on that page’s job.\n3. Put four sittings of about 40 minutes on your calendar, with dates.\n4. Create a folder named for the project, and save your plan and outline in it. Takes about 30 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'st302-14',
    title: 'Build the core pages of your handbook',
    minutes: 14,
    goals: [
      'Write a team map that says what only each person does',
      'Design an emergency card with a verb-first line for every step',
      'Check a card’s numbers against a source before you trust them',
    ],
    steps: [
      {
        say: 'Sitting two: build. Today you draft pages one, two and three. Ugly is fine. Finished beats polished, and sitting three is for fixing.',
        board: {
          title: 'ST 302 · Lesson 14: Build it',
          lines: [
            'Page 1: team map',
            'Page 2: three scripts',
            'Page 3: emergency cards',
            'Draft first, fix later',
          ],
        },
      },
      {
        say: 'Page one is the team map. A simple table is enough: each person, whether they are sterile, what they do, and the one thing only they do.',
        board: {
          title: 'The team map',
          lines: [
            'Surgeon · sterile · leads · decides',
            'Scrub · sterile · field and counts · the field',
            'Circulator · not sterile · room and supplies · opens items',
            'Anesthesia · not sterile · airway · medicines',
          ],
        },
      },
      { say: 'The last column is the point. If two rows say the same thing in it, the roles overlap, and you may have written something wrong.' },
      { say: 'Page two holds three scripts to say word for word: a read-back, your time-out lines, and a speak-up using concerned, uncomfortable and safety.' },
      { say: 'Write them as you would say them, in short sentences. They should be easy to say with a dry mouth and a fast heart.' },
      { say: 'Write each one down, then say it aloud. If you stumble on a word, change the word. The script should fit your mouth, not the other way round.' },
      {
        say: 'Page three is emergency cards. One card per emergency, with a layout that can be read in ten seconds, because no one reads paragraphs in a crisis.',
        board: {
          title: 'Card layout',
          lines: [
            'Top: the emergency, in big letters',
            'Five steps at most, each starting with a verb',
            'Who does each step: scrub, circulator, anesthesia',
            'Numbers with units, such as 2.5 mg per kg',
            'Bottom: where the facts came from, and the date',
          ],
        },
      },
      { say: 'Verbs first because a verb is something to do: "Remove the drape." "Press." "Tell anesthesia." A noun is only a thing to think about.' },
      { say: 'Numbers are where a card can hurt someone. Every number needs a source. A wrong dose on a card is worse than no card at all.' },
      { say: 'Start with the card you know best, the fire card, and let it set the shape for the other two. Momentum is worth more than order.' },
      { say: 'One firm rule. Your card is a study aid. On the job, the hospital’s own protocols and your team lead come first. Say so at the foot of the page.' },
      {
        check: {
          ask: 'On your team map, the row for the circulating nurse says "sterile." What is wrong with it?',
          replies: [
            'Nothing. Every team member is sterile',
            'She is not sterile. That is why she can move about the room and open supplies',
            'She should be listed as the leader',
          ],
          right: 1,
          why: 'The circulator stays non-sterile so she can move around, fetch and chart. A wrong row on page one shows the roles are not yet clear in your mind.',
        },
      },
      {
        lab: {
          title: 'Build the fire card',
          at: 0,
          intro: 'Come to the demonstration table. We will build the fire card together, line by line. Rosalind plays the reader who has ten seconds.',
          steps: [
            {
              do: 'Write the top line',
              ask: 'Which top line works best?',
              replies: [
                'PATIENT FIRE',
                'Fire Safety and Prevention in the Perioperative Setting',
                'A few thoughts on fire',
              ],
              right: 0,
              why: 'It names the emergency in big, plain words that can be read at a glance. A long title wastes the seconds the card is for.',
            },
            {
              do: 'Write the first step',
              ask: 'Which first step is best?',
              replies: [
                'Remove the burning drape from the patient and put it out with saline',
                'Fire can be dangerous',
                'The alarm should be considered',
              ],
              right: 0,
              why: 'It starts with a verb, says who does what to what, and is the first move. The other two do not tell anyone what to do.',
            },
            {
              do: 'Test it on the reader',
              see: 'Rosalind reads the card for ten seconds and says back, "Take the drape off, put it out with saline, someone calls it in, check the patient." She got it all.',
            },
            {
              do: 'Add the footer',
              see: 'You add, "Study aid. Follow hospital protocol. Source: ST 302 lesson 3 and the hospital’s fire policy." The card is done.',
            },
          ],
          record: 'In your own words: write the top line and first step of one of your cards.',
          after: 'Top line, verb-first steps, a footer. Copy that shape for the bleeding and MH cards.',
        },
      },
      {
        check: {
          ask: 'Which step is written best for an emergency card?',
          replies: [
            'Bleeding can be serious and needs attention',
            'Press laparotomy sponges into the wound and hold firm pressure',
            'It is important to think about pressure',
          ],
          right: 1,
          why: 'It starts with a verb, names the tool and the action, and can be done at once. A card is for moving, not thinking.',
        },
      },
      {
        say: 'Now check a number. A card says: "Dantrolene: 2.5 mg per kg. Each vial is 20 mg." Before you trust it, work it through on a real weight.',
        board: {
          title: 'Check a card’s numbers',
          lines: [
            'Dose = weight × 2.5 mg per kg',
            'Vials = dose ÷ 20, rounded up',
            'Does the card say "round up"?',
            'Does the card say hospital kits may differ?',
          ],
        },
      },
      {
        solve: {
          title: 'Test the MH card',
          prompt: 'Your card says 2.5 mg per kg, in 20 mg vials. Test it on a patient of 70 kg. How many vials, rounded up to a whole vial?',
          answer: 9,
          unit: 'vials',
          hints: [
            '70 × 2.5 is the dose in mg.',
            '175 mg ÷ 20 mg = 8.75, so round up.',
          ],
          solution: '70 × 2.5 = 175 mg. 175 ÷ 20 = 8.75, so 9 vials. If your card did not say to round up, add that line. Always test a card with a real number.',
          after: 'A card that has been tested is a card that can be trusted.',
        },
      },
      {
        code: {
          title: 'Write the bleeding card',
          kind: 'write',
          prompt: 'Write the steps of a heavy-bleeding card as a numbered list of four to six lines, each starting with a verb. Include pressure, telling the room, and the sponge count.',
          starter: '1. Panic and wait.',
          tests: [
            { name: 'Four to six numbered steps', count: '^\\s*\\d\\.', min: 4, max: 6, flags: 'm' },
            { name: 'Between 25 and 100 words', words: [25, 100] },
            { name: 'Mentions pressure', uses: 'pressure', flags: 'i' },
            { name: 'Tells the room', uses: '(tell|call|say)', flags: 'i' },
            { name: 'Includes the sponge count', uses: 'count', flags: 'i' },
          ],
          hints: [
            'Number each line and start each with a verb: Press, Tell, Ready, Count.',
            'Make step one pressure, step two telling the room, and one step about counting every sponge.',
          ],
          solution: '1. Press laparotomy sponges into the wound and hold firm pressure.\n2. Tell the surgeon, anesthesia and the circulator that the bleeding is heavy.\n3. Ready suction, vascular clamps and long suture within reach.\n4. Count every sponge that goes in, and count them out before closing.\n5. Ask the circulator for blood and more hands.',
          review: 'Look for numbered lines that each begin with a verb, pressure first, the whole room told, and the count kept.',
          after: 'Five steps, each one an action. That card can be read in ten seconds.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does every card step start with a verb?',
          example: 'A verb tells me what to do right now. In a crisis I do not have time to decode a sentence.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The team map names each person, whether they are sterile, and the one thing only they do.',
      'Scripts are short and meant to be said aloud: read-back, time out lines, and speaking up.',
      'An emergency card has a big top line, up to five verb-first steps, who does what, and a source.',
      'Test every number on a real example, and say the card is a study aid, not hospital protocol.',
    ],
    words: [
      { term: 'team map', means: 'a page showing each role and what only that person does' },
      { term: 'script', means: 'words prepared to be said aloud' },
      { term: 'emergency card', means: 'a one-page, quick-read list of steps' },
      { term: 'protocol', means: 'the hospital’s official steps for a situation' },
      { term: 'study aid', means: 'a tool for learning that does not replace the rules' },
    ],
    homework: {
      deed: 'Draft pages 1, 2 and 3 of your handbook: team map, scripts, cards',
      how: "1. Page 1: make the team map table with four columns: role, sterile or not, what they do, the one thing only they do.\n2. Page 2: write your three scripts in your own words and say each aloud once.\n3. Page 3: draft three cards, for fire, bleeding and malignant hyperthermia. Write a source and a date at the foot of each.\n4. Work out one card’s numbers on a real example. Takes about 40 to 45 minutes.",
      link: 'https://www.mhaus.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'st302-15',
    title: 'Test your handbook with a real person',
    minutes: 14,
    goals: [
      'Test a page by having a real person explain it back to you',
      'Check each fact and number against a named source',
      'Ask a reviewer for help in a short, specific message',
    ],
    steps: [
      {
        say: 'Sitting three: test and improve. Every first draft is wrong in ways the writer cannot see. A fresh pair of eyes finds them in minutes.',
        board: {
          title: 'ST 302 · Lesson 15: Check it',
          lines: [
            'Teach it back to a real person',
            'Time yourself on the scripts',
            'Check every fact against a source',
            'Ask a reviewer, then fix',
          ],
        },
      },
      { say: 'You have practiced checking before: closed loop, the checklist, the debrief. Testing a handbook is the same idea, aimed at your own work.' },
      {
        say: 'The best test is teach-back. Give a page to a friend with no medical training and ask what it says. Where they stumble, the page fails.',
        board: {
          title: 'Teach-back',
          lines: [
            'Give them one page',
            'Say nothing while they read',
            'Ask: "What does this tell you to do?"',
            'Mark each place they pause or guess',
            'Fix those places',
          ],
        },
      },
      { say: 'Do not explain while they read. If you do, you are fixing the page with your voice and missing the problem. Silence is how you learn.' },
      { say: 'Also read each page aloud to yourself. Your ear catches long sentences and missing words that your eye slides over.' },
      { say: 'Second, time your scripts. You said the time out at the table in about a minute. Say yours aloud five times and write each time down.' },
      {
        solve: {
          title: 'Average run time',
          prompt: 'You time your time-out script five times: 82, 74, 68, 71 and 65 seconds. What is the average, in seconds?',
          answer: 72,
          unit: 'seconds',
          hints: [
            'Add the five times.',
            'The sum is 360. Divide by 5.',
          ],
          solution: '82 + 74 + 68 + 71 + 65 = 360. 360 ÷ 5 = 72 seconds. The times are dropping, which shows practice is working, but the script may be a little long.',
          after: 'A number lets you see progress. Aim for steady and clear, not for fast.',
        },
      },
      {
        say: 'Third, check the facts. Make a small table: each claim or number, its source, and a tick when you have checked it against that source.',
        board: {
          title: 'The fact-check table',
          lines: [
            'Claim or number: "2.5 mg per kg"',
            'Source: my notes, or an official page',
            'Checked on: the date',
            'If two sources disagree, ask your instructor',
          ],
        },
      },
      { say: 'Good sources are official: your instructor, your program, the certifying board, the hospital’s policy. A forum post is not a source.' },
      { say: 'Practice varies by hospital. When your page says "many hospitals," keep those words. Do not turn a local habit into a universal rule.' },
      { say: 'Take feedback calmly. Say thank you, do not defend, and decide later what to change. A correction about a fact is always worth taking.' },
      {
        say: 'Fourth, ask a professional to look it over: an instructor, a preceptor or a working surgical technologist. Make the ask small.',
        board: {
          title: 'A review request',
          lines: [
            'Who you are, in one line',
            'What is attached, and how long it takes to read',
            'Two or three specific questions',
            'A date, and thanks',
          ],
        },
      },
      { say: 'A good question is specific: "Is the dantrolene card right?" "Is my time out script missing anything?" "Is page two clear?" Not: "Thoughts?"' },
      {
        check: {
          ask: 'Your friend reads the bleeding card and asks what "pressure" means here. What does this tell you?',
          replies: [
            'The friend is not smart enough for the card',
            'The step is unclear, and you should write it in plainer words',
            'Nothing. Friends do not matter',
          ],
          right: 1,
          why: 'If a careful reader stumbles, the page failed, not the reader. Rewrite the step in plainer words, then test it again.',
        },
      },
      {
        check: {
          ask: 'Your notes say a vial is 20 mg. A reliable source you find says your hospital uses 250 mg vials. What do you do?',
          replies: [
            'Pick whichever is easier to remember',
            'Keep both, mark that they differ, and ask your instructor what your hospital uses',
            'Delete the card',
          ],
          right: 1,
          why: 'Products and policies differ. Write down what you know, say it differs, and ask the right person. Never guess about a dose.',
        },
      },
      {
        lab: {
          title: 'Teach-back at the sink',
          at: 2,
          intro: 'Come to the scrub sink. Rosalind has read your script page, and she will tell you what she understood. Listen without speaking.',
          steps: [
            {
              do: 'Stay quiet and listen',
              see: 'Rosalind says, "It tells me to say my name, my role and what I am confirming. I did not understand the line that says, ‘Verify the thing.’"',
            },
            {
              do: 'Decide what to do about it',
              ask: 'What is your best response to the unclear line?',
              replies: [
                'Explain it to her until she gets it',
                'Rewrite it in plain words, like "Confirm the patient, site and procedure"',
                'Decide she did not read carefully',
              ],
              right: 1,
              why: 'Explaining out loud fixes nothing on the page. Rewrite the line so the next reader gets it alone.',
            },
            {
              do: 'Make the fix',
              see: 'You change the line. Rosalind reads it again and says, "Confirm the patient, site and procedure. Now it is clear." You note the change and the date in your log.',
            },
          ],
          record: 'In your own words: write one place a reader could stumble in your handbook.',
          after: 'One real reader finds more than ten re-reads by yourself.',
        },
      },
      {
        code: {
          title: 'Ask for a review',
          kind: 'write',
          prompt: 'Write a message of three to six sentences to your instructor, asking for a review of your handbook. Say what is attached, ask one specific question, give a date, and thank them.',
          starter: 'Look at this.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says what is attached', uses: '(attach|attached|enclosed)', flags: 'i' },
            { name: 'Asks politely', uses: '(please|could you|would you)', flags: 'i' },
            { name: 'Gives a date', uses: '\\b(by|before)\\b', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Say who you are and that the handbook is attached, with how long it takes to read.',
            'Ask one specific question, give a date, and end with thanks.',
          ],
          solution: 'Hello Professor Kowalczuk, I am finishing an operating room team handbook for my own study. It is attached, and it is six pages that take about ten minutes to read. Could you please check my malignant hyperthermia card and tell me if anything is wrong or missing? I would like to finish by Friday. Thank you for your time.',
          review: 'Look for who is writing, what is attached, one specific question, a date, and polite thanks, all briefly.',
          after: 'Short, specific, with a date. That is easy to say yes to.',
        },
      },
      {
        explain: {
          ask: 'Explain why a reader who has no training can find problems in your page that you cannot.',
          look: ['assume', 'know', 'clear', 'fresh', 'stumble'],
          model: 'I know what I meant, so my brain fills in the gaps and I cannot see them. A new reader has only the page, so wherever they stumble, something is unclear or missing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Teach-back finds what a writer cannot see: give a page, stay silent, and mark where they stumble.',
      'Time your scripts several times and look at the average, aiming for clear, not just fast.',
      'Check each fact and number against a named source, and say "many hospitals" where practice differs.',
      'Ask a reviewer with a short, specific message that has an attachment, a question and a date.',
    ],
    words: [
      { term: 'teach-back', means: 'having someone explain your work back to you' },
      { term: 'fact-check', means: 'checking each claim against a source' },
      { term: 'reviewer', means: 'a person who reads your work to find problems' },
      { term: 'change log', means: 'a list of what you changed, when and why' },
      { term: 'average', means: 'the sum of the numbers divided by how many there are' },
    ],
    homework: {
      deed: 'Teach back two pages, fact-check your numbers and send a review request',
      how: "1. First draft pages 4 to 6, in plain words: a made-up practice case (the card, the setup and the counts, with no real patient), your six-week CST study plan with dates, and your three-to-six-sentence introduction answer.\n2. Give two pages to a friend or family member with no medical training. Stay quiet while they read, then ask what they would do. Mark each stumble.\n3. Make a fact-check table for your numbers: the claim, the source and the date checked. Fix any that do not match.\n4. Write a short review request to your instructor or a working professional, with the handbook attached, and send it only once all six pages exist. Start a change log with the date, what you changed and why. Takes about 60 minutes, so split it over two days.",
      link: 'https://www.ast.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'st302-16',
    title: 'Finish, show and use your handbook',
    minutes: 14,
    goals: [
      'Assemble a clean handbook that is safe to share',
      'Write truthful résumé lines and a short interview story about it',
      'Choose your next steps toward the CST exam and a first job',
    ],
    steps: [
      {
        say: 'Sitting four: finish and show it. By the end of today, you should have a handbook that you can hand to a stranger without a worry.',
        board: {
          title: 'ST 302 · Lesson 16: Finish it',
          lines: [
            'Assemble it, with a title page',
            'Scrub it for privacy and for claims',
            'Name it on a résumé, truthfully',
            'Tell it in an interview',
          ],
        },
      },
      { say: 'Assemble it as one document, in the order of your six pages. Add a title page with your name, the date, and a version number. Save it as a PDF.' },
      {
        say: 'Before it goes anywhere, scrub it. Read every page once for one thing only: anything that should not be there.',
        board: {
          title: 'Before you share',
          lines: [
            'No patient details or case notes from real patients',
            'No names of staff or hospitals without permission',
            'No photos from a clinical site',
            'No claim you cannot back up',
            'A line on the title page: "Student study aid"',
          ],
        },
      },
      { say: 'The title page line matters. "Student study aid. Not hospital policy." It tells the reader the truth about what the handbook is, and it protects you.' },
      { say: 'Version it too. When you update it after a class or a rotation, change the number. Then you can always say which draft you showed.' },
      {
        check: {
          ask: 'You are about to send your handbook to a manager. Page four has a note, "Mrs. R., room 12, hip, March." What do you do?',
          replies: [
            'Leave it. It is only initials',
            'Remove it, or replace it with a made-up case, then check every page again',
            'Black it out with a marker and send it',
          ],
          right: 1,
          why: 'Dates, rooms and procedures can identify a real person. Remove it completely and use a made-up case. Check every page for the same kind of slip.',
        },
      },
      {
        say: 'On a résumé, a project is a short line. Start with a verb, say what you made, say how it was checked, and say the result. Keep it true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: Built, Wrote, Designed',
            'What: a six-page operating room team handbook',
            'How checked: reviewed by an instructor',
            'Result: used to prepare for clinical days',
          ],
        },
      },
      { say: 'Only write what happened. If no instructor read it, do not say reviewed. Before the CST exam, say "preparing for the CST exam," never "CST."' },
      { say: 'Keep the PDF in a folder you control, and share it by private link or email. You choose who sees it. A portfolio is a folder of work you can show.' },
      {
        say: 'In an interview, you will be asked for a story. A simple shape is STAR: the situation, your task, your action, and the result.',
        board: {
          title: 'STAR',
          lines: [
            'Situation: where and when, in one sentence',
            'Task: what you needed to do',
            'Action: what you did, with "I"',
            'Result: what happened, or what you learned',
          ],
        },
      },
      { say: 'A good story from this project: you tested a page on a friend, found a confusing line, and rewrote it. Small, true and specific beats big and vague.' },
      {
        check: {
          ask: 'Which résumé line is truthful for a student who has only had a friend read the handbook?',
          replies: [
            'Wrote a six-page handbook and tested it with a reader outside the field',
            'Wrote a handbook approved by surgeons',
            'Certified surgical technologist with a published guide',
          ],
          right: 0,
          why: 'It says what really happened. The others claim an approval and a credential that do not exist. A false line can end a job offer.',
        },
      },
      {
        code: {
          title: 'Tell your story with STAR',
          kind: 'write',
          prompt: 'In four to seven sentences, tell an interviewer about testing your handbook. Use STAR: the situation, your task, what you did, and the result. Use "I" for your actions.',
          starter: 'I made a handbook.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names the handbook or a part of it', uses: '(handbook|card|script|checklist|read-?back|time out)', flags: 'i' },
            { name: 'Says what you did, with I', uses: '\\bI (told|asked|wrote|checked|tested|fixed|built|ran|made|said|rewrote|gave)\\b', flags: 'i' },
            { name: 'Gives a result', uses: '(result|so |because|learned|now )', flags: 'i' },
          ],
          hints: [
            'Start with the situation: you had a draft and a friend with no medical training.',
            'Say what you did, what the friend stumbled on, and what you changed as a result.',
          ],
          solution: 'I was finishing a handbook for operating room teams, and I wanted to know if it made sense to someone outside the field. My task was to find the unclear parts before anyone else read it. I gave my bleeding card to a friend and asked what it told her to do. She stumbled on the word pressure, so I rewrote the step in plainer words. Now every step starts with a verb, and I learned to test my work on a real reader.',
          review: 'Look for the four parts of STAR in order, "I" statements, one concrete action and a clear result, with nothing exaggerated.',
          after: 'Situation, task, action, result. Short, true and yours.',
        },
      },
      {
        say: 'Now, what next. Most employers and programs want a current CPR card for healthcare providers, called BLS. Many also want your vaccines up to date.',
        board: {
          title: 'Next steps',
          lines: [
            'BLS for healthcare providers, from a real class',
            'Your six-week CST study plan, with dates',
            'Ask your program about clinical placements',
            'Ask a hospital about a shadow day, politely',
            'Keep a log of cases once you are in clinical',
          ],
        },
      },
      { say: 'Spread study over weeks, like I said in lesson four. Then do the sums. A plan you can add up is a plan you can keep.' },
      {
        solve: {
          title: 'Add up the study plan',
          prompt: 'Your study plan is 40 minutes a day, 6 days a week, for 6 weeks. How many hours is that in all?',
          answer: 24,
          unit: 'hours',
          hints: [
            'Minutes: 40 × 6 days × 6 weeks.',
            '1,440 minutes, divided by 60.',
          ],
          solution: '40 × 6 = 240 minutes a week. 240 × 6 = 1,440 minutes. 1,440 ÷ 60 = 24 hours. That is about three working days of study, spread over six weeks.',
          after: 'Twenty-four hours is real, and it is possible. Put the first session on the calendar today.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the first next step you will take, and on what date?',
          example: 'I will book a BLS class for the first week of next month, and start my study plan on Monday.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Assemble the handbook as one PDF with a title page that calls it a student study aid.',
      'Scrub it before sharing: no patient details, no hospital photos, no claim you cannot back up.',
      'A résumé line is a verb, what you made, how it was checked and the result, and only what is true.',
      'Use STAR to tell the story, and put your next step, with a date, on your calendar.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for a story' },
      { term: 'BLS', means: 'basic life support, the CPR course for healthcare providers' },
      { term: 'shadow day', means: 'a day spent watching a professional at work' },
      { term: 'version number', means: 'a label that says which draft this is' },
    ],
    homework: {
      deed: 'Finish your handbook, scrub it, and write your résumé line and next step',
      how: "1. Assemble the six pages into one PDF with a title page: your name, the date, a version number and “Student study aid.”\n2. Read every page for patient details, hospital names, photos or claims you cannot back up. Remove them.\n3. Write one truthful résumé line, and your STAR story in four to seven sentences.\n4. Pick one next step (a BLS class, your study plan or a shadow-day request), put a date on your calendar, and show the handbook to one person. Takes about 45 minutes.",
      link: 'https://cpr.heart.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which team member is a registered nurse who is not sterile, opens supplies onto the field and watches the whole room?',
    replies: ['The circulating nurse', 'The first assistant', 'The scrub technologist', 'The anesthesiologist'],
    right: 0,
    why: 'The circulator is the room’s non-sterile eyes and hands. The scrub stays sterile at the field.',
  },
  {
    ask: 'The surgeon says, "Ten blade." What does a closed-loop reply sound like?',
    replies: ['A nod', '"On it."', '"Ten blade." and then the surgeon says "Yes."', 'Handing a blade without speaking'],
    right: 2,
    why: 'Closed loop means the receiver repeats the request and the sender confirms. A nod or silence leaves the loop open.',
  },
  {
    ask: 'When does the surgical safety checklist’s "sign in" take place?',
    replies: [
      'After the incision',
      'Before the first cut, with the whole team',
      'Before the patient is put to sleep',
      'Just before the patient leaves the room',
    ],
    right: 2,
    why: 'Sign in is before induction of anesthesia. Time out comes before the cut, and sign out comes before the patient leaves.',
  },
  {
    ask: 'During the time out, the consent form says left hip and the mark is on the right hip. What should happen?',
    replies: [
      'The surgeon decides alone and the case continues',
      'Everyone stops, and the team verifies before any incision',
      'The team goes on, and checks after the first cut',
      'The scrub fixes the paperwork',
    ],
    right: 1,
    why: 'A mismatch is a hard stop. Any team member may call it, and nothing is cut until it is resolved.',
  },
  {
    ask: 'An antibiotic was started at 8:45 and the incision is at 9:20. How many minutes before incision was it started?',
    replies: ['25 minutes', '40 minutes', '45 minutes', '35 minutes'],
    right: 3,
    why: 'From 8:45 to 9:20 is 15 plus 20 = 35 minutes, inside the usual 60-minute window.',
  },
  {
    ask: 'Which of these is an early sign of malignant hyperthermia?',
    replies: ['Rising carbon dioxide with a fast heart rate and stiff muscles', 'A warm room', 'A late fever alone', 'Mild itching'],
    right: 0,
    why: 'Rising CO2, a racing heart and stiff muscles come before fever. Fever is a late sign, so do not wait for it.',
  },
  {
    ask: 'The first dose of dantrolene is 2.5 mg per kg. A patient weighs 72 kg and each vial holds 20 mg. How many vials?',
    replies: ['6', '9', '10', '12'],
    right: 1,
    why: '72 × 2.5 = 180 mg, and 180 ÷ 20 = 9 vials. Multiply weight by the dose, then divide by what is in each vial.',
  },
  {
    ask: 'A small flame starts on a drape near the cautery. The first action of the scrub is to do what?',
    replies: [
      'Call the nursing supervisor',
      'Finish passing the instrument',
      'Remove the burning drape from the patient and put it out with saline',
      'Turn up the oxygen',
    ],
    right: 2,
    why: 'Get the fuel off the patient and put it out right away. Saline is kept on the field for this. The alarm can be raised by someone else.',
  },
  {
    ask: 'Which body awards the Certified Surgical Technologist credential?',
    replies: [
      'The hospital where you train',
      'The state nursing board',
      'The surgeon you work with',
      'The National Board of Surgical Technology and Surgical Assisting',
    ],
    right: 3,
    why: 'NBSTSA gives the national CST exam and credential. Check its website for the current rules.',
  },
  {
    ask: 'On your first day a surgeon asks for an instrument you do not know. What is the best response?',
    replies: [
      'Hand the closest one and hope',
      'Say you do not know it and ask to be shown',
      'Wait until the surgeon asks again',
      'Ask the patient',
    ],
    right: 1,
    why: 'Saying so is safe and respected. A guess in the sterile field can cost the patient and the team time.',
  },
  {
    ask: 'The surgeon says, "Give me the epi." Two vials sit on your table: epinephrine and ephedrine. What is the safest move?',
    replies: [
      'Hand the nearer vial and say nothing',
      'Wait until the surgeon says it again, louder',
      'Read back the full drug name and strength, check the label, and have the surgeon confirm',
      'Hand both and let the surgeon pick',
    ],
    right: 2,
    why: 'Epi can mean two very different drugs. Say the whole name and strength, check the label, and get a yes before it leaves your hand.',
  },
  {
    ask: 'A vial reads 0.5% bupivacaine, which is 5 mg in each mL. The surgeon draws up 20 mL. How many milligrams is that?',
    replies: ['100 mg', '25 mg', '50 mg', '10 mg'],
    right: 0,
    why: 'Milligrams are mg per mL times the mL drawn up: 5 × 20 = 100 mg. Reading the strength aloud keeps the percent from being missed.',
  },
  {
    ask: 'At the time out, patient, site and procedure all match, but the implant the surgeon needs is not in the room. What should happen?',
    replies: [
      'Cut now and send for it later',
      'Cancel the case at once',
      'The scrub fetches it from the shelf',
      'Hold until the implant is in the room and checked, then go on',
    ],
    right: 3,
    why: 'It is a fixable gap, not a mismatch of identity. Hold, get the item, check it, and go on. Cutting without it is far more risky.',
  },
  {
    ask: 'You are relieving a scrub who says, "It is all set," and starts to leave. What do you need before you say, "I have the field"?',
    replies: [
      'Nothing. She said it is all set',
      'A short report, the counts and the labeled medications, shown on the field',
      'To wait until the surgeon asks you',
      'To redo all the counts alone',
    ],
    right: 1,
    why: 'A handoff needs specifics: where the case stands, the counts, the medications on the field and what is next. Vague words are not a handoff.',
  },
  {
    ask: 'A patient weighs 85 kg. The first dantrolene dose is 2.5 mg per kg, in 20 mg vials. How many vials must be mixed, rounded up?',
    replies: ['10', '12', '11', '9'],
    right: 2,
    why: '85 × 2.5 = 212.5 mg. 212.5 ÷ 20 = 10.6, so round up to 11 vials, because 10 would leave the dose short.',
  },
  {
    ask: 'Which sentence belongs in a no-blame event report about an unlabeled cup?',
    replies: [
      'At 7:10 I found a medicine cup with no label on the back table.',
      'The tech who set up was careless.',
      'This always happens on Tuesdays.',
      'Nobody on this team follows the rules.',
    ],
    right: 0,
    why: 'A report holds facts: when, where and what. Judgments about people or habits start arguments, and they do not help fix the problem.',
  },
  {
    ask: 'The surgeon hands you tissue from the left knee while a labeled container from the right knee is still open. What is the safest way to handle it?',
    replies: [
      'Put both pieces in one container to save time',
      'Label both at the end of the case',
      'Ask the surgeon to remember which is which',
      'Hand off one at a time, label each and read it aloud before the next',
    ],
    right: 3,
    why: 'One specimen, one container, one label at a time. Mixing them or labeling later is how left and right get swapped, and tissue cannot be replaced.',
  },
  {
    ask: 'You stick your finger on a suture needle during a case. What should you do first?',
    replies: [
      'Finish the case, then mention it to someone',
      'Say so, step back, wash the wound with soap and water, and report right away',
      'Hide it so the case is not delayed',
      'Squeeze the wound hard and keep working',
    ],
    right: 1,
    why: 'Treatment works best when started within hours, so you act at once. The team can cover your place, and the report gets you checked.',
  },
  {
    ask: 'You finished your handbook, and a friend read it. Which résumé line is truthful?',
    replies: [
      'Wrote a handbook approved by surgeons and hospital leaders',
      'Certified surgical technologist with a published guide',
      'Wrote a six-page operating room team handbook and tested it by teach-back with a reader outside the field',
      'Created hospital policy for emergencies',
    ],
    right: 2,
    why: 'It says only what really happened. The others claim an approval, a credential or an authority that do not exist, and false claims can end an offer.',
  },
  {
    ask: 'Before you share your handbook with a manager, which check matters most?',
    replies: [
      'Read every page for patient details, hospital names, photos and claims you cannot back up',
      'Make the cover as colorful as possible',
      'Add more pages so it looks thorough',
      'Remove the sources so it looks cleaner',
    ],
    right: 0,
    why: 'Privacy and honesty come first. Even small details can identify a real patient, and sources are part of what makes the work trustworthy.',
  },
];
