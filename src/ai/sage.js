// The Sage: the game's first Anthropic API thread — v2's talking villagers
// will reuse this plumbing. Given a deed's words, he names the virtue it
// trains — or the two, seldom more, when a deed truly trains several — and,
// since The Finer Virtues (2026-12-03), which of its substats, weighed:
// "agility 70 speed 30" (tennis), the virtues following from them. Since
// The Calendar (2026-12-02) he is asked when a daily deed is SET on the
// calendar (its colour is his verdict), and still when a weekly bounty or a
// monthly campaign is completed. His key lives OUTSIDE the save (a Scribe
// export can never leak it), and every failure path — no key, network
// trouble, timeout, refusal, an answer off the list, a judgment that would
// cost too much — resolves to null so the player chooses. The game never
// blocks on the network.
//
// The owner's limit (2026-12-02): the AI is used "only if that costs less than
// 0.005 cents per use of determining a task". So every judgment is priced
// BEFORE it is asked (`estimateCents`, reckoned high) and not asked at all if
// it would reach `CONFIG.sage.maxCents`; what each one truly cost is read
// from the reply's usage afterwards and kept (outside the save) for the Tome
// and for the next estimate.
import Anthropic from '@anthropic-ai/sdk';
import { CONFIG } from '../state/config.js';
import { parseVerdict } from '../state/substats.js';

const KEY_STORAGE = 'crownbound_sage_key';
const COST_STORAGE = 'crownbound_sage_cost'; // the last judgment's true cost (the device's, like the key)
export const VIRTUES = ['ath', 'int', 'wis', 'inf'];

// Kept short on purpose: the prompt is most of what a judgment costs. Each
// word is a substat (CONFIG.substats); its virtue follows from it.
const JUDGMENT = `Sort a real-world task from a life-RPG by what it trains, using only these words:
speed: running, cardio, cycling, swimming
agility: tennis, ball sports, dance, martial arts
strength: lifting, gym, physical labor
strategy: planning, chess, decisions, problem solving
discipline: routines, habits, chores, diet, waking early
thrift: budgeting, saving, personal finance
lore: classes, homework, studying, reading, research
craft: practicing a skill: coding, music, art, cooking, building, writing
clarity: sleep, meditation, journaling, rest
charisma: talking, presenting, networking, friends and family
leadership: leading, organizing, mentoring, coaching
enterprise: business, sales, clients, a job, earning
Name one to three, the most-trained first, each with its percent (summing to 100).
Reply with only that, e.g. "agility 70 speed 30".`;

// Tokens a text will take, reckoned HIGH: English runs about four letters a
// token, so three never undercounts it by much. The message framing (roles,
// the turn markers) is a dozen or so more.
const tokensFor = (chars) => Math.ceil(chars / 3);
const FRAMING = 16;

export function sageEnabled() {
  return !!localStorage.getItem(KEY_STORAGE);
}

// the chronicler writes under the same key (see src/ai/chronicler.js)
export function sageKey() {
  return localStorage.getItem(KEY_STORAGE);
}

export function setSageKey(key) {
  if (key) localStorage.setItem(KEY_STORAGE, key);
  else localStorage.removeItem(KEY_STORAGE);
}

// What so many tokens cost, in cents (CONFIG.sage.price is dollars a million).
export function centsFor(inputTokens, outputTokens) {
  const p = CONFIG.sage.price;
  return ((inputTokens * p.input + outputTokens * p.output) / 1e6) * 100;
}

// The last judgment's true cost: { cents, inTok, outTok, chars, prompt, model, at } or null.
export function lastJudgmentCost() {
  try {
    const c = JSON.parse(localStorage.getItem(COST_STORAGE));
    return c && typeof c.cents === 'number' ? c : null;
  } catch {
    return null;
  }
}

function keepCost(usage, chars) {
  const inTok = usage?.input_tokens ?? 0;
  const outTok = usage?.output_tokens ?? 0;
  const cost = { cents: centsFor(inTok, outTok), inTok, outTok, chars, prompt: JUDGMENT.length, model: CONFIG.sage.model, at: new Date().toISOString() };
  try {
    localStorage.setItem(COST_STORAGE, JSON.stringify(cost));
  } catch {
    // a full or barred storage only loses the note
  }
  return cost.cents;
}

// The most a judgment of these words could cost, in cents: the input reckoned
// high from its letters (or from the last judgment's measured tokens, if that
// is higher), and the reply at its ceiling (`maxTokens`). Pure but for the
// last judgment it reads.
export function estimateCents(text) {
  const chars = String(text ?? '').length;
  let inTok = tokensFor(JUDGMENT.length + chars) + FRAMING;
  const last = lastJudgmentCost();
  if (last && last.model === CONFIG.sage.model && last.prompt === JUDGMENT.length && last.inTok) {
    inTok = Math.max(inTok, last.inTok + tokensFor(Math.max(0, chars - last.chars)));
  }
  return centsFor(inTok, CONFIG.sage.maxTokens);
}

// May the sage be asked about these words at all? (a key, and under the limit)
export function sageWillJudge(text) {
  return sageEnabled() && estimateCents(text) < CONFIG.sage.maxCents;
}

// { virtues: ['ath', …] | null, subs: { id: weight } | null, keyTrouble, tooDear,
// cents } — the virtues named, most-trained first, each once, and the substats
// under them, weighed. virtues null = the player chooses;
// keyTrouble true = the key itself was refused (invalid, or an API account
// without credits) so the player should be told to fix the key, not blame the
// weather; tooDear true = it was never asked, the judgment being dearer than
// the limit; cents = what it cost (or, too dear, would have).
export async function judgeDeed(text) {
  const key = localStorage.getItem(KEY_STORAGE);
  if (!key) return { virtues: null, subs: null, keyTrouble: false, tooDear: false, cents: 0 };
  const words = String(text ?? '');
  const estimate = estimateCents(words);
  if (estimate >= CONFIG.sage.maxCents) return { virtues: null, subs: null, keyTrouble: false, tooDear: true, cents: estimate };
  try {
    const client = new Anthropic({
      apiKey: key,
      dangerouslyAllowBrowser: true, // a local personal game; the key is the player's own
      timeout: CONFIG.sage.timeoutMs,
      maxRetries: 0, // one shot — the player's own choice is the retry
    });
    const response = await client.messages.create({
      model: CONFIG.sage.model,
      max_tokens: CONFIG.sage.maxTokens,
      // Haiku 5.5 thinks unless told not to, and thinking is paid as output:
      // a one-word sort needs none, and the limit leaves no room for it
      ...(CONFIG.sage.thinking ? { thinking: CONFIG.sage.thinking } : {}),
      system: JUDGMENT,
      messages: [{ role: 'user', content: words }],
    });
    const cents = keepCost(response.usage, words.length);
    // the first TEXT block: a thinking block may stand before it
    const block = response.content?.find((b) => b.type === 'text');
    // one word off the list and the whole answer is not trusted (a virtue's key, taken whole, still is)
    const named = parseVerdict((block ? block.text : '').trim().replace(/^["'“]|["'”.]$/g, ''));
    return { virtues: named?.virtues ?? null, subs: named?.subs ?? null, keyTrouble: false, tooDear: false, cents };
  } catch (err) {
    console.warn('[sage] judgment failed:', err); // full detail for the console
    const keyTrouble =
      err instanceof Anthropic.AuthenticationError ||
      err instanceof Anthropic.PermissionDeniedError ||
      (err instanceof Anthropic.BadRequestError && /credit|billing/i.test(err.message));
    return { virtues: null, subs: null, keyTrouble, tooDear: false, cents: 0 };
  }
}
