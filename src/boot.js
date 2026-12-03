// The page's first step (index.html loads this, and this loads the game).
//
// A player signed in to an account (src/account/sync.js) may have done deeds on
// his phone, or played at another computer, since this browser last saw the
// save. So before the game loads its save, the account is asked — for a few
// seconds at most — and a newer save is put in the browser's store, to be
// loaded like any other. With nobody signed in (and in the test world) there is
// nothing to ask, and the game begins at once.
import './proving/proving.js'; // first: the test world's clock is set before anything asks the time
import { bootGate } from './account/sync.js';
import { session } from './account/session.js';

async function boot() {
  let line = null;
  let shown = null;
  if (session()) {
    // said only if the answer is slow in coming
    shown = setTimeout(() => {
      line = document.createElement('div');
      line.id = 'boot-line';
      line.textContent = 'Fetching your save from your account…';
      line.style.cssText =
        'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;z-index:40;pointer-events:none;' +
        'color:#ead9b0;font:italic 20px "IM Fell English",Georgia,serif;text-shadow:0 2px 8px #000;';
      document.body.appendChild(line);
    }, 500);
    await bootGate().catch(() => false);
  }
  await import('./main.js');
  clearTimeout(shown);
  line?.remove();
}

boot();
