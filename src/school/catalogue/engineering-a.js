// Ironhold, the Engineering Campus — the College of Engineering: the
// engineering core, and the first nine majors. (engineering-b.js holds the
// other nine.)
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// EVERY ENGINEERING DEGREE: math201, math202, phys101 (+ phys102 where it is needed) — they
// are the Commons' (commons-sciences.js) — then the ENGR core that fits, then 3 classes of
// its own.
//
// THE ENGR CORE (9 classes), taught here and SHARED: other peaks' degrees name these by id,
// so each is written with exactly this id, code and title (scripts/catalogue-check.mjs holds
// the list, REGISTRY, and checks it):
//   engr101 Intro to Engineering & Design · engr102 Engineering Graphics & CAD ·
//   engr201 Statics · engr202 Dynamics · engr203 Thermodynamics ·
//   engr204 Mechanics of Materials · engr205 Fluid Mechanics · engr206 Materials Science ·
//   engr301 Engineering Economics, Ethics & Project Management
//
// MAJORS (id · name · code prefix), 3 classes of its own each
//   aerospace         Aerospace Engineering               AERO
//   chemicaleng       Chemical Engineering                CHE
//   industrial        Industrial & Systems Engineering    ISE
//   materials         Materials Science & Engineering     MSE
//   environmentaleng  Environmental Engineering           ENVE
//   nuclear           Nuclear Engineering                 NUC
//   petroleum         Petroleum Engineering               PETE
//   mining            Mining & Geological Engineering     MINE
//   oceaneng          Marine & Ocean Engineering          OCE
//
// CROSS-LISTED: nine engineering majors are taught on other peaks, and this peak's counselor
// names them too (each carries `also: ['engineering']` in its own file) — mechanical,
// electrical, computereng, software and semiconductors on Coppercrown; civil and archeng on
// Keystone; biomedical on Heartsease; ageng on Greenmantle.
//
// PATHS: one to three road maps to a licensed profession for the peak — the engineer's
// license (the FE exam, then the PE), for one. engineering-b.js may bring its own.
//
// BUDGET (both files together): 9 + 18 × 3 = 63 classes, 11 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs engineering-a` checks this file.

export const CAMPUS = 'engineering';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
