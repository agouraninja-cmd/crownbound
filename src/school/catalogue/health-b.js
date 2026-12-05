// Heartsease, the Health Campus — part B: the medicines and devices, public and
// environmental health, the movement of the body, and the management and
// records of care. White stone, green roofs, calm.
//
//   hall apothecary — the Compounding Room (pharmacy, and nutrition at the scales)
//                     and the Devices Lab (biomedical engineering, exercise testing)
//   hall commonweal — the Outbreak Room (public health), the Water Room
//                     (environmental health) and, upstairs, the Stewardship Room
//                     (healthcare management) and the Records Room (health information)
//
// The health core (hsci101, hsci102, anat201, anat202, hsci201, hsci202, hsci203,
// nutr101) is written in health-a.js and only named here by id. The four hca
// classes are the shared registry's and are written here, exactly.
//
// Fields beyond the catalogue's schema, for the lesson writers and the builders:
//   outline   the titles of a class's four lessons
//   exhibits  what stands in a room to be walked up to and read
//   people    who else is in a room, at which station (index into its stations)

export const CAMPUS = 'health';

export const HALLS = {
  apothecary: {
    name: 'the Apothecary Hall',
    short: 'the Apothecary',
    subject: 'Pharmacy, Devices & Nutrition',
    tab: 'Pharmacy, Devices & Exercise Science',
    look: 'White stone under a green copper roof, with tall windows on glass jars of colored salts and a brass-and-glass instrument gallery at the back.',
  },
  commonweal: {
    name: 'the Commonweal Hall',
    short: 'the Commonweal',
    subject: 'Public Health & Health Management',
    tab: 'Public Health, Environment & Records',
    look: 'A long white hall with a green roof and a clock tower; a wall-sized map in the entrance, a water-testing bay on the ground floor and an office gallery upstairs.',
  },
};

