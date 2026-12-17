// Abed for the day: the card shown once his stamina is spent and he has walked
// himself home to his cot. He speaks a line to himself — meant for the player
// as much as for him — and the game says plainly that play resumes tomorrow.
// The real-life ledgers stay open from the bed (his journal — the deeds, his
// sleep and the Vow, for a pull can come at any hour —, the Tome, the
// Exchequer); today's daily set from bed refills the pool and gets him up
// (main.js). (Until 2026-12-12 a "Retire for the night" button marked a real
// bedtime here; the journal's sleep plan took its place.)
import { todayStr } from '../state/dates.js';

// what he says to himself, by whether today's deed is already on the board
const LINES_DONE = [
  'Today has been productive. Time to go to sleep.',
  'A good day, honestly spent. I’ll sleep now, and wake up stronger for it.',
  'Every step today was a step toward the crown. Rest now — more tomorrow.',
  'I gave this day all I had. That is how kings are made. Now, sleep.',
];
const LINES_OWED = [
  'My legs are worn out, but the day isn’t lost. One honest deed in my journal, and I’m back on my feet.',
  'Tired to the bone. Still — once today’s deed is done, I’ll find my strength again.',
];

// the same line all day: a reload shouldn't make him change his mind
function lineFor(list) {
  const seed = [...todayStr()].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  return list[seed % list.length];
}

let card;
let actions = {};

export function initRest(handlers) {
  actions = handlers;
  card = document.getElementById('rest-card');
  card.addEventListener('click', (e) => {
    const act = e.target.closest('[data-rest]')?.dataset.rest;
    if (act && actions[act]) actions[act]();
  });
}

// draw (or redraw) the card: dailyDone picks his line
export function showRest({ dailyDone }) {
  const line = lineFor(dailyDone ? LINES_DONE : LINES_OWED);
  card.innerHTML = `
    <p class="rest-thought">“${line}”</p>
    <h2>Rest until tomorrow</h2>
    <p class="rest-note">Your stamina is used up for today. Come back tomorrow — your strength returns
    with the dawn, and you can play again.</p>
    ${dailyDone ? '' : '<p class="rest-note">Or finish today’s deed in your journal — your strength returns at once, and you’re up again.</p>'}
    <div class="rest-actions">
      <button data-rest="journal">Your Journal</button>
      <button data-rest="tome">The Chronicle</button>
      <button data-rest="treasury">The Exchequer</button>
    </div>
    <p class="rest-small">Your journal holds your deeds, your sleep plan and your vow.</p>`;
  card.classList.remove('hidden');
}

export function setRestVisible(v) {
  card?.classList.toggle('hidden', !v);
}
