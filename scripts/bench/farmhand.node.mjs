// The farmer's hand, proved in plain node (a dev tool, not the game): `node scripts/bench/farmhand.node.mjs`.
// The save's rules for Roger's wheat field (src/state/state.js "the farm") over the rules he teaches
// (src/state/farming.js), and his words round them (src/folk/farmerTalk.js), each walked for real:
//   · a stranger: no lesson, no call; hired once (a line in the history), never twice;
//   · the lessons: one owed before each job is begun, one new rule each time the job comes round (crop by
//     crop), none once the job is under way; taught once;
//   · the call: owed once a job, before its first ridge; the same case all day; the rule taught today the
//     one asked; answered right (the work goes on — or, where the right call is to leave the field, the day
//     is used and paid a wage, the field stands as it stood, and tomorrow's call is not another "leave it");
//     wrong but harmless (nothing more); a rule broken (warned, once — the day lost where the field should
//     have been left); the SAME rule broken again (turned off: no job, no ridge worked, a line in the
//     history); another rule broken (a warning of its own, not a firing);
//   · turned off: the days served before he may ask, then taken back with his warnings standing;
//   · the pay: the day wage and the harvest's on a wage; nothing by the day and the share at harvest on a
//     share, less for every rule broken on that crop; terms struck only before a crop's first furrow;
//     a harvest counts the crop, clears its slips and its terms;
//   · NO XP, rank, streak or stamina from any of it, and no line of it in the history trains a virtue;
//   · saves this build did not write: the thatcher's meeting carried to the farmer, his roof dropped, every
//     farm field vetted (a rule that is none, a day that is none, a firing with no hiring, __proto__);
//   · the test world's `farm` and `farmer` commands;
//   · every script of Roger's talk and of the call, over every state that changes a line: each line within
//     118 letters and each reply within 64 with a twenty-letter name, no hole, nothing British.
// Exits 1 on any fault. Run it after touching state.js's farm, farming.js or farmerTalk.js.
import './ascent-dom.mjs';

