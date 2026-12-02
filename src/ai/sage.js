// The Sage: the game's first Anthropic API thread — v2's talking villagers
// will reuse this plumbing. Given a deed's words, he names the virtue it
// trains — or the two, seldom more, when a deed truly trains several. Since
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

const KEY_STORAGE = 'crownbound_sage_key';
const COST_STORAGE = 'crownbound_sage_cost'; // the last judgment's true cost (the device's, like the key)
export const VIRTUES = ['ath', 'int', 'wis', 'inf'];

// Kept short on purpose: the prompt is most of what a judgment costs.
const JUDGMENT = `Sort a real-world task from a life-RPG by the virtue it trains:
ath — Athleticism: gym, lifting, sport, running, physical labor
int — Intelligence: planning, strategy, discipline, habits, judgment, personal finance
wis — Wisdom: learning, studying, coursework, reading, writing, coding
inf — Influence: business, clients, outreach, networking, leadership, family and friends
Most tasks train one. Add a second only when the task plainly trains it too (tennis with a client: ath inf), the most-trained first.
Reply with only the keys, separated by spaces.`;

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

// { virtues: ['ath', …] | null, keyTrouble, tooDear, cents } — the virtues
// named, most-trained first, each once. virtues null = the player chooses;
// keyTrouble true = the key itself was refused (invalid, or an API account
// without credits) so the player should be told to fix the key, not blame the
// weather; tooDear true = it was never asked, the judgment being dearer than
// the limit; cents = what it cost (or, too dear, would have).
export async function judgeDeed(text) {
  const key = localStorage.getItem(KEY_STORAGE);
  if (!key) return { virtues: null, keyTrouble: false, tooDear: false, cents: 0 };
  const words = String(text ?? '');
  const estimate = estimateCents(words);
  if (estimate >= CONFIG.sage.maxCents) return { virtues: null, keyTrouble: false, tooDear: true, cents: estimate };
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
    const verdict = block ? block.text.trim().toLowerCase() : '';
    const named = [...new Set(verdict.split(/[\s,]+/).filter(Boolean))];
    // one word off the list and the whole answer is not trusted
    const sound = named.length > 0 && named.every((k) => VIRTUES.includes(k));
    return { virtues: sound ? named : null, keyTrouble: false, tooDear: false, cents };
  } catch (err) {
    console.warn('[sage] judgment failed:', err); // full detail for the console
    const keyTrouble =
      err instanceof Anthropic.AuthenticationError ||
      err instanceof Anthropic.PermissionDeniedError ||
      (err instanceof Anthropic.BadRequestError && /credit|billing/i.test(err.message));
    return { virtues: null, keyTrouble, tooDear: false, cents: 0 };
  }
}
