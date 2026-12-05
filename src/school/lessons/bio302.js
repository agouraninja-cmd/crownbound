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
];
