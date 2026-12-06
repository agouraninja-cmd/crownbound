// DH 302 — Clinical Dental Hygiene. Professor Hiroko Nakagawa, the Dental Clinic
// (the Teaching Infirmary, Heartsease). The last class of the hygiene series: the
// instruments and how to sit and hold them; scaling and polishing; the medical
// history, vital signs and emergencies; and the boards, the license and a first
// practice, ending in a whole visit. Its stations: 0 the demonstration table (the
// typodont), 1 the dental chair (Marcus, the patient actor), 2 the instrument tray
// (Linh). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'dh302-1',
    title: 'Instruments and ergonomic technique',
    minutes: 13,
    goals: [
      'Name the parts and types of hand instruments and match a Gracey curette to a surface',
      'Sit, position the patient and hold an instrument in a neutral, protected way',
      'Set up a tray and check that an instrument is sharp',
    ],
    steps: [
      {
        say: "Welcome to the last class of the series. Everything you have learned comes together on a real patient. We begin with your hands and your back.",
        board: {
          title: 'DH 302 · Lesson 1: Instruments and ergonomics',
          lines: [
            'Parts and kinds of instruments',
            'Gracey curettes and their numbers',
            'Sitting, clock positions, the fulcrum',
            'Keeping your body working for decades',
          ],
        },
      },
      { say: 'My hands stayed healthy for twenty years: I learned posture in year one. Many hygienists get neck, shoulder or wrist pain. Technique prevents that.' },
      {
        say: 'Every hand instrument has the same three parts. The handle you hold, the shank that carries the angle, and the working end that does the job.',
        board: {
          title: 'Parts of an instrument',
          lines: [
            'Handle: what you hold; light and easy to grip',
            'Shank: connects handle to working end and sets the reach',
            'Lower (terminal) shank: the part closest to the blade',
            'Working end: the blade or tip that touches the tooth',
          ],
        },
      },
      {
        say: 'Five kinds do most of the work. Each one has its own job, and using the wrong one wastes time and hurts the patient.',
        board: {
          title: 'Hand instruments',
          lines: [
            'Probe: measures pockets (UNC-15 is marked every millimeter)',
            'Explorer: fine hooked tip that feels calculus and rough spots',
            'Sickle scaler: pointed tip, for calculus above the gum',
            'Universal curette: two cutting edges, works in any area',
            'Gracey curette: one cutting edge, made for one area',
          ],
        },
      },
      { say: 'A universal curette has its face square to the shank, so one tool reaches most places. A Gracey tilts about 60 degrees and cuts with one edge.' },
      {
        say: 'Graceys come in numbered pairs, each pair for certain teeth and surfaces. Learn the pairs, and picking one gets quick.',
        board: {
          title: 'Gracey curettes',
          lines: [
            '1/2 and 3/4: front teeth',
            '5/6: front teeth and premolars',
            '7/8 and 9/10: back teeth, cheek and tongue sides',
            '11/12: back teeth, mesial (toward the front)',
            '13/14: back teeth, distal (toward the back)',
          ],
        },
      },
      { say: 'The rule for any Gracey: keep the lower shank parallel to the surface you are cleaning. If it leans away, you have the wrong edge or the wrong tool.' },
      {
        check: {
          ask: 'You need to clean the distal surface of a lower molar. Which instrument fits best?',
          replies: ['Gracey 13/14', 'Gracey 11/12', 'Gracey 1/2', 'A sickle scaler'],
          right: 0,
          why: 'The 13/14 is built for the distal surfaces of back teeth. The 11/12 is its mirror, for mesial surfaces. The 1/2 is for front teeth, and a sickle works above the gum.',
        },
      },
      {
        say: 'Now your body. In a neutral position you sit tall, feet flat, thighs about level, back straight. Your head tips only a little forward.',
        board: {
          title: 'Neutral position',
          lines: [
            'Feet flat on the floor, thighs about level',
            'Back straight, head tipped slightly forward',
            'Shoulders relaxed, elbows near your sides',
            'The patient\'s mouth at about your elbow height',
            'Move the patient, light and stool. Do not stretch',
          ],
        },
      },
      { say: 'Picture a clock with the patient\'s head at 12. A right-handed hygienist works from about 8 o\'clock to 1. A left-handed one mirrors it.' },
      {
        say: 'Hold the instrument in a modified pen grasp, and rest on a fulcrum. The fulcrum is your ring finger on a stable tooth near the work.',
        board: {
          title: 'Grasp and fulcrum',
          lines: [
            'Pads of thumb and index finger hold the handle',
            'Middle finger rests on the shank',
            'Ring finger is the fulcrum, on a tooth near the work',
            'Keep the grasp light; your knuckles should not turn white',
            'Power comes from the wrist and forearm, not the fingers',
          ],
        },
      },
      {
        check: {
          ask: 'At the end of the day a hygienist\'s hand aches from a tight pinch grip. What is the best change?',
          replies: [
            'Grip tighter for control',
            'Hold lighter, keep instruments sharp, and use wrist-forearm motion with a fulcrum',
            'Raise the elbows to get a better angle',
            'Skip the fulcrum so the hand moves freely',
          ],
          right: 1,
          why: 'A tight grip and a dull blade both make you press harder. A light grasp, a sharp edge and strokes powered by the wrist and forearm spare the fingers. The fulcrum steadies the hand.',
        },
      },
      { say: 'Sharpness is safety. A dull blade needs more pressure, slips, and burnishes calculus instead of removing it. Check the edge often.' },
      { say: 'Position the patient so you can see. Upper teeth: chair back low, chin up. Lower teeth: back raised a little, chin down. Use mirror and light.' },
      {
        lab: {
          title: 'Setting up the instrument tray',
          at: 2,
          intro: 'Come to the instrument tray. Linh has a sealed pouch ready, and the same order every time is what keeps a hygienist safe and fast.',
          steps: [
            {
              do: 'Open the pouch at the chair',
              see: 'Linh points out the small indicator strip on the pouch. It has changed color, which shows the set went through the steam sterilizer. You open it only where you will use it.',
            },
            {
              do: 'Pick the instrument for pocket depth',
              ask: 'You need to measure pockets first. Which instrument?',
              replies: ['Sickle scaler', 'Explorer', 'Periodontal probe', 'Gracey 7/8'],
              right: 2,
              why: 'The probe is marked in millimeters and slides gently into the pocket. The explorer feels for calculus, and the scalers and curettes remove it.',
            },
            {
              do: 'Choose one for a mesial surface',
              ask: 'The patient has calculus on the mesial of an upper molar. Which curette?',
              replies: ['Gracey 13/14', 'Gracey 11/12', 'Gracey 1/2'],
              right: 1,
              why: 'The 11/12 pair is for the mesial surfaces of back teeth. The 13/14 would be for the distal.',
            },
            {
              do: 'Test the sharpness',
              see: 'You draw the blade lightly over a plastic test stick. The new one catches and bites a tiny curl. The old one glides over it, so it goes back for sharpening.',
            },
          ],
          record: 'In your own words: what are the three parts of an instrument and which kind would you pick for pockets, calculus and a distal surface?',
          after: 'That tray is your toolbox for the whole career. Keep it sterile, in order and sharp.',
        },
      },
      {
        lab: {
          title: 'Seating yourself and Marcus',
          at: 1,
          intro: 'Come to the dental chair. Marcus is ready for a cleaning. Set him up and set yourself up before you pick up anything.',
          steps: [
            {
              do: 'Choose your seat',
              ask: 'You are right-handed. Where do you sit around the patient\'s head?',
              replies: [
                'At 3 o\'clock, straight across',
                'Anywhere from about 8 to 1 o\'clock, beside and behind his head',
                'At his feet',
              ],
              right: 1,
              why: 'Working from behind and beside the head gives a direct view of the teeth and keeps your wrists straight. Left-handed hygienists use the mirror image of that zone.',
            },
            {
              do: 'Tip the chair for the upper teeth',
              see: 'You lower the back and ask Marcus to tip his chin up. The upper back teeth now face your light, and you can see them with the mirror without leaning.',
            },
            {
              do: 'Set your fulcrum',
              see: 'You rest your ring finger on an upper premolar near the work. Your hand feels steady, and your pressure is light. A slip would land on your own finger, not his gum.',
            },
            {
              do: 'Check your posture',
              ask: 'You notice your shoulders creeping up and your back rounding. What is the fix?',
              replies: [
                'Lean in closer and keep going',
                'Move the stool, the patient and the light so the work is at elbow height',
                'Bend your wrist more',
              ],
              right: 1,
              why: 'The cure is to move your set-up, not your body. Strain that builds in one visit becomes injury over years.',
            },
          ],
          after: 'You will adjust a dozen times a day. Good hygienists do it without thinking.',
        },
      },
      {
        note: {
          prompt: 'Write your own posture checklist for the start of every patient: feet, back, chair, light, fulcrum.',
          example: 'Feet flat. Back straight. ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Every instrument has a handle, a shank and a working end. Probes measure, explorers feel, sickles and curettes remove calculus.',
      'A universal curette has two edges for any area; a Gracey has one edge, offset about 60°, for one area: 11/12 mesial, 13/14 distal, back teeth.',
      'Sit in a neutral position, work from about 8 to 1 o\'clock if right-handed, and rest your ring finger on a fulcrum.',
      'A light grasp and a sharp blade protect your hands. Move the patient and light to you, not your body to the work.',
    ],
    words: [
      { term: 'shank', means: 'the part of an instrument between the handle and the working end' },
      { term: 'explorer', means: 'a fine, hooked instrument that feels calculus and rough spots' },
      { term: 'Gracey curette', means: 'an area-specific curette with one cutting edge, offset about 60 degrees' },
      { term: 'universal curette', means: 'a curette with two cutting edges that can work in any area' },
      { term: 'fulcrum', means: 'the finger rest on a stable tooth that steadies your hand' },
      { term: 'modified pen grasp', means: 'the way to hold an instrument, with the middle finger on the shank' },
      { term: 'neutral position', means: 'a seated posture with a straight back and relaxed shoulders' },
    ],
    homework: {
      deed: 'Check your own posture for 15 minutes of everyday work',
      how: 'Sit at a desk or table for a task like writing for 15 minutes. Take a photo from the side, or ask someone to. Check your feet, back, head tilt, shoulders and wrists against today\'s neutral position, and adjust one thing. Then write down what you changed and how it felt.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'dh302-2',
    title: 'Scaling and polishing',
    minutes: 14,
    goals: [
      'Tell a prophylaxis from scaling and root planing',
      'Use a curette stroke and an ultrasonic scaler with correct technique and cautions',
      'Polish selectively and choose the right paste around restorations',
    ],
    steps: [
      {
        say: "Welcome back. Plaque you can brush away. Calculus you cannot. Only you and your instruments can remove it, and today you learn how.",
        board: {
          title: 'DH 302 · Lesson 2: Scaling and polishing',
          lines: [
            'Prophylaxis versus root planing',
            'The hand stroke',
            'The ultrasonic scaler',
            'Selective polishing',
          ],
        },
      },
      {
        say: 'There are two basic jobs. Which one the patient needs depends on what the gum chart shows.',
        board: {
          title: 'Two jobs',
          lines: [
            'Prophylaxis: healthy gums or gingivitis, no bone loss',
            'Removes plaque, calculus and stain, crown and just under the gum',
            'Scaling and root planing: gum disease with deeper pockets',
            'Cleans the root surfaces, often one or two quadrants a visit',
            'Often numbed; many states let hygienists give the anesthetic',
          ],
        },
      },
      { say: 'A quadrant is a quarter of the mouth. Root planing smooths the root so that bacteria have less to hold on to and the gum can heal tight against it.' },
      {
        say: 'Here is the hand stroke. A curette goes in closed, with its face flat on the tooth. Then you adapt it, open it to a working angle, and pull.',
        board: {
          title: 'A scaling stroke',
          lines: [
            'Insert with the blade face flat against the tooth (0°)',
            'Adapt the last few millimeters of the blade to the root',
            'Open to a working angle of 45° to 90°',
            'Press lightly against the tooth with your fulcrum set',
            'Short, overlapping pull strokes from the wrist and forearm',
          ],
        },
      },
      { say: 'After each pass, feel with the explorer. A smooth root feels like glass. Rough means calculus is left. Do not scrub: short, controlled strokes only.' },
      {
        check: {
          ask: 'You are putting a curette under the gum to start a stroke. How should the blade face sit?',
          replies: [
            'At 90 degrees to the tooth',
            'Flat against the tooth, close to 0 degrees',
            'Pointing at the bone',
            'Tip first, like a needle',
          ],
          right: 1,
          why: 'You insert closed, with the face against the root, so that you do not poke the soft tissue. Only after the blade is in place do you open to the working angle.',
        },
      },
      {
        say: 'Next, the ultrasonic scaler. Its tip vibrates tens of thousands of times a second under a flow of water, shaking calculus loose and flushing debris.',
        board: {
          title: 'Ultrasonic scaler',
          lines: [
            'Tip vibrates tens of thousands of times a second',
            'Water cools the tip and flushes debris. Never run it dry',
            'Tips move in an oval or back and forth, by type',
            'Use the side of the tip, with a light touch',
            'Keep the tip moving; do not park it on one spot',
          ],
        },
      },
      { say: 'Do not press hard and do not use the point against the tooth. Let the vibration do the work. Pressure only slows it and can groove the root.' },
      {
        say: 'Be careful. An ultrasonic is wonderful but not for everyone, and it makes a fine mist of water and bacteria in the air.',
        board: {
          title: 'Take care with ultrasonics',
          lines: [
            'Pacemaker or defibrillator: check with the doctor first',
            'Trouble breathing or swallowing: use hand instruments',
            'Implants: plastic or implant-safe tips only',
            'Worn or tender roots: light touch or hand scaling',
            'Mask, face shield, gown and strong suction every time',
          ],
        },
      },
      {
        check: {
          ask: 'A patient has a dental implant. Which ultrasonic tip is the safe choice?',
          replies: [
            'The standard metal tip, to remove everything',
            'A plastic or implant-safe tip',
            'No water, to see better',
            'A tip with a sharp point',
          ],
          right: 1,
          why: 'A metal tip scratches the titanium surface of an implant and makes it easier for plaque to stick. Plastic or implant-safe tips clean without scratching.',
        },
      },
      { say: 'Keep the patient in charge. Agree on a signal, like a raised hand, and stop at once when he gives it. Say what you are doing before you do it.' },
      {
        say: 'Now polishing. It is not what most people think. It removes stain, which is cosmetic. It does not treat gum disease or suit every tooth.',
        board: {
          title: 'Polishing',
          lines: [
            'Purpose: remove stain; it is not needed for plaque',
            'Polish selectively, only where there is stain',
            'Rubber cup, slow speed, light pressure, keep it moving',
            'Use a fine paste on composite, porcelain and implants',
            'Skip or go gently on exposed roots and new fillings',
          ],
        },
      },
      { say: 'Finish with floss to clear paste from between the teeth, a look with the mirror, and fluoride if the plan has it. Then rinse and recheck.' },
      {
        check: {
          ask: 'A patient has exposed root surfaces and fresh composite fillings. What is the best polishing choice?',
          replies: [
            'Coarse paste at high speed, for a bright finish',
            'Skip polishing on everyone',
            'Fine paste, light pressure and short passes, or skipping those surfaces',
            'Polish only the fillings, with pumice',
          ],
          right: 2,
          why: 'Coarse paste wears root surfaces and scratches composite, and heat makes sensitivity worse. A fine paste with a light touch, or none on those spots, protects them.',
        },
      },
      {
        lab: {
          title: 'Hand scaling on the typodont',
          at: 0,
          intro: 'Come to the demonstration table. The typodont has mock calculus on its roots. You will find it and take it off, the way you will on a patient.',
          steps: [
            {
              do: 'Find the calculus with the explorer',
              see: 'The explorer tip glides along the root, then catches on hard bumps on the lower molars. The surface under it feels rough, like fine sandpaper.',
            },
            {
              do: 'Insert the curette',
              ask: 'How do you insert it at the start of the stroke?',
              replies: [
                'Blade face flat against the tooth, close to 0 degrees',
                'Open to 90 degrees, then push in',
                'Tip pointing at the root',
              ],
              right: 0,
              why: 'Closed against the root, it slides in without catching the gum. You open to the working angle only once it is below the calculus.',
            },
            {
              do: 'Work a short stroke',
              see: 'You open the blade to about 70 degrees, press lightly against the root, and pull a short stroke with your wrist and forearm. A sliver of calculus lifts away.',
            },
            {
              do: 'Check the root again',
              ask: 'The explorer still catches on one spot. What do you do?',
              replies: [
                'Stop. The root is fine',
                'Scrape harder in one long pass',
                'Work a few more short overlapping strokes, then check again',
              ],
              right: 2,
              why: 'A catch means calculus remains. Short, overlapping strokes with light pressure are more effective and gentler than one hard scrape. Check each time.',
            },
          ],
          record: 'In your own words: how does the root feel when it is clean, and how do you know when to stop?',
          after: 'Feel, stroke, feel again. That loop is most of scaling.',
        },
      },
      {
        lab: {
          title: 'Ultrasonic scaling and polish on Marcus',
          at: 1,
          intro: 'Come to the dental chair. Marcus is ready. Mask and shield on, suction ready, and tell him what is coming first.',
          steps: [
            {
              do: 'Tell him the signal',
              see: 'Marcus nods. "Okay. If I raise my left hand, you stop." You repeat it back, and you agree to describe each step before you start it.',
            },
            {
              do: 'Start the scaler',
              ask: 'The scaler hums but no water is coming out. What do you do?',
              replies: [
                'Keep going; it cleans anyway',
                'Stop at once: the water cools the tip and flushes debris',
                'Turn the power up',
              ],
              right: 1,
              why: 'Without water the tip overheats and can burn the tooth and the gum. Stop, fix the water flow, and begin again.',
            },
            {
              do: 'Work the tip over the teeth',
              see: 'You use the side of the tip in light, sweeping strokes, always moving. The hum stays steady. When you press harder the pitch drops and Marcus winces, so you ease off.',
            },
            {
              do: 'Polish a stained tooth',
              ask: 'Marcus has a tooth-colored filling on a front tooth and coffee stain on others. How do you polish?',
              replies: [
                'Coarse paste everywhere',
                'Fine paste, only where there is stain, light on the filling',
                'No polish and no fluoride',
              ],
              right: 1,
              why: 'Polish where there is stain and keep a fine paste and a light touch on composite. Coarse paste would scratch the filling.',
            },
          ],
          after: 'He is relaxed because he always knew what was coming. That is half the skill.',
        },
      },
      { say: 'Now a planning skill. A 60-minute visit has 5 + 10 + 15 = 30 minutes of other work. That leaves 30 for two quadrants: 15 minutes each.' },
      {
        solve: {
          title: 'Time for each quadrant',
          prompt: 'A 75-minute visit: history and vitals 5, exam, probing and charting 10, polish, floss and fluoride 10, teaching and scheduling 10. The rest goes to scaling four quadrants equally. Minutes per quadrant?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Add up the minutes that are not scaling: 5 + 10 + 10 + 10.',
            'That is 35 minutes. What is left of the 75?',
            '75 − 35 = 40 minutes. Share it among 4 quadrants.',
          ],
          solution: 'Not scaling: 5 + 10 + 10 + 10 = 35 min. Left: 75 − 35 = 40 min. Four equal quadrants: 40 ÷ 4 = 10 minutes each.',
          after: 'Run late in one step and you steal from the next. Budgeting protects the patient.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the difference between a prophylaxis and scaling and root planing, and why polishing is done selectively.',
          look: ['gum', 'pocket', 'root', 'stain', 'selective'],
          model: 'A prophylaxis cleans plaque and calculus above and just under the gum in healthy gums. Scaling and root planing cleans deeper, root surfaces in gum disease. Polishing removes stain only, so it is done where needed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Prophylaxis cleans healthy or inflamed gums; scaling and root planing cleans the root surfaces in gum disease, often a quadrant or two at a time.',
      'Insert a curette closed (0°), adapt it, open to 45° to 90°, and pull short, overlapping strokes; check each time with the explorer.',
      'Ultrasonics need water, a light touch and the side of the tip. Take care with pacemakers, implants and tender roots, and wear full protection.',
      'Polish only where there is stain, with a fine paste and a light touch, and take extra care around composite, porcelain and exposed roots.',
    ],
    words: [
      { term: 'prophylaxis', means: 'a routine cleaning of plaque, calculus and stain in healthy gums' },
      { term: 'scaling and root planing', means: 'a deeper cleaning that smooths the root surfaces in gum disease' },
      { term: 'quadrant', means: 'one quarter of the mouth' },
      { term: 'ultrasonic scaler', means: 'a vibrating, water-cooled tip that shakes calculus loose' },
      { term: 'aerosol', means: 'a fine mist of water and bacteria in the air' },
      { term: 'selective polishing', means: 'polishing only the teeth that have stain' },
      { term: 'prophy paste', means: 'the gritty paste used with the rubber cup' },
    ],
    homework: {
      deed: 'Write a one-page patient guide to what happens in a cleaning',
      how: 'In plain words, describe to a nervous first-time patient what happens in a cleaning, in order, from the history to the polish. Say what each step is for and what they may feel. Then read it to a friend and fix any word they do not understand.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'dh302-3',
    title: 'Medical history and emergencies',
    minutes: 14,
    goals: [
      'Review a medical history and vital signs and say when to stop and tell the dentist',
      'Recognize and give the first response to the common emergencies in a dental office',
      'Take a pulse and work out the beats per minute',
    ],
    steps: [
      {
        say: "Welcome back. Every patient brings a whole body to your chair. Today is about what to ask first and what to do when something goes wrong.",
        board: {
          title: 'DH 302 · Lesson 3: History and emergencies',
          lines: [
            'The medical history, every visit',
            'Vital signs',
            'When to treat, wait or refer',
            'The first move in each emergency',
          ],
        },
      },
      { say: 'Most emergencies in a dental office are no surprise. The history usually shows who is at risk, and a few minutes of questions can prevent a bad day.' },
      {
        say: 'Review the history at every visit. Never assume it is unchanged. Ask what is new, then ask about the medicines, because medicines change how you work.',
        board: {
          title: 'Review at every visit',
          lines: [
            'Conditions: heart, lungs, diabetes, blood pressure, seizures',
            'Medicines: blood thinners, steroids, bisphosphonates',
            'Allergies: latex, penicillin, local anesthetic',
            'Pregnancy, smoking, last visit, any new symptom',
            'Update it and sign and date the change',
          ],
        },
      },
      { say: 'A blood thinner means more bleeding when you probe and scale. An asthma patient keeps the inhaler at the chair. A latex allergy means no latex gloves.' },
      {
        say: 'The ASA scale puts it in a number. It sorts patients by how healthy they are, and it helps you decide how much care the visit needs.',
        board: {
          title: 'ASA physical status',
          lines: [
            'I: healthy',
            'II: mild disease, well controlled (blood pressure, diabetes)',
            'III: severe disease that limits activity, or poorly controlled',
            'IV: severe disease that is a constant threat to life',
            'The dentist decides; you help gather the facts',
          ],
        },
      },
      {
        check: {
          ask: 'A patient has high blood pressure and diabetes, both well controlled on medicine, with no symptoms. Which is the best fit?',
          replies: ['ASA I', 'ASA II', 'ASA IV', 'Too sick to treat'],
          right: 1,
          why: 'Conditions that are well controlled and cause no limits fit ASA II. ASA III would mean poorly controlled or limiting disease, and ASA I means a healthy patient.',
        },
      },
      {
        say: 'Take vital signs before you start. They are quick and they are the best early warning you have.',
        board: {
          title: 'Adult vital signs',
          lines: [
            'Blood pressure: normal is under 120/80',
            '130/80 or higher is high blood pressure',
            'Pulse: 60 to 100 beats a minute at rest',
            'Breathing: 12 to 20 breaths a minute',
            'Many offices stop elective care at 180/110 or more',
          ],
        },
      },
      { say: 'If the reading is very high, let the patient rest and take it again. If it stays high, stop elective work, tell the dentist and follow protocol.' },
      {
        check: {
          ask: 'Before an elective cleaning a patient\'s pressure reads 186/114. After resting five minutes it is the same. What do you do?',
          replies: [
            'Go ahead, but work quickly',
            'Give him aspirin',
            'Send him home without telling anyone',
            'Hold elective treatment, tell the dentist, and send him for medical follow-up',
          ],
          right: 3,
          why: 'A reading that high and unchanged is a risk for a stroke or a heart attack. Many offices defer elective care at 180/110 or above. You tell the dentist and he gets medical help.',
        },
      },
      {
        say: 'To take a pulse, use two or three fingertips on the wrist, not your thumb. Count for 30 seconds and double it. Here are two worked cases.',
        board: {
          title: 'Counting a pulse',
          lines: [
            'Use fingertips on the radial artery, not your thumb',
            'Count 30 seconds, then multiply by 2',
            'Example: 28 beats × 2 = 56 beats a minute (slow)',
            'Example: 41 beats × 2 = 82 beats a minute (normal)',
            'If it is irregular, count the full 60 seconds',
          ],
        },
      },
      {
        solve: {
          title: 'A pulse',
          prompt: 'You count 36 beats in 30 seconds on the patient\'s wrist. What is the pulse, in beats per minute?',
          answer: 72,
          unit: 'beats a minute',
          hints: [
            'You counted for half a minute. How many half minutes make a minute?',
            'Two, so double the count.',
            '36 × 2 = ?',
          ],
          solution: '30 seconds is half a minute, so 36 × 2 = 72 beats per minute. That is in the normal range of 60 to 100.',
          after: 'Seventy-two. Steady and normal. Chart it with the blood pressure.',
        },
      },
      { say: 'A few patients need antibiotics before a visit, such as those with a prosthetic heart valve. Most do not. Never decide it yourself: ask the dentist.' },
      { say: 'Now emergencies. Everyone in the office holds CPR certification and knows the kit: oxygen, epinephrine, albuterol, nitroglycerin, glucose, an AED.' },
      {
        say: 'The first move for each is simple. Learn it so well that you do it before you think.',
        board: {
          title: 'The first move',
          lines: [
            'Faint: lay him flat, legs raised, airway open',
            'Low blood sugar, awake: 15 g of sugar by mouth',
            'Asthma: stop, sit up, his own inhaler, 911 if it does not ease',
            'Chest pain: stop, rest, his own nitroglycerin, call 911',
            'Severe allergy: call 911, epinephrine in the thigh, oxygen',
          ],
        },
      },
      { say: 'If someone is unresponsive and not breathing normally, call for help and start CPR. Push hard and fast mid-chest: 100 to 120 a minute, 2 inches deep.' },
      { say: 'In late pregnancy, lying flat can press on a big vein and cause a faint. Tilt her to her left side with a pillow. Unconscious means 911, not juice.' },
      {
        check: {
          ask: 'A diabetic patient in the chair turns shaky, sweaty and confused, but he can still swallow. What do you do?',
          replies: [
            'Give about 15 g of sugar by mouth, like juice, then recheck in 15 minutes',
            'Give insulin from his bag',
            'Lay him back and wait',
            'Tell him it is just nerves',
          ],
          right: 0,
          why: 'Shaky, sweaty and confused fits low blood sugar. Fast sugar by mouth works if he is awake and can swallow. Insulin would drop it further. If he becomes unresponsive, call 911.',
        },
      },
      {
        lab: {
          title: 'The history and vitals for Marcus',
          at: 1,
          intro: 'Come to the dental chair. Marcus is here for a cleaning. Before you touch a single instrument, you go through his history and his vital signs.',
          steps: [
            {
              do: 'Read his updated history form',
              ask: 'Marcus lists a blood thinner. What do you expect, and what do you do?',
              replies: [
                'More bleeding with probing and scaling; tell the dentist',
                'Nothing changes',
                'His gums will be healthier',
              ],
              right: 0,
              why: 'A blood thinner slows clotting, so the gums bleed more and longer. Tell the dentist and have pressure and gauze ready.',
            },
            {
              do: 'Take his blood pressure',
              ask: 'You take it after he sits quietly with his arm at heart level. It reads 138/86. What now?',
              replies: [
                'Treat it as an emergency',
                'Record it, go ahead as planned, and mention it to the dentist',
                'Cancel the visit',
              ],
              right: 1,
              why: 'That is in the stage 1 high blood pressure range, but far from the stop line. Treatment goes ahead. You chart the number and let the dentist know.',
            },
            {
              do: 'Count his pulse',
              see: 'You use your fingertips on his wrist and count 34 beats in 30 seconds. Doubled, that is 68 a minute, steady and regular. You chart it.',
            },
          ],
          after: 'Three minutes, and now you know the person in front of you.',
        },
      },
      {
        lab: {
          title: 'Emergency drill: a faint',
          at: 0,
          intro: 'Come to the demonstration table. We practice the first minute of an emergency with Marcus as the patient. Say each step out loud.',
          steps: [
            {
              do: 'Notice the signs',
              see: 'Marcus goes pale and sweaty. He says, "I feel strange," and slumps in the chair. His eyes are open, but he looks dazed.',
            },
            {
              do: 'Make your first move',
              ask: 'What is your first move?',
              replies: [
                'Sit him up straight',
                'Lay him flat with his legs raised',
                'Walk him to the waiting room',
                'Give him water',
              ],
              right: 1,
              why: 'A faint is a short drop in blood flow to the brain. Lying flat with the legs raised sends blood back toward the head. Sitting him up can make it worse.',
            },
            {
              do: 'Check responsiveness',
              ask: 'He does not answer your voice or a tap on the shoulder. What next?',
              replies: [
                'Wait a minute and see',
                'Check his breathing, call for help and 911, and start CPR if he is not breathing normally',
                'Give him juice',
              ],
              right: 1,
              why: 'A true faint wakes up in a minute or so. If he does not respond, treat it as an emergency: call for help, call 911 and start CPR if he is not breathing normally.',
            },
            {
              do: 'Marcus comes around',
              see: 'After about a minute Marcus opens his eyes and says, "What happened?" You keep him lying down a while, give him a cool cloth and chart what you saw and when.',
            },
          ],
          after: 'You do not need to be a hero. You need to be calm, quick and sure of the first move.',
        },
      },
      {
        note: {
          prompt: 'From memory, write the first move for a faint, low blood sugar, an asthma attack and chest pain.',
          example: 'Faint: lay him flat ... Low sugar: ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Review the history, medicines and allergies every visit, and take vital signs: blood pressure under 120/80 is normal, a resting pulse 60 to 100.',
      'The ASA scale: I healthy, II mild and controlled, III severe, IV a constant threat to life. Many offices stop elective care at 180/110.',
      'First moves: faint, flat, legs up; low sugar, 15 g of sugar; asthma, his inhaler; chest pain, rest and 911; severe allergy, 911 and epinephrine.',
      'If a patient is unresponsive and not breathing normally, call for help and start CPR: 100 to 120 compressions a minute, at least 2 inches deep.',
    ],
    words: [
      { term: 'medical history', means: 'a patient\'s health conditions, medicines and allergies, updated each visit' },
      { term: 'vital signs', means: 'blood pressure, pulse, breathing and temperature' },
      { term: 'ASA physical status', means: 'a one-to-six scale of how healthy a patient is' },
      { term: 'syncope', means: 'fainting: a short loss of consciousness from low blood flow to the brain' },
      { term: 'hypoglycemia', means: 'low blood sugar, which can cause shaking, sweating and confusion' },
      { term: 'anaphylaxis', means: 'a severe, sudden allergic reaction that is a life-threatening emergency' },
      { term: 'CPR', means: 'chest compressions and breaths to keep blood moving when the heart stops' },
    ],
    homework: {
      deed: 'Learn and practice the first moves for four emergencies',
      how: 'Write the first move for fainting, low blood sugar, an asthma attack and chest pain on an index card. Practice taking a pulse on two people, counting 30 seconds and doubling. If you can, sign up for a CPR and AED course through the American Heart Association or the Red Cross.',
      link: 'https://www.redcross.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'dh302-4',
    title: 'Boards, licensing and your first practice',
    minutes: 14,
    goals: [
      'Describe the path from school to a license and what the boards test',
      'Name the principles of professional ethics and the parts of a good chart note',
      'Put a whole hygiene visit in order and chart it',
    ],
    steps: [
      {
        say: "Welcome to our last lesson. You can do the work. Now we talk about the paper that lets you do it, and the habits that keep you out of trouble.",
        board: {
          title: 'DH 302 · Lesson 4: Boards, license, first practice',
          lines: [
            'The path to a license',
            'The national board',
            'Scope, ethics and charting',
            'A whole visit, in order',
          ],
        },
      },
      { say: 'I was terrified of my boards. I passed, because I studied a little every day instead of a lot at the end. I will give you the plan I wish I had.' },
      {
        say: 'In the United States, the path is the same in outline everywhere. The details are set by each state.',
        board: {
          title: 'The path to a license (U.S.)',
          lines: [
            'A hygiene program accredited by CODA, often two to three years',
            'Pass the national board exam',
            'Pass a clinical exam; check your state\'s rules',
            'Often a state law exam too',
            'License from the state; renew with continuing education',
          ],
        },
      },
      { say: 'The national board is the NBDHE, written by the Joint Commission on National Dental Examinations. Read its current candidate guide: details change.' },
      { say: 'It is about 350 multiple-choice questions on a computer. Some stand alone. Others are built on patient cases, with histories, charts and radiographs.' },
      { say: 'To study: start months ahead, a little each day. Use the official guide and its sample questions, mix your subjects, and practice the patient cases.' },
      {
        check: {
          ask: 'Which statement about licensing in the U.S. is correct?',
          replies: [
            'Passing the national board licenses you in all 50 states',
            'The state board issues the license, and what a hygienist may do varies by state',
            'A license lasts for life with no renewal',
            'Your employer issues the license',
          ],
          right: 1,
          why: 'The national board is one requirement. Each state board issues its own license, sets its own scope of practice, and requires renewal, usually with continuing education.',
        },
      },
      {
        say: 'Scope of practice is what the law lets you do. It differs by state, so always check your own state board before you start work.',
        board: {
          title: 'Scope of practice varies',
          lines: [
            'Cleaning, X-rays, sealants, fluoride: widely allowed',
            'Local anesthesia and nitrous oxide: some states, with training',
            'Supervision rules vary; some states allow direct access',
            'Diagnosing, prescribing and drilling teeth: the dentist only',
            'Your license, your responsibility',
          ],
        },
      },
      { say: 'Suppose an employer asks for something outside your license. Say no politely and say why. The license is your livelihood, and the patient is at risk.' },
      {
        say: 'Ethics gives you a compass. Hygiene codes of ethics rest on a few plain principles, and you will use them every day.',
        board: {
          title: 'Principles of ethics',
          lines: [
            'Autonomy: the patient decides; you inform and ask consent',
            'Do no harm',
            'Do good: act for the patient\'s health',
            'Fairness: treat every patient with equal care',
            'Honesty and confidentiality: tell the truth, protect privacy',
          ],
        },
      },
      {
        say: 'Last, the chart. If it is not written down, it was not done. A good note is short, factual and written the same day.',
        board: {
          title: 'A good chart note',
          lines: [
            'Updates to the history, and the vital signs',
            'What you found: probing, bleeding, calculus, images',
            'What you did: scaling, polish, fluoride, teaching',
            'How the patient responded, and the home care advice',
            'Next: the recall interval and what the dentist should see',
          ],
        },
      },
      { say: 'Never erase or change a record. If you made a mistake, add a dated correction. After root planing, many patients return every three months, not six.' },
      {
        say: 'Now put it all together. Here is a whole hygiene visit in order. Everything you learned in this series has a place in it.',
        board: {
          title: 'A whole visit',
          lines: [
            '1 Greet, review the history, take vital signs',
            '2 Examine the head, neck and mouth; images if due',
            '3 Probe, chart, and find the calculus',
            '4 Scale, polish, floss, fluoride',
            '5 Teach home care, chart it, set the recall',
          ],
        },
      },
      {
        check: {
          ask: 'The patient is seated and chatting. What do you do first?',
          replies: ['Start scaling', 'Polish the front teeth', 'Apply fluoride varnish', 'Review the history and take vital signs'],
          right: 3,
          why: 'The history and vital signs decide how you work today, and whether you work at all. Everything else follows.',
        },
      },
      {
        lab: {
          title: 'A whole visit with Marcus',
          at: 1,
          intro: 'Come to the dental chair for our last lab. Marcus has agreed to be your patient for a whole visit. Talk through each step as you do it.',
          steps: [
            {
              do: 'Start the visit',
              ask: 'Marcus sits down. What is the first thing you do?',
              replies: [
                'Review his history and take his vital signs',
                'Begin probing',
                'Polish',
              ],
              right: 0,
              why: 'History and vital signs first, so you know any risks before an instrument touches him.',
            },
            {
              do: 'Check the head, neck and mouth',
              see: 'You feel along his jaw and neck, look at his lips, tongue and cheeks, and note nothing unusual. You tell him each step before you start it.',
            },
            {
              do: 'Probe and chart',
              see: 'You probe each tooth at six sites and call the numbers to Linh, who records them. The back teeth have 4 mm pockets that bleed. The front teeth are healthy.',
            },
            {
              do: 'Decide the work',
              ask: 'Four-millimeter pockets with bleeding on the back teeth, with no bone loss on the images. The best plan?',
              replies: [
                'Scaling, polish and teaching, with a shorter recall',
                'Do nothing',
                'Refer him for surgery',
              ],
              right: 0,
              why: 'Bleeding and 4 mm pockets without bone loss fit gingivitis or early disease. Careful cleaning, better home care and a closer recall is the usual plan. The dentist confirms.',
            },
            {
              do: 'Finish and chart',
              see: 'You scale, polish where there is stain, floss and apply fluoride varnish. Then you teach him to use an interdental brush, write the note and set a three-month recall.',
            },
          ],
          record: 'In your own words: put the steps of a visit in order from memory, then compare with the board.',
          after: 'That is a hygiene visit, start to finish, and you did every part of it.',
        },
      },
      {
        code: {
          title: 'Write the chart note',
          kind: 'write',
          prompt: 'Write the progress note for the visit, in plain sentences. Facts: the history was updated, blood pressure 122/78, bleeding on probing on the lower back teeth with 4 mm pockets and moderate calculus. You scaled, polished and applied fluoride varnish, taught an interdental brush, and advise a three-month recall.',
          starter: 'Cleaned teeth. Patient was fine. Come back later.',
          tests: [
            { name: 'About 45 to 120 words', words: [45, 120] },
            { name: 'Gives the blood pressure, 122/78', uses: '122\\s*/\\s*78' },
            { name: 'Says what you found: bleeding', uses: 'bleed', flags: 'i' },
            { name: 'Says what you did: scaled', uses: 'scal', flags: 'i' },
            { name: 'Mentions fluoride', uses: 'fluoride', flags: 'i' },
            { name: 'Mentions the home care you taught', uses: 'interdental|brush|floss', flags: 'i' },
            { name: 'Gives the recall, three months', uses: '(three|3)[ -]+month', flags: 'i' },
          ],
          hints: [
            'Cover the whole visit in order: history and vitals, what you found, what you did, what you taught.',
            'Write what you found as facts: where the bleeding was, the pocket depth, how much calculus.',
            'End with the next step: the recall interval, and anything for the dentist to look at.',
          ],
          solution: 'Medical history updated, no changes. BP 122/78. Bleeding on probing at the lower posterior teeth, with 4 mm pockets and moderate calculus. Scaled all quadrants with hand and ultrasonic instruments, polished stained areas and applied fluoride varnish. Taught the patient to use an interdental brush nightly; he showed it back correctly. Recommend a three-month recall. Dentist to review the bleeding at the lower posterior teeth.',
          review: 'A good note is short, factual and in order: vitals, findings, what was done, what was taught, and the next step. It does not judge the patient.',
          after: 'Someone else could pick up that note in a year and know exactly what happened.',
        },
      },
      {
        note: {
          prompt: 'Write your plan for your first month of work: three questions to ask your employer, and one habit you will keep.',
          example: 'I will ask about ... and I will always ...',
        },
      },
      { say: 'One last number. Planning keeps you calm. Worked case: 120 practice questions at 30 a day is 120 ÷ 30 = 4 days, plus a day to review misses.' },
      {
        solve: {
          title: 'How many days',
          prompt: 'The board has about 350 questions. You practice 25 questions a day. How many days does one pass through 350 questions take?',
          answer: 14,
          unit: 'days',
          hints: [
            'Divide the total by the questions per day.',
            '350 ÷ 25 = ?',
            '25 × 14 = 350.',
          ],
          solution: 'Days = 350 ÷ 25 = 14 days. Add a few days for reviewing misses, and you have a plan that fits in about three weeks.',
          after: 'Fourteen days, a little at a time. That is how it is done.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The U.S. path: a CODA-accredited program, the national board (NBDHE), a clinical exam and often a state law exam, then a state license that you renew.',
      'Scope of practice and supervision vary by state. Never work outside your license, even when asked.',
      'Ethics rests on autonomy, doing no harm, doing good, fairness, honesty and confidentiality. If it is not charted, it was not done.',
      'A visit in order: history and vitals, exam, probing and charting, scaling and polishing, teaching, chart and recall.',
    ],
    words: [
      { term: 'NBDHE', means: 'the National Board Dental Hygiene Examination, written by the JCNDE' },
      { term: 'CODA', means: 'the Commission on Dental Accreditation, which accredits hygiene programs' },
      { term: 'scope of practice', means: 'what the law allows a licensed hygienist to do' },
      { term: 'informed consent', means: 'a patient agreeing to care after being told what it is and why' },
      { term: 'recall interval', means: 'the time between hygiene visits, set by the patient\'s risk' },
      { term: 'continuing education', means: 'required learning hours that keep a license current' },
      { term: 'confidentiality', means: 'keeping a patient\'s information private' },
    ],
    homework: {
      deed: 'Look up your own state\'s hygiene rules and build a study plan',
      how: 'Find your state\'s dental board website and write down three things: the license requirements, what a hygienist may do there (for example local anesthesia), and how often a license is renewed. Then make a week-by-week plan to prepare for the national board.',
    },
  },
  // ═══════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'dh302-5',
    title: 'Adaptation at line angles and furcations',
    minutes: 13,
    goals: [
      'Keep the toe third of a curette on the tooth as you roll around a line angle',
      'Choose the right stroke: assessment, calculus removal or root debridement',
      'Find a furcation with the right probe and pick a tool that fits it',
    ],
    steps: [
      {
        say: "In Unit 1 you learned the instruments and a basic stroke. Today the teeth get harder: corners, roots that split, and deposits you cannot see.",
        board: {
          title: 'DH 302 · Lesson 5: Line angles and furcations',
          lines: [
            'Adaptation: the toe third stays on the tooth',
            'Three kinds of stroke and when to use each',
            'Rolling the handle around a line angle',
            'Furcations: finding them and reaching them',
          ],
        },
      },
      {
        say: "Adaptation means the cutting edge follows the curve of the tooth. Only the front third of the blade, near the toe, should touch at one time.",
        board: {
          title: 'Adaptation',
          lines: [
            'Toe third (about 1–2 mm) touches the tooth',
            'Insert closed, near 0 degrees',
            'Open to work: 45–90 degrees, about 70 is ideal',
            'Lower shank parallel to the surface',
            'If the toe lifts off, the gum gets cut',
          ],
        },
      },
      { say: "The usual slip is the toe sticking out. On a curved root, a straight blade touches at the middle only, and the toe gouges the soft tissue." },
      {
        say: "Not every stroke is the same. You change the pressure and the length for the job in front of you.",
        board: {
          title: 'Three strokes',
          lines: [
            'Assessment: light, feather touch, to feel the root',
            'Calculus removal: short, firm, controlled pulls',
            'Root debridement: lighter, longer, overlapping',
            'Directions: vertical, oblique or horizontal',
          ],
        },
      },
      { say: "Worked case. Calculus sits on the mesial of #3. You feel it with a light stroke, remove it with short firm pulls, then smooth with lighter ones." },
      {
        say: "At a line angle the surface turns a corner. Roll the handle a little between your fingers as you go, so the toe stays on the tooth.",
        board: {
          title: 'Around a line angle',
          lines: [
            'Work from the middle of the surface toward the corner',
            'Roll the handle a few degrees at a time',
            'Keep the toe third against the tooth',
            'Overlap your strokes so nothing is missed',
            'Then carry on into the next surface',
          ],
        },
      },
      { say: "Horizontal strokes help here too. A short side-to-side pull reaches a line angle or a narrow pocket that vertical strokes skip." },
      {
        check: {
          ask: "You are smoothing a root after the big calculus is gone. Which stroke fits?",
          replies: [
            'Short, firm pulls with heavy pressure',
            'Lighter, longer, overlapping strokes',
            'A single stroke and move on',
            'Pushing the blade toward the bone',
          ],
          right: 1,
          why: "Once the heavy deposit is off, you switch to lighter, longer, overlapping strokes. Heavy pressure now would remove healthy root surface for no gain.",
        },
      },
      {
        say: "A furcation is where a molar's roots split. When bone is lost there, plaque and calculus hide in a space your normal tools barely enter.",
        board: {
          title: 'Furcations',
          lines: [
            'Find them with a curved Nabers probe',
            'Lower molars: openings on the cheek and tongue sides',
            'Upper molars: cheek side, mesial (from the palate), distal',
            'Many openings are narrower than a curette blade',
            'Slim ultrasonic tips and mini curettes reach in',
          ],
        },
      },
      { say: "Furcations are graded by how far the probe goes in: a dip you can feel, partway in, all the way through. Chart what you find; the dentist grades it." },
      { say: "Upper first premolars can split into two roots as well. Remember that when a pocket feels strange between them." },
      {
        check: {
          ask: "Which tool is made to find a furcation?",
          replies: ['A straight UNC-15 probe', 'A sickle scaler', 'A curved Nabers probe', 'A Gracey 1/2'],
          right: 2,
          why: "The Nabers probe is curved so it can hook into the opening between roots. A straight probe slides past it.",
        },
      },
      { say: "Now check your own work. Explore after every area. The explorer is how you know you are done, not how long you scaled." },
      { say: "Feel for three things. Smooth means finished. A catch or bump is calculus left behind. A smooth, slightly raised ledge may be burnished calculus." },
      {
        lab: {
          title: 'Rolling around the line angles of #3',
          at: 0,
          intro: "Come to the demonstration table. The typodont has calculus painted on #3. Show me the toe staying on the tooth.",
          steps: [
            { do: 'Insert the Gracey 11/12 on the mesial', see: "You slide the blade in closed, then open it to about 70 degrees. The lower shank lines up with the mesial surface." },
            {
              do: 'Work toward the mesial-facial line angle',
              ask: "The toe starts to lift off the tooth as you reach the corner. What do you do?",
              replies: ['Press harder', 'Roll the handle a little and keep the toe on', 'Switch to the 13/14'],
              right: 1,
              why: "A small roll of the handle keeps the toe third adapted as the surface turns. The 13/14 is for distal surfaces.",
            },
            { do: 'Add short horizontal strokes at the corner', see: "The painted calculus at the line angle comes away, which the vertical strokes had stepped over." },
            { do: 'Explore the whole surface', see: "The explorer glides smoothly across the mesial and around the corner. No catch is left." },
          ],
          record: "In your own words: how do you keep the toe on the tooth at a line angle?",
          after: "Middle toward the corner, roll as you go, overlap, then explore. That habit finds what speed misses.",
        },
      },
      {
        lab: {
          title: 'Finding a furcation on Marcus',
          at: 1,
          intro: "Come to the dental chair. Marcus's chart shows a deep pocket on the cheek side of a lower molar. Check it with Linh.",
          steps: [
            { do: 'Take the Nabers probe', see: "Linh hands you the curved probe. You hook it in just below the gum, between the two roots on the cheek side." },
            {
              do: 'Feel how far it goes',
              ask: "The probe enters partway under the roof of the furcation but not through. How do you chart it?",
              replies: ['Healthy; nothing to note', 'Furcation involvement, partway in', 'Through and through'],
              right: 1,
              why: "Partway in is charted as furcation involvement. Through and through would mean the probe passes to the other side.",
            },
            { do: 'Choose a tool to clean it', see: "You pick a slim ultrasonic tip. It slips into the narrow opening that a standard curette blade could not enter." },
          ],
          after: "Find it, chart it, tell the dentist and reach it with a tool that fits. That is how furcations stay clean.",
        },
      },
      {
        explain: {
          ask: "Explain how you would clean a curved root surface around a line angle and know that you were finished.",
          look: ['toe', 'adapt', 'roll', 'overlap', 'explore'],
          model: "I keep the toe third of the blade on the tooth, open to about 70 degrees, and roll the handle as I go around the corner, using short strokes that overlap. Then I explore the whole surface. If it is smooth, I am done; a catch means calculus is left.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Adaptation keeps the toe third of the blade on the tooth. Insert near 0 degrees and work at 45 to 90, about 70 is ideal.',
      'Feel lightly, remove calculus with short firm pulls, then smooth with lighter, longer, overlapping strokes.',
      'Roll the handle at a line angle so the toe stays on. Horizontal strokes reach corners and narrow pockets.',
      'Find furcations with a Nabers probe and clean them with slim tips. The explorer tells you when you are done.',
    ],
    words: [
      { term: 'adaptation', means: 'keeping the toe third of the blade against the curve of the tooth' },
      { term: 'line angle', means: 'the corner where two surfaces of a tooth meet' },
      { term: 'furcation', means: 'the place where the roots of a tooth divide' },
      { term: 'Nabers probe', means: 'a curved probe used to find and measure furcations' },
      { term: 'root debridement', means: 'removing deposits and biofilm from the root with light, overlapping strokes' },
      { term: 'burnished calculus', means: 'calculus smoothed over by a dull or light stroke, hard to feel and still there' },
    ],
    homework: {
      deed: 'Map the line angles and furcations of a tooth model or drawing',
      how: '1. Use a model tooth or draw an upper and a lower first molar from a free dental anatomy page. 2. Mark each line angle and where each furcation opens. 3. For each surface write which Gracey you would use and which way you would roll it. 4. With a pen as your instrument, practice the modified pen grasp and a small handle roll for five minutes. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'dh302-6',
    title: 'Finishing well: residual calculus and polishing',
    minutes: 13,
    goals: [
      'Use air, light and the explorer to find calculus left behind',
      'Choose a polishing method by stain, surface and the patient’s health',
      'Plan the time for a full-mouth cleaning so nothing is rushed',
    ],
    steps: [
      {
        say: "Scaling is not done when the big pieces are off. Today you learn to find what is left, then polish only where polishing helps.",
        board: {
          title: 'DH 302 · Lesson 6: Finishing well',
          lines: [
            'Find residual calculus three ways',
            'Burnished calculus and how to avoid it',
            'Rubber cup or air polisher, and when to skip both',
            'A time budget for the whole mouth',
          ],
        },
      },
      {
        say: "You have three ways to find what you missed. Use all three before you call a quadrant finished.",
        board: {
          title: 'Find what is left',
          lines: [
            'Air: dry the tooth; calculus above the gum turns chalky',
            'Light and mirror: shine through front teeth to see shadows',
            'Explorer: the final word below the gum',
            'Hard spots: lower front tongue side, upper molar cheek side',
          ],
        },
      },
      { say: "Those two hard spots are near the salivary ducts. Saliva carries the minerals that harden plaque, so calculus forms there first and fastest." },
      { say: "Worked case. Lower front teeth look clean when wet. You dry them with air and a white, chalky band appears near the gum. You missed it." },
      {
        say: "Burnished calculus is the most common mistake in clinic. It happens when the blade only shaves the top of a deposit.",
        board: {
          title: 'Burnished calculus',
          lines: [
            'Cause: a dull blade, light pressure, or long strokes too soon',
            'Feels: smooth but slightly raised, like a ledge',
            'Risk: it keeps holding biofilm under the gum',
            'Fix: sharpen, then remove it with short firm strokes',
          ],
        },
      },
      { say: "Prevent it by working in order: remove the deposit first, smooth second. And sharpen before your blade goes dull, not after." },
      {
        check: {
          ask: "Upper molars look clean, but your explorer catches a smooth ledge on the cheek side below the gum. What is it most likely?",
          replies: ['A healthy root', 'Burnished calculus', 'A furcation', 'Normal enamel'],
          right: 1,
          why: "A smooth, slightly raised ledge that the explorer catches is a sign of burnished calculus. It still holds biofilm and must be removed with a sharp blade.",
        },
      },
      {
        say: "Polishing removes stain, not calculus. You choose the method by the stain, the surfaces and the patient's health.",
        board: {
          title: 'Choosing a polish',
          lines: [
            'Rubber cup and paste: stain on enamel; finest grit you can',
            'Air polish, glycine or erythritol: gentle near gums, implants',
            'Air polish, sodium bicarbonate: heavy stain on enamel only',
            'Skip bicarbonate: low-salt diet, breathing problems',
            'Skip polish: no stain, exposed roots, new white fillings',
          ],
        },
      },
      { say: "Fine grit matters. Coarse paste leaves scratches that hold new stain and plaque, and it wears away a little enamel each time." },
      { say: "With a cup, use slow speed, light pressure and keep it moving. A fast, hot cup on enamel or a root can harm the tooth." },
      { say: "Air polishers make a fine spray. Use high-volume suction, and give the patient and yourself eye protection." },
      {
        check: {
          ask: "A patient has two implants and light stain. Which polish fits best?",
          replies: [
            'Coarse paste on a fast cup',
            'Sodium bicarbonate air polish on the implants',
            'Glycine or erythritol air polish, or no polish near the implants',
            'A metal ultrasonic tip to remove the stain',
          ],
          right: 2,
          why: "Low-abrasive powders such as glycine or erythritol are gentle near gums and implants. Coarse paste, bicarbonate on the implant or a metal tip can scratch it.",
        },
      },
      {
        say: "Plan your time so the last quadrant gets the same care as the first. Most offices book an adult cleaning for about an hour.",
        board: {
          title: 'A 60-minute visit',
          lines: [
            'History, vitals, talk: about 10 minutes',
            'Exam, probing, X-rays if due: about 15 minutes',
            'Scaling: about 25 minutes, all four quadrants',
            'Polish, fluoride, teaching, notes: about 10 minutes',
          ],
        },
      },
      { say: "If you fall behind, do not rush the scaling and skip the check. Tell the dentist and book the patient back. A missed spot costs more later." },
      {
        solve: {
          title: 'Minutes for each quadrant',
          prompt: "Your visit is 60 minutes. History and vitals take 10, the exam and probing 15, and polish, fluoride, teaching and notes 11. The rest is scaling, shared evenly by four quadrants. How many minutes does each quadrant get?",
          answer: 6,
          unit: 'minutes',
          hints: ['Add the other parts: 10 + 15 + 11.', '60 − 36 = 24 minutes of scaling. Divide by 4.'],
          solution: "10 + 15 + 11 = 36 minutes. 60 − 36 = 24 minutes of scaling. 24 ÷ 4 = 6 minutes a quadrant.",
          after: "Six minutes a quadrant. If a mouth needs more, it needs another visit, not a rush.",
        },
      },
      {
        lab: {
          title: 'Checking your quadrant and polishing Marcus',
          at: 1,
          intro: "Come to the chair. You have scaled Marcus's lower front teeth. Before you polish, prove they are clean.",
          steps: [
            { do: 'Dry the teeth with air', see: "Linh hands you the air-water syringe. A thin chalky line shows on the tongue side of two front teeth, right by the gum." },
            { do: 'Remove it and explore again', see: "You take it off with short strokes of a sharp sickle, then explore. The surfaces now feel smooth." },
            {
              do: 'Choose the polish',
              ask: "Marcus has light coffee stain on enamel, a low-salt diet and no implants. Which choice fits?",
              replies: ['Sodium bicarbonate air polish', 'Fine paste on a slow rubber cup', 'Coarse paste on a fast cup'],
              right: 1,
              why: "Fine paste on a slow, light cup removes enamel stain. Bicarbonate is avoided on a low-salt diet, and coarse paste or high speed wears the tooth.",
            },
            { do: 'Polish only the stained teeth', see: "You polish the six front teeth that carry stain and skip the rest. Marcus says it was quicker than he expected." },
          ],
          record: "In your own words: what three checks do you make before you call a quadrant finished?",
          after: "Air, light, explorer, then a selective polish. That is a finish that lasts.",
        },
      },
      {
        note: {
          prompt: "Write your own finishing checklist for one quadrant, from the last scaling stroke to the polish.",
          example: "Explore every surface; dry with air; check the tongue side of the lower fronts; fix anything that catches; polish only stain, slow and light.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Find what is left with air, light and the explorer. Lower front tongue sides and upper molar cheek sides build calculus fastest.',
      'Burnished calculus comes from a dull blade or smoothing too soon. Remove the deposit first, then smooth.',
      'Polish only stain. Choose cup or air polish by surface and health; skip bicarbonate on low-salt diets or with breathing problems.',
      'Budget the hour so every quadrant gets its time. If a mouth needs more, book another visit.',
    ],
    words: [
      { term: 'residual calculus', means: 'calculus left behind after scaling' },
      { term: 'air polishing', means: 'a spray of fine powder, air and water that removes stain and biofilm' },
      { term: 'glycine powder', means: 'a low-abrasive polishing powder gentle on gums, roots and implants' },
      { term: 'selective polishing', means: 'polishing only the teeth that have stain' },
      { term: 'air-water syringe', means: 'the tool that sprays air, water or both to rinse and dry teeth' },
    ],
    homework: {
      deed: 'Write a 60-minute visit plan and a finishing checklist',
      how: '1. On paper or in a document, lay out a 60-minute adult cleaning, minute by minute, using today\'s blocks. 2. Under it write your finishing checklist: the three checks, the two hard spots, and how you choose a polish. 3. Add one line on what you will do if you run 10 minutes late. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'dh302-7',
    title: 'Reading a medication list: drugs and red flags',
    minutes: 13,
    goals: [
      'Read a medication list with four questions and spot what changes the visit',
      'Know which patients the current guidance says need antibiotics before care',
      'Flag bleeding, bone and blood sugar concerns to the dentist in plain words',
    ],
    steps: [
      {
        say: "In Lesson 3 you took a history and vital signs. Today you read the hard part, the medication list, the way you will every day in clinic.",
        board: {
          title: 'DH 302 · Lesson 7: Reading a medication list',
          lines: [
            'Four questions for every drug',
            'Blood thinners, bone drugs, gum and dry-mouth drugs',
            'Who needs antibiotics before care',
            'Diabetes and the A1c',
          ],
        },
      },
      {
        say: "Do not memorize thousands of drugs. Look each one up in a current drug reference, and ask the same four questions every time.",
        board: {
          title: 'Four questions for each drug',
          lines: [
            '1. What is it for? (it tells you the condition)',
            '2. Does it change bleeding?',
            '3. Does it change the mouth? (dry mouth, gum growth)',
            '4. Does it change what we do today?',
          ],
        },
      },
      { say: "Patients forget. Ask about pills, inhalers, injections, vitamins and supplements, and anything stopped or started since the last visit." },
      {
        say: "Blood thinners come first, because scaling makes gums bleed. Most patients stay on them for routine care.",
        board: {
          title: 'Bleeding',
          lines: [
            'Warfarin: ask the latest INR and when it was checked',
            'Apixaban, rivaroxaban, dabigatran: newer thinners',
            'Aspirin, clopidogrel: platelet drugs',
            'Never tell a patient to stop: the prescriber decides',
            'Expect more bleeding; use pressure; note it',
          ],
        },
      },
      { say: "Write the INR and its date in the chart. The dentist decides whether today's care goes ahead, and often talks to the prescriber first." },
      { say: "Some drugs show up in the mouth itself. Many blood pressure pills, antihistamines and antidepressants dry it, which raises the risk of decay." },
      { say: "Phenytoin, cyclosporine and calcium channel blockers such as amlodipine can make gums overgrow. Good plaque control limits it." },
      { say: "Bone drugs matter too. Alendronate and denosumab carry a small risk of jaw bone problems, mostly after extractions. Record them and tell the dentist." },
      {
        check: {
          ask: "A patient on apixaban asks whether to skip her dose before today's cleaning. What do you say?",
          replies: [
            'Yes, skip it for a day',
            'Do not change it; only her prescriber can, and we can manage some extra bleeding',
            'Take double tonight to make up for it',
            'Stop it for a week',
          ],
          right: 1,
          why: "A hygienist never tells a patient to stop a blood thinner. Stopping can cause a clot. Routine care usually goes ahead with local measures, and the dentist and prescriber decide anything else.",
        },
      },
      {
        say: "Antibiotics before care are for a small group now. The 2021 American Heart Association guidance limits them to the highest heart risks.",
        board: {
          title: 'Antibiotics first (AHA 2021)',
          lines: [
            'A prosthetic heart valve, or valve repair material',
            'Infective endocarditis in the past',
            'Some congenital heart disease',
            'A heart transplant with a valve problem',
            'Joint replacement: usually not needed (ADA 2015)',
          ],
        },
      },
      { say: "Probing and scaling count, because they disturb the gums. The usual adult dose is amoxicillin 2 grams by mouth 30 to 60 minutes before." },
      { say: "The dentist or the patient's doctor prescribes it. Your job is to spot who needs it and to check that it was taken before you begin." },
      { say: "Diabetes is the other daily flag. Ask if he ate and took his medicine. An A1c of 7 percent or more is above the usual target, with more gum disease." },
      {
        check: {
          ask: "Which patient should be flagged for antibiotics before probing, under the current guidance?",
          replies: [
            'A hip replacement two years ago',
            'A mechanical heart valve',
            'High blood pressure on medication',
            'A heart murmur with a normal valve',
          ],
          right: 1,
          why: "A prosthetic heart valve is on the AHA's highest-risk list. Joint replacements usually do not need it, and high blood pressure or a harmless murmur are not on the list.",
        },
      },
      {
        solve: {
          title: 'Capsules for a 2-gram dose',
          prompt: "The dentist prescribes amoxicillin 2 grams before a patient's visit. The pharmacy gives 500 mg capsules. How many capsules is one dose?",
          answer: 4,
          unit: 'capsules',
          hints: ['2 grams is 2,000 mg.', '2,000 ÷ 500 = ?'],
          solution: "2 g = 2,000 mg. 2,000 ÷ 500 = 4 capsules, taken together 30 to 60 minutes before the visit.",
          after: "Four. Ask the patient how many he took and when, and write it in the chart.",
        },
      },
      {
        lab: {
          title: "Reviewing Marcus's medication list",
          at: 1,
          intro: "Come to the chair. Marcus brought a new list today. Read it with the four questions before anything touches his mouth.",
          steps: [
            { do: 'Read the list aloud with him', see: "Warfarin, amlodipine, metformin, and a vitamin D. He says the cardiologist started the amlodipine in the spring." },
            {
              do: 'Ask about the warfarin',
              ask: "What do you ask about the warfarin before scaling?",
              replies: ['Whether he will stop it today', 'His latest INR and when it was checked', 'Nothing; it does not matter'],
              right: 1,
              why: "The INR shows how thin his blood is right now. The dentist uses it to decide, and you never tell him to stop.",
            },
            { do: 'Look at his gums by the lower front teeth', see: "The gum between the lower front teeth looks full and rounded. That fits the amlodipine, and you note it for the dentist." },
            {
              do: 'Ask about the metformin',
              ask: "He is on metformin. What do you ask today?",
              replies: ['Did you eat and take it this morning, and what was your last A1c?', 'Can you stop it?', 'Nothing'],
              right: 0,
              why: "A meal and his usual dose make low sugar less likely in the chair. The A1c tells you how well his diabetes is controlled.",
            },
          ],
          record: "In your own words: write the three flags you found on Marcus's list and what each changes.",
          after: "Three drugs, three flags, all told to the dentist before you start. That is a safe visit.",
        },
      },
      {
        note: {
          prompt: "Write the four questions you will ask about every drug, and one example drug for bleeding, dry mouth and gum overgrowth.",
          example: "What is it for, bleeding, mouth, today. Bleeding: warfarin. Dry mouth: an antihistamine. Gum growth: amlodipine.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask four questions of every drug: what is it for, does it change bleeding, does it change the mouth, does it change today.',
      'Never tell a patient to stop a blood thinner. Ask the INR for warfarin and tell the dentist.',
      'AHA 2021: antibiotics before care only for the highest heart risks, such as a prosthetic valve. Joint replacements usually not.',
      'For diabetes, ask about food and medicine today and the last A1c. Note drugs that dry the mouth or grow the gums.',
    ],
    words: [
      { term: 'anticoagulant', means: 'a drug that slows blood clotting, such as warfarin or apixaban' },
      { term: 'INR', means: 'a blood test number that shows how much warfarin is thinning the blood' },
      { term: 'antibiotic prophylaxis', means: 'an antibiotic taken before care to prevent infection in high-risk patients' },
      { term: 'xerostomia', means: 'dry mouth, often a side effect of medicines' },
      { term: 'gingival overgrowth', means: 'gums that enlarge, sometimes caused by certain drugs' },
      { term: 'A1c', means: 'a blood test that shows average blood sugar over about three months' },
    ],
    homework: {
      deed: 'Look up five common drugs and write their dental flags',
      how: '1. Pick five common drugs (for example warfarin, amlodipine, metformin, alendronate, sertraline). 2. Look each up on a trusted free site such as MedlinePlus. 3. For each write the four answers: what it is for, bleeding, the mouth, and what changes at a visit. 4. Keep the table as your first page of a drug cheat sheet. Do not use it to advise anyone about their own medicines.',
      link: 'https://medlineplus.gov/druginformation.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'dh302-8',
    title: 'Emergency drills and the office kit',
    minutes: 14,
    goals: [
      'Check an office emergency kit and know what each item is for',
      'Run the first minute of chest pain, anaphylaxis, asthma and a seizure',
      'Work as a team: one calls, one fetches, one leads and keeps the time',
    ],
    steps: [
      {
        say: "Emergencies in the dental chair are rare, but they happen. Today we drill them until the first minute is automatic.",
        board: {
          title: 'DH 302 · Lesson 8: Emergency drills',
          lines: [
            'The kit and the monthly check',
            'Every emergency starts the same way',
            'Chest pain, anaphylaxis, asthma, seizure, stroke',
            'Team roles and keeping the time',
          ],
        },
      },
      {
        say: "Every office has an emergency kit and an AED close by. Someone checks it every month, and you should know where each item lives.",
        board: {
          title: 'The emergency kit',
          lines: [
            'Oxygen, with masks and a full tank',
            'Epinephrine, for anaphylaxis',
            'Nitroglycerin, for chest pain from angina',
            'Albuterol inhaler, glucose, chewable aspirin',
            'An AED nearby; check dates every month',
          ],
        },
      },
      {
        say: "Whatever the emergency, the start is the same. Stop the treatment, call for help, and work through the steps in order.",
        board: {
          title: 'The same start every time',
          lines: [
            'Stop treatment, take everything out of the mouth',
            'Call for help; someone brings the kit and the AED',
            'Position the patient',
            'Check airway, breathing, circulation',
            'When in doubt, call 911',
          ],
        },
      },
      {
        say: "Chest pain. Stop, sit him up, and ask if he has angina. A patient with angina may use his own nitroglycerin, 0.4 mg under the tongue.",
        board: {
          title: 'Chest pain',
          lines: [
            'Sit up, stay calm, oxygen if needed',
            'Nitroglycerin 0.4 mg under the tongue if prescribed',
            'Not better 5 minutes after the first dose: call 911',
            'Suspected heart attack: aspirin 162–325 mg chewed if no allergy',
            'No nitro with low blood pressure or a recent ED drug',
          ],
        },
      },
      { say: "Anaphylaxis is a severe allergic reaction: hives, swelling, wheezing, a falling pressure. Call 911 and give epinephrine into the outer thigh at once." },
      { say: "The adult dose is 0.3 mg, often from an auto-injector. If he is not better, it may be repeated in 5 to 15 minutes. Epinephrine comes first." },
      { say: "Asthma: sit him upright and let him use his own rescue inhaler. If he cannot speak in full sentences or does not improve, call 911." },
      { say: "A seizure: move the tray away, protect his head, and never put anything in his mouth. Time it. Call 911 if it lasts over 5 minutes." },
      { say: "A stroke: use BE FAST. Balance, eyes, a drooping face, a weak arm, slurred speech, then time to call 911. Note when the signs began." },
      {
        check: {
          ask: "A patient develops hives, a swollen lip and wheezing just after a rinse. What comes first?",
          replies: [
            'An antihistamine tablet and wait',
            'Call 911 and give epinephrine into the outer thigh',
            'Nitroglycerin under the tongue',
            'Lay him flat and continue',
          ],
          right: 1,
          why: "Swelling and wheezing with hives is anaphylaxis. Epinephrine is the first drug and 911 is called at once. An antihistamine is too slow to save an airway.",
        },
      },
      { say: "If he stops breathing normally and has no pulse, start CPR: hard and fast in the middle of the chest, and use the AED as soon as it arrives." },
      { say: "Compress at 100 to 120 a minute, at least 2 inches deep in an adult, letting the chest come back up. Thirty compressions, then two breaths." },
      { say: "A team works better than a hero. One person leads and keeps time, one calls 911, one brings the kit and the AED. Say your role out loud." },
      {
        check: {
          ask: "A patient with angina takes one nitroglycerin. Five minutes later the pain is no better. What next?",
          replies: [
            'Wait another 20 minutes',
            'Call 911 now',
            'Finish the cleaning quickly',
            'Give him a glass of water and send him home',
          ],
          right: 1,
          why: "Pain not better five minutes after the first dose may be a heart attack. Call 911, and the team follows the dentist's direction on more nitroglycerin and aspirin.",
        },
      },
      {
        solve: {
          title: 'Drawing up epinephrine',
          prompt: "Your kit holds epinephrine at 1 mg per mL. The adult dose for anaphylaxis is 0.3 mg into the muscle. How many mL is that?",
          answer: 0.3,
          tolerance: 0.01,
          unit: 'mL',
          hints: ['Divide the dose by the strength.', '0.3 mg ÷ 1 mg per mL = ?'],
          solution: "Volume = dose ÷ strength = 0.3 mg ÷ 1 mg/mL = 0.3 mL, into the outer thigh. An auto-injector gives the same 0.3 mg for you.",
          after: "0.3 mL. Read the label every time: strengths differ, and a mistake here is dangerous.",
        },
      },
      {
        lab: {
          title: 'The monthly kit check',
          at: 2,
          intro: "Come to the instrument tray. Linh has the emergency kit open. Today you are the one who signs the monthly check.",
          steps: [
            { do: 'Check the oxygen tank', see: "The gauge reads full and the masks are sealed in their bags. You tick it on the log." },
            {
              do: 'Read the epinephrine label',
              ask: "The epinephrine auto-injector expired last month. What do you do?",
              replies: ['Leave it; it is only a month', 'Replace it today and log the new date', 'Throw it away and leave the slot empty'],
              right: 1,
              why: "An expired drug may not work when it matters. It is replaced at once and the new date is logged, so the kit is never short.",
            },
            { do: 'Test the AED', see: "The AED's status light shows ready, and the pads are in date. You write the date and your initials." },
          ],
          after: "A kit that is checked every month is a kit that works. Sign it like your patient depends on it.",
        },
      },
      {
        lab: {
          title: 'Drill: chest pain in the chair',
          at: 1,
          intro: "Come to the chair. Marcus will act out chest pain halfway through a cleaning. Lead the team.",
          steps: [
            { do: 'Stop and sit him up', see: "You take the mirror and scaler out, raise the chair back, and say, \"Linh, bring the kit and the AED.\"" },
            {
              do: 'Ask the key question',
              ask: "What do you ask Marcus first?",
              replies: ['Do you have angina and nitroglycerin with you?', 'When was your last cleaning?', 'Can you wait until I finish?'],
              right: 0,
              why: "If he has angina and his own nitroglycerin, he may take one dose under the tongue. If not, or if it does not help in five minutes, call 911.",
            },
            { do: 'Keep the time', see: "You say, \"Nitroglycerin given at 10:42.\" At 10:47 the pain is no better, so Linh calls 911 and you get ready to start CPR if needed." },
          ],
          record: "In your own words: what are the first four things you do in any emergency in the chair?",
          after: "Stop, call, position, check, and keep the time. Ninety seconds can save a life.",
        },
      },
      {
        explain: {
          ask: "Explain what you would do in the first minute if a patient showed signs of anaphylaxis in the chair.",
          look: ['stop', '911', 'epinephrine', 'thigh', 'time'],
          model: "I stop and take everything out of his mouth, call for help and 911, and give epinephrine, 0.3 mg into the outer thigh for an adult. I give oxygen, watch his breathing and note the time, and repeat the dose in 5 to 15 minutes if he is not better.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check the kit and AED every month: oxygen, epinephrine, nitroglycerin, albuterol, glucose, aspirin. Replace anything out of date.',
      'Every emergency starts the same: stop, call for help, position, check airway, breathing and circulation. In doubt, call 911.',
      'Chest pain not better 5 minutes after one nitro: 911. Anaphylaxis: 911 and epinephrine 0.3 mg into the thigh for an adult.',
      'CPR: 100 to 120 a minute, at least 2 inches deep, 30 to 2, AED as soon as it comes. Keep your BLS card current.',
    ],
    words: [
      { term: 'anaphylaxis', means: 'a severe, fast allergic reaction that can close the airway' },
      { term: 'epinephrine', means: 'the first drug for anaphylaxis, given into a muscle' },
      { term: 'angina', means: 'chest pain from the heart muscle getting too little blood' },
      { term: 'AED', means: 'an automated external defibrillator, which can shock a stopped heart' },
      { term: 'BLS', means: 'Basic Life Support: CPR and AED training most states require of hygienists' },
      { term: 'BE FAST', means: 'balance, eyes, face, arm, speech, time: the signs of a stroke' },
    ],
    homework: {
      deed: 'Write an emergency role card and find the nearest AED where you spend your day',
      how: '1. Write a one-page card: the same start for every emergency, then the first moves for chest pain, anaphylaxis, asthma, seizure, stroke and a faint. 2. Add the three team roles. 3. Find the nearest AED at your school, work or gym and note where it is. 4. If you do not hold a current CPR/BLS card, look up a class near you from the American Heart Association or Red Cross. Keep the card.',
      link: 'https://cpr.heart.org/en/courses',
    },
  },
  // ═══════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'dh302-9',
    title: 'On the schedule: an adult cleaning and the handoff',
    minutes: 13,
    goals: [
      'Prepare from the chart and run a periodic visit in order',
      'Choose the right procedure codes and code honestly',
      'Hand off to the dentist in four lines and write a clear chart note',
    ],
    steps: [
      {
        say: "Unit 3 is the job itself. Today is an ordinary Tuesday: a full schedule, and your 9 o'clock is a periodic cleaning.",
        board: {
          title: 'DH 302 · Lesson 9: On the schedule',
          lines: [
            'Read the chart before he sits down',
            'The visit in order',
            'Procedure codes, and coding honestly',
            'The handoff to the dentist and the chart note',
          ],
        },
      },
      { say: "Marcus is playing your patient, Daniel Reyes, 47. He was last seen six months ago, and he says nothing has changed. You will check anyway." },
      {
        say: "Most U.S. offices keep the schedule and charts in practice software such as Dentrix, Eaglesoft or Open Dental. Read it before you call him in.",
        board: {
          title: 'Before he sits down',
          lines: [
            'Medical alerts and the medication list',
            'The last perio chart and its deepest sites',
            'X-ray dates: what is due today?',
            'Last visit\'s note and any treatment still waiting',
          ],
        },
      },
      { say: "Two minutes with the chart saves ten in the chair. You walk in knowing his numbers, so you notice at once if anything has changed." },
      {
        say: "The visit always runs in the same order. Skipping a step is how mistakes happen on a busy day.",
        board: {
          title: 'The visit in order',
          lines: [
            'Greet, update the history, take vital signs',
            'Assess: oral cancer screening, perio chart, X-rays if due',
            'Plan with the dentist',
            'Treat: scale, polish if needed, fluoride',
            'Teach one thing, then document',
          ],
        },
      },
      { say: "Worked case. His blood pressure is 128 over 82. Pockets are 2 to 4 mm, 12 sites bleed, and there is light calculus behind the lower front teeth." },
      { say: "No attachment loss, no bone loss on his bitewings. That is gingivitis, and a routine adult cleaning fits it. The dentist confirms the diagnosis." },
      {
        say: "Insurance needs a code for each thing done. U.S. offices use the ADA's CDT codes, and the codes change a little every year.",
        board: {
          title: 'Codes for today (ADA CDT)',
          lines: [
            'D0120: periodic oral evaluation, by the dentist',
            'D1110: adult prophylaxis (cleaning)',
            'D0274: four bitewing X-rays',
            'D1206: fluoride varnish',
            'Check the current year\'s CDT book',
          ],
        },
      },
      { say: "A code must match what was done. Billing a bigger procedure than you did is fraud, even if a manager asks. Say no, and write what really happened." },
      {
        check: {
          ask: "Mr. Reyes has gingivitis and no bone loss, and you gave him a routine cleaning. Which code fits?",
          replies: ['D4341, scaling and root planing', 'D1110, adult prophylaxis', 'D4910, periodontal maintenance', 'D1120, child prophylaxis'],
          right: 1,
          why: "D1110 is the adult cleaning for a healthy mouth or gingivitis. D4341 is scaling and root planing for periodontitis, D4910 follows it, and D1120 is for children.",
        },
      },
      {
        say: "When the dentist comes in for the exam, you hand off in four short lines. It takes thirty seconds and saves her time.",
        board: {
          title: 'The handoff in four lines',
          lines: [
            'Who and why: "Mr. Reyes, 47, six-month recall"',
            'What I found: numbers, X-rays, anything new',
            'What I did: cleaning, fluoride',
            'What I suggest, and my question',
          ],
        },
      },
      { say: "For him: \"Pockets 2 to 4, 12 bleeding sites, light calculus, no bone loss. Cleaned and varnished. Six-month recall. Could you check #19?\"" },
      { say: "Then write the chart note as in DH 202: what he says, what you measured, what it means, and the plan. Facts only, no opinions about him." },
      {
        check: {
          ask: "Which line belongs in the objective part of the note?",
          replies: [
            'Patient says his gums bleed when he flosses',
            'BP 128/82, PD 2–4 mm, BOP 12 sites',
            'Return in six months',
            'Gingivitis',
          ],
          right: 1,
          why: "Objective means what you measured. His words are subjective, gingivitis is the assessment, and returning in six months is the plan.",
        },
      },
      { say: "Teach one thing, not ten. His bleeding is between the lower front teeth, so show him one interdental brush and watch him use it once." },
      {
        code: {
          title: "Mr. Reyes's chart note",
          kind: 'write',
          prompt: "Write Mr. Reyes's chart note for today in 50 to 130 words. Include his blood pressure, the probing and bleeding, what you did with its CDT code, what you taught, and when he returns.",
          starter: 'S:',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Records his blood pressure', uses: '\\bBP\\b|blood pressure', flags: 'i' },
            { name: 'Records the bleeding', uses: 'bleed|\\bBOP\\b', flags: 'i' },
            { name: 'Names the cleaning code D1110', uses: 'D1110' },
            { name: 'Says when he returns', uses: 'recall|return|six months|6 months', flags: 'i' },
          ],
          hints: [
            'Use S, O, A and P: his words, your numbers, what it means, the plan.',
            'O: BP 128/82, PD 2–4 mm, BOP 12 sites. P: D1110, varnish, interdental brush, six-month recall.',
          ],
          solution: "S: Patient reports no changes to health or medications; gums bleed sometimes when flossing. O: BP 128/82, pulse 72. PD 2–4 mm, BOP 12 sites, light calculus lingual of lower anteriors, no bone loss on four bitewings. A: Plaque-induced gingivitis, confirmed by Dr. Patel. P: Adult prophylaxis D1110, fluoride varnish D1206. Taught interdental brush for lower anteriors; patient demonstrated. Six-month recall.",
          review: "Look for the four parts kept apart, real numbers, the code matching what was done, one teaching point and a recall.",
          after: "That note lets any colleague pick up his care tomorrow. That is the whole point of it.",
        },
      },
      {
        lab: {
          title: 'Handing off Mr. Reyes',
          at: 1,
          intro: "Come to the chair. The cleaning is done and the dentist is walking in. Give her the handoff while Marcus listens.",
          steps: [
            {
              do: 'Start the handoff',
              ask: "Which opening line is best?",
              replies: ['"He was fine, I think."', '"Mr. Reyes, 47, here for his six-month recall."', '"Let me find my notes."'],
              right: 1,
              why: "Who and why comes first, in one sentence. Then the numbers. The dentist knows at once what she is walking into.",
            },
            { do: 'Give the findings and what you did', see: "You give the numbers, the X-rays and the cleaning. The dentist nods and checks #19 herself." },
            { do: 'Let the patient hear the plan', see: "Marcus hears the same story in plain words, and he says he will try the little brush tonight." },
          ],
          after: "Thirty seconds, four lines, and the patient heard it too. That is a professional handoff.",
        },
      },
      {
        note: {
          prompt: "Write your own four-line handoff template, with a blank for each line, to keep at your chair.",
          example: "Who and why: ___. Found: ___. Did: ___. Suggest and ask: ___.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read the chart first: alerts, medications, the last perio chart, what X-rays are due and what is still waiting.',
      'Run the visit in order: history and vitals, assess, plan with the dentist, treat, teach one thing, document.',
      'Code what you did with the current ADA CDT. D1110 is the adult cleaning. Billing more than you did is fraud.',
      'Hand off in four lines: who and why, what you found, what you did, what you suggest. Then write a SOAP note.',
    ],
    words: [
      { term: 'periodic visit', means: 'a routine recall visit for a patient already in the practice' },
      { term: 'CDT codes', means: 'the ADA\'s procedure codes used for dental records and insurance in the U.S.' },
      { term: 'D1110', means: 'the CDT code for an adult prophylaxis (cleaning)' },
      { term: 'handoff', means: 'a short, structured report passed from one clinician to another' },
      { term: 'practice management software', means: 'the program that holds the schedule, charts and billing' },
      { term: 'upcoding', means: 'billing for a bigger procedure than the one done; it is fraud' },
    ],
    homework: {
      deed: 'Write a SOAP note and a four-line handoff for a made-up patient',
      how: '1. Invent a patient: age, reason for the visit, one medication, blood pressure, probing range and bleeding sites. 2. Write a SOAP note of 60 to 120 words with the CDT code for what you did. 3. Write the four-line handoff you would say to the dentist. 4. Read the handoff aloud and time it: under 40 seconds. Keep both on one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'dh302-10',
    title: 'A periodontitis case: scaling and root planing',
    minutes: 14,
    goals: [
      'Gather the evidence the dentist needs to stage and grade periodontitis',
      'Explain scaling and root planing so a patient can give informed consent',
      'Work safely with local anesthetic and sharps, and respond to a needlestick',
    ],
    steps: [
      {
        say: "Today's patient has periodontitis. You will gather the evidence, get his consent, plan deep cleaning, and keep yourself safe doing it.",
        board: {
          title: 'DH 302 · Lesson 10: Scaling and root planing',
          lines: [
            'Staging and grading: the evidence',
            'Codes and the treatment plan',
            'Consent and local anesthetic',
            'Sharps safety and a needlestick',
          ],
        },
      },
      { say: "Marcus plays Tom Hale, 58. He smokes about 15 cigarettes a day. Lower molars probe 5 to 7 mm, they bleed, and his X-rays show bone loss." },
      {
        say: "Since 2017, periodontitis is described by stage and grade. The dentist diagnoses; your chart and X-rays are the evidence.",
        board: {
          title: 'Stage and grade (AAP/EFP 2017)',
          lines: [
            'Stage I: worst attachment loss 1–2 mm',
            'Stage II: 3–4 mm',
            'Stage III: 5 mm or more',
            'Stage IV: as III, with more teeth lost and complex care',
            'Grade A, B, C: slow, moderate, rapid; smoking raises it',
          ],
        },
      },
      { say: "Ten or more cigarettes a day, or an A1c of 7 percent or more, moves a patient to grade C. Mr. Hale's smoking matters to his diagnosis." },
      { say: "Take a minute for the smoking. Ask, advise, refer: \"Quitting is the best thing you can do for your gums. Can I give you the free quitline?\"" },
      { say: "In the U.S. that line is 1-800-QUIT-NOW. One short, kind question at every visit really does raise quit rates." },
      {
        say: "Deep cleaning has its own codes, by quadrant and by how many teeth need it.",
        board: {
          title: 'The plan and its codes',
          lines: [
            'D4341: root planing, 4 or more teeth in a quadrant',
            'D4342: root planing, 1 to 3 teeth in a quadrant',
            'Re-evaluate in about 4 to 6 weeks',
            'D4910: periodontal maintenance after, often every 3 months',
          ],
        },
      },
      {
        check: {
          ask: "In his lower right quadrant, five teeth have pockets of 5 mm or more with bone loss. Which code fits that quadrant?",
          replies: ['D1110', 'D4342', 'D4341', 'D4910'],
          right: 2,
          why: "Four or more teeth in a quadrant is D4341. One to three teeth would be D4342. D1110 is a routine cleaning and D4910 comes after active treatment.",
        },
      },
      { say: "Consent before anything. Tell him what root planing is, why he needs it, the risks, the other choices including doing nothing, and the cost." },
      { say: "Risks to name: soreness, some bleeding, sensitive teeth, and gums that shrink back as the swelling goes down. Then he signs, and you note it." },
      {
        say: "Local anesthetic makes root planing comfortable. Most states let trained hygienists give it, but the rules differ.",
        board: {
          title: 'Local anesthetic',
          lines: [
            'Most states: hygienists may give it after a course',
            'Check your state; the dentist orders it',
            'Lidocaine 2% means 20 mg in every mL',
            'Aspirate first; lowest dose that works',
            'Chart the drug, amount and site',
          ],
        },
      },
      { say: "Every drug has a maximum. Lidocaine with epinephrine is labeled up to 7 mg per kg, never over 500 mg. Children and frail adults get far less." },
      {
        solve: {
          title: 'Lidocaine in one cartridge',
          prompt: "A cartridge holds 1.7 mL of 2% lidocaine. 2% means 20 mg per mL. How many milligrams of lidocaine are in one cartridge?",
          answer: 34,
          unit: 'mg',
          hints: ['Multiply the volume by the strength.', '1.7 × 20 = ?'],
          solution: "1.7 mL × 20 mg/mL = 34 mg of lidocaine in one cartridge.",
          after: "34 mg. Add up every cartridge you give and record the total in the chart.",
        },
      },
      {
        say: "Sharps are the main danger to you. Needles and scalers cut, and a cut can carry hepatitis B, hepatitis C or HIV.",
        board: {
          title: 'Sharps safety',
          lines: [
            'Never recap a needle with two hands',
            'Use the one-handed scoop or a recapping device',
            'Sharps container within reach of the chair',
            'A stick: wash with soap and water, report at once',
            'Testing and medicine, if needed, within hours',
          ],
        },
      },
      { say: "OSHA's Bloodborne Pathogens Standard makes your employer keep an exposure plan and offer you the hepatitis B vaccine free. Ask to see the plan." },
      {
        check: {
          ask: "A used needle sticks your finger as you clear the tray. What do you do first?",
          replies: [
            'Squeeze the finger hard and bleach it',
            'Finish the patient and mention it tomorrow',
            'Wash it with soap and water and report it right away',
            'Put on a new glove and carry on',
          ],
          right: 2,
          why: "Wash with soap and water and report at once. The patient's blood may be tested and you may need medicine within hours. Squeezing or bleaching does not help.",
        },
      },
      {
        lab: {
          title: 'Recapping and a needlestick drill',
          at: 2,
          intro: "Come to the instrument tray. Linh has set out a practice syringe with a capped needle. We drill the safe way and the bad moment.",
          steps: [
            { do: 'Lay the cap on the tray', see: "You lay the cap flat on the tray, then slide the needle into it with one hand and tip it up. Your other hand stays well away." },
            {
              do: 'Choose how to carry the used syringe',
              ask: "The procedure is done. How do you move the syringe to the sharps container?",
              replies: ['Recapped one-handed, then into the container', 'Uncapped in your hand across the room', 'Recapped with two hands'],
              right: 0,
              why: "Recap one-handed or with a device, then dispose of it at the chair. Two-handed recapping is how most needlesticks happen.",
            },
            { do: 'Run the stick drill', see: "Linh says, \"You've been stuck.\" You wash with soap and water, tell the dentist, and fill in the exposure form while the source patient is asked about testing." },
          ],
          record: "In your own words: write your steps for the first hour after a needlestick.",
          after: "Practice it now, so the real moment is a routine and not a panic.",
        },
      },
      {
        explain: {
          ask: "Explain root planing to Mr. Hale as you would for his consent, in plain words.",
          look: ['root', 'bacteria', 'numb', 'risk', 'choice'],
          model: "Your gums have pulled away from the roots, and bacteria and hard deposits are hiding there. I will numb the area and clean the roots smooth so the gums can heal. You may be sore or sensitive for a few days, and the gums may shrink a little. You could choose not to treat it, but the bone loss would likely go on.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Periodontitis is staged by attachment loss and graded A, B or C. Smoking 10 or more a day or an A1c of 7 or more means grade C.',
      'D4341 covers 4 or more teeth in a quadrant, D4342 one to three. Re-evaluate in 4 to 6 weeks, then maintenance, often every 3 months.',
      'Get informed consent: what, why, risks, other choices, cost. Local anesthetic rules differ by state; 2% lidocaine is 20 mg per mL.',
      'Never recap two-handed. After a stick: wash, report at once, and get tested and treated within hours if needed.',
    ],
    words: [
      { term: 'scaling and root planing', means: 'deep cleaning of the roots below the gums, often under local anesthetic' },
      { term: 'staging', means: 'how severe periodontitis is, by attachment loss and tooth loss' },
      { term: 'grading', means: 'how fast periodontitis is progressing, A slow to C rapid' },
      { term: 'periodontal maintenance', means: 'regular visits after active gum treatment to keep it stable' },
      { term: 'one-handed scoop', means: 'recapping a needle by scooping the cap with one hand' },
      { term: 'exposure incident', means: 'contact with blood or body fluid through a cut, stick or splash' },
    ],
    homework: {
      deed: 'Write a consent explanation and an exposure plan for yourself',
      how: '1. Write, in plain words, what you would tell a patient about scaling and root planing: what, why, risks, other choices and cost. Keep it under 150 words. 2. Read OSHA\'s free fact sheet on the Bloodborne Pathogens Standard. 3. Write your own five steps for the first hour after a needlestick. Keep both on one page.',
      link: 'https://www.osha.gov/bloodborne-pathogens',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'dh302-11',
    title: 'The anxious patient, consent and refusal',
    minutes: 13,
    goals: [
      'Calm a fearful patient with tell-show-do, a stop signal and breaks',
      'Handle a patient who says no, and record an informed refusal',
      'Keep a patient\'s information private on a busy day',
    ],
    steps: [
      {
        say: "Many adults are afraid of the dentist, and a few skip care for years because of it. Half my career was helping those people sit back down.",
        board: {
          title: 'DH 302 · Lesson 11: Fear, consent and refusal',
          lines: [
            'Spotting fear early',
            'Tools that calm: tell-show-do, a stop signal',
            'When a patient says no',
            'Privacy on a busy day',
          ],
        },
      },
      { say: "Marcus plays Leah Grant, 34. She has not been to a dentist in seven years. Her knuckles are white on the armrest before you have said a word." },
      { say: "Fear shows: a tight grip, fast talk or none at all, sweating, jokes, asking how long it will take. Name it kindly: \"Lots of people feel nervous here.\"" },
      { say: "Then ask, and listen. \"Has something happened at a dentist before?\" Often one bad visit explains everything, and it tells you what to avoid." },
      {
        say: "These tools work for most nervous adults, and they cost nothing but a minute.",
        board: {
          title: 'Tools that calm',
          lines: [
            'Tell-show-do: say it, show it, then do it',
            'A stop signal: she raises her left hand, you stop',
            'Breaks, and slow breathing: in 4, out 6',
            'Topical gel before the probe on sore spots',
            'Nitrous oxide, if your state and the dentist allow',
          ],
        },
      },
      { say: "Tell-show-do with the ultrasonic: \"This sprays water and buzzes.\" Let her feel it on a fingernail. Then begin, on an easy tooth first." },
      { say: "The stop signal only works if you honor it every time. Stop at once, ask what she needs, and start again only when she says so." },
      {
        check: {
          ask: "Ms. Grant raises her left hand, the agreed signal, halfway through a stroke. What do you do?",
          replies: [
            'Finish the stroke quickly',
            'Stop at once and ask what she needs',
            'Ask her to put her hand down',
            'Keep going; it is nearly done',
          ],
          right: 1,
          why: "Stopping at once proves the signal is real. That trust is what lets a fearful patient relax. Ignore it once and she will not believe it again.",
        },
      },
      { say: "Sensitive teeth make fear worse. Use warm water, less air on the teeth, light strokes, and a desensitizing paste or varnish afterward." },
      {
        say: "Sometimes a patient says no, to X-rays, fluoride or deep cleaning. That is her right. Your job is to make sure the no is informed.",
        board: {
          title: 'Informed refusal',
          lines: [
            'Explain what you advise and why',
            'Explain the risks of saying no',
            'Offer the other choices',
            'Respect her decision',
            'Record it, have her sign, offer again next visit',
          ],
        },
      },
      { say: "Never pressure or scold. \"I understand. I'll note that you chose not to have X-rays today, and we can talk about it again next time.\"" },
      {
        check: {
          ask: "A patient refuses bitewing X-rays after you explain why they are due. What is right?",
          replies: [
            'Take them anyway; they are needed',
            'Refuse to clean her teeth',
            'Explain the risks, respect the choice, and record a signed informed refusal',
            'Say nothing and leave it out of the chart',
          ],
          right: 2,
          why: "Adults may refuse care. You explain what could be missed, respect the decision and document it with her signature. That protects her care and the practice.",
        },
      },
      {
        say: "Privacy is part of trust. In the U.S. the HIPAA Privacy Rule sets the rules, and the everyday habits are simple.",
        board: {
          title: 'Privacy every day',
          lines: [
            'Share only what someone needs for her care',
            'No patient talk in the hall or the break room',
            'Lock your screen when you step away',
            'No patient photos on your own phone',
            'Ask before speaking in front of a companion',
          ],
        },
      },
      { say: "At the end, praise one true thing. \"You did really well today.\" A fearful patient who leaves proud comes back, and that is the whole battle." },
      {
        code: {
          title: 'Record an informed refusal',
          kind: 'write',
          prompt: "Ms. Grant refused bitewing X-rays today. Write the chart entry in 40 to 120 words: what you advised and why, the risks you explained, her decision, her signature, and your plan to offer again.",
          starter: 'Patient refused X-rays.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Names the X-rays', uses: 'x-ray|radiograph|bitewing', flags: 'i' },
            { name: 'Records the risks explained', uses: 'risk', flags: 'i' },
            { name: 'Records her signature', uses: 'sign', flags: 'i' },
            { name: 'Plans to offer again', uses: 'next visit|next appointment|again|re-offer|reoffer', flags: 'i' },
          ],
          hints: [
            'Write it in order: advised, why, risks, her decision, signature, plan.',
            'For example: "Explained that decay between teeth and bone loss may be missed. Patient declined and signed the informed refusal form. Will offer again at next visit."',
          ],
          solution: "Advised four bitewing X-rays; last set taken over two years ago. Explained that they show decay between the teeth and bone loss that cannot be seen in the mouth. Explained the risks of refusing: decay or bone loss may be missed and grow larger. Patient understood and declined today, citing cost. She signed the informed refusal form. Respected her decision. Will offer again at the next visit.",
          review: "Look for what was advised and why, the risks of refusing, a neutral record of her choice, her signature, and a plan to offer again. No judgment of her.",
          after: "Neutral, complete and signed. A note like that protects her care and protects you.",
        },
      },
      {
        lab: {
          title: 'Tell-show-do with Ms. Grant',
          at: 1,
          intro: "Come to the chair. Marcus is playing Ms. Grant, and she is frightened. Use your tools before you pick up the scaler.",
          steps: [
            { do: 'Agree on a stop signal', see: "You say, \"If you need me to stop, just raise your left hand, and I will.\" She nods and her grip on the armrest loosens a little." },
            {
              do: 'Introduce the ultrasonic',
              ask: "What is the tell-show-do way to begin?",
              replies: [
                'Start on her most sensitive tooth to get it over with',
                'Explain the buzz and spray, let her feel it on a fingernail, then begin on an easy tooth',
                'Turn it to full power so it is quick',
              ],
              right: 1,
              why: "Tell it, show it, then do it, starting where it will not hurt. Success early builds trust for the harder teeth.",
            },
            { do: 'Answer her raised hand', see: "Her hand goes up. You stop at once and ask. \"It's cold.\" You warm the water and lower the power, and she nods to go on." },
          ],
          after: "She will come back. That is what success looks like with a fearful patient.",
        },
      },
      {
        note: {
          prompt: "Write the words you will use to name a patient's fear, agree on a stop signal, and record a refusal without judgment.",
          example: "\"Lots of people feel nervous here. Raise your left hand and I'll stop.\" Refusal: advised, why, risks, decision, signed, offer again.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Spot fear early and name it kindly. Ask about past visits and listen.',
      'Tell-show-do, an agreed stop signal you always honor, breaks, slow breathing, and help for sensitive teeth.',
      'A patient may refuse. Explain why and the risks, respect the choice, record a signed informed refusal, and offer again.',
      'Keep privacy every day: share only what care needs, no hallway talk, lock your screen, no photos on your phone.',
    ],
    words: [
      { term: 'tell-show-do', means: 'explaining a step, showing it, then doing it, to calm a fearful patient' },
      { term: 'stop signal', means: 'an agreed sign, such as a raised hand, that means stop at once' },
      { term: 'informed refusal', means: 'a patient declining care after being told the risks, recorded and signed' },
      { term: 'HIPAA', means: 'the U.S. law whose Privacy Rule protects patients\' health information' },
      { term: 'desensitizing agent', means: 'a paste or varnish that calms sensitive teeth' },
      { term: 'nitrous oxide', means: 'a gas breathed through a nose mask to ease anxiety; state rules vary' },
    ],
    homework: {
      deed: 'Write a calming script and a refusal note, and practice the script aloud',
      how: '1. Write a short script for a nervous patient: how you will name the fear, agree on a stop signal, and tell-show-do one step. 2. Read it aloud to a friend or family member, or record yourself on your phone, and ask whether it sounds calm and kind. 3. Write a sample informed refusal note for a made-up patient. Keep the script, the recording or their comments, and the note. Do not treat anyone.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'dh302-12',
    title: 'A complex patient and the medical consult',
    minutes: 14,
    goals: [
      'Recognize when a patient\'s health needs a word with the physician first',
      'Read blood pressure and A1c numbers against today\'s guidelines',
      'Draft a clear medical consult request for the dentist to sign',
    ],
    steps: [
      {
        say: "The last case of the unit is the hardest. A patient whose health could change the visit, and a letter to her doctor that says exactly what we need.",
        board: {
          title: 'DH 302 · Lesson 12: The complex patient',
          lines: [
            'When to ask the physician',
            'Blood pressure categories',
            'Diabetes and the A1c',
            'The consult request letter',
          ],
        },
      },
      { say: "Marcus plays Ruth Bennett, 64. Type 2 diabetes, last A1c 9.1 percent. A heart stent eight months ago. She takes aspirin, clopidogrel and metformin." },
      { say: "Her pressure today is 152 over 94, and again 150 over 92 after five minutes. She has not seen her own doctor in a year." },
      {
        say: "Know the categories. These are the AHA and ACC adult numbers, set in 2017 and kept in the 2025 update.",
        board: {
          title: 'Adult blood pressure (AHA)',
          lines: [
            'Normal: under 120 and under 80',
            'Elevated: 120–129 and under 80',
            'Stage 1: 130–139 or 80–89',
            'Stage 2: 140 or more, or 90 or more',
            'Crisis: over 180 and/or over 120',
          ],
        },
      },
      { say: "152 over 94 is stage 2. Many offices still go ahead with a cleaning at that level, with care, and urge her to see her doctor this week." },
      {
        check: {
          ask: "A patient's pressure is 134 over 78. Which category is that?",
          replies: ['Normal', 'Elevated', 'Stage 1', 'Stage 2'],
          right: 2,
          why: "A top number of 130 to 139 is stage 1, even with a normal bottom number. Only one of the two numbers has to be in the range.",
        },
      },
      { say: "Her A1c of 9.1 means poor control. High sugar and gum disease make each other worse, and treating her gums can help her sugar a little." },
      { say: "Book her in the morning, check she ate and took her metformin, keep juice at hand, and keep the visit short if she is tired." },
      {
        say: "When the history raises a question only her doctor can answer, the dentist sends a consult request. You often draft it.",
        board: {
          title: 'When to ask the physician',
          lines: [
            'A condition out of control: sugar, pressure',
            'A recent heart attack, stent or stroke',
            'Questions about blood thinners',
            'A new diagnosis, or a history that does not add up',
            'Planned care that is more than routine',
          ],
        },
      },
      { say: "Never ask the doctor to \"clear her for dental work\". Ask one specific question the doctor can answer, and say what care you plan." },
      {
        say: "A good consult letter is short. The doctor should be able to read it and answer in a minute.",
        board: {
          title: 'The consult request',
          lines: [
            'The patient: name and date of birth',
            'The planned care, in plain words',
            'What we know: medicines, today\'s numbers',
            'One or two specific questions',
            'How to reply; signed by the dentist',
          ],
        },
      },
      {
        check: {
          ask: "Which question is best in Mrs. Bennett's consult letter?",
          replies: [
            'Is she cleared for dental work?',
            'Please tell us everything about her heart.',
            'Should her aspirin and clopidogrel stay unchanged for scaling with some expected bleeding?',
            'Can she stop all her medicines for a week?',
          ],
          right: 2,
          why: "A specific question about her drugs and the planned care can be answered. \"Cleared\" means nothing exact, and stopping two platelet drugs after a stent can be dangerous.",
        },
      },
      { say: "One more patient you will meet often: a pregnant one. Cleanings and needed care are safe in pregnancy, and pregnancy gingivitis is common." },
      { say: "The middle three months are most comfortable. Late in pregnancy, tilt her left with a pillow under her right hip, so she does not feel faint." },
      {
        solve: {
          title: 'What an A1c means in sugar',
          prompt: "The American Diabetes Association turns an A1c into an estimated average glucose with `eAG = 28.7 × A1c − 46.7` (in mg/dL). Mrs. Bennett's A1c is 9.1. What is her estimated average glucose, in mg/dL? Round to a whole number.",
          answer: 214,
          tolerance: 1,
          unit: 'mg/dL',
          hints: ['First, 28.7 × 9.1.', '28.7 × 9.1 = 261.17. Then subtract 46.7.'],
          solution: "28.7 × 9.1 = 261.17. 261.17 − 46.7 = 214.47, so about 214 mg/dL on average, well above the usual target.",
          after: "About 214. A number she can picture helps a patient see why her doctor matters too.",
        },
      },
      {
        code: {
          title: 'Draft the consult request',
          kind: 'write',
          prompt: "Draft Mrs. Bennett's consult request to her physician in 60 to 160 words, for the dentist to sign. Include the planned care, her medicines and today's numbers, one or two specific questions, and how to reply.",
          starter: 'Dear Doctor,',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names her blood thinners', uses: 'clopidogrel|aspirin', flags: 'i' },
            { name: 'Gives her A1c', uses: 'A1c', flags: 'i' },
            { name: 'Gives today\'s blood pressure', uses: '\\d{3}/\\d{2,3}' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Says how to reply', uses: 'reply|respond|fax|call|phone|email|portal', flags: 'i' },
          ],
          hints: [
            'Open with who she is and the planned care: scaling and root planing over two visits.',
            'Then her medicines and numbers, then your questions with question marks, then how to reach the office.',
          ],
          solution: "Dear Dr. Ahmed,\n\nWe plan scaling and root planing for your patient Ruth Bennett, born 3/14/1961, over two visits. Some gum bleeding is expected. She reports a coronary stent eight months ago and takes aspirin, clopidogrel and metformin. Her last A1c was 9.1%. Her blood pressure today was 152/94 and 150/92 after rest.\n\nShould her aspirin and clopidogrel stay unchanged for this care? Is there anything about her heart or diabetes that should change how or when we treat her?\n\nPlease reply by fax or call our office at the number below. Thank you.\n\nDr. Lena Patel, DDS",
          review: "Look for the planned care in plain words, the drugs and real numbers, one or two specific questions (never \"is she cleared\"), and a clear way to reply.",
          after: "Specific, short and easy to answer. That is a letter a busy doctor will actually reply to.",
        },
      },
      {
        explain: {
          ask: "Explain why we ask the physician a specific question instead of asking whether a patient is \"cleared\" for dental work.",
          look: ['specific', 'question', 'planned', 'answer', 'decide'],
          model: "\"Cleared\" means nothing exact, so the answer tells us nothing. A specific question about the planned care, such as whether her blood thinners should stay as they are, can be answered by her doctor. The dentist still decides the dental care.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'AHA adult blood pressure: normal under 120/80; stage 1 from 130 or 80; stage 2 from 140 or 90; crisis over 180 and/or over 120.',
      'An A1c at or over 7 is above the usual target. Book morning visits, check food and medicine, and keep fast sugar near.',
      'Ask the physician a specific question, never "is she cleared". The letter is short, has numbers, and says how to reply.',
      'Care is safe in pregnancy. Late on, tilt her to the left with a pillow under her right hip.',
    ],
    words: [
      { term: 'medical consult', means: 'a written question from the dentist to a patient\'s physician' },
      { term: 'stage 2 hypertension', means: 'blood pressure of 140 or more on top, or 90 or more on the bottom' },
      { term: 'hypertensive crisis', means: 'blood pressure over 180 and/or over 120, which needs urgent care' },
      { term: 'eAG', means: 'estimated average glucose, worked out from the A1c' },
      { term: 'antiplatelet drug', means: 'a drug such as aspirin or clopidogrel that stops platelets clumping' },
      { term: 'pregnancy gingivitis', means: 'gum inflammation made worse by the hormones of pregnancy' },
    ],
    homework: {
      deed: 'Write a consult request letter for a made-up patient',
      how: '1. Invent a patient with one condition out of control (for example high blood pressure or high A1c) and one medicine that matters. 2. Write a consult request of 80 to 150 words: the planned care, the medicines and numbers, one or two specific questions, and how to reply. 3. Read it as if you were a busy doctor: could you answer it in a minute? Revise it once. Keep both drafts.',
    },
  },
  // ═══════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'dh302-13',
    title: 'Your project: plan a chairside handbook',
    minutes: 13,
    goals: [
      'Choose the four sections of a pocket chairside handbook and their sources',
      'Take a baseline self-test so you can measure what the project teaches you',
      'Write a plan with a scope, a schedule and the limits of the project',
    ],
    steps: [
      {
        say: "This last unit is yours. Over four lessons you will make one real thing and keep it: a pocket chairside handbook for a whole hygiene visit.",
        board: {
          title: 'DH 302 · Lesson 13: Plan your handbook',
          lines: [
            'The project: a four-page chairside handbook',
            'Plan it, write it, check it, show it',
            'Every fact with its source and date',
            'Today: the plan and a baseline',
          ],
        },
      },
      { say: "Clinics run on quick references: the emergency card on the wall, the instrument chart, the medication flags. Making one is how you learn it for good." },
      {
        say: "Your handbook has four sections, one for each part of this class. Each fits on one side of a page.",
        board: {
          title: 'The four sections',
          lines: [
            '1. The visit in order, and the four-line handoff',
            '2. Medication flags and who needs antibiotics',
            '3. Emergency first moves and the kit check',
            '4. Instruments, strokes and the finishing checklist',
          ],
        },
      },
      { say: "Know its limits. It is a study and reference tool, not an office protocol. In a clinic you follow that office's own written protocols." },
      { say: "Choose a format now: a document you can print, or a folded sheet of card. Four sides, readable without glasses at arm's length." },
      { say: "Choose a reader too: one classmate or friend who agrees to look it over in Lesson 15 and tell you where they got lost." },
      { say: "And it never leads you to treat anyone. You practice on paper, on models and in a supervised program, never on friends or family." },
      {
        say: "Every fact needs a source you could show a professor. Use the people who set the standards, and write down the date you checked.",
        board: {
          title: 'Sources to use',
          lines: [
            'ADHA and ADA: practice, ethics, CDT codes',
            'AHA: blood pressure, CPR, antibiotic guidance',
            'OSHA and CDC: sharps and infection control',
            'Your state dental board: scope of practice',
            'MedlinePlus or a drug reference: medicines',
          ],
        },
      },
      { say: "Avoid random blogs and social posts. If two sources disagree, use the newer one from the body that sets the rule, and note why." },
      {
        check: {
          ask: "Which source is best for whether a patient with a heart valve needs antibiotics before probing?",
          replies: [
            'A hygiene forum thread from 2009',
            'The American Heart Association\'s current guidance',
            'A patient\'s memory of a past dentist',
            'A social media video',
          ],
          right: 1,
          why: "The AHA writes that guidance and updated it in 2021. Old threads and memories may follow rules that have since changed.",
        },
      },
      {
        say: "Before you write, measure. Make a self-test of 20 questions from your notes, wait a day, and take it cold. That score is your baseline.",
        board: {
          title: 'The baseline self-test',
          lines: [
            '20 questions, five from each section',
            'Write the answers on a separate page',
            'Take it a day later, with no notes, timed',
            'Score it honestly; keep the page',
          ],
        },
      },
      { say: "In Lesson 15 you take the same test again. If the handbook did its job, the score climbs and you answer faster." },
      {
        say: "Plan the time: four sessions, one for each lesson's step. Small, steady sessions beat one long night.",
        board: {
          title: 'Your schedule',
          lines: [
            'Session 1: plan, sources, baseline (this lesson)',
            'Session 2: draft all four sections',
            'Session 3: check every fact, test, revise',
            'Session 4: finish, print or save, and show it',
          ],
        },
      },
      {
        check: {
          ask: "Which plan for the baseline test is most honest?",
          replies: [
            'Write the questions and take the test right away with notes open',
            'Take it a day later, with no notes, and score it strictly',
            'Skip it; the handbook will help anyway',
            'Only write questions you already know',
          ],
          right: 1,
          why: "A cold test a day later shows what you really remember. Open notes or easy questions give a number that cannot show any improvement.",
        },
      },
      {
        solve: {
          title: 'Your baseline score',
          prompt: "You take your 20-question self-test cold and get 13 right. What is your baseline score, in percent?",
          answer: 65,
          unit: '%',
          hints: ['Divide the right answers by the questions.', '13 ÷ 20 = 0.65. Multiply by 100.'],
          solution: "13 ÷ 20 = 0.65, and 0.65 × 100 = 65 percent.",
          after: "65 percent. Write it at the top of your plan, with the date and how long the test took.",
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: "Write your project plan in 50 to 120 words: the handbook's four sections, at least two sources you will use, your baseline score as a number, your four-session schedule, and one limit of the project.",
          starter: 'My handbook will',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Names a source body', uses: 'ADHA|ADA|AHA|OSHA|CDC|MedlinePlus|state (dental )?board' },
            { name: 'Gives the baseline as a number', uses: 'baseline', flags: 'i' },
            { name: 'Includes a percent or score', uses: '\\d+ ?%|\\d+ percent|\\d+ of 20|\\d+/20', flags: 'i' },
            { name: 'Names the emergency section', uses: 'emergenc', flags: 'i' },
            { name: 'States a limit', uses: 'not (an office )?protocol|never (to )?treat|not to treat|study tool|reference only', flags: 'i' },
          ],
          hints: [
            'List the four sections first, then your sources, then the baseline and the schedule.',
            'End with a limit, such as: "It is a study tool, not an office protocol, and I will never use it to treat anyone."',
          ],
          solution: "My handbook will have four one-page sections: the visit in order with the handoff, medication flags and antibiotic guidance, emergency first moves with the kit check, and instruments with the finishing checklist. My sources are the AHA, OSHA, the ADA's CDT and my state board. My baseline self-test score is 13 of 20, 65 percent, in 14 minutes. I will work in four sessions: plan, draft, check, finish. It is a study tool, not an office protocol, and I will never use it to treat anyone.",
          review: "Look for the four sections, real source bodies, a numeric baseline, a schedule, and a stated limit.",
          after: "That is a plan someone else could follow. Now go and write it.",
        },
      },
      {
        note: {
          prompt: "List the four sections of your handbook and, beside each, the one source you trust most for it.",
          example: "Visit and handoff: ADA CDT and ADHA. Medicines: AHA 2021 and MedlinePlus. Emergencies: AHA. Instruments: my course notes and the typodont.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a four-section chairside handbook: the visit, medications, emergencies, instruments.',
      'Every fact gets a source from the body that sets the rule, and the date you checked it.',
      'Take a 20-question self-test cold a day later as your baseline, and keep the score.',
      'It is a study tool, not an office protocol, and it never leads you to treat anyone.',
    ],
    words: [
      { term: 'quick reference', means: 'a short page made to be read fast during work' },
      { term: 'baseline', means: 'your starting score, kept to compare later scores with' },
      { term: 'primary source', means: 'the body that sets a rule, such as the AHA for its own guidance' },
      { term: 'scope', means: 'what a project will and will not include' },
      { term: 'protocol', means: 'an office\'s own written steps, which you follow at work' },
    ],
    homework: {
      deed: 'Plan your chairside handbook and take your baseline self-test',
      how: '1. Write your plan: the four sections, two or more sources for each, your four-session schedule and the project\'s limits. 2. Write 20 quiz questions from your notes, five a section, with answers on a separate page. 3. A day later, take the test with no notes and time it. 4. Write the score and time at the top of your plan. Keep both pages.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'dh302-14',
    title: 'Your project: write the four sections',
    minutes: 13,
    goals: [
      'Write each section as a quick reference: short lines, verbs first, numbers with units',
      'Draft the emergency section so the first move can be found in seconds',
      'Put a source and a date under every section',
    ],
    steps: [
      {
        say: "Today you write. A handbook is not an essay: it is read fast, under stress, by someone who already learned the material.",
        board: {
          title: 'DH 302 · Lesson 14: Write the sections',
          lines: [
            'How a quick reference is written',
            'The emergency section, first move first',
            'The other three sections',
            'A source and a date under each',
          ],
        },
      },
      {
        say: "These rules make a page you can read in two seconds. Check every line you write against them.",
        board: {
          title: 'Writing a quick reference',
          lines: [
            'One idea a line; start with the verb',
            'Numbers with units: 0.3 mg, 5 minutes, 30 to 2',
            'Bold the first move, not everything',
            'No paragraphs; white space is your friend',
            'Source and date at the foot',
          ],
        },
      },
      { say: "An example. Not \"Epinephrine should be considered in suspected anaphylaxis.\" Instead: \"Anaphylaxis: call 911. Epinephrine 0.3 mg, outer thigh.\"" },
      { say: "Lay the emergency section out the same way for every emergency: the signs, the first move, when to call 911, what comes next." },
      {
        say: "Here is one block as it should look. Copy the shape, not the words, for each of the others.",
        board: {
          title: 'One emergency block',
          lines: [
            'CHEST PAIN: stop, sit up, oxygen if needed',
            'Angina: own nitro 0.4 mg under the tongue',
            'Not better in 5 min: call 911',
            'Heart attack signs: aspirin 162–325 mg chewed, no allergy',
          ],
        },
      },
      {
        check: {
          ask: "Which line is written best for the handbook?",
          replies: [
            'It is generally advisable to consider placing the patient upright.',
            'Faint: lay flat, raise the legs, oxygen; 911 if not better soon',
            'Fainting can happen for many reasons and should be handled carefully.',
            'See your notes on fainting.',
          ],
          right: 1,
          why: "It names the emergency, starts with the verbs, and says when to escalate. The others are slow to read or send you somewhere else.",
        },
      },
      {
        say: "The medication page has its own shape: the four questions at the top, then short lists you can scan.",
        board: {
          title: 'The medication page',
          lines: [
            'Ask: what for, bleeding, mouth, today?',
            'Bleeding: warfarin (INR), apixaban, clopidogrel',
            'Mouth: dry-mouth drugs; amlodipine, phenytoin',
            'Antibiotics first: AHA 2021 highest-risk list',
            'Never tell a patient to stop a drug',
          ],
        },
      },
      { say: "For the visit section, write the order in six steps and the four-line handoff with its blanks, ready to fill in at the chair." },
      { say: "For instruments, a small table: Gracey pairs and their areas, the three strokes, and the finishing checklist: air, light, explorer." },
      { say: "Dates matter. CDT codes change each year, and guidance is revised. Under each section write \"Checked\" and the date, with the source." },
      {
        check: {
          ask: "Why put a date under each section?",
          replies: [
            'It looks more professional',
            'Codes and guidance change, so a reader knows when to check again',
            'Dates are required by law on every page',
            'To show how long it took',
          ],
          right: 1,
          why: "CDT codes update yearly and bodies like the AHA revise guidance. A date tells you, or anyone you show it to, how current each fact is.",
        },
      },
      { say: "Write the first draft fast and whole. You will check every fact in Lesson 15, so do not stop to polish one line for an hour." },
      { say: "Keep it to four pages. If a section spills over, cut words, not facts. A handbook nobody can read quickly is just a textbook." },
      { say: "Use any tool you like: a document, a slide, or a folded sheet of paper with a fine pen. What matters is that you can read it fast." },
      {
        code: {
          title: 'Draft your emergency section',
          kind: 'write',
          prompt: "Draft the emergency section in 60 to 150 words as quick-reference lines: the same start for every emergency, then chest pain, anaphylaxis and a faint, each with its first move and when to call 911.",
          starter: 'Emergencies',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Says when to call 911', count: '911', min: 2 },
            { name: 'Gives the epinephrine dose with its unit', uses: '0\\.3 ?mg', flags: 'i' },
            { name: 'Covers chest pain', uses: 'chest pain|angina', flags: 'i' },
            { name: 'Covers a faint', uses: 'faint|syncope', flags: 'i' },
            { name: 'No slow, hedging phrases', lacks: 'should be considered|it is advisable|generally|in cases of', flags: 'i' },
          ],
          hints: [
            'Start with the shared steps: stop, call for help, position, check airway, breathing, circulation.',
            'Then one block each, like: "Anaphylaxis: call 911. Epinephrine 0.3 mg into the outer thigh. Repeat in 5 to 15 minutes if no better."',
          ],
          solution: "Emergencies\n\nEvery time: stop, clear the mouth, call for help. Kit and AED to the chair. Position. Check airway, breathing, circulation. In doubt, call 911.\n\nChest pain: sit up. Oxygen if needed. Angina: own nitro 0.4 mg under the tongue. Not better in 5 minutes: call 911.\n\nAnaphylaxis: call 911. Epinephrine 0.3 mg into the outer thigh. Repeat in 5 to 15 minutes if no better.\n\nFaint: lay flat, raise the legs, loosen tight clothing, oxygen. Not awake in a minute: call 911.\n\nChecked against AHA guidance, December 2026.",
          review: "Look for the shared start, one short block each with the first move and when to call 911, doses with units, and a source and date.",
          after: "Fast to read, with the first move first. That is the heart of your handbook.",
        },
      },
      {
        lab: {
          title: 'Checking the instrument chart against the tray',
          at: 2,
          intro: "Come to the instrument tray. Linh has a full set of Graceys out. Check your instrument section against the real thing.",
          steps: [
            { do: 'Read your chart line for the 11/12', see: "Your chart says \"11/12: back teeth, mesial.\" Linh holds up the 11/12, and its bend matches the mesial of a molar on the typodont." },
            {
              do: 'Check the 13/14 line',
              ask: "Your draft says \"13/14: front teeth.\" Is it right?",
              replies: ['Yes, it is right', 'No: 13/14 is for back teeth, distal', 'No: 13/14 is for pockets only'],
              right: 1,
              why: "The 13/14 pair is made for the distal surfaces of back teeth. A wrong line in a handbook teaches the mistake every time you read it.",
            },
            { do: 'Add the finishing checklist', see: "You add three words under the chart: air, light, explorer. Linh says the hygienists here have the same three on their own wall card." },
          ],
          after: "Check your words against the real instruments. A handbook is only as good as its least careful line.",
        },
      },
      {
        explain: {
          ask: "Explain how a line in a quick reference differs from a sentence in an essay, with an example of each.",
          look: ['short', 'verb', 'number', 'first', 'fast'],
          model: "An essay sentence explains and connects ideas, like \"Anaphylaxis is a severe allergic reaction that requires prompt epinephrine.\" A quick-reference line is short, starts with the action and gives the number: \"Anaphylaxis: call 911, epinephrine 0.3 mg thigh.\" It is made to be read fast.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A quick reference has one idea a line, starts with the verb, gives numbers with units, and leaves white space.',
      'Lay out every emergency the same way: signs, first move, when to call 911, what comes next.',
      'The other sections: the visit and handoff, the medication flags, the instrument chart and finishing checklist.',
      'Put a source and a date under every section, and keep the whole handbook to four pages.',
    ],
    words: [
      { term: 'action line', means: 'a quick-reference line that starts with what to do' },
      { term: 'white space', means: 'empty space on a page that makes it faster to read' },
      { term: 'escalate', means: 'call for more help, such as 911, when a situation gets worse' },
      { term: 'syncope', means: 'fainting: a brief loss of consciousness from too little blood to the brain' },
      { term: 'revision date', means: 'the date a page was last checked against its sources' },
    ],
    homework: {
      deed: 'Draft all four sections of your chairside handbook',
      how: '1. Write the four sections, one page each, in quick-reference lines: the visit and handoff, medication flags, emergencies, instruments and finishing. 2. Put each fact\'s source and the date you checked it at the foot of each page. 3. Read each page in under 30 seconds; cut words until you can. Save the draft as a document or keep the paper pages.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'dh302-15',
    title: 'Your project: check it, test it, improve it',
    minutes: 13,
    goals: [
      'Fact-check every line of the handbook against its source',
      'Test the handbook three ways: a retake, a lookup race and a reader',
      'Keep a change log of what you fixed and why',
    ],
    steps: [
      {
        say: "Your draft is written. Today you try to break it. Every handbook has mistakes in its first draft, and finding them is the real work.",
        board: {
          title: 'DH 302 · Lesson 15: Check and improve',
          lines: [
            'Fact-check every line',
            'Three tests: retake, lookup race, reader',
            'Fix it and keep a change log',
            'Measure what improved',
          ],
        },
      },
      {
        say: "Go line by line with your sources open beside you. Slow is fine. This is the step most people skip.",
        board: {
          title: 'Fact-check a line',
          lines: [
            'Find its source and read the source\'s own words',
            'Does your line say the same thing?',
            'Are the numbers and units exactly right?',
            'Is the source current? Write the date',
          ],
        },
      },
      { say: "An example. An old draft says \"call 911 after three nitro doses.\" Current guidance says call 911 if not better 5 minutes after the first." },
      { say: "That one line could cost a life in a real office. Fix it, and write in your change log what you changed and which source told you." },
      { say: "Check the medicine page the same way. Look each drug up again in MedlinePlus, and make sure the bleeding drugs are all listed under bleeding." },
      { say: "Watch for units. 0.3 mg and 0.3 mL are only the same at one strength. Write the unit the source uses, every time." },
      {
        check: {
          ask: "Two sources disagree on a fact in your medication page. What do you do?",
          replies: [
            'Pick the one you like better',
            'Use the newer guidance from the body that sets the rule, and note why',
            'Leave the line out without saying anything',
            'Average the two numbers',
          ],
          right: 1,
          why: "The body that writes the guidance, in its newest version, wins. Note the choice in your change log so a reader can see your reasoning.",
        },
      },
      {
        say: "Then test the handbook three ways. Each one shows a different kind of weakness.",
        board: {
          title: 'Three tests',
          lines: [
            'Retake: your 20-question self-test, cold, timed',
            'Lookup race: a scenario is called; find the first move',
            'Aim: under 10 seconds for any emergency',
            'Reader: a friend reads a page and says it back',
          ],
        },
      },
      { say: "For the lookup race, ask a friend to call out \"Anaphylaxis!\" or \"Chest pain!\" at random and time how long you take to point at the first move." },
      { say: "If one takes 25 seconds, the page is the problem, not you. Move it, put the first move in bold, or cut the words around it." },
      {
        check: {
          ask: "In the lookup race, finding the faint block takes you 25 seconds. What is the best fix?",
          replies: [
            'Practice reading faster',
            'Make the faint block easier to find: a clear heading, the first move in bold, fewer words',
            'Remove the faint block',
            'Accept it; 25 seconds is fine',
          ],
          right: 1,
          why: "A reference should do the work for you under stress. A clear heading and a bold first move fix the page, not the reader.",
        },
      },
      { say: "Do the retake first, a day after your last look at the handbook, with no notes. Then compare it with your baseline: the same 20 questions." },
      { say: "For the reader test, your friend only reads; they do not need to know dentistry. If they cannot say back what a line means, it is unclear." },
      {
        say: "Keep a change log. It turns a messy draft into evidence of careful work you can show later.",
        board: {
          title: 'A change log',
          lines: [
            'Date · the line before · the line after',
            'Why: the source, the test or the reader',
            'Example: nitro line fixed to AHA guidance',
          ],
        },
      },
      {
        solve: {
          title: 'How much did you improve?',
          prompt: "Your baseline self-test was 13 of 20. After making the handbook you retake it cold and score 18 of 20. By how many percentage points did your score rise?",
          answer: 25,
          unit: 'points',
          hints: ['Turn each into a percent: 13 ÷ 20 and 18 ÷ 20.', '65 percent to 90 percent. Subtract.'],
          solution: "13 ÷ 20 = 65%. 18 ÷ 20 = 90%. 90 − 65 = 25 percentage points.",
          after: "Twenty-five points. That is a real number you can put in your portfolio.",
        },
      },
      {
        lab: {
          title: 'The handbook in a mock visit',
          at: 1,
          intro: "Come to the chair. Marcus will play a patient, and Linh will throw surprises at you. Use only your handbook.",
          steps: [
            {
              do: 'Read his new medication',
              ask: "He says he started apixaban. Your medication page should send you to which question first?",
              replies: ['Does it change bleeding?', 'Does it dry the mouth?', 'Does it grow the gums?'],
              right: 0,
              why: "Apixaban is a blood thinner. Your page should put it under bleeding, with the line: never tell a patient to stop it.",
            },
            { do: 'Answer a surprise faint', see: "Linh calls, \"He's fainted!\" You find the faint block in four seconds and say the moves: lay him flat, raise the legs, oxygen." },
            { do: 'Note what slowed you', see: "Finding the handoff took too long, so you write in your change log: move the handoff to the top of page one." },
          ],
          record: "In your own words: what did the mock visit show you about your handbook, and what will you change?",
          after: "A tool tested under pressure is a tool you can trust. Make the change tonight.",
        },
      },
      {
        note: {
          prompt: "Write three entries for your change log: the line before, the line after, and why you changed it.",
          example: "Nitro line: \"call 911 after 3 doses\" → \"call 911 if not better 5 min after the first\" (AHA). Faint: bold the first move (lookup race).",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fact-check every line against its source: the same meaning, the exact numbers and units, and a current date.',
      'When sources disagree, use the newest guidance from the body that sets the rule, and say why.',
      'Test three ways: a cold retake, a lookup race under 10 seconds, and a reader who says it back.',
      'Keep a change log of each fix and its reason. Your score change is evidence of what the project taught you.',
    ],
    words: [
      { term: 'fact-check', means: 'comparing a line with its source to be sure it is right' },
      { term: 'change log', means: 'a dated list of what changed, from what, to what, and why' },
      { term: 'lookup race', means: 'timing how fast you find an answer in a reference' },
      { term: 'percentage point', means: 'the plain difference between two percents, such as 65 to 90 is 25 points' },
      { term: 'usability', means: 'how easily someone can use a page or tool to do a task' },
    ],
    homework: {
      deed: 'Fact-check your handbook, run the three tests and revise it',
      how: '1. Check every line against its source and fix what is wrong; write each fix in a change log. 2. Retake your 20-question self-test cold, timed, and score it. 3. Ask a friend to call six scenarios at random and time your lookups; fix any over 10 seconds. 4. Ask the friend to read one page and say it back; clear up any line they could not. Keep the change log and both scores.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'dh302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the handbook as a dated version you can print and keep',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Map your next steps toward a U.S. hygiene license',
    ],
    steps: [
      {
        say: "The last lesson. You finish the handbook, learn to show it, and look at the road from this room to your own license.",
        board: {
          title: 'DH 302 · Lesson 16: Finish and show it',
          lines: [
            'Finish: a dated version 1.0',
            'Show it: portfolio, résumé, interview',
            'The road to a license',
            'What to learn next',
          ],
        },
      },
      {
        say: "Finishing is its own step. A handbook with no version and no date is a draft forever.",
        board: {
          title: 'Finish it',
          lines: [
            'A last read of every line, aloud',
            'Title, your name, version 1.0 and the date',
            'Sources listed on the back page',
            'Print it or save it as a PDF; keep a copy',
          ],
        },
      },
      { say: "Plan to review it once a year. CDT codes change every January, and guidance is revised. A version 1.1 is a sign of a careful clinician." },
      {
        say: "Now show it. A portfolio page tells the story in five short parts, and an employer can read it in a minute.",
        board: {
          title: 'A portfolio page',
          lines: [
            'The problem: what you wanted to master',
            'What you made: the four-section handbook',
            'How you checked it: sources, three tests',
            'The result: your scores, before and after',
            'What you learned, and what you would change',
          ],
        },
      },
      { say: "Put the numbers in. \"Raised my self-test from 65 to 90 percent\" says more than \"learned a lot\". Add one photo of a page." },
      {
        check: {
          ask: "Which résumé line is strongest?",
          replies: [
            'Worked on a handbook project',
            'Built a sourced chairside reference, checked against AHA; self-test up from 65% to 90%',
            'Very passionate about dental hygiene',
            'Made some notes for class',
          ],
          right: 1,
          why: "It says what you made, how you made sure it was right, and a measured result. The others give an employer nothing to check.",
        },
      },
      { say: "In an interview, tell it as a short story: the situation, the task, what you did, and the result. That shape is called STAR." },
      { say: "Have one honest failure ready: \"My first draft said call 911 after three nitro doses. Checking the AHA showed that was wrong, so I fixed it.\"" },
      { say: "Interviewers love that answer. It shows you check your work against the source, which is exactly what keeps patients safe." },
      {
        say: "Here is the road from this classroom to your own chair in the U.S. The details differ by state, so check yours.",
        board: {
          title: 'The road to a license (U.S.)',
          lines: [
            'Graduate from a CODA-accredited hygiene program',
            'Pass the National Board (NBDHE)',
            'Pass a clinical exam your state accepts',
            'Apply to your state board; many add a law exam',
            'Keep BLS current; renew with continuing education',
          ],
        },
      },
      { say: "Many states also certify hygienists for local anesthesia and nitrous oxide, after their own courses. Ask your program which your state allows." },
      {
        check: {
          ask: "Which comes before you can practice as a licensed hygienist in a U.S. state?",
          replies: [
            'Only the National Board exam',
            'A state license, after school, the national board and a clinical exam the state accepts',
            'A job offer from a dentist',
            'This handbook',
          ],
          right: 1,
          why: "The state board issues the license once you have finished an accredited program and passed the national and clinical exams it requires. A job comes after.",
        },
      },
      { say: "Most programs now start you on board review in the last year. Your handbook and your self-test questions are a head start on it." },
      { say: "What to learn next: board review, your state's laws, and the clinical hours in your program. Your handbook is your first review sheet." },
      {
        solve: {
          title: 'A board review plan',
          prompt: "You plan board review for 8 weeks, 5 sessions a week, 75 minutes a session. How many hours of review is that in all?",
          answer: 50,
          unit: 'hours',
          hints: ['Sessions: 8 × 5 = 40.', '40 × 75 minutes = 3,000 minutes. Divide by 60.'],
          solution: "8 × 5 = 40 sessions. 40 × 75 = 3,000 minutes. 3,000 ÷ 60 = 50 hours.",
          after: "Fifty hours, in pieces you can keep up. Put the sessions in your calendar tonight.",
        },
      },
      {
        code: {
          title: 'Your résumé line and interview story',
          kind: 'write',
          prompt: "Write a résumé line for the handbook, then a short interview answer in STAR form (situation, task, action, result). 50 to 140 words in all, with your real or expected scores and at least one source you checked against.",
          starter: 'Résumé:',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Names the handbook', uses: 'handbook|reference', flags: 'i' },
            { name: 'Gives a measured result', uses: '\\d+ ?%|\\d+ percent', flags: 'i' },
            { name: 'Names a source you checked', uses: 'AHA|OSHA|ADA|ADHA|CDC' },
            { name: 'Says what you learned', uses: 'learn', flags: 'i' },
          ],
          hints: [
            'Résumé: what you built, how you checked it, the result with numbers.',
            'Interview: the situation (needed to master clinic safety), the task, what you did (built and tested it), the result (65 to 90 percent), and what you learned.',
          ],
          solution: "Résumé: Built a four-section chairside reference for dental hygiene visits, fact-checked against AHA, OSHA and ADA guidance; raised my self-test score from 65% to 90%.\n\nInterview: In my clinical course I needed to know emergencies, medications and instruments cold. I built a pocket handbook, sourced every line and tested it three ways. A check against the AHA showed my nitroglycerin line was out of date, so I fixed it. My self-test rose from 65% to 90%. I learned to check my work against the source every time.",
          review: "Look for a résumé line with what was made, how it was checked and a number, and a STAR story with an honest fix and a lesson learned.",
          after: "That is a story an employer remembers. Practice it aloud until it takes under a minute.",
        },
      },
      {
        lab: {
          title: 'Showing the handbook at the clinic',
          at: 0,
          intro: "Come to the demonstration table. Linh has asked to see your handbook. Show it to her as you would to an employer.",
          steps: [
            { do: 'Hand it over open at page one', see: "Linh reads the visit page and the handoff in a few seconds and nods at the date and version on the cover." },
            {
              do: 'Answer her question',
              ask: "She asks, \"How do you know it's right?\" What is your best answer?",
              replies: [
                'Because I worked hard on it',
                'Every line is checked against its source and dated, then tested with a lookup race',
                'Because the professor said so',
              ],
              right: 1,
              why: "Sources, dates and tests are evidence. Effort and someone else's word are not. That answer is the one that wins trust in a clinic.",
            },
            { do: 'Tell her what comes next', see: "You say you will review it every January and use it for board review. Linh asks if she can copy your emergency page for the new staff." },
          ],
          after: "That is the finish. You made something real, checked it, and can show it. Well done.",
        },
      },
      {
        explain: {
          ask: "Explain in your own words what this project showed you about working safely as a hygienist.",
          look: ['source', 'check', 'emergency', 'test', 'patient'],
          model: "Writing and testing the handbook showed me that safety comes from checking. I found a line that was out of date only because I checked it against its source. In a real clinic I will follow the office protocol, keep my BLS current, and check my work so my patients are safe.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish the handbook as a dated version with its sources, print or save it, and review it every year.',
      'Show it with a portfolio page, a résumé line with a number, and a STAR story with an honest fix.',
      'U.S. path: a CODA-accredited program, the NBDHE, a clinical exam your state accepts, then the state license. Check your state.',
      'Keep learning: board review, your state\'s laws, BLS, and continuing education to renew your license.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work with short notes, shown to employers or schools' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'version', means: 'a numbered, dated finished state of a document' },
      { term: 'clinical exam', means: 'a hands-on licensing exam that tests patient care skills' },
      { term: 'jurisprudence exam', means: 'a test of a state\'s dental laws, required by many states' },
    ],
    homework: {
      deed: 'Finish your handbook and write your portfolio page and résumé line',
      how: '1. Give the handbook a title, your name, version 1.0 and the date; list its sources on the back; print it or save it as a PDF. 2. Write a one-page portfolio entry: the problem, what you made, how you checked it, your before and after scores, what you learned. 3. Write your résumé line and practice your STAR story aloud until it takes under a minute. 4. Look up your state dental board\'s license steps and add them to your plan. Keep all of it together.',
    },
  },
];

// ═════════════════════════════════════════════════════════════════════ EXAM
export const EXAM = [
  {
    ask: 'You need to clean calculus from the distal surface of a lower back tooth. Which instrument is the best match?',
    replies: ['Gracey 13/14', 'Gracey 11/12', 'Gracey 1/2', 'An explorer'],
    right: 0,
    why: 'The 13/14 is made for the distal surfaces of back teeth. The 11/12 is for the mesial, the 1/2 is for front teeth, and the explorer only feels for calculus.',
  },
  {
    ask: 'What is the main job of the fulcrum?',
    replies: [
      'To steady the hand and control pressure',
      'To hold the mirror',
      'To retract the cheek',
      'To measure the pocket',
    ],
    right: 0,
    why: 'The ring finger rests on a stable tooth near the work. That steadies the instrument, controls pressure and keeps a slip from hurting the patient.',
  },
  {
    ask: 'A right-handed hygienist works on a patient whose head is at 12 o\'clock. Where does she usually sit?',
    replies: [
      'At 3 o\'clock, facing across',
      'Between about 8 and 1 o\'clock, beside and behind his head',
      'At 6 o\'clock, at his feet',
      'Standing at 5 o\'clock',
    ],
    right: 1,
    why: 'Working behind and beside the head gives a direct view and keeps your wrists straight. A left-handed hygienist mirrors that zone.',
  },
  {
    ask: 'How should a curette face be placed when you insert it under the gum?',
    replies: [
      'At 90 degrees to the tooth',
      'Pointed at the bone',
      'Tip down like a needle',
      'Flat against the tooth, near 0 degrees',
    ],
    right: 3,
    why: 'Inserting closed against the root avoids catching the gum. You open to the working angle of 45 to 90 degrees only once the blade is in place.',
  },
  {
    ask: 'Which choice is best for a patient with a dental implant during ultrasonic scaling?',
    replies: [
      'A standard metal tip',
      'A plastic or implant-safe tip',
      'No water',
      'The sharpest tip available',
    ],
    right: 1,
    why: 'Metal tips scratch an implant\'s surface, which helps plaque stick. A plastic or implant-safe tip cleans without scratching.',
  },
  {
    ask: 'Why is polishing done selectively and not on every tooth?',
    replies: [
      'It treats gum disease',
      'It removes plaque better than brushing',
      'It is needed to remove calculus',
      'It removes stain only, and it can wear roots and scratch fillings',
    ],
    right: 3,
    why: 'Polishing is cosmetic, for stain. It does not treat gum disease and it can wear exposed roots and scratch restorations, so use it where it is needed.',
  },
  {
    ask: 'You count 41 beats in 30 seconds. What is the pulse?',
    replies: ['41 beats a minute', '71 beats a minute', '82 beats a minute', '20 beats a minute'],
    right: 2,
    why: '30 seconds is half a minute, so double the count: 41 × 2 = 82 beats a minute, which is normal.',
  },
  {
    ask: 'A patient\'s blood pressure is 188/116 and stays there after five minutes of rest. Before an elective cleaning, what is the best step?',
    replies: [
      'Continue as normal',
      'Give the patient a sedative',
      'Shorten the visit and continue',
      'Hold elective treatment and tell the dentist',
    ],
    right: 3,
    why: 'A reading that high is a risk for a stroke or heart attack. Many offices defer elective care at 180/110 or above, tell the dentist and send the patient for medical follow-up.',
  },
  {
    ask: 'A diabetic patient is shaking, sweating and confused but can swallow. What is the first response?',
    replies: [
      'Give insulin',
      'Lay him back and wait',
      'Give about 15 g of fast sugar, like juice, and recheck in 15 minutes',
      'Continue the cleaning',
    ],
    right: 2,
    why: 'Those signs fit low blood sugar. Fast sugar by mouth treats it if he is awake. If he becomes unresponsive, call 911.',
  },
  {
    ask: 'Which statement about becoming a licensed hygienist in the U.S. is correct?',
    replies: [
      'One national exam gives a license everywhere',
      'A license never has to be renewed',
      'Each state issues the license and sets what a hygienist may do',
      'Employers set the scope of practice',
    ],
    right: 2,
    why: 'The national board is one step. The state board issues the license, sets the scope of practice and requires renewal, often with continuing education.',
  },
  {
    ask: 'As you curette around a line angle, the toe of the blade starts to lift off the tooth. What keeps it adapted?',
    replies: [
      'Rolling the handle a little as you go',
      'Pressing harder',
      'Opening the blade past 90 degrees',
      'Switching to a sickle scaler',
    ],
    right: 0,
    why: 'Rolling the handle between the fingers keeps the toe third on the tooth as the surface turns. Pressing harder or a wider angle only cuts the gum.',
  },
  {
    ask: 'Your explorer catches a smooth, slightly raised ledge below the gum after scaling. What is it most likely?',
    replies: ['A furcation', 'Burnished calculus', 'Healthy cementum', 'A crown margin'],
    right: 1,
    why: 'A smooth ledge left after scaling is a sign of burnished calculus: the top was shaved off by a dull or light stroke. Sharpen and remove it with short, firm strokes.',
  },
  {
    ask: 'Which patient does the 2021 American Heart Association guidance say should take antibiotics before probing and scaling?',
    replies: [
      'A knee replacement last year',
      'High blood pressure on medication',
      'A prosthetic heart valve',
      'Type 2 diabetes',
    ],
    right: 2,
    why: 'Prosthetic valves are among the highest-risk heart conditions on the AHA list. Joint replacements usually do not need it (ADA 2015), nor do high blood pressure or diabetes.',
  },
  {
    ask: 'A patient with angina takes one nitroglycerin under the tongue for chest pain. Five minutes later the pain is no better. What next?',
    replies: [
      'Wait 20 minutes more',
      'Finish the cleaning quickly',
      'Give glucose',
      'Call 911',
    ],
    right: 3,
    why: 'Pain not better five minutes after the first dose may be a heart attack. Call 911 at once; the team follows the dentist on aspirin and more nitroglycerin.',
  },
  {
    ask: 'Hives, a swelling lip and wheezing appear minutes after a rinse. For an adult, what is the first drug?',
    replies: [
      'Epinephrine 0.3 mg into the outer thigh',
      'An antihistamine tablet',
      'Nitroglycerin 0.4 mg',
      'Albuterol, then wait',
    ],
    right: 0,
    why: 'That is anaphylaxis. Epinephrine into the muscle is first, with 911 called at once, and it may be repeated in 5 to 15 minutes. Antihistamines are too slow.',
  },
  {
    ask: 'A patient has gingivitis, no bone loss, and receives a routine cleaning. Which ADA CDT code fits the cleaning?',
    replies: ['D4341', 'D1110', 'D4910', 'D4342'],
    right: 1,
    why: 'D1110 is the adult prophylaxis. D4341 and D4342 are scaling and root planing for periodontitis, and D4910 is periodontal maintenance after it.',
  },
  {
    ask: 'A used needle sticks you while you clear the tray. What do you do first?',
    replies: [
      'Squeeze the wound and apply bleach',
      'Finish the day and report it tomorrow',
      'Wash with soap and water and report it at once',
      'Change gloves and continue',
    ],
    right: 2,
    why: 'Wash with soap and water and report right away, so testing and any needed medicine can start within hours. Squeezing or bleach does not help.',
  },
  {
    ask: 'A patient refuses bitewing X-rays after you explain why they are due. What is the right response?',
    replies: [
      'Take them anyway because they are due',
      'Refuse to continue the cleaning',
      'Leave it out of the chart to avoid conflict',
      'Explain the risks, respect the choice, and record a signed informed refusal',
    ],
    right: 3,
    why: 'Adults may refuse care. You make sure the refusal is informed, document it with her signature, and offer again at the next visit.',
  },
  {
    ask: 'Which question is best in a medical consult request to a patient\'s physician?',
    replies: [
      'Is she cleared for dental work?',
      'Should her aspirin and clopidogrel stay unchanged for scaling with some expected bleeding?',
      'Can she stop all medicines for a week?',
      'Please send her whole history.',
    ],
    right: 1,
    why: 'A specific question about the planned care can be answered. "Cleared" means nothing exact, and stopping platelet drugs after a stent can be dangerous.',
  },
  {
    ask: 'You are writing a chairside quick reference. Two sources disagree about a fact. What should the page use?',
    replies: [
      'The newest guidance from the body that sets the rule, with the date',
      'Whichever source is shorter',
      'Both, side by side, with no comment',
      'Neither; leave it out silently',
    ],
    right: 0,
    why: 'The body that writes the rule, in its current version, is the source to follow. A date and a note on why tell a reader when to check it again.',
  },
];
