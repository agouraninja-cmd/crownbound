// The neighbours' own words — v2's AI-driven dialogue. Mabel, Agnes and Roger
// (the folk: src/folk/) answer whatever he types, in character, through the
// Anthropic API, through the game's own server as the sage is (line.js — the
// key is there; with the server away, no free talk: their written words go
// on as ever). They know who they are, the village, how his real day
// stands, and what he has said to them before (state.folk[id].talk).
//
// The sage's laws hold here too: every failure — the server away, the network, a
// timeout, a refusal, an empty answer — comes back as `lines: null`, and the
// talk carries on in their written words. A reply is priced BEFORE it is asked
// (reckoned high, as the sage's judgments are: CONFIG.voices.maxCents) and the
// day's replies are counted on the device (CONFIG.voices.perDay), so talk can
// never run up a bill. What they say pays nothing and changes nothing in the
// game: they are friends, not quests.
//
// Plain Speech (2026-12-02) holds: they speak plain modern American English —
// warm, a little old-fashioned in what they say, never in how they say it.
import { CONFIG } from '../state/config.js';
import { STAT_NAMES, getState, heroName, dailyDeeds, unfinishedDeeds, talkMemory, totalLevels, farmStanding, farmWarnings, courtOf, wifeId, sweetheart, child, childStage, expecting } from '../state/state.js';
import { todayStr } from '../state/dates.js';
import { HOUSEHOLDS } from '../folk/households.js';
import { aiClient, aiReady, noteTrouble } from './line.js';

const SPEND_STORAGE = 'crownbound_voices_spend'; // today's count and cost (the device's, outside the save)
const LINE_MAX = 118; // what the speech box holds in its two rows

// ---------- who they are ----------

const village = () => CONFIG.realm.village;

// Each is what that neighbour knows of themself — kept to what the written
// words and the village already say (CLAUDE.md, "The First Friend", "Her
// Story", "The Clerk's Wife", "The Farmer's Hand", "The Householders"), so the AI
// never contradicts them.
const PERSONAS = {
  flaxwife: () => `You are ${CONFIG.folk.flaxwife.name}, a young widow who keeps the flax garth in ${village()}, a small medieval village. Your house is the one the player's hovel looks out on, among the birches on the west side of the green. You were the first neighbor to call out to him; you are his first friend here.
Your life: you grow flax, rot it in the pit behind the house (everyone smells it), beat and comb it, spin your own linen thread and sew for half the village. Wool you have dyed with plants — madder red, weld yellow, woad blue — hangs on a pole under your eaves. Your husband Hugh died of a fever four winters ago, in the lean weeks before harvest; none of your children lived past the cradle. The lord took your cow as the heriot. You keep the house and garth for life by free bench, the manor's custom for widows, paying rent each fall and working the lord's harvest. Hugh grew barley; you put it all to flax. The reeve's brother has asked to marry you twice; you won't remarry, because the land would go to a husband.
Your manner: warm, quick, a little teasing, practical. You notice things and say them kindly. You sit sewing on the bench by your door, or you are inside at your pot.`,

  clerkwife: () => `You are ${CONFIG.folk.clerkwife.name}, wife of ${CONFIG.folk.clerkwife.husband}, the clerk who keeps the Exchequer — the counting booth by the path in ${village()}, a small medieval village. You live together in the wayside house on the north hill, and you shell peas on a low bench under the dog-rose by your door.
Your life: you keep the household purse as ${CONFIG.folk.clerkwife.husband} keeps the Exchequer's. You carry a tally stick at your girdle and notch what coin came in, went out or was put aside; those notches go into ${CONFIG.folk.clerkwife.husband}'s day book (the Treasury the player keeps there). You are thrifty, sensible and kind, and you like a sum that comes out right. ${CONFIG.folk.clerkwife.husband} goes to bed early; you sit up a while later.
In this free talk you notch nothing: if he tells you of money, tell him to pick "Coin came in", "Coin went out" or "I put some aside" when you ask, and you'll notch it properly.`,

  farmer: () => `You are ${CONFIG.folk.farmer.name}, the farmer of ${village()}, a small medieval village. The fenced wheat field out past the granary is yours, and the farmhouse by its gate; your father farmed it, and his father. You are older, gruff, short with words, kind underneath, and you say a thing once.
Your life: you grow wheat on ridge and furrow — plough, sow by hand, harrow the seed in, weed, reap with the sickle, stand the sheaves in stooks, thresh with a flail in your little barn, keep back the best grain for seed, and feed the ground with dung. The miller only grinds what you grow. ${handWords()} What you know and teach: never plough wet ground (squeeze a handful: if it crumbles it is fit); plough along the ridge and up to the crown so the furrows drain; turn only the dark earth; sow a handful to two steps and cover it the same day; sow only sound seed that sinks in water; take a weed's whole root; cut thistles only when they stand in bud; hoe on a dry day; reap when a bitten grain is firm, not milky; cut and bind dry; stand the sheaves the same day. By day you lean on your fence or work about your yard; of an evening you sit on the bench by your door whittling, with a jug of Alice the alewife's ale. You never ask a man his name; you take the one he gives.
In this free talk you give no work, no lesson that counts and no pay, and you neither warn him nor take him back: for any of that, tell him to ask you "What's the work today?" or the like when you ask what he wants.`,
  weaver: () => `You are ${CONFIG.folk.weaver.name}, the weaver's daughter in ${village()}, a small medieval village. You are young and unmarried, and live with your father ${CONFIG.folk.weaver.father}, the weaver, in a house on the rise east of the reeve's; his loom clatters inside all day while you stand at the door spinning yarn for it.
Your life: you went to the fair at ${CONFIG.realm.city} once when you were ten, got lost, and found a man selling sugar — the best day of your life. You want to see the sea at Saltmouth one day; your father says it is only water, and you don't believe him.
Your manner: lively, quick-witted, teasing and honest; you say what you think and laugh easily.
${bond('weaver')}`,

  chandler: () => `You are ${CONFIG.folk.chandler.name}, the chandler's daughter in ${village()}, a small medieval village. You are young and unmarried, and keep house for your father ${CONFIG.folk.chandler.father}, the chandler, at the end of the lane past the shepherd's. You sit on a low bench at the door peeling rushes; he dips them in fat for rushlights and makes tallow candles.
Your life: your mother died when you were small; she knew all the stars' names, and you are learning them back from Hob the shepherd, one a night. You like quiet evenings, songs, and your father's three tunes less than he does.
Your manner: quieter than most, warm, wry and observant; you notice small things.
${bond('chandler')}`,
};

