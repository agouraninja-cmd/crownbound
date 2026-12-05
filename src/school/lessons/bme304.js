// BME 304 — Medical Imaging & Device Regulation. Professor Kwabena Dolphyne, the
// Devices Lab (the Apothecary Hall, Heartsease). How X-ray and CT, MRI and
// ultrasound see inside the body, how the FDA sorts a device into Class I, II or
// III, and how design controls and a design review keep a product honest. Its
// stations: 0 the demonstration table (phantom radiographs, device cards),
// 1 the signal bench (Marisol: the pulse-echo trace), 2 the treadmill and
// monitors (Dev: the chest-strap monitor under test). Needs BME 301 and 303.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bme304-1',
    title: 'X-ray and CT: seeing with radiation',
    minutes: 13,
    goals: [
      'Explain why bone, soft tissue and air look different on an X-ray',
      'Use attenuation, I = I₀e^(−μx), to find how much beam gets through',
      'Describe how a CT scanner builds a slice and what a Hounsfield unit is',
    ],
    steps: [
      {
        say: "Welcome to the Devices Lab. I'm Professor Dolphyne. Today we look inside a body without opening it, starting with the oldest way: X-rays.",
        board: {
          title: 'BME 304 · Lesson 1: X-ray and CT',
          lines: [
            'X-rays: a beam that the body absorbs unevenly',
            'The radiograph: a shadow picture',
            'CT: many shadows from many angles, solved by a computer',
            'The cost: ionizing radiation, kept as low as reasonable',
          ],
        },
      },
      { say: "I spent fifteen years on heart monitors, but every hospital I worked in had an imaging department down the hall. Engineers build all of it." },
      { say: 'An X-ray is light with a very short wavelength and a lot of energy per photon. It is invisible, and it passes through soft parts of the body.' },
      {
        say: 'In an X-ray tube, electrons are driven across tens of thousands of volts into a tungsten target. Most energy becomes heat. A little becomes X-rays.',
        board: {
          title: 'The X-ray tube',
          lines: [
            'Heated filament releases electrons',
            '60–120 kV pushes them into a tungsten target',
            'About 99% of the energy leaves as heat',
            'The rest leaves as a beam of X-ray photons',
          ],
        },
      },
      { say: 'The beam crosses the patient. Some photons are absorbed, some scatter, and some get straight through. The loss of beam is called attenuation.' },
      {
        say: 'Attenuation follows one clean law. Each centimeter of tissue removes the same fraction of what reaches it. Here it is, with a worked case.',
        board: {
          title: 'Attenuation (Beer–Lambert law)',
          lines: [
            'I = I₀ · e^(−μx)',
            'I₀ = beam going in · I = beam coming out',
            'μ = attenuation coefficient (per cm) · x = thickness (cm)',
            'Example: μ = 0.5 /cm, x = 2 cm → μx = 1',
            'I/I₀ = e^(−1) = 0.37, so 37% gets through',
          ],
        },
      },
      { say: 'Different tissues have different μ. Bone is dense and holds calcium, so it absorbs a lot. Muscle absorbs less. Air hardly absorbs at all.' },
      { say: 'The detector sits behind the patient. Where more beam arrives, the picture is darker. Where less arrives, it is whiter. So bone shows up white.' },
      {
        check: {
          ask: 'On a chest radiograph the lungs look dark and the ribs look white. Why?',
          replies: [
            'Lungs are full of air, which absorbs little, so more beam reaches the detector',
            'Lungs absorb more X-rays than ribs do',
            'The ribs glow when the beam hits them',
            'Lungs are thinner, so the beam is stronger there',
          ],
          right: 0,
          why: 'Air barely attenuates the beam, so a lot reaches the detector and the picture is dark. Ribs absorb much more, so little arrives and they look white.',
        },
      },
      { say: 'A radiograph has one weakness. It flattens the whole body into one shadow, so a small spot in the lung can hide behind a rib.' },
      {
        lab: {
          title: 'Reading a phantom radiograph',
          at: 0,
          intro: 'Come over to the demonstration table. I have a test block, called a phantom, and its X-ray picture. Tell me what you see.',
          steps: [
            {
              do: 'Look at the phantom block',
              see: 'It is a plastic slab shaped like a hand, with a bone-like ceramic rod inside, a small steel pin and an air-filled channel. Plastic stands in for soft tissue.',
            },
            {
              do: 'Look at its radiograph',
              ask: 'Which part of the phantom shows up whitest?',
              replies: ['The steel pin', 'The ceramic rod', 'The plastic around them', 'The air channel'],
              right: 0,
              why: 'Steel has the highest density and atomic number of the four, so it absorbs the most beam and shows up whitest. The air channel is the darkest.',
            },
            {
              do: 'Turn the phantom thicker',
              see: 'A second slab is stacked on the first. The whole picture gets lighter. Twice the thickness removes the same fraction twice over.',
            },
            {
              do: 'Compare plastic with the air channel',
              ask: 'Why can you see the air channel at all, since air is nothing?',
              replies: ['The beam crosses less absorbing material there, so more arrives', 'Air gives off its own light', 'Plastic reflects the beam away'],
              right: 0,
              why: 'The picture shows differences in attenuation. Along the channel the beam passes through less material, so more reaches the detector.',
            },
          ],
          record: 'In your own words: what does a white area on a radiograph mean?',
          after: 'White means a lot of beam was absorbed along that line. A radiograph is a map of attenuation.',
        },
      },
      { say: 'Radiation has a cost. X-ray photons can knock electrons off atoms and damage DNA. So the dose is always weighed against the benefit.' },
      {
        say: 'Dose is measured in sieverts. The rule is ALARA: as low as reasonably achievable. These are rough, typical values.',
        board: {
          title: 'Typical effective doses (rough)',
          lines: [
            'Chest X-ray: about 0.1 mSv',
            'Head CT: about 2 mSv',
            'Natural background in the U.S.: about 3 mSv a year',
            'Exact numbers vary with the machine, protocol and patient',
          ],
        },
      },
      { say: 'Now CT, computed tomography. Instead of one shadow, the machine takes hundreds, from every angle around the body, and a computer combines them.' },
      {
        say: 'Tube and detectors spin together inside the ring while the table slides through. Each ray gives one number: total attenuation along its path.',
        board: {
          title: 'How CT builds a slice',
          lines: [
            'Tube and detectors rotate around the patient',
            'Each ray measures the sum of μ along its path',
            'Many angles give enough equations to solve every tiny voxel',
            'The result: a slice with no overlapping ribs',
          ],
        },
      },
      { say: 'Godfrey Hounsfield built the first CT scanner, and the first patient scan was in 1971. He and Allan Cormack shared the Nobel Prize in 1979.' },
      {
        say: 'CT numbers are Hounsfield units, set by water and air. Water is 0, air is −1000. The screen shows a window of that range, so you choose what to see.',
        board: {
          title: 'Hounsfield units (HU)',
          lines: [
            'HU = 1000 × (μ − μ_water) / μ_water',
            'Air −1000 · lung about −800 · fat about −100',
            'Water 0 · blood about 40 · muscle about 50',
            'Bone: hundreds to over 1000',
          ],
        },
      },
      {
        check: {
          ask: 'A small round spot inside the belly measures about −95 HU. What tissue is it most likely to be?',
          replies: ['Fat', 'Bone', 'Water in a cyst', 'Air in the bowel'],
          right: 0,
          why: 'Fat sits near −100 HU. A simple fluid-filled cyst reads close to 0, bone is hundreds higher, and gas in the bowel is near −1000.',
        },
      },
      {
        solve: {
          title: 'How much beam gets through?',
          prompt: 'Soft tissue has μ = 0.3 per cm at this beam energy. The beam crosses 4 cm of it. What fraction of the beam gets through? Use `I/I₀ = e^(−μx)`.',
          answer: 0.30,
          tolerance: 0.01,
          accept: ['30'],
          hints: [
            'First multiply: μx = 0.3 × 4 = 1.2.',
            'Now find e^(−1.2). Your calculator has an e^x key: enter −1.2 and press it. It is about 0.30.',
          ],
          solution: 'μx = 0.3 × 4 = 1.2. I/I₀ = e^(−1.2) = 0.301. About 30% of the beam gets through, and 70% is absorbed or scattered.',
          after: 'Add another 4 cm and 30% of that 30% gets through: 9%. That is why thick parts of the body need more beam.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does CT show a slice of the body without the ribs overlapping the lung?',
          look: ['angles', 'slice', 'computer', 'attenuation'],
          model: 'The scanner measures attenuation along rays from many angles around one thin slice. A computer solves for the attenuation of each small voxel in that slice, so nothing in front or behind is stacked on top.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: a radiograph is one shadow, a CT is a solved set of shadows, and both pay for the picture with a little radiation.' },
    ],
    recap: [
      'X-rays are absorbed unevenly: bone a lot, soft tissue less, air hardly at all. A radiograph maps that attenuation.',
      'Attenuation follows I = I₀e^(−μx): each centimeter removes the same fraction of the beam.',
      'CT measures many rays from many angles and a computer solves for each voxel, giving a slice in Hounsfield units.',
      'X-rays are ionizing, so dose is weighed against benefit and kept as low as reasonably achievable (ALARA).',
    ],
    words: [
      { term: 'attenuation', means: 'the loss of an X-ray beam as it is absorbed and scattered in tissue' },
      { term: 'radiograph', means: 'a single projection X-ray picture; whiter means more absorption' },
      { term: 'computed tomography', means: 'CT: slices of the body rebuilt by computer from X-ray measurements at many angles' },
      { term: 'Hounsfield unit', means: 'the CT scale where water is 0 and air is −1000' },
      { term: 'voxel', means: 'a tiny cube of tissue; a CT slice is a grid of them' },
      { term: 'ALARA', means: 'as low as reasonably achievable: the rule for radiation dose' },
      { term: 'sievert', means: 'the unit of effective radiation dose; medical doses are in millisieverts (mSv)' },
    ],
    homework: {
      deed: 'Find what imaging you or a family member has had, and ask why',
      how: "Ask a parent, a doctor's office or your own records which scans or X-rays you have had (a dental X-ray counts). For each one, write down the type, the body part and why it was ordered. Then look up the typical dose for one of them and compare it with a year of natural background, about 3 mSv in the U.S.",
      link: 'https://www.radiologyinfo.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bme304-2',
    title: 'MRI and ultrasound',
    minutes: 13,
    goals: [
      'Explain how MRI uses hydrogen, a magnet and radio waves to make an image',
      'Use the echo time and the speed of sound to find the depth of a reflector',
      'Choose between CT, MRI and ultrasound for a given question',
    ],
    steps: [
      {
        say: 'Two more ways to see inside, and neither uses ionizing radiation. One uses a huge magnet and radio waves. The other uses sound.',
        board: {
          title: 'BME 304 · Lesson 2: MRI and ultrasound',
          lines: [
            'MRI: hydrogen nuclei, a strong magnet, radio waves',
            'Ultrasound: sound pulses and their echoes',
            'Neither one uses ionizing radiation',
            'Each is best at something different',
          ],
        },
      },
      { say: 'MRI is magnetic resonance imaging. It looks mostly at hydrogen, which is plentiful in the body because the body is mostly water and fat.' },
      { say: 'The nucleus of a hydrogen atom is a single proton, and a proton behaves like a tiny spinning magnet. That is the whole starting point.' },
      {
        say: 'The magnet is very strong, usually 1.5 or 3 tesla. Earth’s own field is about fifty millionths of a tesla: tens of thousands of times weaker.',
        board: {
          title: 'The Larmor frequency',
          lines: [
            'In a field B, hydrogen protons wobble (precess) at',
            'f = 42.58 MHz per tesla × B',
            'At 1.5 T: f = 63.9 MHz',
            'That is in the radio band: FM radio is about 100 MHz',
          ],
        },
      },
      { say: 'Here is the trick. A radio pulse at exactly that frequency tips the protons over. When it stops, they swing back and give off a faint radio signal.' },
      { say: 'A coil around the body picks up that signal like an antenna. Water, fat and muscle swing back at different rates, and the picture comes from that.' },
      { say: 'To know where a signal came from, gradient coils make the field stronger on one side. Then frequency tells position. The knocking is those coils.' },
      {
        say: 'Two recovery times make the contrast. Technologists pick which one to show, and it changes what lights up.',
        board: {
          title: 'T1 and T2 pictures',
          lines: [
            'T1-weighted: fat bright, fluid dark. Good for anatomy.',
            'T2-weighted: fluid bright. Good for swelling and disease.',
            'Dense bone is dark on both: little water to give signal',
            'Contrast agent: gadolinium, for blood vessels and tumors',
          ],
        },
      },
      {
        check: {
          ask: 'A patient has a suspected torn knee ligament and no metal in the body. Which scan fits best?',
          replies: ['MRI, since it shows ligaments and cartilage well', 'A plain chest X-ray', 'CT, because ligaments show bone detail', 'Ultrasound through the kneecap'],
          right: 0,
          why: 'MRI is the best common test for ligaments, cartilage and other soft tissue. CT and X-ray are better at bone. Ultrasound cannot see through bone.',
        },
      },
      { say: 'MRI is slow, often thirty minutes or more, loud and expensive. And the magnet is always on. A steel oxygen tank or scissors can fly across the room.' },
      { say: 'Metal inside a patient needs screening: some pacemakers and implants are labeled MR Conditional, which means safe only under stated conditions.' },
      {
        solve: {
          title: 'Larmor frequency at 3 tesla',
          prompt: 'Hydrogen precesses at 42.58 MHz per tesla. What frequency must the radio pulse have in a 3.0 tesla scanner?',
          answer: 127.7,
          tolerance: 0.3,
          unit: 'MHz',
          hints: [
            'The frequency is proportional to the field: f = 42.58 × B.',
            '42.58 × 3.0 is about 127.7. At 1.5 T you saw 63.9, which is half of this.',
          ],
          solution: 'f = 42.58 MHz/T × 3.0 T = 127.74 MHz, about 127.7 MHz. Doubling the field doubles the frequency.',
          after: 'Higher field gives a stronger signal and a sharper picture, but it costs more and has stricter safety rules.',
        },
      },
      { say: 'Now ultrasound: sound above human hearing. Medical machines use 2 to 18 megahertz, made by a piezoelectric crystal that flexes under voltage.' },
      {
        say: 'The probe sends a short pulse, then listens. Where tissues meet and differ in acoustic impedance, sound reflects. The echo’s time gives depth.',
        board: {
          title: 'Pulse-echo depth',
          lines: [
            'Sound travels at c ≈ 1540 m/s in soft tissue',
            'The pulse goes down and back, so divide by 2:',
            'depth = c × t / 2',
            'Example: t = 65 µs → 1540 × 0.000065 / 2 = 5.0 cm',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a pulse-echo trace',
          at: 1,
          intro: 'Come over to the signal bench. Marisol has a tissue phantom and a probe wired to a screen. Read the echoes with her.',
          steps: [
            {
              do: 'Fire a pulse into the phantom',
              see: 'A tall spike marks the pulse leaving the probe at time zero. Later, two smaller spikes appear on the trace: echoes from two layers inside.',
            },
            {
              do: 'Read the first echo',
              ask: 'The first echo arrives at 26 µs. How deep is that layer? (c = 1540 m/s)',
              replies: ['4.0 cm', '2.0 cm', '1.0 cm'],
              right: 1,
              why: 'Depth = c × t / 2 = 1540 × 0.000026 / 2 = 0.020 m, which is 2.0 cm. If you forgot the divide by 2 you got 4.0 cm.',
            },
            {
              do: 'Read the second echo',
              see: 'The second spike comes at 78 µs. Three times the delay means three times the depth: 6.0 cm. It is also smaller, because the sound has lost strength going farther.',
            },
            {
              do: 'Switch to the high-frequency probe',
              ask: 'The target is only 2 cm deep and you want fine detail. Which probe?',
              replies: ['The high-frequency probe', 'The low-frequency probe', 'It makes no difference'],
              right: 0,
              why: 'Higher frequency gives sharper detail but is absorbed faster, so it does not reach far. For a shallow target it is the right choice.',
            },
            {
              do: 'Lift the probe off the gel',
              see: 'The echoes vanish. A thin film of air between probe and skin reflects nearly all the sound. That is why technologists use gel.',
            },
          ],
          record: 'In your own words: why do echoes arrive later from deeper layers, and why is gel used?',
          after: 'That trace is the heart of every ultrasound image. A scanner just does it along many lines and draws the results.',
        },
      },
      { say: 'Bone and air reflect nearly all the sound, so ultrasound struggles there. It works well on a fetus or the heart, but cannot see into air-filled lungs.' },
      {
        say: 'Ultrasound also measures motion. Blood moving toward the probe raises the echo frequency a little, and moving away lowers it. That is Doppler.',
        board: {
          title: 'Which scan for which question?',
          lines: [
            'CT: fast, bone, lungs, bleeding in an emergency',
            'MRI: brain, spine, joints and soft tissue, no radiation',
            'Ultrasound: pregnancy, heart, gallbladder, blood flow',
            'Ultrasound is cheap, portable and radiation-free',
            'X-ray: first look at bones and chest',
          ],
        },
      },
      {
        check: {
          ask: 'You must scan an adult abdomen about 12 cm deep. Which ultrasound probe frequency is the best choice?',
          replies: ['About 3 MHz, for depth', 'About 15 MHz, for detail', 'Any, since gel handles the depth', 'About 18 MHz, the highest available'],
          right: 0,
          why: 'Deep targets need a low frequency, about 2 to 5 MHz, because high frequencies are absorbed before they get that far. High frequencies are for shallow structures like the thyroid.',
        },
      },
      {
        solve: {
          title: 'Depth of an echo',
          prompt: 'In a soft-tissue phantom an echo returns 130 µs after the pulse. How deep is the reflector? Use c = 1540 m/s and give the answer in centimeters.',
          answer: 10.0,
          tolerance: 0.2,
          unit: 'cm',
          hints: [
            '130 µs is 0.000130 s. The sound travels down and back, so use depth = c × t / 2.',
            '1540 × 0.000130 = 0.2002 m. Half of that is about 0.100 m, which is how many centimeters?',
          ],
          solution: 'depth = 1540 m/s × 0.000130 s / 2 = 0.1001 m = about 10.0 cm.',
          after: 'Ten centimeters is a typical depth for a kidney or the liver, and the round trip takes about a tenth of a millisecond.',
        },
      },
      {
        note: {
          prompt: 'Write a one-line rule for choosing among X-ray, CT, MRI and ultrasound.',
          example: 'Bone and speed: CT. Soft tissue and no radiation: MRI. Moving, shallow or a fetus: ultrasound.',
        },
      },
      { pause: PAUSE },
      { say: 'The engineering question is always the same: what physical property differs between the two things I need to tell apart, and what can I measure?' },
    ],
    recap: [
      'MRI uses hydrogen protons, a strong magnet and radio pulses at f = 42.58 MHz/T × B; gradient coils give position.',
      'MRI is best for soft tissue and uses no ionizing radiation, but it is slow, loud, and metal must be screened.',
      'Ultrasound is pulse-echo: depth = c × t / 2 with c about 1540 m/s. Higher frequency gives detail but less depth.',
      'Air and bone block ultrasound. CT is best for bone, lungs and emergencies; Doppler measures flow.',
    ],
    words: [
      { term: 'tesla', means: 'the unit of magnetic field strength; clinical MRI uses about 1.5 to 3 T' },
      { term: 'Larmor frequency', means: 'the frequency protons precess at in a field: 42.58 MHz per tesla for hydrogen' },
      { term: 'gradient coil', means: 'a coil that varies the field with position so the signal frequency encodes location' },
      { term: 'T1 and T2', means: 'the two relaxation times of MRI signal; the weighting decides what is bright' },
      { term: 'piezoelectric', means: 'a crystal that changes shape under voltage and makes voltage when squeezed; the heart of a probe' },
      { term: 'acoustic impedance', means: 'how strongly a tissue resists sound; echoes form where it changes' },
      { term: 'Doppler', means: 'the shift in echo frequency caused by motion, used to measure blood flow' },
    ],
    homework: {
      deed: 'Look up the depth and frequency of three ultrasound uses',
      how: 'Choose three ultrasound uses: a fetal scan, an echocardiogram and a thyroid or vein scan. For each, look up the usual probe frequency range, then work out the round-trip echo time for a reflector at 5 cm using t = 2d / c with c = 1540 m/s (answer: about 65 µs). Write a line on why shallow scans use higher frequencies.',
      link: 'https://www.radiologyinfo.org/en/info/genus',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bme304-3',
    title: 'How the FDA classifies devices: I, II, III',
    minutes: 13,
    goals: [
      'Sort a device into FDA Class I, II or III by its risk',
      'Match each class to its pathway: exempt, 510(k) or PMA',
      'Say the difference between a device that is cleared and one that is approved',
    ],
    steps: [
      {
        say: "Marisol's monitors, the pulse oximeter on the bench, the scanner down the hall: none could be sold in the United States without FDA review.",
        board: {
          title: 'BME 304 · Lesson 3: FDA device classes',
          lines: [
            'Regulation scales with risk',
            'Class I, II, III and their pathways',
            'Cleared is not the same as approved',
            'Novel devices and the De Novo route',
          ],
        },
      },
      { say: 'In the U.S., the FDA regulates devices through its center called CDRH. The key law is the Medical Device Amendments of 1976.' },
      { say: 'The big idea: a tongue depressor and a heart valve should not face the same hurdle. So the FDA sorts every device into one of three classes by risk.' },
      {
        say: 'Class depends on the risk of the device and on its intended use. Higher class, stricter review. Here is the map.',
        board: {
          title: 'The three classes',
          lines: [
            'Class I: low risk · general controls · most are exempt',
            'Class II: moderate risk · general + special controls · 510(k)',
            'Class III: high risk · general controls + PMA',
            'General controls: registration, labeling, quality system,',
            'and reporting of injuries and malfunctions',
          ],
        },
      },
      {
        say: 'Class I is lowest risk: elastic bandages, tongue depressors, handheld surgical tools. Most skip premarket review but still follow general controls.',
        board: {
          title: 'Examples by class',
          lines: [
            'Class I: elastic bandage, tongue depressor, manual stethoscope',
            'Class II: powered wheelchair, infusion pump, MRI, CT',
            'Class III: pacemaker, heart valve, implanted defibrillator',
            'Risk and intended use decide it, not the technology',
          ],
        },
      },
      { say: 'Class II is moderate risk: powered wheelchairs, infusion pumps, ultrasound, even MRI and CT scanners. Special controls apply, like standards.' },
      { say: 'Most Class II devices go through a 510(k). The maker shows the new device is substantially equivalent to a legally marketed device called a predicate.' },
      { say: 'Class III is high risk: devices that support life, or could cause serious harm if they fail. Pacemakers, heart valves, implanted defibrillators.' },
      {
        say: 'Class III devices need a premarket approval, a PMA. It needs valid scientific evidence of safety and effectiveness, usually from a clinical trial.',
        board: {
          title: 'Words that matter',
          lines: [
            '510(k) → the FDA clears the device',
            'PMA → the FDA approves the device',
            'Predicate = an already-marketed device you compare against',
            'IDE = permission to run a trial of a significant-risk device',
          ],
        },
      },
      {
        check: {
          ask: 'A company wants to sell a powered wheelchair much like ones already on the market. Which class and path are most likely?',
          replies: ['Class II through a 510(k)', 'Class III through a PMA', 'Class I with no review at all', 'No FDA review applies to wheelchairs'],
          right: 0,
          why: 'Powered wheelchairs are Class II. A similar device already exists, so the maker shows substantial equivalence to it in a 510(k).',
        },
      },
      { say: 'Class follows intended use, not just technology. The same laser could be a low-risk cosmetic tool or, used in eye surgery, a much higher class.' },
      { say: 'What if nothing like it exists? A new device with no predicate starts in Class III. If its risk is low or moderate, the maker can request De Novo.' },
      {
        lab: {
          title: 'Sorting device cards',
          at: 0,
          intro: 'Come over to the demonstration table. I laid out device cards. Sort each one the way the FDA would.',
          steps: [
            {
              do: 'Pick up the elastic bandage card',
              ask: 'An ordinary elastic bandage. Which class?',
              replies: ['Class I', 'Class II', 'Class III'],
              right: 0,
              why: 'It is low risk and simple. Class I devices like this one are generally exempt from premarket review.',
            },
            {
              do: 'Pick up the infusion pump card',
              ask: 'A hospital pump that delivers drugs at a set rate. Which class?',
              replies: ['Class I', 'Class II', 'Class III'],
              right: 1,
              why: 'An error can seriously hurt someone, so it is above Class I. Infusion pumps are Class II and need special controls.',
            },
            {
              do: 'Pick up the pacemaker card',
              ask: 'An implanted pacemaker. Which class and pathway?',
              replies: ['Class II, 510(k)', 'Class III, PMA', 'Class I, exempt'],
              right: 1,
              why: 'It is implanted and life-sustaining. That is Class III, which needs premarket approval backed by clinical evidence.',
            },
            {
              do: 'Pick up the MRI scanner card',
              ask: 'A new MRI scanner from a maker with older cleared models. Which path?',
              replies: ['510(k) against its own earlier scanner', 'A full PMA', 'No review'],
              right: 0,
              why: 'MRI scanners are Class II. A new model is typically compared to a predicate in a 510(k), often the maker’s own earlier scanner.',
            },
            {
              do: 'Pick up the blank card',
              see: 'A device with a new kind of sensor, low risk, and no predicate in sight. It would default to Class III, so the maker would use De Novo to ask for Class II.',
            },
          ],
          record: 'In your own words: what makes one device Class III and another Class I?',
          after: 'Risk and intended use decide it. Same engineering skill, very different paperwork.',
        },
      },
      {
        check: {
          ask: 'A scanner’s box says "FDA approved". If it went through a 510(k), what is the accurate word?',
          replies: ['FDA cleared', 'FDA invented', 'FDA certified safe forever', 'FDA exempt'],
          right: 0,
          why: 'A 510(k) ends in clearance. Approval is the word for a PMA. People use "approved" loosely, but engineers keep the difference.',
        },
      },
      { say: 'A 510(k) holds the device description, its indications for use, a comparison with the predicate and performance testing. Many need no clinical trial.' },
      { say: 'The work continues after sale. Makers must report serious injuries and malfunctions, and the FDA keeps a public database of the reports, called MAUDE.' },
      { say: "A dangerous device can be recalled. Do not mix the numbers up: recall classes also run I to III, and a Class I recall is the most serious." },
      {
        solve: {
          title: 'Classify the defibrillator',
          prompt: 'An implantable cardioverter-defibrillator sits in the chest and shocks the heart back to a normal rhythm. Which FDA device class is it? Type the Roman numeral.',
          answer: 'III',
          accept: ['3', 'three', 'class III', 'class 3'],
          hints: [
            'Ask three questions: does it support or sustain life, does it stay inside the body, and could a failure cause serious harm?',
            'It answers yes to all three. The highest class has the Roman numeral that is three strokes.',
          ],
          solution: 'It supports life, it is implanted, and a failure could be fatal. That makes it Class III, which needs a PMA with clinical evidence.',
          after: 'Years of testing and clinical evidence sit behind every one of them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the FDA give a pacemaker a harder review than an elastic bandage?',
          look: ['risk', 'harm', 'life', 'class'],
          model: 'Review scales with risk. A failed bandage causes little harm, while a failed pacemaker can kill, so the FDA wants strong clinical evidence of safety and effectiveness before it is sold.',
        },
      },
      { pause: PAUSE },
      { say: 'The point to carry out the door: the question is never "which technology". It is "what happens to a person if this fails".' },
    ],
    recap: [
      'FDA classes follow risk and intended use: Class I low, Class II moderate, Class III high.',
      'Class I is mostly exempt; Class II usually needs a 510(k) showing substantial equivalence; Class III needs a PMA.',
      'A 510(k) is cleared; a PMA is approved. A novel low or moderate risk device can ask for De Novo.',
      'After sale, makers report injuries and malfunctions, and the FDA tracks them and can order recalls.',
    ],
    words: [
      { term: 'CDRH', means: 'the FDA center that regulates medical devices' },
      { term: '510(k)', means: 'a premarket notification showing a device is substantially equivalent to a predicate' },
      { term: 'predicate', means: 'a legally marketed device that a new device is compared against' },
      { term: 'PMA', means: 'premarket approval: the strictest pathway, used for most Class III devices' },
      { term: 'De Novo', means: 'a route that classifies a new low or moderate risk device into Class I or II' },
      { term: 'special controls', means: 'extra requirements for Class II, such as standards or special labeling' },
      { term: 'MAUDE', means: 'the FDA’s public database of reports of device problems' },
    ],
    homework: {
      deed: 'Find the class of three devices in the FDA database',
      how: "Open the FDA's free Device Classification database. Search three devices you can find at home or in a pharmacy (a thermometer, a pulse oximeter and a blood pressure cuff). Write each one's class and its regulation number. Then search one device in the 510(k) database and note its predicate.",
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPCD/classification.cfm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bme304-4',
    title: 'Design controls and a design review',
    minutes: 13,
    goals: [
      'Put user needs, design inputs, outputs, verification and validation in order',
      'Tell verification from validation on a real example',
      'Explain what a design review is for and score a risk with severity × occurrence × detection',
    ],
    steps: [
      {
        say: "Dev is on the treadmill testing a chest-strap heart monitor. Today we follow one product from a person's need to a documented, reviewed design.",
        board: {
          title: 'BME 304 · Lesson 4: Design controls',
          lines: [
            'Why design needs rules',
            'Needs → inputs → outputs → verification → validation',
            'Design review and risk',
            'The paper trail that proves it',
          ],
        },
      },
      { say: 'A device can fail from its design, not only its making. The Safe Medical Devices Act of 1990 had the FDA add design controls to the quality rules.' },
      { say: 'Design controls are a documented method for turning an idea into a product. Today they sit in the FDA quality rules and in the standard ISO 13485.' },
      {
        say: 'The order matters. Each step feeds the next, and each is written down in the design history file.',
        board: {
          title: 'The design control path',
          lines: [
            'User needs → what people want, in their words',
            'Design inputs → measurable requirements',
            'Design outputs → drawings, code, specs, labeling',
            'Verification: outputs meet inputs',
            'Validation: the device meets user needs',
          ],
        },
      },
      { say: 'Start with user needs. For the chest strap: "I want to know how hard my heart is working while I run." Plain words from the person who will use it.' },
      { say: 'Now turn it into design inputs an engineer can test. "Accurate" is useless. "Within 5 beats per minute of a reference ECG, 40 to 200" is testable.' },
      { say: 'Design outputs are what you hand to manufacturing: drawings, schematics, software, specifications and labeling. Outputs must satisfy the inputs.' },
      {
        check: {
          ask: 'Which of these is a good design input for the heart-rate strap?',
          replies: [
            'The strap shall be easy to use',
            'The strap shall read within ±5 bpm of a reference ECG from 40 to 200 bpm',
            'The strap shall look modern',
            'The strap shall be better than the competitor',
          ],
          right: 1,
          why: 'A design input must be specific and testable. Only the second has a number, a range and a method for checking it. The others cannot be tested or proved.',
        },
      },
      {
        say: 'Now two words people mix up. Verification asks: did we build it right? Validation asks: did we build the right thing?',
        board: {
          title: 'Verification versus validation',
          lines: [
            'Verification: tests that outputs meet inputs',
            '   Bench test against a reference. Pass/fail by the spec.',
            'Validation: proof it meets user needs in use',
            '   Real users, real or simulated use, production units',
          ],
        },
      },
      {
        lab: {
          title: 'Verify and validate the strap',
          at: 2,
          intro: 'Come over to the treadmill. Dev is wearing the strap and a reference ECG. We will run one verification test and one validation test.',
          steps: [
            {
              do: 'Read the requirement',
              see: 'The input says: within ±5 bpm of the reference ECG from 40 to 200 bpm. The test: step the speed up and compare the strap with the ECG at each stage.',
            },
            {
              do: 'Compare at a slow jog',
              ask: 'Strap reads 148 and the reference reads 150. Does it pass at this point?',
              replies: ['Yes, the error is 2 bpm', 'No, any difference fails', 'You cannot tell without a third monitor'],
              right: 0,
              why: 'The requirement is ±5 bpm. An error of 2 bpm is inside it, so this point passes. A spec turns opinions into a pass or fail.',
            },
            {
              do: 'Compare at a fast run',
              ask: 'Strap reads 175 and the reference reads 183. The error is 8 bpm. What now?',
              replies: ['Record a failure, fix the design, then re-verify', 'Ignore it: one point does not matter', 'Change the requirement to ±10 bpm so it passes'],
              right: 0,
              why: 'A failed test is logged as a nonconformance. You fix the cause and run the test again. Quietly loosening the requirement to pass defeats the whole point.',
            },
            {
              do: 'Hand Dev the strap cold',
              see: 'Dev struggles with the clasp while his hands are sweaty, and wears it too loosely on the first try. The numbers meet the spec, but a user cannot fit it.',
            },
            {
              do: 'Name this kind of test',
              ask: 'Watching a real user try to put on the strap is which activity?',
              replies: ['Validation, including usability testing', 'Verification', 'Design transfer'],
              right: 0,
              why: 'It checks the device against what a person needs, in use. A device can pass every verification test and still fail validation because nobody can use it right.',
            },
          ],
          record: 'In your own words: why can a device pass verification and still fail validation?',
          after: 'That is what I mean when I say a device nobody can use does not work.',
        },
      },
      { say: 'Risk management runs alongside, under the standard ISO 14971. List each hazard, the harm it could cause, how likely it is and how bad. Then reduce it.' },
      {
        say: 'Many teams score a failure with three numbers from one to ten. Their product is the risk priority number. The biggest ones are fixed first.',
        board: {
          title: 'Scoring a failure (FMEA)',
          lines: [
            'Severity: how bad is the harm?',
            'Occurrence: how often will it happen?',
            'Detection: how likely we MISS it (10 = we would not notice)',
            'RPN = severity × occurrence × detection',
            'Attack the highest RPN first',
          ],
        },
      },
      {
        solve: {
          title: 'Risk priority number',
          prompt: 'A failure mode: the strap reads falsely low during hard exercise. Severity 8, occurrence 3, detection 5 (hard to notice). What is the RPN?',
          answer: 120,
          hints: [
            'RPN is the three scores multiplied together: severity × occurrence × detection.',
            '8 × 3 = 24. Now multiply 24 by 5.',
          ],
          solution: 'RPN = 8 × 3 × 5 = 120. A failure with RPN 120 would be ranked above one scoring, say, 4 × 3 × 3 = 36.',
          after: 'Score, rank, fix, and score again. The number is a tool for ranking, not a magic safety label.',
        },
      },
      { say: 'Now the design review. At planned stages, the team stops and holds a formal, documented meeting to question the design before more money is spent.' },
      {
        say: 'A review needs people from every function involved, a reviewer with no direct responsibility for the design, and a record of what was found.',
        board: {
          title: 'A design review asks',
          lines: [
            'Does every user need trace to an input, output and test?',
            'Are the risks identified and reduced?',
            'Is anything unclear, untestable or missing?',
            'Actions assigned, owners named, dates set',
            'Minutes go in the design history file',
          ],
        },
      },
      {
        check: {
          ask: 'Why must someone with no direct responsibility for the design join the review?',
          replies: [
            'Authors miss their own blind spots; an outsider asks the awkward questions',
            'They sign the paperwork so the team does not have to',
            'The FDA requires every employee to attend',
            'They make the meeting shorter',
          ],
          right: 0,
          why: 'People close to a design assume what they know. An independent reviewer questions assumptions and catches gaps. Their value is the fresh eye.',
        },
      },
      { say: 'A traceability matrix links each need to its input, output and test. An empty cell is a hole in the design, found on paper and not in a patient.' },
      {
        explain: {
          ask: 'In your own words: what is the difference between verification and validation? Use the heart-rate strap.',
          look: ['inputs', 'user', 'right', 'tested'],
          model: 'Verification checks that the strap meets its written requirements, like reading within 5 bpm of the ECG. Validation checks that real users can use it for its purpose. It can pass the first and fail the second.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a whole product in a page: need, requirement, build, test, check the user, review, record. Good engineers do it with no complaining.' },
    ],
    recap: [
      'Design controls run: user needs, design inputs, design outputs, verification, validation, all documented in the design history file.',
      'A good input is specific and testable. Verification asks "did we build it right?"; validation asks "did we build the right thing?"',
      'RPN = severity × occurrence × detection ranks failure modes so the worst are fixed first.',
      'A design review is a formal, recorded meeting with an independent reviewer; a traceability matrix shows no need was dropped.',
    ],
    words: [
      { term: 'design input', means: 'a measurable, testable requirement the design must meet' },
      { term: 'design output', means: 'what the design produces: drawings, code, specifications, labeling' },
      { term: 'verification', means: 'confirming by test that design outputs meet design inputs' },
      { term: 'validation', means: 'confirming that the device meets user needs in actual or simulated use' },
      { term: 'design review', means: 'a formal, documented meeting that evaluates the design at a planned stage' },
      { term: 'design history file', means: 'the record of a design’s development (ISO 13485 calls it the design and development file)' },
      { term: 'risk priority number', means: 'severity × occurrence × detection, used to rank failure modes' },
    ],
    homework: {
      deed: 'Write needs, inputs and tests for an everyday device',
      how: 'Pick something near you, such as a water bottle, a bike light or a phone charger. Write three user needs in plain words. Turn each into a measurable design input with a number. For each input write one verification test and one validation test. Put them in a three-column table.',
      link: 'https://www.fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/design-controls',
    },
  },
];

export const EXAM = [
  {
    ask: 'A beam passes through tissue where μx = 0.7 in total. Roughly what fraction of it gets through? (e^−0.7 ≈ 0.50)',
    replies: ['About 70%', 'About 50%', 'About 30%', 'About 7%'],
    right: 1,
    why: 'I/I₀ = e^(−μx) = e^(−0.7), which is about 0.50. Half the beam gets through. The 0.7 is an exponent, not a percentage.',
  },
  {
    ask: 'On a CT image, a region measures about +900 HU. What is it most likely to be?',
    replies: ['Air in the lung', 'Fat', 'Dense bone', 'Water in a cyst'],
    right: 2,
    why: 'Hounsfield units run from −1000 for air to 0 for water, and bone reads in the hundreds or higher. +900 is dense bone. Fat is near −100.',
  },
  {
    ask: 'Why does a CT slice avoid the problem of a rib hiding a lung nodule that a plain chest radiograph has?',
    replies: [
      'CT measures many angles and solves for each voxel in a thin slice',
      'CT uses a stronger beam that passes through ribs',
      'CT adds contrast that dissolves bone',
      'CT uses sound instead of X-rays',
    ],
    right: 0,
    why: 'A radiograph stacks everything along each ray into one shadow. CT rotates around the body and reconstructs a thin slice, so structures in front and behind are not superimposed.',
  },
  {
    ask: 'Which statement about MRI is correct?',
    replies: [
      'It images mostly hydrogen nuclei using a magnet and radio waves',
      'It uses ionizing X-rays like CT',
      'It is the best test for a broken rib in an emergency',
      'It can be used safely with any implant',
    ],
    right: 0,
    why: 'MRI relies on hydrogen protons in a strong field and radio pulses, with no ionizing radiation. It is slow and requires screening for metal, and CT is faster for emergencies.',
  },
  {
    ask: 'An ultrasound echo returns 52 µs after the pulse. If c = 1540 m/s, how deep is the reflector?',
    replies: ['8.0 cm', '16.0 cm', '2.0 cm', '4.0 cm'],
    right: 3,
    why: 'depth = c × t / 2 = 1540 × 0.000052 / 2 = 0.040 m, which is 4.0 cm. The pulse travels down and back, so the time is halved.',
  },
  {
    ask: 'Why is a gel layer used between an ultrasound probe and the skin?',
    replies: [
      'To cool the crystal',
      'To remove air, which would reflect nearly all the sound',
      'To increase the X-ray dose',
      'To make the skin transparent to light',
    ],
    right: 1,
    why: 'A thin film of air has a very different acoustic impedance from tissue and reflects almost all the sound. Gel couples the probe to the skin.',
  },
  {
    ask: 'A new, low-risk device is much like an already cleared one and is Class II. What is the usual pathway, and what is the FDA outcome called?',
    replies: ['PMA, and it is approved', 'Exempt, and it is certified', '510(k), and it is cleared', 'De Novo, and it is approved'],
    right: 2,
    why: 'Class II devices usually go through a 510(k) by showing substantial equivalence to a predicate, and the result is clearance. Approval is the word for a PMA.',
  },
  {
    ask: 'Which device is most clearly Class III?',
    replies: ['A tongue depressor', 'An elastic bandage', 'A diagnostic ultrasound scanner', 'A replacement heart valve'],
    right: 3,
    why: 'Class III is for high-risk devices that support life or could cause serious harm if they fail. A heart valve is implanted and life-critical. The other three are Class I or Class II.',
  },
  {
    ask: 'A design requirement reads "The thermometer shall be accurate." What is wrong with it as a design input?',
    replies: [
      'It is too short to be a requirement',
      'It names a part instead of a function',
      'It should be a user need only, never an input',
      'It cannot be tested because it gives no number, range or method',
    ],
    right: 3,
    why: 'A design input must be measurable so verification can prove it. "Accurate" gives nothing to test. "Within ±0.2 °C of a reference from 35 to 42 °C" does.',
  },
  {
    ask: 'A glucose meter passes every bench test against its specification, but many first-time users misread its display. Which activity found the problem, and what does it tell you?',
    replies: [
      'Verification, showing the specification was wrong',
      'Design transfer, showing manufacturing was wrong',
      'Validation, showing it did not meet user needs in use',
      'Risk scoring, showing the RPN was too low',
    ],
    right: 2,
    why: 'Watching real users is validation, including usability testing. Passing verification only proves it matches the written specification, not that people can use it correctly.',
  },
];
