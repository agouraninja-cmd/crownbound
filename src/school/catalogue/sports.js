// Laurelcrest, the Sports Campus — the College of Sport & Human Performance.
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// THE CORE is the six shared KIN classes below.
//
// MAJORS (id · name · code prefix · its own classes)
//   kinesiology       Kinesiology                           KIN     the core + kin301, kin302
//   sportmgmt         Sport Management                      SM      5
//   athletictraining  Athletic Training                     AT      4
//   coaching          Coaching                              COACH   4 (one class on racket sports /
//                                                                   tennis coaching is welcome)
//   physicaled        Physical Education                    PE      3
//   strength          Strength & Conditioning               SC      3
//   sportsmedicine    Sports Medicine (Pre-Professional)    SMED    2 + the AT classes + anat201,
//                                                                   anat202 (health-a.js)
//   sportpsych        Sport & Exercise Psychology           SPSY    2 + psy101 (commons-social.js)
//                                                                   + kin204
//   recreation        Recreation & Outdoor Leadership       REC     3
//   sportsanalytics   Sports Analytics                      SA      3 + math103 (commons-sciences.js)
//   sportsmedia       Sports Media & Broadcasting           SMB     3 + jour101 / comm101
//                                                                   (commons-social.js)
//   esports           Esports Management                    ES      2 + the SM classes
//
// SHARED CLASSES whose home is this file. Other peaks' degrees name them by id (Heartsease's
// Exercise Science is built on them), so each is written here with exactly this id, code and
// title (scripts/catalogue-check.mjs holds the list, REGISTRY, and checks it):
//   kin101 Intro to Kinesiology · kin201 Exercise Physiology · kin202 Biomechanics ·
//   kin203 Motor Learning & Development · kin204 Sport & Exercise Psychology ·
//   kin205 Sports Nutrition
//
// PATHS: one to three road maps to a licensed or certified profession that begins here — the
// strength coach's CSCS, for one.
//
// BUDGET: about 42 classes, 7 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs sports` checks this file.

export const CAMPUS = 'sports';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
