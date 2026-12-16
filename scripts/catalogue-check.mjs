// Checks Highstrand's course catalogue (src/school/catalogue.js and the data
// files it joins, src/school/catalogue/): every id, every reference from one
// thing to another, every length the speech box and the signs can hold, the
// rules a hall, a room, a class and a degree keep to, and the shared classes
// that one peak teaches and the others' degrees are built on.
//   node scripts/catalogue-check.mjs                  the whole university
//   node scripts/catalogue-check.mjs business law     only what those data files hold
//   node scripts/catalogue-check.mjs university       only university.js (the peaks, PICKING, JOB_HUNT …)
// Exits 1 on any problem, listing each. A warning is worth a look and fails
// nothing. What a file only WAITS for — a shared class whose own file is not
// written yet — is listed apart, and fails nothing either.
//
// A data file is named by its key: its file name without ".js" (FILES, below).
// Checking one file still reads all the others — an id must be its own in the
// whole university, and a degree may name another peak's class — but reports
// only what is about the files asked for. A file that will not load (somebody
// is half way through writing it) is said so and left out; the rest are still
// checked.
//
// While the university is being written, a file may name a class whose home
// file is still empty. If that class is in the shared registry (REGISTRY,
// below) it is only waited for. A class that is neither in the catalogue nor
// in the registry is a warning while the file it might belong to is unwritten,
// and a problem once there is nowhere left for it to be.
//
// The format of a data file is written at the top of src/school/catalogue.js.
// Imported, this checks nothing by itself (REGISTRY, FILES and checkCatalogue
// are there for other scripts): only run as a script.
//   --school <folder>   check a copy of src/school instead (for trying the checker itself)
import { realpathSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

// The data files (their keys), in the ring's order, and the peak each belongs to.
export const FILES = {
  commons: 'commons',
  'commons-sciences': 'commons',
  'commons-social': 'commons',
  'commons-arts': 'commons',
  'languages-a': 'languages',
  'languages-b': 'languages',
  law: 'law',
  business: 'business',
  construction: 'construction',
  'engineering-a': 'engineering',
  'engineering-b': 'engineering',
  tech: 'tech',
  'tech-more': 'tech',
  'health-a': 'health',
  'health-b': 'health',
  sports: 'sports',
  farming: 'farming',
};

// The ring, as the plan has it (the Ten Peaks, 2026-12-03).
const RING = ['commons', 'languages', 'law', 'business', 'construction', 'engineering', 'tech', 'health', 'sports', 'farming'];

// The nineteen marks a major may wear (MAJORS[].likes; university.js MARKS).
const NINETEEN = ['build', 'puzzle', 'tech', 'people', 'lead', 'money', 'create', 'why', 'nature', 'care', 'body', 'words', 'justice', 'earth', 'hands', 'numbers', 'perform', 'design', 'teach'];

// The two files of what was taught before the Ten Peaks. Their rooms and
// classes are as the owner has them — a ground-floor room there holds two
// classes, one capstone asks three classes first — so the soft rules for new
// work (how many classes a room holds, how many a class may need) are not
// held against them.
const AS_THEY_WERE = new Set(['commons', 'tech']);

// room ids that are spoken for: the save keeps who he has met by these names
const TAKEN = ['counselor', 'librarian'];

// Road maps a peak must have, once all of its files are written (the owner:
// "have the counselor show you how to become a doctor or a lawyer").
const MUST_PATHS = { health: 'doctor', law: 'lawyer' };

// THE SHARED CLASS REGISTRY. A class that more than one peak's degrees are
// built on lives in ONE home file, and every other file names it by id and
// never writes it again. The plan fixes each one's id, title and home; its
// code and level follow from the id ('math201' → 'MATH 201', intermediate).
// Once a home file holds any class at all, it must hold each of its registry
// classes, exactly so.
const SHARED = {
  // Highstrand Commons — the sciences, and the Graduate College's four (the PhD's, whatever the field)
  'commons-sciences': {
    math101: 'College Algebra',
    math102: 'Precalculus & Trigonometry',
    math103: 'Statistics',
    math201: 'Calculus I',
    math202: 'Calculus II',
    math203: 'Calculus III: Many Variables',
    math204: 'Linear Algebra',
    math301: 'Differential Equations',
    math302: 'Discrete Math & Proof',
    math303: 'Probability',
    phys101: 'Physics I: Motion & Forces',
    phys102: 'Physics II: Electricity & Magnetism',
    phys201: 'Waves, Light & Heat',
    phys202: 'Modern Physics',
    chem101: 'General Chemistry I',
    chem102: 'General Chemistry II',
    chem201: 'Organic Chemistry I',
    chem202: 'Organic Chemistry II',
    chem301: 'Biochemistry',
    bio101: 'Biology I: Cells & Genes',
    bio102: 'Biology II: Life & Ecosystems',
    bio201: 'Genetics',
    bio202: 'Microbiology',
    envs101: 'Environmental Science',
    grad601: 'Research Methods',
    grad602: 'Scholarly Reading & Writing',
    grad603: 'Teaching & Presenting Your Work',
    grad604: 'The Dissertation',
  },
  // Highstrand Commons — the social sciences
  'commons-social': {
    psy101: 'Intro to Psychology',
    soc101: 'Intro to Sociology',
    comm101: 'Public Speaking',
    pols101: 'Intro to Government & Politics',
    cj101: 'Intro to Criminal Justice',
    jour101: 'News Writing & Reporting',
  },
  // Highstrand Commons — the arts and humanities
  'commons-arts': {
    phil101: 'Intro to Philosophy',
    phil102: 'Ethics',
    hist101: 'World History I',
    hist102: 'World History II',
    hist103: 'American History',
    art101: 'Drawing I',
    thea101: 'Intro to Theater',
    mus101: 'Music Fundamentals',
    rel101: 'World Religions',
  },
  // Goldmark — the business core
  business: {
    bus101: 'Intro to Business',
    acct101: 'Financial Accounting',
    acct102: 'Managerial Accounting',
    econ101: 'Microeconomics',
    econ102: 'Macroeconomics',
    bus201: 'Business Statistics',
    bus202: 'Business Law & Ethics',
    fin201: 'Principles of Finance',
    mkt201: 'Principles of Marketing',
    mgt201: 'Principles of Management',
  },
  // Ironhold — the engineering core
  'engineering-a': {
    engr101: 'Intro to Engineering & Design',
    engr102: 'Engineering Graphics & CAD',
    engr201: 'Statics',
    engr202: 'Dynamics',
    engr203: 'Thermodynamics',
    engr204: 'Mechanics of Materials',
    engr205: 'Fluid Mechanics',
    engr206: 'Materials Science',
    engr301: 'Engineering Economics, Ethics & Projects',
  },
  // Coppercrown — Computer Science and Software Engineering, as they were before the Ten Peaks
  tech: {
    cs101: 'Intro to Programming',
    cs102: 'How the Web Works',
    cs103: 'Thinking Like a Programmer',
    cs104: 'Tools of the Trade',
    cs201: 'Data Structures',
    cs202: 'Databases & SQL',
    cs203: 'Building Web Apps',
    cs301: 'Algorithms',
    cs302: 'Building with AI',
    cs303: 'Capstone: Ship a Real Product',
    se201: 'Software Design',
    se202: 'Testing & Quality',
    se203: 'Requirements & User Experience',
    se301: 'Teamwork & Agile',
    se302: 'Architecture & DevOps',
    se303: 'Capstone: Build It as a Team',
  },
  // Coppercrown — the newer foundations
  'tech-more': {
    ee201: 'Circuits I',
    ee202: 'Electronics',
    ee203: 'Signals & Systems',
    cpe201: 'Digital Logic',
    it101: 'IT Fundamentals',
    it102: 'Networking',
    ds201: 'Data Analysis with Python',
    ai201: 'Intro to Artificial Intelligence',
  },
  // Heartsease — the health core
  'health-a': {
    hsci101: 'Medical Terminology',
    hsci102: 'Health Professions, Ethics & Law',
    anat201: 'Anatomy & Physiology I',
    anat202: 'Anatomy & Physiology II',
    hsci201: 'Pathophysiology',
    hsci202: 'Pharmacology Basics',
    hsci203: 'Health Research & Statistics',
    nutr101: 'Nutrition',
  },
  // Heartsease — the management of care (Goldmark's Healthcare Administration is made of these)
  'health-b': {
    hca301: 'The Healthcare System',
    hca302: 'Healthcare Finance',
    hca303: 'Health Law & Ethics',
    hca304: 'Healthcare Operations & Quality',
  },
  // Laurelcrest — the kinesiology core
  sports: {
    kin101: 'Intro to Kinesiology',
    kin201: 'Exercise Physiology',
    kin202: 'Biomechanics',
    kin203: 'Motor Learning & Development',
    kin204: 'Sport & Exercise Psychology',
    kin205: 'Sports Nutrition',
  },
  // Greenmantle — the agriculture core
  farming: {
    ag101: 'Intro to Agriculture',
    ag102: 'Soil Science',
    ag103: 'Plant Science',
    ag104: 'Animal Science',
    ag201: 'Agricultural Economics',
  },
  // Gavelrock — the law's foundations
  law: {
    law101: 'Intro to Law & the Legal System',
    law102: 'Legal Research & Writing',
    law201: 'Constitutional Law',
    law202: 'Criminal Law',
    law203: 'Contracts',
    law204: 'Torts',
  },
  // Keystone
  construction: {
    re101: 'Real Estate Principles',
    cm101: 'Construction Materials & Methods',
    arch101: 'Design Studio I',
    ce201: 'Surveying',
  },
  // Manytongues: none shared.
};

// 'math201' → 'MATH 201', and the level a class's number means
const codeOfId = (id) => String(id).replace(/^([a-z]+)(\d+)$/, (all, letters, digits) => `${letters.toUpperCase()} ${digits}`);
const levelOfNumber = (n) => (n < 200 ? 'basic' : n < 300 ? 'intermediate' : 'advanced');

// id → { id, title, home, code, level }
export const REGISTRY = new Map();
for (const [home, classes] of Object.entries(SHARED)) {
  for (const [id, title] of Object.entries(classes)) REGISTRY.set(id, { id, title, home, code: codeOfId(id), level: levelOfNumber(+id.replace(/^[a-z]+/, '')) });
}

// The longest each thing may be: the speech box, the signs and the catalogue's
// pages are laid out for these.
const MAX = {
  hallName: 40,
  roomName: 24,
  teacherName: 34,
  hello: 150,
  teacherAbout: 240,
  title: 44,
  blurb: 240,
  learn: 90,
  world: 200,
  majorName: 50,
  majorAbout: 160,
  career: 40,
  station: 28,
  labNote: 200,
  look: 200,
  pathStep: 160,
  reply: 60, // a reply's button in the speech box
  jobStep: 160,
  jobDeed: 80, // the Quest Board's own limit for a deed
  outline: 60, // a lesson's title, as the class menu and the signs show it
  exhibitName: 28,
  exhibitText: 260, // the card over the scene
  personName: 20,
  personTitle: 28,
  personLine: 140, // one line in the speech box, under their name
};

// the fields the catalogue knows: one it does not know is most often a slip of the pen
const KNOWN = {
  hall: ['name', 'short', 'subject', 'also', 'look', 'where', 'mark', 'tab', 'catalogue'],
  room: ['name', 'hall', 'floor', 'lab', 'labNote', 'stations', 'teacher', 'lang', 'exhibits', 'people'],
  teacher: ['name', 'short', 'woman', 'subject', 'about', 'hello'],
  class: ['id', 'code', 'title', 'level', 'room', 'needs', 'blurb', 'learn', 'world', 'outline'],
  major: ['id', 'name', 'hallId', 'open', 'about', 'likes', 'degree', 'minor', 'careers', 'kind', 'also', 'hall'],
  path: ['id', 'title', 'steps'],
};

const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const isList = (v) => Array.isArray(v) && v.every((x) => typeof x === 'string');
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0] ?? '');

