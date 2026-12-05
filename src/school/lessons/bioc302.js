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
];
