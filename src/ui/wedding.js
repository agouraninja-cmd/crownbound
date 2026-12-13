import { sfx } from './audio.js';

// Two pieces of staging for Bonds & Bloodline (src/folk/maidenTalk.js):
//
// veil(on, words) — the evening walk. The scene goes dark UNDER the speech box
//   (the box stays readable over it), with a line of narration while they walk;
//   lifted again when they are back at her door.
//
// playWedding(lines, { onDark }) — the wedding, told over black as the opening
//   tells its dream: the bells, and a line of ink at a time. `onDark` runs once
//   the screen is black (main.js moves the world then: she comes home with him),
//   and the promise settles when the dark has lifted again. Enter, Space or a
//   click hurries it on, a line at a time.

function sheet(id, z) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    el.className = 'bond-sheet';
    el.style.zIndex = String(z);
    el.innerHTML = '<div class="bond-lines"></div>';
    document.body.appendChild(el);
  }
  return el;
}
const later = (ms) => new Promise((done) => setTimeout(done, ms));

export async function veil(on, words = '') {
  const el = sheet('bond-veil', 11); // under the speech box (12), over the HUD
  const lines = el.querySelector('.bond-lines');
  if (on) {
    lines.innerHTML = '';
    if (words) {
      const p = document.createElement('p');
      p.textContent = words;
      lines.appendChild(p);
      requestAnimationFrame(() => p.classList.add('on'));
    }
    el.classList.add('show');
    await later(900);
  } else {
    el.classList.remove('show');
    await later(700);
    if (words) {
      lines.innerHTML = '';
    }
  }
}

export async function playWedding(lines, { onDark } = {}) {
  const el = sheet('bond-wedding', 29); // over everything but the opening
  const box = el.querySelector('.bond-lines');
  box.innerHTML = '';
  el.classList.add('show');
  let hurry = null;
  const skip = (e) => {
    if (e.type === 'keydown' && !['Enter', ' ', 'Escape'].includes(e.key)) return;
    e.preventDefault?.();
    hurry?.();
  };
  window.addEventListener('keydown', skip, true);
  el.addEventListener('click', skip);
  const wait = (ms) =>
    new Promise((done) => {
      const t = setTimeout(done, ms);
      hurry = () => {
        clearTimeout(t);
        done();
      };
    });
  try {
    await later(1000);
    await onDark?.();
    sfx.bells?.();
    for (const text of lines) {
      const p = document.createElement('p');
      p.textContent = text;
      box.appendChild(p);
      requestAnimationFrame(() => p.classList.add('on'));
      await wait(3400);
    }
    await wait(1600);
  } finally {
    window.removeEventListener('keydown', skip, true);
    el.removeEventListener('click', skip);
    hurry = null;
    el.classList.remove('show');
    await later(1100);
    box.innerHTML = '';
  }
}

// for the smoke suite: is either sheet down?
export const bondSheet = () => ({
  veil: !!document.getElementById('bond-veil')?.classList.contains('show'),
  wedding: !!document.getElementById('bond-wedding')?.classList.contains('show'),
});
