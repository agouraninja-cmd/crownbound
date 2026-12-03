// Greenmantle, the Farming & Agriculture Campus — the College of Agriculture.
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// THE CORE is the five shared AG classes below.
//
// MAJORS (id · name · code prefix · its own classes)
//   agscience      Agricultural Science                                  AGSC   3
//   animalscience  Animal Science & Livestock Production                 ANSC   4
//   cropscience    Crop Science & Agronomy                               CROP   4
//   agribusiness   Agribusiness & Agricultural Economics                 AGBU   4
//   ageng          Agricultural Engineering & Technology                 AGEN   4 — an engineering
//                                                                               degree taught here:
//                                                                               `also: ['engineering']`
//   horticulture   Horticulture                                          HORT   4
//   sustainableag  Sustainable Agriculture & Environmental Management    SUST   4
//   foodscience    Food Science & Technology                             FOOD   4
//
// SHARED CLASSES whose home is this file. Other peaks' degrees may name them by id, so each
// is written here with exactly this id, code and title (scripts/catalogue-check.mjs holds the
// list, REGISTRY, and checks it):
//   ag101 Intro to Agriculture · ag102 Soil Science · ag103 Plant Science ·
//   ag104 Animal Science · ag201 Agricultural Economics
//
// PATHS: the roads to a licensed profession that begin on this peak, if any (one to three).
//
// BUDGET: about 36 classes, 6–7 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs farming` checks this file.

export const CAMPUS = 'farming';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
