// Highstrand University's course catalogue: who teaches what, where, and in
// what order — words only, so the whole of it can be read and checked in one
// place (it loads in plain node, as householdWords.js does).
//
// The university is the one place in the game where the setting rule bends
// (the owner, 2026-12-02): every major is the real subject as it is studied
// today, dressed in fantasy — sandstone halls, a slate on every desk that is
// really a computer — so what is learned here can be carried out of the game
// and used. The lessons themselves are in ./lessons/ (one file a class; their
// shape is written at the top of ./lessons/index.js).
//
// A class:
//   id        'cs101' — the key everything else uses (the save, the lessons file)
//   lessons   how many lessons it has (./lessons/; lessons-check.mjs holds the two to each other)
//   code      'CS 101' — as the board and the catalogue print it
//   title     its name
//   level     'basic' | 'intermediate' | 'advanced'
//   room      the classroom it is taught in (ROOMS, below; the room says which hall)
//   needs     class ids to finish first (the counselor and the board both say so)
//   blurb     one or two sentences: what it is
//   learn     what you can do at the end of it, three or four of them
//   world     how it carries into real life — the reason to take it

export const UNIVERSITY = {
  name: 'Highstrand University',
  short: 'Highstrand',
  // where it stands, for the map and the counselor
  seat: 'the summit of the Grimfells',
};

// the counselor at the gate (counselorTalk.js)
export const COUNSELOR = { name: 'Counselor Maren', short: 'Maren' };

// The levels, in order, with the words the catalogue uses for them.
export const LEVELS = [
  { id: 'basic', name: 'Basic', floor: 'the ground floor' },
  { id: 'intermediate', name: 'Intermediate', floor: 'upstairs' },
  { id: 'advanced', name: 'Advanced', floor: 'upstairs' },
];

// The halls that teach: their names as the counselor, the catalogue and the
// waymark say them. A major's hall is MAJORS[].hallId; a class's is its room's.
//   name    'the Hall of Computer Science' — in a sentence
//   also    another name it goes by (the Scriptorium is the Hall of English)
//   short   the name to use the second time
//   where   how to find it from the Great Lawn, in a sentence
//   mark    optional: how to know it when you see it
//   catalogue  optional: where its course catalogue hangs
//   tab     optional: its tab in the course catalogue (else `subject`)
export const HALLS = {
  cs: { name: 'the Hall of Computer Science', short: 'the CS hall', where: 'east across the Great Lawn', subject: 'Computer Science',
    tab: 'Computer Science & Software Engineering',
    mark: 'the one with the copper dome', catalogue: 'on the back wall of its entrance hall, under the gallery' },
  en: { name: 'the Scriptorium', also: 'the Hall of English', short: 'the Scriptorium', where: 'west of the Great Lawn, up the stone steps', subject: 'English',
    tab: 'English & General Education' },
};

