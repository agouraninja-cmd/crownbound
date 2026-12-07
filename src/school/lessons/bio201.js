// BIO 201 — Genetics. Professor Wendell Pickersgill, the Fern Room (the Hall of
// Natural Sciences). Inheritance beyond one gene (dihybrid crosses, epistasis,
// polygenic and X-linked traits), linkage, mapping and pedigrees, mutation and
// the control of genes, and the tools of genomics (PCR, gel electrophoresis,
// sequencing, CRISPR). Its stations: 0 the demonstration table (the corn ears,
// the hemoglobin codons, the gel), 1 the microscopes (Lucia: a chromosome
// spread). The shape of a lesson is in ./index.js. BIO 101 gave Mendel's single
// gene, the Punnett square, incomplete dominance and codominance, DNA and the
// central dogma; this class builds on them and does not repeat them.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio201-1',
    title: 'Mendelian and non-Mendelian inheritance',
    minutes: 14,
    goals: [
      'Predict a two-gene cross with the product rule',
      'Recognize epistasis and polygenic traits from the ratios they give',
      'Work out an X-linked cross for a son and a daughter',
    ],
    steps: [
      {
        say: 'Welcome back to genetics. In BIO 101 you followed one gene at a time. Real organisms carry thousands, so today we follow two, and then bend the rules.',
        board: {
          title: 'BIO 201 · Lesson 1: Beyond one gene',
          lines: [
            'Two genes at once: the dihybrid cross',
            'The product rule: a shortcut for 16 boxes',
            'Genes that interact: epistasis',
            'Genes on the X chromosome',
          ],
        },
      },
      {
        say: 'Mendel’s second law is independent assortment. Genes on different chromosomes are sorted into gametes independently of each other.',
        board: {
          title: 'Independent assortment',
          lines: [
            'AaBb makes four gametes, equally often:',
            'AB   Ab   aB   ab   (each 1/4)',
            'AaBb × AaBb: a 4 × 4 square of 16 boxes',
            'Phenotype ratio: 9 : 3 : 3 : 1',
          ],
        },
      },
      { say: 'The 9:3:3:1 is the classic dihybrid ratio. Nine show both dominant traits, three show one, three show the other, and one shows both recessive.' },
      {
        say: 'You do not need 16 boxes. Treat each gene alone, then multiply. For independent events, the chance of both is the product of the chances.',
        board: {
          title: 'The product rule',
          lines: [
            'AaBb × AaBb. Find the chance of a child aaB_',
            'Gene A: Aa × Aa, chance of aa = 1/4',
            'Gene B: Bb × Bb, chance of B_ = 3/4',
            'Both: 1/4 × 3/4 = 3/16',
          ],
        },
      },
      {
        check: {
          ask: 'Two parents are both AaBb. What is the chance that a child is aabb?',
          replies: ['1/16', '1/4', '1/8', '3/16'],
          right: 0,
          why: 'Chance of aa is 1/4 and chance of bb is 1/4. Multiply: 1/4 × 1/4 = 1/16. It is the "1" in the 9:3:3:1.',
        },
      },
      {
        lab: {
          title: 'Counting corn kernels',
          at: 0,
          intro: 'Come to the demonstration table. I have ears of corn from a two-gene cross, purple or yellow kernels, smooth or shrunken. We count.',
          steps: [
            {
              do: 'Look at the two parent ears',
              see: 'One ear is solid purple and smooth, the other yellow and shrunken. Both parents come from lines that always breed true.',
            },
            {
              do: 'Look at the F1 ear',
              see: 'Every kernel is purple and smooth. Purple and smooth are dominant, and all the F1 plants are heterozygous for both genes.',
            },
            {
              do: 'Count the kernels on an F2 ear',
              see: 'I counted 960 kernels: 543 purple and smooth, 176 purple and shrunken, 183 yellow and smooth, and 58 yellow and shrunken.',
            },
            {
              do: 'Find the ratio',
              ask: 'Which ratio do 543 : 176 : 183 : 58 come closest to?',
              replies: ['9 : 3 : 3 : 1', '3 : 1 : 1 : 3', '1 : 1 : 1 : 1', '3 : 1'],
              right: 0,
              why: '960 ÷ 16 = 60 per box, so expect 540, 180, 180 and 60. The counts are close. Real counts scatter a little, as chance does.',
            },
            {
              do: 'Check the kernel color alone',
              ask: 'Count purple (543 + 176) against yellow (183 + 58). What is the ratio?',
              replies: ['About 3 : 1', 'About 9 : 1', 'About 1 : 1'],
              right: 0,
              why: '719 purple against 241 yellow is almost exactly 3 to 1. Each gene on its own gives the single-gene ratio, which is independent assortment at work.',
            },
          ],
          record: 'In your own words: how does the single-gene 3:1 ratio hide inside the two-gene 9:3:3:1?',
          after: 'Mendel counted peas this way, thousands of them. The ratios are the evidence that genes are separate things.',
        },
      },
      {
        solve: {
          title: 'Purple but shrunken',
          prompt: 'Two corn plants are both PpSs (P purple is dominant, S smooth is dominant). What percent of their kernels are purple and shrunken (P_ss)?',
          answer: 18.75,
          tolerance: 0.05,
          unit: '%',
          accept: ['3/16', '0.1875', '18.75%'],
          hints: [
            'Take the genes one at a time. Pp × Pp: what is the chance of P_? Ss × Ss: what is the chance of ss?',
            'P_ is 3/4 and ss is 1/4. Multiply them, then turn the fraction into a percent.',
          ],
          solution: 'Pp × Pp gives P_ with chance 3/4. Ss × Ss gives ss with chance 1/4. The genes assort independently, so multiply: 3/4 × 1/4 = 3/16 = 18.75%.',
          after: 'Three in sixteen: the second 3 in the 9:3:3:1. Ten seconds of arithmetic instead of sixteen boxes.',
        },
      },
      { say: 'Not every trait follows Mendel’s tidy ratios. The exceptions teach as much as the rules, and each one leaves a ratio as its fingerprint.' },
      { say: 'A gene can also have more than two alleles in a population, as ABO does. Each person still carries just two of them.' },
      {
        say: 'Now bend the rules. Sometimes one gene masks another. That is epistasis. Labrador retrievers are the textbook case.',
        board: {
          title: 'Epistasis in Labradors',
          lines: [
            'Gene B: B is black, b is chocolate',
            'Gene E: E lets the color show; ee makes it yellow',
            'ee is yellow whatever B says: E hides B',
            'BbEe × BbEe: 9 black : 3 chocolate : 4 yellow',
          ],
        },
      },
      {
        check: {
          ask: 'Two black Labradors, both BbEe, have puppies. What fraction of puppies would you expect to be yellow?',
          replies: ['1/16', '3/16', '1/4', '9/16'],
          right: 2,
          why: 'Any dog that is ee is yellow, and Ee × Ee gives ee with chance 1/4. The 4 yellow in the 9:3:4 ratio are the B_ee and bbee classes together.',
        },
      },
      { say: 'Ratios are clues: 3:1 suggests one gene, 9:3:3:1 two genes, 9:3:4 epistasis, and 1:2:1 incomplete dominance.' },
      { say: 'Many traits are polygenic: dozens of genes each add a little. Height and skin color work that way and show a smooth bell curve.' },
      { say: 'Environment matters too. Identical twins share their genes, but not their fingerprints, and not always their illnesses.' },
      {
        say: 'Last, sex linkage. Girls carry genes on the X in pairs, boys singly. A son with a recessive X allele has no second X to cover it.',
        board: {
          title: 'X-linked recessive',
          lines: [
            'Females XX, males XY. A son gets his X from his mother',
            'Red-green color blindness: Xᶜ is the allele',
            'Carrier mother XᶜX × normal father XY',
            'Sons: 1/2 XᶜY (affected), 1/2 XY. Daughters: none affected',
          ],
        },
      },
      { say: 'This is why red-green color blindness, about 1 man in 12 but 1 woman in 200 in some groups, is rarer in women. She needs two copies; he needs one.' },
      {
        check: {
          ask: 'A color-blind man (XᶜY) has children with a woman who is not a carrier (XX). What is true of their children?',
          replies: ['All the sons are color blind', 'Half the daughters are color blind', 'No child is color blind, but all the daughters are carriers', 'Half the sons are carriers'],
          right: 2,
          why: 'His sons get his Y and her X, so they are fine. His daughters get his Xᶜ and her X, so each is a carrier, but not affected. A father cannot pass an X-linked trait to a son.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do X-linked recessive disorders appear far more often in males than in females?',
          look: ['X', 'Y', 'one copy', 'second', 'recessive'],
          model: 'A male has only one X, so a single recessive allele there shows, because the Y carries no matching gene. A female has two Xs, so a recessive allele is usually covered by a normal copy and she needs two to be affected.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Genes on different chromosomes assort independently, giving 9:3:3:1 from a dihybrid cross.',
      'The product rule: take each gene alone and multiply, so aaB_ is 1/4 × 3/4 = 3/16.',
      'Epistasis (one gene masking another) changes the ratio, as in the Labrador 9:3:4.',
      'X-linked recessive traits show in males more, and a son always gets his X from his mother.',
    ],
    words: [
      { term: 'independent assortment', means: 'genes on different chromosomes sort into gametes independently' },
      { term: 'dihybrid cross', means: 'a cross that follows two genes at once' },
      { term: 'product rule', means: 'the chance of two independent events is the product of their chances' },
      { term: 'epistasis', means: 'one gene masking or changing the effect of another gene' },
      { term: 'polygenic trait', means: 'a trait shaped by many genes, each adding a little' },
      { term: 'X-linked', means: 'carried on the X chromosome' },
      { term: 'carrier', means: 'a person with one copy of a recessive allele who does not show the trait' },
    ],
    homework: {
      deed: 'Solve five two-gene problems with the product rule',
      how: 'Without drawing a 16-box square, find these, using the product rule, for AaBb × AaBb: A_B_ (9/16), A_bb (3/16), aaB_ (3/16), aabb (1/16), and the chance of a child with exactly one dominant trait (6/16). Then do Labrador BbEe × bbEe: find the fraction yellow (1/4) and chocolate (1/2 × 3/4 = 3/8). Check your answers in the brackets.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio201-2',
    title: 'Linkage, mapping and pedigrees',
    minutes: 14,
    goals: [
      'Explain why linked genes break the 9:3:3:1 ratio',
      'Calculate a map distance from recombinant offspring',
      'Read a pedigree and decide how a trait is inherited',
    ],
    steps: [
      {
        say: 'Last time genes assorted independently. That only works when they sit on different chromosomes. What if two genes are neighbors?',
        board: {
          title: 'BIO 201 · Lesson 2: Linkage and pedigrees',
          lines: [
            'Linked genes travel together',
            'Crossing over breaks the link',
            'Map distance from recombinants',
            'Reading a pedigree',
          ],
        },
      },
      { say: 'A chromosome carries hundreds or thousands of genes, like beads on a string. Genes on one chromosome are linked and tend to travel together.' },
      { say: 'Thomas Hunt Morgan found this in fruit flies around 1910. Two genes that should have given 9:3:3:1 gave something very different.' },
      { say: 'Why? A parent with tightly linked genes mostly makes just two kinds of gamete, not the four equal kinds you saw last time.' },
      {
        say: 'Why not always together? Crossing over. In meiosis a pair of chromosomes swap pieces, so alleles that traveled together can be separated.',
        board: {
          title: 'Linkage and crossing over',
          lines: [
            'Parental types: the allele combinations the parent had',
            'Recombinants: new combinations made by crossing over',
            'The farther apart two genes, the more often they cross over',
            'Genes very close together almost never separate',
          ],
        },
      },
      { say: 'Alfred Sturtevant had the idea in 1913: how often two genes cross over is a ruler. More crossing over means more distance between them.' },
      { say: 'Distance is the key. Two genes far apart on a chromosome are separated by crossing over almost every time. Two close neighbors rarely are.' },
      {
        say: 'So we can measure distance. Cross a heterozygote with a double recessive, count the offspring, and see how many are recombinant.',
        board: {
          title: 'Map distance',
          lines: [
            'Recombination frequency = recombinants ÷ total × 100',
            '1% recombination = 1 map unit (1 centimorgan, cM)',
            'It cannot pass 50%: that looks like unlinked genes',
            'Alfred Sturtevant drew the first map in 1913, as a student',
          ],
        },
      },
      {
        solve: {
          title: 'How far apart are two genes?',
          prompt: 'A heterozygous fly is test-crossed. Of 1,000 offspring, 455 and 455 have the parental combinations. 45 and 45 are recombinant. How far apart are the genes, in map units (cM)?',
          answer: 9,
          tolerance: 0.01,
          unit: 'cM',
          hints: [
            'Add the two recombinant classes: 45 + 45.',
            '90 recombinants out of 1,000 offspring. Divide, then multiply by 100.',
          ],
          solution: 'Recombinants = 45 + 45 = 90. Total offspring 1,000. Recombination frequency = 90 ÷ 1,000 × 100 = 9%. That is 9 map units, or 9 cM.',
          after: 'Nine cM. With more pairs of genes, those distances add up to a map of the whole chromosome.',
        },
      },
      {
        check: {
          ask: 'Genes P, Q and R are on one chromosome. P–Q is 12 cM, Q–R is 7 cM and P–R is 5 cM. Which gene is in the middle?',
          replies: ['P', 'Q', 'R', 'It cannot be told'],
          right: 2,
          why: 'The two farthest apart, P and Q at 12 cM, are at the ends. R must lie between them: 5 + 7 = 12. Distances along a line add up.',
        },
      },
      {
        lab: {
          title: 'A chromosome spread',
          at: 1,
          intro: 'Come over to the microscopes. Lucia has a slide of chromosomes from a human blood cell, caught in metaphase and spread flat.',
          steps: [
            {
              do: 'Find the cell at the highest power',
              see: 'A ring of tiny rods and X-shaped bodies, scattered over the slide like spilled matches. Each is a chromosome, doubled and held at the middle.',
            },
            {
              do: 'Count them',
              ask: 'How many chromosomes should a normal human cell show here?',
              replies: ['23', '46', '92'],
              right: 1,
              why: 'A human body cell has 46, which is 23 pairs. Each is made of two copies joined together, but it still counts as one chromosome.',
            },
            {
              do: 'Pair them by size and banding on the printed picture',
              see: 'Lucia lines them up from the largest to the smallest. Each has a partner with the same banding pattern. 22 pairs are autosomes. The last pair is different.',
            },
            {
              do: 'Check the last pair',
              ask: 'The last pair holds two large chromosomes of the same size. What does that tell you?',
              replies: ['The cell is from a female, XX', 'The cell is from a male, XY', 'The cell has an extra chromosome'],
              right: 0,
              why: 'Two X chromosomes mean a female. A male would show one large X and one small Y. The 23rd pair is the one that determines sex.',
            },
            {
              do: 'Look at a second slide with three copies of chromosome 21',
              see: 'The picture has 47 chromosomes, with three of the small chromosome 21. This is trisomy 21, which causes Down syndrome. It usually comes from a mistake in meiosis.',
            },
          ],
          record: 'In your own words: why does having a copy too many, rather than one gene changed, matter so much?',
          after: 'A whole chromosome, with its hundreds of genes, in the wrong number. A gene sits at a fixed place on its chromosome, and that place is its locus.',
        },
      },
      { say: 'Mapping works on flies and corn, because we choose the crosses. In people we cannot, so we read the families that already exist.' },
      {
        say: 'Now people. We cannot do crosses on people, so geneticists draw family trees. A pedigree uses squares for males and circles for females.',
        board: {
          title: 'Reading a pedigree',
          lines: [
            'Square = male · circle = female · filled = has the trait',
            'A line across joins a couple; a line down, their children',
            'Roman numerals for generations, numbers for people',
            'Ask: does it skip generations? Who is affected, male or female?',
          ],
        },
      },
      {
        say: 'Three patterns cover most cases. Learn the clues for each. They are the same clues a genetic counselor uses with a real family.',
        board: {
          title: 'Three common patterns',
          lines: [
            'Autosomal recessive: skips generations; unaffected parents',
            '   can have an affected child, of either sex',
            'Autosomal dominant: every affected person has an affected parent',
            'X-linked recessive: mostly males; via carrier mothers;',
            '   never from father to son',
          ],
        },
      },
      {
        check: {
          ask: 'Two unaffected parents have an affected daughter. Which pattern is this?',
          replies: ['Autosomal dominant', 'Y-linked', 'X-linked recessive, since daughters are never affected', 'Autosomal recessive'],
          right: 3,
          why: 'Affected children from unaffected parents mean a hidden recessive allele in both. A daughter being affected rules out X-linked recessive from an unaffected father: he has no Xᶜ.',
        },
      },
      {
        check: {
          ask: 'A trait appears in every generation, and about half of each affected parent’s children have it, sons and daughters alike. Which pattern fits?',
          replies: ['Autosomal dominant', 'Autosomal recessive', 'X-linked recessive', 'Mitochondrial'],
          right: 0,
          why: 'Appearing in every generation, with an affected parent each time, is the signature of a dominant allele. An affected heterozygote passes it to about half of the children.',
        },
      },
      { say: 'One small family rarely proves a pattern, but it can rule patterns out. That is how genetic counselors use a pedigree with a real family.' },
      {
        note: {
          prompt: 'In your own words: how would you tell autosomal recessive from X-linked recessive, looking at a pedigree?',
          example: 'X-linked recessive shows mostly in males, and an affected man never passes it to his sons. Autosomal recessive affects both sexes equally.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Genes on the same chromosome are linked; crossing over makes some recombinant offspring.',
      'Map distance in cM is recombinants ÷ total × 100; it tops out at 50%, and distances add along a chromosome.',
      'A normal human cell has 46 chromosomes; trisomy 21 has three copies of chromosome 21.',
      'Pedigree clues: skipped generations suggest recessive; every generation suggests dominant; males and mothers suggest X-linked.',
    ],
    words: [
      { term: 'linkage', means: 'genes on the same chromosome tending to be inherited together' },
      { term: 'crossing over', means: 'swapping of pieces between paired chromosomes in meiosis' },
      { term: 'recombinant', means: 'an offspring with a new combination of alleles made by crossing over' },
      { term: 'map unit', means: 'a distance on a genetic map; 1 cM is 1% recombination' },
      { term: 'locus', means: 'the fixed place of a gene on a chromosome' },
      { term: 'pedigree', means: 'a family tree that shows who has a trait' },
      { term: 'autosome', means: 'any chromosome other than the sex chromosomes' },
    ],
    homework: {
      deed: 'Draw a pedigree of a trait in your family',
      how: 'Pick a trait you can see in your relatives, such as left-handedness. Many traits are not truly one-gene, but the drawing is the practice. Ask relatives and draw three generations with squares and circles, filling in those who have it. Then write a paragraph on which pattern it might fit, and why one family cannot prove it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio201-3',
    title: 'DNA, mutation and gene expression',
    minutes: 14,
    goals: [
      'Classify a mutation as silent, missense, nonsense or frameshift',
      'Describe how DNA damage is repaired and why repair matters',
      'Explain how cells switch genes on and off',
    ],
    steps: [
      {
        say: 'Every cell of yours holds the same DNA, yet a nerve cell is not a skin cell. Today: what happens when DNA changes, and how cells choose genes.',
        board: {
          title: 'BIO 201 · Lesson 3: Mutation and expression',
          lines: [
            'Mutation: a change in the DNA sequence',
            'Four kinds, by what they do to the protein',
            'Repair, and what happens when it fails',
            'Switching genes on and off',
          ],
        },
      },
      {
        say: 'A mutation is any change in the DNA sequence. Most mutations that change one base are classified by what they do to the codon.',
        board: {
          title: 'Point mutations',
          lines: [
            'Silent: new codon, same amino acid (CUG → CUC, both Leu)',
            'Missense: new codon, a different amino acid',
            'Nonsense: new codon is a stop (UAC → UAA)',
            'Frameshift: a base added or lost shifts every codon after it',
          ],
        },
      },
      { say: 'Mutation is also the raw material of evolution. Most are neutral or harmful, a rare few help, and selection does the sorting.' },
      { say: 'Frameshifts are the worst. The ribosome reads in threes, so adding or losing one base garbles every codon downstream.' },
      { say: 'Lose three bases and the frame survives. The most common cystic fibrosis mutation is exactly that, three bases gone, and one amino acid with them.' },
      {
        check: {
          ask: 'A mutation changes the mRNA codon GAA (Glu) to GAG (Glu). What kind is it?',
          replies: ['Missense', 'Nonsense', 'Frameshift', 'Silent'],
          right: 3,
          why: 'Both codons name glutamic acid, so the protein is unchanged. The genetic code is redundant, which hides many point mutations.',
        },
      },
      {
        lab: {
          title: 'One letter in hemoglobin',
          at: 0,
          intro: 'Come to the demonstration table. The cards show the start of the mRNA for one chain of hemoglobin. We will change one letter and read it again.',
          steps: [
            {
              do: 'Read the normal mRNA in codons',
              see: 'AUG GUG CAC CUG ACU CCU GAG GAG AAG. That reads Met, Val, His, Leu, Thr, Pro, Glu, Glu, Lys. In the finished protein the first Met is removed.',
            },
            {
              do: 'Change the first GAG to GUG',
              ask: 'The codon GAG (Glu) becomes GUG. Which kind of mutation is this?',
              replies: ['Silent', 'Missense', 'Nonsense', 'Frameshift'],
              right: 1,
              why: 'GUG names valine, not glutamic acid, so one amino acid is swapped for another: missense. This is the sickle cell mutation in the hemoglobin gene.',
            },
            {
              do: 'Compare the two amino acids',
              see: 'Glutamic acid is charged and likes water. Valine does not. Hemoglobin with valine at that spot sticks to itself when oxygen is low, forming long fibers.',
            },
            {
              do: 'See the effect on the red blood cell',
              see: 'The fibers bend the red cells into stiff crescents that clog small blood vessels. One changed base, one changed amino acid, a different cell shape.',
            },
            {
              do: 'Now delete the first G of that same GAG instead',
              ask: 'The reading after CCU becomes AGG AGA AG… How much of the protein changes?',
              replies: ['Only the one amino acid', 'Every amino acid from there on', 'Nothing, as the start codon is intact'],
              right: 1,
              why: 'Losing one base shifts the reading frame, so every codon after it is read wrong. That is a frameshift, and it usually ruins the protein.',
            },
          ],
          record: 'In your own words: how can one changed letter in a gene end up changing the shape of a whole cell?',
          after: 'Carriers with one copy of the sickle allele are partly protected from malaria. That is why the allele stayed common in some places.',
        },
      },
      {
        solve: {
          title: 'A shorter protein',
          prompt: 'A gene’s mRNA reads `AUG CCC GAU UAC GAA AAA UGA` (UGA is a stop). A mutation changes the fourth codon UAC (Tyr) to UAA. How many amino acids does the mutant protein have?',
          answer: 3,
          unit: 'amino acids',
          hints: [
            'UAA is a stop codon. Translation ends there.',
            'Count the codons before the new stop: AUG, CCC, GAU.',
          ],
          solution: 'The original reads Met, Pro, Asp, Tyr, Glu, Lys, so 6 amino acids. The change makes UAC into UAA, a stop. Translation ends after AUG CCC GAU: 3 amino acids.',
          after: 'Half the protein, gone with one letter. Nonsense mutations often leave a protein too short to work.',
        },
      },
      {
        say: 'Where do mutations come from? Copying errors and damage. Proofreading and repair cut the final copying error rate to about one in a billion bases.',
        board: {
          title: 'Damage and repair',
          lines: [
            'Copying errors: fixed by proofreading and mismatch repair',
            'UV light: joins neighboring T bases in a skin cell',
            'Cells cut out the damage and fill it in again',
            'Xeroderma pigmentosum: this repair does not work',
          ],
        },
      },
      { say: 'Repair is why you are not covered in mutations. People who inherit broken repair genes, such as BRCA1 or BRCA2, face a much higher cancer risk.' },
      { say: 'You were born with dozens of new mutations that neither parent had. Almost all fall where a change makes no difference, so you never notice them.' },
      { say: 'One more distinction. A mutation in a skin cell is somatic and ends with that person. Only a germline one, in an egg or sperm cell, is inherited.' },
      {
        say: 'Now expression. Every cell has all your genes. A cell makes only some of them, and the switch is usually at transcription.',
        board: {
          title: 'Turning genes on and off',
          lines: [
            'Promoter: the start site where RNA polymerase begins',
            'Transcription factors: proteins that switch a gene on or off',
            'lac genes of E. coli: on only with lactose present, sugar low',
            'Epigenetic marks (methyl groups): silence a gene, same DNA',
          ],
        },
      },
      { say: 'Bacteria make it simple. The lac genes digest lactose. A repressor sits on the DNA and blocks them, until lactose arrives and pulls it away.' },
      { say: 'Calico cats show the other kind. In each cell of a female, one X is switched off at random, so patches of orange and black fur appear.' },
      {
        check: {
          ask: 'A liver cell and a neuron in the same person have identical DNA. Why do they make different proteins?',
          replies: ['Each has lost the genes it does not use', 'They carry different mutations', 'Each switches on a different set of genes', 'Their ribosomes read different codes'],
          right: 2,
          why: 'Cells keep all the genes but express only some, through transcription factors and epigenetic marks. The genetic code is the same in both.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a frameshift usually more harmful than a missense mutation?',
          look: ['frame', 'every', 'codon', 'downstream', 'one amino acid'],
          model: 'A missense change swaps a single amino acid, so the rest of the protein is intact. A frameshift moves the reading frame, so every codon after the change is read wrong and the protein is usually a useless scramble or cut short by a stop.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Point mutations are silent, missense or nonsense; adding or losing bases (not in threes) causes a frameshift.',
      'Sickle cell disease is one missense change, GAG to GUG, giving valine in place of glutamic acid.',
      'Repair systems fix most damage; broken repair genes raise cancer risk; only germline mutations are inherited.',
      'Cells switch genes on and off with promoters, transcription factors and epigenetic marks, but keep the same DNA.',
    ],
    words: [
      { term: 'mutation', means: 'a change in the DNA sequence' },
      { term: 'missense', means: 'a mutation that changes one amino acid to another' },
      { term: 'nonsense', means: 'a mutation that turns a codon into a stop' },
      { term: 'frameshift', means: 'adding or losing bases that shifts the reading frame' },
      { term: 'promoter', means: 'the DNA site where RNA polymerase starts reading a gene' },
      { term: 'transcription factor', means: 'a protein that turns genes on or off' },
      { term: 'epigenetic', means: 'a chemical mark on DNA that changes a gene’s activity without changing the sequence' },
    ],
    homework: {
      deed: 'Translate a mutated gene by hand and check it online',
      how: 'Take this mRNA: AUG GAA GUU CCU UGG UAA. Translate it with a codon chart (Met, Glu, Val, Pro, Trp, stop). Then change the third codon from GUU to GUA and say what kind of mutation it is (silent). Change UGG to UAG and say what kind (nonsense). Paste a DNA version into the free ExPASy Translate tool to check yourself.',
      link: 'https://web.expasy.org/translate/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio201-4',
    title: 'Genomics: sequencing and gene editing',
    minutes: 14,
    goals: [
      'Describe how PCR copies DNA and why it is so useful',
      'Read a gel and say how sequencing reads a genome',
      'Explain how CRISPR edits a gene and the questions it raises',
    ],
    steps: [
      {
        say: 'We have studied genes one at a time for a century. Now we can read an entire genome in a day, copy any piece of it, and edit it. Today: the tools.',
        board: {
          title: 'BIO 201 · Lesson 4: Genomics',
          lines: [
            'PCR: copy a piece of DNA',
            'Gel electrophoresis: sort pieces by size',
            'Sequencing: read the letters',
            'CRISPR: edit a gene',
          ],
        },
      },
      { say: 'Start with the problem. A crime scene or a patient gives you a speck of DNA. You need billions of copies to work with. PCR does that.' },
      {
        say: 'PCR is the polymerase chain reaction. It repeats a three-step cycle in a small machine that heats and cools the tube.',
        board: {
          title: 'One PCR cycle',
          lines: [
            '1. Denature, about 95 °C: the two strands come apart',
            '2. Anneal, about 55 °C: short primers stick to the ends',
            '3. Extend, about 72 °C: polymerase builds new strands',
            'Each cycle doubles the target: after n cycles, 2ⁿ copies',
          ],
        },
      },
      { say: 'The primers choose the piece to copy. The polymerase comes from a bacterium that lives in hot springs, so the heat does not wreck it.' },
      {
        solve: {
          title: 'Copies after n cycles',
          prompt: 'A reaction begins with 3 copies of the target DNA. Assuming every cycle doubles the copies perfectly, how many copies are there after 8 cycles?',
          answer: 768,
          unit: 'copies',
          hints: [
            'Eight doublings multiply the start by 2 eight times: 2⁸.',
            '2⁸ = 256. Multiply by the 3 starting copies.',
          ],
          solution: 'Each cycle doubles the number of copies, so after 8 cycles the factor is 2⁸ = 256. Starting with 3 copies: 3 × 256 = 768. In a real tube the doubling is a little less than perfect.',
          after: 'In 30 cycles the factor is over a billion, in about two hours. That is why PCR can work from one cell.',
        },
      },
      {
        say: 'Next, we sort DNA by size on a gel. DNA is negatively charged, so an electric field pulls it toward the positive end.',
        board: {
          title: 'Gel electrophoresis',
          lines: [
            'DNA goes into wells at the negative end',
            'Current pulls it through the gel toward positive',
            'Small pieces move far; large pieces lag behind',
            'A ladder of known sizes is run beside the samples',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a gel',
          at: 0,
          intro: 'Come to the demonstration table. A finished gel is lit up here, with one lane from a crime scene and lanes from two suspects.',
          steps: [
            {
              do: 'Find the ladder lane',
              see: 'Bands at 1000, 750, 500 and 250 base pairs, from top to bottom. The biggest pieces are near the wells, at the top.',
            },
            {
              do: 'Find the smallest band in the scene lane',
              ask: 'The scene lane has bands at the 500 and the 250 marks. Which one is the smaller piece of DNA?',
              replies: ['The 500 band, since it is higher', 'The 250 band, since it traveled farthest', 'They are the same size'],
              right: 1,
              why: 'Small pieces slip through the gel faster and travel farther. The lower band, at 250 base pairs, is the smaller piece.',
            },
            {
              do: 'Compare the suspects',
              see: 'Suspect 1 has bands at 750 and 250. Suspect 2 has bands at 500 and 250. Each sample was cut with the same restriction enzyme, a molecular scissors that cuts at one set sequence.',
            },
            {
              do: 'Decide who matches the scene',
              ask: 'Which suspect’s pattern matches the scene lane?',
              replies: ['Suspect 1', 'Suspect 2', 'Both of them'],
              right: 1,
              why: 'The scene’s bands at 500 and 250 line up with Suspect 2 exactly. Real casework compares many sites so a coincidence is very unlikely. One site would never be enough.',
            },
          ],
          record: 'In your own words: why is matching one band not enough to say two DNA samples came from the same person?',
          after: 'The same gel method is used in paternity tests, in crop breeding and in checking that a PCR worked.',
        },
      },
      {
        say: 'To read the letters we sequence. Frederick Sanger’s method, from 1977, copies DNA with special chain-stopping bases and reads the fragments by size.',
      },
      {
        say: 'Modern machines read millions of short pieces at once, and a computer stitches them together by overlaps. This is next-generation sequencing.',
        board: {
          title: 'Reading a genome',
          lines: [
            'Human genome: about 3.1 billion base pairs',
            'About 20,000 protein-coding genes, 1–2% of the DNA',
            'Project declared done in 2003, at about $3 billion',
            'Now: well under $1,000 and a day or two',
          ],
        },
      },
      { say: 'The Human Genome Project announced its work done in 2003, with gaps left. A truly gap-free human genome was only finished in 2022.' },
      {
        check: {
          ask: 'A PCR with a very short extension step makes only short, partial copies. Which cycle step failed to finish its job?',
          replies: ['Denaturing', 'Annealing', 'Extending', 'Running the gel'],
          right: 2,
          why: 'Extension is the step where polymerase builds the new strand along the template. If it is cut short, the copies stop early. Denaturing and annealing happen before.',
        },
      },
      {
        say: 'Now editing. CRISPR began as a bacterial defense against viruses. Scientists turned it into a tool by pairing the Cas9 enzyme with a guide RNA.',
        board: {
          title: 'CRISPR-Cas9',
          lines: [
            'Guide RNA: about 20 letters matching the target gene',
            'Cas9 follows the guide, finds the match and cuts both strands',
            'The cell repairs the cut: usually it breaks the gene',
            'Add a template and the cell may copy in a new sequence',
          ],
        },
      },
      { say: 'Jennifer Doudna and Emmanuelle Charpentier showed in 2012 that this could be programmed, and shared the Nobel Prize in Chemistry in 2020.' },
      { say: 'In December 2023 the U.S. approved the first CRISPR therapy, for sickle cell disease. It edits a patient’s own blood stem cells.' },
      {
        check: {
          ask: 'In CRISPR-Cas9, what is the job of the guide RNA?',
          replies: ['It cuts the DNA', 'It repairs the cut', 'It takes Cas9 to the matching DNA sequence', 'It copies the gene'],
          right: 2,
          why: 'The guide RNA matches the target by base pairing and brings Cas9 to it. Cas9 does the cutting, and the cell’s own repair machinery does the fixing.',
        },
      },
      {
        say: 'Power raises questions. Editing a patient’s body cells affects only that patient. Editing an embryo is inherited, and many countries restrict it.',
      },
      {
        explain: {
          ask: 'In your own words: how is changing a patient’s blood cells different from editing an embryo, and why does that difference matter?',
          look: ['inherited', 'embryo', 'somatic', 'patient', 'future'],
          model: 'Editing a patient’s blood cells is somatic: it affects only that person and cannot be passed on. Editing an embryo changes every cell, including eggs or sperm, so the change is inherited by future generations who never agreed to it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'PCR repeats denature, anneal, extend; each cycle doubles the target, so n cycles give 2ⁿ copies.',
      'On a gel, DNA moves toward the positive end and smaller pieces travel farther.',
      'Sequencing reads the letters of a genome of about 3.1 billion base pairs; today it costs well under $1,000.',
      'CRISPR-Cas9 uses a guide RNA to bring Cas9 to a matching gene and cut it, which raises real ethical questions.',
    ],
    words: [
      { term: 'PCR', means: 'a method that copies a chosen piece of DNA millions of times' },
      { term: 'primer', means: 'a short piece of DNA that marks where copying starts' },
      { term: 'gel electrophoresis', means: 'sorting DNA pieces by size in an electric field' },
      { term: 'genome', means: 'all the DNA of an organism' },
      { term: 'sequencing', means: 'reading the order of bases in DNA' },
      { term: 'CRISPR', means: 'a tool that uses a guide RNA and Cas9 to cut a chosen gene' },
      { term: 'guide RNA', means: 'a short RNA that leads Cas9 to its target sequence' },
    ],
    homework: {
      deed: 'Draw the PCR cycle and write its three steps',
      how: 'On one page, draw a double strand of DNA and show the three steps of one PCR cycle, with the temperature of each. Under it, calculate how many copies you would have after 5, 10 and 20 cycles from one starting copy (32, 1,024, 1,048,576). Then write two sentences: one reason to be excited about CRISPR and one worry.',
      link: 'https://learn.genetics.utah.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bio201-5',
    title: 'Working backward from offspring to parents',
    minutes: 12,
    goals: [
      'Split a mixed ratio into one ratio per gene',
      'Name the parents of a cross from the offspring they produced',
      'Check an answer by multiplying it forward again',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know the rules from Unit 1. Now we use them on harder problems, and today we run them backward, from offspring to parents.',
        board: {
          title: 'BIO 201 · Lesson 5: Working backward',
          lines: [
            'Forward: parents in, offspring out',
            'Backward: offspring seen, parents unknown',
            'Split by gene, find each ratio, name the cross',
            'Then multiply forward to check',
          ],
        },
      },
      { say: 'Textbook problems mostly go forward. Real work runs the other way: a breeder counts the calves and must infer the parents.' },
      {
        say: 'The trick is the same every time. Never read a two-gene ratio whole. Split it into one ratio for each gene, and each piece is a rule you already know.',
        board: {
          title: 'One gene, one ratio',
          lines: [
            'All dominant (1 : 0): AA × anything',
            '3 : 1: Aa × Aa',
            '1 : 1: Aa × aa',
            'All recessive: aa × aa',
          ],
        },
      },
      { say: 'Here is a cross I did not tell you: 3 purple smooth, 3 purple shrunken, 1 yellow smooth, 1 yellow shrunken. A 3:3:1:1 looks strange at first.' },
      {
        say: 'Split it. Count purple against yellow: 6 to 2, which is 3:1. Count smooth against shrunken: 4 to 4, which is 1:1. Each gene now names its own cross.',
        board: {
          title: 'Split a 3 : 3 : 1 : 1',
          lines: [
            'Purple 3 + 3 = 6, yellow 1 + 1 = 2: a 3 : 1 → Pp × Pp',
            'Smooth 3 + 1 = 4, shrunken 3 + 1 = 4: a 1 : 1 → Ss × ss',
            'Parents: PpSs × Ppss',
            'Check: purple smooth = 3/4 × 1/2 = 3/8 (3 of 8)',
          ],
        },
      },
      {
        check: {
          ask: 'All offspring show the dominant form of gene A. Half show the dominant form of gene B and half the recessive. Which cross fits?',
          replies: ['Both parents AaBb', 'Both heterozygous for gene A, and Bb × bb for gene B', 'AA × aa for gene A, and Bb × bb for gene B', 'One parent aaBb and the other aabb'],
          right: 2,
          why: 'All dominant for A needs AA × aa (or AA with another). A 1:1 for B is Bb × bb. If both were heterozygous for A, a quarter of the offspring would be recessive.',
        },
      },
      { say: 'The test cross is backward thinking built into an experiment. You cross the unknown plant with one that is homozygous recessive for every gene.' },
      { say: 'The recessive parent gives only recessive gametes, so it hides nothing. Each offspring’s look shows which gamete the unknown plant gave.' },
      { say: 'Notice how little arithmetic that takes. Every clue is a ratio you already know by heart, and the cross is solved by matching.' },
      {
        say: 'Now you try. A purple smooth plant, P_ S_, is test crossed with a yellow shrunken plant, ppss. We count what comes out.',
        board: {
          title: 'A test cross: the counts',
          lines: [
            'Unknown plant (P_ S_) × ppss, 200 offspring',
            'Purple smooth 51 · purple shrunken 49',
            'Yellow smooth 50 · yellow shrunken 50',
            'Four classes, about equal: what gametes made them?',
          ],
        },
      },
      {
        solve: {
          title: 'What did the unknown plant pass on?',
          prompt: 'In the test cross on the board there are 200 offspring: purple smooth 51, purple shrunken 49, yellow smooth 50, yellow shrunken 50. What percent of the unknown plant’s gametes carried both recessive alleles, p and s?',
          answer: 25,
          tolerance: 0.5,
          unit: '%',
          accept: ['1/4', '0.25'],
          hints: [
            'The ppss parent gives only ps gametes. So each offspring’s look shows the gamete the unknown plant gave.',
            'Yellow shrunken (ppss) offspring got ps from the unknown plant. That is 50 of 200.',
          ],
          solution: 'The yellow shrunken offspring, ppss, each took a ps gamete from the unknown plant. 50 ÷ 200 = 25%. Four gamete types in equal shares means the plant is PpSs, with the genes on different chromosomes.',
          after: 'Four equal classes: a double heterozygote, PpSs. One look at the counts told you the whole genotype.',
        },
      },
      {
        say: 'Now the mistakes people really make. The first is reading the ratio whole, so they hunt for one gene with four classes. Always split by gene first.',
        board: {
          title: 'Four common slips',
          lines: [
            'Reading a two-gene ratio as one gene',
            'Reading 1 : 2 : 1 as 3 : 1 when a gene is codominant',
            'Trusting a tiny sample: 7 : 2 proves nothing',
            'Dropping a class when adding up',
          ],
        },
      },
      { say: 'The second slip is small samples. Nine offspring can look like 7 to 2 by chance alone. Next lesson gives you a test for close enough.' },
      { say: 'Before you trust any answer, run two quick checks. Do the expected counts add up to the total? Do the fractions you used add up to 1?' },
      {
        check: {
          ask: 'An unknown cross gives 3 tall : 1 short for height and 1 round : 1 wrinkled for seed shape. What are the parents?',
          replies: ['Both parents heterozygous for both genes', 'Both heterozygous for height; one heterozygous and one wrinkled for shape', 'Height: one pure tall and one short. Shape: both heterozygous', 'Height: one heterozygous and one short. Shape: both heterozygous'],
          right: 1,
          why: 'A 3:1 for height needs two heterozygotes (Tt × Tt). A 1:1 for seed shape needs Rr × rr. If both parents were heterozygous for both genes, shape would also be 3:1.',
        },
      },
      {
        solve: {
          title: 'Expected counts, forward again',
          prompt: 'Check the parents from the board, PpSs × Ppss. With 160 offspring, how many do you expect to be purple and smooth?',
          answer: 60,
          hints: [
            'Chance of purple from Pp × Pp is 3/4. Chance of smooth from Ss × ss is 1/2.',
            '3/4 × 1/2 = 3/8. Now take 3/8 of 160.',
          ],
          solution: 'Purple: 3/4. Smooth: 1/2. Together 3/4 × 1/2 = 3/8. And 3/8 of 160 is 60.',
          after: 'Sixty, a share of 3 in 8. If the forward answer matches the data, the backward answer is right.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-step method for working backward from a mixed ratio to the parents.',
          example: '1. Split the ratio by gene. 2. Match each ratio to a cross. 3. Multiply forward to check the counts.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Split a two-gene ratio into one ratio per gene: 3:1 is Aa × Aa and 1:1 is Aa × aa.',
      'A test cross uses a recessive parent so the offspring show the unknown parent’s gametes directly.',
      'Check backward answers by multiplying forward and comparing expected counts to what you saw.',
      'Small samples can fool you, so a ratio needs a fair number of offspring.',
    ],
    words: [
      { term: 'test cross', means: 'a cross of an unknown plant or animal with a homozygous recessive' },
      { term: 'ratio', means: 'the numbers of offspring in each class, compared' },
      { term: 'genotype', means: 'the alleles an individual carries for a gene' },
      { term: 'phenotype', means: 'the trait that can be seen' },
      { term: 'gamete', means: 'a sperm or egg, which carries one allele of each gene' },
    ],
    homework: {
      deed: 'Write three backward genetics problems and have someone solve them',
      how: '1. On paper, invent three two-gene crosses with offspring counts, for example PpSs × Ppss. 2. For each, write the counts as a ratio (such as 3:3:1:1) and keep a private answer key with the parents. 3. Give only the counts to a friend or family member, or to yourself a day later. 4. Have them split the ratio by gene and name the parents. 5. Mark their work and photograph the page. The free Genetic Science Learning Center has Mendel practice pages if you want ideas.',
      link: 'https://learn.genetics.utah.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bio201-6',
    title: 'Does the data fit? The chi-square test',
    minutes: 14,
    goals: [
      'Work out expected counts from a hypothesis',
      'Calculate a chi-square value from observed and expected counts',
      'Say whether data fits a ratio using the 3.84, 5.99 and 7.81 cutoffs',
    ],
    steps: [
      {
        say: 'Real counts never match a ratio exactly. 960 kernels will not split into precisely 540, 180, 180 and 60. So how close is close enough?',
        board: {
          title: 'BIO 201 · Lesson 6: Does the data fit?',
          lines: [
            'Observed counts are what you counted',
            'Expected counts come from the hypothesis',
            'Chi-square measures the gap',
            'A cutoff says: chance, or a wrong hypothesis?',
          ],
        },
      },
      { say: 'Scientists answer with a test. Take a hypothesis, say 9:3:3:1. Work out the counts you would expect if it is true, then measure how far yours stray.' },
      {
        say: 'The measure is chi-square, written χ². For each class, square the gap between observed and expected, divide by the expected, and add them up.',
        board: {
          title: 'The chi-square formula',
          lines: [
            'χ² = Σ (observed − expected)² ÷ expected',
            'Use real counts, never percentages',
            'Expected = hypothesis fraction × total',
            'Squaring makes every gap positive',
          ],
        },
      },
      { say: 'Why divide by the expected? A gap of 10 matters when you expect 20 and hardly at all when you expect 2,000. Dividing keeps every gap in proportion.' },
      {
        say: 'Here is the ear from the lab, 960 kernels. The hypothesis is 9:3:3:1, so the expected counts are 540, 180, 180 and 60. Work one class at a time.',
        board: {
          title: 'Worked case: 960 kernels',
          lines: [
            'Obs 543, 176, 183, 58 · Exp 540, 180, 180, 60',
            '(543 − 540)² ÷ 540 = 0.017',
            '(176 − 180)² ÷ 180 = 0.089 · (183 − 180)² ÷ 180 = 0.050',
            '(58 − 60)² ÷ 60 = 0.067 · χ² = 0.22 in all',
          ],
        },
      },
      { say: 'A small χ² means the counts sit close to the hypothesis. A large one means they are far off. The cutoff turns that into a decision.' },
      { say: 'Why 5 percent? It is a convention. If the hypothesis is true, a gap beyond the cutoff turns up by chance only about once in twenty experiments.' },
      {
        say: 'The cutoff depends on the degrees of freedom: the classes, minus one. Four classes gives 3. The usual line is a 5 percent chance of a fluke.',
        board: {
          title: 'Reading the result',
          lines: [
            'Degrees of freedom = classes − 1',
            'df 1: cutoff 3.84 · df 2: 5.99 · df 3: 7.81',
            'χ² below the cutoff: the data fits the hypothesis',
            'χ² above it: reject; chance alone is an unlikely cause',
          ],
        },
      },
      {
        check: {
          ask: 'A 9:3:3:1 cross has four classes and gives χ² = 0.22. What do you conclude?',
          replies: ['Reject the hypothesis; the cutoff is 7.81 and 0.22 is far below it', 'The data fits; 0.22 is above the df 1 cutoff of 3.84', 'Nothing, because 0.22 is not a whole number', 'The data fits; 0.22 is well below the df 3 cutoff of 7.81'],
          right: 3,
          why: 'Four classes means 3 degrees of freedom, and the cutoff is 7.81. Anything below it fits. A value this small means the counts are very close to expected.',
        },
      },
      {
        lab: {
          title: 'Test a second ear',
          at: 0,
          intro: 'Back at the demonstration table. I have a second ear, a cross of two heterozygotes for kernel color only. We will test a 3:1 hypothesis.',
          steps: [
            {
              do: 'Count the kernels',
              see: 'You count 400 kernels in all: 305 purple and 95 yellow.',
            },
            {
              do: 'Write the expected counts',
              ask: 'The hypothesis is 3 : 1. How many purple and yellow do you expect from 400?',
              replies: ['300 and 100', '320 and 80', '200 and 200'],
              right: 0,
              why: '3/4 of 400 is 300 and 1/4 is 100. Always take expected counts from the total you counted, not from the ratio’s own numbers.',
            },
            {
              do: 'Add up the chi-square',
              see: 'Purple: (305 − 300)² ÷ 300 = 25 ÷ 300 = 0.083. Yellow: (95 − 100)² ÷ 100 = 0.25. Together χ² = 0.33.',
            },
            {
              do: 'Compare it with the cutoff',
              ask: 'There are two classes, so 1 degree of freedom and a cutoff of 3.84. What do you conclude?',
              replies: ['It fits a 3:1', 'Reject 3:1', 'The test cannot say'],
              right: 0,
              why: '0.33 is well under 3.84. The small gap of five kernels is just the scatter chance gives. It tells you nothing against 3:1.',
            },
          ],
          record: 'In your own words: why do we compare to a cutoff rather than asking for an exact match?',
          after: 'That is the full routine. You will use it again whenever an experiment gives you counts and a ratio.',
        },
      },
      { say: 'Now the traps. Passing the test does not prove the hypothesis is true. It only says the data gives no good reason to reject it.' },
      { say: 'The test also needs enough counts. A rule of thumb is an expected count of at least 5 in every class. Below that the cutoffs are unreliable.' },
      { say: 'A spreadsheet can do the sums. Google Sheets has CHISQ.TEST, which gives the chance directly. Do one by hand first, so you know what it counts.' },
      { say: 'When you report one, say five things in a line: the hypothesis, the counts, the χ², the cutoff, and your conclusion. That is how a lab notebook reads.' },
      {
        solve: {
          title: 'A 3 : 1 cross',
          prompt: 'A cross should give 3 purple : 1 yellow. You count 340 purple and 100 yellow, so 440 in all. Work out the expected counts and the chi-square value, to two decimals.',
          answer: 1.21,
          tolerance: 0.02,
          hints: [
            'Expected purple = 3/4 × 440 = 330. Expected yellow = 1/4 × 440 = 110.',
            'Purple: (340 − 330)² ÷ 330. Yellow: (100 − 110)² ÷ 110. Add the two.',
          ],
          solution: 'Purple: 10² ÷ 330 = 0.303. Yellow: 10² ÷ 110 = 0.909. χ² = 1.21. With 1 degree of freedom the cutoff is 3.84, so the data fits 3:1.',
          after: 'Fits. Ten extra purple and ten missing yellow are well within chance for 440 kernels.',
        },
      },
      {
        solve: {
          title: 'A test cross that fails',
          prompt: 'You expect a 1 : 1 ratio from a test cross but count 62 and 38, which is 100 offspring. Work out the chi-square value, to two decimals.',
          answer: 5.76,
          tolerance: 0.02,
          hints: [
            'Expected: 50 and 50. The gaps are 12 and 12.',
            '12² = 144. Each class is 144 ÷ 50. Add them.',
          ],
          solution: 'Each gap is 12. 144 ÷ 50 = 2.88 for each class. χ² = 5.76. With 1 degree of freedom the cutoff is 3.84, so reject a 1:1 ratio.',
          after: 'Reject. Sixty-two to thirty-eight is too lopsided for chance. Something other than a plain 1:1 is going on.',
        },
      },
      {
        check: {
          ask: 'The test cross with 62 and 38 gave χ² = 5.76, above 3.84. What is the sensible next step?',
          replies: ['Delete a few offspring until it fits', 'Look for a reason: linkage, a lethal genotype, or a miscount', 'Report that it fits anyway', 'Switch to percentages'],
          right: 1,
          why: 'A failed fit is a finding. Check your counting first, then think about causes such as linked genes, a genotype that dies early, or a wrong guess about the parents.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a chi-square value tell you, and what does it not tell you?',
          look: ['expected', 'observed', 'chance', 'reject', 'proof'],
          model: 'Chi-square measures how far observed counts stray from what a hypothesis predicts. A value below the cutoff means chance alone could explain the gap. It does not prove the hypothesis, and a high value only says to look for a better explanation.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'χ² = Σ (observed − expected)² ÷ expected, using counts and expected values from the hypothesis.',
      'Degrees of freedom are the classes minus one. Cutoffs: 3.84, 5.99 and 7.81 for 1, 2 and 3.',
      'Below the cutoff the data fits; above it, reject and look for a cause such as linkage.',
      'Fitting never proves a hypothesis, and each class needs an expected count of about 5 or more.',
    ],
    words: [
      { term: 'observed', means: 'the counts you actually got' },
      { term: 'expected', means: 'the counts a hypothesis predicts for the same total' },
      { term: 'chi-square', means: 'a number that measures how far counts stray from expected' },
      { term: 'degrees of freedom', means: 'the number of classes minus one' },
      { term: 'hypothesis', means: 'a definite claim that a test can check' },
    ],
    homework: {
      deed: 'Run a chi-square on Mendel’s real pea counts in a spreadsheet',
      how: '1. In Excel or Google Sheets, put in Mendel’s round-seed counts: 5,474 round and 1,850 wrinkled. 2. Total them (7,324) and compute the expected counts for 3:1 (5,493 and 1,831). 3. In a cell, type =(B2-C2)^2/C2 for each class (observed in B, expected in C) and add them; you should get about 0.26. 4. Compare with the 3.84 cutoff and write one sentence of conclusion. 5. Repeat for yellow and green seeds: 6,022 and 2,001 (about 0.015). Save the sheet. A look-up of Mendel’s seven pea traits gives more data.',
      link: 'https://learn.genetics.utah.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bio201-7',
    title: 'Mapping with three genes at once',
    minutes: 14,
    goals: [
      'Find the middle gene from the double-crossover classes',
      'Calculate two map distances from a three-point cross',
      'Avoid the mistake of leaving double crossovers out',
    ],
    steps: [
      {
        say: 'In Unit 1 you mapped two genes. With three genes you get a stretch of chromosome from one cross, and a way to catch double crossovers.',
        board: {
          title: 'BIO 201 · Lesson 7: Three-point mapping',
          lines: [
            'A triple heterozygote × a triple recessive',
            'Eight classes of offspring, not four',
            'The rarest pair is the double crossover',
            'Order first, then distances',
          ],
        },
      },
      { say: 'It is a test cross, as before. A plant heterozygous for genes A, B and C is crossed with one recessive for all three, so its gametes show directly.' },
      { say: 'Here is the data. The gene order is unknown. All we know is that the heterozygote was ABC on one chromosome and abc on the other.' },
      {
        say: 'There are eight classes. Two are very common, the parental types. Four are middling, single crossovers. Two are rare, double crossovers.',
        board: {
          title: 'Three-point cross, 1,000 offspring',
          lines: [
            'ABC 360 · abc 360 (parental)',
            'aBC 40 · Abc 40 · ABc 90 · abC 90 (single crossovers)',
            'AbC 10 · aBc 10 (double crossovers)',
            'Gene order on the chromosome: not yet known',
          ],
        },
      },
      {
        say: 'To find the order, look at the two rarest classes. A double crossover changes only the middle gene. Compare AbC with ABC: only B changed.',
        board: {
          title: 'Find the middle gene',
          lines: [
            'Double crossover: AbC and aBc (the two rarest)',
            'Parental ABC. AbC differs only at B',
            'So B is the middle gene: order A – B – C',
            'The middle gene is the one that moved',
          ],
        },
      },
      {
        check: {
          ask: 'In another cross the parentals are DEF and def, and the rarest classes are DeF and dEf. Which gene is in the middle?',
          replies: ['D', 'E', 'F', 'It cannot be told'],
          right: 1,
          why: 'DeF differs from the parental DEF only at E, and dEf from def only at E. A double crossover moves just the middle gene, so E is in the middle.',
        },
      },
      { say: 'Next, distances. For each gap, count every offspring in which that pair of genes has been separated, including the double crossovers.' },
      {
        say: 'For A and B, the separated offspring are aBC, Abc, AbC and aBc. Add them up: 40, 40, 10 and 10. That is 100 of 1,000, or 10 map units.',
        board: {
          title: 'The distance A – B',
          lines: [
            'Pair A and B broken in: aBC, Abc, AbC, aBc',
            '40 + 40 + 10 + 10 = 100',
            '100 ÷ 1,000 × 100 = 10 cM',
            'The double crossovers count here too',
          ],
        },
      },
      {
        solve: {
          title: 'Which gene is in the middle?',
          prompt: 'Use the 1,000-offspring data on the earlier board: ABC 360, abc 360, aBC 40, Abc 40, ABc 90, abC 90, AbC 10, aBc 10. Parentals are ABC and abc. Type the letter of the middle gene.',
          answer: 'B',
          hints: [
            'The rarest two classes are the double crossovers: AbC and aBc.',
            'Compare AbC with the parental ABC. Only one letter changed.',
          ],
          solution: 'The rarest classes, AbC and aBc, are the double crossovers. AbC differs from the parental ABC at B alone, so B is the middle gene. The order is A – B – C.',
          after: 'B in the middle. The order tells you which pairs to measure.',
        },
      },
      {
        solve: {
          title: 'The distance B – C',
          prompt: 'Same data, order A – B – C. How far is B from C, in map units? Count every offspring in which B and C are separated.',
          answer: 20,
          tolerance: 0.01,
          unit: 'cM',
          hints: [
            'B and C are separated in ABc, abC, AbC and aBc.',
            '90 + 90 + 10 + 10 = 200 of 1,000.',
          ],
          solution: 'B and C are separated in ABc (90), abC (90), AbC (10) and aBc (10). That is 200 of 1,000, so 20%. B – C is 20 cM.',
          after: 'Twenty. The double crossovers count in both gaps, since each swapped both ends.',
        },
      },
      {
        say: 'Now the classic mistake. Many people count only the single crossovers. That gives 8 for A to B and 18 for B to C. Both distances come out too small.',
        board: {
          title: 'The double crossover trap',
          lines: [
            'Leave out the doubles: A – B 8, B – C 18 (wrong)',
            'Include them: A – B 10, B – C 20 (right)',
            'A double crossover is two breaks, one in each gap',
            'Always count it in both distances',
          ],
        },
      },
      {
        check: {
          ask: 'Why do two crossovers between A and C make A and C look unseparated?',
          replies: ['They are never separated', 'The two swaps cancel: the outer genes end up back together', 'Crossing over cannot happen twice', 'The middle gene blocks it'],
          right: 1,
          why: 'A double crossover swaps the middle gene twice over, so A and C stay as in the parent. That is why A–C measured directly (26 cM) is smaller than 10 + 20 = 30.',
        },
      },
      { say: 'That gap is a gift. When genes are far apart, double crossovers hide some separations, and adding short intervals gives the truer distance.' },
      { say: 'A good check: 10 + 20 is 30, and A–C measured alone is 26. The gap of 4 is twice the 2% doubles, so the books balance.' },
      { say: 'One crossover can make a nearby second one less likely. That is interference. Here 10% × 20% predicts 2% doubles, and we saw 2%, so none.' },
      { say: 'Flies, corn and mice are mapped this way because we can choose the crosses. For people, maps come from many families and from DNA sequence.' },
      {
        note: {
          prompt: 'Write the three steps of a three-point cross in your own words: parentals and doubles, the middle gene, then the two distances.',
          example: 'Find the two biggest classes (parental) and the two smallest (double). The gene that differs in the doubles is in the middle. Count every separation for each gap.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Three genes give eight classes: two parental, four single crossovers and two rare double crossovers.',
      'The double-crossover classes differ from the parentals only at the middle gene.',
      'For each gap, count every offspring in which the two genes are separated, doubles included.',
      'Leaving out double crossovers makes distances too small, and A–C measured alone also reads small.',
    ],
    words: [
      { term: 'three-point cross', means: 'a test cross that follows three linked genes to find their order and distances' },
      { term: 'parental class', means: 'an offspring type that keeps the parent’s allele combination' },
      { term: 'single crossover', means: 'a class made by one crossing over in one gap' },
      { term: 'double crossover', means: 'a rare class made by crossing over in both gaps' },
      { term: 'interference', means: 'a crossover making a nearby second crossover less likely' },
    ],
    homework: {
      deed: 'Solve a three-point cross and check it two ways',
      how: '1. Copy this data onto paper. Genes D, E and F, parental classes DEF and def, 2,000 offspring: DEF 808, def 808, dEF 42, Def 42, DEf 142, deF 142, DeF 8, dEf 8. 2. Find the two rarest classes and name the middle gene (E). 3. Count the offspring in which D and E are separated (100, so 5 cM). 4. Do the same for E and F (300, so 15 cM). 5. Draw the map to scale on graph paper, 1 cm for 1 cM. 6. Redo the sums leaving out the doubles, and write one line on how the answers change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bio201-8',
    title: 'Pedigree puzzles and working out risk',
    minutes: 13,
    goals: [
      'Decide who in a pedigree must be a carrier',
      'Work out the chance a person is a carrier after being found unaffected',
      'Calculate the chance a couple has an affected child',
    ],
    steps: [
      {
        say: 'In Unit 1 you read a pedigree to name its pattern. Today you answer what families really ask: what is the chance a child will have it?',
        board: {
          title: 'BIO 201 · Lesson 8: Pedigrees and risk',
          lines: [
            'Step 1: name the pattern from the pedigree',
            'Step 2: find who must be a carrier',
            'Step 3: chance each person carries it',
            'Step 4: multiply the chances along the line',
          ],
        },
      },
      { say: 'Risk is probability on a family tree. You use the same two rules as before: multiply for and, add for or. The tree tells you which numbers go in.' },
      {
        say: 'Start with the certain facts. If two unaffected parents have an affected child, the trait is recessive and both parents are carriers for sure.',
        board: {
          title: 'Autosomal recessive, step by step',
          lines: [
            'Two unaffected parents, one affected child',
            'Both parents are Aa (certain)',
            'Each child: 1/4 aa, 1/2 Aa, 1/4 AA',
          ],
        },
      },
      { say: 'Now an unaffected sibling of that child. She is not aa. But she could be AA or Aa, and the question is how likely she is to be a carrier.' },
      {
        say: 'Here is the step many people get wrong. We know she is unaffected, so aa is out. That leaves three out of four, and two of those three are carriers.',
        board: {
          title: 'The 2/3 rule',
          lines: [
            'Aa × Aa gives AA, Aa, Aa, aa',
            'She is unaffected: cross out aa',
            'Left: AA, Aa, Aa. Two of three are carriers',
            'Her chance of being a carrier = 2/3, not 1/2',
          ],
        },
      },
      {
        check: {
          ask: 'Two unaffected carriers have a daughter who is unaffected. What is the chance she is a carrier?',
          replies: ['1/2', '1/4', '2/3', '3/4'],
          right: 2,
          why: 'Of the four equal outcomes, aa is ruled out because she is unaffected. Of the three left, two are Aa. So 2/3. Using 1/2 forgets that her own look cuts out one outcome.',
        },
      },
      { say: 'Next the partner. If he has no family history, we use the population’s carrier frequency, a number published for each condition and group.' },
      {
        say: 'Put it together. Chance she is a carrier, times chance he is, times 1/4 for a child receiving both. Each link is an and, so multiply.',
        board: {
          title: 'Risk of an affected child',
          lines: [
            'She: 2/3 a carrier (unaffected sibling of a patient)',
            'He: 1/50 a carrier (stated for the population)',
            'Child gets a from each: 1/4',
            'Risk = 2/3 × 1/50 × 1/4 = 1/300',
          ],
        },
      },
      {
        solve: {
          title: 'One in how many?',
          prompt: 'A woman’s brother has a recessive condition and her parents are unaffected. She is unaffected. Her partner is unrelated and 1 in 40 people in his group carry the allele. The chance their child is affected is 1 in what number?',
          answer: 240,
          hints: [
            'She is the unaffected sibling of a patient: the chance she is a carrier is 2/3.',
            '2/3 × 1/40 × 1/4. Put it over one number: 2 ÷ 480.',
          ],
          solution: '2/3 × 1/40 × 1/4 = 2/480 = 1/240. So the risk is 1 in 240, about 0.4 percent.',
          after: '1 in 240. Small, but a real number a family can plan with.',
        },
      },
      { say: 'X-linked traits have their own pattern. An affected man got his X from his mother, so she is a carrier, or very rarely a new mutation arose.' },
      {
        say: 'An X-linked case. A woman’s brother has hemophilia. Their parents are unaffected, so their mother is a carrier and the woman is a carrier 1 time in 2.',
        board: {
          title: 'X-linked recessive risk',
          lines: [
            'Brother affected: mother is a carrier (certain)',
            'The woman: 1/2 chance of carrying it',
            'A carrier’s son is affected 1/2 of the time',
            'Risk to her son = 1/2 × 1/2 = 1/4',
          ],
        },
      },
      {
        check: {
          ask: 'A man with an X-linked recessive condition has children with a woman who is not a carrier. What is true of their daughters?',
          replies: ['Each is affected', 'Each is a carrier', 'Half are carriers', 'None carry the allele'],
          right: 1,
          why: 'Every daughter gets her father’s one X, which carries the allele, and a normal X from her mother. She is a carrier, not affected. His sons get his Y and are not affected.',
        },
      },
      {
        solve: {
          title: 'A son’s risk',
          prompt: 'A woman has a brother with an X-linked recessive condition. Their parents are unaffected, and there is no other family history. What is the percent chance that her first son will be affected?',
          answer: 25,
          tolerance: 0.5,
          unit: '%',
          accept: ['1/4', '0.25'],
          hints: [
            'Her mother is a carrier. The woman has a 1 in 2 chance of being one too.',
            'A carrier mother passes the allele to a son half the time. 1/2 × 1/2 = ?',
          ],
          solution: 'The woman is a carrier with chance 1/2. A carrier’s son is affected with chance 1/2. Together 1/2 × 1/2 = 1/4, or 25%.',
          after: 'Twenty-five percent. A genetic counselor would also offer a test, which can replace this chance with a certain answer.',
        },
      },
      {
        lab: {
          title: 'Build the pedigree',
          at: 0,
          intro: 'Come back to the demonstration table. I have laid out magnetic squares and circles for a family. We will build it and fill in who must be what.',
          steps: [
            {
              do: 'Place the grandparents and their children',
              see: 'Two unaffected grandparents, I-1 and I-2. Their three children: II-1, an affected son, II-2, an unaffected daughter, and II-3, an unaffected son.',
            },
            {
              do: 'Name the pattern',
              ask: 'Two unaffected parents have an affected son. What does that point to?',
              replies: ['A dominant trait, since parents are unaffected', 'Nothing, a gene change could be new', 'A recessive allele both parents carry, or an X-linked mother'],
              right: 2,
              why: 'Unaffected parents with an affected child point to a recessive trait. Whether it is autosomal or X-linked needs more of the family, so we keep both open.',
            },
            {
              do: 'Mark who must be a carrier',
              see: 'You mark I-1 and I-2 as carriers if autosomal, or I-2 alone if X-linked. II-2 gets a question mark: 2/3 if autosomal, 1/2 if X-linked.',
            },
            {
              do: 'Look at the next generation',
              ask: 'II-2 has an affected son, III-1. Which pattern does that favor, though it cannot yet prove it?',
              replies: ['X-linked, since a carrier’s sons are affected', 'Autosomal dominant', 'No inherited cause'],
              right: 0,
              why: 'This is the X-linked recessive pattern, though autosomal recessive is still possible and more family is needed to be sure. Either way, II-2 is now a certain carrier.',
            },
          ],
          record: 'In your own words: how does one more generation change what you know about II-2?',
          after: 'New facts turn a chance into a certainty. That is why counselors always ask for the whole family.',
        },
      },
      { say: 'A counselor would not stop at a number. She would also ask whether a gene test could replace the chance with a certain answer.' },
      { say: 'Put the answer in plain words, too: one in 240 is about four in a thousand. People understand counts of people better than fractions.' },
      { say: 'Every risk number has limits. It assumes the pedigree is right, no one was missed and no new mutation arose. Say so when you report one.' },
      {
        explain: {
          ask: 'In your own words: why is an unaffected sibling of a patient 2/3 likely to be a carrier and not 1/2?',
          look: ['unaffected', 'aa', 'three', 'two of', 'carrier'],
          model: 'Both parents are carriers, so a child is AA, Aa, Aa or aa with equal chance. The sibling is known to be unaffected, so aa is ruled out. Of the three left, two are carriers, so the chance is 2/3.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Two unaffected parents with an affected child must both be carriers of a recessive allele.',
      'An unaffected sibling of a patient is a carrier with chance 2/3, because aa is ruled out.',
      'Chain the chances with multiplication: carrier × carrier × 1/4 for an autosomal recessive child.',
      'State the assumptions behind any risk: the pedigree is accurate, complete and has no new mutation.',
    ],
    words: [
      { term: 'carrier frequency', means: 'the share of a population that carries one copy of an allele' },
      { term: 'obligate carrier', means: 'a person who must carry the allele because of the family’s pattern' },
      { term: 'risk', means: 'the chance that an outcome will happen' },
      { term: 'affected', means: 'showing the trait or condition' },
      { term: 'genetic counselor', means: 'a trained professional who explains inherited risk to families' },
    ],
    homework: {
      deed: 'Work out risk for two family cases on paper and photograph your page',
      how: '1. Case 1, autosomal recessive: a woman’s sister has the condition and her parents are unaffected; she is unaffected; her partner is unrelated, and 1 in 50 in his group carry the allele. Find the chance their child is affected (2/3 × 1/50 × 1/4 = 1/300). 2. Case 2, X-linked recessive: a woman’s mother has a brother with the condition, and nobody else is affected. Find the chance the woman is a carrier (her grandmother is a certain carrier, so her mother is 1/2 and she is 1/2 × 1/2 = 1/4). 3. Draw each pedigree with squares and circles and write each step. 4. Photograph your page. The National Human Genome Research Institute has a free genetics glossary.',
      link: 'https://www.genome.gov/genetics-glossary',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bio201-9',
    title: 'The counselor’s session: telling a family their risk',
    minutes: 14,
    goals: [
      'Run a risk calculation the way a genetic counselor does',
      'Explain why a negative test lowers a risk but does not erase it',
      'Tell a family their risk in plain, non-directive words',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Each lesson is one real case, as people paid to do this work meet it. Today we sit in on a genetic counseling session.',
        board: {
          title: 'BIO 201 · Lesson 9: The counselor’s session',
          lines: [
            'A case: a couple and a family history',
            'The tools: pedigree, risk, test results',
            'The rules: facts, options, their choice, privacy',
            'The result: a plain letter to the family',
          ],
        },
      },
      { say: 'The case. Maya is expecting a child with her partner, Dev. Her brother has cystic fibrosis. Neither of them has it, and they come to the clinic.' },
      { say: 'A genetic counselor is a health professional with a master’s degree. In the U.S. many are certified by the American Board of Genetic Counseling.' },
      {
        say: 'A session follows a rhythm. The counselor listens, draws the family, works out the numbers, explains the choices, and writes it all down afterward.',
        board: {
          title: 'The shape of a session',
          lines: [
            '1. Listen: why did they come? What do they fear?',
            '2. Draw a three-generation pedigree',
            '3. Work out the risk, with the assumptions',
            '4. Explain the options: tests, choices, support',
            '5. Write a summary letter in plain words',
          ],
        },
      },
      { say: 'Cystic fibrosis is autosomal recessive. Maya’s parents are unaffected with an affected son, so both are certain carriers. You know this from Unit 2.' },
      {
        say: 'Maya is unaffected, so aa is ruled out and she is a carrier with chance 2/3. Dev has no family history, so we use the carrier rate for his ancestry.',
        board: {
          title: 'Maya and Dev’s risk',
          lines: [
            'Maya: 2/3 carrier (unaffected sister of a patient)',
            'Dev: about 1/25 (a carrier rate for European ancestry)',
            'Child affected if both pass the allele: 1/4',
            'Risk = 2/3 × 1/25 × 1/4 = 1/150',
          ],
        },
      },
      {
        check: {
          ask: 'Using the board, what is the chance that Maya and Dev’s child has cystic fibrosis?',
          replies: ['1 in 200', 'About 1 in 150', 'About 1 in 38', 'About 1 in 25'],
          right: 1,
          why: '2/3 × 1/25 × 1/4 = 2/300, which is 1 in 150. Using 1/2 for Maya gives 1 in 200. Leaving out the 1/4 gives about 1 in 38, far too high.',
        },
      },
      { say: 'The carrier rate depends on ancestry and is lower in some groups. Counselors use current published figures and say which group the number is for.' },
      { say: 'Dev can have a carrier screen for the common CFTR changes (Maya could too). It finds most carriers, but not all, and that matters.' },
      {
        say: 'Take a screen that finds 90 percent of carriers. Of 1,000 people, 40 carry; it finds 36 and misses 4. Those 4 test negative with 960 non-carriers.',
        board: {
          title: 'A negative result, in numbers',
          lines: [
            '1,000 people: 40 carriers, 960 not',
            'The test finds 90% of carriers: 36 found, 4 missed',
            'Negative results: 960 + 4 = 964 people',
            'Of those, 4 still carry it: about 0.4%',
          ],
        },
      },
      {
        solve: {
          title: 'After a negative test',
          prompt: 'Out of 1,000 people, 40 carry an allele. A test finds 90 percent of carriers and never gives a false alarm. About what percent of the people who test negative still carry the allele?',
          answer: 0.41,
          tolerance: 0.02,
          unit: '%',
          hints: [
            'Carriers found: 90% of 40. How many carriers are missed?',
            'Missed carriers: 4. People who test negative: 960 non-carriers plus the 4 missed. Divide 4 by that.',
          ],
          solution: 'Carriers found: 36, missed: 4. Negatives: 960 + 4 = 964. 4 ÷ 964 = 0.41%. So a negative lowers Dev’s chance from 4% to about 0.4%, but not to zero.',
          after: 'Ten times lower, not zero. That is the honest way to describe it to a family.',
        },
      },
      {
        say: 'Counselors follow firm rules. They give accurate facts and the options, then support the family’s own choice. This is called non-directive counseling.',
        board: {
          title: 'The rules of the work',
          lines: [
            'Facts and options, never an order',
            'The family’s choice is theirs',
            'What is said in the room stays in the room',
            'Say what the numbers cannot tell',
          ],
        },
      },
      { say: 'Privacy has legal weight too. In the U.S. the 2008 law GINA bars health insurers and most employers from using genetic information against you.' },
      {
        check: {
          ask: 'Which statement best follows the rules of non-directive counseling?',
          replies: ['Given your risk, you should not have children.', 'Your child has a 1 in 150 chance, a test could say more, and the decision is yours.', 'There is nothing to worry about at all.', 'I will tell your employer so that they can plan.'],
          right: 1,
          why: 'It gives a number, names an option and leaves the choice with the family. Telling them what to do, promising a certainty or sharing their information breaks the work’s rules.',
        },
      },
      { say: 'After the session comes the letter. It restates the numbers and options in plain words, and with the family’s permission it goes to their doctor too.' },
      {
        code: {
          title: 'The summary letter',
          kind: 'write',
          prompt: 'Write the key paragraph of a plain-language letter to Maya and Dev. Give her chance of being a carrier, the couple’s risk as 1 in 150, say a test could give a clearer answer, and leave the choice to them.',
          starter: 'The probability of autosomal recessive CFTR-related disease in offspring is elevated.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the couple’s risk as 1 in 150', uses: '1 in 150|one in 150', flags: 'i' },
            { name: 'Says what a carrier is or is not', uses: 'carrier', flags: 'i' },
            { name: 'Offers a test', uses: 'test', flags: 'i' },
            { name: 'Leaves the choice with them', uses: 'choice|decision|up to you', flags: 'i' },
            { name: 'Does not tell them what to do', lacks: '\\byou should\\b|\\byou must\\b|\\bI recommend\\b', flags: 'i' },
          ],
          hints: [
            'Start with Maya: her brother has cystic fibrosis and she does not, so she is a carrier with chance 2 in 3.',
            'Then give the couple’s risk, 1 in 150, offer Dev a carrier test, and end by saying the decision is theirs.',
          ],
          solution: 'Dear Maya and Dev, thank you for coming in. Maya, because your brother has cystic fibrosis and you do not, the chance that you are a carrier is 2 in 3. About 1 in 25 people of European ancestry are carriers. Together, your chance of having a child with cystic fibrosis is about 1 in 150. A carrier test for Dev could give a clearer answer. Whether to test, and what to do with the result, is your decision, and we are glad to talk it through again.',
          review: 'Look for the correct numbers, plain words with no jargon, an offer of a test and the choice left to the family, with no instruction given.',
          after: 'Plain, accurate, and no pressure. Families keep these letters for years.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a negative carrier test lower a risk but not remove it?',
          look: ['miss', 'not all', 'common', 'lower', 'zero'],
          model: 'A test only looks for the changes it knows about, so it misses some carriers. A negative result means fewer people like you are carriers, but a small chance remains, so the risk falls without reaching zero.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A counseling session listens, draws a pedigree, works out risk, explains options and ends with a plain letter.',
      'Chain the chances: carrier chance × carrier chance × 1/4, here 2/3 × 1/25 × 1/4 = 1/150.',
      'A negative test lowers a risk but never erases it, because tests miss some carriers.',
      'Counseling is non-directive: facts, options and privacy, with the decision left to the family.',
    ],
    words: [
      { term: 'genetic counselor', means: 'a trained professional who explains inherited risk to families' },
      { term: 'non-directive', means: 'giving facts and options without telling a family what to do' },
      { term: 'carrier screening', means: 'a test that looks for carriers of a recessive condition' },
      { term: 'GINA', means: 'a U.S. law against genetic discrimination in health insurance and jobs' },
      { term: 'summary letter', means: 'a plain-words note after a session of what was found and offered' },
    ],
    homework: {
      deed: 'Interview one relative about conditions that run in the family',
      how: '1. Write ten questions a counselor might ask, such as: Which relatives had a long-term health condition, and at what age? Has anyone had a child who died young? 2. Ask one relative if they would talk for 15 minutes, and tell them they may skip any question. 3. Write down only what they choose to share, and draw it as a rough pedigree. 4. Keep it private: store it on your own device and show no one without their permission. 5. Tick off your list and keep the sheet. To see a real clinic’s role, look at the National Society of Genetic Counselors.',
      link: 'https://www.nsgc.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bio201-10',
    title: 'At the bench: PCR, controls and reading a gel',
    minutes: 14,
    goals: [
      'Set up a PCR run with the controls a lab needs',
      'Read a gel and call each sample’s genotype',
      'Decide what to do with a failed or contaminated lane',
    ],
    steps: [
      {
        say: 'You are a technician at a seed company’s lab. A breeder has eight barley seedlings and wants to know which carry a resistance gene.',
        board: {
          title: 'BIO 201 · Lesson 10: At the bench',
          lines: [
            'The case: eight seedlings, one marker',
            'The run: PCR, then a gel',
            'The controls that make results believable',
            'The report: genotype calls to the breeder',
          ],
        },
      },
      { say: 'The marker in our case is made up, but the method is real. The resistant allele gives a band of 300 base pairs, and the susceptible allele gives 450.' },
      { say: 'Each run starts on paper: a sample list, which tube holds what, and the gel lane each sample will take. Mix-ups are the commonest lab error.' },
      { say: 'The kit is a thermal cycler for the PCR, a gel box and power supply, a stain and light to see the bands, and a notebook or sample-tracking software.' },
      {
        say: 'First, a master mix: water, buffer, polymerase, nucleotides and primers, made in one tube and shared out. That avoids small pipetting errors.',
        board: {
          title: 'Setting up the run',
          lines: [
            'Master mix: buffer, polymerase, nucleotides, primers',
            'Add a sample’s DNA to each reaction tube',
            'Positive control: DNA known to carry both alleles',
            'No-template control: water instead of DNA',
          ],
        },
      },
      { say: 'Controls make a result believable. The positive control shows the reaction can work. The no-template control shows nothing stray is getting in.' },
      {
        solve: {
          title: 'How much master mix?',
          prompt: 'In this protocol each reaction needs 12.5 µL of master mix. You run 8 samples, 1 positive control and 1 no-template control, and make enough for one extra reaction. How many µL of master mix do you make?',
          answer: 137.5,
          tolerance: 0.5,
          unit: 'µL',
          accept: ['137.5 µL', '137.5'],
          hints: [
            'Count the reactions: 8 samples + 2 controls = 10. Add 1 extra.',
            'That is 11 reactions. Multiply by 12.5 µL.',
          ],
          solution: '8 + 1 + 1 = 10 reactions, plus 1 extra for pipetting loss = 11. 11 × 12.5 µL = 137.5 µL.',
          after: 'The extra reaction is standard. Pipettes always leave a little behind.',
        },
      },
      {
        say: 'Safety is part of the job. Wear gloves and eye protection. UV light harms eyes and skin, and a gel box runs on a real electric current.',
        board: {
          title: 'Bench safety',
          lines: [
            'Gloves, coat and eye protection',
            'Never open a running gel box',
            'Shield your eyes and skin from UV light',
            'Dispose of stain and gels as your lab’s rules say',
          ],
        },
      },
      { say: 'This is trained lab work, so your homework stays on paper and on a free virtual lab. Do not try to run a gel at home.' },
      {
        check: {
          ask: 'What does the no-template control tell you?',
          replies: ['Whether the DNA is the right length', 'Whether stray DNA has contaminated the reagents', 'Whether the polymerase is hot enough', 'Whether the sample is homozygous'],
          right: 1,
          why: 'It has everything but DNA. If a band appears, something stray, often DNA from an earlier run, got in, and none of the lanes can be trusted.',
        },
      },
      {
        lab: {
          title: 'Reading the gel',
          at: 0,
          intro: 'Come to the demonstration table. The gel from our run has finished, and the picture is on the light box. Let us read it lane by lane.',
          steps: [
            {
              do: 'Find the ladder lane',
              see: 'Bands of known sizes from 100 to 1,000 base pairs run up the first lane. DNA moves toward the positive end, and the smallest fragments run farthest.',
            },
            {
              do: 'Check the two controls',
              ask: 'The no-template lane is empty and the positive control shows two bands. What does that tell you?',
              replies: ['The run is clean and the reaction works', 'The reaction failed', 'The reagents are contaminated'],
              right: 0,
              why: 'The positive control shows both bands, so the reaction works. The empty no-template lane shows nothing stray got in. Now the samples can be read.',
            },
            {
              do: 'Read sample 3',
              ask: 'Sample 3 shows a band at 300 and another at 450. What is the genotype?',
              replies: ['Heterozygous: one of each allele', 'Homozygous resistant', 'Homozygous susceptible'],
              right: 0,
              why: 'Both alleles amplify, so two bands appear. A homozygous plant would show just one band, 300 or 450.',
            },
            {
              do: 'Look at sample 6',
              ask: 'Sample 6 is blank, though the positive control worked. What do you do?',
              replies: ['Call it homozygous for something new', 'Repeat that reaction; a blank gives no call', 'Report it as susceptible'],
              right: 1,
              why: 'No band means that reaction failed, perhaps no DNA went in. A blank is not a genotype, so you run it again.',
            },
          ],
          record: 'In your own words: why is a blank lane never reported as a result?',
          after: 'Controls first, then samples. That order is the habit of every good technician.',
        },
      },
      { say: 'A good record matters as much as the result. Note the date, the sample names, each reagent’s lot and what you saw, so anyone can repeat it.' },
      { say: 'Now the full reading. Calls are made from the bands: 300 alone is homozygous resistant, 450 alone is homozygous susceptible and both is heterozygous.' },
      {
        say: 'Here is our run. Samples 1 and 7 show only 300. Samples 2 and 5 show only 450. Samples 3, 4 and 8 show both. Sample 6 is blank. Both controls passed.',
        board: {
          title: 'Eight seedlings, called',
          lines: [
            '300 only: S1, S7 (homozygous resistant)',
            '450 only: S2, S5 (homozygous susceptible)',
            'Both bands: S3, S4, S8 (heterozygous)',
            'Blank: S6, repeat it. Controls passed',
          ],
        },
      },
      {
        solve: {
          title: 'Which seedlings carry resistance?',
          prompt: 'The resistant allele gives 300 bp and the susceptible gives 450 bp. Seedlings: S1 300, S2 450, S3 both, S4 both, S5 450, S6 no band, S7 300, S8 both. Controls passed. How many seedlings carry at least one resistant allele?',
          answer: 5,
          hints: [
            'A 300 band means a resistant allele. Which lanes have one?',
            'S1, S3, S4, S7 and S8 have a 300 band. S6 is blank, so it is not counted.',
          ],
          solution: 'A band at 300 means at least one resistant allele: S1, S3, S4, S7, S8. That is 5. S6 is blank and gets no call until it is repeated.',
          after: 'Five confirmed, one pending. The breeder can plant five now and wait for S6.',
        },
      },
      { say: 'If the no-template lane showed a band, you would stop. All eight results are suspect. Clean up, make fresh reagents and run again.' },
      {
        check: {
          ask: 'Lane 12, the no-template control, shows a faint band at 300 base pairs. What do you report?',
          replies: ['All eight genotypes, since the band is faint', 'Only the samples that show two bands', 'No genotypes yet, because the run may be contaminated and must be repeated', 'That the resistant allele is common'],
          right: 2,
          why: 'A band with no template means stray DNA got in. A band in a real lane could be from that stray DNA, so no call can be trusted until you clean up and repeat.',
        },
      },
      {
        note: {
          prompt: 'Write three lines to the breeder: what you ran, which seedlings carry resistance, and which one you are repeating.',
          example: 'I ran all eight on the resistance marker with both controls. S1, S3, S4, S7 and S8 carry resistance. S6 failed, so I am rerunning it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A PCR run needs a master mix, primers and two controls: a positive and a no-template control.',
      'On a gel, one band is homozygous and two bands are heterozygous; read the controls before the samples.',
      'A blank lane gets no call and is repeated; a band in the no-template lane voids the run.',
      'Report plainly to the person who ordered the test, with what passed and what is pending.',
    ],
    words: [
      { term: 'master mix', means: 'the shared mixture of PCR ingredients made once for all reactions' },
      { term: 'positive control', means: 'a sample known to work, which shows the reaction can succeed' },
      { term: 'no-template control', means: 'a reaction with water for DNA, which shows nothing has contaminated the run' },
      { term: 'ladder', means: 'a lane of DNA fragments of known sizes used to judge band sizes' },
      { term: 'contamination', means: 'stray DNA getting into reagents or samples' },
      { term: 'base pairs (bp)', means: 'the unit for the length of a DNA fragment' },
    ],
    homework: {
      deed: 'Run the free virtual PCR lab and write a one-page report',
      how: '1. On the free Learn.Genetics site, open Virtual Labs and choose the PCR lab, then work through it to the end. 2. Note the steps in order: preparing the sample, the master mix, the cycles. 3. Draw a gel on paper with a ladder, a positive control, a no-template control and four samples of your own choosing. 4. Write one sentence per lane saying what it shows. 5. Write three lines to an imaginary client reporting the results. Keep the page.',
      link: 'https://learn.genetics.utah.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bio201-11',
    title: 'A breeder’s decision: tests, backcrosses and carriers',
    minutes: 13,
    goals: [
      'Predict the results of matings using DNA test results',
      'Explain why breeders keep some carriers instead of removing them all',
      'Calculate how much donor genome is left after backcrossing',
    ],
    steps: [
      {
        say: 'Animal and crop breeders are applied geneticists. Today, one case from the kennel and one from the field, both using what you know from Units 1 and 2.',
        board: {
          title: 'BIO 201 · Lesson 11: A breeder’s decision',
          lines: [
            'The kennel: tests, carriers and matings',
            'The field: moving a gene by backcrossing',
            'The trade-off: health against diversity',
            'The result: a plain note to a buyer',
          ],
        },
      },
      { say: 'The case. Rosa breeds Labradors. A DNA test shows whether a dog is clear, a carrier or affected by exercise-induced collapse, a recessive condition.' },
      { say: 'The tool is a spreadsheet. Rosa lists every dog with its test result and each planned mating, and works out in advance what the puppies might be.' },
      {
        say: 'You can predict every mating from what you learned in Unit 1. The carrier is Aa, the clear dog is AA and the affected dog is aa.',
        board: {
          title: 'Matings and their puppies',
          lines: [
            'Clear × clear: all clear',
            'Carrier × clear: 1/2 carriers, 1/2 clear, none affected',
            'Carrier × carrier: 1/4 clear, 1/2 carriers, 1/4 affected',
            'Affected × clear: all carriers, none affected',
          ],
        },
      },
      {
        check: {
          ask: 'Rosa mates a carrier with a clear dog, and the litter has 8 puppies. How many are expected to be affected?',
          replies: ['None', 'Two', 'Four', 'Eight'],
          right: 0,
          why: 'A clear dog gives only normal alleles, so no puppy can get two copies of the bad one. About half the puppies will be carriers, but carriers are healthy.',
        },
      },
      {
        solve: {
          title: 'A carrier by carrier litter',
          prompt: 'Two carriers are mated and the litter has 8 puppies. On average, how many puppies would you expect to be affected?',
          answer: 2,
          hints: [
            'Carrier × carrier is Aa × Aa. What share of puppies is aa?',
            'One quarter of 8.',
          ],
          solution: 'Aa × Aa gives aa with chance 1/4. 1/4 of 8 puppies is 2 expected to be affected, though a real litter can differ by chance.',
          after: 'Two on average. Small litters vary a lot, which is why the test, not the guess, matters.',
        },
      },
      { say: 'It is tempting to drop every carrier from breeding. But carriers are healthy, and dropping them all shrinks the gene pool and causes other problems.' },
      { say: 'Instead, a careful breeder pairs carriers with clear dogs and tests the puppies. In a few generations the allele grows rare without losing good dogs.' },
      {
        say: 'Close relatives share hidden recessive alleles, so mating them is riskier. The inbreeding coefficient is the chance two copies come from one ancestor.',
        board: {
          title: 'Inbreeding coefficient of the offspring',
          lines: [
            'Parent × offspring: 25%',
            'Full siblings: 25%',
            'Half siblings: 12.5%',
            'First cousins: 6.25%',
          ],
        },
      },
      {
        check: {
          ask: 'Which mating would raise the puppies’ inbreeding the most?',
          replies: ['Two unrelated dogs', 'First cousins', 'Half siblings', 'Full siblings'],
          right: 3,
          why: 'Full siblings share both parents, so their puppies have a 25% coefficient. That is four times the first-cousin value. Closer kin mean more shared hidden alleles.',
        },
      },
      { say: 'Now the field. A crop breeder wants a wheat variety with a good yield and also a resistance gene that only a wild relative has.' },
      {
        say: 'She crosses the wild plant with the elite variety. The offspring, the F1, are half wild. Then she backcrosses to the elite variety again and again.',
        board: {
          title: 'Backcrossing: the wild share',
          lines: [
            'F1: 50% wild genome, 50% elite',
            'Backcross 1 (to elite): 25% wild',
            'Backcross 2: 12.5% wild',
            'Each backcross halves the wild share',
          ],
        },
      },
      {
        solve: {
          title: 'After the third backcross',
          prompt: 'A wild plant is crossed with an elite variety to make the F1. The F1 is then backcrossed to the elite variety three times. On average, what percent of the genome is still wild?',
          answer: 6.25,
          tolerance: 0.01,
          unit: '%',
          accept: ['1/16', '0.0625'],
          hints: [
            'The F1 is 50% wild. Each backcross halves the wild share.',
            '50, then 25, then 12.5, then one more halving.',
          ],
          solution: 'F1: 50%. Backcross 1: 25%. Backcross 2: 12.5%. Backcross 3: 6.25%. In each backcross the wild parent’s share halves.',
          after: 'Six percent. The trick is keeping the resistance gene while everything else from the wild plant shrinks away.',
        },
      },
      { say: 'DNA markers speed it up. A PCR test finds the seedlings that still carry the gene, so she keeps only those and need not wait for disease to show.' },
      { say: 'Honest practice matters. Breeders share test results, never hide a carrier’s status, and put the animal’s welfare ahead of a ribbon or a sale.' },
      { say: 'Test results become a record. Rosa keeps each dog’s lab certificate on file, because a buyer, a vet or a registry may ask to see it.' },
      {
        note: {
          prompt: 'Write a short plain note to a puppy buyer: the parents’ test results, what that means for the puppy, and that the buyer may ask to see the reports.',
          example: 'Both parents have been DNA tested: the mother is clear and the father is a carrier. Your puppy cannot be affected, and may carry one copy. The reports are attached.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A clear × carrier mating gives no affected puppies; carrier × carrier gives a quarter affected.',
      'Breeders keep healthy carriers in the gene pool but pair them with clear dogs and test the offspring.',
      'The closer the parents are related, the higher the coefficient of inbreeding of the offspring.',
      'Each backcross halves the donor’s share of the genome, and markers find the plants that kept the gene.',
    ],
    words: [
      { term: 'backcross', means: 'crossing offspring back to one of its parents or parent lines' },
      { term: 'F1', means: 'the first generation of offspring from two different parent lines' },
      { term: 'marker-assisted selection', means: 'using a DNA test to choose plants or animals that carry a gene' },
      { term: 'inbreeding coefficient', means: 'the chance that an individual’s two copies of a gene are the same by descent' },
      { term: 'gene pool', means: 'all the alleles in a breeding population' },
    ],
    homework: {
      deed: 'Build a spreadsheet mating planner and a backcross table',
      how: '1. In a spreadsheet, list six made-up dogs with a result each: clear, carrier or affected. 2. For three possible matings, write the expected share of clear, carrier and affected puppies and the expected numbers in a litter of 8. 3. Mark any mating you would avoid and say why. 4. On a second sheet, make a backcross table with the formula =100/2^(n+1) for n = 0 to 5, to show the wild share (n = 0 is the F1, 50). 5. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bio201-12',
    title: 'Reading a genetic report: meaning, risk and privacy',
    minutes: 14,
    goals: [
      'Say what a variant classification means and what it does not',
      'Tell relative risk from absolute risk',
      'Explain the product rule behind a forensic DNA match and its limits',
    ],
    steps: [
      {
        say: 'Today you are on the receiving end. People get genetic reports from clinics, ancestry sites and crime labs. Read one carefully and explain it fairly.',
        board: {
          title: 'BIO 201 · Lesson 12: Reading a report',
          lines: [
            'A variant’s label, and what it means',
            'Relative risk against absolute risk',
            'A forensic match, and the product rule',
            'Privacy, and what you owe other people',
          ],
        },
      },
      { say: 'The case. A friend’s clinic report finds a variant in a gene, marked variant of uncertain significance. She asks what that means.' },
      {
        say: 'Labs sort variants into five classes, following American College of Medical Genetics guidelines. The first is pathogenic and the last is benign.',
        board: {
          title: 'The five classes of a variant',
          lines: [
            'Pathogenic: known to cause disease',
            'Likely pathogenic: very probably causes disease',
            'Uncertain significance (VUS): not enough evidence',
            'Likely benign · Benign: not expected to cause disease',
          ],
        },
      },
      { say: 'Uncertain is not hidden bad news. It means the evidence is not there yet. Many are later found harmless, some turn harmful, and labels can change.' },
      { say: 'Free public databases help. ClinVar lists variants with the lab’s class and the evidence. gnomAD shows how common a variant is in thousands of people.' },
      {
        check: {
          ask: 'A report lists a variant as a VUS. What is the fairest thing to tell your friend?',
          replies: ['It is harmful, and she should act at once', 'It is harmless, and she can forget it', 'The evidence is unclear for now, and her doctor or a genetic counselor can follow it', 'It proves her family has the condition'],
          right: 2,
          why: 'A VUS is exactly that: unsure. Treating it as bad or as fine both claim knowledge nobody has. A clinician can check it against new evidence and her family history.',
        },
      },
      { say: 'Reports also state risks. A common mistake is to confuse a relative risk, how many times larger, with an absolute risk, the actual chance.' },
      {
        say: 'Suppose a variant doubles a lifetime risk of 3 percent. The new risk is 6 percent. The risk doubled, but it rose by only 3 points.',
        board: {
          title: 'Relative and absolute risk',
          lines: [
            'Starting risk 3 in 100. Variant doubles it.',
            'Relative risk: 2 times',
            'New risk: 6 in 100',
            'Absolute rise: 3 more people in 100',
          ],
        },
      },
      {
        solve: {
          title: 'How many more people?',
          prompt: 'A variant doubles the lifetime risk of a condition from 3 percent to 6 percent. Out of 1,000 people with the variant, how many more get the condition than would have without it?',
          answer: 30,
          hints: [
            'The risk goes from 3% to 6%, a rise of 3 percentage points.',
            '3% of 1,000 is 30.',
          ],
          solution: '6% of 1,000 is 60 and 3% is 30. The extra is 30 people. The risk doubled, yet 940 of the 1,000 never get the condition.',
          after: 'Thirty in a thousand. Say it as people, and the number means something.',
        },
      },
      { say: 'Ancestry reports are estimates too. They compare your DNA with reference groups, and companies differ, so they are clues, not identity.' },
      {
        say: 'Crime labs use short tandem repeats, STRs: twenty core spots in U.S. databases. A type at each is uncommon, and the product rule multiplies them.',
        board: {
          title: 'The product rule in a crime lab',
          lines: [
            'The chosen spots are treated as independent',
            'A type seen in 1 person in 10 at one spot',
            'Five spots, all matching: 1/10 × 1/10 × … = 1 in 100,000',
            'Twenty spots give astronomically small chances',
          ],
        },
      },
      {
        solve: {
          title: 'One in how many?',
          prompt: 'At each of five independent spots, a person’s DNA type is shared by 1 in 10 people. About how many people would share all five spots with them?',
          answer: 100000,
          tolerance: 100,
          accept: ['100,000', '1 in 100,000', '100000'],
          hints: [
            'For independent events, multiply the chances: 1/10 five times.',
            '10 × 10 × 10 × 10 × 10.',
          ],
          solution: '1/10 × 1/10 × 1/10 × 1/10 × 1/10 = 1/100,000. So about 1 person in 100,000 would match at all five spots.',
          after: 'The same product rule you used on Mendel’s peas. Real labs use twenty spots and real, measured frequencies.',
        },
      },
      { say: 'A match is strong, not magic. Close relatives share more, mixed samples are hard to read, and contamination or a mislabeled tube can ruin a case.' },
      {
        say: 'Your DNA also tells about relatives who never agreed to be tested. Some police use public genealogy databases, so a cousin’s test can point to you.',
        board: {
          title: 'Privacy and the people you share DNA with',
          lines: [
            'Your result is also partly about your relatives',
            'Read a company’s terms before sending a sample',
            'U.S. GINA covers health insurance and most jobs',
            'It does not cover life, disability or long-term care insurance',
          ],
        },
      },
      {
        check: {
          ask: 'In the U.S., GINA protects against genetic information being used in which of these?',
          replies: ['Life insurance decisions', 'Health insurance decisions', 'Disability insurance decisions', 'Long-term care insurance decisions'],
          right: 1,
          why: 'GINA covers health insurance and most employment. Life, disability and long-term care insurance are not covered, which is a real gap to know about before testing.',
        },
      },
      {
        code: {
          title: 'A note to a friend',
          kind: 'write',
          prompt: 'Write a short, kind message to a friend whose report lists a variant of uncertain significance. Say what that means, that it can change, and who can help. Do not tell her she is ill or well.',
          starter: 'Your genetic result is bad news.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Says what uncertain means', uses: 'uncertain|not enough evidence|not sure|unclear', flags: 'i' },
            { name: 'Says it may be reclassified', uses: 'change|reclassif|new evidence|update', flags: 'i' },
            { name: 'Names who can help', uses: 'doctor|genetic counselor|clinician|clinic', flags: 'i' },
            { name: 'Does not claim she is ill', lacks: 'you (have|will get) (the |a )?(disease|cancer|condition)|you are (sick|ill)', flags: 'i' },
          ],
          hints: [
            'Start by saying the label means the evidence is not enough yet to call it harmful or harmless.',
            'Add that labels can change as new evidence comes in, and that her doctor or a genetic counselor can follow it with her.',
          ],
          solution: 'I know that report was a worry to open. A variant of uncertain significance means scientists do not yet have enough evidence to say whether it is harmful or harmless. It is not a diagnosis. These labels can change as new evidence comes in, and many are later found to be harmless. Your doctor or a genetic counselor can look at it with your family history and watch for updates. I am here if you want company at the appointment.',
          review: 'Look for kindness, an accurate meaning of uncertain, the point that it can change, a named person who can help, and no claim that she is ill or well.',
          after: 'Kind, accurate and not a diagnosis. That is what a friend can offer, and a clinician does the rest.',
        },
      },
      { say: 'Whatever the report says, you are not the clinician. Explain what it says, point to a doctor or genetic counselor, and never diagnose anyone.' },
      {
        note: {
          prompt: 'Write two questions you would ask a clinic before agreeing to any genetic test, one about the result and one about your information.',
          example: 'What will you do if the result is uncertain? Who will see my result, and could it be shared with an insurer or the police?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Variants are classed pathogenic, likely pathogenic, uncertain, likely benign or benign, and a VUS can be reclassified.',
      'Relative risk says how many times larger; absolute risk says how many more people, and the second is the honest figure.',
      'A DNA match rests on the product rule across many spots, and it has limits: relatives, mixtures and contamination.',
      'Your DNA is partly about your relatives, so privacy and consent matter, and GINA covers health insurance and most jobs.',
    ],
    words: [
      { term: 'variant', means: 'a difference in DNA from the usual sequence' },
      { term: 'VUS', means: 'a variant of uncertain significance, whose effect is not yet known' },
      { term: 'relative risk', means: 'how many times larger one group’s risk is than another’s' },
      { term: 'absolute risk', means: 'the actual chance of an outcome' },
      { term: 'STR', means: 'a short tandem repeat, a spot in DNA where a short pattern repeats and varies between people' },
      { term: 'ClinVar', means: 'a free public database of variants and their classifications' },
    ],
    homework: {
      deed: 'Look up a real variant in ClinVar and summarize it',
      how: '1. Open ClinVar, the free NCBI database. 2. Search for CFTR F508del, the best-known cystic fibrosis variant. 3. Write down its classification, its review status (how many labs and what evidence), and the condition it is linked to. 4. Search for a gene of your own choosing and find one variant with a different class, such as likely benign. 5. Write a five-line plain summary of what you found. Read, never diagnose: this is practice, not advice for anyone.',
      link: 'https://www.ncbi.nlm.nih.gov/clinvar/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bio201-13',
    title: 'Project plan: your family’s blood-type pedigree',
    minutes: 13,
    goals: [
      'Use the ABO rules to say which children a couple can have',
      'Plan a three-generation pedigree, with a data sheet and a consent script',
      'Protect the privacy of the people you ask',
    ],
    steps: [
      {
        say: 'Unit 4 is one real project, done in your own life and yours to keep. This lesson plans it. The next three do it, check it and show it.',
        board: {
          title: 'BIO 201 · Lesson 13: Plan the project',
          lines: [
            'The project: your family’s blood-type pedigree',
            '13 plan it · 14 do it',
            '15 check and improve it · 16 finish and show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'The project is a three-generation family pedigree for one trait, ABO blood type. You gather the types, draw the tree and work out the genotypes.' },
      { say: 'Why blood type? It is a clean Mendelian trait, many people know theirs from giving blood or a health record, and studying it harms no one.' },
      {
        say: 'You met ABO in Unit 1. Here are the rules you will use for all four lessons. Each person has two of three alleles, and each parent passes on one.',
        board: {
          title: 'The ABO rules',
          lines: [
            'Alleles: IA, IB and i. IA and IB are codominant',
            'Type A: IAIA or IAi · Type B: IBIB or IBi',
            'Type AB: IAIB · Type O: ii',
            'Each parent passes on one allele, at random',
          ],
        },
      },
      {
        check: {
          ask: 'A person is type O. Which statement about their genotype is true?',
          replies: ['Genotype IAi', 'Genotype IAIB', 'Genotype ii, both copies recessive', 'Genotype IBi'],
          right: 2,
          why: 'Type O shows only when neither IA nor IB is present, so both alleles are i. A person with IAi shows type A, because IA covers i.',
        },
      },
      { say: 'Parents’ types limit children’s types. AB × O can make only A or B. O × O can make only O. Two A parents can make A or O, but never B.' },
      {
        solve: {
          title: 'What can this couple have?',
          prompt: 'A parent with blood type AB and a parent with type O have a child. How many of the four blood types, A, B, AB and O, are possible for the child?',
          answer: 2,
          hints: [
            'The AB parent gives IA or IB. The O parent gives only i.',
            'Each child gets one of IA or IB, plus an i. What types are IAi and IBi?',
          ],
          solution: 'The AB parent passes IA or IB. The O parent passes i. So the child is IAi, which is type A, or IBi, which is type B. Two types are possible: A and B.',
          after: 'Two of four. That kind of limit is what you will use to check your tree in lesson 15.',
        },
      },
      { say: 'Scope matters. Aim for three generations and eight to fifteen people. Start with your mother’s side or your father’s side, whichever you can reach.' },
      {
        say: 'Plan the data sheet before you ask anyone. It has one row for each person and the same columns every time, so nothing is forgotten.',
        board: {
          title: 'The data sheet: one row a person',
          lines: [
            'Initials · relation to you · generation (I, II, III)',
            'Blood type, if known · where they know it from',
            'How sure: sure, fairly sure or a guess',
            'Notes: who told you, and the date',
          ],
        },
      },
      { say: 'Consent comes first. Blood type is health information. Ask each person, say what it is for, and say they may skip anything or change their mind.' },
      {
        say: 'Keep their privacy with simple habits. Use initials, keep the file on your own device, and share it only with the people in it.',
        board: {
          title: 'Privacy rules for the project',
          lines: [
            'Ask first, and say what it is for',
            'Record only what a person chooses to tell you',
            'Use initials, and keep the file on your own device',
            'Never post the family tree online',
          ],
        },
      },
      {
        check: {
          ask: 'What is the best way to collect a relative’s blood type for the project?',
          replies: ['Copy it from a medical record you came across', 'Post the tree online and ask for corrections', 'Ask their doctor directly', 'Ask them, say why, and let them skip any question'],
          right: 3,
          why: 'It is their health information, so it is theirs to share. Asking and letting them say no respects that. Records found by chance, a doctor or the internet all skip their consent.',
        },
      },
      { say: 'Types come from a donor card, a patient portal, a birth or hospital record, or a person’s memory. Never ask anyone to take a test for your project.' },
      { say: 'If your family is not an option, use a friend’s family who agrees, or Queen Victoria’s public hemophilia pedigree with Lesson 8’s X-linked rules.' },
      { say: 'Your plan has four parts: the question, the people, how you will ask, and the data sheet. Now write the plan, with your consent words.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write one paragraph of your project plan: whose family and how many people, what you will record, how you will ask permission, and how you will keep the information private.',
          starter: 'I will collect everyone’s blood types.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names the trait: blood type', uses: 'blood type', flags: 'i' },
            { name: 'Plans a three-generation tree', uses: 'three.generation|3.generation|grandparents', flags: 'i' },
            { name: 'Asks permission', uses: 'permission|consent|ask', flags: 'i' },
            { name: 'Keeps it private', uses: 'private|privacy|keep', flags: 'i' },
            { name: 'Protects names', uses: 'initials|code|anonymous', flags: 'i' },
          ],
          hints: [
            'Say whose family, how many people, and that the tree covers three generations back to the grandparents.',
            'Then say how you will ask permission, that people may skip a question, and that you will use initials and keep the page private.',
          ],
          solution: 'My project is a three-generation blood-type pedigree of my mother’s side of the family, about ten people. I will ask each relative for permission, say it is for a class project, and tell them they can skip any question. I will record each blood type, who told me and how sure they are, using initials only. I will keep the page private on my own device. If someone does not know their type or says no, I will leave them blank. I will show the finished tree only to the people in it.',
          review: 'Look for a clear scope, permission asked, a fair record of how sure each type is, initials or codes, and the file kept private.',
          after: 'A clear plan with consent built in. That page is the first thing you will hand in.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you ask permission even for something as harmless as a blood type?',
          look: ['health', 'private', 'their', 'choice', 'consent'],
          model: 'A blood type is health information, and it belongs to the person. They should choose whether to share it, and asking respects that. Trust in a family also depends on it, and a researcher does the same.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'ABO has alleles IA, IB and i; type O is ii and type AB is IAIB, while A and B can be heterozygous.',
      'A couple’s types limit their children’s types, for example AB × O can make only A or B.',
      'A good plan names the people, the data sheet columns, how you will ask and how you will keep it private.',
      'Ask first, record only what is offered, use initials, and never post the tree online.',
    ],
    words: [
      { term: 'ABO blood group', means: 'a blood type system set by the alleles IA, IB and i' },
      { term: 'codominant', means: 'both alleles show in a person who has one of each' },
      { term: 'data sheet', means: 'a table with one row for each person and the same columns each time' },
      { term: 'consent', means: 'a person’s free permission, given after knowing what it is for' },
      { term: 'generation', means: 'one step in a family line, such as grandparents, parents or children' },
    ],
    homework: {
      deed: 'Write your project plan page and your consent words',
      how: '1. Pick the side of the family you can reach and list eight to fifteen people by initials and relation (grandparents, aunts, cousins and so on). 2. Make a data sheet in a spreadsheet or on paper with the columns from the lesson. 3. Write the two or three sentences you will say to ask each person, including that they can skip or say no. 4. Write one line on where you will keep the file, such as a folder on your own device. 5. Save the page as your project plan. If your family is not an option, use a friend’s family who agree, or Queen Victoria’s public pedigree.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bio201-14',
    title: 'Doing it: collect the blood types and draw the tree',
    minutes: 13,
    goals: [
      'Ask, record and note how sure each blood type is',
      'Draw a pedigree with the standard symbols',
      'Work out the genotypes the evidence allows, and no further',
    ],
    steps: [
      {
        say: 'Today is the middle of the project: ask, record and draw. The order is the interviews, then the data sheet, then the tree, then the genotypes.',
        board: {
          title: 'BIO 201 · Lesson 14: Doing it',
          lines: [
            'Ask: a short script, and listen',
            'Record: type, source and how sure',
            'Draw: squares, circles and lines',
            'Fill in: only the genotypes the evidence allows',
          ],
        },
      },
      {
        say: 'Open every conversation the same way. Say who it is for, what you will do with it, and that they can say pass at any time.',
        board: {
          title: 'Your opening script',
          lines: [
            '“I am doing a genetics project on our family.”',
            '“I would like to record blood types. I use initials only.”',
            '“You can skip any question or stop at any time.”',
            '“Do you know your blood type?”',
          ],
        },
      },
      { say: 'A plain no is a good answer. Write down what they say, and where they know it from: a donor card, a portal, a record, or just memory.' },
      { say: 'Memory is a weak source. A donor card is strong, but “I think I am A” is a guess. The How sure column keeps that difference in your data.' },
      {
        say: 'Now draw the tree the way geneticists do. Squares are men, circles are women, and a line joins a couple. Children hang below.',
        board: {
          title: 'Drawing the pedigree',
          lines: [
            'Square = male · circle = female',
            'A horizontal line joins a couple',
            'A line down to a row of symbols: their children',
            'Generations I, II, III from the top; type under each symbol',
          ],
        },
      },
      {
        check: {
          ask: 'In a pedigree, what does a horizontal line joining a square and a circle show?',
          replies: ['They are brother and sister', 'They are a couple who have children together', 'They share a blood type', 'They are both affected'],
          right: 1,
          why: 'A horizontal line joins partners, and a vertical line drops from it to their children. Siblings hang from the same line, side by side.',
        },
      },
      { say: 'Fill in genotypes only as far as the evidence goes. An O is certainly ii, and an AB is certainly IAIB. A and B people could be either.' },
      {
        say: 'The family can settle a doubtful person. If an A parent has an O child, the child gets an i from each parent, so the A parent must be IAi.',
        board: {
          title: 'Deducing a genotype',
          lines: [
            'O child: both parents gave i',
            'So an A parent of an O child is IAi',
            'AB child with an O parent: impossible',
            'No O parent or O child: write A? and wait',
          ],
        },
      },
      {
        check: {
          ask: 'An A parent has an O child. What does that tell you about the A parent?',
          replies: ['The genotype cannot be known', 'Genotype IAIA', 'Genotype ii', 'Genotype IAi'],
          right: 3,
          why: 'The O child is ii and got one i from each parent. So the A parent has an i, plus IA to show type A. That makes the parent IAi.',
        },
      },
      {
        solve: {
          title: 'The next child',
          prompt: 'An A parent and a B parent have an O child, so each parent carries an i. What is the percent chance that their next child is also type O?',
          answer: 25,
          tolerance: 0.5,
          unit: '%',
          accept: ['1/4', '0.25'],
          hints: [
            'Both parents are heterozygous: IAi and IBi. The child is O only if both pass i.',
            'The chance of i from each parent is 1/2. Multiply.',
          ],
          solution: 'The parents are IAi and IBi. Each passes i with chance 1/2, so the chance of ii is 1/2 × 1/2 = 1/4, or 25%.',
          after: 'Twenty-five percent. Each child is a fresh draw, no matter what came before.',
        },
      },
      {
        solve: {
          title: 'A harder pair',
          prompt: 'A woman is type A, and her own mother was type O. Her partner is type AB. What is the percent chance that a child of theirs is type A?',
          answer: 50,
          tolerance: 0.5,
          unit: '%',
          accept: ['1/2', '0.5'],
          hints: [
            'Her mother was ii, so the woman got an i from her. She is type A, so what is her genotype?',
            'She is IAi and he is IAIB. A child is type A if it is IAIA or IAi. Add the two chances.',
          ],
          solution: 'The woman is IAi. Her partner is IAIB. Type A children are IAIA (IA from each: 1/2 × 1/2 = 1/4) and IAi (i from her, IA from him: 1/4). Together 1/2, or 50%.',
          after: 'Half of them. The deduction from her mother is what made the number possible.',
        },
      },
      { say: 'Mark unknowns honestly. Write A? with both genotypes beside it, IAIA or IAi. Never guess a genotype just to make the tree look finished.' },
      { say: 'People love telling family stories. Leave time to listen, and write down names, dates and places, which also help you check what they say.' },
      { say: 'Keep each interview’s notes with the date. If two relatives disagree about someone’s type, write both and ask the person.' },
      { say: 'Do not push. If someone hesitates, thank them and move on. A family trusts you more over years than one blank on a data sheet is worth.' },
      { say: 'If a relative has died, someone may know the type from a record. Mark that second-hand in the Source column, and rate it as fairly sure at most.' },
      {
        note: {
          prompt: 'Write the exact sentence you will use to open each conversation, in your own words.',
          example: 'I am doing a genetics project on our family. May I ask your blood type? You can skip any question.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Open every conversation with who it is for, what you will do, and that people may pass.',
      'Record each type with its source and how sure it is, because memory is a weak source.',
      'Draw squares and circles joined by lines, with generations in Roman numerals and the type under each symbol.',
      'Fill in only the genotypes the evidence allows; an O child makes an A parent IAi, and unknowns stay marked.',
    ],
    words: [
      { term: 'pedigree', means: 'a family tree that shows who has a trait' },
      { term: 'source', means: 'where a piece of information came from' },
      { term: 'heterozygous', means: 'carrying two different alleles of a gene' },
      { term: 'deduce', means: 'work out what must be true from what you know' },
      { term: 'sibling', means: 'a brother or sister' },
    ],
    homework: {
      deed: 'Gather blood types from your relatives and draw the tree',
      how: '1. Using your plan and your opening words, ask at least six people for their blood type, one at a time, and tell each they can skip. 2. Fill in the data sheet: type, source and how sure, with initials only. 3. Draw the three-generation pedigree on paper with squares, circles and lines, and write each type under its symbol. 4. Fill in each genotype you can know for certain, and write A? or B? with the options for the rest. 5. Photograph or save the tree in your private folder. If you could reach fewer than six people, work with what you have, or use Queen Victoria’s pedigree.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bio201-15',
    title: 'Check and improve: audit your pedigree',
    minutes: 14,
    goals: [
      'Test every parent and child against the ABO rules',
      'Handle a pair that breaks the rules with care',
      'Improve the tree with a source column and a risk table',
    ],
    steps: [
      {
        say: 'Scientists check their work before they show it. Today you audit your pedigree: every parent and child, one pair at a time, against the rules.',
        board: {
          title: 'BIO 201 · Lesson 15: Check and improve',
          lines: [
            'Audit: could these parents have made this child?',
            'A failure is a clue, not an accusation',
            'Fix, flag or leave it, and keep a change log',
            'Add a risk table for each couple',
          ],
        },
      },
      { say: 'The audit asks one question for each child: could these two parents have produced this blood type? A table of what is impossible makes it quick.' },
      {
        say: 'Here is the table. Learn these and the audit takes minutes. Each line is a rule from the ABO alleles you already know.',
        board: {
          title: 'What is impossible',
          lines: [
            'O × O: only O children, never A, B or AB',
            'AB × anyone: never an O child',
            'A × A: never B or AB · B × B: never A or AB',
            'An O parent: never an AB child',
          ],
        },
      },
      {
        check: {
          ask: 'Which parent-and-child pairing breaks the ABO rules?',
          replies: ['A and B parents, child O', 'Two A parents, child O', 'Two AB parents, child O', 'B and O parents, child B'],
          right: 2,
          why: 'An AB parent has no i to give, so no child of an AB parent is type O. An A and B couple can make O if both carry i, and a B × O couple can make B.',
        },
      },
      { say: 'Most failures are recording errors: a misremembered type, a swapped symbol, a typo in the sheet. Check the source first, then ask the person again.' },
      { say: 'Very rare exceptions exist. The Bombay phenotype tests as type O but can hide A or B alleles. A lab, not a family tree, settles it.' },
      {
        say: 'A mismatch can touch private family matters. A blood type alone cannot prove who a child’s parents are, and it is not yours to announce.',
        board: {
          title: 'When a pair does not fit',
          lines: [
            'Re-check your own record first',
            'Ask the person again, privately and kindly',
            'If it stays, mark the pair unresolved',
            'Do not announce or guess, and keep it out of what you share',
          ],
        },
      },
      {
        check: {
          ask: 'Two AB parents are recorded with an O child, and you checked your record twice. What is the best next step?',
          replies: ['Tell the family which parent must be wrong', 'Delete the child', 'Mark it unresolved and leave it out of what you share', 'Change the child to AB'],
          right: 2,
          why: 'Mark it as unresolved and keep it quiet. Deleting or editing a record to fit hides the problem, and announcing a guess could hurt people on very weak evidence.',
        },
      },
      { say: 'Run a sample before the whole tree. Pick three parent and child pairs from your own sheet and test them out loud against the table.' },
      {
        lab: {
          title: 'Audit a practice pedigree',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a practice family on the board. We will audit it pair by pair, as you will your own.',
          steps: [
            {
              do: 'Read the first couple',
              see: 'I-1 is type A and I-2 is type B. They have two children: II-1 is type O and II-2 is type AB.',
            },
            {
              do: 'Test the children',
              ask: 'Can an A and B couple have both an O child and an AB child?',
              replies: ['Yes, if the A parent is IAi and the B parent is IBi', 'No, an O child is impossible here', 'No, an AB child is impossible here'],
              right: 0,
              why: 'O needs an i from each parent, so both are heterozygous. Then the AB child gets IA from the A parent and IB from the B parent. Both fit.',
            },
            {
              do: 'Add the next generation',
              see: 'II-1, type O, and his wife, type O, report a child, III-1, who is type A.',
            },
            {
              do: 'Find the problem',
              ask: 'Two O parents have a type A child. What is the most likely explanation?',
              replies: ['A recording mistake, to check first', 'The A allele appeared in the child, certainly', 'Incomplete dominance'],
              right: 0,
              why: 'O × O can only make O, since neither parent has an IA to pass on. A rare exception exists, but an error in a record is far likelier, so check that first.',
            },
            {
              do: 'Mark it',
              see: 'You circle III-1, write “re-check source” beside it and add a line to the change log. You do not erase it, and you do not guess.',
            },
          ],
          record: 'In your own words: why do you flag a failed pair and not erase or change it?',
          after: 'Flag, check and log. Every careful lab keeps a trail like that.',
        },
      },
      {
        solve: {
          title: 'Count the impossible pairs',
          prompt: 'Six couples and children: AB × O with an O child; A × B with an O child; O × O with an A child; A × A with an O child; AB × AB with an O child; B × O with a B child. How many of the six are impossible?',
          answer: 3,
          hints: [
            'Use the table: an AB parent cannot have an O child, and two O parents can only have O.',
            'Impossible: the first, the third and the fifth. Check each of the others can happen if the parents carry i.',
          ],
          solution: 'AB × O with an O child: impossible, since AB has no i. A × B with O: possible (IAi × IBi). O × O with A: impossible. A × A with O: possible. AB × AB with O: impossible. B × O with B: possible. Three are impossible.',
          after: 'Three. In a real tree you would treat each as a prompt to re-check, never as a verdict.',
        },
      },
      { say: 'After the audit, improve the tree. Show the How sure column on the drawing, shade the uncertain people, and fix what you can by asking again.' },
      {
        say: 'Add a risk table. For each couple, list each blood type a child could have and its chance. For IAi × IBi it is a quarter each.',
        board: {
          title: 'A risk table for one couple',
          lines: [
            'Couple: IAi (type A) × IBi (type B)',
            'Child IAIB (type AB): 1/4 · IAi (type A): 1/4',
            'Child IBi (type B): 1/4 · ii (type O): 1/4',
            'Each box is one square of the Punnett square',
          ],
        },
      },
      { say: 'Do the whole audit in order, generation by generation from the top. Parents first, then their children, so an early error is not carried down.' },
      { say: 'Keep a change log: what you changed, the date and why. It shows your work was honest, and it lets someone else repeat the checks.' },
      { say: 'Stop when the tree is consistent or honestly flagged. A tree with two flagged entries is more trustworthy than one with none that nobody checked.' },
      {
        explain: {
          ask: 'In your own words: why is a failed pair a clue to follow up and not a conclusion?',
          look: ['mistake', 'record', 'check', 'rare', 'private'],
          model: 'Most failures come from a mistake in a record or a remembered type, so I check my source and ask again first. A rare exception is possible, and the blood type alone cannot prove more. It is a clue, not a verdict.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Audit every parent and child against the impossible table: O × O makes only O, and AB never has an O child.',
      'Treat a failed pair as a clue: re-check, ask again, and if it stays, mark it unresolved.',
      'Never announce, guess or erase; a blood type alone cannot prove who a child’s parents are.',
      'Improve the tree with a sources column, flags for uncertain people, a risk table and a change log.',
    ],
    words: [
      { term: 'audit', means: 'a systematic check of work against a set of rules' },
      { term: 'unresolved', means: 'marked as not yet explained, rather than guessed or erased' },
      { term: 'change log', means: 'a dated list of what was changed and why' },
      { term: 'risk table', means: 'a list of each possible outcome for a couple’s child and its chance' },
      { term: 'Bombay phenotype', means: 'a rare condition in which a person tests as type O but may carry A or B alleles' },
    ],
    homework: {
      deed: 'Audit your own pedigree and add a risk table',
      how: '1. For every parent and child in your tree, test the pair against the impossible table and tick it off. 2. For any pair that fails, re-check your source, ask the person again if it is kind to, and if it stays, mark it unresolved. Do not delete or change the type to fit. 3. Add the change log: what you checked, what you changed, the date and why. 4. Pick two couples in your tree and make a risk table for each. 5. Save the improved tree. Mismatches stay private: show them to no one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bio201-16',
    title: 'Finish and show: the report, the résumé line, the story',
    minutes: 13,
    goals: [
      'Finish the project as an honest one-page report',
      'Name the project on a résumé and in a portfolio',
      'Tell its story in an interview and plan what to learn next',
    ],
    steps: [
      {
        say: 'You have a checked tree. Today you finish and show it: a one-page report, a résumé line, a thirty-second story, and a plan for what comes next.',
        board: {
          title: 'BIO 201 · Lesson 16: Finish and show',
          lines: [
            'One page that says what you did and what it shows',
            'A résumé line with a number and a result',
            'A short story for an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report has a fixed shape. Anyone should be able to read it in two minutes and see what you asked, what you did and what you found.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and question',
            'Method: who, how many, how you asked, how you checked',
            'The tree and the risk table',
            'What you found, and what it cannot tell you',
          ],
        },
      },
      { say: 'The limits are part of the result. Say the sample is small, many types came from memory, and a blood type is no medical or paternity test.' },
      {
        check: {
          ask: 'Which sentence about your finished project is honest?',
          replies: ['The tree proves who every child’s real parents are', 'My small sample, partly from memory, fit the ABO rules, and I list the limits', 'The tree can tell relatives which diseases they will get', 'The tree is a medical test of the family'],
          right: 1,
          why: 'It claims only what the data can support and names the limits. A blood-type tree cannot prove parentage, predict disease or serve as a test of any kind.',
        },
      },
      { say: 'Share it only with the people in it, and only if they agree. Offer each person a look at their own entry, and remove anything they ask you to remove.' },
      {
        say: 'On a résumé, a project line works like any other: a strong verb, what you did, a number, and the result. Label it a personal project.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Verb: built, drew, checked, analyzed',
            'What: a 3-generation ABO pedigree of 12 relatives',
            'Number: 12 people, 2 errors found',
            'Result: checked every pair and fixed the errors',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: ['Studied genetics in my family', 'Expert in genetic testing of families', 'Did a project about blood types', 'Built a 3-generation ABO pedigree of 12 relatives; checked every pair and fixed 2 errors'],
          right: 3,
          why: 'It has a strong verb, a number and a result, and claims nothing it did not do. “Expert” overreaches, and the others say nothing a reader can check.',
        },
      },
      { say: 'For a portfolio, keep the one page, a photo of the tree with names removed, and a two-line caption. Show it in person or share a private file.' },
      {
        say: 'In an interview, tell it in four beats and keep it near thirty seconds. Say it aloud a few times, so it sounds like you and not like a page.',
        board: {
          title: 'The four beats',
          lines: [
            '1. What I wanted to find out',
            '2. What I did, with a number',
            '3. One problem I hit, and what I did about it',
            '4. What I learned',
          ],
        },
      },
      { say: 'The problem is the best part: how you handled an odd pair shows judgment. Use your own real numbers, even if the audit found no errors.' },
      { say: 'What next? BIO 301 goes into how cells control genes, and BIO 302 brings the population genetics behind carrier rates and breeding.' },
      { say: 'Real careers grow from here. Genetic counseling needs a master’s degree, lab work needs training, and breeding needs genetics and statistics.' },
      { say: 'Be ready for a follow-up. Someone may ask how you knew a type was right. Your How sure column and your change log are the answer.' },
      { say: 'The skills you used travel: careful records, consent, checking against rules and honest limits. They matter in every science and many jobs.' },
      {
        code: {
          title: 'Your résumé line and your story',
          kind: 'write',
          prompt: 'Write your résumé line for the project, then three or four sentences you would say in an interview: what you wanted, what you did, a problem you hit, and what you learned.',
          starter: 'I did a project about blood.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names the pedigree', uses: 'pedigree', flags: 'i' },
            { name: 'Gives a number', uses: '\\d', flags: '' },
            { name: 'Uses a strong verb', uses: 'built|made|drew|designed|created', flags: 'i' },
            { name: 'Says it was checked', uses: 'checked|audited|verified|compared', flags: 'i' },
            { name: 'Does not overclaim', lacks: '\\bexpert\\b|\\bgenius\\b|\\bdiagnosed\\b', flags: 'i' },
          ],
          hints: [
            'Start with the line: a strong verb, the pedigree, how many people, and what the check found.',
            'Then add three or four spoken sentences: what you wanted, what you did, one problem, one thing you learned.',
          ],
          solution: 'Personal project: Built a three-generation ABO blood-type pedigree of 12 relatives, with their permission. Checked every parent and child pair against the inheritance rules, found 2 recording errors and fixed them. In an interview I would say: I wanted to see genetics in my own family. I asked 12 relatives for their blood types, drew the tree and checked each pair against the rules. Two entries broke them, so I re-checked the source. I learned that careful records matter more than neat answers.',
          review: 'Look for a strong verb, a number, honest claims, a real problem and a learning, in plain spoken words.',
          after: 'Honest, specific and short. That is the line and the story, ready to use.',
        },
      },
      {
        note: {
          prompt: 'Write which class you will take next in genetics or biology, and one reason it fits what you want to do.',
          example: 'I will take BIO 302 next, because I want to understand how carrier rates change in a population.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A one-page report gives the question, the method, the tree, the findings and the limits.',
      'A résumé line has a strong verb, what you did, a number and a result, labeled as a personal project.',
      'Tell the story in four beats and include the problem you hit, because that shows judgment.',
      'Share the work only with the people in it, never claim more than the data shows, and plan your next class.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work to show to others' },
      { term: 'résumé', means: 'a one-page summary of your experience and skills' },
      { term: 'limitation', means: 'a reason a result cannot be trusted further than it can' },
      { term: 'personal project', means: 'work you chose and did yourself, outside a job or class' },
      { term: 'overclaim', means: 'saying your work shows more than it does' },
    ],
    homework: {
      deed: 'Finish the one-page report, the résumé line and the story',
      how: '1. Write the one-page report: title and question, method (how many people, how you asked, how you checked), the tree and one risk table, what you found, and the limits. 2. Remove names, keeping initials. 3. Write your résumé line with a verb, a number and a result, and label it a personal project. 4. Say your thirty-second story aloud twice, or record it on your phone and listen back. 5. Offer the report to the people who took part and remove anything they ask. 6. Keep the files together as your project. For more on careers in genetics, see the National Human Genome Research Institute.',
      link: 'https://www.genome.gov/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Two plants are both AaBb, with the genes on different chromosomes. What fraction of their offspring is A_ bb?',
    replies: ['9/16', '1/16', '3/16', '1/4'],
    right: 2,
    why: 'A_ has chance 3/4 and bb has chance 1/4. Multiply: 3/4 × 1/4 = 3/16, the first of the two 3s in 9:3:3:1.',
  },
  {
    ask: 'Two black Labradors (BbEe) have 16 puppies. About how many do you expect to be yellow?',
    replies: ['1', '3', '9', '4'],
    right: 3,
    why: 'Any ee dog is yellow whatever its B gene says. Ee × Ee gives ee a quarter of the time, so about 4 of 16. The ratio is 9 black : 3 chocolate : 4 yellow.',
  },
  {
    ask: 'A carrier mother (XᶜX) and a normal father (XY) have children. What is the chance that a given son is color blind?',
    replies: ['0', '1/4', '1/2', '1'],
    right: 2,
    why: 'A son gets his father’s Y and one of his mother’s Xs, half the time the Xᶜ. So half of the sons are affected. Daughters get the father’s normal X and are never affected.',
  },
  {
    ask: 'In a test cross, 380 and 380 offspring are parental types and 120 and 120 are recombinants. What is the distance between the two genes?',
    replies: ['24 cM', '12 cM', '48 cM', '120 cM'],
    right: 0,
    why: 'Recombinants are 240 of 1,000. 240 ÷ 1,000 × 100 = 24%, which is 24 map units, or 24 cM.',
  },
  {
    ask: 'Genes X, Y and Z are linked. X–Y is 8 cM, Y–Z is 6 cM, and X–Z is 14 cM. What is the order on the chromosome?',
    replies: ['Y, X, Z', 'X, Z, Y', 'Z, X, Y', 'X, Y, Z'],
    right: 3,
    why: 'The largest distance, 14 cM, is between the two outer genes, X and Z. Y is in between: 8 + 6 = 14.',
  },
  {
    ask: 'A trait appears in a pedigree only in males. Affected men have unaffected parents, and the trait comes through their mothers’ fathers. Which pattern fits?',
    replies: ['X-linked recessive', 'Autosomal dominant', 'Autosomal recessive', 'Y-linked'],
    right: 0,
    why: 'Mostly males and passage through carrier mothers is the mark of X-linked recessive. A Y-linked trait would pass from every affected father to all his sons.',
  },
  {
    ask: 'An mRNA reads AUG GAA CCC UUU. A mutation changes the second codon to GAG. What kind of mutation is it?',
    replies: ['Missense', 'Nonsense', 'Silent', 'Frameshift'],
    right: 2,
    why: 'GAA and GAG both name glutamic acid, so the protein is unchanged. Silent mutations are possible because the genetic code has several codons for most amino acids.',
  },
  {
    ask: 'Which mutation is most likely to ruin a protein completely?',
    replies: ['A change of GAA to GAG', 'A deletion of one base early in the gene', 'A deletion of three bases from the middle', 'A change of UCU to UCC'],
    right: 1,
    why: 'One base lost early shifts the reading frame for everything after it. Deleting three bases keeps the frame, and the two codon changes are silent.',
  },
  {
    ask: 'Why do the cells in your liver and your brain make different proteins, if they have the same DNA?',
    replies: ['Each loses the genes it does not need', 'Different genes are switched on in each', 'Their DNA is changed by mutation', 'Their ribosomes carry different codes'],
    right: 1,
    why: 'Transcription factors and epigenetic marks control which genes are expressed in each cell type. All the cells keep the whole genome.',
  },
  {
    ask: 'A PCR starts with 1 copy of the target and runs 10 perfect cycles. How many copies result?',
    replies: ['20', '100', '1,000', '1,024'],
    right: 3,
    why: 'Each cycle doubles the copies, so after 10 cycles there are 2¹⁰ = 1,024. The pattern 2, 4, 8, 16 grows quickly, which is why PCR can work from a trace of DNA.',
  },
  {
    ask: 'You expect 3 purple : 1 yellow and count 70 purple and 30 yellow, 100 in all. What is χ², and does the data fit?',
    replies: ['χ² = 0.33, and it does not fit', 'χ² = 1.33, and it does not fit because it is above 1', 'χ² = 1.33, and it fits because it is under the 3.84 cutoff', 'χ² = 10, and it does not fit'],
    right: 2,
    why: 'Expected counts are 75 and 25. (70 − 75)² ÷ 75 = 0.33 and (30 − 25)² ÷ 25 = 1.00, so χ² = 1.33. With 1 degree of freedom the cutoff is 3.84, so it fits.',
  },
  {
    ask: 'A cross gives offspring in four equal classes: A_B_, A_bb, aaB_ and aabb. Which cross most likely made them?',
    replies: ['A test cross of a double heterozygote with a double recessive', 'Two double heterozygotes crossed together', 'A homozygous dominant plant crossed with a homozygous recessive one', 'A plant heterozygous for A only, crossed with a double recessive'],
    right: 0,
    why: 'A double heterozygote makes four equal gametes, and a double recessive adds nothing, so four equal classes appear. Two heterozygotes would give 9:3:3:1, and the last two crosses give fewer classes.',
  },
  {
    ask: 'In a three-point test cross the parental classes are PQR and pqr, and the two rarest classes are PqR and pQr. Which gene lies in the middle?',
    replies: ['P', 'Q', 'R', 'The data cannot tell'],
    right: 1,
    why: 'The rarest classes are the double crossovers. PqR differs from the parental PQR only at Q, so Q is the middle gene. A double crossover changes only the middle gene.',
  },
  {
    ask: 'In 1,000 offspring of a three-point cross, 70 single crossovers fall between genes X and Y, and there are 10 double crossovers. How far apart are X and Y?',
    replies: ['7 cM', '70 cM', '80 cM', '8 cM'],
    right: 3,
    why: 'Every offspring in which X and Y are separated counts, doubles included: 70 + 10 = 80 of 1,000, which is 8%, or 8 cM. Leaving out the doubles gives 7, the usual slip.',
  },
  {
    ask: 'A woman’s brother has a recessive condition, her parents are unaffected, and she is unaffected. Her partner’s group has a carrier rate of 1 in 100. What is the chance their child is affected?',
    replies: ['1 in 400', '1 in 600', '1 in 800', '1 in 1,200'],
    right: 1,
    why: 'She is a carrier with chance 2/3, because her own look rules out aa. 2/3 × 1/100 × 1/4 = 2/1,200 = 1/600. Using 1/2 for her gives 1 in 800.',
  },
  {
    ask: 'A counselor tells a couple their child has a 1 in 150 chance of a recessive condition. Which closing words fit non-directive counseling?',
    replies: ['You should not take that risk.', 'Your child will be fine.', 'That is the risk, a test could tell you more, and the decision is yours.', 'I will tell your employer so they can plan.'],
    right: 2,
    why: 'It gives the number, names an option and leaves the choice with the family. Telling them what to do, promising a certainty or sharing their information breaks the rules of the work.',
  },
  {
    ask: 'On a PCR gel, the no-template control lane shows a band the same size as the target. What does it mean?',
    replies: ['The run is contaminated, so its results cannot be trusted', 'The reaction worked perfectly', 'Every sample is homozygous', 'The gel ran for too long'],
    right: 0,
    why: 'The no-template tube held water in place of DNA, so a band means stray DNA got in. Every other lane may carry that stray DNA, so the run is repeated after cleaning up.',
  },
  {
    ask: 'A wild plant is crossed with an elite crop, and the F1 is backcrossed to the crop three times. About how much of the genome is still from the wild plant?',
    replies: ['25%', '12.5%', '50%', '6.25%'],
    right: 3,
    why: 'The F1 is 50% wild, and each backcross halves the share: 25%, 12.5%, then 6.25% after the third backcross.',
  },
  {
    ask: 'A variant raises a condition’s lifetime risk from 2 percent to 4 percent. Which statement is correct?',
    replies: ['The risk rose by 200 percentage points', 'The risk doubled, which is 2 more people in every 100', 'The risk rose by 4 percentage points', 'The risk is now 100 percent'],
    right: 1,
    why: 'Relative risk doubled, but the absolute rise is 2 percentage points, from 2 in 100 to 4 in 100. Quoting only the doubling can make a small change sound large.',
  },
  {
    ask: 'In a family blood-type pedigree, two AB parents are recorded with a type O child. What is the best next step?',
    replies: ['Announce who the real parents must be', 'Delete the child from the tree', 'Re-check the record with the people involved, and mark it unresolved if it stays', 'Change the child to AB so it fits'],
    right: 2,
    why: 'An AB parent cannot have an O child, so a record is probably wrong. Re-check kindly, and if it stays, mark it unresolved. Announcing, deleting or editing hides the problem or harms people.',
  },
];
