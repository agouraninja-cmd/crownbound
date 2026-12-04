// CROP 302 — Plant Breeding & Biotechnology. Professor Adaeze Obiora, the Soil & Seed Room (the
// Glasshouse, Greenmantle). Heredity and how breeders improve crops; hybrids, selection and
// field trials; genetic engineering and gene editing explained fairly; and the seed business,
// patents and choosing traits. Its stations: 0 the demonstration table (the hybrid pots, the
// paper-strip model of gene editing), 1 the soil pit (not used), 2 the seed trays (Zuri: the
// albino seedlings, a germination test). The numbers in the problems are made up for the
// lesson. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'crop302-1',
    title: 'Heredity and how breeders improve crops',
    minutes: 13,
    goals: [
      'Explain dominant and recessive alleles and predict a cross with a Punnett square',
      'Tell a trait of one gene from a trait of many genes',
      'Describe the three things a breeder needs to improve a crop',
    ],
    steps: [
      {
        say: "Welcome to plant breeding. I'm Professor Obiora. Every crop on your plate was changed by people choosing which plants got to have children.",
        board: {
          title: 'CROP 302 · Lesson 1: Heredity',
          lines: [
            'Genes, alleles, dominant and recessive',
            'Predicting a cross: the Punnett square',
            'Traits of one gene and traits of many',
            'What a breeder needs to improve a crop',
          ],
        },
      },
      { say: 'A gene is a stretch of DNA that carries one instruction. Genes sit on chromosomes. Corn, soybeans and peas have two sets of chromosomes, one from each parent.' },
      {
        say: 'So a plant has two copies of each gene, and the two copies can be different versions. Those versions are called alleles.',
        board: {
          title: 'The words of heredity',
          lines: [
            'Allele: one version of a gene (T tall, t short)',
            'Genotype: the two alleles a plant carries (TT, Tt, tt)',
            'Phenotype: what you can see (tall or short)',
            'Homozygous: two same (TT, tt) · heterozygous: Tt',
            'Dominant allele shows when present; recessive hides',
          ],
        },
      },
      { say: 'In the 1860s a monk named Gregor Mendel crossed pea plants in his garden and counted the offspring. That count is where this all starts.' },
      { say: 'Say tall is dominant. A plant with TT is tall, and a plant with Tt is tall too, because one T is enough. Only tt is short.' },
      {
        check: {
          ask: 'In peas, purple flowers (P) are dominant to white (p). A plant has genotype Pp. What color are its flowers?',
          replies: ['Purple', 'White', 'Pale purple, halfway between', 'Purple and white speckled'],
          right: 0,
          why: 'The dominant allele shows whenever it is present. Pp has one P, so the flowers are purple. The p allele is carried quietly and can reappear in the next generation.',
        },
      },
      {
        say: 'Now predict a cross. Each parent gives one allele, chosen at random. A Punnett square lays out every combination. Cross two Tt plants.',
        board: {
          title: 'Tt × Tt',
          lines: [
            '      T    t',
            '  T   TT   Tt',
            '  t   Tt   tt',
            'Genotypes: 1 TT : 2 Tt : 1 tt',
            'Phenotypes: 3 tall : 1 short',
          ],
        },
      },
      { say: 'Three-to-one is the famous ratio. It is a probability, not a promise: any one seed has a one-in-four chance of being short.' },
      {
        say: 'A breeder uses the square to read hidden alleles. Cross a tall plant with a short tt plant. Any short offspring mean the tall parent was Tt, not TT.',
        board: {
          title: 'The test cross',
          lines: [
            'Unknown tall parent × short parent (tt)',
            'All offspring tall → parent was TT',
            'Some offspring short → parent was Tt',
            'The tt plant can only give a t, so it reveals',
          ],
        },
      },
      {
        lab: {
          title: 'The albino seedlings',
          at: 2,
          intro: 'Come over to the seed trays. Zuri planted seed from one ordinary-looking corn ear, and something odd came up. Let us count it.',
          steps: [
            {
              do: 'Look at the tray two weeks after planting',
              see: 'Most seedlings are green. Some are pure white. They cannot make chlorophyll, so they live on the seed’s food for a week or two and then die.',
            },
            {
              do: 'Count the seedlings',
              ask: 'Zuri counts 74 green and 26 white from the 100 seeds. Which ratio is the closest?',
              replies: ['1 green to 1 white', '3 green to 1 white', '1 green to 3 white'],
              right: 1,
              why: '74 to 26 is about 2.85 to 1, very near 3 to 1. Counts never hit the ratio exactly, but 3 to 1 is the classic sign of one recessive gene.',
            },
            {
              do: 'Work out the parent plants',
              ask: 'White seedlings need two copies of the recessive allele, a. The ear’s parent plants were green. What were their genotypes?',
              replies: ['Both homozygous dominant (AA)', 'Both heterozygous (Aa)', 'Both homozygous recessive (aa)'],
              right: 1,
              why: 'A green plant has at least one A. To have white children, both parents had to carry a hidden a, so both were Aa, and one quarter of seed came out aa.',
            },
            {
              do: 'Cross a green AA plant with an Aa plant',
              ask: 'Will any seedlings of this cross be white?',
              replies: ['None: every seedling gets an A from the AA parent', 'Half of them', 'One quarter of them'],
              right: 0,
              why: 'The AA parent can only give an A. Every seedling gets at least one A, so all are green. Half of them carry a hidden a, but none can show it.',
            },
          ],
          record: 'In your own words: how can two green parents have white children?',
          after: 'Breeders see this all the time. Some plants carry recessive traits for generations before two carriers meet.',
        },
      },
      { say: 'Not every trait is like this. Flower color in peas is one gene. Yield, height and drought tolerance are shaped by many genes and the weather.' },
      {
        say: 'A plant’s performance is its genes plus its environment, and that is why a good breeder tests everywhere.',
        board: {
          title: 'One gene, or many',
          lines: [
            'One gene: clear classes (purple or white)',
            'Many genes: a smooth range (low to high yield)',
            'Phenotype = genes + environment',
            'Heritability: how much of the variation is genetic',
          ],
        },
      },
      {
        solve: {
          title: 'Predicting a cross',
          prompt: 'Round (R) is dominant to wrinkled (r) in peas. Two Rr plants are crossed and 400 seeds result. About how many seeds do you expect to be wrinkled?',
          answer: 100,
          tolerance: 0.5,
          unit: 'seeds',
          hints: [
            'Only rr is wrinkled. Draw the Punnett square for Rr × Rr and count the rr box.',
            'One box in four is rr, so one quarter of the 400 seeds.',
          ],
          solution: 'Rr × Rr gives RR, Rr, Rr, rr, so one in four seeds is rr, which is wrinkled. One quarter of 400 is 100 seeds. The other 300 are round.',
          after: 'That is a prediction, so the real count may be 95 or 108. Breeders compare counts like this to know what a parent is carrying.',
        },
      },
      {
        check: {
          ask: 'A tall plant is crossed with a short (tt) plant. Half of the offspring are tall and half are short. What was the tall parent’s genotype?',
          replies: ['Homozygous tall, TT', 'Heterozygous tall, Tt', 'Short, tt', 'It cannot be known'],
          right: 1,
          why: 'Short offspring need a t from each parent. The tall parent gave a t half the time, so it must have been Tt. A TT parent would have given only tall offspring.',
        },
      },
      {
        say: 'To improve a crop, a breeder needs three things: variation to choose from, a way to pick the best plants, and a way to multiply them.',
        board: {
          title: 'What a breeder needs',
          lines: [
            '1. Variation: different plants to start with',
            '2. Selection: choose the best for the goal',
            '3. Reproduction: multiply the chosen ones, stably',
            'Goals: yield, disease resistance, quality, standability',
          ],
        },
      },
      { say: 'Crops differ in how they reproduce. Wheat and soybeans mostly pollinate themselves. Corn is cross-pollinated by wind. That decides how you breed it.' },
      {
        explain: {
          ask: 'In your own words: why can two plants that look the same have different genotypes?',
          look: ['dominant', 'recessive', 'phenotype', 'genotype'],
          model: 'A dominant allele hides a recessive one. A TT plant and a Tt plant both look tall, but one carries a hidden t that can show up in offspring. The look is the phenotype and the allele pair is the genotype.',
        },
      },
      { pause: PAUSE },
      { say: 'Hold on to the square. It is the first tool, and we will use it the rest of this class.' },
    ],
    recap: [
      'A gene has versions called alleles. A dominant allele shows when present; a recessive shows only when two copies are present.',
      'A cross of two Tt plants gives 1 TT : 2 Tt : 1 tt, or three showing the dominant trait to one showing the recessive.',
      'A test cross to a recessive plant reveals a parent’s hidden alleles. Yield and height come from many genes plus the environment.',
      'A breeder needs variation, selection and a stable way to multiply the best plants.',
    ],
    words: [
      { term: 'allele', means: 'one version of a gene' },
      { term: 'genotype', means: 'the pair of alleles a plant carries for a gene' },
      { term: 'phenotype', means: 'what a plant looks like or does' },
      { term: 'dominant', means: 'an allele that shows even when only one copy is present' },
      { term: 'recessive', means: 'an allele that shows only when two copies are present' },
      { term: 'heritability', means: 'the share of variation among plants that is due to genes' },
    ],
    homework: {
      deed: 'Count the kernel colors on an ear of ornamental corn',
      how: 'Find an ear of multicolored ornamental corn, common in autumn, or a photo of one online. Count 100 kernels, one color against another, such as purple against yellow. Work out the ratio. Is it near 3 to 1, 1 to 1 or something else? Sketch a Punnett square that could explain it. No ear? Draw squares for three crosses of Tt × Tt, TT × tt and Tt × tt.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'crop302-2',
    title: 'Hybrids, selection and field trials',
    minutes: 13,
    goals: [
      'Explain hybrid vigor and why farmers rebuy hybrid seed',
      'Describe how breeders select and make a new variety',
      'Read a field trial: the mean, the check and the least significant difference',
    ],
    steps: [
      {
        say: 'Last time you learned how traits pass on. Now we use that to make new crops. Two big ideas: hybrids and trials.',
        board: {
          title: 'CROP 302 · Lesson 2: Hybrids and trials',
          lines: [
            'Inbreeding and hybrid vigor',
            'How a new variety is chosen',
            'Field trials: replicated, randomized, repeated',
            'Reading a trial result fairly',
          ],
        },
      },
      { say: 'For thousands of years farmers saved seed from the best plants. Then, in the early 1900s, scientists noticed something about corn.' },
      { say: 'Force corn to self-pollinate for several generations, called inbreeding, and the plants turn uniform, small and weak. That is inbreeding depression.' },
      { say: 'Cross two different inbred lines, though, and the offspring are big and strong. Shull and East described this hybrid vigor, or heterosis.' },
      {
        say: 'In 1918 Donald Jones’s double-cross method made hybrid seed cheap enough to sell. Today most corn seed is a simpler single-cross hybrid.',
        board: {
          title: 'Making hybrid corn',
          lines: [
            'Inbred line A (the female) × inbred line B (the male)',
            'Plant female rows beside male rows',
            'Detassel the female rows so they get B’s pollen only',
            'Seed on the female plants is the A × B hybrid',
          ],
        },
      },
      {
        lab: {
          title: 'Hybrid vigor, side by side',
          at: 0,
          intro: 'Come to the demonstration table. Zuri has potted four sets of corn, grown the same way: two inbreds, their hybrid, and seed saved from that hybrid.',
          steps: [
            {
              do: 'Look at inbred line A',
              see: 'The plants are short and thin with small ears. All of them look alike, which is what inbreeding produces: uniform, but weak.',
            },
            {
              do: 'Look at inbred line B',
              see: 'Also small, and also uniform, though a different shape from A. Neither line would make a good crop on its own.',
            },
            {
              do: 'Look at the A × B hybrid',
              ask: 'The hybrids are tall, thick and big-eared, and every plant is alike. Why are they so uniform?',
              replies: ['Each plant gets one set of alleles from each pure parent, so all have the same mix', 'Hybrids have no alleles at all', 'They were grown closer together'],
              right: 0,
              why: 'Each inbred parent is homozygous, so every offspring gets the same allele from each side. All the plants share one genotype, and the combination is vigorous.',
            },
            {
              do: 'Look at the pot grown from saved hybrid seed',
              see: 'This pot is a mess. Some plants are tall, some are short, and many have small ears. On average they are poorer than their hybrid parents.',
            },
            {
              do: 'Explain the saved-seed pot',
              ask: 'Why does seed saved from a hybrid disappoint?',
              replies: ['The alleles reshuffle, so offspring vary and lose the best combination', 'Saved seed always gets old and dies', 'The hybrid forgets its traits'],
              right: 0,
              why: 'In the next generation the alleles recombine and segregate, so you get a mix of genotypes. The uniform vigor of the first cross is gone. That is why farmers buy new hybrid seed.',
            },
          ],
          record: 'In your own words: why does a farmer buy new hybrid corn seed every year?',
          after: 'That is why a seed company can sell hybrid seed again each spring, and why the farmer agrees to it.',
        },
      },
      {
        check: {
          ask: 'A farmer wants to save hybrid corn from this year’s crop to plant next year. What will most likely happen?',
          replies: ['The crop will be identical to this year’s', 'The crop will be mixed and yield less on average', 'The yield will rise further', 'The seed will not germinate at all'],
          right: 1,
          why: 'Seed from a hybrid is the next generation, whose alleles have shuffled. The plants vary and lose much of the hybrid vigor, so yield usually drops.',
        },
      },
      {
        say: 'Crops that pollinate themselves, like wheat and soybeans, are bred another way. You cross two parents, then select through the generations.',
        board: {
          title: 'Breeding a self-pollinated crop',
          lines: [
            'Cross two parents with different good traits',
            'Grow the offspring; they are a mix of both',
            'Select the best plants each generation',
            'Alleles settle until lines are uniform (pure)',
            'Test the best lines; release the winner',
          ],
        },
      },
      { say: 'This takes years, often eight to twelve from the first cross to the seed at the dealer. Greenhouses and off-season nurseries shorten it.' },
      { say: 'Tools help. A molecular marker is a DNA test linked to a trait, so a breeder can pick seedlings early. Genomic selection uses many markers at once.' },
      {
        say: 'But the final judge is the field. Nobody knows how a variety performs until it grows in real soil and weather. That is what a trial is for.',
        board: {
          title: 'A fair field trial',
          lines: [
            'Replicated: each variety in several plots',
            'Randomized: plots laid out by chance, not by favorites',
            'Repeated across locations and years',
            'Includes a check: a known variety for comparison',
            'LSD: the smallest gap that is more than chance',
          ],
        },
      },
      { say: 'Why many places? A variety that wins on deep, wet soil may lose in a dry year on a hillside. Genes and environment interact.' },
      { say: 'Breeding and better farming together raised U.S. corn yields from about 25 bushels per acre in the 1930s to well over 150 today.' },
      {
        solve: {
          title: 'Beating the check',
          prompt: 'A new soybean variety yields 52, 55, 49 and 56 bu/acre in four replicated plots. The check variety averaged 48 bu/acre. By how many bu/acre does the new variety beat the check on average?',
          answer: 5,
          tolerance: 0.05,
          unit: 'bu per acre',
          hints: [
            'Average the four plots first: add them and divide by 4.',
            '52 + 55 + 49 + 56 = 212, and 212 ÷ 4 = 53. Then subtract the check’s 48.',
          ],
          solution: 'Mean = (52 + 55 + 49 + 56) ÷ 4 = 212 ÷ 4 = 53 bu per acre. The check is 48, so the new variety beats it by 53 − 48 = 5 bu per acre.',
          after: 'Five bushels sounds great, but is it more than chance? That is where the LSD comes in.',
        },
      },
      {
        check: {
          ask: 'The new variety beat the check by 5 bu/acre, but the trial’s LSD is 6 bu/acre. How should you read the result?',
          replies: ['The new variety is clearly better', 'The difference could be chance, so call them tied for now', 'The check is clearly better', 'The trial must be thrown out'],
          right: 1,
          why: 'The LSD is the smallest gap that is more than chance. A gap smaller than the LSD may be noise, so you cannot say that one variety is truly better from this trial alone.',
        },
      },
      {
        note: {
          prompt: 'Write the two reasons that a breeder tests a variety in many places and years, in your own words.',
          example: 'Weather and soil change from place to place, so a winner in one place can lose in another.',
        },
      },
      { pause: PAUSE },
      { say: 'Selection makes the candidates. The trial tells you which ones are real. Never trust a single plot.' },
    ],
    recap: [
      'Inbreeding makes corn uniform but weak; crossing two inbreds gives a vigorous, uniform hybrid. Seed from a hybrid segregates and disappoints.',
      'Hybrid corn seed is made by planting female and male inbred rows and detasseling the female rows.',
      'Self-pollinated crops are bred by crossing parents and selecting through the generations, often eight to twelve years.',
      'A fair trial is replicated, randomized and repeated, with a check. A difference smaller than the LSD may be chance.',
    ],
    words: [
      { term: 'hybrid vigor', means: 'the extra size and yield of offspring from crossing two different inbred lines' },
      { term: 'inbred line', means: 'a uniform line made by many generations of self-pollination' },
      { term: 'detasseling', means: 'removing the tassels from female corn rows so they take pollen only from the male rows' },
      { term: 'molecular marker', means: 'a DNA test linked to a trait, used to select plants early' },
      { term: 'check variety', means: 'a known variety grown in a trial as a point of comparison' },
      { term: 'LSD', means: 'least significant difference: the smallest gap between means that is more than chance' },
    ],
    homework: {
      deed: 'Find an F1 hybrid in a seed catalog and explain the label',
      how: 'Open an online vegetable seed catalog and find two versions of the same crop, one labeled F1 hybrid and one labeled open-pollinated or heirloom. Compare the prices, and read what the catalog says about each. Write three sentences on why you should not save seed from the F1 plants.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'crop302-3',
    title: 'Genetic engineering and gene editing, explained',
    minutes: 14,
    goals: [
      'Say how genetic engineering differs from conventional breeding and from gene editing',
      'Describe how CRISPR cuts a gene and what happens next',
      'Give a fair account of the benefits and the debates',
    ],
    steps: [
      {
        say: 'This is the lesson with the loud arguments around it. My job is to explain what the technologies do, and then give you both sides fairly.',
        board: {
          title: 'CROP 302 · Lesson 3: GE and gene editing',
          lines: [
            'Four ways to change a crop',
            'Genetic engineering: adding a gene',
            'Gene editing: changing a gene in place',
            'Benefits, concerns and the rules',
          ],
        },
      },
      { say: 'A gene is a recipe for a protein. Change the recipe or add a new one, and the plant makes something different. Each method here does that.' },
      {
        say: 'Here are four ways to change a crop, from the oldest to the newest.',
        board: {
          title: 'Four ways to change a crop',
          lines: [
            'Crossing: shuffle whole genomes of two parents',
            'Mutation breeding: random changes by radiation or chemicals',
            'Genetic engineering: add a gene, often from another species',
            'Gene editing: make a precise change to the plant’s own gene',
          ],
        },
      },
      { say: 'Crossing and selecting have shaped crops for thousands of years. Mutation breeding dates from the 1920s, and many varieties came from it.' },
      { say: 'Genetic engineering, or GE, began in crops in the 1980s. A gene goes into a plant cell by a soil bacterium that inserts DNA, or by a gene gun.' },
      { say: 'The cell is grown into a plant. Thousands are tried, and only the few that carry the trait and behave well are kept and tested.' },
      {
        say: 'Three well-known examples show what GE has been used for.',
        board: {
          title: 'Examples of GE crops',
          lines: [
            'Bt corn: a gene from a soil bacterium makes a protein',
            '  that kills certain caterpillars, such as corn borer',
            'Herbicide-tolerant soybeans: survive a certain herbicide',
            'Virus-resistant papaya: saved Hawaii’s ringspot-hit crop',
          ],
        },
      },
      {
        check: {
          ask: 'A gene from a soil bacterium is moved into corn so the corn makes a protein that kills certain caterpillars. Which technology is this?',
          replies: ['Genetic engineering', 'Mutation breeding', 'Hybrid breeding', 'Crossing two inbred lines'],
          right: 0,
          why: 'Moving a gene from another species into a plant is genetic engineering, a transgenic crop. Hybrid breeding and crossing only reshuffle genes that the species already has.',
        },
      },
      {
        say: 'Gene editing is newer. The best known tool is CRISPR-Cas9. Think of it as a pair of molecular scissors with a GPS.',
        board: {
          title: 'CRISPR-Cas9 in four steps',
          lines: [
            '1. Design a guide RNA that matches the target DNA',
            '2. The guide leads Cas9 to the match',
            '3. Cas9 cuts both strands of the DNA',
            '4. The cell repairs it, often with small errors',
          ],
        },
      },
      { say: 'Those small errors, a few letters lost or added, often break the gene: a knockout. Or a template lets the cell copy a precise change.' },
      {
        lab: {
          title: 'Editing a gene on a paper strip',
          at: 0,
          intro: 'Come to the demonstration table. Bram has taped a long paper strip of DNA letters, with a pair of scissors for Cas9 and a guide card.',
          steps: [
            {
              do: 'Read the target on the strip',
              see: 'The strip spells a stretch of a gene, three letters at a time, like words. Cas9 can only cut where the target sits next to a short marker called the PAM.',
            },
            {
              do: 'Match the guide card',
              ask: 'Where does the Cas9 complex go?',
              replies: ['To any gene in the genome', 'Where the guide matches the DNA next to a PAM', 'Only to the end of a chromosome'],
              right: 1,
              why: 'The guide RNA is matched to one stretch of DNA, and Cas9 needs a PAM beside it. That is why CRISPR can be aimed at a single gene instead of cutting at random.',
            },
            {
              do: 'Cut the strip at the match',
              see: 'Snip: both strands are cut. To the cell this is a broken chromosome, an emergency, and it hurries to repair it.',
            },
            {
              do: 'Let the cell repair the cut',
              see: 'The cell glues the ends back, and often a few letters are lost or added at the join. You tape the strip and read it again. The "words" after the cut no longer make sense.',
            },
            {
              do: 'Predict what the change does',
              ask: 'One letter is deleted in the middle of the gene. What most likely happens to the protein?',
              replies: ['Nothing, since one letter is tiny', 'The reading shifts and the protein is usually garbled and does not work', 'The protein doubles in size'],
              right: 1,
              why: 'The cell reads letters three at a time. Deleting one shifts every group after it, a frameshift, so the protein is usually nonsense. That is how editing knocks out a gene.',
            },
            {
              do: 'Compare it with adding a gene',
              ask: 'What is a key difference of editing from genetic engineering?',
              replies: ['Editing changes the plant’s own gene, with no foreign gene needed', 'Editing always adds genes from bacteria', 'Editing needs radiation'],
              right: 0,
              why: 'A knockout edit can leave the plant with no foreign DNA at all, only a changed letter or two in its own gene. Whether that matters is a regulatory and ethical question.',
            },
          ],
          record: 'In your own words: how is gene editing different from moving a gene between species?',
          after: 'CRISPR as a tool was developed in 2012, and Jennifer Doudna and Emmanuelle Charpentier won the Nobel Prize in Chemistry for it in 2020.',
        },
      },
      {
        say: 'Now the fair account. Supporters point to real results: less insecticide sprayed where Bt corn is grown, and a papaya industry that survived a virus.',
        board: {
          title: 'The debate, fairly',
          lines: [
            'For: higher yields, less spraying, new traits fast',
            'For: major scientific reviews found no added eating risk',
            'Concerns: weeds and insects evolving resistance',
            'Concerns: company control, costs, labeling, trust',
          ],
        },
      },
      { say: 'A 2016 review by the U.S. National Academies found no evidence that the GE foods on the market were less safe to eat than conventional ones.' },
      { say: 'It also noted real problems. Herbicide-resistant weeds spread, and some insects evolved resistance to Bt, often where one trait was overused.' },
      { say: 'Other concerns are about people, not plants: who owns the seed, how much it costs, whether foods are labeled, and whether farmers have a choice.' },
      { say: 'Rules differ. In the U.S., USDA, EPA and FDA each oversee part, and bioengineered foods are labeled. The EU is stricter. Organic excludes GE.' },
      {
        check: {
          ask: 'Which statement is the fairest summary?',
          replies: ['GE crops are proven worse in every way', 'Reviews found marketed GE foods as safe to eat; resistance and ownership are still debated', 'GE crops have no downsides', 'Only farmers can have an opinion about GE'],
          right: 1,
          why: 'The strongest evidence says approved GE foods are not riskier to eat. That does not settle resistance, ownership, labeling or trade, and a fair account says so.',
        },
      },
      {
        explain: {
          ask: 'In your own words: give one benefit and one concern about gene-edited or GE crops, as fairly as you can.',
          look: ['benefit', 'concern', 'resistance', 'safe'],
          model: 'A benefit: Bt corn lets farmers spray less insecticide. A concern: weeds and insects can evolve resistance if one trait is overused, so it needs careful management. Both can be true.',
        },
      },
      { pause: PAUSE },
      { say: 'You do not have to love it or hate it. You have to understand it. That is what citizens and scientists need.' },
    ],
    recap: [
      'Crops are changed by crossing, mutation breeding, genetic engineering (adding a gene) or gene editing (changing the plant’s own gene).',
      'CRISPR-Cas9: a guide RNA leads Cas9 to a matching DNA target, it cuts, and the cell’s repair often breaks the gene.',
      'Examples: Bt corn, herbicide-tolerant soybeans and virus-resistant papaya.',
      'Reviews found marketed GE foods no less safe to eat, while resistance, ownership, labeling and trade remain debated.',
    ],
    words: [
      { term: 'genetic engineering', means: 'moving a gene into an organism, often from another species' },
      { term: 'gene editing', means: 'making a precise change to an organism’s own DNA with a tool such as CRISPR' },
      { term: 'transgenic', means: 'carrying a gene from a different species' },
      { term: 'Bt', means: 'Bacillus thuringiensis, a soil bacterium whose protein kills certain insect larvae' },
      { term: 'guide RNA', means: 'a short RNA that leads Cas9 to a matching DNA sequence' },
      { term: 'knockout', means: 'a change that stops a gene from working' },
    ],
    homework: {
      deed: 'Read a fair summary of GE crops and write two findings',
      how: 'Search for the National Academies of Sciences 2016 report on genetically engineered crops and read its summary or press release. Write two findings and one question it left open. Then write one sentence that a worried shopper and one that a seed company could both accept.',
      link: 'https://www.nationalacademies.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'crop302-4',
    title: 'Seed business, patents and choosing traits',
    minutes: 13,
    goals: [
      'Explain how seed is protected, and what a farmer may and may not do',
      'Read a seed tag and work out pure live seed',
      'Choose a variety by traits and cost per acre',
    ],
    steps: [
      {
        say: 'You now know how a new variety is made. It takes years and a lot of money, so today is about who pays, who owns it and how a farmer chooses.',
        board: {
          title: 'CROP 302 · Lesson 4: Seed and choices',
          lines: [
            'The seed industry: public and private breeders',
            'Protecting a variety: PVP and patents',
            'Reading a seed tag',
            'Choosing traits and counting the cost',
          ],
        },
      },
      { say: 'Breeding is done by universities, government labs and companies. Public programs often release wheat and soybean varieties; companies lead in corn.' },
      { say: 'A breeding program can cost millions over a decade. Companies need a way to earn that back, and the law gives them tools.' },
      {
        say: 'In the U.S., two main kinds of protection cover plants. The rules for farmers are different under each.',
        board: {
          title: 'Protecting a plant variety',
          lines: [
            'PVP certificate: about 20 years for most crops',
            '  farmer may save seed for own use; may not sell it',
            '  breeders may use the variety to breed another',
            'Utility patent: genes, traits, methods, varieties',
            '  no saving or replanting; no use without a license',
          ],
        },
      },
      { say: 'PVP comes from a 1970 law. In 2001 the Supreme Court said plants can carry utility patents. In 2013 it barred replanting seed saved from patented soybeans.' },
      { say: 'Buying patented seed means signing a technology agreement: plant it once, do not save it. Many farmers accept that for the traits and yield.' },
      {
        check: {
          ask: 'A farmer buys a patented soybean variety. Which is allowed?',
          replies: ['Saving the harvest as seed for next year', 'Selling the harvested soybeans as grain', 'Selling saved seed to a neighbor', 'Breeding the variety into a new line'],
          right: 1,
          why: 'Grain may be sold as grain. A patent bars saving seed to replant, selling it as seed, and using the variety for breeding, unless the license allows. The farmer agreed to this at purchase.',
        },
      },
      {
        say: 'Now the practical side. Every bag of seed has a tag, and state seed laws say what it must show. You can learn a lot from it.',
        board: {
          title: 'A seed tag',
          lines: [
            'Variety or hybrid name and lot number',
            'Purity: percent that is the named crop',
            'Germination: percent that sprout, and the test date',
            'Inert matter, other crop seed, weed seed',
            'Any seed treatment',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a seed lot',
          at: 2,
          intro: 'Come over to the seed trays. Zuri tests a lot of pasture grass seed. She rolled 100 seeds in damp towels two weeks ago, and now she counts.',
          steps: [
            {
              do: 'Unroll a towel and count the sprouts',
              ask: 'She finds 85 normal seedlings, 6 weak or deformed ones and 9 seeds that did not sprout. What is the germination percent?',
              replies: ['85%', '91%', '94%', '100%'],
              right: 0,
              why: 'Germination counts only normal seedlings that could grow into a plant. Weak and deformed ones are not counted. So 85 of 100 gives 85%.',
            },
            {
              do: 'Read the tag',
              see: 'It says: purity 96%, inert matter 3%, weed and other crop seed 1%, germination 85%. Of every 100 pounds in the bag, only 96 are the grass you ordered.',
            },
            {
              do: 'Work out pure live seed',
              ask: 'Pure live seed (PLS) is purity times germination. What is this lot’s PLS percent?',
              replies: ['96%', '81.6%', '85%', '181%'],
              right: 1,
              why: 'PLS = 0.96 × 0.85 = 0.816, or 81.6%. Only that share of the bag is both the right seed and alive, so it is the share you are really paying for.',
            },
            {
              do: 'Set the seeding rate',
              ask: 'You need 20 lb of pure live seed per acre. About how many pounds of this bagged seed per acre?',
              replies: ['16.3 lb', '20 lb', '24.5 lb', '30 lb'],
              right: 2,
              why: 'Divide the PLS needed by the PLS fraction: 20 ÷ 0.816 ≈ 24.5 lb of bagged seed. Seed with a lower PLS needs a higher bulk rate to make up for the dead and non-crop seed.',
            },
          ],
          record: 'In your own words: why is the bulk weight of seed not the same as the amount you really sow?',
          after: 'Cheap seed with low PLS can cost more per living seed than pricey seed with high PLS. The tag lets you compare.',
        },
      },
      { say: 'Now choosing a variety. A tag tells you quality. It does not tell you which hybrid or variety suits your farm. Five questions help.' },
      {
        say: 'Start with maturity, then the traits that match your problems, and last the price.',
        board: {
          title: 'Choosing a hybrid or variety',
          lines: [
            'Maturity: ripe before frost, with a good harvest window',
            'Yield: from many sites and years, not one plot',
            'Standability and disease ratings for your area',
            'Traits that match your pests and herbicide program',
            'Cost per acre, not just the cost per bag',
          ],
        },
      },
      { say: 'Beware trait packages you do not need. A rootworm trait is a poor buy on corn after soybeans with no rootworm history. Pay for the problems you have.' },
      { say: 'Insect traits like Bt come with rules. The label requires a refuge of non-Bt corn nearby, so susceptible insects survive and resistance slows.' },
      { say: 'And read independent trials. A company’s own plots are a start, but a university trial across many sites is a fairer judge.' },
      {
        solve: {
          title: 'Seed cost per acre',
          prompt: 'Corn seed costs $320 per bag of 80,000 kernels. You plant 34,000 seeds per acre. What does the seed cost per acre?',
          answer: 136,
          tolerance: 0.5,
          unit: 'dollars per acre',
          hints: [
            'First find what fraction of a bag one acre uses: 34,000 ÷ 80,000.',
            '34,000 ÷ 80,000 = 0.425 of a bag. Multiply by $320.',
          ],
          solution: 'Bags per acre = 34,000 ÷ 80,000 = 0.425. Cost = 0.425 × $320 = $136 per acre.',
          after: 'Now compare. A hybrid that costs $14 an acre more needs to make up that much in extra yield, and the price of corn sets how many bushels that is.',
        },
      },
      {
        check: {
          ask: 'Hybrid B seed costs $14 more per acre than A. It yields 4 bu/acre more, and corn sells for $4.50 a bushel. What is the net gain per acre of B?',
          replies: ['$4 more than A', '$18 more than A', '$14 less than A', '$0, so there is no difference'],
          right: 0,
          why: 'Extra yield is worth 4 × $4.50 = $18 per acre. Take away the $14 extra seed cost, and B gains $4 per acre. A thin gain, so the trial’s uncertainty matters a lot.',
        },
      },
      {
        note: {
          prompt: 'List the four numbers or facts you would check before choosing a hybrid or variety for a farm.',
          example: 'Maturity for my season, multi-site yield, disease ratings, cost per acre.',
        },
      },
      { pause: PAUSE },
      { say: 'Seed is the first input of every crop. A careful choice can be worth more than any later spray or fertilizer.' },
    ],
    recap: [
      'Plant varieties are protected by PVP certificates and utility patents. A patent bars saving seed to replant; PVP lets a farmer save for own use.',
      'A seed tag shows purity, germination, inert matter, weed seed and any treatment. PLS = purity × germination.',
      'Choose by maturity, multi-site yield, standability, disease ratings and traits that fit your problems.',
      'Compare cost per acre and the extra yield it must earn: gain = extra bushels × price − extra seed cost.',
    ],
    words: [
      { term: 'PVP', means: 'Plant Variety Protection: a U.S. certificate that protects a new variety for about 20 years' },
      { term: 'utility patent', means: 'a patent that can cover a plant’s gene, trait or variety; seed may not be saved' },
      { term: 'germination', means: 'the percent of seeds that grow into normal seedlings in a test' },
      { term: 'pure live seed', means: 'purity times germination: the share of a lot that is the right seed and alive' },
      { term: 'refuge', means: 'non-Bt corn planted near Bt corn so that susceptible insects survive' },
      { term: 'relative maturity', means: 'a rating of how long a hybrid takes to ripen' },
    ],
    homework: {
      deed: 'Read a university variety trial and judge the top two',
      how: 'Search for your state university’s corn hybrid or soybean variety trial results. Pick the top two entries in one location. Write their mean yields and the LSD in the table notes. Say whether the gap between them is bigger than the LSD, and so whether they are truly different.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Round (R) is dominant to wrinkled (r). A plant with genotype Rr is crossed with another Rr plant. What fraction of the seeds will be wrinkled?',
    replies: ['None', 'One quarter', 'One half', 'Three quarters'],
    right: 1,
    why: 'Rr × Rr gives RR, Rr, Rr and rr. Only rr is wrinkled, one in four, so one quarter. The other three-quarters show the dominant round trait.',
  },
  {
    ask: 'A tall plant is crossed with a short (tt) plant, and all the offspring are tall. What was the tall parent?',
    replies: ['Heterozygous, Tt', 'Short, tt', 'Homozygous tall, TT', 'Cannot be known'],
    right: 2,
    why: 'The short parent can only give t. If every offspring is tall, the tall parent gave T every time, so it was TT. A Tt parent would have produced about half short offspring.',
  },
  {
    ask: 'Two green corn plants are crossed and one quarter of the seedlings are albino. What does this say about the parents?',
    replies: ['Both were AA', 'Albino is dominant', 'One was aa', 'Both carried a hidden recessive allele'],
    right: 3,
    why: 'A quarter showing a recessive trait is the 3:1 sign of two heterozygous parents. Each green parent carried a hidden a, and only seedlings with two a alleles are albino.',
  },
  {
    ask: 'Which trait is most likely controlled by many genes and shaped strongly by the environment?',
    replies: ['Grain yield per acre', 'Purple or white flowers', 'Albino seedlings', 'Round or wrinkled seed'],
    right: 0,
    why: 'Yield varies smoothly from low to high and responds to weather and soil. Traits with clear either-or classes, like flower color and seed shape, are typically governed by a single gene.',
  },
  {
    ask: 'Why does a farmer usually not save seed from this year’s hybrid corn crop to plant next year?',
    replies: ['It is illegal for every seed', 'The seed segregates, so plants vary and lose hybrid vigor', 'The seed has no germ', 'It has too much protein'],
    right: 1,
    why: 'Seed from a hybrid is the next generation. The alleles reshuffle, so the plants are uneven and lose much of the vigor. That is the biological reason, apart from any legal ones.',
  },
  {
    ask: 'In hybrid corn seed production, why are the tassels removed from the female rows?',
    replies: ['To make the plants taller', 'To make the ears larger by weight', 'To prevent disease', 'So they take pollen only from the male parent rows'],
    right: 3,
    why: 'Without tassels the female plants cannot shed their own pollen. They are pollinated only by the male inbred rows, so every seed on them is the intended cross.',
  },
  {
    ask: 'In a variety trial, the new line beats the check by 3 bu/acre and the LSD is 5 bu/acre. What is the fair conclusion?',
    replies: ['The new line is clearly better', 'The check is clearly better', 'The difference may be chance, so they are not shown to differ', 'The trial was done wrong'],
    right: 2,
    why: 'A difference smaller than the LSD may be only noise. More locations or years might show a difference, but this trial does not, so call it a tie for now.',
  },
  {
    ask: 'Scientists use CRISPR to knock out one of a rice plant’s own genes. Which statement is most accurate?',
    replies: ['The plant must now carry a bacterial gene', 'A guide RNA leads Cas9 to the gene, which is cut, and the cell’s repair can break it', 'The change is a hybrid cross', 'The plant is made by radiation'],
    right: 1,
    why: 'CRISPR is a guided cut. The guide RNA finds the matching DNA and Cas9 cuts it. When the cell repairs the break it often leaves small errors that stop the gene working, with no foreign gene needed.',
  },
  {
    ask: 'A seed lot has 90% purity and 80% germination. What is its pure live seed percent?',
    replies: ['72%', '85%', '90%', '170%'],
    right: 0,
    why: 'PLS = purity × germination: 0.90 × 0.80 = 0.72, or 72%. Averaging the two numbers would give 85%, which is wrong, since the two losses stack on each other.',
  },
  {
    ask: 'Hybrid X costs $10 more per acre in seed than Hybrid Y and yields 3 bu/acre more. Corn is $4 a bushel. What is the net gain of X?',
    replies: ['$2 more than Y', '$12 more than Y', '$2 less than Y', 'No difference'],
    right: 0,
    why: 'Extra yield is worth 3 × $4 = $12 per acre. The extra seed costs $10, so X comes out $2 per acre ahead of Y. A thin margin, but a real one on these numbers.',
  },
];