// a surname as a room id spells it: lower-case ASCII letters only ('Núñez' → 'nunez', 'O’Brien' → 'obrien')
const UNACCENTED = { ø: 'o', ł: 'l', đ: 'd', ß: 'ss', æ: 'ae', œ: 'oe', ı: 'i', ð: 'd', þ: 'th' };
const ascii = (s) =>
  String(s)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[øłđßæœıðþ]/g, (ch) => UNACCENTED[ch])
    .replace(/[^a-z]/g, '');

// what a player reads is plain modern American English (the masters' benches keep the same list, with a few of
// the game's own: masters.node.mjs, character.node.mjs, land.node.mjs — "two storeys" went by this one until
// 2026-12-07). A British spelling is a problem, not a warning: Plain Speech is a rule, not a matter of taste.
const BRITISH = new RegExp(
  '\\b(?:' +
    [
      '(?:colour|favour|honour|labour|neighbour|behaviour|armour|rumour|valour|vigour|splendour|harbour|odour|parlour)(?:s|ed|ing|ful|able|hood|ers?|y)?',
      '(?:centre|theatre|metre|litre|programme|defence|offence|sabre|sceptre|spectre)[sd]?',
      '(?:organis|realis|recognis|specialis|summaris|apologis|memoris|emphasis|practis|criticis)(?:e[sd]?|ing|ations?)',
      'analys(?:e|ed|ing)',
      '(?:travell|modell|cancell|levell|jewell|signall|labell)(?:ed|ing|ers?)',
      'grey|maths|whilst|amongst|learnt|spelt|dreamt|storeys?|cheque|gaol|tyres?|kerb|mould',
    ].join('|') +
    ')\\b',
  'i',
);
const ARCHAIC = /\b(thee|thou|thy|thine|hast|dost|hath|doth)\b/i;
// a professor's own story names no year or century
const DATED = /\b(1[0-9]{3}|20[0-9]{2})\b|\bcentur(?:y|ies)\b/i;