export const ROOMS = {
  achterberg: {
    name: 'the Compounding Room',
    hall: 'apothecary',
    floor: 0,
    lab: 'pharmacy',
    labNote: 'Shelves of labeled glass jars, a brass prescription balance, a compounding bench with mortars, spatulas and a graduated cylinder, and a technician at work.',
    stations: ['the demonstration table', 'the compounding bench', 'the jars and scales'],
    teacher: { name: 'Professor Rosalind Achterberg', short: 'Professor Achterberg', woman: true, subject: 'Pharmaceutical Sciences & Nutrition',
      about: 'A former hospital pharmacist who spent twenty years checking doses at three in the morning. Calm, exact, and quietly funny about handwriting.',
      hello: 'I was a hospital pharmacist for twenty years. Here we make medicines, learn how the body handles them and why a decimal point matters.' },
    exhibits: [
      { name: 'the mortar and pestle', text: 'The mortar and pestle is the symbol of pharmacy. Grinding a solid makes its particles smaller, and smaller particles usually dissolve faster. Pharmacies still use them for small batches.' },
      { name: 'the prescription balance', text: 'A balance is only trustworthy above its minimum weight, because a tiny error is huge on a tiny sample. Pharmacists check balances with certified test weights and never weigh below the limit.' },
      { name: 'the five rights chart', text: 'Right patient, right drug, right dose, right route, right time. These five checks are taught to every pharmacist and nurse. Modern safety systems add more, but these five catch most mistakes.' },
    ],
    people: [
      { name: 'Odessa', title: 'the compounding technician', woman: true, at: 1, lines: [
        'I’m making a suspension for a child who can’t swallow tablets. Every batch gets a label, a date, and a second person’s check.',
        'Compounding is part chemistry, part patience. Mix too fast and you trap air; too slow and it settles.' ] },
      { name: 'Ravi', title: 'the pharmacy student', woman: false, at: 2, lines: [
        'I’m practicing reading old prescriptions. Abbreviations like “qd” are banned now because they look too much like other things.',
        'My trick: say the dose out loud, with its units, before you pour anything.' ] },
    ],
  },
  dolphyne: {
    name: 'the Devices Lab',
    hall: 'apothecary',
    floor: 0,
    lab: 'devices',
    labNote: 'Benches of brass-and-glass instruments: an ECG trace on a slate, a pulse oximeter, a jointed knee-implant model, a treadmill and a technician with a volunteer.',
    stations: ['the demonstration table', 'the signal bench', 'the treadmill and monitors'],
    teacher: { name: 'Professor Kwabena Dolphyne', short: 'Professor Dolphyne', woman: false, subject: 'Biomedical Engineering & Exercise Science',
      about: 'Designed heart monitors for fifteen years, in clinics and factories on two continents, before teaching. Insists that a device nobody can use is a device that does not work.',
      hello: 'I designed heart monitors for fifteen years. Here you will learn to measure the body, build safe devices and test people with them.' },
    exhibits: [
      { name: 'the heart trace', text: 'The heart’s electrical signal is only about one millivolt at the skin, so an ECG needs an amplifier. The tall spike on the trace, the R wave, marks the ventricles starting their main squeeze.' },
      { name: 'the knee implant model', text: 'A replacement knee mixes metal, ceramic and a very tough plastic. Walking can load a knee with two to three times body weight, with millions of cycles over a lifetime, so wear is the central design problem.' },
      { name: 'the pulse oximeter', text: 'A fingertip oximeter shines red and infrared light through the finger. Blood with and without oxygen absorbs the two lights differently, and the ratio gives the oxygen saturation.' },
    ],
    people: [
      { name: 'Marisol', title: 'the biomedical technician', woman: true, at: 1, lines: [
        'I calibrate everything in this lab. A monitor that reads high by five percent is worse than no monitor at all.',
        'Hospitals have biomedical technicians too. We check every pump and monitor on a schedule and log it.' ] },
      { name: 'Dev', title: 'the test volunteer', woman: false, at: 2, lines: [
        'I’m the one on the treadmill. They ramp the speed up until I’m breathing hard and read my heart rate the whole way.',
        'It’s a real exercise test. The point is to find where the body is fine and where it isn’t, safely.' ] },
    ],
  },
  halvorsrud: {
    name: 'the Outbreak Room',
    hall: 'commonweal',
    floor: 0,
    lab: 'outbreak',
    labNote: 'A wall-sized map of a district with colored pins, an epidemic-curve board, a survey desk with clipboards and a field epidemiologist pinning a new case.',
    stations: ['the demonstration table', 'the outbreak map', 'the survey desk'],
    teacher: { name: 'Professor Ingrid Halvorsrud', short: 'Professor Halvorsrud', woman: true, subject: 'Public Health',
      about: 'A field epidemiologist who has tracked outbreaks of measles, salmonella and Legionnaires’ disease. Never runs out of stories, and always asks what the data are not telling you.',
      hello: 'I have chased outbreaks for a living. Public health asks who is getting sick, why, and what we can do for everyone, not just one patient.' },
    exhibits: [
      { name: 'the cholera map', text: 'In 1854 Dr. John Snow plotted cholera deaths in London and found them clustered around one water pump on Broad Street. A map of cases can reveal a cause before anyone knows the germ.' },
      { name: 'the epidemic curve', text: 'An epidemic curve is a bar chart of new cases by day. One tall peak that rises and falls suggests everyone was exposed at once; a series of waves suggests the illness is passing person to person.' },
      { name: 'the vaccination chart', text: 'Smallpox, declared eradicated in 1980, is the only human disease ever wiped out by vaccination. It took a global campaign of surveillance and ring vaccination around every new case.' },
    ],
    people: [
      { name: 'Lupe', title: 'the field epidemiologist', woman: true, at: 1, lines: [
        'I’m pinning today’s cases. Three of them ate at the same church supper. Sometimes the whole answer is a shared meal.',
        'We interview every patient. “Where were you, what did you eat, who was near you?” The questions matter more than the lab.' ] },
      { name: 'Amir', title: 'the nurse investigator', woman: false, at: 2, lines: [
        'I run the survey desk. A good questionnaire is short, clear and asks the same thing the same way every time.',
        'Cases are people. I try to remember that when the map is all dots.' ] },
    ],
  },
  karamanlis: {
    name: 'the Water Room',
    hall: 'commonweal',
    floor: 0,
    lab: 'water',
    labNote: 'A testing bench with sample bottles, a turbidity tube and a pH meter, a worker’s air sampler on a stand, and a technician reading results from a slate.',
    stations: ['the demonstration table', 'the testing bench', 'the sampling station'],
    teacher: { name: 'Professor Nikos Karamanlis', short: 'Professor Karamanlis', woman: false, subject: 'Environmental Health',
      about: 'Spent a career as a county sanitarian and then an industrial hygienist. Carries sample bottles in his truck and a patient answer for every “is it safe?”',
      hello: 'I tested wells and inspected kitchens for a county for years. Environmental health is about keeping the water, air, food and workplace safe.' },
    exhibits: [
      { name: 'the water sample rack', text: 'Labs test drinking water for bacteria such as E. coli, which signals fecal contamination, and for chemicals like nitrate, lead and chlorine. The sample bottle is sterile, and the clock starts the moment it is filled.' },
      { name: 'the pH chart', text: 'The pH scale is logarithmic: each whole unit is a tenfold change in acidity. Drinking water is usually kept between about 6.5 and 8.5, mostly so pipes are not eaten away or scaled up.' },
      { name: 'the air sampler', text: 'A worker clips a small pump to a belt and a filter near the face. At day’s end the lab analyzes what the filter caught and compares it with legal limits on exposure.' },
    ],
    people: [
      { name: 'Bettina', title: 'the water lab technician', woman: true, at: 1, lines: [
        'I’m counting colonies from yesterday’s plates. No growth on the plate means no coliform bacteria in the sample.',
        'If a sample fails, we call the system the same day. People are drinking this.' ] },
      { name: 'Cal', title: 'the field sampler', woman: false, at: 2, lines: [
        'I take the samples. You flush the tap first, then fill the bottle without touching the rim. Sloppy sampling means useless results.',
        'I write down time, place and chlorine reading right there. If it isn’t written down, it didn’t happen.' ] },
    ],
  },
  ezeigwe: {
    name: 'the Stewardship Room',
    hall: 'commonweal',
    floor: 1,
    stations: ['the demonstration table', 'the whiteboard wall'],
    teacher: { name: 'Professor Chidinma Ezeigwe', short: 'Professor Ezeigwe', woman: true, subject: 'Healthcare Management',
      about: 'Ran a community hospital as its chief operating officer, then a statewide health network. Believes a good administrator makes the clinicians’ work possible.',
      hello: 'I ran a hospital for years. Good management is why a nurse finds the right supplies in the right room at 2 a.m. Let’s learn how.' },
    exhibits: [
      { name: 'the healthcare dollar chart', text: 'The United States spends about one dollar in every six of its whole economy on health care, more per person than any other country. A large share goes to hospitals and doctors, and a surprising amount to administration.' },
    ],
    people: [
      { name: 'Winston', title: 'the hospital controller', woman: false, at: 1, lines: [
        'I’m sketching a department budget. Staff is the biggest line, usually well over half. Every schedule change is a money decision.',
        'Nonprofit doesn’t mean no margin. A hospital needs surplus to replace equipment and keep the lights on.' ] },
    ],
  },
  brzezinski: {
    name: 'the Records Room',
    hall: 'commonweal',
    floor: 1,
    lab: 'records',
    labNote: 'Rolling shelves of paper charts beside slates showing electronic records, a code book on a stand, a coding desk and a clerk filing at a cabinet.',
    stations: ['the demonstration table', 'the file shelves', 'the coding desk'],
    teacher: { name: 'Professor Mateo Brzezinski', short: 'Professor Brzezinski', woman: false, subject: 'Health Information Management',
      about: 'Moved a hospital from paper charts to electronic records and a certified coder before that. Loves a tidy chart and says every code is a small true story.',
      hello: 'I moved a hospital from paper charts to computers. Records, codes and privacy are how a patient’s story is kept right and kept safe.' },
    exhibits: [
      { name: 'the paper chart cart', text: 'Until a few decades ago every patient had a paper folder, and a hospital kept thousands on rolling shelves. Today most records are electronic, but the rules about what must be kept, and how long, are older than the computers.' },
      { name: 'the code book', text: 'ICD-10-CM, the system used in the United States to code diagnoses, holds tens of thousands of codes. The country switched to it from ICD-9 on October 1, 2015. Each code turns a clinician’s words into a number a computer can count.' },
    ],
    people: [
      { name: 'Priyanka', title: 'the medical coder', woman: true, at: 2, lines: [
        'I read the doctor’s note and choose the codes. If the note doesn’t say it, I can’t code it. Documentation is everything.',
        'When a note is unclear, I send the doctor a query. It’s polite, specific and never leading.' ] },
      { name: 'Gus', title: 'the records clerk', woman: false, at: 1, lines: [
        'I handle release-of-information requests. Before any record leaves this room, I check who is asking and whether the patient allowed it.',
        'Most mistakes in records are small ones: the wrong name, the wrong date. Those are the ones that do harm.' ] },
    ],
  },
};

