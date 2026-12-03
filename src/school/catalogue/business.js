// Goldmark, the Business Campus — the College of Business.
//
// STILL TO BE WRITTEN: an empty stub until its designer fills it in. What
// belongs in this file, by the Ten Peaks' plan (2026-12-03):
//
// THE CORE is the ten shared classes below. Each major is the core + its own classes.
// (A degree is 8–13 classes: where the core's ten and a major's own come to more, its degree
// takes the part of the core that major needs most.)
//
// MAJORS (id · name · code prefix · its own classes)
//   accounting        Accounting                   ACCT   acct201, acct202, acct301, acct302
//   finance           Finance                      FIN    fin301–304
//   marketing         Marketing                    MKT    mkt301–304
//   business          Business Management          MGT    mgt301–304
//   hr                Human Resources              HR     hr301–304
//   supplychain       Supply Chain Management      SCM    scm301–304
//   entrepreneurship  Entrepreneurship             ENT    ent301–304
//   analytics         Business Analytics           BA     ba301–304
//   intlbusiness      International Business       IB     ib301–304
//   healthadmin       Healthcare Administration    —      the core + hca301–304, which are taught
//                                                         on Heartsease (health-b.js)
//   economics         Economics                    ECON   econ201, econ202, econ301, econ302, econ303
//   quantecon         Quantitative Economics       —      math201, math202, math103 or bus201,
//                                                         econ201, econ202, econ301 +
//                                                         qecon301 Mathematical Economics,
//                                                         qecon302 Game Theory
//
// SHARED CLASSES whose home is this file. Other peaks' degrees name them by id, so each is
// written here with exactly this id, code and title (scripts/catalogue-check.mjs holds the
// list, REGISTRY, and checks it):
//   bus101 Intro to Business · acct101 Financial Accounting · acct102 Managerial Accounting ·
//   econ101 Microeconomics · econ102 Macroeconomics · bus201 Business Statistics ·
//   bus202 Business Law & Ethics · fin201 Principles of Finance ·
//   mkt201 Principles of Marketing · mgt201 Principles of Management
//
// PATHS: one to three road maps to a licensed profession that begins here — the CPA, for one.
//
// BUDGET: about 53 classes, 9 rooms.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs business` checks this file.

export const CAMPUS = 'business';

export const HALLS = {};

export const ROOMS = {};

export const CLASSES = [];

export const MAJORS = [];

export const PATHS = [];
