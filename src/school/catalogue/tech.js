// Coppercrown, the Tech Campus — the College of Computing & Technology: the
// two majors that were taught at Highstrand before there were ten peaks,
// exactly as they were. Computer Science and Software Engineering, their hall,
// its four classrooms and professors, and their sixteen classes moved here
// from the Commons with the Ten Peaks (2026-12-03); the domed hall they left
// on the Great Lawn is the Commons' hall of Mathematics now
// (commons-sciences.js). The peak's newer majors — computer engineering, AI,
// electrical and mechanical engineering, IT, semiconductors, cybersecurity,
// data science — are in tech-more.js.
//
// The shape of a data file, and the rules every one keeps to, are written at
// the top of ../catalogue.js; `node scripts/catalogue-check.mjs tech` checks
// this one against them. Every class here is in the shared registry: other
// peaks' degrees name them by id, so an id, a code or a title is not changed.

export const CAMPUS = 'tech';

// `where`, `mark`, `catalogue` and `look` tell of the hall as it stands on
// Coppercrown (scene/peaks/tech.js: north-west, up the north steps from the
// plaza, the Lattice across from it) — a counselor reads `where` and `mark`
// aloud, and the course catalogue heads the hall with them.
export const HALLS = {
  cs: { name: 'the Hall of Computer Science', short: 'the CS hall', where: 'up the north steps from the plaza, on the left', subject: 'Computer Science',
    tab: 'Computer Science & Software Engineering',
    mark: 'the domed one across from the Lattice', catalogue: 'on the front wall inside, by the first classroom',
    look: 'Two storeys under a copper dome, arched windows along its front, facing the Lattice across the north garden.' },
};

// The classrooms and who teaches in each. `subject` is what the professor
// teaches (the AI professor's charge follows it: src/ai/teacher.js). The
// teachers' looks are in src/scene/campus/ (their figures); this is only who
// they are.
export const ROOMS = {
  wren: {
    name: 'the Copper Room',
    hall: 'cs',
    floor: 0,
    teacher: { name: 'Professor Ada Wren', short: 'Professor Wren', woman: true, subject: 'Computer Science',
      about: 'Teaches the first programming classes. Patient, quick to laugh, and fond of saying that every expert was once a beginner who kept going.',
      hello: 'I teach the first programming classes. Every expert you will ever meet was once a beginner who kept going — remember that on the hard days.' },
  },
  hale: {
    name: 'the Glass Room',
    hall: 'cs',
    floor: 0,
    teacher: { name: 'Professor Tomas Hale', short: 'Professor Hale', woman: false, subject: 'Computer Science',
      about: 'Teaches how the web works and the tools programmers use every day. Built websites for twenty years before he came up the mountain.',
      hello: 'I built websites for twenty years before I came up the mountain. Now I teach how the web works, and the tools every programmer uses.' },
  },
  calder: {
    name: 'the Brass Room',
    hall: 'cs',
    floor: 1,
    teacher: { name: 'Professor Iris Calder', short: 'Professor Calder', woman: true, subject: 'Computer Science',
      about: 'Teaches data, databases and building real web apps — and, for Software Engineering, how to design, test and plan software well. Believes the best way to understand a thing is to build a small one.',
      hello: 'I teach data, web apps, and how to design and test software well. The best way to understand a thing is to build a small one.' },
  },
  okafor: {
    name: 'the Crown Room',
    hall: 'cs',
    floor: 1,
    teacher: { name: 'Professor Bram Okafor', short: 'Professor Okafor', woman: false, subject: 'Computer Science',
      about: 'Teaches the advanced classes: algorithms, building with AI, software architecture, teamwork, and both capstones. Asks “why?” more than any other teacher on the mountain.',
      hello: 'I teach the advanced classes: algorithms, AI, architecture, teamwork and the capstones. Fair warning — I will ask you “why?” a lot.' },
  },
};

