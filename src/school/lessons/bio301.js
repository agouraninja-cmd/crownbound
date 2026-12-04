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
          title: 'A reporter gene read as colour',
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
];
