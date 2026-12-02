// What the rest of the game needs to know of the school at every frame —
// small, so it can be loaded with the game while the school itself (the
// classroom, the notebook, the 51 lessons) waits until he first goes up to
// the university (school/ui.js, a dynamic import in main.js).
//   inClass()        a class is in session (the keys are not his)
//   speakingNow()    the room whose professor is mid-line (her lips)
//   notebookOpen()   a sheet of the notebook (or the catalogue) is open
export const SCHOOL = { inClass: false, speaking: null, sheet: false };
export const inClass = () => SCHOOL.inClass;
export const speakingNow = () => SCHOOL.speaking;
export const notebookOpen = () => SCHOOL.sheet;
