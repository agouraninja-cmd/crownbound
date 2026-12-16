// The Character page, the crown's word and How to Play, proved in plain node (a dev tool, not the game):
//   node scripts/bench/character.node.mjs
// (The Four Masters' bench, moved onto The Five Virtues, 2026-12-14: five virtues, five kinds of art, five
// masters; sorcery the wizard's; a spell from a bare hand at any rank; the dragic's arts weighed against
// all his XP; the meric's outfit the best and his health the most.)
// src/ui/character.js is drawn for every kind of man the design names — a Peasant; a Squire and a King
// with no mentor; Sir Warin's, Dame Idonea's, Master Gervase's (shown the stone, and not), Lady Basilia's
// and Elder Oswin's squire at several levels, ties among them; a spell known with a spellcaster in hand and
// with none (a Squire's bare hand too); a device waiting at the bench; all six keys full; a stale key — and
// on every page:
//   · the hooks are there and do what they say: [data-key-slot="k"] with data-art, [data-clear="k"]
//     empties key k, [data-put="<art>:<k>"] puts an art on key k (one already on another key changes
//     places with what was there); a click changes nothing but the keys; the page draws itself again on
//     'training' and on 'title', and only while it is open;
//   · a key set from the keyboard keeps his place: the focus goes back to the button he pressed, drawn
//     afresh — or, disabled now, to the next one on from it; a click of the mouse hands no button the
//     focus; the page shut lets its button go;
//   · his title is his strongest virtue's (a tie keeps the one he holds), and he is "squire of <his
//     mentor>" since the day he chose — none of it before he has a mentor;
//   · the FIVE virtues are there, each with the kind of art it grows, and under them ALL the XP he has
//     ever earned (state.js totalXp, reckoned afresh here) with the arts that weigh a mind against it;
//   · his health is his title's: a Meric's is the most (CONFIG.paths.health), and the page says so;
//   · every art of the five paths is there — six cuts, twelve spells, six devices, eleven arts of dark
//     magic, six of healing and growing — each kind under its own master, in its state as the design words
//     it, each by ITS OWN virtue; a spell's strike is told through the spellcaster in his hand, or from a
//     bare hand at ANY rank at CONFIG.paths.hands' share of its power and of its wait;
//   · every number on it is the one config.js / paths.js / the save gives — recomputed here from the rule
//     as the design states it, and then again with config.js's and paths.js's numbers re-tuned (a number
//     typed by hand would not follow them);
//   · nothing reads CONFIG.knight, CONFIG.paths.handsFrom / handsPower or a v5 name that is gone (the
//     save's `path` among them), and nothing says "sorcerer", "four masters" or the old rule of the hand;
//   · Master Gervase's workshop is never named to a man he has not shown the stone;
//   · Plain Speech: modern American English, no old speech, nothing out of period, no year or country,
//     no hole ({…}, undefined, NaN).
// panels.js crownText() (the crown waits with his mentor, at the mentor's place; a King with none chooses
// one of the five first) and rules.js's How to Play (the Five Virtues and their colors, the ranks, the
// Five Masters, the bare hand, the weighing of minds, the meric's outfit and health, the Ascension and the
// keys) are held to the same.
// Exits 1 on any fault. Run it after touching src/ui/character.js, rules.js or panels.js crownText — or
// CONFIG.paths / CONFIG.minds / CONFIG.masters / CONFIG.ranks, or an art's row in src/state/paths.js.
import { readFileSync } from 'node:fs';
import './ascent-dom.mjs';

const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterWho } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const T = await import('../../src/ascent/mentorTalk.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks += 1;
  if (!ok) faults.push(what);
  return ok;
};
const section = (name) => console.log(`· ${name}`);

// Every read of CONFIG.knight (v5's one knight, gone from config.js: a read finds nothing) is written down
// with the line that read it — watched from before the pages' modules load, so that a read as they load is
// caught too.
const MINE = /\/src\/ui\/(?:character|rules|panels)\.js:\d+/;
const knightReads = [];
{
  const knight = CONFIG.knight;
  Object.defineProperty(CONFIG, 'knight', {
    configurable: true,
    enumerable: knight !== undefined, // (gone, it is not listed among CONFIG's keys for the watching)
    get() {
      knightReads.push(new Error().stack.split('\n')[2] ?? '');
      return knight;
    },
  });
}
const { renderCharacter, disposeCharacter, setCharacterView } = await import('../../src/ui/character.js');
const { rulesHtml, keysHtml } = await import('../../src/ui/rules.js');
const { crownText } = await import('../../src/ui/panels.js');

