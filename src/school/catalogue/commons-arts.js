// Highstrand Commons, the Gen Ed & Liberal Arts Campus — the arts and
// humanities, and the Great Theater (the College of Arts & Sciences).
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// HALLS (the Commons' builders have a place ready for each)
//   a hall of the humanities: four rooms, two on each floor
//   theater   THE GREAT THEATER (the owner: "Create a big theater that occasionally will host
//             live performances or plays or talent shows"). Its arts rooms are classrooms,
//             three of them: a studio, a music room, and the stage itself — the Theater
//             major's classroom (its desks are the front row's seats).
//
// MAJORS (id · name · code prefix · classes)
//   history     History              HIST   8
//   philosophy  Philosophy           PHIL   6
//   religion    Religious Studies    REL    6
//   art         Visual Arts          ART    7
//   theater     Theater              THEA   7
//   music       Music                MUS    6
//   (English & Writing — `english`, ENG 101–303, the Scriptorium — is commons.js's, and is
//   not touched.)
//
// SHARED CLASSES whose home is this file. Other peaks' degrees name them by id, so each is
// written here with exactly this id, code and title (scripts/catalogue-check.mjs holds the
// list, REGISTRY, and checks it):
//   phil101 Intro to Philosophy · phil102 Ethics · hist101 World History I ·
//   hist102 World History II · hist103 American History · art101 Drawing I ·
//   thea101 Intro to Theater · mus101 Music Fundamentals · rel101 World Religions
//
// PATHS: the roads to a licensed profession that begin among these majors, if any (one to
// three for the whole peak; the Commons' other files bring theirs).
//
// BUDGET: 40 classes, 7 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs commons-arts` checks this file.

export const CAMPUS = 'commons';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
