// BIO 301 — Cell & Molecular Biology. Professor Leilani Akamu, the Retort Room
// (the Hall of Natural Sciences). Membranes, transport and the cytoskeleton;
// cell signaling; the cell cycle, cell death and cancer; and the control of
// genes, ending in how to read an experiment. Its stations: 0 the demonstration
// table (red blood cells in salt solutions; a flow cytometer's histogram),
// 1 the gel box (Priya's Western blot), 2 the spectrometer (a reporter gene
// read as colour). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio301-1',
    title: 'Membranes, transport and the cytoskeleton',
    minutes: 13,
    goals: [
      'Say which molecules cross a membrane on their own and which need help',
      'Explain how the sodium-potassium pump and osmosis work',
      'Name the three cytoskeleton filaments and what each one does',
    ],
    steps: [
      {
        say: "Welcome to the Retort Room. I'm Professor Akamu. In this class we study the cell the way researchers do: by what they measured.",
        board: {
          title: 'BIO 301 · Lesson 1: Membranes and transport',
          lines: [
            'The membrane: a wall that chooses',
            'Passive transport: downhill, no energy',
            'Active transport: uphill, paid for in ATP',
            'The cytoskeleton: the cell’s frame and roads',
          ],
        },
      },
      { say: 'I grew up washing coffee cherries in a stream. Every cell does a small version of that all day: it lets some things in and keeps others out.' },
      {
        say: 'The wall is the plasma membrane. It is a double layer of phospholipids, each with a water-loving head and two oily tails.',
        board: {
          title: 'The lipid bilayer',
          lines: [
            'head: polar, faces the water (outside and inside)',
            'tails: nonpolar, face each other in the middle',
            'the middle is oily, so charged things cannot cross',
            'proteins float in it: the "fluid mosaic"',
          ],
        },
      },
      { say: 'Singer and Nicolson called it the fluid mosaic in 1972. The lipids slide around like a crowd, and proteins ride in them: channels, pumps, receptors.' },
      { say: 'The oily middle sets the rule. Small nonpolar molecules, like oxygen and carbon dioxide, slip straight through. Ions and big polar molecules cannot.' },
      {
        check: {
          ask: 'Which of these crosses a plain lipid bilayer fastest, with no protein to help?',
          replies: ['A sodium ion, Na⁺', 'Glucose', 'Oxygen, O₂', 'A potassium ion, K⁺'],
          right: 2,
          why: 'Oxygen is small and nonpolar, so it dissolves in the oily middle and slips through. Ions are charged, and glucose is large and polar. Both need a protein.',
        },
      },
      {
        say: 'Everything else crosses through proteins. If it runs downhill, from high concentration to low, that is passive and costs no energy. Uphill costs ATP.',
        board: {
          title: 'Ways across',
          lines: [
            'Simple diffusion: through the lipid (O₂, CO₂)',
            'Channel: a pore, downhill (ions, water via aquaporins)',
            'Carrier: changes shape, downhill (glucose via GLUT)',
            'Pump: uphill, spends ATP (Na⁺/K⁺ ATPase)',
          ],
        },
      },
      { say: 'The pump to know is the sodium-potassium pump. Every cycle it spends one ATP, pushes three sodium ions out and pulls two potassium ions in.' },
      {
        say: 'That makes two steep gradients. Your cells keep sodium low inside and potassium high inside, and they are never allowed to equalize.',
        board: {
          title: 'Typical animal cell, in mM',
          lines: [
            'Na⁺: outside about 145 · inside about 12',
            'K⁺: outside about 4 · inside about 140',
            'The pump keeps both gradients, paid in ATP',
            'Each cycle: 3 Na⁺ out, 2 K⁺ in, 1 ATP',
          ],
        },
      },
      { say: 'The pump takes a large share of a resting cell’s energy, most of all in neurons. That bill is the price of having a gradient to spend.' },
      { say: 'The gradient is also spent. In your gut a carrier lets glucose in only with sodium, riding it downhill. That is secondary active transport.' },
      {
        solve: {
          title: 'Counting the pump',
          prompt: 'Each cycle of the Na⁺/K⁺ pump pushes 3 Na⁺ out and 2 K⁺ in, and spends 1 ATP. How many ATP does it take to push 600 Na⁺ out of a cell?',
          answer: 200,
          unit: 'ATP',
          hints: [
            'One cycle moves 3 Na⁺ and costs 1 ATP.',
            'Divide: 600 Na⁺ ÷ 3 Na⁺ per cycle = ? cycles. One ATP a cycle.',
          ],
          solution: '600 Na⁺ ÷ 3 Na⁺ per cycle = 200 cycles. One ATP per cycle, so 200 ATP. Those cycles also bring in 2 × 200 = 400 K⁺, so a net 200 positive charges leave.',
          after: 'Two hundred ATP for one small job. A real cell runs millions of cycles a minute.',
        },
      },
      {
        lab: {
          title: 'Red blood cells in salt water',
          at: 0,
          intro: 'Come over to the demonstration table. We have four tubes of red blood cells. Each is in a different salt solution.',
          steps: [
            {
              do: 'Look at cells in 0.9% saline',
              see: 'Under the scope the cells are round discs with pale, dented centers, all about the same size. This is the salt level of your blood, so nothing changes.',
            },
            {
              do: 'Look at cells in pure water',
              see: 'The cloudy red suspension turns clear red within a minute. The cells swelled and burst, and their hemoglobin spilled into the water. This is lysis.',
            },
            {
              do: 'Look at cells in 3% saline',
              see: 'The cells have shrunk into small, spiky balls. This is called crenation.',
            },
            {
              do: 'Explain the 3% tube',
              ask: 'The outside is saltier than the cell. Which way did the net movement of water go?',
              replies: ['Out of the cells', 'Into the cells', 'Nowhere; the membrane blocks water'],
              right: 0,
              why: 'Water follows its gradient toward the saltier side. With more solute outside, water left the cells and they shrank. In pure water it went the other way.',
            },
          ],
          record: 'In your own words: why do hospitals give a drip of 0.9% saline and never pure water?',
          after: 'That is osmosis. Water moves across a membrane toward the side with more dissolved particles.',
        },
      },
      {
        check: {
          ask: 'A bag of membrane passes water but not sucrose. It holds 1 M sucrose and sits in a beaker of 0.1 M sucrose. What happens?',
          replies: ['Sucrose leaves the bag until both are equal', 'The bag swells as water moves in', 'Nothing; the concentrations differ, so there is no movement', 'The bag shrinks as water moves out'],
          right: 1,
          why: 'Sucrose cannot cross, so water does the moving. It goes toward the more concentrated side, which is inside the bag. The bag swells.',
        },
      },
      {
        say: 'The cell also has an inside frame. The cytoskeleton is three kinds of protein filaments, and each does a different job.',
        board: {
          title: 'The cytoskeleton',
          lines: [
            'Actin filaments (about 7 nm): crawling, shape, muscle',
            'Intermediate filaments (about 10 nm): strength, like rope',
            'Microtubules (25 nm, tubulin): roads, chromosome pulling',
            'Motors walk the roads: kinesin and dynein, on ATP',
          ],
        },
      },
      { say: 'Microtubules have a plus end and a minus end. Kinesin usually walks toward the plus end, out to the edge. Dynein walks toward the center.' },
      { say: 'Many cancer drugs hit this frame. Paclitaxel locks microtubules in place, so a dividing cell cannot pull its chromosomes apart.' },
      {
        check: {
          ask: 'A neuron must move a vesicle from the cell body down an axon a meter long. Which parts do the job?',
          replies: ['Intermediate filaments carry it on their own', 'A kinesin motor walking along a microtubule', 'It diffuses down the axon', 'The Na⁺/K⁺ pump pushes it along'],
          right: 1,
          why: 'Diffusion is hopelessly slow over a meter. Microtubules are the road and kinesin, spending ATP, is the truck. Intermediate filaments give strength; they do not carry cargo.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a cell need both channels and a pump? What does each one do for the gradient?',
          look: ['downhill', 'uphill', 'ATP', 'gradient'],
          model: 'A channel lets an ion run down its gradient, so it uses the gradient up. A pump uses ATP to push ions uphill, so it builds the gradient back. Without the pump the gradient would run down and the cell would lose it.',
        },
      },
      { pause: PAUSE },
      { say: 'So the membrane decides what goes in, the pump pays for the difference, and the cytoskeleton moves things around. Next, how a cell hears messages.' },
    ],
    recap: [
      'Small nonpolar molecules cross the lipid bilayer; ions and large polar molecules need channels, carriers or pumps.',
      'The Na⁺/K⁺ pump spends 1 ATP to move 3 Na⁺ out and 2 K⁺ in, keeping both gradients.',
      'Osmosis is water moving toward the side with more dissolved particles; red cells burst in pure water and shrink in strong salt.',
      'Actin, intermediate filaments and microtubules give shape, strength and roads for motors like kinesin and dynein.',
    ],
    words: [
      { term: 'phospholipid bilayer', means: 'the double layer of lipids that forms a cell membrane' },
      { term: 'channel', means: 'a protein pore that lets a particular ion or water through, downhill' },
      { term: 'active transport', means: 'moving a substance uphill against its gradient, using energy' },
      { term: 'osmosis', means: 'the movement of water across a membrane toward the side with more solute' },
      { term: 'tonicity', means: 'how a solution affects a cell’s volume: hypotonic, isotonic or hypertonic' },
      { term: 'cytoskeleton', means: 'the cell’s network of actin filaments, intermediate filaments and microtubules' },
      { term: 'motor protein', means: 'a protein like kinesin that walks along a filament, carrying cargo' },
    ],
    homework: {
      deed: 'Watch osmosis happen in a bowl of cucumber slices',
      how: 'Slice a cucumber into two matching piles. Put one pile in a bowl with a tablespoon of salt, the other in plain water, and wait 30 minutes. Compare how they bend and how much water collected in the salted bowl. Write three sentences explaining it with the words solute, water and membrane.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio301-2',
    title: 'Cell signaling',
    minutes: 13,
    goals: [
      'Describe the three stages of a signal: reception, transduction and response',
      'Explain how a kinase cascade amplifies a message',
      'Read a Western blot that shows a pathway switching on',
    ],
    steps: [
      {
        say: 'A cell cannot see, hear or taste. All it has is receptors. Today you learn how a molecule outside becomes a decision inside.',
        board: {
          title: 'BIO 301 · Lesson 2: Cell signaling',
          lines: [
            'Reception: a ligand binds a receptor',
            'Transduction: a chain of relays inside',
            'Response: a gene, an enzyme, a movement',
            'Off switches matter as much as on',
          ],
        },
      },
      { say: 'A ligand is any molecule that binds a receptor. The match is as specific as a key and its lock, and a cell with no receptor for it never hears.' },
      {
        say: 'Signals travel different distances. A hormone crosses the whole body, a neighbor’s signal only a few cell widths.',
        board: {
          title: 'How far a signal goes',
          lines: [
            'Endocrine: hormones in the blood, whole body',
            'Paracrine: to nearby cells through the fluid',
            'Autocrine: the cell signals itself',
            'Synaptic: a neuron to its target, a tiny gap',
          ],
        },
      },
      {
        say: 'Receptors sit in two places. If the ligand is large or charged, it cannot cross the membrane, so the receptor is on the surface.',
        board: {
          title: 'Receptor families',
          lines: [
            'G protein-coupled receptors (GPCRs): the largest family',
            'Receptor tyrosine kinases (RTKs): growth factors',
            'Ligand-gated ion channels: a signal opens a pore',
            'Inside the cell: steroid and thyroid hormone receptors',
          ],
        },
      },
      {
        check: {
          ask: 'Estrogen is a small, oily steroid hormone. Where would you look for its receptor?',
          replies: ['On the outside surface of the plasma membrane', 'Inside the cell, in the cytoplasm or nucleus', 'Only on neurons at the synapse', 'It needs no receptor at all'],
          right: 1,
          why: 'A small oily molecule slips through the bilayer, so its receptor can sit inside, and the complex often goes to the nucleus to switch genes. Large or charged ligands need a surface receptor.',
        },
      },
      {
        say: 'Here is the textbook case, a GPCR. Adrenaline binds, the receptor wakes a G protein, and the G protein switches on an enzyme that makes cAMP.',
        board: {
          title: 'Adrenaline in a liver cell',
          lines: [
            'Adrenaline → receptor (a GPCR)',
            '→ G protein → adenylyl cyclase → cAMP',
            '→ protein kinase A (PKA) switches on',
            '→ a cascade ends in glucose released to the blood',
          ],
        },
      },
      { say: 'cAMP is a second messenger: small, made fast and washed away fast. Calcium ions work as one too. The signal spreads without the ligand ever entering.' },
      { say: 'The relay is phosphorylation. A kinase takes a phosphate from ATP and puts it on a protein. A phosphatase takes it off. Like a light switch.' },
      { say: 'Each step is an enzyme, and an enzyme makes many products. So a few ligands at the surface become a flood inside. That is amplification.' },
      {
        solve: {
          title: 'Amplifying a message',
          prompt: 'One activated receptor switches on 10 G proteins. Each G protein turns on one adenylyl cyclase, and each cyclase makes 100 cAMP before it turns off. How many cAMP come from one receptor?',
          answer: 1000,
          hints: [
            'Follow the chain: 1 receptor → 10 G proteins → 10 cyclases.',
            'Each cyclase makes 100 cAMP, so 10 cyclases make 10 × 100.',
          ],
          solution: 'One receptor activates 10 G proteins, so 10 cyclases. Each makes 100 cAMP: 10 × 100 = 1,000 cAMP. (The numbers are illustrative; the real amplification differs by cell.)',
          after: 'And cAMP then switches on kinases, which amplify again. A whisper at the surface becomes a shout inside.',
        },
      },
      { say: 'A signal has to end. The G protein slowly breaks down its own GTP, which turns it off. An enzyme called phosphodiesterase breaks down cAMP.' },
      {
        check: {
          ask: 'Cholera toxin locks a G protein in its "on" state, so it never turns itself off. What happens inside gut cells?',
          replies: ['cAMP stays low and the cell goes quiet', 'cAMP stays high, driving the cell to pour out salt and water', 'The receptor is destroyed', 'The cell stops making ATP'],
          right: 1,
          why: 'With the G protein stuck on, adenylyl cyclase keeps making cAMP. In gut cells high cAMP drives out chloride and water, which is the cholera diarrhea.',
        },
      },
      {
        lab: {
          title: 'A Western blot of a pathway',
          at: 1,
          intro: 'Come over to the gel box. Priya has lysates from cells given a growth factor. We will see whether the pathway switched on.',
          steps: [
            {
              do: 'Load the lanes',
              see: 'Priya loads a ladder first, then three samples: cells left alone, cells given growth factor for 10 minutes, and cells given the factor plus a kinase inhibitor.',
            },
            {
              do: 'Run the gel and probe for phospho-ERK',
              see: 'Proteins are sorted by size, moved onto a membrane and stained with an antibody to phosphorylated ERK. A pair of bands at 44 and 42 kDa is faint in lane 1, dark in lane 2, faint in lane 3.',
            },
            {
              do: 'Read what the bands mean',
              ask: 'What does the dark band in lane 2, and its fading in lane 3, tell you?',
              replies: ['The factor switched on the pathway, and the inhibitor blocked it', 'The factor made more ERK protein', 'The inhibitor killed the cells in lane 3'],
              right: 0,
              why: 'The antibody sees only phosphorylated ERK. A dark band after the factor means ERK was phosphorylated; the inhibitor lowered it. No band says anything about cell death.',
            },
            {
              do: 'Strip and probe for total ERK',
              see: 'The same membrane, probed with an antibody that sees ERK whether or not it carries a phosphate. All three lanes show bands of the same darkness.',
            },
            {
              do: 'Judge the control',
              ask: 'Why probe for total ERK as well?',
              replies: ['To show the loading was equal, so the change is in phosphorylation, not the amount', 'To make the first blot darker', 'To measure how many cells were dead'],
              right: 0,
              why: 'If total ERK matched across lanes, equal protein was loaded and ERK levels did not change. So the difference in lane 2 really is phosphorylation.',
            },
          ],
          record: 'In your own words: what does a Western blot show that a lysate full of protein alone does not?',
          after: 'That is the logic of a real signaling paper: a stimulus, a blocker and a loading control.',
        },
      },
      { say: 'Signaling goes wrong in disease. A growth-factor receptor stuck on, or Ras stuck on, tells cells to divide when nothing asked them to.' },
      { say: 'It also gives us drugs. Imatinib blocks one stuck-on kinase, BCR-ABL, and changed the outlook for chronic myeloid leukemia.' },
      {
        note: {
          prompt: 'Write the path in your own words, from a ligand outside a cell to a change inside it. Name the receptor, two relays and the response.',
          example: 'Adrenaline binds a GPCR, which switches on a G protein, then adenylyl cyclase makes cAMP, then PKA phosphorylates enzymes, and the liver releases glucose.',
        },
      },
      { pause: PAUSE },
      { say: 'Signals tell a cell to divide. Next lesson: what stops it, and what happens when it will not stop.' },
    ],
    recap: [
      'A signal has three stages: a ligand binds a receptor, a relay carries it inside, and the cell responds.',
      'Large or charged ligands use surface receptors like GPCRs; small oily ones, like steroids, use receptors inside.',
      'Kinases add phosphates and phosphatases remove them; each step is an enzyme, so the message is amplified.',
      'A Western blot with a loading control shows whether a stimulus switched a protein on.',
    ],
    words: [
      { term: 'ligand', means: 'a molecule that binds a receptor and starts a signal' },
      { term: 'second messenger', means: 'a small molecule, like cAMP or Ca²⁺, that spreads a signal inside the cell' },
      { term: 'kinase', means: 'an enzyme that adds a phosphate group to a protein' },
      { term: 'phosphatase', means: 'an enzyme that removes a phosphate group from a protein' },
      { term: 'GPCR', means: 'G protein-coupled receptor: the largest family of cell-surface receptors' },
      { term: 'amplification', means: 'turning a small signal into a big one, because each relay makes many products' },
      { term: 'Western blot', means: 'a method that separates proteins by size and finds one with an antibody' },
    ],
    homework: {
      deed: 'Trace a drug’s target through a signaling pathway',
      how: 'Pick one drug you know, such as an antihistamine, a beta-blocker or caffeine. Look up its target in its drug label or a reliable health site. Write one paragraph: what the receptor or enzyme is, what the drug does to it, and which step of reception, transduction or response it changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio301-3',
    title: 'The cell cycle, death and cancer',
    minutes: 14,
    goals: [
      'Name the phases of the cell cycle and its checkpoints',
      'Contrast apoptosis with necrosis',
      'Explain how oncogenes and tumor suppressors drive cancer',
    ],
    steps: [
      {
        say: 'A cell has three choices: divide, rest or die. Cancer is what happens when that choice stops being made properly.',
        board: {
          title: 'BIO 301 · Lesson 3: Cycle, death, cancer',
          lines: [
            'The cycle: G1, S, G2, M',
            'Checkpoints: the cell asks "ready?"',
            'Apoptosis: a planned, tidy death',
            'Cancer: accelerators stuck, brakes broken',
          ],
        },
      },
      {
        say: 'The cycle has four phases. Most of the time is spent in interphase, getting ready. Mitosis is the short part.',
        board: {
          title: 'The cell cycle',
          lines: [
            'G1: grow, do the cell’s job (DNA amount 2N)',
            'S: copy the DNA (2N rising to 4N)',
            'G2: check the copies, prepare (4N)',
            'M: mitosis, then the cell splits in two',
            'G0: resting, out of the cycle',
          ],
        },
      },
      { say: 'In a cultured human cell the whole cycle takes about a day, and mitosis only about an hour of it. Your neurons mostly sit in G0 for life.' },
      { say: 'The cycle has checkpoints, like a pilot’s checklist: late in G1, at the end of G2, and in mitosis, when chromosomes must be attached to the spindle.' },
      { say: 'Cyclins drive it. A cyclin builds up and binds a CDK, a kinase useless alone. The pair pushes the cell on, and then the cyclin is destroyed.' },
      {
        check: {
          ask: 'The level of a particular cyclin rises and falls in a regular cycle, while its CDK stays steady. What does that tell you?',
          replies: ['The cyclin sets when the CDK is active', 'The CDK makes the cyclin', 'The CDK is only active when its level falls', 'Neither one does anything'],
          right: 0,
          why: 'A CDK needs its cyclin partner to work. When the cyclin is present, the pair is active; when the cyclin is destroyed, it is not. That is how the cycle keeps time.',
        },
      },
      {
        say: 'Two proteins guard the G1 checkpoint. Rb holds back the genes for the next step. p53 senses DNA damage and calls a halt.',
        board: {
          title: 'The guards',
          lines: [
            'Rb: holds E2F, which would switch on S-phase genes',
            'p53: rises when DNA is damaged',
            'p53 → p21 → blocks the CDKs → cell stops in G1',
            'Fixable: repair, then go. Not fixable: apoptosis',
          ],
        },
      },
      { say: 'Apoptosis is planned death. The cell shrinks, packages itself and is eaten by neighbors, with no spill. It sculpts your fingers out of webbed paddles.' },
      { say: 'The trigger is often a leaky mitochondrion. Cytochrome c escapes and sets off caspases, enzymes that cut up the cell’s own proteins.' },
      { say: 'Necrosis is the opposite: injury makes a cell burst, spilling its contents and inflaming the neighbors. Apoptosis is quiet; necrosis is a mess.' },
      {
        lab: {
          title: 'Reading a flow cytometer histogram',
          at: 0,
          intro: 'Come over to the demonstration table. This graph is from a flow cytometer. Thousands of cells were measured, one at a time.',
          steps: [
            {
              do: 'See how the cells were stained',
              see: 'A dye that binds DNA, propidium iodide, glows in proportion to the DNA in each cell. Cells stream past a laser and the screen plots how bright each one is.',
            },
            {
              do: 'Read a normal culture',
              see: 'A tall peak at "2N", a smaller peak at "4N", and a low plateau in between. The first is cells with one set of DNA, the second cells with it doubled.',
            },
            {
              do: 'Place a cell that has just finished copying DNA',
              ask: 'Where does a cell that has just finished S phase appear?',
              replies: ['At 2N, with the G1 cells', 'In the middle plateau', 'At 4N, with the G2 and M cells'],
              right: 2,
              why: 'The middle plateau is cells copying their DNA. Once S phase is done the cell holds twice the DNA, 4N, until mitosis splits it.',
            },
            {
              do: 'Add a drug that blocks mitosis',
              see: 'After a day with a drug that stops the spindle, the 4N peak is much taller and the 2N peak is shorter. Cells are piling up before they can finish dividing.',
            },
            {
              do: 'Add a DNA-damaging drug to cells with working p53',
              ask: 'After DNA damage in p53-working cells, which peak grows?',
              replies: ['The 4N peak, from a block in mitosis', 'The 2N peak, from a stop in G1', 'Neither; p53 has no effect on the cycle'],
              right: 1,
              why: 'p53 raises p21, which blocks the CDKs at the G1 checkpoint, so cells stop before copying DNA and pile up at 2N. (Damage can also stop cells in G2.)',
            },
          ],
          record: 'In your own words: what can you tell about a cell from how much DNA it holds?',
          after: 'Labs use this every day to test drugs: where in the cycle do the cells stop?',
        },
      },
      {
        say: 'Now cancer. It starts when mutations hit the genes that run these controls. There are two kinds of target.',
        board: {
          title: 'Two kinds of cancer gene',
          lines: [
            'Proto-oncogene → oncogene: accelerator stuck down',
            '  a gain of function; ONE mutated copy is enough (Ras, Myc)',
            'Tumor suppressor: the brake (p53, Rb)',
            '  a loss of function; usually BOTH copies must fail',
          ],
        },
      },
      { say: 'Knudson saw that children with inherited retinoblastoma got it younger. His two-hit idea: they are born with one bad RB1 copy and need one more hit.' },
      { say: 'One mutation is never enough. Cancers collect several over years: brakes lost, checkpoints passed, apoptosis dodged, and often telomerase switched on.' },
      {
        check: {
          ask: 'A tumor cell has one working copy of a tumor suppressor gene and one mutated copy. What is most likely true?',
          replies: ['The cell has lost the brake and will divide freely', 'It probably still has the brake; the second copy would also need to fail', 'The mutation is an oncogene, and one copy is enough', 'The gene is no longer needed'],
          right: 1,
          why: 'A tumor suppressor usually needs both copies to fail, since one good copy can still make enough protein. An oncogene is the one where a single hit is enough.',
        },
      },
      {
        solve: {
          title: 'How long is mitosis?',
          prompt: 'A culture grows with a 20-hour cell cycle. Under the microscope, 45 of 900 cells are in mitosis. If cells are spread evenly around the cycle, how many hours does mitosis last?',
          answer: 1,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'The fraction of cells in a phase matches the fraction of the cycle it takes.',
            '45 ÷ 900 = 0.05. Multiply by the 20-hour cycle.',
          ],
          solution: 'The fraction in mitosis is 45 ÷ 900 = 0.05. If cells are spread evenly, mitosis takes 0.05 of the cycle: 0.05 × 20 h = 1 hour.',
          after: 'That fraction, 0.05 here, is the mitotic index. A rough rule, but it measures the length of a phase from one slide.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does cancer usually need several mutations, and how are an oncogene and a tumor suppressor different?',
          look: ['accelerator', 'brake', 'gain', 'loss', 'both'],
          model: 'Cells have many safeguards, so one mutation is caught or ignored. An oncogene is an accelerator stuck on, a gain of function where one copy is enough. A tumor suppressor is a brake, and both copies must be lost.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how a cell, with the same DNA as every other, decides which genes to read, and how to tell whether an experiment really shows it.' },
    ],
    recap: [
      'The cell cycle runs G1, S, G2, M; checkpoints stop it if DNA is damaged or unattached.',
      'Cyclins pair with CDKs to drive each step; p53 and Rb are the guards at G1.',
      'Apoptosis is planned and tidy, driven by caspases; necrosis is messy and inflames neighbors.',
      'Oncogenes are gain-of-function accelerators; tumor suppressors are brakes that need both copies lost.',
    ],
    words: [
      { term: 'checkpoint', means: 'a point in the cell cycle where the cell stops unless conditions are right' },
      { term: 'cyclin', means: 'a protein whose rise and fall switches its CDK partner on and off' },
      { term: 'CDK', means: 'cyclin-dependent kinase: an enzyme that drives the cell cycle once it has a cyclin' },
      { term: 'apoptosis', means: 'planned cell death in which the cell dismantles itself cleanly' },
      { term: 'oncogene', means: 'a mutated gene that drives cell division too much' },
      { term: 'tumor suppressor', means: 'a gene whose protein holds division back, such as p53 or Rb' },
      { term: 'mitotic index', means: 'the fraction of cells in a sample that are in mitosis' },
    ],
    homework: {
      deed: 'Read how a cancer screening test is explained, and list its limits',
      how: 'Choose one screening test, such as a mammogram, a colonoscopy or a Pap test, and read its plain-language page on the American Cancer Society or NCI site. Write down what it looks for, who is advised to have it and at what age (check the page; guidance changes), and one limit of it.',
      link: 'https://www.cancer.gov/about-cancer/screening',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio301-4',
    title: 'Controlling genes and reading experiments',
    minutes: 14,
    goals: [
      'Explain how promoters, enhancers and transcription factors control a gene',
      'Describe how chromatin marks and microRNAs turn genes down',
      'Judge an experiment by its controls and its readout',
    ],
    steps: [
      {
        say: 'Your liver cell and your neuron carry the same genome. What differs is which genes are read. Today: how a cell chooses, and how scientists prove it.',
        board: {
          title: 'BIO 301 · Lesson 4: Gene control, experiments',
          lines: [
            'Transcription factors switch genes on and off',
            'Chromatin: DNA packed tight or open',
            'MicroRNAs turn messages down',
            'Experiments: variable, control, readout',
          ],
        },
      },
      { say: 'A cell can control a gene at many steps. By far the most common one is the first, whether to make an RNA copy at all.' },
      {
        say: 'Next to every gene is a promoter, where the polymerase starts. Farther away are enhancers, which bind proteins that make the promoter busier.',
        board: {
          title: 'Switches near a gene',
          lines: [
            'Promoter: the starting line, just before the gene',
            'Enhancer: a switch that can sit far away',
            'Transcription factor: a protein that binds a short DNA site',
            'Activators turn on · repressors turn off',
          ],
        },
      },
      { say: 'A transcription factor reads a short DNA sequence by fitting into the groove. One gene may have several factors, like a lock with several keys.' },
      { say: 'That is how a hormone reaches genes. A steroid enters the cell and binds its receptor, and the pair goes to the nucleus as a transcription factor.' },
      {
        check: {
          ask: 'A mutation destroys the DNA site where an activator binds, next to gene X. Gene X is unchanged. What do you expect?',
          replies: ['Gene X is made in much greater amounts', 'Gene X makes a different protein', 'Gene X is made far less, since the activator cannot bind', 'Nothing; DNA sequence outside the gene does not matter'],
          right: 2,
          why: 'The protein sequence is untouched, but the switch is broken. With no activator bound, the gene is read far less. Changes outside genes often cause disease for just this reason.',
        },
      },
      {
        say: 'DNA is also wrapped around proteins called histones. Tightly packed DNA is hard to read; loose DNA is easy.',
        board: {
          title: 'Chromatin',
          lines: [
            'Histone acetylation (added by HATs): opens, gene on',
            'HDACs remove it: closes, gene off',
            'DNA methylation (on cytosines in CpG sites): gene off',
            'These marks can be copied when the cell divides',
          ],
        },
      },
      { say: 'Methylation can be copied to daughter cells, which is part of why a liver cell’s children are liver cells. Some cancer drugs target it.' },
      { say: 'A third layer is microRNA. A tiny RNA about 22 letters long pairs with a messenger RNA and either blocks its translation or marks it for destruction.' },
      { say: 'Stack the layers and you get the cell’s whole trick: one genome, and a different set of genes read in every kind of cell.' },
      {
        say: 'Now the second half: how do we know any of this? An experiment asks one question, and every part of it must be fair.',
        board: {
          title: 'Anatomy of an experiment',
          lines: [
            'Question: does factor X switch on gene Y?',
            'Variable: the one thing you change',
            'Controls: negative (nothing) and positive (known to work)',
            'Readout: something you can measure',
            'Replicates: repeat it, report the spread',
          ],
        },
      },
      { say: 'A good control answers the objection early. A positive control proves your assay can see a change. A negative control shows nothing else makes it.' },
      {
        lab: {
          title: 'A reporter gene read as color',
          at: 2,
          intro: 'Come over to the spectrometer. These cells have a promoter wired to lacZ, whose enzyme turns a clear dye yellow. More yellow, more activity.',
          steps: [
            {
              do: 'Blank with buffer and dye only',
              see: 'The spectrometer, set to 420 nm, reads 0.04 for buffer and dye with no cells. This is the background to subtract from every sample.',
            },
            {
              do: 'Read untreated cells',
              see: 'The tube is faintly yellow. Absorbance at 420 nm: 0.12. The promoter is a little active even without any signal.',
            },
            {
              do: 'Read cells treated with the hormone',
              see: 'The tube is clearly yellow. Absorbance at 420 nm: 0.96. Something in the hormone response turned the promoter up.',
            },
            {
              do: 'Read cells whose promoter site was deleted',
              ask: 'Cells with the promoter’s hormone-response site deleted, given the hormone, read 0.13. What does that tell you?',
              replies: ['The hormone works on every promoter', 'That site is needed for the hormone to switch the gene on', 'The cells died'],
              right: 1,
              why: 'The reading is back to about the untreated level, 0.12. Remove the site and the response disappears, so the site is necessary. That is stronger than the first result alone.',
            },
          ],
          record: 'In your own words: which tube was the negative control for the hormone, and what did it let you say?',
          after: 'That is a real reporter assay. Researchers use them to find the DNA sites that drugs and hormones act on.',
        },
      },
      {
        solve: {
          title: 'Fold induction',
          prompt: 'Untreated cells read 0.12, hormone-treated cells read 0.96 and the blank reads 0.04. Subtract the blank from both, then divide treated by untreated. What is the fold induction?',
          answer: 11.5,
          tolerance: 0.1,
          unit: 'fold',
          hints: [
            'Subtract the blank from each: treated 0.96 − 0.04, untreated 0.12 − 0.04.',
            'Treated is 0.92 and untreated is 0.08. Divide 0.92 by 0.08.',
          ],
          solution: 'Treated minus blank is 0.96 − 0.04 = 0.92. Untreated minus blank is 0.12 − 0.04 = 0.08. Fold induction = 0.92 ÷ 0.08 = 11.5.',
          after: 'Eleven and a half times higher. A paper would report it with its replicates and error bars.',
        },
      },
      {
        check: {
          ask: 'A lab tests a hormone on one dish of cells and one control dish, and sees a threefold rise. What is the biggest problem?',
          replies: ['The result is too large to believe', 'One dish each: with no replicates, chance cannot be ruled out', 'Hormones never change gene activity', 'A control dish should not be used'],
          right: 1,
          why: 'Cells and assays vary. With one dish each, you cannot tell a real change from noise. Repeating the experiment, often three or more times, gives a spread to compare the difference against.',
        },
      },
      {
        explain: {
          ask: 'In your own words: a friend says "Gene Y is turned on by factor X." Describe the experiment you would ask for, including a control.',
          look: ['control', 'measure', 'variable', 'repeat', 'compare'],
          model: 'Treat cells with factor X and leave others untreated as the negative control, and measure gene Y in both, for example with a reporter or by measuring its RNA. Repeat it several times and compare the difference with the spread.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class: how a cell moves things, hears, divides, and chooses what to read. You can read a methods paragraph now and ask whether it is fair.' },
    ],
    recap: [
      'Transcription factors bind DNA sites at promoters and enhancers to switch genes on or off.',
      'Open chromatin (acetylated histones) is read; methylated DNA and tightly packed chromatin are silent.',
      'MicroRNAs pair with messenger RNAs to block translation or mark them for destruction.',
      'A fair experiment changes one variable, has negative and positive controls, a measurable readout and replicates.',
    ],
    words: [
      { term: 'promoter', means: 'the DNA just before a gene where RNA polymerase starts' },
      { term: 'enhancer', means: 'a DNA site, sometimes far from its gene, that raises the gene’s activity' },
      { term: 'transcription factor', means: 'a protein that binds a DNA site to turn a gene on or off' },
      { term: 'histone acetylation', means: 'a chemical tag that loosens chromatin so that genes can be read' },
      { term: 'DNA methylation', means: 'a methyl group added to DNA that usually silences a gene' },
      { term: 'microRNA', means: 'a short RNA that pairs with a messenger RNA to turn it down' },
      { term: 'reporter gene', means: 'a gene, like lacZ, that is added to a promoter so that its activity can be measured' },
      { term: 'negative control', means: 'a sample handled the same but without the variable; shows what happens with no change' },
    ],
    homework: {
      deed: 'Find the controls in a real research abstract',
      how: 'Open PubMed and find a recent open-access paper on any cell biology topic that interests you. Read its abstract and, if you can, its methods. Write down: the question, the one variable changed, the control, and the readout. Then write one sentence: do you trust the conclusion, and why?',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bio301-5',
    title: 'Reading gels and blots by the numbers',
    minutes: 12,
    goals: [
      'Estimate a protein’s size by reading it against a ladder',
      'Normalize a Western blot band to its loading control',
      'Spot a blot whose numbers cannot be trusted',
    ],
    steps: [
      {
        say: 'Welcome to the second unit: practice. In unit one you learned what a Western blot shows. Today you read one by the numbers, as Priya does.',
        board: {
          title: 'BIO 301 · Lesson 5: Gels and blots',
          lines: [
            'Size: read the band against the ladder',
            'Loading control: was every lane loaded evenly?',
            'Normalize: target ÷ control, lane by lane',
            'Blots you cannot trust',
          ],
        },
      },
      { say: 'Priya runs a gel nearly every day. Her real job is turning a set of dark bands into a number that another scientist can trust.' },
      { say: 'Start with size. Detergent called SDS unfolds each protein and coats it with negative charge, so an electric current sorts the proteins by size alone.' },
      {
        say: 'Small proteins slip through the gel and travel far. Big ones lag near the top. Size is written in kilodaltons, kDa, and a ladder gives the scale.',
        board: {
          title: 'Reading the ladder',
          lines: [
            'The ladder: proteins of known size in one lane',
            'Top of the gel: large (250 kDa). Bottom: small',
            'Find the ladder bands just above and below yours',
            'Your band sits between them, so its size does too',
            'Check it against the size on the antibody’s datasheet',
          ],
        },
      },
      {
        check: {
          ask: 'The datasheet says the target runs near 42 kDa. A dark band sits a little above the 40 kDa marker, well below 55 kDa. Your conclusion?',
          replies: ['Consistent with the target, since 42 lies between 40 and 55', 'It cannot be the target, because it is not exactly 55', 'It must be a 70 kDa protein', 'The ladder is broken'],
          right: 0,
          why: 'A band between two markers is between their sizes, and 42 kDa fits just above the 40 marker. A band far from the datasheet size would be a warning.',
        },
      },
      { say: 'If a band sits far from the datasheet size, it may be another protein that the antibody also grabbed. Treat that as a warning, not a result.' },
      {
        say: 'You never load exactly the same amount in every lane. So you probe the blot again for a steady protein, like actin, and use it as a ruler.',
        board: {
          title: 'Loading controls',
          lines: [
            'Re-probe the blot for a steady “housekeeping” protein',
            'Examples: actin, GAPDH, tubulin',
            'Equal control bands mean equal loading',
            'Unequal? Correct by dividing by the control',
          ],
        },
      },
      { say: 'Imaging software measures each band’s intensity. ImageJ, free from the U.S. National Institutes of Health, is one. Then divide target by control.' },
      {
        say: 'The order matters. Divide first in every lane. Only then divide treated by untreated to get the fold change.',
        board: {
          title: 'From band to number',
          lines: [
            'Lane value = target ÷ loading control',
            'Fold change = treated lane ÷ untreated lane',
            'Example: 2.0 and 3.0 give 3.0 ÷ 2.0 = 1.5',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Priya’s blot',
          at: 1,
          intro: 'Come over to the gel box. Priya has a finished blot: untreated cells in one lane, cells given a drug in the other. Let’s read it together.',
          steps: [
            {
              do: 'Find the 42 kDa band',
              see: 'Both lanes show a dark band between the 55 and 40 kDa ladder markers. The treated lane’s band looks about three times darker.',
            },
            {
              do: 'Look at the actin strip below it',
              see: 'The actin band is darker in the treated lane too. The software reads actin as 1,000 untreated and 2,000 treated, and the target as 2,000 and 6,000.',
            },
            {
              do: 'Divide the target by actin in each lane',
              ask: 'By eye the treated band looks three times stronger. After dividing by actin, what is the real fold change?',
              replies: ['Still 3 times', 'About 1.5 times', 'About 6 times', 'No change at all'],
              right: 1,
              why: 'Untreated: 2,000 ÷ 1,000 = 2.0. Treated: 6,000 ÷ 2,000 = 3.0. Then 3.0 ÷ 2.0 = 1.5. Half of what you saw was extra protein loaded.',
            },
          ],
          record: 'In your own words: why do you divide by the loading control before comparing lanes?',
          after: 'That is how a blot becomes a number: size to identify the band, a control to correct the load, then compare lanes.',
        },
      },
      {
        solve: {
          title: 'Your turn: normalize a blot',
          prompt: 'Untreated lane: target 1,500, actin 3,000. Treated lane: target 4,500, actin 1,500. Divide target by actin in each lane, then treated by untreated. What is the fold change?',
          answer: 6,
          unit: 'fold',
          hints: [
            'Untreated lane: 1,500 ÷ 3,000. Treated lane: 4,500 ÷ 1,500.',
            'You should have 0.5 and 3.0. Now divide treated by untreated.',
          ],
          solution: 'Untreated: 1,500 ÷ 3,000 = 0.5. Treated: 4,500 ÷ 1,500 = 3.0. Fold change = 3.0 ÷ 0.5 = 6.',
          after: 'Six fold. Notice that the raw target bands differ only threefold; the treated lane was underloaded.',
        },
      },
      {
        say: 'Now the ways a blot lets you down. Learn these and you will catch most bad numbers before anyone else does.',
        board: {
          title: 'Blots you cannot trust',
          lines: [
            'A band burned solid black: it is saturated',
            'Control bands very different: lanes badly loaded',
            'Smears or many bands: antibody or sample problem',
            'Lanes from different blots: never compare them',
            'One blot only: repeat at least three times',
          ],
        },
      },
      { say: 'A saturated band is burned past the point where more protein gets darker. Its number is capped, so any ratio built on it is wrong.' },
      { say: 'And never compare bands from two different blots as if they were one. Exposure and antibody strength change from blot to blot.' },
      {
        check: {
          ask: 'A treated band is solid black with no shading. The untreated band is faint. You compute a ratio of 50. What should you do?',
          replies: ['Report 50 fold, because it is a strong result', 'Re-expose or load less so no band is saturated, then measure again', 'Delete the untreated lane', 'Switch to a different loading control'],
          right: 1,
          why: 'A saturated band cannot be measured. Shorter exposure or less protein brings the band into the range where darkness tracks amount.',
        },
      },
      {
        check: {
          ask: 'Which finding best shows a blot was loaded evenly?',
          replies: ['The target bands are equally dark', 'The loading-control bands are about equally dark across lanes', 'The ladder bands are bright', 'Every band sits at the same size'],
          right: 1,
          why: 'The control protein should not change, so equal control bands mean equal loading. Equal target bands would mean no effect, which is not what you are checking.',
        },
      },
      { note: { prompt: 'Write the three things you will check on any blot before you trust a number from it.', example: 'Band size matches the datasheet; loading control is even or corrected for; no band is burned black.' } },
      { pause: PAUSE },
      { say: 'Next time a blot appears in a news story or a paper, look for three things: size, control, saturation. That is how researchers read them.' },
    ],
    recap: [
      'A band’s size comes from where it sits between ladder bands; check it against the antibody’s datasheet.',
      'Divide each lane’s target by its loading control, then divide treated by untreated for the fold change.',
      'A saturated band, uneven controls or a blot done once cannot support a number.',
    ],
    words: [
      { term: 'ladder', means: 'a lane of proteins or DNA of known sizes, used as a ruler on a gel' },
      { term: 'kilodalton (kDa)', means: 'a unit of molecular mass used for proteins; 1 kDa is 1,000 daltons' },
      { term: 'loading control', means: 'a steady protein, like actin, probed on the same blot to check that lanes were loaded equally' },
      { term: 'normalize', means: 'to divide a measurement by a control so lanes can be compared fairly' },
      { term: 'fold change', means: 'treated value divided by untreated value' },
      { term: 'saturated band', means: 'a band so dark that it can no longer be measured' },
    ],
    homework: {
      deed: 'Normalize a blot with ImageJ and write down the fold change',
      how: '1. Download the free ImageJ (or the Fiji version) from imagej.net. 2. Find a Western blot figure in an open-access paper on PubMed Central that has a loading control and save the image. 3. Open it in ImageJ. If the bands are dark on a light background, invert the image first (Edit > Invert). Draw the same-size rectangle round the target band and the control band in two lanes, and press Analyze > Measure for each (or use Analyze > Gels > Plot Lanes). Treat a figure copied from a paper as a rough practice: its contrast may have been adjusted. 4. Divide target by control in each lane, then the two lanes. 5. Write the numbers and your fold change in a note, and say whether any band looks saturated.',
      link: 'https://imagej.net/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bio301-6',
    title: 'Dilutions and standard curves',
    minutes: 13,
    goals: [
      'Use C₁V₁ = C₂V₂ to work out how much stock to take',
      'Plan a serial dilution and find its total dilution',
      'Read an unknown concentration off a standard curve',
    ],
    steps: [
      {
        say: 'Welcome back. Every experiment starts with a solution at the right strength. Today is the arithmetic done before anyone picks up a pipette.',
        board: {
          title: 'BIO 301 · Lesson 6: Dilutions and curves',
          lines: [
            'C₁V₁ = C₂V₂: how much stock to take',
            'Serial dilutions: stepping down together',
            'Standard curve: known amounts read the unknown',
            'Beer’s law: more color, more absorbance',
          ],
        },
      },
      { say: 'Labs keep strong stock solutions and dilute them for use. A drug might sit in the freezer at 10 mM and go on cells at 10 µM, a thousand times weaker.' },
      {
        say: 'The rule is simple: adding water does not change how much stuff you have. Concentration times volume before equals concentration times volume after.',
        board: {
          title: 'The dilution rule',
          lines: [
            'C₁ × V₁ = C₂ × V₂',
            'C₁ = stock strength · V₁ = volume of stock to take',
            'C₂ = strength wanted · V₂ = final volume wanted',
            'Use the same units on both sides',
            'Take V₁, then add solvent up to V₂',
          ],
        },
      },
      { say: 'Say you want 50 mL at 1 mM from a 100 mM stock. V₁ = (1 × 50) ÷ 100 = 0.5 mL. Take 0.5 mL of stock and add medium to reach 50 mL.' },
      { say: 'Check it by sense: the stock is 100 times stronger than you want, so you should take about one hundredth of the final volume. It is.' },
      {
        solve: {
          title: 'How much stock?',
          prompt: 'You need 200 µL of a 20 µM drug solution, and your stock is 2 mM. How many µL of stock do you take? (Convert first: 2 mM = 2,000 µM.)',
          answer: 2,
          unit: 'µL',
          hints: [
            'C₁ = 2,000 µM, C₂ = 20 µM, V₂ = 200 µL. You want V₁.',
            'V₁ = (C₂ × V₂) ÷ C₁ = (20 × 200) ÷ 2,000.',
          ],
          solution: 'V₁ = (20 µM × 200 µL) ÷ 2,000 µM = 4,000 ÷ 2,000 = 2 µL of stock, then 198 µL of medium to reach 200 µL.',
          after: 'Two microliters is tiny. Tiny volumes carry the biggest percentage errors, so people dilute in steps.',
        },
      },
      {
        say: 'A serial dilution does exactly that. A tenfold step is one part sample into nine parts diluent. Repeat down a row and the steps multiply.',
        board: {
          title: 'Serial dilution',
          lines: [
            'Tenfold step: 100 µL sample into 900 µL diluent',
            'Mix well, then take 100 µL into the next 900 µL',
            'A fresh pipette tip every step',
            'Total dilution = multiply the steps',
            'Three tenfold steps: 1 in 1,000, not 1 in 30',
          ],
        },
      },
      {
        check: {
          ask: 'You dilute 1 in 10, then 1 in 10 again, then 1 in 5. What is the total dilution?',
          replies: ['1 in 25', '1 in 100', '1 in 500', '1 in 5,000'],
          right: 2,
          why: 'Steps multiply: 10 × 10 × 5 = 500. Adding them, 10 + 10 + 5 = 25, is the classic slip.',
        },
      },
      {
        check: {
          ask: 'A student wants a 1-in-10 dilution and mixes 100 µL of sample with 1,000 µL of buffer. What did they make?',
          replies: ['1 in 10', '1 in 11', '1 in 9', '1 in 100'],
          right: 1,
          why: 'One part sample in 1,100 µL total is 1 in 11. For 1 in 10, add 900 µL to 100 µL so the total is 1,000 µL.',
        },
      },
      { say: 'Mix every tube well before you take from it. An unmixed tube hands you the thin liquid from its top, and every later tube inherits the error.' },
      { say: 'Often you cannot count the molecule, but you can measure color. So you make known amounts, read each one’s color, and draw a standard curve.' },
      {
        say: 'Beer’s law says that in a limited range, absorbance rises in step with concentration. Double the colored stuff and you double the reading.',
        board: {
          title: 'A standard curve',
          lines: [
            'Make known concentrations: the standards',
            'Read each on the spectrometer, blank set to zero',
            'Plot absorbance (up) against concentration',
            'Read the unknown’s concentration off the line',
            'Trust only readings inside the standards’ range',
          ],
        },
      },
      { say: 'Zero comes from the blank, a tube with everything except the thing you measure. Without it, the dye and the plastic would be read as protein.' },
      {
        lab: {
          title: 'Reading a standard curve',
          at: 2,
          intro: 'Come over to the spectrometer. Priya’s protein assay turns blue as protein rises. Her standards are 0, 0.25, 0.5 and 1.0 mg/mL.',
          steps: [
            {
              do: 'Blank with the 0 mg/mL tube',
              see: 'The reading is zeroed. Every other tube is now measured against this one, which has the dye but no protein.',
            },
            {
              do: 'Read the three standards',
              see: 'The 0.25, 0.5 and 1.0 mg/mL tubes read 0.20, 0.40 and 0.80. Plotted, they fall on a straight line through zero: 0.8 absorbance per mg/mL.',
            },
            {
              do: 'Read the first unknown',
              ask: 'The unknown reads 0.60. What is its concentration?',
              replies: ['0.30 mg/mL', '0.75 mg/mL', '0.60 mg/mL'],
              right: 1,
              why: 'The line gives 0.8 absorbance per mg/mL, so 0.60 ÷ 0.80 = 0.75 mg/mL.',
            },
            {
              do: 'Read the second unknown',
              ask: 'It reads 1.70, far above the top standard’s 0.80. What now?',
              replies: ['Extend the line and report about 2.1 mg/mL', 'Dilute it, read it inside the range, and multiply back', 'Report 1.0 mg/mL, the top standard', 'Say it has no protein'],
              right: 1,
              why: 'Past the top standard the line may bend, so extending it is a guess. Dilute until the reading falls in range, then multiply by the dilution.',
            },
          ],
          record: 'In your own words: why must an unknown’s reading fall inside the range of your standards?',
          after: 'That is a standard curve at work. Every protein assay and many drug tests run on exactly this idea.',
        },
      },
      {
        solve: {
          title: 'An unknown, diluted',
          prompt: 'A sample is diluted 1 in 5 and reads 0.48 on the same curve (0.8 absorbance per mg/mL). What is the concentration of the original, undiluted sample?',
          answer: 3,
          unit: 'mg/mL',
          hints: [
            'First find the diluted sample: 0.48 ÷ 0.8.',
            'That is 0.6 mg/mL in the diluted tube. The original was five times stronger.',
          ],
          solution: 'Diluted tube: 0.48 ÷ 0.8 = 0.6 mg/mL. The original was diluted 1 in 5, so multiply by 5: 0.6 × 5 = 3.0 mg/mL.',
          after: 'Three mg/mL. Forgetting that last multiplication is the most common error in this whole job.',
        },
      },
      { say: 'Write the dilution factor next to every reading in your notebook. A number without its dilution is the commonest lost number in a lab.' },
      {
        explain: {
          ask: 'In your own words: how would you find the strength of an unknown colored solution using standards and a spectrometer?',
          look: ['standards', 'blank', 'curve', 'absorbance', 'range'],
          model: 'Make solutions of known concentration, blank the spectrometer, read each standard and plot absorbance against concentration. Read the unknown’s absorbance, find its concentration on the line, and dilute and repeat if it falls outside the standards.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice it until the arithmetic is automatic. At a real bench, you will do a dilution before you have had your coffee.' },
    ],
    recap: [
      'C₁V₁ = C₂V₂ tells you how much stock to take; fill with solvent up to the final volume.',
      'Serial dilution steps multiply, and one part sample plus nine parts diluent is a tenfold step.',
      'A standard curve turns absorbance into concentration, but only inside the standards’ range; dilute and multiply back outside it.',
    ],
    words: [
      { term: 'stock solution', means: 'a strong solution kept to be diluted for use' },
      { term: 'C₁V₁ = C₂V₂', means: 'the dilution rule: strength times volume stays the same when solvent is added' },
      { term: 'serial dilution', means: 'a row of dilutions, each made from the one before' },
      { term: 'standard curve', means: 'a line from known concentrations, used to read an unknown' },
      { term: 'absorbance', means: 'how much light a sample absorbs; it rises with concentration in a limited range' },
      { term: 'blank', means: 'a tube with everything but the thing being measured, used to set zero' },
    ],
    homework: {
      deed: 'Make a tenfold serial dilution of food coloring and photograph it',
      how: '1. Set out four clear cups on a white sheet of paper. 2. In cup 1, mix 1 teaspoon of food coloring into 9 teaspoons of water. Stir. 3. Take 1 teaspoon of cup 1 into cup 2 and add 9 teaspoons of water. Repeat for cups 3 and 4. 4. Write the dilution under each cup (1 in 10, 1 in 100, 1 in 1,000, 1 in 10,000) and photograph the row. 5. Write one sentence on the point where you can no longer see color, and what that tells you about the limits of reading a curve by eye.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bio301-7',
    title: 'Counting cells and growth curves',
    minutes: 13,
    goals: [
      'Work out cells per milliliter and viability from a grid count',
      'Name the phases of a growth curve',
      'Use a doubling time to predict how many cells there will be',
    ],
    steps: [
      {
        say: 'Today you count cells. Almost every cell experiment begins with the question: how many are in this flask, and how many are alive?',
        board: {
          title: 'BIO 301 · Lesson 7: Counting cells',
          lines: [
            'The grid count: cells per mL',
            'Trypan blue: live cells keep it out',
            'Viability: live ÷ total',
            'Growth curve and doubling time',
          ],
        },
      },
      { say: 'The classic tool is a hemocytometer, a thick glass slide with a fine grid etched into it. A drop of cells sits under a coverslip at a known depth.' },
      {
        say: 'Each large square of the grid is 1 mm by 1 mm by 0.1 mm deep. That is 0.0001 mL, so the arithmetic reduces to a handy factor of 10,000.',
        board: {
          title: 'Cells per mL',
          lines: [
            'One large square holds 0.0001 mL (10⁻⁴ mL)',
            'Count several large squares and take the mean',
            'Cells/mL = mean count × dilution factor × 10,000',
            'Mixed 1:1 with dye? The dilution factor is 2',
          ],
        },
      },
      { say: 'To tell live from dead, mix the cells with trypan blue. A cell with an intact membrane keeps the dye out. A dead cell lets it in and turns blue.' },
      {
        say: 'There is your unit one at work: the membrane is a wall that chooses. When it fails, the cell cannot hold back even a dye.',
        board: {
          title: 'Viability',
          lines: [
            'Clear cells: alive. Blue cells: dead',
            'Viability = live ÷ (live + dead) × 100',
            'Healthy culture: usually well above 90%',
            'Low viability: something is wrong with the cells',
          ],
        },
      },
      {
        lab: {
          title: 'Counting cells on a grid',
          at: 0,
          intro: 'Come over to the demonstration table. A scope is set on a hemocytometer. Priya mixed the cells 1:1 with trypan blue before loading.',
          steps: [
            {
              do: 'Look at the stained cells',
              see: 'Most cells are round, clear and bright. A few are a flat, dark blue. Only the blue ones took up the dye.',
            },
            {
              do: 'Count the four corner squares',
              see: 'Clear cells in the four squares: 42, 48, 46 and 44. Blue cells across all four: 5. The mean clear count per square is 45.',
            },
            {
              do: 'Work out the concentration',
              ask: 'The mean is 45 per square, and the dye made the dilution factor 2. How many live cells per mL?',
              replies: ['45,000', '900,000', '90,000', '450,000'],
              right: 1,
              why: '45 × 2 × 10,000 = 900,000 cells per mL, or 9 × 10⁵.',
            },
            {
              do: 'Ask why only dead cells turn blue',
              ask: 'Why does the dead cell take up the dye?',
              replies: ['Its membrane is damaged, so the dye gets in', 'Live cells pump the dye out with the sodium pump', 'The dye sticks to the nucleus of dead cells only'],
              right: 0,
              why: 'A healthy membrane never lets the large dye molecule in. Damage lets it through, so blue means a failed membrane.',
            },
          ],
          record: 'In your own words: what are the two numbers you get from a trypan blue count?',
          after: 'Concentration and viability: how many, and how healthy. Every experiment starts with those two.',
        },
      },
      {
        solve: {
          title: 'Cells per milliliter',
          prompt: 'A mean of 60 cells per large square was counted after the culture had been diluted 1 in 10 before loading. How many cells per mL were in the original culture?',
          answer: 6000000,
          unit: 'cells/mL',
          hints: [
            'Cells/mL = mean count × dilution factor × 10,000.',
            'The dilution factor is 10: 60 × 10 × 10,000.',
          ],
          solution: '60 × 10 × 10,000 = 6,000,000 cells per mL, or 6 × 10⁶.',
          after: 'Six million per mL. A flask with 10 mL would hold sixty million cells.',
        },
      },
      {
        check: {
          ask: 'A count shows 180 clear cells and 20 blue cells. What is the viability?',
          replies: ['10%', '80%', '90%', '95%'],
          right: 2,
          why: 'Live ÷ total is 180 ÷ 200 = 0.90, or 90%. The 10% is the dead share, not the viability.',
        },
      },
      { say: 'Counting has traps. Count a cell touching the top and left edges of a square but not the bottom and right ones, so none is counted twice.' },
      { say: 'Over about a hundred cells a square, they overlap and the count drifts low. Dilute and count again. Under thirty or so, the count is noisy.' },
      { say: 'Record the count, the dilution and the date every time. A culture’s numbers over a week tell you more than any single day.' },
      {
        say: 'Now watch a culture grow. Cells in fresh medium do not grow at the same rate for ever. They pass through phases.',
        board: {
          title: 'The growth curve',
          lines: [
            'Lag: cells adjust, little change',
            'Log: steady doubling, the straight part on a log scale',
            'Stationary: growth slows as food runs out',
            'Death: the culture crashes',
          ],
        },
      },
      {
        say: 'In the log phase each cell divides on a regular schedule. The time for the number to double is the doubling time, Td.',
        board: {
          title: 'Doubling time',
          lines: [
            'N = N₀ × 2^(t ÷ Td)',
            'N₀ = starting cells · t = time elapsed',
            'Td = 20 hours: 60 hours is 3 doublings',
            'Each doubling multiplies the count by 2',
            'Only valid in the log phase',
          ],
        },
      },
      {
        solve: {
          title: 'Predict the growth',
          prompt: 'Cells double every 20 hours. You seed 200,000 cells. How many are there after 60 hours of steady log-phase growth?',
          answer: 1600000,
          unit: 'cells',
          hints: [
            'How many doublings fit in 60 hours at one per 20 hours?',
            'Three doublings multiply by 2 × 2 × 2 = 8. Then 200,000 × 8.',
          ],
          solution: '60 ÷ 20 = 3 doublings. 2³ = 8. 200,000 × 8 = 1,600,000 cells.',
          after: 'A real culture would flatten before it got far past this. Doubling cannot go on for ever in a dish.',
        },
      },
      {
        check: {
          ask: 'A culture was doubling steadily, and now its curve flattens as the medium runs low. Which phase is it entering?',
          replies: ['Lag', 'Log', 'Stationary', 'Doubling'],
          right: 2,
          why: 'The stationary phase is where growth slows and levels off, often because nutrients run out or waste builds up. Cells are still alive but not increasing.',
        },
      },
      { say: 'Do experiments on cells in the log phase unless the stationary phase is the point. Crowded, hungry cells behave differently from healthy ones.' },
      { note: { prompt: 'Write the formula for cells per mL from a grid count, and say what each part is.', example: 'Cells/mL = mean count per large square × dilution factor × 10,000, because one square holds 0.0001 mL.' } },
      { pause: PAUSE },
      { say: 'Count carefully, report both numbers, and say when your culture was in log phase. That habit alone puts you ahead of many beginners.' },
    ],
    recap: [
      'Cells per mL = mean count per large square × dilution factor × 10,000.',
      'Trypan blue enters only cells with failed membranes, so viability is live ÷ total.',
      'Cultures pass through lag, log, stationary and death; N = N₀ × 2^(t ÷ Td) holds in the log phase only.',
    ],
    words: [
      { term: 'hemocytometer', means: 'a slide with an etched grid and a known depth, used to count cells' },
      { term: 'trypan blue', means: 'a dye that enters dead cells but is kept out by live ones' },
      { term: 'viability', means: 'the share of cells that are alive' },
      { term: 'dilution factor', means: 'how many times the sample was diluted before counting' },
      { term: 'doubling time', means: 'the time it takes a growing population to double' },
      { term: 'log phase', means: 'the stage of steady, exponential growth' },
    ],
    homework: {
      deed: 'Grow a yeast culture in a jar and plot a rough growth curve',
      how: '1. Mix 1/4 teaspoon of baker’s yeast and 1 teaspoon of sugar into 1/2 cup of warm tap water (comfortably warm on your wrist, never hot) in a tall clear glass. 2. Stand a ruler against it and mark the foam’s height. 3. Every 5 minutes for 40 minutes, write down the time and the foam’s height in mm. 4. Plot height against time on paper or a spreadsheet. 5. Label the part that looks like lag, the part that rises steeply, and any leveling off. Remember that foam is only a rough stand-in for cell number.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bio301-8',
    title: 'Replicates, spread and fair comparisons',
    minutes: 13,
    goals: [
      'Work out a mean and a standard deviation from replicates',
      'Tell a technical replicate from a biological one',
      'Say what a p-value does and does not tell you',
    ],
    steps: [
      {
        say: 'Last lesson’s counts were a single number. This lesson is about the honest question: if you did it again, would you get the same number?',
        board: {
          title: 'BIO 301 · Lesson 8: Replicates and spread',
          lines: [
            'Mean and standard deviation',
            'Technical and biological replicates',
            'Is the difference bigger than the spread?',
            'What a p-value says',
          ],
        },
      },
      { say: 'Measure the same thing three times and you rarely get three equal numbers. Hands, pipettes and cells all wobble. That wobble is variation.' },
      { say: 'That is why one measurement is a hint, not a fact. Three replicates is a bare minimum, and more is better when the wobble is large.' },
      {
        say: 'The mean is the average. The standard deviation, SD, says how far a typical value lies from the mean. A small SD means tight, repeatable numbers.',
        board: {
          title: 'Mean and standard deviation',
          lines: [
            'Mean = sum ÷ n',
            'Find each value’s distance from the mean',
            'Square them, add them, divide by (n − 1)',
            'SD = the square root of that',
            'Spreadsheet: AVERAGE() and STDEV.S()',
          ],
        },
      },
      {
        solve: {
          title: 'Standard deviation by hand',
          prompt: 'Three replicate readings are 8, 10 and 12. The mean is 10. Compute the sample standard deviation, using n − 1 in the divide step.',
          answer: 2,
          hints: [
            'Distances from 10 are −2, 0 and +2. Square them: 4, 0, 4.',
            'The squares add to 8. Divide by n − 1 = 2, then take the square root.',
          ],
          solution: 'Distances from the mean: −2, 0, +2. Squares: 4, 0, 4, sum 8. Divide by n − 1 = 2 to get 4. Square root: SD = 2.',
          after: 'SD of 2 on a mean of 10. That says what the wobble is, which the mean alone never will.',
        },
      },
      { say: 'Note the n − 1 in the divide step. A sample’s own mean is used to find its spread, so dividing by n would make the spread look too small.' },
      {
        say: 'Now the key question. Two groups have different means: is the gap real, or wobble? Compare the gap with the spread inside each group.',
        board: {
          title: 'Gap versus spread',
          lines: [
            'Big gap, small spread: the groups probably differ',
            'Small gap, big spread: you cannot tell',
            'Show spread as error bars, and say what they are',
            'More replicates make the answer clearer',
          ],
        },
      },
      {
        lab: {
          title: 'Reading replicate tubes',
          at: 2,
          intro: 'Come over to the spectrometer. Priya read three replicate tubes of control and treated cells in two different experiments. Let’s compare them.',
          steps: [
            {
              do: 'Read experiment A',
              see: 'Control: 0.10, 0.12, 0.14. Treated: 0.90, 1.00, 1.10. Every treated reading is far above every control reading.',
            },
            {
              do: 'Read experiment B',
              see: 'Control: 0.30, 0.50, 0.70. Treated: 0.45, 0.65, 0.85. The treated mean is 0.65 against 0.50, but the readings overlap.',
            },
            {
              do: 'Judge experiment B',
              ask: 'In experiment B the means differ by 0.15, but the spread inside each group is about 0.2. What can you say?',
              replies: ['The treatment clearly worked', 'The difference is smaller than the spread, so you cannot tell yet', 'The treatment clearly failed', 'Experiment B is wrong and must be thrown out'],
              right: 1,
              why: 'A gap smaller than the wobble inside each group is not convincing. More replicates, or a cleaner assay, might show it either way. It is not proof of failure either.',
            },
          ],
          record: 'In your own words: what made experiment A convincing and experiment B not?',
          after: 'Same idea, two outcomes. The size of the gap only matters next to the size of the spread.',
        },
      },
      {
        solve: {
          title: 'Fold change of means',
          prompt: 'Control replicates read 0.20, 0.25 and 0.30. Treated replicates read 0.60, 0.75 and 0.90. Divide the treated mean by the control mean. What is the fold change?',
          answer: 3,
          unit: 'fold',
          hints: [
            'Mean of each group first. Control: (0.20 + 0.25 + 0.30) ÷ 3.',
            'Control mean is 0.25 and treated mean is 0.75. Now divide.',
          ],
          solution: 'Control mean: 0.75 ÷ 3 = 0.25. Treated mean: 2.25 ÷ 3 = 0.75. Fold change = 0.75 ÷ 0.25 = 3.',
          after: 'Threefold, with replicates behind it. That is a figure you can put in a report.',
        },
      },
      { say: 'Error bars come in two kinds, SD and SEM. SEM, the standard error, is smaller and shrinks as n grows, so a figure must say which it shows.' },
      { say: 'Now a trap. A replicate is only worth the name if it is independent in the way that matters to your question.' },
      {
        say: 'Three wells from one flask are technical replicates: they check your pipetting. Three separate experiments are biological: they check the biology.',
        board: {
          title: 'Two kinds of replicate',
          lines: [
            'Technical: the same sample measured again',
            'Biological: independent cultures, different days',
            'Technical replicates test your hands',
            'Biological replicates test the finding',
            'Report n as the number of biological replicates',
          ],
        },
      },
      {
        check: {
          ask: 'A student splits one flask of cells into three wells and reports “n = 3”. What is the problem?',
          replies: ['None; three wells is three replicates', 'These are technical replicates of one culture, so n is really 1', 'Wells cannot be replicates', 'She should have used more flasks of the same day only'],
          right: 1,
          why: 'All three wells share one flask and one day, so any flask-specific quirk affects all three. Independent experiments on separate days are what count as n.',
        },
      },
      { say: 'A statistical test turns this idea into a number called a p-value. It answers a narrow question, and it is often misread.' },
      {
        check: {
          ask: 'A study reports p = 0.03 for a drug’s effect. What does that mean?',
          replies: ['There is a 97% chance the drug works', 'If the drug did nothing, a gap this big would appear about 3 times in 100 by chance', 'The effect is large', 'The result is proven'],
          right: 1,
          why: 'A p-value is the chance of results at least this extreme if there were really no effect. It does not say how big or important the effect is, and it does not prove anything.',
        },
      },
      {
        say: 'Two cautions. Test twenty things and about one passes p = 0.05 by chance, so say how many you tried. And check the size of the effect, not only p.',
        board: {
          title: 'Report it honestly',
          lines: [
            'State n and what the error bars show (SD or SEM)',
            'Give the size of the effect, not only p',
            'Say how many things you tested',
            'A surprising result: repeat it first',
          ],
        },
      },
      { note: { prompt: 'Write the difference between a technical and a biological replicate, and which one counts as n.', example: 'Technical replicates repeat one sample, so they check pipetting. Biological replicates are separate cultures or days, and they are what counts as n.' } },
      { pause: PAUSE },
      { say: 'Everything in the next unit leans on this. When a lab reports a number, ask first: how many times, and how much did it wobble?' },
    ],
    recap: [
      'The mean says where the numbers sit, and the standard deviation says how much they wobble.',
      'A difference is convincing only if the gap between means is large next to the spread inside each group.',
      'Biological replicates are what count as n; a p-value is the chance of results this extreme if nothing is going on, not proof.',
    ],
    words: [
      { term: 'mean', means: 'the average: the sum divided by how many values there are' },
      { term: 'standard deviation (SD)', means: 'a measure of how far typical values lie from the mean' },
      { term: 'technical replicate', means: 'the same sample measured again, which checks the method' },
      { term: 'biological replicate', means: 'an independent culture or experiment, which checks the finding' },
      { term: 'error bar', means: 'a line on a graph showing the spread or uncertainty of a mean' },
      { term: 'p-value', means: 'the chance of a result this extreme if there were really no effect' },
    ],
    homework: {
      deed: 'Run a ruler-drop reaction test with replicates and graph the spread',
      how: '1. Ask a friend or family member to hold a 30 cm ruler vertically while you hold your thumb and finger open at the bottom. 2. They drop it without warning, and you catch it. Read how many cm it fell. Do this 10 times and write down each number. 3. Repeat 10 more times after you spend a minute reading something on your phone. 4. In a spreadsheet, use AVERAGE and STDEV.S for each set and make a bar chart with the SD as error bars. 5. Write two sentences: is the gap bigger than the spread, and what would you change to be more sure?',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bio301-9',
    title: 'The lab notebook, safety and good records',
    minutes: 13,
    goals: [
      'Write a notebook entry that someone else could repeat',
      'Find what you need on a safety data sheet',
      'Correct a mistake in a record the honest way',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the job. Picture your first day as a lab technician. Before you touch a cell, someone hands you a notebook and a safety sheet.',
        board: {
          title: 'BIO 301 · Lesson 9: Notebook and safety',
          lines: [
            'The lab notebook: what goes in it',
            'Safety data sheets and protective gear',
            'Corrections: never hide a mistake',
            'Handling waste and cleaning up',
          ],
        },
      },
      { say: 'Your supervisor says, “Thaw a vial of cells, set up a flask, and write it all down.” The writing down is half the job, and the half people remember.' },
      {
        say: 'A lab notebook is a legal and scientific record. If a result is ever questioned, the notebook is what proves it happened the way you said.',
        board: {
          title: 'What an entry holds',
          lines: [
            'Date, your name, and a title or purpose',
            'Materials with lot numbers and expiry dates',
            'Steps as you did them, not as planned',
            'Deviations from the protocol, plainly stated',
            'Raw data, then your conclusion',
          ],
        },
      },
      { say: 'Notice “as you did them.” A protocol says what should happen. The notebook says what did. If the two differ, write the difference down.' },
      { say: 'Write in permanent ink on bound pages, or type into the system as you work. Pencil and loose scraps can be erased or lost, so they are not a record.' },
      { say: 'Many labs use an electronic lab notebook, an ELN, but the rules are the same: dated, signed or logged by you, and nothing deleted or rewritten later.' },
      {
        say: 'Now safety. Every chemical has a safety data sheet, an SDS, from its maker. It has sixteen sections, and you learn where to look.',
        board: {
          title: 'Where to look on an SDS',
          lines: [
            'Section 2: hazards of the chemical',
            'Section 4: first aid',
            'Section 7: handling and storage',
            'Section 8: protective equipment and exposure limits',
            'Section 13: disposal',
          ],
        },
      },
      {
        lab: {
          title: 'Setting up a safe day’s work',
          at: 0,
          intro: 'Come over to the demonstration table. Today’s job needs a stain and a flask of human cells. We will read the sheet and set up properly.',
          steps: [
            {
              do: 'Open the stain’s safety data sheet',
              ask: 'Which section tells you which gloves and eye protection to wear?',
              replies: ['Section 2', 'Section 8', 'Section 14'],
              right: 1,
              why: 'Section 8 covers exposure controls and personal protection. Section 2 lists the hazards, and Section 14 covers transport.',
            },
            {
              do: 'Put on your protective gear',
              see: 'Lab coat first, then eye protection, then gloves pulled up over the coat’s cuffs. Closed shoes, no open sandals, hair tied back.',
            },
            {
              do: 'Record what you actually pipetted',
              ask: 'The protocol says 4 mL, but you added 5 mL. What goes in the notebook?',
              replies: ['4 mL, as planned', '5 mL, noted as a deviation', 'Nothing; one mL is too small to matter', 'Tear the page out and start over'],
              right: 1,
              why: 'The record must say what happened. Writing 4 mL would be false, and removing a page hides evidence. Note 5 mL and why.',
            },
            {
              do: 'Correct a wrong number',
              ask: 'You wrote 0.50 but the true value was 0.05. How do you fix it?',
              replies: ['Scratch it out and write over it', 'Strike through with one line, write the right value, initial and date', 'Cover it with white-out', 'Leave it and say nothing'],
              right: 1,
              why: 'One line leaves the original readable, which shows nothing was hidden. Initials and a date say who changed it and when.',
            },
          ],
          record: 'In your own words: why is a corrected entry with one line through it better than a clean page?',
          after: 'A clean-looking page is not the goal. An honest, readable one is.',
        },
      },
      { say: 'Human cells and blood-derived samples are usually handled at biosafety level 2, in a safety cabinet, because they may carry unseen germs.' },
      { say: 'Your institution’s biosafety committee decides the level for each project. You follow its rules, even when you think they are fussy.' },
      { say: 'Safety rules can seem fussy. Most were written after real accidents, and they protect you, your coworkers and the cells.' },
      {
        solve: {
          title: 'Making a disinfectant',
          prompt: 'The lab’s rule is a fresh 10% (by volume) bleach solution for wiping the bench. How many mL of bleach do you measure to make 500 mL?',
          answer: 50,
          unit: 'mL',
          hints: [
            '10% by volume means 10 mL of bleach in every 100 mL of the final solution.',
            'For 500 mL, take 10% of 500.',
          ],
          solution: '10% of 500 mL = 0.10 × 500 = 50 mL of bleach, then water up to 500 mL. Make it fresh and never mix bleach with ammonia or acids.',
          after: 'Fifty mL. Bleach loses strength as it sits, which is why labs make it fresh, and the warning about mixing is not decoration.',
        },
      },
      {
        say: 'Waste has rules too. Sharps go in a rigid sharps container. Liquid cell waste is disinfected, often with bleach. Chemicals go in a labeled container.',
        board: {
          title: 'Waste and clean-up',
          lines: [
            'Sharps: rigid container, never recapped by hand',
            'Cell waste: disinfect before it leaves the bench',
            'Chemicals: labeled waste container, never the sink',
            'Wipe the bench before and after you work',
            'Wash your hands when you take gloves off',
          ],
        },
      },
      {
        check: {
          ask: 'You notice you wrote the wrong date at the top of yesterday’s page. What is the right move?',
          replies: ['Tear out the page and rewrite it', 'Leave it; nobody will notice', 'Strike it with one line, write the right date, initial and date the change', 'Cover it with correction fluid'],
          right: 2,
          why: 'A single readable line, the right value, your initials and today’s date show what changed and who changed it. Hiding or removing the original looks like falsifying data.',
        },
      },
      {
        check: {
          ask: 'A new student says “I’ll write the notebook tonight from memory.” What is the main risk?',
          replies: ['Memory fades, and details like lot numbers and small changes get lost', 'Nothing; memory is as good as notes', 'The notebook will be too neat', 'The experiment will take longer'],
          right: 0,
          why: 'Details are forgotten within hours. A record written as you work is more complete and more believable than one reconstructed later.',
        },
      },
      { note: { prompt: 'List what you would put in an entry for thawing a vial of cells, including one deviation.', example: 'Date, my name, purpose, cell line and passage number, vial lot, medium lot and expiry, steps as done, the deviation, and the cells’ appearance.' } },
      { pause: PAUSE },
      { say: 'Good records and safe habits are not extras. In a real lab they are how you are trusted with the next, harder job.' },
    ],
    recap: [
      'A notebook entry records what you did, not what the protocol said, with dates, lot numbers, deviations and raw data.',
      'On a safety data sheet look for hazards (Section 2), protective equipment (Section 8) and disposal (Section 13).',
      'Correct a mistake with one line, the right value, your initials and the date; never hide or remove a record.',
    ],
    words: [
      { term: 'lab notebook', means: 'the dated, permanent record of what was done and found at the bench' },
      { term: 'deviation', means: 'a step done differently from the written protocol' },
      { term: 'safety data sheet (SDS)', means: 'a maker’s sixteen-section sheet on a chemical’s hazards and safe handling' },
      { term: 'PPE', means: 'personal protective equipment: coat, eye protection, gloves' },
      { term: 'biosafety level', means: 'a rating of the precautions needed for working with a given material' },
      { term: 'sharps', means: 'needles and anything else that can cut or pierce the skin' },
    ],
    homework: {
      deed: 'Write a lab-notebook entry for a simple kitchen experiment',
      how: '1. Choose something safe and simple, such as timing how long a sugar cube takes to dissolve in warm versus cold water. 2. On paper or in a document, write the date, your name and the purpose. 3. List the materials with amounts (and brand names, in place of lot numbers). 4. Write the steps as you really did them, noting one deviation. 5. Record the raw numbers. 6. Make one deliberate error in a number and correct it by striking through with one line, then initial and date it. Keep the page to show.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bio301-10',
    title: 'Reading a paper for your manager',
    minutes: 13,
    goals: [
      'Read a research paper in a fast, useful order',
      'Tell a peer-reviewed paper from a preprint',
      'Write a short email that says what a paper does and does not show',
    ],
    steps: [
      {
        say: 'A case: your manager forwards a paper and writes, “A company says compound R slows tumor-cell growth. Worth ordering? Ten minutes, please.”',
        board: {
          title: 'BIO 301 · Lesson 10: Reading a paper',
          lines: [
            'Reading order: abstract, figures, methods',
            'Preprint or peer reviewed?',
            'Questions to ask of any figure',
            'The email back: claim, evidence, doubts, advice',
          ],
        },
      },
      { say: 'You are not being asked whether the compound is magic. You are being asked what the evidence supports, which is a smaller, more useful question.' },
      { say: 'Nobody reads a paper top to bottom the first time. People who read papers all day use an order that gets them the answer fast.' },
      {
        say: 'Read the title and abstract, then go straight to the figures and their legends. The figures are the evidence. The rest is the story told about it.',
        board: {
          title: 'A fast reading order',
          lines: [
            '1. Title and abstract: what is the claim?',
            '2. Figures and legends: what was measured?',
            '3. Methods: how, how many, which controls?',
            '4. Discussion: what do the authors admit?',
            '5. References and funding: any conflict?',
          ],
        },
      },
      { say: 'First check where it was published. Journals send papers to outside experts, called peer review. It does not guarantee truth, but it is a filter.' },
      { say: 'A preprint, on a server like bioRxiv, has not been peer reviewed. Preprints can be excellent, but they are drafts, and you say so when you cite one.' },
      { say: 'Check for a retraction too. PubMed marks retracted papers, and the Retraction Watch database lists them. Do not trust a retracted paper’s claim.' },
      {
        check: {
          ask: 'A paper you found is on bioRxiv and has no journal name. What do you tell your manager?',
          replies: ['It is a preprint, not yet peer reviewed, so treat it as a draft', 'It is false, since it was not in a journal', 'It is certainly correct, since the authors posted it', 'Preprints can never be cited'],
          right: 0,
          why: 'A preprint is public but unreviewed. Say so, and weigh it accordingly. It may later be published, changed, or withdrawn.',
        },
      },
      {
        say: 'Now interrogate a figure. You have met every one of these questions in this class: what was measured, against what control, and how many times?',
        board: {
          title: 'Ask of every figure',
          lines: [
            'What exactly was measured (the readout)?',
            'Compared with what (the control)?',
            'How many independent experiments (n)?',
            'What do the error bars show?',
            'Is the effect big, or just significant?',
          ],
        },
      },
      { say: 'Say the paper reports treated cells growing 40 percent less than controls. The legend says one experiment, three wells, no positive control.' },
      { say: 'That is a hint, not proof. One experiment cannot show the result repeats, and with no positive control, you do not know the assay can see a real drug.' },
      {
        say: 'Look at who paid, too. These authors work for the company selling compound R. That is a conflict of interest, so you mention it.',
        board: {
          title: 'The email back',
          lines: [
            'Claim in one sentence',
            'What the evidence is, and how strong',
            'Doubts: n, controls, who paid',
            'Your recommendation, and what would settle it',
          ],
        },
      },
      {
        check: {
          ask: 'A figure’s legend says “n = 3 wells, one experiment.” What is the fairest description?',
          replies: ['Three independent experiments', 'One experiment with three technical replicates', 'Proof the effect is real', 'Too small to be a figure'],
          right: 1,
          why: 'Three wells in one experiment are technical replicates. They show pipetting was consistent, not that the finding repeats.',
        },
      },
      {
        check: {
          ask: 'The Discussion section is where authors',
          replies: ['Present their raw data', 'List the equipment', 'Interpret results and often admit limits', 'Show the full protocol'],
          right: 2,
          why: 'The Discussion interprets the results and good authors name their limits. Raw data are in the figures, and the protocol is in Methods.',
        },
      },
      { note: { prompt: 'Write the three questions you will ask of every figure in a paper.', example: 'What was measured, compared with what control, and how many independent experiments?' } },
      {
        code: {
          title: 'Write the email to your manager',
          kind: 'write',
          prompt: 'Write to your manager in 70 to 150 words about the fictional paper on compound R: one experiment, three wells, no positive control, authors employed by the seller, a 40 percent drop in growth. Say what it shows, what it does not, and your recommendation.',
          starter: 'The paper looks great, so we should buy it.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Names the one-experiment limit', uses: 'one experiment|single experiment|replicat|n\\s*=', flags: 'i' },
            { name: 'Mentions a control', uses: 'control', flags: 'i' },
            { name: 'Mentions who paid or a conflict', uses: 'conflict|employ|funded|company', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|propose', flags: 'i' },
            { name: 'Does not say “proves”', lacks: '\\bproves?\\b|\\bproven\\b', flags: 'i' },
          ],
          hints: [
            'Open with the claim in one sentence, in your own words.',
            'Then list the doubts: one experiment, no positive control, authors who work for the seller.',
            'End with what you recommend, such as a small test of your own with proper controls.',
          ],
          solution: 'Hi, the paper claims that compound R cuts tumor-cell growth by about 40 percent. The evidence is one experiment with three wells, so it shows the pipetting was consistent but not that the result repeats. There is also no positive control, so we cannot tell whether the assay would pick up a real drug. The authors work for the company that sells R, which is a conflict of interest worth noting. I would not order it yet. I recommend a small test of our own, with a positive control and at least three independent experiments, before we spend money.',
          review: 'Look for: the claim in plain words, the specific limits (n, control, conflict), no overclaiming, and a clear next step.',
          after: 'That is a good email. It is short, honest, and tells your manager what to do next.',
        },
      },
      { pause: PAUSE },
      { say: 'Reading papers critically is a skill you will use for the rest of your life, in a lab or in a doctor’s waiting room with a news story in your hand.' },
    ],
    recap: [
      'Read in this order: abstract, figures and legends, methods, then discussion; check funding and retractions.',
      'A peer-reviewed paper has passed outside experts; a preprint has not; say which one you are citing.',
      'Ask of every figure: what was measured, against what control, how many independent experiments, and what do the error bars show.',
    ],
    words: [
      { term: 'peer review', means: 'checking of a paper by outside experts before a journal prints it' },
      { term: 'preprint', means: 'a paper shared publicly before peer review' },
      { term: 'figure legend', means: 'the text under a figure that says what was done and how many times' },
      { term: 'retraction', means: 'a journal’s notice that a published paper should not be relied on' },
      { term: 'conflict of interest', means: 'a link, such as employment or funding, that could bias a report' },
      { term: 'positive control', means: 'a sample known to give a response, showing that the assay can see one' },
    ],
    homework: {
      deed: 'Read one open-access paper in the fast order and email a friend a summary',
      how: '1. Search PubMed, tick “Free full text,” and pick a paper on a cell biology topic that interests you. 2. Read the abstract, then only the figures and legends, then the methods. 3. Write down the claim, the readout, the control, n, and what the error bars show. 4. Write a five-sentence email to a friend that says what it shows and what it does not. 5. Send it, and keep the sent message.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bio301-11',
    title: 'Running a plate assay: controls and quality checks',
    minutes: 14,
    goals: [
      'Say what each control on an assay plate is for',
      'Judge whether a plate run is acceptable',
      'Write a short handoff note about a run',
    ],
    steps: [
      {
        say: 'Here is a case. A vaccine-research lab asks you to run an ELISA on a plate of mouse blood samples and tell them which samples have antibody.',
        board: {
          title: 'BIO 301 · Lesson 11: Plate assays',
          lines: [
            'ELISA: color that tracks how much is there',
            'Blank, negative, positive: each answers a question',
            'Duplicates and their spread',
            'Accept or repeat the run',
          ],
        },
      },
      {
        say: 'ELISA stands for enzyme-linked immunosorbent assay. Wells are coated with the target. Antibody in a sample sticks, and an enzyme makes color.',
        board: {
          title: 'How an ELISA works',
          lines: [
            'Well coated with the antigen (the target)',
            'Sample added: matching antibody sticks',
            'Enzyme-linked second antibody binds the first',
            'Substrate added: the enzyme makes color',
            'Reader measures absorbance (often at 450 nm)',
          ],
        },
      },
      { say: 'More antibody means more enzyme in the well and a deeper color. The plate reader is a spectrometer that reads 96 wells in a minute or two.' },
      {
        say: 'A plate is only as good as its controls. Every control answers a different question, and a good technician can say which question each one answers.',
        board: {
          title: 'The controls on a plate',
          lines: [
            'Blank: no sample. Reads the background',
            'Negative control: sample known to have none',
            'Positive control: sample known to have it',
            'Standards: known amounts for a curve',
            'Duplicates: each sample in two wells',
          ],
        },
      },
      { say: 'Why duplicates? Pipettes slip. If two wells of the same sample disagree badly, one went wrong, and you do not know which.' },
      { say: 'The yardstick is the coefficient of variation, CV: the SD divided by the mean, as a percent. Many labs repeat duplicates above 15 to 20 percent.' },
      {
        lab: {
          title: 'Reading a finished plate',
          at: 2,
          intro: 'Come over to the spectrometer. The plate has just been read. We check the controls and two samples before anyone reports a number.',
          steps: [
            {
              do: 'Read the blank and the negative control',
              see: 'Blank wells read 0.05. The negative control wells read 0.05, 0.07 and 0.09. All are low, as they should be for something with no antibody.',
            },
            {
              do: 'Read the positive control',
              see: 'The positive control wells read 1.50 and 1.70, inside the lab’s acceptable range of 1.2 to 2.0.',
            },
            {
              do: 'Read sample A',
              see: 'Sample A’s duplicate wells read 0.62 and 0.66. The two are close, with a CV of about 4 percent.',
            },
            {
              do: 'Read sample B',
              ask: 'Sample B’s duplicates read 0.20 and 0.50. What does the lab do?',
              replies: ['Average them and report 0.35', 'Flag it and repeat that sample', 'Report only 0.50, the higher well', 'Report only 0.20, the lower well'],
              right: 1,
              why: 'The two wells differ by more than a factor of two, a CV above 60 percent. One is probably wrong. Averaging hides that, and picking one is cherry-picking.',
            },
          ],
          record: 'In your own words: what did the blank, negative and positive controls each tell you about this plate?',
          after: 'The controls say the plate is trustworthy. Only then do the samples’ numbers mean something.',
        },
      },
      {
        say: 'Labs set a cutoff to call a sample positive. A common rule is the mean of the negative controls plus three standard deviations.',
        board: {
          title: 'A common cutoff',
          lines: [
            'Cutoff = mean of negatives + 3 × SD',
            'Above the cutoff: positive',
            'Below the cutoff: negative',
            'Near the cutoff: repeat it',
          ],
        },
      },
      {
        solve: {
          title: 'Set the cutoff',
          prompt: 'The negative control wells read 0.05, 0.07 and 0.09. The mean is 0.07 and the sample standard deviation is 0.02. What is the cutoff (mean + 3 × SD)?',
          answer: 0.13,
          tolerance: 0.001,
          hints: [
            'Three standard deviations is 3 × 0.02.',
            'Add that to the mean: 0.07 + 0.06.',
          ],
          solution: '3 × SD = 3 × 0.02 = 0.06. Cutoff = 0.07 + 0.06 = 0.13. Samples reading above 0.13 are called positive.',
          after: 'So sample A, reading about 0.64, is clearly positive. A sample at 0.14 would be close enough to repeat.',
        },
      },
      {
        say: 'Now ethics. Samples from people need informed consent and review by an institutional review board, an IRB. Animal work needs a committee’s approval.',
      },
      { say: 'A research assay is not a medical test. U.S. clinical labs follow strict rules for patient tests, and a research result is never a diagnosis.' },
      {
        check: {
          ask: 'The positive control reads 0.40, far below its accepted range of 1.2 to 2.0. The samples look fine. What should you do?',
          replies: ['Report the samples; the controls do not matter if samples look fine', 'Reject the run and find out why the positive control failed', 'Raise the cutoff to match', 'Delete the positive control and report'],
          right: 1,
          why: 'A weak positive control means the assay may not be seeing real signal, so even nice-looking samples cannot be trusted. Fix the cause and repeat the run.',
        },
      },
      {
        check: {
          ask: 'A sample’s absorbance was above the top of the curve, so you diluted it 1 in 10 and it read 25 ng/mL. What is the original concentration?',
          replies: ['2.5 ng/mL', '25 ng/mL', '250 ng/mL', '2,500 ng/mL'],
          right: 2,
          why: 'The read-out was for the diluted sample. Multiply back by the dilution: 25 × 10 = 250 ng/mL.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide a plate run is good enough to report?',
          look: ['controls', 'blank', 'positive', 'duplicates', 'range'],
          model: 'The blank and negative wells should read low, the positive control should fall within its accepted range, and duplicates of each sample should agree closely. If any fails, repeat the run rather than reporting.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep the raw plate file and the plate map together. A reader’s numbers mean nothing later if nobody can say which well held which sample.' },
      {
        say: 'Then you tell someone. A good handoff note is two or three lines: what was run, whether the controls passed, what the samples did, and what to repeat.',
        board: {
          title: 'A handoff note',
          lines: [
            'Plate 4, ELISA, run Tuesday, antigen X',
            'Controls passed: positive 1.50 and 1.70, in range',
            'Samples A and C positive; B repeated (bad duplicates)',
            'Cutoff 0.13 (negatives + 3 SD)',
          ],
        },
      },
      { say: 'That note could be read cold by a colleague next month and still make sense. That is the standard to aim for.' },
    ],
    recap: [
      'Each control answers a question: the blank gives background, the negative sets the floor, the positive proves the assay works.',
      'Duplicates should agree; a CV above about 15 to 20 percent means repeat, not average.',
      'A failed positive control means rejecting the run; a research assay result is never a diagnosis.',
    ],
    words: [
      { term: 'ELISA', means: 'an antibody test on a plate where an enzyme makes color in proportion to the target' },
      { term: 'blank', means: 'a well with no sample, read to find the background' },
      { term: 'negative control', means: 'a sample known to lack the target, setting the floor' },
      { term: 'coefficient of variation (CV)', means: 'the standard deviation divided by the mean, as a percent' },
      { term: 'cutoff', means: 'the reading above which a sample is called positive' },
      { term: 'IRB', means: 'a committee that reviews research on people to protect them' },
    ],
    homework: {
      deed: 'Build a 96-well plate map with a QC check in a spreadsheet',
      how: '1. In Google Sheets or Excel, draw a plate: rows A to H and columns 1 to 12. 2. Place blanks, negative controls, positive controls and samples in duplicate, and color-code them. 3. Invent readings for each well. 4. In a second table, use AVERAGE, STDEV.S and CV (SD ÷ mean × 100) for each duplicate pair. 5. Add conditional formatting that turns a cell red when the CV is over 20 percent, and plant one bad pair on purpose. 6. Save the file or share the link.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bio301-12',
    title: 'Dose-response, IC50 and handing results on',
    minutes: 14,
    goals: [
      'Turn raw readings into percent viability',
      'Read an IC50 off a dose-response curve',
      'Hand results to a colleague with the caveats they need',
    ],
    steps: [
      {
        say: 'Last case. A chemist has made a new compound, Compound 7. She asks you: at what dose does it start to kill cancer cells, and is that dose any use?',
        board: {
          title: 'BIO 301 · Lesson 12: Dose-response',
          lines: [
            'Dilution series across many doses',
            'Percent viability from raw readings',
            'IC50: the dose that halves the signal',
            'Caveats the chemist needs to hear',
          ],
        },
      },
      { say: 'This is daily work in early drug discovery. A compound is tested on cells at many doses, and the response becomes one number you can compare.' },
      { say: 'Always say what the cells were: the line, its passage number and how long the compound sat on them. A dose means little without those.' },
      {
        say: 'You set up a row of wells, each with a different dose, usually stepped by tenfold or threefold with a dilution series like the one you practiced.',
        board: {
          title: 'The assay',
          lines: [
            'Cells in each well, compound at rising doses',
            'Vehicle control: the solvent alone (often DMSO)',
            'Blank: medium and reagent, no cells',
            'After a set time, add a dye that reads live cells',
            'Read absorbance on the plate reader',
          ],
        },
      },
      { say: 'The vehicle control matters. Many compounds dissolve in DMSO, which is mildly toxic, so control wells get the same DMSO with no compound.' },
      {
        say: 'Raw absorbance is not very meaningful. You turn it into percent viability, compared with the vehicle, after taking away the blank.',
        board: {
          title: 'Percent viability',
          lines: [
            '% viability = (sample − blank) ÷ (vehicle − blank) × 100',
            'Vehicle wells are the 100% mark',
            'Blank wells are the 0% mark',
            'Average the replicates before you divide',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Compound 7',
          at: 2,
          intro: 'Come over to the spectrometer. The plate with Compound 7 has been read. The blank is 0.05 and the vehicle control is 1.05.',
          steps: [
            {
              do: 'Look at the low doses',
              see: 'At 0.1 µM the reading is 1.03 and at 1 µM it is 0.85. Almost no effect at the lowest dose, and a little at 1 µM.',
            },
            {
              do: 'Work out viability at 1 µM',
              ask: 'At 1 µM the reading is 0.85, with blank 0.05 and vehicle 1.05. What percent viability?',
              replies: ['85%', '80%', '75%', '20%'],
              right: 1,
              why: '(0.85 − 0.05) ÷ (1.05 − 0.05) = 0.80 ÷ 1.00 = 0.80, or 80 percent. Forgetting the blank gives the tempting 85.',
            },
            {
              do: 'Look at the higher doses',
              see: 'At 10 µM the reading is 0.55, so viability is 50 percent. At 100 µM it is 0.15, so viability is 10 percent.',
            },
            {
              do: 'Find the IC50',
              ask: 'Which dose is closest to the IC50, the dose that halves viability?',
              replies: ['0.1 µM', '1 µM', '10 µM', '100 µM'],
              right: 2,
              why: 'The IC50 is the dose giving 50 percent of the maximum effect. At 10 µM viability is 50 percent, so the IC50 here is about 10 µM.',
            },
          ],
          record: 'In your own words: what does an IC50 of 10 µM tell the chemist, and what does it not tell her?',
          after: 'One number, the IC50, lets her compare Compound 7 with every other compound she makes.',
        },
      },
      {
        solve: {
          title: 'Percent viability',
          prompt: 'The blank reads 0.06 and the vehicle control reads 1.06. A well with compound reads 0.36. What is the percent viability?',
          answer: 30,
          unit: '%',
          hints: [
            'Take the blank off both: the compound well and the vehicle.',
            '(0.36 − 0.06) ÷ (1.06 − 0.06), then × 100.',
          ],
          solution: '(0.36 − 0.06) ÷ (1.06 − 0.06) = 0.30 ÷ 1.00 = 0.30, or 30 percent viability.',
          after: 'Thirty percent. The dye signal has fallen by seventy percent, which usually means about that share of the cells are gone.',
        },
      },
      { say: 'Doses span orders of magnitude, so the dose goes on a log scale. The curve is an S: flat at the low end, falling, then flat again.' },
      {
        check: {
          ask: 'Why is dose usually plotted on a log scale?',
          replies: ['Doses span many orders of magnitude, so a log axis spreads them evenly', 'It makes the compound look more potent', 'Plate readers can only read logs', 'It removes the need for controls'],
          right: 0,
          why: 'Going from 0.01 µM to 100 µM is a ten-thousand-fold range. On a plain axis the low doses would be squashed together; a log axis spaces each tenfold step the same.',
        },
      },
      {
        say: 'Now the caveats, the part that makes your handoff useful. A low IC50 means cells died. It does not say why, or whether healthy cells die too.',
        board: {
          title: 'What to tell the chemist',
          lines: [
            'IC50 and the cell line it was measured in',
            'How many independent experiments (n)',
            'The vehicle and its final strength',
            'Is a healthy cell line hurt at the same dose?',
          ],
        },
      },
      { say: 'A drug that kills cancer cells and healthy cells equally is poison, not medicine. So you also test a normal cell line, as a counter-screen.' },
      {
        say: 'Two quiet checks protect every result. Is the cell line what the label says, and is it free of mycoplasma, a tiny bacterium that ruins work unseen?',
        board: {
          title: 'Protecting the cells',
          lines: [
            'Authenticate: DNA fingerprint (STR profiling)',
            'Test for mycoplasma on a schedule',
            'Keep cell passage numbers in the notebook',
            'Never share a flask between two lines',
          ],
        },
      },
      { say: 'HeLa cells, taken in 1951 from Henrietta Lacks without her knowledge, contaminated other lines. Her story helped change the rules on consent.' },
      {
        check: {
          ask: 'Compound 7 kills cancer cells at 10 µM, and a normal cell line dies at the same dose. What does this say?',
          replies: ['It is a promising cancer drug', 'It may be toxic to everything, so it is not yet a selective drug', 'The assay failed', 'The vehicle was too strong'],
          right: 1,
          why: 'Killing both cancer and normal cells at the same dose points to general toxicity, not a targeted drug. That is why a normal cell line counter-screen is standard.',
        },
      },
      { note: { prompt: 'Write the formula for percent viability and one caveat you would add to a handoff.', example: '% viability = (sample − blank) ÷ (vehicle − blank) × 100. Caveat: I only tested one cell line, so I cannot say whether normal cells are hurt.' } },
      { pause: PAUSE },
      { say: 'You now carry a result from the bench to the person who needs it, honestly. That is the whole job, and the project ahead is yours.' },
    ],
    recap: [
      'Percent viability = (sample − blank) ÷ (vehicle − blank) × 100, using replicate averages.',
      'The IC50 is the dose giving half the maximum effect, read from an S-shaped curve plotted on a log scale.',
      'A handoff names the cell line, n, the vehicle and whether healthy cells are hurt; authenticate cell lines and test for mycoplasma.',
    ],
    words: [
      { term: 'IC50', means: 'the dose of a compound that reduces a response by half' },
      { term: 'dose-response curve', means: 'a graph of effect against dose' },
      { term: 'vehicle control', means: 'wells given the solvent alone, setting the 100% mark' },
      { term: 'counter-screen', means: 'a test on a second, normal cell line to see whether a compound is selective' },
      { term: 'mycoplasma', means: 'a tiny bacterium that quietly contaminates cell cultures' },
      { term: 'STR profiling', means: 'a DNA fingerprint used to confirm what a cell line is' },
    ],
    homework: {
      deed: 'Plot a dose-response curve in a spreadsheet and estimate the IC50',
      how: '1. In a spreadsheet, list doses 0.01, 0.1, 1, 10 and 100 µM. 2. Use these readings: blank 0.05, vehicle 1.05, and 1.04, 0.98, 0.80, 0.30, 0.08 for the doses in order. 3. Work out percent viability for each dose with a formula. 4. Make a scatter chart with the dose on a log axis (Format axis, Logarithmic scale). 5. Read off roughly where the line crosses 50 percent (it should come out near 3 µM) and write that as your IC50 estimate, with one caveat you would pass on.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bio301-13',
    title: 'Project: plan a potato osmosis experiment',
    minutes: 13,
    goals: [
      'Turn a question into a hypothesis with variables and controls',
      'Make salt solutions of the strengths you need',
      'Lay out a data table before you start',
    ],
    steps: [
      {
        say: 'Welcome to the last unit: your own project. Over four lessons you will find out, in your kitchen, how much salt a potato cell is in balance with.',
        board: {
          title: 'BIO 301 · Lesson 13: Plan the project',
          lines: [
            'The question: what salt strength balances a potato?',
            'Hypothesis, variables, controls, replicates',
            'Making the salt solutions',
            'A data table, ready before you start',
          ],
        },
      },
      { say: 'This is unit one’s osmosis, on your own. Remember the red blood cells: salty outside, they shrank; in pure water, they swelled. Potato cells do too.' },
      { say: 'Between pure water and strong salt there is a strength where a potato neither gains nor loses water. That is its isotonic point: your number to find.' },
      {
        say: 'Start with a question you can answer by measuring. Then write a hypothesis: a prediction, with a reason, that an experiment could prove wrong.',
        board: {
          title: 'Question and hypothesis',
          lines: [
            'Question: what salt strength leaves a potato’s mass unchanged?',
            'Hypothesis: a prediction plus a reason',
            'It must be testable, and able to be wrong',
            'Example: gains in pure water, because water moves in',
          ],
        },
      },
      {
        check: {
          ask: 'A potato piece gains mass in pure water. Which explanation fits best?',
          replies: ['Salt leaves the cells', 'Water moves in, because the cells hold more dissolved particles than the water does', 'The potato makes new cells', 'The scale is wrong'],
          right: 1,
          why: 'Water moves toward the side with more dissolved particles. Pure water has none, so water flows into the cells, exactly as it did into the red blood cells in unit one.',
        },
      },
      {
        say: 'Next, variables. One thing you change on purpose, one you measure, and everything else held the same. This is a fair test.',
        board: {
          title: 'The fair test',
          lines: [
            'Change on purpose: the salt strength (independent)',
            'Measure: percent change in mass (dependent)',
            'Hold the same: potato, size, time, temperature',
            'Control: 0% salt (plain water) as the reference',
            'Replicates: at least 3 pieces for every strength',
          ],
        },
      },
      {
        check: {
          ask: 'In your experiment, which of these must be held the same for every cup?',
          replies: ['The salt strength', 'The soaking time and starting size of each piece', 'The final mass', 'The percent change'],
          right: 1,
          why: 'Time and starting size are held constant so only salt strength differs. Salt strength is what you change, and final mass and percent change are what you measure.',
        },
      },
      { say: 'Choose strengths that catch the answer: 0, 0.5, 1, 2 and 4 percent salt. The potato should gain at the low end and lose at the high end.' },
      {
        say: 'Percent here means weight in volume: 1 percent is 1 gram of salt in every 100 mL of solution. Table salt is about 6 grams to a level teaspoon.',
        board: {
          title: 'Making the solutions',
          lines: [
            '1% (w/v) = 1 g salt per 100 mL',
            'Make one strong stock, 4%, then dilute it',
            '4% stock: 8 g salt, water up to 200 mL',
            'Dilute with C₁V₁ = C₂V₂ for the others',
            'Label every cup before you pour',
          ],
        },
      },
      {
        solve: {
          title: 'Weigh the salt',
          prompt: 'You will make 200 mL of a 4% (w/v) salt stock, where 4% means 4 g per 100 mL. How many grams of salt do you weigh?',
          answer: 8,
          unit: 'g',
          hints: [
            '4% means 4 g in every 100 mL.',
            '200 mL is two lots of 100 mL.',
          ],
          solution: '4 g per 100 mL × 2 = 8 g of salt, dissolved in water and made up to 200 mL.',
          after: 'Eight grams. A kitchen scale is fine for the salt. For the potato pieces you will want one that reads to 0.1 g.',
        },
      },
      {
        solve: {
          title: 'Dilute the stock',
          prompt: 'You need 100 mL of 1% salt solution from your 4% stock. How many mL of stock do you measure?',
          answer: 25,
          unit: 'mL',
          hints: [
            'C₁V₁ = C₂V₂ with C₁ = 4%, C₂ = 1%, V₂ = 100 mL.',
            'V₁ = (1 × 100) ÷ 4.',
          ],
          solution: 'V₁ = (1% × 100 mL) ÷ 4% = 25 mL of stock, then plain water up to 100 mL.',
          after: 'Twenty-five mL. Unit two earned its place.',
        },
      },
      {
        say: 'Replicates matter, as you know. Cut at least three pieces of potato for each strength, from one potato, using the same cutter, so they start alike.',
      },
      {
        say: 'Safety first. Peel the potato, cut on a board with the blade moving away from your hand, and ask an adult if a knife is new to you.',
      },
      { say: 'Your hypothesis may turn out wrong, and that is fine. A surprise recorded honestly is worth more than a neat guess.' },
      {
        say: 'Last, the table. Make it before you start. Each piece gets a row: its start mass, final mass and percent change.',
        board: {
          title: 'Your data table',
          lines: [
            'Columns: strength, piece, start g, final g',
            'Then: change g, and percent change',
            '% change = (final − start) ÷ start × 100',
            'Five strengths × 3 pieces = 15 rows',
            'A space for notes and deviations',
          ],
        },
      },
      {
        code: {
          title: 'Write your hypothesis',
          kind: 'write',
          prompt: 'In two to four sentences, state your hypothesis for the potato experiment: what the potato will do in pure water and in strong salt, and why. Mention what you will measure.',
          starter: '',
          tests: [
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'Mentions salt', uses: 'salt|NaCl', flags: 'i' },
            { name: 'Gives a reason (because or since)', uses: 'because|since', flags: 'i' },
            { name: 'Says what is measured (mass or length)', uses: 'mass|weight|length', flags: 'i' },
            { name: 'Mentions water moving', uses: 'water', flags: 'i' },
          ],
          hints: [
            'Say what happens in pure water, then what happens in strong salt.',
            'Give the reason: water moves toward the side with more dissolved particles.',
          ],
          solution: 'In pure water, I predict the potato pieces will gain mass because water moves into the cells, which hold more dissolved particles. In 4% salt, I predict they will lose mass because water moves out into the saltier solution. I will measure the percent change in each piece’s mass to find the salt strength where the change is zero.',
          review: 'Look for a prediction at each end, a reason in terms of water movement, and the measurement named.',
          after: 'A hypothesis that can be wrong is a good one. If you are surprised, that is a result too.',
        },
      },
      { note: { prompt: 'List the variable you change, the one you measure, and three you hold the same.', example: 'Change: salt strength. Measure: percent change in mass. Held: potato, piece size, soaking time.' } },
      { pause: PAUSE },
      { say: 'Your plan is the hard part. Next lesson is the doing, and a plan written down means the doing can be calm.' },
    ],
    recap: [
      'A hypothesis is a testable prediction with a reason, and it must be able to be wrong.',
      'A fair test changes one variable, measures another and holds the rest, with a control and at least three replicates.',
      'Percent (w/v) means grams per 100 mL; make a stock and dilute it with C₁V₁ = C₂V₂.',
    ],
    words: [
      { term: 'hypothesis', means: 'a testable prediction, with a reason, that an experiment could show wrong' },
      { term: 'independent variable', means: 'the thing you change on purpose' },
      { term: 'dependent variable', means: 'the thing you measure in response' },
      { term: 'isotonic point', means: 'the solution strength at which a tissue neither gains nor loses water' },
      { term: 'w/v percent', means: 'grams of solute in each 100 mL of solution' },
      { term: 'replicate', means: 'a repeat of the same measurement, used to see the spread' },
    ],
    homework: {
      deed: 'Write your potato experiment plan and make the salt stock',
      how: '1. Write your question, hypothesis, variables, control and the five strengths (0, 0.5, 1, 2, 4 percent) on one page. 2. Weigh 8 g of table salt on a kitchen scale and dissolve it in water in a measuring jug, topping up to 200 mL: that is your 4 percent stock. 3. Using C₁V₁ = C₂V₂, work out how much stock and water to use for 100 mL each of 2, 1 and 0.5 percent, and write the amounts down. 4. Draw the empty data table with 15 rows. 5. Find a scale that reads to 0.1 g or finer for the potato pieces (a cheap pocket scale, or borrow one); a scale that rounds to 1 g would blur your results. 6. Keep the page and a photo of the stock, labeled.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bio301-14',
    title: 'Project: run the experiment and record it',
    minutes: 13,
    goals: [
      'Carry out the potato experiment the same way every time',
      'Calculate percent change in mass for each piece',
      'Record what actually happened, including mistakes',
    ],
    steps: [
      {
        say: 'Plan in hand, today you do it. A calm experiment is a repeatable one, so this lesson is about doing every cup the same way.',
        board: {
          title: 'BIO 301 · Lesson 14: Run it',
          lines: [
            'Set up: label, measure, cut, weigh',
            'Soak all pieces for the same time',
            'Blot the same way, then weigh',
            'Percent change and honest notes',
          ],
        },
      },
      { say: 'Set out five cups and label each with its strength and the date before pouring anything. Labeling first is the cheapest way to avoid a mix-up.' },
      {
        say: 'Pour the same volume into each cup, enough to cover the pieces. Use the same tap and keep every cup in one place, so temperature matches.',
        board: {
          title: 'Setting up',
          lines: [
            'Same volume in every cup, such as 100 mL',
            'Same tap water, same room, same shelf',
            'Cut three pieces per cup from one potato',
            'Same size: peeled sticks, about 1 × 1 × 4 cm (4 to 5 g)',
            'Number each piece, and weigh it dry first',
          ],
        },
      },
      {
        say: 'Keep your notebook open beside you and write as you go. A number kept in your head is a number you may lose.',
        board: {
          title: 'Notebook beside you',
          lines: [
            'Time each step starts and ends',
            'Each piece’s number and its mass',
            'Anything spilled, late or odd',
            'Room temperature, if you have a thermometer',
          ],
        },
      },
      { say: 'Weigh each piece before it goes in and write the number down at once. That start mass is what makes a percent change possible.' },
      { say: 'Keep cut pieces under a damp towel until they are weighed, or they dry a little before they start. Then every piece begins in the same state.' },
      { say: 'Put three pieces in each cup and start a timer. Sixty to ninety minutes is plenty. Then go and do something else; watching changes nothing.' },
      { say: 'Cover the cups with a plate or plastic wrap while they soak. An open cup loses water to the air and slowly gets saltier.' },
      { say: 'Resist the urge to peek and poke. Each time you lift a piece out, you change its wetness and break your timing.' },
      {
        say: 'When the time is up, take each piece out, blot it on a paper towel with the same gentle pat, and weigh it straight away. Wet pieces read too heavy.',
        board: {
          title: 'Finishing',
          lines: [
            'Same soak time for every piece',
            'Blot each piece the same way, same number of pats',
            'Weigh within a minute and write it down',
            'Change in grams = final − start',
            '% change = change ÷ start × 100',
          ],
        },
      },
      {
        lab: {
          title: 'A practice run, read for you',
          at: 0,
          intro: 'Come over to the demonstration table. I ran a practice set so you can see what a good result looks like, and how to calculate it.',
          steps: [
            {
              do: 'Look at the 0% cup',
              see: 'The pieces are firm and a little swollen. Each started at 5.0 g and now weighs about 5.6 g. Water moved in.',
            },
            {
              do: 'Look at the 1% cup',
              see: 'The pieces feel a little limp, and each now weighs about 4.85 g from a 5.0 g start. A small loss.',
            },
            {
              do: 'Look at the 4% cup',
              see: 'The pieces are soft and floppy. Each weighs about 4.0 g from 5.0 g at the start. Water has left them.',
            },
            {
              do: 'Work out the 4% result',
              ask: 'A piece went from 5.0 g to 4.0 g. What is its percent change?',
              replies: ['+20%', '−20%', '−1.0%', '−25%'],
              right: 1,
              why: '(4.0 − 5.0) ÷ 5.0 = −0.20, so −20 percent. A minus sign means it lost mass. Dividing by the final mass instead would give the tempting −25.',
            },
            {
              do: 'Spot a problem',
              ask: 'One piece in the 0% cup weighs less than it started. What is the likeliest cause?',
              replies: ['Potatoes lose mass in pure water', 'A mislabeled piece, an unblotted start, or a weighing slip', 'The result is the most reliable one', 'Water cannot enter potato cells'],
              right: 1,
              why: 'In pure water pieces should gain. A loss points to a handling slip. Look at the notes for a mix-up and, if there is one, say so and repeat that piece.',
            },
          ],
          record: 'In your own words: why do you divide the change by the start mass and not by the final mass?',
          after: 'Now you know what good looks like. Yours may differ in size, but the pattern should be the same: gain at low salt, loss at high salt.',
        },
      },
      {
        solve: {
          title: 'Percent change',
          prompt: 'A potato piece started at 4.8 g and weighs 5.3 g after soaking. What is its percent change in mass, to one decimal place?',
          answer: 10.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Change = final − start = 5.3 − 4.8.',
            'Divide that change by the start mass, 4.8, then multiply by 100.',
          ],
          solution: 'Change = 5.3 − 4.8 = 0.5 g. 0.5 ÷ 4.8 = 0.1042, so +10.4 percent.',
          after: 'A gain of 10.4 percent. The plus sign tells you the direction, the number tells you how much.',
        },
      },
      {
        check: {
          ask: 'Why must you blot each piece the same way before weighing?',
          replies: ['Water clinging to the surface would add mass that is not inside the cells', 'Blotting adds salt', 'The paper towel dries the cells out', 'It is only a rule, with no effect on the result'],
          right: 0,
          why: 'Surface water would count as gained mass. Blotting the same way each time keeps the surface film the same and the result about what is inside.',
        },
      },
      { say: 'Write down anything that went differently from your plan: a dropped piece, a late cup, a different soak time. This is your unit three notebook skill.' },
      {
        check: {
          ask: 'You left one cup soaking 20 minutes longer than the others. What do you do?',
          replies: ['Hide it and hope no one notices', 'Note the deviation and either repeat that cup or report that it was different', 'Throw away every cup', 'Change the other cups’ times in your notes to match'],
          right: 1,
          why: 'A deviation is not a disaster. It becomes a problem only when it is hidden. Record it, and decide whether to repeat the cup or flag its result.',
        },
      },
      { note: { prompt: 'Write the steps of your method in order, as you would tell someone repeating it.', example: 'Label cups, pour 100 mL, cut and weigh three pieces per cup, soak for 90 minutes, blot, weigh, calculate.' } },
      { pause: PAUSE },
      { say: 'Do your run today, write as you go and keep the pieces’ numbers safe. Tomorrow’s lesson turns them into a result.' },
    ],
    recap: [
      'Do every cup the same way: same volume, same time, same temperature, and weigh before and after.',
      'Percent change = (final − start) ÷ start × 100; a minus sign means mass was lost.',
      'Blot the same way, and write every deviation down at the time; hidden changes are what spoil results.',
    ],
    words: [
      { term: 'start mass', means: 'the mass of a piece before soaking, the base for the percent change' },
      { term: 'percent change', means: 'the change divided by the start value, times 100' },
      { term: 'deviation', means: 'something done differently from the plan' },
      { term: 'blotting', means: 'patting off surface water so only the tissue is weighed' },
      { term: 'turgor', means: 'the firmness of a plant cell full of water, pressing on its wall' },
    ],
    homework: {
      deed: 'Run the potato experiment and fill in your data table',
      how: '1. Set out five labeled cups: 0, 0.5, 1, 2 and 4 percent salt, 100 mL each. 2. Weigh on a scale that reads to 0.1 g or finer. Cut 15 pieces of the same size from one potato (peel it, then cut sticks about 1 × 1 × 4 cm, roughly 4 to 5 g each, on a board with the blade moving away from your hand; ask an adult if a knife is new to you). Number them and weigh each one. 3. Put three pieces in each cup and start a timer for 90 minutes. 4. When it ends, blot each piece the same way and weigh it at once. 5. Fill in the final mass and percent change for each, and write down every deviation. Keep the table.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bio301-15',
    title: 'Project: analyze, check and improve it',
    minutes: 13,
    goals: [
      'Work out means and spread for each salt strength',
      'Estimate the isotonic point from your data',
      'Name the weak points in your experiment and fix one',
    ],
    steps: [
      {
        say: 'You have fifteen pieces and fifteen percentages. Today they become one finding, and you find out how far you can trust it.',
        board: {
          title: 'BIO 301 · Lesson 15: Analyze it',
          lines: [
            'Mean and spread for each strength',
            'Find where the line crosses zero',
            'What could have gone wrong?',
            'Improve one thing and go again',
          ],
        },
      },
      { say: 'First, average each cup’s three pieces. In a spreadsheet use AVERAGE for the mean and STDEV.S for the spread, on percent change, not raw grams.' },
      { say: 'A mean alone hides the spread. Keep the three numbers behind each mean in your table, so anyone can see them.' },
      {
        say: 'Why percent, not grams? Pieces start at different masses, so 0.5 g means more to a small piece than a big one. Percent evens that out.',
        board: {
          title: 'Per strength, do this',
          lines: [
            'List the three % changes in one column',
            'Mean = AVERAGE(…)',
            'Spread = STDEV.S(…)',
            'Plot the means; draw the SD as error bars',
          ],
        },
      },
      {
        solve: {
          title: 'Spread of three pieces',
          prompt: 'Three pieces at one strength changed by +3, +6 and +9 percent. The mean is +6. What is the sample standard deviation?',
          answer: 3,
          unit: '%',
          hints: [
            'Distances from 6 are −3, 0 and +3. Square them and add.',
            'The squares sum to 18. Divide by n − 1 = 2, then take the square root.',
          ],
          solution: 'Squares of the distances: 9, 0, 9, sum 18. Divide by 2 to get 9. The square root is 3, so SD = 3 percentage points.',
          after: 'A spread of 3 on a mean of 6. Keep that gap-versus-spread thinking in mind when you look at your own graph.',
        },
      },
      { say: 'Error bars of one standard deviation show how far the pieces wandered. Two means whose bars overlap heavily are not clearly different.' },
      {
        say: 'Plot strength along the bottom and mean percent change up the side. The line should slope down. The isotonic point is where it crosses zero.',
        board: {
          title: 'Find the crossing',
          lines: [
            'Find the two strengths where the sign flips',
            'Draw a straight line between those two points',
            'Where it crosses 0 is your isotonic estimate',
            'Report it with its spread, not as exact',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a practice graph',
          at: 0,
          intro: 'Come over to the demonstration table. I plotted the practice run’s means. Let’s find its isotonic point the way you will find yours.',
          steps: [
            {
              do: 'Look at the plotted means',
              see: 'Means for 0, 0.5, 1, 2 and 4 percent salt: +12, +6, −3, −10 and −20 percent. The line falls steadily, with small error bars.',
            },
            {
              do: 'Find the crossing',
              ask: 'Between which two strengths does the line cross zero?',
              replies: ['0 and 0.5 percent', '0.5 and 1 percent', '1 and 2 percent', '2 and 4 percent'],
              right: 1,
              why: 'At 0.5 percent the mean is +6 and at 1 percent it is −3. The sign flips between them, so the crossing is in that gap.',
            },
            {
              do: 'Check the error bars',
              see: 'The bars at 0.5 and 1 percent are about ±2. The crossing is well within the gap, though the exact strength carries some uncertainty.',
            },
            {
              do: 'Think about improving it',
              ask: 'What is the best next step to pin the isotonic point down?',
              replies: ['Run the same five strengths again', 'Test strengths between 0.5 and 1 percent, such as 0.6, 0.7, 0.8, 0.9', 'Raise the top strength to 8 percent', 'Drop the 0% control'],
              right: 1,
              why: 'Narrowing the range around the crossing gives finer resolution right where it matters. The far ends no longer help.',
            },
          ],
          record: 'In your own words: how do you estimate the isotonic point from a table of means?',
          after: 'Find where the sign flips, draw a line between those points, and read the crossing. Then say how sure you are.',
        },
      },
      {
        solve: {
          title: 'Find the isotonic point',
          prompt: 'The mean change is +6% at 0.5% salt and −3% at 1% salt. Assuming a straight line between them, at what salt percent is the change zero? Give it to two decimal places.',
          answer: 0.83,
          tolerance: 0.01,
          unit: '% salt',
          hints: [
            'The change drops 9 points (from +6 to −3) over a gap of 0.5% salt.',
            'It reaches zero after 6 of those 9 points: 0.5 + 0.5 × (6 ÷ 9).',
          ],
          solution: 'The line falls 9 points across 0.5% of salt. To fall the first 6 points takes 0.5 × 6 ÷ 9 = 0.333% of salt. So the crossing is 0.5 + 0.333 = 0.83% salt.',
          after: 'About 0.83 percent. In practice, report something like “about 0.8 percent, give or take”.',
        },
      },
      { say: 'A straight line between two points is an assumption. Real curves bend, which is why testing closer strengths gives a better estimate.' },
      {
        say: 'Now be your own critic. Where could your numbers be wrong? A careful scientist names the weak points before anyone else does.',
        board: {
          title: 'Weak points to look for',
          lines: [
            'Pieces of different sizes or from different parts',
            'Blotting that varied from piece to piece',
            'Scale resolution too coarse for small changes',
            'Evaporation, or temperature differences',
            'Only 3 pieces, from one potato',
          ],
        },
      },
      { say: 'A scale that rounds to 1 g can blur a 5 g piece’s change by up to 10 percent. Bigger pieces, or a finer scale, fix that.' },
      { say: 'Evaporation is quiet: an uncovered cup in a warm room slowly gets saltier. Cover the cups while they soak.' },
      { say: 'You cannot fix everything. Pick the weak point that would change your answer most, fix that one, and say what you did.' },
      {
        check: {
          ask: 'At 0.5 percent, two pieces rose +2 and +3, and a third rose +12. Your notes show nothing odd. What do you do with the +12?',
          replies: ['Delete it, since it looks wrong', 'Keep it in the data, report it, and look for a cause or reweigh it if you can', 'Average it silently with the others', 'Replace it with +2'],
          right: 1,
          why: 'Do not delete a point because it is awkward. Look for a recorded cause, and say what you did. Removing data without a reason is a serious breach of research honesty.',
        },
      },
      {
        check: {
          ask: 'One potato only supplied all your pieces. What does that limit?',
          replies: ['Nothing; potatoes are all identical', 'You cannot say whether the result holds for other potatoes', 'The mean will be wrong', 'Salt will not dissolve'],
          right: 1,
          why: 'Pieces from one potato are partly technical replicates. A second potato, on another day, tests whether the finding repeats, and that is what biological replication is for.',
        },
      },
      { note: { prompt: 'Write two weak points in your own experiment and what you will change to fix one.', example: 'My scale reads to 1 g, so small changes are blurry. I will use bigger pieces so each change is larger.' } },
      { pause: PAUSE },
      { say: 'Fix one thing, run it again if you can, and say what changed. That cycle is the heart of science, and you have just done it.' },
    ],
    recap: [
      'Average the percent changes for each strength and show the spread; compare percent, not grams.',
      'The isotonic point is where the line crosses zero: interpolate between the two strengths where the sign flips.',
      'Name your experiment’s weak points, keep awkward data in and flag it, and improve one thing at a time.',
    ],
    words: [
      { term: 'interpolate', means: 'to estimate a value between two measured points along a line' },
      { term: 'outlier', means: 'a value far from the others, which you check and report, never quietly delete' },
      { term: 'resolution', means: 'the smallest change an instrument can show' },
      { term: 'error bar', means: 'a line on a graph showing the spread of a mean' },
      { term: 'sources of error', means: 'the things in a method that could shift or blur a result' },
    ],
    homework: {
      deed: 'Analyze your potato data, graph it and estimate the isotonic point',
      how: '1. In a spreadsheet, enter your 15 percent changes. 2. For each strength, work out the mean and the standard deviation with AVERAGE and STDEV.S. 3. Make a chart of mean percent change against salt strength with the SD as error bars. 4. Find the two strengths where the sign flips and estimate the crossing with the interpolation you practiced. 5. Write down two weak points in your method. If you can, run a second round with strengths between those two, soaking for the same time, and add it to the chart.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bio301-16',
    title: 'Project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Put your project on one clear page with its figure and its limits',
      'Describe it on a résumé in one strong line',
      'Say what to learn next to go further',
    ],
    steps: [
      {
        say: 'You asked a question, ran an experiment and have a number. Now show it, so it works for you: a résumé line, a portfolio page, an interview answer.',
        board: {
          title: 'BIO 301 · Lesson 16: Show it',
          lines: [
            'One page: question, method, figure, result, limits',
            'A résumé line with a number in it',
            'Saying it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report has a fixed shape. Anyone in a lab can read it in two minutes, and you will write this shape again and again.',
        board: {
          title: 'The one page',
          lines: [
            'Title and your name and date',
            'Question and hypothesis, two sentences',
            'Method: what you did, in enough detail to repeat',
            'Figure: means with error bars, labeled axes',
            'Result and limits, in plain words',
          ],
        },
      },
      { say: 'Put the figure first in your own mind. Label both axes with units, state n under it, and say in its caption what the error bars show.' },
      { say: 'Write the result as a sentence with a number: “The isotonic point of my potatoes was about 0.8 percent salt, with a spread of about 0.1.”' },
      {
        say: 'Then the limits, honestly: one potato, a scale reading to a gram, a few pieces. Saying so does not weaken your report; it is why people trust it.',
        board: {
          title: 'Limits worth stating',
          lines: [
            'How many potatoes and pieces (n)',
            'The scale’s resolution',
            'The one thing you would change next time',
            'What you did not test, such as other varieties',
          ],
        },
      },
      {
        check: {
          ask: 'Which closing line is the most honest?',
          replies: ['Potatoes are in balance with 0.8% salt', 'Mine balanced near 0.8%, from one potato and three pieces each; more would test it', 'Salt has no effect on potatoes', 'The experiment proves the textbook answer'],
          right: 1,
          why: 'It states the finding, the sample behind it and what would test it further. The others overclaim or say something the data did not show.',
        },
      },
      { say: 'A project is worth most when someone can find it. Put the page where it can be seen: a PDF, a shared folder link or a portfolio page.' },
      { say: 'Keep the raw data too. If anyone asks how you got 0.8 percent, you can show the table and the formulas behind it.' },
      {
        say: 'On a résumé, a project gets one or two lines. The formula is simple: a strong verb, what you did, a number, and what you found.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: designed, measured, analyzed',
            'Say what you did and with what method',
            'Include a number: n, a result, a range',
            'End with the finding or what you learned',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write a one or two sentence résumé entry for the potato project, 25 to 60 words. Start with a verb, give at least one number, and mention replicates and osmosis or the isotonic point.',
          starter: 'Did a potato experiment.',
          tests: [
            { name: '25 to 60 words', words: [25, 60] },
            { name: 'Contains a number', uses: '\\d', flags: '' },
            { name: 'Mentions replicates or n', uses: 'replicat|triplicate|n\\s*=|pieces|samples', flags: 'i' },
            { name: 'Names osmosis or the isotonic point', uses: 'osmosis|isotonic', flags: 'i' },
            { name: 'Uses an action verb', uses: 'designed|measured|tested|analyzed|ran|calculated|determined|compared', flags: 'i' },
          ],
          hints: [
            'Open with a verb such as “Designed” or “Measured”.',
            'Put in a number: how many pieces, how many strengths, or your result.',
          ],
          solution: 'Designed and ran a potato osmosis experiment with five salt strengths and three replicates each, calculating percent mass change and error bars in a spreadsheet to estimate the isotonic point at about 0.8% salt.',
          review: 'Look for a strong verb, a method, a concrete number, and a finding, all in one or two sentences.',
          after: 'That line tells a lab you can design a fair test and read your own numbers. It will start conversations.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you describe this project in a sixty-second interview answer?',
          look: ['question', 'method', 'result', 'limits', 'learned'],
          model: 'I asked what salt strength balances a potato, so I soaked pieces in five strengths with three replicates each, measured percent mass change, and found the crossing near 0.8 percent. It came from one potato, so I would repeat it with more, and I learned to hold variables constant.',
        },
      },
      { say: 'When asked about a project, give four beats: the question, what you did, what you found, and what you would do differently. Practice it out loud once.' },
      {
        say: 'What next? Real jobs in this field want the habits you have just practiced, plus a few tools. Pick one, and start small.',
        board: {
          title: 'What to learn next',
          lines: [
            'A spreadsheet, well: formulas, charts, error bars',
            'Basic statistics and a plotting tool, such as R or Python',
            'Lab technique: ask about undergraduate research',
            'More at Highstrand: BIO 303, CHEM 301, BIO 201',
          ],
        },
      },
      { say: 'Many universities hire undergraduates in labs, and summer research programs exist. Email a professor your page, say what you can do and ask.' },
      {
        check: {
          ask: 'You are asked in an interview, “Tell me about a project.” Which answer is strongest?',
          replies: ['“I did a potato thing for class.”', 'The question, what you did, the number you found, and what you would change', 'A long list of every step, in order, with no result', 'A promise to do better next time'],
          right: 1,
          why: 'Strong answers follow question, method, result, reflection, in under a minute. They show you can finish something and learn from it.',
        },
      },
      { pause: PAUSE },
      { say: 'This class began with how a membrane chooses. You end it having asked a living tissue a question and answered it with a number. Well done.' },
    ],
    recap: [
      'A one-page report holds the question, method, a labeled figure with error bars, a result with a number, and honest limits.',
      'A résumé line is a strong verb, what you did, a number and the finding.',
      'In an interview, give four beats: the question, what you did, what you found and what you would change.',
    ],
    words: [
      { term: 'one-page report', means: 'a short write-up of question, method, figure, result and limits' },
      { term: 'portfolio', means: 'a collection of your work that others can look at' },
      { term: 'caption', means: 'the text under a figure saying what it shows, n and what the error bars are' },
      { term: 'limitation', means: 'a weakness in a study, stated honestly' },
      { term: 'action verb', means: 'a strong opening word for a résumé line, such as designed or measured' },
    ],
    homework: {
      deed: 'Finish your one-page potato report and write your résumé line',
      how: '1. On one page, write a title, your name and the date, the question and hypothesis, a short method, your figure with labeled axes and error bars, the result sentence with its number, and a limits paragraph. 2. Write the one or two-line résumé entry from the lesson, using your own real numbers and result, never the sample ones. 3. Save the page as a PDF and put it where you can find it again, such as a folder in your cloud storage. 4. Practice the sixty-second spoken version once, out loud, and time it. 5. Show the page to one real person and ask what was unclear.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these would cross a plain phospholipid bilayer most easily, with no protein to help?',
    replies: ['Carbon dioxide', 'A chloride ion', 'Glucose', 'A potassium ion'],
    right: 0,
    why: 'Carbon dioxide is small and nonpolar, so it dissolves in the oily middle. Ions and glucose are charged or polar and need a channel, carrier or pump.',
  },
  {
    ask: 'The sodium-potassium pump runs 50 cycles. How many Na⁺ ions go out and how many K⁺ come in?',
    replies: ['50 Na⁺ out and 50 K⁺ in', '100 Na⁺ out and 150 K⁺ in', '150 Na⁺ out and 100 K⁺ in', '150 Na⁺ in and 100 K⁺ out'],
    right: 2,
    why: 'Each cycle moves 3 Na⁺ out and 2 K⁺ in. Fifty cycles: 150 Na⁺ out and 100 K⁺ in, for 50 ATP.',
  },
  {
    ask: 'A red blood cell is placed in a solution that is much saltier than its cytoplasm. What happens to it?',
    replies: ['It swells and bursts', 'It shrinks as water leaves', 'It stays the same, since salt cannot cross', 'It makes more ATP to compensate'],
    right: 1,
    why: 'Water moves toward the side with more solute. Outside is saltier, so water leaves the cell and it shrinks, or crenates.',
  },
  {
    ask: 'A signaling molecule is large and charged. Which is most likely true of its receptor?',
    replies: ['It sits in the nucleus', 'It is a transcription factor in the cytoplasm', 'It needs no receptor', 'It sits on the cell surface'],
    right: 3,
    why: 'A large or charged ligand cannot cross the lipid bilayer, so its receptor sits on the outside of the cell. Small oily ligands, like steroids, can use receptors inside.',
  },
  {
    ask: 'In a Western blot, why probe the same membrane for total ERK after probing for phospho-ERK?',
    replies: ['To make the bands easier to see', 'To check that equal protein was loaded in each lane', 'To remove the first antibody', 'To count the number of cells'],
    right: 1,
    why: 'If total ERK is equal in all lanes, the loading was equal and the difference in phospho-ERK is a real change in phosphorylation.',
  },
  {
    ask: 'A mutation locks a G protein in its active state, so it cannot shut itself off. What is the most likely result?',
    replies: ['The signal fades quickly', 'The receptor is lost from the membrane', 'The signal stays on and its second messenger stays high', 'The cell makes less ATP'],
    right: 2,
    why: 'The G protein normally turns itself off by breaking down its GTP. If it cannot, adenylyl cyclase keeps making cAMP, as with cholera toxin.',
  },
  {
    ask: 'On a flow cytometer histogram, treated cells pile up with twice the normal DNA, at the 4N peak. Where is the cell cycle blocked?',
    replies: ['After DNA copying, before cell division', 'Before S phase, in G1', 'In G0, at rest', 'During DNA replication'],
    right: 0,
    why: 'Cells with 4N DNA have copied it (S phase is done) but have not divided, so the block is in G2 or mitosis.',
  },
  {
    ask: 'Which pair correctly describes cancer genes?',
    replies: ['Oncogenes: loss of function, need both copies hit; tumor suppressors: gain of function', 'Both are loss-of-function genes', 'Both are gain-of-function genes', 'Oncogenes: gain of function, one copy enough; tumor suppressors: loss of function, both copies'],
    right: 3,
    why: 'An oncogene is a stuck accelerator, so one mutated copy can be enough. A tumor suppressor is a brake, and usually both copies must be lost.',
  },
  {
    ask: 'A drug lets cells with damaged DNA keep dividing, because p53 no longer works. Why is this dangerous?',
    replies: ['p53 makes the cell divide faster', 'p53 normally halts the cycle or triggers apoptosis, so damaged cells now carry on', 'p53 repairs the membrane', 'p53 is needed only in neurons'],
    right: 1,
    why: 'p53 is the guard that stops a damaged cell at the G1 checkpoint, or sends it to apoptosis. Without it, mutations pile up in dividing cells.',
  },
  {
    ask: 'A reporter gene is switched on by a hormone, but not when one DNA site is deleted from its promoter. What do you conclude?',
    replies: ['The hormone has no effect on the cell', 'The site makes the hormone', 'The site is needed for the hormone’s effect on the gene', 'The deletion killed the cells'],
    right: 2,
    why: 'Removing the site abolished the response, so the site is necessary for it. Where the site is present, the same hormone clearly does switch the gene on.',
  },
  {
    ask: 'A blot’s treated lane has target 1,800 and actin 600. The untreated lane has target 800 and actin 400. After normalizing to actin, what is the fold change?',
    replies: ['2.25', '1.5', '3.0', '0.67'],
    right: 1,
    why: 'Treated: 1,800 ÷ 600 = 3.0. Untreated: 800 ÷ 400 = 2.0. Fold change = 3.0 ÷ 2.0 = 1.5. The raw ratio, 2.25, ignores the loading difference.',
  },
  {
    ask: 'You need 50 mL of a 0.2 M solution and your stock is 2 M. How much stock do you take?',
    replies: ['0.5 mL', '2 mL', '5 mL', '45 mL'],
    right: 2,
    why: 'V₁ = (0.2 × 50) ÷ 2 = 5 mL of stock, then solvent up to 50 mL. Forty-five mL is how much solvent you add, not the stock.',
  },
  {
    ask: 'Your manager asks whether a claim is reliable. The only source is a company-funded paper with one experiment, three wells and no positive control. What do you say?',
    replies: ['Suggestive but weak: one experiment, no positive control and a conflict of interest', 'Strong proof, because the authors are experts', 'Worthless, since company papers are always false', 'Reliable, since it has three wells'],
    right: 0,
    why: 'The result may be real but is not established: three wells are technical replicates, the assay is unchecked, and the funding is a conflict. Name each limit and suggest a test.',
  },
  {
    ask: 'A hemocytometer count gives a mean of 30 cells per large square, after the culture was mixed 1:1 with trypan blue dye (a dilution factor of 2). How many cells per mL were in the culture?',
    replies: ['3 × 10⁵', '6 × 10⁴', '6 × 10⁶', '6 × 10⁵'],
    right: 3,
    why: 'Cells/mL = 30 × 2 × 10,000 = 600,000, or 6 × 10⁵. Each large square holds 0.0001 mL, so the count is multiplied by 10,000.',
  },
  {
    ask: 'Which of these is a biological replicate?',
    replies: ['Three wells from one flask on one day', 'The same experiment done on three separate days with fresh cultures', 'Three readings of one well', 'Three photos of the same plate'],
    right: 1,
    why: 'Biological replicates are independent experiments, so they test whether the finding repeats. The others re-measure one sample, which only checks the method.',
  },
  {
    ask: 'A study reports p = 0.04. Which statement is correct?',
    replies: ['The drug works with 96% probability', 'The effect must be large', 'If there were no real effect, a result this extreme would occur about 4 times in 100', 'The experiment does not need repeating'],
    right: 2,
    why: 'A p-value is the chance of a result at least this extreme if nothing is going on. It says nothing about effect size, and a surprising result still deserves repeating.',
  },
  {
    ask: 'You see that you wrote 20 mL in your notebook but used 2 mL. What is the right correction?',
    replies: ['Scribble over it so it looks neat', 'Tear out the page and rewrite it', 'Leave it, because the result came out fine', 'Strike through once, write 2 mL, then initial and date it'],
    right: 3,
    why: 'A single line keeps the original readable, and your initials and the date show who changed it and when. Hiding a mistake looks like falsifying a record.',
  },
  {
    ask: 'An ELISA plate’s positive control reads far below its accepted range, but the samples look neat. What should the lab do?',
    replies: ['Reject the run and find out why the control failed', 'Report the samples anyway', 'Raise the cutoff to match the control', 'Leave the positive control out of the report'],
    right: 0,
    why: 'A weak positive control means the assay may not be detecting real signal, so tidy-looking samples cannot be trusted. Find the cause and repeat the run.',
  },
  {
    ask: 'The blank reads 0.04, the vehicle control 1.04, and a well with compound 0.54. What is the percent viability?',
    replies: ['54%', '50%', '46%', '52%'],
    right: 1,
    why: '(0.54 − 0.04) ÷ (1.04 − 0.04) = 0.50 ÷ 1.00 = 50 percent. Leaving out the blank is what gives the tempting 52 or 54.',
  },
  {
    ask: 'In your potato experiment, pieces gained mass in 0.25% salt and lost mass in 2% salt. What follows about the salt strength that matches the potato’s cells?',
    replies: ['It is below 0.25%', 'It is above 2%', 'It lies somewhere between 0.25% and 2%', 'It is exactly 1%'],
    right: 2,
    why: 'The sign of the change flips between the two, so the isotonic point lies in that gap. A narrower set of strengths would pin it down further.',
  },
];
