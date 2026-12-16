// The motivator: one line, written for one deed, said on the lock screen
// while that deed's hour is running (2026-12-03, the owner: "have a
// motivational quote tailored to that task to motivate the player to get the
// thing done in real life … use haiku 5.5").
//
// It is asked once a deed — at the ten-minute warning if the game is open
// then, else as the lock comes down — and the line is kept on the deed
// (state.js keepDeedQuote), so a reload during the hour shows the same words
// and never pays twice. Through the game's server (line.js), as the Sage is;
// none to be reached, no call. Every failure
// (the network, a timeout, a refusal, an empty answer) gives back a written
// line by the deed's virtue, so the lock screen is never left without words.
//
// Plain Speech holds: plain modern American English, no thee/thou.
import { CONFIG } from '../state/config.js';
import { aiClient, aiReady, noteTrouble } from './line.js';
import { STAT_NAMES } from '../state/state.js';

const CHARGE = `You write ONE short motivating line for someone about to do a real-life task they planned. They are a student using a life-RPG to build good habits; while this task's hour runs, the game locks itself so they will go and do it.
Speak to them directly ("you"), in plain modern American English. Be specific to the task: name what doing it will give them, or the first small step to take right now. Warm and direct, never preachy or cheesy, no hashtags, no emoji, no quotation marks, no famous quotes. One or two sentences, under 160 characters.`;

// Written lines, by the deed's first virtue — the fallback for every failure.
const WRITTEN = {
  ath: [
    'Your body does not care how you feel about it. Put your shoes on and start the first minute.',
    'The hardest part is the first step out the door. Take it now, and the rest follows.',
  ],
  int: [
    'Five honest minutes on this beats an hour of thinking about it. Start small, start now.',
    'Future you is counting on this hour. Give it to them.',
  ],
  wis: [
    'Open it up and read the first line. Momentum comes after you begin, not before.',
    'One focused hour now is worth three distracted ones later. Phone away, start.',
  ],
  inf: [
    'The people you need are on the other side of this task. Reach out — they are waiting to hear from you.',
    'Every business is built one conversation at a time. Have this one.',
  ],
  mnd: [
    'Small things done on purpose are what a steady life is made of. Do this one now, and do it well.',
    'You will feel lighter the moment this is done. It takes less time than putting it off does.',
  ],
  none: [
    'You planned this hour for a reason. The game will be here when you are done.',
    'Start with the smallest piece you can finish in two minutes. Then keep going.',
  ],
};

export function writtenLine(deed) {
  const key = deed?.virtues?.[0] ?? 'none';
  const lines = WRITTEN[key] ?? WRITTEN.none;
  // the same line for the same words, every time
  let h = 0;
  for (const ch of String(deed?.text ?? '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return lines[h % lines.length];
}

// Tidy what comes back: one line, no quotes, no name in front, ≤ 220 letters.
export function tidyLine(text) {
  let s = String(text ?? '').replace(/\s+/g, ' ').trim();
  s = s.replace(/^["“'‘]+|["”'’]+$/g, '').trim();
  if (s.length > 220) {
    const cut = s.slice(0, 220);
    const end = cut.lastIndexOf('. ');
    s = end > 60 ? cut.slice(0, end + 1) : `${cut.replace(/\s+\S*$/, '')}…`;
  }
  return s;
}

const asking = new Map(); // deed text → the promise in flight, so one deed is asked once a sitting

// { text, ai } — the line, and whether it came from the AI. Never throws.
export async function motivate(deed) {
  const fallback = { text: writtenLine(deed), ai: false };
  if (!aiReady() || !deed?.text) return fallback;
  const id = `${deed.text}|${deed.at ?? ''}`;
  if (asking.has(id)) return asking.get(id);
  const ask = (async () => {
    try {
      const client = aiClient({ timeout: CONFIG.motivator.timeoutMs, maxRetries: 0 });
      const virtue = (deed.virtues ?? []).map((k) => STAT_NAMES[k] ?? k).join(' and ');
      const about = [
        `Task: ${deed.text}`,
        deed.where ? `Where: ${deed.where}` : '',
        virtue ? `It trains: ${virtue}` : '',
      ].filter(Boolean).join('\n');
      const response = await client.messages.create({
        model: CONFIG.motivator.model,
        max_tokens: CONFIG.motivator.maxTokens,
        ...(CONFIG.motivator.thinking ? { thinking: CONFIG.motivator.thinking } : {}),
        system: CHARGE,
        messages: [{ role: 'user', content: about }],
      });
      const block = response.content?.find((b) => b.type === 'text');
      const line = tidyLine(block?.text);
      return line.length >= 12 ? { text: line, ai: true } : fallback;
    } catch (err) {
      noteTrouble(err);
      console.warn('[motivator] no line:', err);
      return fallback;
    } finally {
      asking.delete(id);
    }
  })();
  asking.set(id, ask);
  return ask;
}