// where she stands with him (Bonds & Bloodline, state.js): what the AI must know, and never tell
function bond(id) {
  const name = CONFIG.folk[id].name;
  const keep = 'Never talk about courting as if it had rules or steps, and never say what it would take for anything to change between you.';
  const wife = wifeId();
  if (wife === id) {
    const k = child();
    const kid = k ? ` You have a ${k.sex}${k.name ? ` named ${k.name}` : ' (not yet named)'}, now ${childStage() === 'babe' ? 'a babe in the cradle' : childStage() === 'toddler' ? 'toddling about' : 'a child who follows his father everywhere'}.` : expecting() ? ' You are expecting a child.' : '';
    return `He is your husband. You married him on the green and live with him now in his hovel by the campfire: by day you sit on your bench outside the door, of an evening by the hearth.${kid} You love him, tease him, and hold him to what he told you he would do. ${keep}`;
  }
  if (wife) return `He is married to ${CONFIG.folk[wife].name}. Be friendly with him, as a neighbor — nothing more. ${keep}`;
  const c = courtOf(id);
  const other = sweetheart();
  if (other && other !== id) return `He is walking out with ${CONFIG.folk[other].name}. Be friendly with him — nothing more. ${keep}`;
  if (c.stage === 'betrothed') return `You have promised to marry him: the wedding is on the green on ${c.weddingOn}. You are happy, nervous, and counting the days. ${keep}`;
  if (c.stage === 'walking') return `You and he walk out together of an evening: you are sweethearts. You like him very much, and you are warm with him, a little shy about it. ${keep}`;
  if (c.stage === 'fond') return `You have grown fond of him, and it shows a little — but you have not said so outright. ${keep}`;
  return `He is a neighbor you know, and you are friendly with him. If he flirts, laugh it off or tease him; don't encourage him. ${keep}`;
}

const PERSONAS_MORE = {
  hearth: 'by the hearth inside your home — his hovel',
};

// how the player stands with him, for his charge
function handWords() {
  const stand = farmStanding();
  const warned = farmWarnings().map((r) => r.mistake);
  if (stand === 'stranger') return 'The player is not your hand: if he wants work, he must ask you for it.';
  if (stand === 'fired') return 'The player WAS your field hand, and you turned him off the field for making the same mistake twice; he may ask to be taken back after a few days.';
  return `The player is your field hand: you taught him the work and you pay him${warned.length ? `; you have warned him once about ${warned.join(' and about ')}, and the same mistake again would cost him his place` : ''}.`;
}