const { PATHS, PATH_ORDER, ARTS, FOCI, FOCUS_ORDER, artById } = P;
const STAT_NAMES = S.STAT_NAMES;
const KEYS = ['ath', 'int', 'wis', 'inf', 'mnd']; // the five virtues, as the save keeps them
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const an = (name) => `${/^[AEIOU]/i.test(name) ? 'an' : 'a'} ${name}`;
const pct = (k) => `${Math.round(k * 100)}%`;
const trim = (n) => String(Number(n.toFixed(2)));
const listOf = (names, and = 'and') => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${and} ${names.at(-1)}`);
const thousands = (n) => Math.round(n).toLocaleString('en-US'); // a count as the game writes one: "12,345"
// a number read back out of a text: its thousands' commas taken out first ("12,345" is one number, not two)
const numbersIn = (text) => text.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').match(/\d+(?:\.\d+)?/g) ?? [];

// ---------- The Five Virtues, as the design states them (the owner, 2026-12-14) ----------
// five paths, each grown from one virtue and taught by one master; how many arts each holds; and the words
// the pages use for each kind (the same on the Character page and in How to Play)
const DESIGN = {
  sword: { virtue: 'ath', master: 'warin', arts: 6, kind: 'cuts', one: 'cut', counted: 'cuts', teaches: 'swordplay' },
  wizard: { virtue: 'wis', master: 'idonea', arts: 12, kind: 'spells', one: 'spell', counted: 'spells', teaches: 'spells' },
  artificer: { virtue: 'int', master: 'gervase', arts: 6, kind: 'devices', one: 'device', counted: 'devices', teaches: 'devices' },
  dragic: { virtue: 'inf', master: 'basilia', arts: 11, kind: 'dark magic', one: 'dark art', counted: 'arts of dark magic', teaches: 'dark magic' },
  meric: { virtue: 'mnd', master: 'oswin', arts: 6, kind: 'healing and growing', one: 'meric’s art', counted: 'arts of healing and growing', teaches: 'healing and growing' },
};
// what is gone, and must be said nowhere: the sorcerer, four of anything that is five now, and the old rule
// of the hand (bare hands from Knight, for the lesser spells only)
const STALE = /sorcerer|\bfour (?:masters|kinds|paths|virtues)\b|\ball four\b|\blesser spells\b|\bgreater spells\b|spells? can also be cast bare-handed|Not without a spellcaster|From the rank of/i;

// ---------- the rules, stated afresh from the design's words (DESIGN §1), not borrowed from the page ----------
const VIRTUE = (path) => PATHS[path].virtue;
const numbered = (path) => ARTS.filter((a) => a.path === path && typeof a.slot === 'number').sort((a, b) => a.slot - b.slot);
const STEP = { Peasant: 0, Squire: 1, Knight: 2, Lord: 3, King: 4 };
const TIER = { Squire: 0, Knight: 1, Lord: 2, King: 2 }; // (a King wears a Lord's outfit, under his crown)
const TIERS = ['Squire', 'Knight', 'Lord'];
// rule 3: every art strikes with its own virtue
const power = (level) => 1 + Math.max(0, level - 1) * CONFIG.paths.powerPerLevel;
// The Five Virtues: ALL the XP he has ever earned — what the levels he holds cost (level L took xpPerLevel ×
// (1 + 2 + … + (L − 1))) and what he has toward the next of each, the five virtues together. It is what the
// dragic's arts weigh a creature's mind against.
const wholeXp = (stats) => KEYS.reduce((sum, k) => sum + (CONFIG.xpPerLevel * stats[k].level * (stats[k].level - 1)) / 2 + stats[k].xp, 0);
// …his health is his title's: a man's own (CONFIG.player.maxHp) times the title's share — the meric's alone is more
const healthOf = (title) => CONFIG.player.maxHp * ((title && CONFIG.paths.health[title]) || 1);
// …the arts that weigh a mind (a piece of theirs has `under`), and the arts that last until their own key ends them
const UNDER = (a) => a.does.find((d) => typeof d.under === 'number')?.under;
const mindArts = () => ARTS.filter((a) => UNDER(a) !== undefined);
const lasting = (path) => numbered(path).filter((a) => a.cast.again);
// …and the levels a kind's arts come at, told by its ends (the kinds do not share one set of levels)
function levelSpan() {
  const firsts = [...new Set(PATH_ORDER.map((id) => numbered(id)[0].level))];
  const lasts = [...new Set(PATH_ORDER.map((id) => numbered(id).at(-1).level))];
  return firsts.length === 1 && lasts.length === 1 ? `a kind’s first art at level ${firsts[0]}, its last at level ${lasts[0]}` : `the first of them at level ${Math.min(...firsts)}, the last at level ${Math.max(...lasts)}`;
}
// rule 4: his title is the path of his strongest virtue; a tie keeps the title held; chosen anew, his
// mentor's own path among the strongest, then the most XP toward the next level, then the paths' order
function expectedTitle(stats, held, mentor) {
  const levelOf = (id) => stats[VIRTUE(id)].level;
  const top = Math.max(...PATH_ORDER.map(levelOf));
  const leaders = PATH_ORDER.filter((id) => levelOf(id) === top);
  if (held && leaders.includes(held)) return held;
  const own = CONFIG.masters[mentor]?.path;
  if (own && leaders.includes(own)) return own;
  const toward = (id) => stats[VIRTUE(id)].xp / (CONFIG.xpPerLevel * stats[VIRTUE(id)].level);
  return [...leaders].sort((a, b) => toward(b) - toward(a) || PATH_ORDER.indexOf(a) - PATH_ORDER.indexOf(b))[0];
}

// ---------- a save, stored and loaded as the game loads one ----------
S.loadState();
const blank = JSON.parse(S.exportSave({ vow: true }));
const statsOf = (lv, xp = []) => Object.fromEntries(KEYS.map((k, i) => [k, { level: lv[i], xp: xp[i] ?? 0 }]));
const rankOf = (lv) => CONFIG.ranks.reduce((at, r) => (lv.reduce((a, b) => a + b, 0) >= r.totalLevels ? r.title : at), CONFIG.ranks[0].title);
const DAY = '2026-12-01';
const SINCE = '2026-12-01T10:00:00.000Z';
// his training as a save holds it: the arts he knows (each on a day), and on the keys the first six of them
function trained(mentor, title, learned = [], more = {}) {
  const keys = [...learned.slice(0, 6), ...Array(Math.max(0, 6 - learned.length)).fill(null)];
  return { mentor, since: SINCE, title, learned: Object.fromEntries(learned.map((id) => [id, DAY])), keys, ...more };
}

// Every read of the save's `path` (v5's, gone: migrate turns it into the training) is written down too.
const pathReads = [];
function watchPath() {
  Object.defineProperty(S.getState(), 'path', {
    configurable: true,
    enumerable: false,
    get() {
      pathReads.push(new Error().stack.split('\n')[2] ?? '');
      return undefined;
    },
  });
}
function seed(lv, fields = {}, xp = []) {
  const save = { ...structuredClone(blank), rank: rankOf(lv), stats: statsOf(lv, xp), history: [], ...fields };
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  const { messages } = S.loadState();
  want(!messages.some((m) => /could not be read/.test(m.text)), `a save was thrown away as unreadable (${JSON.stringify(fields).slice(0, 120)})`);
  watchPath();
}

// ---------- the page, drawn into a stand-in for its element ----------
// What is set as its markup is kept (and how many times), and the click listener the page puts on it is
// kept, to be called as a click would call it.
function pageElement() {
  const el = { html: '', paints: 0, clicks: [] };
  Object.defineProperty(el, 'innerHTML', {
    set(v) {
      el.html = String(v);
      el.paints += 1;
    },
    get() {
      return el.html;
    },
  });
  el.querySelector = () => null;
  el.addEventListener = (type, fn) => type === 'click' && el.clicks.push(fn);
  return el;
}
const camelOf = (attr) => String(attr).replace(/^data-/, '').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
// a click on the element that carries `attr="value"`, as the browser hands it to the listener: the
// target's closest() finds that element for its own attribute and nothing else
function click(el, attr, value) {
  const hit = { dataset: { [camelOf(attr)]: String(value) } };
  const target = { closest: (sel) => (attr && sel === `[${attr}]` ? hit : null) };
  for (const fn of el.clicks) fn({ target });
}

// ---------- reading a page ----------
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&([a-z]+);/g, (m, n) => ENTITIES[n] ?? m);
// what a player reads: each run of text between tags, and the words a button shows when a pointer rests on it
function readable(html) {
  const tips = [...html.matchAll(/\b(?:title|aria-label)="([^"]*)"/g)].map((m) => decode(m[1]));
  const runs = decode(html.replace(/<[^>]+>/g, '\n'))
    .split(/\n+/)
    .map((t) => t.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  return [...runs, ...tips];
}
const flat = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// the markup of the element that opens with `open` (a regex source), to its own closing tag
function block(html, open) {
  const m = new RegExp(`<([a-z0-9]+)\\b[^>]*${open}[^>]*>`).exec(html);
  if (!m) return null;
  let depth = 0;
  const tag = new RegExp(`<(/)?${m[1]}\\b[^>]*>`, 'g');
  tag.lastIndex = m.index;
  for (let t; (t = tag.exec(html)); ) {
    depth += t[1] ? -1 : 1;
    if (!depth) return html.slice(m.index, tag.lastIndex);
  }
  return null;
}
const rowOf = (html, hook) => {
  const b = block(html, hook);
  return b ? flat(/<b>([\s\S]*?)<\/b>/.exec(b)?.[1] ?? '') : null;
};
// …and the words a row is labeled with (its <span>)
const labelOf = (html, hook) => {
  const b = block(html, hook);
  return b ? flat(/<span>([\s\S]*?)<\/span>/.exec(b)?.[1] ?? '') : null;
};
function keyBoxes(html) {
  return [...html.matchAll(/<div class="ch-keybox( empty)?" data-key-slot="(\d+)" data-art="([^"]*)">([\s\S]*?)<\/div>/g)].map((m) => ({
    k: +m[2],
    art: m[3],
    empty: !!m[1],
    name: flat(/<span class="ch-k-name">([\s\S]*?)<\/span>/.exec(m[4])?.[1] ?? ''),
    clear: /data-clear="(\d+)"/.exec(m[4])?.[1] ?? null,
    clearOff: /<button[^>]*data-clear="\d+"[^>]*\bdisabled\b/.test(m[4]),
  }));
}
function putRows(html) {
  const rows = new Map();
  for (const m of html.matchAll(/<div class="ch-put" data-put-art="([^"]+)">([\s\S]*?)<\/div>/g)) {
    rows.set(m[1], {
      kind: flat(/<small>([\s\S]*?)<\/small>/.exec(m[2])?.[1] ?? ''),
      on: flat(/<span class="ch-put-on">([\s\S]*?)<\/span>/.exec(m[2])?.[1] ?? ''),
      buttons: [...m[2].matchAll(/<button data-put="([^"]+)"([^>]*)>(\d+)<\/button>/g)].map((b) => ({ put: b[1], off: /\bdisabled\b/.test(b[2]), label: +b[3] })),
    });
  }
  return rows;
}
function artRows(html) {
  const rows = new Map();
  for (const m of html.matchAll(/<div class="ch-art" data-art="([^"]+)" data-state="([^"]+)">([\s\S]*?)<\/div>/g)) {
    rows.set(m[1], {
      state: m[2],
      key: flat(/<span class="ch-key">([\s\S]*?)<\/span>/.exec(m[3])?.[1] ?? ''),
      word: flat(/<span class="ch-art-state">([\s\S]*?)<\/span>/.exec(m[3])?.[1] ?? ''),
      tell: flat(/<span class="ch-art-tell">([\s\S]*?)<\/span>/.exec(m[3])?.[1] ?? ''),
    });
  }
  return rows;
}

// ---------- Plain Speech ----------
// modern American English (masters.node.mjs's list, which is catalogue-check.mjs's and a few of the game's own)
const BRITISH = new RegExp(
  '\\b(?:' +
    [
      '(?:colour|favour|honour|labour|neighbour|behaviour|armour|rumour|valour|vigour|splendour|harbour|odour|parlour)(?:s|ed|ing|ful|able|hood|ers?|y)?',
      '(?:centre|theatre|metre|litre|programme|defence|offence|sabre|sceptre|spectre)[sd]?',
      '(?:organis|realis|recognis|specialis|summaris|apologis|memoris|practis|criticis)(?:e[sd]?|ing|ations?)',
      'analys(?:e|ed|ing)',
      '(?:travell|modell|cancell|levell|jewell|signall|labell)(?:ed|ing|ers?)',
      'grey|maths|whilst|amongst|learnt|spelt|dreamt|storeys?|cheque|gaol|tyres?|kerb|mould',
    ].join('|') +
    ')\\b',
  'i'
);
// …never the old speech (Plain Speech, 2026-12-02)
const OLD = /\b(?:thee|thou|thy|thine|hath|doth|dost|hast|shalt|wilt|ere|’tis|'tis|nay|aye|anon|morrow|naught|methinks|wherefore|unto|spake|ye|well met)\b/i;
// …nor a year, a century or a country (the setting is a guide, never named)
const UNNAMED = /\b(?:1[0-9]{3}|20[0-9]{2}|century|centuries|England|English|Britain|British|France|French|Scotland|Wales|Ireland|Rome)\b/i;
// …nor anything out of period (CLAUDE.md's list, and the chronicler's charge in src/ai/chronicler.js)
const PERIOD = /\b(?:guns?|gunpowder|pistols?|rifles?|muskets?|cannons?|printing|printed|clocks?|o’clock|o'clock|plate armor|potato(?:es)?|tomato(?:es)?|tobacco|coffee|tea|chocolate|spectacles|eyeglasses|glasses)\b/i;
const HOLE = /undefined|NaN|null|\[object|\$\{|[{}]/;
function plainSpeech(texts, where) {
  for (const text of texts) {
    if (HOLE.test(text)) faults.push(`${where}: a hole — ${text}`);
    if (BRITISH.test(text)) faults.push(`${where}: a British spelling (“${BRITISH.exec(text)[0]}”) — ${text}`);
    if (OLD.test(text)) faults.push(`${where}: old speech (“${OLD.exec(text)[0]}”) — ${text}`);
    // (a virtue's XP toward its next level is no year: "0 / 1800 XP")
    const dated = text.replace(/\d+ \/ \d+ XP/g, 'XP');
    if (UNNAMED.test(dated)) faults.push(`${where}: a year, century or country (“${UNNAMED.exec(dated)[0]}”) — ${text}`);
    if (PERIOD.test(text)) faults.push(`${where}: out of period (“${PERIOD.exec(text)[0]}”) — ${text}`);
    if (/ {2}|\s[,.;:!?]|\.\.(?!\.)|’’/.test(text)) faults.push(`${where}: stray spacing or marks — ${text}`);
    // The Five Virtues: no sorcerer, no four of what is five, nothing of the old rule of the hand
    if (STALE.test(text)) faults.push(`${where}: words of the rules that are gone (“${STALE.exec(text)[0]}”) — ${text}`);
  }
}
// Master Gervase's workshop, never told to a man he has not shown the stone (masters.node.mjs's SECRET)
const SECRET = /workshop|gallery|great bench|underground|beneath|cellar|under (?:his|the|my) glade|knock|\bforge\b|way in\b|get in\b|the stone\b(?! house)/i;
// v5's words for what is gone: one knight, one path chosen once in his yard
const V5 = /\bthe Four Paths\b|choose (?:a|your) path|path of the|yard north-west|knight in the training yard|arts of your path|has taught them/i;

// ---------- one page, every check ----------
// `man` is what the bench seeded, told plainly: { lv, xp, mentor, held, learned[], keys[], focus, building, shown }
function checkPage(name, man) {
  // (his health now, as the game hands it to the page: his title's most — ascent.js — and a wound of three)
  const maxHp = healthOf(man.mentor ? expectedTitle(S.getState().stats, man.held ?? null, man.mentor) : null);
  const hp = maxHp - 3;
  setCharacterView(() => ({ hp, maxHp }));
  const el = pageElement();
  renderCharacter(el);
  const html = el.html;
  disposeCharacter();
  want(el.paints === 1, `${name}: the page was drawn ${el.paints} times on opening, not once`);
  want(html.length > 500, `${name}: the page is empty`);
  const st = S.getState();
  const t = S.getTraining();
  const stats = st.stats;
  const levels = Object.fromEntries(KEYS.map((k) => [k, stats[k].level]));
  const rank = st.rank;
  const where = `${name}`;
  const texts = readable(html);
  const all = flat(html);
  plainSpeech(texts, where);

  // the workshop: named only to Master Gervase's own squire, once shown the stone
  const shown = !!man.mentor && man.mentor === 'gervase' && !!man.shown;
  if (!shown) for (const text of texts) if (SECRET.test(text)) faults.push(`${where}: the workshop told to a man not shown the stone (“${SECRET.exec(text)[0]}”) — ${text}`);
  for (const text of texts) if (V5.test(text)) faults.push(`${where}: v5's words (“${V5.exec(text)[0]}”) — ${text}`);

  // who he is: his title (his strongest virtue's) and whose squire he is — none of it before a mentor
  const title = man.mentor ? expectedTitle(stats, man.held ?? null, man.mentor) : null;
  const titleHtml = block(html, 'data-ch-title');
  const mentorHtml = block(html, 'data-ch-mentor');
  if (!man.mentor) {
    want(!titleHtml && !mentorHtml, `${where}: a title or a mentor shown before he has a mentor`);
  } else {
    want(t?.mentor === man.mentor, `${where}: the save lost his mentor (${t?.mentor})`);
    want(titleHtml && flat(titleHtml) === PATHS[title].name, `${where}: his title reads “${titleHtml && flat(titleHtml)}”, not “${PATHS[title].name}” (his strongest virtue's${man.held ? `, ${PATHS[man.held].name} held` : ''})`);
    const d = new Date(SINCE);
    const day = `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} ’${String(d.getFullYear()).slice(2)}`;
    want(mentorHtml && flat(mentorHtml) === `squire of ${masterWho(man.mentor)} since ${day}`, `${where}: “${mentorHtml && flat(mentorHtml)}” — not “squire of ${masterWho(man.mentor)} since ${day}”`);
    // why the title is his: the virtue it follows, or the tie that kept it
    const top = Math.max(...KEYS.map((k) => levels[k]));
    const tied = KEYS.filter((k) => levels[k] === top);
    if (tied.length > 1) {
      want(all.includes('a tie keeps the title you hold') && tied.every((k) => all.includes(STAT_NAMES[k])) && all.includes(`stand level, at ${top}`), `${where}: a tie at ${top} (${tied.map((k) => STAT_NAMES[k]).join(', ')}) is not told as one that keeps the title`);
    } else {
      want(all.includes(`${STAT_NAMES[VIRTUE(title)]} is your strongest virtue, at level ${top}`), `${where}: the line on his strongest virtue (${STAT_NAMES[VIRTUE(title)]} ${top}) is missing`);
    }
  }

  // the rank and the road to the next
  want(flat(block(html, 'data-ch-rank') ?? '') === (S.isCrowned() ? 'King, crowned' : rank), `${where}: the rank reads “${flat(block(html, 'data-ch-rank') ?? '')}”`);
  const total = KEYS.reduce((a, k) => a + levels[k], 0);
  const next = CONFIG.ranks.find((r) => total < r.totalLevels);
  if (next) want(all.includes(`${next.totalLevels - total} virtue level${next.totalLevels - total === 1 ? '' : 's'} to ${next.title} · ${total} of ${next.totalLevels}`), `${where}: the road to ${next.title} is not told as ${next.totalLevels - total} levels (${total} of ${next.totalLevels})`);

  // the FIVE virtues, in their order: level, XP toward the next (xpPerLevel × level), and the kind of art each grows
  const shownVirtues = [...html.matchAll(/data-virtue="(\w+)"/g)].map((m) => m[1]);
  want(shownVirtues.join() === KEYS.join(), `${where}: the virtues shown are ${shownVirtues.join(', ')} — not the five (${KEYS.join(', ')})`);
  want(flat(block(html, 'data-ch-virtues') ?? '').startsWith('The Five Virtues'), `${where}: the virtues are not headed “The Five Virtues”`);
  for (const k of KEYS) {
    const v = block(html, `data-virtue="${k}"`);
    want(v && flat(v).includes(`level ${levels[k]}`) && flat(v).includes(`${stats[k].xp} / ${CONFIG.xpPerLevel * levels[k]} XP`), `${where}: ${STAT_NAMES[k]} is not told at level ${levels[k]}, ${stats[k].xp} / ${CONFIG.xpPerLevel * levels[k]} XP`);
    if (title) want(/\bmine\b/.test(v ?? '') === (VIRTUE(title) === k), `${where}: ${STAT_NAMES[k]} ${VIRTUE(title) === k ? 'is not' : 'is'} marked as his title's virtue`);
    const grows = PATH_ORDER.find((id) => VIRTUE(id) === k);
    const tag = flat(/<small>([\s\S]*?)<\/small>/.exec(v ?? '')?.[1] ?? '');
    want(tag === DESIGN[grows].kind, `${where}: ${STAT_NAMES[k]} is tagged “${tag}” — not “${DESIGN[grows].kind}”, the kind of art it grows`);
  }
  // …and ALL his XP, every virtue together: the number the dragic's arts weigh a mind against
  const whole = wholeXp(stats);
  want(S.totalXp() === whole, `${where}: state.js counts his whole XP as ${S.totalXp()} — the rule gives ${whole}`);
  const xpRow = rowOf(html, 'data-ch-xp');
  want(xpRow === `${thousands(whole)} — every point you have ever earned, in all five virtues`, `${where}: his whole XP reads “${xpRow}” — not ${thousands(whole)}, in all five virtues`);
  const weighers = mindArts();
  const mindsLine = flat(block(html, 'data-ch-minds') ?? '');
  want(mindsLine === `${listOf(weighers.map((a) => a.name))} weigh a creature’s XP against this number (the Dragic’s arts).`, `${where}: the arts that weigh a mind against his XP are told as “${mindsLine}”`);

  // what he is worth in a fight
  const weapon = S.wieldedWeapon();
  const base = weapon.damage ?? CONFIG.player.attackDamage;
  const hungUp = S.weaponHungUp();
  const outfit = rowOf(html, 'data-outfit');
  const blow = rowOf(html, 'data-blow');
  // his health: his title's (a Meric has more than any other title — CONFIG.paths.health — and the page says so)
  const share = title ? CONFIG.paths.health[title] ?? 1 : 1;
  const wantHealth = `${Math.ceil(hp)} of ${Math.ceil(maxHp)}${share > 1 ? ` — ${an(PATHS[title].name)} has ${pct(share - 1)} more than any other title` : ''}`;
  want(rowOf(html, 'data-health') === wantHealth, `${where}: his health reads “${rowOf(html, 'data-health')}” — not “${wantHealth}”`);
  want(S.healthShare() === share, `${where}: state.js gives his health's share as ${S.healthShare()} — the rule gives ${share}`);
  if (!man.mentor) {
    want(outfit === null && blow === null && !html.includes('data-strike'), `${where}: an outfit, a trained blow or arts shown before he has a mentor`);
  } else {
    const tier = TIER[rank];
    want(outfit === `the ${PATHS[title].name}’s, as ${an(TIERS[tier])} wears it — turns aside ${pct(CONFIG.paths.armor[title][tier])} of every blow`, `${where}: the outfit reads “${outfit}” — not the ${PATHS[title].name}’s at ${pct(CONFIG.paths.armor[title][tier])}`);
    // rule 7: a trained man's plain swing is (weapon + his rank's edge) × his Athleticism's power
    const edge = CONFIG.paths.edge[rank];
    const grown = power(levels.ath);
    const wantBlow = hungUp ? 'None with empty hands' : `${trim((base + edge) * grown)} — the weapon’s ${base}${edge ? ` + ${edge} for ${an(rank)}’s training` : ''}, ×${grown.toFixed(2)} for ${STAT_NAMES.ath} ${levels.ath}`;
    want(blow === wantBlow, `${where}: his blow reads “${blow}” — not “${wantBlow}”`);
    // "Arts strike": a row a path he knows an art of, each by its OWN virtue (rules 3, 8, 9, 10)
    const known = PATH_ORDER.filter((id) => numbered(id).some((a) => man.learned.includes(a.id)));
    want(known.length ? /data-strike(?!=)/.test(html) : !html.includes('data-strike'), `${where}: the “Arts strike” header ${known.length ? 'is missing' : 'is shown with no art known'}`);
    for (const id of PATH_ORDER) {
      const row = rowOf(html, `data-strike="${id}"`);
      if (!known.includes(id)) {
        want(row === null, `${where}: a strike row for ${id}, whose arts he does not know`);
        continue;
      }
      const lvl = levels[VIRTUE(id)];
      const g = power(lvl);
      const virtue = `${STAT_NAMES[VIRTUE(id)]} ${lvl} ×${g.toFixed(2)}`;
      let expect;
      if (id === 'sword') expect = hungUp ? 'None with empty hands: a cut needs a weapon' : `each a measure of your blow — ${virtue}`;
      else {
        const byRank = CONFIG.paths.rankPower[rank];
        let through = 1;
        let how = '';
        // The Five Virtues: a spell goes through the spellcaster in his hand, as it casts — or, with none in
        // hand, from his bare hand: ANY spell, at ANY rank, at CONFIG.paths.hands' share of its power, and
        // ready again in that share of its wait
        const focus = man.focus && known.includes('wizard') ? man.focus : null;
        if (id === 'wizard' && focus) {
          through = FOCI[focus].power;
          how = `, the ${FOCI[focus].name.toLowerCase()} ×${through}`;
        } else if (id === 'wizard') {
          through = CONFIG.paths.hands.power;
          how = `, a bare hand ×${through} (ready again in ${pct(CONFIG.paths.hands.cooldown)} of the time)`;
        }
        expect = `×${(g * byRank * through).toFixed(2)} — ${virtue}, ${an(rank)} ×${byRank}${how}`;
      }
      want(row === expect, `${where}: ${id}'s arts strike “${row}” — not “${expect}”`);
      want(labelOf(html, `data-strike="${id}"`) === cap(DESIGN[id].kind), `${where}: ${id}'s strike row is labeled “${labelOf(html, `data-strike="${id}"`)}” — not “${cap(DESIGN[id].kind)}”`);
    }
  }

  // THE KEYS (with a mentor) — or, before one, THE FIVE MASTERS
  const keysHtml = block(html, 'data-ch-keys');
  const mastersHtml = block(html, 'data-ch-masters');
  if (man.mentor) {
    want(keysHtml && !mastersHtml, `${where}: ${keysHtml ? 'the five masters offered to a man who has a mentor' : 'no keys section'}`);
    const keys = S.keysOf();
    const learned = t.learned;
    const boxes = keyBoxes(keysHtml ?? '');
    want(boxes.length === 6 && boxes.every((b, i) => b.k === i + 1 && b.clear === String(i + 1)), `${where}: the key boxes are not six, 1 to 6, each with its × (${boxes.map((b) => `${b.k}/${b.clear}`).join(' ')})`);
    for (const b of boxes) {
      const id = keys[b.k - 1];
      const art = typeof id === 'string' && learned[id] ? artById(id) : null; // (an id he does not know is no art)
      want(b.art === (art ? art.id : '') && b.name === (art ? art.name : 'empty') && b.empty === !art, `${where}: key ${b.k} shows “${b.name}” (data-art “${b.art}”) — not ${art ? art.name : 'empty'}`);
      want(b.clearOff === (id === null), `${where}: key ${b.k}'s × is ${b.clearOff ? 'off' : 'on'} with ${id === null ? 'nothing' : `“${id}”`} on it`);
    }
    const puts = putRows(keysHtml ?? '');
    const knownArts = PATH_ORDER.flatMap((id) => numbered(id)).filter((a) => learned[a.id]);
    want(
      puts.size === knownArts.length && knownArts.every((a) => puts.has(a.id)),
      `${where}: put rows for ${[...puts.keys()].join(', ') || 'nothing'} — not every learned numbered art (${knownArts.map((a) => a.id).join(', ') || 'none'})`
    );
    for (const a of knownArts) {
      const row = puts.get(a.id);
      if (!row) continue;
      const on = keys.indexOf(a.id) + 1;
      want(row.buttons.length === 6 && row.buttons.every((b, i) => b.put === `${a.id}:${i + 1}` && b.label === i + 1 && b.off === (on === i + 1)), `${where}: ${a.name}'s buttons are not 1 to 6 (data-put "${a.id}:k"), with only its own key's turned off`);
      want(row.on === (on ? `on key ${on}` : 'on no key'), `${where}: ${a.name} is told “${row.on}” — it is ${on ? `on key ${on}` : 'on no key'}`);
      want(row.kind === DESIGN[a.path].one, `${where}: ${a.name} is tagged “${row.kind}” — not “${DESIGN[a.path].one}”`);
    }
    for (const a of ARTS.filter((x) => typeof x.slot !== 'number')) want(!puts.has(a.id) && !html.includes(`data-put="${a.id}:`), `${where}: ${a.name} (an F-art) can be put on a key`);
    if (knownArts.length) want(/changes places/.test(flat(keysHtml)), `${where}: the page does not say that an art on another key changes places`);
  } else {
    want(mastersHtml && !keysHtml, `${where}: ${mastersHtml ? 'keys shown to a man with no mentor' : 'the five masters are not offered'}`);
    const m = mastersHtml ?? '';
    const text = flat(m);
    // five masters, each a row — Elder Oswin, the meric's, among them — under a heading that counts them
    const rowsShown = [...m.matchAll(/data-master="(\w+)"/g)].map((x) => x[1]);
    want(rowsShown.join() === MASTER_ORDER.join() && rowsShown.length === 5, `${where}: the masters offered are ${rowsShown.join(', ')} — not the five (${MASTER_ORDER.join(', ')})`);
    want(text.startsWith('The Five Masters') && text.includes('one of the five masters of the Brackenwood'), `${where}: the masters are not headed and counted as five (“${text.slice(0, 60)}…”)`);
    for (const id of MASTER_ORDER) {
      const row = block(m, `data-master="${id}"`);
      const path = CONFIG.masters[id].path;
      want(row && flat(row).includes(masterWho(id)) && flat(row).includes(`${an(PATHS[path].name)}, of ${STAT_NAMES[VIRTUE(path)]}`) && flat(row).includes(cap(T.homeOf(id))), `${where}: ${masterWho(id)} is not told with his kind and where he trains (${row ? flat(row) : 'missing'})`);
    }
    want(/once,? and for good/.test(text), `${where}: the five masters are not told as chosen once and for good`);
    want(/only their own kind of art/.test(text) && /to any squire/.test(text), `${where}: it is not told that each master teaches only their own kind, to any squire`);
    // each master named with the kind he teaches, in the pages' own words — and all five kinds his to learn
    const each = PATH_ORDER.map((id) => `${masterWho(MASTER_ORDER.find((q) => CONFIG.masters[q].path === id))} ${DESIGN[id].kind}`).join(', ');
    want(text.includes(`— ${each} —`), `${where}: the masters' paragraph does not name each master with his kind (“${each}”)`);
    want(text.includes('so you can still learn all five kinds'), `${where}: it is not told that all five kinds can still be learned`);
    want(/its own virtue/.test(text) && text.includes(`${pct(CONFIG.paths.powerPerLevel)} harder`), `${where}: each art by its own virtue (${pct(CONFIG.paths.powerPerLevel)} a level) is not told`);
    // the levels an art comes at: no longer one set for every kind — told by a kind's first art and its last
    want(text.includes(`reaches its level (${levelSpan()})`), `${where}: the levels an art comes at are not told as (${levelSpan()})`);
    want(/title[\s\S]*follow your strongest virtue/.test(text), `${where}: it is not told that the title follows his strongest virtue`);
    want(text.includes(`Your title — ${listOf(PATH_ORDER.map((id) => PATHS[id].name), 'or')} —`), `${where}: the five titles are not all named (${PATH_ORDER.map((id) => PATHS[id].name).join(', ')})`);
    const squireAt = CONFIG.ranks.find((r) => r.title === CONFIG.paths.minRank).totalLevels;
    if (STEP[rank] >= STEP[CONFIG.paths.minRank]) want(text.includes(`You are ${an(rank)} with no mentor yet`) && text.includes('yours to choose'), `${where}: ${an(rank)} with no mentor is not told to choose`);
    else want(text.includes(`When you are ${an(CONFIG.paths.minRank)} — ${squireAt - total} more virtue level${squireAt - total === 1 ? '' : 's'} —`), `${where}: a ${rank} is not told he chooses in ${squireAt - total} more levels`);
  }

  // EVERY art of the five paths, grouped by path — six cuts, twelve spells, six devices, eleven arts of dark
  // magic, six of healing and growing — each kind under its own master, each in its state
  const arts = artRows(html);
  want(arts.size === ARTS.length, `${where}: ${arts.size} arts shown, not all ${ARTS.length}`);
  const groupsShown = [...html.matchAll(/data-ch-path="(\w+)"/g)].map((x) => x[1]);
  want(groupsShown.join() === PATH_ORDER.join() && groupsShown.length === 5, `${where}: the kinds of art shown are ${groupsShown.join(', ')} — not the five (${PATH_ORDER.join(', ')})`);
  const catalogue = block(html, 'data-ch-arts') ?? '';
  want(flat(catalogue).startsWith('Fighting Styles'), `${where}: missing style heading`);
  const styles = [...catalogue.matchAll(/data-style="(\w+)" aria-pressed="(true|false)"/g)];
  want(styles.map((m) => m[1]).join() === PATH_ORDER.join(), `${where}: missing style choices`);
  want(styles.filter((m) => m[2] === 'true').map((m) => m[1]).join() === (title ?? PATH_ORDER[0]), `${where}: wrong initial style`);
  const previews = [...catalogue.matchAll(/<button data-preview="([^"]+)"/g)].map((m) => m[1]);
  want(previews.length === ARTS.length && ARTS.every((art) => previews.includes(art.id)), `${where}: incomplete art previews`);
  for (const id of PATH_ORDER) {
    const g = block(html, `data-ch-path="${id}"`) ?? '';
    const mine = ARTS.filter((a) => a.path === id);
    const inGroup = [...g.matchAll(/class="ch-art" data-art="([^"]+)"/g)].map((x) => x[1]);
    want(inGroup.length === mine.length && mine.every((a) => inGroup.includes(a.id)), `${where}: the ${PATHS[id].name}'s group holds ${inGroup.length} arts (${inGroup.join(', ')}) — not its own ${mine.length}`);
    // (its numbered arts in the order they are taught, then the F-art that comes with one of them)
    want(inGroup.slice(0, numbered(id).length).join() === numbered(id).map((a) => a.id).join(), `${where}: the ${PATHS[id].name}'s arts are not in the order they are taught (${inGroup.join(', ')})`);
    const teacher = masterWho(DESIGN[id].master); // (One Kind Each: its one master)
    const head = flat(/<h3>([\s\S]*?)<\/h3>/.exec(g)?.[1] ?? '');
    const wantHead = `The ${PATHS[id].name}’s arts ${P.inWords(numbered(id).length)} ${DESIGN[id].counted}, by ${STAT_NAMES[VIRTUE(id)]}, taught by ${teacher} — yours is ${levels[VIRTUE(id)]}`;
    want(head === wantHead, `${where}: the ${PATHS[id].name}'s group is headed “${head}” — not “${wantHead}”`);
  }
  // a word under each kind, on how its arts are used
  const noteOf = (id) => flat(/<p class="muted">([\s\S]*?)<\/p>\s*<\/div>\s*$/.exec(block(html, `data-ch-path="${id}"`) ?? '')?.[1] ?? '');
  // a cut is a measure of his blow; the Falling Cut comes with the Rising Cut
  const air = ARTS.find((a) => a.path === 'sword' && a.slot === 'air');
  want(noteOf('sword') === `Every cut is a measure of your blow, and needs a weapon in hand: with a spellcaster in hand, a cut borrows your weapon for the stroke. In the air, once you know the ${artById(air.with).name}, F is the ${air.name}.`, `${where}: the cuts' note reads “${noteOf('sword')}”`);
  // The Five Virtues — a spell's two ways: through the spellcaster in his hand (each as it casts: FOCI), or from a
  // bare hand at ANY rank, at CONFIG.paths.hands' share of its power and ready again in that share of its wait
  const casters = listOf(FOCUS_ORDER.map((k) => `the ${FOCI[k].name.toLowerCase()} (×${FOCI[k].power})`), 'or');
  const spark = ARTS.find((a) => a.path === 'wizard' && a.slot === 'basic');
  const wantSpells = `Every spell can be cast two ways: through the spellcaster in your hand — ${casters}; X changes which, once you know a spell — or from a bare hand, at any rank (×${CONFIG.paths.hands.power}, and ready again in ${pct(CONFIG.paths.hands.cooldown)} of the time). With a spellcaster in hand, F casts the ${spark.name}.`;
  want(noteOf('wizard') === wantSpells, `${where}: the spells' note reads “${noteOf('wizard')}” — not “${wantSpells}”`);
  // a device is taught, and his once built at his MENTOR's bench, named as the narrator names it
  const bench = man.mentor ? T.benchOf(man.mentor, shown) : null;
  const note = noteOf('artificer');
  const gervase = masterWho(MASTER_ORDER.find((q) => CONFIG.masters[q].path === 'artificer'));
  want(note === (bench ? `${gervase} teaches each device, and it is yours once built — at ${bench}.` : `${gervase} teaches each device, and it is yours once built at your mentor’s bench.`), `${where}: the devices' note reads “${note}”${bench ? ` — not at ${bench}` : ''}`);
  // dark magic and the meric's arts want nothing in the hand; what lasts is ended by its own key; and where an
  // art weighs a mind, "your XP" is all of it — the number itself
  for (const id of ['dragic', 'meric']) {
    const names = lasting(id).map((a) => a.name);
    const ends = !names.length ? '' : names.length === 1 ? ` ${names[0]} lasts a while, and its own key ends it sooner.` : ` ${listOf(names)} last a while, and the same key ends each sooner.`;
    const minds = weighers.some((a) => a.path === id) ? ` Where an art speaks of your XP, it means all of it, every virtue together: ${thousands(whole)}.` : '';
    const wantNote = `None of these needs anything in your hand.${ends}${minds}`;
    want(noteOf(id) === wantNote, `${where}: the ${PATHS[id].name}'s note reads “${noteOf(id)}” — not “${wantNote}”`);
  }
  const learned = t?.learned ?? {};
  const building = man.mentor ? S.artToBuild() : null;
  const keysNow = S.keysOf();
  for (const a of ARTS) {
    const row = arts.get(a.id);
    if (!row) continue;
    const e = expectedArt(a, { mentor: man.mentor, learned, levels, building, keys: keysNow, shown });
    want(row.state === e.state && row.word === e.word && row.key === e.key, `${where}: ${a.name} is “${row.state}: ${row.word}” [${row.key}] — not “${e.state}: ${e.word}” [${e.key}]`);
    want(row.tell === a.tell, `${where}: ${a.name}'s line is not paths.js's`);
  }

  // the Ascension's rows name his mentor — or send him to choose one
  const arc = block(html, 'data-ch-arc');
  if (arc) {
    const who = man.mentor ? masterWho(man.mentor) : null;
    const crown = rowOf(html, 'data-crown');
    const expect = S.isCrowned()
      ? 'Crowned'
      : S.coronationOwed()
        ? who
          ? `Earned — ${who} waits to crown you`
          : 'Earned — choose a mentor first: your mentor will crown you'
        : `At the rank of King (${CONFIG.ranks.at(-1).totalLevels} virtue levels)`;
    want(crown === expect, `${where}: the crown's row reads “${crown}” — not “${expect}”`);
    const open = ['wolves', 'boar', 'bandits'].find((id) => S.taskState(id) !== 'done');
    if (open && S.taskState(open) === 'open') {
      const r = rowOf(html, `data-task="${open}"`);
      want(r === (who ? `${who} has it to give` : 'Your mentor’s to give — choose a mentor first'), `${where}: the work in hand reads “${r}”`);
    }
    want(flat(arc).includes(who ? `${who}’s work` : 'your mentor’s work'), `${where}: the Ascension is not told as ${who ? `${who}’s` : 'his mentor’s'} work`);
  } else want(STEP[rank] < 1 && !st.arc, `${where}: no Ascension section for ${an(rank)}`);

  // every number on the page is one the save, config.js or paths.js gives (each checked above where it is
  // reckoned; here, none is left over that nothing gave)
  const allowed = new Set(numbersOf(man, st, { hp, maxHp, share }));
  for (const text of texts) for (const n of numbersIn(text)) if (!allowed.has(n)) faults.push(`${where}: the number ${n} comes from nowhere — ${text}`);
  return html;
}

