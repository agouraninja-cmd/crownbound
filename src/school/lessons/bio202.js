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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bio202-5',
    title: 'Plate counts and dilutions on your own',
    minutes: 12,
    goals: [
      'Pick the one plate in a dilution series that can be counted',
      'Work out CFU per mL from a plate, whatever volume was plated',
      'Catch the usual counting mistakes before they reach a report',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned what a plate count is. Now you do them until you are sure, the way a lab technician does.',
        board: {
          title: 'BIO 202 · Lesson 5: Counting in real life',
          lines: [
            'Choosing the right plate from a series',
            'The formula, with any volume plated',
            'Mistakes that make the answer wrong by 10 or 100 times',
            'Checking your own work',
          ],
        },
      },
      { say: 'Real samples are never one tidy dilution. A lab spreads several, then picks the plate that can be trusted. That choice is half the skill.' },
      {
        say: 'Remember the rule from Lesson 1: count only plates with 30 to 300 colonies. Here is how it looks on a whole series.',
        board: {
          title: 'Pond water, 0.1 mL spread per plate',
          lines: [
            'dilution 10⁻³: too many to count (a crowded smear)',
            'dilution 10⁻⁴: 164 colonies  ← use this one',
            'dilution 10⁻⁵: 17 colonies (under 30, too few)',
            'Too few: chance matters. Too many: colonies merge.',
          ],
        },
      },
      {
        check: {
          ask: 'A series gives: 10⁻² crowded, 10⁻³ with 212 colonies, 10⁻⁴ with 24 colonies. Which plate do you count?',
          replies: ['The 10⁻² plate, it has the most', 'The 10⁻³ plate with 212', 'The 10⁻⁴ plate with 24'],
          right: 1,
          why: 'Only 212 falls between 30 and 300. The crowded plate cannot be counted, and 24 colonies is too few to trust, because luck matters at small numbers.',
        },
      },
      { say: 'Now the formula, written so it works for any plating. Volume plated is whatever you actually put on the agar, in mL.' },
      {
        say: 'Worked case. Pond water, the 10⁻⁴ plate above, 0.1 mL spread, 164 colonies.',
        board: {
          title: 'CFU/mL = colonies ÷ (mL plated × dilution)',
          lines: [
            'mL plated × dilution = 0.1 × 0.0001 = 0.00001',
            'CFU/mL = 164 ÷ 0.00001',
            '= 16,400,000',
            '= 1.64 × 10⁷ CFU/mL in the pond water',
          ],
        },
      },
      { say: 'Check it by the other plate. The 10⁻⁵ plate had 17, which gives 17 ÷ 0.000001 = 17,000,000. Close. Two plates agreeing is your safety net.' },
      { say: 'A technician also writes down the plates she did not use, and why. A logbook that holds only the answer is half a record.' },
      {
        solve: {
          title: 'A series on your own',
          prompt: 'A lake sample, 0.1 mL spread per plate. The 10⁻² plate was crowded, the 10⁻³ plate had 245 colonies and the 10⁻⁴ plate had 26. How many CFU per mL in the lake sample?',
          answer: 2450000,
          unit: 'CFU/mL',
          accept: ['2.45e6', '2.45x10^6', '2.45×10⁶', '2.45 x 10^6'],
          hints: [
            'Pick the plate with 30 to 300 colonies. Only the 10⁻³ plate qualifies.',
            'mL plated × dilution = 0.1 × 0.001 = 0.0001. Then 245 ÷ 0.0001.',
          ],
          solution: 'The 10⁻³ plate is the countable one. 0.1 × 0.001 = 0.0001. CFU/mL = 245 ÷ 0.0001 = 2,450,000, or 2.45 × 10⁶.',
          after: 'Good. Choosing the plate came first, the arithmetic second. That is the order to work in every time.',
        },
      },
      { say: 'Now the mistakes. Every one of these has made a real lab result wrong by a factor of ten or more.' },
      {
        say: 'Learn to look for them in your own work before anyone else does.',
        board: {
          title: 'Four common counting mistakes',
          lines: [
            '1. Counting a plate outside 30–300',
            '2. Forgetting the volume plated (off by 10 for 0.1 mL)',
            '3. Using 10⁻⁴ as 10⁴ (the dilution is a fraction)',
            '4. Counting dust, bubbles or a spreader as colonies',
            'Sense check: is the answer near the other plates’?',
          ],
        },
      },
      { say: 'Mistake three is sneaky. 10⁻⁴ is the fraction 0.0001. Dividing by 10⁴ instead makes the answer wrong by a factor of a hundred million.' },
      {
        check: {
          ask: 'You count 88 colonies from 0.1 mL of a 10⁻⁴ dilution and write 880,000 CFU/mL. What went wrong?',
          replies: ['You counted too few colonies', 'You left out the 0.1 mL, so you are ten times too low', 'Nothing, 880,000 is right'],
          right: 1,
          why: 'The right answer is 88 ÷ (0.1 × 0.0001) = 8,800,000. Dividing by the dilution alone (88 ÷ 0.0001 = 880,000) forgets that you plated only a tenth of a mL.',
        },
      },
      {
        lab: {
          title: 'Counting a real series',
          at: 0,
          intro: 'Come to the demonstration table. Three plates from one river-water sample are laid out, each spread with 0.1 mL.',
          steps: [
            {
              do: 'Look at the 10⁻³ plate',
              see: 'It is a carpet of merged colonies. You could not count it if you tried.',
            },
            {
              do: 'Count the 10⁻⁴ plate and glance at the 10⁻⁵ plate',
              see: 'The 10⁻⁴ plate has 88 colonies, each its own dot. The 10⁻⁵ plate has 9, which is too few to rely on.',
            },
            {
              do: 'Choose the plate and work the formula',
              ask: 'What is the CFU per mL of the river water?',
              replies: ['8.8 × 10⁶', '8.8 × 10⁵', '8.8 × 10⁷'],
              right: 0,
              why: '88 ÷ (0.1 × 0.0001) = 88 ÷ 0.00001 = 8,800,000, which is 8.8 × 10⁶. The 10⁵ answer forgets the 0.1 mL.',
            },
            {
              do: 'Cross-check with the 10⁻⁵ plate',
              ask: 'The 10⁻⁵ plate has 9 colonies. What does it suggest, and is it reliable?',
              replies: ['9,000,000, but only a rough guide at that count', '90,000, and it is very reliable', 'Nothing, you must ignore it entirely'],
              right: 0,
              why: '9 ÷ 0.000001 = 9,000,000, close to the other plate. With so few colonies it is only a rough guide, but agreeing with the good plate raises your confidence.',
            },
          ],
          record: 'In your own words: why do you spread more than one dilution when you only need one count?',
          after: 'Two plates, one answer. That is what a technician writes in the logbook.',
        },
      },
      { say: 'One more, and this time the volume is different. Some methods mix a whole milliliter into the agar, called a pour plate.' },
      {
        solve: {
          title: 'A pour plate',
          prompt: 'You mix 1.0 mL of a 10⁻⁴ dilution into melted agar. After incubation there are 87 colonies. How many CFU per mL in the original sample?',
          answer: 870000,
          unit: 'CFU/mL',
          accept: ['8.7e5', '8.7x10^5', '8.7×10⁵', '8.7 x 10^5'],
          hints: [
            'Use the same formula. This time mL plated is 1.0, not 0.1.',
            '1.0 × 0.0001 = 0.0001. Then 87 ÷ 0.0001.',
          ],
          solution: 'mL plated × dilution = 1.0 × 0.0001 = 0.0001. CFU/mL = 87 ÷ 0.0001 = 870,000, or 8.7 × 10⁵.',
          after: 'The formula never changes. Only the numbers you put into it do.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide which plate in a dilution series to count, and why not just count the one with the most colonies?',
          look: ['30', '300', 'too few', 'merge'],
          model: 'Count the plate with 30 to 300 colonies. With fewer, chance makes the count unreliable; with more, colonies grow together and cannot be counted separately. The plate with the most colonies is usually too crowded.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we pull out of counting and into identifying: what is this microbe, from a handful of simple tests?' },
    ],
    recap: [
      'Count only a plate with 30 to 300 colonies. Choosing the plate comes before any arithmetic.',
      'CFU/mL = colonies ÷ (mL plated × dilution), with the real volume you plated.',
      'Common mistakes: wrong plate, forgotten volume, dilution used as a whole number, dust counted as colonies.',
      'Cross-check against a second plate. If the answers disagree wildly, look for the slip.',
    ],
    words: [
      { term: 'dilution series', means: 'a row of tubes, each a tenfold dilution of the one before' },
      { term: 'spread plate', means: 'a plate where a small measured volume is spread over the agar surface' },
      { term: 'pour plate', means: 'a plate where the sample is mixed into melted agar, which then sets' },
      { term: 'countable plate', means: 'a plate with 30 to 300 colonies, the range that can be trusted' },
      { term: 'sense check', means: 'asking whether an answer is about the size you expected before you trust it' },
    ],
    homework: {
      deed: 'Do three plate-count calculations from a practice sheet',
      how: '1. On paper, make up a series for one sample: 10⁻², 10⁻³, 10⁻⁴ plates with colony counts, one of them crowded, one in range, one too few. 2. Circle the countable plate and say why. 3. Work out CFU per mL with 0.1 mL plated. 4. Work it again as if 1.0 mL had been plated. 5. Write one sentence on which mistake you would be most likely to make.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bio202-6',
    title: 'Identifying an unknown from a few tests',
    minutes: 13,
    goals: [
      'Use the Gram stain, shape and growth to narrow an unknown',
      'Read a catalase, coagulase and MacConkey result',
      'Say how sure a set of tests makes you, and what to do next',
    ],
    steps: [
      {
        say: 'A clinical lab gets a plate with a colony nobody has named. The technician does not guess. She runs a short ladder of tests, each cutting the options.',
        board: {
          title: 'BIO 202 · Lesson 6: Who is it?',
          lines: [
            'Start broad: Gram stain and shape',
            'Then one test at a time: catalase, coagulase',
            'Plates that sort by growth: MacConkey',
            'How sure are you, and what next?',
          ],
        },
      },
      { say: 'You already have the first two clues from Lesson 1: purple or pink, and the cell shape. From those alone you can often name a likely group.' },
      {
        say: 'Catalase is an enzyme that breaks down hydrogen peroxide. Drop peroxide on a colony: bubbles of oxygen mean catalase-positive.',
        board: {
          title: 'The catalase test',
          lines: [
            'Drop of 3% hydrogen peroxide on a colony',
            'Bubbles = catalase-positive',
            'Staphylococcus: positive',
            'Streptococcus: negative',
          ],
        },
      },
      { say: 'That one test splits the two Gram-positive cocci that people mix up most. Clusters and bubbles point to Staph. Chains and no bubbles point to Strep.' },
      {
        say: 'Staphylococcus has a famous member. Staphylococcus aureus makes coagulase, an enzyme that clots plasma. The others in the group mostly do not.',
        board: {
          title: 'Gram-positive cocci in clusters',
          lines: [
            'catalase-positive: Staphylococcus',
            'then coagulase test:',
            'coagulase-positive: Staphylococcus aureus',
            'coagulase-negative: other Staphylococcus',
          ],
        },
      },
      {
        check: {
          ask: 'Purple cocci in chains show no bubbles with hydrogen peroxide. Which genus fits best?',
          replies: ['Staphylococcus', 'Streptococcus', 'Escherichia'],
          right: 1,
          why: 'Cocci in chains with a negative catalase fit Streptococcus. Staphylococcus would bubble, and Escherichia is a Gram-negative rod, which would stain pink.',
        },
      },
      {
        lab: {
          title: 'Naming an unknown colony',
          at: 0,
          intro: 'Come to the demonstration table. An unknown colony from a skin swab sits on a plate. We will ladder our way to a name.',
          steps: [
            {
              do: 'Gram stain a smear of the colony',
              see: 'Under oil you see purple spheres packed in grape-like clusters.',
            },
            {
              do: 'Add hydrogen peroxide to a fresh colony',
              see: 'It fizzes at once. Tiny bubbles of oxygen rise from the colony.',
            },
            {
              do: 'Narrow the group',
              ask: 'Purple, clusters, bubbles: what is the group?',
              replies: ['Staphylococcus', 'Streptococcus', 'Pseudomonas'],
              right: 0,
              why: 'Gram-positive cocci in clusters that are catalase-positive are Staphylococcus. Streptococcus is catalase-negative, and Pseudomonas is a Gram-negative rod.',
            },
            {
              do: 'Mix a colony into rabbit plasma',
              see: 'After a few hours the plasma sets into a clot. The test is coagulase-positive.',
            },
            {
              do: 'Name the species',
              ask: 'Which species does the full set of results point to?',
              replies: ['Staphylococcus epidermidis', 'Staphylococcus aureus', 'Streptococcus pyogenes'],
              right: 1,
              why: 'Clusters, catalase-positive and coagulase-positive is Staphylococcus aureus. S. epidermidis is coagulase-negative, and S. pyogenes would be a catalase-negative chain.',
            },
          ],
          record: 'In your own words: what did each test rule out?',
          after: 'Three small tests, one name. Real labs add other methods, but the logic is the same.',
        },
      },
      { say: 'Gram-negative rods need a different ladder. Many live in the gut, and a plate called MacConkey agar sorts them by what they eat.' },
      {
        say: 'MacConkey agar has bile salts and a dye that stop most Gram-positive cells. It also holds lactose and a pH indicator.',
        board: {
          title: 'MacConkey agar',
          lines: [
            'Selective: grows Gram-negatives, stops most Gram-positives',
            'Differential: shows who ferments lactose',
            'Lactose fermenter: pink colonies (E. coli)',
            'Non-fermenter: colorless colonies (Salmonella)',
          ],
        },
      },
      { say: 'Add an oxidase test, a single drop on a filter paper. Pseudomonas turns it purple. E. coli and Salmonella do not.' },
      {
        solve: {
          title: 'A Gram-negative unknown',
          prompt: 'From a urine culture: a pink Gram-negative rod that grows pink on MacConkey agar and is oxidase-negative. Name the species that causes most urinary infections and fits.',
          answer: 'Escherichia coli',
          accept: ['E. coli', 'E coli', 'E.coli', 'escherichia coli'],
          hints: [
            'Pink on MacConkey means it ferments lactose. Oxidase-negative rules out Pseudomonas.',
            'The most common cause of urinary infection is a gut bacterium, abbreviated E. coli.',
          ],
          solution: 'Gram-negative rod, lactose fermenter, oxidase-negative: Escherichia coli, by far the most common cause of urinary tract infections.',
          after: 'Right. Notice you said fits, not is proven. Next comes how sure you really are.',
        },
      },
      { say: 'A strain that is rare, or odd in one test, is where beginners go wrong. A ladder narrows the options; it does not close them.' },
      { say: 'Be honest about certainty. A few tests give you a strong likelihood, not a certainty, because other species can share your results.' },
      {
        say: 'That is why labs confirm. Many use a mass spectrometer, MALDI-TOF, that names a colony in minutes. Your ladder stays as a cross-check.',
        board: {
          title: 'Say how sure you are',
          lines: [
            'Tests that agree raise confidence',
            'A test that disagrees means stop and repeat',
            'Write what you did, not only the name',
            'Confirm before it affects care',
          ],
        },
      },
      {
        check: {
          ask: 'The Gram stain shows purple cocci in clusters, but the colony does not fizz with peroxide. What should you do?',
          replies: ['Report Staphylococcus, since the clusters are what matter', 'Stop and repeat the tests, since the results disagree', 'Ignore the peroxide test, it is less reliable'],
          right: 1,
          why: 'Staphylococcus is catalase-positive, so clusters with no bubbles do not fit one organism. A mixed culture or a slip in the test can cause it. Disagreeing results mean repeat, not report.',
        },
      },
      { note: { prompt: 'Draw the ladder in your notebook: Gram, shape, catalase, coagulase, MacConkey. Which test would you run first, and why?', example: 'Gram stain and shape first, because they are fast and rule out half the options.' } },
      { pause: PAUSE },
      { say: 'Next, growth in numbers: how fast a population climbs, and how to work out a doubling time from your data.' },
    ],
    recap: [
      'Work from broad to narrow: Gram stain and shape first, then single-purpose tests.',
      'Catalase bubbles point to Staphylococcus, none to Streptococcus. Coagulase-positive Staph is S. aureus.',
      'MacConkey agar grows Gram-negatives and shows lactose fermenters pink. Oxidase separates Pseudomonas.',
      'Tests give likelihood. If two results disagree, repeat; confirm before anything affects care.',
    ],
    words: [
      { term: 'catalase', means: 'an enzyme that breaks hydrogen peroxide into water and oxygen; bubbles show it is present' },
      { term: 'coagulase', means: 'an enzyme that clots blood plasma; made by Staphylococcus aureus' },
      { term: 'selective medium', means: 'a growth plate that lets some microbes grow and stops others' },
      { term: 'differential medium', means: 'a growth plate that shows a difference between microbes, such as color' },
      { term: 'oxidase test', means: 'a one-drop test that turns purple for some bacteria, such as Pseudomonas' },
      { term: 'MALDI-TOF', means: 'a mass spectrometer that identifies bacteria in minutes from their proteins' },
    ],
    homework: {
      deed: 'Build an identification flowchart for four bacteria',
      how: '1. Pick four bacteria from this lesson (for example S. aureus, S. epidermidis, a Streptococcus and E. coli). 2. On one page, draw a flowchart that separates all four using Gram stain, shape, catalase, coagulase and MacConkey. 3. Test it: hand it to someone at home and ask them to follow it for an invented result set. 4. Fix any step they got stuck on.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bio202-7',
    title: 'Growth math: doubling time and generations',
    minutes: 12,
    goals: [
      'Work out how many cells there are after a given time',
      'Find a doubling time from two counts',
      'Explain why real growth falls short of the formula',
    ],
    steps: [
      {
        say: 'Growth is the most dangerous number in food safety and the most useful in the lab. Today you learn to compute it and to read it back.',
        board: {
          title: 'BIO 202 · Lesson 7: Growth math',
          lines: [
            'Generations: n = time ÷ doubling time',
            'Cells: N = N₀ × 2ⁿ',
            'Finding the doubling time from two counts',
            'Why real curves flatten',
          ],
        },
      },
      { say: 'In Lesson 2 you met binary fission: one cell makes two. Now we turn it into arithmetic you can do on paper.' },
      {
        say: 'Two ideas. The doubling time, td, is how long one doubling takes. The number of generations, n, is how many doublings fit in the time.',
        board: {
          title: 'The two formulas',
          lines: [
            'n = t ÷ td    (generations)',
            'N = N₀ × 2ⁿ   (cells after n doublings)',
            'N₀ = cells at the start',
            'Keep t and td in the same unit (minutes!)',
          ],
        },
      },
      { say: 'In ideal conditions E. coli can double about every 20 minutes. Many others are slower. Always use the number you are given.' },
      {
        say: 'Worked case. One cell, doubling every 20 minutes, left for 3 hours.',
        board: {
          title: 'One cell for 3 hours at td = 20 min',
          lines: [
            't = 3 h = 180 minutes',
            'n = 180 ÷ 20 = 9 generations',
            'N = 1 × 2⁹ = 512 cells',
            'After 6 hours (n = 18): 262,144 cells',
          ],
        },
      },
      {
        check: {
          ask: 'You start with 200 cells and td is 30 minutes. How many generations in 2 hours?',
          replies: ['2', '4', '240'],
          right: 1,
          why: '2 hours is 120 minutes, and 120 ÷ 30 = 4. The 2 comes from forgetting to convert hours to minutes, and 240 from multiplying instead of dividing.',
        },
      },
      {
        solve: {
          title: 'Cells after a few hours',
          prompt: 'A food sample starts with 200 bacteria. Doubling time is 30 minutes. How many bacteria are there after 3 hours, if growth is ideal?',
          answer: 12800,
          unit: 'cells',
          accept: ['12,800'],
          hints: [
            '3 hours is 180 minutes. n = 180 ÷ 30.',
            'n = 6, so N = 200 × 2⁶ = 200 × 64.',
          ],
          solution: 'n = 180 ÷ 30 = 6. N = 200 × 2⁶ = 200 × 64 = 12,800 cells.',
          after: 'Six generations multiplied the count by 64. Small numbers of doublings move fast.',
        },
      },
      { say: 'Now run it backward. Often you have two counts and need the doubling time. Find n first, then divide.' },
      {
        say: 'To find n, ask how many times you must double the start to reach the end. Each doubling is a factor of two.',
        board: {
          title: 'Doubling time from two counts',
          lines: [
            'Start 1,000, end 16,000 in 2 h',
            'Ratio = 16,000 ÷ 1,000 = 16 = 2⁴, so n = 4',
            'td = time ÷ n = 120 min ÷ 4',
            '= 30 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'Find the doubling time',
          prompt: 'A culture grows from 1,000 cells to 64,000 cells in 3 hours. What is the doubling time in minutes?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'The ratio is 64,000 ÷ 1,000 = 64. How many times must you double to reach 64?',
            '64 = 2⁶, so n = 6. Time is 180 minutes.',
          ],
          solution: 'Ratio = 64 = 2⁶, so n = 6 generations. td = 180 ÷ 6 = 30 minutes.',
          after: 'Good. Work with powers of two and the answer comes out round.',
        },
      },
      { say: 'A shortcut: 10 doublings is about a thousandfold, because 2¹⁰ is 1,024. That is how a pinch of cells becomes a problem overnight.' },
      {
        check: {
          ask: 'Cells double every 20 minutes. About how long to go from 1,000 to about 1,000,000, a thousandfold rise?',
          replies: ['About 20 minutes', 'About 3 hours and 20 minutes', 'About 33 hours'],
          right: 1,
          why: 'A thousandfold rise is about 10 doublings, and 10 × 20 minutes = 200 minutes, which is 3 hours and 20 minutes. Overnight is plenty of time.',
        },
      },
      { say: 'Keep one habit from the plate counts: say the unit at every step. Minutes with minutes, hours with hours, or the generations come out wrong.' },
      { say: 'But the formula describes the best case only. Real curves flatten, and you know why from Lesson 2.' },
      {
        say: 'Food runs short, wastes pile up, space runs out. A real culture shows a lag, then rapid growth, then a plateau and a decline.',
        board: {
          title: 'Why real growth is smaller than N₀ × 2ⁿ',
          lines: [
            'Lag phase: cells are adjusting, not dividing yet',
            'Log phase: the formula works here',
            'Stationary: food runs out, growth stops',
            'Death: wastes build up, cells die',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the formula N₀ × 2ⁿ overstate how many cells you will have after 24 hours?',
          look: ['lag', 'nutrients', 'run out', 'plateau', 'stationary'],
          model: 'The formula assumes doubling never stops. In real life cells spend time in a lag phase first, then food runs out and wastes build up, so the culture reaches a plateau and then declines rather than doubling forever.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a drug on a plate: how to read a zone, what S, I and R mean, and how a hospital chooses what to give.' },
    ],
    recap: [
      'Generations n = time ÷ doubling time, in the same units. Cells N = N₀ × 2ⁿ.',
      'To find a doubling time, turn the ratio of counts into a power of two to get n, then divide time by n.',
      'Ten doublings is about a thousandfold. That is why a few cells become a problem overnight.',
      'Real cultures have a lag, a log phase, a plateau and a decline, so the formula holds only in the log phase.',
    ],
    words: [
      { term: 'doubling time', means: 'the time a population takes to double in number' },
      { term: 'generation', means: 'one doubling of a population: one round of cell division' },
      { term: 'lag phase', means: 'the start of growth when cells are adjusting and not yet dividing fast' },
      { term: 'log phase', means: 'the stage of fastest steady growth, when the doubling formula works' },
      { term: 'stationary phase', means: 'the stage when growth stops because nutrients run low' },
    ],
    homework: {
      deed: 'Work a growth problem about your own kitchen',
      how: '1. Pick a food that can spoil, such as cooked rice or a pot of soup. 2. Assume it holds 100 bacteria and they double every 30 minutes. 3. Work out how many there would be after 2 hours, 4 hours and 8 hours. 4. Put the three answers in a small table. 5. Write two sentences: what the table says about leaving food out, and why the real number would be smaller than your table says.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bio202-8',
    title: 'Reading a drug test and an antibiogram',
    minutes: 13,
    goals: [
      'Read a zone of inhibition as susceptible, intermediate or resistant',
      'Find a minimum inhibitory concentration from a row of tubes',
      'Use a hospital antibiogram to see why a narrow drug is chosen',
    ],
    steps: [
      {
        say: 'You met the disk test in Lesson 4. Today you read results the way a lab does, and see how a hospital uses a whole year of them.',
        board: {
          title: 'BIO 202 · Lesson 8: Reading the drug tests',
          lines: [
            'Zone of inhibition: S, I or R',
            'MIC: the lowest dose that stops growth',
            'The antibiogram: a hospital’s yearly scorecard',
            'Narrow versus broad drugs',
          ],
        },
      },
      { say: 'Remember the picture: a lawn of bacteria, a paper disk soaked in a drug, and a clear ring where the bacteria could not grow. That ring is the zone.' },
      {
        say: 'A lab does not eyeball a ring. It measures across it in millimeters and checks a chart for that drug and that bacterium.',
        board: {
          title: 'Reading the ring (teaching chart only)',
          lines: [
            'zone 18 mm or more: S (susceptible)',
            'zone 15 to 17 mm: I (intermediate)',
            'zone 14 mm or less: R (resistant)',
            'Real charts differ by drug and microbe',
          ],
        },
      },
      { say: 'Real cutoffs come from a standards body, the Clinical and Laboratory Standards Institute (CLSI), and differ for every drug and microbe.' },
      {
        check: {
          ask: 'On the chart above, a zone of 12 mm means which result?',
          replies: ['S, because there is some clear ring', 'I, because it is in the middle', 'R, because the ring is too small'],
          right: 2,
          why: 'A small ring means the drug did not stop the bacteria much. At 14 mm or less it reads resistant. A ring always exists, so its presence alone tells you nothing.',
        },
      },
      {
        lab: {
          title: 'Reading a disk plate',
          at: 0,
          intro: 'Come to the demonstration table. A plate has three drug disks on a lawn of one bacterium. Use the teaching chart.',
          steps: [
            {
              do: 'Measure the ring around disk A',
              see: 'You hold the ruler to the clear ring and read 22 mm across.',
            },
            {
              do: 'Call it',
              ask: 'Disk A has a 22 mm zone. What is the result?',
              replies: ['S, susceptible', 'I, intermediate', 'R, resistant'],
              right: 0,
              why: '22 mm is above the 18 mm cutoff, so the bacteria are susceptible. A larger ring means the drug worked well.',
            },
            {
              do: 'Measure disk B and disk C',
              see: 'Disk B has a 16 mm ring. Disk C has only a tiny clear edge, 8 mm across.',
            },
            {
              do: 'Call disk B',
              ask: 'What does a 16 mm zone mean?',
              replies: ['Susceptible', 'Intermediate', 'Resistant'],
              right: 1,
              why: '16 mm falls between 15 and 17, the intermediate band. It is not a clear yes, and a lab would often report it with a caution.',
            },
            {
              do: 'Pick the drug to report as usable',
              ask: 'Which disks suggest a drug that works against this bacterium?',
              replies: ['Disk A only', 'Disks A and B', 'Disk C'],
              right: 0,
              why: 'Only A is clearly susceptible. B is intermediate, which a doctor treats with caution, and C is resistant.',
            },
          ],
          record: 'In your own words: why does the doctor care about a number and not just whether there is a ring?',
          after: 'A ruler and a chart turn a plate into advice a doctor can use.',
        },
      },
      { say: 'The ring is a quick guide. A more exact number is the minimum inhibitory concentration, or MIC.' },
      {
        say: 'To find an MIC, a lab puts the same number of bacteria in a row of tubes, each with half the drug of the last.',
        board: {
          title: 'MIC by tube dilution (µg/mL)',
          lines: [
            'tube drug:  64   32   16    8    4    2',
            'growth:     no   no   no   no  yes  yes',
            'Clear = no growth. Cloudy = growth.',
            'MIC = the lowest dose with no growth',
          ],
        },
      },
      {
        solve: {
          title: 'Find the MIC',
          prompt: 'Tubes hold 64, 32, 16, 8, 4 and 2 µg/mL of a drug. The first four are clear and the last two are cloudy. What is the MIC in µg/mL?',
          answer: 8,
          unit: 'µg/mL',
          hints: [
            'Clear tubes have no growth. Look for the lowest dose among the clear ones.',
            'The clear tubes are 64, 32, 16 and 8. The lowest of them is the MIC.',
          ],
          solution: 'The lowest concentration with no growth is the MIC. The clear tubes are 64, 32, 16 and 8, so the MIC is 8 µg/mL. The tube with 4 was cloudy, so 4 was not enough.',
          after: 'For the same drug and microbe, a lower MIC means less drug is needed to stop growth.',
        },
      },
      { say: 'Notice the tubes halve at each step. Labs use two-fold steps because they cover a wide range with few tubes and stay easy to compare.' },
      { say: 'Now zoom out. A hospital lab keeps a year of results and publishes a summary called an antibiogram.' },
      { say: 'It lists, for each bacterium, the percent of isolates that were susceptible to each drug.' },
      {
        say: 'Doctors use it before the lab has a result on their own patient, to choose a good first drug.',
        board: {
          title: 'An antibiogram, one row (invented numbers)',
          lines: [
            'E. coli, 120 isolates this year',
            'Drug X: 90 susceptible = 75%',
            'Drug Y: 114 susceptible = 95%',
            'Doctors lean toward the drug that works most often',
          ],
        },
      },
      {
        solve: {
          title: 'Percent susceptible',
          prompt: 'In one year a hospital tested 160 isolates of one bacterium against a drug. 128 were susceptible. What percent were susceptible?',
          answer: 80,
          unit: '%',
          hints: [
            'Percent = part ÷ whole × 100.',
            '128 ÷ 160 = 0.8.',
          ],
          solution: '128 ÷ 160 = 0.8, so 80% of isolates were susceptible.',
          after: 'Eighty percent means roughly one in five isolates would not be stopped. That matters.',
        },
      },
      { say: 'Why not always use the strongest drug? A broad drug kills many species, including your helpful gut bacteria, and every use pushes resistance up.' },
      {
        check: {
          ask: 'A lab finds the bacterium is susceptible to both a narrow drug and a broad drug. Which is usually the better choice?',
          replies: ['The broad drug, to be safe', 'The narrow drug, since it harms fewer other microbes', 'Both together'],
          right: 1,
          why: 'Once the culprit is known, the narrowest drug that works is preferred. It spares your normal microbes and slows the spread of resistance. This habit is called stewardship.',
        },
      },
      { note: { prompt: 'In your notebook write the difference between a zone of inhibition and an MIC in one sentence each.', example: 'A zone is a ring on a plate; an MIC is the lowest dose that stopped growth in a tube.' } },
      { pause: PAUSE },
      { say: 'That closes Unit 2. Next comes Unit 3, the work itself: a restaurant kitchen, a clinical lab, a ward and an outbreak.' },
    ],
    recap: [
      'A zone of inhibition is measured in millimeters and read against a chart as S, I or R. A larger ring means the drug worked better.',
      'The MIC is the lowest dose that stops visible growth. For one drug and microbe, a lower MIC means less drug is needed.',
      'An antibiogram is the hospital’s percent-susceptible table for each drug and each bacterium over a year.',
      'Prefer the narrowest drug that works. Broad drugs harm other microbes and push resistance up.',
    ],
    words: [
      { term: 'zone of inhibition', means: 'the clear ring around a drug disk where bacteria could not grow' },
      { term: 'susceptible (S)', means: 'a microbe the drug is expected to stop at normal doses' },
      { term: 'resistant (R)', means: 'a microbe the drug is not expected to stop' },
      { term: 'MIC', means: 'minimum inhibitory concentration: the lowest drug dose that stops visible growth' },
      { term: 'antibiogram', means: 'a yearly table of the percent of isolates susceptible to each drug' },
      { term: 'stewardship', means: 'using antibiotics only when needed, and the narrowest one that works' },
    ],
    homework: {
      deed: 'Make a one-page guide to reading a disk test',
      how: '1. On one page, draw a plate with three disks and three rings of different sizes. 2. Label each ring with its size in mm and call it S, I or R using this lesson’s teaching chart. 3. Add a second drawing of six tubes for an MIC and mark the MIC. 4. Show it to someone at home and ask them to read it back to you. Do not use it for any real treatment decision.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bio202-9',
    title: 'On the job: a kitchen and its food-safety log',
    minutes: 13,
    goals: [
      'Name the temperatures and times that keep bacteria from multiplying in food',
      'Fill in a time-and-temperature log line, including a corrective action',
      'Write a short, plain handoff note to a kitchen manager',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. From here we work the way people paid to use microbiology work. Today is a restaurant kitchen, on a busy Tuesday.',
        board: {
          title: 'BIO 202 · Lesson 9: The kitchen',
          lines: [
            'The case: a big pot of chili and a walk-in cooler',
            'The system: critical control points',
            'The numbers: hot, cold, cooking and cooling',
            'The record: a log and a note to the manager',
          ],
        },
      },
      { say: 'You are the shift’s food-safety lead. The chef hands you a thermometer: the chili came off the stove at 4:30, and the cooler feels warm. Check both.' },
      {
        say: 'Kitchens use HACCP: hazard analysis and critical control points. It began with food for astronauts and now covers plants and restaurants.',
        board: {
          title: 'HACCP, in plain steps',
          lines: [
            'Find the hazards: which microbes, at which step',
            'Pick the control points: cooking, cooling, holding',
            'Set a limit you can measure, such as 165 °F',
            'Monitor it, correct it, write it down',
          ],
        },
      },
      { say: 'Control the few steps where a problem can start or be stopped, and prove you did. Lesson 7 applies here: cells double fast when warm.' },
      {
        say: 'These are the U.S. FDA Food Code numbers for restaurants. Your state or country may differ a little, so always check the local rule.',
        board: {
          title: 'Food Code temperatures',
          lines: [
            'Cold holding: 41 °F (5 °C) or below',
            'Hot holding: 135 °F (57 °C) or above',
            'Danger zone: between 41 and 135 °F',
            'Poultry and reheated food: 165 °F (74 °C)',
            'Ground beef 155 °F · steaks, chops, fish 145 °F',
          ],
        },
      },
      { say: 'At home, the USDA says 40 to 140 °F for the danger zone. The two differ by a degree or so, but the aim is the same: cold food cold, hot food hot.' },
      {
        check: {
          ask: 'Your probe reads 46 °F in the middle of a tray of cut chicken in the walk-in cooler. What do you do first?',
          replies: ['Nothing, 46 °F is close enough', 'Check how long it has been warm, then act on the tray and the cooler', 'Throw out the whole kitchen’s food', 'Add salt to slow the bacteria'],
          right: 1,
          why: 'Cold holding is 41 °F or below, so 46 °F is a problem. Find out how long food has been above 41 °F, deal with the tray, and find out why the cooler is warm.',
        },
      },
      {
        say: 'Now the step kitchens fail most often: cooling. A big hot pot stays warm in the middle for hours, and that is where trouble starts.',
        board: {
          title: 'Two-stage cooling',
          lines: [
            'Stage 1: 135 °F down to 70 °F within 2 hours',
            'Stage 2: 70 °F down to 41 °F within 4 more hours',
            'Six hours in all, and the first two matter most',
            'Shallow pans, ice bath, stirring: speed it up',
          ],
        },
      },
      { say: 'Why does cooling matter so much? Some bacteria, such as Clostridium perfringens, make spores that survive cooking and wake up as the food cools.' },
      {
        lab: {
          title: 'Cooling a pot of chili',
          at: 0,
          intro: 'Come to the demonstration table. A stockpot of chili has just come off the heat. Take the probe and run the cooling log.',
          steps: [
            {
              do: 'Probe the center of the deep pot at 4:30 PM',
              see: 'The middle has cooled to 135 °F, so the two-hour clock starts now. The wall is cooler, but the middle cools slowest, so it is the place that counts.',
            },
            {
              do: 'Probe the center again at 6:00 PM',
              ask: 'Now it reads 105 °F. It must reach 70 °F by 6:30 PM. Is it on track?',
              replies: ['Yes, it is below 135 °F and falling', 'No, it is far from 70 °F with 30 minutes left, so act now', 'Yes, 105 °F is safe to hold overnight'],
              right: 1,
              why: 'Falling is not enough: the limit is 70 °F by 6:30 PM. At 105 °F with 30 minutes left, the pot will miss it, so you take a corrective action right away.',
            },
            {
              do: 'Split it into shallow pans in an ice bath and stir',
              see: 'Thin layers lose heat fast. By 6:20 PM both pans read 69 °F, so Stage 1 is met. Stage 2 can run until 10:30 PM, six hours after 4:30.',
            },
            {
              do: 'Choose the log line',
              ask: 'Which log entry would satisfy an inspector?',
              replies: ['Chili cooled OK', '135 °F 4:30, 105 °F 6:00 too slow; shallow ice pans; 69 °F 6:20. DM', 'Chili, no problems, 6:20 PM'],
              right: 1,
              why: 'A good line has the numbers, the times, what was wrong, what you did and your initials. A line that only says OK proves nothing and helps nobody.',
            },
          ],
          record: 'In your own words: why is the center of a deep pot the place to probe, and not its edge?',
          after: 'That one log line is the whole job: measure, notice, correct, record.',
        },
      },
      { say: 'Time adds up. The danger-zone clock does not reset in a warm kitchen. Two hours in total is the usual rule of thumb, and one hour above 90 °F.' },
      {
        solve: {
          title: 'The buffet clock',
          prompt: 'A tray of cooked rice sat on the buffet for 40 minutes, went back to a warm kitchen for 25 minutes, then went out again for 50 minutes. Total time in the danger zone is limited to 120 minutes. How many minutes are left?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'Add every stretch the rice was out of safe temperature: 40, 25 and 50.',
            '40 + 25 + 50 = 115. Subtract that from 120.',
          ],
          solution: 'The time adds up, because a warm kitchen is still in the danger zone: 40 + 25 + 50 = 115 minutes. 120 − 115 leaves 5 minutes, so the tray goes back to heat or in the bin very soon.',
          after: 'A warm kitchen counts as danger zone. People forget that, and the clock keeps running.',
        },
      },
      {
        check: {
          ask: 'A cook says last night’s chili is already cooked, so reheating it to 135 °F is plenty. What is the right target?',
          replies: ['135 °F', '100 °F', '165 °F within 2 hours', '212 °F in a minute'],
          right: 2,
          why: 'Food reheated for hot holding must reach 165 °F (74 °C) within 2 hours. 135 °F is a holding temperature, not a killing one, and spores or toxins may be present.',
        },
      },
      { say: 'People matter too. A sick food worker can spread norovirus. Stay home at least 24 to 48 hours after symptoms stop; check the local rule.' },
      {
        check: {
          ask: 'Why are gloves not a substitute for washing hands?',
          replies: ['Gloves never touch raw food', 'Contaminated hands put microbes on the glove, and then onto the next food', 'Gloves kill viruses', 'Soap is banned in kitchens'],
          right: 1,
          why: 'A glove on dirty hands is a dirty glove. Wash for at least 20 seconds with soap first, and change gloves between tasks, such as after touching raw chicken.',
        },
      },
      {
        say: 'Last, the part employers notice: the handoff. The manager reads your note at the start of the next shift, and a clear note is short and specific.',
        board: {
          title: 'A good handoff note',
          lines: [
            'What happened, with numbers and times',
            'What you did about it',
            'What the next person must watch',
            'Your initials and the time',
          ],
        },
      },
      { note: { prompt: 'Write the handoff note about the chili and the cooler in three sentences, with numbers and times.', example: 'Chili missed its first cooling stage (105 °F at 6:00 PM); I split it into ice-bath pans and it hit 69 °F by 6:20. Recheck the walk-in, it read 46 °F. DM 6:45 PM.' } },
      { pause: PAUSE },
      { say: 'Next, the clinical laboratory: how a hospital lab handles a single urine specimen, from the cup to the call.' },
    ],
    recap: [
      'Cold holding is 41 °F or below, hot holding 135 °F or above, and the danger zone is between. Poultry and reheated food reach 165 °F.',
      'Cool food from 135 to 70 °F within 2 hours, then to 41 °F within 4 more. Use shallow pans and ice, and probe the center.',
      'Danger-zone time adds up across trips back and forth. Gloves do not replace 20 seconds of handwashing.',
      'A good log line has numbers, times, the problem, the fix and initials. A good handoff note is short and specific.',
    ],
    words: [
      { term: 'HACCP', means: 'hazard analysis and critical control points: a system that controls the few steps where a food hazard can be stopped' },
      { term: 'danger zone', means: 'the temperature range, about 41 to 135 °F, in which bacteria multiply fast' },
      { term: 'critical limit', means: 'a measurable limit at a control point, such as 165 °F for poultry' },
      { term: 'corrective action', means: 'what you do, and write down, when a limit is missed' },
      { term: 'cold holding', means: 'keeping cold food at 41 °F (5 °C) or below' },
      { term: 'spore', means: 'a tough resting form some bacteria make that survives cooking and wakes up in warm food' },
    ],
    homework: {
      deed: 'Take your own fridge’s temperature and log it',
      how: '1. Put a fridge thermometer, or a cooking probe thermometer in a glass of water, in the middle of your fridge. 2. Leave it at least 5 hours, ideally overnight. 3. Read it and write down the number, the date and the time. 4. Check against 40 °F (4 °C) or below, the home target. 5. If it is above 40 °F, turn the dial one notch colder and read it again the next day. 6. Write one log line in the format from this lesson.',
      link: 'https://www.foodsafety.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bio202-10',
    title: 'On the job: the clinical lab and a urine culture',
    minutes: 13,
    goals: [
      'Say what makes a specimen acceptable and why labeling matters',
      'Work out CFU per mL from a calibrated loop and read a culture report',
      'Describe safe lab practice and how a critical result is called',
    ],
    steps: [
      {
        say: 'Today you are a medical laboratory scientist on the evening shift. One urine specimen has arrived from a clinic. Follow it from the cup to the call.',
        board: {
          title: 'BIO 202 · Lesson 10: The clinical lab',
          lines: [
            'The case: one urine specimen, one patient',
            'Accepting, plating and counting it',
            'Staying safe at the bench',
            'Reporting, and calling a critical result',
          ],
        },
      },
      { say: 'The first skill is not microbiology at all. It is checking the label. A perfect result on the wrong patient is worse than no result.' },
      {
        say: 'A lab checks every specimen at the door. If something is wrong it asks for a new one, because a bad specimen gives a confident wrong answer.',
        board: {
          title: 'Is the specimen acceptable?',
          lines: [
            'Two identifiers on the cup, matching the paperwork',
            'A sterile, leak-proof container',
            'Delivered within 2 hours, or kept in a fridge',
            'The test ordered and the time collected',
          ],
        },
      },
      { say: 'The 2-hour rule is Lesson 7 again. Urine left on a warm counter lets bacteria double and fake a bigger infection than the patient has.' },
      {
        check: {
          ask: 'A urine cup arrives with a name that does not match the form, and it sat in a pocket for six hours. What do you do?',
          replies: ['Run it, since the lab is busy', 'Reject it and ask for a new, properly labeled specimen', 'Fix the label from memory', 'Run it and add a note saying it was old'],
          right: 1,
          why: 'Two problems, either of which is enough to reject it: a mismatched identifier and six hours at room temperature. Running it would risk a wrong answer for the wrong person.',
        },
      },
      {
        say: 'To plate it you use a calibrated loop, a wire loop that picks up an exact amount, usually 0.001 mL. It is the same as 1 µL.',
        board: {
          title: 'Counting with a calibrated loop',
          lines: [
            'Loop holds 0.001 mL (1 µL)',
            'Streak the loop on blood agar and MacConkey',
            'Incubate overnight at 35 to 37 °C',
            'CFU/mL = colonies ÷ 0.001 = colonies × 1,000',
          ],
        },
      },
      { say: 'That is the Lesson 5 formula with no dilution: colonies divided by the mL plated. The loop is so small that each colony stands for a thousand per mL.' },
      {
        lab: {
          title: 'Reading a urine culture',
          at: 1,
          intro: 'Come to the microscopes. The plate from the evening specimen has grown overnight, and Lucia has made a smear from it.',
          steps: [
            {
              do: 'Count the colonies on the blood agar plate',
              see: 'There are 85 separate cream-colored colonies from the 0.001 mL loop. The MacConkey plate beside it shows 85 pink colonies.',
            },
            {
              do: 'Work out the count',
              ask: 'How many CFU per mL were in the urine?',
              replies: ['85', '850', '85,000'],
              right: 2,
              why: '85 colonies ÷ 0.001 mL = 85,000 CFU/mL, or 8.5 × 10⁴. Forgetting the loop volume gives 85, which is a thousand times too low.',
            },
            {
              do: 'Read the Gram stain of one colony',
              see: 'Under oil you see slender pink rods, all alike. Pink on MacConkey means it ferments lactose.',
            },
            {
              do: 'Name the likely organism',
              ask: 'Pink Gram-negative rods, lactose fermenter, from urine. What does this fit?',
              replies: ['Staphylococcus aureus', 'Escherichia coli', 'Streptococcus pyogenes'],
              right: 1,
              why: 'A lactose-fermenting Gram-negative rod from urine is most often E. coli. Your lab would confirm it with more tests before reporting the species name.',
            },
          ],
          record: 'In your own words: which two details on the plates told you the cells were all one kind?',
          after: 'In a real lab this takes a day, with a confirmation test, and it ends in a report a doctor can act on.',
        },
      },
      { say: 'Is 85,000 CFU/mL an infection? Traditionally 100,000 is the line, but less can matter with symptoms. The lab reports; the clinician decides.' },
      {
        solve: {
          title: 'A different loop',
          prompt: 'Your lab’s other loop holds 0.01 mL. After overnight growth, a urine plate has 120 colonies. How many CFU per mL is that?',
          answer: 12000,
          unit: 'CFU/mL',
          accept: ['1.2e4', '1.2x10^4', '1.2×10⁴', '1.2 x 10^4'],
          hints: [
            'Use colonies ÷ mL plated. This time mL plated is 0.01.',
            '120 ÷ 0.01 = 12,000.',
          ],
          solution: 'CFU/mL = colonies ÷ mL plated = 120 ÷ 0.01 = 12,000, or 1.2 × 10⁴. A larger loop holds more urine, so each colony stands for fewer cells per mL.',
          after: 'Same formula, different loop. Always read which loop was used.',
        },
      },
      {
        say: 'Now safety. Clinical labs work at biosafety level 2: gloves, lab coat, eye protection, no food or drink, and a cabinet for sprays.',
        board: {
          title: 'Safe at the bench',
          lines: [
            'Lab coat, gloves and eye protection on',
            'No food, drink or phone use at the bench',
            'Work that splashes goes in a biosafety cabinet',
            'Sharps in a sharps box · disinfect the bench after',
            'Reagents come with a safety data sheet to read first',
          ],
        },
      },
      { say: 'A safety data sheet, an SDS, says what a chemical is, how it harms you and what to do in a spill. The Gram stain’s dyes have one each.' },
      {
        check: {
          ask: 'A technician plans to eat her sandwich at the bench because the plates are all sealed. What is wrong?',
          replies: ['Nothing, sealed plates are harmless', 'Food at the bench is banned; microbes and reagents can reach hands and food', 'Sandwiches attract bacteria into plates', 'The plates are too warm'],
          right: 1,
          why: 'Lab rule: food and drink stay out of the work area, sealed plates or not. Hands, gloves and surfaces can carry microbes or reagents, and the habit has to hold every time.',
        },
      },
      {
        say: 'Some results cannot wait for a printed report. If a blood culture bottle turns positive and shows bacteria, you phone the clinician at once.',
        board: {
          title: 'Calling a critical result',
          lines: [
            'Say who you are and where you are calling from',
            'Give the patient’s name and date of birth',
            'Give the result in plain words',
            'Ask them to read it back, then write down who and when',
          ],
        },
      },
      { say: 'Read-back sounds fussy, but it catches mistakes like a swapped digit or a mixed-up patient. Hospitals insist on it for good reason.' },
      { note: { prompt: 'Write the call you would make for a positive blood culture, as you would say it out loud. Include the read-back.', example: 'Lab calling for the ICU about Maria Lopez, born 5 May 1960: gram-positive cocci in clusters in one bottle. Please read that back to me.' } },
      { pause: PAUSE },
      { say: 'Next, a hospital ward: how infections are stopped from spreading from one patient to another.' },
    ],
    recap: [
      'A specimen must have two matching identifiers, a sterile container and prompt delivery. If not, ask for a new one.',
      'With a 0.001 mL loop, CFU per mL is colonies × 1,000. Always check which loop was used.',
      'Work at BSL-2: lab coat, gloves, eye protection, no food, a cabinet for splashes, and read the SDS first.',
      'Critical results are phoned with the patient’s name and date of birth, read back, and written down with who and when.',
    ],
    words: [
      { term: 'specimen', means: 'a sample from a patient, such as urine or blood, sent to the lab for testing' },
      { term: 'calibrated loop', means: 'a wire loop that picks up an exact small volume, often 0.001 mL' },
      { term: 'biosafety level 2', means: 'lab practice for moderate-risk microbes: protective gear, no food and a cabinet for splashes' },
      { term: 'safety data sheet', means: 'the document that says what a chemical is, how it harms and what to do in an accident (SDS)' },
      { term: 'critical result', means: 'a result so urgent that the lab phones it to the clinician at once' },
      { term: 'read-back', means: 'asking the person who took a message to say it back so errors are caught' },
    ],
    homework: {
      deed: 'Make a one-page lab job aid and practice the read-back',
      how: '1. On one page, list the four checks that make a specimen acceptable, in your own words. 2. Under it, write a ten-line script for calling a critical result, using a made-up patient. 3. Ask someone at home to play the nurse and practice the call out loud with a read-back. 4. Note one place where they misheard, and fix your wording. Use only invented names.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bio202-11',
    title: 'On the job: stopping infections on a hospital ward',
    minutes: 13,
    goals: [
      'Choose the right hand cleaning, disinfecting or sterilizing step for a situation',
      'Work out a hand-hygiene compliance rate from an audit',
      'Write a short, specific email asking a manager for one change',
    ],
    steps: [
      {
        say: 'You are an infection preventionist at a hospital. Ward 4 has had three MRSA infections this month, and the nurse manager has asked what to do.',
        board: {
          title: 'BIO 202 · Lesson 11: The ward',
          lines: [
            'The case: three MRSA infections on one ward',
            'Hands, surfaces and instruments',
            'Auditing: what you measure',
            'Writing to the manager',
          ],
        },
      },
      { say: 'MRSA is methicillin-resistant Staphylococcus aureus. You met resistance in Lesson 4, and the hospital’s antibiogram told you how often it turns up.' },
      {
        say: 'The most powerful tool is the simplest: clean hands. The World Health Organization teaches five moments when hands must be cleaned.',
        board: {
          title: 'Five moments for hand hygiene',
          lines: [
            'Before touching a patient',
            'Before a clean or sterile procedure',
            'After contact with body fluids',
            'After touching a patient',
            'After touching the patient’s surroundings',
          ],
        },
      },
      { say: 'For most cases an alcohol rub of at least 60% alcohol is the choice. It is quick, and kills MRSA and most germs on the hands.' },
      {
        check: {
          ask: 'A nurse has cared for a patient with Clostridioides difficile (C. diff) diarrhea. How should she clean her hands?',
          replies: ['Alcohol rub, it kills everything', 'Soap and water, because alcohol does not reliably kill C. diff spores', 'Just change gloves', 'Cold water only'],
          right: 1,
          why: 'C. diff makes spores, and alcohol rubs do not reliably kill spores. Washing with soap and water removes them, and the same applies to norovirus and to hands that are visibly dirty.',
        },
      },
      {
        say: 'Next, surfaces and instruments. There are three levels of killing germs, and mixing them up is a classic error.',
        board: {
          title: 'Clean, disinfect, sterilize',
          lines: [
            'Cleaning: soap and scrubbing remove dirt and most germs',
            'Disinfecting: a chemical kills most germs on surfaces',
            'Sterilizing: kills all life, spores too',
            'Autoclave: steam at 121 °C for about 15 to 30 minutes',
          ],
        },
      },
      { say: 'Order matters. Clean first, then disinfect, because dirt shields microbes. Disinfectants also need contact time: keep it wet as the label says.' },
      {
        check: {
          ask: 'A cleaner sprays disinfectant on a bed rail and wipes it dry at once. What is wrong?',
          replies: ['Nothing, dry means clean', 'The disinfectant had no contact time to work, so the germs may be alive', 'Disinfectant only works on floors', 'Rails should be washed with soap only'],
          right: 1,
          why: 'Disinfectants kill by contact over time, from under a minute to ten minutes depending on the product. Read the label and keep the surface wet for the stated time.',
        },
      },
      { say: 'A safety note from the SDS: never mix bleach with ammonia or acid cleaners. They give off toxic gases, and cleaning accidents like this really happen.' },
      {
        say: 'Now measure. You cannot fix what you do not count, so an observer counts how often hands are cleaned at each of those moments.',
        board: {
          title: 'A hand-hygiene audit',
          lines: [
            'An observer watches and counts each moment',
            'Compliance = cleaned ÷ moments seen × 100',
            'Example: 42 cleaned of 60 moments = 70%',
            'Most hospitals set a goal near 90% or higher',
          ],
        },
      },
      {
        solve: {
          title: 'This week’s audit',
          prompt: 'An observer on Ward 4 saw 80 hand-hygiene moments in a week. Staff cleaned their hands at 52 of them. What was the compliance rate in percent?',
          answer: 65,
          unit: '%',
          hints: [
            'Compliance = cleaned ÷ moments seen × 100.',
            '52 ÷ 80 = 0.65.',
          ],
          solution: '52 ÷ 80 = 0.65, so compliance was 65%. That is well under a goal of 90%, so the ward needs help, not blame.',
          after: 'Sixty-five percent means about one moment in three was missed.',
        },
      },
      { say: 'An audit is not for catching people. It finds causes: empty pumps, sinks far from rooms, too little time. Fix the cause, then count again.' },
      { say: 'Ethics matters here. Report the real number even when it is bad, protect staff names, and never let a good-looking figure replace the truth.' },
      {
        say: 'Now the write-up. The nurse manager is busy, so your email must say the finding, the gap and one request, in about a hundred words.',
        board: {
          title: 'A manager’s email',
          lines: [
            'Subject: what it is about, in a few words',
            'The finding, with the number',
            'The gap against the goal',
            'One specific request, and a date',
          ],
        },
      },
      {
        code: {
          title: 'Email to the nurse manager',
          kind: 'write',
          prompt: 'Write a short email from the infection preventionist to the Ward 4 nurse manager. Give this week’s hand-hygiene compliance (52 of 80 moments, 65%), say the goal is 90%, and ask for one specific step.',
          starter: 'Hi, hand hygiene on Ward 4 is not great and needs to get better soon, thanks.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Mentions hand hygiene', uses: 'hand hygiene', flags: 'i' },
            { name: 'Gives the 65% figure', uses: '65\\s?%|65 percent' },
            { name: 'Names the 90% goal', uses: '90\\s?%|90 percent' },
            { name: 'Makes a request', uses: 'please|could you|can you|I ask|I would like|I recommend', flags: 'i' },
          ],
          hints: [
            'Start with the finding and its number, then the goal, then the single request.',
            'Ask for one thing only, such as a sanitizer check at every room door, and give a date.',
          ],
          solution: 'Hello Dana,\n\nThis week’s audit on Ward 4 found hand hygiene at 65%: staff cleaned their hands at 52 of 80 moments we observed. Our goal is 90%, so we are 25 points short.\n\nSeveral sanitizer pumps near the rooms were empty during the audit. Could you ask the team to check and refill the pumps at each door by Friday? I will observe again next week and send you the new number.\n\nThank you,\nPriya',
          review: 'A good email puts the finding and number first, names the gap against the goal, and asks for one clear step with a date.',
          after: 'That is an email a busy manager acts on: a number, a gap and one request.',
        },
      },
      { note: { prompt: 'List three reasons a busy nurse might miss a hand-hygiene moment, and one fix for each.', example: 'Empty pump: check them daily. Sink far away: put rub at the door. Rushed: place it on the cart.' } },
      { pause: PAUSE },
      { say: 'Next, when many people fall ill together: how health workers investigate an outbreak and find its source.' },
    ],
    recap: [
      'Clean hands at the five moments. Alcohol rub works for most germs; use soap and water for C. diff, norovirus and visibly dirty hands.',
      'Clean first, then disinfect, with the full contact time on the label. Sterilizing, as in an autoclave, kills spores too.',
      'Compliance = cleaned ÷ moments seen × 100. An audit looks for causes to fix, not people to blame.',
      'A manager’s email states the finding with its number, the gap against the goal and one specific request.',
    ],
    words: [
      { term: 'infection preventionist', means: 'a hospital professional who tracks infections and works out how to stop them spreading' },
      { term: 'MRSA', means: 'methicillin-resistant Staphylococcus aureus: a staph germ that resists many common antibiotics' },
      { term: 'disinfectant', means: 'a chemical that kills most germs on a surface, used with a stated contact time' },
      { term: 'sterilize', means: 'to kill all microbes, including spores, as an autoclave’s steam does' },
      { term: 'contact time', means: 'how long a surface must stay wet with a disinfectant for it to work' },
      { term: 'compliance', means: 'the share of times a rule was followed, as seen in an audit' },
    ],
    homework: {
      deed: 'Audit your own handwashing for a day and write it up',
      how: '1. Make a tally sheet with five headings: before eating, after the toilet, after coughing or sneezing, after touching trash, before cooking. 2. For one day, mark each time it came up and whether you washed with soap for at least 20 seconds. 3. Work out your compliance in percent. 4. Write one sentence on why the missed ones were missed and one change to fix it.',
      link: 'https://www.cdc.gov/clean-hands',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bio202-12',
    title: 'On the job: investigating an outbreak',
    minutes: 14,
    goals: [
      'Describe the steps a health department follows in an outbreak',
      'Work out attack rates and compare them to find the likely food',
      'Read an epidemic curve and write a clear summary for the community',
    ],
    steps: [
      {
        say: 'You work for a county health department. On Monday a nurse calls: several people from Saturday’s church supper are sick. Where do you start?',
        board: {
          title: 'BIO 202 · Lesson 12: The outbreak',
          lines: [
            'The case: a church supper and a sick crowd',
            'The steps: case definition, line list, curve',
            'The numbers: attack rates and a comparison',
            'The message: what the community is told',
          ],
        },
      },
      { say: 'First, is it an outbreak? That means more cases than expected, linked in time or place. Two sick friends is not one; dozens from one meal is.' },
      {
        say: 'Then comes a case definition: a rule for who counts. Without one, you compare apples with oranges and miss the pattern.',
        board: {
          title: 'The case definition',
          lines: [
            'Who: attended the supper on Saturday',
            'What: vomiting or diarrhea',
            'When: within 48 hours after the supper',
            'Same rule for everyone, written down first',
          ],
        },
      },
      { say: 'Next you build a line list: a sheet in Excel or Google Sheets, one row a person, with what they ate, when they fell ill and their symptoms.' },
      { say: 'Privacy matters. Names stay with the health department. You share counts and dates, never a name, and nobody is blamed.' },
      {
        say: 'Look at when people fell ill. A chart of cases by hour of onset is an epidemic curve, and its shape tells you a lot.',
        board: {
          title: 'The epidemic curve',
          lines: [
            'Bars of new cases by hour or day of onset',
            'One sharp peak: everyone ate the same thing once',
            'A long, wide spread: person-to-person or ongoing',
            'The gap from meal to illness is the incubation',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the curve and the foods',
          at: 0,
          intro: 'Come to the demonstration table. The line list is laid out, with the cases sorted by the hour they fell ill after the supper.',
          steps: [
            {
              do: 'Count the cases by hours after the meal',
              see: 'Of 28 cases, 5 started 3 to 4 hours after the supper, 14 started 5 to 6 hours after, 8 started 7 to 8 hours after, and 1 later.',
            },
            {
              do: 'Read the curve’s shape',
              ask: 'One sharp peak a few hours after the meal. What does it suggest?',
              replies: ['A single shared meal, with fast-acting illness', 'Person-to-person spread over weeks', 'A problem with the town’s water in the previous year'],
              right: 0,
              why: 'A sharp peak means most people were exposed together. Illness in about 3 to 8 hours, mostly vomiting, points to a toxin already in the food, as with Staphylococcus aureus or Bacillus cereus.',
            },
            {
              do: 'Compare the foods on the line list',
              see: 'Of 30 people who ate the potato salad, 24 became ill. Of 40 who did not eat it, 4 became ill. Other dishes show no such split.',
            },
            {
              do: 'Pick the suspect',
              ask: 'Which food does the line list point to?',
              replies: ['The dish eaten by few, and ill in few', 'The potato salad', 'Whichever dish was most popular'],
              right: 1,
              why: 'Those who ate it were ill far more often than those who did not. A popular dish, by contrast, can show no difference at all because almost everyone ate it.',
            },
          ],
          record: 'In your own words: why do you compare the people who ate a food with those who did not?',
          after: 'This is the heart of the investigation: not who is ill, but who is ill more often.',
        },
      },
      {
        say: 'The comparison needs numbers. The attack rate is the share of a group that fell ill, worked out for those who ate a food and those who did not.',
        board: {
          title: 'Attack rates',
          lines: [
            'Attack rate = ill ÷ total in the group × 100',
            'Ate the salad: 24 ill of 30',
            'Did not eat it: 4 ill of 40',
            'Risk ratio = rate (ate) ÷ rate (did not eat)',
          ],
        },
      },
      {
        solve: {
          title: 'The salad’s attack rate',
          prompt: 'Of 30 people who ate the potato salad, 24 became ill. What is the attack rate for those who ate it, in percent?',
          answer: 80,
          unit: '%',
          hints: [
            'Attack rate = ill ÷ total in the group × 100.',
            '24 ÷ 30 = 0.8.',
          ],
          solution: '24 ÷ 30 = 0.8, so the attack rate among people who ate the salad was 80%.',
          after: 'Eighty percent of the group fell ill. That is high, and it is only half the comparison.',
        },
      },
      {
        solve: {
          title: 'The risk ratio',
          prompt: 'Of the 40 people who did not eat the salad, 4 became ill, so their attack rate was 10%. The eaters’ rate was 80%. How many times higher is the eaters’ risk?',
          answer: 8,
          unit: 'times',
          accept: ['8x', '8 times', '8×'],
          hints: [
            'Risk ratio = the eaters’ rate ÷ the non-eaters’ rate.',
            '80 ÷ 10 = 8.',
          ],
          solution: 'Risk ratio = 80% ÷ 10% = 8. People who ate the salad were eight times as likely to become ill as those who did not.',
          after: 'A ratio far above 1 is a strong clue. It is a clue, not yet proof.',
        },
      },
      {
        check: {
          ask: 'Why is a risk ratio of 8 for the salad a clue and not proof?',
          replies: ['Ratios are never meaningful', 'Other causes or chance could explain it, so labs and kitchen checks follow', 'The salad is always the cause', 'Only a doctor can read ratios'],
          right: 1,
          why: 'A strong association points at a suspect. Proof comes from the lab, such as finding the same germ or toxin in the food and in patients, and from how the food was handled.',
        },
      },
      { say: 'Timing helps name the germ. Each one has a usual incubation period, the gap between eating and illness, and your curve gives you that gap.' },
      { say: 'While you investigate, you also act. Stop serving the suspect food, find out how it was kept, and tell any food workers with symptoms to stay home.' },
      {
        check: {
          ask: 'Illness started 3 to 8 hours after eating, mostly vomiting, with little fever. Which fits best?',
          replies: ['Norovirus from a sick cook only', 'A toxin made in the food by bacteria such as Staphylococcus aureus', 'A slow virus with weeks of delay', 'A fungus in the water supply'],
          right: 1,
          why: 'A short gap and mostly vomiting suggest a preformed toxin, which acts within hours. Norovirus usually takes longer, around 12 to 48 hours, and slow viruses take far more.',
        },
      },
      { say: 'Report it, too. Many outbreaks must be reported to the state health department; check your state’s list. That lets counties compare notes.' },
      {
        say: 'Last, the message. The public wants to know what happened, what is being done and what to do. A short, calm summary is the best tool you have.',
        board: {
          title: 'The community summary',
          lines: [
            'What happened, with counts and dates',
            'What the likely cause is, and how sure we are',
            'What has been done to stop it',
            'What people should do now, and who to call',
          ],
        },
      },
      { explain: { ask: 'In your own words: what are the steps from a call about sick people to a likely cause, and what makes the answer strong?', look: ['case definition', 'line list', 'attack rate', 'compare', 'lab'], model: 'Confirm it is an outbreak, write a case definition, build a line list, draw the epidemic curve, work out attack rates for people who did and did not eat each food, compare them, and confirm with lab results and how the food was handled.' } },
      { pause: PAUSE },
      { say: 'That closes Unit 3. Next is Unit 4, your own project: a home food-safety audit that you plan, do, check and show.' },
    ],
    recap: [
      'An outbreak is more cases than expected, linked in time or place. A case definition says who counts, and it is written before you start.',
      'A line list records each person, and an epidemic curve shows the timing. One sharp peak means a shared exposure.',
      'Attack rate = ill ÷ total × 100. Compare people who ate a food with those who did not; a risk ratio far above 1 is a clue.',
      'Confirm with lab results and handling, protect privacy, and tell the community what happened, what was done and what to do.',
    ],
    words: [
      { term: 'outbreak', means: 'more cases of an illness than expected, linked in time or place' },
      { term: 'case definition', means: 'a written rule for who counts as a case, applied the same way to everyone' },
      { term: 'line list', means: 'a table with one row for each person, listing exposures, onset and symptoms' },
      { term: 'epidemic curve', means: 'a bar chart of new cases over time, whose shape hints at the source' },
      { term: 'attack rate', means: 'the share of a group that became ill, as a percent' },
      { term: 'risk ratio', means: 'the illness rate in the exposed group divided by the rate in the unexposed group' },
    ],
    homework: {
      deed: 'Work an invented outbreak: line list, rates and a summary',
      how: '1. Invent a supper for 20 people and four dishes. 2. Make a table in Excel, Google Sheets or on paper: one row per person with the dishes eaten and ill or not, so that one dish clearly splits ill from well. 3. Work out the attack rate for those who ate and did not eat each dish. 4. Compute the risk ratio for the top suspect. 5. Write a five-sentence community summary with no names.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bio202-13',
    title: 'Project: plan a food-safety audit of your own kitchen',
    minutes: 13,
    goals: [
      'Turn a vague worry about germs into questions you can measure',
      'Set a target for each check and say what tool and times you will use',
      'Write a one-paragraph plan, and know what not to do at home',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you carry one project from plan to report: a food-safety audit of your own kitchen. You keep it.',
        board: {
          title: 'BIO 202 · Lesson 13: Plan the audit',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: collect the data',
            'Lesson 15: check it and make one change',
            'Lesson 16: write it up and show it',
          ],
        },
      },
      { say: 'In Unit 3 you did the job in a restaurant, a lab and a ward. Now you do the same thinking where you live, on a small scale, with real numbers.' },
      { say: 'A project starts with a question. “Is my kitchen clean?” is too vague, because nobody can measure clean. Aim for a question a number can answer.' },
      {
        say: 'Here are three questions that can be measured with a thermometer, a clock and a tally sheet.',
        board: {
          title: 'Three measurable questions',
          lines: [
            '1. Is my fridge at 40 °F (4 °C) or below?',
            '2. Does leftover food cool fast enough?',
            '3. Do I wash my hands at the key moments?',
            'Each has a number to compare with a target',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a measurable audit question?',
          replies: ['Is my kitchen good enough?', 'Do the leftovers feel safe?', 'Is the fridge at 40 °F or below in the morning?', 'Am I a careful cook?'],
          right: 2,
          why: 'Only the fridge question has a number you can read and a target to compare it with. The others depend on opinion, so two people would answer them differently.',
        },
      },
      { say: 'Every check needs a target. You know them from Lesson 9: fridge at 40 °F or below, leftovers from 135 to 70 °F in two hours, hands washed 20 seconds.' },
      {
        say: 'Now the method. For each check write down what you measure, with what, where, and how often. A plan another person could follow is the standard.',
        board: {
          title: 'One line of the plan',
          lines: [
            'Check: fridge temperature',
            'Tool: a thermometer in a glass of water, middle shelf',
            'When: 8 AM and 8 PM for five days',
            'Target: 40 °F (4 °C) or below',
            'Record: date, time, reading, note',
          ],
        },
      },
      { say: 'Set up the log sheet before you measure anything, and write the plan down first, so that it cannot drift as you go.' },
      { say: 'Ten readings, two a day for five days, is a modest sample. It proves nothing for all time, but it shows how your fridge behaves in a normal week.' },
      {
        say: 'Next, safety and fairness. This is a home audit, not a lab, and some things are off limits.',
        board: {
          title: 'What not to do at home',
          lines: [
            'Do not swab surfaces and grow the microbes on agar',
            'Do not taste food to judge it',
            'Take care with hot pots and boiling water',
            'Tell the people you live with; measure with their OK',
          ],
        },
      },
      { say: 'Growing unknown microbes from a counter or a sponge can grow harmful ones, and it is not safe outside a lab. Your tools are thermometers and clocks.' },
      {
        check: {
          ask: 'A friend suggests swabbing the kitchen sponge onto a plate of agar at home. What is the right answer?',
          replies: ['Fine, if you wash your hands after', 'No: unknown microbes can be harmful, so use a thermometer and a tally instead', 'Fine, if the plate is sealed', 'Yes, it is how every audit is done'],
          right: 1,
          why: 'You cannot know what will grow, and some bacteria that thrive on a sponge are harmful. Real labs use biosafety rules. Home audits use measurements that cannot harm anyone.',
        },
      },
      {
        solve: {
          title: 'Your thermometer is in Celsius',
          prompt: 'Your thermometer reads in °C. Use °F = °C × 9 ÷ 5 + 32. What is a fridge target of 4 °C in °F?',
          answer: 39.2,
          tolerance: 0.2,
          unit: '°F',
          accept: ['39.2 °F', '39.2F'],
          hints: [
            'Multiply 4 by 9, then divide by 5.',
            '4 × 9 ÷ 5 = 7.2. Then add 32.',
          ],
          solution: '4 × 9 ÷ 5 = 7.2, and 7.2 + 32 = 39.2 °F. So 4 °C is just under the 40 °F limit.',
          after: 'Good. Know which unit your thermometer speaks before you compare it with a target.',
        },
      },
      { say: 'Decide now what counts as a pass. Setting it before the data keeps you honest, because you cannot move the target after seeing the numbers.' },
      {
        code: {
          title: 'Your audit plan',
          kind: 'write',
          prompt: 'Write the plan for your own audit in one paragraph. Name one check, the tool, when and how often you will measure, the target as a number, and one thing you will not do.',
          starter: 'I will check my kitchen to see if it is safe.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Names a check: fridge, leftovers or hands', uses: 'fridge|refrigerator|leftover|hands|handwash', flags: 'i' },
            { name: 'Names a tool', uses: 'thermometer|clock|timer|tally|log|sheet|stopwatch', flags: 'i' },
            { name: 'Gives a target as a number', uses: '\\d' },
            { name: 'Says what you will not do', uses: 'not|never|avoid', flags: 'i' },
          ],
          hints: [
            'Pick one check, then answer in order: tool, when, how often, target.',
            'End with one thing you will avoid, such as tasting food or growing swabs.',
          ],
          solution: 'I will check whether my fridge stays at 40 °F (4 °C) or below. I will put a thermometer in a glass of water on the middle shelf and read it at 8 AM and 8 PM for five days, which gives ten readings. I will write the date, time, reading and any note on a log sheet. A reading of 40 °F or lower counts as a pass. I will not taste food to judge it, and I will not grow anything from swabs.',
          review: 'A good plan names the check, tool, times and target, and states one thing the person will not do. Another person could follow it.',
          after: 'Another person could follow that plan, which is exactly the test of a good one.',
        },
      },
      { explain: { ask: 'In your own words: why do you set the target and the pass mark before you collect any data?', look: ['honest', 'before', 'target', 'after', 'move'], model: 'If you set the target after seeing the numbers, you can bend it to look good. Setting it first keeps the test honest, because the data have to meet a standard you chose beforehand.' } },
      { pause: PAUSE },
      { say: 'Next time you collect real data. First you will check that your thermometer tells the truth, because a wrong ruler ruins every measurement.' },
    ],
    recap: [
      'A good project question can be answered with a number and compared with a target you set in advance.',
      'Each check in the plan names what is measured, the tool, where, how often and the target.',
      'At home use thermometers, clocks and tally sheets only: no growing microbes, no tasting food, and tell the people you live with.',
      'Convert units before you compare: °F = °C × 9 ÷ 5 + 32. 4 °C is 39.2 °F.',
    ],
    words: [
      { term: 'audit', means: 'a planned check of how something is done, measured against a standard' },
      { term: 'target', means: 'the number a measurement is compared with, set before the data are collected' },
      { term: 'sample', means: 'the readings you actually take, which stand in for all the others' },
      { term: 'log', means: 'a record kept as you go, with the date, time and reading for each entry' },
      { term: 'pass mark', means: 'the result that counts as meeting the target, chosen in advance' },
    ],
    homework: {
      deed: 'Write your audit plan and make the log sheet',
      how: '1. Choose your question: fridge temperature, leftover cooling, or handwashing. 2. Write the plan using the one-line format from the lesson: check, tool, when, target, record. 3. Make a log sheet with columns for date, time, reading and notes, on paper or in a spreadsheet. 4. Tell the people you live with what you will be doing. 5. Keep the plan, because lesson 16 uses it.',
      link: 'https://www.foodsafety.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bio202-14',
    title: 'Project: collect careful data and keep a clean log',
    minutes: 13,
    goals: [
      'Check a thermometer in ice water and correct its readings',
      'Take and record readings so another person could trust them',
      'Keep readings honest when something odd happens',
    ],
    steps: [
      {
        say: 'Today the project gets real data. The first job is dull and vital: making sure your measuring tool is telling the truth.',
        board: {
          title: 'BIO 202 · Lesson 14: Collect the data',
          lines: [
            'Check the thermometer before you trust it',
            'Where and when to take each reading',
            'Writing every reading in the log',
            'Odd readings: note them, never hide them',
          ],
        },
      },
      { say: 'A thermometer is a ruler for heat, and a wrong ruler ruins every measurement it makes. Checking it against a known standard is simple: melting ice.' },
      {
        lab: {
          title: 'Check a thermometer in ice water',
          at: 0,
          intro: 'Come to the demonstration table. A cup of crushed ice and a probe thermometer are waiting. We will test the thermometer before we use it.',
          steps: [
            {
              do: 'Fill a cup with crushed ice, add cold water and stir',
              see: 'You have a slush of ice and water. Such a mixture sits at 32 °F (0 °C) for as long as ice remains in it.',
            },
            {
              do: 'Put the probe in the middle and wait about 30 seconds',
              see: 'The reading settles at 34 °F. The tip must not touch the sides or the bottom of the cup, because they may be warmer.',
            },
            {
              do: 'Work out the error',
              ask: 'The true value is 32 °F and the thermometer says 34 °F. What is its error?',
              replies: ['It reads 2 °F too high', 'It reads 2 °F too low', 'It is accurate'],
              right: 0,
              why: 'It shows 34 where the truth is 32, so it reads 2 °F high. Every reading from it will be about 2 °F too warm, until you correct for it.',
            },
            {
              do: 'Apply it to a fridge reading of 43 °F',
              ask: 'This thermometer shows 43 °F in the fridge. What is the corrected temperature?',
              replies: ['45 °F', '41 °F', '43 °F'],
              right: 1,
              why: 'The thermometer reads 2 °F too high, so you subtract 2: 43 − 2 = 41 °F. That is still just above the 40 °F target.',
            },
          ],
          record: 'In your own words: why does a thermometer need checking even when it is new?',
          after: 'Now you know how far to trust your tool. A reading without a known error is only a guess.',
        },
      },
      { say: 'A cheap fridge thermometer can be off by a degree or two, and a worn one by more. That is why you test it before the first reading, not after.' },
      { say: 'The ice-water test is safe and free. A boiling-water test works too, but it gives 212 °F only at sea level, and hot water needs care. Stay with ice.' },
      {
        solve: {
          title: 'Correct a reading',
          prompt: 'Your thermometer reads 31 °F in ice water, where the true value is 32 °F. Your fridge reading is 38 °F. What is the corrected fridge temperature in °F?',
          answer: 39,
          unit: '°F',
          hints: [
            'The thermometer reads 1 °F too low, so every reading needs 1 °F added.',
            '38 + 1 = 39.',
          ],
          solution: 'It shows 31 where the truth is 32, so it reads 1 °F low. Add 1 to each reading: 38 + 1 = 39 °F. Still under 40, but with little room.',
          after: 'An error can run either way. Check which before you correct.',
        },
      },
      {
        say: 'Now where and when to measure. Air in a fridge changes quickly whenever the door opens, so a thermometer in the air jumps around.',
        board: {
          title: 'Fridge readings that mean something',
          lines: [
            'Thermometer in a glass of water, middle shelf',
            'Leave it 5 hours or more before the first reading',
            'Read at the same two times each day',
            'Door shelves are warmer than the middle',
          ],
        },
      },
      { say: 'The water is a thermal anchor. It changes slowly, so the number stands for the food and not for the last time someone opened the door.' },
      {
        check: {
          ask: 'You read the fridge thermometer one minute after loading groceries and it says 44 °F. What is the best thing to do?',
          replies: ['Write 40 °F so the log looks tidy', 'Write 44 °F with a note about the groceries, then read again in a few hours', 'Delete the reading', 'Throw out the groceries'],
          right: 1,
          why: 'An odd reading is data. Record the number as read, add a note that explains it, and take another later. Changing or hiding a number ruins an audit, even a small one.',
        },
      },
      { say: 'Set a phone alarm for each reading time. A habit that is easy to remember is a habit that gets done, and gaps in a log are hard to explain later.' },
      {
        say: 'If your second check is leftovers, probe the center of the thickest part at three times: when it is put away, after one hour, and after two hours.',
        board: {
          title: 'The leftover cooling log',
          lines: [
            'Probe the center of the food, not the edge',
            'Time 0: when it goes into a shallow container',
            'Read again at 1 hour and 2 hours',
            'Target: 135 °F down to 70 °F within 2 hours',
          ],
        },
      },
      { say: 'Careful with hot food. Use oven gloves, a stable surface and a container no deeper than about two inches. Never taste food to see if it is cool.' },
      {
        check: {
          ask: 'A log entry reads: “fridge fine.” What is wrong with it?',
          replies: ['It is too short to be wrong', 'It has no date, time, number or initials, so no one can check it', 'Fine is not allowed in a log', 'It should be in a different color'],
          right: 1,
          why: 'A log line must carry the date, time, reading and who took it. “Fine” is an opinion, and it cannot be checked or compared with a target.',
        },
      },
      {
        say: 'Record every reading the same way, as you see it, in ink or a spreadsheet. If you slip, cross it out once and write the right number beside it.',
        board: {
          title: 'A clean log row',
          lines: [
            'Date and time, to the minute',
            'Place and tool (middle shelf, probe 1)',
            'The number exactly as read, with its unit',
            'A note if anything odd happened; your initials',
          ],
        },
      },
      { say: 'Write each number down the moment you read it. Memory is the weakest instrument in the kitchen, and a number from memory is a guess.' },
      { note: { prompt: 'Write your first three log rows in your notebook, using invented numbers, in the clean format from the board.', example: 'Mon 8:00 AM, middle shelf, probe 1: 39 °F. No notes. DM' } },
      { pause: PAUSE },
      { say: 'Next time you look at the data you have gathered: what it says, what it does not say, and the one change you will make.' },
    ],
    recap: [
      'Check a thermometer in ice water: it should read 32 °F (0 °C). Note its error and correct every reading by it.',
      'Put the fridge thermometer in a glass of water on the middle shelf and read it at the same times each day.',
      'For leftovers, probe the center at time 0, one hour and two hours, and compare with 135 down to 70 °F in two hours.',
      'Log each reading as read, with date, time, place, unit, a note and initials. Never change a number to look tidy.',
    ],
    words: [
      { term: 'calibrate', means: 'to check a tool against a known standard and note how far it is off' },
      { term: 'error', means: 'how far a reading is from the true value' },
      { term: 'log entry', means: 'one dated line in a record: the time, the reading and any note' },
      { term: 'ice point', means: 'the temperature of a slush of ice and water: 32 °F or 0 °C' },
      { term: 'outlier', means: 'a reading far from the others, which you note and explain and do not delete' },
    ],
    homework: {
      deed: 'Check your thermometer and take the first two days of readings',
      how: '1. Fill a cup with crushed ice, add a little cold water, stir, and put the probe in the middle without touching the sides. 2. After about 30 seconds write the reading. It should be 32 °F (0 °C); note any error. 3. Put the thermometer in a glass of water in your fridge for your chosen check. 4. Take and log at least four readings over two days, in the clean format. 5. Add a note to any odd one. Do not taste food, and use oven gloves for hot food.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bio202-15',
    title: 'Project: read your data and make one change',
    minutes: 13,
    goals: [
      'Work out the share of readings that meet the target and their average',
      'Spot a pattern, choose one change and measure again',
      'Say honestly what a small data set can and cannot show',
    ],
    steps: [
      {
        say: 'You now have a log. Today you turn rows of numbers into an answer, choose one change, and test whether it worked.',
        board: {
          title: 'BIO 202 · Lesson 15: Check and improve',
          lines: [
            'Summarize: share in range and the average',
            'Find a pattern',
            'Change one thing, then measure again',
            'Say what the data cannot show',
          ],
        },
      },
      { say: 'Start with two summaries. The first is the share of readings that met the target. The second is the average, where the middle sits.' },
      {
        say: 'A good summary is small enough to fit in a sentence: how many readings, how many passed, and what the average was.',
        board: {
          title: 'Two summaries',
          lines: [
            'In range = readings at or below 40 °F ÷ all readings × 100',
            'Average = sum of the readings ÷ how many there are',
            'Also report the highest reading',
            'In a sheet: COUNTIF and AVERAGE do this for you',
          ],
        },
      },
      {
        solve: {
          title: 'Share in range',
          prompt: 'Over five days you took 10 fridge readings and 7 were at or below 40 °F. What percent of readings met the target?',
          answer: 70,
          unit: '%',
          hints: [
            'Percent in range = readings that passed ÷ all readings × 100.',
            '7 ÷ 10 = 0.7.',
          ],
          solution: '7 ÷ 10 = 0.7, so 70% of readings met the target. That also means three in ten were too warm, which is worth looking into.',
          after: 'Seventy percent is not a pass. It is a question: what happened at the other three?',
        },
      },
      {
        solve: {
          title: 'The average',
          prompt: 'Five fridge readings were 38, 41, 44, 39 and 38 °F. What is the average in °F?',
          answer: 40,
          unit: '°F',
          hints: [
            'Add the five readings, then divide by 5.',
            '38 + 41 + 44 + 39 + 38 = 200. Then 200 ÷ 5.',
          ],
          solution: '38 + 41 + 44 + 39 + 38 = 200, and 200 ÷ 5 = 40 °F. An average of 40 hides a 44, so also look at the highest reading.',
          after: 'The average can look fine while one bad reading sits inside it. Always report the highest too.',
        },
      },
      {
        check: {
          ask: 'Readings average 40 °F, but the highest was 46 °F on two mornings. What does the average miss?',
          replies: ['Nothing, the average tells the whole story', 'It hides that the fridge was too warm at times', 'Averages are always wrong', 'The thermometer failed'],
          right: 1,
          why: 'An average blends good and bad readings. The two 46 °F mornings may be the dangerous ones, so the highest reading and the share in range must be reported with it.',
        },
      },
      { say: 'The two summaries answer different questions: how often it was in range, and how warm it was in the middle. Report both.' },
      { say: 'A quick chart helps. Put time along the bottom, temperature up the side, and draw a line at 40 °F. Every point above the line is a place to look.' },
      { say: 'Next look for a pattern. Do the warm readings come at one time of day, one shelf or after one event? A pattern points toward a cause you can fix.' },
      {
        say: 'Say your three warm readings were all at 8 AM. Morning is when the door opens most, so that is a clue, not yet an answer. Test it with a change.',
        board: {
          title: 'Change one thing, then re-measure',
          lines: [
            'Pick one cause that fits the pattern',
            'Make one change only (the dial, the shelf, the habit)',
            'Measure again with the same method for 2–3 days',
            'Compare the before and after summaries',
          ],
        },
      },
      {
        check: {
          ask: 'You turn the fridge dial colder and also move the milk and clear out the shelves. The readings improve. What is the problem?',
          replies: ['None, any improvement is good', 'You changed three things, so you cannot tell which one worked', 'The fridge was fine all along', 'You should change nothing'],
          right: 1,
          why: 'Changing one thing at a time lets you attribute the result to it. Change three and you cannot say which helped, so you cannot repeat or explain the success.',
        },
      },
      {
        solve: {
          title: 'Before and after',
          prompt: 'Before your change the average fridge reading was 43 °F. After you turned the dial down it was 39 °F. By how many °F did the average change?',
          answer: 4,
          unit: '°F',
          hints: [
            'Subtract the after from the before, 43 − 39.',
            '43 − 39 = 4, a drop of 4 °F.',
          ],
          solution: '43 − 39 = 4, so the average fell by 4 °F, from above the 40 °F limit to just under it. That is a clear improvement to report.',
          after: 'A drop of four degrees is a story you can tell with numbers.',
        },
      },
      { say: 'Choose a change that is cheap, safe and fits the pattern: a colder dial, milk off the door, shallow containers. Do not buy a new fridge.' },
      { say: 'Be honest about what you did not show. You tested one fridge for a week, with a thermometer that has its own small error.' },
      {
        say: 'A fair report states the limits. It does not hide them, because limits are part of the result, and honest limits earn trust.',
        board: {
          title: 'What the data cannot show',
          lines: [
            'One fridge, one week: not every week',
            'Thermometer error of a degree or two',
            'It shows a change, not the only cause',
            'It cannot show whether any food was unsafe',
          ],
        },
      },
      { say: 'Notice the last line. Temperature shows conditions, not safety. If your fridge runs well above 40 °F, fix it, and when in doubt, throw the food out.' },
      { explain: { ask: 'In your own words: how did you decide whether your change worked, and what would you say you cannot be sure of?', look: ['before', 'after', 'average', 'one', 'cannot'], model: 'I compared the readings before and after the one change, using the share in range and the average. I cannot be sure of other causes, because it was one fridge for a short time, with a thermometer that has a small error.' } },
      { pause: PAUSE },
      { say: 'Next, the last step: write it up on one page, put it on your résumé, and say it out loud in an interview.' },
    ],
    recap: [
      'Summarize with the share of readings in range, the average, and the highest reading. An average can hide a bad value.',
      'Look for a pattern in time, place or event, then change one thing and measure again by the same method.',
      'Compare before and after with the same two summaries: here, a 4 °F drop in the average.',
      'State the limits plainly: one place, a short time, a tool with error, and temperatures that do not prove a food was safe.',
    ],
    words: [
      { term: 'average', means: 'the sum of the readings divided by how many there are' },
      { term: 'share in range', means: 'the percent of readings that met the target' },
      { term: 'pattern', means: 'a regular link between the readings and time, place or an event' },
      { term: 'baseline', means: 'your normal readings before you change anything, to compare against' },
      { term: 'limitation', means: 'something your data cannot show, stated honestly in the report' },
    ],
    homework: {
      deed: 'Summarize your log, make one change and re-measure',
      how: '1. From your log, count the readings, how many met the target, and the percent in range. 2. Work out the average and note the highest reading. 3. Look for a pattern in time, shelf or event. 4. Choose one change that fits the pattern and make it. 5. Take at least four more readings over two days with the same method. 6. Write the before and after averages side by side, and one sentence on what the data cannot show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bio202-16',
    title: 'Project: write it up, show it, and name the skill',
    minutes: 13,
    goals: [
      'Write a one-page report with a question, method, results and limits',
      'Turn the project into a strong résumé line and a short interview answer',
      'Name two next steps for learning more about microbiology at work',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. The audit is done. Now you finish it, so that someone else, an employer or your family, can see what you did.',
        board: {
          title: 'BIO 202 · Lesson 16: Show it',
          lines: [
            'A one-page report',
            'A résumé line with numbers',
            'A thirty-second interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'Reports in labs and food plants all look alike: question, method, results, what was done, and limits. You will write yours the same way, in one page.' },
      {
        say: 'Keep the sentences short, put the numbers where people can see them, and write the result before the explanation.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: what you set out to find out',
            'Method: tool, times, and how many readings',
            'Results: the before and after numbers',
            'Change made, and what it did',
            'Limits: what the data cannot show',
          ],
        },
      },
      { say: 'A table or a simple chart of your readings helps more than a paragraph of words. A reader should see the improvement in five seconds.' },
      {
        check: {
          ask: 'Which sentence belongs in the Results section of the report?',
          replies: ['I think my fridge is better now', 'The average reading fell from 43 °F to 39 °F after I turned the dial down', 'Fridges are important for health', 'I learned a lot from this project'],
          right: 1,
          why: 'The results section holds numbers a reader can check. Opinions and lessons learned belong elsewhere, and general statements about fridges say nothing about your data.',
        },
      },
      { say: 'Now the résumé. Employers read quickly, so a line that starts with a strong verb and ends with a number does the most for you.' },
      {
        say: 'Compare a weak line with a strong one. The weak one says what you were asked. The strong one says what you did and what changed.',
        board: {
          title: 'Weak and strong résumé lines',
          lines: [
            'Weak: responsible for kitchen food safety',
            'Strong: audited home food safety over 7 days',
            'Strong: logged 14 temperature readings',
            'Strong: cut average fridge temperature from 43 to 39 °F',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé bullet points about your own audit. Start each with a strong verb, include a real number from your project, and do not use “responsible for”.',
          starter: 'Responsible for food safety at home.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Names the topic: fridge, food safety or temperature', uses: 'fridge|refrigerator|food safety|temperature|leftover|handwash', flags: 'i' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: 'Has at least two separate lines', paragraphs: [2, null] },
          ],
          hints: [
            'Begin each bullet with a verb such as audited, measured, logged, reduced or cut.',
            'Put each bullet on its own line with a blank line between, and use a number from your log.',
          ],
          solution: 'Audited home food safety over 7 days, logging 14 fridge-temperature readings against a 40 °F target.\n\nCut the average fridge temperature from 43 to 39 °F by changing one setting and re-measuring, and reported the results and limits on one page.',
          review: 'A good bullet begins with a verb, holds a real number and says what changed. It is short and does not use filler such as responsible for.',
          after: 'Those two lines say what you did and what changed, and an employer can ask you about either.',
        },
      },
      { say: 'Claim only what you did. You audited one fridge for a week. Saying exactly that, with the numbers, is stronger than a big claim you cannot back up.' },
      { say: 'The interview comes next. When someone says “tell me about a project,” use four beats: the situation, the task, what you did and the result.' },
      {
        say: 'Practice the thirty-second version out loud. You are not bragging, you are showing that you can plan, measure, check and report.',
        board: {
          title: 'Thirty seconds, four beats',
          lines: [
            'Situation: I wanted to know if my fridge was safe',
            'Task: measure it against the 40 °F target',
            'Action: calibrated a thermometer, logged 14 readings',
            'Result: found a warm spot, fixed it, average fell 4 °F',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what you would do if a reading looked wrong. Which answer shows good practice?',
          replies: ['Quietly delete it', 'Record it, note why it may be wrong, check the tool and measure again', 'Round it to the target', 'Ignore it if it is only one reading'],
          right: 1,
          why: 'Good practice never hides data. You record the reading, note a likely cause, check the tool and measure again. That habit is what employers in labs and kitchens look for.',
        },
      },
      { say: 'Your project used the same habits as a food-safety worker, a lab technician and an infection preventionist: measure, record, check, report.' },
      {
        say: 'What next? You do not need a degree to take a step. Real, small credentials exist, and each one builds on what you have just practiced.',
        board: {
          title: 'What to learn next',
          lines: [
            'A food handler card course: often short and cheap or free',
            'A food protection manager course for supervisors',
            'A college microbiology lab course',
            'Public health: a local health department volunteer day',
            'In the game: BIO 301 Cell & Molecular Biology',
          ],
        },
      },
      { note: { prompt: 'Write the thirty-second interview answer about your project in your notebook, using the four beats, and say it aloud once.', example: 'I wanted to check my fridge, so I measured it for a week against 40 °F, found it warm in the morning, fixed the dial and cut the average 4 °F.' } },
      { pause: PAUSE },
      { say: 'That is Microbiology. You can see microbes, count them, name them, work with them safely and use the knowledge in real life. Well done.' },
    ],
    recap: [
      'A one-page report has the question, the method, the results with numbers, the change made and the limits.',
      'A strong résumé line starts with a verb and ends with a number: audited, logged, cut the average from 43 to 39 °F.',
      'Tell the project in four beats: situation, task, action and result. Honest handling of odd data is what employers want.',
      'Next steps: a food handler card course, a food protection manager course, a college microbiology lab or a health-department volunteer day.',
    ],
    words: [
      { term: 'results', means: 'the numbers your project produced, reported before any explanation of them' },
      { term: 'limits', means: 'the things the project could not show, which the report states plainly' },
      { term: 'résumé line', means: 'one short bullet beginning with a verb and holding a real number' },
      { term: 'portfolio', means: 'a small collection of your work that you can show to others' },
      { term: 'food handler card', means: 'a short course and test many places require for people who prepare food' },
    ],
    homework: {
      deed: 'Finish your one-page report and your interview answer',
      how: '1. Write the one-page report with the five headings: question, method, results, change, limits. 2. Add a small table of your before and after readings. 3. Write two résumé lines using real numbers. 4. Write a thirty-second interview answer in four beats, then say it aloud twice. 5. Show the page to one person and ask what was unclear, then fix it. 6. Save the page and the log as your portfolio piece.',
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
  {
    ask: 'A dilution series on 0.1 mL spreads gives: 10⁻³ crowded, 10⁻⁴ with 142 colonies, 10⁻⁵ with 13 colonies. Which plate do you count, and why?',
    replies: ['The 10⁻³ plate, because it has the most growth', 'The 10⁻⁵ plate, because small numbers are the most exact', 'The 10⁻⁴ plate, because only 142 falls between 30 and 300', 'All three, then average the colony counts'],
    right: 2,
    why: 'Only the 10⁻⁴ plate lies in the 30 to 300 range. A crowded plate cannot be counted and 13 colonies is too few to trust, because luck matters at small numbers.',
  },
  {
    ask: 'You mix 1.0 mL of a 10⁻³ dilution into melted agar and count 56 colonies after incubation. How many CFU per mL were in the original sample?',
    replies: ['5.6 × 10⁴', '5.6 × 10⁶', '5.6 × 10²', '5.6 × 10⁵'],
    right: 0,
    why: 'CFU/mL = 56 ÷ (1.0 × 0.001) = 56 ÷ 0.001 = 56,000, or 5.6 × 10⁴. The mL plated here is 1.0, not 0.1, so use the volume you really plated.',
  },
  {
    ask: 'A culture starts at 500 cells and doubles every 20 minutes. About how many cells are there after 2 hours, if growth stays ideal?',
    replies: ['1,000', '3,000', '12,000', '32,000'],
    right: 3,
    why: '2 hours is 120 minutes, so n = 120 ÷ 20 = 6 doublings, and N = 500 × 2⁶ = 500 × 64 = 32,000. Real cultures fall short of this once food runs low.',
  },
  {
    ask: 'Tubes with 32, 16, 8, 4 and 2 µg/mL of a drug are clear at 32, 16 and 8 and cloudy at 4 and 2. What is the MIC?',
    replies: ['2 µg/mL', '4 µg/mL', '8 µg/mL', '32 µg/mL'],
    right: 2,
    why: 'The MIC is the lowest dose with no visible growth. The clear tubes are 32, 16 and 8, and 8 µg/mL is the lowest of them. The 4 tube was cloudy, so it was not enough.',
  },
  {
    ask: 'A colony shows purple cocci in clusters, fizzes with hydrogen peroxide and clots rabbit plasma. Which species fits?',
    replies: ['Streptococcus pyogenes', 'Staphylococcus epidermidis', 'Escherichia coli', 'Staphylococcus aureus'],
    right: 3,
    why: 'Purple clustered cocci that are catalase-positive are Staphylococcus, and a positive coagulase test marks S. aureus. S. epidermidis is coagulase-negative, and the other two do not fit the stain.',
  },
  {
    ask: 'A kitchen’s pot of soup read 135 °F at 4:00 PM. By what time should it reach 70 °F, under the two-stage cooling rule?',
    replies: ['5:00 PM', '6:00 PM', '8:00 PM', '10:00 PM'],
    right: 1,
    why: 'Stage 1 allows 2 hours to go from 135 °F to 70 °F, so 6:00 PM. After that there are 4 more hours to get to 41 °F, which would be 10:00 PM at the latest if it hit 70 °F right on time.',
  },
  {
    ask: 'A urine specimen arrives with a label that does not match its form. What should the lab do?',
    replies: ['Run it, since the lab is busy', 'Fix the label from memory', 'Run it and report in the usual way', 'Reject it and ask for a correctly labeled specimen'],
    right: 3,
    why: 'Two matching identifiers are the first check. A mislabeled specimen could give a confident result for the wrong patient, which is worse than no result, so the lab asks for a new one.',
  },
  {
    ask: 'After caring for a patient with C. diff diarrhea, which hand cleaning should a nurse use?',
    replies: ['Soap and water, since alcohol does not reliably kill the spores', 'Alcohol rub, since it kills all germs', 'Changing gloves alone', 'A quick rinse with cold water'],
    right: 0,
    why: 'C. diff makes spores, which alcohol rubs do not reliably kill. Washing with soap and water removes them, which is also the choice for norovirus and for visibly dirty hands.',
  },
  {
    ask: 'At a supper, 24 of 30 people who ate the chicken salad were ill and 4 of 40 who did not were ill. What is the attack rate among those who ate it?',
    replies: ['10%', '60%', '80%', '8%'],
    right: 2,
    why: 'Attack rate = ill ÷ total in the group × 100 = 24 ÷ 30 × 100 = 80%. The 10% is the rate for those who did not eat it, and comparing the two is the clue.',
  },
  {
    ask: 'In your thermometer check, ice water that should read 32 °F reads 30 °F, and the fridge reads 38 °F. What is the corrected fridge temperature?',
    replies: ['40 °F', '36 °F', '38 °F', '30 °F'],
    right: 0,
    why: 'The thermometer reads 2 °F low, so every reading needs 2 °F added: 38 + 2 = 40 °F. Subtracting would be right only if the thermometer read high.',
  },
];
