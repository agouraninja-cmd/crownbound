// Highstrand Commons, the Gen Ed & Liberal Arts Campus — the sciences, and the
// Graduate College (the College of Arts & Sciences).
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// HALLS
//   math     the EXISTING domed two-storey hall east of the Great Lawn. It was the Hall of
//            Computer Science; CS has moved to Coppercrown (tech.js). Its four physical
//            rooms keep their names — on the ground floor "the Lantern Room" and "the Tide
//            Room", upstairs "the Ivy Room" and "the Tower Room" — with FOUR NEW professors
//            (new room ids) who teach Mathematics and Physics. The builders know each room
//            by its NAME, so the four names must be written exactly so.
//   a new hall for Biology, Chemistry and Environmental Science: four lab rooms, two on
//            each floor (a real glasshouse stands beside it)
//   grad     the Graduate College: one seminar room, where GRAD 601–604 are taught. It is
//            the Belvedere's round reading room, across the ivy bridge from the math hall's
//            upper floor: a round table, a hearth, bound dissertations on the shelves.
//
// MAJORS (id · name · code prefix · classes)
//   math       Mathematics              MATH   10: the shared ten below
//   physics    Physics                  PHYS   6: the shared four + phys301, phys302
//   chemistry  Chemistry                CHEM   7: the shared five + two
//   biology    Biology                  BIO    8: the shared four + four
//   envsci     Environmental Science    ENVS   5
//   liberal    Liberal Arts & General Studies  —  NO classes of its own: a sampler degree of
//              about ten first classes from across the Commons, written from the shared
//              classes of all three Commons files (this one, commons-social.js, commons-arts.js)
//   The Graduate College's GRAD 601–604 are not a major: they are the PhD's four classes,
//   whatever the field (DOCTORAL, university.js). GRAD 604's lessons ARE the dissertation's
//   milestones — question, literature review, method, a chapter, abstract, defense — each
//   ending in a real piece of writing.
//
// SHARED CLASSES whose home is this file. Other peaks' degrees name them by id, so each is
// written here with exactly this id, code and title (scripts/catalogue-check.mjs holds the
// list, REGISTRY, and checks it):
//   math101 College Algebra · math102 Precalculus & Trigonometry · math103 Statistics ·
//   math201 Calculus I · math202 Calculus II · math203 Calculus III: Many Variables ·
//   math204 Linear Algebra · math301 Differential Equations · math302 Discrete Math & Proof ·
//   math303 Probability
//   phys101 Physics I: Motion & Forces · phys102 Physics II: Electricity & Magnetism ·
//   phys201 Waves, Light & Heat · phys202 Modern Physics
//   chem101 General Chemistry I · chem102 General Chemistry II · chem201 Organic Chemistry I ·
//   chem202 Organic Chemistry II · chem301 Biochemistry
//   bio101 Biology I: Cells & Genes · bio102 Biology II: Life & Ecosystems · bio201 Genetics ·
//   bio202 Microbiology
//   envs101 Environmental Science
//   grad601 Research Methods · grad602 Scholarly Reading & Writing ·
//   grad603 Teaching & Presenting Your Work · grad604 The Dissertation
//
// PATHS: the roads to a licensed profession that begin among these majors, if any (one to
// three for the whole peak; the Commons' other files bring theirs).
//
// BUDGET: about 40 classes, 9 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs commons-sciences` checks this file.

export const CAMPUS = 'commons';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
