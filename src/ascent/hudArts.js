// The arts on the HUD (v5): six small tiles along the foot of the screen, one a
// number key, for the arts of his path — and his path's name under his rank.
// A tile shows its key, the art's name, and how it stands: ready (gold), waiting
// (a veil that drains as the cooldown runs out), not yet taught, or locked.
// Nothing here is clicked: the keys do the work. Drawn only once he has a path.

let row = null;
let pathLine = null;
let tiles = [];
let drawnFor = '';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function initArtBar() {
  row = document.createElement('div');
  row.id = 'hud-arts';
  row.className = 'hidden';
  document.getElementById('hud').appendChild(row);
  pathLine = document.createElement('div');
  pathLine.id = 'hud-path';
  pathLine.className = 'hidden';
  document.getElementById('hud-rank').insertAdjacentElement('afterend', pathLine);
}

// his path under his rank ("Swordsman"), or nothing
export function setPathLine(text) {
  if (!pathLine) return;
  pathLine.textContent = text ?? '';
  pathLine.classList.toggle('hidden', !text);
}

// bar: arts.bar() — [{ slot, art, state, wait }]; shown: false hides the row (no path, or a place of peace)
// note: the small word under a tile for a state that wants one
export function drawArtBar(bar, shown, levelWord) {
  if (!row) return;
  const on = shown && bar.length > 0;
  row.classList.toggle('hidden', !on);
  document.body.classList.toggle('has-arts', on); // (the toasts stand clear of the row: ascent.css)
  if (!on) return;
  const key = bar.map((b) => b.art.id).join(',');
  if (key !== drawnFor) {
    drawnFor = key;
    row.innerHTML = bar
      .map((b) => `<div class="art-tile" data-art="${b.art.id}" data-slot="${b.slot}"><span class="art-key">${b.slot}</span><span class="art-name">${esc(b.art.name)}</span><span class="art-note"></span><i class="art-veil"></i></div>`)
      .join('');
    tiles = [...row.children].map((el) => ({ el, veil: el.querySelector('.art-veil'), note: el.querySelector('.art-note'), state: '', wait: -1, word: '' }));
  }
  bar.forEach((b, i) => {
    const t = tiles[i];
    if (t.state !== b.state) {
      t.state = b.state;
      t.el.dataset.state = b.state;
    }
    const word = b.state === 'locked' ? levelWord(b.art) : b.state === 'unlearned' ? 'ask Sir Warin' : b.state === 'nofocus' ? 'X: spellcaster' : '';
    if (t.word !== word) {
      t.word = word;
      t.note.textContent = word;
    }
    const wait = b.state === 'wait' ? Math.round(b.wait * 100) : 0;
    if (t.wait !== wait) {
      t.wait = wait;
      t.veil.style.height = `${wait}%`;
    }
  });
}

// a tile blinks when its art was asked for and could not be done
export function nudgeArt(id) {
  const t = tiles.find((q) => q.el.dataset.art === id);
  if (!t) return;
  t.el.classList.remove('nudge');
  void t.el.offsetWidth; // (so the animation plays again)
  t.el.classList.add('nudge');
}
