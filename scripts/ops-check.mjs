// Checks the phone board's ops (src/account/ops.js) in plain node, in seconds:
//   node scripts/ops-check.mjs        (npm run ops-check)
//
// Every kind of op is done through the game's own state.js on a save in memory
// — a deed set, moved, renamed, done, taken down; the bounty and the campaign
// posted, refused over another, done and shared; the Epic; a deed left undone
// carried, made smaller and let go — with what each answers when it is done
// twice (`same`) or cannot be done (`why`). The game replays these very ops when
// they come from the phone (sync.js), so what passes here is what the game does.
//
// A few lines stand in for the browser: state.js wants a localStorage, and
// proving.js reads the page's address.
const store = new Map();
globalThis.location = { search: '', href: 'http://localhost/', protocol: 'http:' };
globalThis.sessionStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const { loadState, getState, deedsOn, unfinishedDeeds } = await import('../src/state/state.js');
const { applyOp, refOf, describeOp, whyNot } = await import('../src/account/ops.js');
const { todayStr } = await import('../src/state/dates.js');
const bad = [];
const want = (ok, what) => { if (!ok) bad.push(what); console.log(`${ok ? '  ok ' : 'FAIL '} ${what}`); };
loadState();
const today = todayStr();
const tomorrow = (() => { const d = new Date(); d.setDate(d.getDate() + 1); return todayStr(d); })();
const yesterday = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return todayStr(d); })();

let r = applyOp({ type: 'deed.add', date: today, text: 'Run', at: 600, mins: 30, where: 'the park', virtues: ['ath'] });
want(r.ok && r.result?.text === 'Run' && deedsOn(today).length === 1, 'deed.add today');
const ref = refOf(today, deedsOn(today)[0]);
want(ref.at === 600 && ref.text === 'Run', 'refOf');
want(!applyOp({ type: 'deed.add', date: yesterday, text: 'Old', at: 600, virtues: ['ath'] }).ok, 'deed.add yesterday refused');
r = applyOp({ type: 'deed.add', date: tomorrow, text: 'Study', at: 540, mins: 60, virtues: ['wis'] });
want(r.ok && deedsOn(tomorrow).length === 1, 'deed.add tomorrow');
r = applyOp({ type: 'deed.when', ref, at: 660, mins: 45, where: 'the track' });
want(r.ok && deedsOn(today)[0].at === 660 && deedsOn(today)[0].mins === 45 && deedsOn(today)[0].where === 'the track', `deed.when (${JSON.stringify(deedsOn(today)[0])})`);
// the old ref (at 600) still finds it by its words
r = applyOp({ type: 'deed.virtues', ref, virtues: ['ath', 'int'] });
want(r.ok && deedsOn(today)[0].virtues.join() === 'ath,int', 'deed.virtues by a stale ref');
want(!applyOp({ type: 'deed.done', ref: refOf(tomorrow, deedsOn(tomorrow)[0]) }).ok, 'deed.done on a later day refused');
const before = getState().coins;
r = applyOp({ type: 'deed.done', ref });
want(r.ok && r.result?.coins === 10 && r.result.first === true && getState().coins === before + 10 && r.result.gains.length === 2, `deed.done pays (${JSON.stringify(r.result)})`);
want(applyOp({ type: 'deed.done', ref }).same === true, 'deed.done twice is "same"');
want(applyOp({ type: 'deed.done', ref: { date: today, text: 'Never set', at: 0 } }).why === 'gone', 'deed.done of a deed not there is "gone"');
r = applyOp({ type: 'deed.add', date: today, text: 'No virtue', at: 720, mins: 15 });
want(r.ok, 'deed.add with no virtue');
want(applyOp({ type: 'deed.done', ref: refOf(today, r.result) }).why === 'virtue', 'deed.done with no virtue named refused');
want(applyOp({ type: 'deed.done', ref: refOf(today, r.result), virtues: ['inf'] }).ok, 'deed.done naming its virtue');
r = applyOp({ type: 'deed.remove', ref: refOf(tomorrow, deedsOn(tomorrow)[0]) });
want(r.ok && deedsOn(tomorrow).length === 0, 'deed.remove');
want(applyOp({ type: 'deed.remove', ref: { date: tomorrow, text: 'Study', at: 540 } }).same === true, 'deed.remove twice is "same"');
for (let i = 0; i < 5; i++) applyOp({ type: 'deed.add', date: tomorrow, text: `T${i}`, at: 480 + i * 60, virtues: ['ath'] });
want(applyOp({ type: 'deed.add', date: tomorrow, text: 'Sixth', at: 900, virtues: ['ath'] }).why === 'full', 'a full day refuses a sixth');