export const CLASSES = [
  {
    id: 'cs101', code: 'CS 101', title: 'Intro to Programming', level: 'basic', room: 'wren', needs: [],
    blurb: 'Your first programming class. You learn to write real JavaScript: storing values, making decisions, repeating work and building functions.',
    learn: ['Write and run a JavaScript program', 'Store information in variables', 'Make decisions with if / else', 'Repeat work with loops and package it in functions'],
    world: 'JavaScript runs in every web browser on Earth. Everything you write here also runs on your own computer, today.',
  },
  {
    id: 'cs102', code: 'CS 102', title: 'How the Web Works', level: 'basic', room: 'hale', needs: [],
    blurb: 'What really happens when you open a website, and how pages are built: HTML for the structure, CSS for the look, and HTTP carrying it all.',
    learn: ['Explain what happens between typing an address and seeing a page', 'Build a page with HTML', 'Style it with CSS', 'Read a request and a response'],
    world: 'Every website you use — and every one you will build — is made of exactly these parts.',
  },
  {
    id: 'cs103', code: 'CS 103', title: 'Thinking Like a Programmer', level: 'basic', room: 'wren', needs: [],
    blurb: 'Programming is mostly thinking. Break big problems into small ones, plan in plain English before you code, and find bugs calmly.',
    learn: ['Break a problem into steps', 'Write pseudocode before code', 'Trace a program by hand', 'Debug without panicking'],
    world: 'The way of thinking taught here works on business problems and school problems as well as code.',
  },
  {
    id: 'cs104', code: 'CS 104', title: 'Tools of the Trade', level: 'basic', room: 'hale', needs: [],
    blurb: 'The tools every working programmer uses: the terminal, a code editor, git for saving your history, and GitHub for sharing it.',
    learn: ['Move around your computer from the terminal', 'Set up a code editor', 'Save your work with git', 'Share a project on GitHub'],
    world: 'These are the exact tools used at every software company — and the ones Claude Code uses on your own projects.',
  },
  {
    id: 'cs201', code: 'CS 201', title: 'Data Structures', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'How to organize information so programs can use it well: arrays, objects, maps and sets, stacks and queues.',
    learn: ['Choose the right structure for the data', 'Work with arrays and objects fluently', 'Use maps and sets', 'Build a stack and a queue'],
    world: 'Every app keeps its data in these shapes. Choosing well makes code short, fast and easy to read.',
  },
  {
    id: 'cs202', code: 'CS 202', title: 'Databases & SQL', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'Where apps keep their data for good. Tables, rows and keys, and SQL — the language for asking a database questions.',
    learn: ['Design a table', 'Ask questions with SELECT and WHERE', 'Sort, count and group', 'Join two tables'],
    world: 'SQL is one of the most-used languages in business. Real estate data, sales, customers — it all lives in tables.',
  },
  {
    id: 'cs203', code: 'CS 203', title: 'Building Web Apps', level: 'intermediate', room: 'calder', needs: ['cs101', 'cs102'],
    blurb: 'Put it together: a page that reacts to the user, a server that answers it, and data passed between them as JSON.',
    learn: ['Change a page with JavaScript', 'Respond to clicks and typing', 'Fetch data from a server', 'Understand how a Node server answers requests'],
    world: 'This is how real products are built — the same shape as CompNinja and almost every site you use.',
  },
  {
    id: 'cs301', code: 'CS 301', title: 'Algorithms', level: 'advanced', room: 'okafor', needs: ['cs201'],
    blurb: 'Step-by-step methods for solving problems, and how to tell a fast one from a slow one: searching, sorting, recursion and Big-O.',
    learn: ['Measure how an algorithm grows (Big-O)', 'Search and sort', 'Think recursively', 'Pick the faster of two solutions'],
    world: 'The thinking behind fast software, and the core of most programming job interviews.',
  },
  {
    id: 'cs302', code: 'CS 302', title: 'Building with AI', level: 'advanced', room: 'okafor', needs: ['cs203'],
    blurb: 'How to put AI to work in your own programs: calling an AI model from code, writing good prompts, giving it tools, and checking its work.',
    learn: ['Call an AI model from code', 'Write prompts that get reliable answers', 'Give an AI tools to use', 'Check and test what AI produces'],
    world: 'AI is now part of how software is built and what it does. This is how to use it well — and safely.',
  },
  {
    id: 'cs303', code: 'CS 303', title: 'Capstone: Ship a Real Product', level: 'advanced', room: 'okafor', needs: ['cs202', 'cs203'],
    blurb: 'Plan, build, test and launch something real, from an idea to a link you can send people.',
    learn: ['Turn an idea into a plan', 'Build it in small working steps', 'Test it and fix what breaks', 'Launch it and get feedback'],
    world: 'You leave with something real you built and launched — the best proof of skill there is.',
  },

  // Software Engineering (2026-12-03): taught in the Hall of Computer Science by its own
  // professors. The degree shares CS 101–104 and CS 201–203 with Computer Science (as real
  // universities do) and adds these six: how software is built well, by teams, for people.
  {
    id: 'se201', code: 'SE 201', title: 'Software Design', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'How to write code that people — and future you — can read and change: clear names, small functions, modules, and refactoring without breaking things.',
    learn: ['Name things so the code explains itself', 'Split a big function into small ones that each do one job', 'Organize code into modules with clear boundaries', 'Refactor safely, one small step at a time'],
    world: 'Most of a programmer’s time goes to reading and changing code that already exists. Well-designed code is cheaper to change — that is why companies care.',
  },
  {
    id: 'se202', code: 'SE 202', title: 'Testing & Quality', level: 'intermediate', room: 'calder', needs: ['cs101'],
    blurb: 'How professionals know their code works: unit tests, edge cases, writing the test first, debugging with tests, and reviewing code — with linters and formatters doing the nitpicks.',
    learn: ['Write unit tests for a function', 'Find the edge cases that break code', 'Work test-first (TDD)', 'Review someone else’s code kindly and usefully'],
    world: 'Every serious software team tests before it ships. Tests let you change code without fear, and catch bugs before customers do.',
  },
  {
    id: 'se203', code: 'SE 203', title: 'Requirements & User Experience', level: 'intermediate', room: 'calder', needs: ['cs101', 'cs102'],
    blurb: 'Building the right thing, not just building the thing right: talking to users, user stories and acceptance criteria, sketching screens, and testing them with real people.',
    learn: ['Interview a user to find the real problem', 'Write user stories and acceptance criteria', 'Sketch a screen and a flow before building it', 'Run a simple usability test, and make it accessible'],
    world: 'Most failed software works fine — it just solves the wrong problem. This is how to find the right one, for your own business or anyone’s.',
  },
  {
    id: 'se301', code: 'SE 301', title: 'Teamwork & Agile', level: 'advanced', room: 'okafor', needs: ['cs101', 'cs104'],
    blurb: 'How software teams work together: branches and pull requests, code review, agile and Scrum, estimating, and running a sprint.',
    learn: ['Work on a branch and open a pull request', 'Plan a sprint and run a standup', 'Estimate work and break it into small tasks', 'Hold a retrospective that actually changes something'],
    world: 'Almost all real software is built by teams. These are the habits every company, from a startup to a giant, expects on day one.',
  },
  {
    id: 'se302', code: 'SE 302', title: 'Architecture & DevOps', level: 'advanced', room: 'okafor', needs: ['cs203', 'se201'],
    blurb: 'How bigger systems are put together and kept running: layers and APIs, settings and secrets kept out of code, continuous integration, deploying, and watching it live.',
    learn: ['Split a system into layers with clear APIs', 'Keep settings and secrets out of the code', 'Set up continuous integration and deployment', 'Log and monitor an app so you know when it breaks'],
    world: 'This is how real products stay up while they keep changing — the same shape as the small server behind this very game.',
  },
  {
    id: 'se303', code: 'SE 303', title: 'Capstone: Build It as a Team', level: 'advanced', room: 'okafor', needs: ['se202', 'se301', 'se302'],
    blurb: 'Take a product from idea to launch the way a software team does: a spec, a backlog, tested code in small slices, reviews, a release, and a retrospective.',
    learn: ['Write a one-page spec and a backlog', 'Build in small, tested, reviewed slices', 'Release it with notes and a way to roll back', 'Look back honestly and plan the next version'],
    world: 'You leave with a shipped product and the whole paper trail of how it was built — exactly what employers and co-founders want to see.',
  },
];

