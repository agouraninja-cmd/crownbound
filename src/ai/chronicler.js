// The Chronicler: v2's first true arrival. Each completed week he reads the
// ledgers — the deed history and the sleep log — and writes one short entry
// into the chronicle, in plain modern American English with a storybook feel (changed
// 2026-12-02 at the owner's request: no thee/thou or archaic words — the
// village is medieval, the language is not). He writes through the game's own
// server, as the sage is asked (line.js: the key is there, not the player's),
// and lives by the sage's law of failure: any trouble — the server resting or
// unreachable, a timeout, an empty answer — writes nothing and is retried on
// a later load. He works quietly after boot; the game never waits on him.
import { CONFIG } from '../state/config.js';
import { STAT_NAMES, deedVirtues, getState, addChronicleEntry } from '../state/state.js';
import { aiClient, aiReady, noteTrouble } from './line.js';
import { todayStr, weekStartStr } from '../state/dates.js';

// a week with an empty ledger costs no API call — the blank page IS the entry
const SILENT_WEEK = 'No deeds were recorded this week, so the Chronicler left the page blank.';

// built when asked, so the names come from CONFIG.realm
const chronicleCharge = () => `You are the chronicler of ${CONFIG.realm.village}, a small medieval village in the kingdom of ${CONFIG.realm.kingdom}, in a life-RPG. Each week you write one short journal entry about one villager, whose real-world deeds (training, study, labor, trade, saving) are recorded in the ledger you are given. Write 60-110 words in plain, modern American English (American spelling: color, neighbor, armor) with a warm storybook feel: third person, past tense, a single paragraph, short clear sentences. Use no old-fashioned words or forms — no thee, thou, thy, hath, doth, ere, 'tis or the like. Tell modern deeds as village life — a gym becomes the training yard, office or computer work becomes work for a guild, money saved becomes coins put away in the strongbox. Name the village, ${CONFIG.realm.village}, at least once in every entry. Chronicle only what the ledger shows; if it is thin, be brief. Never name a year, century or country, and mention nothing a medieval village would not know — no guns, printing, potatoes, coffee or tea, and no modern objects (the one clock in the realm is the great clock of ${CONFIG.realm.city}, the city at the end of the east road). There is no religion in this world: write of no church, chapel, priest, monk, god, prayer, blessing, saint or holy day; if a deed in the ledger is about the villager's own faith, record it in a few plain words without them. No headings, no lists, no quotation marks around the entry.`;

function shiftWeek(weekStart, days) {
  const [y, m, d] = weekStart.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d + days));
}

// Completed weeks since the save began that have no entry yet, oldest first.
// Takes (state, now) so the smoke suite can pin the clock.
export function weeksOwed(state, now = new Date()) {
  const currentWeek = weekStartStr(now);
  const written = new Set(state.chronicle.map((e) => e.week));
  const owed = [];
  let w = weekStartStr(new Date(state.createdAt));
  for (let guard = 0; w < currentWeek && guard < 520; guard++) {
    if (!written.has(w)) owed.push(w);
    w = shiftWeek(w, 7);
  }
  return owed;
}

// Everything the chronicler may read about one week. Pure; exported for the
// smoke suite.
export function weekMaterial(state, weekStart) {
  const end = shiftWeek(weekStart, 6);
  const deeds = state.history.filter((h) => h.date >= weekStart && h.date <= end);
  // a night is counted in the week its evening falls in (sleep.js); the cot's old nights by their morning
  const nights = state.sleep.log.filter((n) => {
    const d = n.night ?? (n.wake ?? n.bed ?? '').slice(0, 10);
    return d && d >= weekStart && d <= end;
  });
  return { weekStart, weekEnd: end, rank: state.rank, deeds, nights };
}

function ledgerText(m) {
  const lines = m.deeds.map((h) => {
    const trained = deedVirtues(h).map((k) => STAT_NAMES[k]).join(' and ');
    const virtue = trained ? ` (trained ${trained})` : '';
    const pct = h.type === 'epic' ? ` — the great work stands at ${h.progressPct}%` : '';
    return `- ${h.date} [${h.type}] ${h.questText}${virtue}${pct}`;
  });
  const kept = m.nights.filter((n) => n.verdict === 'dawn' || n.verdict === 'kept').length;
  return [
    `Week of ${m.weekStart} to ${m.weekEnd}. The villager holds the rank of ${m.rank}.`,
    'Deeds in the ledger:',
    ...lines,
    m.nights.length
      ? `Nights recorded: ${m.nights.length}, of which ${kept} kept to the hours he set himself for sleep.`
      : 'No nights were recorded.',
  ].join('\n');
}

async function writeProse(material) {
  try {
    const client = aiClient({ timeout: CONFIG.chronicler.timeoutMs, maxRetries: 0 }); // a later load is the retry
    const response = await client.messages.create({
      model: CONFIG.chronicler.model,
      max_tokens: CONFIG.chronicler.maxTokens,
      ...(CONFIG.chronicler.thinking ? { thinking: CONFIG.chronicler.thinking } : {}),
      system: chronicleCharge(),
      messages: [{ role: 'user', content: ledgerText(material) }],
    });
    // the first TEXT block: a thinking block may stand before it
    const block = response.content?.find((b) => b.type === 'text');
    const text = block ? block.text.trim() : '';
    return text || null;
  } catch (err) {
    console.warn('[chronicler] the pen faltered:', err); // full detail for the console
    noteTrouble(err);
    return null;
  }
}

// Catch the chronicle up. Silent weeks are marked for free; the oldest week
// with deeds gets ONE written entry per load, then the pen rests — so a long
// absence catches up a week per session, never in a burst of calls. Stops at
// the first failure so entries always land in week order.
export async function keepChronicle(now = new Date()) {
  if (!aiReady()) return { entries: 0, prose: false };
  const state = getState();
  let entries = 0;
  for (const week of weeksOwed(state, now)) {
    const material = weekMaterial(state, week);
    if (material.deeds.length === 0) {
      addChronicleEntry(week, SILENT_WEEK);
      entries += 1;
      continue;
    }
    const text = await writeProse(material);
    if (!text) break;
    addChronicleEntry(week, text);
    return { entries: entries + 1, prose: true };
  }
  return { entries, prose: false };
}
