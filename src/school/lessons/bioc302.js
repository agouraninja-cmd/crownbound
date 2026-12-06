// BIOC 302 — Molecular & Cell Biology. Professor Lakshmi Iyengar, the Pre-Med Lab (the Teaching
// Infirmary, Heartsease). The cell as a machine: membranes, transport and organelles; how a cell
// hears a signal; the cell cycle, cell death and cancer; stem cells, differentiation and tissues.
// Stations: 0 the demonstration table (a dish of beating heart cells), 1 the microscopes (Tomasz:
// red cells in three salt solutions; an onion root tip), 2 the centrifuge (a tube of blood).
// Assumes bio101 (cells and genes). Neighbours: BIOC 301 (organ-level metabolism and hormones),
// BIOC 201 (lab technique). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bioc302-1',
    title: 'Membranes, transport and organelles',
    minutes: 14,
    goals: [
      'Describe the membrane and sort the ways a molecule can cross it',
      'Predict which way water moves when a cell sits in a salt solution',
      'Match each organelle to its job and follow a secreted protein out of the cell',
    ],
    steps: [
      {
        say: 'Welcome back to the Pre-Med Lab. In bio101 you met the cell. Now we open it up and treat it as a machine with a skin, rooms and a mail system.',
        board: {
          title: 'BIOC 302 · Lesson 1: Membranes and organelles',
          lines: [
            'The membrane decides what gets in and out',
            'Four ways across: diffusion, channels/carriers, pumps, vesicles',
            'Water follows solute: osmosis',
            'Organelles are rooms with different jobs',
          ],
        },
      },
      { say: 'In clinic this is everyday medicine. Cystic fibrosis is a broken channel. IV fluids are chosen by how they treat red cells. Heart drugs act on pumps.' },
      {
        say: 'Start with the skin. Every membrane is a double layer of phospholipids: water-loving heads facing out, oily tails tucked inside.',
        board: {
          title: 'The membrane',
          lines: [
            'Phospholipid bilayer: heads out, tails in',
            'Proteins float in it like icebergs: the fluid mosaic',
            'Cholesterol keeps it from getting too stiff or too loose',
            'Oily middle blocks ions and large polar molecules',
          ],
        },
      },
      { say: 'Small, oily molecules such as oxygen, carbon dioxide and steroid hormones slip through. Ions and glucose cannot. They need a protein.' },
      {
        say: 'That gives four routes. The key question for each one is whether it goes downhill, with the concentration, or uphill against it.',
        board: {
          title: 'Ways across a membrane',
          lines: [
            'Simple diffusion: downhill, no protein, no energy (O₂, CO₂)',
            'Facilitated: downhill through a channel or carrier (GLUT4)',
            'Active transport: UPHILL, a pump, uses ATP (Na⁺/K⁺ pump)',
            'Vesicles: bulk cargo; endocytosis in, exocytosis out',
          ],
        },
      },
      {
        say: 'The star pump is the sodium-potassium pump. Each cycle spends one ATP to push 3 sodium ions out and bring 2 potassium ions in.',
      },
      { say: 'The pump builds a sodium hill. Other transporters then let sodium run back downhill and carry something else along. Your gut absorbs glucose that way.' },
      {
        check: {
          ask: 'Glucose moves into a muscle cell through GLUT4 from high concentration to low. No ATP is used. What is this?',
          replies: [
            'Facilitated diffusion',
            'Active transport',
            'Simple diffusion',
            'Exocytosis',
          ],
          right: 0,
          why: 'It is downhill and needs a protein carrier, so it is facilitated diffusion. Simple diffusion needs no protein. Active transport would be uphill and use energy.',
        },
      },
      {
        say: 'Now water. It crosses by osmosis, from the side with less dissolved solute to the side with more. Water follows solute.',
        board: {
          title: 'Tonicity: the cell in a solution',
          lines: [
            'Isotonic: same solute outside as in. No net change',
            'Hypotonic: less solute outside. Water enters; cell swells',
            'Hypertonic: more solute outside. Water leaves; cell shrinks',
            '0.9% NaCl ("normal saline") is isotonic to blood cells',
          ],
        },
      },
      {
        lab: {
          title: 'Red cells in three solutions',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz has put a drop of the same blood in three different solutions. Look at each slide in turn.',
          steps: [
            {
              do: 'Look at the 0.9% saline slide',
              see: 'The red cells are small round discs with a pale dent in the middle. They sit separately and look the same size. This is how they look in blood.',
            },
            {
              do: 'Look at the distilled water slide',
              see: 'Almost no cells are left. A few pale ghosts float about and the field looks red-tinted. The cells took in water, swelled and burst.',
            },
            {
              do: 'Name what the water slide shows',
              ask: 'Distilled water has far less solute than the cell. What is it, compared with the cell?',
              replies: ['Hypertonic', 'Hypotonic', 'Isotonic'],
              right: 1,
              why: 'Less solute outside means hypotonic. Water rushes in toward the higher solute concentration inside the cell, and the cell can burst.',
            },
            {
              do: 'Look at the 3% saline slide',
              see: 'The cells are small, dark and spiky, with scalloped edges. They look like shriveled raisins.',
            },
            {
              do: 'Predict the shriveled cells',
              ask: 'Why did the cells shrink in 3% saline?',
              replies: [
                'Salt was pumped into the cells until they shrank',
                'The membrane dissolved in the salt',
                'Water left the cells for the saltier fluid outside',
              ],
              right: 2,
              why: 'The solution is hypertonic, so water leaves the cells by osmosis. Salt does not pour in, because the membrane keeps ions out.',
            },
          ],
          record: 'In your own words: why is it dangerous to give a patient sterile water through a vein?',
          after: 'That is why hospitals use isotonic fluids. A drop of the wrong liquid can burst the very cells carrying your oxygen.',
        },
      },
      {
        solve: {
          title: 'How concentrated is normal saline?',
          prompt: 'Normal saline is 0.9 g of NaCl per 100 mL. NaCl is 58.44 g/mol and splits into 2 ions (Na⁺ and Cl⁻). How many milliosmoles per liter (mOsm/L) is it?',
          answer: 308,
          tolerance: 5,
          unit: 'mOsm/L',
          hints: [
            '0.9 g per 100 mL is 9 g per liter. Divide by 58.44 g/mol to get moles per liter.',
            '9 ÷ 58.44 is about 0.154 mol/L. Each NaCl gives two particles, so double it, then change moles to millimoles.',
          ],
          solution: '9 g/L ÷ 58.44 g/mol = 0.154 mol/L. Two particles each: 0.308 osmol/L = 308 mOsm/L. Blood plasma is about 285 to 295 mOsm/L, so normal saline is close to isotonic.',
          after: 'Close to blood, which is why red cells survive in it.',
        },
      },
      {
        say: 'Now the rooms inside. Organelles are membrane-bound compartments, each with its own chemistry. Keep the cell’s mail system in mind as we go.',
        board: {
          title: 'The organelles',
          lines: [
            'Nucleus: DNA and its copying into RNA',
            'Rough ER (ribosomes on it): builds proteins for export',
            'Smooth ER: lipids, detox, stores calcium',
            'Golgi: modifies, sorts and ships proteins in vesicles',
            'Mitochondria: ATP. Lysosomes: acid digestion of waste',
          ],
        },
      },
      {
        say: 'The route for a secreted protein such as insulin: made on the rough ER, vesicle to the Golgi, vesicle to the membrane, out.',
      },
      { say: 'Mistakes at any stop cause disease. In the most common form of cystic fibrosis a chloride channel misfolds and never reaches the membrane.' },
      {
        check: {
          ask: 'A mutation stops the Golgi from sending vesicles to the cell surface. Which cell job fails first?',
          replies: [
            'Making ATP in the mitochondria',
            'Releasing a secreted protein such as insulin',
            'Copying DNA in the nucleus',
          ],
          right: 1,
          why: 'Secreted proteins travel ER, then Golgi, then to the surface. Block the Golgi’s shipping and they pile up. ATP and DNA copying happen elsewhere.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can glucose and oxygen both enter a cell without ATP, yet one needs a protein and the other does not?',
          look: ['oxygen', 'small', 'oily', 'glucose', 'carrier', 'downhill'],
          model: 'Oxygen is small and oily, so it dissolves through the bilayer by simple diffusion. Glucose is large and polar, so it cannot cross the oily middle and needs a carrier protein such as GLUT4. Both go downhill with the concentration, so neither needs ATP.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: the bilayer blocks most things, proteins open four routes, water follows solute, and organelles share the work, linked by vesicles.' },
    ],
    recap: [
      'The membrane is a phospholipid bilayer with floating proteins. Small oily molecules cross it freely; ions and glucose need proteins.',
      'Downhill transport (diffusion, channels, carriers) needs no energy. Uphill transport (pumps) spends ATP: the Na⁺/K⁺ pump moves 3 Na⁺ out and 2 K⁺ in.',
      'Water follows solute. Cells swell in hypotonic fluid and shrink in hypertonic fluid; normal saline is isotonic.',
      'Organelles divide the work. A secreted protein goes rough ER, Golgi, vesicle, out of the cell.',
    ],
    words: [
      { term: 'bilayer', means: 'the double layer of phospholipids that forms every membrane' },
      { term: 'facilitated diffusion', means: 'downhill movement through a channel or carrier protein' },
      { term: 'active transport', means: 'uphill movement that uses energy, usually ATP' },
      { term: 'osmosis', means: 'water moving across a membrane toward the higher solute concentration' },
      { term: 'tonicity', means: 'how a solution would make a cell swell or shrink' },
      { term: 'organelle', means: 'a membrane-bound compartment inside a cell with its own job' },
      { term: 'vesicle', means: 'a small membrane bubble that carries cargo between compartments' },
    ],
    homework: {
      deed: 'Draw a cell from memory and label six organelles and their jobs',
      how: 'On one sheet of paper, draw a cell with a nucleus, rough ER, Golgi, a mitochondrion, a lysosome and the membrane. Write each one’s job beside it. Then draw the secretory pathway as arrows and check it against a textbook chapter on the endomembrane system.',
      link: 'https://openstax.org/details/books/biology-2e',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bioc302-2',
    title: 'Cell signaling and receptors',
    minutes: 14,
    goals: [
      'Say where different kinds of signal molecules bind and why',
      'Follow a signal from a receptor through a second messenger to a response',
      'Explain how a cell turns a signal off, and how drugs and toxins interfere',
    ],
    steps: [
      {
        say: 'Last time: the cell’s skin. Today: how it listens. Many of the drugs you will study work on this conversation.',
        board: {
          title: 'BIOC 302 · Lesson 2: Cell signaling',
          lines: [
            'Signal (ligand) → receptor → relay → response',
            'Where the receptor sits depends on the signal',
            'A cascade can turn one signal into thousands of molecules',
            'Every signal needs an off switch',
          ],
        },
      },
      {
        say: 'Signals travel different distances: hormones in blood, paracrine signals to neighbors, neurotransmitters across a synapse, and contact between cells.',
      },
      { say: 'Whatever the distance, a signal only works on a cell that has the right receptor. The same molecule can do different things in different cells.' },
      {
        say: 'Where the receptor sits depends on the signal. A water-soluble signal cannot cross the membrane. An oily one can walk right in.',
        board: {
          title: 'Where the receptor lives',
          lines: [
            'Water-soluble (insulin, epinephrine): receptor on the surface',
            'Oily (cortisol, estrogen, thyroid hormone): receptor inside',
            'Inside receptors act like switches for genes',
            'Surface receptors act within seconds to minutes',
          ],
        },
      },
      {
        say: 'Surface receptors come in three big families. Learn them, because new drugs are named by which family they hit.',
        board: {
          title: 'Three surface receptor families',
          lines: [
            'Ligand-gated ion channel: signal opens a pore (acetylcholine)',
            'GPCR: G-protein-coupled receptor; huge family (~800 genes)',
            'Receptor tyrosine kinase: growth factors, insulin',
            'Each converts "signal outside" into "event inside"',
          ],
        },
      },
      {
        say: 'Take a GPCR. Epinephrine binds, the receptor changes shape and wakes a G protein, which switches on the enzyme adenylyl cyclase.',
        board: {
          title: 'A GPCR cascade',
          lines: [
            '1. Epinephrine binds the β-adrenergic receptor',
            '2. G protein swaps GDP for GTP: ON',
            '3. Adenylyl cyclase makes cAMP from ATP',
            '4. cAMP activates protein kinase A (PKA)',
            '5. PKA phosphorylates targets: the cell responds',
          ],
        },
      },
      { say: 'cAMP is a second messenger: a small molecule that spreads the news inside the cell. The first messenger was epinephrine, and it never entered.' },
      {
        say: 'A cascade amplifies. One receptor activates many G proteins, each makes many cAMP. A whisper becomes a shout.',
      },
      {
        solve: {
          title: 'Amplification',
          prompt: 'In a simplified model, 10 hormone-bound receptors each activate 20 G proteins, and each G protein lets adenylyl cyclase make 100 cAMP before it shuts off. How many cAMP molecules?',
          answer: 20000,
          hints: [
            'Multiply down the chain: receptors × G proteins per receptor × cAMP per G protein.',
            '10 × 20 = 200 active G proteins. Now multiply by 100.',
          ],
          solution: '10 receptors × 20 G proteins = 200 G proteins. 200 × 100 cAMP = 20,000 cAMP molecules from just 10 bound hormone molecules. Real numbers vary, but the logic is the same: each step multiplies.',
          after: 'That is why a few molecules of hormone can change a whole cell.',
        },
      },
      {
        check: {
          ask: 'Cortisol is a steroid hormone. Where is its receptor most likely found?',
          replies: [
            'On the surface, like insulin’s',
            'Inside the cell, because cortisol is oily and enters it',
            'Only in the blood plasma',
          ],
          right: 1,
          why: 'Steroids dissolve through the bilayer. Their receptor is inside, and the hormone-receptor pair then goes to the nucleus and changes which genes are read.',
        },
      },
      {
        say: 'Signals must end. The G protein turns its own GTP into GDP and switches itself off. Phosphodiesterase breaks cAMP down to AMP.',
        board: {
          title: 'Turning a signal off',
          lines: [
            'G protein hydrolyzes its own GTP → GDP: OFF',
            'Phosphodiesterase breaks cAMP into AMP',
            'Receptors get tagged and pulled in (desensitization)',
            'Signal gone: the response stops',
          ],
        },
      },
      { say: 'Cholera shows why. Its toxin locks the G protein ON in gut cells. cAMP stays high and the gut pours out liters of fluid.' },
      {
        lab: {
          title: 'Heart cells and epinephrine',
          at: 0,
          intro: 'Come over to the demonstration table. In this dish are heart muscle cells grown in a lab, beating on their own. We will test the cascade.',
          steps: [
            {
              do: 'Watch the baseline',
              see: 'The cells contract together at a steady pace, about once a second. A monitor counts the beats per minute.',
            },
            {
              do: 'Add epinephrine',
              see: 'Within a minute the cells beat faster and harder. Epinephrine hit the β receptors, raised cAMP and PKA phosphorylated proteins that speed up each beat.',
            },
            {
              do: 'Predict a beta-blocker added first',
              ask: 'In a fresh dish, you add a beta-blocker first and then epinephrine. What happens to the beat?',
              replies: [
                'Beating speeds up even more than before',
                'Little speeding up: the receptor is blocked',
                'The cells stop beating',
              ],
              right: 1,
              why: 'A beta-blocker occupies the β receptor so epinephrine cannot activate it. The beat stays near baseline. This is how these drugs calm a racing heart.',
            },
            {
              do: 'Add a phosphodiesterase inhibitor',
              ask: 'You block the enzyme that breaks cAMP, then give epinephrine. What happens to the response?',
              replies: [
                'Weaker: less cAMP is made',
                'No change at all',
                'Stronger and longer: cAMP is not cleared',
              ],
              right: 2,
              why: 'Blocking the off switch keeps cAMP high for longer, so the response grows. Some drugs for severe heart failure work this way.',
            },
          ],
          record: 'In your own words: where in the cascade did each drug act, and what did it do to the response?',
          after: 'Receptor blocked, off switch blocked: two different places to steer one pathway. Pharmacology is mostly that.',
        },
      },
      {
        say: 'The third family, receptor tyrosine kinases, runs growth and insulin signals. Once switched on, the paired receptors phosphorylate each other.',
        board: {
          title: 'Receptor tyrosine kinase (RTK)',
          lines: [
            'Ligand binds → the receptor pair switches on',
            'They add phosphates to each other’s tyrosines',
            'Docking proteins start kinase cascades',
            'Insulin: GLUT4 moves to the surface',
            'Growth factors: cascades that tell the cell to divide',
          ],
        },
      },
      { say: 'Remember that last line. A growth cascade that is stuck on is a recipe for cancer. We pick that up in lesson three.' },
      {
        check: {
          ask: 'Albuterol relaxes airway muscle by activating a β₂ receptor, a GPCR. What does it do to cAMP in those cells?',
          replies: [
            'Raises it, through a G protein and adenylyl cyclase',
            'Lowers it by blocking adenylyl cyclase',
            'Nothing; GPCRs do not use cAMP',
          ],
          right: 0,
          why: 'β receptors couple to a stimulatory G protein that switches on adenylyl cyclase, so cAMP rises and the muscle relaxes. A beta-blocker would do the opposite.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of the epinephrine cascade in your own words, then mark two steps where the signal is amplified.',
          example: 'Epinephrine binds → G protein on → cyclase makes cAMP → PKA on → targets phosphorylated.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: the right receptor, a relay with amplification, a response, and an off switch. When any piece breaks, you get disease, and a drug target.' },
    ],
    recap: [
      'Signals act only on cells with the right receptor. Water-soluble signals use surface receptors; oily ones, like steroids, use receptors inside.',
      'The three surface families are ion channels, GPCRs and receptor tyrosine kinases.',
      'A GPCR cascade runs receptor, G protein, adenylyl cyclase, cAMP, PKA, response, and each step amplifies.',
      'Signals are turned off by the G protein’s own GTPase, phosphodiesterase and receptor removal. Drugs and toxins change these steps.',
    ],
    words: [
      { term: 'ligand', means: 'a molecule that binds a receptor' },
      { term: 'receptor', means: 'a protein that binds a signal and starts the cell’s response' },
      { term: 'GPCR', means: 'G-protein-coupled receptor, the largest family of surface receptors' },
      { term: 'second messenger', means: 'a small molecule, such as cAMP, that spreads a signal inside the cell' },
      { term: 'kinase', means: 'an enzyme that adds a phosphate group to another protein' },
      { term: 'amplification', means: 'one signal molecule producing many downstream molecules' },
      { term: 'phosphodiesterase', means: 'the enzyme that breaks down cAMP' },
    ],
    homework: {
      deed: 'Trace one drug to its receptor: name the family, the pathway, the effect',
      how: 'Choose albuterol, propranolol or an antihistamine like cetirizine. Look up how it works and write five lines: its receptor, the receptor’s family, whether the drug turns it on or blocks it, what happens to the second messenger, and what the patient notices.',
      link: 'https://openstax.org/details/books/biology-2e',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bioc302-3',
    title: 'The cell cycle, cell death and cancer',
    minutes: 14,
    goals: [
      'Name the phases of the cell cycle and the checkpoints that guard it',
      'Tell apart apoptosis and necrosis, and say why healthy tissue needs cell death',
      'Explain how oncogenes and tumor suppressors work, and why cancer takes several hits',
    ],
    steps: [
      {
        say: 'Today explains cancer. It is not an invader. It is your own cells breaking three rules: when to divide, when to stop, when to die.',
        board: {
          title: 'BIOC 302 · Lesson 3: Cycle, death and cancer',
          lines: [
            'The cell cycle: G1, S, G2, then M',
            'Checkpoints stop a cell that is not ready',
            'Apoptosis is a tidy planned death',
            'Cancer: accelerators stuck on, brakes broken',
          ],
        },
      },
      {
        say: 'A dividing cell goes around a cycle. Most of the time is spent in interphase, getting ready: G1 grows, S copies the DNA, G2 checks the copy.',
        board: {
          title: 'The cell cycle',
          lines: [
            'G1: growth and normal work',
            'S: DNA is copied (46 chromosomes, each now doubled)',
            'G2: final check and preparation',
            'M: mitosis, then the cell pinches in two (cytokinesis)',
            'G0: resting, not dividing (many neurons stay here)',
          ],
        },
      },
      {
        say: 'Mitosis is short. Chromosomes condense in prophase, line up in metaphase, are pulled apart in anaphase, and two nuclei form in telophase.',
        board: {
          title: 'Mitosis, in order',
          lines: [
            'Prophase: chromosomes condense, spindle forms',
            'Metaphase: chromosomes line up at the middle',
            'Anaphase: sister chromatids pulled to opposite poles',
            'Telophase: two nuclei form; cell splits',
          ],
        },
      },
      {
        say: 'Who runs the cycle? Cyclins rise and fall, and each switches on a partner enzyme, a CDK. Active CDKs push the cell onward.',
        board: {
          title: 'Checkpoints',
          lines: [
            'G1/S: is the cell big enough and the DNA undamaged?',
            'G2/M: is all the DNA copied?',
            'Spindle checkpoint: are all chromosomes attached?',
            'Fail the check: stop, repair, or die',
          ],
        },
      },
      {
        say: 'The guardian is p53. When DNA is damaged it stops the cycle for repair. If the damage is too bad, it orders the cell to self-destruct.',
      },
      {
        check: {
          ask: 'A cell has copied its DNA in S phase, but copying left gaps. At which checkpoint should it be stopped?',
          replies: [
            'G1/S, before the DNA is copied',
            'G2/M, before mitosis begins',
            'There is no check after S phase',
          ],
          right: 1,
          why: 'The G2/M checkpoint asks whether the DNA is fully and correctly copied before the cell commits to mitosis. G1/S is earlier, before copying starts.',
        },
      },
      {
        say: 'Now cell death. Healthy tissue needs it: an embryo’s fingers separate that way. Apoptosis is a planned program run by caspases.',
        board: {
          title: 'Apoptosis vs necrosis',
          lines: [
            'Apoptosis: planned; cell shrinks, DNA cut, tidily packaged',
            'Neighbor cells eat the pieces; no inflammation',
            'Necrosis: injury; cell swells and bursts',
            'Spilled contents cause inflammation',
          ],
        },
      },
      { say: 'The usual trigger runs through mitochondria. A damaged cell leaks cytochrome c, which sets off the caspases. Bcl-2 holds that back.' },
      {
        lab: {
          title: 'Dividing cells in an onion root',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz has stained an onion root tip. The tip is where cells divide, so every stage of mitosis is on one slide.',
          steps: [
            {
              do: 'Find the root tip region',
              see: 'Near the tip the cells are small and square, packed tightly in rows. Farther up the cells are long and stretched.',
            },
            {
              do: 'Find a cell with chromosomes lined up in the middle',
              ask: 'Dark chromosomes form a neat line across the center of one cell. Which stage is it?',
              replies: ['Prophase', 'Metaphase', 'Telophase'],
              right: 1,
              why: 'Chromosomes aligned at the middle plate is metaphase. In prophase they are condensing but scattered. In telophase they are at opposite ends.',
            },
            {
              do: 'Find a cell with two dark clumps at opposite ends',
              see: 'The chromosomes have been pulled to opposite ends. In some cells a new wall, the cell plate, is forming between the clumps. This is telophase, the last stage of mitosis.',
            },
            {
              do: 'Count 200 cells',
              see: 'You count 200 cells and find 24 in some stage of mitosis. The other 176 have a round, clear nucleus: interphase.',
            },
            {
              do: 'Interpret the count',
              ask: 'Most cells are in interphase. What does that tell you about the cell cycle?',
              replies: [
                'Cells in interphase have stopped for good',
                'The stain missed most of the dividing cells',
                'Mitosis is only a short part of the cycle',
              ],
              right: 2,
              why: 'In a population cycling at random, the share of cells in a phase is about the share of time spent there. Few in mitosis means mitosis is short. Interphase is long and busy.',
            },
          ],
          record: 'In your own words: how would the count change if the root were treated with a drug that stopped cells in metaphase?',
          after: 'You turned a slide into data. Labs do exactly this to measure how fast a tissue, or a tumor, divides.',
        },
      },
      {
        solve: {
          title: 'How long does mitosis last?',
          prompt: 'In the count, 24 of 200 cells were in mitosis. Suppose this root’s whole cell cycle takes 20 hours. About how many hours does mitosis last?',
          answer: 2.4,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            'The fraction of cells in mitosis is about the fraction of the cycle spent in mitosis.',
            '24 ÷ 200 = 0.12. Multiply by 20 hours.',
          ],
          solution: 'Mitotic index = 24/200 = 0.12 (12%). If cells are cycling at random, mitosis takes about 12% of the cycle: 0.12 × 20 h = 2.4 hours.',
          after: 'Clinicians use the same idea: a high mitotic count in a biopsy means a fast-dividing tumor.',
        },
      },
      {
        say: 'Now cancer. Two kinds of genes matter: accelerators (proto-oncogenes) and brakes (tumor suppressors). Cancer needs stuck accelerators or lost brakes.',
        board: {
          title: 'Oncogenes vs tumor suppressors',
          lines: [
            'Oncogene: gain of function; accelerator stuck on (Ras, HER2)',
            'One mutated copy can be enough',
            'Tumor suppressor: loss of function; brake gone (p53, Rb, BRCA1)',
            'Usually both copies must be lost: the "two-hit" idea',
          ],
        },
      },
      {
        say: 'Remember growth signals from last time? A mutated Ras is stuck ON and says "divide" unasked. p53 is mutated in roughly half of cancers.',
      },
      {
        say: 'Cancer takes several hits. Cells collect mutations over years. That is why risk rises with age, and why avoiding damage matters.',
      },
      { say: 'The deadliest step is metastasis: cancer cells break away and settle in distant organs. That is why finding a tumor early matters so much.' },
      { say: 'Some viruses do this on purpose. High-risk HPV disables p53 and Rb, which can lead to cervical cancer. The HPV vaccine helps prevent it.' },
      {
        check: {
          ask: 'A man inherits one broken copy of a tumor suppressor gene. Why does he have a higher cancer risk, even though most of his cells still work?',
          replies: [
            'The broken copy turns into an oncogene',
            'His cells cannot copy DNA',
            'A single hit in any cell removes the last working copy',
          ],
          right: 2,
          why: 'Every cell starts one hit down. Losing the one good copy in any single cell removes the brake. Someone born with two good copies needs two separate hits in the same cell.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do cancer drugs that attack dividing cells also cause hair loss and a sore gut?',
          look: ['dividing', 'hair', 'gut', 'normal', 'healthy'],
          model: 'Those drugs damage cells that are copying DNA and dividing quickly. Tumor cells are one target, but hair follicles and the lining of the gut also divide fast, so healthy cells there are harmed too. Newer targeted drugs aim at a broken protein in the tumor, which spares more healthy cells.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: checkpoints guard the cycle, apoptosis cleans up, and cancer is what happens when stuck accelerators and lost brakes pile up in one cell.' },
    ],
    recap: [
      'The cycle is G1, S, G2, M. Cyclins and CDKs drive it, and checkpoints with p53 stop cells that are damaged.',
      'Apoptosis is planned and tidy; necrosis is injury and causes inflammation.',
      'Oncogenes are accelerators stuck on (one copy can do it). Tumor suppressors are brakes lost (both copies usually must go).',
      'Cancer builds up through several hits over time, which is why risk rises with age.',
    ],
    words: [
      { term: 'interphase', means: 'G1, S and G2: the long preparation before mitosis' },
      { term: 'checkpoint', means: 'a control point that stops the cycle until a condition is met' },
      { term: 'p53', means: 'a tumor suppressor that halts the cycle after DNA damage or triggers death' },
      { term: 'apoptosis', means: 'planned, orderly cell death run by caspases' },
      { term: 'oncogene', means: 'a mutated gene that drives uncontrolled division' },
      { term: 'tumor suppressor', means: 'a gene whose protein brakes division; cancer follows its loss' },
      { term: 'metastasis', means: 'cancer cells spreading to distant sites' },
    ],
    homework: {
      deed: 'Write a half page on how one cancer drug targets a broken pathway',
      how: 'Pick imatinib (chronic myeloid leukemia), trastuzumab (HER2 breast cancer) or an EGFR inhibitor. Find a patient-level page from the National Cancer Institute. Write what protein is overactive, how the drug blocks it, and one side effect and why it happens.',
      link: 'https://www.cancer.gov/about-cancer/understanding/what-is-cancer',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bioc302-4',
    title: 'Stem cells, differentiation and tissues',
    minutes: 14,
    goals: [
      'Define a stem cell and rank the kinds by how many cell types they can make',
      'Explain how cells with the same DNA become different, and what an iPS cell is',
      'Name the four tissue types and judge which stem cell treatments are real',
    ],
    steps: [
      {
        say: 'One fertilized egg becomes about two hundred kinds of cell: neurons, muscle, blood, skin. All carry the same DNA. How? That is today’s question.',
        board: {
          title: 'BIOC 302 · Lesson 4: Stem cells and tissues',
          lines: [
            'A stem cell renews itself and can specialize',
            'Potency: how many cell types it can make',
            'Same DNA, different genes switched on',
            'Cells form tissues; tissues form organs',
          ],
        },
      },
      {
        say: 'A stem cell has two powers. It can divide to make more of itself (self-renewal), and it can produce cells that go on to specialize (differentiation).',
        board: {
          title: 'The potency ladder',
          lines: [
            'Totipotent: a whole organism (the zygote)',
            'Pluripotent: any body cell type (embryonic stem cells)',
            'Multipotent: a family of types (blood stem cells)',
            'Unipotent: one type only',
          ],
        },
      },
      { say: 'Adult tissues keep multipotent stem cells for repair. Gut lining is replaced within about a week. Red blood cells last about 120 days.' },
      {
        say: 'A stem cell lives in a niche, a neighborhood whose signals keep it a stem cell. In the gut they sit at the bottom of pits.',
      },
      {
        check: {
          ask: 'A cell can become muscle, nerve or skin, but cannot form the placenta. Which term fits best?',
          replies: [
            'Totipotent',
            'Unipotent',
            'Pluripotent',
            'Multipotent',
          ],
          right: 2,
          why: 'It can make any body cell type, so it is pluripotent. Totipotent cells can also make the placenta. A multipotent cell is limited to one family, such as blood cells.',
        },
      },
      {
        say: 'Specializing means switching genes on or off, not losing DNA. Transcription factors set the program. Chemical tags keep it locked in.',
        board: {
          title: 'Differentiation',
          lines: [
            'Same genome in every cell',
            'Transcription factors turn on the cell’s own genes',
            'Epigenetic tags (DNA methylation, histone changes) lock it',
            'Evidence: Dolly the sheep, cloned from an adult cell nucleus',
          ],
        },
      },
      {
        say: 'In 2006 Shinya Yamanaka showed the lock can be picked. Four factors (Oct4, Sox2, Klf4, c-Myc) reset mouse cells. Human skin followed in 2007.',
        board: {
          title: 'iPS cells',
          lines: [
            'Induced pluripotent stem cells (Yamanaka 2006; Nobel 2012)',
            'Adult cell + four factors → pluripotent again',
            'Uses: a patient’s disease in a dish, drug testing',
            'Risk: reprogramming can cause tumors; still developing',
          ],
        },
      },
      { say: 'In the clinic that means a cell from a patient’s skin can become heart cells in a dish, to test whether a drug is safe for that person.' },
      {
        lab: {
          title: 'Spin a tube of blood',
          at: 2,
          intro: 'Come over to the centrifuge. A tube of blood has been spun hard. Blood is a tissue, and every cell in it comes from stem cells in bone marrow.',
          steps: [
            {
              do: 'Look at the top layer',
              see: 'A clear pale-yellow layer fills the top. That is plasma, mostly water with proteins and salts. It makes up a little over half the tube.',
            },
            {
              do: 'Find the thin white band',
              see: 'Below the plasma is a very thin whitish line, the buffy coat. It holds white blood cells and platelets.',
            },
            {
              do: 'Read the red layer',
              ask: 'The red layer fills 45 mm of a 100 mm column. What is the hematocrit?',
              replies: ['55%', '4.5%', '45%'],
              right: 2,
              why: 'Hematocrit is the share of the blood volume that is red cells: 45 of 100 is 45%. A typical adult falls roughly between 36% and 50%, depending on sex.',
            },
            {
              do: 'Ask why red cells sink to the bottom',
              ask: 'Why are the red cells at the bottom, and plasma on top?',
              replies: [
                'Red cells are denser than plasma and white cells',
                'Red cells are the largest cells in blood',
                'Plasma is lighter because it contains no water',
              ],
              right: 0,
              why: 'The spin sorts by density. Red cells are packed with hemoglobin, so they are the densest. Plasma is mostly water and the lightest.',
            },
            {
              do: 'Think about where stem cells are',
              see: 'Blood stem cells are very rare in this tube. Most stay in the bone marrow. Doctors can collect them from marrow, from cord blood, or from blood after a drug coaxes them out.',
            },
          ],
          record: 'In your own words: which layer would a doctor sample to count white cells, and why would the tube not show blood stem cells well?',
          after: 'Plasma, buffy coat, red cells: you have just seen three tissue components sorted by weight.',
        },
      },
      {
        solve: {
          title: 'Making red cells',
          prompt: 'Suppose a body holds 24 trillion red cells, each living 120 days, and the number stays constant. About how many new red cells per second, in millions?',
          answer: 2.3,
          tolerance: 0.1,
          unit: 'million per second',
          hints: [
            'Replacement per second = total cells ÷ lifespan in seconds. First work out 120 days in seconds (120 × 24 × 3600).',
            '120 × 86,400 = 10,368,000 seconds. Divide 24,000,000,000,000 by that.',
          ],
          solution: '120 days × 86,400 s/day = 10,368,000 s. 24 trillion ÷ 10.368 million s ≈ 2.3 million per second. Your marrow makes about that many red cells every second, all from stem cells.',
          after: 'Millions a second, all day, all year. Stem cells are quiet and extremely busy.',
        },
      },
      {
        say: 'The cells then form tissues. There are four basic kinds, and every organ is a mix of them.',
        board: {
          title: 'The four tissue types',
          lines: [
            'Epithelial: covers surfaces and lines cavities (skin, gut)',
            'Connective: supports and links (blood, bone, fat, cartilage)',
            'Muscle: contracts (skeletal, cardiac, smooth)',
            'Nervous: sends signals (neurons and support cells)',
          ],
        },
      },
      {
        say: 'Cells in a tissue hold together with junctions. Tight junctions seal a lining, desmosomes rivet cells, gap junctions let ions pass.',
      },
      {
        check: {
          ask: 'In the heart, a wave of electrical signal spreads quickly from one muscle cell to the next. Which junction mainly allows that?',
          replies: [
            'Tight junctions',
            'Gap junctions',
            'Desmosomes',
            'Hemoglobin channels',
          ],
          right: 1,
          why: 'Gap junctions are small channels between neighboring cells that let ions and signals pass, so heart cells beat together. Desmosomes hold cells together mechanically.',
        },
      },
      {
        say: 'Now medicine. Real treatments: marrow transplants for leukemia, grown skin for burns, and, since 2023, gene-edited cells for sickle cell disease.',
      },
      {
        say: 'Be careful. Many clinics sell unproven stem cell injections. The FDA warns most stem cell products need approval. Ask what trial proves it.',
        board: {
          title: 'Is the stem cell therapy real?',
          lines: [
            'Is it approved, or inside a registered clinical trial?',
            'Is there published evidence in people?',
            'Who pays whom? Be wary of paying to join a trial',
            'Does it promise to cure many unrelated diseases?',
          ],
        },
      },
      {
        note: {
          prompt: 'A clinic offers a stem cell injection for arthritis. Write the first three questions you would ask before saying yes.',
          example: 'Is it FDA-approved or in a registered trial? What do the results show in people? What does it cost, and who is doing the injection?',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: stem cells renew and specialize, genes decide the type, tissues are built from types, and real therapy has evidence.' },
    ],
    recap: [
      'Stem cells renew themselves and make specialized cells. Potency runs from totipotent to pluripotent, multipotent and unipotent.',
      'Cells specialize by switching genes on and off, not by losing DNA. iPS cells are adult cells reprogrammed to be pluripotent.',
      'The four tissue types are epithelial, connective, muscle and nervous; junctions hold cells together.',
      'Real stem cell therapies exist, such as marrow transplant. Ask whether a clinic’s claim is approved or in a trial.',
    ],
    words: [
      { term: 'stem cell', means: 'a cell that can renew itself and produce specialized cells' },
      { term: 'pluripotent', means: 'able to become any body cell type' },
      { term: 'multipotent', means: 'able to become several related cell types' },
      { term: 'differentiation', means: 'a cell becoming specialized by switching certain genes on' },
      { term: 'iPS cell', means: 'an adult cell reprogrammed into a pluripotent stem cell' },
      { term: 'niche', means: 'the local surroundings that keep a stem cell a stem cell' },
      { term: 'tissue', means: 'a group of similar cells doing one job together' },
    ],
    homework: {
      deed: 'Check one stem cell claim against the evidence',
      how: 'Search for a clinic that advertises stem cell treatment for any condition. Find its claim, then look for the condition on the FDA’s stem cell page and on ClinicalTrials.gov. Write three lines: the claim, what evidence you found, and your verdict.',
      link: 'https://www.closerlookatstemcells.org/',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bioc302-5',
    title: 'Practice: IV fluids and tonicity',
    minutes: 13,
    goals: [
      'Tell osmolarity from tonicity and spot the solution that fools you',
      'Work out the osmolarity of a real IV fluid from its label',
      'Predict a cell’s new volume when it moves to a new solution',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In lesson one you met osmosis. Now we use it on the fluids hospitals hang every day, and on the traps that catch good students.',
        board: {
          title: 'BIOC 302 · Lesson 5: Fluids and tonicity',
          lines: [
            'Unit 2: the same ideas on harder, real cases',
            'Osmolarity counts the particles in a liter',
            'Tonicity asks what a cell in it will do',
            'Then you work three IV fluid cases yourself',
          ],
        },
      },
      { say: 'Here is the most common mistake. Osmolarity and tonicity sound alike, but they answer two different questions.' },
      {
        say: 'Osmolarity is chemistry: count the dissolved particles. Tonicity is biology: only the particles that cannot cross the membrane hold water out.',
        board: {
          title: 'Two different questions',
          lines: [
            'Osmolarity: dissolved particles per liter',
            'Tonicity: will a cell swell, shrink or stay the same?',
            'Particles that cross the membrane do not hold water out',
            'Same osmolarity can mean a different tonicity',
          ],
        },
      },
      { say: 'Urea is the classic case. A urea solution at 300 mOsm matches blood on paper. But urea slips into cells, water follows it, and red cells burst.' },
      {
        check: {
          ask: 'Red cells are put in 300 mOsm/L urea, which can cross their membrane. What happens to them?',
          replies: [
            'Nothing: the solution matches blood',
            'They swell and burst: urea enters and water follows it',
            'They shrink: urea pulls water out of them',
          ],
          right: 1,
          why: 'Urea crosses the membrane, so it holds no water out. Once inside it draws water after it. The solution is iso-osmotic on paper but hypotonic to the cell.',
        },
      },
      {
        say: 'Now a worked example from a real bag. Half-normal saline is 0.45% sodium chloride. Watch the three steps, because you will do the next one.',
        board: {
          title: 'Worked example: half-normal saline',
          lines: [
            '0.45% NaCl = 4.5 g per liter',
            '4.5 ÷ 58.44 = 0.077 mol/L of NaCl',
            'Two ions each: 0.154 osmol/L = 154 mOsm/L',
            'Plasma is about 290, so half-normal saline is hypotonic',
          ],
        },
      },
      { say: 'Grams per liter, then moles, then times the number of particles. Forgetting to double for NaCl is the mistake I see most often.' },
      {
        solve: {
          title: 'Your turn: 3% saline',
          prompt: 'Hypertonic saline is 3% NaCl (3 g per 100 mL). Hospitals use it for dangerous brain swelling. NaCl is 58.44 g/mol and gives 2 ions. What is its osmolarity in mOsm/L?',
          answer: 1027,
          tolerance: 10,
          unit: 'mOsm/L',
          hints: [
            '3 g per 100 mL is 30 g per liter. Divide by 58.44 to get moles per liter.',
            '30 ÷ 58.44 = 0.513 mol/L. Double it for two ions and turn osmoles into milliosmoles.',
          ],
          solution: '30 g/L ÷ 58.44 g/mol = 0.513 mol/L. Two ions: 1.027 osmol/L = about 1027 mOsm/L, roughly three and a half times plasma. That is why it pulls water out of swollen brain cells.',
          after: 'Right. A powerful fluid, given slowly and watched closely.',
        },
      },
      { say: 'Now the trap in the bag. Five percent dextrose in water, D5W, is close to isotonic as it runs in, so red cells in the line are safe.' },
      { say: 'But the body takes up and burns the glucose within hours. What is left is plain water, which spreads into every cell. In the body, D5W acts hypotonic.' },
      {
        check: {
          ask: 'A patient’s brain is swollen. Which fluid would make the swelling worse?',
          replies: [
            '3% saline',
            'D5W, because it ends up as free water',
            '0.9% saline',
          ],
          right: 1,
          why: 'Once the glucose is used, D5W leaves water with no solute, and the water moves into cells, brain cells included. 3% saline pulls water out; 0.9% is close to neutral.',
        },
      },
      {
        say: 'Last, size. A cell keeps its solute and lets water move until inside matches outside. That gives a simple rule for the new volume.',
        board: {
          title: 'Cell volume follows the outside',
          lines: [
            'The cell keeps its solute; only water moves',
            'At balance: inside osmolarity = outside osmolarity',
            'New volume = old volume × (old osm ÷ new osm)',
            'Real cells differ a little: treat it as an estimate',
          ],
        },
      },
      { say: 'One worked. A 90 fL red cell at 300 mOsm goes into 360 mOsm. 90 × 300 ÷ 360 = 75 fL. Stronger outside, smaller cell.' },
      {
        solve: {
          title: 'A cell in a weaker solution',
          prompt: 'A 90 fL red cell sits in plasma at 300 mOsm/L and is moved to a 200 mOsm/L salt solution that cannot cross its membrane. Treating it as an ideal osmometer, what is its new volume in fL?',
          answer: 135,
          unit: 'fL',
          hints: [
            'Weaker outside means water goes in, so the answer must be bigger than 90.',
            'New volume = 90 × 300 ÷ 200.',
          ],
          solution: '90 fL × (300 ÷ 200) = 90 × 1.5 = 135 fL. The cell swells by half. In the hospital osmotic fragility test, normal red cells begin to burst in salt near 0.45%.',
          after: 'Good. Always ask first: should it be bigger or smaller?',
        },
      },
      { say: 'That is your self-check every time. Weaker outside means a bigger cell. If your number shrank, you divided the wrong way round.' },
      {
        explain: {
          ask: 'In your own words: why can two solutions with the same osmolarity do opposite things to a red cell?',
          look: ['cross', 'membrane', 'urea', 'tonicity', 'water'],
          model: 'Osmolarity counts every particle, but only particles that cannot cross the membrane hold water outside the cell. A salt solution at 300 mOsm leaves red cells alone. A urea solution at 300 mOsm lets urea into the cell, water follows, and the cells swell and burst.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: count particles for osmolarity, ask what cannot cross for tonicity, and check which way the cell should move before you trust a number.' },
    ],
    recap: [
      'Osmolarity counts dissolved particles. Tonicity depends only on the particles that cannot cross the membrane.',
      'To get osmolarity: grams per liter, divide by molar mass, multiply by the particles each unit gives. 0.45% NaCl is 154 mOsm/L.',
      'D5W is near isotonic in the bag but acts hypotonic in the body once the glucose is used.',
      'New cell volume ≈ old volume × old osmolarity ÷ new osmolarity. Check the direction before you trust it.',
    ],
    words: [
      { term: 'osmolarity', means: 'the number of osmoles of dissolved particles in a liter of solution' },
      { term: 'iso-osmotic', means: 'having the same osmolarity as another fluid, whatever a cell does in it' },
      { term: 'half-normal saline', means: '0.45% sodium chloride, about 154 mOsm/L, hypotonic to blood' },
      { term: 'D5W', means: '5% dextrose in water; near isotonic in the bag, free water once the glucose is used' },
      { term: 'osmotic fragility test', means: 'a lab test of how easily red cells burst in weaker salt solutions' },
    ],
    homework: {
      deed: 'Classify three real IV fluids by tonicity from their labels',
      how: 'On DailyMed, look up the labels for 0.9% Sodium Chloride, 0.45% Sodium Chloride and Lactated Ringer’s. Each label prints its osmolarity in mOsmol/L. For each, write the number, whether it is isotonic, hypotonic or hypertonic to plasma (about 290), and one line on why. Check one of the numbers yourself with the grams-per-liter method.',
      link: 'https://dailymed.nlm.nih.gov/dailymed/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bioc302-6',
    title: 'Practice: receptors, doses and drug action',
    minutes: 13,
    goals: [
      'Calculate how many receptors a drug fills at a given concentration',
      'Tell an agonist, a partial agonist and an antagonist apart from their effects',
      'Read a dose-response curve and avoid the usual mistakes with it',
    ],
    steps: [
      {
        say: 'In lesson two you followed a signal through a cell. Today we put numbers on the first step: how tightly a drug grabs its receptor.',
        board: {
          title: 'BIOC 302 · Lesson 6: Receptors and doses',
          lines: [
            'Kd: the concentration that fills half the receptors',
            'Lower Kd = tighter binding = higher affinity',
            'Agonist, partial agonist, antagonist',
            'Dose-response curves are drawn on a log scale',
          ],
        },
      },
      {
        say: 'Binding follows one simple formula. The fraction of receptors filled is the drug concentration over the concentration plus the Kd.',
        board: {
          title: 'Receptor occupancy',
          lines: [
            'Fraction filled = [L] ÷ ([L] + Kd)',
            '[L] = Kd → 1 ÷ 2 = 50% filled',
            '[L] = 9 × Kd → 9 ÷ 10 = 90% filled',
            'Ten times more drug does not mean ten times more effect',
          ],
        },
      },
      { say: 'Mistake one: reading Kd backward. A drug with a Kd of 1 nanomolar binds a thousand times tighter than one at 1 micromolar. Small Kd, strong grip.' },
      {
        solve: {
          title: 'How many receptors are filled?',
          prompt: 'A drug binds its receptor with a Kd of 4 nM. At a concentration of 12 nM, what percent of the receptors are filled?',
          answer: 75,
          unit: '%',
          hints: [
            'Use fraction = [L] ÷ ([L] + Kd).',
            '12 ÷ (12 + 4) = 12 ÷ 16.',
          ],
          solution: '12 ÷ (12 + 4) = 12 ÷ 16 = 0.75, so 75% of the receptors are filled. Three times the Kd fills 75%, not three times the 50% you get at the Kd.',
          after: 'Right. Occupancy rises fast at first, then flattens near full.',
        },
      },
      {
        check: {
          ask: 'Drug A has a Kd of 2 nM; drug B has a Kd of 200 nM at the same receptor. Which is true?',
          replies: [
            'B binds more tightly, because its number is bigger',
            'A binds about 100 times more tightly',
            'They bind equally; Kd only measures speed',
          ],
          right: 1,
          why: 'Kd is the concentration needed to fill half the receptors. A needs only 2 nM, B needs 200 nM, so A has about 100 times the affinity.',
        },
      },
      {
        say: 'Filling a receptor is not the same as switching it on. What a drug does once bound is its efficacy, and it sorts drugs into three kinds.',
        board: {
          title: 'What a drug does once bound',
          lines: [
            'Full agonist: switches it fully on (morphine at μ-opioid)',
            'Partial agonist: partly on, with a ceiling (buprenorphine)',
            'Antagonist: binds, does nothing, blocks others (naloxone)',
            'Affinity = how tight; efficacy = how much it turns on',
          ],
        },
      },
      { say: 'Naloxone reverses an opioid overdose because it binds the receptor tightly and does nothing, pushing the opioid off. It saves lives every day.' },
      { say: 'Buprenorphine has a ceiling. Past a certain dose its effect on breathing stops rising, which is part of why it is used to treat opioid use disorder.' },
      {
        say: 'Now the curve. Plot response against the log of the dose and you get an S shape. The dose giving half the top response is the EC50.',
        board: {
          title: 'Reading a dose-response curve',
          lines: [
            'x-axis: log of dose; y-axis: % of the top response',
            'EC50: the dose that gives half the top response',
            'Further left = more potent; higher top = more efficacy',
            'Competitive antagonist: same top, curve shifts right',
          ],
        },
      },
      { say: 'Mistake number two: confusing potency and efficacy. A drug can be potent, working at tiny doses, yet weak at its best. They are separate questions.' },
      {
        check: {
          ask: 'With a competitive antagonist present, the agonist’s curve moves to the right but reaches the same top. What does that mean?',
          replies: [
            'More agonist is needed, but enough of it still gives the full effect',
            'The agonist can never reach its full effect again',
            'The antagonist has made the agonist a partial agonist',
          ],
          right: 0,
          why: 'A competitive antagonist fights for the same site. Add more agonist and it outcompetes the blocker, so the top is the same but needs a higher dose: a right shift.',
        },
      },
      { say: 'This is why a drug’s label dose is chosen with care. Past the point where most receptors are full, more drug adds side effects, not benefit.' },
      { say: 'One on your own now. Two drugs act on the same receptor. Use the occupancy formula on the weaker one at a low dose.' },
      {
        solve: {
          title: 'The weak binder at a low dose',
          prompt: 'Drug B has a Kd of 20 nM. A patient’s blood level is 2 nM. What percent of the receptors does B fill? Give one decimal place.',
          answer: 9.1,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Fraction = 2 ÷ (2 + 20).',
            '2 ÷ 22 = 0.0909. Multiply by 100.',
          ],
          solution: '2 ÷ (2 + 20) = 2 ÷ 22 = 0.091, so about 9.1% of the receptors are filled. At a concentration ten times below its Kd, a drug fills only about a tenth of its targets.',
        },
      },
      { say: 'Last, the body answers back. Keep a receptor switched on for weeks and the cell pulls receptors in. That is one root of tolerance.' },
      {
        note: {
          prompt: 'Write the difference between affinity, efficacy and potency in one line each, with one drug as an example of each.',
          example: 'Affinity: how tightly it binds (naloxone, very tight). Efficacy: how far it turns the receptor on (buprenorphine, partly). Potency: how little is needed (fentanyl).',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: occupancy is [L] over [L] plus Kd, small Kd means tight binding, and efficacy and potency are two different things.' },
    ],
    recap: [
      'Fraction of receptors filled = [L] ÷ ([L] + Kd). At [L] equal to Kd, half are filled.',
      'A smaller Kd means tighter binding. Affinity, efficacy and potency are separate questions.',
      'Full agonists switch a receptor fully on, partial agonists partly, antagonists not at all; naloxone blocks opioids.',
      'A competitive antagonist shifts the dose-response curve to the right without lowering its top.',
    ],
    words: [
      { term: 'Kd', means: 'the dissociation constant: the concentration that fills half the receptors' },
      { term: 'affinity', means: 'how tightly a drug binds its receptor' },
      { term: 'efficacy', means: 'how fully a bound drug switches its receptor on' },
      { term: 'partial agonist', means: 'a drug that switches a receptor only partly on, with a ceiling effect' },
      { term: 'EC50', means: 'the dose or concentration that gives half the top response' },
      { term: 'tolerance', means: 'a smaller response to the same dose after repeated use' },
    ],
    homework: {
      deed: 'Sketch two dose-response curves and label EC50, potency and efficacy',
      how: 'On paper or in a spreadsheet, draw response (0–100%) against log dose for a full agonist with an EC50 of 10 nM. On the same axes draw it again with a competitive antagonist present (shifted right, same top) and a partial agonist (top at 50%). Label each EC50 and write two lines on what each curve means. Use the open textbook’s pharmacology chapter if you need a model.',
      link: 'https://openstax.org/details/books/pharmacology',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bioc302-7',
    title: 'Practice: reading cell cycle and growth data',
    minutes: 14,
    goals: [
      'Read a DNA-content histogram and say where cells are stuck',
      'Work out a doubling time from two cell counts',
      'Compare dividing cells in two tissues without biased counting',
    ],
    steps: [
      {
        say: 'In lesson three you learned the cell cycle as a diagram. Labs see it as data. Today you read that data and catch the mistakes people make with it.',
        board: {
          title: 'BIOC 302 · Lesson 7: Cycle and growth data',
          lines: [
            'DNA content tells you the phase of each cell',
            'Doubling time tells you how fast a culture grows',
            'Mitotic counts compare tissues',
            'Bias hides in how you choose what to count',
          ],
        },
      },
      {
        say: 'A flow cytometer measures the glow of each cell’s stained DNA, thousands a second. G1 cells glow at one level; G2 and M cells glow twice as bright.',
        board: {
          title: 'The DNA-content histogram',
          lines: [
            'First tall peak: G1 cells (2N DNA)',
            'Second peak at twice the glow: G2 and M (4N)',
            'Between the peaks: S phase, partway copied',
            'A peak that grows tells you where cells are stuck',
          ],
        },
      },
      { say: 'Drugs leave fingerprints. Paclitaxel jams the spindle, so cells pile up in M and the 4N peak grows. Palbociclib blocks CDK4/6, so the G1 peak grows.' },
      {
        check: {
          ask: 'After a drug, the G1 peak shrinks and the 4N peak becomes the tallest. Where are the cells stuck?',
          replies: [
            'In G1, before copying DNA',
            'In G2 or mitosis, after copying DNA',
            'They are dying in G0',
          ],
          right: 1,
          why: 'A 4N peak holds cells with doubled DNA that have not yet divided: G2 or M. A spindle poison such as paclitaxel does this. A G1 block would grow the first peak.',
        },
      },
      { say: 'A trap: a 4N peak cannot tell G2 from M by DNA alone. Labs add a second stain, such as phospho-histone H3, to pick out the cells in mitosis.' },
      {
        say: 'Now growth. A culture in its fast phase doubles at a steady pace. Count the cells twice and you can work out the doubling time.',
        board: {
          title: 'Doubling time',
          lines: [
            'N = N₀ × 2 ^ (t ÷ Td)',
            'Number of doublings = log₂(N ÷ N₀)',
            'Td = time ÷ number of doublings',
            'Count only in the fast, steady phase of growth',
          ],
        },
      },
      { say: 'Why a steady phase? A new flask starts slowly while cells settle, and a full one slows as space and food run out. Only the middle stretch is fair.' },
      { say: 'Worked example. 2 × 10⁵ cells become 8 × 10⁵ in 48 hours. That is fourfold, two doublings, so the doubling time is 48 ÷ 2 = 24 hours.' },
      {
        solve: {
          title: 'Your turn: a doubling time',
          prompt: 'A flask starts with 1 × 10⁵ cancer cells. After 60 hours you count 8 × 10⁵. Assuming steady growth, what is the doubling time in hours?',
          answer: 20,
          unit: 'hours',
          hints: [
            '8 × 10⁵ ÷ 1 × 10⁵ = 8. How many doublings make 8?',
            '2 × 2 × 2 = 8, so three doublings in 60 hours.',
          ],
          solution: 'The cells grew eightfold: log₂ 8 = 3 doublings. 60 hours ÷ 3 = 20 hours per doubling.',
          after: 'Good. If the flask had filled up and slowed, this number would be wrong: count early.',
        },
      },
      {
        say: 'Now a tissue instead of a flask. In a biopsy you cannot count growth over time, so you count the cells caught dividing right now.',
        board: {
          title: 'Counting fairly',
          lines: [
            'Same stain and the same magnification for every slide',
            'Choose fields by a rule set before you look',
            'Count the same number of fields on each slide',
            'Write the rule down beside the numbers',
          ],
        },
      },
      {
        lab: {
          title: 'Mitoses in normal and tumor tissue',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz has two stained slides: normal colon lining and a colon tumor. We will count dividing cells fairly.',
          steps: [
            {
              do: 'Scan the normal slide at low power',
              see: 'Neat tube-shaped glands line up side by side. A few dark dividing cells sit at the bottoms of the glands, where the stem cells live.',
            },
            {
              do: 'Scan the tumor slide at low power',
              see: 'The glands are crowded, irregular and fused. Dark dividing cells are scattered all through them, not only at the bottoms.',
            },
            {
              do: 'Choose where to count',
              ask: 'You will count mitoses in ten fields. Which choice gives a fair comparison between the slides?',
              replies: [
                'Count only the busiest-looking spots on the tumor slide',
                'Use the same rule for both: the same number of fields, by a set pattern',
                'Count the tumor at high power and the normal slide at low power',
              ],
              right: 1,
              why: 'Picking the busiest spots on one slide only builds in bias. Use the same magnification and a set rule for choosing fields on both. Pathologists state which method they used.',
            },
            {
              do: 'Count ten fields on each slide',
              see: 'Normal lining: 6 mitoses in ten fields. Tumor: 42 mitoses in ten fields, several with odd, three-way spindles.',
            },
            {
              do: 'Compare the counts',
              ask: 'What is the fairest one-line summary?',
              replies: [
                'The tumor had seven times as many mitoses per ten fields',
                'The tumor is proven to be cancer because of the count',
                'Both are normal, since both have dividing cells',
              ],
              right: 0,
              why: '42 ÷ 6 = 7, counted the same way. A count is one piece of evidence; a diagnosis rests on the whole picture, read by a pathologist.',
            },
          ],
          record: 'In your own words: why must both slides be counted by the same rule before you compare them?',
          after: 'That is a mitotic count, and pathologists use it to grade several kinds of tumor.',
        },
      },
      {
        check: {
          ask: 'A student counts only the five busiest fields on the tumor slide and five random fields on the normal one. What is the problem?',
          replies: [
            'Nothing; tumors are always busier',
            'Too few fields to count at all',
            'The choice of fields was biased, so the comparison is unfair',
          ],
          right: 2,
          why: 'Choosing fields by how busy they look adds bias in one direction. Use one rule for both slides, or count blind, before comparing.',
        },
      },
      { say: 'Better still, count blind: someone covers the slide labels so you do not know which is which until the counts are written down.' },
      { say: 'Two more traps. A cell count from an overgrown flask underestimates growth. And a fast-growing tumor is not always the most dangerous one.' },
      {
        explain: {
          ask: 'In your own words: a drug makes the 4N peak grow and the cell count stop rising. What might it be doing, and how would you check?',
          look: ['G2', 'mitosis', 'stuck', 'spindle', 'stain'],
          model: 'The cells have copied their DNA but are not dividing, so they are stuck in G2 or mitosis, which is why the count stops rising. A spindle poison would do this. To tell G2 from M, I would add a mitosis stain such as phospho-histone H3, or look for condensed chromosomes under the microscope.',
        },
      },
      { pause: PAUSE },
      { say: 'In a real lab these numbers go into a notebook and a spreadsheet the same day, with the date, the flask and the method. You will do that at home.' },
      { say: 'To sum up: the DNA histogram says where cells are, doublings give growth speed, and the same counting rule on every sample keeps you honest.' },
    ],
    recap: [
      'On a DNA histogram G1 cells sit at 2N, G2 and M at 4N, S phase in between. A growing peak shows where cells are stuck.',
      'Doubling time = time ÷ number of doublings, with doublings = log₂ of the fold increase. Count in the steady growth phase.',
      'Compare tissues only with the same counting rule; choosing busy fields builds in bias.',
    ],
    words: [
      { term: 'flow cytometry', means: 'measuring stained cells one at a time as they stream past a laser' },
      { term: '4N peak', means: 'cells with doubled DNA that have not yet divided: G2 and M' },
      { term: 'doubling time', means: 'how long a growing population takes to double' },
      { term: 'mitotic count', means: 'the number of dividing cells in a set area or number of fields' },
      { term: 'sampling bias', means: 'a skew that comes from how the things counted were chosen' },
    ],
    homework: {
      deed: 'Work out a doubling time from real growth data and graph it',
      how: 'In a spreadsheet, enter these counts of a culture: 0 h 50,000; 24 h 100,000; 48 h 210,000; 72 h 390,000; 96 h 520,000. Plot count against time, then log₂(count) against time. Find the hours where the log line is straight, work out the doubling time from them, and write two lines on why the last point bends.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bioc302-8',
    title: 'Practice: counting stem cells and checking viability',
    minutes: 14,
    goals: [
      'Count cells on a hemocytometer and turn the count into cells per mL',
      'Work out viability with trypan blue and catch common counting errors',
      'Use surface markers to say how far along a blood cell has specialized',
    ],
    steps: [
      {
        say: 'In lesson four you met stem cells. Anyone who grows or transplants them must first count them. Today you count, the way a lab does it every morning.',
        board: {
          title: 'BIOC 302 · Lesson 8: Counting cells',
          lines: [
            'The hemocytometer: a glass slide with a counting grid',
            'Trypan blue: dead cells stain, live cells stay clear',
            'Cells per mL and percent alive',
            'Markers tell a stem cell from a specialized one',
          ],
        },
      },
      {
        say: 'A hemocytometer has a grid etched in glass. Each large corner square holds exactly 0.1 microliters under the cover slip. That is the trick.',
        board: {
          title: 'From a count to cells per mL',
          lines: [
            'Each large square holds 0.1 µL = 10⁻⁴ mL',
            'Cells per mL = average per square × 10⁴ × dilution',
            'Count at least four squares; aim for 20–100 a square',
            'Edge rule: count cells on top and left lines, not the others',
          ],
        },
      },
      { say: 'Trypan blue is a dye that a healthy membrane keeps out. Dead cells have leaky membranes, so they turn blue. Live cells stay bright and clear.' },
      { say: 'Worked example. Cells mixed 1 to 1 with trypan blue: a dilution of 2. Four squares hold 160 clear cells, 40 a square. 40 × 10⁴ × 2 = 8 × 10⁵ per mL.' },
      {
        lab: {
          title: 'A trypan blue count',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz mixed a sample of cultured cells 1 to 1 with trypan blue and loaded the hemocytometer.',
          steps: [
            {
              do: 'Find the grid at low power',
              see: 'A bright grid of lines appears with nine large squares. The four corner squares are each split into sixteen smaller ones. Round cells are scattered evenly.',
            },
            {
              do: 'Count the four corner squares',
              see: 'Clear cells: 52, 48, 55 and 45. Blue cells: 6, 4, 7 and 3. You counted cells touching the top and left lines and skipped those on the bottom and right.',
            },
            {
              do: 'Work out the live count',
              ask: 'Clear cells total 200 over four squares, and the dilution was 2. How many live cells per mL?',
              replies: ['5 × 10⁵ per mL', '1 × 10⁶ per mL', '2 × 10⁶ per mL'],
              right: 1,
              why: '200 ÷ 4 = 50 per square. 50 × 10⁴ = 5 × 10⁵, then × 2 for the dye: 1 × 10⁶ live cells per mL.',
            },
            {
              do: 'Work out the viability',
              ask: 'There were 200 clear and 20 blue cells. What is the viability?',
              replies: ['About 91%', '90% exactly, since 20 are dead', '10%'],
              right: 0,
              why: 'Viability = live ÷ total = 200 ÷ 220 = 0.909, about 91%. Divide by all the cells counted, not by the live ones alone.',
            },
          ],
          record: 'In your own words: why do you count cells on two edges of a square but not the other two?',
          after: 'Labs do exactly this before seeding cells or releasing a stem cell product. A count you can trust is where every experiment starts.',
        },
      },
      { say: 'Notice what you just did. You checked the dilution, you used the edge rule and you divided by all cells for viability. That is the whole method.' },
      { say: 'Now the mistakes. A count too high or too low is usually the sample, not the arithmetic. Cells settle in a tube within a minute.' },
      {
        check: {
          ask: 'A count looks far too high, and the cells sit in clumps. Which is the most likely fix?',
          replies: [
            'Count only the large clumps',
            'Mix the sample gently but well, then reload the slide',
            'Use fewer squares so you finish faster',
          ],
          right: 1,
          why: 'Clumps make counting unreliable and cells settle in the tube. Mixing gently and loading again gives an even spread. More squares, not fewer, makes the count better.',
        },
      },
      {
        solve: {
          title: 'Your own count',
          prompt: 'You dilute cells 1 to 4 in trypan blue (a dilution of 5). Across four large squares you count 120 clear cells and 30 blue cells. How many live cells per mL? Give the answer in millions.',
          answer: 1.5,
          tolerance: 0.02,
          unit: 'million per mL',
          accept: ['1.5 million', '1500000'],
          hints: [
            'Average live cells per square = 120 ÷ 4 = 30.',
            '30 × 10⁴ × 5 = 1,500,000 per mL.',
          ],
          solution: '120 ÷ 4 = 30 a square. 30 × 10⁴ = 3 × 10⁵ per mL in the chamber, × 5 for the dilution = 1.5 × 10⁶ live cells per mL. Viability = 120 ÷ 150 = 80%.',
          after: 'Right, and 80% alive is worth noting before you seed them.',
        },
      },
      {
        say: 'Now markers. Specialized cells wear different surface proteins, named by CD numbers. Antibodies with dyes find them, often in a flow cytometer.',
        board: {
          title: 'Reading blood cell markers',
          lines: [
            'CD34: blood stem and early progenitor cells',
            'CD45: all white blood cells',
            'CD3: T cells · CD19: B cells',
            'CD14: monocytes · glycophorin A: red cell line',
          ],
        },
      },
      { say: 'As a blood cell specializes it loses CD34 and gains the marks of its final type. Two markers together can place a cell on the family tree.' },
      { say: 'Stem cell transplant teams count CD34-positive cells to decide whether a collection holds enough stem cells. We will use that number in unit three.' },
      {
        check: {
          ask: 'A cell carries CD3 but not CD34. What is it most likely to be?',
          replies: [
            'A blood stem cell',
            'A red blood cell',
            'A mature T cell',
          ],
          right: 2,
          why: 'CD3 marks T cells, and losing CD34 means it has moved well past the stem cell stage. Red cells carry glycophorin A instead.',
        },
      },
      {
        say: 'Here are the mistakes that ruin a count, so you can catch your own. Check this list before you write any number down.',
        board: {
          title: 'Checking your own count',
          lines: [
            'Did you mix before you loaded the slide?',
            'Were 20 to 100 cells in each square?',
            'Did you multiply by the dilution, once?',
            'Did viability divide by all cells, live and dead?',
          ],
        },
      },
      { say: 'The double counting of the dilution is the classic one. Write the dilution beside the count in your notebook so you can see whether you used it.' },
      {
        note: {
          prompt: 'Write the hemocytometer formula in your own words and the four checks you will run before you trust a count.',
          example: 'Live per mL = live per large square × 10,000 × dilution. Mixed? 20–100 a square? Dilution once? Viability over all cells?',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: a fixed volume makes counting work, trypan blue tells live from dead, and markers say how specialized a cell has become.' },
    ],
    recap: [
      'Each large hemocytometer square holds 0.1 µL. Cells per mL = average per square × 10⁴ × dilution.',
      'Trypan blue stains dead cells. Viability = live ÷ all cells counted.',
      'CD34 marks blood stem and progenitor cells; CD3, CD19 and CD14 mark mature white cell types.',
      'Mix, keep 20–100 cells a square, use the dilution once, and follow the edge rule.',
    ],
    words: [
      { term: 'hemocytometer', means: 'a thick glass slide with an etched grid holding a known volume, for counting cells' },
      { term: 'trypan blue', means: 'a dye kept out by live cells and taken up by dead ones' },
      { term: 'viability', means: 'the share of cells that are alive' },
      { term: 'CD marker', means: 'a numbered surface protein used to name a cell type' },
      { term: 'CD34', means: 'the surface marker of blood stem and early progenitor cells' },
    ],
    homework: {
      deed: 'Count dots in a grid at home and turn the count into a concentration',
      how: 'Draw a 4 × 4 grid of 2 cm squares on paper. Sprinkle a pinch of dry rice, poppy seeds or pepper over it. Count the grains in four corner squares by the top-and-left edge rule, twice. Treat each square as 0.1 µL and work out "grains per mL". Write down how much your two counts differed and why.',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bioc302-9',
    title: 'On the job: the cell culture room',
    minutes: 14,
    goals: [
      'Work the way a cell culture lab works: the hood, aseptic technique and the log',
      'Spot a contaminated culture and know why lines must be tested and authenticated',
      'Seed cells to a manager’s request and report it in a clear email',
    ],
    steps: [
      {
        say: 'Unit three is the work as people are paid to do it. Today you are a new research technician in a lab that grows human cells.',
        board: {
          title: 'BIOC 302 · Lesson 9: The cell culture room',
          lines: [
            'The case: your PI needs cells seeded for Monday',
            'The tools: biosafety cabinet, incubator, counter, log',
            'The risks: contamination, mix-ups, exposure',
            'The result: a short, exact email',
          ],
        },
      },
      { say: 'Here is the request from Dr. Osei, your principal investigator: “Please seed four dishes of HEK293 cells at 3 × 10⁵ cells each for Monday’s test.”' },
      {
        say: 'Human cell lines are usually handled at biosafety level 2. The work happens in a class II biosafety cabinet, which keeps the cells and you protected.',
        board: {
          title: 'Aseptic technique, the habits',
          lines: [
            'Lab coat, gloves; hood running before you start',
            'Wipe the surface and every bottle with 70% ethanol',
            'Work in the middle of the hood; never block the front grille',
            'One cell line in the hood at a time',
            'Fresh pipette every time; never pour from a bottle',
          ],
        },
      },
      { say: 'The rule of one line at a time exists because of a real disaster. For decades, HeLa cells quietly took over hundreds of other labs’ cultures.' },
      { say: 'So labs now authenticate lines by STR profiling, a DNA fingerprint, and check the ICLAC list of known misidentified lines before they publish.' },
      {
        check: {
          ask: 'Why work with only one cell line in the hood at a time?',
          replies: [
            'To save medium',
            'So one line cannot get into another’s flask unnoticed',
            'Because the hood can only hold one flask',
          ],
          right: 1,
          why: 'Cross-contamination between lines is a real and common error. One line at a time, with the hood wiped between them, keeps a fast-growing line out of a slow one.',
        },
      },
      {
        say: 'Before you count, look at the flasks. The medium holds phenol red, a color dye that tells you the pH, and the microscope tells you the rest.',
        board: {
          title: 'Reading a flask',
          lines: [
            'Red-pink medium: healthy pH',
            'Yellow and cloudy within a day: likely bacteria',
            'Purple-pink: too alkaline (cap too tight or old medium)',
            'Mycoplasma is invisible: test by PCR on a schedule',
          ],
        },
      },
      {
        lab: {
          title: 'Check the flasks before you work',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz has set out two flasks of the same line from the incubator. Check both before anything goes in the hood.',
          steps: [
            {
              do: 'Look at flask A by eye, then under the scope',
              see: 'Clear pink-red medium. Under the scope, flat cells cover about 80% of the surface, with small gaps between groups. The medium between them is clear.',
            },
            {
              do: 'Look at flask B by eye, then under the scope',
              see: 'The medium is yellow and cloudy. Under the scope, tiny dots shimmer and drift between the cells, far smaller than the cells themselves.',
            },
            {
              do: 'Decide what to do with flask B',
              ask: 'Flask B is cloudy, yellow and full of tiny moving dots. What do you do?',
              replies: [
                'Use it anyway; the cells still look attached',
                'Add more antibiotic and use it Monday',
                'Do not open it in the hood; bleach and discard it, and tell your PI',
              ],
              right: 2,
              why: 'That is bacterial contamination. Opening it spreads it. Labs bleach and discard it by their own procedure, log it, and tell the PI so the source can be found.',
            },
            {
              do: 'Judge flask A’s confluence',
              ask: 'Flask A is about 80% covered. Is it ready to split for seeding?',
              replies: [
                'Yes, it is near full and still growing well',
                'No, it must reach 100% first',
              ],
              right: 0,
              why: 'Most labs split at about 70–90% confluence. Left at 100%, many lines slow down, change or start to die.',
            },
          ],
          record: 'In your own words: what three things told you flask B was contaminated?',
          after: 'Good. Checking before you work is the cheapest step in the whole lab, and the one people skip.',
        },
      },
      { say: 'Notice the order: look, decide, then work. A contaminated flask opened in the hood can spoil every other flask that goes in after it.' },
      { say: 'Flask A it is. You detach the cells, count them on the hemocytometer from lesson eight, and get 6 × 10⁵ live cells per mL at 95% viability.' },
      {
        solve: {
          title: 'How much to seed?',
          prompt: 'Your PI wants four dishes at 3 × 10⁵ cells each. Your suspension has 6 × 10⁵ live cells per mL. How many mL of suspension do you need in total?',
          answer: 2,
          unit: 'mL',
          hints: [
            'Total cells = 4 × 3 × 10⁵ = 1.2 × 10⁶.',
            '1.2 × 10⁶ ÷ 6 × 10⁵ per mL.',
          ],
          solution: '4 dishes × 3 × 10⁵ = 1.2 × 10⁶ cells. 1.2 × 10⁶ ÷ 6 × 10⁵ per mL = 2 mL, so 0.5 mL into each dish, topped up with fresh medium.',
          after: 'Right. Mix the tube between dishes, or the last dish gets the most cells.',
        },
      },
      {
        say: 'Then the log. Every flask is labeled with the line, passage number, date and your initials. Lines drift after many passages, so that count matters.',
        board: {
          title: 'What goes in the culture log',
          lines: [
            'Line name and source; passage number',
            'Date, your initials, medium and lot number',
            'Count, viability, and what was seeded where',
            'Anything unusual, including a discarded flask',
          ],
        },
      },
      { say: 'HeLa holds an ethics lesson. The cells came from Henrietta Lacks in 1951, taken without her consent. Since 2013 her family has a voice in their use.' },
      {
        check: {
          ask: 'Which belongs in a cell culture log entry?',
          replies: [
            'Only the date',
            'The line, passage number, count, viability and anything unusual',
            'Your opinion of the experiment',
          ],
          right: 1,
          why: 'A log lets anyone trace a result back to the flask it came from: which line, which passage, how many cells and what went wrong.',
        },
      },
      {
        say: 'Last, the email. Your PI reads it between meetings, so the answer comes first and the facts follow.',
        board: {
          title: 'The update email',
          lines: [
            'Subject: HEK293 seeded for Monday (4 dishes)',
            'Done: 4 × 3 × 10⁵ cells, passage 18, 95% viable',
            'Problem: flask B contaminated; bleached and logged',
            'Next: mycoplasma test sent; hood cleaned',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why tell your PI about the contaminated flask, when the seeding was done without it?',
          look: ['source', 'other', 'contamination', 'spread', 'log'],
          model: 'The contamination came from somewhere: the incubator, a bottle of medium or someone’s technique. If nobody knows, it can spread to other people’s cultures and spoil their work. Telling the PI and logging it lets the lab find the source and protects everyone’s experiments.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: check before you work, one line at a time, count and log everything, and tell your PI the result and the problem in a short email.' },
    ],
    recap: [
      'Human cell lines are handled at biosafety level 2 in a class II biosafety cabinet, with aseptic technique and one line at a time.',
      'Yellow, cloudy medium means likely bacteria; mycoplasma is invisible and needs a scheduled test. Lines are authenticated by STR profiling.',
      'Seeding volume = cells wanted ÷ cells per mL. Log the line, passage, count and viability.',
      'Report the result first, then any problem and the next step.',
    ],
    words: [
      { term: 'biosafety cabinet', means: 'a ventilated hood that protects the cells, the worker and the room' },
      { term: 'aseptic technique', means: 'working so that no microbes get into a culture' },
      { term: 'confluence', means: 'how much of the dish’s surface the cells cover' },
      { term: 'passage number', means: 'how many times a culture has been split since it was started' },
      { term: 'STR profiling', means: 'a DNA fingerprint used to confirm a cell line is what it claims' },
      { term: 'mycoplasma', means: 'tiny bacteria without a wall that infect cultures invisibly' },
    ],
    homework: {
      deed: 'Write a one-page aseptic technique checklist from a real guide',
      how: 'Read the cell culture basics guide linked here (or any university biosafety page on cell culture). Write a one-page checklist in your own words: before, during and after hood work, and how to spot contamination. Then write a three-line update email to an imaginary PI about seeding four dishes, the answer first.',
      link: 'https://www.thermofisher.com/us/en/home/references/gibco-cell-culture-basics.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bioc302-10',
    title: 'On the job: reading a tumor pathology report',
    minutes: 14,
    goals: [
      'Follow a biopsy from the clinic to a pathology report',
      'Read HER2 and Ki-67 results and say what they mean for treatment',
      'Summarize a report for a care team in plain, private language',
    ],
    steps: [
      {
        say: 'Today you work in a hospital’s cancer center as a research assistant for the tumor board. Your job is to turn reports into clear summaries.',
        board: {
          title: 'BIOC 302 · Lesson 10: The pathology report',
          lines: [
            'The case: a breast biopsy before tumor board',
            'Biopsy → slides → stains → the pathologist’s report',
            'Markers: HER2 (lesson 3) and Ki-67',
            'The result: a one-paragraph summary for the team',
          ],
        },
      },
      { say: 'The case: a 52-year-old patient, a breast lump, a needle biopsy. The pathologist has signed the report. The team meets Thursday.' },
      {
        say: 'The tissue is fixed in formalin, set in wax, cut in thin slices and stained. The basic stain is H&E: nuclei purple-blue, the rest pink.',
        board: {
          title: 'From biopsy to report',
          lines: [
            'Fix in formalin; embed in paraffin wax',
            'Cut sections a few micrometers thick',
            'H&E: the shape and pattern of the cells',
            'Immunohistochemistry (IHC): stains one protein brown',
            'The pathologist reads, grades and signs',
          ],
        },
      },
      { say: 'A report has a set order: patient and specimen, the diagnosis, the grade, the markers, and a comment. Learn the order and you can read any of them.' },
      { say: 'Grade and stage are different. Grade is how abnormal the cells look under the microscope. Stage is how far the cancer has spread in the body.' },
      {
        check: {
          ask: 'A report says “grade 3”. What does that tell you?',
          replies: [
            'The cancer has spread to three organs',
            'The cells look very abnormal under the microscope',
            'It is the third biopsy',
          ],
          right: 1,
          why: 'Grade describes how abnormal the cells and tissue look. How far it has spread is the stage, which needs scans and lymph node results too.',
        },
      },
      {
        say: 'Now the markers. HER2 is the receptor tyrosine kinase from lesson two. Too many copies of the gene and the growth signal is stuck loud.',
        board: {
          title: 'HER2 by IHC (ASCO/CAP guidelines)',
          lines: [
            '0 or 1+: HER2-negative (1+ is now called HER2-low)',
            '2+: equivocal; test the gene with ISH to decide',
            '3+: HER2-positive',
            'HER2-positive: eligible for HER2-targeted drugs',
          ],
        },
      },
      { say: 'Trastuzumab blocks HER2 and changed the outlook for HER2-positive cancer. Since 2022 some HER2-low cancers qualify for a newer HER2 drug.' },
      {
        lab: {
          title: 'Count a Ki-67 stain',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz has the Ki-67 slide from a teaching case. Ki-67 is a protein found only in cells that are cycling.',
          steps: [
            {
              do: 'Look at the slide at low power',
              see: 'Tumor cells fill the field in sheets. Some nuclei are stained brown; others are blue only. The brown ones are spread unevenly.',
            },
            {
              do: 'Say what a brown nucleus means',
              ask: 'A nucleus stained brown for Ki-67 is in which state?',
              replies: [
                'Dead, by apoptosis',
                'Resting in G0',
                'In an active part of the cell cycle',
              ],
              right: 2,
              why: 'Ki-67 is present in G1, S, G2 and M, and absent in resting G0 cells. So it marks the share of cells that are cycling.',
            },
            {
              do: 'Count tumor cells across set fields',
              see: 'Following the lab’s rule for choosing fields, you count 600 tumor cells. 180 have brown nuclei.',
            },
            {
              do: 'Check against the pathologist',
              see: 'The signed report gives Ki-67 at about 30%. Your count matches, which is the point: it is a check of your method, not a second diagnosis.',
            },
          ],
          record: 'In your own words: what does a high Ki-67 tell the team, and what does it not tell them?',
          after: 'Good. In real practice only the pathologist’s signed number goes into the patient’s record.',
        },
      },
      {
        solve: {
          title: 'The Ki-67 index',
          prompt: 'In a second case you count 750 tumor cells and 105 have brown Ki-67 nuclei. What is the Ki-67 index, in percent?',
          answer: 14,
          unit: '%',
          hints: [
            'Index = stained cells ÷ all tumor cells counted × 100.',
            '105 ÷ 750 = 0.14.',
          ],
          solution: '105 ÷ 750 = 0.14, so the Ki-67 index is 14%. A lower index means fewer cells cycling. Cut-offs differ by cancer type and by lab.',
        },
      },
      { say: 'A high Ki-67 says the tumor is busy dividing. It does not on its own say how far it has spread, or exactly which treatment is right.' },
      {
        check: {
          ask: 'A HER2 result is 2+ by IHC. What is the usual next step?',
          replies: [
            'Call it positive and start treatment',
            'Test the HER2 gene with ISH to decide',
            'Repeat the H&E stain',
          ],
          right: 1,
          why: '2+ is equivocal. In situ hybridization counts HER2 gene copies in the cells, and that result decides positive or negative.',
        },
      },
      {
        say: 'Now standards and ethics. U.S. clinical labs are certified under CLIA, and many are accredited by CAP. Patient data is protected by HIPAA.',
        board: {
          title: 'Rules of the work',
          lines: [
            'Use the minimum identifying data the job needs',
            'Never discuss a case in a hallway or by personal email',
            'Only the signed report counts, never a draft or your count',
            'Medical questions go to the physician, not to you',
          ],
        },
      },
      {
        say: 'Your summary: answer first, then the numbers, then what is still pending. No guesses, no advice. Write it as if the patient might read it one day.',
        board: {
          title: 'Summary for tumor board',
          lines: [
            'Invasive ductal carcinoma, grade 3',
            'ER positive, PR positive; HER2 3+ (positive)',
            'Ki-67 about 30%',
            'Pending: lymph node results and staging scans',
          ],
        },
      },
      { say: 'ER and PR are the estrogen and progesterone receptors, the inside receptors from lesson two. Positive means hormone drugs may help.' },
      {
        note: {
          prompt: 'Write the summary for this case in three lines: diagnosis and grade, the markers, and what is still pending.',
          example: 'Invasive ductal carcinoma, grade 3. ER+, PR+, HER2 3+, Ki-67 ~30%. Pending: nodes and scans for staging.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: H&E shows the pattern, IHC shows one protein, grade is not stage, and every summary is exact, private and the physician’s to explain.' },
    ],
    recap: [
      'A biopsy is fixed, embedded, cut and stained: H&E for the pattern, IHC for one protein at a time.',
      'Grade is how abnormal the cells look; stage is how far the cancer has spread.',
      'HER2 IHC: 0–1+ negative, 2+ equivocal (ISH decides), 3+ positive. Ki-67 marks cycling cells.',
      'Use only the signed report, protect privacy under HIPAA, and leave medical advice to the physician.',
    ],
    words: [
      { term: 'H&E', means: 'hematoxylin and eosin, the standard tissue stain: nuclei blue-purple, the rest pink' },
      { term: 'immunohistochemistry', means: 'using a labeled antibody to stain one protein in a tissue section' },
      { term: 'grade', means: 'how abnormal a tumor’s cells look under the microscope' },
      { term: 'stage', means: 'how far a cancer has spread in the body' },
      { term: 'HER2', means: 'a growth receptor that is overproduced in some breast and stomach cancers' },
      { term: 'Ki-67', means: 'a protein in cycling cells, used to estimate how many tumor cells are dividing' },
      { term: 'ISH', means: 'in situ hybridization, counting copies of a gene in cells on a slide' },
    ],
    homework: {
      deed: 'Make a plain-language glossary for a sample pathology report',
      how: 'Read the National Cancer Institute’s page on pathology reports. Make a one-page glossary of ten terms a report uses (such as margin, grade, IHC, HER2, Ki-67), each in one plain sentence. Add one line at the top: questions about a real report go to the patient’s own doctor.',
      link: 'https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/pathology-reports-fact-sheet',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bioc302-11',
    title: 'On the job: testing a new drug on cells',
    minutes: 14,
    goals: [
      'Lay out a cell viability assay with the right controls',
      'Turn plate readings into percent viability, an IC50 and a selectivity index',
      'Report a screening result honestly, including what did not work',
    ],
    steps: [
      {
        say: 'Today you are an associate scientist at a small biotech. Your manager asks: does our new kinase inhibitor kill the cancer line more than normal cells?',
        board: {
          title: 'BIOC 302 · Lesson 11: Testing a drug on cells',
          lines: [
            'The case: compound CB-17 against a lung cancer line',
            'The tool: a 96-well viability assay',
            'The numbers: % viability, IC50, selectivity',
            'The result: a slide and an honest update',
          ],
        },
      },
      { say: 'You plan the plate before you touch a pipette: which drug, which doses, which wells. A plate map on paper prevents most mistakes.' },
      { say: 'A viability assay adds a dye that only living cells can change. In the MTT assay, live cells turn a yellow salt into purple crystals.' },
      {
        say: 'A plate is only as good as its controls. Without them, a number has nothing to be compared with.',
        board: {
          title: 'Controls on every plate',
          lines: [
            'Vehicle: cells + the solvent only (often 0.1% DMSO) = 100%',
            'Blank: medium with no cells = background',
            'Positive control: a drug known to kill these cells',
            'Each dose in triplicate wells',
          ],
        },
      },
      { say: 'The edges of a plate dry out faster in the incubator. Many labs fill the outer wells with medium only and keep samples in the middle.' },
      {
        check: {
          ask: 'Why include wells with the drug’s solvent, DMSO, but no drug?',
          replies: [
            'To show how much the solvent alone affects the cells',
            'To use up spare wells',
            'Because DMSO is the positive control',
          ],
          right: 0,
          why: 'The vehicle control is the 100% mark. If the solvent itself harmed the cells, you would blame the drug for it without that control.',
        },
      },
      {
        say: 'Turning a reading into viability takes one formula. Subtract the blank from everything first, then compare with the vehicle.',
        board: {
          title: 'Percent viability',
          lines: [
            '% viability = (sample − blank) ÷ (vehicle − blank) × 100',
            'Average the triplicate wells first',
            'Plot % viability against log dose',
            'IC50: the dose that leaves 50% viable',
          ],
        },
      },
      {
        lab: {
          title: 'Read an MTT plate',
          at: 0,
          intro: 'Come over to the demonstration table. Here is yesterday’s plate, dissolved and ready to read. Look first, then read the numbers.',
          steps: [
            {
              do: 'Look at the plate by eye',
              see: 'The vehicle wells are deep purple. Across the dose columns the purple fades step by step to pale yellow at the highest doses. The blank wells are clear.',
            },
            {
              do: 'Read the absorbance',
              see: 'At 570 nm: blank 0.05, vehicle 1.25. The 0.5 µM wells average 0.65. The 5 µM wells average 0.17.',
            },
            {
              do: 'Work out the 0.5 µM viability',
              ask: 'Using the formula, what is the viability at 0.5 µM?',
              replies: ['52%', '50%', '60%'],
              right: 1,
              why: '(0.65 − 0.05) ÷ (1.25 − 0.05) = 0.60 ÷ 1.20 = 0.50, so 50% viable. Forgetting the blank gives 52%, the usual slip.',
            },
            {
              do: 'Name the IC50',
              ask: 'Viability is 50% at 0.5 µM. What is the IC50 on this line?',
              replies: ['5 µM', 'About 0.5 µM', 'It cannot be known from a plate'],
              right: 1,
              why: 'The IC50 is the dose leaving half the cells viable. Labs fit a full curve to all the doses, but 0.5 µM is where this plate crosses 50%.',
            },
          ],
          record: 'In your own words: what would it mean if the vehicle wells were pale instead of purple?',
          after: 'Good. Purple fading with dose is what a working drug looks like on a plate.',
        },
      },
      { say: 'Notice the slip the lab named. Leave out the blank and every number creeps up a little. Subtract it first, every time.' },
      { say: 'Killing cancer cells is easy; bleach does it. The question is whether the drug spares normal cells. That is the selectivity index.' },
      {
        solve: {
          title: 'The selectivity index',
          prompt: 'CB-17 has an IC50 of 0.5 µM on the cancer line and 12 µM on normal lung cells. Selectivity index = IC50 on normal cells ÷ IC50 on cancer cells. What is it?',
          answer: 24,
          hints: [
            'Divide the normal-cell IC50 by the cancer-cell IC50.',
            '12 ÷ 0.5.',
          ],
          solution: '12 µM ÷ 0.5 µM = 24. The normal cells need 24 times more drug to lose half their viability, a promising sign in a first screen.',
          after: 'Right. A higher selectivity index means a wider window between helping and harming.',
        },
      },
      {
        check: {
          ask: 'Two of the three wells at one dose agree; the third is far off. What is the honest thing to do?',
          replies: [
            'Delete the odd well so the curve looks clean',
            'Keep all three unless a rule set before the run says why one is excluded',
            'Repeat the odd well until it agrees',
          ],
          right: 1,
          why: 'Data may only be left out by a rule written beforehand, such as a well you saw was dry. Deleting what you do not like is falsifying data.',
        },
      },
      {
        say: 'Industry data must meet a standard often called ALCOA: attributable, legible, recorded at the time, original and accurate.',
        board: {
          title: 'Data you can defend (ALCOA)',
          lines: [
            'Attributable: who did it, when',
            'Legible, and recorded at the time it happened',
            'Original: the raw plate file is kept',
            'Accurate: nothing changed without a dated note',
          ],
        },
      },
      {
        say: 'Your update to your manager is one slide or five lines. The answer, the numbers, the caveats, the next step.',
        board: {
          title: 'The update',
          lines: [
            'CB-17 kills the lung cancer line: IC50 ≈ 0.5 µM',
            'Normal lung cells: IC50 ≈ 12 µM (selectivity ≈ 24)',
            'Caveat: one run, one cancer line, 72 hours',
            'Next: repeat twice, add two more lines',
          ],
        },
      },
      { say: 'Notice the caveat. One run is a hint, not a finding. Saying so plainly is what makes a manager trust your next good news.' },
      {
        explain: {
          ask: 'In your own words: why is a drug that kills cancer cells in a dish still a long way from a medicine?',
          look: ['normal', 'selectivity', 'animal', 'trial', 'body'],
          model: 'A dish is not a body. The drug must spare normal cells, reach the tumor in a living body at a safe dose, and not be broken down too fast. It must be repeated in more cell lines, then tested in animals, then in clinical trials in people. Most drugs that work in a dish fail somewhere along that road.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: controls make the numbers mean something, IC50 and selectivity answer the question, and honest data includes the caveats.' },
    ],
    recap: [
      'A viability plate needs a vehicle control, a blank and a positive control, with each dose in triplicate.',
      '% viability = (sample − blank) ÷ (vehicle − blank) × 100. The IC50 is the dose leaving half the cells viable.',
      'Selectivity index = IC50 on normal cells ÷ IC50 on cancer cells. Higher is better.',
      'Leave data out only by a rule set in advance, keep raw files, and report caveats with the result.',
    ],
    words: [
      { term: 'viability assay', means: 'a test that measures how many cells in a well are alive' },
      { term: 'vehicle control', means: 'cells given the drug’s solvent alone, the 100% mark' },
      { term: 'IC50', means: 'the concentration of a drug that cuts viability or activity by half' },
      { term: 'selectivity index', means: 'IC50 on normal cells divided by IC50 on target cells' },
      { term: 'triplicate', means: 'three wells of the same condition, to see the scatter' },
      { term: 'ALCOA', means: 'the standard for trustworthy records: attributable, legible, contemporaneous, original, accurate' },
    ],
    homework: {
      deed: 'Build a 96-well plate map and work out viability from sample data',
      how: 'In a spreadsheet, draw a 96-well plate (rows A–H, columns 1–12). Fill the outer wells with medium only. Lay out a blank, a vehicle, a positive control and six doses of a drug in triplicate. Then enter these averaged readings: blank 0.06, vehicle 1.06, and doses of 0.01, 0.03, 0.1, 0.3, 1 and 3 µM giving 0.96, 0.81, 0.56, 0.31, 0.16 and 0.08. Calculate % viability for each, plot it against log dose, and read off the IC50 (it should come out near 0.1 µM).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bioc302-12',
    title: 'On the job: cell therapy and the clinical trial',
    minutes: 14,
    goals: [
      'Describe how a stem cell transplant and a CAR-T therapy are made and given',
      'Work out a CD34 cell dose and explain the chain of identity',
      'Explain a clinical trial’s phases and the coordinator’s part in consent',
    ],
    steps: [
      {
        say: 'Today you are a clinical research coordinator in a cancer center. Cell therapies are where lessons four and eight become medicine.',
        board: {
          title: 'BIOC 302 · Lesson 12: Cell therapy and trials',
          lines: [
            'Stem cell transplant: a new blood system',
            'CAR-T: a patient’s own T cells, re-aimed at cancer',
            'Making cells is manufacturing, under strict rules',
            'Trials, consent and your part in them',
          ],
        },
      },
      {
        say: 'A stem cell transplant replaces a blood system. Stem cells are collected from marrow or blood, counted by CD34, and given into a vein.',
        board: {
          title: 'A stem cell transplant',
          lines: [
            'Autologous: the patient’s own cells, stored and returned',
            'Allogeneic: a donor’s cells, matched by HLA type',
            'Dose by CD34+ cells per kg of body weight',
            'A common minimum: 2 × 10⁶ CD34+ cells per kg',
          ],
        },
      },
      {
        solve: {
          title: 'A CD34 dose',
          prompt: 'A patient weighs 70 kg. The transplant team wants at least 2 × 10⁶ CD34+ cells per kg. How many CD34+ cells is that, in millions?',
          answer: 140,
          unit: 'million cells',
          accept: ['140 million', '140000000', '1.4 × 10⁸'],
          hints: [
            'Multiply the dose per kg by the weight.',
            '2 × 10⁶ × 70 = 140 × 10⁶.',
          ],
          solution: '2 × 10⁶ cells per kg × 70 kg = 1.4 × 10⁸ = 140 million CD34+ cells. The lab counts the collection bag before it is released.',
          after: 'Right. If a collection falls short, the team may collect again.',
        },
      },
      { say: 'CAR-T is newer. A patient’s T cells are collected, given a gene for a chimeric antigen receptor that sees the cancer, grown, and infused back.' },
      { say: 'The FDA approved the first CAR-T therapy in 2017. Several now treat leukemias, lymphomas and myeloma. Side effects can be serious.' },
      { say: 'That is why CAR-T is given only at certified centers, with teams trained to treat the side effects fast.' },
      {
        check: {
          ask: 'What makes CAR-T cells able to find a cancer cell?',
          replies: [
            'They are stem cells that become cancer cells',
            'A gene added in the lab gives them a receptor for a protein on the cancer',
            'They carry chemotherapy inside them',
          ],
          right: 1,
          why: 'The engineered chimeric antigen receptor recognizes a target such as CD19 on B-cell cancers. When it binds, the T cell is switched on and kills the cancer cell.',
        },
      },
      {
        say: 'A living drug made for one person must never reach another. So every bag is tracked from vein to vein: the chain of identity.',
        board: {
          title: 'Chain of identity and custody',
          lines: [
            'Two identifiers on every label, checked by two people',
            'Each handoff signed, timed and temperature-logged',
            'Manufactured under GMP (good manufacturing practice)',
            'Wrong patient = a serious event, reported at once',
          ],
        },
      },
      { say: 'Now the trial. New therapies are tested in phases, each asking a different question, and each with a review board watching over the people in it.' },
      {
        say: 'Learn these. Every trial listing you will ever read names its phase.',
        board: {
          title: 'Clinical trial phases',
          lines: [
            'Phase 1: is it safe, and at what dose? (small groups)',
            'Phase 2: does it work, and what are the side effects?',
            'Phase 3: is it better than the usual treatment? (large)',
            'Phase 4: after approval, watching in wide use',
          ],
        },
      },
      {
        check: {
          ask: 'A trial gives a new cell therapy to 20 people at rising doses to find a safe one. Which phase is it?',
          replies: [
            'Phase 1',
            'Phase 3',
            'Phase 4',
          ],
          right: 0,
          why: 'Small groups and rising doses to find what is safe is phase 1. Phase 3 compares with the usual treatment in many people; phase 4 follows an approved therapy.',
        },
      },
      { say: 'The case: the family of a patient asks you, the coordinator, whether he should join a CAR-T trial. That question is not yours to answer.' },
      {
        say: 'Your part is the process: the consent form explained in plain words, time to think, every question written down for the investigator, and no pressure.',
        board: {
          title: 'Informed consent, done right',
          lines: [
            'Purpose, procedures, risks, benefits and alternatives',
            'Joining is voluntary; leaving is allowed at any time',
            'Medical questions go to the investigator physician',
            'An IRB has approved the trial and the form',
          ],
        },
      },
      { say: 'Your note afterward goes to the investigator: what the family asked, what you explained, and the questions only the physician can answer.' },
      {
        note: {
          prompt: 'Write the note you would send the investigator after the family’s visit: what you explained, and the three questions you are passing on.',
          example: 'Explained the consent form and that joining is voluntary. Passing on: likely side effects for him, how long the hospital stay is, what happens if he leaves the trial.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: cell therapies are dosed by count, tracked bag by bag, tested in phases, and joined only with true informed consent.' },
    ],
    recap: [
      'Stem cell transplants are dosed by CD34+ cells per kg; 2 × 10⁶ per kg is a common minimum.',
      'CAR-T therapy gives a patient’s own T cells a new receptor for a cancer protein; the first was approved in 2017.',
      'Every bag of a cell therapy is tracked by its chain of identity and made under GMP.',
      'Phase 1 asks safety and dose, phase 2 effect, phase 3 comparison, phase 4 wide use. Consent is voluntary and informed.',
    ],
    words: [
      { term: 'autologous', means: 'using the patient’s own cells' },
      { term: 'allogeneic', means: 'using cells from another person, a donor' },
      { term: 'HLA', means: 'the immune markers matched between a transplant donor and patient' },
      { term: 'CAR-T', means: 'T cells engineered with a chimeric antigen receptor to attack a cancer' },
      { term: 'chain of identity', means: 'the tracking that keeps a personal cell product matched to its patient' },
      { term: 'GMP', means: 'good manufacturing practice, the rules for making medical products' },
      { term: 'IRB', means: 'institutional review board, which approves and watches over research with people' },
    ],
    homework: {
      deed: 'Read a real cell therapy trial listing and summarize it in five lines',
      how: 'On ClinicalTrials.gov, search for “CAR-T” or “stem cell transplant” and open one recruiting trial. Write five lines: its phase, the condition, who can join (two key eligibility rules), its primary outcome, and its sponsor. Add one question you would want the investigator to answer before anyone joined.',
      link: 'https://clinicaltrials.gov/',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bioc302-13',
    title: 'Project: plan a potato osmosis study',
    minutes: 13,
    goals: [
      'Turn the idea of tonicity into a question you can test at home',
      'Plan six salt solutions by diluting one stock by weight',
      'Write a fair-test plan, with rules set before any data',
    ],
    steps: [
      {
        say: 'This is the start of your project. Over four lessons you will find the isotonic point of real plant cells in your own kitchen, and keep the data.',
        board: {
          title: 'BIOC 302 · Lesson 13: Plan the study',
          lines: [
            'The project: find a potato’s isotonic point',
            'Lesson 13 plan · 14 run · 15 check · 16 show',
            'Salt, water, a potato and a kitchen scale',
            'You keep the data and a one-page report',
          ],
        },
      },
      { say: 'The question: at what salt strength does potato tissue neither gain nor lose water? That strength is isotonic to its cells, as in lessons 1 and 5.' },
      {
        say: 'The method is old and honest. Pieces gain mass when water goes in and lose mass when water comes out. The scale sees osmosis for you.',
        board: {
          title: 'The method',
          lines: [
            'Cut equal pieces of one potato',
            'Weigh each piece, then soak it in salt water',
            'Blot and weigh again after a set time',
            'Plot percent change in mass against salt strength',
            'Where the line crosses zero is the isotonic point',
          ],
        },
      },
      { say: 'Why percent change? Your pieces will never weigh exactly the same. Percent change lets a 4 g piece and a 5 g piece be compared fairly.' },
      {
        say: 'You will use six cups, from plain water to strong salt. The range must reach both sides of the answer, so some pieces gain and some lose.',
        board: {
          title: 'Your six solutions (by weight)',
          lines: [
            '0%, 0.5%, 1%, 1.5%, 2% and 3% salt',
            '200 g of solution in each cup',
            'The same water for every cup',
            'Label every cup before anything goes in',
          ],
        },
      },
      { say: 'Weighing one gram of salt on a kitchen scale is too rough. So you make one strong stock and dilute it by weight, the way labs dilute.' },
      { say: 'The stock: 18.0 g of table salt dissolved in 582.0 g of water makes 600 g of 3% salt. Stir until no crystals are left.' },
      {
        solve: {
          title: 'Diluting the stock',
          prompt: 'You want 200 g of 1% salt from your 3% stock. Using C₁ × M₁ = C₂ × M₂ (by mass), how many grams of stock do you weigh into the cup before topping it up to 200 g with water?',
          answer: 66.7,
          tolerance: 0.5,
          unit: 'g',
          hints: [
            'Stock mass = 200 g × 1% ÷ 3%.',
            '200 × 1 ÷ 3 = 66.7 g of stock, then 133.3 g of water.',
          ],
          solution: 'M₁ = C₂ × M₂ ÷ C₁ = 1% × 200 g ÷ 3% = 66.7 g of stock. Add water to 200 g (133.3 g). For 0.5% use 33.3 g of stock, for 1.5% 100 g, for 2% 133.3 g, and for 3% 200 g of stock alone.',
          after: 'Right. Write every cup’s stock and water on your plan before you begin.',
        },
      },
      {
        say: 'Now make it a fair test. Only the salt changes from cup to cup. Everything else is held the same.',
        board: {
          title: 'A fair test',
          lines: [
            'One potato, cut into pieces of the same size',
            'Three pieces in every cup',
            'The same soak time for all: 60 minutes',
            'The same way of blotting, the same scale',
          ],
        },
      },
      {
        check: {
          ask: 'Which one thing should change from cup to cup?',
          replies: [
            'The size of the potato pieces',
            'The strength of the salt solution',
            'How long the pieces soak',
          ],
          right: 1,
          why: 'Salt strength is the one thing you change on purpose. If size or time changed too, you could not tell which one caused the change in mass.',
        },
      },
      {
        check: {
          ask: 'Why put three pieces in each cup instead of one?',
          replies: [
            'To see how much the pieces scatter, and to average it out',
            'Because one piece would sink',
            'To make the solution weaker',
          ],
          right: 0,
          why: 'Replicates show the scatter. Three pieces give a mean and show whether one piece was odd. One piece alone tells you nothing about how reliable it is.',
        },
      },
      { say: 'Set your rules now, before you see a number: the soak time, how you blot, and what you do if a piece breaks or falls on the floor.' },
      { say: 'Then predict. Write a guess for where the line will cross zero. Many potatoes land near 1% salt, but varieties and their storage differ.' },
      {
        say: 'Last, the kit and the safety. This is kitchen work, and it stays kitchen work.',
        board: {
          title: 'Kit and safety',
          lines: [
            'A scale that reads to 0.1 g (a cheap pocket scale); a ruler',
            'A knife on a cutting board, cutting away from you',
            'Table salt and water only',
            'Throw the potatoes away afterward; eat nothing',
          ],
        },
      },
      { say: 'Make your data table now: cup, piece, starting mass, final mass, percent change and notes. An empty table is part of the plan.' },
      {
        note: {
          prompt: 'Write your question, your prediction for the isotonic point, and your three rules: soak time, blotting, and what to do with a broken piece.',
          example: 'Question: at what salt strength does potato neither gain nor lose mass? Guess: about 1%. Rules: 60 min soak; one roll on a paper towel; a broken piece is noted and left out.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan itself: the question, the dilution table, the rules and the blank data sheet. Next lesson, we run it.' },
    ],
    recap: [
      'Potato pieces gain mass in hypotonic salt water and lose it in hypertonic. Where the change is zero is the isotonic point.',
      'Make one 3% stock and dilute it by weight: stock mass = target strength × total mass ÷ 3%.',
      'Change only the salt. Same potato, same size, same 60-minute soak, same blotting, three pieces a cup.',
      'Write the rules and a prediction before you collect any data.',
    ],
    words: [
      { term: 'isotonic point', means: 'the solution strength at which tissue neither gains nor loses water' },
      { term: 'stock solution', means: 'a strong solution made once and diluted to make weaker ones' },
      { term: 'percent change in mass', means: '(final mass − starting mass) ÷ starting mass × 100' },
      { term: 'independent variable', means: 'the one thing changed on purpose in an experiment' },
      { term: 'controlled variable', means: 'something held the same so it cannot explain the result' },
    ],
    homework: {
      deed: 'Write your osmosis plan, dilution table and blank data sheet',
      how: '1) Write your question and your prediction. 2) Make a dilution table: for 0, 0.5, 1, 1.5, 2 and 3% salt, the grams of 3% stock and of water to make 200 g. 3) Write your rules: 60-minute soak, how you will blot, what to do with a broken piece. 4) Make a spreadsheet with columns for cup, piece, starting mass, final mass, percent change and notes. Save all of it; you run it next lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bioc302-14',
    title: 'Project: run the osmosis study cleanly',
    minutes: 13,
    goals: [
      'Prepare the solutions and potato pieces exactly as planned',
      'Time, blot and weigh every piece the same way',
      'Record each number at once and catch mix-ups before they happen',
    ],
    steps: [
      {
        say: 'Today you run the study you planned. The science is simple. The skill is doing it the same way eighteen times without a slip.',
        board: {
          title: 'BIOC 302 · Lesson 14: Run it',
          lines: [
            'Make the stock, then the six cups',
            'Cut and weigh eighteen pieces',
            'Soak 60 minutes, staggered start',
            'Blot, weigh, record at once',
          ],
        },
      },
      { say: 'Set up first. Clear the counter, label six cups, and lay out the scale, the stock, the paper towels, a timer and your data sheet.' },
      {
        say: 'Make the solutions by weight. Tare the empty cup, pour in the stock to your number, then add water to 200 g. Stir each one.',
        board: {
          title: 'Making each cup',
          lines: [
            'Put the empty cup on the scale and tare it to 0.0 g',
            'Add stock to the planned mass',
            'Add water until the scale reads 200.0 g',
            'Stir; check the label matches the cup',
          ],
        },
      },
      { say: 'Now the pieces. Cut sticks from one potato, all about 1 × 1 × 4 cm, measured with a ruler. Skin off, so every face is the same tissue.' },
      {
        lab: {
          title: 'A rehearsal at the bench',
          at: 0,
          intro: 'Come over to the demonstration table. Before you do it at home, Tomasz will show you why the small habits matter.',
          steps: [
            {
              do: 'Weigh a freshly cut piece',
              see: 'The scale reads 4.32 g. A faint film of potato juice shines on the cut faces.',
            },
            {
              do: 'Soak it for a minute, then weigh it unblotted',
              see: 'It reads 4.49 g. Drops of water cling to the surface. Most of that gain is water on the outside, not water taken in.',
            },
            {
              do: 'Roll it once on a paper towel and weigh again',
              see: 'It reads 4.35 g. One gentle roll removed the surface water without squeezing the piece.',
            },
            {
              do: 'Choose the blotting rule',
              ask: 'Which blotting rule makes the study fair?',
              replies: [
                'Blot each piece however much it seems to need',
                'One gentle roll on a dry towel, the same for every piece',
                'Skip blotting to save time',
              ],
              right: 1,
              why: 'The same blot every time means any leftover surface water is about the same for all pieces, so it does not bias one cup. Blotting by eye varies.',
            },
          ],
          record: 'In your own words: how much mass would an unblotted piece have added, and why would that matter?',
          after: 'A tenth of a gram looks small, but on a 4 g piece it is several percent: as big as the effect you are measuring.',
        },
      },
      { say: 'Pat each cut piece dry with one roll on a towel before its first weighing too, so the start and the end are measured the same way.' },
      { say: 'Weigh every piece before it goes in and write the number at once, beside its cup and its place. Never trust your memory for a number.' },
      { say: 'To keep pieces apart, weigh them in order: piece 1 goes in first, piece 3 last, and they come out in the same order.' },
      {
        say: 'Then stagger the start. Put cup one in at 0 minutes, cup two at 2 minutes, and so on. Each cup then comes out exactly 60 minutes after it went in.',
        board: {
          title: 'The staggered clock',
          lines: [
            'Cup 0%: in at 0 min, out at 60',
            'Cup 0.5%: in at 2 min, out at 62',
            'Every two minutes, the next cup',
            'Each cup soaks exactly 60 minutes',
          ],
        },
      },
      {
        check: {
          ask: 'Why stagger the cups two minutes apart?',
          replies: [
            'So every cup soaks for the same time while you weigh one at a time',
            'So the stronger cups soak longer',
            'Because salt needs time to dissolve',
          ],
          right: 0,
          why: 'You can only weigh one piece at a time. Staggering lets each cup come out exactly at 60 minutes, so soak time stays a controlled variable.',
        },
      },
      {
        say: 'At the end of each soak: take out a piece, give it one roll on a dry towel, weigh it, write it down. Then the next.',
        board: {
          title: 'Common slips and their fixes',
          lines: [
            'Forgot to tare: check the scale reads 0.0 first',
            'Pieces mixed up: weigh in a fixed order',
            'A broken piece: note it, do not guess its mass',
            'A wet towel: change it every cup',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change for one piece',
          prompt: 'A piece weighed 4.20 g before soaking in plain water and 4.62 g after. What is its percent change in mass?',
          answer: 10,
          unit: '%',
          hints: [
            'Percent change = (final − start) ÷ start × 100.',
            '(4.62 − 4.20) ÷ 4.20 = 0.42 ÷ 4.20.',
          ],
          solution: '(4.62 − 4.20) ÷ 4.20 × 100 = 0.42 ÷ 4.20 × 100 = +10%. It gained a tenth of its mass: plain water is hypotonic to potato cells.',
          after: 'Right. A gain is positive, a loss negative: keep the sign.',
        },
      },
      {
        check: {
          ask: 'One piece slips onto the floor after soaking. What do you do?',
          replies: [
            'Weigh it anyway and say nothing',
            'Guess what it would have weighed',
            'Note it in the table and leave it out, by the rule you set',
          ],
          right: 2,
          why: 'You set the rule in advance. Note what happened and leave it out. Guessing a number, or hiding the slip, would make the data untrustworthy.',
        },
      },
      { say: 'While the cups soak, do not sit idle: check your sheet has a starting mass for every piece and fill in the times each cup went in.' },
      { say: 'Take a photo of the six cups and of your filled data sheet. A dated photo is how a real lab proves the work happened as written.' },
      {
        explain: {
          ask: 'In your own words: why does a small habit like blotting the same way matter so much in this study?',
          look: ['same', 'surface', 'water', 'bias', 'percent'],
          model: 'The changes I am measuring are only a few percent of each piece’s mass. Water left on the surface can add that much on its own. If I blot every piece the same way, any leftover water is about the same for all, so it does not make one cup look different from another.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the run itself: eighteen pieces, six cups, every number written at once, and photos. Next lesson, we analyze it.' },
    ],
    recap: [
      'Make each cup by weight: tare, add stock, add water to 200 g, stir, check the label.',
      'Cut equal skinless pieces, weigh in a fixed order, and stagger the cups so each soaks exactly 60 minutes.',
      'Blot every piece the same way and write each number down at once.',
      'Note slips by your rule; never guess a number. Photograph the setup and the sheet.',
    ],
    words: [
      { term: 'tare', means: 'to set a scale to zero with the empty container on it' },
      { term: 'staggered start', means: 'starting samples a set time apart so each is timed the same' },
      { term: 'blotting', means: 'removing surface water gently, the same way for each piece' },
      { term: 'raw data', means: 'the numbers as first recorded, before any calculation' },
    ],
    homework: {
      deed: 'Run the potato osmosis study and record all eighteen pieces',
      how: 'Follow your plan: make the 3% stock and six 200 g cups by weight, cut eighteen equal skinless pieces from one potato, weigh each, soak three per cup for 60 minutes with a staggered start, blot each piece once, and weigh again. Write every number into your sheet at once. Photograph the cups and the sheet. Throw the potato away; eat nothing from the study.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bioc302-15',
    title: 'Project: analyze, check and improve',
    minutes: 14,
    goals: [
      'Turn raw masses into a mean percent change for each cup',
      'Find the isotonic point where the line crosses zero, and convert it to mOsm/L',
      'Judge your own data and plan one real improvement',
    ],
    steps: [
      {
        say: 'You have eighteen pairs of numbers. Today they become an answer, and then you check how much to trust it.',
        board: {
          title: 'BIOC 302 · Lesson 15: Analyze and improve',
          lines: [
            'Percent change for every piece',
            'A mean and a spread for every cup',
            'The graph and its zero crossing',
            'Check, then improve',
          ],
        },
      },
      { say: 'First, percent change for every piece, as last lesson: final minus start, over start, times 100. Let the spreadsheet do it with one formula.' },
      {
        solve: {
          title: 'The mean for one cup',
          prompt: 'The three pieces in plain water changed by +11.2%, +12.5% and +12.3%. What is the mean percent change for that cup?',
          answer: 12,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Add the three and divide by three.',
            '11.2 + 12.5 + 12.3 = 36.0.',
          ],
          solution: '(11.2 + 12.5 + 12.3) ÷ 3 = 36.0 ÷ 3 = +12.0%. The three agree within about a percent, a good sign.',
        },
      },
      {
        say: 'Here is a sample set of means, close to what students usually get. Yours will differ a little; the shape should not.',
        board: {
          title: 'Sample means: % change in mass',
          lines: [
            '0%: +12.0 · 0.5%: +4.0',
            '1%: −2.0 · 1.5%: −6.5',
            '2%: −10.0 · 3%: −15.5',
            'Gain in weak salt, loss in strong: osmosis',
          ],
        },
      },
      { say: 'Next to each mean, write the range: the largest piece minus the smallest. A small range means the three pieces agreed.' },
      { say: 'Plot the salt strength along the bottom and the mean percent change up the side. Draw a line at zero. The points should fall from left to right.' },
      {
        say: 'The answer is where the curve crosses zero. Read it from the graph, or work it out between the two points on either side.',
        board: {
          title: 'Finding the zero crossing',
          lines: [
            'Find the last gain and the first loss',
            'Here: +4.0 at 0.5% and −2.0 at 1%',
            'Zero is 4 ÷ (4 + 2) of the way across',
            'x = 0.5 + 0.5 × 4 ÷ 6',
          ],
        },
      },
      {
        solve: {
          title: 'The isotonic point',
          prompt: 'Using the sample means, +4.0% at 0.5% salt and −2.0% at 1.0% salt, where does the line cross zero? Give the salt strength in percent, to two decimal places.',
          answer: 0.83,
          tolerance: 0.01,
          unit: '% salt',
          hints: [
            'The zero is 4 ÷ (4 + 2) = 2/3 of the way from 0.5% to 1.0%.',
            '0.5 + 0.5 × 2/3 = 0.5 + 0.333.',
          ],
          solution: 'The gap is 0.5% wide and zero lies 4 ÷ 6 of the way across it: 0.5 + 0.5 × 0.667 = 0.83% salt. That is the estimated isotonic point of this potato.',
          after: 'Good. Now put it in the units of lesson five.',
        },
      },
      { say: 'Convert it: 0.83% is about 8.3 g of salt a liter. Divide by 58.44 and double for two ions: about 285 mOsm/L, close to blood plasma.' },
      {
        check: {
          ask: 'In one cup the three pieces changed by −6%, −7% and +3%. What should you do first?',
          replies: [
            'Delete the +3% piece because it looks wrong',
            'Check your notes for that piece, then follow your pre-set rule',
            'Average all three and say nothing',
          ],
          right: 1,
          why: 'An odd value may be a real slip, such as a mix-up or no blot. Your notes and your rule decide. Removing it just because you dislike it is not allowed.',
        },
      },
      {
        say: 'Now check how much to trust it. Look at the spread in each cup, and whether the points fall smoothly or jump about.',
        board: {
          title: 'How much to trust it',
          lines: [
            'Spread: the range of the three pieces in each cup',
            'Smooth fall: a sign the method was steady',
            'One potato, one run: an estimate, not a law',
            'The 60-minute soak may not have reached balance',
          ],
        },
      },
      { say: 'That last point matters. Sixty minutes may not be long enough for the pieces to finish changing, so the true crossing could differ a little.' },
      {
        check: {
          ask: 'Which change would most improve the estimate of the isotonic point?',
          replies: [
            'A second run with cups closer together near the crossing, such as 0.6–1.1%',
            'Using a different potato in every cup',
            'Fewer pieces per cup',
          ],
          right: 0,
          why: 'Cups packed close to the answer narrow it down. A different potato in each cup adds variation; fewer pieces makes the spread harder to see.',
        },
      },
      { say: 'Compare with animal cells too. Plant cells have a wall, so they do not burst like the red cells of lesson one; they firm up instead.' },
      { say: 'Pick one improvement and run it if you can: closer cups near the crossing, five pieces a cup, or a longer soak in the fridge.' },
      {
        note: {
          prompt: 'Write your own isotonic point, how spread your cups were, one weakness of the method, and the one improvement you will make.',
          example: 'Isotonic point ≈ 0.9% salt (~310 mOsm/L). Cups spread within 2%. Weakness: 60 min may be too short. Improvement: rerun 0.6–1.2% in 0.1% steps.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework: the calculations, the graph, the zero crossing in percent and mOsm/L, and one improvement planned or done.' },
    ],
    recap: [
      'Percent change for each piece, then a mean and a range for each cup.',
      'The isotonic point is where the line crosses zero: between the last gain and the first loss, in proportion.',
      'Convert percent salt to mOsm/L: grams per liter ÷ 58.44 × 2 × 1000.',
      'Judge the spread and the method honestly, then improve one thing.',
    ],
    words: [
      { term: 'mean', means: 'the average: the sum divided by how many there are' },
      { term: 'range', means: 'the gap between the largest and smallest value in a group' },
      { term: 'interpolation', means: 'estimating a value between two measured points' },
      { term: 'equilibrium', means: 'the point where water stops moving in one direction overall' },
    ],
    homework: {
      deed: 'Graph your osmosis data and find your potato’s isotonic point',
      how: 'In your spreadsheet, calculate percent change for every piece, then the mean and range for each cup. Make a scatter plot of mean percent change against salt strength with a line at zero. Find where it crosses zero by interpolation and convert that to mOsm/L. Write one weakness and one improvement, and if you can, rerun with cups closer to the crossing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bioc302-16',
    title: 'Project: write it up and show it',
    minutes: 14,
    goals: [
      'Write a short abstract and a one-page report of your study',
      'Describe the project on a résumé and in an interview',
      'Choose a next step toward research or medicine',
    ],
    steps: [
      {
        say: 'Last lesson of the class. A study nobody can read did not happen, as far as science is concerned. Today you finish it and show it.',
        board: {
          title: 'BIOC 302 · Lesson 16: Finish and show it',
          lines: [
            'A one-page report with one figure',
            'An abstract in under 140 words',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A scientific report has a fixed order, so any reader can find what they want. Keep each part short.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and why it matters',
            'Method: pieces, solutions, soak time, replicates',
            'Results: the graph and the isotonic point',
            'Limits and what you would change',
          ],
        },
      },
      { say: 'The figure carries the result. Label both axes with units, show the zero line, and give it a caption that says what it shows in one sentence.' },
      {
        check: {
          ask: 'Which is the best figure caption?',
          replies: [
            'Figure 1: My data',
            'Figure 1: Potato mass change against salt strength, crossing zero near 0.83% salt',
            'Figure 1: A graph',
          ],
          right: 1,
          why: 'A good caption tells the reader what the figure shows, with the key number. "My data" and "A graph" make the reader work it out.',
        },
      },
      { say: 'Put your name, the date and a title at the top. Keep the raw data sheet and photos as an appendix, so anyone can check your numbers.' },
      { say: 'Watch your verbs. One potato and one run do not “prove” anything. They “suggest” or “estimate”. Careful words are a mark of a scientist.' },
      {
        say: 'An abstract is the whole study in a paragraph: the question, the method, the result with its number, and what it means.',
        board: {
          title: 'The abstract, in five moves',
          lines: [
            'What you asked',
            'What you did, with the replicates',
            'What you found, with numbers',
            'What it means',
            'Its main limit',
          ],
        },
      },
      {
        code: {
          title: 'Write your abstract',
          kind: 'write',
          prompt: 'Write a one-paragraph abstract of your potato osmosis study, 70 to 140 words. Give the question, the method with its replicates, the result with numbers, the isotonic point, and one limit. Use your own numbers or the sample ones.',
          starter: 'My potato experiment proved that potatoes like salt.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Gives numbers from the study', count: '\\d', min: 4 },
            { name: 'Names the isotonic point', uses: 'isotonic', flags: 'i' },
            { name: 'Says how many pieces or replicates', uses: 'pieces|replicate', flags: 'i' },
            { name: 'Does not claim to prove anything', lacks: '\\bprov(e|ed|es)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the question: "I asked at what salt strength potato tissue neither gains nor loses water."',
            'Then one sentence each for the method (three pieces in each of six solutions, 60 minutes), the result, the isotonic point, and one limit.',
          ],
          solution: 'I asked at what salt strength potato tissue neither gains nor loses water. I soaked three equal pieces of one potato in each of six salt solutions, from 0% to 3%, for 60 minutes. I weighed each piece before and after and worked out its percent change in mass. Pieces gained up to 12% in plain water and lost up to 15.5% in 3% salt. The line crossed zero at about 0.83% salt, near 285 mOsm/L, which I take as the isotonic point of this potato. The estimate comes from one potato and one run, so I would repeat it with solutions closer together.',
          review: 'A clear question, the method with its replicates, real numbers, the isotonic point, a limit, and careful verbs (suggest, estimate) rather than prove.',
          after: 'That is a real abstract. Put it at the top of your report.',
        },
      },
      {
        say: 'Now the résumé. One line, a strong verb, the method, a number. It belongs under projects or research experience.',
        board: {
          title: 'On your résumé',
          lines: [
            'Designed and ran a controlled osmosis study',
            '(18 samples, 6 solutions by weight dilution)',
            'Estimated a plant tissue’s isotonic point (~285 mOsm/L)',
            'Analyzed data in a spreadsheet; wrote a one-page report',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: what you asked, one thing that went wrong, how you fixed it, and what you found. Ninety seconds is plenty.' },
      {
        check: {
          ask: 'An interviewer asks about a time an experiment went wrong. Which answer is strongest?',
          replies: [
            'Nothing went wrong; it was perfect',
            'A piece fell on the floor, so I noted it and left it out by a rule I had set in advance',
            'I changed some numbers so the graph looked better',
          ],
          right: 1,
          why: 'Real work has slips. Showing you planned a rule and followed it shows honesty and judgment, which every lab and medical school looks for.',
        },
      },
      { say: 'Where next? Ask a professor about undergraduate research. In the U.S. the NSF funds paid summer research programs called REUs.' },
      { say: 'Hospitals and clinics take volunteers too, and that time with patients matters for medical school. BIOC 303 walks you through that road.' },
      { say: 'And this class is MCAT material. Membranes, signaling, the cell cycle and stem cells all sit in its biology and biochemistry section.' },
      {
        explain: {
          ask: 'In your own words: describe your project in four sentences as you would to an interviewer, including one thing you would do differently.',
          look: ['potato', 'salt', 'isotonic', 'pieces', 'differently'],
          model: 'I wanted to find the salt strength at which potato cells neither gain nor lose water. I made six solutions from one stock by weight and soaked three equal potato pieces in each for an hour, weighing them before and after. The mass change crossed zero near 0.8% salt, about the strength of blood plasma. Next time I would soak longer and use solutions closer together near the answer.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You can explain the cell as a machine, and you have done one real experiment from question to report. Well done.' },
    ],
    recap: [
      'A report has a fixed order: question, method, results with one labeled figure, and limits.',
      'An abstract gives the question, method, result with numbers, meaning and a limit; it suggests rather than proves.',
      'On a résumé: a strong verb, the method and a number. In an interview: the question, a slip, the fix, the finding.',
      'Next steps: undergraduate research or REUs, hospital volunteering, and the MCAT’s biology and biochemistry section.',
    ],
    words: [
      { term: 'abstract', means: 'a one-paragraph summary of a whole study at the top of a report' },
      { term: 'figure caption', means: 'the sentence under a figure that says what it shows' },
      { term: 'limitation', means: 'a weakness of a study that limits how far its result can be trusted' },
      { term: 'REU', means: 'Research Experiences for Undergraduates, paid summer research programs funded by the NSF' },
    ],
    homework: {
      deed: 'Finish your one-page osmosis report and add the project to your résumé',
      how: 'Write a one-page report: abstract, question, method, results with your labeled graph and caption, and limits. Save it as a PDF. Add a two-line entry under projects on your résumé. Then practice your ninety-second interview answer out loud once and record it on your phone. Keep all three.',
      link: 'https://www.nsf.gov/crssprgm/reu/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A cell moves potassium ions inward even though potassium is already more concentrated inside the cell than outside. What must be true of this transport?',
    replies: [
      'It uses energy, because it goes uphill',
      'It needs no energy, because ions move freely',
      'It is simple diffusion through the oily middle',
      'It is osmosis',
    ],
    right: 0,
    why: 'Moving a substance toward where it is already more concentrated is uphill, so it takes energy, as the Na⁺/K⁺ pump does with ATP. Ions cannot cross the bilayer on their own.',
  },
  {
    ask: 'A patient is given a large volume of pure water into a vein by mistake. What happens to the red blood cells?',
    replies: [
      'They shrink and crenate',
      'They swell and may burst',
      'They stay the same',
      'They turn into white cells',
    ],
    right: 1,
    why: 'Pure water is hypotonic, so water enters the cells by osmosis and they can burst. Shrinking happens in hypertonic fluid.',
  },
  {
    ask: 'A protein that will be secreted is made on the rough ER. What is the correct route out of the cell?',
    replies: [
      'Nucleus, mitochondrion, membrane',
      'Lysosome, Golgi, nucleus',
      'Golgi, rough ER, vesicle',
      'Rough ER, vesicle to Golgi, vesicle to membrane',
    ],
    right: 3,
    why: 'Secreted proteins are made on the rough ER, travel in vesicles to the Golgi to be modified, then in vesicles to the membrane for exocytosis.',
  },
  {
    ask: 'A new hormone cannot cross the membrane. Where is its receptor most likely found?',
    replies: [
      'On the cell surface',
      'Inside the nucleus',
      'Inside the mitochondria',
      'Free in the blood',
    ],
    right: 0,
    why: 'A water-soluble hormone cannot enter the cell, so it binds a receptor on the surface. Steroid and thyroid hormones are oily and use receptors inside.',
  },
  {
    ask: 'A drug blocks the enzyme phosphodiesterase in heart cells. What happens to the cAMP signal?',
    replies: [
      'It is shut off at once',
      'It lasts longer, so the response is stronger',
      'Nothing changes',
      'The receptor stops binding',
    ],
    right: 1,
    why: 'Phosphodiesterase breaks cAMP down. Block it and cAMP stays high longer, so the cascade keeps running.',
  },
  {
    ask: 'A cell has damaged DNA. p53 is working. Which outcome is most likely?',
    replies: [
      'The cell skips mitosis and divides faster',
      'The cell turns into a stem cell',
      'The cycle pauses for repair, or the cell undergoes apoptosis',
      'The cell becomes an oncogene',
    ],
    right: 2,
    why: 'p53 halts the cycle so repair can occur, and triggers apoptosis if the damage is too great. Loss of p53 is what lets damaged cells keep dividing.',
  },
  {
    ask: 'Which description fits apoptosis rather than necrosis?',
    replies: [
      'The cell swells and bursts, causing inflammation',
      'A planned process in which the cell shrinks and is eaten by neighbors',
      'Damage from a burn kills the cell',
      'The cell stops its cycle and rests in G0',
    ],
    right: 1,
    why: 'Apoptosis is planned, run by caspases, and tidy, with no inflammation. Necrosis is death from injury, with swelling and bursting.',
  },
  {
    ask: 'A tumor has a mutated Ras that signals "divide" all the time. What kind of gene is it?',
    replies: [
      'A tumor suppressor that lost function',
      'A checkpoint gene',
      'A caspase gene',
      'An oncogene that gained function',
    ],
    right: 3,
    why: 'A gene that drives division and is stuck on is an oncogene. Tumor suppressors are brakes, and cancer follows their loss.',
  },
  {
    ask: 'Skin cells are reprogrammed with Oct4, Sox2, Klf4 and c-Myc so that they can form many body cell types. What are they called?',
    replies: [
      'Induced pluripotent stem cells',
      'Totipotent zygotes',
      'Unipotent stem cells',
      'Cancer stem cells',
    ],
    right: 0,
    why: 'Reprogramming an adult cell with these four factors makes iPS cells, which are pluripotent. Yamanaka received the Nobel Prize for this in 2012.',
  },
  {
    ask: 'Why do red blood cells in a centrifuged tube sit at the bottom?',
    replies: [
      'They contain no water',
      'They are attracted to the glass',
      'They are denser than plasma and white cells',
      'They have the largest nucleus',
    ],
    right: 2,
    why: 'A spin separates by density. Red cells are packed with hemoglobin and are the densest, so they pack at the bottom. They actually have no nucleus.',
  },
  {
    ask: 'A bag of 0.45% sodium chloride ("half-normal saline") is about 154 mOsm/L. Compared with blood plasma, what is it?',
    replies: [
      'Isotonic, because it is saline',
      'Hypotonic: water will tend to move into cells',
      'Hypertonic: water will leave cells',
      'Neither, because sodium crosses membranes freely',
    ],
    right: 1,
    why: '154 mOsm/L is about half of plasma’s 290, and sodium is held outside cells by the pump. So it is hypotonic and water tends to enter cells.',
  },
  {
    ask: 'A solution of urea at 300 mOsm/L matches blood’s osmolarity. Urea crosses cell membranes. What happens to red cells placed in it?',
    replies: [
      'Nothing, since the osmolarity matches',
      'They shrink',
      'They swell and burst, because urea enters and water follows',
      'They divide',
    ],
    right: 2,
    why: 'Only particles that cannot cross hold water out. Urea enters the cells and water follows, so the solution is hypotonic to them even though its osmolarity matches.',
  },
  {
    ask: 'A drug binds its receptor with a Kd of 10 nM. What share of the receptors does it fill at a concentration of 10 nM?',
    replies: [
      '50%',
      '10%',
      '100%',
      '90%',
    ],
    right: 0,
    why: 'Fraction filled = [L] ÷ ([L] + Kd) = 10 ÷ 20 = 50%. That is the meaning of Kd: the concentration that fills half the receptors.',
  },
  {
    ask: 'After cancer cells are treated with paclitaxel, a spindle poison, the 4N peak of their DNA histogram grows. Where are the cells stuck?',
    replies: [
      'In G1, before copying DNA',
      'In S phase, halfway through copying',
      'In G2 or mitosis, with doubled DNA',
      'In G0, resting',
    ],
    right: 2,
    why: 'A 4N peak holds cells that have copied their DNA but not divided. A spindle poison blocks mitosis, so cells pile up there.',
  },
  {
    ask: 'Cells mixed 1 to 1 with trypan blue average 50 clear cells per large hemocytometer square. How many live cells per mL are in the original sample?',
    replies: [
      '5 × 10⁵ per mL',
      '1 × 10⁶ per mL',
      '5 × 10⁴ per mL',
      '2 × 10⁶ per mL',
    ],
    right: 1,
    why: 'Each large square holds 10⁻⁴ mL: 50 × 10⁴ = 5 × 10⁵ per mL in the chamber, times 2 for the dye = 1 × 10⁶ live cells per mL.',
  },
  {
    ask: 'A technician finds a flask of cultured cells with yellow, cloudy medium and tiny drifting dots under the microscope. What should she do?',
    replies: [
      'Add antibiotic and use the cells as planned',
      'Open it in the hood to look more closely',
      'Pool it with a healthy flask to save the cells',
      'Keep it closed, discard it by the lab’s procedure, log it and tell the PI',
    ],
    right: 3,
    why: 'That is bacterial contamination. Opening or mixing it spreads it. Discarding it by procedure and reporting it lets the lab find the source.',
  },
  {
    ask: 'A breast tumor’s HER2 result by immunohistochemistry is 2+. What is the usual next step?',
    replies: [
      'Test the HER2 gene with in situ hybridization (ISH)',
      'Call it HER2-positive and start a HER2 drug',
      'Call it HER2-negative and stop testing',
      'Repeat the H&E stain',
    ],
    right: 0,
    why: '2+ is equivocal under ASCO/CAP guidelines. ISH counts HER2 gene copies in the tumor cells and decides positive or negative.',
  },
  {
    ask: 'In a viability assay the blank reads 0.05, the vehicle control 1.05 and a drug-treated well 0.55. What is the percent viability of that well?',
    replies: [
      '55%',
      '52%',
      '50%',
      '45%',
    ],
    right: 2,
    why: '(0.55 − 0.05) ÷ (1.05 − 0.05) = 0.50 ÷ 1.00 = 50%. Subtract the blank from both the sample and the vehicle first.',
  },
  {
    ask: 'A trial gives hundreds of patients either a new cell therapy or the usual treatment, to see which works better. Which phase is it?',
    replies: [
      'Phase 1',
      'Phase 3',
      'Phase 2',
      'Phase 4',
    ],
    right: 1,
    why: 'Comparing a new treatment with the usual one in a large group is phase 3. Phase 1 finds a safe dose; phase 4 follows a therapy after approval.',
  },
  {
    ask: 'Potato pieces gain 4% of their mass in 0.5% salt and lose 2% in 1.0% salt. About where is the isotonic point?',
    replies: [
      '0.5% salt',
      '0.75% salt',
      '1.0% salt',
      '0.83% salt',
    ],
    right: 3,
    why: 'Zero lies 4 ÷ (4 + 2) = 2/3 of the way from 0.5% to 1.0%: 0.5 + 0.5 × 2/3 ≈ 0.83% salt.',
  },
];
