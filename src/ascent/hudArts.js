// The arts on the HUD (v5; The Four Masters): six small tiles along the foot of the screen, one for each
// number key, showing whatever he has set on that key (the Character page) — and his title under his rank.
// A tile shows its key, the art's name, and how it stands: ready (gold), waiting (a veil that drains as the
// cooldown runs out), or on (an art that lasts: its key ends it). A key with nothing on it is a tile with its
// number and nothing else. Nothing here is clicked: the keys do the work. Drawn only once he has a mentor.

let row = null;
let titleLine = null;
let tiles = [];
let drawnFor = '';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function initArtBar() {
  row = document.createElement('div');
  row.id = 'hud-arts';
  row.className = 'hidden';
  document.getElementById('hud').appendChild(row);
  titleLine = document.createElement('div');
  titleLine.id = 'hud-path'; // (its id from v5, when the line was his path: the smoke suite reads it)
  titleLine.className = 'hidden';
  document.getElementById('hud-rank').insertAdjacentElement('afterend', titleLine);
}

// his title under his rank ("Swordsman"), or nothing
export function setTitleLine(text) {
  if (!titleLine) return;
  titleLine.textContent = text ?? '';
  titleLine.classList.toggle('hidden', !text);
}

const tileOf = (b) =>
  b.art
    ? `<div class="art-tile" data-art="${b.art.id}" data-slot="${b.slot}"><span class="art-key">${b.slot}</span><span class="art-name">${esc(b.art.name)}</span><span class="art-note"></span><i class="art-veil"></i></div>`
    : `<div class="art-tile" data-slot="${b.slot}" data-state="empty"><span class="art-key">${b.slot}</span></div>`;

// bar: arts.bar() — [{ slot, art | null, state, wait }]; shown: false hides the row (no mentor, or a place of
// peace). note(b): the small word under a tile, for a state that wants one ('' for none) — ascent.js's to say.
export function drawArtBar(bar, shown, note) {
  if (!row) return;
  const on = shown && bar.length > 0;
  row.classList.toggle('hidden', !on);
  document.body.classList.toggle('has-arts', on); // (the toasts stand clear of the row: ascent.css)
  if (!on) return;
  // drawn again only when what is on the keys has changed
  const key = bar.map((b) => `${b.slot}:${b.art?.id ?? ''}`).join(',');
  if (key !== drawnFor) {
    drawnFor = key;
    row.innerHTML = bar.map(tileOf).join('');
    tiles = bar.map((b, i) => {
      const el = row.children[i];
      return { el, slot: b.slot, veil: el.querySelector('.art-veil'), note: el.querySelector('.art-note'), state: b.art ? '' : 'empty', wait: -1, word: '' };
    });
  }
  bar.forEach((b, i) => {
    const t = tiles[i];
    if (!t || !b.art) return; // (an empty key: its number, and nothing more to draw)
    if (t.state !== b.state) {
      t.state = b.state;
      t.el.dataset.state = b.state;
    }
    const word = note(b) ?? '';
    if (t.word !== word && t.note) {
      t.word = word;
      t.note.textContent = word;
    }
    const wait = b.state === 'wait' ? Math.round(b.wait * 100) : 0;
    if (t.wait !== wait && t.veil) {
      t.wait = wait;
      t.veil.style.height = `${wait}%`;
    }
  });
}

// a key's tile blinks when the key was pressed and nothing could be done
export function nudgeKey(k) {
  const t = tiles.find((q) => q.slot === Number(k));
  if (!t) return;
  t.el.classList.remove('nudge');
  void t.el.offsetWidth; // (so the animation plays again)
  t.el.classList.add('nudge');
}
