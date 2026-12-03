// What the rest of the game needs to know of the school at every frame —
// small, so it can be loaded with the game while the school itself (the
// classroom, the notebook, the lessons) waits until he first goes up to
// the university (school/ui.js, a dynamic import in main.js).
//   inClass()        a class is in session
//   speakingNow()    the room whose professor is mid-line (her lips)
//   notebookOpen()   a sheet of the notebook (or the catalogue) is open
//   classHoldsKeys() the class has the keys just now: a test is being taken (he
//                    stays seated), or his hands are on something — a note, the
//                    question box, the slate, a problem's sheet, a word to type.
//                    Otherwise, in class, the keys are HIS: he may stand, walk
//                    the room and look about while the lesson goes on.
//   classRoaming()   in class, and free to move
//   classLab()       the lab waiting for him at a station, or null:
//                    { room, station: { x, y, z, label, radius } | null, waiting }
//   classRoom()      the room the class is held in, or null
export const SCHOOL = { inClass: false, speaking: null, sheet: false, hands: 0, test: false, room: null, lab: null };
export const inClass = () => SCHOOL.inClass;
export const speakingNow = () => SCHOOL.speaking;
export const notebookOpen = () => SCHOOL.sheet;
export const classHoldsKeys = () => SCHOOL.inClass && (SCHOOL.test || SCHOOL.hands > 0 || SCHOOL.sheet);
export const classRoaming = () => SCHOOL.inClass && !classHoldsKeys();
export const classLab = () => (SCHOOL.inClass ? SCHOOL.lab : null);
export const classRoom = () => (SCHOOL.inClass ? SCHOOL.room : null);
export const testing = () => SCHOOL.inClass && SCHOOL.test;
