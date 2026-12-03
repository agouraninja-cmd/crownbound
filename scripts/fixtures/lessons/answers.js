// What the judge of a typed answer is proved on — src/school/answercheck.js,
// by which the classroom marks a problem (`solve`) and a translation
// (`translate`), and by which the lessons' checker proves every lesson's own
// answers. Run with the rest of the checker's fixtures:
//   node scripts/lessons-check.mjs --fixtures
//
// Each row: what he types, and whether it is right. Change the judge and these
// say what changed for the student; add a rule to it and add its rows here.

// ---------- problems: rightAnswer(typed, solve) ----------

const LOAN = { answer: 1000, unit: 'dollars', accept: ['$1,000', '1000.00'] };
const SEVEN = { answer: 7, unit: 'dollars', accept: ['siete'] };
const PI = { answer: 3.14 };
const BURETTE = { answer: 12.4, tolerance: 0.2, unit: 'mL' };
const EXACT = { answer: 2500, tolerance: 0 };
const BELOW = { answer: -4.5 };
const NOUGHT = { answer: 0, accept: ['zero'] };
const RATE = { answer: 6, unit: '%' };
const SPEED = { answer: 3, unit: 'm/s' };
const SHARE = { answer: 0.75, accept: ['3/4'] };
const HALF = { answer: 0.5, accept: ['50'] }; // "50%" typed for a half
const DOS = { answer: 'dos', accept: ['2'] };
const BITS = { answer: '0101' };
const LAW = { answer: 'F = ma', accept: ['f=m*a'] };

export const SOLVED = [
  // a number: case, spaces, commas, $ and % do not count, and its unit may be typed after it
  ['1000', LOAN, true],
  ['$1,000', LOAN, true],
  ['1,000.00 dollars', LOAN, true],
  ['1000 dollar', LOAN, true],
  ['1e3', LOAN, true],
  // with no tolerance given: within half a percent …
  ['1004', LOAN, true],
  ['1006', LOAN, false],
  ['3.14', PI, true],
  ['3.15', PI, true],
  ['3.1557', PI, true], // the very edge
  ['3.2', PI, false],
  ['3.1', PI, false],
  // … but a whole number under 1000 must be exactly it
  ['7', SEVEN, true],
  ['7.0', SEVEN, true],
  ['$7', SEVEN, true],
  ['7 dollars', SEVEN, true],
  ['7.03', SEVEN, false],
  ['8', SEVEN, false],
  ['14/2', SEVEN, true], // a simple fraction is a number
  ['7/0', SEVEN, false],
  [' Siete ', SEVEN, true], // another spelling
  // a tolerance of its own
  ['12.4 mL', BURETTE, true],
  ['12.6ml', BURETTE, true],
  ['12.2 mLs', BURETTE, true],
  ['12.61', BURETTE, false],
  ['2,500', EXACT, true],
  ['2501', EXACT, false],
  // below nought, and nought itself
  ['-4.5', BELOW, true],
  ['−4.5', BELOW, true], // a typeset minus
  ['4.5', BELOW, false],
  ['0', NOUGHT, true],
  ['0.0', NOUGHT, true],
  ['Zero', NOUGHT, true],
  ['1', NOUGHT, false],
  // units
  ['6%', RATE, true],
  ['6 percent', RATE, false],
  ['3 m/s', SPEED, true],
  ['3', SPEED, true],
  // a number among the other spellings counts as a number
  ['3/4', SHARE, true],
  // a mixed number is the one number it is — never 11/2 for "1 1/2"
  ['1 1/2', { answer: 1.5, unit: 'cups' }, true],
  ['1-1/2 cups', { answer: 1.5, unit: 'cups' }, true],
  ['1½', { answer: 1.5, unit: 'cups' }, true],
  ['-2 3/4', { answer: -2.75 }, true],
  ['1 1/2', { answer: 5.5 }, false],
  ['.75', SHARE, true],
  ['6/8', SHARE, true],
  ['0.7', SHARE, false],
  ['50%', HALF, true],
  ['50.0', HALF, true],
  ['5', HALF, false],
  // what is never right
  ['', LOAN, false],
  ['   ', LOAN, false],
  ['0', LOAN, false],
  ['2000', LOAN, false],
  ['a thousand', LOAN, false],
  // a word for an answer: right letter for letter, and no other way
  ['DOS', DOS, true],
  ['d o s', DOS, true],
  ['2', DOS, true],
  ['2.0', DOS, false],
  ['tres', DOS, false],
  ['0', DOS, false],
  ['0101', BITS, true],
  ['101', BITS, false],
  ['5', BITS, false],
  ['F=MA', LAW, true],
  ['f = m * a', LAW, true],
  ['ma', LAW, false],
];