// the numbers a page may hold, from where the game keeps them
function numbersOf(man, st, health) {
  const out = new Set(['1', '2', '3', '4', '5', '6']); // (the keys)
  const add = (...ns) => ns.forEach((n) => out.add(String(n)));
  for (const k of KEYS) add(st.stats[k].level, st.stats[k].xp, CONFIG.xpPerLevel * st.stats[k].level);
  add(Math.round(wholeXp(st.stats))); // (all his XP, every virtue together)
  add(Math.ceil(health.hp), Math.ceil(health.maxHp), Math.round((health.share - 1) * 100)); // (his health now, his most, and how much more a Meric's is)
  const total = KEYS.reduce((a, k) => a + st.stats[k].level, 0);
  add(total);
  for (const r of CONFIG.ranks) add(r.totalLevels, r.totalLevels - total);
  add(Math.floor(st.stamina.current), S.staminaCap());
  const w = S.wieldedWeapon();
  add(w.damage ?? CONFIG.player.attackDamage);
  for (const r of Object.keys(STEP)) add(CONFIG.paths.edge[r], CONFIG.paths.rankPower[r]);
  for (const id of PATH_ORDER) {
    for (const k of CONFIG.paths.armor[id]) add(Math.round(k * 100));
    const lv = st.stats[VIRTUE(id)].level;
    const g = power(lv);
    add(g.toFixed(2));
    const base = w.damage ?? CONFIG.player.attackDamage;
    add(trim((base + (CONFIG.paths.edge[st.rank] ?? 0)) * g));
    for (const through of [1, CONFIG.paths.hands.power, ...FOCUS_ORDER.map((f) => FOCI[f].power)]) add((g * (CONFIG.paths.rankPower[st.rank] ?? 1) * through).toFixed(2));
  }
  for (const f of FOCUS_ORDER) add(FOCI[f].power);
  add(CONFIG.paths.hands.power, Math.round(CONFIG.paths.hands.cooldown * 100), Math.round(CONFIG.paths.powerPerLevel * 100));
  for (const a of ARTS) {
    add(a.level);
    for (const n of a.tell.match(/\d+(?:\.\d+)?/g) ?? []) add(n);
  }
  const d = new Date(SINCE);
  add(d.getDate(), String(d.getFullYear()).slice(2));
  add(S.knownFolk(), CONFIG.arc.militia.friends, S.militiaStrength?.() ?? 0);
  return out;
}