// Software Engineering shares its first seven classes with Computer Science,
// as it does at real universities; it is an engineering degree taught here, so
// Ironhold's counselor lists it too (`also`). A minor is five classes that can
// be taken on their own: each one's classes-to-take-first are in the minor too.
export const MAJORS = [
  { id: 'cs', name: 'Computer Science', hallId: 'cs', open: true,
    about: 'How to make computers do useful things: programming, data, the web, algorithms and AI.',
    likes: ['build', 'puzzle', 'tech'],
    degree: ['cs101', 'cs102', 'cs103', 'cs104', 'cs201', 'cs202', 'cs203', 'cs301', 'cs302', 'cs303'],
    minor: ['cs101', 'cs103', 'cs201', 'cs202', 'cs301'],
    careers: ['Software developer', 'Web developer', 'Data analyst', 'Database administrator'] },
  { id: 'software', name: 'Software Engineering', hallId: 'cs', open: true,
    about: 'How real software gets built, by teams, for real people: design, testing, requirements, teamwork and shipping.',
    likes: ['build', 'tech', 'lead'],
    degree: ['cs101', 'cs102', 'cs103', 'cs104', 'cs201', 'cs202', 'cs203', 'se201', 'se202', 'se203', 'se301', 'se302', 'se303'],
    minor: ['cs101', 'cs104', 'se201', 'se202', 'se301'],
    careers: ['Software engineer', 'Quality assurance (QA) engineer', 'DevOps engineer', 'Full-stack developer', 'Technical product manager'],
    also: ['engineering'] },
];

// No licensed profession begins in these two majors: the peak's road maps, if
// it has any, are tech-more.js's.
export const PATHS = [];
