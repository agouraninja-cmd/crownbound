// BIO 202 — Microbiology. Professor Wendell Pickersgill, the Fern Room (the Hall of
// Natural Sciences). Seeing microbes (the microscope, the Gram stain, the plate),
// bacteria (their build, their growth, how they are controlled), viruses and fungi,
// and infection, immunity and antibiotic resistance. Its stations: 0 the
// demonstration table (the oxygen tubes, the disk plate), 1 the microscopes (the
// Gram smear, the yeast slide; Lucia), 2 the glasshouse door (not used here).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio202-1',
    title: 'Microscopy, staining and culture',
    minutes: 13,
    goals: [
      'Work out magnification and say what a light microscope can and cannot show',
      'Describe the steps of a Gram stain and what the two colors mean',
      'Count the bacteria in a sample from the colonies on a plate',
    ],
    steps: [
      {
        say: 'Welcome back to the Fern Room. Last term you studied the cell. This term we study the living things that are nothing but one cell.',
        board: {
          title: 'BIO 202 · Lesson 1: Seeing and growing microbes',
          lines: [
            'The microscope: magnification and its limit',
            'Staining: making clear cells visible',
            'The Gram stain: two colors, two kinds of wall',
            'Culture: one cell becomes one colony',
          ],
        },
      },
      { say: 'A single teaspoon of garden soil holds billions of microbes, about as many as there are people on Earth. You walk among them every day and see none.' },
      {
        say: 'To see them you need the right scale. A micrometer, written µm, is a thousandth of a millimeter. One µm is 1,000 nanometers.',
        board: {
          title: 'How big is small?',
          lines: [
            'human cell: 10 to 100 µm',
            'bacterium: about 1 to 5 µm',
            'virus: about 20 to 300 nm (0.02 to 0.3 µm)',
            '1 µm = 1,000 nm',
            'light microscope sees down to about 0.2 µm',
          ],
        },
      },
      {
        say: 'A compound microscope has two lenses. The eyepiece and the objective each magnify, and the two multiply.',
        board: {
          title: 'Total magnification',
          lines: [
            'total = eyepiece × objective',
            '10× eyepiece · 10× objective = 100×',
            '10× eyepiece · 40× objective = 400×',
            '10× eyepiece · 100× objective = 1,000× (oil immersion)',
            'Always start on the lowest power, then work up',
          ],
        },
      },
      { say: 'At 1,000× you drop a bead of oil on the slide, because oil bends light almost like glass and keeps the image sharp. That is the limit for light.' },
      { say: 'Most viruses are too small for a light microscope. They are seen with electron microscopes, which use beams of electrons instead.' },
      {
        check: {
          ask: 'A student uses a 10× eyepiece with the 40× objective. What is the total magnification?',
          replies: ['50×', '400×', '4,000×'],
          right: 1,
          why: 'Magnifications multiply: 10 × 40 = 400×. Adding them, as in 50×, is the common slip. 4,000× would need a 400× objective, which does not exist.',
        },
      },
      { say: 'There is a second problem. Living bacteria are nearly transparent, like glass beads in water. So we stain them.' },
      {
        say: 'The Gram stain is the most important test in a microbiology lab. Hans Christian Gram invented it in 1884, and it still guides treatment today.',
        board: {
          title: 'The Gram stain, in order',
          lines: [
            '1. Crystal violet: every cell turns purple',
            '2. Iodine: locks the purple dye into the cell',
            '3. Alcohol wash: strips the dye from some cells',
            '4. Safranin, a pink dye: stains the cells that lost the purple',
            'Purple = Gram-positive · Pink = Gram-negative',
          ],
        },
      },
      { say: 'The difference is the wall. A Gram-positive wall is a thick layer of peptidoglycan, and it holds the purple dye through the alcohol.' },
      { say: 'A Gram-negative wall is thin peptidoglycan wrapped in an outer membrane. Alcohol dissolves that, the purple washes out, and the pink goes in.' },
      {
        lab: {
          title: 'Reading a Gram-stained smear',
          at: 1,
          intro: 'Come over to the microscopes. Lucia has a Gram-stained slide ready, with two kinds of bacteria mixed on it.',
          steps: [
            {
              do: 'Find the smear on low power',
              see: 'At 40× total you see a faint, speckled patch of color. You cannot tell what any dot is yet. Always find the sample on low power first.',
            },
            {
              do: 'Switch to the oil lens (1,000× total)',
              see: 'Now the dots become cells. Purple spheres sit in grape-like clusters, and among them lie slender pink rods, each about twice as long as a sphere is wide.',
            },
            {
              do: 'Name the purple cells',
              ask: 'What do the purple spheres tell you about their walls?',
              replies: ['Gram-positive: thick peptidoglycan held the dye', 'Gram-negative: the outer membrane held the dye', 'They have no cell wall at all'],
              right: 0,
              why: 'Purple after the alcohol wash means the dye stayed in, and a thick peptidoglycan wall is what holds it. Gram-positive cocci in clusters are typical of Staphylococcus.',
            },
            {
              do: 'Explain the pink rods',
              ask: 'Why are the rods pink?',
              replies: ['They never took up the crystal violet', 'The alcohol washed their purple out, so the safranin showed', 'Safranin turns every rod pink'],
              right: 1,
              why: 'Every cell took up the violet first. The Gram-negative rods lost it in the alcohol step, and only then did the pink counterstain color them.',
            },
          ],
          record: 'In your own words: what would the smear look like if someone skipped the alcohol step?',
          after: 'That is how a hospital lab sorts a sample in ten minutes, long before anything has had time to grow.',
        },
      },
      {
        check: {
          ask: 'Chains of purple spheres show up on a slide. Which description fits?',
          replies: ['Gram-negative bacilli', 'Gram-positive cocci in chains', 'Gram-positive spirals'],
          right: 1,
          why: 'Two things to read: color (purple = Gram-positive) and shape (spheres = cocci). Cocci in chains are called streptococci; in clusters, staphylococci.',
        },
      },
      {
        say: 'Seeing is not enough. To study a microbe you grow it. The usual home is a Petri dish of agar: a jelly of seaweed with nutrients mixed in.',
        board: {
          title: 'Culture basics',
          lines: [
            'Agar plate: nutrient jelly in a Petri dish',
            'Aseptic technique: keep outside microbes out',
            'Incubate: usually 37 °C for a day or two',
            'One cell grows into one colony, a visible dot',
          ],
        },
      },
      { say: 'The streak plate is the classic trick. Drag the sample across the agar in thinning lines until single cells land alone. Each grows its own colony.' },
      { say: 'To count a sample, dilute it in tenfold steps first. Then count a plate with 30 to 300 colonies. Fewer is unreliable; more run together.' },
      {
        say: 'The count is in colony-forming units, CFU. A CFU is one cell, or one clump that grew into a colony.',
        board: {
          title: 'Plate count',
          lines: [
            'CFU per mL = colonies ÷ (mL plated × dilution)',
            'Dilution 10⁻³ means 1 part in 1,000',
            'Example: 120 colonies, 0.1 mL of 10⁻³ plated',
            '120 ÷ (0.1 × 0.001) = 1,200,000 = 1.2 × 10⁶ CFU/mL',
          ],
        },
      },
      {
        solve: {
          title: 'Bacteria in a glass of milk',
          prompt: 'A milk sample was diluted to 10⁻⁵ (one part in 100,000). You spread 0.1 mL of it on agar and counted 45 colonies. How many CFU per mL were in the original milk?',
          answer: 45000000,
          unit: 'CFU/mL',
          accept: ['4.5e7', '4.5x10^7', '4.5×10⁷', '4.5 x 10^7'],
          hints: [
            'Use CFU/mL = colonies ÷ (mL plated × dilution). The dilution as a number is 0.00001.',
            'Multiply the bottom first: 0.1 × 0.00001 = 0.000001. Then 45 ÷ 0.000001.',
          ],
          solution: 'mL plated × dilution = 0.1 × 0.00001 = 0.000001. CFU/mL = 45 ÷ 0.000001 = 45,000,000, which is 4.5 × 10⁷ CFU/mL in the original milk.',
          after: 'Dividing by a small number makes a big one: that is how a few dots stand for tens of millions of cells.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a Gram-negative cell end up pink even though it took up the purple dye first?',
          look: ['alcohol', 'outer membrane', 'peptidoglycan', 'safranin'],
          model: 'Both kinds take up crystal violet and iodine. The alcohol washes the dye out of a Gram-negative cell, whose wall is thin and wrapped in an outer membrane, so the pink safranin shows. A thick Gram-positive wall holds the purple.',
        },
      },
      { pause: PAUSE },
      { say: 'Today you saw, stained and counted. Next time: what bacteria are built from, how fast they grow, and how we keep them in check.' },
    ],
    recap: [
      'Total magnification is eyepiece × objective. Light microscopes stop near 0.2 µm, so most viruses need an electron microscope.',
      'Gram stain: crystal violet, iodine, alcohol, then safranin. Purple is Gram-positive (thick wall), pink is Gram-negative.',
      'On agar, one cell grows into one visible colony. Shape and arrangement (cocci, bacilli, chains, clusters) are read with the stain.',
      'CFU per mL = colonies ÷ (mL plated × dilution), counted on a plate with 30 to 300 colonies.',
    ],
    words: [
      { term: 'Gram stain', means: 'a staining test that sorts bacteria into purple Gram-positive and pink Gram-negative by their cell wall' },
      { term: 'peptidoglycan', means: 'the mesh of sugars and amino acids that makes up a bacterial cell wall' },
      { term: 'agar', means: 'a jelly from seaweed, mixed with nutrients, used to grow microbes in a dish' },
      { term: 'colony', means: 'a visible mound of cells grown from a single cell on agar' },
      { term: 'CFU', means: 'colony-forming unit: one cell or clump that grows into a colony; used to count bacteria' },
      { term: 'aseptic technique', means: 'working so that unwanted microbes are kept out of a sample and the sample stays out of you' },
      { term: 'serial dilution', means: 'diluting a sample again and again by the same factor, often tenfold, so it can be counted' },
    ],
    homework: {
      deed: 'Look up the bacteria in a live-culture yogurt',
      how: 'Read the label of any yogurt that lists live and active cultures. Write down the species named, for example Streptococcus thermophilus and Lactobacillus bulgaricus (its full name is Lactobacillus delbrueckii subsp. bulgaricus). For each, look up its shape (cocci or bacilli) and its Gram reaction. Write one line saying how you would expect each to look on a Gram-stained slide.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio202-2',
    title: 'Bacteria: structure, growth and control',
    minutes: 13,
    goals: [
      'Name the parts of a bacterial cell and what each one does',
      'Predict how fast a population grows and what slows it',
      'Choose between sterilizing, disinfecting and using an antiseptic',
    ],
    steps: [
      {
        say: 'Last time you stained them and counted them. Today we ask what a bacterium is made of, how quickly it multiplies, and how to stop it.',
        board: {
          title: 'BIO 202 · Lesson 2: Bacteria',
          lines: [
            'Structure: what a prokaryote has and lacks',
            'Growth: doubling, and the four phases',
            'What each microbe needs: heat, oxygen, water',
            'Control: sterilize, disinfect, pasteurize',
          ],
        },
      },
      {
        say: 'You know the eukaryotic cell from BIO 101. A bacterium is a prokaryote: no nucleus, and no organelles wrapped in membranes.',
        board: {
          title: 'A bacterial cell',
          lines: [
            'one circular chromosome in the nucleoid (no nucleus)',
            'plasmids: small extra rings of DNA, often carrying genes',
            'ribosomes: 70S, smaller than your 80S ones',
            'cell wall of peptidoglycan; some have a slimy capsule',
            'flagella to swim · pili to grip, and to swap DNA',
          ],
        },
      },
      { say: 'The wall matters most. It stops the cell bursting from water pressure, and your own cells have nothing like it. That makes it a target.' },
      { say: 'Some bacteria add another trick: the endospore. When food runs out, the cell packs its DNA in a tough coat and goes dormant, sometimes for years.' },
      {
        say: 'Bacteria reproduce by binary fission: copy the chromosome, grow, split in two. One becomes two, two become four, four become eight.',
        board: {
          title: 'Doubling',
          lines: [
            'N = N₀ × 2ⁿ   (n = number of doublings)',
            'E. coli can double in about 20 minutes, with ideal food and heat',
            '1 cell after 7 hours: n = 21, 2²¹ ≈ 2 million cells',
            'Growth like this is called exponential',
          ],
        },
      },
      { say: 'In real life that does not last. Food runs out, waste builds up. A culture in a flask shows four phases in order.' },
      {
        say: 'Lag: the cells adjust and barely divide. Log: they double at full speed. Stationary: births equal deaths. Death: the dying outnumber the dividing.',
        board: {
          title: 'The growth curve',
          lines: [
            'Lag: adjusting, little division',
            'Log (exponential): doubling at a steady pace',
            'Stationary: nutrients scarce, growth = death',
            'Death: cells die faster than they divide',
          ],
        },
      },
      {
        check: {
          ask: 'A food sits out. Which phase is it in when the count is climbing steeply and doubling on a steady clock?',
          replies: ['Lag phase', 'Stationary phase', 'Log phase'],
          right: 2,
          why: 'Steady doubling is the log, or exponential, phase. In lag the cells are still adjusting, and in stationary the count levels off.',
        },
      },
      { say: 'Microbes like different places. Psychrophiles love cold, thermophiles thrive in heat, and mesophiles, like most that infect us, like body temperature.' },
      { say: 'For oxygen: obligate aerobes need it, obligate anaerobes are poisoned by it, and facultative ones, like E. coli, grow with or without it.' },
      {
        lab: {
          title: 'Oxygen and growth in tubes',
          at: 0,
          intro: 'Come to the demonstration table. These tubes hold a soft jelly broth that is full of oxygen at the top and has none at the bottom.',
          steps: [
            {
              do: 'Look at tube A',
              see: 'The cloudy growth forms a band at the very top of the jelly. Below it, the broth is clear.',
            },
            {
              do: 'Look at tube B',
              see: 'Here the opposite: the top is clear, and a cloudy mass sits only at the very bottom of the tube.',
            },
            {
              do: 'Look at tube C',
              see: 'This tube is cloudy from top to bottom, and densest near the top, where the cells can use oxygen for more energy.',
            },
            {
              do: 'Match tubes to oxygen needs',
              ask: 'Which pairing is right?',
              replies: ['A: obligate anaerobe, B: obligate aerobe', 'A: obligate aerobe, B: obligate anaerobe', 'A: facultative, B: facultative'],
              right: 1,
              why: 'Tube A grows only where oxygen is, so it is an obligate aerobe. Tube B grows only deep down, away from oxygen, so it is an obligate anaerobe. Tube C is facultative.',
            },
            {
              do: 'Think of a deep puncture wound',
              ask: 'Which microbe would thrive in dead tissue deep in a wound, with no air?',
              replies: ['An obligate aerobe like tube A', 'An obligate anaerobe like tube B'],
              right: 1,
              why: 'Dead tissue with no blood flow has little oxygen. Clostridium tetani, which causes tetanus, is an obligate anaerobe, and it grows well there. That is why wounds are cleaned.',
            },
          ],
          record: 'In your own words: why does a canned food kept sealed in a jar suit an anaerobe?',
          after: 'Where a microbe grows tells you a lot about what it does to people. Doctors use exactly that.',
        },
      },
      {
        say: 'Food safety follows from the same facts. Most bacteria that make people sick grow fastest in the temperature range called the danger zone.',
        board: {
          title: 'Food safety temperatures (U.S. USDA)',
          lines: [
            'Danger zone: 40 °F to 140 °F (4 °C to 60 °C)',
            'Refrigerator: 40 °F or below',
            'Poultry, and reheated leftovers: 165 °F inside',
            'Do not leave food out over 2 hours (1 hour above 90 °F)',
          ],
        },
      },
      { say: 'Cooking kills the bacteria but not always what they left behind. Some make toxins that survive heat, and spores survive a simmer.' },
      {
        check: {
          ask: 'Soup was cooked, then left on the counter for five hours and put in the fridge. Why is it not safe to eat even if you reheat it?',
          replies: [
            'Reheating makes bacteria multiply faster',
            'Some bacteria make toxins and spores that heating does not remove',
            'Cold storage causes new bacteria to form',
          ],
          right: 1,
          why: 'In the danger zone bacteria multiplied, and some, such as Staphylococcus aureus and Bacillus cereus, leave behind toxins that survive heat. Spores also survive a simmer.',
        },
      },
      { say: 'Now control. Three words that sound alike are not. Sterilize kills every living thing, spores included. Disinfect, on objects, kills most pathogens.' },
      {
        say: 'Antisepsis uses chemicals on skin or tissue. Pasteurization heats a food to cut down spoiling and disease microbes without spoiling the food.',
        board: {
          title: 'Controlling microbes',
          lines: [
            'Sterilize: kills all, spores too (autoclave 121 °C, 15 psi)',
            'Disinfect: objects (diluted bleach, 70% alcohol)',
            'Antiseptic: skin (alcohol, iodine, chlorhexidine)',
            'Pasteurize: milk 161 °F (72 °C) for 15 seconds',
            'Boiling at 100 °C kills most cells but not endospores',
          ],
        },
      },
      { say: 'Spores explain home canning. Botulism bacteria grow in sealed, low-acid jars with no air, and boiling cannot kill their spores. Pressure canners can.' },
      {
        solve: {
          title: 'How fast does it multiply?',
          prompt: 'A pot of food starts with 1,000 bacteria and sits in the danger zone, where they double every 30 minutes. Assume steady doubling. How many bacteria are there after 4 hours?',
          answer: 256000,
          accept: ['2.56e5', '256,000'],
          hints: [
            'Four hours is 240 minutes. How many 30-minute doublings fit in that?',
            'That is n = 8 doublings. Use N = 1,000 × 2⁸, and 2⁸ = 256.',
          ],
          solution: '4 hours = 240 minutes ÷ 30 = 8 doublings. N = 1,000 × 2⁸ = 1,000 × 256 = 256,000 bacteria. In real life a lag phase would slow the start, but the lesson stands.',
          after: 'From a thousand to a quarter of a million in an afternoon. That is why the two-hour rule exists.',
        },
      },
      {
        note: {
          prompt: 'Write the three control words and, beside each, one real thing in your own home or kitchen it describes.',
          example: 'Disinfect: bleach spray on the cutting board. Antiseptic: alcohol swab before a shot. Pasteurize: the milk carton in my fridge.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we leave the cell behind. Viruses are not cells at all, and fungi are a whole other kingdom.' },
    ],
    recap: [
      'A bacterium has no nucleus: a circular chromosome in the nucleoid, plasmids, 70S ribosomes and a peptidoglycan wall.',
      'Binary fission doubles a population each cycle: N = N₀ × 2ⁿ. A culture goes through lag, log, stationary and death phases.',
      'Microbes are grouped by oxygen need (aerobe, anaerobe, facultative) and by temperature. Food-safe range: keep it under 40 °F or over 140 °F.',
      'Sterilizing kills everything including spores; disinfectants go on objects, antiseptics on skin; pasteurizing cuts microbes in food.',
    ],
    words: [
      { term: 'prokaryote', means: 'a cell with no nucleus and no membrane-wrapped organelles; bacteria are prokaryotes' },
      { term: 'plasmid', means: 'a small ring of extra DNA in a bacterium, often carrying useful genes' },
      { term: 'binary fission', means: 'how bacteria reproduce: copy the DNA, grow, and split into two' },
      { term: 'endospore', means: 'a tough dormant form some bacteria make when conditions turn bad' },
      { term: 'facultative', means: 'able to grow with or without oxygen' },
      { term: 'sterilize', means: 'to kill every living thing, spores included' },
      { term: 'pasteurization', means: 'heating food, such as milk, to kill disease microbes and slow spoilage' },
    ],
    homework: {
      deed: 'Check your fridge temperature and find the danger spots',
      how: 'Put a fridge thermometer, or a glass of water with a kitchen thermometer, on a middle shelf overnight. It should read 40 °F or below. Then list three foods in your kitchen that are left out for long stretches. For each, write whether it is in the danger zone and what you would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio202-3',
    title: 'Viruses and fungi',
    minutes: 13,
    goals: [
      'Describe how a virus is built and how it replicates inside a cell',
      'Explain why antibiotics do not work on viruses',
      'Tell yeasts from molds and name what fungi do for and against us',
    ],
    steps: [
      {
        say: 'Today two groups that are not bacteria at all. Viruses are barely alive, and fungi are closer to you than to a plant.',
        board: {
          title: 'BIO 202 · Lesson 3: Viruses and fungi',
          lines: [
            'Virus: genes in a protein coat, no cell',
            'The replication cycle, and phages',
            'Fungi: yeasts, molds, mushrooms',
            'Fermentation and fungal disease',
          ],
        },
      },
      {
        say: 'A virus is a genome in a protein coat. That is the whole thing. No ribosomes, no metabolism, no way to make energy.',
        board: {
          title: 'What a virus is',
          lines: [
            'genome: DNA or RNA, never both',
            'capsid: the protein coat around it',
            'envelope: a stolen lipid layer on some viruses',
            'no cells, no metabolism, no growth on its own',
            'obligate intracellular parasite: needs a host cell',
          ],
        },
      },
      { say: 'Outside a host it is inert, like a seed. Inside a cell it hijacks the cell’s machinery and turns it into a virus factory.' },
      {
        say: 'Every virus follows the same five steps. Attach to a receptor on the right cell, enter, copy its genome and make its proteins, assemble, and leave.',
        board: {
          title: 'The viral cycle',
          lines: [
            '1. Attach: coat fits a receptor on the host cell',
            '2. Enter: whole virus or just its genome gets in',
            '3. Replicate: the host copies genes, builds proteins',
            '4. Assemble: new viruses put together',
            '5. Release: the cell bursts, or new ones bud out',
          ],
        },
      },
      { say: 'That first step explains a lot. A virus fits only certain cells. A cold virus infects your nose and throat, not your liver.' },
      { say: 'Bacteria have viruses too, called phages. A phage can burst its host at once, the lytic cycle, or hide in its DNA for years, the lysogenic cycle.' },
      {
        check: {
          ask: 'Why do antibiotics such as penicillin do nothing against a cold virus?',
          replies: [
            'Viruses have no peptidoglycan wall or ribosomes of their own for the drug to hit',
            'Viruses are too small to be reached by the blood',
            'Antibiotics only work against fungi',
          ],
          right: 0,
          why: 'Antibiotics attack bacterial parts: walls, ribosomes, DNA copying. A virus has none of them and borrows your cell’s. That is why antibiotics are useless for colds and flu.',
        },
      },
      { say: 'Viruses are fought with vaccines, which train the body ahead of time, and a few antivirals. Soap helps too: it tears apart the fatty envelope of some.' },
      { say: 'RNA viruses mutate fast. Influenza shifts a little each year, so the flu shot is updated. HIV is a retrovirus: it copies its RNA into DNA first.' },
      {
        say: 'Now fungi. Yeasts, molds and mushrooms are all eukaryotes with a cell wall of chitin, the same material as an insect’s shell. They feed by absorbing.',
        board: {
          title: 'Fungi',
          lines: [
            'eukaryotes; wall of chitin; absorb food',
            'yeast: single cells, reproduce by budding',
            'mold: threads called hyphae, a tangle is a mycelium',
            'mushroom: the fruiting body of a mycelium underground',
            'spores spread them through air',
          ],
        },
      },
      { say: 'Here is a surprise. Genetically, fungi are closer to animals than to plants. A plant makes food from light. A fungus eats, like you.' },
      {
        lab: {
          title: 'Yeast and mold under the microscope',
          at: 1,
          intro: 'Back to the microscopes. Lucia has a drop of baker’s yeast, a stain, and a thread of bread mold.',
          steps: [
            {
              do: 'Look at the yeast at 400×',
              see: 'Oval cells, bigger than bacteria. Some have a small round bump attached, like a bud on a branch. Others are joined in short chains.',
            },
            {
              do: 'Name the bump',
              ask: 'What is the small bump on the yeast cell?',
              replies: ['A new daughter cell budding off', 'A virus attached to the wall', 'A nucleus pushed to the edge'],
              right: 0,
              why: 'Budding is how yeast reproduces: a small outgrowth swells until it separates. It is fission’s cousin, not an infection.',
            },
            {
              do: 'Add a drop of methylene blue',
              see: 'Most cells stay colorless. A few turn blue all through.',
            },
            {
              do: 'Read the stain',
              ask: 'Which cells are alive?',
              replies: ['The blue ones', 'The colorless ones'],
              right: 1,
              why: 'Living yeast cells convert methylene blue to a colorless form with their enzymes. Dead cells cannot, so they stay blue. Brewers count live cells this way.',
            },
            {
              do: 'Switch to the bread mold',
              see: 'No single cells here. Long branching threads weave across the slide, and upright stalks carry black round spore cases.',
            },
          ],
          record: 'In your own words: how did the yeast and the mold differ in how they are built?',
          after: 'One kingdom, two shapes: single cells that bud, and threads that spread. Both are fungi.',
        },
      },
      {
        say: 'Yeast has been our partner for thousands of years. With little or no oxygen, it ferments sugar into ethanol and carbon dioxide.',
        board: {
          title: 'Fermentation',
          lines: [
            'glucose → 2 ethanol + 2 carbon dioxide',
            'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂',
            '180 g glucose → 92 g ethanol + 88 g CO₂',
            'CO₂ makes bread rise and beer fizz',
          ],
        },
      },
      {
        check: {
          ask: 'A baker’s dough rises, and the bread comes out with holes in it. What made the holes?',
          replies: ['Chunks of sugar melting away', 'Carbon dioxide from the yeast', 'Oxygen from the air'],
          right: 1,
          why: 'Yeast ferments the dough’s sugar and gives off CO₂, which is trapped in the sticky dough as bubbles. The small amount of ethanol bakes off.',
        },
      },
      { say: 'Fungi also give us penicillin and blue cheese. But some cause disease: athlete’s foot and ringworm are fungal, and there is no worm in ringworm.' },
      {
        solve: {
          title: 'Carbon dioxide from a batch of beer',
          prompt: 'A brewer ferments 360 g of glucose completely. Every 180 g of glucose makes 92 g of ethanol and 88 g of carbon dioxide. How many grams of CO₂ come off?',
          answer: 176,
          unit: 'g',
          hints: [
            'How many 180 g portions of glucose are in 360 g?',
            'That is 2 portions. Each makes 88 g of CO₂, so multiply: 2 × 88.',
          ],
          solution: '360 g ÷ 180 g = 2 portions. CO₂ = 2 × 88 g = 176 g. Check with mass: 360 g of glucose becomes 2 × 92 = 184 g ethanol plus 176 g CO₂, and 184 + 176 = 360 g.',
          after: 'Mass is conserved, and the CO₂ is what you hear hissing from the airlock.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a virus different from a bacterium, and why does that decide what treats it?',
          look: ['host', 'capsid', 'cell', 'antibiotic', 'vaccine'],
          model: 'A bacterium is a living cell with its own wall and ribosomes, so antibiotics can attack those. A virus is a genome in a coat and can only copy itself inside a host cell, so it has no parts for antibiotics to hit. We use vaccines and antivirals instead.',
        },
      },
      { pause: PAUSE },
      { say: 'You now know the main suspects. Next time: how they make us sick, how the body fights back, and how resistance beats our drugs.' },
    ],
    recap: [
      'A virus is a genome in a protein capsid, sometimes in an envelope. It cannot reproduce outside a host cell.',
      'The viral cycle: attach, enter, replicate, assemble, release. Antibiotics do not work on viruses.',
      'Fungi are eukaryotes with chitin walls: yeasts bud as single cells, molds grow as hyphae, mushrooms are fruiting bodies.',
      'Yeast ferments glucose to ethanol and CO₂, which makes bread and beer. Some fungi cause infections such as athlete’s foot.',
    ],
    words: [
      { term: 'capsid', means: 'the protein coat that surrounds a virus’s genome' },
      { term: 'bacteriophage', means: 'a virus that infects bacteria' },
      { term: 'obligate parasite', means: 'an organism that can only reproduce inside a host cell, as all viruses do' },
      { term: 'hypha', means: 'one thread of a mold or fungus; a tangle of hyphae is a mycelium' },
      { term: 'budding', means: 'how yeast reproduces: a small outgrowth swells and splits off as a new cell' },
      { term: 'fermentation', means: 'making energy from sugar without oxygen; yeast yields ethanol and carbon dioxide' },
      { term: 'chitin', means: 'the tough carbohydrate in fungal cell walls and insect shells' },
    ],
    homework: {
      deed: 'Make yeast blow up a balloon, with and without sugar',
      how: 'Fill two small bottles with 1/2 cup of warm water, about 100 °F (comfortably warm to the touch, not hot). Add 1 teaspoon of dry yeast to each. Add a teaspoon of sugar to one only. Stretch a balloon over each mouth and wait 30 to 60 minutes. Write what each balloon did and why, using the word ferment.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio202-4',
    title: 'Infection, immunity and antibiotic resistance',
    minutes: 14,
    goals: [
      'Explain how a microbe becomes a pathogen that causes disease',
      'Tell innate from adaptive immunity and say what a vaccine does',
      'Explain how antibiotics work and how resistance evolves and spreads',
    ],
    steps: [
      {
        say: 'Almost every microbe you meet is harmless, and many help you. Today: the few that cause disease, how your body fights them, and how they fight back.',
        board: {
          title: 'BIO 202 · Lesson 4: Infection and resistance',
          lines: [
            'Pathogens and how disease spreads',
            'Immunity: innate, adaptive, vaccines',
            'How antibiotics work',
            'How resistance evolves and spreads',
          ],
        },
      },
      { say: 'A pathogen is a microbe that causes disease. Virulence is how severe it is: how well it enters, sticks, evades defenses and damages the host.' },
      { say: 'Germs travel by touch, by droplets in the air, in dirty food or water, and on the bites of ticks and mosquitoes. Cut the route, stop the disease.' },
      { say: 'Robert Koch tested which microbe causes which disease in the 1880s. His rules are still taught, and still the way you start.' },
      {
        say: 'Koch asked four things. They show you what it means to prove a cause.',
        board: {
          title: 'Koch’s postulates',
          lines: [
            '1. The microbe is found in every sick case, not in the healthy',
            '2. It can be grown in pure culture',
            '3. The culture makes a healthy host sick',
            '4. The same microbe is re-isolated from that host',
            'Limits: some microbes will not grow in culture; carriers',
          ],
        },
      },
      { say: 'Your first defense is not a cell at all. Skin, mucus, tears and stomach acid are barriers, backed by white blood cells that eat intruders.' },
      { say: 'If a microbe gets through, inflammation and fever kick in. That is innate immunity: fast, general, the same every time.' },
      {
        say: 'Adaptive immunity is slower but specific, and it remembers. B cells make antibodies that lock onto one target. T cells kill infected cells.',
        board: {
          title: 'Two layers of defense',
          lines: [
            'Innate: skin, mucus, phagocytes, fever. Fast, general.',
            'Adaptive: B cells (antibodies) and T cells. Slow, specific.',
            'Memory cells stay afterward: the next response is faster',
            'Vaccine = a safe look at the target, so memory forms first',
          ],
        },
      },
      {
        check: {
          ask: 'A child has had chickenpox once and does not get it again. Which part of the immune system explains this?',
          replies: ['Skin and mucus', 'Fever', 'Memory B and T cells'],
          right: 2,
          why: 'Memory cells from the first infection recognize the virus and react quickly the second time. Skin and fever are innate, the same for every new microbe.',
        },
      },
      { say: 'If enough people are immune, an outbreak runs out of people to infect. That protects the ones who cannot be vaccinated. We call it herd immunity.' },
      {
        say: 'How many is enough depends on how contagious it is. R₀ is the average number of people one sick person infects in a fully susceptible group.',
        board: {
          title: 'Herd immunity threshold',
          lines: [
            'R₀ = people infected by one case, when nobody is immune',
            'Threshold = 1 − 1/R₀',
            'R₀ = 2 → 1 − 0.5 = 50% immune',
            'R₀ = 4 → 1 − 0.25 = 75% immune',
            'More contagious means more need to be immune',
          ],
        },
      },
      {
        solve: {
          title: 'Herd immunity for a contagious disease',
          prompt: 'A new disease has R₀ = 5. What share of the population must be immune to stop it from spreading, using threshold = 1 − 1/R₀? Answer as a percent.',
          answer: 80,
          unit: '%',
          hints: [
            '1/R₀ = 1/5. As a decimal, that is?',
            '1 − 0.2 = 0.8. As a percent, that is 80%.',
          ],
          solution: '1/R₀ = 1/5 = 0.20. Threshold = 1 − 0.20 = 0.80, so 80% of the population must be immune.',
          after: 'Measles has an R₀ far above 5, which is why it returns first when vaccination slips.',
        },
      },
      {
        say: 'Antibiotics work because bacteria are not like us. Each hits a part that human cells lack or build differently. That is selective toxicity.',
        board: {
          title: 'How antibiotics work',
          lines: [
            'Wall: penicillins stop the wall being built; the cell bursts',
            'Ribosome (70S): tetracyclines, macrolides block protein-making',
            'DNA copying: fluoroquinolones jam the enzyme gyrase',
            'Folate: sulfonamides block a vitamin bacteria must make',
            'None of these hit viruses',
          ],
        },
      },
      { say: 'In 1928 Alexander Fleming saw a mold on a plate clear the staph around it. It was Penicillium. Antibiotics changed medicine within twenty years.' },
      {
        lab: {
          title: 'The disk diffusion test',
          at: 0,
          intro: 'Come to the demonstration table. A plate here is covered in bacteria, with paper disks holding three antibiotics.',
          steps: [
            {
              do: 'Look at the plate',
              see: 'A cloudy lawn of bacteria covers the agar. Around disk A is a wide clear circle, 25 mm across. Disk B has a small clear ring, 12 mm. Disk C has none.',
            },
            {
              do: 'Compare the rings',
              ask: 'Which antibiotic is working best against this bacterium?',
              replies: ['A', 'B', 'C'],
              right: 0,
              why: 'The drug spreads out from the disk. Where it is strong enough to stop growth, the lawn stays clear. A wide clear zone means this bacterium is sensitive to that drug.',
            },
            {
              do: 'Read disk C',
              ask: 'The lawn grows right up to disk C. What does that mean?',
              replies: ['The bacteria are resistant to drug C', 'Drug C is the strongest of the three', 'The disk was empty'],
              right: 0,
              why: 'No clear zone means the drug did not stop growth, so this strain resists it. Real labs compare zone sizes to standard charts for each drug and bacterium.',
            },
            {
              do: 'Look inside the ring of A',
              see: 'Inside the wide clear zone around A, a few tiny colonies are growing alone, like islands in the clear.',
            },
            {
              do: 'Explain the islands',
              ask: 'What are those lone colonies?',
              replies: ['Cells that survived the drug, now founding resistant colonies', 'Dust from the disk', 'Cells the drug could not reach'],
              right: 0,
              why: 'In a huge population a rare mutant can survive a drug that kills the rest. Each island started from a cell like that. This is resistance being born.',
            },
          ],
          record: 'In your own words: why is a clear zone with a few colonies inside it a warning?',
          after: 'Hospital labs run this test every day to choose which drug to use for a patient.',
        },
      },
      {
        say: 'Resistance is evolution at bacterial speed. A random mutation lets one cell survive a drug. The drug kills the rest, and its offspring take over.',
        board: {
          title: 'How resistance spreads',
          lines: [
            'Mutation gives a rare cell a way to survive the drug',
            'Selection: the drug kills the sensitive ones',
            'Survivors multiply; the population is now resistant',
            'Plasmids pass resistance genes to other bacteria',
            'Overuse and misuse give selection more chances',
          ],
        },
      },
      { say: 'Bacteria also trade genes. In conjugation one cell passes a plasmid to another, even another species, so resistance moves sideways too.' },
      { say: 'Resistant bacteria beat drugs by breaking them, pumping them out or changing the target. Penicillinase, for example, cuts penicillin’s ring open.' },
      {
        check: {
          ask: 'A patient with a viral cold gets antibiotics “just in case.” Why does this help resistance spread?',
          replies: [
            'It cures the virus faster, so more people travel',
            'It gives the patient’s harmless bacteria a drug to evolve against, with no benefit',
            'It makes the antibiotic stronger for next time',
          ],
          right: 1,
          why: 'The drug does nothing to the virus but still selects among the patient’s own bacteria, favoring any resistant ones that then can pass the genes on.',
        },
      },
      { say: 'What you can do is simple. Use antibiotics only when a clinician says you need one. Take them exactly as prescribed. Never share or save leftovers.' },
      {
        note: {
          prompt: 'In your own words, write a three-step story of how a resistant strain takes over, starting with one lucky mutant.',
          example: 'One cell in a billion has a mutation that blocks the drug. The drug kills all the others. The lucky cell divides and, within days, most bacteria are resistant.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Microbiology. See them, count them, know what each one is, and know how we win and lose. Take that into a hospital, a kitchen or a lab.' },
    ],
    recap: [
      'A pathogen causes disease. Koch’s postulates are four steps to show a given microbe causes a given disease.',
      'Innate defenses are fast and general; adaptive immunity (B and T cells) is specific and remembers. Vaccines build that memory safely.',
      'Herd immunity threshold = 1 − 1/R₀. Antibiotics hit bacterial walls, ribosomes, DNA copying or folate, and never viruses.',
      'Resistance comes from mutation plus selection, and spreads by plasmids. Antibiotics taken needlessly speed it up.',
    ],
    words: [
      { term: 'pathogen', means: 'a microbe that causes disease' },
      { term: 'virulence', means: 'how severe a pathogen’s disease is, and how well it can invade and damage a host' },
      { term: 'antibody', means: 'a protein made by B cells that locks onto one specific target' },
      { term: 'memory cell', means: 'a B or T cell kept after an infection so the next response is faster' },
      { term: 'herd immunity', means: 'protection of a group when enough people are immune that a disease cannot spread' },
      { term: 'selective toxicity', means: 'an antibiotic’s ability to harm bacteria while leaving human cells alone' },
      { term: 'resistance', means: 'the ability of a microbe to survive a drug that once killed it' },
    ],
    homework: {
      deed: 'Look up when antibiotics will not help',
      how: 'Find the CDC’s page on appropriate antibiotic use, or the patient information for one common antibiotic, such as amoxicillin, from MedlinePlus. Write down three illnesses for which antibiotics do not help, and three rules for taking one safely. Tell someone at home what you learned.',
    },
  },
];

export const EXAM = [
  {
    ask: 'After a full Gram stain, a bacterium looks purple under the microscope. What does that show?',
    replies: [
      'It has a thin wall and an outer membrane',
      'It has no cell wall',
      'It has a thick peptidoglycan wall',
      'It is a virus',
    ],
    right: 2,
    why: 'Purple after the alcohol wash means the dye stayed in, which a thick peptidoglycan wall allows: Gram-positive. A thin wall with an outer membrane loses the purple and ends up pink.',
  },
  {
    ask: 'A plate shows 62 colonies after you spread 0.1 mL of a 10⁻⁴ dilution. How many CFU per mL were in the original sample?',
    replies: ['6.2 × 10⁴', '6.2 × 10⁶', '6.2 × 10³', '6.2 × 10⁷'],
    right: 1,
    why: 'CFU/mL = 62 ÷ (0.1 × 0.0001) = 62 ÷ 0.00001 = 6,200,000, or 6.2 × 10⁶. Always divide by both the volume plated and the dilution.',
  },
  {
    ask: 'A microscope has a 10× eyepiece. Which objective gives a total magnification of 400×?',
    replies: ['4×', '10×', '100×', '40×'],
    right: 3,
    why: 'Total magnification is eyepiece × objective, so the objective must be 400 ÷ 10 = 40×. The 100× lens would give 1,000× and needs oil.',
  },
  {
    ask: 'Why is boiling water not enough to sterilize a jar of home-canned vegetables?',
    replies: [
      'Boiling creates new bacteria',
      'Water cannot reach 100 °C at sea level',
      'Endospores can survive boiling, and an autoclave or pressure canner is needed',
      'Boiling kills viruses only',
    ],
    right: 2,
    why: 'Boiling at 100 °C kills most growing cells but not endospores. Sealed jars are free of oxygen, so spores of Clostridium botulinum can grow. Pressure canning reaches higher temperatures.',
  },
  {
    ask: 'In a tube of broth, growth appears only at the very bottom, away from air. What kind of microbe is it?',
    replies: ['Obligate anaerobe', 'Obligate aerobe', 'Facultative anaerobe', 'Thermophile'],
    right: 0,
    why: 'Growth only where there is no oxygen means oxygen is harmful: an obligate anaerobe. An aerobe would grow at the top, and a facultative microbe would grow all the way through.',
  },
  {
    ask: 'Why does hand soap help against some viruses, such as influenza?',
    replies: [
      'Soap kills the host cell',
      'Soap makes the virus too hot',
      'Soap acts as an antibiotic',
      'Soap breaks the fatty envelope and washes the pieces away',
    ],
    right: 3,
    why: 'Soap molecules dissolve lipids. Enveloped viruses such as influenza fall apart when the envelope breaks, and washing carries off the rest. Antibiotics do not come into it.',
  },
  {
    ask: 'A doctor says an infection is viral and offers no antibiotic. What is the best reason?',
    replies: [
      'Viruses have no wall or ribosomes of their own for the drug to target',
      'Viruses are always harmless',
      'Antibiotics cause viral infections',
      'Antibiotics are too expensive for viral cases',
    ],
    right: 0,
    why: 'Antibiotics target bacterial structures such as the wall and the 70S ribosome. A virus has none, since it uses its host’s machinery, so the drug would only add side effects and resistance risk.',
  },
  {
    ask: 'A brewer’s yeast turns glucose into ethanol and carbon dioxide. What does this process let bakers do with yeast?',
    replies: [
      'Make dough rise, since the CO₂ makes bubbles',
      'Make bread salty',
      'Kill bacteria in the flour with ethanol',
      'Turn starch into protein',
    ],
    right: 0,
    why: 'Fermentation releases CO₂, which gets trapped in the dough and inflates it. The ethanol evaporates in the oven.',
  },
  {
    ask: 'A hospital notices that a bacterium once killed by drug X now survives it in many patients. Which statement best explains this?',
    replies: [
      'The bacteria decided to become resistant',
      'Resistant mutants survived the drug, reproduced, and became the common type',
      'The drug taught the bacteria how to resist',
      'The patients stopped taking vitamins',
    ],
    right: 1,
    why: 'Resistance is natural selection. A rare mutant survives the drug, the sensitive cells die, and the survivor’s offspring fill the space. The bacteria do not choose, and the drug does not teach.',
  },
  {
    ask: 'A disease has R₀ = 2. What share of a population needs to be immune to stop it spreading?',
    replies: ['25%', '75%', '90%', '50%'],
    right: 3,
    why: 'Threshold = 1 − 1/R₀ = 1 − 1/2 = 0.5, so 50%. If it were 4, you would need 75%: the more contagious, the larger the share.',
  },
];