// an art's state and words as the design words them (DESIGN §9's Character page; the brief's words)
function expectedArt(a, f) {
  const V = STAT_NAMES[VIRTUE(a.path)];
  const lvl = f.levels[VIRTUE(a.path)];
  // the F-arts: never taught, never on a key — they come with another
  if (a.slot === 'basic') return numbered(a.path).some((x) => f.learned[x.id]) ? { state: 'learned', word: 'Yours: F, with a spellcaster in hand', key: 'F' } : { state: 'locked', word: 'Comes with your first spell', key: 'F' };
  if (a.slot === 'air') return f.learned[a.with] ? { state: 'learned', word: 'Yours: F, in the air', key: 'F' } : { state: 'locked', word: `Comes with the ${artById(a.with).name}`, key: 'F' };
  if (f.learned[a.id]) {
    const k = f.keys.indexOf(a.id) + 1;
    return { state: 'learned', word: k ? 'Learned' : 'Learned · on no key', key: k ? String(k) : '' };
  }
  // (One Kind Each: an art is taught by its own kind's master, to any squire)
  const who = masterWho(MASTER_ORDER.find((q) => CONFIG.masters[q].path === a.path));
  if (!f.mentor) return { state: 'mentor', word: `${CONFIG.paths.minRank} · ${V} ${a.level}`, key: '' };
  if (f.building === a.id) {
    const bench = T.benchOf(f.mentor, f.shown);
    return { state: 'build', word: `Taught — build it at ${bench}${/\.\s/.test(bench) ? '.' : ''}`, key: '' };
  }
  // within a path the arts come in their order: the next unlearned one, once its own virtue reaches it
  const next = numbered(a.path).find((x) => !f.learned[x.id]);
  const device = a.path === 'artificer';
  if (next === a && lvl >= a.level && !(device && f.building)) return { state: 'ready', word: `${who} can teach you this now`, key: '' };
  if (next === a && lvl >= a.level) return { state: 'held', word: `First build the ${artById(f.building).name}; then ${who} can teach you this`, key: '' };
  if (lvl >= a.level) return { state: 'after', word: `After ${numbered(a.path)[numbered(a.path).indexOf(a) - 1].name}`, key: '' };
  return { state: 'locked', word: `At ${V} ${a.level}`, key: '' };
}