// The classrooms, four a hall, and who teaches in each. `hall` is HALLS' key;
// `floor` 0 is the ground floor, 1 upstairs; `subject` is what the professor
// teaches (the AI professor's charge follows it: src/ai/teacher.js). The
// teachers' looks are in src/scene/campus/ (their figures); this is only who
// they are.
export const ROOMS = {
  wren: {
    name: 'the Lantern Room',
    hall: 'cs',
    floor: 0,
    teacher: { name: 'Professor Ada Wren', short: 'Professor Wren', woman: true, subject: 'Computer Science',
      about: 'Teaches the first programming classes. Patient, quick to laugh, and fond of saying that every expert was once a beginner who kept going.',
      hello: 'I teach the first programming classes. Every expert you will ever meet was once a beginner who kept going — remember that on the hard days.' },
  },
  hale: {
    name: 'the Tide Room',
    hall: 'cs',
    floor: 0,
    teacher: { name: 'Professor Tomas Hale', short: 'Professor Hale', woman: false, subject: 'Computer Science',
      about: 'Teaches how the web works and the tools programmers use every day. Built websites for twenty years before he came up the mountain.',
      hello: 'I built websites for twenty years before I came up the mountain. Now I teach how the web works, and the tools every programmer uses.' },
  },
  calder: {
    name: 'the Ivy Room',
    hall: 'cs',
    floor: 1,
    teacher: { name: 'Professor Iris Calder', short: 'Professor Calder', woman: true, subject: 'Computer Science',
      about: 'Teaches data, databases and building real web apps — and, for Software Engineering, how to design, test and plan software well. Believes the best way to understand a thing is to build a small one.',
      hello: 'I teach data, web apps, and how to design and test software well. The best way to understand a thing is to build a small one.' },
  },
  okafor: {
    name: 'the Tower Room',
    hall: 'cs',
    floor: 1,
    teacher: { name: 'Professor Bram Okafor', short: 'Professor Okafor', woman: false, subject: 'Computer Science',
      about: 'Teaches the advanced classes: algorithms, building with AI, software architecture, teamwork, and both capstones. Asks “why?” more than any other teacher on the mountain.',
      hello: 'I teach the advanced classes: algorithms, AI, architecture, teamwork and the capstones. Fair warning — I will ask you “why?” a lot.' },
  },

  // the Scriptorium (the Hall of English)
  marsh: {
    name: 'the Quill Room',
    hall: 'en',
    floor: 0,
    teacher: { name: 'Professor Elena Marsh', short: 'Professor Marsh', woman: true, subject: 'English',
      about: 'Teaches the first writing and reading classes. Warm, and exacting about clarity: she says clear writing is clear thinking, and she means it.',
      hello: 'I teach the first writing classes. My one rule: clear writing is clear thinking. By the end, people will understand you the first time.' },
  },
  abara: {
    name: 'the Hearth Room',
    hall: 'en',
    floor: 0,
    teacher: { name: 'Professor Desmond Abara', short: 'Professor Abara', woman: false, subject: 'English',
      about: 'Teaches the essay and the grammar that matters. Was a newspaper editor for twenty years, and still cuts every word that is not working.',
      hello: 'I edited a newspaper for twenty years. Now I teach the essay and the grammar that matters — and I still cut every word that isn’t working.' },
  },
  vale: {
    name: 'the Rose Room',
    hall: 'en',
    floor: 1,
    teacher: { name: 'Professor Iris Vale', short: 'Professor Vale', woman: true, subject: 'English',
      about: 'Teaches research, writing for work and creative writing. Wrote for magazines and for businesses before she came up the mountain.',
      hello: 'I wrote for magazines and businesses before I came up here. I teach research, writing for work, and stories — the writing that gets read.' },
  },
  thorne: {
    name: 'the Bell Room',
    hall: 'en',
    floor: 1,
    teacher: { name: 'Professor Julian Thorne', short: 'Professor Thorne', woman: false, subject: 'English',
      about: 'Teaches rhetoric, the great works and the capstone. Was once a speechwriter, and listens to how a sentence sounds as much as what it says.',
      hello: 'I was a speechwriter once. I teach persuasion, the great works, and the capstone — and I will ask you to read your sentences out loud.' },
  },
};

