// ANAT 202 — Anatomy & Physiology II. Professor Folasade Adeyemi, the Skeleton Room
// (the Hall of Anatomy, Heartsease). The heart and vessels, blood and immunity, the
// lungs, kidneys and fluid balance, and digestion, metabolism and reproduction — the
// second term of a two-term A&P course. Its stations: 0 the demonstration table (the
// blood-typing card, with Odalys), 1 the skeleton (not needed here), 2 the organ models
// (the heart, the bell-jar lung, the kidney, the digestive tract). The shape of a
// lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything — hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "anat202-1",
    title: "Heart and blood vessels",
    minutes: 13,
    goals: [
      "Trace blood through the four chambers and valves of the heart",
      "Tell arteries, veins and capillaries apart by job and structure",
      "Calculate cardiac output from heart rate and stroke volume",
    ],
    steps: [
      {
        say: "Welcome back. Last term was structure. This term is systems, and we start with the one you cannot live a minute without: the heart.",
        board: {
          title: "ANAT 202 · Lesson 1: Heart and vessels",
          lines: [
            "Four chambers, four valves",
            "The two loops of circulation",
            "Arteries, veins, capillaries",
            "Cardiac output and blood pressure",
          ],
        },
      },
      { say: "The heart is a muscle about the size of your fist. It is really two pumps side by side, and a wall called the septum keeps them apart." },
      {
        say: "The right side receives blood from the body and sends it to the lungs. The left side receives blood from the lungs and sends it to the body.",
        board: {
          title: "The two pumps",
          lines: [
            "Right heart: body to lungs (pulmonary circuit)",
            "Left heart: lungs to body (systemic circuit)",
            "Each side: an atrium (receives) and a ventricle (pumps)",
            "Left ventricle wall is thickest: it drives the body",
          ],
        },
      },
      { say: "Valves keep the blood moving one way. They snap shut when pressure behind them drops. The 'lub-dub' you hear is those valves closing." },
      {
        say: "Follow one drop. It enters the right atrium, crosses the tricuspid valve, fills the right ventricle, then leaves by the pulmonary valve.",
        board: {
          title: "Path of blood through the heart",
          lines: [
            "Vena cava, right atrium, tricuspid valve",
            "Right ventricle, pulmonary valve, pulmonary artery, lungs",
            "Pulmonary veins, left atrium, mitral valve",
            "Left ventricle, aortic valve, aorta, body",
          ],
        },
      },
      {
        check: {
          ask: "A drop of blood has just come back from the lungs, rich in oxygen. Which chamber does it enter first?",
          replies: ["Left atrium", "Right atrium", "Left ventricle", "Right ventricle"],
          right: 0,
          why: "The pulmonary veins bring oxygen-rich blood from the lungs to the left atrium. It then passes the mitral valve to the left ventricle.",
        },
      },
      { say: "One quirk: pulmonary arteries carry oxygen-poor blood and pulmonary veins carry oxygen-rich blood. Arteries lead away from the heart, veins toward it." },
      {
        lab: {
          title: "Tracing blood on the heart model",
          at: 2,
          intro: "Come to the organ models. The heart model opens like a book. We will follow blood through it with a probe.",
          steps: [
            {
              do: "Open the right atrium",
              see: "Two large vessels, the superior and inferior vena cava, drain into it. The wall is thin. A small flap marks the tricuspid valve, with three cusps.",
            },
            {
              do: "Compare the two ventricles",
              ask: "The left ventricle wall is much thicker than the right. Why?",
              replies: ["It pumps blood to the whole body, against more resistance", "It holds more blood than any other chamber", "It sends blood only to the lungs"],
              right: 0,
              why: "The left ventricle must push blood around the entire body. The right only needs to reach the nearby lungs, so its wall is thinner.",
            },
            {
              do: "Find the first branches off the aorta",
              see: "Just above the aortic valve, two small arteries leave and wrap over the heart. These are the coronary arteries. The heart muscle feeds itself first.",
            },
            {
              do: "Block a coronary artery on the model",
              ask: "A clot blocks a coronary artery. What is starved of oxygen?",
              replies: ["The part of the heart muscle that artery feeds", "The lungs", "The valves only"],
              right: 0,
              why: "Heart muscle gets blood from the coronary arteries, not from the blood inside its chambers. A blockage causes a heart attack in the muscle that artery supplies.",
            },
          ],
          record: "In your own words: why can a heart full of blood still suffer from a lack of blood supply?",
          after: "That is the core of cardiology: flow, valves and the heart's own supply.",
        },
      },
      { say: "The heart beats by itself. The SA node, a cluster of cells, fires 60 to 100 times a minute at rest. It signals the AV node, then the ventricles." },
      {
        say: "Now the vessels. Arteries carry blood away under high pressure. Capillaries are the exchange sites. Veins return blood at low pressure.",
        board: {
          title: "Three kinds of vessel",
          lines: [
            "Artery: thick muscular wall, high pressure, away",
            "Capillary: one cell thick, where gas and nutrients swap",
            "Vein: thinner wall, valves stop backflow, toward",
            "Blood pressure: systolic over diastolic (120/80)",
          ],
        },
      },
      { say: "Blood pressure is two numbers. The top, systolic, is the pressure as the ventricles squeeze. The bottom, diastolic, is the pressure as they relax." },
      { say: "In the U.S., normal is under 120 over 80. A top number of 130 or more, or a bottom number of 80 or more, is high, confirmed over several visits." },
      {
        say: "Cardiac output is how much blood the heart pumps each minute. Heart rate is beats per minute. Stroke volume is the blood ejected per beat.",
        board: {
          title: "Cardiac output",
          lines: [
            "CO = heart rate × stroke volume",
            "Heart rate: beats per minute (bpm)",
            "Stroke volume: mL per beat (about 70 at rest)",
            "Example: 70 bpm × 70 mL = 4,900 mL/min",
          ],
        },
      },
      {
        solve: {
          title: "A trained athlete's output",
          prompt: "At rest an athlete's heart beats 50 times a minute and pumps 100 mL per beat. What is her cardiac output in liters per minute?",
          answer: 5,
          unit: "L/min",
          hints: [
            "Cardiac output = heart rate × stroke volume. Multiply 50 by 100 mL.",
            "50 × 100 = 5,000 mL. Convert to liters by dividing by 1,000.",
          ],
          solution: "CO = 50 beats/min × 100 mL/beat = 5,000 mL/min = 5 L/min. A fit heart moves the same blood with fewer, stronger beats.",
          after: "About the same output as an average person at 70 beats a minute. That is what training does.",
        },
      },
      {
        check: {
          ask: "A person's heart rate is 80 beats per minute and her stroke volume is 60 mL. What is her cardiac output?",
          replies: ["1.4 L/min", "4.8 L/min", "140 L/min", "48 L/min"],
          right: 1,
          why: "80 × 60 = 4,800 mL/min, which is 4.8 L/min. If you got 48, you forgot to convert from mL to liters.",
        },
      },
      {
        note: {
          prompt: "Write out the path of one drop of blood from the right atrium back to it, naming each valve.",
          example: "Right atrium, tricuspid valve, right ventricle...",
        },
      },
      { pause: PAUSE },
      { say: "Two pumps, four valves, a loop to the lungs and a loop to the body. If you can say that path from memory, you have the heart." },
    ],
    recap: [
      "The heart is two pumps: the right sends blood to the lungs, the left sends it to the body.",
      "Blood path: atrium, valve, ventricle, valve, artery, and back through veins; the pulmonary vessels are the exception in oxygen content.",
      "Arteries carry blood away under high pressure, capillaries exchange, and veins return it.",
      "Cardiac output = heart rate × stroke volume; blood pressure is systolic over diastolic.",
    ],
    words: [
      { term: "atrium", means: "an upper chamber of the heart that receives blood" },
      { term: "ventricle", means: "a lower chamber of the heart that pumps blood out" },
      { term: "valve", means: "a flap that keeps blood flowing one way" },
      { term: "capillary", means: "the tiniest vessel, one cell thick, where blood exchanges with tissue" },
      { term: "stroke volume", means: "the blood the heart ejects with one beat" },
      { term: "cardiac output", means: "heart rate × stroke volume: blood pumped per minute" },
      { term: "systolic", means: "the top blood pressure number, taken as the ventricles squeeze" },
    ],
    homework: {
      deed: "Measure your pulse at rest and after exercise, and calculate the change",
      how: "Sit quietly for five minutes, then count your pulse at the wrist for 30 seconds and double it. Do 2 minutes of jumping jacks, count again immediately, and again after 2 minutes' rest. Write all three. If you are on a heart medication or told to avoid exertion, just do the resting count. 15 minutes.",
      link: "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "anat202-2",
    title: "Blood and the immune system",
    minutes: 13,
    goals: [
      "Name the parts of blood and what each does",
      "Read an ABO and Rh blood type test",
      "Contrast innate and adaptive immunity and explain a vaccine",
    ],
    steps: [
      {
        say: "Blood is a connective tissue, and a liquid one. About five liters of it runs through an adult, and today you will learn what it is made of.",
        board: {
          title: "ANAT 202 · Lesson 2: Blood and immunity",
          lines: [
            "Plasma and the formed elements",
            "Blood types",
            "Clotting",
            "Innate and adaptive immunity",
          ],
        },
      },
      {
        say: "Spin a tube of blood and it layers. Plasma floats on top, red cells pack the bottom, and white cells and platelets form a thin band between.",
        board: {
          title: "What blood is made of",
          lines: [
            "Plasma, about 55%: water, proteins, salts, hormones",
            "Red blood cells (erythrocytes): carry oxygen on hemoglobin",
            "White blood cells (leukocytes): defense",
            "Platelets: cell fragments that start clotting",
            "Hematocrit: percent of blood volume that is red cells",
          ],
        },
      },
      { say: "Red cells have no nucleus, which leaves room for hemoglobin, the iron-bearing protein that carries oxygen. Each lasts about four months." },
      { say: "Marrow makes new ones all the time. When the kidneys sense low oxygen, they release a hormone, erythropoietin, that tells marrow to speed up." },
      { say: "White cells are the soldiers. Neutrophils eat bacteria. Lymphocytes run the specific defense. Monocytes become macrophages, the big cleaners." },
      {
        check: {
          ask: "A blood sample is spun and the red-cell layer is unusually thin. Which measure is low?",
          replies: ["Hematocrit", "Plasma volume", "Platelet count", "Body temperature"],
          right: 0,
          why: "Hematocrit is the percent of blood that is red cells. A thin red layer means a low hematocrit, as in anemia.",
        },
      },
      {
        say: "When a vessel is cut, three things happen. It squeezes, platelets plug the hole, and a chain of proteins builds a fibrin mesh that locks the plug.",
        board: {
          title: "Stopping a bleed",
          lines: [
            "1. Vessel spasm narrows the vessel",
            "2. Platelets stick and form a plug",
            "3. Clotting factors make fibrin, which seals the plug",
            "A clot is a platelet plug plus fibrin mesh",
          ],
        },
      },
      {
        say: "The ABO system is named for markers on red cells. You also make antibodies against the markers you lack. That is why mismatched blood is dangerous.",
        board: {
          title: "ABO and Rh",
          lines: [
            "Type A: A marker; makes anti-B",
            "Type B: B marker; makes anti-A",
            "Type AB: both markers; makes neither antibody",
            "Type O: no markers; makes both antibodies",
            "Rh+ has the Rh marker; Rh- does not",
          ],
        },
      },
      {
        lab: {
          title: "Reading a blood-typing card",
          at: 0,
          intro: "Back to the demonstration table. Odalys has a blood-typing card: three wells, each with a different test serum. Let's read one.",
          steps: [
            {
              do: "Add a sample drop to each of the three wells",
              see: "The wells are labeled anti-A, anti-B and anti-Rh. Each serum has antibodies that stick to one marker on red cells. Stir each gently.",
            },
            {
              do: "Watch the wells for clumping",
              see: "The anti-A well and the anti-Rh well turn grainy as the red cells clump together. The anti-B well stays smooth and uniformly red.",
            },
            {
              do: "Read the type",
              ask: "Clumping in anti-A and anti-Rh, but not anti-B. What is the blood type?",
              replies: ["A positive", "B positive", "A negative", "O positive"],
              right: 0,
              why: "Clumping with anti-A means the cells carry A markers. Clumping with anti-Rh means they are Rh positive. No clumping with anti-B means no B markers. So it is A positive.",
            },
            {
              do: "Decide on a transfusion",
              ask: "Could this person safely receive type B blood?",
              replies: ["No: they have anti-B antibodies", "Yes, B is universal", "Yes, because they are Rh positive"],
              right: 0,
              why: "A person with type A blood makes anti-B antibodies, and would attack type B red cells. Matching the types before every transfusion prevents that.",
            },
          ],
          record: "In your own words: why does a person with type O blood have both anti-A and anti-B antibodies?",
          after: "Real labs use this exact logic, with automated machines. Type O negative red cells are given in emergencies with no time to test.",
        },
      },
      { say: "Now defense. The immune system works in two layers. The first is innate. It is the same fast response every time, and it needs no training." },
      {
        say: "The second is adaptive. It learns a specific invader and remembers it. B cells make antibodies. T cells attack infected cells or direct the response.",
        board: {
          title: "Two layers of defense",
          lines: [
            "Innate: skin, mucus, phagocytes, fever, inflammation",
            "Fast, general, same every time",
            "Adaptive: B cells (antibodies), T cells",
            "Slower first time, specific, builds memory",
          ],
        },
      },
      { say: "Meet a germ for the first time and adaptive immunity takes a week or more to ramp up. The second time, memory cells answer within days." },
      { say: "That is a vaccine: a safe preview of the germ, or a piece of it, so your memory cells are ready before the real thing, without the illness." },
      {
        solve: {
          title: "Hematocrit from a spun tube",
          prompt: "A centrifuged tube holds 10 mL of blood. The packed red cells fill 4.5 mL. What is the hematocrit, as a percent?",
          answer: 45,
          unit: "%",
          hints: [
            "Hematocrit = red cell volume ÷ total blood volume × 100.",
            "4.5 ÷ 10 = 0.45. Turn that into a percent.",
          ],
          solution: "4.5 mL ÷ 10 mL = 0.45, which is 45%. That is within the usual adult range, roughly 36 to 50%, a little lower in women than in men.",
          after: "This is the quickest blood test there is, and still in use.",
        },
      },
      {
        check: {
          ask: "A child gets chickenpox once and almost never gets it again. Which part of immunity explains this?",
          replies: ["Memory cells of the adaptive response", "Fever, an innate response", "Platelets forming a plug", "The thickness of the skin"],
          right: 0,
          why: "After the first infection, memory B and T cells recognize the virus and respond fast. That adaptive memory is also what vaccines build.",
        },
      },
      {
        explain: {
          ask: "In your own words: what is the difference between innate and adaptive immunity, and which one does a vaccine train?",
          look: ["innate", "adaptive", "memory", "specific"],
          model: "Innate immunity is fast and general, the same every time. Adaptive immunity is slower the first time but specific, and it builds memory. A vaccine trains the adaptive response so memory cells are ready.",
        },
      },
      { pause: PAUSE },
      { say: "Blood carries, clots and defends. Keep all three jobs in mind. Every blood test you read later is asking about one of them." },
    ],
    recap: [
      "Blood is plasma (about 55%) plus red cells, white cells and platelets; hematocrit is the red-cell percent.",
      "Clotting is vessel spasm, a platelet plug, then a fibrin mesh.",
      "ABO type depends on markers on red cells; people make antibodies against the markers they lack.",
      "Innate immunity is fast and general; adaptive immunity (B and T cells) is specific and remembers, which is how vaccines work.",
    ],
    words: [
      { term: "plasma", means: "the liquid part of blood, mostly water with proteins and salts" },
      { term: "hemoglobin", means: "the iron-containing protein in red cells that carries oxygen" },
      { term: "hematocrit", means: "the percent of blood volume made up of red cells" },
      { term: "platelet", means: "a cell fragment that sticks together to plug a cut vessel" },
      { term: "antibody", means: "a protein made by B cells that locks onto one specific marker" },
      { term: "innate immunity", means: "the fast, general first line of defense present from birth" },
      { term: "adaptive immunity", means: "the specific, learned defense by B and T cells that builds memory" },
    ],
    homework: {
      deed: "Find your blood type and check who could give to you",
      how: "Find your blood type from a donor card, a medical record or by asking a parent. If you do not know it, note that and plan to ask at your next checkup. Then draw the ABO chart from today's board and mark which types you could receive red cells from. If you are eligible, look up where to donate blood nearby. 15 minutes.",
      link: "https://www.redcrossblood.org/donate-blood/blood-types.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "anat202-3",
    title: "Lungs, kidneys and fluid balance",
    minutes: 13,
    goals: [
      "Explain how pressure changes move air in and out of the lungs",
      "Describe how the kidney filters blood and makes urine",
      "Explain how lungs and kidneys together keep blood pH steady",
    ],
    steps: [
      {
        say: "Two organs keep the blood clean and balanced, one by breathing and one by filtering. The lungs work in seconds, the kidneys in hours.",
        board: {
          title: "ANAT 202 · Lesson 3: Lungs and kidneys",
          lines: [
            "How we breathe",
            "Gas exchange in the alveoli",
            "The nephron",
            "Blood pH and fluid balance",
          ],
        },
      },
      { say: "Air takes one path: nose, throat, voice box, windpipe, two bronchi, smaller bronchioles, and finally the alveoli, tiny air sacs in clusters." },
      { say: "Alveoli number in the hundreds of millions. Each is wrapped in capillaries, and both walls are one cell thick, so gases cross in a flash." },
      { say: "Each lung is stretchy and sponge-like, and a thin slick membrane lets it slide against the chest wall. You have no muscle in the lung itself." },
      {
        say: "Breathing is a pressure story. The diaphragm, a dome-shaped muscle, contracts and flattens. The chest gets bigger, pressure drops, and air rushes in.",
        board: {
          title: "Inhale and exhale",
          lines: [
            "Inhale: diaphragm contracts, chest volume up, pressure down",
            "Air flows in from higher outside pressure",
            "Quiet exhale: muscles relax, volume down, pressure up",
            "Boyle's law: gas volume up, pressure down",
          ],
        },
      },
      {
        lab: {
          title: "A model lung in a bell jar",
          at: 2,
          intro: "At the organ models there is a glass jar with balloon lungs inside and a rubber sheet across the bottom. Let's breathe with it.",
          steps: [
            {
              do: "Pull the rubber sheet down",
              see: "The balloons fill with air. Pulling down made the jar's space larger, so the pressure inside it fell, and outside air pushed into the balloons.",
            },
            {
              do: "Identify the rubber sheet",
              ask: "What does the rubber sheet stand for in the model?",
              replies: ["The diaphragm", "The windpipe", "The alveoli"],
              right: 0,
              why: "The sheet moves down like the diaphragm does when it contracts. The balloons are the lungs, the jar is the chest, and the tube is the windpipe.",
            },
            {
              do: "Let the sheet spring back up",
              see: "The balloons shrink and air comes out of the tube. At rest, exhaling needs no muscle effort: the lungs and chest wall recoil like a stretched elastic.",
            },
            {
              do: "Predict what a puncture would do",
              ask: "If the jar wall were punctured, what would happen to the balloons?",
              replies: ["They would stop inflating when the sheet is pulled", "They would inflate more easily", "They would stay inflated forever"],
              right: 0,
              why: "A leak lets air in around the balloons, so pulling the sheet no longer drops the pressure. In the body, a punctured chest wall causes a collapsed lung.",
            },
          ],
          record: "In your own words: why does the air come into the lungs, instead of the lungs pulling air in?",
          after: "Air is never pulled. It is pushed in by the higher pressure outside once the chest expands.",
        },
      },
      { say: "In the alveoli, oxygen moves from the air into the blood and carbon dioxide moves out. Each gas moves from where it is crowded to where it is scarce." },
      { say: "Oxygen rides mostly on hemoglobin. Carbon dioxide travels mostly as bicarbonate in plasma. And your urge to breathe responds mainly to carbon dioxide." },
      {
        check: {
          ask: "After holding your breath, carbon dioxide in your blood rises. What does your brainstem do?",
          replies: ["Drives you to breathe harder", "Slows your breathing", "Shuts the alveoli", "Raises your blood oxygen directly"],
          right: 0,
          why: "Sensors detect rising carbon dioxide and a falling blood pH, and the brainstem speeds up breathing. It is negative feedback again.",
        },
      },
      {
        say: "Now the kidneys. Each has about a million nephrons, the working units. Blood is filtered first. Then the body takes back what it needs.",
        board: {
          title: "What a nephron does",
          lines: [
            "Filtration: blood pressure pushes fluid out of the glomerulus",
            "Reabsorption: water, glucose, salts return to the blood",
            "Secretion: extra waste is added to the tubule",
            "Excretion: what remains leaves as urine",
          ],
        },
      },
      { say: "The kidneys filter about 180 liters of fluid a day, and nearly all of it is taken back. You make roughly one to two liters of urine." },
      {
        say: "Hormones tune it. ADH tells the kidney to keep water, so urine is concentrated when you are dehydrated. Aldosterone tells it to keep sodium.",
        board: {
          title: "Fine control",
          lines: [
            "ADH: kidney keeps water, urine more concentrated",
            "Aldosterone: kidney keeps sodium, loses potassium",
            "Kidneys also make erythropoietin and renin",
            "Blood pH normal: 7.35 to 7.45",
          ],
        },
      },
      { say: "Blood pH must stay between 7.35 and 7.45. Lungs adjust it fast by blowing off carbon dioxide, an acid. Kidneys adjust it slowly, via bicarbonate." },
      {
        check: {
          ask: "A frightened person breathes very fast and deep for several minutes, blowing off a lot of carbon dioxide. What happens to blood pH?",
          replies: ["It rises", "It falls", "It stays the same", "It oscillates every breath"],
          right: 0,
          why: "Carbon dioxide behaves as an acid in blood. Blowing off more of it makes blood less acidic, so pH goes up.",
        },
      },
      {
        solve: {
          title: "How much air per minute?",
          prompt: "A resting adult takes 12 breaths a minute, moving 500 mL of air each breath. What is the minute ventilation in liters per minute?",
          answer: 6,
          unit: "L/min",
          hints: [
            "Minute ventilation = breathing rate × tidal volume.",
            "12 × 500 mL = 6,000 mL. Convert to liters.",
          ],
          solution: "12 breaths/min × 500 mL = 6,000 mL/min = 6 L/min. Doubling the rate or the depth would double it.",
          after: "Note: about 150 mL of each breath stays in the windpipe and never reaches the alveoli.",
        },
      },
      {
        note: {
          prompt: "In your own words, trace the path of one breath from your nose to the blood, and name the gases that cross.",
          example: "Air goes through the nose, throat, ...",
        },
      },
      { pause: PAUSE },
      { say: "The lungs work in seconds and the kidneys in hours, but they share one goal: a blood chemistry that stays inside a narrow, safe band." },
    ],
    recap: [
      "Air flows in because the diaphragm enlarges the chest and lowers the pressure inside.",
      "Gas exchange happens in the alveoli by diffusion; breathing rate responds mainly to carbon dioxide.",
      "A nephron filters blood, reabsorbs what is needed, secretes extra waste and makes urine; ADH and aldosterone fine-tune it.",
      "Blood pH is held at 7.35 to 7.45; the lungs adjust it quickly and the kidneys slowly.",
    ],
    words: [
      { term: "alveolus", means: "a tiny air sac in the lung where oxygen and carbon dioxide are exchanged" },
      { term: "diaphragm", means: "the dome-shaped muscle under the lungs that powers breathing" },
      { term: "tidal volume", means: "the air moved in one normal breath, about 500 mL" },
      { term: "nephron", means: "the working unit of the kidney, which filters blood and makes urine" },
      { term: "filtration", means: "pushing fluid out of the blood into the nephron" },
      { term: "ADH", means: "the hormone that makes the kidney hold on to water" },
      { term: "pH", means: "a scale of acidity; blood stays between 7.35 and 7.45" },
    ],
    homework: {
      deed: "Time your breathing and calculate your minute ventilation",
      how: "Sit still for five minutes. Count your breaths for one full minute without thinking about them (ask a friend to count if you can). Multiply your rate by 500 mL for a rough minute ventilation. 10 minutes.",
      link: "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "anat202-4",
    title: "Digestion, metabolism and reproduction",
    minutes: 13,
    goals: [
      "Follow food through the digestive tract and name each organ's job",
      "Explain how the body gets energy from food and count the calories",
      "Outline the male and female reproductive systems and the menstrual cycle",
    ],
    steps: [
      {
        say: "Last lesson of the course. Today, how a sandwich becomes you: digestion, metabolism and the systems that make a new generation.",
        board: {
          title: "ANAT 202 · Lesson 4: Fuel and family",
          lines: [
            "The digestive tract",
            "Metabolism and ATP",
            "Counting calories",
            "Reproductive systems",
          ],
        },
      },
      { say: "Digestion is two kinds of work. Mechanical: chewing and churning break food up. Chemical: enzymes split it into molecules small enough to absorb." },
      {
        say: "It starts in the mouth. Teeth tear the food and saliva wets it. An enzyme in saliva, amylase, starts breaking starch into sugars. Then you swallow.",
        board: {
          title: "Food's path",
          lines: [
            "Mouth: chewing, saliva, amylase starts starch",
            "Esophagus: peristalsis, waves of muscle push food",
            "Stomach: acid and pepsin start protein; churns to chyme",
            "Small intestine: most digestion and absorption",
            "Large intestine: water absorbed, waste formed",
          ],
        },
      },
      { say: "The stomach is acidic, about pH 1.5 to 3.5. Acid kills many germs and unfolds proteins so pepsin can cut them. Mucus protects the stomach itself." },
      { say: "The small intestine, about six meters long, does the real work. Bile from the liver and enzymes like lipase from the pancreas pour in. Villi absorb." },
      {
        lab: {
          title: "Following a bite through the tract model",
          at: 2,
          intro: "At the organ models, the digestive tract lies unrolled on a tray with each organ labeled. Follow one bite from mouth to end.",
          steps: [
            {
              do: "Start at the mouth and esophagus",
              ask: "Where does chemical digestion of starch begin?",
              replies: ["In the mouth, with saliva", "In the stomach", "In the large intestine"],
              right: 0,
              why: "Saliva contains amylase, which starts breaking starch down. Chew a cracker for a while and it starts to taste faintly sweet.",
            },
            {
              do: "Find the liver and gallbladder",
              see: "The liver sits on the right. The gallbladder tucked under it stores bile and squirts it into the first part of the small intestine to help with fat.",
            },
            {
              do: "Look at the lining of the small intestine",
              ask: "The small intestine's lining is folded into villi. Why?",
              replies: ["To increase the surface for absorption", "To grind food", "To make stomach acid"],
              right: 0,
              why: "Folds and tiny projections multiply the surface area by many times. More surface means more nutrients absorbed.",
            },
            {
              do: "Follow what is left to the large intestine",
              see: "What remains is mostly water, fiber and bacteria. The large intestine absorbs the water and the rest is formed into stool.",
            },
          ],
          record: "In your own words: what is the difference between what bile does to fat and what pancreatic lipase does?",
          after: "Bile emulsifies fat into tiny droplets. Lipase then chemically cuts those droplets. Both are needed.",
        },
      },
      {
        say: "Absorbed nutrients feed metabolism, the sum of all your cells' chemistry. Cells burn glucose with oxygen to make ATP, the energy currency.",
        board: {
          title: "Cellular energy",
          lines: [
            "Glucose + oxygen gives CO2 + water + ATP",
            "About 30 to 32 ATP per glucose",
            "Energy in food (kcal per gram):",
            "Carbohydrate 4 · protein 4 · fat 9",
            "Alcohol 7 (not a nutrient)",
          ],
        },
      },
      {
        check: {
          ask: "You add bile to a drop of oil in water and the oil breaks into tiny droplets. Which job of bile does this show?",
          replies: ["Emulsifying fat", "Digesting protein", "Absorbing water", "Killing germs in the stomach"],
          right: 0,
          why: "Bile does not chemically cut fat. It emulsifies it into tiny droplets, so pancreatic lipase has far more surface to work on.",
        },
      },
      { say: "Insulin, from last term, is the traffic cop. Glucose in excess is stored as glycogen in the liver and muscle, and past that, as fat." },
      {
        solve: {
          title: "Calories in a snack",
          prompt: "A snack bar label says 20 g of carbohydrate, 10 g of fat and 5 g of protein. Using 4, 9 and 4 kcal per gram, how many kilocalories does it hold?",
          answer: 190,
          unit: "kcal",
          hints: [
            "Multiply each amount by its energy per gram, then add them.",
            "20 × 4 = 80 and 5 × 4 = 20. Fat is 10 × 9.",
          ],
          solution: "Carbohydrate 20 × 4 = 80 kcal. Fat 10 × 9 = 90 kcal. Protein 5 × 4 = 20 kcal. Total 80 + 90 + 20 = 190 kcal.",
          after: "A food label's Calories are really kilocalories. Fat is dense: nine per gram, more than twice the others.",
        },
      },
      {
        check: {
          ask: "A meal has 30 g of fat and nothing else. Roughly how much energy does it hold?",
          replies: ["270 kcal", "120 kcal", "30 kcal", "900 kcal"],
          right: 0,
          why: "Fat gives 9 kcal per gram, so 30 × 9 = 270 kcal. 120 would be 30 g of carbohydrate or protein at 4 kcal per gram.",
        },
      },
      {
        say: "Now the reproductive systems. Both make sex cells, called gametes, and each also makes hormones. The male testes make sperm and testosterone.",
        board: {
          title: "Male system",
          lines: [
            "Testes: make sperm and testosterone",
            "Scrotum holds them cooler than body temperature",
            "Epididymis stores sperm · vas deferens carries it",
            "Seminal vesicles and prostate add fluid",
            "Urethra: the exit",
          ],
        },
      },
      {
        say: "The ovaries release an egg about monthly and make estrogen and progesterone. The egg travels down a uterine tube, where fertilization usually happens.",
        board: {
          title: "Female system",
          lines: [
            "Ovaries: eggs, estrogen, progesterone",
            "Uterine tube: where fertilization usually occurs",
            "Uterus: where an embryo implants and grows",
            "Cervix: the neck of the uterus · vagina: the canal",
          ],
        },
      },
      { say: "The menstrual cycle averages about 28 days, though cycles vary. A surge of LH triggers ovulation near the middle. With no pregnancy, the lining sheds." },
      { say: "If an egg is fertilized, the embryo implants in the lining about a week later. A full pregnancy lasts about 40 weeks, counted from the last period." },
      {
        explain: {
          ask: "In your own words: what happens to a bite of bread from the mouth to the point where nutrients enter the blood?",
          look: ["saliva", "stomach", "small intestine", "absorb"],
          model: "In the mouth chewing and amylase begin on the starch. The stomach churns it with acid. In the small intestine, bile and pancreatic enzymes finish digestion, and the villi absorb the nutrients into the blood.",
        },
      },
      { pause: PAUSE },
      { say: "That is the end of the tour. Next, you will see these systems fail in pathophysiology, and then see what drugs do to them." },
    ],
    recap: [
      "Digestion is mechanical and chemical: mouth, stomach, then mostly the small intestine, where villi absorb nutrients.",
      "Cells burn glucose with oxygen to make ATP; carbohydrate and protein give 4 kcal per gram and fat 9.",
      "Testes make sperm and testosterone; ovaries release an egg about monthly and make estrogen and progesterone.",
      "The menstrual cycle averages about 28 days, with ovulation near the middle; fertilization usually happens in the uterine tube.",
    ],
    words: [
      { term: "enzyme", means: "a protein that speeds up a chemical reaction, like amylase in saliva" },
      { term: "peristalsis", means: "waves of muscle that push food along the digestive tract" },
      { term: "villi", means: "tiny folds in the small intestine that increase absorption" },
      { term: "bile", means: "a liquid from the liver that breaks fat into tiny droplets" },
      { term: "metabolism", means: "all the chemical reactions in the body's cells" },
      { term: "ATP", means: "the molecule cells use as immediate energy" },
      { term: "gamete", means: "a sex cell: sperm or egg" },
    ],
    homework: {
      deed: "Read a food label and work out its calories from the grams",
      how: "Pick any packaged food. Write the grams of carbohydrate, fat and protein per serving. Multiply by 4, 9 and 4 and add them. Compare your total with the Calories printed on the label (it may differ a little because of rounding and fiber). Do it for two foods. 15 minutes.",
      link: "https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "anat202-5",
    title: "Practice: reading the heart's numbers",
    minutes: 12,
    goals: [
      "Calculate pulse pressure and mean arterial pressure from a reading",
      "Work out stroke volume and ejection fraction from heart volumes",
      "Catch the usual mistakes in cardiac arithmetic before you trust a number",
    ],
    steps: [
      {
        say: "Unit one gave you the heart's parts. Now you work with its numbers, the way nurses, trainers and paramedics read them every day.",
        board: {
          title: "ANAT 202 · Lesson 5: The heart's numbers",
          lines: [
            "Pulse pressure and mean pressure",
            "Stroke volume and ejection fraction",
            "Cardiac output again",
            "Catching your own mistakes",
          ],
        },
      },
      { say: "Start with blood pressure. You know the two numbers, systolic over diastolic. Two more numbers come out of them." },
      {
        say: "Pulse pressure is the gap between the two. Mean arterial pressure, or MAP, is the average pressure pushing blood through your organs.",
        board: {
          title: "Two numbers from a reading",
          lines: [
            "Pulse pressure = systolic − diastolic",
            "MAP ≈ diastolic + (pulse pressure ÷ 3)",
            "Worked case: 120/80",
            "Pulse pressure = 40 · MAP = 80 + 13 = 93",
          ],
        },
      },
      { say: "Why not a plain average? The heart spends about two thirds of each beat relaxed, so diastole counts for more and MAP sits nearer the bottom number." },
      { say: "Many hospitals watch for a MAP below about 65 in a very sick patient. Below that, the kidneys and brain may not get enough flow." },
      {
        solve: {
          title: "MAP from a reading",
          prompt: "A patient's blood pressure is 150/90. What is the mean arterial pressure? Use diastolic plus one third of the pulse pressure.",
          answer: 110,
          unit: "mmHg",
          tolerance: 0.5,
          hints: [
            "First find the pulse pressure: systolic minus diastolic.",
            "150 − 90 = 60. One third of 60 is 20. Add that to the diastolic number.",
          ],
          solution: "Pulse pressure = 150 − 90 = 60. One third is 20. MAP = 90 + 20 = 110 mmHg.",
          after: "Sense check: 110 sits between 90 and 150, nearer the bottom. It passes.",
        },
      },
      { say: "That sense check is a habit worth building. A MAP must land between the two pressures, and closer to the lower one. If it does not, you slipped." },
      {
        say: "Now the pump's efficiency. A filled left ventricle holds the end-diastolic volume. After the beat some blood stays: the end-systolic volume.",
        board: {
          title: "Stroke volume and ejection fraction",
          lines: [
            "SV = end-diastolic volume − end-systolic volume",
            "EF = SV ÷ end-diastolic volume × 100",
            "Worked case: filled 120 mL, 50 mL left behind",
            "SV = 70 mL · EF = 70 ÷ 120 ≈ 58%",
            "A healthy EF is roughly 50 to 70%",
          ],
        },
      },
      { say: "A low ejection fraction means too small a share of the blood is ejected. That is one sign of heart failure. It does not mean the heart has stopped." },
      {
        check: {
          ask: "A ventricle fills to 140 mL and 84 mL remains after the beat. What is the ejection fraction?",
          replies: ["60%", "40%", "56%", "84%"],
          right: 1,
          why: "Stroke volume = 140 − 84 = 56 mL. EF = 56 ÷ 140 = 0.40, or 40%. If you said 60%, you divided by the leftover volume instead of the filled volume.",
        },
      },
      {
        say: "Three mistakes show up again and again. Mixing milliliters and liters. Picking the wrong two numbers. And dividing by the wrong volume.",
        board: {
          title: "Check every cardiac calculation",
          lines: [
            "1. Write the units beside every number",
            "2. Pick the right pair: top and bottom, filled and left",
            "3. Do the sense check: is it a possible human number?",
            "Resting cardiac output: about 4 to 8 L/min",
          ],
        },
      },
      {
        lab: {
          title: "A leaky valve on the heart model",
          at: 2,
          intro: "Come to the heart model. We have fitted the mitral valve with a loose flap, so it leaks. Squeeze the left ventricle and watch.",
          steps: [
            {
              do: "Squeeze the left ventricle by hand",
              see: "Dyed fluid shoots into the aorta, but a second jet squirts backward through the loose flap into the left atrium.",
            },
            {
              do: "Follow the backward jet",
              ask: "With a leaky mitral valve, what happens to some of the blood each beat?",
              replies: ["It flows backward into the left atrium", "All of it enters the aorta", "It crosses into the right ventricle"],
              right: 0,
              why: "A valve that does not close lets blood leak backward when the ventricle squeezes. Part of the stroke volume goes the wrong way.",
            },
            {
              do: "Watch the left atrium fill",
              ask: "The left atrium is overfilled. Where does blood back up behind it?",
              replies: ["Into the legs, through the vena cava", "Into the lungs, through the pulmonary veins", "Into the coronary arteries"],
              right: 1,
              why: "The left atrium receives blood from the pulmonary veins, so pressure backs up into the lungs. That is why such patients get short of breath.",
            },
            {
              do: "Compare the forward flow",
              see: "The ventricle works as hard as ever, but less of each beat goes out to the body. The forward stroke volume is smaller than it looks.",
            },
          ],
          record: "In your own words: why can a leaking valve make a person breathless when the problem is in the heart?",
          after: "A clinician hears this as a murmur through a stethoscope. You now know what it means.",
        },
      },
      { say: "Heart rate has its own traps. Count for at least 30 seconds and double it, and use two fingers on the wrist. Your thumb has a pulse of its own." },
      { say: "Last piece: cardiac output again, but now from volumes instead of a given stroke volume. It takes two steps, and the first one is easy to skip." },
      {
        solve: {
          title: "Output from volumes",
          prompt: "A heart fills to 130 mL and ejects down to 65 mL left behind. The heart rate is 70 beats a minute. What is the cardiac output in liters per minute?",
          answer: 4.55,
          unit: "L/min",
          tolerance: 0.05,
          hints: [
            "Find the stroke volume first: filled volume minus the volume left behind.",
            "SV = 65 mL. Multiply by 70 beats, then divide by 1,000 for liters.",
          ],
          solution: "SV = 130 − 65 = 65 mL. CO = 65 × 70 = 4,550 mL/min = 4.55 L/min. That is inside the usual resting range.",
          after: "Two steps, one sense check. That is the whole method.",
        },
      },
      {
        check: {
          ask: "A student gets a resting cardiac output of 0.5 L/min. What should she do first?",
          replies: ["Report it as a finding", "Check her units for a mL and liter slip", "Assume the patient is very sick", "Round it up to 5"],
          right: 1,
          why: "A resting output near 0.5 L/min is not a living human number, so the first suspect is a unit or arithmetic slip. Rounding to 5 would hide the error.",
        },
      },
      {
        note: {
          prompt: "Write your own three-step checklist for any cardiac calculation, in your own words.",
          example: "1. Units next to every number...",
        },
      },
      { pause: PAUSE },
      { say: "When a number looks strange, a good clinician checks the patient and the measurement before believing it. A loose cuff can fake a reading." },
      { say: "Numbers are how the heart talks to a clinician. Learn to read them, and learn to doubt them just enough to check." },
    ],
    recap: [
      "Pulse pressure = systolic − diastolic; MAP ≈ diastolic + one third of the pulse pressure, and it must sit between the two pressures.",
      "Stroke volume = filled volume − leftover volume; ejection fraction = stroke volume ÷ filled volume, healthy at about 50 to 70%.",
      "A leaking valve sends part of each beat backward and backs pressure up behind it.",
      "Always write units, pick the right pair of numbers and sense-check: resting cardiac output is about 4 to 8 L/min.",
    ],
    words: [
      { term: "pulse pressure", means: "systolic minus diastolic pressure" },
      { term: "MAP", means: "mean arterial pressure: the average pressure driving blood through organs" },
      { term: "end-diastolic volume", means: "the blood in a ventricle just before it squeezes" },
      { term: "end-systolic volume", means: "the blood left in a ventricle after it squeezes" },
      { term: "ejection fraction", means: "the share of the filled volume ejected in one beat" },
      { term: "murmur", means: "the extra sound of blood through a leaky or narrowed valve" },
    ],
    homework: {
      deed: "Build a heart-numbers practice sheet with formulas and check it by hand",
      how: "1. Open a spreadsheet (Excel or Google Sheets). 2. In columns, enter six made-up blood pressure readings such as 118/76, 134/86, 150/90, 100/60, 160/95, 124/82. 3. Add a column for pulse pressure and one for MAP, using formulas (=B2-C2 and =C2+(B2-C2)/3). 4. Add three rows of filled and leftover volumes and a formula for ejection fraction. 5. Work two rows by hand to prove the formulas. Save the sheet. About 25 minutes.",
      link: "https://medlineplus.gov/highbloodpressure.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "anat202-6",
    title: "Practice: transfusion matches and immune cases",
    minutes: 12,
    goals: [
      "Decide which red-cell types a recipient can safely receive",
      "Read two blood-typing cards and name the type",
      "Tell a first immune response from a second one and explain a booster",
    ],
    steps: [
      {
        say: "In unit one you read a typing card. Today you use the result: who can give to whom, and why a second exposure acts faster than a first.",
        board: {
          title: "ANAT 202 · Lesson 6: Matches and memory",
          lines: [
            "One rule for transfusions",
            "Two more cards to read",
            "Rh and pregnancy",
            "First and second immune response",
          ],
        },
      },
      { say: "Do not memorize a donor chart. It is easy to get one cell wrong, and one wrong cell matters. Use a single rule and work it out each time." },
      {
        say: "The rule: the red cells you give must not carry a marker the recipient already has antibodies against. Start from the recipient, not the donor.",
        board: {
          title: "The one rule for red cells",
          lines: [
            "Recipient A has anti-B: no B or AB cells",
            "Recipient B has anti-A: no A or AB cells",
            "Recipient AB has neither: any ABO type",
            "Recipient O has both: only O cells",
            "Rh-negative recipients get Rh-negative cells",
          ],
        },
      },
      { say: "Worked case. The recipient is B positive. Anti-A rules out A and AB cells. That leaves B and O, and a positive recipient takes either Rh." },
      { say: "So B positive can safely receive red cells from four types: B positive, B negative, O positive and O negative." },
      {
        solve: {
          title: "Who can give to AB negative?",
          prompt: "A patient is AB negative. Of the eight common blood types, how many could safely give red cells to this patient?",
          answer: 4,
          unit: "types",
          hints: [
            "AB has no anti-A or anti-B, so any ABO type passes. But the patient is Rh negative.",
            "Only Rh-negative cells are allowed: A negative, B negative, AB negative and O negative.",
          ],
          solution: "The ABO side allows all four groups. The Rh side allows only Rh-negative donors. That leaves A−, B−, AB− and O−: four types.",
          after: "Notice that you only had to run the rule once for each half of the type.",
        },
      },
      {
        check: {
          ask: "A patient is type O positive. Which donor's red cells are safe?",
          replies: ["A positive", "B negative", "O negative", "AB positive"],
          right: 2,
          why: "Type O people have both anti-A and anti-B, so only O cells are safe. O negative works, as O positive would too. A, B and AB cells would be attacked.",
        },
      },
      { say: "Hospitals do not rely on memory. They type and cross-match the blood, and two staff check the unit against the patient's wristband." },
      {
        lab: {
          title: "Two unknown typing cards",
          at: 0,
          intro: "Back at the demonstration table, Odalys has two cards from unknown samples. Read each one the way you read the first.",
          steps: [
            {
              do: "Read card one: all three wells are grainy",
              ask: "Anti-A, anti-B and anti-Rh all clumped. What is the type?",
              replies: ["O positive", "AB positive", "AB negative"],
              right: 1,
              why: "Clumping with anti-A and anti-B means both markers are present, and clumping with anti-Rh means Rh positive. That is AB positive.",
            },
            {
              do: "Read card two: no well clumps",
              ask: "Nothing clumped in any well. What is the type?",
              replies: ["A negative", "B positive", "O negative"],
              right: 2,
              why: "No clumping means no A marker, no B marker and no Rh marker. That is O negative.",
            },
            {
              do: "Think about card two as a donor",
              ask: "Which recipients could safely receive card two's red cells?",
              replies: ["Only other type O", "Only Rh-negative AB", "Any recipient, which is why it is used in emergencies"],
              right: 2,
              why: "O negative cells carry no A, B or Rh marker, so no recipient's antibodies find a target. That is why emergency teams reach for it when there is no time to type.",
            },
          ],
          record: "In your own words: why is O negative the emergency choice, and why is it not used all the time?",
          after: "It is in short supply, and it is saved for those who cannot wait for a match.",
        },
      },
      { say: "Rh matters in pregnancy too. An Rh-negative mother carrying an Rh-positive baby can make anti-Rh antibodies if the baby's cells reach her." },
      {
        say: "The first baby is usually fine. A later Rh-positive baby can be attacked. Doctors prevent this with an injection of anti-Rh antibodies.",
        board: {
          title: "Rh and pregnancy",
          lines: [
            "Mother Rh−, baby Rh+: her blood may make anti-Rh",
            "First baby is usually not harmed",
            "A later Rh+ baby can be attacked",
            "Prevention: an anti-Rh injection in pregnancy and after birth",
          ],
        },
      },
      { say: "That is why every pregnancy starts with a blood type test. The prevention works well, and it only works if someone checks." },
      {
        say: "Now the immune response over time. A first exposure to a germ is slow, a week or more. A second exposure meets memory cells and is much faster.",
        board: {
          title: "First and second response",
          lines: [
            "First exposure: slow start, a week or more",
            "Second exposure: memory cells, a fast and larger rise",
            "A booster dose is a planned second exposure",
            "Innate defenses, such as fever, act at once both times",
          ],
        },
      },
      {
        check: {
          ask: "A child's second dose of a vaccine raises antibodies faster and higher than the first dose did. Why?",
          replies: ["Her skin got thicker", "Memory cells from dose one respond quickly", "Her platelets remember the vaccine", "Her red cells changed type"],
          right: 1,
          why: "Dose one trains B and T cells and leaves memory cells. Dose two meets them already primed, so the response is quicker and bigger.",
        },
      },
      {
        solve: {
          title: "Plasma volume",
          prompt: "An adult has 5 liters of blood and a hematocrit of 40%. Taking the rest as plasma, how many liters of plasma does she have?",
          answer: 3,
          unit: "L",
          hints: [
            "40% of the blood is red cells. What share is left?",
            "60% of 5 liters.",
          ],
          solution: "Red cells fill 40% of 5 L = 2 L. The rest, 5 − 2 = 3 L, is plasma. (The thin band of white cells and platelets is under 1% and is ignored here.)",
          after: "A quick check: 3 of 5 liters is 60%, which matches the plasma share.",
        },
      },
      {
        note: {
          prompt: "Make your own transfusion table from the one rule: for each ABO type, list who can give red cells to it.",
          example: "A can receive A and O...",
        },
      },
      { pause: PAUSE },
      { say: "A real transfusion team also watches the patient. Fever, chills or back pain during a transfusion are reasons to stop it and call for help at once." },
      { say: "Match the markers, respect the memory. Those two ideas explain most of what a blood bank and a vaccine clinic do all day." },
    ],
    recap: [
      "A transfusion is safe when the donor's red cells carry no marker the recipient has antibodies against; work it from the recipient.",
      "No clumping in any well is O negative, which is why it is the emergency red cell; clumping in all three wells is AB positive.",
      "An Rh-negative mother can make anti-Rh antibodies against an Rh-positive baby, and an anti-Rh injection prevents it.",
      "A second exposure meets memory cells and acts faster and harder; a booster is a planned second exposure.",
    ],
    words: [
      { term: "cross-match", means: "a lab test that checks a donor's blood against the patient's before transfusion" },
      { term: "universal donor", means: "type O negative: red cells with no A, B or Rh marker" },
      { term: "anti-Rh injection", means: "a shot given to Rh-negative mothers to prevent antibodies against an Rh-positive baby" },
      { term: "memory cell", means: "a long-lived B or T cell that answers a known germ fast" },
      { term: "booster", means: "a later vaccine dose that raises protection through the memory response" },
    ],
    homework: {
      deed: "Make a transfusion flash deck and quiz one person with it",
      how: "1. Write the one rule on a sheet of paper. 2. On eight index cards or paper slips, write a recipient type on the front (A+, A−, B+, B−, AB+, AB−, O+, O−). 3. On the back, list the types that can give red cells to it, worked out from the rule. 4. Quiz a friend or family member with the fronts and mark them. 5. Keep the deck and write their score. About 25 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "anat202-7",
    title: "Practice: breathing, blood pH and the kidney",
    minutes: 13,
    goals: [
      "Calculate alveolar ventilation and see why shallow breathing is inefficient",
      "Name the four acid-base states from a pH, a carbon dioxide and a bicarbonate",
      "Do the arithmetic of kidney filtration and reabsorption",
    ],
    steps: [
      {
        say: "This lesson is about reading numbers from the lungs and kidneys. These are the numbers a respiratory therapist or a nurse sees every shift.",
        board: {
          title: "ANAT 202 · Lesson 7: Lungs, pH and kidney",
          lines: [
            "Alveolar ventilation",
            "Reading acid-base numbers",
            "Filtration and reabsorption arithmetic",
            "Check your work",
          ],
        },
      },
      { say: "In unit one you found minute ventilation. But not all that air reaches the alveoli. About 150 mL of each breath only fills the windpipe." },
      {
        say: "That air is called dead space. Alveolar ventilation is what really counts: breathing rate times the tidal volume minus the dead space.",
        board: {
          title: "Alveolar ventilation",
          lines: [
            "Dead space ≈ 150 mL a breath",
            "Alveolar ventilation = rate × (tidal volume − 150)",
            "Case A: 12 breaths × 500 mL: 12 × 350 = 4,200 mL/min",
            "Case B: 24 breaths × 250 mL: 24 × 100 = 2,400 mL/min",
            "Both move 6 L/min in total",
          ],
        },
      },
      { say: "Look at case B. Same total air as case A, but far less reaches the alveoli. Fast, shallow breathing wastes most of every breath." },
      {
        solve: {
          title: "Alveolar ventilation",
          prompt: "A patient takes 20 breaths a minute with a tidal volume of 300 mL. Dead space is 150 mL. What is the alveolar ventilation in liters per minute?",
          answer: 3,
          unit: "L/min",
          hints: [
            "Subtract the dead space from the tidal volume first: 300 − 150.",
            "150 mL × 20 breaths = 3,000 mL. Convert to liters.",
          ],
          solution: "Effective volume = 300 − 150 = 150 mL. 150 × 20 = 3,000 mL/min = 3 L/min. His minute ventilation is 6 L, but only half of it counts.",
          after: "That is why a clinician watches the depth of breathing, not just the rate.",
        },
      },
      {
        say: "Now acid-base. You need three numbers: pH, carbon dioxide pressure and bicarbonate. The lungs control the carbon dioxide, the kidneys the bicarbonate.",
        board: {
          title: "Normal blood values",
          lines: [
            "pH 7.35 to 7.45",
            "Carbon dioxide (PaCO2): 35 to 45 mmHg",
            "Bicarbonate (HCO3): 22 to 26 mEq/L",
            "pH below 7.35 = acidosis · above 7.45 = alkalosis",
          ],
        },
      },
      {
        say: "Method: read the pH first. Then find the number that explains it. High carbon dioxide is acid from the lungs. Low bicarbonate is acid from metabolism.",
        board: {
          title: "Four states, one method",
          lines: [
            "Low pH + high CO2: respiratory acidosis",
            "Low pH + low HCO3: metabolic acidosis",
            "High pH + low CO2: respiratory alkalosis",
            "High pH + high HCO3: metabolic alkalosis",
          ],
        },
      },
      {
        check: {
          ask: "Blood pH is 7.30, carbon dioxide is 58 mmHg and bicarbonate is 24. Which state is this?",
          replies: ["Metabolic acidosis", "Respiratory acidosis", "Respiratory alkalosis", "Normal"],
          right: 1,
          why: "The pH is low, so it is acidosis. Bicarbonate is normal, but carbon dioxide is high, so the lungs are the cause: respiratory acidosis.",
        },
      },
      {
        check: {
          ask: "Blood pH is 7.29, carbon dioxide is 39 mmHg and bicarbonate is 15. Which state is this?",
          replies: ["Respiratory acidosis", "Respiratory alkalosis", "Metabolic alkalosis", "Metabolic acidosis"],
          right: 3,
          why: "Low pH means acidosis. Carbon dioxide is normal, but bicarbonate is low, so the cause is metabolic: metabolic acidosis.",
        },
      },
      { say: "A memory aid is ROME: Respiratory Opposite, Metabolic Equal. In respiratory states pH and CO2 move opposite; in metabolic ones pH and HCO3 agree." },
      { say: "The body fights back. In respiratory problems the kidneys slowly adjust bicarbonate. In metabolic ones the lungs quickly change their breathing." },
      {
        lab: {
          title: "Following fluid through the kidney model",
          at: 2,
          intro: "At the organ models, the kidney is cut open with one nephron drawn large beside it. Follow the fluid from filter to urine.",
          steps: [
            {
              do: "Find the glomerulus and the cup around it",
              see: "A knot of capillaries sits in a cup. Blood pressure pushes water and small molecules into the cup. Blood cells and big proteins stay in the vessel.",
            },
            {
              do: "Check what the filter should keep",
              ask: "A urine test finds large amounts of protein. What is the likely meaning?",
              replies: ["The filter may be leaking", "The patient drank too much water", "The bladder is making protein"],
              right: 0,
              why: "A healthy glomerulus holds protein back. Protein in the urine means the filter may be damaged, and it needs a clinician's follow-up.",
            },
            {
              do: "Follow the tubule",
              see: "Along the tube, nearly all the water, the glucose and most of the salts are taken back into capillaries wrapped around it.",
            },
            {
              do: "Predict the glucose",
              ask: "Why does normal urine contain almost no glucose?",
              replies: ["The tubule reabsorbs it back into the blood", "The glomerulus does not filter it", "The liver removes it first"],
              right: 0,
              why: "Glucose is filtered, but the tubule takes it all back. Glucose in urine shows up when the blood level is so high that the tubule is overwhelmed, as in uncontrolled diabetes.",
            },
          ],
          record: "In your own words: name two things a healthy filter keeps in the blood, and say what it means if one appears in urine.",
          after: "A urinalysis is an inexpensive test because the kidney does so much sorting for it.",
        },
      },
      {
        solve: {
          title: "How much is reabsorbed?",
          prompt: "A kidney filters 180 liters a day and the patient makes 1.8 liters of urine. What percent of the filtered fluid is reabsorbed?",
          answer: 99,
          unit: "%",
          hints: [
            "Reabsorbed = filtered − urine. That is 180 − 1.8.",
            "178.2 ÷ 180 = 0.99. Turn that into a percent.",
          ],
          solution: "180 − 1.8 = 178.2 L is reabsorbed. 178.2 ÷ 180 = 0.99, which is 99%.",
          after: "So 1% of a day's filtration makes the urine. The tubule does the real work.",
        },
      },
      { say: "Fluid balance connects to all this. A kidney that loses its bicarbonate, or cannot clear acid, drags the blood pH down over hours or days." },
      { say: "In a hospital these numbers come from an arterial blood gas, a blood sample drawn from an artery and read by a machine within minutes." },
      { say: "Check your work the same way every time. Do the answers fall in a human range? Did you pick the right pair of numbers? Did you convert units?" },
      {
        explain: {
          ask: "In your own words: why can a person breathing fast and shallow still be short of oxygen, and how would you spot it from the numbers?",
          look: ["dead space", "alveoli", "depth", "tidal volume"],
          model: "Each breath's first 150 mL only fills the windpipe. If breaths are shallow, most of each one is wasted dead space, so alveolar ventilation is low even when the breathing rate is high. You see it by subtracting dead space from tidal volume.",
        },
      },
      { pause: PAUSE },
      { say: "Fast and shallow is not the same as well ventilated, and a low pH always has a cause you can name. Those two habits will serve you for years." },
    ],
    recap: [
      "Alveolar ventilation = rate × (tidal volume − about 150 mL of dead space), so shallow breathing wastes most of each breath.",
      "Read pH first, then find the cause: CO2 points to the lungs, bicarbonate to metabolism.",
      "Protein in urine can mean a leaking filter, and glucose in urine can mean blood sugar so high the tubule is overwhelmed.",
      "The kidneys reabsorb about 99% of what they filter; check every answer for units and a human range.",
    ],
    words: [
      { term: "dead space", means: "air in the windpipe and bronchi that never reaches the alveoli" },
      { term: "alveolar ventilation", means: "the air per minute that reaches the alveoli" },
      { term: "acidosis", means: "blood pH below 7.35" },
      { term: "alkalosis", means: "blood pH above 7.45" },
      { term: "bicarbonate", means: "the main base in blood, controlled by the kidneys" },
      { term: "glomerulus", means: "the knot of capillaries where blood is filtered in a nephron" },
      { term: "reabsorption", means: "the tubule returning water and nutrients to the blood" },
    ],
    homework: {
      deed: "Work six acid-base and ventilation cases and check each one",
      how: "1. On paper, write three pH, CO2 and bicarbonate sets of your own (use normal values from the board and change one number each time). 2. Name the state for each and say which organ explains it. 3. Add three ventilation cases with a rate and tidal volume and work out alveolar ventilation (dead space 150 mL). 4. Check each answer with the sense check. 5. Photograph or keep the page. About 30 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "anat202-8",
    title: "Practice: energy, digestion and the cycle",
    minutes: 12,
    goals: [
      "Estimate a resting energy need with a standard equation",
      "Match digestive enzymes and organs to the nutrients they handle",
      "Work out ovulation day and a due date from cycle dates",
    ],
    steps: [
      {
        say: "Today's numbers are about fuel and family. A dietitian estimates energy needs, and a clinic counts days of the cycle. You will do both.",
        board: {
          title: "ANAT 202 · Lesson 8: Fuel and timing",
          lines: [
            "Estimating resting energy",
            "Enzymes and what they digest",
            "Cycle and pregnancy dates",
            "Checking your arithmetic",
          ],
        },
      },
      { say: "Your basal metabolic rate, or BMR, is the energy your body uses at rest, just to keep going. Clinics estimate it from weight, height, age and sex." },
      {
        say: "One standard estimate is the Mifflin-St Jeor equation. It gives calories per day. It is an estimate for a typical person, not a measurement of you.",
        board: {
          title: "Mifflin-St Jeor estimate (kcal/day)",
          lines: [
            "10 × weight (kg) + 6.25 × height (cm) − 5 × age",
            "Then add 5 for a man or subtract 161 for a woman",
            "Worked: man, 80 kg, 180 cm, age 20",
            "800 + 1,125 − 100 + 5 = 1,830 kcal",
          ],
        },
      },
      { say: "Pounds become kilograms when you divide by 2.2. Inches become centimeters when you multiply by 2.54. Most slips are unit conversions." },
      {
        solve: {
          title: "Estimate a resting energy need",
          prompt: "A woman is 65 kg, 170 cm tall and 25 years old. Using 10 × kg + 6.25 × cm − 5 × age − 161, what is her estimated BMR in kcal per day?",
          answer: 1426.5,
          unit: "kcal",
          tolerance: 3,
          hints: [
            "10 × 65 = 650 and 6.25 × 170 = 1,062.5. Then 5 × 25 = 125.",
            "650 + 1,062.5 − 125 − 161.",
          ],
          solution: "650 + 1,062.5 = 1,712.5. Subtract 125 for age: 1,587.5. Subtract 161 for a woman: 1,426.5 kcal per day.",
          after: "A real day also needs energy for activity, so a dietitian multiplies this number up. It is where a plan starts, not ends.",
        },
      },
      { say: "Check the sense of an estimate. A resting need far below 1,000 or far above 3,000 kcal a day for an adult is a sign of a slip in conversion." },
      { say: "Now enzymes. Think of each as a key that fits one kind of lock. Amylase cuts starch. Pepsin cuts protein. Lipase cuts fat." },
      {
        say: "Each organ's contribution to a meal is different. Knowing which enzyme belongs to which nutrient explains many symptoms, and many food labels.",
        board: {
          title: "Who digests what",
          lines: [
            "Starch: salivary and pancreatic amylase",
            "Protein: pepsin in the stomach, then pancreatic enzymes",
            "Fat: bile emulsifies, pancreatic lipase cuts",
            "Milk sugar (lactose): lactase on the intestinal lining",
          ],
        },
      },
      {
        check: {
          ask: "A person cannot make enough lactase. After a glass of milk she has gas and cramps. Which nutrient is going undigested?",
          replies: ["Lactose, the sugar in milk", "Milk fat", "Milk protein", "Starch"],
          right: 0,
          why: "Lactase cuts lactose. Without it, lactose reaches the large intestine, where bacteria ferment it and make gas. That is lactose intolerance, which is not the same as a milk allergy.",
        },
      },
      {
        lab: {
          title: "A starch and amylase demonstration",
          at: 0,
          intro: "At the demonstration table, Odalys has two tubes of starch solution. One has saliva added. Iodine turns starch blue-black.",
          steps: [
            {
              do: "Add iodine to the plain starch tube",
              see: "The tube turns blue-black at once. That color means starch is present.",
            },
            {
              do: "Add iodine to the tube that sat with saliva",
              see: "This tube stays amber after ten minutes. Almost no starch is left to turn it dark.",
            },
            {
              do: "Explain the amber tube",
              ask: "Why did the saliva tube stay amber?",
              replies: ["Amylase in saliva broke the starch into sugars", "Saliva turned the iodine amber", "The starch evaporated"],
              right: 0,
              why: "Salivary amylase cut the starch into smaller sugars that iodine does not color. Iodine tests for starch only.",
            },
            {
              do: "Predict a boiled-saliva tube",
              ask: "Saliva is boiled first and then added to the starch. What happens with iodine?",
              replies: ["The tube stays amber again", "It turns blue-black, since boiling destroys the enzyme", "It turns green"],
              right: 1,
              why: "Heat denatures enzymes, so boiled saliva cannot cut starch. Iodine then finds starch and turns the tube blue-black.",
            },
          ],
          record: "In your own words: what would you change in this demonstration to prove that it was the enzyme, and not something else in saliva, that did the work?",
          after: "A control that removes only one thing, here the enzyme's shape, is how real labs prove a cause.",
        },
      },
      { say: "Now timing. The menstrual cycle is counted from day 1, the first day of bleeding. Ovulation usually comes about 14 days before the next period starts." },
      {
        say: "That 14 days is fairly steady, even when the whole cycle is longer or shorter. So a long cycle ovulates later and a short one earlier.",
        board: {
          title: "Counting the cycle",
          lines: [
            "Day 1 = first day of the period",
            "Ovulation ≈ 14 days before the next period",
            "28-day cycle: ovulation near day 14",
            "35-day cycle: ovulation near day 21",
          ],
        },
      },
      {
        solve: {
          title: "Find the day of ovulation",
          prompt: "A woman's cycles last 32 days. Counting day 1 as the first day of her period, on about which day does she ovulate?",
          answer: 18,
          unit: "day",
          hints: [
            "Count back 14 days from the end of the cycle.",
            "32 − 14 = 18.",
          ],
          solution: "Ovulation comes about 14 days before the next period. In a 32-day cycle, that is day 32 − 14 = 18.",
          after: "Real cycles vary, so this is an estimate, which is why it is a poor tool for avoiding pregnancy.",
        },
      },
      { say: "A due date is counted from the first day of the last period: 40 weeks, or 280 days. A quick way: add seven days and subtract three months." },
      {
        check: {
          ask: "The last period began on March 10. Adding seven days and subtracting three months, what is the estimated due date?",
          replies: ["June 17", "December 3", "December 17", "January 10"],
          right: 2,
          why: "March 10 plus 7 days is March 17. Three months back from March 17 is December 17. Few babies arrive exactly on the due date, so treat it as a window.",
        },
      },
      {
        note: {
          prompt: "Write your own table: three nutrients, the enzyme that starts each one, and the organ that makes it.",
          example: "Starch: amylase, from the salivary glands...",
        },
      },
      { pause: PAUSE },
      { say: "Notice what the estimate leaves out: muscle mass, illness, medicines and activity. Someone with questions about food or weight should see a dietitian." },
      { say: "Estimates, enzymes and counted days. Every one of them is a number someone could mistake, so you will write the units and check the sense of each." },
    ],
    recap: [
      "BMR can be estimated with the Mifflin-St Jeor equation, but it is an estimate for a typical person, not a measurement of you.",
      "Each enzyme fits one nutrient: amylase for starch, pepsin for protein, lipase (with bile) for fat, lactase for lactose.",
      "Iodine turns blue-black with starch, and amylase makes the color vanish; boiling destroys the enzyme.",
      "Ovulation is about 14 days before the next period, and a due date is the last period plus 280 days.",
    ],
    words: [
      { term: "BMR", means: "basal metabolic rate: the energy the body uses at rest" },
      { term: "amylase", means: "the enzyme that cuts starch into sugars" },
      { term: "lipase", means: "the enzyme that cuts fat" },
      { term: "lactase", means: "the enzyme that cuts milk sugar" },
      { term: "ovulation", means: "the release of an egg from an ovary" },
      { term: "control", means: "a test run without the one thing being tested" },
    ],
    homework: {
      deed: "Estimate your own BMR by hand and compare it with a calculator",
      how: "1. Write your weight in pounds and height in inches. Convert to kilograms (divide by 2.2) and centimeters (multiply by 2.54). 2. Use the Mifflin-St Jeor equation from the board and work it by hand. 3. Search for a BMR calculator and compare. If the two disagree by more than a few calories, find your slip. 4. Write one sentence on why this is an estimate. This is practice with the equation, not a diet plan. About 20 minutes.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "anat202-9",
    title: "On the job: vital signs and a handoff",
    minutes: 13,
    goals: [
      "Take and chart vital signs the way a care team expects",
      "Spot readings outside the usual adult ranges and read a trend",
      "Report them clearly to a colleague with an SBAR handoff",
    ],
    steps: [
      {
        say: "Unit two was practice. Now we go to work. For four lessons you stand where nurses and clinic staff stand, with a real case each time.",
        board: {
          title: "ANAT 202 · Lesson 9: Vital signs and handoff",
          lines: [
            "The case: a patient at 6 AM",
            "Usual adult ranges",
            "Charting rules",
            "SBAR: telling a colleague",
          ],
        },
      },
      { say: "Your case. It is 6 AM and you are a nurse on a surgical floor. Your patient, Mr. Diaz, is 68 and one day past hip surgery. Time for his vital signs." },
      { say: "Vital signs are the basic measurements: temperature, pulse, breathing rate, blood pressure and oxygen level. This whole term shows up in them." },
      {
        say: "Know the usual adult ranges cold. They differ by patient and by hospital, but these are the starting point you will hear everywhere.",
        board: {
          title: "Usual adult ranges at rest",
          lines: [
            "Heart rate: 60 to 100 beats a minute",
            "Breathing rate: 12 to 20 breaths a minute",
            "Temperature: 97 to 99 °F (36.1 to 37.2 °C)",
            "Oxygen saturation: 95% or higher",
            "Blood pressure: under 120/80",
          ],
        },
      },
      { say: "Before you measure anything, confirm the patient. Ask his name and date of birth and match them to his wristband. Then clean your hands." },
      { say: "Technique decides whether a number is true. The cuff must fit the arm. Count the pulse and breaths for 30 seconds or more, not a glance." },
      {
        check: {
          ask: "A cuff that is too small for a patient's large arm will tend to read the blood pressure how?",
          replies: ["Too high", "Too low", "Exactly right", "The same, only slower"],
          right: 0,
          why: "A cuff that is too small does not compress the artery evenly, so the reading comes out falsely high. Choosing the right cuff size is part of the measurement.",
        },
      },
      {
        say: "Then you chart. The record is a legal document and the next nurse's eyes. Honest charting follows a few simple rules.",
        board: {
          title: "Charting rules",
          lines: [
            "Chart what you measured, with the time",
            "Chart after you do the task, never before",
            "Never chart a number you did not take",
            "Report abnormal values by your unit's policy",
          ],
        },
      },
      { say: "You chart in the electronic health record, the EHR. Many hospitals add an early warning score that totals how far numbers stray and says when to call." },
      {
        lab: {
          title: "Reading Mr. Diaz's flow sheet",
          at: 0,
          intro: "Come to the demonstration table. Odalys has a flow sheet for Mr. Diaz with two sets of readings: midnight and 6 AM. Let's read it.",
          steps: [
            {
              do: "Read the 6 AM column",
              see: "Blood pressure 104/60, heart rate 112, breathing 22, temperature 101.1 °F (38.4 °C), oxygen saturation 93% on room air.",
            },
            {
              do: "Flag each number against the ranges",
              ask: "Which readings fall outside the usual adult ranges?",
              replies: ["Heart rate, breathing rate, temperature and oxygen", "Only the temperature", "Only the blood pressure"],
              right: 0,
              why: "A heart rate of 112, breathing of 22, a fever and an oxygen level of 93% are all out of range. The blood pressure of 104/60 is not.",
            },
            {
              do: "Read the midnight column",
              see: "Blood pressure 128/78, heart rate 88, breathing 16, temperature 99 °F (37.2 °C), oxygen saturation 96%.",
            },
            {
              do: "Read the trend",
              ask: "What does the change since midnight tell you?",
              replies: ["Each reading stands alone and means nothing", "He is improving", "He is getting worse and a provider should hear about it soon"],
              right: 2,
              why: "Every number has moved the wrong way in six hours. A trend can matter more than any one reading, and it is the reason to report.",
            },
            {
              do: "Recheck before you call",
              see: "You count his pulse by hand and try the oxygen sensor on a second finger. The numbers hold. Now you know it is not a fault of the machine.",
            },
          ],
          record: "In your own words: why is the trend more useful here than any single reading?",
          after: "That habit, rechecking and then reporting, is what experienced nurses do first.",
        },
      },
      { say: "Notice what you did not do. You did not name a disease. A nurse reports what she measured and what she sees. The provider makes the diagnosis." },
      {
        solve: {
          title: "Mr. Diaz's mean pressure",
          prompt: "Mr. Diaz's 6 AM blood pressure is 104/60. Using diastolic plus one third of the pulse pressure, what is his mean arterial pressure?",
          answer: 74.7,
          unit: "mmHg",
          tolerance: 0.5,
          hints: [
            "Pulse pressure = 104 − 60.",
            "104 − 60 = 44. One third of 44 is about 14.7. Add that to 60.",
          ],
          solution: "Pulse pressure = 104 − 60 = 44. One third is 14.7. MAP = 60 + 14.7 = 74.7 mmHg, comfortably above 65.",
          after: "So his pressure is holding for now. His heart rate and breathing are doing the shouting.",
        },
      },
      { say: "Now tell someone. A handoff has to be fast and complete. Whoever hears it should be able to act within a minute." },
      {
        say: "Healthcare teams use a four-part script called SBAR. Say it in order every time, and your listener always knows where you are.",
        board: {
          title: "SBAR",
          lines: [
            "Situation: who you are, who the patient is, the problem",
            "Background: the short history that matters",
            "Assessment: what you measured and see",
            "Recommendation: what you want done and when",
          ],
        },
      },
      {
        code: {
          title: "Write Mr. Diaz's SBAR",
          kind: "write",
          prompt: "Write an SBAR report to the charge nurse about Mr. Diaz. Label the four parts, give the 6 AM numbers, and ask for what you want. Report facts; do not name a disease.",
          starter: "Mr. Diaz is not doing great this morning.",
          tests: [
            { name: "Has a Situation part", uses: "situation", flags: "i" },
            { name: "Has a Background part", uses: "background", flags: "i" },
            { name: "Has an Assessment part", uses: "assessment", flags: "i" },
            { name: "Has a Recommendation part", uses: "recommendation", flags: "i" },
            { name: "Gives the heart rate, 112", uses: "\\b112\\b" },
            { name: "Between 40 and 150 words", words: [40, 150] },
            { name: "Names no disease", lacks: "sepsis|septic|infection|pneumonia", flags: "i" },
          ],
          hints: [
            "Start each part on its own line with its label: Situation, Background, Assessment, Recommendation.",
            "Put the numbers in Situation or Assessment. End with what you want, such as 'please have the provider see him now'.",
          ],
          solution: "Situation: This is Sam, the nurse for Mr. Diaz in room 12. His heart rate is 112, breathing rate 22, temperature 101.1 F and oxygen 93% on room air.\n\nBackground: He is 68 and one day after hip surgery. At midnight his heart rate was 88 and his temperature 99 F.\n\nAssessment: Every number is worse than at midnight, and he looks flushed and tired. I rechecked them by hand and on a second finger.\n\nRecommendation: I would like the provider to see him now. I will recheck his vital signs in 15 minutes.",
          review: "Look for the four labelled parts in order, the specific numbers, the trend, and a clear request with a time. It should state facts and not name a diagnosis.",
          after: "A report like that takes under a minute to say, and the charge nurse knows exactly what to do.",
        },
      },
      {
        check: {
          ask: "Which line belongs under Recommendation in an SBAR?",
          replies: ["His heart rate is 112 and his temperature is 101.1 F", "He is 68 and one day after hip surgery", "I would like the provider to see him now", "I rechecked it on a second finger"],
          right: 2,
          why: "Recommendation is the ask: what you want done and when. The numbers are Situation or Assessment, and his history is Background.",
        },
      },
      {
        check: {
          ask: "Which of these breaks the charting rules?",
          replies: ["Charting 104/60 right after taking it", "Entering the 10 AM set at 9:30 to save time", "Noting that the cuff was on the left arm", "Charting a recheck with its time"],
          right: 1,
          why: "You never chart a task before you do it. A record has to show what happened and when, because other people make decisions from it.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a nurse report numbers and observations, and leave the diagnosis to the provider?",
          look: ["report", "diagnosis", "provider", "scope"],
          model: "A nurse's role is to measure and observe accurately and report it. Diagnosis belongs to the provider, whose training and license cover it. Reporting facts keeps the record honest and lets the right person decide.",
        },
      },
      { pause: PAUSE },
      { say: "Measure carefully, chart honestly, report in order. If you do those three things on a shift, you are doing the job well." },
    ],
    recap: [
      "Vital signs are temperature, pulse, breathing rate, blood pressure and oxygen saturation; know the usual adult ranges.",
      "Confirm the patient with name and date of birth, use the right cuff, and chart what you measured, after you measured it.",
      "A trend, such as every number moving the wrong way, can matter more than one reading; recheck, then report.",
      "SBAR is Situation, Background, Assessment, Recommendation; a nurse reports facts and the provider makes the diagnosis.",
    ],
    words: [
      { term: "vital signs", means: "temperature, pulse, breathing rate, blood pressure and oxygen saturation" },
      { term: "oxygen saturation", means: "the percent of hemoglobin carrying oxygen, read with a finger sensor" },
      { term: "EHR", means: "electronic health record: the patient's chart on a computer" },
      { term: "SBAR", means: "Situation, Background, Assessment, Recommendation: a script for handoffs" },
      { term: "trend", means: "how a measurement changes over time" },
      { term: "handoff", means: "passing a patient's information from one caregiver to another" },
    ],
    homework: {
      deed: "Write an SBAR for a practice case and say it aloud in under a minute",
      how: "1. Use this case: a patient, 54, two days after bowel surgery, now has a heart rate of 118, blood pressure 92/58, temperature 100.9 °F and sharp belly pain at 7 out of 10. 2. Write a full SBAR with the four labels. Report facts only; do not name a disease. 3. Say it aloud to a friend or record it on your phone, and time it. 4. Trim it until it is under one minute. 5. Keep the written page and the recording. About 25 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "anat202-10",
    title: "On the job: reading a lab report",
    minutes: 13,
    goals: [
      "Read a lab report line by line: result, units, range and flag",
      "Use the blood and chemistry panels you know from this term",
      "Pass abnormal results to a clinician without crossing into diagnosis",
    ],
    steps: [
      {
        say: "Case two. You work in a clinic. Ms. Rivera, 54, had routine blood tests yesterday, and the report just arrived. You are the first person to read it.",
        board: {
          title: "ANAT 202 · Lesson 10: The lab report",
          lines: [
            "What is on a lab report",
            "Reference ranges and flags",
            "Two common panels",
            "Who tells the patient what",
          ],
        },
      },
      { say: "A lab report is a table. Each row has the test name, your result, the units, the reference range and often a flag: H for high, L for low." },
      { say: "Check the top of the page first: right patient, right date of birth, right collection time. A report on the wrong person is worse than none." },
      {
        say: "The reference range is the span that about 95% of healthy people fall inside. So roughly one healthy person in twenty is flagged on any single test.",
        board: {
          title: "Reading one row",
          lines: [
            "Hemoglobin  10.4  L   (12.0 to 15.5 g/dL)",
            "Test name, result, flag, then range and units",
            "Each lab sets its own range: read against its range",
            "A flag is a prompt to look, not a diagnosis",
          ],
        },
      },
      { say: "Units can fool you. One lab prints hemoglobin in grams per deciliter, another in grams per liter. The same blood reads 10.4 or 104." },
      {
        say: "Two panels cover most routine work. The complete blood count looks at blood cells. The basic metabolic panel looks at salts, sugar and the kidneys.",
        board: {
          title: "Two common panels (typical adult ranges)",
          lines: [
            "CBC: hemoglobin about 12 to 17 g/dL, by sex and lab",
            "White cells about 4.5 to 11 thousand per µL",
            "Platelets about 150 to 400 thousand per µL",
            "BMP: sodium 135 to 145, potassium 3.5 to 5.0 mmol/L",
            "Fasting glucose 70 to 99 mg/dL",
          ],
        },
      },
      { say: "If you are ever unsure of a result, you are allowed to ask. Asking the lab or a colleague takes a minute. A guess can hurt a patient." },
      {
        check: {
          ask: "A report prints a result with a flag of L beside it. What does the flag mean?",
          replies: ["The result is below the lab's reference range", "The patient has a disease", "The result is the lowest ever recorded", "The sample is too small to use"],
          right: 0,
          why: "L means the result is below the reference range that lab uses. It tells you to look, not what the cause is.",
        },
      },
      { say: "A rule of thumb ties two red-cell numbers together: hematocrit is about three times hemoglobin. A report that breaks it may hold an error." },
      {
        lab: {
          title: "Reading Ms. Rivera's lab slip",
          at: 0,
          intro: "At the demonstration table Odalys has Ms. Rivera's slip. Four rows are printed with their ranges. Let's read them like a clinic worker.",
          steps: [
            {
              do: "Find the flags",
              see: "Hemoglobin 10.4 L (12.0 to 15.5 g/dL). Fasting glucose 131 H (70 to 99 mg/dL). Potassium 4.1 (3.5 to 5.0). Creatinine 0.9 (0.6 to 1.1).",
            },
            {
              do: "Check the units on a second lab's report",
              ask: "Another lab prints her hemoglobin as 104 g/L. Is it the same result?",
              replies: ["No, it is ten times higher", "Yes, 104 g/L is the same as 10.4 g/dL", "No, it is a different test"],
              right: 1,
              why: "A liter holds ten deciliters, so 10.4 g/dL is 104 g/L. Same blood, different units. Always read the units next to the number.",
            },
            {
              do: "Estimate the hematocrit",
              ask: "By the rule of three, about what hematocrit goes with a hemoglobin of 10.4?",
              replies: ["About 10%", "About 52%", "About 31%"],
              right: 2,
              why: "Three times 10.4 is about 31%. If the report showed a hematocrit far from that, you would ask the lab to check.",
            },
            {
              do: "Decide what to do with the flagged results",
              ask: "What should you do with the two flagged results?",
              replies: ["Send them to the clinician to interpret", "Tell her which disease she has", "Wait a month and recheck"],
              right: 0,
              why: "Your job is to pass abnormal results to the clinician, who knows her history and decides what they mean. You do not name a diagnosis.",
            },
          ],
          record: "In your own words: why is a flag a prompt to look and not a diagnosis?",
          after: "That is the discipline: notice, check, pass it on. Interpretation belongs to the clinician.",
        },
      },
      { say: "Some results are urgent. A potassium of 6.3, for example, can disturb the heart's rhythm. Labs phone these critical values to a clinician right away." },
      {
        check: {
          ask: "A potassium result comes back at 6.3 and is flagged high. What is the right move?",
          replies: ["Wait for the next routine visit", "Tell the clinician right away, by the clinic's critical value policy", "Tell the patient to eat less fruit", "Chart it as 5.3 to be safe"],
          right: 1,
          why: "A very high potassium is treated as urgent. You follow your clinic's critical value policy and tell the clinician at once. Never change a result.",
        },
      },
      { say: "One more trap. A roughly handled blood sample can break red cells and leak potassium into the tube. The result reads high, but the blood is fine." },
      { say: "That is why a clinician may order a repeat before acting. A single odd result from a rough sample is not the same as a trend across several tests." },
      {
        solve: {
          title: "Estimate a hematocrit",
          prompt: "A patient's hemoglobin is 13.5 g/dL. Using the rule of three, about what hematocrit would you expect, in percent?",
          answer: 40.5,
          unit: "%",
          tolerance: 1,
          hints: [
            "Hematocrit is about three times the hemoglobin.",
            "3 × 13.5.",
          ],
          solution: "3 × 13.5 = 40.5, so about 40 to 41%. The rule is a rough check, not a measurement.",
          after: "Close enough to spot a mismatch, which is its whole job.",
        },
      },
      {
        solve: {
          title: "How far out of range?",
          prompt: "Ms. Rivera's fasting glucose is 131 mg/dL. The top of the lab's range is 99. How many mg/dL above the range is she?",
          answer: 32,
          unit: "mg/dL",
          hints: [
            "Subtract the top of the range from her result.",
            "131 − 99.",
          ],
          solution: "131 − 99 = 32 mg/dL above the top of the range. That is a number to report to the clinician, not a conclusion.",
          after: "Say the number and the range, and let the clinician decide.",
        },
      },
      { say: "Patient portals often release results the moment they post, sometimes before the clinician has seen them. Be ready for the phone call." },
      {
        say: "When you tell the clinician, be specific. A message like the one on the board takes thirty seconds to read and tells them what to do.",
        board: {
          title: "A good message to the clinician",
          lines: [
            "Who: Ms. Rivera, date of birth, collected yesterday",
            "What: hemoglobin 10.4 L, glucose 131 H, others in range",
            "Check: wrong-patient and units confirmed",
            "Ask: please review; she is expecting a call",
          ],
        },
      },
      {
        note: {
          prompt: "Write your own checklist for opening a lab report, in the order you would check things.",
          example: "1. Right patient and date of birth...",
        },
      },
      { pause: PAUSE },
      { say: "Right patient, right units, right range, right person to tell. Four checks, and you have done the first part of the job correctly." },
    ],
    recap: [
      "A lab report row has the test, result, units, reference range and a flag; check the patient, date and units first.",
      "A reference range covers about 95% of healthy people, so a flag prompts a look and is not a diagnosis.",
      "The CBC covers blood cells and the BMP covers salts, sugar and kidney markers; hematocrit is about three times hemoglobin.",
      "Pass abnormal results to the clinician, phone critical values at once by policy, and never change a result.",
    ],
    words: [
      { term: "reference range", means: "the span of results that about 95% of healthy people fall in" },
      { term: "flag", means: "an H or L printed beside a result outside the reference range" },
      { term: "CBC", means: "complete blood count: red cells, white cells, hemoglobin and platelets" },
      { term: "BMP", means: "basic metabolic panel: salts, glucose and kidney markers" },
      { term: "critical value", means: "a result so far out of range that it is phoned to a clinician at once" },
      { term: "creatinine", means: "a waste product the kidneys clear, used to judge kidney function" },
    ],
    homework: {
      deed: "Make a one-page cheat sheet of eight common lab tests",
      how: "1. Open the lab tests index at MedlinePlus (link below) and choose complete blood count and basic metabolic panel. 2. On one page, list eight tests from them. For each, write what it measures, the units and a typical adult range. 3. Add a column called 'what it is NOT': for example, a flag is not a diagnosis. 4. Add the three checks you would do before passing a report along. 5. Save or print the page. About 30 minutes.",
      link: "https://medlineplus.gov/lab-tests/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "anat202-11",
    title: "On the job: teaching a patient",
    minutes: 12,
    goals: [
      "Explain a body system to a patient in plain words they can act on",
      "Check understanding with the teach-back method",
      "Know when a qualified interpreter or a clinician is needed",
    ],
    steps: [
      {
        say: "Case three. Mr. Chen, 59, was just told he has high blood pressure. You have five minutes. What he understands matters more than what you know.",
        board: {
          title: "ANAT 202 · Lesson 11: Teaching a patient",
          lines: [
            "Plain words, few points",
            "Teach-back",
            "Home blood pressure checks",
            "Interpreters and limits",
          ],
        },
      },
      { say: "An uncomfortable fact: people forget much of what they hear in a health visit, and many leave unsure what to do. The fault is rarely the patient." },
      {
        say: "Health educators write for a middle-school reading level, about sixth to eighth grade. That is not talking down. It is how clear writing is built.",
        board: {
          title: "Plain-language habits",
          lines: [
            "Use the words people use: 'high blood pressure'",
            "Short sentences, one idea each",
            "Give two or three key points, not ten",
            "Say what to DO, not only what it is",
          ],
        },
      },
      { say: "Your anatomy gives the explanation. Blood pressure is the force of blood on artery walls. Kept high, it makes the heart work harder and wears vessels." },
      { say: "Over years, high pressure can harm the kidneys, the eyes, the brain and the heart itself. That is why it matters, even if the patient feels fine." },
      {
        code: {
          title: "Say it in plain words",
          kind: "write",
          prompt: "Rewrite the text below in plain language for Mr. Chen, in 40 to 100 words. Use 'high blood pressure', say why it matters, and end with one thing he can do.",
          starter: "Hypertension is elevated arterial pressure that increases cardiac afterload and risks end-organ damage over time.",
          tests: [
            { name: "Uses the plain phrase 'high blood pressure'", uses: "high blood pressure", flags: "i" },
            { name: "Leaves out the jargon", lacks: "hypertension|afterload|arterial|end-organ", flags: "i" },
            { name: "Mentions the heart", uses: "\\bheart\\b", flags: "i" },
            { name: "Names a body part that can be harmed", uses: "kidneys?|brain|eyes", flags: "i" },
            { name: "Ends with something he can do", uses: "check|take|walk|cut|bring|ask|call|measure", flags: "i" },
            { name: "40 to 100 words", words: [40, 100] },
            { name: "At least 3 sentences", sentences: [3, null] },
            { name: "No very long words", lacks: "\\b\\w{14,}\\b" },
          ],
          hints: [
            "Replace each hard phrase with a plain one: 'high blood pressure', 'your heart works harder'.",
            "Name two things that can be harmed, such as the kidneys and brain, then finish with an action: 'check your pressure at home each morning'.",
          ],
          solution: "High blood pressure means the blood pushes too hard against the walls of your arteries. Your heart has to work harder, and over the years that can hurt your kidneys, your eyes and your brain. You may feel fine, so the only way to know is to measure it. Please check your pressure at home each morning and bring the numbers to your next visit.",
          review: "Look for plain words and short sentences, a clear reason it matters, and one concrete action. No jargon from the starter should remain.",
          after: "Notice that nothing was removed that mattered. Only the costume came off.",
        },
      },
      {
        say: "Now the check that separates good teachers from rushed ones. Do not ask 'Do you understand?' People say yes. Instead use teach-back.",
        board: {
          title: "Teach-back",
          lines: [
            "Explain one chunk, then stop",
            "Ask: 'To be sure I was clear, how will you ...?'",
            "If the answer is off, the fault is yours: explain again",
            "Check again until it comes back right",
          ],
        },
      },
      {
        check: {
          ask: "Which question uses teach-back with Mr. Chen?",
          replies: ["Do you have any questions?", "Does that make sense?", "To make sure I explained it well, how will you check your pressure at home?", "Do you understand?"],
          right: 2,
          why: "Teach-back asks the patient to say it in his own words, and puts the responsibility on you. Yes-or-no questions get a polite yes, even when he is lost.",
        },
      },
      { say: "Home monitoring is where teaching meets his life. Many clinics ask for a week of home readings, twice in the morning and twice in the evening." },
      {
        say: "Accurate readings need a calm setup. Put it in short, memorable steps and he is far more likely to follow them.",
        board: {
          title: "A good home reading",
          lines: [
            "Sit quietly for five minutes first",
            "Feet flat, back supported, arm resting at heart level",
            "No coffee, smoking or exercise for 30 minutes before",
            "Do not talk. Write down both numbers",
          ],
        },
      },
      {
        solve: {
          title: "A week of readings",
          prompt: "A clinic asks Mr. Chen to take two readings in the morning and two in the evening for seven days. How many readings will he have written down at the end?",
          answer: 28,
          unit: "readings",
          hints: [
            "Count the readings in one day first.",
            "4 a day × 7 days.",
          ],
          solution: "Two in the morning and two in the evening make 4 a day. 4 × 7 = 28 readings.",
          after: "A good handout says the number: 28 readings, on one sheet.",
        },
      },
      {
        check: {
          ask: "Which advice helps a home blood pressure reading be accurate?",
          replies: ["Talk to a friend while the cuff inflates", "Sit quietly for five minutes with feet flat and arm supported", "Cross your legs and hold your arm up", "Measure right after your coffee"],
          right: 1,
          why: "Rest, a supported arm and feet flat remove the usual false highs. Talking, crossed legs and caffeine all push the number up.",
        },
      },
      { say: "Language matters too. If a patient speaks little English, use a qualified medical interpreter, in person or by phone or video, not his child." },
      {
        check: {
          ask: "A patient speaks little English and an important medical decision is ahead. What is the best choice?",
          replies: ["A qualified medical interpreter", "His ten-year-old child", "Slow speech and a louder voice", "An English handout alone"],
          right: 0,
          why: "A trained interpreter keeps meaning accurate and the conversation private. Children should never carry that weight, and volume does not translate.",
        },
      },
      { say: "Keep the patient's own goals in view. Mr. Chen may care about his garden, not his arteries. Tie the plan to what he wants to keep doing." },
      { say: "Know your limits too. A question about changing a medicine is for the prescriber or pharmacist. Say so, and make sure the question is passed on." },
      {
        explain: {
          ask: "In your own words: why is teach-back better than asking 'Do you understand?', and who is responsible if the answer comes back wrong?",
          look: ["teach-back", "own words", "explain again", "responsible"],
          model: "Teach-back has the patient say the plan in his own words, so you can see what he really understood. Yes-or-no questions get a polite yes. If the answer is off, the teacher is responsible and explains again in a clearer way.",
        },
      },
      { pause: PAUSE },
      { say: "Your knowledge only helps when it reaches the person. Plain words, a few points, and teach-back are how it gets there." },
    ],
    recap: [
      "Teach in plain words at about a middle-school reading level: a few key points and one thing to do.",
      "Blood pressure is the force of blood on artery walls; kept high, it makes the heart work harder and can harm the kidneys, eyes and brain.",
      "Use teach-back: ask the patient to explain it in his own words, and explain again if it comes back wrong.",
      "Use a qualified medical interpreter when needed, and pass medicine questions to the prescriber or pharmacist.",
    ],
    words: [
      { term: "health literacy", means: "how well a person can find, understand and use health information" },
      { term: "plain language", means: "short, clear words and sentences that the reader can act on" },
      { term: "teach-back", means: "asking a patient to explain the plan in his own words to check understanding" },
      { term: "home monitoring", means: "a patient measuring his own blood pressure or other numbers at home" },
      { term: "medical interpreter", means: "a trained person who translates accurately during a health visit" },
    ],
    homework: {
      deed: "Write a one-page plain-language handout and test it with a person",
      how: "1. Choose one idea from this term, for example blood pressure, how the lungs work, or what a blood type means. 2. Write a one-page handout in plain words: two or three key points, one thing to do, and a simple drawing if you like. 3. Read it aloud to a friend or relative. 4. Use teach-back: ask them to explain it back and write what they got right and wrong. 5. Fix the handout and keep both versions. Share information only, never personal medical advice, and suggest a clinician for any health concern. About 40 minutes.",
      link: "https://medlineplus.gov/highbloodpressure.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "anat202-12",
    title: "On the job: fluids, weights and privacy",
    minutes: 13,
    goals: [
      "Keep an accurate intake and output record using standard conversions",
      "Explain why daily weights track fluid in heart failure",
      "Handle patient information the way privacy law and honest practice require",
    ],
    steps: [
      {
        say: "Case four. Mrs. Okafor, 72, has heart failure. She is home, and a home-health nurse, a scale and a notebook are her team. Fluid is the story.",
        board: {
          title: "ANAT 202 · Lesson 12: Fluids, weights, privacy",
          lines: [
            "Intake and output",
            "Daily weights",
            "Why fluid backs up",
            "Privacy and honest records",
          ],
        },
      },
      { say: "In heart failure the pump is weak, so fluid collects. The care team watches it two ways: what goes in and out, and what the scale says each morning." },
      {
        say: "An intake and output record, or I&O, lists everything liquid that goes in and everything that comes out. Care teams use standard units: milliliters.",
        board: {
          title: "Intake and output (I&O)",
          lines: [
            "Intake: drinks, soup, gelatin, ice cream, IV fluids",
            "Output: urine, vomit, loose stool, drain fluid",
            "1 ounce ≈ 30 mL · 1 cup (8 oz) ≈ 240 mL",
            "Balance = intake − output",
          ],
        },
      },
      { say: "Gelatin and ice cream count, because they melt into liquid in the body. Bread and bananas do not. Be consistent, because the pattern is what matters." },
      {
        solve: {
          title: "Today's fluid balance",
          prompt: "Mrs. Okafor had coffee 8 oz, juice 6 oz, soup 8 oz and water 12 oz. She passed urine 400 mL and 350 mL. Using 30 mL per ounce, what is her balance (intake minus output) in mL?",
          answer: 270,
          unit: "mL",
          hints: [
            "Add the ounces first: 8 + 6 + 8 + 12. Then multiply by 30.",
            "34 oz × 30 = 1,020 mL in. Out is 400 + 350 = 750 mL.",
          ],
          solution: "Intake: 34 oz × 30 = 1,020 mL. Output: 400 + 350 = 750 mL. Balance: 1,020 − 750 = +270 mL. She kept 270 mL more than she passed.",
          after: "A positive balance is not alarming on one day. The pattern and the scale tell the rest.",
        },
      },
      {
        check: {
          ask: "Which of these counts as fluid intake on an I&O record?",
          replies: ["A cup of gelatin dessert", "A slice of bread", "A banana", "A sleeping pill"],
          right: 0,
          why: "Gelatin melts to liquid at body temperature, so it counts. Solid foods and pills are not charted as fluid intake.",
        },
      },
      {
        say: "Now the scale. One liter of water weighs about one kilogram, or 2.2 pounds. A fast change in weight over a day or two is almost always fluid, not fat.",
        board: {
          title: "Daily weights",
          lines: [
            "Weigh every morning, after the toilet, before eating",
            "Same scale, same clothes, write it down",
            "1 liter of fluid ≈ 1 kg ≈ 2.2 lb",
            "Ask the care team for the call-in numbers",
          ],
        },
      },
      { say: "Care teams give exact numbers, but a common instruction is to call about a gain of 2 to 3 pounds in a day, or about 5 pounds in a week." },
      {
        lab: {
          title: "Where does fluid back up?",
          at: 2,
          intro: "At the organ models, a heart sits beside a lung model and a leg model, joined by tubing. We weaken one side at a time and see where fluid goes.",
          steps: [
            {
              do: "Weaken the left ventricle",
              see: "Fluid pools in the lung model, since the left side cannot clear the blood coming from the lungs.",
            },
            {
              do: "Name the place",
              ask: "When the left side of the heart fails, where does fluid back up first?",
              replies: ["In the legs", "In the brain", "In the lungs"],
              right: 2,
              why: "The left heart receives blood from the lungs. When it cannot pump on, pressure backs up into them, and the patient gets short of breath.",
            },
            {
              do: "Weaken the right ventricle",
              ask: "When the right side fails, where does fluid collect?",
              replies: ["In the legs and belly", "In the lungs only", "In the kidneys"],
              right: 0,
              why: "The right heart receives blood from the body. When it falters, pressure backs up into the veins of the legs and belly, causing swelling.",
            },
            {
              do: "Press a thumb into the swollen leg model",
              see: "A dent stays for a few seconds after you lift your thumb. Clinicians call this pitting edema.",
            },
          ],
          record: "In your own words: why might a heart failure patient be both short of breath and have swollen ankles?",
          after: "Both are the same problem, a weak pump, showing up at two ends of the circuit.",
        },
      },
      {
        solve: {
          title: "Pounds to kilograms",
          prompt: "Mrs. Okafor's weight went up 4 pounds in two days. Dividing by 2.2, how many kilograms, and so roughly how many liters of fluid, is that? Give the number.",
          answer: 1.8,
          unit: "kg",
          tolerance: 0.1,
          hints: [
            "Divide the pounds by 2.2.",
            "4 ÷ 2.2 is about 1.8.",
          ],
          solution: "4 lb ÷ 2.2 = about 1.8 kg. Since a liter of fluid weighs about a kilogram, that is roughly 1.8 liters of extra fluid.",
          after: "That is why a few pounds in two days is a message, not noise.",
        },
      },
      { say: "Sodium matters here too. Salt makes the body hold water, so many heart failure plans limit it. The care team gives the personal target." },
      { say: "Watch the pattern, not one day. A bad night or a salty meal can move the scale. A steady climb over several days is the real signal." },
      { say: "Now records and privacy. The notebook, the I&O sheet and the chart hold private health information. In the U.S. a law called HIPAA protects it." },
      {
        say: "The working rule is simple. You see and share only what you need to do your job for the patients in your care. Curiosity is not a reason.",
        board: {
          title: "Privacy habits",
          lines: [
            "Open only the charts of patients you are caring for",
            "Share only the minimum needed, with people who need it",
            "No names or photos of patients in texts or social media",
            "Talk about patients only where others cannot hear",
          ],
        },
      },
      {
        check: {
          ask: "A nurse sees a neighbor's name on the unit board. She is not caring for him. May she look at his chart out of concern?",
          replies: ["Yes, if she tells nobody", "No: charts are opened only for care and work duties", "Yes, if the neighbor is friendly", "Yes, with a coworker watching"],
          right: 1,
          why: "Looking without a work reason is a privacy breach, even with good motives, and many staff have lost their jobs over it. Concern can be shown another way.",
        },
      },
      { say: "Honest records include mistakes. If you chart a wrong number, say so promptly and follow the correction policy. Never hide or overwrite it." },
      {
        note: {
          prompt: "Write three privacy habits you will follow, and one place in your own life where you can already practice them.",
          example: "I will never post...",
        },
      },
      { pause: PAUSE },
      { say: "Measure carefully, count in milliliters, watch the pattern, protect the person. That is most of the daily work around a patient's fluid." },
    ],
    recap: [
      "An I&O record lists everything liquid in and out in milliliters (1 oz is about 30 mL); balance = intake − output.",
      "One liter of fluid weighs about 1 kg (2.2 lb), so a quick weight gain is almost always fluid; care teams give exact call-in numbers.",
      "Failure of the left heart backs fluid into the lungs; failure of the right backs it into the legs and belly.",
      "Open only the charts you need, share the minimum, keep patients' names out of texts and posts, and report your own errors.",
    ],
    words: [
      { term: "I&O", means: "intake and output: a record of the fluid a patient takes in and passes out" },
      { term: "fluid balance", means: "intake minus output over a period" },
      { term: "edema", means: "swelling from extra fluid in the tissues" },
      { term: "heart failure", means: "a heart too weak to pump enough blood, so fluid backs up" },
      { term: "HIPAA", means: "the U.S. law that protects private health information" },
      { term: "minimum necessary", means: "sharing only the information needed for the job at hand" },
    ],
    homework: {
      deed: "Keep a 24-hour log of your own fluid intake in milliliters",
      how: "1. For one day, write down everything liquid you drink or eat that melts (soup, ice cream, gelatin). 2. Next to each, write the amount in ounces and convert to mL (1 oz ≈ 30 mL). 3. Add the total at bedtime. Just record it; there is no target to hit. 4. Under it, write three privacy habits you will follow and one place you practice them, such as photos on your phone. 5. Keep the page. About 15 minutes spread over the day.",
      link: "https://www.hhs.gov/hipaa/index.html",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "anat202-13",
    title: "Project: plan your seven-day body log",
    minutes: 12,
    goals: [
      "Turn a curiosity about your own body into one testable question",
      "Choose measures and a method that are accurate and safe",
      "Set up the plan and the data sheet before collecting anything",
    ],
    steps: [
      {
        say: "Unit four is your project. Over four lessons you will plan, collect, check and present one real piece of work, and you keep it.",
        board: {
          title: "ANAT 202 · Lesson 13: Plan the project",
          lines: [
            "The project: a seven-day body log",
            "One clear question",
            "Measures and method",
            "Safety and the data sheet",
          ],
        },
      },
      { say: "The project is a seven-day body log. For one week you measure a few things about your own body, then ask what the numbers do and do not tell you." },
      { say: "It is real work. Scientists, trainers and clinic staff check small sets of numbers like this. Today we plan. Nothing is measured yet." },
      {
        say: "Every good project starts with one question you can answer with numbers. A vague wish like 'be healthier' cannot be measured. A question can.",
        board: {
          title: "A good question",
          lines: [
            "Can be answered with numbers you can collect",
            "Small enough for seven days",
            "Compares two things",
            "Example: is my morning pulse lower after 7+ hours of sleep?",
          ],
        },
      },
      {
        check: {
          ask: "Which is the best question for a seven-day body log?",
          replies: ["What disease do I have?", "Is my morning pulse lower after nights of seven or more hours of sleep?", "Will I live to 100?", "Am I healthy?"],
          right: 1,
          why: "It compares two things, uses numbers you can collect in a week, and does not ask the log to diagnose anything. The others cannot be answered with seven days of your own data.",
        },
      },
      {
        say: "Next, the measures. Use three you know from this term: resting pulse, breathing rate and hours of sleep. Add a notes column for anything unusual.",
        board: {
          title: "Measures and method",
          lines: [
            "Resting pulse: sit 5 minutes, count 30 seconds twice, average",
            "Breathing rate: breaths in a full minute",
            "Sleep: hours from bedtime to waking",
            "Notes: late caffeine, hard exercise, illness, stress",
          ],
        },
      },
      { say: "Method decides quality. Measure at the same time every morning, in the same position, before coffee. Then differences come from your body." },
      {
        say: "A word on safety. This is a learning project on your own body, not a medical test. It cannot diagnose anything or replace a clinician.",
        board: {
          title: "Safety rules for the log",
          lines: [
            "Your own body only: never measure or advise someone else",
            "Heart condition or heart medicine? Ask your clinician first",
            "Dizzy, chest pain, trouble breathing: stop, get help",
            "Worrying numbers: call a clinician, not a spreadsheet",
          ],
        },
      },
      { say: "If a heart condition or a heart medicine makes this unwise for you, change the measures. A log of sleep and water alone is still a fine project." },
      { say: "Decide what finished looks like: seven mornings of data, one chart, one page. Knowing the finish keeps a project from growing too big." },
      {
        solve: {
          title: "Pulse from a short count",
          prompt: "You count 24 beats in 20 seconds. What is your pulse in beats per minute?",
          answer: 72,
          unit: "bpm",
          hints: [
            "There are three 20-second periods in a minute.",
            "24 × 3.",
          ],
          solution: "A minute holds 3 periods of 20 seconds. 24 × 3 = 72 beats per minute.",
          after: "A longer count is more accurate. Thirty seconds, done twice, is the plan.",
        },
      },
      {
        solve: {
          title: "Hours of sleep",
          prompt: "You go to bed at 11:15 PM and wake at 6:45 AM. How many hours is that? Give a decimal.",
          answer: 7.5,
          unit: "hours",
          hints: [
            "From 11:15 PM to midnight is 45 minutes. Then add the hours after midnight.",
            "0.75 hours + 6.75 hours.",
          ],
          solution: "11:15 PM to midnight is 0.75 hours. Midnight to 6:45 AM is 6.75 hours. Total 7.5 hours.",
          after: "That is time in bed, which is a fair stand-in for sleep when you only have a clock.",
        },
      },
      {
        check: {
          ask: "Which method choice makes seven mornings of pulse readings comparable?",
          replies: ["Measure whenever you remember, after coffee some days", "Measure at the same time each morning, seated, before coffee", "Measure only on days you feel good", "Measure after a run on some days"],
          right: 1,
          why: "Keeping time, position and routine fixed means a difference comes from the body, not from the way you measured. Skipping days or mixing conditions muddies the answer.",
        },
      },
      { say: "Pick your measuring time now and tie it to a habit you have, such as right after you wake. A habit with an anchor is far easier to keep." },
      { say: "Now the data sheet. One row a day. Columns: date, pulse count one, pulse count two, average pulse, breaths in a minute, hours of sleep, notes." },
      {
        code: {
          title: "Write your plan",
          kind: "write",
          prompt: "Write your project plan in 60 to 170 words: your question, the measures you will take, how you will take them, and one honest limit of a seven-day log.",
          starter: "I want to learn about my body.",
          tests: [
            { name: "States a question", uses: "\\?" },
            { name: "Names the pulse", uses: "pulse", flags: "i" },
            { name: "Names sleep", uses: "sleep", flags: "i" },
            { name: "Says seven days or mornings", uses: "seven|7 (days|mornings)", flags: "i" },
            { name: "Says the five minutes of rest", uses: "five minutes|5 minutes", flags: "i" },
            { name: "Admits a limit", uses: "too few|cannot prove|can't prove|not enough|small sample|may be chance", flags: "i" },
            { name: "60 to 170 words", words: [60, 170] },
          ],
          hints: [
            "Begin with your question, as a question: 'Is my resting pulse lower on mornings after ...?'",
            "Say how you will measure: sit quietly five minutes, count 30 seconds twice, and write down last night's sleep. End with a limit, such as seven days being too few to prove anything.",
          ],
          solution: "Question: Is my resting pulse lower on mornings after I sleep seven hours or more? Method: For seven mornings I will sit quietly for five minutes, count my pulse for 30 seconds twice and average the two, then count my breaths for one full minute. I will write down last night's sleep in hours and note anything unusual, such as late caffeine or hard exercise. I will enter everything in a spreadsheet the same morning. Limit: seven days is too few to prove anything, so I will treat any pattern as a hint.",
          review: "Look for one comparing question, the named measures, the five minutes of rest, the same-time habit, and an honest limit. It should not promise to diagnose anything.",
          after: "That page is your plan. Keep it. You will check your data against it in lesson 15.",
        },
      },
      {
        explain: {
          ask: "In your own words: why measure at the same time every morning in the same position?",
          look: ["same", "compare", "routine", "difference"],
          model: "If the conditions change, the number can change because of the conditions, not the body. Measuring at the same time and position makes the days comparable, so a difference is more likely to mean something.",
        },
      },
      { pause: PAUSE },
      { say: "A clear question, careful measures, a safety line and a sheet. That is a plan. Next lesson you start measuring." },
    ],
    recap: [
      "A good project question compares two things, uses numbers you can collect and is small enough for seven days.",
      "Measure resting pulse (30 seconds twice, after five minutes sitting), breathing rate over a full minute and hours of sleep, plus a notes column.",
      "Same time, same position, every morning, so differences come from the body and not the routine.",
      "The log is a learning project on your own body: it cannot diagnose, and a clinician comes first for any worry or heart condition.",
    ],
    words: [
      { term: "testable question", means: "a question that numbers you can collect can answer" },
      { term: "resting pulse", means: "heart rate after sitting quietly for several minutes" },
      { term: "method", means: "the exact steps used to measure, so they can be repeated" },
      { term: "data sheet", means: "a table with one row for each day's measurements" },
      { term: "limit", means: "an honest statement of what the data cannot tell you" },
    ],
    homework: {
      deed: "Write the one-page plan and build the blank data sheet",
      how: "1. Write your one question, the three measures, the method and one limit on a single page (use today's writing exercise as the start). 2. Open Excel or Google Sheets. 3. Make columns: date, pulse count 1, pulse count 2, average pulse, breaths per minute, hours of sleep, notes. 4. Fill the date column for seven days, starting tomorrow. 5. In the average column, enter the formula for the first row (=(B2+C2)/2*2 averages the two 30-second counts, then doubles the average to give beats per minute; it equals B2+C2). Save both. About 25 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "anat202-14",
    title: "Project: take readings and keep them clean",
    minutes: 12,
    goals: [
      "Take a resting pulse and a breathing rate with the right technique",
      "Record each day's data the same morning without fixing the odd values",
      "Handle missing and surprising numbers honestly",
    ],
    steps: [
      {
        say: "Your plan is written and your sheet is ready. This lesson is about doing the measuring well, because a careless number is worse than none.",
        board: {
          title: "ANAT 202 · Lesson 14: Collect the data",
          lines: [
            "Taking the pulse properly",
            "Counting breaths honestly",
            "Recording the same morning",
            "Missing and odd values",
          ],
        },
      },
      { say: "Technique first. Sit quietly for five minutes. Find your pulse with two fingertips on the thumb side of your inner wrist, just below the crease." },
      { say: "Never use your thumb. It has a pulse of its own, and you may count that. Press lightly, because a hard press can hide the beat." },
      {
        lab: {
          title: "Pulse and breath technique",
          at: 0,
          intro: "At the demonstration table Odalys will show the technique on herself. Watch each step, because your log depends on doing them the same way each day.",
          steps: [
            {
              do: "Find the pulse at the wrist",
              see: "She lays two fingertips lightly on the thumb side of her inner wrist, just below the crease. A steady tap appears under her fingers. She keeps her thumb out of it.",
            },
            {
              do: "Count for 30 seconds",
              ask: "She counts 37 beats in 30 seconds. What is her rate?",
              replies: ["37 beats a minute", "74 beats a minute", "18 beats a minute"],
              right: 1,
              why: "Thirty seconds is half a minute, so double it: 37 × 2 = 74 beats a minute. Doing it twice and averaging cuts down chance errors.",
            },
            {
              do: "Count the breaths without announcing it",
              see: "She keeps her fingers on her wrist as if still taking her pulse, and watches her chest rise for a full minute. People who know their breathing is being counted often change it.",
            },
            {
              do: "Spot the mistake",
              ask: "A student climbs two flights of stairs, then counts her pulse and records it as resting. What went wrong?",
              replies: ["She counted for too long", "Nothing, any time is fine", "She skipped the five minutes of quiet, so it is not a resting rate"],
              right: 2,
              why: "Exercise raises pulse for minutes afterward. A resting reading needs five minutes sitting quietly first. Otherwise the number belongs in a different column.",
            },
          ],
          record: "In your own words: why does it help to count breaths while pretending to count the pulse?",
          after: "Small tricks like that protect your data from the person collecting it: you.",
        },
      },
      {
        say: "A short card to keep by your bed makes the routine easy to repeat each morning. Here it is.",
        board: {
          title: "Morning routine card",
          lines: [
            "1. Wake, use the bathroom, sit down, wait 5 minutes",
            "2. Pulse 30 seconds, twice",
            "3. Breaths for one full minute",
            "4. Write numbers, sleep hours and notes at once",
          ],
        },
      },
      { say: "Sleep is the hardest measure. You will estimate hours from the clock: bedtime to waking. It is rough, so write it the same way every day." },
      {
        say: "Enter your numbers the same morning, straight after measuring. Memory drifts by evening, and a reconstructed number is a guess dressed up as data.",
        board: {
          title: "Rules for clean data",
          lines: [
            "Record right after measuring, not later",
            "Write what you got, not what you expected",
            "Never change a value because it looks odd",
            "Note the circumstances in the notes column",
            "A missed day stays blank: do not invent a number",
          ],
        },
      },
      {
        check: {
          ask: "You forgot to measure on day 3. What should the sheet show?",
          replies: ["Copy of day 2's numbers", "A blank for day 3 with the note 'missed'", "A typical number you make up", "Nothing: delete the whole row"],
          right: 1,
          why: "A blank is honest. A copied or made-up number would look like data and could change your results, and deleting the row hides that a day was missed.",
        },
      },
      {
        solve: {
          title: "Average of five mornings",
          prompt: "Your first five average pulses are 62, 64, 61, 66 and 62. What is the average pulse over the five mornings?",
          answer: 63,
          unit: "bpm",
          hints: [
            "Add all five numbers, then divide by five.",
            "62 + 64 + 61 + 66 + 62 = 315.",
          ],
          solution: "62 + 64 + 61 + 66 + 62 = 315. 315 ÷ 5 = 63 beats per minute. In a sheet, =AVERAGE(D2:D6) does it.",
          after: "Always do one by hand first, so you know the formula is right.",
        },
      },
      { say: "Expect your resting pulse to land in a fairly narrow band of your own. What counts as normal for a person varies, so you are learning your own band." },
      { say: "Now the day your number looks strange. Say day 4 reads 88 when the others sit near 64. Do not panic and do not delete it." },
      { say: "Ask what was different. A bad night, late coffee, a rush up the stairs or a stressful meeting can each add several beats. Write it beside the number." },
      {
        check: {
          ask: "On day 4 your pulse reads 88 after a poor night and late coffee. The other days are near 64. What do you do?",
          replies: ["Delete it", "Change it to 64", "Keep it and write the circumstances beside it", "Drop all of day 4's data"],
          right: 2,
          why: "Odd values are data too, and the note may explain them. Deleting or changing them is cherry-picking. If the number keeps worrying you, ask a clinician.",
        },
      },
      {
        say: "Here is how to treat a surprise. Keep the number and ask what was different. The board has the questions to put in your notes column.",
        board: {
          title: "When a number surprises you",
          lines: [
            "Keep it. Never delete or change it",
            "Ask: what was different that day?",
            "Write the answer in the notes column",
            "Worried? Ask a clinician, not the spreadsheet",
          ],
        },
      },
      { say: "Back up your sheet. Save it to cloud storage or email it to yourself. A lost spreadsheet at day six ends a project that is almost done." },
      {
        note: {
          prompt: "Write the three habits that will protect your data this week. Which one will be hardest for you?",
          example: "1. Measure before coffee...",
        },
      },
      { pause: PAUSE },
      { say: "Honest numbers, every morning, with notes. You do not need more than that to finish a real study." },
    ],
    recap: [
      "Rest five minutes, use two fingertips on the wrist (never the thumb), count for 30 seconds and double it.",
      "Count breaths for a full minute while appearing to take your pulse, so you do not change them.",
      "Record straight away, write what you got, never change an odd value, and leave a missed day blank.",
      "A surprising number stays in the sheet with a note on what was different; back the sheet up.",
    ],
    words: [
      { term: "radial pulse", means: "the pulse felt at the inside of the wrist" },
      { term: "outlier", means: "a value far from the others" },
      { term: "missing data", means: "a day with no measurement, left blank on purpose" },
      { term: "cherry-picking", means: "keeping only the numbers that fit what you hoped to find" },
      { term: "backup", means: "a second saved copy of your work" },
    ],
    homework: {
      deed: "Take your readings for the first three mornings and enter them",
      how: "1. Each morning, before coffee, sit five minutes. 2. Count your pulse for 30 seconds twice and your breaths for a full minute. 3. Enter the numbers, last night's sleep and any notes in your sheet right away. 4. Do this for at least three mornings and keep going toward day seven. 5. If you miss a day, leave it blank and write 'missed'. 6. Save a backup copy. About 10 minutes each morning. Your own body only, and stop and ask a clinician if anything worries you.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "anat202-15",
    title: "Project: check your data, chart it, improve it",
    minutes: 13,
    goals: [
      "Check a data sheet for typos, gaps and mismatched conditions",
      "Calculate averages and compare two groups of days",
      "Say what a small data set shows, and what it cannot show",
    ],
    steps: [
      {
        say: "You should have six or seven mornings of numbers. Today is quality control: check the data, make a chart, and decide what you can honestly claim.",
        board: {
          title: "ANAT 202 · Lesson 15: Check and improve",
          lines: [
            "Check the sheet for errors",
            "Averages and group comparison",
            "A clear chart",
            "What the data cannot show",
          ],
        },
      },
      { say: "Start by reading every row. Look for typos, such as a pulse of 6 instead of 66, a breathing rate of 160, or sleep of 75 hours." },
      { say: "If a value looks wrong, go back to your notes and the paper count if you kept one. The notes column is there to settle exactly these questions." },
      { say: "Then look at the conditions. Were most readings taken at about the same time? Mark any that were not. They may not belong in the same comparison." },
      {
        solve: {
          title: "Fix a typo, then average",
          prompt: "Your pulse column reads 62, 64, 6, 63, 65. The 6 was a typo for 66. What is the average pulse after you fix it?",
          answer: 64,
          unit: "bpm",
          hints: [
            "Replace the 6 with 66, then add the five numbers.",
            "62 + 64 + 66 + 63 + 65 = 320.",
          ],
          solution: "62 + 64 + 66 + 63 + 65 = 320. 320 ÷ 5 = 64 beats per minute. Left uncorrected, the typo would have dragged the average down to about 52.",
          after: "One bad number moves a small average a lot. That is why you check first.",
        },
      },
      {
        say: "Now answer your own question by splitting the days into two groups. For our example: mornings after seven hours or more, and mornings after less.",
        board: {
          title: "Compare two groups",
          lines: [
            "Group 1: mornings after 7+ hours of sleep",
            "Group 2: mornings after less than 7 hours",
            "Average the pulse in each group",
            "Difference = Group 2 average − Group 1 average",
          ],
        },
      },
      {
        solve: {
          title: "Two groups of mornings",
          prompt: "After 7+ hours of sleep the pulses were 61, 63 and 62. After shorter nights they were 66, 68, 64 and 66. By how many beats per minute is the shorter-night average higher?",
          answer: 4,
          unit: "bpm",
          hints: [
            "Average each group separately. The first group has three numbers, the second has four.",
            "Group 1: 186 ÷ 3 = 62. Group 2: 264 ÷ 4 = 66.",
          ],
          solution: "Group 1: (61 + 63 + 62) ÷ 3 = 62. Group 2: (66 + 68 + 64 + 66) ÷ 4 = 66. Difference: 66 − 62 = 4 bpm.",
          after: "A four-beat gap. Now ask the hard question: is that a pattern or just a few days?",
        },
      },
      {
        check: {
          ask: "You find one pulse typed as 7 among values near 70. What should you do?",
          replies: ["Delete the row", "Leave it, because it is data", "Check your notes and fix it only if it is clearly a typo, and log the fix", "Change it to the average"],
          right: 2,
          why: "A pulse of 7 is not a living human number, so a typo is likely. Fix a clear typo from your notes, and record that you did. Do not replace values to suit the average.",
        },
      },
      { say: "Day-to-day pulse wanders by a few beats on its own, even with the same sleep. A gap of four beats over seven mornings is within that wandering." },
      {
        say: "So here is the honest statement. Your data may hint at something. It cannot prove it. Seven days, one person and a loose sleep count are small ground.",
        board: {
          title: "What a small log can and cannot say",
          lines: [
            "CAN: describe your own week in numbers",
            "CAN: suggest a pattern worth testing longer",
            "CANNOT: prove that sleep caused the change",
            "CANNOT: diagnose or rule out any condition",
          ],
        },
      },
      {
        check: {
          ask: "Your pulse averaged 4 beats lower after longer sleep, over seven mornings. What is the best honest statement?",
          replies: ["Sleep lowers my pulse", "This hints at a pattern, but seven days cannot prove it", "My heart is healthy", "Short sleep damages the heart"],
          right: 1,
          why: "Seven mornings is too few to rule out chance. A careful report says what the data shows, calls it a hint, and does not claim a cause or a diagnosis.",
        },
      },
      {
        say: "A chart is a promise to the reader that it shows the truth plainly. Four small rules keep that promise.",
        board: {
          title: "A clear chart",
          lines: [
            "Days along the bottom, beats per minute up the side",
            "A title that says what it shows",
            "Axis labels with units",
            "A key if you use two colors",
          ],
        },
      },
      { say: "Now the chart. A simple line chart of pulse by day is enough. Put the days on the bottom, beats per minute on the side, and give it a title." },
      { say: "Label both axes. If you color the long-sleep days differently, add a key. A reader should understand it in ten seconds, without you in the room." },
      {
        code: {
          title: "Write your result sentence",
          kind: "write",
          prompt: "Write two to four sentences stating what your data showed, with the average, the difference between groups, and an honest limit. Do not claim a cause.",
          starter: "My pulse was lower when I slept more, so sleep lowers my pulse.",
          tests: [
            { name: "Reports an average or a difference in numbers", uses: "average|mean|beats|bpm", flags: "i" },
            { name: "Includes a number", uses: "\\d" },
            { name: "Names an honest limit", uses: "chance|too few|small|not prove|cannot prove|does not prove|only seven", flags: "i" },
            { name: "Does not claim a cause", lacks: "sleep lowers|caused|because of|proves that", flags: "i" },
            { name: "2 to 4 sentences", sentences: [2, 4] },
            { name: "30 to 90 words", words: [30, 90] },
          ],
          hints: [
            "Start with what you measured: 'Over seven mornings my average resting pulse was ...'.",
            "Give the gap between the two groups with its number, then finish with a limit: 'With only seven days this could be chance'.",
          ],
          solution: "Over seven mornings my average resting pulse was 64 beats a minute. It was about 4 beats lower after nights of seven hours or more than after shorter nights. With only seven days, this could be chance, so it suggests a pattern but does not prove one.",
          review: "Look for a number, a clear comparison and an honest limit. It must not claim that sleep caused the difference or say anything about disease.",
          after: "That is exactly how a careful scientist words a small finding.",
        },
      },
      { say: "Last step: improve the project. What would give better data? More days, a fixed bedtime or an extra measure are all fair ideas." },
      {
        explain: {
          ask: "In your own words: why can a small log hint at a pattern but not prove it, and what would make the evidence stronger?",
          look: ["chance", "more days", "prove", "pattern"],
          model: "With few days, a gap can come from ordinary day-to-day variation, so it may be chance. A longer log, steadier conditions and more careful measures make a pattern more believable, though one person's data still cannot prove a cause.",
        },
      },
      { pause: PAUSE },
      { say: "Checking your own work is the most professional thing you can do. People trust numbers more when the person who made them tried to break them first." },
    ],
    recap: [
      "Read every row for typos, impossible values and readings taken under different conditions.",
      "Average each group of days separately and compare; one typo can move a small average a lot.",
      "A small log can describe your week and hint at a pattern; it cannot prove a cause or diagnose anything.",
      "A clear chart has a title, labeled axes and a key; improve the next round with more days and steadier conditions.",
    ],
    words: [
      { term: "average (mean)", means: "the sum of the values divided by how many there are" },
      { term: "typo", means: "a data entry mistake, such as a missing digit" },
      { term: "sample size", means: "how many measurements a conclusion rests on" },
      { term: "cause", means: "one thing making another happen, which a small log cannot show" },
      { term: "axis", means: "a labeled line of a chart, such as days or beats per minute" },
    ],
    homework: {
      deed: "Finish day seven, clean the sheet, compare two groups and chart it",
      how: "1. Complete your last mornings and save a backup. 2. Read every row for typos or impossible numbers; fix only true typos and note each fix. 3. Calculate the average pulse for all days, and separately for your two groups of days. 4. Make a line chart of pulse by day with a title and labeled axes. 5. Write your result sentence with its limit. 6. Note one change that would make a second round better. About 40 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "anat202-16",
    title: "Project: finish, show and name it",
    minutes: 12,
    goals: [
      "Assemble a one-page report anyone can read in two minutes",
      "Describe the project honestly on a résumé and in an interview",
      "Choose what to learn next from here",
    ],
    steps: [
      {
        say: "Last lesson of the course and of the project. Your numbers are in and your chart is made. Now you turn them into something to hand to a person.",
        board: {
          title: "ANAT 202 · Lesson 16: Show it",
          lines: [
            "The one-page report",
            "A résumé line, honestly worded",
            "A short interview story",
            "What to learn next",
          ],
        },
      },
      { say: "A one-page report is a respected form in health work. Short enough to read, clear enough to act on. Yours follows the same five parts." },
      {
        say: "Put your title at the top. Then, in order: the question, the method, the results with your chart, and what it means and does not mean.",
        board: {
          title: "One-page report",
          lines: [
            "Title and date",
            "Question: one sentence",
            "Method: what you measured and how, in three or four lines",
            "Results: your table or chart, plus the one-sentence finding",
            "Limits and what you would do next",
          ],
        },
      },
      { say: "Keep the words simple. Use the plain-language habits from lesson 11. A friend who has not taken this course should follow it without help." },
      { say: "Show it to one real person before you call it done. Watch where they pause. A confused look tells you where the page needs work." },
      { say: "A privacy note. This report holds your own health numbers. Share it only with people you choose, and think before you post it publicly." },
      {
        say: "Now the résumé. One line, honest, built from a verb, what you did, the tool, and the result. Employers like a project that is clearly yours.",
        board: {
          title: "A résumé line",
          lines: [
            "Start with a verb: Designed, Collected, Analyzed",
            "Say what: a seven-day study of my own pulse and sleep",
            "Name the tool: Google Sheets or Excel",
            "Say the result: findings and limits in a one-page summary",
          ],
        },
      },
      {
        check: {
          ask: "Which résumé line is honest for this student project?",
          replies: ["Treated patients with heart problems", "Proved that sleep lowers heart rate", "Worked as a cardiac technician", "Tracked seven days of my own pulse and sleep in a spreadsheet and reported the limits"],
          right: 3,
          why: "It says what really happened, names the tool and shows honesty about limits. The others claim clinical work, a proof or a job that never happened, and hiring teams check.",
        },
      },
      {
        code: {
          title: "Write your résumé line",
          kind: "write",
          prompt: "Write one résumé bullet of 18 to 45 words about your project. Start with a verb, name your tool, and say what you reported. Do not claim any clinical experience.",
          starter: "Did a health project.",
          tests: [
            { name: "Starts with an action verb", uses: "^\\W*(Designed|Collected|Tracked|Measured|Recorded|Analyzed|Logged|Built|Carried)", flags: "i" },
            { name: "Names a spreadsheet tool", uses: "Google Sheets|Excel|spreadsheet", flags: "i" },
            { name: "Says seven days or gives a number", uses: "seven|7|\\d", flags: "i" },
            { name: "Says what was reported", uses: "report|summary|findings", flags: "i" },
            { name: "Claims no clinical work", lacks: "patients|clinical|diagnos|treated", flags: "i" },
            { name: "18 to 45 words", words: [18, 45] },
          ],
          hints: [
            "Begin with a verb such as Tracked or Designed, then what you tracked: your own resting pulse, breathing rate and sleep.",
            "Name Google Sheets or Excel and end with the one-page summary that stated the findings and their limits.",
          ],
          solution: "Designed and carried out a seven-day study of my own resting pulse, breathing rate and sleep, recording the data in Google Sheets and reporting the findings and their limits in a one-page summary.",
          review: "Look for an active verb, a specific scope (seven days, which measures), the tool and the deliverable. It must not claim clinical work.",
          after: "Specific, true and short. That is what a hiring manager scans for.",
        },
      },
      { say: "In an interview you may be asked to tell about a project. A reliable shape is STAR: Situation, Task, Action, Result." },
      {
        say: "Keep it to a minute: why you did it, what you tried to find, the steps you took, and what you learned, including what you would change.",
        board: {
          title: "STAR in a minute",
          lines: [
            "Situation: I wanted to see how sleep and pulse relate",
            "Task: collect clean data for seven days",
            "Action: measured the same way, checked and charted it",
            "Result: found a hint, not proof; here is what I would change",
          ],
        },
      },
      {
        check: {
          ask: "In the STAR story, which part describes what you actually did, step by step?",
          replies: ["Situation", "Task", "Action", "Result"],
          right: 2,
          why: "Action is the steps you took. Situation sets the scene, Task is your goal, and Result is what came of it. Interviewers listen hardest to the Action.",
        },
      },
      { say: "Notice the strength of this story: you found something small, said so honestly, and know what to fix. That is a person trusted with data." },
      { say: "Where next? HSCI 201, Pathophysiology, shows these systems failing. HSCI 202, Pharmacology Basics, shows what drugs do to them." },
      { say: "Jobs close to this work include patient care technician, nursing assistant, EMT and medical assistant. Rules differ by state, so check yours." },
      {
        note: {
          prompt: "Write the one-minute story of your project in STAR form, in your own words.",
          example: "I wanted to see...",
        },
      },
      { pause: PAUSE },
      { say: "You started this term knowing some organ names. You finish able to read the numbers, explain them and show your own work. That is real, and yours." },
    ],
    recap: [
      "A one-page report has a title, question, method, results with a chart, and limits with a next step, in plain language.",
      "Test the page on a real reader, and protect your own health data by choosing who sees it.",
      "A résumé line uses a verb, the scope, the tool and the product, and never claims clinical work you did not do.",
      "Tell the project as STAR in a minute, including the honest limit, and carry on to HSCI 201 and HSCI 202.",
    ],
    words: [
      { term: "one-page report", means: "a short summary with question, method, results and limits" },
      { term: "portfolio", means: "a folder of finished work you can show to others" },
      { term: "STAR", means: "Situation, Task, Action, Result: a shape for telling a story in an interview" },
      { term: "action verb", means: "a strong first word for a résumé line, such as Designed or Analyzed" },
      { term: "deliverable", means: "the finished thing you hand to someone" },
    ],
    homework: {
      deed: "Finish the one-page report, test it on a person and write the résumé line",
      how: "1. Build a one-page report with the five parts: title, question, method, results with your chart, and limits with a next step. 2. Show it to one person and note where they got confused; fix that spot. 3. Write your résumé line and say your STAR story aloud in under one minute. 4. Save the report as a PDF in a folder called Portfolio on your computer or cloud drive. 5. Choose which of HSCI 201 or HSCI 202 you will take next. About 45 minutes.",
    },
  },
];

export const EXAM = [
  {
    ask: "A drop of blood has just left the left ventricle. Where does it go next?",
    replies: ["The pulmonary artery", "The aorta", "The right atrium", "The vena cava"],
    right: 1,
    why: "The left ventricle pumps blood through the aortic valve into the aorta, which carries it to the body.",
  },
  {
    ask: "An athlete's heart beats 60 times a minute with a stroke volume of 90 mL. What is her cardiac output?",
    replies: ["5.4 L/min", "0.67 L/min", "54 L/min", "150 L/min"],
    right: 0,
    why: "Cardiac output = 60 × 90 = 5,400 mL/min, which is 5.4 L/min.",
  },
  {
    ask: "Where does exchange of gases and nutrients between blood and tissue happen?",
    replies: ["In the arteries", "In the veins", "In the valves", "In the capillaries"],
    right: 3,
    why: "Capillary walls are one cell thick, so exchange happens there. Arteries and veins just carry blood to and from them.",
  },
  {
    ask: "A person's blood clumps with anti-B serum and not with anti-A or anti-Rh. What is the type?",
    replies: ["B positive", "B negative", "A negative", "O negative"],
    right: 1,
    why: "Clumping with anti-B means B markers; no clumping with anti-Rh means Rh negative. So B negative.",
  },
  {
    ask: "A centrifuged tube has 8 mL of blood and 3.2 mL of packed red cells. What is the hematocrit?",
    replies: ["25%", "32%", "40%", "55%"],
    right: 2,
    why: "3.2 ÷ 8 = 0.40, which is 40%.",
  },
  {
    ask: "Which statement best describes adaptive immunity?",
    replies: ["It is identical every time and acts within minutes", "It is made of the skin and stomach acid", "It only involves platelets", "It is specific to a germ and builds memory"],
    right: 3,
    why: "Adaptive immunity, by B and T cells, targets a particular invader and remembers it. That is the basis of vaccines.",
  },
  {
    ask: "When the diaphragm contracts and flattens, what happens in the chest?",
    replies: ["Volume rises, pressure falls, air flows in", "Volume falls, pressure rises, air flows out", "Volume and pressure both fall", "Nothing, the lungs do the pulling"],
    right: 0,
    why: "A larger chest means lower pressure inside, and air flows in from the higher pressure outside. The lungs are passive.",
  },
  {
    ask: "A dehydrated runner's kidneys make a small amount of dark, concentrated urine. Which hormone is working?",
    replies: ["Insulin", "ADH", "Glucagon", "Erythropoietin"],
    right: 1,
    why: "ADH makes the kidney keep water, so urine is more concentrated and the blood is less diluted.",
  },
  {
    ask: "Where does most nutrient absorption occur?",
    replies: ["The stomach", "The esophagus", "The large intestine", "The small intestine"],
    right: 3,
    why: "The small intestine has villi that give a huge surface for absorption. The large intestine mostly absorbs water.",
  },
  {
    ask: "A drink contains 12 g of carbohydrate and nothing else. How many kilocalories is that?",
    replies: ["108 kcal", "12 kcal", "48 kcal", "84 kcal"],
    right: 2,
    why: "Carbohydrate gives 4 kcal per gram, so 12 × 4 = 48 kcal. 108 would be 12 g of fat at 9 kcal per gram.",
  },
  {
    ask: "A ventricle fills to 150 mL and ejects 90 mL in one beat. What is the ejection fraction?",
    replies: ["40%", "90%", "60%", "67%"],
    right: 2,
    why: "Ejection fraction = stroke volume ÷ filled volume = 90 ÷ 150 = 0.60, or 60%. 40% is the share left behind.",
  },
  {
    ask: "Which donor's red cells are safe for an A-negative recipient?",
    replies: ["A positive", "O negative", "B negative", "AB negative"],
    right: 1,
    why: "An A-negative person makes anti-B and may make anti-Rh, so the cells must carry no B marker and no Rh marker. That allows A negative and O negative only.",
  },
  {
    ask: "A blood gas shows pH 7.52, carbon dioxide 28 mmHg and bicarbonate 24 mEq/L. Which state is this?",
    replies: ["Metabolic alkalosis", "Metabolic acidosis", "Respiratory acidosis", "Respiratory alkalosis"],
    right: 3,
    why: "A high pH is alkalosis. Bicarbonate is normal, but carbon dioxide is low, so the lungs are the cause: respiratory alkalosis.",
  },
  {
    ask: "A woman's cycles are 30 days long. About which day does she ovulate, counting the first day of her period as day 1?",
    replies: ["Day 16", "Day 14", "Day 10", "Day 30"],
    right: 0,
    why: "Ovulation comes about 14 days before the next period, so 30 − 14 = day 16. Day 14 is right only for a 28-day cycle.",
  },
  {
    ask: "At 6 AM a patient's oxygen reading is far below the midnight value. What should the nurse do first?",
    replies: ["Recheck on another finger, then report it if it holds", "Chart the midnight value again", "Tell the patient the diagnosis", "Wait for the next shift"],
    right: 0,
    why: "Rechecking rules out a faulty reading, and a real change is reported to the provider at once. Charting an old value is false, and diagnosis is not the nurse's call.",
  },
  {
    ask: "A second lab prints a woman's hemoglobin as 128 g/L. The usual range is 12.0 to 15.5 g/dL. Is it in range?",
    replies: ["No, it is far too high", "No, it is far too low", "Yes: 128 g/L equals 12.8 g/dL", "It cannot be compared"],
    right: 2,
    why: "There are 10 dL in a liter, so 128 g/L is 12.8 g/dL, inside the range. Always read the units before the number.",
  },
  {
    ask: "After explaining how to use a new inhaler, which question is a teach-back?",
    replies: ["Does that make sense?", "Okay?", "I'll explain it again, slower", "Can you show me how you will use it at home?"],
    right: 3,
    why: "Teach-back has the patient show or say it in his own words. Yes-or-no questions get a polite yes, even when he is lost.",
  },
  {
    ask: "A heart failure patient's weight rises 3 pounds overnight with no change in what she ate. What is the most likely cause?",
    replies: ["Extra fat", "Fluid collecting", "Muscle growth", "A big meal two weeks ago"],
    right: 1,
    why: "Fat and muscle cannot appear overnight. A quick gain is almost always fluid, and a care team usually wants a call about it.",
  },
  {
    ask: "On day 4 of a seven-day pulse log, one reading is 88 after a poor night and late coffee. The others are near 64. What should you do?",
    replies: ["Keep it and write the circumstances beside it", "Delete it", "Change it to 64", "Drop everything from day 4"],
    right: 0,
    why: "Odd values are data, and the note may explain them. Deleting or changing them is cherry-picking.",
  },
  {
    ask: "Which résumé line is honest for a student's seven-day personal pulse project?",
    replies: ["Treated patients with heart problems", "Proved that sleep lowers heart rate", "Worked as a cardiac technician", "Tracked seven days of my own pulse and sleep in a spreadsheet and reported the limits"],
    right: 3,
    why: "It says what really happened and shows honesty about limits. The others claim clinical work, a proof or a job that never happened.",
  },
];