// ---------- the men ----------
// (levels and XP in the virtues' order: Athleticism, Intelligence, Wisdom, Influence, Mindfulness)
const CROWN_OWED = { coronationAt: '2026-12-01T09:00:00.000Z' };
const SWORD4 = ['lunge', 'whirl', 'rising', 'edge'];
const SPELLS6 = ['firebolt', 'wild', 'frost', 'push', 'ward', 'flames']; // the wizard's first six, in the order they are taught
const DARK4 = ['mindspeech', 'shadowstep', 'hush', 'readmind'];
const MEN = [
  { name: 'a Peasant', lv: [2, 2, 2, 2, 2], xp: [0, 40, 0, 120, 15] },
  { name: 'a Squire with no mentor', lv: [4, 3, 3, 2, 2] },
  { name: 'a King with no mentor, the crown owed', lv: [20, 18, 17, 16, 3], fields: CROWN_OWED },
  { name: 'Sir Warin’s squire, his first lesson learned', lv: [5, 3, 3, 3, 2], mentor: 'warin', held: 'sword', learned: ['lunge'] },
  { name: 'Sir Warin’s squire, Athleticism and Intelligence tied (the Artificer’s title kept)', lv: [6, 6, 3, 3, 2], mentor: 'warin', held: 'artificer', learned: ['lunge', 'whirl', 'crossbow'] },
  { name: 'Sir Warin’s squire, a spell known and no spellcaster in hand: a Squire’s bare hand', lv: [5, 3, 4, 3, 2], xp: [10, 0, 250, 0, 0], mentor: 'warin', held: 'sword', learned: ['lunge', 'firebolt'] },
  { name: 'Sir Warin’s Knight, a bare hand for his spells', lv: [12, 5, 4, 4, 3], mentor: 'warin', held: 'sword', learned: [...SWORD4, 'firebolt', 'wild'] },
  { name: 'Dame Idonea’s squire, the wand in hand', lv: [5, 4, 9, 3, 2], xp: [0, 0, 870, 30, 0], mentor: 'idonea', held: 'wizard', learned: ['firebolt', 'wild', 'frost', 'push', 'lunge'], focus: 'wand' },
  { name: 'Dame Idonea’s squire, all five virtues tied (the Dragic’s title kept), the book in hand', lv: [5, 5, 5, 5, 5], mentor: 'idonea', held: 'dragic', learned: ['firebolt'], focus: 'book' },
  { name: 'Dame Idonea’s squire, a device waiting at her table', lv: [3, 4, 6, 3, 2], mentor: 'idonea', held: 'wizard', learned: ['firebolt', 'wild', 'frost'], building: 'crossbow' },
  { name: 'Dame Idonea’s Lord, all twelve spells learned, the staff in hand', lv: [8, 6, 20, 9, 6], mentor: 'idonea', held: 'wizard', learned: [...SPELLS6, 'fireball', 'shout', 'chain', 'stormstep', 'tempest', 'starfall'], focus: 'staff' },
  { name: 'Master Gervase’s squire, not shown the stone, a device waiting', lv: [3, 6, 3, 3, 2], mentor: 'gervase', held: 'artificer', learned: [], building: 'crossbow' },
  { name: 'Master Gervase’s squire, shown the stone, a device waiting', lv: [3, 6, 3, 3, 2], mentor: 'gervase', held: 'artificer', learned: ['crossbow'], building: 'caltrops', shown: '2026-12-05' },
  { name: 'Master Gervase’s Knight, not shown the stone, no device waiting', lv: [8, 10, 4, 3, 2], mentor: 'gervase', held: 'artificer', learned: ['crossbow', 'caltrops', 'firepot', 'lunge'] },
  {
    name: 'Master Gervase’s Lord, shown, a device waiting ahead of another, all six keys full',
    lv: [10, 20, 8, 8, 3],
    mentor: 'gervase',
    held: 'artificer',
    learned: ['crossbow', 'caltrops', ...SWORD4, ...SPELLS6, ...DARK4],
    building: 'springald',
    shown: '2026-12-05',
  },
  { name: 'Lady Basilia’s squire, a Dragic', lv: [3, 3, 3, 9, 2], xp: [5, 0, 0, 700, 60], mentor: 'basilia', held: 'dragic', learned: DARK4 },
  { name: 'Lady Basilia’s King, the crown owed', lv: [20, 18, 17, 16, 3], mentor: 'basilia', held: 'dragic', learned: ['mindspeech', 'shadowstep', 'lunge'], fields: CROWN_OWED },
  { name: 'Lady Basilia’s King, crowned, all five tied', lv: [18, 18, 18, 18, 18], mentor: 'basilia', held: 'dragic', learned: ['mindspeech', 'firebolt'], focus: 'staff', fields: { ...CROWN_OWED, arc: { crowned: '2026-12-06' } } },
  { name: 'Elder Oswin’s squire, a Meric', lv: [3, 3, 3, 3, 8], xp: [0, 20, 0, 0, 610], mentor: 'oswin', held: 'meric', learned: ['mend', 'vines', 'absorb'] },
  { name: 'Elder Oswin’s squire, a Swordsman by his strongest virtue (a man’s own health)', lv: [9, 3, 3, 3, 4], mentor: 'oswin', held: 'sword', learned: ['mend', 'lunge'] },
  { name: 'Elder Oswin’s Knight, a Meric who knows an art of every kind', lv: [5, 5, 6, 6, 12], mentor: 'oswin', held: 'meric', learned: ['mend', 'vines', 'absorb', 'thorn', 'lunge', 'firebolt', 'crossbow', 'mindspeech'] },
  { name: 'Elder Oswin’s King, a Meric, the crown owed', lv: [14, 14, 14, 14, 20], mentor: 'oswin', held: 'meric', learned: ['mend', 'vines', 'absorb', 'thorn', 'grove', 'wrath'], fields: CROWN_OWED },
];
function seedMan(m) {
  const training = m.mentor ? trained(m.mentor, m.held, m.learned, { ...(m.focus ? { focus: m.focus } : {}), ...(m.building ? { building: m.building } : {}), ...(m.shown ? { shown: m.shown } : {}) }) : undefined;
  seed(m.lv, { ...(training ? { training } : {}), ...(m.fields ?? {}) }, m.xp);
  return { ...m, learned: m.learned ?? [] };
}

// ---------- the design itself, before any page is read ----------
section('five virtues, five kinds, five masters — and how many arts each kind holds');
{
  want(Object.keys(STAT_NAMES).join() === KEYS.join(), `the virtues are ${Object.keys(STAT_NAMES).join(', ')} — not the five (${KEYS.join(', ')})`);
  want(STAT_NAMES.mnd === 'Mindfulness', `the fifth virtue is named “${STAT_NAMES.mnd}”`);
  want(PATH_ORDER.join() === Object.keys(DESIGN).join(), `the kinds of art are ${PATH_ORDER.join(', ')} — not ${Object.keys(DESIGN).join(', ')}`);
  want(MASTER_ORDER.length === 5 && MASTER_ORDER.join() === PATH_ORDER.map((id) => DESIGN[id].master).join(), `the masters are ${MASTER_ORDER.join(', ')}`);
  for (const id of PATH_ORDER) {
    want(VIRTUE(id) === DESIGN[id].virtue && CONFIG.masters[DESIGN[id].master]?.path === id, `the ${id}'s arts grow from ${VIRTUE(id)} and are taught by ${MASTER_ORDER.find((q) => CONFIG.masters[q].path === id)} — not ${DESIGN[id].virtue} and ${DESIGN[id].master}`);
    want(numbered(id).length === DESIGN[id].arts, `the ${id} has ${numbered(id).length} arts, not ${DESIGN[id].arts}`);
  }
  want(!('sorcerer' in PATHS) && !ARTS.some((a) => a.path === 'sorcerer'), 'the sorcerer is still a kind of its own');
  // the dragic's arts that weigh a mind, and what lasts until its own key ends it
  want(mindArts().map((a) => a.id).join() === 'aura,dominate,bodyswitch' && mindArts().every((a) => a.path === 'dragic'), `the arts that weigh a mind are ${mindArts().map((a) => a.id).join(', ')}`);
  want(UNDER(artById('dominate')) === 0.5 && UNDER(artById('bodyswitch')) === 0.5 && UNDER(artById('aura')) === 0.8, 'Dominion and Body Switch do not take a mind under half his XP, or the Aura Blast one under four fifths');
  want(lasting('dragic').map((a) => a.id).join() === 'shapeshift,flight,bodyswitch' && lasting('meric').map((a) => a.id).join() === 'absorb', `the arts that last are ${[...lasting('dragic'), ...lasting('meric')].map((a) => a.id).join(', ')}`);
  // the meric's outfit the best at every rank, and his health the most
  for (const tier of [0, 1, 2]) want(PATH_ORDER.every((id) => id === 'meric' || CONFIG.paths.armor.meric[tier] > CONFIG.paths.armor[id][tier]), `the Meric's outfit is not the best as ${an(TIERS[tier])} wears it`);
  want(CONFIG.paths.health.meric > 1 && PATH_ORDER.every((id) => id === 'meric' || (CONFIG.paths.health[id] ?? 1) < CONFIG.paths.health.meric), 'the Meric’s health is not the most');
  // the hand's rule has two numbers, and the old one's are gone
  want(CONFIG.paths.hands?.power > 0 && CONFIG.paths.hands.power < 1 && CONFIG.paths.hands.cooldown > 0 && CONFIG.paths.hands.cooldown < 1, `CONFIG.paths.hands is ${JSON.stringify(CONFIG.paths.hands)} — not a share of a spell's power and of its wait`);
  want(!('handsFrom' in CONFIG.paths) && !('handsPower' in CONFIG.paths), 'CONFIG.paths still holds handsFrom / handsPower');
  // the ranks, counted over five virtues: a newcomer (five virtues at level 1) is a Peasant
  want(CONFIG.ranks[0].totalLevels === KEYS.length, `a newcomer's ${KEYS.length} levels are not the first rank's (${CONFIG.ranks[0].totalLevels})`);
}

section('the page for every kind of man');
for (const m of MEN) checkPage(m.name, seedMan(m));
console.log(`  ${MEN.length} pages`);

// ---------- a sweep: many men, drawn by a seeded hand ----------
// Levels and XP of every virtue, a mentor or none (any of the five, from Squire on), the title held, the arts
// learned of each kind (each kind's in their order, as far as its virtue allows — or none), a spellcaster in
// hand or a bare one, a device waiting, the stone shown, a crown owed or worn: every page is read by every
// check above, so nothing on it is a hole, a number from nowhere, or a word of the rules that are gone,
// however he stands.
section('a sweep: men drawn by a seeded hand, every page read by every check');
{
  let seedN = 20261214;
  const rnd = () => ((seedN = (Math.imul(seedN, 1664525) + 1013904223) >>> 0) / 4294967296);
  const pick = (list) => list[Math.floor(rnd() * list.length)];
  const upTo = (n) => Math.floor(rnd() * (n + 1));
  const SPANS = [3, 6, 12, 20, 28]; // (how high a man's virtues may stand: peasants and squires, knights, lords, kings)
  const N = 400;
  const seen = { mentors: new Set(), titles: new Set(), ranks: new Set(), bare: 0, focus: 0, building: 0, crowned: 0, none: 0 };
  for (let i = 0; i < N; i++) {
    const span = pick(SPANS);
    const lv = KEYS.map(() => 1 + upTo(span - 1));
    const xp = lv.map((level) => (rnd() < 0.4 ? 0 : upTo(CONFIG.xpPerLevel * level - 1)));
    const rank = rankOf(lv);
    const man = { name: `a drawn man (${i})`, lv, xp };
    if (STEP[rank] >= STEP[CONFIG.paths.minRank] && rnd() < 0.85) {
      man.mentor = pick(MASTER_ORDER);
      man.held = pick(PATH_ORDER);
      // each kind's arts in their order, as far as its own virtue has reached (and often not so far)
      const levelOf = (id) => lv[KEYS.indexOf(VIRTUE(id))];
      man.learned = PATH_ORDER.flatMap((id) => {
        const within = numbered(id).filter((a) => a.level <= levelOf(id));
        return within.slice(0, rnd() < 0.25 ? 0 : upTo(within.length)).map((a) => a.id);
      });
      if (man.learned.some((id) => artById(id).path === 'wizard') && rnd() < 0.6) man.focus = pick(FOCUS_ORDER);
      // a device taught and waiting at his mentor's bench: the artificer's next, if Intelligence has reached it
      const nextDevice = numbered('artificer').find((a) => !man.learned.includes(a.id));
      if (nextDevice && nextDevice.level <= levelOf('artificer') && rnd() < 0.3) man.building = nextDevice.id;
      if (man.mentor === 'gervase' && rnd() < 0.5) man.shown = '2026-12-05';
    }
    if (rank === CONFIG.ranks.at(-1).title) man.fields = rnd() < 0.5 ? CROWN_OWED : { ...CROWN_OWED, ...(man.mentor ? { arc: { crowned: '2026-12-06' } } : {}) };
    const before = faults.length;
    checkPage(man.name, seedMan(man));
    if (faults.length > before) faults.push(`  (the drawn man ${i} was ${JSON.stringify({ ...man, name: undefined })})`);
    seen.ranks.add(rank);
    if (!man.mentor) seen.none += 1;
    else {
      seen.mentors.add(man.mentor);
      seen.titles.add(S.titlePath());
      if (man.focus) seen.focus += 1;
      else if (man.learned.some((id) => artById(id).path === 'wizard')) seen.bare += 1;
      if (S.artToBuild()) seen.building += 1;
      if (S.isCrowned()) seen.crowned += 1;
    }
  }
  // (the sweep proves nothing of what it never drew)
  want(seen.mentors.size === 5 && seen.titles.size === 5 && seen.ranks.size === CONFIG.ranks.length, `the sweep drew ${seen.mentors.size} mentors, ${seen.titles.size} titles and ${seen.ranks.size} ranks — not all five, five and ${CONFIG.ranks.length}`);
  want(seen.none > 10 && seen.bare > 10 && seen.focus > 10 && seen.building > 5 && seen.crowned > 3, `the sweep drew too few of a kind: ${JSON.stringify({ ...seen, mentors: undefined, titles: undefined, ranks: undefined })}`);
  console.log(`  ${N} men: ${seen.none} with no mentor, ${seen.focus} with a spellcaster in hand, ${seen.bare} casting bare-handed, ${seen.building} with a device waiting, ${seen.crowned} crowned`);
}

section('a stale key: an art he does not know on key 4 — shown empty, its × on, and the × clears it');
{
  const m = seedMan({ name: 'stale', lv: [6, 3, 6, 3, 2], mentor: 'idonea', held: 'wizard', learned: ['firebolt', 'wild', 'lunge'] });
  // (a load puts the keys right, so the stale id is set in the save in hand, as a lost art would leave it)
  S.getTraining().keys[3] = 'whirl';
  const html = checkPage('a stale key', m);
  const box = keyBoxes(html).find((b) => b.k === 4);
  want(box && box.empty && box.art === '' && box.name === 'empty' && !box.clearOff, `a stale key: key 4 shows “${box?.name}” (data-art “${box?.art}”, × ${box?.clearOff ? 'off' : 'on'}) — not empty with its × on`);
  const el = pageElement();
  renderCharacter(el);
  click(el, 'data-clear', 4);
  want(S.keysOf()[3] === null, `a stale key: its × left “${S.keysOf()[3]}” on key 4`);
  disposeCharacter();
}