export const CLASSES = [
  {
    id: 'cs101', lessons: 6, code: 'CS 101', title: 'Intro to Programming', level: 'basic', room: 'wren', needs: [],
    blurb: 'Your first programming class. You learn to write real JavaScript: storing values, making decisions, repeating work and building functions.',
    learn: ['Write and run a JavaScript program', 'Store information in variables', 'Make decisions with if / else', 'Repeat work with loops and package it in functions'],
    world: 'JavaScript runs in every web browser on Earth. Everything you write here also runs on your own computer, today.',
  },
  {
    id: 'cs102', lessons: 5, code: 'CS 102', title: 'How the Web Works', level: 'basic', room: 'hale', needs: [],
    blurb: 'What really happens when you open a website, and how pages are built: HTML for the structure, CSS for the look, and HTTP carrying it all.',
    learn: ['Explain what happens between typing an address and seeing a page', 'Build a page with HTML', 'Style it with CSS', 'Read a request and a response'],
    world: 'Every website you use — and every one you will build — is made of exactly these parts.',
  },
  {
    id: 'cs103', lessons: 5, code: 'CS 103', title: 'Thinking Like a Programmer', level: 'basic', room: 'wren', needs: [],
    blurb: 'Programming is mostly thinking. Break big problems into small ones, plan in plain English before you code, and find bugs calmly.',
    learn: ['Break a problem into steps', 'Write pseudocode before code', 'Trace a program by hand', 'Debug without panicking'],
    world: 'The way of thinking taught here works on business problems and school problems as well as code.',
  },
  {
    id: 'cs104', lessons: 5, code: 'CS 104', title: 'Tools of the Trade', level: 'basic', room: 'hale', needs: [],
    blurb: 'The tools every working programmer uses: the terminal, a code editor, git for saving your history, and GitHub for sharing it.',
    learn: ['Move around your computer from the terminal', 'Set up a code editor', 'Save your work with git', 'Share a project on GitHub'],
    world: 'These are the exact tools used at every software company — and the ones Claude Code uses on your own projects.',
  },
  {
    id: 'cs201', lessons: 5, code: 'CS 201', title: 'Data Structures', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'How to organize information so programs can use it well: arrays, objects, maps and sets, stacks and queues.',
    learn: ['Choose the right structure for the data', 'Work with arrays and objects fluently', 'Use maps and sets', 'Build a stack and a queue'],
    world: 'Every app keeps its data in these shapes. Choosing well makes code short, fast and easy to read.',
  },
  {
    id: 'cs202', lessons: 5, code: 'CS 202', title: 'Databases & SQL', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'Where apps keep their data for good. Tables, rows and keys, and SQL — the language for asking a database questions.',
    learn: ['Design a table', 'Ask questions with SELECT and WHERE', 'Sort, count and group', 'Join two tables'],
    world: 'SQL is one of the most-used languages in business. Real estate data, sales, customers — it all lives in tables.',
  },
  {
    id: 'cs203', lessons: 5, code: 'CS 203', title: 'Building Web Apps', level: 'intermediate', room: 'calder', needs: ['cs101', 'cs102'],
    blurb: 'Put it together: a page that reacts to the user, a server that answers it, and data passed between them as JSON.',
    learn: ['Change a page with JavaScript', 'Respond to clicks and typing', 'Fetch data from a server', 'Understand how a Node server answers requests'],
    world: 'This is how real products are built — the same shape as CompNinja and almost every site you use.',
  },
  {
    id: 'cs301', lessons: 5, code: 'CS 301', title: 'Algorithms', level: 'advanced', room: 'okafor', needs: ['cs201'],
    blurb: 'Step-by-step methods for solving problems, and how to tell a fast one from a slow one: searching, sorting, recursion and Big-O.',
    learn: ['Measure how an algorithm grows (Big-O)', 'Search and sort', 'Think recursively', 'Pick the faster of two solutions'],
    world: 'The thinking behind fast software, and the core of most programming job interviews.',
  },
  {
    id: 'cs302', lessons: 5, code: 'CS 302', title: 'Building with AI', level: 'advanced', room: 'okafor', needs: ['cs203'],
    blurb: 'How to put AI to work in your own programs: calling an AI model from code, writing good prompts, giving it tools, and checking its work.',
    learn: ['Call an AI model from code', 'Write prompts that get reliable answers', 'Give an AI tools to use', 'Check and test what AI produces'],
    world: 'AI is now part of how software is built and what it does. This is how to use it well — and safely.',
  },
  {
    id: 'cs303', lessons: 5, code: 'CS 303', title: 'Capstone: Ship a Real Product', level: 'advanced', room: 'okafor', needs: ['cs202', 'cs203'],
    blurb: 'Plan, build, test and launch something real, from an idea to a link you can send people.',
    learn: ['Turn an idea into a plan', 'Build it in small working steps', 'Test it and fix what breaks', 'Launch it and get feedback'],
    world: 'You leave with something real you built and launched — the best proof of skill there is.',
  },

  // Software Engineering (2026-12-03): taught in the Hall of Computer Science by its own
  // professors. The degree shares CS 101–104 and CS 201–203 with Computer Science (as real
  // universities do) and adds these six: how software is built well, by teams, for people.
  {
    id: 'se201', lessons: 5, code: 'SE 201', title: 'Software Design', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'How to write code that people — and future you — can read and change: clear names, small functions, modules, and refactoring without breaking things.',
    learn: ['Name things so the code explains itself', 'Split a big function into small ones that each do one job', 'Organize code into modules with clear boundaries', 'Refactor safely, one small step at a time'],
    world: 'Most of a programmer’s time goes to reading and changing code that already exists. Well-designed code is cheaper to change — that is why companies care.',
  },
  {
    id: 'se202', lessons: 5, code: 'SE 202', title: 'Testing & Quality', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'How professionals know their code works: unit tests, edge cases, writing the test first, debugging with tests, and reviewing code — with linters and formatters doing the nitpicks.',
    learn: ['Write unit tests for a function', 'Find the edge cases that break code', 'Work test-first (TDD)', 'Review someone else’s code kindly and usefully'],
    world: 'Every serious software team tests before it ships. Tests let you change code without fear, and catch bugs before customers do.',
  },
  {
    id: 'se203', lessons: 5, code: 'SE 203', title: 'Requirements & User Experience', level: 'intermediate', room: 'calder', needs: ['cs101', 'cs102'],
    blurb: 'Building the right thing, not just building the thing right: talking to users, user stories and acceptance criteria, sketching screens, and testing them with real people.',
    learn: ['Interview a user to find the real problem', 'Write user stories and acceptance criteria', 'Sketch a screen and a flow before building it', 'Run a simple usability test, and make it accessible'],
    world: 'Most failed software works fine — it just solves the wrong problem. This is how to find the right one, for your own business or anyone’s.',
  },
  {
    id: 'se301', lessons: 5, code: 'SE 301', title: 'Teamwork & Agile', level: 'advanced', room: 'okafor', needs: ['cs101', 'cs104'],
    blurb: 'How software teams work together: branches and pull requests, code review, agile and Scrum, estimating, and running a sprint.',
    learn: ['Work on a branch and open a pull request', 'Plan a sprint and run a standup', 'Estimate work and break it into small tasks', 'Hold a retrospective that actually changes something'],
    world: 'Almost all real software is built by teams. These are the habits every company, from a startup to a giant, expects on day one.',
  },
  {
    id: 'se302', lessons: 5, code: 'SE 302', title: 'Architecture & DevOps', level: 'advanced', room: 'okafor', needs: ['cs203', 'se201'],
    blurb: 'How bigger systems are put together and kept running: layers and APIs, settings and secrets kept out of code, continuous integration, deploying, and watching it live.',
    learn: ['Split a system into layers with clear APIs', 'Keep settings and secrets out of the code', 'Set up continuous integration and deployment', 'Log and monitor an app so you know when it breaks'],
    world: 'This is how real products stay up while they keep changing — the same shape as the small server behind this very game.',
  },
  {
    id: 'se303', lessons: 5, code: 'SE 303', title: 'Capstone: Build It as a Team', level: 'advanced', room: 'okafor', needs: ['se202', 'se301', 'se302'],
    blurb: 'Take a product from idea to launch the way a software team does: a spec, a backlog, tested code in small slices, reviews, a release, and a retrospective.',
    learn: ['Write a one-page spec and a backlog', 'Build in small, tested, reviewed slices', 'Release it with notes and a way to roll back', 'Look back honestly and plan the next version'],
    world: 'You leave with a shipped product and the whole paper trail of how it was built — exactly what employers and co-founders want to see.',
  },

  // the Scriptorium (the Hall of English): writing that gets read, and reading that goes deep
  {
    id: 'eng101', lessons: 5, code: 'ENG 101', title: 'Writing Clearly', level: 'basic', room: 'marsh', needs: [],
    blurb: 'Your first writing class. Sentences that say one thing well: one idea at a time, active voice, strong verbs, no clutter, and paragraphs with a point.',
    learn: ['Write sentences that carry one idea each', 'Choose the active voice and strong verbs', 'Cut the words that add nothing', 'Build a paragraph around one point'],
    world: 'Every email, report and text message you send is read by someone busy. Clear writing gets read, believed and answered.',
  },
  {
    id: 'eng102', lessons: 5, code: 'ENG 102', title: 'The Essay', level: 'basic', room: 'abara', needs: [],
    blurb: 'How an essay is built: a thesis worth arguing, a plan, topic sentences, evidence explained, a strong start and finish — and revising.',
    learn: ['Write a thesis you can defend', 'Plan an essay before you draft it', 'Back each point with evidence and explain it', 'Revise a draft into a better one'],
    world: 'Every class paper, scholarship essay and business case is an essay underneath. Learn the shape once and use it everywhere.',
  },
  {
    id: 'eng103', lessons: 5, code: 'ENG 103', title: 'Reading Closely', level: 'basic', room: 'marsh', needs: [],
    blurb: 'Read like a writer: annotate as you go, tell a summary from an analysis, find the theme, and notice what figurative language is doing.',
    learn: ['Read actively, with a pen in hand', 'Summarize a text fairly and briefly', 'Analyze how a text makes its point', 'Spot theme, metaphor and tone'],
    world: 'Contracts, reports, news and textbooks all reward the reader who reads closely — and punish the one who skims.',
  },
  {
    id: 'eng104', lessons: 5, code: 'ENG 104', title: 'Grammar That Matters', level: 'basic', room: 'abara', needs: [],
    blurb: 'Only the rules that actually trip people up: fragments, run-ons and comma splices, agreement, commas, apostrophes, and the words everyone mixes up.',
    learn: ['Fix fragments, run-ons and comma splices', 'Make subjects and verbs agree', 'Use commas and apostrophes correctly', 'Tell its from it’s, affect from effect, and the rest'],
    world: 'One grammar slip in a cover letter or a client email costs trust. These few rules cover most of the mistakes people notice.',
  },
  {
    id: 'eng201', lessons: 5, code: 'ENG 201', title: 'Research & Argument', level: 'intermediate', room: 'vale', needs: ['eng102'],
    blurb: 'Find good sources and judge them, quote and paraphrase fairly, cite in MLA or APA, and build an argument that answers the other side.',
    learn: ['Find and judge sources', 'Quote, paraphrase and summarize without plagiarizing', 'Cite in MLA and APA', 'Build an argument and answer a counterargument'],
    world: 'Research papers, market research and any decision worth defending all run on the same skill: evidence, fairly used.',
  },
  {
    id: 'eng202', lessons: 5, code: 'ENG 202', title: 'Writing for Work', level: 'intermediate', room: 'vale', needs: ['eng101'],
    blurb: 'The writing that runs a business: professional email, memos and reports, proposals, a résumé and cover letter, and copy that persuades.',
    learn: ['Write an email that gets a fast reply', 'Write a memo or short report', 'Pitch a proposal', 'Write a résumé and a cover letter'],
    world: 'This is the writing you will do every working day — in an internship, a job, or a company of your own.',
  },
  {
    id: 'eng203', lessons: 5, code: 'ENG 203', title: 'Creative Writing', level: 'intermediate', room: 'vale', needs: ['eng101'],
    blurb: 'How stories work: shape, character, scene and dialogue, showing instead of telling, and revising a story until it lands.',
    learn: ['Shape a story with a beginning, middle and end', 'Build a character people believe', 'Write a scene with dialogue', 'Show instead of tell'],
    world: 'Stories sell products, win interviews and hold a room. The craft of a story works in a pitch as well as on a page.',
  },
  {
    id: 'eng301', lessons: 5, code: 'ENG 301', title: 'Rhetoric & Persuasion', level: 'advanced', room: 'thorne', needs: ['eng102'],
    blurb: 'The art of persuading: ethos, pathos and logos, audience and purpose, structuring a speech, the pitch, spotting fallacies, and delivery.',
    learn: ['Persuade with ethos, pathos and logos', 'Shape a message for its audience', 'Structure and deliver a short speech or pitch', 'Spot a fallacy and answer it'],
    world: 'Every pitch to an investor, a buyer or a boss is rhetoric. So is every ad you see — this teaches you to use it and to see through it.',
  },
  {
    id: 'eng302', lessons: 5, code: 'ENG 302', title: 'Great Works', level: 'advanced', room: 'thorne', needs: ['eng103'],
    blurb: 'Read the great works with confidence: how to read a poem, a Shakespeare scene, a short story and a novel — and write a short analysis of one.',
    learn: ['Read a poem line by line', 'Follow a Shakespeare scene', 'Analyze a short story and a novel', 'Write a short literary analysis'],
    world: 'The great works are where people have thought hardest about people. Reading them makes you a sharper reader of everyone.',
  },
  {
    id: 'eng303', lessons: 5, code: 'ENG 303', title: 'Capstone: Your Portfolio', level: 'advanced', room: 'thorne', needs: ['eng201', 'eng202'],
    blurb: 'Plan a portfolio of your best writing, write a personal essay and an op-ed, workshop and revise them, and publish.',
    learn: ['Plan a portfolio', 'Write a personal essay', 'Write an op-ed that argues one thing', 'Workshop, revise and publish your work'],
    world: 'You leave with a portfolio of real, published writing — proof of skill for any job, application or client.',
  },
];

