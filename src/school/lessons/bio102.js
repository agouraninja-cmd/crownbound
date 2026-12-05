// BIO 102 — Biology II: Life & Ecosystems. Professor Wendell Pickersgill, the Fern
// Room (the Hall of Natural Sciences). Evolution by natural selection, the
// diversity of life (bacteria, plants, animals), how plants and animals are
// built (tissues, organs, the surface-area rule), and populations, communities
// and ecosystems. Its stations: 0 the demonstration table (the paper beetles
// and the predator), 1 the microscopes (Lucia: a leaf in section, a blood
// smear), 2 the glasshouse door (Hassan: the plant groups). The shape of a lesson
// is in ./index.js. BIO 101 gave the cell and Mendel; BIO 302 will take
// selection into population genetics and phylogenetics, and ENVS 101 the
// cycles of matter, so this class stops at the idea and the reading of a tree.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio102-1',
    title: 'Evolution and natural selection',
    minutes: 13,
    goals: [
      'State the three conditions that make natural selection happen',
      'Predict how a population changes when some traits help survival',
      'Name four kinds of evidence that species share ancestors',
    ],
    steps: [
      {
        say: 'Welcome back to the Fern Room. Last term was the cell. This term is the whole living world, and one idea ties it together: evolution.',
        board: {
          title: 'BIO 102 · Lesson 1: Evolution',
          lines: [
            'Evolution: change in a population over generations',
            'Natural selection: how it is steered',
            'Evidence that life shares ancestors',
            'At the demonstration table: a hungry predator',
          ],
        },
      },
      { say: 'One point first: individuals do not evolve. A giraffe does not grow a longer neck by stretching. Populations change over generations.' },
      {
        say: 'Charles Darwin put the mechanism into words in 1859. It is simple enough to state in three conditions. If all three hold, selection happens.',
        board: {
          title: 'Natural selection',
          lines: [
            '1. Variation: individuals differ in their traits',
            '2. Heredity: some of that variation is passed to offspring',
            '3. Differential reproduction: some leave more offspring',
            'Result: helpful heritable traits become more common',
          ],
        },
      },
      { say: 'Differential reproduction is the engine. Fitness in biology does not mean strong or fast. It means how many offspring survive to have offspring.' },
      { say: 'Darwin did not know about genes. We do. The variation comes from mutation and from the shuffling of alleles you saw in BIO 101.' },
      { say: 'Darwin spent years collecting plants, animals and fossils on a five-year voyage before he published. He was slow and careful on purpose.' },
      { say: 'Selection is not a choice or a plan. The environment simply lets some variants leave more offspring than others.' },
      {
        check: {
          ask: 'Which of these is a case of natural selection?',
          replies: [
            'A runner trains and her legs get stronger, and she passes that on',
            'Bacteria that resist an antibiotic survive and leave more offspring',
            'Cave fish stop using their eyes, so the eyes shrink within each fish',
            'Every beetle in the field slowly turns brown to match the soil',
          ],
          right: 1,
          why: 'Resistance varies, is inherited, and the resistant bacteria leave more offspring. Training changes a body but not the genes it passes on, and a single animal does not evolve.',
        },
      },
      {
        lab: {
          title: 'The paper beetles',
          at: 0,
          intro: 'Come to the demonstration table. I scattered forty paper beetles on this dark cloth. Half are dark, half pale. You are the predator.',
          steps: [
            {
              do: 'Look at the cloth for five seconds',
              see: 'Twenty dark beetles and twenty pale ones lie on a dark brown cloth. The pale ones jump out at you, but the dark ones take a moment to find.',
            },
            {
              do: 'Pick off twenty beetles with tweezers, as fast as you can',
              ask: 'Which are you most likely to have picked?',
              replies: ['More of the pale ones', 'More of the dark ones', 'The same number of each'],
              right: 0,
              why: 'The pale beetles stand out against the dark cloth and are easy to spot. That is differential survival, caused by a heritable trait: color.',
            },
            {
              do: 'Count what is left on the cloth',
              see: 'Fourteen dark beetles and six pale ones remain. Each survivor now lays two paper eggs, which are colored just like their parent.',
            },
            {
              do: 'Count the next generation',
              ask: 'After the survivors reproduce, what fraction of the beetles are dark?',
              replies: ['About one half, as before', 'About 70 percent', 'All of them'],
              right: 1,
              why: 'Fourteen of the twenty survivors were dark, which is 70 percent. The offspring inherit color, so the new population is darker than before. Not all dark: some pale beetles survived.',
            },
          ],
          record: 'In your own words: what was the "environment" that did the selecting, and what changed in the population?',
          after: 'Nothing in the beetles changed. Only the proportions did. That is selection in a sentence, and real biologists measure it in birds, insects and fish.',
        },
      },
      {
        say: 'Now put numbers on it. Selection changes a population by who survives, so you can work it out with simple arithmetic.',
        board: {
          title: 'Worked example',
          lines: [
            '200 beetles: 100 dark, 100 pale',
            'Birds eat many pale ones: 30% of pale survive',
            'Dark survive at 70%',
            'Survivors: 70 dark + 30 pale = 100',
            'Dark is now 70 of 100 = 70% of the population',
          ],
        },
      },
      {
        solve: {
          title: 'Selection by the numbers',
          prompt: 'A population has 100 dark and 100 pale beetles. Predators leave 80% of the dark ones and 40% of the pale ones alive. What percent of the survivors are dark?',
          answer: 66.7,
          tolerance: 0.3,
          unit: '%',
          accept: ['2/3', '66.67', '66.7%'],
          hints: [
            'Find the number of each color that survives: 80% of 100 and 40% of 100.',
            '80 dark and 40 pale survive, 120 in all. Divide 80 by 120.',
          ],
          solution: 'Dark survivors: 0.80 × 100 = 80. Pale survivors: 0.40 × 100 = 40. Total 120. The dark share is 80 ÷ 120 = 0.667, or 66.7%. The population began at 50% dark.',
          after: 'One generation and the dark share went from half to two thirds. Repeat it and the pale beetle becomes rare.',
        },
      },
      {
        say: 'Is there evidence that all life shares ancestors? A great deal, from different directions, and the pieces agree.',
        board: {
          title: 'Evidence for common ancestry',
          lines: [
            'Fossils: layers of rock show older and younger forms',
            'Homologous parts: same bones in a bat wing and a human arm',
            'DNA: all life uses the same code; close relatives match more',
            'Observed change: bacteria and finches evolve in our lifetime',
          ],
        },
      },
      { say: 'Evolution can be watched. Peter and Rosemary Grant measured finches on one Galápagos island for decades, and beaks shifted after a drought.' },
      { say: 'A bat’s wing, a whale’s flipper and your arm have the same bones in the same order. They were adapted for different jobs from one ancestor’s limb.' },
      { say: 'Humans and chimpanzees share most of their DNA, more than humans and mice. A more recent common ancestor means more alike genes.' },
      {
        check: {
          ask: 'A bat’s wing and a bird’s wing both fly, but the bat’s wing contains finger bones like yours. What does that suggest?',
          replies: ['Bats and birds are the same species', 'Bats share a mammal ancestor with us, though the wing is built for flying', 'Wings never evolved at all', 'Bats are really birds that lost their feathers'],
          right: 1,
          why: 'The finger bones are inherited from a mammal ancestor and reshaped. Birds got wings by another route. Similar jobs do not mean close relatives.',
        },
      },
      {
        note: {
          prompt: 'In your own words: explain natural selection using one example from your own life, such as a pest or a disease.',
          example: 'Weeds sprayed with a weed killer: a few resist it, they survive and seed, and the next field has more resistant weeds.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Evolution is change in a population over generations; individuals do not evolve.',
      'Selection needs variation, heredity and differential reproduction; fitness means leaving offspring.',
      'You can predict a change by arithmetic: who survives and reproduces decides the next generation.',
      'Fossils, homologous structures, DNA and observed change all point to common ancestors.',
    ],
    words: [
      { term: 'evolution', means: 'change in the heritable traits of a population over generations' },
      { term: 'natural selection', means: 'helpful heritable traits become more common because their bearers leave more offspring' },
      { term: 'variation', means: 'differences in traits among individuals of a population' },
      { term: 'fitness', means: 'how many offspring an organism leaves that survive to reproduce' },
      { term: 'adaptation', means: 'a heritable trait that helps an organism survive and reproduce' },
      { term: 'homologous structure', means: 'a body part inherited from a common ancestor, possibly with a new job' },
    ],
    homework: {
      deed: 'Run a natural selection simulation',
      how: 'Open the free PhET Natural Selection simulation in a browser. Add the mutation for brown fur, then add wolves and watch the bunnies for a few generations. Change the food to tough vegetation and watch which fur wins. Write one paragraph saying what changed in the population and why, using the words variation, heritable and fitness.',
      link: 'https://phet.colorado.edu/en/simulations/natural-selection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio102-2',
    title: 'The diversity of life: bacteria, plants, animals',
    minutes: 13,
    goals: [
      'Name the three domains of life and say how they differ',
      'Sort plants into mosses, ferns, conifers and flowering plants',
      'Place an animal in a major group by its body features',
    ],
    steps: [
      {
        say: 'There are millions of species. Biologists do not memorize them. They sort them into groups that reflect relatedness. Today we tour the whole tree.',
        board: {
          title: 'BIO 102 · Lesson 2: Diversity',
          lines: [
            'Three domains: Bacteria, Archaea, Eukarya',
            'Plants: moss, fern, conifer, flowering',
            'Animals: with and without a backbone',
            'At the glasshouse door: Hassan’s plant groups',
          ],
        },
      },
      {
        say: 'All life falls into three domains. Bacteria and Archaea are both prokaryotes, but they differ a lot. Archaea are closer kin to you than to bacteria.',
        board: {
          title: 'Three domains',
          lines: [
            'Bacteria: prokaryotes; most germs and soil microbes',
            'Archaea: prokaryotes; often in extreme heat or salt',
            'Eukarya: all cells with a nucleus',
            'Eukarya: protists, fungi, plants, animals',
          ],
        },
      },
      { say: 'Bacteria matter more than their size suggests. They live in your gut, fix nitrogen for crops and break down dead matter. Only a few cause disease.' },
      { say: 'They reproduce by splitting in two, and some can do it every twenty minutes. That speed is why bacteria evolve so quickly.' },
      {
        solve: {
          title: 'A doubling population',
          prompt: 'A bacterium divides every 20 minutes, and every daughter keeps dividing, with food to spare. Starting from 1 cell, how many cells are there after 3 hours?',
          answer: 512,
          unit: 'cells',
          hints: [
            'Count the doublings. 3 hours is 180 minutes. How many 20-minute periods?',
            'There are 9 doublings. Compute 2 to the ninth power.',
          ],
          solution: '180 min ÷ 20 min = 9 doublings. Each doubling multiplies the count by 2, so 2⁹ = 512 cells. In real life food runs out long before that keeps going.',
          after: 'Five hundred cells from one in three hours. In a day, that same pace would give more cells than there are people on Earth.',
        },
      },
      { say: 'Fungi, like mushrooms and yeast, are eukaryotes too. They digest food outside their bodies and absorb it. They are closer kin to animals than plants.' },
      {
        say: 'On to plants. The big story of plants is the move onto land, and each new group solved a problem the one before could not.',
        board: {
          title: 'Four groups of plants',
          lines: [
            'Mosses: no vascular tissue, stay low; spores',
            'Ferns: vascular tissue lets them stand tall; spores',
            'Conifers: seeds in cones, no flowers (gymnosperms)',
            'Flowering plants: flowers, fruits, seeds (angiosperms)',
          ],
        },
      },
      { say: 'Vascular tissue is plumbing: tubes that carry water up and sugar around. The seed was the next big step, a packed lunch for the baby plant.' },
      {
        lab: {
          title: 'Sorting the glasshouse plants',
          at: 2,
          intro: 'Come over to the glasshouse door. Hassan has labeled plants on the bench. Help him sort them into their groups.',
          steps: [
            {
              do: 'Look at the moss on the stone',
              see: 'A soft green cushion barely a centimeter tall. There is no stem to speak of, no roots, only thin threads. On a stalk above sits a small capsule that releases spores.',
            },
            {
              do: 'Turn a fern frond over',
              see: 'Rows of small brown dots on the underside. They are clusters of spore cases. The fern has real stems, roots and veins, but still no seeds.',
            },
            {
              do: 'Look at the dwarf pine',
              ask: 'It has woody cones and needles, but no flowers. Which group is it?',
              replies: ['A fern', 'A conifer, with seeds in cones', 'A flowering plant'],
              right: 1,
              why: 'Conifers make seeds but not flowers, and the seeds sit bare on cone scales. Ferns reproduce with spores.',
            },
            {
              do: 'Look at the dwarf wheat and the orchid',
              ask: 'Both have flowers. Which group are they in?',
              replies: ['Conifers, because the grain is a seed', 'Flowering plants', 'Ferns, because they have leaves'],
              right: 1,
              why: 'Flowers and fruit mark the flowering plants, by far the biggest plant group. A wheat grain is a fruit, with a seed inside.',
            },
            {
              do: 'Inspect the pitcher plant',
              see: 'A tall green jug with a slippery rim and a pool of liquid inside. It is a flowering plant too. It grows in poor soil and traps insects for the nitrogen they hold.',
            },
          ],
          record: 'In your own words: which one question would you ask to separate a fern from a conifer?',
          after: 'Vascular tissue or not, spores or seeds, cones or flowers. Three questions sort most of the plant kingdom.',
        },
      },
      {
        check: {
          ask: 'A plant is a few centimeters tall, has no roots or true stems, and reproduces by spores. What is it?',
          replies: ['A conifer', 'A fern', 'A flowering plant', 'A moss'],
          right: 3,
          why: 'Plants with no vascular tissue stay small and low, and the mosses are the group that fits. Ferns have vascular tissue and can stand tall.',
        },
      },
      {
        say: 'Biologists draw relatedness as a tree. Each fork is a common ancestor of the groups beyond it. Closer forks mean closer kin.',
        board: {
          title: 'Reading a tree',
          lines: [
            'Fork 1 splits frogs from all the rest',
            'Fork 2 splits lizards from birds and crocodiles',
            'Fork 3 splits birds from crocodiles',
            'Tips are living groups; the tree is a hypothesis from DNA',
          ],
        },
      },
      {
        check: {
          ask: 'On that tree, which animal is the bird’s closest relative?',
          replies: ['The lizard', 'The frog', 'The crocodile', 'They are all equally close'],
          right: 2,
          why: 'Birds and crocodiles split from each other at the newest fork, so they share a more recent ancestor than either has with a lizard. Crocodiles are closer kin to birds than to lizards.',
        },
      },
      { say: 'Do not read a tree as a ladder. Humans are not at the top. Every tip alive today has had the same time to change.' },
      {
        say: 'Now the animals. They are multicellular eukaryotes that eat other organisms and move at some stage of life. A few big groups cover most of them.',
        board: {
          title: 'The animal tree',
          lines: [
            'Sponges: no tissues, filter water',
            'Cnidarians: jellyfish, corals; stinging cells',
            'Mollusks: snails, clams, squid; soft body, often a shell',
            'Arthropods: insects, spiders, crabs; jointed legs',
            'Chordates: have a notochord, among them vertebrates',
          ],
        },
      },
      { say: 'Most animals have no backbone. Arthropods alone, mostly insects, are the largest group by number of species on Earth.' },
      { say: 'Vertebrates are fish, amphibians, reptiles, birds and mammals. They are chordates whose notochord became a backbone.' },
      {
        check: {
          ask: 'A creature has a hard outer skeleton, jointed legs and six legs in all. Which group is it?',
          replies: ['A mollusk', 'A vertebrate', 'An arthropod, an insect', 'A cnidarian'],
          right: 2,
          why: 'Jointed legs and an external skeleton are arthropod traits, and six legs makes it an insect. Mollusks are soft-bodied. Vertebrates have an internal backbone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a spore plant, like a fern, tied to damp places while a conifer can live in a drier place?',
          look: ['seed', 'spore', 'water', 'protected', 'sperm'],
          model: 'Ferns release spores, and their sperm swim through water to reach the egg, so they need damp conditions. A conifer’s pollen travels on the wind and the embryo is protected in a seed, so it can live where water is scarce.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Life has three domains: Bacteria and Archaea (prokaryotes) and Eukarya (cells with a nucleus).',
      'Bacteria can double every 20 minutes, so a population of them grows or evolves very fast.',
      'Plants: mosses (no vessels), ferns (vessels, spores), conifers (cones), flowering plants (flowers, fruits).',
      'Most animals are invertebrates; arthropods are the largest group, and vertebrates are a group of chordates.',
    ],
    words: [
      { term: 'domain', means: 'the highest group of life: Bacteria, Archaea or Eukarya' },
      { term: 'vascular tissue', means: 'tubes in a plant that carry water and sugar' },
      { term: 'spore', means: 'a tiny reproductive cell that can grow into a new plant without being fertilized first' },
      { term: 'gymnosperm', means: 'a plant with seeds that are not enclosed in a fruit, like a conifer' },
      { term: 'angiosperm', means: 'a flowering plant, with seeds inside a fruit' },
      { term: 'invertebrate', means: 'an animal with no backbone' },
      { term: 'vertebrate', means: 'an animal with a backbone' },
    ],
    homework: {
      deed: 'Find and classify ten living things near you',
      how: 'Take a 15-minute walk around your block or a park. List ten different organisms you can name or describe. For each one, write its domain and its group: moss, fern, conifer, flowering plant, insect, bird, and so on. Where you are not sure, write what feature you would need to check.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio102-3',
    title: 'How organisms are built: tissues and organs',
    minutes: 13,
    goals: [
      'Order the levels of organization from cell to organism',
      'Name the four animal tissues and the main plant tissues',
      'Use surface area to volume to explain why cells stay small',
    ],
    steps: [
      {
        say: 'A single cell can do everything. A body of trillions needs a division of labor. Today: how cells team up into tissues, organs and systems.',
        board: {
          title: 'BIO 102 · Lesson 3: Built to work',
          lines: [
            'Cell → tissue → organ → organ system → organism',
            'Four animal tissues',
            'Plant tissues and organs',
            'Why cells stay small',
          ],
        },
      },
      {
        say: 'Start with an example: the stomach. Many cells of the same kind form a tissue. Several tissues make an organ. Several organs form a system.',
        board: {
          title: 'Levels of organization',
          lines: [
            'Cell: the unit of life',
            'Tissue: similar cells doing one job',
            'Organ: several tissues working together (stomach)',
            'Organ system: organs with a common job (digestive)',
          ],
        },
      },
      {
        say: 'Animals have four basic tissues. Learn these four and you can read any anatomy book.',
        board: {
          title: 'Animal tissues',
          lines: [
            'Epithelial: covers surfaces (skin, gut lining)',
            'Connective: supports and connects (bone, blood, fat)',
            'Muscle: contracts to make movement (heart, biceps)',
            'Nervous: carries signals (brain, nerves)',
          ],
        },
      },
      { say: 'Division of labor is the payoff. A cell that does one job, like carrying oxygen, does it far better than a cell that does everything.' },
      { say: 'Your skin is an organ too, your largest. It has epithelium on top, connective tissue below, nerves, and tiny muscles that raise your hairs.' },
      { say: 'Blood surprises people. It is a connective tissue: cells floating in liquid that connects your organs by carrying things between them.' },
      {
        check: {
          ask: 'A stomach has a lining, muscle in its wall and nerves running through it. How many of the four tissue types does it contain?',
          replies: ['One', 'Two', 'Three', 'All four, including the connective tissue that holds it together'],
          right: 3,
          why: 'Epithelium lines it, muscle churns it, nerves control it, and connective tissue holds it all together. An organ is a team of all four, which is why it can do a complex job.',
        },
      },
      {
        lab: {
          title: 'A leaf and a drop of blood',
          at: 1,
          intro: 'Back to the microscopes. Lucia has two prepared slides today: a leaf cut across, and a human blood smear.',
          steps: [
            {
              do: 'Find the leaf cross-section on low power',
              see: 'A thin strip with a skin of tidy cells on both faces. Below the top skin are tall, tightly packed cells full of green dots. Below them, looser cells with air gaps.',
            },
            {
              do: 'Find the small openings in the lower skin',
              see: 'Pairs of bean-shaped guard cells with a pore between them. These are stomata, where carbon dioxide gets in and water vapor gets out.',
            },
            {
              do: 'Choose where photosynthesis mostly happens',
              ask: 'Which layer would you expect to have the most chloroplasts?',
              replies: ['The tall packed cells under the top skin', 'The skin on the lower side', 'The vein in the middle'],
              right: 0,
              why: 'The tall palisade cells sit just under the top surface, where the light arrives, and they hold most of the leaf’s chloroplasts. The skin protects, and the veins carry.',
            },
            {
              do: 'Swap to the blood smear and use high power',
              see: 'Thousands of pink discs, each with a pale dip in the middle and no nucleus. A few larger cells with purple nuclei are scattered among them.',
            },
            {
              do: 'Name what you are seeing',
              ask: 'The pink discs with no nucleus carry oxygen. Which cells are they?',
              replies: ['White blood cells', 'Red blood cells', 'Platelets'],
              right: 1,
              why: 'Red blood cells lose their nucleus as they mature, which leaves room for hemoglobin to carry oxygen. The larger purple-nucleus cells are white blood cells, part of the immune defense.',
            },
          ],
          record: 'In your own words: what is one way the shape of a cell here fits its job?',
          after: 'Shape fits job. Palisade cells are packed to catch light, and red cells are discs full of hemoglobin. You will see that pattern everywhere in biology.',
        },
      },
      {
        say: 'Plants have three organs. Roots take up water, stems hold the plant up and carry fluids, and leaves make sugar.',
        board: {
          title: 'Plant tissues',
          lines: [
            'Dermal: the outer skin; stomata open and close',
            'Xylem: tubes carrying water and minerals up',
            'Phloem: tubes carrying sugar to where it is needed',
            'Ground: photosynthesis, storage and support',
          ],
        },
      },
      { say: 'Water rises through xylem, pulled up by evaporation from the leaves. This is transpiration, and it can lift water over 100 meters.' },
      {
        say: 'Why do cells stay microscopic? It is geometry. Bigger objects have less surface for their volume, and a cell feeds and breathes through its surface.',
        board: {
          title: 'Surface area to volume',
          lines: [
            'Cube with side 1 cm: SA = 6, V = 1, ratio 6',
            'Cube with side 2 cm: SA = 24, V = 8, ratio 3',
            'SA = 6 × side², V = side³, so ratio = 6 ÷ side',
            'Bigger → ratio falls → harder to feed the inside',
          ],
        },
      },
      { say: 'Organ systems cooperate. Digestion gets the food in, the circulatory system delivers it, and the lungs bring the oxygen to use it.' },
      { say: 'A plant has two systems: the root system below ground and the shoot system above. A leaf is an organ of the shoot, with skin, veins and green cells.' },
      { say: 'Large organisms solve this by folding surfaces: the air sacs in your lungs, the villi of your gut and the many thin leaves of a tree.' },
      {
        solve: {
          title: 'Surface area to volume',
          prompt: 'A cube-shaped cell has sides of 3 µm. Work out its surface area (6 × side²) and volume (side³). What is the ratio of surface area to volume?',
          answer: 2,
          tolerance: 0.01,
          hints: [
            'Surface area: 6 × 3 × 3 = 54. Volume: 3 × 3 × 3 = 27.',
            'Divide 54 by 27.',
          ],
          solution: 'SA = 6 × 3² = 54 µm². V = 3³ = 27 µm³. The ratio is 54 ÷ 27 = 2. A 1 µm cube would score 6. Triple the side and the ratio drops to a third.',
          after: 'A ratio of 2. Make the cell bigger and the ratio keeps falling, until the middle starves. So cells stay small, or fold.',
        },
      },
      {
        check: {
          ask: 'A small intestine has millions of tiny finger-like folds called villi. What problem does this solve?',
          replies: ['It makes food move faster', 'It adds a lot of surface area for absorbing nutrients', 'It kills bacteria', 'It makes the gut look longer on the outside'],
          right: 1,
          why: 'Folding packs a huge surface into a small volume, so more nutrient can be absorbed. It is the same geometric trick as the lung’s air sacs.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does an organ differ from a tissue? Use the stomach or the leaf as an example.',
          look: ['tissue', 'organ', 'together', 'cells', 'job'],
          model: 'A tissue is a group of similar cells doing one job. An organ combines several tissues to do something none could do alone. A leaf has skin, photosynthesis cells and veins, and together they make sugar for the plant.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The levels run cell, tissue, organ, organ system, organism.',
      'Animals have epithelial, connective, muscle and nervous tissue; plants have dermal, xylem, phloem and ground tissue.',
      'In a leaf, palisade cells catch light, stomata let gas in and out, and veins carry water and sugar.',
      'Surface area to volume falls as size grows, so cells stay small and organs fold their surfaces.',
    ],
    words: [
      { term: 'tissue', means: 'a group of similar cells that do one job' },
      { term: 'organ', means: 'several tissues working together to do a job' },
      { term: 'organ system', means: 'organs that work together, like the digestive system' },
      { term: 'xylem', means: 'plant tubes that carry water and minerals upward' },
      { term: 'phloem', means: 'plant tubes that carry sugar around the plant' },
      { term: 'stomata', means: 'pores in a leaf that let gases in and out' },
      { term: 'surface area to volume ratio', means: 'how much surface an object has for each unit of its volume' },
    ],
    homework: {
      deed: 'Sort ten grocery plants by the organ you eat',
      how: 'At a kitchen or grocery store, pick ten plant foods. For each, write which plant organ you are eating: root (carrot), stem (asparagus), leaf (spinach, celery stalks), flower (broccoli), fruit (tomato) or seed (rice, peas). Note any that surprised you. Then slice a celery stalk and find the tiny strings that run along it: those are bundles of xylem and phloem.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio102-4',
    title: 'Populations, communities and ecosystems',
    minutes: 13,
    goals: [
      'Describe how populations grow and what limits them',
      'Name the main ways species interact in a community',
      'Follow energy through a food chain with the 10 percent rule',
    ],
    steps: [
      {
        say: 'We zoom out. No organism lives alone. It lives among its own kind, other species and a physical world. Ecology studies all of it.',
        board: {
          title: 'BIO 102 · Lesson 4: Ecology',
          lines: [
            'Population: one species in one place',
            'Community: all the species there',
            'Ecosystem: the community plus its surroundings',
            'Energy flows; the 10% rule',
          ],
        },
      },
      {
        say: 'A population is one species in one place, like the deer in a valley. How fast it grows depends on births, deaths and moving in and out.',
        board: {
          title: 'Population growth',
          lines: [
            'Growth = births + immigration − deaths − emigration',
            'Exponential: no limits, grows faster and faster (J-curve)',
            'Logistic: levels off at the carrying capacity K (S-curve)',
            'K = the most the environment can support',
          ],
        },
      },
      { say: 'With unlimited food and space, a population grows exponentially, like those bacteria. Nothing in nature keeps that up for long.' },
      { say: 'Then limits arrive: food, space, disease, predators. Growth slows and levels off near the carrying capacity.' },
      {
        check: {
          ask: 'Rabbits are released on an island with plenty of grass. Their numbers shoot up for years, then level off. What does the level-off show?',
          replies: ['The rabbits stopped reproducing', 'The island reached its carrying capacity', 'The grass turned into rabbits', 'All the rabbits migrated at once'],
          right: 1,
          why: 'Growth slows as food and space run short, and the population settles near what the island can support. That limit is called the carrying capacity.',
        },
      },
      {
        say: 'A community is all the species in a place, and they interact. There are five kinds of interaction worth knowing.',
        board: {
          title: 'How species interact',
          lines: [
            'Competition: both use the same limited resource (−/−)',
            'Predation: one eats the other (+/−)',
            'Mutualism: both benefit (+/+), like bees and flowers',
            'Parasitism: one lives on another and harms it (+/−)',
            'Commensalism: one gains, the other unaffected (+/0)',
          ],
        },
      },
      {
        check: {
          ask: 'A tick feeds on a deer’s blood and the deer is weakened. Which interaction is this?',
          replies: ['Mutualism', 'Parasitism', 'Commensalism', 'Competition'],
          right: 1,
          why: 'The tick gains and the deer is harmed, and the tick lives on its host rather than killing it quickly. That is parasitism. Predation kills and eats its prey.',
        },
      },
      { say: 'Some species matter more than their numbers suggest. Sea otters eat urchins; without otters, urchins can strip a kelp forest bare.' },
      { say: 'Each species has a niche: what it eats, where it lives, when it is active. Two species in one niche compete, and one usually wins.' },
      { say: 'Now energy. Producers, like plants and algae, capture sunlight. Consumers eat them. Decomposers feed on the dead and return nutrients.' },
      {
        say: 'Energy moves up the food chain, but most is lost at each step as heat and in what the animal does not eat.',
        board: {
          title: 'Energy up the food chain',
          lines: [
            'Grass → grasshopper → frog → snake → hawk',
            'Producer → 1st → 2nd → 3rd → 4th level',
            'About 10% passes on from one level to the next',
            '10,000 → 1,000 → 100 → 10 → 1',
            'Why food chains are short and top predators are few',
          ],
        },
      },
      { say: 'People are part of every ecosystem we touch. Moving a species to a new place, or removing one, changes the web around it.' },
      { say: 'Real life is a web, not a chain. Most animals eat several things, and many things eat each of them. A web has many paths.' },
      {
        lab: {
          title: 'Building a food web',
          at: 0,
          intro: 'Come to the demonstration table. I have cards for the animals and plants of a meadow. Let us connect them with string.',
          steps: [
            {
              do: 'Lay out the producers',
              see: 'Grass, clover and a wildflower sit along the bottom of the table. Every other card depends on them for its energy.',
            },
            {
              do: 'Connect grasshopper and rabbit to what they eat',
              see: 'String runs from the grass to the grasshopper and to the rabbit, and from the clover to the rabbit. The arrows point toward the eater, the way energy flows.',
            },
            {
              do: 'Add the fox, the hawk and the frog',
              ask: 'The hawk eats the frog and the rabbit. The frog eats the grasshopper. How many of the hawk’s food paths start from grass?',
              replies: ['Just one', 'Two: through the rabbit and through the frog', 'None, since hawks only eat meat'],
              right: 1,
              why: 'Grass feeds the rabbit, which the hawk eats. Grass also feeds the grasshopper, which the frog eats, which the hawk eats. Every path starts at a producer.',
            },
            {
              do: 'Remove the grasshopper card',
              ask: 'What happens to the frog, if the frog eats nothing else?',
              replies: ['It will do fine, as it eats the grass', 'It starves or has to move away', 'It becomes a producer'],
              right: 1,
              why: 'The frog has lost its only food. In a real web, a species with several food sources would cope. This is why a diverse web is more stable.',
            },
          ],
          record: 'In your own words: what is the difference between a food chain and a food web, and why is a web safer for an animal?',
          after: 'Ecologists use these webs to predict what happens when a species is lost. It is why a missing predator or insect can matter far beyond itself.',
        },
      },
      {
        solve: {
          title: 'The 10 percent rule',
          prompt: 'A meadow’s grass captures 20,000 kJ of energy. Following the chain grass → grasshopper → frog → snake, about 10% moves up each step. How many kJ reach the snake?',
          answer: 20,
          tolerance: 0.01,
          unit: 'kJ',
          hints: [
            'Count the steps from grass to snake: grasshopper, frog, snake. That is three steps.',
            '20,000 × 0.1 × 0.1 × 0.1, or 20,000 ÷ 1,000.',
          ],
          solution: 'Three steps, each keeping 10%. Grasshopper: 2,000 kJ. Frog: 200 kJ. Snake: 20 kJ. So 20,000 × (0.1)³ = 20 kJ, one thousandth of the original.',
          after: 'One in a thousand. That is why a field holds a lot of grass, some grasshoppers and very few snakes.',
        },
      },
      {
        say: 'Energy flows through an ecosystem and ends as heat. Atoms like carbon and nitrogen go around and around. ENVS 101 traces those cycles.',
      },
      {
        note: {
          prompt: 'In your own words: why are there fewer hawks than rabbits in any meadow? Use the idea of energy.',
          example: 'Each step up the chain keeps only about a tenth of the energy, so there is much less energy to support animals at the top.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Populations grow exponentially until limits set in, then level off near the carrying capacity.',
      'Species compete, hunt, help, live on or simply live beside each other; each has its own niche.',
      'Energy flows from producers up through consumers, with about 10% passing on at each step.',
      'A food web is safer than a chain, because an animal that loses one food can switch to another.',
    ],
    words: [
      { term: 'population', means: 'all the individuals of one species in one place' },
      { term: 'community', means: 'all the species living in one place' },
      { term: 'ecosystem', means: 'a community together with its non-living surroundings' },
      { term: 'carrying capacity', means: 'the largest population an environment can support over time' },
      { term: 'niche', means: 'the role a species plays: what it eats, where it lives, when it is active' },
      { term: 'producer', means: 'an organism that makes its own food from light, like a plant' },
      { term: 'decomposer', means: 'an organism that feeds on dead matter and returns nutrients' },
      { term: 'mutualism', means: 'an interaction in which both species benefit' },
    ],
    homework: {
      deed: 'Draw a food web for a place you know',
      how: 'Pick a place near you: a backyard, a pond, a park. List at least eight organisms you have seen or can reasonably expect there. Draw them as a web, with arrows pointing from the food to the eater. Label producers, consumers and decomposers, and circle one organism whose loss would hurt the web the most. Write two sentences on why.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bio102-5',
    title: 'Trees at work: reading relatedness and traits',
    minutes: 13,
    goals: [
      'Read a tree written in brackets and find who shares the newest ancestor',
      'Explain where a trait most likely arose using the fewest-changes rule',
      'Catch the common mistakes in reading a tree',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. You met trees in Unit 1. Now you use them on harder cases, the way a biologist does.',
        board: {
          title: 'BIO 102 · Lesson 5: Trees at work',
          lines: [
            'Read the forks, not the order of the tips',
            'Who shares the newest ancestor?',
            'Where did a trait most likely arise?',
            'At the demonstration table: cards and string',
          ],
        },
      },
      { say: 'A tree is a claim about ancestry, built from DNA and traits. It is a hypothesis. New data can redraw it, and that is science working.' },
      {
        say: 'Four rules cover almost every question you will meet. Keep them in your notebook.',
        board: {
          title: 'Four rules for reading a tree',
          lines: [
            '1. Relatives share a recent fork, not a neighbor’s seat',
            '2. Spinning a branch at a fork changes nothing',
            '3. All tips are alive today: none is “higher” or “primitive”',
            '4. A trait shared by a group likely arose once, at their fork',
          ],
        },
      },
      { say: 'Rule 2 trips people up. Picture a hanging mobile. Spin any piece at its joint and the mobile is the same. Only the joints tell you the relations.' },
      {
        say: 'Here is a tree of five vertebrates written in brackets. Read brackets like boxes inside boxes.',
        board: {
          title: 'A tree in brackets',
          lines: [
            '(shark, (trout, (frog, (mouse, lizard))))',
            'Innermost box: mouse and lizard, the newest fork',
            'Next box adds the frog, then the trout',
            'The shark joins last, from the oldest fork',
          ],
        },
      },
      { say: 'The mouse and lizard share the newest fork. That can feel wrong, since they look nothing alike. Looks mislead. Ancestry is what the tree reports.' },
      {
        check: {
          ask: 'On that tree, which of the other four animals is the mouse’s closest relative?',
          replies: ['The frog', 'The lizard', 'The trout', 'The shark'],
          right: 1,
          why: 'The mouse and the lizard sit in the innermost box, so they share the newest ancestor. The frog joins one fork further out.',
        },
      },
      { say: 'People use trees outside class, too. Health labs draw trees of a virus’s DNA to see how an outbreak spread. Same rules, same reading.' },
      { say: 'Now traits. Mark each tip that has a trait, then ask the question biologists ask: what is the simplest story for how it got there?' },
      {
        say: 'Look at four traits across our five animals.',
        board: {
          title: 'Traits on the tree',
          lines: [
            'Jaws: all five animals',
            'Bony skeleton: trout, frog, mouse, lizard (shark: cartilage)',
            'Four limbs: frog, mouse, lizard',
            'Hair and milk: mouse only',
          ],
        },
      },
      {
        check: {
          ask: 'Four limbs appear in the frog, mouse and lizard but not in the trout or shark. What is the simplest explanation?',
          replies: [
            'Limbs arose three separate times',
            'Limbs arose in the shark and were lost by the trout',
            'Limbs arose once, in the ancestor of the frog, mouse and lizard',
            'Every animal had limbs and the trout and shark hid them',
          ],
          right: 2,
          why: 'One change on the branch behind those three explains everything. Three separate origins would need three changes. The simplest story is the one with the fewest changes.',
        },
      },
      { say: 'Notice the pattern: one change explains many tips. That is why shared traits are such strong clues to ancestry.' },
      {
        lab: {
          title: 'Tracing traits on a tree',
          at: 0,
          intro: 'Come to the demonstration table. Lucia has laid out cards for five animals and string for the forks. Let us trace some traits.',
          steps: [
            {
              do: 'Tie the string forks and place the cards',
              see: 'The shark hangs alone on the left. Trout, frog, mouse and lizard hang on branches to the right, with the mouse and lizard tied together by the last knot.',
            },
            {
              do: 'Put a green dot on every animal with four limbs',
              ask: 'Where on the string tree did four limbs most likely begin?',
              replies: ['On the branch behind frog, mouse and lizard', 'Separately on each of the three', 'On the shark’s branch'],
              right: 0,
              why: 'One knot explains all three animals with a single change. Putting it on the shark’s branch would give the trout limbs it does not have.',
            },
            {
              do: 'Put a red dot on the mouse for hair',
              ask: 'Hair appears on the mouse only. Where did it most likely arise?',
              replies: ['At the root of the whole tree', 'On the mouse’s own branch', 'On the frog’s branch'],
              right: 1,
              why: 'A trait found in one tip needs one change, on that tip’s branch. Putting it at the root would mean losing it four separate times.',
            },
            {
              do: 'Add a card for a snake and tie it beside the lizard',
              see: 'Hassan says snakes descend from lizard-like ancestors, so the snake card hangs inside the same group. It has a backbone and no legs at all.',
            },
            {
              do: 'Read the snake’s missing legs on the tree',
              ask: 'The snake sits inside a group of four-limbed animals but has no limbs. What does the tree say?',
              replies: ['Snake ancestors never had legs', 'Snake ancestors had limbs, and snakes lost them', 'Snakes are not vertebrates'],
              right: 1,
              why: 'The snake is nested inside the four-limbed group, so its ancestors had limbs. Trees show losses as well as gains. Some snakes still carry tiny hip bones.',
            },
          ],
          record: 'In your own words: what is the “fewest changes” rule, and why is it a good first guess?',
          after: 'That is how researchers reason about every trait, from limbs to disease genes. Fewest changes is the starting guess, and new data can overturn it.',
        },
      },
      {
        say: 'One more skill: counting. Ask how many tips sit inside a box, and you learn how big a group is.',
        board: {
          title: 'Counting on a tree',
          lines: [
            '(shark, (trout, (frog, (mouse, lizard))))',
            'Box (mouse, lizard) holds 2 tips',
            'Box (frog, (mouse, lizard)) holds 3 tips',
            'Common ancestor of two tips: the smallest box holding both',
          ],
        },
      },
      {
        solve: {
          title: 'Counting on a tree',
          prompt: 'A tree is written (shark, (trout, (frog, (mouse, lizard)))). How many tips sit inside the smallest box that holds both the frog and the mouse?',
          answer: 3,
          unit: 'tips',
          hints: [
            'Find the smallest box that contains the frog and the mouse together. Start at the frog and move outward.',
            'That box is (frog, (mouse, lizard)). Count the names inside it.',
          ],
          solution: 'The smallest box holding frog and mouse is (frog, (mouse, lizard)). It holds the frog, the mouse and the lizard: 3 tips. The fork of that box is their common ancestor.',
          after: 'You counted boxes and never looked at where the names sit on the page. That is exactly right.',
        },
      },
      { say: 'You counted boxes, never positions on the page. That habit protects you from the mistakes I am about to list.' },
      { say: 'Mistakes to catch: counting tips instead of forks, treating the top of the page as “best”, and reading across the tips like a timeline.' },
      {
        check: {
          ask: 'A student says the lizard is more primitive than the mouse because it looks simpler. What is wrong with that claim?',
          replies: [
            'Nothing, lizards are older',
            'Both tips are alive today and have had the same time since their shared ancestor',
            'Lizards are really more advanced',
            'Mice are older because they have hair',
          ],
          right: 1,
          why: 'Every tip is a living group that has been changing for the same length of time since the fork. Looking simpler does not mean older.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you check whether someone read a tree of three animals correctly? Name two of the rules you would apply.',
          example: 'I would find the newest fork and see who shares it, and I would ignore which animal is drawn at the top.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read a tree by its forks: relatives share a recent fork, and no tip is higher or more primitive.',
      'The simplest story for a trait is the one with the fewest changes, and a trait can be lost as well as gained.',
      'To find a common ancestor, find the smallest box that holds both tips.',
      'A tree is a hypothesis from data, and new evidence can redraw it.',
    ],
    words: [
      { term: 'common ancestor', means: 'the most recent species that two or more groups both descend from' },
      { term: 'clade', means: 'an ancestor and all of its descendants, one box on the tree' },
      { term: 'tip', means: 'a living group at the end of a branch on a tree' },
      { term: 'fewest-changes rule', means: 'prefer the explanation that needs the fewest evolutionary changes' },
    ],
    homework: {
      deed: 'Build a tree of five animals and test it',
      how: '1. Take salmon, frog, lizard, pigeon and dog. 2. Make a table of four traits: four limbs (all but salmon), amniotic egg (lizard, pigeon, dog), feathers (pigeon only), hair (dog only). 3. Draw the tree that explains every trait with the fewest changes, in brackets and as a sketch. Your four traits cannot separate the dog, lizard and pigeon, so draw those three as one three-way fork and say so. 4. Check your work against the tree-reading pages at Understanding Evolution. 5. Write two sentences on what the tree says that you did not expect. Keep the page.',
      link: 'https://evolution.berkeley.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bio102-6',
    title: 'Selection at work: pests, drugs and resistance',
    minutes: 13,
    goals: [
      'Calculate how a resistant share grows over repeated treatments',
      'Explain why resistance is found by a treatment, not made by it',
      'Name three actions that slow resistance',
    ],
    steps: [
      {
        say: 'In Unit 1 you watched selection steer paper beetles. Now we use it on a problem people really have: pests and germs that stop dying.',
        board: {
          title: 'BIO 102 · Lesson 6: Selection at work',
          lines: [
            'Resistance: selection that people cause by accident',
            'Do the arithmetic: the share of survivors',
            'What slows resistance down',
            'At the demonstration table: red and white beads',
          ],
        },
      },
      { say: 'Resistance is natural selection, sped up by us. A weed killer, an insect spray or an antibiotic is a harsh new environment, and it picks who survives.' },
      { say: 'People miss this: the resistant ones were already there, by chance, before the poison arrived. The poison did not create resistance. It found it.' },
      {
        say: 'Take 10,000 aphids on a crop. Say 100 carry a resistance gene. A spray kills 90 percent of the susceptible aphids and none of the resistant.',
        board: {
          title: 'One spray, worked',
          lines: [
            '10,000 aphids: 100 resistant, 9,900 susceptible',
            'Spray kills 90% of susceptible: 990 survive',
            'Resistant survive: 100',
            'Survivors 1,090. Resistant share: 100 ÷ 1,090 = 9.2%',
            'Before: 1%. After one spray: 9.2%',
          ],
        },
      },
      { say: 'Now the survivors breed. Say each leaves ten offspring, resistant parents having resistant young. The shares stay; the swarm is ten times bigger.' },
      {
        say: 'Spray a second time, and then a third. Watch the share.',
        board: {
          title: 'Spray again',
          lines: [
            'Generation 2: 1,000 resistant, 9,900 susceptible',
            'After spray: 1,000 + 990 survive; resistant = 50%',
            'Generation 3: 10,000 resistant, 9,900 susceptible',
            'After spray: 10,000 + 990; resistant = 91%',
            'Three sprays: from 1 in 100 to over 9 in 10',
          ],
        },
      },
      {
        check: {
          ask: 'Where did the resistant aphids come from?',
          replies: [
            'The spray made them resistant',
            'They learned to avoid the spray',
            'They were already there by chance, and the spray selected them',
            'They arrived from another field after spraying',
          ],
          right: 2,
          why: 'Resistance came from random variation that already existed. The spray did not make anything resistant. It removed the others, so resistant aphids became the majority.',
        },
      },
      { say: 'You cannot stop the arithmetic, but you can slow it. Keep susceptible pests alive, and never let one poison do all the work.' },
      {
        say: 'Five habits slow resistance. Growers and doctors both use them.',
        board: {
          title: 'Slowing resistance',
          lines: [
            'Rotate products with different modes of action',
            'Leave an unsprayed refuge so susceptibles survive',
            'Treat only when counts pass a threshold',
            'Add non-chemical control: cultivation, natural enemies',
            'Use the label dose, never less',
          ],
        },
      },
      { say: 'Think of it as a ratchet. Resistance climbs with every treatment, so each unnecessary treatment pushes in the wrong direction.' },
      { say: 'Products carry a group number for how they work. Rotate between groups, not between brand names. Two brands can share the same active ingredient.' },
      { say: 'Bacteria follow the same logic. Antibiotics are only for bacterial infections, taken as prescribed. They do nothing against colds and flu.' },
      {
        check: {
          ask: 'A farmer sprays the same insecticide every week all season. Why will it likely stop working?',
          replies: [
            'Each spray selects survivors, so resistant insects become most of the population',
            'Insects get used to the smell, like a person used to coffee',
            'The chemical weakens in the soil',
            'Dead insects teach the others to hide',
          ],
          right: 0,
          why: 'Every spray removes the susceptible and leaves the resistant to breed. Repeating one product is the fastest way to get a resistant population.',
        },
      },
      {
        lab: {
          title: 'Spraying the bead tray',
          at: 0,
          intro: 'Come to the demonstration table. A tray of 100 beads is our pest field: red beads are resistant, white are not. You hold the spray.',
          steps: [
            {
              do: 'Count the tray',
              see: 'Ninety-eight white beads and two red ones. Resistance is rare at the start: two in a hundred.',
            },
            {
              do: 'Spray: remove nine white beads of every ten',
              ask: 'About what share of the survivors is red now?',
              replies: ['About 2 percent, as before', 'About 17 percent', 'About 50 percent'],
              right: 1,
              why: 'The 98 white beads fall to about 10, and the 2 red stay. Two of 12 is about 17 percent. Killing the susceptible makes the resistant share rise.',
            },
            {
              do: 'Let the survivors breed, ten offspring each',
              see: 'You add beads to match each parent: 20 red and about 100 white. The tray is back near full size, but now one bead in six is red.',
            },
            {
              do: 'Spray the tray a second time',
              ask: 'What share is red after the second spray?',
              replies: ['About 17 percent', 'About 67 percent', 'About 99 percent'],
              right: 1,
              why: 'Twenty red remain with about 10 white, so 20 of 30, about 67 percent. Two sprays took resistance from 2 percent to two thirds.',
            },
            {
              do: 'Put 30 unsprayed white beads in a cup as a refuge',
              ask: 'When the cup’s beads breed in with the rest, what happens to the red share?',
              replies: ['It grows faster', 'It grows more slowly, since more susceptible beads dilute it', 'It does not change'],
              right: 1,
              why: 'The untouched beads add susceptible offspring, so the red share rises more slowly. That is the idea of a refuge: keep some pests unexposed.',
            },
          ],
          record: 'In your own words: why did two sprays turn a rare trait into a common one?',
          after: 'Beads on a table, but the same arithmetic runs in a real field and in a hospital ward. Now you try it with numbers of your own.',
        },
      },
      { say: 'Back to numbers. Same recipe as the beads: count each group, apply the kill rate, then take the share of the survivors.' },
      {
        solve: {
          title: 'One spray on a new field',
          prompt: 'A field has 10,000 pests. Two percent are resistant. A spray kills 90 percent of the susceptible pests and none of the resistant. What percent of the survivors are resistant?',
          answer: 16.95,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Resistant: 2% of 10,000 is 200. Susceptible: 9,800. Find how many susceptible survive.',
            '10% of 9,800 survive, which is 980. Survivors are 200 + 980 = 1,180. Divide 200 by 1,180.',
          ],
          solution: 'Resistant: 200. Susceptible: 9,800, and 10% survive = 980. Survivors: 1,180. Resistant share: 200 ÷ 1,180 = 0.1695, or 16.95%. It began at 2%.',
          after: 'From 2 percent to about 17 in one spray. Check it two ways: do the survivors add up, and does the share beat where you began?',
        },
      },
      {
        check: {
          ask: 'A pest population is 10% resistant to one product. Which action slows resistance the most?',
          replies: [
            'Spray twice as often with the same product',
            'Spray less than the label dose',
            'Stop watching the pests',
            'Rotate to a different mode of action and leave an unsprayed refuge',
          ],
          right: 3,
          why: 'A different mode of action hits the survivors in another way, and a refuge keeps susceptible pests breeding. More of the same product, or a weak dose, speeds resistance.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you explain to a friend why a doctor says to take antibiotics only when prescribed?',
          example: 'Every dose is a selection event for bacteria. The more we use them when they are not needed, the more resistant germs we breed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Resistance is found by a treatment, not made by it: the resistant were already there by chance.',
      'Each treatment removes the susceptible, so the resistant share jumps: from 1% to about 9% to 50% to 91% in three sprays.',
      'Slow it by rotating modes of action, keeping a refuge, using thresholds and the label dose, and adding non-chemical control.',
      'The same arithmetic applies to bacteria and antibiotics, which is why they are taken only as prescribed.',
    ],
    words: [
      { term: 'resistance', means: 'a heritable trait that lets an organism survive a poison or drug' },
      { term: 'susceptible', means: 'easily killed or harmed by a given poison or drug' },
      { term: 'mode of action', means: 'the particular way a pesticide or drug stops its target' },
      { term: 'refuge', means: 'an untreated area or group where susceptible individuals survive' },
      { term: 'threshold', means: 'the pest level at which treatment becomes worth doing' },
    ],
    homework: {
      deed: 'Model resistance in a spreadsheet',
      how: '1. Open Google Sheets or Excel. 2. Make columns: generation, resistant, susceptible, resistant survivors, susceptible survivors, resistant share. 3. Start with 10,000 pests, 1 percent resistant. A spray kills 90 percent of the susceptible; each survivor leaves 10 offspring. 4. Fill down 5 generations with formulas and chart the resistant share. 5. Change the kill rate to 50 percent and note how the curve changes. 6. Write three sentences on what the chart shows. Keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bio102-7',
    title: 'Naming what you find: keys, apps and honest notes',
    minutes: 12,
    goals: [
      'Use a two-way key to name a specimen',
      'Take photos and notes that make an identification possible',
      'Record uncertainty honestly instead of forcing a name',
    ],
    steps: [
      {
        say: 'Naming a living thing is the first job in most field work. If the name is wrong, every count, map and report built on it is wrong too.',
        board: {
          title: 'BIO 102 · Lesson 7: Naming what you find',
          lines: [
            'A key turns a mystery into two-way choices',
            'Several leaves, not one',
            'Know when you are not sure',
            'At the glasshouse door: twigs from the park',
          ],
        },
      },
      { say: 'Biologists use keys. A dichotomous key gives two choices at each step. You pick the one that fits your specimen and follow the arrow to the next pair.' },
      {
        say: 'Here is a small key to five trees. Follow it with me.',
        board: {
          title: 'A key to five trees (eastern U.S.)',
          lines: [
            '1a Needles in bundles → pine. 1b Flat leaves → go to 2',
            '2a Leaf split into leaflets → go to 3. 2b One blade → go to 4',
            '3a Leaves paired on twig → ash. 3b Staggered → walnut',
            '4a Lobed, paired on twig → maple. 4b Lobed, staggered → oak',
          ],
        },
      },
      { say: 'Try one. A single deeply lobed blade, and the leaves sit in pairs on the twig. Go 1b, then 2b, then 4a. It is a maple.' },
      { say: 'Keys are written for a region. A key to eastern trees will mislead you in Arizona. Always use a key made for where you are.' },
      { say: 'Use several leaves. Leaves in full sun and in shade differ in size and lobing, and one odd leaf can send you down the wrong branch.' },
      {
        check: {
          ask: 'A key asks whether leaves are paired or staggered on the twig. You hold one leaf picked up from the ground. What do you do?',
          replies: [
            'Guess the closest tree',
            'Look at the twig on the tree to see how leaves attach',
            'Skip the question and take the next choice',
            'Decide by the leaf’s color',
          ],
          right: 1,
          why: 'Paired or staggered is read from where leaves attach to the twig. A loose leaf cannot answer it, so go back to the tree.',
        },
      },
      {
        say: 'Phone apps like Seek and iNaturalist suggest a name from a photo. They are good, and they are not final. Photos matter.',
        board: {
          title: 'Notes that make an ID possible',
          lines: [
            'Photos: whole plant, leaf both sides, flower or fruit',
            'Put a coin or pen beside it for scale',
            'Treat the app’s name as a suggestion, then check',
            'Mark your confidence: sure, probable or unknown',
            '“Unknown sp. 1” is a real answer',
          ],
        },
      },
      { say: 'Every species has a two-part Latin name, like Acer rubrum for red maple. Common names vary by place. The Latin name is the same worldwide.' },
      { say: 'On iNaturalist, a record is Research Grade with a photo, date, place and most identifiers agreeing. That is how amateurs make science data.' },
      {
        say: 'Write your confidence the same way every time, so a reader knows what you mean.',
        board: {
          title: 'Confidence words',
          lines: [
            'Sure: every feature matches, all clearly seen',
            'Probable: most match; one feature unseen or unclear',
            'Possible: one feature fits; needs a second look',
            'Unknown: write “unknown sp. 1” and photograph it',
          ],
        },
      },
      {
        check: {
          ask: 'Your app says oak, but the leaves are paired on the twig, and your key says that means maple. What do you do?',
          replies: [
            'Trust the app, because a computer chose it',
            'Recheck both with fresh photos of the leaf and twig, and mark it probable until resolved',
            'Delete the photo',
            'Pick whichever name sounds nicer',
          ],
          right: 1,
          why: 'When two tools disagree, look again. Fresh photos of the twig and leaf settle it, and until they do the honest note is “probable”.',
        },
      },
      {
        lab: {
          title: 'Keying out four cut twigs',
          at: 2,
          intro: 'Come to the glasshouse door. Hassan has cut twigs from park trees and tagged them A to D with the names hidden. Use the key on the board.',
          steps: [
            {
              do: 'Look at twig A',
              ask: 'Twig A has long needles bound in bundles of two. What does the key say?',
              replies: ['Pine', 'Ash', 'Oak'],
              right: 0,
              why: 'Needles in bundles go straight to choice 1a, pine. You need no other couplet.',
            },
            {
              do: 'Look at twig B',
              ask: 'Twig B has one flat, deeply lobed blade, and the leaves are in pairs on the twig. What is it?',
              replies: ['Oak', 'Maple', 'Walnut'],
              right: 1,
              why: 'Flat leaf (1b), one blade (2b), lobed and paired (4a): maple. An oak has lobes too, but its leaves are staggered.',
            },
            {
              do: 'Look at twig C',
              ask: 'Twig C has a leaf split into seven leaflets, and the leaves are paired on the twig. What is it?',
              replies: ['Walnut', 'Maple', 'Ash'],
              right: 2,
              why: 'Leaflets (2a), then paired leaves (3a): ash. A walnut also has leaflets, but its leaves are staggered on the twig.',
            },
            {
              do: 'Look at twig D',
              ask: 'Twig D: one unlobed blade with a toothed edge. The key has no choice for it. What do you do?',
              replies: ['Call it an oak', 'Record it as unknown with photos, and look in a fuller key', 'Pick the nearest choice'],
              right: 1,
              why: 'A key only names what it was built to cover. Forcing a name gives a wrong record. Unknown, with photos, can be solved later.',
            },
          ],
          record: 'In your own words: when would you write “unknown” instead of a name?',
          after: 'Notice what you did when the key failed: you did not force it. Careful field workers do exactly that.',
        },
      },
      { say: 'Gardeners, tree surveyors, weed inspectors and ecologists all name things this way, and the careful ones write down what they were not sure of.' },
      {
        solve: {
          title: 'How big must a key be?',
          prompt: 'A key gives two choices at every step, and every step leads to another choice or to a name. How many choices does it need to separate 12 species?',
          answer: 11,
          unit: 'choices',
          hints: [
            'Each choice adds one more possible ending. With one choice you can name 2 species.',
            'Species = choices + 1. Subtract 1 from 12.',
          ],
          solution: 'Every choice adds one more possible answer: 1 choice names 2 species, 2 choices name 3, and so on. For 12 species you need 12 − 1 = 11 choices.',
          after: 'Eleven for twelve. It is why good keys feel long, and why you should never skip a choice.',
        },
      },
      { say: 'Common slips: naming from one feature, naming from a lookalike you already know, and claiming more certainty than you have.' },
      {
        check: {
          ask: 'Which note is the most honest field record?',
          replies: [
            'Maple',
            'Some tree',
            'Not sure, skipped it',
            'Maple (probable): leaves paired, twig not seen, photo 14',
          ],
          right: 3,
          why: 'It gives a name, the confidence, what you saw and what you did not, and a photo number. Someone else can check or fix it later.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are three things you would photograph to help someone name a plant you cannot?',
          example: 'The whole plant, a leaf from both sides with a coin beside it, and the place where the leaves join the stem.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A two-way key names a specimen by choices. Use one made for your region, and several leaves.',
      'Good photos show the whole plant, the leaf on both sides, the flower or fruit, and a scale.',
      'An app’s name is a suggestion. Check it, and record how sure you are.',
      '“Unknown sp. 1” with photos is better than a wrong name.',
    ],
    words: [
      { term: 'dichotomous key', means: 'a set of two-way choices that leads to the name of a specimen' },
      { term: 'scientific name', means: 'the two-part Latin name of a species, the same everywhere' },
      { term: 'compound leaf', means: 'a leaf divided into separate leaflets' },
      { term: 'research grade', means: 'an iNaturalist record with photo, date, place and most identifiers agreeing' },
    ],
    homework: {
      deed: 'Write and test a key for six leaves',
      how: '1. On a walk, photograph six different kinds of leaves, or pick up fallen ones where that is allowed; do not pick from living plants in parks. 2. Write a two-way key that separates all six, with at least five numbered choices based on what you can see. 3. Give the key and your six photos to another person, without the names. 4. Note how many they named correctly and where they got stuck. 5. Fix your key and write two sentences on what you changed. Keep the key and photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bio102-8',
    title: 'Counting what you cannot count: estimates and growth',
    minutes: 13,
    goals: [
      'Estimate a population with mark and recapture',
      'Say which assumptions break the estimate and which way it errs',
      'Project steady growth and report an estimate honestly',
    ],
    steps: [
      {
        say: 'How many fish live in a lake? You cannot drain it. So ecologists sample, and then they reason from the sample to the whole.',
        board: {
          title: 'BIO 102 · Lesson 8: Counting the uncountable',
          lines: [
            'You rarely count every animal',
            'Mark and recapture estimates a total',
            'What can go wrong with the estimate',
            'Growth: rates and projections',
          ],
        },
      },
      { say: 'Counting everything is rarely possible, since animals hide, move and die. A fair sample, taken carefully, is the realistic goal.' },
      { say: 'Wildlife agencies use this method with fish, turtles, bats and deer. Tags and bands are real marks that real animals carry.' },
      { say: 'Mark and recapture goes like this. Catch some animals, mark them harmlessly, release them. Later, catch a second sample and count the marked.' },
      {
        say: 'The marked share of the second catch tells you what share of the whole population you marked.',
        board: {
          title: 'Mark and recapture',
          lines: [
            'M = number marked in the first catch',
            'C = number in the second catch',
            'R = marked animals in the second catch',
            'Total N ≈ M × C ÷ R',
            'Idea: R ÷ C (marked share) ≈ M ÷ N',
          ],
        },
      },
      {
        say: 'Example. You mark 50 fish. Later you catch 40, and 8 are marked. A fifth of the sample is marked, so 50 is about a fifth of the lake.',
        board: {
          title: 'Worked: the lake',
          lines: [
            '8 of 40 marked = 20%',
            '50 is 20% of N, so N = 50 ÷ 0.20',
            'N = 250 fish',
            'Same as 50 × 40 ÷ 8 = 250',
          ],
        },
      },
      { say: 'This is an estimate. A second try gives a different number. Report it as “about 250” and say how you got it.' },
      {
        check: {
          ask: 'You mark 30 turtles. Later you catch 20 turtles, and 5 are marked. About how many turtles are there?',
          replies: ['75', '120', '150', '600'],
          right: 1,
          why: 'N = M × C ÷ R = 30 × 20 ÷ 5 = 120. One quarter of the sample is marked, so the 30 marked turtles are about a quarter of the population.',
        },
      },
      {
        say: 'The method rests on assumptions. Break them and the number is off.',
        board: {
          title: 'Assumptions behind the estimate',
          lines: [
            'The population stays about the same in between',
            'Marks do not fall off or harm the animal',
            'Marked animals mix back in fully',
            'Every animal is equally easy to catch',
          ],
        },
      },
      { say: 'You can protect some assumptions in the field: mark gently, wait long enough for mixing, and set traps in several places.' },
      { say: 'Here is the pattern. If marked animals avoid your traps, you recapture fewer than you should, R is too small, and the estimate comes out too high.' },
      {
        check: {
          ask: 'Paint marks wash off some marked frogs before the second catch. How does that bias the estimate?',
          replies: ['It makes the estimate too low', 'It makes the estimate too high', 'It has no effect', 'It changes only C'],
          right: 1,
          why: 'Fewer marked frogs are recognized, so R is too small. N = M × C ÷ R grows as R shrinks, so the estimate is too high.',
        },
      },
      {
        lab: {
          title: 'The bean jar',
          at: 0,
          intro: 'Come to the demonstration table. The jar holds an unknown number of dried beans. We will estimate the count without pouring them out.',
          steps: [
            {
              do: 'Mark 20 beans with ink and mix them in',
              see: 'You scoop out 20 beans, put an ink dot on each, and drop them back. A few shakes mix the jar.',
            },
            {
              do: 'Scoop 25 beans without looking',
              ask: 'Four of the 25 are marked. What is your estimate of the beans in the jar?',
              replies: ['100', '125', '500'],
              right: 1,
              why: 'N = 20 × 25 ÷ 4 = 125. One in six of your scoop is marked, so the 20 marked beans are about one sixth of the jar.',
            },
            {
              do: 'Mix and scoop again, 25 beans',
              see: 'This time six of the 25 are marked. The estimate is 20 × 25 ÷ 6, about 83 beans. It is quite different from the first guess.',
            },
            {
              do: 'Compare the two estimates',
              ask: 'Why do biologists repeat the recapture and average the results?',
              replies: ['One scoop can be unlucky, and averaging smooths luck', 'To use up the marked beans', 'To make the jar fuller'],
              right: 0,
              why: 'Each scoop is a random sample, so each estimate wobbles. Repeating and averaging steadies the answer.',
            },
            {
              do: 'Pour out the jar and count',
              see: 'There were exactly 110 beans. Your estimates of 125 and 83 straddled the truth, and their average, about 104, came closest.',
            },
          ],
          record: 'In your own words: what did the two scoops teach you about trusting a single estimate?',
          after: 'That wobble is why field reports give a range or say “about”. A real study repeats the catch many times.',
        },
      },
      { say: 'Notice you never counted the whole jar. You reasoned from a sample to the whole, which is the heart of field ecology.' },
      {
        solve: {
          title: 'Estimate a pond’s fish',
          prompt: 'You mark 60 fish in a pond and release them. Later you net 45 fish, and 9 are marked. Using N = M × C ÷ R, estimate the fish in the pond.',
          answer: 300,
          unit: 'fish',
          hints: [
            'M = 60, C = 45, R = 9. Put them into N = M × C ÷ R.',
            '60 × 45 = 2,700. Divide by 9.',
          ],
          solution: 'N = 60 × 45 ÷ 9 = 2,700 ÷ 9 = 300 fish. One fifth of your catch was marked, and 60 is one fifth of 300.',
          after: 'About 300. Now rates, because populations change over time.',
        },
      },
      {
        say: 'A growth rate is the change divided by where you started. If a herd grows a steady 12 percent a year, each year it is multiplied by 1.12.',
        board: {
          title: 'Steady growth',
          lines: [
            'Rate r = (new − old) ÷ old',
            'After t years: N = N0 × (1 + r)^t',
            'Deer: 200 now, r = 12% a year',
            'After 1 year: 200 × 1.12 = 224',
            'After 2 years: 224 × 1.12 = 250.9',
          ],
        },
      },
      {
        solve: {
          title: 'A growing herd',
          prompt: 'A herd of 200 deer grows steadily by 12 percent a year. How many deer are there after 3 years, to the nearest whole animal?',
          answer: 281,
          tolerance: 1,
          unit: 'deer',
          hints: [
            'Multiply by 1.12 for each year: 200 × 1.12 × 1.12 × 1.12.',
            '200 × 1.12 = 224. Then 224 × 1.12 = 250.88. Then × 1.12 once more.',
          ],
          solution: 'Year 1: 224. Year 2: 250.88. Year 3: 250.88 × 1.12 = 280.99, so about 281 deer. In one line: 200 × 1.12³.',
          after: 'About 281. Reality check from Lesson 4: growth like this cannot go on forever, because carrying capacity steps in.',
        },
      },
      {
        check: {
          ask: 'Which is the best way to report a mark-and-recapture result?',
          replies: [
            'There are exactly 250 fish',
            'There are 250 fish, with certainty',
            'Between 0 and 1,000 fish',
            'About 250 fish, from marking 50 and finding 8 marked in a catch of 40',
          ],
          right: 3,
          why: 'It gives the estimate, says it is approximate, and shows the numbers behind it so anyone can check or repeat it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name two ways a mark-and-recapture estimate could go wrong, and say whether each pushes the number up or down.',
          example: 'If marks wear off, the estimate is too high. If marked animals leave the area, the estimate is also too high.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Mark and recapture estimates a population: N ≈ M × C ÷ R.',
      'Its assumptions can fail. Marks lost or trap-shy animals make R small and the estimate too high.',
      'One sample wobbles, so repeat it and report “about” with your numbers shown.',
      'Steady growth multiplies by (1 + r) each period, but it cannot continue forever.',
    ],
    words: [
      { term: 'mark and recapture', means: 'estimating a population by marking some animals and seeing how many turn up marked later' },
      { term: 'sample', means: 'the part of a population that you actually count or catch' },
      { term: 'growth rate', means: 'the change in a population divided by its starting size' },
      { term: 'estimate', means: 'a calculated best guess with a stated method, not an exact count' },
    ],
    homework: {
      deed: 'Estimate a bowl of beans by mark and recapture',
      how: '1. Fill a bowl with a few hundred dried beans or rice grains, and count them secretly or have someone else do it. 2. Take 30, mark each with a pen dot, and mix them back in. 3. Without looking, scoop 40, count the marked ones, and compute N = M × C ÷ R. 4. Repeat three times, mix well each time. 5. Average your three estimates and compare with the true count. 6. Write two sentences on why your estimates differed. Keep the table of results.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bio102-9',
    title: 'The field technician: surveying a meadow',
    minutes: 13,
    goals: [
      'Run a quadrat survey and record richness, percent cover and frequency',
      'Keep honest, usable field data, including what you could not identify',
      'Report a survey in a short email a client can act on',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. From here we work like people who are paid to do this. Today you are a field technician.',
        board: {
          title: 'BIO 102 · Lesson 9: The field technician',
          lines: [
            'The job: a survey a land trust can act on',
            'Quadrats, percent cover, frequency',
            'Honest data and permissions',
            'The result: an email the director can use',
          ],
        },
      },
      { say: 'Your client is a county land trust. It owns a meadow and asks: mow in June or in fall? First, the director wants to know what grows there.' },
      { say: 'Your job is not to guess. It is to take a small, fair sample and report what you found in a form the director can use.' },
      {
        say: 'Here is your kit. Most of it is cheap.',
        board: {
          title: 'The technician’s kit',
          lines: [
            'Quadrat: a square frame, often 1 m on a side',
            'Transect: a measuring tape laid in a straight line',
            'Data sheet and pencil; rain-proof paper helps',
            'Phone for photos and a plant app',
            'Spreadsheet: Excel or Google Sheets',
          ],
        },
      },
      { say: 'Place quadrats at fair spacing, say every 5 meters along the tape, so you do not pick only the pretty spots. Fair sampling comes first.' },
      {
        say: 'Three measures cover most meadow surveys.',
        board: {
          title: 'What you record',
          lines: [
            'Richness: how many kinds of plants you found',
            'Percent cover: share of the frame each plant covers',
            'Frequency: share of quadrats a plant appears in',
            'Example: clover in 3 of 10 quadrats = frequency 30%',
          ],
        },
      },
      { say: 'Percent cover can add up to more than 100, because plants overlap in layers. That is normal. Bare ground gets its own row.' },
      {
        check: {
          ask: 'Yarrow appears in 6 of your 8 quadrats. What is its frequency?',
          replies: ['6 percent', '75 percent', '8 percent', '133 percent'],
          right: 1,
          why: 'Frequency is the share of quadrats where it appears: 6 ÷ 8 = 0.75, or 75 percent. It says nothing about how much of each frame it covers.',
        },
      },
      {
        say: 'Standards and ethics matter as much as the counting.',
        board: {
          title: 'Standards and ethics',
          lines: [
            'Get permission from the landowner first',
            'Look, photograph, count: do not dig or collect',
            'Think it is a rare plant? Report it, do not disturb it',
            'Record what you saw, not what the client hopes',
            'Tell someone where you are; check for ticks after',
          ],
        },
      },
      { say: 'Honest data includes the awkward bits: a plant you could not name, a quadrat you skipped because of poison ivy. Write them down with the reason.' },
      {
        check: {
          ask: 'You find a plant you cannot name. What belongs on the data sheet?',
          replies: [
            'Nothing, since it is not identified',
            'Your best guess, written as if certain',
            '“Unknown sp. 1”, a photo, and its percent cover',
            'The plant you most expected to see there',
          ],
          right: 2,
          why: 'An unknown still counts toward richness and cover. The photo lets someone name it later. A guess written as fact, or a missing entry, damages the data.',
        },
      },
      {
        lab: {
          title: 'Surveying the practice tray',
          at: 2,
          intro: 'Come to the glasshouse door. Hassan has grown a meadow tray as a practice site, with a quadrat frame laid on it. You are the technician.',
          steps: [
            {
              do: 'Lay the 25-square frame on the tray',
              see: 'The frame, five squares by five, lies over grass, clover, yarrow and a patch of bare soil. Each square is 4 percent of the frame.',
            },
            {
              do: 'List the kinds of plants',
              ask: 'You see grass, clover, yarrow and one seedling you cannot name. How many entries go on the sheet?',
              replies: ['Three', 'Four, with the seedling as “unknown sp. 1”', 'One, since grass dominates'],
              right: 1,
              why: 'The seedling is a plant in the quadrat, so it is entered, as unknown, and it counts toward richness.',
            },
            {
              do: 'Estimate the clover’s cover',
              ask: 'Clover fills 8 of the 25 squares. What is its percent cover?',
              replies: ['8 percent', '25 percent', '32 percent'],
              right: 2,
              why: 'Each square is 4 percent, and 8 × 4 = 32. Counting squares turns a guess into a repeatable measurement.',
            },
            {
              do: 'Photograph the seedling',
              see: 'You photograph the whole seedling, then one leaf from above with a pen beside it for scale. You also write the photo numbers on the sheet.',
            },
            {
              do: 'Check the data row you wrote',
              ask: 'Which row is complete enough to keep?',
              replies: ['Clover, lots', 'Q1, clover, 32%, 12 June, glasshouse tray', 'A green plant'],
              right: 1,
              why: 'A usable row says which quadrat, which species, how much, and when and where. Anyone can check it or add to it.',
            },
          ],
          record: 'In your own words: why does a row like “clover, lots” fail as data?',
          after: 'Quadrat, species, cover, date, place. That is a row someone can trust. Back at the office, these rows go into a spreadsheet.',
        },
      },
      { say: 'One row per quadrat per species. That layout lets a spreadsheet count, sort and average for you, with no retyping.' },
      {
        solve: {
          title: 'Mean richness per quadrat',
          prompt: 'Ten quadrats in the meadow held these numbers of plant species: 4, 6, 5, 7, 3, 5, 6, 4, 5, 5. What is the mean number of species per quadrat?',
          answer: 5,
          tolerance: 0.01,
          unit: 'species',
          hints: [
            'Add all ten counts together first.',
            'The sum is 50. Divide by the number of quadrats, 10.',
          ],
          solution: 'The counts sum to 4 + 6 + 5 + 7 + 3 + 5 + 6 + 4 + 5 + 5 = 50. The mean is 50 ÷ 10 = 5 species per quadrat. The range, 3 to 7, shows the spread.',
          after: 'Report the mean and the range together. The mean alone hides how much the quadrats vary.',
        },
      },
      {
        say: 'The deliverable is a short email, not a binder. Lead with the answer, then what you did, what you found, and one caution.',
        board: {
          title: 'Handoff email (example)',
          lines: [
            'Subject: Meadow survey results, June 12',
            'What we did: 10 quadrats along a 50 m tape',
            'What we found: 23 plant species; grasses cover most',
            'Caution: one visit in one season',
            'Next step: resurvey in September',
          ],
        },
      },
      { say: 'Typical errors: counting a quadrat twice, using a different frame size on different days, and a report that claims more than one visit can show.' },
      {
        check: {
          ask: 'Which sentence is the most accurate for the email?',
          replies: [
            'The meadow has 23 species, always',
            'The meadow is healthy',
            'We found 23 species in ten quadrats on one June visit',
            'Mowing will harm the meadow',
          ],
          right: 2,
          why: 'It says what was found, how, and when. The first overreaches from one visit, and the others make claims the survey never tested.',
        },
      },
      {
        note: {
          prompt: 'Write the first two sentences of your email to the land trust director: your main finding and one caution.',
          example: 'We found 23 plant species in ten quadrats on June 12, mostly grasses and clover. This is one visit, so it cannot show how the meadow changes over the year.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A quadrat survey records richness, percent cover and frequency, in fair, evenly spaced samples.',
      'Honest data includes unknowns with photos, skipped spots with reasons, and what you saw rather than what is hoped.',
      'One tidy row per quadrat and species lets a spreadsheet do the counting.',
      'Report the answer first, then method, finding and one caution, and claim no more than your visits show.',
    ],
    words: [
      { term: 'quadrat', means: 'a frame of known size laid on the ground to count what is inside it' },
      { term: 'transect', means: 'a straight line, usually a tape, along which samples are taken' },
      { term: 'species richness', means: 'the number of different species found' },
      { term: 'percent cover', means: 'the share of a quadrat that a species covers' },
      { term: 'frequency', means: 'the share of quadrats in which a species appears' },
    ],
    homework: {
      deed: 'Make a survey sheet and run a three-quadrat trial',
      how: '1. Make a spreadsheet with columns: date, site, quadrat, species, percent cover. 2. Make a one-meter square from four sticks or string and a tape measure. 3. With permission, lay it in three spots along a line across a lawn or park patch. 4. Record every plant you can see, naming unknowns “unknown sp. 1” with a photo. 5. Work out the species per quadrat and their mean. 6. Write a three-sentence email, to yourself or a friend, giving your finding and one caution. Check for ticks afterward; dig and pick nothing. Keep the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bio102-10',
    title: 'The grower’s scout: pests, thresholds and the label',
    minutes: 13,
    goals: [
      'Scout a crop with a fair count and compare it to a threshold',
      'Name the steps of integrated pest management',
      'Write a one-page recommendation a grower can act on',
    ],
    steps: [
      {
        say: 'Next case: a farm. Many biologists work as crop scouts and advisers, and their job is to protect a crop without wasting spray.',
        board: {
          title: 'BIO 102 · Lesson 10: The grower’s scout',
          lines: [
            'The job: protect a crop without wasting spray',
            'Scout, count, compare to a threshold',
            'The label, resistance and safety',
            'The result: a one-page recommendation',
          ],
        },
      },
      { say: 'Your case: a market gardener, Dana, sends a photo of curling kale leaves with something gray crowded underneath. She asks, “Do I spray today?”' },
      { say: 'Good growers do not spray on a hunch. They use integrated pest management, IPM: a plan with steps in which spraying comes last, not first.' },
      {
        say: 'Learn the order. It is how a professional thinks.',
        board: {
          title: 'IPM, step by step',
          lines: [
            'Identify the pest and its natural enemies',
            'Monitor: scout and count on a schedule',
            'Compare counts to an action threshold',
            'Prevent and control: cultural, biological, mechanical',
            'Chemical last, by the label, rotating groups',
          ],
        },
      },
      { say: 'Scouting means checking a set number of plants, picked fairly, and writing counts down. Twenty plants on a zigzag beat a glance at one corner.' },
      { say: 'An action threshold is the pest level where damage costs more than control. State extension services publish them crop by crop. Look them up.' },
      { say: 'Some insects are allies. Ladybug, lacewing and hover fly larvae eat aphids. So do tiny parasitic wasps, which leave tan, puffed-up “mummies”.' },
      {
        check: {
          ask: 'In a colony of aphids you find a spiky, alligator-shaped larva eating them. What should you do?',
          replies: [
            'Leave it, since it is a predator that eats aphids',
            'Kill it, since it is a pest',
            'Spray, to be safe',
            'Move it to another bed',
          ],
          right: 0,
          why: 'The larva is probably a ladybug larva, one of the best natural controls. Spraying would kill your allies along with the pests.',
        },
      },
      {
        say: 'A pesticide label is a legal document. In the U.S., using a registered pesticide in a way its label does not allow is against federal law.',
        board: {
          title: 'Read the label: it is the law',
          lines: [
            'Which crops, which pests, how much, how often',
            'Restricted-entry interval: when people may re-enter',
            'Pre-harvest interval: days to wait before picking',
            'Safety data sheet: hazards and first aid',
            'Some products need a licensed applicator: check your state',
          ],
        },
      },
      { say: 'Resistance from Lesson 6 matters here. Rotate by the group number on the label, not by brand, because two brands can share the same active ingredient.' },
      {
        check: {
          ask: 'Dana says a different brand always means a different mode of action. Is she right?',
          replies: [
            'Yes, every brand works differently',
            'No, two brands can share an active ingredient, so check the group number',
            'Yes, if the price is different',
            'Only for organic products',
          ],
          right: 1,
          why: 'Brand names are marketing. The group number tells you how a product works. Rotating between two brands in the same group gives resistance no break.',
        },
      },
      { say: 'Safety is part of the job. Wear gloves and long sleeves around any product, wash up after, and never pour a product into a food container.' },
      {
        lab: {
          title: 'Scouting the kale bench',
          at: 2,
          intro: 'Come to the glasshouse door. Hassan keeps a bed of kale with a few aphids left on purpose. Scout it as you would on a farm.',
          steps: [
            {
              do: 'Turn over five leaves and look underneath',
              see: 'Gray-green aphids cluster along the veins of three leaves. One leaf has a few tan, puffed-up aphids with a round hole in each.',
            },
            {
              do: 'Identify the tan, puffed-up aphids',
              ask: 'What are the tan aphids with the round holes?',
              replies: ['Dead from cold', 'Mummies: a parasitic wasp grew inside and left', 'A new kind of pest'],
              right: 1,
              why: 'A tiny wasp laid an egg inside the aphid, the larva ate it from within, and the adult chewed out. Mummies mean natural control is working.',
            },
            {
              do: 'Count colonies on ten plants',
              see: 'Colonies are found on one of the ten plants. You write 1 of 10, with the date and the bed number, on your scouting sheet.',
            },
            {
              do: 'Look among the colonies for other animals',
              ask: 'A spiky orange-gray larva sits in a colony, eating aphids. What do you do?',
              replies: ['Remove it', 'Leave it, it is a predator', 'Spray everything'],
              right: 1,
              why: 'It is an aphid eater, a natural enemy. Record it on the sheet as a plus, and leave it where it is.',
            },
            {
              do: 'Decide what to write',
              ask: 'One plant in ten (10 percent) has colonies, and natural enemies are present. The threshold is 20 percent. What do you write?',
              replies: ['Spray today', 'No spray; recheck in a few days', 'Pull the whole bed'],
              right: 1,
              why: 'You are below the threshold with allies at work. The professional answer is to keep monitoring on a schedule and act only if counts climb.',
            },
          ],
          record: 'In your own words: what three facts made “do not spray yet” a sound recommendation?',
          after: 'Count, threshold, natural enemies. That is the whole decision. Now you do the arithmetic on Dana’s own numbers.',
        },
      },
      {
        solve: {
          title: 'Percent of plants infested',
          prompt: 'You scouted 40 of Dana’s kale plants and found aphid colonies on 6 of them. Her state’s threshold is 20 percent of plants infested. What percent of plants were infested?',
          answer: 15,
          unit: '%',
          hints: [
            'Percent infested is the plants with colonies divided by the plants checked.',
            '6 ÷ 40 = 0.15. Turn that into a percent.',
          ],
          solution: '6 ÷ 40 = 0.15, or 15 percent. That is under the 20 percent threshold, so the recommendation is to keep monitoring and not to spray.',
          after: 'Fifteen percent, under the line. Next, the part employers care about: telling Dana in a way she can use.',
        },
      },
      {
        say: 'Dana needs a decision, not a lecture. One page: what you found, what the threshold says, what to do, and when you will check again.',
        board: {
          title: 'Recommendation (example)',
          lines: [
            'Found: colonies on 6 of 40 plants (15%)',
            'Threshold: 20% of plants infested',
            'Advice: do not spray; recheck in 3 days',
            'Help: hose off colonies; leave ladybug larvae',
            'Risk: counts can climb fast in warm weather',
          ],
        },
      },
      { say: 'Past the threshold, start with hand removal or a water jet, then soaps or oils as the label allows. Licensed products go to a licensed applicator.' },
      {
        check: {
          ask: 'A grower is over the threshold. What is the best order of response?',
          replies: [
            'The strongest pesticide, at once',
            'Spray weekly just in case',
            'Wait until the crop is lost',
            'Cultural, biological or mechanical steps first, then the mildest product the label allows',
          ],
          right: 3,
          why: 'IPM puts chemicals last and chooses the least harmful one that works. It protects natural enemies and slows resistance.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the advice line for a grower whose scouting found 30 percent of plants infested, over a 20 percent threshold.',
          example: 'Counts are over the 20 percent threshold. Start with a water spray and hand removal today, rescout in two days, and use a product only if the label allows it for this crop.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'IPM runs: identify, monitor, compare to a threshold, use non-chemical control, then chemicals last.',
      'Scouting is a fair, repeated count of plants, written on a sheet, not a glance at the worst corner.',
      'The label is the law. Rotate by group number, and wear protection.',
      'A good recommendation gives the finding, the threshold, the advice and the next check, on one page.',
    ],
    words: [
      { term: 'integrated pest management', means: 'a step-by-step plan for pests that uses spraying last, not first' },
      { term: 'scouting', means: 'checking plants on a schedule and counting pests and natural enemies' },
      { term: 'action threshold', means: 'the pest level at which treatment becomes worth doing' },
      { term: 'natural enemy', means: 'a predator or parasite that attacks a pest' },
      { term: 'pesticide label', means: 'the legal instructions that come with a pesticide product' },
    ],
    homework: {
      deed: 'Scout ten plants and write a one-page recommendation',
      how: '1. Choose any ten plants you can check: houseplants, a garden bed, a balcony. 2. Turn over leaves and look for pests, damage and natural enemies. Use a hand lens or phone camera. 3. Record each plant on a sheet: pest seen, count, damage, allies. 4. Set an action rule in advance, such as “act if 3 or more plants have pests”, and compute the percent affected. 5. Write a half-page recommendation: found, rule, advice, recheck date. Spray nothing; use only picking, water or wiping. The UC IPM site has pest photos and notes for identification. Keep the sheet and note.',
      link: 'https://ipm.ucanr.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bio102-11',
    title: 'The health educator: ticks, mosquitoes and ecology',
    minutes: 13,
    goals: [
      'Use a life cycle to show where a disease can be interrupted',
      'Read a survey number without turning it into a personal risk',
      'Write a plain-language public notice that sends medical questions to a clinician',
    ],
    steps: [
      {
        say: 'A third case: public health. Many people who study ecology work in health departments, where the job is to keep people from getting sick.',
        board: {
          title: 'BIO 102 · Lesson 11: The health educator',
          lines: [
            'The job: help a community avoid bites and disease',
            'Life cycles show where to act',
            'Reading a number without misreading it',
            'The result: a one-page notice in plain words',
          ],
        },
      },
      { say: 'Your case: after a rise in tick bites, a county park manager asks you for a one-page notice for the trailhead.' },
      { say: 'You are not a doctor. You explain, and you never diagnose. A good notice sends medical questions to a clinician.' },
      { say: 'Start with the biology, since it shows where to act. A blacklegged tick drinks blood as larva, nymph and adult. The cycle takes about two years.' },
      {
        say: 'Here is what the life cycle tells us.',
        board: {
          title: 'Ticks: where to act',
          lines: [
            'Larvae have six legs; nymphs and adults have eight',
            'Each stage needs one blood meal from a host',
            'Mice and other small animals often carry the germ',
            'Ticks climb grass and wait: they cannot jump or fly',
            'Nymphs are poppy-seed small, so bites go unseen',
          ],
        },
      },
      { say: 'Disease ecology in one line: the germ lives in wild animals, ticks pass it along, and people walk in. Break any link and cases fall.' },
      { say: 'Mosquitoes follow another cycle: egg, larva, pupa, adult. The first three live in standing water, and warm weather can cut it to a week or two.' },
      {
        check: {
          ask: 'A visitor says ticks jump from trees onto hikers. What is the best correction?',
          replies: [
            'He is right, and hikers should avoid forests',
            'Ticks fly in at night',
            'Ticks do not jump; they climb grass and low brush and grab on as you brush past',
            'Ticks only live on deer',
          ],
          right: 2,
          why: 'Ticks wait on grass and low plants with their front legs out and climb aboard as you pass. Knowing that tells hikers where to be careful.',
        },
      },
      { say: 'Use sources you can name, such as the CDC and your state health department. Check every claim there. Do not rely on memory or a friend’s tip.' },
      {
        say: 'These steps are standard advice from the CDC. Check the current page when you write your own notice.',
        board: {
          title: 'Plain advice for the notice',
          lines: [
            'Use an EPA-registered repellent on skin',
            'Treat clothes with permethrin, or buy them pre-treated',
            'Shower within two hours of coming indoors',
            'Check your whole body for ticks, scalp too',
            'Pull a tick off with fine tweezers, straight up',
          ],
        },
      },
      { say: 'Tick bites peak in late spring and summer in much of the U.S., but timing varies by region. Your state health department gives local dates.' },
      { say: 'Say what you cannot say. Anyone with a rash, fever or other symptoms after a bite should call a doctor, and you are not that doctor.' },
      {
        check: {
          ask: 'A reader asks whether the red spot on his arm is Lyme disease. How should the notice answer?',
          replies: [
            'Say yes if it is red',
            'Say no if the tick was small',
            'Tell him to see a health care provider and give a number to call',
            'Tell him to ignore it',
          ],
          right: 2,
          why: 'Diagnosis belongs to a clinician. A good notice explains what to watch for and where to get care, and it never guesses about one person’s body.',
        },
      },
      {
        lab: {
          title: 'Ticks and wrigglers under the scope',
          at: 1,
          intro: 'Back to the microscopes. Lucia has preserved ticks on a sealed slide and a dish of mosquito larvae. Look closely.',
          steps: [
            {
              do: 'View the preserved nymph',
              see: 'A pale, flat oval about the size of a poppy seed, with eight legs, no wings and no antennae. A scale card beside it reads one millimeter.',
            },
            {
              do: 'Count the legs and compare with an insect',
              ask: 'Eight legs and no antennae. Which group is the tick in?',
              replies: ['Insects', 'Arachnids, like spiders', 'Crustaceans'],
              right: 1,
              why: 'Insects have six legs and antennae. Ticks have eight legs and none, which puts them with spiders and mites among the arachnids.',
            },
            {
              do: 'View the larvae in water',
              see: 'Thin, jerky wrigglers hang head-down at the surface, each breathing through a tiny tube. Below them, comma-shaped pupae drift.',
            },
            {
              do: 'Think about where to act',
              ask: 'The larvae and pupae live only in standing water. Which advice breaks the cycle?',
              replies: ['Empty or cover standing water at least weekly', 'Spray the grass', 'Wear green clothes'],
              right: 0,
              why: 'Eggs, larvae and pupae need water. Tipping out buckets, plant saucers and old tires weekly stops them before adults fly. Water is the target, not grass.',
            },
          ],
          record: 'In your own words: how does knowing the life cycle change the advice you give?',
          after: 'The biology picks the advice: weekly emptying for mosquitoes, tick checks and repellent for ticks. Now the number.',
        },
      },
      {
        solve: {
          title: 'Percent of nymphs infected',
          prompt: 'A park survey drags a cloth through grass and collects 80 nymph ticks. A lab finds that 12 of them carry the Lyme germ. What percent of the nymphs carry it?',
          answer: 15,
          unit: '%',
          hints: [
            'Percent = ticks carrying the germ ÷ ticks tested, times 100.',
            '12 ÷ 80 = 0.15.',
          ],
          solution: '12 ÷ 80 = 0.15, or 15 percent of the nymphs tested carried the germ. This is a statement about ticks in that survey, not about a person’s chance of illness.',
          after: 'Fifteen percent of ticks tested. Be careful what that number means.',
        },
      },
      { say: 'That 15 percent is about ticks, not people. Illness needs a bite, and Lyme usually a day attached. Still, pull ticks off promptly.' },
      {
        say: 'Write for the reader, not for yourself. Aim for a reading level near eighth grade or lower.',
        board: {
          title: 'A good notice',
          lines: [
            'Headline says the action: “Check for ticks after your hike”',
            'Three to five short steps, each starting with a verb',
            'One number to call with questions',
            'No jargon: say “tick check”, not “vector surveillance”',
            'Name your source: the CDC, with the date you checked',
          ],
        },
      },
      {
        check: {
          ask: 'Which headline works best on a trailhead notice?',
          replies: [
            'Vector-borne disease surveillance update',
            'Ticks are dangerous',
            'Park advisory',
            'Check for ticks after your hike: five steps that help',
          ],
          right: 3,
          why: 'It names the action and promises something useful. The others are vague, scary or full of jargon, and few hikers would read on.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write one sentence a hiker could act on, and one sentence that sends a worried reader to a clinician.',
          example: 'Shower within two hours of coming indoors and check your whole body, including your scalp. If you get a rash or fever after a bite, call your doctor.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A life cycle shows where to act: ticks climb grass and need blood meals, mosquitoes need standing water for three stages.',
      'Use named sources such as the CDC and your state health department, and check them each time.',
      'A survey number about ticks is not a person’s chance of illness; infection needs a bite and time attached.',
      'A good notice names the action in plain words and sends medical questions to a clinician.',
    ],
    words: [
      { term: 'vector', means: 'an animal, like a tick or mosquito, that carries a germ from one host to another' },
      { term: 'host', means: 'an organism that a parasite or germ lives on or in' },
      { term: 'life cycle', means: 'the stages an organism passes through from egg to adult' },
      { term: 'arachnid', means: 'an eight-legged animal with no antennae, such as a spider or tick' },
      { term: 'plain language', means: 'writing that a general reader can understand and act on the first time' },
    ],
    homework: {
      deed: 'Write a one-page tick or mosquito notice',
      how: '1. Choose ticks or mosquitoes for your area. 2. Read the CDC page and your state health department’s page. Pick five facts and note where each came from. 3. Write a one-page notice: an action headline, three to five short steps, one phone number or website for questions, and your sources with the date. 4. Check the reading level with a free online readability checker and simplify until it is about eighth grade or lower. 5. Show it to one person and ask what they would do after reading it. Keep the page and their answer. Give no medical advice.',
      link: 'https://www.cdc.gov/ticks/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bio102-12',
    title: 'The restoration tech: a native planting plan',
    minutes: 13,
    goals: [
      'Read a site and match plants to its sun and soil',
      'Calculate plant numbers from area and spacing',
      'Present a planting plan with sourcing and care in a short pitch',
    ],
    steps: [
      {
        say: 'Last case: habitat. People trained in ecology restore meadows, plant pollinator strips and rebuild stream banks. Today you plan one planting.',
        board: {
          title: 'BIO 102 · Lesson 12: The restoration tech',
          lines: [
            'The job: turn a bare strip into habitat',
            'Read the site before choosing plants',
            'Natives, sourcing and a count of plants',
            'The result: a plan and a short pitch',
          ],
        },
      },
      { say: 'Your case: a town wants to turn a mown strip by the library, 12 meters by 3, into a pollinator garden. The council wants a plan and a budget.' },
      { say: 'A plan starts with the site, not the plants. A plant that loves wet shade will die in a dry sunny strip, however pretty it looked on the tag.' },
      {
        say: 'Read the site first. You will need these facts.',
        board: {
          title: 'Read the site',
          lines: [
            'Sun: full is 6+ hours; part is 3 to 6; shade is less',
            'Soil: sandy drains fast, clay holds water',
            'Moisture: dry, average or wet; check after rain',
            'What grows there now; any invasive plants?',
            'Slope, foot traffic, mowers, buried utilities',
          ],
        },
      },
      { say: 'Why natives? Many insects depend on particular native plants, and birds feed those insects to their chicks. It feeds the web from Lesson 4.' },
      { say: 'Native depends on where you are. A Texas native is not a Maine native. Use a regional source: a plant database, a state society or extension.' },
      {
        check: {
          ask: 'A plant tag says full sun and dry soil. Which spot suits it?',
          replies: [
            'A shady, damp corner under trees',
            'A soggy ditch bottom',
            'A north-facing wall with little light',
            'A sunny strip that dries out between rains',
          ],
          right: 3,
          why: 'The tag describes the plant’s needs, and the site has to supply them. The other three spots are shade, wet or dark.',
        },
      },
      {
        say: 'Design for the whole year, and for insects as well as eyes.',
        board: {
          title: 'Design the planting',
          lines: [
            'Something in bloom from spring through fall',
            'Mix heights: tall at the back, short at the front',
            'Group plants in drifts of three or more',
            'Include grasses for cover and seed',
            'Leave stems standing over winter for insects',
          ],
        },
      },
      { say: 'Read the mature size on the tag. A plant that looks tiny in a pot will fill in. Do not pack them so tight that they crowd and rot.' },
      { say: 'Buy from a nursery that grows local stock, and never dig plants from the wild. Skip anything on your state’s invasive list, even if a store sells it.' },
      {
        check: {
          ask: 'The nursery sells a pretty plant that is not on your region’s native list. What do you do?',
          replies: [
            'Buy it, since it looks good',
            'Check your state’s invasive list and your native source before deciding',
            'Dig a similar one from the roadside',
            'Plant it, since nurseries only sell safe plants',
          ],
          right: 1,
          why: 'Some garden plants escape and take over wild land, and a nursery sale does not make a plant safe. Check the lists, and stay with natives for habitat.',
        },
      },
      {
        lab: {
          title: 'Matching plants to a site',
          at: 2,
          intro: 'Come to the glasshouse door. Hassan has put out tags from three native plants. Match them to the library strip.',
          steps: [
            {
              do: 'Read tag A',
              see: 'Tag A: a prairie plant. Full sun, dry to average soil, blooms July to September, grows about one meter tall.',
            },
            {
              do: 'Read tags B and C',
              see: 'Tag B: a woodland fern. Shade and moist soil. Tag C: a marsh plant. Full sun, and soil that stays soggy.',
            },
            {
              do: 'Match a plant to the library strip',
              ask: 'The strip gets eight hours of sun and dries between rains. Which tag fits?',
              replies: ['Tag A', 'Tag B', 'Tag C'],
              right: 0,
              why: 'Tag A wants full sun and dry to average soil, exactly what the strip offers. B needs shade, and C needs wet soil.',
            },
            {
              do: 'Check the bloom calendar',
              ask: 'Your draft has plants blooming only in July and August. What is missing?',
              replies: ['Nothing is missing', 'Plants that bloom in spring and fall, so insects have food all season', 'More mowing'],
              right: 1,
              why: 'Pollinators need food from the first warm days to the last. A plan covers every season with a few species each.',
            },
          ],
          record: 'In your own words: which two site facts rule a plant in or out fastest?',
          after: 'Sun and moisture decide most of it. Now we turn the strip into a count of plants and a budget.',
        },
      },
      {
        say: 'Spacing tells you how many plants fit. Plants set 0.5 meter apart each own a patch 0.5 by 0.5 meter.',
        board: {
          title: 'Plant counts',
          lines: [
            'Strip: 12 m × 3 m = 36 m²',
            'Spacing 0.5 m: each plant gets 0.5 × 0.5 = 0.25 m²',
            'Plants = area ÷ area per plant',
            'Cost = plants × price each',
            'Order about 10 percent extra for losses',
          ],
        },
      },
      {
        solve: {
          title: 'How many plants?',
          prompt: 'The strip is 12 m by 3 m. Plants are set 0.5 m apart in both directions, so each takes 0.25 m². How many plants does the strip need?',
          answer: 144,
          unit: 'plants',
          hints: [
            'First find the area of the strip: length × width.',
            '36 m² ÷ 0.25 m² per plant.',
          ],
          solution: 'Area = 12 × 3 = 36 m². Each plant takes 0.5 × 0.5 = 0.25 m². Plants = 36 ÷ 0.25 = 144. At a 10 percent extra, order about 158.',
          after: 'A hundred and forty-four. Multiply by a nursery’s price and you have a budget line.',
        },
      },
      { say: 'Care matters as much as planting. Water well in the first season, weed by hand, and skip pesticides, since they kill the insects you are planting for.' },
      {
        say: 'The result is a plan and a pitch the council can say yes to.',
        board: {
          title: 'Pitch to the council (example)',
          lines: [
            'Site: full sun, dry to average soil, 36 m²',
            '144 plants, 8 native species, bloom April to October',
            'Source: local native nursery; no invasives',
            'Care: water first summer; hand weed; no pesticides',
            'Ask: approve the plan and the plant budget',
          ],
        },
      },
      {
        check: {
          ask: 'A council member says the old mown lawn was cheaper. What is the best honest answer?',
          replies: [
            'Mowing costs nothing',
            'Say planting is always cheaper in the first year',
            'Give a plan with costs, a care schedule, and less mowing later',
            'Avoid the question',
          ],
          right: 2,
          why: 'Honest pitches give costs and benefits with numbers. A planting needs care at first and mowing less after, but do not promise savings you cannot show.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write two sentences you could say to a council member who prefers mowed grass.',
          example: 'This strip would feed bees and butterflies from April to October and need much less mowing once it is established. The plan lists every plant, the cost and the care.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read the site first, for sun, soil, moisture and what grows there, then choose plants whose needs match.',
      'Use regional natives from an ethical nursery, never wild-dug or invasive plants, and cover every season.',
      'Plants needed = area ÷ area per plant, and add about 10 percent for losses.',
      'A good pitch gives the site, the plants, the source, the care and the ask.',
    ],
    words: [
      { term: 'native plant', means: 'a plant that grew naturally in a region before people moved species around' },
      { term: 'invasive species', means: 'a non-native species that spreads and harms the places it enters' },
      { term: 'pollinator', means: 'an animal, like a bee or butterfly, that carries pollen between flowers' },
      { term: 'restoration', means: 'helping a damaged place recover its plants, animals and processes' },
      { term: 'spacing', means: 'the distance between plants when they are planted' },
    ],
    homework: {
      deed: 'Draft a native planting plan for a real spot',
      how: '1. Choose a spot you may plant or at least plan: a window box, a yard bed, or a school or community garden with permission. 2. Note the sun by checking it at morning, noon and afternoon, and the soil as dry, average or wet. 3. Use the Audubon native plants tool: enter your ZIP code and note five species that match your sun and moisture. 4. Make a table: name, height, bloom months, sun, moisture. 5. Compute plants needed from area and spacing. 6. Check each plant against your state’s invasive list. 7. Write a three-sentence pitch to whoever owns the spot. Do not plant anything dug from the wild, and call 811 before any digging. Keep the plan.',
      link: 'https://www.audubon.org/native-plants',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bio102-13',
    title: 'Your project: plan a two-patch plant survey',
    minutes: 13,
    goals: [
      'Turn an idea into a testable question with a prediction',
      'Choose sites and sample spots fairly, by chance',
      'Write a one-page plan with a data sheet, schedule and safety steps',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you carry out one real project, in your own neighborhood, and you keep the result.',
        board: {
          title: 'BIO 102 · Lesson 13: Plan the survey',
          lines: [
            'Your project: two patches, one fair comparison',
            'A question you can answer with counts',
            'Where, how many, how often',
            'Safety and permission',
          ],
        },
      },
      { say: 'Here is the project. You compare the plants in two nearby patches, like a mown lawn edge and an unmown strip, and report which holds more kinds.' },
      { say: 'Choose two patches that differ in one nameable way: mown and unmown, lawn and garden bed, sunny and shady. It must be land you are allowed to use.' },
      {
        say: 'Next, turn the idea into a question you can answer with numbers, and say what you expect before you look.',
        board: {
          title: 'Turn it into a question',
          lines: [
            'Question: do the patches hold different numbers of species?',
            'Prediction: the unmown strip holds more kinds',
            'Measure: plant species in each 1 m² quadrat',
            'Same frame, same season, similar time of day',
            'A prediction can be wrong, and that is fine',
          ],
        },
      },
      { say: 'Writing your prediction first keeps you honest. Afterward it is easy to believe you saw what you hoped for.' },
      {
        check: {
          ask: 'Which of these is a testable question for the survey?',
          replies: [
            'Is the unmown strip prettier?',
            'Does the unmown strip hold more plant species per square meter than the lawn?',
            'Why do plants exist?',
            'Is nature good?',
          ],
          right: 1,
          why: 'It names what you will measure, in which places, and the comparison. The others are opinion or too big to answer with a count.',
        },
      },
      { say: 'Sample size matters. One quadrat tells you almost nothing, because patches vary from spot to spot. Five quadrats per patch is a modest, doable start.' },
      { say: 'Place them by chance, not by eye. Number a grid over the patch and roll a die or use a random-number app. Picking interesting spots biases the result.' },
      {
        lab: {
          title: 'Choosing quadrat spots by chance',
          at: 0,
          intro: 'Come to the demonstration table. A grid of 25 squares lies on the cloth as a model patch. Let us choose five squares without bias.',
          steps: [
            {
              do: 'Look over the grid',
              see: 'Twenty-five squares in five rows. A few near one corner have bright flower cards on them. Lucia admits those are the ones she would pick first.',
            },
            {
              do: 'Pick five squares by eye, the richest-looking ones',
              ask: 'You chose the squares with the most flower cards. What is wrong with that sample?',
              replies: ['Nothing, rich squares are better', 'It leans toward the richest spots, so the patch looks richer than it is', 'Five squares is too few to pick'],
              right: 1,
              why: 'Choosing by eye builds your expectation into the data. The patch will look richer than it is, and your comparison will be unfair.',
            },
            {
              do: 'Roll the die twice for a row and a column',
              see: 'Rolls 3 and 5 give row 3, column 5. Rolls 1 and 2 give row 1, column 2. A 6 means roll again. Three more rolls fill your five squares.',
            },
            {
              do: 'Count flower cards in the five chance squares',
              see: 'Two of the squares hold flowers, and three hold none. Chance gives a mix, which is just what the real patch is like.',
            },
            {
              do: 'Roll again for a second set of five squares',
              ask: 'The second set gives a different count. What does that tell you?',
              replies: ['The method is broken', 'Samples vary, so more quadrats and a record of the spread help', 'Random sets are always wrong'],
              right: 1,
              why: 'Every sample wobbles a little. That is why you take several quadrats and report the range, not just one number.',
            },
          ],
          record: 'In your own words: how will you choose your own quadrat spots by chance?',
          after: 'Chance does the choosing, and you do the counting. That keeps your comparison fair.',
        },
      },
      {
        say: 'Your plan fits on one page. Here is the shape.',
        board: {
          title: 'Your plan on one page',
          lines: [
            'Question and prediction',
            'Two sites, with permission',
            'Method: 5 quadrats each, 1 m², spots chosen by chance',
            'Data sheet: date, site, quadrat, species, % cover',
            'Schedule: two visits at the same time of day',
          ],
        },
      },
      { say: 'Control what you can: same frame, same time of day, similar weather. Then write down what still differs, like shade, soil and mowing history.' },
      { say: 'Tools are free. A phone for photos, the Seek or iNaturalist app for naming, a spreadsheet for the data, and a tape measure for the frame.' },
      {
        say: 'Safety and permission come before the first quadrat.',
        board: {
          title: 'Before you go',
          lines: [
            'Permission from whoever owns or manages the land',
            'Long pants; check for ticks afterward',
            'Learn poison ivy; do not handle unknown plants bare-handed',
            'Tell someone where you are; bring water',
            'Look and photograph: do not dig or pick',
          ],
        },
      },
      {
        check: {
          ask: 'Your unmown strip is under trees, and the lawn is in full sun. What do you do?',
          replies: [
            'Ignore it',
            'Delete the question',
            'Move the lawn quadrats into the shade',
            'Choose patches with similar sun if you can, and note any difference in the plan',
          ],
          right: 3,
          why: 'Shade changes what grows, so it can hide or fake the effect you are testing. Match patches where possible, and record what you cannot match.',
        },
      },
      {
        solve: {
          title: 'How much of the patch do you sample?',
          prompt: 'A patch is 8 m by 5 m. You will sample five quadrats of 1 m² each. What percent of the patch will your quadrats cover?',
          answer: 12.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Find the area of the patch: 8 × 5. Then the area you sample: 5 × 1.',
            'The sampled area is 5 m² out of 40 m². Divide 5 by 40.',
          ],
          solution: 'Patch area: 8 × 5 = 40 m². Sampled: 5 × 1 = 5 m². 5 ÷ 40 = 0.125, or 12.5 percent. A small share, so a fair spread of spots matters.',
          after: 'About one eighth. That is a typical share in real surveys, and chance placement is what makes it a fair eighth.',
        },
      },
      { say: 'Keep it small enough to finish. If a visit would take over two hours, cut the plan down. A finished small project beats an abandoned big one.' },
      {
        note: {
          prompt: 'In your own words: write your question and your prediction in two sentences, and name your two patches.',
          example: 'Do plants in the unmown strip behind the garage include more species per square meter than the mown lawn beside it? I predict the unmown strip does.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A testable question names what you will measure and where; write a prediction before you look.',
      'Choose quadrat spots by chance, because picking by eye builds your hopes into the data.',
      'Control what you can, and write down what still differs between the patches.',
      'A one-page plan holds the question, sites, method, data sheet, schedule and safety steps.',
    ],
    words: [
      { term: 'hypothesis', means: 'a testable explanation or prediction that data can support or contradict' },
      { term: 'sample size', means: 'how many samples, such as quadrats, you take' },
      { term: 'random sample', means: 'samples chosen by chance rather than by judgment' },
      { term: 'bias', means: 'a built-in tilt that pushes results in one direction' },
    ],
    homework: {
      deed: 'Write your one-page survey plan',
      how: '1. Choose two nearby patches you may use and get permission from whoever manages each. 2. Write your question and prediction. 3. Number a grid over each patch and choose five quadrat spots each by die roll or a random-number app. 4. Build the data sheet in Sheets or Excel: date, site, quadrat, species, percent cover. 5. Make a 1 m square frame from sticks or string. 6. List the dates and times of two visits, and your safety steps. Put it all on one page. Keep it: it is your project’s first piece.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bio102-14',
    title: 'Your project: carry out the survey',
    minutes: 12,
    goals: [
      'Follow a steady routine at each quadrat',
      'Take photos and notes that make identifications possible',
      'Record and enter data the same day, and handle problems honestly',
    ],
    steps: [
      {
        say: 'This lesson is about the doing. Good field work is mostly habit: the same method each time, notes as you go, data entered the same day.',
        board: {
          title: 'BIO 102 · Lesson 14: In the field',
          lines: [
            'Collect fairly and write it down at once',
            'Name what you can; mark what you cannot',
            'Photos that make an ID possible',
            'Enter the data the same day',
          ],
        },
      },
      { say: 'On site, lay your frame exactly where chance picked it. If it is a path or a rock, record it as bare and keep it. Do not slide it somewhere nicer.' },
      {
        say: 'Do the same five steps at every quadrat.',
        board: {
          title: 'At each quadrat',
          lines: [
            '1. Frame down; write the quadrat number',
            '2. List every plant species you can see',
            '3. Estimate percent cover for each, and for bare ground',
            '4. Photo of the frame from above, with its label',
            '5. Photo each unknown: whole plant and leaf',
          ],
        },
      },
      { say: 'To estimate cover, split the frame into a grid of 25 squares with string. Each square is 4 percent. Count squares, and you have a repeatable number.' },
      {
        check: {
          ask: 'Your chance pick lands on a patch of bare dirt. What do you do?',
          replies: [
            'Record the quadrat as mostly bare, and keep it',
            'Slide the frame to the nearest plants',
            'Skip it and pick again',
            'Leave a blank row',
          ],
          right: 0,
          why: 'A bare spot is part of the patch, and leaving it out would overstate how rich the patch is. Bare ground is data.',
        },
      },
      { say: 'Work calmly. A careful quadrat takes ten or fifteen minutes. Rushing is how species get missed.' },
      { say: 'Use the app, but check it. An app suggests a name. Compare the leaf with the key or a field guide before you write it down, and mark how sure you are.' },
      {
        say: 'A photo can settle an identification, or leave it hopeless. Here is what makes the difference.',
        board: {
          title: 'A usable ID photo',
          lines: [
            'The whole plant, from the side',
            'One leaf, top and underside, with a coin for scale',
            'Flowers or fruit, if present',
            'The stem, to show how leaves attach',
            'Date and place on the observation',
          ],
        },
      },
      {
        lab: {
          title: 'Photos and cover at the practice bench',
          at: 2,
          intro: 'Come to the glasshouse door. Hassan has a practice quadrat set up on the bench, with an unknown plant in it. Work it as you will in the field.',
          steps: [
            {
              do: 'Lay the frame and count squares',
              ask: 'Clover fills 9 of the 25 squares. What is its percent cover?',
              replies: ['9 percent', '36 percent', '25 percent'],
              right: 1,
              why: 'Each square is 4 percent, and 9 × 4 = 36. Counting squares beats a guess.',
            },
            {
              do: 'Photograph the unknown plant',
              ask: 'Which set of photos lets a stranger name the plant?',
              replies: ['One blurry photo of the whole frame', 'Whole plant, leaf both sides with a coin, and the stem', 'A close-up of one petal'],
              right: 1,
              why: 'Identification depends on leaf shape, how leaves attach, and overall form. One photo of one part is rarely enough.',
            },
            {
              do: 'Label the unknown',
              see: 'You write “unknown sp. 1” on the sheet for quadrat 1, note its cover of 4 percent, and write the photo numbers beside it.',
            },
            {
              do: 'Review the sheet before leaving',
              ask: 'You notice you left out the date. When do you fix it?',
              replies: ['Next week, from memory', 'Right now, while you remember', 'Never; dates do not matter'],
              right: 1,
              why: 'Small gaps are easy to fix on the spot and impossible later. Check every row before you leave the site.',
            },
          ],
          record: 'In your own words: what are the first and last things you will do at each quadrat?',
          after: 'Same steps, every time. That habit is what makes field data trustworthy.',
        },
      },
      {
        say: 'Field safety is part of the method. Your data is not worth a bad day.',
        board: {
          title: 'Field safety',
          lines: [
            'Check for ticks when you get home, scalp included',
            'Sunscreen, water and a hat in the heat',
            'Stop in lightning or extreme heat',
            'Stay on land where you have permission',
            'Do not touch plants you cannot name',
          ],
        },
      },
      { say: 'Enter your data the same day, while you can read your handwriting and remember what you meant. A smudge is easy to fix tonight and hopeless next week.' },
      {
        check: {
          ask: 'Why enter the data into the spreadsheet the same day?',
          replies: [
            'Spreadsheets close at night',
            'You can still fix unclear notes while you remember what you meant',
            'It is a rule of Excel',
            'Photos expire after a day',
          ],
          right: 1,
          why: 'Memory fades fast. Entering the same day turns half-remembered notes into clean data, and lets you spot gaps while a second visit is still possible.',
        },
      },
      { say: 'Two visits beat one. Plants change with season and time of day, so a repeat shows how steady your picture is. If you do one, say so in the report.' },
      {
        solve: {
          title: 'Percent cover from a grid',
          prompt: 'In one quadrat split into 25 equal squares, grass fills 14 squares. What is the grass’s percent cover?',
          answer: 56,
          unit: '%',
          hints: [
            'Each of the 25 squares is 100 ÷ 25 = 4 percent.',
            '14 squares × 4 percent = ?',
          ],
          solution: 'Each square is 4 percent, since 100 ÷ 25 = 4. Fourteen squares cover 14 × 4 = 56 percent. The same is 14 ÷ 25 = 0.56.',
          after: 'Fifty-six percent. Remember, plants can overlap, so the covers of all species may add to more than 100.',
        },
      },
      { say: 'Typical field errors: counting a plant twice, skipping bare quadrats, moving the frame to a nicer spot, and copying notes wrong later.' },
      { say: 'If a visit goes wrong, because of rain or a locked gate, reschedule. A missing visit is a fact. Made-up numbers would end the project.' },
      {
        check: {
          ask: 'Rain cuts your visit short after 3 of the 5 quadrats in the second patch. What do you do?',
          replies: [
            'Copy the first three to fill in the rest',
            'Guess the last two from the others',
            'Return soon to do the last two, or report that only three were done',
            'Throw out the whole patch',
          ],
          right: 2,
          why: 'Real data, even if short, is honest data. Finish later, or say plainly that you sampled three. Never fill in numbers you did not collect.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe the routine you will follow at each quadrat, in the order you will do it.',
          example: 'Frame down, number it, list the plants, estimate cover with the grid, photograph the frame and unknowns, then check the sheet before I move.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Use the same five steps at every quadrat, and keep the frame where chance put it, bare or not.',
      'Cover from a 25-square grid: each square is 4 percent, so count squares.',
      'Photograph the whole plant, the leaf on both sides and the stem, and mark unknowns honestly.',
      'Enter data the same day, and report short or missing visits as they were, never invented.',
    ],
    words: [
      { term: 'field notes', means: 'the records you write or type while observing, kept in the order you made them' },
      { term: 'bare ground', means: 'soil, stone or pavement in a quadrat with no plant cover' },
      { term: 'observation', means: 'one recorded sighting, with a name, a date, a place and ideally a photo' },
      { term: 'repeat visit', means: 'a second survey of the same sites, to see how steady the result is' },
    ],
    homework: {
      deed: 'Survey both patches and enter the data',
      how: '1. Go to patch 1 with permission, with your frame, sheet, phone and tape. 2. At each of your five chance spots follow the five steps: number, list species, estimate cover with a 25-square grid, photo the frame, photo each unknown. 3. Repeat at patch 2, at about the same time of day. 4. Enter every row in your spreadsheet the same day. 5. If you upload photos to iNaturalist, know that it shows where each was taken: obscure the location, or skip uploading for private land and near your home. A second visit a week later, in the same way, makes your result steadier; enter it as its own rows. Check for ticks afterward. Do not dig or pick. Keep your sheet and photos.',
      link: 'https://www.inaturalist.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bio102-15',
    title: 'Your project: check and improve your results',
    minutes: 13,
    goals: [
      'Clean a data sheet and find mistakes before trusting it',
      'Summarize each patch with total species, mean per quadrat and range',
      'Say honestly what the comparison does and does not show',
    ],
    steps: [
      {
        say: 'Data you have not checked is not a result yet. Today you hunt for mistakes, summarize, and decide how far you can trust what you see.',
        board: {
          title: 'BIO 102 · Lesson 15: Check your work',
          lines: [
            'Clean the data before you trust it',
            'Summaries: richness, mean, range, frequency',
            'Is the difference real, or just noise?',
            'What would make the project better',
          ],
        },
      },
      {
        say: 'Start with a data check. Professionals do this every time, and it takes ten minutes.',
        board: {
          title: 'A data check',
          lines: [
            'Typos: “clover” and “Clover ” count as one species',
            'Impossible values: 140 percent for a single plant',
            'Blank cells: bare quadrats or forgotten rows?',
            'Unknowns: ask identifiers on iNaturalist for help',
            'Totals: do the counts match your sheet?',
          ],
        },
      },
      { say: 'A spreadsheet tip: sort the species column, and typos sit side by side. A COUNTIF formula can count how many quadrats each species appears in.' },
      {
        say: 'Then summarize each patch the same way.',
        board: {
          title: 'Numbers for each patch',
          lines: [
            'Total species found in the patch',
            'Mean species per quadrat',
            'Range: lowest and highest quadrat',
            'Frequency of each species (share of quadrats)',
            'Example: 3, 4, 3, 5, 4 → mean 3.8, range 3 to 5',
          ],
        },
      },
      {
        check: {
          ask: 'A patch’s five quadrats held 6, 8, 7, 6 and 8 species. What is the mean per quadrat?',
          replies: ['6.5', '7', '7.5', '35'],
          right: 1,
          why: 'The counts sum to 35, and 35 ÷ 5 = 7. The range, 6 to 8, goes beside it so a reader sees the spread.',
        },
      },
      { say: 'Now the big question: do the patches really differ? Without statistics you can still look at the spread of the quadrats.' },
      { say: 'If the ranges do not overlap, the difference is likely real. If they overlap a lot, you cannot tell.' },
      {
        lab: {
          title: 'Judging the evidence',
          at: 0,
          intro: 'Come to the demonstration table. Lucia has laid out species counts from two pairs of patches on cards. Decide what you can say about each.',
          steps: [
            {
              do: 'Read pair 1',
              see: 'Patch A quadrats: 3, 4, 3, 5, 4. Patch B quadrats: 7, 6, 8, 6, 7. The lowest B quadrat is higher than the highest A quadrat.',
            },
            {
              do: 'Judge pair 1',
              ask: 'What can you say about pair 1?',
              replies: ['B holds more species per quadrat, and the gap is clear', 'Nothing at all', 'A holds more species'],
              right: 0,
              why: 'Every B quadrat beat every A quadrat, so the gap is not a fluke of which spots you picked. You can say B is richer in this sample, and still name limits.',
            },
            {
              do: 'Read pair 2',
              see: 'Patch C: 4, 7, 3, 6, 5. Patch D: 5, 6, 4, 7, 6. The ranges overlap almost completely, and the means are 5.0 for C and 5.6 for D.',
            },
            {
              do: 'Judge pair 2',
              ask: 'What can you say about pair 2?',
              replies: ['D is richer, since 5.6 beats 5.0', 'The ranges overlap a lot, so this sample cannot show a difference', 'C is richer'],
              right: 1,
              why: 'The quadrats within each patch vary as much as the patches differ from each other. A gap of 0.6 could easily come from chance.',
            },
            {
              do: 'Add five more quadrats to each of C and D',
              see: 'New C counts: 5, 4, 6, 5, 5. New D counts: 6, 5, 7, 6, 5. With ten each, C averages 5.0 and D 5.7. The gap is still small, but the averages are steadier.',
            },
          ],
          record: 'In your own words: what makes a difference between two patches believable?',
          after: 'More quadrats steady an average but cannot make a small gap big. Judge by the spread and be honest about it.',
        },
      },
      { say: 'Statistics can turn “likely” into a number; you will meet them later. For now use plain words: “suggests”, “is consistent with”, not “proves”.' },
      {
        check: {
          ask: 'Two patches’ quadrat counts overlap heavily. Which sentence is honest?',
          replies: [
            'Patch D is richer',
            'Patch C is richer',
            'This sample does not show a clear difference between the patches',
            'The patches are identical',
          ],
          right: 2,
          why: 'Overlap means the spread inside a patch is as big as the gap between patches. “No clear difference in this sample” is true. “Identical” goes too far.',
        },
      },
      { say: 'More quadrats help, but only so far. They steady your averages and cannot turn a small gap into a big one.' },
      { say: 'Also ask what else differs besides mowing. Shade, soil, slope and mowing history all muddy the comparison. Name them in your report as limits.' },
      { say: 'A chart helps. A bar chart of the mean per patch, with a dot for each quadrat, shows the averages and the spread together. Start the axis at zero.' },
      {
        solve: {
          title: 'The gap between patches',
          prompt: 'Patch A quadrats held 3, 4, 3, 5 and 4 species. Patch B held 7, 6, 8, 6 and 7. What is the difference between the mean of B and the mean of A, in species per quadrat?',
          answer: 3,
          tolerance: 0.05,
          unit: 'species',
          hints: [
            'Find each mean: add the five counts, then divide by 5.',
            'A: 19 ÷ 5 = 3.8. B: 34 ÷ 5 = 6.8. Subtract.',
          ],
          solution: 'A sums to 19, so its mean is 3.8. B sums to 34, so its mean is 6.8. The difference is 6.8 − 3.8 = 3.0 species per quadrat.',
          after: 'Three species per quadrat, and the ranges do not overlap. A gap like that is worth reporting.',
        },
      },
      {
        say: 'Now improve the project. Pick the one change that would most strengthen your claim, and do it.',
        board: {
          title: 'Improve, in order of value',
          lines: [
            'Fix errors and unknowns first',
            'Add a second visit if you only have one',
            'Add quadrats if the ranges overlap',
            'Record shade and soil for each patch',
            'Never drop data you dislike',
          ],
        },
      },
      { say: 'If your data surprised you, that is good news, because it means your prediction could have been wrong. Surprise is where learning happens.' },
      {
        check: {
          ask: 'One quadrat has 12 species, far above the others, which held 4 to 6. What do you do?',
          replies: [
            'Delete it, since it looks wrong',
            'Recheck it for errors; if it is real, keep it and report it',
            'Move it to the other patch',
            'Quietly average it away',
          ],
          right: 1,
          why: 'An outlier may be a typo or a real hot spot. Check first. Dropping data because it is inconvenient is the way a project goes wrong.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does heavy overlap between two patches’ quadrat counts stop you from saying one patch has more species?',
          look: ['overlap', 'spread', 'chance', 'quadrats', 'sample'],
          model: 'If the quadrats inside each patch vary as much as the patches differ, the gap could come from which spots I happened to sample. So I can only say this sample shows no clear difference.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check data for typos, impossible values, blanks and unknowns before you trust it.',
      'Summarize each patch with total species, mean per quadrat and range.',
      'If the ranges do not overlap the gap is likely real; if they overlap heavily, say no clear difference.',
      'Improve by fixing errors first, then adding a visit or quadrats; never drop data you dislike.',
    ],
    words: [
      { term: 'mean', means: 'the average: the sum of the values divided by how many there are' },
      { term: 'range', means: 'the span from the lowest value to the highest' },
      { term: 'outlier', means: 'a value far from the others, to be checked and not simply deleted' },
      { term: 'limitation', means: 'a weakness in a study that a reader should know about' },
    ],
    homework: {
      deed: 'Clean, summarize and chart your survey results',
      how: '1. Open your sheet. Sort by species and fix typos, blanks and impossible values. Note every change you made. 2. Ask for help on iNaturalist with any unknown you photographed, or leave it as unknown. 3. For each patch compute total species, mean species per quadrat and the range. 4. Make a chart of the mean per patch with the axis starting at zero. 5. Write three sentences saying whether the ranges overlap and what you can honestly claim. 6. Pick one improvement, such as a second visit or more quadrats, and note when you will do it. Keep the sheet and chart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bio102-16',
    title: 'Your project: finish, show it and name it',
    minutes: 13,
    goals: [
      'Write a one-page report that states findings and limits plainly',
      'Describe the project on a résumé and in an interview, honestly',
      'Share the work and pick what to learn next',
    ],
    steps: [
      {
        say: 'A project is finished when someone else can understand it. Today you turn your numbers into one page, and then into three ways of talking about it.',
        board: {
          title: 'BIO 102 · Lesson 16: Finish and show it',
          lines: [
            'A one-page report anyone can read',
            'Say what you found, and how sure you are',
            'A résumé line, a portfolio, an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'First the report. One page is enough, and one page is what people read.',
        board: {
          title: 'One-page report',
          lines: [
            'A title that says the question',
            'Question and prediction, in two sentences',
            'Method: sites, quadrats, dates, tools',
            'Results: one table or chart, and a plain sentence',
            'Limits and next step; credit your sources',
          ],
        },
      },
      { say: 'Lead with the answer. A reader who stops after the first paragraph should still know what you found.' },
      { say: 'Match your words to your evidence. “The unmown strip held more species per quadrat in this sample” is true. “Unmown strips are better” is untested.' },
      {
        check: {
          ask: 'Which sentence best fits a result from two visits and ten quadrats?',
          replies: [
            'Unmown land is always richer',
            'Mowing destroys biodiversity',
            'Nothing can be said',
            'The unmown strip held more species per quadrat on both visits in this sample',
          ],
          right: 3,
          why: 'It says what was measured, where, and that it applies to this sample. The others claim far more than ten quadrats can show, or give up too soon.',
        },
      },
      { say: 'Show your numbers fairly. A chart should start its axis at zero and label what it measures. A cut-off axis makes small differences look huge.' },
      {
        say: 'Now the résumé. Say what you did, with numbers, and claim nothing you did not do.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Designed and ran a field survey of plant diversity',
            'Sampled 10 quadrats in two habitats on two dates',
            'Named species with keys and iNaturalist; kept data in Sheets',
            'Reported results and limits in a one-page summary',
            'Only claim what you really did',
          ],
        },
      },
      { say: 'Where does it go? A line under Projects on your résumé, the report in a portfolio folder, and your iNaturalist observations as proof of the fieldwork.' },
      { say: 'Ask permission before sharing a private site’s exact location. iNaturalist can hide exact coordinates, and scientists often blur sensitive spots.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: [
            'Expert botanist who studied ecosystems',
            'Surveyed plant diversity in two habitats with 1 m² quadrats and wrote a one-page report',
            'Saved nature in my town',
            'Studied biology',
          ],
          right: 1,
          why: 'It says what you did, how, and what came out of it, and every word is true. The others inflate, boast or say nothing.',
        },
      },
      {
        say: 'Then the interview. You get about a minute, so use four beats.',
        board: {
          title: 'Say it in an interview',
          lines: [
            'Question: what you wanted to know and why',
            'Action: how you sampled and kept records',
            'Result: the number, and its limits',
            'Lesson: one thing you would change',
            'Keep it to about a minute',
          ],
        },
      },
      { say: 'Interviewers like “what I would change”. If you say “I would add a second season”, you sound like someone who understands sampling.' },
      {
        solve: {
          title: 'Percent more species',
          prompt: 'Patch A had 8 species in total across its quadrats, and patch B had 14. B has what percent more species than A?',
          answer: 75,
          unit: '%',
          hints: [
            'Percent more = (difference ÷ the starting value) × 100. Which patch is the base?',
            'Difference = 14 − 8 = 6. Divide 6 by 8, the patch you compare against.',
          ],
          solution: 'The difference is 14 − 8 = 6. Compared with patch A: 6 ÷ 8 = 0.75, so B has 75 percent more species than A. Do not divide by 14.',
          after: 'Seventy-five percent more. Always say which patch you are comparing against, or the number is ambiguous.',
        },
      },
      { say: 'Then share the data. iNaturalist uploads help real scientists, and a landowner or park manager will like a copy of your species list.' },
      {
        say: 'What next? You now have a real project to build on.',
        board: {
          title: 'Where to go from here',
          lines: [
            'BIO 304: ecology and field biology, with real study design',
            'ENVS 101: how air, water and living things work together',
            'BIO 202: microbes, infection and resistance',
            'Join a citizen science count, like the Great Backyard Bird Count',
            'Volunteer with a park, nature center or land trust',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what you would change about the survey. Which is the best answer?',
          replies: [
            'Nothing, it was perfect',
            'Hide the weaker results',
            'Skip identification and just count',
            'Survey in a second season with more quadrats, since two visits cannot show seasonal change',
          ],
          right: 3,
          why: 'It names a real limit of your design and how to fix it. That shows you understand sampling, which is what the question is testing.',
        },
      },
      {
        note: {
          prompt: 'Write your 60-second interview answer for this project in your own words, using the four beats: question, action, result, lesson.',
          example: 'I wanted to know whether mowing changes how many plants grow. I sampled ten quadrats in two patches. The unmown strip held about three more species per quadrat. I would add a second season.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page report leads with the answer, shows one table or chart, and states its limits.',
      'Match your words to your evidence: say “in this sample”, never “always”.',
      'A résumé line gives what you did, how and the result, and claims nothing untrue.',
      'Share your data with permission, and grow from here with BIO 304, ENVS 101 and citizen science.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your finished work that you can show to others' },
      { term: 'citizen science', means: 'research in which volunteers collect data, such as bird or plant counts' },
      { term: 'findings', means: 'what a study actually shows, stated in plain words' },
      { term: 'credit', means: 'naming the sources and tools you used' },
    ],
    homework: {
      deed: 'Finish the report, write a résumé line, and share it',
      how: '1. Write your one-page report: a title that asks the question, question and prediction, method, one chart or table, a plain sentence of findings, limits, next step and sources. 2. Check every claim against your data and soften any that goes too far. 3. Write one résumé line that says what you did, with numbers. 4. Write your 60-second interview answer and say it aloud once. 5. Share the report with one person, such as a friend, a teacher or the landowner, and ask what was unclear. 6. Put the report, sheet and chart in one folder named for the project. Keep it.',
      link: 'https://www.inaturalist.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which statement about evolution is correct?',
    replies: [
      'Individuals change their traits to fit the environment, and pass them on',
      'Populations change over generations as some heritable traits become more common',
      'Evolution always makes organisms more complex',
      'Evolution is only a guess about the past',
    ],
    right: 1,
    why: 'Evolution is change in the heritable traits of a population over generations. An individual cannot rewrite its genes, and evolution has no direction toward complexity.',
  },
  {
    ask: 'A field has 300 green and 100 brown insects. Birds spot green ones better, and 20% of the green survive and 60% of the brown. What percent of survivors are green?',
    replies: ['50%', '75%', '25%', '20%'],
    right: 0,
    why: 'Green survivors 300 × 0.20 = 60. Brown survivors 100 × 0.60 = 60. So green are 60 of 120, which is 50%. They began at 75%, so selection has cut them sharply.',
  },
  {
    ask: 'Which is the best evidence that a bat wing and a human arm come from a common ancestor?',
    replies: ['Both can move', 'Both have the same pattern of bones, in the same order', 'Both are covered in skin', 'Both live on land'],
    right: 1,
    why: 'The same arrangement of bones, reshaped for different jobs, points to a shared ancestral limb. Moving, skin and habitat are shared by unrelated animals.',
  },
  {
    ask: 'A microbe has no nucleus and lives in a hot spring at near-boiling temperature. Which domains could it belong to?',
    replies: ['Bacteria or Archaea', 'Eukarya only', 'Plants', 'Fungi'],
    right: 0,
    why: 'No nucleus means prokaryote, and both Bacteria and Archaea are prokaryotes. Many Archaea live in extreme heat, but some Bacteria do too. Eukarya have nuclei.',
  },
  {
    ask: 'A plant has true roots and stems and makes seeds, but its seeds sit on the scales of woody cones. Which group is it?',
    replies: ['Flowering plant', 'Fern', 'Moss', 'Conifer'],
    right: 3,
    why: 'Seeds in cones with no flowers or fruit mark a conifer, a gymnosperm. Flowering plants enclose seeds in fruit; ferns and mosses make spores.',
  },
  {
    ask: 'A bacterium divides every 30 minutes. Starting from 1 cell, how many cells are there after 4 hours, with food unlimited?',
    replies: ['8', '48', '256', '1,024'],
    right: 2,
    why: 'Four hours is 240 minutes, which is 8 doublings of 30 minutes each. 2⁸ = 256 cells.',
  },
  {
    ask: 'A cube-shaped cell doubles its side from 2 µm to 4 µm. What happens to its surface area to volume ratio?',
    replies: ['It doubles', 'It stays the same', 'It falls to a quarter', 'It falls to half'],
    right: 3,
    why: 'The ratio is 6 ÷ side. At 2 µm it is 3, at 4 µm it is 1.5, so it halves. A bigger cell has less surface for each bit of volume, which limits how large cells grow.',
  },
  {
    ask: 'Which tissue carries sugar made in a leaf to the roots of a plant?',
    replies: ['Xylem', 'Epidermis', 'Phloem', 'Palisade layer'],
    right: 2,
    why: 'Phloem carries sugar around the plant. Xylem carries water and minerals upward, the epidermis is the protective skin, and the palisade layer is where light is captured.',
  },
  {
    ask: 'Clownfish live among the stinging tentacles of a sea anemone and are protected from predators. The anemone is cleaned and fed scraps. What is this interaction?',
    replies: ['Competition', 'Parasitism', 'Predation', 'Mutualism'],
    right: 3,
    why: 'Both partners gain, protection for the fish and cleaning and food for the anemone. That is mutualism. In parasitism and predation one side loses, and in competition both do.',
  },
  {
    ask: 'A lake’s algae capture 50,000 kJ. A fish eats the zooplankton that ate the algae, and a bird eats the fish. About how much energy reaches the bird?',
    replies: ['5,000 kJ', '500 kJ', '50 kJ', '5 kJ'],
    right: 2,
    why: 'Algae are the producers. The steps up are zooplankton, fish, bird: three steps, each keeping about 10%. So 50,000 × 0.1 × 0.1 × 0.1 = 50 kJ.',
  },
  {
    ask: 'A tree is written (A, (B, (C, D))). Which statement is correct?',
    replies: [
      'A and B are the closest relatives',
      'D is more primitive than A',
      'C and D share the newest common ancestor',
      'The tree is a timeline running left to right',
    ],
    right: 2,
    why: 'C and D sit in the innermost box, so their common ancestor is the newest. Position on the page and “primitive” mean nothing; only the forks tell relationship.',
  },
  {
    ask: 'A field has 10,000 pests, 1% resistant. A spray kills 95% of the susceptible and none of the resistant. About what percent of the survivors are resistant?',
    replies: ['About 17%', 'About 5%', 'About 50%', 'About 1%'],
    right: 0,
    why: 'Resistant: 100. Susceptible: 9,900, and 5% survive, which is 495. Survivors: 595. 100 ÷ 595 is about 17 percent. One spray lifted resistance from 1 percent to 17.',
  },
  {
    ask: 'You mark 30 fish. Later you net 40 fish, and 6 are marked. Using N = M × C ÷ R, about how many fish are there?',
    replies: ['45', '72', '120', '200'],
    right: 3,
    why: 'N = 30 × 40 ÷ 6 = 1,200 ÷ 6 = 200. Marked fish were 6 of 40, or 15 percent of the net, so the 30 you marked are about 15 percent of all fish: 30 ÷ 0.15 = 200.',
  },
  {
    ask: 'While using a key you reach a choice where neither option fits your plant. What is the best action?',
    replies: [
      'Pick the closer option and move on',
      'Record it as unknown with photos, and check a fuller key',
      'Discard the specimen',
      'Pick the option that gives a name you know',
    ],
    right: 1,
    why: 'Forcing a name puts a wrong record in your data. “Unknown” with photos can be solved later by you or by someone else.',
  },
  {
    ask: 'A plant appears in 4 of your 20 quadrats and covers half of one of them. What is its frequency?',
    replies: ['4%', '10%', '20%', '50%'],
    right: 2,
    why: 'Frequency is the share of quadrats where the plant appears: 4 ÷ 20 = 20 percent. How much it covers is a different measure, percent cover.',
  },
  {
    ask: 'You find aphids on a crop. What should an integrated pest management plan do first?',
    replies: [
      'Identify and count them, then compare the count to the action threshold',
      'Spray the strongest product available',
      'Spray every week to be safe',
      'Pull up the plants',
    ],
    right: 0,
    why: 'IPM starts with identifying and monitoring, then a threshold. Chemicals come last, which slows resistance and protects natural enemies.',
  },
  {
    ask: 'A survey finds that 20 of 100 ticks carry a germ. A friend says anyone bitten has a 20 percent chance of getting sick. What is the best reply?',
    replies: [
      'Correct, the number is the same',
      'It means 1 in 5 bites causes disease',
      'The number means nothing',
      'It counts ticks tested; getting sick needs a bite and enough time attached',
    ],
    right: 3,
    why: 'The 20 percent describes ticks in the survey. Illness depends on being bitten and on how long a tick stays on, and most bites cause no disease.',
  },
  {
    ask: 'A site gets 3 hours of sun and stays damp, but a planting plan lists plants that need full sun and dry soil. What is wrong with the plan?',
    replies: [
      'Nothing is wrong',
      'The plants’ needs do not match what the site offers',
      'Native plants never need sun',
      'It has too many species',
    ],
    right: 1,
    why: 'A plan starts from the site. Plants needing full sun and dry soil will struggle in damp part shade, however good they look on a tag.',
  },
  {
    ask: 'In a survey, patch A’s quadrats held 3, 4, 3, 5, 4 species and patch B’s held 7, 6, 8, 6, 7. Which is the fairest statement?',
    replies: [
      'B held more species per quadrat in this sample, and the ranges do not overlap',
      'Mowing caused the difference',
      'Nothing can be said',
      'A is richer',
    ],
    right: 0,
    why: 'Every B quadrat beat every A quadrat. That supports a clear gap in this sample, but not a cause, since shade and soil were not measured.',
  },
  {
    ask: 'Patch A had 10 species and patch B had 15. B has what percent more species than A?',
    replies: ['5%', '33%', '50%', '150%'],
    right: 2,
    why: 'The difference is 5, and compared with A it is 5 ÷ 10 = 0.50, so B has 50 percent more. Divide by the patch you compare against, which is A.',
  },
];
