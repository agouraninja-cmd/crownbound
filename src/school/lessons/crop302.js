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
      { say: 'A gene is a stretch of DNA that carries one instruction. Genes sit on chromosomes. Corn, soybeans and peas carry two sets, one from each parent.' },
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
      { say: 'PVP dates from 1970. In 2001 the Supreme Court said plants can carry utility patents. In 2013 it barred replanting seed saved from patented soybeans.' },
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
  // ════════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'crop302-5',
    title: 'Two genes at once, and testing a count',
    minutes: 13,
    goals: [
      'Predict a cross of two genes with the 9 : 3 : 3 : 1 ratio',
      'Test whether real counts fit a ratio with a chi-square test',
      'Catch the common mistakes in reading a count',
    ],
    steps: [
      {
        say: 'In unit 1 you crossed one gene at a time. Breeders usually juggle several. Today you do two at once, then you learn to test a real count.',
        board: {
          title: 'CROP 302 · Lesson 5: Two genes, one count',
          lines: [
            'A cross of two genes: the dihybrid',
            'The 9 : 3 : 3 : 1 ratio, and where it comes from',
            'Is my count close enough? The chi-square test',
            'Mistakes people make with counts',
          ],
        },
      },
      { say: 'Take corn kernels. Purple (R) is dominant to yellow (r). Smooth (Su) is dominant to wrinkled (su). The two genes sit on different chromosomes.' },
      { say: 'Cross two plants that are Rr Su su. Each parent makes four kinds of pollen or egg, in equal shares: R Su, R su, r Su and r su.' },
      {
        say: 'A four-by-four square gives sixteen boxes. Group them by what you see, and the famous ratio appears.',
        board: {
          title: 'Rr Su su × Rr Su su',
          lines: [
            '9 purple smooth (R_ Su_)',
            '3 purple wrinkled (R_ su su)',
            '3 yellow smooth (rr Su_)',
            '1 yellow wrinkled (rr su su)',
            'Each gene alone still gives 3 : 1',
          ],
        },
      },
      { say: 'A shortcut: multiply. Yellow is 1/4 and wrinkled is 1/4, so yellow and wrinkled together is 1/4 × 1/4 = 1/16. No square needed.' },
      {
        check: {
          ask: 'In the same cross, what fraction of kernels will be purple and wrinkled?',
          replies: ['1/16', '3/16', '9/16', '1/4'],
          right: 1,
          why: 'Purple is 3/4 and wrinkled is 1/4. Multiply: 3/4 × 1/4 = 3/16. That is the "3" of the purple wrinkled class.',
        },
      },
      {
        lab: {
          title: 'Counting a genetics ear',
          at: 0,
          intro: 'Come to the demonstration table. This is a real teaching ear. Its kernels are the children of two Rr Su su parents. Let us count it row by row.',
          steps: [
            {
              do: 'Look closely at the kernels',
              see: 'Four kinds mixed at random: plump purple, wrinkled purple, plump yellow and wrinkled yellow. The wrinkled ones are sweet corn kernels that dried and shrank.',
            },
            {
              do: 'Count every kernel on the ear',
              see: 'You tally 300 purple smooth, 108 purple wrinkled, 96 yellow smooth and 40 yellow wrinkled. That is 544 kernels in all.',
            },
            {
              do: 'Work out what you expected',
              ask: 'If the ear fits 9 : 3 : 3 : 1 perfectly, how many purple smooth kernels do you expect of 544?',
              replies: ['306', '272', '102', '544'],
              right: 0,
              why: '9/16 of 544 is 306. The other classes expect 102, 102 and 34. You counted 300, 108, 96 and 40, which is close, but is it close enough? That is the next question.',
            },
          ],
          record: 'Write your four counts and the four expected numbers side by side in your notebook.',
          after: 'Ears like this are sold to schools for exactly this count. Next, the test that tells you if the gaps are just chance.',
        },
      },
      {
        say: 'Real counts never match perfectly. The chi-square test asks: are these gaps small enough to be chance? It uses counts, never percents.',
        board: {
          title: 'The chi-square test',
          lines: [
            'For each class: (observed − expected)² ÷ expected',
            'Add them up: that is chi-square (χ²)',
            'Degrees of freedom = number of classes − 1',
            'Critical value at 0.05: 3.84 for 1 df, 7.81 for 3 df',
            'Below it: the counts fit. Above it: something else is going on',
          ],
        },
      },
      { say: 'For the ear: 36/306 + 36/102 + 36/102 + 36/34 is about 1.88. That is well under 7.81, so the ear fits 9 : 3 : 3 : 1.' },
      {
        solve: {
          title: 'Do the green and white seedlings fit 3 : 1?',
          prompt: 'A tray of 400 corn seedlings has 290 green and 110 white. Test the 3 : 1 ratio. What is chi-square? Round to two decimals.',
          answer: 1.33,
          tolerance: 0.02,
          hints: [
            'Expected: 3/4 of 400 is 300 green and 1/4 is 100 white.',
            'Green: (290 − 300)² ÷ 300 = 100 ÷ 300. White: (110 − 100)² ÷ 100 = 100 ÷ 100. Add them.',
          ],
          solution: 'Expected 300 green and 100 white. Green: 100 ÷ 300 = 0.33. White: 100 ÷ 100 = 1.00. Chi-square = 1.33. With 1 degree of freedom the critical value is 3.84, so the count fits 3 : 1.',
          after: 'Right. 1.33 is under 3.84, so a single recessive gene is still the best explanation.',
        },
      },
      { say: 'Now the mistakes. The first is putting percents into chi-square. Percents hide how many plants you counted, and the test needs that.' },
      {
        say: 'Count enough plants. Twenty seeds can fit almost any ratio, and they prove almost nothing.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Percents in place of counts: always use counts',
            'Too few plants: a tiny count fits anything',
            'Fitting does not prove: it only fails to reject',
            'Linked genes: two genes close together break 9:3:3:1',
          ],
        },
      },
      { say: 'And a fit does not prove your idea right. It only says the count gives no reason to throw the idea out.' },
      { say: 'Check your own work: the expected counts must add up to the total you counted. If they do not, a fraction went wrong.' },
      {
        check: {
          ask: 'A two-gene cross gives a chi-square of 14.2, with 3 degrees of freedom. What is the fair reading?',
          replies: ['The counts fit 9 : 3 : 3 : 1', 'The counts do not fit; maybe the genes are linked or one class dies more often', 'The test was done wrong', 'Chi-square cannot be over 10'],
          right: 1,
          why: '14.2 is above 7.81, so chance alone is an unlikely explanation. Breeders then look for a reason, such as two genes sitting close on one chromosome, or one kind of seed failing more often.',
        },
      },
      {
        solve: {
          title: 'Yellow and wrinkled',
          prompt: 'Two Rr Su su corn plants are crossed and you count 320 kernels. How many do you expect to be yellow and wrinkled?',
          answer: 20,
          unit: 'kernels',
          hints: [
            'Yellow and wrinkled is the double recessive class, rr su su.',
            'It is 1/4 × 1/4 = 1/16 of the kernels. 320 ÷ 16 = ?',
          ],
          solution: 'Yellow is 1/4 and wrinkled is 1/4, so rr su su is 1/16. 320 ÷ 16 = 20 kernels.',
        },
      },
      {
        note: {
          prompt: 'Write the chi-square steps in your own words, as a short checklist you could follow next time.',
          example: '1. Work out the expected counts. 2. For each class, square the gap and divide by expected. 3. Add them. 4. Compare with the critical value.',
        },
      },
      { pause: PAUSE },
      { say: 'Counting and testing is daily work in a breeding program. Next time you use it to move one good gene into a good variety.' },
    ],
    recap: [
      'Two genes on different chromosomes give 9 : 3 : 3 : 1, and each gene alone still gives 3 : 1.',
      'Multiply the chances of each gene to find a class quickly: yellow and wrinkled is 1/4 × 1/4 = 1/16.',
      'Chi-square adds (observed − expected)² ÷ expected over the classes and is compared with a critical value.',
      'Use counts, not percents, count enough plants, and remember a fit fails to reject; it does not prove.',
    ],
    words: [
      { term: 'dihybrid cross', means: 'a cross that follows two genes at once' },
      { term: 'chi-square test', means: 'a test of whether observed counts differ from expected counts by more than chance' },
      { term: 'degrees of freedom', means: 'in this test, the number of classes minus one' },
      { term: 'critical value', means: 'the chi-square above which the counts are said not to fit' },
      { term: 'linkage', means: 'two genes close together on one chromosome, so they tend to be inherited together' },
    ],
    homework: {
      deed: 'Count 100 of something with two classes and test it with chi-square',
      how: '1. Find something with two kinds you can count 100 or more of: kernel colors on an ornamental corn ear or a photo of a genetics ear, two colors of candy in a bag, or heads and tails from 100 coin flips.\n2. Write your counts.\n3. Choose the ratio you expect (3 : 1 for the ear, 1 : 1 for the coin) and work out the expected counts.\n4. Work out chi-square by hand and compare it with 3.84.\n5. Write one sentence: does it fit, and what does that mean?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'crop302-6',
    title: 'Backcrossing a trait into a good variety',
    minutes: 13,
    goals: [
      'Plan a backcross program and track how much of the good parent comes back',
      'Handle a dominant and a recessive trait in a backcross',
      'Explain how DNA markers speed the work and catch mistakes',
    ],
    steps: [
      {
        say: 'Here is a job breeders do constantly. You have an excellent variety, but it lacks one gene, say resistance to a disease. How do you add just that?',
        board: {
          title: 'CROP 302 · Lesson 6: Backcrossing',
          lines: [
            'The good parent and the gene donor',
            'Cross, then cross back, again and again',
            'How much of the good parent returns',
            'Markers: reading the gene in the DNA',
          ],
        },
      },
      { say: 'The good variety is the recurrent parent. The plant with the gene is the donor. Often the donor is a poor yielder, or even a wild relative.' },
      { say: 'Cross the two. The F1 is half each. Then cross it back to the recurrent parent, and keep only offspring that carry the gene. That is a backcross.' },
      {
        say: 'Each backcross halves what is left of the donor. So the good parent returns fast.',
        board: {
          title: 'Recurrent parent recovered, on average',
          lines: [
            'F1: 50%',
            'BC1: 75% · BC2: 87.5%',
            'BC3: 93.75% · BC4: about 96.9%',
            'Rule: 1 − (1/2)^(n + 1) after n backcrosses',
            'Five or six backcrosses is common',
          ],
        },
      },
      {
        solve: {
          title: 'How much comes back?',
          prompt: 'On average, what percent of the recurrent parent’s genes does a plant carry after three backcrosses (BC3)?',
          answer: 93.75,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Use 1 − (1/2)^(n + 1) with n = 3.',
            '(1/2)^4 = 1/16 = 6.25%. Take that away from 100%.',
          ],
          solution: 'After three backcrosses, 1 − (1/2)^4 = 1 − 1/16 = 15/16, which is 93.75%. Only about 6% of the donor remains, on average.',
        },
      },
      { say: 'A dominant gene is easy. Cross the F1 (Rr) back to the good parent (rr), and half the children carry R. Screen them, keep the resistant ones, repeat.' },
      {
        check: {
          ask: 'You backcross an Rr plant to the susceptible recurrent parent (rr) and get 60 seedlings. About how many carry the resistance gene R?',
          replies: ['15', '30', '45', '60'],
          right: 1,
          why: 'Rr × rr gives half Rr and half rr. Half of 60 is 30. You keep those 30 and throw the others out, so screening must be reliable.',
        },
      },
      {
        say: 'A recessive gene is harder. The carriers look just like the others. A breeder has to self the plants and look a generation later, which costs time.',
        board: {
          title: 'Dominant or recessive gene',
          lines: [
            'Dominant: screen each backcross, keep the resistant half',
            'Recessive: carriers look normal',
            'So self the plants and test their children',
            'Each extra selfing costs a season',
          ],
        },
      },
      { say: 'A winter nursery in a warm country, or a greenhouse, lets a program grow two or three generations a year instead of one.' },
      {
        say: 'That is where DNA markers help. A marker is a short DNA pattern that sits right next to the gene, so you test a leaf punch instead of waiting.',
        board: {
          title: 'Marker-assisted selection',
          lines: [
            'A marker sits close to the gene on the chromosome',
            'Test a small leaf sample from each seedling',
            'Keep carriers of a recessive gene without selfing',
            'Markers elsewhere show who looks most like the good parent',
            'Genomic selection: thousands of markers predict yield',
          ],
        },
      },
      { say: 'Markers also pick, among the carriers, the plants with the most of the good parent elsewhere. That can save one or two backcrosses.' },
      { say: 'Common mistakes: a marker that sits too far from the gene, so the two get separated; and a disease screen that lets a few susceptible plants escape.' },
      { say: 'And linkage drag. Genes near the donor’s good gene come along with it, and some may be bad, such as lower yield. Markers help cut them off.' },
      {
        check: {
          ask: 'Why do breeders worry about linkage drag in a backcross?',
          replies: ['The gene may move to a new chromosome', 'Unwanted donor genes lying close to the good gene tend to come along with it', 'The plants grow too slowly', 'Backcrosses never work for disease'],
          right: 1,
          why: 'Genes close together are inherited together. The good gene can drag a piece of donor DNA with it. Markers on both sides of the gene help find plants where that piece is short.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does each backcross bring back more of the good parent?',
          look: ['half', 'recurrent', 'donor', 'cross'],
          model: 'Each time I cross back to the good parent, half of the genes come fresh from it, so the share of the donor is cut in half. 50% becomes 75%, then 87.5%, while I keep selecting for the one gene I wanted.',
        },
      },
      { pause: PAUSE },
      { say: 'Backcrossing is how one good gene, from a wild plant or from genetic engineering, reaches the varieties farmers plant. Next, choosing who to keep.' },
    ],
    recap: [
      'A backcross adds one gene from a donor to a good recurrent parent by crossing back to it again and again.',
      'Each backcross halves the donor: 50%, 75%, 87.5%, 93.75% of the good parent, on average.',
      'A dominant gene is screened each generation; a recessive gene needs a selfed generation or a DNA marker.',
      'Markers speed the work, pick the plants closest to the good parent, and help cut linkage drag.',
    ],
    words: [
      { term: 'backcross', means: 'a cross of an offspring back to one of its parents' },
      { term: 'recurrent parent', means: 'the good variety a backcross keeps returning to' },
      { term: 'donor parent', means: 'the plant that supplies the one wanted gene' },
      { term: 'DNA marker', means: 'a DNA pattern that can be tested and lies close to a gene of interest' },
      { term: 'linkage drag', means: 'unwanted genes from the donor that come along with the wanted one' },
      { term: 'genomic selection', means: 'predicting a plant’s value from thousands of markers across its DNA' },
    ],
    homework: {
      deed: 'Draw a backcross plan for a real disease-resistance gene',
      how: '1. Search a university extension site for one disease-resistance gene used in breeding, such as the Rpp genes for soybean rust, the Ty genes for tomato yellow leaf curl, or the Sr genes for wheat stem rust.\n2. On one page, draw a backcross plan: the donor, the recurrent parent you imagine, and each generation from F1 to BC4.\n3. Next to each generation, write the average percent of the recurrent parent.\n4. Note whether the gene is dominant or recessive and where a marker would help.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'crop302-7',
    title: 'Selection that works: the breeder’s equation',
    minutes: 13,
    goals: [
      'Predict the gain from selection with R = h² × S',
      'Explain why yield is selected on families and plots, not single plants',
      'Turn gain per cycle into gain per year',
    ],
    steps: [
      {
        say: 'You can pick the best plants every year and still get nowhere. Today you learn to predict how much selection will really move a crop.',
        board: {
          title: 'CROP 302 · Lesson 7: Predicting gain',
          lines: [
            'The selection differential, S',
            'Heritability, h², from unit 1',
            'The response: R = h² × S',
            'Gain per year, and how to speed it up',
          ],
        },
      },
      { say: 'Remember heritability from lesson 1: the share of the differences between plants that comes from genes. Only that share is passed on.' },
      {
        say: 'Say a population averages 100 grams of seed per plant. You keep the best, and they average 120 grams. The gap, 20 grams, is S.',
        board: {
          title: 'The breeder’s equation',
          lines: [
            'S = mean of the chosen − mean of the population',
            'R = h² × S, the gain in the next generation',
            'Example: S = 20 g, h² = 0.3 → R = 6 g',
            'Next generation averages about 106 g, not 120 g',
          ],
        },
      },
      { say: 'Why only 6 grams? Most of the 20 was luck: a better spot in the field, more water, less shade. Luck is not inherited.' },
      {
        solve: {
          title: 'The response to selection',
          prompt: 'A wheat population averages 80 cm tall. You select plants averaging 70 cm, aiming for shorter wheat that stands up. Heritability of height is 0.6. By how many cm do you expect the next generation to be shorter?',
          answer: 6,
          unit: 'cm',
          hints: [
            'S is the gap between the chosen plants and the population: 80 − 70.',
            'R = h² × S = 0.6 × 10.',
          ],
          solution: 'S = 80 − 70 = 10 cm. R = 0.6 × 10 = 6 cm. The next generation should average about 74 cm, 6 cm shorter.',
          after: 'Height is quite heritable, so selection moves it quickly. Yield is another story.',
        },
      },
      { say: 'The heritability of yield on a single plant is often very low, around 0.1 or less. One plant’s yield is mostly its spot in the field.' },
      {
        say: 'So breeders do not judge yield on one plant. They judge a family or line, in plots, with reps, across locations and years.',
        board: {
          title: 'Raising heritability without changing genes',
          lines: [
            'Judge lines in plots, not single plants',
            'More reps and more locations average out luck',
            'A uniform field and careful plot work',
            'Select easy, heritable traits early, yield later',
          ],
        },
      },
      {
        check: {
          ask: 'Why do breeders test yield on plots at many locations instead of picking the highest-yielding single plants?',
          replies: ['Single plants cannot be weighed', 'A single plant’s yield is mostly luck of its spot, so its heritability is low', 'Locations change the genes', 'It is a legal requirement'],
          right: 1,
          why: 'Averaging over plots, reps and places cancels out most of the luck. What is left is mostly genetic, so heritability goes up and selection works.',
        },
      },
      { say: 'Heritability is not fixed for a trait. It belongs to one population in one set of fields, so a number from a paper is only a guide.' },
      { say: 'Breeders also care about time. Gain per year is gain per cycle divided by the years each cycle takes.' },
      {
        say: 'That is why programs grow winter nurseries, use greenhouses under long days, called speed breeding, and use genomic selection to skip steps.',
        board: {
          title: 'Gain per year',
          lines: [
            'Gain per year = R ÷ years per cycle',
            'Winter nurseries: two seasons a year',
            'Speed breeding: long days under lights, more generations',
            'Genomic selection: predict before the field test',
          ],
        },
      },
      {
        solve: {
          title: 'Faster cycles',
          prompt: 'A program gains 6 grams per plant each cycle. A cycle takes 3 years. With a winter nursery it takes 1.5 years. How many grams a year does the faster program gain?',
          answer: 4,
          unit: 'grams a year',
          hints: [
            'Gain per year = gain per cycle ÷ years per cycle.',
            '6 ÷ 1.5 = ?',
          ],
          solution: 'The slow program gains 6 ÷ 3 = 2 grams a year. With the winter nursery, 6 ÷ 1.5 = 4 grams a year: twice as fast for the same selection.',
        },
      },
      { say: 'Common mistakes: forgetting that luck is in S, selecting so hard that variation runs out, and choosing on one site that was unusual that year.' },
      { say: 'Check your own prediction against reality. Grow the chosen plants’ offspring beside the old population and measure the real gain.' },
      {
        check: {
          ask: 'A breeder selects plants 30 kg better than average, but heritability is only 0.1. What gain should she expect?',
          replies: ['30 kg', '3 kg', '0.3 kg', '300 kg'],
          right: 1,
          why: 'R = h² × S = 0.1 × 30 = 3 kg. Low heritability means most of the 30 kg was luck of the field and will not be passed on.',
        },
      },
      {
        note: {
          prompt: 'Write the breeder’s equation in your notebook and, in a line, what each letter means.',
          example: 'R = h² × S. S is how much better the chosen plants are; h² is the share that is genetic; R is the gain next time.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we put this together and read a real multi-location trial the way a professional does.' },
    ],
    recap: [
      'S is how much better the selected plants are than the population; R = h² × S is the gain you can expect.',
      'Yield on single plants has low heritability, so lines are tested in plots, with reps, across places and years.',
      'Gain per year is gain per cycle divided by years per cycle; winter nurseries and speed breeding shorten the cycle.',
    ],
    words: [
      { term: 'selection differential', means: 'how much better the chosen plants are than the population average' },
      { term: 'response to selection', means: 'the gain seen in the next generation after selection' },
      { term: 'breeder’s equation', means: 'R = h² × S, the gain predicted from heritability and the selection differential' },
      { term: 'winter nursery', means: 'a field in a warm place where an extra generation is grown in the off-season' },
      { term: 'speed breeding', means: 'growing plants under long days in a greenhouse to fit in more generations a year' },
    ],
    homework: {
      deed: 'Measure 20 plants or seeds and work out a selection differential',
      how: '1. Measure 20 of something living that varies: the length of 20 bean or pea pods from a store bag, 20 leaves of one houseplant, or the weight of 20 potatoes.\n2. Find the mean of all 20.\n3. "Select" the best 5 by your goal and find their mean.\n4. Work out S, then R for heritability values of 0.2 and 0.6.\n5. Write two sentences on why the two Rs differ so much.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'crop302-8',
    title: 'Reading a multi-location trial like a pro',
    minutes: 13,
    goals: [
      'Average a variety across locations and judge how stable it is',
      'Use the LSD and the CV to judge a trial’s results and quality',
      'Spot the common ways trial data are misread',
    ],
    steps: [
      {
        say: 'In lesson 2 you read one trial. Real decisions use many: several locations and years. Today you read them like an agronomist does.',
        board: {
          title: 'CROP 302 · Lesson 8: Multi-location trials',
          lines: [
            'The mean across locations',
            'Stability: does it win everywhere?',
            'The LSD and the CV: is the trial trustworthy?',
            'Misreadings to avoid',
          ],
        },
      },
      { say: 'Here is a made-up corn trial at four locations. Yields are in bushels an acre, adjusted to a standard moisture, usually 15 or 15.5 percent.' },
      {
        say: 'Look across the rows before you look at the top line.',
        board: {
          title: 'Three hybrids, four locations (bu/acre)',
          lines: [
            '           Site 1  Site 2  Site 3  Site 4',
            'Hybrid A    212     198     225     205',
            'Hybrid B    230     170     240     180',
            'Check       205     195     215     200',
            'LSD (0.10) at each site: 12',
          ],
        },
      },
      {
        solve: {
          title: 'Hybrid A’s mean',
          prompt: 'From the board, what is Hybrid A’s average yield across the four sites?',
          answer: 210,
          unit: 'bu/acre',
          hints: [
            'Add the four yields: 212 + 198 + 225 + 205.',
            'The sum is 840. Divide by 4.',
          ],
          solution: '212 + 198 + 225 + 205 = 840. 840 ÷ 4 = 210 bu/acre.',
        },
      },
      { say: 'Always do the arithmetic yourself. Reports round, and a quick sum catches a typo or a site left out of an average.' },
      { say: 'Hybrid B also averages 205. So A and B are close on average, but look how differently they get there.' },
      { say: 'B is great on two sites and poor on two. A is steady: it edges the check everywhere, by 3 to 10 bushels. A farmer with mixed fields may prefer A.' },
      { say: 'But be careful. None of A’s gaps over the check clears the LSD of 12. Steady, yes; proven better than the check at any one site, no.' },
      {
        check: {
          ask: 'Hybrid B wins big on sites 1 and 3 and loses big on 2 and 4. What should you ask next?',
          replies: ['Nothing: the average says it all', 'What sites 2 and 4 had in common, such as dry soils or a disease', 'Whether B’s bag is prettier', 'How tall the check was'],
          right: 1,
          why: 'An uneven hybrid often has a weakness that shows only in some conditions. If the farmer’s fields are like sites 2 and 4, B is a poor fit.',
        },
      },
      {
        say: 'Next, the trial’s own quality. The CV, coefficient of variation, says how noisy the plots were. Lower is better.',
        board: {
          title: 'Is the trial trustworthy?',
          lines: [
            'CV = plot-to-plot noise as a percent of the mean',
            'Under about 10% for corn yield: a good trial',
            'Over about 15%: read it with great caution',
            'A gap smaller than the LSD is not shown to be real',
          ],
        },
      },
      { say: 'The numbers I gave for CV are rules of thumb. Each university states its own standard in its report notes, so read the notes.' },
      {
        say: 'Now the misreadings. These cost farmers money every year.',
        board: {
          title: 'Common misreadings',
          lines: [
            'One site, one year: weather may have decided it',
            'Comparing across trials that differ in fields',
            'A strip demo with no reps or randomizing',
            'Ignoring maturity: a later hybrid may just be wetter',
            'Only the company’s own plots, never an independent trial',
          ],
        },
      },
      { say: 'And watch for selection after the fact: someone who shows you only the sites where his hybrid won is telling you a story, not a result.' },
      { say: 'The fix: look for head-to-head data across many sites and two or three years, from independent trials as well as the company’s own.' },
      {
        check: {
          ask: 'A trial’s report says CV = 22%. How should you treat its results?',
          replies: ['As very reliable', 'With great caution: the plots were noisy', 'As proof the top entry is best', 'The CV does not matter'],
          right: 1,
          why: 'A high CV means plots of the same entry varied a lot, so only big gaps can be trusted. Many universities flag or drop sites with a CV that high.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Sum up the trial for a farmer',
          prompt: 'Write a short note to a farmer comparing Hybrids A and B from the board: their averages, how stable each is across sites, what the LSD means, and which you would test first on his farm.',
          starter: 'Hybrid B is the best, buy it.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Gives the averages', uses: '210' },
            { name: 'Mentions the LSD', uses: 'LSD|least significant difference', flags: 'i' },
            { name: 'Talks about the sites or locations', uses: 'site|location', flags: 'i' },
            { name: 'Speaks of stability or consistency', uses: 'stable|steady|consistent', flags: 'i' },
          ],
          hints: [
            'Start with the two averages: A 210 and B 205.',
            'Say A edged the check at every site, though no gap cleared the LSD, while B swung from 170 to 240.',
            'Explain the LSD of 12 in plain words, and end with a fair suggestion.',
          ],
          solution: 'Across the four sites, Hybrid A averaged 210 bu/acre and Hybrid B 205. A was steady: it edged the check at every location, though never by more than the LSD. B was not stable. It yielded 230 and 240 on two sites but only 170 and 180 on the others. The LSD at each site was 12, so gaps smaller than that may just be noise. If your fields are like sites 2 and 4, A is the safer choice. I would plant A on most acres and try B on one field to see how it fits.',
          review: 'Gives both means correctly, explains the LSD in plain words, compares stability across sites, and makes a cautious, fair recommendation.',
          after: 'That is a fair, useful note. Advice that shows the numbers earns trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a hybrid that wins on average not always the right choice for one farm?',
          look: ['average', 'site', 'stable', 'conditions'],
          model: 'An average hides how a hybrid did at each site. A hybrid that swings up and down may have a weakness, like drought or a disease, that matches this farm’s fields. A steady hybrid may serve that farm better.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Practice. Next unit you go on the job: setting up trials, testing seed, and advising real growers.' },
    ],
    recap: [
      'Average each entry across sites, then look across the row to see how stable it is.',
      'The LSD says which gaps are real; the CV says how noisy the trial was, and a high CV calls for caution.',
      'Avoid one-site, one-year decisions, unreplicated strip demos, comparisons across trials, and ignoring maturity.',
    ],
    words: [
      { term: 'multi-location trial', means: 'the same entries tested at several sites, to see how they do in different conditions' },
      { term: 'coefficient of variation', means: 'CV: plot-to-plot noise as a percent of the trial mean' },
      { term: 'stability', means: 'how steadily an entry performs across sites and years' },
      { term: 'head-to-head', means: 'two entries compared in the same plots and fields' },
      { term: 'strip demo', means: 'a side-by-side planting with no reps, useful to look at but weak as proof' },
    ],
    homework: {
      deed: 'Compare two entries across all sites of a university trial',
      how: '1. Open your state university’s latest corn, soybean or wheat variety trial report (search the crop, your state and "variety trial results").\n2. Pick two entries that appear at every location.\n3. Write their yield at each site and work out each one’s average.\n4. Note the LSD and CV at each site from the table notes.\n5. Write three sentences: which is steadier, which gaps are real, and which you would try first.',
    },
  },

  // ════════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'crop302-9',
    title: 'On the job: setting up a seed company’s yield trial',
    minutes: 13,
    goals: [
      'Turn a manager’s request into a plot plan and a count of plots',
      'Lay out a randomized complete block design in the field',
      'Keep clean, honest trial data from seed packet to harvest',
    ],
    steps: [
      {
        say: 'Welcome to the job. Today you are a research associate at a seed company, and your manager has just sent you an email.',
        board: {
          title: 'CROP 302 · Lesson 9: Running a yield trial',
          lines: [
            'The request: entries, checks, reps, locations',
            'The design: randomized complete blocks',
            'The tools: plot maps, packets, a field book app',
            'Honest data, and safe field work',
          ],
        },
      },
      {
        say: 'Here is the email.',
        board: {
          title: 'From: your manager',
          lines: [
            '"Please set up this year’s preliminary yield trial.',
            '30 experimental hybrids plus 2 commercial checks.',
            '3 reps at each of 4 locations.',
            'Send me the plot count and maps by Friday."',
          ],
        },
      },
      { say: 'The first thing to work out is size: how many plots, and so how much seed, land and time. Every entry appears once in every rep at every site.' },
      {
        solve: {
          title: 'How many plots?',
          prompt: '30 hybrids plus 2 checks, 3 reps, 4 locations. How many plots must be planted in all?',
          answer: 384,
          unit: 'plots',
          hints: [
            'Entries per rep: 30 + 2.',
            '32 entries × 3 reps × 4 locations.',
          ],
          solution: '32 entries × 3 reps = 96 plots a location. 96 × 4 locations = 384 plots.',
          after: 'Right. Now you can order seed packets and tell the planting crew how big the job is.',
        },
      },
      {
        say: 'The design is the randomized complete block, the workhorse of crop trials. Each rep is a block holding every entry once, in a random order.',
        board: {
          title: 'Randomized complete block design (RCBD)',
          lines: [
            'Each block (rep) holds all 32 entries once',
            'Random order inside each block, drawn fresh',
            'Lay blocks across the field’s slope or soil change',
            'So each block is as uniform as possible inside',
          ],
        },
      },
      { say: 'Why random? If you plant the favorites on the good end of the field every time, they win for a reason that has nothing to do with genes.' },
      {
        check: {
          ask: 'A field slopes from a wet low end to a dry high end. How should you lay out the three blocks?',
          replies: ['All three running from the low end to the high end', 'Each block across the slope, one low, one middle, one high', 'Put the checks at the low end', 'Blocks do not matter if you randomize'],
          right: 1,
          why: 'A block should be as alike inside as it can be. Laying blocks across the slope puts the wet and dry differences between blocks, where the analysis can remove them.',
        },
      },
      { say: 'In practice, randomizing is done by software: a spreadsheet’s random numbers, a statistics package, or the company’s own breeding database.' },
      {
        say: 'The paperwork matters as much as the planting.',
        board: {
          title: 'Tools of a trial',
          lines: [
            'Plot map: which entry is in which plot',
            'Barcoded seed packets, packed and checked against the map',
            'A field book app on a tablet to record notes and data',
            'Harvest data: weight, moisture, test weight, per plot',
          ],
        },
      },
      { say: 'Check the packets twice against the map before planting. A swapped packet makes two plots wrong and can sink a good hybrid.' },
      { say: 'All season you note stand counts, flowering dates, disease scores and lodging. At harvest a plot combine weighs each plot and reads its moisture.' },
      { say: 'Data integrity is an ethic of this job. If a plot is lost to a washout or a deer, mark it missing. Never fill it in or tidy a number you dislike.' },
      { say: 'And field safety: heat, long days, machinery and ticks. Drink water, wear what you are given, and never reach into a machine that is running.' },
      {
        check: {
          ask: 'A plot was flattened by a tractor before harvest. What do you record?',
          replies: ['The average of the other two reps', 'Mark it missing, with a note of what happened', 'The yield of the best rep', 'Leave the hybrid out of the trial entirely'],
          right: 1,
          why: 'A missing value with a reason is honest and the analysis can handle it. Filling in a number invents data, which is a serious breach in research.',
        },
      },
      {
        note: {
          prompt: 'List the steps of setting up this trial, from the manager’s email to the planter, in the order you would do them.',
          example: 'Count plots → order seed → randomize each block → print maps → pack and barcode packets → check packets against maps → plant → load the field book.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, the seed itself: the lab that tests every lot before a single bag is sold.' },
    ],
    recap: [
      'Plots = entries × reps × locations; that number drives the seed, land and labor a trial needs.',
      'In a randomized complete block design each block holds every entry once in random order, laid across the field’s changes.',
      'Plot maps, barcoded packets and a field book app keep the trial straight; check packets against the map.',
      'Record a lost plot as missing with a reason; never invent or tidy data.',
    ],
    words: [
      { term: 'research associate', means: 'a technician who plans and runs trials for a breeding program' },
      { term: 'randomized complete block design', means: 'a layout where each block holds every entry once, in random order' },
      { term: 'plot map', means: 'a map showing which entry is planted in which plot' },
      { term: 'field book', means: 'the record of notes and data taken on each plot, often an app on a tablet' },
      { term: 'data integrity', means: 'keeping data complete, accurate and unaltered' },
    ],
    homework: {
      deed: 'Randomize a small trial in a spreadsheet and draw its plot map',
      how: '1. Open a free spreadsheet (Google Sheets or similar).\n2. List 6 entries: A to E and a Check.\n3. For each of 3 reps, put the 6 entries in a column with =RAND() beside them and sort by the random number.\n4. Draw the plot map: 3 blocks of 6 plots, numbered 101–106, 201–206, 301–306.\n5. Save the sheet or a photo of the map.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'crop302-10',
    title: 'On the job: the seed lab tests a lot',
    minutes: 13,
    goals: [
      'Describe the warm germination, cold and tetrazolium tests',
      'Read a seed label and know what the law requires on it',
      'Adjust a seeding rate for germination',
    ],
    steps: [
      {
        say: 'Today you work in a seed lab. A grower’s whole season starts with a bag of seed, and the lab says whether the seed in it will grow.',
        board: {
          title: 'CROP 302 · Lesson 10: The seed lab',
          lines: [
            'The standard warm germination test',
            'Vigor: the cold test and others',
            'The quick test: tetrazolium',
            'The label, the law, and certified seed',
          ],
        },
      },
      { say: 'In lesson 4 you read a seed tag. Now you make the numbers on it. In the U.S., seed labs follow the AOSA Rules for Testing Seeds.' },
      {
        say: 'The standard germination test is done in ideal, warm, moist conditions. It tells you the best the seed can do.',
        board: {
          title: 'Standard germination test',
          lines: [
            '400 seeds: four reps of 100',
            'Warm and moist, in paper towels or sand',
            'Counted at set days; soybeans: about 8 days',
            'Only normal seedlings count as germinated',
            'Weak or deformed seedlings count against it',
          ],
        },
      },
      { say: 'But fields in spring are cold and wet. So labs also run vigor tests, which ask how the seed does under stress.' },
      {
        say: 'The cold test holds seed in cold, wet soil for about a week, then warms it. The tetrazolium test stains living tissue red in a day or two.',
        board: {
          title: 'Vigor and quick tests',
          lines: [
            'Cold test: about 10 °C wet soil, then warm: corn',
            'Accelerated aging: hot and humid, then germinate: soybeans',
            'Tetrazolium (TZ): live tissue stains red',
            'Vigor tests are not on the label, but buyers ask',
          ],
        },
      },
      {
        lab: {
          title: 'A lot that looks fine on paper',
          at: 2,
          intro: 'Come to the seed trays. Zuri has finished tests on one corn seed lot, and a customer is waiting on the answer.',
          steps: [
            {
              do: 'Read the warm germination test',
              see: 'Four reps of 100 seeds: 94, 92, 95 and 91 normal seedlings. Zuri has written the lot’s germination as 93 percent.',
            },
            {
              do: 'Read the cold test',
              ask: 'The cold test shows only 72 normal seedlings per 100. What does the gap from 93 tell you?',
              replies: ['The seed is alive but weak, so it may struggle in a cold, wet spring', 'The warm test was done wrong', 'The seed is dead'],
              right: 0,
              why: 'A big gap between warm and cold results means low vigor. The seed grows well in ideal conditions but may give a poor stand if planted early into cold soil.',
            },
            {
              do: 'Look at seeds cut after the tetrazolium stain',
              see: 'Most embryos are bright red. Some have white, unstained patches near the root tip: dead tissue, so those seeds will give weak or no seedlings.',
            },
            {
              do: 'Decide what to tell the seed manager',
              ask: 'What is the most useful advice?',
              replies: ['Sell it with no comment', 'Label the 93% germination, and steer the lot to later planting or warmer fields', 'Throw the lot away'],
              right: 1,
              why: 'The label must show the real germination. Vigor is extra information. A lot like this can still do well when planted into warm soil, so it is often sent where it will be planted later.',
            },
          ],
          record: 'In your own words: why can seed with a good germination still give a poor stand?',
          after: 'That is the daily judgment of a seed analyst. The numbers are only useful when someone explains what they mean for the field.',
        },
      },
      {
        say: 'Labels are law. In the U.S., the Federal Seed Act and each state’s seed law say what a label must show.',
        board: {
          title: 'What a U.S. seed label must show',
          lines: [
            'The kind and variety (or "variety not stated")',
            'Purity, other crop seed, inert matter, weed seed',
            'Germination percent',
            'The month and year it was tested',
            'Who labeled it; check your state for extras',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these must a U.S. seed label show?',
          replies: ['The cold test result', 'The germination percent and the date it was tested', 'The breeder’s name', 'The yield in last year’s trial'],
          right: 1,
          why: 'Germination and the test date are required, along with purity, weed seed and more. Vigor tests are useful but are not required on the label. The test date matters because seed loses life in storage.',
        },
      },
      { say: 'Certified seed goes further. A state agency checks the fields and the seed, so the buyer knows the variety is true and pure.' },
      { say: 'The classes go breeder seed, then foundation, then registered, then certified seed, each grown from the one before, with a tag for each class.' },
      { say: 'Seed loses life in storage, faster when warm and damp. That is why the test date is on the label, and why old seed is tested again before it is sold.' },
      { say: 'A grower adjusts the rate for germination, because only live seed makes plants. You did this with pure live seed in lesson 4.' },
      {
        solve: {
          title: 'Seeds to plant for a target stand',
          prompt: 'A grower wants 140,000 live soybean seeds per acre. The lot’s germination is 90%. How many seeds per acre should she plant? Round to the nearest whole seed.',
          answer: 155556,
          tolerance: 50,
          unit: 'seeds/acre',
          hints: [
            'Only 90% will grow, so she must plant more than 140,000.',
            'Divide: 140,000 ÷ 0.90.',
          ],
          solution: '140,000 ÷ 0.90 = 155,556 seeds per acre. Planting 140,000 would give only 126,000 live seeds.',
          after: 'Right. Many growers then add a little more for losses in the field.',
        },
      },
      {
        check: {
          ask: 'Certified seed carries a blue tag. What does that tell a buyer most of all?',
          replies: ['The seed was treated with a fungicide', 'A state agency checked that it is the true variety and meets purity standards', 'It germinated at 100%', 'It was grown organically'],
          right: 1,
          why: 'Certification is about genetic identity and purity, checked in the field and the lab by a state agency. It does not mean organic or treated, and germination is still on its own label line.',
        },
      },
      { say: 'Ethics in the seed lab: test the sample you were sent, as the rules say, and report what you find, even when the company hoped for better.' },
      {
        explain: {
          ask: 'In your own words: what is the difference between a germination test and a vigor test, and why do growers want both?',
          look: ['ideal', 'stress', 'cold', 'stand'],
          model: 'A germination test shows how many seeds grow in ideal warm conditions. A vigor test like the cold test shows how they cope with stress. A grower planting early into cold soil wants to know both, because weak seed can fail there.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the rules and stewardship that come with biotech traits, and a farmer who needs your advice on them.' },
    ],
    recap: [
      'The warm germination test counts normal seedlings from 400 seeds in ideal conditions; it is the number on the label.',
      'Vigor tests such as the cold test and accelerated aging show how seed copes with stress; TZ is a quick viability test.',
      'U.S. labels must show germination, purity, weed seed and the test date; certified seed is checked by a state agency.',
      'Seeds to plant = target live seeds ÷ germination.',
    ],
    words: [
      { term: 'normal seedling', means: 'a seedling with the root and shoot it needs to grow into a plant' },
      { term: 'vigor', means: 'how well seed performs under stress, beyond whether it is alive' },
      { term: 'cold test', means: 'a vigor test that holds seed in cold, wet soil before warming it' },
      { term: 'tetrazolium test', means: 'a quick test that stains living seed tissue red' },
      { term: 'certified seed', means: 'seed checked by a state agency to be the true, pure variety' },
      { term: 'AOSA', means: 'the Association of Official Seed Analysts, which writes the U.S. rules for testing seed' },
    ],
    homework: {
      deed: 'Check a real seed label against your state’s seed law, like an inspector',
      how: '1. Find your state department of agriculture’s seed program page (search your state and "seed law labeling").\n2. Note what it says a label must show, for farm seed and for vegetable or flower packets.\n3. Take two real labels: packets at home or in a store, or a photo of a farm seed tag online.\n4. Check each against the list. Is anything missing? How old is the test date or packed-for year?\n5. Write a three-sentence label-check memo for each, as a state seed inspector would. Keep it; do not send it to anyone.',
      link: 'https://www.aosaseed.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'crop302-11',
    title: 'On the job: biotech traits, rules and refuges',
    minutes: 13,
    goals: [
      'Name who regulates biotech crops in the U.S. and what each agency checks',
      'Work out a Bt corn refuge and explain why it matters',
      'Advise a grower on stewardship honestly, in writing',
    ],
    steps: [
      {
        say: 'Today a farmer calls you, his seed adviser. He is planting Bt corn and asks, "Do I really need that refuge?" By the end you can answer him well.',
        board: {
          title: 'CROP 302 · Lesson 11: Traits on the farm',
          lines: [
            'Who regulates biotech crops in the U.S.',
            'Stewardship: the grower’s agreement',
            'Refuges and insect resistance',
            'Neighbors, markets and labels',
          ],
        },
      },
      { say: 'In lesson 3 you learned what a GE trait is. Before one reaches a farm in the U.S., it passes through more than one agency.' },
      {
        say: 'Three agencies share the work, under what is called the Coordinated Framework.',
        board: {
          title: 'U.S. oversight of biotech crops',
          lines: [
            'USDA APHIS: could it harm plant health or agriculture?',
            'EPA: plants that make their own pesticide, like Bt',
            'FDA: food and feed safety, through a consultation',
            'The details have changed in recent years',
            'Check the agencies’ current pages, not old notes',
          ],
        },
      },
      { say: 'Other countries run their own approvals. A trait approved here may not be approved in a country that buys the grain. That is why markets matter.' },
      { say: 'A grower who buys a trait signs a stewardship or technology use agreement. It is a contract: no saving seed, and follow the refuge and the labels.' },
      {
        say: 'Now the refuge. Insects that survive Bt are rare. A refuge of non-Bt corn keeps plenty of ordinary insects nearby to mate with the rare survivors.',
        board: {
          title: 'Why a refuge works',
          lines: [
            'Bt kills most target insects in the Bt field',
            'Rare resistant survivors emerge',
            'They mate with the many from the refuge',
            'Their young are mostly still killed by Bt',
            'So resistance builds far more slowly',
          ],
        },
      },
      { say: 'This is not theory. Western corn rootworm and some caterpillars have evolved resistance to Bt traits in parts of the U.S. where refuges were skipped.' },
      {
        check: {
          ask: 'Why does a refuge of non-Bt corn slow down resistance?',
          replies: ['Refuge corn kills the resistant insects', 'Susceptible insects from the refuge mate with the rare survivors, keeping resistance rare', 'Insects prefer the refuge and leave the Bt corn alone', 'The refuge makes more Bt protein'],
          right: 1,
          why: 'The refuge is a nursery for susceptible insects. When they mate with the few survivors from the Bt field, most offspring are still killed by Bt, so resistance builds slowly.',
        },
      },
      {
        say: 'Refuge size and placement depend on the product and the region. The product’s stewardship guide is the rule. Here is a common case.',
        board: {
          title: 'A common refuge rule (check the product’s guide)',
          lines: [
            'Many single-trait Bt corn products, Corn Belt:',
            '20% of the farm’s corn acres as a structured refuge',
            'Corn borer refuge within half a mile of the Bt field',
            'Many stacked products: a 5% blend, refuge-in-a-bag',
            'Cotton-growing areas often need more',
          ],
        },
      },
      {
        solve: {
          title: 'Sizing the refuge',
          prompt: 'The farmer grows 600 acres of corn in all, and his product needs a 20% structured refuge of his total corn acres. How many acres must be planted to non-Bt refuge corn?',
          answer: 120,
          unit: 'acres',
          hints: [
            'The 20% is of all his corn acres, not of the Bt acres.',
            '0.20 × 600 = ?',
          ],
          solution: '20% of 600 corn acres is 0.20 × 600 = 120 acres of refuge. The other 480 acres can be Bt corn.',
          after: 'Right. A common mistake is to take 20% of the Bt acres only, which leaves the refuge too small.',
        },
      },
      { say: 'A refuge may be sprayed for insects if needed, but not with Bt sprays, so its insects stay susceptible. The guide says what is allowed.' },
      { say: 'Herbicide-tolerant traits bring a different duty. The herbicide label is the law, and drift onto a neighbor’s crop or garden can do real harm.' },
      { say: 'In the store, many foods made with bioengineered crops must now carry a U.S. bioengineered disclosure, under a USDA rule in force since 2022.' },
      {
        check: {
          ask: 'A grower plans to sell grain from a new trait to an elevator that ships overseas. What should he check first?',
          replies: ['Nothing: U.S. approval covers every market', 'Whether the elevator accepts it, as some export markets may not have approved it', 'Only the yield', 'Whether the trait is red or yellow'],
          right: 1,
          why: 'Approval differs by country. Stewardship guides tell growers to confirm where the grain can go before planting, so the crop is not refused at the elevator.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Answer the farmer',
          prompt: 'Write a short, friendly email answering the farmer’s question, "Do I really need that refuge?" He grows 600 acres of corn and his product needs a 20% structured refuge.',
          starter: 'Hi, you don’t really need a refuge.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Uses the word refuge', uses: 'refuge', flags: 'i' },
            { name: 'Gives the 20 percent rule', uses: '20 ?%|20 percent|twenty percent', flags: 'i' },
            { name: 'Gives his acres of refuge', uses: '120' },
            { name: 'Points him to the guide or agreement', uses: 'guide|agreement|stewardship', flags: 'i' },
            { name: 'Says why: resistance', uses: 'resist', flags: 'i' },
          ],
          hints: [
            'Answer yes plainly, then say why in a sentence about resistance.',
            'Do the math for him: 20% of 600 acres is 120 acres.',
            'Point him to the product’s stewardship guide and the agreement he signed.',
          ],
          solution: 'Hi Dale,\n\nYes, you do need the refuge, and it protects you as much as anyone. Insects that survive Bt are rare. The refuge keeps ordinary insects nearby to mate with them, so resistance builds slowly and the trait keeps working on your farm. Rootworms have already beaten some Bt traits where refuges were skipped.\n\nYour product needs a 20% structured refuge of all your corn acres. On 600 acres, that is 120 acres of non-Bt corn, planted within half a mile of the Bt fields. It is also part of the stewardship agreement you signed. I can send the product guide and help you pick a refuge hybrid.\n\nBest,\nSam',
          review: 'Answers yes clearly, explains resistance in plain words, works out 120 acres, points to the stewardship guide and agreement, and stays friendly rather than preachy.',
          after: 'Clear, kind and correct. That is how an adviser keeps a customer and protects a trait.',
        },
      },
      {
        note: {
          prompt: 'Write the three U.S. agencies that oversee biotech crops and, beside each, what it checks.',
          example: 'USDA APHIS: plant health. EPA: plants that make a pesticide, like Bt. FDA: food and feed safety.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you sit down with a grower to choose and order seed: the work of a seed adviser.' },
    ],
    recap: [
      'In the U.S., USDA APHIS, the EPA and the FDA share oversight of biotech crops; the rules change, so check current pages.',
      'A refuge keeps susceptible insects mating with rare survivors, so resistance builds slowly; skipping it has bred resistance.',
      'Refuge size comes from the product’s guide; a 20% refuge is of all the farm’s corn acres.',
      'Stewardship also means following herbicide labels, avoiding drift, and checking which markets accept a trait.',
    ],
    words: [
      { term: 'Coordinated Framework', means: 'the U.S. arrangement that splits biotech oversight among USDA, EPA and FDA' },
      { term: 'stewardship agreement', means: 'the contract a grower signs to use a trait: rules on refuge, labels and seed saving' },
      { term: 'structured refuge', means: 'a separate block of non-Bt corn planted near the Bt fields' },
      { term: 'refuge-in-a-bag', means: 'non-Bt seed blended into the Bt seed in the same bag' },
      { term: 'insect resistance management', means: 'the practices that slow insects from becoming resistant to a trait' },
      { term: 'bioengineered disclosure', means: 'the U.S. label required on many foods made with bioengineered crops' },
    ],
    homework: {
      deed: 'Find a bioengineered disclosure on a real food package',
      how: '1. Look at five packaged foods at home or in a store that contain corn, soy, canola or sugar beet sugar.\n2. Note which carry a "bioengineered" disclosure: words, the round symbol, a QR code or a phone number.\n3. Read the USDA page on the standard and write two sentences on what the disclosure does and does not tell a shopper.\n4. Keep your list of the five foods.',
      link: 'https://www.ams.usda.gov/rules-regulations/be',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'crop302-12',
    title: 'On the job: helping a grower choose and order seed',
    minutes: 13,
    goals: [
      'Match hybrids to a grower’s fields using trial data and ratings',
      'Work out seed units and seed cost per acre for an order',
      'Advise honestly about patents, seed saving and your own interests',
    ],
    steps: [
      {
        say: 'Last job of this unit. A grower with 300 acres of corn sits down with you in January: "Which hybrids, and how much seed do I order?"',
        board: {
          title: 'CROP 302 · Lesson 12: The seed order',
          lines: [
            'Know the fields first',
            'Match hybrids: maturity, ratings, trial data',
            'Spread the risk across hybrids',
            'Units, cost per acre, and the rules on seed',
          ],
        },
      },
      { say: 'A good adviser asks before recommending. What maturity fits his season? Which fields are drought-prone, and which have a disease history?' },
      {
        say: 'Then match hybrids to fields, using what you learned in lessons 4 and 8.',
        board: {
          title: 'Placing a hybrid',
          lines: [
            'Relative maturity that fits the field and harvest plan',
            'Disease ratings for the field’s known problems',
            'Head-to-head yields from independent multi-site trials',
            'Standability and drought scores for tough fields',
          ],
        },
      },
      { say: 'His back fields have a history of gray leaf spot, a corn leaf disease. A hybrid rated strong against it goes there, even if another tops the averages.' },
      {
        check: {
          ask: 'The grower wants to plant all 300 acres to the single hybrid that topped last year’s trial. What is the best advice?',
          replies: ['Do it: the top hybrid is always best', 'Spread the acres across two or three proven hybrids to spread risk', 'Plant ten untried hybrids', 'Wait for the trial in two years'],
          right: 1,
          why: 'One year’s winner may not repeat, and one hybrid on every acre puts all the risk in one basket. Two or three proven hybrids, with different strengths and maturities, also spread out the harvest.',
        },
      },
      {
        say: 'Now the order. Seed corn is commonly sold in units of 80,000 kernels. Here is how to size it.',
        board: {
          title: 'Sizing a seed order',
          lines: [
            'Seeds needed = acres × seeding rate',
            'Units = seeds needed ÷ 80,000',
            'Round up to whole units',
            'Cost per acre = rate ÷ 80,000 × price per unit',
          ],
        },
      },
      {
        solve: {
          title: 'How many units?',
          prompt: 'The grower plants 300 acres at 34,000 seeds per acre. Seed comes in 80,000-kernel units. How many whole units must he order?',
          answer: 128,
          unit: 'units',
          hints: [
            'Seeds needed: 300 × 34,000 = 10,200,000.',
            '10,200,000 ÷ 80,000 = 127.5. You cannot buy half a unit.',
          ],
          solution: '300 × 34,000 = 10,200,000 seeds. ÷ 80,000 = 127.5 units. Round up to 128 units.',
        },
      },
      {
        solve: {
          title: 'Seed cost per acre',
          prompt: 'A unit costs $300, and he plants 34,000 seeds per acre. What is his seed cost per acre?',
          answer: 127.5,
          tolerance: 0.05,
          unit: 'dollars/acre',
          hints: [
            'An acre uses 34,000 ÷ 80,000 of a unit.',
            '0.425 of a unit × $300 = ?',
          ],
          solution: '34,000 ÷ 80,000 = 0.425 units per acre. 0.425 × $300 = $127.50 per acre.',
          after: 'Right. With that number you can compare any two hybrids, as you did in lesson 4.',
        },
      },
      { say: 'Check your order before it goes in: acres add up to his real acres, the rate matches each field, and the units are rounded up, never down.' },
      {
        say: 'Then the rules on seed, which you met in lesson 4, as they come up at the table.',
        board: {
          title: 'Seed and the law (U.S.)',
          lines: [
            'Utility-patented seed: no saving or replanting',
            'The Supreme Court upheld this in 2013 (Bowman v. Monsanto)',
            'PVP variety: may save for his own farm, not sell',
            'Hybrids: saving gives poor seed anyway',
          ],
        },
      },
      { say: 'Order early, too. Popular hybrids sell out, and many companies give a discount for an early order or early payment.' },
      { say: 'Many soybean growers ask about saving seed. If the variety is patented, saving it breaks the agreement and the law. Say so plainly.' },
      { say: 'Your own interest is an ethics question too. If you earn a commission from one company, tell the grower, and show him independent data as well.' },
      {
        check: {
          ask: 'You are paid partly on commission by one seed company. What does honest advice require?',
          replies: ['Never mention it', 'Tell the grower, and show independent trial data alongside your own company’s', 'Recommend only the most expensive hybrid', 'Refuse to answer questions'],
          right: 1,
          why: 'Disclosing your interest lets the grower weigh your advice. Independent data shows you are not hiding a better choice. Trust is what keeps an adviser in business.',
        },
      },
      { say: 'Seed dealers, agronomists and independent crop advisers do this work for a living. Many earn the Certified Crop Adviser credential.' },
      {
        explain: {
          ask: 'In your own words: how would you choose hybrids for a grower’s 300 acres, from first question to order?',
          look: ['fields', 'maturity', 'ratings', 'trial', 'units'],
          model: 'I would ask about his fields, season and problems, then match hybrids by maturity, disease ratings and independent trial data, and split the acres across two or three. Then I work out units, rounding up, and the cost per acre.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. In the last unit you run a real seed trial of your own, from plan to report.' },
    ],
    recap: [
      'Know the fields first, then match hybrids by maturity, disease ratings and independent multi-site trial data.',
      'Spread acres across two or three proven hybrids to spread risk and harvest.',
      'Units = acres × rate ÷ 80,000, rounded up; cost per acre = rate ÷ 80,000 × price.',
      'Explain the rules on patented and PVP seed plainly, and disclose any commission.',
    ],
    words: [
      { term: 'seed unit', means: 'the sales unit of seed corn, commonly 80,000 kernels' },
      { term: 'hybrid placement', means: 'matching each hybrid to the fields where its strengths fit' },
      { term: 'seeding rate', means: 'the number of seeds planted per acre' },
      { term: 'farmer’s exemption', means: 'the right under PVP to save seed of a protected variety for one’s own farm' },
      { term: 'Certified Crop Adviser', means: 'a professional credential for crop advisers, with an exam and a code of ethics' },
    ],
    homework: {
      deed: 'Build a seed order sheet for an imagined farm',
      how: '1. Imagine a farm with three fields of corn or soybeans: give each acres and one problem (dry, a disease, wet).\n2. From a university trial report, pick a hybrid or variety for each field and write why in one line.\n3. Choose a seeding rate for each field and work out seeds, units (rounded up) and cost per acre at a price you look up or estimate.\n4. Save it as a one-page sheet or a spreadsheet.',
    },
  },

  // ════════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'crop302-13',
    title: 'Your project: plan a replicated seed trial',
    minutes: 13,
    goals: [
      'Choose two seed lots and one clear question to compare them',
      'Plan reps, coding and a count schedule the way a seed lab would',
      'Write a prediction and a decision rule before any seed is wet',
    ],
    steps: [
      {
        say: 'For the last four lessons you run one real project: a replicated germination trial of two seed lots, done at home, written up like a professional.',
        board: {
          title: 'CROP 302 · Lesson 13: Plan the trial',
          lines: [
            'The project: two seed lots, compared fairly',
            'One question, and a prediction',
            'Reps, coding and a count schedule',
            'A data sheet and a decision rule',
          ],
        },
      },
      { say: 'It uses what this class taught: reps and fair comparisons from lessons 2 and 8, and the seed lab’s methods from lesson 10. And it is yours to keep.' },
      {
        say: 'First, the seed. Pick one crop that sprouts fast, and two lots of it to compare.',
        board: {
          title: 'Choosing two seed lots',
          lines: [
            'A fast crop: radish, lettuce, bean or pea',
            'Two lots: two varieties, or a new and an old packet',
            'Untreated garden seed only: no colored coating',
            'At least 100 seeds of each lot',
          ],
        },
      },
      { say: 'Avoid seed with a pink, blue or green coating. That is a seed treatment, often a fungicide or insecticide, and it is not for handling at home.' },
      {
        say: 'Next, one clear question that a count can answer.',
        board: {
          title: 'A clear question',
          lines: [
            '"Does my old radish packet sprout as well as a new one?"',
            '"Which of two lettuce varieties sprouts better indoors?"',
            'Two lots, one crop, one measure: germination %',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for this project?',
          replies: ['Are seeds good?', 'Do new and 3-year-old radish seed differ in germination percent?', 'Which plant is the prettiest?', 'How do plants grow?'],
          right: 1,
          why: 'It names the crop, the two lots and the measure, so a count can answer it. The others cannot be answered with numbers.',
        },
      },
      { say: 'Now the design. A seed lab uses four reps of 100. At home, use four reps of 25 for each lot: 100 seeds a lot, in rolled damp paper towels.' },
      {
        solve: {
          title: 'How many seeds to count out?',
          prompt: 'Two seed lots, four reps each, 25 seeds in each rep. How many seeds must you count out in all?',
          answer: 200,
          unit: 'seeds',
          hints: [
            'One lot: 4 reps × 25 seeds.',
            '100 seeds a lot × 2 lots.',
          ],
          solution: '4 reps × 25 seeds = 100 seeds a lot. 100 × 2 lots = 200 seeds.',
        },
      },
      {
        say: 'Make it fair, as you did in the field. Treat every rep the same, and keep yourself from leaning on the scale.',
        board: {
          title: 'Keeping it fair',
          lines: [
            'Same towels, same water, same warm spot, 68–77 °F',
            'Code the bags: ask someone to label them A and B',
            'So you count without knowing which lot is which',
            'Shuffle where the bags sit, like a random block',
            'Count on set days: day 4 and day 7',
          ],
        },
      },
      { say: 'Why four reps and not one roll of 100? Reps show how much results vary by chance, and that spread is how you will judge a difference later.' },
      { say: 'Only normal seedlings count: a healthy root and a shoot. A seed that only split its coat, or a stunted, twisted sprout, does not.' },
      { say: 'Plan the calendar too. Start on a day when you will be home on day 4 and day 7, since the counts cannot wait.' },
      { say: 'Write your prediction now, and a decision rule: for example, "If the old lot is under 80 percent, I will sow it more thickly or replace it."' },
      {
        check: {
          ask: 'Why have someone else label the bags A and B?',
          replies: ['To save time', 'So you count without knowing which lot is which, and cannot favor one', 'Because the rules require two people', 'It makes the seed sprout faster'],
          right: 1,
          why: 'This is blinding. If you know which bag holds the new seed, you may judge borderline seedlings more kindly there without meaning to. Coded bags keep the count honest.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write your trial plan',
          prompt: 'Write your plan in a paragraph or two: the crop and the two lots, your question, the design (reps and seeds), how you keep it fair, the count days, your prediction and your decision rule.',
          starter: 'I will put some seeds in a towel and see what happens.',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Names a crop', uses: 'radish|lettuce|bean|pea', flags: 'i' },
            { name: 'Gives four reps', uses: 'four reps|4 reps|four replicates', flags: 'i' },
            { name: 'Says how many seeds a rep', uses: '25', flags: 'i' },
            { name: 'Keeps it fair: coded or blind', uses: 'code|blind|label', flags: 'i' },
            { name: 'States a prediction', uses: 'predict|expect', flags: 'i' },
            { name: 'States a decision rule', uses: 'if .{0,60}(will|I’ll|I\'ll)', flags: 'i' },
          ],
          hints: [
            'Start with the crop and the two lots, then the question in one sentence.',
            'Say four reps of 25 seeds a lot, rolled in damp towels in a warm spot, counted on day 4 and day 7.',
            'Say who codes the bags, then your prediction and an "If …, I will …" rule.',
          ],
          solution: 'I will compare two lots of untreated radish seed: a new packet and a packet I bought three years ago. My question is whether the old seed germinates as well as the new. Each lot gets four reps of 25 seeds, rolled in damp paper towels inside zip bags, kept on a shelf at about 72 °F. My roommate will code the bags A and B so I count without knowing which is which, and I will shuffle their order each day. I will count normal seedlings on day 4 and day 7. I predict the new seed will germinate above 90 percent and the old seed near 75. If the old lot is under 80 percent, I will sow it more thickly or replace it.',
          review: 'The two lots and question are clear, the design has four reps of 25, fairness comes from coding and shuffling, the count days are set, and the prediction and decision rule are written before the data.',
          after: 'That is a plan a seed lab would recognize. Go and set it up.',
        },
      },
      {
        note: {
          prompt: 'Write your list of materials, so you can gather everything before you begin.',
          example: 'Two seed packets, 8 paper towels, 8 zip bags, a pencil, a spray bottle, a tray, a thermometer if I have one, and my data sheet.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you set it up and make the first count. Bring the plan, and keep it honest.' },
    ],
    recap: [
      'Compare two lots of one fast, untreated crop with one question that a germination count can answer.',
      'Use four reps of 25 seeds a lot, all treated alike, in a warm spot, counted on set days.',
      'Code the bags so you count blind, and shuffle their places.',
      'Write the prediction and decision rule before you start.',
    ],
    words: [
      { term: 'seed lot', means: 'a batch of seed from one source, tested and labeled as one' },
      { term: 'replicate', means: 'one of several identical sets of the same test, a rep' },
      { term: 'blinding', means: 'hiding which treatment is which from the person measuring' },
      { term: 'decision rule', means: 'what you will do for each result, written before the data' },
      { term: 'rolled towel test', means: 'a germination test with seeds rolled in damp paper towels' },
    ],
    homework: {
      deed: 'Project step 1: write the trial plan and draw the data sheet',
      how: '1. Get two lots of untreated seed of one fast crop: two packets, or a new and an old one.\n2. Write your question, prediction and decision rule.\n3. Draw the data sheet: bag code, rep, seeds, normal seedlings on day 4, on day 7, and notes.\n4. Gather towels, zip bags, a pencil and a warm spot, and ask someone to code the bags.\n5. Save the plan as one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'crop302-14',
    title: 'Your project: set up the trial and make the first count',
    minutes: 13,
    goals: [
      'Set up a rolled towel germination test cleanly and safely',
      'Judge normal seedlings consistently at each count',
      'Record each rep and turn a count into a percent',
    ],
    steps: [
      {
        say: 'Today is the doing. A seed analyst’s skill is mostly care: the same water, the same handling and the same judgment, every single rep.',
        board: {
          title: 'CROP 302 · Lesson 14: Set up and count',
          lines: [
            'Setting up the rolled towels',
            'Where they sit, and keeping them damp',
            'The first count: normal or not?',
            'Recording, rep by rep',
          ],
        },
      },
      { say: 'Wash your hands, clear a clean table, and lay out your plan, your data sheet, a pencil and the coded bags.' },
      {
        say: 'Set up each rep the same way.',
        board: {
          title: 'One rep, step by step',
          lines: [
            'Dampen a towel: wet through, not dripping',
            'Lay 25 seeds in rows, not touching',
            'Roll it up loosely, put it in its coded bag',
            'Write the code and the date in pencil',
            'Stand the bags upright in a tray, out of the sun',
          ],
        },
      },
      { say: 'Pencil, not pen. Ink runs when it gets wet, and a lost label means a lost rep.' },
      {
        lab: {
          title: 'Rolled towel tests at the seed trays',
          at: 2,
          intro: 'Come to the seed trays. Zuri set up rolled towel tests four days ago, just like yours. Let us unroll one and count it together.',
          steps: [
            {
              do: 'Unroll rep A-1 gently',
              see: 'Most seeds have a white root and a small green shoot. One has a split coat but no root. One has a short, brown, twisted root. One has fuzzy white mold.',
            },
            {
              do: 'Judge the sprout with a brown, twisted root',
              ask: 'Does it count as a normal seedling?',
              replies: ['Yes: it sprouted', 'No: a damaged, stunted root is abnormal', 'Only if it is green'],
              right: 1,
              why: 'Only seedlings that could grow into a healthy plant count. A stunted or decayed root is abnormal. Counting it would make the lot look better than it is.',
            },
            {
              do: 'Count the normal seedlings in A-1',
              ask: 'Zuri counts 22 normal seedlings of 25. What is this rep’s germination?',
              replies: ['22%', '88%', '78%'],
              right: 1,
              why: '22 ÷ 25 = 0.88, or 88%. With 25 seeds a rep, each seed is worth 4 percentage points.',
            },
            {
              do: 'Deal with the moldy seed',
              see: 'Zuri lifts it out with tweezers onto a tissue, notes "1 moldy" on the sheet, and rolls the towel back up so mold does not spread. Hands are washed after.',
            },
          ],
          record: 'Write how you will decide, at your own count, whether a seedling is normal.',
          after: 'Careful, the same way each time. That habit is the whole job.',
        },
      },
      {
        say: 'Keep the towels damp, not soaked. Check them each day, mist any that feel dry, and give every bag the same mist so they stay alike.',
        board: {
          title: 'Each day until day 7',
          lines: [
            'Check every bag: damp, not dripping',
            'Mist the dry ones, the same for all',
            'Shuffle the bags’ places on the tray',
            'Note the room’s warmth and anything odd',
          ],
        },
      },
      { say: 'A warm spot speeds things up, but not a sunny window or the top of a radiator. Too hot can kill seed or dry the towels in hours.' },
      {
        check: {
          ask: 'On day 2 one bag feels dry while the others are damp. What do you do?',
          replies: ['Nothing: let it be', 'Mist it back to damp, and write it in the notes', 'Throw out the whole trial', 'Soak all the bags in water'],
          right: 1,
          why: 'Fix the condition so the rep is treated like the rest, and note it. If its result later looks odd, the note explains why. Hiding a problem is worse than having one.',
        },
      },
      { say: 'On day 4, count the normal seedlings in each bag. Pull the counted ones out so you do not count them twice on day 7, and write it down.' },
      {
        solve: {
          title: 'A rep’s germination',
          prompt: 'Rep B-3 has 19 normal seedlings out of 25 seeds by day 7. What is its germination percent?',
          answer: 76,
          unit: '%',
          hints: [
            'Germination % = normal seedlings ÷ seeds × 100.',
            '19 ÷ 25 = 0.76.',
          ],
          solution: '19 ÷ 25 = 0.76, so 76%. Each seed of 25 is worth 4 points: 19 × 4 = 76.',
        },
      },
      {
        say: 'Record everything, even what looks unimportant.',
        board: {
          title: 'The data sheet, filled in',
          lines: [
            'Bag code, rep, seeds set: 25',
            'Day 4 normal, day 7 normal, total',
            'Abnormal, moldy, not sprouted',
            'Notes: the room’s temperature, a bag that dried',
          ],
        },
      },
      { say: 'Do not unblind yourself early. Leave the code key with the person who made it until every count is done.' },
      { say: 'Safety, briefly: use untreated seed, wash your hands after handling seed and moldy towels, and keep the bags away from small children and pets.' },
      { say: 'Take a photo of a few unrolled towels at each count. A photo is evidence in your report, and it shows what you judged normal.' },
      {
        check: {
          ask: 'Why pull out the seedlings you counted on day 4?',
          replies: ['They might go moldy', 'So they are not counted again on day 7, and the total stays right', 'So the other seeds get more light', 'The rules say to eat them'],
          right: 1,
          why: 'The final count adds the day 4 and day 7 seedlings. Leaving the first ones in risks counting them twice and inflating the result.',
        },
      },
      {
        note: {
          prompt: 'Write your day 4 counts for each bag, and one thing that surprised you.',
          example: 'A-1 21, A-2 20, A-3 22, A-4 19; B-1 14, B-2 16, B-3 13, B-4 15. B is clearly slower, and one B bag had mold.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson the counts are done. We turn them into results, check them hard, and see what could be better.' },
    ],
    recap: [
      'Set up every rep the same: a damp towel, 25 seeds spaced out, rolled, bagged and labeled in pencil.',
      'Only normal seedlings count; a stunted or decayed root is abnormal. Remove moldy seeds and note them.',
      'Count on day 4 and day 7, pull out what you count, and turn each rep into a percent.',
      'Note every problem, stay blind until the end, and wash your hands after.',
    ],
    words: [
      { term: 'first count', means: 'the early count of a germination test, which also shows speed' },
      { term: 'final count', means: 'the last count, which sets the germination percent' },
      { term: 'abnormal seedling', means: 'a sprout that could not grow into a healthy plant' },
      { term: 'seed treatment', means: 'a coating of fungicide or insecticide on seed, often colored' },
    ],
    homework: {
      deed: 'Project step 2: set up the trial and make the day 4 count',
      how: '1. Set up all eight reps as in your plan, labeled in pencil, in a warm spot out of the sun.\n2. Check and mist them each day, and note anything that happens.\n3. On day 4, count normal seedlings in each bag, pull them out, and record the counts.\n4. Photograph a few unrolled towels.\n5. On day 7, make the final count the same way.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'crop302-15',
    title: 'Your project: check the results and improve them',
    minutes: 13,
    goals: [
      'Turn the rep counts into each lot’s germination and spread',
      'Judge whether a difference is real or within rep-to-rep chance',
      'Find the weak points of the trial and how to fix them',
    ],
    steps: [
      {
        say: 'The counts are in. Today you are your own toughest reviewer: work out the results, test them, and look hard for what went wrong.',
        board: {
          title: 'CROP 302 · Lesson 15: Check and improve',
          lines: [
            'Each lot’s germination and its spread',
            'Is the difference real?',
            'Check the work: sums, notes, odd reps',
            'What would make it better',
          ],
        },
      },
      { say: 'Only now, with every count done, ask for the code key. Then gather each lot’s four reps together.' },
      {
        say: 'Here is an example, so you can see the method. Then you do your own.',
        board: {
          title: 'Example results (normal seedlings of 25)',
          lines: [
            'Lot A, new packet:  23, 22, 24, 23',
            'Lot B, old packet:  17, 20, 15, 18',
            'By day 4: A had nearly all its seedlings, B about two-thirds',
            'Notes: B-3 had two moldy seeds',
          ],
        },
      },
      { say: 'Germination for a lot is its total normal seedlings over its total seeds. Lot A: 92 of 100, so 92 percent.' },
      {
        solve: {
          title: 'Lot B’s germination',
          prompt: 'Lot B’s four reps had 17, 20, 15 and 18 normal seedlings, of 25 seeds each. What is Lot B’s germination percent?',
          answer: 70,
          unit: '%',
          hints: [
            'Add the reps: 17 + 20 + 15 + 18.',
            'That is 70 normal seedlings of 100 seeds.',
          ],
          solution: '17 + 20 + 15 + 18 = 70 normal seedlings. 70 of 100 seeds is 70%.',
        },
      },
      {
        say: 'Now the spread. Each rep as a percent: A runs 88 to 96, B runs 60 to 80. The two ranges do not overlap at all.',
        board: {
          title: 'Is the difference real?',
          lines: [
            'Turn each rep into a percent and find each lot’s range',
            'Ranges far apart: the difference is very likely real',
            'Ranges overlapping a lot: it may be chance',
            'Seed labs use tolerance tables for this',
            'A t-test in a spreadsheet gives a p-value',
          ],
        },
      },
      {
        check: {
          ask: 'Lot C’s reps run 84 to 92 percent and Lot D’s run 80 to 92. Their means differ by 2 points. What is the fair reading?',
          replies: ['C is clearly better', 'The ranges overlap a lot, so this trial cannot tell them apart', 'D is clearly better', 'The trial was a failure'],
          right: 1,
          why: 'A 2-point gap inside rep-to-rep swings of 8 to 12 points is within chance. It is like a gap smaller than the LSD in lesson 8: call it a tie.',
        },
      },
      {
        solve: {
          title: 'The size of the difference',
          prompt: 'Lot A germinated 92% and Lot B 70%. By how many percentage points does A beat B?',
          answer: 22,
          unit: 'points',
          hints: [
            'Subtract the two percents.',
            '92 − 70.',
          ],
          solution: '92 − 70 = 22 percentage points. That is far bigger than the spread between reps, so it is a real difference.',
        },
      },
      { say: 'Use your decision rule now, as written. Lot B is under 80 percent, so the rule says sow it more thickly or replace it. Do not change the rule after.' },
      {
        say: 'Then check your own work, line by line.',
        board: {
          title: 'Checking the work',
          lines: [
            'Do the counts add to the totals you used?',
            'Does every rep have 25 seeds, and no rep counted twice?',
            'Do the notes explain any odd rep?',
            'Does the result match what the photos show?',
          ],
        },
      },
      { say: 'What about the moldy rep? Never quietly drop it. Report it as it is, and if you can, say what the result would be without it, and why.' },
      { say: 'Now improve. Every real trial has weak points. Name them honestly; that is a strength in a report, not a weakness.' },
      {
        say: 'Here are the usual ones, and what fixes them.',
        board: {
          title: 'Making it better',
          lines: [
            'Only 100 seeds a lot: run it again, or use 4 × 50',
            'Room temperature swung: use a steadier spot',
            'One person judging: have a second count a few reps',
            'Germination only: add a vigor sign, the day 4 share',
          ],
        },
      },
      { say: 'If you have time, repeat the whole trial once. If the second run agrees with the first, your result is much stronger. That is why trials span years.' },
      {
        check: {
          ask: 'Your trial had one bag dry out on day 2. What is the best thing to do in the report?',
          replies: ['Leave it out without saying', 'Report it, show the result with and without that rep, and say what you would change', 'Invent a likely count', 'Start the whole report over'],
          right: 1,
          why: 'Honest reporting lets a reader judge the result for themselves. Showing both versions and the fix is exactly what a professional report does.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did you decide whether the difference between your two lots was real?',
          look: ['reps', 'range', 'overlap', 'chance'],
          model: 'I turned each rep into a percent and looked at the range for each lot. The ranges did not overlap and the gap was much bigger than the swing between reps, so it was very likely real, not chance.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you finish it: a one-page report, a chart, and the words to put it on a résumé and say it in an interview.' },
    ],
    recap: [
      'A lot’s germination is its total normal seedlings over its total seeds; each rep as a percent shows the spread.',
      'A difference is likely real when it is much bigger than the rep-to-rep spread and the ranges do not overlap.',
      'Apply your decision rule as written, check every sum, and report odd reps honestly instead of dropping them.',
      'Name the weak points and the fixes; a repeat that agrees makes the result much stronger.',
    ],
    words: [
      { term: 'range', means: 'the lowest to the highest value among the reps' },
      { term: 'percentage point', means: 'the simple difference between two percents, such as 92% and 70%' },
      { term: 'tolerance table', means: 'a seed lab’s table of how far reps may differ by chance' },
      { term: 't-test', means: 'a statistics test of whether two means differ by more than chance' },
    ],
    homework: {
      deed: 'Project step 3: work out your results and list the trial’s weak points',
      how: '1. Get the code key and group the reps by lot.\n2. Work out each lot’s germination and each rep as a percent, and find each lot’s range.\n3. Decide whether the difference is real, and apply your decision rule.\n4. Check every sum against the data sheet.\n5. Write three weak points and a fix for each. Optional: run a t-test in a spreadsheet with =T.TEST.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'crop302-16',
    title: 'Your project: report it, show it, and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page trial report a professional would respect',
      'Name the project on a résumé and talk about it in an interview',
      'Choose a next step in plant breeding or seed work',
    ],
    steps: [
      {
        say: 'Last lesson. You ran a real trial. Today you finish it so other people can read it, trust it and see what you can do.',
        board: {
          title: 'CROP 302 · Lesson 16: Finish and show it',
          lines: [
            'A one-page trial report',
            'One clear chart',
            'Your résumé line and interview story',
            'Where to go next',
          ],
        },
      },
      {
        say: 'Seed labs and university trials report the same way. Use these headings.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: what you set out to answer',
            'Method: lots, reps, seeds, conditions, count days',
            'Results: a table of reps and each lot’s percent',
            'Conclusion: is it real, and what you decided',
            'Limits: what was weak, and what you would change',
          ],
        },
      },
      { say: 'Write the method so someone else could repeat it exactly. If they could not, it is not finished.' },
      { say: 'Give every number its unit and its reps, so a reader can see both the result and how sure it is.' },
      { say: 'Results come before opinions. Put the numbers first, then say what they mean.' },
      {
        say: 'One chart is enough: a bar for each lot’s germination, with each rep shown as a dot so the spread can be seen.',
        board: {
          title: 'A good chart',
          lines: [
            'One bar a lot, labeled, from zero',
            'Dots for each rep, to show the spread',
            'A clear title and axis label: germination (%)',
            'No 3-D, no clutter',
          ],
        },
      },
      {
        check: {
          ask: 'Why should a bar chart of germination start the axis at zero?',
          replies: ['It looks nicer', 'Starting higher makes small differences look huge and misleads the reader', 'Software requires it', 'It makes the bars thinner'],
          right: 1,
          why: 'A bar’s length is read as its size. Cutting off the bottom stretches small gaps. Starting at zero keeps the picture honest.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'The results and the résumé line',
          prompt: 'Write the Results and Conclusion of your report in a short paragraph, then, as a second paragraph, one résumé line describing the project. Use your own numbers, or the example’s: 92% and 70%.',
          starter: 'My seeds grew pretty well.',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Two paragraphs: results, then résumé line', paragraphs: [2, 3] },
            { name: 'Gives germination percents', count: '\\d+ ?%|\\d+ percent', min: 2 },
            { name: 'Mentions reps', uses: 'rep|replicat', flags: 'i' },
            { name: 'Says whether the difference is real', uses: 'real|chance|overlap', flags: 'i' },
            { name: 'Résumé line starts with an action verb', uses: '\\n\\s*(Designed|Ran|Conducted|Planned|Led|Carried out)', flags: 'i' },
          ],
          hints: [
            'Paragraph one: each lot’s percent, the ranges of its reps, whether they overlap, and what you decided.',
            'Then a blank line, and a résumé line that begins with a verb like "Designed" or "Ran".',
            'Put the numbers in the résumé line too: two lots, four reps, the two percents.',
          ],
          solution: 'The new radish lot germinated 92% (reps 88 to 96%) and the three-year-old lot 70% (reps 60 to 80%). The ranges did not overlap, and the 22-point gap was much larger than the spread between reps, so the difference is very likely real and not chance. Under my decision rule, the old lot should be replaced or sown more thickly.\n\nDesigned and ran a replicated germination trial of two seed lots (4 reps of 25 seeds each, coded and counted blind), found 92% vs. 70% germination, and wrote a one-page report with a chart and decision.',
          review: 'Gives both percents with their rep ranges, judges the difference against the spread, applies the decision rule, and the résumé line begins with an action verb and includes the design and the numbers.',
          after: 'That résumé line is true, specific and backed by a report you can show. That is exactly what employers look for.',
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, your task, what you did, and the result. Interviewers often call this the STAR method.' },
      { say: 'Be ready for "What would you do differently?" Your list of weak points from last lesson is the answer, and a good one.' },
      { say: 'Keep the report, the chart and two photos in a portfolio folder or a free website. A link on your résumé lets an employer see the real work.' },
      {
        say: 'Where can this go? These are real paths people take from a class like this.',
        board: {
          title: 'What to learn next',
          lines: [
            'Statistics: ANOVA and trial analysis, in R or a spreadsheet',
            'A summer job or internship with a seed company or university',
            'Seed technology: the Registered Seed Technologist credential',
            'Crop advising: the Certified Crop Adviser credential',
            'Graduate study in plant breeding and genetics',
          ],
        },
      },
      { say: 'Seed companies and university breeding programs hire many seasonal field and lab helpers each summer. Your report is a strong thing to show them.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Interested in plants', 'Ran a 2-lot germination trial (4 reps each), found 92% vs. 70% and reported it', 'Did a science thing at home', 'Good with seeds'],
          right: 1,
          why: 'It starts with what you did, gives the design and the result in numbers, and points to a report. The others claim things without showing anything.',
        },
      },
      {
        note: {
          prompt: 'Write one next step you will take in the next month, with a date: a course, a job to apply for, or a second trial.',
          example: 'By March 1, apply for a summer field assistant job with a university corn breeding program, and attach my trial report.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class with a Punnett square. You end it having run a real trial and reported it honestly. That is how breeders work. Well done.' },
    ],
    recap: [
      'A trial report has a question, a repeatable method, results first, a conclusion and honest limits.',
      'One honest chart: bars from zero, with each rep shown so the spread can be seen.',
      'A résumé line starts with an action verb and gives the design and the numbers; tell it in an interview with STAR.',
      'Next steps: statistics, a seasonal job in seed or breeding work, a credential, or graduate study.',
    ],
    words: [
      { term: 'trial report', means: 'a short write-up of a trial’s question, method, results, conclusion and limits' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'portfolio', means: 'a collection of your real work to show employers' },
      { term: 'Registered Seed Technologist', means: 'a credential for seed lab analysts in the U.S., earned by exam' },
    ],
    homework: {
      deed: 'Project step 4: finish the one-page report and add it to your résumé',
      how: '1. Write the one-page report under the five headings: question, method, results, conclusion, limits.\n2. Make one bar chart from zero, with the reps shown as dots, in a spreadsheet or by hand.\n3. Add one or two photos of the towels.\n4. Add a résumé line for the project.\n5. Save it all as one file or folder, and practice telling the STAR story aloud once.',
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
  {
    ask: 'Two corn plants that are Rr Su su (purple, smooth) are crossed. What fraction of the kernels do you expect to be yellow and smooth?',
    replies: ['1/16', '9/16', '3/16', '1/4'],
    right: 2,
    why: 'Yellow is rr, 1/4 of kernels, and smooth is Su_, 3/4. Multiply: 1/4 × 3/4 = 3/16, one of the two "3" classes of 9 : 3 : 3 : 1.',
  },
  {
    ask: 'A count of 400 seedlings gives a chi-square of 1.33 against a 3 : 1 ratio. The critical value for 1 degree of freedom is 3.84. What do you conclude?',
    replies: ['The counts fit 3 : 1; chance can explain the gaps', 'The counts do not fit 3 : 1', 'The ratio is proven exactly', 'The test needs percents instead'],
    right: 0,
    why: 'A chi-square below the critical value means the gaps are small enough to be chance. That fails to reject the 3 : 1 idea; it does not prove it.',
  },
  {
    ask: 'On average, what share of the recurrent parent’s genes does a plant carry after two backcrosses (BC2)?',
    replies: ['50%', '75%', '93.75%', '87.5%'],
    right: 3,
    why: 'F1 is 50%, BC1 75%, BC2 87.5%: each backcross halves what is left of the donor. The rule is 1 − (1/2)^(n + 1).',
  },
  {
    ask: 'Why are DNA markers especially useful when backcrossing a recessive gene?',
    replies: ['They make the gene dominant', 'Carriers look normal, and a marker finds them without waiting a generation to self', 'They remove the need for any crossing', 'They raise heritability to 1'],
    right: 1,
    why: 'A plant carrying one copy of a recessive gene looks like any other. A marker next to the gene reads it from a leaf sample, so the breeder can skip a selfing season.',
  },
  {
    ask: 'Selected plants average 12 cm shorter than the population, and the heritability of height is 0.5. What response do you expect in the next generation?',
    replies: ['12 cm shorter', '24 cm shorter', 'About 6 cm shorter', 'No change'],
    right: 2,
    why: 'R = h² × S = 0.5 × 12 = 6 cm. Only the genetic share of the selected plants’ advantage is passed on; the rest was luck of their spot.',
  },
  {
    ask: 'Hybrid B averages the same as Hybrid A across four sites, but B swings from far above to far below the check. What is the most useful next step?',
    replies: ['Choose B for every farm', 'Ignore the sites and use the average', 'Pick whichever has the nicer seed bag', 'Find what the sites where B did poorly have in common, and compare with the farm'],
    right: 3,
    why: 'An unstable hybrid often has a weakness in certain conditions, such as drought or a disease. If the farm is like the sites where it failed, it is a poor fit there.',
  },
  {
    ask: 'A trial of 25 entries plus 2 checks is run in 4 reps at 3 locations. How many plots does it need?',
    replies: ['324', '300', '108', '81'],
    right: 0,
    why: '27 entries × 4 reps = 108 plots a location, × 3 locations = 324 plots. Every entry appears once in every rep at every site.',
  },
  {
    ask: 'A corn seed lot germinates 93% in the warm test but only 72% in the cold test. What is the best reading?',
    replies: ['The warm test is wrong', 'The seed is dead', 'The seed is alive but low in vigor, and may give a poor stand in cold, wet soil', 'The label must show 72%'],
    right: 2,
    why: 'The warm test is the label number. A big drop in the cold test means low vigor: fine in warm soil, risky early in a cold spring. Such lots are often sent to later planting.',
  },
  {
    ask: 'A farmer grows 500 acres of corn, and his Bt product needs a 20% structured refuge of his total corn acres. How large must the refuge be?',
    replies: ['80 acres', '100 acres', '120 acres', '20 acres'],
    right: 1,
    why: '20% of all 500 corn acres is 100 acres. Taking 20% of the Bt acres alone would leave the refuge too small.',
  },
  {
    ask: 'In a home germination trial, Lot A’s reps run 88–96% and Lot B’s run 60–80%. What is the fair conclusion?',
    replies: ['It is impossible to say anything', 'B is better because its range is wider', 'They are the same, since both sprouted', 'A germinates better: the gap is far bigger than the spread between reps'],
    right: 3,
    why: 'The ranges do not overlap, and the gap between the lots is much larger than the rep-to-rep swing, so the difference is very likely real and not chance.',
  },
];
