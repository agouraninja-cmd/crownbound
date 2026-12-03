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
];
