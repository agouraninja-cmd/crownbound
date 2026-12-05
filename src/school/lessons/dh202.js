// DH 202 — Periodontology & Preventive Care. Professor Hiroko Nakagawa, the Dental
// Clinic (the Teaching Infirmary, Heartsease). Plaque, calculus and what they do to
// the gums; probing, recession, attachment loss and charting; fluoride and sealants;
// and teaching a patient to keep a healthy mouth. Its stations: 0 the demonstration
// table (the typodont), 1 the dental chair (Marcus, the patient actor), 2 the
// instrument tray (Linh). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'dh202-1',
    title: 'Plaque, calculus and gum disease',
    minutes: 13,
    goals: [
      'Explain what plaque is and how it hardens into calculus',
      'Tell gingivitis from periodontitis and say which can be reversed',
      'Name the main risk factors for gum disease and how decay starts',
    ],
    steps: [
      {
        say: "Welcome back. Last class you learned what a healthy mouth looks like. Today we learn what damages it, and the cause is small and sticky.",
        board: {
          title: 'DH 202 · Lesson 1: Plaque and gum disease',
          lines: [
            'Plaque: a living film on the teeth',
            'Calculus: plaque turned to stone',
            'Gingivitis and periodontitis',
            'How decay starts',
          ],
        },
      },
      { say: 'By CDC survey estimates, roughly four in ten U.S. adults over 30 have periodontitis. Most of them do not know it, because it rarely hurts.' },
      {
        say: 'Plaque is the cause. It is not leftover food. It is a living community of bacteria wrapped in a sticky matrix, a biofilm.',
        board: {
          title: 'Plaque',
          lines: [
            'Bacteria + a sticky matrix they make, stuck to teeth',
            'Starts forming within hours of cleaning',
            'Soft: brushing and flossing remove it',
            'The matrix shields the bacteria, so rinsing is not enough',
          ],
        },
      },
      { say: 'Think of the slime on a river stone. It re-forms in hours, and you have to scrub it off. Your patient\'s mouth does the same every day.' },
      {
        check: {
          ask: 'A patient says, "I rinse with mouthwash after every meal, so my teeth are clean." What is the best correction?',
          replies: [
            'Rinsing is fine; plaque is just food',
            'Plaque is a sticky biofilm that must be removed by brushing and flossing',
            'Mouthwash is dangerous and must stop',
            'Plaque only forms at night',
          ],
          right: 1,
          why: 'Plaque is a bacterial biofilm held in a sticky matrix. A rinse does not scrub it off the tooth. Mouthwash can help, but only as an extra to brushing and flossing.',
        },
      },
      {
        say: 'Plaque left alone hardens. Minerals in saliva settle into it and turn it into calculus, the rough deposit also called tartar.',
        board: {
          title: 'Calculus (tartar)',
          lines: [
            'Plaque that has hardened with minerals',
            'Supragingival: above the gum, pale and yellowish',
            'Subgingival: below the gum, darker and harder',
            'Rough and porous: new plaque sticks to it',
            'Cannot be brushed off: it must be scaled off',
          ],
        },
      },
      { say: 'It collects first where saliva pours in: behind the lower front teeth, and on the cheek side of the upper first molars. Learn to look there first.' },
      {
        check: {
          ask: 'A patient brushes well, but a hard yellow ridge returns behind the lower front teeth every few months. What is it?',
          replies: ['Fresh plaque', 'A cavity', 'Calculus', 'Enamel stain'],
          right: 2,
          why: 'Hardened, rough deposit behind the lower incisors, where salivary ducts open, is classic calculus. A brush cannot remove it, so it is scaled off in the chair.',
        },
      },
      {
        say: 'Now the damage. Plaque at the gumline makes the gums inflamed. That is gingivitis: red, puffy, bleeding gums, with no bone lost.',
        board: {
          title: 'Gingivitis versus periodontitis',
          lines: [
            'Gingivitis: gums only; bone and ligament intact',
            'Reversible: with good cleaning it clears in days to weeks',
            'Periodontitis: ligament and bone are being destroyed',
            'Lost bone does not return on its own; treatment stops more loss',
          ],
        },
      },
      { say: 'In periodontitis the body\'s own defense against the bacteria wears away the tooth\'s support. Pockets deepen and teeth loosen.' },
      { say: 'Gingivitis does not always become periodontitis. But periodontitis always starts as gingivitis. That is why we treat bleeding gums as a warning.' },
      {
        say: 'Some patients get it worse. Know the risk factors, so you know whom to watch.',
        board: {
          title: 'Risk factors for periodontitis',
          lines: [
            'Smoking and tobacco: the strongest modifiable one',
            'Diabetes, especially when poorly controlled',
            'Family history and genetics',
            'Poor plaque control; stress; some medicines',
          ],
        },
      },
      { say: 'The link with diabetes runs both ways. Gum disease makes blood sugar harder to control, and high blood sugar makes gum disease worse.' },
      { say: 'Cavities start the same way. Plaque bacteria feed on sugar and make acid. Below a pH of about 5.5, enamel begins to dissolve.' },
      { say: 'Between meals, saliva neutralizes the acid and puts minerals back. So how OFTEN someone eats or sips sugar matters more than how much.' },
      {
        lab: {
          title: 'See plaque, feel calculus',
          at: 0,
          intro: 'Come to the demonstration table. Linh set up the typodont with a layer of model plaque, and we are going to find it.',
          steps: [
            {
              do: 'Look at the teeth under the lamp',
              see: 'They look clean. Plaque is pale and hard to see, and that is exactly why patients believe they have brushed enough.',
            },
            {
              do: 'Paint on the disclosing solution and rinse',
              see: 'Pink-red patches appear along the gum line and between the teeth. In real mouths, older plaque may stain bluer. The brush missed these spots.',
            },
            {
              do: 'Study where the stain is heaviest',
              ask: 'Where is the plaque thickest on the model?',
              replies: ['Along the gum line and between teeth', 'In the middle of the biting surfaces', 'Evenly everywhere'],
              right: 0,
              why: 'Plaque builds where the brush reaches poorly: at the gum line and in the gaps between teeth. That is where gum disease begins.',
            },
            {
              do: 'Run the explorer over the hard deposit behind the incisors',
              see: 'It catches like rough sandpaper, and it does not wipe or brush away. That is the feel of calculus.',
            },
            {
              do: 'Decide why a toothbrush will not fix it',
              ask: 'Why will brushing not remove this deposit?',
              replies: ['It is plaque hardened with minerals', 'It is stain on the enamel', 'It is part of the tooth'],
              right: 0,
              why: 'Calculus is mineralized plaque, locked onto the tooth. It has to be removed by scaling with instruments. Brushing only removes the soft plaque on top of it.',
            },
          ],
          record: 'In your own words: how would you explain to a patient the difference between plaque and calculus?',
          after: 'Soft film becomes hard stone. Remove the film daily and the stone never forms.',
        },
      },
      {
        solve: {
          title: 'Name the condition',
          prompt: 'A patient has red, puffy gums that bleed when probed. Pockets are 3 mm and X-rays show normal bone. The mouth has plaque and no tooth is loose. Which condition best fits? One word.',
          answer: 'gingivitis',
          hints: [
            'The key facts: red, puffy, bleeding, with normal bone and pockets of only 3 mm.',
            'No bone loss means it is not periodontitis. The one-word answer starts with "gingi".',
          ],
          solution: 'Inflamed gums with no loss of bone or attachment is gingivitis. With periodontitis you would find deeper pockets and bone loss.',
          after: 'Gingivitis. The good news you get to give: with good cleaning, it can reverse completely.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the difference between gingivitis and periodontitis in two sentences a patient could understand.',
          example: 'Gingivitis is sore, bleeding gums from plaque, and it heals when plaque is cleaned off. Periodontitis means the bone holding the tooth is being lost, and that does not grow back.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plaque is a sticky bacterial biofilm. It re-forms within hours and brushing and flossing must remove it.',
      'Plaque hardened by minerals from saliva is calculus. Only instruments can remove it.',
      'Gingivitis is gum inflammation with no bone loss and can be reversed. Periodontitis destroys ligament and bone, and lost bone does not return.',
      'Smoking, diabetes and genetics raise the risk. Decay starts when plaque bacteria turn sugar into acid; frequency of sugar matters.',
    ],
    words: [
      { term: 'plaque', means: 'the sticky film of bacteria on teeth' },
      { term: 'biofilm', means: 'a community of bacteria stuck to a surface in a protective matrix' },
      { term: 'calculus', means: 'plaque hardened by minerals; also called tartar' },
      { term: 'supragingival', means: 'above the gum line' },
      { term: 'subgingival', means: 'below the gum line' },
      { term: 'gingivitis', means: 'gum inflammation without bone loss; reversible' },
      { term: 'periodontitis', means: 'gum disease that destroys the ligament and bone holding the teeth' },
    ],
    homework: {
      deed: 'Find your own plaque with disclosing tablets',
      how: 'Buy a pack of plaque-disclosing tablets (a pharmacy sells them). Brush as you normally do, then chew one tablet and swish. Look in the mirror and note where the dye sticks: usually along the gum line and between teeth. Then clean those places again and write what you will do differently.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'dh202-2',
    title: 'Gum assessment and charting',
    minutes: 14,
    goals: [
      'Measure a pocket with a periodontal probe at six sites per tooth',
      'Calculate clinical attachment loss from depth and recession',
      'Read and call out probing numbers for the chart',
    ],
    steps: [
      {
        say: 'You cannot see a pocket. The gum can look almost normal while bone is disappearing below it. So we measure, and the number is the tool.',
        board: {
          title: 'DH 202 · Lesson 2: Assessing and charting',
          lines: [
            'The probe and how to hold it',
            'Six sites on every tooth',
            'Pocket depth, recession, attachment loss',
            'Bleeding on probing, and calling out the numbers',
          ],
        },
      },
      { say: 'The periodontal probe is a thin blunt instrument with markings in millimeters. You slide it gently into the sulcus until you feel the bottom.' },
      { say: 'Keep it parallel to the tooth\'s long axis and walk it along the gum edge in small steps. Use light, steady pressure. A heavy hand hurts and misreads.' },
      {
        say: 'Measure six sites on every tooth, three on the cheek side and three on the tongue side. Thirty-two teeth means 192 numbers.',
        board: {
          title: 'Six sites per tooth',
          lines: [
            'Facial: distal · middle · mesial',
            'Lingual: distal · middle · mesial',
            'Probing depth (PD): gum margin to the bottom of the pocket',
            'Read the mark at the gum margin; round up to whole mm',
          ],
        },
      },
      { say: 'The corners, distal and mesial, are where disease starts first. The probe tilts a little there to reach under the contact between neighboring teeth.' },
      {
        say: 'What do the numbers mean? Use the depth together with bleeding on probing, BOP. One number alone does not decide anything.',
        board: {
          title: 'Reading probing depths',
          lines: [
            '1 to 3 mm, no bleeding: healthy',
            '1 to 3 mm with bleeding: gingivitis',
            '4 mm: borderline; look for bleeding and bone loss',
            '5 mm or more: likely periodontitis; dentist assesses',
          ],
        },
      },
      {
        check: {
          ask: 'At the middle facial of #9 the probe reads 2 mm and a line of blood appears within 30 seconds. What does that site show?',
          replies: [
            'Healthy tissue, since 2 mm is normal',
            'Periodontitis, because it bleeds',
            'Gum inflammation, a sign of gingivitis',
            'Recession',
          ],
          right: 2,
          why: 'The depth is healthy, but bleeding means the tissue is inflamed. A healthy depth with bleeding fits gingivitis. Periodontitis would also need attachment loss.',
        },
      },
      {
        say: 'Depth alone can mislead. If the gum has already shrunk back down the root, a pocket can look shallow while the tooth has lost much of its support.',
        board: {
          title: 'Recession and attachment loss',
          lines: [
            'Recession (REC): CEJ down to the gum margin',
            'Clinical attachment loss (CAL) = PD + REC',
            'Example: PD 4 mm, margin 2 mm below CEJ',
            'CAL = 4 + 2 = 6 mm',
          ],
        },
      },
      { say: 'CAL measures how much support is truly gone, from the CEJ to the pocket bottom. It is the number the dentist uses to stage periodontitis.' },
      { say: 'If the gum is swollen and covers the CEJ, the margin sits ABOVE it. Then you subtract: CAL = PD minus how far the margin is above the CEJ.' },
      { say: 'Also check whether a tooth moves when pushed, and whether the probe slips between a molar\'s roots, a furcation. Both mean more advanced loss.' },
      { say: 'At the chair you call out the numbers in order, like "three, two, three." Your assistant charts them, so your hands stay free.' },
      { say: 'The chart is a record you compare over time. Pockets that are shrinking show treatment working. Pockets that are growing are a warning.' },
      {
        lab: {
          title: 'Probe a patient, six sites at a time',
          at: 1,
          intro: 'Come to the dental chair. Marcus will let you probe. Remember: gentle, parallel to the tooth, and tell him before you start.',
          steps: [
            {
              do: 'Tell Marcus, then probe the middle facial of #9',
              see: 'The tip slips into the sulcus, stops with a little resistance, and the gum margin lines up with the 2 mm mark. Marcus relaxes a bit: "That was easy."',
            },
            {
              do: 'Walk the probe to the distal of #30',
              ask: 'The margin lines up with the 5 mm mark at this site, and it bleeds. What does this tell you?',
              replies: ['Healthy depth and healthy tissue', 'Deeper than healthy and inflamed: flag it for the dentist', 'Only recession'],
              right: 1,
              why: 'Five millimeters or more with bleeding is a site of likely periodontitis. You record it carefully and the dentist assesses the whole picture.',
            },
            {
              do: 'Wait about 30 seconds, then look at the gum',
              see: 'At #30 distal a thin red line shows. #9 is dry and pink. You mark BOP at #30 distal only.',
            },
            {
              do: 'Measure recession on #27: margin against the CEJ',
              ask: 'The margin sits 2 mm below the CEJ, and the pocket probes 3 mm. What is the CAL?',
              replies: ['1 mm', '3 mm', '5 mm'],
              right: 2,
              why: 'CAL = pocket depth + recession = 3 + 2 = 5 mm. The pocket looked shallow, but the tooth has lost 5 mm of attachment.',
            },
            {
              do: 'Call out the six numbers for #19 to Linh',
              see: 'You say "three, two, three; two, two, three." Linh repeats them back and enters them. A repeat-back catches mistakes before they go on the chart.',
            },
          ],
          record: 'In your own words: why is pocket depth alone not enough to know how much support a tooth has lost?',
          after: 'Depth, recession, bleeding. Three numbers and a patient\'s story: that is a periodontal assessment.',
        },
      },
      {
        check: {
          ask: 'On a tooth, the probe reads 3 mm and the gum margin sits 4 mm below the CEJ. Which is true?',
          replies: [
            'It is healthy because 3 mm is normal',
            'The attachment loss is 1 mm',
            'The attachment loss is 7 mm; the shallow pocket hides it',
            'The gum has grown over the CEJ',
          ],
          right: 2,
          why: 'CAL = 3 + 4 = 7 mm. The pocket is shallow because the gum shrank down the root, but the tooth has lost a lot of support.',
        },
      },
      {
        solve: {
          title: 'Attachment loss with recession',
          prompt: 'At the distal of tooth #19, probing depth is 4 mm and the gum margin is 3 mm below the CEJ. What is the clinical attachment loss, in millimeters?',
          answer: 7,
          unit: 'mm',
          hints: [
            'CAL adds how deep the probe goes to how far the gum has receded.',
            'CAL = PD + REC = 4 + 3.',
          ],
          solution: 'CAL = probing depth + recession = 4 mm + 3 mm = 7 mm.',
          after: '7 mm is a lot of lost support for a pocket that reads only 4.',
        },
      },
      {
        solve: {
          title: 'When the gum covers the CEJ',
          prompt: 'A swollen gum sits 1 mm ABOVE the CEJ, covering it. Probing depth is 4 mm. What is the clinical attachment loss, in millimeters?',
          answer: 3,
          unit: 'mm',
          hints: [
            'The margin is above the CEJ, so the pocket is partly just swollen gum, not lost attachment.',
            'Subtract: CAL = 4 minus 1.',
          ],
          solution: 'The margin is 1 mm above the CEJ, so CAL = PD minus 1 = 4 − 1 = 3 mm.',
          after: 'Good. Swollen gum makes a pocket look deeper than the actual loss.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three things you record at a gum site, and what each tells you.',
          example: 'Probing depth: how deep the pocket is. Recession: how far the gum has shrunk. Bleeding: whether the tissue is inflamed. Together they give attachment loss.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The periodontal probe measures pocket depth at six sites per tooth: distal, middle and mesial on the cheek side and the tongue side.',
      'Healthy depth is 1 to 3 mm without bleeding. Five millimeters or more is likely periodontitis. Bleeding on probing marks inflammation.',
      'Clinical attachment loss is probing depth plus recession (minus how far the gum sits above the CEJ).',
      'Call numbers out in order and have them repeated back. Comparing charts over time shows whether treatment works.',
    ],
    words: [
      { term: 'probing depth', means: 'the depth in millimeters from the gum margin to the bottom of the pocket' },
      { term: 'recession', means: 'the gum margin shrinking down the root, away from the CEJ' },
      { term: 'clinical attachment loss', means: 'how far support has been lost, from the CEJ to the pocket bottom' },
      { term: 'bleeding on probing', means: 'BOP: blood within about 30 seconds of probing; a sign of inflamed tissue' },
      { term: 'furcation', means: 'the space where the roots of a molar divide' },
      { term: 'mobility', means: 'how much a tooth moves when pushed' },
    ],
    homework: {
      deed: 'Work five attachment-loss problems and read a perio chart',
      how: 'Make up five sites with a probing depth and a recession value each (include one where the gum sits above the CEJ) and work out the attachment loss. Then search for a blank six-point periodontal chart, copy it by hand and practice calling out and writing a row of six numbers for one tooth.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'dh202-3',
    title: 'Fluoride, sealants and prevention',
    minutes: 14,
    goals: [
      'Explain how fluoride protects enamel and where it comes from',
      'Give the right amount of fluoride toothpaste for a child or an adult',
      'List the steps of placing a sealant and which teeth get one',
    ],
    steps: [
      {
        say: 'Cavities are not bad luck. They are a balance tipping the wrong way. Today we learn how to tip it back.',
        board: {
          title: 'DH 202 · Lesson 3: Fluoride and sealants',
          lines: [
            'The balance: acid attacks, minerals repair',
            'Fluoride: how it works and how much',
            'Fluoride varnish at the chair',
            'Sealants: closing the grooves',
          ],
        },
      },
      { say: 'After you eat, plaque acid pulls minerals out of enamel. Saliva puts them back. Fluoride makes the putting-back easier, and the pulling-out harder.' },
      {
        say: 'Fluoride works mostly on the surface of the tooth, not from being swallowed. It joins enamel crystals and makes them resist acid.',
        board: {
          title: 'How fluoride protects',
          lines: [
            'Takes part in remineralizing early damage',
            'Builds fluorapatite, a more acid-resistant enamel',
            'Slows the bacteria\'s acid making',
            'Works best in small amounts, often',
          ],
        },
      },
      {
        say: 'You will meet fluoride in three places. The amounts are very different, so learn them.',
        board: {
          title: 'Where fluoride comes from',
          lines: [
            'Drinking water: 0.7 mg per liter (U.S. recommendation)',
            'Toothpaste: about 1,000 to 1,100 ppm fluoride (U.S.)',
            'Varnish: 5% sodium fluoride = 22,600 ppm fluoride',
            'ppm = milligrams of fluoride per kilogram of product',
          ],
        },
      },
      { say: 'The CDC named water fluoridation one of the ten great public health wins of the 1900s. Not every town adds it, so ask where your patient lives.' },
      { say: 'The American Dental Association gives amounts. From the first tooth until age 3: a smear the size of a grain of rice. From 3 to 6: a pea-sized amount.' },
      { say: 'Teach children to spit, not swallow. Too much swallowed while crowns form, before about age 8, can cause fluorosis: faint white flecks.' },
      {
        check: {
          ask: 'A four-year-old\'s parent asks how much fluoride toothpaste to use. What do you say?',
          replies: [
            'A pea-sized amount, and teach the child to spit',
            'None until age 8',
            'A full strip across the brush',
            'A smear the size of a grain of rice, for babies only',
          ],
          right: 0,
          why: 'From age 3 to 6 the ADA says a pea-sized amount, with spitting. A rice-grain smear is for under 3. No fluoride at all leaves a child unprotected.',
        },
      },
      { say: 'At the chair we give a much stronger dose, painted on in minutes. Varnish is the common choice: it sticks to the teeth and is safe for small children.' },
      { say: 'It goes on dried teeth. Follow the product\'s directions. Common advice: soft foods the rest of the day, and no brushing until the next morning.' },
      { say: 'High-risk patients get varnish more often: new cavities, dry mouth, braces, exposed roots. About every three to six months, by risk.' },
      {
        say: 'Fluoride protects smooth surfaces well. But the deep grooves of molars are narrower than a single bristle. For those we use a sealant.',
        board: {
          title: 'Sealants',
          lines: [
            'A thin plastic coating on the chewing surface',
            'Seals the pits and grooves of molars and premolars',
            'Best when new: first molars about age 6, seconds about 12',
            'A sealant protects only the surface it covers',
          ],
        },
      },
      {
        say: 'Placing a sealant is a careful sequence. Moisture is the enemy: one drop of saliva at the wrong moment and the sealant will not stick.',
        board: {
          title: 'Placing a sealant',
          lines: [
            '1. Clean the tooth; isolate and keep it dry',
            '2. Etch with acid gel for the time on the label; rinse',
            '3. Dry until the enamel looks chalky white',
            '4. Paint on the sealant; light-cure it hard',
            '5. Check it with the explorer, then check the bite',
          ],
        },
      },
      {
        check: {
          ask: 'After you etch and rinse a molar for a sealant, saliva floods the tooth. What should you do?',
          replies: [
            'Place the sealant anyway; it will set',
            'Rinse the mouth with fluoride and continue',
            'Re-isolate, rinse and dry, and etch the tooth again',
            'Skip the light-curing',
          ],
          right: 2,
          why: 'Saliva leaves a film that blocks the bond. Re-isolate, rinse and dry, then etch again. A sealant on a wet tooth will leak or fall out.',
        },
      },
      {
        lab: {
          title: 'Tray set-up and a sealant on the typodont',
          at: 2,
          intro: 'Come to the instrument tray. Linh has set up for a sealant on a seven-year-old, in the order you will use it.',
          steps: [
            {
              do: 'Read the tray from left to right',
              see: 'Mirror, explorer, cotton rolls, etching gel, a brush applicator, the sealant, and the curing light. Linh says the order never changes, so nothing is missed.',
            },
            {
              do: 'Choose the tooth to seal first',
              ask: 'Which tooth on this seven-year-old would you seal first?',
              replies: ['A new first molar with deep grooves and no cavity', 'A loose baby incisor', 'A molar with a large cavity in it'],
              right: 0,
              why: 'A newly erupted permanent molar with deep grooves and no decay is the best candidate. A cavity needs a filling, and a baby incisor has no deep grooves to seal.',
            },
            {
              do: 'Etch, rinse and dry the groove',
              see: 'Etching gel sits for the time on the label, then you rinse it away and dry. The enamel turns dull, chalky white. That frosted look is how you know the surface is ready.',
            },
            {
              do: 'Imagine saliva touches the tooth',
              ask: 'Saliva wets the etched tooth. What do you do?',
              replies: ['Continue, the sealant sets anyway', 'Re-isolate, dry, and etch again', 'Apply fluoride and move on'],
              right: 1,
              why: 'The bond depends on a clean, dry, etched surface, and saliva spoils it. Re-isolate, rinse and dry, then etch again until it looks chalky.',
            },
            {
              do: 'Light-cure, then check with the explorer and the bite',
              see: 'The sealant is hard and shiny, and the explorer slides over it without catching. Your patient bites on thin paper to find any high spot, which you smooth.',
            },
          ],
          record: 'In your own words: why is keeping the tooth dry the most important part of placing a sealant?',
          after: 'Dry, etched, sealed. A well-placed sealant can protect a molar for years, with regular checking.',
        },
      },
      {
        solve: {
          title: 'How much fluoride is on the brush?',
          prompt: 'A toothpaste has 1,100 ppm fluoride, which means 1,100 mg of fluoride per kilogram of paste. A pea-sized amount is about 0.25 g. How many milligrams of fluoride are on the brush?',
          answer: 0.275,
          tolerance: 0.01,
          unit: 'mg',
          hints: [
            'Turn the ppm into mg per gram: 1 kg is 1,000 g, so 1,100 mg per kg is 1.1 mg per gram.',
            'Now 0.25 g of paste holds 1.1 × 0.25 mg of fluoride.',
          ],
          solution: '1,100 ppm = 1,100 mg per 1,000 g = 1.1 mg per gram. 0.25 g × 1.1 mg/g = 0.275 mg of fluoride.',
          after: 'About a quarter of a milligram. Small amounts, twice a day, add up.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences for a parent: the toothpaste amount for their child, why to spit, and what a sealant is.',
          example: 'Use a pea-sized amount of fluoride toothpaste and have your child spit it out. A sealant is a thin plastic coat that fills the deep grooves of the back teeth.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fluoride works on the tooth surface. It helps minerals go back into early damage and makes enamel resist acid.',
      'Water in the U.S. is recommended at 0.7 mg/L, toothpaste has about 1,000 to 1,100 ppm, and 5% sodium fluoride varnish has 22,600 ppm.',
      'A rice-sized smear until age 3 and a pea-sized amount from 3 to 6. Teach children to spit.',
      'Sealants seal the pits and grooves of back teeth, and the tooth must stay clean and dry while you place it.',
    ],
    words: [
      { term: 'remineralization', means: 'minerals going back into enamel after acid took some out' },
      { term: 'fluoride varnish', means: 'a strong fluoride coating painted onto the teeth at the chair' },
      { term: 'fluorosis', means: 'faint white flecks in enamel from too much fluoride while the teeth form' },
      { term: 'sealant', means: 'a thin plastic coating that closes the pits and grooves of a back tooth' },
      { term: 'pit and fissure', means: 'the tiny pits and deep grooves on the chewing surface of a molar' },
      { term: 'ppm', means: 'parts per million; for fluoride, milligrams per kilogram' },
      { term: 'isolation', means: 'keeping a tooth dry and free from saliva during a procedure' },
    ],
    homework: {
      deed: 'Read the fluoride on your toothpaste and your water',
      how: 'Check your toothpaste box for "fluoride" and the percentage or ppm (it should say sodium fluoride, stannous fluoride or sodium monofluorophosphate). Then look up your town\'s water report, or search "My Water\'s Fluoride" from the CDC, to see whether your water is fluoridated. Write both down, and tell one person the right toothpaste amount for a child.',
      link: 'https://nccd.cdc.gov/DOH_MWF/Default/Default.aspx',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'dh202-4',
    title: 'Teaching patients home care',
    minutes: 14,
    goals: [
      'Teach brushing, interdental cleaning and diet advice that works',
      'Match a cleaning tool to a patient\'s hands and mouth',
      'Use an open question and one small goal instead of a lecture',
    ],
    steps: [
      {
        say: 'Here is the hard part of this job. Your patient is in your chair maybe two hours a year. The rest is theirs, so teaching matters as much as scaling.',
        board: {
          title: 'DH 202 · Lesson 4: Teaching home care',
          lines: [
            'Brushing and cleaning between the teeth',
            'Diet, rinsing and tobacco',
            'How to talk so a patient listens',
            'Show, ask, small goal',
          ],
        },
      },
      {
        say: 'First, the content. Brushing is simple, but nobody was ever taught it properly.',
        board: {
          title: 'Brushing that works',
          lines: [
            'Soft brush; fluoride toothpaste; two minutes, twice a day',
            'Angle the bristles about 45° toward the gum line',
            'Small, gentle circles or short vibrations, not scrubbing',
            'Every surface: outside, inside and chewing surfaces',
            'New brush or head about every three months',
          ],
        },
      },
      { say: 'Scrubbing hard feels like cleaning, but it wears down gum and root. Soft bristles, light pressure. An electric brush with a timer helps many patients.' },
      { say: 'A toothbrush cannot reach between teeth. That is two of a tooth\'s five surfaces, where gum disease and cavities between teeth begin.' },
      {
        say: 'There are several ways to clean between teeth. The best tool is the one the patient will really use.',
        board: {
          title: 'Cleaning between the teeth',
          lines: [
            'Floss: curve it in a C around each tooth, below the gum edge',
            'Floss holder: for hands that cannot grip floss',
            'Interdental brush: for larger gaps, sized to the space',
            'Water flosser: a good extra, not a full replacement',
          ],
        },
      },
      {
        check: {
          ask: 'A patient with arthritis in the hands cannot manage floss and has wide gaps between the molars. What is the best suggestion?',
          replies: [
            'Stop trying; brushing is enough',
            'Floss harder until they learn',
            'A sized interdental brush or a floss holder, and check it works',
            'Mouthwash alone twice a day',
          ],
          right: 2,
          why: 'Match the tool to the person. A handled interdental brush or floss holder is easy on stiff hands and suits wide gaps. Brushing alone misses the gaps.',
        },
      },
      { say: 'Diet advice is about how often, not how much. Sipping a sugary drink all afternoon bathes the teeth in acid. The same drink with a meal is gentler.' },
      { say: 'After brushing, spit out the foam and skip the water rinse, so the fluoride keeps working. Mouthwash is an extra, not a replacement for cleaning.' },
      { say: 'Tobacco is the most important thing you can talk about after plaque. Ask, advise, and offer help. In the U.S. the quitline is 1-800-QUIT-NOW, free.' },
      {
        say: 'Now how to teach it. Lectures fail. People change when they hear their own reasons, so ask. This style is called motivational interviewing.',
        board: {
          title: 'Talking so people change',
          lines: [
            'Open questions: "How does cleaning go at home?"',
            'Affirm what they already do well',
            'Reflect back what you hear, in your own words',
            'Ask permission, tell a little, then ask what they think',
          ],
        },
      },
      { say: 'Show, do not just tell. Use a mirror and the stained plaque from the disclosing solution, and let the patient see their own mouth.' },
      { say: 'Then ask them to teach it back: "Show me how you would do it." That is how you find out whether they understood, and it never feels like a test.' },
      { say: 'Pick one or two things only. A patient who hears ten instructions remembers none. A small goal they chose beats a perfect plan they ignore.' },
      {
        check: {
          ask: 'A patient says, "I know I should floss, but I never do." Which is the best reply?',
          replies: [
            '"You have to, or you will lose your teeth."',
            '"What gets in the way of flossing for you?"',
            '"Then I will note that you refuse."',
            '"Everyone else manages to do it."',
          ],
          right: 1,
          why: 'An open question invites the person to name their own obstacle, which you can then solve together. Warnings and blame make patients feel judged and less likely to come back.',
        },
      },
      {
        lab: {
          title: 'A real conversation with a nervous patient',
          at: 1,
          intro: 'Come to the chair. Marcus is playing a patient who feels guilty about his home care. Say what you are about to do, and keep your voice calm.',
          steps: [
            {
              do: 'Ask Marcus an open question about his home care',
              see: 'You ask, "How does cleaning go at home?" Marcus shrugs: "Fine, I guess. I brush when I remember." He watches your face for a reaction.',
            },
            {
              do: 'Marcus says, "I know I should floss, but I never do."',
              ask: 'Which reply invites him to talk?',
              replies: ['"You really must floss or you will lose your teeth."', '"What gets in the way of flossing for you?"', '"Then I will write that you refuse."'],
              right: 1,
              why: 'The open question hands the problem to him. Lectures and threats make a person defend himself instead of thinking.',
            },
            {
              do: 'Disclose his plaque and hand him the mirror',
              see: 'The solution stains pink between his lower front teeth. Marcus looks in the mirror and says, "Oh. Right there, huh." Seeing it himself works better than hearing it from you.',
            },
            {
              do: 'Help Marcus pick one small goal',
              ask: 'Which goal is most likely to stick?',
              replies: ['Floss between the lower front teeth every night after brushing, for a week', 'Be perfect at everything from today', 'Floss when he feels like it'],
              right: 0,
              why: 'A specific, small and easy goal, tied to a habit he already has, is the one most likely to be done. Vague or huge goals fade.',
            },
            {
              do: 'Ask Marcus to teach it back',
              see: 'He winds the floss around his fingers, curves it into a C around the tooth and slides below the gum. You say, "Nice. A little lighter at the gum." He smiles.',
            },
          ],
          record: 'In your own words: write the open question and the one small goal you would use with a patient who never flosses.',
          after: 'Ask, show, one small goal, teach-back. That is a whole teaching visit.',
        },
      },
      {
        solve: {
          title: 'The time brushing takes',
          prompt: 'A patient brushes for the full 2 minutes, twice a day, all 365 days of the year. How many hours of brushing is that in a year? Round to one decimal.',
          answer: 24.3,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            'First find minutes a day: 2 minutes twice is 4 minutes.',
            '4 × 365 = 1,460 minutes. Divide by 60 to get hours.',
          ],
          solution: '2 min × 2 = 4 min a day. 4 × 365 = 1,460 min. 1,460 ÷ 60 = 24.3 hours.',
          after: 'About a day of your life, spread over a year, to keep your teeth. Patients like hearing that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an open question better than a warning, and what is a good "small goal" for a patient who never flosses?',
          look: ['open', 'question', 'own', 'small', 'goal'],
          model: 'An open question lets the patient say their own reasons and obstacles, so they feel heard and more willing to change. A warning makes them feel judged. A good small goal is specific and easy, like flossing one area every night after brushing for a week.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Brush with a soft brush, fluoride toothpaste, two minutes, twice a day, bristles angled to the gum line, gently.',
      'Clean between the teeth daily with the tool the patient will use: floss, a holder, a sized interdental brush or a water flosser as an extra.',
      'Sugar frequency matters more than amount. Spit, do not rinse, after brushing. Offer help to quit tobacco.',
      'Teach with an open question, show them their own plaque, set one small goal and have them teach it back.',
    ],
    words: [
      { term: 'interdental cleaning', means: 'cleaning between the teeth with floss, brushes or a water flosser' },
      { term: 'open question', means: 'a question that cannot be answered with yes or no, and invites the person to talk' },
      { term: 'motivational interviewing', means: 'a style of talking that helps people find their own reasons to change' },
      { term: 'teach-back', means: 'asking the person to show or say it back to check they understood' },
      { term: 'disclosing agent', means: 'a dye that stains plaque so a patient can see it' },
      { term: 'fluoride toothpaste', means: 'toothpaste with fluoride, the main home protection against cavities' },
    ],
    homework: {
      deed: 'Teach one real person to clean between their teeth',
      how: 'Pick a family member or friend. Ask an open question about how they clean their teeth. Offer to show them one thing: the C-shape with floss, or an interdental brush. Let them try it and teach it back. Agree on one small goal for the week, and write down what you asked, what they said and the goal.',
    },
  },
  {
    id: 'dh202-5',
    title: 'Charting a whole row of teeth',
    minutes: 13,
    goals: [
      'Read a row of probing numbers and say what each site shows',
      'Catch the common charting and read-back mistakes',
      'Work out a bleeding percentage and clinical attachment loss',
    ],
    steps: [
      {
        say: 'In Unit 1 you probed one tooth at a time. Today you work like a hygienist: a whole row of teeth, and you decide what the chart is telling you.',
        board: {
          title: 'DH 202 · Lesson 5: Charting a row',
          lines: [
            'A row is seven teeth and 42 numbers',
            'Read each site in three questions',
            'Mistakes that put a wrong number on the chart',
            'Bleeding percentage and a clean read-back',
          ],
        },
      },
      {
        say: 'Do not read 42 numbers in order. Find the biggest number first, then ask three questions about that site.',
        board: {
          title: 'Read a site in three questions',
          lines: [
            '1. How deep? (probing depth, PD)',
            '2. Did it bleed? (BOP)',
            '3. Has the gum receded? (REC)',
            'Then: CAL = PD + REC',
          ],
        },
      },
      { say: 'Worked case. Tooth #30, tongue side, mesial: PD 5 mm, it bled, and the gum margin sits 1 mm below the CEJ. Deep, bleeding, receded.' },
      { say: 'The attachment loss there is 5 plus 1, so 6 mm. The dentist will want that site flagged, even though the number you called out was only a five.' },
      { say: 'Another site on the same tooth: facial middle, PD 2 mm, no bleeding, no recession. That one is healthy, and you move on in seconds.' },
      {
        say: 'Now the mistakes. Most bad charts come from the same few slips, and none of them is about not knowing the science.',
        board: {
          title: 'How wrong numbers get on a chart',
          lines: [
            'Pressing hard, so the probe goes deeper than the pocket',
            'Skipping sites behind the contact between teeth',
            'Reading the wrong mark on the probe',
            'Calling numbers for the wrong tooth or side',
            'Forgetting to say recession, so CAL is wrong',
          ],
        },
      },
      { say: 'Heavy pressure is the most common slip. A probe pushed hard reads a millimeter or two too deep and makes a healthy site look sick.' },
      {
        say: 'The probe itself can fool you. Learn which kind you hold, because the marks are not the same.',
        board: {
          title: 'Two common probes',
          lines: [
            'UNC-15: a mark at every mm, with dark bands at 5, 10, 15',
            'Williams: marks at 1, 2, 3, 5, 7, 8, 9, 10 only',
            'Williams has no mark at 4 or 6: count carefully',
            'Always read at the gum margin, not at the tooth',
          ],
        },
      },
      { say: 'Know which probe your clinic uses and note it on the chart. A number only means something when everyone knows the ruler it came from.' },
      { say: 'A habit that fixes most errors is the read-back. You call six numbers, your assistant says them back, and a mismatch means you probe that site again.' },
      {
        check: {
          ask: 'You call "three, two, three; three, two, five." Linh reads back "three, two, three; three, three, five." What do you do?',
          replies: [
            'Let it stand; the difference is only one millimeter',
            'Change your number to match hers',
            'Probe the middle lingual site again and correct the chart',
            'Re-probe the whole tooth from the start',
          ],
          right: 2,
          why: 'A mismatch is a reason to check that one site again, not to guess. Matching her number or ignoring it puts an unchecked value into a legal record.',
        },
      },
      { say: 'Bleeding gets its own number. Bleeding percentage is the sites that bled, divided by the sites probed, times 100. Clinics track it as a simple score.' },
      {
        check: {
          ask: 'On a Williams probe the tip lines up between the 3 and the 5 mark, at neither. Which is the honest way to chart it?',
          replies: [
            'Pick whichever number looks better',
            'Leave the site blank',
            'Re-measure, then use your clinic\'s rounding rule every time',
            'Always write 4, the middle',
          ],
          right: 2,
          why: 'Re-measure first. If it is still between marks, apply one rule the same way at every site, so charts from different visits can be compared. A Williams has no 4 mark.',
        },
      },
      {
        solve: {
          title: 'Bleeding percentage',
          prompt: 'You probe 120 sites in one quadrant visit and 30 of them bleed. What is the bleeding percentage?',
          answer: 25,
          unit: '%',
          hints: [
            'Divide the sites that bled by the sites probed.',
            '30 ÷ 120 = 0.25. Multiply by 100.',
          ],
          solution: '30 ÷ 120 = 0.25, and 0.25 × 100 = 25 percent. One site in four bled.',
          after: '25 percent. The same number at the next visit tells you whether care is working.',
        },
      },
      {
        solve: {
          title: 'Swollen gum over the CEJ',
          prompt: 'At one site the PD is 6 mm, but the swollen gum margin sits 2 mm ABOVE the CEJ. What is the clinical attachment loss, in millimeters?',
          answer: 4,
          unit: 'mm',
          hints: [
            'The margin is above the CEJ, so part of the six is swollen gum, not lost support.',
            'CAL = 6 minus 2.',
          ],
          solution: 'When the margin is above the CEJ, subtract it: CAL = PD − 2 = 6 − 2 = 4 mm.',
          after: 'Right: 4 mm. Inflamed gum can make a site look worse than the real attachment loss.',
        },
      },
      { say: 'One more habit: chart in the same order every visit, starting at the same tooth. A routine makes you faster, and it makes errors stand out.' },
      { say: 'Notice the pattern in every case: numbers first, then what they mean, then what you do next. A number alone is never the end of the job.' },
      {
        lab: {
          title: 'Chart seven teeth and check it',
          at: 1,
          intro: 'Come to the dental chair. Marcus is back. This time you will probe a row and use the read-back like a real clinic.',
          steps: [
            {
              do: 'Call out the six numbers for #30',
              see: 'You say "three, two, three; three, three, five." Linh repeats them and enters them. Marcus winces a little at the last site.',
            },
            {
              do: 'Check the lingual mesial of #30 for recession',
              ask: 'The margin is 1 mm below the CEJ and the PD is 5 mm. What is the CAL?',
              replies: ['5 mm', '6 mm', '4 mm'],
              right: 1,
              why: 'CAL = PD + REC = 5 + 1 = 6 mm. The depth alone would have underestimated the loss.',
            },
            {
              do: 'Linh reads back a different number for #29',
              ask: 'Her read-back differs from what you called. What do you do?',
              replies: ['Let it stand', 'Probe that site again and fix the chart', 'Change your number to match'],
              right: 1,
              why: 'A mismatch is settled by measuring again. Never choose a number just to match.',
            },
            {
              do: 'Count the sites that bled across the row',
              see: 'Six of the 42 sites bled. Linh writes 6 of 42 beside the row so the next visit can be compared with it.',
            },
          ],
          record: 'In your own words: write your three questions for reading a site, and your rule for a mismatch.',
          after: 'Read the biggest number first, ask three questions, and re-probe any mismatch.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist of mistakes that put a wrong number on a chart, and how you will avoid each one.',
          example: 'Light pressure so I do not overshoot; probe behind the contact; know my probe marks; read back every six numbers; say recession out loud.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Read the biggest number first, then ask: how deep, did it bleed, has the gum receded. CAL is PD plus recession.',
      'Common errors: heavy pressure, skipped contacts, the wrong probe mark, the wrong tooth, and forgotten recession.',
      'Know your probe: the UNC-15 marks every mm; the Williams has no 4 or 6 mark.',
      'Bleeding percentage is sites that bled over sites probed times 100. A mismatched read-back means probe that site again.',
    ],
    words: [
      { term: 'read-back', means: 'the assistant repeating numbers aloud so errors are caught before charting' },
      { term: 'bleeding percentage', means: 'bleeding sites divided by sites probed, times 100' },
      { term: 'UNC-15 probe', means: 'a probe marked at every millimeter with bands at 5, 10 and 15' },
      { term: 'Williams probe', means: 'a probe marked at 1, 2, 3, 5, 7, 8, 9 and 10 mm only' },
      { term: 'quadrant', means: 'one quarter of the mouth: upper right, upper left, lower left, lower right' },
    ],
    homework: {
      deed: 'Chart a made-up row of seven teeth and catch the errors',
      how: '1. On paper draw a row of seven teeth with six boxes each. 2. Make up numbers for every site: PD, whether it bleeds, and recession on at least three sites. 3. Work out the CAL for each site that has recession and the bleeding percentage for the row. 4. Plant two mistakes (a wrong tooth, a skipped site), swap with a friend or wait a day, and find them. Keep the page.',
    },
  },
  {
    id: 'dh202-6',
    title: 'Scoring plaque with a record',
    minutes: 12,
    goals: [
      'Score plaque on four surfaces of each tooth',
      'Turn a plaque record into a percentage',
      'Compare two visits and tell a patient what changed',
    ],
    steps: [
      {
        say: 'Patients say, "I brush every day." Your job is to turn that into a number you can both look at, then look at it again next visit.',
        board: {
          title: 'DH 202 · Lesson 6: Scoring plaque',
          lines: [
            'The plaque control record',
            'Four surfaces on every tooth',
            'From marks to a percentage',
            'Comparing visits honestly',
          ],
        },
      },
      { say: 'Plaque is easy to deny until it is stained. Stained plaque is how a patient sees for himself what the toothbrush missed.' },
      {
        say: 'A plaque control record, sometimes called an O\'Leary record, is a grid. You disclose the plaque, then mark each surface that has plaque.',
        board: {
          title: 'The plaque control record',
          lines: [
            'Disclose the plaque with dye, rinse, look',
            'Four surfaces per tooth: mesial, distal, facial, lingual',
            'Mark a surface if any plaque touches the gum line there',
            'Count marked surfaces, count surfaces examined',
          ],
        },
      },
      { say: 'Different clinics use different indexes, and many have their own target. The idea is the same: one number, scored the same way each time.' },
      {
        say: 'The percentage is simple. It only goes wrong when the denominator is wrong, so count the surfaces that are truly there.',
        board: {
          title: 'The percentage',
          lines: [
            'Percent = surfaces with plaque ÷ surfaces examined × 100',
            'A full mouth: 28 teeth × 4 = 112 surfaces (without wisdom teeth)',
            'A missing tooth takes 4 surfaces out of the total',
            'Example: 28 of 112 surfaces = 25%',
          ],
        },
      },
      { say: 'Score honestly. If you cannot tell whether a patch touches the gum line, look again from another angle instead of guessing either way.' },
      { say: 'Teeth with crowns, implants or bridges are scored according to your clinic\'s rule. Follow it, and write down which teeth you left out.' },
      {
        check: {
          ask: 'A patient has 26 teeth. You find plaque on 26 surfaces. What are the surfaces examined?',
          replies: ['26', '104', '112', '128'],
          right: 1,
          why: 'Each tooth has four surfaces, so 26 teeth × 4 = 104. The percentage would be 26 ÷ 104 = 25 percent. Using the wrong total changes the score.',
        },
      },
      { say: 'Do not let the number become a grade. A high score is information, not a verdict, and you never say "bad." Say what the chart shows, then what to try.' },
      {
        say: 'Show it as a change. Next visit, score the same way and compare. A drop is the best coaching tool you will ever have.',
        board: {
          title: 'Comparing visits',
          lines: [
            'Visit 1: 50%   Visit 2: 25%',
            'Drop: 25 percentage points',
            'Say what changed: "The gum line is much cleaner."',
            'If it did not drop, ask what got in the way',
          ],
        },
      },
      { say: 'If the score stays high, do not blame. A tool that does not fit, a bad angle, or no time are fixable. Ask, then change one thing.' },
      { say: 'Write the score in the chart with the date and the index you used, so the next hygienist can compare using the same ruler.' },
      { say: 'Many people score high the first time. That is normal, so do not react. It is simply the starting line.' },
      {
        check: {
          ask: 'A patient\'s plaque score drops from 50 to 25 percent. What is the best thing to say?',
          replies: [
            '"Good, but 25 percent is still far from perfect."',
            '"Your score was cut in half. The change near your molars shows your new angle works."',
            '"I guess you finally listened."',
            '"Do not stop; you will go back up."',
          ],
          right: 1,
          why: 'Name what changed and why it worked. Specific praise tells the patient what to keep doing. Faint praise or warnings take the credit away.',
        },
      },
      { say: 'Pair the plaque score with the bleeding percentage from last lesson. Together they show whether cleaner teeth are calming the gums.' },
      {
        lab: {
          title: 'Score plaque on the typodont',
          at: 0,
          intro: 'Come to the demonstration table. Linh stained plaque on the typodont, and you will score it like a record.',
          steps: [
            {
              do: 'Look at the stained teeth under the lamp',
              see: 'Pink patches show along the gum line and between teeth. The typodont has all 28 teeth, so you will examine 112 surfaces.',
            },
            {
              do: 'Mark surfaces with plaque on the grid',
              see: 'You mark the surfaces on the grid. Linh counts 42 marked of 112, so the score is 38 percent.',
            },
            {
              do: 'Compare with last week\'s model, scored at 54 percent',
              ask: 'How much did the score drop, in percentage points?',
              replies: ['16 points', '38 points', '54 points'],
              right: 0,
              why: 'The drop is 54 minus 38, which is 16 percentage points. Say it that way, so it cannot be mixed up with a percent of 54.',
            },
            {
              do: 'Decide what to say to the patient',
              ask: 'Which sentence would you say first?',
              replies: ['"Your score is still too high."', '"It dropped from 54 to 38. The gum line is clearer."', '"Floss more."'],
              right: 1,
              why: 'Start with what the patient did right, in numbers, and then offer the next step.',
            },
          ],
          record: 'In your own words: write one sentence you would say to a patient whose score dropped, and one to a patient whose score stayed the same.',
          after: 'A record turns a feeling into a number you can both watch.',
        },
      },
      {
        solve: {
          title: 'A patient with missing teeth',
          prompt: 'A patient has 24 teeth. You mark plaque on 24 surfaces. What is the plaque score, in percent?',
          answer: 25,
          unit: '%',
          hints: [
            'First find the surfaces examined: teeth × 4.',
            '24 × 4 = 96 surfaces. Then 24 ÷ 96.',
          ],
          solution: '24 teeth × 4 = 96 surfaces. 24 ÷ 96 = 0.25, so 25 percent.',
          after: '25 percent. Fewer teeth means fewer surfaces, so the total must change too.',
        },
      },
      {
        solve: {
          title: 'The size of the change',
          prompt: 'A patient scored 62 percent at the first visit and 31 percent at the second. By how many percentage points did the score drop?',
          answer: 31,
          unit: 'points',
          hints: [
            'Subtract the second score from the first.',
            '62 minus 31.',
          ],
          solution: '62 − 31 = 31 percentage points. The score was cut in half.',
          after: '31 points: half of the plaque gone. That is something to praise.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn plaque on teeth into a percentage, and how do you tell a patient what the number means?',
          look: ['surfaces', 'percent', 'four', 'teeth', 'compare'],
          model: 'Disclose, mark each surface with plaque, count surfaces examined (teeth times four), divide marked by examined and multiply by 100. Tell the patient what changed since last time, praise what worked, and offer one next step.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A plaque control record marks four surfaces per tooth that have plaque after disclosing.',
      'Percent = surfaces with plaque ÷ surfaces examined × 100. A missing tooth takes four surfaces out of the total.',
      'Compare visits in percentage points and name what changed. A score is information, never a grade.',
      'If the score stays high, ask what got in the way and change one thing.',
    ],
    words: [
      { term: 'plaque control record', means: 'a grid scoring plaque on four surfaces of each tooth' },
      { term: 'disclosing agent', means: 'a dye that stains plaque so it can be seen and scored' },
      { term: 'percentage points', means: 'the plain difference between two percentages' },
      { term: 'index', means: 'a standard way of scoring something so scores can be compared' },
      { term: 'baseline', means: 'the first score, kept to compare later ones with' },
    ],
    homework: {
      deed: 'Score your own plaque twice and compare',
      how: '1. Buy plaque-disclosing tablets at a pharmacy. 2. Pick 10 teeth you can see well, always the same 10, and use a mirror in good light. 3. Brush as usual, chew a tablet, swish, spit, and mark the plaque on four surfaces of each. 4. Work out the percentage of the 40 surfaces. 5. Do it again in three days after cleaning the stained places better and write what changed. Follow the package directions, and skip the tablets if you are allergic to food dyes.',
    },
  },
  {
    id: 'dh202-7',
    title: 'Risk, recare and choosing prevention',
    minutes: 13,
    goals: [
      'Sort a patient into lower or higher risk for cavities and gum disease',
      'Match fluoride, sealants and recare time to the risk',
      'Do the arithmetic for toothpaste strength',
    ],
    steps: [
      {
        say: 'Two patients walk in for the same cleaning. One needs six-month visits and a sealant on a new molar. The other needs more care. Risk tells you which.',
        board: {
          title: 'DH 202 · Lesson 7: Risk and recare',
          lines: [
            'What raises or lowers risk',
            'Matching prevention to risk',
            'Recare: how soon to come back',
            'Toothpaste strength arithmetic',
          ],
        },
      },
      {
        say: 'You will sort risk from the history, the mouth and the habits. No single item decides. You are looking for a pattern.',
        board: {
          title: 'Cavity risk: raises it',
          lines: [
            'New cavities or fillings in the last year or two',
            'Dry mouth, often from medicines',
            'Frequent sugar or sipping drinks',
            'Braces, exposed roots, hard-to-clean teeth',
            'Little or no fluoride; cannot get to a dentist',
          ],
        },
      },
      { say: 'Protective things count too: fluoridated water, fluoride toothpaste twice a day, sealants and regular dental visits all lower the risk.' },
      {
        say: 'Gum disease has its own pattern, and it overlaps. Smoking is the strongest one, and poorly controlled diabetes is another.',
        board: {
          title: 'Gum disease risk: raises it',
          lines: [
            'Smoking or other tobacco',
            'Diabetes, especially poorly controlled',
            'Pockets of 5 mm or more, or bleeding at many sites',
            'Family history; heavy plaque and calculus',
            'Missed visits for years',
          ],
        },
      },
      { say: 'Notice the overlap. A smoker with dry mouth and sugar habits is at risk on both counts, so your advice has to cover both.' },
      {
        say: 'Now match care to risk. Higher risk gets more of everything: fluoride varnish more often, sealants on molars, stronger fluoride at home.',
        board: {
          title: 'Matching care to risk',
          lines: [
            'Lower risk: fluoride toothpaste; check-ups on the usual cycle',
            'Higher cavity risk: varnish every 3 to 6 months; sealants',
            'Dry mouth or exposed roots: dentist may advise stronger paste',
            'Gum disease: clean between teeth daily; shorter recare',
          ],
        },
      },
      { say: 'Risk can change. A patient who starts a daily habit or quits smoking moves down a level, and you should say so out loud.' },
      { say: 'Ask about medicines and health at every visit. Many drugs cause dry mouth, and you will not see that in the mouth, only in the history.' },
      { say: 'Ask everyone the same questions. A quiet or well-dressed patient should not get skipped, and neither should a patient who seems careful.' },
      { say: 'Recare means how soon the patient comes back. Ranges run from about three months for higher risk to six or twelve for lower. The dentist sets it.' },
      { say: 'A stronger toothpaste, such as a 5,000 ppm one, is by prescription. You do not prescribe it. You tell the dentist, who decides.' },
      {
        check: {
          ask: 'A patient has dry mouth from her medicines, three new cavities this year, and sips juice all day. What fits best?',
          replies: [
            'Lower risk: the usual six-month cycle is fine',
            'Higher cavity risk: tell the dentist, more fluoride and shorter recare',
            'No change; dry mouth does not affect teeth',
            'Stop fluoride because her mouth is dry',
          ],
          right: 1,
          why: 'Dry mouth, new decay and constant sugar are all risk factors. Higher risk means more frequent fluoride, a home plan, and shorter recare, set by the dentist.',
        },
      },
      {
        check: {
          ask: 'A 40-year-old smoker has 6 mm pockets at several molars and bleeding at most sites. Which is the best statement?',
          replies: [
            'Lower risk: smoking only stains teeth',
            'Gum disease risk is high; flag it for the dentist, and offer help to quit',
            'Cavity risk only',
            'Risk cannot be judged without X-rays of every tooth',
          ],
          right: 1,
          why: 'Smoking and deep bleeding pockets point to high periodontal risk. You flag it, offer quit help, and the dentist decides the plan.',
        },
      },
      {
        lab: {
          title: 'Sort three patients by risk',
          at: 0,
          intro: 'Come to the demonstration table. Linh laid out three patient cards, and you will sort each one.',
          steps: [
            {
              do: 'Read card A: no new cavities, fluoridated town, floss daily',
              ask: 'Which level and plan fit card A?',
              replies: ['Lower risk: toothpaste, usual recare', 'Higher risk: varnish every 3 months', 'Needs a sealant on every tooth'],
              right: 0,
              why: 'No new decay and good habits fit lower risk. Fluoride toothpaste and the usual recare are enough.',
            },
            {
              do: 'Read card B: braces, juice all day, two new cavities',
              ask: 'Which plan fits card B?',
              replies: ['Usual recare only', 'Varnish every 3 to 6 months, a sipping plan, hard-to-clean spots checked', 'Remove all sugar overnight'],
              right: 1,
              why: 'Braces trap plaque, and sipping bathes teeth in acid. More fluoride, a drinking plan and shorter recare fit the pattern.',
            },
            {
              do: 'Read card C: smokes, 6 mm pockets, bleeding, diabetes',
              ask: 'What do you do with card C?',
              replies: ['Flag periodontal risk to the dentist and offer quit help', 'Call it gingivitis', 'Give a sealant'],
              right: 0,
              why: 'The pattern is high gum-disease risk. The hygienist flags it and offers help to quit. The dentist makes the diagnosis and the plan.',
            },
          ],
          record: 'In your own words: list the three most important risk signs you would look for first.',
          after: 'Sort by pattern, match care to risk, and let the dentist set the plan.',
        },
      },
      {
        solve: {
          title: 'Strength of a toothpaste dose',
          prompt: 'A prescription paste has 5,000 ppm fluoride, which is 5,000 mg of fluoride per kilogram of paste. A pea-sized amount is about 0.25 g. How many milligrams of fluoride are on the brush?',
          answer: 1.25,
          tolerance: 0.01,
          unit: 'mg',
          hints: [
            '5,000 mg per kg is 5 mg per gram of paste.',
            '5 mg per gram × 0.25 g.',
          ],
          solution: '5,000 mg/kg = 5 mg/g. 5 × 0.25 = 1.25 mg of fluoride.',
          after: '1.25 mg: that is why a dentist, not you, prescribes it, and why adults spit and do not swallow.',
        },
      },
      {
        solve: {
          title: 'A child\'s dose',
          prompt: 'A parent uses a grain-of-rice smear of about 0.1 g of 1,000 ppm paste for a toddler. That is 1 mg of fluoride per gram. How many milligrams of fluoride is that?',
          answer: 0.1,
          tolerance: 0.005,
          unit: 'mg',
          hints: [
            '1,000 ppm means 1 mg of fluoride in every gram of paste.',
            '1 mg per gram × 0.1 g.',
          ],
          solution: '1,000 ppm = 1 mg/g. 1 × 0.1 = 0.1 mg.',
          after: 'A tiny, safe dose. It is the right amount for a child who may swallow some.',
        },
      },
      { say: 'The sums show why amounts matter: a stronger paste carries more fluoride on the same brush, so the amount and the spitting both count.' },
      { say: 'Always write the risk level and your reasons in the chart, so the next person sees why you chose the recare time you did.' },
      {
        explain: {
          ask: 'In your own words: how do you decide whether a patient is higher or lower risk, and who sets the plan?',
          look: ['risk', 'pattern', 'dentist', 'fluoride', 'recare'],
          model: 'Look at the history, mouth and habits for a pattern: new cavities, dry mouth, sugar, smoking, deep bleeding pockets. Match more fluoride, sealants and shorter recare to higher risk, flag it, and the dentist decides the plan.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Risk is a pattern: new cavities, dry mouth, constant sugar, braces, smoking, deep bleeding pockets, poorly controlled diabetes.',
      'Higher risk means more fluoride, sealants, sipping advice, cleaning between teeth, and shorter recare. The dentist sets the plan.',
      'Prescription paste of 5,000 ppm is a dentist\'s order; a pea is about 0.25 g, so about 1.25 mg of fluoride.',
      'Say what you see and flag it. Hygienists assess and teach; dentists diagnose and prescribe.',
    ],
    words: [
      { term: 'risk assessment', means: 'sorting a patient by how likely they are to get cavities or gum disease' },
      { term: 'recare', means: 'the planned time before a patient comes back for care' },
      { term: 'xerostomia', means: 'dry mouth, often caused by medicines' },
      { term: 'ppm', means: 'parts per million; 1,000 ppm fluoride is 1 mg per gram of paste' },
      { term: 'prescription', means: 'a medicine or product only a dentist or doctor may order' },
    ],
    homework: {
      deed: 'Check the fluoride in your own toothpaste and drinking water',
      how: '1. Read your toothpaste label: does it list fluoride (sodium fluoride, stannous fluoride or sodium monofluorophosphate) and an ADA Seal? Write the strength if it shows. 2. Look up your water at the CDC My Water\'s Fluoride page and write the result (if your state or water system is not listed, ask your water utility). 3. Write your own cavity risk signs from this lesson and one change you will try. Keep the page.',
      link: 'https://nccd.cdc.gov/DOH_MWF/Default/Default.aspx',
    },
  },
  {
    id: 'dh202-8',
    title: 'Coaching practice: listen, reflect, plan',
    minutes: 13,
    goals: [
      'Use open questions, affirmations and reflections with a patient',
      'Handle "I do not have time" and "yes, but" without arguing',
      'Rewrite a clinical explanation in plain words',
    ],
    steps: [
      {
        say: 'You know the content. Now the skill that decides whether any of it gets used: listening. Today you practice, because coaching is learned by doing.',
        board: {
          title: 'DH 202 · Lesson 8: Coaching practice',
          lines: [
            'Open questions and affirmations',
            'Reflecting what you hear',
            'Answering "I have no time"',
            'Plain words for patients',
          ],
        },
      },
      {
        say: 'Motivational interviewing has four moves, often called OARS. Use them in any order, and use them more than you speak.',
        board: {
          title: 'OARS',
          lines: [
            'Open questions: "What worries you about your gums?"',
            'Affirm: name something they already do well',
            'Reflect: say back what you heard, briefly',
            'Summarize: gather it up and ask what next',
          ],
        },
      },
      { say: 'A reflection is not a question. It is a short statement of what you heard, with a falling voice: "Evenings are packed, and you want something quick."' },
      { say: 'It feels odd at first, because we want to fix. But when people hear their own words back, they usually keep talking and find their own answer.' },
      {
        say: 'Some starters make reflections easy. They also keep you from sounding like you are cross-examining.',
        board: {
          title: 'Starters for a reflection',
          lines: [
            '"It sounds like..."',
            '"You are saying..."',
            '"Part of you wants... and part of you..."',
            'Keep it short, and let your voice fall at the end',
          ],
        },
      },
      { say: 'Affirmations must be true. "You came in today" or "You noticed the bleeding yourself" works. Flattery does not, and patients can tell.' },
      {
        check: {
          ask: 'A patient says, "I am just too busy to floss at night." Which reply is a reflection?',
          replies: [
            '"You have to make time for it."',
            '"What time do you go to bed?"',
            '"Evenings are packed, and you would like something that fits."',
            '"Everybody is busy."',
          ],
          right: 2,
          why: 'A reflection says back what you heard without fixing or arguing. It shows the patient you listened and invites them to say more.',
        },
      },
      {
        say: 'When a patient says "yes, but," do not argue. Agree with the real part, and then ask permission to offer one idea.',
        board: {
          title: 'When a patient pushes back',
          lines: [
            'Do not argue; arguing makes people defend their view',
            'Reflect the feeling: "It is hard to fit one more thing in."',
            'Ask permission: "Would it be OK if I shared an idea?"',
            'Offer one small step, then ask what they think',
          ],
        },
      },
      { say: 'Pushing back is normal. It means the patient is thinking about it, so treat it as a conversation and not as a defeat.' },
      { say: 'Talk plainly too. Patients do not know "interproximal" or "biofilm." Health writing usually aims at a sixth to eighth grade reading level.' },
      { say: 'Ask for one small step. A plan the patient makes himself is much more likely to happen than one you hand him.' },
      { say: 'Summaries tie it together. "You told me three things" shows you listened, and the visit ends on the patient\'s plan, not yours.' },
      {
        check: {
          ask: 'A patient says, "My gums bleed, but my last hygienist said I should floss and I just hate it." What is the best next move?',
          replies: [
            'Explain the biofilm and why it matters',
            'Reflect the feeling, then ask what they hate about it',
            'Tell them it is non-negotiable',
            'Skip the topic to avoid an argument',
          ],
          right: 1,
          why: 'Reflecting the feeling lowers defenses, and a question about what they dislike points to a solvable problem, like a different tool.',
        },
      },
      {
        lab: {
          title: 'Coach Marcus through a push-back',
          at: 1,
          intro: 'Come to the dental chair. Marcus will push back, so listen first, and try a reflection before you advise.',
          steps: [
            {
              do: 'Marcus says, "I just do not have time to floss."',
              ask: 'Which reply is the best reflection?',
              replies: ['"Mornings are rushed and you want something fast."', '"You must make time."', '"It only takes a minute."'],
              right: 0,
              why: 'It names what he said and the wish behind it. The other two argue, and he will argue back.',
            },
            {
              do: 'Marcus says, "Yes, but flossing hurts my gums."',
              ask: 'What is the best next move?',
              replies: ['Ask permission to offer an idea about a gentler tool', 'Tell him pain means he must floss more', 'Drop the subject'],
              right: 0,
              why: 'Bleeding gums that hurt are inflamed, which gets better with gentle daily cleaning. Asking permission keeps him in charge while you offer a gentler tool.',
            },
            {
              do: 'Summarize and ask for a small plan',
              see: 'You say, "You are rushed, flossing has hurt, and you would try something gentler in the morning. What would work this week?" Marcus thinks: "An interdental brush at the sink, maybe." He smiles.',
            },
          ],
          record: 'In your own words: write one reflection you would use for a patient who says they have no time.',
          after: 'Reflect, ask permission, offer one small step, and let the patient choose.',
        },
      },
      {
        code: {
          title: 'Plain words for a patient',
          kind: 'write',
          prompt: 'Rewrite this for a patient in plain words, 25 to 70 words: "Subgingival biofilm causes gingival inflammation, so interproximal plaque control is advised daily." Say why gums bleed, what to do, and for how long.',
          starter: 'Subgingival biofilm causes gingival inflammation, so interproximal plaque control is advised daily.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'No jargon (biofilm, subgingival, interproximal, gingival)', lacks: 'biofilm|subgingival|interproximal|gingival|inflammation', flags: 'i' },
            { name: 'Names a cleaning tool (floss or brush)', uses: 'floss|brush', flags: 'i' },
            { name: 'Says how long to keep at it', uses: 'week|days|daily|every', flags: 'i' },
          ],
          hints: [
            'Say it the way you would to a friend: a sticky film of germs sits on the gum line and makes gums sore.',
            'Name the tool and the time: floss or a small brush once a day for two weeks.',
          ],
          solution: 'Your gums bleed because a sticky film of germs sits along the gum line and makes them sore and puffy. Cleaning between your teeth once a day with floss or a small brush removes it. Keep at it for two weeks, and most of the soreness and bleeding should settle.',
          review: 'Look for plain words with no clinical jargon, the cause of bleeding, one tool and one time frame, and a kind tone.',
          after: 'That is a message a patient can follow, with no jargon and one clear action.',
        },
      },
      { say: 'This gets natural with practice. You will say clumsy things at first, and that is fine, because patients forgive honest listening.' },
      {
        explain: {
          ask: 'In your own words: what is a reflection, and why is it often better than giving advice?',
          look: ['reflection', 'heard', 'listen', 'advice', 'patient'],
          model: 'A reflection is a short statement that says back what the patient said. It shows you listened and lets them keep talking and find their own answer, where advice invites an argument.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'OARS: open questions, affirmations, reflections and summaries. A reflection says back what you heard.',
      'With "yes, but," do not argue: reflect the feeling, ask permission, offer one small step.',
      'Use plain words, about a sixth to eighth grade reading level, and drop clinical jargon.',
      'The patient chooses the plan. Your job is to listen first and make the next step small.',
    ],
    words: [
      { term: 'OARS', means: 'open questions, affirmations, reflections, summaries' },
      { term: 'reflection', means: 'a short statement that says back what you heard' },
      { term: 'affirmation', means: 'naming something real that the patient does well' },
      { term: 'plain language', means: 'words a patient can understand the first time' },
      { term: 'jargon', means: 'technical words that only people in the field know' },
    ],
    homework: {
      deed: 'Practice three reflections with a real person',
      how: '1. Ask a friend or family member an open question about how they care for their teeth, or any habit they want to change. 2. Do not advise. Reply with three reflections (a short statement of what you heard). 3. Then ask permission to offer one idea, and ask what they think. 4. Write what you said, what they said, and how it felt. Keep the page.',
    },
  },
  {
    id: 'dh202-9',
    title: 'A new patient visit, start to finish',
    minutes: 14,
    goals: [
      'Walk through a hygiene visit in order, from history to recare',
      'Stay inside your role: assess and report, and let the dentist diagnose',
      'Write a SOAP-style progress note from the findings',
    ],
    steps: [
      {
        say: 'This unit is the job itself. Today is one patient, one visit, from the waiting room to the note you leave in the chart.',
        board: {
          title: 'DH 202 · Lesson 9: A hygiene visit',
          lines: [
            'The visit in order',
            'Health history, vital signs, soft tissue',
            'Who does what: hygienist and dentist',
            'The note: SOAP',
          ],
        },
      },
      { say: 'Meet Mr. Okoye, 58, new to your chair. He has type 2 diabetes, smokes about half a pack a day, and says his gums bleed when he brushes.' },
      {
        say: 'Every visit follows the same order, so nothing is skipped. Experienced hygienists do it almost without thinking.',
        board: {
          title: 'The visit in order',
          lines: [
            '1. Greet him and confirm who he is',
            '2. Review the health history and medicines',
            '3. Vital signs; look over the head, neck and mouth',
            '4. Chart the gums, score plaque, clean, teach',
            '5. Write the note, plan recare, check out',
          ],
        },
      },
      { say: 'Start with the health history form. Read it with him, not past him. Allergies, medicines and conditions change what you can safely do.' },
      { say: 'For Mr. Okoye, ask how his diabetes is managed and whether he ate today. Low blood sugar can make a patient faint in the chair.' },
      { say: 'Many offices take blood pressure at every visit. A very high reading means you stop and ask the dentist before treating. Know your office\'s limits.' },
      { say: 'Then look and feel: lips, cheeks, tongue, floor of the mouth and neck. Smokers need extra care here. You report what you see to the dentist.' },
      {
        say: 'Know exactly where your job ends. Scope of practice differs by state, so learn your own.',
        board: {
          title: 'Who does what',
          lines: [
            'Hygienist: assesses, charts, cleans, teaches, flags',
            'Dentist: examines, diagnoses, prescribes, treats',
            'Scope differs by state: check your state\'s dental practice act',
            'Say: "This needs the dentist to look at." Not: "You have..."',
          ],
        },
      },
      {
        check: {
          ask: 'You find a white patch on Mr. Okoye\'s cheek that does not wipe off. What do you do?',
          replies: [
            'Tell him it is nothing, since it does not hurt',
            'Tell him it is cancer, so he can prepare',
            'Record its place, size and color, and have the dentist look at it today',
            'Wait until his next visit to see if it changes',
          ],
          right: 2,
          why: 'You describe it in the chart and bring in the dentist. You never reassure or diagnose, and you never wait on a patch that does not wipe off, especially in a smoker.',
        },
      },
      {
        say: 'Then the note. Most offices use SOAP, an old and simple format that keeps what the patient said apart from what you measured.',
        board: {
          title: 'SOAP note',
          lines: [
            'S: what the patient tells you',
            'O: what you measure and see: numbers, findings',
            'A: your assessment, kept in scope',
            'P: what you did, advice given, and what is next',
          ],
        },
      },
      { say: 'A chart is a legal record. Write facts with numbers and dates. If it was not written, it did not happen. Never erase: correct with a dated note.' },
      { say: 'Most offices keep charts in practice software, such as Dentrix, Eaglesoft or Open Dental. The program changes between jobs. The habits do not.' },
      { say: 'In the U.S., patient information is protected by HIPAA. Talk about a patient only with those who need to know, never in the waiting room or online.' },
      {
        check: {
          ask: 'Which entry belongs under O in a SOAP note?',
          replies: [
            '"Patient says his gums bleed when he brushes"',
            '"Bleeding at 14 of 36 sites; calculus on the lower incisors"',
            '"Generalized gum inflammation"',
            '"Floss nightly; return in three months"',
          ],
          right: 1,
          why: 'O is what you measure and see: counts, depths, findings. His own words are S, your reading of them is A, and advice and next steps are P.',
        },
      },
      {
        solve: {
          title: 'Fit the visit in an hour',
          prompt: 'A visit is 60 minutes: history 8, vitals and soft-tissue exam 7, charting 12, cleaning 20 and teaching 8. How many minutes remain for fluoride, the note and checkout?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'Add up the five times you were given.',
            '8 + 7 + 12 + 20 + 8 = 55. Take that from 60.',
          ],
          solution: '8 + 7 + 12 + 20 + 8 = 55 minutes. 60 − 55 = 5 minutes left.',
          after: 'Five minutes, and that is why real hygienists chart as they go.',
        },
      },
      { say: 'Now write the note yourself, from the findings of Mr. Okoye\'s visit. A dentist should be able to read it in ten seconds.' },
      {
        code: {
          title: 'Write the SOAP note',
          kind: 'write',
          prompt: 'Write a SOAP note, 45 to 120 words, using the headings S:, O:, A: and P:. Findings: he says gums bleed when he brushes; bleeding at 14 of 36 sites; deepest pocket 5 mm at #30; plaque score 55 percent; you taught interdental brushing and offered the quitline.',
          starter: 'S:\nO:\nA:\nP:',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Has the four headings S: O: A: P:', uses: 'S:[\\s\\S]*O:[\\s\\S]*A:[\\s\\S]*P:' },
            { name: 'Gives numbers: sites or millimeters', uses: '\\d+ of \\d+|\\d+ ?mm' },
            { name: 'Names the plan: recare or dentist', uses: 'recare|return|dentist|follow', flags: 'i' },
            { name: 'Stays in scope: no "diagnosis"', lacks: 'diagnos', flags: 'i' },
          ],
          hints: [
            'S is his words, O is your counts and depths, A is a careful reading, P is what you did and what is next.',
            'Put numbers in O (14 of 36 sites, 5 mm at #30) and mention the dentist in A or P.',
          ],
          solution: 'S: Pt reports gums bleed when brushing. Type 2 diabetes; smokes half a pack a day; brushes twice daily, does not floss.\nO: Plaque score 55%. Bleeding at 14 of 36 sites. Calculus on lower incisors. Deepest probing 5 mm at #30 distal.\nA: Findings suggest gum inflammation with some deeper sites; risk raised by smoking and diabetes. Dentist to review.\nP: Cleaned; taught interdental brushing; offered quitline. Flagged #30 for dentist. Recare in 3 months, per dentist.',
          review: 'Look for facts sorted into the right letters, numbers in O, an assessment that stays in scope and refers to the dentist, and a clear plan.',
          after: 'That is a note the next hygienist, or a lawyer, could read and understand.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write what a hygienist does at a visit and where the dentist\'s part begins.',
          example: 'I review the history, take vitals, look over the mouth, chart, clean and teach. I flag findings. The dentist examines, diagnoses and prescribes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A visit goes in order: confirm the patient, review the history and medicines, take vitals, look over the mouth, chart, clean, teach, note, recare.',
      'Hygienists assess, chart, clean, teach and flag. Dentists diagnose and prescribe. Scope differs by state, so check yours.',
      'A SOAP note keeps S (what he says), O (what you measure), A (assessment) and P (plan) apart, with numbers and dates.',
      'A chart is a legal record: facts, never erased, and kept private under HIPAA in the U.S.',
    ],
    words: [
      { term: 'health history', means: 'the form listing a patient\'s conditions, medicines and allergies' },
      { term: 'scope of practice', means: 'what a license allows you to do; it differs by state' },
      { term: 'SOAP note', means: 'a chart note in four parts: subjective, objective, assessment, plan' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of patient information' },
      { term: 'recare', means: 'the planned time before the patient comes back' },
    ],
    homework: {
      deed: 'Write a SOAP note for a made-up patient',
      how: '1. Invent a patient with a health condition, a habit and a complaint, and make up 8 findings with numbers (bleeding sites, one pocket depth, a plaque score). 2. Write the SOAP note in 45 to 120 words. 3. Check that nothing in S is a measurement, nothing in O is an opinion, and nothing in A is a diagnosis. 4. Save the note as a file. Use no real person\'s information.',
    },
  },
  {
    id: 'dh202-10',
    title: 'The sterile tray and infection control',
    minutes: 13,
    goals: [
      'Apply standard precautions and put PPE on and off in order',
      'Say what happens to an instrument between patients',
      'Write a short report when a sterilizer check fails',
    ],
    steps: [
      {
        say: 'A clean-looking mouth can still carry germs. Infection control is the part of the job patients never see, and the part that keeps them safe.',
        board: {
          title: 'DH 202 · Lesson 10: The sterile tray',
          lines: [
            'Standard precautions for every patient',
            'Gloves, masks and hand hygiene',
            'Instruments: clean, pack, sterilize, test',
            'Sharps and what to do if you are stuck',
          ],
        },
      },
      { say: 'You cannot tell by looking who carries a germ, so the rule is the same for everyone. The CDC calls it standard precautions.' },
      {
        say: 'These are the habits that never change between patients.',
        board: {
          title: 'Standard precautions',
          lines: [
            'Clean hands before gloves and after they come off',
            'Mask, eye protection and gloves for every patient',
            'A clean jacket or gown that covers your arms',
            'Barriers on touched surfaces; disinfect the rest',
            'Single-use items are thrown away, never reused',
          ],
        },
      },
      { say: 'Hands first. Wash with soap and water when they are visibly dirty. If not, an alcohol-based hand rub works. Gloves never replace clean hands.' },
      { say: 'Gloves come off first, then hands are cleaned. A used glove must never touch your face or mask, the chart, a drawer or the phone.' },
      { say: 'Gloves are for one patient and one job. Touch your pen, a drawer or your hair, and you change them. Gloves can leak, so hands are cleaned every time.' },
      {
        say: 'Instruments are sorted by what they touch. The group tells you how clean they must be.',
        board: {
          title: 'Instrument groups',
          lines: [
            'Critical: cut tissue or bone. Must be sterile',
            'Semicritical: touch gums or mouth. Heat-sterilize',
            'Noncritical: touch only skin. Clean and disinfect',
            'Your mirror, probe and scaler are semicritical',
          ],
        },
      },
      {
        check: {
          ask: 'A periodontal probe touches gum tissue but does not cut. How is it handled between patients?',
          replies: [
            'Wiped with a disinfectant cloth and reused',
            'Cleaned, packaged, and heat-sterilized, then stored sealed',
            'Rinsed in water and dried',
            'Reused if it looks clean',
          ],
          right: 1,
          why: 'It is semicritical: it touches mouth tissue. Heat-tolerant semicritical instruments go through the full cycle of cleaning, packaging and sterilizing.',
        },
      },
      {
        say: 'Every instrument goes through the same trip. Skip a step and the next one cannot fix it.',
        board: {
          title: 'The instrument cycle',
          lines: [
            '1. Carry dirty instruments in a closed cassette',
            '2. Clean: ultrasonic cleaner or washer, little hand scrubbing',
            '3. Pack in a pouch with an indicator strip',
            '4. Sterilize in the autoclave',
            '5. Store sealed. Open the pouch at the chair',
          ],
        },
      },
      { say: 'Three checks keep the autoclave honest. Mechanical: its time, heat and pressure. Chemical: the pouch strip changes color. Biological: a spore test.' },
      { say: 'The CDC says to run a spore test at least weekly, and with every implant load. A positive test is a stop sign: tell the dentist.' },
      {
        check: {
          ask: 'You open a pouch at the chair and the indicator strip has not changed color. What do you do?',
          replies: [
            'Use the set, since the pouch looks sealed',
            'Set it aside as not sterile, take a new sterile set, and report it',
            'Wipe the instruments with alcohol and use them',
            'Ask the patient if he minds',
          ],
          right: 1,
          why: 'An unchanged strip means that pack was not exposed to sterilizing conditions. You do not use it, you take a sterile set, and you tell whoever runs the sterilizer.',
        },
      },
      { say: 'Sharps injure people. Use the one-handed scoop to recap a needle, put used sharps in the sharps container at once, and never pass them hand to hand.' },
      { say: 'If you are stuck, wash with soap and water, report it at once, and get medical follow-up. Hepatitis B vaccination is recommended for dental staff.' },
      {
        lab: {
          title: 'Open and set up a sterile tray',
          at: 2,
          intro: 'Come to the instrument tray. Linh will watch as you wash your hands, glove up and set out a hygiene tray the right way.',
          steps: [
            {
              do: 'Clean your hands, then put on mask, eyewear and gloves',
              see: 'You rub your hands, mask up, fit the eyewear, then gloves. Linh nods: gloves last, so they stay clean.',
            },
            {
              do: 'Open the pouch and check the indicator strip',
              ask: 'The strip has changed color. What does that tell you?',
              replies: ['The pack went through a sterilizing cycle', 'The instruments are safe forever', 'Nothing; it is decoration'],
              right: 0,
              why: 'A changed strip shows the pack met the sterilizer\'s conditions. A routine spore test is the real proof of the sterilizer itself.',
            },
            {
              do: 'Set out the mirror, explorer, probe and scaler in order',
              see: 'You lay them in the order you will use them. Linh says, "If you touch your hair, you change your gloves." Everything has a place.',
            },
            {
              do: 'Put a used scaler in the cassette and a needle in sharps',
              ask: 'Where does a used needle go?',
              replies: ['Straight into the sharps container', 'Back into its pouch', 'Into the regular trash'],
              right: 0,
              why: 'Used needles and blades go into a puncture-proof sharps container immediately, so nobody handles them again.',
            },
          ],
          record: 'In your own words: write the order of five steps an instrument goes through between patients.',
          after: 'Clean hands, protected skin, sterile tools, safe sharps. That is the whole routine.',
        },
      },
      {
        code: {
          title: 'Report a failed spore test',
          kind: 'write',
          prompt: 'Write a short message, 45 to 110 words, to your office manager Dana: the weekly spore test on the autoclave came back positive. Say you took the autoclave out of use, that the dentist knows, and what happens next.',
          starter: 'Hi Dana,',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Mentions the spore test', uses: 'spore', flags: 'i' },
            { name: 'Names the autoclave or sterilizer', uses: 'autoclave|sterilizer', flags: 'i' },
            { name: 'Says it is out of use', uses: 'out of (use|service)|not (be )?used|taken out', flags: 'i' },
            { name: 'Says the dentist knows', uses: 'dentist|Dr\\.', flags: 'i' },
          ],
          hints: [
            'Lead with the fact: the test result, the date, and which machine.',
            'Then the action: taken out of use, dentist told, retest and protocol next.',
          ],
          solution: 'Hi Dana, the weekly spore test from Friday\'s autoclave run came back positive. I have taken the autoclave out of use and tagged it. Dr. Reyes knows. Please do not use any pouches from that load until we follow our protocol and retest. I will log the result and the time I told you, and I can help repack instruments. Thanks, Sam',
          review: 'Look for the facts first, the action taken, who knows, and the next step, in a calm, short message.',
          after: 'Calm, factual and quick. That is exactly how an office wants to hear bad news.',
        },
      },
      {
        note: {
          prompt: 'Write the habits you will always do between patients, in the order you do them.',
          example: 'Clean hands, mask, eyewear, gloves. Check the strip. Gloves off after, hands clean. Dirty tools into the cassette, sharps into the box.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Standard precautions apply to every patient: clean hands, mask, eyewear, gloves, clean jacket, barriers, single-use items discarded.',
      'Critical, semicritical and noncritical items need different care. Your probe, mirror and scaler are semicritical and are heat-sterilized.',
      'The cycle is cassette, clean, pouch, sterilize, store sealed, and checked by mechanical, chemical and biological monitors.',
      'Sharps go straight into the container. If stuck, wash, report at once and get medical follow-up.',
    ],
    words: [
      { term: 'standard precautions', means: 'the same infection-control habits for every patient' },
      { term: 'PPE', means: 'personal protective equipment: mask, eyewear, gloves and jacket' },
      { term: 'autoclave', means: 'a steam sterilizer for instruments' },
      { term: 'spore test', means: 'a biological indicator that proves the sterilizer kills the toughest germs' },
      { term: 'sharps', means: 'needles and blades that can cut or puncture skin' },
      { term: 'semicritical', means: 'touches mouth tissue but does not cut it; heat-sterilize' },
    ],
    homework: {
      deed: 'Write and practice a hand-hygiene and PPE routine',
      how: '1. Search for the CDC summary of infection prevention practices in dental settings and read the section on standard precautions. 2. Write your own five-step routine for hand hygiene and putting PPE on and off. 3. Practice it three times at home with a mask, glasses and disposable gloves, and time how long it takes. 4. Save the page with your times.',
    },
  },
  {
    id: 'dh202-11',
    title: 'Referrals, deep cleaning and treatment plans',
    minutes: 14,
    goals: [
      'Explain scaling and root planing, re-evaluation and maintenance',
      'Describe a treatment plan, informed consent and informed refusal',
      'Write a clear referral message',
    ],
    steps: [
      {
        say: 'Some patients need more than a cleaning. Today is that road, and the messages you write along the way.',
        board: {
          title: 'DH 202 · Lesson 11: Gum treatment and referrals',
          lines: [
            'When a cleaning is not enough',
            'Scaling, root planing and re-evaluation',
            'The treatment plan and consent',
            'Writing a referral',
          ],
        },
      },
      { say: 'Meet Ms. Brandt, 52. She has 5 to 7 mm pockets at many sites, bleeding, and bone loss on her X-rays. A routine cleaning will not be enough.' },
      { say: 'The dentist diagnoses and writes the plan. You found the pockets by charting, you explain the plan, and you often carry out much of the care.' },
      {
        say: 'Here is the usual road for periodontitis. Each step has a purpose, and the last one never ends.',
        board: {
          title: 'The road for periodontitis',
          lines: [
            '1. Dentist reviews charting and X-rays; diagnoses',
            '2. Scaling and root planing (SRP) of the deep sites',
            '3. Re-evaluation, about 4 to 6 weeks later',
            '4. Periodontal maintenance, often every 3 months',
            '5. Referral to a periodontist if severe or not healing',
          ],
        },
      },
      { say: 'SRP means scraping calculus off the roots below the gum, then smoothing them so bacteria stick less. It is done a part of the mouth at a time, numbed.' },
      { say: 'Who gives the numbing varies. In many states a trained hygienist may give local anesthesia; in others only the dentist. Check your state.' },
      { say: 'Do not promise a cure. Say it treats an infection under the gums, and that the home care afterward decides how long the results last.' },
      { say: 'After SRP, the gums heal, then you re-measure. Pockets that shrink and stop bleeding mean it worked. Sites still 5 mm or more may need more care.' },
      {
        check: {
          ask: 'At re-evaluation, two sites on Ms. Brandt are still 6 mm and bleeding. What is the best next step?',
          replies: [
            'Chart them and tell her it is fixed',
            'Flag them to the dentist, who may retreat them or refer her to a periodontist',
            'Repeat the same cleaning at the next visit and say nothing',
            'Stop seeing her',
          ],
          right: 1,
          why: 'Sites that have not healed are exactly what re-evaluation is for. The dentist decides on more treatment or a referral. You never call an unhealed site fixed.',
        },
      },
      { say: 'Periodontal maintenance is not a regular cleaning. It is a longer visit, often every three months, to keep the bacteria from building back.' },
      {
        say: 'On the treatment plan you will see the dental codes. They are the ADA\'s CDT codes, and insurance rules about them differ.',
        board: {
          title: 'Codes you will see',
          lines: [
            'D1110: adult cleaning (prophylaxis)',
            'D4341: SRP, four or more teeth in a quadrant',
            'D4342: SRP, one to three teeth in a quadrant',
            'D4910: periodontal maintenance',
          ],
        },
      },
      { say: 'The treatment plan lists each step, its cost and what insurance may pay. The patient must understand and agree first. That is informed consent.' },
      { say: 'A patient may say no. Informed refusal means you explain the risks in plain words, they decide, and you document both. You never pressure or scold.' },
      {
        check: {
          ask: 'Ms. Brandt says she does not want treatment right now. What is the best response?',
          replies: [
            'Tell her she will lose her teeth',
            'Explain the risks plainly, record that you did and what she chose, and leave the door open',
            'Refuse to see her again',
            'Say nothing and skip the note',
          ],
          right: 1,
          why: 'Informed refusal is her right when she understands the risks. You document it, you stay kind, and she can change her mind.',
        },
      },
      {
        say: 'Write the referral so it reads in a minute: who, why, how urgent. Send it only by your office\'s secure system.',
        board: {
          title: 'A referral in five parts',
          lines: [
            'Who: patient, age, health conditions, allergies',
            'Why: the reason, in one sentence',
            'Findings: numbers, and X-rays or chart attached',
            'How urgent: routine, soon or urgent',
            'What the patient has been told',
          ],
        },
      },
      {
        solve: {
          title: 'How much did treatment help?',
          prompt: 'Before SRP Ms. Brandt had 24 sites at 5 mm or more. At re-evaluation she has 9. By what percent did those sites fall?',
          answer: 62.5,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'First find how many sites improved: 24 minus 9.',
            '15 ÷ 24 = 0.625. Multiply by 100.',
          ],
          solution: '24 − 9 = 15 sites improved. 15 ÷ 24 = 0.625, so 62.5 percent fewer.',
          after: '62.5 percent. A real result, and a good thing to tell her with the chart in hand.',
        },
      },
      {
        code: {
          title: 'Write the referral',
          kind: 'write',
          prompt: 'Write a referral message to a periodontist, 50 to 110 words. Ms. Brandt, 52, nonsmoker, no allergies. SRP finished 6 weeks ago; six sites are still 6 to 7 mm and bleeding, and #30 is loose. Say how urgent it is and what is attached.',
          starter: 'Referral to the periodontist:',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Gives pocket depths in mm', uses: '\\d+ ?(to \\d+ )?mm', flags: 'i' },
            { name: 'Mentions bleeding', uses: 'bleed', flags: 'i' },
            { name: 'Says how urgent it is', uses: 'routine|urgent|soon|within', flags: 'i' },
            { name: 'Says what is attached', uses: 'attach|enclos', flags: 'i' },
          ],
          hints: [
            'Open with who and why, then findings with numbers.',
            'Add the urgency and say the chart and X-rays are attached.',
          ],
          solution: 'Referral to the periodontist: Ms. Brandt, 52, nonsmoker, no allergies. Dr. Lee has reviewed her X-rays. SRP was completed 6 weeks ago, and six sites on the lower molars still probe 6 to 7 mm with bleeding. Tooth #30 shows mobility. Routine referral, seen within a month. Her chart and X-rays are attached, and she has been told to expect your call.',
          review: 'Look for who and why first, numbers, bleeding, a stated urgency, and the attachments, in a short readable message.',
          after: 'Short, numeric and clear. A specialist reads that in under a minute.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the steps from a deep-pocket finding to periodontal maintenance.',
          example: 'Dentist diagnoses, SRP of deep sites, re-evaluation in 4 to 6 weeks, then maintenance about every 3 months, with referral if sites do not heal.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The road for periodontitis: dentist diagnoses, SRP, re-evaluation at about 4 to 6 weeks, maintenance about every 3 months, referral if not healing.',
      'SRP cleans below the gum and smooths the roots. Who gives the numbing depends on the state.',
      'The patient agrees to the treatment plan (informed consent) or declines with the risks explained (informed refusal). Document both.',
      'A good referral gives who, why, findings with numbers, urgency and what is attached.',
    ],
    words: [
      { term: 'scaling and root planing', means: 'SRP: cleaning the roots below the gum and smoothing them' },
      { term: 're-evaluation', means: 'measuring again after healing to see whether treatment worked' },
      { term: 'periodontal maintenance', means: 'a long recurring visit to keep gum disease from returning' },
      { term: 'informed consent', means: 'agreeing to treatment after understanding it' },
      { term: 'informed refusal', means: 'declining treatment after being told the risks' },
      { term: 'periodontist', means: 'a dentist who specializes in gum disease' },
    ],
    homework: {
      deed: 'Write a referral message for a made-up patient',
      how: '1. Invent a patient with deep pockets and one worsening site, with numbers. 2. Write a referral message of 50 to 110 words with who, why, findings, urgency and what is attached. 3. Ask a friend to read it and say what they would do with it. If they are unsure, rewrite it. 4. Save both versions. Use no real person\'s information.',
    },
  },
  {
    id: 'dh202-12',
    title: 'A school sealant and varnish day',
    minutes: 13,
    goals: [
      'Plan a school-based prevention day from consent to follow-up',
      'Sort children by need, and know what is urgent',
      'Write the letter to parents and report back to the school',
    ],
    steps: [
      {
        say: 'Some of your best work will not be in a clinic at all. It will be in a school gym with a folding table and a portable light.',
        board: {
          title: 'DH 202 · Lesson 12: A school prevention day',
          lines: [
            'Why schools, and what the evidence says',
            'Consent forms and planning the day',
            'Screening and sorting children',
            'Letters and reports',
          ],
        },
      },
      { say: 'Case: a public school asks your clinic to seal second graders\' molars. 120 children are enrolled, and you are the hygienist planning the day.' },
      { say: 'Why schools? Tooth decay is one of the most common chronic problems in children, and many cannot easily get to a dentist. Care at school reaches them.' },
      { say: 'The CDC reports sealants prevent roughly 80 percent of cavities in the molars they cover in the first two years. Check CDC for current figures.' },
      {
        say: 'The day is won or lost in planning. Most of the work happens before you set up a single chair.',
        board: {
          title: 'Before the day',
          lines: [
            'A signed consent form for every child treated',
            'Room, schedule and flow agreed with the school',
            'Your state\'s rules on who may see children there',
            'Portable kit packed and counted',
            'A plan for urgent problems and follow-up',
          ],
        },
      },
      { say: 'Only children with a signed consent form are treated, no exceptions. The form says in plain words what you will do, the cost, and how to say no.' },
      { say: 'Screening is a visual look, usually without X-rays. You sort each child by need and refer what needs a dentist. You do not diagnose.' },
      {
        say: 'Three piles, in this order of priority. The urgent pile always comes first, even if it is one child out of 120.',
        board: {
          title: 'Sorting children',
          lines: [
            'Urgent: pain, swelling, fever or injury. Same-day help',
            'Needs care: visible decay. Tell the family; refer',
            'Routine: healthy molars. Seal, varnish, teach',
            'Never hand over only a note for an urgent problem',
          ],
        },
      },
      {
        check: {
          ask: 'A child says a tooth hurts, and his cheek is swollen. What do you do?',
          replies: [
            'Seal the tooth so it stops hurting',
            'Give him a note for his parents to read tonight',
            'Tell the nurse and parents at once, and help the family reach a dentist today',
            'Wait to see if it settles',
          ],
          right: 2,
          why: 'Swelling with pain can be a serious infection. It is an urgent problem, so a person is told right away, and the family is helped to reach a dentist the same day.',
        },
      },
      { say: 'Varnish goes on in seconds. Dry the teeth, paint it on, and tell the child not to brush until tomorrow morning, and to eat soft foods today.' },
      { say: 'Infection control comes with you. Count sterile sets per child, use barriers, and set the table clean to dirty. Every clinic rule applies in a gym.' },
      { say: 'Privacy follows the child. Records go to the program and parents, not a teacher\'s desk. Tell teachers only what they need, like when to send a child.' },
      {
        say: 'The letter to parents is the most important piece of paper you write. Keep it short, kind and plain.',
        board: {
          title: 'The parent letter',
          lines: [
            'Who we are, and what we will do',
            'What it costs: nothing, or the plan',
            'It does not replace a regular dentist',
            'How to say no, and how to ask questions',
            'A phone number that someone answers',
          ],
        },
      },
      {
        check: {
          ask: 'A child has no signed consent form but begs for sealants like his friends got. What do you do?',
          replies: [
            'Do it quickly; he clearly wants it',
            'Ask the teacher to sign for him',
            'Do not treat him, be kind about it, and send the form home',
            'Treat him but write nothing down',
          ],
          right: 2,
          why: 'Without a parent\'s consent you do not treat, however much a child wants it. You send the form home so he can be included next time.',
        },
      },
      {
        lab: {
          title: 'Sort five children at the table',
          at: 0,
          intro: 'Come to the demonstration table. Linh laid out five typodont "children" with notes, and you will sort each one.',
          steps: [
            {
              do: 'Child 1: healthy molars, no pain, consent signed',
              ask: 'Which pile is child 1?',
              replies: ['Routine: seal, varnish, teach', 'Urgent', 'Needs a referral for decay'],
              right: 0,
              why: 'Healthy molars with consent is the plan for sealants, varnish and a tooth-brushing lesson.',
            },
            {
              do: 'Child 2: a brown hole in a molar, no pain',
              ask: 'Which pile is child 2?',
              replies: ['Routine', 'Needs care: tell the family and refer to a dentist', 'Urgent: same-day'],
              right: 1,
              why: 'Visible decay without pain needs a dentist soon. You tell the family and give a referral. You do not seal over it.',
            },
            {
              do: 'Child 3: a swollen face and a fever',
              ask: 'Which pile is child 3?',
              replies: ['Needs care next month', 'Urgent: tell the nurse and parents now', 'Routine'],
              right: 1,
              why: 'Swelling with fever is urgent. You act first, and the line of children waits.',
            },
            {
              do: 'Child 4: healthy teeth, but no consent form',
              see: 'You thank him, send the form home and move on. Linh writes his name on the follow-up list.',
            },
          ],
          record: 'In your own words: write the three piles and which one is always handled first.',
          after: 'Urgent first, then needs care, then routine, and only with consent.',
        },
      },
      {
        solve: {
          title: 'How long will the day take?',
          prompt: 'Signed forms came back for 84 of the 120 children. Each needs 8 minutes, and two hygienists work at the same time. How many hours does the day take?',
          answer: 5.6,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Total minutes: 84 × 8. Then split among two hygienists.',
            '84 × 8 = 672 minutes. 672 ÷ 2 = 336 minutes. Divide by 60.',
          ],
          solution: '84 × 8 = 672 min. Two hygienists: 672 ÷ 2 = 336 min. 336 ÷ 60 = 5.6 hours.',
          after: '5.6 hours, which is a full school day with breaks. That is how you plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: who gets treated at a school day, who goes to the front of the line, and who is not treated?',
          look: ['consent', 'urgent', 'sealant', 'refer', 'form'],
          model: 'Only children with a signed consent form are treated. Urgent problems like swelling, pain or fever go first, with a same-day plan. Visible decay is referred to a dentist, and healthy molars get sealants, varnish and teaching.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'School programs bring sealants and varnish to children who miss a dentist. CDC says sealants prevent about 80 percent of molar cavities early on.',
      'Treat only children with a signed consent form. Plan the room, the flow, the kit and the follow-up before the day.',
      'Sort children into urgent (same-day help), needs care (refer) and routine (seal, varnish, teach). Urgent always comes first.',
      'Keep the parent letter short and plain, protect each child\'s privacy, and report numbers back to the school.',
    ],
    words: [
      { term: 'school-based program', means: 'preventive care brought to children at their school' },
      { term: 'consent form', means: 'a parent\'s signed permission for a child\'s care' },
      { term: 'screening', means: 'a quick look to sort people by need, not a diagnosis' },
      { term: 'varnish', means: 'a sticky fluoride paint put on teeth' },
      { term: 'referral', means: 'sending a patient to a dentist or specialist for care' },
    ],
    homework: {
      deed: 'Write a parent letter and a one-page plan for a school day',
      how: '1. Write a plain, kind parent letter of under 150 words, covering the five points from the board. 2. Write a one-page plan: how many children, time per child, hygienists, supplies to pack and what you do with an urgent problem. 3. On the CDC oral health site, find the school sealant program pages, read one, and add one idea to your plan. 4. Save both pages.',
      link: 'https://www.cdc.gov/oral-health/',
    },
  },
  {
    id: 'dh202-13',
    title: 'Your project: plan a home-care case file',
    minutes: 13,
    goals: [
      'Write a small, measurable project question',
      'Choose a baseline method and one specific habit to change',
      'Plan for what could go wrong before it does',
    ],
    steps: [
      {
        say: 'This is the last unit, and it is yours. Over four lessons you will carry out one real project and keep it: a two-week home-care case file.',
        board: {
          title: 'DH 202 · Lesson 13: Plan your case file',
          lines: [
            'The project: a 14-day home-care case file',
            'Plan it, do it, check it, show it',
            'One habit, one score, one handout',
            'Today: the plan',
          ],
        },
      },
      { say: 'You are the case. The first person you coach is yourself, and the point is to use everything from this class on a real mouth, with real numbers.' },
      {
        say: 'Here is what the finished case file holds. Today you plan all of it, and the next three lessons do each part.',
        board: {
          title: 'What goes in the case file',
          lines: [
            'A baseline: your plaque score on 10 teeth',
            'One habit you chose, made small and specific',
            'A 14-day log, filled in honestly',
            'A recheck score and a one-page handout',
            'A summary page you can show',
          ],
        },
      },
      { say: 'Know the limits. You diagnose no one. If your gums bleed a lot, hurt or swell, or a tooth is loose, see a dentist first. The project can wait.' },
      { say: 'Start with the question. A good one is small and measurable: "If I clean between my teeth every night for 14 days, does my plaque score fall?"' },
      {
        say: 'Check your question against these four tests before you commit.',
        board: {
          title: 'A good project question',
          lines: [
            'Small: it changes one habit',
            'Measurable: you can score it with a number',
            'Short: it fits in 14 days',
            'Honest: you report what happened, whatever it is',
          ],
        },
      },
      { say: 'Baseline first. You will use disclosing tablets and score plaque on 10 teeth, always the same 10, on four surfaces each. That is 40 surfaces to count.' },
      { say: 'Choose your 10 teeth now and write them down. A later score can only be compared if you score the same teeth, the same way, in the same light.' },
      { say: 'Now the habit. Choose one you would truly do: an interdental brush, floss, a timed two-minute brush, or less sipping of sugary drinks.' },
      {
        say: 'Make the habit small and specific, with a cue. Vague habits like "floss more" fade within days.',
        board: {
          title: 'A habit that sticks',
          lines: [
            'When: right after brushing at night',
            'What: an interdental brush between the lower teeth',
            'Where: at the bathroom sink',
            'Cue: the brush sits next to the toothbrush',
            'Count: a tick on the log each night',
          ],
        },
      },
      { say: 'Tie it to something you already do. A new habit hangs on an old one, and a tool kept where you cannot miss it gets used.' },
      { say: 'Pick the audience for your handout: one friend or family member who agrees to read it. You write for that person, and later they teach it back to you.' },
      { say: 'Write down what could go wrong: no time, forgetting, sore gums. Pick a fix for each now. That is an obstacle plan, and coaches ask patients for one.' },
      {
        check: {
          ask: 'Which project question is best?',
          replies: [
            'Will I have healthier teeth?',
            'Is flossing good?',
            'Can I cure gum disease at home?',
            'Does my plaque score fall if I clean between my teeth every night for 14 days?',
          ],
          right: 3,
          why: 'It is small (one habit), measurable (a score), short (14 days) and honest. The others are too big, cannot be measured, or promise a cure.',
        },
      },
      {
        check: {
          ask: 'Your gums bleed heavily and one tooth feels loose. What comes first?',
          replies: [
            'Start the project anyway',
            'See a dentist; the project can wait',
            'Use a stronger mouthwash for two weeks',
            'Wait and see whether it improves',
          ],
          right: 1,
          why: 'Heavy bleeding or a loose tooth needs a dentist\'s eyes. A home project never replaces that, and you must never diagnose yourself.',
        },
      },
      {
        check: {
          ask: 'Which habit statement is most likely to stick?',
          replies: [
            'Floss more',
            'Be perfect from tomorrow',
            'Brush harder',
            'After brushing at night, use an interdental brush at the sink, kept by my toothbrush',
          ],
          right: 3,
          why: 'It has a when, a what, a where and a cue, and it hangs on a habit he already has. Vague or huge goals fade quickly.',
        },
      },
      {
        solve: {
          title: 'Set a goal from a baseline',
          prompt: 'Your baseline is 45 percent: 18 of 40 surfaces. You want the score to fall by one third. What score is that goal, in percent?',
          answer: 30,
          unit: '%',
          hints: [
            'One third of 45 is 15.',
            'Take 15 away from 45.',
          ],
          solution: 'One third of 45 is 15. 45 − 15 = 30 percent, which is 12 of 40 surfaces.',
          after: '30 percent. A goal with a number can be checked when the two weeks are up.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 45 to 110 words. Include your question, your baseline method, your goal as a number, your 14-day log and one obstacle with its fix. Use the numbers you expect, or invent them for now.',
          starter: 'My question:',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Uses the word baseline', uses: 'baseline', flags: 'i' },
            { name: 'Names the 14 days or two weeks', uses: '14 days|14-day|two weeks', flags: 'i' },
            { name: 'Gives a goal as a number', uses: '\\d+ ?%|\\d+ percent|one third|third lower', flags: 'i' },
            { name: 'Names the habit tool', uses: 'floss|interdental|brush', flags: 'i' },
          ],
          hints: [
            'Say the question, the baseline method, the goal as a number and the log in order.',
            'End with one obstacle (forgetting, no time) and your fix for it.',
          ],
          solution: 'My question: if I use an interdental brush between my lower teeth after brushing every night for 14 days, will my plaque score fall? Baseline: I will score plaque on the same 10 teeth, 40 surfaces, with disclosing tablets. My goal is a score of 30 percent or lower. I will tick a log each night. My obstacle is forgetting, so the brush will sit next to my toothbrush. My handout is for my brother.',
          review: 'Look for a small measurable question, a baseline method, a numeric goal, the log, and one obstacle with a fix.',
          after: 'That is a plan another person could follow. Now it is time to run it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe your project and how you will know whether it worked.',
          look: ['baseline', 'score', 'habit', 'log', 'goal'],
          model: 'I will score plaque on the same ten teeth to get a baseline, do one specific habit every night for 14 days with a log, then score again. It worked if the score fell toward my goal and the log shows I did the habit.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a 14-day home-care case file: a baseline, one chosen habit, a daily log, a recheck, a one-page handout and a summary.',
      'A good question is small, measurable, short and honest. You score the same 10 teeth, four surfaces each, the same way every time.',
      'Make the habit specific with a when, what, where and cue, and plan a fix for each obstacle.',
      'This project never replaces a dentist. Heavy bleeding, pain, swelling or a loose tooth means a dentist comes first.',
    ],
    words: [
      { term: 'baseline', means: 'your starting score, kept to compare later scores with' },
      { term: 'habit cue', means: 'something you already do that reminds you to do the new habit' },
      { term: 'obstacle plan', means: 'a fix chosen in advance for what could go wrong' },
      { term: 'measurable', means: 'something you can score with a number' },
      { term: 'log', means: 'a daily record of whether you did the habit' },
    ],
    homework: {
      deed: 'Plan your case file and take your baseline score',
      how: '1. Write your project question, your 10 chosen teeth, your habit (with when, what, where and cue) and your handout\'s audience. 2. Write one obstacle and your fix. 3. Brush as usual, chew a disclosing tablet, rinse, and mark plaque on four surfaces of your 10 teeth using a mirror. 4. Work out your baseline percent (marked ÷ 40 × 100) and set a goal. 5. Save the page and the score. If you see heavy bleeding or pain, see a dentist first. Skip the tablets if you are allergic to food dyes.',
    },
  },
  {
    id: 'dh202-14',
    title: 'Your project: run the log, draft the handout',
    minutes: 13,
    goals: [
      'Keep an honest daily log and handle a missed day',
      'Apply plain-language rules to a one-page handout',
      'Estimate a reading level with a formula',
    ],
    steps: [
      {
        say: 'Today you start doing. Two jobs run side by side: a log you fill in every night, and a one-page handout for your helper.',
        board: {
          title: 'DH 202 · Lesson 14: Run it and draft it',
          lines: [
            'The 14-day log',
            'What makes a handout work',
            'A reading level you can measure',
            'Write the first draft',
          ],
        },
      },
      {
        say: 'The log is simple on purpose. If it takes more than a minute, you will not keep it.',
        board: {
          title: 'The log',
          lines: [
            'Date and time',
            'Did I do the habit? Yes or no',
            'Notes: sore gums? skipped? why?',
            'Fill it in the moment you finish',
            'A "no" with a reason is real data',
          ],
        },
      },
      { say: 'Fill it in right away. Memory is a bad witness, and tomorrow you will "remember" doing it even if you did not. A true no beats a made-up yes.' },
      { say: 'Start gentle. If the habit takes ten minutes, it will not last. Do the easy version for the first week and build up later, if at all.' },
      { say: 'Be gentle with your gums. Slide an interdental brush in without forcing it. If it hurts, or bleeding lasts several days, stop and tell a dentist.' },
      { say: 'Now the handout. It teaches one habit to one person, on one page. Think of the poster in a dental office: you get its message in half a minute.' },
      {
        say: 'Health writers follow a short list of rules, and you can too.',
        board: {
          title: 'Handout rules',
          lines: [
            'One message on one page',
            'Short sentences, everyday words',
            'A heading that tells people what to do',
            'Large type, at least 12 point',
            'Numbered steps or a drawing; plenty of white space',
          ],
        },
      },
      { say: 'Reading level can be measured. The Flesch-Kincaid grade level uses words per sentence and syllables per word. Short ones bring it down.' },
      {
        say: 'You do not need to memorize it, but you should know how it works.',
        board: {
          title: 'Flesch-Kincaid grade level',
          lines: [
            '0.39 × (words ÷ sentences)',
            '+ 11.8 × (syllables ÷ words)',
            '− 15.59',
            'Health handouts aim for about grade 6 to 8',
          ],
        },
      },
      { say: 'Most word processors can compute it for you. Do not chase the number, though. A clear handout at grade 7 beats a strange one at grade 4.' },
      { say: 'Write it for your person: why this matters to them, the steps in order, and one thing to try this week. Leave out science they did not ask for.' },
      { say: 'Before you hand it over, read it aloud. If you stumble on a sentence, so will they. Cut it in two, or find a plainer word.' },
      {
        check: {
          ask: 'Which is the best heading for a one-page handout?',
          replies: [
            'Interproximal biofilm disruption protocol',
            'Clean between your teeth every night',
            'Dental hygiene instructions',
            'Why gum disease matters',
          ],
          right: 1,
          why: 'A good heading tells the reader what to do, in everyday words. The other three are jargon, vague, or about the problem instead of the action.',
        },
      },
      {
        check: {
          ask: 'Your log shows you skipped day 3 because you got home late. What do you do?',
          replies: [
            'Write "yes" so the log looks complete',
            'Write "no, home late," and carry on the next night',
            'Start the 14 days over',
            'Stop the project',
          ],
          right: 1,
          why: 'One missed day is normal and informative. Record it honestly and continue. A clean log that is not true helps nobody, including you.',
        },
      },
      {
        solve: {
          title: 'Estimate a reading level',
          prompt: 'A handout has 100 words, 10 sentences and 140 syllables. Use the Flesch-Kincaid formula. What grade level is it? Round to one decimal.',
          answer: 4.8,
          tolerance: 0.1,
          unit: 'grade',
          hints: [
            'Words per sentence is 10. Syllables per word is 1.4.',
            '0.39 × 10 = 3.9, and 11.8 × 1.4 = 16.52. Add them and subtract 15.59.',
          ],
          solution: '0.39 × 10 = 3.9. 11.8 × 1.4 = 16.52. 3.9 + 16.52 − 15.59 = 4.83, about grade 4.8.',
          after: 'Grade 4.8: easy to read. Very short sentences can read as choppy, so mix them.',
        },
      },
      {
        solve: {
          title: 'A longer draft',
          prompt: 'Your draft averages 15 words a sentence and 1.5 syllables a word. What is its grade level? Round to the nearest whole grade.',
          answer: 8,
          tolerance: 0.1,
          unit: 'grade',
          hints: [
            '0.39 × 15 = 5.85, and 11.8 × 1.5 = 17.7.',
            '5.85 + 17.7 − 15.59 is close to 8.',
          ],
          solution: '0.39 × 15 = 5.85. 11.8 × 1.5 = 17.7. 5.85 + 17.7 − 15.59 = 7.96, about grade 8.',
          after: 'Grade 8: at the top of the target. Shorten a few sentences and you are comfortably inside it.',
        },
      },
      {
        code: {
          title: 'Draft your handout text',
          kind: 'write',
          prompt: 'Write the text of your handout, 40 to 90 words, in 5 to 12 short sentences, to teach one person to clean between their teeth. Use plain words, say "your" at least twice, and give the steps in order.',
          starter: 'Clean between your teeth every night.',
          tests: [
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Five to twelve sentences', sentences: [5, 12] },
            { name: 'No jargon', lacks: 'biofilm|interproximal|subgingival|gingival|periodontal|periodontitis|calculus', flags: 'i' },
            { name: 'Names a tool (floss or brush)', uses: 'floss|brush', flags: 'i' },
            { name: 'Speaks to the reader: "your" twice or more', count: '\\byour\\b', min: 2, flags: 'i' },
          ],
          hints: [
            'Heading first, then why it matters, then steps in order: first, next, then.',
            'Keep each sentence short and end with one thing to try this week.',
          ],
          solution: 'Clean between your teeth every night. Why? A sticky film of germs hides where your brush cannot reach, and it makes gums sore. Here is how. First, brush as usual. Next, slide a small brush or floss gently between two teeth. Move it back and forth a few times. Do every gap. Try it for two weeks. Your gums should feel less sore. If they still bleed, see your dentist.',
          review: 'Look for plain words, short sentences, steps in order, a named tool, one clear action and a kind tone.',
          after: 'Short sentences, plain words, one action. That is a handout someone will actually read.',
        },
      },
      {
        note: {
          prompt: 'Write your own rules for the log: when you fill it in, what a "no" means, and what you do after a missed day.',
          example: 'I fill it in at the sink. A no is fine, with a reason. After a missed day I just do it the next night; I never restart.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Keep the log simple and fill it in at once. An honest "no" with a reason is real data, and one missed day changes nothing.',
      'A good handout has one message, short sentences, everyday words, a heading that says what to do, large type and white space.',
      'Flesch-Kincaid grade level = 0.39 × words per sentence + 11.8 × syllables per word − 15.59. Aim for about grade 6 to 8.',
      'Read your draft aloud and fix every place you stumble. Be gentle with your gums, and stop if you have pain or lasting bleeding.',
    ],
    words: [
      { term: 'plain language', means: 'words and sentences a reader understands the first time' },
      { term: 'reading level', means: 'the school grade at which a text is easy to read' },
      { term: 'Flesch-Kincaid', means: 'a formula that estimates reading grade level' },
      { term: 'white space', means: 'empty room on a page that makes it easier to read' },
      { term: 'draft', means: 'a first version, written to be improved' },
    ],
    homework: {
      deed: 'Start your 14-day log and write a handout draft',
      how: '1. Begin your habit tonight and fill in your log the moment you finish, every day. 2. Write a one-page handout draft for your helper: a heading that says what to do, a short reason, 3 to 5 numbered steps and one thing to try. 3. Use 12 point or larger type and leave white space. 4. Read it aloud and fix every stumble. 5. Keep the draft and the log.',
      link: 'https://www.mouthhealthy.org',
    },
  },
  {
    id: 'dh202-15',
    title: 'Your project: recheck, teach back, improve',
    minutes: 13,
    goals: [
      'Recheck your score with the same method and read the change',
      'Report results honestly, including what limits them',
      'Test the handout with teach-back and revise it',
    ],
    steps: [
      {
        say: 'Day 14. You have a log and a draft. Now you check your own work the way a clinician does: with numbers, and without wishful thinking.',
        board: {
          title: 'DH 202 · Lesson 15: Check and improve',
          lines: [
            'The day 14 recheck',
            'Reading the numbers honestly',
            'Teach-back with your helper',
            'One improvement at a time',
          ],
        },
      },
      {
        say: 'The recheck must copy the baseline exactly. A different method gives a different number, and the two cannot be compared.',
        board: {
          title: 'The day 14 recheck',
          lines: [
            'The same 10 teeth and four surfaces',
            'The same tablet, the same steps',
            'The same light and about the same time of day',
            'Look again when unsure, and score honestly',
          ],
        },
      },
      { say: 'The method matters more than the result. Change the light, the teeth, or how hard you look, and you are comparing two different things.' },
      {
        say: 'Then do the arithmetic. Keep the two kinds of change apart, so you can say exactly what happened.',
        board: {
          title: 'Reading the numbers',
          lines: [
            'Log: days done ÷ 14 × 100',
            'Change in points: first score − second score',
            'Relative change: points ÷ first score × 100',
            'Example: 45% to 30% is 15 points, or 33% lower',
          ],
        },
      },
      { say: 'Now the honest part. One person, two scores and two weeks is a tiny sample. It tells you what happened to you, not what works for everyone.' },
      { say: 'If your score did not fall, you still learned something. Maybe the tool did not fit, or days were missed. Report that, change one thing and try again.' },
      { say: 'Read your log like a coach. Which days did you skip, and what was going on? That is what you would ask a patient, and now you ask yourself.' },
      {
        say: 'Next, test the handout on your helper. This is called teach-back, and it tests the page, not the person.',
        board: {
          title: 'Teach-back with your helper',
          lines: [
            'Hand over the page and say nothing',
            'Ask: "Show me how you would do it"',
            'Watch where they get stuck',
            'Do not defend the page; fix it',
            'Ask: "What was unclear?"',
          ],
        },
      },
      { say: 'If your helper cannot follow a step, the handout is the problem. That is good news: a page is easy to fix, and you found out early.' },
      { say: 'Choose one improvement for the handout and one for your habit plan. One each. Change too much at once and you will not know what helped.' },
      { say: 'A real clinic does this at every visit: check the results, ask what got in the way, adjust. You are practicing that loop on your own mouth.' },
      { say: 'Write the result as a sentence with numbers: "My score went from 45 to 28 percent, and I did the habit 12 nights of 14." Then say what it means.' },
      { say: 'Do not oversell it. "It went down" is true. "The habit works" is a bigger claim, and two weeks on one person cannot carry it.' },
      {
        check: {
          ask: 'Your recheck score is lower, but you used a brighter lamp than at baseline. What do you say?',
          replies: [
            'It proves the habit works',
            'Report it, say the light was different, and say the result is less certain',
            'Hide the difference',
            'Throw the score away and say nothing',
          ],
          right: 1,
          why: 'Honest reporting means saying what changed in the method. A different light can change what you see, so the comparison is weaker, and you say so.',
        },
      },
      {
        check: {
          ask: 'During teach-back your helper skips step 3 every time. What does that most likely mean?',
          replies: [
            'The helper is careless',
            'The helper does not care about teeth',
            'Step 3 is unclear or hidden on the page; rewrite it',
            'Nothing; helpers always skip steps',
          ],
          right: 2,
          why: 'Teach-back tests the handout. A step skipped by a willing helper is usually unclear or easy to miss, so you rewrite or move it.',
        },
      },
      {
        lab: {
          title: 'Compare two sessions on the typodont',
          at: 0,
          intro: 'Come to the demonstration table. Linh stained the typodont two weeks apart, and you will compare the two sessions like a case file.',
          steps: [
            {
              do: 'Read week 1: 54 of 112 surfaces stained',
              ask: 'What is the week 1 plaque score?',
              replies: ['54 percent', 'About 48 percent', 'About 21 percent'],
              right: 1,
              why: '54 ÷ 112 = 0.482, so about 48 percent. The total of 112 surfaces matters as much as the count.',
            },
            {
              do: 'Read week 2: 28 of 112 surfaces stained',
              ask: 'What is the week 2 plaque score?',
              replies: ['28 percent', '40 percent', '25 percent'],
              right: 2,
              why: '28 ÷ 112 = 0.25, which is 25 percent.',
            },
            {
              do: 'Compare the two scores',
              ask: 'About how many percentage points did the score fall?',
              replies: ['About 23 points', 'About 48 points', 'About 25 points'],
              right: 0,
              why: 'About 48 minus 25 is 23 percentage points. Always subtract the second score from the first.',
            },
            {
              do: 'Check that the lamp, teeth and stain were the same',
              see: 'Linh confirms the same lamp, the same teeth and the same stain. She writes "same method" on the sheet, so the comparison is fair.',
            },
          ],
          record: 'In your own words: why must the recheck use the same teeth, light and steps as the baseline?',
          after: 'Same method, honest arithmetic. That is the difference between a number and a guess.',
        },
      },
      {
        solve: {
          title: 'The log in percent',
          prompt: 'You did your habit on 11 of the 14 nights. What percent of nights is that? Round to one decimal.',
          answer: 78.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Divide the nights done by the nights in the project.',
            '11 ÷ 14 = 0.786. Multiply by 100.',
          ],
          solution: '11 ÷ 14 = 0.7857, which is 78.6 percent.',
          after: '78.6 percent. About four nights in five is a strong run for a new habit.',
        },
      },
      {
        solve: {
          title: 'Relative change',
          prompt: 'Your plaque score went from 45 percent to 27 percent. By what percent of the first score did it fall?',
          answer: 40,
          unit: '%',
          hints: [
            'The drop is 45 minus 27 percentage points.',
            '18 points ÷ 45, times 100.',
          ],
          solution: '45 − 27 = 18 points. 18 ÷ 45 = 0.4, so 40 percent lower.',
          after: '40 percent lower: 18 points. You can say it both ways, as long as you say which.',
        },
      },
      {
        note: {
          prompt: 'Write what your log and teach-back showed you, and the one change you will make to the habit and the one to the handout.',
          example: 'I skipped two nights when I got home late. My brother missed step 3. I will move the brush to my bag, and put step 3 in bold.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The recheck copies the baseline: the same 10 teeth, surfaces, tablet, light and steps. Method matters more than the result.',
      'Report the log as a percent of days, the plaque change in percentage points, and the relative change as a percent of the first score.',
      'One person over two weeks shows what happened to you, not what works for everyone. A flat result is still data.',
      'Teach-back tests the handout. Fix what the helper cannot follow, and change one thing at a time.',
    ],
    words: [
      { term: 'recheck', means: 'scoring again with the same method to see what changed' },
      { term: 'percentage points', means: 'the plain difference between two percentages' },
      { term: 'relative change', means: 'the change as a percent of the starting number' },
      { term: 'teach-back', means: 'asking someone to show or say it back to test your teaching' },
      { term: 'sample', means: 'the group or number of cases you measured' },
    ],
    homework: {
      deed: 'Recheck your score, do a teach-back and revise',
      how: '1. After 14 days, repeat your baseline method exactly: the same 10 teeth, tablet, light and steps. 2. Work out the new percent, the change in points and the relative change, and the percent of nights in your log. 3. Give your helper the handout, say nothing, and ask them to show you what to do. Note where they get stuck. 4. Revise one thing on the handout and one in your habit plan. 5. Save the numbers and both versions.',
    },
  },
  {
    id: 'dh202-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Put your case file on one page that a stranger can read in two minutes',
      'Describe the project on a résumé and in an interview',
      'Name the real steps toward a career in dental hygiene',
    ],
    steps: [
      {
        say: 'You did the work. Now make it something another person can read in two minutes and remember. That turns homework into a portfolio piece.',
        board: {
          title: 'DH 202 · Lesson 16: Finish and show it',
          lines: [
            'The one-page case file',
            'A résumé line',
            'An interview answer',
            'What to learn and do next',
          ],
        },
      },
      {
        say: 'One page, in this order. A reader should see the question and the numbers before a word of explanation.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Title, the question and the date',
            'Baseline and method (same teeth, same steps)',
            'The habit and the log: nights done out of 14',
            'Result in numbers: before, after, change',
            'What I learned and what I would change',
          ],
        },
      },
      { say: 'Put the numbers near the top. Baseline, result and change tell the story at a glance. The rest of the page explains and invites questions.' },
      { say: 'Keep it honest. Use your real numbers, say what limits them, and never claim you cured or treated anything. Modest and honest beats impressive.' },
      { say: 'Attach the handout, the log and the baseline sheet. Remove names and anything private. Say "a family member" instead of your helper\'s name.' },
      { say: 'Keep it where you can find it, as a folder or a PDF you can send. If you apply to a dental program or a job, mention it or bring it.' },
      {
        say: 'On a résumé the project is one or two lines. Build each from the same three pieces.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Designed, Tracked, Taught, Wrote',
            'Say what you did and for how long',
            'Give one real number of your own',
            'Example: Tracked a 14-day home-care plan; self-scored',
            'plaque fell from 45% to 28%; wrote a teach-back handout',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Taught people about teeth',
            'Tracked a 14-day home-care plan and wrote a one-page handout tested with teach-back',
            'Dental expert',
            'Cured gum disease at home',
          ],
          right: 1,
          why: 'It starts with a verb, says what and how long, and names what was made. The others are vague or claim something you cannot honestly claim.',
        },
      },
      { say: 'In an interview someone will say, "Tell me about a time you taught someone something." Your case file is a ready answer, if you tell it in order.' },
      {
        say: 'A simple order is called STAR. Practice it until it sounds like talking, not reciting.',
        board: {
          title: 'STAR',
          lines: [
            'Situation: the setting, in one sentence',
            'Task: what you needed to do',
            'Action: what you did, step by step',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      { say: 'Keep it under two minutes. Say "I" for what you did, give numbers, and end with what you would change. Interviewers remember people who learn.' },
      {
        check: {
          ask: 'In an interview, your plaque score did not fall at all. What do you do?',
          replies: [
            'Leave the project off the résumé',
            'Change the number so it looks better',
            'Tell it as it was: what you measured, what got in the way, and what you changed',
            'Blame the disclosing tablets',
          ],
          right: 2,
          why: 'A flat result honestly explained shows the habits an employer wants: careful measuring, honesty and learning. A changed number would end the interview.',
        },
      },
      { say: 'Now the road ahead. In the U.S., hygienists graduate from an accredited program, pass a national exam and a clinical exam, and get a state license.' },
      { say: 'Look for CODA, the Commission on Dental Accreditation, on a program\'s page. State boards generally expect graduates of accredited programs.' },
      { say: 'Real steps this year: ask a local office to let you shadow a hygienist, take a CPR course, and read the prerequisites of nearby programs.' },
      {
        code: {
          title: 'Write your interview answer',
          kind: 'write',
          prompt: 'Write your STAR answer to "Tell me about a time you taught someone something," in 60 to 140 words, using your project. Give real or invented numbers, and say what you would change.',
          starter: 'In my dental hygiene class,',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Four to twelve sentences', sentences: [4, 12] },
            { name: 'Gives numbers', uses: '\\d', flags: 'i' },
            { name: 'Says "I" for what you did', uses: '\\bI\\b' },
            { name: 'Says what you learned or would change', uses: 'learn|next time|change|differently', flags: 'i' },
            { name: 'Makes no cure claim', lacks: '\\bcure|guarantee', flags: 'i' },
          ],
          hints: [
            'Situation and task first, then what you did, then the numbers.',
            'End with what you learned or would change next time.',
          ],
          solution: 'In my dental hygiene class I wanted to see whether a small habit changes plaque. My task was to clean between my teeth every night for 14 days. I scored plaque on the same 10 teeth with disclosing tablets and kept a daily log. My score fell from 45 percent to 28 percent, and I did the habit on 12 of 14 nights. I also wrote a one-page handout and had my sister teach it back, which showed me one step was unclear. Next time I would test the handout on two people.',
          review: 'Look for the four STAR parts in order, real numbers, "I" statements, honest limits and a lesson learned.',
          after: 'That is a clear, honest answer an interviewer could remember.',
        },
      },
      {
        note: {
          prompt: 'Write the next three things you will do toward a career in dental hygiene, each with a date.',
          example: 'By June: email two offices about shadowing. By July: sign up for a CPR course. By fall: read the prerequisites for two programs.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Put the case file on one page: question, baseline and method, the log, the result in numbers, and what you learned and would change.',
      'A résumé line starts with a verb, says what and for how long, and gives one real number of your own.',
      'Tell the project in STAR order, under two minutes. Honest limits and a lesson learned are strengths, never a cure claim.',
      'To practice, graduate from an accredited (CODA) program, pass the national and clinical exams, and earn a state license. Check your state board.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your work that you can show others' },
      { term: 'STAR', means: 'situation, task, action, result: an order for telling a story' },
      { term: 'CODA', means: 'the Commission on Dental Accreditation, which accredits programs' },
      { term: 'licensure', means: 'the state permission needed to practice as a hygienist' },
      { term: 'shadowing', means: 'watching a professional at work to learn the job' },
    ],
    homework: {
      deed: 'Finish your one-page case file and write your résumé line',
      how: '1. Make your one-page summary: question, baseline and method, the log, the result in numbers, what you learned. 2. Attach the handout and the log, with names removed. 3. Write one résumé line and your STAR interview answer, and say it aloud twice. 4. Write your next three steps toward a career, each with a date. 5. Save everything in one folder as a PDF and a notes page.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient has red, puffy, bleeding gums, pockets of 3 mm and no bone loss on X-rays. After a good cleaning and better home care, what is expected?',
    replies: [
      'The gums will probably return to health',
      'The lost bone will regrow in a few weeks',
      'The condition will always become periodontitis',
      'Nothing will change without surgery',
    ],
    right: 0,
    why: 'Gingivitis has no bone loss and is reversible when plaque is removed. It does not always progress. Bone lost in periodontitis does not regrow on its own.',
  },
  {
    ask: 'Which best describes calculus?',
    replies: [
      'Soft plaque that brushing removes',
      'Plaque that has hardened with minerals from saliva',
      'Food that is stuck between teeth',
      'Enamel stain from coffee',
    ],
    right: 1,
    why: 'Calculus is mineralized plaque. Because it is hard and rough, it must be removed with instruments, and it holds more plaque.',
  },
  {
    ask: 'At one site the probe reads 3 mm and the gum margin is 2 mm below the CEJ. What is the clinical attachment loss?',
    replies: ['1 mm', '3 mm', '5 mm', '6 mm'],
    right: 2,
    why: 'CAL = probing depth + recession = 3 + 2 = 5 mm. The shallow-looking pocket hides real loss of support.',
  },
  {
    ask: 'A healthy mouth is probed. Which finding is expected?',
    replies: [
      'Depths of 6 mm with bleeding',
      'Depths of 5 mm with no bleeding',
      'Depths of 4 to 5 mm, with the gum above the CEJ',
      'Depths of 1 to 3 mm with no bleeding',
    ],
    right: 3,
    why: 'Healthy sulci measure about 1 to 3 mm and do not bleed. Deeper pockets or bleeding are signs of disease or inflammation.',
  },
  {
    ask: 'A five-year-old brushes with fluoride toothpaste. What amount should the parent put on the brush?',
    replies: [
      'A full line along the bristles',
      'A pea-sized amount, and the child spits it out',
      'No toothpaste until age eight',
      'A smear the size of a grain of rice, swallowed',
    ],
    right: 1,
    why: 'For ages 3 to 6 the ADA says a pea-sized amount, and the child should spit it out. The rice-grain smear is for children under 3.',
  },
  {
    ask: 'Which is the main way fluoride protects teeth?',
    replies: [
      'It kills all the bacteria in the mouth',
      'It replaces the pulp with harder tissue',
      'It makes enamel more resistant to acid and helps repair early damage',
      'It dissolves calculus',
    ],
    right: 2,
    why: 'Fluoride works at the tooth surface: it joins enamel crystals so they resist acid, and it helps minerals return to early damage. It does not remove calculus.',
  },
  {
    ask: 'Which tooth is the best candidate for a sealant?',
    replies: [
      'A new permanent molar with deep grooves and no decay',
      'A baby front tooth that is loose',
      'A molar with a large cavity',
      'A canine with a worn tip',
    ],
    right: 0,
    why: 'Sealants close the deep pits and grooves of back teeth before decay starts. A cavity needs a filling instead, and front teeth have no deep chewing grooves.',
  },
  {
    ask: 'During a sealant, saliva wets the etched tooth. What should you do?',
    replies: [
      'Apply the sealant and cure it',
      'Rinse with fluoride and continue',
      'Tell the patient to swallow and carry on',
      'Re-isolate, rinse and dry, and etch the tooth again',
    ],
    right: 3,
    why: 'The sealant bonds only to clean, dry, etched enamel. Saliva spoils the etch, so re-isolate, rinse and dry, and etch again.',
  },
  {
    ask: 'A patient sips a sugary soda slowly for three hours. Why is this worse for the teeth than drinking it quickly with lunch?',
    replies: [
      'The soda has more sugar when sipped',
      'Sipping keeps the teeth under acid attack, so saliva never gets time to repair',
      'Drinking with lunch removes all the sugar',
      'Sipping only harms the gums',
    ],
    right: 1,
    why: 'Each exposure to sugar makes plaque acid, and saliva needs time to neutralize it and return minerals. Constant sipping gives it none, so frequency matters more than amount.',
  },
  {
    ask: 'A patient with stiff hands says flossing is impossible. Which approach fits best?',
    replies: [
      'Tell them gum disease is their own fault',
      'Skip cleaning between teeth',
      'Offer a floss holder or a sized interdental brush, and have them show you',
      'Switch them to mouthwash only',
    ],
    right: 2,
    why: 'Match the tool to the patient and check with teach-back. Mouthwash does not replace cleaning between the teeth, and blame makes people disengage.',
  },
  {
    ask: 'At one site the probing depth is 5 mm, but the swollen gum margin sits 2 mm ABOVE the CEJ. What is the clinical attachment loss?',
    replies: ['7 mm', '3 mm', '5 mm', '2 mm'],
    right: 1,
    why: 'When the margin is above the CEJ, subtract: 5 − 2 = 3 mm. Swollen gum makes the pocket look deeper than the true loss. Adding gives 7 mm, which is the receded case.',
  },
  {
    ask: 'You call six numbers and your assistant reads back a different number for one site. What is the best response?',
    replies: [
      'Let it stand, since it is only a millimeter off',
      'Change your number to match hers',
      'Chart the average of the two',
      'Probe that site again and correct the chart',
    ],
    right: 3,
    why: 'A mismatch is settled by measuring again. Matching, averaging or ignoring it puts an unchecked number into a legal record.',
  },
  {
    ask: 'A patient has 31 teeth. After disclosing, you mark plaque on 62 surfaces. What is the plaque control record score?',
    replies: ['50%', '62%', '25%', '31%'],
    right: 0,
    why: 'Surfaces examined are 31 × 4 = 124. Then 62 ÷ 124 = 0.5, which is 50 percent. Using the wrong total changes the score.',
  },
  {
    ask: 'An adult has dry mouth from medicines, three new cavities this year and sips juice all day. What is the best response from the hygienist?',
    replies: [
      'Lower risk: keep the usual yearly visit',
      'Prescribe a stronger toothpaste yourself',
      'Flag higher cavity risk to the dentist, and plan more fluoride, sipping advice and shorter recare',
      'Skip fluoride because of the dry mouth',
    ],
    right: 2,
    why: 'Dry mouth, new decay and constant sugar make a pattern of higher risk. The hygienist flags it and teaches. The dentist decides on prescriptions and recare.',
  },
  {
    ask: 'A patient says, "I am just too busy to floss at night." Which reply is a reflection?',
    replies: [
      '"You must find the time."',
      '"Evenings are packed, and you would like something that fits."',
      '"Everybody is busy."',
      '"What time do you go to bed?"',
    ],
    right: 1,
    why: 'A reflection says back what you heard, without fixing or arguing. It shows you listened and invites the patient to say more.',
  },
  {
    ask: 'Which chart entry stays within a hygienist\'s scope?',
    replies: [
      'Diagnosis: severe periodontitis',
      'Rx: 5,000 ppm toothpaste, use nightly',
      'Bleeding at 14 of 36 sites; deepest pocket 5 mm at #30; dentist to review',
      'Patient has gum disease and must have surgery',
    ],
    right: 2,
    why: 'You record findings with numbers and refer them to the dentist. Diagnosing, prescribing and recommending surgery belong to the dentist.',
  },
  {
    ask: 'How often does the CDC advise running a biological (spore) test on a sterilizer?',
    replies: [
      'At least weekly, and with every load that holds an implant',
      'Once a year at inspection',
      'Only when a pouch looks wet',
      'After every single patient',
    ],
    right: 0,
    why: 'Weekly spore testing, and testing each implant load, proves the sterilizer kills the toughest germs. A positive test means stop using it and tell the dentist.',
  },
  {
    ask: 'Which opening line makes the best referral to a periodontist?',
    replies: [
      'Please see this patient.',
      'This patient is difficult and does not floss.',
      'Hello, Dr. Lee. A patient of mine needs more care.',
      'Ms. Brandt, 52: six sites still 6 to 7 mm and bleeding after SRP; routine referral.',
    ],
    right: 3,
    why: 'A good referral says who, what you found in numbers, and how urgent, so it can be read in a minute. The others give no usable facts.',
  },
  {
    ask: 'At a school sealant day, which child do you attend to first?',
    replies: [
      'A child with healthy molars and a signed consent form',
      'A child with a swollen face and fever',
      'A child with visible decay and no pain',
      'The child who is eager to go first',
    ],
    right: 1,
    why: 'Swelling with fever may be a serious infection, so urgent problems go first, with the nurse and parents told at once and a dentist visit arranged that day.',
  },
  {
    ask: 'Your project\'s day 14 recheck shows the plaque score is unchanged. What is the honest way to report it?',
    replies: [
      'Report both scores, say it did not change, and note what may have got in the way and what you would change',
      'Adjust the baseline so it shows an improvement',
      'Leave the project off your résumé',
      'Repeat until the score is better and report only that one',
    ],
    right: 0,
    why: 'A flat result honestly explained is still a good case file. It shows careful measuring and learning. Changing numbers or hiding results is the one thing that would hurt you.',
  },
];
