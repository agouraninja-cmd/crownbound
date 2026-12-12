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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'bme303-5',
    title: 'Choosing a material for a job',
    minutes: 12,
    goals: [
      'Turn a device’s job into a list of needs with weights',
      'Score candidate materials in a decision matrix and total them',
      'Check the winner against a safety factor, not just a score',
    ],
    steps: [
      {
        say: 'Unit 1 told you what materials do. Now you choose one, the way a design team does: with a table, a number and a written reason.',
        board: {
          title: 'BME 303 · Lesson 5: Choosing a material',
          lines: [
            'Start from the job, never from a favorite material',
            'List the needs and weight them',
            'Score each candidate and total',
            'Check the winner against the physics',
          ],
        },
      },
      { say: 'Our job today: a bone plate. A surgeon screws it across a broken thigh bone to hold the pieces still while they heal for months.' },
      {
        say: 'Ask what the plate must do. It must carry load without bending, resist corrosion in salt water, stay biocompatible, and not shield the healing bone.',
        board: {
          title: 'Needs of a bone plate',
          lines: [
            'Strength: no bending or breaking under walking load',
            'Corrosion resistance: months to years in salt water',
            'Stiffness: some flex lets the healing bone share the load',
            'Cost: matters most when a plate may come out later',
          ],
        },
      },
      { say: 'Real teams take property numbers from supplier datasheets and standards, such as ASTM F136 for titanium alloy implants, not from memory.' },
      { say: 'Not every need counts equally. Give each a weight from 1 to 5. Then score every material on every need from 1 to 5, and multiply score by weight.' },
      {
        say: 'Here are scores for titanium alloy, 316L stainless steel and cobalt–chromium. Scores are judgments, so trace each one to a datasheet.',
        board: {
          title: 'Decision matrix: scores 1–5 (5 is best)',
          lines: [
            'Need (weight)        Ti    316L   CoCr',
            'Strength (5)          4     3      5',
            'Corrosion (4)         5     3      4',
            'Stiffness near bone (3)  4  3      2',
            'Cost (2)              2     5      2',
          ],
        },
      },
      { say: 'Titanium: 5×4 + 4×5 + 3×4 + 2×2 = 56. Stainless: 15 + 12 + 9 + 10 = 46. Cobalt–chromium: 25 + 16 + 6 + 4 = 51. Titanium leads.' },
      {
        check: {
          ask: 'Three materials score 56, 54 and 20. What is the best next move?',
          replies: ['Pick the 56 and stop, since it is highest', 'Look closely at the top two, since scores are judgments', 'Average all three scores', 'Pick the cheapest of the three'],
          right: 1,
          why: 'A two-point gap is inside the noise of the scoring. Show the weights, test the close pair against the real use, and drop only the clear loser.',
        },
      },
      { say: 'The commonest mistake is choosing on a single number, such as strongest. A very strong alloy can still shield the bone or pit in a gap.' },
      {
        solve: {
          title: 'Change the weights',
          prompt: 'The team raises the stiffness weight to 5 and cuts the cost weight to 1. Weights are now strength 5, corrosion 4, stiffness 5, cost 1. Cobalt–chromium scores 5, 4, 2, 2 in that order. What is its new total?',
          answer: 53,
          hints: [
            'Multiply each score by its weight: 5×5, 4×4, 2×5, 2×1.',
            '25 + 16 + 10 + 2.',
          ],
          solution: 'Strength 5×5 = 25. Corrosion 4×4 = 16. Stiffness 2×5 = 10. Cost 2×1 = 2. Total = 25 + 16 + 10 + 2 = 53.',
          after: 'Titanium would now total 62. Changing the weights moved the totals, so always show the weights beside the answer.',
        },
      },
      {
        say: 'Second step: test the winner against the physics. The safety factor is yield strength divided by the stress the part will really see.',
        board: {
          title: 'Safety factor',
          lines: [
            'Safety factor = yield strength ÷ working stress',
            'A factor of 1 means right at the edge of yielding',
            'A factor of 4 means stress is a quarter of yield',
            'Yield is only one limit; fatigue comes next lesson',
          ],
        },
      },
      {
        check: {
          ask: 'A part sees 200 MPa in service. Its alloy yields at 800 MPa. What is the safety factor?',
          replies: ['0.25', '1,000', '600', '4'],
          right: 3,
          why: 'Safety factor = 800 ÷ 200 = 4. A factor of 1 would mean the part is right at the edge of yielding.',
        },
      },
      {
        solve: {
          title: 'Safety factor of the plate',
          prompt: 'Worst-case stress in the titanium plate is estimated at 250 MPa. The alloy yields at about 800 MPa. What is the safety factor, to one decimal place?',
          answer: 3.2,
          tolerance: 0.05,
          hints: [
            'Safety factor = yield strength ÷ working stress.',
            '800 ÷ 250.',
          ],
          solution: '800 MPa ÷ 250 MPa = 3.2. Yield is only one limit: the plate must also survive millions of load cycles, the subject of the next lesson.',
        },
      },
      { say: 'Keep a record of every assumption: who scored, which datasheet, which load. Next year someone will ask, and you will not remember.' },
      { say: 'Last step: write the reason. A design review will ask why, and a table of numbers with no sentence beside it will not survive the first question.' },
      {
        note: {
          prompt: 'Write the three-sentence reason you would give a surgeon for choosing titanium over stainless for the plate.',
          example: 'Titanium scored highest on corrosion and on stiffness near bone. Stainless is cheaper but pits in gaps and is stiffer than bone needs. The safety factor is 3.2.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You now choose with a table, then check with a safety factor. Next: why a part with a good safety factor can still break after years of walking.' },
    ],
    recap: [
      'Start from the job: list its needs, weight them from 1 to 5, score each candidate from 1 to 5, multiply and total.',
      'Scores are judgments. A close result needs a closer look, and changing the weights can change the winner.',
      'Safety factor = yield strength ÷ working stress. The winner of a matrix must still pass this check.',
      'Never choose on one number such as strength. Write the reason in plain sentences so a design review can test it.',
    ],
    words: [
      { term: 'decision matrix', means: 'a table that scores each candidate on each need and totals the weighted scores' },
      { term: 'weight', means: 'a number saying how much one need counts compared with the others' },
      { term: 'yield strength', means: 'the stress at which a metal starts to bend permanently' },
      { term: 'safety factor', means: 'yield strength divided by the stress a part really sees' },
      { term: 'datasheet', means: 'a supplier’s page of a material’s measured properties' },
    ],
    homework: {
      deed: 'Score three materials for a bone plate or dental implant in a sheet',
      how: '1. Open Google Sheets, Excel or a sheet of paper.\n2. Pick a device: a bone plate, a dental implant or a hip stem.\n3. List four needs and give each a weight from 1 to 5.\n4. Look up the modulus or yield strength of three candidate materials on a datasheet site and note the numbers.\n5. Score each material, total the columns, then change one weight and see whether the winner changes.\n6. Write three sentences of reason. Save the sheet.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'bme303-6',
    title: 'Loads, stress and fatigue',
    minutes: 14,
    goals: [
      'Turn a body-weight load into a stress in MPa',
      'Explain why a part below its yield stress can still break from fatigue',
      'Read a fatigue test result and plan for millions of cycles',
    ],
    steps: [
      {
        say: 'A hip is loaded about a million times a year. Today you turn a body’s weight into a stress, then ask whether the part lasts.',
        board: {
          title: 'BME 303 · Lesson 6: Loads, stress, fatigue',
          lines: [
            'Force ÷ area = stress',
            'Compare stress with yield strength',
            'Safety factor = yield ÷ stress',
            'Fatigue: many small loads break what one cannot',
          ],
        },
      },
      { say: 'In ordinary walking a hip carries roughly three times body weight, and a knee two to three times. Running and stumbling load them more.' },
      { say: 'Why three times? Muscles around the hip pull as well as body weight pushing. Their pull adds to the load the joint carries.' },
      {
        say: 'Mass is not force. A 75 kilogram person presses down with 75 times 9.8, or 735 newtons. Three times that is a walking load of about 2,200 newtons.',
        board: {
          title: 'From body weight to a load',
          lines: [
            'Weight force = mass × 9.8 m/s²',
            '75 kg → 735 N',
            'Walking load ≈ 3 × 735 = 2,205 N',
            'Units: 1 N per mm² = 1 MPa',
          ],
        },
      },
      {
        say: 'Stress is force spread over area. We pretend a straight titanium pin is pulled in line with no bending. Real stems bend too, and see more.',
        board: {
          title: 'Stress in a pin',
          lines: [
            'stress = force ÷ area',
            'Round pin: area = π × radius²',
            '6 mm pin: radius 3 mm, area 28.3 mm²',
            '2,205 N ÷ 28.3 mm² ≈ 78 MPa',
          ],
        },
      },
      {
        solve: {
          title: 'Stress in a thinner pin',
          prompt: 'A straight titanium pin 5 mm in diameter is pulled with 2,000 N. What is the stress in MPa? Use `stress = F ÷ (π × r²)` and give one decimal place.',
          answer: 101.9,
          tolerance: 0.5,
          unit: 'MPa',
          hints: [
            'Radius is half the diameter: 2.5 mm. Area = π × 2.5².',
            'Area ≈ 19.63 mm². Then 2,000 ÷ 19.63.',
          ],
          solution: 'Area = π × 2.5² = 19.63 mm². Stress = 2,000 N ÷ 19.63 mm² = 101.9 MPa. Against a yield of about 800 MPa that is a safety factor near 7.9.',
          after: 'A safety factor near 8 looks generous. Fatigue is why it is not enough.',
        },
      },
      {
        check: {
          ask: 'A part sees 160 MPa and its alloy yields at 800 MPa. What is the safety factor?',
          replies: ['0.2', '5', '640', '50'],
          right: 1,
          why: '800 ÷ 160 = 5. Divide strength by stress, never the other way round.',
        },
      },
      { say: 'Designers use bigger safety factors when the load is uncertain, the material varies, or a failure would hurt someone. For implants, all three apply.' },
      { say: 'Now fatigue. Bend a paper clip once and it holds. Bend it back and forth a dozen times and it snaps, though no single bend was big enough to break it.' },
      {
        say: 'Each load cycle can start a tiny crack at a flaw. It creeps a little each cycle, until what is left cannot carry the load and the part breaks.',
        board: {
          title: 'Fatigue and the S–N curve',
          lines: [
            'Plot stress against cycles to failure',
            'High stress: breaks in thousands of cycles',
            'Lower stress: lasts far longer',
            'Implant tests often run to 10 million cycles',
            'A part that survives them all is a run-out',
          ],
        },
      },
      {
        lab: {
          title: 'The fatigue rig',
          at: 0,
          intro: 'Come to the demonstration table. A rig flexes coupons of an invented alloy (yield 800 MPa). The numbers show the pattern, not real limits.',
          steps: [
            {
              do: 'Cycle a coupon at 700 MPa',
              see: 'The counter climbs quickly. At about 40,000 cycles the coupon snaps. The break is flat, with a smooth patch at one edge and a rough patch opposite.',
            },
            {
              do: 'Cycle a second coupon at 500 MPa',
              see: 'The counter runs for hours. At about 1.8 million cycles the coupon breaks, far below its yield stress.',
            },
            {
              do: 'Cycle a third coupon at 300 MPa',
              see: 'The counter reaches 10 million cycles and the rig stops. The coupon is intact. This is a run-out.',
            },
            {
              do: 'Scratch a fourth coupon and cycle it at 300 MPa',
              ask: 'The clean coupon survived 300 MPa. What do you expect for the scratched one?',
              replies: ['It survives as well', 'It cracks from the scratch and fails earlier', 'It gets stronger'],
              right: 1,
              why: 'A scratch is a notch, and stress piles up at its tip. A crack starts there. This is why implants are polished and surgeons avoid scratching them.',
            },
            {
              do: 'Read the third result for a designer',
              ask: 'Which stress should a designer plan to stay under for 10 million cycles?',
              replies: ['700 MPa', '500 MPa', 'At or below 300 MPa, with margin'],
              right: 2,
              why: 'Only 300 MPa ran out the full test. Designers stay under the stress that survives the target cycles, with margin for scratches and scatter.',
            },
          ],
          record: 'In your own words: why did the coupon break at a stress well under its yield strength?',
          after: 'That is fatigue. The same rule is behind the way real hip stems are tested for 10 million cycles.',
        },
      },
      { say: 'Real fatigue tests run whole devices in machines. Standards such as ISO 7206 describe how hip stems are loaded and for how many cycles.' },
      { say: 'Fatigue cracks leave a signature. A smooth, banded patch where the crack crept, then a rough patch where the part finally tore through.' },
      {
        solve: {
          title: 'When does the test end?',
          prompt: 'A hip is loaded about 1.2 million cycles a year. How many years of walking does a 10-million-cycle test stand for? Give one decimal place.',
          answer: 8.3,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'Years = total cycles ÷ cycles per year.',
            '10 ÷ 1.2.',
          ],
          solution: '10,000,000 ÷ 1,200,000 = 8.33 years. A patient may live with the hip for twenty years, so designers want margin well beyond the test.',
        },
      },
      { say: 'Makers help fatigue life by polishing surfaces, removing flaws and rounding sharp corners, because a larger corner radius spreads stress.' },
      {
        check: {
          ask: 'A stem passes a static strength test with a safety factor of 8. Why can it still fail in the patient?',
          replies: ['Static tests are always wrong', 'Safety factors above 5 do not count', 'Millions of repeated loads can grow a crack at a stress far below yield', 'Titanium cannot be fatigued'],
          right: 2,
          why: 'Static strength asks about one load. Fatigue asks about millions. Both tests are needed, and so is a smooth, scratch-free surface.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a part with a good safety factor still break from fatigue?',
          look: ['cycles', 'crack', 'repeated', 'notch', 'scratch', 'yield'],
          model: 'A safety factor compares one load with yield. Fatigue is the result of many repeated loads, each one growing a tiny crack from a flaw or scratch, until the part breaks at a stress far below yield.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Stress and cycles together decide how long a part lives. Next: a different clock, the battery of a pacemaker, and what each pulse costs it.' },
    ],
    recap: [
      'Weight force = mass × 9.8. Walking loads a hip about three times body weight. Stress = force ÷ area, and 1 N/mm² is 1 MPa.',
      'Safety factor = yield strength ÷ working stress, but it only judges one load.',
      'Fatigue breaks parts at stresses far below yield after many cycles; implants are tested to 10 million cycles.',
      'A scratch or notch concentrates stress and starts a crack, so implant surfaces are polished and protected.',
    ],
    words: [
      { term: 'stress', means: 'force divided by the area it acts on, in MPa' },
      { term: 'fatigue', means: 'failure caused by many repeated loads, each too small to break the part alone' },
      { term: 'S–N curve', means: 'a graph of stress against the number of cycles to failure' },
      { term: 'run-out', means: 'a test specimen that survives the whole planned number of cycles' },
      { term: 'stress concentration', means: 'a local rise in stress at a notch, scratch or sharp corner' },
    ],
    homework: {
      deed: 'Bend paper clips until they break and log the counts',
      how: '1. Wear safety glasses and work over a table: broken wire ends can fly.\n2. Take six plain steel paper clips and straighten each one out.\n3. Bend three of them through a large angle, about 90 degrees each way, and count the bends to break. Bend the other three through about 30 degrees and count.\n4. Write the six counts in a table.\n5. Write three sentences: which angle broke sooner, and how this matches what the S–N curve shows.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'bme303-7',
    title: 'Pacemaker thresholds and battery budgets',
    minutes: 14,
    goals: [
      'Find a pacing threshold and set a safe output above it',
      'Calculate the energy of one pulse from voltage, width and impedance',
      'Estimate battery life from pacing and circuit energy',
    ],
    steps: [
      {
        say: 'A paced beat only happens if the pulse is big enough. Today: find how big, add a margin, and see what that margin costs the battery.',
        board: {
          title: 'BME 303 · Lesson 7: Thresholds and batteries',
          lines: [
            'Capture: the pulse makes the heart beat',
            'Threshold: the smallest pulse that captures',
            'Output is set above threshold for safety',
            'A bigger output drains the battery faster',
          ],
        },
      },
      { say: 'At 60 beats a minute the interval between pulses is one second. At 70 it is 60 ÷ 70, about 0.86 seconds.' },
      { say: 'Lesson 3 gave you the pacemaker’s logic. Here we deal with the numbers a clinic really sets and checks: amplitude, pulse width and rate.' },
      {
        say: 'Amplitude is the pulse’s voltage, a couple of volts. Pulse width is how long it lasts, a fraction of a millisecond. Rate is how often a pulse is due.',
        board: {
          title: 'The three settings',
          lines: [
            'Amplitude: volts, such as 2.5 V',
            'Pulse width: milliseconds, such as 0.4 ms',
            'Lower rate: beats a minute, such as 60',
            'Interval between pulses = 60 ÷ rate, in seconds',
          ],
        },
      },
      { say: 'At a checkup a clinician holds a programmer over the chest. It talks to the device by radio and reads the stored settings and readings.' },
      {
        say: 'A clinician finds the threshold by lowering the amplitude step by step while watching the ECG. The threshold is the last setting that still captures.',
      },
      {
        lab: {
          title: 'Finding a pacing threshold',
          at: 1,
          intro: 'Come to the signal bench. Marisol’s simulated heart runs slower than the pacemaker, so every beat is paced. Real tests are done by clinicians.',
          steps: [
            {
              do: 'Pace at 70 a minute with the amplitude at 3.0 V',
              see: 'Each thin pacing spike is followed at once by a wide beat. Every pulse captures.',
            },
            {
              do: 'Lower the amplitude to 1.5 V, then to 1.0 V',
              see: 'Spikes keep coming, and each is still followed by a wide beat. Capture holds at both settings.',
            },
            {
              do: 'Lower the amplitude to 0.75 V',
              see: 'The spikes appear, but no beat follows. The trace goes flat between them. Capture is lost.',
            },
            {
              do: 'Choose the threshold',
              ask: 'Capture held at 1.0 V and was lost at 0.75 V. About where is the threshold?',
              replies: ['Near 1.0 V, the last setting that captured', 'At 3.0 V', 'At 0.75 V, where it failed'],
              right: 0,
              why: 'The threshold is the smallest amplitude that still captures: about 1.0 V here. At 0.75 V the pulse was too small to start the beat.',
            },
            {
              do: 'Set a safe output with the common 2-to-1 voltage margin',
              ask: 'The threshold is 1.0 V. A common rule of thumb sets output at twice that. What do you set?',
              replies: ['1.0 V', '2.0 V', '4.0 V'],
              right: 1,
              why: 'Twice the threshold voltage gives margin, so a small rise in threshold does not lose capture. The clinic sets the exact margin for each patient.',
            },
          ],
          record: 'In your own words: why is a pacemaker’s output not set exactly at the threshold?',
          after: 'Exactly at the threshold, any small change would drop a beat. Margin is what keeps the patient safe between checkups.',
        },
      },
      { say: 'The threshold is not fixed. In the first weeks tissue at the lead tip swells and scars, a foreign body response, and the threshold rises.' },
      {
        check: {
          ask: 'A new lead’s tip is surrounded by swelling tissue in the first weeks. What happens to the threshold?',
          replies: ['It rises, so the output needs enough margin', 'It falls to zero', 'It cannot change', 'It matches the battery voltage'],
          right: 0,
          why: 'Swollen, scarring tissue between the tip and healthy muscle needs a bigger pulse to capture. Many tips release a steroid to calm that reaction.',
        },
      },
      {
        say: 'Each pulse costs energy. With voltage V, width t and lead impedance R, energy is V squared times t over R. A lead is a few hundred ohms.',
        board: {
          title: 'Energy of one pulse',
          lines: [
            'E = V² × t ÷ R   (joules, with t in seconds)',
            'Example: V = 2.5 V, t = 0.4 ms, R = 600 Ω',
            '2.5² × 0.0004 ÷ 600 = 0.0000042 J',
            'That is 4.2 microjoules (µJ)',
          ],
        },
      },
      {
        solve: {
          title: 'Energy of one pulse',
          prompt: 'A pacemaker sends 2.0 V for 0.5 ms into a lead of 500 ohms. Using `E = V² × t ÷ R`, what is the energy of one pulse in microjoules?',
          answer: 4,
          unit: 'µJ',
          accept: ['4.0', '4 µJ', '4.0 µJ'],
          hints: [
            'Change 0.5 ms to 0.0005 s. V² = 4.',
            '4 × 0.0005 ÷ 500 = 0.000004 J.',
          ],
          solution: 'V² = 2.0² = 4. E = 4 × 0.0005 s ÷ 500 Ω = 0.000004 J = 4 µJ. One microjoule is a millionth of a joule.',
        },
      },
      {
        check: {
          ask: 'The output voltage is doubled and the pulse width and lead are the same. What happens to the energy of each pulse?',
          replies: ['It stays the same', 'It doubles', 'It quadruples', 'It halves'],
          right: 2,
          why: 'Energy goes as voltage squared. Doubling V multiplies it by 2², which is 4. A big safety margin has a real price in battery.',
        },
      },
      {
        say: 'Now a year of it. Pacing at 60 a minute all the time is about 31.5 million pulses. At 4.2 µJ each that is roughly 130 joules.',
        board: {
          title: 'A year of pacing',
          lines: [
            'Pulses a year at 60/min = 60×60×24×365 ≈ 31.5 million',
            'Pacing energy ≈ 31.5 million × 4.2 µJ ≈ 130 J',
            'Battery: 1.0 Ah at 2.8 V = 1.0 × 3600 × 2.8 ≈ 10,080 J',
            'The circuit’s own drain also uses energy every second',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate the battery life',
          prompt: 'The battery holds 10,080 J. Pacing uses 131.5 J a year. The sensing circuit draws 10 µA at 2.8 V all year (31,536,000 s). To one decimal place, how many years does the battery last?',
          answer: 9.9,
          tolerance: 0.2,
          unit: 'years',
          hints: [
            'Circuit energy a year = 10 µA × 2.8 V × 31,536,000 s. That is 883 J.',
            'Total a year = 131.5 + 883 = 1,014.5 J. Divide 10,080 by that.',
          ],
          solution: 'Circuit: 0.000010 A × 2.8 V × 31,536,000 s ≈ 883 J a year. Total ≈ 131.5 + 883 = 1,014.5 J. Years = 10,080 ÷ 1,014.5 ≈ 9.9.',
          after: 'Notice that the circuit uses more energy than the pulses. Real devices are about this good, and the battery sets the replacement schedule.',
        },
      },
      { say: 'The device warns before the battery dies. An elective replacement indicator trips months ahead, so a planned operation can be scheduled.' },
      { say: 'A flat line after a spike means loss of capture, not a dead battery. Check amplitude, lead and threshold before blaming the battery.' },
      {
        explain: {
          ask: 'In your own words: why not set a pacemaker’s output to its maximum for safety?',
          look: ['battery', 'energy', 'voltage squared', 'threshold', 'margin', 'life'],
          model: 'A bigger output is safer against threshold changes but costs energy, which goes as voltage squared, so the battery runs out sooner and the patient needs an earlier replacement operation. Designers and clinics choose enough margin, not the maximum.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Setting a pacemaker trades safety against battery life, rechecked at every visit. Next: wear and corrosion, read from implants that came out.' },
    ],
    recap: [
      'The threshold is the smallest pulse that captures. Output is set above it, often at about twice the voltage, and rechecked over time.',
      'Threshold usually rises in the first weeks as tissue around the lead tip swells and scars, then settles.',
      'Pulse energy E = V² × t ÷ R, so doubling the voltage quadruples the energy.',
      'Battery life = battery energy ÷ yearly energy, counting both the pulses and the circuit’s own drain.',
    ],
    words: [
      { term: 'capture', means: 'a pacing pulse that successfully makes the heart beat' },
      { term: 'threshold', means: 'the smallest pulse amplitude that still captures' },
      { term: 'pulse width', means: 'how long each pacing pulse lasts, in milliseconds' },
      { term: 'impedance', means: 'the opposition to current of the lead and tissue, in ohms' },
      { term: 'joule', means: 'the unit of energy; a microjoule is a millionth of a joule' },
    ],
    homework: {
      deed: 'Build a pacemaker battery-life sheet and test three settings',
      how: '1. Open a spreadsheet and make columns for voltage, pulse width in ms, impedance, pulses per year and circuit drain.\n2. Enter this lesson’s numbers: 2.5 V, 0.4 ms, 600 ohms, 60 a minute, 10 µA at 2.8 V, and a battery of 10,080 J.\n3. Write formulas for the energy of a pulse, the energy per year and the years of life.\n4. Change the voltage to 1.5, 2.5 and 3.5 V and note the life each time.\n5. Write two sentences on what you learned. Save the sheet.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'bme303-8',
    title: 'Reading a retrieved implant',
    minutes: 13,
    goals: [
      'Say what each wear, corrosion and fracture mark on a retrieved implant means',
      'Measure wear and turn it into a rate and a worn volume',
      'Follow the order of work that keeps evidence intact',
    ],
    steps: [
      {
        say: 'A device that comes out of a patient tells you the truth. Today you read one: what wore, what corroded, what broke, and how much.',
        board: {
          title: 'BME 303 · Lesson 8: Reading a retrieved implant',
          lines: [
            'Retrieval analysis studies devices that were removed',
            'Look, measure, then explain',
            'Volume worn = area × depth',
            'Particle count = volume ÷ one particle’s volume',
          ],
        },
      },
      { say: 'Implants come out for infection, pain, loosening or a break. Some programs send them to a lab, where each one teaches the makers what real bodies do.' },
      {
        say: 'A retrieved device is a biohazard. Trained staff disinfect and handle it under protocol. Record these facts first.',
        board: {
          title: 'The record card',
          lines: [
            'Model and lot number',
            'Time in the body, in months or years',
            'Reason it was removed',
            'Condition as received',
          ],
        },
      },
      { say: 'Why bother? A failure seen in ten retrievals can lead to a design change, and even a notice to every surgeon who uses that device.' },
      {
        say: 'Marks tell a story. Polished patches are rubbing. Scratches hint at hard debris. Dark pits at a joint are corrosion. A banded fracture is fatigue.',
        board: {
          title: 'What the marks mean',
          lines: [
            'Burnished patch: where surfaces rubbed in use',
            'Scratches: hard debris, such as bone cement, in the joint',
            'Dark staining and pits at a junction: corrosion',
            'Smooth banded zone, then rough zone: fatigue fracture',
          ],
        },
      },
      { say: 'You measure wear with a dial gauge or a 3D scanner, and compare with an unworn spare from the same lot. The spare is your baseline.' },
      {
        lab: {
          title: 'The retrieved hip',
          at: 0,
          intro: 'Come to the demonstration table. A retrieved hip liner and its metal head lie on a tray under a lamp, with its record card beside them.',
          steps: [
            {
              do: 'Look at the liner’s bearing face',
              see: 'Most of the face is polished smooth. A shallow dish has worn in near the top, where the load fell. The rim is unmarked.',
            },
            {
              do: 'Measure the dish with the dial gauge',
              ask: 'The new liner was 8.0 mm thick. At the dish it measures 6.4 mm after 12 years. About how much wear a year?',
              replies: ['About 0.13 mm a year', 'About 1.3 mm a year', 'About 0.013 mm a year'],
              right: 0,
              why: '8.0 − 6.4 = 1.6 mm worn. 1.6 ÷ 12 = 0.133 mm a year, near the rate at which bone loss becomes more likely.',
            },
            {
              do: 'Look at the neck taper under magnification',
              see: 'A ring of dark staining and tiny pits sits at the taper where the head met the stem. The rest of the metal is bright.',
            },
            {
              do: 'Explain the pits',
              ask: 'Why would pits form only at the junction between two parts?',
              replies: ['Fluid trapped in a tight gap loses its oxygen, so the film cannot heal', 'The head was the wrong color', 'Salt only reaches the junction'],
              right: 0,
              why: 'This is crevice corrosion, helped by tiny rubbing movement called fretting. Modular junctions are a known weak point.',
            },
            {
              do: 'Look at the fracture face of a different, broken stem',
              ask: 'Smooth curved bands start at one edge and end in a rough patch on the far side. What failure is this?',
              replies: ['Fatigue, with a crack that crept across and then tore through', 'A one-time overload', 'Corrosion alone'],
              right: 0,
              why: 'The bands mark a crack creeping a little each cycle. The rough patch is where the part finally tore. That story matches millions of cycles, not one event.',
            },
          ],
          record: 'In your own words: describe one mark you saw and what it tells you.',
          after: 'Looking carefully and naming what each mark means is most of the job in retrieval analysis.',
        },
      },
      {
        solve: {
          title: 'Worn volume',
          prompt: 'The worn dish covers about 200 mm² and is 1.6 mm deep on average. What volume of plastic has worn away, in mm³? Use `volume = area × depth`.',
          answer: 320,
          unit: 'mm³',
          hints: [
            'Volume = area × depth.',
            '200 × 1.6.',
          ],
          solution: '200 mm² × 1.6 mm = 320 mm³. That is about a third of a cubic centimeter of plastic, spread through the joint as debris.',
        },
      },
      { say: 'A rate from one measurement is an average. A new liner settles in during its first year, so the early rate is often a little higher.' },
      { say: 'Lesson 4 said the debris, not the volume alone, drives bone loss. Let us count it: small particles near half a micrometer are the most active ones.' },
      {
        solve: {
          title: 'Particles in a cubic millimeter',
          prompt: 'A particle is a sphere 0.5 µm across, which is 0.0005 mm. Its volume is `π ÷ 6 × d³`. How many billion particles make up 1 mm³ of plastic? One decimal place.',
          answer: 15.3,
          tolerance: 0.3,
          unit: 'billion',
          hints: [
            'd³ = 0.0005³ = 1.25 × 10⁻¹⁰ mm³.',
            'One particle is about 6.5 × 10⁻¹¹ mm³. Divide 1 by that.',
          ],
          solution: 'Volume of one = 0.5236 × 1.25 × 10⁻¹⁰ = 6.5 × 10⁻¹¹ mm³. Particles per mm³ = 1 ÷ 6.5 × 10⁻¹¹ ≈ 1.5 × 10¹⁰, about 15.3 billion.',
          after: 'So 320 mm³ is on the order of five trillion particles. Sizes vary, so this is a rough count, but the scale is why wear matters.',
        },
      },
      {
        check: {
          ask: 'Dark pits ring the junction of two parts in a retrieved hip, and nowhere else. What design change would you try first?',
          replies: ['Polish the whole device whiter', 'Use a heavier head', 'Avoid the tight gap or match the metals at that junction', 'Add more salt to the test'],
          right: 2,
          why: 'Crevice and galvanic corrosion come from gaps and mixed metals. Designers remove the gap, match the alloys or choose a coating at the junction.',
        },
      },
      {
        say: 'The order of work matters. Scrubbing first can wash away the evidence. Disinfection for staff safety still follows protocol.',
        board: {
          title: 'Order of work',
          lines: [
            '1. Photograph as received, with a scale bar',
            '2. Log it',
            '3. Measure',
            '4. Clean tissue and debris off, under protocol',
            '5. Examine surfaces and write the report',
          ],
        },
      },
      {
        check: {
          ask: 'A retrieved hip arrives at the lab covered in debris. What is the right first step?',
          replies: ['Scrub it with a brush', 'Photograph and log it as received', 'Polish the bearing face', 'Throw away the packaging'],
          right: 1,
          why: 'The condition as received is evidence. Photograph and record first. Cleaning comes late, under protocol, because it can remove clues.',
        },
      },
      { say: 'A report holds three things: what you found, the evidence for it and the limits. One device cannot prove a design is bad.' },
      { say: 'Two traps. Do not blame the material alone: position, patient weight and activity matter too. And never judge a design from one device. Look at many.' },
      {
        note: {
          prompt: 'Write a three-sentence report on the retrieved liner: what you saw, what it means and what you would check next.',
          example: 'The liner shows a worn dish of 1.6 mm after 12 years. That is 0.13 mm a year. I would check the position of the cup on the X-rays.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You now read an implant’s history from its marks. Unit 3 takes this into the workplace, case by case, with the documents and tools of the trade.' },
    ],
    recap: [
      'A retrieved implant is a biohazard handled under protocol; its record card (model, lot, time implanted, reason removed) goes with it.',
      'Polished patches mean rubbing, scratches mean hard debris, pits at a junction mean crevice or fretting corrosion, and banded fractures mean fatigue.',
      'Wear rate = thickness lost ÷ years, worn volume = area × depth, and the count of half-micrometer particles runs to billions per mm³.',
      'Photograph and log first, clean last, and never blame the material alone or judge a design from one device.',
    ],
    words: [
      { term: 'retrieval analysis', means: 'the study of implants removed from patients to learn how they wore or failed' },
      { term: 'burnished', means: 'polished smooth by rubbing' },
      { term: 'fretting', means: 'tiny repeated rubbing movement between two parts that wears away protective films' },
      { term: 'crevice corrosion', means: 'corrosion inside a tight gap, where the protective film cannot re-form' },
      { term: 'lot number', means: 'the code that identifies a batch of devices made together' },
    ],
    homework: {
      deed: 'Photograph and report on the wear of three everyday objects',
      how: '1. Pick three worn things you own: a shoe heel, a key, a coin or a kitchen knife’s edge.\n2. Take a close photo of each with your phone, with a ruler in the shot for scale.\n3. Write a three-sentence report on each: what you see, what rubbed or bent it, and what it means.\n4. For one, estimate how much has worn away in millimeters and how many months or years it took, then work out a rate.\n5. Save the photos and reports in one file.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'bme303-9',
    title: 'The materials memo to a design team',
    minutes: 13,
    goals: [
      'Gather requirements, standards and paperwork before recommending a material',
      'Weigh a cost difference against the size of the whole program',
      'Write a short memo that opens with the recommendation',
    ],
    steps: [
      {
        say: 'A real request lands in your inbox. Today you answer it the way a design engineer does: gather facts, decide, and write it down for the team.',
        board: {
          title: 'BME 303 · Lesson 9: The materials memo',
          lines: [
            'The request: titanium or stainless for a wrist screw?',
            'Gather requirements, standards and paperwork',
            'Put the recommendation first',
            'Back it with two or three sourced numbers',
          ],
        },
      },
      { say: 'Your manager Dana writes: “We are making a small screw for wrist fractures. Titanium or stainless? I need your call by Friday.”' },
      {
        say: 'Before choosing, ask questions. Who will use it? Will it stay for life or come out? What loads does it see? Might the patient need an MRI later?',
        board: {
          title: 'Requirements first',
          lines: [
            'Use: holds a wrist bone while it heals; may stay for life',
            'Load: small, but repeated every day',
            'Imaging: patient may need an MRI later',
            'Regulation: material grade named in a standard',
            'Cost target: set by the business, not by you',
          ],
        },
      },
      { say: 'Implant metals are bought by standard grade, not by nickname. ASTM F136 covers Ti-6Al-4V ELI titanium. ASTM F138 covers 316LVM stainless steel.' },
      {
        say: 'Three documents follow the metal. A datasheet gives typical properties. The standard sets minimums. A certificate says this batch of bar met them.',
        board: {
          title: 'The paper trail',
          lines: [
            'Datasheet: typical properties of the grade',
            'Standard: the minimums every batch must meet',
            'Certificate of conformance: proof for this heat of metal',
            'Lot traceability: from the bar to the patient',
          ],
        },
      },
      {
        check: {
          ask: 'Which document shows that the actual bar in your stockroom met the standard?',
          replies: ['The supplier’s brochure', 'The standard itself', 'A certificate of conformance for that heat or lot', 'The datasheet’s typical values'],
          right: 2,
          why: 'A brochure and a datasheet describe the grade in general. The standard sets the limits. Only the certificate for your lot proves your bar met them.',
        },
      },
      { say: 'Stainless 316L carries nickel, a common skin allergen. Titanium alloy has none. For a screw that stays in for life, that points toward titanium.' },
      { say: 'MRI is the second point. Steel blurs the image near it more than titanium does. Labels such as MR conditional follow ASTM F2503.' },
      { say: 'Cost is real, but check its size. Do the arithmetic before you say titanium is too expensive.' },
      {
        solve: {
          title: 'The cost of titanium',
          prompt: 'Assume titanium bar costs $90 a kilogram and stainless $12. Each screw uses 6 grams of metal, and the company plans 50,000 screws. How many dollars more does titanium cost for the whole run?',
          answer: 23400,
          unit: 'dollars',
          accept: ['$23,400', '23,400'],
          hints: [
            'Extra cost per kilogram = 90 − 12 = $78.',
            '50,000 screws × 0.006 kg = 300 kg. Then 300 × 78.',
          ],
          solution: 'Metal needed: 50,000 × 0.006 kg = 300 kg. Extra per kilogram: $90 − $12 = $78. Extra cost: 300 × 78 = $23,400.',
          after: 'Prices here are assumptions, not quotes. Against a device program that costs far more to test and approve, this gap may be small.',
        },
      },
      {
        say: 'Now the memo. Managers read the top two lines, so the recommendation goes first. Then two or three facts, the risk, and the next step with an owner.',
        board: {
          title: 'The memo, in four parts',
          lines: [
            'Recommendation first, in one sentence',
            'Why: two or three numbers, each with a source',
            'Risk, and what would change your mind',
            'Next step and who owns it',
          ],
        },
      },
      { say: 'Write for a manager who is not an engineer. Plain words, short sentences. Name the standard, but explain in a few words what it does.' },
      {
        check: {
          ask: 'Which first line is the best opening for the memo to Dana?',
          replies: ['I looked at a lot of materials this week.', 'Recommendation: make the wrist screw from titanium alloy (ASTM F136), not 316L.', 'There are many factors to think about.', 'Attached are my notes in no special order.'],
          right: 1,
          why: 'It states the decision, the grade and the alternative in one line. The reader can stop there and still know your answer.',
        },
      },
      { say: 'One rule above the rest: never put in a number you cannot source. If the datasheet is the source, say so in a few words.' },
      {
        code: {
          title: 'Write the memo',
          kind: 'write',
          prompt: 'Write the memo to Dana, 70 to 140 words. Open with your recommendation, give two reasons with a number or a standard, name one risk, and end with a next step.',
          starter: 'Dana, I looked at both metals and have a lot of thoughts about them.',
          tests: [
            { name: 'between 70 and 140 words', words: [70, 140] },
            { name: 'recommends a metal in plain words', uses: '\\brecommend' },
            { name: 'names titanium', uses: 'titanium', flags: 'i' },
            { name: 'cites a number or a standard (MPa, GPa, ASTM, ISO or $)', uses: '(MPa|GPa|ASTM|ISO|\\$)' },
            { name: 'names a risk', uses: '\\b(risk|concern|caveat|downside)' },
            { name: 'ends with a next step', uses: '\\b(next step|next|I will|we should)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “I recommend titanium alloy, ASTM F136, for the wrist screw.”',
            'Give two reasons: no nickel, less MRI blur. Add the extra cost of $23,400 for 50,000 screws as a number.',
            'Name one risk, such as the supplier’s lead time, then end with “Next step: I will request the certificate for the first lot.”',
          ],
          solution: 'Dana, I recommend titanium alloy (ASTM F136) for the wrist screw, not 316L stainless. First, it has no nickel, a common allergen, and the screw may stay in for life. Second, it blurs MRI images less. The extra metal cost is about $23,400 for 50,000 screws, small against testing and approval. The main risk is supplier lead time, so we should confirm delivery dates. Next step: I will ask the supplier for the certificate of conformance for the first lot and send you the date.',
          review: 'Look for the recommendation in the first sentence, two reasons with sourced numbers or a named standard, one honest risk, and a next step with an owner.',
          after: 'That is a memo a manager can act on from its first line.',
        },
      },
      {
        note: {
          prompt: 'List three facts in your memo that you would check against a source before sending it.',
          example: 'The price per kilogram, the grade in ASTM F136, and the MRI claim.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A good memo makes a decision easy to make and easy to review. Next: a test plan, when the question is whether a new coating is safe.' },
    ],
    recap: [
      'Ask about use, load, imaging, regulation and cost before choosing; name the material by its standard grade, such as ASTM F136.',
      'A datasheet describes the grade, the standard sets minimums, and a certificate of conformance proves this lot.',
      'Check the size of a cost gap against the whole program before ruling a material out.',
      'A memo opens with the recommendation, gives sourced reasons, names a risk and ends with a next step.',
    ],
    words: [
      { term: 'ASTM F136', means: 'the standard for Ti-6Al-4V ELI titanium alloy used in surgical implants' },
      { term: 'ASTM F138', means: 'the standard for 316LVM stainless steel used in surgical implants' },
      { term: 'certificate of conformance', means: 'a supplier’s document stating that a batch meets the named standard' },
      { term: 'traceability', means: 'the record linking a finished device back to its material lot' },
      { term: 'MR conditional', means: 'a device label meaning it is safe in an MRI scanner only under stated conditions' },
    ],
    homework: {
      deed: 'Write a one-page materials memo for a real implant and test it on a reader',
      how: '1. Pick a device such as a dental implant, bone screw or hip stem.\n2. Look up its material on a manufacturer or FDA patient page.\n3. Write a memo of 100 to 150 words, opening with your recommendation and citing two sourced facts.\n4. Show only the first two lines to a friend and ask what the memo recommends.\n5. If they could not say, rewrite the opening. Save the memo and their answer.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'bme303-10',
    title: 'A biocompatibility test plan',
    minutes: 14,
    goals: [
      'Sort a device by what it touches and for how long',
      'Pick the standard tests that follow and read a cytotoxicity result',
      'Write a test plan a regulatory lead can act on',
    ],
    steps: [
      {
        say: 'A start-up has a new polymer coating for a catheter. Before anyone tests, you plan. A good test plan is how a device earns trust.',
        board: {
          title: 'BME 303 · Lesson 10: A test plan',
          lines: [
            'The case: a coated catheter in a blood vessel',
            'Sort the device by contact and time',
            'Pick the tests from the standard',
            'Read the results, then tell the team',
          ],
        },
      },
      { say: 'Lesson 1 named ISO 10993. In practice you use its first part, ISO 10993-1, which is a table of tests by what the device touches and for how long.' },
      {
        say: 'Two questions sort every device. What does it touch: skin, blood, tissue or bone? For how long: a day, up to 30 days, or more than 30 days?',
        board: {
          title: 'Sorting a device (ISO 10993-1)',
          lines: [
            'Contact: surface, external communicating, or implant',
            'Blood path and tissue or bone are separate branches',
            'Limited: up to 24 hours',
            'Prolonged: over 24 hours up to 30 days',
            'Permanent: over 30 days',
          ],
        },
      },
      { say: 'Our catheter sits in a vein for up to three days and touches circulating blood from outside the body. That makes it prolonged and blood-contacting.' },
      { say: 'The longer the contact, the longer the list. A device used for ten minutes needs far fewer tests than one that stays for decades.' },
      {
        check: {
          ask: 'A screw implanted in bone for life is sorted as what, by contact and time?',
          replies: ['Surface device, limited contact', 'Implant device, permanent contact', 'External communicating, limited contact', 'Surface device, prolonged contact'],
          right: 1,
          why: 'It sits inside the body, in bone, for more than 30 days. The longer and deeper the contact, the longer the list of tests.',
        },
      },
      {
        say: 'For our catheter the plan starts with these. Your regulatory lead confirms the final list against the standard and the FDA’s guidance.',
        board: {
          title: 'Typical tests for the catheter',
          lines: [
            'Cytotoxicity: do extracts kill cells?',
            'Sensitization and irritation: allergy and local reaction',
            'Acute systemic toxicity: does anything leach out and harm?',
            'Pyrogenicity: does it cause fever?',
            'Hemocompatibility: clots, and damage to blood cells',
          ],
        },
      },
      { say: 'A contract lab runs the tests under good laboratory practice, GLP. The plan names the standard, the sample, how many, and the pass rule.' },
      { say: 'Test the finished device, sterilized as it will be sold. A raw polymer can pass while the final device fails, because sterilizing changes materials.' },
      { say: 'The plan also ties to risk management, ISO 14971. A test exists because a hazard exists. If you cannot name the hazard, the test has no reason.' },
      {
        say: 'A plan is a table anyone can follow. Each row has a test, the standard it follows, the sample, the pass rule and the owner.',
        board: {
          title: 'One row of a test plan',
          lines: [
            'Test: cytotoxicity, extract method',
            'Standard: ISO 10993-5',
            'Sample: finished, sterilized catheter, three lots',
            'Pass: cell viability at least 70% of the blank',
            'Owner: regulatory lead; lab: contract lab, GLP',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a cytotoxicity report',
          at: 0,
          intro: 'Come to the demonstration table. The contract lab’s report for the coated catheter lies open beside the microscope.',
          steps: [
            {
              do: 'Read the two controls',
              ask: 'The blank (negative) control shows 100% viable cells. The toxic positive control shows 8%. Is the test valid?',
              replies: ['Yes, because the controls behaved as expected', 'No, because 8% is too low', 'No, because 100% is impossible'],
              right: 0,
              why: 'A good negative control stays healthy and a good positive control kills cells. Both did, so the test can see harm.',
            },
            {
              do: 'Read lot A’s result',
              see: 'Cells exposed to the extract of lot A are 91% viable compared with the blank. The cells look flat and spread out.',
            },
            {
              do: 'Judge lot A',
              ask: 'The pass rule is at least 70% viability. What is lot A’s verdict?',
              replies: ['It passes this test', 'It fails', 'It cannot be judged'],
              right: 0,
              why: '91% is above the 70% limit, and the cells look healthy. This is one test only; the full plan still has to be completed.',
            },
            {
              do: 'Read lot B’s result',
              see: 'Lot B’s extract gives 58% viability, and many cells near the sample are round and floating.',
            },
            {
              do: 'Decide what to do',
              ask: 'Lot B scored 58%. A teammate says averaging A and B gives a pass at 74.5%. What do you do?',
              replies: ['Report the average as a pass', 'Hold lot B, report the 58% and investigate the cause', 'Retest only lot A'],
              right: 1,
              why: 'Each lot must pass on its own. Averaging hides a failure. Hold the lot, report the real number and look for the cause, such as residue in the coating step.',
            },
          ],
          record: 'In your own words: why is each lot judged on its own, not by an average?',
          after: 'A failing result is information. Report it plainly, and the team can find the cause.',
        },
      },
      {
        solve: {
          title: 'Compute viability',
          prompt: 'In an assay the blank wells read 0.89 and the sample extract wells read 0.62. Viability is `sample ÷ blank × 100`. What is the viability in percent, to one decimal place?',
          answer: 69.7,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Divide the sample reading by the blank reading.',
            '0.62 ÷ 0.89, then × 100.',
          ],
          solution: '0.62 ÷ 0.89 = 0.697. Times 100 is 69.7%. That is just under the 70% limit, so this result is cytotoxic by the rule. Close calls need a repeat and a look at the cause.',
        },
      },
      { say: 'Two traps. Testing a raw material but not the finished, sterilized device. And forgetting that a change in coating or supplier can mean new tests.' },
      {
        check: {
          ask: 'The coating recipe changes slightly after testing was complete. What is the right response?',
          replies: ['Ship it, since the old tests passed', 'Ask regulatory whether the change needs new tests, and record the decision', 'Delete the old results', 'Test only the raw polymer'],
          right: 1,
          why: 'A change to material or process can change the biology. A named person decides whether to repeat tests, and the decision is written down.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do the tests in a plan depend on what the device touches and for how long?',
          look: ['blood', 'tissue', 'time', 'longer', 'risk', 'contact'],
          model: 'Different contact exposes the body to different risks: blood contact can cause clots, implants can cause long inflammation. Longer contact gives more time for leaching and reaction, so the standard adds tests as contact gets deeper or longer.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You can now sort a device, list its tests and read a result. Next: a surgeon calls to say a device failed, and you have to find out why.' },
    ],
    recap: [
      'Sort a device by what it touches and for how long (limited, prolonged, permanent) to find its tests in ISO 10993-1.',
      'A test plan table gives each test, its standard, the sample, the pass rule and the owner, and ties to risk management (ISO 14971).',
      'A cytotoxicity result is valid only if the controls behave; viability below 70% of the blank counts as cytotoxic.',
      'Judge each lot on its own, never average a failure away, and ask regulatory before shipping any change.',
    ],
    words: [
      { term: 'ISO 10993-1', means: 'the part of the standard that sets which biological tests a device needs' },
      { term: 'GLP', means: 'good laboratory practice, the rules for running and recording a study' },
      { term: 'ISO 14971', means: 'the standard for managing a medical device’s risks' },
      { term: 'positive control', means: 'a sample known to cause harm, used to prove a test can detect it' },
      { term: 'viability', means: 'the percent of cells still alive compared with an untreated blank' },
    ],
    homework: {
      deed: 'Build a test-plan table for a made-up device',
      how: '1. Invent a simple device, such as a coated wound dressing or a blood-contacting tube.\n2. Decide what it touches and for how long, and write both.\n3. In a sheet, list four tests with columns for the standard, the sample, the pass rule and the owner.\n4. Use the FDA’s device pages to check at least one standard or guidance name.\n5. Write two sentences on what hazard each test is meant to catch. Save the sheet.',
      link: 'https://www.fda.gov/medical-devices',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'bme303-11',
    title: 'A device complaint and its investigation',
    minutes: 14,
    goals: [
      'Handle a complaint in the right order and keep the record honest',
      'Work out a failure rate by lot and spot a pattern',
      'Write a short investigation summary for the quality team',
    ],
    steps: [
      {
        say: 'A surgeon calls: three of your bone screws broke after surgery. Today you handle it like a company does: calmly, in order, and in writing.',
        board: {
          title: 'BME 303 · Lesson 11: A device complaint',
          lines: [
            'Log it the day it arrives',
            'Ask if it must be reported to the FDA',
            'Investigate: look, measure, explain',
            'Fix the cause, then write it down',
          ],
        },
      },
      { say: 'Calm matters. Surgeons call because they want answers. Listen, write down what they say, and promise only what you can do: an investigation.' },
      { say: 'Step one is plain: write it down the day it comes in. A complaint file records who called, what device, which lot and what happened.' },
      {
        say: 'Never delete or soften a complaint. The file is a legal record. Patients are identified by a code, not a name, and privacy law protects what you hold.',
        board: {
          title: 'The complaint record',
          lines: [
            'Date, who reported, how to reach them',
            'Device model and lot number',
            'What happened, in the caller’s words',
            'Any patient harm, with a patient code, not a name',
            'The part, if returned, and who holds it',
          ],
        },
      },
      { say: 'Second, ask whether it is reportable. In the U.S., makers must report deaths, serious injuries and certain malfunctions to the FDA on short deadlines.' },
      { say: 'The clock starts when the company becomes aware. Regulatory affairs owns the decision. Your job is to tell them the same day, with the facts you have.' },
      {
        check: {
          ask: 'A surgeon’s call suggests a patient may have been seriously hurt by a broken screw. What do you do first?',
          replies: ['Wait for the lab report', 'Tell regulatory affairs the same day and log the complaint', 'Ask the surgeon to keep it quiet', 'Change the lot record'],
          right: 1,
          why: 'The reporting clock may already be running. Tell the person who owns the decision at once and log it. Waiting for more facts is how deadlines are missed.',
        },
      },
      { say: 'Do not guess the cause on the phone. Never say the surgeon or the patient caused it. Say the part will be examined and you will report back.' },
      { say: 'Third, investigate. The returned screws are evidence. Photograph, log and measure first, then look at the fracture, as in lesson 8.' },
      {
        lab: {
          title: 'The broken screws',
          at: 0,
          intro: 'Come to the demonstration table. Three returned screws, one of them cut open, lie on a tray beside the lot record.',
          steps: [
            {
              do: 'Read the lot records of all three',
              see: 'All three screws came from lot 14, a run of 200 screws. They were made on the same machine the same week.',
            },
            {
              do: 'Look at the fracture faces under magnification',
              see: 'Each break starts at the root of the first thread. It has a small smooth zone, then a rough zone. There is no corrosion.',
            },
            {
              do: 'Judge the failure mode',
              ask: 'Smooth zone then rough zone, starting at a thread root, no corrosion. What does this point to?',
              replies: ['Fatigue starting at a stress concentration', 'Crevice corrosion', 'Overheating in sterilization'],
              right: 0,
              why: 'This is the signature from lesson 8. A thread root is a sharp corner where stress piles up, so a crack started there and grew with each load.',
            },
            {
              do: 'Measure root radius on a lot 14 screw and a lot 9 screw',
              see: 'Lot 14’s thread roots are sharp, with a radius of 0.05 mm. Lot 9’s are rounded, at 0.15 mm.',
            },
            {
              do: 'State the likely cause',
              ask: 'What is the most likely root cause so far?',
              replies: ['Surgeons used too much force', 'A tool wear problem made sharper thread roots in lot 14', 'Titanium is a bad material for screws'],
              right: 1,
              why: 'The lot pattern and the sharper roots point to manufacturing, not to the material. You still confirm it by checking the machine’s tool log.',
            },
          ],
          record: 'In your own words: write the evidence that points to lot 14, not to the whole design.',
          after: 'The pattern across lots is what turned a mystery into a lead.',
        },
      },
      {
        solve: {
          title: 'Failure rate by lot',
          prompt: 'All three failures came from lot 14, which had 200 screws. Across all lots, 1,200 screws have been sold. What is the failure rate within lot 14, in percent?',
          answer: 1.5,
          unit: '%',
          hints: [
            'Rate = failures ÷ screws in the lot × 100.',
            '3 ÷ 200 × 100.',
          ],
          solution: '3 ÷ 200 = 0.015, so 1.5% of lot 14. Spread over all 1,200 screws it would be 0.25%, which hides the lot pattern.',
          after: 'Always compute the rate within the group where the problem sits, as well as overall.',
        },
      },
      {
        say: 'The team uses simple tools. The five whys ask why again and again. A fishbone sorts causes by machine, method, material, measurement and people.',
        board: {
          title: 'Finding the root cause',
          lines: [
            '5 whys: why did it break? Because a crack grew',
            'Why a crack? Sharp thread roots. Why sharp? Worn tool',
            'Why a worn tool? The change schedule missed it',
            'Fishbone: machine, method, material, measurement, people',
          ],
        },
      },
      {
        say: 'Fixing it has a name: CAPA, corrective and preventive action. Correct this lot, prevent it elsewhere, then check that the fix worked.',
        board: {
          title: 'CAPA',
          lines: [
            'Contain: stop shipping lot 14, find all units',
            'Correct: replace the tool, inspect thread roots',
            'Prevent: add a tool-wear check to the process',
            'Verify: measure the next lots, record the result',
          ],
        },
      },
      {
        check: {
          ask: 'The team replaces the worn tool and closes the CAPA the same day. What is missing?',
          replies: ['Nothing, the cause is gone', 'Proof later that the fix worked, such as measuring the next lots', 'A new material', 'Deleting the complaint'],
          right: 1,
          why: 'A fix is only a belief until it is checked. A CAPA closes when measurements of later lots show the problem is gone.',
        },
      },
      { say: 'One more place to look: the FDA’s public MAUDE database holds reports of device problems. They are unverified, so use it for leads, not proof.' },
      {
        note: {
          prompt: 'Write the investigation summary in four short lines: what happened, the evidence, the likely cause and the next action.',
          example: 'Three screws from lot 14 broke. Fractures show fatigue from sharp thread roots. Likely cause: worn tool. Next: contain the lot and check the tool log.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You logged, escalated, examined and summarized. Next: a quieter job that keeps patients safe every day, calibrating the machines in a hospital.' },
    ],
    recap: [
      'Log a complaint the day it arrives with model, lot and facts, never soften or delete it, and identify patients by code, not name.',
      'Tell regulatory affairs the same day about possible serious harm; the FDA reporting clock starts when the company becomes aware.',
      'Look for a pattern by lot, and compute the rate within the group where the problem sits.',
      'CAPA means contain, correct, prevent and verify; a fix counts only after later measurements show it worked.',
    ],
    words: [
      { term: 'complaint file', means: 'the record of what a customer or surgeon reported about a device' },
      { term: 'root cause', means: 'the underlying reason a failure happened, found by asking why repeatedly' },
      { term: 'CAPA', means: 'corrective and preventive action: fix this problem and stop it happening again' },
      { term: 'MAUDE', means: 'the FDA’s public database of reported medical device problems' },
      { term: 'containment', means: 'stopping affected units from being used or shipped while you investigate' },
    ],
    homework: {
      deed: 'Read three public MAUDE reports and sort the problems',
      how: '1. Open the FDA’s MAUDE search page.\n2. Search a common device type, such as “bone screw” or “catheter”, and open three reports. Do not copy any personal details.\n3. In a table, write for each: the device, what the report says happened, and whether harm was reported.\n4. Write two sentences on the types of problem you saw, and one sentence on why unverified reports cannot prove a device is unsafe.\n5. Save the table.',
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfmaude/search.cfm',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'bme303-12',
    title: 'Calibrating a hospital monitor',
    minutes: 13,
    goals: [
      'Describe what a biomedical technician checks on a new monitor',
      'Compare a reading against a simulator and judge it against a limit',
      'Write a service record that another person can trust',
    ],
    steps: [
      {
        say: 'A new patient monitor arrives at a hospital. Before it goes near a patient, a biomedical technician checks it. Today you do that job.',
        board: {
          title: 'BME 303 · Lesson 12: Calibrating a monitor',
          lines: [
            'Incoming inspection, then electrical safety',
            'Check readings against a simulator',
            'Pass, fix or tag it out of service',
            'Write the service record',
          ],
        },
      },
      { say: 'Marisol does this every week. She says a monitor that reads five percent high is worse than none, because people trust the number.' },
      {
        say: 'The job starts with paperwork. Check the box against the order, inspect it for damage, and enter it in the equipment system with a tag number.',
        board: {
          title: 'Incoming inspection',
          lines: [
            'Match model and serial number to the order',
            'Look for damage, loose cables, missing parts',
            'Enter it in the equipment system (CMMS)',
            'Stick on an asset tag and a test-due sticker',
          ],
        },
      },
      { say: 'Next, electrical safety. A patient may be connected to several machines. A tester measures the small leakage current from the case and leads.' },
      { say: 'Limits come from the maker’s service manual and safety standards such as IEC 60601-1 and, in U.S. hospitals, NFPA 99. You never guess a limit.' },
      {
        check: {
          ask: 'Where does a technician get the pass limit for a monitor’s leakage current?',
          replies: ['From memory', 'From the service manual and the safety standard', 'From the patient', 'From whichever number is smaller'],
          right: 1,
          why: 'Limits are written down so every technician judges the same way. A guess could pass a unit that is unsafe, or fail one that is fine.',
        },
      },
      {
        say: 'Then comes performance. A simulator makes a known signal, such as an ECG at a set rate. The monitor must read it within its allowed error.',
        board: {
          title: 'Checking against a simulator',
          lines: [
            'Simulator sends a known value, such as 60 beats a minute',
            'Read the monitor’s value',
            'Error = reading − true value',
            'Percent error = error ÷ true value × 100',
            'Compare with the limit in the service manual',
          ],
        },
      },
      {
        lab: {
          title: 'Verify the monitor',
          at: 1,
          intro: 'Come to the signal bench. An ECG simulator is cabled to the new monitor, and the service manual allows plus or minus 2 beats a minute.',
          steps: [
            {
              do: 'Set the simulator to 60 beats a minute',
              see: 'The monitor reads 60. The error is zero.',
            },
            {
              do: 'Set the simulator to 120',
              see: 'The monitor reads 121. The error is plus 1.',
            },
            {
              do: 'Set the simulator to 180',
              see: 'The monitor reads 186. The error is plus 6.',
            },
            {
              do: 'Judge the three readings',
              ask: 'The limit is plus or minus 2 beats a minute. Which readings pass?',
              replies: ['Only 180', '60 and 120 pass; 180 fails', 'All three pass', 'None of them'],
              right: 1,
              why: 'Errors of 0 and 1 are within 2. An error of 6 is not. A monitor that fails at any point does not pass.',
            },
            {
              do: 'Decide what to do with the monitor',
              ask: 'The monitor fails at 180. What is the right action?',
              replies: ['Use it for low-risk patients only', 'Tag it out of service and record the failure', 'Change the limit to plus or minus 6', 'Pass it and note “close enough”'],
              right: 1,
              why: 'A failing monitor is never used on a patient. Tag it, write it up, and send it for repair or back to the maker. The limit is not yours to change.',
            },
          ],
          record: 'In your own words: why must the monitor be judged against a stated limit, not a feeling that it is close?',
          after: 'Numbers and limits keep decisions fair, and safe for the patient.',
        },
      },
      {
        solve: {
          title: 'Percent error',
          prompt: 'A simulator is set to a true value of 60 beats a minute. A monitor displays 63. What is the percent error? Use `error ÷ true value × 100`.',
          answer: 5,
          unit: '%',
          accept: ['5.0', '5%'],
          hints: [
            'Error = 63 − 60 = 3.',
            '3 ÷ 60 × 100.',
          ],
          solution: 'Error = 63 − 60 = 3 beats a minute. 3 ÷ 60 = 0.05, so the error is 5%. This is Marisol’s “five percent high”.',
        },
      },
      { say: 'The record matters as much as the test. It lists the date, the tester, the equipment used, each reading and the result.' },
      {
        say: 'Test equipment is calibrated too. The simulator wears a sticker with a due date. A check made with an out-of-date tool counts for nothing.',
        board: {
          title: 'The service record',
          lines: [
            'Date, asset tag, model, serial number',
            'Test tools used, with their calibration due dates',
            'Each reading, the limit and pass or fail',
            'Your name, and what happens next',
          ],
        },
      },
      {
        check: {
          ask: 'The ECG simulator’s calibration sticker expired last month. What does that do to your test results?',
          replies: ['Nothing, simulators never drift', 'They cannot be trusted until a calibrated tool is used', 'They are better than usual', 'They count double'],
          right: 1,
          why: 'A reference you cannot trust cannot check anything. Use a calibrated simulator, or send the tool for calibration first.',
        },
      },
      { say: 'Routine matters. Each unit gets a test-due date, often once a year, and the system flags it. A missed date is a finding in a hospital inspection.' },
      { say: 'The ethics are plain. Never sign a test you did not do. Write down failures as clearly as passes, and tell the nurse manager when a device is pulled.' },
      { say: 'Also remember infection control: wipe equipment as the hospital’s rules say, and never test a device that is still connected to a patient.' },
      {
        note: {
          prompt: 'Write a short service record for the failed monitor: tag, test, readings, result and what you did.',
          example: 'Monitor tag 4417. ECG rate check: 60 read 60, 120 read 121, 180 read 186. Limit ±2. Failed at 180. Tagged out of service and sent for repair.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is a day in a biomedical technician’s shift: inspect, test, judge, record. Unit 4 is yours: one project, done in real life over four lessons.' },
    ],
    recap: [
      'A new monitor gets an incoming inspection, an electrical safety test and a performance check before any patient uses it.',
      'Limits come from the maker’s service manual and standards such as IEC 60601-1; you never guess them.',
      'Percent error = (reading − true value) ÷ true value × 100; a monitor that fails any point is tagged out of service.',
      'A service record lists the date, tools with calibration dates, readings, limits and result, and is never signed for a test not done.',
    ],
    words: [
      { term: 'biomedical technician', means: 'a hospital technician who tests, repairs and records the care of medical equipment' },
      { term: 'calibration', means: 'checking a device against a known reference and adjusting it if it is off' },
      { term: 'simulator', means: 'a device that makes a known signal, such as an ECG, for testing monitors' },
      { term: 'leakage current', means: 'the small unwanted electric current that flows from a device’s case or leads' },
      { term: 'CMMS', means: 'a computer system that tracks a hospital’s equipment, its tests and its repairs' },
    ],
    homework: {
      deed: 'Check a heart-rate reading against a manual pulse count and log it',
      how: '1. Use a phone app, smartwatch or a home blood-pressure cuff you own that shows pulse. This is a practice check of a device, not a medical test. A hand count is rough itself, so treat the result as a rough check.\n2. Rest for five minutes. Find your pulse at your wrist and count beats for 60 seconds with a stopwatch.\n3. Right after, read the device. Do this three times on one day.\n4. In a sheet, record each pair, the error and the percent error.\n5. Decide whether the device is within 5%, and write a three-line service record. Save it.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'bme303-13',
    title: 'Plan your device dossier',
    minutes: 13,
    goals: [
      'Choose a real medical device you can research from public sources',
      'Turn the dossier into five questions and a source plan',
      'Write a short plan with a schedule and one number to compute',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, yours to keep: a two-page dossier on one real medical device. Over four lessons you plan it, build it, check it and show it.',
        board: {
          title: 'BME 303 · Lesson 13: Plan the dossier',
          lines: [
            'Project: a two-page dossier on one real device',
            'Lesson 13 plan · 14 build · 15 check · 16 show',
            'Today: choose the device, the questions, the sources',
            'Homework is that step, done in real life',
          ],
        },
      },
      { say: 'Engineers write device summaries all the time: to bring a new teammate up to speed, to prepare a design review, or to judge a competitor’s product.' },
      {
        say: 'Your dossier answers five questions. Each one uses something from this class, so the finished page shows that you can reason about a device.',
        board: {
          title: 'The five questions',
          lines: [
            '1. What is its job, and who is it for?',
            '2. Which materials, and why each one?',
            '3. How does it work?',
            '4. How can it fail, and what guards against that?',
            '5. What do the tests and regulators say?',
          ],
        },
      },
      { say: 'Pick the device first. It needs public documents, materials from this course, and a size you can finish in four short sittings.' },
      {
        say: 'Good first choices are devices with plenty of public information and clear materials. Avoid a secret prototype or a gadget with only an advertisement.',
        board: {
          title: 'Good choices',
          lines: [
            'Total hip or knee replacement',
            'Coronary stent',
            'Pacemaker',
            'Heart valve (mechanical or tissue)',
            'Dental implant',
          ],
        },
      },
      {
        check: {
          ask: 'Which device is the best choice for a first dossier?',
          replies: ['A secret prototype with no published information', 'A new gadget known only from an advertisement', 'A coronary stent, with public regulatory summaries and papers', 'A device you have never seen named anywhere'],
          right: 2,
          why: 'A stent has public approval summaries, patient pages and many papers. You can source every claim. Without documents, you could only guess.',
        },
      },
      { say: 'Next, plan where facts will come from. Rank sources by how checkable they are: regulators and standards first, then papers, then manufacturers.' },
      {
        say: 'Keep a source log from the first minute: the title, the date, a link and what you took from it. You will thank yourself in lesson 15.',
        board: {
          title: 'Where to look',
          lines: [
            'FDA device pages: 510(k) and PMA summaries',
            'PubMed and PubMed Central for papers',
            'Manufacturer patient information and instructions for use',
            'University course pages and textbooks',
            'Not for numbers: forums, ads and unsourced blogs',
          ],
        },
      },
      { say: 'Rule: every number gets a source and a unit, written beside it. A number with no source is a guess, and a guess in a dossier damages the rest.' },
      { say: 'Choose one number to compute yourself. It shows you can do more than copy. For a heart valve it might be how many times it opens and closes in a year.' },
      {
        solve: {
          title: 'Pick your one number: valve cycles',
          prompt: 'A heart valve opens and closes about 70 times a minute. How many million cycles is that in a year of 365 days? One decimal place.',
          answer: 36.8,
          tolerance: 0.2,
          unit: 'million',
          hints: [
            'Minutes in a year = 60 × 24 × 365 = 525,600.',
            '70 × 525,600, then divide by a million.',
          ],
          solution: '60 × 24 × 365 = 525,600 minutes. 70 × 525,600 = 36,792,000 cycles, which is about 36.8 million a year. Decades give over a billion.',
          after: 'A number like this explains why a valve’s wear and fatigue matter so much. Choose yours to explain one thing about your device.',
        },
      },
      {
        check: {
          ask: 'Which source is best for the yield strength of a titanium alloy grade?',
          replies: ['A forum post', 'A supplier datasheet or standard that names the grade', 'A news story', 'A friend’s memory'],
          right: 1,
          why: 'A datasheet or standard names the exact grade and measures the property. The others cannot be checked, and a grade can differ widely in strength.',
        },
      },
      {
        say: 'Set a schedule. Four sittings of about thirty minutes, one for each lesson. Plan to finish with the draft before you start checking.',
        board: {
          title: 'Schedule and scope',
          lines: [
            'Sitting 1 (today): plan and source log',
            'Sitting 2: build the draft: table, diagram, number',
            'Sitting 3: check facts, numbers and readers',
            'Sitting 4: finish, show and name it on a résumé',
          ],
        },
      },
      { say: 'Guard the scope: two pages, five sections. Say no to side topics. And note that a dossier describes a device. It never tells a patient what to do.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 140 words: the device you chose and why, the one number you will compute, and the first two sources you will use.',
          starter: 'I want to learn about medical devices.',
          tests: [
            { name: 'between 60 and 140 words', words: [60, 140] },
            { name: 'says why, with because', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'names a number to compute', uses: '\\b(compute|calculate|work out)', flags: 'i' },
            { name: 'names sources', uses: '\\bsource', flags: 'i' },
            { name: 'includes a figure', uses: '\\d' },
          ],
          hints: [
            'Name the device in the first sentence and say why with “because”.',
            'Say which number you will work out and how, with at least one figure.',
            'End with the first two sources, such as the FDA summary and a paper on PubMed.',
          ],
          solution: 'I will write my dossier on the coronary stent because it has public FDA summaries, many papers and clear materials. The number I will calculate is how much a 3.0 mm artery’s flow changes if it narrows to 2.4 mm, using flow that goes as radius to the fourth power, which means flow falls to about 41 percent of what it was. My first two sources will be the manufacturer’s patient information and the FDA approval summary for one stent. I will keep a source log and work in four sittings of 30 minutes.',
          review: 'Look for a named, researchable device, a stated reason, a number the student will compute, two real kinds of source and a realistic plan.',
          after: 'A plan with a device, a number and sources is half the work.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should every number in a dossier carry a source and a unit?',
          look: ['source', 'unit', 'check', 'trust', 'guess', 'wrong'],
          model: 'A source lets a reader check the number and shows it was not invented. A unit says what the number measures; a number without one, such as 110 for stiffness, can be off by a thousand times. Sourced numbers with units earn trust.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have a device, five questions, sources and a schedule. Next comes the build: the table, the sketch, the failure paragraph and your number.' },
    ],
    recap: [
      'The dossier answers five questions: the job, the materials and why, how it works, how it fails and what guards against it, and what regulators say.',
      'Choose a device with public documents, such as a stent, hip, valve, pacemaker or dental implant.',
      'Keep a source log from the start, and give every number a source and a unit.',
      'Compute one number yourself, keep to two pages and five sections, and never give a patient advice.',
    ],
    words: [
      { term: 'dossier', means: 'a short file that gathers the key facts about one subject' },
      { term: 'source log', means: 'a running list of each source’s title, date, link and what you took from it' },
      { term: '510(k)', means: 'an FDA submission showing a device is substantially equivalent to one already on the market' },
      { term: 'PMA', means: 'premarket approval, the FDA’s most demanding review, used for high-risk devices' },
      { term: 'scope', means: 'the limits of what a project will and will not cover' },
    ],
    homework: {
      deed: 'Choose your device and write the dossier plan',
      how: '1. Choose a device from the list in this lesson.\n2. Write your plan in 60 to 140 words: why this device, which number you will compute and which two sources come first.\n3. Start a source log in a sheet or document, and add at least three real sources with titles, dates and links. The FDA device pages are one place to look.\n4. Write your four-sitting schedule with dates.\n5. Save the plan and the log together.',
      link: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'bme303-14',
    title: 'Build the dossier',
    minutes: 14,
    goals: [
      'Fill a materials table in which every cell is sourced',
      'Write the how-it-works and how-it-fails sections in plain words',
      'Compute your one number with its units and a source for each input',
    ],
    steps: [
      {
        say: 'Today you build the draft. A rough, sourced draft beats a polished empty one. Work the sections in this order and do not stop to perfect any of them.',
        board: {
          title: 'BME 303 · Lesson 14: Build the dossier',
          lines: [
            'Materials table, one row per part',
            'How it works: a labeled sketch and three sentences',
            'How it fails: a short paragraph',
            'Your one number, worked in full',
          ],
        },
      },
      { say: 'Work from your source log. Each time you fill a cell, tick the source off. If a cell has no source yet, mark it with a question mark and come back.' },
      { say: 'The materials table is the spine. Each row is one part, with its material, the property that matters and a source. The reason goes in a few words.' },
      {
        say: 'A knee replacement is a good worked case. It has a metal femoral part, a plastic insert between, and a metal tray on the shin side.',
        board: {
          title: 'Row by row: a knee implant',
          lines: [
            'Part | Material | Why | Source',
            'Femoral part | cobalt–chromium | hard, polishes smooth | [S1]',
            'Insert | UHMWPE | tough, slippery | [S2]',
            'Tray | titanium alloy | strong, bone grows on | [S3]',
          ],
        },
      },
      {
        lab: {
          title: 'The knee implant model',
          at: 0,
          intro: 'Come to the demonstration table. The jointed knee implant model sits on a stand with a card naming each part. Build a table from it.',
          steps: [
            {
              do: 'Pick up the femoral part and the plastic insert',
              ask: 'The femoral part is cobalt–chromium and the insert is UHMWPE. Why pair a hard metal with a soft plastic?',
              replies: ['A hard polished ball rubbing on a tough, slippery plastic gives low wear', 'Because plastic is cheaper than metal', 'So the two stick together'],
              right: 0,
              why: 'The pair is a bearing. The polished metal is hard and smooth, the plastic is tough and slippery, and the plastic sacrifices a little so the metal stays perfect.',
            },
            {
              do: 'Write the insert’s row',
              ask: 'Which property best explains why UHMWPE was chosen for the insert?',
              replies: ['Its high melting point', 'Its low friction and toughness against wear', 'Its magnetic behavior'],
              right: 1,
              why: 'The insert’s job is to take millions of sliding loads. Low friction and toughness against wear are the properties that serve that job. Cite a source for them.',
            },
            {
              do: 'Read the exhibit card on wear',
              see: 'The card says a knee can see two to three times body weight with millions of cycles over a lifetime, so wear is the central design problem.',
            },
            {
              do: 'Add the failure row',
              ask: 'Which failure belongs in this device’s how-it-fails section?',
              replies: ['Wear debris that causes bone loss and loosening', 'The metal turning into plastic', 'The device needing to be plugged in'],
              right: 0,
              why: 'Lesson 4 and lesson 8 gave this chain: wear makes particles, the body reacts to them, bone around the implant is lost and the implant loosens.',
            },
          ],
          record: 'In your own words: write one materials-table row for your own device, with its source in brackets.',
          after: 'One row at a time, each with a reason and a source, and the table builds itself.',
        },
      },
      { say: 'For how it works, draw it. A labeled hand sketch beats a paragraph. Then write three plain sentences a classmate who skipped this course could follow.' },
      { say: 'Keep the sketch simple: the parts as boxes or outlines, each labeled with its material, and arrows for the load or the blood flow.' },
      {
        check: {
          ask: 'A draft table says a titanium alloy has a stiffness of 110. What is missing?',
          replies: ['A color', 'The unit (GPa) and a source', 'A price', 'A picture'],
          right: 1,
          why: 'Stiffness is 110 gigapascals for Ti-6Al-4V. Without the unit, 110 could mean anything, and without a source nobody can check it.',
        },
      },
      {
        say: 'The how-it-fails section is short. Name the failure, say why it happens in one sentence, and say what guards against it. Use ideas from units 1 to 3.',
        board: {
          title: 'How it fails: a recipe',
          lines: [
            'Name it: wear, fatigue, corrosion, infection, clotting',
            'Say why in one plain sentence',
            'Say what guards against it: design, test or standard',
            'Cite a source for the guard',
          ],
        },
      },
      { say: 'Keep a plain voice. Explain a word the first time you use it, as I do, and put units on every number so a reader never has to guess.' },
      { say: 'Write in your own words. If you copy a manufacturer’s sentences, you learn nothing, and it is plagiarism. Paraphrase, and cite the source.' },
      {
        check: {
          ask: 'A patient page has a clear paragraph on how your stent works. What should you do with it?',
          replies: ['Paste it into your dossier', 'Read it, write it in your own words and cite it', 'Ignore it', 'Paste it and remove the logo'],
          right: 1,
          why: 'Copying is plagiarism and shows nothing. Reading, restating in your own words and citing shows you understood and let readers check you.',
        },
      },
      {
        say: 'Your one number goes last. Show the formula, the inputs with a source for each, the arithmetic and the answer with its unit, in four short lines.',
        board: {
          title: 'A number, worked in full',
          lines: [
            'Formula: bone share = E_b A_b ÷ (E_b A_b + E_s A_s)',
            'Inputs: E_b 17 GPa, E_s 110 GPa [S4] areas given',
            'Arithmetic: 17×3.5 = 59.5 and 110×1.2 = 132',
            'Answer: 59.5 ÷ 191.5 = 31%',
          ],
        },
      },
      {
        solve: {
          title: 'Check a worked number',
          prompt: 'A dossier on a hip stem uses bone E = 17 GPa, area 3.5 cm², and a titanium stem E = 110 GPa, area 1.2 cm². Using `share = E_b A_b ÷ (E_b A_b + E_s A_s)`, what percent of the load does the bone carry? One decimal place.',
          answer: 31.1,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Bone term: 17 × 3.5 = 59.5. Stem term: 110 × 1.2 = 132.',
            '59.5 ÷ (59.5 + 132).',
          ],
          solution: 'Bone term = 17 × 3.5 = 59.5. Stem term = 110 × 1.2 = 132. Share = 59.5 ÷ (59.5 + 132) = 59.5 ÷ 191.5 = 0.311, which is 31.1%.',
          after: 'Your own number can come from any class idea: stress, wear, battery life, flow. What matters is the working shown.',
        },
      },
      { say: 'Remember the line. A dossier describes a device and the evidence. It never says what a patient should choose; that is for clinicians and patients.' },
      {
        note: {
          prompt: 'Write the three-sentence how-it-fails paragraph for your device, in your own words.',
          example: 'A knee insert slowly wears as it slides millions of times. The worn bits can irritate the bone around it and loosen the implant. Highly cross-linked plastic and polished metal reduce this wear.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have a table, a sketch, a paragraph and a number. Next sitting you hunt for your own mistakes, before anyone else finds them.' },
    ],
    recap: [
      'The materials table has one row per part, with material, the property that matters, a few words of reason and a source.',
      'Draw how it works and say it in three plain sentences; write how it fails in a short paragraph that names the guard against it.',
      'Show your one number in full: formula, sourced inputs, arithmetic, and the answer with its unit.',
      'Paraphrase and cite, never copy, and never tell a patient what to choose.',
    ],
    words: [
      { term: 'paraphrase', means: 'to say something again in your own words' },
      { term: 'citation', means: 'a note that tells the reader where a fact came from' },
      { term: 'bearing', means: 'a pair of surfaces designed to slide against each other with little wear' },
      { term: 'UHMWPE', means: 'ultra-high-molecular-weight polyethylene, the tough slippery plastic of joint inserts' },
    ],
    homework: {
      deed: 'Draft the dossier: table, sketch, failure paragraph and one number',
      how: '1. Open a document and make a materials table with one row per part of your device, with material, why and a source for each.\n2. Draw a labeled sketch of how it works on paper and photograph it, then write three plain sentences under it.\n3. Write a short how-it-fails paragraph naming one failure and one guard against it.\n4. Compute your one number, showing the formula, sourced inputs, arithmetic and the unit.\n5. Add every source to your log. Save the draft.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'bme303-15',
    title: 'Check and improve your dossier',
    minutes: 13,
    goals: [
      'Catch unit, size and sourcing errors in a draft',
      'Replace absolute or advice-giving claims with careful, sourced ones',
      'Test the dossier on a real reader and fix what they stumble on',
    ],
    steps: [
      {
        say: 'A draft is not finished until someone has tried to break it. Today you do that yourself, in three passes, before a friend gets the chance.',
        board: {
          title: 'BME 303 · Lesson 15: Check and improve',
          lines: [
            'Pass 1: facts and sources',
            'Pass 2: numbers and units',
            'Pass 3: wording and the reader',
            'Then fix, and log what you changed',
          ],
        },
      },
      { say: 'Be a skeptic about your own work. Ask of each sentence: would I believe this from a stranger? If not, strengthen it or cut it.' },
      { say: 'Pass one is facts. For each claim ask: where did this come from? If you cannot point to the entry in your source log, find one or cut the claim.' },
      { say: 'Do the passes one at a time. Hunting facts, numbers and wording all at once means you miss things in all three.' },
      { say: 'Any claim that matters, such as a number or a safety statement, should have two independent sources. A manufacturer repeating itself is one source.' },
      {
        say: 'Pass two is numbers. Check the unit, the size and the arithmetic. The commonest slips are a wrong unit and a wrong power of ten.',
        board: {
          title: 'Number checks',
          lines: [
            'Is there a unit, and is it the right one?',
            'Is the size sensible? Estimate it roughly first',
            'Redo the arithmetic a second way',
            'Do the inputs match your source log?',
          ],
        },
      },
      {
        say: 'Pass three is wording. Replace “never” and “always” with what the evidence shows. Keep to description, not advice, and make sentences short.',
        board: {
          title: 'Wording checks',
          lines: [
            'No “will never fail” or “is totally safe”',
            'Say what tests showed, and their limits',
            'Describe the device, never advise a patient',
            'Short sentences; one idea each',
          ],
        },
      },
      {
        lab: {
          title: 'Find the errors in a draft',
          at: 0,
          intro: 'Come to the demonstration table. A student’s draft dossier on a heart stent is spread out with a red pen. Find what is wrong.',
          steps: [
            {
              do: 'Read the materials table',
              see: 'The row for the stent says: Material nitinol, stiffness 40 MPa, source: “internet”.',
            },
            {
              do: 'Judge the source entry',
              ask: 'What is wrong with the source entry “internet”?',
              replies: ['It does not let a reader find or check the fact', 'Internet sources are always wrong', 'It is too long'],
              right: 0,
              why: 'A source must name a title, a date and a link so that anyone can find it. “Internet” cannot be checked. Replace it with the specific page.',
            },
            {
              do: 'Read the claim sentence',
              see: 'It reads: “This stent will never fail and is completely safe.”',
            },
            {
              do: 'Fix the claim',
              ask: 'Which rewrite is best?',
              replies: ['“The stent is the best in the world.”', '“In approval testing the stent met its fatigue targets [S3].”', '“Stents are fine.”'],
              right: 1,
              why: 'It says what was tested, what the result was and where the reader can check. Absolute claims cannot be proven; dated, sourced ones can.',
            },
            {
              do: 'Read the last line',
              see: 'It says: “Patients should choose a drug-eluting stent over a bare one.”',
            },
            {
              do: 'Fix the advice',
              ask: 'What is the problem, and the fix?',
              replies: ['It advises a patient; describe what clinicians weigh instead', 'It is too short; add more adjectives', 'It should be in bold'],
              right: 0,
              why: 'A dossier describes devices and evidence. Choosing a stent for a person is the work of that patient’s clinicians, so the line should say what the evidence shows and what clinicians weigh.',
            },
          ],
          record: 'In your own words: which of the three errors would worry you most in someone else’s report, and why?',
          after: 'Sourcing, sizes and careful wording are what make a short document trustworthy.',
        },
      },
      {
        solve: {
          title: 'Catch the power of ten',
          prompt: 'The draft says a pacemaker with a 1.2 Ah battery drawing 20 µA (0.000020 A) lasts “60 hours”. Using `hours = Ah ÷ A`, how many hours is it really?',
          answer: 60000,
          unit: 'hours',
          accept: ['60,000', '60000 hours'],
          hints: [
            'Hours = 1.2 ÷ 0.000020.',
            '1.2 ÷ 0.00002 = 60,000.',
          ],
          solution: 'Hours = 1.2 Ah ÷ 0.000020 A = 60,000 hours, about 6.8 years. “60 hours” is off by a factor of 1,000, the sort of slip a rough estimate would have caught.',
          after: 'Always estimate first. Ten years is nearly 90,000 hours, so “60 hours” should have looked wrong at once.',
        },
      },
      { say: 'Estimating first is a habit worth keeping. Round the inputs, do the sum in your head, and see if the answer lands in the same neighborhood.' },
      {
        check: {
          ask: 'You compute that a stent strut’s stress is 0.02 MPa, but similar published values are near 200 MPa. What is the best move?',
          replies: ['Keep it, since it looks small and safe', 'Assume the paper is wrong', 'Recheck units and arithmetic, because the size is off by about 10,000 times', 'Remove the unit'],
          right: 2,
          why: 'A gap that large means a unit or arithmetic slip, such as mm and m mixed. Estimate first, compare with published values, and redo the working.',
        },
      },
      {
        say: 'Then try a reader. Give the dossier to a friend who has not taken this class and ask what the device is, what it is made of and how it can fail.',
        board: {
          title: 'The reader test',
          lines: [
            'Pick someone who has not taken this class',
            'Do not explain anything; just watch',
            'Ask them to explain it back in three sentences',
            'Mark every place they frown or ask what a word means',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend says the device “sounds like it was made of magic”. What should you do?',
          replies: ['Tell them they are wrong', 'Add a plain sentence or a labeled sketch where they got lost', 'Delete the section', 'Add more technical words'],
          right: 1,
          why: 'A reader’s confusion is data. The fix is a plainer sentence or a better picture at the exact place the reader lost the thread.',
        },
      },
      { say: 'After each pass, read the page aloud once. Your ear catches clumsy sentences and missing words that your eye slides past.' },
      { say: 'Keep a change log: what you fixed and why. It shows how you work, and in an interview “here is a mistake I caught myself” is a strong answer.' },
      {
        note: {
          prompt: 'Write down the three most important changes you will make to your draft after these three passes.',
          example: 'Fix the unit on stiffness, replace “never fails” with a sourced statement, and add a plain sentence on how a self-expanding stent opens.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your draft is now checked by you and a reader. Next, you finish it, show it, and learn to say what you did on a résumé and in an interview.' },
    ],
    recap: [
      'Check in three passes: facts and sources, numbers and units, then wording and the reader.',
      'Give any claim that matters two independent sources; replace “never” and “always” with what tests showed.',
      'Estimate first, so a power-of-ten slip such as 60 hours against 60,000 hours shows up at once.',
      'Test the dossier on a real reader, fix the places they stumble, and keep a change log.',
    ],
    words: [
      { term: 'peer review', means: 'checking by someone else who can find faults you missed' },
      { term: 'order of magnitude', means: 'a factor of ten, used to judge whether a number is sensible' },
      { term: 'independent sources', means: 'sources that did not simply copy from one another' },
      { term: 'change log', means: 'a short record of what was changed and why' },
    ],
    homework: {
      deed: 'Check your dossier in three passes and test it on a reader',
      how: '1. Pass 1: for every claim, find its entry in your source log. Cut or fix any with none.\n2. Pass 2: check every number for unit, size and arithmetic. Redo each calculation a second way.\n3. Pass 3: remove any “never” or “always” and any advice to patients. Shorten long sentences.\n4. Give the draft to one friend who has not taken this course. Without explaining, ask them to say in three sentences what the device is and how it can fail.\n5. Fix what they got wrong and write a change log of at least five fixes. Save both.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'bme303-16',
    title: 'Finish and show your dossier',
    minutes: 12,
    goals: [
      'Assemble a clean two-page dossier and a one-slide summary',
      'Describe the project honestly on a résumé and in an interview',
      'Name your next steps in biomedical engineering',
    ],
    steps: [
      {
        say: 'You have a checked draft. Today you finish it, say what you did in one honest line, and choose where to go next.',
        board: {
          title: 'BME 303 · Lesson 16: Finish and show',
          lines: [
            'Assemble: two pages and one summary slide',
            'Name it on a résumé, honestly',
            'Tell it in an interview in a minute',
            'Choose your next step',
          ],
        },
      },
      {
        say: 'Assemble in this order: title and one-sentence summary, the materials table, the sketch, how it fails, your number, then the source list.',
        board: {
          title: 'The finished dossier',
          lines: [
            'Page 1: summary, materials table, sketch',
            'Page 2: how it fails, your number, tests and regulators',
            'End: source list with titles, dates and links',
            'Save as a PDF with a clear file name',
          ],
        },
      },
      { say: 'Add a one-slide summary: the device, a picture, the three most important facts and your number. It is what you show when someone has a minute.' },
      { say: 'Keep a copy of the sources too. If someone asks where a number came from a year from now, you can answer in a minute.' },
      { say: 'Give the file a name a stranger would understand, such as “Knee Implant Dossier.pdf”, not “final2 NEW.pdf”. Small things like that are noticed.' },
      { say: 'Now, saying it. A résumé line has an action, what you did and a result. Keep it true and specific. Count your sources, name your number.' },
      {
        say: 'Say it was an independent project. Never suggest you worked at a company or tested a device in a lab. Honest claims survive follow-up questions.',
        board: {
          title: 'Résumé bullets: weak and strong',
          lines: [
            'Weak: Learned about medical devices.',
            'Strong: Wrote a two-page dossier on a knee implant,',
            'citing 8 sources, and calculated that bone carries',
            'only 31% of a load it shares with a titanium stem.',
            'Label it: Independent project, BME 303',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is the best and most honest?',
          replies: ['Expert in all medical devices', 'Worked on implants for a major hospital', 'Wrote a sourced two-page stent dossier (independent project) with a flow calculation', 'Familiar with stuff'],
          right: 2,
          why: 'It says what was done, how big it was and that it was independent. The others are vague or claim experience that did not happen.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 20 to 45 words for your dossier. Begin with a verb, name the device, give a number, and say it was an independent project.',
          starter: 'Interested in medical devices and learning a lot.',
          tests: [
            { name: 'between 20 and 45 words', words: [20, 45] },
            { name: 'begins with an action verb', uses: '^(Wrote|Researched|Built|Calculated|Analyzed|Compiled|Designed|Compared|Produced)\\b' },
            { name: 'includes a figure', uses: '\\d' },
            { name: 'says it was an independent project', uses: 'independent', flags: 'i' },
            { name: 'one sentence', sentences: [1, 1] },
          ],
          hints: [
            'Start with “Wrote” or “Calculated”, then name the device.',
            'Add a figure, such as the number of sources or your calculated result.',
            'Finish with “(independent project)”.',
          ],
          solution: 'Wrote a two-page dossier on a total knee implant, citing 8 sources and calculating that a titanium stem carries about 69% of a shared load (independent project, BME 303).',
          review: 'Look for a strong verb, a concrete device, a real figure and an honest label of the project as independent.',
          after: 'One true, specific line like that is worth ten vague ones.',
        },
      },
      {
        say: 'An interviewer may ask about a project. Prepare a one-minute story: the problem, what you did, a mistake you fixed and the result.',
        board: {
          title: 'A one-minute project story',
          lines: [
            'Problem: I wanted to understand one real device',
            'Action: sourced table, sketch, my own calculation',
            'A catch: I found a unit slip before it went out',
            'Result: a two-page dossier a reader could follow',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What was hard?” Which answer is best?',
          replies: ['Nothing, it was easy', 'I found a power-of-ten error in my battery estimate and fixed it by estimating first', 'I do not remember', 'The interviewer’s question'],
          right: 1,
          why: 'A real mistake you caught and the method that caught it shows honesty and skill. “Nothing” sounds either careless or untrue.',
        },
      },
      { say: 'Before you show it, read it once as a stranger would. Does the first page say clearly what the device is and why it matters?' },
      { say: 'Where next? Courses like BME 301 on signals, 302 on biomechanics and 304 on imaging and regulation. And real exposure to the work itself.' },
      {
        say: 'Hospitals employ biomedical equipment technicians. Device companies hire engineers, quality and regulatory staff. Societies and internships are doors.',
        board: {
          title: 'Next steps',
          lines: [
            'Courses: BME 301, 302, 304 and EXSC 301–302',
            'Join a student chapter of a society such as BMES',
            'Ask a hospital biomed department about shadowing',
            'Look for internships in quality or regulatory work',
            'Read standards summaries and FDA device pages',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your one-minute project story in four short sentences: problem, action, a catch, a result.',
          example: 'I wanted to understand a stent. I built a sourced table and worked out its flow change. I caught a unit slip in my first draft. The final dossier was clear enough for a friend to explain back.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the project, and the course. You can pick a material, test a design, read a failure and tell the story. Keep the dossier, and take it forward.' },
    ],
    recap: [
      'Assemble a two-page PDF with a clear name: summary, table and sketch, then failure, your number, tests and sources, plus a one-slide summary.',
      'A résumé bullet has a verb, a real figure and an honest label; call it an independent project and never claim experience you did not have.',
      'A one-minute interview story covers the problem, what you did, a mistake you caught and the result.',
      'Next steps: BME 301, 302 and 304, a student society, hospital shadowing and internships in quality or regulatory work.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your own work that you can show to others' },
      { term: 'résumé bullet', means: 'one short line that states an action, a size and a result' },
      { term: 'independent project', means: 'work you did on your own, not for an employer or a lab' },
      { term: 'shadowing', means: 'following a professional at work for a short time to see the job' },
    ],
    homework: {
      deed: 'Finish the dossier, add a résumé bullet and show it to one person',
      how: '1. Assemble the final dossier as a clean two-page PDF with a clear file name and your source list at the end.\n2. Make a one-slide summary with the device, a picture, three facts and your number.\n3. Write one résumé bullet and label it as an independent project.\n4. Practice the one-minute story aloud twice.\n5. Show the dossier and tell the story to one person, such as a friend, a teacher or a family member, and write down one thing they asked. Save all files in one folder.',
      link: 'https://www.bmes.org',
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
  {
    ask: 'Weights: strength 4, corrosion 3. Material X scores 5 and 2; material Y scores 3 and 4. Which total is higher?',
    replies: ['Y, 24 to 26', 'X, 26 to 24', 'Both are tied at 25', 'X, 22 to 21'],
    right: 1,
    why: 'X: 5×4 + 2×3 = 26. Y: 3×4 + 4×3 = 24. X leads by two points, close enough that a good team would still test both against the real use.',
  },
  {
    ask: 'A bone plate’s metal yields at 600 MPa and its worst-case stress is 150 MPa. What is the safety factor?',
    replies: ['0.25', '450', '4', '90,000'],
    right: 2,
    why: 'Safety factor = yield strength ÷ working stress = 600 ÷ 150 = 4. Fatigue must still be checked separately.',
  },
  {
    ask: 'A coupon ran 10 million cycles at 250 MPa. An identical coupon with a small scratch cracked after 2 million cycles at the same stress. Why?',
    replies: ['The scratch made the metal stiffer', 'Scratches cool the metal', 'The second coupon was heavier', 'The scratch concentrated stress and started a fatigue crack'],
    right: 3,
    why: 'A scratch is a notch, where stress piles up. A crack starts there and grows each cycle. That is why implants are polished and protected.',
  },
  {
    ask: 'A clinic sets a pacemaker’s output at twice the 1.2 V threshold. Compared with setting it at 1.2 V, how does the energy per pulse change?',
    replies: ['It becomes four times larger', 'It stays the same', 'It doubles', 'It halves'],
    right: 0,
    why: 'Energy goes as voltage squared, so twice the voltage means four times the energy. The margin buys safety at a cost in battery life.',
  },
  {
    ask: 'A new liner was 7.0 mm thick. A retrieved one measures 5.5 mm after 10 years. About how much does it wear a year?',
    replies: ['0.015 mm', '1.5 mm', '0.15 mm', '15 mm'],
    right: 2,
    why: '7.0 − 5.5 = 1.5 mm in 10 years, which is 0.15 mm a year. A rate near this level is where bone loss becomes more likely.',
  },
  {
    ask: 'A delivered bar of titanium carries a heat number that does not match its certificate of conformance. What should you do?',
    replies: ['Use it, since it looks the same', 'Fix the number on the certificate', 'Use it for prototypes only, and say nothing', 'Quarantine it and ask the supplier to resolve the mismatch'],
    right: 3,
    why: 'Traceability depends on the certificate matching the metal. Until it does, you cannot prove the bar meets the standard, so it must not be used.',
  },
  {
    ask: 'A skin electrode sits on intact skin for 8 hours. How does its biocompatibility testing compare with a permanent implant’s?',
    replies: ['It needs the same list of tests', 'It needs a shorter list, since contact is on the surface and limited in time', 'It needs no tests at all', 'It needs a longer list, since skin is delicate'],
    right: 1,
    why: 'ISO 10993-1 scales the tests with what the device touches and for how long. Brief surface contact needs far fewer than a lifelong implant.',
  },
  {
    ask: 'Six implants failed out of 3,000 sold, and all six came from one lot of 100. What is the failure rate inside that lot?',
    replies: ['6%', '0.2%', '60%', '0.06%'],
    right: 0,
    why: '6 ÷ 100 = 6%. The overall rate, 0.2%, hides the pattern. A rate this high inside one lot points to a problem with that lot.',
  },
  {
    ask: 'A simulator sends 120 beats a minute and a monitor reads 126. The service manual limit is plus or minus 2%. What do you do?',
    replies: ['Pass it, since 6 is a small number', 'Raise the limit to 6%', 'Pass it for adult patients only', 'Fail it: the error is 5%, so tag it out of service and record it'],
    right: 3,
    why: '(126 − 120) ÷ 120 = 5%, which is above the 2% limit. A monitor that fails is tagged out of service, and the limit is not yours to change.',
  },
  {
    ask: 'Your dossier draft says, “This stent will never fail.” Which is the best repair?',
    replies: ['Make it bold so it sounds sure', 'Remove the sentence and all sources', 'State what testing showed and its limits, with a cited source', 'Add the word “definitely”'],
    right: 2,
    why: 'Absolute claims cannot be proven. A sentence that says what a test showed, and where the reader can check it, is honest and useful.',
  },
];