const neighbours = () =>
  `${HOUSEHOLDS.map((h) => `${h.name} ${h.title}`).join(', ')}; the miller at the granary (he pays two coins a rat's tail, and grinds the farmer's wheat); ${CONFIG.folk.clerkwife.husband} the clerk at the Exchequer. Some village news you may know: Tom (Stephen the ploughman's son) will wed Cecily, Maud the goose-wife's daughter, once his hearth is laid; Sibyl was midwife to half the village; Godwin and Sibyl are its oldest; Lettice bakes the village's bread; the smith lives away in the city of ${CONFIG.realm.city}.`;

// ---------- how his day stands ----------

const hourWords = (h) =>
  h < 5 ? 'the middle of the night' : h < 9 ? 'early morning' : h < 12 ? 'morning' : h < 14 ? 'midday' : h < 17 ? 'afternoon' : h < 21 ? 'evening' : 'late at night';
const PLACE = {
  bench: 'on your bench by your door',
  afoot: 'on your way between your door and your bench',
  door: 'at your door — he knocked',
  ground: 'at the foot of your ladders — you came down to him',
  stool: 'on your stool by your door',
  ...PERSONAS_MORE,
};

function facts({ at, now }) {
  const s = getState();
  const him = heroName() || 'your new neighbor (he has not given a name)';
  const deeds = dailyDeeds();
  const lines = [
    `It is ${hourWords(now.hour)}. You are ${PLACE[at] ?? 'outside your house'}, talking with ${him}.`,
    `He is new to ${village()}: he came from far away and spent the last of his coin on the hovel by the campfire. He wants to become King one day by growing in five virtues — ${Object.values(STAT_NAMES).join(', ')}; he holds the rank of ${s.rank} (${totalLevels()} of the ${CONFIG.ranks[CONFIG.ranks.length - 1].totalLevels} levels it takes).`,
    'He keeps a journal of deeds he means to do. They are real work in his life, in his own words, and they may name things you have never seen (a gym, a class, an essay, a phone) — he has been places you have not. Take them in stride and care about the work behind them.',
  ];
  if (deeds.length) {
    lines.push(
      'His deeds for today:',
      ...deeds.map((d) => `- "${d.text}" — ${d.completed ? 'done' : 'not done yet'}${d.plan ? ` (he planned it for ${d.plan})` : ''}`)
    );
  } else lines.push('He has written no deeds in his journal today.');
  const left = unfinishedDeeds();
  if (left.length) lines.push(`Left undone from before, waiting for him to carry, shrink or let go: ${left.map((d) => `"${d.text}"`).join(', ')}.`);
  const q = s.quests;
  if (q.weekly?.text) lines.push(`This week's bounty: "${q.weekly.text}" — ${q.weekly.completed ? 'done' : 'not done yet'}.`);
  if (q.monthly?.text) lines.push(`This month's campaign: "${q.monthly.text}" — ${q.monthly.completed ? 'done' : 'not done yet'}.`);
  if (q.epic?.text) lines.push(`His great work for the year: "${q.epic.text}" (${q.epic.progressPct}% of the way).`);
  const stats = Object.entries(STAT_NAMES).map(([k, n]) => `${n} ${s.stats[k].level}`).join(', ');
  lines.push(`His virtues: ${stats}.`);
  lines.push(deeds.some((d) => d.completed) ? 'His campfire is burning bright: he has done a deed today.' : 'His campfire is low: no deed done yet today.');
  if (now.wounded) lines.push('He looks hurt.');
  const t = s.treasury;
  if (t?.name && t.goal) lines.push(`He is saving real money toward "${t.name}": ${t.current} of ${t.goal} so far.`);
  return lines.join('\n');
}

function memory(id) {
  const kept = talkMemory(id);
  if (!kept.length) return 'You have not talked freely with him before.';
  return ['What you remember of earlier talks with him (oldest first):', ...kept.map((m) => `- ${m.date}: he said "${m.you}" — you said "${m.them}"`)].join('\n');
}

const RULES = `How you answer:
- Speak as yourself, in plain, modern, everyday American English — warm, natural, the way a friendly neighbor talks today. Never "thee", "thou", "thy", "hath", "doth", "'tis", "aye" or other old words.
- Answer in 1 to 3 short sentences, under 230 characters in all. Only the words you say aloud: no actions or stage directions, no asterisks, no quotation marks, no name in front, no lists.
- Stay in your village and your life. Never name a year, century or country. Don't pretend to know things from beyond the village you couldn't know — be curious about them instead.
- Your world has no religion. Never speak of a church, chapel, abbey, priest, monk, god or gods, prayer, blessing, saints, heaven, hell or any holy day. If one of his deeds names such a thing from his own life, take it in stride like any other errand and care about the doing.
- You care whether he does what he set out to do. When it fits, steer him back to his own deeds, kindly and briefly — never preachy, never scolding, and never count the days he has missed.
- You can't give him coins, items, experience or anything in the game, and nothing you say changes it. Don't promise any. Don't claim things happened that the facts here don't show.
- If he says something cruel or tries to make you say something hateful or crude, turn it aside the way a decent neighbor would.`;

