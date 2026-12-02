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
//   room      the classroom it is taught in (ROOMS, below)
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

// The Hall of Computer Science's four classrooms, and who teaches in each.
// `floor` 0 is the ground floor, 1 upstairs. The teachers' looks are in
// src/scene/campus/ (their figures); this is only who they are.
export const ROOMS = {
  wren: {
    name: 'the Lantern Room',
    floor: 0,
    teacher: { name: 'Professor Ada Wren', short: 'Professor Wren', woman: true,
      about: 'Teaches the first programming classes. Patient, quick to laugh, and fond of saying that every expert was once a beginner who kept going.',
      hello: 'I teach the first programming classes. Every expert you will ever meet was once a beginner who kept going — remember that on the hard days.' },
  },
  hale: {
    name: 'the Tide Room',
    floor: 0,
    teacher: { name: 'Professor Tomas Hale', short: 'Professor Hale', woman: false,
      about: 'Teaches how the web works and the tools programmers use every day. Built websites for twenty years before he came up the mountain.',
      hello: 'I built websites for twenty years before I came up the mountain. Now I teach how the web works, and the tools every programmer uses.' },
  },
  calder: {
    name: 'the Ivy Room',
    floor: 1,
    teacher: { name: 'Professor Iris Calder', short: 'Professor Calder', woman: true,
      about: 'Teaches data, databases and building real web apps. Believes the best way to understand a thing is to build a small one.',
      hello: 'I teach data, databases and building real web apps. The best way to understand a thing is to build a small one — so we build a lot.' },
  },
  okafor: {
    name: 'the Tower Room',
    floor: 1,
    teacher: { name: 'Professor Bram Okafor', short: 'Professor Okafor', woman: false,
      about: 'Teaches the advanced classes: algorithms, building with AI, and the capstone. Asks “why?” more than any other teacher on the mountain.',
      hello: 'I teach the advanced classes: algorithms, building with AI, and the capstone. Fair warning — I will ask you “why?” a great deal.' },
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
];

// The majors the counselor offers: the real subjects, each with the hall it
// will be taught in. Only Computer Science's hall is open; the rest are
// being built (their plots on the campus have scaffolding and a sign).
export const MAJORS = [
  { id: 'cs', name: 'Computer Science', hall: 'the Hall of Computer Science', open: true,
    about: 'How to make computers do useful things: programming, data, the web, algorithms and AI.',
    likes: ['build', 'puzzle', 'tech'] },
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
  { id: 'english', name: 'English & Writing', hall: 'the Scriptorium', open: false,
    about: 'Reading closely and writing clearly — stories, essays and arguments.',
    likes: ['create', 'people'] },
  { id: 'art', name: 'Art & Design', hall: 'the Painted Hall', open: false,
    about: 'Making things that look and work beautifully: drawing, design and visual craft.',
    likes: ['create', 'build'] },
];

// General education: a taste of many subjects before choosing. Until the other
// halls open, its first courses are the two open to every first-year in the
// Hall of Computer Science.
export const GEN_ED = {
  name: 'General Education',
  about: 'A taste of many subjects before you choose one. Most students take a few general education classes whatever their major.',
  start: ['cs101', 'cs103'],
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
