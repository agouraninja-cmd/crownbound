// Highstrand University as a whole: its name, its ten peaks and the ring of
// bridges between them, general education, the doctorate, and the counselors'
// help in choosing a major and in finding work — words only (it loads in plain
// node). The halls, rooms, classes and majors of each peak are in the data
// files beside this one; ../catalogue.js joins them all, and is the one file
// the rest of the game imports.

export const UNIVERSITY = {
  name: 'Highstrand University',
  short: 'Highstrand',
  // where it stands, for the map and the counselor
  seat: 'the summit of the Grimfells',
};

// the counselor at the gate of the Commons, where the road from the village
// arrives (counselorTalk.js). Each of the other peaks has a counselor of its
// own: CAMPUSES[].advisor, below.
export const COUNSELOR = { name: 'Counselor Maren', short: 'Maren', woman: true };

// The levels, in order, with the words the catalogue uses for them.
export const LEVELS = [
  { id: 'basic', name: 'Basic', floor: 'the ground floor' },
  { id: 'intermediate', name: 'Intermediate', floor: 'upstairs' },
  { id: 'advanced', name: 'Advanced', floor: 'upstairs' },
];

// The ten peaks (the owner, 2026-12-03: "I want Highstrand to be finished …
// the campuses need to be designed with thought and care based on the
// specialty of the category that mountain is teaching"), in the order the
// bridges join them: each is bridged to the one before it and the one after
// it, and the last back to the first. The bridges are free; the blimp flies
// between any two peaks for a fare. The road from the village and Hollin Cross
// still arrives at the Commons' gate.
export const RING = ['commons', 'languages', 'law', 'business', 'construction', 'engineering', 'tech', 'health', 'sports', 'farming'];

// What each peak is. `plain` is always shown with the name: a newcomer cannot
// know that Goldmark is where business is taught.
const PEAKS = {
  commons: {
    name: 'Highstrand Commons',
    plain: 'the Gen Ed & Liberal Arts Campus',
    college: 'College of Arts & Sciences',
    about: 'Where every student begins: general education, English, math and the sciences, the social sciences, and the arts.',
    advisor: COUNSELOR,
  },
  languages: {
    name: 'Manytongues',
    plain: 'the Language Campus',
    college: 'College of World Languages',
    about: 'The world’s great languages, each in a pavilion of its own, taught until you can truly read and speak them.',
    advisor: { name: 'Counselor Amara', short: 'Amara', woman: true },
  },
  law: {
    name: 'Gavelrock',
    plain: 'the Law Campus',
    college: 'College of Law',
    about: 'The law, from a first class to the J.D.: legal studies, paralegal work, and a moot court to argue in.',
    advisor: { name: 'Counselor Marcus', short: 'Marcus', woman: false },
  },
  business: {
    name: 'Goldmark',
    plain: 'the Business Campus',
    college: 'College of Business',
    about: 'How money and companies work: accounting, finance, marketing, management, economics, and starting your own.',
    advisor: { name: 'Counselor Priya', short: 'Priya', woman: true },
  },
  construction: {
    name: 'Keystone',
    plain: 'the Real Estate & Construction Campus',
    college: 'College of Real Estate & the Built Environment',
    about: 'Land and what gets built on it: real estate, construction, civil engineering, city planning and architecture.',
    advisor: { name: 'Counselor Mateo', short: 'Mateo', woman: false },
  },
  engineering: {
    name: 'Ironhold',
    plain: 'the Engineering Campus',
    college: 'College of Engineering',
    about: 'Every kind of engineering, from aerospace to robotics, on one shared core of math, physics and design.',
    advisor: { name: 'Counselor Ingrid', short: 'Ingrid', woman: true },
  },
  tech: {
    name: 'Coppercrown',
    plain: 'the Tech Campus',
    college: 'College of Computing & Technology',
    about: 'Computing and the machines under it: software, AI, IT, security, data, and the engineering of circuits and chips.',
    advisor: { name: 'Counselor Kenji', short: 'Kenji', woman: false },
  },
  health: {
    name: 'Heartsease',
    plain: 'the Health Campus',
    college: 'College of Health Sciences',
    about: 'The health professions: nursing, the road to medicine, therapy, pharmacy, public health and running a hospital.',
    advisor: { name: 'Counselor Naomi', short: 'Naomi', woman: true },
  },
  sports: {
    name: 'Laurelcrest',
    plain: 'the Sports Campus',
    college: 'College of Sport & Human Performance',
    about: 'The science and the business of sport: kinesiology, coaching, athletic training, sport management and media.',
    advisor: { name: 'Counselor Andre', short: 'Andre', woman: false },
  },
  farming: {
    name: 'Greenmantle',
    plain: 'the Farming & Agriculture Campus',
    college: 'College of Agriculture',
    about: 'Feeding the world: crops, livestock, soil, horticulture, food science, and the business of a farm.',
    advisor: { name: 'Counselor Eli', short: 'Eli', woman: false },
  },
};