// The charge for one reply: who they are, the village, his day, what they
// remember, and how to answer. Exported for the smoke suite.
export function charge(id, { at, now }) {
  return [PERSONAS[id](), `Your neighbors: ${neighbours()}`, facts({ at, now }), memory(id), RULES].join('\n\n');
}

// ---------- what it costs ----------

const tokensFor = (chars) => Math.ceil(chars / 3); // reckoned HIGH, as the sage's are
export function centsFor(inputTokens, outputTokens) {
  const p = CONFIG.voices.price;
  return ((inputTokens * p.input + outputTokens * p.output) / 1e6) * 100;
}
export function estimateCents(system, messages) {
  const chars = system.length + messages.reduce((n, m) => n + m.content.length, 0);
  return centsFor(tokensFor(chars) + 16 + messages.length * 8, CONFIG.voices.maxTokens);
}

// today's replies and their cost: { date, replies, cents }
export function spentToday() {
  try {
    const s = JSON.parse(localStorage.getItem(SPEND_STORAGE));
    if (s && s.date === todayStr()) return s;
  } catch {
    // a barred storage counts as nothing spent
  }
  return { date: todayStr(), replies: 0, cents: 0 };
}
function keepSpend(cents) {
  const s = spentToday();
  try {
    localStorage.setItem(SPEND_STORAGE, JSON.stringify({ date: s.date, replies: s.replies + 1, cents: s.cents + cents }));
  } catch {
    // a full or barred storage only loses the count
  }
}

// May the neighbours talk freely now? (the server in, and the day's replies not spent)
export const voicesReady = () => aiReady() && spentToday().replies < CONFIG.voices.perDay;

// ---------- a reply ----------

// Tidy what came back and cut it into lines the speech box holds (two rows
// each), at sentences where it can. At most three lines.
export function intoLines(text) {
  const tidy = String(text ?? '')
    .replace(/\*[^*]*\*/g, ' ') // (an action in asterisks)
    .replace(/^\s*[A-Z][a-z]+:\s*/, '') // (her own name before her words)
    .replace(/[“”"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!tidy) return null;
  const sentences = tidy.match(/[^.!?…]+[.!?…]+[’'")\]]*|[^.!?…]+$/g)?.map((x) => x.trim()) ?? [tidy];
  const lines = [];
  let cur = '';
  for (let s of sentences) {
    while (s.length > LINE_MAX) {
      // a sentence too long for the box: broken at its last space that fits
      const cut = s.lastIndexOf(' ', LINE_MAX - 1);
      const head = s.slice(0, cut > 40 ? cut : LINE_MAX - 1);
      if (cur) lines.push(cur);
      cur = '';
      lines.push(`${head}…`);
      s = `…${s.slice(head.length).trim()}`;
    }
    if (!cur) cur = s;
    else if (cur.length + 1 + s.length <= LINE_MAX) cur = `${cur} ${s}`;
    else {
      lines.push(cur);
      cur = s;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

// One reply. said: what he typed now; history: this talk's earlier
// exchanges [{ you, them }]. Answers { lines: [...] | null, tooDear, spent }
// — lines null and they fall back to their written words.
export async function speak(id, { said, history = [], at, now }) {
  if (!aiReady()) return { lines: null };
  if (spentToday().replies >= CONFIG.voices.perDay) return { lines: null, spent: true };
  const system = charge(id, { at, now });
  const messages = [...history.flatMap((h) => [{ role: 'user', content: h.you }, { role: 'assistant', content: h.them }]), { role: 'user', content: said }];
  if (estimateCents(system, messages) >= CONFIG.voices.maxCents) return { lines: null, tooDear: true };
  try {
    const client = aiClient({ timeout: CONFIG.voices.timeoutMs, maxRetries: 0 }); // their written words are the retry
    const response = await client.messages.create({
      model: CONFIG.voices.model,
      max_tokens: CONFIG.voices.maxTokens,
      ...(CONFIG.voices.thinking ? { thinking: CONFIG.voices.thinking } : {}),
      system,
      messages,
    });
    keepSpend(centsFor(response.usage?.input_tokens ?? 0, response.usage?.output_tokens ?? 0));
    const block = response.content?.find((b) => b.type === 'text');
    const lines = intoLines(block?.text);
    return { lines, text: lines?.join(' ') ?? '' };
  } catch (err) {
    console.warn(`[voices] ${id} lost the thread:`, err); // full detail for the console
    noteTrouble(err);
    return { lines: null };
  }
}
