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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bme304-5',
    title: 'Beam, filters and dose: working the numbers',
    minutes: 13,
    goals: [
      'Use the half-value layer to find how much beam a filter or shield lets through',
      'Use the inverse-square law to see how distance protects staff',
      'Compare a scan’s effective dose with natural background and say it in plain words',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the ideas. Unit 2 is practice: harder numbers, the mistakes people really make, and how to check your own work. We start with dose.',
        board: {
          title: 'BME 304 · Lesson 5: Working the numbers',
          lines: [
            'Half-value layer: how thick to halve the beam',
            'Inverse square: how distance protects you',
            'Effective dose: comparing scans honestly',
            'Check every answer: does it make sense?',
          ],
        },
      },
      { say: 'Remember I = I₀e^(−μx). It is exact, but on the job people often use an easier yardstick: the half-value layer, or HVL.' },
      {
        say: 'The HVL is the thickness of a material that cuts the beam in half. Each further HVL halves what is left. Here is the link to μ.',
        board: {
          title: 'Half-value layer (HVL)',
          lines: [
            'HVL = ln 2 / μ = 0.693 / μ',
            '1 HVL → 1/2 · 2 HVL → 1/4 · 3 HVL → 1/8',
            'n HVL → (1/2)ⁿ of the beam gets through',
            'A diagnostic beam: a few mm of aluminum per HVL',
          ],
        },
      },
      { say: 'The HVL depends on the beam. A harder, higher-energy beam needs a thicker layer to be halved, so an HVL is always quoted with its beam energy.' },
      { say: 'A worked case. Lead has an HVL of about 0.25 mm at typical diagnostic energies. An apron of 0.5 mm is two HVLs, so a quarter gets through.' },
      { say: 'Real aprons do a little better than that, because scattered rays are lower in energy and lead stops them more easily. The rule gives a safe estimate.' },
      {
        check: {
          ask: 'A filter is 3 HVLs thick. What fraction of the beam gets through?',
          replies: ['One eighth', 'One third', 'One sixth', 'One ninth'],
          right: 0,
          why: 'Each HVL halves the beam: ½ × ½ × ½ = ⅛. The common mistake is to divide by 3, treating the layers as if they added instead of multiplied.',
        },
      },
      {
        lab: {
          title: 'Measuring the half-value layer',
          at: 0,
          intro: 'Come to the demonstration table. A dosimeter sits under a beam, and I have a stack of 1 mm aluminum sheets. Let us find this beam’s HVL.',
          steps: [
            { do: 'Read the open beam', see: 'With no filter in place the dosimeter reads 4.0 units. That is I₀, the number everything else is compared with.' },
            {
              do: 'Add aluminum one sheet at a time',
              see: 'The readings fall: 3.2 at 1 mm, 2.6 at 2 mm, 2.1 at 3 mm, 1.8 at 4 mm. Each sheet takes away a little less than the one before.',
            },
            {
              do: 'Find where the beam is halved',
              ask: 'Half of 4.0 is 2.0. Between which sheets does the reading cross 2.0?',
              replies: ['Between 3 mm and 4 mm', 'Between 1 mm and 2 mm', 'Between 2 mm and 3 mm'],
              right: 0,
              why: 'The reading is 2.1 at 3 mm and 1.8 at 4 mm, so it crosses 2.0 just past 3 mm. The HVL is about 3.3 mm of aluminum, typical of a diagnostic beam.',
            },
            {
              do: 'Notice the falling losses',
              ask: 'Why does each sheet take away less than the one before?',
              replies: ['The first sheets strip out the soft, low-energy photons', 'The aluminum is wearing out', 'The dosimeter is getting tired'],
              right: 0,
              why: 'A tube beam is a mix of energies. Low-energy photons are absorbed first, so the beam left over is harder. This is called beam hardening.',
            },
          ],
          record: 'In your own words: why does an X-ray tube have aluminum filtration fitted in front of it?',
          after: 'Filtration removes soft photons that would only be absorbed in the skin and never reach the detector. Less dose, same picture.',
        },
      },
      { say: 'Check yourself with the size of the answer: more layers can only mean less beam. If your fraction grew, a step went wrong.' },
      { say: 'Now distance. Radiation from a small source spreads out over a sphere, so its intensity falls with the square of the distance.' },
      {
        say: 'This is why staff step back during an exposure. Twice as far is a quarter of the dose. It costs nothing and it always works.',
        board: {
          title: 'Inverse-square law',
          lines: [
            'I₂ = I₁ × (d₁ / d₂)²',
            'Twice the distance → ¼ · three times → ⅑',
            'Time, distance, shielding: the three protections',
            'Scatter comes from the patient, not only the tube',
          ],
        },
      },
      {
        solve: {
          title: 'Step back from the table',
          prompt: 'A physicist measures 2 mSv per hour of scatter at 1 m from the patient during fluoroscopy. What is the rate at 3 m, in mSv per hour? Use the inverse-square law.',
          answer: 0.222,
          tolerance: 0.005,
          unit: 'mSv per hour',
          accept: ['2/9'],
          hints: ['Distance goes from 1 m to 3 m, so it is three times as far.', 'The rate falls by 3² = 9. Divide 2 by 9.'],
          solution: 'I₂ = 2 × (1/3)² = 2 / 9 = 0.22 mSv per hour. Three times as far cuts the rate to about a ninth.',
          after: 'Check: further away must mean less. 0.22 is far less than 2. That is the sanity check that catches a flipped ratio.',
        },
      },
      { say: 'The most common slip here is to divide by the distance, not its square. That gives 0.67, three times too high. Square it every time.' },
      {
        say: 'Last, effective dose. It weights each organ by its sensitivity, so different scans can be compared. Typical adult values, from RadiologyInfo:',
        board: {
          title: 'Typical adult effective doses',
          lines: [
            'Chest X-ray 0.1 mSv · mammogram about 0.2–0.4 mSv',
            'Head CT 2 mSv · abdomen and pelvis CT 10 mSv',
            'U.S. natural background: about 3 mSv a year',
            'Real doses vary with machine, protocol and body size',
          ],
        },
      },
      {
        solve: {
          title: 'A CT in days of background',
          prompt: 'An abdomen and pelvis CT gives about 10 mSv. Natural background in the U.S. is about 3 mSv a year. How many YEARS of background is the scan equal to?',
          answer: 3.33,
          tolerance: 0.05,
          unit: 'years',
          accept: ['10/3'],
          hints: ['Divide the scan dose by the yearly background dose.', '10 ÷ 3 = ?'],
          solution: '10 mSv ÷ 3 mSv per year = 3.3 years of natural background.',
          after: 'Saying "about three years of the background radiation you already get" is honest and clear. Avoid both "it is nothing" and scary words.',
        },
      },
      {
        check: {
          ask: 'A patient asks if a chest X-ray is dangerous. Which answer is accurate and fair?',
          replies: [
            'About 0.1 mSv, roughly ten days of natural background, judged worth it by the doctor',
            'There is no radiation at all in a chest X-ray',
            'It is about the same as a CT scan of the belly',
          ],
          right: 0,
          why: 'Three mSv a year is about 0.008 mSv a day, so 0.1 mSv is around ten to twelve days of background. A CT of the abdomen is about a hundred times more.',
        },
      },
      {
        note: {
          prompt: 'Write the three protections against radiation, and one example of each from a hospital.',
          example: 'Time: short exposures. Distance: step back behind the line. Shielding: the lead wall of the control booth.',
        },
      },
      { pause: PAUSE },
      { say: 'Your habit from today: estimate first, compute second, then ask "is that the right size?" It catches most errors before anyone sees them.' },
    ],
    recap: [
      'One HVL halves the beam; n HVLs leave (½)ⁿ. HVL = 0.693 / μ.',
      'Filtration strips soft photons that would only dose the skin, hardening the beam.',
      'Intensity falls with the square of distance: twice as far is a quarter of the dose.',
      'Effective dose lets scans be compared; say it honestly against about 3 mSv a year of background.',
    ],
    words: [
      { term: 'half-value layer', means: 'the thickness of a material that cuts an X-ray beam to half its intensity' },
      { term: 'filtration', means: 'metal, usually aluminum, placed in the beam to remove low-energy photons' },
      { term: 'beam hardening', means: 'the rise in a beam’s average energy as soft photons are absorbed first' },
      { term: 'inverse-square law', means: 'intensity from a small source falls as one over the distance squared' },
      { term: 'effective dose', means: 'a dose weighted by organ sensitivity, in sieverts, for comparing exams' },
      { term: 'scatter', means: 'X-rays bounced off the patient in new directions; the main dose to staff' },
    ],
    homework: {
      deed: 'Make a one-page dose card for five common scans',
      how: '1. Open RadiologyInfo’s page on radiation dose.\n2. Pick five exams (one dental, one chest, one CT, two more).\n3. For each, write the typical dose in mSv and how many days of 3 mSv-a-year background it equals (dose ÷ 0.0082).\n4. Add one line on the three protections: time, distance, shielding.\n5. Keep the card: you will use it in Unit 3.',
      link: 'https://www.radiologyinfo.org/en/info/safety-xray',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bme304-6',
    title: 'Reading CT: windows, artifacts and dose numbers',
    minutes: 13,
    goals: [
      'Set a CT window from its level and width, and say what shows white and black',
      'Name three common CT artifacts and what causes each',
      'Read CTDIvol and DLP from a scanner’s dose report and estimate effective dose',
    ],
    steps: [
      {
        say: 'A CT slice holds numbers from −1000 to over +1000. A screen can show only a couple of hundred grays. So you choose a window.',
        board: {
          title: 'BME 304 · Lesson 6: Reading CT',
          lines: [
            'Windows: level and width',
            'Artifacts: what looks real but is not',
            'The dose report: CTDIvol and DLP',
            'Practice on each, then check yourself',
          ],
        },
      },
      {
        say: 'The window level is the HU at the middle gray. The width is the span shown from black to white. Everything below is black, above is white.',
        board: {
          title: 'Window level (L) and width (W)',
          lines: [
            'Shown range: L − W/2 to L + W/2',
            'Brain: L 40, W 80 · soft tissue: L 40, W 400',
            'Lung: L −600, W 1500 · bone: L 400, W 1800',
            'Exact presets differ between sites and scanners',
          ],
        },
      },
      { say: 'Worked case. A soft-tissue window, L 40 and W 400, runs from 40 − 200 = −160 to 40 + 200 = +240 HU. Air is black, dense bone is white.' },
      { say: 'Fat at −100 sits inside that range, a dark gray. Muscle at 50 is just above middle gray. That spread is why abdomen scans use this window.' },
      {
        solve: {
          title: 'Where does the lung window end?',
          prompt: 'A lung window has level −600 HU and width 1500 HU. What is the HIGHEST HU it shows before everything turns white?',
          answer: 150,
          unit: 'HU',
          accept: ['+150'],
          hints: ['The top of the window is L + W/2.', '−600 + 750 = ?'],
          solution: 'Top = L + W/2 = −600 + 1500/2 = −600 + 750 = +150 HU. The bottom is −600 − 750 = −1350 HU.',
          after: 'A wide window shows air and soft tissue together, so small lung vessels and nodules stand out against the dark air.',
        },
      },
      {
        check: {
          ask: 'On a brain window (L 40, W 80) the skull looks pure white with no detail. Why?',
          replies: [
            'Bone is far above +80 HU, the top of the window, so it is clipped to white',
            'The skull blocked all the X-rays',
            'The scanner was set to the wrong patient',
            'Bone has a negative HU value',
          ],
          right: 0,
          why: 'L 40, W 80 shows 0 to +80 HU, perfect for gray and white matter. Bone is hundreds of HU, so it is clipped. To read the skull, switch to a bone window.',
        },
      },
      { say: 'The image can also lie. An artifact is something in the picture that is not in the patient. Engineers and technologists learn to spot them.' },
      {
        say: 'Three you will meet in your first week. Each has a cause you already understand from Unit 1.',
        board: {
          title: 'Common CT artifacts',
          lines: [
            'Beam hardening: dark streaks between dense objects',
            'Metal: bright and dark streaks from a filling or hip',
            'Motion: blur or doubled edges from breathing',
            'Partial volume: a small thing averaged with neighbors',
          ],
        },
      },
      { say: 'Beam hardening is the lab from last lesson, inside the patient. Behind dense bone the beam is harder, so the computer underestimates μ there.' },
      { say: 'Metal stops almost all the beam on some rays. The math then has missing data and smears it out as streaks. Scanners offer metal-reduction software.' },
      {
        check: {
          ask: 'A CT of a patient with a hip replacement shows bright and dark streaks across the pelvis. What is the most likely cause?',
          replies: ['Metal artifact from the implant', 'A large tumor', 'Too low a window level', 'The patient held perfectly still'],
          right: 0,
          why: 'Metal nearly blocks some rays, and the missing data spreads as streaks. Knowing that keeps a reader from calling it disease. Metal-reduction methods help.',
        },
      },
      { say: 'Now the dose report every scan stores. Two numbers matter most: CTDIvol, the dose in the scanned volume, and DLP, which adds the scan length.' },
      {
        say: 'An effective dose can be estimated from DLP with a factor for the body region. It is an estimate for comparing protocols, not one person’s dose.',
        board: {
          title: 'From the dose report',
          lines: [
            'CTDIvol: dose index in the scanned volume (mGy)',
            'DLP = CTDIvol × scan length (mGy·cm)',
            'Effective dose ≈ k × DLP',
            'Adult abdomen: k ≈ 0.015 mSv per mGy·cm',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate the effective dose',
          prompt: 'An adult abdomen CT shows CTDIvol = 12 mGy over a scan length of 40 cm. Using k = 0.015 mSv per mGy·cm, estimate the effective dose in mSv.',
          answer: 7.2,
          tolerance: 0.1,
          unit: 'mSv',
          hints: ['First DLP = CTDIvol × length = 12 × 40.', 'DLP = 480 mGy·cm. Now multiply by 0.015.'],
          solution: 'DLP = 12 × 40 = 480 mGy·cm. Effective dose ≈ 0.015 × 480 = 7.2 mSv.',
          after: 'Check the size: Lesson 5 said an abdomen and pelvis CT is around 10 mSv. 7.2 is in that range, so the answer is believable.',
        },
      },
      { say: 'A mistake I see often: treating CTDIvol as the patient’s dose. It is measured in a plastic phantom. A small patient gets more than it says.' },
      {
        explain: {
          ask: 'In your own words: why must a reader know about artifacts before calling something on a CT a disease?',
          look: ['artifact', 'not real', 'metal', 'patient'],
          model: 'An artifact is something the machine or the physics puts in the image that is not in the patient, like streaks from metal. If you do not know it, you may call it disease and harm the patient with tests they do not need.',
        },
      },
      { pause: PAUSE },
      { say: 'Window, artifact, dose report: three things a reader checks on every CT. Next time we practice the same skill on sound and magnets.' },
    ],
    recap: [
      'A window shows L − W/2 to L + W/2; below is black, above is white. Choose it for the tissue you need.',
      'Beam hardening, metal, motion and partial volume make things appear that are not in the patient.',
      'DLP = CTDIvol × scan length; effective dose ≈ k × DLP, an estimate for comparing protocols.',
      'CTDIvol is measured in a phantom, not the patient: small patients get more than it shows.',
    ],
    words: [
      { term: 'window level', means: 'the HU value shown as middle gray on a CT display' },
      { term: 'window width', means: 'the span of HU values shown from black to white' },
      { term: 'artifact', means: 'something in an image that is not really in the patient' },
      { term: 'CTDIvol', means: 'the CT dose index for the scanned volume, in milligray, measured in a phantom' },
      { term: 'dose-length product', means: 'DLP: CTDIvol times scan length, in mGy·cm' },
      { term: 'partial volume', means: 'a small structure averaged with its neighbors inside one voxel' },
    ],
    homework: {
      deed: 'Find four CT window presets and work out their ranges',
      how: '1. Search for "CT window presets" on Radiopaedia, a free radiology reference.\n2. Write the level and width for brain, soft tissue, lung and bone.\n3. For each, work out the lowest and highest HU shown (L − W/2 and L + W/2).\n4. Next to each, name one tissue that would look white and one that would look black.',
      link: 'https://radiopaedia.org/articles/windowing-ct',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bme304-7',
    title: 'Sound and magnets in practice',
    minutes: 13,
    goals: [
      'Trade ultrasound frequency against depth and detail with λ = c / f',
      'Work out how much a pulse is weakened by tissue on its way down and back',
      'Read an MRI safety label and the four zones of an MRI suite',
    ],
    steps: [
      {
        say: 'Last time CT. Today the same practice for ultrasound and MRI: the trade-offs a sonographer makes and the safety rules an MRI team lives by.',
        board: {
          title: 'BME 304 · Lesson 7: Sound and magnets in practice',
          lines: [
            'Wavelength and detail: λ = c / f',
            'Attenuation: why high frequency cannot go deep',
            'MRI safety: labels and zones',
            'Mistakes people make, and checks',
          ],
        },
      },
      { say: 'Lesson 2 gave you depth = c × t / 2. Now the probe’s frequency. It sets the wavelength, and the wavelength sets the smallest detail you can see.' },
      {
        say: 'In soft tissue c is about 1540 m/s. Divide by the frequency and you have the wavelength. Shorter waves show finer detail.',
        board: {
          title: 'Wavelength in tissue',
          lines: [
            'λ = c / f, with c ≈ 1540 m/s',
            '2 MHz → 0.77 mm · 5 MHz → 0.31 mm · 10 MHz → 0.15 mm',
            'Finer detail needs shorter wavelength: higher f',
            'But higher f is absorbed faster',
          ],
        },
      },
      { say: 'Detail along the beam is set by the pulse’s length, a few wavelengths long. Halve the wavelength and you roughly halve the smallest gap you can see.' },
      {
        solve: {
          title: 'A thyroid probe’s wavelength',
          prompt: 'A linear probe for the thyroid runs at 12 MHz. With c = 1540 m/s, what is the wavelength in millimeters?',
          answer: 0.128,
          tolerance: 0.003,
          unit: 'mm',
          hints: ['λ = c / f = 1540 / 12,000,000 meters.', '1540 ÷ 12,000,000 = 0.000128 m. Multiply by 1000 for millimeters.'],
          solution: 'λ = 1540 / (12 × 10⁶) = 1.28 × 10⁻⁴ m = 0.128 mm.',
          after: 'The usual slip is forgetting that MHz means millions. If your answer is in kilometers, look for the missing 10⁶.',
        },
      },
      { say: 'The price of a high frequency is attenuation. Soft tissue weakens sound by roughly 0.5 decibels per centimeter for every megahertz.' },
      {
        say: 'Count the trip both ways. A pulse to a depth of 5 cm travels 10 cm in all. Every 3 dB of loss halves the power.',
        board: {
          title: 'Ultrasound attenuation (soft tissue, rough)',
          lines: [
            'Loss ≈ 0.5 dB × f (MHz) × path (cm)',
            'Path = 2 × depth: down and back',
            '3 dB = half the power · 10 dB = a tenth',
            'So: high f for shallow, low f for deep',
          ],
        },
      },
      {
        solve: {
          title: 'Loss to the liver and back',
          prompt: 'A 5 MHz pulse reflects from a structure 8 cm deep. Using 0.5 dB per cm per MHz, what is the total loss in dB for the round trip?',
          answer: 40,
          unit: 'dB',
          hints: ['The path is down and back: 2 × 8 = 16 cm.', 'Loss = 0.5 × 5 × 16 = ?'],
          solution: 'Path = 16 cm. Loss = 0.5 dB/cm/MHz × 5 MHz × 16 cm = 40 dB, a factor of ten thousand in power.',
          after: 'At 10 MHz the same trip would lose 80 dB, too much to read. That is why the abdomen gets a 2–5 MHz probe.',
        },
      },
      { say: 'The machine fights this loss with time gain compensation: it boosts echoes more the later they arrive. The sliders on a scanner set it by depth.' },
      {
        lab: {
          title: 'Choosing the probe',
          at: 1,
          intro: 'Come over to the signal bench. Marisol has a gel phantom with two targets, one shallow and one deep, and two probes. Watch the echo trace.',
          steps: [
            {
              do: 'Scan with the 10 MHz probe',
              see: 'The shallow target, 2 cm down, gives a sharp, narrow echo. The deep target at 12 cm gives almost nothing above the noise.',
            },
            {
              do: 'Switch to the 3 MHz probe',
              see: 'Now the deep target shows clearly, but the shallow echo is broader and two close threads in it blur into one.',
            },
            {
              do: 'Read the deep echo’s time',
              ask: 'The deep echo arrives 156 µs after the pulse. With c = 1540 m/s, how deep is it?',
              replies: ['About 12 cm', 'About 24 cm', 'About 6 cm'],
              right: 0,
              why: 'Depth = c × t / 2 = 1540 × 0.000156 / 2 = 0.12 m. The common error is forgetting to halve the time and getting 24 cm.',
            },
            {
              do: 'Choose for a carotid artery',
              ask: 'The carotid artery is 1–3 cm under the skin of the neck. Which probe fits?',
              replies: ['A high-frequency linear probe, about 7–12 MHz', 'A 2 MHz probe', 'Either gives the same image'],
              right: 0,
              why: 'It is shallow, so attenuation is small and you can spend it on detail. Deep organs get the low-frequency probe.',
            },
          ],
          record: 'In your own words: what do you trade away when you pick a higher-frequency probe?',
          after: 'Detail or depth: every sonographer makes that choice at the start of every scan.',
        },
      },
      { say: 'Now MRI, where the danger is not radiation. It is the magnet, which is always on, even at night and with no patient in the room.' },
      {
        say: 'An iron object near the bore can fly into it like a missile. People have been killed this way. So the suite is divided into zones.',
        board: {
          title: 'MRI suite zones (ACR)',
          lines: [
            'Zone I: open to the public',
            'Zone II: reception and patient screening',
            'Zone III: restricted; screened people only',
            'Zone IV: the scanner room itself',
          ],
        },
      },
      { say: 'Everyone entering Zone III is screened with a written form, every time. Staff are trained by level; only trained staff may let others through.' },
      {
        say: 'Every object taken into Zone IV is checked against its label. Those labels come from a standard, ASTM F2503, and you will design to them.',
        board: {
          title: 'MRI safety labels',
          lines: [
            'MR Safe: no known hazard in any MRI setting',
            'MR Conditional: safe only under stated conditions',
            'MR Unsafe: keep out of the scanner room',
            'Conditions: field strength, heating limits, and more',
          ],
        },
      },
      {
        check: {
          ask: 'A patient has a pacemaker labeled MR Conditional. What does that mean for the scan?',
          replies: [
            'It may be scanned only if every condition on its label is met',
            'It may be scanned on any machine at any setting',
            'It can never be scanned',
            'It is made of plastic only',
          ],
          right: 0,
          why: 'MR Conditional means safe under specific conditions: field strength, how the device is programmed, heating limits, sometimes body region. The team checks each one before scanning.',
        },
      },
      {
        check: {
          ask: 'An engineer wants to wheel a steel toolbox into Zone IV for "just a minute" while the scanner is idle. What is right?',
          replies: [
            'No: the magnet is always on, and the toolbox could become a projectile',
            'Yes, if no patient is on the table',
            'Yes, if the scanner is not imaging',
          ],
          right: 0,
          why: 'A superconducting MRI magnet stays at field all the time. Idle does not mean off. Only screened, labeled tools go into the scanner room.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a sonographer use a different probe for a neck artery than for a liver?',
          look: ['frequency', 'depth', 'detail', 'attenuation'],
          model: 'Higher frequency gives shorter waves and finer detail, but it is absorbed faster. The neck artery is shallow, so a high frequency works. The liver is deep, so a lower frequency is needed to get an echo back.',
        },
      },
      { pause: PAUSE },
      { say: 'Ultrasound is a trade between depth and detail. MRI is a trade between great soft-tissue pictures and strict magnet safety. Respect both.' },
    ],
    recap: [
      'λ = c / f: higher frequency means shorter waves and finer detail.',
      'Loss ≈ 0.5 dB × MHz × cm, counted down and back, so deep organs need low frequency.',
      'The MRI magnet is always on; the suite runs in four zones and Zone IV is screened.',
      'Labels: MR Safe, MR Conditional (only under its stated conditions), MR Unsafe.',
    ],
    words: [
      { term: 'wavelength', means: 'the length of one cycle of a wave; in tissue λ = 1540 m/s ÷ f' },
      { term: 'decibel', means: 'a log scale for ratios; 3 dB halves the power, 10 dB is a tenth' },
      { term: 'linear probe', means: 'a high-frequency ultrasound probe for shallow structures' },
      { term: 'time gain compensation', means: 'boosting later, deeper echoes more to make up for attenuation' },
      { term: 'MR Conditional', means: 'safe in MRI only under the conditions on the device’s label' },
      { term: 'Zone IV', means: 'the MRI scanner room, entered only by screened people and objects' },
      { term: 'projectile effect', means: 'a ferromagnetic object pulled violently into an MRI magnet' },
    ],
    homework: {
      deed: 'Read one real MR Conditional label and list its conditions',
      how: '1. Search the web for "MR Conditional" and a device you know of (a cochlear implant, a pacemaker or a knee replacement).\n2. Find the maker’s MRI safety page or instructions for use.\n3. List every condition: field strength, scan limits, body region, anything to do before the scan.\n4. Add one line: who in the hospital would check each condition.',
      link: 'https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/mri-safety-posters',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bme304-8',
    title: 'Classify and specify: practice with real devices',
    minutes: 13,
    goals: [
      'Classify a device from its intended use, using the regulation and the product code',
      'Spot the three classification mistakes people make most',
      'Rewrite vague requirements as testable design inputs',
    ],
    steps: [
      {
        say: 'Lessons 3 and 4 gave you the classes and the design path. Today you do both on harder cases, the way a regulatory engineer does at a desk.',
        board: {
          title: 'BME 304 · Lesson 8: Classify and specify',
          lines: [
            'Classify from the intended use',
            'The regulation number and the product code',
            'Three common mistakes',
            'Turning vague words into tests',
          ],
        },
      },
      { say: 'Classifications are written in Title 21 of the Code of Federal Regulations, parts 862 to 892, sorted by medical specialty.' },
      {
        say: 'Each type of device has a regulation number and a three-letter product code. The FDA’s free Product Classification database finds both.',
        board: {
          title: 'Where a classification lives',
          lines: [
            '21 CFR 870: cardiovascular devices',
            '21 CFR 880: general hospital devices',
            '21 CFR 892: radiology devices',
            'Product code: three letters, set by the FDA',
            'Search: FDA Product Classification database',
          ],
        },
      },
      { say: 'Worked case. A fingertip pulse oximeter sold to hospitals: the oximeter regulation, 21 CFR 870.2700, places it in Class II, so a 510(k) is needed.' },
      { say: 'The database entry also says whether a type is exempt from a 510(k), and which recognized standards apply. Read the whole entry, not just the class.' },
      { say: 'Your turn in a moment. First, the three mistakes I see most, even from people with years on the job.' },
      {
        say: 'Each one can send a product down the wrong pathway or put a false word on a label. Learn them by heart.',
        board: {
          title: 'Three classification mistakes',
          lines: [
            '1. Classifying by the technology, not the intended use',
            '2. Saying "FDA approved" for a device that was cleared',
            '3. Mixing device classes with recall classes',
            'Fix: read the indications for use, word by word',
          ],
        },
      },
      {
        check: {
          ask: 'A company’s ad says its new 510(k) blood pressure cuff is "FDA approved." What is wrong?',
          replies: [
            'A 510(k) device is cleared, not approved; approval is for a PMA',
            'Nothing: cleared and approved mean the same',
            'Blood pressure cuffs are not regulated',
            'It should say "FDA certified"',
          ],
          right: 0,
          why: 'Clearance follows a 510(k), approval follows a PMA. Saying "approved" for a cleared device misleads buyers, and the FDA treats it as misbranding.',
        },
      },
      {
        check: {
          ask: 'Two thermometers use the same infrared sensor. One checks bathwater; the other is sold to take a child’s temperature. What decides their regulation?',
          replies: [
            'Their intended use: only the one made to measure body temperature is a medical device',
            'The sensor, so both are the same',
            'The price',
            'How many are sold',
          ],
          right: 0,
          why: 'A device is defined by what it is intended for. A bathwater gadget is not a medical device. A clinical thermometer is, in Class II.',
        },
      },
      { say: 'Software is a device too when it is intended to diagnose or treat. The international name is software as a medical device, or SaMD.' },
      { say: 'Now the second half: requirements. A vague requirement cannot be verified, and a device that cannot be verified cannot be cleared.' },
      {
        say: 'A good design input has four parts. Read them against every requirement you write, and you will catch most problems before review.',
        board: {
          title: 'A testable design input has',
          lines: [
            'A quantity: what is measured',
            'A number with units and a tolerance',
            'The conditions: range, temperature, user',
            'A method: how it will be verified',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite three vague requirements',
          kind: 'write',
          prompt: 'Rewrite the three vague requirements below for a home blood pressure monitor as testable design inputs, one per line. Each needs a number with units.',
          starter: 'The cuff shall be comfortable.\nThe reading shall be accurate.\nThe battery shall last a long time.',
          tests: [
            { name: 'Three or more requirements', sentences: [3, 8] },
            { name: 'Uses "shall" in each', count: '\\bshall\\b', min: 3, flags: 'i' },
            { name: 'Gives pressure in mmHg', uses: 'mmHg' },
            { name: 'Gives a tolerance (±)', uses: '±|plus or minus' },
            { name: 'Gives a number of readings or a time for the battery', uses: '\\d+\\s*(readings|measurements|days|hours)', flags: 'i' },
            { name: 'No "accurate", "comfortable" or "long time" left', lacks: '\\b(accurate|comfortable|long time)\\b', flags: 'i' },
          ],
          hints: [
            'For the cuff, think of a pressure limit and a time: how hard and how long may it squeeze?',
            'For the reading, give a tolerance against a reference: ±5 mmHg is the usual figure for the mean error.',
            'For the battery, give a count: "at least 300 readings on two fresh AA batteries".',
          ],
          solution: 'The cuff shall not exceed 300 mmHg and shall deflate fully within 180 seconds of the start of a reading.\n\nThe mean difference from a reference sphygmomanometer shall be within ±5 mmHg, tested by the method of ISO 81060-2.\n\nThe monitor shall take at least 300 readings on two fresh AA batteries at room temperature.',
          review: 'Each line should name a quantity, a number with units and a tolerance or limit, and say how it is checked. No vague adjectives should remain.',
          after: 'Now each line can be tested on a bench and passed or failed. That is what verification needs.',
        },
      },
      { say: 'Notice the ±5 mmHg. It comes from a recognized standard, ISO 81060-2. Citing a standard saves arguments: the test method is already agreed.' },
      { say: 'Check your own requirement by asking one question: could two engineers test it separately and agree on pass or fail? If not, rewrite it.' },
      {
        note: {
          prompt: 'Write the three classification mistakes in your own words, and how you will catch each one.',
          example: 'Technology not use: I read the indications first. Cleared not approved: I check the pathway. Recall class: I remember Class I recall is the worst.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes Unit 2. Unit 3 takes these skills to work: a QC check, a startup’s question, a complaint and a usability test, each a real case.' },
    ],
    recap: [
      'Classification comes from the intended use; find the regulation and product code in the FDA’s database.',
      'A 510(k) device is cleared, a PMA device is approved; recall classes are a different scale.',
      'Software intended to diagnose or treat is a device: software as a medical device.',
      'A testable input names a quantity, a number with units and tolerance, the conditions and the method.',
    ],
    words: [
      { term: 'product code', means: 'a three-letter FDA code for a type of device, used in its databases' },
      { term: 'regulation number', means: 'the 21 CFR section that defines a device type and its class' },
      { term: 'indications for use', means: 'the disease or condition a device diagnoses or treats, and for whom' },
      { term: 'software as a medical device', means: 'SaMD: software that is itself a medical device, not part of hardware' },
      { term: 'recognized standard', means: 'a standard the FDA accepts as a way to show a requirement is met' },
      { term: 'misbranding', means: 'false or misleading labeling or claims about a device' },
    ],
    homework: {
      deed: 'Classify three devices in the FDA database and write one input each',
      how: '1. Open the FDA Product Classification database.\n2. Look up three devices in your home or a pharmacy: say a thermometer, a blood pressure monitor and a heating pad.\n3. For each, write the regulation number, product code and class.\n4. For each, write one testable design input with a number, units, a tolerance and a method.',
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPCD/classification.cfm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bme304-9',
    title: 'On the job: the morning CT quality check',
    minutes: 13,
    goals: [
      'Run a daily CT phantom check against a site’s written limits',
      'Decide what to do when a result is out of limits',
      'Write a short, clear quality-control note to the physicist',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is done for pay. Case one: you are a clinical engineer in a hospital’s imaging department, at 6:45 in the morning.',
        board: {
          title: 'BME 304 · Lesson 9: The morning CT check',
          lines: [
            'The client: the radiology department',
            'The task: the scanner’s daily quality control',
            'The tools: a water phantom, a QC log, the limits',
            'The result: a note to the medical physicist',
          ],
        },
      },
      { say: 'Before the first patient, someone scans a phantom: a plastic cylinder of water. It checks that the numbers from Unit 1 are still true.' },
      { say: 'Who does it varies. Often a CT technologist runs the daily check, a medical physicist sets the limits and reviews trends, and engineers fix faults.' },
      {
        say: 'The check measures a few regions of interest, or ROIs, and compares them with limits on the site’s own QC sheet. Here is today’s sheet.',
        board: {
          title: 'Today’s daily QC sheet (this site)',
          lines: [
            'Water, center ROI: 0 ± 4 HU',
            'Uniformity: each edge ROI within 5 HU of center',
            'Noise: standard deviation no more than 10% over baseline',
            'Artifacts: none visible at a narrow window',
          ],
        },
      },
      { say: 'Limits like these come from the maker, the ACR accreditation program and the physicist. The ACR’s phantom asks water to read within ±7 HU.' },
      {
        lab: {
          title: 'Running the daily phantom check',
          at: 0,
          intro: 'Come to the demonstration table. Here are this morning’s phantom images on the slate, and the QC log. Read each number against the sheet.',
          steps: [
            {
              do: 'Read the center ROI',
              ask: 'The center ROI reads +2.1 HU. Does it pass?',
              replies: ['Yes: it is within 0 ± 4 HU', 'No: water must read exactly 0', 'Only if the noise also passes'],
              right: 0,
              why: 'Every measurement has a tolerance. +2.1 lies inside −4 to +4, so the water number passes on its own line.',
            },
            {
              do: 'Read the four edge ROIs',
              ask: 'Edges read +3.0, +2.8, +9.4 and +2.5 HU. Which line of the sheet fails?',
              replies: ['Uniformity: +9.4 is 7.3 HU from center', 'Water: the center is out', 'None: all are near zero'],
              right: 0,
              why: 'Uniformity compares each edge with the center: 9.4 − 2.1 = 7.3 HU, more than 5. One edge is out, so the scanner fails today’s check.',
            },
            {
              do: 'Look at a narrow window',
              see: 'At level 0, width 100, a faint bright band shows near the 3 o’clock edge, where the high ROI was.',
            },
            {
              do: 'Follow the site procedure',
              see: 'The procedure says: repeat the scan; if it fails again, run the air calibration and rescan; if it still fails, stop clinical scans and call service and the physicist.',
            },
            {
              do: 'Rescan after the air calibration',
              see: 'The repeat also fails. After the air calibration the edges read +2.4 to +3.1 HU. All lines pass. You log every result, the action taken and the time.',
            },
          ],
          record: 'In your own words: why are the failed results logged, even though the last scan passed?',
          after: 'The failed runs are data. If they come back next week, the physicist sees a trend and service fixes the cause, not the symptom.',
        },
      },
      {
        check: {
          ask: 'Suppose the scan after the air calibration had still failed. What should happen next?',
          replies: [
            'Stop clinical scans and call service and the physicist, as the procedure says',
            'Scan patients and fix it at lunch',
            'Widen the limit on the sheet to 10 HU',
            'Delete the failed result from the log',
          ],
          right: 0,
          why: 'A scanner out of its limits could give wrong numbers for real patients. The written procedure is followed. Changing limits or deleting data is never acceptable.',
        },
      },
      { say: 'Ethics in one line: the log tells the truth. A quality record that has been tidied up is worse than none, because people trust it.' },
      { say: 'The physicist looks at the log as a trend, not a day at a time. A number drifting toward its limit for a week is a warning before it is a failure.' },
      { say: 'The second part of the morning is dose. The scanner records CTDIvol and DLP for every exam, and the hospital compares them with reference levels.' },
      {
        say: 'A diagnostic reference level, or DRL, is not a limit for a patient. It is a flag: if your typical dose is far above it, look at your protocol.',
        board: {
          title: 'Dose monitoring',
          lines: [
            'Each exam stores CTDIvol and DLP',
            'Compare a protocol’s median with a reference level',
            'Above it? Review the protocol, not the patient',
            'Image Gently (children) · Image Wisely (adults)',
          ],
        },
      },
      {
        solve: {
          title: 'A protocol against its reference',
          prompt: 'Your site’s median CTDIvol for a routine adult head CT is 66 mGy. The reference level you use is 55 mGy. By what percent is your median above it?',
          answer: 20,
          unit: '%',
          hints: ['Percent above = (yours − reference) ÷ reference × 100.', '(66 − 55) ÷ 55 = 11 ÷ 55 = 0.2.'],
          solution: '(66 − 55) / 55 = 11 / 55 = 0.20, so the median is 20% above the reference. That earns a protocol review with the physicist and radiologist.',
          after: 'A review may find a good reason, or a setting nobody changed in years. Either way it gets written down.',
        },
      },
      {
        check: {
          ask: 'A protocol’s median dose sits well above the reference level. Who usually reviews it?',
          replies: [
            'The physicist, a radiologist and the lead technologist, together',
            'Only the scanner’s salesperson',
            'The patient who was scanned',
          ],
          right: 0,
          why: 'Changing a protocol affects image quality and diagnosis, so the people who measure dose, read images and run the scanner decide together.',
        },
      },
      { say: 'Last, tell someone. The note to the physicist should be short and complete: what, when, the numbers, what you did, and what is left open.' },
      {
        say: 'A good QC note has the same parts every time. Busy people read the first line, so make it the whole story.',
        board: {
          title: 'A QC note',
          lines: [
            'Subject: CT 2 daily QC, uniformity fail, passed after cal',
            'What and when · the numbers against the limits',
            'What you did · the current status',
            'What is open, and who owns it',
          ],
        },
      },
      {
        code: {
          title: 'Write the QC note',
          kind: 'write',
          prompt: 'Write a short email to the medical physicist about this morning’s check: the failed edge, the repeat, the air calibration, the scan that passed, and the scanner’s status.',
          starter: 'Hi,\n\nThe scanner had a problem this morning but it is fine now.\n\nThanks',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the failed edge value', uses: '9\\.4' },
            { name: 'Gives the limit', uses: '5\\s*HU' },
            { name: 'Names the air calibration', uses: 'air calibration', flags: 'i' },
            { name: 'Gives the time', uses: '\\d{1,2}:\\d{2}' },
            { name: 'Says the scanner’s status', uses: 'in (clinical )?(use|service)|cleared for|back in', flags: 'i' },
          ],
          hints: [
            'Lead with the whole story: which scanner, what failed, and that it passed after the calibration.',
            'Give the numbers: center +2.1, the 3 o’clock edge +9.4, a limit of 5 HU from center.',
            'End with the status and what is open: "Back in clinical use at 7:05. Can you check the trend this week?"',
          ],
          solution: 'Hi Dr. Okoro,\n\nCT 2 failed uniformity on the 6:45 daily QC and passed after an air calibration.\n\nCenter water read +2.1 HU. The 3 o’clock edge read +9.4 HU, 7.3 HU from center against our 5 HU limit, with a faint band at a narrow window. A repeat also failed, so I ran the air calibration per the procedure. The next scan read +2.4 to +3.1 HU at all edges.\n\nCT 2 was back in clinical use at 7:05. All runs are in the QC log. Could you check the uniformity trend this week?\n\nThanks,\nSam',
          review: 'The first line should tell the whole story. Look for the numbers against the limit, the action, the time, the status and one clear open question.',
          after: 'Anyone could act on that note without asking you a single question. That is the standard.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a failed QC result stay in the log, even after the scanner passes?',
          look: ['trend', 'truth', 'trust', 'cause'],
          model: 'The log is a true record that people trust. A failed result shows the physicist a trend, and if it returns, service can find the real cause instead of fixing the symptom each morning.',
        },
      },
      { pause: PAUSE },
      { say: 'Measure, compare with a written limit, follow the procedure, log the truth, tell the right person. That is quality work in any department.' },
    ],
    recap: [
      'A daily phantom check compares measured HU, uniformity and noise with the site’s written limits.',
      'Out of limits: follow the procedure, and stop clinical use if it still fails. Never widen limits or delete data.',
      'Dose is monitored with CTDIvol and DLP against reference levels; a high protocol is reviewed by a team.',
      'A QC note leads with the whole story, then numbers, action, status and what is open.',
    ],
    words: [
      { term: 'phantom', means: 'a test object with known properties, scanned to check a machine' },
      { term: 'region of interest', means: 'ROI: an area drawn on an image where values are measured' },
      { term: 'uniformity', means: 'how evenly a scanner reads the same material across the image' },
      { term: 'diagnostic reference level', means: 'a typical dose for an exam, used to flag protocols that run high' },
      { term: 'air calibration', means: 'a routine CT scan of empty air that resets the detectors’ baseline' },
      { term: 'medical physicist', means: 'a specialist who sets imaging quality limits and oversees radiation safety' },
    ],
    homework: {
      deed: 'Draft a QC log for a device you use and record its first three checks',
      how: '1. Pick a device you rely on: a bathroom scale, a kitchen thermometer or a bike computer.\n2. Write a log sheet with columns: date, time, check done, reading, limit, pass or fail, action, initials.\n3. Write the limit for one check (for a scale: a known 5 kg bag of flour or rice reads 4.9–5.1 kg).\n4. Run the check three times today, a few minutes apart, and fill the log honestly, failures included.\n5. Keep using it: a log only shows a trend after many days.',
      link: 'https://www.imagewisely.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bme304-10',
    title: 'On the job: which pathway for a startup’s wearable?',
    minutes: 13,
    goals: [
      'Tell a general wellness product from a medical device by its claims',
      'Find a predicate and a pathway with the FDA’s public databases',
      'Write a clear pathway memo that says what you know and what you do not',
    ],
    steps: [
      {
        say: 'Case two. You are the first regulatory hire at a small company that makes the chest strap from Lesson 4. The founder sends you a message.',
        board: {
          title: 'BME 304 · Lesson 10: Which pathway?',
          lines: [
            '"We want to add an alert for an irregular heartbeat."',
            '"Do we need the FDA? How long? What do I tell investors?"',
            'Your tools: the FDA’s databases and guidances',
            'Your result: a one-page pathway memo',
          ],
        },
      },
      { say: 'First question: is it a medical device at all? Today the strap shows heart rate for training. That is a general wellness use.' },
      {
        say: 'The FDA’s general wellness guidance says it does not regulate low-risk products that only support a healthy lifestyle. Claims decide.',
        board: {
          title: 'The claim decides',
          lines: [
            '"Track your heart rate while you train": general wellness',
            '"Detects signs of atrial fibrillation": a medical device',
            'Same hardware, different intended use',
            'Marketing words are claims too: check the ads',
          ],
        },
      },
      {
        check: {
          ask: 'The strap’s app adds "may help detect atrial fibrillation." What changes?',
          replies: [
            'It now claims to help detect a disease, so that function is a medical device',
            'Nothing, because the hardware is the same',
            'It becomes Class I and exempt',
            'Only the price changes',
          ],
          right: 0,
          why: 'Intended use comes from the claims. Helping detect a heart rhythm disorder is a diagnostic claim, so the software function needs FDA review.',
        },
      },
      { say: 'Next, find out who went before. Heart rhythm features on consumer wearables are not new. Apple’s ECG app was granted De Novo in 2018.' },
      { say: 'That matters, because a De Novo creates a new classification. Later products of the same type may use the earlier one as a predicate for a 510(k).' },
      {
        say: 'You search three free FDA databases, and write down everything you find with its number and date.',
        board: {
          title: 'Your search',
          lines: [
            'Product Classification: the regulation and product code',
            '510(k) database: cleared devices of that code, and summaries',
            'De Novo database: the decision that created the type',
            'Guidances: what FDA expects, such as software and cyber',
          ],
        },
      },
      { say: 'In the 510(k) summaries you look for a predicate close to your device: the same intended use, and differences that raise no new questions.' },
      {
        check: {
          ask: 'You find a cleared wearable with the same use, but it records at the wrist while yours uses chest electrodes. What does that difference mean?',
          replies: [
            'It may still be a predicate, if testing shows no new safety or effectiveness questions',
            'It can never be a predicate',
            'You must use a PMA',
            'You can skip all testing',
          ],
          right: 0,
          why: 'Substantial equivalence allows different technology if the intended use matches and data show the new device is as safe and effective. The difference is what your testing must address.',
        },
      },
      { say: 'Timelines. The FDA’s goal for a 510(k) decision is 90 review days, but the clock stops whenever they ask you questions. Plan in months.' },
      { say: 'Before you file, you can ask the FDA for feedback on your plan through a Pre-Submission, part of the Q-Submission program. It is free.' },
      {
        say: 'Since October 2023, a 510(k) must be sent with eSTAR, an electronic template. It guides you section by section, so nothing is left out.',
        board: {
          title: 'What the 510(k) will need (outline)',
          lines: [
            'Device description and indications for use',
            'Comparison with the predicate',
            'Software and cybersecurity documents',
            'Performance testing against standards and the predicate',
            'Labeling, and the user fee paid',
          ],
        },
      },
      {
        solve: {
          title: 'Count the calendar',
          prompt: 'The FDA uses 90 review days on your 510(k). It sends one request for more information, and your team takes 45 days to answer. If no other delays occur, how many calendar days pass from filing to decision?',
          answer: 135,
          unit: 'days',
          hints: ['The FDA review clock stops while you answer.', 'Calendar days = FDA review days + your response days = 90 + 45.'],
          solution: '90 FDA review days + 45 days your team spent answering = 135 calendar days, before counting any time for the FDA to accept the file.',
          after: 'Tell an investor the real sum, not "90 days". A founder who plans on 90 runs out of money on day 91.',
        },
      },
      { say: 'Your memo must also say what you do not know. You are reading public records, not making the FDA’s decision. Say "likely", and give your reasons.' },
      {
        code: {
          title: 'Write the pathway memo',
          kind: 'write',
          prompt: 'Write a short memo to the founder: whether the new alert makes the strap a device, the likely pathway, why, the next step, and a realistic timeline.',
          starter: 'Yes we need the FDA. It will take 90 days.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'At least two paragraphs', paragraphs: [2, 6] },
            { name: 'Names the wellness line or the claim', uses: 'wellness|claim', flags: 'i' },
            { name: 'Names the pathway', uses: '510\\(k\\)' },
            { name: 'Names a predicate', uses: 'predicate', flags: 'i' },
            { name: 'Suggests a Pre-Submission', uses: 'pre-?sub', flags: 'i' },
            { name: 'Hedges honestly', uses: '\\b(likely|probably|expect)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one: the claim makes the alert a device function; the current heart-rate tracking stays general wellness.',
            'Paragraph two: the likely pathway is a 510(k), using a cleared wearable with the same use as the predicate. Say why.',
            'Paragraph three: next step a Pre-Submission; a timeline of months, not 90 days.',
          ],
          solution: 'Maya,\n\nThe heart-rate tracking stays a general wellness use. The new alert claims to help detect atrial fibrillation, so that function is a medical device and needs FDA review before we market it.\n\nThe likely pathway is a 510(k). Several cleared wearables have the same intended use, and one could serve as our predicate. Our chest electrodes differ from its wrist sensor, so our testing must show that difference raises no new questions.\n\nNext step: a Pre-Submission to confirm the predicate and test plan. I expect six to twelve months from now to a decision, depending on testing. I will confirm the details as we go.\n\nPriya',
          review: 'Look for a clear answer in the first paragraph, the pathway and the reason, an honest hedge, a next step and a realistic timeline in months.',
          after: 'Clear, honest and useful: the founder can plan the money and tell investors the truth.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can the same chest strap be unregulated one month and a medical device the next?',
          look: ['claim', 'intended use', 'wellness', 'disease'],
          model: 'Regulation follows the intended use, and the intended use comes from the claims. Tracking heart rate for exercise is general wellness. Claiming to help detect a heart rhythm disorder is a diagnostic claim, so it becomes a device.',
        },
      },
      { pause: PAUSE },
      { say: 'Note what you did not do: promise an answer only the FDA can give. Real regulatory work gives a likely path, the evidence and the risks.' },
    ],
    recap: [
      'Claims decide intended use: wellness tracking is not regulated; detecting a disease is a device function.',
      'Search the Product Classification, 510(k) and De Novo databases for the type and a predicate.',
      'A 510(k) goal is 90 FDA review days, but the clock stops for questions; plan in months. eSTAR is required.',
      'A pathway memo gives the likely path, the reasons, the next step and an honest timeline.',
    ],
    words: [
      { term: 'general wellness product', means: 'a low-risk product only for a healthy lifestyle, which the FDA does not regulate as a device' },
      { term: 'predicate device', means: 'a legally marketed device a new one is compared with in a 510(k)' },
      { term: 'substantial equivalence', means: 'the same intended use, and differences that raise no new safety or effectiveness questions' },
      { term: 'Pre-Submission', means: 'a free request for the FDA’s feedback on a plan before filing' },
      { term: 'eSTAR', means: 'the FDA’s required electronic template for a 510(k)' },
      { term: 'De Novo', means: 'the pathway for a new low or moderate risk device with no predicate' },
    ],
    homework: {
      deed: 'Find one cleared wearable in the 510(k) database and read its summary',
      how: '1. Open the FDA’s 510(k) database.\n2. Search a device name such as "ECG" with a wearable company you know.\n3. Open one decision and its summary PDF.\n4. Write down: the K number, the decision date, its predicate, its indications for use and two tests it reported.\n5. Write two sentences on how it differs from its predicate.',
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bme304-11',
    title: 'On the job: a complaint, a report and a CAPA',
    minutes: 13,
    goals: [
      'Log a complaint and decide whether it must be reported to the FDA',
      'Find a root cause and plan a corrective and preventive action',
      'Explain why honest reporting is a legal duty and an ethical one',
    ],
    steps: [
      {
        say: 'Case three. You work in quality at a pulse oximeter maker. A hospital emails: your oximeter read 96% while a blood test showed 86%.',
        board: {
          title: 'BME 304 · Lesson 11: A complaint arrives',
          lines: [
            'The complaint: the oximeter read high',
            'Is it reportable to the FDA? By when?',
            'Why did it happen? Root cause',
            'Fix it and stop it happening again: CAPA',
          ],
        },
      },
      { say: 'Any written or spoken claim that a device failed is a complaint, and the law requires you to log it, review it and investigate if needed.' },
      { say: 'Since February 2026 those rules sit in the FDA’s Quality Management System Regulation, which brings in ISO 13485 by reference.' },
      {
        say: 'Write down the facts the moment it arrives. A complaint record that is missing one of these cannot be investigated properly.',
        board: {
          title: 'The complaint record',
          lines: [
            'Who reported it, and how to reach them',
            'The device, its model and serial number',
            'What happened, and the patient outcome',
            'The date it happened and the date we learned of it',
          ],
        },
      },
      {
        say: 'Next, Medical Device Reporting, or MDR. A maker must report certain events to the FDA, and the clock starts when anyone in the company learns of it.',
        board: {
          title: 'Medical Device Reports (makers, U.S.)',
          lines: [
            'A death or serious injury the device may have caused',
            'Or a malfunction likely to cause one if it happened again',
            'Report within 30 calendar days of becoming aware',
            'Within 5 work days if action is needed to stop serious harm',
          ],
        },
      },
      { say: 'Here the patient was moved to more oxygen in time and recovered. But a reading ten points high could hide dangerous low oxygen. That is the key.' },
      {
        check: {
          ask: 'No one was hurt this time, but the error could lead to serious harm if it happened again. Is it reportable?',
          replies: [
            'Yes: a malfunction that would likely cause serious injury if it recurred is reportable',
            'No: nobody was hurt, so it is only a complaint',
            'Only if the hospital reports it first',
            'Only if it happens three times',
          ],
          right: 0,
          why: 'The MDR rules cover malfunctions that would likely cause or contribute to death or serious injury if they recurred. Waiting for harm is not the test.',
        },
      },
      {
        lab: {
          title: 'Investigating the returned oximeter',
          at: 1,
          intro: 'The hospital sent the unit back. Come to the signal bench. Marisol has it on the tester with a calibrated simulator. We look before we guess.',
          steps: [
            { do: 'Test against the simulator', see: 'Set to 97%, 90% and 85%, the unit reads 97, 90 and 86. Within its stated accuracy. The unit itself is not broken.' },
            { do: 'Read the hospital’s notes', see: 'The patient was cold, with poor blood flow to the fingers, and had dark skin. The probe was on a finger with nail polish.' },
            {
              do: 'Weigh the clues',
              ask: 'Which explanation fits both the bench result and the notes?',
              replies: [
                'Known limits of oximetry: low perfusion, nail polish and skin pigmentation',
                'The battery was flat',
                'The display font was too small',
              ],
              right: 0,
              why: 'The unit works on the bench, so look at the conditions of use. Low perfusion, nail polish and darker skin pigmentation can all cause readings that are too high.',
            },
            {
              do: 'Search the complaint file',
              see: 'Marisol finds eleven similar complaints in two years, all with low-perfusion or darker-skinned patients. One complaint is a story. Eleven is a pattern.',
            },
          ],
          record: 'In your own words: why did you test the returned unit before deciding on a cause?',
          after: 'Evidence first. The unit was fine, and that pointed us to the real problem: how the design behaves for some patients.',
        },
      },
      { say: 'This is not new. In 2021 the FDA warned that pulse oximeters can be less accurate in people with darker skin, and has since pushed for stricter tests.' },
      {
        say: 'Now the CAPA: corrective and preventive action. It is a written process, not a meeting. Each step leaves a record.',
        board: {
          title: 'The CAPA steps',
          lines: [
            'Describe the problem with data',
            'Find the root cause (5 whys, fishbone diagram)',
            'Correct: deal with this case',
            'Prevent: change what caused it',
            'Verify the action worked, then close',
          ],
        },
      },
      { say: 'Five whys. Why did it read high? Low perfusion and pigmentation. Why does that matter? Our algorithm was tuned on too narrow a test group.' },
      { say: 'Why was the group narrow? Our test plan never asked for a range of skin tones. So the root cause is in the plan, not in one unit.' },
      {
        solve: {
          title: 'Is the rate going up?',
          prompt: 'Last year 4 accuracy complaints came in for 40,000 units in use. This year 7 came in for 50,000 units. What is THIS year’s rate per 10,000 units?',
          answer: 1.4,
          tolerance: 0.02,
          unit: 'per 10,000 units',
          hints: ['Rate = complaints ÷ units × 10,000.', '7 ÷ 50,000 × 10,000 = 7 ÷ 5.'],
          solution: 'This year: 7 / 50,000 × 10,000 = 1.4 per 10,000. Last year: 4 / 40,000 × 10,000 = 1.0. The rate rose by 40%, not only the count.',
          after: 'Always divide by how many are in use. A count rises with sales; a rate tells you if the product is getting worse.',
        },
      },
      {
        check: {
          ask: 'Which action is truly preventive for this cause?',
          replies: [
            'Change the test plan to require a broad range of skin tones, and retune with that data',
            'Send the hospital a new unit',
            'Remind nurses to read the manual',
            'Close the complaint as user error',
          ],
          right: 0,
          why: 'Sending a unit corrects one case. Prevention changes the cause, which was a narrow test plan. Calling it user error would hide a real design limit.',
        },
      },
      { say: 'The ethics are plain. Reporting is the law, and the reports are public in the MAUDE database so others can learn. Hiding them puts patients at risk.' },
      {
        note: {
          prompt: 'Write the five CAPA steps in your own words, using the oximeter case for each.',
          example: 'Problem: reads high in cold, darker-skinned patients. Root cause: narrow test plan. Correct: answer the hospital, report to FDA. Prevent: broader testing.',
        },
      },
      { pause: PAUSE },
      { say: 'A complaint is a gift: someone told you how your device behaves in the real world. Log it, report it, find the cause, and fix the cause.' },
    ],
    recap: [
      'Every complaint is logged and reviewed; the quality rules now sit in the FDA’s QMSR, built on ISO 13485.',
      'A maker reports deaths, serious injuries and dangerous malfunctions: 30 calendar days, or 5 work days when action is needed.',
      'Test the returned unit first; then look for a pattern, measured as a rate, not a count.',
      'A CAPA finds the root cause, corrects the case, prevents recurrence and checks that it worked.',
    ],
    words: [
      { term: 'complaint', means: 'any communication that a device failed in identity, quality, safety or performance' },
      { term: 'Medical Device Report', means: 'an MDR: a required report of a serious adverse event or dangerous malfunction to the FDA' },
      { term: 'CAPA', means: 'corrective and preventive action: the documented process for fixing causes' },
      { term: 'root cause', means: 'the underlying reason a problem happened, which if removed stops it recurring' },
      { term: 'QMSR', means: 'the FDA’s Quality Management System Regulation, in force since February 2026' },
      { term: 'perfusion', means: 'blood flow through tissue; low perfusion weakens an oximeter’s signal' },
    ],
    homework: {
      deed: 'Read three MAUDE reports for one device and sort their causes',
      how: '1. Open the FDA’s MAUDE database.\n2. Search a common device such as a pulse oximeter or an infusion pump.\n3. Read three reports.\n4. For each, write the event in one line and your best guess of the cause type: design, manufacturing, use, or unknown.\n5. Note one limit of MAUDE: reports are not proof that the device caused the event.',
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfmaude/search.cfm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bme304-12',
    title: 'On the job: usability, software and a design review',
    minutes: 13,
    goals: [
      'Run a usability task and record use errors on the critical tasks',
      'Name the standards for usability, device software and cybersecurity',
      'Present findings to a design review with an action for each',
    ],
    steps: [
      {
        say: 'Case four. The strap and its app go to a design review in two weeks. Your manager asks you to run the usability test and present the findings.',
        board: {
          title: 'BME 304 · Lesson 12: Usability and the review',
          lines: [
            'Human factors: the device as people really use it',
            'Software: written and tested by a standard',
            'Cybersecurity: now required for connected devices',
            'The result: findings with actions, at the review',
          ],
        },
      },
      { say: 'Use error is a leading source of device problems. The usability standard is IEC 62366-1, and the FDA has its own human factors guidance.' },
      { say: 'Use error is not the same as user blame. If many careful people make the same mistake, the design invited it, and the design is what you change.' },
      {
        say: 'You test the critical tasks: the ones where a use error could cause harm. Each task is pass, close call, difficulty or use error.',
        board: {
          title: 'A usability test',
          lines: [
            'Representative users, in realistic conditions',
            'Critical tasks, chosen from the risk analysis',
            'Watch; do not help; note every error and close call',
            'Ask afterwards why it happened',
            'Final validation test: about 15 users per user group',
          ],
        },
      },
      { say: 'That last number is the FDA’s usual expectation for a summative, or final, human factors test: at least fifteen people per distinct user group.' },
      { say: 'Earlier, smaller tests along the way are called formative. They are cheap, they find problems early, and they shape the design before it is fixed.' },
      {
        lab: {
          title: 'A usability session on the treadmill',
          at: 2,
          intro: 'Come to the treadmill. Dev is a new user today. His task: put on the strap, pair the app and respond to an alert. I watch; you record.',
          steps: [
            { do: 'Task 1: put on the strap', see: 'Dev fits it in 40 seconds. He hesitates over which side faces in, then reads the arrow on the clasp. Record: pass, with difficulty.' },
            { do: 'Task 2: pair the app', see: 'He pairs it to the gym’s spare strap on the next bench instead of his own. The screen showed two names with no hint which was his.' },
            {
              do: 'Score task 2',
              ask: 'Pairing the wrong strap would show someone else’s heart rate. How do you record it?',
              replies: ['A use error on a critical task', 'A pass, since it paired', 'Not a problem: the user should know better'],
              right: 0,
              why: 'The task was done wrongly in a way that could hide a real alert. That is a use error, and the design must change, not the user.',
            },
            { do: 'Ask why', see: 'Dev says: "Both said HR-Strap. I picked the top one." The root cause is the interface, not the man.' },
          ],
          record: 'In your own words: why do you not help Dev during the test, even when he is stuck?',
          after: 'If I help, I learn how I use the device. The test is to learn how he uses it, alone, the way he will at home.',
        },
      },
      {
        solve: {
          title: 'Task success across the study',
          prompt: 'In the full study, 15 users try the pairing task. 11 pair correctly with no error. What percent completed it with no error?',
          answer: 73.3,
          tolerance: 0.4,
          unit: '%',
          hints: ['Percent = successes ÷ users × 100.', '11 ÷ 15 = 0.733.'],
          solution: '11 / 15 = 0.733, so 73.3% paired with no error, and 4 of 15 made a use error on a critical task.',
          after: 'In human factors the four failures matter more than the percent. Each one is studied for its cause.',
        },
      },
      {
        check: {
          ask: 'A reviewer says the pairing errors can be handled by adding a warning to the manual. What is the better first answer?',
          replies: [
            'Change the design first, such as showing each strap’s serial number',
            'Agree: a manual warning always solves use errors',
            'Remove the task from the test',
          ],
          right: 0,
          why: 'Risk control works in order: make the design safe, then add protective measures, then give information. A warning people may not read is the weakest control.',
        },
      },
      { say: 'Now the software. Device software is built under IEC 62304, which sorts it into safety classes A, B and C by how badly a fault could hurt someone.' },
      {
        say: 'And cybersecurity. Since 2023, a "cyber device" sent to the FDA must come with a plan to find and fix weaknesses, and a software bill of materials.',
        board: {
          title: 'Software and cybersecurity',
          lines: [
            'IEC 62304: software life cycle; classes A, B, C',
            'A: no injury possible · C: death or serious injury possible',
            'Cyber devices (FD&C Act section 524B): a patch plan',
            'SBOM: a list of every software part inside',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the FDA want a software bill of materials?',
          replies: [
            'So when a common software part has a weakness, people can tell which devices hold it',
            'To set the device’s price',
            'To list the people who wrote the code',
          ],
          right: 0,
          why: 'Devices reuse open-source and commercial parts. An SBOM lets the maker and hospitals find affected devices fast when one of those parts has a security hole.',
        },
      },
      { say: 'Finally the design review. You present findings, not opinions. Each finding has the evidence, its risk and a proposed action with an owner.' },
      {
        say: 'A findings slide fits on one board. Keep it to what the review needs to decide.',
        board: {
          title: 'Finding UF-03: wrong strap paired',
          lines: [
            'Evidence: 4 of 15 users paired a nearby strap',
            'Risk: another person’s data shown; an alert missed',
            'Action: show the serial number and a test flash',
            'Owner: app team · re-test with 15 new users',
          ],
        },
      },
      { say: 'After the review, the minutes record each finding, the decision and its owner, and they go in the design history file with your test report.' },
      {
        explain: {
          ask: 'In your own words: why is changing the design better than adding a warning to the manual?',
          look: ['design', 'warning', 'read', 'error'],
          model: 'A design change removes the chance of the error for everyone. A warning only helps if people read and remember it, and many will not. So design comes first and labeling last.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes Unit 3. Unit 4 is your own project: a regulatory brief on one real device, planned, built, checked and shown, over four lessons.' },
    ],
    recap: [
      'Usability tests watch real users on critical tasks without helping; final tests use about 15 per user group.',
      'Risk controls go in order: safe design, then protective measures, then information such as warnings.',
      'Device software follows IEC 62304; connected cyber devices need a patch plan and an SBOM.',
      'At a design review, present each finding with evidence, risk, action and owner.',
    ],
    words: [
      { term: 'use error', means: 'a user action, or lack of one, that leads to a result the maker did not intend' },
      { term: 'critical task', means: 'a task where a use error could cause serious harm' },
      { term: 'human factors', means: 'the study of how people use a device, applied to make it safer' },
      { term: 'IEC 62304', means: 'the standard for the life cycle of medical device software' },
      { term: 'SBOM', means: 'software bill of materials: a list of every software component in a device' },
      { term: 'summative test', means: 'the final usability validation of the finished design' },
      { term: 'formative test', means: 'an earlier, smaller usability test that shapes the design' },
    ],
    homework: {
      deed: 'Run a five-minute usability test of an app with a friend',
      how: '1. Pick an app on your phone with a clear task, such as setting an alarm for 6:15 AM on weekdays.\n2. Ask a friend or family member to do it while you watch. Do not help.\n3. Record time, hesitations, errors and their words.\n4. Write one finding in the four-line form: evidence, risk, action, owner.',
      link: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/applying-human-factors-and-usability-engineering-medical-devices',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bme304-13',
    title: 'Your project: plan a regulatory brief',
    minutes: 13,
    goals: [
      'Choose one real, FDA-cleared device for a two-page regulatory brief',
      'Lay out the brief’s five sections and where each fact will come from',
      'Write a plan with a schedule and a firm scope',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, yours to keep: a two-page regulatory brief on one real device. Over four lessons you plan it, build it, check it and show it.',
        board: {
          title: 'BME 304 · Lesson 13: Plan the brief',
          lines: [
            'One real device, already on the U.S. market',
            'Five sections, two pages, every fact sourced',
            'Plan → build → check and improve → show',
            'Something to show an employer when you are done',
          ],
        },
      },
      { say: 'Regulatory staff write briefs like this every week: to size up a competitor, to find a predicate, or to brief a team before a design review.' },
      {
        say: 'Your brief answers five questions. Each one uses a lesson from this class, so the finished pages prove what you can do.',
        board: {
          title: 'The five sections',
          lines: [
            '1. What it is and its intended use (Lessons 3, 10)',
            '2. Class, regulation number, product code (Lesson 8)',
            '3. Pathway and predicate, from its 510(k) (Lesson 10)',
            '4. How it works, with one number you compute (Units 1–2)',
            '5. Three risks, scored, each with its test (Lessons 4, 12)',
          ],
        },
      },
      { say: 'Done well, it is also the first thing you can hand an employer to show you can do regulatory work, not only talk about it.' },
      { say: 'Choose the device first. It must be cleared through a 510(k) with a summary you can read, so you have real public documents to work from.' },
      {
        say: 'Good choices tie to this class and have plenty written about them. Avoid a device that is only an advertisement or a prototype.',
        board: {
          title: 'Good choices',
          lines: [
            'A fingertip pulse oximeter (Lessons 8, 11)',
            'A portable or handheld ultrasound probe (Lessons 2, 7)',
            'A wearable ECG or heart-rhythm feature (Lesson 10)',
            'A home blood pressure monitor (Lesson 8)',
            'A dental or portable X-ray unit (Lessons 1, 5)',
          ],
        },
      },
      {
        check: {
          ask: 'Which device is the poorest choice for this brief?',
          replies: [
            'A startup’s prototype that has not been submitted to the FDA',
            'A cleared home blood pressure monitor',
            'A cleared handheld ultrasound probe',
            'A cleared fingertip pulse oximeter',
          ],
          right: 0,
          why: 'A prototype has no classification decision, no 510(k) summary and no public record. You would be guessing, and a brief made of guesses is worth nothing.',
        },
      },
      { say: 'Next, plan your sources. The best are the FDA’s own records, then recognized standards and peer-reviewed papers, then the maker’s own pages.' },
      {
        say: 'Keep a source log from the first minute. Every fact in the brief gets a line in the log: what it says, where, and the date you read it.',
        board: {
          title: 'Where to look, best first',
          lines: [
            'FDA Product Classification, 510(k) and MAUDE databases',
            'The 510(k) summary PDF: indications, predicate, tests',
            'Standards named in the summary (titles are free)',
            'Papers on PubMed · then the maker’s manual and site',
          ],
        },
      },
      { say: 'For section four, choose one number you will compute yourself: a wavelength, a depth, a dose comparison or a beam fraction. It shows you can think.' },
      {
        check: {
          ask: 'For a handheld 5 MHz ultrasound probe, which number makes the best "compute it yourself" for section four?',
          replies: [
            'The wavelength in tissue, λ = 1540 m/s ÷ 5 MHz',
            'The probe’s price',
            'The number of pages in its manual',
          ],
          right: 0,
          why: 'The wavelength comes from Lesson 7 and tells a reader about the detail it can show. Price and page count show nothing about how the device works.',
        },
      },
      { say: 'Write the computed number down now, even roughly. Knowing it early tells you which facts you need to find in the summary.' },
      { say: 'Guard the scope. Two pages, five sections. A brief describes a device and its regulation. It never advises anyone how to use it on a patient.' },
      {
        say: 'Plan four sittings of about thirty minutes, one for each lesson. Write your plan down now, and the project has begun.',
        board: {
          title: 'Schedule',
          lines: [
            'Sitting 1 (today): device chosen, plan written, log started',
            'Sitting 2: draft all five sections',
            'Sitting 3: check every fact; improve',
            'Sitting 4: finish, present, and add it to your portfolio',
          ],
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan: the device, why you chose it, the number you will compute, your first two sources and when your four sittings are.',
          starter: 'I will do a device.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names the 510(k)', uses: '510\\(k\\)' },
            { name: 'Names the number to compute', uses: 'compute|calculate|work out', flags: 'i' },
            { name: 'Names at least two sources', uses: '(database|summary|standard|PubMed|manual)[\\s\\S]*(database|summary|standard|PubMed|manual)', flags: 'i' },
            { name: 'Gives the sittings or dates', uses: '(sitting|monday|tuesday|wednesday|thursday|friday|saturday|sunday|week)', flags: 'i' },
          ],
          hints: [
            'Start with the device and the reason: "I chose a home blood pressure monitor because…"',
            'Name the number: "I will compute how much the cuff pressure error matters…" or a wavelength.',
            'Name two sources and four days: "the FDA 510(k) database and its summary PDF… Monday, Wednesday, Friday, Sunday."',
          ],
          solution: 'Device: a cleared handheld ultrasound probe that connects to a phone. I chose it because it brings together Lessons 2 and 7 and its 510(k) summary is public.\n\nFor section four I will compute the wavelength at its 5 MHz setting and the round-trip loss to 10 cm.\n\nFirst sources: the FDA 510(k) database for its decision and summary, then the Product Classification database for its regulation and product code.\n\nSittings: Monday for this plan and my source log, Wednesday for the draft, Friday to check every fact, Sunday to finish and present.',
          review: 'Look for a real, cleared device, a reason tied to the class, one number to compute, two named sources and four sittings.',
          after: 'A plan you can follow. Start the source log tonight while the plan is fresh.',
        },
      },
      {
        note: {
          prompt: 'Start your source log in your notebook: three columns, "fact", "source" and "date read". Add your first two sources now.',
          example: 'Fact: product code and class · Source: FDA Product Classification database · Read: today.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you build it: the databases opened, the summary read, the table filled and the risks scored.' },
    ],
    recap: [
      'The project: a two-page brief on one real cleared device, five sections, every fact sourced.',
      'Choose a device with a public 510(k) summary that ties to this class.',
      'Rank sources: FDA records first, then standards and papers, then the maker.',
      'Keep a source log from the first minute, and guard a two-page scope.',
    ],
    words: [
      { term: 'regulatory brief', means: 'a short document summarizing a device’s classification, pathway and evidence' },
      { term: 'source log', means: 'a running list of each fact, where it came from and when it was read' },
      { term: '510(k) summary', means: 'the public document a maker files describing a cleared device and its testing' },
      { term: 'scope', means: 'the agreed limits of a project: what it covers and what it does not' },
    ],
    homework: {
      deed: 'Choose your device, write the brief’s plan and start the source log',
      how: '1. Choose a cleared device from the list, or one like it.\n2. Find its 510(k) decision in the FDA database and save the summary PDF.\n3. Write your plan: device, reason, the number to compute, two sources, four sittings.\n4. Start the source log with three columns and the first two entries.',
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bme304-14',
    title: 'Your project: build the brief',
    minutes: 13,
    goals: [
      'Pull the facts for sections one to three from a 510(k) summary',
      'Compute your section-four number and show the working',
      'Score three risks and name the test that controls each',
    ],
    steps: [
      {
        say: 'Today you build. Open your plan and your source log. By the end of this sitting every section has a first draft, rough is fine.',
        board: {
          title: 'BME 304 · Lesson 14: Build the brief',
          lines: [
            'Sections 1–3: from the 510(k) summary',
            'Section 4: your number, with its working',
            'Section 5: three risks, scored, each with a test',
            'Draft now; check next time',
          ],
        },
      },
      { say: 'Work in the order of the sections. Each one is a short paragraph or a small table, with a source line under it naming where each fact came from.' },
      { say: 'Start with the 510(k) summary. It follows a standard order, so once you know it you can read any summary in ten minutes.' },
      {
        say: 'Find these items in your summary and copy each into your draft with its source line. Quote the indications for use exactly.',
        board: {
          title: 'Reading a 510(k) summary',
          lines: [
            'K number and decision date (the database page)',
            'Device name, regulation number, class, product code',
            'Indications for use: quote it word for word',
            'Predicate: its name and K number',
            'Performance testing: the standards and tests listed',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a summary at the table',
          at: 0,
          intro: 'Come to the demonstration table. Here is a sample 510(k) summary card for a fingertip pulse oximeter. Practice on it, then do yours.',
          steps: [
            { do: 'Read the header', see: 'Regulation 21 CFR 870.2700, oximeter, Class II, a three-letter product code, and a K number with six digits.' },
            {
              do: 'Read the indications',
              ask: 'It says "for spot-checking SpO₂ and pulse rate of adults in homes and hospitals." Which use would be OUTSIDE it?',
              replies: ['Continuous monitoring of a newborn', 'A spot check of an adult at home', 'A spot check of an adult in a hospital'],
              right: 0,
              why: 'The indications say spot-checking and adults. Continuous use and newborns are both outside them. Your brief must quote the limits exactly.',
            },
            { do: 'Find the predicate', see: 'The summary names an earlier cleared oximeter with its own K number, and a table compares them: the same use, a different sensor housing.' },
            { do: 'Read the testing list', see: 'ISO 80601-2-61 for oximeter safety and accuracy, IEC 60601-1 for electrical safety, ISO 10993 for skin contact, and a clinical accuracy study.' },
          ],
          record: 'Write the first three sections of your own brief now, in rough, with a source line under each.',
          after: 'Every 510(k) summary has these parts. You just learned to read a few thousand documents.',
        },
      },
      {
        check: {
          ask: 'Your summary’s indications say "adults". A blog says the device is "great for kids". What goes in your brief?',
          replies: [
            'The indications as cleared, quoted exactly; the blog’s claim is not the cleared use',
            'Both, as equal facts',
            'The blog’s wording, because it is more recent',
          ],
          right: 0,
          why: 'Only the cleared indications define the legal intended use. A blog is not a source for regulatory status, and using a device outside its indications is off-label.',
        },
      },
      { say: 'Write section one in two or three plain sentences first: what it is, who uses it and where. A reader should get it in ten seconds.' },
      {
        say: 'Sections two and three fit best in a small table. A reviewer can check a table in seconds, so put the facts there and the reasons below.',
        board: {
          title: 'Sections 2 and 3 as a table',
          lines: [
            'Regulation · class · product code',
            'Pathway · K number · decision date',
            'Predicate · its K number · what differs',
            'Source line under the table',
          ],
        },
      },
      { say: 'Section four. Write the principle in three or four sentences, then your number with every step shown, the way the solve steps showed it.' },
      { say: 'Worked example for an ultrasound brief: at 5 MHz, λ = 1540 ÷ 5,000,000 = 0.31 mm, and the round trip to 10 cm loses 0.5 × 5 × 20 = 50 dB.' },
      {
        solve: {
          title: 'A section-four number: an oximeter',
          prompt: 'An oximeter’s summary gives an accuracy of ±2% SpO₂ (as Arms) from 70 to 100%. A patient reads 92%. What is the LOWEST true value inside that stated accuracy?',
          answer: 90,
          unit: '% SpO₂',
          hints: ['Accuracy of ±2% means the true value could be 2 points either side of the reading.', '92 − 2 = ?'],
          solution: 'The reading 92% with ±2% accuracy gives a band of 90% to 94%. The lowest true value inside it is 90%. (Arms is a root-mean-square figure, so a few readings fall outside the band.)',
          after: 'That turns a spec number into what it means at a bedside.',
        },
      },
      { say: 'Write that line in your brief as plain words for a reader who is not an engineer, then show the working underneath.' },
      { say: 'Section five: three risks. Draw them from the summary’s testing, from Unit 3’s cases and from a quick MAUDE search for your device type.' },
      {
        say: 'Score each with severity, occurrence and detection from one to ten, as in Lesson 4. Then name the control and the test that proves it.',
        board: {
          title: 'Section 5: one row per risk',
          lines: [
            'Hazard → harm',
            'S × O × D = RPN',
            'Control: design, protection, or information',
            'Verified by: the test or standard',
          ],
        },
      },
      {
        solve: {
          title: 'Score before and after',
          prompt: 'Risk: the oximeter reads high in low perfusion. Before: S 9, O 4, D 6. After a signal-quality warning and broader testing: S 9, O 2, D 3. By what percent did the RPN fall?',
          answer: 75,
          unit: '%',
          hints: ['Before: 9 × 4 × 6 = 216. After: 9 × 2 × 3 = 54.', 'Fall = (216 − 54) ÷ 216 = 162 ÷ 216.'],
          solution: 'Before RPN = 216. After RPN = 54. (216 − 54) / 216 = 0.75, a 75% fall. Severity stays 9: a control lowers how often harm happens or how well we catch it, not how bad it is.',
          after: 'Notice severity did not move. That is normal, and a reviewer will ask about it if yours does.',
        },
      },
      {
        check: {
          ask: 'Which risk row is complete?',
          replies: [
            'Hazard, harm, S × O × D, the control and the test that verifies it',
            'Hazard and harm only',
            'An RPN with no hazard named',
          ],
          right: 0,
          why: 'A reviewer needs the whole chain: what can go wrong, how bad, how likely, what was done and the evidence it works. A number alone proves nothing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must the indications for use be quoted exactly in your brief?',
          look: ['cleared', 'intended use', 'exactly', 'off-label'],
          model: 'The indications are the use the FDA cleared, and they set the legal limits of the device. Paraphrasing can widen or narrow them by mistake. Quoting exactly keeps the brief true.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a rough brief. Do not polish yet. Next time we check every fact, and checking is where good work becomes trustworthy work.' },
    ],
    recap: [
      'A 510(k) summary gives the K number, class, regulation, product code, indications, predicate and tests.',
      'Quote the indications exactly; only the cleared use is the legal intended use.',
      'Section four: the principle in plain words, and your number with every step shown.',
      'Each risk row: hazard, harm, S × O × D, control and the test that verifies it.',
    ],
    words: [
      { term: 'K number', means: 'the FDA’s number for a 510(k) decision: K and six digits' },
      { term: 'off-label use', means: 'use of a device outside its cleared or approved indications' },
      { term: 'Arms', means: 'the root-mean-square accuracy used for pulse oximeters' },
      { term: 'risk control', means: 'a measure that lowers a risk: design, protection or information' },
    ],
    homework: {
      deed: 'Draft all five sections of your regulatory brief',
      how: '1. From your 510(k) summary, draft sections 1–3 with a source line under each.\n2. Write section 4: the principle in four sentences and your number with its working.\n3. Search MAUDE for your device type and read three reports.\n4. Draft section 5: three risk rows with S, O, D, RPN, control and test.\n5. Save the draft and add every source to your log.',
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfmaude/search.cfm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bme304-15',
    title: 'Your project: check and improve the brief',
    minutes: 13,
    goals: [
      'Check every fact in the brief against its source',
      'Catch the regulatory word errors that make a brief look careless',
      'Use a reader’s questions to improve the draft',
    ],
    steps: [
      {
        say: 'Today you check and improve. A brief with one wrong fact gets doubted in every other line, so we check like a design review would.',
        board: {
          title: 'BME 304 · Lesson 15: Check and improve',
          lines: [
            'Trace: every fact to a line in the source log',
            'Words: cleared, approved, class, recall',
            'Numbers: redo every calculation',
            'A reader: one fresh pair of eyes',
          ],
        },
      },
      { say: 'Pass one is the trace check, the same idea as the traceability matrix in Lesson 4. Every fact must point to a source in your log.' },
      { say: 'Go line by line. Mark each fact with a tick if it matches its source, a question mark if you cannot find where it came from. Fix every mark.' },
      {
        say: 'Pass two is the words. These are the errors a regulatory reader spots in the first ten seconds.',
        board: {
          title: 'The word check',
          lines: [
            '510(k) → cleared · PMA → approved · De Novo → granted',
            'Device Class I–III is not recall Class I–III',
            'Indications quoted, not paraphrased',
            'No advice to anyone on using it on a patient',
          ],
        },
      },
      {
        check: {
          ask: 'A draft says: "The device was approved by the FDA in a Class I recall." How many errors are in that sentence?',
          replies: [
            'Two: a 510(k) device is cleared, and a recall class is not a device class',
            'None',
            'One: it should say "certified"',
            'One: recalls are not public',
          ],
          right: 0,
          why: 'A cleared device is not "approved", and "Class I recall" describes a recall’s seriousness, not the device’s class. Each error makes a reader doubt the rest.',
        },
      },
      {
        code: {
          title: 'Fix a flawed paragraph',
          kind: 'write',
          prompt: 'Rewrite this paragraph from a draft brief so every regulatory word is right and the indications are quoted, not guessed. Keep it short.',
          starter: 'The FDA approved this oximeter in 2023. It is a Class 1 device that is good for anyone, including babies. It has never had any problems.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Says "cleared"', uses: '\\bcleared\\b', flags: 'i' },
            { name: 'No "approved"', lacks: '\\bapproved\\b', flags: 'i' },
            { name: 'Gives Class II', uses: 'Class II\\b' },
            { name: 'Names the 510(k)', uses: '510\\(k\\)' },
            { name: 'Quotes the indications', uses: '["“][^"”]{10,}["”]' },
            { name: 'No "never had any problems"', lacks: 'never had any problems', flags: 'i' },
          ],
          hints: [
            'An oximeter under 21 CFR 870.2700 is Class II and comes through a 510(k), so it is cleared.',
            'Replace "good for anyone" with the indications in quotation marks, exactly as the summary says.',
            'Replace "never had any problems" with what you actually found, such as the MAUDE reports you read.',
          ],
          solution: 'The FDA cleared this oximeter through a 510(k) in 2023. It is a Class II device under 21 CFR 870.2700. Its cleared indications are "for spot-checking SpO₂ and pulse rate of adults in homes and hospitals." A MAUDE search found three reports for this device type, none proven to be caused by it.',
          review: 'Check for "cleared" and the 510(k), the right class and regulation, the indications in quotes, and an honest line about the record in place of "never had problems".',
          after: 'Same length, and now every sentence would survive a regulatory reader.',
        },
      },
      { say: 'Watch also for words that promise too much: "safe", "proven", "the best". A brief reports what the records say and stops there.' },
      { say: 'Pass three is the numbers. Redo each calculation from scratch, without looking at your first answer. Then check the size makes sense.' },
      {
        solve: {
          title: 'Check a draft’s number',
          prompt: 'A draft says: "An echo returning after 130 µs comes from 20 cm deep." Redo it with c = 1540 m/s. What is the correct depth in cm?',
          answer: 10,
          tolerance: 0.1,
          unit: 'cm',
          hints: ['depth = c × t / 2.', '1540 × 0.000130 = 0.2002 m; now halve it.'],
          solution: '1540 × 0.000130 / 2 = 0.100 m = 10.0 cm. The draft forgot to halve the time for the trip down and back.',
          after: 'That is the most common error in ultrasound math, and now you have caught it in someone else’s work.',
        },
      },
      { say: 'Pass four is a reader. Give your brief to one person, a classmate or a friend, and ask three questions. Do not explain anything while they read.' },
      {
        say: 'Their confusion is your data, just like Dev’s on the treadmill. Where they stumble, the writing changes, not the reader.',
        board: {
          title: 'Ask your reader',
          lines: [
            'What does this device do, in one sentence?',
            'What is its biggest risk, and how is it controlled?',
            'Where did you get lost or want more?',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader cannot say what the device does after reading section one. What do you change?',
          replies: [
            'Rewrite the first line so it states the device and its use plainly',
            'Nothing: the reader should read more carefully',
            'Add more technical words to section one',
          ],
          right: 0,
          why: 'If a careful reader misses the main point, the page did not deliver it. The first sentence should say what it is and what it is for.',
        },
      },
      { say: 'Thank your reader, and write down their answers before you change anything, so you fix what they said and not what you remember.' },
      { say: 'Last, the length. If you are over two pages, cut words, not facts. Most drafts lose a fifth of their words and get clearer.' },
      {
        say: 'Keep a short change log: what was wrong, what you changed, and why. It is your own small CAPA, and it is good to show in an interview.',
        board: {
          title: 'My change log',
          lines: [
            'Found: "approved" twice → changed to "cleared"',
            'Found: depth 20 cm → recalculated: 10 cm',
            'Found: reader lost in section 4 → added one plain sentence',
            'Length: 2.4 pages → 2 pages',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the three biggest fixes you made to your brief today, and how you found each one.',
          example: 'The class was wrong (trace check). I wrote "approved" (word check). The RPN math was off (redid the numbers).',
        },
      },
      { pause: PAUSE },
      { say: 'A checked brief is a trustworthy brief. Next time you finish it, present it, and learn how to name it on a résumé and in an interview.' },
    ],
    recap: [
      'Trace every fact to the source log, and fix any fact with no source.',
      'Cleared, approved and granted are not interchangeable; device class is not recall class.',
      'Redo every number from scratch and check that its size makes sense.',
      'A fresh reader shows where the writing fails; keep a change log of what you fixed.',
    ],
    words: [
      { term: 'trace check', means: 'confirming each fact or requirement links back to its source' },
      { term: 'cleared', means: 'the FDA’s word for a device found substantially equivalent through a 510(k)' },
      { term: 'granted', means: 'the FDA’s word for a successful De Novo request' },
      { term: 'change log', means: 'a list of what was changed in a document, and why' },
    ],
    homework: {
      deed: 'Check every fact in your brief and get one reader’s answers',
      how: '1. Trace each fact to your source log; fix or remove any without a source.\n2. Run the word check: cleared, approved, granted, class, recall.\n3. Redo every number from scratch.\n4. Give the brief to one person and ask the three questions; write down their answers.\n5. Make the changes and keep a change log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bme304-16',
    title: 'Your project: finish, present and use it',
    minutes: 13,
    goals: [
      'Finish the brief to a professional standard and present it in one minute',
      'Describe the project on a résumé and in an interview',
      'Choose a next step toward imaging, quality or regulatory work',
    ],
    steps: [
      {
        say: 'Last lesson. Today the brief is finished, you present it in a minute, and you learn to use it to get the work you want.',
        board: {
          title: 'BME 304 · Lesson 16: Finish and show',
          lines: [
            'A finished brief: the last checks',
            'A one-minute presentation',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Finished means it can be handed to a stranger. Run down this list before you call it done.',
        board: {
          title: 'Finished means',
          lines: [
            'A title, your name, the date and the device’s K number',
            'Five sections, two pages, a source list at the end',
            'Every number shown with its working',
            'A line saying it is from public records, not FDA advice',
          ],
        },
      },
      { say: 'Add one line at the top that says what the reader will learn. A busy manager may read only that line, so make it count.' },
      { say: 'Save it as a PDF, so it looks the same on every screen. Put it in a folder or portfolio page where you can send a link in seconds.' },
      { say: 'Now the one-minute talk. Design reviews, interviews and team meetings all give you about a minute before people decide whether to listen.' },
      {
        say: 'Use the same shape every time. It works for a brief, a test result or a finding at a review.',
        board: {
          title: 'One minute',
          lines: [
            'What it is and its intended use (10 seconds)',
            'How it is regulated, and why (15 seconds)',
            'How it works: your number (15 seconds)',
            'Its top risk and its control (15 seconds) · close (5)',
          ],
        },
      },
      {
        check: {
          ask: 'You have one minute. What do you leave out?',
          replies: [
            'The full list of every standard in the summary',
            'What the device is for',
            'Its class and pathway',
            'Its biggest risk',
          ],
          right: 0,
          why: 'The listener needs the use, the regulation, how it works and the top risk. The full list of standards belongs in the brief, where they can read it later.',
        },
      },
      { say: 'Practice it out loud three times with a timer. The first try is always long. Cut until it fits, and keep your number in.' },
      { say: 'Next, your résumé. Name the project the way an employer reads: an action verb, what you did, and a number or a result.' },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one or two résumé bullets for your regulatory brief. Start with an action verb, name the real tools, and include a number.',
          starter: 'Did a school project about a medical device.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Starts with an action verb', uses: '^(Wrote|Analyzed|Researched|Prepared|Assessed|Authored|Produced|Evaluated|Built|Drafted)', flags: 'i' },
            { name: 'Names a real FDA tool or document', uses: '510\\(k\\)|MAUDE|Product Classification|predicate', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No "school project"', lacks: 'school project', flags: 'i' },
          ],
          hints: [
            'Start with "Wrote" or "Analyzed", then what: a two-page regulatory brief on a cleared device.',
            'Name what you used: the 510(k) summary, the Product Classification and MAUDE databases.',
            'Add a number: three risks scored with FMEA, or a 75% RPN reduction from controls you described.',
          ],
          solution: 'Wrote a two-page regulatory brief on a cleared handheld ultrasound probe, using its 510(k) summary and the FDA Product Classification and MAUDE databases.\nScored three hazards by FMEA, traced each to a verifying standard, and checked every fact against 9 public sources.',
          review: 'Each bullet should begin with a strong verb, name a real tool or document, and carry a number. It should read as work, not as homework.',
          after: 'That reads as work done, because it was work done. It will hold up when someone asks about it.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did and the result. Then say what you would change. People remember that.' },
      {
        check: {
          ask: 'An interviewer asks, "What was hard about it?" Which answer is strongest?',
          replies: [
            'A draft called it "approved"; my word check caught it and I fixed it',
            '"Nothing really, it went fine."',
            '"The FDA website was confusing."',
          ],
          right: 0,
          why: 'A specific problem, how you found it and what you changed shows judgment and care, which is the whole job in quality and regulatory work.',
        },
      },
      {
        say: 'Where this class can lead. Each road needs more training, and some need a license or board certification. Check the details for your state.',
        board: {
          title: 'Roads from here',
          lines: [
            'Regulatory affairs: RAC credential from RAPS',
            'Quality: ISO 13485 and auditor courses; ASQ certifications',
            'Clinical engineering: hospital equipment; CBET via AAMI',
            'Imaging: technologist programs; medical physics (grad degree)',
          ],
        },
      },
      { say: 'Medical physicists need a graduate degree, a residency and board exams. Technologists need an accredited program and, in most states, a license.' },
      {
        explain: {
          ask: 'In your own words: what does your finished brief prove you can do at work?',
          look: ['classify', 'predicate', 'risk', 'sources'],
          model: 'It proves I can classify a real device, find its pathway and predicate in FDA records, explain how it works with a number I computed, score its risks with their controls, and back every fact with a source.',
        },
      },
      { pause: PAUSE },
      { say: 'You began with a shadow on a radiograph and end with a brief a regulatory team could use. Well done. Keep the brief, and keep going.' },
    ],
    recap: [
      'Finished means a stranger can use it: sections, sources, working and a clear title, as a PDF.',
      'One minute: use, regulation, how it works, top risk and its control.',
      'A résumé bullet starts with an action verb, names real tools and carries a number.',
      'Next steps include regulatory, quality, clinical engineering and imaging, each with its own credentials.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of finished work you can show an employer' },
      { term: 'RAC', means: 'Regulatory Affairs Certification, a professional credential from RAPS' },
      { term: 'clinical engineer', means: 'an engineer who manages medical equipment in a hospital' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
    ],
    homework: {
      deed: 'Finish your brief as a PDF, present it in a minute and add it to your résumé',
      how: '1. Run the finished list and save the brief as a PDF.\n2. Record yourself giving the one-minute talk on your phone; watch it once and record again.\n3. Add one or two bullets to your résumé.\n4. Send the PDF to one person whose opinion you trust, and ask one question about it.\n5. Write down one next step from the roads list and its first action.',
      link: 'https://www.raps.org/',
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
  {
    ask: 'A lead apron is two half-value layers thick at this beam energy. Roughly what fraction of the scatter reaching it gets through?',
    replies: ['One half', 'One quarter', 'One eighth', 'Two thirds'],
    right: 1,
    why: 'Each half-value layer halves the beam, so two give ½ × ½ = ¼. Layers multiply; they do not add.',
  },
  {
    ask: 'A technologist moves from 1 m to 2 m away from the patient during an exposure. What happens to the scatter dose rate she receives?',
    replies: ['It halves', 'It stays the same', 'It doubles', 'It falls to about a quarter'],
    right: 3,
    why: 'By the inverse-square law, twice the distance gives (1/2)² = 1/4 of the intensity. Dividing by the distance alone would wrongly give a half.',
  },
  {
    ask: 'A CT is viewed with window level 40 HU and width 400 HU. Which range of values is shown in shades of gray?',
    replies: ['−160 to +240 HU', '0 to +400 HU', '−400 to +400 HU', '+40 to +440 HU'],
    right: 0,
    why: 'The window shows L − W/2 to L + W/2: 40 − 200 = −160 up to 40 + 200 = +240 HU. Anything lower is black and anything higher is white.',
  },
  {
    ask: 'Why does a sonographer choose a 3 MHz probe rather than a 12 MHz probe to image a liver about 12 cm deep?',
    replies: [
      'Lower frequency gives finer detail',
      '12 MHz uses ionizing radiation',
      'Lower frequency is absorbed less, so echoes return from deep tissue',
      'The liver reflects only low frequencies',
    ],
    right: 2,
    why: 'Attenuation rises with frequency. A 12 MHz pulse would be too weak after a 24 cm round trip. The price of a low frequency is coarser detail.',
  },
  {
    ask: 'A patient’s knee implant is labeled MR Conditional. What must happen before the MRI?',
    replies: [
      'Nothing: the label means it is safe in any scanner',
      'The team confirms every condition on the label, such as field strength and scan limits',
      'The implant must be removed',
      'The patient signs a form and the scan proceeds at any setting',
    ],
    right: 1,
    why: 'MR Conditional means safe only under the stated conditions. MR Safe is the label for no known hazard in any MRI setting; MR Unsafe means keep it out.',
  },
  {
    ask: 'A fitness strap that only tracks heart rate for training adds an app claim that it "may help detect atrial fibrillation." What is the effect?',
    replies: [
      'None, because the hardware has not changed',
      'It becomes a general wellness product',
      'Only its price label must change',
      'The claim makes that function a medical device needing FDA review',
    ],
    right: 3,
    why: 'Intended use comes from claims. Heart-rate tracking for exercise is general wellness; helping detect a heart rhythm disorder is a diagnostic claim, so that function is a device.',
  },
  {
    ask: 'The daily CT phantom check fails uniformity, then fails again after the repeat and the air calibration. What is the right action?',
    replies: [
      'Stop clinical scanning, log both results and call service and the physicist',
      'Widen the uniformity limit on the QC sheet',
      'Delete the failed results and scan patients',
      'Wait until the weekly check to see if it fixes itself',
    ],
    right: 0,
    why: 'Out of limits after the written steps means the scanner may give wrong numbers for patients. The procedure is followed and the record kept true; limits are never loosened to pass.',
  },
  {
    ask: 'A maker learns its oximeter read 10 points high in a patient who was not hurt, and the error could cause serious harm if it recurred. What does U.S. law require?',
    replies: [
      'Nothing, because no one was injured',
      'A report only if the hospital files one first',
      'A Medical Device Report within 30 calendar days of becoming aware',
      'A press release within 24 hours',
    ],
    right: 2,
    why: 'Makers must report malfunctions that would likely cause or contribute to death or serious injury if they recurred, within 30 calendar days, or 5 work days when action is needed to stop serious harm.',
  },
  {
    ask: 'In a usability test, 4 of 15 users pair the app to a nearby strap. Which risk control should a design team try first?',
    replies: [
      'Add a warning to the manual',
      'Train users at the store',
      'Remove pairing from the test',
      'Change the design, such as showing each strap’s serial number',
    ],
    right: 3,
    why: 'Risk controls go in order: inherently safe design, then protective measures, then information. A warning is the weakest control because people may not read it.',
  },
  {
    ask: 'A draft brief says a 510(k)-cleared monitor was "FDA approved" and calls it a "Class I recall device." What is the best correction?',
    replies: [
      'Leave it: the words mean the same thing',
      'Say it was cleared, and state its device class separately from any recall class',
      'Say it was granted, since every device is granted',
      'Say it was certified by the FDA',
    ],
    right: 1,
    why: 'A 510(k) device is cleared, a PMA device approved, a De Novo granted. Recall classes rate a recall’s seriousness and are a different scale from device classes.',
  },
];