// The whole check. wanted: the file keys asked for ([] = everything);
// school: the folder that holds catalogue.js and catalogue/ (src/school).
// → { problems, warnings, waiting: [{ files, text }], lines: [summary lines], ok }
export async function checkCatalogue(wanted = [], { school = new URL('../src/school/', import.meta.url) } = {}) {
  const everything = wanted.length === 0;
  const asked = (files) => everything || [files].flat().some((f) => wanted.includes(f));
  const problems = [];
  const warnings = [];
  const waiting = [];
  // each is about one data file, or several, or 'university' (university.js), or 'catalogue.js' (the joining)
  const problem = (files, text) => problems.push({ files: [files].flat(), text });
  const warn = (files, text) => warnings.push({ files: [files].flat(), text });
  const wait = (files, text) => waiting.push({ files: [files].flat(), text });

  // ---------- reading ----------

  let U = null;
  try {
    U = await import(new URL('catalogue/university.js', school).href);
  } catch (e) {
    problem('university', `catalogue/university.js will not load: ${e?.message ?? e}`);
  }
  const MARKS = U?.MARKS ?? Object.fromEntries(NINETEEN.map((m) => [m, m]));
  const GEN_ED = U?.GEN_ED?.classes ?? ['eng101', 'eng102'];
  const DOCTORAL = U?.DOCTORAL?.classes ?? [];

  const files = {};
  for (const [key, campus] of Object.entries(FILES)) {
    const f = { key, campus, error: null, halls: [], rooms: [], classes: [], majors: [], paths: [] };
    files[key] = f;
    let mod = null;
    try {
      mod = await import(new URL(`catalogue/${key}.js`, school).href);
    } catch (e) {
      f.error = String(e?.message ?? e).split('\n')[0];
      // somebody may be half way through writing it: only its own check (and the whole's) fails for that
      problem(key, `catalogue/${key}.js will not load: ${f.error}`);
      continue;
    }
    if (mod.CAMPUS !== campus) problem(key, `CAMPUS is ${JSON.stringify(mod.CAMPUS)}: this file is ${campus}'s`);
    const shape = (name, okay) => {
      if (okay(mod[name])) return true;
      problem(key, `${name} must be exported as ${name === 'HALLS' || name === 'ROOMS' ? 'an object' : 'an array'}`);
      return false;
    };
    const anObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
    // a list's entries: the objects in it (anything else in the list is said, and left out)
    const rows = (name) => {
      const good = mod[name].filter(anObject);
      if (good.length !== mod[name].length) problem(key, `${name} holds ${plural(mod[name].length - good.length, 'thing')} that ${mod[name].length - good.length > 1 ? 'are' : 'is'} not an entry ({ … })`);
      return good;
    };
    if (shape('HALLS', anObject)) f.halls = Object.entries(mod.HALLS);
    if (shape('ROOMS', anObject)) f.rooms = Object.entries(mod.ROOMS);
    if (shape('CLASSES', Array.isArray)) f.classes = rows('CLASSES');
    if (shape('MAJORS', Array.isArray)) f.majors = rows('MAJORS');
    if (shape('PATHS', Array.isArray)) f.paths = rows('PATHS');
  }
  const all = Object.values(files);
  const written = (f) => f.halls.length + f.rooms.length + f.classes.length + f.majors.length > 0;
  const emptyFiles = all.filter((f) => !written(f)).map((f) => f.key);
  // the other files of a file's peak that hold nothing yet: what it cannot find may still be written there
  const emptySiblings = (key) => all.filter((f) => f.key !== key && f.campus === files[key].campus && !written(f)).map((f) => f.key);

  // where everything is, in the whole university: id → [{ file, it }]
  const index = (pick) => {
    const map = new Map();
    for (const f of all) for (const [id, it] of pick(f)) map.set(id, [...(map.get(id) ?? []), { file: f.key, it }]);
    return map;
  };
  // (an entry with no id is said where each is looked at, below, and is nobody's here)
  const byId = (rows) => rows.filter((it) => isText(it.id)).map((it) => [it.id, it]);
  const halls = index((f) => f.halls);
  const rooms = index((f) => f.rooms);
  const classes = index((f) => byId(f.classes));
  const majors = index((f) => byId(f.majors));
  const paths = index((f) => byId(f.paths));
  const first = (map, id) => map.get(id)?.[0] ?? null;

  // ---------- one file at a time: the shape of each thing ----------

  // a line of words: there, and no longer than it may be
  const words = (file, what, text, max = Infinity) => {
    if (!isText(text)) return problem(file, `${what} is missing`);
    if (text.length > max) problem(file, `${what} is ${text.length} letters (${max} at most): “${text}”`);
    if (text !== text.trim()) problem(file, `${what} has a space at an end`);
    if (BRITISH.test(text)) problem(file, `${what} has a British spelling (“${BRITISH.exec(text)[0]}”): “${text}”`);
    if (ARCHAIC.test(text)) warn(file, `${what} has an old word (“${ARCHAIC.exec(text)[0]}”): the game speaks plain modern English`);
    return undefined;
  };
  const strangers = (file, what, it, kind) => {
    // (a class's `lessons` is said on its own, in checkClass)
    const odd = Object.keys(it).filter((k) => !KNOWN[kind].includes(k) && !(kind === 'class' && k === 'lessons'));
    if (odd.length) warn(file, `${what} has ${odd.length > 1 ? 'fields' : 'a field'} the catalogue does not know: ${odd.join(', ')}`);
  };

  function checkHall(file, id, hall) {
    const at = `hall ${id}`;
    if (!/^[a-z][a-z0-9]*$/.test(id)) problem(file, `${at}: a hall's id is short and lower-case (letters and digits)`);
    if (!hall || typeof hall !== 'object') return problem(file, `${at} is not an object`);
    words(file, `${at}: name`, hall.name, MAX.hallName);
    words(file, `${at}: short`, hall.short, MAX.hallName);
    words(file, `${at}: subject`, hall.subject);
    words(file, `${at}: look (one sentence for the builders)`, hall.look, MAX.look);
    for (const k of ['name', 'short']) if (isText(hall[k]) && /^The\b/.test(hall[k])) problem(file, `${at}: ${k} is said in a sentence's middle — a lower-case “the”: “${hall[k]}”`);
    for (const k of ['also', 'where', 'mark', 'tab', 'catalogue']) if (hall[k] !== undefined) words(file, `${at}: ${k}`, hall[k]);
    strangers(file, at, hall, 'hall');
    return undefined;
  }

  function checkTeacher(file, at, id, t) {
    if (!t || typeof t !== 'object') return problem(file, `${at} has no teacher`);
    words(file, `${at}: teacher.name`, t.name, MAX.teacherName);
    words(file, `${at}: teacher.short`, t.short);
    words(file, `${at}: teacher.subject`, t.subject);
    words(file, `${at}: teacher.about`, t.about, MAX.teacherAbout);
    words(file, `${at}: teacher.hello`, t.hello, MAX.hello);
    if (typeof t.woman !== 'boolean') problem(file, `${at}: teacher.woman must be true or false`);
    if (isText(t.name) && !/^Professor \S/.test(t.name)) warn(file, `${at}: teacher.name does not begin “Professor ”: “${t.name}”`);
    if (isText(t.short)) {
      const m = /^Professor (\S.*)$/.exec(t.short);
      if (!m) problem(file, `${at}: teacher.short is “Professor <Surname>”: “${t.short}”`);
      else {
        if (ascii(m[1]) !== id) problem(file, `${at}: a room's id is its professor's surname in lower-case ASCII letters — “${m[1]}” would be ${ascii(m[1]) || '?'}, not ${id}`);
        if (isText(t.name) && !t.name.includes(m[1])) problem(file, `${at}: teacher.name (“${t.name}”) does not hold the surname of teacher.short (“${m[1]}”)`);
      }
    }
    for (const k of ['about', 'hello']) if (isText(t[k]) && DATED.test(t[k])) warn(file, `${at}: teacher.${k} names a year or a century (“${DATED.exec(t[k])[0]}”): a professor's own story names none`);
    strangers(file, `${at}: teacher`, t, 'teacher');
    return undefined;
  }

  function checkRoom(file, id, room) {
    const at = `room ${id}`;
    if (!/^[a-z]+$/.test(id)) problem(file, `${at}: a room's id is its professor's surname in lower-case ASCII letters`);
    if (TAKEN.includes(id)) problem(file, `${at}: the id “${id}” is taken (the save knows the counselor and the librarian by those names)`);
    if (!room || typeof room !== 'object') return problem(file, `${at} is not an object`);
    words(file, `${at}: name`, room.name, MAX.roomName);
    if (isText(room.name) && !room.name.startsWith('the ')) problem(file, `${at}: name begins “the ” (lower-case): “${room.name}”`);
    if (!isText(room.hall)) problem(file, `${at} has no hall`);
    if (room.floor !== 0 && room.floor !== 1) problem(file, `${at}: floor is 0 (the ground floor) or 1 (upstairs), not ${JSON.stringify(room.floor)}`);
    checkTeacher(file, at, id, room.teacher);
    if (room.lab !== undefined) {
      if (!isText(room.lab) || !/^[a-z][a-z0-9-]*$/.test(room.lab)) problem(file, `${at}: lab is one lower-case word for the kind of room it is (chem, court, workshop …): ${JSON.stringify(room.lab)}`);
      words(file, `${at}: labNote (a lab's one sentence for the builders: what stands there, and who is at it)`, room.labNote, MAX.labNote);
      if (!Array.isArray(room.stations) || room.stations.length < 2) warn(file, `${at} is a lab: it should have 2–3 stations, named for what stands there`);
    } else if (room.labNote !== undefined) warn(file, `${at} has a labNote but no lab`);
    if (room.stations !== undefined) {
      if (!isList(room.stations) || room.stations.length < 1 || room.stations.length > 3) problem(file, `${at}: stations are 1–3 names of places in the room`);
      else {
        for (const s of room.stations) {
          words(file, `${at}: station “${s}”`, s, MAX.station);
          if (!s.startsWith('the ') || s !== s.toLowerCase()) problem(file, `${at}: a station's name is lower-case and begins “the ”: “${s}”`);
        }
        if (new Set(room.stations).size !== room.stations.length) problem(file, `${at}: a station is named twice`);
        if (room.stations[0] !== 'the demonstration table') warn(file, `${at}: its first station is not “the demonstration table” — a lesson's plain demonstration goes to the first one`);
      }
    }
    // what stands in the room to be walked up to and read, and who is in it besides the professor
    if (room.exhibits !== undefined) {
      if (!Array.isArray(room.exhibits) || room.exhibits.length > 3) problem(file, `${at}: exhibits are at most three things to walk up to and read`);
      else {
        room.exhibits.forEach((x, i) => {
          const ex = `${at}: exhibit ${i + 1}`;
          if (!x || typeof x !== 'object') return problem(file, `${ex} is not an object`);
          words(file, `${ex}: name`, x.name, MAX.exhibitName);
          if (isText(x.name) && !x.name.startsWith('the ')) problem(file, `${ex}: an exhibit's name begins “the ” (a proper name in it keeps its capital): “${x.name}”`);
          words(file, `${ex}: text`, x.text, MAX.exhibitText);
          return undefined;
        });
        const names = room.exhibits.map((x) => x?.name);
        if (new Set(names).size !== names.length) problem(file, `${at}: an exhibit is named twice`);
      }
    }
    if (room.people !== undefined) {
      if (!Array.isArray(room.people) || room.people.length > 3) problem(file, `${at}: people are at most three (assistants, a patient, a witness …)`);
      else {
        const places = Array.isArray(room.stations) ? room.stations.length : 1;
        room.people.forEach((who, i) => {
          const pe = `${at}: person ${i + 1}`;
          if (!who || typeof who !== 'object') return problem(file, `${pe} is not an object`);
          words(file, `${pe}: name`, who.name, MAX.personName);
          words(file, `${pe}: title`, who.title, MAX.personTitle);
          if (isText(who.title) && !who.title.startsWith('the ')) problem(file, `${pe}: a title begins “the ”: “${who.title}”`);
          if (typeof who.woman !== 'boolean') problem(file, `${pe}: woman is true or false`);
          if (!Number.isInteger(who.at) || who.at < 0 || who.at >= places) problem(file, `${pe}: at is the station they stand by (0…${places - 1}), not ${JSON.stringify(who.at)}`);
          if (!isList(who.lines) || who.lines.length < 2 || who.lines.length > 3) problem(file, `${pe}: lines are two or three things they say`);
          else who.lines.forEach((l, k) => words(file, `${pe}: line ${k + 1}`, l, MAX.personLine));
          return undefined;
        });
      }
    }
    if (room.lab !== undefined && !AS_THEY_WERE.has(file) && !(Array.isArray(room.people) && room.people.length)) warn(file, `${at} is a lab with nobody in it but the professor`);
    if (room.lang !== undefined && !(isText(room.lang) && /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(room.lang))) problem(file, `${at}: lang is a language code like 'es-ES' or 'ja-JP', not ${JSON.stringify(room.lang)}`);
    if (files[file].campus === 'languages' && room.lang === undefined) problem(file, `${at}: a language room says the language it speaks (lang: 'es-ES')`);
    strangers(file, at, room, 'room');
    return undefined;
  }

  function checkClass(file, c) {
    const at = `class ${isText(c.id) ? c.id : JSON.stringify(c.code ?? c.title ?? '?')}`;
    if (!isText(c.id)) return problem(file, `${at} has no id`);
    const idOk = /^[a-z]{2,6}\d{3}$/.test(c.id);
    if (!idOk) problem(file, `${at}: a class's id is its code in lower case with the space taken out (math201)`);
    const code = isText(c.code) ? /^([A-Z]{2,6}) (\d{3})$/.exec(c.code) : null;
    if (!code) problem(file, `${at}: code is letters, a space and three digits (MATH 201), not ${JSON.stringify(c.code)}`);
    else {
      if (idOk && c.code.toLowerCase().replace(' ', '') !== c.id) problem(file, `${at}: its id and its code (${c.code}) do not agree`);
      const n = +code[2];
      if (n < 100) problem(file, `${at}: a class's number begins at 100`);
      else if (c.level !== levelOfNumber(n)) problem(file, `${at}: ${c.code} is ${levelOfNumber(n)} by its number, not ${JSON.stringify(c.level)}`);
    }
    const shared = REGISTRY.get(c.id);
    if (isText(c.title) && c.title.length > MAX.title && shared?.title === c.title) {
      warn(file, `${at}: its title is ${c.title.length} letters (${MAX.title} at most) — but it is the shared registry's own, kept as the plan has it: “${c.title}”`);
      words(file, `${at}: title`, c.title);
    } else words(file, `${at}: title`, c.title, MAX.title);
    if (!isText(c.room)) problem(file, `${at} has no room`);
    if (!isList(c.needs)) problem(file, `${at}: needs is a list of class ids ([] for none)`);
    else {
      if (c.needs.includes(c.id)) problem(file, `${at} needs itself`);
      if (new Set(c.needs).size !== c.needs.length) problem(file, `${at}: needs names a class twice`);
      if (c.needs.length > 2 && !AS_THEY_WERE.has(file)) warn(file, `${at} needs ${c.needs.length} classes first (${c.needs.join(', ')}): real prerequisites only, two at most`);
    }
    words(file, `${at}: blurb`, c.blurb, MAX.blurb);
    words(file, `${at}: world`, c.world, MAX.world);
    if (!isList(c.learn) || c.learn.length < 3 || c.learn.length > 4) problem(file, `${at}: learn is three or four things you can do at the end of it`);
    else c.learn.forEach((l, i) => words(file, `${at}: learn ${i + 1}`, l, MAX.learn));
    // the four lessons the class is taught in, by title: what its writers write to
    if (c.outline !== undefined) {
      if (!isList(c.outline) || c.outline.length !== 4) problem(file, `${at}: outline is the titles of its four lessons`);
      else {
        c.outline.forEach((t, i) => words(file, `${at}: outline ${i + 1}`, t, MAX.outline));
        if (new Set(c.outline).size !== 4) problem(file, `${at}: its outline names a lesson twice`);
      }
    } else if (!AS_THEY_WERE.has(file)) warn(file, `${at} has no outline (the titles of its four lessons)`);
    if ('lessons' in c) problem(file, `${at}: how many lessons a class has is not written in the data files — it is read from what is on the shelf (lessons/manifest.js)`);
    strangers(file, at, c, 'class');
    return undefined;
  }

  function checkMajor(file, m) {
    const at = `major ${isText(m.id) ? m.id : JSON.stringify(m.name ?? '?')}`;
    if (!isText(m.id)) return problem(file, `${at} has no id`);
    if (!/^[a-z][a-z0-9]*$/.test(m.id)) problem(file, `${at}: a major's id is lower-case letters and digits`);
    words(file, `${at}: name`, m.name, MAX.majorName);
    words(file, `${at}: about`, m.about, MAX.majorAbout);
    if (!isText(m.hallId)) problem(file, `${at} has no hallId (the hall a student of it is sent to)`);
    if (m.open !== true) problem(file, `${at}: open must be true — every major is open now`);
    if (!isList(m.likes) || !m.likes.length) problem(file, `${at}: likes is 2–4 of the marks (${NINETEEN.join(', ')})`);
    else {
      const unknown = m.likes.filter((k) => !Object.hasOwn(MARKS, k));
      if (unknown.length) problem(file, `${at}: likes names ${list(unknown.map((k) => `“${k}”`))}, which ${unknown.length > 1 ? 'are' : 'is'} not among the marks (${Object.keys(MARKS).join(', ')})`);
      if (m.likes.length < 2 || m.likes.length > 4) warn(file, `${at}: likes has ${plural(m.likes.length, 'mark')} (2–4)`);
      if (new Set(m.likes).size !== m.likes.length) problem(file, `${at}: likes names a mark twice`);
    }
    const professional = m.kind === 'professional';
    if (m.kind !== undefined && !professional) problem(file, `${at}: kind is only ever 'professional' (a professional doctorate)`);
    if (!isList(m.degree)) problem(file, `${at}: degree is its classes' ids, in the order best taken`);
    else {
      const most = professional ? 16 : 13;
      if (m.degree.length < 8 || m.degree.length > most) problem(file, `${at}: its degree is ${plural(m.degree.length, 'class', 'classes')} (8–${most})`);
      if (new Set(m.degree).size !== m.degree.length) problem(file, `${at}: its degree names a class twice`);
      const own = m.degree.filter((id) => GEN_ED.includes(id));
      const genEdHome = first(classes, GEN_ED[0])?.file;
      if (own.length && file !== genEdHome) problem(file, `${at}: its degree lists general education (${own.join(', ')}) — the game adds it to every major: take it out`);
    }
    if (!isList(m.minor)) problem(file, `${at}: minor is five of its degree's classes, the heart of the subject`);
    else {
      if (m.minor.length !== 5) problem(file, `${at}: its minor is ${plural(m.minor.length, 'class', 'classes')} (5)`);
      if (new Set(m.minor).size !== m.minor.length) problem(file, `${at}: its minor names a class twice`);
      const outside = m.minor.filter((id) => !(m.degree ?? []).includes(id));
      if (outside.length) problem(file, `${at}: its minor names ${list(outside)}, not in its degree`);
    }
    if (!isList(m.careers) || m.careers.length < 3 || m.careers.length > 5) problem(file, `${at}: careers is 3–5 real job titles`);
    else m.careers.forEach((c) => words(file, `${at}: career “${c}”`, c, MAX.career));
    if (m.also !== undefined) {
      if (!isList(m.also) || !m.also.length) problem(file, `${at}: also is a list of the other peaks whose counselors list it too`);
      else for (const c of m.also) {
        if (!RING.includes(c)) problem(file, `${at}: also names “${c}”, which is no peak (${RING.join(', ')})`);
        else if (c === files[file].campus) problem(file, `${at}: also names its own peak`);
      }
    }
    strangers(file, at, m, 'major');
    return undefined;
  }

  function checkPath(file, p) {
    const at = `path ${isText(p.id) ? p.id : '?'}`;
    if (!isText(p.id) || !/^[a-z][a-z0-9-]*$/.test(p.id)) problem(file, `${at}: a path's id is lower-case letters, digits and hyphens`);
    words(file, `${at}: title`, p.title);
    if (isText(p.title) && !/^How to become /.test(p.title)) warn(file, `${at}: its title should begin “How to become …”: “${p.title}”`);
    if (!isList(p.steps) || p.steps.length < 5 || p.steps.length > 8) problem(file, `${at}: steps are 5–8 real steps`);
    else p.steps.forEach((s, i) => words(file, `${at}: step ${i + 1}`, s, MAX.pathStep));
    strangers(file, at, p, 'path');
  }

  for (const f of all) {
    for (const [id, hall] of f.halls) checkHall(f.key, id, hall);
    for (const [id, room] of f.rooms) checkRoom(f.key, id, room);
    for (const c of f.classes) checkClass(f.key, c);
    for (const m of f.majors) checkMajor(f.key, m);
    for (const p of f.paths) checkPath(f.key, p);
    if (f.paths.length > 3) warn(f.key, `${f.paths.length} road maps: one to three for a peak`);
  }

  // ---------- across the files ----------

  // an id is its own in the whole university
  const twice = (map, kind) => {
    for (const [id, at] of map) {
      if (at.length < 2) continue;
      const where = at.map((x) => x.file);
      const same = new Set(where).size === 1;
      problem(where, `${kind} ${id} is written ${same ? `${at.length} times in ${where[0]}` : `in ${list([...new Set(where)])}`}: an id is its own in the whole university`);
    }
  };
  twice(halls, 'hall');
  twice(rooms, 'room');
  twice(classes, 'class');
  twice(majors, 'major');
  twice(paths, 'path');
  for (const alias of Object.keys(U?.MAJOR_ALIASES ?? {})) if (majors.has(alias)) problem(majors.get(alias).map((x) => x.file), `major ${alias}: that id is an old name (MAJOR_ALIASES, university.js) — as a major of its own it would hide what the alias leads to`);

  // something named that is not there: a problem — unless a file of this peak is still
  // to be written, where it may yet be
  const missing = (file, text) => {
    const still = emptySiblings(file);
    if (still.length) warn(file, `${text} — it may be still to come in ${list(still)}`);
    else problem(file, text);
  };

  // a room's hall, a class's room, a major's hall
  for (const f of all) {
    for (const [id, room] of f.rooms) {
      if (!isText(room?.hall)) continue;
      const hall = first(halls, room.hall);
      if (!hall) missing(f.key, `room ${id}: its hall “${room.hall}” is not in the catalogue`);
      else if (files[hall.file].campus !== f.campus) problem(f.key, `room ${id}: its hall “${room.hall}” is on another peak (${files[hall.file].campus})`);
    }
    for (const c of f.classes) {
      if (!isText(c.room)) continue;
      const room = first(rooms, c.room);
      if (!room) missing(f.key, `class ${c.id}: its room “${c.room}” is not in the catalogue`);
      else if (files[room.file].campus !== f.campus) problem(f.key, `class ${c.id}: its room “${c.room}” is on another peak (${files[room.file].campus})`);
    }
    for (const m of f.majors) {
      if (!isText(m.hallId)) continue;
      const hall = first(halls, m.hallId);
      if (!hall) missing(f.key, `major ${m.id}: its hall “${m.hallId}” is not in the catalogue`);
      else if (files[hall.file].campus !== f.campus) warn(f.key, `major ${m.id}: its hall “${m.hallId}” is on another peak (${files[hall.file].campus})`);
    }
  }

  // a class named by a need, a degree or a minor
  // which files hold the classes of a code's letters ('acct' → business), by what is written and by the registry
  const lettersOf = (id) => /^[a-z]+/.exec(String(id))?.[0] ?? '';
  const homesOf = new Map();
  const home = (letters, key) => homesOf.set(letters, (homesOf.get(letters) ?? new Set()).add(key));
  for (const f of all) for (const c of f.classes) if (isText(c.id)) home(lettersOf(c.id), f.key);
  for (const shared of REGISTRY.values()) home(lettersOf(shared.id), shared.home);
  const unwrittenFiles = all.filter((f) => !f.classes.length).map((f) => f.key);

  const waits = new Map(); // `${file}|${home}` → Set of ids waited for
  const names = (file, what, id) => {
    if (classes.has(id)) return;
    const shared = REGISTRY.get(id);
    if (shared) {
      // its home file's own trouble, said once there (the registry, below); here it is only waited for
      const k = `${file}|${shared.home}`;
      waits.set(k, (waits.get(k) ?? new Set()).add(id));
      return;
    }
    // Neither written nor promised. It may yet be written — in the file that teaches
    // classes of its letters, if that is still empty, or (letters nobody has used)
    // in any file still empty. Once there is nowhere left for it, it is a slip.
    const homes = [...(homesOf.get(lettersOf(id)) ?? [])];
    const maybe = homes.length ? homes.filter((k) => !files[k].classes.length) : unwrittenFiles;
    if (!maybe.length) problem(file, `${what} names ${id}, which is not in the catalogue`);
    else {
      const where = homes.length ? list(maybe.map((k) => `${k}.js`)) : 'a file not written yet';
      warn(file, `${what} names ${id}, which is not in the catalogue and is not a shared class (only the registry's are sure to be in another file) — it may be still to come in ${where}`);
    }
  };
  for (const f of all) {
    for (const c of f.classes) for (const id of isList(c.needs) ? c.needs : []) names(f.key, `class ${c.id}: needs`, id);
    for (const m of f.majors) {
      for (const id of isList(m.degree) ? m.degree : []) names(f.key, `major ${m.id}: its degree`, id);
      for (const id of isList(m.minor) ? m.minor : []) if (!(m.degree ?? []).includes(id)) names(f.key, `major ${m.id}: its minor`, id);
    }
  }
  for (const id of [...new Set([...GEN_ED, ...(U?.GEN_ED?.start ?? [])])]) if (!classes.has(id)) problem('university', `GEN_ED names ${id}, which is not in the catalogue`);
  for (const id of DOCTORAL) names('university', 'DOCTORAL', id);
  for (const [k, ids] of waits) {
    const [file, homeKey] = k.split('|');
    const state = files[homeKey].error ? 'which will not load' : files[homeKey].classes.length ? 'which does not hold them yet' : 'which is still empty';
    wait(file, `names ${plural(ids.size, 'class', 'classes')} of the shared registry whose home is ${homeKey}.js, ${state}: ${[...ids].join(', ')}`);
  }

  // no class is needed by a class it needs
  {
    const state = new Map(); // id → 1 on the way down, 2 done
    const seen = new Set();
    const walk = (id, trail) => {
      if (state.get(id) === 2) return;
      if (state.get(id) === 1) {
        const ring = trail.slice(trail.indexOf(id));
        const key = [...ring].sort().join(' ');
        if (!seen.has(key)) {
          seen.add(key);
          problem(ring.map((x) => first(classes, x).file), `needs go round in a ring: ${[...ring, id].join(' → ')}`);
        }
        return;
      }
      state.set(id, 1);
      for (const n of isList(first(classes, id)?.it.needs) ? first(classes, id).it.needs : []) if (classes.has(n)) walk(n, [...trail, id]);
      state.set(id, 2);
    };
    for (const id of classes.keys()) walk(id, []);
  }

  // a room holds 4–7 classes (three is thin, seven is full); a hall has at most 4 rooms a floor
  for (const [id, at] of rooms) {
    const { file } = at[0];
    const held = [...classes.values()].filter((x) => x[0].it.room === id).length;
    if (held > 7) problem(file, `room ${id} holds ${held} classes (7 at most)`);
    else if (AS_THEY_WERE.has(file)) continue;
    else if (held === 0) missing(file, `room ${id}: no class is taught in it`);
    else if (held < 3) problem(file, `room ${id} holds ${plural(held, 'class', 'classes')} (3 at least, 4–6 the aim)`);
    else if (held === 3 || held === 7) warn(file, `room ${id} holds ${held} classes (4–6 is the aim)`);
  }
  for (const [id, at] of halls) {
    const { file } = at[0];
    const inside = [...rooms.entries()].filter(([, r]) => r[0].it?.hall === id);
    if (!inside.length) missing(file, `hall ${id} has no rooms`);
    if (inside.length > 8) problem(file, `hall ${id} has ${inside.length} rooms (8 at most: 4 a floor, two floors)`);
    for (const floor of [0, 1]) {
      const here = inside.filter(([, r]) => r[0].it.floor === floor).map(([r]) => r);
      if (here.length > 4) problem([file, ...here.map((r) => first(rooms, r).file)], `hall ${id} has ${here.length} rooms ${floor ? 'upstairs' : 'on the ground floor'} (4 at most): ${here.join(', ')}`);
    }
    // basic classes downstairs, where a hall has two floors
    if (inside.some(([, r]) => r[0].it.floor === 0) && inside.some(([, r]) => r[0].it.floor === 1)) {
      for (const [roomId, r] of inside.filter(([, x]) => x[0].it.floor === 1)) {
        const basic = [...classes.values()].map((x) => x[0]).filter((x) => x.it.room === roomId && x.it.level === 'basic' && !AS_THEY_WERE.has(x.file));
        if (basic.length) warn(r[0].file, `room ${roomId} is upstairs and teaches basic classes (${basic.map((x) => x.it.id).join(', ')}): basic classes are downstairs where a hall has two floors`);
      }
    }
  }
  // two rooms of one name on a peak, two professors of one name
  {
    const byName = new Map();
    for (const [id, at] of rooms) {
      const k = `${files[at[0].file].campus}|${at[0].it?.name}`;
      byName.set(k, [...(byName.get(k) ?? []), { id, file: at[0].file }]);
    }
    for (const [k, same] of byName) if (same.length > 1 && isText(k.split('|')[1])) warn(same.map((x) => x.file), `two rooms on one peak are called “${k.split('|')[1]}”: ${same.map((x) => x.id).join(', ')}`);
    const byTeacher = new Map();
    for (const [id, at] of rooms) if (isText(at[0].it?.teacher?.name)) byTeacher.set(at[0].it.teacher.name, [...(byTeacher.get(at[0].it.teacher.name) ?? []), { id, file: at[0].file }]);
    for (const [name, same] of byTeacher) if (same.length > 1) warn(same.map((x) => x.file), `two rooms have a ${name}: ${same.map((x) => x.id).join(', ')}`);
  }

  // every class is somebody's: in a degree, or general education, or the doctorate's
  {
    const inDegree = new Set([...majors.values()].flatMap((x) => (isList(x[0].it.degree) ? x[0].it.degree : [])));
    for (const [id, at] of classes) {
      if (inDegree.has(id) || GEN_ED.includes(id) || DOCTORAL.includes(id)) continue;
      warn(at[0].file, `class ${id} is in no degree${emptyFiles.length ? ' yet (other files are still to be written)' : ''}`);
    }
  }

  // a degree is in the order best taken: what a class needs comes before it
  for (const [id, at] of majors) {
    const { file, it: m } = at[0];
    if (!isList(m.degree)) continue;
    m.degree.forEach((cid, i) => {
      const needs = first(classes, cid)?.it.needs;
      for (const n of isList(needs) ? needs : []) {
        const j = m.degree.indexOf(n);
        if (j > i) warn(file, `major ${id}: its degree lists ${cid} before ${n}, which ${cid} needs`);
        // (only among this file's own classes: what another peak's class needs is that peak's to say,
        // and a need is a strong suggestion, not a wall)
        else if (j < 0 && !GEN_ED.includes(n) && first(classes, cid).file === file && first(classes, n)?.file === file) warn(file, `major ${id}: ${cid} needs ${n}, which its degree does not include`);
      }
    });
  }

  // the shared registry: each class in its home file, exactly as the plan has it
  for (const shared of REGISTRY.values()) {
    const home = files[shared.home];
    const at = classes.get(shared.id) ?? [];
    for (const x of at) {
      if (x.file !== shared.home) problem(x.file, `class ${shared.id} is a shared class whose home is ${shared.home}.js: name it by its id here, never write it again`);
      else if (x.it.title !== shared.title) problem(x.file, `class ${shared.id}: the shared registry has its title as “${shared.title}”, not “${x.it.title}” — other peaks' degrees are built on it`);
    }
    if (home.classes.length && !at.some((x) => x.file === shared.home)) problem(shared.home, `the shared class ${shared.id} (${shared.code} · ${shared.title}) is missing: its home is this file, and other peaks' degrees name it`);
  }

  // road maps: the ones a peak must have, once every file of the peak is written
  for (const campus of RING) {
    const mine = all.filter((f) => f.campus === campus);
    if (mine.some((f) => !written(f) || f.error)) continue;
    const here = mine.flatMap((f) => f.paths.map((p) => p.id));
    const must = MUST_PATHS[campus];
    if (must && !here.includes(must)) problem(mine.map((f) => f.key), `${campus} must have the road map “${must}” (PATHS)`);
    else if (!here.length && !mine.every((f) => AS_THEY_WERE.has(f.key))) warn(mine.map((f) => f.key), `${campus} has no road map to a licensed profession (PATHS: one to three for a peak)`);
  }

  // ---------- university.js ----------

  if (U) {
    const at = 'university';
    // the ring and the peaks
    const ring = U.RING ?? [];
    if (JSON.stringify(ring) !== JSON.stringify(RING)) problem(at, `RING is not the plan's ring (${RING.join(' → ')})`);
    const peaks = U.CAMPUSES ?? {};
    if (JSON.stringify(Object.keys(peaks)) !== JSON.stringify(ring)) problem(at, 'CAMPUSES does not hold exactly the peaks of RING, in its order');
    const shorts = new Set();
    ring.forEach((id, i) => {
      const p = peaks[id];
      if (!p) return;
      if (p.id !== id) problem(at, `CAMPUSES.${id}: its id is ${JSON.stringify(p.id)}`);
      if (p.n !== i + 1) problem(at, `CAMPUSES.${id}: n is ${p.n}, and it is number ${i + 1} round the ring`);
      const want = [ring[(i + ring.length - 1) % ring.length], ring[(i + 1) % ring.length]];
      if (JSON.stringify(p.neighbors) !== JSON.stringify(want)) problem(at, `CAMPUSES.${id}: its neighbors are ${want.join(' and ')} (the peaks before and after it in the ring)`);
      for (const k of ['name', 'plain', 'college', 'about']) words(at, `CAMPUSES.${id}: ${k}`, p[k], k === 'about' ? 160 : 60);
      if (isText(p.plain) && !p.plain.startsWith('the ')) problem(at, `CAMPUSES.${id}: plain begins “the ” (lower-case): “${p.plain}”`);
      const a = p.advisor;
      if (!a || !isText(a.name) || !isText(a.short) || typeof a.woman !== 'boolean') problem(at, `CAMPUSES.${id}: advisor is { name, short, woman }`);
      else {
        if (a.name !== `Counselor ${a.short}`) problem(at, `CAMPUSES.${id}: its advisor's name is “Counselor ${a.short}”, not “${a.name}”`);
        if (shorts.has(a.short)) problem(at, `two peaks have a Counselor ${a.short}`);
        shorts.add(a.short);
      }
    });
    for (const [key, campus] of Object.entries(FILES)) if (!ring.includes(campus)) problem(at, `no peak ${campus} for the data file ${key}`);
    // the marks, and the questions that reach them
    const marks = Object.keys(MARKS);
    if ([...marks].sort().join(' ') !== [...NINETEEN].sort().join(' ')) problem(at, `MARKS is not the nineteen marks (${NINETEEN.join(', ')})`);
    for (const k of marks) words(at, `MARKS.${k}`, MARKS[k], 60);
    const picking = U.PICKING ?? [];
    if (picking.length !== 4) problem(at, `PICKING has ${plural(picking.length, 'question')} (4)`);
    const reached = new Set();
    picking.forEach((q, i) => {
      words(at, `PICKING question ${i + 1}`, q.ask, 118);
      if (!Array.isArray(q.replies) || q.replies.length < 4 || q.replies.length > 5) return problem(at, `PICKING question ${i + 1} has four or five replies`);
      q.replies.forEach((r, j) => {
        words(at, `PICKING question ${i + 1}, reply ${j + 1}`, r.say, MAX.reply);
        if (!isList(r.marks) || !r.marks.length) return problem(at, `PICKING question ${i + 1}, reply ${j + 1} adds to no mark`);
        for (const k of r.marks) {
          if (!Object.hasOwn(MARKS, k)) problem(at, `PICKING question ${i + 1}, reply ${j + 1} names “${k}”, which is not among MARKS`);
          reached.add(k);
        }
        return undefined;
      });
      return undefined;
    });
    const unreached = marks.filter((k) => !reached.has(k));
    if (unreached.length) problem(at, `no reply in PICKING reaches ${list(unreached.map((k) => `“${k}”`))}`);
    if (!emptyFiles.length) {
      const liked = new Set([...majors.values()].flatMap((x) => (isList(x[0].it.likes) ? x[0].it.likes : [])));
      const unliked = marks.filter((k) => !liked.has(k));
      if (unliked.length) warn(at, `no major likes ${list(unliked.map((k) => `“${k}”`))}: a reply that adds to ${unliked.length > 1 ? 'them' : 'it'} leads nowhere`);
    }
    // general education, the doctorate, old names
    const ge = U.GEN_ED ?? {};
    for (const k of ['name', 'short', 'about', 'where']) words(at, `GEN_ED.${k}`, ge[k]);
    if (!isList(ge.classes) || !ge.classes.length || !isList(ge.start) || !ge.start.length) problem(at, 'GEN_ED.classes and GEN_ED.start are lists of class ids');
    const d = U.DOCTORAL ?? {};
    if (!isList(d.classes) || !d.classes.length) problem(at, 'DOCTORAL.classes is the list of the doctorate’s own classes');
    words(at, 'DOCTORAL.college', d.college);
    if (typeof d.title !== 'function' || !isText(d.title('Biology')) || !d.title('Biology').includes('Biology')) problem(at, 'DOCTORAL.title(majorName) gives the degree’s name, with the field in it');
    for (const [old, now] of Object.entries(U.MAJOR_ALIASES ?? {})) {
      if (!isText(now)) problem(at, `MAJOR_ALIASES.${old} must be a major's id`);
      else if (!majors.has(now) && !emptyFiles.length) problem(at, `MAJOR_ALIASES.${old} leads to “${now}”, which is no major`);
    }
    // finding work
    const hunt = U.JOB_HUNT ?? {};
    for (const kind of ['internship', 'job']) {
      const h = hunt[kind] ?? {};
      if (!isList(h.steps) || h.steps.length < 5 || h.steps.length > 6) problem(at, `JOB_HUNT.${kind}.steps are 5–6 steps`);
      else h.steps.forEach((s, i) => words(at, `JOB_HUNT.${kind} step ${i + 1}`, s, MAX.jobStep));
      if (!isList(h.deeds) || h.deeds.length < 3 || h.deeds.length > 4) problem(at, `JOB_HUNT.${kind}.deeds are 3–4 things for a to-do list`);
      else h.deeds.forEach((s, i) => words(at, `JOB_HUNT.${kind} deed ${i + 1}`, s, MAX.jobDeed));
    }
    if (!Array.isArray(hunt.links) || !hunt.links.length) problem(at, 'JOB_HUNT.links are the real places to look');
    else for (const l of hunt.links) {
      words(at, `JOB_HUNT link “${l?.name}”: name`, l?.name);
      words(at, `JOB_HUNT link “${l?.name}”: what`, l?.what, 160);
      if (!isText(l?.url) || !/^https:\/\/\S+$/.test(l.url)) problem(at, `JOB_HUNT link “${l?.name}”: its url must be https`);
    }
  }

  // ---------- the joining (catalogue.js itself): only when the whole is asked for ----------

  let joined = null;
  if (everything) {
    const at = 'catalogue.js';
    try {
      joined = await import(new URL('catalogue.js', school).href);
    } catch (e) {
      problem(at, `catalogue.js will not load: ${String(e?.message ?? e).split('\n')[0]}`);
    }
    if (joined) {
      const C = joined;
      const total = (pick) => all.reduce((n, f) => n + pick(f).length, 0);
      const counts = [
        ['HALLS', Object.keys(C.HALLS).length, halls.size],
        ['ROOMS', Object.keys(C.ROOMS).length, rooms.size],
        ['CLASSES', C.CLASSES.length, total((f) => f.classes)],
        ['MAJORS', C.MAJORS.length, total((f) => f.majors)],
        ['PATHS', C.PATHS.length, total((f) => f.paths)],
      ];
      for (const [name, got, want] of counts) if (got !== want) problem(at, `${name} holds ${got}, and the data files hold ${want}: is every file joined?`);
      for (const c of C.CLASSES) {
        if (c.campus !== files[first(classes, c.id)?.file]?.campus) problem(at, `class ${c.id} has not been given its file's campus`);
        if (typeof c.lessons !== 'number' || c.lessons !== C.lessonCount(c.id)) problem(at, `class ${c.id}: lessons should be the manifest's number`);
        if (C.classById(c.id)?.id !== c.id) problem(at, `classById does not find ${c.id}`);
      }
      for (const m of C.MAJORS) {
        if (!isText(m.campus) || !isText(m.hall)) problem(at, `major ${m.id} has not been given its campus and its hall's name`);
        if (C.majorById(m.id)?.id !== m.id) problem(at, `majorById does not find ${m.id}`);
      }
      for (const [id, h] of Object.entries(C.HALLS)) if (!isText(h.campus) || !isText(h.where)) problem(at, `hall ${id} has not been given its campus and a way to it`);
      for (const [id, r] of Object.entries(C.ROOMS)) if (!isText(r.campus)) problem(at, `room ${id} has not been given its campus`);
      // Nothing may throw, whatever a save names: a major that is gone or not written
      // yet, a class nobody teaches, nothing at all. Each helper answers a stranger
      // quietly — null, an empty list, or its plain default.
      try {
        const emptyList = (v) => Array.isArray(v) && v.length === 0;
        const genEd = JSON.stringify(C.GEN_ED.classes);
        for (const stranger of ['nope', '', null, undefined, 42, 'constructor', '__proto__', 'toString']) {
          const answers = {
            majorById: C.majorById(stranger) === null,
            classById: C.classById(stranger) === null,
            pathById: C.pathById(stranger) === null,
            isGenEd: C.isGenEd(stranger) === false,
            degreeOf: emptyList(C.degreeOf(stranger)),
            programOf: JSON.stringify(C.programOf(stranger)) === genEd,
            minorOf: emptyList(C.minorOf(stranger)),
            careersOf: emptyList(C.careersOf(stranger)),
            doctorateOf: JSON.stringify(C.doctorateOf(stranger)) === JSON.stringify(C.DOCTORAL.classes),
            majorsOfClass: emptyList(C.majorsOfClass(stranger)),
            hallOfClass: C.hallOfClass(stranger) === null,
            classesOfHall: emptyList(C.classesOfHall(stranger)),
            roomsOfHall: emptyList(C.roomsOfHall(stranger)),
            firstClassFor: C.firstClassFor({ major: stranger }) === C.GEN_ED.start[0],
            hallFor: C.hallFor({ major: stranger }) === C.hallFor(),
            campusOfHall: C.campusOfHall(stranger) === null,
            campusOfRoom: C.campusOfRoom(stranger) === null,
            campusOfClass: C.campusOfClass(stranger) === null,
            campusOfMajor: C.campusOfMajor(stranger) === null,
            hallsOfCampus: emptyList(C.hallsOfCampus(stranger)),
            roomsOfCampus: emptyList(C.roomsOfCampus(stranger)),
            classesOfCampus: emptyList(C.classesOfCampus(stranger)),
            majorsOfCampus: emptyList(C.majorsOfCampus(stranger)),
            pathsOfCampus: emptyList(C.pathsOfCampus(stranger)),
            labOf: C.labOf(stranger) === null,
            stationsOf: JSON.stringify(C.stationsOf(stranger)) === JSON.stringify(['the demonstration table']),
            langOf: C.langOf(stranger) === null,
            lessonCount: C.lessonCount(stranger) === 0,
          };
          const wrong = Object.keys(answers).filter((k) => !answers[k]);
          if (wrong.length) problem(at, `${list(wrong)} ${wrong.length > 1 ? 'do' : 'does'} not answer a stranger (${JSON.stringify(stranger) ?? 'undefined'}) quietly`);
        }
        if (C.codeRange(['nope', null]) !== '' || C.codeRange([]) !== '') problem(at, 'codeRange does not leave out what is not in the catalogue');
        if (C.firstClassFor() !== C.GEN_ED.start[0] || C.firstClassFor({}) !== C.GEN_ED.start[0]) problem(at, 'a student with no major does not begin at general education’s first class');
        // an old name leads to the major it became — or, until that one is written, to nothing, quietly
        for (const [old, now] of Object.entries(C.MAJOR_ALIASES)) {
          const m = C.majorById(old);
          if (majors.has(now) ? m?.id !== now : m !== null) problem(at, `majorById does not follow the old name ${old} to ${now}`);
          if (!Array.isArray(C.degreeOf(old)) || !isText(C.firstClassFor({ major: old })) || !isText(C.hallFor({ major: old }))) problem(at, `the old name ${old} is not answered quietly`);
        }
        for (const campus of RING) {
          const own = C.majorsOfCampus(campus, { cross: false });
          const withOthers = C.majorsOfCampus(campus);
          if (own.some((m) => m.campus !== campus) || withOthers.length < own.length) problem(at, `majorsOfCampus(${campus}) is not its own majors, then the cross-listed`);
        }
        if (C.hallFor() !== C.hallOfClass(C.GEN_ED.start[0])) problem(at, 'a student with no major is not sent to general education’s hall');
      } catch (e) {
        problem(at, `a helper threw: ${String(e?.stack ?? e).split('\n').slice(0, 2).join(' ')}`);
      }
    }
  }

  // ---------- what to print ----------

  const lines = [];
  const pad = Math.max(...Object.keys(FILES).map((k) => k.length)) + 2;
  for (const f of all) {
    if (!asked(f.key)) continue;
    const what = f.error
      ? 'WILL NOT LOAD'
      : !written(f) && !f.paths.length
        ? '(empty)'
        : `${plural(f.halls.length, 'hall')}, ${plural(f.rooms.length, 'room')}, ${plural(f.classes.length, 'class', 'classes')}, ${plural(f.majors.length, 'major')}${f.paths.length ? `, ${plural(f.paths.length, 'path')}` : ''}`;
    lines.push(`${f.key.padEnd(pad)}${what}`);
  }
  if (everything) {
    const onShelf = joined ? joined.CLASSES.filter((c) => c.lessons > 0).length : null;
    const sharedWritten = [...REGISTRY.values()].filter((s) => (classes.get(s.id) ?? []).some((x) => x.file === s.home)).length;
    lines.push(`${'the university'.padEnd(pad)}${plural(halls.size, 'hall')}, ${plural(rooms.size, 'room')}, ${plural(classes.size, 'class', 'classes')}, ${plural(majors.size, 'major')}, ${plural(paths.size, 'path')}`);
    lines.push(`${''.padEnd(pad)}${sharedWritten} of ${REGISTRY.size} shared classes written${onShelf === null ? '' : ` · ${onShelf} of ${classes.size} classes have their lessons on the shelf`}${emptyFiles.length ? ` · ${plural(emptyFiles.length, 'file')} still empty` : ''}`);
  }
  if (U && asked('university')) {
    const replies = (U.PICKING ?? []).reduce((n, q) => n + (q.replies?.length ?? 0), 0);
    lines.unshift(`${'university'.padEnd(pad)}${plural(Object.keys(U.CAMPUSES ?? {}).length, 'peak')}, ${plural(Object.keys(MARKS).length, 'mark')}, ${plural((U.PICKING ?? []).length, 'question')} (${plural(replies, 'reply', 'replies')}), ${plural((U.JOB_HUNT?.links ?? []).length, 'link')}`);
  }
  const mine = (items) => items.filter((x) => (everything ? true : x.files.some((f) => wanted.includes(f))));
  return { problems: mine(problems), warnings: mine(warnings), waiting: mine(waiting), lines, ok: mine(problems).length === 0 };
}