const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const F = await import('../../src/state/farming.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { todayStr } = await import('../../src/state/dates.js');
const words = await import('../../src/folk/farmerTalk.js');

const faults = [];
let checks = 0;
const ok = (cond, what) => {
  checks++;
  if (!cond) faults.push(what);
};
// (a check that throws on a broken rule must not hide the faults already found: they are told first)
function report() {
  if (faults.length) {
    console.log(`farmhand.node: NOT GOOD — ${faults.length} fault${faults.length === 1 ? '' : 's'} in ${checks} checks`);
    for (const f of [...new Set(faults)].slice(0, 60)) console.log('  ' + f);
    process.exit(1);
  }
  console.log(`farmhand.node: all good — ${checks} checks`);
}
for (const kind of ['uncaughtException', 'unhandledRejection']) {
  process.on(kind, (e) => {
    faults.push(`the bench stopped on: ${e?.message ?? e}`);
    report();
  });
}
const day = (n) => new Date(2027, 2, 1 + n, 10, 0, 0); // a clock of our own: day n
const fresh = (edit) => {
  localStorage.removeItem(SAVE_KEY);
  S.loadState();
  if (edit) edit(S.getState());
  return S.getState();
};
const store = (save) => {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  S.loadState();
  return S.getState();
};
const snapshot = () => {
  const s = S.getState();
  return JSON.stringify({ stats: s.stats, rank: s.rank, streak: s.streak, stamina: s.stamina.current });
};
const finishJob = (now) => {
  let last = null;
  for (let row = 0; row < CONFIG.farm.rows; row++) last = S.workFarmRow(row, now) ?? last;
  return last;
};
const right = (call) => call.kase.options.findIndex((o) => o.ok);
const bad = (call) => call.kase.options.findIndex((o) => o.bad);
const meh = (call) => call.kase.options.findIndex((o) => !o.ok && !o.bad);
// the first day from `n` on which the call for today's job is a case that fits `want(call)`
function dayWhere(n, want) {
  for (let d = n; d < n + 400; d++) {
    const c = S.farmCall(day(d));
    if (c && want(c)) return d;
  }
  return -1;
}

// ---------- a stranger ----------
{
  const s = fresh();
  const before = snapshot();
  ok(S.farmStanding() === 'stranger', 'a blank save is no stranger to the field');
  ok(S.farmJob(day(0)) === 'till', 'a blank field does not want tilling');
  ok(S.farmLessonDue(day(0)) === null && S.farmCall(day(0)) === null, 'a stranger is owed a lesson or a call');
  ok(S.teachFarmRule('wet', day(0)) === false, 'a stranger is taught');
  ok(S.answerFarmCall(0, day(0)) === null, 'a stranger answers a call');
  ok(S.setFarmTerms('share', day(0)) === false, 'a stranger strikes terms');
  ok(S.hireFarmHand(day(0)) === true && S.farmStanding() === 'hand' && s.farm.hired === todayStr(day(0)), 'hiring does not make him a hand');
  ok(S.hireFarmHand(day(0)) === false, 'hired twice');
  ok(s.history.filter((h) => h.type === 'farm').length === 1 && s.history.at(-1).statTrained === null, 'hiring is not one history line that trains nothing');
  ok(snapshot() === before, 'hiring paid XP, rank, streak or stamina');
}

// ---------- the lessons, crop by crop, and the call ----------
{
  const s = fresh();
  const before = snapshot();
  const coins0 = s.coins;
  S.hireFarmHand(day(0));
  let d = 0;
  let paid = 0;
  for (let crop = 0; crop < 4; crop++) {
    for (const job of F.FARMING_JOBS) {
      // a job may take more than one day: the field may have to be left
      for (let tries = 0; tries < 5; tries++) {
        ok(S.farmJob(day(d)) === job, `crop ${crop}: the field wants ${S.farmJob(day(d))}, not ${job}`);
        const due = S.farmLessonDue(day(d));
        const wanted = tries === 0 && crop < 3 ? F.rulesOf(job)[crop] : null;
        ok(due === wanted, `crop ${crop} ${job}: lesson due ${due?.id}, wanted ${wanted?.id}`);
        if (due) {
          ok(S.farmCall(day(d)) === null, `${job}: a call before its lesson`);
          ok(S.teachFarmRule(due.id, day(d)) === true && S.teachFarmRule(due.id, day(d)) === false, `${job}: the rule not taught once`);
          ok(S.farmLessonDue(day(d)) === null, `${job}: a second lesson the same day`);
        }
        const call = S.farmCall(day(d));
        ok(!!call && call.rule.job === job && !!s.farm.taught[call.rule.id], `crop ${crop} ${job}: no call, or one not taught`);
        if (due) ok(call.rule === due, `${job}: taught ${due.id} today, asked ${call?.rule.id}`);
        ok(S.farmCall(day(d)) === call || (S.farmCall(day(d)).kase === call.kase), `${job}: two cases in one day`);
        const out = S.answerFarmCall(right(call), day(d));
        ok(out?.result === 'right', `${job}: the right answer judged ${out?.result}`);
        ok(S.farmCall(day(d)) === null && S.answerFarmCall(0, day(d)) === null, `${job}: a second call the same day`);
        if (out.rest) {
          ok(out.coins === CONFIG.farm.wage, `${job}: a day rightly left paid ${out.coins}`);
          paid += out.coins;
          ok(S.farmJob(day(d)) === null && s.farm.rested === true, `${job}: the field left, and still to be worked today`);
          ok(S.workFarmRow(0, day(d)) === null, `${job}: a ridge worked on a day the field was left`);
          ok(S.farmRowLooks(day(d)).join() === S.farmRowLooks(day(d + 1)).join(), `${job}: the field looks worked on a day it was left`);
          d++;
          const next = S.farmCall(day(d));
          ok(!!next && !next.kase.options.some((o) => o.ok && o.rest), `${job}: the field left two days running`);
          continue;
        }
        ok(out.coins === 0, `${job}: a call to work paid ${out.coins}`);
        // the work: half of it, a night, and the rest — no new call or lesson for a job under way
        for (let row = 0; row < 5; row++) S.workFarmRow(row, day(d));
        d++;
        ok(S.farmCall(day(d)) === null && S.farmLessonDue(day(d)) === null, `${job}: a call or a lesson for a job under way`);
        const done = finishJob(day(d));
        ok(done?.done && done.job === job && done.coins === (job === 'reap' ? CONFIG.farm.harvestPay : CONFIG.farm.wage) && done.terms === 'wage', `${job}: paid ${done?.coins}`);
        paid += done.coins;
        ok(S.farmJob(day(d)) === null, `${job}: more work the day it was finished`);
        d++;
        break;
      }
    }
    ok((s.farm.crops ?? 0) === crop + 1, `after crop ${crop}: ${s.farm.crops} crops counted`);
  }
  ok(S.farmTaught().length === 9 + 3, `four crops taught ${S.farmTaught().length} rules`);
  ok(s.coins === coins0 + paid, `coins ${s.coins - coins0}, paid ${paid}`);
  ok(snapshot() === before, 'four crops of field work paid XP, rank, streak or stamina');
  ok(s.history.every((h) => h.type !== 'farm' && h.type !== 'harvest' ? true : h.statTrained === null && !h.virtues), 'a farm line in the history trains a virtue');
  ok(s.history.filter((h) => h.type === 'harvest').length === 4 && s.history.filter((h) => h.type === 'harvest').every((h) => /Roger/.test(h.questText)), 'the harvests are not Roger’s in the history');
}

// ---------- wrong answers ----------
{
  const s = fresh();
  S.hireFarmHand(day(0));
  for (const r of F.RULES) S.teachFarmRule(r.id, day(0)); // (he knows it all)
  const before = snapshot();
  const coins0 = s.coins;
  // a harmless wrong answer: nothing more
  let d = dayWhere(1, (c) => meh(c) >= 0);
  let call = S.farmCall(day(d));
  let out = S.answerFarmCall(meh(call), day(d));
  ok(out.result === 'meh' && !out.rest && !S.farmWarnings().length && S.farmStanding() === 'hand' && !s.farm.slips, 'a harmless wrong answer warned him, or was counted against him');
  ok(S.farmJob(day(d)) === 'till', 'a harmless wrong answer cost him the day');
  finishJob(day(d));
  // (back to the stubble, a new day)
  const stubble = () => {
    Object.assign(s.farm, { stage: 0, done: [], part: {}, workedOn: null });
    delete s.farm.call;
    delete s.farm.rested;
  };
  // a rule broken where the field should have been left: warned, the day lost, no wage
  stubble();
  d = dayWhere(d + 1, (c) => c.rule.id === 'wet' && c.kase.options.some((o) => o.ok && o.rest));
  call = S.farmCall(day(d));
  out = S.answerFarmCall(bad(call), day(d));
  ok(out.result === 'warned' && out.rest && out.coins === 0, `ploughing wet: ${out.result}, rest ${out.rest}, coins ${out.coins}`);
  ok(S.farmWarnings().map((r) => r.id).join() === 'wet' && S.farmStanding() === 'hand' && s.farm.slips === 1, 'the warning not kept');
  ok(S.farmJob(day(d)) === null && S.workFarmRow(0, day(d)) === null, 'he worked on after ploughing wet');
  // another rule broken on a working day: a warning of its own, not a firing — and the work goes on
  stubble();
  d = dayWhere(d + 1, (c) => c.rule.id === 'deep');
  call = S.farmCall(day(d));
  out = S.answerFarmCall(bad(call), day(d));
  ok(out.result === 'warned' && !out.rest && S.farmStanding() === 'hand', `a second rule broken: ${out.result}`);
  ok(S.farmWarnings().map((r) => r.id).join() === 'wet,deep', 'two warnings not kept in the year’s order');
  ok(S.farmJob(day(d)) === 'till' && finishJob(day(d))?.done, 'warned on a working day, he could not work on');
  // the same rule broken again: turned off
  stubble();
  d = dayWhere(d + 1, (c) => c.rule.id === 'wet' && bad(c) >= 0);
  call = S.farmCall(day(d));
  out = S.answerFarmCall(bad(call), day(d));
  ok(out.result === 'fired' && S.farmStanding() === 'fired', `the same rule broken twice: ${out.result}`);
  ok(S.farmJob(day(d)) === null && S.farmJob(day(d + 1)) === null && S.workFarmRow(0, day(d + 1)) === null && S.workFarmStretch(0, 1, 0.5, day(d + 1)) === null, 'a man turned off worked the field');
  ok(S.farmCall(day(d + 1)) === null && S.farmLessonDue(day(d + 1)) === null, 'a man turned off is owed a call or a lesson');
  ok(s.history.at(-1).type === 'farm' && /Turned off/.test(s.history.at(-1).questText) && s.history.at(-1).statTrained === null, 'the firing is not in the history');
  // the days served
  for (let k = 0; k < CONFIG.farm.firedDays; k++) {
    const f = S.farmFired(day(d + k));
    ok(f?.rule?.id === 'wet' && f.daysLeft === CONFIG.farm.firedDays - k, `day ${k} of the firing: ${f?.daysLeft} left`);
    ok(S.farmAskBack(day(d + k)) === false, `taken back after ${k} days`);
  }
  const served = d + CONFIG.farm.firedDays;
  ok(S.farmFired(day(served)).daysLeft === 0 && S.farmAskBack(day(served)) === true, 'not taken back when the days were served');
  ok(S.farmStanding() === 'hand' && S.farmFired(day(served)) === null && S.farmAskBack(day(served)) === false, 'taken back twice, or not a hand');
  ok(S.farmWarnings().map((r) => r.id).join() === 'wet,deep', 'his warnings did not stand when he was taken back');
  ok(S.farmJob(day(served)) === 'till', 'taken back, the field has no work for him');
  // …and the same rule a third time turns him off again
  stubble();
  d = dayWhere(served, (c) => c.rule.id === 'wet' && bad(c) >= 0);
  out = S.answerFarmCall(bad(S.farmCall(day(d))), day(d));
  ok(out?.result === 'fired', `the same rule a third time: ${out?.result}`);
  ok(snapshot() === before, 'warnings and firings touched XP, rank, streak or stamina');
  ok(s.coins === coins0 + 2 * CONFIG.farm.wage, `coins moved by ${s.coins - coins0} over two tilled days and three broken rules`);
}

// ---------- wage and share ----------
{
  const s = fresh();
  S.hireFarmHand(day(0));
  for (const r of F.RULES) S.teachFarmRule(r.id, day(0));
  ok(S.farmTerms() === 'wage' && S.canSetFarmTerms(day(1)), 'a new hand is not on the wage, or may not strike terms on the stubble');
  ok(S.setFarmTerms('gold', day(1)) === false, 'terms that are neither');
  ok(S.setFarmTerms('share', day(1)) === true && S.farmTerms() === 'share' && S.farmShare() === CONFIG.farm.share.full, 'a share not struck');
  const coins0 = s.coins;
  let d = 1;
  let slips = 0;
  for (const job of F.FARMING_JOBS) {
    for (;;) {
      const call = S.farmCall(day(d));
      // break one rule on the sowing (a work case), keep the rest
      const breakIt = job === 'sow' && !slips && bad(call) >= 0 && !call.kase.options.some((o) => o.ok && o.rest);
      const out = S.answerFarmCall(breakIt ? bad(call) : right(call), day(d));
      if (breakIt) slips++;
      ok(out.coins === 0, `on a share, a call paid ${out.coins}`);
      if (out.rest) {
        d++;
        continue;
      }
      ok(S.canSetFarmTerms(day(d)) === false && S.setFarmTerms('wage', day(d)) === false, `${job}: terms changed after the first call`);
      const done = finishJob(day(d));
      ok(done.terms === 'share' && done.coins === (job === 'reap' ? CONFIG.farm.share.full - CONFIG.farm.share.perSlip * slips : 0), `${job} on a share paid ${done.coins}`);
      d++;
      break;
    }
  }
  ok(slips === 1 && s.coins === coins0 + CONFIG.farm.share.full - CONFIG.farm.share.perSlip, `a share less one slip paid ${s.coins - coins0}`);
  ok(S.farmTerms() === 'wage' && !s.farm.slips && s.farm.crops === 1, 'the harvest did not clear the crop’s terms and slips');
  ok(S.canSetFarmTerms(day(d - 1)) === false, 'terms struck on the harvest’s own day'); // (the field has been worked that day)
  ok(S.canSetFarmTerms(day(d)) === true, 'terms not to be struck on the next crop’s stubble');
  // a share never pays less than nothing
  s.farm.slips = 99;
  ok(S.farmShare() === 0, `a share of ${S.farmShare()} after 99 slips`);
}

// ---------- saves this build did not write ----------
{
  const base = () => JSON.parse(JSON.stringify(fresh()));
  let s = store({ ...base(), folk: { thatcher: { met: '2026-11-30', talk: [{ date: '2026-12-01', you: 'How is the roof?', them: 'Twelve courses down.' }] }, flaxwife: { met: '2026-11-29' } }, thatch: { begun: '2026-11-30' } });
  ok(S.folkMet('farmer') && !('thatcher' in s.folk) && !s.folk.farmer.talk && !('thatch' in s), 'the thatcher’s meeting not carried to the farmer, or his roof kept');
  ok(S.folkMet('flaxwife') && S.farmStanding() === 'stranger', 'the migration touched what was not his');
  s = store({ ...base(), folk: { thatcher: { met: '2026-11-30' }, farmer: { met: '2026-12-12', noticed: '2026-12-12' } } });
  ok(s.folk.farmer.met === '2026-12-12' && s.folk.farmer.noticed === '2026-12-12' && !('thatcher' in s.folk), 'a farmer already met was written over');
  s = store({ ...base(), folk: JSON.parse('{"__proto__": {"thatcher": {"met": "x"}}}') });
  ok(!S.folkMet('farmer'), 'a thatcher on the prototype became a farmer met');
  const odd = [
    [{ hired: 5 }, (f) => !f.hired && S.farmStanding() === 'stranger'],
    [{ hired: '2026-12-01', taught: { wet: '2026-12-01', nonsense: '2026-12-01', deep: 7, across: null } }, (f) => Object.keys(f.taught).join() === 'wet'],
    [{ hired: '2026-12-01', taught: 'all' }, (f) => JSON.stringify(f.taught) === '{}'],
    [{ hired: '2026-12-01', warned: JSON.parse('{"__proto__": {"wet": "2026-12-01"}, "ripe": "2026-12-02"}') }, (f) => Object.keys(f.warned).join() === 'ripe' && S.farmWarnings().length === 1],
    [{ hired: '2026-12-01', fired: { on: '2026-12-02', rule: 'nonsense' } }, (f) => !f.fired && S.farmStanding() === 'hand'],
    [{ hired: '2026-12-01', fired: { on: 'yesterday', rule: 'wet' } }, (f) => !f.fired],
    [{ fired: { on: '2026-12-02', rule: 'wet' }, terms: 'share' }, (f) => !f.fired && !f.terms && S.farmStanding() === 'stranger'],
    [{ hired: '2026-12-01', fired: { on: '2026-12-02', rule: 'wet' } }, (f) => f.fired?.rule === 'wet' && S.farmStanding() === 'fired'],
    [{ hired: '2026-12-01', terms: 'gold', crops: -2, slips: 'many', rested: 'yes', call: 'made' }, (f) => !f.terms && !('crops' in f) && !('slips' in f) && !f.rested && !f.call],
    [{ hired: '2026-12-01', terms: 'share', crops: 3, slips: 2, rested: true, call: { date: '2026-12-02', rule: 'wet', kase: 'fit', pick: 0, result: 'right' } }, (f) => f.terms === 'share' && f.crops === 3 && f.slips === 2 && f.rested === true && f.call.rule === 'wet'],
    [{ stage: 9, done: 'all', part: [] }, (f) => f.stage === 0 && Array.isArray(f.done) && !Array.isArray(f.part)],
  ];
  for (const [farm, good] of odd) {
    s = store({ ...base(), farm: { stage: 0, done: [], workedOn: null, part: {}, ...farm } });
    ok(good(s.farm), `a save with farm ${JSON.stringify(farm)} loaded as ${JSON.stringify(s.farm)}`);
    // …and the game goes on from it: every question of the field answered without a throw
    try {
      S.farmJob(day(3));
      S.farmLessonDue(day(3));
      S.farmCall(day(3));
      S.farmRowLooks(day(3));
      S.farmFired(day(3));
      S.farmShare();
    } catch (e) {
      ok(false, `a save with farm ${JSON.stringify(farm)} threw: ${e.message}`);
    }
  }
}

// ---------- Roger's words, over every state that changes a line ----------
{
  const LINE = 118;
  const REPLY = 64;
  const NAME = 'Bartholomew the Long'; // twenty letters
  const BRITISH = /\b(colour|neighbour|honour|labour|grey|mould|centre|favour|plow)\b/i;
  let lines = 0;
  const read = (where, s, max) => {
    lines++;
    if (typeof s !== 'string' || !s.trim()) return ok(false, `${where}: an empty line`);
    ok(s.length <= max, `${where}: ${s.length} letters (over ${max}): ${s}`);
    ok(!/undefined|NaN|\[object|null\b/.test(s), `${where}: a hole: ${s}`);
    ok(!BRITISH.test(s), `${where}: British: ${s}`);
    ok(!/\bthee\b|\bthou\b|\bthy\b/i.test(s), `${where}: old speech: ${s}`);
  };
  // A talk walked by a picker. At each line with a choice, every reply is taken in turn for the first `branch`
  // choices of a path; after that the LAST reply is taken (the leave-taking: "Goodbye", "Never mind"), so a
  // menu that comes round again is left. The script is run afresh for every path.
  async function walk(script, where, branch = 3) {
    const paths = [[]];
    let walked = 0;
    while (paths.length) {
      const path = paths.pop();
      let step = 0;
      let said = 0;
      const t = {
        say: async (who, line, opts = {}) => {
          if (++said > 400) throw new Error('a talk of more than 400 lines');
          read(`${where}: ${who || 'narrator'}`, line, LINE);
          if (opts.aside) read(`${where}: aside`, opts.aside, LINE);
          if (!opts.replies) return undefined;
          opts.replies.forEach((r) => read(`${where}: reply`, r, REPLY));
          if (opts.replies.length === 1) return 0;
          const k = step++;
          if (k < path.length) return path[k];
          if (k >= branch) return opts.replies.length - 1;
          for (let i = 1; i < opts.replies.length; i++) paths.push([...path.slice(0, k), i]);
          path.push(0);
          return 0;
        },
        pause: async () => {},
        wait: async () => null,
      };
      try {
        await script(t);
      } catch (e) {
        ok(false, `${where}: threw on path ${path.join(',')}: ${e.message}`);
      }
      walked++;
    }
    return walked;
  }
  const now = { hour: 13, wounded: false };
  // each state is set up afresh for every path through a script (a talk changes the save)
  const states = {
    stranger: () => fresh((s) => { s.name = NAME; }),
    met: () => fresh((s) => { s.name = NAME; s.folk = { farmer: { met: '2026-12-01' }, flaxwife: { met: '2026-12-01' } }; }),
    hand: () => { fresh((s) => { s.name = NAME; s.folk = { farmer: { met: '2026-12-01' } }; }); S.hireFarmHand(new Date()); },
    taught: () => { states.hand(); for (const r of F.RULES) S.teachFarmRule(r.id, new Date()); },
    warned: () => { states.taught(); const f = S.getState().farm; f.warned = Object.fromEntries(F.RULES.map((r) => [r.id, todayStr()])); f.crops = 12; f.slips = 2; },
    share: () => { states.taught(); S.setFarmTerms('share', new Date()); },
    underway: () => { states.taught(); S.getState().farm.done = [0, 1, 2]; },
    rested: () => { states.taught(); const f = S.getState().farm; f.workedOn = todayStr(); f.rested = true; f.call = { date: todayStr(), rule: 'wet', kase: 'sodden', pick: 0, result: 'right' }; },
    doneToday: () => { states.taught(); const f = S.getState().farm; f.workedOn = todayStr(); f.stage = 2; },
    fired: () => { states.taught(); const f = S.getState().farm; f.warned = { wet: todayStr() }; f.fired = { on: todayStr(), rule: 'wet' }; },
    firedServed: () => { states.fired(); S.getState().farm.fired.on = '2020-01-01'; },
  };
  // the picker replays a path from a FRESH state each time: wrap the script so the state is set first
  let talks = 0;
  for (const at of ['work', 'rest', 'afoot', 'door']) {
    for (const hour of [13, 23]) {
      const deep = at === 'work' && hour === 13 ? 3 : 1; // (every way through it once; elsewhere, each first choice)
      talks += await walk(async (t) => { states.stranger(); await words.introduce(t, { at, now: { ...now, hour } }); }, `introduce at ${at}, ${hour}h`, 3);
      for (const [name, set] of Object.entries(states)) {
        if (name === 'stranger') continue;
        talks += await walk(async (t) => { set(); await words.visit(t, { at, now: { ...now, hour } }); }, `visit (${name}) at ${at}, ${hour}h`, deep);
      }
    }
  }
  ok(talks > 500, `only ${talks} talks walked`);
  // an introduction to one who met the thatcher is a visit; one who is a hand already but never met him
  await walk(async (t) => { fresh((s) => { s.name = NAME; }); S.hireFarmHand(new Date()); await words.introduce(t, { at: 'work', now }); }, 'introduce (a hand already)');
  await walk(async (t) => { fresh(); await words.introduce(t, { at: 'work', now }); }, 'introduce (no name)');
  // the call: every case, every answer, a first offence and a second, on a wage and on a share, seen from both places
  for (const rule of F.RULES) {
    for (const kase of rule.cases) {
      for (const from of ['near', 'house']) {
        for (const prior of ['clean', 'warned']) {
          for (const terms of ['wage', 'share']) {
            for (let pick = 0; pick < kase.options.length; pick++) {
              // a day on which this very case is the call
              fresh((s) => { s.name = NAME; });
              S.hireFarmHand(new Date());
              const f = S.getState().farm;
              f.stage = F.FARMING_JOBS.indexOf(rule.job);
              // (he knows the job's every rule, this one taught today: so it is the one asked)
              f.taught = { ...Object.fromEntries(F.rulesOf(rule.job).map((r) => [r.id, '2026-01-01'])), [rule.id]: todayStr() };
              if (prior === 'warned') f.warned = { [rule.id]: '2026-01-01' };
              if (terms === 'share') f.terms = 'share';
              // (the dice pick among this rule's cases: turn the crop count until they land on this one)
              let found = false;
              for (let crops = 0; crops < 200 && !found; crops++) {
                f.crops = crops;
                found = S.farmCall()?.kase === kase;
              }
              if (!found) {
                // a "leave it" case never follows a rested day, but with rested unset every case must come up
                ok(false, `${rule.id}/${kase.id}: the dice never land on it`);
                continue;
              }
              const coins0 = S.getState().coins;
              let out = null;
              const t = {
                say: async (who, line, opts = {}) => {
                  read(`call ${rule.id}/${kase.id}: ${who || 'narrator'}`, line, LINE);
                  if (opts.aside) read(`call ${rule.id}/${kase.id}: aside`, opts.aside, LINE);
                  if (opts.replies) {
                    opts.replies.forEach((r) => read(`call ${rule.id}/${kase.id}: reply`, r, REPLY));
                    return pick;
                  }
                  return undefined;
                },
              };
              out = await words.theCall(t, { rule, kase }, { from });
              const o = kase.options[pick];
              const rest = kase.options.some((x) => x.ok && x.rest);
              const want = o.ok ? !rest : o.bad ? prior === 'clean' && !rest : true;
              ok(out.go === want, `call ${rule.id}/${kase.id} pick ${pick} (${prior}, ${terms}): go ${out.go}, wanted ${want}`);
              const stand = S.farmStanding();
              ok(stand === (o.bad && prior === 'warned' ? 'fired' : 'hand'), `call ${rule.id}/${kase.id} pick ${pick} (${prior}): he stands ${stand}`);
              ok(S.getState().coins - coins0 === (o.ok && rest && terms === 'wage' ? CONFIG.farm.wage : 0), `call ${rule.id}/${kase.id} pick ${pick} (${terms}): paid ${S.getState().coins - coins0}`);
            }
          }
        }
      }
    }
  }
  // the narrator's lines
  states.fired();
  read('turnedOff', words.turnedOff(), LINE);
  states.firedServed();
  read('turnedOff served', words.turnedOff(), LINE);
  for (const where of ['in', 'out']) {
    read('notHired', words.notHired(where), LINE);
    for (const job of F.FARMING_JOBS) read('lessonFirst', words.lessonFirst(job, where), LINE);
  }
  for (const job of F.FARMING_JOBS) {
    for (const terms of ['wage', 'share']) read('paid', words.paid(job, 20, terms), LINE);
    states.taught();
    S.getState().farm.stage = F.FARMING_JOBS.indexOf(job);
    read('fieldWaits', words.fieldWaits(), LINE);
  }
  states.rested();
  read('fieldWaits rested', words.fieldWaits(), LINE);
  for (const s of [words.STRANGER_SEEN, words.looks('work'), words.looks('rest'), words.turnsBack('door'), words.turnsBack('rest'), words.turnsBack('work'), words.befriended(), words.parting(13, 'work'), words.parting(23, 'door'), words.parting(18, 'rest')]) read('narrator', s, LINE);
  ok(lines > 3000, `only ${lines} lines of his were read`);
  console.log(`  (${lines} lines of Roger’s read)`);
}

// ---------- the test world's commands (src/proving/commands.js: `farm`, `farmer`) ----------
// (Their edits stand in the loaded save; commit() stores nothing outside the test world.)
{
  const { COMMANDS, Refusal } = await import('../../src/proving/commands.js');
  const pins = [];
  const game = { world: { farmer: { pin: (to, opts) => pins.push([to, opts?.at ?? null]) } } };
  const run = (line) => {
    const [name, ...args] = line.split(/\s+/);
    const command = COMMANDS.find((c) => c.name === name || c.also?.includes(name));
    if (!command) return `no such command: ${name}`;
    try {
      return command.run(args, game);
    } catch (e) {
      return e instanceof Refusal ? `refused: ${e.message}` : `threw: ${e.message}`;
    }
  };
  const s = fresh();
  const before = snapshot();
  const said = (line, has) => {
    const out = String(run(line));
    ok(!out.startsWith('threw') && !out.startsWith('no such') && out.includes(has), `“${line}” said “${out}” (wanted “${has}”)`);
    return out;
  };
  ok(!COMMANDS.some((c) => c.name === 'thatcher' || c.name === 'roof' || c.also?.includes('thatcher')), 'the thatcher’s commands are still in the table');
  said('farm', 'You are not Roger’s hand');
  said('farm teach', 'refused');
  said('farm call', 'refused');
  said('farm warn wet', 'refused');
  said('farm hire', 'takes you on');
  ok(S.farmStanding() === 'hand', '“farm hire” made no hand');
  said('farm hire', 'refused');
  said('farm call', 'refused'); // a lesson is owed first
  said('farm teach', 'Never plough wet ground');
  ok(!!s.farm.taught?.wet, '“farm teach” taught nothing');
  said('farm teach nonsense', 'refused');
  said('farm teach __proto__', 'refused');
  const shown = said('farm call', '1)');
  ok(shown.includes('2)'), `“farm call” showed no choices: ${shown}`);
  said('farm', 'Today’s call');
  said('farm call 9', 'refused');
  const call = S.farmCall();
  const good = said(`farm call ${right(call) + 1}`, 'Right.');
  ok(s.farm.call?.result === 'right' && good.includes('left today') === !!call.kase.options[right(call)].rest, `“farm call” kept ${JSON.stringify(s.farm.call)} (${good})`);
  said('farm call', 'refused'); // made already
  said('farm warn across', 'filling the furrows');
  ok(!!s.farm.warned?.across && S.farmStanding() === 'hand', '“farm warn” warned of nothing');
  said('farm fire', 'filling the furrows');
  ok(S.farmStanding() === 'fired' && s.farm.fired?.rule === 'across' && S.farmJob() === null, `“farm fire” left him ${S.farmStanding()}`);
  said('farm', 'Turned off the field');
  ok(S.farmAskBack() === false && S.farmStanding() === 'fired', 'turned off by “farm fire”, he was taken back at once');
  said('farm back', 'days are served');
  said('farm', 'Turned off the field');
  said('farm fresh', 'stranger to the field again');
  ok(S.farmStanding() === 'stranger' && !s.farm.taught && !s.farm.warned && !s.farm.fired, `“farm fresh” left ${JSON.stringify(s.farm)}`);
  said('farm back', 'refused');
  // the field itself, as before the farmer came: a job's name, finish, grow
  said('farm sow', 'next job: sow');
  ok(s.farm.stage === 1 && S.farmJob() === 'sow', '“farm sow” did not set the job');
  const coins = s.coins;
  said('farm finish', 'sow done');
  ok(s.coins === coins + CONFIG.farm.wage && S.farmJob() === null, `“farm finish” paid ${s.coins - coins}`);
  said('farm finish', 'refused');
  said('farm grow', 'Next job: tend');
  said('farm nonsense', 'refused');
  // Roger himself
  said('farmer out', 'fence');
  said('roger rest', 'bench');
  said('farmer in', 'inside');
  said('farmer free', 'own hours');
  ok(JSON.stringify(pins) === JSON.stringify([['out', 0], ['out', 'rest'], ['in', null], [null, null]]), `the farmer’s pins: ${JSON.stringify(pins)}`);
  said('farmer forget', 'refused');
  S.meetFolk('farmer', `Met ${CONFIG.folk.farmer.name}, the farmer by the wheat field`);
  said('farmer forget', 'no longer knows you');
  ok(!S.folkMet('farmer') && !s.history.some((h) => h.type === 'meeting'), '“farmer forget” forgot nothing, or left the meeting in the history');
  said('farmer dance', 'refused');
  ok(snapshot() === before, 'the test world’s farm commands paid XP, rank, streak or stamina');
}

report();
