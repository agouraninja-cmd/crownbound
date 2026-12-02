// The settings (Esc): the game's own options, kept apart from the Tome, which
// is thy character. The realm waits while they are open, as under any panel.
//   Return to the game · The Reins (how the camera answers) · The Keys (a fold)
//   · How to Play (a fold: the rules of the realm, once the Village Charter)
//   · The Sage (his key) · The Scribe (a copy of the save) · The Proving Ground
// The Reins, the Sage, the Scribe and the Proving Ground's door lived at the
// bottom of the Tome until 2026-12-02; their data-* hooks are unchanged.
import { exportSave, isSaveText, importSave, getVow } from '../state/state.js';
import { CONFIG } from '../state/config.js';
import { mouseFeelId, setMouseFeel } from '../state/prefs.js';
import { PROVING, worldUrl } from '../proving/proving.js';
import { todayStr } from '../state/dates.js';
import { sageEnabled, setSageKey } from '../ai/sage.js';
import { keysHtml, rulesHtml } from './rules.js';
import { toast } from './toasts.js';

let body = null;
let resume = () => {}; // panels.js: shut the settings and give the game the mouse again
const openFolds = new Set(); // the folds unfolded this sitting ('keys', 'rules')
let pendingImport = null; // { name, text } awaiting the player's confirmation
let copyVow = false; // the Scribe's copy to carry the vow too (left out unless ticked)

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function fold(key, title, sub, inner) {
  return `<details class="set-fold" data-fold="${key}"${openFolds.has(key) ? ' open' : ''}>
      <summary>${title} <span class="sub">${sub}</span></summary>
      <div class="set-fold-body">${inner}</div>
    </details>`;
}

// everything put back as it was when the settings shut
export function resetSettings() {
  openFolds.clear();
  pendingImport = null;
  copyVow = false;
}

export function renderSettings(el, onResume) {
  body = el;
  if (onResume) resume = onResume;
  draw();
}