async function main() {
  const args = process.argv.slice(2);
  let school;
  const at = args.indexOf('--school');
  if (at >= 0) {
    const dir = args[at + 1];
    if (!dir) {
      console.log('--school needs a folder (a copy of src/school)');
      process.exitCode = 1;
      return;
    }
    school = pathToFileURL(dir.endsWith('/') ? dir : `${dir}/`);
    args.splice(at, 2);
  }
  const known = [...Object.keys(FILES), 'university'];
  const unknown = args.filter((a) => !known.includes(a));
  if (unknown.length) {
    console.log(`No such data file: ${unknown.join(', ')}.\nThe files are ${known.join(', ')}.`);
    process.exitCode = 1;
    return;
  }
  const { problems, warnings, waiting, lines } = await checkCatalogue(args, school ? { school } : {});
  for (const l of lines) console.log(l);
  const say = (title, items) => {
    if (!items.length) return;
    console.log(`\n${title}:`);
    for (const x of items) console.log(` - [${x.files.join(', ')}] ${x.text}`);
  };
  say('waiting on files still to be written (nothing to mend here)', waiting);
  say(plural(warnings.length, 'warning'), warnings);
  say(plural(problems.length, 'problem'), problems);
  if (problems.length) process.exitCode = 1;
  else {
    const aside = [warnings.length ? plural(warnings.length, 'warning') : '', waiting.length ? `${waiting.length} waiting` : ''].filter(Boolean).join(', ');
    console.log(`\nall good${aside ? ` (${aside})` : ''}`);
  }
}

// run as a script (not when imported by another)
const asScript = (() => {
  try {
    return !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();
if (asScript) await main();
