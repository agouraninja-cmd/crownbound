// DH 201 — Head, Neck & Oral Anatomy. Professor Hiroko Nakagawa, the Dental Clinic
// (the Teaching Infirmary, Heartsease). The teeth and how they are named and numbered,
// the tooth, its gums and its bone, the muscles and nerves of the head and neck, and
// what a healthy mouth looks like next to a diseased one. Its stations: 0 the
// demonstration table (the typodont, and a sectioned tooth model), 1 the dental chair
// (Marcus, the patient actor), 2 the instrument tray (Linh). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'dh201-1',
    title: 'Teeth: names, numbers and surfaces',
    minutes: 13,
    goals: [
      'Name the four kinds of teeth and how many an adult has of each',
      'Read a tooth number in the Universal Numbering System',
      'Name the five surfaces of a tooth and the direction each one faces',
    ],
    steps: [
      {
        say: "Welcome to the Dental Clinic. I'm Professor Nakagawa. I cleaned teeth for twenty years, and none of it works unless you can say exactly which tooth.",
        board: {
          title: 'DH 201 · Lesson 1: Teeth',
          lines: [
            'Four kinds of teeth, and what each is for',
            'Numbers: the Universal system, 1 to 32',
            'Surfaces: which side of the tooth?',
            'Today: say where, so anyone can find it',
          ],
        },
      },
      { say: 'Picture a dentist saying, "There is a cavity on the tooth in the back, on the left." Which one? Which side of it? Nobody can chart that.' },
      { say: 'So dental teams use a shared language: a name, a number and a surface for every spot in the mouth. You will use it all day, every day.' },
      {
        say: 'An adult has up to 32 permanent teeth in two arches: 16 in the upper jaw, the maxilla, and 16 in the lower, the mandible.',
        board: {
          title: 'The four kinds of teeth (adult, whole mouth)',
          lines: [
            'Incisors: 8 · cut, like scissors',
            'Canines: 4 · tear and grip; the longest root',
            'Premolars: 8 · crush and tear',
            'Molars: 12 · grind (4 of these are wisdom teeth)',
          ],
        },
      },
      { say: 'Count one quarter of the mouth, a quadrant. Each has two incisors, one canine, two premolars and three molars. That is 8, and four quadrants make 32.' },
      { say: 'The third molars are the wisdom teeth. Many people never grow all four, and many have them removed, so 28 is a common count too.' },
      {
        check: {
          ask: 'A patient has all 32 permanent teeth. How many premolars does the patient have in the whole mouth?',
          replies: ['4', '8', '12', '16'],
          right: 1,
          why: 'Two premolars in each of four quadrants makes 8. Twelve is the number of molars, and four is the number of canines.',
        },
      },
      {
        say: 'Now the numbers. In the U.S. we use the Universal Numbering System: 1 to 32, always in the same path around the mouth.',
        board: {
          title: 'Universal Numbering System',
          lines: [
            'Start: upper RIGHT third molar = #1',
            'Across the top to upper LEFT third molar = #16',
            'Drop down: lower LEFT third molar = #17',
            'Across the bottom to lower RIGHT third molar = #32',
            'Midline: #8 | #9 above, #24 | #25 below',
          ],
        },
      },
      { say: 'Here is the trap. Right and left are the PATIENT\'s right and left. Facing a patient, their right side is on your left.' },
      { say: 'So #8 is the upper right central incisor and #9 is the upper left central incisor. They meet at the midline, the two front teeth.' },
      {
        say: 'Children have 20 primary teeth, the baby teeth. They use letters A to T on the same path: A is upper right, T is lower right.',
        board: {
          title: 'Baby teeth (primary), 20 in all',
          lines: [
            'Letters A to T, same path as the numbers',
            'No premolars: 8 incisors, 4 canines, 8 molars',
            'E and F: upper central incisors',
            'O and P: lower central incisors',
          ],
        },
      },
      {
        check: {
          ask: "The chart says tooth #11 has a chip. Facing the patient, which tooth is it?",
          replies: ['Upper right canine', 'Upper left canine', 'Lower left canine', 'Upper left lateral incisor'],
          right: 1,
          why: '#9 and #10 are the upper left central and lateral incisors, so #11 is the upper left canine. The upper right canine is #6.',
        },
      },
      {
        say: 'Every tooth has surfaces, and each is named by what it faces. These words are the same on every tooth.',
        board: {
          title: 'Surfaces of a tooth',
          lines: [
            'Mesial: toward the midline, along the arch',
            'Distal: away from the midline, along the arch',
            'Facial: toward the lips or cheek (labial / buccal)',
            'Lingual: toward the tongue (upper teeth: palatal)',
            'Biting: occlusal (back teeth) or incisal (front edge)',
          ],
        },
      },
      { say: 'A front tooth\'s facial side is labial, facing the lip. A back tooth\'s is buccal, facing the cheek. Same direction, different name.' },
      { say: 'Fillings are charted by surface. "MOD" means mesial, occlusal and distal: a filling that wraps over the top and down both sides.' },
      {
        lab: {
          title: 'Number the typodont',
          at: 0,
          intro: 'Come to the demonstration table. This is the typodont, a model jaw. We are going to find teeth by number and surface.',
          steps: [
            {
              do: 'Count the teeth on the typodont',
              see: 'Sixteen in the upper arch and sixteen in the lower: 32 in all, with the four wisdom teeth in the back corners. The two arches are the maxilla and mandible.',
            },
            {
              do: 'Find the tooth where the numbering begins',
              ask: 'The Universal System starts at #1. Which tooth is it?',
              replies: ['Upper right third molar', 'Upper left third molar', 'Lower right third molar'],
              right: 0,
              why: 'It starts at the upper RIGHT third molar (patient\'s right) and runs across the top. The lower right third molar is #32, where it ends.',
            },
            {
              do: 'Find #9 and look across the midline',
              see: '#9 is the upper left central incisor, touching #8 at the midline. Count along the lower arch the same way and #24 and #25 meet at the lower midline.',
            },
            {
              do: "Read the chart: cavity on #19, side toward #18",
              ask: '#19 is the lower left first molar, and #18 is the tooth behind it. Which surface of #19 faces #18?',
              replies: ['Mesial', 'Distal', 'Lingual'],
              right: 1,
              why: 'Behind the first molar is farther from the midline, and that direction is distal. The side toward the midline, facing #20, is mesial.',
            },
            {
              do: 'Name the biting edge of #8',
              ask: 'What do we call the biting surface of a front tooth?',
              replies: ['Occlusal', 'Incisal', 'Labial'],
              right: 1,
              why: 'Front teeth bite with an incisal edge. Occlusal is the biting surface of premolars and molars. Labial is the surface facing the lip.',
            },
          ],
          record: 'In your own words: how would you tell a colleague exactly where a cavity is, using a number and a surface?',
          after: 'Number and surface: that is a complete address. Every chart you write will use it.',
        },
      },
      {
        solve: {
          title: 'Find the lower right first molar',
          prompt: 'The lower right quadrant runs from the midline back: #25 is the central incisor and #32 is the wisdom tooth. What is the Universal number of the lower right FIRST molar?',
          answer: 30,
          hints: [
            'List them from the midline: #25 central, #26 lateral, #27 canine, #28 and #29 premolars.',
            'After #29 come the three molars: first, second, third. The third molar is #32, so work back from it: #32, #31, then the first molar.',
          ],
          solution: 'From #25: central 25, lateral 26, canine 27, first premolar 28, second premolar 29, first molar 30, second molar 31, third molar 32. The answer is #30.',
          after: 'Number 30 is a first molar, one of the teeth most often filled. Its deep grooves hold plaque.',
        },
      },
      {
        note: {
          prompt: 'Write the Universal numbers of your own four wisdom teeth, or note if one is missing, and the tooth you would call your "front" teeth.',
          example: 'Mine are #1, #16, #17 and #32. My front teeth are the central incisors, #8, #9, #24 and #25.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An adult has up to 32 teeth: 8 incisors, 4 canines, 8 premolars and 12 molars, including the 4 wisdom teeth.',
      'The Universal Numbering System counts 1 to 32 from the upper right third molar, across the top and back along the bottom.',
      'Baby teeth: 20 of them, lettered A to T, with no premolars.',
      'Surfaces: mesial, distal, facial, lingual and biting (occlusal or incisal). Right and left are the patient\'s.',
    ],
    words: [
      { term: 'maxilla', means: 'the upper jaw' },
      { term: 'mandible', means: 'the lower jaw' },
      { term: 'quadrant', means: 'one quarter of the mouth: upper right, upper left, lower left or lower right' },
      { term: 'mesial', means: 'the tooth surface facing toward the midline, along the arch' },
      { term: 'distal', means: 'the tooth surface facing away from the midline, along the arch' },
      { term: 'occlusal', means: 'the biting surface of a premolar or molar' },
      { term: 'incisal', means: 'the biting edge of a front tooth' },
    ],
    homework: {
      deed: 'Chart your own teeth by number and surface',
      how: 'Print or draw the Universal Numbering chart. Using a bathroom mirror and good light, write the number and name of every tooth you can see. Mark any wisdom teeth you have, and note which of your teeth have fillings and which surfaces they cover. Remember: your right is the chart\'s right.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'dh201-2',
    title: 'The tooth, gums and bone',
    minutes: 13,
    goals: [
      'Name the layers of a tooth and what each one does',
      'Name the tissues that hold a tooth in the jaw',
      'Describe the parts of healthy gum tissue and when teeth erupt',
    ],
    steps: [
      {
        say: 'A tooth is not one hard lump. It is layers, each made for a different job. Learn them and you will understand why teeth hurt and why they decay.',
        board: {
          title: 'DH 201 · Lesson 2: Tooth, gums, bone',
          lines: [
            'Layers of the tooth: enamel, dentin, pulp, cementum',
            'The support: ligament and bone',
            'The gums, and the groove beside the tooth',
            'When teeth form and come in',
          ],
        },
      },
      { say: 'What you see in the mouth, the crown, is only part of a tooth. The root is hidden in the jawbone, and it can be as long as the crown or longer.' },
      {
        say: 'Start at the outside and work in.',
        board: {
          title: 'Layers of a tooth',
          lines: [
            'Enamel: covers the crown; about 96% mineral; no living cells',
            'Dentin: under the enamel; about 70% mineral; yellowish',
            'Pulp: the soft core; nerves and blood vessels',
            'Cementum: thin bone-like layer covering the root',
          ],
        },
      },
      { say: 'Enamel is the hardest substance in your body. But it has no living cells, so once it is lost, the body cannot regrow it.' },
      { say: 'Dentin is softer and full of tiny tubes that run toward the pulp. Cold or sweet things move fluid in them, and that is the zing of a sensitive tooth.' },
      {
        check: {
          ask: 'A patient\'s gums have receded and cold water makes a root surface zing. Which layer is now exposed?',
          replies: ['Enamel', 'Dentin', 'Pulp', 'Alveolar bone'],
          right: 1,
          why: 'Enamel covers only the crown. Root surfaces are covered by thin cementum, and once that wears or gums recede, the dentin tubes are open to cold. The pulp is deeper.',
        },
      },
      { say: 'The pulp holds the nerve and blood supply. When decay or injury reaches it, it swells inside a rigid chamber, and that is the throbbing toothache.' },
      {
        say: 'Now, what holds the tooth in? Not the gum. The root is anchored by three tissues working together.',
        board: {
          title: 'The support of a tooth',
          lines: [
            'Cementum: covers the root surface',
            'Periodontal ligament (PDL): fibers from root to bone',
            'Alveolar bone: the jawbone socket around the root',
            'Together with the gums: the periodontium',
          ],
        },
      },
      { say: 'The ligament is a tiny sling, only a fraction of a millimeter wide. It lets a healthy tooth give a little under biting and sends pressure signals.' },
      {
        say: 'Gum tissue is called gingiva. It has parts, and you will point to each of them on a patient.',
        board: {
          title: 'The gingiva',
          lines: [
            'Free gingiva: the collar around the neck of the tooth',
            'Sulcus: the groove between free gingiva and tooth',
            'Attached gingiva: firm, bound to bone, stippled',
            'Papilla: the point of gum between two teeth',
            'Mucogingival line: where gum meets loose lining',
          ],
        },
      },
      { say: 'The sulcus is a shallow groove. In health it measures about one to three millimeters, which is why the number matters so much next term.' },
      { say: 'Where crown enamel meets root cementum is the cementoenamel junction, the CEJ. Healthy gum covers it. You will watch where the gum sits.' },
      {
        lab: {
          title: 'The cut-open tooth',
          at: 0,
          intro: 'Back at the demonstration table. Here is a model of a molar cut in half, set in a jaw with gum and bone. Let us read it.',
          steps: [
            {
              do: 'Look at the outermost layer of the crown',
              see: 'A thin, pale, glassy cap over the crown, thickest on the chewing surface. It is enamel. It ends where the root begins, at the neck of the tooth.',
            },
            {
              do: 'Trace the yellow layer inward',
              see: 'Under the enamel is a thicker yellowish layer with fine lines running toward the center. That is dentin, and the fine lines are its tubes.',
            },
            {
              do: 'Find the red-and-blue core',
              ask: 'The model paints a core with a red and a blue thread in the root canals. What is it?',
              replies: ['Pulp, with its blood vessels and nerve', 'Cementum', 'Periodontal ligament'],
              right: 0,
              why: 'Pulp is the living center, with blood vessels and nerve running in through the root tip. A root canal treatment cleans this space out.',
            },
            {
              do: 'Find what lies between root and bone',
              see: 'A thin band between the root surface and the socket wall, with fibers running across it like threads. That is the periodontal ligament, the sling.',
            },
            {
              do: 'Place the gum edge',
              ask: 'In this healthy model, where does the free gingiva sit in relation to the CEJ?',
              replies: ['Just above it, covering it', 'Halfway down the root', 'Far above it, on the crown'],
              right: 0,
              why: 'In a healthy mouth the margin of the gum sits at or just above the CEJ and covers it. A gum margin that has moved down the root is recession.',
            },
          ],
          record: 'In your own words: trace the path from the surface of a tooth to its nerve, naming each layer.',
          after: 'Enamel, dentin, pulp. A cavity is a race along that path. A hygienist stops it early.',
        },
      },
      {
        check: {
          ask: 'Which tissue is the firm, pink, orange-peel-textured part of the gum, bound tightly to the bone beneath?',
          replies: ['Free gingiva', 'Alveolar mucosa', 'Attached gingiva', 'Papilla'],
          right: 2,
          why: 'Attached gingiva is firm and stippled because it is bound to bone. Alveolar mucosa, past the mucogingival line, is looser and redder.',
        },
      },
      {
        say: 'Teeth also have a timeline. You will be asked by parents, "Is this normal?" and these dates are your answer.',
        board: {
          title: 'When teeth come in (erupt)',
          lines: [
            'Baby teeth: first at about 6 months, all 20 by about age 3',
            'Permanent first molars: about age 6, behind the babies',
            'Permanent incisors: about ages 6 to 8',
            'Second molars: about age 12',
            'Wisdom teeth: about 17 to 21, if at all',
          ],
        },
      },
      { say: 'The first permanent molar, at about six, is the "six-year molar". It replaces no baby tooth, so parents often think it is one and neglect it.' },
      { say: 'These ages vary a lot between healthy children. One late tooth is rarely worrying. A long delay in the whole pattern is a reason to ask the dentist.' },
      {
        solve: {
          title: 'Name the root cover',
          prompt: 'One tissue is a thin bone-like layer that covers the ROOT of the tooth and gives the periodontal ligament fibers something to attach to. Which tissue is it? One word.',
          answer: 'cementum',
          hints: [
            'It is not the enamel (crown) and not the dentin (the bulk underneath).',
            'Its name sounds like cement: it is what the ligament fibers are cemented to. The word starts with "cem".',
          ],
          solution: 'The root is covered by cementum. The ligament fibers run from the cementum to the alveolar bone, anchoring the tooth.',
          after: 'Cementum: that is the one a receding gum exposes, and it wears away much more easily than enamel.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a toothache throb, and why can enamel never be regrown once it is lost?',
          look: ['pulp', 'enamel', 'cells', 'nerve', 'regrow'],
          model: 'The pulp, with its nerve and blood vessels, sits in a closed chamber. When it is inflamed it swells with nowhere to go, so it pounds. Enamel has no living cells, so the body cannot rebuild it. Only remineralizing it with minerals from saliva or fluoride can repair early damage.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A tooth has enamel on the crown, dentin beneath, pulp in the center and cementum on the root.',
      'The root is held in its bony socket by the periodontal ligament. The gums, ligament, cementum and bone are the periodontium.',
      'Healthy gingiva has free and attached parts, a sulcus of about 1 to 3 mm, and sits at or just above the CEJ.',
      'Baby teeth begin to come in around 6 months, and the first permanent molars arrive at about age 6.',
    ],
    words: [
      { term: 'enamel', means: 'the hard, mineral outer layer of the crown, with no living cells' },
      { term: 'dentin', means: 'the layer under the enamel and cementum, with tiny tubes to the pulp' },
      { term: 'pulp', means: 'the living center of the tooth, holding nerve and blood vessels' },
      { term: 'cementum', means: 'the thin bone-like layer that covers the root' },
      { term: 'periodontal ligament', means: 'the fibers that hold the root to the bone and let it give a little' },
      { term: 'sulcus', means: 'the shallow groove between the free gum and the tooth' },
      { term: 'CEJ', means: 'cementoenamel junction: where the enamel of the crown meets the cementum of the root' },
      { term: 'erupt', means: 'for a tooth to push through the gum into the mouth' },
    ],
    homework: {
      deed: 'Draw a labeled tooth and its supports from memory',
      how: 'On paper, draw a molar cut in half with its gum and bone. Label enamel, dentin, pulp, cementum, the periodontal ligament, alveolar bone, the sulcus and the CEJ. Then check your drawing against a diagram from the American Dental Association or a library book, and fix what you missed.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'dh201-3',
    title: 'Head and neck muscles and nerves',
    minutes: 14,
    goals: [
      'Name the four muscles of chewing and what the jaw joint does',
      'Name the three branches of the trigeminal nerve',
      'Say which nerves feel the upper teeth, the lower teeth and the tongue',
    ],
    steps: [
      {
        say: 'You will work in a space the size of a mouth, next to a nerve that carries pain. Today is the map: what moves the jaw, and what feels.',
        board: {
          title: 'DH 201 · Lesson 3: Muscles and nerves',
          lines: [
            'The jaw joint and the muscles of chewing',
            'Muscles of the face and cheek',
            'The trigeminal nerve, V',
            'Nerves of upper teeth, lower teeth and tongue',
          ],
        },
      },
      { say: 'Start with the joint. The temporomandibular joint, the TMJ, sits in front of each ear. Rest a fingertip there, open wide, and you will feel it move.' },
      { say: 'It does two jobs: it rotates like a hinge to open a little, then glides forward to open wide. The glide is also where a joint can click.' },
      {
        say: 'Four pairs of muscles do the chewing. They are called the muscles of mastication.',
        board: {
          title: 'Muscles of mastication (all supplied by V3)',
          lines: [
            'Masseter: cheek to angle of jaw; closes, very strong',
            'Temporalis: fan on the temple; closes, pulls back',
            'Medial pterygoid: inside the angle; closes',
            'Lateral pterygoid: deep; opens and moves the jaw forward',
          ],
        },
      },
      { say: 'You can feel two. Clench and touch the back corner of your jaw: that bulge is the masseter. Clench again with a hand on your temple: temporalis.' },
      { say: 'The pterygoids sit deep, behind the upper molars. A jaw that swings to one side when opening can point to a problem in the joint or a muscle.' },
      {
        check: {
          ask: 'A patient clenches their teeth hard. Which muscle bulges at the back corner of the cheek, over the angle of the jaw?',
          replies: ['Temporalis', 'Buccinator', 'Masseter', 'Lateral pterygoid'],
          right: 2,
          why: 'The masseter runs from the cheekbone to the angle of the jaw and bulges when you clench. Temporalis is higher, at the temple. The lateral pterygoid is deep and opens the jaw.',
        },
      },
      {
        say: 'The muscles of expression are different. They are thin, they attach to skin, and the facial nerve, cranial nerve VII, moves all of them.',
        board: {
          title: 'Face muscles and the facial nerve (CN VII)',
          lines: [
            'Orbicularis oris: rings the lips; closes and purses',
            'Buccinator: the cheek wall; holds food between the teeth',
            'Zygomaticus: lifts the corner of the mouth in a smile',
            'Sudden droop on one side of the face: get medical help at once',
          ],
        },
      },
      { say: 'Two more you will palpate, or feel: the sternocleidomastoid, the big neck strap to the collarbone, and the trapezius. The accessory nerve moves both.' },
      {
        say: 'Now the nerve every hygienist must know. The trigeminal nerve, V, brings feeling from the face, mouth and teeth. It has three branches.',
        board: {
          title: 'Trigeminal nerve (CN V), three branches',
          lines: [
            'V1 ophthalmic: forehead and eye. Not the mouth.',
            'V2 maxillary: upper teeth, upper lip, palate, midface',
            'V3 mandibular: lower teeth, lower lip, chin, tongue (feeling)',
            'V3 also moves the muscles of chewing',
          ],
        },
      },
      { say: 'The upper teeth are fed by V2, through the superior alveolar nerves. A dentist can numb one tooth with a small injection beside its root.' },
      { say: 'The lower teeth are fed by the inferior alveolar nerve, from V3. It runs inside the jaw in a canal and exits at the chin as the mental nerve.' },
      { say: 'The tongue is split by job. The lingual nerve, from V3, gives feeling. The facial nerve carries front taste. The hypoglossal nerve, XII, moves it.' },
      {
        check: {
          ask: 'After a lower jaw injection, a patient says the lip and chin on that side feel numb. Which nerve was reached?',
          replies: ['Superior alveolar', 'Inferior alveolar', 'Facial', 'Ophthalmic'],
          right: 1,
          why: 'The inferior alveolar nerve supplies the lower teeth and, through its mental branch, the lower lip and chin. The superior alveolar serves upper teeth.',
        },
      },
      {
        lab: {
          title: 'Feel the muscles, trace the nerves',
          at: 1,
          intro: 'Come to the dental chair. Marcus is our patient today, and he has agreed to be examined. Wash your hands first, then we begin.',
          steps: [
            {
              do: 'Ask Marcus to clench his teeth',
              see: 'A firm bulge swells over the angle of his jaw and another at his temple. Both soften when he relaxes. Those are masseter and temporalis.',
            },
            {
              do: 'Ask him to open wide, then close',
              see: 'His jaw drops straight down and returns straight up. If it swung to one side or clicked painfully, you would write that on the chart.',
            },
            {
              do: 'Ask him to smile, then purse his lips',
              ask: 'Both sides rise equally in his smile. What would a sudden droop on one side suggest?',
              replies: ['A problem with the facial nerve', 'A problem with the trigeminal V3', 'Nothing, faces are asymmetric'],
              right: 0,
              why: 'The facial nerve (CN VII) moves the muscles of expression. A sudden droop on one side needs medical attention at once, so tell the dentist right away.',
            },
            {
              do: 'Imagine Marcus had a lower jaw injection',
              ask: 'Marcus\'s lower lip and the side of his tongue feel thick. Which two nerves were numbed?',
              replies: ['Inferior alveolar and lingual', 'Facial and hypoglossal', 'Superior alveolar and mental'],
              right: 0,
              why: 'A lower jaw block often reaches the inferior alveolar nerve (lip, chin, teeth) and the lingual nerve beside it (the tongue). Both are V3.',
            },
            {
              do: 'Tell Marcus what to avoid until the numbness wears off',
              see: 'You tell him: do not chew, and take care not to bite his cheek, lip or tongue. Numb tissue feels no pain. Children are especially likely to bite themselves.',
            },
          ],
          record: 'In your own words: which nerve would you suspect for a numb lower lip, and why does this matter for the patient afterward?',
          after: 'Good. Knowing the nerve means you can warn your patient before they hurt themselves.',
        },
      },
      {
        solve: {
          title: 'Which cranial nerve?',
          prompt: 'The inferior alveolar nerve, which feels the lower teeth, is a branch of a larger cranial nerve. Type that cranial nerve\'s name (or its number).',
          answer: 'trigeminal',
          accept: ['5', 'V', 'CN V', 'cranial nerve V', 'cranial nerve 5', 'the trigeminal nerve', 'trigeminal nerve'],
          hints: [
            'It has three branches, V1, V2 and V3. The lower teeth are served by V3.',
            'The name starts with "tri-", because it has three branches. It is cranial nerve number 5.',
          ],
          solution: 'The inferior alveolar nerve is a branch of the mandibular nerve, V3, which belongs to the trigeminal nerve, cranial nerve V.',
          after: 'The trigeminal. Every injection you will watch a dentist give is aimed at one of its branches.',
        },
      },
      {
        note: {
          prompt: 'Write the three branches of the trigeminal in order, V1, V2, V3, and next to each the part of the face it feels.',
          example: 'V1: forehead and eye. V2: upper teeth, upper lip, midface. V3: lower teeth, lower lip, chin, tongue.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The TMJ hinges then glides. Masseter, temporalis, and the medial pterygoid close the jaw. The lateral pterygoid opens it.',
      'The facial nerve (VII) moves the muscles of expression. The trigeminal (V) supplies the muscles of chewing and the feeling of the mouth.',
      'V2 feels the upper teeth. V3, through the inferior alveolar and lingual nerves, feels the lower teeth, lip, chin and tongue.',
      'A numb lip or tongue after treatment is expected. Tell the patient not to chew or bite it.',
    ],
    words: [
      { term: 'TMJ', means: 'the temporomandibular joint, the jaw joint in front of the ear' },
      { term: 'mastication', means: 'chewing' },
      { term: 'masseter', means: 'the strong cheek muscle that closes the jaw' },
      { term: 'trigeminal nerve', means: 'cranial nerve V; it feels the face and mouth and moves the chewing muscles' },
      { term: 'facial nerve', means: 'cranial nerve VII; it moves the muscles of expression' },
      { term: 'inferior alveolar nerve', means: 'the V3 branch that supplies the lower teeth, lip and chin' },
      { term: 'palpate', means: 'to examine by feeling with the fingers' },
    ],
    homework: {
      deed: 'Find your own masseter, temporalis and TMJ',
      how: 'In a mirror, clench your teeth and feel the bulges at the back corner of your cheek and at your temple. Rest a fingertip in front of each ear and slowly open and close. Write what you feel: smooth or clicking, even or one side first. Then sketch the three branches of the trigeminal nerve on a drawing of a face from memory.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'dh201-4',
    title: 'Healthy versus diseased tissue',
    minutes: 14,
    goals: [
      'Describe healthy gum tissue and tell it from gingivitis',
      'Recognize common normal variations that need no treatment',
      'Know which findings need a dentist\'s eyes, and how to report them',
    ],
    steps: [
      {
        say: 'Everything so far was so you could do this: look at a mouth and know what is wrong. You can only spot abnormal if you know normal cold.',
        board: {
          title: 'DH 201 · Lesson 4: Healthy and diseased',
          lines: [
            'How to describe what you see',
            'Healthy gums, and gums with gingivitis',
            'Normal variations: not disease',
            'Red flags: what the dentist must see',
          ],
        },
      },
      { say: 'First, the rule of the job. In the U.S. the dentist diagnoses. Your job is to look carefully, describe exactly, record it and tell the dentist.' },
      {
        say: 'Describe any finding in the same few ways. Do not write "weird spot". Write something another professional could picture.',
        board: {
          title: 'Describing a finding',
          lines: [
            'Where: tooth number or named area',
            'Color: pink, red, white, brown, blue-black',
            'Size: in millimeters, measured, not guessed',
            'Surface: smooth, rough, raised, ulcer, bleeding',
            'How long: since when, and is it changing?',
          ],
        },
      },
      { say: 'The exam moves outside to inside: face and neck first, then lips, cheeks, tongue, floor of the mouth, palate, throat, gums and teeth.' },
      { say: 'Outside, you feel the lymph nodes under the jaw and down the neck. Healthy ones are small, soft, movable and painless. Hard, fixed ones get reported.' },
      {
        say: 'Now the gums. Memorize what healthy gum looks like, because everything else is a departure from it.',
        board: {
          title: 'Healthy gingiva',
          lines: [
            'Color: coral pink (darker if the patient has more pigment)',
            'Texture: firm, stippled like orange peel',
            'Margin: thin, scalloped, knife-edge',
            'Papilla: fills the space between teeth',
            'No bleeding when probed or brushed',
          ],
        },
      },
      { say: 'Normal gum color depends on the patient. Darker brown patches from natural pigment are common and healthy. Do not call them disease.' },
      {
        say: 'Gingivitis is inflammation of the gums only. It is what happens when plaque sits at the gum line. Next class we study why. Today, just recognize it.',
        board: {
          title: 'Gingivitis: what you see',
          lines: [
            'Color: red or deep red',
            'Texture: smooth, shiny, swollen (no stippling)',
            'Margin: rounded, puffy; papilla bulging',
            'Bleeds easily when touched or brushed',
            'Bone is intact, so it is reversible',
          ],
        },
      },
      { say: 'Periodontitis goes deeper. It destroys ligament and bone, so gums pull away and pockets form. Lost bone does not grow back on its own.' },
      {
        check: {
          ask: 'A patient\'s lower gums are red, shiny and puffy, and bleed when touched. X-rays show normal bone. What is the best description?',
          replies: ['Gingivitis, which is reversible', 'Normal pigmentation', 'Periodontitis with bone loss', 'A sign of oral cancer'],
          right: 0,
          why: 'Red, swollen, bleeding gums with healthy bone is gingivitis. Periodontitis needs loss of attachment and bone. The dentist confirms the diagnosis.',
        },
      },
      {
        say: 'Some odd-looking findings are normal. Know them so you do not alarm a patient, and so you can tell a dentist "this is the usual one".',
        board: {
          title: 'Normal variations',
          lines: [
            'Linea alba: white line on the cheek at the bite level',
            'Fordyce spots: tiny pale-yellow dots in lips and cheeks',
            'Torus palatinus: bony lump in the middle of the hard palate',
            'Fissured tongue: deep grooves; geographic tongue: map patches',
            'Melanin pigment in the gums',
          ],
        },
      },
      {
        check: {
          ask: 'A painless, hard, bony lump sits in the exact middle of the roof of the mouth. It has been there for years and does not change. Likely?',
          replies: ['Oral cancer', 'An abscess', 'Torus palatinus, a normal variation', 'A cold sore'],
          right: 2,
          why: 'A torus palatinus is a harmless bony growth in the midline. Record it and its size. A lump that is changing, painful or ulcerated is a different story.',
        },
      },
      {
        say: 'Now the red flags. A white or red patch that you cannot explain is a reason to look twice.',
        board: {
          title: 'Red flags: tell the dentist',
          lines: [
            'A sore or patch that has not healed in 2 weeks',
            'White patch that will not wipe off: leukoplakia',
            'Red velvety patch: erythroplakia (higher risk)',
            'Lump, hard node, numbness, or trouble swallowing',
            'Loose teeth without gum disease',
          ],
        },
      },
      { say: 'Oral cancer most often shows on the side of the tongue or the floor of the mouth. Tobacco, heavy alcohol and HPV raise the risk.' },
      { say: 'A white patch that wipes off with gauze, leaving a red spot, is usually yeast, called candidiasis. One that will not wipe off needs a closer look.' },
      {
        lab: {
          title: 'Look, feel and report',
          at: 1,
          intro: 'Back to the chair. Marcus, open wide. Gloves on, light on. We are going to do what you will do hundreds of times: look and report.',
          steps: [
            {
              do: 'Look at Marcus\'s front gums',
              see: 'Coral pink, firm with a stippled surface, thin scalloped margins, and the papillae filling every gap. No redness, no bleeding. This is healthy gingiva.',
            },
            {
              do: 'Compare a second patient\'s front gums',
              ask: 'Linh shows you a second patient: red, shiny, puffy gums that bleed on touch, and no bone loss on the film. What do you report?',
              replies: ['Gingivitis', 'Healthy gingiva', 'Leukoplakia'],
              right: 0,
              why: 'Red, swollen, shiny gums that bleed with no bone loss are gingivitis. Leukoplakia is a white patch, and healthy gum is not swollen or bleeding.',
            },
            {
              do: 'Roll back Marcus\'s cheek and look along the bite line',
              see: 'A faint white line along the cheek where the teeth meet. It is the linea alba. It does not wipe off and it has been there for years. Normal.',
            },
            {
              do: 'Examine the side of Marcus\'s tongue',
              ask: 'There is a 1 cm rough white patch on the side. Gauze does not wipe it off, and Marcus says it has been there for a month. What do you do?',
              replies: ['Record it with its size and location, and show the dentist today', 'Tell him to rinse with mouthwash and return in a year', 'Say it is probably thrush and move on'],
              right: 0,
              why: 'A white patch that does not wipe off and has lasted more than two weeks, on the side of the tongue, must be recorded and shown to the dentist today.',
            },
            {
              do: 'Feel under the jaw and down the side of the neck',
              see: 'You find a few small, soft, movable nodes that do not hurt when pressed. That is normal. You record "no abnormal nodes palpated".',
            },
          ],
          record: 'In your own words: write how you would describe the tongue patch to the dentist in two sentences.',
          after: 'Where, how big, what color, how long. That is a report a dentist can act on.',
        },
      },
      {
        solve: {
          title: 'When to refer',
          prompt: 'A patient has a sore inside the cheek. The usual rule is that a sore or patch that has not healed in how many weeks must be shown to the dentist? Type the number.',
          answer: 2,
          hints: [
            'Most minor mouth sores such as a bitten cheek heal within a week or so.',
            'The common rule is two weeks. After that, it must be looked at.',
          ],
          solution: 'A sore or patch that has not healed within about two weeks should be examined by the dentist, because early oral cancer can look like a small sore.',
          after: 'Two weeks. Patients will quote you on that one, so say it clearly.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell gingivitis from healthy gums, and what would make you flag a finding for the dentist?',
          look: ['red', 'swollen', 'bleed', 'two weeks', 'dentist'],
          model: 'Healthy gums are pink, firm and stippled with thin knife-edge margins and no bleeding. Gingivitis is red, shiny and puffy and bleeds easily. I would flag anything unusual that I cannot explain, such as a white or red patch, a lump, a hard lymph node, or a sore that has not healed in two weeks.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Describe a finding by where, color, size, surface and how long. The hygienist records and reports; the dentist diagnoses.',
      'Healthy gingiva is coral pink, firm, stippled, with thin margins, and does not bleed. Gingivitis is red, shiny, puffy and bleeds.',
      'A linea alba, Fordyce spots, a torus and melanin pigment are normal variations.',
      'A sore or patch not healed in two weeks, a white patch that will not wipe off, a red patch or a hard node goes to the dentist.',
    ],
    words: [
      { term: 'gingivitis', means: 'inflammation of the gums with no loss of bone; it can be reversed' },
      { term: 'periodontitis', means: 'gum disease that destroys the ligament and bone around the teeth' },
      { term: 'stippling', means: 'the fine orange-peel texture of healthy attached gingiva' },
      { term: 'leukoplakia', means: 'a white patch in the mouth that cannot be wiped off' },
      { term: 'erythroplakia', means: 'a red velvety patch in the mouth, with a higher risk of cancer' },
      { term: 'linea alba', means: 'a normal white line on the cheek where the teeth bite' },
      { term: 'torus', means: 'a harmless bony bump in the palate or the inside of the lower jaw' },
    ],
    homework: {
      deed: 'Do a careful self-exam of your own mouth and neck',
      how: 'In good light with a mirror, check your lips, cheeks, tongue (top, sides, under), the floor of the mouth, palate and gums. Feel along your jaw and neck for lumps. Write down anything unusual in the where, color, size, surface and how-long format, and what is normal for you. If anything has lasted more than two weeks, make a dentist appointment.',
      link: 'https://www.nidcr.nih.gov',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'dh201-5',
    title: 'Charting a mouth from a call-out',
    minutes: 13,
    goals: [
      'Turn a spoken finding into a chart entry with a number and a surface',
      'Catch the right-and-left, neighbor and surface mistakes people really make',
      'Chart missing, baby and restored teeth so any team member reads them the same way',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the language of teeth. Now you use it fast, the way you will at the chair: the dentist talks, you write.',
        board: {
          title: 'DH 201 · Practice: Charting',
          lines: [
            'The dentist calls it out, you chart it',
            'Number first, then surfaces, then the finding',
            'Three mistakes, and how to catch each',
            'Then you try it on Marcus',
          ],
        },
      },
      { say: 'Here is a real call-out: “Number 14, mesial-occlusal, decay.” Four ideas in one breath, and you must chart it without asking for a repeat.' },
      {
        say: 'Always take it in the same order, so your hand knows what comes next.',
        board: {
          title: 'Taking a call-out',
          lines: [
            '1. Tooth number: 14',
            '2. Surfaces: mesial and occlusal (MO)',
            '3. The finding: decay, filling, crack, missing',
            '4. Read it back: “Fourteen, MO, decay?”',
          ],
        },
      },
      { say: 'Let the dentist finish before you write. A half-heard number is how mistakes start, so wait for the whole call-out, then chart it.' },
      { say: 'The read-back is not optional. A wrong tooth number on a chart can end with work done on the wrong tooth. Say it back out loud, every time.' },
      { say: 'Many offices color the chart: red for work still needed, blue for work already done. Offices differ, so ask for the rule on your first day.' },
      {
        say: 'Mistake one is right and left. They are always the patient’s, never yours.',
        board: {
          title: 'Mistake 1: right and left',
          lines: [
            'The patient’s right is on YOUR left when you face them',
            'Most paper charts are drawn that way: #1 sits at top left',
            'Upper right is 1 to 8, upper left 9 to 16',
            'Lower left is 17 to 24, lower right 25 to 32',
          ],
        },
      },
      { say: 'Mistake two is mixing up neighbors. Teeth 18 and 19 look alike on paper, and so do 30 and 31. Count out from the midline instead of trusting memory.' },
      {
        check: {
          ask: 'The dentist calls, “Number 21, distal, decay.” Which tooth is that, and which side of it?',
          replies: [
            'Lower right first premolar, the side toward the midline',
            'Lower left canine, the side toward the lips',
            'Lower left first premolar, the side toward the molars',
            'Upper left first premolar, the side toward the molars',
          ],
          right: 2,
          why: 'Lower left runs 24 central, 23 lateral, 22 canine, 21 first premolar. Distal faces away from the midline, toward the molars. The lower right is 25 to 32.',
        },
      },
      { say: 'Leave no blanks. A chart with gaps is a chart nobody can trust, so every tooth is marked: present, missing or restored.' },
      {
        say: 'Mistake three is a surface that does not exist on that tooth.',
        board: {
          title: 'Mistake 3: the wrong surface word',
          lines: [
            'Front teeth have an incisal edge, not an occlusal surface',
            'Cheek side: labial on front teeth, buccal on back teeth',
            'Tongue side: lingual, but palatal on upper teeth',
            'MOD means three surfaces: mesial, occlusal, distal',
          ],
        },
      },
      { say: 'Baby teeth are lettered A to T. A child of about six to twelve has both kinds, so the chart mixes letters and numbers, one label a tooth.' },
      {
        check: {
          ask: 'A seven-year-old has a new permanent first molar behind the last baby tooth in the lower right. What label goes on the new tooth?',
          replies: ['S', '#3', '#30', 'T'],
          right: 2,
          why: 'The lower right first molar is #30. S and T are the lower right baby molars. #3 is the upper right first molar.',
        },
      },
      { say: 'Charts are also read years later by people who were not in the room, so abbreviations must mean the same thing to everyone: MOD, DO, MO, and so on.' },
      { say: '“Missing” means no tooth is there, by exam or X-ray. A baby tooth still in place is not missing, and a tooth under the gum is unerupted.' },
      {
        check: {
          ask: 'You are charting a filling on the biting surface of the front tooth #8. What is the problem with “occlusal”?',
          replies: [
            'Nothing, occlusal works on every tooth',
            'Front teeth bite on an incisal edge, so it should read incisal',
            'It should say lingual',
            'It should say buccal',
          ],
          right: 1,
          why: 'Occlusal is the biting surface of premolars and molars. Front teeth cut with an incisal edge, so the right word is incisal.',
        },
      },
      {
        lab: {
          title: 'Chart from a call-out',
          at: 1,
          intro: 'Come to the dental chair. Marcus is back. I will call out findings and you chart them, then we check the chart together.',
          steps: [
            {
              do: 'Hear the first call-out',
              ask: 'I call: “Number 30, occlusal, existing filling.” Which tooth is it?',
              replies: ['Lower right first molar', 'Lower left first molar', 'Upper right first molar'],
              right: 0,
              why: '#30 is in the lower right quadrant, 25 to 32, and it is the first molar. The lower left first molar is #19, and the upper right is #3.',
            },
            {
              do: 'Chart the surface of the second call-out',
              ask: 'Next: “Number 9, mesial, decay.” Which way does that surface face?',
              replies: ['Away from the midline, toward #10', 'Toward the tongue', 'Toward the midline, toward #8'],
              right: 2,
              why: '#9 is the upper left central incisor. Its mesial side faces the midline, toward #8. Its distal side faces #10.',
            },
            {
              do: 'Count to a gap in the lower left back',
              see: 'You count from the wisdom tooth: #17 is there, #18 is there, #19 is a gap. You chart #19 as missing and read it back to the dentist.',
            },
            {
              do: 'Chart a filling on the second premolar above',
              ask: 'Marcus has a filling on the biting surface of his upper right second premolar. How do you chart it?',
              replies: ['#5, occlusal, existing filling', '#13, occlusal, existing filling', '#4, occlusal, existing filling'],
              right: 2,
              why: 'The upper right runs 1 third molar, 2, 3 first molar, 4 second premolar, 5 first premolar, 6 canine. The upper left second premolar is #13.',
            },
          ],
          record: 'In your own words: what do you say aloud before you write a call-out on the chart?',
          after: 'Read-backs feel slow for about a week, then they are automatic. They also protect the patient.',
        },
      },
      {
        solve: {
          title: 'How many teeth are present?',
          prompt: 'A patient’s chart shows #1, #16, #17, #32 and #5 as missing, and every other permanent tooth present. How many teeth are in the mouth?',
          answer: 27,
          hints: [
            'An adult has up to 32 permanent teeth.',
            'Five are missing, so take five away from 32.',
          ],
          solution: '32 − 5 = 27. #1, #16, #17 and #32 are the wisdom teeth and #5 is an upper right first premolar.',
          after: 'Twenty-seven. Counting present and missing teeth is the first line of every chart.',
        },
      },
      {
        solve: {
          title: 'Number the upper left second premolar',
          prompt: 'The dentist calls out “upper left second premolar, existing crown.” What is its Universal number? Type the number.',
          answer: 13,
          hints: [
            'The upper left starts at #9, the central incisor, next to the midline.',
            'Count out: 9 central, 10 lateral, 11 canine, 12 first premolar, then the second premolar.',
          ],
          solution: '9 central incisor, 10 lateral incisor, 11 canine, 12 first premolar, 13 second premolar. The answer is #13, and #14 is the first molar behind it.',
          after: 'Number 13. Counting from the midline never lets you down.',
        },
      },
      {
        note: {
          prompt: 'Write the four things you do for every call-out, in your own words, in the order you do them.',
          example: 'Number, surfaces, finding, read it back. Then I check that the surface exists on that tooth.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Take every call-out in the same order: tooth number, surfaces, the finding, then a read-back out loud.',
      'The big three mistakes are the patient’s right and left, neighboring numbers, and a surface word that does not fit the tooth.',
      'A child between about six and twelve has a chart with letters for baby teeth and numbers for permanent ones.',
      'Missing means no tooth is there. A baby tooth in place is not missing, and a tooth under the gum is unerupted.',
    ],
    words: [
      { term: 'call-out', means: 'findings spoken aloud by the dentist or hygienist for someone else to write on the chart' },
      { term: 'read-back', means: 'saying a call-out back to the speaker to confirm that it was heard correctly' },
      { term: 'restoration', means: 'a filling, crown or other repair of a tooth' },
      { term: 'caries', means: 'tooth decay' },
      { term: 'mixed dentition', means: 'the stage, about ages 6 to 12, when baby and permanent teeth are both present' },
      { term: 'unerupted', means: 'a tooth that has not yet come through the gum' },
    ],
    homework: {
      deed: 'Chart ten call-outs on a blank tooth chart',
      how: '1. On paper, draw two arches of 16 boxes and number them 1 to 32 along the Universal path, upper right to upper left, then lower left to lower right. 2. Write ten call-outs on ten different teeth, such as “Number 14, MO, decay” or “Number 8, incisal, chip.” Include one missing tooth and one filling. 3. Chart each one in pencil and say it aloud as a read-back. 4. Put the page away for an hour, then read the chart cold and check every number against the call-outs. Fix any slip and keep the page.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'dh201-6',
    title: 'Telling teeth apart: cusps, roots, landmarks',
    minutes: 13,
    goals: [
      'Identify a tooth from its size, cusps and roots',
      'Name the landmarks on a crown: cusp, groove, pit, fossa, ridge, cingulum',
      'Use two clues together instead of trusting one',
    ],
    steps: [
      {
        say: 'Welcome back. At the chair you rarely hold a tooth. You see a crown in a mirror and a root on an X-ray. So you learn the clues that tell teeth apart.',
        board: {
          title: 'DH 201 · Practice: Telling teeth apart',
          lines: [
            'Crown clues: shape, size, cusps',
            'Root clues: how many, how long',
            'Landmarks: ridges, grooves, the cingulum',
            'Then you name mystery teeth at the table',
          ],
        },
      },
      { say: 'Start at the front. These teeth have no cusps. They have an incisal edge made for cutting, and they bite like scissors.' },
      {
        say: 'Front teeth differ in size and root, and you can learn each in a line.',
        board: {
          title: 'Front teeth',
          lines: [
            'Upper central incisor: the widest front tooth',
            'Lower central incisor: the smallest tooth in the mouth',
            'Canine: one pointed cusp and the longest root',
            'Every front tooth has a single root',
          ],
        },
      },
      { say: 'On the tongue side of a front tooth, near the gum, is a smooth bulge called the cingulum. Raised rims run along each edge. Those are marginal ridges.' },
      { say: 'Now the back teeth. Premolars and molars have cusps, the raised points that grind food. Between the cusps run grooves, and plaque loves a groove.' },
      {
        say: 'Here are the typical counts. Learn them cold, then expect the odd tooth.',
        board: {
          title: 'Back teeth: usual cusps and roots',
          lines: [
            'Premolars: 1 root (upper first often 2), 2 or 3 cusps',
            'Upper molars: 3 roots, 4 main cusps',
            'Lower molars: 2 roots, 4 or 5 cusps',
            'Lower first molar: 5 cusps, 2 roots',
            'Wisdom teeth vary a lot, often with fused roots',
          ],
        },
      },
      { say: 'Roots hold the tooth. Where a molar’s roots split apart is the furcation, and gum disease can hide there. You will meet it in DH 202.' },
      {
        check: {
          ask: 'An extracted tooth has a wide crown, four main cusps and three roots. Which tooth is it most likely?',
          replies: ['Lower first molar', 'Upper molar', 'Upper first premolar', 'Lower canine'],
          right: 1,
          why: 'Three roots and four main cusps point to an upper molar. A lower molar has two roots, and premolars and canines are smaller.',
        },
      },
      {
        say: 'Now the small landmarks, the words you will use to say exactly where plaque or a cavity sits.',
        board: {
          title: 'Landmarks of a crown',
          lines: [
            'Cusp: a raised point on the chewing surface',
            'Groove: a long, narrow valley between cusps',
            'Pit: a pinpoint dip where grooves meet',
            'Fossa: a shallow dish on the tooth',
            'Marginal ridge: the raised rim at the edge of the tooth',
          ],
        },
      },
      { say: 'Between two touching teeth is a small V-shaped gap called the embrasure. In a healthy mouth the gum papilla fills it, as you saw in unit one.' },
      {
        check: {
          ask: 'A hygienist sees a smooth bulge near the gum on the tongue side of an upper front tooth. What is it called?',
          replies: ['Marginal ridge', 'Fossa', 'Cingulum', 'Cusp'],
          right: 2,
          why: 'The cingulum is the smooth bulge at the gum end of a front tooth’s tongue side. Marginal ridges are the rims at its edges.',
        },
      },
      { say: 'Lower front teeth are small and crowd easily. A lower incisor tucked behind its neighbor is common, and it is a chart note, not an error.' },
      { say: 'Real patients do not hold still and a mouth is dark. So use two clues at once. Say size plus cusps, or cusps plus roots, never just one.' },
      { say: 'Teeth vary from person to person. A tooth that differs from the textbook is a variation, not a mistake. Chart what you see and leave the guessing out.' },
      {
        lab: {
          title: 'Mystery teeth',
          at: 0,
          intro: 'Come to the demonstration table. I have three extracted-tooth models in a tray. Name each one from its clues, using two clues every time.',
          steps: [
            {
              do: 'Pick up the first model',
              ask: 'It has one pointed tip and a single, very long root. Which tooth is it?',
              replies: ['Lower central incisor', 'Canine', 'Premolar'],
              right: 1,
              why: 'One pointed cusp and the longest root of any tooth is a canine. A lower central incisor is small and has an edge, not a point.',
            },
            {
              do: 'Turn over the second model',
              ask: 'Four main cusps, three roots: two on the cheek side, one on the tongue side. Which tooth?',
              replies: ['Lower first molar', 'Upper first premolar', 'Upper molar'],
              right: 2,
              why: 'Three roots, with two on the cheek side and one on the tongue side, mean an upper molar. Lower molars have only two roots.',
            },
            {
              do: 'Look at the third model',
              see: 'Five cusps, three on the cheek side and two on the tongue side, and two roots: one toward the front, one toward the back. This is a lower first molar.',
            },
            {
              do: 'Compare the two molars side by side',
              ask: 'Where do the lower first molar’s two roots stand?',
              replies: ['One cheek side, one tongue side', 'Both toward the tongue', 'One toward the front, one toward the back'],
              right: 2,
              why: 'A lower molar’s roots stand front and back, mesial and distal. An upper molar has two cheek-side roots and one on the tongue side.',
            },
          ],
          record: 'In your own words: list two clues you use to tell an upper molar from a lower molar.',
          after: 'Two clues beat one. Use that rule on every unfamiliar tooth you meet.',
        },
      },
      {
        solve: {
          title: 'Roots of the four first molars',
          prompt: 'Count the usual roots on all four first molars: the upper right, upper left, lower right and lower left. How many roots in total?',
          answer: 10,
          hints: [
            'An upper first molar usually has three roots.',
            'A lower first molar usually has two. Two of each kind: 3 + 3 + 2 + 2.',
          ],
          solution: 'Upper first molars: 3 roots each, so 6. Lower first molars: 2 roots each, so 4. Together that is 6 + 4 = 10.',
          after: 'Ten. The roots are why upper molars grip so well and are harder to clean between.',
        },
      },
      {
        solve: {
          title: 'Which tooth is it?',
          prompt: 'One tooth has a single pointed cusp and the longest root in the mouth. Type its name.',
          answer: 'canine',
          accept: ['cuspid', 'canines', 'the canine'],
          hints: [
            'It tears and grips, and it stands at the corner of the arch.',
            'Dentists sometimes call it the cuspid. The common name is the one with a dog’s name in it.',
          ],
          solution: 'The canine, also called the cuspid, has one pointed cusp and the longest root of all the teeth.',
          after: 'The canine. It anchors the corner of the arch, which is why it matters to a smile.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you tell an upper first molar from a lower first molar if you could see the whole tooth?',
          look: ['three roots', 'two roots', 'cheek', 'cusps', 'five'],
          model: 'An upper first molar has three roots, two on the cheek side and one on the tongue side, and four main cusps. A lower first molar has two roots, one front and one back, and usually five cusps. I would use both clues together.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Front teeth cut with an incisal edge and have one root. The canine has one point and the longest root.',
      'Usual counts: upper molars have 3 roots and 4 main cusps. Lower molars have 2 roots and 4 or 5 cusps.',
      'Landmarks say exactly where: cusp, groove, pit, fossa, marginal ridge and, on front teeth, the cingulum.',
      'Always use two clues at once, and chart what you see, not what the book says you should see.',
    ],
    words: [
      { term: 'cusp', means: 'a raised point on the chewing surface of a tooth' },
      { term: 'groove', means: 'a long narrow valley between cusps' },
      { term: 'pit', means: 'a pinpoint dip where grooves meet' },
      { term: 'fossa', means: 'a shallow dish on the surface of a tooth' },
      { term: 'cingulum', means: 'the smooth bulge near the gum on the tongue side of a front tooth' },
      { term: 'marginal ridge', means: 'the raised rim along the edge of a tooth’s biting or tongue surface' },
      { term: 'furcation', means: 'the place where a tooth’s roots divide' },
    ],
    homework: {
      deed: 'Photograph and label your own back teeth',
      how: '1. Brush, then sit by a bright window or lamp. 2. With a phone and clean hands, pull your cheek aside and take close photos of the biting surfaces of one upper and one lower molar on the same side. A small mirror helps. 3. On the photos (a markup app or a printout), circle and label every cusp, groove and pit you can see. 4. Write the count: how many cusps on your lower first molar, and how many on your upper? Some molars are worn flat, so write what you see. Do not poke with sharp tools. Keep the labeled photos.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'dh201-7',
    title: 'Trace the nerve: where will it feel numb?',
    minutes: 14,
    goals: [
      'Name the nerve branch that supplies a given tooth, lip or tongue',
      'Predict what goes numb on one side after an upper or a lower injection',
      'Explain why a pain can seem to come from the wrong place',
    ],
    steps: [
      {
        say: 'Welcome back. Today you trace nerves backward: from where a patient says it feels numb or sore, to the nerve that must be responsible.',
        board: {
          title: 'DH 201 · Practice: Trace the nerve',
          lines: [
            'Start from the symptom: where is it numb or sore?',
            'Name the branch of V that supplies the spot',
            'Predict what else on that side will be affected',
            'Then check your prediction at the chair',
          ],
        },
      },
      { say: 'Recall the trigeminal nerve from unit one. V1 is forehead and eye, V2 the upper jaw and midface, V3 the lower jaw. Today is V2 and V3: the mouth.' },
      {
        say: 'First the upper jaw. These are branches of V2, named for the teeth they feed.',
        board: {
          title: 'Upper jaw (V2 branches)',
          lines: [
            'Posterior superior alveolar: upper molars',
            'Middle superior alveolar: upper premolars (not in everyone)',
            'Anterior superior alveolar: upper canine and incisors',
            'Infraorbital: upper lip and side of the nose',
            'Palate: nasopalatine (front), greater palatine (back)',
          ],
        },
      },
      { say: 'Upper jaw bone is thin and spongy. A dentist can usually numb one upper tooth by placing anesthetic beside it. That is called an infiltration.' },
      {
        say: 'Now the lower jaw, V3. One main nerve does most of the work.',
        board: {
          title: 'Lower jaw (V3 branches)',
          lines: [
            'Inferior alveolar: all lower teeth on its side',
            'Mental: a branch to the lower lip and chin',
            'Lingual: feeling in the tongue and floor of the mouth',
            'Long buccal: cheek-side gum by the lower molars',
            'The lower jaw bone is dense: block the nerve, not the tooth',
          ],
        },
      },
      { say: 'Lower jaw bone is dense. So a lower molar is usually numbed by a nerve block: anesthetic placed where the nerve enters the jaw, before the teeth.' },
      { say: 'That is why a lower block also numbs the lip and chin. The mental nerve is a branch of the same nerve. A thick lip tells you the block took.' },
      { say: 'The lingual nerve runs right beside it, so the tongue on that side often goes numb too. Tell the patient first, and they will not be alarmed.' },
      {
        check: {
          ask: 'After a right lower nerve block, a patient says the right lower lip feels thick. Which nerve carries feeling from the lower lip?',
          replies: ['Mental', 'Facial', 'Lingual', 'Anterior superior alveolar'],
          right: 0,
          why: 'The mental nerve, a branch of the inferior alveolar, feels the lower lip and chin. The facial nerve moves muscles, and the lingual feels the tongue.',
        },
      },
      { say: 'A word on scope. In the U.S., a hygienist gives local anesthesia only where the state allows it, after approved training. Check your state.' },
      {
        say: 'Here is how to predict numbness before it happens.',
        board: {
          title: 'Predict the numbness',
          lines: [
            'Right lower block: right lower teeth, lip and chin',
            'Often the right side of the tongue too',
            'Upper infiltration: that tooth and its gum',
            'The other side stays awake, except near the midline',
          ],
        },
      },
      { say: 'Pain can fool you. Nerves share paths, so a sore lower molar can feel like an earache, and an upper molar like sinus pressure. That is referred pain.' },
      { say: 'So never say, “That is definitely your tooth.” Say what you found, and that the dentist will decide where the pain comes from.' },
      {
        check: {
          ask: 'A patient says the lower lip is still numb the next morning, long after the dentist said it would wear off. What do you do?',
          replies: [
            'Tell the dentist that day so it can be checked',
            'Say it is normal and to wait a week',
            'Tell the patient to massage the lip',
            'Suggest a cold pack and skip telling the dentist',
          ],
          right: 0,
          why: 'Numbness that lasts well beyond the expected hours should be reported to the dentist promptly, so it can be checked and followed. Waiting a week could miss a problem.',
        },
      },
      {
        check: {
          ask: 'A patient with a sore lower molar says it feels like an earache. What is this called?',
          replies: ['Palpation', 'Mastication', 'Paresthesia', 'Referred pain'],
          right: 3,
          why: 'Pain felt away from its source is referred pain. Palpation is feeling with the fingers, and mastication is chewing.',
        },
      },
      {
        lab: {
          title: 'Map the numb',
          at: 1,
          intro: 'Back at the chair. Marcus has just had a right lower nerve block. Linh holds the nerve map. We predict first, then check.',
          steps: [
            {
              do: 'Mark the block on the nerve map',
              see: 'Linh paints the right inferior alveolar nerve blue where it enters the jaw, on the inside of the angle. Everything it supplies beyond that point is now asleep.',
            },
            {
              do: 'Predict which teeth are asleep',
              ask: 'Which teeth does the right inferior alveolar nerve supply?',
              replies: ['All lower teeth, both sides', 'The right lower teeth', 'The right upper teeth'],
              right: 1,
              why: 'It supplies the lower teeth on its own side. The left side has its own nerve, and the upper teeth belong to V2.',
            },
            {
              do: 'Ask Marcus what he feels',
              see: 'Marcus says, “My lip is thick, and the right side of my tongue too.” That fits the mental and lingual nerves, which are close to the block.',
            },
            {
              do: 'Test cold on his right upper first molar',
              ask: 'Marcus still feels the cold on that tooth. Why?',
              replies: ['He is imagining it', 'The block failed', 'The tooth is supplied by V2, which a lower block does not reach'],
              right: 2,
              why: 'Upper teeth are supplied by V2. A lower block reaches only V3, so the upper teeth still feel. The block did exactly what it should.',
            },
            {
              do: 'Warn Marcus about biting',
              see: 'You tell him not to eat or chew until the feeling returns, because he could bite his lip or cheek without knowing. That is a standard instruction.',
            },
          ],
          record: 'In your own words: which three things on the same side go numb after a lower block, and why?',
          after: 'Predict, then check. That habit keeps patients calm and keeps you honest about what you saw.',
        },
      },
      {
        solve: {
          title: 'Which nerve feels the lower lip?',
          prompt: 'The inferior alveolar nerve sends a branch to the lower lip and chin. Type the name of that branch in one word.',
          answer: 'mental',
          accept: ['the mental nerve', 'mental nerve'],
          hints: [
            'It leaves the jaw through a small opening near the chin, the mental foramen.',
            'It is named for the chin, from the Latin word for chin, and it is a plain English word too.',
          ],
          solution: 'The mental nerve, a branch of the inferior alveolar nerve, feels the lower lip and chin on its side.',
          after: 'The mental nerve. Its name has nothing to do with the mind.',
        },
      },
      {
        solve: {
          title: 'How many teeth does the block reach?',
          prompt: 'In theory, a right inferior alveolar block reaches every lower right tooth from the wisdom tooth to the central incisor. How many teeth is that?',
          answer: 8,
          hints: [
            'The lower right quadrant runs from #25 to #32.',
            'Count 25, 26, 27, 28, 29, 30, 31, 32.',
          ],
          solution: 'The lower right quadrant is #25 to #32, which is 8 teeth. In practice the front teeth near the midline may still feel, because nerves cross over there.',
          after: 'Eight in theory. Expect the incisors to be the last to go numb, if they do.',
        },
      },
      {
        note: {
          prompt: 'Draw a face outline and shade where V1, V2 and V3 feel. Then write which parts go numb after a LEFT lower block.',
          example: 'Left lower teeth, left lower lip and chin, and often the left side of the tongue. The right side stays awake.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Upper teeth, upper lip and palate are supplied by V2. The lower teeth, lower lip, chin and tongue are supplied by V3.',
      'A lower nerve block numbs the lower teeth, lip and chin on one side, and often the tongue too. The other side stays awake.',
      'Pain and numbness can fool you. Say what you found and what you saw, and let the dentist decide the cause.',
      'Numbness that lasts well past the expected time is reported to the dentist the same day.',
    ],
    words: [
      { term: 'infiltration', means: 'anesthetic placed beside a tooth to numb it, used mostly on the upper jaw' },
      { term: 'nerve block', means: 'anesthetic placed near a main nerve to numb everything it supplies' },
      { term: 'mental nerve', means: 'the branch of the inferior alveolar nerve that feels the lower lip and chin' },
      { term: 'lingual nerve', means: 'the nerve that feels the front of the tongue and floor of the mouth' },
      { term: 'infraorbital nerve', means: 'the V2 branch that feels the upper lip, cheek and side of the nose' },
      { term: 'referred pain', means: 'pain felt in a different place from where it begins' },
    ],
    homework: {
      deed: 'Draw a face nerve map and explain it aloud',
      how: '1. Draw a simple front view of a face. 2. Shade and label where V1, V2 and V3 feel, using the diagram in your anatomy textbook or notes. 3. Add the mental nerve at the chin and the infraorbital nerve under the eye. 4. Record a one-minute voice memo explaining why the lower lip goes numb after a lower nerve block. 5. Replay it and fix anything that was not clear. Keep the drawing and the recording.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'dh201-8',
    title: 'The head and neck exam, step by step',
    minutes: 14,
    goals: [
      'Run an extraoral and intraoral exam in a fixed order',
      'Palpate the lymph nodes and tell a normal node from a red flag',
      'Write a finding with its place, size and duration',
    ],
    steps: [
      {
        say: 'Welcome back. An exam is the same steps in the same order, for every patient. A fixed order is how you avoid skipping the side of the tongue.',
        board: {
          title: 'DH 201 · Practice: The exam',
          lines: [
            'Look first, then feel',
            'Outside to inside: face, neck, then the mouth',
            'Same order, every patient, every time',
            'Write what you find as you go',
          ],
        },
      },
      { say: 'Start outside the mouth, the extraoral exam. Look at the face from the front. Is it the same on both sides? Any swelling, skin change or lip sore?' },
      {
        say: 'Then feel. Palpate means press gently with your finger pads. Check the jaw joint as the patient opens, then the muscles, then the lymph nodes.',
        board: {
          title: 'Lymph nodes to palpate',
          lines: [
            'In front of and behind the ear',
            'Under the chin and along the jaw',
            'Down both sides of the neck, along the big muscle',
            'Above the collarbone',
            'Both sides: compare one against the other',
          ],
        },
      },
      { say: 'A normal node is small, soft, movable and not tender. A node that is hard, stuck in place, growing or painless for over two weeks is a red flag.' },
      {
        say: 'Here is the comparison to keep on your card.',
        board: {
          title: 'Normal node or red flag?',
          lines: [
            'Normal: small, soft, movable, tender with a cold',
            'Flag: hard, fixed, growing, or painless over 2 weeks',
            'Always record: side, size and tenderness',
            'Flag it for the dentist and never name a disease',
          ],
        },
      },
      { say: 'A tender, swollen node during a cold or tooth infection is usually the body reacting. Still write it down: side, size, and whether it hurts.' },
      {
        check: {
          ask: 'Which node description is a red flag that must go to the dentist?',
          replies: [
            'Small, soft and tender during a cold',
            'Hard, fixed in place and painless for three weeks',
            'Soft, 5 mm and movable on both sides',
            'Tender, and gone within a week',
          ],
          right: 1,
          why: 'Hard, fixed and painless for weeks is the red-flag picture. Small, soft, movable nodes that come and go with a cold are the body’s usual reaction.',
        },
      },
      { say: 'Tell the patient what you are about to do: “I am going to feel along your neck.” A plan calms people, as Marcus told you in unit one.' },
      { say: 'Measure, do not guess. A probe or a small ruler on a patch gives millimeters, and “about a pea” means something different to everyone.' },
      { say: 'Now inside the mouth. Use a mirror, a light and gauze. Dry the tissue first, because saliva hides color.' },
      {
        say: 'The intraoral exam is a sweep. Learn the sweep and do it the same way each time.',
        board: {
          title: 'Intraoral: the sweep',
          lines: [
            'Lips and the inside of both cheeks',
            'Gums and teeth, upper and lower',
            'Tongue: top, both sides, underneath',
            'Floor of the mouth and the roof (palate)',
            'Back of the throat: tonsils and uvula',
          ],
        },
      },
      { say: 'The sides and underside of the tongue are where oral cancer most often turns up. Hold the tongue with gauze, roll it left, then right, then lift it.' },
      { say: 'Feel the floor of the mouth with one finger inside and one under the chin. You are feeling for lumps, or anything hard or tender.' },
      { say: 'Common slips: poor light, wet tissue, a rushed tongue, and writing WNL unseen. WNL is “within normal limits.” Write it only for what you checked.' },
      {
        check: {
          ask: 'A chart says WNL for every area, but the hygienist skipped the floor of the mouth. What is the problem?',
          replies: [
            'WNL may only be written for areas that were actually examined',
            'WNL is never used on a chart',
            'The floor of the mouth is never examined',
            'There is no problem if the patient has no pain',
          ],
          right: 0,
          why: 'A chart is a legal record. WNL means you looked and found normal. Writing it for an area you skipped says something that is not true.',
        },
      },
      {
        check: {
          ask: 'To see the patient’s RIGHT side of the tongue best, what do you do?',
          replies: [
            'Press the tongue down with the mirror',
            'Ask the patient to say ah',
            'Hold the tongue with gauze and roll it toward the patient’s left',
            'Look from the front only',
          ],
          right: 2,
          why: 'Rolling the tongue toward the opposite side shows the side edge you want. The side of the tongue is the place cancer is most often found and most often missed.',
        },
      },
      {
        lab: {
          title: 'Examine Marcus in order',
          at: 1,
          intro: 'Come to the chair. You will do the exam on Marcus in order, saying each step aloud as you go. Linh will chart what you say.',
          steps: [
            {
              do: 'Look at Marcus’s face from the front',
              see: 'Both sides match. The skin is clear. His lips are a little dry, with no sores. You say: “Face symmetrical, no swelling.”',
            },
            {
              do: 'Palpate the nodes under the jaw',
              ask: 'You feel a 6 mm node: soft, movable and not tender. What do you say?',
              replies: ['Hard node, refer today', 'Soft, movable node, 6 mm, not tender, no red flag', 'Nothing, since nodes are never charted'],
              right: 1,
              why: 'Small, soft, movable and not tender is a normal node. You still record it with the side and size, so the next visit can be compared.',
            },
            {
              do: 'Roll the tongue with gauze to the left',
              see: 'The right side of the tongue is pink, with the usual small bumps. No patch, no ulcer. You say what you saw, then roll it the other way to check the left side.',
            },
            {
              do: 'Feel the floor of the mouth',
              ask: 'Why use one finger under the chin and one inside the mouth?',
              replies: ['To make the patient swallow', 'To measure the tongue', 'To feel for lumps or hard, tender areas the eye cannot see'],
              right: 2,
              why: 'Two hands trap the tissue between them, so a lump the eye cannot see can be felt. The floor of the mouth is a place cancer can hide.',
            },
            {
              do: 'Say all your findings aloud',
              see: 'Linh writes as you speak: “Extraoral within normal limits, one soft node, intraoral no abnormal findings.” Everything you said, you actually checked.',
            },
          ],
          record: 'In your own words: name three places inside the mouth that every exam must reach.',
          after: 'Same order, every patient. In a month you will do it without thinking and still catch the one that matters.',
        },
      },
      {
        code: {
          title: 'Write the finding',
          kind: 'write',
          prompt: 'Write a note for the dentist (two to four sentences) about a patch on the RIGHT side of the tongue: white, 8 mm by 5 mm, rough, does not wipe off with gauze, present about a month by the patient’s account, not changing. Say where, what, how big, and how long.',
          starter: 'There is a weird white spot on his tongue.',
          tests: [
            { name: 'Gives a length of 25 to 90 words', words: [25, 90] },
            { name: 'Says which side: right', uses: '\\bright\\b', flags: 'i' },
            { name: 'Gives the size in millimeters', uses: '8\\s*mm', flags: 'i' },
            { name: 'Says it does not wipe off', uses: 'wipe', flags: 'i' },
            { name: 'Says how long it has been there', uses: '(month|4 weeks|four weeks)', flags: 'i' },
            { name: 'Says the dentist should see it', uses: 'dentist', flags: 'i' },
            { name: 'Leaves out vague words like weird, odd or strange', lacks: '\\b(weird|odd|funny|strange)\\b', flags: 'i' },
          ],
          hints: [
            'Use the order: where, color, size, surface, how long. Replace “weird spot” with each of those.',
            'Write the size as a number with its unit, “8 mm by 5 mm”, and name the side.',
            'End by saying you are flagging it for the dentist to examine. Do not name a disease.',
          ],
          solution: 'On the right side of the tongue there is a white patch, 8 mm by 5 mm, with a rough surface. It does not wipe off with gauze. The patient says it has been there about a month and has not changed. I am flagging it for the dentist to examine today.',
          review: 'Look for place, color, size in millimeters, surface, duration and a handoff to the dentist, all in plain words, with no diagnosis named.',
          after: 'Where, what, how big, how long, who needs to see it. A dentist can act on that with no questions.',
        },
      },
      {
        explain: {
          ask: 'In your own words: list the order of the exam from the face to the throat, and what you look or feel for at each step.',
          look: ['face', 'nodes', 'lips', 'tongue', 'floor', 'palate'],
          model: 'I look at the face for swelling or asymmetry, feel the jaw joint, muscles and lymph nodes, then check the lips, cheeks, gums, the top, sides and underside of the tongue, the floor of the mouth, the palate and the back of the throat. I write what I actually checked.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Do the exam in a fixed order: face and neck first, then lips, cheeks, gums, tongue, floor, palate and throat.',
      'A normal node is small, soft, movable and not tender. Hard, fixed or growing for over two weeks is a red flag.',
      'The sides and underside of the tongue and the floor of the mouth are the places most easily skipped.',
      'Write a finding as where, color, size in millimeters, surface and how long, and write WNL only for what you really checked.',
    ],
    words: [
      { term: 'extraoral', means: 'outside the mouth: the face, jaw joint and neck' },
      { term: 'intraoral', means: 'inside the mouth' },
      { term: 'lymph node', means: 'a small bean-shaped gland that filters fluid; swollen nodes can signal infection or disease' },
      { term: 'palpate', means: 'to examine by gently pressing with the fingers' },
      { term: 'WNL', means: 'within normal limits; written only for what was actually examined' },
      { term: 'palate', means: 'the roof of the mouth, hard in front and soft at the back' },
    ],
    homework: {
      deed: 'Run the exam on your own mouth and write it up',
      how: '1. In good light with a mirror, go in order: lips, inside of cheeks, gums, top of the tongue, both sides, underneath, floor of the mouth, roof, back of the throat. 2. Gently feel under your jaw and down both sides of your neck with your finger pads. 3. Write each finding as where, color, size in mm, and how long, and write “normal” only for what you checked. 4. Note anything you cannot explain. This is practice to learn your own normal, not a check-up. If a sore or patch has lasted over two weeks, see a dentist or doctor. Keep the page.',
      link: 'https://www.nidcr.nih.gov',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'dh201-9',
    title: 'A new patient’s chart, record by record',
    minutes: 13,
    goals: [
      'Say what a new-patient visit collects before anyone touches a tooth',
      'Fill a chart so that a stranger could take over the next day',
      'Keep a legal record honest, correct and private',
    ],
    steps: [
      {
        say: 'Welcome back. This unit is the job: each lesson is one real case from a dental office, with the forms and tools people use. Today, a new patient.',
        board: {
          title: 'DH 201 · On the Job: The new patient',
          lines: [
            'Case: Dana, 34, first visit in four years',
            'Forms: health history, consent, privacy notice',
            'The chart: what goes in, and who may read it',
            'A chart is a legal record, so it must be right',
          ],
        },
      },
      { say: 'Dana has not seen a dentist in four years. At the front desk she fills in forms. You never skip them, because a mouth belongs to a body.' },
      {
        say: 'Four pieces of paper, or four screens, come before the chair.',
        board: {
          title: 'Before the chair',
          lines: [
            'Health history: conditions, medicines, allergies',
            'Dental history: last visit, pain, daily habits',
            'Consent: she agrees to the exam and cleaning',
            'Privacy notice: she is given it and acknowledges receiving it',
          ],
        },
      },
      { say: 'Medicines and allergies matter. A blood thinner, heart condition or latex allergy can change care. The dentist decides; you read the form first.' },
      { say: 'In the U.S., the privacy law covering a dental chart is HIPAA. Her name, mouth and photos are protected, and you share only what the care team needs.' },
      {
        say: 'Offices keep the chart in software such as Dentrix, Eaglesoft or Open Dental. The screens differ, but every one holds the same sections.',
        board: {
          title: 'The chart, section by section',
          lines: [
            'Who: name, birth date, contacts, emergency contact',
            'Health: history, medicines, allergies, blood pressure',
            'Exam: extraoral, intraoral, the tooth chart',
            'Images: photos and X-rays, each dated',
            'Plan: what the dentist advises, signed',
          ],
        },
      },
      {
        check: {
          ask: 'Dana’s form says she takes a blood thinner. What do you do with that?',
          replies: [
            'Make sure the dentist has seen it before the visit goes on',
            'Ignore it, since it is a medical matter',
            'Tell her to stop it for a week',
            'Leave it off the chart to keep things simple',
          ],
          right: 0,
          why: 'A medicine can change how treatment is done, so the dentist must know before the visit goes on. You never tell a patient to stop a medicine.',
        },
      },
      { say: 'A chart is a legal document. Every entry has a date and the name of whoever made it. Write as if a judge might read it years from now.' },
      {
        say: 'These rules keep a record trustworthy.',
        board: {
          title: 'Rules of a legal chart',
          lines: [
            'Write what you saw and did, in plain words',
            'Date and sign every entry',
            'Never erase or delete an old entry',
            'Fix a mistake with a new, dated correction note',
            'If it is not written down, there is no proof',
          ],
        },
      },
      {
        check: {
          ask: 'Yesterday you charted #14 when you meant #13. What do you do today?',
          replies: [
            'Delete yesterday’s entry and retype it',
            'Add a dated correction note saying what was wrong and what is right',
            'Leave it, since nobody will notice',
            'Write over it by hand',
          ],
          right: 1,
          why: 'Old entries stay. A new, dated note shows what changed and who changed it. Deleting or overwriting looks like hiding something.',
        },
      },
      { say: 'Photos need care too. If the office photographs a mouth, the patient signs consent and the picture lives in her chart, never on your own phone.' },
      { say: 'She also has a right to her records. A patient may ask for a copy of her own chart and X-rays, and the office must follow its process for giving them.' },
      { say: 'Write facts and measurements, not mood. “Dana was rude” helps no one. “Dana declined X-rays today; risks explained” is a record.' },
      { say: 'Test every chart you write with one question: could a stranger take over tomorrow and know exactly where Dana stands? If not, write more.' },
      {
        check: {
          ask: 'Who may read Dana’s chart?',
          replies: [
            'Any staff member who is curious',
            'A neighbor who phones and asks',
            'Staff who need it to care for her, and Dana herself',
            'Anyone with her name and birthday',
          ],
          right: 2,
          why: 'Access follows need. Staff who care for her may read it, and she has a right to her own records. Curiosity is not a reason, and a caller is not verified.',
        },
      },
      {
        lab: {
          title: 'Build Dana’s chart',
          at: 0,
          intro: 'Come to the demonstration table. The typodont stands in for Dana’s mouth, and Linh has her chart open. We build the record.',
          steps: [
            {
              do: 'Read the dentist’s call-outs',
              see: '“#2 DO amalgam, existing. #3 MOD composite, existing. #14 crown, existing. #19 missing. #30 decay, mesial-occlusal.” You write each one and read it back.',
            },
            {
              do: 'Choose a pen for #30’s decay',
              ask: 'Your office marks needed work in red and finished work in blue. What color is #30?',
              replies: ['Blue', 'Black', 'Red'],
              right: 2,
              why: 'Decay is work still needed, so it goes in red. Blue is for the existing fillings and crown. Offices differ, so always ask for the rule.',
            },
            {
              do: 'Mark #19 as missing',
              see: 'You put an X through #19 and write “missing,” with the date and your initials, then read the whole line back to Linh.',
            },
            {
              do: 'Sign and date the entry',
              ask: 'Besides what you found, what goes on every entry?',
              replies: ['A guess at the cost', 'Nothing, the paper knows', 'The date, and who made the entry'],
              right: 2,
              why: 'A record needs a date and an author so anyone can tell when and by whom it was written. Cost belongs to the dentist’s plan, not your finding.',
            },
            {
              do: 'Log off before you walk away',
              see: 'You close Dana’s chart and log out of the computer. The next person at the screen cannot read her record, and that is part of her privacy.',
            },
          ],
          record: 'In your own words: what makes a chart something another person can trust?',
          after: 'Dated, signed, plain, honest, private. That is a chart a court and a colleague would both believe.',
        },
      },
      {
        solve: {
          title: 'Teeth with existing work',
          prompt: 'Dana’s chart: #2 DO filling, #3 MOD filling, #14 crown, #19 missing, #30 decay needing a filling. How many teeth carry existing work?',
          answer: 3,
          hints: [
            'Existing work means something already done to a tooth: fillings and crowns.',
            'Count #2, #3 and #14. A missing tooth and decay waiting for treatment are not existing work.',
          ],
          solution: '#2 has a filling, #3 has a filling and #14 has a crown, so 3 teeth. #19 is missing and #30 still needs treatment.',
          after: 'Three. Counting what is done and what is waiting is how a treatment plan begins.',
        },
      },
      {
        solve: {
          title: 'Surfaces filled',
          prompt: 'How many tooth surfaces carry fillings on Dana’s #2 (DO) and #3 (MOD) together? Count each surface once.',
          answer: 5,
          hints: [
            'DO is distal and occlusal, which is two surfaces.',
            'MOD is mesial, occlusal and distal, which is three. Add the two teeth.',
          ],
          solution: '#2 DO is 2 surfaces and #3 MOD is 3 surfaces: 2 + 3 = 5 filled surfaces.',
          after: 'Five surfaces. A chart shows how much of a tooth has already been repaired.',
        },
      },
      {
        note: {
          prompt: 'List the five sections of a patient’s chart in your own words, and write who may read it and why.',
          example: 'Who, health, exam, images, plan. Only staff who need it to care for the patient, and the patient.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A new patient’s visit starts with health and dental history, consent and a privacy notice, before anyone touches a tooth.',
      'A chart has who, health, exam, images and plan, and every entry is dated and signed.',
      'Never erase or delete an entry. Correct it with a new, dated note.',
      'Only staff who need a chart for the patient’s care may read it, and photos need her consent.',
    ],
    words: [
      { term: 'HIPAA', means: 'the U.S. privacy law that protects patients’ health information' },
      { term: 'informed consent', means: 'a patient’s agreement to care after the care and its risks have been explained' },
      { term: 'health history', means: 'a patient’s record of conditions, medicines and allergies' },
      { term: 'correction note', means: 'a new, dated entry that fixes an earlier mistake without erasing it' },
      { term: 'tooth chart', means: 'the diagram on which every tooth’s condition and work is recorded' },
    ],
    homework: {
      deed: 'Fill in a new-patient history for yourself',
      how: '1. Make a one-page form with these headings: medical history, medicines and allergies, dental history (last visit, any pain, fillings, braces, how often you brush and floss). 2. Fill it in about yourself as if you were a new patient, using your own records or memory. 3. Mark every item you could not answer and what you would need to find out. 4. Sketch the 32-tooth chart and mark the fillings and missing teeth you know of. 5. Keep it private: store it where only you can see it.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'dh201-10',
    title: 'Handing a finding to the dentist',
    minutes: 14,
    goals: [
      'Give a 30-second verbal handoff in a fixed order',
      'Write a SOAP note that keeps seeing and diagnosing apart',
      'Answer a worried patient honestly and calmly',
    ],
    steps: [
      {
        say: 'Welcome back. This lesson is a handoff. You found something, and now it must reach the dentist in thirty seconds, and in writing, so nothing is lost.',
        board: {
          title: 'DH 201 · On the Job: The handoff',
          lines: [
            'Case: Mr. Reyes, 58, a patch under the tongue',
            'Say it out loud: short, in order',
            'Write it as a SOAP note',
            'Tell the patient plainly, without alarm',
          ],
        },
      },
      { say: 'Mr. Reyes has smoked for thirty years. Under his tongue is a rough white patch with a red center, 10 by 6 mm. It won’t wipe off. He says three weeks.' },
      { say: 'Your job is not to say what it is. In the U.S., the dentist diagnoses a lesion like this. Yours is to see, measure, record and get the dentist.' },
      {
        say: 'First, the spoken handoff. Practice it until it takes half a minute.',
        board: {
          title: 'The 30-second handoff',
          lines: [
            '1. Who: patient and age',
            '2. Where: the area or tooth number',
            '3. What: color, size, surface, how long',
            '4. Why it worries me: it will not wipe off, three weeks',
            '5. Ask: “Can you look now?”',
          ],
        },
      },
      { say: 'Practice it aloud, because under pressure people ramble or blurt a diagnosis. Keep to what you saw and what you did.' },
      {
        say: 'Then you write it. Many offices use a SOAP note, the same four boxes you will see in medical charts.',
        board: {
          title: 'SOAP',
          lines: [
            'S: what the patient says, in his words',
            'O: what you saw and measured',
            'A: your summary, within your scope; not a diagnosis',
            'P: what happens next, and who was told',
          ],
        },
      },
      { say: 'Subjective is his voice: “It has been there about three weeks. It does not hurt, but it is rough.” Use his words, in quotes if you can.' },
      { say: 'Objective is the finding: place, color, size in millimeters, surface, whether it wipes off. No opinions. Add a photo only if he agreed.' },
      {
        check: {
          ask: 'Which sentence belongs in the Objective part of the note?',
          replies: [
            'Patient is worried it is cancer',
            'It looks like cancer to me',
            'Rough white patch with a red center, 10 by 6 mm, floor of the mouth, does not wipe off',
            'He will probably need surgery',
          ],
          right: 2,
          why: 'Objective holds what you can see and measure. Worry belongs in Subjective, and guesses about disease or surgery belong to the dentist.',
        },
      },
      { say: 'Assessment is where people slip. Write, “Finding needs dentist’s exam; dentist notified.” Never write a disease name. That is the dentist’s call.' },
      { say: 'Plan names the next step and the time: “Dr. Lee notified at 10:20 and examined the patient.” A time and a name make it a record.' },
      {
        check: {
          ask: 'Mr. Reyes asks, “Is that cancer?” What do you say?',
          replies: [
            'It is nothing, do not worry',
            'Yes, I think it is',
            'See your doctor next year',
            'I can’t say what it is. The dentist needs to check it, and I’m getting her now',
          ],
          right: 3,
          why: 'You are honest that you cannot say, honest that it needs a look, and you act at once. “It is nothing” or “It is cancer” are both guesses that a hygienist may not make.',
        },
      },
      {
        say: 'Keep this next to the chair for the first months.',
        board: {
          title: 'Seeing is not diagnosing',
          lines: [
            'You may say what you see and measure',
            'You may say who needs to look and when',
            'You may not name a disease or say it is nothing',
            'You must always tell the dentist before the patient leaves',
          ],
        },
      },
      { say: 'Tone matters. Calm, short and honest. Then do what you said: go and get the dentist. Do not leave the patient alone in the chair with that sentence.' },
      { say: 'The dentist may then send him to an oral surgeon for a biopsy. That referral is the dentist’s, but you note the date so someone checks that he went.' },
      {
        lab: {
          title: 'Handoff at the chair',
          at: 1,
          intro: 'Back at the chair. Marcus plays Mr. Reyes. You found the patch. Now you hand it off aloud, the way you will in a real office.',
          steps: [
            {
              do: 'Measure the patch',
              see: 'You hold a marked probe beside the patch and read 10 mm by 6 mm. You write the numbers in Objective, not “about the size of a dime.”',
            },
            {
              do: 'Say it to the dentist',
              ask: 'Which opening is best?',
              replies: [
                'Dr. Lee, I think Mr. Reyes has cancer.',
                'Dr. Lee, there is a weird spot in his mouth.',
                'Dr. Lee, Mr. Reyes, 58: white-red patch, mouth floor, 10 by 6 mm, 3 weeks. Can you look?',
              ],
              right: 2,
              why: 'It names who, where, what and how long, and it asks for what you need. The others name a disease or say nothing a dentist can act on.',
            },
            {
              do: 'Answer Marcus’s question',
              see: 'Marcus asks, “Is it serious?” You say, “I can’t say what it is. I see something the dentist needs to check, and she is coming now.” His shoulders drop a little.',
            },
            {
              do: 'Chart the plan',
              ask: 'Which plan line makes a good record?',
              replies: [
                'Dr. Lee notified at 10:20 and examined the patient; patient told the dentist will explain',
                'Dealt with',
                'Dentist knows',
              ],
              right: 0,
              why: 'It has a name, a time and what the patient was told. “Dealt with” cannot be checked by anyone later.',
            },
          ],
          record: 'In your own words: what are the five parts of a 30-second handoff, in order?',
          after: 'Who, where, what, why it worries you, and the ask. Half a minute, and nothing lost.',
        },
      },
      {
        code: {
          title: 'Write the Objective and Plan',
          kind: 'write',
          prompt: 'Write the Objective and Plan parts of the note for Mr. Reyes (three to five sentences): a rough white patch with a red center on the floor of the mouth, 10 mm by 6 mm, does not wipe off, there about three weeks by his account. Say that Dr. Lee was notified and examined him. Do not name a disease.',
          starter: 'Looks like cancer. Told the dentist.',
          tests: [
            { name: 'Is 30 to 110 words long', words: [30, 110] },
            { name: 'Names the place: the floor of the mouth', uses: 'floor of (the )?mouth', flags: 'i' },
            { name: 'Gives the size in millimeters', uses: '10\\s*mm', flags: 'i' },
            { name: 'Says it does not wipe off', uses: 'wipe', flags: 'i' },
            { name: 'Says how long, about three weeks', uses: '(three|3) weeks', flags: 'i' },
            { name: 'Names the dentist who was told', uses: 'Dr\\.? Lee', flags: 'i' },
            { name: 'Says the dentist was told or examined him', uses: '(notified|told|informed|examined)', flags: 'i' },
            { name: 'Names no disease', lacks: '(cancer|carcinoma|malignan|tumor)', flags: 'i' },
          ],
          hints: [
            'Objective first: place, color, size in mm, surface, wipe test, how long he says it has been there.',
            'Plan second: who was told, at what time, and what the patient was told.',
            'Keep the Assessment free of any disease name. Say the dentist was notified, and stop there.',
          ],
          solution: 'Objective: rough white patch with a red center on the floor of the mouth, 10 mm by 6 mm. It does not wipe off with gauze. Patient says it has been there about three weeks. Plan: Dr. Lee was notified at 10:20 and examined the patient. Patient was told the dentist will explain the next step.',
          review: 'Look for place, color, size in millimeters, wipe test, duration, who was told and when, and no disease named.',
          after: 'A dentist can act on that note. A year from now, so can a lawyer, a colleague or a specialist.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a hygienist describe a finding and hand it to the dentist, rather than say what it is?',
          look: ['dentist', 'diagnose', 'describe', 'scope', 'honest'],
          model: 'In the U.S. the dentist diagnoses a lesion like this. My job is to see, measure, record and tell the dentist. If I guess, I might frighten a patient for nothing or falsely reassure him, and I would be working outside my scope.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A handoff is who, where, what, why it worries you and an ask: half a minute, in that order.',
      'A SOAP note keeps what the patient says, what you saw, your summary and the plan in separate boxes.',
      'Never name a disease in the note or to the patient. Say what you see and that the dentist will look.',
      'Write who was told and when, so the next person can check that it was done.',
    ],
    words: [
      { term: 'SOAP note', means: 'a four-part note: subjective, objective, assessment, plan' },
      { term: 'subjective', means: 'what the patient tells you, in his own words' },
      { term: 'objective', means: 'what you can see, feel and measure yourself' },
      { term: 'handoff', means: 'a short, ordered report that passes a patient’s concern to the next person' },
      { term: 'biopsy', means: 'removing a small piece of tissue so it can be examined under a microscope' },
      { term: 'referral', means: 'sending a patient to a specialist for a closer look' },
    ],
    homework: {
      deed: 'Write a SOAP note and say a 30-second handoff',
      how: '1. In your anatomy textbook or a library book, find a photo of a normal variation such as Fordyce spots, a fissured tongue or a torus. 2. Write a SOAP note about it: Subjective as a made-up patient might say it, Objective with place, color, size and surface, Assessment saying you are flagging it for the dentist (no disease named), and Plan. 3. Record yourself giving the 30-second spoken handoff on your phone. 4. Listen back and cut anything that is a guess. Keep the note and the recording.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'dh201-11',
    title: 'Explaining the mouth to a patient or parent',
    minutes: 13,
    goals: [
      'Put a piece of anatomy into plain words a parent or child understands',
      'Use tell-show-do with a nervous patient',
      'Check understanding with teach-back',
    ],
    steps: [
      {
        say: 'Welcome back. Knowledge helps no one unless a patient understands it. Today you explain, in plain words, to two people who are not in school.',
        board: {
          title: 'DH 201 · On the Job: Explaining it',
          lines: [
            'Case 1: a parent and a six-year-old',
            'Case 2: an adult who hears his jaw click',
            'Tools: plain words, a model, tell-show-do',
            'Check: ask them to say it back',
          ],
        },
      },
      { say: 'Ms. Ortiz brings Mia, six. “Why two rows of teeth?” A new lower tooth has come in behind a baby tooth. You know why. Now say it plainly.' },
      {
        say: 'Start by trading school words for the words people use.',
        board: {
          title: 'Plain words',
          lines: [
            'Gums, not gingiva',
            'Baby teeth, not primary dentition',
            'Bite, not occlusion',
            'Jaw joint, not temporomandibular joint',
            'Numb, not anesthetized',
          ],
        },
      },
      { say: 'Try: “Mia’s grown-up tooth is coming in behind her baby tooth. The baby tooth will get loose and fall out, and her tongue helps push the new one.”' },
      { say: 'Then give one next step: “If the baby tooth is still firm in a couple of months, let us know.” A parent needs one thing to do, not a list.' },
      {
        check: {
          ask: 'Which explanation to Ms. Ortiz is plain and complete?',
          replies: [
            'The permanent incisors have erupted lingual to the primary ones',
            'It is nothing to worry about, so just ignore it',
            'Teeth sometimes do that, and it is fine',
            'The new tooth is behind the baby tooth, which will fall out. If it stays firm, tell us',
          ],
          right: 3,
          why: 'It uses plain words, says why, what to expect and what to watch for. The first is jargon, and the other two give her no reason and no next step.',
        },
      },
      { say: 'With a child, use tell, show, do. Tell her in simple words, show her the tool and let her touch it, then do it slowly while you narrate.' },
      {
        say: 'Here is the pattern, with Mia’s mirror as the example.',
        board: {
          title: 'Tell, show, do',
          lines: [
            'Tell: “This mirror helps me count your teeth.”',
            'Show: let her hold it and look at her hand',
            'Do: count slowly and say what you are doing',
            'Praise the real thing: “You held very still.”',
          ],
        },
      },
      { say: 'Never promise it won’t hurt if it might. Say what she will feel: “a little pinch, then a sleepy feeling.” People trust honesty.' },
      { say: 'Case two. Mr. Singh, 40, says his jaw clicks when he opens wide. He is worried. You know it is often harmless, and you know what is not.' },
      {
        say: 'Say what you know, and no more.',
        board: {
          title: 'Jaw click: what to say',
          lines: [
            'A painless click is common and often harmless',
            'Pain, locking or trouble opening wide: tell the dentist',
            'Say what you felt and saw, not a diagnosis',
            'Offer one next step, such as asking the dentist today',
          ],
        },
      },
      { say: 'Teach-back shows you were understood. Ask, “To be sure I explained it well, can you tell me what you will watch for?” It tests you, not them.' },
      {
        check: {
          ask: 'Why do clinicians use teach-back?',
          replies: [
            'To make the patient repeat the lesson as a test',
            'To confirm the explanation worked, by hearing it in the patient’s own words',
            'To make the visit shorter',
            'To avoid writing a note',
          ],
          right: 1,
          why: 'Teach-back checks whether your explanation worked. If the patient cannot say it back, the fault is in the explaining, so you explain it a different way.',
        },
      },
      { say: 'Written help works too. A model, a picture or a handout turns words into something to keep. Many offices use pages from the ADA’s MouthHealthy site.' },
      { say: 'Last, listen. A frightened person often asks a small question to reach a big one. “Is that normal?” can mean “Am I in trouble?” Answer that too.' },
      {
        lab: {
          title: 'Tell, show, do',
          at: 1,
          intro: 'Back at the chair. Marcus is a nervous patient today. Use tell, show, do, and remember the plan calms people.',
          steps: [
            {
              do: 'Tell Marcus what you will do',
              ask: 'Which opening is best?',
              replies: [
                'Open up, this will only take a minute.',
                'Don’t worry, there is nothing to be afraid of.',
                'I will use this little mirror to count your teeth. Tell me if anything is uncomfortable.',
              ],
              right: 2,
              why: 'It says exactly what will happen and invites him to speak up. Telling a nervous person not to worry does not calm them.',
            },
            {
              do: 'Show him the mirror',
              see: 'Marcus holds the mirror and looks at his own hand in it. He laughs a little. The tool stopped being a mystery.',
            },
            {
              do: 'Count his teeth aloud as you go',
              see: 'You say each tooth as you touch it with the mirror: “upper right, back tooth… next one.” Marcus relaxes, because he always knows where you are.',
            },
            {
              do: 'Ask for teach-back',
              ask: 'You told Marcus to call if a sore lasts two weeks. How do you check that he understood?',
              replies: ['Ask him to say it back in his own words', 'Say it again, louder', 'Ask “Got it?” and move on'],
              right: 0,
              why: 'Hearing it in his own words shows what he really took in. “Got it?” gets a yes from almost everyone, whether they understood or not.',
            },
          ],
          record: 'In your own words: what are the three moves of tell, show, do?',
          after: 'Tell, show, do. It works on children and on grown men with sweaty palms.',
        },
      },
      {
        code: {
          title: 'Say it for Ms. Ortiz',
          kind: 'write',
          prompt: 'Write what you would say to Ms. Ortiz (three or four sentences, plain words): Mia’s new tooth is coming in behind her baby tooth. Say why, what will happen to the baby tooth, and one thing to watch for.',
          starter: 'The permanent incisors erupt lingual to the primary ones.',
          tests: [
            { name: 'Is 25 to 80 words long', words: [25, 80] },
            { name: 'Uses the plain words “baby tooth”', uses: 'baby tooth', flags: 'i' },
            { name: 'Says the baby tooth will get loose or fall out', uses: '(loose|wiggl|fall)', flags: 'i' },
            { name: 'Gives one thing to watch for and tells the office', uses: '(dentist|let us know|tell us)', flags: 'i' },
            { name: 'Leaves out the school words', lacks: '(permanent|primary|erupt|dentition|exfoliat|lingual|mesial)', flags: 'i' },
          ],
          hints: [
            'Begin with where the new tooth is: just behind the baby tooth.',
            'Say what happens next to the baby tooth, in words a six-year-old’s parent would use.',
            'End with one clear thing to watch for, and who to tell.',
          ],
          solution: 'Mia’s grown-up tooth is coming in just behind her baby tooth. The baby tooth will get loose and fall out, and her tongue helps push the new tooth forward. If the baby tooth is still firm after a couple of months, let us know so the dentist can look.',
          review: 'Look for plain words, a reason, what to expect and one clear next step, with no school words.',
          after: 'No hard word anywhere, and she knows what to do. That is a good explanation.',
        },
      },
      {
        note: {
          prompt: 'Write how you would explain to a nine-year-old what the gums do for the teeth, without any school word.',
          example: 'Your gums are like a snug collar around each tooth. They keep germs out and help hold the tooth in place.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Trade school words for plain ones, and give a reason, what to expect and one next step.',
      'With a child or a nervous adult, tell what you will do, show the tool, then do it slowly while you narrate.',
      'Never promise something won’t hurt if it might. Say what the person will actually feel.',
      'Teach-back checks your explaining: ask the person to say it back in their own words.',
    ],
    words: [
      { term: 'tell-show-do', means: 'a way of working with nervous patients: say it, show the tool, then do it' },
      { term: 'teach-back', means: 'asking someone to say your explanation back in their own words' },
      { term: 'plain language', means: 'wording that a person with no training in the field can follow' },
      { term: 'patient education', means: 'teaching a patient how to care for his own mouth' },
      { term: 'next step', means: 'the one clear thing a person should do or watch for afterward' },
    ],
    homework: {
      deed: 'Teach one idea to a real person with teach-back',
      how: '1. Pick one idea from this course, such as “enamel cannot grow back” or “why teeth have numbers.” 2. Write your plain-word explanation in three sentences with no school words. 3. Explain it aloud to a friend or family member in under a minute, then ask them to say it back in their own words. 4. Note what they got right and what was fuzzy. 5. Rewrite your explanation to fix the fuzzy part. Keep both versions and your notes. You are teaching, not advising on anyone’s care.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'dh201-12',
    title: 'Safe, private and in scope',
    minutes: 14,
    goals: [
      'Follow standard precautions and respond to a sharps injury',
      'Say what a hygienist may and may not tell a patient',
      'Protect a patient’s privacy at work and online',
    ],
    steps: [
      {
        say: 'Welcome back. A mouth means saliva, blood, sharp tools and private stories. Today is how safe, private and honest work gets done, in four small cases.',
        board: {
          title: 'DH 201 · On the Job: Safe and in scope',
          lines: [
            'Case 1: a glove tears mid-visit',
            'Case 2: a sharp goes through a glove',
            'Case 3: “Is it cancer?”',
            'Case 4: a photo and a friend’s chart',
          ],
        },
      },
      { say: 'The rule behind it is standard precautions: treat every patient’s blood and saliva as if it could carry infection. Then you never guess who is safe.' },
      {
        say: 'Standard precautions are a short list you do every time.',
        board: {
          title: 'Standard precautions',
          lines: [
            'Clean hands before gloving and after removal',
            'Gloves, mask, eye protection, gown or lab coat',
            'New gloves for every patient; never wash and reuse',
            'Sterile instruments from a sealed pouch, opened at the chair',
            'Used needles straight into a sharps container',
          ],
        },
      },
      { say: 'Case one. Mid-cleaning, a glove tears. Stop, step back, remove the gloves, wash your hands, glove up again, and tell the patient what you are doing.' },
      { say: 'Wash with soap and water for at least twenty seconds. An alcohol hand rub is fine when hands are not visibly dirty; soap is for dirt and blood.' },
      { say: 'Case two. A sharp goes through your glove and breaks the skin. Do not wait. Wash the wound with soap and water, then report it to your supervisor.' },
      {
        say: 'Here is the order, and the law behind it.',
        board: {
          title: 'After a sharps injury',
          lines: [
            '1. Wash the area with soap and water',
            '2. Report it to your supervisor at once',
            '3. Get medical evaluation and follow-up quickly',
            '4. Write down what, when and which instrument',
            '5. Your employer must provide the follow-up free',
          ],
        },
      },
      { say: 'Why report? Some treatments work best if started within hours. In the U.S., OSHA’s bloodborne pathogens standard requires every office to have a plan.' },
      {
        check: {
          ask: 'A sharp goes through your glove and you wash the wound. What is the next step?',
          replies: [
            'Finish the cleaning first',
            'Report it to your supervisor at once',
            'Say nothing unless it bleeds a lot',
            'Put on a bandage and carry on',
          ],
          right: 1,
          why: 'Report right away so you can be evaluated and treated if needed. Waiting or hiding it can cost you the window when treatment works best.',
        },
      },
      { say: 'Chemicals too. Disinfectants come with a safety data sheet, an SDS. It lists the gloves and eyewear to use and what to do after a splash.' },
      { say: 'Case three. “Is it cancer?” You do not diagnose or guess. Your state’s dental practice act says what a hygienist may do, and states differ.' },
      {
        say: 'You can always do the honest thing.',
        board: {
          title: 'Scope: say what you saw',
          lines: [
            'Say: “I see something the dentist needs to check.”',
            'Do not say: “It is nothing” or “It is cancer.”',
            'Do: get the dentist, then write it down',
            'Know your state’s dental practice act',
          ],
        },
      },
      {
        check: {
          ask: 'A coworker says, “Look up my friend’s chart to see if she came in today.” What do you do?',
          replies: [
            'Look it up, since a quick peek is harmless',
            'Look it up but tell no one',
            'Print the chart for her',
            'Politely refuse, because charts are read only for patient care',
          ],
          right: 3,
          why: 'Looking up a chart with no care reason breaks privacy rules and can cost you your job. Refuse kindly and say charts are for care only.',
        },
      },
      { say: 'Case four. A patient says, “Take a photo of my teeth and post it!” Even then, not from your own account. Follow the office’s consent form and policy.' },
      { say: 'Privacy is more than photos. Do not talk about patients in the hall or at lunch. Log off screens. No story that could identify a patient goes online.' },
      { say: 'Last, honesty. If you slip, say a wrong tooth or a missed step, tell the dentist at once and write a correction. It protects the patient and you.' },
      {
        lab: {
          title: 'Safety walk at the tray',
          at: 2,
          intro: 'Come to the instrument tray. Linh has set up Dana’s cleaning. We walk the safety steps before one instrument touches a mouth.',
          steps: [
            {
              do: 'Check the pouch',
              see: 'The instruments sit in a sealed pouch whose indicator strip has changed color, showing it went through the sterilizer. You open it at the chair, in front of the patient.',
            },
            {
              do: 'Put on your protective gear in order',
              ask: 'Which goes on last, just before the patient is touched?',
              replies: ['Gloves', 'Mask', 'Gown'],
              right: 0,
              why: 'Gloves go on last so that they touch nothing between putting them on and the patient. The gown, mask and eyewear go on first.',
            },
            {
              do: 'Put a used needle away',
              ask: 'Where does a used needle go?',
              replies: ['Back into the pouch', 'Into the regular trash', 'Straight into the sharps container'],
              right: 2,
              why: 'Used needles go at once into a puncture-resistant sharps container. Never into the trash or back into a pouch, where someone could be stuck.',
            },
            {
              do: 'Read the disinfectant label',
              see: 'The label says how long a surface must stay wet and which gloves to wear. The full SDS is in a binder by the sink. You check both before using a new product.',
            },
            {
              do: 'Take off gloves and wash before the chart',
              ask: 'Why wash before you touch the keyboard or the chart?',
              replies: ['So that germs from dirty gloves are not spread to shared surfaces', 'So the chart stays dry', 'It is only for show'],
              right: 0,
              why: 'Gloves that touched a mouth would carry germs to the keyboard, the next patient and your own face. Clean hands stop that chain.',
            },
          ],
          record: 'In your own words: what are the first two things you do after a glove tears or a sharp breaks the skin?',
          after: 'Habits first. Standard precautions work because you do them every time, without deciding.',
        },
      },
      {
        solve: {
          title: 'Hand-washing time',
          prompt: 'Washing your hands with soap and water, you scrub for at least how many seconds? Type the number.',
          answer: 20,
          hints: [
            'A common way to time it is to hum a short song twice.',
            'The standard public-health advice is at least twenty seconds.',
          ],
          solution: 'Scrub for at least 20 seconds, covering the palms, backs of the hands, between the fingers and under the nails, then rinse and dry.',
          after: 'Twenty seconds. Most people stop at about five.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do if a sharp goes through your glove and breaks the skin, and why?',
          look: ['wash', 'report', 'supervisor', 'medical', 'hours'],
          model: 'I wash the wound with soap and water, report it to my supervisor right away, get medical evaluation and follow-up, and write down what happened. Treatment works best if it is started within hours, and my employer must provide the follow-up.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Standard precautions: clean hands, protective gear, new gloves for each patient, sterile instruments and sharps into a sharps container.',
      'After a sharps injury: wash, report at once, get evaluated and write it down. The employer provides the follow-up.',
      'A hygienist describes and tells the dentist. In the U.S., your scope is set by your state’s dental practice act.',
      'Charts, photos and stories are private. Look only when you are caring for the patient, and never post online.',
    ],
    words: [
      { term: 'standard precautions', means: 'the basic infection control used with every patient: hand hygiene, protective gear, clean instruments' },
      { term: 'PPE', means: 'personal protective equipment: gloves, mask, eye protection and gown' },
      { term: 'sharps', means: 'needles and other objects that can cut or puncture skin' },
      { term: 'SDS', means: 'safety data sheet: the sheet that says how to use a chemical safely' },
      { term: 'scope of practice', means: 'what a licensed professional may legally do, set by state law' },
      { term: 'dental practice act', means: 'a state’s law that defines what dentists and hygienists may do' },
    ],
    homework: {
      deed: 'Read an SDS and write a one-page safety checklist',
      how: '1. Choose one cleaning product you own, such as a household disinfectant, and find its safety data sheet on the maker’s website. 2. Write down the protective gear it names, how long a surface must stay wet, and what to do after a splash in the eyes or on the skin. 3. Never mix products, and use nothing you are unsure about. 4. Add five standard-precaution steps from this lesson. 5. Put it on one page titled “My safety checklist” and keep it.',
      link: 'https://www.osha.gov/bloodborne-pathogens',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'dh201-13',
    title: 'Plan your Know Your Mouth kit',
    minutes: 12,
    goals: [
      'Choose one reader and one idea that fit on a single page',
      'Name two real sources before you write a word',
      'Plan four sittings with minutes for each part',
    ],
    steps: [
      {
        say: 'Welcome back. This last unit is yours. Over four lessons you build one real project, Know Your Mouth, in your own life, and you keep it.',
        board: {
          title: 'DH 201 · Your Project: Know Your Mouth',
          lines: [
            'Four lessons: plan, build, check, finish',
            'A baseline of your own mouth',
            'A one-page handout that teaches one idea',
            'A ten-question quiz to see if it worked',
          ],
        },
      },
      { say: 'Real clinics do all three: a baseline record, a handout for the patient, and a check that the patient understood. You will have real work to show.' },
      {
        say: 'The kit has three parts. Today you plan; the next lessons build, check and finish them.',
        board: {
          title: 'The kit: three parts',
          lines: [
            'A. Baseline: your tooth chart, photos and notes',
            'B. Handout: one page that teaches one idea',
            'C. Quiz: ten questions and an answer key',
            'Four sittings: plan, build, check, finish',
          ],
        },
      },
      { say: 'Part A is about you: lesson nine’s record, done in real life. Your chart, a few photos and what you notice. A baseline lets you see change later.' },
      { say: 'Part B is about someone else. Pick one real reader and one idea from this course. A handout for everyone teaches no one.' },
      { say: 'Choose your reader with care: a parent, a sibling, a roommate, a younger cousin. Someone who will read one page and answer ten questions.' },
      {
        say: 'Now the idea. Pick one, because a page has room for one.',
        board: {
          title: 'Pick one idea',
          lines: [
            'Tooth names, numbers and surfaces',
            'What is under the gum: layers and support',
            'Which nerve goes numb, and why',
            'Healthy gums, and signs to show a dentist',
            'One idea only: this is not the whole course',
          ],
        },
      },
      { say: 'Scope it small. A one-page handout holds about 150 to 250 words, one picture and three key points. If it needs more room, you picked too much.' },
      {
        check: {
          ask: 'Which handout topic is best scoped for one page?',
          replies: [
            'All of dental anatomy',
            'The layers of a tooth and what holds it in the jaw',
            'Everything about teeth, gums and jaws',
            'Dentistry',
          ],
          right: 1,
          why: 'One clear idea fits a page. The other topics are whole courses, and a reader would be lost in them.',
        },
      },
      {
        say: 'Write the plan on one page before you write any handout.',
        board: {
          title: 'Plan on one page',
          lines: [
            'Reader: who, and what they already know',
            'Idea: one sentence',
            'Three key points to remember',
            'What they can do afterward',
            'Two sources for the facts',
          ],
        },
      },
      { say: 'Name two real sources first: the ADA’s MouthHealthy site, the National Institute of Dental and Craniofacial Research, or your anatomy textbook.' },
      { say: 'Your kit is general education, not advice for anyone’s treatment. Say so at the bottom, and tell readers to ask a dentist about their own mouth.' },
      {
        check: {
          ask: 'A plan says “Reader: everyone.” What is the problem?',
          replies: [
            'A handout for everyone fits no one, so pick a real person',
            'Nothing, since more readers is better',
            'It needs more pictures',
            'It should be shorter',
          ],
          right: 0,
          why: 'Without a real reader you cannot decide what words or examples to use, and you cannot test it later. Pick a person you know.',
        },
      },
      { say: 'Plan the time. You have four sittings of about forty minutes. A plan with no minutes in it is a wish, so give every part some.' },
      {
        solve: {
          title: 'Minutes left to check and finish',
          prompt: 'You have four sittings of 40 minutes. Part A (baseline) needs 40 minutes, Part B (handout) 60 minutes and Part C (quiz) 20 minutes. How many minutes are left for checking and finishing?',
          answer: 40,
          hints: [
            'Total time: 4 sittings × 40 minutes.',
            'Add up the parts: 40 + 60 + 20. Take that from the total.',
          ],
          solution: 'Total 4 × 40 = 160 minutes. The parts take 40 + 60 + 20 = 120. That leaves 160 − 120 = 40 minutes for checking and finishing.',
          after: 'Forty minutes. If you drift past the plan, you will find out here, not at the deadline.',
        },
      },
      {
        code: {
          title: 'Write your one-page plan',
          kind: 'write',
          prompt: 'Write your project plan in a short paragraph (60 to 180 words): your reader, the one idea, three key points, two sources, the minutes for each part, and a line that the handout is general education and not advice. Use made-up names if you like.',
          starter: 'I will make a handout about teeth.',
          tests: [
            { name: 'Is 60 to 180 words long', words: [60, 180] },
            { name: 'Names a reader', uses: '\\breader\\b', flags: 'i' },
            { name: 'Lists three key points', uses: 'key points?', flags: 'i' },
            { name: 'Names a source: MouthHealthy, NIDCR, the ADA or a textbook', uses: '(MouthHealthy|NIDCR|\\bADA\\b|textbook)', flags: 'i' },
            { name: 'Gives minutes for the parts', uses: 'minutes', flags: 'i' },
            { name: 'Says it is general education, not advice, or to ask a dentist', uses: '(general education|not advice|ask (a|your|their) dentist)', flags: 'i' },
          ],
          hints: [
            'Begin with “Reader:” and a real person, then “Idea:” in one sentence.',
            'Name your sources and give minutes for the baseline, the handout and the quiz.',
            'End with the line that this is general education and the reader should ask a dentist about their own mouth.',
          ],
          solution: 'Reader: my brother Sam, 16. Idea: why a tooth has layers and what holds it in the jaw. Key points: enamel cannot grow back, dentin is why cold makes a tooth zing, and a ligament holds the root. Sources: MouthHealthy and my anatomy textbook. Time: 40 minutes for my baseline, 60 for the handout, 20 for the quiz and 40 to check and finish. The handout will say it is general education and that he should ask a dentist about his own teeth.',
          review: 'Look for a real reader, one idea, three key points, two named sources, minutes for each part and the general-education line.',
          after: 'A page of plan saves hours of rewriting. Now you know what you are making and for whom.',
        },
      },
      {
        note: {
          prompt: 'Write who your reader is, in a few words, and the one idea you will teach them.',
          example: 'My brother Sam, 16. Why a tooth has layers and what holds it in the jaw.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The kit has three parts: your baseline, a one-page handout for a real reader, and a ten-question quiz.',
      'Pick one reader and one idea. A page holds about 150 to 250 words, one picture and three key points.',
      'Name two real sources before writing, and put a line on the handout that it is general education, not advice.',
      'A plan has minutes in it. Four sittings of forty minutes leave room to check and finish.',
    ],
    words: [
      { term: 'baseline', means: 'a record of how things stand now, so that later change can be seen' },
      { term: 'handout', means: 'a short page given to a patient to teach one idea' },
      { term: 'key point', means: 'one of the few things a reader should remember after reading' },
      { term: 'scope', means: 'how much a project will include, and what it leaves out' },
      { term: 'source', means: 'where a fact came from, such as a trusted site or textbook' },
    ],
    homework: {
      deed: 'Write your Know Your Mouth plan',
      how: '1. Choose your reader, a real person who agrees to read one page and answer ten questions. 2. Choose one idea from the list on the board. 3. Write the plan page: reader, idea in one sentence, three key points, what the reader can do afterward. 4. Find two sources and write each of your three facts next to where you found it. 5. Put four sittings of about 40 minutes on your calendar, with the part for each. Keep the plan: you use it next lesson.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'dh201-14',
    title: 'Build the baseline and the first draft',
    minutes: 13,
    goals: [
      'Take clear dated photos and chart your own mouth as a baseline',
      'Draft a handout in the right order: points, picture, words',
      'Write a first draft without worrying that it is rough',
    ],
    steps: [
      {
        say: 'Welcome back. Today you build Part A, your baseline, and a first draft of Part B, your handout. A draft is rough on purpose. You fix it next lesson.',
        board: {
          title: 'DH 201 · Your Project: Build it',
          lines: [
            'Part A: photos, chart and notes about your mouth',
            'Part B: a first draft, ugly is fine',
            'Today’s rule: get it down, then make it right',
            'Clean hands, nothing sharp in your mouth',
          ],
        },
      },
      { say: 'Start with Part A. A baseline is how things stand today, so later you can tell what changed. Clinics take one at the very first visit.' },
      { say: 'Photographs need light and a steady phone. Face a window or a lamp, keep the flash off, and take three shots of each view so at least one is sharp.' },
      {
        say: 'Take the same five views, so every photo can be compared.',
        board: {
          title: 'Five views for your baseline',
          lines: [
            'Front: teeth together, smiling',
            'Left and right: cheek pulled aside, teeth together',
            'Biting surfaces: upper, lower; a clean mirror helps',
            'Tongue: top, then each side stuck out',
            'Date every photo, and use the same light each time',
          ],
        },
      },
      { say: 'Use clean hands. A clean spoon can hold the cheek aside. Never put anything sharp in your mouth. You are taking photos, not doing an exam.' },
      { say: 'Then the chart. Draw the 32 teeth and mark what you know: fillings, crowns, missing teeth, wisdom teeth. Write “unknown” where you do not know.' },
      {
        say: 'Notes finish Part A. Keep them in the same two voices as your handoff.',
        board: {
          title: 'Baseline notes',
          lines: [
            'What I notice or remember: in my own words',
            'What the photos show: place, color, size',
            'Never a disease name; “ask my dentist” instead',
            'Date at the top, and keep the old notes',
          ],
        },
      },
      { say: 'Write what you notice, then what the photos show, with no guessing. If a sore or swelling worries you, call a dentist; do not wait.' },
      {
        check: {
          ask: 'In your photo you see a dark spot on a back tooth. What goes in your baseline notes?',
          replies: [
            'Where it is and how big, plus a reminder to ask your dentist',
            'That it is a cavity',
            'Nothing, since you are not a dentist',
            'That you will scrape it with a pin',
          ],
          right: 0,
          why: 'Describe what you see and flag it for a dentist. You cannot tell a stain from a cavity in a photo, and nothing sharp belongs in your mouth.',
        },
      },
      { say: 'Now Part B. Draft the handout in this order: the three key points first, then a picture, then the words around them. Points first stops you rambling.' },
      {
        say: 'Here is the drafting order for the handout.',
        board: {
          title: 'Drafting order',
          lines: [
            '1. Three key points, one sentence each',
            '2. One picture you draw yourself',
            '3. A short intro: why should the reader care?',
            '4. One thing the reader can do afterward',
            '5. Your sources and the “general education” line',
          ],
        },
      },
      { say: 'Write the way you talk to your reader. Short sentences, common words and one example. If a school word slips in, swap it or explain it once.' },
      { say: 'Draw your own picture. A hand-drawn tooth with five labels teaches better than a busy page of clip art, and it is yours to show.' },
      { say: 'Facts need a home. Next to each key point, jot where you found it. That list is what you check against next lesson.' },
      {
        check: {
          ask: 'Which drafting order is best?',
          replies: [
            'Picture, then sources, then points',
            'Intro, then everything you know',
            'Start with the quiz',
            'Three key points, picture, intro, action, sources',
          ],
          right: 3,
          why: 'Points come first so the page stays about three things. The picture and words then serve those points.',
        },
      },
      {
        lab: {
          title: 'Practice the baseline on the typodont',
          at: 0,
          intro: 'Come to the demonstration table. Before you photograph your own mouth, practice the views on the typodont and label one photo.',
          steps: [
            {
              do: 'Set the light',
              ask: 'Where does the light go for a clear photo?',
              replies: ['Behind the typodont, so it glares', 'In front, shining on the teeth', 'Nowhere, use flash only'],
              right: 1,
              why: 'Light that falls on the teeth shows detail. Light behind makes a silhouette, and a flash flattens the surface and makes glare.',
            },
            {
              do: 'Photograph the front view',
              see: 'You center the front teeth in the frame and rest the phone on the edge of the table. The two front teeth sit at the middle of the picture, and the midline is straight.',
            },
            {
              do: 'Photograph the biting surfaces',
              ask: 'Why take three shots of each view?',
              replies: ['Three are required by law', 'One of them is usually blurred or in shadow', 'The phone needs to warm up'],
              right: 1,
              why: 'Hands shake and shadows move. With three tries, at least one is usually sharp enough to use.',
            },
            {
              do: 'Label one print',
              see: 'You circle the lower right first molar and write “#30, biting surface, 5 cusps.” Every word on your label comes from an earlier lesson.',
            },
            {
              do: 'Name the file',
              ask: 'What should go in each photo’s file name?',
              replies: ['Nothing, the phone knows', 'The view and the date', 'Your password'],
              right: 1,
              why: 'View plus date lets you compare photos months apart. A password never belongs in a file name.',
            },
          ],
          record: 'In your own words: what five views will you take for your baseline?',
          after: 'Same light, same views, dated. That is how a baseline becomes useful months later.',
        },
      },
      {
        solve: {
          title: 'How many photos?',
          prompt: 'You will take three photos of each of the five baseline views. How many photos is that in all?',
          answer: 15,
          hints: [
            'There are five views and three photos of each.',
            'Multiply: 5 × 3.',
          ],
          solution: '5 views × 3 photos each = 15 photos. Keep the sharpest one of each view and delete the rest.',
          after: 'Fifteen, and five keepers. Quality beats quantity in a baseline.',
        },
      },
      {
        note: {
          prompt: 'Write your three key points as one sentence each, in plain words.',
          example: 'Enamel cannot grow back. Dentin is why cold makes a tooth zing. A stretchy ligament holds each root to the bone.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A baseline is dated photos, a chart and notes about your own mouth, taken the same way each time.',
      'Take five views, three shots of each, in good light with the flash off, and never use anything sharp.',
      'Draft the handout in order: three key points, one picture, a short intro, one action, then sources.',
      'Chart only what you know, write unknown for the rest, and describe what you see without naming a disease.',
    ],
    words: [
      { term: 'baseline record', means: 'the dated first record of a patient’s mouth, used to see change later' },
      { term: 'draft', means: 'an early version that is expected to be fixed' },
      { term: 'midline', means: 'the imaginary line between the two upper front teeth' },
      { term: 'diagram', means: 'a simple labeled drawing' },
      { term: 'unknown', means: 'what you write on a chart when you do not know, instead of guessing' },
    ],
    homework: {
      deed: 'Build your baseline and draft your handout',
      how: '1. Take your five baseline views, three shots each, in good light with no flash. Keep the sharpest of each and name each file with the view and the date. 2. Draw your 32-tooth chart and mark fillings, crowns, missing teeth and wisdom teeth you know of; write unknown for the rest. 3. Write a few lines of notes: what you notice, and what the photos show. Use nothing sharp in your mouth. 4. Draft your handout in the drafting order, with your own drawing. 5. Next to each key point, write where the fact came from. Keep everything in one folder.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'dh201-15',
    title: 'Check it, test it, improve it',
    minutes: 13,
    goals: [
      'Check every claim against two sources',
      'Test the handout on a real reader and fix what they stumble on',
      'Keep a change log that shows how you worked',
    ],
    steps: [
      {
        say: 'Welcome back. A first draft is a guess. Today you check it three ways: the facts, a real reader and the plain words.',
        board: {
          title: 'DH 201 · Your Project: Check it',
          lines: [
            'Facts: every claim against two sources',
            'Reader: a real person tries it and says it back',
            'Words: short sentences, no school words',
            'Fix list: the biggest problem first',
          ],
        },
      },
      { say: 'Facts first. Take each key point and find it in two sources. If they disagree, or you cannot find it, soften the claim or cut it.' },
      {
        say: 'Use the same small table for every claim.',
        board: {
          title: 'The fact check',
          lines: [
            'Claim: your sentence',
            'Source 1: page or link',
            'Source 2: page or link',
            'Match? Yes, no, or “differs by person”',
            'No match: rewrite, soften or cut',
          ],
        },
      },
      { say: 'Watch the words always, never and everyone. “Adults have up to 32 teeth” is true. “Everyone has 32” is not, because many people have fewer.' },
      { say: 'Ages work the same way. Eruption times are averages, and healthy children vary. Say “around age six,” never “at age six.”' },
      {
        check: {
          ask: 'Your draft says, “Everyone’s wisdom teeth come in at 18.” What do you do?',
          replies: [
            'Leave it, since it is close enough',
            'Delete the sentence and say nothing about wisdom teeth',
            'Change it to “usually between about 17 and 21, and some people never get them”',
            'Change it to “always at 20”',
          ],
          right: 2,
          why: 'Wisdom teeth come in over a range, and some people never get them. A true, softened claim beats a neat false one.',
        },
      },
      { say: 'Now the reader test. Hand your reader the handout and say nothing. Watch where they pause, frown or reread a line. Those places need work.' },
      {
        say: 'Run the test the same way every time.',
        board: {
          title: 'The reader test',
          lines: [
            '1. Hand it over; do not explain it',
            '2. Time how long they take to read it',
            '3. Ask: “What is the main idea?”',
            '4. Ask them to say each key point in their words',
            '5. Write down every place they stumbled',
          ],
        },
      },
      { say: 'This is teach-back from lesson eleven, aimed at your own work. If they miss a point, the page is at fault, not the reader.' },
      { say: 'Then count. Divide the words by the sentences. Aim for an average of about fifteen words a sentence or fewer. Long sentences bury good facts.' },
      {
        check: {
          ask: 'Your reader says the main idea back wrongly. What is the best response?',
          replies: [
            'Tell them to read it more slowly',
            'Explain it aloud and leave the page alone',
            'Decide your reader is not clever enough',
            'Rewrite the confusing part and test it again',
          ],
          right: 3,
          why: 'A wrong teach-back is information about the page. Rewrite the unclear part, then test again, ideally on a second person.',
        },
      },
      {
        say: 'Run this layout check before you call a page finished.',
        board: {
          title: 'Layout check',
          lines: [
            'Type at least 12 point, plain font',
            'A clear title and short paragraphs',
            'Dark text on a light page',
            'One picture, big enough to read its labels',
          ],
        },
      },
      { say: 'Layout counts. Use at least 12-point type, a clear title, short paragraphs with space between them, and dark text on a light page. Skip fancy fonts.' },
      { say: 'Check the picture too. Are the labels spelled right? Does each line point to the right part? A wrong label is worse than no label.' },
      {
        check: {
          ask: 'You found a typo, a wrong tooth label and a confusing paragraph. Which do you fix first?',
          replies: [
            'The wrong tooth label, since it teaches something false',
            'The typo',
            'The font color',
            'The page border',
          ],
          right: 0,
          why: 'A false fact does the most harm, so it goes first. The confusing paragraph is next, then the typo.',
        },
      },
      { say: 'Keep a short change log: what you found, and what you changed. It shows how you work, and an interviewer will like it.' },
      {
        solve: {
          title: 'Average sentence length',
          prompt: 'A draft handout has 180 words in 12 sentences. What is the average number of words a sentence?',
          answer: 15,
          hints: [
            'Divide the number of words by the number of sentences.',
            '180 ÷ 12.',
          ],
          solution: '180 ÷ 12 = 15 words a sentence. That is right at the target of about fifteen or fewer.',
          after: 'Fifteen. At or under that, a page is easy to read.',
        },
      },
      {
        code: {
          title: 'Fix the draft paragraph',
          kind: 'write',
          prompt: 'Rewrite this draft for a 16-year-old in three or four plain sentences, and correct the claim that is untrue. Draft: “The periodontal ligament anchors the cementum to the alveolar bone and permits physiologic mobility. Enamel is alive and grows back if you brush enough.”',
          starter: 'The periodontal ligament anchors the cementum to the alveolar bone. Enamel grows back if you brush enough.',
          tests: [
            { name: 'Is 30 to 80 words long', words: [30, 80] },
            { name: 'Leaves out the school words', lacks: '(periodontal|cementum|alveolar|physiologic)', flags: 'i' },
            { name: 'Says something holds the tooth in place', uses: '(fibers|holds|anchor)', flags: 'i' },
            { name: 'Says enamel cannot grow back', uses: '(cannot|can’t|can\'t|can not|does not|doesn’t|doesn\'t|never)\\s+(grow|regrow)', flags: 'i' },
            { name: 'Does not repeat the false claim', lacks: 'grows back if', flags: 'i' },
          ],
          hints: [
            'Say what the ligament does without its name: it is a set of fibers that holds the root to the jaw.',
            'Fix the false claim: enamel is not alive, so once it is lost it does not grow back.',
            'Use short sentences, and no word that a 16-year-old would need to look up.',
          ],
          solution: 'Under the gum, tiny stretchy fibers hold each tooth’s root to the jawbone, like a cushioned anchor, so the tooth can give a little when you chew. The hard outer layer of the tooth, enamel, is not alive and cannot grow back once it is lost. Brushing and fluoride protect the enamel you have.',
          review: 'Look for plain words, a correct explanation of what holds the root, the false claim fixed, and short sentences.',
          after: 'Plain, true and short. That is what checking is for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check facts against two sources and test the handout on a real reader?',
          look: ['two sources', 'reader', 'wrong', 'say it back', 'fix'],
          model: 'Two sources catch mistakes that one source or my memory would miss. A real reader shows me what is unclear, because if they cannot say it back, the page is at fault. Both let me fix problems before I show the work to anyone else.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check every claim against two sources. Soften or cut what you cannot match, and distrust always, never and everyone.',
      'Test the handout on a real reader without explaining it. If they cannot say it back, fix the page and test again.',
      'Aim for about fifteen words a sentence or fewer, 12-point type or larger, dark text on a light page.',
      'Fix the worst problem first, a false fact before a typo, and keep a change log.',
    ],
    words: [
      { term: 'fact check', means: 'comparing each claim with trusted sources to be sure it is true' },
      { term: 'reader test', means: 'having a real person read your work and say it back' },
      { term: 'change log', means: 'a short list of what was found wrong and what was changed' },
      { term: 'readability', means: 'how easily a reader can understand the words and sentences' },
      { term: 'soften a claim', means: 'to change an absolute statement into one that is true, such as “usually”' },
    ],
    homework: {
      deed: 'Fact-check, reader-test and revise your handout',
      how: '1. Make a fact-check table with each key point and two sources, and mark match, no match or differs by person. Fix anything that does not match. 2. Hand your handout to your reader without explaining it. Time them, ask for the main idea and each key point in their words, and write down where they stumbled. 3. Count your words and sentences and divide; shorten sentences if the average is over about 15. 4. Check that the type is at least 12 point and the picture labels are right. 5. Revise and write a change log. Keep the revised handout and the log.',
      link: 'https://www.nidcr.nih.gov',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'dh201-16',
    title: 'Finish it, show it, name it',
    minutes: 13,
    goals: [
      'Finish the quiz and put the whole kit in one folder',
      'Turn the project into a résumé line and a 60-second answer',
      'Name an honest next step for learning this field',
    ],
    steps: [
      {
        say: 'Welcome back. Today you finish the kit, put it together so it can be shown, and learn to talk about it. A project nobody can see helps nobody.',
        board: {
          title: 'DH 201 · Your Project: Show it',
          lines: [
            'Finish: the quiz, the final handout, one folder',
            'Show: a résumé line and a portfolio page',
            'Say: a 60-second answer for an interview',
            'Next: where this field leads',
          ],
        },
      },
      { say: 'First finish Part C. Write ten quiz questions from your handout, with an answer key. Each tests one key point your reader can find on the page.' },
      {
        say: 'Keep the quiz simple and fair.',
        board: {
          title: 'Part C: the quiz',
          lines: [
            'Ten questions: pick one, fill in, short answer',
            'Each one tied to one key point',
            'Answer key on a separate page',
            'Give it after reading, not before',
          ],
        },
      },
      { say: 'Run it once. If your reader gets most right, the handout works. If they miss one question every time, the fault is on the page.' },
      { say: 'Now assemble. Put the baseline, handout, quiz and change log in one folder with clear names and dates. A PDF of the handout beats a photo of paper.' },
      {
        say: 'A tidy folder can be shown in a minute.',
        board: {
          title: 'The kit folder',
          lines: [
            '1_Baseline: chart, photos, notes',
            '2_Handout: the final version as a PDF',
            '3_Quiz: questions and the answer key',
            '4_Change_log: what you checked and fixed',
          ],
        },
      },
      { say: 'Privacy. Your own photos are yours. Never put anyone else’s mouth or name in the kit without their written okay, and share your own only by choice.' },
      { say: 'Now name it. A résumé line has a verb, what you made, who it was for and a result: “Designed a one-page patient handout and tested it with a reader.”' },
      {
        say: 'Four rules keep a résumé line strong and honest.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: designed, wrote, tested',
            'Say what you made and for whom',
            'Add a real result or a number',
            'One or two lines',
            'Never claim a job or license you do not hold',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: [
            'Worked as a dental hygienist',
            'Designed a one-page tooth handout and tested it with a reader, who scored 8 of 10',
            'Expert in oral anatomy',
            'Helped at a clinic',
          ],
          right: 1,
          why: 'It has a verb, an object, a reader and a result, and every word is true. The first and third claim more than a student has done, and the last says nothing.',
        },
      },
      { say: 'In an interview, answer with a short story: the situation, your task, what you did and the result. Sixty seconds is enough. Your project is the story.' },
      {
        say: 'The same four beats work for any project you ever do.',
        board: {
          title: 'The story in sixty seconds',
          lines: [
            'Situation: the problem, in one sentence',
            'Task: what you set out to do',
            'Action: what you did, step by step',
            'Result: what happened, with a number',
          ],
        },
      },
      { say: 'Be ready for “what went wrong?” Honesty wins: “My reader missed one point, so I rewrote it with an example. Next time I would test two readers.”' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the best answer?',
          replies: [
            'Nothing went wrong',
            'Blame the reader',
            'Change the subject',
            'Describe one real problem, what you changed and what you learned',
          ],
          right: 3,
          why: 'Everyone’s project has problems. A real one, with the fix and the lesson, shows you can check and improve your work.',
        },
      },
      { say: 'What next? DH 202, Periodontology and Preventive Care. In the U.S., hygiene programs are accredited by CODA, and practicing needs a state license.' },
      { say: 'A good next step: ask a local dental office if you may observe a hygienist for a day. Some say yes, some no, and all have privacy rules. Follow them.' },
      {
        solve: {
          title: 'Reader quiz score',
          prompt: 'Your reader answers 8 of the 10 quiz questions correctly. What is the score as a percent? Type the number.',
          answer: 80,
          hints: [
            'Divide the correct answers by the total: 8 ÷ 10.',
            'Multiply the result by 100 to get a percent.',
          ],
          solution: '8 ÷ 10 = 0.8, and 0.8 × 100 = 80 percent.',
          after: 'Eighty percent. If a question was missed every time, the page needs a fix there.',
        },
      },
      {
        code: {
          title: 'Résumé line and 60-second answer',
          kind: 'write',
          prompt: 'Write one résumé line about your kit, then a short interview answer (60 to 160 words in all) saying what you made, how you checked it and what the result was. Be honest. Use a made-up result if you have not finished.',
          starter: 'I am an expert in teeth.',
          tests: [
            { name: 'Is 60 to 160 words long', words: [60, 160] },
            { name: 'Says what you made: a handout', uses: 'handout', flags: 'i' },
            { name: 'Says how you checked it: tested or a reader', uses: '(tested|reader|teach-back)', flags: 'i' },
            { name: 'Gives a result with a number', uses: '\\d', flags: 'i' },
            { name: 'Claims no license or expertise', lacks: '(licensed|certified|expert|years of experience)', flags: 'i' },
          ],
          hints: [
            'Start the résumé line with a verb such as designed or wrote, then what and for whom.',
            'Tell the story in order: what you wanted, what you did, and what happened.',
            'Include a number, like a quiz score, and do not claim a job or license.',
          ],
          solution: 'Résumé line: Designed a one-page patient handout on the layers of a tooth and tested it with a reader, who answered 8 of 10 quiz questions correctly. Interview answer: I wanted to explain tooth anatomy in plain words, so I wrote a handout for my brother. I checked each fact against two sources and watched him read it. He missed one point, so I rewrote it with an example, and on the second try he scored 9 of 10.',
          review: 'Look for a verb, what and for whom, how it was checked, a real number and no claim of a job or license.',
          after: 'True, specific and short. That is how a student project reads like work.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you would improve in your kit and one thing you want to learn next.',
          example: 'I would test with two readers. Next I want to learn how gum disease starts, in DH 202.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a ten-question quiz, a final handout as a PDF and one tidy folder with the baseline, quiz and change log.',
      'A résumé line has a verb, what you made, who it was for and a real result, and it never claims a job or license you do not hold.',
      'Tell the project as a sixty-second story: situation, task, action, result. Be honest about what went wrong.',
      'Next: DH 202 and, if you can, a day observing a hygienist, with that office’s privacy rules followed.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé', means: 'a one-page summary of your work, study and skills' },
      { term: 'answer key', means: 'the correct answers to a quiz, kept on a separate page' },
      { term: 'CODA', means: 'the Commission on Dental Accreditation, which accredits U.S. hygiene programs' },
      { term: 'observe', means: 'to watch a professional at work, with the office’s permission' },
    ],
    homework: {
      deed: 'Finish your kit, then show it to one person',
      how: '1. Write your ten-question quiz with an answer key, give it to your reader after they read the handout, and mark it. 2. Fix the handout where a question was missed. 3. Put the baseline, final handout (as a PDF), quiz and key, and change log in one folder with clear names. 4. Write one résumé line and a 60-second interview answer, with a real number in each. 5. Show the folder to one person and ask what was clearest and what was not. Optional: write to a local dental office asking whether you could observe a hygienist for a day. Keep the folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A chart reads "mesial-occlusal cavity on #14". Which tooth, and which surfaces?',
    replies: [
      'Upper left first molar; the side toward the midline and the biting surface',
      'Upper right first molar; the side toward the midline and the biting surface',
      'Upper left first molar; the side toward the cheek and the biting surface',
      'Lower left first molar; the side away from the midline and the biting surface',
    ],
    right: 0,
    why: '#14 is the upper left first molar. Mesial is the side toward the midline, and occlusal is the biting surface. Buccal would be toward the cheek.',
  },
  {
    ask: 'A child has all 20 baby teeth. Compared with an adult mouth, which kind of tooth is missing entirely?',
    replies: ['Incisors', 'Canines', 'Premolars', 'Molars'],
    right: 2,
    why: 'Baby teeth are 8 incisors, 4 canines and 8 molars. Permanent premolars arrive later, taking the place of the baby molars.',
  },
  {
    ask: 'Which Universal number is the lower right third molar, the last tooth in the numbering?',
    replies: ['#1', '#16', '#17', '#32'],
    right: 3,
    why: 'The system starts at the upper right third molar, #1, and ends at the lower right third molar, #32. #16 and #17 are the left third molars.',
  },
  {
    ask: 'A patient has gum recession and now feels a sharp zing from cold on the root. Which layer is mainly responsible?',
    replies: [
      'Dentin, with open tubes after the thin cementum is lost',
      'Enamel, which has nerve endings',
      'Alveolar bone, which touches the cold air',
      'The periodontal ligament, which is exposed',
    ],
    right: 0,
    why: 'Roots are covered by thin cementum, not enamel. Without it, the tiny tubes in the dentin carry the cold to the nerve. Enamel has no nerves.',
  },
  {
    ask: 'Which structure anchors the root of a tooth in the jaw and lets it give slightly under chewing?',
    replies: ['The gingiva', 'The periodontal ligament', 'The pulp', 'The enamel'],
    right: 1,
    why: 'The periodontal ligament is a sling of fibers between cementum and bone. The gum seals around the tooth but does not hold it in the socket.',
  },
  {
    ask: 'A child of seven has a new tooth behind the last baby molar, with no baby tooth lost there. What is it most likely?',
    replies: ['A wisdom tooth', 'A permanent first molar', 'An extra tooth that needs removal', 'A second premolar'],
    right: 1,
    why: 'The permanent first molar comes in at about age 6, behind the baby teeth, and replaces none of them. That is why it is called the six-year molar.',
  },
  {
    ask: 'After a lower jaw injection, a patient\'s tongue feels thick on one side. Which nerve is most likely involved?',
    replies: ['Superior alveolar', 'Facial', 'Lingual', 'Hypoglossal'],
    right: 2,
    why: 'The lingual nerve, a V3 branch, runs near the inferior alveolar nerve and is often numbed with it. The hypoglossal moves the tongue and is not numbed by an injection.',
  },
  {
    ask: 'Which pair of muscles closes the jaw and can be felt bulging when a person clenches?',
    replies: [
      'Lateral pterygoid and digastric',
      'Orbicularis oris and buccinator',
      'Zygomaticus and platysma',
      'Masseter and temporalis',
    ],
    right: 3,
    why: 'Masseter at the cheek and temporalis at the temple both close the jaw and bulge on clenching. The lateral pterygoid opens it, and the face muscles move the lips and cheeks.',
  },
  {
    ask: 'A patient\'s gums are pink, firm and stippled, with thin margins and no bleeding. One area is a dark brown patch that has always been there. What do you record?',
    replies: [
      'Healthy gingiva, with natural pigmentation',
      'Gingivitis with a dark patch',
      'Likely oral cancer; refer',
      'Periodontitis with recession',
    ],
    right: 0,
    why: 'Pink, firm, stippled, non-bleeding gum is healthy. Brown pigment present for years is natural melanin. A new or changing dark spot would be different.',
  },
  {
    ask: 'A white patch on the side of a patient\'s tongue will not wipe off with gauze and has lasted six weeks. What is the best action?',
    replies: [
      'Reassure the patient and recheck at the next cleaning in six months',
      'Record its size and location and have the dentist look at it now',
      'Treat it as a yeast infection and tell the patient to brush the tongue',
      'Ignore it, since a white patch is usually harmless',
    ],
    right: 1,
    why: 'A white patch that does not wipe off and lasts over two weeks is a red flag. Describe it and have the dentist examine it that day.',
  },
  {
    ask: 'The dentist calls, “Number 6, distal, existing filling.” Which tooth, and which surface, do you chart?',
    replies: [
      'Upper left canine, the side toward the midline',
      'Lower right canine, the side toward the molars',
      'Upper right canine, the side away from the midline',
      'Upper right first premolar, the side toward the lips',
    ],
    right: 2,
    why: '#6 is the upper right canine. Distal faces away from the midline, toward #5. The upper left canine is #11.',
  },
  {
    ask: 'A tooth has five cusps and two roots, one toward the front and one toward the back. Which tooth is it?',
    replies: ['Upper first molar', 'Lower second premolar', 'Upper canine', 'Lower first molar'],
    right: 3,
    why: 'A lower first molar usually has five cusps and two roots, front and back. An upper first molar has three roots and four main cusps.',
  },
  {
    ask: 'After an injection, the left lower lip, chin and the left side of the tongue feel thick, but the upper teeth feel normal. Which injection fits?',
    replies: [
      'A left inferior alveolar nerve block',
      'A right inferior alveolar nerve block',
      'An upper left infiltration',
      'A left infraorbital injection',
    ],
    right: 0,
    why: 'The left inferior alveolar nerve and its branches supply the left lower teeth, lip and chin, and the nearby lingual nerve the tongue. Upper teeth belong to V2.',
  },
  {
    ask: 'You feel a node under the jaw that is hard, fixed in place and painless, and the patient says it has been there three weeks. What do you do?',
    replies: [
      'Tell the patient it is just a cold',
      'Record it and tell the dentist before the patient leaves',
      'Wait for the next six-month visit',
      'Massage it to see whether it moves',
    ],
    right: 1,
    why: 'Hard, fixed and painless for weeks is the red-flag picture. You record its side and size and tell the dentist the same day.',
  },
  {
    ask: 'Which part of an oral exam is most easily skipped, though it is where cancer most often shows up?',
    replies: [
      'The biting surface of the molars',
      'The outside of the lips',
      'The sides and underside of the tongue',
      'The front of the upper gums',
    ],
    right: 2,
    why: 'The sides and underside of the tongue, and the floor of the mouth, are easy to rush past. Holding the tongue with gauze lets you see them.',
  },
  {
    ask: 'Yesterday’s chart entry has the wrong tooth number. What is the right way to fix it?',
    replies: [
      'Delete the entry and retype it',
      'Cross it out so nobody can read it',
      'Leave it and hope nobody notices',
      'Add a new dated note saying what was wrong and what is right',
    ],
    right: 3,
    why: 'A chart is a legal record, so old entries stay. A new dated note shows what changed, when and by whom.',
  },
  {
    ask: 'A patient asks you, “Is this white patch cancer?” Which answer fits a hygienist’s scope?',
    replies: [
      'I can’t say what it is. The dentist needs to check it, and I’ll get her now',
      'It is nothing, just irritation',
      'It looks like cancer to me',
      'Come back in a year and we will see',
    ],
    right: 0,
    why: 'You describe it, hand it to the dentist and act at once. Naming a disease, or saying it is nothing, is a guess that belongs to the dentist’s exam, not the hygienist.',
  },
  {
    ask: 'A used sharp goes through your glove and breaks the skin. After washing the wound with soap and water, what do you do next?',
    replies: [
      'Finish the patient’s cleaning first',
      'Report it to your supervisor at once and get evaluated',
      'Wait and see whether it bleeds',
      'Put a bandage on it and tell nobody',
    ],
    right: 1,
    why: 'Prompt reporting gets you evaluated and treated if needed, and some treatments work best within hours. Hiding it risks your health.',
  },
  {
    ask: 'A nervous child is about to have her teeth counted with a mirror. Which approach follows tell, show, do?',
    replies: [
      'Tell her it will not hurt and begin',
      'Count her teeth quietly so she is not distracted',
      'Tell her what it does, let her hold the mirror, then count slowly while you say what you do',
      'Wait until she is not nervous',
    ],
    right: 2,
    why: 'Tell, show, do means saying it, letting her see and touch the tool, then doing it while narrating. A child who knows what comes next is far calmer.',
  },
  {
    ask: 'You hand your handout to a reader who cannot say its main idea back. What is the best conclusion?',
    replies: [
      'The reader should try harder',
      'The handout is fine and nothing needs to change',
      'The reader is not clever enough for the topic',
      'The handout is unclear, so fix that part and test again',
    ],
    right: 3,
    why: 'If a reader cannot say it back, the page failed, not the reader. Rewrite the unclear part and test again, ideally on a second person.',
  },
];
