// BIO 302 — Evolution. Professor Bram Haverkamp, the Compass Room (the Hall of
// Natural Sciences). Natural selection and population genetics (allele
// frequencies, Hardy-Weinberg, fitness), drift, gene flow and adaptation,
// speciation and the history of life, and phylogenetics: reading the tree of
// life. Its stations: 0 the demonstration table (selection on a cloth; the
// character cards of a tree), 1 the stream table (a river splits a
// population), 2 the sample shelf (Marisol's seed bags: drift). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio302-1',
    title: 'Natural selection and population genetics',
    minutes: 14,
    goals: [
      'Explain natural selection from variation, heredity and unequal reproduction',
      'Calculate allele and genotype frequencies with Hardy-Weinberg',
      'Predict how an allele frequency changes when one type has higher fitness',
    ],
    steps: [
      {
        say: "Welcome to the Compass Room. I'm Professor Haverkamp. Boots by the door, please. Evolution is the idea that ties all of biology together.",
        board: {
          title: 'BIO 302 · Lesson 1: Selection and populations',
          lines: [
            'Natural selection: three ingredients',
            'Populations evolve, individuals do not',
            'Allele frequencies and the Hardy-Weinberg baseline',
            'Fitness: how selection changes the numbers',
          ],
        },
      },
      { say: 'I counted salmon for years. Every river had its own run, tuned to its own water. That is evolution you can stand in up to your knees.' },
      { say: 'Darwin and Wallace announced the idea together in 1858. Darwin published his book in 1859. The idea is simple. The consequences are not.' },
      {
        say: 'Natural selection happens whenever three things are true at once. No design, no goal, no one in charge. Just these three.',
        board: {
          title: 'Natural selection needs three things',
          lines: [
            '1. Variation: individuals differ in a trait',
            '2. Heredity: the trait is passed to offspring',
            '3. Unequal reproduction: some types leave more offspring',
            'Result: the helpful type gets more common over generations',
          ],
        },
      },
      { say: '"Fit" does not mean strong or fast. It means leaving more offspring that survive and breed. A small, shy, ordinary animal can be the fittest.' },
      { say: 'Take bacteria and an antibiotic. A few cells in the dish already carry a mutation that lets them survive it. The drug did not create that mutation.' },
      { say: 'The drug just killed the others. The survivors multiply, and soon nearly every cell is resistant. Variation came first; selection sorted it.' },
      {
        check: {
          ask: 'A farmer sprays beetles. 5% survive and breed. A few generations later most beetles survive the spray. What best explains it?',
          replies: [
            'Resistant beetles already existed, survived more, and passed on their genes',
            'Each beetle slowly built up resistance during its own life',
            'The spray changed the beetles’ genes so they could survive it',
          ],
          right: 0,
          why: 'Selection acts on variation that is already there. Individual beetles do not change their genes to suit the poison; the population changes as resistant types leave more offspring.',
        },
      },
      {
        say: 'So what is evolution? A change in allele frequencies in a population from one generation to the next. Individuals do not evolve; populations do.',
        board: {
          title: 'Allele frequency: counting a gene pool',
          lines: [
            '100 beetles: 36 AA, 48 Aa, 16 aa (each has 2 alleles = 200)',
            'A alleles: 2(36) + 48 = 120   → p = 120/200 = 0.6',
            'a alleles: 2(16) + 48 = 80    → q = 80/200 = 0.4',
            'p + q = 1 (two alleles at one gene)',
          ],
        },
      },
      {
        say: 'In 1908 Hardy and Weinberg showed what happens with no evolution at all. Allele frequencies stay put, and genotype frequencies follow a fixed pattern.',
        board: {
          title: 'The Hardy-Weinberg baseline',
          lines: [
            'p + q = 1          p² + 2pq + q² = 1',
            'AA = p²    Aa = 2pq    aa = q²',
            'With p = 0.6: AA = 0.36, Aa = 0.48, aa = 0.16',
            'Matches the 100 beetles: 36, 48, 16',
          ],
        },
      },
      { say: 'It only holds if there is no mutation, mating is random, there is no selection, the population is huge, and nobody migrates in or out.' },
      { say: 'No real population meets all five. That is the point. Hardy-Weinberg is the flat baseline. When data bend away from it, something is acting.' },
      {
        check: {
          ask: 'A population is in Hardy-Weinberg equilibrium with allele frequencies p = 0.7 and q = 0.3. What fraction are heterozygotes (Aa)?',
          replies: ['0.21', '0.42', '0.49', '0.30'],
          right: 1,
          why: 'Heterozygotes are 2pq = 2 × 0.7 × 0.3 = 0.42. The 0.49 is p², the homozygous AA. Forgetting the 2 is the classic slip: there are two ways to be Aa.',
        },
      },
      {
        lab: {
          title: 'A hungry bird on a dark cloth',
          at: 0,
          intro: 'Come to the demonstration table. A bowl holds 50 white beads and 50 dark brown ones. You are the bird. Let us run selection by hand.',
          steps: [
            {
              do: 'Scatter the beads on the dark cloth',
              see: 'The brown beads nearly vanish into the cloth. The white ones sit out in plain sight.',
            },
            {
              do: 'Grab 20 beads in 10 seconds, as a bird would',
              see: 'You pick up 16 white and 4 brown without trying. You remove them. 34 white and 46 brown remain.',
            },
            {
              do: 'Let each survivor leave two offspring of its own color',
              see: 'You add beads to match: 68 white and 92 brown. Before, white was 50% of the population. Now it is 42.5%.',
            },
            {
              do: 'Check what moved',
              ask: 'Did any single bead change color?',
              replies: ['Yes, the white beads darkened', 'No; the mix of the population changed', 'Yes, but only a few'],
              right: 1,
              why: 'Each bead kept its color all along. What changed was how many of each type were left to reproduce. Selection changes populations, not individuals.',
            },
            {
              do: 'Move the same beads onto a white cloth and run it again',
              ask: 'Now which color does the bird remove more of?',
              replies: ['Brown, the one that stands out now', 'White, as before', 'Both equally'],
              right: 0,
              why: 'Fitness depends on the environment. Brown was safe on the dark cloth and is a target on the white one. No trait is good in the abstract.',
            },
          ],
          record: 'In your own words: why is "fit" always relative to a particular environment?',
          after: 'This is how peppered moths and rock pocket mice get their colors. Predators, background and heredity are enough.',
        },
      },
      {
        say: 'Now a number. Fitness, w, is the average number of offspring that survive to breed. We compare types: one gets w = 1, the other is scaled to it.',
        board: {
          title: 'Selection on two types (simple case: one gene copy each)',
          lines: [
            'p = share of type 1, with fitness w₁',
            'q = share of type 2, with fitness w₂',
            'p′ = p·w₁ / ( p·w₁ + q·w₂ )',
            'Example: p = 0.5, w₁ = 1, w₂ = 0.5',
            'p′ = 0.5 / (0.5 + 0.25) = 0.667',
          ],
        },
      },
      {
        solve: {
          title: 'A recessive disease in a population',
          prompt: 'A recessive condition affects 1 in 2,500 people in a population at Hardy-Weinberg equilibrium. What percent of people are carriers, 2pq? Round to one decimal place.',
          answer: 3.9,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The affected people are aa, so q² = 1/2,500 = 0.0004. Take the square root for q.',
            'q = 0.02, so p = 0.98. Carriers are 2pq = 2 × 0.98 × 0.02.',
          ],
          solution: 'q² = 1/2,500 = 0.0004, so q = 0.02 and p = 1 − 0.02 = 0.98. Carriers: 2pq = 2 × 0.98 × 0.02 = 0.0392, about 3.9%, roughly 1 person in 25.',
          after: 'About one person in 25 carries it, and almost all are healthy. Rare recessives hide in carriers. This is the math behind carrier screening.',
        },
      },
      {
        solve: {
          title: 'One generation of selection',
          prompt: 'Type 1 and type 2 are each half the population (p = 0.5). Type 1 has fitness 1.0, type 2 has fitness 0.8. What is p, as a decimal, after one generation?',
          answer: 0.556,
          tolerance: 0.005,
          hints: [
            'Use p′ = p·w₁ / (p·w₁ + q·w₂), with q = 0.5.',
            'Top: 0.5 × 1.0 = 0.5. Bottom: 0.5 + 0.5 × 0.8 = 0.9.',
          ],
          solution: 'p′ = (0.5 × 1.0) / (0.5 × 1.0 + 0.5 × 0.8) = 0.5 / 0.9 = 0.556. A 20% fitness disadvantage moves the shares from 50/50 to 56/44 in one generation.',
          after: 'Run that formula forward a few dozen generations and a small advantage takes over. That is why tiny differences matter.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is Hardy-Weinberg useful if no real population obeys all five of its assumptions?',
          look: ['null', 'baseline', 'expected', 'selection', 'evolving'],
          model: 'It gives the expected genotype frequencies when nothing is acting. If real data differ from it, one of the assumptions is broken, so selection, drift, migration or non-random mating is at work.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: selection needs variation, heredity and unequal reproduction, and it shows up as a shift in allele frequencies.' },
    ],
    recap: [
      'Natural selection needs variation, heredity and unequal reproduction. Populations change; individuals do not.',
      'Allele frequency = copies of the allele ÷ total copies. p + q = 1, and Hardy-Weinberg genotypes are p², 2pq and q².',
      'Hardy-Weinberg is the no-evolution baseline. Data that depart from it point to a force at work.',
      'Fitness is relative to an environment. A fitness gap changes allele frequencies by a predictable amount each generation.',
    ],
    words: [
      { term: 'natural selection', means: 'the unequal survival and reproduction of heritable variants' },
      { term: 'allele frequency', means: 'the share of a gene’s copies in a population that are one particular allele' },
      { term: 'Hardy-Weinberg', means: 'the genotype frequencies p², 2pq, q² expected when nothing is changing allele frequencies' },
      { term: 'fitness', means: 'the relative number of offspring a type leaves that survive to breed' },
      { term: 'gene pool', means: 'all the alleles of all genes in a breeding population' },
      { term: 'evolution', means: 'a change in allele frequencies in a population over generations' },
    ],
    homework: {
      deed: 'Run the PhET Natural Selection simulation',
      how: 'Open the free PhET Natural Selection simulation. Start with a few bunnies, add a selection pressure (wolves or tough food) and let it run. Write down the allele frequencies at the start and after 10 generations, then in one sentence say which type had higher fitness and why.',
      link: 'https://phet.colorado.edu/en/simulations/natural-selection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio302-2',
    title: 'Drift, gene flow and adaptation',
    minutes: 14,
    goals: [
      'Explain why small populations drift and how the bottleneck and founder effects work',
      'Calculate the effect of migration on an allele frequency',
      'Tell adaptation by selection apart from change by chance',
    ],
    steps: [
      {
        say: 'Selection is the famous force, but not the only one. Last time we listed what Hardy-Weinberg assumes. Four of those, when they fail, are forces.',
        board: {
          title: 'BIO 302 · Lesson 2: The four forces',
          lines: [
            'Mutation: makes new alleles (rare, random)',
            'Selection: the fit type leaves more offspring',
            'Drift: chance changes in small populations',
            'Gene flow: movement of alleles between populations',
          ],
        },
      },
      { say: 'Start with chance. Flip a coin ten times and you might get seven heads. Flip it a thousand times and you will land very close to five hundred.' },
      { say: 'Alleles work the same way. Each generation is a random sample of the last one. In a small population, a sample can be way off.' },
      {
        say: 'That chance change in allele frequency is genetic drift. It has no direction and no purpose. The smaller the population, the bigger the swings.',
        board: {
          title: 'Genetic drift: bigger swings in small populations',
          lines: [
            'Spread per generation: SD = √( p·q / 2N )',
            'N = number of breeding individuals',
            'p = 0.5, N = 50:   √(0.25 / 100) = 0.05',
            'p = 0.5, N = 5000: √(0.25 / 10,000) = 0.005',
          ],
        },
      },
      { say: 'Given long enough, drift carries one allele to 100% and removes the other. That happens with no selection at all, and sooner in a small population.' },
      {
        say: 'Two famous cases make a population small. A bottleneck is a crash in numbers. A founder effect is a few individuals starting a new population.',
        board: {
          title: 'Two ways to get small',
          lines: [
            'Bottleneck: a disaster or hunt leaves a few survivors',
            'Example: northern elephant seals, hunted to a few dozen',
            'Founder effect: a few settlers start a new population',
            'Example: a rare condition common in one small Amish community',
          ],
        },
      },
      { say: 'Elephant seals now number in the hundreds of thousands, yet their genes are far less varied than they should be. The bottleneck is still in their DNA.' },
      {
        lab: {
          title: 'Seed bags: how chance moves alleles',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has two seed bags: 5 red and 5 yellow in one, 50 red and 50 yellow in the other. We will draw by hand.',
          steps: [
            {
              do: 'Draw 10 from the small bag, and rebuild it from your draw',
              see: 'You draw 6 red, 4 yellow. The next bag holds 6 red and 4 yellow. Nothing was better; you just drew more red.',
            },
            {
              do: 'Repeat for four more generations',
              see: 'The reds go 8, 9, 10, then 10 again. By generation 4 the bag is all red. Yellow is gone for good, with no selection involved.',
            },
            {
              do: 'Draw from the 100-seed bag the same way',
              see: 'The reds go 50, 48, 53, 51, 49. The proportion barely wanders.',
            },
            {
              do: 'Compare the two bags',
              ask: 'What made the small bag lose yellow?',
              replies: ['Red seeds were fitter', 'Chance, with too few seeds to average out', 'Yellow seeds mutated'],
              right: 1,
              why: 'The seeds were identical in every way except color. Only sampling error acts here, and it is large when the sample is small.',
            },
            {
              do: 'Rerun the small bag five more times',
              ask: 'Over many small bags, what would you expect?',
              replies: [
                'Every bag drifts to all red',
                'Some bags end all red, others all yellow, about half each',
                'Every bag stays near half red',
              ],
              right: 1,
              why: 'Drift has no direction. Across many small populations, fixation goes to either allele, and the share fixing each matches its starting frequency.',
            },
          ],
          record: 'In your own words: how can an allele disappear from a population when it was not harmful at all?',
          after: 'That is drift. It matters most for small, isolated populations, and every endangered species is one.',
        },
      },
      {
        check: {
          ask: 'Two populations start with the same allele frequencies. One has 20 breeding individuals, the other 2,000. Which one will drift more?',
          replies: ['The one with 2,000', 'The one with 20', 'Both the same, since drift is random'],
          right: 1,
          why: 'The spread per generation is √(pq/2N), so a smaller N means a bigger spread. Drift is random in direction, but not equal in size.',
        },
      },
      { say: 'Now gene flow: alleles moving between populations when individuals migrate and breed. Seeds on the wind, pollen, a stray animal. All count.' },
      {
        say: 'Gene flow pulls two populations together. If a share m of an island’s breeders come from the mainland each generation, you can calculate the result.',
        board: {
          title: 'Gene flow: mixing in migrants',
          lines: [
            'p′ = (1 − m)·p + m·p_migrant',
            'm = share of each generation that came from elsewhere',
            'Island p = 0.3, mainland p = 0.7, m = 0.1',
            'p′ = 0.9 × 0.3 + 0.1 × 0.7 = 0.27 + 0.07 = 0.34',
          ],
        },
      },
      {
        solve: {
          title: 'Mainland pollen reaching an island',
          prompt: 'On an island, allele A has frequency 0.2. On the mainland it is 0.8. Each generation 10% of the island’s breeders are mainland migrants (m = 0.1). What is A’s frequency after one generation?',
          answer: 0.26,
          tolerance: 0.005,
          hints: [
            'Use p′ = (1 − m)·p + m·p_migrant.',
            '0.9 × 0.2 = 0.18, and 0.1 × 0.8 = 0.08. Add them.',
          ],
          solution: 'p′ = (1 − 0.1)(0.2) + (0.1)(0.8) = 0.18 + 0.08 = 0.26. Migration moved the island from 0.20 toward the mainland’s 0.80.',
          after: 'Keep that up and the island ends up looking like the mainland. Gene flow keeps populations of one species genetically alike.',
        },
      },
      { say: 'Mutation is the ultimate source of new alleles. It is random with respect to need. A mutation does not appear because an organism would benefit.' },
      {
        say: 'Adaptation is different from the other forces. It is a trait that fits its environment because selection made it so. Only selection builds fit.',
        board: {
          title: 'Which force does what?',
          lines: [
            'Mutation: adds variation (random)',
            'Selection: the only force that improves fit (adaptation)',
            'Drift: changes frequencies by chance, can lose good alleles',
            'Gene flow: makes populations alike, can spread new alleles',
          ],
        },
      },
      { say: 'Take sickle cell. People with one sickle allele resist severe malaria. People with two have sickle cell disease. Both extremes cost something.' },
      { say: 'Where malaria is common, one-copy carriers do best, so selection keeps both alleles around. That is heterozygote advantage.' },
      {
        check: {
          ask: 'An allele rises from 10% to 90% in a tiny island population of 12 animals, with no evidence it helps them. Which is the best first guess?',
          replies: ['Selection, since the allele clearly helps', 'Drift, since the population is tiny', 'Gene flow, since it rose so far'],
          right: 1,
          why: 'In a population this small, big random swings are expected. To call it adaptation you would need evidence the allele raises fitness, such as a trait test or repeated results.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is selection the only force that produces adaptation, even though drift and gene flow also change allele frequencies?',
          look: ['selection', 'fit', 'drift', 'random', 'environment'],
          model: 'Selection changes frequencies in a direction that raises survival and reproduction in the environment. Drift and gene flow change frequencies without regard to fit, so they cannot build well-matched traits.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Drift is chance change in allele frequencies. It is strong in small populations, such as after a bottleneck or in a founder group.',
      'Gene flow moves alleles between populations: p′ = (1 − m)p + m·p_migrant. It makes populations more alike.',
      'Mutation supplies new alleles at random. Selection alone produces adaptation.',
      'A change in an allele’s frequency is not evidence of selection until chance has been ruled out.',
    ],
    words: [
      { term: 'genetic drift', means: 'random change in allele frequencies from one generation to the next, strongest in small populations' },
      { term: 'bottleneck', means: 'a sharp drop in population size that removes much of its genetic variation' },
      { term: 'founder effect', means: 'a new population started by a few individuals carries only a sample of the original’s alleles' },
      { term: 'gene flow', means: 'the movement of alleles between populations by migrants that breed' },
      { term: 'adaptation', means: 'a heritable trait that fits its environment because selection favored it' },
      { term: 'heterozygote advantage', means: 'a case where carriers of two different alleles have higher fitness than either homozygote' },
    ],
    homework: {
      deed: 'Flip coins to watch drift for yourself',
      how: 'Take a coin. Flip it 10 times and record the fraction of heads, five times over. Then flip it 100 times and record the fraction of heads, five times over. Write down the lowest and highest fraction in each set. Which set swung more? Explain it in two sentences using the word drift.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio302-3',
    title: 'Speciation and the history of life',
    minutes: 14,
    goals: [
      'Define a species and name the barriers that keep species apart',
      'Describe how allopatric and sympatric speciation happen',
      'Date a sample with a half-life and place major events in the history of life',
    ],
    steps: [
      {
        say: 'For two lessons we have changed populations. Today a population splits in two and the pieces stay apart. That is how one species becomes two.',
        board: {
          title: 'BIO 302 · Lesson 3: Speciation and deep time',
          lines: [
            'What is a species?',
            'How reproductive barriers form',
            'Allopatric and sympatric speciation',
            'The history of life, and how it is dated',
          ],
        },
      },
      {
        say: 'Start with the question. The common answer is Ernst Mayr’s biological species concept: groups that interbreed in nature and are isolated from others.',
        board: {
          title: 'The biological species concept',
          lines: [
            'A species: populations that interbreed in nature',
            'and produce fertile offspring',
            'and are reproductively isolated from other groups',
            'Limits: asexual life, fossils, hybridization',
          ],
        },
      },
      { say: 'It has limits. Bacteria clone themselves, and fossils cannot tell you who mated. Wolves and coyotes hybridize where they meet, yet stay distinct.' },
      {
        say: 'What keeps two species from merging? Reproductive barriers. Some act before a zygote forms. Some act after.',
        board: {
          title: 'Reproductive barriers',
          lines: [
            'Before fertilization:',
            '  habitat, timing, courtship signals, body fit, egg and sperm',
            'After fertilization:',
            '  hybrid dies, or grows up sterile (a mule)',
          ],
        },
      },
      { say: 'Fireflies of different species flash different patterns. A female answers only her own species’ code. That is a behavioral barrier.' },
      { say: 'A mule is a horse crossed with a donkey. It lives, but is nearly always sterile. Horse and donkey stay separate species because of that.' },
      {
        check: {
          ask: 'Two frog populations look alike, but call at different hours and never mate in the wild. By the biological species concept, they are…',
          replies: ['One species, since they look alike', 'Possibly separate species, with a timing barrier', 'One species, since they are both frogs'],
          right: 1,
          why: 'The concept is about interbreeding, not looks. A timing barrier keeps them from mating, so they may well be separate species. Test them in the lab or field to be sure.',
        },
      },
      {
        say: 'How does a barrier first arise? Most often a population is divided by geography. That is allopatric speciation, from the Greek for "other country".',
        board: {
          title: 'Allopatric speciation',
          lines: [
            '1. A barrier splits one population (river, canyon, sea)',
            '2. No gene flow between the halves',
            '3. Mutation, drift and selection act separately',
            '4. If they meet again, they may no longer interbreed',
          ],
        },
      },
      { say: 'Textbooks cite the Grand Canyon. Harris’s antelope squirrel lives on its south side. A close cousin, the white-tailed one, lives on the north rim.' },
      {
        lab: {
          title: 'A river splits a population',
          at: 1,
          intro: 'Come to the stream table. The sand is a valley with a small herd of pegs for mice. Water is about to cut a new channel through it.',
          steps: [
            {
              do: 'Mark the herd: 20 pegs scattered across the valley',
              see: 'Each peg stands for a mouse that can roam the whole valley, so any one can mate with any other. This is one population.',
            },
            {
              do: 'Turn on the water to cut a deep channel',
              see: 'Over a few minutes the stream carves a channel across the middle of the sand. Ten pegs end up on each bank, with water between them.',
            },
            {
              do: 'Check gene flow',
              ask: 'The mice cannot cross the channel. What has stopped?',
              replies: ['Mutation', 'Gene flow between the two banks', 'Natural selection'],
              right: 1,
              why: 'With no mice crossing, no alleles move between the banks. The two halves are now separate gene pools.',
            },
            {
              do: 'Run the "generations" card forward ten thousand years',
              ask: 'On the two banks, what happens to the two populations?',
              replies: [
                'They stay identical, since they began as one',
                'They change independently, through different mutations, drift and selection',
                'They both evolve the same new traits',
              ],
              right: 1,
              why: 'Without gene flow to mix them, each side follows its own path. Different mutations, chance, and local conditions add up to divergence.',
            },
            {
              do: 'Let the river shrink so the banks meet again',
              ask: 'The two groups meet. Their hybrids are all sterile. By the biological species concept, they are…',
              replies: ['One species, since they met', 'Two species', 'Impossible to say, ever'],
              right: 1,
              why: 'Sterile hybrids mean the genes do not flow, so they now behave as two species. A barrier that began as geography became a biological one.',
            },
          ],
          record: 'In your own words: how does a physical barrier eventually produce a biological one?',
          after: 'Snapping shrimp on either side of Panama’s land bridge split the same way, about three million years ago.',
        },
      },
      { say: 'Species can also form with no barrier in the landscape. That is sympatric speciation, and in plants it can happen in a single generation.' },
      { say: 'A plant can double its chromosome sets: polyploidy. It cannot breed with its parents, so it is a new species at once. Bread wheat has six sets.' },
      { say: 'In animals it is rarer and debated. The apple maggot fly, which began laying eggs on apples once apples came to America, is a case biologists study.' },
      { say: 'Now deep time. Earth is about 4.5 billion years old. The first life is at least 3.5 billion years old, and for most of its history it was microscopic.' },
      {
        say: 'Here is the outline. Keep these numbers in your notebook. They anchor everything else.',
        board: {
          title: 'The history of life, in outline',
          lines: [
            '4.5 billion years ago: Earth forms',
            '3.5+ billion: first cells (microbes)',
            '~2.4 billion: oxygen builds up (cyanobacteria)',
            '~540 million: animals diversify (Cambrian)',
            '66 million: asteroid ends the non-bird dinosaurs',
          ],
        },
      },
      { say: 'Birds are living dinosaurs. Whales descend from four-legged land mammals. Homo sapiens is about 300,000 years old: the last few seconds of a day.' },
      {
        say: 'How do we know those dates? Radioactive atoms decay at a steady rate. The half-life is the time for half of a sample to decay.',
        board: {
          title: 'Radiometric dating',
          lines: [
            'Half-life: time for half the atoms to decay',
            'Carbon-14: half-life 5,730 years',
            'Left after 1 half-life: 1/2, after 2: 1/4, after 3: 1/8',
            'Example: 25% left = 2 half-lives = 11,460 years',
            'C-14 works to about 50,000 years; use uranium for rocks',
          ],
        },
      },
      {
        solve: {
          title: 'Dating a piece of wood',
          prompt: 'A wooden tool from a dig has 12.5% of its original carbon-14. The half-life is 5,730 years. How old is it, in years?',
          answer: 17190,
          tolerance: 200,
          unit: 'years',
          hints: [
            '12.5% is 1/8. How many halvings take 100% to 12.5%?',
            '100% → 50% → 25% → 12.5%: three half-lives. 3 × 5,730 = ?',
          ],
          solution: '100% → 50% → 25% → 12.5% takes 3 half-lives. 3 × 5,730 = 17,190 years old.',
          after: 'The wood is about 17,000 years old. The same logic, with uranium, dates Earth’s oldest rocks.',
        },
      },
      {
        check: {
          ask: 'A bat’s wing, a whale’s flipper and a human arm share the same bones in the same order. This shared structure is best explained by…',
          replies: ['Similar jobs shaping them the same way', 'Descent from a common ancestor with that bone plan', 'Chance'],
          right: 1,
          why: 'Same bones, very different jobs: homology. A shared ancestor passed the plan down, and each lineage modified it. Different jobs alone would not predict the same bones.',
        },
      },
      { say: 'Life has been hit by mass extinctions. The worst, about 252 million years ago, wiped out most marine species. Survivors then radiated into new niches.' },
      {
        note: {
          prompt: 'In your own words: the difference between allopatric and sympatric speciation, with one example of each.',
          example: 'Allopatric: a barrier splits a population, like a river or canyon, and the halves diverge. Sympatric: a new species forms in the same place, as a plant doubling its chromosomes.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'By the biological species concept, a species is a group that interbreeds in nature and is isolated from other groups.',
      'Reproductive barriers act before fertilization (habitat, timing, behavior) or after it (hybrid inviability or sterility).',
      'Allopatric speciation follows a geographic split. Sympatric speciation needs no barrier, as with polyploid plants.',
      'Half-lives date fossils and rocks. Earth is about 4.5 billion years old, and life is at least 3.5 billion.',
    ],
    words: [
      { term: 'species', means: 'under the biological concept: a group of populations that interbreed in nature and are reproductively isolated from others' },
      { term: 'reproductive barrier', means: 'a trait or circumstance that prevents two populations from producing fertile offspring' },
      { term: 'allopatric speciation', means: 'new species formed after a geographic barrier splits a population' },
      { term: 'sympatric speciation', means: 'new species formed in the same area, without a geographic barrier' },
      { term: 'half-life', means: 'the time for half of a radioactive sample to decay' },
      { term: 'mass extinction', means: 'a short period in which a large share of the world’s species disappears' },
      { term: 'homology', means: 'similarity in structure due to shared ancestry, whatever the job it does now' },
    ],
    homework: {
      deed: 'Draw the history of life on a toilet-paper roll',
      how: 'Use a roll of toilet paper, about 225 sheets. Let one sheet be 20 million years, so the roll is about 4.5 billion. Mark where Earth forms, the first cells, the first animals (Cambrian), the end of the dinosaurs and humans. Notice how short the last marks are.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio302-4',
    title: 'Phylogenetics: reading the tree of life',
    minutes: 14,
    goals: [
      'Read a phylogenetic tree and say which species are most closely related',
      'Build a tree from shared derived traits',
      'Compare DNA sequences to see which are most alike',
    ],
    steps: [
      {
        say: 'Last lesson ended with common descent. Today we draw it. A phylogenetic tree is a hypothesis about who descends from whom.',
        board: {
          title: 'BIO 302 · Lesson 4: Reading the tree of life',
          lines: [
            'Parts of a tree: tips, nodes, branches',
            'Relatedness = recent common ancestors',
            'Building a tree: shared derived traits',
            'DNA sequences as data',
          ],
        },
      },
      {
        say: 'Here are the parts. Tips are the living groups. Each node is a common ancestor, where one lineage split. Branches are lineages through time.',
        board: {
          title: 'Parts of a tree',
          lines: [
            'tip: a species or group being studied',
            'node: a common ancestor, where a lineage splits in two',
            'branch: a lineage through time',
            'clade: an ancestor and all of its descendants',
          ],
        },
      },
      { say: 'Key rule: relatedness is how recent the shared ancestor is. Trace two tips back until their paths meet. The sooner they meet, the closer the kin.' },
      { say: 'A tree is like a mobile. Branches at a node can swing around and it is the same tree. Left-to-right order means nothing. Only the branching counts.' },
      {
        check: {
          ask: 'In the tree ((A, B), C), A and B join at a node, and then that node joins C. Which statement is right?',
          replies: [
            'A is more closely related to C than to B',
            'B is more closely related to A than to C',
            'C is the oldest species since it sits at the end',
            'A, B and C are equally related',
          ],
          right: 1,
          why: 'A and B share a more recent common ancestor with each other than with C. Position at the end of the diagram tells you nothing about age.',
        },
      },
      { say: 'Living species are tips, not ancestors. Humans did not come from chimpanzees. Both descend from an ancestor that is no longer alive.' },
      { say: 'A classic surprise: crocodiles are closer kin to birds than to lizards. They share a newer ancestor with birds. Looks mislead; branching does not.' },
      { say: 'A clade is a complete branch. "Fish" is not a clade, because it leaves out the land animals that came from fish. A bird is a living dinosaur.' },
      {
        say: 'How do you build a tree? Use shared derived traits: new features that arose in a common ancestor. Sharing an old trait says nothing about closeness.',
        board: {
          title: 'Shared derived traits',
          lines: [
            'Ancestral trait: present in the earlier ancestor too',
            '  (hair is not special among a mouse and a monkey)',
            'Derived trait: a new feature in one lineage',
            'Species sharing a new feature share a recent ancestor',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting animals onto a tree',
          at: 0,
          intro: 'Come to the demonstration table. I have four animal cards, and a table of four traits. Let us build a tree from the traits.',
          steps: [
            {
              do: 'Read the character table',
              see: 'Lamprey: none of the four traits. Salamander: jaws, four limbs. Lizard: jaws, four limbs, amniotic egg. Mouse: all of those plus hair.',
            },
            {
              do: 'Pick the outgroup',
              ask: 'Which animal has the fewest of the traits, and so branches off first?',
              replies: ['Mouse', 'Lizard', 'Lamprey'],
              right: 2,
              why: 'The lamprey has none of the derived traits, so it branches off first. An outgroup like it points out which traits are old and which are new.',
            },
            {
              do: 'Group by the trait next down: the amniotic egg',
              ask: 'Which two share the amniotic egg, and so share a more recent ancestor?',
              replies: ['Salamander and lizard', 'Lizard and mouse', 'Salamander and mouse'],
              right: 1,
              why: 'Only the lizard and the mouse have the amniotic egg. That points to an ancestor they alone share.',
            },
            {
              do: 'Write the tree',
              see: 'You write (Lamprey, (Salamander, (Lizard, Mouse))). Each trait is gained once, on the branch before the group that has it.',
            },
            {
              do: 'Count the changes in a different tree',
              ask: 'Try (Lamprey, (Lizard, (Salamander, Mouse))). Is it as simple?',
              replies: [
                'Yes, the same number of changes',
                'No, the egg now takes two changes instead of one',
                'Yes, trees cannot be compared',
              ],
              right: 1,
              why: 'Parsimony prefers the tree needing the fewest changes. Here the egg must be gained and then lost, or gained twice: two changes, not one.',
            },
          ],
          record: 'In your own words: why do shared derived traits, not shared ancestral ones, show relatedness?',
          after: 'That is the logic of cladistics. Today we use hundreds of traits, or whole genomes, but the idea is the same.',
        },
      },
      { say: 'Modern trees mostly come from DNA. Closely related species have had less time to collect differences. The fewer the differences, the closer the kin.' },
      {
        say: 'Here are three short sequences. Compare them position by position and count the differences. Fewer differences means closer.',
        board: {
          title: 'Counting differences between sequences',
          code: 'A: ACGTACGTAC\nB: ACGTACGAAC\nC: ATGTCCGAAC\n\nA vs B: 1 difference (position 8)\nB vs C: 2 differences (positions 2, 5)',
        },
      },
      {
        solve: {
          title: 'Distance from A to C',
          prompt: 'Compare sequences `A: ACGTACGTAC` and `C: ATGTCCGAAC`, position by position. How many positions differ?',
          answer: 3,
          hints: [
            'Line them up and compare letter by letter, starting at position 1.',
            'They differ at positions 2 (C vs T), 5 (A vs C) and 8 (T vs A).',
          ],
          solution: 'A: A C G T A C G T A C. C: A T G T C C G A A C. Differences at position 2, 5 and 8, so 3. A and B differ by 1, B and C by 2, so A and B are the closest pair.',
          after: 'So A and B are most closely related, and C is the odd one out. Real trees do this with thousands of positions.',
        },
      },
      { say: 'Many DNA differences are neutral, so their count can hint at time: a molecular clock. It needs a fossil or a known split to calibrate it.' },
      { say: 'One caution: bacteria swap genes sideways, called horizontal transfer. Their tree is partly a web, which is how resistance spreads between species.' },
      {
        check: {
          ask: 'A tree puts hippos closest to whales, with cows next. What does it mean?',
          replies: [
            'Whales are descended from hippos',
            'Hippos and whales share a more recent common ancestor than either does with cows',
            'Whales look like hippos',
            'Hippos are the oldest of the three',
          ],
          right: 1,
          why: 'Close relatives share an ancestor, but do not descend from each other. Whales and hippos descend from a common ancestor that lived millions of years ago, and neither came from the other.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you explain to a friend that "a bird is a dinosaur" and that "fish" is not a clade?',
          look: ['clade', 'ancestor', 'descendants', 'common', 'branch'],
          model: 'A clade is an ancestor and all of its descendants. Birds sit inside the dinosaur branch, so they are dinosaurs. Fish as a group leaves out land animals that descend from fish, so it is not a complete branch.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Tips are living groups, nodes are common ancestors, and a clade is an ancestor with all its descendants.',
      'Relatedness is how recent the shared ancestor is. Left-to-right order on a tree means nothing.',
      'Shared derived traits, and DNA differences, are the data. Parsimony prefers the tree that needs the fewest changes.',
      'A tree is a hypothesis that new data can revise. Common descent ties all life together.',
    ],
    words: [
      { term: 'phylogeny', means: 'the evolutionary history and relationships of a group of organisms, drawn as a tree' },
      { term: 'node', means: 'a point on a tree where a lineage splits; a common ancestor' },
      { term: 'clade', means: 'an ancestor and all of its descendants' },
      { term: 'derived trait', means: 'a feature that evolved in a lineage after it split from its relatives' },
      { term: 'outgroup', means: 'a species outside the group of interest, used to show which traits are ancestral' },
      { term: 'parsimony', means: 'choosing the tree that needs the fewest evolutionary changes' },
    ],
    homework: {
      deed: 'Read a tree on the Tree of Life Web Project',
      how: 'Go to the free Tree of Life Web Project and find the page for a group you like, such as birds or whales. Pick three species in it and say, from the branching, which two are most closely related. Then check it with a second source and write two sentences on what you found.',
      link: 'https://tolweb.org',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bio302-5',
    title: 'Testing Hardy-Weinberg on real counts',
    minutes: 14,
    goals: [
      'Turn genotype counts into expected Hardy-Weinberg counts',
      'Run a chi-square test and read it against the 3.84 cutoff',
      'Name what a heterozygote shortage or excess points to',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the ideas. This unit is practice on real numbers until you trust them. Today: is a population evolving or not?',
        board: {
          title: 'BIO 302 · Practice: testing Hardy-Weinberg',
          lines: [
            'Counts → allele frequencies → expected counts',
            'Chi-square: how far are the data from expected?',
            'Reading a heterozygote shortage or excess',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'In unit one, Hardy-Weinberg was the flat baseline. Now we ask a sharper question: are the data far enough off that chance alone cannot explain it?' },
      {
        say: 'A worked example. The MN blood group has two codominant alleles, so every genotype can be counted straight from a blood test. Here are 1,000 people.',
        board: {
          title: 'Worked example: MN blood group, 1,000 people',
          lines: [
            'Observed: MM 298 · MN 489 · NN 213',
            'p(M) = (2×298 + 489) / 2,000 = 0.5425   q = 0.4575',
            'Expected MM = p² × 1,000 = 294.3',
            'Expected MN = 2pq × 1,000 = 496.4',
            'Expected NN = q² × 1,000 = 209.3',
          ],
        },
      },
      { say: 'The observed and expected counts are close: off by about four, seven and four. But how close is close enough? That is what the chi-square test is for.' },
      {
        say: 'For each genotype, square the gap between observed and expected and divide by expected. Add the three. That sum is chi-square.',
        board: {
          title: 'The chi-square test',
          lines: [
            'χ² = Σ (observed − expected)² / expected',
            'MN data: 0.05 + 0.11 + 0.07 = 0.22',
            'Degrees of freedom = 3 genotypes − 1 − 1 allele estimated = 1',
            'Cutoff at df = 1 (p = 0.05): 3.84',
            '0.22 < 3.84 → no evidence the population departs from H-W',
          ],
        },
      },
      { say: 'Degrees of freedom trip people up. Three classes give two, and we lose one more because we estimated p from the same data. So one, and 3.84.' },
      {
        check: {
          ask: 'You test Hardy-Weinberg with three genotype classes and get χ² = 2.9. What do you conclude?',
          replies: [
            'The population is proven to be in equilibrium',
            'No significant departure: chance could explain the gaps',
            'The population is evolving fast',
          ],
          right: 1,
          why: '2.9 is below 3.84, so the gaps are small enough to be chance. That does not prove nothing is acting. It only means these data cannot show it.',
        },
      },
      { say: 'The commonest slip is running chi-square on frequencies or percentages instead of counts. The test only works on counts of individuals.' },
      {
        say: 'Here are the mistakes I mark most often on lab reports. Check every one of these before you hand anything in.',
        board: {
          title: 'Mistakes to catch in your own work',
          lines: [
            'Using percentages, not counts, in chi-square',
            'Forgetting the 2 in 2pq, or the heterozygotes in p',
            'df = 2 instead of 1 (p was estimated from the data)',
            'Saying "proved equilibrium" when χ² is small',
            'Expected counts should add to the total: check it',
          ],
        },
      },
      {
        lab: {
          title: 'Two ponds in one bag',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has two bags of snail tags, one from each of two ponds. Let us test each, then test them mixed.',
          steps: [
            {
              do: 'Count the tags in the north pond bag',
              see: '100 snails: 81 AA, 18 Aa, 1 aa. p = 0.9. Expected is 81, 18 and 1. A perfect fit.',
            },
            {
              do: 'Count the tags in the south pond bag',
              see: '100 snails: 1 AA, 18 Aa, 81 aa. p = 0.1. Expected is again 1, 18 and 81. Also a perfect fit.',
            },
            {
              do: 'Pour both bags together and count',
              see: '200 snails: 82 AA, 36 Aa, 82 aa. p = 0.5, so Hardy-Weinberg expects 50, 100 and 50.',
            },
            {
              do: 'Compare the pooled heterozygotes',
              ask: 'The pooled sample has 36 Aa where 100 were expected. Why?',
              replies: [
                'Two separate gene pools were counted as one',
                'Heterozygotes were dying in both ponds',
                'Someone miscounted the tags',
              ],
              right: 0,
              why: 'Each pond was in equilibrium. Mixing two different populations makes heterozygotes look scarce. This is called the Wahlund effect.',
            },
          ],
          record: 'In your own words: why must you know where your samples came from before you test Hardy-Weinberg?',
          after: 'A heterozygote shortage can mean inbreeding, or two populations sampled as one. Always check your sampling before you blame biology.',
        },
      },
      {
        say: 'So read the direction of a departure, not just its size. Too few heterozygotes and too many point to different causes.',
        board: {
          title: 'Reading a departure',
          lines: [
            'Too few heterozygotes: inbreeding, or mixed populations',
            'Too many heterozygotes: heterozygote advantage',
            'One genotype missing: selection against it',
            'Then go and test the cause you suspect',
          ],
        },
      },
      {
        solve: {
          title: 'Expected count of a genotype',
          prompt: 'A survey of 400 snails finds 130 AA, 160 Aa and 110 aa. First find p, the frequency of A. Then find the expected number of AA snails under Hardy-Weinberg. Give it to one decimal place.',
          answer: 110.25,
          tolerance: 0.1,
          unit: 'snails',
          accept: ['110.3'],
          hints: [
            'p = (2 × 130 + 160) ÷ 800. There are 800 allele copies in 400 snails.',
            'p = 420 ÷ 800 = 0.525. Expected AA = p² × 400 = 0.275625 × 400.',
          ],
          solution: 'p = (260 + 160) ÷ 800 = 0.525. Expected AA = 0.525² × 400 = 0.275625 × 400 = 110.25, about 110 snails. Observed was 130, so AA is in excess.',
          after: 'Twenty more AA than expected. Now check the whole table.',
        },
      },
      {
        solve: {
          title: 'The chi-square for the snails',
          prompt: 'For the same snails, the expected counts are 110.25 AA, 199.5 Aa and 90.25 aa. Observed: 130, 160, 110. Compute χ² to one decimal place.',
          answer: 15.7,
          tolerance: 0.1,
          hints: [
            'AA: (130 − 110.25)² ÷ 110.25. Aa: (160 − 199.5)² ÷ 199.5. aa: (110 − 90.25)² ÷ 90.25.',
            'The three parts are about 3.54, 7.82 and 4.32. Add them.',
          ],
          solution: 'AA: 19.75² ÷ 110.25 = 3.54. Aa: 39.5² ÷ 199.5 = 7.82. aa: 19.75² ÷ 90.25 = 4.32. χ² = 15.7, far above 3.84. Heterozygotes are short: suspect inbreeding or mixed ponds.',
          after: 'Far past the cutoff, and the shortage is in the heterozygotes. Your next question is where those snails were collected.',
        },
      },
      { say: 'Notice what that result does not tell you. It says something is acting. It does not say what. That needs a second look at how the data were gathered.' },
      {
        check: {
          ask: 'A crop field shows far MORE heterozygotes than Hardy-Weinberg expects. Which cause fits best?',
          replies: ['Inbreeding', 'Heterozygotes survive or yield better', 'Genetic drift in a huge field', 'Two populations mixed'],
          right: 1,
          why: 'An excess of heterozygotes points to heterozygote advantage. Inbreeding and mixing both cause a shortage, and drift in a huge population is tiny.',
        },
      },
      { say: 'Labs that genotype people, crops or wildlife run this exact check as quality control. A big departure often means a lab error before it means biology.' },
      {
        explain: {
          ask: 'In your own words: what does a χ² above 3.84 tell you about a population, and what does it not tell you?',
          look: ['chance', 'departs', 'cause', 'counts', 'expected'],
          model: 'It says the gaps between observed and expected counts are too big to be chance alone, so something is acting. It does not say what: inbreeding, mixed samples or selection must be checked separately.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: counts to p, p to expected, then chi-square against 3.84 with one degree of freedom. Then read the direction, and check your sampling.' },
    ],
    recap: [
      'Find p from counts, then expected counts as p², 2pq and q² times the number of individuals.',
      'χ² = Σ (observed − expected)² / expected, on counts. With one gene of two alleles, df = 1 and the cutoff is 3.84.',
      'A small χ² means no detectable departure, not proof of equilibrium.',
      'Too few heterozygotes: inbreeding or mixed populations. Too many: heterozygote advantage.',
    ],
    words: [
      { term: 'chi-square test', means: 'a test of whether observed counts differ from expected counts by more than chance' },
      { term: 'degrees of freedom', means: 'the number of classes free to vary, after the totals and estimated values are fixed' },
      { term: 'codominant', means: 'alleles that both show in the heterozygote, so every genotype can be seen' },
      { term: 'Wahlund effect', means: 'a shortage of heterozygotes caused by sampling two different populations as one' },
      { term: 'heterozygote advantage', means: 'when the heterozygote has higher fitness than either homozygote' },
    ],
    homework: {
      deed: 'Test a real genotype table against Hardy-Weinberg in a spreadsheet',
      how: '1. Open a free spreadsheet (Google Sheets or similar).\n2. Enter the MN data from today: 298, 489, 213.\n3. Build columns for p, q, expected counts and each χ² part with formulas, not typed numbers.\n4. Check you get χ² ≈ 0.22.\n5. Change the counts to the snails (130, 160, 110) and confirm χ² ≈ 15.7.\n6. Add one line under the table saying what each result means. Save the sheet as your H-W calculator.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bio302-6',
    title: 'Selection and drift over many generations',
    minutes: 14,
    goals: [
      'Calculate how slowly selection removes a harmful recessive allele',
      'Use the chance that a neutral allele is fixed by drift',
      'Explain why most new helpful mutations are still lost',
    ],
    steps: [
      {
        say: 'Today we run the forces forward over many generations. One generation is easy. Fifty is where intuition fails and the math saves you.',
        board: {
          title: 'BIO 302 · Practice: many generations',
          lines: [
            'Selection against a recessive: slow at the end',
            'Drift: which allele wins is a matter of odds',
            'New mutations: most are lost, even good ones',
            'Checking your answer makes sense',
          ],
        },
      },
      { say: 'Start with a lethal recessive: aa never breeds. You might think selection wipes the allele out in a few generations. It does not. Watch why.' },
      {
        say: 'When q is small, almost every copy of a sits in a healthy carrier, where selection cannot see it. So each generation removes less and less.',
        board: {
          title: 'Removing a lethal recessive',
          lines: [
            'q after t generations: qₜ = q₀ / (1 + t·q₀)',
            'Or: t = 1/qₜ − 1/q₀',
            'Worked: q₀ = 0.1. After 10 generations: 0.1 / 2 = 0.05',
            'To reach 0.01: t = 100 − 10 = 90 generations',
            'To reach 0.001: t = 1,000 − 10 = 990 generations',
          ],
        },
      },
      { say: 'Halving q from 0.1 took ten generations. Getting from 0.01 to 0.001 takes nine hundred. Rare recessives hide, and selection nearly stops.' },
      {
        solve: {
          title: 'How long to make a lethal allele rare?',
          prompt: 'A lethal recessive allele has frequency q₀ = 0.05. Using t = 1/qₜ − 1/q₀, how many generations until q falls to 0.01?',
          answer: 80,
          unit: 'generations',
          hints: [
            '1/qₜ = 1/0.01 = 100. 1/q₀ = 1/0.05 = 20.',
            't = 100 − 20.',
          ],
          solution: 't = 1/0.01 − 1/0.05 = 100 − 20 = 80 generations. In people, at 25 years a generation, that is about 2,000 years.',
          after: 'Eighty generations, about two thousand years for people. That is why genetic diseases persist.',
        },
      },
      {
        check: {
          ask: 'Why does selection remove a harmful DOMINANT allele much faster than a harmful recessive one?',
          replies: [
            'Dominant alleles mutate less often',
            'Every carrier of a dominant allele shows it, so selection sees every copy',
            'Recessive alleles are always helpful in carriers',
          ],
          right: 1,
          why: 'A dominant allele shows in anyone who carries it, so none can hide. A recessive allele hides in healthy carriers, out of selection’s reach.',
        },
      },
      {
        say: 'Now drift. Here is a beautiful fact: for a neutral allele, the chance it is the one that wins and fixes is simply its frequency today.',
        board: {
          title: 'Drift by the numbers (neutral alleles)',
          lines: [
            'Chance an allele fixes = its frequency now',
            'A brand-new mutation: 1 copy of 2N → chance 1/(2N)',
            'N = 50 diploid adults: 1/100 = 1%',
            'Heterozygosity lost per generation: about 1/(2N)',
          ],
        },
      },
      {
        lab: {
          title: 'Ten bags of seeds, twenty generations',
          at: 2,
          intro: 'Back to the sample shelf. Ten bags, each 10 red and 10 yellow seeds. Each generation, draw 20 with replacement to fill the next bag.',
          steps: [
            {
              do: 'Run all ten bags for twenty generations',
              see: 'The bags wander apart. By generation 20, four bags are all red, three are all yellow and three still hold both colors.',
            },
            {
              do: 'Predict the long-run result',
              ask: 'Red started at 0.5 in every bag. In the long run, about what share of bags should end all red?',
              replies: ['About half', 'All of them', 'None of them'],
              right: 0,
              why: 'A neutral allele’s chance of fixing is its starting frequency, 0.5. Over many bags, about half end red and half yellow. No single bag can be predicted.',
            },
            {
              do: 'Count the colors left in the mixed bags',
              see: 'Two of the three mixed bags are already near the edge, at 17 to 3 and 2 to 18. Drift is pushing them toward a fixed end.',
            },
            {
              do: 'Start one bag with 2 red and 18 yellow',
              ask: 'What is the chance red takes over that bag?',
              replies: ['10%', '50%', '2%'],
              right: 0,
              why: 'Red is 2 of 20, so its chance is 0.1. Rare alleles usually vanish by drift, but now and then one wins.',
            },
          ],
          record: 'In your own words: why can you predict the share of bags that fix, but not which bags?',
          after: 'Each bag is a small population. Variation drains out of every one, and which allele is left is luck.',
        },
      },
      { say: 'Real populations lose variation the same way. The northern elephant seal was hunted down to perhaps 20 to 100 animals, and today it has very little.' },
      { say: 'Now the surprise. A new mutation that HELPS, with a small advantage s, is usually lost too. In a large population it fixes only about 2s of the time.' },
      {
        say: 'So a mutation that gives a 1% edge wins only about 2% of the times it appears. Most good mutations are lost while they are still one or two copies.',
        board: {
          title: 'A new helpful mutation',
          lines: [
            'Advantage s (e.g. 0.01 = 1% more offspring)',
            'Chance it fixes ≈ 2s (large population)',
            's = 0.01 → about 2%; lost about 98% of the time',
            'Once common, selection takes over and drift fades',
          ],
        },
      },
      {
        solve: {
          title: 'A new mutation in a small herd',
          prompt: 'A neutral mutation appears as a single copy in a herd of 25 diploid animals. What is the chance, in percent, that drift eventually fixes it?',
          answer: 2,
          unit: '%',
          accept: ['0.02', '1/50'],
          hints: [
            '25 diploid animals carry 2 × 25 = 50 copies of the gene.',
            'One copy of 50 is a frequency of 1/50. Turn that into a percent.',
          ],
          solution: '2N = 50 copies. One copy is 1/50 = 0.02, so the chance it fixes is 2%. In a herd of 2,500 it would be 0.02%.',
          after: 'Two percent in a small herd, far less in a big one. Small populations are where chance rules.',
        },
      },
      { say: 'Conservation planners use exactly this arithmetic to decide how many animals a captive breeding program needs to keep its variation.' },
      { say: 'Check your answers for sense. A frequency must stay between 0 and 1. Selection against a recessive gets slower as q falls, never faster.' },
      {
        say: 'And drift answers scale with N: double the population and a new mutation’s chance halves. If your number moves the other way, look again.',
        board: {
          title: 'Sense checks',
          lines: [
            'Frequencies stay between 0 and 1',
            'Recessives: removal slows as q falls',
            'Drift: bigger N → slower, smaller swings',
            'A helpful new mutation is still usually lost',
          ],
        },
      },
      {
        check: {
          ask: 'In a population of 5,000, a neutral allele is at frequency 0.3. What is the chance it eventually fixes?',
          replies: ['0.3', '1/10,000', '0.5', 'Zero, the population is too big'],
          right: 0,
          why: 'For a neutral allele, the chance of fixing is its current frequency, whatever the size. Size changes how long it takes, not the odds.',
        },
      },
      {
        note: {
          prompt: 'Write the three formulas from today with one sentence each on when to use it.',
          example: 't = 1/qₜ − 1/q₀: how long to shrink a lethal recessive. Chance of fixing = frequency: neutral drift. About 2s: a new helpful mutation.',
        },
      },
      { pause: PAUSE },
      { say: 'Today’s line: selection slows as harmful recessives get rare, drift fixes alleles by their odds, and even helpful mutations are usually lost.' },
    ],
    recap: [
      'A lethal recessive falls slowly: t = 1/qₜ − 1/q₀. Rare copies hide in carriers.',
      'A neutral allele fixes with a chance equal to its frequency now; a new mutation, 1/(2N).',
      'A new helpful mutation with advantage s fixes only about 2s of the time.',
      'Sense-check every answer: frequencies 0 to 1, and drift weaker in bigger populations.',
    ],
    words: [
      { term: 'fixation', means: 'when one allele reaches a frequency of 1 and the others are gone' },
      { term: 'lethal recessive', means: 'an allele that kills, or stops breeding, only in two copies' },
      { term: 'neutral allele', means: 'an allele with no effect on fitness, moved only by chance' },
      { term: 'selection coefficient', means: 's, the fitness advantage or cost of a type, such as 0.01 for 1%' },
      { term: 'heterozygosity', means: 'the share of individuals that carry two different alleles at a gene' },
    ],
    homework: {
      deed: 'Simulate drift in ten populations in a spreadsheet',
      how: '1. Open a free spreadsheet.\n2. In A1 put 0.5, the starting frequency.\n3. In A2 put =BINOM.INV(20,A1,RAND())/20 and fill it down to A51: each row is one generation of 10 diploid adults.\n4. Copy column A into columns B to J for ten populations.\n5. Make a line chart of all ten.\n6. Write how many fixed, and whether about half went each way. Press F9 or edit a cell to rerun.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bio302-7',
    title: 'Measuring how far populations have split',
    minutes: 14,
    goals: [
      'Calculate FST from allele frequencies in two populations',
      'Estimate migrants per generation from FST, and say why it is rough',
      'Judge whether evidence shows separate species or just separate populations',
    ],
    steps: [
      {
        say: 'In unit one a river split a population. Today we measure the split. How different are two populations, and how much do they still mix?',
        board: {
          title: 'BIO 302 · Practice: measuring a split',
          lines: [
            'Heterozygosity within and across populations',
            'FST: the share of variation between populations',
            'Migrants per generation from FST',
            'Populations or species? Weighing the evidence',
          ],
        },
      },
      { say: 'The tool is FST, from Sewall Wright. It compares the variation inside each population with the variation in all of them pooled together.' },
      {
        say: 'Here is a worked example: a lizard on an island and on the mainland nearby, one gene with two alleles. Follow each line.',
        board: {
          title: 'Worked example: island and mainland lizards',
          lines: [
            'Island p = 0.8 → H = 2pq = 0.32',
            'Mainland p = 0.4 → H = 2pq = 0.48',
            'HS (average within) = (0.32 + 0.48) / 2 = 0.40',
            'Pooled p = 0.6 → HT = 2(0.6)(0.4) = 0.48',
            'FST = (HT − HS) / HT = 0.08 / 0.48 = 0.17',
          ],
        },
      },
      { say: 'FST runs from 0, where the populations are the same, to 1, where they share no alleles at all. Here 17% of the variation lies between them.' },
      {
        say: 'Wright gave a rough guide for reading it. Use it as a guide only. One gene can mislead, so real studies use hundreds or thousands of markers.',
        board: {
          title: 'Reading FST (Wright’s rough guide)',
          lines: [
            '0 – 0.05: little differentiation',
            '0.05 – 0.15: moderate',
            '0.15 – 0.25: great',
            'above 0.25: very great',
          ],
        },
      },
      {
        check: {
          ask: 'Two fish populations have the same allele frequencies at every gene studied. What is FST?',
          replies: ['0', '0.5', '1', 'It cannot be computed'],
          right: 0,
          why: 'If the frequencies match, the pooled variation equals the average within, so HT − HS = 0 and FST = 0. All the variation is inside each population.',
        },
      },
      {
        solve: {
          title: 'FST for two meadows',
          prompt: 'A flower has allele A at p = 0.9 in meadow 1 and p = 0.5 in meadow 2, equal sizes. Find HS (the average of 2pq), HT (2pq at the pooled p) and then FST = (HT − HS) / HT. Give FST to two decimal places.',
          answer: 0.19,
          tolerance: 0.005,
          hints: [
            'Meadow 1: 2(0.9)(0.1) = 0.18. Meadow 2: 2(0.5)(0.5) = 0.50. HS is their average.',
            'HS = 0.34. Pooled p = 0.7, so HT = 2(0.7)(0.3) = 0.42. FST = (0.42 − 0.34) / 0.42.',
          ],
          solution: 'HS = (0.18 + 0.50) / 2 = 0.34. Pooled p = (0.9 + 0.5) / 2 = 0.7, so HT = 2(0.7)(0.3) = 0.42. FST = (0.42 − 0.34) / 0.42 = 0.08 / 0.42 = 0.19, great differentiation by Wright’s guide.',
          after: 'Nearly a fifth of the variation lies between the meadows. Next, how much they still trade pollen.',
        },
      },
      { say: 'A common slip: averaging the two p values for HS. HS is the average of the two heterozygosities, 2pq, not of the allele frequencies.' },
      { say: 'From FST you can guess how many migrants move between populations each generation. The rough formula is Nm = (1/FST − 1) / 4.' },
      {
        say: 'For the lizards, FST = 0.17. One over that is about 6. Minus one is 5. Divide by four: about 1.2 migrants a generation. Little, but not none.',
        board: {
          title: 'Migrants per generation (island model)',
          lines: [
            'Nm ≈ (1/FST − 1) / 4',
            'Lizards: (1/0.17 − 1) / 4 ≈ 1.2 per generation',
            'About one migrant a generation stops strong drift apart',
            'Rough: assumes equal sizes, no selection, steady state',
          ],
        },
      },
      {
        lab: {
          title: 'A log across the river',
          at: 1,
          intro: 'Come to the stream table. The river splits the mice, as in unit one. Now I lay a log across it. Let us see what a few crossings do.',
          steps: [
            {
              do: 'Run 20 generations with no crossings',
              see: 'The two banks drift apart. By the end, the east bank has red at 0.85 and the west bank at 0.30.',
            },
            {
              do: 'Lay the log and let one mouse cross each generation',
              see: 'The two banks now wander together. After 20 generations they sit at 0.62 and 0.51.',
            },
            {
              do: 'Compare the two runs',
              ask: 'Which run will give the higher FST?',
              replies: ['The run with no crossings', 'The run with the log', 'They will be the same'],
              right: 0,
              why: 'With no migrants the banks drift apart freely and FST climbs. Even one migrant a generation pulls them back toward each other.',
            },
            {
              do: 'Take the log away again',
              see: 'Within a few generations the banks begin to wander apart once more. Gene flow holds them together only while it lasts.',
            },
          ],
          record: 'In your own words: why does so little gene flow, one migrant a generation, matter so much?',
          after: 'That is why wildlife corridors and culverts under roads are built. A few crossings keep two populations from drifting apart.',
        },
      },
      { say: 'Now the harder question. The lizards differ. Are they two species? FST alone cannot tell you. You need evidence about breeding.' },
      {
        say: 'Here is what field biologists look for when they argue two groups are separate species, and the mistakes that weaken the case.',
        board: {
          title: 'Populations or species?',
          lines: [
            'Do they meet? Where they meet, do they interbreed?',
            'If hybrids form, are they less fit or sterile?',
            'Do several independent genes agree?',
            'Mistake: high FST alone ≠ a new species',
            'Mistake: one gene, a few samples, big claims',
          ],
        },
      },
      { say: 'A hybrid zone is the best natural test. If two forms meet and the zone stays narrow for many years, something is keeping them apart.' },
      {
        check: {
          ask: 'Two populations have FST = 0.35, but where they meet they breed freely and the hybrids do well. What is the best conclusion?',
          replies: [
            'They are clearly two species',
            'They are strongly differentiated populations of one species, for now',
            'FST must have been miscalculated',
          ],
          right: 1,
          why: 'High FST shows they have diverged, but free breeding with healthy hybrids means no reproductive isolation. By the biological species concept they are still one species.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does FST measure, and why can a high FST still leave two populations as one species?',
          look: ['variation', 'between', 'within', 'interbreed', 'isolation'],
          model: 'FST is the share of genetic variation that lies between populations instead of within them. It shows how far they have diverged, but species are defined by reproductive isolation, which needs breeding evidence.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: FST measures the split, Nm guesses the mixing, and only evidence about breeding tells you whether a split has become a species.' },
    ],
    recap: [
      'FST = (HT − HS) / HT: the share of variation between populations, from 0 (same) to 1 (nothing shared).',
      'Nm ≈ (1/FST − 1) / 4 gives rough migrants per generation. About one a generation prevents strong divergence.',
      'Use many genes, not one. A single gene can mislead.',
      'Divergence is not speciation. Species status needs evidence of reproductive isolation, such as a narrow hybrid zone.',
    ],
    words: [
      { term: 'FST', means: 'the fraction of genetic variation that lies between populations rather than within them' },
      { term: 'HS', means: 'the average heterozygosity within the separate populations' },
      { term: 'HT', means: 'the heterozygosity expected if all the populations were pooled into one' },
      { term: 'hybrid zone', means: 'a place where two diverged forms meet and interbreed' },
      { term: 'migrants per generation', means: 'Nm, the number of individuals moving between populations each generation' },
    ],
    homework: {
      deed: 'Build an FST calculator and test it on three cases',
      how: '1. In a free spreadsheet, make cells for p1 and p2.\n2. Add formulas for H1 = 2·p1·(1 − p1), H2, HS = average, pooled p, HT and FST.\n3. Add Nm = (1/FST − 1)/4.\n4. Test it: p1 = p2 = 0.5 should give FST = 0. The lizards (0.8, 0.4) should give 0.17.\n5. Try p1 = 1, p2 = 0 and write what FST and Nm show.\n6. Write two lines on what the three cases taught you.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bio302-8',
    title: 'Building a tree by hand: parsimony and clocks',
    minutes: 14,
    goals: [
      'Pick the tree that needs the fewest changes for a set of characters',
      'Calculate a p-distance and a split time from a calibrated clock',
      'Catch the common misreadings of a tree',
    ],
    steps: [
      {
        say: 'In unit one you read trees. Today you build one, the way you will in your project: count the changes, pick the simplest tree, then date it.',
        board: {
          title: 'BIO 302 · Practice: building a tree',
          lines: [
            'Characters scored for each species',
            'Parsimony: the tree with the fewest changes',
            'Distances and a molecular clock',
            'Misreadings to catch',
          ],
        },
      },
      { say: 'Parsimony says: of all the trees that could explain the data, prefer the one that needs the fewest evolutionary changes. Simple, and often right.' },
      {
        say: 'Worked example. Four animals and an outgroup, the lamprey, which branched off first. Four traits, scored 1 for present, 0 for absent.',
        board: {
          title: 'Scores: jaws · 4 limbs · amniotic egg · hair',
          lines: [
            'lamprey (outgroup)   0  0  0  0',
            'shark                1  0  0  0',
            'frog                 1  1  0  0',
            'lizard               1  1  1  0',
            'mouse                1  1  1  1',
          ],
        },
      },
      { say: 'The outgroup shows the starting state: 0 for all four. So each 1 is a new, derived trait. Shared derived traits are what group species together.' },
      {
        say: 'The nested tree puts each trait on one branch: jaws, then limbs, then the egg, then hair. Four traits, four changes. Nothing has to happen twice.',
        board: {
          title: 'Count the changes on each tree',
          lines: [
            'Tree A: (shark, (frog, (lizard, mouse)))',
            'Each trait arises once → 4 changes',
            'Tree B: (shark, (lizard, (frog, mouse)))',
            'The egg must arise twice, or arise and be lost → 5',
            'Parsimony picks tree A',
          ],
        },
      },
      {
        check: {
          ask: 'Tree X needs 12 changes to explain a data set and tree Y needs 15. Under parsimony, which do you prefer?',
          replies: ['Tree Y, because it shows more evolution', 'Tree X, because it needs fewer changes', 'Neither; parsimony cannot compare them'],
          right: 1,
          why: 'Parsimony prefers the tree with the fewest changes. Every extra change on tree Y is a trait that had to evolve twice or be lost, which is less likely.',
        },
      },
      {
        lab: {
          title: 'Character cards on the table',
          at: 0,
          intro: 'Come to the demonstration table. Here are cards for four plants and an outgroup, a green alga. Let us score them and find the simplest tree.',
          steps: [
            {
              do: 'Score each card for four traits',
              see: 'Moss: land-living. Fern: land, veins. Pine: land, veins, seeds. Rose: land, veins, seeds, flowers. The alga has none.',
            },
            {
              do: 'Lay the cards in the nested tree',
              ask: 'How many changes does the nested tree (moss, (fern, (pine, rose))) need?',
              replies: ['4', '6', '8'],
              right: 0,
              why: 'Each trait appears once, on one branch: land, veins, seeds, flowers. Four traits, four changes. That is as few as is possible.',
            },
            {
              do: 'Swap the moss and the rose',
              see: 'Now veins and seeds must each appear twice, or appear and be lost. The count rises from four to six. Parsimony throws this tree out.',
            },
            {
              do: 'Add one more card: a cactus with no leaves',
              ask: 'Cacti and some spurges both lost their leaves, separately. On the tree, this trait is…',
              replies: ['A shared derived trait that groups them', 'Convergence: similar, but evolved twice', 'Proof the tree is wrong'],
              right: 1,
              why: 'Traits evolved separately in two lines are homoplasy, or convergence. They add steps and can mislead. That is why we use many characters.',
            },
          ],
          record: 'In your own words: why does an outgroup tell you which state is the old one?',
          after: 'Real trees use hundreds of characters, or thousands of DNA sites, and a computer. But the counting is exactly what you just did.',
        },
      },
      { say: 'DNA gives far more characters. The simplest distance is the p-distance: the share of aligned sites that differ between two sequences.' },
      {
        say: 'If a gene changes at a steady rate, distance tracks time. That is the molecular clock. It must be calibrated with a fossil or a dated event.',
        board: {
          title: 'p-distance and the molecular clock',
          lines: [
            'p-distance = differing sites / sites compared',
            '45 differences in 900 sites → 0.05, or 5%',
            'Calibrate: a pair with a dated split gives the rate',
            'Rate = distance / time; then time = distance / rate',
            'Big distances saturate: sites change more than once',
          ],
        },
      },
      {
        solve: {
          title: 'The p-distance of two sequences',
          prompt: 'Two aligned cytochrome b sequences are 1,140 sites long. They differ at 57 sites. What is the p-distance, in percent?',
          answer: 5,
          unit: '%',
          accept: ['0.05', '5.0'],
          hints: [
            'p-distance = differing sites ÷ sites compared.',
            '57 ÷ 1,140 = 0.05. Turn that into a percent.',
          ],
          solution: '57 ÷ 1,140 = 0.05, which is 5%.',
          after: 'Five percent. Now let us turn a distance into a date.',
        },
      },
      { say: 'Above about 20 to 30 percent, p-distance runs low: a site that changed twice may look unchanged. Programs correct for that with substitution models.' },
      {
        solve: {
          title: 'Dating a split with a calibrated clock',
          prompt: 'Two species with a fossil-dated split 6 million years ago differ at 12 sites in a gene. Two other species differ at 18 sites in the same gene. Assuming a steady clock, how many million years ago did they split?',
          answer: 9,
          unit: 'million years',
          hints: [
            'Find the rate: 12 sites ÷ 6 million years = 2 sites per million years.',
            'Time = 18 sites ÷ 2 sites per million years.',
          ],
          solution: 'Rate = 12 ÷ 6 = 2 sites per million years. Time = 18 ÷ 2 = 9 million years. Say it with its caveats: one gene, one calibration, an assumed steady rate.',
          after: 'Nine million years. Real studies use many genes and several fossils, and give a range, not one number.',
        },
      },
      { say: 'Clocks run at different speeds in different genes and groups. Mitochondrial DNA runs fast; ribosomal genes run slow. Never borrow a rate blindly.' },
      {
        say: 'Before you trust a tree you built, run down this list. These are the misreadings I see most, even in published talks.',
        board: {
          title: 'Misreadings to catch',
          lines: [
            'Reading the order of tips as relatedness',
            'Calling a living species "ancestral" or "primitive"',
            'Grouping by convergent traits (wings of bats and birds)',
            'Forgetting the outgroup, so the root is wrong',
            'Dating with an uncalibrated or borrowed clock',
          ],
        },
      },
      { say: 'Remember: you can spin any branch around its node like a mobile. The tree is the same. Only the shared nodes carry meaning.' },
      {
        check: {
          ask: 'Bats and birds both fly with wings. On a tree of vertebrates, why should "wings" not group them together?',
          replies: [
            'Wings evolved separately in each line: convergence',
            'Bats are birds',
            'Wings are too common a trait',
          ],
          right: 0,
          why: 'Bat wings are modified hands with skin; bird wings are feathered arms. Flight evolved separately. Hair, milk and many genes put bats with mammals.',
        },
      },
      {
        note: {
          prompt: 'Write the steps for building a tree by parsimony, from scoring traits to picking the tree, in your own words.',
          example: 'Choose an outgroup. Score each trait 0 or 1. Group species by shared 1s. Count changes on each tree. Keep the tree with the fewest.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit we go to work: a hospital, a conservation team, a health lab and a farm, each using what you can now do.' },
    ],
    recap: [
      'Score traits against an outgroup. Shared derived traits group species.',
      'Parsimony prefers the tree with the fewest changes. Convergent traits add steps and can mislead.',
      'p-distance = differing sites ÷ sites. A clock calibrated by a fossil turns distance into time.',
      'Tip order means nothing; only shared nodes do. No living species is anyone’s ancestor.',
    ],
    words: [
      { term: 'parsimony', means: 'choosing the tree that explains the data with the fewest changes' },
      { term: 'outgroup', means: 'a species outside the group studied, used to find the starting states and root the tree' },
      { term: 'homoplasy', means: 'a similar trait that evolved separately in different lines, such as by convergence' },
      { term: 'p-distance', means: 'the share of aligned DNA sites that differ between two sequences' },
      { term: 'molecular clock', means: 'using a steady rate of DNA change, calibrated by a dated event, to estimate when lines split' },
      { term: 'calibration', means: 'a fossil or dated event that sets the rate of a molecular clock' },
    ],
    homework: {
      deed: 'Build a parsimony tree by hand for six things in your kitchen',
      how: '1. Pick six foods from living things in your kitchen, such as an apple, a mushroom, a fish, a chicken egg, a bean and rice.\n2. Choose six traits to score, such as "made of cells with cell walls" or "flowering plant".\n3. Make a table of 0s and 1s, and pick one as the outgroup.\n4. Draw two different trees and count the changes each needs.\n5. Circle the one with fewer, and check it against the Tree of Life Web Project or OneZoom.\n6. Photograph the page.',
      link: 'https://www.onezoom.org',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bio302-9',
    title: 'On the job: resistance on a hospital ward',
    minutes: 14,
    goals: [
      'Read an antibiogram and spot a resistance trend',
      'Model how fast resistance spreads under drug pressure',
      'Write a short, accurate update for a stewardship team',
    ],
    steps: [
      {
        say: 'This unit is evolution at work, where people are paid to use it. First stop: a hospital, where selection happens in real time on every ward.',
        board: {
          title: 'BIO 302 · On the job: a hospital ward',
          lines: [
            'The case: resistance creeping up in E. coli',
            'The antibiogram: the hospital’s yearly scorecard',
            'How fast resistance spreads: the odds model',
            'What slows it, and who decides',
            'Telling the team: a short, honest email',
          ],
        },
      },
      {
        say: 'Here is the case. You work in the microbiology lab of a 300-bed hospital. Dana Ortiz, the infection preventionist, sends a question.',
        board: {
          title: 'The request',
          lines: [
            '"Our antibiogram shows E. coli susceptible to',
            'ciprofloxacin fell from 82% to 71% in three years.',
            'Is this real? Why? What should the stewardship',
            'committee know before Thursday?" — Dana Ortiz',
          ],
        },
      },
      { say: 'An antibiogram is a table the lab builds each year: for each germ and each drug, the percent of patient isolates the drug can still stop.' },
      { say: 'Labs follow a standard, CLSI M39, so numbers are fair: the first isolate per patient per year, and only germs with 30 or more isolates.' },
      { say: 'In the U.S. the CDC estimates more than 2.8 million antibiotic-resistant infections and more than 35,000 deaths each year. Wards are where it starts.' },
      {
        check: {
          ask: 'Why does an antibiogram count only the first isolate from each patient each year?',
          replies: [
            'So one very sick patient sampled ten times does not skew the percent',
            'Because later isolates are always resistant',
            'To save money on lab tests',
          ],
          right: 0,
          why: 'Repeat cultures from one patient would count that patient’s germ many times. Counting each patient once gives a fair picture of the whole hospital.',
        },
      },
      {
        say: 'Why does resistance climb? You know this from unit one: the drug kills susceptible cells and leaves resistant ones to multiply. Here is the math.',
        board: {
          title: 'Resistance under drug pressure: the odds model',
          lines: [
            'Odds = resistant ÷ susceptible',
            'Each generation, odds × w (resistant’s relative fitness)',
            'Start 1% resistant: odds 1/99',
            'w = 2 for 3 generations: odds 8/99 → 8/107 = 7.5%',
            'p = odds ÷ (1 + odds)',
          ],
        },
      },
      {
        solve: {
          title: 'Five rounds of drug pressure',
          prompt: 'A gut population starts with 1% resistant cells (odds 1/99). Under the drug, resistant cells have relative fitness 2 each generation. What percent are resistant after 5 generations? One decimal place.',
          answer: 24.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'The odds double each generation: 1/99 × 2⁵ = 32/99.',
            'p = odds ÷ (1 + odds) = 32 ÷ (99 + 32) = 32/131.',
          ],
          solution: 'Odds after 5 generations: (1/99) × 2⁵ = 32/99. p = 32 ÷ 131 = 0.244, so 24.4% resistant. Bacteria can pass 5 generations in a few hours.',
          after: 'From 1% to a quarter in five generations. That is why a few days of the wrong drug can change a patient’s gut.',
        },
      },
      { say: 'The model is rough: real resistance can cost a germ some fitness when the drug is gone. But the direction is right, and the speed is real.' },
      {
        lab: {
          title: 'The Lederbergs’ replica plates',
          at: 0,
          intro: 'Come to the demonstration table. In 1952 Joshua and Esther Lederberg asked: does a drug make resistance, or find it? Let us repeat their test.',
          steps: [
            {
              do: 'Grow bacteria on a plate with no drug',
              see: 'About 200 colonies grow in a scatter across the plate. Mark the plate’s edge so you can line it up later.',
            },
            {
              do: 'Press a velvet pad on it, then on a drug plate',
              see: 'The velvet copies the colonies’ exact positions. On the drug plate, only 3 colonies grow, in 3 spots.',
            },
            {
              do: 'Go back to the matching spots on the first plate',
              ask: 'You test the 3 colonies at those spots on the ORIGINAL plate, which never saw the drug. Are they resistant?',
              replies: ['Yes: they were resistant before meeting the drug', 'No: only the copies became resistant', 'Some of them, at random'],
              right: 0,
              why: 'The cells at those spots were already resistant, though they had never met the drug. The drug selected resistance; it did not cause it.',
            },
          ],
          record: 'In your own words: how does this experiment show that resistance comes before the drug?',
          after: 'That is unit one’s rule, proven on a plate: variation first, then selection. Every stewardship program rests on it.',
        },
      },
      {
        say: 'So what slows resistance? The CDC lists core elements for hospital stewardship. These are the tools of the trade, by their common names.',
        board: {
          title: 'What slows resistance',
          lines: [
            'Stewardship: right drug, right dose, shortest good course',
            'Infection prevention: hand hygiene, isolation, cleaning',
            'Fast diagnostics: treat the germ you have',
            'Track it: the antibiogram, every year',
            'Vaccines: fewer infections, fewer prescriptions',
          ],
        },
      },
      { say: 'A word on ethics and roles. You are the lab, not the prescriber. You report the data; clinicians and pharmacists decide treatment for each patient.' },
      { say: 'And patients should take antibiotics only as prescribed, never share or save them. Changing a treatment is always a clinician’s call.' },
      { say: 'Before you write, check the data. About 400 isolates a year makes an 11-point drop solid. With only 40, it could be noise.' },
      {
        check: {
          ask: 'The drop from 82% to 71% rests on about 400 E. coli isolates a year. What should your email to Dana avoid?',
          replies: [
            'Giving the numbers and years',
            'Naming patients or recommending a specific patient’s treatment',
            'Suggesting the committee review fluoroquinolone use',
          ],
          right: 1,
          why: 'Patient names are protected health information, and treating patients is the clinicians’ job. Numbers, trends and a review of drug use are what the committee needs.',
        },
      },
      {
        code: {
          title: 'An update for the stewardship committee',
          kind: 'write',
          prompt: 'Write Dana a short email for the committee: the trend with its numbers, a likely cause, and one recommendation. No patient details.',
          starter: 'Hi Dana, resistance is way up and the doctors are doing it wrong.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Gives both percents', uses: '82\\s?%[\\s\\S]*71\\s?%|71\\s?%[\\s\\S]*82\\s?%' },
            { name: 'Names a likely cause', uses: '\\b(selection|use|prescrib\\w*|exposure)\\b', flags: 'i' },
            { name: 'Makes one recommendation', uses: '\\b(recommend|suggest|propose)\\w*', flags: 'i' },
            { name: 'Does not blame', lacks: '\\b(wrong|fault|blame|careless|way up)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the numbers: “E. coli susceptibility to ciprofloxacin fell from 82% to 71% over three years…”.',
            'Then the likely cause in one line (selection from fluoroquinolone use), and end with one thing the committee could do.',
          ],
          solution: 'Hi Dana,\n\nE. coli susceptibility to ciprofloxacin fell from 82% to 71% over the last three years, based on about 400 first isolates a year, so the trend is real. The most likely cause is selection from fluoroquinolone use, here and in the community. I recommend the committee review how often ciprofloxacin is chosen for urinary infections and compare it with the local guidelines. I can bring the three-year table on Thursday.\n\nBest,\nSam',
          review: 'Look for both percents and the sample size, a likely cause stated without blame, one clear recommendation, and no patient information.',
          after: 'Numbers first, a cause, one ask. A busy committee can act on that in a minute.',
        },
      },
      {
        note: {
          prompt: 'Write the three things a stewardship update should always contain, and one thing it should never contain.',
          example: 'Always: the numbers with years and sample size, the likely cause, one recommendation. Never: patient names or treatment orders.',
        },
      },
      { pause: PAUSE },
      { say: 'Clinical microbiologists, infection preventionists and stewardship pharmacists do this work every day. It is evolution with a pager.' },
    ],
    recap: [
      'An antibiogram gives the percent of isolates each drug still stops, by germ, each year, counted to the CLSI M39 standard.',
      'Under drug pressure the odds of resistance multiply by its relative fitness each generation; bacteria pass many in a day.',
      'Replica plating showed resistance exists before the drug. Stewardship, infection prevention and diagnostics slow its spread.',
      'The lab reports trends; clinicians decide treatment. Report numbers, a cause and one recommendation, with no patient details.',
    ],
    words: [
      { term: 'antibiogram', means: 'a yearly table of the percent of a hospital’s isolates each antibiotic can still stop' },
      { term: 'isolate', means: 'a pure culture of one germ grown from a patient’s sample' },
      { term: 'antimicrobial stewardship', means: 'a program to use antibiotics only when needed, at the right dose and length' },
      { term: 'infection preventionist', means: 'a professional who tracks infections in a hospital and leads efforts to stop their spread' },
      { term: 'replica plating', means: 'copying colonies from one plate to another by pressing a velvet pad, keeping their positions' },
    ],
    homework: {
      deed: 'Write a one-page brief on one resistant germ from CDC data',
      how: '1. Open the CDC’s antimicrobial resistance pages and find its list of urgent and serious threats.\n2. Pick one germ, such as CRE or drug-resistant gonorrhea.\n3. Note how many infections and deaths a year the CDC estimates, and how it spreads.\n4. Write a one-page brief for a hospital committee: the numbers with their source and year, why it is spreading (in terms of selection), and two things that slow it.\n5. Save it as a PDF.',
      link: 'https://www.cdc.gov/antimicrobial-resistance/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bio302-10',
    title: 'On the job: saving a small population',
    minutes: 14,
    goals: [
      'Calculate effective population size from an uneven sex ratio',
      'Project the loss of genetic diversity in a small population',
      'Weigh the case for genetic rescue, and write it up for a manager',
    ],
    steps: [
      {
        say: 'Second stop: a wildlife agency. Small populations lose variation by drift, as you practiced. Here that loss can end a species.',
        board: {
          title: 'BIO 302 · On the job: a small population',
          lines: [
            'The case: the Florida panther',
            'Effective population size, Ne',
            'Diversity lost to drift, generation by generation',
            'Genetic rescue: the decision and its risks',
            'The memo to the manager',
          ],
        },
      },
      { say: 'The case is real. By the early 1990s only about 20 to 30 Florida panthers were left, in the swamps of south Florida.' },
      { say: 'Biologists found kinked tails, heart defects and poor sperm: signs of inbreeding depression, harmful recessives showing up in two copies.' },
      {
        say: 'Drift does not care how many animals you count. It cares how many breed and pass on genes. That number is the effective population size, Ne.',
        board: {
          title: 'Effective population size',
          lines: [
            'Ne = 4·Nm·Nf / (Nm + Nf)     (Nm males, Nf females breeding)',
            '10 males, 40 females: Ne = 1,600 / 50 = 32',
            '50 animals counted, but they drift like 32',
            'Ne is usually well below the census count',
          ],
        },
      },
      { say: 'Uneven sex ratios, a few dominant breeders, and boom-and-bust years all pull Ne down. In the wild it is often a fifth to a tenth of the head count.' },
      {
        check: {
          ask: 'A herd has 100 animals, but only 2 males and 50 females breed. Is its Ne closer to 100, 52, or about 8?',
          replies: ['100', '52', 'About 8'],
          right: 2,
          why: 'Ne = 4 × 2 × 50 / 52 ≈ 7.7. Two males pass on half of every calf’s genes, so the herd drifts like a group of about 8.',
        },
      },
      {
        say: 'Drift removes heterozygosity at about 1/(2Ne) each generation. Compound it, like interest running the wrong way.',
        board: {
          title: 'Diversity lost to drift',
          lines: [
            'Hₜ = H₀ × (1 − 1/(2Ne))ᵗ',
            'Ne = 32, H₀ = 0.50: lose 1/64 each generation',
            'After 10 generations: 0.50 × (63/64)¹⁰ = 0.43',
            'Rule of thumb: Ne ≥ 50 short term, far more long term',
          ],
        },
      },
      {
        solve: {
          title: 'Diversity after ten generations',
          prompt: 'A captive population has Ne = 20 and heterozygosity H₀ = 0.60. Using Hₜ = H₀ × (1 − 1/(2Ne))ᵗ, what is H after 10 generations? Two decimal places.',
          answer: 0.47,
          tolerance: 0.005,
          hints: [
            '1/(2Ne) = 1/40 = 0.025, so each generation keeps 0.975 of H.',
            '0.975¹⁰ ≈ 0.776. Multiply by 0.60.',
          ],
          solution: 'Each generation keeps 1 − 1/40 = 0.975. 0.975¹⁰ = 0.776. H₁₀ = 0.60 × 0.776 = 0.47, a loss of about a fifth of the diversity in 10 generations.',
          after: 'A fifth gone in ten generations, and it does not come back by itself. Only mutation or new migrants restore it.',
        },
      },
      {
        solve: {
          title: 'Ne for a breeding program',
          prompt: 'A zoo program breeds 6 males and 20 females. Using Ne = 4·Nm·Nf / (Nm + Nf), what is Ne? One decimal place.',
          answer: 18.5,
          tolerance: 0.1,
          hints: [
            'Top: 4 × 6 × 20 = 480. Bottom: 6 + 20 = 26.',
            '480 ÷ 26 ≈ 18.46.',
          ],
          solution: 'Ne = 4 × 6 × 20 / 26 = 480 / 26 = 18.5. Twenty-six animals breed, but they drift like about 18.',
          after: 'That is why zoos use studbooks and software such as PMx to choose which pairs breed: to spread the genes evenly.',
        },
      },
      {
        lab: {
          title: 'Hair snares from the swamp',
          at: 2,
          intro: 'Come to the sample shelf. Field crews collect panther hair on barbed snares and scat on trails. The DNA in them tells us who is out there.',
          steps: [
            {
              do: 'Read the genotypes from 40 hair samples',
              see: 'The 40 samples match just 14 distinct DNA profiles. Many hairs came from the same cats, visiting the snares again.',
            },
            {
              do: 'Sort the profiles by sex',
              see: 'Of the 14 cats, 3 are male and 11 are female. Collars show only 2 males are holding territories with females.',
            },
            {
              do: 'Estimate Ne for the breeding cats',
              ask: 'With 2 breeding males and 11 females, what is Ne about?',
              replies: ['About 7', 'About 13', 'About 14'],
              right: 0,
              why: 'Ne = 4 × 2 × 11 / 13 ≈ 6.8. Fourteen cats on the ground, but they drift like about seven. That is a population in danger.',
            },
            {
              do: 'Check the heterozygosity across the 14 profiles',
              see: 'Average heterozygosity is 0.18. Related puma populations in Texas run around 0.4. This group has lost much of its variation.',
            },
          ],
          record: 'In your own words: why sample hair and scat instead of trapping each animal?',
          after: 'Noninvasive genetic sampling: no capture, no stress, and far more animals sampled. Agencies use it for bears, wolves and big cats.',
        },
      },
      { say: 'In 1995 managers made a bold choice. They released eight female pumas from Texas into south Florida. Five of them bred.' },
      {
        say: 'This is genetic rescue: bringing in migrants to restore variation. It worked. Kittens survived better, the defects grew rarer and numbers climbed.',
        board: {
          title: 'Genetic rescue: the decision',
          lines: [
            'For: restores diversity, lowers inbreeding depression',
            'Risk: outbreeding depression if populations are too different',
            'Risk: carrying disease in with the newcomers',
            'Needs: permits, health screening, monitoring after',
            'Florida, 1995: 8 Texas females → numbers rose',
          ],
        },
      },
      { say: 'Today Florida estimates 120 to 230 adult panthers. Still endangered, still threatened by roads and lost habitat, but no longer drifting to nothing.' },
      { say: 'The ethics matter. In the U.S., moving an endangered animal needs federal permits. You consult landowners and tribes, and monitor for years.' },
      {
        check: {
          ask: 'A manager asks why the Texas pumas helped when only eight came. What is the best short answer?',
          replies: [
            'They brought new alleles that masked the harmful recessives in the inbred cats',
            'They were bigger and stronger than Florida panthers',
            'They taught the Florida cats to hunt better',
          ],
          right: 0,
          why: 'Kittens of mixed parents were heterozygous at many genes, so harmful recessives were hidden again. A few migrants a generation is enough, as Nm showed.',
        },
      },
      { say: 'Your memo to the manager should fit one page: the numbers, Ne, the projected loss, the options with their risks, and one recommendation.' },
      {
        explain: {
          ask: 'In your own words: why can a population of 50 animals drift like a population of 20?',
          look: ['breed', 'males', 'females', 'effective', 'drift'],
          model: 'Drift depends on how many animals pass on genes, not how many are alive. If few males breed, or some never breed, the effective size is much smaller than the head count.',
        },
      },
      { pause: PAUSE },
      { say: 'Conservation geneticists, zoo population managers and agency biologists use this every day. The panthers are proof it can work.' },
    ],
    recap: [
      'Ne = 4·Nm·Nf / (Nm + Nf). Uneven breeding makes Ne far smaller than the head count.',
      'Heterozygosity falls by about 1/(2Ne) a generation: Hₜ = H₀ × (1 − 1/(2Ne))ᵗ.',
      'Genetic rescue brings in migrants to restore variation, as eight Texas pumas did for Florida in 1995.',
      'It needs permits, health screening and monitoring, and the risk of outbreeding depression weighed.',
    ],
    words: [
      { term: 'effective population size', means: 'Ne, the size of an ideal population that would drift as fast as the real one' },
      { term: 'inbreeding depression', means: 'lower survival or fertility from harmful recessives paired by mating between relatives' },
      { term: 'genetic rescue', means: 'adding migrants to a small population to restore genetic variation and fitness' },
      { term: 'outbreeding depression', means: 'lower fitness in offspring of populations that are too genetically different' },
      { term: 'noninvasive sampling', means: 'collecting DNA from hair, feathers or scat without catching the animal' },
      { term: 'studbook', means: 'a record of every animal in a breeding program and its parents' },
    ],
    homework: {
      deed: 'Write a one-page memo on a real genetic rescue case',
      how: '1. Search the U.S. Fish and Wildlife Service or a state wildlife agency for one genetic rescue case: the Florida panther, the Isle Royale wolves or the greater prairie-chicken in Illinois.\n2. Note the numbers before and after, and what was moved and when.\n3. Write a one-page memo to a manager: the problem, the numbers, what was done, the risks weighed, and how it turned out.\n4. End with one lesson for a population near you.\n5. Save it as a PDF, with your sources listed.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bio302-11',
    title: 'On the job: tracing an outbreak by its genomes',
    minutes: 14,
    goals: [
      'Use SNP distances between genomes to decide who belongs to an outbreak',
      'Date the start of a spread with a molecular clock',
      'Describe how flu vaccine strains are chosen from evolving viruses',
    ],
    steps: [
      {
        say: 'Third stop: a state public health lab. Here your trees from unit two catch outbreaks, and pick the strains for next winter’s flu shot.',
        board: {
          title: 'BIO 302 · On the job: a public health lab',
          lines: [
            'The case: a cluster of Salmonella illnesses',
            'Whole-genome sequencing and SNP distances',
            'A tree of the isolates, and a clock',
            'Flu: why the vaccine changes every year',
            'Privacy, and a brief for the epidemiologist',
          ],
        },
      },
      {
        say: 'The case. Over two weeks, eight people in three counties fall ill with Salmonella. Clinics send their isolates to your lab. Are they one outbreak?',
        board: {
          title: 'The request from the epidemiologist',
          lines: [
            '"8 Salmonella cases, 3 counties, 2 weeks.',
            'Interviews hint at one brand of sprouts.',
            'Are these one outbreak or a coincidence?',
            'Need your read by Friday." — Dr. Priya Nair',
          ],
        },
      },
      { say: 'In the U.S., public health labs sequence the whole genome of each Salmonella isolate and share it through PulseNet, a CDC-led network.' },
      {
        say: 'You align the genomes and count single-letter differences, SNPs, between each pair. Germs from one source have had little time to change.',
        board: {
          title: 'SNP distances',
          lines: [
            'SNP: a single-letter difference between two genomes',
            'Same source, recent spread: very few SNPs apart',
            'Unrelated cases: dozens to hundreds apart',
            'Each lab sets a working threshold for each germ',
            'Genomes suggest; interviews and tracebacks confirm',
          ],
        },
      },
      { say: 'Note the last line. A close genetic match is strong evidence, not proof. Epidemiologists still need the food histories and the supply chain.' },
      {
        solve: {
          title: 'Who is in the cluster?',
          prompt: 'Eight isolates are compared with the first case. Their SNP distances are 2, 3, 41, 1, 0, 57, 4 and 38. Your lab’s working threshold for this Salmonella is 10 SNPs. How many of the eight fall inside the cluster?',
          answer: 5,
          unit: 'isolates',
          hints: [
            'Count the distances that are 10 or less.',
            '2, 3, 1, 0 and 4 are under 10. 41, 57 and 38 are far outside.',
          ],
          solution: 'Five isolates (0, 1, 2, 3 and 4 SNPs) cluster with the first case. The other three (38, 41 and 57) are sporadic cases from other sources.',
          after: 'Five in, three out. That changes the investigation: the three far ones are not the sprouts, and their interviews should not steer the search.',
        },
      },
      {
        check: {
          ask: 'Two isolates are 0 SNPs apart. What is the most careful conclusion?',
          replies: [
            'They certainly came from the same package of food',
            'They very likely share a recent source; confirm with interviews and tracebacks',
            'One patient infected the other',
          ],
          right: 1,
          why: 'Identical genomes point to a recent common source, but a genome cannot say which food, or who infected whom. That takes the epidemiology.',
        },
      },
      {
        lab: {
          title: 'Reading the outbreak tree',
          at: 0,
          intro: 'Come to the demonstration table. The sequencer’s software has drawn a tree of all eight isolates and twenty older ones from the database.',
          steps: [
            {
              do: 'Find the eight new isolates on the tree',
              see: 'Five sit together on one short, tight branch. The other three are scattered among older cases from earlier years.',
            },
            {
              do: 'Look at the branch lengths in the tight group',
              ask: 'The five tips hang on branches 0 to 4 SNPs long. What does that suggest?',
              replies: ['A single recent source', 'Five separate sources', 'A sequencing error'],
              right: 0,
              why: 'Short branches mean little time to change. Five genomes that close came from one source not long ago.',
            },
            {
              do: 'Check the nearest older isolate',
              see: 'The closest older isolate, 6 SNPs from the group, came from a sprout farm sample taken last year. That is a strong lead for the traceback.',
            },
          ],
          record: 'In your own words: what does a short, tight branch on an outbreak tree tell an epidemiologist?',
          after: 'That is genomic epidemiology. The same tree-reading you practiced, with a phone call to a farm at the end of it.',
        },
      },
      {
        say: 'Viruses evolve fast enough to carry a clock. Count mutations from the root of the tree to a sample and divide by the rate: you date the start.',
        board: {
          title: 'Dating a spread',
          lines: [
            'Root-to-tip: mutations from the tree’s root to a sample',
            'Time since root ≈ root-to-tip ÷ rate',
            'Example rate: about 2 mutations a month (given)',
            'Always give a range: clocks are noisy',
          ],
        },
      },
      {
        solve: {
          title: 'When did the spread begin?',
          prompt: 'A virus sample sits 30 mutations from the root of its outbreak tree. The genome gains about 2 mutations a month. About how many months before the sample did the spread begin?',
          answer: 15,
          unit: 'months',
          hints: [
            'Time ≈ root-to-tip ÷ rate.',
            '30 mutations ÷ 2 mutations per month.',
          ],
          solution: '30 ÷ 2 = 15 months. Real analyses use many samples and give a range, for example 12 to 18 months.',
          after: 'About fifteen months, give or take. Reported with its range, that is a useful number.',
        },
      },
      { say: 'Flu is evolution you can watch each winter. Its surface proteins change, and last year’s antibodies stop fitting well. This is called antigenic drift.' },
      { say: 'So twice a year the World Health Organization meets: in February for the Northern Hemisphere, in September for the Southern. It picks the strains.' },
      { say: 'Experts read trees of thousands of new flu genomes, plus lab tests of antibodies, to guess which branch will grow next season.' },
      { say: 'Open tools such as Nextstrain draw those trees for anyone to see, updated as new genomes arrive from labs around the world.' },
      { say: 'Two rules of the job. First, genomes come from patients, so names and addresses never leave the lab with the data.' },
      { say: 'Second, a cluster is a source to find, never a person or a group to blame. Write your brief so no one could read blame into it.' },
      {
        check: {
          ask: 'Why must the flu vaccine be updated so often, when a measles vaccine works for decades?',
          replies: [
            'Flu’s surface proteins keep evolving, so antibodies fit them less well',
            'Flu vaccines are made more cheaply',
            'People are more allergic to flu',
          ],
          right: 0,
          why: 'Flu evolves its surface proteins quickly under pressure from our immunity. Measles’ surface stays nearly the same, so old antibodies still fit.',
        },
      },
      {
        note: {
          prompt: 'Write the brief you would send Dr. Nair in three sentences: what the genomes show, how sure you are, and what she should do next.',
          example: 'Five of eight isolates are 0–4 SNPs apart and likely share a source; three are unrelated. The nearest older match is a sprout farm sample. Suggest a traceback of the sprouts.',
        },
      },
      { pause: PAUSE },
      { say: 'Bioinformaticians, public health microbiologists and epidemiologists share this work. If you liked building trees, it is a real career.' },
    ],
    recap: [
      'Public health labs sequence pathogens and count SNPs: a few apart suggests one recent source, many apart, unrelated cases.',
      'A genetic match is strong evidence, not proof. Interviews and tracebacks confirm the source.',
      'Root-to-tip ÷ rate dates the start of a spread; report it as a range.',
      'Flu evolves its surface proteins each year, so WHO picks vaccine strains twice a year from trees of new genomes.',
    ],
    words: [
      { term: 'SNP', means: 'a single-nucleotide difference between two genomes at one position' },
      { term: 'whole-genome sequencing', means: 'reading the complete DNA of an organism, used to compare isolates closely' },
      { term: 'PulseNet', means: 'the CDC-led U.S. network of labs that compares the genomes of foodborne germs' },
      { term: 'antigenic drift', means: 'the gradual change of a virus’s surface proteins that lets it escape existing immunity' },
      { term: 'root-to-tip distance', means: 'the number of mutations from the root of a tree to one sample' },
      { term: 'genomic epidemiology', means: 'using pathogen genomes and trees to trace how a disease spreads' },
    ],
    homework: {
      deed: 'Read a live flu tree on Nextstrain and summarize it in plain words',
      how: '1. Open Nextstrain’s seasonal influenza H3N2 page.\n2. Find the tree and the color key for clades. Color by region, then by clade.\n3. Note which clade is growing in the most recent months.\n4. Write a 100-word summary for a non-scientist: what the tree shows, which branch is spreading, and why that matters for the next vaccine.\n5. Save a screenshot with your summary.',
      link: 'https://nextstrain.org/flu/seasonal/h3n2/ha/2y',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bio302-12',
    title: 'On the job: resistance in the field',
    minutes: 14,
    goals: [
      'Explain why weeds and insects evolve resistance to farm chemicals and crops',
      'Calculate how many resistant survivors a field can produce',
      'Recommend resistance management a grower can use: modes, refuges, no seed',
    ],
    steps: [
      {
        say: 'Last stop: a farm. A field sprayed with one herbicide for years is the bead lab from unit one, a hundred acres wide.',
        board: {
          title: 'BIO 302 · On the job: a farm field',
          lines: [
            'The case: a weed the spray no longer kills',
            'Counting the survivors',
            'Modes of action and the group numbers',
            'Bt crops and the refuge',
            'Advice to a grower, and who may give it',
          ],
        },
      },
      {
        say: 'The case. You work for a county extension office. A soybean grower calls: Palmer amaranth is standing tall after two sprays of glyphosate.',
        board: {
          title: 'The call',
          lines: [
            '"Pigweed came through two glyphosate sprays.',
            'Same product I have used for ten years.',
            'Bad batch? What do I do next season?"',
            '— a soybean grower, 600 acres',
          ],
        },
      },
      { say: 'Not a bad batch. Glyphosate-resistant Palmer amaranth was first confirmed in Georgia in 2005 and has spread across much of the U.S. since.' },
      { say: 'Ten years of one product is ten years of one selection pressure. The few plants that could survive it did, and seeded the field.' },
      { say: 'And Palmer amaranth is built to do it. One large female plant can make hundreds of thousands of seeds. A few escapes refill a field.' },
      {
        solve: {
          title: 'How many resistant seeds?',
          prompt: 'In a field, 50 Palmer amaranth plants escape the spray and each makes 200,000 seeds. If 1 seed in 100,000 carries a resistance mutation, how many resistant seeds go into the soil?',
          answer: 100,
          unit: 'seeds',
          hints: [
            'Total seeds = 50 × 200,000 = 10,000,000.',
            'Resistant seeds = 10,000,000 ÷ 100,000.',
          ],
          solution: '50 × 200,000 = 10 million seeds. 10,000,000 ÷ 100,000 = 100 resistant seeds, from only 50 plants. The next spray of the same product selects them.',
          after: 'A hundred resistant seeds from fifty weeds. That is why "no seed" is the first rule of weed resistance.',
        },
      },
      {
        say: 'Herbicides are grouped by how they kill: their mode of action. Each group has a number, printed on the label. Glyphosate is Group 9.',
        board: {
          title: 'Managing herbicide resistance',
          lines: [
            'Rotate and mix modes of action (different group numbers)',
            'Never let escapes set seed: hand-pull, cultivate',
            'Cover crops and crop rotation shade out weeds',
            'Clean equipment between fields',
            'Scout after each spray and record what survived',
          ],
        },
      },
      {
        check: {
          ask: 'A grower switches from glyphosate to a different brand that also contains glyphosate. Will that slow resistance?',
          replies: [
            'Yes, a new brand is a new chemical',
            'No: same active ingredient, same mode of action, same selection',
            'Only if it costs more',
          ],
          right: 1,
          why: 'Selection acts on what the chemical does, not on its name. The group number on the label tells you the mode of action; a different brand in Group 9 is the same pressure.',
        },
      },
      { say: 'Insects are the same story. Bt crops make a protein toxic to certain caterpillars and beetles. Pests with rare resistance alleles survive and breed.' },
      {
        say: 'The answer is the refuge: part of the farm planted without Bt. The EPA requires one for each Bt product, often 5% or 20% of the corn acres.',
        board: {
          title: 'Bt crops and the refuge',
          lines: [
            'Resistance allele r is rare and recessive: only rr survive',
            'q = 0.001 → rr = q² = 1 in a million',
            'Refuge makes plenty of susceptible (SS) adults',
            'A rare rr survivor mates with SS → Sr young, killed by Bt',
            'The refuge keeps r rare, like gene flow in reverse',
          ],
        },
      },
      {
        solve: {
          title: 'Resistant survivors in a Bt field',
          prompt: 'A resistance allele is recessive with frequency q = 0.001, and the pests are at Hardy-Weinberg. A Bt field holds 10 million larvae. How many are rr and survive?',
          answer: 10,
          unit: 'larvae',
          hints: [
            'rr is q² = 0.001² = 0.000001.',
            '0.000001 × 10,000,000.',
          ],
          solution: 'q² = 0.000001, one in a million. 10,000,000 × 0.000001 = 10 survivors. Without a refuge they mate with each other and resistance climbs; with one, they mostly mate with susceptible moths.',
          after: 'Ten survivors. The refuge makes sure they find a susceptible mate, so their young do not survive the Bt.',
        },
      },
      { say: 'It works only if farms follow it. Where refuges were thin, resistance came fast: western corn rootworm beat a Bt corn trait in Iowa by 2011.' },
      { say: 'The International Herbicide-Resistant Weed Database now lists more than 500 cases worldwide. Every one of them is natural selection.' },
      {
        say: 'A word on roles. Extension staff and certified crop advisers give this advice. In the U.S. the pesticide label is the law; advice stays within it.',
        board: {
          title: 'Advice to a grower: what it holds',
          lines: [
            'Plain cause: selection by one mode of action',
            'Next season: at least two effective modes, per label',
            'Zero seed: remove escapes before they flower',
            'Scout and record; send suspect plants for a test',
            'Follow the label; it is the law',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a refuge of plain corn help keep Bt corn working?',
          replies: [
            'It feeds the pests so they leave the Bt corn alone',
            'It supplies susceptible adults to mate with rare resistant ones, so resistance stays rare',
            'It makes the Bt toxin stronger',
          ],
          right: 1,
          why: 'Resistant survivors from the Bt field mostly mate with susceptible moths from the refuge. With recessive resistance their offspring are Sr and die on Bt, so the r allele stays rare.',
        },
      },
      {
        explain: {
          ask: 'In your own words: explain to the grower why his spray stopped working, in terms of natural selection, without blaming him.',
          look: ['variation', 'survived', 'seed', 'mode', 'selection'],
          model: 'A few plants were always able to survive glyphosate. Years of the same spray killed the rest, and the survivors seeded the field, so now most plants are resistant. Using several modes of action and letting no weed set seed slows it.',
        },
      },
      { pause: PAUSE },
      { say: 'Weed scientists, entomologists and extension agents fight this every season. Unit four is yours: a project you carry from start to finish.' },
    ],
    recap: [
      'Years of one herbicide or one Bt trait select the rare resistant plants and pests, which then fill the field.',
      'A few escapes that set seed can put hundreds of resistant seeds in the soil. Let no weed seed.',
      'Rotate and mix modes of action, read the group number on the label, scout and record.',
      'A refuge keeps a recessive resistance allele rare by supplying susceptible mates. The label is the law.',
    ],
    words: [
      { term: 'mode of action', means: 'the way a herbicide or insecticide kills, grouped by a number on the label' },
      { term: 'Bt crop', means: 'a crop engineered to make a protein from Bacillus thuringiensis that kills certain insect pests' },
      { term: 'refuge', means: 'a part of a farm planted without Bt, to keep susceptible pests breeding' },
      { term: 'extension office', means: 'a public office, often linked to a state university, that gives growers research-based advice' },
      { term: 'escape', means: 'a weed or pest that survives a treatment meant to kill it' },
    ],
    homework: {
      deed: 'Read a real herbicide label online and write a resistance note',
      how: '1. Look up one herbicide label online, through the EPA’s pesticide label search or a maker’s website. Do not buy or handle any product.\n2. Find the active ingredient and its group number (often in a box marked "Group" on the front).\n3. Find the label’s resistance management section.\n4. Write a half-page note for a grower: the group, why using only that group selects resistance, and two other practices that help.\n5. Save the note with the label’s name and date.',
      link: 'https://www.epa.gov/pesticide-labels',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bio302-13',
    title: 'Your project: plan a tree from real DNA',
    minutes: 14,
    goals: [
      'Write one question a gene tree can answer, with a prediction',
      'Choose six to ten species, an outgroup and one gene',
      'Set up a data log and a plan with free tools',
    ],
    steps: [
      {
        say: 'This is your project unit: four lessons, one project, yours to keep. You will build a real evolutionary tree from real DNA. Today, the plan.',
        board: {
          title: 'BIO 302 · Your project: plan the tree',
          lines: [
            'The project: a gene tree that answers one question',
            '13 plan · 14 build · 15 check and improve · 16 show',
            'Question and prediction',
            'Species, outgroup and gene',
            'Free tools and a data log',
          ],
        },
      },
      { say: 'Everything you need is free: public DNA databases, free software, and your own computer. Professional biologists use these same tools.' },
      {
        say: 'Start with a question a tree can answer: who is closest to whom? Write a prediction before you look, so the tree can prove you wrong.',
        board: {
          title: 'Good project questions',
          lines: [
            'Are whales closer to hippos or to cows?',
            'Is the giant panda a bear or a raccoon relative?',
            'Where do my backyard birds sit among each other?',
            'Which crop plants are close kin? (tomato, potato…)',
            'Write: question · prediction · why you predict it',
          ],
        },
      },
      { say: 'A question with a published answer is a fine first project. You can check your tree against the experts, which is a skill in itself.' },
      {
        say: 'Next, the species. Six to ten is right: enough to be interesting, few enough to check by hand. Add one outgroup, clearly outside the group.',
        board: {
          title: 'Choosing species and a gene',
          lines: [
            '6–10 ingroup species + 1 outgroup',
            'Mammals and other vertebrates: cytochrome b (cytb)',
            'Animals in general: COI, the "DNA barcode" gene',
            'Land plants: rbcL or matK',
            'Use the same gene for every species',
          ],
        },
      },
      { say: 'Why one gene, the same for all? Because you can only compare a site with the same site in another species. Mixing genes compares nothing.' },
      {
        check: {
          ask: 'You are building a tree of six cats. Which is the best outgroup?',
          replies: ['A seventh cat species', 'A dog or a hyena, outside the cat family', 'A bacterium'],
          right: 1,
          why: 'An outgroup should be clearly outside the group but not so far that its DNA is hard to align. A dog or hyena is a close outsider to cats; a bacterium is far too distant.',
        },
      },
      {
        say: 'The tools. Sequences come from NCBI’s Nucleotide database. The free program MEGA aligns them and builds trees. Browser tools also work.',
        board: {
          title: 'The free tools',
          lines: [
            'NCBI Nucleotide: find and download sequences (FASTA)',
            'MEGA (free, Windows, Mac, Linux): align and build trees',
            'Or in a browser: Clustal Omega (EMBL-EBI) + NGPhylogeny.fr',
            'To check: Open Tree of Life, TimeTree',
            'A spreadsheet for your data log',
          ],
        },
      },
      {
        say: 'Your data log is what makes this science and not a picture. One row a sequence: species, gene, accession number, length, date downloaded.',
        board: {
          title: 'The data log',
          lines: [
            'Species · common name · gene · accession number',
            'Length (bases) · complete or partial · date',
            'Notes: anything odd about the record',
            'Accession = the record’s ID, so anyone can repeat it',
          ],
        },
      },
      { say: 'Prefer complete gene sequences, all about the same length. A partial sequence of 300 bases beside full ones of 1,140 leaves gaps that mislead.' },
      { say: 'Check each record is the species it claims to be. Databases hold a few mislabeled sequences; a second record of the same species is a good test.' },
      {
        solve: {
          title: 'How many comparisons?',
          prompt: 'Your tree will have 8 species including the outgroup. A distance matrix compares every pair once. How many pairs is that? Use n(n − 1) / 2.',
          answer: 28,
          unit: 'pairs',
          hints: [
            'n = 8, so n − 1 = 7.',
            '8 × 7 ÷ 2.',
          ],
          solution: '8 × 7 ÷ 2 = 28 pairs. With 10 species it would be 45. That is why a computer does the counting.',
          after: 'Twenty-eight. You will check two or three of them by hand next lesson, to be sure the program is right.',
        },
      },
      {
        check: {
          ask: 'Why write your prediction before you build the tree?',
          replies: [
            'So the tree is a real test that could prove you wrong',
            'So the software knows what to draw',
            'Because predictions make trees more accurate',
          ],
          right: 0,
          why: 'A prediction written first turns the tree into a test. Written after, it is easy to fool yourself that you expected whatever came out.',
        },
      },
      { say: 'Plan your time: an hour to collect sequences, an hour to build, an hour to check, an hour to write it up. Four sittings, one per lesson.' },
      { say: 'Keep everything in one project folder from the start: the plan, the data log, the sequence files. Future you will thank present you.' },
      {
        note: {
          prompt: 'Write your project’s question, prediction, species list with an outgroup, and gene, one line each.',
          example: 'Question: are whales closer to hippos or cows? Prediction: hippos. Species: blue whale, dolphin, hippo, cow, deer, pig, camel; outgroup horse. Gene: cytb.',
        },
      },
      { pause: 'Any questions about your question, your species or the tools? Ask now. This plan is the one you will build from next time.' },
      { say: 'Next lesson you download the DNA and build the first tree. Come with your plan and your data log ready.' },
    ],
    recap: [
      'The project: a gene tree of 6–10 species plus an outgroup that answers one question, with a prediction written first.',
      'Use one gene for all species: cytb for vertebrates, COI for animals, rbcL or matK for plants.',
      'Sequences from NCBI, built in MEGA or in browser tools, checked against Open Tree of Life and TimeTree.',
      'Keep a data log with each accession number, so anyone can repeat your work.',
    ],
    words: [
      { term: 'accession number', means: 'the unique ID of a sequence record in a public database' },
      { term: 'FASTA', means: 'a plain text format for sequences: a line starting with > then the letters' },
      { term: 'cytochrome b', means: 'a mitochondrial gene widely used to build trees of vertebrates' },
      { term: 'COI', means: 'cytochrome c oxidase I, a mitochondrial gene used as the DNA barcode of animals' },
      { term: 'ingroup', means: 'the species whose relationships a tree is built to show' },
      { term: 'data log', means: 'a record of every sequence used, where it came from and when' },
    ],
    homework: {
      deed: 'Plan your gene tree: question, species, gene and a data log',
      how: '1. Write your question, your prediction and why you predict it.\n2. Choose 6–10 species and one outgroup.\n3. Choose one gene that suits your group.\n4. Open NCBI Nucleotide and search, for example, "Hippopotamus amphibius cytb complete".\n5. Make a spreadsheet data log and fill in one row for each species: accession number, length, complete or partial.\n6. Install MEGA, or bookmark Clustal Omega and NGPhylogeny.fr.\n7. Save the plan and log in one project folder.',
      link: 'https://www.ncbi.nlm.nih.gov/nucleotide/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bio302-14',
    title: 'Your project: download, align and build',
    minutes: 14,
    goals: [
      'Download your sequences as FASTA and log each one',
      'Align them and trim the ragged ends',
      'Build a first tree, rooted on your outgroup',
    ],
    steps: [
      {
        say: 'Today you build. By the end of your homework you will have a real tree from real DNA on your screen. Follow the steps in order.',
        board: {
          title: 'BIO 302 · Your project: build the tree',
          lines: [
            '1. Download each sequence as FASTA',
            '2. Align them (MUSCLE or Clustal)',
            '3. Trim the ragged ends; check by eye',
            '4. Distances, then a Neighbor-Joining tree',
            '5. Root on the outgroup and save',
          ],
        },
      },
      { say: 'Step one. On each NCBI record, choose "Send to", then "File", format FASTA. Name each file by species. Fill in its row in your data log.' },
      { say: 'Put all the records in one text file. Shorten each header line to a clear name, like >Hippo_cytb. Short names keep the tree readable.' },
      {
        say: 'Step two: alignment. Sequences may differ in length, or a base may be missing. Alignment lines up the sites that came from the same ancestral site.',
        board: {
          title: 'What alignment does',
          lines: [
            'Hippo  ATGACCAACATTCGAAAATC',
            'Whale  ATGACTAACATCCGAAAGTC',
            'Cow    ATGACTAACATCCGCAA-TC   (a gap: -)',
            'Each column = one site, the same in every species',
            'In MEGA: Align → MUSCLE (or ClustalW)',
          ],
        },
      },
      {
        lab: {
          title: 'Aligning sequences on paper strips',
          at: 0,
          intro: 'Come to the demonstration table. Here are four sequences printed on paper strips. Before the computer does it, let us align them by hand.',
          steps: [
            {
              do: 'Lay the four strips one above another',
              see: 'At the start they line up well. Halfway along, the third strip runs one letter ahead of the others, and nothing below matches.',
            },
            {
              do: 'Slide the third strip one letter to the right',
              ask: 'Now the columns match again. What did you just add to the third sequence?',
              replies: ['A gap, for a base it lost', 'A mutation', 'A new species'],
              right: 0,
              why: 'Sliding it is the same as inserting a gap. That species lost a base, or the others gained one. Alignment finds where.',
            },
            {
              do: 'Look at the ragged ends',
              see: 'Two strips are longer at the far end. Those columns have letters for only two species, so they cannot be compared across all four.',
            },
            {
              do: 'Decide what to do with the ends',
              ask: 'What should you do with columns that only some species have?',
              replies: ['Trim them off so every column has every species', 'Fill them with As', 'Keep them; more is always better'],
              right: 0,
              why: 'Columns missing for most species add noise, not information. Trimming the ends to where every sequence starts and stops is standard practice.',
            },
          ],
          record: 'In your own words: why does a single missing base matter so much to an alignment?',
          after: 'One gap, missed, shifts every letter after it. That is why you always look at an alignment by eye before you trust it.',
        },
      },
      { say: 'Step three: check by eye. An alignment of one gene in related species is mostly matching columns. A block of chaos means a bad sequence.' },
      {
        solve: {
          title: 'Count the differences yourself',
          prompt: 'Two aligned stretches: `ATGACCAACATTCGAAAATC` and `ATGACTAACATCCGAAAGTC`. Count the sites that differ and give the p-distance in percent.',
          answer: 15,
          unit: '%',
          accept: ['0.15', '3/20'],
          hints: [
            'Compare letter by letter. There are 20 sites. Look near positions 6, 12 and 18.',
            'There are 3 differences. 3 ÷ 20 = 0.15.',
          ],
          solution: 'The sequences differ at sites 6 (C/T), 12 (T/C) and 18 (A/G): 3 of 20 sites, a p-distance of 0.15, or 15%.',
          after: 'Fifteen percent. Check two pairs of your own sequences this way, on a short stretch, and compare with what MEGA reports.',
        },
      },
      {
        say: 'Step four: the tree. In MEGA choose Phylogeny, then Construct/Test Neighbor-Joining Tree. It computes distances and joins neighbors step by step.',
        board: {
          title: 'Neighbor-Joining, in one breath',
          lines: [
            'Compute all pairwise distances (your 28 pairs)',
            'Join the best pair: close together, far from the rest',
            'Treat them as one, recompute; repeat until all join',
            'Fast and good for a first tree',
            'Settings: p-distance or a model; gaps: pairwise deletion',
          ],
        },
      },
      {
        check: {
          ask: 'Your tree puts the outgroup in the middle of the ingroup. What is the most likely problem?',
          replies: [
            'The tree has not been rooted on the outgroup yet',
            'Evolution went backward',
            'The outgroup is the ancestor of the others',
          ],
          right: 0,
          why: 'Neighbor-Joining draws an unrooted tree. Until you root it on the outgroup, the drawing can place it anywhere. Root it, and the rest falls into order.',
        },
      },
      { say: 'Step five: in the tree window, select the outgroup’s branch and choose "Root". Now the tree reads from old to new. Save the tree file and an image.' },
      {
        say: 'Before you stare at the tree, read the distance matrix itself. It holds the raw answer to your question, in plain numbers.',
        board: {
          title: 'Reading your distance matrix',
          lines: [
            'Find your key species’ row',
            'The smallest number in it = its closest relative',
            'The outgroup should be far from everyone',
            'If not, check that record before going on',
          ],
        },
      },
      { say: 'Distances well under 1% between species are worth a second look too. Two records that close may be one species under two names.' },
      {
        solve: {
          title: 'A distance from your matrix',
          prompt: 'In a 1,140-site cytochrome b alignment, a whale and a hippo differ at 182 sites. What is their p-distance in percent? One decimal place.',
          answer: 16,
          tolerance: 0.1,
          unit: '%',
          accept: ['0.16', '16.0'],
          hints: [
            'p-distance = differing sites ÷ sites compared.',
            '182 ÷ 1,140 = 0.1596.',
          ],
          solution: '182 ÷ 1,140 = 0.160, so 16.0%. Compare it with the whale-cow distance in the same matrix: the smaller number is the closer pair.',
          after: 'Sixteen percent. Read the matrix like that for your own question, before you even look at the tree.',
        },
      },
      { say: 'Mistakes I see every year: a sequence pasted in backward, the wrong gene from a mislabeled record, and forgetting to root. Check for all three.' },
      { say: 'A wrong gene is easy to spot: its length is far off, or the record’s title names another gene. Read every title before you download.' },
      { say: 'A sequence pasted in backward shows as a row that matches almost nothing. MEGA can reverse-complement it; then align again.' },
      {
        check: {
          ask: 'One species’ row in your alignment matches almost no column, though it should be a close relative. What do you check first?',
          replies: [
            'Whether the sequence is reversed, or is a different gene',
            'Whether that species evolved unusually fast',
            'Whether to drop all the other species',
          ],
          right: 0,
          why: 'A close relative should match well. A row of chaos is almost always a data problem: a reverse-complement, or the wrong gene from the record.',
        },
      },
      {
        note: {
          prompt: 'Write down every setting you chose today: alignment method, distance, gap handling, tree method and outgroup.',
          example: 'Aligned with MUSCLE in MEGA, trimmed to 1,140 sites. Neighbor-Joining, p-distance, pairwise deletion. Rooted on horse.',
        },
      },
      { pause: 'Any questions about downloading, aligning or building? Ask now. Next time we test how much to trust what you built.' },
      { say: 'Your homework is the real build. Save the alignment, the tree file and an image of the tree, all in your project folder.' },
    ],
    recap: [
      'Download each sequence as FASTA, give it a short name, and log its accession number.',
      'Align with MUSCLE or Clustal, trim ragged ends, and look at the alignment by eye before trusting it.',
      'Build a Neighbor-Joining tree from the distances and root it on the outgroup.',
      'Write down every setting; check for reversed sequences, wrong genes and a missing root.',
    ],
    words: [
      { term: 'alignment', means: 'lining up sequences so each column holds sites descended from one ancestral site' },
      { term: 'gap', means: 'a dash in an alignment where one sequence lacks bases the others have' },
      { term: 'Neighbor-Joining', means: 'a fast method that builds a tree from a distance matrix by joining pairs of neighbors step by step' },
      { term: 'distance matrix', means: 'a table of the distance between every pair of sequences' },
      { term: 'reverse complement', means: 'a DNA sequence read backward with each base swapped for its partner' },
      { term: 'rooting', means: 'fixing the tree’s oldest point, usually on the branch to the outgroup' },
    ],
    homework: {
      deed: 'Build your first gene tree in MEGA or a browser tool',
      how: '1. Download every sequence in your plan as FASTA from NCBI and log each accession.\n2. Put them in one file with short names.\n3. Align them in MEGA (MUSCLE) or Clustal Omega, and trim the ragged ends.\n4. Check two pairs by hand on a 20-base stretch.\n5. Build a Neighbor-Joining tree and root it on your outgroup.\n6. Save the alignment, the tree file, an image and your settings in the project folder.',
      link: 'https://www.megasoftware.net',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bio302-15',
    title: 'Your project: test and improve your tree',
    minutes: 14,
    goals: [
      'Measure how well each branch is supported with a bootstrap',
      'Check your tree against a second method and the published tree',
      'Fix the weak spots and record every change',
    ],
    steps: [
      {
        say: 'You have a tree. Now the real science: how much should anyone trust it? Today you test it three ways and make it better.',
        board: {
          title: 'BIO 302 · Your project: test and improve',
          lines: [
            'Test 1: bootstrap support on every branch',
            'Test 2: a second method (Maximum Likelihood)',
            'Test 3: compare with the published tree',
            'Improve: fix data, add species, record changes',
          ],
        },
      },
      { say: 'A tree always comes out, even from bad data. The software never says "I am not sure". So you must ask that question yourself.' },
      {
        say: 'The bootstrap asks: with slightly different sites, would this branch still appear? It resamples your columns and rebuilds the tree many times.',
        board: {
          title: 'The bootstrap',
          lines: [
            'Pick columns at random, with replacement, to the same length',
            'Build a tree; repeat 500 or 1,000 times',
            'Support = % of trees that contain the branch',
            'About 70% or more: often taken as fair support',
            'In MEGA: Test of Phylogeny → Bootstrap',
          ],
        },
      },
      {
        lab: {
          title: 'A bootstrap by hand with column cards',
          at: 0,
          intro: 'Come to the demonstration table. Each card is one column of an alignment for four species. Ten cards, ten sites. Let us resample them.',
          steps: [
            {
              do: 'Read the ten cards',
              see: 'Six cards group A with B. Two group A with C. Two show no pattern. The tree from all ten puts A with B.',
            },
            {
              do: 'Draw ten cards with replacement and build a tree',
              see: 'This draw holds five A-with-B cards, three A-with-C and two blanks. The tree still puts A with B.',
            },
            {
              do: 'Repeat the draw nine more times',
              see: 'A with B wins in 8 of the 10 draws. In 2 draws, by chance, A-with-C cards outnumber them.',
            },
            {
              do: 'Score the branch',
              ask: 'What is the bootstrap support for the A + B branch?',
              replies: ['80%', '60%', '100%'],
              right: 0,
              why: 'A + B appeared in 8 of 10 resampled trees: 80%. The two conflicting cards make it less than certain.',
            },
          ],
          record: 'In your own words: why does a branch backed by only a few sites get lower bootstrap support?',
          after: 'MEGA does exactly this a thousand times in a minute. The numbers on your branches are those percentages.',
        },
      },
      {
        solve: {
          title: 'Read a bootstrap value',
          prompt: 'You ran 1,000 bootstrap replicates. The branch joining whale and hippo appeared in 730 of the resampled trees. What is its bootstrap support, in percent?',
          answer: 73,
          unit: '%',
          accept: ['0.73'],
          hints: [
            'Support = trees with the branch ÷ all trees.',
            '730 ÷ 1,000.',
          ],
          solution: '730 ÷ 1,000 = 0.73, so 73% support: fair, not strong. Report it, and look at which sites disagree.',
          after: 'Seventy-three. Fair support. Say so plainly in your report; do not round it up to certainty.',
        },
      },
      { say: 'A common mistake: reading bootstrap as the chance the branch is true. It is not. It measures how steady the branch is when your data are resampled.' },
      { say: 'Low support often has a plain cause: too few sites that vary, or a branch so short that few changes happened on it. More data can help.' },
      {
        check: {
          ask: 'A branch in your tree has 38% bootstrap support. How should you treat it?',
          replies: [
            'As poorly supported: your data do not settle it',
            'As 38% likely to be true',
            'As wrong, so reverse it',
          ],
          right: 0,
          why: 'Low support means the data are not decisive about that branch. It is not a probability, and it does not mean the opposite branch is right.',
        },
      },
      {
        say: 'Test two: build the tree again with a different method, Maximum Likelihood. If both methods agree on a branch, that branch is sturdier.',
        board: {
          title: 'Second method and the published tree',
          lines: [
            'MEGA: Construct Maximum Likelihood Tree',
            'Let MEGA pick a model ("Find Best DNA Model")',
            'Branches that agree across methods: sturdier',
            'Open Tree of Life: the published consensus',
            'Where you differ: is it your data or a real puzzle?',
          ],
        },
      },
      { say: 'Test three: look up your species on the Open Tree of Life and on TimeTree. Your tree does not have to match, but every difference needs a reason.' },
      { say: 'One gene tells one gene’s history, and it can differ from the species’ history. Experts use many genes. Say that in your report when it applies.' },
      {
        say: 'Then improve, and log every change. A change you cannot explain is a change you should not make.',
        board: {
          title: 'Improving the tree: a change log',
          lines: [
            'Replace a partial or odd sequence; note why',
            'Add a second record of a doubtful species',
            'Add a species to break up a long branch',
            'Rerun the bootstrap after each change',
            'Never drop a species just because it disagrees',
          ],
        },
      },
      {
        solve: {
          title: 'A rough date from a calibrated pair',
          prompt: 'TimeTree gives 50 million years for a pair in your tree with a p-distance of 0.20. Another pair has a p-distance of 0.12. Assuming a steady clock, about how many million years ago did it split?',
          answer: 30,
          unit: 'million years',
          hints: [
            'Rate = 0.20 ÷ 50 million years = 0.004 per million years.',
            'Time = 0.12 ÷ 0.004.',
          ],
          solution: 'Rate = 0.20 ÷ 50 = 0.004 per million years. Time = 0.12 ÷ 0.004 = 30 million years. Give it as rough: one gene, one calibration, and p-distance saturates over long times.',
          after: 'About thirty million years, said as rough. Check it against TimeTree for that pair and note the gap.',
        },
      },
      { say: 'Last test: give your data log and settings to a friend and ask them to rebuild one branch. If they can, your work is reproducible.' },
      { say: 'That is why scientists publish their accession numbers and settings. A tree no one else can rebuild is a picture, not a result.' },
      {
        check: {
          ask: 'Your gene tree puts a species somewhere the published tree does not, with 95% bootstrap support. What is the best next step?',
          replies: [
            'Check that record: a second sequence of that species, and its title',
            'Move the species by hand to match the published tree',
            'Delete the species from the tree',
          ],
          right: 0,
          why: 'Strong support for a surprise usually means a data problem, such as a mislabeled record. Check it with a second sequence. Never move or drop a species to make the answer look right.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a tree trustworthy, beyond the fact that the software drew one?',
          look: ['bootstrap', 'support', 'method', 'published', 'reproduce'],
          model: 'Its branches have strong bootstrap support, a second method agrees, it is consistent with published trees or the differences are explained, and someone else can rebuild it from the data log.',
        },
      },
      { pause: 'Any questions about bootstrap, the second method or your change log? Ask now. Next time you finish and show the work.' },
      { say: 'Your homework: run all three tests on your tree, improve what you can, and keep the change log honest. Then it is ready to show.' },
    ],
    recap: [
      'Bootstrap support is the share of resampled trees that keep a branch; about 70% or more is often taken as fair.',
      'Bootstrap is not the probability a branch is true. Low support means the data do not settle it.',
      'Check with a second method (Maximum Likelihood) and against Open Tree of Life and TimeTree.',
      'Improve by fixing data, not by moving species. Log every change so others can reproduce the tree.',
    ],
    words: [
      { term: 'bootstrap', means: 'resampling alignment columns many times to see how often each branch reappears' },
      { term: 'Maximum Likelihood', means: 'a method that finds the tree that makes the observed DNA most probable under a model' },
      { term: 'substitution model', means: 'a set of rules for how often each kind of DNA change happens, used to correct distances' },
      { term: 'gene tree', means: 'the history of one gene, which can differ from the history of the species' },
      { term: 'reproducible', means: 'able to be repeated by someone else from the same data and steps' },
      { term: 'change log', means: 'a dated record of every change made to a project and why' },
    ],
    homework: {
      deed: 'Test your tree: bootstrap, second method, published tree',
      how: '1. Run a bootstrap of 500 or 1,000 replicates on your tree and save the tree with support values.\n2. Build a Maximum Likelihood tree and note which branches agree.\n3. Look up your species on the Open Tree of Life and TimeTree, and list every difference.\n4. Fix one data problem if you find one, rerun, and log the change.\n5. Write three lines: the best-supported result, the weakest branch, and one difference from the published tree with its likely reason.',
      link: 'https://tree.opentreeoflife.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bio302-16',
    title: 'Your project: finish, show and name it',
    minutes: 14,
    goals: [
      'Make a clear tree figure and a one-page report',
      'Write a results paragraph with support values and an honest limit',
      'Name the project on a résumé and plan what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. You have a tested tree. Today you make it something you can show: a figure, a page, a line on a résumé and an answer in an interview.',
        board: {
          title: 'BIO 302 · Your project: finish and show',
          lines: [
            'The figure: a clean, labeled tree',
            'The one-page report',
            'The project folder: data, log, settings',
            'Your résumé line and interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The figure first. A reader should understand it without you in the room. Here is what every good tree figure has.',
        board: {
          title: 'A good tree figure',
          lines: [
            'Species names in full, italic scientific names',
            'Rooted, with the outgroup labeled',
            'Bootstrap values on the branches (e.g. ≥ 50 shown)',
            'A scale bar: substitutions per site',
            'A caption: gene, species count, method, replicates',
          ],
        },
      },
      { say: 'MEGA can export a clean image. The free web tool iTOL makes fine figures too. Either way, check that every name is spelled right.' },
      {
        say: 'Then the one-page report. It is short on purpose. A busy reader should get the whole story from it in two minutes.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and prediction',
            'Methods: gene, species, sources, alignment, tree method',
            'Results: the figure, and one paragraph with numbers',
            'Limits: one gene, sample size, any odd records',
            'Next step: what you would do with more time',
          ],
        },
      },
      {
        solve: {
          title: 'How much of the tree is well supported?',
          prompt: 'Your tree shows support values on 6 branches. Four of them have 70% or more. What percent of the branches are well supported? One decimal place.',
          answer: 66.7,
          tolerance: 0.1,
          unit: '%',
          accept: ['2/3', '0.667'],
          hints: [
            'Well supported ÷ all branches with values.',
            '4 ÷ 6 = 0.667.',
          ],
          solution: '4 ÷ 6 = 0.667, so 66.7% of the branches are well supported. A sentence like that tells a reader how solid the whole tree is.',
          after: 'Two thirds. Put that number in your results paragraph.',
        },
      },
      { say: 'In the results paragraph, give the answer to your question with its support, then the limit. Never write that a tree proves anything.' },
      {
        code: {
          title: 'The results paragraph',
          kind: 'write',
          prompt: 'Write the results paragraph for your report: the gene and species, what the tree shows, a bootstrap value, and one honest limit. Use the whale example if your own is not ready.',
          starter: 'My tree proves that whales are basically hippos.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Names the gene', uses: '\\b(cytochrome b|cytb|COI|rbcL|matK|gene)\\b', flags: 'i' },
            { name: 'Gives a support value', uses: '\\d+\\s?%[^.]*\\b(bootstrap|support)|\\b(bootstrap|support)[^.]*\\d+\\s?%', flags: 'i' },
            { name: 'Names a limit', uses: '\\b(one gene|single gene|limit|only \\w+ species|small sample)\\b', flags: 'i' },
            { name: 'Does not claim proof', lacks: '\\b(proves?|proven|definitely|basically)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you built: “A Neighbor-Joining tree of cytochrome b from eight mammals…”.',
            'Then the finding with its bootstrap value, and end with the limit: one gene, a few species.',
          ],
          solution: 'A Neighbor-Joining tree of cytochrome b from eight mammals, rooted on the horse, places the whales closest to the hippo, with 73% bootstrap support. The Maximum Likelihood tree agrees, and so does the Open Tree of Life. This result rests on one gene and only eight species, so the support is fair rather than strong.',
          review: 'Look for the gene and species, a clear finding, a support value, agreement or disagreement with a second check, an honest limit and no claim of proof.',
          after: 'That paragraph says what you did, what you found and how far to trust it. That is how scientists write.',
        },
      },
      { say: 'Your project folder is part of the result: the sequences, data log, alignment, tree files, settings, change log and report.' },
      { say: 'Add a short README that says what each file is. Share the folder by link, or on GitHub if you use it. Now anyone can rebuild your tree.' },
      {
        say: 'Now name it. A résumé line has a strong verb, what you did, a number and a result. An interview answer has four beats.',
        board: {
          title: 'Naming the project',
          lines: [
            'Built a phylogenetic tree of 8 mammals from NCBI',
            'cytochrome b sequences in MEGA (NJ + ML, 1,000 bootstraps);',
            'placed whales with hippos at 73% support',
            'Interview: question → method → finding → next step',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a project." Which opening is strongest?',
          replies: [
            'I asked if whales are closer to hippos or cows, and tested it with a gene tree I built',
            'I did some stuff with DNA on a website',
            'Evolution is really interesting to me',
          ],
          right: 0,
          why: 'Lead with the question and what you did about it. It shows you can plan and carry out a piece of real analysis. Then give the finding and the next step.',
        },
      },
      { say: 'This project shows real skills: database searching, sequence alignment, tree building, statistical support and clear writing.' },
      { say: 'Bioinformatics, public health and conservation jobs ask for exactly these. Name them in your interview, plainly.' },
      {
        say: 'And what comes next? Here are good, free next steps, from easiest to hardest. Pick one that pulls at you.',
        board: {
          title: 'What to learn next',
          lines: [
            'More genes: build a tree from two genes and compare',
            'BLAST an unknown sequence to identify it',
            'Rosalind: free bioinformatics problems, step by step',
            'R or Python for trees (the ape or Biopython packages)',
            'A course in bioinformatics or a museum volunteer post',
          ],
        },
      },
      {
        check: {
          ask: 'Why include your data log and settings with the report, not just the picture of the tree?',
          replies: [
            'So anyone can check and rebuild your work',
            'To make the folder look bigger',
            'Because the software requires it',
          ],
          right: 0,
          why: 'Reproducibility is what makes a tree evidence. The accession numbers and settings let a reader repeat every step and test your result.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe your project in four beats, the way you would in an interview.',
          look: ['question', 'method', 'found', 'support', 'next'],
          model: 'I asked whether whales are closer to hippos or cows. I built a tree from cytochrome b of eight mammals in MEGA. It placed whales with hippos at 73% support. Next I would add more genes.',
        },
      },
      { pause: 'Any last questions, about the report, the résumé line or what to learn next? Ask now. Then go and finish it.' },
      { say: 'That is BIO 302. You can compute selection and drift, measure a split, build and test a tree, and use all of it at work. Well done.' },
    ],
    recap: [
      'A tree figure needs full names, a root, bootstrap values, a scale bar and a caption with gene, species and method.',
      'A one-page report: question, methods, figure, a results paragraph with support values, limits and a next step.',
      'Share a project folder with data, log, settings and a README so anyone can rebuild it.',
      'Résumé line: verb, what, number, result. Next: more genes, BLAST, Rosalind, R or Python, a course.',
    ],
    words: [
      { term: 'scale bar', means: 'a line on a tree figure showing how much change a branch length stands for' },
      { term: 'caption', means: 'the text under a figure saying what it shows and how it was made' },
      { term: 'README', means: 'a short file explaining what each file in a project folder is' },
      { term: 'bioinformatics', means: 'the use of computers to store, compare and analyze biological data such as DNA' },
      { term: 'BLAST', means: 'a free NCBI tool that finds sequences in the database similar to one you give it' },
    ],
    homework: {
      deed: 'Finish your tree report, share it, and write your résumé line',
      how: '1. Export a clean tree figure with names, root, bootstrap values, a scale bar and a caption.\n2. Write the one-page report: question, methods, figure, results paragraph, limits, next step.\n3. Put the sequences, data log, alignment, tree files, settings, change log and report in one folder with a README.\n4. Write your résumé line and practice the four-beat answer aloud once.\n5. Send the report to one real person and ask them one question about it.',
      link: 'https://rosalind.info',
    },
  },
];

export const EXAM = [
  {
    ask: 'In 200 butterflies, 98 are RR, 84 are Rr and 18 are rr. What is the frequency of the r allele?',
    replies: ['0.09', '0.30', '0.42', '0.18'],
    right: 1,
    why: 'r copies = 84 + 2(18) = 120 of 400 alleles = 0.30. Counting only the rr butterflies (0.09), or forgetting the heterozygotes’ r allele, are the usual slips.',
  },
  {
    ask: 'A population is at Hardy-Weinberg equilibrium and 16% have a recessive trait (aa). What share are carriers (Aa)?',
    replies: ['16%', '24%', '36%', '48%'],
    right: 3,
    why: 'q² = 0.16, so q = 0.4 and p = 0.6. Carriers are 2pq = 2 × 0.6 × 0.4 = 0.48, or 48%. Note that carriers outnumber the people who show the trait.',
  },
  {
    ask: 'Resistant bacteria take over a hospital ward after heavy antibiotic use. What best describes what happened?',
    replies: [
      'Resistant cells that were already there survived and multiplied',
      'The drug taught each bacterium to resist it',
      'Bacteria decided to change their genes',
      'The drug caused the resistance mutation',
    ],
    right: 0,
    why: 'Selection sorts variation that already exists. The antibiotic does not make the resistance mutation. It removes the sensitive cells and leaves the resistant ones to reproduce.',
  },
  {
    ask: 'A rare plant has 15 individuals left, and its allele frequencies keep jumping around from year to year with no pattern. Which force is most likely at work?',
    replies: ['Strong natural selection', 'Large-scale gene flow', 'Genetic drift', 'Heterozygote advantage'],
    right: 2,
    why: 'Large random swings in a tiny population are the signature of drift. Selection would push in a consistent direction.',
  },
  {
    ask: 'A few mainland birds fly to an island every generation and breed with the residents. Over time, what happens to the genetic difference between island and mainland?',
    replies: ['It grows larger', 'It shrinks', 'It stays exactly the same', 'It becomes random'],
    right: 1,
    why: 'Gene flow mixes the two gene pools, so they become more alike. Isolation is what lets populations diverge.',
  },
  {
    ask: 'In parts of Africa with malaria, the sickle cell allele stays common even though two copies cause disease. Why?',
    replies: [
      'Mutation keeps making it faster than it is removed',
      'Drift in small villages',
      'The allele spreads only by migration',
      'Carriers with one copy resist severe malaria, so they have higher fitness',
    ],
    right: 3,
    why: 'People with one copy are protected from severe malaria and are not sick, so selection keeps the allele around. This is heterozygote advantage.',
  },
  {
    ask: 'Two beetle populations on different mountains look identical. Brought together, they mate and produce fertile young. By the biological species concept, they are…',
    replies: ['One species', 'Two species, since they live apart', 'Two species, since mountains are barriers', 'Impossible to classify'],
    right: 0,
    why: 'Living apart is not reproductive isolation. If they interbreed in the lab and the offspring are fertile, they pass the biological species test.',
  },
  {
    ask: 'A plant doubles its chromosome set in one generation and can no longer breed with its parents, though it grows beside them. This is…',
    replies: ['Allopatric speciation', 'A founder effect', 'Sympatric speciation by polyploidy', 'Gene flow'],
    right: 2,
    why: 'A new species formed in the same place, with no geographic barrier, through polyploidy. Many flowering plants arose this way, including bread wheat.',
  },
  {
    ask: 'A bone fragment has 6.25% of its original carbon-14. The half-life is 5,730 years. About how old is it?',
    replies: ['11,460 years', '22,920 years', '34,380 years', '5,730 years'],
    right: 1,
    why: '6.25% is 1/16, which is 4 half-lives. 4 × 5,730 = 22,920 years. Carbon-14 dating works only back to about 50,000 years.',
  },
  {
    ask: 'On a tree, species X and Y share a node that is more recent than the node they share with Z. Which is true?',
    replies: [
      'X descends from Y',
      'Z is the oldest living species',
      'Y and Z are the closest kin',
      'X and Y are more closely related to each other than either is to Z',
    ],
    right: 3,
    why: 'Relatedness is measured by how recent the shared ancestor is. X and Y share one more recently, so they are closer to each other. Neither descends from the other, and Z is as old as its living kin.',
  },
  // ── units 2–4 ──
  {
    ask: 'You test one gene with two alleles against Hardy-Weinberg, using three genotype classes, and get χ² = 6.2. What do you conclude?',
    replies: [
      'The data fit Hardy-Weinberg well',
      'You need two degrees of freedom, so the cutoff is 5.99 and it fits',
      'The departure is bigger than chance alone would give; something is acting',
      'The population is proven to be evolving by selection',
    ],
    right: 2,
    why: 'With one degree of freedom the cutoff is 3.84, and 6.2 is past it. That shows a real departure, but not which cause: selection, inbreeding or mixed samples must be checked.',
  },
  {
    ask: 'Two ponds each fit Hardy-Weinberg perfectly, but their snails pooled together show far too few heterozygotes. Why?',
    replies: [
      'Two different gene pools were counted as one (the Wahlund effect)',
      'The heterozygotes died when the samples were mixed',
      'Pooling always adds heterozygotes',
      'Gene flow between the ponds',
    ],
    right: 0,
    why: 'Each pond is in equilibrium, but at different allele frequencies. Treating them as one population makes heterozygotes look scarce. Always check where samples came from.',
  },
  {
    ask: 'A lethal recessive allele has q = 0.1. Using t = 1/qₜ − 1/q₀, how many generations until q falls to 0.02?',
    replies: ['8', '10', '50', '40'],
    right: 3,
    why: '1/0.02 − 1/0.1 = 50 − 10 = 40 generations. Selection slows as the allele gets rare, because most copies hide in healthy carriers.',
  },
  {
    ask: 'A neutral mutation appears as one copy in a population of 100 diploid individuals. What is the chance drift eventually fixes it?',
    replies: ['1%', '0.5%', '50%', '10%'],
    right: 1,
    why: '100 diploids carry 200 copies. One copy is 1/200 = 0.5%, and a neutral allele fixes with a chance equal to its frequency.',
  },
  {
    ask: 'An island population has p = 0.8 and the mainland p = 0.4. HS = 0.40 and HT = 0.48. What is FST?',
    replies: ['0.08', '0.40', 'About 0.17', '0.83'],
    right: 2,
    why: 'FST = (HT − HS) / HT = 0.08 / 0.48 ≈ 0.17. About a sixth of the variation lies between the two populations: great differentiation by Wright’s guide.',
  },
  {
    ask: 'A branch on your tree has 73% bootstrap support. What does that number mean?',
    replies: [
      'There is a 73% chance the branch is true',
      '73% of the DNA sites support it',
      'The branch is 73% as long as the others',
      'The branch appeared in 73% of trees built from resampled columns',
    ],
    right: 3,
    why: 'Bootstrap resamples the alignment’s columns and rebuilds the tree many times. 73% is how often the branch came back: fair support, not a probability of truth.',
  },
  {
    ask: 'A gut population starts 1% resistant (odds 1/99). Under the drug, resistant cells have relative fitness 2. About what share is resistant after 3 generations?',
    replies: ['About 7.5%', 'About 8.1%', '6%', '3%'],
    right: 0,
    why: 'The odds double each generation: 1/99 × 8 = 8/99. The share is 8 ÷ (99 + 8) ≈ 7.5%. 8.1% reads the odds as the share. Bacteria pass generations in hours.',
  },
  {
    ask: 'A breeding program has 10 males and 40 females. Using Ne = 4·Nm·Nf / (Nm + Nf), what is its effective size?',
    replies: ['50', '32', '25', '16'],
    right: 1,
    why: 'Ne = 4 × 10 × 40 / 50 = 32. Fifty animals drift like 32, because the few males pass on half of all the genes.',
  },
  {
    ask: 'Five Salmonella isolates from patients in three counties are 0–4 SNPs apart. What should the lab tell the epidemiologist?',
    replies: [
      'One patient infected the others',
      'The source food is proven',
      'They are unrelated cases',
      'They likely share a recent source, to be confirmed by interviews and tracebacks',
    ],
    right: 3,
    why: 'Genomes that close point to one recent source. A genome cannot name the food or who infected whom; epidemiology confirms it.',
  },
  {
    ask: 'Why does the EPA require a refuge of non-Bt corn beside Bt corn?',
    replies: [
      'So pests eat the refuge instead of the Bt corn',
      'To make the Bt toxin stronger',
      'So rare resistant survivors mate with susceptible pests, keeping resistance rare',
      'To give farmers a spare crop if Bt fails',
    ],
    right: 2,
    why: 'The refuge makes many susceptible adults. Rare resistant survivors mostly mate with them, and with recessive resistance their young die on Bt, so the allele stays rare.',
  },
];
