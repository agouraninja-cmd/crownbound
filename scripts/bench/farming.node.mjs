// The farming rules (src/state/farming.js) checked in plain node: `node scripts/bench/farming.node.mjs`.
// Run it after touching a rule, a lesson or a case. It reads every line Roger teaches and every call
// the hand is asked to make: each job has its three rules; every line is within the speech box's two
// rows (118 letters) and every reply within 64; every case has exactly one right answer; a "leave it
// today" case has a case of the same job to follow it; nothing is spelled the British way, names a
// year, or holds a hole; and the dice (drawCall) only ever ask what has been taught, give the same
// case for the same day, ask the rule taught today, and never leave the field two days running.
import { RULES, FARMING_JOBS, rulesOf, lessonDue, drawCall, judgeCall, ruleById, caseOf, JOB_WORDS } from '../../src/state/farming.js';

const faults = [];
const fail = (m) => faults.push(m);
const LINE = 118;
const REPLY = 64;
const BRITISH = /\b(colour|neighbour|honour|labour|grey|mould|centre|favour|travell|plow)\b/i; // (the game says "plough", and "gray", "mold")
const BAD = /undefined|\bNaN\b|\{|\}|\b1[0-9]{3}\b|century|England|medieval/;
const lines = [];
const line = (where, s, max = LINE) => {
  lines.push(s);
  if (typeof s !== 'string' || !s.trim()) return fail(`${where}: an empty line`);
  if (s.length > max) fail(`${where}: ${s.length} letters (over ${max}): ${s}`);
  if (BRITISH.test(s)) fail(`${where}: British spelling: ${s}`);
  if (BAD.test(s)) fail(`${where}: a hole, a year or a country: ${s}`);
  if (/\bthee\b|\bthou\b|\bthy\b/i.test(s)) fail(`${where}: old speech: ${s}`);
};

if (FARMING_JOBS.join() !== 'till,sow,tend,reap') fail('the jobs are not till, sow, tend, reap');
const ids = new Set();
for (const job of FARMING_JOBS) {
  if (rulesOf(job).length !== 3) fail(`${job}: ${rulesOf(job).length} rules (three are taught, one a crop)`);
  if (!JOB_WORDS[job]) fail(`${job}: no words for it`);
}
for (const r of RULES) {
  const at = `rule ${r.id}`;
  if (ids.has(r.id)) fail(`${at}: its id twice`);
  ids.add(r.id);
  if (!FARMING_JOBS.includes(r.job)) fail(`${at}: job ${r.job}`);
  line(`${at} name`, r.name, 44);
  line(`${at} mistake`, r.mistake, 44);
  if (r.lesson.length < 3 || r.lesson.length > 5) fail(`${at}: a lesson of ${r.lesson.length} lines`);
  r.lesson.forEach((s, i) => line(`${at} lesson ${i}`, s));
  if (r.fix.length !== 2) fail(`${at}: its fix is ${r.fix.length} lines (two: what is wrong, and that he puts it right)`);
  r.fix.forEach((s, i) => line(`${at} fix ${i}`, s));
  if (r.cases.length < 2) fail(`${at}: ${r.cases.length} case (the signs must differ from day to day)`);
  const caseIds = new Set();
  let bads = 0;
  for (const c of r.cases) {
    const cat = `${at} case ${c.id}`;
    if (caseIds.has(c.id)) fail(`${cat}: its id twice`);
    caseIds.add(c.id);
    if (!c.signs.length || c.signs.length > 3) fail(`${cat}: ${c.signs.length} signs`);
    c.signs.forEach((s, i) => line(`${cat} sign ${i}`, s));
    if (c.options.length < 2 || c.options.length > 3) fail(`${cat}: ${c.options.length} options`);
    c.options.forEach((o, i) => line(`${cat} option ${i}`, o.say, REPLY));
    const oks = c.options.filter((o) => o.ok);
    if (oks.length !== 1) fail(`${cat}: ${oks.length} right answers`);
    if (c.options.some((o) => o.ok && o.bad)) fail(`${cat}: an answer both right and wrong`);
    if (c.options.some((o) => o.rest && !o.ok)) fail(`${cat}: "rest" on an answer that is not the right one`);
    if (!c.right?.length) fail(`${cat}: nothing said when he is right`);
    (c.right ?? []).forEach((s, i) => line(`${cat} right ${i}`, s));
    const mehs = c.options.filter((o) => !o.ok && !o.bad);
    if (mehs.length && !c.meh?.length) fail(`${cat}: a harmless wrong answer with nothing said of it`);
    if (!mehs.length && c.meh) fail(`${cat}: words for a harmless wrong answer it does not have`);
    if (mehs.length && oks[0]?.rest) fail(`${cat}: a harmless wrong answer where the field must be left`);
    (c.meh ?? []).forEach((s, i) => line(`${cat} meh ${i}`, s));
    bads += c.options.filter((o) => o.bad).length;
    // the right answer is not always the first, nor the longest: nothing to learn from its place
    c.options.forEach((o, i) => {
      const j = judgeCall(r, c, i);
      if (!j || j.result !== (o.ok ? 'right' : o.bad ? 'bad' : 'meh')) fail(`${cat}: option ${i} judged ${j?.result}`);
      if (j && j.rest !== !!oks[0]?.rest) fail(`${cat}: option ${i} rest ${j.rest}`);
    });
    if (caseOf(r, c.id) !== c) fail(`${cat}: caseOf does not find it`);
  }
  if (!bads) fail(`${at}: no answer breaks it`);
  if (!r.cases.some((c) => !c.options.some((o) => o.ok && o.rest))) fail(`${at}: every case leaves the field (nothing could follow a day of rest)`);
  if (ruleById(r.id) !== r) fail(`${at}: ruleById does not find it`);
}
// no line said twice (a lesson is said once)
const seen = new Map();
for (const s of lines) seen.set(s, (seen.get(s) ?? 0) + 1);
for (const [s, n] of seen) if (n > 1) fail(`said ${n} times: ${s}`);

