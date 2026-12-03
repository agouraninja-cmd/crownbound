// BROKEN ON PURPOSE (the checker's fixtures — see ./index.js): a file that
// will not load. The checker must say so of this class and go on to the next.
export const LESSONS = [];
export const EXAM = [];

throw new Error('this fixture is broken on purpose: it throws as it loads');
