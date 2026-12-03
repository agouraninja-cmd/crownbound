// Ironhold, the Engineering Campus — the College of Engineering: nine more
// majors. (engineering-a.js holds the engineering core and the first nine.)
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// EVERY ENGINEERING DEGREE: math201, math202, phys101 (+ phys102 where it is needed) — they
// are the Commons' (commons-sciences.js) — then the ENGR core that fits, then 3 classes of
// its own. The ENGR core is engineering-a.js's and is named here by id, never written again:
//   engr101 Intro to Engineering & Design · engr102 Engineering Graphics & CAD ·
//   engr201 Statics · engr202 Dynamics · engr203 Thermodynamics ·
//   engr204 Mechanics of Materials · engr205 Fluid Mechanics · engr206 Materials Science ·
//   engr301 Engineering Economics, Ethics & Project Management
//
// MAJORS (id · name · code prefix), 3 classes of its own each
//   robotics        Robotics & Mechatronics             ROB
//   automotive      Automotive Engineering              AUTO
//   manufacturing   Manufacturing Engineering           MFG
//   energy          Energy & Power Engineering          ENRG
//   engphysics      Engineering Physics                 EP
//   engmanagement   Engineering Management              EMGT
//   optical         Optical & Photonics Engineering     OPT
//   acoustical      Acoustical & Audio Engineering      ACOU
//   fireprotection  Fire Protection Engineering         FPE
//
// CROSS-LISTED: nine engineering majors are taught on other peaks, and this peak's counselor
// names them too (each carries `also: ['engineering']` in its own file) — mechanical,
// electrical, computereng, software and semiconductors on Coppercrown; civil and archeng on
// Keystone; biomedical on Heartsease; ageng on Greenmantle.
//
// SHARED CLASSES whose home is this file: none.
//
// PATHS: one to three road maps to a licensed profession for the peak (engineering-a.js
// brings the engineer's license, FE and PE, if this file does not).
//
// BUDGET (both files together): 9 + 18 × 3 = 63 classes, 11 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs engineering-b` checks this file.

export const CAMPUS = 'engineering';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