// A peak, as the rest of the game reads it (CAMPUSES[id]):
//   id         its key: what a data file's CAMPUS says, and what RING holds
//   n          its number round the ring, 1 to 10
//   name       the peak's own name ('Goldmark')
//   plain      what it is, in plain words ('the Business Campus')
//   college    the college that teaches there
//   about      one sentence: what is studied there
//   advisor    its counselor: { name, short, woman } (the Commons' is Maren, at the gate)
//   neighbors  [before, after]: the two peaks its bridges lead to
export const CAMPUSES = Object.fromEntries(
  RING.map((id, i) => [id, { id, n: i + 1, ...PEAKS[id], neighbors: [RING[(i + RING.length - 1) % RING.length], RING[(i + 1) % RING.length]] }])
);

// General education (the owner, 2026-12-03: "Move English to the Gen Ed area" —
// English a major AND general education, as at a real college; then "for all
// majors only make english 101 and 102 required"): ENG 101 and 102, which every
// student takes whatever the major, taught downstairs in the Scriptorium on the
// Commons. They are still the English major's first two; no other degree lists
// them — programOf() (../catalogue.js) adds them to every one.
// `start`: where a student with no major yet begins.
export const GEN_ED = {
  name: 'General Education',
  short: 'Gen Ed',
  about: 'Two classes every student takes, whatever the major: writing clearly and the essay.',
  classes: ['eng101', 'eng102'],
  start: ['eng101', 'eng102'],
  // where they are taught, in a sentence's middle
  where: 'downstairs in the Scriptorium',
};

// What a student may be drawn to: the marks a major wears (MAJORS[].likes, two
// to four of these) and a reply in PICKING adds to. Each with what it means,
// in a few words that follow "You like …".
export const MARKS = {
  build: 'making things that work',
  puzzle: 'working at a hard problem until it gives',
  tech: 'computers, machines and how they work',
  people: 'understanding people and working with them',
  lead: 'running things: a team, a project, a company',
  money: 'money, markets and what things are worth',
  create: 'making something new: art, stories, ideas',
  why: 'asking why the world is the way it is',
  nature: 'living things and the natural world',
  care: 'looking after people who need help',
  body: 'the human body, movement and sport',
  words: 'reading, writing and languages',
  justice: 'fairness, rules and standing up for people',
  earth: 'the land: soil, rock, water and what is built on it',
  hands: 'working with your hands, with real tools',
  numbers: 'figures, data and exact answers',
  perform: 'a stage, a field or a microphone',
  design: 'how things look, feel and fit together',
  teach: 'explaining things and helping others learn',
};

// A counselor's help in choosing: four questions, each reply adding to the
// majors that share its marks (MAJORS[].likes). Every mark in MARKS can be
// reached by some reply — scripts/catalogue-check.mjs sees that it stays so.
export const PICKING = [
  {
    ask: 'What would you rather spend a free afternoon doing?',
    replies: [
      { say: 'Building something — an app, a gadget, anything.', marks: ['build', 'tech'] },
      { say: 'Talking with people, selling an idea, leading a team.', marks: ['people', 'lead'] },
      { say: 'Working out a puzzle until it clicks.', marks: ['puzzle', 'numbers'] },
      { say: 'Making something creative — drawing, writing, music.', marks: ['create', 'words', 'perform'] },
      { say: 'Being outside — a sport, a hike, work in a garden.', marks: ['body', 'nature', 'earth'] },
    ],
  },
  {
    ask: 'Which question pulls at you most?',
    replies: [
      { say: '“How does this work, and could I make one?”', marks: ['build', 'tech'] },
      { say: '“How could this make money?”', marks: ['money', 'lead'] },
      { say: '“Why do people do that?”', marks: ['people', 'why'] },
      { say: '“Why does nature work this way?”', marks: ['why', 'nature'] },
      { say: '“Is that fair — and who gets to decide?”', marks: ['justice', 'why'] },
    ],
  },
  {
    ask: 'What kind of work would you like to be doing in ten years?',
    replies: [
      { say: 'Running my own company, or a family one.', marks: ['lead', 'money', 'people'] },
      { say: 'Building software or technology.', marks: ['tech', 'build'] },
      { say: 'Something with numbers and analysis.', marks: ['numbers', 'puzzle', 'money'] },
      { say: 'Designing things people see and use.', marks: ['design', 'create'] },
      { say: 'Looking after people — healing, teaching, helping.', marks: ['care', 'teach', 'people'] },
    ],
  },
  {
    ask: 'Last one. Where would you be happiest working?',
    replies: [
      { say: 'In a workshop or a studio, making things with real tools.', marks: ['hands', 'build', 'design'] },
      { say: 'Outdoors — on the land, a farm, a building site.', marks: ['earth', 'nature', 'hands'] },
      { say: 'On a stage, a field, or behind a microphone.', marks: ['perform', 'body'] },
      { say: 'In a library or a lab, getting to the bottom of things.', marks: ['words', 'why'] },
      { say: 'Where people need help — a clinic, a school, a courtroom.', marks: ['care', 'teach', 'justice'] },
    ],
  },
];

