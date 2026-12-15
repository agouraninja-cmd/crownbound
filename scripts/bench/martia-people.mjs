// THE PEOPLE'S CHECKS that the six districts' benches share (RULINGS R38): one first name a person across the whole
// game, and lines that know the hour. A dev tool, not the game. PURE: it reads the districts' data modules and,
// for the names, the text of src/; importing it runs nothing and prints nothing.
// Owner: PEOPLE (the finish step's wave one).
//
//   import { hourFaults, cityHourFaults, outOfHours, DAY, peopleOfMartia, nameFaults } from './martia-people.mjs';
//   hourFaults(DATA, 'stalls')   → faults: a string of the district's data with a time word that data/hours.js
//                                  neither gates (HOURS) nor excuses (TIMELESS)
//   cityHourFaults()             → the same over all six districts, and hours.js itself: a line in both maps, a
//                                  window that is no window, a line of either map that no district holds
//   outOfHours(texts, hour)      → the texts of a list said at `hour` that are gated to other hours
//   DAY                          → the hours a bench sweeps: 0…23
//   peopleOfMartia()             → [{ where, full, role, first }] every named person of Martia
//   nameFaults(root)             → faults: a first name two of Martia's people share, or one that is a whole word in
//                                  any file of src/ outside Martia's own (src/martia, src/scene/martia): a name of
//                                  the village, the university, the peaks or a play's cast (one first name a person)
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { TIME_WORDS, HOURS, TIMELESS, fitsHour } from '../../src/martia/data/hours.js';
import { DATA as STALLS } from '../../src/martia/data/stalls.js';
import { DATA as SMITH } from '../../src/martia/data/smith.js';
import * as CLUB from '../../src/martia/data/club.js';
import * as DINING from '../../src/martia/data/dining.js';
import { DATA as CONTEST } from '../../src/martia/data/contest.js';
import * as RACE from '../../src/martia/data/race.js';
import { stringsIn } from './martia-words.mjs';

export const DAY = Array.from({ length: 24 }, (_, h) => h);
export const DISTRICT_DATA = { stalls: STALLS, smith: SMITH, club: CLUB.DATA, dining: DINING.DATA, contest: CONTEST, race: RACE.DATA };

// ---------------------------------------------------------------- the hour
export function hourFaults(data, where) {
  const out = [];
  for (const s of new Set(stringsIn(data))) {
    if (!TIME_WORDS.test(s)) continue;
    if (!HOURS.has(s) && !TIMELESS.has(s)) out.push(`${where}: “${s}” speaks of a time of day, and data/hours.js neither gates it nor excuses it`);
  }
  return out;
}
export function cityHourFaults() {
  const out = [];
  const all = new Set();
  for (const [where, data] of Object.entries(DISTRICT_DATA)) {
    out.push(...hourFaults(data, where));
    for (const s of stringsIn(data)) all.add(s);
  }
  for (const [text, w] of HOURS) {
    if (TIMELESS.has(text)) out.push(`hours.js: “${text}” is both gated and timeless`);
    if (!Array.isArray(w) || w.length !== 2 || !w.every((h) => Number.isInteger(h) && h >= 0 && h <= 24) || w[0] === w[1]) out.push(`hours.js: “${text}” has no window of hours (${JSON.stringify(w)})`);
    if (!all.has(text)) out.push(`hours.js: “${text}” is gated, and no district holds it (a line reworded?)`);
  }
  for (const text of TIMELESS.keys()) if (!all.has(text)) out.push(`hours.js: “${text}” is excused, and no district holds it (a line reworded?)`);
  return out;
}
export const outOfHours = (texts, hour) => texts.filter((t) => typeof t === 'string' && !fitsHour(t, hour));

// ---------------------------------------------------------------- the names
export function peopleOfMartia() {
  const people = [];
  const add = (where, full, role) => people.push({ where, full, role, first: String(full).replace(/^(Sir|Old|Lady|Dame)\s+/, '').split(/\s+/)[0] });
  for (const [id, s] of Object.entries(STALLS.stalls)) add('stalls', s.holder.name, `${id}'s holder`);
  for (const [id, g] of Object.entries(STALLS.guards)) add('stalls', g.name, `guard ${id}`);
  add('smith', SMITH.names.smith, 'the smith');
  add('smith', SMITH.names.apprentice, 'the apprentice');
  for (const k of CLUB.KNIGHTS) add('club', k.name, `knight ${k.key}`);
  add('club', CLUB.BAR.barkeep.name, 'the barkeep');
  add('club', CLUB.BAR.doorman.name, 'the doorman');
  for (const p of CLUB.BAR.patrons) add('club', p.name, 'a patron');
  for (const [id, h] of Object.entries(DINING.HOUSES)) add('dining', h.waiter.name, `${id}'s waiter`);
  for (const j of CONTEST.judges) add('contest', j.name, `judge ${j.id}`);
  for (const [id, inv] of Object.entries(CONTEST.inventions)) add('contest', inv.maker.name, `${id}'s maker`);
  for (const [id, st] of Object.entries(CONTEST.stalls)) add('contest', st.name, `stall ${id}`);
  add('race', RACE.STEWARD.name, 'the steward');
  RACE.RIDERS.forEach((r, i) => add('race', r, `rider ${i}`));
  return people;
}
export function nameFaults(root) {
  const people = peopleOfMartia();
  const out = [];
  const files = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) {
        if (!/src[\\/](martia|scene[\\/]martia)$/.test(p)) walk(p);
      } else if (/\.(js|mjs|json|html|css)$/.test(e.name)) files.push([path.relative(root, p), readFileSync(p, 'utf8')]);
    }
  };
  walk(path.join(root, 'src'));
  const byFirst = new Map();
  for (const p of people) byFirst.set(p.first, [...(byFirst.get(p.first) ?? []), p]);
  for (const [first, list] of byFirst) {
    if (list.length > 1) out.push(`${first}: ${list.map((p) => `${p.where}'s ${p.full} (${p.role})`).join(' and ')} share a first name`);
    const re = new RegExp(`\\b${first}\\b`);
    const hit = files.find(([, t]) => re.test(t));
    if (hit) out.push(`${first} (${list[0].where}'s ${list[0].full}) is a name outside Martia too: ${hit[0]}`);
  }
  return { people, faults: out };
}