section('the keys clicked: a put swaps, a put on an empty key moves, a × empties — and nothing else changes');
{
  const learned = ['lunge', 'whirl', 'rising', 'firebolt', 'wild', 'frost', 'push', 'crossbow'];
  seedMan({ lv: [9, 6, 9, 3, 2], mentor: 'warin', held: 'sword', learned });
  const told = [];
  S.onChange((reason) => told.push(reason));
  const el = pageElement();
  renderCharacter(el);
  want(el.clicks.length === 1, `the page listens for clicks ${el.clicks.length} times, not once`);
  renderCharacter(el); // (settings.js draws the tab again into the same element: still one listener)
  want(el.clicks.length === 1, `drawn twice into one element, the page listens ${el.clicks.length} times`);
  const before = S.keysOf();
  want(before.join() === learned.slice(0, 6).join(), `the six keys were seeded as ${before.join()}`);
  const savedBefore = JSON.parse(localStorage.getItem(SAVE_KEY));
  told.length = 0;
  let paints = el.paints;
  // a put onto a key that holds another art: the two change places
  click(el, 'data-put', 'frost:1');
  let keys = S.keysOf();
  want(keys[0] === 'frost' && keys[5] === 'lunge' && keys.slice(1, 5).join() === before.slice(1, 5).join(), `“put Frost Shard on key 1” left the keys ${keys.join()} — not Frost Shard and Lunge changed places`);
  want(told.join() === 'training', `a put told ${told.join() || 'nothing'} — not 'training' once`);
  want(el.paints === paints + 1, `a put drew the page ${el.paints - paints} times, not once`);
  let boxes = keyBoxes(el.html);
  want(boxes[0].art === 'frost' && boxes[5].art === 'lunge', `after the swap the page shows key 1 “${boxes[0].art}” and key 6 “${boxes[5].art}”`);
  // only the keys changed in the save on the device
  const savedAfter = JSON.parse(localStorage.getItem(SAVE_KEY));
  want(JSON.stringify(savedAfter.training.keys) === JSON.stringify(keys), 'the swap was not saved as it was made');
  savedAfter.training.keys = savedBefore.training.keys;
  for (const k of new Set([...Object.keys(savedBefore), ...Object.keys(savedAfter)])) want(JSON.stringify(savedBefore[k]) === JSON.stringify(savedAfter[k]), `a click on a key changed the save's “${k}”`);
  // a put of an art on no key, onto a full key: it takes the key, the one there goes to no key
  told.length = 0;
  click(el, 'data-put', 'push:3');
  keys = S.keysOf();
  want(keys[2] === 'push' && !keys.includes('rising'), `“put Force Push on key 3” left the keys ${keys.join()}`);
  want(putRows(el.html).get('rising')?.on === 'on no key', 'the art put off its key is not told “on no key”');
  // a × empties its key
  click(el, 'data-clear', 2);
  keys = S.keysOf();
  want(keys[1] === null && keyBoxes(el.html)[1].name === 'empty' && keyBoxes(el.html)[1].clearOff, `the × on key 2 left “${keys[1]}” (shown “${keyBoxes(el.html)[1].name}”)`);
  // a put onto an empty key moves the art there, and its old key is left empty
  click(el, 'data-put', 'frost:2');
  keys = S.keysOf();
  want(keys[1] === 'frost' && keys[0] === null, `“put Frost Shard on key 2” (empty) left the keys ${keys.join()} — not Frost Shard moved, key 1 left empty`);
  want(told.filter((r) => r === 'training').length === 3 && told.every((r) => r === 'training'), `three clicks told ${told.join()}`);
  // a click on anything else changes nothing
  told.length = 0;
  paints = el.paints;
  const still = localStorage.getItem(SAVE_KEY);
  click(el, null, null);
  click(el, 'data-art', 'lunge');
  click(el, 'data-key-slot', 3);
  click(el, 'data-master', 'warin');
  want(localStorage.getItem(SAVE_KEY) === still && !told.length && el.paints === paints, 'a click on no key or art button changed the save, told something, or drew the page');
  // the page draws itself again when the training changes from elsewhere (a lesson, heard while it is open)…
  paints = el.paints;
  const lesson = S.learnArt('edge');
  want(lesson && el.paints === paints + 1 && artRows(el.html).get('edge')?.state === 'learned', `a lesson learned with the page open: drawn ${el.paints - paints} times, Wind’s Edge shown “${artRows(el.html).get('edge')?.state}”`);
  // …and when his title changes (Wisdom passes Athleticism)
  paints = el.paints;
  S.addXp('wis', CONFIG.xpPerLevel * 9 + CONFIG.xpPerLevel * 10);
  want(S.titlePath() === 'wizard' && flat(block(el.html, 'data-ch-title') ?? '') === 'Wizard', `a title changed with the page open: the page reads “${flat(block(el.html, 'data-ch-title') ?? '')}” (title ${S.titlePath()})`);
  want(el.paints > paints, 'the page was not drawn again on a change of title');
  // …but not once it is shut
  disposeCharacter();
  paints = el.paints;
  S.setKey(5, 'edge');
  want(el.paints === paints, 'the page was drawn again after it was shut');
}

section('six keys full: a new art is learned onto no key, and told so');
{
  const learned = ['lunge', 'whirl', 'rising', 'firebolt', 'wild', 'frost'];
  seedMan({ lv: [9, 3, 9, 4, 2], mentor: 'basilia', held: 'dragic', learned });
  const el = pageElement();
  renderCharacter(el);
  const got = S.learnArt('push');
  want(got && got.key === null, `a seventh art learned with six keys full went on key ${got?.key}`);
  want(artRows(el.html).get('push')?.word === 'Learned · on no key' && putRows(el.html).get('push')?.on === 'on no key', 'the seventh art is not told “on no key”');
  disposeCharacter();
  checkPage('six keys full, a seventh art learned', { lv: [9, 3, 9, 4, 2], mentor: 'basilia', held: 'dragic', learned: [...learned, 'push'] });
}

// ---------- the keys set from the keyboard ----------
// Tab reaches the page's buttons and Enter or Space presses one (a <button>'s own click), but every key set draws
// the page afresh: the button he pressed is thrown away with the markup, and a browser lets the focus fall to the
// <body> — eleven Tabs back to where he was with two arts known, thirty with five. So the page gives it back.
// A stand-in page that knows its <button>s from the markup it is given (each with its data-*, disabled, focus(),
// blur() and :focus-visible), in a stand-in document whose activeElement they set: a markup replaced lets the
// focus fall to nothing, as a browser's falls to <body>. A key set "from the keyboard": the button focused, then
// the page's own click listener fed a click on it.
function focusingPage() {
  const doc = { activeElement: null, byKeys: true }; // byKeys: the last input was the keyboard's (a browser's modality)
  const el = { ownerDocument: doc, html: '', buttons: [], clicks: [] };
  Object.defineProperty(el, 'innerHTML', {
    get: () => el.html,
    set(v) {
      el.html = String(v);
      if (el.buttons.includes(doc.activeElement)) doc.activeElement = null;
      el.buttons = [...el.html.matchAll(/<button\b([^>]*)>/g)].map(([, attrs]) => {
        const b = { dataset: {}, disabled: /\sdisabled(?=[\s>]|$)/.test(attrs) };
        for (const [, name, value] of attrs.matchAll(/\sdata-([a-z-]+)="([^"]*)"/g)) b.dataset[camelOf(name)] = value;
        b.focus = () => {
          if (b.disabled) return;
          doc.activeElement = b;
          b.byKeys = doc.byKeys; // (a ring after the keys, none after a click)
        };
        b.blur = () => {
          if (doc.activeElement === b) doc.activeElement = null;
        };
        b.matches = (sel) => sel === ':focus-visible' && doc.activeElement === b && b.byKeys;
        b.closest = (sel) => ((sel === '[data-put]' && b.dataset.put) || (sel === '[data-clear]' && b.dataset.clear) ? b : null);
        return b;
      });
    },
  });
  el.contains = (node) => el.buttons.includes(node); // (a button of a markup replaced is in the page no more)
  el.querySelectorAll = (sel) => (sel === 'button' ? [...el.buttons] : []);
  el.querySelector = (sel) => {
    const m = /^\[data-(put|clear)="([^"]+)"\]$/.exec(sel);
    return m ? (el.buttons.find((b) => b.dataset[m[1]] === m[2]) ?? null) : null;
  };
  el.addEventListener = (type, fn) => type === 'click' && el.clicks.push(fn);
  return el;
}

section('a key set from the keyboard keeps his place: the focus goes back to the button pressed, or the next one on');
{
  seedMan({ lv: [6, 6, 3, 3, 2], mentor: 'warin', held: 'artificer', learned: ['lunge', 'whirl', 'crossbow'] });
  const el = focusingPage();
  const doc = el.ownerDocument;
  renderCharacter(el);
  const named = (b) => (b ? Object.entries(b.dataset).map(([k, v]) => `[data-${k}="${v}"]`).join('') : 'nothing');
  // where the focus is owed after a key set: the button pressed, drawn afresh — or, as it is disabled now (his art
  // is on that key; the key is empty), the next button on from it that is not (with none after it, the last before)
  const owed = (sel) => {
    const keys = el.buttons.filter((b) => b.dataset.put || b.dataset.clear);
    const at = keys.indexOf(el.querySelector(sel));
    return keys.slice(at).find((b) => !b.disabled) ?? keys.slice(0, at).reverse().find((b) => !b.disabled) ?? null;
  };
  const press = (sel, what) => {
    const b = el.querySelector(sel);
    if (!want(b && !b.disabled, `${what}: ${sel} is on the page and enabled`)) return;
    b.focus();
    for (const fn of el.clicks) fn({ target: b });
    const now = doc.activeElement;
    want(!!now && el.contains(now) && !now.disabled, `${what}: no button of the page holds the focus after the key set (it is on ${named(now)})`);
    want(now === owed(sel), `${what}: the focus is on ${named(now)}, not ${named(owed(sel))} (the button pressed or the next one on)`);
  };
  press('[data-put="crossbow:5"]', 'the Crossbow put on key 5');
  want(S.keysOf().join() === 'lunge,whirl,,,crossbow,', `the keys, after the Crossbow put on key 5: ${S.keysOf().join()}`);
  press('[data-clear="5"]', 'key 5 emptied');
  want(S.keysOf().join() === 'lunge,whirl,,,,', `the keys, after key 5 emptied: ${S.keysOf().join()}`);
  // the page's last button pressed: none on after it, the focus goes back to the last one before it
  const last = el.buttons.at(-1);
  const lastSel = last?.dataset.put ? `[data-put="${last.dataset.put}"]` : `[data-clear="${last?.dataset.clear}"]`;
  press(lastSel, `the page's last button (${lastSel})`);
  // a click of the MOUSE (a browser may focus the button, with no ring): the page leaves the focus as a browser
  // leaves it — on no button of the page
  doc.byKeys = false;
  const clicked = el.querySelector('[data-put="whirl:3"]');
  clicked.focus();
  for (const fn of el.clicks) fn({ target: clicked });
  want(S.keysOf()[2] === 'whirl', `a mouse click put Whirl on key ${S.keysOf().indexOf('whirl') + 1}, not 3`);
  want(!el.contains(doc.activeElement), `a mouse click: a button of the page was handed the focus (${named(doc.activeElement)})`);
  // …and the keys again
  doc.byKeys = true;
  press('[data-put="lunge:4"]', 'Lunge put on key 4');
  // as the panel shuts (panels.js close() → resetSettings() → disposeCharacter()), no button of the page keeps the
  // focus: a hidden one would still take a Space or an Enter pressed in the world
  const held = doc.activeElement;
  disposeCharacter();
  want(!(held && doc.activeElement === held), `the page shut: its button ${named(held)} still holds the focus`);
}