// The doctorate (the owner, 2026-12-03: "Create a PhD and a minor option as
// well"). A PhD may be taken in any field: it asks that field's degree —
// finished here, or attested (the honor system, as everywhere in the game) —
// and then the Graduate College's four classes, GRAD 601–604, taught on the
// Commons whatever the field. The last of them is the dissertation itself,
// milestone by milestone. (The law's own doctorate, the J.D., is a major:
// `kind: 'professional'`.) doctorateOf() in ../catalogue.js lists the classes.
export const DOCTORAL = {
  name: 'Doctor of Philosophy',
  short: 'PhD',
  college: 'the Graduate College',
  about: 'A doctorate in any field: finish its degree, then the Graduate College’s four classes. The last one is your dissertation.',
  classes: ['grad601', 'grad602', 'grad603', 'grad604'],
  // 'Biology' → 'Doctor of Philosophy in Biology'; a major's note in brackets is
  // left off: 'Physical Therapy (Pre-PT)' → 'Doctor of Philosophy in Physical Therapy'
  title: (majorName) => `Doctor of Philosophy in ${String(majorName).replace(/\s*\([^)]*\)\s*$/, '')}`,
};

// Finding work (the owner, 2026-12-03: "have the counselor … help you find an
// internship or job"): what any counselor says to a student who asks, as it is
// done in the United States today. `steps` are said in order; `deeds` are
// things he can put on his own Quest Board (each a real thing to do this
// week); `links` are the real places to look — free, and worth knowing by name.
// What a field's jobs are called is each major's `careers`; the long roads to
// a licensed profession (a doctor, a lawyer, a CPA …) are the peaks' PATHS.
export const JOB_HUNT = {
  internship: {
    steps: [
      'Pick two or three kinds of work you’d like to try, and read what each one is really like in the Occupational Outlook Handbook.',
      'Write a one-page résumé: classes, projects, jobs, clubs and skills. No experience yet? Class projects and volunteer work count.',
      'Set up Handshake through your college’s career center, and fill in a LinkedIn profile. Many internships are posted on one or the other.',
      'Start early: big companies pick summer interns the fall before, smaller ones in spring. Apply to ten or more, and ask whether each one is paid.',
      'Ask people: a professor, a relative, your boss at a part-time job. “Could I ask about your work for fifteen minutes?” opens more doors than any form.',
      'Before an interview, practice out loud: who you are, one project you’re proud of, two questions for them. Send a thank-you note the same day.',
    ],
    deeds: [
      'Write a one-page résumé',
      'Set up my Handshake and LinkedIn profiles',
      'Apply to three internships this week',
      'Ask one person about their work for 15 minutes',
    ],
  },
  job: {
    steps: [
      'Choose two or three job titles to aim at. Look each one up in the Occupational Outlook Handbook: the pay, the outlook, and what it asks for.',
      'Fit your résumé to each posting: one page, strong verbs, real numbers, and the posting’s own key words. Software often screens résumés first.',
      'Search LinkedIn, Indeed, Handshake and company career pages, and USAJOBS for federal work. Set alerts so new postings come to you.',
      'Tell everyone you know that you’re looking. Many jobs are filled by referral, so ask people in the field for a short talk, and who else to meet.',
      'Get ready for interviews with true stories: a problem you solved, a mistake you fixed, a team you worked on. Tell each as situation, action, result.',
      'When an offer comes, get it in writing and look up the going pay. Asking politely for more is normal. Then answer by the date you promised.',
    ],
    deeds: [
      'Fit my résumé to one real job posting',
      'Apply to five jobs this week',
      'Practice three interview stories out loud',
      'Message two people who do the job I want',
    ],
  },
  links: [
    { name: 'Occupational Outlook Handbook', url: 'https://www.bls.gov/ooh/', what: 'The U.S. government’s guide to hundreds of jobs: what each pays, what it asks for, and whether it is growing.' },
    { name: 'O*NET OnLine', url: 'https://www.onetonline.org/', what: 'Look up any job: its daily tasks, the skills it uses, and related jobs you may not have thought of.' },
    { name: 'Handshake', url: 'https://joinhandshake.com/', what: 'The job board many U.S. colleges use for internships and first jobs. Sign in through your school.' },
    { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/', what: 'Job postings, and the people who work at each company — the best place to find someone to ask.' },
    { name: 'Indeed', url: 'https://www.indeed.com/', what: 'One of the largest job sites: search by job title and city, and set alerts for new postings.' },
    { name: 'USAJOBS', url: 'https://www.usajobs.gov/', what: 'Every U.S. federal government job and internship, with the Pathways programs for students and new graduates.' },
  ],
};

// Majors that have gone by another id: a save made before the Ten Peaks may
// name one. majorById() (../catalogue.js) follows these. "Engineering" was one
// major with a hall still to be built; it is a whole peak now, and the nearest
// to what it promised — designing and building machines — is Mechanical
// Engineering.
export const MAJOR_ALIASES = { engineering: 'mechanical' };
