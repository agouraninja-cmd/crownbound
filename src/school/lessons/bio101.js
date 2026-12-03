// BIO 101 — Biology I: Cells & Genes. Professor Wendell Pickersgill, the Fern Room
// (the Hall of Natural Sciences). The cell and its parts, how cells get energy,
// how they divide and how DNA becomes protein, and Mendel's rules of
// inheritance. Its stations: 0 the demonstration table (strawberry DNA),
// 1 the microscopes (Lucia: onion skin and cheek cells), 2 the glasshouse door
// (Hassan: pondweed in the light, and his pea seedlings). The shape of a lesson
// is in ./index.js. BIO 201 takes inheritance further (dihybrids, linkage, sex
// linkage); BIO 102 takes up evolution and ecosystems.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio101-1',
    title: 'The cell: structure and function',
    minutes: 13,
    goals: [
      'Name the main parts of a cell and say what each one does',
      'Tell a plant cell, an animal cell and a bacterium apart',
      'Work out the real size of a cell from what you see in the microscope',
    ],
    steps: [
      {
        say: "Welcome to the Fern Room. I'm Professor Pickersgill. Every term I ask a student to name one living thing they have never noticed. Keep one in mind.",
        board: {
          title: 'BIO 101 · Lesson 1: The cell',
          lines: [
            'Every living thing is made of cells',
            'Parts of a cell, and the job of each',
            'Plant, animal and bacterial cells compared',
            'At the microscopes: onion skin and cheek cells',
          ],
        },
      },
      { say: 'In 1665 Robert Hooke looked at a thin slice of cork under a microscope. He saw rows of little boxes and called them cells, like a monk’s rooms.' },
      {
        say: 'Two centuries of looking later, biologists agreed on one idea that holds up to this day. We call it cell theory.',
        board: {
          title: 'Cell theory',
          lines: [
            '1. All living things are made of one or more cells',
            '2. The cell is the basic unit of life',
            '3. All cells come from earlier cells',
            'Size: most cells are 1 to 100 µm (1 mm = 1,000 µm)',
          ],
        },
      },
      { say: 'The third point matters. No cell appears from nothing. Every cell in your body descends from the one fertilized egg you began as.' },
      {
        say: 'There are two basic kinds of cell. Bacteria are prokaryotes, with no nucleus. Plants, animals, fungi and protists are eukaryotes, with a nucleus.',
        board: {
          title: 'Two kinds of cell',
          lines: [
            'Prokaryote: no nucleus; DNA loose in the cell (bacteria)',
            'Prokaryotes: about 1–5 µm, no membrane-bound organelles',
            'Eukaryote: DNA inside a nucleus (you, a fern, yeast)',
            'Eukaryotes: usually 10–100 µm, with organelles',
          ],
        },
      },
      {
        check: {
          ask: 'A cell has a cell wall, no nucleus, and a ring of DNA floating free in its cytoplasm. What is it most likely?',
          replies: ['A bacterium', 'A plant cell', 'A human cell', 'A yeast cell'],
          right: 0,
          why: 'No nucleus means prokaryote, and the prokaryotes are the bacteria and archaea. Plant and yeast cells have walls too, but they keep their DNA in a nucleus.',
        },
      },
      { say: 'A eukaryotic cell is like a workshop with rooms. The rooms are organelles, little compartments that each do one job.' },
      {
        say: 'Look at the cell models on the shelf. Here are the parts you must know.',
        board: {
          title: 'Organelles and their jobs',
          lines: [
            'Nucleus: holds the DNA, controls the cell',
            'Ribosome: builds proteins (also in bacteria)',
            'Mitochondrion: releases energy from food as ATP',
            'ER and Golgi: fold, sort and ship proteins',
            'Chloroplast (plants, algae): captures light for sugar',
          ],
        },
      },
      {
        say: 'Plant cells add three more. A stiff cell wall, a big central vacuole full of water that keeps the cell firm, and the chloroplasts.',
      },
      { say: 'An animal cell has none of those three. Without a wall it can change shape, and that is how your white blood cells squeeze through tissue.' },
      { say: 'Lysosomes, in animal cells, are the recycling bins. They hold enzymes that break down worn-out parts and anything the cell swallows.' },
      {
        say: 'Around every cell is a thin membrane. It is a double layer of fat-like molecules that lets some things in and keeps other things out.',
        board: {
          title: 'The membrane',
          lines: [
            'Phospholipid bilayer: a double sheet of fat-like molecules',
            'Selectively permeable: it lets some things through',
            'Diffusion: molecules drift from crowded to less crowded',
            'Osmosis: water diffusing across a membrane',
          ],
        },
      },
      {
        check: {
          ask: 'Which organelle would you expect to find in the greatest number in a heart muscle cell, which works nonstop?',
          replies: ['Chloroplasts', 'Mitochondria', 'Cell wall', 'Central vacuoles'],
          right: 1,
          why: 'Heart muscle needs a constant supply of ATP, and mitochondria make it. An animal cell has no chloroplasts, no cell wall and no big central vacuole.',
        },
      },
      {
        lab: {
          title: 'Onion skin and cheek cells',
          at: 1,
          intro: 'Come over to the microscopes. Lucia has two slides ready, onion skin and a cheek scrape. We start on the lowest power.',
          steps: [
            {
              do: 'Find the onion skin on low power',
              see: 'A thin, clear layer. It is covered in a neat brick pattern: long rectangular cells with sharp, dark edges, packed together with no gaps.',
            },
            {
              do: 'Add a drop of iodine and look again',
              see: 'Each cell now has a small, round, brownish dot near its edge. That is the nucleus, which the iodine has stained.',
            },
            {
              do: 'Look for chloroplasts',
              ask: 'The onion cells show no green. Why not?',
              replies: ['The bulb grows underground, in the dark', 'Onions are not plants', 'Chloroplasts are too small to see at all'],
              right: 0,
              why: 'An onion bulb grows underground, where there is no light, so its cells never make chloroplasts. The leaves above ground do.',
            },
            {
              do: 'Swap in the cheek cell slide',
              see: 'Blue-stained cells scattered about, flat and irregular, with no tidy pattern. Each has one dark blue nucleus in the middle.',
            },
            {
              do: 'Compare the two slides',
              ask: 'What does the cheek cell lack that the onion cell has?',
              replies: ['A nucleus', 'A cell wall', 'A cell membrane'],
              right: 1,
              why: 'Animal cells have no wall, which is why the cheek cells are floppy and irregular while the onion cells are boxy. Both have a nucleus and a membrane.',
            },
          ],
          record: 'In your own words: how could you tell an onion cell from a cheek cell just by looking?',
          after: 'Those two slides are the oldest trick in biology teaching, and they show the difference between plant and animal cells better than any picture.',
        },
      },
      {
        say: 'To know how big a cell really is, use the field of view. That is the width of the circle you see through the eyepiece.',
        board: {
          title: 'Size under the microscope',
          lines: [
            'Total magnification = eyepiece × objective',
            'Example: 10 × 40 = 400 ×',
            'Cell size = field of view ÷ number of cells across it',
            '1 mm = 1,000 micrometers (µm)',
          ],
        },
      },
      {
        solve: {
          title: 'How long is an onion cell?',
          prompt: 'At 100× total magnification the field of view is 2.0 mm across. Five onion cells fit end to end across it. How long is one cell, in micrometers?',
          answer: 400,
          tolerance: 1,
          unit: 'µm',
          accept: ['400 micrometers', '0.4 mm'],
          hints: [
            'First turn the field of view into micrometers. 1 mm is 1,000 µm.',
            '2.0 mm is 2,000 µm. Five cells fill it, so divide 2,000 by 5.',
          ],
          solution: '2.0 mm = 2,000 µm. Five cells span it, so one cell is 2,000 ÷ 5 = 400 µm, which is 0.4 mm. Onion cells are unusually big; a cheek cell is far smaller, around 50 µm.',
          after: 'Four tenths of a millimeter. You could just see one with your own eye if you knew where to look.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a plant cell different from an animal cell, and why does each difference matter to the plant?',
          look: ['wall', 'chloroplast', 'vacuole', 'photosynthesis', 'rigid'],
          model: 'A plant cell has a stiff cell wall and a large water vacuole, which keep the plant upright, and chloroplasts, which capture light to make sugar. An animal cell has none of these, so it can move and change shape but must eat to get its energy.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'All living things are made of cells, and every cell comes from an earlier cell.',
      'Prokaryotes (bacteria) have no nucleus; eukaryotes keep their DNA in one and have organelles.',
      'Nucleus controls, ribosomes build proteins, mitochondria release ATP, chloroplasts capture light.',
      'Plant cells add a wall, a big vacuole and chloroplasts. Cell size is field of view ÷ cells across.',
    ],
    words: [
      { term: 'cell', means: 'the smallest unit of life that can live and reproduce by itself' },
      { term: 'prokaryote', means: 'a cell with no nucleus, such as a bacterium' },
      { term: 'eukaryote', means: 'a cell whose DNA is inside a nucleus, with organelles' },
      { term: 'organelle', means: 'a compartment inside a cell with its own job' },
      { term: 'mitochondrion', means: 'the organelle that releases energy from food as ATP' },
      { term: 'chloroplast', means: 'the organelle in plant cells where photosynthesis happens' },
      { term: 'membrane', means: 'the thin double layer around a cell that controls what passes' },
      { term: 'osmosis', means: 'the movement of water across a membrane' },
    ],
    homework: {
      deed: 'Draw a plant cell and an animal cell from memory, then check',
      how: 'On a sheet of paper draw one animal cell and one plant cell, large, with no notes. Label every organelle you can and write its job in four words or fewer. Then open your notes from this lesson and correct what you missed in a different color. Count how many you got right unaided.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio101-2',
    title: 'Energy: photosynthesis and respiration',
    minutes: 13,
    goals: [
      'Write and read the equations for photosynthesis and cellular respiration',
      'Say where each process happens in the cell and what it makes',
      'Predict how light, dark and oxygen change what a cell does',
    ],
    steps: [
      {
        say: 'Today: where the energy comes from. Nearly all life on Earth runs on sunlight that a plant caught, and cells everywhere cash it in the same way.',
        board: {
          title: 'BIO 101 · Lesson 2: Energy',
          lines: [
            'Photosynthesis: light → sugar',
            'Cellular respiration: sugar → ATP',
            'ATP: the cell’s everyday energy currency',
            'At the glasshouse door: pondweed in the light',
          ],
        },
      },
      { say: 'First the currency. A cell cannot spend sugar directly. It turns it into a small molecule called ATP, and ATP is what powers work.' },
      { say: 'Think of sugar as a savings account and ATP as cash. Cells recycle ATP so fast that you turn over about your own body weight of it daily.' },
      { say: 'Two machines then. One builds sugar by capturing light. The other releases the sugar’s energy as ATP. They sit in different organelles.' },
      {
        say: 'Photosynthesis happens in the chloroplast. A plant takes in carbon dioxide and water, uses light, and builds sugar. Oxygen is the byproduct.',
        board: {
          title: 'Photosynthesis',
          lines: [
            '6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂',
            'Light reactions: light splits water, stores energy, frees O₂',
            'Calvin cycle: uses that stored energy to build sugar from CO₂',
            'Chlorophyll absorbs red and blue light, reflects green',
          ],
        },
      },
      { say: 'Here is a fact that surprises people. The oxygen released comes from the water, not from the carbon dioxide. Light splits the water.' },
      { say: 'The sugar is built from the carbon in CO₂. A tree is mostly carbon from the air, put together with water and light.' },
      {
        check: {
          ask: 'A plant takes up carbon dioxide and water in the light. What leaves the plant?',
          replies: ['Oxygen, which was released by splitting water', 'Carbon dioxide, which it did not need', 'Nitrogen, which came from the water', 'Glucose, as waste'],
          right: 0,
          why: 'Oxygen is the byproduct of photosynthesis, and it comes from water. The glucose stays in the plant as fuel and as building material.',
        },
      },
      {
        say: 'Respiration is the reverse. The cell takes sugar and oxygen and releases the energy, as ATP, with carbon dioxide and water left over.',
        board: {
          title: 'Cellular respiration',
          lines: [
            'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP',
            'Glycolysis: in the cytoplasm; 2 ATP; needs no oxygen',
            'Krebs cycle: in the mitochondrion; CO₂ released',
            'Electron transport: oxygen takes the last electrons',
            'About 30 ATP from one glucose with oxygen',
          ],
        },
      },
      { say: 'Notice the two equations are mirror images. What one makes, the other uses. Between them, carbon and oxygen go around a loop.' },
      { say: 'Plants do both. They photosynthesize in the light and respire all the time, because every cell in a root needs ATP too.' },
      {
        lab: {
          title: 'Pondweed in the light',
          at: 2,
          intro: 'Come over to the glasshouse door. Hassan has a sprig of pondweed in a tank under a lamp. Let us see photosynthesis happen.',
          steps: [
            {
              do: 'Watch the sprig under the lamp',
              see: 'Tiny bubbles stream steadily from the cut end of the stem. Hassan counts about 20 in a minute, using a slow stopwatch.',
            },
            {
              do: 'Identify the gas',
              ask: 'What are the bubbles mostly made of?',
              replies: ['Oxygen from the light reactions', 'Carbon dioxide from respiration', 'Nitrogen from the water'],
              right: 0,
              why: 'In bright light photosynthesis makes more oxygen than the plant uses, and the extra bubbles out. Hassan can show it relights a glowing splint.',
            },
            {
              do: 'Move the lamp twice as far away',
              see: 'The bubbles slow right down, to a few a minute. Less light means the light reactions have less to work with.',
            },
            {
              do: 'Drape the tank in dark cloth',
              ask: 'The bubbles stop. Has the pondweed stopped using gas altogether?',
              replies: ['Yes, it stopped all processes in the dark', 'No, it still respires, using oxygen and giving off carbon dioxide', 'No, it keeps making oxygen but dissolved'],
              right: 1,
              why: 'Respiration runs day and night, taking in oxygen and releasing CO₂. Photosynthesis needs light, so in the dark only respiration is left.',
            },
          ],
          record: 'In your own words: why did the bubbles slow when the light dimmed and stop in the dark?',
          after: 'That counting-bubbles experiment is a classic. Real researchers measure photosynthesis with the same idea and better instruments.',
        },
      },
      {
        check: {
          ask: 'A friend says, "Plants make their own sugar, so they never need to respire." What is wrong with that?',
          replies: ['Nothing, plants only photosynthesize', 'Plants need oxygen only for photosynthesis', 'Plants respire too, because cells need ATP, not sugar itself', 'Only plant leaves respire'],
          right: 2,
          why: 'Sugar is stored fuel. Every cell, including roots and seeds, must turn it into ATP through respiration. Photosynthesis only makes the sugar.',
        },
      },
      {
        say: 'And when there is no oxygen? Cells fall back on fermentation. It makes just 2 ATP per glucose, but it keeps going.',
        board: {
          title: 'Fermentation (no oxygen)',
          lines: [
            'Glycolysis still gives 2 ATP; most of the sugar’s energy is left',
            'Muscle cells: pyruvate becomes lactate (sprinting)',
            'Yeast: becomes ethanol + CO₂ (bread, beer)',
            'Far less ATP than respiration with oxygen',
          ],
        },
      },
      { say: 'When yeast ferments bread dough, the carbon dioxide makes the holes. Most of the alcohol bakes out in the oven.' },
      { say: 'Your muscles do the same in a hard sprint. The lactate that builds up is a fuel your body can reuse afterward. It is not a poison.' },
      {
        solve: {
          title: 'Oxygen from a leaf',
          prompt: 'Photosynthesis follows `6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂`. A leaf makes 0.50 mol of glucose. How many moles of O₂ does it release?',
          answer: 3,
          tolerance: 0.01,
          unit: 'mol',
          hints: [
            'Read the ratio off the equation: how many O₂ for each glucose?',
            'It is 6 O₂ for 1 glucose, so multiply 0.50 by 6.',
          ],
          solution: 'The equation makes 6 mol O₂ for every 1 mol glucose. So 0.50 mol glucose gives 0.50 × 6 = 3.0 mol of oxygen.',
          after: 'Three moles of oxygen, which is about 96 grams. A small thing for a leaf, but it adds up over a forest.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how are photosynthesis and respiration two halves of one loop?',
          example: 'Photosynthesis uses CO₂, water and light to make sugar and O₂. Respiration uses that sugar and O₂ to make ATP, giving CO₂ and water back.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Photosynthesis in chloroplasts: CO₂ + water + light make glucose and oxygen, and the oxygen comes from water.',
      'Respiration in mitochondria: glucose + oxygen make CO₂, water and about 30 ATP.',
      'Plants do both. Photosynthesis makes the sugar; respiration, in every cell, spends it as ATP.',
      'Without oxygen, cells ferment: 2 ATP per glucose, with lactate in muscle or ethanol and CO₂ in yeast.',
    ],
    words: [
      { term: 'ATP', means: 'the small molecule cells use as everyday energy' },
      { term: 'photosynthesis', means: 'making sugar from carbon dioxide and water using light' },
      { term: 'chlorophyll', means: 'the green pigment that absorbs light in chloroplasts' },
      { term: 'cellular respiration', means: 'releasing energy from sugar as ATP, usually using oxygen' },
      { term: 'glycolysis', means: 'splitting glucose in the cytoplasm for a little ATP' },
      { term: 'fermentation', means: 'making ATP from sugar without oxygen' },
    ],
    homework: {
      deed: 'Trace one meal back to photosynthesis',
      how: 'Pick one meal you will eat today. On paper, write each ingredient and trace it back until you reach a plant, alga or bacterium that captured light. For example, a chicken ate grain, and the grain photosynthesized. Then take a ten-minute walk and list five organisms that photosynthesize and one that does not.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio101-3',
    title: 'Cell division, DNA and the central dogma',
    minutes: 14,
    goals: [
      'Describe the cell cycle, mitosis and meiosis and what each produces',
      'Explain how DNA is built and copied',
      'Turn a DNA sequence into mRNA and read the codons',
    ],
    steps: [
      {
        say: 'You started as one cell. You are now tens of trillions. Today: how cells divide, and how the instructions inside them are copied and used.',
        board: {
          title: 'BIO 101 · Lesson 3: Division and DNA',
          lines: [
            'The cell cycle and mitosis',
            'Meiosis: making egg and sperm',
            'DNA: structure, and how it is copied',
            'DNA → RNA → protein',
          ],
        },
      },
      {
        say: 'A cell spends most of its life in interphase, growing and copying its DNA. Then it divides. Cells divide to grow, to repair and to reproduce.',
        board: {
          title: 'The cell cycle',
          lines: [
            'Interphase: G1 (grow), S (copy DNA), G2 (prepare)',
            'Mitosis: the nucleus divides',
            'Cytokinesis: the cell pinches in two',
            'Result: two identical cells',
          ],
        },
      },
      { say: 'In S phase every chromosome is copied. Each one then is two identical sister chromatids, joined at the middle by a centromere.' },
      {
        say: 'Mitosis has four stages. You can remember them as PMAT.',
        board: {
          title: 'Mitosis: PMAT',
          lines: [
            'Prophase: chromosomes coil up and become visible',
            'Metaphase: they line up along the middle',
            'Anaphase: sister chromatids pulled apart to opposite ends',
            'Telophase: two nuclei form; cell splits',
            'Human body cell: 46 → 46 chromosomes',
          ],
        },
      },
      {
        check: {
          ask: 'A human skin cell with 46 chromosomes divides by mitosis. What do the two daughter cells have?',
          replies: ['23 chromosomes each, different from each other', '46 chromosomes each, identical to the parent', '92 chromosomes each', '46 in one and none in the other'],
          right: 1,
          why: 'Mitosis makes two genetically identical copies, so each daughter cell has all 46. Halving to 23 is what meiosis does.',
        },
      },
      {
        say: 'Meiosis is the special division that makes eggs and sperm. It halves the number of chromosomes, so fertilization brings it back to 46.',
      },
      { say: 'It is two divisions in a row, one cell into four. Each ends with 23 chromosomes. Egg plus sperm is 23 plus 23, a zygote with 46.' },
      { say: 'Because of crossing over and the shuffling of chromosomes, no two of the four cells are alike. That is why siblings differ.' },
      {
        say: 'Now the instructions themselves. DNA is a double helix. In 1953 Watson and Crick built the model, using X-ray images from Rosalind Franklin’s lab.',
        board: {
          title: 'DNA',
          lines: [
            'Two strands twisted into a double helix',
            'Backbone: sugar and phosphate',
            'Four bases: A, T, C, G',
            'Pairing rule: A with T, C with G',
            'The order of bases is the genetic code',
          ],
        },
      },
      { say: 'The pairing rule is how DNA is copied. Each strand holds the information needed to rebuild the other, like a photograph and its negative.' },
      { say: 'To copy it, enzymes unzip the helix and DNA polymerase builds a new partner for each old strand. Each new helix is half old, half new.' },
      {
        lab: {
          title: 'Pulling DNA from a strawberry',
          at: 0,
          intro: 'Come to the demonstration table. We are going to pull DNA out of a strawberry, and you will see it with your own eyes.',
          steps: [
            {
              do: 'Mash the strawberry in a bag with water, soap and salt',
              ask: 'Why add the soap?',
              replies: ['It dissolves the cell and nuclear membranes', 'It makes the DNA glow', 'It kills the DNA so it will not spoil'],
              right: 0,
              why: 'Membranes are made of fat-like molecules, and soap dissolves fats. That opens the cells and nuclei, so the DNA spills out. Salt helps the DNA clump later.',
            },
            {
              do: 'Strain the pink mush through a filter',
              see: 'A pink liquid drips through. The cell walls and the bits of fruit stay in the filter. The DNA is in the liquid, too fine to see.',
            },
            {
              do: 'Pour ice-cold alcohol slowly down the side',
              see: 'A clear layer of alcohol floats on top. Where the two layers meet, a white cloud forms and starts to fall apart into strands.',
            },
            {
              do: 'Lift the strands out with a stick',
              ask: 'Why does the DNA come out as a white clump in the alcohol?',
              replies: ['DNA does not dissolve in alcohol, so it clumps', 'Alcohol turns DNA into protein', 'The DNA is burned by the alcohol'],
              right: 0,
              why: 'DNA dissolves in water but not in cold alcohol. Added to alcohol it comes out of solution as a stringy white solid. It is not burned or changed.',
            },
          ],
          record: 'In your own words: what are you looking at when you see those white strands?',
          after: 'Strawberries are a good choice because they have eight copies of each chromosome, so a lot of DNA. You just held a lot of genetic code.',
        },
      },
      {
        say: 'A gene is a stretch of DNA that holds the instructions for one protein. The cell uses it in two steps. This is the central dogma.',
        board: {
          title: 'The central dogma',
          lines: [
            'DNA → RNA → protein',
            'Transcription: DNA is copied into messenger RNA (mRNA)',
            'Translation: a ribosome reads the mRNA and builds protein',
            'RNA uses U in place of T: A pairs with U',
          ],
        },
      },
      {
        say: 'The ribosome reads mRNA three letters at a time. Each triplet is a codon and names one amino acid. Proteins are chains of amino acids.',
        board: {
          title: 'Reading codons',
          lines: [
            'AUG: start, and the amino acid methionine (Met)',
            'CCU: proline (Pro) · GGA: glycine (Gly)',
            'UAA, UAG, UGA: stop. They name no amino acid',
            '61 codons name just 20 amino acids, so most have several',
          ],
        },
      },
      {
        solve: {
          title: 'Write the mRNA',
          prompt: 'A gene’s template strand reads `3′-TAC GGA CCT-5′`. RNA polymerase reads it and builds mRNA complementary to it. Write the mRNA, 5′ to 3′, as nine letters.',
          answer: 'AUGCCUGGA',
          accept: ['AUG CCU GGA', '5′-AUGCCUGGA-3′', "5'-AUGCCUGGA-3'", "5'-AUG CCU GGA-3'"],
          hints: [
            'Pair each template base with its partner. A pairs with U in RNA, not T. Start with T (first letter) → A.',
            'T A C pairs to A U G. G G A pairs to C C U. C C T pairs to G G A.',
          ],
          solution: 'Pair base by base: T→A, A→U, C→G gives AUG; G→C, G→C, A→U gives CCU; C→G, C→G, T→A gives GGA. The mRNA is 5′-AUG CCU GGA-3′, which reads Met, Pro, Gly.',
          after: 'Start, proline, glycine. A three-amino-acid protein. Real ones run from tens to thousands.',
        },
      },
      {
        check: {
          ask: 'An mRNA reads AUG GGC AAA UUU UAA. How many amino acids are in the protein it makes?',
          replies: ['5', '3', '4', '15'],
          right: 2,
          why: 'The codons are Met, Gly, Lys, Phe, then UAA, which is a stop codon. Stop names no amino acid, so the protein has 4.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does the pairing rule let a cell copy its DNA exactly?',
          look: ['strand', 'pair', 'template', 'A', 'copy'],
          model: 'A always pairs with T and C with G, so each old strand fixes exactly what its new partner must be. The helix unzips, and each strand is used as a pattern to build its missing half.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Mitosis makes two identical body cells (PMAT); meiosis makes four different cells with half the chromosomes.',
      'DNA is a double helix of A–T and C–G pairs; each strand is the pattern for the other.',
      'Copying DNA is semi-conservative: each new helix keeps one old strand and one new.',
      'DNA → mRNA by transcription (A pairs with U), then mRNA → protein by translation, three letters at a time.',
    ],
    words: [
      { term: 'mitosis', means: 'cell division that makes two genetically identical cells' },
      { term: 'meiosis', means: 'cell division that makes four cells with half the chromosomes' },
      { term: 'chromosome', means: 'a long molecule of DNA with its proteins' },
      { term: 'base', means: 'one of A, T, C or G, the letters of DNA' },
      { term: 'transcription', means: 'copying a gene from DNA into mRNA' },
      { term: 'translation', means: 'building a protein by reading mRNA codons' },
      { term: 'codon', means: 'three bases in mRNA that name one amino acid or a stop' },
    ],
    homework: {
      deed: 'Extract DNA from a strawberry at home',
      how: 'You need a strawberry, a zip bag, a teaspoon of dish soap, a pinch of salt, half a cup of water, a coffee filter and a small glass of rubbing alcohol (91% if you can get it) chilled in the freezer. Mash the berry with the soap, salt and water, strain it, and slowly pour the cold alcohol down the side of a glass of the liquid. Pull out the white strands with a toothpick. Take a photo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio101-4',
    title: 'Inheritance: Mendel and beyond',
    minutes: 13,
    goals: [
      'Use genotype, phenotype, dominant and recessive correctly',
      'Predict the offspring of a cross with a Punnett square',
      'Recognize incomplete dominance and codominance',
    ],
    steps: [
      {
        say: 'Why do you look like your parents, but not exactly? A monk with a garden of peas worked out the first answer. Today we do what he did.',
        board: {
          title: 'BIO 101 · Lesson 4: Inheritance',
          lines: [
            'Mendel, peas and the first rules',
            'Alleles, genotype and phenotype',
            'The Punnett square',
            'When dominance is not complete',
          ],
        },
      },
      { say: 'In the 1860s Gregor Mendel, an Augustinian friar, grew thousands of pea plants and counted them. Nobody understood DNA yet, but his counts held up.' },
      { say: 'He crossed tall plants with dwarf plants. Every child was tall. Then he crossed those children together. A quarter of the grandchildren were dwarf.' },
      {
        say: 'His explanation: each trait is controlled by two copies of a factor, one from each parent. We now call a version of a gene an allele.',
        board: {
          title: 'The words',
          lines: [
            'Gene: a stretch of DNA; allele: one version of it',
            'Dominant (T): shows when present. Recessive (t): hidden',
            'Genotype: the alleles (TT, Tt, tt)',
            'Phenotype: the visible trait (tall, dwarf)',
            'Homozygous TT or tt; heterozygous Tt',
          ],
        },
      },
      { say: 'Be careful with dominant. It does not mean common or stronger. It means the allele shows when only one copy is present.' },
      {
        check: {
          ask: 'A pea plant is tall, so its genotype is TT or Tt. What can you tell about its alleles just by looking at it?',
          replies: ['Nothing more: you cannot tell TT from Tt by sight', 'It must be TT, since it is tall', 'It must be Tt, since it came from two plants', 'It has two different phenotypes'],
          right: 0,
          why: 'Phenotype is what you see, and both TT and Tt look tall. The two genotypes can only be told apart by crossing the plant and counting its offspring.',
        },
      },
      {
        say: 'Mendel’s first law is segregation. The two alleles separate when eggs or sperm are made, and each gamete gets one. Meiosis is why.',
        board: {
          title: 'Punnett square: Tt × Tt',
          lines: [
            '        T      t',
            '  T    TT     Tt',
            '  t    Tt     tt',
            'Genotypes 1 TT : 2 Tt : 1 tt',
            'Phenotypes 3 tall : 1 dwarf',
          ],
        },
      },
      { say: 'Write one parent’s gametes across the top and the other down the side. Each box is one equally likely combination of egg and sperm.' },
      { say: 'Chance is the point. A Punnett square gives probabilities, not promises. Four children from Tt × Tt might all be tall.' },
      {
        lab: {
          title: 'Mendel’s peas in the glasshouse',
          at: 2,
          intro: 'Come over to the glasshouse door. Hassan has trays of pea seedlings from a Mendel-style cross. Count them with me.',
          steps: [
            {
              do: 'Look at the two parent trays',
              see: 'One tray is all tall plants, the other all dwarf. Both are true-breeding: every seed they ever grew gave the same height.',
            },
            {
              do: 'Look at the next tray, their children',
              see: 'Every plant in the F1 tray is tall. The dwarf trait has vanished, at least from sight.',
            },
            {
              do: 'Think about where the dwarf trait went',
              ask: 'What explains the all-tall F1 tray?',
              replies: ['The dwarf allele is still there, hidden by the dominant tall allele', 'The dwarf allele was destroyed', 'The plants all mutated'],
              right: 0,
              why: 'Every F1 plant is Tt. It got T from the tall parent and t from the dwarf one. The t allele is intact but masked.',
            },
            {
              do: 'Count the F2 tray, the grandchildren',
              see: 'Hassan counts 30 tall plants and 10 dwarf ones. Dwarf has come back, in about one plant in four.',
            },
            {
              do: 'Plan a test cross',
              ask: 'To learn whether a tall F2 plant is TT or Tt, cross it with a dwarf. If it is Tt, what do you expect?',
              replies: ['All tall', 'About half tall and half dwarf', 'All dwarf'],
              right: 1,
              why: 'Tt × tt gives half Tt (tall) and half tt (dwarf). If the plant were TT, all offspring would be tall. A test cross reveals the hidden allele.',
            },
          ],
          record: 'In your own words: why did a trait disappear for one generation and then come back?',
          after: 'That 3 to 1 ratio is the signature of one gene with a dominant and a recessive allele. Mendel found it a century and a half ago.',
        },
      },
      {
        say: 'The same rules hold in people. Cystic fibrosis is recessive, so two healthy carriers can have an affected child.',
        board: {
          title: 'A human example',
          lines: [
            'Cystic fibrosis: recessive. Carrier = Cc, healthy',
            'Cc × Cc: 25% CC, 50% Cc, 25% cc',
            'Only cc has the disease: a 1 in 4 chance',
            'Each child has the same chance, whatever the others got',
          ],
        },
      },
      {
        solve: {
          title: 'Two carriers',
          prompt: 'Both parents are carriers of a recessive disorder (Cc). What is the chance, in percent, that a child will have the disorder (cc)?',
          answer: 25,
          tolerance: 0.1,
          unit: '%',
          accept: ['1/4', '0.25', '25%'],
          hints: [
            'Draw the Punnett square for Cc × Cc: four boxes.',
            'One box is CC, two are Cc and one is cc. One in four.',
          ],
          solution: 'Each parent gives C or c with equal chance. The four boxes are CC, Cc, Cc, cc. Only one of four is cc, so the chance is 1/4 = 25%.',
          after: 'And it is 25% for every child, even if the first three were fine. The dice have no memory.',
        },
      },
      {
        say: 'Sometimes neither allele is fully dominant. In incomplete dominance the hybrid is in between: red snapdragons crossed with white give pink.',
        board: {
          title: 'Beyond dominant and recessive',
          lines: [
            'Incomplete dominance: red × white → pink (blend)',
            'Pink × pink → 1 red : 2 pink : 1 white',
            'Codominance: both alleles show fully',
            'Blood type AB: both A and B markers present',
          ],
        },
      },
      { say: 'ABO blood type is codominant. The A and B alleles each make their own marker, and a person with both has both. The O allele makes none.' },
      {
        check: {
          ask: 'Pink snapdragons (RW) are crossed with white ones (WW). What fraction of the offspring are pink?',
          replies: ['None', 'All', 'One quarter', 'One half'],
          right: 3,
          why: 'RW × WW gives half RW (pink) and half WW (white). With incomplete dominance the heterozygote is its own look, so you can read the genotype directly.',
        },
      },
      {
        say: 'Last, a word of caution. Most human traits, such as height, do not follow one gene. Many genes and the environment shape them.',
        board: {
          title: 'Many genes, many causes',
          lines: [
            'Height, skin color: dozens of genes each add a little',
            'Environment matters: nutrition, sunlight, exercise',
            'Simple one-gene traits are the exception, not the rule',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how can two parents who both show a trait have a child who does not? Use the words allele and recessive.',
          look: ['recessive', 'allele', 'carrier', 'hidden', 'heterozygous'],
          model: 'If the trait is dominant and both parents are heterozygous, each carries a recessive allele that is hidden. Each passes it on with probability one half, so one child in four gets two recessive alleles and does not show the trait.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A gene comes in versions called alleles; genotype is the alleles, phenotype is the visible trait.',
      'Alleles separate when gametes form, so a Tt × Tt cross gives 3 dominant : 1 recessive.',
      'A test cross with a recessive parent reveals a hidden allele; carriers of a recessive trait look healthy.',
      'Incomplete dominance blends; codominance shows both; most traits involve many genes and the environment.',
    ],
    words: [
      { term: 'allele', means: 'one version of a gene' },
      { term: 'genotype', means: 'the alleles an organism carries, like Tt' },
      { term: 'phenotype', means: 'the trait you can observe, like tall' },
      { term: 'dominant', means: 'an allele that shows even with only one copy' },
      { term: 'recessive', means: 'an allele that shows only when two copies are present' },
      { term: 'heterozygous', means: 'having two different alleles of a gene' },
      { term: 'Punnett square', means: 'a grid that predicts the offspring of a cross' },
      { term: 'codominance', means: 'both alleles show fully in the heterozygote' },
    ],
    homework: {
      deed: 'Work six Punnett squares and check the ratios',
      how: 'On paper, draw a square for each cross and write the ratio: Tt × tt (1 tall : 1 dwarf), Tt × Tt (3:1), TT × tt (all tall), Aa × Aa (3:1), Bb × bb (1:1), and snapdragons RW × RW with incomplete dominance (1 red : 2 pink : 1 white). Check yourself against the answers in the brackets. Then invent one cross of your own for a trait of your choice and solve it.',
      link: 'https://learn.genetics.utah.edu/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A cell has a nucleus, a stiff cell wall and chloroplasts. Which kind of cell is it?',
    replies: ['A bacterial cell', 'An animal cell', 'A plant cell', 'A prokaryote'],
    right: 2,
    why: 'Wall plus chloroplasts marks a plant cell, and the nucleus makes it a eukaryote. Animal cells have no wall or chloroplasts, and bacteria have no nucleus.',
  },
  {
    ask: 'Under the microscope the field of view is 1.0 mm across and exactly 10 cells fit across it. How long is one cell?',
    replies: ['10 µm', '100 µm', '1,000 µm', '0.1 µm'],
    right: 1,
    why: '1.0 mm is 1,000 µm, and 1,000 ÷ 10 = 100 µm per cell. Remember there are 1,000 micrometers in a millimeter.',
  },
  {
    ask: 'Which pair of statements about photosynthesis and respiration is correct?',
    replies: [
      'Both take place only in mitochondria',
      'Photosynthesis makes sugar and O₂; respiration uses them to make ATP',
      'Respiration makes sugar; photosynthesis uses it',
      'Plants do photosynthesis and animals do respiration only',
    ],
    right: 1,
    why: 'Photosynthesis (chloroplasts) builds sugar and releases oxygen. Respiration (mitochondria) uses sugar and oxygen to make ATP. Plants do both; animals respire.',
  },
  {
    ask: 'Yeast in sealed bread dough has used up the oxygen. What do its cells do to keep making ATP?',
    replies: ['They stop making ATP', 'They photosynthesize', 'They switch to fermentation, releasing CO₂ and ethanol', 'They use water in place of oxygen'],
    right: 2,
    why: 'Without oxygen, yeast ferments glucose for a small amount of ATP, giving off CO₂ (which raises the dough) and ethanol.',
  },
  {
    ask: 'A body cell with 46 chromosomes goes through meiosis. What do the resulting cells have?',
    replies: ['Four cells with 23 chromosomes each, all different', 'Two cells with 46 chromosomes each', 'Four cells with 46 chromosomes each', 'Two cells with 23 chromosomes each, identical'],
    right: 0,
    why: 'Meiosis is two divisions making four cells, each with half the chromosomes (23), shuffled by crossing over so no two are the same.',
  },
  {
    ask: 'One strand of DNA reads 5′-ATGCCA-3′. Which base sequence is on the opposite strand, read from its own 5′ end?',
    replies: ['TACGGT', 'UACGGU', 'TGGCAT', 'ATGCCA'],
    right: 2,
    why: 'The partner strand runs the other way. It pairs A–T, T–A, G–C, C–G, C–G, A–T to give 3′-TACGGT-5′, which read from its own 5′ end is TGGCAT.',
  },
  {
    ask: 'A gene’s mRNA is 5′-AUG CCU UGA-3′. What does the ribosome make?',
    replies: ['A three-amino-acid protein', 'A protein of seven amino acids', 'Nothing, since there is no start codon', 'A two-amino-acid protein, ending at the stop'],
    right: 3,
    why: 'AUG (Met) starts it, CCU (Pro) is the second amino acid, and UGA is a stop codon, so translation ends with two amino acids.',
  },
  {
    ask: 'A tall plant (genotype unknown) is crossed with a dwarf plant (tt). Half the offspring are dwarf. What was the tall plant’s genotype?',
    replies: ['TT, homozygous tall', 'tt, homozygous dwarf', 'It cannot be told', 'Tt, heterozygous'],
    right: 3,
    why: 'A dwarf offspring (tt) needs a t from each parent, so the tall parent carries t. Being tall as well, it must be Tt. A TT parent would give only tall offspring.',
  },
  {
    ask: 'A man with blood type AB and a woman with type O have a child. Which blood types are possible for the child?',
    replies: ['A or B only', 'AB only', 'A, B or AB', 'O only'],
    right: 0,
    why: 'The man gives A or B and the woman can only give O. So the child is AO (type A) or BO (type B). AB and O would need an allele that the parents cannot pass on.',
  },
  {
    ask: 'Two parents have normal pigment but a child with albinism, a recessive trait. What are the parents’ genotypes?',
    replies: ['Both Aa, heterozygous carriers', 'Both AA, homozygous normal', 'One AA and one aa', 'Both aa, albino themselves'],
    right: 0,
    why: 'The child is aa, so each parent passed on an a. Neither shows the trait, so each also has a dominant A. Both are Aa. There is a 1 in 4 chance for each child.',
  },
];
