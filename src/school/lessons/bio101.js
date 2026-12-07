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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bio101-5',
    title: 'Practice: scale bars and real cell sizes',
    minutes: 12,
    goals: [
      'Work out a real cell size from a drawing, a photo or a field of view',
      'Calibrate a microscope with a stage micrometer',
      'Catch the unit and magnification mistakes that spoil measurements',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you met the cell and sized one from a field of view. Now we practice until the arithmetic never trips you.',
        board: {
          title: 'BIO 101 · Lesson 5: Measuring cells',
          lines: [
            'Real size from a drawing or a photo',
            'Field of view and zoom',
            'Scale bars, and why scientists trust them',
            'At the microscopes: a stage micrometer',
          ],
        },
      },
      {
        say: 'Here is the one relation to keep. A drawing is bigger than the real cell by the magnification. So real size is image size divided by magnification.',
        board: {
          title: 'Real size from an image',
          lines: [
            'Image size = real size × magnification',
            'Real size = image size ÷ magnification',
            'Measure the image with a ruler, in millimeters',
            'Then convert: 1 mm = 1,000 µm',
          ],
        },
      },
      { say: 'Worked case. You sketch a cheek cell at 500× and your drawing is 25 mm across. The real size is 25 ÷ 500 = 0.05 mm.' },
      { say: 'Now convert. 0.05 mm times 1,000 is 50 µm. That agrees with the cheek cell size from unit one. A sensible answer is your first proof.' },
      { say: 'Mistake one is units. A student divides mm by 500, gets 0.05, and writes 0.05 µm. That is a thousand times too small. Say the unit at every step.' },
      {
        check: {
          ask: 'A drawing is 12 mm long at 400×. Real size is 12 ÷ 400 = 0.03. Which answer is right?',
          replies: ['0.03 µm', '0.03 mm, which is 30 µm', '30 mm', '0.03 mm, which is 3 µm'],
          right: 1,
          why: 'Millimeters in, millimeters out: 0.03 mm. Times 1,000 gives 30 µm. Writing 0.03 µm forgets the unit changed.',
        },
      },
      { say: 'Mistake two is the magnification. Total magnification is the eyepiece times the objective. A 10× eyepiece with a 40× objective is 400×, not 40×.' },
      {
        say: 'Zoom changes the field of view. Ten times the magnification shows one tenth of the width. Your field gets smaller as the cells get bigger.',
        board: {
          title: 'Field of view and zoom',
          lines: [
            'Total 40×: field about 4.5 mm',
            'Total 400×: field about 0.45 mm',
            'Ten times the zoom, one tenth the width',
            'Fields differ, so measure your own',
          ],
        },
      },
      { say: 'To measure your own, you calibrate. A stage micrometer is a slide with a tiny ruler etched on the glass. You lay it under the lens and count.' },
      {
        check: {
          ask: 'At 100× the field of view is 1.8 mm. You switch to 400×. About how wide is the field now?',
          replies: ['7.2 mm', '1.8 mm', '0.45 mm', '0.018 mm'],
          right: 2,
          why: 'Four times the zoom shows a quarter of the width: 1.8 ÷ 4 = 0.45 mm. The field shrinks when you zoom in.',
        },
      },
      {
        say: 'Published photos use a scale bar instead. You measure the bar and the cell with a ruler, and the label on the bar tells you the real size.',
        board: {
          title: 'Scale bar method',
          lines: [
            'Measure the bar with a ruler: say 20 mm',
            'Its label gives the real size: 50 µm',
            'Measure the cell on the photo: say 70 mm',
            'Cell = 70 ÷ 20 × 50 = 175 µm',
          ],
        },
      },
      { say: 'A scale bar survives resizing. If a photo is shrunk to fit a page, the bar shrinks with it. A stated magnification would now be wrong.' },
      {
        check: {
          ask: 'A photo is printed at half its size. Its caption says 400×, and its scale bar is still drawn on it. Which should you trust?',
          replies: ['The caption, because it was written by hand', 'Neither, you cannot size it', 'The scale bar, because it shrank with the picture', 'Whichever number is larger'],
          right: 2,
          why: 'The bar was printed on the picture, so it was resized with it. The 400× caption described the original and is now half wrong.',
        },
      },
      {
        lab: {
          title: 'Calibrate with a stage micrometer',
          at: 1,
          intro: 'Come over to the microscopes. Lucia has a stage micrometer and a cheek cell slide. We will calibrate first, then measure.',
          steps: [
            {
              do: 'Put the micrometer slide on low power',
              see: 'A ruler etched in glass: a fine line every 0.01 mm, a whole ruler 1 mm long. Lucia says each small division is 10 µm.',
            },
            {
              do: 'Switch to the 40× objective, 400× in all',
              ask: 'Forty-five divisions fill the field. How wide is the field of view?',
              replies: ['450 µm', '45 µm', '4,500 µm'],
              right: 0,
              why: 'Each division is 10 µm, and 45 × 10 is 450 µm, or 0.45 mm. Now you know your own field.',
            },
            {
              do: 'Swap in the cheek cell slide and find one cell',
              see: 'The ruler is gone but the field is the same width. One flat cell spans about a tenth of it.',
            },
            {
              do: 'Work out its width',
              ask: 'About how wide is that cheek cell?',
              replies: ['45 µm', '4.5 µm', '450 µm'],
              right: 0,
              why: 'A tenth of 450 µm is 45 µm, close to the 50 µm you expect for a cheek cell. If you had got 4.5 µm, a sense check would have caught it.',
            },
          ],
          record: 'In your own words: why is it better to calibrate your own microscope than to trust a figure from a book?',
          after: 'That is how a lab calibrates every day. A measurement is only as good as its ruler.',
        },
      },
      {
        say: 'Last habit: the sense check. Before you write an answer, ask if it is near a size you know.',
        board: {
          title: 'Sense check sizes',
          lines: [
            'Bacterium: 1–5 µm',
            'Red blood cell: about 7 µm',
            'Cheek cell: about 50 µm',
            'Human egg: about 100 µm (0.1 mm)',
          ],
        },
      },
      { say: 'Your turn. This one uses a scale bar. Measure with the numbers I give you, then divide before you multiply.' },
      {
        solve: {
          title: 'A yeast cell from a photo',
          prompt: 'On a photo, a scale bar is 15 mm long and is labeled 10 µm. One yeast cell on the photo measures 12 mm across. How wide is the cell, in micrometers?',
          answer: 8,
          tolerance: 0.1,
          unit: 'µm',
          hints: [
            'The cell is 12 mm on paper and the bar is 15 mm on paper. Find the fraction 12 ÷ 15.',
            '12 ÷ 15 = 0.8 of the bar. The bar is 10 µm, so multiply 0.8 by 10.',
          ],
          solution: 'Cell ÷ bar = 12 ÷ 15 = 0.8. Real width = 0.8 × 10 µm = 8 µm, a sensible size for yeast.',
          after: 'Eight micrometers. Just right for yeast.',
        },
      },
      { say: 'One more, this time from a drawing with a magnification. Watch the units, the thing that bites most students.' },
      {
        solve: {
          title: 'A red blood cell drawing',
          prompt: 'A drawing of a red blood cell is 15 mm across and is drawn at 2,000× magnification. What is the real width, in micrometers?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'µm',
          accept: ['7.5 micrometers', '0.0075 mm'],
          hints: [
            'Real size = image ÷ magnification. That gives millimeters first.',
            '15 ÷ 2,000 = 0.0075 mm. Multiply by 1,000 to get micrometers.',
          ],
          solution: '15 mm ÷ 2,000 = 0.0075 mm. Times 1,000 is 7.5 µm, which matches the 7 µm you expect for a red blood cell.',
          after: 'Seven and a half. It passes the sense check.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-step checklist for measuring any cell, in your own words.',
          example: '1. Measure the picture in mm. 2. Divide by the magnification or use the scale bar. 3. Convert to µm and check the size makes sense.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Real size = image size ÷ magnification, measured in millimeters, then times 1,000 for micrometers.',
      'Total magnification is eyepiece times objective, and zooming in shrinks the field of view.',
      'A stage micrometer calibrates your own microscope; a scale bar on a photo survives resizing.',
      'Sense check every answer: a bacterium 1–5 µm, a red blood cell 7 µm, a cheek cell 50 µm.',
    ],
    words: [
      { term: 'magnification', means: 'how many times larger an image is than the real object' },
      { term: 'field of view', means: 'the width of the circle you see through the eyepiece' },
      { term: 'scale bar', means: 'a printed line on a photo that stands for a real length' },
      { term: 'stage micrometer', means: 'a slide with a tiny etched ruler used to calibrate a microscope' },
      { term: 'calibrate', means: 'to check a tool against a known standard' },
    ],
    homework: {
      deed: 'Measure something tiny with a ruler and a scale bar',
      how: 'Open any micrograph with a scale bar, for example a cell photo on a university biology site or a textbook photo. 1) Print it or measure it on your screen with a ruler. 2) Measure the scale bar and one cell in millimeters. 3) Work out the cell’s real width in µm. 4) Write down your sense check: is it near a size you know? Do three cells and save the page with your working.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bio101-6',
    title: 'Practice: fair tests, rates and ATP',
    minutes: 13,
    goals: [
      'Design a fair test with one changed variable and a control',
      'Turn raw counts into a rate and average repeat trials',
      'Do the ATP and mole arithmetic for respiration and photosynthesis',
    ],
    steps: [
      {
        say: 'Today the pondweed comes back, but this time you run the experiment. A good result depends on how fair the test was, so we start there.',
        board: {
          title: 'BIO 101 · Lesson 6: Fair tests',
          lines: [
            'One change at a time',
            'Counts become rates; repeat and average',
            'ATP and mole arithmetic',
            'At the glasshouse door: pondweed and a lamp',
          ],
        },
      },
      {
        say: 'A fair test changes exactly one thing. That is the independent variable. What you measure is the dependent variable. Everything else stays the same.',
        board: {
          title: 'The three kinds of variable',
          lines: [
            'Independent: what you change (lamp distance)',
            'Dependent: what you measure (bubbles per minute)',
            'Controlled: what you keep the same',
            'Same sprig, same water, same minute count',
          ],
        },
      },
      { say: 'Worked case. You count 48 bubbles in 2 minutes with the lamp 10 cm away. Counts only compare when the times match, so turn it into a rate.' },
      { say: '48 bubbles in 2 minutes is 24 bubbles a minute. Always write the rate with its unit, and compare rates, not raw counts.' },
      { say: 'One trial can be luck. So repeat three times and take the mean. The mean of 22, 24 and 26 is 72 ÷ 3, which is 24 bubbles a minute.' },
      {
        check: {
          ask: 'Group A counts 30 bubbles in 3 minutes. Group B counts 25 in 2 minutes. Which sprig is faster?',
          replies: ['A, because 30 is more than 25', 'They are equal', 'B, because it counted fewer minutes', 'B, at 12.5 a minute against 10'],
          right: 3,
          why: 'Convert to rates first. A is 30 ÷ 3 = 10 a minute and B is 25 ÷ 2 = 12.5 a minute. The raw counts hide it because the times differ.',
        },
      },
      { say: 'The commonest mistake is changing two things. If you move the lamp and also use a bigger sprig, you cannot say which one made the bubbles change.' },
      { say: 'Fix it by planning first. Write down what you will change, measure and hold fixed before you touch anything. Then you cannot drift into a second one.' },
      { say: 'There can also be a hidden variable. A lamp heats the water, and warmth speeds enzymes. A thermometer in the tank tells you whether heat crept in.' },
      {
        check: {
          ask: 'A student tests fertilizer on beans. The fertilized plants sit by the window and the others sit in a corner. What is wrong?',
          replies: ['Nothing, beans like fertilizer', 'Light is a second variable, changed along with the fertilizer', 'The control group should be bigger than the test group', 'Beans should not be tested'],
          right: 1,
          why: 'Window or corner changes the light too. If the fertilized plants grow more, you cannot tell whether fertilizer or light did it. Keep every other thing equal.',
        },
      },
      {
        say: 'Now the energy arithmetic. Respiration with oxygen makes about 30 ATP from one glucose. Fermentation makes just 2.',
        board: {
          title: 'ATP per glucose',
          lines: [
            'With oxygen: about 30 ATP',
            'Without oxygen: 2 ATP',
            '30 ÷ 2 = 15 times more with oxygen',
            'Check the unit: ATP, mol or grams?',
          ],
        },
      },
      { say: 'Equations give ratios too. Respiration uses 6 O₂ and makes 6 CO₂ for each glucose. So 2 mol of glucose makes 12 mol of carbon dioxide.' },
      { say: 'A control group is the version with nothing changed. A pondweed tank in the dark is your control: whatever bubbles there are the background.' },
      {
        say: 'A graph of photosynthesis rate against light usually rises, then levels off. Reading it is a skill you will use in every science class.',
        board: {
          title: 'Reading a rate graph',
          lines: [
            'Rising: light is the limiting factor',
            'Flat: something else limits, such as CO₂',
            'Falling at high heat: enzymes work worse when too hot',
          ],
        },
      },
      {
        check: {
          ask: 'Photosynthesis rate climbs with light, then stays flat above a certain brightness. What does the flat part tell you?',
          replies: ['Light is now the limiting factor', 'The plant has died', 'Another factor, such as carbon dioxide, is now limiting', 'The experiment is wrong'],
          right: 2,
          why: 'Once more light brings no more sugar, light is no longer the bottleneck. Something else, such as CO₂ or temperature, is holding the rate down.',
        },
      },
      {
        lab: {
          title: 'A fair test with pondweed and a lamp',
          at: 2,
          intro: 'Come over to the glasshouse door. Hassan has the pondweed tank and a lamp on a ruler. You run the test this time, so keep it fair.',
          steps: [
            {
              do: 'Choose what to change and what to hold',
              ask: 'You will change the lamp distance. Which thing must stay the same?',
              replies: ['The same sprig and the same water temperature', 'The number of bubbles', 'The brightness of the lamp'],
              right: 0,
              why: 'Distance is your independent variable. The sprig and the water must stay fixed. The bubble count is what you measure, and the lamp brightness is what distance changes.',
            },
            {
              do: 'Count bubbles for a minute, three times, at 10 cm',
              see: 'Your counts are 22, 24 and 26 bubbles in a minute. Repeats drift a little, which is normal.',
            },
            {
              do: 'Work out the mean at 10 cm',
              ask: 'What is the mean rate?',
              replies: ['24 a minute', '72 a minute', '26 a minute'],
              right: 0,
              why: 'Add the three, 22 + 24 + 26 = 72, then divide by the three trials. That gives 24 a minute. 72 is just the total.',
            },
            {
              do: 'Move the lamp to 20 cm and count again',
              see: 'You count 6, 5 and 7 bubbles a minute. A mean of 6. The light falls off quickly with distance, so the rate falls fast.',
            },
            {
              do: 'Check for a hidden variable',
              ask: 'The lamp also warms the tank. How could you check for this?',
              replies: ['Put a thermometer in the tank and compare', 'Count more slowly', 'Use a bigger sprig'],
              right: 0,
              why: 'If the water temperature stays the same at both distances, heat is not the reason the rate changed. If it differs, your test was not fair.',
            },
          ],
          record: 'In your own words: what makes your pondweed test a fair test?',
          after: 'Mean of three, a rate with its unit, and one variable at a time. That is a clean experiment.',
        },
      },
      {
        solve: {
          title: 'How much faster in bright light?',
          prompt: 'A sprig makes 36 bubbles in 3 minutes with the lamp at 10 cm, and 15 bubbles in 3 minutes at 20 cm. How many times faster is it at 10 cm?',
          answer: 2.4,
          tolerance: 0.05,
          hints: [
            'The times are equal, so you can compare the counts directly, 36 against 15.',
            'Divide the bright count by the dim count: 36 ÷ 15.',
          ],
          solution: 'The times match, so the rate ratio is the count ratio: 36 ÷ 15 = 2.4. At 10 cm the sprig is 2.4 times as fast as at 20 cm.',
          after: 'More than double, from only moving the lamp.',
        },
      },
      {
        solve: {
          title: 'ATP from four glucose',
          prompt: 'A muscle cell breaks down 4 glucose. With oxygen each gives 30 ATP. Without oxygen each gives 2. How many more ATP does it make with oxygen?',
          answer: 112,
          unit: 'ATP',
          hints: [
            'Work out the ATP for each case: 4 times 30, and 4 times 2.',
            '4 × 30 = 120, and 4 × 2 = 8. Subtract.',
          ],
          solution: 'With oxygen: 4 × 30 = 120 ATP. Without: 4 × 2 = 8 ATP. The difference is 120 − 8 = 112 ATP.',
          after: 'That gap is why a sprinter is gasping at the finish.',
        },
      },
      {
        note: {
          prompt: 'Write the steps of a fair test in your own words, using the pondweed or any other experiment you like.',
          example: 'Change one thing. Measure one thing. Keep the rest the same. Repeat three times, average, and compare rates.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A fair test changes one independent variable, measures one dependent variable and holds the rest fixed.',
      'Convert counts into rates with units before comparing, and average repeat trials.',
      'Watch for hidden variables, such as a lamp that also heats the water.',
      'Respiration with oxygen gives about 30 ATP per glucose against 2 for fermentation, and the equations give mole ratios.',
    ],
    words: [
      { term: 'independent variable', means: 'the one thing you change on purpose in an experiment' },
      { term: 'dependent variable', means: 'the thing you measure to see the effect of the change' },
      { term: 'control', means: 'a version of the test with nothing changed, to compare against' },
      { term: 'rate', means: 'an amount per unit of time, such as bubbles per minute' },
      { term: 'mean', means: 'the total of the trials divided by the number of trials' },
      { term: 'limiting factor', means: 'the thing in shortest supply that caps how fast a process goes' },
    ],
    homework: {
      deed: 'Run a two-minute fair test at home and write it up',
      how: 'Pick a simple test with a safe kitchen item: how fast does sugar dissolve in warm water against cold water, or how long does a banana slice take to brown with lemon juice against none. 1) Write what you change, what you measure and what you keep the same. 2) Run it three times for each condition and time it with a phone. 3) Work out the mean for each. 4) Write two sentences on whether the test was fair and what you would fix. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bio101-7',
    title: 'Practice: mitosis counts and reading codons',
    minutes: 13,
    goals: [
      'Estimate how long cells spend in mitosis from a count of cells',
      'Translate an mRNA with a codon table and spot the effect of a mutation',
      'Name silent, missense, nonsense and frameshift changes',
    ],
    steps: [
      {
        say: 'Today we practice two skills from unit one: counting cells in division, and reading the code. Both come up in real labs, so we do them in real life.',
        board: {
          title: 'BIO 101 · Lesson 7: Counts and codons',
          lines: [
            'Counting cells to find the mitotic index',
            'A codon table in use',
            'Mutations: silent, missense, nonsense, frameshift',
            'At the microscopes: an onion root tip',
          ],
        },
      },
      { say: 'Cells in a root tip divide fast, so onion root tips are the classic slide. You count how many cells are in mitosis and how many are not.' },
      {
        say: 'Worked case. In 200 cells you count 24 in mitosis. Divide the dividing cells by all cells and write it as a percent.',
        board: {
          title: 'Mitotic index',
          lines: [
            'Mitotic index = cells in mitosis ÷ all cells × 100',
            '24 ÷ 200 = 0.12, so 12%',
            'Count at least 100 cells, in several fields',
            'Most cells are in interphase, not dividing',
          ],
        },
      },
      { say: 'The share of cells in mitosis estimates the share of time spent there. Say the cycle takes 20 hours: 12% in mitosis means about 2.4 hours.' },
      { say: 'The usual mistakes are counting too few cells and counting the same cell twice. Move the slide in a fixed pattern and keep a tally.' },
      {
        check: {
          ask: 'You count 150 cells and 15 are dividing. What is the mitotic index?',
          replies: ['15%', '10%', '1%', '100%'],
          right: 1,
          why: '15 ÷ 150 = 0.10, which is 10%. The index is dividing cells over all cells, not over the interphase cells.',
        },
      },
      {
        say: 'Now the code. Here is a small codon table, enough for the practice. Remember AUG starts and the three stops end the chain.',
        board: {
          title: 'A small codon table',
          lines: [
            'AUG Met · UUU Phe · GGC Gly · AAA Lys',
            'GAG Glu · GAA Glu · GUG Val · UGG Trp',
            'CAU His · CAC His · CCU Pro',
            'Stops: UAA, UAG, UGA',
          ],
        },
      },
      { say: 'A shortcut. The mRNA matches the coding strand of the gene, the one that is not the template, except that it has U where the DNA has T.' },
      {
        say: 'A mutation is a change in the DNA. What it does to the protein depends on the change. There are four cases you must be able to name.',
        board: {
          title: 'Kinds of mutation',
          lines: [
            'Silent: new codon, same amino acid (CAU → CAC)',
            'Missense: a different amino acid (GAG → GUG)',
            'Nonsense: becomes a stop (UGG → UGA)',
            'Frameshift: one base added or lost, all after it shifts',
          ],
        },
      },
      { say: 'A real case. In sickle cell disease one base in the hemoglobin gene changes, GAG to GUG. That swaps glutamic acid for valine, and the protein clumps.' },
      {
        check: {
          ask: 'A mutation changes the codon CAU to CAC. Both code for histidine. What kind of mutation is it?',
          replies: ['Nonsense', 'Frameshift', 'Missense', 'Silent'],
          right: 3,
          why: 'The amino acid is the same, so the protein is unchanged. That is a silent mutation. A missense would change the amino acid.',
        },
      },
      { say: 'Most mutations are harmless or silent, and they happen all the time. Cells repair much of the damage, so a mutation is not a disaster by itself.' },
      { say: 'A frameshift is the most damaging of the small changes. The ribosome reads in threes, so one extra base changes every codon after it.' },
      {
        check: {
          ask: 'One base is deleted in the middle of a gene. Which of these is the likeliest result?',
          replies: ['Every amino acid after the change is probably altered', 'Only one amino acid changes', 'Nothing changes', 'The protein becomes longer by one amino acid'],
          right: 0,
          why: 'Deleting one base shifts the reading frame, so each codon after that point is read differently. The result is usually a very different protein, often cut short by a stop.',
        },
      },
      {
        lab: {
          title: 'Count an onion root tip',
          at: 1,
          intro: 'Come over to the microscopes. Lucia has a stained onion root tip. We will count cells in a field, as a lab tech would.',
          steps: [
            {
              do: 'Find the root tip on low power',
              see: 'A cone-shaped tip. Just behind it, the cells are small and square, packed in neat columns. That is where dividing happens.',
            },
            {
              do: 'Switch to high power and count 100 cells',
              see: 'Most cells have a round purple nucleus. You count 88 like this, and 12 that look different: threads of purple, not a smooth nucleus.',
            },
            {
              do: 'Calculate the mitotic index',
              ask: 'Twelve of 100 cells are dividing. What is the index?',
              replies: ['12%', '88%', '1.2%'],
              right: 0,
              why: '12 ÷ 100 = 0.12, which is 12%. The 88% is the share in interphase.',
            },
            {
              do: 'Find a cell with chromosomes in a row across the middle',
              ask: 'Which stage of mitosis is it?',
              replies: ['Prophase', 'Metaphase', 'Telophase'],
              right: 1,
              why: 'Chromosomes lined up along the middle is metaphase. In anaphase the chromatids would be moving apart.',
            },
          ],
          record: 'In your own words: why do you count at least 100 cells before you work out the index?',
          after: 'That is a mitotic index. Cancer labs use the same count, on tissue samples, as one clue to how fast cells are growing.',
        },
      },
      {
        solve: {
          title: 'Mitotic index of a field',
          prompt: 'You count 150 cells in a field of a root tip slide, and 18 of them are in mitosis. What is the mitotic index, in percent?',
          answer: 12,
          tolerance: 0.1,
          unit: '%',
          accept: ['0.12', '12%'],
          hints: [
            'The index is the cells in mitosis divided by all the cells, times 100.',
            '18 ÷ 150 = 0.12. Multiply by 100.',
          ],
          solution: '18 ÷ 150 = 0.12, and 0.12 × 100 = 12%. About one cell in eight is dividing.',
          after: 'Twelve percent, the same as the lab, from a different count.',
        },
      },
      { say: 'Now one with a real gene. The next problem is the sickle cell change. Use your codon table and answer with the three-letter abbreviation.' },
      {
        solve: {
          title: 'What does the mutant codon make?',
          prompt: 'In hemoglobin, the codon GAG (Glu) mutates to GUG. Using the codon table, which amino acid does GUG code for? Give its three-letter name.',
          answer: 'Val',
          accept: ['val', 'valine', 'Valine'],
          hints: [
            'Look for GUG in the small codon table.',
            'It sits in the same row as GAG, and its name starts with V.',
          ],
          solution: 'The table gives GUG = Val, valine. So the mutation is a missense change, Glu to Val, which is the one behind sickle cell disease.',
          after: 'One letter changed, one amino acid swapped, and a whole disease follows.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a one-base insertion usually worse than a one-base swap in the code?',
          look: ['frame', 'codon', 'three', 'shift', 'every'],
          model: 'The ribosome reads in groups of three. A swap changes one codon, perhaps with no effect. An insertion shifts the reading frame, so every codon after it is read differently, and the protein is usually ruined.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Mitotic index is cells in mitosis ÷ all cells × 100, and counting more cells makes it more reliable.',
      'The share of cells in a phase estimates the share of the cycle spent there.',
      'Use a codon table to translate mRNA, and read mRNA as the coding strand with U in place of T.',
      'Mutations are silent, missense, nonsense or frameshift; a frameshift changes every codon after it.',
    ],
    words: [
      { term: 'mitotic index', means: 'the percent of cells in a sample that are dividing' },
      { term: 'interphase', means: 'the long stage between divisions when a cell grows and copies its DNA' },
      { term: 'mutation', means: 'a change in the DNA sequence' },
      { term: 'silent mutation', means: 'a change that leaves the amino acid the same' },
      { term: 'missense mutation', means: 'a change that swaps one amino acid for another' },
      { term: 'nonsense mutation', means: 'a change that turns a codon into a stop' },
      { term: 'frameshift', means: 'an added or lost base that changes how all later codons are read' },
    ],
    homework: {
      deed: 'Translate a short gene and test three mutations',
      how: 'On paper, write this DNA coding strand: ATG GAG CAC TGG TAA. 1) Write the mRNA, with U for T. 2) Translate it with the small codon table from this lesson (Met, Glu, His, Trp, stop). 3) Change one base to make a silent, a missense and a nonsense mutation, and write each new protein. 4) Delete the first G after ATG and regroup the letters in threes to see the frameshift: every codon after it changes (a full codon table from a textbook or a university genetics page will name them). Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bio101-8',
    title: 'Practice: crosses, odds and expected ratios',
    minutes: 13,
    goals: [
      'Use the product rule and conditional reasoning on genetic crosses',
      'Compare observed counts with the expected ratio',
      'Work blood-type crosses with codominance',
    ],
    steps: [
      {
        say: 'You can draw a Punnett square. Today we use it the way geneticists do: to give odds, to compare with real counts, and to avoid three classic mistakes.',
        board: {
          title: 'BIO 101 · Lesson 8: Crosses and odds',
          lines: [
            'Odds for more than one child',
            'A trap: knowing the child is not affected',
            'Expected against observed counts',
            'At the glasshouse door: Hassan’s pea trays',
          ],
        },
      },
      { say: 'Each child is a fresh draw. Two carriers have a 1 in 4 chance of an affected child every time, whether or not the first one was affected.' },
      {
        say: 'To get the chance of two things in a row, multiply. This is the product rule, and it works only when the events are independent.',
        board: {
          title: 'The product rule',
          lines: [
            'Independent events: multiply the chances',
            'Heads twice: ½ × ½ = ¼',
            'Two carriers, first child affected: ¼',
            'Both of two children affected: ¼ × ¼ = 1/16',
          ],
        },
      },
      { say: 'Ratios and odds are the same idea in two coats. A 3 : 1 ratio of tall to dwarf means each plant has a 3 in 4 chance of being tall.' },
      { say: 'Mistake one is the gambler’s idea that a run of tall plants makes a dwarf one due. The seeds have no memory. Each is still 3 in 4 tall.' },
      {
        check: {
          ask: 'Two carriers (Cc × Cc) have three healthy children. What is the chance the fourth child is affected?',
          replies: ['1 in 4, as always', 'Certain, it is due', '1 in 2', 'Zero, the family is lucky'],
          right: 0,
          why: 'Each child is an independent draw from the same Punnett square. Earlier children do not change the odds for the next.',
        },
      },
      { say: 'Mistake two is a trap with a condition. Suppose Tt × Tt gives a tall plant. What is the chance it is Tt? Not one half, because it is tall.' },
      {
        say: 'The square has four boxes: TT, Tt, Tt, tt. The tall plants are three of the boxes. Two of those three are Tt, so the chance is 2 in 3.',
        board: {
          title: 'A conditional question',
          lines: [
            'Cross Tt × Tt: TT, Tt, Tt, tt',
            'The plant is tall: cross out tt',
            'Three boxes left: TT, Tt, Tt',
            'Chance it is Tt: 2 in 3',
          ],
        },
      },
      {
        check: {
          ask: 'A healthy-looking child of two carriers (Cc × Cc) is not affected. What is the chance she is a carrier?',
          replies: ['1 in 2', '2 in 3', '1 in 4', '3 in 4'],
          right: 1,
          why: 'Cross out the affected box, cc. Of CC, Cc and Cc left, two are carriers, so the chance is 2 in 3. This is a real question in genetic counseling.',
        },
      },
      {
        say: 'Mistake three is treating ratios as exact. Real counts wander. Forty plants from Tt × Tt expect 30 tall and 10 dwarf, but 31 and 9 is a normal result.',
        board: {
          title: 'Expected against observed',
          lines: [
            'Expected = total × fraction (40 × ¾ = 30)',
            'Observed counts wander from the expected',
            'Small samples wander more',
            'A statistics test (chi-square) judges the gap, later',
          ],
        },
      },
      { say: 'Expected counts are easy. Multiply the total by the fraction in the square. Always say the total first, or the percent will not mean anything.' },
      { say: 'The rule of thumb is that a bigger sample sits closer to the ratio. Mendel counted over 7,000 seeds for one of his main results. Do not trust ten.' },
      { say: 'Mendel counted every plant by hand over eight years. A tally sheet with a pen mark for each plant is still how a biologist does it.' },
      {
        say: 'Now the blood groups from unit one. A is IA, B is IB, and O is i. A parent with type A can be IAIA or IAi, and the child tells you which.',
        board: {
          title: 'ABO crosses',
          lines: [
            'A (IAi) × B (IBi)',
            'Gametes: IA or i, and IB or i',
            'Children: IAIB (AB), IAi (A), IBi (B), ii (O)',
            'Each type has a 1 in 4 chance',
          ],
        },
      },
      {
        check: {
          ask: 'A parent with type A (IAi) and a parent with type O (ii) have a child. What is the chance of type O?',
          replies: ['0', '1 in 4', '1 in 2', 'All'],
          right: 2,
          why: 'IAi × ii gives IAi (type A) and ii (type O) in equal numbers, so 1 in 2. The IA parent can pass IA or i, and the O parent can only pass i.',
        },
      },
      {
        lab: {
          title: 'Count the F2 peas',
          at: 2,
          intro: 'Come over to the glasshouse door. Hassan has a new tray of peas from a Mendel-style cross, and we compare his counts with the expected ratio.',
          steps: [
            {
              do: 'Count the tall and dwarf plants in the F2 tray',
              see: 'Hassan counts 31 tall plants and 9 dwarf ones, 40 in all.',
            },
            {
              do: 'Work out the expected counts for 3 : 1',
              ask: 'How many tall plants would you expect from 40?',
              replies: ['30', '31', '10'],
              right: 0,
              why: '40 × ¾ = 30 tall, which leaves 10 dwarf. The observed 31 and 9 are one plant off, which is normal wandering.',
            },
            {
              do: 'Check the seed shape tray: round against wrinkled',
              see: 'This tray shows 44 round seeds and 36 wrinkled ones, 80 in all. Round is dominant, and the cross was Rr × Rr.',
            },
            {
              do: 'Compare with the expected 3 : 1',
              ask: 'With 80 seeds, 60 round would be expected. Observed is 44. What does that suggest?',
              replies: ['A big gap, so the cross may not have been Rr × Rr', 'A tiny gap, so it matches 3 : 1', 'Wrinkled must be dominant'],
              right: 0,
              why: 'Sixteen seeds off in 80 is a large gap, and 44 : 36 is nearer 1 : 1. A test cross, Rr × rr, would give about that. Check the parents before you blame chance.',
            },
          ],
          record: 'In your own words: when do you blame chance for a count that does not fit, and when do you suspect the cross?',
          after: 'That is how real geneticists work. A count that does not fit makes you check your assumptions.',
        },
      },
      {
        solve: {
          title: 'Two affected children',
          prompt: 'Two carriers (Cc × Cc) plan two children. Giving the answer as a decimal, what is the chance that both are affected (cc)?',
          answer: 0.0625,
          tolerance: 0.001,
          accept: ['1/16', '6.25%'],
          hints: [
            'One child has a 1 in 4 chance of cc. The two children are independent.',
            'Multiply 1/4 by 1/4.',
          ],
          solution: 'Each child has chance ¼ of being cc, and the children are independent. Both: ¼ × ¼ = 1/16, which is 0.0625, or 6.25%.',
          after: 'One in sixteen. Rare, but not at all impossible.',
        },
      },
      {
        solve: {
          title: 'Expected tall plants',
          prompt: 'A cross Tt × Tt grows 120 plants. How many are expected to be tall?',
          answer: 90,
          hints: [
            'The tall fraction of Tt × Tt is three quarters.',
            '120 × 3 ÷ 4.',
          ],
          solution: 'Three of the four boxes are tall, so ¾ of 120 = 90. The other 30 are expected to be dwarf.',
          after: 'Ninety, give or take a few. Real counts wander.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three mistakes from this lesson and how to avoid each one.',
          example: 'Gambler’s idea: each child is a fresh draw. Condition trap: cross out the box that is ruled out. Exact ratios: real counts wander, so compare with the expected number.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Independent events multiply: two carriers have both of two children affected 1/16 of the time.',
      'Each child is a fresh draw; earlier children never change the odds.',
      'A conditional question crosses out the ruled-out box: a healthy child of two carriers is a carrier 2 in 3.',
      'Expected counts are total × fraction; real counts wander, and a big gap means you should check the cross.',
    ],
    words: [
      { term: 'product rule', means: 'multiply the chances of independent events to get the chance of all of them' },
      { term: 'independent', means: 'not affected by what happened before, as with each child' },
      { term: 'carrier', means: 'someone with one copy of a recessive allele who does not show the trait' },
      { term: 'expected count', means: 'the number a ratio predicts from a given total' },
      { term: 'observed count', means: 'the number you actually counted' },
    ],
    homework: {
      deed: 'Flip coins to see ratios wander, then compare with 3 : 1',
      how: 'You need two coins and paper. 1) Each toss of the pair is a child of Tt × Tt: tails on a coin means t. Tall if at least one head. 2) Do 20 pairs and tally tall and dwarf. 3) Write the expected counts (15 : 5) and how far yours were. 4) Do 20 more pairs and add them. Is the 40-pair total nearer 3 : 1? Write two sentences on what you saw and keep the tally page.',
      link: 'https://learn.genetics.utah.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bio101-9',
    title: 'On the job: the lab bench, safely and on record',
    minutes: 13,
    goals: [
      'Use an SOP, a safety data sheet and PPE before you start work',
      'Make a dilution with C1V1 = C2V2',
      'Keep a lab notebook entry and report a result in a short email',
    ],
    steps: [
      {
        say: 'Welcome to unit three. Now we go to work. You are a new lab assistant, and your supervisor, Dana, has three jobs for your first morning.',
        board: {
          title: 'BIO 101 · Lesson 9: The lab bench',
          lines: [
            'Read first: the SOP and the safety data sheet',
            'Diluting a stain',
            'The lab notebook',
            'At the microscopes: a wet mount, by the book',
          ],
        },
      },
      { say: 'Rule one in any lab: read before you touch. Dana hands you the SOP, the standard operating procedure. It is the lab’s written, step-by-step method.' },
      {
        say: 'Rule two: every chemical has a safety data sheet, an SDS, and it must be easy to reach. In the U.S. it has sixteen numbered sections.',
        board: {
          title: 'Reading an SDS',
          lines: [
            'Section 2: hazards',
            'Section 4: first-aid measures',
            'Section 7: handling and storage',
            'Section 8: exposure controls, protective equipment',
            'Section 13: disposal',
          ],
        },
      },
      { say: 'PPE means personal protective equipment: safety goggles, gloves and a lab coat. You put it on before the bottle opens, not after the splash.' },
      { say: 'Basic habits: closed shoes, hair tied back, no food or drink at the bench. Label every container, bin waste correctly, and wash your hands on leaving.' },
      {
        check: {
          ask: 'You need to know which gloves and eye protection a chemical calls for. Where on its safety data sheet do you look?',
          replies: ['Section 8, exposure controls and protective equipment', 'Section 1, the product name', 'Section 13, disposal', 'The label’s color'],
          right: 0,
          why: 'Section 8 lists the protective equipment. Section 2 tells you the hazards that make it necessary. Never go by the color of a bottle.',
        },
      },
      {
        say: 'Dana’s first job is a dilution. The stain stock is 1%. She wants 100 mL of a 0.1% stain for the slides. One formula does all dilutions.',
        board: {
          title: 'Dilution: C1 × V1 = C2 × V2',
          lines: [
            'C is concentration, V is volume',
            'Stock C1 = 1%, wanted C2 = 0.1%, V2 = 100 mL',
            '1% × V1 = 0.1% × 100 mL, so V1 = 10 mL',
            'Take 10 mL of stock, add water up to 100 mL',
          ],
        },
      },
      { say: 'Why dilute at all? A stain that is too strong can hide the detail it is meant to show. Labs keep a strong stock and dilute it to working strength.' },
      { say: 'The commonest slip is adding 100 mL of water to the 10 mL of stock. Then you have 110 mL at the wrong strength. You top up to the 100 mL line.' },
      {
        check: {
          ask: 'You have a 5% stock and want 50 mL of a 2% solution. How much stock do you take, before topping up with water to 50 mL?',
          replies: ['100 mL', '2 mL', '25 mL', '20 mL'],
          right: 3,
          why: 'C1 × V1 = C2 × V2 gives 5 × V1 = 2 × 50, so V1 = 100 ÷ 5 = 20 mL. Take 20 mL, then add water up to 50 mL.',
        },
      },
      {
        say: 'Third, the notebook. A lab notebook is a record someone else can follow, and sometimes a legal one. It is written as you work, in ink.',
        board: {
          title: 'A good notebook entry',
          lines: [
            'Date, your name, and the goal',
            'What you used, with amounts and lot numbers',
            'What you did, step by step, as you did it',
            'What you saw, with numbers and units',
            'Problems, and what you did about them',
          ],
        },
      },
      { say: 'Made a mistake? Put one line through it, add your initials and the date, and write the right thing beside it. Never erase, never tear out a page.' },
      {
        check: {
          ask: 'You write 5 mL in your notebook, then realize it was 10 mL. What should you do?',
          replies: ['Tear the page out and rewrite it neatly', 'Erase it and write 10 mL', 'Cross it out with one line, initial it, and write 10 mL', 'Leave it, since you know the truth'],
          right: 2,
          why: 'A single struck line keeps the original readable and shows the correction was honest. Erasing or removing a page looks like hiding something.',
        },
      },
      {
        lab: {
          title: 'A wet mount, by the book',
          at: 1,
          intro: 'Come over to the microscopes. Dana wants the diluted stain tried on an onion skin slide. Follow the SOP, step by step, and keep your notebook open.',
          steps: [
            {
              do: 'Read the SOP and the stain’s SDS before you start',
              ask: 'The stain’s SDS says to wear goggles and gloves. Which section lists protective equipment?',
              replies: ['Section 8, exposure controls and personal protection', 'Section 13, disposal', 'Section 1, identification'],
              right: 0,
              why: 'Section 8 lists protective equipment. You check it before you open the bottle.',
            },
            {
              do: 'Put on goggles and gloves, then make the dilution',
              see: 'You measure 10 mL of the 1% stock into a cylinder and add water up to the 100 mL line. You label the bottle: 0.1% stain, the date, your initials.',
            },
            {
              do: 'Make a wet mount of onion skin with a drop of the stain',
              see: 'You lay a thin onion skin in a drop of stain and lower a coverslip at an angle so no bubbles are trapped. Blue nuclei show at once.',
            },
            {
              do: 'Write up your notebook entry',
              ask: 'You wrote 5 mL where it should say 10 mL. What do you do?',
              replies: ['Cross it out with one line, write 10 mL and initial it', 'Scribble it out so the page looks neat', 'Tear the page out and start again'],
              right: 0,
              why: 'One line keeps the old figure legible and shows an honest correction. A hidden change looks like a faked record.',
            },
          ],
          record: 'In your own words: why does a lab insist on ink, dated entries and one line through mistakes?',
          after: 'Careful, labeled and recorded. That is what an employer wants from a new lab assistant on day one.',
        },
      },
      {
        say: 'Last, tell Dana. A short email names what you did, what you found with numbers, anything odd, and what you need from her.',
        board: {
          title: 'The report email',
          lines: [
            'A subject that says it: Stain dilution and slide check',
            'First: what you did',
            'Second: what you found, with numbers',
            'Third: anything unusual',
            'Last: what you need from her',
          ],
        },
      },
      { say: 'For example: Dana, I made 100 mL of 0.1% stain from the 1% stock, 10 mL plus water. Onion nuclei stained blue. Please log the stock’s lot number.' },
      {
        solve: {
          title: 'How much stock?',
          prompt: 'You need 250 mL of a 0.2% stain and the stock is 2%. How many mL of stock do you measure out before topping up with water to 250 mL?',
          answer: 25,
          tolerance: 0.1,
          unit: 'mL',
          hints: [
            'Use C1 × V1 = C2 × V2 with C1 = 2%, C2 = 0.2% and V2 = 250 mL.',
            '2 × V1 = 0.2 × 250 = 50, so V1 is 50 ÷ 2.',
          ],
          solution: '2 × V1 = 0.2 × 250 = 50, so V1 = 25 mL of stock. Add water up to the 250 mL mark, 225 mL of it.',
          after: 'Twenty-five mL of stock. A tenth of the volume, as the strengths suggested.',
        },
      },
      {
        solve: {
          title: 'Two ten-fold steps',
          prompt: 'A sample is diluted 1 part in 10, and then that tube is diluted 1 part in 10 again. The final dilution is 1 part in how many?',
          answer: 100,
          hints: [
            'Each step makes the sample ten times weaker.',
            'Two steps of ten: multiply them.',
          ],
          solution: 'The dilution factors multiply: 10 × 10 = 100. The final tube is 1 part in 100, which labs write as 1:100.',
          after: 'A serial dilution. Microbiology labs run chains of these every day.',
        },
      },
      {
        note: {
          prompt: 'Write the report email to Dana in your own words: three or four short sentences.',
          example: 'Dana, I made 100 mL of 0.1% stain from the stock (10 mL plus water) and stained an onion slide. Nuclei showed clearly. No problems. Please log the lot number.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read the SOP and the SDS first, and put on your PPE before you open anything.',
      'For dilutions, C1 × V1 = C2 × V2, then top up to the final volume, not by that much extra.',
      'A notebook entry is dated, in ink, written as you work, with one line through any mistake.',
      'Report in a short email: what you did, what you found with numbers, anything odd, what you need.',
    ],
    words: [
      { term: 'SOP', means: 'standard operating procedure: a lab’s written step-by-step method' },
      { term: 'SDS', means: 'safety data sheet: a chemical’s hazards, first aid, handling and disposal' },
      { term: 'PPE', means: 'personal protective equipment such as goggles, gloves and a lab coat' },
      { term: 'dilution', means: 'making a solution weaker by adding more solvent' },
      { term: 'lab notebook', means: 'the dated, permanent record of what you did and saw' },
      { term: 'serial dilution', means: 'a chain of equal dilution steps, each starting from the last tube' },
    ],
    homework: {
      deed: 'Read the safety data sheet for a product in your home',
      how: 'Pick one cleaning product you own, such as dish soap or a bathroom cleaner (never mix cleaners together). 1) Search its name and brand plus SDS and open the manufacturer’s sheet. 2) Copy down sections 2 (hazards), 4 (first aid) and 8 (protective equipment) in your own words. 3) Write one change you would make to how you store or use it. 4) Write a notebook-style entry with the date, what you did and what you found. Save the page.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bio101-10',
    title: 'On the job: growth data in a spreadsheet',
    minutes: 13,
    goals: [
      'Set up measurements in a spreadsheet and use AVERAGE, MIN and MAX',
      'Report a difference as a percent of the right baseline',
      'Say what a small data set can and cannot show',
    ],
    steps: [
      {
        say: 'Marta runs a small greenhouse that sells lettuce. She asks: do seedlings grow taller with 16 hours of light a day than with 12? She has measurements.',
        board: {
          title: 'BIO 101 · Lesson 10: Growth data',
          lines: [
            'Setting up a sheet',
            'Mean, range and percent difference',
            'A clear chart, an honest answer',
            'At the glasshouse door: two trays',
          ],
        },
      },
      { say: 'Before the spreadsheet, check the data. Six plants a tray, heights in centimeters, one number per plant, all measured the same way on the same day.' },
      {
        say: 'Open Excel or Google Sheets. One row for each plant, one column for each group. Units go in the header, so the cells hold only numbers.',
        board: {
          title: 'Setting up the sheet',
          lines: [
            'Row 1: headers with units (12 h, cm)',
            'One row per plant, numbers only in the cells',
            'No blank rows inside the data',
            'Never type over your raw numbers',
          ],
        },
      },
      {
        say: 'The 12-hour tray reads 7, 8, 9, 8, 7 and 9 centimeters. The AVERAGE formula adds them and divides by the count: 48 ÷ 6 is 8 centimeters.',
        board: {
          title: 'Formulas that matter',
          lines: [
            '=AVERAGE(B2:B7) gives the mean',
            '=MIN(B2:B7) and =MAX(B2:B7) give the range',
            '=COUNT(B2:B7) says how many plants',
            '=(C9-B9)/B9 gives the change from B to C',
          ],
        },
      },
      { say: 'A mean alone hides the spread. Report the range as well. For the 12-hour tray it runs from 7 to 9 centimeters, so Marta can see how much plants vary.' },
      { say: 'The 16-hour tray reads 9, 10, 11, 9, 10 and 11. That mean is 60 ÷ 6, or 10 centimeters, with a range of 9 to 11. The ranges touch at 9.' },
      { say: 'The difference is 2 centimeters. As a percent, divide it by the baseline you are comparing against, the 12-hour tray: 2 ÷ 8 is 0.25, or 25% taller.' },
      {
        check: {
          ask: 'Tray A has a mean of 20 g and tray B a mean of 25 g. By what percent is B heavier than A?',
          replies: ['20%', '5%', '25%', '125%'],
          right: 2,
          why: 'The difference is 5 g, and the baseline is A at 20 g. 5 ÷ 20 = 0.25, or 25%. Dividing by the larger number gives the wrong answer, 20%.',
        },
      },
      {
        say: 'A chart helps Marta see it. A bar chart of the two means, with the unit on the vertical axis, a title that states the finding, and the groups named.',
        board: {
          title: 'A clear chart',
          lines: [
            'Title says the finding, not just "Data"',
            'Label both axes, with units',
            'Start the vertical axis at zero for bars',
            'Show the range as bars or list it beside',
          ],
        },
      },
      {
        check: {
          ask: 'Bars show means of 8 cm and 10 cm, but the vertical axis starts at 7 cm, so one bar looks three times as tall. What is wrong?',
          replies: ['Nothing, it makes the difference clear', 'The bars should be wider', 'The truncated axis exaggerates the difference', 'The axis should be in meters'],
          right: 2,
          why: 'Bars show size by their length, so cutting off the bottom exaggerates the gap. Start at zero, and the 25% difference looks like 25%.',
        },
      },
      { say: 'Always scan for typos. A plant entered as 90 centimeters instead of 9 would wreck the mean. A quick look at MIN and MAX finds it.' },
      { say: 'A real outlier is different: a plant that really was tiny. Keep it in, flag it, and say so. Never delete a number just because it spoils the pattern.' },
      {
        check: {
          ask: 'One seedling in a tray is far shorter than the rest, and you cannot find any measuring error. What do you do?',
          replies: ['Delete it so the mean looks cleaner', 'Change it to the average of the others', 'Keep it in, flag it and say so in the report', 'Remove the whole tray'],
          right: 2,
          why: 'Removing data you dislike is a form of cheating, even with good intentions. If you have a real reason to exclude a value, report it with the reason.',
        },
      },
      { say: 'Be honest about the limits. Six plants a tray, one greenhouse, one batch. It suggests that more light helps, it does not prove it.' },
      {
        lab: {
          title: 'Measure two trays',
          at: 2,
          intro: 'Come over to the glasshouse door. Hassan has two trays of seedlings, one on the shaded bench and one in full light. Measure five from each.',
          steps: [
            {
              do: 'Measure the tallest leaf tip of each plant with a ruler',
              ask: 'Why measure from the soil to the same point on every plant?',
              replies: ['So that every number means the same thing', 'To make the plants grow', 'It makes the ruler more accurate'],
              right: 0,
              why: 'If one plant is measured to its tip and another to a leaf base, the numbers cannot be compared. Fix the method before you start.',
            },
            {
              do: 'Record the shaded tray in your sheet',
              see: 'You enter 5, 6, 6, 7 and 6 centimeters in column B. Your sheet shows a mean of 6.',
            },
            {
              do: 'Record the full-light tray',
              see: 'You enter 8, 9, 8, 9 and 6 centimeters in column C. The last plant is much shorter, and Hassan says it was damaged when it was transplanted.',
            },
            {
              do: 'Work out the mean of the light tray',
              ask: 'What is the mean of 8, 9, 8, 9 and 6?',
              replies: ['8', '40', '6'],
              right: 0,
              why: 'The total is 40 and there are five plants, so the mean is 8. Keep the 6 in with a note that it was damaged. If you drop it, say so and give both means, 8 and 8.5.',
            },
          ],
          record: 'In your own words: what would you tell Marta about the damaged plant when you report the result?',
          after: 'Clean data, a flagged oddity, and a mean you can defend. That is real lab and greenhouse work.',
        },
      },
      {
        say: 'Now the answer to Marta. Lead with it, give the numbers, and say how sure you are.',
        board: {
          title: 'The message to Marta',
          lines: [
            'Answer first: taller under 16 hours of light',
            'Numbers: 10 cm against 8 cm, 25% taller',
            'Limits: six plants a tray, one batch',
            'Next step: repeat with more trays before changing the lights',
          ],
        },
      },
      {
        solve: {
          title: 'Mean height',
          prompt: 'A tray of five lettuce seedlings measures 11, 14, 12, 13 and 15 centimeters. What is the mean height?',
          answer: 13,
          tolerance: 0.1,
          unit: 'cm',
          hints: [
            'Add the five heights, then divide by five.',
            '11 + 14 + 12 + 13 + 15 = 65.',
          ],
          solution: 'The total is 65 cm, and 65 ÷ 5 = 13 cm. The range is 11 to 15 cm.',
          after: 'Thirteen. In a sheet that is =AVERAGE of the five cells.',
        },
      },
      {
        solve: {
          title: 'Percent difference',
          prompt: 'The usual tray has a mean height of 13 cm. A new tray under a different light has a mean of 15.6 cm. By what percent is the new tray taller than the usual one?',
          answer: 20,
          tolerance: 0.1,
          unit: '%',
          accept: ['0.2', '20%'],
          hints: [
            'The baseline is the usual tray, 13 cm. Find the difference first.',
            '15.6 − 13 = 2.6 cm, and now divide by 13.',
          ],
          solution: 'The difference is 15.6 − 13 = 2.6 cm. Divide by the baseline: 2.6 ÷ 13 = 0.2, which is 20%.',
          after: 'Twenty percent taller than the usual tray.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what can six plants a tray show about light and growth, and what can they not show?',
          look: ['suggest', 'small', 'sample', 'prove', 'repeat'],
          model: 'Six plants a tray suggest that more light helps, because the means differ and the ranges barely overlap. But the sample is small and from one batch, so it cannot prove it. Repeating with more trays would make it stronger.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Put units in the header, one number per cell, one row per plant, and keep the raw data untouched.',
      'AVERAGE, MIN and MAX give the mean and range; report both.',
      'Percent difference divides the change by the baseline you compare against.',
      'Chart honestly, flag odd values instead of deleting them, and say a small sample suggests, not proves.',
    ],
    words: [
      { term: 'spreadsheet', means: 'a grid of rows and columns for data and formulas, such as Excel or Google Sheets' },
      { term: 'mean', means: 'the total of the values divided by how many there are' },
      { term: 'range', means: 'the lowest and highest values in a set' },
      { term: 'baseline', means: 'the starting or usual value you compare a change against' },
      { term: 'outlier', means: 'a value far from the others in a set' },
      { term: 'sample size', means: 'how many individuals were measured' },
    ],
    homework: {
      deed: 'Measure ten leaves and analyze them in a spreadsheet',
      how: 'Pick one plant species near you, such as a tree, a hedge or a potted plant, and use a ruler. 1) Measure ten leaves in millimeters from base to tip, the same way each time. 2) Enter them in Google Sheets or Excel, one per row, with a unit in the header. 3) Use AVERAGE, MIN, MAX and COUNT. 4) Make a bar chart of the mean with a clear title and labeled axis. 5) Write two sentences on the spread. Save the sheet or a screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bio101-11',
    title: 'On the job: DNA evidence and chain of custody',
    minutes: 14,
    goals: [
      'Describe how a lab protects evidence and prevents contamination',
      'Compare DNA profiles and use the product rule to say how rare one is',
      'Word a conclusion honestly and know the privacy rules around DNA',
    ],
    steps: [
      {
        say: 'A state crime lab receives two things: a swab from a broken window and a cheek swab from a suspect. You are the technician. Nobody is guilty yet.',
        board: {
          title: 'BIO 101 · Lesson 11: DNA evidence',
          lines: [
            'Chain of custody and contamination',
            'STR profiles, matches and exclusions',
            'The product rule for how rare a profile is',
            'Honest wording, and DNA privacy',
          ],
        },
      },
      { say: 'Your job is to be careful and to be honest. The DNA itself is only half of it. A perfect result from a badly kept sample is worth very little.' },
      { say: 'Step one is chain of custody. Every item gets a label, and a form records each person who held it: who, when, what, and a signature at every handoff.' },
      { say: 'A gap in that record, such as a swab left on a bench overnight unsigned, lets a lawyer ask if it was swapped. It can make the result useless.' },
      { say: 'Step two is contamination control: fresh gloves each sample, a cleaned bench, one sample open at a time, and a negative control tube with no sample.' },
      {
        check: {
          ask: 'A negative control tube, with no sample in it, shows a DNA profile. What does that tell you?',
          replies: ['The method is working perfectly', 'The suspect was there', 'The control was too clean', 'Something contaminated the run, so the results cannot be trusted'],
          right: 3,
          why: 'A blank should show nothing. If it shows DNA, something got in, and every sample in that run is in doubt until the cause is found.',
        },
      },
      { say: 'The tiny amount of DNA is then copied millions of times by PCR, which uses cycles of heat and DNA polymerase, the enzyme you met in lesson three.' },
      {
        say: 'Labs compare short tandem repeats, STRs. An STR is a short pattern, such as GATA, repeated at a fixed spot. The repeat count differs between people.',
        board: {
          title: 'An STR profile',
          lines: [
            'Locus 1: 12, 14',
            'Locus 2: 9, 10',
            'Locus 3: 15, 16',
            'Two numbers a locus: one from each parent',
          ],
        },
      },
      { say: 'A locus is a named location. You carry two numbers at each one. A profile is the list of those pairs. A standard U.S. set has about twenty loci.' },
      {
        check: {
          ask: 'Evidence shows 12, 14 at one locus. A suspect shows 12, 15 at the same locus. What follows?',
          replies: ['The suspect matches at that locus', 'The suspect is excluded as the source', 'The test must be repeated', 'The suspect is related to the source'],
          right: 1,
          why: 'One clear difference at one locus is enough to exclude, assuming no error or mixture. A match needs every locus to agree.',
        },
      },
      {
        say: 'When every locus agrees, the lab asks how rare the profile is. It multiplies the chances for each locus, since the loci are inherited independently.',
        board: {
          title: 'The product rule for a profile',
          lines: [
            'Locus 1 pair occurs in 1 in 10 people',
            'Locus 2 pair occurs in 1 in 20',
            'Locus 3 pair occurs in 1 in 50',
            'Together: 10 × 20 × 50 = 1 in 10,000',
          ],
        },
      },
      { say: 'Real casework uses many more loci, so the figure becomes enormous. Even so, identical twins share a profile, and close relatives share many numbers.' },
      {
        check: {
          ask: 'A three-locus profile occurs in 1 in 1,000 people. A fourth locus, independent, occurs in 1 in 10. What is the combined rarity?',
          replies: ['1 in 100', '1 in 1,010', '1 in 10,000', '1 in 10'],
          right: 2,
          why: 'Independent chances multiply: 1,000 × 10 = 10,000. Each locus you add makes a chance match rarer, which is why labs use so many.',
        },
      },
      { say: 'What can the report say? That the profile is consistent with the suspect, and how rare it is. It cannot say how the DNA got there, or who is guilty.' },
      { say: 'Privacy matters too. In the U.S., a 2008 law, GINA, stops health insurers and most employers using genetic data against you. Not life insurance.' },
      {
        lab: {
          title: 'Compare the profiles',
          at: 0,
          intro: 'Come to the demonstration table. The evidence profile and two suspects’ profiles are laid out on cards. Compare them, locus by locus.',
          steps: [
            {
              do: 'Read the evidence profile',
              see: 'Evidence: locus 1 is 12, 14. Locus 2 is 9, 10. Locus 3 is 15, 16.',
            },
            {
              do: 'Compare suspect A',
              ask: 'Suspect A reads 12, 14 · 9, 10 · 15, 16. What is the result?',
              replies: ['A is not excluded: all three loci agree', 'A is excluded at locus 2', 'A is guilty'],
              right: 0,
              why: 'Every locus agrees, so A is not excluded and the profile is consistent with A. That is not the same as guilt.',
            },
            {
              do: 'Compare suspect B',
              ask: 'Suspect B reads 12, 14 · 9, 9 · 15, 16. What is the result?',
              replies: ['B matches, as two of three loci agree', 'B is excluded at locus 2', 'The test is useless'],
              right: 1,
              why: 'At locus 2 the evidence has 9 and 10, but B has 9 and 9. One difference excludes B. Two out of three is not a match.',
            },
            {
              do: 'Choose the wording for the report on A',
              ask: 'Which sentence belongs in the report?',
              replies: ['A left the swab, proven', 'The profile is consistent with A', 'A was at the window'],
              right: 1,
              why: 'The lab can say the profile is consistent with A, with a rarity figure. It cannot say who left it or where anyone was.',
            },
          ],
          record: 'In your own words: why does one difference exclude a person but all matching loci do not prove guilt?',
          after: 'That is the logic of a real DNA report: exclusions are firm, and a match is a figure, not a verdict.',
        },
      },
      {
        say: 'Now the sentence the lab would sign. It states the result, gives the figure and keeps to what the test can show.',
        board: {
          title: 'The result statement',
          lines: [
            'The evidence profile is consistent with A',
            'B is excluded at locus 2',
            'Chance a random person matches: 1 in 10,000',
            'The lab cannot say how the DNA got there',
          ],
        },
      },
      {
        solve: {
          title: 'How rare is the profile?',
          prompt: 'A profile matches at four loci, and the chances of those loci are 1 in 5, 1 in 10, 1 in 20 and 1 in 25. A random unrelated person would match with a chance of 1 in what?',
          answer: 25000,
          hints: [
            'The loci are inherited independently, so multiply the denominators.',
            '5 × 10 = 50, then 50 × 20 = 1,000, then 1,000 × 25.',
          ],
          solution: 'Independent chances multiply: 5 × 10 × 20 × 25 = 25,000. The random match chance is 1 in 25,000.',
          after: 'One in twenty-five thousand with four loci. Real profiles have many more.',
        },
      },
      {
        solve: {
          title: 'Could he be the father?',
          prompt: 'A child reads 12, 14 at a locus and the mother reads 12, 13. A man reads 14, 16. Can he be the biological father at this locus? Answer yes or no.',
          answer: 'yes',
          accept: ['Yes', 'YES', 'y'],
          hints: [
            'The child gets one number from each parent. The mother can account for one.',
            'The child’s 12 can come from the mother, leaving the 14 to come from the father.',
          ],
          solution: 'The child’s 12 can come from the mother, which leaves 14 from the father. The man carries a 14, so he is not excluded at this locus. One locus alone proves nothing.',
          after: 'Not excluded here. A real test checks many loci before it says anything.',
        },
      },
      {
        note: {
          prompt: 'Write a two-sentence result statement for suspect A in your own words, as the lab would sign it.',
          example: 'The evidence profile is consistent with suspect A at all three loci tested. The chance a random unrelated person matches is about 1 in 10,000 in this example.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Chain of custody records every handoff, and a gap can make evidence useless.',
      'Fresh gloves, a clean bench and a negative control guard against contamination.',
      'STR profiles list two repeat numbers at each locus; one difference excludes, and all matching gives a figure, not a verdict.',
      'Multiply independent loci for rarity; word it as consistent with, never as guilty, and respect genetic privacy.',
    ],
    words: [
      { term: 'chain of custody', means: 'the record of everyone who held a piece of evidence and when' },
      { term: 'contamination', means: 'unwanted DNA getting into a sample' },
      { term: 'negative control', means: 'a tube with no sample that should show nothing' },
      { term: 'PCR', means: 'a method that copies a stretch of DNA millions of times with heat cycles' },
      { term: 'STR', means: 'a short pattern repeated a different number of times in different people' },
      { term: 'locus', means: 'a named location in the DNA' },
      { term: 'exclusion', means: 'a result showing someone cannot be the source of a sample' },
    ],
    homework: {
      deed: 'Run a chain-of-custody drill and write a result statement',
      how: 'You need an envelope, tape, a pen and one other person. 1) Seal an ordinary object in the envelope, tape it, and label it with the date and your signature across the seal. 2) Make a log table with date, time, from, to, condition and signature. 3) Hand it to the other person, who checks the seal and signs, then hands it back with a second signature. 4) Using the lesson’s example profiles, write a two-sentence statement for suspect A and one for suspect B. Keep the log and the statements.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bio101-12',
    title: 'On the job: checking a claim and reporting it',
    minutes: 13,
    goals: [
      'Trace a headline back to its study and read an abstract',
      'Tell relative change from absolute change',
      'Write a short, honest reply to someone who relies on you',
    ],
    steps: [
      {
        say: 'Your manager at a health food store forwards a headline: "Supplement X cuts heart attack risk in half." She asks if it can go in the newsletter.',
        board: {
          title: 'BIO 101 · Lesson 12: Checking a claim',
          lines: [
            'Find the study behind the headline',
            'What the design can and cannot show',
            'Relative and absolute risk',
            'Reply to your manager',
          ],
        },
      },
      { say: 'This is among the most common science jobs anywhere. Someone sends you a claim, and you are the person who has to check it.' },
      {
        say: 'Step one: find the source. A headline is not a study. Search PubMed, the free index of biomedical papers from the U.S. National Library of Medicine.',
        board: {
          title: 'Read the abstract for',
          lines: [
            'Who: how many people, of what kind',
            'What: what was done, compared with what',
            'Outcome: what was measured, for how long',
            'Result: with numbers, not adjectives',
            'Who paid for it, and any conflicts',
          ],
        },
      },
      { say: 'Look for a comparison group. The strongest design randomly assigns people to the supplement or a placebo, a look-alike with nothing in it.' },
      { say: 'A study that only observes people can show a link. People who take supplements may also exercise more. Correlation is not causation.' },
      {
        check: {
          ask: 'A survey finds that people who take Supplement X have fewer heart problems. What can you conclude?',
          replies: ['X prevents heart problems', 'X users and non-users differ in this respect, but the cause is not shown', 'X causes heart problems', 'The survey must be wrong'],
          right: 1,
          why: 'A survey shows a link, not a cause. Users may differ in exercise, diet or income. Only a randomized comparison can better separate the supplement’s effect.',
        },
      },
      { say: 'Then size. Ten people is a hint and ten thousand is evidence. Ask whether other teams repeated it. A single study is a start, not a settled fact.' },
      {
        say: '"Cuts risk in half" is a relative figure. You also need the absolute one. Suppose the risk falls from 2 in 1,000 people to 1 in 1,000.',
        board: {
          title: 'Relative and absolute',
          lines: [
            'Risk before 2 in 1,000, after 1 in 1,000',
            'Relative reduction: 1 ÷ 2 = 50%',
            'Absolute reduction: 1 in 1,000 = 0.1 percentage points',
            'To help one person: 1,000 must take it',
          ],
        },
      },
      { say: 'Both are true, and the headline picks the bigger one. The absolute figure tells your reader what it means for them.' },
      {
        check: {
          ask: 'A risk falls from 5 in 100 to 4 in 100. What are the relative and absolute reductions?',
          replies: ['Relative 20%, absolute 1 percentage point', 'Relative 1%, absolute 20 percentage points', 'Relative 80%, absolute 1 percentage point', 'Relative 5%, absolute 4 percentage points'],
          right: 0,
          why: 'The drop is 1 in 100, which is 1 percentage point. Relative to the starting 5, that is 1 ÷ 5 = 20%.',
        },
      },
      { say: 'Check the limits section too. A result in older patients may not apply to teenagers. Ask whether the people studied look like your readers.' },
      { say: 'The safety side. A newsletter is not medical advice. Readers with health questions should ask a doctor or pharmacist. Never say it treats disease.' },
      {
        check: {
          ask: 'Which study design gives the strongest evidence that a supplement itself works?',
          replies: ['A story from one customer', 'A random trial with a placebo group', 'A survey of what people buy', 'A company’s own advert'],
          right: 1,
          why: 'Random assignment makes the groups alike except for the supplement, and the placebo means everyone expects a benefit equally. That separates the supplement’s effect.',
        },
      },
      { say: 'In the U.S., claims that a supplement treats or prevents disease are tightly regulated. Ask your manager to have the wording checked before printing.' },
      {
        say: 'Now the reply. Short, plain and honest about how sure you are.',
        board: {
          title: 'The reply to your manager',
          lines: [
            'Answer first: not yet, or yes with changes',
            'Two reasons, with numbers',
            'What would change your mind',
            'A safer wording you can offer',
          ],
        },
      },
      {
        solve: {
          title: 'How many must take it?',
          prompt: 'A trial finds the risk falls from 2.0% to 1.5%, an absolute drop of 0.5 percentage points. How many people must take the supplement for one person to benefit?',
          answer: 200,
          hints: [
            'The number needed is 1 divided by the absolute drop, written as a fraction.',
            '0.5 percentage points is 0.005. Compute 1 ÷ 0.005.',
          ],
          solution: 'The absolute drop is 0.005, as a fraction of people. 1 ÷ 0.005 = 200. About 200 people must take it for one to benefit.',
          after: 'Two hundred people for one benefit. A very different message from "cuts risk by a quarter".',
        },
      },
      {
        solve: {
          title: 'Relative reduction',
          prompt: 'A trial reports that the risk fell from 8 in 100 to 6 in 100. What is the relative reduction, in percent?',
          answer: 25,
          tolerance: 0.1,
          unit: '%',
          accept: ['0.25', '25%'],
          hints: [
            'The drop is 2 in 100. Divide the drop by the starting risk.',
            '2 ÷ 8 = 0.25.',
          ],
          solution: 'The risk fell by 2 out of a starting 8, so 2 ÷ 8 = 0.25, which is 25%. In absolute terms it fell 2 percentage points.',
          after: 'Twenty-five percent relative, two percentage points absolute. Say both.',
        },
      },
      { say: 'Your turn to write it. The first draft on the screen is the version that gets people into trouble. Fix it so it is honest, plain and useful.' },
      {
        code: {
          title: 'Reply to your manager',
          kind: 'write',
          prompt: 'Your manager wants to run the headline "Supplement X cuts heart attack risk in half." Write her a reply of three to five sentences: say whether to run it, give a reason that mentions the study, and suggest what to do instead.',
          starter: 'This study proves the supplement works, so we should run the headline. It cuts risk in half!',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Mentions the study', uses: 'study|trial|paper' },
            { name: 'Gives a reason with a number or a design point', uses: '\\d|placebo|control|random|sample|people' },
            { name: 'Does not say "proves"', lacks: '\\bproves?\\b' },
            { name: 'Sends readers to a doctor or pharmacist', uses: 'doctor|pharmacist' },
          ],
          hints: [
            'Start with your answer: for example, that you suggest holding the headline for now.',
            'Give one reason that mentions the study, such as that "cuts risk in half" is a relative figure and the absolute change may be small.',
            'Finish with a safer wording, and tell readers with health questions to ask a doctor or pharmacist.',
          ],
          solution: 'I suggest we hold the headline for now. The study found the risk fell from 2 in 1,000 to 1 in 1,000, so "cuts risk in half" is true only as a relative figure. It was also one small trial and has not been repeated. Instead we could say early research looks interesting, and tell readers to ask a doctor or pharmacist first.',
          review: 'Look for an answer given first, a reason that mentions the study and its numbers or design, honest hedging with no claim of proof, and a safe suggestion that sends readers to a doctor or pharmacist.',
          after: 'Clear, honest and kind to the reader. That is a reply any manager would be glad to get.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist of four questions to ask of any claim you are sent.',
          example: 'Where is the study? Who was compared with whom? How big was it? Is the number relative or absolute?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Trace a headline to its study on PubMed and read who was studied, what was compared, and the numbers.',
      'A randomized trial with a placebo group is the strongest design; a survey shows a link, not a cause.',
      'Relative change makes headlines; absolute change tells the reader what it means. Report both.',
      'Reply with the answer first, reasons with numbers, honest hedging and a safe wording; send health questions to a professional.',
    ],
    words: [
      { term: 'abstract', means: 'the short summary at the start of a research paper' },
      { term: 'placebo', means: 'a look-alike treatment with nothing active in it' },
      { term: 'randomized', means: 'people are assigned to groups by chance' },
      { term: 'correlation', means: 'two things that tend to go together, which may not cause one another' },
      { term: 'relative risk', means: 'a change in risk compared with the starting risk, as a percent' },
      { term: 'absolute risk', means: 'the actual chance, such as 2 in 1,000' },
    ],
    homework: {
      deed: 'Fact-check one health headline and send a short reply',
      how: 'Find one health headline from this week that claims a study found something. 1) Find the original paper or press release and note who was studied, how many, and the comparison. 2) Find the numbers and work out both relative and absolute change if they are given. 3) Write a reply of three or four sentences to a friend who sent it to you, saying how sure you are and why. 4) Send it, or save it. Keep the headline, the notes and your reply. Never give a person medical advice.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bio101-13',
    title: 'Project 1: plan a fair test of how seeds grow',
    minutes: 13,
    goals: [
      'Turn a curiosity into a testable question and a hypothesis',
      'List the variables, the sample size and the control for your test',
      'Build a data sheet and a safe schedule before you start',
    ],
    steps: [
      {
        say: 'Unit four is one project, start to finish: a fair test of how a growing condition changes seeds. Today you plan it; then you run it and show it.',
        board: {
          title: 'BIO 101 · Lesson 13: Plan the project',
          lines: [
            'The project: a fair test with cress or radish seeds',
            '13 plan · 14 do · 15 check · 16 show',
            'Today: question, hypothesis, variables, data sheet',
            'You keep it, and you show it',
          ],
        },
      },
      { say: 'Choose one thing to change, only one: light (window or dark cupboard), water (daily or every third day), or temperature (warm or cool).' },
      {
        say: 'Turn your choice into a question a number can answer. Vague questions give vague results. Name what you change and what you measure.',
        board: {
          title: 'A testable question',
          lines: [
            'Weak: Is light good for plants?',
            'Better: How tall is cress after 6 days in light and in dark?',
            'It names what changes and what is measured',
            'A number can answer it',
          ],
        },
      },
      { say: 'A hypothesis is a prediction with a reason: I predict dark seedlings will be taller after six days, because seedlings stretch to look for light.' },
      { say: 'Be ready to be wrong. A result that goes against your hypothesis is still a result, and it is often the more interesting one.' },
      {
        say: 'Now the variables. You measure two things: seeds sprouted of 20 by day 3, and the height of ten seedlings on day 6. All else is held the same.',
        board: {
          title: 'Variables for a light test',
          lines: [
            'Changed: light (window or dark cupboard)',
            'Measured: sprouted out of 20 (day 3); height in mm (day 6)',
            'Held the same: seed packet, towel, water, dish',
            'Same room temperature, as far as you can',
          ],
        },
      },
      {
        check: {
          ask: 'In your light test, one dish goes on a windowsill and one in a cupboard, but the windowsill is warmer. What is the problem?',
          replies: ['Temperature changed along with light, so it is a second variable', 'Nothing, windows are fine', 'The cupboard dish needs more seeds', 'The windowsill dish is the control'],
          right: 0,
          why: 'If the windowsill is warmer, a difference in growth could be heat rather than light. Pick two places at similar temperatures, or measure both and say so.',
        },
      },
      { say: 'Sample size: 20 seeds in each dish, and two dishes in each group. Buy a quarter more seeds than you need, because a few will be damaged.' },
      {
        check: {
          ask: 'Why use two dishes for each condition and not just one?',
          replies: ['It makes the experiment look bigger', 'Two dishes use more water', 'One odd dish could fool you, and two show if they agree', 'Seeds grow better in pairs'],
          right: 2,
          why: 'If one dish is knocked over or dries out, a single-dish result is spoiled. Two dishes per group let you see whether the result repeats.',
        },
      },
      { say: 'Your control is the usual condition, the light dishes here. Label the dishes with tape before any seed goes in: A1, A2 for light, B1, B2 for dark.' },
      { say: 'Safety first. Wash your hands afterward and never eat what you grow, because raw sprouts can carry germs. Keep dishes off table edges and sockets.' },
      {
        say: 'Build your data sheet now, before you have any data. It is a promise to write everything down, including what looks wrong.',
        board: {
          title: 'Your data sheet',
          lines: [
            'Columns: dish, day, date, sprouted of 20, heights (mm), notes',
            'One row per measurement, in ink or a spreadsheet',
            'Units in the headers',
            'A notes column for anything odd',
          ],
        },
      },
      { say: 'Plan the days. Day 0 you set up, day 3 you count sprouts, day 6 you measure ten seedlings in each dish. Put them in your calendar as appointments.' },
      { say: 'Think ahead about what could go wrong: a dish drying out, mold, a spill. Decide now that you will record problems, never hide them.' },
      {
        check: {
          ask: 'Which of these is the best testable question for a seed project?',
          replies: ['Do plants like music?', 'How many of 20 radish seeds sprout in 3 days at room temperature and in a cold room?', 'Are plants alive?', 'Is water good for seeds?'],
          right: 1,
          why: 'It names what changes (temperature) and a number to measure (seeds sprouted of 20, in 3 days). The others are too vague to answer with a count.',
        },
      },
      {
        solve: {
          title: 'How many seeds?',
          prompt: 'You will use 20 seeds a dish, two dishes in each of two groups, and you want 25% spare. How many seeds should you get?',
          answer: 100,
          hints: [
            'First count the seeds you will actually plant: dishes times seeds.',
            '4 dishes × 20 = 80. A quarter more is 80 × 1.25.',
          ],
          solution: '2 groups × 2 dishes × 20 seeds = 80 seeds. A quarter more is 80 × 1.25 = 100 seeds.',
          after: 'A hundred seeds. A small packet covers it.',
        },
      },
      {
        code: {
          title: 'Your question and hypothesis',
          kind: 'write',
          prompt: 'Write the question and hypothesis for your own seed project in two to four sentences. Name what you change, what you measure and your prediction with a reason.',
          starter: 'Is light good for plants?',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Says what you will measure', uses: 'tall|height|sprout|germinat|mm|millimeter|centimeter' },
            { name: 'Makes a prediction', uses: 'predict|expect|think' },
            { name: 'Gives a reason with "because"', uses: 'because' },
          ],
          hints: [
            'Start with a question that names the thing you change and the thing you measure, such as height after six days.',
            'Then write "I predict …" and finish with "because …" and your reason.',
          ],
          solution: 'How tall are cress seedlings after six days on a sunny windowsill compared with a dark cupboard? I predict the seedlings in the dark will be taller, because they stretch to look for light. I also expect about the same number of seeds to sprout in both places.',
          review: 'Look for a question that names what is changed and what is measured, a clear prediction, and a reason given with because. The question should be answerable with a number.',
          after: 'That is a plan someone could test. Keep it. It goes at the top of your report.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you change only one thing, and why use two dishes for each condition?',
          look: ['one', 'variable', 'fair', 'dish', 'repeat'],
          model: 'Changing only one thing means any difference in the result must come from that thing. Two dishes per condition show whether the result repeats, so one odd dish cannot fool me.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A testable question names what you change and the number you measure.',
      'A hypothesis is a prediction with a reason, and a wrong one is still a result.',
      'Plan one changed variable, held-steady variables, two dishes a group and spare seeds.',
      'Build the data sheet and schedule first, think of safety, and never eat the sprouts.',
    ],
    words: [
      { term: 'hypothesis', means: 'a prediction you can test, with a reason' },
      { term: 'testable question', means: 'a question a measurement can answer' },
      { term: 'sample size', means: 'how many seeds, plants or trials you test' },
      { term: 'replicate', means: 'a repeat of the same condition, such as a second dish' },
      { term: 'germination', means: 'a seed sprouting, when its root breaks through' },
    ],
    homework: {
      deed: 'Write the plan for my seed experiment',
      how: 'Make a one-page plan on paper or in a document. 1) Choose one condition to change: light, water or temperature. 2) Write your question and your hypothesis with a reason. 3) List what is changed, what is measured, and what is held the same. 4) Plan 20 seeds a dish and two dishes a group, with the dates for day 0, 3 and 6. 5) Draw your blank data sheet. 6) Get cress or radish seeds, tape, a ruler and four shallow dishes or lids. Do not eat the sprouts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bio101-14',
    title: 'Project 2: set it up and take your measurements',
    minutes: 13,
    goals: [
      'Set up and label the dishes so the test is fair',
      'Count germination and measure seedlings by a fixed rule',
      'Record every number, odd ones included, as you go',
    ],
    steps: [
      {
        say: 'Today you run it. A good experiment is mostly steady habits: label, measure the same way, write it down at once. Nothing fancy.',
        board: {
          title: 'BIO 101 · Lesson 14: Do the project',
          lines: [
            'Set up in the right order',
            'Daily checks, day 3 counts, day 6 measures',
            'Rules for counting and measuring',
            'At the glasshouse door: Hassan’s seed dishes',
          ],
        },
      },
      {
        say: 'Set up in this order and you will not mix anything up. Label first, then add the same damp towel and the same measured water to each dish.',
        board: {
          title: 'Setup order',
          lines: [
            'Label four dishes: A1, A2 (light), B1, B2 (dark)',
            'Same paper towel in each, same measured water',
            '20 seeds a dish, one layer, not touching',
            'A dishes in the light, B dishes in the dark',
          ],
        },
      },
      { say: 'Count the seeds as you lay them. Cress seeds are tiny, so tip them onto a plate and count out 20 with a toothpick. Never guess the number.' },
      { say: 'Put the A dishes in your light place and the B dishes in a dark place, like a closed cupboard. Write the date, the time and each place on the sheet.' },
      { say: 'Cress and radish usually sprout within a few days, so day 3 is a good time to count. A slower seed would need a later count, set in advance.' },
      { say: 'Each day, look for two minutes. Keep the towels equally damp, write the day, and note anything odd. Do not leave the dark dishes out in the light.' },
      { say: 'On day 3, count the sprouted seeds in each dish. Set the rule first: a seed counts as sprouted once its root has broken through the coat.' },
      {
        say: 'Germination percent is the sprouted seeds divided by the seeds planted, times 100. Seventeen sprouted out of 20 is 85 percent.',
        board: {
          title: 'Two numbers to work out',
          lines: [
            'Germination % = sprouted ÷ planted × 100',
            '17 ÷ 20 = 0.85, so 85%',
            'Mean height = total of heights ÷ how many',
            'Both come from numbers you wrote in ink',
          ],
        },
      },
      {
        check: {
          ask: 'In dish A1, 14 of 20 seeds sprouted by day 3. What is the germination percent?',
          replies: ['14%', '60%', '70%', '86%'],
          right: 2,
          why: '14 ÷ 20 = 0.70, which is 70%. The percent is out of the 20 planted, not out of some other number.',
        },
      },
      {
        say: 'On day 6, measure ten seedlings in each dish from the towel to the highest tip, in millimeters, with a ruler held against them.',
        board: {
          title: 'Measuring rules',
          lines: [
            'Measure in mm from the towel to the highest tip',
            'Pick ten by a rule, like every third seedling',
            'Never pick the tallest, or the best-looking',
            'Write each number in ink, at once',
          ],
        },
      },
      {
        check: {
          ask: 'You measure only the five tallest seedlings in a dish because they are easy to see. Why is this a problem?',
          replies: ['It saves time, so it is fine', 'It makes the ruler less accurate', 'It biases the mean upward, so the results are not fair', 'It breaks the dish'],
          right: 2,
          why: 'Choosing the tallest pushes the mean up, and you might do it to one group more than the other. A fixed rule, like every third seedling, keeps the choice out of your hands.',
        },
      },
      { say: 'Hold the ruler flat against the towel and keep your eye level with the tip. Looking from above or below can shift a reading by a millimeter or two.' },
      { say: 'Write each number in ink the moment you measure it. If one looks wrong, measure again and write both. If a dish is knocked over, write that down too.' },
      {
        say: 'Take a photo at each check with a ruler and the dish label in the frame. Photos are evidence, and they will make your report much better.',
        board: {
          title: 'A good record',
          lines: [
            'Date and time on every entry',
            'Raw numbers first, then any calculations',
            'A note for every oddity',
            'A photo with a ruler and the label in view',
          ],
        },
      },
      {
        check: {
          ask: 'On day 4, you find mold in dish B2. What is the best thing to do?',
          replies: ['Quietly delete its row from your sheet', 'Write it in the notes, keep the other dishes’ data, and discard the dish carefully', 'Swap in a different dish and say nothing', 'Eat the sprouts to test them'],
          right: 1,
          why: 'Report problems, never hide them. Keep the data you have, note what happened, and wash your hands after handling the moldy dish. Never eat sprouts from a dish with mold.',
        },
      },
      {
        lab: {
          title: 'Set up and measure seed dishes',
          at: 2,
          intro: 'Come over to the glasshouse door. Hassan has dishes of cress seeds at each stage of the project. Do each step the way you will at home.',
          steps: [
            {
              do: 'Label the dishes before you add anything',
              ask: 'Why label the dishes first?',
              replies: ['So no dish can be mixed up later', 'It makes the seeds grow', 'It saves tape'],
              right: 0,
              why: 'Once seeds and water are in, unlabeled dishes look the same. Labeling first means every number you write belongs to the right dish.',
            },
            {
              do: 'Lay a damp towel and count out 20 seeds',
              see: 'Hassan wets the towel with a measured 20 mL of water in each dish, then spreads 20 seeds in one layer, not touching.',
            },
            {
              do: 'Put one pair of dishes in the light and one pair in the dark',
              see: 'The A dishes go on the bench by the glass. The B dishes go in a cupboard. Hassan writes the date and time on the sheet.',
            },
            {
              do: 'Day 3: count the sprouted seeds in dish A1',
              ask: 'Seventeen of 20 seeds have sprouted. What is the germination percent?',
              replies: ['85%', '17%', '20%'],
              right: 0,
              why: '17 ÷ 20 = 0.85, which is 85%. The 20 is the number planted.',
            },
            {
              do: 'Day 6: measure ten dark seedlings, every third one',
              see: 'You read 20, 24, 22, 21, 25, 23, 22, 20, 24 and 19 millimeters. They are pale and long, and bent over a little.',
            },
          ],
          record: 'In your own words: why is it better to choose which seedlings to measure by a rule, not by eye?',
          after: 'That is the whole method. Labeled dishes, a counting rule and numbers written in ink.',
        },
      },
      {
        solve: {
          title: 'Germination percent',
          prompt: 'In dish B1, 16 of the 20 seeds sprouted by day 3. What is the germination percent?',
          answer: 80,
          tolerance: 0.1,
          unit: '%',
          accept: ['0.8', '80%'],
          hints: [
            'Divide the sprouted seeds by the seeds planted.',
            '16 ÷ 20 = 0.8, then multiply by 100.',
          ],
          solution: '16 ÷ 20 = 0.8, and 0.8 × 100 = 80%.',
          after: 'Eighty percent. A normal figure for seeds that are a little old.',
        },
      },
      {
        solve: {
          title: 'Mean seedling height',
          prompt: 'You measure ten seedlings in a dish: 12, 15, 14, 11, 13, 15, 12, 14, 13 and 11 mm. What is the mean height?',
          answer: 13,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'Add all ten measurements together.',
            'They total 130, so divide by ten.',
          ],
          solution: 'The total is 12 + 15 + 14 + 11 + 13 + 15 + 12 + 14 + 13 + 11 = 130 mm. Divided by 10, the mean is 13 mm.',
          after: 'Thirteen millimeters. You will do this for each dish at home.',
        },
      },
      {
        note: {
          prompt: 'Write your day 0 notebook entry for the project: date, goal, what you set up, and anything odd.',
          example: 'Day 0, 6 May. Goal: does light change cress height? Set up 4 dishes, 20 seeds each, 20 mL water. A1, A2 on the windowsill, B1, B2 in the cupboard.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Label first, then give every dish the same towel, water and seeds, changing only the one condition.',
      'Check daily, count germination by a rule set in advance, and measure ten seedlings by a fixed rule.',
      'Germination percent is sprouted ÷ planted × 100; the mean is the total ÷ the count.',
      'Write each number in ink at once, take photos, and report problems rather than hiding them.',
    ],
    words: [
      { term: 'germination percent', means: 'the share of planted seeds that sprouted, as a percent' },
      { term: 'protocol', means: 'the fixed, written steps you follow the same way every time' },
      { term: 'bias', means: 'a tilt in the results from how you chose or measured, not from the thing tested' },
      { term: 'raw data', means: 'the original numbers exactly as you recorded them' },
    ],
    homework: {
      deed: 'Set up my seed experiment and log the first measurements',
      how: 'Do this in the order of your plan. 1) Label four dishes and set up each with a damp towel, the same measured water and 20 counted seeds. 2) Put two in the light place and two in the dark place, or whatever your one changed condition is. Record the date. 3) Photograph the setup with the labels in view. 4) Check for two minutes each day. On day 3 count sprouted seeds, and on day 6 measure ten seedlings a dish by a rule, in ink. Wash your hands, and do not eat the sprouts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bio101-15',
    title: 'Project 3: analyze, check and improve it',
    minutes: 13,
    goals: [
      'Turn raw measurements into means, a percent difference and a chart',
      'Say honestly whether the data support your hypothesis',
      'Name real sources of error and one improvement for next time',
    ],
    steps: [
      {
        say: 'Your six days are done and you have a table of numbers. Today you turn them into an answer, check it is fair, and decide what to do better.',
        board: {
          title: 'BIO 101 · Lesson 15: Analyze it',
          lines: [
            'Clean the table, then the means',
            'Percent difference from the control',
            'Does the data back the hypothesis?',
            'Sources of error, and one improvement',
          ],
        },
      },
      { say: 'Before anything else, copy the raw table somewhere safe. Work on a copy, so you can always go back to the numbers exactly as you wrote them.' },
      { say: 'Step one: clean the table. Check each number against your notes and photos. Fix a typo with one line through it. Never delete a number for being odd.' },
      {
        say: 'Step two: the numbers. A mean for each dish first, then for each group. If your two dishes in a group disagree a lot, the result is shaky.',
        board: {
          title: 'Analysis steps',
          lines: [
            '1. Mean height for each dish, with AVERAGE',
            '2. Mean for each group, and its range',
            '3. Percent difference from the control',
            '4. A bar chart of the group means',
          ],
        },
      },
      { say: 'Percent difference always uses the control as the baseline. Say your light mean is 13 mm and your dark mean is 22 mm. The difference is 9 mm.' },
      { say: 'Divide by the baseline: 9 ÷ 13 is about 0.69. So the dark seedlings were about 69% taller than the light ones. Name the baseline in your sentence.' },
      {
        check: {
          ask: 'Look at the spread. Light seedlings range from 10 to 16 mm and dark seedlings from 15 to 28 mm. What does the overlap suggest?',
          replies: ['The groups are identical', 'The result is certain', 'The difference is probably real, but the overlap means caution', 'You measured wrongly'],
          right: 2,
          why: 'The means differ, and the ranges only overlap a little. That supports a real difference, but any overlap means some seedlings in one group look like the other.',
        },
      },
      {
        say: 'Chart it. A bar chart of the two group means, with a title that states the finding, a labeled axis with units, and the axis starting at zero.',
        board: {
          title: 'The chart',
          lines: [
            'Title states the finding',
            'Vertical axis in mm, starting at zero',
            'One bar for each group, labeled',
            'Dots for single seedlings are even better',
          ],
        },
      },
      {
        say: 'Now be straight with yourself. Does the data support your hypothesis: yes, no or partly? Say so first, and then give the numbers.',
        board: {
          title: 'Checking the hypothesis',
          lines: [
            'Say yes, no or partly, first',
            'Then the numbers that show it',
            'A failed prediction is still a result',
            'Never rewrite the hypothesis afterward',
          ],
        },
      },
      { say: 'If it was partly right, say which part held. Maybe germination matched your prediction while height did not. That detail is the interesting finding.' },
      {
        check: {
          ask: 'You predicted dark seedlings would be shorter, but they were 69% taller. What do you write?',
          replies: ['Change the hypothesis so it says taller', 'Say the data did not support the hypothesis, give the numbers, and offer an explanation', 'Delete the dark data', 'Say the experiment failed'],
          right: 1,
          why: 'A prediction that fails is an honest result. Report it as it is, and then suggest why. Rewriting the hypothesis afterward is a form of cheating.',
        },
      },
      { say: 'Name sources of error from your own project: uneven watering, a dish in a draft, tips measured differently, a bent seedling, a small sample.' },
      { say: 'You changed one thing on purpose, so a difference likely came from that thing. But with 80 seeds you can only say likely, not certain.' },
      {
        check: {
          ask: 'Which of these conclusions best fits a small home experiment?',
          replies: ['Light always makes plants shorter', 'In my test dark cress was taller, which fits seedlings stretching for light', 'This proves how all plants grow', 'Nothing can be said from 80 seeds'],
          right: 1,
          why: 'It claims only what was tested, in my test, and links it to an idea without overreaching. Eighty seeds can support a modest claim, not a universal law.',
        },
      },
      { say: 'Last, the improvement. Pick one change for the next run: more dishes, a thermometer in each place, measuring every seedling, or a third condition.' },
      {
        solve: {
          title: 'Percent difference from the control',
          prompt: 'The light group (the control) has a mean height of 13 mm. The dark group has a mean of 22 mm. By what percent is the dark group taller? Round to the nearest whole number.',
          answer: 69,
          tolerance: 1,
          unit: '%',
          hints: [
            'The control is the baseline, so divide by 13.',
            '22 − 13 = 9, and 9 ÷ 13 is about 0.69.',
          ],
          solution: 'The difference is 22 − 13 = 9 mm. Divided by the control: 9 ÷ 13 = 0.692, so about 69% taller.',
          after: 'Sixty-nine percent taller than the control. Your own numbers will differ.',
        },
      },
      {
        solve: {
          title: 'Shorter, not taller',
          prompt: 'In a water test, the control group’s mean height is 20 mm and the dry group’s is 15 mm. By what percent is the dry group shorter than the control?',
          answer: 25,
          tolerance: 0.1,
          unit: '%',
          accept: ['0.25', '25%'],
          hints: [
            'Find the difference, then divide by the control’s 20 mm, not by 15.',
            '20 − 15 = 5, and 5 ÷ 20 = 0.25.',
          ],
          solution: 'The difference is 20 − 15 = 5 mm. Divide by the control: 5 ÷ 20 = 0.25, so the dry group is 25% shorter.',
          after: 'Twenty-five percent shorter. The control is always the baseline.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do your results show, and what do they not show?',
          look: ['mean', 'difference', 'small', 'sample', 'repeat'],
          model: 'My results show that the group with the changed condition had a different mean height, with only a little overlap, so the difference is probably real. They do not show it holds for all plants or conditions, because the sample was small and I ran it once. Repeating it would make it stronger.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Clean the table honestly, then take means for each dish and each group, with the range.',
      'Percent difference divides the change by the control, the baseline.',
      'Say plainly whether the data support the hypothesis; a prediction that fails is still a result.',
      'Name real sources of error, claim only what was tested, and pick one improvement for the next run.',
    ],
    words: [
      { term: 'control group', means: 'the group with the usual condition, used as the baseline' },
      { term: 'percent difference', means: 'the change as a percent of the baseline value' },
      { term: 'source of error', means: 'anything that could make the result differ from the truth' },
      { term: 'conclusion', means: 'what the results show, and no more than that' },
    ],
    homework: {
      deed: 'Analyze my seed data and write the conclusion',
      how: 'Use your own measurements. 1) Copy your table into a spreadsheet with units in the headers. 2) Use AVERAGE for each dish and each group, and MIN and MAX for the range. 3) Work out the percent difference from your control. 4) Make a bar chart with a title that states the finding. 5) Write a conclusion of three or four sentences: does the data support your hypothesis, with numbers, two real sources of error, and one improvement. Save the sheet and the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bio101-16',
    title: 'Project 4: finish, show and put it on a résumé',
    minutes: 13,
    goals: [
      'Put your project into a clear one-page report',
      'Write an honest résumé bullet with a number in it',
      'Tell the project in sixty seconds in an interview, and know what to study next',
    ],
    steps: [
      {
        say: 'Last lesson of the project. You have a result and a chart. Now you turn it into a page a stranger can read in two minutes, and learn to talk about it.',
        board: {
          title: 'BIO 101 · Lesson 16: Show it',
          lines: [
            'The one-page report',
            'The résumé bullet',
            'The portfolio and the interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report has five parts. Readers skim, so each part should be short and easy to find.',
        board: {
          title: 'One-page report',
          lines: [
            'Title that states the finding',
            'Question and hypothesis',
            'Method in three or four sentences',
            'Results: a table, a chart, one sentence of numbers',
            'Conclusion and limits',
          ],
        },
      },
      { say: 'The title states the finding: "Cress seedlings grew 69% taller in the dark than in the light." The reader knows your result at once.' },
      { say: 'The method gives enough detail to repeat it: the seeds, dishes, water, places, when you measured and how many seedlings you measured.' },
      { say: 'In the results, give one table of means, one chart and one sentence with numbers. If a dish was odd, say so here. Hiding it costs more trust.' },
      { say: 'The conclusion answers your question with numbers, says whether the hypothesis held, and names one limit. Add the next experiment you would run.' },
      {
        check: {
          ask: 'Which conclusion is the most honest for a small home experiment?',
          replies: ['Dark makes every plant taller, proven', 'In my test dark cress was 69% taller; I would repeat it before claiming more', 'The experiment shows nothing', 'Plants grow better in the dark'],
          right: 1,
          why: 'It states the result with its number, sticks to what was tested and says what would make it stronger. The others overclaim or give up too early.',
        },
      },
      {
        say: 'A résumé bullet is one line: a strong verb, what you did, a number, and the result. Employers skim, so numbers catch the eye.',
        board: {
          title: 'The résumé bullet',
          lines: [
            'Verb + what you did + a number + the result',
            'Designed and ran a controlled experiment on seedling growth',
            '80 seeds in 4 dishes, daily records over 6 days',
            'Found dark-grown cress 69% taller than light-grown',
          ],
        },
      },
      { say: 'Do not stretch it. "Conducted research" for a kitchen experiment oversells it. "Designed and ran" with real numbers is true, and more impressive.' },
      {
        check: {
          ask: 'Which résumé bullet is the best for this project?',
          replies: ['Did a science project about plants', 'Worked on plants and helped with measuring', 'Conducted groundbreaking research on plant biology', 'Designed and ran a seedling test: 4 dishes, 80 seeds; found dark cress 69% taller'],
          right: 3,
          why: 'It starts with a strong verb, says exactly what was done, and gives numbers and a result, with nothing exaggerated. The others are vague or inflated.',
        },
      },
      { say: 'A portfolio can be as simple as one folder or page: your report, a photo of the dishes and your raw data. Many applications let you add a link.' },
      {
        say: 'Interviewers ask you to tell about a project. A good shape is STAR: situation, task, action, result. Aim for sixty seconds, with a number at the end.',
        board: {
          title: 'STAR in sixty seconds',
          lines: [
            'Situation: why you wondered',
            'Task: what you set out to find',
            'Action: what you did, in two or three steps',
            'Result: the number, and what you would change',
          ],
        },
      },
      { say: 'For example: I wondered if light changes seedling height. I ran four dishes, 80 seeds, and found dark ones 69% taller. Next time, more dishes.' },
      {
        check: {
          ask: 'An interviewer asks, "What went wrong in your project?" What is the best way to answer?',
          replies: ['Say nothing went wrong', 'Blame the seeds', 'Name a real problem, say what you did about it and what you learned', 'Change the subject'],
          right: 2,
          why: 'Employers expect problems. A real one, handled honestly and with a lesson, shows exactly the habits they want: noticing, recording and improving.',
        },
      },
      { say: 'Next: BIO 102 takes up evolution and ecosystems, BIO 201 takes genetics further, and BIO 202 covers microbiology. Khan Academy’s biology is free.' },
      { say: 'You have done the loop every science uses: a question, a fair test, honest data and a plain answer. That loop is the skill. Seeds were the example.' },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one or two sentences, a résumé bullet for your seed project. Start with a strong verb, say what you did, include at least one number, and state what you found.',
          starter: 'Worked on a science project about plants for school.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Ran|Tested|Measured|Planned|Built|Compared|Analyzed|Grew|Conducted|Investigated|Tracked)', flags: 'i' },
            { name: 'Says what you found', uses: 'found|showed|result|taller|shorter|higher|lower|more|fewer|%|percent' },
            { name: 'Avoids vague phrases', lacks: '\\b(helped|assisted|worked on|responsible for)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Designed, Ran, Tested or Measured.',
            'Put in a number for your seeds, dishes or days, and a number for your result.',
          ],
          solution: 'Designed and ran a controlled experiment on seedling growth: 80 cress seeds in 4 dishes, measured over 6 days, and found dark-grown seedlings 69% taller than light-grown ones.',
          review: 'Look for a strong opening verb, one clear thing done, real numbers for the size of the test and the result, and no exaggeration.',
          after: 'That bullet is true, specific and has numbers. It is exactly what an employer likes to see.',
        },
      },
      {
        note: {
          prompt: 'Write your sixty-second STAR answer about the project, in your own words.',
          example: 'I wondered whether light changes seedling height. I ran four dishes with 80 seeds, measured daily, and found dark ones 69% taller. Next time I would use more dishes.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page report: a title that states the finding, the question, method, results with a table and chart, and honest limits.',
      'A résumé bullet is a strong verb, what you did, a number and the result, with nothing exaggerated.',
      'A portfolio is your report, a photo and your raw data; tell it in an interview with STAR in sixty seconds.',
      'Next: BIO 102 for evolution and ecosystems, BIO 201 for genetics, BIO 202 for microbiology.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder or page of your work that you can show others' },
      { term: 'résumé', means: 'a one-page summary of your work, projects and skills' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for telling a project' },
      { term: 'limitation', means: 'a reason your results may not hold beyond your test' },
    ],
    homework: {
      deed: 'Finish my report, résumé bullet and portfolio folder',
      how: 'Use your results from lesson 15. 1) Write a one-page report: a title with the finding, question and hypothesis, method, a table, your chart, a conclusion with one limit. 2) Write a résumé bullet with a strong verb and numbers. 3) Put the report, one photo and your raw data in one folder or one page. 4) Say your sixty-second STAR answer out loud to a friend or record it on your phone. Keep the folder; it is yours to show.',
      link: 'https://www.khanacademy.org/science/biology',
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
  {
    ask: 'On a micrograph, a scale bar 10 mm long is labeled 20 µm. A cell on the same photo measures 35 mm long. How long is the cell?',
    replies: ['35 µm', '70 µm', '7 µm', '700 µm'],
    right: 1,
    why: 'The cell is 35 ÷ 10 = 3.5 times the bar, and 3.5 × 20 µm = 70 µm. Use the bar’s own label, not the photo’s printed magnification.',
  },
  {
    ask: 'A student tests whether fertilizer helps radishes. The fertilized radishes get a larger pot and more sun than the others. What is wrong with the test?',
    replies: ['The fertilized group is too small', 'Radishes cannot respond to fertilizer', 'The control group should get more water', 'Pot size and sunlight changed along with the fertilizer'],
    right: 3,
    why: 'A fair test changes one thing. With pot size and sun also different, you could not tell whether the fertilizer made any difference.',
  },
  {
    ask: 'On an onion root tip slide you count 200 cells, and 30 of them are in mitosis. What is the mitotic index?',
    replies: ['15%', '30%', '6.7%', '85%'],
    right: 0,
    why: '30 ÷ 200 = 0.15, which is 15%. The index is the share of all counted cells that are dividing.',
  },
  {
    ask: 'A mutation changes an mRNA codon from GAA to GAG, and both code for glutamic acid. What kind of mutation is it?',
    replies: ['Frameshift', 'Nonsense', 'Silent', 'Missense'],
    right: 2,
    why: 'The amino acid does not change, so the protein is the same. That is a silent mutation. A missense would swap the amino acid, and a nonsense would make a stop.',
  },
  {
    ask: 'Two carriers (Cc × Cc) have a child who is not affected. What is the chance that this child is a carrier?',
    replies: ['1 in 4', '1 in 2', '3 in 4', '2 in 3'],
    right: 3,
    why: 'Cross out the affected box, cc. Of the three left, CC, Cc and Cc, two are carriers, so the chance is 2 in 3.',
  },
  {
    ask: 'A lab assistant needs 200 mL of a 0.5% solution from a 10% stock. How much stock should be measured out before topping up with water to 200 mL?',
    replies: ['5 mL', '10 mL', '100 mL', '20 mL'],
    right: 1,
    why: 'C1 × V1 = C2 × V2 gives 10 × V1 = 0.5 × 200 = 100, so V1 = 10 mL. Then add water up to the 200 mL mark.',
  },
  {
    ask: 'A DNA swab sat on a bench overnight with no entry in the chain-of-custody record. What is the main problem?',
    replies: ['Someone could claim it was swapped or contaminated, so the result may not be trusted', 'The DNA will have turned into RNA', 'It will now match every suspect', 'Nothing, since DNA never changes'],
    right: 0,
    why: 'Chain of custody exists to show nobody could have tampered with the item. A gap lets a lawyer question the result, however good the lab work.',
  },
  {
    ask: 'A trial reports that a supplement cut the risk of an event from 4 in 100 to 3 in 100. Which statement is accurate?',
    replies: ['The risk fell by 4 percentage points', 'The risk fell by 3%', 'The risk fell by 25% relative, which is 1 percentage point absolute', 'The risk fell by 75%'],
    right: 2,
    why: 'The drop is 1 in 100, which is 1 percentage point. Relative to the starting 4, that is 1 ÷ 4 = 25%. Headlines usually quote the larger relative figure.',
  },
  {
    ask: 'In a seed test the control group’s mean height is 40 mm and the test group’s is 30 mm. By what percent is the test group shorter than the control?',
    replies: ['10%', '33%', '25%', '75%'],
    right: 2,
    why: 'The difference is 10 mm, and the baseline is the control, 40 mm. 10 ÷ 40 = 0.25, so 25% shorter. Dividing by 30 gives the wrong 33%.',
  },
  {
    ask: 'Which résumé bullet best describes a home seed experiment?',
    replies: ['Did a science project about plants', 'Conducted groundbreaking plant research', 'Helped with measuring seeds', 'Designed and ran a seedling test: 4 dishes, 80 seeds, 6 days; found dark-grown cress 69% taller'],
    right: 3,
    why: 'It opens with a strong verb, says what was done, and gives numbers and a result without exaggerating. The others are vague, inflated or passive.',
  },
];