// ---------- the crown's word (panels.js crownText) ----------
section('the crown waits with his mentor, at his place; a King with none chooses one of the five first');
{
  for (const id of [null, ...MASTER_ORDER]) {
    seedMan({ lv: [20, 18, 17, 16, 3], mentor: id, held: id ? CONFIG.masters[id].path : null, learned: [], fields: CROWN_OWED });
    const said = crownText();
    const expect = id ? `The crown is earned. ${masterWho(id)} waits ${T.voiceOf(id).waitsAt} to set it on your head.` : 'The crown is earned. Choose a mentor among the five masters of the Brackenwood: your mentor will set it on your head.';
    want(said === expect, `the crown owed${id ? ` to ${masterWho(id)}’s squire` : ' to a King with no mentor'}: “${said}” — not “${expect}”`);
    plainSpeech([said], 'the crown’s word');
    want(!SECRET.test(said), `the crown's word names the workshop: “${said}”`);
  }
  seedMan({ lv: [20, 18, 17, 16, 3], mentor: 'warin', held: 'sword', learned: [], fields: CROWN_OWED });
  want(crownText() === 'The crown is earned. Sir Warin waits in the training yard to set it on your head.', `Sir Warin's squire is not told v5's sentence (the smoke suite reads it): “${crownText()}”`);
  // (Elder Oswin's squire is told where the new master waits, in his own voice's words)
  seedMan({ lv: [20, 18, 17, 16, 3], mentor: 'oswin', held: 'meric', learned: [], fields: CROWN_OWED });
  want(crownText() === `The crown is earned. Elder Oswin waits ${T.voiceOf('oswin').waitsAt} to set it on your head.` && /grove/.test(crownText()), `Elder Oswin's squire: “${crownText()}”`);
  seedMan({ lv: [18, 18, 18, 18, 18], mentor: 'idonea', held: 'wizard', learned: [], fields: { ...CROWN_OWED, arc: { crowned: '2026-12-06' } } });
  want(/^The realm has its King — crowned 6 Dec 2026\.$/.test(crownText()), `a crowned King: “${crownText()}”`);
  // (the road to the crown is counted over all FIVE virtues: 3 + 3 + 3 + 3 + 3 of King's levels, as config.js has them)
  seedMan({ lv: [3, 3, 3, 3, 3], learned: [] });
  want(crownText() === `The crown is not given — it is earned. 15 of ${CONFIG.ranks.at(-1).totalLevels} virtue levels won.`, `a Squire: “${crownText()}”`);
}

// ---------- How to Play (rules.js): the Five Virtues, the Five Masters, the Ascension, the keys ----------
// a share of his XP as an art's own line says it ("half", "four fifths") — any other, in a hundred
const SHARE = { 0.25: 'a quarter', 0.5: 'half', 0.75: 'three quarters', 0.8: 'four fifths' };
const shareWords = (x) => SHARE[x] ?? pct(x);
// whose mind How to Play names, and how (its strength is CONFIG.minds')
const MIND_NAMES = { rat: 'a rat’s', wolf: 'a wolf’s', bandit: 'a bandit’s', boar: 'the great boar’s', chief: 'the bandits’ chief’s' };
// the color each virtue's deeds wear on the journal's calendar (src/ui/ui.css .v-ath … .v-mnd)
const COLOR = { ath: 'red', int: 'blue', wis: 'yellow', inf: 'purple', mnd: 'green' };
function checkRules(where) {
  const html = rulesHtml();
  // the whole sheet: no hole in it, and nothing of the rules that are gone (Plain Speech's period words and the
  // workshop's secret are for the masters' section below — the rest of the sheet speaks of calendars and phones,
  // and of a knock at a neighbor's door)
  for (const t of readable(html)) {
    if (HOLE.test(t)) faults.push(`${where}: a hole — ${t}`);
    if (STALE.test(t)) faults.push(`${where}: words of the rules that are gone (“${STALE.exec(t)[0]}”) — ${t}`);
  }
  const sheet = flat(html);

  // ----- the Five Virtues: each named, what real deeds train it and whose arts it grows; the ranks over all five -----
  want(/<h2>The Five Virtues<\/h2>/.test(html), `${where}: How to Play has no “The Five Virtues”`);
  want(sheet.includes(`${listOf(KEYS.map((k) => STAT_NAMES[k]))} — each starts at level 1, and the next level always costs ${CONFIG.xpPerLevel} × your current level in XP`), `${where}: the five virtues are not named, each from level 1 at ${CONFIG.xpPerLevel} × the level`);
  const virtueRows = [...html.matchAll(/data-rules-virtue="(\w+)"/g)].map((m) => m[1]);
  want(virtueRows.join() === KEYS.join(), `${where}: the virtues' rows are ${virtueRows.join(', ')} — not the five`);
  for (const k of KEYS) {
    const row = flat(block(html, `data-rules-virtue="${k}"`) ?? '');
    const path = PATH_ORDER.find((id) => VIRTUE(id) === k);
    // (what trains it is paths.js's own word for it: what follows "It grows with <Virtue>: ")
    const deeds = PATHS[path].grows.split(': ').slice(1).join(': ').replace(/\.$/, '');
    want(PATHS[path].grows.startsWith(`It grows with ${STAT_NAMES[k]}: `) && deeds.length > 8, `${where}: paths.js no longer says what ${STAT_NAMES[k]} grows with in the words How to Play reads (“${PATHS[path].grows}”)`);
    want(row === `${STAT_NAMES[k]} ${deeds} · grows the ${PATHS[path].name}’s arts`, `${where}: ${STAT_NAMES[k]}'s row reads “${row}”`);
  }
  want(sheet.includes('Your rank comes from the total of all five, and the Coronation comes the moment the crown is earned'), `${where}: the rank is not told as the total of all five virtues`);
  for (const [i, r] of CONFIG.ranks.entries()) want(html.includes(`<div class="kv"><span>${r.title}</span><span class="v">${i === 0 ? 'where everyone starts' : `${r.totalLevels} virtue levels`}</span></div>`), `${where}: the rank of ${r.title} is not told at ${r.totalLevels} virtue levels`);
  const king = CONFIG.ranks.at(-1);
  want(sheet.includes(`${king.title} at ${king.totalLevels} levels is the Coronation itself`), `${where}: the Coronation is not told at ${king.totalLevels} levels`);
  // the journal's colors: every virtue has one, Mindfulness green among them
  want(KEYS.every((k) => COLOR[k]) && sheet.includes(`color of the virtue it trains: ${KEYS.map((k) => `${STAT_NAMES[k]} ${COLOR[k]}`).join(', ')} (`), `${where}: the calendar's colors are not told for all five virtues (${KEYS.map((k) => `${STAT_NAMES[k]} ${COLOR[k]}`).join(', ')})`);

  // ----- the Five Masters -----
  const part = block(html, 'data-rules-paths');
  if (!want(part, `${where}: How to Play has no Five Masters section`)) return;
  const texts = readable(part);
  const text = flat(part);
  plainSpeech(texts, where);
  for (const t of texts) if (SECRET.test(t)) faults.push(`${where}: the workshop told to every reader (“${SECRET.exec(t)[0]}”) — ${t}`);
  for (const t of texts) if (V5.test(t)) faults.push(`${where}: v5's words (“${V5.exec(t)[0]}”) — ${t}`);
  const C = CONFIG.paths;
  want(/<h2>The Five Masters<\/h2>/.test(part) && text.includes('Five masters live in the Brackenwood'), `${where}: the masters are not headed and counted as five`);
  // the five masters, each with his kind and where he trains (the masters' own words), never the workshop
  const masterRows = [...part.matchAll(/data-rules-master="(\w+)"/g)].map((m) => m[1]);
  want(masterRows.join() === MASTER_ORDER.join() && masterRows.length === 5, `${where}: the masters' rows are ${masterRows.join(', ')} — not the five (${MASTER_ORDER.join(', ')})`);
  for (const id of MASTER_ORDER) {
    const row = block(part, `data-rules-master="${id}"`);
    const path = CONFIG.masters[id].path;
    want(row && flat(row).includes(masterWho(id)) && flat(row).includes(`${an(PATHS[path].name)}, of ${STAT_NAMES[VIRTUE(path)]}`) && flat(row).includes(cap(T.homeOf(id))), `${where}: ${masterWho(id)}'s row (${row ? flat(row) : 'missing'})`);
    want(row && flat(row).endsWith(`· teaches ${DESIGN[path].teaches} only`), `${where}: ${masterWho(id)} is not told to teach ${DESIGN[path].teaches} only (${row ? flat(row) : 'missing'})`);
  }
  // each kind's arts counted from the table, each under its own master, and all of them together
  const taught = listOf(PATH_ORDER.map((id) => `${masterWho(MASTER_ORDER.find((q) => CONFIG.masters[q].path === id))} the ${PATHS[id].name.toLowerCase()}’s ${P.inWords(numbered(id).length)} ${DESIGN[id].counted}`));
  const total = PATH_ORDER.flatMap((id) => numbered(id)).length;
  // the kinds that grow with his RANK: those none of whose damaging pieces carries the weapon (arts.js damageOf) —
  // every kind but the cuts
  const hurts = (piece, out = []) => {
    if (Array.isArray(piece)) piece.forEach((x) => hurts(x, out));
    else if (piece && typeof piece === 'object') {
      if (typeof piece.dmg === 'number' && piece.dmg > 0) out.push(piece);
      for (const v of Object.values(piece)) if (v && typeof v === 'object') hurts(v, out);
    }
    return out;
  };
  const byRank = PATH_ORDER.filter((id) => {
    const pieces = hurts(ARTS.filter((a) => a.path === id).map((a) => a.does));
    return pieces.length > 0 && pieces.every((x) => !x.weapon);
  });
  want(byRank.join() === PATH_ORDER.filter((id) => id !== 'sword').join(), `the kinds whose arts carry no weapon are ${byRank.join(', ')} — not every kind but the swordsman's`);
  // the arts that last, and the arts that weigh a mind, as the rows have them
  const lastingNames = PATH_ORDER.flatMap((id) => lasting(id)).map((a) => a.name);
  const weigh = mindArts();
  const shares = [...new Set(weigh.map(UNDER))].sort((x, y) => x - y);
  const mindRule = shares
    .map((u, i) => {
      const names = weigh.filter((a) => UNDER(a) === u).map((a) => a.name);
      return i === 0 ? `${listOf(names)} work${names.length === 1 ? 's' : ''} only on a mind with less than ${shareWords(u)} of your XP` : `${listOf(names)} on one with less than ${shareWords(u)}`;
    })
    .join('; ');
  const strengths = Object.keys(MIND_NAMES).map((k, i) => `${MIND_NAMES[k]}${i === 0 ? ' is' : ''} ${thousands(CONFIG.minds[k])}`).join(', ');
  // the rules as a player reads them (DESIGN §1; The Five Virtues)
  const said = [
    [`At the rank of ${C.minRank} you choose ONE of them as your mentor: once, and for good`, 'a mentor chosen once, for good, at Squire'],
    ['Each master teaches ONLY their own kind of art', 'each master teaches only his own kind'],
    ['each will teach it to any squire', 'to any squire, his own or another’s'],
    [`— ${taught}, ${total} in all —`, `each kind's arts counted under its own master (six, twelve, six, eleven, six), ${total} in all`],
    ['taught once its OWN virtue reaches its level', 'each art by its own virtue'],
    [`reaches its level (${levelSpan()}; the Character page gives every art’s)`, 'the levels an art comes at, by a kind’s first art and its last'],
    [`strike ${pct(C.powerPerLevel)} harder`, `${pct(C.powerPerLevel)} a level`],
    [`Your title — ${listOf(PATH_ORDER.map((id) => PATHS[id].name), 'or')} — follows your strongest virtue`, 'the five titles, by the strongest virtue'],
    ['a tie keeps the title you hold', 'a tie keeps the title'],
    ['and so does your outfit', 'the outfit by the title'],
    ['on the Character page (Esc) you can put any art you know on any key', 'the keys set on the Character page'],
    // (the keys' own count — six, keysOf() — never the arts in a path, which may be more)
    [`Keys 1 to 6 carry any ${P.inWords(S.keysOf().length)} of the arts you have learned`, 'the keys’ count, as the keys are'],
    ['X takes up your spellcaster', 'X once a spell is known'],
    ['built at your mentor’s bench', 'devices at the mentor’s bench'],
    ['Your mentor also has work', 'the work from the mentor'],
    ['held by your mentor, at their own place', 'the crown from the mentor'],
    ['a King with no mentor chooses one first', 'a King with no mentor'],
    [`+${C.edge.Squire} as a Squire, +${C.edge.Knight} as a Knight, +${C.edge.Lord} as a Lord`, 'the edge by rank'],
    // (true of the table: `byRank`, above — every kind but the cuts carries no weapon)
    ['Cuts are the weapon in your hand plus your training', 'a cut is the weapon and his training'],
    ['your plain swing carries that training too. Every other kind of art grows with your rank instead.', 'every kind but the cuts grows with his rank'],
    // The Five Virtues — the hand's rule: any spell, at any rank, at config's share of its power and of its wait
    [`or from a bare hand, at any rank: it lands at ${pct(C.hands.power)} of its power, and is ready again in ${pct(C.hands.cooldown)} of the time`, 'a spell from a bare hand at any rank, with config’s two numbers'],
    ['The dragic’s arts and the meric’s need nothing in your hand', 'dark magic and the meric’s arts want nothing in the hand'],
    [`An art that lasts a while — ${listOf(lastingNames)} — is ended sooner by pressing its own key again`, 'a lasting art ended by its own key'],
    // …the weighing of minds: his whole XP, the share each art asks (its own row's), a few minds' strengths (config's)
    ['Some of the dragic’s arts work on a mind, and a mind has a strength of its own, counted in XP', 'a mind has an XP'],
    [`counted in XP: ${strengths}.`, 'the minds’ strengths, from CONFIG.minds'],
    ['Yours is every point of XP you have ever earned, all five virtues together — the Character page (Esc) gives the number', 'his XP is all of it, and where to read it'],
    [`${mindRule}.`, 'which arts take a mind under what share of his XP'],
    [`${artById('readmind').name} shows how a creature stands beside you before you try`, 'Read Mind tells it beforehand'],
    ['A neighbor’s mind, or a master’s, can be heard and spoken to, but never taken', 'a person’s mind is never taken'],
    // …the meric: the best outfit at every rank, and the most health (both config's)
    [`Health ${thousands(CONFIG.player.maxHp * C.health.meric)}, where every other title has ${CONFIG.player.maxHp}`, 'the Meric’s health'],
    ['The meric’s is the best at every rank, and the swordsman’s is next', 'the Meric’s outfit the best, the Swordsman’s next'],
    [`the ${artById('spark').name} (F with a spellcaster in hand, once you know a spell)`, 'the Spark'],
    [`the ${artById('falling').name} (F in the air, once you know the ${artById('rising').name})`, 'the Falling Cut'],
    [`raised by your mentor for ${an(CONFIG.arc.militia.rank)} whom ${CONFIG.arc.militia.friends} neighbors know by name · up to ${CONFIG.arc.militia.max} stand with you`, 'the militia'],
  ];
  for (const [words, what] of said) want(text.includes(words), `${where}: ${what} is not told (“${words}”)`);
  // every title's outfit by rank, a row each — and the meric's health told in the Meric's own row, and no other
  const outfitRows = [...part.matchAll(/data-rules-outfit="(\w+)"/g)].map((m) => m[1]);
  want(outfitRows.join() === PATH_ORDER.join(), `${where}: the outfits' rows are ${outfitRows.join(', ')} — not the five`);
  for (const id of PATH_ORDER) {
    const row = flat(block(part, `data-rules-outfit="${id}"`) ?? '');
    want(row.includes(`Outfit turns aside ${C.armor[id].map(pct).join(' / ')} of a blow`), `${where}: the ${PATHS[id].name}'s outfit is not told as ${C.armor[id].map(pct).join(' / ')}`);
    want(/\bHealth \d/.test(row) === (id === 'meric'), `${where}: the ${PATHS[id].name}'s row ${id === 'meric' ? 'does not tell' : 'tells'} a health of its own`);
  }
  for (const id of ['wolves', 'boar', 'bandits']) want(text.includes(`work for ${an(CONFIG.arc[id].rank)} · ${CONFIG.arc[id].pay} coins · the wise way (Wisdom ${CONFIG.arc[id].wits})`), `${where}: the ${id}' work is not told from config`);
  want(text.includes(`${FOCUS_ORDER.map((f) => FOCI[f].name.toLowerCase())[0]} (quick)`), `${where}: the spellcasters are not named from paths.js`);
  // the keys' rows
  const keys = keysHtml();
  const row = (k) => flat(keys.match(new RegExp(`<div class="kv"><span><b>${k}</b></span><span class="v">([\\s\\S]*?)</span></div>`))?.[1] ?? '');
  const f = row('left click or F');
  want(f.includes(`cast a ${artById('spark').name}`) && f.includes(`the ${artById('falling').name}`) && f.includes(`once you know the ${artById('rising').name}`), `${where}: the F row (“${f}”)`);
  const n = row('1 to 6');
  want(n.includes('Character page') && n.includes(`the ${P.inWords(S.keysOf().length)} arts you carry`) && n.includes('an art that lasts is ended by its own key'), `${where}: the 1 to 6 row (“${n}”)`);
  const x = row('X');
  want(x.startsWith('once you know a spell') && x.includes(FOCUS_ORDER.map((id) => FOCI[id].name.toLowerCase()).join(', ')) && x.endsWith('with no spellcaster in hand, a spell is thrown from your bare hand'), `${where}: the X row (“${x}”)`);
  plainSpeech([f, n, x], `${where} (keys)`);
  // every number in the section is one config.js or paths.js gives
  const allowed = new Set(['1', '6']); // (the keys 1 to 6)
  const add = (...ns) => ns.forEach((v) => allowed.add(String(v)));
  for (const a of ARTS) add(a.level);
  add(total, Math.round(C.powerPerLevel * 100), Math.round(C.hands.power * 100), Math.round(C.hands.cooldown * 100), CONFIG.arc.militia.friends, CONFIG.arc.militia.max);
  for (const id of PATH_ORDER) C.armor[id].forEach((k) => add(Math.round(k * 100)));
  for (const r of Object.keys(STEP)) add(C.edge[r]);
  for (const id of ['wolves', 'boar', 'bandits']) add(CONFIG.arc[id].pay, CONFIG.arc[id].wits);
  for (const k of Object.keys(MIND_NAMES)) add(CONFIG.minds[k]);
  add(CONFIG.player.maxHp, Math.round(CONFIG.player.maxHp * C.health.meric));
  for (const u of shares) add(Math.round(u * 100)); // (a share with no words of its own is told in a hundred)
  for (const t of [...texts, f, n, x]) for (const v of numbersIn(t)) if (!allowed.has(v)) faults.push(`${where}: the number ${v} comes from nowhere — ${t}`);
  for (const t of [f, n, x]) if (/Sir Warin|your path/.test(t)) faults.push(`${where}: a key's row keeps v5's words — ${t}`);
}
section('How to Play: the Five Virtues, the Five Masters, the Ascension and the keys');
checkRules('How to Play');

