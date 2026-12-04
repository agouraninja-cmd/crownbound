// BME 303 — Biomaterials & Medical Devices. Professor Kwabena Dolphyne, the Devices
// Lab (the Apothecary Hall, Heartsease). What makes a material safe in the body,
// metals, ceramics and polymers in implants, stents, pacemakers and heart valves,
// and wear, corrosion and the body’s response. Stations: 0 the demonstration table
// (the cell dish, the saline coupons), 1 the signal bench (Marisol: the pacemaker
// on the ECG slate). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bme303-1',
    title: 'What makes a material safe in the body',
    minutes: 13,
    goals: [
      'Define biocompatibility and say why it depends on the use',
      'Describe the body’s response to a foreign material, step by step',
      'Name the main tests a new material must pass',
    ],
    steps: [
      {
        say: 'Millions of people carry a device inside them: a hip, a stent, a pacemaker. Today: what a material must be to live in a body for decades.',
        board: {
          title: 'BME 303 · Lesson 1: Safe in the body',
          lines: [
            'The body is warm, salty and watchful',
            'Biocompatibility: the right response, for this use',
            'The foreign body response',
            'The tests: ISO 10993',
          ],
        },
      },
      { say: 'Picture where we ask a device to live: 37 degrees Celsius, soaked in salt water, full of proteins, and patrolled by cells that attack strangers.' },
      {
        say: 'Warm salt water corrodes metal. Proteins stick to surfaces. Immune cells see anything foreign as a threat. The device must work anyway, for years.',
        board: {
          title: 'The body as an environment',
          lines: [
            'Temperature 37 °C, constantly',
            'Salt water: about 0.9% sodium chloride, pH near 7.4',
            'Proteins coat every surface within seconds',
            'Immune cells hunt anything foreign',
          ],
        },
      },
      { say: 'Biocompatible does not mean harmless to everything. A standard definition: performing with an appropriate host response in a specific application.' },
      { say: 'Two words matter: appropriate and specific. A fine bone screw may be a dangerous heart valve. Safety belongs to the use, not only the material.' },
      {
        check: {
          ask: 'A polymer passes every test as a short-term catheter in a vein. May a company use it as a permanent heart valve leaflet without more testing?',
          replies: ['Yes, since the test passed once', 'No, because biocompatibility depends on the specific use', 'Yes, if it is also cheap', 'No, because polymers are never allowed'],
          right: 1,
          why: 'A heart valve sits in flowing blood for decades and flexes billions of times. A catheter does not. Biocompatibility is judged for the specific use and how long it lasts.',
        },
      },
      { say: 'What happens when a device goes in? In seconds, blood proteins stick to its surface. Then cells arrive. The whole story is the foreign body response.' },
      {
        say: 'The body walks through the same stages each time. At best it ends calmly, with a thin scar around the device. At worst, the inflammation never calms.',
        board: {
          title: 'The foreign body response',
          lines: [
            'Seconds: proteins stick to the surface',
            'Hours to days: white blood cells arrive (inflammation)',
            'Days to weeks: macrophages try to eat it, and fuse',
            'Weeks: a fibrous capsule of scar walls it off',
            'Good device: thin capsule, no ongoing inflammation',
          ],
        },
      },
      {
        say: 'We sort materials by how they behave. Inert ones cause little reaction. Bioactive ones bond with tissue. Biodegradable ones are made to dissolve.',
        board: {
          title: 'Three behaviors',
          lines: [
            'Bioinert: little reaction (titanium, alumina)',
            'Bioactive: bonds to tissue (hydroxyapatite coating)',
            'Biodegradable: dissolves on purpose (absorbable sutures)',
            'The goal depends on the job, not one is best',
          ],
        },
      },
      {
        lab: {
          title: 'The cell dish test',
          at: 0,
          intro: 'Come to the demonstration table. Dishes of living cells sit under the microscope. We test materials by putting them next to the cells.',
          steps: [
            {
              do: 'Look at a healthy dish',
              see: 'Through the eyepiece the cells are flat and spread out, like a thin carpet, with a few dividing. This is what healthy looks like.',
            },
            {
              do: 'Place a titanium disc in a dish and wait a day',
              see: 'A day later, the cells grow right up to the edge of the disc. They look the same as in the untouched dish.',
            },
            {
              do: 'Place a piece of plastic known to be toxic in another',
              see: 'This is the positive control. In a day, the cells near it are round and shrunken, many floating loose, with a clear ring around the piece.',
            },
            {
              do: 'Judge the material',
              ask: 'Cells grew to the edge of the titanium disc but died around the control. What does the titanium result tell you?',
              replies: ['It is not toxic to cells in this test', 'It will be safe in every patient', 'It must be bioactive'],
              right: 0,
              why: 'It passed this one test: no sign it leaks anything that kills cells. That is one test only. A material is cleared by a whole set of tests, including time in a living body.',
            },
          ],
          record: 'In your own words: why do labs test with a known toxic control as well as the new material?',
          after: 'The control shows the test can detect harm. Without it, a clean dish might only mean the test was blind.',
        },
      },
      {
        say: 'Cell tests come first, cheap and fast. The full set of tests is laid out in an international standard, ISO 10993, which regulators rely on.',
        board: {
          title: 'ISO 10993 tests, by what the device touches',
          lines: [
            'Cytotoxicity: does it kill cells?',
            'Sensitization and irritation: allergy, rash',
            'Systemic toxicity: does it leak into the body?',
            'Implantation, hemocompatibility (blood), genotoxicity',
            'More tests for longer contact (over 30 days = permanent)',
          ],
        },
      },
      { say: 'Tests scale with exposure. A bandage touches skin for a day. A hip stays for good, touching bone and blood past 30 days, so it gets the longest list.' },
      {
        check: {
          ask: 'Which device needs the most extensive biocompatibility testing?',
          replies: ['A paper-based adhesive bandage worn for one day', 'A disposable thermometer cover', 'A pacemaker lead in the heart for years', 'A reusable blood pressure cuff'],
          right: 2,
          why: 'A lead sits in the heart and blood for years, so the tests cover long-term implantation and blood contact. Skin contact for a day needs far fewer.',
        },
      },
      {
        say: 'One more factor: the device must survive sterilization. Steam, ethylene oxide gas and gamma radiation each harm some plastics or coatings.',
      },
      {
        explain: {
          ask: 'In your own words: why do we say biocompatibility depends on the specific use of a material, not only on the material?',
          look: ['use', 'application', 'location', 'time', 'blood', 'host response'],
          model: 'The same material meets different conditions in different places: blood or bone, a day or decades, moving or still. A material that causes no harm in one use may cause clotting, wear or inflammation in another.',
        },
      },
      { pause: PAUSE },
      { say: 'Safe in the body means the right response, in a specific job, shown by tests. Next lesson: the materials engineers actually pick for those jobs.' },
    ],
    recap: [
      'Biocompatibility is an appropriate host response in a specific application. It belongs to the use, not only the material.',
      'The foreign body response runs from proteins sticking (seconds) to inflammation to a scar capsule (weeks).',
      'Materials can be inert, bioactive or biodegradable, depending on what the job needs.',
      'ISO 10993 sets tests by what the device touches and for how long: cytotoxicity, sensitization, systemic toxicity and more.',
    ],
    words: [
      { term: 'biocompatibility', means: 'the ability of a material to perform with an appropriate host response in a specific use' },
      { term: 'foreign body response', means: 'the body’s steps in reacting to an implant: proteins, inflammation, scar capsule' },
      { term: 'bioinert', means: 'causing little reaction in the body, such as titanium' },
      { term: 'bioactive', means: 'bonding with tissue, such as a hydroxyapatite coating on bone' },
      { term: 'biodegradable', means: 'designed to dissolve in the body over time' },
      { term: 'cytotoxicity', means: 'the ability to kill or damage cells' },
      { term: 'ISO 10993', means: 'the international standard for biological evaluation of medical devices' },
    ],
    homework: {
      deed: 'Look up the materials in a real implant',
      how: 'Pick one implant, such as a knee replacement, a dental implant or a pacemaker. Use a manufacturer’s patient information page or the FDA’s device pages to list the materials it names. For each one, write a sentence about why it might have been chosen for that use.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bme303-2',
    title: 'Metals, ceramics and polymers in implants',
    minutes: 13,
    goals: [
      'Match a material class to a device and say why',
      'Compare stiffness values of bone, metals and polymers',
      'Calculate how a stiff implant shields bone from load',
    ],
    steps: [
      {
        say: 'Three families of materials fill almost every implant: metals, ceramics and polymers. Each is good at something. Today: which job suits which.',
        board: {
          title: 'BME 303 · Lesson 2: Metals, ceramics, polymers',
          lines: [
            'Metals: strong and tough, load-bearing parts',
            'Ceramics: hard and inert, wear surfaces',
            'Polymers: soft and varied, cushions and tubes',
            'Stiffness matters, and so does a match with bone',
          ],
        },
      },
      { say: 'Start with metals. Three are common: titanium alloy, cobalt–chromium and stainless steel. Each grows a thin oxide skin that resists corrosion.' },
      {
        say: 'Titanium alloy is strong for its weight, and bone grows onto it. Cobalt–chromium is very hard. Surgical stainless steel is tough and cheaper.',
        board: {
          title: 'Metals in implants',
          lines: [
            'Titanium alloy (Ti-6Al-4V): E ≈ 110 GPa. Stems, screws, plates',
            'Cobalt–chromium: E ≈ 210 GPa. Hard. Femoral heads, knee parts',
            'Stainless steel 316L: E ≈ 190 GPa. Plates, pins, temporary',
            'Cortical bone for comparison: E ≈ 17 GPa',
          ],
        },
      },
      { say: 'So a screw in the thigh bone is often titanium: strong, light, corrosion resistant, and bone grows onto it. Stainless suits parts that may come out.' },
      {
        check: {
          ask: 'An implant needs a very hard, wear-resistant ball that will rub on a plastic cup for decades. Which metal fits best?',
          replies: ['Cobalt–chromium', 'Pure aluminum foil', 'Soft stainless wire', 'Lead'],
          right: 0,
          why: 'Cobalt–chromium alloys are very hard and take a mirror polish, which cuts friction and wear. The others are too soft or unsafe in the body.',
        },
      },
      {
        say: 'Ceramics are very hard and chemically inert, so they do not corrode. Alumina and zirconia make hip balls and cups. The trade-off: brittle, they crack.',
        board: {
          title: 'Ceramics in implants',
          lines: [
            'Alumina, zirconia: hip heads and liners',
            'Hard, smooth, almost no corrosion, low wear',
            'Brittle: a chip or crack can break one',
            'Hydroxyapatite: bone mineral, a coating that bone bonds to',
          ],
        },
      },
      {
        say: 'Polymers come in a huge range. A hip’s cup liner is UHMWPE, a tough, slippery plastic. Bone cement is PMMA. Silicone is soft; a Dacron graft is woven.',
        board: {
          title: 'Polymers in implants',
          lines: [
            'UHMWPE: low friction, tough. Cup liners, knee inserts',
            'PMMA: bone cement, fills the gap and grips',
            'PEEK: rigid plastic with E ≈ 3-4 GPa. Spinal cages',
            'Silicone, polyurethane: soft. Catheters, lead coatings',
            'Polyester (Dacron), ePTFE: vascular grafts',
          ],
        },
      },
      {
        check: {
          ask: 'A surgeon wants a spinal spacer that is stiff enough to hold but closer to bone’s stiffness than metal. Which material is a good choice?',
          replies: ['PEEK, a rigid polymer', 'Cobalt–chromium', 'Alumina ceramic', 'Silicone rubber'],
          right: 0,
          why: 'PEEK is rigid yet far less stiff than metal, about 3 to 4 GPa against 110 or more. Silicone is too soft to hold the load, and the others are much stiffer than bone.',
        },
      },
      { say: 'A device is chosen for a job. A bearing wants hard and smooth, a stem wants strong, a cushion wants tough and soft, a graft wants flexible.' },
      { say: 'A surprise: a stiffer implant is not always better. When metal and bone share a load, the stiffer one carries more of it, and the bone gets less.' },
      { say: 'Bone follows Wolff’s law: it thins when unloaded. If a stiff stem takes most of the load, bone around it can lose density. That is stress shielding.' },
      { say: 'You can put a number on it. Stiffness is the modulus, E, in gigapascals. A bigger E means less stretch under the same stress.' },
      {
        say: 'Think of the bone and the stem side by side, stretched by the same amount. Each takes a load in proportion to its stiffness times its area.',
        board: {
          title: 'Load sharing (equal strain)',
          lines: [
            'Same strain in both: ε is the same',
            'Force in each: F = E × A × ε',
            'Share of bone = (E_b A_b) ÷ (E_b A_b + E_s A_s)',
            'Stiffer implant → bone carries less → stress shielding',
          ],
        },
      },
      {
        solve: {
          title: 'How much load does the bone carry?',
          prompt: 'A titanium stem (E = 110 GPa, area 1.0 cm²) sits beside bone (E = 17 GPa, area 3.0 cm²), and both are strained equally. What percent of the load does the bone carry? Use `share = E_b A_b ÷ (E_b A_b + E_s A_s)`.',
          answer: 31.7,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Bone: 17 × 3.0 = 51. Stem: 110 × 1.0 = 110.',
            'Bone share = 51 ÷ (51 + 110).',
          ],
          solution: 'E_b A_b = 17 × 3.0 = 51. E_s A_s = 110 × 1.0 = 110. Bone share = 51 ÷ (51 + 110) = 51 ÷ 161 = 0.317, so about 31.7% of the load. The stem carries the other 68%.',
          after: 'Bone has three times the area but carries under a third of the load. Designers fight this with less stiff alloys, hollow stems and surface designs.',
        },
      },
      {
        check: {
          ask: 'A stem is switched from titanium (110 GPa) to cobalt–chromium (210 GPa) of the same size. What happens to stress shielding?',
          replies: ['It gets worse; the bone carries a smaller share', 'It disappears completely', 'It gets better because the metal is harder', 'It stays the same, because the area is the same'],
          right: 0,
          why: 'A stiffer stem takes a larger share of the load, so the bone around it is loaded less and can thin. Hardness is not the same as stiffness, but cobalt–chromium is stiffer too.',
        },
      },
      {
        note: {
          prompt: 'Make a three-column table: a material, a device that uses it, and one reason it fits.',
          example: 'Titanium alloy: hip stem: strong, light, bone grows on it. UHMWPE: cup liner: low friction and tough. Alumina: femoral head: hard and wears very little.',
        },
      },
      { pause: PAUSE },
      { say: 'Choosing a material is a trade: strength, stiffness, wear, corrosion and response. Next we look at three devices that put these choices to work.' },
    ],
    recap: [
      'Metals carry load: titanium alloy for stems and screws, cobalt–chromium for hard bearing parts, stainless steel for plates and pins.',
      'Ceramics (alumina, zirconia) are hard, inert and brittle. Polymers range from tough UHMWPE liners to soft silicone and rigid PEEK.',
      'Stiffness numbers: cortical bone about 17 GPa, titanium about 110, cobalt–chromium about 210, PEEK about 3 to 4.',
      'A stiff stem shields bone from load; by Wolff’s law the bone can thin. Bone’s share = E_b A_b ÷ (E_b A_b + E_s A_s).',
    ],
    words: [
      { term: 'titanium alloy', means: 'a strong, light, corrosion-resistant metal that bone grows onto; used for stems and screws' },
      { term: 'cobalt–chromium', means: 'a very hard, wear-resistant alloy used for joint bearing surfaces' },
      { term: 'UHMWPE', means: 'ultra-high-molecular-weight polyethylene: a tough, low-friction plastic used in joint liners' },
      { term: 'PMMA', means: 'polymethyl methacrylate: bone cement' },
      { term: 'PEEK', means: 'a rigid polymer with stiffness closer to bone, used for spinal cages' },
      { term: 'hydroxyapatite', means: 'the calcium phosphate mineral of bone; a coating that bone bonds with' },
      { term: 'stress shielding', means: 'loss of bone near a stiff implant because the implant carries the load' },
    ],
    homework: {
      deed: 'Make a materials chart for five implants',
      how: 'Choose five implants: for example a hip, a knee, a dental implant, a bone plate and a heart-valve ring. For each, search for its materials and fill in a table: part, material, one property that explains the choice. Check each stiffness value you cite against a reliable source, such as a textbook or university page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bme303-3',
    title: 'Stents, pacemakers and heart valves',
    minutes: 13,
    goals: [
      'Explain how a stent opens a blocked artery and why narrowing matters so much',
      'Describe how a pacemaker senses and paces',
      'Compare mechanical and tissue heart valves',
    ],
    steps: [
      {
        say: 'Three devices keep millions of hearts going: stents for pipes, pacemakers for rhythm, valves for one-way flow. Each is a materials story.',
        board: {
          title: 'BME 303 · Lesson 3: Stents, pacemakers, valves',
          lines: [
            'Stent: a mesh tube that props an artery open',
            'Pacemaker: senses the heart, steps in when needed',
            'Heart valve: a one-way door in flowing blood',
            'Blood contact adds a new challenge: clotting',
          ],
        },
      },
      { say: 'A coronary artery feeds the heart muscle. Fatty plaque can narrow it, and then a clot can block it. That causes a heart attack.' },
      {
        say: 'In angioplasty, a catheter threads to the blockage. A tiny balloon inflates and squashes the plaque outward. A stent is left behind to hold it open.',
        board: {
          title: 'Stent: how it works',
          lines: [
            'Catheter carries a collapsed mesh tube to the blockage',
            'Balloon inflates, stent expands against the wall',
            'Stent stays; the balloon is withdrawn',
            'Struts about a tenth of a millimeter thick',
          ],
        },
      },
      { say: 'Why does width matter so much? In an ideal tube, flow goes as the fourth power of the radius. Halve the radius and flow falls to a sixteenth.' },
      {
        check: {
          ask: 'A tube’s flow depends on radius to the fourth power. A vessel’s radius shrinks to half. At the same pressure, flow becomes…',
          replies: ['Half', 'A quarter', 'An eighth', 'A sixteenth'],
          right: 3,
          why: '(1/2)⁴ = 1/16. A modest narrowing in width is a huge loss of flow in an ideal tube. Real arteries compensate for a while, but this is why a narrowing matters so much.',
        },
      },
      {
        say: 'Stents are made of thin metal: stainless steel or cobalt–chromium for the balloon type, and nitinol for the type that springs open by itself.',
        board: {
          title: 'Stent materials and types',
          lines: [
            'Balloon-expandable: stainless steel, cobalt–chromium',
            'Self-expanding: nitinol (nickel–titanium), springs open',
            'Bare metal: scar tissue can regrow inside it',
            'Drug-eluting: a coating releases a drug to slow that scar',
          ],
        },
      },
      { say: 'The artery dislikes being stretched and touched by metal, and scar can grow back through the mesh. A drug-eluting stent releases medicine against it.' },
      {
        solve: {
          title: 'Flow through a narrowed vessel',
          prompt: 'An artery narrows from a diameter of 3.0 mm to 2.0 mm. At the same pressure drop, what percent of the original flow remains? Flow depends on `radius⁴`.',
          answer: 19.75,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Flow depends on radius to the fourth power, so find the ratio of the new radius to the old and raise it to the fourth power.',
            '(2.0 ÷ 3.0)⁴ = (0.667)⁴.',
          ],
          solution: 'Ratio of radii = 2.0 ÷ 3.0 = 0.667. Flow scales as the fourth power: 0.667⁴ ≈ 0.1975, so about 19.75% of the flow remains.',
          after: 'A one-third narrowing leaves a fifth of the flow. That is the power of the fourth power.',
        },
      },
      { say: 'Now the pacemaker. Some hearts beat too slowly because their natural pacemaker fails or the signal is blocked. A pacemaker supplies the missing beats.' },
      {
        say: 'It has two parts. The pulse generator, a battery and a small computer in a titanium case, sits under the skin. Insulated leads run to the heart.',
        board: {
          title: 'The pacemaker',
          lines: [
            'Pulse generator: battery + circuit, titanium case',
            'Leads: insulated wires, tip electrode in the heart wall',
            'Sensing: it listens to the heart’s own signal',
            'Pacing: if no beat arrives in time, it sends a pulse',
          ],
        },
      },
      {
        lab: {
          title: 'A pacemaker on the ECG',
          at: 1,
          intro: 'Come to the signal bench. Marisol has a simulated heart and pacemaker on the ECG slate. We change the heart’s own rate and watch the pacemaker decide.',
          steps: [
            {
              do: 'Set the pacemaker’s lower rate to 60. The heart beats at 72.',
              see: 'The trace shows regular narrow beats at 72. There are no pacing spikes. The pacemaker hears every beat and does nothing.',
            },
            {
              do: 'Slow the simulated heart to 45',
              see: 'After a pause, a thin vertical spike appears, followed at once by a wide beat. These continue at 60 a minute, even though the heart’s own rate is 45.',
            },
            {
              do: 'Explain the silence',
              ask: 'Why was the pacemaker silent when the heart ran at 72?',
              replies: ['It senses the heart’s own beats and holds off while they come in time', 'It was turned off', 'Its battery was empty'],
              right: 0,
              why: 'A demand pacemaker listens first. As long as the heart beats at or above the set rate, it stays quiet and saves battery. It steps in only when a beat is late.',
            },
            {
              do: 'Look at a paced beat closely',
              ask: 'The paced beats are wide, not narrow. Why is that?',
              replies: ['The signal starts at the lead tip in muscle and spreads slowly cell to cell', 'The pacemaker adds noise', 'The paper moves slower'],
              right: 0,
              why: 'A paced beat starts at the lead’s tip and creeps through ordinary muscle, not along the heart’s fast wiring. That slow spread draws a wide QRS.',
            },
          ],
          record: 'In your own words: how does a demand pacemaker decide when to send a pulse?',
          after: 'It listens, waits for a beat, and acts only when one is missing. Simple logic, and it saves the battery.',
        },
      },
      {
        say: 'Battery life is a design limit. A pacemaker draws only microamps. Battery capacity divided by the average current gives its life in hours.',
        board: {
          title: 'Battery life',
          lines: [
            'life (hours) = capacity (Ah) ÷ current (A)',
            'Example: 1.2 Ah ÷ 0.000020 A = 60,000 hours',
            '60,000 h ÷ 8,766 h per year ≈ 6.8 years',
            'Many real devices last ten years or more',
          ],
        },
      },
      {
        check: {
          ask: 'A pacemaker battery stores 1.0 Ah and the average drain is 20 µA (0.000020 A). About how long will it last?',
          replies: ['About 5.7 years', 'About 57 days', 'About 0.57 years', 'About 570 years'],
          right: 0,
          why: '1.0 ÷ 0.000020 = 50,000 hours, or about 5.7 years. Lower the drain, or raise the capacity, and the life grows in proportion.',
        },
      },
      {
        say: 'The third device is the heart valve. A damaged valve leaks or will not open. Replacements are mechanical, with carbon leaflets, or tissue.',
        board: {
          title: 'Heart valves: mechanical vs tissue',
          lines: [
            'Mechanical: carbon leaflets in a metal ring. Lasts decades',
            'Needs lifelong blood thinners (warfarin) against clots',
            'Tissue (cow or pig): usually no long-term blood thinner',
            'Tissue valves wear out in about 10 to 15 years',
          ],
        },
      },
      { say: 'Neither is perfect. A younger patient may accept a mechanical valve and a daily blood thinner. An older one often picks tissue.' },
      {
        explain: {
          ask: 'In your own words: why does a mechanical heart valve need blood thinners but a tissue valve usually does not?',
          look: ['clot', 'blood', 'surface', 'carbon', 'tissue', 'thinner'],
          model: 'Blood clots on foreign surfaces and in turbulence. A hard mechanical valve triggers clotting, so the patient takes blood thinners for life. Tissue valves let blood flow through more like a natural valve, with less clotting, so they usually need none long term, but they wear out sooner.',
        },
      },
      { pause: PAUSE },
      { say: 'Three devices, one lesson: the material, the shape and the blood meet in the same place. Next, how all of it ages, wears and corrodes over the years.' },
    ],
    recap: [
      'A stent is a mesh tube that props an artery open. Flow goes as radius⁴, so halving the radius leaves one sixteenth of the flow.',
      'Stents are stainless steel, cobalt–chromium (balloon) or nitinol (self-expanding); drug-eluting coatings slow scar tissue.',
      'A demand pacemaker senses each beat and sends a pulse only when one is late. Battery life = capacity ÷ current.',
      'Mechanical valves last decades but need lifelong blood thinners. Tissue valves usually do not, but wear out in about 10 to 15 years.',
    ],
    words: [
      { term: 'stent', means: 'a small mesh tube placed in an artery to hold it open' },
      { term: 'angioplasty', means: 'opening a narrowed artery with a balloon on a catheter' },
      { term: 'nitinol', means: 'a nickel–titanium alloy that springs back to shape; used for self-expanding stents' },
      { term: 'drug-eluting', means: 'a coating that slowly releases a drug to slow scar growth' },
      { term: 'pulse generator', means: 'the battery and circuit of a pacemaker, in its titanium case' },
      { term: 'lead', means: 'the insulated wire that carries a pacemaker’s pulses to the heart and signals back' },
      { term: 'bioprosthetic valve', means: 'a replacement heart valve made from animal tissue' },
    ],
    homework: {
      deed: 'Compare two heart valve choices in a short note',
      how: 'Search a hospital or heart association patient page for “mechanical versus tissue heart valve”. Write half a page for a made-up patient aged 45 and another aged 75, saying which valve you would expect to be suggested and why. Remember that real choices are made with a cardiologist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bme303-4',
    title: 'Wear, corrosion and the body’s response',
    minutes: 13,
    goals: [
      'Explain how wear debris can loosen a joint',
      'Say how a passive film protects a metal and how it fails',
      'Estimate how long a bearing lasts from its wear rate',
    ],
    steps: [
      {
        say: 'Making an implant is the easy half. Keeping it working for decades in warm salt water, under load, is the hard half. Today: wear, corrosion, response.',
        board: {
          title: 'BME 303 · Lesson 4: Wear, corrosion, response',
          lines: [
            'Wear: surfaces rubbing shed debris',
            'Corrosion: metal reacting with body fluid',
            'The body reacts to debris and ions',
            'Infection: the other great risk',
          ],
        },
      },
      { say: 'Take a hip. Every step, a ball rolls and slides in a socket. Even polished surfaces wear a little, and over millions of steps a little becomes a lot.' },
      {
        say: 'Wear comes in kinds. Adhesive: surfaces stick and tear. Abrasive: a hard surface scratches a soft one. Third-body: a loose particle grinds between.',
        board: {
          title: 'Kinds of wear',
          lines: [
            'Adhesive: surfaces stick, bits tear off',
            'Abrasive: a harder surface scratches a softer one',
            'Third-body: a loose particle grinds between',
            'Fatigue wear: repeated stress flakes material',
          ],
        },
      },
      {
        say: 'The classic hip bearing is a metal or ceramic ball in a polyethylene cup. The plastic wears. Cross-linking the plastic cuts that wear a great deal.',
        board: {
          title: 'Hip bearing pairs',
          lines: [
            'Metal on polyethylene: the classic; plastic wears',
            'Highly cross-linked polyethylene: far lower wear',
            'Ceramic on ceramic: very low wear; rare fracture, squeak',
            'Metal on metal: low wear volume but metal ions released',
          ],
        },
      },
      { say: 'Metal-on-metal hips wear slowly but shed metal ions and tiny debris. Some designs hurt tissue, and a popular large-head design was recalled in 2010.' },
      {
        check: {
          ask: 'Which choice is the best way to cut the wear of a polyethylene hip cup?',
          replies: ['Use a rougher ball', 'Use a highly cross-linked polyethylene against a smooth hard ball', 'Make the cup much thinner', 'Use a softer ball'],
          right: 1,
          why: 'Cross-linking toughens the plastic against wear, and a smooth hard ball does not scratch it. A rough ball or thin cup would raise wear.',
        },
      },
      { say: 'Why does wear matter? Not just because the cup gets thin. The worn-off bits are particles, and the body’s immune cells try to eat them.' },
      {
        say: 'Macrophages swallow the debris but cannot digest it. They release signals that wake bone-dissolving cells. Bone melts away and the implant loosens.',
        board: {
          title: 'From wear to loosening',
          lines: [
            'Wear → tiny particles of plastic or metal',
            'Macrophages engulf them, release inflammatory signals',
            'Signals activate osteoclasts (bone-dissolving cells)',
            'Bone is lost (osteolysis) → implant loosens → revision',
          ],
        },
      },
      { say: 'Now corrosion. Body fluid is warm, with chloride and dissolved oxygen, and metals keep trying to react. The ones we use survive thanks to a thin film.' },
      {
        say: 'Each of these metals grows an oxide skin a few nanometers thick. It is passive: it blocks further attack, and re-forms if scraped, given oxygen.',
        board: {
          title: 'Passive films',
          lines: [
            'Titanium: a thin TiO₂ skin',
            'Stainless steel, CoCr: a chromium oxide skin',
            'The film blocks the attack and re-forms if scratched',
            'Needs oxygen to re-form. Tight crevices have little',
          ],
        },
      },
      {
        lab: {
          title: 'Coupons in warm salt water',
          at: 0,
          intro: 'Come to the demonstration table. Small metal coupons sit in jars of warm saline, kept at body temperature, with a week-by-week log beside them.',
          steps: [
            {
              do: 'Check the plain steel nail after one week',
              see: 'The ordinary steel nail has turned orange-brown and the water is cloudy with rust. It has no protective film, so it corrodes freely.',
            },
            {
              do: 'Look at the titanium and stainless coupons',
              see: 'Both are bright and look unchanged. The water in their jars is clear.',
            },
            {
              do: 'Explain what protects them',
              ask: 'Why do the titanium and stainless coupons stay bright in the same salt water?',
              replies: ['A thin oxide film forms that blocks further attack', 'They are made of a plastic coating', 'Salt water does not touch metal'],
              right: 0,
              why: 'Both metals form a very thin oxide skin at once. It is passive: it seals the metal from the fluid. The plain nail has no such film, so it rusts.',
            },
            {
              do: 'Open the jar with the stainless coupon clamped tight',
              see: 'After months, under the clamp where fluid is stuck and starved of oxygen, the stainless coupon shows dark pits. The free surface is still bright. The titanium under its clamp is clean.',
            },
            {
              do: 'Decide what the pits show',
              ask: 'Why did pits form only under the clamp?',
              replies: ['Oxygen could not reach it, so the film could not re-form', 'The clamp was made of a different metal', 'The clamp heated the water'],
              right: 0,
              why: 'This is crevice corrosion. In a tight gap the film breaks down and cannot heal without oxygen. In implants it threatens modular joints, where a ball sits on a taper.',
            },
          ],
          record: 'In your own words: write why a metal is safe when polished and open but may corrode in a tight gap.',
          after: 'That is why designers avoid crevices and why a modular junction in a hip is checked so carefully.',
        },
      },
      { say: 'Two more traps. Galvanic corrosion: two different metals touch in fluid, and one eats the other. Fretting: tiny rubbing keeps scraping the film away.' },
      {
        solve: {
          title: 'How long will the liner last?',
          prompt: 'A conventional polyethylene hip liner is 8.0 mm thick and wears 0.10 mm each year. If we say it needs replacing when 3.0 mm is worn away, after how many years is that?',
          answer: 30,
          unit: 'years',
          hints: [
            'Years = thickness worn ÷ wear per year.',
            '3.0 mm ÷ 0.10 mm per year = ?',
          ],
          solution: 'Years = 3.0 mm ÷ 0.10 mm/year = 30 years. Highly cross-linked liners wear much slower, so the same limit would take far longer.',
          after: 'Real wear is never perfectly steady, and a rate above about 0.1 mm a year is where bone loss grows more likely. Still, rates drive the design.',
        },
      },
      { say: 'One last risk, the one surgeons fear most: infection. Bacteria can coat an implant with a slime layer, a biofilm, that antibiotics barely reach.' },
      {
        check: {
          ask: 'A knee implant is infected, and the infection returns after antibiotics. Which explanation fits best?',
          replies: ['The implant is too heavy', 'Bacteria in a biofilm on the implant surface shield themselves from antibiotics', 'The antibiotics corroded the metal', 'The body has no immune cells there'],
          right: 1,
          why: 'Biofilm is a layer of bacteria and slime on the foreign surface. It resists both antibiotics and immune cells, which is why an infected implant often has to be replaced.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can tiny particles from a worn hip bearing end up loosening the implant?',
          look: ['particles', 'macrophages', 'inflammation', 'osteoclasts', 'bone loss', 'loosen'],
          model: 'Wear shed tiny particles. Macrophages try to eat them and release inflammatory signals. Those signals activate bone-dissolving cells, so bone around the implant is lost and the implant loosens.',
        },
      },
      { pause: PAUSE },
      { say: 'The whole picture: choose well, expect wear, guard against corrosion, respect the body’s reaction. Now you can read a device like an engineer.' },
    ],
    recap: [
      'Surfaces wear by adhesive, abrasive, third-body and fatigue wear. Highly cross-linked polyethylene wears far less than the older kind.',
      'Wear particles are eaten by macrophages, which signal bone-dissolving cells. Bone loss (osteolysis) loosens the implant.',
      'Titanium, stainless steel and cobalt–chromium resist corrosion by passive oxide films, which can fail in tight crevices and under fretting.',
      'Biofilm infection is the other great risk. Life estimate = thickness allowed to wear ÷ wear rate.',
    ],
    words: [
      { term: 'wear', means: 'gradual loss of material from surfaces that rub against each other' },
      { term: 'osteolysis', means: 'loss of bone around an implant, driven by the body’s reaction to wear particles' },
      { term: 'passive film', means: 'a thin oxide skin that protects a metal from corrosion' },
      { term: 'crevice corrosion', means: 'corrosion in a tight gap where oxygen is scarce and the film cannot re-form' },
      { term: 'galvanic corrosion', means: 'corrosion of one metal when it touches a different metal in fluid' },
      { term: 'fretting', means: 'tiny repeated rubbing between two surfaces that wears away protective films' },
      { term: 'biofilm', means: 'a slimy layer of bacteria on a surface that resists antibiotics' },
    ],
    homework: {
      deed: 'Run a rust test in your kitchen and explain it',
      how: 'Put three clean items in separate jars of salty water: a plain steel nail or screw, a stainless steel spoon, and an aluminum or copper item. Check them each day for a week and write what you see. Explain each result in a sentence using the ideas of a protective film. Do not mix the metals touching in one jar unless you want to see galvanic corrosion.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A material passes cytotoxicity tests and works well as a bone screw. Why is that not enough to approve it as a heart valve?',
    replies: ['Biocompatibility depends on the specific use, such as blood contact and flexing', 'Cytotoxicity tests are never trusted', 'Valves must be made of metal', 'Bone screws are tested more strictly than valves'],
    right: 0,
    why: 'Blood contact, constant flexing and decades of use raise different questions than a screw in bone. The material must be judged for the specific use.',
  },
  {
    ask: 'In which order does the body respond to an implant?',
    replies: ['Scar capsule, then inflammation, then proteins', 'Inflammation, then proteins, then scar capsule', 'Proteins stick, inflammation, then a scar capsule', 'Proteins and scar capsule at once, no inflammation'],
    right: 2,
    why: 'Proteins coat the surface in seconds, immune cells and inflammation follow over hours to days, and a fibrous scar capsule forms over weeks.',
  },
  {
    ask: 'Cortical bone has E ≈ 17 GPa and a titanium stem has E ≈ 110 GPa. What follows if they share a load?',
    replies: ['Bone carries more than the stem', 'They carry equal loads', 'The stem carries none of it', 'The stem carries more, so bone can be shielded and thin'],
    right: 3,
    why: 'With equal strain the stiffer part takes the larger share. Bone that is under-loaded thins by Wolff’s law: stress shielding.',
  },
  {
    ask: 'Which material is the best choice for a hip’s femoral head, hard enough to rub on a plastic cup for decades?',
    replies: ['Silicone rubber', 'Polyethylene', 'Pure titanium foam', 'Cobalt–chromium or alumina ceramic'],
    right: 3,
    why: 'Femoral heads must be hard and take a polish. Cobalt–chromium and alumina both do. Silicone and polyethylene are too soft for a bearing ball.',
  },
  {
    ask: 'A vessel narrows to 80% of its original radius. At the same pressure, flow falls to about what percent? (flow ∝ radius⁴)',
    replies: ['41%', '64%', '80%', '20%'],
    right: 0,
    why: '0.80⁴ = 0.4096, so about 41%. A 20% narrowing in radius costs almost 60% of the flow.',
  },
  {
    ask: 'A patient’s heart beats at 40 a minute and his pacemaker’s lower rate is 60. What do you expect on the ECG?',
    replies: ['No pacing spikes at all', 'A pacing spike before each wide beat, at 60 a minute', 'Only narrow beats at 40', 'Pacing spikes at 40 a minute'],
    right: 1,
    why: 'The demand pacemaker senses the late beats and steps in to keep the rate at 60. Paced beats start at the lead tip and appear wide, after a thin spike.',
  },
  {
    ask: 'A pacemaker battery has 1.5 Ah and the device draws 25 µA on average. About how long will it last?',
    replies: ['About 0.7 years', 'About 7 years', 'About 2 years', 'About 70 years'],
    right: 1,
    why: '1.5 ÷ 0.000025 = 60,000 hours, which is about 6.8 years.',
  },
  {
    ask: 'A 25-year-old needs a new heart valve and wants to avoid a second operation. Which valve is more likely to suit, and what is the price?',
    replies: ['A tissue valve, with no price at all', 'A mechanical valve, with lifelong blood thinners', 'A mechanical valve, with no price at all', 'A tissue valve, which lasts for life and needs blood thinners'],
    right: 1,
    why: 'A mechanical valve lasts decades but blood clots on it, so a blood thinner is taken for life. A tissue valve avoids that but wears out in roughly 10 to 15 years.',
  },
  {
    ask: 'Years after a hip replacement, X-rays show bone melting away around the cup, and the surgeon finds a lot of polyethylene debris. What is the likely chain?',
    replies: ['Debris activates macrophages, which signal bone-dissolving cells', 'Debris makes the bone grow too much', 'The metal ball dissolved the bone directly', 'Bone melts only from age'],
    right: 0,
    why: 'Macrophages engulf wear debris and release signals that activate osteoclasts, so bone is lost and the implant loosens. This is osteolysis.',
  },
  {
    ask: 'A stainless steel plate stays bright in salt water, but dark pits form under its screw heads, in tight gaps. What explains the pits?',
    replies: ['Steel is a plastic', 'Oxygen is too plentiful there', 'Crevice corrosion: the protective film cannot re-form where oxygen is scarce', 'The salt only attacks gaps'],
    right: 2,
    why: 'In a tight crevice fluid stagnates and oxygen is used up, so the passive oxide film breaks down and cannot heal. Open surfaces stay protected.',
  },
];
