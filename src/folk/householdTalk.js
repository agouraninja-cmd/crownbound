import { CONFIG } from '../state/config.js';
import { getState, heroName, meetFolk, folkMet, xpToNext, dailyDeeds, unfinishedDeeds, farmJob, farmStanding, monthTally } from '../state/state.js';
import { todayStr, monthKey } from '../state/dates.js';
import { shiftDate } from '../state/sleep.js';
import { HOUSEHOLDS } from './households.js';
import { WORDS, ANSWERS, ELDER_PLACES } from './householdWords.js';

// A householder's talk: the scripts the speech box runs (ui/talk.js), made
// for one villager from their entry in householdWords.js. main.js stages a
// talk with a householder exactly as with the folk who came first, and asks
// this file for the same things it asks theirs: introduce, visit, turnsBack,
// befriended — and the little that is the householders' own (a word through
// a shut door, a nod as he goes by).
//
// It is a SHORT talk. The first is a meeting: who they are, and that is all —
// his name they have from the neighbours, or go without (the asking of it is
// the three elders'). After that, a visit: what they are about (by what he
// finds them doing), the one question that is theirs alone — its answer reads
// how his own day stands, and says it back in their terms — and the village's
// news, a piece a day. Like every talk in the village it pays NOTHING.

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fill = (line, you) => line.replaceAll('{you}', () => you).replaceAll('{You}', () => cap(you)); // (as functions: a name is not a pattern)
const dark = (hour) => hour >= 19 || hour < 5;
const EVERYONE = [...Object.keys(ELDER_PLACES), ...HOUSEHOLDS.map((h) => h.id)]; // all of the village who may be met

// how many days the save has seen: what turns each villager's news over (a save with no day of its making counts from nought)
const dayCount = () => {
  const made = new Date(getState().createdAt).getTime();
  return Math.floor((Number.isFinite(made) ? made : 0) / 86400000) + (getState().daysPlayed || 0);
};

// How he stands, for a villager's answer (householdWords.js ANSWERS says what
// each field is). now: { hour, wounded } and what main.js adds of the world —
// { night, moonLit, waxing, cartOpen }.
export function facts(spec, now = {}) {
  const s = getState();
  const deeds = dailyDeeds();
  const unmet = EVERYONE.filter((id) => id !== spec.id && !folkMet(id));
  const stats = {};
  for (const k of Object.keys(s.stats)) stats[k] = s.stats[k].level + s.stats[k].xp / xpToNext(k);
  const night = (s.sleep.log ?? []).at(-1); // the last night told to his journal
  const hour = now.hour ?? 12;
  return {
    weekly: { text: s.quests.weekly.text, done: !!s.quests.weekly.completed },
    monthly: { text: s.quests.monthly.text, done: !!s.quests.monthly.completed },
    epic: { text: s.quests.epic.text, pct: Math.round(s.quests.epic.progressPct ?? 0) },
    deedsDone: deeds.filter((d) => d.completed).length,
    waiting: deeds.filter((d) => !d.completed).map((d) => ({ text: d.text, plan: d.plan ?? '' })),
    leftOver: unfinishedDeeds().length,
    stats,
    met: EVERYONE.length - unmet.length,
    unmet,
    day: dayCount(),
    days: s.daysPlayed,
    rats: s.counters.ratsKilled ?? 0,
    job: farmStanding() === 'hand' ? farmJob() : null,
    hand: farmStanding(),
    ridges: s.farm.done.length,
    rows: CONFIG.farm.rows,
    coins: s.coins,
    cudgel: CONFIG.shop?.items.find((i) => i.id === 'cudgel')?.price ?? 300,
    saved: monthTally(monthKey()).saved,
    loaves: s.chest.loaves ?? 0,
    dummy: (s.counters.dummyHits ?? 0) > 0,
    wounded: !!now.wounded,
    hour,
    night: now.night ?? dark(hour),
    moonLit: now.moonLit ?? 0.5,
    waxing: now.waxing ?? true,
    slept: night?.night && night.night === shiftDate(todayStr(), -1) ? (night.verdict === 'kept' ? 'dawn' : 'late') : null,
    cart: now.cartOpen ? 'open' : hour < (CONFIG.shop?.opens ?? 8) ? 'early' : 'gone',
    sleepHours: CONFIG.sleep.hours,
  };
}

