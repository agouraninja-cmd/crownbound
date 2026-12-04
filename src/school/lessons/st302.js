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
];
