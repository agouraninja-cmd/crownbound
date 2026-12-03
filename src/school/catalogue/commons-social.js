// Highstrand Commons, the Gen Ed & Liberal Arts Campus — the social sciences,
// communication and journalism (the College of Arts & Sciences).
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// HALLS (the Commons' builders have a place ready for each)
//   a hall of the social sciences: four rooms, two on each floor
//   a hall of communication and journalism: three rooms, two downstairs and one up
//
// MAJORS (id · name · code prefix · classes)
//   psychology       Psychology                         PSY    8
//   sociology        Sociology                          SOC    6
//   polisci          Political Science                  POLS   7
//   criminaljustice  Criminal Justice                   CJ     7
//   communication    Communication & Public Speaking    COMM   6
//   journalism       Journalism                         JOUR   6
//
// SHARED CLASSES whose home is this file. Other peaks' degrees name them by id, so each is
// written here with exactly this id, code and title (scripts/catalogue-check.mjs holds the
// list, REGISTRY, and checks it):
//   psy101 Intro to Psychology · soc101 Intro to Sociology · comm101 Public Speaking ·
//   pols101 Intro to Government & Politics · cj101 Intro to Criminal Justice ·
//   jour101 News Writing & Reporting
//
// PATHS: the roads to a licensed profession that begin among these majors, if any (one to
// three for the whole peak; the Commons' other files bring theirs).
//
// BUDGET: 40 classes, 7 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs commons-social` checks this file.

export const CAMPUS = 'commons';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