// The majors the counselor offers: the real subjects, each with the hall it
// will be taught in. Computer Science, Software Engineering and English are
// open (`hallId`: HALLS' key); the rest are being built (their plots on the
// campus have scaffolding and a sign). An open major's `degree` is the classes
// it is made of, in the order they are best taken; general education (GEN_ED,
// below) is taken alongside, whatever the major. Software Engineering shares
// its first seven with Computer Science, as it does at real universities.
export const MAJORS = [
  { id: 'cs', name: 'Computer Science', hall: 'the Hall of Computer Science', hallId: 'cs', open: true,
    about: 'How to make computers do useful things: programming, data, the web, algorithms and AI.',
    likes: ['build', 'puzzle', 'tech'],
    degree: ['cs101', 'cs102', 'cs103', 'cs104', 'cs201', 'cs202', 'cs203', 'cs301', 'cs302', 'cs303'] },
  { id: 'software', name: 'Software Engineering', hall: 'the Hall of Computer Science', hallId: 'cs', open: true,
    about: 'How real software gets built, by teams, for real people: design, testing, requirements, teamwork and shipping.',
    likes: ['build', 'tech', 'lead'],
    degree: ['cs101', 'cs102', 'cs103', 'cs104', 'cs201', 'cs202', 'cs203', 'se201', 'se202', 'se203', 'se301', 'se302', 'se303'] },
  { id: 'business', name: 'Business Administration', hall: 'the Hall of Commerce', open: false,
    about: 'How organizations work: management, marketing, finance, and starting a company of your own.',
    likes: ['people', 'money', 'lead'] },
  { id: 'economics', name: 'Economics', hall: 'the Hall of Commerce', open: false,
    about: 'How people, companies and countries make choices about money and scarce things.',
    likes: ['money', 'puzzle', 'why'] },
  { id: 'math', name: 'Mathematics', hall: 'the Observatory', open: false,
    about: 'Patterns, proof and numbers — the language under science and computing.',
    likes: ['puzzle', 'why'] },
  { id: 'engineering', name: 'Engineering', hall: 'the Forge Hall', open: false,
    about: 'Designing and building machines, structures and systems that work in the real world.',
    likes: ['build', 'tech', 'puzzle'] },
  { id: 'biology', name: 'Biology', hall: 'the Greenhouse', open: false,
    about: 'Living things, from cells to whole ecosystems.',
    likes: ['why', 'nature'] },
  { id: 'psychology', name: 'Psychology', hall: 'the Hall of Minds', open: false,
    about: 'Why people think, feel and act the way they do.',
    likes: ['people', 'why'] },
  { id: 'english', name: 'English & Writing', hall: 'the Scriptorium', hallId: 'en', open: true,
    about: 'Reading closely and writing clearly — essays, research, writing for work, stories and persuasion.',
    likes: ['create', 'people'],
    degree: ['eng101', 'eng102', 'eng103', 'eng104', 'eng201', 'eng202', 'eng203', 'eng301', 'eng302', 'eng303'] },
  { id: 'art', name: 'Art & Design', hall: 'the Painted Hall', open: false,
    about: 'Making things that look and work beautifully: drawing, design and visual craft.',
    likes: ['create', 'build'] },
];

