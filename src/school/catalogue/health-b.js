// Heartsease, the Health Campus — the College of Health Sciences: biomedical
// engineering, pharmacy, public and environmental health, exercise science,
// and the management and records of care. (health-a.js holds the health core,
// nursing, and the roads to therapy, surgery, dentistry and medicine.)
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// THE CORE is health-a.js's eight shared classes, named here by id and never written again:
//   hsci101 Medical Terminology · hsci102 Health Professions, Ethics & Law ·
//   anat201 Anatomy & Physiology I · anat202 Anatomy & Physiology II ·
//   hsci201 Pathophysiology · hsci202 Pharmacology Basics ·
//   hsci203 Health Research & Statistics · nutr101 Nutrition
// (A degree is 8–13 classes: where the core's eight and a major's own come to more, its
// degree takes the part of the core that major needs most.)
//
// MAJORS (id · name · code prefix · its own classes)
//   biomedical    Biomedical Engineering                   BME    4, + ENGR classes (engineering-a.js)
//                                                                  and math (commons-sciences.js);
//                                                                  an engineering degree taught here:
//                                                                  `also: ['engineering']`
//   pharmsci      Pharmaceutical Sciences                   PHAR   4
//   publichealth  Public Health                             PH     4
//   envhealth     Environmental Health                      EH     4
//   exercisesci   Exercise Science & Nutrition              EXSC   the KIN core from Laurelcrest
//                                                                  (sports.js) + nutr101 +
//                                                                  exsc301, exsc302, nutr201
//   healthmgmt    Healthcare Management & Administration    HCA    hca301–304 + the core +
//                                                                  bus101, acct101 (business.js)
//   healthinfo    Health Information Management             HIM    4
//
// SHARED CLASSES whose home is this file. Other peaks' degrees name them by id (Goldmark's
// Healthcare Administration is made of them), so each is written here with exactly this id,
// code and title (scripts/catalogue-check.mjs holds the list, REGISTRY, and checks it):
//   hca301 The Healthcare System · hca302 Healthcare Finance · hca303 Health Law & Ethics ·
//   hca304 Healthcare Operations & Quality
//
// PATHS: one to three road maps to a licensed profession that begins among these majors.
// (The peak's `doctor` is health-a.js's, with Pre-Med.)
//
// BUDGET (both files together): about 60 classes, 10 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs health-b` checks this file.

export const CAMPUS = 'health';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
