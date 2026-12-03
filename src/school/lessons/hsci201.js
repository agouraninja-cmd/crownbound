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
      { say: 'Parkinson shows first as a tremor at rest, stiff limbs, slow shuffling steps. Alzheimer shows first as memory loss that worsens until daily life suffers.' },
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
];