// General education (the owner, 2026-12-03: "Move English to the Gen Ed area" —
// English a major AND general education, as at a real college; then "for all
// majors only make english 101 and 102 required"): ENG 101 and 102, which every
// student takes whatever the major, taught downstairs in the Scriptorium. They
// are still the English major's first two; ENG 103 and 104 are the major's alone.
// `start`: where a student with no major yet begins.
export const GEN_ED = {
  name: 'General Education',
  short: 'Gen Ed',
  about: 'Two classes every student takes, whatever the major: writing clearly and the essay.',
  classes: ['eng101', 'eng102'],
  start: ['eng101', 'eng102'],
  // where they are taught, in a sentence's middle
  where: 'downstairs in the Scriptorium',
};

// The counselor's help in choosing: a few questions, each reply adding to the
// majors that share its mark (MAJORS[].likes).
export const PICKING = [
  {
    ask: 'What would you rather spend a free afternoon doing?',
    replies: [
      { say: 'Building something — an app, a gadget, anything.', marks: ['build', 'tech'] },
      { say: 'Talking with people, selling an idea, leading a team.', marks: ['people', 'lead'] },
      { say: 'Working out a puzzle until it clicks.', marks: ['puzzle'] },
      { say: 'Making something creative — drawing, writing, music.', marks: ['create'] },
    ],
  },
  {
    ask: 'Which question pulls at you more?',
    replies: [
      { say: '“How does this work, and could I make one?”', marks: ['build', 'tech'] },
      { say: '“How could this make money?”', marks: ['money', 'lead'] },
      { say: '“Why do people do that?”', marks: ['people', 'why'] },
      { say: '“Why does nature work this way?”', marks: ['why', 'nature'] },
    ],
  },
  {
    ask: 'What kind of work would you like to be doing in ten years?',
    replies: [
      { say: 'Running my own company, or a family one.', marks: ['lead', 'money', 'people'] },
      { say: 'Building software or technology.', marks: ['tech', 'build'] },
      { say: 'Something with numbers and analysis.', marks: ['puzzle', 'money'] },
      { say: 'Something creative.', marks: ['create'] },
    ],
  },
];