// ---------- every number follows config.js and paths.js ----------
section('again, with config.js’s and paths.js’s numbers re-tuned: every number on the pages follows them');
{
  const kept = structuredClone({ paths: CONFIG.paths, arc: CONFIG.arc, minds: CONFIG.minds, xp: CONFIG.xpPerLevel });
  const keptLevels = ARTS.map((a) => a.level);
  const keptFoci = FOCUS_ORDER.map((id) => FOCI[id].power);
  const keptRanks = CONFIG.ranks.map((r) => r.totalLevels);
  // (each rank a level sooner: every man above keeps his rank, and every count to the next one changes)
  CONFIG.ranks.forEach((r) => r.totalLevels > 0 && (r.totalLevels -= 1));
  CONFIG.xpPerLevel = kept.xp + 10; // (his whole XP is counted with it)
  CONFIG.paths.powerPerLevel = 0.07;
  for (const id of PATH_ORDER) CONFIG.paths.armor[id] = CONFIG.paths.armor[id].map((k) => Math.round((k + 0.03) * 100) / 100);
  CONFIG.paths.edge = { Peasant: 0, Squire: 2, Knight: 3, Lord: 5, King: 6 };
  CONFIG.paths.rankPower = { Peasant: 1, Squire: 1.1, Knight: 1.7, Lord: 2.3, King: 2.9 };
  CONFIG.paths.hands = { power: 0.65, cooldown: 0.45 }; // (the hand's rule: both its numbers)
  CONFIG.paths.health = { meric: 1.4 }; // (a Meric's health: 28, "40% more")
  CONFIG.minds = { ...CONFIG.minds, rat: 12, wolf: 450, bandit: 5500, boar: 7000, chief: 21000 };
  CONFIG.arc.militia = { ...CONFIG.arc.militia, friends: 9, max: 7 };
  CONFIG.arc.wolves = { ...CONFIG.arc.wolves, pay: 65, wits: 5 };
  FOCI.wand.power = 0.85;
  // every numbered art a level later (a kind's first art and its last with them) — and the share of his XP two
  // of the mind arts ask: Dominion a quarter, the Aura Blast three quarters (How to Play reads the rows)
  for (const a of ARTS) if (typeof a.slot === 'number') a.level += 1;
  const thrall = artById('dominate').does.find((d) => typeof d.under === 'number');
  const aura = artById('aura').does.find((d) => typeof d.under === 'number');
  const keptUnder = [thrall.under, aura.under];
  thrall.under = 0.25;
  aura.under = 0.75;
  for (const m of MEN) checkPage(`${m.name} (re-tuned)`, seedMan(m));
  checkRules('How to Play (re-tuned)');
  [thrall.under, aura.under] = keptUnder;
  Object.assign(CONFIG.paths, kept.paths);
  Object.assign(CONFIG.arc, kept.arc);
  CONFIG.minds = kept.minds;
  CONFIG.xpPerLevel = kept.xp;
  CONFIG.ranks.forEach((r, i) => (r.totalLevels = keptRanks[i]));
  ARTS.forEach((a, i) => (a.level = keptLevels[i]));
  FOCUS_ORDER.forEach((id, i) => (FOCI[id].power = keptFoci[i]));
}

// ---------- the keys are six, however many arts a path holds ----------
// The number of arts the keys carry is the keys' own (state.js KEY_SLOTS: six, keysOf()), never the number
// of arts in a path — three of the five kinds hold six, as the keys do. So one more art is put in every path (a
// copy of its last, at a level of its own), How to Play is read again — seven cuts, thirteen spells, the keys
// still six — and the guide's sentence on the keys is read in build-guide.py: its count must not be made from
// a path's arts.
section('again, with one more art in every path: How to Play counts each kind afresh, and the keys keep their own six');
{
  const before = Object.fromEntries(PATH_ORDER.map((id) => [id, P.artsOf(id).length]));
  const added = PATH_ORDER.map((id) => {
    const last = numbered(id).at(-1);
    return { ...last, id: `seventh-${id}`, name: `Seventh ${PATHS[id].name} Art`, slot: last.slot + 1, level: last.level + 2, lesson: [...last.lesson] };
  });
  ARTS.push(...added);
  want(PATH_ORDER.every((id) => P.artsOf(id).length === before[id] + 1) && S.keysOf().length === 6, `the added arts did not take: ${PATH_ORDER.map((id) => P.artsOf(id).length)} a path, ${S.keysOf().length} keys`);
  checkRules('How to Play (one more art in every path)');
  ARTS.splice(ARTS.length - added.length, added.length);
  const guide = readFileSync(new URL('../build-guide.py', import.meta.url), 'utf8');
  const keys = /Keys \*\*1 to 6\*\* carry any \{(\w+)\} of the arts you have learned, from any kind, shown as \{(\w+)\} tiles/.exec(guide);
  const made = keys ? new RegExp(`^${keys[1]} = ([^#\n]*)`, 'm').exec(guide)?.[1].trim() : null;
  want(keys && keys[1] === keys[2] && made && !/arts/.test(made), `the guide's keys (build-guide.py) carry a count made from a path's arts: {${keys?.[1]}} = ${made}`);
}

// ---------- nothing reads what is gone ----------
section('nothing reads CONFIG.knight, the save’s `path`, the old rule of the hand, or a v5 name that is gone');
{
  const mine = (reads) => reads.filter((line) => MINE.test(line));
  for (const line of mine(knightReads)) faults.push(`CONFIG.knight read at ${line.trim()}`);
  for (const line of mine(pathReads)) faults.push(`the save's “path” read at ${line.trim()}`);
  // and in the words of the files themselves (a branch no page above reached is read here too)
  const GONE = ['getPath', 'pathId', 'pathLevel', 'canChoosePath', 'choosePath', 'artLearned', 'getArc'];
  for (const file of ['character.js', 'rules.js', 'panels.js']) {
    const code = readFileSync(new URL(`../../src/ui/${file}`, import.meta.url), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|[^:])\/\/.*$/gm, '$1'); // (comments may name them)
    for (const name of GONE) if (new RegExp(`\\b${name}\\b`).test(code)) faults.push(`src/ui/${file} still names ${name}, which state.js no longer has`);
    if (/CONFIG\s*\.\s*knight\b/.test(code)) faults.push(`src/ui/${file} still reads CONFIG.knight`);
    if (/\bpathPower\(\s*\)/.test(code)) faults.push(`src/ui/${file} asks pathPower() of no path (every art strikes by its own virtue)`);
    if (/\b(?:getState\(\)|state)\.path\b/.test(code)) faults.push(`src/ui/${file} reads the save's v5 “path”`);
    // The Five Virtues: the hand's rule is CONFIG.paths.hands { power, cooldown } — handsFrom / handsPower are gone,
    // and so is the sorcerer (a table keyed by it would find nothing for the dragic or the meric)
    if (/\bhands(?:From|Power)\b/.test(code)) faults.push(`src/ui/${file} still reads CONFIG.paths.handsFrom / handsPower, which config.js no longer has`);
    if (/sorcerer/i.test(code)) faults.push(`src/ui/${file} still names the sorcerer, who is no kind of his own`);
  }
  // …and every virtue has its bar's color on the Character page (src/ui/character.css): Mindfulness among them
  const css = readFileSync(new URL('../../src/ui/character.css', import.meta.url), 'utf8');
  for (const k of KEYS) if (!css.includes(`.ch-virtue.v-${k} .ch-v-bar i`)) faults.push(`src/ui/character.css has no bar color for ${STAT_NAMES[k]} (.ch-virtue.v-${k})`);
  console.log(`  CONFIG.knight read ${knightReads.length} times in all, ${mine(knightReads).length} of them by these pages; the save's “path” ${mine(pathReads).length}`);
}

if (faults.length) {
  console.log(`\n${faults.length} FAULT${faults.length === 1 ? '' : 'S'}:`);
  for (const f of faults.slice(0, 60)) console.log(`  ✗ ${f}`);
  if (faults.length > 60) console.log(`  … and ${faults.length - 60} more`);
  process.exit(1);
}
console.log(`\nall good (${checks.toLocaleString()} checks, and Plain Speech on every line): the Character page, the crown’s word and How to Play hold to the Five Virtues`);
