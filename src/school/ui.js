// The school, all of it, for main.js to load the first time he goes up to
// Highstrand (a dynamic import). The lessons themselves are not in it: they
// are most of the school's weight — a file a class, each fetched when it is
// wanted (lessonLoader.js: await loadLessons / loadLesson, then lessonsOf /
// lessonById answer at once; lessonCount / lessonIds never wait).
export { holdClass, pauseClass, jumpToLab, classInSession } from './classroom.js';
// the classroom's runtime (RUNTIME §2): an exhibit's or a person's card while a class goes on, a problem's
// sheet open, how far he is through a class (one reckoning: finished = every lesson heard + its test passed)
export { roomCard, solveOpen } from './steps.js';
export { finishedClass, classProgress, passMarkFor, drawTest } from './progress.js';
export { loadLessons, loadLesson, loadAll, lessonById, lessonsOf, examOf, lessonCount, lessonIds, classOfLesson } from './lessons/index.js';
// the counselors (RUNTIME §4): counsel({ campus, onVoice, onHall }) → { point: 'hall', campus, hall } | { point: 'peak', campus } | null
export { counsel, counselorTalk, placeOf, rankMajors } from './counselorTalk.js';
export { openNotebook, openCatalogue, notebookMarkdown, loadNotebook, catalogueHtml } from './notebook.js';
// the halls and their rooms, for the waymark and the prompts: HALLS[id].name,
// ROOMS[room].teacher.short, hallFor(school()) → 'cs' | 'en' (the hall of the
// first class he should take — where the counselor points him)
export { HALLS, ROOMS, hallFor, hallOfClass, classesOfHall, roomsOfHall, planOf, campusOfHall, campusOfClass } from './catalogue.js';

// The Library under the Falls: its shelves and carrels (library.js), its
// computers (workbench.js), what is printed there (papers.js) and its
// librarian (librarianTalk.js).
// (openShelf('campus:<peak>'): that peak's bookcase — its classes' books, hall by hall)
export { openShelf, openStudy, openPapers, paperStack, paperHtml, librarySheetOpen, campusShelfHtml } from './library.js';
export { openWorkbench, workbenchOpen } from './workbench.js';
export { librarianTalk, talkWithLibrarian, readNext, onOurShelves, LIBRARIAN, LIBRARY } from './librarianTalk.js';
export { loadBook, compileBook, chapterOf, chapterMarkdown, currentClass, FURTHER, SHELVES } from './books.js';
export { loadStudyCards, studyCards, drawSession, byPlan } from './study.js';
export { makePaper, paperFile, PAPER_KINDS } from './papers.js';
// The tutors of the Quiet Rooms (The Tutors and the Quiet Rooms): the talk at a tutor's table
// (tutorTalk.js: talkWithTutor({ tutorId, onVoice }) → { mode, classId, lessonId? } | null) and the
// tutor's sheet it opens (tutorSheet.js: openTutor({ tutorId, mode, classId, lessonId }) → Promise)
export { talkWithTutor, tutorTalk, tutorLines } from './tutorTalk.js';
export { openTutor } from './tutorSheet.js';
export { TUTORS } from './tutors.js';
