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
];
