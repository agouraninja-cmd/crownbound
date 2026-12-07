// His height and his age, chosen: the two sliders the opening's "Who are you?"
// and the Tome both show, and the words that say what they make of him.
//
// What a height and an age DO to the figure is playerMesh.js lookFor (pure);
// this file only draws the controls and puts it into words. Every change is
// saved at once (state.js setHeroLooks) and the body follows on the 'looks'
// event (main.js wearLooks), so he changes as the slider moves.
import { CONFIG } from '../state/config.js';
import { heroLooks, setHeroLooks } from '../state/state.js';
import { lookFor, heightWords } from '../player/playerMesh.js';

// what the eye sees, in a line: "A tall man in his prime — dark-haired, with a short beard."
export function looksWords(looks = heroLooks()) {
  const l = lookFor(looks);
  const h = l.height;
  const tall = h <= 36 ? 'tiny' : h < 54 ? 'very short' : h < 63 ? 'short' : h < 71 ? '' : h < 77 ? 'tall' : 'towering';
  const a = l.age;
  const who = a < 18 ? 'lad' : a < 28 ? 'young man' : a < 45 ? 'man in his prime' : a < 60 ? 'man of middle years' : a < 75 ? 'old man' : 'man of great age';
  const first = tall ? `A ${tall} ${who}` : `A ${who}, of average height`;
  const hair =
    l.recede === 3 ? 'bald but for a white fringe' :
    l.recede === 2 ? 'his hair white and thin on top' :
    a >= 70 ? 'white-haired' : a >= 55 ? 'gray-haired' : a >= 40 ? 'going gray' : 'dark-haired';
  const beard = l.beard === 2 ? 'with a full beard' : l.beard === 1 ? 'with a short beard' : 'clean-shaven';
  const back = l.stoop > 0.12 ? ', his back bent' : '';
  return `${first} — ${hair}, ${beard}${back}.`;
}

// The two sliders, their read-outs and the line of words, as HTML; bind()
// wires them. `data-looks-height` / `data-looks-age` are the inputs (the
// smoke suite drives them).
export function looksHtml(looks = heroLooks()) {
  const H = CONFIG.hero;
  return `
    <div class="looks" data-looks>
      <label class="looks-row">
        <span class="looks-name">Height</span>
        <input type="range" data-looks-height min="${H.height.min}" max="${H.height.max}" step="1" value="${looks.height}" />
        <span class="looks-val" data-looks-height-val>${heightWords(looks.height)}</span>
      </label>
      <label class="looks-row">
        <span class="looks-name">Age</span>
        <input type="range" data-looks-age min="${H.age.min}" max="${H.age.max}" step="1" value="${looks.age}" />
        <span class="looks-val" data-looks-age-val>${looks.age}</span>
      </label>
      <p class="looks-words" data-looks-words>${looksWords(looks)}</p>
      <p class="looks-ends muted">From ${heightWords(H.height.min)} to ${heightWords(H.height.max)}, aged ${H.age.min} to ${H.age.max}. It changes only how he looks — not his speed, his reach or his strength.</p>
    </div>`;
}

// wire the sliders under `root`: each move is saved (and so worn) at once
export function bindLooks(root, { onChange } = {}) {
  const hIn = root.querySelector('[data-looks-height]');
  const aIn = root.querySelector('[data-looks-age]');
  if (!hIn || !aIn) return;
  const show = () => {
    const l = setHeroLooks({ height: Number(hIn.value), age: Number(aIn.value) });
    root.querySelector('[data-looks-height-val]').textContent = heightWords(l.height);
    root.querySelector('[data-looks-age-val]').textContent = String(l.age);
    root.querySelector('[data-looks-words]').textContent = looksWords(l);
    onChange?.(l);
  };
  for (const el of [hIn, aIn]) {
    el.addEventListener('input', show);
    // the arrow keys move the slider, not the camera; Enter and Space are the slider's too
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' && e.key !== 'Enter') e.stopPropagation();
    });
  }
}
