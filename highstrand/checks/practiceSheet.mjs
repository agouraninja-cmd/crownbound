import assert from "node:assert/strict";
import { makeSheet, paperText, sourceItems } from "../../dist/assets/practiceSheet.js";
import { lessonItems, homeworkSet, judgeItem } from "../../src/school/homework.js";
import { LESSONS, EXAM } from "../../src/school/lessons/math101.js";

const tutor = { name: "Ines Duarte" };
const options = { lessons: LESSONS, exam: EXAM, heard: ["math101-1", "math101-2"] };
const bank = LESSONS.slice(0, 2).flatMap(l => {
  const { picks, typed } = lessonItems(l, options);
  return [...picks, ...typed];
});
const original = homeworkSet("math101-2", options).items;
const ids = original.map(q => q.id);
const saved = { questionIds: ids, missed: [ids[2]] };
assert.deepEqual(sourceItems(saved, bank, original).filter(q => q.missed).map(q => q.id), [ids[2]]);
assert.deepEqual(sourceItems({ tries: 1 }, bank, original).map(q => q.id), ids);
assert.deepEqual(sourceItems({ questionIds: ["obsolete"] }, bank), []);

const base = { tutor, ...options, previous: [], bank, hints: item => [...(item.hints || ["look again"])],
  originals: [], selected: [], text: "", ask: async () => ({ why: "away" }) };
const math = await makeSheet({ ...base, text: "1. Solve 3x + 5 = 20\n2. 6 − 2x = 10",
  ask: () => assert.fail("simple math should stay local") });
assert.equal(new Set(math.items.map(q => q.ask)).size, 3);
for (const q of math.items) {
  const [, a, sign, b, c] = /(-?\d+)x ([+−]) (\d+) = (-?\d+)/.exec(q.ask);
  assert.equal(+a * q.solve.answer + (sign === "+" ? +b : -b), +c);
  assert(judgeItem(q, "x = " + q.solve.answer).ok);
  assert(!judgeItem(q, q.solve.answer + 1).ok);
  assert(q.steps.length >= 2 && q.hint && q.solution);
  assert(!paperText(math.items).includes(q.solution));
}

const inequalities = await makeSheet({ ...base, text: "Solve 7 − 3x ≥ 1." });
for (const q of inequalities.items) {
  const [, a, b, c] = /(-\d+)x \+ (\d+) ≥ (-?\d+)/.exec(q.ask);
  assert.equal(q.replies[q.right], "x ≤ " + ((+c - b) / a));
}
const percentages = await makeSheet({ ...base, text: "What is 18% of 80?" });
for (const q of percentages.items) {
  const [, rate, total] = /(\d+)% of (\d+)/.exec(q.ask);
  assert.equal(q.solve.answer, rate * total / 100);
}
const selected = original.filter(q => q.from === "math101-2");
const fallback = await makeSheet({ ...base, originals: original, selected });
assert.equal(fallback.items.length, 3);
for (const q of fallback.items) {
  assert(![...EXAM, ...original].some(row => row.ask === q.ask));
  assert(q.hint && q.steps.length && q.solution);
  if (q.replies) assert(judgeItem(q, q.right).ok);
  if (q.from) assert.equal(q.from, "math101-2");
}

const row = { ask: "Find the square of 11.", options: ["110", "121", "132"], answer: "121",
  hint: "Use multiplication.", steps: ["Write 11 × 11.", "Add 11 to 110."], solution: "11 times 11 gives 121." };
const input = { ...base, text: "What is 8 squared?" };
const reply = await makeSheet({ ...input, ask: async (system, messages) => {
  assert(system.includes(tutor.name));
  assert(!messages[0].content.includes(EXAM[0].ask));
  assert.equal(JSON.parse(messages[0].content).examples, input.text);
  return { text: JSON.stringify([row, { ...row, ask: EXAM[0].ask }, { ...row, ask: input.text }]) };
} });
assert.equal(reply.items.length, 1);
assert.equal(reply.items[0].replies[reply.items[0].right], "121");
for (const result of [{ text: "invalid" }, { text: JSON.stringify([row]), cut: true },
  { text: JSON.stringify([{ ...row, answer: "999" }]) }, { why: "spent" }]) {
  assert((await makeSheet({ ...input, ask: async () => result })).error);
}
console.log("PASS tutor sheets, question sources, ungraded answers, fallbacks and final-test exclusions");