export const CLASSES = [
  // ---- Pharmaceutical Sciences & nutrition (the Compounding Room) ----
  { id: 'phar301', code: 'PHAR 301', title: 'Medicinal Chemistry & Drug Design', level: 'advanced', room: 'achterberg', needs: ['chem202', 'chem301'],
    blurb: 'How a drug molecule finds its target in the body, and how chemists change its shape to make it stronger, safer and longer lasting.',
    learn: ['Explain how a drug binds a receptor or an enzyme', 'Relate a molecule’s structure to its potency and side effects', 'Predict whether a molecule will be absorbed', 'Describe the steps from a lead compound to a trial'],
    world: 'Every new medicine began as a molecule someone redesigned. Drug companies, regulators and research labs all hire people who can read structures.',
    outline: ['Drugs, receptors and the lock-and-key idea', 'Structure, activity and potency', 'Absorption and the stability of drug molecules', 'From a lead compound to clinical trials'] },
  { id: 'phar302', code: 'PHAR 302', title: 'Pharmacokinetics & Dosing', level: 'advanced', room: 'achterberg', needs: ['hsci202'],
    blurb: 'The mathematics of what the body does to a drug: how it is absorbed, spread, broken down and cleared, and how that sets the dose.',
    learn: ['Describe absorption, distribution, metabolism and excretion', 'Calculate a half-life and the time to steady state', 'Adjust a dose for weight and kidney function', 'Explain why some drugs need blood-level monitoring'],
    world: 'A dose that is perfect for one patient can poison another. Pharmacists, doctors and drug developers all use these calculations daily.',
    outline: ['ADME: how the body handles a drug', 'Half-life and steady state', 'Dose calculations and kidney function', 'Therapeutic drug monitoring'] },
  { id: 'phar303', code: 'PHAR 303', title: 'Pharmaceutics & Compounding', level: 'advanced', room: 'achterberg', needs: ['chem102'],
    blurb: 'How a drug becomes something a person can safely take: tablets, capsules, liquids, creams and injections, and how a pharmacy mixes them by hand.',
    learn: ['Choose a dosage form for a given drug and patient', 'Explain what excipients do and why they matter', 'Compound a simple solution and cream correctly', 'Describe sterile technique and the USP standards'],
    world: 'Most medicines are made by manufacturers, but hospital and specialty pharmacies still compound for children, allergies and shortages.',
    outline: ['Dosage forms: tablets, capsules, liquids, injections', 'Excipients, solubility and stability', 'Compounding a solution and a cream', 'Sterile technique and USP standards'] },
  { id: 'phar304', code: 'PHAR 304', title: 'Pharmacy Practice & Patient Safety', level: 'advanced', room: 'achterberg', needs: ['hsci202', 'phar302'],
    blurb: 'What happens between a prescription and the patient: checking it, catching interactions and errors, and explaining a medicine so it is taken right.',
    learn: ['Read and verify a prescription line by line', 'Spot a dangerous drug interaction or allergy', 'Describe how pharmacies prevent medication errors', 'Counsel a patient clearly and kindly'],
    world: 'Medication errors harm people every day. The pharmacy is the last safety check before a drug reaches a patient.',
    outline: ['Reading and verifying a prescription', 'Interactions, allergies and contraindications', 'Medication errors and how systems stop them', 'Counseling a patient'] },
  { id: 'nutr201', code: 'NUTR 201', title: 'Nutrition Across the Lifespan', level: 'intermediate', room: 'achterberg', needs: ['nutr101'],
    blurb: 'What the body needs at each stage of life, from pregnancy and infancy to old age, and how diet is changed to manage common diseases.',
    learn: ['Describe nutrient needs in pregnancy and infancy', 'Explain how needs shift in childhood and adolescence', 'Plan a balanced day of eating for an older adult', 'Outline diet advice for diabetes and high blood pressure'],
    world: 'Dietitians, nurses, school and clinic staff all use this. So does anyone feeding a family or caring for an aging parent.',
    outline: ['Pregnancy, breastfeeding and infancy', 'Childhood and the teenage years', 'Adult and older-adult nutrition', 'Diet in diabetes, blood pressure and heart disease'] },

  // ---- Biomedical engineering & exercise testing (the Devices Lab) ----
  { id: 'bme301', code: 'BME 301', title: 'Biomedical Instrumentation & Signals', level: 'advanced', room: 'dolphyne', needs: ['phys101', 'anat201'],
    blurb: 'How sensors and amplifiers turn a heartbeat, a breath or a nerve impulse into a clean signal a clinician can read.',
    learn: ['Explain how electrodes and an amplifier pick up an ECG', 'Spot noise, such as power-line hum, and filter it out', 'Read the P wave, QRS complex and T wave on a strip', 'Describe how a pulse oximeter measures oxygen'],
    world: 'Every monitor in a hospital, from the bedside ECG to a smartwatch, is a chain of sensor, amplifier, filter and display.',
    outline: ['Sensors, electrodes and the body’s signals', 'Amplifiers, noise and filters', 'Reading an ECG strip', 'Pulse oximetry and patient monitors'] },
  { id: 'bme302', code: 'BME 302', title: 'Biomechanics of the Body', level: 'advanced', room: 'dolphyne', needs: ['engr201', 'anat201'],
    blurb: 'Statics and materials applied to bones, muscles and joints: how much force a muscle must make, and what the skeleton can bear.',
    learn: ['Draw a free-body diagram of the forearm holding a weight', 'Estimate the muscle force needed at a joint', 'Explain how bone responds to load and why it breaks', 'Compare joint loads in standing and walking'],
    world: 'Orthopedic implants, prosthetic limbs, helmets and workplace tools are all designed by people who can calculate loads in the body.',
    outline: ['Forces and free-body diagrams of the body', 'Muscles as levers: the elbow and the hip', 'Bone strength, stress and fracture', 'Joint loads in walking and in implants'] },
  { id: 'bme303', code: 'BME 303', title: 'Biomaterials & Medical Devices', level: 'advanced', room: 'dolphyne', needs: ['engr206', 'bio101'],
    blurb: 'What can be safely put into a body, and why: metals, ceramics and polymers in implants, stents, valves and pacemakers.',
    learn: ['Say what makes a material biocompatible', 'Match a material to a device, such as titanium for a screw', 'Describe how a stent and a pacemaker work', 'Explain wear, corrosion and the body’s reaction'],
    world: 'Millions of people live with a device inside them. Making one that lasts decades in warm salt water takes careful materials choices.',
    outline: ['What makes a material safe in the body', 'Metals, ceramics and polymers in implants', 'Stents, pacemakers and heart valves', 'Wear, corrosion and the body’s response'] },
  { id: 'bme304', code: 'BME 304', title: 'Medical Imaging & Device Regulation', level: 'advanced', room: 'dolphyne', needs: ['bme301', 'bme303'],
    blurb: 'How X-ray, CT, MRI and ultrasound see inside the body, and how the FDA decides whether a new device is safe enough to sell.',
    learn: ['Explain how X-ray and CT form an image', 'Compare MRI and ultrasound and when each is used', 'Sort a device into FDA Class I, II or III', 'Describe design controls and a design review'],
    world: 'A device cannot be sold until it is cleared or approved, and every step is documented. Engineers, regulatory staff and quality teams all do this work.',
    outline: ['X-ray and CT: seeing with radiation', 'MRI and ultrasound', 'How the FDA classifies devices: I, II, III', 'Design controls and a design review'] },
  { id: 'exsc301', code: 'EXSC 301', title: 'Energy Balance & Weight Management', level: 'advanced', room: 'dolphyne', needs: ['nutr101', 'kin201'],
    blurb: 'How the body spends and stores energy, why weight is hard to change, and how to counsel someone toward a healthy weight with food, activity and patience.',
    learn: ['Estimate energy use from rest, activity and food', 'Explain the hormones and habits that drive appetite and weight', 'Compare weight-loss approaches by what the evidence shows', 'Counsel a client kindly and refer on when it is beyond your role'],
    world: 'Wellness programs, clinics, gyms and schools all need people who can talk about weight without shame and with solid science.',
    outline: ['Energy in, energy out: metabolism and calorimetry', 'Obesity, appetite and the hormones of weight', 'Diet and exercise: what the evidence says', 'Keeping weight off, and counseling with care'] },
  { id: 'exsc302', code: 'EXSC 302', title: 'Clinical Exercise Physiology', level: 'advanced', room: 'dolphyne', needs: ['kin201', 'hsci201'],
    blurb: 'Exercise as treatment in clinics: monitored training for heart disease, diabetes, lung disease and cancer, and how medicines change the body’s response.',
    learn: ['Describe the phases of cardiac rehabilitation', 'Explain how diabetes medicines change an exercise session', 'Adjust a session for asthma or COPD', 'Name warning signs that stop an exercise session'],
    world: 'Clinical exercise physiologists work beside doctors in cardiac rehab, diabetes clinics and cancer centers.',
    outline: ['Cardiac rehabilitation and the exercise ECG', 'Diabetes, medicines and exercise safety', 'Lung disease and pulmonary rehabilitation', 'Cancer, bone and joint conditions'] },

  // ---- Public health (the Outbreak Room) ----
  { id: 'ph301', code: 'PH 301', title: 'Epidemiology', level: 'advanced', room: 'halvorsrud', needs: ['hsci203'],
    blurb: 'The science of who gets sick, where and why: counting disease, designing studies and tracing an outbreak to its source.',
    learn: ['Tell incidence from prevalence and calculate each', 'Choose a study design: cohort, case-control or trial', 'Follow the steps of an outbreak investigation', 'Explain bias and confounding in plain words'],
    world: 'Health departments, the CDC and hospitals use epidemiology to find a cause quickly, from foodborne illness to a new virus.',
    outline: ['Counting disease: rates, incidence, prevalence', 'Study designs: cohort, case-control, trial', 'Outbreak investigation, step by step', 'Bias, confounding and causes'] },
  { id: 'ph302', code: 'PH 302', title: 'Biostatistics in Practice', level: 'advanced', room: 'halvorsrud', needs: ['hsci203'],
    blurb: 'Statistics for health data, building on how to read a study: summarizing a dataset, choosing the right test, and modeling risk and survival.',
    learn: ['Summarize a health dataset with the right measures and graphs', 'Choose the right test for the kind of data you have', 'Compare groups with a t-test, ANOVA or chi-square test', 'Interpret an odds ratio from a logistic regression'],
    world: 'Every health claim in the news rests on a statistic. Public health analysts must know which are sound and which are noise.',
    outline: ['Describing and graphing health data', 'Choosing a test: t-test, ANOVA, chi-square', 'Regression and odds ratios', 'Survival curves and adjusted rates'] },
  { id: 'ph303', code: 'PH 303', title: 'Health Policy & Public Programs', level: 'advanced', room: 'halvorsrud', needs: ['hsci102'],
    blurb: 'How health rules and programs are made and tested: from a bill to a clinic, the powers of public health and who it is meant to reach.',
    learn: ['Trace how a health policy becomes law and a rule', 'Explain public health powers such as quarantine', 'Name the roles of federal, state and local agencies', 'Weigh a policy by access, cost and equity'],
    world: 'Policy analysts, legislative staff and health department leaders decide which programs exist. Clear thinking here reaches millions.',
    outline: ['How a health policy becomes law', 'Public health powers: quarantine and mandates', 'Agencies: CDC, states and local health departments', 'Evaluating a policy: access, cost, equity'] },
  { id: 'ph304', code: 'PH 304', title: 'Health Promotion & Behavior Change', level: 'advanced', room: 'halvorsrud', needs: ['hsci102'],
    blurb: 'How to help a community change a health habit: why people do what they do, and how to plan, message and measure a program.',
    learn: ['Use a health behavior model to explain a habit', 'Plan a program with a logic model', 'Write a message at a plain reading level', 'Measure whether a program actually worked'],
    world: 'Health educators and community health workers run programs on smoking, vaccination, diabetes and safe sleep for babies.',
    outline: ['Why people act: health behavior models', 'Planning a program with a logic model', 'Messages, communication and health literacy', 'Measuring whether a program worked'] },

  // ---- Environmental health (the Water Room) ----
  { id: 'eh301', code: 'EH 301', title: 'Environmental Toxicology & Risk', level: 'advanced', room: 'karamanlis', needs: ['chem101', 'bio101'],
    blurb: 'How chemicals harm the body, and how experts decide how much risk is too much, one step of the risk assessment at a time.',
    learn: ['Explain why the dose makes the poison', 'Trace how a toxin enters, moves through and leaves the body', 'Describe the health effects of lead and mercury', 'Walk through the four steps of risk assessment'],
    world: 'Cleanup standards, product safety and workplace limits all come from risk assessment. So do the answers to “is my water safe?”',
    outline: ['The dose makes the poison: dose-response', 'How toxins enter, move and leave the body', 'Lead, mercury, pesticides and PFAS', 'The four steps of risk assessment'] },
  { id: 'eh302', code: 'EH 302', title: 'Water, Air & Waste', level: 'advanced', room: 'karamanlis', needs: ['envs101', 'chem101'],
    blurb: 'How communities keep drinking water, air and waste safe: treatment plants, testing, air quality and the handling of hazardous waste.',
    learn: ['Describe how drinking water is treated and disinfected', 'Collect and test a water sample correctly', 'Explain what outdoor and indoor air quality measure', 'Sort household and hazardous waste'],
    world: 'Water utilities, health departments and environmental agencies hire people who can test, read results and act on them.',
    outline: ['Drinking water: sources, treatment and standards', 'Testing water in the field and the lab', 'Outdoor and indoor air quality', 'Solid and hazardous waste'] },
  { id: 'eh303', code: 'EH 303', title: 'Occupational Health & Industrial Hygiene', level: 'advanced', room: 'karamanlis', needs: ['chem101'],
    blurb: 'How to find, measure and control the hazards in a workplace: noise, dust, chemicals, heat and the strain of the work itself.',
    learn: ['Apply the hierarchy of controls to a hazard', 'Measure noise and dust exposure', 'Read the key OSHA rules and injury records', 'Spot ergonomic and heat-stress risks'],
    world: 'Industrial hygienists and safety specialists keep factories, labs, farms and offices from harming the people who work in them.',
    outline: ['The hierarchy of controls', 'Measuring noise, dust and chemical exposure', 'OSHA standards and recordkeeping', 'Ergonomics and heat stress'] },
  { id: 'eh304', code: 'EH 304', title: 'Retail Food Protection & Inspection', level: 'advanced', room: 'karamanlis', needs: ['bio202'],
    blurb: 'How a health inspector keeps restaurants and markets safe: the Food Code, temperature checks, scoring and writing up an inspection, and enforcement.',
    learn: ['Name the Food Code’s main risk factors for illness', 'Check cooking, holding and cooling temperatures with a probe', 'Score a kitchen inspection and write up violations clearly', 'Explain permits, enforcement and the decision to close a kitchen'],
    world: 'Environmental health specialists inspect restaurants, markets and food trucks, and work with doctors to trace an outbreak back to a kitchen.',
    outline: ['The Food Code and the main risk factors', 'Temperature control and cross-contamination', 'Walking an inspection: scoring and writing it up', 'Permits, enforcement and outbreak response'] },

  // ---- Healthcare management (the Stewardship Room) ----
  { id: 'hca301', code: 'HCA 301', title: 'The Healthcare System', level: 'advanced', room: 'ezeigwe', needs: ['hsci102'],
    blurb: 'How care is delivered and paid for in the United States: hospitals, clinics, long-term care, insurers, Medicare, Medicaid and the people who run them.',
    learn: ['Describe the main settings where care is delivered', 'Explain who pays: private insurance, Medicare, Medicaid', 'Compare fee-for-service with value-based payment', 'Weigh access, cost and quality as trade-offs'],
    world: 'Anyone who manages, plans or advises in health care needs a map of how the pieces fit, and why the bills look the way they do.',
    outline: ['Who delivers care: hospitals, clinics, long-term care', 'Who pays: private insurance, Medicare and Medicaid', 'How providers are paid: fee-for-service to value', 'Access, cost and quality in the United States'] },
  { id: 'hca302', code: 'HCA 302', title: 'Healthcare Finance', level: 'advanced', room: 'ezeigwe', needs: ['hca301', 'acct101'],
    blurb: 'Money in a health organization: reading its statements, building a department budget, setting prices and judging a big purchase.',
    learn: ['Read a hospital’s balance sheet and income statement', 'Explain revenue, margin and nonprofit status', 'Build a department budget and explain a variance', 'Judge a capital purchase by cost and payback'],
    world: 'Managers who understand the numbers get to make the case for a new clinic, a new machine or another nurse.',
    outline: ['Reading a hospital’s financial statements', 'Revenue, margins and nonprofit status', 'Budgeting a department and variance analysis', 'Pricing, contracts and capital decisions'] },
  { id: 'hca303', code: 'HCA 303', title: 'Health Law & Ethics', level: 'advanced', room: 'ezeigwe', needs: ['hsci102'],
    blurb: 'The laws that shape health care and the ethical questions behind them: malpractice, fraud and abuse laws, compliance and how hard cases are decided.',
    learn: ['Apply the four elements of negligence to a case', 'Describe the Anti-Kickback and Stark laws', 'Outline what a compliance program contains', 'Work a hard ethics case with a clear method'],
    world: 'A manager who knows these rules can keep an organization out of trouble and steer a difficult decision back to the patient.',
    outline: ['Negligence, malpractice and risk management', 'Fraud and abuse: Anti-Kickback and Stark laws', 'Compliance programs, False Claims Act, EMTALA', 'Ethics committees and hard cases'] },
  { id: 'hca304', code: 'HCA 304', title: 'Healthcare Operations & Quality', level: 'advanced', room: 'ezeigwe', needs: ['hca301'],
    blurb: 'How to make a clinic or hospital run well: patient flow, staffing, Lean and Six Sigma, safety measures and quality improvement projects.',
    learn: ['Analyze patient flow and find the bottleneck', 'Apply Lean ideas to remove waste in a clinic', 'Choose measures of quality, safety and experience', 'Lead a small improvement project with PDSA'],
    world: 'Shorter waits, fewer errors and happier staff are the daily work of operations and quality leaders in every health system.',
    outline: ['Patient flow, queues and capacity', 'Lean and Six Sigma in a clinic', 'Measuring quality: outcomes, safety, experience', 'Leading a quality project with PDSA'] },

  // ---- Health information management (the Records Room) ----
  { id: 'him301', code: 'HIM 301', title: 'Health Records & Clinical Coding', level: 'advanced', room: 'brzezinski', needs: ['hsci101', 'anat201'],
    blurb: 'What a medical record holds, who writes it, and how diagnoses and procedures are turned into ICD-10-CM, ICD-10-PCS and CPT codes.',
    learn: ['List the parts of a medical record and who owns each', 'Find what is codable in a clinical note', 'Assign a basic ICD-10-CM diagnosis code', 'Explain what CPT and ICD-10-PCS procedure codes represent'],
    world: 'Coders turn a chart into the numbers that drive billing, research and public health reports.',
    outline: ['The medical record: contents and authors', 'Reading a chart to find what is codable', 'ICD-10-CM diagnosis codes', 'Procedure codes: CPT and ICD-10-PCS'] },
  { id: 'him302', code: 'HIM 302', title: 'Privacy, Security & HIPAA', level: 'advanced', room: 'brzezinski', needs: ['hsci102'],
    blurb: 'The rules that keep a patient’s information private: what HIPAA protects, a patient’s rights, security safeguards and what to do after a breach.',
    learn: ['Define protected health information', 'Explain a patient’s rights to see and correct a record', 'Describe administrative, physical and technical safeguards', 'Respond to a breach and a release request correctly'],
    world: 'Privacy officers and records staff are the people patients trust with their most personal information.',
    outline: ['The Privacy Rule: PHI, uses and limits', 'Patient rights: access and amendment', 'Security safeguards and breach response', 'Release of information in real cases'] },
  { id: 'him303', code: 'HIM 303', title: 'Health Data & Informatics', level: 'advanced', room: 'brzezinski', needs: ['it101', 'him301'],
    blurb: 'How electronic records work, how systems exchange data, and how clean data becomes dashboards and better decisions at the bedside.',
    learn: ['Describe how an electronic health record is organized', 'Explain data standards such as HL7 and FHIR', 'Check a dataset for quality problems', 'Name risks and benefits of decision-support tools'],
    world: 'Hospitals run on data. Informatics staff connect systems and make sure the numbers can be trusted.',
    outline: ['Electronic health records and how they are built', 'Standards: HL7, FHIR and interoperability', 'Data quality, dashboards and decision support', 'Using health data responsibly'] },
  { id: 'him304', code: 'HIM 304', title: 'Revenue Cycle & Reimbursement', level: 'advanced', room: 'brzezinski', needs: ['him301'],
    blurb: 'How a visit becomes a payment: registration, coding, claims, payers, denials and audits, and keeping a claim clean.',
    learn: ['Trace the revenue cycle from registration to payment', 'Explain how claims, DRGs and fee schedules pay', 'Respond to a denial and an appeal', 'Apply charge-capture and compliance checks'],
    world: 'Without a clean claim a hospital is not paid. Revenue cycle teams keep the money flowing so care can continue.',
    outline: ['From registration to payment: the revenue cycle', 'Claims, DRGs and fee schedules', 'Denials, audits and appeals', 'Charge capture and clean claims'] },
];

