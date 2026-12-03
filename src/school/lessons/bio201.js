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
];
