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
];