export const MAJORS = [
  { id: 'biomedical', name: 'Biomedical Engineering', hallId: 'apothecary', open: true,
    about: 'Apply engineering to the body: monitors, implants, imaging and the rules that keep devices safe.',
    likes: ['build', 'care', 'tech', 'numbers'],
    degree: ['engr101', 'math201', 'phys101', 'chem101', 'bio101', 'math202', 'anat201', 'engr201', 'engr206', 'bme301', 'bme302', 'bme303', 'bme304'],
    minor: ['anat201', 'bme301', 'bme302', 'bme303', 'bme304'],
    careers: ['Biomedical engineer', 'Medical device designer', 'Clinical engineer', 'Quality engineer', 'Regulatory affairs associate'],
    also: ['engineering'] },
  { id: 'pharmsci', name: 'Pharmaceutical Sciences', hallId: 'apothecary', open: true,
    about: 'The chemistry and biology of medicines, and the first step toward a Pharm.D.',
    likes: ['puzzle', 'care', 'nature', 'hands'],
    degree: ['bio101', 'chem101', 'chem102', 'chem201', 'chem202', 'chem301', 'anat201', 'hsci202', 'phar301', 'phar302', 'phar303', 'phar304'],
    minor: ['hsci202', 'phar301', 'phar302', 'phar303', 'phar304'],
    careers: ['Pharmaceutical scientist', 'Pharmacy technician', 'Quality control chemist', 'Clinical research associate', 'Pharmacist (after the Pharm.D.)'] },
  { id: 'publichealth', name: 'Public Health', hallId: 'commonweal', open: true,
    about: 'Protect whole communities: track disease, read the data, shape policy and help people change habits.',
    likes: ['people', 'why', 'care', 'justice'],
    degree: ['hsci101', 'hsci102', 'bio101', 'nutr101', 'hsci203', 'ph301', 'ph302', 'ph303', 'ph304'],
    minor: ['hsci203', 'ph301', 'ph302', 'ph303', 'ph304'],
    careers: ['Public health analyst', 'Health educator', 'Community health worker', 'Epidemiologist (often with an MPH)', 'Health policy aide'] },
  { id: 'envhealth', name: 'Environmental Health', hallId: 'commonweal', open: true,
    about: 'Keep water, air, food and workplaces safe for the people who depend on them.',
    likes: ['nature', 'earth', 'care', 'hands'],
    degree: ['envs101', 'chem101', 'bio101', 'bio202', 'hsci203', 'eh301', 'eh302', 'eh303', 'eh304'],
    minor: ['envs101', 'eh301', 'eh302', 'eh303', 'eh304'],
    careers: ['Environmental health specialist', 'Industrial hygienist', 'Food safety inspector', 'Occupational safety specialist', 'Environmental compliance officer'] },
  { id: 'exercisesci', name: 'Exercise Science & Nutrition', hallId: 'apothecary', open: true,
    about: 'Train, test and feed the body: exercise physiology, nutrition and programs for health and performance.',
    likes: ['body', 'care', 'people', 'teach'],
    degree: ['kin101', 'anat201', 'anat202', 'nutr101', 'kin201', 'hsci201', 'kin202', 'kin205', 'nutr201', 'kin301', 'exsc301', 'exsc302'],
    minor: ['nutr101', 'kin201', 'kin301', 'exsc301', 'exsc302'],
    careers: ['Exercise physiologist', 'Cardiac rehab specialist', 'Strength and conditioning coach', 'Wellness program coordinator', 'Personal trainer'] },
  { id: 'healthmgmt', name: 'Healthcare Management & Administration', hallId: 'commonweal', open: true,
    about: 'Run the clinics and hospitals where care happens: money, law, people and quality.',
    likes: ['lead', 'people', 'money', 'care'],
    degree: ['hsci101', 'hsci102', 'bus101', 'acct101', 'mgt201', 'hca301', 'hca302', 'hca303', 'hca304'],
    minor: ['mgt201', 'hca301', 'hca302', 'hca303', 'hca304'],
    careers: ['Health services manager', 'Practice administrator', 'Department manager', 'Compliance coordinator', 'Quality improvement specialist'] },
  { id: 'healthinfo', name: 'Health Information Management', hallId: 'commonweal', open: true,
    about: 'Keep the record true, private and usable: coding, privacy, health data and payment.',
    likes: ['puzzle', 'tech', 'numbers', 'care'],
    degree: ['hsci101', 'anat201', 'anat202', 'hsci201', 'it101', 'hsci102', 'him301', 'him302', 'him303', 'him304'],
    minor: ['hsci101', 'him301', 'him302', 'him303', 'him304'],
    careers: ['Medical coder', 'Health information technician', 'Clinical documentation specialist', 'Privacy and compliance analyst', 'Health data analyst'] },
];