for (const kind of ['weekly', 'monthly']) {
  want(applyOp({ type: `${kind}.set`, text: 'Big thing' }).ok && getState().quests[kind].text === 'Big thing', `${kind}.set`);
  want(applyOp({ type: `${kind}.set`, text: 'Big thing' }).same === true, `${kind}.set again is "same"`);
  want(applyOp({ type: `${kind}.set`, text: 'Another' }).why === 'taken', `${kind}.set over another refused`);
  want(applyOp({ type: `${kind}.remove`, text: 'Big thing' }).ok && !getState().quests[kind].text, `${kind}.remove`);
  applyOp({ type: `${kind}.set`, text: 'Second go' });
  want(applyOp({ type: `${kind}.done`, text: 'Other words', virtues: ['wis'] }).why === 'gone', `${kind}.done of other words refused`);
  r = applyOp({ type: `${kind}.done`, text: 'Second go', virtues: ['wis', 'inf'] });
  want(r.ok && r.result?.gains.length === 2 && getState().quests[kind].completed, `${kind}.done shared`);
  want(applyOp({ type: `${kind}.done`, text: 'Second go', virtues: ['wis'] }).same === true, `${kind}.done twice is "same"`);
}
want(applyOp({ type: 'epic.text', text: 'Win the conference' }).ok && getState().quests.epic.text === 'Win the conference', 'epic.text');
want(applyOp({ type: 'epic.text', text: 'Win the conference' }).same === true, 'epic.text again is "same"');
want(applyOp({ type: 'epic.progress', pct: 35 }).ok && getState().quests.epic.progressPct === 35, 'epic.progress');
want(applyOp({ type: 'nonsense' }).why === 'unknown' && applyOp(null).ok === false && applyOp({ type: 'deed.when' }).ok === false, 'a malformed op is refused, never thrown');

// left undone: yesterday's save, loaded today
const s = JSON.parse(store.get('crownbound_save'));
s.quests.daily = { date: yesterday, deeds: [{ text: 'Write essay', completed: false, at: 600, mins: 60, virtues: ['wis'] }, { text: 'Call home', completed: false, at: 700, mins: 15, virtues: ['inf'] }, { text: 'Stretch', completed: false, virtues: ['ath'] }] };
s.counters.date = yesterday; s.stamina.date = yesterday;
store.set('crownbound_save', JSON.stringify(s));
loadState({ sleep: false });
want(unfinishedDeeds().length === 3, `three deeds wait undone (${unfinishedDeeds().length})`);
r = applyOp({ type: 'undone.settle', text: 'Write essay', from: yesterday, fate: 'shrink', into: 'Write the first sentence', reason: 'big' });
want(r.ok && deedsOn(today).some((q) => q.text === 'Write the first sentence') && unfinishedDeeds().length === 2, 'undone.settle shrink');
r = applyOp({ type: 'undone.settle', text: 'Call home', from: yesterday, fate: 'carry', reason: 'forgot' });
want(r.ok && deedsOn(today).some((q) => q.text === 'Call home'), 'undone.settle carry');
r = applyOp({ type: 'undone.settle', text: 'Stretch', from: yesterday, fate: 'let' });
want(r.ok && unfinishedDeeds().length === 0, 'undone.settle let go');
want(applyOp({ type: 'undone.settle', text: 'Stretch', from: yesterday, fate: 'let' }).same === true, 'undone.settle twice is "same"');
want(getState().misses.length === 3, `the three settlings are kept as misses (${getState().misses?.length})`);
for (const op of [{ type: 'deed.add', date: today, text: 'Run', at: 600 }, { type: 'deed.done', ref }, { type: 'weekly.set', text: 'x' }, { type: 'epic.progress', pct: 5 }, { type: 'undone.settle', text: 'a', fate: 'carry' }]) {
  want(typeof describeOp(op) === 'string' && describeOp(op).length > 3 && typeof whyNot(op, 'full') === 'string', `words for ${op.type}`);
}
console.log(bad.length ? `\n${bad.length} FAILED` : '\nall good');
process.exit(bad.length ? 1 : 0);
