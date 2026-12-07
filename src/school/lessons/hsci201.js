// HSCI 201 — Pathophysiology. Professor Folasade Adeyemi, the Skeleton Room in
// the Hall of Anatomy at Heartsease (stations: 0 the demonstration table,
// 1 the skeleton, 2 the organ models; Odalys the teaching assistant). How
// disease changes normal function: cell injury, inflammation and healing;
// cancer and genetic disorders; heart and lung disease; diabetes, kidney and
// neurologic disease — always from mechanism to sign. American usage; numbers
// are the ones in common U.S. teaching today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hsci201-1',
    title: 'Cell injury, inflammation and healing',
    minutes: 13,
    goals: [
      'Tell reversible cell injury from cell death, and necrosis from apoptosis',
      'Explain each sign of inflammation by what is happening in the tissue',
      'Describe the phases of wound healing and what slows them',
    ],
    steps: [
      {
        say: 'Welcome to HSCI 201. In the emergency room I learned one rule: every sign has a reason. Today you learn the reasons behind injury and swelling.',
        board: {
          title: 'HSCI 201 · Lesson 1: Injury, inflammation, healing',
          lines: [
            'Cells adapt, then get hurt, then recover or die',
            'Inflammation: the body’s first response',
            'Healing: clot, clean-up, rebuild, remodel',
            'Always ask: what mechanism causes this sign?',
          ],
        },
      },
      { say: 'Pathophysiology means how normal function goes wrong. You already know normal from anatomy and physiology. Now we watch it break.' },
      {
        say: 'A cell under stress first tries to adapt. It changes its size or number to cope. Most adaptations are reversible.',
        board: {
          title: 'How cells adapt',
          lines: [
            'Hypertrophy: cells get bigger (a weightlifter, or a heart',
            '  pushing against high blood pressure)',
            'Hyperplasia: more cells (a callus, the lining of the womb)',
            'Atrophy: cells shrink from disuse (a limb in a cast)',
          ],
        },
      },
      { say: 'Push a cell past what it can adapt to and it is injured. The most common cause is too little oxygen. Others: germs, toxins, heat, trauma.' },
      {
        say: 'Here is what a lack of oxygen does. No oxygen means little ATP. Without ATP the sodium pumps stall, sodium floods in and water follows.',
        board: {
          title: 'Injury without oxygen',
          lines: [
            'Oxygen falls → ATP falls → sodium pumps stall',
            'Sodium and water rush in → the cell swells',
            'Restore oxygen soon enough: it recovers (reversible)',
            'Too long: membranes break, enzymes leak (necrosis)',
          ],
        },
      },
      {
        check: {
          ask: 'A clot blocks a heart artery. Doctors reopen it within the hour, and the heart cells swollen with water return to normal. This injury was:',
          replies: ['Irreversible, because the cells swelled', 'Reversible, because oxygen came back in time', 'Apoptosis, because the cells were removed'],
          right: 1,
          why: 'Swelling is an early, reversible sign. If oxygen returns before the membranes break, the cell recovers. Too late and it dies by necrosis.',
        },
      },
      { say: 'Cells die in two ways. Necrosis is messy: the cell bursts and spills its contents, so the neighbors notice, and inflammation follows.' },
      { say: 'Apoptosis is orderly, planned cell suicide. It shapes an embryo’s fingers and removes cells with damaged DNA. It causes no inflammation.' },
      { say: 'Necrosis is why a heart attack shows up in blood tests. Dying heart cells spill troponin, a protein, into the blood.' },
      {
        say: 'Now inflammation. It is the body’s defense against injury or germs. It is the same story whether the cause is a sprain or a splinter.',
        board: {
          title: 'The signs of inflammation',
          lines: [
            'Redness (rubor) and heat (calor)',
            'Swelling (tumor)',
            'Pain (dolor)',
            'Loss of function',
            'Each sign has a mechanism, and you can name it',
          ],
        },
      },
      { say: 'Injured tissue releases histamine and other signals. Small vessels widen, so more blood arrives. That is the redness and the heat.' },
      { say: 'The vessel walls loosen too. Fluid and white cells leak out: swelling. Swelling and the chemicals irritate nerves: pain. Together they limit function.' },
      {
        lab: {
          title: 'A sprained ankle, joint by joint',
          at: 1,
          intro: 'Come over to the skeleton. Odalys has put a wrap on its ankle. We will reason through a sprain, sign by sign.',
          steps: [
            {
              do: 'Find the ligaments on the outer ankle',
              see: 'Bands of tough tissue join the fibula to the foot bones. In a sprain, a twist overstretches or tears them, and small vessels bleed into the tissue.',
            },
            {
              do: 'Imagine the ankle an hour later',
              ask: 'It is red, warm and puffy. What is making it red and warm?',
              replies: ['Widened vessels bringing extra blood', 'Bone growing under the skin', 'Germs multiplying in the joint'],
              right: 0,
              why: 'Chemicals released by injured tissue widen the small vessels. More blood flows in, which looks red and feels warm. No germs are needed for inflammation.',
            },
            {
              do: 'Press gently on the swollen area',
              see: 'It feels tight, puffy and warm. Fluid has leaked out of the loosened vessels into the space between cells.',
            },
            {
              do: 'Ask why rest, ice and a wrap help',
              ask: 'What does cold and compression mainly slow down?',
              replies: ['The leak of fluid into the tissue', 'The growth of new bone', 'The release of troponin'],
              right: 0,
              why: 'Cold narrows vessels and compression squeezes the space, so less fluid leaks out. The inflammation still does its work, but there is less swelling and pain.',
            },
          ],
          record: 'In your own words: how would you explain the swelling of a sprain to a friend who thinks it is just bruising?',
          after: 'You went from the sign to the mechanism and back again. That is what this whole course asks of you.',
        },
      },
      { say: 'Cells arrive in order. Neutrophils come first, within hours, and eat germs. Pus is mostly dead neutrophils. Macrophages arrive next and clean up.' },
      { say: 'Chemical signals can also reach the brain and raise its temperature set point. That is a fever. You shiver as the body climbs to the new set point.' },
      {
        solve: {
          title: 'A fever in two scales',
          prompt: 'A patient’s temperature reads 102.2 °F. Convert it to degrees Celsius with C = (F − 32) × 5/9. Many clinicians call 38.0 °C or higher a fever.',
          answer: 39,
          tolerance: 0.1,
          unit: '°C',
          hints: ['First subtract 32 from the Fahrenheit reading.', '102.2 − 32 = 70.2. Now multiply by 5 and divide by 9.'],
          solution: '102.2 − 32 = 70.2. 70.2 × 5 = 351. 351 ÷ 9 = 39.0 °C. That is above 38.0 °C, so it is a fever.',
          after: 'You will convert temperatures all your working life. Check that the answer is sensible: 39 °C is a real fever.',
        },
      },
      {
        check: {
          ask: 'Two weeks after a cut, a wound is still red and weeping, and the area keeps getting worse. Inflammation that lasts this long is called:',
          replies: ['Acute, and it is normal', 'Apoptosis', 'Chronic, and it may block healing', 'Regeneration'],
          right: 2,
          why: 'Acute inflammation lasts hours to days and settles. Weeks of it is chronic: it keeps damaging tissue and often means infection or another cause needs treating.',
        },
      },
      {
        say: 'Healing follows four overlapping phases. Know them in order, and know roughly when each happens.',
        board: {
          title: 'The phases of healing',
          lines: [
            '1. Hemostasis: a clot forms in minutes',
            '2. Inflammation: days 1–4, clean-up cells arrive',
            '3. Proliferation: about days 3–21, granulation tissue',
            '   and new vessels; fibroblasts lay down collagen',
            '4. Remodeling: weeks to a year, the scar tightens',
          ],
        },
      },
      { say: 'Some tissues regenerate: skin, the gut lining, the liver. Others repair with scar. Heart muscle and nerves mostly scar, which cannot beat like muscle.' },
      { say: 'A scar is also weaker than the tissue it replaced. Skin reaches only about eighty percent of its original strength. That is why old wounds can reopen.' },
      { say: 'A wound with edges stitched together heals by primary intention. A gap that fills from the bottom up heals by secondary intention: slower, more scar.' },
      { say: 'What slows healing? Poor blood flow, diabetes, infection, smoking, poor nutrition, steroid drugs and age. Ask about every one.' },
      {
        explain: {
          ask: 'In your own words: why do the signs of inflammation appear, and why does the body do it at all?',
          look: ['vessels', 'blood', 'fluid', 'white cells', 'defense'],
          model: 'Injured tissue releases chemicals that widen vessels and loosen their walls. More blood brings redness and heat, leaking fluid brings swelling, and white cells arrive to kill germs and clear debris so healing can begin.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cells adapt to stress. Injury is reversible while membranes hold, and death by necrosis follows if the cause continues.',
      'Necrosis is messy and sets off inflammation. Apoptosis is orderly, planned cell death.',
      'Redness, heat, swelling and pain come from widened vessels, leaking fluid and irritated nerves.',
      'Healing runs from clot to inflammation to new tissue to a scar. Poor blood flow, diabetes, smoking and infection slow it.',
    ],
    words: [
      { term: 'necrosis', means: 'death of cells by injury, which spills their contents and causes inflammation' },
      { term: 'apoptosis', means: 'orderly, programmed cell death that does not cause inflammation' },
      { term: 'hypertrophy', means: 'growth in the size of cells' },
      { term: 'inflammation', means: 'the body’s response to injury or germs: redness, heat, swelling and pain' },
      { term: 'neutrophil', means: 'a white blood cell that arrives first at an injury and eats germs' },
      { term: 'granulation tissue', means: 'new tissue of tiny vessels and fibroblasts that fills a healing wound' },
      { term: 'primary intention', means: 'healing of a wound whose edges are brought together' },
    ],
    homework: {
      deed: 'Follow one real wound or bruise for a week',
      how: 'Pick a minor cut, scrape, bruise or sunburn of yours. Each day, write one line: color, swelling, pain from 0 to 10. Match each day to a healing phase from today. Note one thing you did that helped or slowed it. Do not do this on a wound that looks infected: that needs a clinician.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hsci201-2',
    title: 'Cancer and genetic disorders',
    minutes: 13,
    goals: [
      'Explain how mutations in growth-control genes lead to cancer',
      'Name and tell apart benign and malignant tumors, and give the common cancer types',
      'Predict the pattern of inheritance in dominant, recessive and X-linked disorders',
    ],
    steps: [
      {
        say: 'Welcome back. Today: two big ideas with one root, damage to genes. Cancer is damage that builds up in life. Genetic disease is damage passed on.',
        board: {
          title: 'HSCI 201 · Lesson 2: Cancer and genes',
          lines: [
            'Cancer: growth control breaks, cell by cell',
            'Benign or malignant; how cancers are named',
            'Genetic disorders: dominant, recessive, X-linked',
            'Chromosome errors, and genes plus environment',
          ],
        },
      },
      { say: 'A cell divides only when told to. Some genes press the gas pedal. Others are the brakes. Cancer starts when the gas sticks or the brakes fail.' },
      {
        say: 'A normal gas-pedal gene is a proto-oncogene. Stuck on, it is an oncogene. A brake gene is a tumor suppressor, like p53, which halts damaged cells.',
        board: {
          title: 'Gas and brakes',
          lines: [
            'Proto-oncogene = gas pedal, mutated: oncogene (stuck on)',
            'Tumor suppressor = brake (p53 stops damaged cells)',
            'One mutation is rarely enough; several pile up',
            'That is why cancer risk climbs with age',
          ],
        },
      },
      { say: 'What causes mutations? Chance, and carcinogens. Tobacco is the leading preventable cause of cancer in the U.S. Others: UV light, HPV, hepatitis B, C.' },
      {
        say: 'Not every tumor is cancer. A tumor is just a mass of new tissue. The key question is whether it stays put or invades.',
        board: {
          title: 'Benign or malignant',
          lines: [
            'Benign: slow, a smooth edge, stays where it started',
            'Malignant: fast, irregular, invades nearby tissue',
            'Metastasis: cells travel by blood or lymph to a new site',
            'Malignant tumors are what we call cancer',
          ],
        },
      },
      {
        say: 'Names tell the tissue. Carcinoma: epithelium (skin, lung, breast, colon). Sarcoma: bone, muscle, fat. Leukemia: blood. Lymphoma: lymph tissue.',
        board: {
          title: 'Naming cancers',
          lines: [
            'Carcinoma: epithelial tissue (lung, breast, colon, skin)',
            'Sarcoma: bone, muscle, fat, other connective tissue',
            'Leukemia: the blood and bone marrow',
            'Lymphoma: lymph nodes and lymph tissue',
            '-oma alone can fool you: melanoma is malignant',
          ],
        },
      },
      {
        check: {
          ask: 'A biopsy shows a slow-growing, smooth-edged fatty lump called a lipoma that has not spread. This tumor is:',
          replies: ['Malignant, because it ends in -oma', 'A carcinoma of the skin', 'Metastatic', 'Benign, because it stays put and has a smooth edge'],
          right: 3,
          why: 'Benign tumors grow slowly, have smooth edges and stay local. The ending -oma means a growth, not necessarily cancer. Lipoma means a fatty growth.',
        },
      },
      { say: 'Doctors describe a cancer by grade and stage. Grade is how abnormal the cells look. Stage is how far it has spread, from I to IV.' },
      { say: 'The TNM system builds the stage from three facts: the size of the Tumor, whether it reached the lymph Nodes, and whether it has Metastasized.' },
      { say: 'Signs depend on where the tumor sits: a lump, bleeding, a cough that stays, a change in a mole. Many also cause weight loss and deep tiredness.' },
      { say: 'Screening looks for cancer before signs appear: mammograms, colonoscopy, Pap and HPV tests. Ages and schedules change, so check current guidelines.' },
      { say: 'Treatment: surgery, radiation, chemotherapy, targeted drugs, immunotherapy. Chemotherapy hits fast-dividing cells, so hair, gut and marrow suffer.' },
      {
        say: 'Now genes. You have 23 pairs of chromosomes, so two copies of most genes. What happens depends on whether one bad copy is enough.',
        board: {
          title: 'Patterns of inheritance',
          lines: [
            'Dominant: one bad copy is enough (Huntington disease)',
            'Recessive: two bad copies needed (cystic fibrosis,',
            '  sickle cell disease); one copy makes a healthy carrier',
            'X-linked recessive: gene on the X (hemophilia A)',
            'Boys have one X, so they are affected far more often',
          ],
        },
      },
      {
        lab: {
          title: 'Two carriers and two coins',
          at: 0,
          intro: 'Come to the demonstration table. Odalys will play two parents who are both carriers of cystic fibrosis, and you will play chance.',
          steps: [
            {
              do: 'Read the parents’ genes',
              see: 'Each parent has one normal copy (N) and one disease copy (c). They are healthy carriers. Each egg or sperm gets one of the two copies, like a coin flip.',
            },
            {
              do: 'Flip two coins: heads N, tails c',
              see: 'You flip forty pairs. About ten show two tails, about twenty show one of each, and about ten show two heads. Your real count wobbles, but it lands near that.',
            },
            {
              do: 'Read the two-tails pairs',
              ask: 'A child gets two tails (cc). What is that child’s condition?',
              replies: ['A healthy carrier', 'Affected with cystic fibrosis', 'Unaffected and not a carrier'],
              right: 1,
              why: 'Two disease copies means no working copy, so the child has the disease. A recessive disorder needs both copies to be changed.',
            },
            {
              do: 'Read the one-of-each pairs',
              ask: 'About how many of every four children are healthy carriers like their parents?',
              replies: ['One', 'Two', 'Four'],
              right: 1,
              why: 'Of four pairs, about one is NN, two are Nc and one is cc. So half are carriers. Chance restarts for every child: a family can have two affected children in a row.',
            },
          ],
          record: 'In your own words: why can two healthy parents have a child with a recessive disease?',
          after: 'That 1-in-4 is one of the most useful numbers in genetics. Genetic counselors explain it to families every day.',
        },
      },
      {
        solve: {
          title: 'A parent with Huntington disease',
          prompt: 'Huntington disease is dominant. A man has one copy of the changed gene. His wife has none. What is the percent chance that a child inherits the changed copy?',
          answer: 50,
          unit: '%',
          hints: ['He passes on one of his two copies, chosen by chance.', 'One copy is changed and one is normal. What fraction of the time is the changed one passed on?'],
          solution: 'He has two copies: one changed, one normal. A child gets one of them with equal chance, so 1 in 2, or 50%. His wife can only give normal copies.',
          after: 'Each child is its own coin flip, no matter what happened to the others.',
        },
      },
      { say: 'Some disease is a count, not a gene. Down syndrome is trisomy 21: three copies of chromosome 21, usually from an error in making an egg or sperm.' },
      { say: 'Most common diseases are multifactorial: genes plus environment. Heart disease, type 2 diabetes and many cancers load the dice but do not decide.' },
      { say: 'The ideas meet in inherited cancer risk. A BRCA1 or BRCA2 mutation raises the lifetime risk of breast and ovarian cancer: a first hit in every cell.' },
      {
        check: {
          ask: 'Hemophilia A is X-linked recessive. A carrier mother and an unaffected father have a son. What is true about his chance?',
          replies: ['He has about a 1 in 2 chance of being affected', 'He cannot be affected, only daughters can', 'He has a 1 in 4 chance, as with any recessive disease'],
          right: 0,
          why: 'A son gets his only X from his mother. She passes either her normal X or the changed one, so about half of sons are affected. With one X, a son has no second copy to cover.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how does a cell become cancer, using the words gas, brakes and mutation?',
          example: 'A cell with a stuck gas pedal (oncogene) and a broken brake (tumor suppressor) keeps dividing, and it may invade and spread.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cancer arises when mutations stick the gas (oncogenes) or break the brakes (tumor suppressors). Several hits are usually needed.',
      'Benign tumors stay put. Malignant tumors invade and metastasize. Carcinoma, sarcoma, leukemia and lymphoma name the tissue.',
      'Dominant needs one changed copy, recessive needs two, and X-linked mostly affects boys. Two carriers have a 1-in-4 chance of an affected child.',
      'Some disorders are an extra chromosome (trisomy 21), and many diseases come from genes plus environment.',
    ],
    words: [
      { term: 'oncogene', means: 'a mutated growth-promoting gene stuck in the “on” position' },
      { term: 'tumor suppressor', means: 'a gene that brakes cell division or removes damaged cells' },
      { term: 'metastasis', means: 'spread of cancer cells to a distant part of the body' },
      { term: 'carcinoma', means: 'cancer of epithelial tissue such as skin, lung, breast or colon' },
      { term: 'carrier', means: 'a healthy person with one changed copy of a recessive gene' },
      { term: 'trisomy', means: 'three copies of a chromosome instead of two' },
      { term: 'multifactorial', means: 'caused by genes and environment together' },
    ],
    homework: {
      deed: 'Draw your family’s health tree, three generations',
      how: 'On paper, draw a family tree of you, your parents and grandparents. Under each person, note any heart disease, diabetes, cancer (and type) or other condition and the age it began, if you know. Ask a relative to fill gaps. Bring it to your next checkup.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hsci201-3',
    title: 'Cardiovascular and respiratory disease',
    minutes: 14,
    goals: [
      'Explain how atherosclerosis leads to angina, heart attack and stroke',
      'Tell left-sided from right-sided heart failure by their signs',
      'Separate obstructive from restrictive lung disease and name the common conditions',
    ],
    steps: [
      {
        say: 'Heart and lung disease were among the biggest killers I met in the ER. Today you learn them by mechanism, so every sign makes sense.',
        board: {
          title: 'HSCI 201 · Lesson 3: Heart and lungs',
          lines: [
            'Atherosclerosis: the engine of heart attack and stroke',
            'High blood pressure and heart failure',
            'Obstructive and restrictive lung disease',
            'Sign, then mechanism, then what to watch for',
          ],
        },
      },
      { say: 'Start with the vessel wall. When its inner lining, the endothelium, is damaged, cholesterol carried in LDL seeps into the wall.' },
      {
        say: 'White cells swallow the cholesterol and turn into foam cells. A fatty plaque builds with a cap of scar tissue. This is atherosclerosis.',
        board: {
          title: 'Atherosclerosis',
          lines: [
            'Damage to the lining, LDL cholesterol enters the wall',
            'Foam cells form; a plaque grows, the channel narrows',
            'Risks: high LDL, smoking, high blood pressure, diabetes,',
            '  age, family history',
            'It builds quietly for years',
          ],
        },
      },
      { say: 'A narrowed artery can still carry enough blood at rest. Walk uphill and the heart wants more than the artery can bring. That mismatch is ischemia.' },
      { say: 'Ischemia of the heart causes angina: pressure in the chest that comes with effort and eases with rest. The muscle is hurt but not dead.' },
      {
        say: 'Now the dangerous event. A plaque cracks. Platelets clot on the crack and the artery shuts. That is a heart attack, a myocardial infarction.',
        board: {
          title: 'Angina and heart attack',
          lines: [
            'Angina: effort, pressure, relief with rest, no cell death',
            'Heart attack: a clot blocks the artery; muscle dies',
            'Signs: pressure, pain to arm or jaw, sweat, nausea',
            'Blood test: troponin rises; time is muscle',
          ],
        },
      },
      {
        check: {
          ask: 'A man has chest pressure for 30 minutes at rest. It does not ease, and his troponin is high. Which is most likely?',
          replies: ['Stable angina', 'A muscle strain', 'Heart attack, with a blocked artery and dying muscle', 'Asthma'],
          right: 2,
          why: 'Angina eases within minutes of rest and does not kill cells, so troponin stays normal. Pressure that lasts with a high troponin means muscle is dying: a heart attack.',
        },
      },
      { say: 'The same process in an artery to the brain causes ischemic stroke. We come back to it next lesson.' },
      {
        say: 'Now blood pressure. High pressure makes the heart pump against a load, and it harms vessels everywhere. Know the 2017 U.S. categories.',
        board: {
          title: 'Blood pressure categories (adults)',
          lines: [
            'Normal: below 120 and below 80',
            'Elevated: 120–129 and below 80',
            'Stage 1 hypertension: 130–139 or 80–89',
            'Stage 2 hypertension: 140 or higher, or 90 or higher',
            'Above 180/120 with symptoms is an emergency',
          ],
        },
      },
      { say: 'Hypertension is called the silent killer because it usually has no signs. Over years it thickens the heart wall and damages kidneys, eyes and brain.' },
      { say: 'A heart that has worked against high pressure may stiffen, or may weaken and dilate. Either way, it can fail to keep up. That is heart failure.' },
      {
        lab: {
          title: 'Where does the blood back up?',
          at: 2,
          intro: 'Come to the organ models. Odalys has the heart model open. We will break each side in turn and see where blood backs up.',
          steps: [
            {
              do: 'Trace the path and find the left ventricle',
              see: 'Blood goes body, right atrium, right ventricle, lungs, left atrium, left ventricle, body. The left ventricle’s wall is the thickest, because it pumps to the whole body.',
            },
            {
              do: 'Imagine a weak left ventricle',
              ask: 'The left side cannot empty. Where does blood back up first?',
              replies: ['Into the veins of the legs', 'Into the veins of the lungs', 'Into the liver'],
              right: 1,
              why: 'The left side of the heart receives blood from the lungs. If it will not pump, blood piles up in the pulmonary veins and fluid leaks into the lungs.',
            },
            {
              do: 'Link it to the patient',
              ask: 'Which sign fits left-sided failure?',
              replies: ['Swollen ankles', 'Shortness of breath, worse lying flat', 'Swollen veins in the neck'],
              right: 1,
              why: 'Fluid in the lungs causes breathlessness, crackles and a cough, often worse lying flat. Ankle and neck-vein signs belong to the right side.',
            },
            {
              do: 'Now imagine a weak right ventricle',
              ask: 'Which pair of signs fits right-sided failure?',
              replies: ['Leg swelling and a swollen liver', 'Wheezing and a barrel chest', 'Crackles in both lungs'],
              right: 0,
              why: 'The right side of the heart receives blood from the body. If it fails, blood backs up into the veins: swollen ankles, bulging neck veins, a tender liver, weight gain from fluid.',
            },
          ],
          record: 'In your own words: why is the left heart tied to the lungs and the right heart to the legs?',
          after: 'Left failure often causes right failure later, since backed-up lungs make the right side work harder. Real patients usually show both.',
        },
      },
      {
        say: 'Doctors measure how well the heart pumps with ejection fraction: the share of blood in the left ventricle that is pushed out with each beat.',
        board: {
          title: 'Ejection fraction',
          lines: [
            'Stroke volume = end-diastolic − end-systolic volume',
            'EF = stroke volume ÷ end-diastolic volume × 100',
            'Normal is about 50% to 70%',
            '41% to 49%: mildly reduced',
            '40% or lower: heart failure with reduced EF',
          ],
        },
      },
      {
        solve: {
          title: 'Ejection fraction',
          prompt: 'An echocardiogram shows 140 mL in the left ventricle before a beat and 84 mL after it. What is the ejection fraction, in percent?',
          answer: 40,
          unit: '%',
          hints: ['Stroke volume is the volume before the beat minus the volume left after it.', '140 − 84 = 56 mL. Now divide by 140.'],
          solution: 'Stroke volume = 140 − 84 = 56 mL. EF = 56 ÷ 140 = 0.40, or 40%. That is at the line for reduced ejection fraction.',
          after: 'Notice the heart is never fully empty. Even a healthy heart ejects only about half to two-thirds of its blood.',
        },
      },
      { say: 'Now the lungs, in two families. In obstructive disease, air struggles to get out. In restrictive disease, the lungs struggle to expand.' },
      {
        say: 'Asthma: airways swell, make mucus and tighten, but it largely reverses. COPD: mostly smoking, not fully reversible. Pneumonia: fluid fills air sacs.',
        board: {
          title: 'Common lung disease',
          lines: [
            'Asthma: obstructive, reversible, wheeze',
            'COPD: obstructive, mostly from smoking, not fully reversible',
            '  emphysema (air sacs destroyed) + chronic bronchitis',
            'Pneumonia: infection, fluid in air sacs, fever, crackles',
            'Fibrosis: scarred stiff lungs, a restrictive disease',
          ],
        },
      },
      { say: 'A pulmonary embolism is a clot, usually from a leg vein, that lodges in a lung artery. It brings sudden breathlessness and sharp chest pain.' },
      {
        check: {
          ask: 'A man who smoked for decades has a daily cough, trapped air and barrel-shaped chest. The damage will not reverse. Which condition fits?',
          replies: ['COPD', 'Asthma, since it narrows the airways', 'Pulmonary embolism', 'Pneumonia'],
          right: 0,
          why: 'Long-term smoking destroys air sacs and inflames airways: COPD. Asthma narrowing is largely reversible. A clot or an infection starts suddenly, not over decades.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does one clot-blocked artery cause a heart attack, and why do we call it “time is muscle”?',
          look: ['plaque', 'clot', 'blocked', 'oxygen', 'muscle'],
          model: 'A plaque cracks, a clot forms on it and blocks the artery. The muscle beyond gets no oxygen, and the longer the block lasts, the more of it dies. Opening the artery quickly saves muscle.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Atherosclerosis narrows arteries. Angina is ischemia without cell death. A heart attack is a clot that kills muscle.',
      'High blood pressure is usually silent and damages heart, kidneys, brain and eyes. Stage 1 starts at 130/80.',
      'Left heart failure backs up into the lungs. Right heart failure backs up into the body: swelling, neck veins, liver.',
      'Obstructive lung disease (asthma, COPD) traps air. Restrictive disease (fibrosis) limits expansion. Pneumonia fills air sacs with fluid.',
    ],
    words: [
      { term: 'atherosclerosis', means: 'buildup of fatty plaque in artery walls that narrows them' },
      { term: 'ischemia', means: 'too little blood and oxygen reaching a tissue' },
      { term: 'myocardial infarction', means: 'heart attack: heart muscle dying because an artery is blocked' },
      { term: 'ejection fraction', means: 'the share of the ventricle’s blood pumped out with each beat' },
      { term: 'edema', means: 'swelling from extra fluid in the tissues' },
      { term: 'COPD', means: 'chronic obstructive pulmonary disease: emphysema and chronic bronchitis, usually from smoking' },
      { term: 'pulmonary embolism', means: 'a clot lodged in an artery of the lung' },
    ],
    homework: {
      deed: 'Take your blood pressure and learn your risk',
      how: 'Use a drugstore pressure machine or a home cuff. Sit quietly for five minutes first, feet flat, arm at heart level. Take two readings a minute apart and compare them to the categories on the board. Then use the free American Heart Association Check. Change. Control. and Life’s Essential 8 information to name one habit you could change.',
      link: 'https://www.heart.org/en/health-topics/high-blood-pressure',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hsci201-4',
    title: 'Metabolic, kidney and neurologic disease',
    minutes: 14,
    goals: [
      'Explain how lack of insulin or insulin resistance causes the signs and complications of diabetes',
      'Explain why failing kidneys cause swelling, high blood pressure, anemia and high potassium',
      'Recognize stroke and tell Parkinson disease from Alzheimer disease',
    ],
    steps: [
      {
        say: 'Last lesson of the course. Three body systems, one idea: when a control fails, everything it controls goes wrong with it.',
        board: {
          title: 'HSCI 201 · Lesson 4: Diabetes, kidney, brain',
          lines: [
            'Diabetes: insulin fails, glucose stays in the blood',
            'Kidney disease: filtering fails, waste and fluid stay',
            'Stroke and degenerative brain disease',
            'Find the control, then follow what it controls',
          ],
        },
      },
      { say: 'Diabetes first. Insulin, from the pancreas’s beta cells, opens the door for glucose to enter cells. No door, and sugar piles up in the blood.' },
      {
        say: 'In type 1, the immune system destroys the beta cells, so there is almost no insulin. In type 2, cells resist insulin, and in time the pancreas tires.',
        board: {
          title: 'Two kinds of diabetes',
          lines: [
            'Type 1: autoimmune loss of beta cells; needs insulin',
            'Type 2: insulin resistance, then a failing pancreas',
            'Type 2 risks: excess weight, inactivity, family history',
            'Both: high blood glucose (hyperglycemia)',
          ],
        },
      },
      { say: 'Follow the sugar. Past about 180 mg/dL, the kidneys cannot take all the glucose back, so it spills into the urine. Water follows it out.' },
      {
        say: 'That one mechanism explains the classic signs: heavy urination, thirst, hunger, weight loss. The cells starve while the blood is full of sugar.',
        board: {
          title: 'Diagnosing diabetes',
          lines: [
            'Fasting glucose 126 mg/dL or higher',
            'A1C 6.5% or higher (the 3-month average)',
            'Normal: fasting under 100, A1C under 5.7%',
            'Prediabetes: fasting 100–125, A1C 5.7–6.4%',
            'Tests are repeated on a second day if no symptoms',
          ],
        },
      },
      {
        lab: {
          title: 'Three glucose meter readings',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has three meters. For each, tell me what the number means.',
          steps: [
            {
              do: 'Read meter one: fasting, 92 mg/dL',
              ask: 'What does a fasting reading of 92 mg/dL mean?',
              replies: ['Normal', 'Prediabetes', 'Diabetes'],
              right: 0,
              why: 'Fasting glucose under 100 mg/dL is normal. Prediabetes starts at 100, and diabetes at 126 on repeat testing.',
            },
            {
              do: 'Read meter two: fasting, 168 on two mornings',
              ask: 'Two mornings in a row at 168 mg/dL fasting. What does it show?',
              replies: ['A normal day-to-day swing', 'Prediabetes', 'Diabetes'],
              right: 2,
              why: 'Fasting glucose of 126 or higher, confirmed on a second test, meets the standard for diabetes. 168 is well above it.',
            },
            {
              do: 'Read meter three: 52 mg/dL, patient shaky and sweaty',
              ask: 'A patient on insulin is shaky, sweaty and confused. Reading 52 mg/dL. What is happening?',
              replies: ['Hyperglycemia', 'Hypoglycemia', 'Diabetic ketoacidosis'],
              right: 1,
              why: 'Below about 70 mg/dL is low blood sugar. The brain runs on glucose, so confusion comes with the shakes and sweat from adrenaline. It is treated with fast sugar.',
            },
            {
              do: 'Compare with ketoacidosis',
              see: 'In type 1 with no insulin, cells burn fat. The fat makes ketone acids. The blood turns acidic, the breath smells fruity, and breathing becomes deep and fast.',
            },
          ],
          record: 'In your own words: why does high blood sugar make a person urinate more and feel thirsty?',
          after: 'You just used the same numbers a clinician uses. Practice reading them until you do not need the board.',
        },
      },
      { say: 'Years of high glucose damage vessels. Small ones: retinopathy (eyes), nephropathy (kidneys), neuropathy (nerves). Large ones: heart attack, stroke.' },
      {
        check: {
          ask: 'A man with long-standing diabetes has numb feet and a small foot sore that will not heal. What is the best explanation?',
          replies: ['His insulin is too strong', 'High glucose damaged his nerves and vessels', 'He has a vitamin C overdose'],
          right: 1,
          why: 'Damaged nerves lose feeling, so injuries go unnoticed. Damaged vessels bring too little blood to heal. This is why diabetic foot care matters so much.',
        },
      },
      {
        say: 'Now the kidneys. They filter blood, make urine, balance salt and water, and make hormones too. Disease is acute or chronic.',
        board: {
          title: 'Kidney injury',
          lines: [
            'Acute: sudden fall over hours or days, often reversible',
            'Causes: before (low blood flow), within (toxins),',
            '  after (a blocked urinary tract)',
            'Chronic: eGFR below 60 for 3 months, or kidney damage',
            'Top U.S. causes of kidney failure: diabetes, hypertension',
          ],
        },
      },
      { say: 'Failing kidneys cannot shed salt and water. So fluid collects and blood pressure rises, which in turn harms the kidneys further.' },
      {
        say: 'They also stop clearing potassium and acids, and stop making erythropoietin, the hormone that tells marrow to make red cells. Follow each loss.',
        board: {
          title: 'Why failing kidneys cause…',
          lines: [
            'Swelling and high pressure: salt and water retained',
            'High potassium: dangerous heart rhythms',
            'Acid buildup: deep, fast breathing, nausea',
            'Anemia: too little erythropoietin',
            'Waste buildup (uremia): fatigue, itching, confusion',
          ],
        },
      },
      {
        check: {
          ask: 'A man on long-term kidney failure is tired and pale. His blood count shows anemia. Which cause fits his kidneys?',
          replies: ['His kidneys make too much erythropoietin', 'His kidneys make too little erythropoietin', 'His kidneys destroy red cells in the spleen', 'His kidneys swell the bone marrow'],
          right: 1,
          why: 'Kidneys make erythropoietin. Without enough of it, marrow makes too few red cells. This anemia of kidney disease is treated by replacing the hormone.',
        },
      },
      { say: 'Now the brain. A stroke is a sudden loss of brain function from a blocked or ruptured artery. Most are ischemic: a clot, much like a heart attack.' },
      {
        say: 'A minority are hemorrhagic: a vessel bursts. The signs depend on the area lost. Learn FAST: it is how everyone, not just clinicians, spots a stroke.',
        board: {
          title: 'FAST: signs of a stroke',
          lines: [
            'F: Face drooping on one side',
            'A: Arm weakness on one side',
            'S: Speech slurred or strange',
            'T: Time to call 911 right away',
            'Clot-busting treatment works best in the first few hours',
          ],
        },
      },
      { say: 'Other brain diseases are slow. Parkinson disease: dopamine-making neurons die. Alzheimer disease: amyloid plaques and tau tangles kill memory cells.' },
      { say: 'Parkinson starts with a resting tremor, stiff limbs and shuffling steps. Alzheimer starts with memory loss that worsens until daily life suffers.' },
      {
        solve: {
          title: 'Glasgow Coma Scale',
          prompt: 'A patient opens his eyes to a voice (eye score 3), speaks but is confused (verbal 4), and reaches to pinpoint a painful spot (motor 5). What is the total Glasgow Coma Scale score?',
          answer: 12,
          unit: 'points',
          hints: ['The scale adds three scores: eye opening, verbal response and motor response.', '3 + 4 + 5 = ?'],
          solution: 'Eye 3 + verbal 4 + motor 5 = 12. The scale runs from 3 (deep coma) to 15 (fully alert), so 12 is a moderate impairment.',
          after: 'Clinicians repeat the scale to see whether a patient is getting better or worse. The trend is the point.',
        },
      },
      {
        check: {
          ask: 'A woman has a tremor of her hand at rest, stiff arms and slow, shuffling steps. Which disease and which cell loss fit?',
          replies: ['Alzheimer disease: loss of memory cells', 'Multiple sclerosis: damaged myelin', 'Parkinson disease: loss of dopamine-making cells', 'Stroke: a blocked artery'],
          right: 2,
          why: 'Resting tremor, rigidity and slow movement are the signs of Parkinson disease, caused by loss of dopamine-producing neurons. Alzheimer disease shows up first as memory loss.',
        },
      },
      {
        note: {
          prompt: 'Pick one disease from today and write its mechanism as a chain: cause, then what fails, then the signs you would see.',
          example: 'Type 1 diabetes: immune attack, no insulin, glucose stays in blood, spills into urine, so thirst and urination.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Without insulin, or with resistance to it, glucose stays in the blood. It spills in urine and pulls water with it: urination and thirst.',
      'Long-term high glucose harms small and large vessels: eyes, kidneys, nerves, heart and brain.',
      'Failing kidneys keep salt, water, potassium and acid, and make too little erythropoietin: swelling, high pressure, anemia.',
      'Use FAST for stroke. Parkinson disease is dopamine loss; Alzheimer disease is plaques and tangles with memory loss.',
    ],
    words: [
      { term: 'insulin resistance', means: 'cells respond poorly to insulin, so glucose stays in the blood' },
      { term: 'hyperglycemia', means: 'blood glucose that is too high' },
      { term: 'hypoglycemia', means: 'blood glucose that is too low, usually under 70 mg/dL' },
      { term: 'ketoacidosis', means: 'acid from fat breakdown when there is not enough insulin' },
      { term: 'eGFR', means: 'estimated glomerular filtration rate: how well the kidneys filter, in mL/min' },
      { term: 'erythropoietin', means: 'a kidney hormone that tells marrow to make red blood cells' },
      { term: 'ischemic stroke', means: 'a stroke caused by a clot blocking an artery to the brain' },
    ],
    homework: {
      deed: 'Take the CDC prediabetes risk test and read it through',
      how: 'Take the free CDC Prediabetes Risk Test online (about a minute). Write down which of its questions counted toward your score, and which you could change. Learn the FAST signs by heart and say them aloud to someone else.',
      link: 'https://doihaveprediabetes.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hsci201-5',
    title: 'Working a case from sign to mechanism',
    minutes: 13,
    goals: [
      'Work a patient case in four steps, from the sign back to its mechanism',
      'Predict what else you should find if your explanation is right',
      'Spot the three common reasoning mistakes in your own work',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned mechanisms. Now you use them the way a nurse or technician does: start with the sign and work backward.',
        board: {
          title: 'Unit 2 · Lesson 5: Sign to mechanism',
          lines: [
            'Start with what was seen or measured',
            'Name the system that could cause it',
            'Build the chain from cause to sign',
            'Predict what else must be true',
          ],
        },
      },
      {
        say: 'Here is the method. Four steps, and you can run them in your head at a bedside. Sign, System, Mechanism, Prediction.',
        board: {
          title: 'The four steps',
          lines: [
            '1 Sign: exactly what was seen, heard or measured',
            '2 System: which body systems could cause it',
            '3 Mechanism: the chain, link by link',
            '4 Prediction: what else I should find if I am right',
          ],
        },
      },
      { say: 'Meet Mr. Okoro, 68. He is short of breath, sleeps on three pillows, and his shoes no longer fit. He gained 6.6 pounds in a week.' },
      {
        say: 'He had a heart attack two years ago and has high blood pressure. Step one is to sort what we know into signs.',
        board: {
          title: 'Mr. Okoro: the signs',
          lines: [
            'Short of breath lying flat (orthopnea)',
            'Swollen ankles (edema)',
            'Weight up 6.6 lb in one week',
            'History: heart attack, high blood pressure',
          ],
        },
      },
      { say: 'Weight that jumps over days is fluid, not fat. You cannot gain 6 pounds of fat in a week. That one fact already narrows the field.' },
      { say: 'Step two: which systems cause breathlessness and swelling together? Heart, kidneys and liver can. His old heart attack points to the heart.' },
      {
        say: 'Step three is the chain. Write it as arrows, and make sure every arrow is a real mechanism, not just a guess.',
        board: {
          title: 'Mr. Okoro: the chain',
          lines: [
            'Scarred left ventricle pumps out too little blood',
            'Blood backs up into the lungs: breathless, worse flat',
            'Pressure backs up to the body: ankle swelling',
            'Kidneys sense low flow and hold salt and water',
            'More fluid adds more work for the heart',
          ],
        },
      },
      {
        check: {
          ask: 'Why does lying flat make Mr. Okoro more short of breath?',
          replies: [
            'Fluid pooled in his legs returns to the chest and lungs',
            'His kidneys make more urine when he lies down',
            'His ankles swell more when he lies down',
          ],
          right: 0,
          why: 'Lying flat sends leg fluid back toward the heart. A weak left ventricle cannot move it on, so it backs up into the lungs. Propping up on pillows eases that.',
        },
      },
      {
        lab: {
          title: 'Tracing the blood on the heart model',
          at: 2,
          intro: 'Come to the organ models. Odalys has the heart model open. Follow Mr. Okoro’s blood, and find where the traffic jam starts.',
          steps: [
            {
              do: 'Trace blood from the lungs into the left atrium',
              see: 'Oxygen-rich blood returns by the pulmonary veins and enters the left side. If the left ventricle fails, this is the first place it backs up.',
            },
            {
              do: 'Find the weak spot in the left ventricle wall',
              ask: 'A scar from the old heart attack makes the left ventricle contract poorly. Which fluid sign appears first?',
              replies: ['Fluid in the lungs, so crackles and breathlessness', 'Swollen ankles only', 'A fast drop in blood sugar'],
              right: 0,
              why: 'The left side feeds the body and receives blood from the lungs. When it fails, pressure rises behind it, in the lung vessels, so breathlessness comes first.',
            },
            {
              do: 'Follow the back-up to the right side',
              see: 'Raised lung pressure makes the right ventricle work harder. Over time it tires, and blood backs up into the veins of the body: ankles, liver, neck.',
            },
            {
              do: 'Ask what you would see on an echocardiogram',
              ask: 'Which finding would best confirm a weak left ventricle?',
              replies: ['A low ejection fraction', 'A high white cell count', 'A high ejection fraction'],
              right: 0,
              why: 'Ejection fraction is the share of blood the ventricle pumps out each beat. In a weak pump it is low, often 40 percent or less.',
            },
          ],
          record: 'In your own words: which comes first in left heart failure, lung signs or ankle swelling, and why?',
          after: 'That is step four in action: you predicted a finding from the mechanism, then named the test that checks it.',
        },
      },
      { say: 'Step four is prediction. For heart failure I expect a low ejection fraction on an echo and a raised BNP, a hormone stretched heart muscle releases.' },
      {
        solve: {
          title: 'How much fluid is 6.6 pounds?',
          prompt: 'Mr. Okoro gained 6.6 pounds in a week, all of it fluid. One kilogram is 2.2 pounds, and one liter of water weighs about one kilogram. How many liters of fluid did he gain?',
          answer: 3,
          tolerance: 0.1,
          unit: 'liters',
          hints: ['Convert pounds to kilograms: divide by 2.2.', '6.6 ÷ 2.2 = 3 kilograms. One kilogram of water is about one liter.'],
          solution: '6.6 lb ÷ 2.2 = 3.0 kg. One liter of water weighs about 1 kg, so he holds about 3 liters of extra fluid.',
          after: 'Three liters is a lot. This is why daily weights are the first thing heart failure patients are asked to track.',
        },
      },
      { say: 'Notice what the arithmetic did. It turned a vague “puffy” into a number you can track every single day.' },
      {
        say: 'Now your turn. A woman is pale, tired and breathless on stairs, and her heart races. She has had heavy periods for a year. Run the four steps.',
        board: {
          title: 'Case 2: your turn',
          lines: [
            'Pale, tired, breathless on stairs, fast pulse',
            'Heavy periods for a year',
            'Which system? Which chain? What would you predict?',
          ],
        },
      },
      {
        check: {
          ask: 'Which chain best explains the woman’s signs?',
          replies: [
            'Blood loss, then fewer red cells, then less oxygen delivered, so the heart speeds up',
            'A weak heart pumps out too little, so she is pale',
            'Her lungs fill with fluid, so she is tired',
          ],
          right: 0,
          why: 'Months of blood loss lower the red cell count. Less oxygen reaches the tissues, so she tires, breathes harder and her heart races to compensate. A low hemoglobin would confirm it.',
        },
      },
      {
        say: 'Three mistakes trip people up. Learn their names so you catch them in your own thinking.',
        board: {
          title: 'Three reasoning mistakes',
          lines: [
            'Anchoring: sticking with the first idea you had',
            'Stopping early: one link instead of the whole chain',
            'Sign for cause: treating the sign as the disease',
            'Fix: always ask, what else would explain this?',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how one disease from this course produces one sign you can see or measure. Use at least three links.',
          look: ['because', 'so', 'then', 'leads'],
          model: 'In type 2 diabetes, cells resist insulin, so glucose stays in the blood. Past about 180 mg/dL it spills into the urine and carries water with it, so the patient urinates a lot and is thirsty.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Good. Next lesson we turn from stories to numbers: the lab values that confirm or overturn the chain you just built.' },
    ],
    recap: [
      'Work every case in four steps: Sign, System, Mechanism, Prediction.',
      'A mechanism is a chain of real links, and each link should predict something you can check.',
      'Weight gain over days is fluid; one kilogram of water is about one liter.',
      'Guard against anchoring, stopping early and mistaking a sign for the cause.',
    ],
    words: [
      { term: 'orthopnea', means: 'breathlessness when lying flat that eases when sitting up' },
      { term: 'edema', means: 'swelling from fluid that leaked into tissue' },
      { term: 'BNP', means: 'a hormone released by stretched heart muscle; raised in heart failure' },
      { term: 'anchoring', means: 'sticking to your first explanation and ignoring evidence against it' },
      { term: 'echocardiogram', means: 'an ultrasound picture of the beating heart' },
    ],
    homework: {
      deed: 'Write a four-step sign-to-mechanism chain for one family-style case',
      how: '1. Pick a made-up case or one from a textbook or MedlinePlus, never a real person’s private health information. 2. Write the signs, the systems, a chain of at least four arrows, and two predictions. 3. Check each arrow: is it a real mechanism? 4. Keep the page; you will use the format all unit.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hsci201-6',
    title: 'Reading the numbers: lab values in practice',
    minutes: 13,
    goals: [
      'Read a basic lab report and pick out which values matter for a case',
      'Use a trend, a ratio or a conversion to judge a value',
      'Name the common reasons a lab number can be wrong',
    ],
    steps: [
      {
        say: 'Mechanism tells you what to expect. Labs tell you what is true. Today you practice reading the common ones as a clinician does.',
        board: {
          title: 'Unit 2 · Lesson 6: Reading lab values',
          lines: [
            'A number means little without its range and its trend',
            'Match each value to a mechanism',
            'Know how a number can mislead',
          ],
        },
      },
      { say: 'Every lab prints its own reference range next to the result. Ranges differ a little between labs, so always read the range on the report you hold.' },
      {
        say: 'Here are the values you will see most. Typical adult ranges are shown, but treat them as a guide, not as a rule.',
        board: {
          title: 'Common values (typical adult ranges)',
          lines: [
            'Sodium 135–145 mmol/L · Potassium 3.5–5.0 mmol/L',
            'Creatinine about 0.6–1.3 mg/dL (kidney filtering)',
            'Fasting glucose under 100 mg/dL · A1C under 5.7%',
            'Hemoglobin about 12–17 g/dL (men run higher)',
            'Troponin: should be undetectable or very low',
          ],
        },
      },
      { say: 'Creatinine is a waste product of muscle. Healthy kidneys clear it steadily. When filtering falls, creatinine rises. So it reads the kidneys backward.' },
      {
        say: 'A trend beats a single number. A creatinine of 1.3 can be normal for one person and a crisis for another whose baseline is 0.7.',
        board: {
          title: 'Sudden kidney injury',
          lines: [
            'Creatinine up 0.3 mg/dL or more within 48 hours',
            'Or 1.5 times the baseline or more',
            'Either one flags acute kidney injury',
          ],
        },
      },
      {
        solve: {
          title: 'How far has the creatinine risen?',
          prompt: 'A patient’s baseline creatinine is 1.0 mg/dL. Today it is 1.6 mg/dL. How many times the baseline is that? Type the number.',
          answer: 1.6,
          tolerance: 0.05,
          unit: 'times baseline',
          hints: ['Divide today’s value by the baseline.', '1.6 ÷ 1.0 = ?'],
          solution: '1.6 ÷ 1.0 = 1.6 times the baseline. That is above 1.5, so it meets the flag for acute kidney injury, and the rise of 0.6 also passes the 0.3 rule.',
          after: 'Notice you needed the baseline to see it. A lone 1.6 would tell you much less.',
        },
      },
      {
        check: {
          ask: 'A potassium reads 6.8 mmol/L, but the blood was drawn hard through a tiny needle and the lab notes hemolysis. Best next step?',
          replies: ['Treat at once without repeating', 'Ignore it, since potassium is never wrong', 'Recheck with a clean sample while watching the patient'],
          right: 2,
          why: 'Hemolysis bursts red cells, which spill potassium into the tube and fake a high value. But true high potassium is dangerous, so you recheck quickly and watch the heart rhythm.',
        },
      },
      { say: 'That is the lesson in miniature. A lab value comes from a process, and the process can fail: bad draws, wrong tubes, a recent meal, a drug.' },
      {
        lab: {
          title: 'Three printouts at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has laid out three short lab reports. For each, say what you think is going on.',
          steps: [
            {
              do: 'Read report one: hemoglobin 8.9 g/dL, fast pulse',
              ask: 'Hemoglobin of 8.9 g/dL is well below the range. What does the fast pulse most likely show?',
              replies: ['The heart is working harder to deliver oxygen', 'The lungs are full of fluid', 'The kidneys are making too much urine'],
              right: 0,
              why: 'Less hemoglobin carries less oxygen per beat, so the heart beats faster to compensate. Fast pulse is the body’s answer to anemia.',
            },
            {
              do: 'Read report two: troponin 0.00, then 2.40 four hours later',
              ask: 'Troponin was normal on arrival and clearly raised four hours later. What does this show?',
              replies: ['Nothing, the first result is the true one', 'Heart muscle cells are dying and leaking troponin', 'The lab made a mistake'],
              right: 1,
              why: 'Troponin takes a few hours to rise after injury begins. A rising value across serial tests shows heart muscle damage, so hospitals repeat it.',
            },
            {
              do: 'Read report three: fasting glucose 131, A1C 7.4%',
              ask: 'Both are above the diagnostic limits (126 mg/dL and 6.5%). What do you conclude?',
              replies: ['The patient has diabetes by these standards', 'The patient is normal', 'The patient has low blood sugar'],
              right: 0,
              why: 'Fasting glucose of 126 or more and A1C of 6.5 or more both meet the standard for diabetes, confirmed by repeat testing when there are no symptoms.',
            },
          ],
          record: 'In your own words: why does the troponin test get repeated rather than trusted once?',
          after: 'You tied each number to a mechanism. That is better than memorizing ranges.',
        },
      },
      { say: 'Trends catch what ranges miss. A hemoglobin that falls 2 g/dL in a day suggests bleeding, even if today’s value is still in the normal range.' },
      { say: 'A1C is the average glucose over about three months. It can be turned back into a daily average, which patients find easier to picture.' },
      {
        solve: {
          title: 'From A1C to an average glucose',
          prompt: 'Use estimated average glucose (mg/dL) = 28.7 × A1C − 46.7. What is the estimated average glucose for an A1C of 7.0%? Round to the nearest whole number.',
          answer: 154,
          tolerance: 1,
          unit: 'mg/dL',
          hints: ['Multiply 28.7 by 7.0 first.', '28.7 × 7 = 200.9. Now subtract 46.7.'],
          solution: '28.7 × 7.0 = 200.9. 200.9 − 46.7 = 154.2, about 154 mg/dL.',
          after: 'So an A1C of 7 is like living at about 154 all day. That picture helps a patient see why the number matters.',
        },
      },
      { say: 'Units trip people too. U.S. labs report glucose in mg/dL, but many countries use mmol/L. Divide mg/dL by 18 to get mmol/L.' },
      {
        check: {
          ask: 'A foreign report gives a glucose of 5.5 mmol/L. About how much is that in mg/dL?',
          replies: ['About 100 mg/dL', 'About 55 mg/dL', 'About 10 mg/dL'],
          right: 0,
          why: 'Multiply mmol/L by 18: 5.5 × 18 = 99 mg/dL, a normal fasting value. Mixing the units up could turn a normal result into a scare.',
        },
      },
      { say: 'Home glucose meters are less exact than a lab, and can be off by up to about 15 percent. One odd reading should be repeated before anyone worries.' },
      {
        say: 'Before you trust any value, ask the same four questions. It takes ten seconds and it prevents real mistakes.',
        board: {
          title: 'Four questions before you trust a number',
          lines: [
            'What is the unit, and the range on this report?',
            'What is this person’s baseline or trend?',
            'Could the sample or a drug explain it?',
            'Does it fit the signs and the mechanism?',
          ],
        },
      },
      {
        note: {
          prompt: 'Pick one lab value from today and write the mechanism that makes it rise or fall, plus one way the number could mislead.',
          example: 'Creatinine rises when the kidneys filter less. It can look higher after a very large meal of cooked meat or for a muscular person.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson we use these numbers on fluids, electrolytes and blood gas. Bring today’s four questions with you.' },
    ],
    recap: [
      'Read every result with its unit, its range on that report, and its trend.',
      'Creatinine reads kidney filtering backward; a rise of 0.3 in 48 hours or 1.5 times baseline flags kidney injury.',
      'Troponin rises over hours after injury, so it is repeated; a rising trend shows heart muscle damage.',
      'A bad draw, a drug or a recent meal can fake a value, so check the number against the signs.',
    ],
    words: [
      { term: 'reference range', means: 'the span of values a lab considers typical for healthy adults' },
      { term: 'baseline', means: 'a person’s usual value, the thing a new result is compared with' },
      { term: 'hemolysis', means: 'red cells bursting in a sample, which can fake a high potassium' },
      { term: 'troponin', means: 'a protein released by injured heart muscle' },
      { term: 'A1C', means: 'a blood test showing average blood glucose over about three months' },
    ],
    homework: {
      deed: 'Annotate a sample lab report with a mechanism for every flagged value',
      how: '1. Find a sample or practice lab report on MedlinePlus or a lab-test explainer page, not a real person’s results. 2. For each value flagged high or low, write its unit, its range and one mechanism that could cause it. 3. Add one way the result could be wrong. 4. Save it; you will use it as a study sheet.',
      link: 'https://medlineplus.gov/lab-tests/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hsci201-7',
    title: 'Fluids, electrolytes and acid–base cases',
    minutes: 14,
    goals: [
      'Predict the signs of a high or low sodium and potassium',
      'Read a blood gas as acidosis or alkalosis, respiratory or metabolic',
      'Work out a fluid balance from intake and output',
    ],
    steps: [
      {
        say: 'Cells work only inside narrow limits of water, salt and acid. Most hospital emergencies are one of these slipping. Today you read them.',
        board: {
          title: 'Unit 2 · Lesson 7: Fluids and acid–base',
          lines: [
            'Sodium and potassium: each has its own danger',
            'Blood gas: pH, CO2 and bicarbonate',
            'Fluid balance: what went in, what came out',
          ],
        },
      },
      {
        say: 'Sodium sets how much water stays in cells. Too little in the blood pulls water into brain cells, so they swell. The signs are neurologic.',
        board: {
          title: 'Sodium and potassium',
          lines: [
            'Low sodium: headache, confusion, seizures',
            'High sodium: thirst, confusion, usually dehydration',
            'High potassium: dangerous heart rhythms, weakness',
            'Low potassium: cramps, weakness, rhythm problems',
          ],
        },
      },
      { say: 'Potassium matters most for the heart. Muscle cells, the heart included, use it to reset after each beat. Wrong potassium means wrong rhythm.' },
      {
        check: {
          ask: 'A man with kidney failure skips dialysis and feels weak. His ECG shows tall peaked T waves. Which value would you expect?',
          replies: ['Low sodium', 'High potassium', 'Low glucose'],
          right: 1,
          why: 'Failing kidneys cannot clear potassium. High potassium changes the ECG and can stop the heart, which is why this finding is treated as an emergency.',
        },
      },
      { say: 'Now acid. Blood needs a pH of 7.35 to 7.45. Below is acidosis, above is alkalosis. Two organs keep it steady: the lungs and the kidneys.' },
      {
        say: 'The lungs control carbon dioxide, which acts as an acid. The kidneys control bicarbonate, which is a base. Read a gas in three steps.',
        board: {
          title: 'Reading a blood gas',
          lines: [
            '1 pH: below 7.35 acidosis, above 7.45 alkalosis',
            '2 CO2 (normal 35–45): lungs, the respiratory side',
            '3 Bicarbonate (normal 22–26): kidneys, the metabolic side',
            'Bicarbonate moved the same way as pH: metabolic cause',
            'CO2 moved the opposite way from pH: respiratory cause',
          ],
        },
      },
      { say: 'In acidosis, low pH means high acid. If CO2 is high, the lungs are the cause: respiratory acidosis. If bicarbonate is low, the cause is metabolic.' },
      {
        lab: {
          title: 'Two blood gases at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has two blood gas slips. Read each in three steps.',
          steps: [
            {
              do: 'Read slip one: pH 7.28, CO2 30, bicarbonate 14',
              ask: 'The pH is low, bicarbonate is low and CO2 is low. What is the primary problem?',
              replies: ['Metabolic acidosis, with the lungs blowing off CO2 to compensate', 'Respiratory acidosis', 'Metabolic alkalosis'],
              right: 0,
              why: 'Low pH with low bicarbonate is metabolic acidosis. The low CO2 is the lungs compensating by breathing deep and fast, as in ketoacidosis.',
            },
            {
              do: 'Read slip two: pH 7.30, CO2 60, bicarbonate 28',
              ask: 'The pH is low and CO2 is high. What does the high bicarbonate suggest?',
              replies: ['A new lung problem with no compensation yet', 'Kidneys have been compensating for a long time', 'A kidney failure'],
              right: 1,
              why: 'High CO2 with low pH is respiratory acidosis. A high bicarbonate means the kidneys have been holding base for days or longer, as in long-standing COPD.',
            },
            {
              do: 'Link slip one to a patient',
              see: 'A patient with type 1 diabetes who skipped insulin for two days: fat is burned into ketone acids, the blood turns acid, and breathing becomes deep and fast.',
            },
          ],
          record: 'In your own words: how can you tell a lung cause of acidosis from a kidney or metabolic cause?',
          after: 'Three steps and a pattern. That is how a blood gas becomes a story instead of three random numbers.',
        },
      },
      { say: 'Respiratory acidosis in COPD is a classic. Too little air moves out, so CO2 stays in. Oxygen targets are kept lower for these patients.' },
      { say: 'Signs lag behind numbers. A patient can look fine for hours while potassium climbs, so high-risk patients get repeat labs and a heart monitor.' },
      { say: 'Alkalosis has causes too. Heavy vomiting loses stomach acid, and panicked breathing blows off too much CO2. Treatment always follows the cause.' },
      { say: 'Now volume. Fluid balance is simple arithmetic. Every shift, nurses add up what a patient took in and what came out, and look at the difference.' },
      {
        solve: {
          title: 'Net fluid balance for one shift',
          prompt: 'A patient drank 600 mL, received 1,000 mL of IV fluid and passed 1,300 mL of urine over one shift. What is the net balance? Type a number: negative if more left than came in.',
          answer: 300,
          tolerance: 0,
          unit: 'mL',
          accept: ['+300', '300 mL positive'],
          hints: ['Add all the intake, then add all the output.', 'Intake 600 + 1,000 = 1,600. Output is 1,300. Subtract output from intake.'],
          solution: 'Intake: 600 + 1,000 = 1,600 mL. Output: 1,300 mL. 1,600 − 1,300 = +300 mL. The patient took in 300 mL more than left.',
          after: 'Plus 300 over a shift is small. A balance that stays positive for days, with weights climbing, flags fluid overload.',
        },
      },
      {
        check: {
          ask: 'A patient’s daily weight rises 3 pounds in two days while the intake and output chart looks even. What is the best next move?',
          replies: [
            'Trust the chart, because weights are unreliable',
            'Report the weight gain and reassess for swelling and breath sounds',
            'Stop all fluids and food immediately',
          ],
          right: 1,
          why: 'Charts miss losses like sweat and stool or mistakes in recording. A steady weight gain is a sensitive sign of fluid retention, so it deserves a report and a bedside check.',
        },
      },
      { say: 'Water pills carry sodium and potassium out with the water. So those patients get regular blood tests, and ask their care team before skipping any.' },
      {
        say: 'Practice makes this automatic. Always read the sodium, potassium and the gas as a pattern with the signs, not as separate lists.',
        board: {
          title: 'Fluid and acid–base: a checklist',
          lines: [
            'Sodium: neurologic signs; potassium: heart signs',
            'Gas: pH first, then CO2 and bicarbonate',
            'Compensation moves the other value the same way',
            'Daily weight is a sensitive fluid sign',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why a patient in diabetic ketoacidosis breathes deep and fast. Use the words acid, lungs and carbon dioxide.',
          look: ['acid', 'lungs', 'carbon dioxide', 'compensate'],
          model: 'Ketone acids build up and lower the blood pH. The lungs try to compensate by blowing off carbon dioxide, which is also an acid, so breathing becomes deep and fast.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Low sodium swells brain cells; high or low potassium disturbs the heart’s rhythm.',
      'Read a blood gas as pH, then CO2 for the lungs, then bicarbonate for the kidneys.',
      'The body compensates, so the second value moves in the same direction as the first.',
      'Net fluid balance is intake minus output; steady weight gain is a sensitive sign of retention.',
    ],
    words: [
      { term: 'acidosis', means: 'blood pH below 7.35' },
      { term: 'alkalosis', means: 'blood pH above 7.45' },
      { term: 'compensation', means: 'one organ changing to bring the pH back toward normal' },
      { term: 'bicarbonate', means: 'the blood’s main base, regulated by the kidneys' },
      { term: 'fluid balance', means: 'the daily difference between what a patient takes in and puts out' },
    ],
    homework: {
      deed: 'Log your own fluids for one day and work out the balance',
      how: '1. Write down every drink you have today with its size in mL; a cup is about 240 mL. 2. Estimate how many times you urinated. 3. Weigh yourself in the morning and again the next morning. 4. Write two sentences on what changed and why. This is observation of yourself only, never a diagnosis or advice for anyone else.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hsci201-8',
    title: 'When one patient has several diseases',
    minutes: 13,
    goals: [
      'Show how common diseases feed each other in one patient',
      'Use blood pressure and kidney numbers to stage a patient',
      'Check your explanation against all the facts before you trust it',
    ],
    steps: [
      {
        say: 'Real patients rarely have one disease. They have three, and the three make each other worse. Today you learn to see the links between them.',
        board: {
          title: 'Unit 2 · Lesson 8: More than one disease',
          lines: [
            'Diabetes, high blood pressure and kidney disease travel together',
            'Each one feeds the others',
            'Check your story against every fact',
          ],
        },
      },
      { say: 'Meet Mrs. Haddad, 72. She has type 2 diabetes, high blood pressure and kidney disease. Her feet are swollen, her pressure is 150/90, and she is tired.' },
      {
        say: 'Here is how her diseases feed each other. Draw the loop and you will see why treating one often helps the others.',
        board: {
          title: 'The loop',
          lines: [
            'High glucose damages the tiny vessels of the kidney',
            'Damaged kidneys hold salt and water: pressure rises',
            'High pressure damages kidney vessels further',
            'Diabetes also hardens large arteries: heart, brain risk',
          ],
        },
      },
      { say: 'Kidney damage from diabetes is the top cause of kidney failure in the U.S. High blood pressure is second. Mrs. Haddad has both.' },
      { say: 'Her swollen feet fit the kidneys: salt and water retained. Her tiredness fits anemia, since failing kidneys make less erythropoietin.' },
      {
        check: {
          ask: 'Which explanation ties Mrs. Haddad’s swollen feet, high pressure and tiredness together best?',
          replies: [
            'Three unrelated diseases that happen to coincide',
            'Kidney disease holds salt and water and cuts red cell production',
            'A new heart attack',
          ],
          right: 1,
          why: 'One failing organ explains all three: retained salt and water give swelling and high pressure, and low erythropoietin gives anemia and fatigue. Look for the shared cause before you list separate ones.',
        },
      },
      { say: 'Staging changes the plan: how often labs are drawn, which drugs are safe, and when a specialist should step in.' },
      { say: 'Next, mean arterial pressure, or MAP: the average pressure pushing blood through the organs. Below about 65, the organs may not get enough.' },
      {
        solve: {
          title: 'Mean arterial pressure',
          prompt: 'Use MAP = (systolic + 2 × diastolic) ÷ 3. Mrs. Haddad’s pressure is 150/90. What is her MAP? Type the number.',
          answer: 110,
          tolerance: 1,
          unit: 'mmHg',
          hints: ['Double the diastolic first: 2 × 90.', '150 + 180 = 330. Now divide by 3.'],
          solution: '(150 + 2 × 90) ÷ 3 = (150 + 180) ÷ 3 = 330 ÷ 3 = 110 mmHg. It is well above 65, so her organs are not starved, but the pressure is hard on the vessels.',
          after: 'MAP weights the diastolic twice because the heart spends about two thirds of each beat at rest, at the lower pressure.',
        },
      },
      {
        say: 'Kidney disease is staged by eGFR, how much the kidneys filter per minute. Staging tells everyone how serious it is and how often to check.',
        board: {
          title: 'Chronic kidney disease stages (eGFR)',
          lines: [
            'Stage 1: 90 or more · Stage 2: 60–89',
            'Stage 3a: 45–59 · Stage 3b: 30–44',
            'Stage 4: 15–29 · Stage 5: under 15',
            'Stages 1–2 count as disease only with other kidney damage',
          ],
        },
      },
      {
        solve: {
          title: 'Which stage?',
          prompt: 'Mrs. Haddad’s eGFR is 38 mL/min, and it has stayed there for more than three months. Which stage of chronic kidney disease is that? Type it like “3a”.',
          answer: '3b',
          accept: ['stage 3b', 'g3b', '3B'],
          hints: ['Stage 3 runs from 30 to 59. It is split in two.', '45–59 is 3a. 30–44 is 3b. Where does 38 fall?'],
          solution: 'An eGFR of 38 falls between 30 and 44, which is stage 3b. It needs closer watching than 3a.',
          after: 'Stage 3b means the kidneys filter about a third of the normal rate.',
        },
      },
      {
        lab: {
          title: 'Kidney, heart and vessels on the organ models',
          at: 2,
          intro: 'Come to the organ models. Odalys has the kidney and heart side by side. Trace how Mrs. Haddad’s diseases connect.',
          steps: [
            {
              do: 'Find the tiny filters inside the kidney model',
              see: 'Each kidney holds about a million glomeruli, tiny clusters of vessels that filter blood. High glucose and high pressure both scar them over years.',
            },
            {
              do: 'Predict what scarred filters let through',
              ask: 'Damaged glomeruli leak. What would a urine test show early in diabetic kidney damage?',
              replies: ['Protein in the urine', 'Low sodium in the urine', 'Blood glucose too low'],
              right: 0,
              why: 'Healthy filters keep protein in the blood. Damaged ones let albumin leak into the urine, which is why diabetics get a yearly urine albumin test.',
            },
            {
              do: 'Follow the kidney’s hormone signals',
              ask: 'Failing kidneys sense low blood flow and make more renin. What does renin do to blood pressure?',
              replies: ['Raises it, by holding salt and tightening vessels', 'Lowers it', 'Nothing'],
              right: 0,
              why: 'Renin starts a chain that tightens vessels and holds salt and water. In kidney disease this loop stays switched on and keeps pressure high.',
            },
          ],
          record: 'In your own words: how does one organ’s failure explain several of Mrs. Haddad’s problems at once?',
          after: 'You found the shared cause. That is how a clinician avoids chasing three diseases when one organ explains them all.',
        },
      },
      { say: 'Diet is part of the plan. Many kidney patients are told to limit salt, and some to limit potassium. Their dietitian sets the numbers.' },
      { say: 'Notice we never chose a treatment. Students and aides explain mechanisms. The care team and the patient decide the care.' },
      {
        say: 'One more tool: a final check on any explanation you build. Run it before you tell it to anyone, and especially before you act on it.',
        board: {
          title: 'Test your own explanation',
          lines: [
            'Does it explain ALL the signs, not just some?',
            'Is the order in time right? Cause before effect.',
            'What else could explain this? Name one alternative.',
            'Does a lab or a measurement agree?',
          ],
        },
      },
      { say: 'Check the drugs too. Common pain pills like ibuprofen can harm weak kidneys, so a patient with kidney disease should ask a pharmacist first.' },
      {
        check: {
          ask: 'A patient with kidney disease has a headache and reaches for ibuprofen. What is the best response from someone who is not a clinician?',
          replies: [
            'Say it is fine because it is sold without a prescription',
            'Tell them to check with a pharmacist or their care team first',
            'Suggest a higher dose',
          ],
          right: 1,
          why: 'Over-the-counter does not mean safe for everyone. Ibuprofen can lower blood flow to the kidneys. The right move is to direct them to a pharmacist or clinician, not to decide for them.',
        },
      },
      {
        note: {
          prompt: 'Write one pair of diseases that feed each other, and the loop between them in three arrows.',
          example: 'Obesity raises insulin resistance, so glucose rises, so more fat is stored.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Diabetes and high blood pressure damage the kidney, and failing kidneys raise blood pressure: a loop.',
      'Look for the shared cause before you list diseases as separate problems.',
      'MAP = (systolic + 2 × diastolic) ÷ 3; kidney disease is staged by eGFR from 1 to 5.',
      'Test every explanation against all the signs, the order in time, an alternative and a measurement.',
    ],
    words: [
      { term: 'nephropathy', means: 'damage to the kidneys, such as from diabetes or high blood pressure' },
      { term: 'mean arterial pressure', means: 'the average pressure pushing blood through the organs (MAP)' },
      { term: 'eGFR', means: 'the estimated rate at which the kidneys filter blood' },
      { term: 'albuminuria', means: 'protein leaking into the urine, an early sign of kidney damage' },
      { term: 'comorbidity', means: 'a second disease that a patient has alongside the first' },
    ],
    homework: {
      deed: 'Draw a loop of two diseases that feed each other and check it twice',
      how: '1. Pick two diseases from this course, such as diabetes and kidney disease or obesity and sleep apnea. 2. Draw the loop with arrows and a mechanism label on each. 3. Run the four-question check from today. 4. Find one trusted page, like MedlinePlus or the CDC, that agrees and write its name on your sheet.',
      link: 'https://medlineplus.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hsci201-9',
    title: 'The bedside assessment and the SBAR call',
    minutes: 14,
    goals: [
      'Turn a set of vital signs into a worry and a reason',
      'Count the qSOFA flags for a patient who may be getting sicker',
      'Write a short, clear SBAR report for a nurse or doctor',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Here the mechanisms go to work. A nurse on a surgical floor uses them every hour. Today you see how a worry becomes a phone call.',
        board: {
          title: 'Unit 3 · Lesson 9: Assessment and SBAR',
          lines: [
            'Vital signs are the body’s smoke alarm',
            'Find the pattern, then the mechanism',
            'Report it in a form the listener can use',
          ],
        },
      },
      { say: 'Meet Ms. Alvarez, 58, one day after bowel surgery. At 2 AM her nurse finds her flushed and restless. Her numbers are not what they were at supper.' },
      {
        say: 'The nurse does what any good nurse does: vital signs first, then a head-to-toe look. Compare these with her evening values.',
        board: {
          title: 'Ms. Alvarez at 2 AM (evening in brackets)',
          lines: [
            'Heart rate 112 (84) · Breathing 24 (16)',
            'Blood pressure 98/60 (126/78)',
            'Temperature 101.1 °F (99.0)',
            'Urine last 4 hours: 40 mL (usually 200 or more)',
            'More belly pain, a little confused',
          ],
        },
      },
      { say: 'Pain matters too. Pain that is getting worse, not better, after surgery is worth reporting even when the other numbers look fine.' },
      { say: 'Why does the pulse rise? Falling pressure means less blood reaches the organs, so the heart beats faster to make up for it. Speed is compensation.' },
      { say: 'Why so little urine? The kidneys need good pressure to filter. Low pressure and low flow shrink urine output, an early sign of organ strain.' },
      { say: 'Read the pattern, not the numbers one by one. Fast pulse, fast breathing, low pressure, fever, low urine and confusion all point the same way.' },
      {
        check: {
          ask: 'Which mechanism best ties Ms. Alvarez’s numbers together after bowel surgery?',
          replies: [
            'An infection spreading and widening her vessels, so organs get less flow',
            'A broken bone near the incision',
            'A normal day-after-surgery recovery',
          ],
          right: 0,
          why: 'Infection, perhaps from the bowel, releases signals that widen vessels. Pressure falls, the heart and lungs speed up to compensate, and the kidneys and brain get too little flow.',
        },
      },
      {
        check: {
          ask: 'Which one change would worry the nurse most, in a patient who was fine at supper?',
          replies: ['A pulse that rose from 84 to 112 with confusion', 'A pulse of 84 that stayed at 84', 'A urine output that stayed steady'],
          right: 0,
          why: 'A big rise from the person’s own baseline together with a new change in thinking is the pattern to take seriously. Steady numbers are reassuring.',
        },
      },
      { say: 'This pattern is what sepsis can look like, the body’s overwhelming reaction to infection. Nurses do not diagnose it. They notice, measure and call.' },
      {
        say: 'A quick screen helps. qSOFA gives a point for each of three flags. Two or more means higher risk of getting worse, so someone should look now.',
        board: {
          title: 'qSOFA: one point for each',
          lines: [
            'Breathing rate 22 or more a minute',
            'Systolic blood pressure 100 or less',
            'Altered thinking: confused or hard to wake',
            'Two or more: higher risk, call for a closer look',
          ],
        },
      },
      {
        solve: {
          title: 'Count the qSOFA points',
          prompt: 'Ms. Alvarez breathes 24 times a minute, her blood pressure is 98/60 and she is confused. How many qSOFA points does she score?',
          answer: 3,
          tolerance: 0,
          unit: 'points',
          hints: ['Check each of the three flags against her numbers.', 'Breathing 24 is 22 or more. Systolic 98 is 100 or less. Confusion counts as altered thinking.'],
          solution: 'Breathing 24 is at least 22: 1 point. Systolic 98 is 100 or less: 1 point. Confusion: 1 point. Total 3 of 3, a clear call for urgent review.',
          after: 'qSOFA is a prompt to look closer, not a diagnosis. The nurse’s next job is to tell the right person, clearly and fast.',
        },
      },
      { say: 'Stay with facts. Do not guess the cause aloud, and do not tell the family it is probably nothing. Report what you measured to the provider.' },
      { say: 'Hospitals use SBAR for that call. It is four short parts, the same every time, so a sleepy doctor at 2 AM hears what matters in under a minute.' },
      {
        say: 'Situation: who you are and why you call. Background: the relevant history. Assessment: what you think is going on. Recommendation: what you want.',
        board: {
          title: 'SBAR',
          lines: [
            'Situation: who I am, who the patient is, the problem now',
            'Background: why admitted, what changed, key history',
            'Assessment: the numbers and what I am worried about',
            'Recommendation: what I need, and by when',
          ],
        },
      },
      {
        lab: {
          title: 'Trend the vitals at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has a chart of Ms. Alvarez’s vitals every four hours. Read the trend as the night nurse would.',
          steps: [
            {
              do: 'Read the 6 PM and 10 PM values',
              see: 'At 6 PM: pulse 84, breathing 16, pressure 126/78. At 10 PM: pulse 96, breathing 18, pressure 116/72. Each is within the range, but every number has crept the wrong way.',
            },
            {
              do: 'Read the 2 AM value',
              ask: 'By 2 AM the pulse is 112 and the pressure is 98/60. What does the trend say?',
              replies: ['She is getting steadily worse, and the early drift was a warning', 'The numbers are random', 'She is recovering well'],
              right: 0,
              why: 'Each reading looked acceptable alone, but the direction was clear. Catching the drift at 10 PM would have been the best moment to speak up.',
            },
            {
              do: 'Choose the first action',
              ask: 'What is the first thing the nurse should do with these findings?',
              replies: ['Wait until the morning rounds', 'Tell the physician at once using SBAR', 'Give the patient extra pain pills without asking'],
              right: 1,
              why: 'A pattern like this needs a physician or rapid response team now. Nurses act within their scope, which means assess, report and follow the orders given.',
            },
          ],
          record: 'In your own words: why is the trend more useful than any single reading?',
          after: 'Good. You read the story in the numbers and chose the right next step.',
        },
      },
      {
        code: {
          title: 'Write the SBAR report',
          kind: 'write',
          prompt: 'You are Ms. Alvarez’s night nurse. Write a short SBAR report to the surgeon: label the four parts and use her numbers. Make up no new facts.',
          starter: '',
          tests: [
            { name: 'between 60 and 160 words', words: [60, 160] },
            { name: 'names the Situation', uses: 'Situation', flags: 'i' },
            { name: 'names the Background', uses: 'Background', flags: 'i' },
            { name: 'names the Assessment', uses: 'Assessment', flags: 'i' },
            { name: 'names the Recommendation', uses: 'Recommendation', flags: 'i' },
            { name: 'quotes her blood pressure', uses: '98\\s*/\\s*60' },
          ],
          hints: [
            'Begin with Situation: who you are, the patient and the problem in one sentence.',
            'Put the numbers in Assessment: pulse 112, breathing 24, 98/60, 101.1 °F, low urine, confused.',
            'End with Recommendation: ask for the surgeon to see her now.',
          ],
          solution: 'Situation: This is the night nurse calling about Ms. Alvarez. She is getting worse. Background: She is one day after bowel surgery. At supper she was stable. Assessment: Her pulse is 112, breathing 24, blood pressure 98/60 and temperature 101.1 °F. She is confused and made 40 mL of urine in four hours. I am worried about infection. Recommendation: Please come and see her now, and tell me what orders you want.',
          review: 'The professor looks for four labeled parts, the real numbers, a clear worry and a specific request with a time.',
          after: 'That is a report a surgeon can act on. Short, labeled and specific.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do hospitals use a fixed format like SBAR for urgent calls?',
          look: ['same', 'clear', 'quick', 'mistakes'],
          model: 'A fixed order means the listener hears the most important facts quickly and the caller cannot forget a part. In a tense moment it prevents mistakes and saves time.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Read vital signs as a pattern and a trend, then ask what mechanism ties them together.',
      'qSOFA counts breathing of 22 or more, systolic 100 or less and altered thinking; two or more calls for a closer look.',
      'Nurses assess, measure and report; the physician diagnoses and orders.',
      'SBAR: Situation, Background, Assessment, Recommendation, with real numbers and a clear request.',
    ],
    words: [
      { term: 'vital signs', means: 'pulse, breathing rate, blood pressure, temperature and oxygen level' },
      { term: 'sepsis', means: 'a life-threatening reaction to infection that can injure the body’s organs' },
      { term: 'qSOFA', means: 'a quick three-flag screen for a patient at higher risk of getting sicker' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a standard way to report' },
      { term: 'trend', means: 'the direction a measurement moves over several readings' },
    ],
    homework: {
      deed: 'Write an SBAR report for a fictional patient and read it aloud',
      how: '1. Use a made-up patient, or a case from a nursing textbook or a sample case online. 2. Write one SBAR report of under 150 words with real numbers and one clear request. 3. Read it aloud and time yourself; aim for under one minute. 4. Keep the page and your time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hsci201-10',
    title: 'The patient chart and clear charting',
    minutes: 13,
    goals: [
      'Name the main parts of a patient chart and what each is for',
      'Rewrite a vague note as an objective one',
      'Explain why the record must never be altered in secret',
    ],
    steps: [
      {
        say: 'Everything known about a patient lives in the chart. Nurses, coders and technicians keep it true and readable.',
        board: {
          title: 'Unit 3 · Lesson 10: The chart',
          lines: [
            'The chart is a legal record and a way to communicate',
            'Objective notes beat opinions',
            'Never change a record in secret',
          ],
        },
      },
      {
        say: 'A hospital chart is now almost always electronic, called the EHR. Learn its main parts and you can find anything in a minute.',
        board: {
          title: 'The main parts of a chart',
          lines: [
            'H&P: history and physical, the first full workup',
            'Progress notes: what happens each day',
            'Orders and the MAR: medicines given, and when',
            'Labs and imaging: the results',
            'Problem list and discharge summary',
          ],
        },
      },
      { say: 'The problem list names a patient’s active conditions. Mrs. Haddad’s: type 2 diabetes, high blood pressure, chronic kidney disease stage 3b.' },
      { say: 'Why does this matter? Insurers pay by codes, hospitals plan staffing by them, and researchers count diseases with them. A wrong code ripples outward.' },
      { say: 'Health information specialists turn diagnoses into ICD-10 codes. For example, E11.9 is type 2 diabetes without complications.' },
      {
        check: {
          ask: 'A coder reads a note saying “essential hypertension.” What does the coder do with the diagnosis?',
          replies: ['Assigns a standard ICD-10 code for it, such as I10', 'Prescribes a blood pressure drug', 'Changes the diagnosis to match the bill'],
          right: 0,
          why: 'Coders translate documented diagnoses into standard codes used for billing and statistics. I10 is essential hypertension. They never choose treatment or change what the clinician wrote.',
        },
      },
      {
        say: 'A common note format is SOAP. Subjective: what the patient says. Objective: what you measured or saw. Assessment: the judgment. Plan: next steps.',
        board: {
          title: 'SOAP note',
          lines: [
            'S Subjective: what the patient says, in their words',
            'O Objective: measurements and what you saw',
            'A Assessment: the clinician’s conclusion',
            'P Plan: what happens next',
          ],
        },
      },
      { say: 'The Objective part is where beginners slip. Time, measurement and the patient’s exact words keep it safe.' },
      { say: 'The mistake beginners make most is putting opinion in the objective part. “Seems angry” is a guess. “Raised voice, said, ‘Leave me alone’” is a fact.' },
      { say: 'Quotes matter. “I feel dizzy” is the patient’s own report. Writing “dizzy” alone hides who said it, and “complains of” can sound like doubt.' },
      {
        say: 'Rules of good charting are short. Follow them and your notes will hold up if someone, even a lawyer, reads them years later.',
        board: {
          title: 'Rules for clear charting',
          lines: [
            'Write what you saw, heard or measured, with a time',
            'Quote the patient, in quotation marks',
            'No guesses: avoid “seems,” “looks,” “appears” alone',
            'Use only approved abbreviations',
            'Never erase; correct with a dated, signed addendum',
          ],
        },
      },
      {
        check: {
          ask: 'Which note is the best objective charting?',
          replies: [
            'Patient is rude and noncompliant',
            'At 14:10 patient said, “I do not want lunch,” and ate none of it',
            'Patient seems depressed',
          ],
          right: 1,
          why: 'It gives the time, quotes the patient and states a fact. The others give labels and opinions that the next reader cannot check.',
        },
      },
      {
        code: {
          title: 'Rewrite the vague note',
          kind: 'write',
          prompt: 'The starter note is vague and opinionated. Rewrite it as objective charting: a time, a quote, one measurement and no guesses like “seems” or “looks.”',
          starter: 'Patient seems angry and looks sick. Refuses to eat. Temp is high.',
          tests: [
            { name: 'between 20 and 80 words', words: [20, 80] },
            { name: 'has a time (like 14:10)', uses: '\\d{1,2}:\\d{2}' },
            { name: 'quotes the patient', uses: '[“"][^”"]{5,}[”"]' },
            { name: 'gives a temperature number', uses: '\\d{2,3}(\\.\\d)?\\s*°?\\s*[FC]\\b' },
            { name: 'no guess words', lacks: '\\b(seems|looks|appears|angry|rude)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time, such as 14:10.',
            'Quote what the patient said in quotation marks, then state what you saw.',
            'Replace “temp is high” with the number and unit, like 101.4 °F.',
          ],
          solution: 'At 14:10 patient said, “I do not want lunch. Leave me alone.” Lunch tray untouched. Voice raised. Temperature 101.4 °F at 14:05. Skin flushed and warm to the touch. Nurse notified at 14:15.',
          review: 'The professor looks for a time, an exact quote, a measured number with a unit and no labels or guesses.',
          after: 'Now the next nurse can see what really happened. A label tells them nothing; a fact does.',
        },
      },
      { say: 'Charts are legal records, so errors are fixed, not erased. On paper, draw one line through it, sign and date it. In an EHR, add an addendum.' },
      { say: 'Privacy comes with the record. Under HIPAA you open only charts your job needs. Curiosity about a neighbor is no reason, and every look is logged.' },
      {
        check: {
          ask: 'A hospital employee looks up a friend’s chart out of curiosity, though the friend is not their patient. What is wrong with that?',
          replies: [
            'Nothing, since the employee has access',
            'It breaks privacy rules, because chart access is only for a job reason',
            'It is fine if they do not tell anyone',
          ],
          right: 1,
          why: 'HIPAA allows access only for treatment, payment or operations that need it. EHR systems log every look, and employees have been fired for it.',
        },
      },
      {
        note: {
          prompt: 'Write one vague sentence you might see in a chart, then rewrite it as an objective one.',
          example: 'Vague: Patient is anxious. Better: Patient said, “My heart is racing.” Pulse 108, hands trembling.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A chart holds the H&P, progress notes, orders and the MAR, results, the problem list and the discharge summary.',
      'In SOAP notes, keep the Objective part to what was seen, heard or measured, with a time.',
      'Quote the patient; avoid guesses and labels; never erase a record, only correct it with an addendum.',
      'Access charts only for a real job reason; HIPAA applies, and every look is logged.',
    ],
    words: [
      { term: 'EHR', means: 'electronic health record, the patient’s chart kept on a computer' },
      { term: 'MAR', means: 'medication administration record: the list of medicines given and when' },
      { term: 'SOAP note', means: 'a note in four parts: Subjective, Objective, Assessment, Plan' },
      { term: 'ICD-10', means: 'the standard code set for diagnoses used in billing and statistics' },
      { term: 'addendum', means: 'a dated, signed addition that corrects or adds to a record' },
    ],
    homework: {
      deed: 'Turn five vague sentences into objective charting',
      how: '1. Write five vague sentences about everyday life, such as “my roommate seems tired.” 2. Rewrite each as an objective sentence with a time, a quote or a measurement. 3. Check each for guess words. 4. Keep the page. Use fictional or your own examples, never a real patient’s information.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hsci201-11',
    title: 'Teaching patients in plain words',
    minutes: 13,
    goals: [
      'Turn a mechanism into three plain-language points a patient can use',
      'Use teach-back to check that you explained well',
      'Write a short, plain handout at a readable level',
    ],
    steps: [
      {
        say: 'You can explain a disease to a classmate. Now explain it to a worried person with no medical words. Clinicians do this daily, and it is a skill.',
        board: {
          title: 'Unit 3 · Lesson 11: Teaching patients',
          lines: [
            'Many adults struggle with medical language',
            'Few points, plain words, the reason why',
            'Teach-back: test your explaining, not the patient',
          ],
        },
      },
      { say: 'Meet Mr. Park, 55. His doctor just told him he has type 2 diabetes. He nodded politely and then went home confused. Many patients do exactly this.' },
      { say: 'Health literacy is how well a person can find, understand and use health information. Nearly everyone struggles when scared or sick.' },
      {
        say: 'So good teaching follows a few rules. They are simple and they work for every disease in this course.',
        board: {
          title: 'Rules for teaching patients',
          lines: [
            'Pick two or three points, not twenty',
            'Plain words: “blood sugar,” not “glycemia”',
            'Give the reason, so the advice makes sense',
            'Short sentences, about 15 words or fewer',
            'Ask them to say it back in their own words',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is best for Mr. Park?',
          replies: [
            'Your hyperglycemia results from insulin resistance and requires pharmacotherapy',
            'Your body does not use insulin well, so sugar builds up in your blood',
            'You have diabetes mellitus, type two',
          ],
          right: 1,
          why: 'It gives the mechanism in everyday words. The others use jargon or only a label. A patient who understands why can act on advice.',
        },
      },
      { say: 'Pictures help. A quick sketch of a cell, a key and a lock can explain more than a paragraph, and paper and a pen are all you need.' },
      { say: 'Small numbers help. “About 1 in 10 Americans has diabetes” beats a table of statistics for a nervous patient.' },
      { say: 'The mechanism makes advice stick. “Check your feet daily” is a chore. “High sugar dulls feeling in your feet, so you may miss a sore” is a reason.' },
      {
        say: 'Here is Mr. Park’s lesson in three points. Notice each point has a reason built in, and each has a clear action.',
        board: {
          title: 'Mr. Park: three points',
          lines: [
            '1 Sugar builds up because insulin works poorly',
            '2 High sugar harms nerves and vessels over years',
            '3 So: check your feet daily and keep your visits',
          ],
        },
      },
      { say: 'Teach-back is the test. You ask, “So that I explained it well, can you tell me in your own words how you will look after your feet?”' },
      {
        say: 'Note the wording. The test is of you, not of the patient. If they cannot say it back, you explain again a different way. You never blame them.',
        board: {
          title: 'Teach-back',
          lines: [
            'Explain in small pieces',
            'Ask: “So I know I explained it well, how will you…?”',
            'Listen for what is missing or wrong',
            'Explain again, differently, until it is right',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Park says, “I will check my feet when they hurt.” What is the best response?',
          replies: [
            'Say he is wrong and repeat the same words louder',
            'Thank him, then explain again that numb feet do not hurt, so he needs to look every day',
            'Move on, since he tried',
          ],
          right: 1,
          why: 'His answer shows a gap: he does not know that nerve damage removes pain. Teach-back worked, because it showed where to explain again. Never blame the patient.',
        },
      },
      {
        lab: {
          title: 'Explain it on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Odalys plays Mr. Park. Try each explanation on her and see which lands.',
          steps: [
            {
              do: 'Try the jargon version',
              see: 'You say: “Insulin resistance causes sustained hyperglycemia.” Odalys looks lost. “Is that bad?” she asks quietly.',
            },
            {
              do: 'Try the plain version',
              ask: 'Which explanation makes Odalys’s face light up?',
              replies: ['Cells’ locks are sticky, so insulin keys do not open them and sugar piles up', 'Your pancreas has failed catastrophically', 'You must take drugs forever'],
              right: 0,
              why: 'A picture she can hold, a lock and a key, gives the mechanism without the jargon. The other two are scary or untrue.',
            },
            {
              do: 'Use teach-back',
              ask: 'Odalys says, “So sugar piles up, and that hurts my feet and eyes over time?” What does that tell you?',
              replies: ['She has understood the main idea', 'She has misunderstood completely', 'She needs a new doctor'],
              right: 0,
              why: 'She said it back correctly in her own words. The teach-back succeeded, so you can move to the next point.',
            },
          ],
          record: 'In your own words: how would you describe insulin resistance to a ten-year-old?',
          after: 'The best explanation is the one the listener can repeat. Practice until the words come easily.',
        },
      },
      {
        code: {
          title: 'Write the plain-language handout',
          kind: 'write',
          prompt: 'Rewrite the starter for a patient with no medical training. Use short sentences, give the reason, and avoid the jargon words in the starter. Three to six sentences.',
          starter: 'Hyperglycemia in diabetes mellitus results from insulin resistance, causing polyuria.',
          tests: [
            { name: 'between 25 and 90 words', words: [25, 90] },
            { name: 'three to six sentences', sentences: [3, 6] },
            { name: 'says “blood sugar” or “sugar”', uses: '\\bsugar\\b', flags: 'i' },
            { name: 'gives a reason (because, so or since)', uses: '\\b(because|so|since)\\b', flags: 'i' },
            { name: 'no jargon words', lacks: 'hyperglycemia|mellitus|polyuria|resistance', flags: 'i' },
          ],
          hints: [
            'Start with what happens in the body: your body does not use insulin well.',
            'Say what that does to sugar in the blood, and why you pass more urine.',
            'End with one thing the patient can do. Keep each sentence short.',
          ],
          solution: 'Your body does not use insulin well. Insulin is what lets sugar move from your blood into your cells. So sugar stays in your blood and builds up. Your kidneys push the extra sugar out in your urine, and it takes water with it. That is why you may pass more urine and feel thirsty. Check your feet every day.',
          review: 'The professor looks for plain words, short sentences, the mechanism with its reason and one action.',
          after: 'That is a handout a patient could read at the kitchen table. Plain does not mean wrong; it means clear.',
        },
      },
      { say: 'Language matters. Ask what they already know, and use a qualified interpreter if their first language differs. A relative is no substitute.' },
      { say: 'One more caution. Teaching general facts is fine for anyone. But advising a particular person about drugs or doses belongs to the licensed care team.' },
      {
        note: {
          prompt: 'Pick one mechanism from this course and write it in three plain sentences a ten-year-old could follow.',
          example: 'Your airways get tight and swollen. Less air gets in, so it is hard to breathe. The inhaler opens them.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Teach two or three points in plain words, each with its reason, in short sentences.',
      'The mechanism makes advice stick: a patient who knows why is more likely to act.',
      'Teach-back tests your explanation, not the patient; if it fails, explain again a new way.',
      'Share general facts freely; advice about one person’s drugs or doses belongs to the care team.',
    ],
    words: [
      { term: 'health literacy', means: 'how well someone can find, understand and use health information' },
      { term: 'teach-back', means: 'asking a person to say the information back in their own words' },
      { term: 'jargon', means: 'technical words that outsiders do not understand' },
      { term: 'insulin resistance', means: 'cells that respond poorly to insulin, so sugar stays in the blood' },
    ],
    homework: {
      deed: 'Explain one mechanism to a real person and use teach-back',
      how: '1. Pick a mechanism from this course, such as why swelling happens. 2. Explain it in three plain points to a friend or family member in under two minutes. 3. Ask them to say it back in their own words. 4. Write down what they got right and the one thing you had to explain again. This is general education, never advice about their health.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hsci201-12',
    title: 'Safety, scope and knowing when to escalate',
    minutes: 13,
    goals: [
      'Name the signs that mean a patient needs help now',
      'Stay within your scope while still speaking up',
      'Use a clear phrase to raise a concern until it is heard',
    ],
    steps: [
      {
        say: 'The most important skill in health care is knowing when to ask for help. A mistake caught early costs little. Waiting too long can cost a life.',
        board: {
          title: 'Unit 3 · Lesson 12: Safety and escalation',
          lines: [
            'Know the signs that need help now',
            'Know your scope: what you may and may not do',
            'Speak up clearly until someone listens',
          ],
        },
      },
      { say: 'Meet Dana, a nursing assistant in a care home. At lunch Mr. Ortiz, 84, usually sharp, is confused, breathing fast and warm to the touch.' },
      {
        say: 'Dana does not diagnose. She knows infection, low oxygen and dehydration can all cloud the brain. So she notes exactly what she sees.',
        board: {
          title: 'Mr. Ortiz: what Dana sees',
          lines: [
            'New confusion, not his usual self',
            'Breathing 26 a minute',
            'Feels hot; skin dry',
            'Ate and drank almost nothing today',
          ],
        },
      },
      { say: 'New confusion in an older adult is never just old age. It signals something wrong, often infection or low oxygen, and needs a prompt report.' },
      {
        check: {
          ask: 'An older resident who is normally sharp is suddenly confused and breathing fast. What is the right view?',
          replies: [
            'A normal part of getting older',
            'A sudden change that signals something wrong and needs a report now',
            'Something to mention at the next scheduled visit',
          ],
          right: 1,
          why: 'Sudden change from baseline is one of the most important warning signs. Causes like infection, low oxygen, low sugar or dehydration are treatable, so speed matters.',
        },
      },
      {
        say: 'Some signs mean act immediately. Know this list so well you never have to look it up.',
        board: {
          title: 'Call for help now',
          lines: [
            'Chest pain, or trouble breathing',
            'Stroke signs: face, arm, speech (FAST): call 911',
            'Severe bleeding, or a fall with head injury',
            'Sudden confusion, or hard to wake',
            'Blue or gray lips, or a very fast or slow pulse',
          ],
        },
      },
      { say: 'Scope of practice is what the law and your employer let you do. An assistant takes vital signs and reports. Diagnosing is not on that list.' },
      { say: 'Staying in scope does not mean staying silent. The duty to report is part of every role. If you see danger, you tell the nurse in charge, immediately.' },
      {
        lab: {
          title: 'Who does what, at the skeleton',
          at: 1,
          intro: 'Come over to the skeleton. Odalys has tagged three tasks. For each, say who may do it.',
          steps: [
            {
              do: 'Take the resident’s breathing rate and temperature',
              ask: 'Who can take and record vital signs in a care home?',
              replies: ['A trained nursing assistant, who then reports the numbers', 'Only the physician', 'Nobody on the staff'],
              right: 0,
              why: 'Taking and recording vital signs is a core assistant task. The assistant’s job is to measure accurately and report what is abnormal.',
            },
            {
              do: 'Decide what is causing the confusion',
              ask: 'Who determines the diagnosis and the treatment?',
              replies: ['The nursing assistant', 'The licensed provider, such as a physician, nurse practitioner or physician assistant', 'A family friend'],
              right: 1,
              why: 'Diagnosing and ordering treatment belong to licensed providers. A nurse assesses and carries out orders. An assistant observes and reports.',
            },
            {
              do: 'Check the chart for his usual state',
              see: 'The chart says Mr. Ortiz is alert and oriented, walks with a cane and eats well. That baseline makes today’s confusion stand out clearly.',
            },
          ],
          record: 'In your own words: why is knowing the baseline as important as taking the measurement?',
          after: 'Measure, compare with baseline and report. That is a safe, useful role for anyone on the team.',
        },
      },
      {
        say: 'Sometimes you speak up and are not heard. Teams use a short script that raises the volume without starting a fight.',
        board: {
          title: 'CUS: raise it until it is heard',
          lines: [
            'C: “I am Concerned about…”',
            'U: “I am Uncomfortable because…”',
            'S: “This is a Safety issue. I need you to look now.”',
            'Then escalate to the next person in charge',
          ],
        },
      },
      {
        solve: {
          title: 'Count the warning flags',
          prompt: 'Another resident, Mrs. Lund, breathes 26 times a minute, her systolic blood pressure is 94 and she is awake and talking normally. How many qSOFA points does he score?',
          answer: 2,
          tolerance: 0,
          unit: 'points',
          hints: ['qSOFA flags: breathing 22 or more, systolic 100 or less, altered thinking.', 'Check each one. She is awake and talking normally, so that flag is not met.'],
          solution: 'Breathing 26 is at least 22: 1 point. Systolic 94 is 100 or less: 1 point. Awake and talking normally means no altered thinking: 0. Total 2, which is enough to call for urgent review.',
          after: 'Two points calls for a closer look even when a resident seems alert. The number backs up your worry with a fact.',
        },
      },
      {
        check: {
          ask: 'The nurse in charge says, “He is fine, he is old.” Dana is still worried. What should Dana do?',
          replies: [
            'Drop it, since the nurse knows best',
            'Use CUS to state a safety concern, then go to the next person in charge',
            'Give him an aspirin herself',
          ],
          right: 1,
          why: 'Speaking up until heard is the duty. CUS keeps it calm and clear. Escalating up the chain is expected. Giving a drug is outside her scope and could harm him.',
        },
      },
      { say: 'One more habit: check two identifiers, like name and birth date, before any task. Wrong-patient errors are common and preventable.' },
      { say: 'Falls are the other everyday danger. Answer call lights fast, keep paths clear, and report a resident who is newly unsteady.' },
      { say: 'Hand hygiene is the cheapest safety tool there is. Clean hands before and after every patient stop germs from traveling between people.' },
      { say: 'Ethics runs through all of it: do good, avoid harm, respect the person’s choices, be fair. Safe care and honest care are the same thing.' },
      {
        note: {
          prompt: 'Write the CUS statement you would use if you saw something unsafe and a busy colleague brushed it off.',
          example: 'I am concerned that Mr. Ortiz is newly confused. I am uncomfortable waiting. This is a safety issue and I need you to look now.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Sudden change from baseline, such as new confusion, is a warning sign that needs a prompt report.',
      'Know the call-now list: chest pain, trouble breathing, stroke signs, severe bleeding, hard to wake.',
      'Scope of practice limits what you do, never whether you speak up; always report danger.',
      'CUS (Concerned, Uncomfortable, Safety issue) raises a concern clearly; escalate up the chain until it is heard.',
    ],
    words: [
      { term: 'scope of practice', means: 'the tasks the law and your employer allow you to perform' },
      { term: 'baseline', means: 'a person’s usual state, the thing a new finding is compared with' },
      { term: 'escalate', means: 'take a concern to the next person in charge' },
      { term: 'CUS', means: 'Concerned, Uncomfortable, Safety issue: a script for raising a concern' },
      { term: 'rapid response', means: 'a hospital team that anyone can call when a patient is getting worse' },
    ],
    homework: {
      deed: 'Write a one-page “when to call for help” card for a family household',
      how: '1. List six warning signs from today that mean call 911 or the doctor now. 2. For each, add the mechanism in a few words, such as “clot blocks an artery.” 3. Add the number to call: 911, or your local emergency number. 4. Post it on a fridge or save it on a phone. This is general safety information, not a diagnosis.',
      link: 'https://www.cdc.gov/stroke/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hsci201-13',
    title: 'Project: plan your one-page explainer',
    minutes: 12,
    goals: [
      'Choose one condition and one real reader for your explainer',
      'Write three things the reader should be able to say afterward',
      'Plan your sources, your four sittings and your safety limits',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one thing you can keep: a one-page explainer of how a common condition works, made for a real person.',
        board: {
          title: 'Unit 4 · Lesson 13: Plan the project',
          lines: [
            'The project: a one-page “How it works” explainer',
            'One condition, one reader, three key points',
            'Plan it now, build it next lesson',
          ],
        },
      },
      { say: 'It uses what you learned: the chain, plain words, numbers and teach-back. And it shows an employer or a school that you can explain.' },
      {
        say: 'Four sittings, one step each. Each lesson’s homework is that step of the project, done in real life. By the end you will have a finished page to show.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: condition, reader, goals, sources',
            '14 Do: the chain, the draft, the picture',
            '15 Check: facts, teach-back, readability, fixes',
            '16 Finish: polish, share, résumé, next steps',
          ],
        },
      },
      { say: 'Step one: the condition. Pick one you can explain in a single chain, such as type 2 diabetes, asthma, high blood pressure or anemia.' },
      {
        check: {
          ask: 'Which choice makes the best project topic for one page?',
          replies: [
            'All of cardiovascular disease',
            'How high blood pressure damages the body',
            'Every disease from this course',
          ],
          right: 1,
          why: 'One condition with one chain fits a page. Broad topics turn into lists with no mechanism, and a reader remembers nothing from a list.',
        },
      },
      { say: 'Step two: the reader. Choose a real person, like a parent, friend or roommate, who has heard of the condition but not how it works.' },
      { say: 'Safety first. Your page educates. It never tells anyone what to do about their own health, and it never uses anyone’s private medical details.' },
      {
        say: 'Put that on the page itself, in one line. And make the reader’s own questions your guide: what would they ask if you gave them ten minutes?',
        board: {
          title: 'Safety lines for the page',
          lines: [
            'General education only, not medical advice',
            '“Talk to your doctor or pharmacist about your care”',
            'No real person’s private health details',
            'Facts only from trusted, named sources',
          ],
        },
      },
      { say: 'Step three: three key points. If your reader remembers only three things, what are they? Write them as sentences they could say aloud.' },
      {
        say: 'Here is an example for high blood pressure. Notice each point carries its reason, so it sticks.',
        board: {
          title: 'Example key points: high blood pressure',
          lines: [
            '1 Pressure that stays high wears out artery walls',
            '2 It makes the heart pump harder, so it thickens and tires',
            '3 It often has no signs, so it must be measured',
          ],
        },
      },
      { say: 'Why only three points? People remember three things far better than ten. Whatever does not serve those three belongs on the cutting floor.' },
      { say: 'Step four: sources. Use two trusted ones, such as MedlinePlus, the CDC, the NIH or a professional group like the American Heart Association.' },
      { say: 'Write down the page and date you read for each fact. A fact with no source is a guess. Wikipedia and videos are fine to start from, not to cite.' },
      {
        check: {
          ask: 'Which source is best for a fact on your page?',
          replies: ['A friend’s social media post', 'The MedlinePlus page for the condition', 'An advertisement for a supplement'],
          right: 1,
          why: 'MedlinePlus is run by the U.S. National Library of Medicine and reviewed by experts. Posts and advertisements are written to persuade, not to inform.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your brief in a short paragraph: the condition, the reader, your three key points and your two sources. Use real choices; the page will guide your next three lessons.',
          starter: 'I will write about a disease.',
          tests: [
            { name: 'between 60 and 180 words', words: [60, 180] },
            { name: 'names a reader', uses: '\\b(reader|mother|father|friend|roommate|parent|brother|sister|grandmother|grandfather)\\b', flags: 'i' },
            { name: 'lists key points', uses: '\\b(first|second|third|1|2|3)\\b', flags: 'i' },
            { name: 'names sources', uses: '\\b(source|sources|MedlinePlus|CDC|NIH|Heart Association)\\b', flags: 'i' },
            { name: 'mentions education, not advice', uses: 'not (medical )?advice|education', flags: 'i' },
          ],
          hints: [
            'Start: “My explainer is about … for my …, who …”.',
            'List your three points as first, second and third.',
            'Name your two sources and end with a line saying it is general education, not medical advice.',
          ],
          solution: 'My explainer is about how high blood pressure damages the body, for my father, who has heard of it but does not know why it matters. My three key points are first, that pressure that stays high wears out artery walls; second, that the heart pumps harder and thickens; and third, that there are often no signs, so it must be measured. My sources are MedlinePlus and the American Heart Association. The page will say it is general education, not medical advice.',
          review: 'The professor looks for one condition, a named reader, three key points with reasons, two trusted sources and the safety line.',
          after: 'That is a plan. A clear plan makes the next three lessons much easier.',
        },
      },
      {
        note: {
          prompt: 'Write the one question your reader would most want answered about your condition.',
          example: 'My father asks: if I feel fine, why does my doctor worry about my blood pressure?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a one-page explainer of how one condition works, made for one real reader.',
      'Plan four things: the condition, the reader, three key points with reasons, and two trusted sources.',
      'The page is general education, never advice, and never uses anyone’s private health details.',
      'Four sittings: plan, do, check, finish. Each homework is that step, done in real life.',
    ],
    words: [
      { term: 'explainer', means: 'a short page that explains how something works to a general reader' },
      { term: 'key point', means: 'one of the few things the reader should remember afterward' },
      { term: 'trusted source', means: 'a reviewed, named reference such as MedlinePlus or the CDC' },
      { term: 'brief', means: 'a short written plan for a piece of work' },
    ],
    homework: {
      deed: 'Write your project brief: condition, reader, three points, two sources',
      how: '1. Choose one condition from this course and one real reader. 2. Write your three key points, each with its reason. 3. Find two trusted sources (MedlinePlus, CDC or NIH) and write the page and date you used. 4. Write the safety line you will put on the page. 5. Save the brief; it is the start of your project.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hsci201-14',
    title: 'Project: build the chain and draft the page',
    minutes: 13,
    goals: [
      'Write the mechanism chain for your condition link by link',
      'Draft a one-page explainer in short, plain sentences',
      'Add one picture and one number that help the reader',
    ],
    steps: [
      {
        say: 'Today you build. You have a condition, a reader and three key points. Now we turn them into a mechanism chain and a first draft.',
        board: {
          title: 'Unit 4 · Lesson 14: Build it',
          lines: [
            'Chain first, then the page',
            'Short plain sentences with reasons',
            'One picture, one number',
          ],
        },
      },
      { say: 'Start with the chain, in arrows, as in Unit 2. Cause, then what fails, then what the reader notices. Four to six links, each a real mechanism.' },
      {
        say: 'Here is a chain for asthma. Watch how each link answers “why” for the one before it.',
        board: {
          title: 'Example chain: asthma',
          lines: [
            'A trigger (pollen, cold air) irritates the airways',
            'The lining swells and makes extra mucus',
            'Muscle around the airway tightens',
            'Less air moves: wheeze, cough, tight chest',
            'A reliever inhaler relaxes the muscle',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the weakest link in a chain about high blood pressure?',
          replies: [
            'Pressure stays high, so artery walls are stressed',
            'Stressed walls scar and stiffen over years',
            'Then the person gets sick',
          ],
          right: 2,
          why: '“Then the person gets sick” names no mechanism. A good link says what actually happens, such as a stiffened artery narrowing and starving the heart.',
        },
      },
      { say: 'Next, turn the chain into sentences. One sentence per link. Use “so,” “because” and “which” to join them. Those little words carry the mechanism.' },
      {
        lab: {
          title: 'Trace your condition on the models',
          at: 2,
          intro: 'Come to the organ models. Pick the organ your condition affects. Point to each link in your chain on the model, and check that it makes sense.',
          steps: [
            {
              do: 'Find the organ and name its normal job',
              see: 'Say what the organ does when healthy, in one plain sentence. Your reader needs the normal first, so the problem makes sense as a change.',
            },
            {
              do: 'Point to where the problem begins',
              ask: 'Which opening sentence best starts an explainer on heart failure?',
              replies: ['The heart is a pump that moves blood around your body', 'Cardiac output falls below demand', 'Heart failure is serious'],
              right: 0,
              why: 'Begin with the normal job in plain words. A reader cannot understand what breaks until they know what the thing does when it works.',
            },
            {
              do: 'Follow the chain to the sign',
              ask: 'When the pump weakens, which sign would the reader notice first?',
              replies: ['Swollen ankles and breathlessness', 'A rash', 'Hair loss'],
              right: 0,
              why: 'Fluid backs up behind a weak pump: lungs give breathlessness and the body gives swelling. Link the sign to the reader’s own experience.',
            },
          ],
          record: 'In your own words: what is the normal job of the organ your condition affects?',
          after: 'Normal first, then the break, then the sign. That is the order of a good explainer.',
        },
      },
      {
        say: 'Now one number, only one. A number gives the reader something to hold. “Normal is under 120 over 80” is better than a paragraph on pressure.',
        board: {
          title: 'Good numbers for an explainer',
          lines: [
            'A normal range or a threshold the reader can use',
            'Say what the number measures, in plain words',
            'Use only numbers from a named source',
            'One or two numbers, not a table',
          ],
        },
      },
      { say: 'Draft fast and ugly first. A rough page you can fix beats a perfect sentence you never finish. The next lesson is for improving it.' },
      { say: 'Say the chain aloud as you write it. If you stumble, a link is missing or a word is too hard. Fix that spot before you move on.' },
      { say: 'Lay the page out simply: a title, three short paragraphs, the picture, the number and the safety line. White space is a kindness to the eye.' },
      { say: 'Add one simple picture: a hand-drawn arrow diagram of your chain works perfectly. Boxes and arrows on paper, then photographed or typed in a document.' },
      {
        say: 'Keep sentences short, about 15 words or fewer. Split at an “and” in the middle, and choose the everyday word every time.',
        board: {
          title: 'Plain-sentence rules',
          lines: [
            'About 15 words a sentence, or fewer',
            '“Swelling,” not “edema”; “sugar,” not “glucose”',
            'One idea per sentence',
            'Give the reason with so, because or which',
          ],
        },
      },
      {
        say: 'End with what the reader can do, in general terms. Never tell anyone to start, stop or change a medicine.',
        board: {
          title: 'How the page ends',
          lines: [
            'Fine: measure it, ask your doctor, keep appointments',
            'Fine: where to read more, with the source named',
            'Never: start, stop or change a medicine',
            'Never: promise a cure or a result',
          ],
        },
      },
      { say: 'Write the title as a question the reader asks, like “Why does high blood pressure matter?” It draws them in and says what the page answers.' },
      {
        check: {
          ask: 'Which opening line best begins a page on how asthma works?',
          replies: ['Your airways are tubes that carry air in and out of your lungs', 'Asthma is a chronic inflammatory disease of the bronchi', 'Asthma is very common'],
          right: 0,
          why: 'It starts with the normal job in plain words. The second uses jargon and the third gives no mechanism.',
        },
      },
      {
        solve: {
          title: 'Check a sentence length',
          prompt: 'This draft sentence has 36 words and you want sentences of about 12 words. Into how many sentences should you split it, if each part holds about 12 words?',
          answer: 3,
          tolerance: 0,
          unit: 'sentences',
          hints: ['Divide the length by the target.', '36 ÷ 12 = ?'],
          solution: '36 words ÷ 12 words per sentence = 3 sentences. Split at the natural breaks, such as at an “and” or a “which.”',
          after: 'Short sentences are not simple-minded. They are kind to a tired reader.',
        },
      },
      {
        code: {
          title: 'Write the chain in sentences',
          kind: 'write',
          prompt: 'Write your mechanism chain as five to eight short sentences a reader could follow. Join the links with so, because or which. Use any condition from this course.',
          starter: 'Diabetes is bad. It causes problems.',
          tests: [
            { name: 'between 50 and 140 words', words: [50, 140] },
            { name: 'five to eight sentences', sentences: [5, 8] },
            { name: 'joins links with so, because or which', count: '\\b(so|because|which)\\b', min: 3, flags: 'i' },
            { name: 'no “causes problems” filler', lacks: 'causes problems|is bad', flags: 'i' },
          ],
          hints: [
            'Start with what the organ normally does.',
            'Then give each step of the break as one sentence, using so or because.',
            'Finish with the sign the reader would notice.',
          ],
          solution: 'The pancreas makes insulin. Insulin opens the doors that let sugar into your cells. In type 2 diabetes, the doors respond poorly, so sugar stays in your blood. High sugar spills into your urine, which pulls water with it. That is why you may feel thirsty and pass more urine. Over years, high sugar harms your nerves and blood vessels, so you should check your feet.',
          review: 'The professor looks for normal function first, real mechanism links joined by so, because or which, and a sign the reader would recognize.',
          after: 'That is a real chain in plain words. Put it in your draft and build the page around it.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should an explainer describe how the organ works normally before describing the problem?',
          look: ['normal', 'change', 'understand', 'reader'],
          model: 'A reader can only understand what has gone wrong if they know how it works when healthy. The problem then makes sense as a change from normal.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Build the chain first: four to six real links from cause to sign.',
      'Open with the organ’s normal job, then the break, then the sign the reader will notice.',
      'Use short plain sentences, one number from a named source, and one simple picture.',
      'End with general steps like measuring or asking a clinician; never change anyone’s medicine.',
    ],
    words: [
      { term: 'mechanism chain', means: 'the links from a cause to a sign, each one a real process' },
      { term: 'draft', means: 'a first version meant to be improved' },
      { term: 'normal function', means: 'how an organ works when healthy, used as the starting point' },
      { term: 'diagram', means: 'a simple picture of boxes and arrows showing how something works' },
    ],
    homework: {
      deed: 'Draft your one-page explainer with chain, one number and one diagram',
      how: '1. Write your mechanism chain in four to six arrows. 2. Turn it into sentences of about 15 words or fewer. 3. Add one number from a named source and one hand-drawn arrow diagram. 4. Add your safety line. 5. Save the draft in a document or on paper; the next lesson tests it.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hsci201-15',
    title: 'Project: check the facts and test it on a reader',
    minutes: 13,
    goals: [
      'Check every fact on your page against two trusted sources',
      'Run a teach-back with a real reader and learn from it',
      'Revise the page and keep a short log of what you changed',
    ],
    steps: [
      {
        say: 'You have a draft. Now it gets tested. Health pages must be right, and they must be understood. Today you check both.',
        board: {
          title: 'Unit 4 · Lesson 15: Check and improve',
          lines: [
            'Facts: confirm each against two sources',
            'Understanding: teach-back with a real reader',
            'Revise, and log what changed',
          ],
        },
      },
      { say: 'Start with facts. Highlight every claim on your page that states a number, a cause or an effect. Each highlighted claim needs a source.' },
      {
        say: 'Check each claim against two sources. If they agree, keep it. If they differ, find out why, then use the more careful wording or drop the claim.',
        board: {
          title: 'Fact check, claim by claim',
          lines: [
            'Highlight every number, cause and effect',
            'Find it in two trusted sources',
            'Agree: keep it. Differ: find out why',
            'Write the source and date beside each claim',
          ],
        },
      },
      {
        check: {
          ask: 'Two trusted sources give slightly different normal ranges for the same lab. What should you do?',
          replies: [
            'Pick the one you like better and say nothing',
            'Use careful wording like “about” and name the source for each',
            'Delete the whole page',
          ],
          right: 1,
          why: 'Ranges vary a little between organizations and labs. Careful wording and a named source are honest. Hiding a difference is not.',
        },
      },
      { say: 'Test with one reader, not many. One careful reader shows you most of the problems, and you can then run a second round if you have time.' },
      { say: 'Pick a reader who will be honest. A friend who says “it is great” teaches you nothing. Ask for the line that made them frown, and thank them for it.' },
      { say: 'Watch for words that promise too much: “cures,” “always,” “never.” Medicine says “often,” “usually,” “can,” “may.” Honest hedges are accurate.' },
      { say: 'Next, readability. Count words and sentences, then divide for the average sentence length. For a general reader, aim for 15 or fewer.' },
      {
        solve: {
          title: 'Average sentence length',
          prompt: 'Your draft has 180 words in 12 sentences. What is the average number of words per sentence?',
          answer: 15,
          tolerance: 0,
          unit: 'words',
          hints: ['Divide the total words by the number of sentences.', '180 ÷ 12 = ?'],
          solution: '180 ÷ 12 = 15 words per sentence. That is right at the goal. If it were 25, you would split the longest sentences.',
          after: 'The average hides long outliers, so also read your longest sentence aloud and trim it if you run out of breath.',
        },
      },
      {
        say: 'Now the real test: teach-back. Give your reader the page, then ask them to say it back. The test is of your page, not of them.',
        board: {
          title: 'Teach-back on your explainer',
          lines: [
            'Give them the page, no coaching',
            'Ask: “What is this page telling you?”',
            'Ask: “What was confusing or missing?”',
            'Note exactly what they say. Do not defend.',
          ],
        },
      },
      {
        lab: {
          title: 'Practice the teach-back at the table',
          at: 0,
          intro: 'Come to the demonstration table. Odalys reads a sample explainer. Watch what a first reading can reveal, and what to do with it.',
          steps: [
            {
              do: 'Let Odalys read the sample page',
              see: 'She reads quickly, then stops at the word “inflammation.” “I think I know that one,” she says. “It means swelling, right?” She guesses well, but a guess is a warning sign.',
            },
            {
              do: 'Ask her to say the main idea back',
              ask: 'She says, “So high blood pressure means I feel pressure in my head.” What should you do?',
              replies: ['Explain that blood pressure is a measurement with often no signs, then fix the page', 'Tell her she is wrong and move on', 'Leave the page as it is'],
              right: 0,
              why: 'Her misunderstanding is useful data. It shows the page does not say clearly that blood pressure is pressure inside the arteries and that it often feels like nothing.',
            },
            {
              do: 'Decide what to change',
              ask: 'Which change best fixes the confusion?',
              replies: ['Add a plain sentence: “High blood pressure often has no signs, so it has to be measured”', 'Add more medical words', 'Make the page longer'],
              right: 0,
              why: 'A short, direct sentence answers the exact misunderstanding. More jargon or length would make it worse.',
            },
          ],
          record: 'In your own words: why is a misunderstanding by your reader useful rather than a failure?',
          after: 'Every wrong guess shows you something on the page to fix. That is the point of testing.',
        },
      },
      { say: 'Also check the picture. Can someone follow your arrows with no help? If each arrow does not answer “so what happens next,” add a label to it.' },
      {
        say: 'Log what you learn in three columns: what the reader said, what it told you, what you changed. A log shows that you improve your work.',
        board: {
          title: 'Your revision log',
          lines: [
            'Reader said: “I thought it felt like head pressure”',
            'It told me: the page never says there are often no signs',
            'I changed: added one plain sentence on that',
          ],
        },
      },
      { say: 'Make only the changes the evidence supports. Fix once, then read the page aloud yourself. A sentence that trips you will trip a reader.' },
      { say: 'Do not argue with your reader, even when you think they are wrong. If one person misreads it, others will too. The page must do the explaining.' },
      {
        check: {
          ask: 'Your reader says the page was clear but could not say why high blood pressure matters. What is the likely fix?',
          replies: ['Make the type smaller', 'Add the reason: what long-term high pressure does to arteries and the heart', 'Remove the diagram'],
          right: 1,
          why: 'The page lacked a “so what.” Telling the reader what high pressure does to the body gives them the reason to care.',
        },
      },
      {
        note: {
          prompt: 'Write three things your reader said, and what each told you to change on your page.',
          example: 'She said, “I thought it was stress.” So I added a line saying blood pressure is not the same as feeling stressed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Check every claim against two trusted sources, and write the source and date beside it.',
      'Use honest hedges like “often” and “can”; avoid “always,” “never” and “cures.”',
      'Average sentence length is words divided by sentences; aim for 15 or fewer.',
      'Teach-back tests your page, not your reader; log what they said and what you changed.',
    ],
    words: [
      { term: 'fact check', means: 'confirming each claim against reliable sources before sharing it' },
      { term: 'hedge', means: 'a careful word like “often” or “may” that keeps a claim honest' },
      { term: 'readability', means: 'how easily a general reader can understand a text' },
      { term: 'revision log', means: 'a short record of what was changed and why' },
    ],
    homework: {
      deed: 'Fact-check your page, test it on a reader and log the changes',
      how: '1. Highlight every claim and confirm it in two trusted sources, noting page and date. 2. Count words and sentences and work out your average sentence length. 3. Give the page to your reader and ask them to say it back. 4. Make a three-column log: what they said, what it told you, what you changed. 5. Revise the page once.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hsci201-16',
    title: 'Project: finish it, show it, name it',
    minutes: 12,
    goals: [
      'Polish and share your finished explainer safely',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next on your path',
    ],
    steps: [
      {
        say: 'Last lesson. You have a checked, tested page. Today you finish it, share it and learn to talk about it, because work nobody sees cannot help you.',
        board: {
          title: 'Unit 4 · Lesson 16: Finish and show',
          lines: [
            'Polish and save a clean copy',
            'Share it the safe way',
            'Say what you did on a résumé and in an interview',
          ],
        },
      },
      {
        say: 'First the polish. Read the page aloud once. Check spelling, check every claim has its source, and confirm the safety line is easy to see.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'Title says what the page is about',
            'Every claim has a source and date',
            'Safety line: general education, not advice',
            'Spelling and units checked',
            'Saved as a PDF with a clear file name',
          ],
        },
      },
      { say: 'Keep a plain-text list of every source you used, with dates. If anyone asks where a fact came from, you can answer in ten seconds.' },
      { say: 'Save two copies: the editable document and a PDF. Name the file clearly, such as “How-High-Blood-Pressure-Works.pdf.” A clear name looks professional.' },
      { say: 'Now share it safely. Give it to people who will use it: family, a study group, a community board with permission. Include no one’s health details.' },
      {
        check: {
          ask: 'Which is the safe way to share your explainer?',
          replies: [
            'Post it with your reader’s name and their blood pressure readings',
            'Share the page with the safety line and no one’s private health details',
            'Tell people it replaces their doctor',
          ],
          right: 1,
          why: 'General education with a clear safety line is fine to share. Private health details are protected, and the page must never claim to replace a clinician.',
        },
      },
      { say: 'Next, a portfolio: a small folder or web page of your best work. Put in the explainer, your chain, your log and one line about each.' },
      { say: 'For a résumé, write what you did, not your duties. Start with a strong verb, say what and for whom, and add a result you really have.' },
      {
        say: 'Compare these two lines. The first only names a task. The second shows action and result. Use only facts you can prove.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Weak: “Responsible for writing a health page.”',
            'Strong: “Wrote a one-page explainer on how high blood',
            '  pressure works; fact-checked against two sources and',
            '  revised after a teach-back with a first-time reader.”',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé bullet points for this project. Start each with a strong verb, say what you made and for whom, and include a true detail about how you checked it.',
          starter: 'Responsible for writing a thing.',
          tests: [
            { name: 'between 25 and 90 words', words: [25, 90] },
            { name: 'two lines or bullets', uses: '\\n', },
            { name: 'starts with an action verb', uses: '(^|\\n)\\W*(Wrote|Created|Designed|Built|Explained|Researched|Developed|Tested|Revised)', flags: 'i' },
            { name: 'mentions checking or testing', uses: 'fact-check|teach-back|sources|tested|revised|checked', flags: 'i' },
            { name: 'avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Begin with a verb: Wrote, Created, Designed, Explained.',
            'Say what you made, for whom, and how you checked it.',
            'Put each bullet on its own line.',
          ],
          solution: 'Wrote a one-page explainer on how high blood pressure damages the body, in plain language for a first-time reader.\nFact-checked every claim against two trusted sources and revised the page after a teach-back with a real reader.',
          review: 'The professor looks for action verbs, a specific product and audience, and a true detail of how it was checked.',
          after: 'Those are lines an employer or a school can picture. Keep them honest and specific.',
        },
      },
      { say: 'Ask for a reference. A short note from your reader or a teacher saying what you made counts for more than your own description.' },
      {
        say: 'In an interview, tell the project as a short story: the problem, what you did, what went wrong, what you changed. About one minute.',
        board: {
          title: 'The one-minute story',
          lines: [
            'Situation: why you made it, for whom',
            'Action: how you built and checked it',
            'The surprise: what the reader misunderstood',
            'Result: what you changed and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which interview answer is best for “Tell me about a project you are proud of”?',
          replies: [
            'It was good and I worked hard on it',
            'I tested my page; my reader misread it, so I added one plain line to fix it',
            'I do not really have a project',
          ],
          right: 1,
          why: 'It names the work, shows testing, a surprise and a specific improvement. Concrete details make an answer believable and memorable.',
        },
      },
      { say: 'What next? Pharmacology uses mechanisms to explain drugs, and research and statistics teaches you to judge health claims. Both build on this.' },
      { say: 'If you want a licensed career, the next steps are real programs and exams run by your state. Ask a counselor and the program for the exact path.' },
      {
        explain: {
          ask: 'In your own words, what did building this project teach you about explaining health to a real person?',
          look: ['plain', 'tested', 'reader', 'reason'],
          model: 'It taught me that a clear explanation needs a real mechanism, plain words and a test with a real reader. My first draft hid misunderstandings that only a teach-back showed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Finish with a checklist: clear title, sources on every claim, a visible safety line, a PDF copy.',
      'Share only general education; never include anyone’s private health details.',
      'On a résumé, write an action verb, what you made, for whom and a true detail of how you checked it.',
      'In an interview, tell the one-minute story: situation, action, surprise and result.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your best work to show others' },
      { term: 'action verb', means: 'a strong first word for a résumé line, such as wrote or tested' },
      { term: 'general education', means: 'public information about health, not advice about one person’s care' },
      { term: 'case story', means: 'a short account of a problem, your action and the result' },
    ],
    homework: {
      deed: 'Finish your explainer, save a PDF and write two résumé lines',
      how: '1. Run the finishing checklist: title, sources, safety line, spelling. 2. Save the page as a PDF with a clear name. 3. Share it with at least one person, with no private health details. 4. Write two résumé bullets and a one-minute interview story. 5. Put all of it in one folder, your starter portfolio.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A swollen, red, warm, painful knee after a fall. What mainly causes the swelling?',
    replies: ['Fluid leaking from widened, loosened vessels', 'New bone growing around the knee', 'Dead neutrophils forming pus', 'Fat cells multiplying'],
    right: 0,
    why: 'Injury signals widen the vessels and loosen their walls, so fluid and white cells leak into the tissue. Pus is a different thing and is not needed for swelling.',
  },
  {
    ask: 'A damaged cell is dismantled quietly from within and its pieces are cleared with no inflammation. This is:',
    replies: ['Necrosis', 'Hypertrophy', 'Apoptosis', 'Metastasis'],
    right: 2,
    why: 'Apoptosis is orderly programmed cell death and causes no inflammation. Necrosis bursts the cell and spills its contents, which does cause inflammation.',
  },
  {
    ask: 'Which patient is most likely to have a wound that heals slowly?',
    replies: ['A young, healthy nonsmoker with a clean cut', 'An older smoker with poorly controlled diabetes', 'A teenager on a balanced diet', 'A runner with a small scrape'],
    right: 1,
    why: 'Smoking and diabetes reduce blood flow and slow every healing phase, and age slows it more. Good blood flow, nutrition and youth speed healing.',
  },
  {
    ask: 'A gene that normally says “divide” is mutated so it is stuck on. What is it called now?',
    replies: ['A tumor suppressor', 'A carrier gene', 'A proto-oncogene', 'An oncogene'],
    right: 3,
    why: 'The normal gene is a proto-oncogene. Stuck on, it is an oncogene. A tumor suppressor does the opposite and is a brake.',
  },
  {
    ask: 'Two healthy parents each carry one copy of the gene for a recessive disease. What is the chance a child is affected?',
    replies: ['0%', '25%', '50%', '100%'],
    right: 1,
    why: 'Each parent passes the changed copy half the time, so both do in 1 of 4 children. Half of the children are carriers like their parents.',
  },
  {
    ask: 'A man has pressure in the chest when he climbs stairs. It goes away in five minutes of rest. His troponin is normal. This is most like:',
    replies: ['A heart attack', 'A pulmonary embolism', 'Right-sided heart failure', 'Angina from narrowed arteries'],
    right: 3,
    why: 'Pressure with effort that eases with rest, with no rise in troponin, is angina: ischemia without cell death. A heart attack does not ease with rest.',
  },
  {
    ask: 'A patient has swollen ankles, bulging neck veins and a tender, enlarged liver. Which condition does this suggest?',
    replies: ['Left-sided heart failure', 'Asthma', 'Pneumonia', 'Right-sided heart failure'],
    right: 3,
    why: 'When the right ventricle fails, blood backs up into the veins of the body: leg swelling, neck veins and the liver. Left failure backs up into the lungs.',
  },
  {
    ask: 'Which lung disease is obstructive and its airway narrowing largely reverses between attacks?',
    replies: ['Asthma', 'Emphysema', 'Pulmonary fibrosis', 'Pneumonia'],
    right: 0,
    why: 'Asthma narrows the airways with swelling, mucus and muscle tightening, but the narrowing largely reverses. Emphysema is lasting, and fibrosis is restrictive.',
  },
  {
    ask: 'Why does uncontrolled diabetes make a person urinate a great deal?',
    replies: ['The kidneys make too much insulin', 'Glucose spills into the urine and pulls water with it', 'The bladder shrinks', 'Ketones thicken the urine'],
    right: 1,
    why: 'When blood glucose passes about 180 mg/dL, the kidneys cannot reabsorb it all. The sugar in urine carries water out, causing large urine volumes and thirst.',
  },
  {
    ask: 'A man’s face droops on the left, his left arm is weak and his speech is slurred. What is the best first action?',
    replies: ['Give him water and wait an hour', 'Let him sleep and check in the morning', 'Call 911 right away and note the time', 'Drive him to work'],
    right: 2,
    why: 'These are FAST signs of a stroke. Clot-busting and other treatment work best in the first hours, so calling 911 and noting when signs began is the first step.',
  },
  {
    ask: 'A patient is short of breath lying flat and has swollen ankles after a heart attack years ago. What do you do first when working the case?',
    replies: ['Name the exact signs, then the systems that could cause them', 'Pick a diagnosis and look for support', 'Wait for the lab results before thinking', 'Ask the patient what the disease is called'],
    right: 0,
    why: 'Start with the signs, then the systems that could cause them, then build the chain. Picking a diagnosis first is anchoring.',
  },
  {
    ask: 'A patient gains 4.4 pounds over two days while eating normally. About how much fluid is that, at 2.2 pounds per kilogram?',
    replies: ['About 4.4 liters', 'About 0.5 liters', 'About 2 liters', 'About 10 liters'],
    right: 2,
    why: '4.4 ÷ 2.2 = 2 kg, and a kilogram of water is about a liter. A weight jump over days is fluid, not fat.',
  },
  {
    ask: 'A baseline creatinine of 0.8 mg/dL becomes 1.4 mg/dL in a day. What does the change suggest?',
    replies: ['Normal variation', 'Probable acute kidney injury', 'Low blood sugar', 'Better kidney filtering'],
    right: 1,
    why: 'A rise of 0.3 mg/dL or more in 48 hours, or 1.5 times baseline, flags acute kidney injury. Here it rose by 0.6, which is 1.75 times baseline.',
  },
  {
    ask: 'A blood gas shows pH 7.30, CO2 60 and bicarbonate 26. What is the primary problem?',
    replies: ['Metabolic alkalosis', 'Metabolic acidosis', 'Respiratory alkalosis', 'Respiratory acidosis'],
    right: 3,
    why: 'Low pH with a high CO2 points to the lungs: respiratory acidosis. Bicarbonate is normal, so the kidneys have not yet compensated.',
  },
  {
    ask: 'A man’s blood pressure is 120/60. What is his mean arterial pressure, using (systolic + 2 × diastolic) ÷ 3?',
    replies: ['60 mmHg', '80 mmHg', '90 mmHg', '100 mmHg'],
    right: 1,
    why: '(120 + 2 × 60) ÷ 3 = 240 ÷ 3 = 80 mmHg. That is well above the 65 mmHg level below which organs may be underfed.',
  },
  {
    ask: 'A nurse’s evening notes show pulse 84 and 126/78; at 2 AM, pulse 112 and 98/60. Why is the report more urgent than any single number?',
    replies: ['The trend shows steady worsening from her own baseline', 'The numbers are all normal', 'The pulse is the only number that counts', 'Blood pressure never changes at night'],
    right: 0,
    why: 'The direction and size of change from the patient’s baseline show she is getting worse. Reading each number alone can hide that.',
  },
  {
    ask: 'In SBAR, which part states what you are worried about, with the numbers?',
    replies: ['Situation', 'Recommendation', 'Background', 'Assessment'],
    right: 3,
    why: 'Assessment gives the findings and your concern. Situation names who and why, Background gives history, and Recommendation states what you need.',
  },
  {
    ask: 'Which chart entry is best objective charting?',
    replies: ['Patient seems depressed and uncooperative', 'Patient is a difficult person', 'At 09:30 patient said, “I cannot sleep,” and had not eaten breakfast; pulse 96', 'Patient looks sick'],
    right: 2,
    why: 'It has a time, a quote and a measurement, and no labels. The other entries are guesses another reader cannot check.',
  },
  {
    ask: 'A patient with newly diagnosed diabetes cannot say back how he will care for his feet. What do you do?',
    replies: ['Explain again in a different way and check again', 'Tell him he should have listened', 'Write that the patient is noncompliant', 'Stop teaching him'],
    right: 0,
    why: 'Teach-back tests your explaining. A gap means you explain again differently, without blaming the patient.',
  },
  {
    ask: 'You build a one-page explainer on asthma. Which choice follows what you learned in the project?',
    replies: ['Use as many medical terms as you can', 'Skip sources to keep it short', 'Check each claim in two trusted sources and test the page with a real reader', 'Tell the reader which medicine dose to take'],
    right: 2,
    why: 'Fact-checking and a teach-back are the project’s heart. The page is general education, so it uses plain words and never gives dosing advice.',
  },
];
