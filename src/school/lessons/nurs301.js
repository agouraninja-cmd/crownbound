// NURS 301 — Adult Health: Medical-Surgical. Professor Meera Tiwari, the Nursing
// Ward (the Teaching Infirmary at Heartsease). Caring for patients with heart
// failure; respiratory care in COPD and oxygen therapy; diabetes, wounds and the
// surgical patient; prioritizing care and clinical judgment — the nursing care
// of sick adults, as it is practiced in the U.S. today. Its stations: 0 the
// demonstration table (oxygen devices, the incentive spirometer, four patient
// cards), 1 the patient bed (Mr. Alder, the mannequin), 2 the medication cart
// (Caleb, the student nurse). Doses and ranges here teach the idea; a nurse
// always follows the order and the hospital’s policy. The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs301-1',
    title: 'Caring for patients with heart failure',
    minutes: 14,
    goals: [
      'Tell left-sided from right-sided heart failure by what you find at the bedside',
      'Explain daily weights, diuretics and potassium, and do a simple dose calculation',
      'Position and assess a patient with heart failure and know what to report',
    ],
    steps: [
      {
        say: 'Welcome to NURS 301, medical-surgical nursing: the care of sick adults. This is where most new nurses begin, and where the basics come together.',
        board: {
          title: 'NURS 301 · Lesson 1: Heart failure',
          lines: [
            'What heart failure is, and the two kinds',
            'Left-sided and right-sided signs',
            'Daily weights and the medicines',
            'Assessing and positioning the patient',
          ],
        },
      },
      { say: 'Heart failure does not mean the heart has stopped. It means the heart cannot pump enough blood for the body’s needs, so fluid backs up behind it.' },
      {
        say: 'Doctors measure the pumping with the ejection fraction, the share of blood pushed out with each beat. It sorts heart failure into two kinds.',
        board: {
          title: 'Two kinds of heart failure',
          lines: [
            'EF: % of blood pumped out per beat. Normal is about 50–70%',
            'In between, 41–49%: mildly reduced',
            'HFrEF: reduced EF, 40% or less: a weak squeeze',
            'HFpEF: preserved EF, 50% or more: a stiff, poorly filling heart',
            'Both kinds can cause the same symptoms',
          ],
        },
      },
      {
        say: 'Where the fluid backs up tells you which side is failing. Learn the pattern, because you will find it with your hands and ears.',
        board: {
          title: 'Left-sided and right-sided',
          lines: [
            'Left side fails: fluid backs up into the lungs',
            'Breathless, crackles, cough, orthopnea (cannot lie flat)',
            'Right side fails: fluid backs up into the body',
            'Swollen legs and belly, bulging neck veins, weight gain',
            'Both: tiredness, less urine, a fast pulse',
          ],
        },
      },
      { say: 'Orthopnea means breathless when lying flat. Ask how many pillows he sleeps on. Three pillows is a real answer, and it belongs in the chart.' },
      {
        check: {
          ask: 'A patient with heart failure has crackles in both lungs, a cough, and must sit up to breathe. Which problem is this?',
          replies: [
            'Left-sided failure: fluid backing up into the lungs',
            'Right-sided failure: fluid in the legs only',
            'Neither. These are signs of a cold',
          ],
          right: 0,
          why: 'Crackles, cough and orthopnea come from fluid backing up into the lungs, the picture of left-sided failure. Swollen legs and neck veins point to the right side.',
        },
      },
      { say: 'The best early warning is weight. A liter of fluid weighs about a kilogram, which is 2.2 pounds. A fast weight gain over days is fluid, not food.' },
      {
        say: 'Daily weights are the home version of your bedside checks. Teaching them well keeps patients out of the hospital.',
        board: {
          title: 'Daily weights',
          lines: [
            'Same scale, same time: morning, after urinating, before eating',
            'Same amount of clothing. Write the number down',
            'Call the provider: 2–3 lb in a day or 5 lb in a week',
            'Also call for more swelling, more breathlessness, more pillows',
            '1 kg of weight is about 1 liter of fluid',
          ],
        },
      },
      {
        solve: {
          title: 'How much fluid?',
          prompt: 'Monday morning a patient weighs 82.0 kg. Tuesday morning he weighs 84.2 kg. If all of the gain is fluid and 1 kg is about 1 liter, how many liters has he gained?',
          answer: 2.2,
          tolerance: 0.05,
          unit: 'liters',
          hints: ['Subtract Monday’s weight from Tuesday’s.', '84.2 − 82.0 = 2.2 kg. One kilogram is about one liter.'],
          solution: '84.2 − 82.0 = 2.2 kg. At about 1 liter per kilogram, that is roughly 2.2 liters of fluid. In pounds it is almost 5 lb in a day, well over the 2–3 lb to report.',
          after: 'Weight is a fluid measure. Two liters in a day is a reason to call.',
        },
      },
      {
        say: 'Medicines are the other half of the care. Know the groups, what each does and what you watch for.',
        board: {
          title: 'Common heart failure medicines',
          lines: [
            'Furosemide (a loop diuretic): removes fluid; watch potassium, BP',
            'ACE inhibitors, ARBs, ARNIs: watch BP, potassium; ACE: cough',
            'Beta blockers: slow the heart; check pulse and BP first',
            'Spironolactone: spares potassium, so watch for too much',
            'SGLT2 inhibitors: help many patients; genital infections',
          ],
        },
      },
      { say: 'Furosemide pulls out fluid and potassium together. Normal potassium is 3.5 to 5.0 mEq/L. Low potassium can cause dangerous heart rhythms.' },
      {
        solve: {
          title: 'The furosemide dose',
          prompt: 'The order is furosemide 40 mg IV. The vial is labeled 10 mg per mL. How many mL do you draw up?',
          answer: 4,
          unit: 'mL',
          hints: ['Dose wanted ÷ concentration of the vial gives the volume.', '40 mg ÷ 10 mg/mL = ?'],
          solution: '40 mg ÷ 10 mg per mL = 4 mL. Always check the vial’s label, the order, the patient, the route and the time before you give any dose.',
          after: 'Say your answer out loud. Does 4 mL sound reasonable for a vial of this strength? Check it, always.',
        },
      },
      {
        check: {
          ask: 'Before giving furosemide you see a potassium of 3.0 mEq/L (normal 3.5–5.0). What do you do?',
          replies: [
            'Give it. The order is written',
            'Hold the dose and notify the provider',
            'Give half the dose to be safe',
          ],
          right: 1,
          why: 'Furosemide will lower potassium further, and low potassium can trigger dangerous rhythms. Do not decide on a half dose yourself: hold it and ask the provider.',
        },
      },
      {
        lab: {
          title: 'Admitting a patient in heart failure',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder has heart failure today. Let us do what a nurse does when a patient like this arrives.',
          steps: [
            { do: 'Observe his position and breathing', see: 'He is sitting bolt upright with three pillows behind him. He breathes 26 times a minute and works at it. Sitting up is how he finds comfort.' },
            { do: 'Listen to his lungs', see: 'You hear crackles at both bases that do not clear when he coughs. That is fluid backing up from the left side of the heart.' },
            {
              do: 'Look at his legs and neck',
              ask: 'Both ankles show 2+ pitting edema and his neck veins bulge at 45 degrees. What does this add?',
              replies: [
                'A skin infection',
                'Fluid overload on the right side as well',
                'Dehydration',
              ],
              right: 1,
              why: 'Swollen ankles and bulging neck veins show that fluid is backing up into the body. He has signs on both sides, which is common as failure advances.',
            },
            { do: 'Compare his weight with yesterday', see: 'The bed scale shows 3.1 lb more than yesterday. His urine output has been low for the last several hours.' },
            {
              do: 'Position him and report',
              ask: 'What do you do now?',
              replies: [
                'Lay him flat to rest',
                'Offer a large glass of water',
                'Keep the head of the bed up, give ordered oxygen, and report your findings',
              ],
              right: 2,
              why: 'Upright positioning eases breathing, oxygen helps if it is ordered, and the findings need the provider. Flat lying and extra fluids both make him worse.',
            },
          ],
          record: 'In your own words: which three findings told you Mr. Alder’s heart failure was worse today?',
          after: 'Position, lungs, legs, weight. Four quick checks, and you have a report any provider would want.',
        },
      },
      { say: 'IV furosemide works fast, often within minutes. Offer the toilet or commode first, and keep the call light close, so he does not rush alone.' },
      { say: 'Teaching matters most. Limit sodium as ordered, often about 2,000 mg a day. Take medicines daily, weigh daily, know the warning signs, and call early.' },
      {
        note: {
          prompt: 'Write the three weight and symptom changes a patient with heart failure should call about, in plain words.',
          example: 'Gain of 2–3 pounds in a day or 5 in a week, more swelling in the legs or belly, and more shortness of breath or more pillows at night.',
        },
      },
      { pause: PAUSE },
      { say: 'Weight, lungs, legs, potassium. If you watch those four, heart failure patients do well with you.' },
    ],
    recap: [
      'Heart failure means the heart cannot pump enough. EF of 40% or less is HFrEF; 50% or more is HFpEF.',
      'Left-sided failure: lungs, crackles, orthopnea. Right-sided: swollen legs and belly, bulging neck veins.',
      'Daily weights catch fluid early: report 2–3 lb in a day or 5 lb in a week. One kilogram is about one liter.',
      'Furosemide lowers potassium: check it first and call about a low value. Dose = ordered amount ÷ concentration.',
    ],
    words: [
      { term: 'ejection fraction', means: 'the percent of blood pumped out of the heart’s main chamber each beat' },
      { term: 'orthopnea', means: 'shortness of breath when lying flat' },
      { term: 'edema', means: 'swelling from extra fluid in the tissues' },
      { term: 'diuretic', means: 'a medicine that makes the body pass more urine' },
      { term: 'JVD', means: 'jugular vein distention: bulging neck veins' },
      { term: 'potassium', means: 'a mineral that keeps the heart rhythm steady; normal is 3.5–5.0 mEq/L' },
    ],
    homework: {
      deed: 'Make a one-page heart failure teaching sheet',
      how: 'Write a one-page sheet in plain words for a patient with heart failure: why they weigh themselves, when and how, the numbers that mean call the provider, the symptoms to watch, and sodium and medicine reminders. Use short sentences and big headings. Read it aloud to someone who is not in health care and fix anything confusing.',
      link: 'https://www.heart.org/en/health-topics/heart-failure',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs301-2',
    title: 'Respiratory care: COPD and oxygen therapy',
    minutes: 14,
    goals: [
      'Recognize COPD at the bedside and teach pursed-lip breathing',
      'Choose an oxygen device and set a flow, with the right target for COPD',
      'Keep oxygen use safe and teach inhaler habits',
    ],
    steps: [
      {
        say: 'Second lesson: the lungs. COPD is one of the most common reasons adults are admitted, and oxygen is a drug you will give nearly every shift.',
        board: {
          title: 'NURS 301 · Lesson 2: COPD and oxygen',
          lines: [
            'What COPD looks like at the bedside',
            'Breathing techniques you teach',
            'Oxygen devices, targets and safety',
            'Inhalers and prevention',
          ],
        },
      },
      { say: 'COPD is chronic obstructive pulmonary disease: airflow that stays limited and often worsens. Most cases follow years of smoking, but not all.' },
      { say: 'Two conditions overlap in it. Chronic bronchitis is a long cough with mucus. Emphysema is destruction of the air sacs. Most patients have both.' },
      {
        say: 'You will recognize these patients from across the room. Look for the pattern, not one sign.',
        board: {
          title: 'COPD at the bedside',
          lines: [
            'Barrel chest from trapped air; a long breath out',
            'Pursed-lip breathing, tripod position, neck muscles working',
            'Wheezes, or quiet breath sounds in the worst lungs',
            'Chronic cough, mucus, breathless on effort',
            'Often thin: breathing burns calories',
          ],
        },
      },
      { say: 'Pursed-lip breathing keeps airways open longer, so trapped air can leave. Teach it: in through the nose for 2 counts, out through pursed lips for 4.' },
      {
        check: {
          ask: 'A patient with COPD sits leaning forward on his arms, breathing out through pursed lips. What is he doing, and what do you do?',
          replies: [
            'Helping himself breathe. Let him, stay with him, and check his SpO₂',
            'Showing off. Ask him to lie flat',
            'Hyperventilating from anxiety. Have him breathe into a bag',
          ],
          right: 0,
          why: 'The tripod position and pursed lips are the body’s own tools. Support them, check SpO₂ and his work of breathing, and never make a breathless patient lie flat.',
        },
      },
      {
        say: 'Oxygen is a drug: it needs an order, except in an emergency. Know the devices and roughly what each can give. Ranges differ a little by source.',
        board: {
          title: 'Oxygen devices',
          lines: [
            'Nasal cannula: 1–6 L/min, about 24–44% oxygen',
            'Simple face mask: 5–10 L/min, roughly 35–50%',
            'Non-rebreather mask: 10–15 L/min, roughly 60–90%',
            'Venturi mask: delivers an exact percent, useful in COPD',
            'Room air is about 21% oxygen',
          ],
        },
      },
      { say: 'For a cannula, a handy estimate is 20 percent plus 4 percent per liter per minute. So 2 liters is about 28 percent, and 4 liters about 36 percent.' },
      {
        solve: {
          title: 'Estimating the oxygen percent',
          prompt: 'A patient is on a nasal cannula at 5 L/min. Using the rule of thumb, oxygen % ≈ 20 + 4 × (liters per minute), what percent is he breathing?',
          answer: 40,
          unit: '%',
          hints: ['Multiply the flow by 4 first.', '4 × 5 = 20. Then add the 20 percent.'],
          solution: '4 × 5 = 20. 20 + 20 = 40, so about 40% oxygen. It is only an estimate: breathing pattern changes what he actually gets.',
          after: 'A rough number for a quick check. The order and the SpO₂ are what you manage by.',
        },
      },
      { say: 'In COPD the usual SpO₂ goal is 88 to 92 percent, not 95 to 100. Too much oxygen can raise carbon dioxide. Never withhold it from a struggling patient.' },
      {
        check: {
          ask: 'A COPD patient has an SpO₂ of 82% and is struggling to breathe. What is best?',
          replies: [
            'Withhold oxygen because it might raise his carbon dioxide',
            'Put him on a full non-rebreather and walk away',
            'Give oxygen, adjust it toward 88–92%, and call the provider or respiratory therapist',
          ],
          right: 2,
          why: 'A low SpO₂ needs oxygen now. The aim is to bring it into the target range, not above it, and to get the provider or RT involved. Never withhold it.',
        },
      },
      { say: 'Oxygen feeds fire. No smoking, candles or open flame near it. Keep cylinders upright and secured, and check the skin behind the ears and nose.' },
      {
        solve: {
          title: 'How long will the tank last?',
          prompt: 'An E cylinder reads 1,500 psi and the flow is 2 L/min. Minutes left = (psi − 200) × 0.28 ÷ flow. How many minutes until it reaches the 200 psi safe reserve?',
          answer: 182,
          tolerance: 1,
          unit: 'minutes',
          hints: ['First subtract the 200 psi reserve from the gauge reading.', '1,500 − 200 = 1,300. Multiply by 0.28, then divide by 2.'],
          solution: '1,500 − 200 = 1,300. 1,300 × 0.28 = 364. 364 ÷ 2 = 182 minutes. Hospitals set their own reserve and often use respiratory therapy for this, but you must know the idea before transport.',
          after: 'More than three hours. Now imagine the flow at 6 L/min: about an hour. Know your tank before you move a patient.',
        },
      },
      {
        lab: {
          title: 'Setting up oxygen for a COPD patient',
          at: 0,
          intro: 'Come to the demonstration table. The oxygen devices and a flowmeter are laid out. We will set up a COPD patient the right way.',
          steps: [
            { do: 'Check the order and the patient’s SpO₂', see: 'The order: nasal cannula at 2 L/min to keep SpO₂ 88–92%, and call before changing the flow. On room air his SpO₂ is 84%.' },
            {
              do: 'Connect the cannula and set the flow',
              ask: 'What flow do you set to start?',
              replies: ['10 L/min to be safe', '6 L/min', '2 L/min, as ordered'],
              right: 2,
              why: 'You start what is ordered, and this order says to call before any change. A cannula cannot give 10 L/min comfortably, and more is not safer in COPD.',
            },
            { do: 'Place the cannula', see: 'The prongs curve down into the nostrils and the tubing loops behind the ears. You check for pressure on the skin there and pad it if needed.' },
            {
              do: 'Recheck the SpO₂ after a few minutes',
              ask: 'The SpO₂ is now 97%. What do you do for a COPD patient?',
              replies: [
                'Leave it. That is a good number',
                'Raise the flow to make it 100%',
                'Report it and ask to lower the oxygen toward the 88–92% target',
              ],
              right: 2,
              why: 'In COPD, a number well above 92% can mean more oxygen than needed. Ask for an order to turn it down and keep within the target.',
            },
            { do: 'Post the safety signs and teach him', see: 'You put a no-smoking sign on the door, secure the cylinder, and tell him and his family: no cigarettes, candles or open flame in the room.' },
          ],
          record: 'In your own words: why is the SpO₂ goal lower in COPD than in other patients?',
          after: 'Order, target, flow, recheck, safety. Oxygen is easy to give and easy to give too much of.',
        },
      },
      {
        say: 'Inhalers are the daily medicine of COPD. Teaching the technique matters as much as the drug.',
        board: {
          title: 'Inhalers in COPD',
          lines: [
            'Short-acting bronchodilator (albuterol): quick relief',
            'Long-acting bronchodilators: every day, not for attacks',
            'Inhaled steroid: rinse the mouth after, to prevent thrush',
            'A spacer helps more medicine reach the lungs',
            'If both are due: bronchodilator first, then the steroid',
          ],
        },
      },
      { say: 'The best thing for COPD is to stop smoking. Offer help every time. Ask which vaccines are due: flu, pneumonia, COVID-19 and, for some, RSV.' },
      {
        explain: {
          ask: 'In your own words: why do we aim for an SpO₂ of 88–92% in COPD, and what must we never do?',
          look: ['88', 'carbon dioxide', 'oxygen', 'withhold'],
          model: 'In COPD, too much oxygen can let carbon dioxide build up, so the goal is a lower range of 88 to 92 percent. But we must never withhold oxygen from a patient who is low and struggling. We give it and adjust to the target.',
        },
      },
      { pause: PAUSE },
      { say: 'Recognize it, support the breathing, titrate the oxygen to the target, keep it safe. That is respiratory care in a sentence.' },
    ],
    recap: [
      'COPD includes chronic bronchitis and emphysema. Look for barrel chest, pursed lips, tripod position and chronic cough.',
      'Teach pursed-lip breathing: in for 2 counts through the nose, out for 4 through pursed lips.',
      'Oxygen needs an order. In COPD the usual SpO₂ goal is 88–92%, but never withhold it from a struggling patient.',
      'Keep oxygen safe: no flames, secured cylinders, skin checks. Rinse the mouth after an inhaled steroid.',
    ],
    words: [
      { term: 'COPD', means: 'chronic obstructive pulmonary disease: lasting airflow limitation' },
      { term: 'emphysema', means: 'lung disease where the air sacs are damaged and air is trapped' },
      { term: 'tripod position', means: 'sitting leaning forward on the arms to ease breathing' },
      { term: 'pursed-lip breathing', means: 'breathing out slowly through lips held as if to whistle' },
      { term: 'bronchodilator', means: 'a medicine that opens the airways' },
      { term: 'nasal cannula', means: 'a tube with two short prongs that give oxygen at the nostrils' },
      { term: 'spacer', means: 'a chamber attached to an inhaler to help the medicine reach the lungs' },
    ],
    homework: {
      deed: 'Practice pursed-lip breathing and make an oxygen safety card',
      how: 'Practice pursed-lip breathing for five minutes: in through the nose for two counts, out through pursed lips for four. Notice how it changes your breathing after a flight of stairs. Then write a pocket card for a family on home oxygen: five safety rules in plain words, such as no smoking, flames or candles, and keep cylinders upright.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs301-3',
    title: 'Diabetes, wounds and the surgical patient',
    minutes: 14,
    goals: [
      'Recognize and treat low blood sugar and teach safe diabetes self-care',
      'Prepare a patient for surgery and watch for the common problems afterward',
      'Spot a wound that is coming apart and know what to do',
    ],
    steps: [
      {
        say: 'Third lesson. Many surgical patients have diabetes, and many diabetic patients end up having surgery. A good nurse thinks about both at once.',
        board: {
          title: 'NURS 301 · Lesson 3: Diabetes and surgery',
          lines: [
            'Diabetes numbers and the two types',
            'Low blood sugar: the rule of 15',
            'Before surgery and after surgery',
            'Wounds that fail, and what to do',
          ],
        },
      },
      {
        say: 'Know the numbers. They are the language of diabetes care, and they are how you sort normal from not.',
        board: {
          title: 'Diabetes in numbers',
          lines: [
            'Normal fasting glucose: 70–99 mg/dL',
            'Diabetes: fasting 126+ · A1C 6.5%+ · random 200+ with symptoms',
            'Prediabetes: fasting 100–125 · A1C 5.7–6.4%',
            'Type 1: little or no insulin made · Type 2: the body resists it',
            'Low blood sugar, hypoglycemia: under 70 mg/dL',
          ],
        },
      },
      { say: 'The A1C is the average blood sugar over about three months. For many adults the goal is under 7 percent, but the provider sets it for each person.' },
      { say: 'Low blood sugar is the emergency to know best. Shaky, sweaty, hungry, confused, even combative: it looks like many things, so check a glucose.' },
      {
        say: 'If he is awake and able to swallow, you treat at once with fast sugar. The rule of 15 is easy to remember and works.',
        board: {
          title: 'Treating low sugar: the rule of 15',
          lines: [
            'Awake and can swallow: 15 grams of fast sugar',
            '4 oz juice, or 3–4 glucose tablets',
            'Recheck in 15 minutes. Repeat if still under 70',
            'Then a snack or meal if the next meal is far off',
            'Cannot swallow: nothing by mouth. Call for help',
          ],
        },
      },
      {
        lab: {
          title: 'A shaky, sweaty patient',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder, who has diabetes, says he feels shaky. Check him, and treat what you find.',
          steps: [
            { do: 'Look at him and ask how he feels', see: 'He is sweaty and trembling. He says he missed lunch and feels hungry and a little confused, but he is awake and answers you.' },
            { do: 'Check his glucose', see: 'The meter reads 52 mg/dL. That is low, well under the 70 line.' },
            {
              do: 'Treat him',
              ask: 'He is awake and can swallow. What do you give?',
              replies: [
                'Four ounces of juice',
                'A large meal, so he catches up',
                'Nothing until the provider arrives',
              ],
              right: 0,
              why: 'Fast sugar, about 15 grams, works in minutes: 4 oz of juice. A big meal digests too slowly, and waiting leaves him at risk of passing out.',
            },
            { do: 'Wait 15 minutes and recheck', see: 'You stay with him. The meter now reads 66 mg/dL. He feels better, but 66 is still under 70.' },
            {
              do: 'Decide what is next',
              ask: 'What now?',
              replies: [
                'Stop. He feels better',
                'Repeat the juice, recheck in 15 minutes, then give a snack',
                'Give his insulin so his sugar comes into range',
              ],
              right: 1,
              why: 'Feeling better is not the goal. Repeat until the glucose is 70 or higher, then a snack keeps it there. Insulin now would drive him lower and is dangerous.',
            },
          ],
          record: 'In your own words: why is it unsafe to stop treating when the patient simply feels better?',
          after: 'Check, treat, wait, recheck. And look for why it happened, so it does not happen again.',
        },
      },
      { say: 'High sugar slows wound healing and weakens defenses against infection. For a diabetic patient, good glucose control is part of wound care.' },
      {
        say: 'Insulin is a high-alert drug: a small mistake does great harm. Many hospitals have two nurses check each dose. Always have a current glucose.',
      },
      {
        solve: {
          title: 'A sliding scale dose',
          prompt: 'Sample scale for practice, not a real order: glucose 150–199 gives 2 units, 200–249 gives 4 units, 250–299 gives 6 units. Before lunch the glucose is 238. How many units?',
          answer: 4,
          unit: 'units',
          hints: ['Find which range 238 falls in.', '238 is between 200 and 249, so look at that row of the scale.'],
          solution: '238 falls in the 200–249 range, so the sample scale gives 4 units. A real dose comes only from the order, checked with a second nurse where the policy says so.',
          after: 'Reading a scale is the easy part. The real skill is the check before you give it.',
        },
      },
      { say: 'Teach foot care: look daily with a mirror, never go barefoot, test bath water with an elbow. Nerve damage can hide a wound he cannot feel.' },
      {
        check: {
          ask: 'A diabetic patient says he never looks at his feet because he cannot feel them anyway. What do you teach?',
          replies: [
            'He is right. There is nothing to see',
            'Look at them every day, since loss of feeling means he will not notice a wound',
            'Soak them in hot water daily',
          ],
          right: 1,
          why: 'Loss of feeling is exactly why he needs to look. A small blister can become a serious infection. And hot water can burn feet that cannot feel it.',
        },
      },
      {
        say: 'Now surgery. Before it, a nurse checks, prepares and teaches. After it, the nurse watches closely. Start with before.',
        board: {
          title: 'Before surgery',
          lines: [
            'Consent: the surgeon explains it; you confirm it is signed',
            'NPO: nothing by mouth as ordered; confirm last food and drink',
            'Site marked; allergies, medicines and ID band checked',
            'Remove jewelry and dentures as the policy says',
            'Teach: coughing, deep breathing, leg exercises, pain scale',
          ],
        },
      },
      {
        say: 'After surgery, airway, breathing and circulation come first, then the site, then pain. The common problems are the ones you can prevent.',
        board: {
          title: 'After surgery',
          lines: [
            'First: airway, breathing, circulation, vitals, the site',
            'Pain and nausea control; urine at least 30 mL an hour',
            'Incentive spirometer about 10 breaths an hour while awake',
            'Walk early; leg exercises; compression devices',
            'Splint the incision with a pillow to cough',
          ],
        },
      },
      {
        lab: {
          title: 'Incentive spirometry',
          at: 0,
          intro: 'Come to the demonstration table. This is an incentive spirometer. Let us teach it the way you will teach a patient after surgery.',
          steps: [
            { do: 'Sit upright and seal your lips on the mouthpiece', see: 'You hold the device level, exhale normally and then close your lips tightly around the mouthpiece.' },
            { do: 'Breathe in slowly and deeply', see: 'The piston rises to show how much air you took in. A slow breath keeps the small flow marker in its target zone. A quick, hard breath shoots it up.' },
            {
              do: 'Hold the breath, then rest',
              ask: 'After the breath, what do you tell the patient to do?',
              replies: [
                'Hold the breath about 3 seconds, breathe out, rest, repeat',
                'Breathe out immediately and repeat quickly ten times',
                'Take one big breath a day',
              ],
              right: 0,
              why: 'A short hold lets the air sacs open. Then rest and repeat, about 10 times an hour while awake, to prevent them collapsing and to prevent pneumonia.',
            },
            { do: 'Splint a pretend incision with a pillow', see: 'You hold a pillow firmly over the belly and cough. The cough is stronger and the pain is less, because the pillow supports the incision.' },
          ],
          record: 'In your own words: why does a post-operative patient need to do deep breathing and coughing?',
          after: 'Ten breaths an hour. A small habit that prevents one of the most common complications.',
        },
      },
      { say: 'Watch the incision. Dehiscence is when the wound edges come apart. Evisceration is when bowel or tissue pushes out through it. That is an emergency.' },
      {
        check: {
          ask: 'You find a patient’s abdominal incision open, with bowel visible. What do you do first?',
          replies: [
            'Push the bowel back in and apply a tight dressing',
            'Stay with him, cover it with sterile saline-soaked gauze, and call for help',
            'Leave to find his provider and return later',
          ],
          right: 1,
          why: 'Never push tissue back. Stay, keep the bowel moist with sterile saline gauze, position with knees bent, and call for urgent help.',
        },
      },
      {
        note: {
          prompt: 'Write the steps you would follow to treat a conscious patient with a glucose of 54.',
          example: 'Give 15 grams of fast sugar such as 4 oz of juice, recheck in 15 minutes, repeat if still under 70, then give a snack, and report it.',
        },
      },
      { pause: PAUSE },
      { say: 'Sugar, wound, breath. Three things to watch, and three things nurses prevent by watching.' },
    ],
    recap: [
      'Low blood sugar is under 70 mg/dL. Treat an awake patient with 15 g of fast sugar, recheck in 15 minutes, repeat if needed.',
      'Insulin is high-alert: check a current glucose first, follow the order, and have a second nurse check where policy requires.',
      'Before surgery: signed consent, NPO status, site and ID checks. After: ABCs, pain, spirometer, walking, splinting.',
      'If a wound opens, stay with the patient, cover it with sterile saline gauze, never push tissue back, and call for help.',
    ],
    words: [
      { term: 'hypoglycemia', means: 'low blood sugar, under 70 mg/dL' },
      { term: 'A1C', means: 'a blood test showing the average blood sugar over about three months' },
      { term: 'NPO', means: 'nothing by mouth, from the Latin for nothing through the mouth' },
      { term: 'incentive spirometer', means: 'a device that coaxes a patient to take slow, deep breaths' },
      { term: 'dehiscence', means: 'a surgical wound opening along its edges' },
      { term: 'evisceration', means: 'bowel or tissue pushing out through an open wound' },
      { term: 'high-alert medication', means: 'a drug that can cause serious harm if given in error, such as insulin' },
    ],
    homework: {
      deed: 'Make a low blood sugar action card',
      how: 'Make a pocket card for someone with diabetes that lists the signs of low blood sugar, the rule of 15 with examples of 15 grams of fast sugar, when to recheck, and when to call for help. Check the 15 gram amounts on a juice carton or the American Diabetes Association website. Show it to someone and ask whether it makes sense.',
      link: 'https://diabetes.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs301-4',
    title: 'Prioritizing care and clinical judgment',
    minutes: 14,
    goals: [
      'Use the ABCs and a few simple rules to decide who needs you first',
      'Walk through the steps of clinical judgment on a changing patient',
      'Decide what a nurse may hand to an aide and what she may not',
    ],
    steps: [
      {
        say: 'Last lesson, and the hardest skill in nursing: deciding. With five patients and one of you, what comes first? Today you learn how to think about that.',
        board: {
          title: 'NURS 301 · Lesson 4: Priorities and judgment',
          lines: [
            'Setting priorities: ABCs and a few rules',
            'The steps of clinical judgment',
            'Delegation: who does which task',
            'Practice with four patients',
          ],
        },
      },
      { say: 'Prioritizing is not guessing. It is a method, and a method is what keeps you steady when three things go wrong at once.' },
      {
        say: 'Start with these rules. They will settle most of your decisions, and the rest you will talk through with your charge nurse.',
        board: {
          title: 'Setting priorities',
          lines: [
            'Airway, breathing, circulation first (ABCs)',
            'Unstable before stable; new or sudden before long-standing',
            'Actual problems before risks of problems',
            'Safety first, then comfort, then teaching',
            'Ask: who could get worse in the next ten minutes?',
          ],
        },
      },
      { say: 'Maslow’s ladder helps too. Air, water and food come before safety, and safety before teaching. A patient who cannot breathe cannot learn.' },
      { say: 'Airway comes before breathing, and breathing before circulation, because without oxygen nothing else matters for long.' },
      {
        check: {
          ask: 'Two patients need you. One has new confusion and a breathing rate of 30. The other has a long-standing back pain of 6 of 10. Who first?',
          replies: [
            'The one with back pain, because he is more uncomfortable',
            'The one with new confusion and fast breathing',
            'Whoever asked first',
          ],
          right: 1,
          why: 'New confusion with a fast breathing rate suggests low oxygen or another dangerous change, and it is new. Pain that is long-standing and stable can wait a few minutes.',
        },
      },
      { say: 'Expected findings can wait more than unexpected ones. Soreness by a fresh incision is expected. Sudden severe pain, or a rigid belly, is not.' },
      {
        say: 'The NCLEX, the licensing exam, now tests clinical judgment as six steps. They are what experienced nurses do in their heads, spoken aloud.',
        board: {
          title: 'Clinical judgment: six steps',
          lines: [
            'Recognize cues: what is different, and what matters?',
            'Analyze cues: what could explain them?',
            'Prioritize hypotheses: what is the most urgent?',
            'Generate solutions · Take action',
            'Evaluate outcomes. Then go around again',
          ],
        },
      },
      {
        lab: {
          title: 'A post-operative patient changes',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is one day after abdominal surgery. Use the steps of clinical judgment out loud.',
          steps: [
            { do: 'Gather the cues', see: 'Pulse 112, up from 84. BP 98/60. Skin cool and pale. Urine 20 mL in the last hour. A small fresh spot of blood on the dressing. He says he is only tired.' },
            {
              do: 'Recognize which cues matter',
              ask: 'Which cues matter most?',
              replies: [
                'He says he is tired',
                'A rising pulse, falling BP, cool skin and low urine',
                'The small spot on the dressing',
              ],
              right: 1,
              why: 'Rising pulse, falling pressure, cool pale skin and low urine fit together and point to a body that is short of blood volume. Tiredness and a small spot alone would not.',
            },
            {
              do: 'Analyze them',
              ask: 'What could explain this group of cues?',
              replies: [
                'He needs more sleep',
                'Too many pillows',
                'Bleeding or low blood volume after surgery',
              ],
              right: 2,
              why: 'After surgery, this pattern most urgently suggests bleeding. Other causes exist, but you act on the most dangerous one first.',
            },
            {
              do: 'Take action',
              ask: 'What do you do?',
              replies: [
                'Stay, recheck vitals, check the incision, and call the provider or rapid response',
                'Check on him again in an hour',
                'Give him a snack and let him rest',
              ],
              right: 0,
              why: 'This is unstable and new. You stay, confirm your findings, and escalate with SBAR now. Waiting an hour may mean losing a lot more blood.',
            },
            { do: 'Evaluate', see: 'The provider orders IV fluids and labs. Fifteen minutes later his pulse is 100 and his BP 108/68, a little better. You keep reassessing. Evaluating is the step people forget.' },
          ],
          record: 'In your own words: what were the cues that changed your mind about Mr. Alder?',
          after: 'Cues, meaning, urgency, action, and a second look. That loop is clinical judgment.',
        },
      },
      {
        say: 'You cannot do it all alone, so you delegate. Your state’s nurse practice act and hospital policy decide what you may hand off. Learn the five rights.',
        board: {
          title: 'The five rights of delegation',
          lines: [
            'Right task · right circumstance · right person',
            'Right directions and communication',
            'Right supervision and evaluation',
            'RNs keep assessing, teaching, planning and evaluating',
            'Aides: routine tasks for stable patients, such as vitals',
          ],
        },
      },
      { say: 'Tell the aide what to report back: any number outside the ranges you give, and any change in how the patient looks or acts.' },
      { say: 'Delegating a task does not delegate responsibility. You still answer for it. So you give clear directions and check the result.' },
      {
        check: {
          ask: 'Which task can an RN delegate to an aide, for a stable patient?',
          replies: [
            'Assessing a new wound',
            'Teaching a patient how to give insulin',
            'Taking routine vital signs and reporting the numbers',
          ],
          right: 2,
          why: 'Routine measurements on a stable patient are fine, with a request to report anything outside the ranges. Assessing, teaching and judging are the nurse’s own.',
        },
      },
      { say: 'Nurses are safest in teams. Say what you know and what you are unsure of, and ask the charge nurse early. Asking is part of judgment, not a weakness.' },
      {
        lab: {
          title: 'Four patient cards',
          at: 0,
          intro: 'Come to the demonstration table. Four patient cards are laid out. You have one set of hands. Let us decide who gets you first.',
          steps: [
            { do: 'Read card A', see: 'A: Age 68, day 1 after hip surgery. Pain 4 of 10. Asks for a pain pill that is due in 30 minutes. Vitals stable.' },
            { do: 'Read card B', see: 'B: Age 72, COPD. SpO₂ 85% on 2 L/min, new confusion, breathing 30 times a minute.' },
            { do: 'Read cards C and D', see: 'C: Age 55, diabetes. Glucose 62, sweaty and shaky, awake. D: Age 80, heart failure, stable, waiting for teaching about daily weights.' },
            {
              do: 'Choose who is first',
              ask: 'Which patient needs you first?',
              replies: ['Card A', 'Card B', 'Card C', 'Card D'],
              right: 1,
              why: 'B has a breathing problem with new confusion: unstable and getting worse. C comes second, then A, with D last. A colleague could start C’s juice while you go to B.',
            },
          ],
          record: 'In your own words: how would you explain your order to the charge nurse?',
          after: 'Say your reasons out loud as you choose. Reasons are what make it judgment and not luck.',
        },
      },
      {
        solve: {
          title: 'Order the four patients',
          prompt: 'Using the four cards, type the letters in the order you would see them, first to last, with no spaces. Example form: ACDB.',
          answer: 'BCAD',
          accept: ['b c a d', 'b-c-a-d'],
          hints: [
            'Breathing problems with new confusion come before anything else.',
            'B first. Next the glucose of 62. Then pain that is due soon, and last, the stable patient waiting for teaching.',
          ],
          solution: 'B (airway and breathing, new confusion), C (low glucose, quickly treated), A (stable pain, a dose is soon due), D (stable, teaching can wait). In real life you would go to B, call for help, and ask a colleague to treat C at once.',
          after: 'Defensible, not rigid. A good reason for another order, said calmly, is also good judgment.',
        },
      },
      {
        note: {
          prompt: 'Write the one question you will ask yourself first when too many things need you at once.',
          example: 'Who could get worse in the next ten minutes, and is anyone struggling to breathe?',
        },
      },
      { pause: PAUSE },
      { say: 'That is NURS 301. The hardest thing I know about nursing: the right order matters more than speed. Slow down enough to ask who needs you first.' },
    ],
    recap: [
      'Priorities: ABCs, unstable before stable, new before old, actual before potential, safety before comfort.',
      'Clinical judgment: recognize cues, analyze them, prioritize hypotheses, generate solutions, act, evaluate.',
      'Delegate routine tasks for stable patients, with clear directions. Keep assessment, teaching, planning and evaluation.',
      'Say your reasons aloud when you choose. Escalate early, with SBAR, when a patient changes.',
    ],
    words: [
      { term: 'prioritization', means: 'deciding which patient or problem to deal with first' },
      { term: 'ABCs', means: 'airway, breathing, circulation: the first priorities in care' },
      { term: 'clinical judgment', means: 'noticing, interpreting and acting on changes in a patient’s condition' },
      { term: 'delegation', means: 'handing a task to another person while keeping responsibility for it' },
      { term: 'UAP', means: 'unlicensed assistive personnel, such as an aide or nursing assistant' },
      { term: 'unstable', means: 'a patient whose condition is changing and may get worse quickly' },
    ],
    homework: {
      deed: 'Prioritize four made-up patients and explain why',
      how: 'Write four short patient cards of your own, with ages, a problem and a few numbers. Mix one unstable breathing problem, one low-sugar patient, one stable pain patient and one stable patient waiting for teaching. Put them in order, write one sentence of reasoning for each, and explain your order aloud to a friend. Ask whether any reasoning is unclear.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs301-5',
    title: 'Practice: fluid balance and daily weights',
    minutes: 14,
    goals: [
      'Add up intake and output correctly and read the net balance',
      'Read a week of weights and catch the ones taken the wrong way',
      'Decide when a potassium value means hold the dose and call',
    ],
    steps: [
      {
        say: 'Welcome to unit two, Practice. Lesson 1 taught heart failure. Now you work real numbers until fluid checks feel automatic.',
        board: {
          title: 'NURS 301 · Practice: Fluid and Weights',
          lines: [
            'Intake and output, added up right',
            'Weight trends across a week',
            'Potassium on two kinds of diuretic',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'Intake and output, I and O, is the running count of fluid in and out. The daily weight tells you the total. I and O tells you where it went.' },
      {
        say: 'Here is what counts. Anything liquid at room temperature goes in. Anything you can measure comes out.',
        board: {
          title: 'What counts in I and O',
          lines: [
            'IN: drinks, soup, gelatin; ice chips count about half',
            'IN: IV fluids, IV medicines, tube feeds, flushes',
            'OUT: urine, vomit, drain output, liquid stool',
            '1 oz = 30 mL · a standard cup is 240 mL',
            'Urine: at least 30 mL an hour, or about 0.5 mL/kg/hr',
          ],
        },
      },
      { say: 'Let’s work one together. Mrs. Reyes, day shift, 0700 to 1500. Coffee 240 mL, juice 120 mL, and an IV running at 50 mL an hour.' },
      { say: 'Eight hours of IV at 50 mL is 400 mL. Add 240 and 120: intake is 760 mL. Her urine was 1,200 mL. She is 440 mL negative. The diuretic is working.' },
      {
        solve: {
          title: 'Your turn: the evening shift',
          prompt: 'From 1500 to 2300 Mrs. Reyes drinks 2 cups of tea (240 mL each) and 180 mL of soup. The IV runs at 50 mL/hr for all 8 hours. Her urine totals 1,450 mL. How many mL more came out than went in?',
          answer: 390,
          unit: 'mL',
          hints: [
            'Intake: 2 × 240, plus 180, plus 8 hours × 50 mL.',
            'Intake is 480 + 180 + 400 = 1,060 mL. Now subtract it from the output.',
          ],
          solution: 'Intake: 480 + 180 + 400 = 1,060 mL. Output: 1,450 mL. 1,450 − 1,060 = 390 mL more out than in, a net negative balance of 390 mL.',
          after: 'Did you remember the IV? It is the intake people forget most often.',
        },
      },
      { say: 'Now the weight. A single number tells you little. The trend over days is what you read, and each weight must be taken the same way.' },
      {
        say: 'These are the mistakes that make weights lie. Each one is common, and each one has a simple fix.',
        board: {
          title: 'When weights lie',
          lines: [
            'Different scale: bed scale one day, standing the next',
            'Different time: after breakfast instead of before',
            'Extra blankets, a full drain bag, shoes on',
            'Pounds typed where kilograms belong',
            'Fix: same scale, same time, same clothing; compare',
          ],
        },
      },
      {
        check: {
          ask: 'His weights are taken at 0600 before breakfast. Today the aide weighed him at 1000, after breakfast: 1.5 lb more. What do you do?',
          replies: [
            'Report a 1.5 lb fluid gain',
            'Note it, weigh him the standard way tomorrow, and explain why to the aide',
            'Stop doing weights',
            'Give an extra diuretic dose',
          ],
          right: 1,
          why: 'A weight taken a different way cannot be compared with the others. Note it, get the next one under the same conditions, and teach the aide why. Extra drugs need an order.',
        },
      },
      {
        solve: {
          title: 'A week of weights',
          prompt: 'Mr. Alder weighs 176.0 lb on Monday and 182.6 lb on Friday, on the same scale at the same time each morning. How many kilograms has he gained? Use 2.2 lb = 1 kg.',
          answer: 3,
          tolerance: 0.05,
          unit: 'kg',
          hints: ['Find the gain in pounds first.', '182.6 − 176.0 = 6.6 lb. Divide by 2.2.'],
          solution: '182.6 − 176.0 = 6.6 lb. 6.6 ÷ 2.2 = 3 kg, about 3 liters of fluid. That is over the 5 lb a week line, so you report it.',
          after: 'Three liters in four days. Report it before his lungs fill.',
        },
      },
      { say: 'Six and a half pounds in four days. He may feel fine, but his weight is warning you first. Report the trend, not only today’s number.' },
      {
        say: 'Potassium again, now with two kinds of drug pulling opposite ways. Furosemide lowers it. Spironolactone raises it.',
        board: {
          title: 'Potassium on diuretics',
          lines: [
            'Normal: 3.5–5.0 mEq/L',
            'Furosemide: watch for LOW: cramps, weakness, rhythm changes',
            'Spironolactone, ACE inhibitors, ARBs: watch for HIGH',
            'Weak kidneys raise the risk of a high potassium',
            'Out of range before a dose: hold it and call the provider',
          ],
        },
      },
      {
        check: {
          ask: 'A patient on spironolactone and lisinopril has a potassium of 5.8 mEq/L this morning. Both are due. What do you do?',
          replies: [
            'Give both. They are heart medicines',
            'Hold both and call the provider with the value',
            'Give half of each',
            'Give a banana to balance it',
          ],
          right: 1,
          why: 'Both drugs raise potassium, and 5.8 is high enough to cause dangerous rhythms. Hold them, report the value, and expect orders such as a repeat test or an ECG.',
        },
      },
      { say: 'When you call, give the number, the trend and the drugs: “Potassium 5.8, up from 5.1. Spironolactone and lisinopril are due. I am holding them.”' },
      {
        lab: {
          title: 'Mr. Alder’s fluid check',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is on day three of IV furosemide. Check his fluid status like a nurse who does this every day.',
          steps: [
            { do: 'Read the weight log', see: 'Day 1: 84.2 kg. Day 2: 83.1 kg. Day 3: 82.0 kg. All at 0600 on the same bed scale. He is losing about a liter a day.' },
            {
              do: 'Total yesterday’s I and O',
              ask: 'In: 1,300 mL. Out: 2,400 mL. What does this show?',
              replies: [
                'A net loss of 1,100 mL, which matches his weight loss',
                'A net gain of 1,100 mL',
                'Nothing. I and O never match weights',
              ],
              right: 0,
              why: 'Out minus in is 1,100 mL, and his weight fell 1.1 kg, about 1.1 liters. When two measures agree, you can trust both more.',
            },
            { do: 'Check his labs and his body', see: 'Potassium 3.3 mEq/L, down from 4.0. He says his calves cramp at night. His lungs have crackles only at the bases now, fewer than on day one.' },
            {
              do: 'Decide about the next dose',
              ask: 'His furosemide is due now. What do you do?',
              replies: [
                'Give it. His lungs are better',
                'Hold it and call the provider about the potassium of 3.3 and the cramps',
                'Skip it and tell no one',
              ],
              right: 1,
              why: 'The fluid plan is working, but 3.3 is low and he has cramps. The provider may give potassium or change the dose. Your job is to see it and say it.',
            },
          ],
          record: 'In your own words: how did the weight log and the I and O check each other?',
          after: 'Two measures that agree, and one lab that does not. That is how fluid care is read.',
        },
      },
      { say: 'Notice there was no new skill there. It was the checks from lesson 1, read together, every day.' },
      { say: 'Check your own math the same way. Does the answer fit the patient? A net loss of 9 liters in one shift does not. Go back and find the slip.' },
      {
        explain: {
          ask: 'Why can a single weight mislead you, and what makes a run of daily weights trustworthy?',
          look: ['same scale', 'same time', 'trend', 'clothing'],
          model: 'One weight can be off because of the scale, the time, food or clothing. Weights taken on the same scale, at the same time, in the same clothing can be compared, and the trend over days shows fluid gain or loss.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the lungs, with harder cases. Bring your fluid habits with you, because COPD and heart failure often come together.' },
    ],
    recap: [
      'I and O counts every fluid in (drinks, IV, feeds, flushes) and out (urine, vomit, drains). Do not forget the IV.',
      'Weights compare only when taken the same way: same scale, time and clothing. Read the trend, not one number.',
      'Furosemide lowers potassium; spironolactone, ACE inhibitors and ARBs raise it. Out of range before a dose: hold and call.',
      'Check that two measures agree. When they do not, find out why.',
    ],
    words: [
      { term: 'intake and output (I and O)', means: 'the measured record of all fluid going into and out of the body' },
      { term: 'net balance', means: 'intake minus output: positive means fluid gained, negative means fluid lost' },
      { term: 'hypokalemia', means: 'a low blood potassium, under 3.5 mEq/L' },
      { term: 'hyperkalemia', means: 'a high blood potassium, over 5.0 mEq/L' },
      { term: 'potassium-sparing diuretic', means: 'a diuretic, such as spironolactone, that keeps potassium in the body' },
    ],
    homework: {
      deed: 'Measure your cups and log one day of your own fluid intake',
      how: '1. Use a kitchen measuring cup to find how many mL your usual mug, glass and water bottle hold (1 cup is about 240 mL). Write them down.\n2. For one day, log every drink with its time and amount in mL, as a nurse would.\n3. Total it at night and compare it with what you guessed that morning.\n4. Make a blank 7-day log a heart failure patient could use, with columns for date, time, weight and notes.\nKeep your log and the blank template.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs301-6',
    title: 'Practice: COPD flare-ups and oxygen numbers',
    minutes: 14,
    goals: [
      'Recognize a COPD flare-up and what is usually ordered for it',
      'Judge whether to trust a pulse oximeter and work out tank time for a trip',
      'Watch an inhaler technique, correct it and check it with teach-back',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you COPD and oxygen. Today you practice the harder parts: a flare-up, a reading you should not trust, and a long trip.',
        board: {
          title: 'NURS 301 · Practice: COPD and Oxygen',
          lines: [
            'A flare-up: what changes',
            'When the oximeter is wrong',
            'Tank time for a transport',
            'Inhaler mistakes and teach-back',
          ],
        },
      },
      { say: 'A flare-up, or exacerbation, is a worsening beyond the usual day-to-day. Many follow a cold or flu. They are the main reason COPD patients come in.' },
      {
        say: 'Learn the classic signs. Then learn the usual treatment, because you will give it and watch for its side effects.',
        board: {
          title: 'A COPD flare-up',
          lines: [
            'More breathless than usual',
            'More sputum, or sputum turning yellow or green',
            'Usual care: short-acting bronchodilators, often nebulized',
            'A steroid such as prednisone, often 40 mg for 5 days',
            'Antibiotic if signs of infection; oxygen to 88–92%',
          ],
        },
      },
      { say: 'Steroids raise blood sugar. If your COPD patient also has diabetes, expect more glucose checks and perhaps more insulin. The lessons connect.' },
      {
        check: {
          ask: 'A COPD patient on prednisone for a flare-up has a glucose of 240 before lunch. He has no history of diabetes. What is most likely?',
          replies: [
            'A meter error. Ignore it',
            'Blood sugar raised by the steroid. Report it and follow the orders',
            'Low blood sugar',
            'He ate candy, so it does not matter',
          ],
          right: 1,
          why: 'Steroids often raise glucose, even in people without diabetes. Report it. The provider may order checks before meals and insulin while the steroid lasts.',
        },
      },
      {
        say: 'The oximeter is a tool, and tools can be wrong. Know when not to trust the number, and what to do instead.',
        board: {
          title: 'When SpO₂ may be wrong',
          lines: [
            'Cold hands, poor blood flow, shivering or movement',
            'Dark nail polish or artificial nails',
            'A weak or jumpy waveform on the screen',
            'May read falsely high in darker skin; the FDA has warned',
            'Ask: does the number fit how the patient looks?',
          ],
        },
      },
      { say: 'Look at the waveform or signal bar before you write the number down. Warm the hand, try another finger or an ear probe, and look at the patient.' },
      { say: 'If the patient looks worse than the number, believe the patient and report your concern. The provider may order an arterial blood gas.' },
      {
        check: {
          ask: 'The oximeter reads 95%, but the waveform is flat and jumpy, his lips look dusky, and he breathes 32 times a minute. What do you do?',
          replies: [
            'Chart 95% and move on',
            'Fix or move the probe, recheck, and report how he looks',
            'Remove his oxygen, since 95% is high',
            'Recheck in an hour',
          ],
          right: 1,
          why: 'A poor waveform means a number you cannot trust. Fix the probe and recheck, but act on what you see: dusky lips and fast breathing need the provider now.',
        },
      },
      { say: 'Now tank math for a real trip. Mr. Alder goes to CT, waits, and comes back. That can take 90 minutes. Will his tank last?' },
      {
        say: 'Each cylinder size has its own factor. The formula is the one from lesson 2. Only the factor changes.',
        board: {
          title: 'Tank time',
          lines: [
            'Minutes = (psi − 200) × factor ÷ L/min',
            'D cylinder factor: 0.16',
            'E cylinder factor: 0.28',
            '200 psi is a common safe reserve; follow your policy',
            'Not enough? Take a full tank or a second one',
          ],
        },
      },
      { say: 'Worked example: an E tank at 2,000 psi, 3 L/min. 1,800 × 0.28 = 504. Divided by 3 is 168 minutes. Plenty for a 90-minute trip.' },
      {
        solve: {
          title: 'The smaller tank',
          prompt: 'For the same 90-minute trip you are handed a D cylinder at 1,000 psi. His flow is 4 L/min. Using minutes = (psi − 200) × 0.16 ÷ L/min, how many minutes will it last?',
          answer: 32,
          unit: 'minutes',
          hints: ['Subtract the 200 psi reserve first.', '1,000 − 200 = 800. 800 × 0.16 = 128. Now divide by 4.'],
          solution: '1,000 − 200 = 800. 800 × 0.16 = 128. 128 ÷ 4 = 32 minutes. That is far short of 90. Get a full tank or a larger one before you leave the floor.',
          after: 'Thirty-two minutes for a ninety-minute trip. That bit of math prevents an emergency in an elevator.',
        },
      },
      {
        lab: {
          title: 'Watching an inhaler technique',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder says he uses his inhaler “just fine.” Ask him to show you, and watch every step.',
          steps: [
            { do: 'Ask him to show you', see: 'He takes off the cap and, without shaking it, puts the inhaler in his mouth while he is still breathing out.' },
            { do: 'Watch the puff and the breath', see: 'He presses it, then takes a quick, sharp gasp. A little mist escapes from the corners of his mouth. He breathes out at once.' },
            {
              do: 'Name the main errors',
              ask: 'Which errors matter most here?',
              replies: [
                'Breathing out into it, a fast breath, and no breath hold',
                'The color of the inhaler',
                'He held it in his right hand',
              ],
              right: 0,
              why: 'A slow, deep breath of 3 to 5 seconds and a hold of about 10 seconds carry the medicine down. Gasping and breathing out at once leave most of it in the mouth.',
            },
            { do: 'Add a spacer and demonstrate', see: 'You attach a spacer and show the steps. This time he shakes it, breathes out away from it, presses once, breathes in slowly and holds for a count of ten.' },
            {
              do: 'Check with teach-back',
              ask: 'Which question checks his understanding best?',
              replies: [
                '“Do you understand?”',
                '“Show me how you will take it tomorrow, and tell me why you hold your breath.”',
                '“Any questions?”',
              ],
              right: 1,
              why: 'Teach-back asks him to show it and say it in his own words. A yes to “Do you understand?” tells you almost nothing.',
            },
          ],
          record: 'In your own words: which inhaler errors did you see, and how did you fix them?',
          after: 'Many people use inhalers wrongly at first. Watching once is worth more than telling twice.',
        },
      },
      { say: 'Shake it if the label says to, breathe out away from it, press as a slow breath begins, hold ten seconds, and wait a minute between puffs.' },
      {
        note: {
          prompt: 'Write the three things you will look at before you trust an SpO₂ number.',
          example: 'The waveform or signal, the hand and probe (cold, polish, movement), and whether the number fits how the patient looks and breathes.',
        },
      },
      { pause: PAUSE },
      { say: 'A flare-up, a doubtful number, a short tank, a wrong technique. You will meet all four on a real shift, and now you know what to do.' },
    ],
    recap: [
      'A COPD flare-up: more breathless, more or colored sputum. Usual care: bronchodilators, a short steroid, antibiotics if infected, oxygen to 88–92%.',
      'Steroids raise blood sugar. Expect more glucose checks.',
      'Trust SpO₂ only with a good waveform and a number that fits the patient. If he looks worse than the number, act on how he looks.',
      'Tank minutes = (psi − 200) × factor ÷ flow: 0.16 for D, 0.28 for E. Check it before every trip.',
    ],
    words: [
      { term: 'exacerbation', means: 'a flare-up: a worsening of a long-term disease beyond the usual' },
      { term: 'nebulizer', means: 'a machine that turns liquid medicine into a mist to breathe in' },
      { term: 'pulse oximetry', means: 'measuring oxygen saturation (SpO₂) with a light sensor on a finger or ear' },
      { term: 'waveform', means: 'the moving line on the oximeter that shows whether the signal is good' },
      { term: 'teach-back', means: 'asking a patient to explain or show in his own words what you taught' },
    ],
    homework: {
      deed: 'Write an inhaler checklist and a tank-time table',
      how: '1. Watch a free inhaler technique video from the American Lung Association.\n2. Write a 10-step checklist for a metered-dose inhaler with a spacer, in plain words.\n3. Write two teach-back questions you would ask a patient.\n4. Make a small table of minutes left for an E and a D cylinder at 2,000 psi, at flows of 2, 4 and 6 L/min.\nKeep the page.',
      link: 'https://www.lung.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs301-7',
    title: 'Practice: insulin timing and the NPO patient',
    minutes: 14,
    goals: [
      'Match each type of insulin to when it starts and peaks, and time it with meals',
      'Work a mealtime and correction dose on a practice scale',
      'Plan glucose care for a diabetic patient who is NPO for surgery',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you the numbers and the rule of 15. Today, insulin timing, which is where many real diabetes errors happen.',
        board: {
          title: 'NURS 301 · Practice: Insulin and NPO',
          lines: [
            'Four kinds of insulin, by timing',
            'Meals, trays and timing errors',
            'A mealtime and correction dose',
            'The patient who cannot eat before surgery',
          ],
        },
      },
      {
        say: 'Learn insulin by when it works. Times vary by product and by person, so these are typical ranges.',
        board: {
          title: 'Insulin by timing (typical)',
          lines: [
            'Rapid (lispro, aspart): starts 10–15 min, peaks 1–2 h',
            'Short (regular): starts about 30 min, peaks 2–3 h',
            'Intermediate (NPH): starts 1–2 h, peaks 4–12 h',
            'Long (glargine, degludec): a day or more, little peak',
            'Low sugar is most likely near the peak',
          ],
        },
      },
      { say: 'Rapid-acting insulin goes with the meal, usually within 15 minutes before eating. So the tray should be in front of him first.' },
      {
        check: {
          ask: 'You gave rapid-acting insulin at 1200. At 1215 the lunch tray has not come, and the kitchen says it will be another hour. What is the risk?',
          replies: [
            'High sugar from the delay',
            'Low sugar, as the insulin starts working with no food',
            'No risk. Insulin waits for food',
            'An infection at the site',
          ],
          right: 1,
          why: 'Rapid insulin starts within about 15 minutes, food or not. Get him some carbohydrate now and check his glucose. Next time, confirm the tray first.',
        },
      },
      { say: 'NPH peaks in the afternoon if given in the morning. Low sugar from NPH often shows up then, so check a patient who seems sleepy or sweaty after lunch.' },
      { say: 'Basal insulin is the long-acting background dose. In type 1 diabetes it must never simply stop, even if he is not eating, or ketoacidosis can follow.' },
      {
        say: 'Many hospitals order insulin in parts: basal, mealtime and a correction for highs. Here is a practice example, not a real order.',
        board: {
          title: 'Mealtime plus correction (practice)',
          lines: [
            'Meal: 1 unit for every 15 g of carbohydrate',
            'Correction: 1 unit for every 50 mg/dL over 150',
            'Add the two for the total dose',
            'Not eating? No meal dose. Ask if unsure',
            'Hospital target for most adults: 140–180 mg/dL',
          ],
        },
      },
      { say: 'Worked example: lunch has 45 g of carbohydrate and his glucose is 200. Meal dose 45 ÷ 15 = 3 units. 50 over 150 adds 1 unit. Total 4 units.' },
      {
        solve: {
          title: 'Your turn: the dinner dose',
          prompt: 'Same practice orders. Dinner has 75 g of carbohydrate, and his glucose before dinner is 250 mg/dL. Meal: 1 unit per 15 g. Correction: 1 unit per 50 mg/dL over 150. How many units in total?',
          answer: 7,
          unit: 'units',
          hints: [
            'Meal dose first: 75 ÷ 15.',
            'Meal is 5 units. Correction: 250 − 150 = 100, and 100 ÷ 50 = 2. Add them.',
          ],
          solution: 'Meal: 75 ÷ 15 = 5 units. Correction: 250 − 150 = 100 mg/dL over; 100 ÷ 50 = 2 units. Total 5 + 2 = 7 units. A real dose comes only from the real order.',
          after: 'Seven units. If you got 10, you forgot to subtract 150 before dividing.',
        },
      },
      { say: 'Now a classic trap: he eats only a quarter of his tray. Some orders say to give the meal dose after the meal, based on what he ate. Know your order.' },
      {
        say: 'Surgery adds a twist: he is NPO. Here is how a nurse thinks about glucose before the operation.',
        board: {
          title: 'The diabetic patient who is NPO',
          lines: [
            'Check glucose often, usually every 4–6 hours while NPO',
            'Basal insulin usually continues, often at a lower dose',
            'No meal doses while he is not eating',
            'Some diabetes pills are held before surgery, as ordered',
            'Clarify any order that does not fit before you give it',
          ],
        },
      },
      {
        lab: {
          title: 'Insulin at the medication cart',
          at: 2,
          intro: 'Come to the medication cart. Caleb, our student nurse, is about to give insulin to a patient who is NPO for surgery at 1100.',
          steps: [
            { do: 'Read the orders with Caleb', see: 'Last night his glargine was given at the lower pre-op dose, as ordered. This morning: lispro by meal and correction scale. Glucose at 0700: 132.' },
            {
              do: 'Watch Caleb draw up a meal dose',
              ask: 'Caleb wants to give the 4-unit breakfast dose. Is that right?',
              replies: [
                'Yes. It is on the order',
                'No. He is NPO, so there is no meal; check whether a correction is due',
                'Yes, but give half',
              ],
              right: 1,
              why: 'Meal doses cover food. With no breakfast, a meal dose can drop him low before surgery. Look at the correction scale and clarify any doubt.',
            },
            { do: 'Check the correction scale', see: 'The correction starts above 150. His glucose is 132, so no correction is due. No insulin is given this morning, and you chart why.' },
            {
              do: 'Review the double check',
              ask: 'When insulin is given, what does an independent second check cover?',
              replies: [
                'Only the patient’s name',
                'The order, the current glucose, the insulin type, the dose drawn up, and the patient',
                'Nothing. Insulin is routine',
              ],
              right: 1,
              why: 'Insulin is high-alert. A second check, where policy requires it, covers each part: right patient, right product, right dose, right time, and a current glucose.',
            },
            { do: 'Plan the next glucose check', see: 'You plan a recheck before he leaves for surgery, and put the 0700 value and time in your handoff. Caleb writes both on his report sheet.' },
          ],
          record: 'In your own words: why is a meal dose of insulin dangerous for a patient who is NPO?',
          after: 'The order said lispro. The situation said no food. Reading both together is the job.',
        },
      },
      { say: 'Insulin pens are for one patient only. Never share a pen between patients, even with a new needle. Blood can flow back into the cartridge.' },
      {
        check: {
          ask: 'Which insulin habit is safe?',
          replies: [
            'Using one pen for two patients with a new needle each time',
            'Giving rapid insulin when the tray has arrived and he is ready to eat',
            'Giving a meal dose to a patient who is NPO',
            'Stopping basal insulin in type 1 when he skips a meal',
          ],
          right: 1,
          why: 'Pens are for one patient, NPO means no meal dose, and people with type 1 diabetes still need basal insulin. Rapid insulin goes with food that is really there.',
        },
      },
      { say: 'Check yourself on any dose. Is it the right kind, for this patient, at this time, with this food? If any answer is no, stop and ask.' },
      {
        explain: {
          ask: 'Why is rapid-acting insulin timed with the meal tray, and what do you do if the tray is late after you gave it?',
          look: ['tray', '15 minutes', 'low', 'carbohydrate', 'glucose'],
          model: 'Rapid insulin starts working in about 15 minutes, food or not, so I give it when the food is there. If the tray is late, I give him some carbohydrate such as juice, check his glucose and watch for low blood sugar.',
        },
      },
      { pause: PAUSE },
      { say: 'Insulin is half math and half timing, and most real errors are timing. Watch the clock and the tray.' },
    ],
    recap: [
      'Rapid insulin starts in 10–15 minutes and goes with food that is there. NPH peaks in 4–12 hours. Long-acting insulin is the background dose.',
      'A practice total dose = meal dose (carbs ÷ ratio) + correction (amount over target ÷ factor). Real doses come only from the order.',
      'NPO: no meal doses, frequent glucose checks, basal insulin usually continued as ordered. Never stop basal insulin in type 1.',
      'Insulin pens are for one patient only. Insulin is high-alert: check twice where policy says.',
    ],
    words: [
      { term: 'rapid-acting insulin', means: 'insulin that starts in about 10–15 minutes and is given with meals' },
      { term: 'basal insulin', means: 'long-acting background insulin that covers the body’s needs between meals' },
      { term: 'correction dose', means: 'extra insulin given to bring a high glucose back toward target' },
      { term: 'carbohydrate ratio', means: 'how many grams of carbohydrate one unit of insulin covers' },
      { term: 'DKA', means: 'diabetic ketoacidosis: a dangerous acid buildup when the body has too little insulin' },
    ],
    homework: {
      deed: 'Make an insulin timing chart and carb-count one of your meals',
      how: '1. Make a chart of four insulin types (rapid, short, intermediate, long) with typical onset, peak and how long each lasts, from the ADA or MedlinePlus.\n2. Mark on it when low blood sugar is most likely for each.\n3. Pick one of your own meals and add up its carbohydrate grams from the Nutrition Facts labels.\n4. Using the practice ratio of 1 unit per 15 g, work out what a meal dose would be, as math practice only.\nKeep the chart. Never change anyone’s real insulin.',
      link: 'https://diabetes.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs301-8',
    title: 'Practice: post-op problems and wound notes',
    minutes: 14,
    goals: [
      'Link a post-op fever or change to the day it usually appears',
      'Measure a wound and track its healing in numbers',
      'Write a clear wound note that the next nurse can use',
    ],
    steps: [
      {
        say: 'Lesson 3 covered before and after surgery. Today you practice the days after: what goes wrong, when, and how to describe a wound.',
        board: {
          title: 'NURS 301 · Practice: After Surgery',
          lines: [
            'What goes wrong, and on which day',
            'DVT and PE: the clots to catch',
            'Measuring a wound',
            'Writing the wound note',
          ],
        },
      },
      {
        say: 'A classic memory aid sorts post-op fever by day. It is a guide, not a rule, but it tells you where to look first.',
        board: {
          title: 'The five Ws of post-op fever',
          lines: [
            'Wind, days 1–2: lungs; deep breaths, spirometer, walking',
            'Water, days 3–5: urinary infection, often from a catheter',
            'Wound, days 5–7: infection of the incision',
            'Walking, day 5 on: a blood clot in a leg vein (DVT)',
            'Wonder drugs: a reaction to a medicine, any day',
          ],
        },
      },
      { say: 'Each W matches a nursing habit you already know: the spirometer, taking catheters out early, clean dressings, walking and leg exercises.' },
      {
        check: {
          ask: 'Day 4 after surgery, a patient with a urinary catheter has a temperature of 38.4 °C and cloudy urine. Which W fits best?',
          replies: ['Wind', 'Water', 'Walking', 'Wound'],
          right: 1,
          why: 'A catheter, cloudy urine and day 4 point to a urinary infection. Report it; the provider may order a urine test. Catheters should come out as early as the order allows.',
        },
      },
      {
        say: 'Clots deserve their own board. A clot in a leg can travel to the lungs, and that can kill in minutes.',
        board: {
          title: 'DVT and PE',
          lines: [
            'DVT: one calf or leg swollen, warm, red or painful',
            'PE: sudden breathlessness, chest pain, fast heart rate',
            'PE may also bring anxiety, low SpO₂, coughing blood',
            'Prevent: walking, leg exercises, compression, anticoagulant',
            'Suspect PE: stay, raise the head, oxygen, call for help',
          ],
        },
      },
      { say: 'Never massage a leg you suspect has a clot. Measure both calves at the same spot, compare them, and report.' },
      {
        check: {
          ask: 'Day 6 after hip surgery, a patient suddenly cannot catch her breath and has sharp chest pain. Pulse 124, SpO₂ 88%. What first?',
          replies: [
            'Walk her to ease it',
            'Stay, raise the head, give oxygen as allowed, and call the rapid response team',
            'Give a pain pill and recheck in an hour',
            'Massage her calf',
          ],
          right: 1,
          why: 'Sudden breathlessness and chest pain after surgery suggest a pulmonary embolism. Stay with her, support her breathing, and call for help at once.',
        },
      },
      { say: 'Now wounds. A wound note is only useful if the next nurse can tell whether it is better or worse. That takes numbers and plain words.' },
      {
        say: 'Measure the same way every time, in centimeters, with a disposable ruler, and with the patient in the same position.',
        board: {
          title: 'Measuring a wound',
          lines: [
            'Length: head to toe, the longest line',
            'Width: side to side, at right angles to the length',
            'Depth: a sterile swab at the deepest point',
            'Area: length × width, in cm²',
            'Also: wound bed, drainage, edges, skin around, odor',
          ],
        },
      },
      { say: 'Worked example: a wound 4.0 cm long and 2.5 cm wide has an area of 10 cm². Simple multiplication, but it turns “looks better” into a number.' },
      {
        solve: {
          title: 'Is it healing?',
          prompt: 'A week later the same wound is 3.0 cm long and 2.0 cm wide. Its area was 10 cm². By what percent has the area shrunk?',
          answer: 40,
          unit: '%',
          hints: ['Find the new area: 3.0 × 2.0.', 'The new area is 6 cm². Shrinkage = (10 − 6) ÷ 10.'],
          solution: '3.0 × 2.0 = 6 cm². (10 − 6) ÷ 10 = 0.4, so the area is 40% smaller. A wound that keeps shrinking is healing; one that stops shrinking needs a closer look from the provider or wound nurse.',
          after: 'Forty percent smaller. Now the next nurse can see the trend, not just your opinion.',
        },
      },
      { say: 'Measure the same way next time, too. A wound measured lying down one day and sitting up the next can seem to grow.' },
      { say: 'Drainage words: serous is clear and thin. Sanguineous is bloody. Serosanguineous is pink. Purulent is thick and cloudy, yellow or green: pus.' },
      {
        code: {
          title: 'Write the wound note',
          kind: 'write',
          prompt: 'Day 5 after abdominal surgery. The midline incision is 12 cm long with its edges together. There is a 1 cm red, warm area at the lower end and a small amount of thick yellow drainage. Temperature 38.1 °C. Write the note, including who you told.',
          starter: 'Wound looks a bit bad. Will keep an eye on it.',
          tests: [
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Gives a size in cm', uses: '\\b\\d+(\\.\\d+)?\\s?cm\\b' },
            { name: 'Describes the drainage', uses: 'purulent|yellow', flags: 'i' },
            { name: 'Describes the skin around it', uses: '\\b(red|redness|warm|warmth|erythema)\\b', flags: 'i' },
            { name: 'Says who you told', uses: '\\b(notified|informed|told|called|reported)\\b', flags: 'i' },
            { name: 'No vague words (bad, good, fine, okay)', lacks: '\\b(bad|good|fine|okay|ok)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the place and size: “Midline abdominal incision, 12 cm long.”',
            'Then the edges, the skin around it, the drainage and the temperature, each in plain words.',
            'End with what you did and who you told, with a time: “Dr. Patel notified at 1015.”',
          ],
          solution: 'Midline abdominal incision 12 cm long, edges together. A 1 cm area of redness and warmth at the lower end. Small amount of thick yellow purulent drainage on the dressing. Temperature 38.1 °C. Dressing changed per order. Dr. Patel notified at 1015 of possible wound infection; awaiting orders.',
          review: 'The professor looks for size in centimeters, the edges, the skin around the wound, the drainage described by color and thickness, the temperature, and who was told and when. No vague judgments.',
          after: 'The next nurse can picture that wound without lifting the dressing. That is the test of a good note.',
        },
      },
      { say: 'Two phrases will tempt you: “looks good” and “will monitor.” Neither tells the next nurse anything. Write what you saw and what you did.' },
      {
        note: {
          prompt: 'Write the five Ws of post-op fever, with one nursing action that helps prevent each.',
          example: 'Wind: spirometer and walking. Water: remove the catheter early. Wound: clean hands and dressings. Walking: leg exercises and walking. Wonder drugs: check allergies.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit two. You practiced fluid, oxygen, insulin and wounds with harder numbers. Next unit, we go on the job.' },
    ],
    recap: [
      'The five Ws guide where to look for a post-op fever: wind, water, wound, walking, wonder drugs.',
      'DVT: one swollen, warm, painful leg; never massage it. PE: sudden breathlessness and chest pain; stay and call for help.',
      'Measure wounds the same way each time in cm: length head to toe, width at right angles. Area = length × width.',
      'A wound note gives size, edges, skin around it, drainage, what you did and who you told. No “looks good.”',
    ],
    words: [
      { term: 'DVT', means: 'deep vein thrombosis: a blood clot in a deep vein, usually in the leg' },
      { term: 'pulmonary embolism', means: 'a clot that has traveled to the lungs and blocks blood flow there' },
      { term: 'serous', means: 'clear, thin, watery drainage' },
      { term: 'serosanguineous', means: 'thin, pink drainage: a mix of serous fluid and blood' },
      { term: 'purulent', means: 'thick, cloudy drainage, yellow or green: pus' },
      { term: 'approximated', means: 'wound edges that meet and line up neatly' },
    ],
    homework: {
      deed: 'Measure three paper wounds and write a note for each',
      how: '1. Draw three irregular wound shapes on paper: one large, one medium, one small.\n2. Measure each with a ruler in centimeters: length head to toe, width at right angles. Work out each area.\n3. For each, write a three-sentence wound note with its size, made-up drainage and skin around it, and who you told.\n4. Make a pocket card of the five Ws with one prevention step for each.\nKeep the sheet and the card.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs301-9',
    title: 'On the job: admitting a patient with heart failure',
    minutes: 14,
    goals: [
      'Run an admission the way a med-surg nurse does, in a sensible order',
      'Reconcile home medicines and score fall risk with a standard scale',
      'Call the provider with a clear SBAR and a clear request',
    ],
    steps: [
      {
        say: 'Unit three: on the job. Each lesson is a real case on a real floor. Today a patient arrives from the emergency department with heart failure.',
        board: {
          title: 'NURS 301 · On the Job: An Admission',
          lines: [
            'Meet Mrs. Reyes',
            'The first hour, in an order that works',
            'Medicines from home, and the risk scales',
            'The call to the provider',
          ],
        },
      },
      { say: 'Mrs. Ana Reyes is 74. She prefers Spanish. She came in breathless with swollen legs. Her daughter is with her, holding a bag of pill bottles.' },
      { say: 'First, language. In the U.S., hospitals that take federal funds must offer a qualified interpreter, free. Use one by phone or video, not her daughter.' },
      {
        check: {
          ask: 'Her daughter offers to translate everything so you can move faster. What is best?',
          replies: [
            'Accept. Family knows her best',
            'Thank her, and use a qualified medical interpreter for the assessment and teaching',
            'Use gestures and simple English',
            'Skip the history. The chart has it',
          ],
          right: 1,
          why: 'Family may leave things out, add their own views, or not know medical words. A qualified interpreter protects accuracy and privacy. The daughter can still stay and help.',
        },
      },
      {
        say: 'The first hour has an order. Safety and the ABCs come first. The long paperwork comes after she is settled.',
        board: {
          title: 'The first hour of an admission',
          lines: [
            'ABCs, vitals, SpO₂; head of bed up; call light in reach',
            'ID band, allergies, and the admission orders',
            'Focused assessment: lungs, legs, weight, mental status',
            'Medicines from home: the reconciliation list',
            'Risk scales for falls and skin, then the care plan',
          ],
        },
      },
      { say: 'Medication reconciliation is one accurate list of all she takes at home, compared with the hospital orders. It is a national patient safety goal.' },
      { say: 'Ask about every bottle, and also inhalers, eye drops, patches, vitamins and herbals. Ask how she really takes each one, not only what the label says.' },
      {
        check: {
          ask: 'Her bottle says furosemide 40 mg daily, but she says she takes it only on days she is not going out. What do you do?',
          replies: [
            'Record only what the label says',
            'Record both, the prescribed dose and how she really takes it, and tell the provider',
            'Tell her she is wrong and move on',
            'Throw the bottle away',
          ],
          right: 1,
          why: 'How she really takes it may explain why she is here. Write both, without judgment, and tell the provider. Later, teach her how to plan doses around outings.',
        },
      },
      {
        say: 'Now the risk scales. Many U.S. hospitals use the Morse Fall Scale for falls and the Braden Scale for skin. Here is Morse.',
        board: {
          title: 'Morse Fall Scale',
          lines: [
            'Fell in the last 3 months: 25 · Second diagnosis: 15',
            'Walking aid: cane or walker 15 · holds furniture 30',
            'IV or saline lock: 20',
            'Gait: weak 10 · impaired 20 · Forgets her limits: 15',
            'Many hospitals call 45 or more high risk',
          ],
        },
      },
      {
        solve: {
          title: 'Mrs. Reyes’s fall score',
          prompt: 'Mrs. Reyes fell at home last month, has more than one diagnosis, walks with a walker, has an IV, has a weak gait, and knows her limits. What is her Morse Fall Scale score?',
          answer: 85,
          unit: 'points',
          hints: [
            'Go down the scale item by item: fall, second diagnosis, walking aid, IV, gait, mental status.',
            '25 + 15 + 15 + 20 + 10, and 0 for knowing her limits.',
          ],
          solution: '25 (fall) + 15 (second diagnosis) + 15 (walker) + 20 (IV) + 10 (weak gait) + 0 (knows her limits) = 85. Far above 45, so she is at high risk of falling.',
          after: 'High risk means action: bed low and locked, call light close, nonslip socks, toileting rounds, and a bed alarm if your policy uses one.',
        },
      },
      { say: 'Furosemide makes her hurry to the bathroom, and hurrying is how people fall. Plan regular toileting rounds and keep a commode or urinal close.' },
      { say: 'The Braden Scale scores pressure injury risk from 6 to 23 across six areas, such as moisture and mobility. Lower is worse. 18 or less means at risk.' },
      {
        say: 'Then the call. You have new findings and her real dosing story. Organize them before you dial.',
        board: {
          title: 'SBAR to the provider',
          lines: [
            'S: who you are, the patient, the problem now',
            'B: why she is here, key history, medicines',
            'A: your findings, and what you think is going on',
            'R: what you need: an order, a visit, a time frame',
            'Read back any order you are given',
          ],
        },
      },
      {
        code: {
          title: 'Write the SBAR call',
          kind: 'write',
          prompt: 'Write what you will say to the hospitalist about Mrs. Reyes: SpO₂ 89% on 2 L, crackles at both lung bases, 3+ leg edema, weight 4 kg above her clinic weight, and furosemide skipped on outing days. You want IV diuretic orders.',
          starter: 'Hi, it’s the nurse. Mrs. Reyes is not doing great. What do you want to do?',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives the SpO₂ (89%)', uses: '\\b89\\b' },
            { name: 'Gives the lung finding (crackles)', uses: 'crackles', flags: 'i' },
            { name: 'Mentions how she takes her furosemide', uses: 'furosemide', flags: 'i' },
            { name: 'Makes a clear request', uses: '\\b(recommend|request|would like|could you|please)\\b', flags: 'i' },
            { name: 'No vague opener (not doing great, what do you want)', lacks: 'not doing (great|well)|what do you want', flags: 'i' },
          ],
          hints: [
            'S: “This is the nurse on 4 West, calling about Ana Reyes in room 412.”',
            'B and A: why she came in, then your numbers: SpO₂, lungs, legs, weight, and the skipped furosemide.',
            'R: say exactly what you want: “I would like an order for IV diuretic, and a time you can see her.”',
          ],
          solution: 'This is the nurse on 4 West, calling about Ana Reyes in room 412. She was admitted from the emergency department with heart failure. Her SpO₂ is 89% on 2 L by cannula, and she has crackles at both lung bases and 3+ edema in both legs. Her weight is 4 kg above her clinic weight, and she says she skips her furosemide on days she goes out. I think she is fluid overloaded. I would like an order for an IV diuretic and a time when you can see her.',
          review: 'The professor looks for the four SBAR parts in order, real numbers (SpO₂, edema, weight), the home furosemide story, the nurse’s own assessment, and a specific request.',
          after: 'That call takes about forty seconds, and the provider can act on every line of it.',
        },
      },
      { say: 'Notice what changed: numbers instead of “not doing great,” and a request instead of “what do you want.” That saves the provider minutes.' },
      {
        note: {
          prompt: 'Write the first five things you will do when a new patient reaches your floor, in order.',
          example: 'Check ABCs and vitals; raise the head of the bed and put the call light in reach; check the ID band and allergies; do a focused assessment; start the medication list.',
        },
      },
      { pause: PAUSE },
      { say: 'An admission is many small checks done in a smart order, and one clear call. Do it the same way every time, and you will not miss much.' },
    ],
    recap: [
      'Use a qualified medical interpreter, not family, for assessment and teaching. In the U.S. it is the patient’s right.',
      'First hour: ABCs and safety, ID and allergies, a focused assessment, then medicines and risk scales.',
      'Medication reconciliation lists what she really takes at home. Morse 45+ is high fall risk in many hospitals; Braden 18 or less is at risk.',
      'SBAR with numbers and a clear request. Read back any order.',
    ],
    words: [
      { term: 'medication reconciliation', means: 'comparing a patient’s full home medicine list with the hospital orders to find differences' },
      { term: 'qualified medical interpreter', means: 'a trained interpreter, in person, by phone or video, who knows medical language' },
      { term: 'Morse Fall Scale', means: 'a common score of fall risk from history, diagnoses, aids, IV, gait and mental status' },
      { term: 'Braden Scale', means: 'a score from 6 to 23 for pressure injury risk; lower means higher risk' },
      { term: 'read-back', means: 'repeating an order back to the person who gave it, to confirm it' },
    ],
    homework: {
      deed: 'Write an SBAR call for a made-up patient and record it in 60 seconds',
      how: '1. Make up an adult patient admitted with heart failure or COPD: age, findings and three numbers.\n2. Score the Morse Fall Scale for that patient and list three fall precautions that fit.\n3. Write a 5-to-8 sentence SBAR call to the provider, ending with a clear request.\n4. Read it aloud and record yourself on your phone. Aim for under 60 seconds, then cut anything extra.\nKeep the script and the recording. Use no real patient.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs301-10',
    title: 'On the job: sending a COPD patient home',
    minutes: 14,
    goals: [
      'Check the things that make a COPD discharge succeed or fail',
      'Teach with a COPD action plan and confirm it with teach-back',
      'Respect a patient’s choices while offering real help to quit smoking',
    ],
    steps: [
      {
        say: 'Today’s case: Mr. Alder goes home after a COPD flare-up. Discharge teaching starts on admission, but today it has to be complete.',
        board: {
          title: 'NURS 301 · On the Job: Going Home',
          lines: [
            'Why discharges fail',
            'The COPD action plan',
            'Home oxygen and medicines',
            'Quitting smoking, respectfully',
          ],
        },
      },
      { say: 'About one in five U.S. COPD patients is back in the hospital within 30 days. Medicare penalizes hospitals for high readmissions, so teams track it.' },
      { say: 'The fix is not one leaflet. It is the right things checked, taught in plain words, and proven with teach-back.' },
      {
        say: 'Discharges fail for a short list of reasons. Check each one before the patient leaves.',
        board: {
          title: 'Before he leaves',
          lines: [
            'Medicines: he has them, can afford them, knows each one',
            'Inhaler technique shown back to you',
            'Oxygen at home set up, at the right flow',
            'Follow-up visit booked, ideally within 7 days',
            'He knows which signs mean call, and which mean 911',
          ],
        },
      },
      { say: 'Use plain words. Many adults have limited health literacy, and anyone who is sick and tired understands less. Teach as if to everyone.' },
      {
        say: 'An action plan uses zones like a traffic light. The American Lung Association has a free one to fill in with the provider.',
        board: {
          title: 'A COPD action plan',
          lines: [
            'Green: usual breathing; daily medicines; stay active',
            'Yellow: more breathless, more or colored sputum',
            'Yellow: follow the plan and call the provider today',
            'Red: breathless at rest, chest pain, confused: call 911',
            'His own medicines and numbers go in each zone',
          ],
        },
      },
      {
        check: {
          ask: 'Using his plan, Mr. Alder says his sputum turned green and he is more breathless walking to the mailbox. Which zone, and what does he do?',
          replies: [
            'Green: carry on as usual',
            'Yellow: follow the plan’s steps and call his provider today',
            'Red: call 911',
            'No zone. Wait a week',
          ],
          right: 1,
          why: 'More breathlessness and colored sputum is a yellow-zone flare-up. Early treatment at home can stop it from becoming a red-zone emergency.',
        },
      },
      { say: 'He goes home on prednisone 40 mg a day for 5 days. Tell him to take it in the morning with food, and that it may raise his sugar and change his mood.' },
      {
        solve: {
          title: 'Counting tablets',
          prompt: 'Prednisone 40 mg by mouth daily for 5 days. The pharmacy fills 10 mg tablets. How many tablets should he have in total?',
          answer: 20,
          unit: 'tablets',
          hints: ['First, how many tablets make one day’s dose?', '40 ÷ 10 = 4 tablets a day. Multiply by 5 days.'],
          solution: '40 mg ÷ 10 mg = 4 tablets a day. 4 × 5 days = 20 tablets. Count the bottle with him: a short supply is caught before he goes home.',
          after: 'Twenty. If the bottle held ten, he would stop halfway and might flare again.',
        },
      },
      {
        say: 'Home oxygen comes from a medical equipment supplier. Before he leaves, confirm each of these.',
        board: {
          title: 'Home oxygen checklist',
          lines: [
            'Supplier name and phone number on his papers',
            'Flow ordered, such as 2 L/min, written down',
            'A portable tank for the ride home',
            'No smoking, flames or candles anywhere in the home',
            'Tubing length and trip hazards talked through',
          ],
        },
      },
      {
        lab: {
          title: 'Teach-back before discharge',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is dressed and ready. Before he goes, let’s check what he will really do at home.',
          steps: [
            { do: 'Ask him to name his medicines', see: 'He names his daily inhaler and the prednisone, but calls albuterol “the one I take every morning, no matter what.”' },
            {
              do: 'Respond to the error',
              ask: 'What is the right response?',
              replies: [
                'Let it go. Close enough',
                'Explain that albuterol is for quick relief when breathless, then ask him to say it back',
                'Give him a longer leaflet',
              ],
              right: 1,
              why: 'Mixing up the rescue and the daily inhaler is common. Re-teach in plain words, then check again with teach-back.',
            },
            { do: 'Ask about oxygen at home', see: 'He says, “Two liters. And my son smokes, but only in the kitchen.” The oxygen will be in the living room, the next room over.' },
            {
              do: 'Address the smoking',
              ask: 'What do you say?',
              replies: [
                'Nothing. It is his home',
                'Explain that oxygen feeds fire: no smoking indoors, and offer quit help for his son too',
                'Tell him he cannot have oxygen',
              ],
              right: 1,
              why: 'Smoking near oxygen causes burns and house fires. Say it plainly, ask that no one smoke indoors, and give the quitline number.',
            },
            { do: 'Book the follow-up', see: 'You confirm a clinic visit in 5 days and a referral to pulmonary rehab, and write both in his discharge papers.' },
          ],
          record: 'In your own words: what did teach-back catch that a signed form would have missed?',
          after: 'Two errors caught in five minutes. A signature on a form never catches anything.',
        },
      },
      { say: 'On smoking: ask, advise and offer help every time, without lecturing. The free U.S. quitline is 1-800-QUIT-NOW. Quit medicines come from the provider.' },
      {
        check: {
          ask: 'Mr. Alder says, “I’m seventy. I’m not quitting.” What respects him and still helps?',
          replies: [
            '“Then there is nothing I can do.”',
            '“It is your choice. If you change your mind, here is the quitline number.”',
            'Refuse to discharge him until he agrees',
            'Tell his son to hide the cigarettes',
          ],
          right: 1,
          why: 'Adults make their own choices. Your job is honest facts and an open door. Many people quit after several tries, so an offer now may matter later.',
        },
      },
      { say: 'If he says no, that is his right. Leave the door open: many people quit only after several tries, often with medicines that help.' },
      { say: 'Last, chart the teaching: who was taught, what, how, and what the teach-back showed. If it is not documented, the next nurse cannot build on it.' },
      {
        explain: {
          ask: 'Why is teach-back better than asking, “Do you have any questions?”',
          look: ['own words', 'show', 'understood', 'fix'],
          model: 'Teach-back asks the patient to explain or show it in his own words, so I can see what he really understood and fix mistakes. Most people say no to “Any questions?” even when they are confused.',
        },
      },
      { pause: PAUSE },
      { say: 'A good discharge is a promise kept: he knows his medicines, his zones, his oxygen rules and who to call. That is what keeps him at home.' },
    ],
    recap: [
      'Check before discharge: medicines in hand and understood, inhaler shown back, oxygen set up, follow-up booked, warning signs known.',
      'A COPD action plan: green (usual), yellow (flare-up: act and call today), red (call 911).',
      'Use plain words and teach-back. Chart who was taught, what, and the teach-back result.',
      'On smoking: ask, advise, offer help (1-800-QUIT-NOW), and respect his choice.',
    ],
    words: [
      { term: 'health literacy', means: 'how well a person can find, understand and use health information' },
      { term: 'action plan', means: 'a written plan of what to do in green, yellow and red zones of symptoms' },
      { term: 'readmission', means: 'a patient returning to the hospital soon after discharge, often counted within 30 days' },
      { term: 'pulmonary rehabilitation', means: 'a supervised program of exercise and teaching for people with lung disease' },
      { term: 'durable medical equipment', means: 'medical equipment for use at home, such as oxygen, walkers and hospital beds' },
    ],
    homework: {
      deed: 'Build a one-page COPD going-home resource sheet for your area',
      how: '1. Look up what your state’s quitline offers for free, through 1-800-QUIT-NOW or smokefree.gov.\n2. Search for a pulmonary rehab program and a Better Breathers Club near you (American Lung Association).\n3. Download the American Lung Association’s COPD action plan and read each zone.\n4. Put it on one page: the services, phone numbers and websites, plus three teach-back questions you would ask.\nKeep the page.',
      link: 'https://smokefree.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs301-11',
    title: 'On the job: the patient back from surgery',
    minutes: 14,
    goals: [
      'Take a handoff from the recovery room and know what to check first',
      'Give and reassess an opioid safely using a sedation scale',
      'Get a patient up for the first walk without a fall',
    ],
    steps: [
      {
        say: 'Today’s case: Mr. James Okafor, 61, coming up from the recovery room, the PACU, after bowel surgery. You are his nurse tonight.',
        board: {
          title: 'NURS 301 · On the Job: From PACU',
          lines: [
            'Taking the handoff',
            'The first check in the room',
            'Opioids: dose, sedation, breathing',
            'The first walk',
          ],
        },
      },
      {
        say: 'Handoffs fail when they are rushed. Many hospitals use a set format, such as I-PASS. Ask questions until you could explain him yourself.',
        board: {
          title: 'I-PASS handoff',
          lines: [
            'I: illness severity: stable, watcher or unstable',
            'P: patient summary: surgery, history, events',
            'A: action list: what is due, and when',
            'S: situation awareness: “if this happens, do that”',
            'S: synthesis: the receiver sums it up and asks',
          ],
        },
      },
      { say: 'The PACU nurse says: stable, bowel resection, sleep apnea, hydromorphone 0.5 mg IV at 1900, pain 4 of 10, urinary catheter in place.' },
      {
        check: {
          ask: 'Which detail in that handoff should change how closely you watch him?',
          replies: [
            'His age',
            'His sleep apnea, together with IV opioids',
            'The time of day',
            'That he has a catheter',
          ],
          right: 1,
          why: 'Sleep apnea raises the risk of breathing problems on opioids. Many hospitals use continuous pulse oximetry or capnography for patients like him. Ask whether he uses CPAP.',
        },
      },
      { say: 'So you ask, “Does he use CPAP at home, and did it come with him?” Then you sum him up in one sentence. A good receiver asks and repeats.' },
      { say: 'In the room, first look: airway, breathing, SpO₂, vitals. Then the dressing, drains, IV, catheter and pain. Compare each with the PACU numbers.' },
      {
        say: 'Opioids can slow breathing, and sleepiness usually comes first. So you score sedation. The POSS is a common scale.',
        board: {
          title: 'Pasero sedation scale (POSS)',
          lines: [
            'S: asleep, easy to wake: acceptable',
            '1: awake and alert · 2: slightly drowsy, easy to rouse',
            '3: often drowsy, drifts off mid-talk: unacceptable',
            '4: hardly rouses: stop the opioid and act now',
            'At 3: no more opioid; tell the provider; watch closely',
          ],
        },
      },
      { say: 'At 2200 his pain is 7. The order is hydromorphone 0.5 mg IV every 3 hours as needed. The vial holds 2 mg per mL.' },
      {
        solve: {
          title: 'The hydromorphone dose',
          prompt: 'Hydromorphone 0.5 mg IV is ordered. The vial holds 2 mg per mL. How many mL do you draw up?',
          answer: 0.25,
          tolerance: 0.001,
          unit: 'mL',
          hints: ['Dose wanted ÷ concentration.', '0.5 mg ÷ 2 mg per mL = ?'],
          solution: '0.5 mg ÷ 2 mg per mL = 0.25 mL. A volume this small is easy to get wrong: use a 1 mL syringe, and have it checked where your policy requires. Hydromorphone is a high-alert drug.',
          after: 'A quarter of a milliliter. Small numbers deserve the most care.',
        },
      },
      { say: 'Before the dose, check the last dose time, his sedation, breathing rate and SpO₂. After an IV opioid, reassess pain and sedation in 15 to 30 minutes.' },
      {
        lab: {
          title: 'Reassessing after an opioid',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder is playing Mr. Okafor tonight. Thirty minutes ago you gave hydromorphone. Go and reassess him.',
          steps: [
            { do: 'Speak to him and watch', see: 'He answers, then drifts off in the middle of a sentence. When you say his name, he opens his eyes, then closes them again.' },
            {
              do: 'Score his sedation',
              ask: 'What is his POSS score?',
              replies: ['1', '2', '3'],
              right: 2,
              why: 'Often drowsy, drifting off mid-sentence, but rousable: that is a 3, which is unacceptable. No more opioid now.',
            },
            { do: 'Count his breathing and check SpO₂', see: 'Respiratory rate 9, shallow, with pauses. SpO₂ 89% on room air. He snores loudly between breaths.' },
            {
              do: 'Act',
              ask: 'What do you do first?',
              replies: [
                'Let him sleep. He is comfortable',
                'Rouse him, have him breathe deeply, raise the head, give oxygen as allowed, call for help',
                'Give the next dose early so he stays comfortable',
              ],
              right: 1,
              why: 'Rouse him, position him, support his breathing and call the provider or rapid response. Have naloxone ready per order. Snoring with pauses means his airway is closing.',
            },
            { do: 'Reassess after help arrives', see: 'With the head up, his CPAP on and stimulation, his rate rises to 14 and SpO₂ to 94%. The provider lowers the opioid dose and adds non-opioid pain relief.' },
          ],
          record: 'In your own words: which sign came first, the sleepiness or the slow breathing?',
          after: 'Sedation warned you first. That is why we score it every time.',
        },
      },
      { say: 'If naloxone is given, pain can come back sharply, and naloxone may wear off before the opioid does. Stay with him and keep watching for hours.' },
      { say: 'His pain still matters. Pain is what the patient says it is. Use ice, positioning, splinting and scheduled non-opioid medicine as ordered, too.' },
      {
        check: {
          ask: 'A patient with past opioid use disorder rates his pain 8 after surgery. A coworker says, “He’s just drug-seeking.” What is right?',
          replies: [
            'Agree, and give nothing',
            'Assess and treat his pain like anyone’s, per the orders, and plan with the provider',
            'Give double doses on your own because he is tolerant',
            'Tell him to wait until morning',
          ],
          right: 1,
          why: 'People with a history of substance use feel real pain and may need careful plans. Assess, treat per orders, and plan with the provider. Labels harm care.',
        },
      },
      {
        say: 'The first walk is often the evening of surgery or the next morning, as ordered. Go in stages. Falls happen when people rush the first stand.',
        board: {
          title: 'The first walk',
          lines: [
            'Check pain, sedation and blood pressure first',
            'Sit up, then dangle the legs for a few minutes',
            'Stand with help; ask about dizziness',
            'Gait belt; a second person if needed; short distance',
            'Lines and catheter bag managed; nonslip socks on',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the checks you make before giving an IV opioid, and when you reassess afterward.',
          example: 'Time of last dose, sedation score, breathing rate and SpO₂, and pain. Reassess pain and sedation about 15 to 30 minutes after an IV dose.',
        },
      },
      { pause: PAUSE },
      { say: 'Handoff, first look, a careful opioid, a careful walk. Most of a post-op night is preventing harm you never get to see.' },
    ],
    recap: [
      'Take handoff in a set format such as I-PASS, ask questions, and sum it back. Flag risks like sleep apnea with opioids.',
      'Score sedation before and after opioids. POSS 3 or 4 is unacceptable: no more opioid, support breathing, call for help.',
      'Dose = ordered amount ÷ concentration. Reassess about 15–30 minutes after an IV opioid.',
      'Treat everyone’s pain honestly. Get up in stages: sit, dangle, stand, walk, with help.',
    ],
    words: [
      { term: 'PACU', means: 'post-anesthesia care unit: the recovery room after surgery' },
      { term: 'I-PASS', means: 'a handoff format: illness severity, patient summary, action list, situation awareness, synthesis' },
      { term: 'POSS', means: 'Pasero Opioid-induced Sedation Scale, used to catch oversedation early' },
      { term: 'naloxone', means: 'a medicine that reverses the effects of opioids' },
      { term: 'obstructive sleep apnea', means: 'a condition where the airway closes again and again during sleep' },
      { term: 'dangling', means: 'sitting on the edge of the bed with the legs down before standing' },
    ],
    homework: {
      deed: 'Write and record an I-PASS handoff for a made-up post-op patient',
      how: '1. Invent an adult patient on the evening of surgery: the operation, two history items, the last pain dose, vitals and one concern.\n2. Write the handoff in the five I-PASS parts.\n3. Record yourself giving it on your phone, in under two minutes.\n4. Make a pocket card of the POSS scale with what you do at each level.\nKeep the script, the recording and the card. Use no real patient.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs301-12',
    title: 'On the job: a full shift with four patients',
    minutes: 14,
    goals: [
      'Plan a shift with a report sheet, medicine windows and IV rates',
      'Delegate clearly, call a rapid response, and speak up when safety is at stake',
      'Report a near miss in a factual safety report',
    ],
    steps: [
      {
        say: 'Today’s case is a whole day shift: four patients, one aide, and a few surprises. This is what your first job will feel like.',
        board: {
          title: 'NURS 301 · On the Job: A Full Shift',
          lines: [
            'Report and the report sheet',
            'Timing medicines and fluids',
            'Delegating and speaking up',
            'A near miss, reported',
          ],
        },
      },
      { say: 'At 0700 you take report on four patients. Write it on a report sheet, the nurse’s “brain”: one box per patient, with a timeline down the side.' },
      {
        say: 'Not every medicine has the same window. U.S. guidance from ISMP sorts them, and your hospital’s policy sets the exact rules.',
        board: {
          title: 'When scheduled medicines are due',
          lines: [
            'Time-critical (e.g. some insulin): within 30 minutes',
            'Daily, weekly or monthly: within 2 hours',
            'More often than daily (up to every 4 h): within 1 hour',
            'Late or missed? Report it; never double the next dose',
            'Your hospital keeps its own time-critical list',
          ],
        },
      },
      {
        check: {
          ask: 'At 0900 three medicines are due: a once-daily vitamin, rapid insulin with a tray that just arrived, and a once-daily stool softener. Which first?',
          replies: [
            'The vitamin',
            'The rapid insulin, with the tray',
            'The stool softener',
            'All three can wait two hours',
          ],
          right: 1,
          why: 'The insulin is timed to the food in front of him. The once-daily medicines have a wider window and can follow a little later.',
        },
      },
      { say: 'IV fluids are on your timeline too. The pump runs in mL per hour, so you work out the rate from the order before you program it.' },
      {
        solve: {
          title: 'Setting the pump',
          prompt: 'Order: 1,000 mL normal saline IV over 8 hours. What rate, in mL per hour, do you program?',
          answer: 125,
          unit: 'mL/hr',
          hints: ['Rate = volume ÷ time.', '1,000 mL ÷ 8 hours = ?'],
          solution: '1,000 mL ÷ 8 h = 125 mL/hr. Confirm the order, the bag and the patient, and check the pump and the IV site on your rounds.',
          after: '125 mL an hour. Now ask: is that a sensible rate for a patient with heart failure? Sometimes the right move is to ask.',
        },
      },
      { say: 'Recheck pumps on your hourly rounds. A pump can run exactly as programmed and still be programmed wrong.' },
      { say: 'At 0930 you delegate to Rosa, the aide. Clear words make delegation safe: what, for whom, by when, and what to report back.' },
      { say: 'For example: “Rosa, please take vitals in rooms 2 and 4 by 1000. Tell me right away if a pulse is over 110, systolic BP under 100, or SpO₂ under 92.”' },
      {
        say: 'At 1030 Mrs. Reyes looks different: confused and gray. Hospitals have rapid response teams for this. The criteria differ by hospital.',
        board: {
          title: 'Common rapid response triggers',
          lines: [
            'Breathing under 8 or over 28 · SpO₂ under 90% on oxygen',
            'Heart rate under 40 or over 130',
            'Systolic blood pressure under 90',
            'New confusion or a sudden change',
            'Any time the nurse is worried',
          ],
        },
      },
      {
        lab: {
          title: 'The 1030 crunch',
          at: 0,
          intro: 'Come to the demonstration table. Four cards, a clock reading 1030, and three things happening at once. Decide like a working nurse.',
          steps: [
            { do: 'Read the four cards', see: 'Room 1: Mrs. Reyes, new confusion, SpO₂ 86%, pulse 128. Room 2: a stable patient needs help to the bathroom. Room 3: a pump alarms. Room 4: a provider wants a call back.' },
            {
              do: 'Choose your first move',
              ask: 'What do you do first?',
              replies: [
                'Go to Room 1, assess her, and call the rapid response team',
                'Return the provider’s call',
                'Silence the pump in Room 3',
              ],
              right: 0,
              why: 'New confusion with a low SpO₂ and a fast pulse is unstable. Go to her and call the rapid response team; that is exactly what it is for.',
            },
            {
              do: 'Hand off Room 2',
              ask: 'Who takes Room 2 to the bathroom?',
              replies: [
                'No one until you are free',
                'Rosa, the aide, with a reminder about his walker',
                'The provider',
              ],
              right: 1,
              why: 'Helping a stable patient to the bathroom fits an aide’s role. Name the safety detail, such as the walker, as you hand it over.',
            },
            { do: 'Ask the charge nurse for help', see: 'You say, “I’m with Room 1 and called a rapid response. Can someone check the pump in Room 3 and call back the provider for Room 4?” The charge nurse sends a colleague.' },
          ],
          record: 'In your own words: how did you split the four problems, and why?',
          after: 'You did not do it all. You did the right thing first and handed off the rest. That is a working nurse’s day.',
        },
      },
      {
        say: 'Sometimes you must speak up to someone senior. TeamSTEPPS, a U.S. team training program, teaches phrases built to be heard.',
        board: {
          title: 'Speaking up',
          lines: [
            'CUS: “I am Concerned.”',
            '“I am Uncomfortable.”',
            '“This is a Safety issue.”',
            'Two-challenge rule: say it twice, then go up the chain',
            'Anyone may stop the line if a patient is in danger',
          ],
        },
      },
      {
        check: {
          ask: 'A provider asks you to give a medicine you believe will harm the patient and brushes off your first concern. What next?',
          replies: [
            'Give it. The provider decides',
            'Say it again clearly, using CUS, and if it is still unresolved, go up the chain of command',
            'Give half the dose',
            'Say nothing and chart it',
          ],
          right: 1,
          why: 'Raise it twice, clearly. If it is still unsafe, go to the charge nurse or supervisor. You answer for every medicine you give.',
        },
      },
      { say: 'At 1300 Caleb nearly hangs the wrong IV bag, but the barcode scan catches it. No harm was done. It is still a near miss, and near misses get reported.' },
      {
        code: {
          title: 'Write the safety report',
          kind: 'write',
          prompt: 'Write a short safety report on the near miss: at 1300 an IV bag of potassium chloride meant for Room 4 was nearly hung in Room 2. The barcode scan alerted, and it was not given. Keep it factual.',
          starter: 'Caleb was careless and almost hurt someone. Not my fault.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Gives the time (1300)', uses: '1300' },
            { name: 'Says what caught it (scan or barcode)', uses: 'scan|barcode', flags: 'i' },
            { name: 'Says whether it reached the patient', uses: 'not given|no harm|did not reach|was not hung', flags: 'i' },
            { name: 'No blame words (careless, fault, blame, stupid, lazy)', lacks: '\\b(careless|fault|blame|stupid|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time and what happened, in plain facts.',
            'Then say what caught it and whether it reached the patient.',
            'End with anything in the setup that made the slip easy, such as where the bags were stored. Leave out names and blame.',
          ],
          solution: 'At 1300 a bag of potassium chloride ordered for the patient in Room 4 was brought to Room 2. Before hanging it, the nurse scanned the patient’s wristband and the bag, and the barcode system gave a wrong-patient alert. The bag was not given, and there was no harm to either patient. The bag was returned and both patients’ orders were checked. A possible factor: the two bags were stored side by side in the same bin.',
          review: 'The professor looks for the time, the facts in order, what caught the error, whether it reached a patient, a possible system cause, and no blame.',
          after: 'Facts, times, what caught it, no blame. Safety reports find weak systems, not bad people.',
        },
      },
      { say: 'Safety reports go to the hospital’s quality team, not into the chart. Many hospitals use a just culture: fix the system, do not punish honest slips.' },
      {
        explain: {
          ask: 'Why do hospitals want near misses reported when nothing went wrong?',
          look: ['system', 'learn', 'next time', 'harm'],
          model: 'A near miss shows a weak spot in the system before anyone is hurt. Reporting it lets the hospital learn and fix it, such as how bags are stored, so the next slip does not reach a patient.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a shift. You planned, timed, delegated, escalated, spoke up and reported. Next unit, you put this class to work in a project of your own.' },
    ],
    recap: [
      'A report sheet and timeline organize the shift. Time-critical medicines within 30 minutes; most daily ones within 2 hours.',
      'IV rate = volume ÷ hours. Recheck pumps and sites on every round.',
      'Delegate with what, who, when and what to report. Call a rapid response for unstable changes, or any time you are worried.',
      'Speak up with CUS and the two-challenge rule. Report near misses factually, without blame.',
    ],
    words: [
      { term: 'report sheet', means: 'a nurse’s one-page plan for the shift, with a box per patient and a timeline' },
      { term: 'time-critical medication', means: 'a medicine whose timing matters so much that it must be given within 30 minutes' },
      { term: 'rapid response team', means: 'a team that comes quickly to a patient who is getting worse, before a cardiac arrest' },
      { term: 'CUS', means: 'a TeamSTEPPS phrase for speaking up: concerned, uncomfortable, safety issue' },
      { term: 'near miss', means: 'an error caught before it reached the patient' },
      { term: 'just culture', means: 'a way of handling errors that fixes systems and does not punish honest mistakes' },
    ],
    homework: {
      deed: 'Plan a four-patient shift hour by hour and write a near-miss report',
      how: '1. Use the four patients from today’s lab, or invent four of your own.\n2. Make a report sheet: one box per patient, and an hour-by-hour plan from 0700 to 1500 with medicines, checks and teaching.\n3. Mark which tasks you would delegate to an aide and what she must report back.\n4. Write a 4-sentence safety report on a made-up near miss: the facts, the time, what caught it, no blame.\nKeep both pages. Use no real patient.',
      link: 'https://www.ismp.org',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs301-13',
    title: 'Your project: plan a patient teaching handout',
    minutes: 13,
    goals: [
      'Choose a topic and a reader for a one-page teaching handout',
      'Find trustworthy sources and write three learning goals you can test',
      'Set the standards your handout will be checked against',
    ],
    steps: [
      {
        say: 'Unit four is your project. For four lessons you will make one real thing: a one-page patient teaching handout on a topic from this class.',
        board: {
          title: 'Your Project: A Teaching Handout',
          lines: [
            '13 Plan it · 14 Write it',
            '15 Test and improve it · 16 Finish and show it',
            'One page, one topic, one reader',
            'Built from sources you can name',
          ],
        },
      },
      { say: 'Why this? Nurses teach every shift, and printed handouts go home with patients. Many are too hard to read. A clear one is a real skill to show.' },
      {
        say: 'Pick one topic narrow enough for a page. A good handout does one job well. Here are topics from this class.',
        board: {
          title: 'Pick one topic',
          lines: [
            'Daily weights for heart failure',
            'Using an inhaler with a spacer',
            'Treating low blood sugar: the rule of 15',
            'Using an incentive spirometer after surgery',
            'Oxygen safety at home',
          ],
        },
      },
      {
        check: {
          ask: 'Which topic is the best size for one page?',
          replies: [
            'Everything about diabetes',
            'Treating low blood sugar with the rule of 15',
            'All heart and lung diseases',
            'Hospital care',
          ],
          right: 1,
          why: 'One page can teach one action well. “Everything about diabetes” needs a book. A narrow topic is also easier to test: did the reader learn to do it?',
        },
      },
      { say: 'Next, the reader. Picture one person: an older adult going home, tired, maybe with weak eyesight, who is not a health worker. Write for that person.' },
      {
        say: 'Your facts must come from sources you can name, current and trustworthy. These are free and written for the public.',
        board: {
          title: 'Trustworthy sources',
          lines: [
            'MedlinePlus (U.S. National Library of Medicine)',
            'CDC and NIH websites',
            'American Heart Association, Lung Association, ADA',
            'Your textbook and this class’s lessons',
            'Check the date: updated within the last few years',
          ],
        },
      },
      { say: 'Write down where each fact comes from as you go. At the end you will list your sources, and a reviewer may check a few.' },
      { say: 'Now goals. A teaching goal says what the reader will be able to do, not what they will know. Use a verb you could watch someone do.' },
      { say: 'A good goal: “The reader can weigh himself each morning and say when to call.” A weak goal: “The reader will understand heart failure.”' },
      {
        check: {
          ask: 'Which is a well-written teaching goal?',
          replies: [
            'The reader will understand hypoglycemia',
            'The reader will know about sugar',
            'The reader can name two signs of low blood sugar and treat it with 15 grams of fast sugar',
            'The reader will appreciate diabetes care',
          ],
          right: 2,
          why: 'You can watch someone name signs and choose 15 grams of sugar. You cannot watch “understand” or “appreciate,” so you cannot test them.',
        },
      },
      {
        say: 'Set your standards now, so you know what “good” means before you start. We test against them in lesson 15.',
        board: {
          title: 'What the handout must meet',
          lines: [
            'Reading level: about 6th to 8th grade, or lower',
            'Three to five key actions, no more',
            'Short sentences, active voice, everyday words',
            'Large type, headings, white space',
            'Clear “Call your provider if…” and “Call 911 if…”',
          ],
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a short plan: your topic, your reader, three learning goals that each start with “can” and a verb you could watch, and at least one source you will use.',
          starter: 'My handout is about diabetes. I will make it good.',
          tests: [
            { name: 'Between 4 and 10 sentences', sentences: [4, 10] },
            { name: 'Between 50 and 200 words', words: [50, 200] },
            { name: 'Names the reader', uses: '\\b(reader|patient|adult|person)\\b', flags: 'i' },
            { name: 'Three goals with a verb you can watch (“can name”, “can treat”…)', count: '\\b(can|will be able to)\\s+(name|list|show|use|measure|weigh|treat|call|take|choose|explain|record|check|describe|do|find)\\b', min: 3, flags: 'i' },
            { name: 'Names a source', uses: 'medlineplus|\\bcdc\\b|\\bnih\\b|heart association|lung association|diabetes association|\\bADA\\b|textbook', flags: 'i' },
          ],
          hints: [
            'One sentence each for the topic and the reader: who, how old, what situation.',
            'Write each goal as its own sentence: “The reader can name…”, “The reader can treat…”, “The reader can call…”.',
            'End with your sources: “My sources are MedlinePlus and the American Diabetes Association.”',
          ],
          solution: 'My handout teaches an adult with diabetes how to treat low blood sugar at home. My reader is an older adult going home from the hospital who is not a health worker. After reading it, the reader can name three signs of low blood sugar. The reader can treat it with 15 grams of fast sugar and recheck in 15 minutes. The reader can call 911 when someone cannot swallow or will not wake up. My sources are MedlinePlus and the American Diabetes Association, and I will check every number against them.',
          review: 'The professor looks for one narrow topic, a specific reader, three goals built on verbs you can watch, and named, trustworthy sources.',
          after: 'That is a plan you can test. Every goal there can be checked with a real reader in lesson 15.',
        },
      },
      { say: 'Plan your time. Lesson 14 is writing, about 45 minutes. Lesson 15 tests the page with two real readers, so line them up now.' },
      { say: 'One safety line. Your handout gives general facts from public sources. It is not advice for one person, and it tells readers to follow their provider.' },
      {
        note: {
          prompt: 'Describe your reader in two sentences: age, situation, and what might make reading hard for them.',
          example: 'A 72-year-old man going home after a COPD flare-up. He is tired, reads with glasses, and has never used a spacer.',
        },
      },
      { pause: PAUSE },
      { say: 'A clear topic, a real reader, goals you can test, sources you can name. That is a plan worth writing from.' },
    ],
    recap: [
      'One page, one topic, one reader. Pick a narrow action from this class.',
      'Use current, trustworthy public sources and note where each fact comes from.',
      'Write goals with verbs you can watch: “The reader can name… treat… call…”.',
      'Set the standards first: a 6th–8th grade reading level, a few key actions, plain words, clear warning signs.',
    ],
    words: [
      { term: 'learning goal', means: 'what the reader will be able to do after the teaching, written with a verb you can observe' },
      { term: 'plain language', means: 'writing the reader can understand the first time: short sentences and everyday words' },
      { term: 'target reader', means: 'the one kind of person a piece of writing is made for' },
      { term: 'MedlinePlus', means: 'a free U.S. government website of health information written for the public' },
    ],
    homework: {
      deed: 'Write your handout plan and gather three trustworthy sources',
      how: '1. Choose one topic from today’s list (or another from this class) and one reader.\n2. Write three learning goals that start with “can” and a verb you could watch.\n3. Find three trustworthy sources (MedlinePlus, CDC, a national association) and save the links with their dates.\n4. Ask two adults who are not in health care whether they will read your draft next week. Write down who agreed.\nKeep the plan page.',
      link: 'https://medlineplus.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs301-14',
    title: 'Your project: write the handout',
    minutes: 14,
    goals: [
      'Write in plain language: short sentences, active voice, everyday words',
      'Lay out a page that an older or tired reader can use',
      'Add a simple tool, such as a log or checklist, that makes the action easy',
    ],
    steps: [
      {
        say: 'Lesson 14: write it. Today you turn your plan into a full draft, with a simple tool on it the reader can use.',
        board: {
          title: 'Your Project · Write It',
          lines: [
            'Plain language, rule by rule',
            'Fixing hard sentences',
            'Layout for a tired reader',
            'Adding a tool: a log or a checklist',
          ],
        },
      },
      {
        say: 'Plain language is a skill with rules. These matter most in health handouts.',
        board: {
          title: 'Plain language rules',
          lines: [
            'Most important action first',
            'One idea a sentence, about 15 words or fewer',
            '“You” and active voice: “Weigh yourself”',
            'Everyday words: “belly,” not “abdomen”',
            'Numbers as numerals: “2 pounds,” not “two pounds”',
          ],
        },
      },
      { say: 'Medical words creep in unnoticed. Swap them: hypoglycemia becomes low blood sugar, edema becomes swelling, dyspnea becomes trouble breathing.' },
      {
        check: {
          ask: 'Which sentence is plainest for a patient handout?',
          replies: [
            'Monitor for signs of fluid volume excess daily.',
            'Weigh yourself every morning after you use the bathroom.',
            'It is recommended that weights be obtained daily.',
            'Daily weight assessment is indicated.',
          ],
          right: 1,
          why: 'It speaks to “you,” names an action, uses everyday words and gives a clear time. The others are passive or full of medical words.',
        },
      },
      { say: 'Worked example. Hard: “Patients experiencing hypoglycemic symptoms should ingest 15 grams of rapidly absorbed carbohydrate.”' },
      { say: 'Plain: “Feel shaky or sweaty? Check your sugar. If it is under 70, drink 4 ounces of juice.” The same facts, a clear action, fewer hard words.' },
      {
        code: {
          title: 'Rewrite a hard sentence',
          kind: 'write',
          prompt: 'Rewrite this for a patient in plain words: “Patients with heart failure should obtain a daily weight prior to breakfast and notify their provider in the event of a weight gain exceeding 2–3 pounds in 24 hours or 5 pounds in one week.”',
          starter: 'Patients with heart failure should obtain a daily weight prior to breakfast and notify their provider in the event of a weight gain exceeding 2–3 pounds in 24 hours or 5 pounds in one week.',
          tests: [
            { name: 'Between 2 and 5 sentences', sentences: [2, 5] },
            { name: 'Between 15 and 60 words', words: [15, 60] },
            { name: 'No hard words (obtain, prior, notify, exceeding, in the event)', lacks: '\\b(obtain|prior|notify|exceeding|in the event)\\b', flags: 'i' },
            { name: 'Speaks to the reader as “you”', uses: '\\b(you|your)\\b', flags: 'i' },
            { name: 'Keeps the 2 to 3 pound number', uses: '\\b(2|two)\\b[\\s\\S]*\\b(3|three)\\b', flags: 'i' },
            { name: 'Keeps the 5 pound number', uses: '\\b(5|five)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the action: “Weigh yourself every morning before breakfast.”',
            'Then one sentence for each warning: a day, and a week.',
            '“Call your provider if you gain 2 to 3 pounds in one day. Also call if you gain 5 pounds in one week.”',
          ],
          solution: 'Weigh yourself every morning before breakfast. Call your provider if you gain 2 to 3 pounds in one day. Also call if you gain 5 pounds in one week.',
          review: 'The professor looks for short sentences that speak to “you,” the action first, everyday words, and both warning numbers kept exactly.',
          after: 'Three short sentences, every number kept. That is plain language: nothing lost, nothing hard.',
        },
      },
      { say: 'Read your rewrite aloud. If you run out of breath in a sentence, it is too long. Your ear is a free editor.' },
      {
        say: 'Layout counts as much as words. A tired reader scans first, so make the page easy to scan.',
        board: {
          title: 'Layout for a real reader',
          lines: [
            'A title that is the action: “Weigh Yourself Every Day”',
            'Headings, short lists, plenty of white space',
            'Type at least 12 point; 14 is kinder to older eyes',
            'Dark text on a light background; no all capitals',
            'A simple picture only if it shows the action',
          ],
        },
      },
      { say: 'Put the warning signs in their own box near the bottom: “Call your provider if…” and “Call 911 if…”. Readers look for those boxes.' },
      {
        say: 'Add one tool that makes the action easy: a place to write, a checklist or a chart. Tools turn reading into doing.',
        board: {
          title: 'Tools that fit each topic',
          lines: [
            'Daily weights: a 7-day weight log',
            'Inhaler: a step checklist to tick',
            'Low sugar: a list of foods that give 15 grams',
            'Spirometer: a 10-breaths-an-hour tally',
            'Oxygen: a home safety checklist',
          ],
        },
      },
      {
        solve: {
          title: 'Will it fit?',
          prompt: 'Your draft has 320 words. You set a target of 250 words so the page has room for headings, white space and a tool. How many words must you cut?',
          answer: 70,
          unit: 'words',
          hints: ['Subtract the target from the draft.', '320 − 250 = ?'],
          solution: '320 − 250 = 70 words. Cut repeats, background the reader does not need, and long phrases. Keep every action and every warning sign.',
          after: 'Cutting is most of writing. If it does not help the reader act, it goes.',
        },
      },
      {
        check: {
          ask: 'Your draft explains how the heart pumps in four sentences before reaching any action. What is the best fix?',
          replies: [
            'Keep it. Patients need the science',
            'Move the action to the top and cut the science to one sentence or none',
            'Add more science for balance',
            'Put it in smaller type',
          ],
          right: 1,
          why: 'Readers act on the first lines. Lead with what to do, and keep only the background that helps them do it.',
        },
      },
      { say: 'Last, a footer: your sources, the date, and “This handout gives general information. Follow your own provider’s advice.” Then save version 1.' },
      { say: 'Save each version with a number and a date. You will want to show how the handout changed, and why.' },
      {
        explain: {
          ask: 'Why does a handout lead with the action and not the background?',
          look: ['scan', 'first', 'do', 'tired'],
          model: 'Sick or tired readers scan the top and may stop there. If the first lines say what to do, they get the most important part even if they read nothing else.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a draft. Next lesson we find out whether it works, with numbers and with real readers.' },
    ],
    recap: [
      'Plain language: action first, short sentences, “you,” active voice, everyday words, numerals.',
      'Layout: an action title, headings, white space, 12–14 point type, a warning-sign box.',
      'Add one tool, such as a log or checklist, that turns reading into doing.',
      'Footer: sources, date, and a general-information line. Save numbered versions.',
    ],
    words: [
      { term: 'active voice', means: 'a sentence where the doer acts: “Weigh yourself,” not “Weights should be taken”' },
      { term: 'jargon', means: 'words that only people in one field understand' },
      { term: 'white space', means: 'empty space on a page that makes it easier to scan' },
      { term: 'version', means: 'a saved, numbered stage of a document, so its changes can be traced' },
    ],
    homework: {
      deed: 'Write the full draft of your teaching handout, with its tool',
      how: '1. Open a document, or use a sheet of paper. Write the title as an action.\n2. Write the body from your plan: the action first, three to five key steps, then the “Call your provider if…” and “Call 911 if…” box.\n3. Add one tool: a log, a checklist or a list of foods.\n4. Add the footer with your sources, the date and the general-information line. Save it as version 1.\nUse only facts you found in your sources.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs301-15',
    title: 'Your project: test and improve the handout',
    minutes: 14,
    goals: [
      'Measure your handout’s reading level and score it with the PEMAT',
      'Test it with real readers using teach-back, and fix what confused them',
      'Check every fact against your sources before the page is finished',
    ],
    steps: [
      {
        say: 'Lesson 15: test it. A draft is a guess. Today you measure it three ways and make it better.',
        board: {
          title: 'Your Project · Test and Improve',
          lines: [
            'Test 1: the reading level',
            'Test 2: the PEMAT score',
            'Test 3: real readers and teach-back',
            'Then a fact check, and version 2',
          ],
        },
      },
      {
        say: 'Reading level first. The Flesch-Kincaid grade level uses sentence length and syllables. Microsoft Word and free online checkers show it.',
        board: {
          title: 'Flesch-Kincaid grade level',
          lines: [
            'Grade = 0.39 × (words ÷ sentences)',
            '  + 11.8 × (syllables ÷ words) − 15.59',
            'Short sentences and short words lower it',
            'Aim: about 6th to 8th grade, or lower',
            'A guide only: it cannot judge meaning',
          ],
        },
      },
      { say: 'Worked example: 120 words in 12 sentences with 168 syllables. That is 10 words a sentence and 1.4 syllables a word.' },
      { say: 'Then 0.39 × 10 = 3.9, and 11.8 × 1.4 = 16.52. 3.9 + 16.52 − 15.59 = 4.83, about grade 4.8. That is easy to read.' },
      {
        solve: {
          title: 'Your turn: the grade level',
          prompt: 'A draft has 150 words, 10 sentences and 225 syllables. Using grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59, what is its grade level? Round to one decimal place.',
          answer: 8,
          tolerance: 0.05,
          accept: ['7.96'],
          unit: 'grade',
          hints: [
            'Words per sentence: 150 ÷ 10. Syllables per word: 225 ÷ 150.',
            '0.39 × 15 = 5.85, and 11.8 × 1.5 = 17.7. Add them and subtract 15.59.',
          ],
          solution: '150 ÷ 10 = 15, and 0.39 × 15 = 5.85. 225 ÷ 150 = 1.5, and 11.8 × 1.5 = 17.7. 5.85 + 17.7 − 15.59 = 7.96, about grade 8.0. That is at the top of the target, so shorten a few sentences.',
          after: 'Grade 8: just inside the target. Split two long sentences and it drops.',
        },
      },
      {
        check: {
          ask: 'Your handout scores grade 11. Which change lowers the score most?',
          replies: [
            'Use larger type',
            'Split long sentences and swap long medical words for short everyday ones',
            'Add a picture',
            'Print it in color',
          ],
          right: 1,
          why: 'The grade comes only from sentence length and syllables. Shorter sentences and shorter words lower it. Type, color and pictures help reading, but do not change the score.',
        },
      },
      {
        say: 'Second test: the PEMAT, a free tool from AHRQ, a U.S. federal agency. It scores how understandable and how actionable a handout is.',
        board: {
          title: 'PEMAT for print (PEMAT-P)',
          lines: [
            '17 understandability items, 7 actionability items',
            'Score each item Agree (1), Disagree (0), or N/A',
            'Score = points ÷ items scored × 100; leave out N/A',
            'Many teams aim for 70% or more on each',
            'Each “disagree” tells you what to fix',
          ],
        },
      },
      {
        solve: {
          title: 'Your PEMAT score',
          prompt: 'You score the 17 understandability items. Two do not apply (N/A). Of the other 15, you mark 12 Agree and 3 Disagree. What is your understandability score, in percent?',
          answer: 80,
          unit: '%',
          hints: ['Leave out the N/A items: you divide by 15, not 17.', '12 ÷ 15 = ?, then times 100.'],
          solution: '12 ÷ 15 = 0.80, so 80%. That is over 70%, but the three “disagree” items are your to-do list.',
          after: 'Eighty percent, with a clear list of three things to fix.',
        },
      },
      { say: 'A score is a number, not a verdict. Use it to find the sentences that need work. Real readers come next.' },
      { say: 'Third, real readers. Ask two adults outside health care to read it, then use teach-back: “Tell me in your own words what you would do if…”' },
      { say: 'You are testing the handout, not teaching them medicine or checking their health. Wherever a reader stumbles, the page needs work, not the reader.' },
      {
        lab: {
          title: 'A reader test at the bedside',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder will be your first test reader. Hand him the low blood sugar draft and watch him read.',
          steps: [
            { do: 'Hand him the page and watch', see: 'He reads the title, skims the first box and skips the long paragraph in the middle. He squints at the small print in the food list.' },
            {
              do: 'Ask a teach-back question',
              ask: 'Which question best tests the handout?',
              replies: [
                '“Was that clear?”',
                '“If your sugar were 60 and you felt shaky, what would you do?”',
                '“Did you like it?”',
              ],
              right: 1,
              why: 'A real situation makes him use the page. “Was that clear?” and “Did you like it?” get polite yeses that tell you nothing.',
            },
            { do: 'Listen to his answer', see: 'He says, “Eat a sandwich and lie down.” He missed the 15 grams of fast sugar and the recheck, which sit in the paragraph he skipped.' },
            {
              do: 'Decide the fix',
              ask: 'What is the best change to the handout?',
              replies: [
                'Tell him to read more carefully',
                'Move the rule of 15 into numbered steps in a box at the top, in larger type',
                'Add more detail to the middle paragraph',
              ],
              right: 1,
              why: 'He read the top and skipped the dense part. Put the key action where eyes land, in numbered steps, and test again.',
            },
            { do: 'Test the new version', see: 'With the steps boxed at the top, he says, “Four ounces of juice, check again in 15 minutes, and do it again if it is still low.” The fix worked.' },
          ],
          record: 'In your own words: what did the reader test show that the reading-level score could not?',
          after: 'The score said the words were easy. The reader showed you where the page hid the answer.',
        },
      },
      {
        say: 'Last test: the facts. Every number goes back to its source. A teaching handout with a wrong number is worse than none.',
        board: {
          title: 'Fact check',
          lines: [
            'Every number matches a named source',
            'Every source is current, within a few years',
            'Warning signs match the source’s list',
            'If you can, ask a nurse or instructor to review it',
            'Fix it, then save version 2 with a change log',
          ],
        },
      },
      {
        check: {
          ask: 'Your handout says “drink 8 ounces of juice.” Your source says 4 ounces, about 15 grams of sugar. What do you do?',
          replies: [
            'Leave it. More is safer',
            'Change it to 4 ounces to match the source, and note the fix',
            'Remove the number',
            'Ask your reader which they prefer',
          ],
          right: 1,
          why: 'The handout must match its source. Too much sugar overshoots, and readers trust a printed number. Record the change in your log.',
        },
      },
      { say: 'The score, the readers and the facts each catch different problems. That is why you run all three.' },
      { say: 'Keep a short change log: what each test found and what you changed. That log is the best evidence of your skill.' },
      {
        note: {
          prompt: 'Write your three biggest fixes, and which test found each one.',
          example: 'Moved the rule of 15 to the top (reader test). Split four long sentences (grade level). Changed 8 oz to 4 oz of juice (fact check).',
        },
      },
      { pause: PAUSE },
      { say: 'Three tests, one fact check, one better page. Next time you finish it and learn how to show it.' },
    ],
    recap: [
      'Flesch-Kincaid grade = 0.39 × words per sentence + 11.8 × syllables per word − 15.59. Aim for 6th–8th grade or lower.',
      'The free AHRQ PEMAT scores understandability and actionability: agrees ÷ items scored × 100, N/A left out.',
      'Test with real readers using teach-back. Where they stumble, fix the page.',
      'Check every fact against its source, then save version 2 with a change log.',
    ],
    words: [
      { term: 'Flesch-Kincaid grade level', means: 'a reading-level score from sentence length and syllables per word' },
      { term: 'PEMAT', means: 'Patient Education Materials Assessment Tool, a free AHRQ checklist for handouts' },
      { term: 'understandability', means: 'how easily readers can understand the key messages' },
      { term: 'actionability', means: 'how clearly readers can tell what to do' },
      { term: 'change log', means: 'a list of what was changed in each version, and why' },
    ],
    homework: {
      deed: 'Score your handout, test it with two readers, and save version 2',
      how: '1. Find the Flesch-Kincaid grade of your draft in Word or a free checker. Write it down.\n2. Score it with the free AHRQ PEMAT for print and write both percentages.\n3. Ask two adults outside health care to read it. Ask two teach-back questions and write what they said. You are testing the page, not giving anyone advice.\n4. Check every number against your sources. Make your fixes, save version 2, and write a short change log.',
      link: 'https://www.ahrq.gov/health-literacy/patient-education/pemat.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs301-16',
    title: 'Your project: finish and show it',
    minutes: 13,
    goals: [
      'Finish the handout as a clean file with sources and a change log',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next after this class',
    ],
    steps: [
      {
        say: 'Last lesson of NURS 301. Today you finish your handout, put it in a portfolio, and learn to talk about it.',
        board: {
          title: 'Your Project · Finish and Show',
          lines: [
            'The final file',
            'The portfolio page',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Finish the file properly. Small details show care, and care is what a nurse manager looks for.',
        board: {
          title: 'The final file',
          lines: [
            'The handout as a PDF, with version and date in the footer',
            'A list of sources, with links and dates',
            'Before and after scores: grade level and PEMAT',
            'Your change log, one line per fix',
            'Who reviewed it, if anyone did',
          ],
        },
      },
      { say: 'Print it once and hold it at arm’s length. Is the action obvious in three seconds? If not, make one more fix.' },
      {
        say: 'A portfolio page tells the story in four parts, so a reader sees the problem, your work and the result.',
        board: {
          title: 'The portfolio page',
          lines: [
            'Problem: who needed what, and why it matters',
            'Process: sources, plan, plain language, tests',
            'Result: scores before and after; what readers said',
            'Lesson: what you would do differently next time',
          ],
        },
      },
      {
        solve: {
          title: 'Your improvement in numbers',
          prompt: 'Version 1 of your handout scored grade 10.4 on Flesch-Kincaid. Version 2 scored grade 6.8. By how many grade levels did you lower it?',
          answer: 3.6,
          tolerance: 0.05,
          unit: 'grade levels',
          hints: ['Subtract the new grade from the old one.', '10.4 − 6.8 = ?'],
          solution: '10.4 − 6.8 = 3.6 grade levels. A number like this belongs in your résumé line: it shows a result, not just an effort.',
          after: 'Three and a half grade levels easier. That is a result you can name.',
        },
      },
      { say: '3.6 grade levels is a real result. Pair it with what your readers said, and you have evidence, not just a claim.' },
      { say: 'Now the résumé line. Start with a verb, say what you made, and give a number. Keep it to one or two lines.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Worked on a handout',
            'Responsible for patient education materials',
            'Wrote a low blood sugar handout; cut reading level from grade 10.4 to 6.8; reader-tested',
            'Very passionate about teaching',
          ],
          right: 2,
          why: 'It starts with a verb, names the thing, and gives numbers and a test. The others say little that a manager can check.',
        },
      },
      { say: 'In an interview, tell it as a story with STAR: the Situation, your Task, the Actions you took, and the Result. Keep it to about one minute.' },
      {
        code: {
          title: 'Your interview answer',
          kind: 'write',
          prompt: 'Write your answer to: “Tell me about a time you improved patient education.” Use your project and the STAR shape: situation, task, actions, result.',
          starter: 'I made a handout once. It was good.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Between 60 and 180 words', words: [60, 180] },
            { name: 'Gives a result in numbers (grade, score, PEMAT)', uses: '\\b(grade|percent|score|PEMAT)\\b', flags: 'i' },
            { name: 'Says how you tested it', uses: '\\b(tested|test|teach-back|readers?)\\b', flags: 'i' },
            { name: 'No empty praise words (good, nice, great)', lacks: '\\b(good|nice|great)\\b', flags: 'i' },
          ],
          hints: [
            'Situation and task in two sentences: what you saw, and what you set out to make.',
            'Actions: your sources, plain language, and the three tests.',
            'Result: the numbers before and after, and what a reader could now do.',
          ],
          solution: 'In my medical-surgical nursing class, I saw that many low blood sugar handouts were hard to read. My task was to make a one-page handout an older adult could use at home. I built it from MedlinePlus and the American Diabetes Association, wrote it in plain language, and tested it with the Flesch-Kincaid grade, the PEMAT and two readers using teach-back. One reader missed the rule of 15, so I moved it into a numbered box at the top. The final version scored grade 6.8, down from 10.4, and both readers could explain the steps.',
          review: 'The professor looks for the STAR shape, specific actions, the tests named, and a result with numbers. It should sound like the student, not like a brochure.',
          after: 'That answer shows skill, care and honesty in one minute. Say it aloud twice before any interview.',
        },
      },
      { say: 'Say your answer aloud twice. The second time is always shorter and calmer.' },
      { say: 'Be honest about what it is: a class project with general information, not a hospital-approved handout. Honesty is part of a good story.' },
      {
        say: 'What next? This class leads to more, at school and on the job.',
        board: {
          title: 'What to learn next',
          lines: [
            'NURS 304: leadership and the NCLEX-RN',
            'Practice NCLEX questions on priorities and safety',
            'A med-surg job: where many new nurses start',
            'Later: CMSRN certification, after RN practice',
            'Keep teaching: every patient is a reader',
          ],
        },
      },
      { say: 'The CMSRN, the med-surg nursing certification, requires RN practice hours first. Check the current rules with the certifying board when you get there.' },
      {
        check: {
          ask: 'Your handout is finished. Before it is given to real patients at a hospital, what must happen?',
          replies: [
            'Nothing. It is done',
            'The hospital reviews and approves it through its patient education process',
            'You post it on social media',
            'One friend reads it',
          ],
          right: 1,
          why: 'Hospitals review teaching materials before use, for accuracy and policy. Your class version is a portfolio piece until a hospital approves it.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence on the most important thing you learned in NURS 301, for your future self.',
          example: 'Slow down enough to ask who needs me first, and check that every number fits the patient.',
        },
      },
      { pause: PAUSE },
      { say: 'That is NURS 301. Heart failure, COPD, diabetes, surgery and judgment: you practiced them, worked them on the job, and taught them. Well done.' },
    ],
    recap: [
      'Finish with a clean PDF, sources, before-and-after scores and a change log.',
      'A portfolio page: problem, process, result, lesson.',
      'A résumé line starts with a verb and gives a number. An interview answer follows STAR in about a minute.',
      'A class handout is a portfolio piece; a hospital must approve materials before patients use them.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work that shows what you can do' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'CMSRN', means: 'Certified Medical-Surgical Registered Nurse, a specialty certification earned after RN practice' },
      { term: 'NCLEX-RN', means: 'the national exam a nursing graduate must pass to be licensed as an RN in the U.S.' },
    ],
    homework: {
      deed: 'Finish your handout, build its portfolio page, and record your answer',
      how: '1. Save the final handout as a PDF with the version and date in the footer.\n2. Make one portfolio page: problem, process, result (scores before and after) and lesson. Add your sources and change log.\n3. Write your résumé line with a verb and a number.\n4. Record your one-minute STAR answer on your phone and listen back once.\nKeep it as a class project. Do not hand it to patients without a hospital’s review.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient with heart failure gains 2.4 kg overnight. About how much fluid is that, and what is the usual advice?',
    replies: [
      'About 0.24 liters, which is not worth calling about',
      'About 2.4 liters of fluid, and the gain should be reported',
      'About 24 liters, which is impossible',
      'It is muscle and not fluid',
    ],
    right: 1,
    why: 'About one liter of fluid weighs one kilogram, so a 2.4 kg rise overnight is roughly 2.4 liters. That is far over 2–3 pounds a day, so it needs to be reported.',
  },
  {
    ask: 'A patient with heart failure is breathless, has crackles in both lungs, and must sit up to breathe. Which part of the heart is failing in this picture?',
    replies: [
      'The left side, so blood backs up into the lungs',
      'The right side, so blood backs up into the legs',
      'The valves in the legs',
      'None. This is a nerve problem',
    ],
    right: 0,
    why: 'Fluid in the lungs, crackles and orthopnea are the picture of left-sided failure. Right-sided failure shows more in the legs, belly and neck veins.',
  },
  {
    ask: 'The order is furosemide 20 mg IV. The vial is 10 mg per mL. How many mL do you give?',
    replies: ['0.5 mL', '200 mL', '2 mL', '20 mL'],
    right: 2,
    why: '20 mg ÷ 10 mg/mL = 2 mL. A result of 20 or 200 mL should alarm you at once, so always ask whether the answer is reasonable.',
  },
  {
    ask: 'A patient with COPD is on oxygen and his SpO₂ is 97%. What is the best response?',
    replies: [
      'Do nothing. A higher number is always better',
      'Turn the oxygen up to make it 100%',
      'Remove the oxygen completely',
      'Report it and ask for an order to lower the oxygen toward 88–92%',
    ],
    right: 3,
    why: 'In COPD the usual target is 88–92%. A number well above that may mean more oxygen than needed, so ask for an order to lower it. Do not stop oxygen on your own.',
  },
  {
    ask: 'A patient is on a nasal cannula at 3 L/min. Using the rule of thumb of 20% plus 4% per liter, about what percent oxygen is that?',
    replies: ['23%', '32%', '60%', '80%'],
    right: 1,
    why: '20 + 4 × 3 = 32 percent. A cannula cannot deliver 60 or 80 percent. That takes a non-rebreather mask.',
  },
  {
    ask: 'A patient uses an inhaled steroid every morning. What do you teach about it?',
    replies: [
      'Rinse the mouth afterward, to prevent a yeast infection called thrush',
      'Use it as a rescue inhaler during an attack',
      'Swallow some water first to wash it down',
      'Stop it if the cough improves',
    ],
    right: 0,
    why: 'Inhaled steroids can leave medicine in the mouth and cause thrush, so rinse and spit. They are daily controller medicines, not for rescue.',
  },
  {
    ask: 'A diabetic patient is awake, sweaty and shaky, and the glucose is 54 mg/dL. What is the best first treatment?',
    replies: [
      'Give his usual insulin dose',
      'Wait to see if it improves',
      'About 15 grams of fast sugar, such as 4 oz of juice, and recheck in 15 minutes',
      'A large meal and nothing else',
    ],
    right: 2,
    why: 'Awake and able to swallow means fast sugar now, then a recheck in 15 minutes and a repeat if still under 70. Insulin would make it worse.',
  },
  {
    ask: 'Before a patient goes to surgery, which statement about consent is correct?',
    replies: [
      'The nurse explains the risks and gets the signature',
      'The patient may sign after the surgery',
      'The nurse may sign for the patient',
      'The surgeon explains it, and the nurse checks that the form is signed and the patient understands',
    ],
    right: 3,
    why: 'The surgeon is responsible for the explanation and consent. The nurse confirms that the form is signed and speaks up if the patient seems unsure or confused.',
  },
  {
    ask: 'You find a patient’s surgical incision open, with bowel showing. What do you do first?',
    replies: [
      'Stay, cover it with sterile saline-soaked gauze, and call for help',
      'Push the bowel back in and tape it shut',
      'Dry the area with a dressing',
      'Walk the patient to the nurse’s station',
    ],
    right: 0,
    why: 'Never push tissue back or leave the patient. Keep the bowel moist under sterile saline gauze, bend the knees, and call for urgent help.',
  },
  {
    ask: 'Four patients need you. Which comes first? A: stable pain. B: new confusion with a breathing rate of 30. C: stable, needs teaching. D: a request for water.',
    replies: ['A, with stable pain', 'B, with new confusion and fast breathing', 'C, who needs teaching', 'D, who asks for water'],
    right: 1,
    why: 'Breathing problems and new confusion are unstable and urgent. By the ABCs, B comes first. The other three are stable, so they wait a few minutes.',
  },
  {
    ask: 'In 8 hours a patient drinks 600 mL and receives 400 mL by IV. His urine output is 1,500 mL. What is his net fluid balance?',
    replies: ['500 mL positive', '1,000 mL negative', '500 mL negative', '2,500 mL negative'],
    right: 2,
    why: '600 + 400 = 1,000 mL in, and 1,500 mL out. 1,000 − 1,500 = −500: he is 500 mL negative. Do not forget the IV when you add up intake.',
  },
  {
    ask: 'A patient on spironolactone and lisinopril has a potassium of 5.9 mEq/L before his morning medicines. What is best?',
    replies: [
      'Hold both and call the provider with the value',
      'Give both as ordered',
      'Give an extra potassium supplement',
      'Give half of each dose',
    ],
    right: 0,
    why: 'Both drugs raise potassium, and 5.9 is high enough to cause dangerous heart rhythms. Hold them and report the value; the provider decides what comes next.',
  },
  {
    ask: 'An oximeter reads 96%, but the waveform is poor, the patient looks dusky, and he breathes 30 times a minute. What do you do?',
    replies: [
      'Chart 96% and leave',
      'Remove his oxygen',
      'Recheck in an hour',
      'Fix or move the probe, recheck, and report how the patient looks',
    ],
    right: 3,
    why: 'A poor waveform means the number cannot be trusted. Recheck it properly, but act on what you see: a dusky, fast-breathing patient needs the provider now.',
  },
  {
    ask: 'You gave rapid-acting insulin, and the meal tray will be an hour late. What is the main risk, and what do you do?',
    replies: [
      'High sugar. Give more insulin',
      'Low sugar. Give some carbohydrate now and check the glucose',
      'No risk. Insulin waits for food',
      'Infection. Check the injection site',
    ],
    right: 1,
    why: 'Rapid insulin starts in about 15 minutes, food or not. Give carbohydrate such as juice, check the glucose and watch for lows. Next time, confirm the tray first.',
  },
  {
    ask: 'Six days after surgery a patient suddenly has sharp chest pain, is breathless, and has a pulse of 125. What is most likely, and what first?',
    replies: [
      'A wound infection. Change the dressing',
      'A urinary infection. Send a urine sample',
      'A pulmonary embolism. Stay, support breathing, and call the rapid response team',
      'Pneumonia. Walk him in the hall',
    ],
    right: 2,
    why: 'Sudden chest pain and breathlessness after surgery suggest a clot in the lungs. Stay with him, raise the head, give oxygen as allowed and call for help at once.',
  },
  {
    ask: 'A patient prefers Spanish, and her daughter offers to translate during the admission assessment. What is best practice in the U.S.?',
    replies: [
      'Use the daughter, because it is faster',
      'Use simple English and gestures',
      'Skip the assessment until morning',
      'Use a qualified medical interpreter; the daughter may stay',
    ],
    right: 3,
    why: 'Hospitals that take federal funds must offer qualified interpreters. Family may leave things out or not know medical words, and the patient has a right to privacy.',
  },
  {
    ask: 'Thirty minutes after IV hydromorphone, a patient drifts off mid-sentence and breathes 9 times a minute. What do you do?',
    replies: [
      'Rouse him, raise the head, support breathing, give no more opioid, and call for help',
      'Let him sleep. He is comfortable',
      'Give the next dose early',
      'Chart it and check again in two hours',
    ],
    right: 0,
    why: 'Drifting off mid-sentence is POSS 3, and a rate of 9 is too slow. Stop the opioid, support breathing, call the provider or rapid response, and have naloxone ready per order.',
  },
  {
    ask: 'The order is 1,000 mL of IV fluid over 8 hours. What rate do you program on the pump?',
    replies: ['80 mL/hr', '125 mL/hr', '8 mL/hr', '250 mL/hr'],
    right: 1,
    why: '1,000 mL ÷ 8 hours = 125 mL/hr. Confirm the order and the patient, and check the pump and the IV site on every round.',
  },
  {
    ask: 'Which line is best for a patient teaching handout about heart failure?',
    replies: [
      'Obtain daily weights prior to breakfast',
      'Daily weight assessment is indicated',
      'Weigh yourself every morning before breakfast',
      'Patients should monitor fluid status',
    ],
    right: 2,
    why: 'It speaks to “you,” names one action, gives a clear time and uses everyday words. The others are passive or full of medical words.',
  },
  {
    ask: 'You test a handout with a reader who is not in health care. Which question tells you most about whether the handout works?',
    replies: [
      '“If your sugar were 60 and you felt shaky, what would you do?”',
      '“Was that clear?”',
      '“Did you like the colors?”',
      '“Any questions?”',
    ],
    right: 0,
    why: 'Teach-back with a real situation makes the reader use the page. Questions answered yes or no get polite answers that hide confusion.',
  },
];