// where the right answer stands: not always first
const firsts = RULES.flatMap((r) => r.cases).filter((c) => c.options[0].ok).length;
const all = RULES.flatMap((r) => r.cases).length;
if (firsts === all) fail('the right answer is always the first');

// ---------- the lessons, one a crop ----------
for (const job of FARMING_JOBS) {
  const rules = rulesOf(job);
  const taught = {};
  for (let crop = 0; crop < 5; crop++) {
    const due = lessonDue(job, taught, crop);
    const want = crop < rules.length ? rules[crop] : null;
    if (due !== want) fail(`${job}, crop ${crop}: lesson due ${due?.id}, wanted ${want?.id}`);
    if (due) {
      if (lessonDue(job, { ...taught, [due.id]: '2026-01-01' }, crop) !== null) fail(`${job}, crop ${crop}: a second lesson in one crop`);
      taught[due.id] = '2026-01-01';
    }
  }
  if (lessonDue(job, { [rules[0].id]: null }, 0) !== rules[0]) fail(`${job}: a rule "taught" on no day counts as taught`);
  if (lessonDue(job, JSON.parse('{"__proto__": {"wet": "x"}}'), 0) !== rules[0]) fail(`${job}: a rule on the prototype counts as taught`);
}

// ---------- the dice ----------
let asked = 0;
const hit = new Set();
for (const job of FARMING_JOBS) {
  const rules = rulesOf(job);
  if (drawCall(job, { taught: {}, date: '2026-12-12' }) !== null) fail(`${job}: a call with nothing taught`);
  for (let n = 1; n <= rules.length; n++) {
    const taught = Object.fromEntries(rules.slice(0, n).map((r) => [r.id, '2026-01-01']));
    for (let d = 0; d < 400; d++) {
      const date = `2027-${String(1 + (d % 12)).padStart(2, '0')}-${String(1 + (d % 28)).padStart(2, '0')}`;
      for (const crops of [0, 1, 2, 7]) {
        const c = drawCall(job, { taught, date, crops });
        asked++;
        if (!c) {
          fail(`${job}, ${n} taught: no call on ${date}`);
          continue;
        }
        hit.add(`${c.rule.id}/${c.kase.id}`);
        if (!taught[c.rule.id]) fail(`${job}: asked ${c.rule.id}, not taught`);
        if (c.rule.job !== job) fail(`${job}: asked a rule of ${c.rule.job}`);
        const again = drawCall(job, { taught, date, crops });
        if (again.rule !== c.rule || again.kase !== c.kase) fail(`${job}: two cases for one day (${date})`);
        const after = drawCall(job, { taught, date, crops, rested: true });
        if (!after || after.kase.options.some((o) => o.ok && o.rest)) fail(`${job}: the field left two days running (${date})`);
      }
    }
    // the rule taught today is the one asked
    const fresh = rules[n - 1];
    const today = { ...Object.fromEntries(rules.slice(0, n - 1).map((r) => [r.id, '2026-01-01'])), [fresh.id]: '2027-03-03' };
    for (const crops of [0, 1, 2]) {
      const c = drawCall(job, { taught: today, date: '2027-03-03', crops });
      if (c?.rule !== fresh) fail(`${job}: taught ${fresh.id} today, asked ${c?.rule.id}`);
    }
  }
}
for (const r of RULES) for (const c of r.cases) if (!hit.has(`${r.id}/${c.id}`)) fail(`never asked in ${asked} calls: ${r.id}/${c.id}`);

if (faults.length) {
  console.log(`farming.node: NOT GOOD — ${faults.length} fault${faults.length === 1 ? '' : 's'}`);
  for (const f of faults) console.log('  ' + f);
  process.exit(1);
}
console.log(`farming.node: all good — ${RULES.length} rules, ${all} cases, ${lines.length} lines read, ${asked} calls drawn`);
