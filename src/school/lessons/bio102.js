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
          intro: 'Come over to the glasshouse door. Hassan has labelled plants on the bench. Help him sort them into their groups.',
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
];