export const classById = (id) => CLASSES.find((c) => c.id === id) ?? null;
export const majorById = (id) => MAJORS.find((m) => m.id === id) ?? null;

// is this class general education?
export const isGenEd = (id) => GEN_ED.classes.includes(id);
// an open major's own classes (its degree), in order; [] for one still being built
export const degreeOf = (majorId) => {
  const m = majorById(majorId);
  return m?.open ? [...(m.degree ?? [])] : [];
};
// everything a major asks of a student: its degree, then the general education it does not
// already hold; with no open major, general education alone
export const programOf = (majorId) => {
  const own = degreeOf(majorId);
  return [...own, ...GEN_ED.classes.filter((id) => !own.includes(id))];
};
// the open majors a class counts toward (general education counts toward every one)
export const majorsOfClass = (id) => MAJORS.filter((m) => m.open && (isGenEd(id) || (m.degree ?? []).includes(id)));
// classes as a line of codes, runs of three or more shortened:
// ['eng101' … 'eng104'] → 'ENG 101–104'; CS 101–104 and 201–203 → 'CS 101–104, CS 201–203'
// (signs.js codeList does the same for the signs, from codes)
export function codeRange(ids) {
  const parsed = ids.map((id) => classById(id)?.code).filter(Boolean).map((c) => {
    const m = /^(.*?)(\d+)$/.exec(c);
    return m ? { pre: m[1], n: +m[2], c } : { pre: c, n: NaN, c };
  });
  const out = [];
  for (let i = 0; i < parsed.length; ) {
    let j = i;
    while (j + 1 < parsed.length && parsed[j + 1].pre === parsed[i].pre && parsed[j + 1].n === parsed[j].n + 1) j++;
    if (j - i >= 2) out.push(`${parsed[i].c}–${parsed[j].n}`);
    else for (let k = i; k <= j; k++) out.push(parsed[k].c);
    i = j + 1;
  }
  return out.join(', ');
}