// One householder's words, for main.js: spec is their entry in HOUSEHOLDS.
export function householdWords(spec) {
  const W = WORDS[spec.id];
  const name = spec.name;
  const Title = cap(spec.title); // what the box calls them until they have named themselves
  const [he, his] = spec.sex === 'f' ? ['she', 'her'] : ['he', 'his'];
  const you = () => heroName() || 'neighbor';

  // The first meeting. at: how they were found — 'work', 'rest', or 'afoot' (stopped on a way across the yard).
  async function introduce(t, { at }) {
    const aside = at === 'afoot' ? `${cap(he)} stops, and looks you over.` : at === 'rest' ? `${cap(he)} looks you over.` : `${cap(he)} looks up from ${his} work.`;
    await t.say(Title, W.first, { aside, replies: [W.reply] });
    meetFolk(spec.id, `Met ${name}, ${spec.title}`); // met as they name themselves: a talk left before that keeps nothing
    await t.say(name, fill(W.self[0], you()));
    await t.say(name, fill(W.self[1], you()), { replies: [`Good to meet you, ${name}.`] });
  }

  // what they are about: by the station he finds them at, or at their ease, or caught between the two
  const about = (at, station) => (at === 'work' ? W.work[station] ?? W.ease : at === 'rest' ? W.ease : 'Between one job and the next. There’s always a next.');
  // the village's news as they tell it: a piece a day, and no two of them on the same turn
  const news = () => W.news[(dayCount() + spec.seed) % W.news.length];

  // A neighbour's visit: their greeting, then what they are asked until he takes his leave. now.station: the
  // station they were found at (main.js).
  async function visit(t, { at, now }) {
    // (their evening's greeting only of an evening: a few of them take their ease over a nooning too)
    let line = at === 'afoot' ? `${cap(you())}. You’ve caught me between one job and the next — go on.` : fill(W.hello[at === 'rest' && now.hour >= 16 ? 1 : 0], you());
    const asked = new Set();
    for (;;) {
      const asks = [
        !asked.has('work') && { id: 'work', text: 'What are you up to?' },
        !asked.has('ask') && { id: 'ask', text: W.ask },
        !asked.has('news') && { id: 'news', text: 'Any news in the village?' },
        { id: 'bye', text: `Goodbye, ${name}.` },
      ].filter(Boolean);
      const pick = asks[await t.say(name, line, { replies: asks.map((a) => a.text) })];
      if (pick.id === 'bye') return;
      asked.add(pick.id);
      const said = [].concat(pick.id === 'work' ? about(at, now.station) : pick.id === 'ask' ? ANSWERS[spec.id](facts(spec, now)) : news());
      for (const s of said.slice(0, -1)) await t.say(name, s);
      line = said.at(-1);
    }
  }

  return {
    introduce,
    visit,
    about,
    news,
    parting: () => W.bye, // their word after him as he goes
    // ---------- the narrator's part (toasts: plain modern English since 2026-12-02, the owner's request — no thee or thou) ----------
    // a neighbour who knows him looks up as he comes by (at: 'work' | 'rest' | 'afoot')
    looks: (at) =>
      at === 'rest'
        ? `${name} nods to you.`
        : at === 'afoot'
          ? `${name} lifts a hand to you in passing.`
          : [`${name} looks up from ${his} work, and nods to you.`, `${name} lifts a hand to you.`, `${name} wishes you a good day.`][spec.seed % 3],
    // a knock at their shut door: they come to none — a word through it is all (met: whether he knows whose voice it is)
    within: (hour, met) =>
      dark(hour) ? `${met ? name : Title} calls through the door: “${W.abed}”` : `${met ? name : Title} calls from inside: “Not now, neighbor! Come by in a while.”`,
    turnsBack: (at) => (at === 'rest' ? `${Title} turns away.` : `${Title} goes back to ${his} work.`), // he left before they had named themselves
    befriended: () => `You are known to ${name}, ${spec.title}.`,
  };
}
