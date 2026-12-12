// SMED 301 — Medical Care of the Athlete. Professor Priya Raghunathan, the
// Treatment Room (the Training Hall, Laurelcrest). The pre-participation exam
// and cardiac screening, sudden cardiac arrest and exertional heat stroke seen
// as medicine, drugs, doping and supplements, and the female and young
// athlete. Its stations: 0 the demonstration table, 1 the treatment tables
// (Bea, the practice patient), 2 the taping bench (Marcus). Needs SMED 201 and
// ANAT 202. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'smed301-1',
    title: 'Pre-participation exams and cardiac screening',
    minutes: 13,
    goals: [
      'Say what a pre-participation exam is for, and what it cannot do',
      'Name the parts of the heart screen and the red flags in each',
      'Explain why screening with an ECG is debated, using false positives',
    ],
    steps: [
      {
        say: 'Welcome back. Today is about the exam that comes before the first practice, and one question: how do we find the athlete whose heart is at risk?',
        board: {
          title: 'SMED 301 · Lesson 1: The pre-participation exam',
          lines: [
            'What the exam is for',
            'The heart screen: history, family, exam',
            'Clearing, and not clearing',
            'The ECG debate, with numbers',
          ],
        },
      },
      {
        say: 'A pre-participation physical evaluation, the PPE, is a check before a season. It looks for conditions that sport could make dangerous.',
        board: {
          title: 'The PPE',
          lines: [
            'Aim: find what could be dangerous or limit play',
            'Best about 6 weeks before the season',
            'Two parts: a health history, then a physical exam',
            'It is not a full checkup and it cannot find everything',
            'States and schools differ on how often; check yours',
          ],
        },
      },
      { say: 'Notice the last words: it cannot find everything. A normal PPE lowers risk. It does not erase it, and you must say so honestly.' },
      { say: 'The history matters most. The athlete\'s own answers and the family history are where most findings begin.' },
      {
        say: 'Most problems are found by questions, not machines. The heart screen starts with what the athlete and the family can tell you.',
        board: {
          title: 'The 14-point heart screen: history',
          lines: [
            'ABOUT YOU (7): chest pain or pressure with exercise;',
            '  fainting with no clear cause; unexplained breathlessness,',
            '  fatigue or palpitations; a known murmur; high blood',
            '  pressure; ever told to stop sport; heart tests ordered',
          ],
        },
      },
      {
        say: 'Family history is three questions. A relative who died of heart disease before 50. One disabled by it before 50. And inherited heart conditions.',
        board: {
          title: 'Family history, and the physical exam',
          lines: [
            'FAMILY (3): death or disability from heart disease under 50;',
            '  known cardiomyopathy, long QT, Marfan syndrome, arrhythmia',
            'EXAM (4): listen for a murmur lying and standing;',
            '  feel femoral pulses; look for signs of Marfan; blood pressure',
          ],
        },
      },
      {
        check: {
          ask: 'A 16-year-old swimmer says she fainted twice while swimming laps last summer. She feels fine now. What does the screen do with that answer?',
          replies: [
            'Ignores it, since she feels fine now',
            'Treats it as a red flag and sends her for a heart evaluation before clearance',
            'Clears her but tells her to swim in a shallow lane',
          ],
          right: 1,
          why: 'Fainting during exercise with no clear cause is a red flag for a heart rhythm problem. She needs a heart evaluation before she is cleared.',
        },
      },
      {
        lab: {
          title: 'Screening Bea',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a new recruit for her PPE. You are going to run the heart part of it.',
          steps: [
            {
              do: 'Ask the history questions',
              see: 'Bea says no chest pain, no fainting. Then she adds, a little surprised to be asked: "My uncle died suddenly at 38. They said it was his heart."',
            },
            {
              do: 'Decide what that answer means',
              ask: 'What does the uncle\'s sudden death at 38 do to the screen?',
              replies: [
                'Nothing, since an uncle is not a parent',
                'It is a positive family history, so she needs evaluation first',
                'It means she may not play any sport ever',
              ],
              right: 1,
              why: 'A relative who died of heart disease before 50 is a positive family answer. It does not end her sports, but it means a heart evaluation before clearance.',
            },
            {
              do: 'Take her blood pressure and pulse, then listen to her heart',
              see: 'Blood pressure 112/68 and a resting pulse of 58. You hear a clean, regular beat with no murmur, standing or lying. Her femoral pulses match her wrist pulses.',
            },
            {
              do: 'Read her pulse of 58',
              ask: 'A fit athlete\'s resting pulse is 58. What does it mean?',
              replies: [
                'A dangerous heart problem',
                'Usually a normal sign of a well-trained heart',
                'That she needs an immediate ECG',
              ],
              right: 1,
              why: 'Endurance training slows the resting rate, and 58 is common in fit athletes. It is the history and the exam, not the slow rate alone, that raise concern.',
            },
            {
              do: 'Choose the clearance',
              see: 'You mark her not cleared pending evaluation: she sees a physician, who may order an ECG and an echocardiogram. She is not banned. She is checked, so that she can play safely.',
            },
          ],
          record: 'In your own words: how do you tell a worried athlete that she is not cleared yet, without frightening her?',
          after: 'Calm and clear. A not cleared yet is a plan, not a verdict.',
        },
      },
      {
        say: 'Outcomes: cleared; cleared with recommendations; not cleared pending evaluation; cleared for certain sports only; or not cleared for any sport.',
      },
      {
        say: 'What are we looking for? Mostly inherited conditions. One is hypertrophic cardiomyopathy, where the heart muscle thickens.',
        board: {
          title: 'Why young athletes die suddenly',
          lines: [
            'Hypertrophic cardiomyopathy: thickened heart muscle',
            'Coronary artery abnormalities from birth',
            'Long QT and other electrical (rhythm) conditions',
            'Marfan syndrome: weak aorta; myocarditis (inflamed heart)',
            'Commotio cordis: a blow to the chest at the wrong instant',
          ],
        },
      },
      { say: 'It is a leading cause of sudden cardiac death in young U.S. athletes. Such deaths are rare: about one in tens of thousands of athletes a year.' },
      { say: 'Estimates differ from study to study, and that uncertainty is itself part of the debate over screening.' },
      {
        say: 'Now the debate. A 12-lead ECG records the heart\'s electrical rhythm and can catch some conditions a history misses. Should every athlete have one?',
        board: {
          title: 'ECG screening: for and against',
          lines: [
            'For: finds some conditions the history and exam miss',
            'Against: many false positives (a flag in a healthy heart)',
            'False positives cause worry, cost and more tests',
            'Newer reading standards cut false positives',
            'In the U.S., no universal rule for all athletes',
          ],
        },
      },
      {
        check: {
          ask: 'Why would a school hesitate to give every athlete a screening ECG?',
          replies: [
            'The ECG itself is dangerous',
            'Flagged results in healthy athletes can mean many extra tests and worry',
            'ECGs cannot find any heart condition',
          ],
          right: 1,
          why: 'An ECG is safe, and it can find real problems. The cost is false positives: healthy athletes flagged, who need more tests, money and time.',
        },
      },
      {
        solve: {
          title: 'The false positives',
          prompt: 'Suppose a screening test wrongly flags 4% of healthy athletes. A school tests 2,000 healthy athletes. How many are flagged and sent for more tests by mistake?',
          answer: 80,
          unit: 'athletes',
          hints: [
            '4% of 2,000 is 0.04 × 2,000.',
            '0.04 × 2,000 = 80.',
          ],
          solution: '4% of 2,000 = 0.04 × 2,000 = 80 healthy athletes flagged in error. Each needs more tests, and that is the cost the debate is about.',
          after: 'The numbers here are made up for practice, but the shape is real. The job is to balance finding rare disease against the cost of false alarms.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a normal PPE not mean an athlete is completely safe?',
          look: ['history', 'rare', 'cannot', 'screen', 'risk'],
          model: 'The PPE is a screen, not a full workup. Some heart conditions give no symptoms and show up on no simple test. A normal exam lowers the risk but cannot remove it, which is why teams still prepare for an emergency.',
        },
      },
      { pause: PAUSE },
      { say: 'Be honest about the limits when you clear someone. "Cleared" means no problem found today, not that nothing can ever happen.' },
      { say: 'The next lesson is what you do when the screen misses, and the athlete drops on your field.' },
    ],
    recap: [
      'A PPE looks for conditions that could be dangerous or limit play. Best about six weeks before the season, and it cannot find everything.',
      'The heart screen has 14 points: 7 on history, 3 on family, 4 on exam. Exercise fainting, chest pain and a relative\'s early death are red flags.',
      'Clearance is cleared, cleared with recommendations, not cleared pending evaluation, cleared for certain sports only, or not cleared for any sport.',
      'ECG screening finds some conditions but also gives false positives, so it is debated. 4% of 2,000 healthy athletes is 80 false flags.',
    ],
    words: [
      { term: 'PPE', means: 'pre-participation physical evaluation: the health check before a season of sport' },
      { term: 'hypertrophic cardiomyopathy', means: 'an inherited condition where heart muscle thickens; a leading cause of sudden death in young athletes' },
      { term: 'syncope', means: 'fainting, caused by a drop in blood flow to the brain' },
      { term: 'commotio cordis', means: 'a blow to the chest at one moment in the heartbeat that can trigger cardiac arrest' },
      { term: 'ECG', means: 'a recording of the heart\'s electrical activity' },
      { term: 'false positive', means: 'a result that flags a problem where there is none' },
    ],
    homework: {
      deed: 'Fill in a PPE history form honestly, and ask your family',
      how: 'Find a PPE history form (your state\'s high school association or the American Academy of Pediatrics publishes one). Answer it for yourself. Then ask your parents or an older relative the family heart questions: any death or disability from heart disease before 50, any inherited heart condition. Write down what you learned.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'smed301-2',
    title: 'Sudden cardiac arrest and heat stroke: the medical view',
    minutes: 14,
    goals: [
      'Tell sudden cardiac arrest from a heart attack, and act in the first minutes',
      'Recognize exertional heat stroke and cool first, transport second',
      'Tell heat stroke from low blood sodium caused by drinking too much',
    ],
    steps: [
      {
        say: 'Two athletes can collapse on the same hot afternoon. One has a heart that stopped, and one a body too hot. Both are treatable, and time is everything.',
        board: {
          title: 'SMED 301 · Lesson 2: Two collapses',
          lines: [
            'Sudden cardiac arrest: a rhythm problem',
            'Exertional heat stroke: a temperature problem',
            'Each is a race against the clock',
            'Check the rectal temperature, shock the heart',
          ],
        },
      },
      {
        say: 'Sudden cardiac arrest is a heart rhythm failure. The heart quivers instead of pumping, and no blood reaches the brain. It is not a heart attack.',
        board: {
          title: 'Arrest vs. heart attack',
          lines: [
            'Heart attack: a blocked artery; person is usually awake, in pain',
            'Cardiac arrest: the heart\'s electricity fails; collapse',
            'Signs: unresponsive and not breathing normally',
            '  gasping may look like breathing, but it is not',
            'Seizure-like jerking can occur in the first minute',
          ],
        },
      },
      {
        say: 'The key is the clock. Each minute without CPR and a shock lowers survival by roughly 7 to 10 percent. Aim for a shock within 3 to 5 minutes.',
        board: {
          title: 'The first minutes',
          lines: [
            '1 Recognize: unresponsive, not breathing normally',
            '2 Call 911 and send for the AED',
            '3 Start chest compressions: 100–120 a minute, at least 2 inches',
            '4 Attach the AED and follow it; shock if it advises',
            '5 Resume compressions at once; do not stop until EMS',
          ],
        },
      },
      {
        say: 'An AED analyzes the rhythm and tells you whether to shock. Put one pad on the upper right chest and one on the lower left side, and follow it.',
      },
      {
        check: {
          ask: 'A soccer player collapses, does not respond and is gasping once every few seconds. What do you do first?',
          replies: [
            'Wait to see whether the gasping gets better',
            'Treat it as cardiac arrest: call 911, start CPR, get the AED',
            'Move him to the bench and give water',
          ],
          right: 1,
          why: 'Gasping is not normal breathing. An unresponsive athlete who is not breathing normally is in cardiac arrest until proven otherwise. Every minute counts.',
        },
      },
      {
        say: 'The medical side starts after the shock. A survivor goes to a hospital and a cardiologist, and many are given an implanted defibrillator.',
      },
      { say: 'Return to sport after an arrest or a collapse is a careful, shared decision between the athlete, a cardiologist and the sports medicine team.' },
      {
        say: 'Now heat. Exertional heat stroke is a core temperature above 40°C (104°F) with changes in thinking or behavior, during or after hard exercise.',
        board: {
          title: 'Heat exhaustion vs. heat stroke',
          lines: [
            'Exhaustion: heavy sweat, weak, dizzy, nausea; thinking is clear',
            'Heat stroke: confusion, odd behavior, collapse, seizure',
            '  core temperature above 104°F (40°C)',
            'Skin may be sweaty or dry: do not rely on it',
            'Heat stroke is an emergency, and it kills when delayed',
          ],
        },
      },
      {
        say: 'Measure the temperature the right way. Rectal is the only reliable method after hard exercise. Mouth, ear and forehead readings are not.',
      },
      { say: 'Heat stroke deaths are among the most preventable in sport. The rule: cool first, transport second. A cold tub on site beats a fast ambulance.' },
      {
        lab: {
          title: 'Cool first, transport second',
          at: 1,
          intro: 'Come to the treatment tables, next to the ice tub. Bea is playing a lineman who stumbled to the sideline on a hot August afternoon.',
          steps: [
            {
              do: 'Look at how she is acting',
              see: 'Bea is slurring her words and cannot tell you where she is. Her skin is hot and damp. This is no longer heat exhaustion. Her thinking has changed.',
            },
            {
              do: 'Choose the thermometer',
              ask: 'How do you measure her temperature in the field?',
              replies: [
                'An oral thermometer under her tongue',
                'A rectal thermometer',
                'A forehead scanner',
              ],
              right: 1,
              why: 'Exercise, heat and sweat spoil readings from the mouth, ear and skin by several degrees. Only rectal temperature is accurate enough to decide.',
            },
            {
              do: 'Read the temperature',
              see: 'The thermometer reads 41.1°C, which is 106°F. With her mental state, that is exertional heat stroke.',
            },
            {
              do: 'Choose the treatment',
              ask: 'What is the most important thing to do now?',
              replies: [
                'Move her to the shade and wait to see if she improves',
                'Call 911 and cool her at once in a tub of ice-cold water',
                'Give her a big drink and send her home',
              ],
              right: 1,
              why: 'Cool first, transport second. Whole-body cold-water immersion cools fastest, and survival depends on how quickly her temperature comes down.',
            },
            {
              do: 'Keep cooling and recheck',
              ask: 'When do you stop cooling and move her to the ambulance?',
              replies: [
                'At about 38.9°C (102°F)',
                'When she says she feels fine',
                'At 36°C (97°F)',
              ],
              right: 0,
              why: 'The usual goal is about 38.9°C (102°F). Going below it risks chilling, and stopping earlier leaves her too hot. Hospital care continues from there.',
            },
          ],
          record: 'In your own words: why is the thermometer the most important tool in a heat collapse?',
          after: 'Heat stroke is one of the few emergencies where the right first minutes can lead to a complete recovery.',
        },
      },
      {
        say: 'Cooling time can be worked out. Studies of ice-water immersion report about 0.15 to 0.35°C a minute. We will use 0.2°C a minute.',
      },
      {
        solve: {
          title: 'How long to cool',
          prompt: 'Her rectal temperature is 41.1°C. The goal is 38.9°C. If ice-water immersion cools about 0.2°C a minute, how many minutes will it take?',
          answer: 11,
          unit: 'minutes',
          hints: [
            'First find how far the temperature has to fall: 41.1 − 38.9.',
            'It must fall 2.2°C. Divide by 0.2°C per minute.',
          ],
          solution: '41.1 − 38.9 = 2.2°C to lose. 2.2 ÷ 0.2 = 11 minutes of cooling, rechecking the temperature as you go.',
          after: 'Eleven minutes. Treated that fast, nearly every athlete with heat stroke lives and recovers.',
        },
      },
      {
        say: 'Two lookalikes. Exertional hyponatremia is low blood sodium from drinking more than you sweat out. Sickle cell trait can also cause collapse.',
        board: {
          title: 'Not every collapse is heat stroke',
          lines: [
            'Low sodium (under 135 mmol/L): headache, bloating, confusion',
            '  from overdrinking; the temperature is not high',
            'That is why you take the temperature first',
            'Sickle cell trait: weak legs, pain, breathless; stop at once',
            'Prevention: acclimatize over 10–14 days, drink to thirst',
          ],
        },
      },
      {
        check: {
          ask: 'A marathon runner who drank at every aid station is confused and bloated, and her rectal temperature is 37.8°C. What is most likely?',
          replies: [
            'Exertional heat stroke',
            'Low blood sodium from drinking too much',
            'A concussion',
          ],
          right: 1,
          why: 'Confusion with a normal temperature after heavy drinking points to low sodium. Cooling is not the answer, and she needs a hospital, so measuring first matters.',
        },
      },
      {
        note: {
          prompt: 'Write the first four things you would do for an athlete who collapses, is unresponsive, and is not breathing normally.',
          example: 'Call 911. Send for the AED. Start chest compressions. Attach the AED and follow it.',
        },
      },
      { pause: PAUSE },
      { say: 'Two emergencies, two clocks. Practice both before the season, and neither will find you unprepared.' },
    ],
    recap: [
      'Cardiac arrest: unresponsive, not breathing normally. Call 911, compress, use the AED. Each minute costs roughly 7 to 10 percent of survival.',
      'Heat stroke is a core temperature above 104°F (40°C) with confusion or collapse. A rectal temperature is the only reliable reading.',
      'Cool first, transport second: cold-water immersion to about 102°F (38.9°C).',
      'Low blood sodium (under 135 mmol/L) from overdrinking looks like heat illness but has a normal temperature. Acclimatize over 10 to 14 days.',
    ],
    words: [
      { term: 'sudden cardiac arrest', means: 'the heart\'s electrical system fails and the heart stops pumping; the person collapses' },
      { term: 'AED', means: 'automated external defibrillator: a device that analyzes the heart rhythm and delivers a shock if needed' },
      { term: 'exertional heat stroke', means: 'core temperature above 104°F (40°C) with confusion or collapse during or after exercise' },
      { term: 'cold-water immersion', means: 'cooling the whole body in an ice-water tub; the fastest treatment for heat stroke' },
      { term: 'hyponatremia', means: 'low blood sodium (under 135 mmol/L), in athletes often from drinking too much' },
      { term: 'acclimatization', means: 'the body adapting to heat over 10 to 14 days of gradual exposure' },
    ],
    homework: {
      deed: 'Take a hands-only CPR course or practice with a video',
      how: 'Watch the American Heart Association\'s hands-only CPR video, then practice the rhythm on a firm pillow, pushing hard and fast at 100 to 120 a minute (the beat of "Stayin\' Alive"). Better: sign up for a real CPR and AED class through the Red Cross or the American Heart Association. Write down where the nearest AED is in your building.',
      link: 'https://cpr.heart.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'smed301-3',
    title: 'Drugs, doping and supplements in sport',
    minutes: 13,
    goals: [
      'Explain how the Prohibited List works, and what strict liability means',
      'Read a supplement label and find the safer choices',
      'Describe the doping-control process and a therapeutic use exemption',
    ],
    steps: [
      {
        say: 'This lesson is not about preaching. It is about what is banned, why, what is in the tubs on the shelf, and how athletes stay clean and healthy.',
        board: {
          title: 'SMED 301 · Lesson 3: Drugs, doping, supplements',
          lines: [
            'The Prohibited List and strict liability',
            'What the banned drugs do, and what they cost',
            'Supplements: what is legal is not always safe',
            'How testing works, and medical exemptions',
          ],
        },
      },
      {
        say: 'The World Anti-Doping Agency, WADA, writes the Prohibited List each year. A substance can be listed if it meets two of three tests.',
        board: {
          title: 'The Prohibited List',
          lines: [
            'WADA publishes it; it changes every January',
            'Listed if it meets 2 of 3: boosts performance,',
            '  harms health, or violates the spirit of sport',
            'Some banned at all times, some only in competition',
            'The U.S. body is USADA; the NCAA keeps its own list',
          ],
        },
      },
      {
        say: 'The classes are wide. Anabolic agents like steroids. Hormones like EPO and growth hormone. Stimulants, diuretics, and methods such as blood doping.',
        board: {
          title: 'What is on it, and the risks',
          lines: [
            'Anabolic steroids: liver, heart, mood; stunted growth in teens',
            'EPO: thicker blood, higher risk of clots and stroke',
            'Stimulants: fast or irregular heartbeat',
            'Diuretics: dehydration; used to mask other drugs',
            'Blood doping: same risks as EPO, plus infection',
          ],
        },
      },
      {
        say: 'One rule matters most: strict liability. The athlete answers for anything in the body. "I did not know it was in the product" is no defense.',
      },
      {
        check: {
          ask: 'An athlete tests positive for a banned stimulant that was in a pre-workout powder not listed on the label. Under strict liability, who is responsible?',
          replies: [
            'Only the company that made the powder',
            'The athlete, who is responsible for what is in the body',
            'The coach who recommended the powder',
          ],
          right: 1,
          why: 'Under strict liability, the athlete answers for the result, whatever the label said. That is why choosing supplements carefully matters so much.',
        },
      },
      {
        lab: {
          title: 'Reading a supplement label',
          at: 0,
          intro: 'Come to the demonstration table. I have two tubs: a pre-workout powder and a plain creatine. We will read their labels like a doctor does.',
          steps: [
            {
              do: 'Read the pre-workout\'s "supplement facts"',
              see: 'It lists a "proprietary blend" of twelve ingredients totaling 6,000 mg, with no amount for each. There is no third-party seal on the tub, only the words "tested and trusted."',
            },
            {
              do: 'Ask what the blend hides',
              ask: 'Why is a "proprietary blend" a problem for an athlete?',
              replies: [
                'It hides how much of each ingredient there is',
                'It means the powder is illegal',
                'It means the powder works better',
              ],
              right: 0,
              why: 'The company lists the ingredients but not the doses of each, so you cannot judge safety or check for a banned ingredient. It is not illegal, just opaque.',
            },
            {
              do: 'Read the creatine tub',
              see: 'One ingredient: creatine monohydrate, 5 grams a scoop. On the label is the NSF Certified for Sport seal, which means an independent group tested it for banned substances.',
            },
            {
              do: 'Choose the safer product for a tested athlete',
              ask: 'Which is the safer choice for an athlete who is drug-tested?',
              replies: [
                'The one with the longer ingredient list',
                'The one with an independent seal and a single listed ingredient',
                'The one that costs more',
              ],
              right: 1,
              why: 'Independent seals such as NSF Certified for Sport or Informed Sport lower the chance of a hidden banned substance. They cannot promise zero risk.',
            },
          ],
          record: 'In your own words: what three things would you check on any supplement before you let an athlete take it?',
          after: 'Short list, plain label, independent seal. That is how a careful professional shops.',
        },
      },
      {
        say: 'In the U.S., supplements are regulated as foods, under a 1994 law. The FDA does not approve them before sale. The company answers for its product.',
        board: {
          title: 'Supplements in the U.S.',
          lines: [
            'Regulated as foods, not drugs (law of 1994)',
            'No FDA approval before sale',
            'Some products contain banned or undeclared ingredients',
            'Look for an independent seal (NSF, Informed Sport)',
            'Food first; talk to a physician or sports dietitian',
          ],
        },
      },
      {
        say: 'A few supplements are well studied. Creatine monohydrate, 3 to 5 grams a day, modestly helps strength and power. Caffeine helps endurance.',
      },
      {
        say: 'Doses matter. A common sport-science range for caffeine is 3 to 6 milligrams per kilogram of body weight.',
      },
      { say: 'Pure caffeine powder is dangerous. The FDA warns that one teaspoon equals about 28 cups of coffee. Never measure it with a spoon.' },
      {
        solve: {
          title: 'A caffeine dose',
          prompt: 'A 70 kg athlete uses 3 mg of caffeine per kilogram of body weight. How many milligrams is that?',
          answer: 210,
          unit: 'mg',
          hints: [
            'Multiply the dose per kilogram by the athlete\'s weight in kilograms.',
            '3 mg × 70 kg = ?',
          ],
          solution: '3 mg/kg × 70 kg = 210 mg of caffeine. That is a bit over two 8-ounce cups of brewed coffee, at about 95 mg a cup.',
          after: 'Two cups of coffee, roughly. This is why you never need a powder, and why you must never measure caffeine powder with a spoon.',
        },
      },
      {
        say: 'Testing. A chaperone notifies the athlete, who must report promptly. A urine sample is given in view of an official and split into two bottles.',
        board: {
          title: 'Doping control',
          lines: [
            '1 A chaperone notifies the athlete and stays with them',
            '2 The athlete reports to the control station',
            '3 Urine is given under observation, split into A and B',
            '4 The athlete lists medicines and supplements taken',
            '5 The lab tests A; B is stored for a re-test if A is positive',
          ],
        },
      },
      {
        say: 'Some athletes need a banned medicine for an illness. A therapeutic use exemption, a TUE, allows it with medical proof, usually granted in advance.',
      },
      {
        check: {
          ask: 'An athlete with a documented medical need requires a medicine that is on the Prohibited List. What should she do?',
          replies: [
            'Use it quietly and hope not to be tested',
            'Stop taking it and risk her health',
            'Ask her doctor and the anti-doping organization for a TUE before competing',
          ],
          right: 2,
          why: 'A TUE exists so that athletes are never forced to choose between health and sport. It needs medical proof and, in most cases, approval before she competes.',
        },
      },
      {
        note: {
          prompt: 'Write a three-step plan you would give an athlete before choosing any supplement.',
          example: 'Ask my doctor or dietitian. Check for an independent seal. Look up each ingredient on the Prohibited List.',
        },
      },
      { pause: PAUSE },
      { say: 'Many anti-doping rules also apply to common medicines, such as some cold remedies and asthma inhalers. Always check before an athlete takes anything.' },
      { say: 'You are not the police. You are the person an athlete should feel safe asking before they take anything at all.' },
    ],
    recap: [
      'WADA\'s Prohibited List is updated every year. Under strict liability the athlete is responsible for anything in the body.',
      'Steroids, EPO, stimulants, diuretics and blood doping each have real health risks, not just rule risks.',
      'U.S. supplements are regulated as food, not approved before sale. Choose a plain label and an independent seal such as NSF Certified for Sport.',
      'A TUE allows a banned medicine for a real medical need. Caffeine at 3 mg/kg for a 70 kg athlete is 210 mg.',
    ],
    words: [
      { term: 'WADA', means: 'the World Anti-Doping Agency, which writes the Prohibited List' },
      { term: 'strict liability', means: 'the athlete is responsible for any banned substance found, regardless of how it got there' },
      { term: 'TUE', means: 'therapeutic use exemption: permission to use a banned medicine for a documented medical need' },
      { term: 'anabolic steroid', means: 'a synthetic hormone that builds muscle; banned and risky' },
      { term: 'proprietary blend', means: 'a list of ingredients without the amount of each one' },
      { term: 'third-party tested', means: 'checked by an independent group for banned substances, shown by a seal' },
    ],
    homework: {
      deed: 'Check one medicine and one supplement against an anti-doping list',
      how: 'Choose one over-the-counter medicine and one supplement from your home. Look each one up on the Global DRO website (it covers the U.S. and other countries). Write down its status for athletes and what an independent seal, if any, says. Note the one ingredient you could not find a clear answer for.',
      link: 'https://www.globaldro.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'smed301-4',
    title: 'The female and the young athlete',
    minutes: 13,
    goals: [
      'Explain low energy availability and RED-S, and calculate energy availability',
      'Name the usual injuries of growing athletes and why they happen',
      'Apply guidelines that protect young athletes from overuse',
    ],
    steps: [
      {
        say: 'Athletes are not all built alike, or at the same stage. Today: two groups whose bodies bring special risks, and special ways to protect them.',
        board: {
          title: 'SMED 301 · Lesson 4: Female and young athletes',
          lines: [
            'Energy: enough fuel for training and for life',
            'Bone, periods and RED-S',
            'Growth plates and the growing athlete',
            'Guidelines that protect: rest, variety, pace',
          ],
        },
      },
      {
        say: 'Start with energy. The body needs fuel to run itself, build bone, keep hormones steady. Training takes a share. What is left is energy availability.',
        board: {
          title: 'Energy availability',
          lines: [
            'EA = (energy eaten − exercise energy) ÷ fat-free mass',
            'Measured in kcal per kg of fat-free mass per day',
            'About 45 or more: enough for health and training',
            'Under about 30: low energy availability',
          ],
        },
      },
      {
        say: 'Low energy availability can happen by accident. A runner who adds miles but not meals can slip into it. Restrictive eating does it too.',
      },
      {
        say: 'When fuel runs short, the body shuts down what it can live without for now: periods, bone building, hormones. The IOC calls the result RED-S.',
        board: {
          title: 'RED-S: relative energy deficiency in sport',
          lines: [
            'Cause: not enough energy for training and health',
            'Periods stop or become irregular (a warning sign)',
            'Bones weaken: stress fractures, low bone density',
            'Fatigue, getting sick often, slower recovery',
            'Mood, heart and gut effects; can affect male athletes too',
          ],
        },
      },
      {
        say: 'A missed period is not a badge of hard training. It is a signal. Most adult bone is built in the teens and twenties, and lost bone may not all return.',
      },
      {
        check: {
          ask: 'A 17-year-old runner has missed four periods, has had two stress fractures and is cutting calories. What is the best response?',
          replies: [
            'Tell her it is normal for runners',
            'Refer her to a physician and a sports dietitian for a RED-S evaluation',
            'Have her train harder to lose the fatigue',
          ],
          right: 1,
          why: 'Stopped periods, stress fractures and low intake are a classic RED-S picture. It needs a team: physician, dietitian, and often a psychologist.',
        },
      },
      {
        lab: {
          title: 'Taking the history of a tired runner',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a college distance runner whose coach is worried. You take her history, gently.',
          steps: [
            {
              do: 'Ask about her training and eating',
              see: 'Bea runs 60 miles a week. She says she is "just not that hungry" and skips breakfast most days. She adds that she has had shin pain for two months.',
            },
            {
              do: 'Ask about her periods',
              see: 'She has missed her last four periods. She laughs, a little uneasily: "Isn\'t that normal for runners?"',
            },
            {
              do: 'Answer her question',
              ask: 'What do you say to "Isn\'t that normal for runners?"',
              replies: [
                'Yes, it is a sign you are training hard',
                'It is common, but not healthy, and it is worth checking',
                'Nothing, since it is not your business',
              ],
              right: 1,
              why: 'It may be common in the sport, but missed periods are a warning of low energy availability and bone loss. Being kind and honest helps her take it seriously.',
            },
            {
              do: 'Make the plan',
              ask: 'What is the best plan?',
              replies: [
                'Tell her to eat more and keep running',
                'Refer her to a physician and sports dietitian; adjust her training',
                'Send her to the coach to decide',
              ],
              right: 1,
              why: 'RED-S is treated by a team. The physician checks bone and hormones, the dietitian builds a fuel plan, and her training adjusts, with her consent and privacy kept.',
            },
          ],
          record: 'In your own words: how would you start this conversation so that she feels cared for, and not blamed?',
          after: 'Gentle, specific and private. Trust is the first treatment.',
        },
      },
      {
        solve: {
          title: 'Energy availability',
          prompt: 'An athlete eats 2,100 kcal a day and burns 900 kcal in exercise. Her fat-free mass is 45 kg. What is her energy availability, in kcal per kg of fat-free mass per day?',
          answer: 26.7,
          tolerance: 0.1,
          unit: 'kcal/kg FFM/day',
          hints: [
            'First subtract the energy spent in exercise from the energy eaten.',
            '2,100 − 900 = 1,200. Then divide by 45.',
          ],
          solution: '(2,100 − 900) ÷ 45 = 1,200 ÷ 45 = 26.7 kcal per kg of fat-free mass per day. That is below about 30, so it is low energy availability.',
          after: 'Low. Her body is short of fuel even though she eats a lot of food. The number makes it plain.',
        },
      },
      {
        say: 'A word on knees. Female athletes tear the ACL more often than males in the same sports. Warm-ups like FIFA 11+ lower the risk.',
      },
      { say: 'Energy needs are high in teens: they are growing as well as training. Skipping meals around practice costs them twice.' },
      {
        say: 'Now the young athlete. Children are not small adults. Their bones have growth plates, soft areas where bone lengthens, and they are the weak link.',
        board: {
          title: 'The growing athlete',
          lines: [
            'Growth plates are weaker than the ligaments beside them',
            'A twist can crack a plate, not tear a ligament',
            'Osgood-Schlatter: knee, just below the kneecap',
            'Sever\'s disease: heel pain in active kids',
            'Little League elbow: inner elbow growth plate',
          ],
        },
      },
      {
        say: 'Bones grow first, then muscles and tendons catch up. In a growth spurt athletes often feel tight and clumsy, and that is when overuse injuries appear.',
      },
      {
        say: 'Guidelines protect them. Avoid specializing in one sport too early, take at least a day a week off, and a few months a year off a single sport.',
        board: {
          title: 'Protecting young athletes',
          lines: [
            'Delay single-sport specialization if possible',
            'At least 1 day off a week; 2–3 months a year off a sport',
            'Rule of thumb: hours of sport a week no more than age',
            'Pitch limits by age: 11–12 years, 85 a day',
            'Strength training is safe with supervision and good form',
          ],
        },
      },
      {
        check: {
          ask: 'A 12-year-old plays on three baseball teams at once and complains of inner elbow pain after pitching. What is the best advice?',
          replies: [
            'Pitch through it to build toughness',
            'Rest from pitching, see a physician, and cut back to one team',
            'Switch to an even bigger workload to get stronger',
          ],
          right: 1,
          why: 'Inner elbow pain in a young pitcher can be a growth plate injury. Rest, a medical check, and a lower workload protect the plate and his career.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do growing athletes get different injuries than adults, and what protects them?',
          look: ['growth plate', 'weak', 'overuse', 'rest', 'specialize'],
          model: 'Their growth plates are weaker than the ligaments beside them, so a twist or repeated stress can injure the plate, and bones grow faster than muscles. Rest days, off-seasons, varied sports and sensible limits protect them.',
        },
      },
      { say: 'Boys and men can have RED-S too, especially in weight-class and endurance sports. Do not assume it only happens to women.' },
      { pause: PAUSE },
      { say: 'In both groups, the best medicine is attention. Ask early, listen, and never treat a warning sign as normal.' },
    ],
    recap: [
      'Energy availability is (calories eaten minus exercise calories) divided by fat-free mass. Under about 30 kcal/kg FFM/day is low.',
      'RED-S from low energy brings missed periods, weak bones and stress fractures, fatigue and illness. A missed period is a warning sign.',
      'Growing athletes have weak growth plates, so a twist or overuse can injure the plate. Osgood-Schlatter, Sever\'s and Little League elbow are common.',
      'Protect them: one day off a week, months off a sport, hours of sport no more than age, and pitch limits.',
    ],
    words: [
      { term: 'energy availability', means: 'calories eaten minus exercise calories, per kilogram of fat-free mass; low means too little fuel' },
      { term: 'RED-S', means: 'relative energy deficiency in sport: health and performance problems from too little fuel' },
      { term: 'amenorrhea', means: 'periods that have stopped; in an athlete, a warning sign' },
      { term: 'growth plate', means: 'the soft area near the ends of a growing bone where it lengthens' },
      { term: 'apophysitis', means: 'irritation where a tendon pulls on a growth area, as in Osgood-Schlatter or Sever\'s disease' },
      { term: 'specialization', means: 'playing one sport year-round; delaying it lowers overuse injuries' },
    ],
    homework: {
      deed: 'Build a one-day fuel plan for a hard training day',
      how: 'Pick a hard training day (for yourself or an imagined athlete). Write out breakfast, snacks, lunch, dinner and what is eaten before, during and after training. Estimate calories for each meal from a nutrition label or a free food database. Then compare with a sports dietitian\'s guidance from a trusted site, and mark one change you would make.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'smed301-5',
    title: 'Practice: harder heart screens',
    minutes: 13,
    goals: [
      'Tell a harmless murmur from a worrying one with the standing test',
      'Sort training changes on an athlete\'s ECG from abnormal findings',
      'Work out how much a positive screening result really means',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, Practice. You know the 14-point heart screen. Now we use it on harder cases, until reading them is second nature.',
        board: {
          title: 'SMED 301 · Lesson 5: Harder heart screens',
          lines: [
            'Unit 2: the same skills, on harder cases',
            'A murmur that changes when the athlete stands',
            'The athlete\'s ECG: training or trouble',
            'Blood pressure, measured right and rechecked',
            'How much a positive result really means',
          ],
        },
      },
      { say: 'Use one method for every case: history first, then family, then the exam. Write down what you found, and only then decide. Do not jump ahead.' },
      {
        say: 'Start with murmurs. Many healthy young athletes have a harmless flow murmur. The skill is noticing what happens when they stand or strain.',
        board: {
          title: 'Murmurs: harmless or not',
          lines: [
            'Harmless flow murmur: soft, often quieter on standing',
            'Worrying: louder on standing or when straining',
            'HCM: less blood in the heart narrows the outflow',
            'Worrying: any diastolic murmur, or grade 3 or louder',
            'A worrying murmur means evaluation before clearance',
          ],
        },
      },
      { say: 'Why does standing matter? It lowers the blood returning to the heart. In hypertrophic cardiomyopathy that narrows the way out, so the murmur grows.' },
      {
        check: {
          ask: 'A 15-year-old has a soft murmur lying down that gets louder when he stands up. What do you do?',
          replies: [
            'Clear him, since most murmurs are harmless',
            'Not cleared pending evaluation: louder on standing is a warning sign',
            'Clear him but tell him to sit during time-outs',
          ],
          right: 1,
          why: 'A murmur that grows on standing or straining can mean blood is squeezed past thickened muscle, as in HCM. He needs a physician and likely an echocardiogram first.',
        },
      },
      {
        lab: {
          title: 'Listening lying down and standing',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a 17-year-old basketball player at her PPE. You will listen to her heart twice.',
          steps: [
            {
              do: 'Listen with her lying down',
              see: 'A soft, short whooshing sound early in each beat. It is faint, about grade 2 of 6. Her history is clean: no fainting, no chest pain, no early family deaths.',
            },
            {
              do: 'Have her stand, and listen again',
              see: 'The murmur fades when she stands. Her rhythm stays regular, and her blood pressure is 114/70.',
            },
            {
              do: 'Decide the first case',
              ask: 'A soft murmur that quiets on standing, with a clean history. What fits best?',
              replies: [
                'A harmless flow murmur; she can be cleared',
                'Hypertrophic cardiomyopathy until proven otherwise',
                'A reason to stop all sport',
              ],
              right: 0,
              why: 'A soft murmur that fades on standing, with no red flags, is the classic harmless flow murmur. The physician makes the final call and writes it down.',
            },
            {
              do: 'Take the second chart Bea hands you',
              see: 'Same soft murmur, but this athlete gets dizzy in sprints, and his murmur grows when he stands. Two flags now, not one.',
            },
            {
              do: 'Decide the second case',
              ask: 'What is the clearance for the second athlete?',
              replies: [
                'Cleared',
                'Not cleared pending evaluation',
                'Cleared, as long as he drinks more water',
              ],
              right: 1,
              why: 'Dizziness in exercise plus a murmur that grows on standing points to a heart that needs an echocardiogram. He waits for a cardiology evaluation.',
            },
          ],
          record: 'In your own words: what changed between the two cases, and why did it change your answer?',
          after: 'Same sound, different story. The history and the standing test told you which was which.',
        },
      },
      { say: 'Notice that you did not decide from the sound alone. You decided from the sound plus the story. That is the skill this unit builds.' },
      {
        say: 'Next, the athlete\'s ECG. Training changes it. Reading those changes as disease is one of the most common mistakes in screening.',
        board: {
          title: 'The athlete\'s ECG',
          lines: [
            'Normal with training: a slow rate (sinus bradycardia),',
            '  first-degree AV block, early repolarization,',
            '  tall voltage alone, from a bigger, fit heart',
            'Abnormal: T-wave inversion in 2+ neighboring leads,',
            '  pathologic Q waves, long QT, pre-excitation (WPW)',
          ],
        },
      },
      { say: 'Physicians read athletes\' ECGs with international criteria written for athletes, last updated in 2017. They cut false positives a great deal.' },
      {
        check: {
          ask: 'A fit rower\'s ECG shows a rate of 48 and tall voltage, and nothing else. How do the athlete criteria read it?',
          replies: [
            'As normal changes from training',
            'As heart disease that needs surgery',
            'As a reason to stop all exercise',
          ],
          right: 0,
          why: 'A slow rate and tall voltage alone are expected in trained athletes. They are not flagged unless other findings or symptoms come with them.',
        },
      },
      {
        say: 'Blood pressure trips people up too. One high reading in a nervous teenager is not a diagnosis. Measure it right, then recheck.',
        board: {
          title: 'Blood pressure at the PPE',
          lines: [
            'Right cuff size: a cuff too small reads falsely high',
            'Seated, rested 5 minutes, arm at heart level',
            'High? Recheck later, and on another day',
            'Ages 13 and up: 130/80 or more is high (U.S.)',
            'Under 13: compare with charts for age, sex and height',
          ],
        },
      },
      { say: 'Use the right cuff and recheck before you label anyone. A wrong label follows a young athlete onto every form for years.' },
      { say: 'Last, the honest math of screening. When a condition is rare, most positive results are false, even with a good test.' },
      {
        solve: {
          title: 'How much a positive result means',
          prompt: 'A program screens 10,000 athletes. The test correctly flags 9 who truly have a heart condition, and wrongly flags 200 healthy ones. Of all flagged athletes, what percent truly have the condition? Round to one decimal place.',
          answer: 4.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'First count every flagged athlete: 9 + 200.',
            'Divide the true ones by all flagged: 9 ÷ 209, then multiply by 100.',
          ],
          solution: '9 + 200 = 209 athletes flagged. 9 ÷ 209 = 0.043, which is about 4.3%. Roughly 1 flagged athlete in 23 truly has the condition.',
          after: 'That share is called the positive predictive value. It is why a flag means more tests, not a verdict.',
        },
      },
      { say: 'Say it plainly to a parent: "The screen flagged something. Most flags turn out fine, but we check to be sure before she plays."' },
      {
        explain: {
          ask: 'In your own words: how do you tell a harmless murmur or a training ECG from a warning sign?',
          look: ['standing', 'history', 'training', 'symptoms', 'evaluation'],
          model: 'I put the finding together with the history. A soft murmur that fades on standing, or a slow rate and tall voltage on an ECG, fit a healthy trained athlete. A murmur that grows on standing, abnormal ECG findings, or symptoms such as fainting mean evaluation first.',
        },
      },
      { pause: PAUSE },
      { say: 'One more common mistake: clearing someone because they look fit. Fitness does not protect against an inherited condition. Read the answers.' },
      { say: 'Next lesson we practice heat: reading the weather, planning the first two weeks, and working out how much an athlete sweats.' },
    ],
    recap: [
      'A soft murmur that fades on standing is usually harmless. One that grows on standing or straining, or is loud or diastolic, needs evaluation.',
      'Training slows the heart and raises ECG voltage. T-wave inversions, Q waves, long QT and pre-excitation are abnormal.',
      'Measure blood pressure with the right cuff after 5 minutes of rest, and recheck high readings on another day before labeling anyone.',
      'When a condition is rare, most positives are false: 9 true out of 209 flagged is about 4.3%.',
    ],
    words: [
      { term: 'flow murmur', means: 'a soft, harmless heart sound from normal blood flow, common in healthy young people' },
      { term: 'Valsalva', means: 'straining while holding the breath; it lowers blood returning to the heart' },
      { term: 'sinus bradycardia', means: 'a slow but normal heart rhythm, common in trained athletes' },
      { term: 'T-wave inversion', means: 'an ECG wave pointing the wrong way; in two or more neighboring leads it needs a look' },
      { term: 'positive predictive value', means: 'of everyone a test flags, the share who truly have the condition' },
    ],
    homework: {
      deed: 'Make a one-page card: normal or worrying, for the heart screen',
      how: '1. On one page, make three short tables: harmless vs. worrying murmur, training ECG changes vs. abnormal findings, and the steps for a correct blood pressure. 2. Check each line against a trusted source, such as the American Heart Association. 3. If you can, measure your own blood pressure twice, 5 minutes apart, at home or at a free pharmacy machine, the right way. Write both readings on the card.',
      link: 'https://www.heart.org/en/health-topics/high-blood-pressure',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'smed301-6',
    title: 'Practice: preventing heat illness',
    minutes: 14,
    goals: [
      'Use WBGT and a regional table to change a practice plan',
      'Apply the 14-day heat acclimatization plan for high school sport',
      'Work out a sweat rate from a scale and a water bottle',
    ],
    steps: [
      {
        say: 'Lesson 2 was the emergency. Today is the quiet work that keeps it from happening. Many heat deaths in football come in the first days of practice.',
        board: {
          title: 'SMED 301 · Lesson 6: Heat, before it strikes',
          lines: [
            'Read the heat: WBGT',
            'The first two weeks: acclimatization',
            'Sweat rate from a scale',
            'The mistakes that cost lives',
          ],
        },
      },
      {
        say: 'Air temperature misses half the story. Wet bulb globe temperature, WBGT, folds humidity, sun and wind into one number for heat stress.',
        board: {
          title: 'WBGT: one number for heat stress',
          lines: [
            'Measured in the sun, at the site, with a WBGT meter',
            'Humidity counts most: sweat cannot evaporate in wet air',
            'Cutoffs differ by region and state: check yours',
            'Higher reading: shorter practice, more breaks, less gear',
            'Above the top cutoff: no outdoor practice',
          ],
        },
      },
      { say: 'A phone app usually gives the heat index, which assumes shade. It is not WBGT, and it can understate the danger on a sunny field.' },
      {
        check: {
          ask: 'Why is WBGT better than air temperature for deciding how hard to practice?',
          replies: [
            'It includes humidity, sun and wind, which change how well the body cools',
            'It always reads lower, so practices can run longer',
            'It is required by the World Anti-Doping Agency',
          ],
          right: 0,
          why: 'The body cools by evaporating sweat. Humid air, strong sun and still air all slow that, and WBGT counts them. Air temperature alone does not.',
        },
      },
      {
        say: 'The body adapts to heat over about 10 to 14 days. Guidelines for high school sport raise the load slowly through that window.',
        board: {
          title: 'Heat acclimatization, high school (NATA)',
          lines: [
            'Days 1–5: one practice a day, no more than 3 hours',
            '  days 1–2 helmets only; days 3–5 add shoulder pads',
            'Day 6 on: full pads; double-practice days allowed',
            'After a double day: a single-practice or rest day',
            'Many states require a plan like this: check yours',
          ],
        },
      },
      { say: 'What changes as the body adapts? Sweating starts sooner and keeps more salt, the heart rate falls, and core temperature runs lower at the same work.' },
      { say: 'Acclimatization fades. After a few weeks away from the heat much of it is lost, so an athlete back from a break builds up again.' },
      {
        say: 'Sweat rate tells you how much an athlete should drink. You need only a scale, a water bottle and a watch.',
        board: {
          title: 'Sweat rate from a scale',
          lines: [
            'Weigh before, in light clothing, after using the toilet',
            'Train one hour; note everything drunk',
            'Towel dry, and weigh again in the same clothing',
            'Sweat = weight lost + fluid drunk (1 kg is about 1 L)',
            'Goal: lose less than 2% of body weight in a session',
          ],
        },
      },
      {
        solve: {
          title: 'The lineman\'s sweat rate',
          prompt: 'A lineman weighs 110.0 kg before a one-hour practice and 108.4 kg after. He drank 1.2 L and did not urinate. What is his sweat rate, in liters per hour?',
          answer: 2.8,
          tolerance: 0.05,
          unit: 'L per hour',
          hints: [
            'Weight lost: 110.0 − 108.4 kg, and 1 kg is about 1 L.',
            'He lost 1.6 kg. Add the 1.2 L he drank.',
          ],
          solution: '110.0 − 108.4 = 1.6 kg lost, about 1.6 L. He also drank 1.2 L, which he sweated out too. 1.6 + 1.2 = 2.8 L of sweat in one hour.',
          after: 'He lost 1.6 of 110 kg, about 1.5% of his weight: under 2%, but close. He should drink a little more next practice.',
        },
      },
      { say: 'Drink to replace losses, not as much as possible. An athlete who gains weight during exercise drank too much, and that risks low blood sodium.' },
      {
        check: {
          ask: 'After a long run a runner weighs 1 kg more than before she started. What does that suggest?',
          replies: [
            'Perfect hydration',
            'She drank more than she sweated, a risk for low blood sodium',
            'She needs a liter of water at once',
          ],
          right: 1,
          why: 'Gaining weight during exercise means fluid in exceeded sweat out. That is how exercise-associated hyponatremia happens. Drink to thirst and to measured losses.',
        },
      },
      { say: 'Heavy and salty sweaters may need salt as well as water. In long sessions a sports drink or a salty snack helps.' },
      {
        say: 'Now the mistakes that cost lives, so you can catch them. Every one of these has happened on a real field.',
        board: {
          title: 'Common heat mistakes',
          lines: [
            'Trusting a mouth or ear temperature after exercise',
            'Ice bags on neck and armpits instead of immersion',
            'Sending a confused athlete to the locker room alone',
            'Calling 911 and waiting, instead of cooling on site',
            'Full pads on day one, in a heat wave',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the heat for practice',
          at: 0,
          intro: 'Come to the demonstration table. Here is a WBGT meter and the coach\'s practice plan. You are deciding today\'s practice.',
          steps: [
            {
              do: 'Read the meter in the sun',
              see: 'The meter reads a WBGT of 88°F (31°C). The air is 91°F, humid, with no clouds. It is day 4 of preseason football.',
            },
            {
              do: 'Look up the region\'s table',
              see: 'This region\'s table, like several in the U.S. South, says: at 87.1 to 89.9°F, practice at most 2 hours, helmets and shoulder pads only, with 4 rest breaks each hour.',
            },
            {
              do: 'Check the coach\'s plan',
              ask: 'The plan is a 3-hour practice in full pads. What do you change?',
              replies: [
                'Nothing; it is only day 4',
                'Two hours at most, helmets and shoulder pads, 4 breaks an hour',
                'Move it indoors to a hot gym with no fans',
              ],
              right: 1,
              why: 'The heat table and the day-4 acclimatization rule point the same way: shorter, lighter gear, more breaks. Write it on the plan and tell the coach why.',
            },
            {
              do: 'Ready the tub',
              see: 'You fill the cold-water tub in the shade before practice, set the rectal thermometer beside it, and check that the phone has a signal for 911.',
            },
          ],
          record: 'In your own words: how would you explain the change to a coach who wants a full practice?',
          after: 'Prevention is quiet. Nobody notices the heat stroke that did not happen, and that is the job done well.',
        },
      },
      { say: 'Write your changes on the practice plan and sign it. If something happens later, the record shows what you measured and what you decided.' },
      {
        note: {
          prompt: 'Which two heat mistakes do you think are easiest to make, and how would you catch each one?',
          example: 'Trusting an ear thermometer: keep only a rectal one in the heat kit. Waiting for the ambulance: fill the tub before practice.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the athlete who asks you about a pill, a powder or an inhaler.' },
    ],
    recap: [
      'WBGT counts humidity, sun and wind. Use your region\'s table to shorten practice, add breaks and remove gear, and stop outdoor work at the top.',
      'High school heat acclimatization: days 1–5 one practice up to 3 hours, gear added slowly, full pads from day 6, and no back-to-back double days.',
      'Sweat rate = weight lost + fluid drunk, per hour. Aim to lose under 2% of body weight, and never gain weight during exercise.',
      'Catch the deadly mistakes: wrong thermometer, ice bags instead of immersion, a confused athlete left alone, transport before cooling.',
    ],
    words: [
      { term: 'WBGT', means: 'wet bulb globe temperature: one number for heat stress that counts air, humidity, sun and wind' },
      { term: 'heat index', means: 'how hot it feels in the shade from air temperature and humidity; not the same as WBGT' },
      { term: 'acclimatization', means: 'the body\'s adaptation to heat over about 10 to 14 days of training in it' },
      { term: 'sweat rate', means: 'how much fluid an athlete sweats in an hour, from weight lost plus fluid drunk' },
      { term: 'hyponatremia', means: 'low blood sodium; in sport, often from drinking far more than is sweated' },
    ],
    homework: {
      deed: 'Measure your own sweat rate in a normal workout',
      how: '1. Before your usual workout of 45 to 60 minutes (nothing harder than normal for you), use the toilet and weigh yourself in light clothing. 2. Train, and write down everything you drink. 3. Towel dry and weigh again in the same clothing. 4. Work out your sweat rate and the percent of body weight you lost. 5. Look up today\'s WBGT or heat index for your area and write it beside your result.',
      link: 'https://ksi.uconn.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'smed301-7',
    title: 'Practice: checking medicines and supplements',
    minutes: 13,
    goals: [
      'Run the same five-step check on any medicine or supplement',
      'Name the everyday medicines that most often cause anti-doping trouble',
      'Work out a caffeine dose per kilogram and answer an athlete in writing',
    ],
    steps: [
      {
        say: 'Athletes ask "Can I take this?" more than almost anything else. Today you practice a routine that gives a safe answer every time.',
        board: {
          title: 'SMED 301 · Lesson 7: The pill, the powder, the inhaler',
          lines: [
            'One routine for every product',
            'Everyday medicines that cause trouble',
            'Pre-workouts and caffeine math',
            'Answering an athlete in writing',
          ],
        },
      },
      {
        say: 'Here is the routine. It is the same for a cold tablet, a protein powder or a cream. Never skip a step because the product looks harmless.',
        board: {
          title: 'Check every product the same way',
          lines: [
            '1 Which rules apply? WADA, the NCAA, a league, or none',
            '2 The exact name, ingredients and dose, from the label',
            '3 Medicines: look it up, for example on Global DRO',
            '4 Supplements: a third-party seal, or advise against',
            '5 Write down the answer, the date and the source',
          ],
        },
      },
      { say: 'Rules differ by level. Olympic sport follows WADA. U.S. college sport follows the NCAA\'s banned list, which is not the same. Check which applies.' },
      { say: 'Ask about everything: gummies, shots, gels and creams count too. Athletes often forget to mention what they do not think of as medicine.' },
      {
        say: 'A few ordinary medicines cause most of the trouble. Know them, and you will catch most problems before they happen.',
        board: {
          title: 'Everyday medicines to check',
          lines: [
            'Decongestants: pseudoephedrine is limited in competition',
            'ADHD stimulants: banned in competition without a TUE',
            'Asthma inhalers: some allowed within limits, some not',
            'Diuretics: banned at all times, as masking agents',
            'The WADA list changes every January 1: recheck',
          ],
        },
      },
      {
        check: {
          ask: 'A swimmer with a cold asks about a decongestant before a WADA-tested meet. What is the right move?',
          replies: [
            'Tell her all cold medicines are fine',
            'Look up the exact product on Global DRO, and involve the team physician',
            'Tell her to take half the usual dose',
          ],
          right: 1,
          why: 'Some decongestants are limited in competition. Check the exact product and dose, and leave the medical choice to the physician. Never guess, and never adjust a dose yourself.',
        },
      },
      { say: 'If a needed medicine is banned, the athlete does not just go without. A physician can apply for a therapeutic use exemption, a TUE, in advance.' },
      { say: 'Each body has its own process: USADA for U.S. Olympic sport, the NCAA for college sport. Check which one applies, and how far ahead to apply.' },
      {
        say: 'Now supplements. Pre-workout powders often hold big caffeine doses, and some have held stimulants missing from the label.',
        board: {
          title: 'Reading a pre-workout label',
          lines: [
            'Caffeine in mg per scoop: is it even listed?',
            'Proprietary blend: the amounts are hidden',
            'Names you do not know: look each one up',
            'A seal: NSF Certified for Sport, or Informed Sport',
            'A blend and no seal: advise against it',
          ],
        },
      },
      { say: 'Caffeine is not on WADA\'s Prohibited List today; it is monitored. The NCAA does ban it at very high urine levels. Health limits matter most.' },
      {
        solve: {
          title: 'The pre-workout and the coffee',
          prompt: 'One scoop of a pre-workout holds 300 mg of caffeine. A 60 kg athlete takes one scoop, then drinks a large coffee with about 200 mg. How many mg of caffeine per kg of body weight is that? Round to one decimal place.',
          answer: 8.3,
          tolerance: 0.1,
          unit: 'mg per kg',
          hints: [
            'Add the two: 300 + 200 mg.',
            'Divide 500 mg by 60 kg.',
          ],
          solution: '300 + 200 = 500 mg of caffeine. 500 ÷ 60 = 8.3 mg per kg.',
          after: 'Studies use about 3 to 6 mg per kg. This is well above that, and past the 400 mg a day the FDA cites for healthy adults.',
        },
      },
      { say: 'At that dose expect a racing heart, shaky hands, an upset stomach and a bad night\'s sleep. More is not better.' },
      {
        check: {
          ask: 'A label says "proprietary energy blend, 2,000 mg" and has no seal. What is the safest advice?',
          replies: [
            'It is natural, so it is fine',
            'You cannot tell what or how much is inside, so advise against it',
            'Take half a scoop to be safe',
          ],
          right: 1,
          why: 'A blend hides the amount of each ingredient, and without a third-party seal no one has tested it for banned substances. Half of an unknown is still unknown.',
        },
      },
      { say: 'You do not prescribe. You check, explain the rule, and send medical questions to the physician. That keeps you inside your role.' },
      {
        code: {
          title: 'Answer the athlete in writing',
          kind: 'write',
          prompt: 'A college soccer player texts: "Can I take this pre-workout? It has a proprietary blend and no seal." Reply in three to five sentences: say you would not approve it, why, and that you will check with the team physician.',
          starter: 'Sure, go for it.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Explains the blend or label problem', uses: 'blend|label', flags: 'i' },
            { name: 'Mentions a seal or testing', uses: 'seal|certified|third-party|tested', flags: 'i' },
            { name: 'Brings in the physician', uses: 'physician|doctor', flags: 'i' },
            { name: 'Does not just say yes', lacks: 'go for it|\\bsure\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: a clear "I would not take this one." Sentence two: what a blend hides.',
            'Then what no seal means, and that you will ask the team physician and get back to them.',
          ],
          solution: 'I would not take this one. A proprietary blend hides how much of each ingredient is inside, so neither of us knows the dose. With no third-party seal, nobody has tested it for banned substances either. I will check with our team physician and get back to you before Friday.',
          review: 'A clear no, the reason (hidden amounts, no testing), and a handoff to the physician, in a calm and friendly tone.',
          after: 'Clear, kind and inside your role. Keep a copy of that message with the date.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write down the answer, the date and the source each time an athlete asks about a product?',
          look: ['record', 'list', 'changes', 'source', 'responsible'],
          model: 'The lists change every year and the athlete is responsible for what is in their body. A dated note with the source shows what was checked and when, protects the athlete and me, and tells me when to check again.',
        },
      },
      { pause: PAUSE },
      { say: 'One more trap: products bought online or abroad. Contaminated and fake products are more common there. The routine is the same, only stricter.' },
      { say: 'Next lesson, the last of Unit 2: practice cases with young and female athletes.' },
    ],
    recap: [
      'Run five steps every time: which rules, the exact label, look up medicines, demand a seal on supplements, and write down answer, date and source.',
      'Decongestants, ADHD stimulants, some asthma inhalers and diuretics cause most trouble. A banned but needed medicine goes through a TUE.',
      'Pre-workouts can hold large hidden doses. 500 mg of caffeine for a 60 kg athlete is about 8.3 mg/kg, well above the 3–6 used in studies.',
      'You check and explain; the physician makes the medical decision.',
    ],
    words: [
      { term: 'Global DRO', means: 'a free website for checking a medicine\'s status under anti-doping rules in several countries' },
      { term: 'USADA', means: 'the U.S. Anti-Doping Agency, which runs testing and TUEs for U.S. Olympic sport' },
      { term: 'masking agent', means: 'a substance, such as a diuretic, that can hide other drugs in a test' },
      { term: 'pre-workout', means: 'a supplement taken before training, often with large amounts of caffeine' },
      { term: 'in competition', means: 'the testing period around an event, when more substances are banned' },
    ],
    homework: {
      deed: 'Run the five-step check on two real products and write it up',
      how: '1. Pick two products in your home: one medicine and one supplement (or a pre-workout or energy drink). 2. Run the five steps for each: which rules you are checking against, the exact label, the lookup, the seal, and your answer. 3. Search the NSF Certified for Sport list for the supplement. 4. Write a one-page record with the date and your sources. Take nothing new as part of this.',
      link: 'https://www.nsfsport.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'smed301-8',
    title: 'Practice: cases with young and female athletes',
    minutes: 14,
    goals: [
      'Screen for low energy availability in private, and refer kindly',
      'Apply pitch counts and rest days to a young pitcher\'s week',
      'Spot a risky landing and recommend a warm-up program',
    ],
    steps: [
      {
        say: 'Last practice lesson. Three cases, each with a common mistake in it. You will run the numbers, then decide what to say.',
        board: {
          title: 'SMED 301 · Lesson 8: Young and female athletes',
          lines: [
            'Screening for low energy, privately and kindly',
            'Pitch counts and rest days',
            'Landing and the ACL',
            'Unit 2 wrap-up',
          ],
        },
      },
      {
        say: 'Low energy is easy to miss, because athletes rarely bring it up. You find it by asking, gently and in private.',
        board: {
          title: 'Screening for low energy',
          lines: [
            'Ask in private, never in front of the team',
            'Periods: regular? Any gap of 3 months or more?',
            'Past stress fractures, weight changes, fatigue, illness',
            'Questionnaires such as the LEAF-Q help screen',
            'Never weigh athletes in public or comment on bodies',
          ],
        },
      },
      { say: 'Low energy is not always eating less on purpose. Many athletes simply do not eat enough for their training, without meaning to.' },
      { say: 'The common mistake is treating a missed period as normal for a hard-training athlete. It is common, but it is not normal. It is a reason to refer.' },
      {
        check: {
          ask: 'A cross-country runner says her periods stopped four months ago. She calls it normal for runners. What do you do?',
          replies: [
            'Agree, since it is normal for runners',
            'Treat it as a warning sign and refer her to a physician',
            'Tell her to train harder so it comes back',
          ],
          right: 1,
          why: 'Missed periods in an athlete are a warning sign of low energy availability, which can weaken bone. A physician, often with a sports dietitian, should see her.',
        },
      },
      {
        solve: {
          title: 'The gymnast\'s energy availability',
          prompt: 'A gymnast eats 1,800 kcal a day and burns 600 kcal in training. Her fat-free mass is 48 kg. What is her energy availability, in kcal per kg of fat-free mass per day?',
          answer: 25,
          unit: 'kcal/kg FFM/day',
          hints: [
            'Subtract the training calories from what she eats: 1,800 − 600.',
            'Divide 1,200 by her fat-free mass of 48 kg.',
          ],
          solution: '1,800 − 600 = 1,200 kcal left for the body. 1,200 ÷ 48 = 25 kcal per kg of fat-free mass per day. That is under about 30, which is low.',
          after: 'Twenty-five is low. The next step is a referral, said kindly, not a lecture.',
        },
      },
      { say: 'The answer is a referral, not a diet plan from you. A physician and a sports dietitian treat it together, sometimes with a mental health professional.' },
      { say: 'Say it kindly: "I ask everyone this. Missed periods can affect your bones, and a doctor can help you keep training well."' },
      {
        say: 'Next, young pitchers. Overuse is the common injury, and the pitch count is the tool. Little League sets limits by age, and rest by pitches thrown.',
        board: {
          title: 'Little League rest days (ages 14 and under)',
          lines: [
            '66 or more pitches: 4 calendar days of rest',
            '51–65 pitches: 3 days',
            '36–50 pitches: 2 days',
            '21–35 pitches: 1 day; 1–20: no rest day required',
            'Daily limit: ages 11–12, 85 pitches; 13–16, 95',
          ],
        },
      },
      { say: 'Parents and coaches often count differently. Agree before the season who keeps the official count, and write it down.' },
      { say: 'Pitch Smart, from MLB and USA Baseball, adds more: never pitch while tired, and take at least four months a year off competitive pitching.' },
      {
        check: {
          ask: 'A coach says his 12-year-old threw 80 pitches on Saturday and feels fine, so he can pitch again on Monday. What do the rules say?',
          replies: [
            'Fine, since he feels good',
            'No: 66 or more pitches means 4 calendar days of rest',
            'He may pitch Monday, but only 20 pitches',
          ],
          right: 1,
          why: '80 pitches puts him in the top band: 4 calendar days of rest, so Thursday at the earliest. Feeling fine does not mean the elbow has recovered.',
        },
      },
      {
        solve: {
          title: 'Rest after Saturday\'s game',
          prompt: 'A 12-year-old pitches 58 pitches on Saturday. Under Little League\'s rules for ages 14 and under, how many calendar days of rest must he have before he pitches again?',
          answer: 3,
          unit: 'days',
          hints: [
            'Find the band on the board that holds 58.',
            '58 is between 51 and 65.',
          ],
          solution: '58 pitches falls in the 51–65 band, which requires 3 calendar days of rest.',
          after: 'Count pitches in a written log, not from memory. One person counts, every game.',
        },
      },
      {
        say: 'Last, knees. Female athletes in cutting and jumping sports tear the ACL several times as often as males. Much of the risk is in how they land.',
        board: {
          title: 'Landing and the ACL',
          lines: [
            'Risky: knees cave inward on landing (valgus)',
            'Risky: landing stiff, on nearly straight legs',
            'Better: land softly, knees over toes, hips back',
            'Warm-ups such as FIFA 11+ cut injuries in studies',
            'About 20 minutes, at least twice a week',
          ],
        },
      },
      {
        lab: {
          title: 'Watching a drop landing',
          at: 0,
          intro: 'Come to the demonstration table. Bea will step off a low box and land, and you are going to watch her knees.',
          steps: [
            {
              do: 'Watch her first landing from the front',
              see: 'As she lands, both knees fall inward toward each other, and she lands stiff, with very little bend at the hips or knees.',
            },
            {
              do: 'Name what you saw',
              ask: 'What is the main fault?',
              replies: [
                'Knee valgus: the knees caving inward',
                'Landing too softly',
                'Arms held too high',
              ],
              right: 0,
              why: 'Knees caving inward on landing, called dynamic valgus, loads the ACL. It is a target for training, not a diagnosis.',
            },
            {
              do: 'Cue her: "Land quietly, knees over toes"',
              see: 'On the next landing her knees stay over her toes, her hips sink back, and the landing is much quieter.',
            },
            {
              do: 'Decide what to recommend',
              ask: 'What do you suggest to her coach?',
              replies: [
                'A neuromuscular warm-up such as FIFA 11+, at least twice a week',
                'Stop jumping for the season',
                'Nothing more; one cue fixed it for good',
              ],
              right: 0,
              why: 'One cue helps today. A regular warm-up program builds the habit, and in studies it lowers ACL and other leg injuries.',
            },
          ],
          record: 'In your own words: what changed between her two landings?',
          after: 'You just ran a quick movement screen. Trainers and coaches do this every preseason.',
        },
      },
      { say: 'Screen everyone, not only the girls. Boys with poor landings get hurt too, and the same warm-up helps them.' },
      {
        note: {
          prompt: 'Write the question you would ask a tired female runner about her energy and periods, and how you would ask it kindly.',
          example: 'In private: "I ask all my runners this. Have your periods been regular this season? Missed periods can affect your bones."',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Unit 2. You worked heart screens, heat, products and these cases. Next unit, you do this work the way it is done on the job.' },
    ],
    recap: [
      'Ask about energy and periods in private. A missed period is common in athletes but not normal: refer to a physician.',
      'Energy availability of (1,800 − 600) ÷ 48 = 25 kcal/kg FFM/day is low. The answer is a referral, not your diet plan.',
      'Little League, ages 14 and under: 66+ pitches, 4 days of rest; 51–65, 3; 36–50, 2; 21–35, 1. Log every pitch.',
      'Knees caving in and stiff landings load the ACL. A warm-up such as FIFA 11+, twice a week or more, lowers injuries.',
    ],
    words: [
      { term: 'LEAF-Q', means: 'the Low Energy Availability in Females Questionnaire, a screening tool' },
      { term: 'pitch count', means: 'the number of pitches thrown in a day, used to set limits and rest' },
      { term: 'Pitch Smart', means: 'MLB and USA Baseball guidelines for young pitchers\' health' },
      { term: 'dynamic valgus', means: 'the knees caving inward during landing or cutting' },
      { term: 'FIFA 11+', means: 'a 20-minute neuromuscular warm-up program shown to lower leg injuries' },
    ],
    homework: {
      deed: 'Build a pitch-count log that works out rest days by itself',
      how: '1. Open Excel or Google Sheets. 2. Make columns: date, pitcher ID (no names), age, pitches, rest days required, next day allowed. 3. Write a formula for rest days from the Little League bands on the board (an IFS or nested IF), and one that adds them to the date. 4. Enter ten made-up games and check three rows by hand. 5. Compare your bands with the Pitch Smart page and note one difference.',
      link: 'https://www.mlb.com/pitch-smart',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'smed301-9',
    title: 'On the job: running a preseason PPE day',
    minutes: 14,
    goals: [
      'Lay out a station-based PPE day and plan how long it will take',
      'Keep the history and exam private and share only the clearance',
      'Run a vitals and vision station and flag what needs a physician',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Each lesson is a real case, done with the tools and forms of the trade, and told to someone at the end.',
        board: {
          title: 'SMED 301 · Lesson 9: A preseason PPE day',
          lines: [
            'Unit 3: the work as it is done for pay',
            'The case: 120 athletes in one evening',
            'Stations, forms and timing',
            'Privacy: what the coach sees, and what stays private',
          ],
        },
      },
      { say: 'The case. A high school athletic trainer tells you: "We screen 120 fall athletes on Tuesday night. Help me set it up, and run the vitals station."' },
      {
        say: 'Large schools often run a station-based PPE: the athletes move through stations, each run by the right person. Here is a common layout.',
        board: {
          title: 'Station-based PPE',
          lines: [
            '1 Check-in: the signed history form, reviewed for flags',
            '2 Vitals: height, weight, blood pressure, pulse',
            '3 Vision: an eye chart, each eye',
            '4 Physician exam: heart, lungs, joints, other systems',
            '5 Checkout: clearance decided and signed',
          ],
        },
      },
      { say: 'Each athlete brings a history form filled out at home, signed by a parent if under 18. Many schools use the national PPE form, 5th edition.' },
      { say: 'Who may sign the clearance? Physicians, and in most states physician assistants and nurse practitioners. A few allow others. Check your state.' },
      {
        say: 'Timing matters. The physician exam is the slow station, so it sets the pace for the whole night. Plan around the bottleneck.',
      },
      {
        solve: {
          title: 'How long the night will run',
          prompt: '120 athletes must pass through the physician exam. Each exam takes about 6 minutes, and 3 examiners work at once. How many minutes will the exam station need?',
          answer: 240,
          unit: 'minutes',
          hints: [
            'Total exam minutes for one examiner: 120 × 6.',
            '720 minutes of exams, shared among 3 examiners.',
          ],
          solution: '120 × 6 = 720 exam minutes. Shared by 3 examiners: 720 ÷ 3 = 240 minutes, or 4 hours. Add a fourth examiner, or split the night into two sessions.',
          after: 'Four hours is too long for one evening. That is why you do the math a week ahead, not on the night.',
        },
      },
      {
        say: 'Now privacy. The history and the exam are health records. The coach and the school get one page: the clearance, and nothing more.',
        board: {
          title: 'Who sees what',
          lines: [
            'History and exam pages: kept with the medical record',
            'Clearance page only: to the school and the coach',
            'The exam in a private area, with a chaperone',
            'School health records: usually under FERPA in the U.S.',
            'A clinic\'s records: under HIPAA',
          ],
        },
      },
      {
        check: {
          ask: 'The football coach asks to read every player\'s full PPE form "so I know my team." What do you give him?',
          replies: [
            'The full forms, since he is responsible for them',
            'The clearance page for each athlete, and nothing more',
            'Only the forms of the starters',
          ],
          right: 1,
          why: 'The clearance tells the coach who may play and with what limits. The history and the exam stay private with the medical record. That is how the national PPE form is designed.',
        },
      },
      {
        lab: {
          title: 'The vitals and vision station',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing a 16-year-old volleyball player at your vitals and vision station.',
          steps: [
            {
              do: 'Take her blood pressure',
              see: 'With the right cuff, seated, after the walk from check-in: 138/86. She says she ran here because she was late.',
            },
            {
              do: 'Decide about the reading',
              ask: 'What do you do with 138/86?',
              replies: [
                'Flag her as having high blood pressure',
                'Let her rest 5 minutes, then measure again',
                'Ignore it, since she is young',
              ],
              right: 1,
              why: 'One high reading after a rush is not a diagnosis. Rest, then recheck. If it stays high, the physician decides on a follow-up on another day.',
            },
            {
              do: 'Recheck after 5 minutes',
              see: 'Seated and calm, it reads 118/74. You write both readings, with the times.',
            },
            {
              do: 'Test her vision with the eye chart',
              see: 'Right eye 20/20. Left eye 20/50, and she has no glasses with her.',
            },
            {
              do: 'Decide about her vision',
              ask: 'What do you do with 20/50 in one eye?',
              replies: [
                'Flag it for the physician, who may refer her to an eye doctor',
                'Nothing; one good eye is enough',
                'Not clear her for any sport',
              ],
              right: 0,
              why: 'Vision worse than 20/40 in either eye is usually referred. The physician decides, and may also talk about protective eyewear for her sport.',
            },
          ],
          record: 'In your own words: why did you write both blood pressure readings and the times?',
          after: 'Good station work. You measured, rechecked, wrote it down, and passed the decisions to the right person.',
        },
      },
      { say: 'Notice your role at that station: measure, recheck, record, and flag. The physician makes the clearance decision.' },
      { say: 'At checkout, a few athletes will be "not cleared pending evaluation." Give them, and a parent, a clear next step: who to see, and what to bring back.' },
      {
        check: {
          ask: 'An athlete is not cleared pending a heart evaluation. What should she leave the PPE with?',
          replies: [
            'Nothing; the school will call her',
            'A clear written next step: whom to see, and what to bring back',
            'A note to the coach listing her condition',
          ],
          right: 1,
          why: 'A clear next step keeps her from falling through the cracks. The coach learns only that she is not yet cleared, not why.',
        },
      },
      { say: 'Ethics: a PPE day is fast, but every athlete is a person. Private exams, a chaperone, and a kind word to the nervous ones are part of the job.' },
      {
        say: 'After the night, the trainer sends one short report to the athletic director. Numbers only, no names, and the follow-ups to watch.',
        board: {
          title: 'The report to the athletic director',
          lines: [
            'Screened: 120 · Cleared: 112',
            'Cleared with recommendations: 5',
            'Not cleared pending evaluation: 3 (follow-up list kept)',
            'Next year: add one examiner; start 30 minutes earlier',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the coach get only the clearance page, and not the whole form?',
          look: ['private', 'record', 'clearance', 'need', 'history'],
          model: 'The history and exam are private health records. The coach needs only to know who may play and with what limits, which the clearance page gives. Sharing more is not needed and breaks the athlete\'s trust and privacy rules.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the emergency plan. You will walk a field, find the gaps, and run an AED drill against the clock.' },
    ],
    recap: [
      'A station PPE runs check-in, vitals, vision, physician exam and checkout. The slowest station sets the pace: plan it ahead.',
      '120 athletes × 6 minutes ÷ 3 examiners = 240 minutes. Add examiners or a second night.',
      'History and exam pages stay with the medical record. The coach and school get the clearance page only.',
      'At vitals: measure, recheck, record and flag. Vision worse than 20/40 in either eye is usually referred.',
    ],
    words: [
      { term: 'station-based PPE', means: 'a screening night where athletes move through stations, each run by the right person' },
      { term: 'clearance form', means: 'the single page that tells the school whether an athlete may play, and with what limits' },
      { term: 'FERPA', means: 'the U.S. law that protects student education records, including most school health records' },
      { term: 'HIPAA', means: 'the U.S. law that protects health information held by clinics, physicians and insurers' },
      { term: 'chaperone', means: 'a second person present during a physical exam, for the athlete\'s comfort and safety' },
    ],
    homework: {
      deed: 'Plan a PPE night on one page, with stations, staff and timing',
      how: '1. Look up your state high school athletic association\'s PPE rules: which form, how often, and who may sign. 2. Sketch a floor plan for a school gym with five stations. 3. For 150 athletes, work out how many examiners you need to finish the exam station in 3 hours at 6 minutes an exam. 4. Write who sees which page. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'smed301-10',
    title: 'On the job: the emergency plan and the AED drill',
    minutes: 14,
    goals: [
      'Review a venue\'s emergency action plan and find its gaps',
      'Time an AED drill against the goal of a shock within 3 to 5 minutes',
      'Write a short debrief that names a gap and its fix',
    ],
    steps: [
      {
        say: 'Today\'s case. You start as a new high school athletic trainer in July. Your first job: make sure the emergency plan works before the first practice.',
        board: {
          title: 'SMED 301 · Lesson 10: The plan and the drill',
          lines: [
            'The emergency action plan, venue by venue',
            'Walking the field: finding the gaps',
            'The AED drill, against the clock',
            'The debrief email',
          ],
        },
      },
      {
        say: 'An emergency action plan, an EAP, is written for each venue. It says who does what, where the gear is, and how EMS gets in.',
        board: {
          title: 'What a venue EAP holds',
          lines: [
            'The street address and the gate EMS should use',
            'Where the AED, the cold tub and the phone are',
            'Roles: care, call 911, fetch the AED, meet EMS',
            'Posted at the venue; shared with coaches and EMS',
            'Rehearsed at least once a year, and dated',
          ],
        },
      },
      { say: 'National athletic training and medical groups recommend a written EAP for every venue, and many states now require one. Check your state.' },
      { say: 'The plan is only as good as the drill. A plan in a binder that no one has practiced fails on the worst day.' },
      {
        say: 'Walk the field with the plan in your hand. Look for the gaps people really find.',
        board: {
          title: 'Gaps found on walk-throughs',
          lines: [
            'The gate on the plan is locked, and no one has the key',
            'The AED is in a building that closes at 4 PM',
            'No cell signal on the far practice field',
            'Coaches never told where the AED is',
            'The address on the plan is the school\'s, not the field\'s',
          ],
        },
      },
      {
        check: {
          ask: 'On your walk-through, the gate named for EMS is padlocked, and only the custodian has the key. What is the fix?',
          replies: [
            'Nothing; EMS can climb the fence',
            'Get keys to the staff on site, or name an unlocked gate, and update the plan',
            'Remove the gate from the plan and say nothing',
          ],
          right: 1,
          why: 'Every minute counts in an arrest. The person on site must be able to open the way in, and the written plan must match the real field.',
        },
      },
      { say: 'Recall the goal from Lesson 2: a shock within 3 to 5 minutes of collapse. On a big campus, the walk to the AED can eat that up.' },
      {
        solve: {
          title: 'How far is the AED?',
          prompt: 'The AED hangs in the field house, 220 meters from the far practice field. A runner jogs there and back at about 4 meters a second. How many seconds does the round trip take?',
          answer: 110,
          unit: 'seconds',
          hints: [
            'There and back is 2 × 220 meters.',
            '440 meters ÷ 4 meters a second.',
          ],
          solution: 'Round trip: 2 × 220 = 440 m. 440 ÷ 4 = 110 seconds, nearly 2 minutes, before the pads are even on. Add the time to notice, call and attach.',
          after: 'Nearly two minutes on the run alone. Many programs put an AED right at the field during practice for exactly this reason.',
        },
      },
      {
        lab: {
          title: 'The AED drill',
          at: 0,
          intro: 'Come to the demonstration table. The training manikin is on the floor and the AED is on the wall. I start the clock when he "collapses."',
          steps: [
            {
              do: 'Check him and call for help',
              see: 'No response, no normal breathing. You point: "You, call 911 and send them to Gate B. You, bring the AED." The clock reads 0:20.',
            },
            {
              do: 'Start chest compressions',
              see: 'Hard and fast: 100 to 120 a minute, at least 2 inches deep, letting the chest rise fully. You count out loud.',
            },
            {
              do: 'Place the pads when the AED arrives',
              ask: 'Where do the two pads go on an adult?',
              replies: [
                'Upper right chest, and lower left side',
                'Both on the center of the chest',
                'On the back of both shoulders',
              ],
              right: 0,
              why: 'One pad below the right collarbone, one on the left side below the armpit, as the pictures on the pads show. Follow the AED\'s voice prompts.',
            },
            {
              do: 'Shock when advised, then resume',
              see: 'The AED says "Shock advised. Stand clear." You check no one is touching him and press the button. The clock reads 2:50. You resume compressions at once.',
            },
            {
              do: 'Judge the time',
              ask: 'The first shock came at 2:50. Did the drill meet the goal?',
              replies: [
                'Yes: within 3 to 5 minutes of collapse',
                'No: the goal is within 30 seconds',
                'It does not matter how long it took',
              ],
              right: 0,
              why: 'Under 3 minutes meets the goal. Write the time down. Next drill, try the far field, where the run is longer.',
            },
          ],
          record: 'In your own words: which part of the drill was slowest, and how could you make it faster?',
          after: 'A real drill, timed and written down. That record is what you bring to the next staff meeting.',
        },
      },
      { say: 'Write the drill time, who took part and the date on the plan itself. That record shows the plan was really practiced.' },
      { say: 'Drill with the people who will actually be there: coaches, student trainers, and, when you can, the local EMS crew.' },
      { say: 'In heat season the plan includes the cold tub: filled, in the shade, with a thermometer, before practice starts.' },
      {
        check: {
          ask: 'How often should a venue\'s emergency plan be rehearsed?',
          replies: [
            'Only after an emergency happens',
            'At least once a year, with the people who would respond',
            'Every five years, by the school nurse alone',
          ],
          right: 1,
          why: 'Guidelines call for rehearsal at least yearly, with everyone who has a role. People change jobs, gates change locks, and AEDs move.',
        },
      },
      { say: 'Keep the AED ready too: check its status light and the pad and battery dates on a schedule, and log each check.' },
      {
        say: 'Then you tell someone. A short debrief email goes to the athletic director and the coaches: the time, the gap, the fix, who does it.',
        board: {
          title: 'The debrief email',
          lines: [
            'What we did, and the time to the first shock',
            'What went well',
            'The gap we found',
            'The fix, who owns it, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Write the debrief email',
          kind: 'write',
          prompt: 'Write a debrief email of four to six sentences to the athletic director. Today\'s drill on the main field got a first shock at 2:50. The gap: the EMS gate was locked and only the custodian had a key. Give the fix, who owns it, and when.',
          starter: 'Drill went fine.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives the time to the shock', uses: '2:50|minutes', flags: 'i' },
            { name: 'Names the gap', uses: 'gate|lock|key', flags: 'i' },
            { name: 'Gives the fix and its owner', uses: 'will|by (monday|tuesday|wednesday|thursday|friday|the)', flags: 'i' },
            { name: 'More than a one-line note', lacks: '^drill went fine\\.?$', flags: 'i' },
          ],
          hints: [
            'Start with what you did and the time: "Today we ran an AED drill on the main field..."',
            'Then what went well, the locked gate, and the fix: a key for the on-site staff by a set date, and an updated plan.',
          ],
          solution: 'Today we ran a cardiac arrest drill on the main field with the soccer coaches. The first shock came at 2:50 after the collapse, which meets our goal of under 3 to 5 minutes. Everyone knew their role and the compressions were strong. The gap was the EMS gate, which was locked, and only the custodian had a key. I will get a key for the athletic training room by Friday and update the plan. Please let me know if you would like to join the next drill.',
          review: 'A clear account: what, when, the time to shock, one gap, the fix, the owner and the date. Professional and short.',
          after: 'That email turns a drill into a fix. That is how plans get better each year.',
        },
      },
      {
        note: {
          prompt: 'Pick a field, gym or pool you know. Where is the nearest AED, and how long would it take to reach it?',
          example: 'At my gym it is by the front desk, about 60 meters from the weight room. Maybe 30 seconds there and back.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the athlete coming back after illness or a collapse, and the written plan that brings them back safely.' },
    ],
    recap: [
      'Each venue needs a written EAP: address and gate, where the AED and cold tub are, roles, posted and shared, and rehearsed at least yearly.',
      'Walk the field: locked gates, closed buildings, no signal and wrong addresses are the gaps people really find.',
      'Aim for a shock within 3 to 5 minutes. A 220 m AED run at 4 m/s takes 110 seconds before the pads go on.',
      'After a drill, email the time, the gap, the fix, its owner and the date.',
    ],
    words: [
      { term: 'EAP', means: 'emergency action plan: the written plan for an emergency at one venue' },
      { term: 'walk-through', means: 'walking a venue with the plan in hand to check that it matches reality' },
      { term: 'drill', means: 'a timed practice of the plan with the people who would respond' },
      { term: 'debrief', means: 'a short review after a drill or event: what went well, what to fix' },
      { term: 'time to first shock', means: 'the minutes from collapse to the first AED shock; the goal is 3 to 5 or less' },
    ],
    homework: {
      deed: 'Find the nearest AED at a place you train, and time the walk',
      how: '1. Pick a gym, field, pool or school you use. 2. Ask staff, or look, where the nearest AED is. 3. Walk from where you train to the AED and back, timing it with your phone. 4. Write the address and the entrance EMS would use. 5. Watch the free American Heart Association Hands-Only CPR video. Write it all on one page.',
      link: 'https://cpr.heart.org/en/cpr-courses-and-kits/hands-only-cpr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'smed301-11',
    title: 'On the job: return to play after illness and collapse',
    minutes: 14,
    goals: [
      'Use the fever and neck-check rules to decide who rests',
      'Explain the waits after mononucleosis and exertional heat stroke',
      'Write a return-to-play message a parent can follow',
    ],
    steps: [
      {
        say: 'Today\'s case is a Monday at a sports medicine clinic. The team physician hands you three charts and says, "Help me plan how each one comes back."',
        board: {
          title: 'SMED 301 · Lesson 11: Coming back safely',
          lines: [
            'A soccer player with a fever, and a final tonight',
            'A basketball player with mono',
            'A lineman, five days out of the hospital after heat stroke',
            'The written return-to-play plan',
          ],
        },
      },
      { say: 'Return to play is a medical decision. The physician signs it. Your work is the plan, the steps, the watching, and telling people clearly.' },
      {
        say: 'First chart: the soccer player. Illness is the most common reason a healthy athlete misses a day, and there is a simple rule of thumb.',
        board: {
          title: 'The neck check (a rule of thumb)',
          lines: [
            'Above the neck only: stuffy nose, mild sore throat',
            '  light training may be fine; stop if it gets worse',
            'Below the neck: chest cough, body aches, stomach',
            'Fever: no hard exercise, whatever the other symptoms',
            'A virus can inflame the heart muscle (myocarditis)',
          ],
        },
      },
      {
        check: {
          ask: 'The soccer player has a fever of 101°F, a chest cough and body aches. The final is tonight. What happens?',
          replies: [
            'He plays, since it is the final',
            'He sits out: fever and below-the-neck symptoms mean rest',
            'He plays the first half only',
          ],
          right: 1,
          why: 'Fever and whole-body symptoms are a clear "rest" under the neck check. Hard exercise with a fever raises the risk of heat illness and of a virus affecting the heart.',
        },
      },
      { say: 'If a virus does inflame the heart, U.S. cardiology guidelines keep the athlete out of competitive sport for 3 to 6 months, then test before return.' },
      {
        say: 'Second chart: mononucleosis. The danger is the spleen. Mono can swell it, and a hit or a heavy strain can rupture it.',
        board: {
          title: 'Mononucleosis and the spleen',
          lines: [
            'Mono can swell the spleen, which can rupture',
            'Most ruptures happen in the first 3 weeks of illness',
            'No contact, collision or heavy lifting: at least 3 weeks',
            'Then only once symptom-free, with the physician\'s OK',
            'Build back gradually: fitness is often low after mono',
          ],
        },
      },
      { say: 'A swollen spleen is hard to feel, even for an expert, so the clock matters. The count starts from the day symptoms began, not the day of the test.' },
      {
        solve: {
          title: 'The earliest day back to contact',
          prompt: 'The basketball player\'s mono symptoms began on September 3. Using the minimum of 21 days from the start of symptoms, on what day of September could contact practice begin at the earliest, if he is symptom-free and the physician agrees?',
          answer: 24,
          unit: 'September',
          accept: ['Sept 24', 'September 24', '24th'],
          hints: [
            'Add 21 days to September 3.',
            '3 + 21 = 24.',
          ],
          solution: 'September 3 + 21 days = September 24. That is the earliest. The physician may wait longer if he still has symptoms or a large spleen.',
          after: 'The earliest, not the promise. Say "no sooner than the 24th" to the family.',
        },
      },
      { say: 'Mono also leaves many athletes tired for weeks. Build fitness back over days, with short, easy sessions first.' },
      {
        say: 'Third chart: the lineman after heat stroke. With fast cooling, most recover fully. The return is slow on purpose.',
        board: {
          title: 'After exertional heat stroke',
          lines: [
            'Rest: at least a week after release from medical care',
            'A physician follow-up, often with blood tests',
            'Light exercise in a cool place, then longer and harder',
            'Then back into the heat, step by step, over weeks',
            'Full return once the heat is tolerated well',
          ],
        },
      },
      {
        check: {
          ask: 'The lineman was released from the hospital five days ago and feels great. He wants to practice in pads tomorrow. What is the answer?',
          replies: [
            'Yes, since he feels great',
            'Not yet: at least a week of rest, a follow-up, then a gradual return',
            'Yes, but only in the afternoon heat, to toughen him up',
          ],
          right: 1,
          why: 'Feeling well is not the test. Current guidelines call for at least a week of rest after release, a physician follow-up, and a slow return, cool before hot.',
        },
      },
      { say: 'Some athletes do a heat tolerance test in a lab before full return. The physician decides whether one is needed.' },
      {
        say: 'Each return goes on paper. A clear plan lets the athlete, the family and the staff all see the same steps.',
        board: {
          title: 'The written return-to-play plan',
          lines: [
            'The physician\'s written clearance to begin',
            'Steps, each with a goal and a minimum time',
            'What stops progress and sends them back a step',
            'Copies to the athlete and family',
            'The coach is told the stage, not the diagnosis',
          ],
        },
      },
      { say: 'Shared decision-making means the athlete and family understand the risks and the plan, and their questions are answered before anyone signs.' },
      {
        code: {
          title: 'The message to a parent',
          kind: 'write',
          prompt: 'Write three to five sentences to the mother of the basketball player with mono. His symptoms began September 3. Explain why he must avoid contact, the earliest date he could return, and that the physician has the final say.',
          starter: 'He can play when he feels better.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Explains the spleen risk', uses: 'spleen', flags: 'i' },
            { name: 'Gives the earliest date', uses: '24', flags: 'i' },
            { name: 'Says the physician decides', uses: 'physician|doctor', flags: 'i' },
            { name: 'Does not tie return to feeling better alone', lacks: 'when he feels better', flags: 'i' },
          ],
          hints: [
            'Start with the reason: mono can swell the spleen, and a hit can rupture it.',
            'Then the date (no sooner than September 24), that he must be symptom-free, and that the physician gives the final OK.',
          ],
          solution: 'Mono can make the spleen swell, and a hard hit in basketball could rupture it, which is a serious emergency. For that reason he should avoid contact and heavy training for at least three weeks from when his symptoms began. That means no sooner than September 24, and only if he has no symptoms by then. The team physician will see him and give the final OK before he returns.',
          review: 'Plain words, the real reason, the earliest date, and who makes the decision, in a calm tone.',
          after: 'Plain, kind and exact. A parent can put that on the fridge.',
        },
      },
      {
        note: {
          prompt: 'Which of the three athletes would be hardest to hold out, and what would you say to them?',
          example: 'The lineman. He feels fine. I would show him the written steps and say each one is a step closer, not a punishment.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the paperwork and the pressure. Notes, exemptions, and what you do when a coach wants a player cleared.' },
    ],
    recap: [
      'The neck check: above the neck, light training may be fine; below the neck or any fever, rest. Myocarditis means 3 to 6 months out.',
      'Mono can swell the spleen: no contact or heavy training for at least 3 weeks from symptom onset, then only symptom-free with physician OK.',
      'After heat stroke: at least a week of rest after release, a follow-up, then a gradual return, cool before hot.',
      'Write the return plan: clearance, steps, stop signs, copies to the family. The coach hears the stage, not the diagnosis.',
    ],
    words: [
      { term: 'return to play', means: 'the decision and stepwise plan that brings an athlete back to full sport' },
      { term: 'neck check', means: 'a rule of thumb: above-the-neck symptoms may allow light training; below the neck or fever means rest' },
      { term: 'myocarditis', means: 'inflammation of the heart muscle, often after a virus; a reason to stop sport for months' },
      { term: 'mononucleosis', means: 'a viral illness, often from the Epstein-Barr virus, that can swell the spleen' },
      { term: 'shared decision-making', means: 'deciding together with the athlete and family, with the risks and choices made clear' },
    ],
    homework: {
      deed: 'Write a return-to-play plan template on one page',
      how: '1. Make a one-page template for a made-up athlete (no real names): reason out, physician clearance (date, name), steps with goals and minimum times, stop signs, who gets a copy. 2. Fill it in for the heat stroke case from today, using a trusted source such as the Korey Stringer Institute for the steps. 3. Write the one line the coach would be told. Keep the page.',
      link: 'https://ksi.uconn.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'smed301-12',
    title: 'On the job: notes, exemptions and pressure to clear',
    minutes: 14,
    goals: [
      'Write a SOAP note that keeps fact and judgment apart',
      'Walk an athlete\'s TUE through the steps, on time',
      'Hold firm when a coach pushes to clear a player',
    ],
    steps: [
      {
        say: 'Today\'s case is one week in a college sports medicine office. A sick player, an exemption to file, and a coach who wants his star back.',
        board: {
          title: 'SMED 301 · Lesson 12: Notes, TUEs and pressure',
          lines: [
            'The SOAP note',
            'A therapeutic use exemption, on time',
            'Who decides, and who is told',
            'Unit 3 wrap-up',
          ],
        },
      },
      {
        say: 'Every visit gets a note. The common format in medicine is the SOAP note: four parts, always in the same order.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S, Subjective: what the athlete tells you',
            'O, Objective: what you measure and see',
            'A, Assessment: the clinical judgment, within your scope',
            'P, Plan: what is done next, by whom, and when',
            'Sign, date and time it; correct with a dated addendum',
          ],
        },
      },
      { say: 'Keep each part in its place. "My throat hurts" is S. A temperature of 101.2°F is O. Mixing them makes a note hard to trust.' },
      {
        check: {
          ask: 'Which line belongs under O, Objective?',
          replies: [
            'Athlete says he feels awful',
            'Temperature 101.2°F, resting pulse 96',
            'Athlete was lazy in warm-up',
          ],
          right: 1,
          why: 'Objective means measured or seen. What the athlete says is Subjective, and "lazy" is a judgment that does not belong in a medical record at all.',
        },
      },
      { say: 'Write the note the same day. Never erase or change an old entry; add a dated correction. A note may be read years later, even by a lawyer.' },
      {
        code: {
          title: 'Write the SOAP note',
          kind: 'write',
          prompt: 'Write a SOAP note, one line for each of S:, O:, A: and P:. Tuesday: a forward says his throat is sore and his body aches since yesterday. You measure 101.2°F and a pulse of 96. He is held out, and sent to the team physician at 2 PM.',
          starter: 'Kid is sick. Benched him.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Has an S: line', uses: '(^|\\n)\\s*S:', flags: 'i' },
            { name: 'Has an O: line', uses: '(^|\\n)\\s*O:', flags: 'i' },
            { name: 'Has an A: line', uses: '(^|\\n)\\s*A:', flags: 'i' },
            { name: 'Has a P: line', uses: '(^|\\n)\\s*P:', flags: 'i' },
            { name: 'Gives the temperature', uses: '101\\.2', flags: 'i' },
            { name: 'Refers to the physician', uses: 'physician|doctor', flags: 'i' },
            { name: 'No slang or blame', lacks: '\\bkid\\b|benched|lazy', flags: 'i' },
          ],
          hints: [
            'S: what he states. O: the temperature and pulse.',
            'A: fever with symptoms below the neck, not fit to train. P: held out, physician at 2 PM, recheck tomorrow.',
          ],
          solution: 'S: Athlete states sore throat and body aches since yesterday.\nO: Temperature 101.2°F, resting pulse 96.\nA: Fever with symptoms below the neck; not fit for practice or competition today.\nP: Held from practice and tonight\'s game. Seen by the team physician at 2 PM today. Recheck tomorrow before practice.',
          review: 'Four labeled parts, facts in S and O, a judgment within scope in A, and a plan with times in P.',
          after: 'Anyone on the staff could pick that up tomorrow and know exactly where things stand.',
        },
      },
      {
        say: 'Second case: a sprinter on a prescribed ADHD stimulant qualifies for a national meet tested under WADA rules. She needs a TUE before she races.',
        board: {
          title: 'The TUE, step by step',
          lines: [
            'Her own physician completes the TUE application',
            'Attach the records: diagnosis, tests, treatment history',
            'Apply to the body that tests: USADA in the U.S.',
            'Apply at least 30 days before the competition',
            'Keep the approval, and note when it expires',
          ],
        },
      },
      { say: 'A TUE is granted when the need is real, the drug gives no boost beyond normal health, and there is no reasonable allowed alternative.' },
      {
        solve: {
          title: 'The TUE deadline',
          prompt: 'The national meet starts on July 15. The TUE should be filed at least 30 days before. What is the latest day in June to file it?',
          answer: 15,
          unit: 'June',
          accept: ['June 15', 'June 15th', '15th'],
          hints: [
            'June has 30 days. Count back 30 days from July 15.',
            'July 15 minus 15 days is June 30; 15 more days back is June 15.',
          ],
          solution: 'From June 15 to July 15 is 30 days, since June has 30 days. So June 15 is the latest. File earlier if you can: missing records slow it down.',
          after: 'Put the deadline on the calendar the day she qualifies, not the week of the meet.',
        },
      },
      { say: 'Most U.S. college athletes are tested by the NCAA instead, which has its own process for ADHD medicine. Check which body applies.' },
      {
        say: 'Third case: the pressure. It is rivalry week. The coach says, "He is my best player. Just clear him." The player has a fever.',
        board: {
          title: 'Who decides, and who is told',
          lines: [
            'Medical decisions: the team physician and trainer',
            'NCAA Division I rules give them independent authority',
            'The coach is told the status: out, limited or full',
            'Details only with the athlete\'s written permission',
            'Document the conversation in the athlete\'s record',
          ],
        },
      },
      {
        check: {
          ask: 'The coach insists, "Just clear him, it is the rivalry game." The player still has a fever. What do you do?',
          replies: [
            'Clear him, since the coach is your boss',
            'Hold him out, explain the rule calmly, and involve the team physician',
            'Let him play but say nothing in the notes',
          ],
          right: 1,
          why: 'The medical decision is not the coach\'s. Stay calm, explain the reason without private details, bring in the physician, and write it down.',
        },
      },
      { say: 'Say it calmly: "Coach, I want him back too. He has a fever today, and that is a medical hold. The doctor will see him at two, and I will call you."' },
      { say: 'Ethics are the core of the work: the athlete\'s health first, privacy kept, honesty in every note, and never stepping outside your scope.' },
      {
        explain: {
          ask: 'In your own words: why does the medical staff, and not the coach, decide who is cleared to play?',
          look: ['health', 'independent', 'pressure', 'physician', 'win'],
          model: 'A coach is under pressure to win and is not trained to judge the medical risk. The physician and athletic trainer decide on health alone, independently, and the coach is told the status. That protects the athlete and the team.',
        },
      },
      { say: 'Under all of it is trust. Athletes tell you the truth only if they know you will keep it private and act for their health.' },
      { pause: PAUSE },
      { say: 'That ends Unit 3. Next is Unit 4, your project. Over four lessons you will build a real emergency plan for a place you train, and keep it.' },
    ],
    recap: [
      'A SOAP note: S what the athlete says, O what you measure, A the judgment within scope, P the plan. Same day, signed, never erased.',
      'A TUE needs real need, no boost beyond normal health and no allowed alternative. File with USADA at least 30 days before the event.',
      'The physician and trainer make medical decisions; the coach is told the status, not the details.',
      'Under pressure: stay calm, explain, involve the physician, and document the conversation.',
    ],
    words: [
      { term: 'SOAP note', means: 'a medical note in four parts: Subjective, Objective, Assessment, Plan' },
      { term: 'addendum', means: 'a dated addition to a record, used to correct it without erasing the original' },
      { term: 'scope of practice', means: 'what a professional is licensed and trained to do' },
      { term: 'independent medical care', means: 'the rule that medical staff, not coaches, make health decisions about athletes' },
      { term: 'medical hold', means: 'keeping an athlete out of play until a medical problem is cleared' },
    ],
    homework: {
      deed: 'Write three practice SOAP notes and a script for a hard talk',
      how: '1. Make up three short cases from this class (a fever, a high blood pressure reading, a heat cramp), with no real people. 2. Write a SOAP note for each, one line per part. 3. Write a four-sentence script for telling a coach that a player is held out, giving the status but no private details. 4. Read USADA\'s TUE page and note the steps. Keep all of it.',
      link: 'https://www.usada.org/athletes/substances/tue/',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'smed301-13',
    title: 'Your project, part 1: plan a venue safety plan',
    minutes: 13,
    goals: [
      'Choose one real place you train and set the scope of the project',
      'List what you must find out, and the sources you will trust',
      'Budget the minutes to a first shock and plan four sittings',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. Over four lessons you will build one real thing and keep it: a safety plan for a place where you train.',
        board: {
          title: 'SMED 301 · Lesson 13: Plan your project',
          lines: [
            'The project: a one-page emergency plan and heat card',
            'For one real place you use: a gym, field, pool or court',
            'Plan it, do it, check it, finish and show it',
            'Today: choose the place, the scope and the sources',
          ],
        },
      },
      { say: 'Why this project? Because the plan you reviewed in Lesson 10 is the one thing every venue needs and many do not have. You will make one that is real.' },
      {
        say: 'Choose your place well. It should be one you use every week, that you can walk freely, and with someone in charge you can talk to.',
        board: {
          title: 'Choosing the place',
          lines: [
            'A place you use weekly: your gym, a park field, a pool',
            'You can walk all of it, at the times people train there',
            'Someone in charge: a manager, a coach, a pool director',
            'Ask them first: "May I draft a plan and show it to you?"',
            'Not yours to test: never touch their AED or alarms',
          ],
        },
      },
      { say: 'Ask permission before you start. Most managers say yes, and some will hand you the plan they already have. That is a great place to begin.' },
      {
        check: {
          ask: 'Which is the best choice of place for this project?',
          replies: [
            'A stadium you visited once on vacation',
            'The community gym you use three times a week, whose manager you know',
            'Every field in your city',
          ],
          right: 1,
          why: 'One place you know well, can walk freely, and whose manager can read your plan. A small project you finish beats a big one you drop.',
        },
      },
      {
        say: 'Set the scope now, so you can finish. Two pages at the end: an emergency plan and a heat card. That is all.',
        board: {
          title: 'What you will hand over',
          lines: [
            'Page 1, the emergency plan: address, entrance for EMS,',
            '  AED and phone locations, roles, times, a map',
            'Page 2, the heat card: where to get WBGT or heat index,',
            '  the region\'s changes by reading, water and shade',
            'Every fact checked on site, with the date',
          ],
        },
      },
      {
        say: 'Rank your sources before you search. Official guidance first, then what you see on site, then what people tell you.',
        board: {
          title: 'Sources, best first',
          lines: [
            'Official: NATA position statements, AHA, your state',
            'Heat: the Korey Stringer Institute, the weather service',
            'On site: what you see and time yourself',
            'People: the manager, coaches, staff',
            'Write the date you read or checked each one',
          ],
        },
      },
      { say: 'For the plan, read the National Athletic Trainers\' Association guidance on emergency planning first. Use it as your checklist.' },
      { say: 'Now the target. From Lesson 2, the goal is a shock within 3 to 5 minutes. We will aim for 3, and see how much of it the AED fetch can use.' },
      {
        solve: {
          title: 'Budget the minutes to the shock',
          prompt: 'You aim for a first shock 3 minutes after a collapse. Noticing the collapse and calling 911 take about 60 seconds, and opening the AED and placing the pads take about 40 seconds. How many seconds are left for the round trip to fetch the AED?',
          answer: 80,
          unit: 'seconds',
          hints: [
            '3 minutes is 180 seconds.',
            '180 − 60 − 40.',
          ],
          solution: '3 minutes = 180 seconds. 180 − 60 − 40 = 80 seconds for the AED to get there and back. If the round trip takes longer, that becomes a finding for your plan.',
          after: 'Eighty seconds. Next lesson you will time the real walk, and find out whether your place makes it.',
        },
      },
      { say: 'If your place has no AED at all, that is your biggest finding. Note the nearest one, and say so plainly to the manager.' },
      { say: 'Plan four sittings of about 30 to 45 minutes: plan today, walk and draft next, test and improve, then finish and hand it over.' },
      {
        check: {
          ask: 'What should you do if the manager says the place already has a plan?',
          replies: [
            'Ignore it and write your own from scratch',
            'Ask to read it, then check it on site and suggest updates',
            'Drop the project',
          ],
          right: 1,
          why: 'An existing plan is a gift. Your project becomes a walk-through: check every fact against the real place, time it, and suggest what to fix.',
        },
      },
      { say: 'Keep it honest. You are not a licensed professional yet, so your plan is a draft for the manager. Say so on the page.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In three to five sentences, name your place, who you will ask for permission, what the two pages will hold, and when you will finish.',
          starter: 'I will make a safety thing.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names who you will ask', uses: 'manager|coach|director|owner|staff|supervisor', flags: 'i' },
            { name: 'Mentions the AED or emergency plan', uses: 'AED|emergency', flags: 'i' },
            { name: 'Mentions heat', uses: 'heat|WBGT', flags: 'i' },
            { name: 'Says when you will finish', uses: 'week|month|by [A-Z]|days', flags: 'i' },
          ],
          hints: [
            'Sentence one: the place. Sentence two: the person you will ask, and how.',
            'Then the two pages (emergency plan with AED, heat card), and a finish date such as "in four weeks."',
          ],
          solution: 'My project is a safety plan for the community gym where I train three times a week. I will ask the manager for permission and for any plan the gym already has. I will make two pages: an emergency plan with the address, the EMS entrance, the AED location and timed walks, and a heat card for the outdoor turf area. I will finish and hand it to the manager in four weeks.',
          review: 'A real place, a named person to ask, the two pages, and a finish date.',
          after: 'Clear and finishable. Go ask for permission this week.',
        },
      },
      {
        note: {
          prompt: 'Which place did you choose, and what do you already know about where its AED is?',
          example: 'My gym. I think the AED is at the front desk, but I have never looked. That is the first thing to check.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is today\'s step, done in real life. Next lesson you walk the place, time it, and write the first draft.' },
    ],
    recap: [
      'The project: a one-page emergency plan and a heat card for one real place you train, drafted for its manager.',
      'Choose a place you use weekly and can walk, and ask the person in charge first. An existing plan becomes your starting point.',
      'Rank sources: official guidance, then what you see and time on site, then people. Date each one.',
      'Budget the shock: 180 − 60 − 40 = 80 seconds left for the AED round trip.',
    ],
    words: [
      { term: 'scope', means: 'the edges of a project: what is in it, and what is not' },
      { term: 'venue', means: 'the place where training or a game happens' },
      { term: 'position statement', means: 'a professional body\'s official guidance on one topic' },
      { term: 'draft', means: 'a first version, written to be checked and improved' },
    ],
    homework: {
      deed: 'Choose your place, ask permission, and write the project plan',
      how: '1. Choose one place you train every week. 2. Ask the manager, coach or director: "May I draft an emergency plan and heat card for this place and show it to you?" Ask whether a plan already exists. 3. Write your three-to-five-sentence project plan. 4. Make a checklist of what to find: address, EMS entrance, AED, phone signal, water, shade, heat source. 5. Mark four dates on a calendar.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'smed301-14',
    title: 'Your project, part 2: walk it, time it, draft it',
    minutes: 14,
    goals: [
      'Walk your place with a checklist and record what is really there',
      'Measure distances by pacing and turn them into times',
      'Write the first draft of the emergency plan and the heat card',
    ],
    steps: [
      {
        say: 'Today is the doing. You walk your place with a checklist, measure it, and come home with a first draft.',
        board: {
          title: 'SMED 301 · Lesson 14: Walk, time, draft',
          lines: [
            'The walk-through checklist',
            'Measuring by pacing',
            'Writing the roles',
            'The heat card',
          ],
        },
      },
      {
        say: 'Go at the hours people train, not when it is empty. Doors, lights and staff change by the hour, and your plan must match training time.',
        board: {
          title: 'The walk-through checklist',
          lines: [
            'Street address of this exact entrance, for 911',
            'Which door or gate EMS should use; is it open?',
            'AED: where, visible, unlocked; status light (look only)',
            'Phone signal in every corner; nearest landline',
            'Water, shade, and where people train in the sun',
          ],
        },
      },
      { say: 'Look at the AED but do not open or test it; it is not yours. Note whether a status light shows, and tell the manager if anything looks wrong.' },
      {
        check: {
          ask: 'On your walk, the AED cabinet has a sign but the cabinet is empty. What do you do?',
          replies: [
            'Leave it out of your plan and say nothing',
            'Tell the manager the same day, and note it in your draft as a gap',
            'Buy an AED and install it yourself',
          ],
          right: 1,
          why: 'An empty cabinet is a real danger: people will run to it in an emergency. Tell the person in charge at once, and record it. Fixing it is their job.',
        },
      },
      {
        say: 'You do not need a measuring wheel. Pace it. Count your steps over a known distance once, then use your pace everywhere.',
        board: {
          title: 'Measuring by pacing',
          lines: [
            'Walk 20 meters (or a known length) and count steps',
            'Your pace = distance ÷ steps (often about 0.7–0.8 m)',
            'Count the steps from the farthest corner to the AED',
            'Distance = steps × your pace',
            'Then time a brisk walk there and back with your phone',
          ],
        },
      },
      {
        solve: {
          title: 'Pacing to the AED',
          prompt: 'You walk 20 meters in 26 steps, so your pace is about 0.77 m. From the far end of the turf to the AED is 156 steps. To the nearest meter, how far is it?',
          answer: 120,
          tolerance: 1,
          unit: 'meters',
          hints: [
            'Your pace is 20 ÷ 26 meters a step.',
            '156 × (20 ÷ 26) = 156 × 0.769.',
          ],
          solution: 'Pace = 20 ÷ 26 = 0.769 m. 156 × 0.769 = 120 m. There and back is 240 m: at a 4 m/s jog that is 60 seconds, inside your 80-second budget.',
          after: 'Inside the budget. Write the distance and the time on your map.',
        },
      },
      { say: 'Time it as well as measuring it. A stairwell, a locked door or a crowded hallway adds seconds that distance alone does not show.' },
      { say: 'Walk from each place people train: the weight room, the court, the far field. The farthest corner is the one that matters.' },
      {
        say: 'Now write the roles. In an emergency people freeze, so the plan names jobs, not people, and says them in a few words each.',
        board: {
          title: 'The roles on your plan',
          lines: [
            '1 First responder: check, start CPR',
            '2 Caller: 911, the address, "send EMS to the north door"',
            '3 Runner: the AED, from (place), about (seconds)',
            '4 Guide: meet EMS at the door and lead them in',
            '5 Crowd: clear space; one person notes the times',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the plan name roles, such as "caller" and "runner," instead of the names of staff?',
          replies: [
            'Names are too long to fit on the page',
            'Whoever is there in the moment can take a role, even on a new staff member\'s first day',
            'Staff do not like to be named',
          ],
          right: 1,
          why: 'People change shifts and jobs. A role can be taken by whoever is present, so the plan still works when the person you named is not there.',
        },
      },
      { say: 'Put the plan where people will see it: by the phone, at the front desk, and by the AED, if the manager agrees.' },
      { say: 'Write the plan for a stranger. The newest staff member, on their first day, should be able to follow it without asking anyone.' },
      {
        code: {
          title: 'Draft the caller\'s script',
          kind: 'write',
          prompt: 'Write the short script the caller reads to 911 for your place, in two to four sentences. Use a made-up address if you like. Give the place, the address, what happened, and which entrance EMS should use.',
          starter: 'Come quick, someone fell.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Gives an address (a number)', uses: '\\d{2,}', flags: 'i' },
            { name: 'Says what happened', uses: 'collapse|not breathing|unresponsive|cardiac', flags: 'i' },
            { name: 'Names the entrance for EMS', uses: 'door|gate|entrance', flags: 'i' },
            { name: 'More than a shout for help', lacks: '^come quick', flags: 'i' },
          ],
          hints: [
            'Start with the place and the exact address.',
            'Then: "A man has collapsed and is not breathing. CPR has started. Please send EMS to the north door."',
          ],
          solution: 'This is the Riverside Community Gym at 412 Mill Street. A man has collapsed and is not breathing, and we have started CPR and sent for the AED. Please send EMS to the north door on Mill Street, where someone will meet them.',
          review: 'The exact address, what happened, what is being done, and the entrance, in a few clear sentences.',
          after: 'Short and exact. Tape that by the phone and it will save seconds.',
        },
      },
      {
        say: 'Last, the heat card. Keep it to what someone on site can use in a minute.',
        board: {
          title: 'The heat card',
          lines: [
            'Where to get today\'s WBGT or heat index',
            'Your region\'s changes at each level (cited)',
            'Water and shade locations; rest-break rule',
            'Warning signs: confusion, collapse, very high effort',
            'Suspected heat stroke: call 911, cool at once',
          ],
        },
      },
      { say: 'Cite your region\'s heat table by name and date. If you cannot find one, write "check with your state association" rather than guess.' },
      {
        explain: {
          ask: 'In your own words: why do you walk and time the place at training hours instead of drawing the plan from a map?',
          look: ['doors', 'time', 'locked', 'real', 'seconds'],
          model: 'A map does not show locked doors, closed rooms, stairs or crowded halls, and those change by the hour. Walking and timing at training hours shows the real seconds to the AED, which is what decides whether the plan works.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the walk and the draft, done in real life. Next lesson you test the draft with another person and make it better.' },
    ],
    recap: [
      'Walk at training hours with a checklist: address, EMS entrance, AED (look only), signal, water and shade.',
      'Pace it: your pace = known distance ÷ steps; distance = steps × pace. Then time the round trip, from the farthest corner.',
      'Name roles, not people: responder, caller, runner, guide, crowd. Write it so a stranger could follow it.',
      'Report any gap, such as an empty AED cabinet, to the manager the same day.',
    ],
    words: [
      { term: 'pacing', means: 'measuring a distance by counting steps of a known length' },
      { term: 'status light', means: 'the indicator on an AED that shows it has passed its self-check' },
      { term: 'role', means: 'a job in the plan, such as caller or runner, done by whoever is there' },
      { term: 'heat card', means: 'a short card telling on-site staff how to read the heat and what to change' },
    ],
    homework: {
      deed: 'Walk your place, time the AED walk, and write the first draft',
      how: '1. Go at a usual training hour with your checklist. 2. Find your pace over a known distance, then pace and time the walk from the farthest corner to the AED and back. 3. Note the address, the EMS entrance, signal, water and shade. 4. Draw a simple map. 5. Write a first draft of the emergency plan (roles, caller\'s script, times) and the heat card. Tell the manager the same day about any gap.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'smed301-15',
    title: 'Your project, part 3: test it and make it better',
    minutes: 14,
    goals: [
      'Run a tabletop drill of your plan with another person',
      'Average timed trials and compare them with your budget',
      'Get feedback, make changes, and keep a change log',
    ],
    steps: [
      {
        say: 'You have a draft. Today you find out whether it works, the way professionals do: by testing it with someone else and timing it again.',
        board: {
          title: 'SMED 301 · Lesson 15: Test and improve',
          lines: [
            'The tabletop drill',
            'Timed trials, averaged',
            'Feedback from people who know the place',
            'The change log',
          ],
        },
      },
      {
        say: 'A tabletop drill is a talk-through. You sit with one person, read a scenario aloud, and they walk through the plan in words, using only your page.',
        board: {
          title: 'The tabletop drill',
          lines: [
            'One person who has not seen the plan, and your draft',
            'Read a scenario aloud: "A swimmer collapses at 6 PM"',
            'They say what they would do, step by step, from the page',
            'Every question they ask is a gap in the page',
            'Talk-through only: never practice CPR on a real person',
          ],
        },
      },
      { say: 'Do not help them. If you explain something out loud, the page is missing it. Write it down instead and stay quiet.' },
      {
        lab: {
          title: 'A tabletop drill with Bea',
          at: 0,
          intro: 'Come to the demonstration table. Bea has never seen your plan. She plays a new front-desk worker on her first day. I read the scenario.',
          steps: [
            {
              do: 'Read the scenario aloud',
              see: '"6 PM. A man on the treadmill collapses and is not breathing." Bea picks up your page and reads the roles. She starts CPR in words, and points to the caller.',
            },
            {
              do: 'Listen as she reads the caller\'s script',
              see: 'She reads the address, then stops. "It says send EMS to the side door. Which side? There are two."',
            },
            {
              do: 'Decide what her question means',
              ask: 'What does Bea\'s question tell you?',
              replies: [
                'Bea did not read carefully',
                'The page has a gap: name the door so a stranger cannot get it wrong',
                'Nothing; EMS will find a door',
              ],
              right: 1,
              why: 'A question in a tabletop drill is a gap in the page. Change "side door" to "the north door on Mill Street, by the bike rack," and mark it on the map.',
            },
            {
              do: 'Let her finish the drill',
              see: 'She sends the runner to the AED by the front desk, has someone meet EMS, and asks one more thing: "Who writes down the times?" Another gap.',
            },
            {
              do: 'Note your changes',
              see: 'Two changes: name the door exactly, and add "one person notes the times" to the crowd role. You write both in your change log with today\'s date.',
            },
          ],
          record: 'In your own words: why is a person who has never seen the plan the best one to test it?',
          after: 'Two gaps found in ten minutes, with no one in danger. That is what a tabletop drill is for.',
        },
      },
      { say: 'Notice how gentle that was. No one was hurt, nothing was rushed, and you still found real problems. That is why professionals use them.' },
      { say: 'Next, time it again. One trial can be lucky. Do three walks from the farthest corner, then use the average and note the slowest.' },
      {
        solve: {
          title: 'Three timed trials',
          prompt: 'Your three round-trip AED walks from the far corner took 95, 82 and 78 seconds. What is the average time, in seconds?',
          answer: 85,
          unit: 'seconds',
          hints: [
            'Add the three times: 95 + 82 + 78.',
            '255 ÷ 3.',
          ],
          solution: '95 + 82 + 78 = 255 seconds. 255 ÷ 3 = 85 seconds on average. Your budget from Lesson 13 was 80, so you are 5 seconds over, and the slowest trial was 15 over.',
          after: 'Over budget. That is a finding, not a failure. Now find out why the first trial was so slow.',
        },
      },
      { say: 'Over budget? Look for the cause. A door that sticks, a crowded hallway, the AED behind a counter. Then suggest a fix, such as a second AED.' },
      {
        check: {
          ask: 'Your average is 85 seconds against an 80-second budget. What is the best next step?',
          replies: [
            'Change the budget to 90 seconds so the plan passes',
            'Find what slows the walk, and suggest a fix to the manager in your notes',
            'Leave the times out of the plan',
          ],
          right: 1,
          why: 'Honest numbers are the point. Find the cause, suggest a fix (a nearer AED, a clear path, a runner from a closer post), and let the manager decide.',
        },
      },
      { say: 'Record the slowest trial too. In a real emergency things go wrong, and the slowest time may be closer to the truth.' },
      {
        say: 'Then ask for feedback. Show the draft to the manager or coach, and if you can, to an athletic trainer, EMT or nurse you know.',
        board: {
          title: 'Getting feedback',
          lines: [
            'Ask: "What is wrong or missing?" not "Is it good?"',
            'Ask the manager: is anything here not true any more?',
            'A professional reader, if you know one, for accuracy',
            'Thank them, and write each point down',
          ],
        },
      },
      {
        say: 'Keep a change log. It shows how the plan improved and why, and it is the best evidence of your work when you talk about it later.',
        board: {
          title: 'The change log',
          lines: [
            'Date | What changed | Why | Who suggested it',
            'Example: 3/12 | named the north door | drill question',
            'Example: 3/14 | added a time-keeper | drill question',
            'Example: 3/15 | AED moved to desk | manager',
          ],
        },
      },
      { say: 'Make each change in the plan itself, then reread the whole page. A fix in one place can leave an old line somewhere else.' },
      { say: 'Last, check the draft against your source checklist from Lesson 13. Every line of official guidance should be in the plan, or noted as missing.' },
      {
        check: {
          ask: 'Which question gets you the most useful feedback?',
          replies: [
            '"Is my plan good?"',
            '"What is wrong or missing in this plan?"',
            '"Do you like the colors?"',
          ],
          right: 1,
          why: 'People are polite. Asking what is wrong or missing gives them permission to tell you the truth, and that is what improves the plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did testing your plan change it, and why is a plan that has been tested worth more?',
          look: ['drill', 'gap', 'time', 'feedback', 'change'],
          model: 'The drill and the timed walks found gaps I could not see myself, like an unclear door and a slow route. Each one is now fixed and logged. A tested plan has been shown to work with real people and real times, not just on paper.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the test, done in real life. Next lesson, the last: you finish it, hand it over, and learn how to talk about it.' },
    ],
    recap: [
      'A tabletop drill is a talk-through with someone new: every question they ask is a gap in the page. Never practice CPR on a real person.',
      'Time three trials and average them: (95 + 82 + 78) ÷ 3 = 85 seconds. Report the slowest too.',
      'Over budget is a finding: find the cause and suggest a fix. Ask "What is wrong or missing?"',
      'Keep a dated change log: what changed, why, and who suggested it.',
    ],
    words: [
      { term: 'tabletop drill', means: 'a talk-through of a plan, using a spoken scenario, with no real action' },
      { term: 'scenario', means: 'a made-up but realistic emergency read aloud to test a plan' },
      { term: 'change log', means: 'a dated list of what changed in a plan, why, and who suggested it' },
      { term: 'average', means: 'the sum of the trials divided by how many there were' },
    ],
    homework: {
      deed: 'Run a tabletop drill and three timed trials, and revise your plan',
      how: '1. Sit with one friend or family member who has not seen your plan. Read a scenario aloud and let them talk it through from the page. Do not help; write down every question. No CPR on a person. 2. Do three timed AED walks from the farthest corner and average them. 3. Show the draft to the manager and ask what is wrong or missing. 4. Revise the plan and start a change log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'smed301-16',
    title: 'Your project, part 4: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the two pages and hand them over with a clear message',
      'Name the project on a résumé and tell it in an interview',
      'Choose your next step in sports medicine',
    ],
    steps: [
      {
        say: 'Last lesson. You finish your plan, hand it to the person in charge, and learn to talk about it. Then we look at what comes next for you.',
        board: {
          title: 'SMED 301 · Lesson 16: Finish and show',
          lines: [
            'The final two pages',
            'Handing it over',
            'Your project on a résumé and in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Before you print, check the final pages against this list. Each item is something a reader will look for.',
        board: {
          title: 'The final two pages',
          lines: [
            'Title, place, date, and "draft for review by the manager"',
            'Map: AED, phone, EMS entrance, distances and times',
            'Roles, and the caller\'s script by the phone',
            'Heat card, with its sources named and dated',
            'A date to review it again, one year from now',
          ],
        },
      },
      { say: 'Have someone read it once more for errors. A wrong address or a misspelled street name is the most dangerous typo on the page.' },
      {
        check: {
          ask: 'Which mistake on the final plan is the most dangerous?',
          replies: [
            'A heading in the wrong font',
            'A wrong street number in the caller\'s script',
            'The map drawn by hand',
          ],
          right: 1,
          why: 'A wrong address sends EMS to the wrong place, and costs minutes no one has. Check the address against the building itself, not your memory.',
        },
      },
      {
        say: 'Now hand it over. Print two copies, send a PDF, and add a short message. It is their place, so it is their decision what to do with it.',
        board: {
          title: 'Handing it over',
          lines: [
            'Two printed copies, and a PDF by email',
            'A short message: what it is, what you found, the gaps',
            'Offer: "Would you like to run a drill with staff?"',
            'Their place, their decision: respect a no',
          ],
        },
      },
      {
        code: {
          title: 'The handover message',
          kind: 'write',
          prompt: 'Write a message of four to six sentences to the manager of your place, handing over the plan. Say what it is, one thing you measured, one gap you found, and offer to help run a staff drill.',
          starter: 'Here is the thing.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the plan', uses: 'emergency (action )?plan|safety plan', flags: 'i' },
            { name: 'Gives a measurement', uses: '\\d+ (seconds|meters|minutes)', flags: 'i' },
            { name: 'Names a gap', uses: 'gap|found|missing|locked|unclear', flags: 'i' },
            { name: 'Offers a drill', uses: 'drill', flags: 'i' },
          ],
          hints: [
            'Open with thanks and what you are attaching: the emergency plan and heat card.',
            'Then one time you measured (85 seconds to the AED and back), one gap, and the offer of a drill.',
          ],
          solution: 'Thank you for letting me work on this. Attached are a draft emergency plan and a heat card for the gym, with a map and the caller\'s script. The walk from the turf to the AED and back took 85 seconds on average, a little over the 80 seconds I aimed for. In a test run I found that my first draft named a side door without saying which one, so I have marked the north door on the map. I would be glad to help run a short drill with the staff if that would be useful.',
          review: 'Polite, short, specific: what it is, a real number, a real gap, and an offer, with the decision left to the manager.',
          after: 'That is a professional handover. Whatever they decide, you did real work.',
        },
      },
      { say: 'Set a review date with the manager. A plan is a living page: staff change, doors change, and the AED may move.' },
      {
        say: 'Now name it on a résumé. One line, with an action word, the result and a number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Drafted an emergency action plan and heat-safety card',
            '  for a community gym; timed AED access (85 s round',
            '  trip) and reported 2 gaps to management',
            'Use a strong verb, the place, a number, the result',
          ],
        },
      },
      { say: 'Be exact and honest. Say "drafted" and "reported," not "designed the gym\'s official safety system." The truth is impressive enough.' },
      {
        say: 'In an interview, tell it as a short story. A common shape is STAR: situation, task, action, result. One sentence each.',
        board: {
          title: 'Telling it in an interview: STAR',
          lines: [
            'Situation: my gym had no tested, written plan',
            'Task: draft one, with a heat card, for the manager',
            'Action: walked and timed it, ran a tabletop drill',
            'Result: two gaps fixed; plan posted by the desk',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Did some safety stuff at my gym',
            'Drafted an emergency plan for a community gym; timed AED access and reported 2 gaps',
            'Designed the official safety system for a major sports facility',
          ],
          right: 1,
          why: 'It has an action word, the place, a number and a result, and it is honest. The first is vague, and the last claims more than you did.',
        },
      },
      {
        say: 'What next? The first step for almost every road in this field is a CPR and AED certificate, such as the American Heart Association\'s BLS course.',
        board: {
          title: 'What to learn next',
          lines: [
            'CPR and AED certification: AHA BLS or the Red Cross',
            'Shadow an athletic trainer; volunteer at local events',
            'Athletic trainer: a CAATE-accredited master\'s, then BOC exam',
            'Physician, PA or PT: the road map from SMED 201',
            'Read NATA and ACSM position statements as they come out',
          ],
        },
      },
      { say: 'In the U.S., athletic trainers now train in a master\'s program, then pass the Board of Certification exam. Most states also license them. Check yours.' },
      {
        note: {
          prompt: 'Write your résumé line for this project, and the one next step you will take this month.',
          example: 'Drafted an emergency plan for my gym; timed AED access and reported 2 gaps. Next step: sign up for a BLS course this month.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of SMED 301. You can screen an athlete, prevent heat illness, check a product, plan an emergency and bring someone back safely.' },
      { say: 'And you leave with a real plan for a real place. Keep calm, keep learning, and be the person who is ready. Well done.' },
    ],
    recap: [
      'Finish both pages with a checklist, and check the address against the building itself.',
      'Hand it over in print and PDF with a short message: what it is, a number, a gap, an offer. Respect their decision.',
      'On a résumé: a strong verb, the place, a number, a result, and only what you did. In an interview: STAR.',
      'Next: CPR/AED certification, shadowing, and the road you choose; athletic trainers need a CAATE master\'s and the BOC exam.',
    ],
    words: [
      { term: 'handover', means: 'giving finished work to the person responsible for it, with a short explanation' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'BLS', means: 'Basic Life Support: a CPR and AED course for health care workers' },
      { term: 'CAATE', means: 'the Commission on Accreditation of Athletic Training Education, which approves AT programs' },
      { term: 'BOC', means: 'the Board of Certification, whose exam athletic trainers pass to be certified' },
    ],
    homework: {
      deed: 'Finish your plan, hand it to the manager, and write your résumé line',
      how: '1. Finish both pages with the checklist from the board, and check the address at the building. 2. Print two copies and make a PDF. 3. Send or hand them to the manager with your four-to-six-sentence message. 4. Add the project to your résumé in one honest line, and write your STAR story in four sentences. 5. Look up a BLS or CPR/AED course near you and note its date and cost.',
      link: 'https://cpr.heart.org/en/courses/basic-life-support-course-options',
    },
  },
];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'Which answer on a heart screen is a red flag that sends an athlete for evaluation before clearance?',
    replies: [
      'A resting pulse of 58 in a distance runner',
      'A recent cold',
      'A relative who died suddenly of heart disease at age 40',
      'A sprained ankle last year',
    ],
    right: 2,
    why: 'A relative who died of heart disease before 50 is a positive family history. A slow resting pulse in a trained athlete is usually normal.',
  },
  {
    ask: 'A teenager says he fainted while sprinting last month, with no clear cause. What does the pre-participation screen do?',
    replies: [
      'Treats it as a red flag and sends him for a heart evaluation first',
      'Ignores it if he feels fine today',
      'Clears him but limits him to practice',
      'Asks him to retry the sprint',
    ],
    right: 0,
    why: 'Fainting during exercise with no clear cause is a red flag for a heart rhythm problem and needs evaluation before clearance.',
  },
  {
    ask: 'Why is screening every athlete with an ECG debated?',
    replies: [
      'The test cannot detect any heart condition',
      'Many healthy athletes are flagged falsely, causing worry, cost and extra tests',
      'The test is painful',
      'It uses large doses of radiation',
    ],
    right: 1,
    why: 'ECGs can find real problems, but false positives lead to more tests and worry in healthy athletes. The balance is what is debated.',
  },
  {
    ask: 'An athlete collapses, is unresponsive and not breathing normally. What is the correct order?',
    replies: [
      'Give water, then call his parents',
      'Wait five minutes to see if he wakes',
      'Move him to the locker room',
      'Call 911, start chest compressions, and use the AED as soon as it arrives',
    ],
    right: 3,
    why: 'This is sudden cardiac arrest. The actions that save lives are calling for help, compressions and an early shock from the AED.',
  },
  {
    ask: 'A football player is confused, with a rectal temperature of 41.0°C after practice in the heat. What is the best first step?',
    replies: [
      'Cool him fast in a tub of ice water and call 911',
      'Take him to the shade and watch him',
      'Give him salt tablets',
      'Have him walk around to cool down',
    ],
    right: 0,
    why: 'This is exertional heat stroke. Cool first, transport second. Whole-body cold-water immersion is the fastest way to lower the temperature.',
  },
  {
    ask: 'Which method is reliable for measuring body temperature in an athlete with suspected exertional heat stroke?',
    replies: [
      'Forehead scanner',
      'Ear thermometer',
      'Thermometer under the arm',
      'Rectal thermometer',
    ],
    right: 3,
    why: 'Sweat, heat and exercise throw off readings from the mouth, ear, skin and armpit. Only a rectal temperature is accurate enough to guide care.',
  },
  {
    ask: 'An athlete tests positive for a banned stimulant that was not on the label of her supplement. Under strict liability, who is responsible?',
    replies: [
      'The supplement company only',
      'The athlete, for whatever is in her body',
      'The coach',
      'The testing agency',
    ],
    right: 1,
    why: 'Strict liability holds the athlete responsible for what is found in the body. That is why choosing supplements with an independent seal matters.',
  },
  {
    ask: 'A 70 kg athlete takes 4 mg of caffeine per kg of body weight. How many milligrams is that?',
    replies: [
      '17.5 mg',
      '74 mg',
      '140 mg',
      '280 mg',
    ],
    right: 3,
    why: '4 mg/kg × 70 kg = 280 mg. That is under three cups of coffee, and it is a good reason to avoid caffeine powder, which is dangerous to measure.',
  },
  {
    ask: 'A runner eats 2,200 kcal a day, burns 1,000 kcal in exercise, and has 40 kg of fat-free mass. What is her energy availability?',
    replies: [
      '30 kcal/kg FFM/day',
      '55 kcal/kg FFM/day',
      '22.5 kcal/kg FFM/day',
      '5 kcal/kg FFM/day',
    ],
    right: 0,
    why: '(2,200 − 1,000) ÷ 40 = 30 kcal per kg of fat-free mass per day. It is right at the border for low energy availability, so she needs to watch her fuel.',
  },
  {
    ask: 'Why is a young athlete\'s growth plate a concern after a twisting injury or heavy repeated throwing?',
    replies: [
      'It is stronger than the ligaments, so it never hurts',
      'It only matters in adults',
      'It is weaker than nearby ligaments, so it can be injured instead',
      'It makes bones grow in one direction only',
    ],
    right: 2,
    why: 'Growth plates are the weak link in a growing skeleton. A force that would sprain an adult can injure the plate in a child, so pain there must be taken seriously.',
  },
  // ── Units 2–4
  {
    ask: 'At a PPE, a soft murmur in a 16-year-old gets louder when he stands up from lying down. What does that suggest?',
    replies: [
      'A warning sign, such as HCM, so he needs evaluation before clearance',
      'A harmless flow murmur, since harmless murmurs grow on standing',
      'Normal training changes in a fit heart',
      'Dehydration, so he should drink and be cleared',
    ],
    right: 0,
    why: 'Standing lowers the blood returning to the heart. In hypertrophic cardiomyopathy that narrows the outflow and the murmur grows. A harmless flow murmur usually quiets on standing.',
  },
  {
    ask: 'A 70.0 kg runner weighs 68.9 kg after a one-hour run. She drank 0.5 L and did not urinate. What is her sweat rate?',
    replies: [
      '0.6 L per hour',
      '1.6 L per hour',
      '1.1 L per hour',
      '2.1 L per hour',
    ],
    right: 1,
    why: 'She lost 1.1 kg, about 1.1 L, and also sweated out the 0.5 L she drank: 1.1 + 0.5 = 1.6 L in one hour.',
  },
  {
    ask: 'Under Little League rules for ages 14 and under, a 12-year-old throws 70 pitches. How many calendar days of rest must he have?',
    replies: [
      '1 day',
      '2 days',
      '4 days',
      'None, if he feels fine',
    ],
    right: 2,
    why: '66 or more pitches means 4 calendar days of rest. Feeling fine does not mean the arm has recovered.',
  },
  {
    ask: 'An athlete asks about a pre-workout labeled "proprietary energy blend, 2,000 mg" with no third-party seal. What is the safest advice?',
    replies: [
      'Take half a scoop to be safe',
      'It is fine if it says natural',
      'Take it only on game days',
      'Advise against it: the amounts are hidden and no one has tested it',
    ],
    right: 3,
    why: 'A blend hides how much of each ingredient is inside, and without a seal such as NSF Certified for Sport no one has checked it for banned substances.',
  },
  {
    ask: 'After a station-based PPE night, the head coach asks for every player\'s full PPE form. What should the coach receive?',
    replies: [
      'The full history and exam pages',
      'The clearance page for each athlete only',
      'Only the forms of athletes who were not cleared',
      'Nothing at all, not even who may play',
    ],
    right: 1,
    why: 'The clearance page tells the coach who may play and with what limits. The history and exam are private health records kept with the medical file.',
  },
  {
    ask: 'How often should a venue\'s emergency action plan be rehearsed?',
    replies: [
      'Only after a real emergency',
      'Once, when it is first written',
      'At least once a year, with the people who would respond',
      'Every five years, by the school nurse alone',
    ],
    right: 2,
    why: 'Guidelines call for at least a yearly rehearsal with everyone who has a role. Staff, locks and AED locations change.',
  },
  {
    ask: 'A basketball player has mononucleosis. Why is he kept from contact sport, and for at least how long?',
    replies: [
      'His spleen may be swollen and could rupture; at least 3 weeks from the start of symptoms',
      'He is contagious through sweat; at least 3 days',
      'His heart is always inflamed; at least 1 year',
      'His bones are weakened; at least 6 months',
    ],
    right: 0,
    why: 'Mono can swell the spleen, and most ruptures come in the first 3 weeks. After that he returns only when symptom-free and cleared by the physician.',
  },
  {
    ask: 'In a SOAP note, which line belongs under O, Objective?',
    replies: [
      'Athlete states his throat is sore',
      'Hold from practice and recheck tomorrow',
      'Athlete was lazy in warm-up',
      'Temperature 101.2°F, resting pulse 96',
    ],
    right: 3,
    why: 'Objective means measured or seen. What the athlete says is Subjective, the next steps are the Plan, and "lazy" is a judgment that does not belong in a record.',
  },
  {
    ask: 'A U.S. sprinter on a prescribed ADHD stimulant qualifies for a WADA-tested national meet. What should happen?',
    replies: [
      'She stops the medicine the day before the race',
      'Her physician applies to USADA for a TUE at least 30 days before the meet',
      'She races and explains the prescription if she tests positive',
      'The coach signs a note allowing it',
    ],
    right: 1,
    why: 'Stimulants are banned in competition. A therapeutic use exemption, filed in advance with the records, allows a medicine that is truly needed.',
  },
  {
    ask: 'In a tabletop drill of your venue plan, the reader asks, "Which side door should EMS use?" What does that question mean?',
    replies: [
      'The reader did not try hard enough',
      'EMS will know which door to use',
      'The page has a gap: name the door exactly and mark it on the map',
      'The drill should be stopped and started again',
    ],
    right: 2,
    why: 'Every question in a tabletop drill shows something the page does not say clearly. Fix it in the plan and log the change.',
  },
];