// general education's classes as words: 'ENG 101 and 102' (a pair reads badly
// with a comma in a sentence's middle)
export function genEdCodes() {
  const codes = GEN_ED.classes.map((id) => classById(id)?.code).filter(Boolean);
  if (codes.length !== 2) return codeRange(GEN_ED.classes);
  const [a, b] = codes.map((c) => /^(.*?)(\d+)$/.exec(c));
  return a && b && a[1] === b[1] ? `${codes[0]} and ${b[2]}` : `${codes[0]} and ${codes[1]}`;
}

// which hall a class is taught in ('cs' | 'en'), a hall's classes and its rooms
export const hallOfClass = (id) => ROOMS[classById(id)?.room]?.hall ?? null;
export const classesOfHall = (hall) => CLASSES.filter((c) => ROOMS[c.room]?.hall === hall);
export const roomsOfHall = (hall) => Object.keys(ROOMS).filter((r) => ROOMS[r].hall === hall);

// The first class for a student: an open major's own first class (its
// degree's first), else general education's first. { major } as the save keeps
// it (state.js school()).
export function firstClassFor({ major = null } = {}) {
  return degreeOf(major)[0] ?? GEN_ED.start[0];
}

// The hall a student is pointed to ('cs' | 'en'): the hall of his first class.
export const hallFor = (book) => hallOfClass(firstClassFor(book ?? {})) ?? 'cs';
