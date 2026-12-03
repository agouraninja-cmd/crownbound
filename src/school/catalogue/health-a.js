// Heartsease, the Health Campus — the College of Health Sciences: the health
// core, nursing, and the roads to therapy, the operating room, the dental
// chair and medicine. (health-b.js holds the rest.)
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// THE CORE (8 classes), taught here and SHARED: other peaks' degrees, and health-b.js's, name
// these by id, so each is written with exactly this id, code and title
// (scripts/catalogue-check.mjs holds the list, REGISTRY, and checks it):
//   hsci101 Medical Terminology · hsci102 Health Professions, Ethics & Law ·
//   anat201 Anatomy & Physiology I · anat202 Anatomy & Physiology II ·
//   hsci201 Pathophysiology · hsci202 Pharmacology Basics ·
//   hsci203 Health Research & Statistics · nutr101 Nutrition
// (A degree is 8–13 classes: where the core's eight and a major's own come to more, its
// degree takes the part of the core that major needs most.)
//
// MAJORS (id · name · code prefix · its own classes)
//   nursing          Nursing                            NURS   nurs201, nurs202, nurs301, nurs302,
//                                                               nurs303, nurs304
//   rnbsn            RN to BSN                           NURS   nurs310–313
//   physicaltherapy  Physical Therapy (Pre-PT)           PT     4
//   surgicaltech     Surgical Technology                 ST     4
//   dentalhygiene    Dental Hygiene                      DH     4
//   biochem          Biology & Biochemistry (Pre-Med)    BIOC   bio101, bio102, chem101, chem102,
//                                                               chem201, chem301, phys101 (the
//                                                               Commons': commons-sciences.js) +
//                                                               bioc301, bioc302,
//                                                               bioc303 The Path to Medicine
//
// PATHS: the peak MUST have `doctor` — "How to become a doctor", the real road as it is in
// the United States (the MCAT, medical school, the USMLE, residency …): the counselor shows
// it to anyone who asks. It belongs here, with Pre-Med. A nurse's road (the NCLEX-RN) is
// welcome too. One to three road maps in this file; health-b.js may bring its own.
//
// BUDGET (both files together): about 60 classes, 10 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs health-a` checks this file.

export const CAMPUS = 'health';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