function draw() {
  body.innerHTML = `
    <div class="sheet-section set-top">
      <p class="muted">The realm waits while this is open.</p>
      <button class="primary" data-resume>Return to the game</button>
    </div>
    <div class="sheet-section">
      <h2>The Reins <span class="sub">how the camera answers</span></h2>
      <p class="muted">How sharply the camera answers thy mouse, touchpad and arrow keys. Kept to this browser, outside thy save.</p>
      <div class="stat-pick">
        ${CONFIG.mouse.feels
          .map((f) => `<button data-feel="${f.id}"${f.id === mouseFeelId() ? ' class="chosen"' : ''}>${f.name}</button>`)
          .join('')}
      </div>
    </div>
    <div class="sheet-section set-folds">
      ${fold('keys', 'The Keys', 'what each one does', keysHtml())}
      ${fold('rules', 'How to Play', 'the rules of the realm', `<div class="set-rules" data-rules>${rulesHtml()}</div>`)}
    </div>
    <div class="sheet-section">
      <h2>The Sage <span class="sub">names each deed&#8217;s virtue</span></h2>
      ${
        sageEnabled()
          ? `<p class="muted">The sage is in thy service — he names the virtue of each completed
              deed himself, and the chronicler writes of thy weeks. The manual choice returns whenever he falters.</p>
            <div class="row right"><button data-sage-clear>Dismiss the sage</button></div>`
          : `<p class="muted">Grant the sage a key (console.anthropic.com) and he will name the
              virtue of each completed deed, and the chronicler will write of thy weeks. The key
              stays in this browser, outside thy save.</p>
            <div class="row">
              <input type="password" class="grow" data-sage-key placeholder="sk-ant-..." />
              <button data-sage-set>Appoint</button>
            </div>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Scribe <span class="sub">a copy of thy save</span></h2>
      <p class="muted">Thy chronicle lives only in this browser. Keep a copy against misfortune.</p>
      ${
        getVow() && !pendingImport
          ? `<label class="scribe-vow"><input type="checkbox" data-export-vow ${copyVow ? 'checked' : ''} /> Put thy vow in the copy too</label>
            <p class="muted">Left out unless ticked. A copy restored without it leaves thy vow as it is.</p>`
          : ''
      }
      ${
        pendingImport
          ? `<p>Replace thy current chronicle with “${esc(pendingImport.name)}”? All present progress yields to the copy.</p>
            <div class="row">
              <button class="primary" data-import-confirm>Restore the copy</button>
              <button data-import-cancel>Keep mine</button>
            </div>`
          : `<div class="row">
              <button data-export>Download a copy</button>
              <button data-import-pick>Restore from a copy</button>
              <input type="file" accept=".json,application/json" data-import-file class="hidden" />
            </div>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Proving Ground <span class="sub">the test world</span></h2>
      ${
        PROVING
          ? `<p class="muted">Thou standest in the test world. Nothing done here touches thy true
              chronicle. Press / for its commands.</p>
            <div class="row right"><button data-world="true">Return to the true realm</button></div>`
          : `<p class="muted">A second world for trying things out: its own save, commands to set
              anything, and days that pass when told to. Nothing done there touches this chronicle.</p>
            <div class="row right"><button data-world="test">Enter the test world</button></div>`
      }
    </div>`;
  bind();
}

function bind() {
  body.querySelector('[data-resume]').addEventListener('click', () => resume());

  // a fold stays as he left it while the settings are open, whatever is redrawn
  for (const d of body.querySelectorAll('[data-fold]')) {
    d.addEventListener('toggle', () => {
      if (d.open) openFolds.add(d.dataset.fold);
      else openFolds.delete(d.dataset.fold);
    });
  }

  for (const btn of body.querySelectorAll('[data-feel]')) {
    btn.addEventListener('click', () => {
      if (btn.dataset.feel === mouseFeelId()) return;
      setMouseFeel(btn.dataset.feel);
      toast(`The reins are set ${btn.textContent.toLowerCase()}.`, '');
      draw();
    });
  }

  body.querySelector('[data-sage-set]')?.addEventListener('click', () => {
    const k = body.querySelector('[data-sage-key]').value.trim();
    if (!k) return;
    setSageKey(k);
    toast('The sage enters thy service.', 'gold');
    draw();
  });
  body.querySelector('[data-sage-clear]')?.addEventListener('click', () => {
    setSageKey(null);
    toast('The sage departs the village.', '');
    draw();
  });

  body.querySelector('[data-export]')?.addEventListener('click', () => {
    const blob = new Blob([exportSave({ vow: copyVow })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `crownbound-save-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('The scribe copies thy chronicle.', 'gold');
  });
  body.querySelector('[data-export-vow]')?.addEventListener('change', (e) => {
    copyVow = e.target.checked;
  });

  const fileInput = body.querySelector('[data-import-file]');
  body.querySelector('[data-import-pick]')?.addEventListener('click', () => fileInput.click());
  fileInput?.addEventListener('change', async () => {
    const f = fileInput.files[0];
    if (!f) return;
    const text = await f.text();
    if (!isSaveText(text)) {
      toast('That scroll is no chronicle of this realm.', 'grim');
      fileInput.value = '';
      return;
    }
    pendingImport = { name: f.name, text };
    draw();
  });
  body.querySelector('[data-import-confirm]')?.addEventListener('click', () => {
    if (importSave(pendingImport.text)) {
      toast('The chronicle is restored. The realm awakens anew.', 'gold');
      setTimeout(() => location.reload(), 900);
    } else {
      toast('That scroll is no chronicle of this realm.', 'grim');
      pendingImport = null;
      draw();
    }
  });
  body.querySelector('[data-import-cancel]')?.addEventListener('click', () => {
    pendingImport = null;
    draw();
  });

  // the other world is this same page with ?test=1 on its address (or off it)
  body.querySelector('[data-world]').addEventListener('click', (e) => {
    location.href = worldUrl(e.target.dataset.world === 'test');
  });

  // what is typed here reaches nothing else in the game (Esc still shuts the settings)
  for (const inp of body.querySelectorAll('input')) {
    inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') e.stopPropagation();
    });
  }
}