// ---------- translations: rightTranslation(typed, translate) ----------

const NOCHES = { accept: ['buenas noches'] };
const COMO = { accept: ['¿Cómo estás?'] };
const COMO_STRICT = { accept: ['¿Cómo estás?'], lenient: false };
const STRASSE = { accept: ['die Straße'] };
const OHAYO = { accept: ['おはよう', 'ohayō', 'ohayou'] };
const KONNICHIWA = { accept: ['こんにちは', "kon'nichiwa"] };
const GAKKO = { accept: ['がっこう', 'gakkō'] };
const NIHAO = { accept: ['你好', 'nǐ hǎo'] };
const NAMASTE = { accept: ['नमस्ते', 'namaste'] };
const MARHABA = { accept: ['مرحبا', 'marhaba'] };
const ANNYEONG = { accept: ['안녕하세요', 'annyeonghaseyo'] };
const PRIVET = { accept: ['привет', 'privet'] };

export const TRANSLATED = [
  // case, sentence marks and doubled spaces do not count
  ['Buenas noches.', NOCHES, true],
  ['  buenas   noches  ', NOCHES, true],
  ['¡Buenas noches!', NOCHES, true],
  ['buenos noches', NOCHES, false],
  ['', NOCHES, false],
  ['?!', NOCHES, false],
  // lenient (as it is unless told otherwise): accents do not count either
  ['como estas', COMO, true],
  ['COMO ESTAS?', COMO, true],
  ['cómo está', COMO, false],
  ['como estas', COMO_STRICT, false],
  ['cómo estás', COMO_STRICT, true],
  ['el nino', { accept: ['el niño'] }, true],
  ['je parle francais', { accept: ['Je parle français.'] }, true],
  ['sao paulo', { accept: ['São Paulo'] }, true],
  ['l’ecole', { accept: ["l'école"] }, true], // one apostrophe, however it was typed
  ['das madchen', { accept: ['das Mädchen'] }, true],
  // … nor the letters a keyboard may lack
  ['die strasse', STRASSE, true],
  ['DIE STRASSE', STRASSE, true],
  ['die strasse', { ...STRASSE, lenient: false }, false],
  ['ma soeur', { accept: ['ma sœur'] }, true],
  ['еще', { accept: ['ещё', 'eshchyo'] }, true],
  ['мои', { accept: ['мой', 'moy'] }, false], // й is a letter of its own
  // another script, and its romanization: there spaces, hyphens and apostrophes do not count
  ['おはよう。', OHAYO, true],
  ['Ohayo', OHAYO, true],
  ['ohayou!', OHAYO, true],
  ['o-ha-yo', OHAYO, true],
  ['こんばんは', OHAYO, false],
  ['konnichiwa', KONNICHIWA, true],
  ['kon nichi wa', KONNICHIWA, true],
  ['gakko', GAKKO, true],
  ['かっこう', GAKKO, false], // a kana's marks are not accents: taken off, it is another word
  ['你好！', NIHAO, true],
  ['ni hao', NIHAO, true],
  ['NiHao', NIHAO, true],
  ['ni3 hao3', NIHAO, false], // (tone numbers want an `accept` of their own)
  ['नमस्ते।', NAMASTE, true],
  ['Namaste!', NAMASTE, true],
  ['नमसत', NAMASTE, false],
  ['مَرْحَبًا', MARHABA, true], // written with its vowel points
  ['مرحبا؟', MARHABA, true],
  ['marhaban', MARHABA, false],
  ['안녕 하세요', ANNYEONG, true],
  ['annyeong haseyo', ANNYEONG, true],
  ['Привет!', PRIVET, true],
  ['\u200Fمرحبا', MARHABA, true], // a right-to-left mark a phone's keyboard put in, unseen
  ['Privet', PRIVET, true],
];
