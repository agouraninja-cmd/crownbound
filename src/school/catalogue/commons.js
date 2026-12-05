// Highstrand Commons, the Gen Ed & Liberal Arts Campus — the College of Arts &
// Sciences: the Scriptorium (the Hall of English), exactly as it was before
// there were ten peaks. English & Writing, its four classrooms and professors,
// and ENG 101–303. ENG 101 and 102 are also the general education every
// student takes, whatever the major (GEN_ED, university.js). The rest of the
// Commons — the sciences and the Graduate College, the social sciences, the
// arts and the Great Theater — is in commons-sciences.js, commons-social.js
// and commons-arts.js.
//
// The shape of a data file, and the rules every one keeps to, are written at
// the top of ../catalogue.js; `node scripts/catalogue-check.mjs commons`
// checks this one against them.

export const CAMPUS = 'commons';

export const HALLS = {
  en: { name: 'the Scriptorium', also: 'the Hall of English', short: 'the Scriptorium', where: 'west of the Great Lawn, up the stone steps', subject: 'English',
    tab: 'English & General Education',
    look: 'Tall arched windows under three verdigris gables, a rose window over the door, a bell tower, and a banyan growing up out of its cloister.' },
};

// The classrooms and who teaches in each. `subject` is what the professor
// teaches (the AI professor's charge follows it: src/ai/teacher.js). The
// teachers' looks are in src/scene/campus/ (their figures); this is only who
// they are.
export const ROOMS = {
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

// writing that gets read, and reading that goes deep
export const CLASSES = [
  {
    id: 'eng101', code: 'ENG 101', title: 'Writing Clearly', level: 'basic', room: 'marsh', needs: [],
    blurb: 'Your first writing class. Sentences that say one thing well: one idea at a time, active voice, strong verbs, no clutter, and paragraphs with a point.',
    learn: ['Write sentences that carry one idea each', 'Choose the active voice and strong verbs', 'Cut the words that add nothing', 'Build a paragraph around one point'],
    world: 'Every email, report and text message you send is read by someone busy. Clear writing gets read, believed and answered.',
  },
  {
    id: 'eng102', code: 'ENG 102', title: 'The Essay', level: 'basic', room: 'abara', needs: [],
    blurb: 'How an essay is built: a thesis worth arguing, a plan, topic sentences, evidence explained, a strong start and finish — and revising.',
    learn: ['Write a thesis you can defend', 'Plan an essay before you draft it', 'Back each point with evidence and explain it', 'Revise a draft into a better one'],
    world: 'Every class paper, scholarship essay and business case is an essay underneath. Learn the shape once and use it everywhere.',
  },
  {
    id: 'eng103', code: 'ENG 103', title: 'Reading Closely', level: 'basic', room: 'marsh', needs: [],
    blurb: 'Read like a writer: annotate as you go, tell a summary from an analysis, find the theme, and notice what figurative language is doing.',
    learn: ['Read actively, with a pen in hand', 'Summarize a text fairly and briefly', 'Analyze how a text makes its point', 'Spot theme, metaphor and tone'],
    world: 'Contracts, reports, news and textbooks all reward the reader who reads closely — and punish the one who skims.',
  },
  {
    id: 'eng104', code: 'ENG 104', title: 'Grammar That Matters', level: 'basic', room: 'abara', needs: [],
    blurb: 'Only the rules that actually trip people up: fragments, run-ons and comma splices, agreement, commas, apostrophes, and the words everyone mixes up.',
    learn: ['Fix fragments, run-ons and comma splices', 'Make subjects and verbs agree', 'Use commas and apostrophes correctly', 'Tell its from it’s, affect from effect, and the rest'],
    world: 'One grammar slip in a cover letter or a client email costs trust. These few rules cover most of the mistakes people notice.',
  },
  {
    id: 'eng201', code: 'ENG 201', title: 'Research & Argument', level: 'intermediate', room: 'vale', needs: ['eng102'],
    blurb: 'Find good sources and judge them, quote and paraphrase fairly, cite in MLA or APA, and build an argument that answers the other side.',
    learn: ['Find and judge sources', 'Quote, paraphrase and summarize without plagiarizing', 'Cite in MLA and APA', 'Build an argument and answer a counterargument'],
    world: 'Research papers, market research and any decision worth defending all run on the same skill: evidence, fairly used.',
  },
  {
    id: 'eng202', code: 'ENG 202', title: 'Writing for Work', level: 'intermediate', room: 'vale', needs: ['eng101'],
    blurb: 'The writing that runs a business: professional email, memos and reports, proposals, a résumé and cover letter, and copy that persuades.',
    learn: ['Write an email that gets a fast reply', 'Write a memo or short report', 'Pitch a proposal', 'Write a résumé and a cover letter'],
    world: 'This is the writing you will do every working day — in an internship, a job, or a company of your own.',
  },
  {
    id: 'eng203', code: 'ENG 203', title: 'Creative Writing', level: 'intermediate', room: 'vale', needs: ['eng101'],
    blurb: 'How stories work: shape, character, scene and dialogue, showing instead of telling, and revising a story until it lands.',
    learn: ['Shape a story with a beginning, middle and end', 'Build a character people believe', 'Write a scene with dialogue', 'Show instead of tell'],
    world: 'Stories sell products, win interviews and hold a room. The craft of a story works in a pitch as well as on a page.',
  },
  {
    id: 'eng301', code: 'ENG 301', title: 'Rhetoric & Persuasion', level: 'advanced', room: 'thorne', needs: ['eng102'],
    blurb: 'The art of persuading: ethos, pathos and logos, audience and purpose, structuring a speech, the pitch, spotting fallacies, and delivery.',
    learn: ['Persuade with ethos, pathos and logos', 'Shape a message for its audience', 'Structure and deliver a short speech or pitch', 'Spot a fallacy and answer it'],
    world: 'Every pitch to an investor, a buyer or a boss is rhetoric. So is every ad you see — this teaches you to use it and to see through it.',
  },
  {
    id: 'eng302', code: 'ENG 302', title: 'Great Works', level: 'advanced', room: 'thorne', needs: ['eng103'],
    blurb: 'Read the great works with confidence: how to read a poem, a Shakespeare scene, a short story and a novel — and write a short analysis of one.',
    learn: ['Read a poem line by line', 'Follow a Shakespeare scene', 'Analyze a short story and a novel', 'Write a short literary analysis'],
    world: 'The great works are where people have thought hardest about people. Reading them makes you a sharper reader of everyone.',
  },
  {
    id: 'eng303', code: 'ENG 303', title: 'Capstone: Your Portfolio', level: 'advanced', room: 'thorne', needs: ['eng201', 'eng202'],
    blurb: 'Plan a portfolio of your best writing, write a personal essay and an op-ed, workshop and revise them, and publish.',
    learn: ['Plan a portfolio', 'Write a personal essay', 'Write an op-ed that argues one thing', 'Workshop, revise and publish your work'],
    world: 'You leave with a portfolio of real, published writing — proof of skill for any job, application or client.',
  },
];

// English is the one degree that lists ENG 101 and 102 itself: they are its
// first two as well as everyone's general education. Its minor is what the
// major is for — reading closely, research, writing for work, stories and
// persuasion — and leans only on those two.
export const MAJORS = [
  { id: 'english', name: 'English & Writing', hallId: 'en', open: true,
    about: 'Reading closely and writing clearly — essays, research, writing for work, stories and persuasion.',
    likes: ['create', 'people', 'words'],
    degree: ['eng101', 'eng102', 'eng103', 'eng104', 'eng201', 'eng202', 'eng203', 'eng301', 'eng302', 'eng303'],
    minor: ['eng103', 'eng201', 'eng202', 'eng203', 'eng301'],
    careers: ['Technical writer', 'Editor', 'Copywriter', 'Communications specialist', 'Grant writer'] },
];

// No licensed profession begins in the Scriptorium: the Commons' road maps are
// its other files'.
export const PATHS = [];
