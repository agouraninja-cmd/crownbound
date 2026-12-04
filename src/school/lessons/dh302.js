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
              see: 'You rest your ring finger on a lower premolar near the work. Your hand feels steady, and your pressure is light. A slip would land on your own finger, not his gum.',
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
        say: 'There are two basic jobs. Which one the patient needs depends on the gums you charted last class.',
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
            'II: mild disease, well controlled (diet-controlled diabetes)',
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
              see: 'You use your fingertips on his wrist and count 36 beats in 30 seconds. Doubled, that is 72 a minute, steady and regular. You chart it.',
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
];
