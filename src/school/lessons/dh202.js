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
];