export const PATHS = [
  { id: 'pharmacist', title: 'How to become a pharmacist', steps: [
    'Finish the prerequisites: chemistry, organic chemistry, biology, physics, calculus and statistics. Most schools want two to four years of college first.',
    'Apply through PharmCAS, the common application most schools use. The PCAT was retired, so schools weigh grades, interviews and experience. Check each school.',
    'Earn a Doctor of Pharmacy (Pharm.D.) at a school accredited by the ACPE: usually four years of professional study, with rotations in real pharmacies.',
    'Register as a pharmacy intern with your state board and log the supervised practice hours it requires. Hours differ by state.',
    'Apply to your state board of pharmacy for a license. Each state licenses separately, and the board approves you to sit the exams.',
    'Pass the NAPLEX, the national pharmacist licensing exam.',
    'Pass the MPJE, the law exam, or your state’s own law exam where it has one. Check your state.',
    'Receive your license and renew it on your state’s schedule, with continuing education. Optional: a residency and board certification for hospital work.' ] },
  { id: 'rhia', title: 'How to become a registered health information administrator', steps: [
    'Choose a bachelor’s degree in health information management at a program accredited by CAHIIM, the field’s accrediting commission.',
    'Learn the core: medical terminology, anatomy, coding, privacy law, health data and the revenue cycle.',
    'Complete the program’s professional practice experience, working in a real hospital or clinic records department.',
    'Apply to AHIMA, the professional association, for the RHIA exam once you are a graduate or in your final term of an accredited program.',
    'Pass the RHIA exam to earn the Registered Health Information Administrator credential.',
    'Keep it current: earn continuing education units and renew every two years on AHIMA’s schedule.',
    'Consider a coding credential too, such as the CCS or the AAPC’s CPC, if you want to work in coding.' ] },
  { id: 'cph', title: 'How to become certified in public health (CPH)', steps: [
    'Earn a bachelor’s, master’s or doctoral degree from a public health school or program accredited by CEPH.',
    'Gain core knowledge in epidemiology, biostatistics, policy, behavior and environmental health.',
    'Apply to the National Board of Public Health Examiners (NBPHE). Graduates, and students in their final term, are eligible.',
    'Pass the CPH exam, which covers the core areas of public health.',
    'Many jobs, such as epidemiologist, ask for a Master of Public Health (MPH). The CPH helps either way.',
    'Keep the credential by earning 50 recertification credits every two years.' ] },
];
