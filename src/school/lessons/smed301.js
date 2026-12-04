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
];
