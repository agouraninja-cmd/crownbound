// The settings (Esc): the game's own options, kept apart from the Tome, which
// is thy character. The realm waits while they are open, as under any panel.
//   Return to the game · The Reins (how the camera answers)
//   · The Keys (a fold) · How to Play (a fold: the rules of the realm, once the
//   Village Charter) · The Sage (what he costs; nothing to set up) · The Scribe
//   (a copy of the save) · The Proving Ground
// Since v5 the panel has a second tab, Character (ui/character.js): his figure
// in his path's outfit, his virtues, his arts and the Ascension's work.
// The Reins, the Sage, the Scribe and the Proving Ground's door lived at the
// bottom of the Tome until 2026-12-02; their data-* hooks are unchanged.
// The Quest Board was opened from here from 2026-12-09 until 2026-12-12, when it
// became the journal's Deeds page. Since the same day's evening the journal is the
// panel's third tab, Journal (the owner: "just move that to settings with the escape
// button it will be labeled in one of the tabs as journal"): it is the journal panel
// itself (panels.js), shown in the settings' place with the same row of tabs.
import { exportSave, isSaveText, importSave, getVow } from '../state/state.js';
import { CONFIG } from '../state/config.js';
import { heroLookId, setHeroLook, HERO_OUTFITS, heroOutfitId, setHeroOutfit } from '../player/heroLook.js';
import { mouseFeelId, setMouseFeel, lightingId, setLighting, voicesOn, setVoicesOn, voiceVolume, setVoiceVolume, voicesMoveOn, setVoicesMoveOn } from '../state/prefs.js';
import { voicesSummary, sampleEmotions, sampleVoices, stopSpeaking } from './speech.js';
import { PROVING, worldUrl } from '../proving/proving.js';
import { todayStr } from '../state/dates.js';
import { sageEnabled, lastJudgmentCost } from '../ai/sage.js';
import { spentToday } from '../ai/voices.js';
import { spentToday as tutorSpentToday, lastTutorCost } from '../ai/tutorLedger.js';
import { aiReady } from '../ai/line.js';
import { TUTORS } from '../school/tutors.js';
import { keysHtml, rulesHtml } from './rules.js';
import { toast } from './toasts.js';
import { renderCharacter, disposeCharacter } from './character.js';

let body = null;
let resume = () => {}; // panels.js: shut the settings and give the game the mouse again
let toChronicle = () => {};
let toJournal = () => {}; // panels.js: the Journal tab — the journal panel shown in the settings' place
const openFolds = new Set(); // the folds unfolded this sitting ('keys', 'rules')
let pendingImport = null; // { name, text } awaiting the player's confirmation
let copyVow = false; // the Scribe's copy to carry the vow too (left out unless ticked)
// The panel has two tabs (v5, the owner: "In a separate tab from Settings, when you press Escape,
// you should have a character page"): Settings, which Esc opens on, and Character (ui/character.js).
let tab = 'settings';
// the Esc panel's tabs, in their order — the journal panel draws the same row (escTabsHtml)
export const ESC_TABS = [
  ['settings', 'Settings'],
  ['character', 'Character'],
  ['journal', 'Journal'],
];
const TABS = ESC_TABS.filter(([id]) => id !== 'journal'); // the two drawn here

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// what a judgment of the sage's costs: the limit he is held to, and the last one's true cost
function sageCostLine() {
  const last = lastJudgmentCost();
  return `<p class="muted" data-sage-cost>He is asked only while a judgment costs under ${CONFIG.sage.maxCents}¢ (${CONFIG.sage.model})${
    last ? ` — his last cost ${last.cents.toFixed(4)}¢ (${last.inTok} + ${last.outTok} tokens).` : '.'
  }</p>`;
}

// the neighbours' free talk, through the same server: the day's replies against the day's limit, and what they cost
function voicesLine() {
  const v = CONFIG.voices;
  const s = spentToday();
  return `<p class="muted" data-voices-line>${CONFIG.folk.flaxwife.name}, ${CONFIG.folk.clerkwife.name} and
    ${CONFIG.folk.farmer.name} can also talk freely: visit one and choose “Talk about something else…”, then type
    whatever you like. A reply costs about 0.03¢; they answer at most ${v.perDay} times a day${
      sageEnabled() ? ` — ${s.replies} so far today (${s.cents.toFixed(3)}¢)` : ''
    }.</p>`;
}

// the library's tutors, through the same server (src/ai/tutor.js): the day's answers on this device and the last one's cost
function tutorLine() {
  const t = CONFIG.tutor;
  const s = tutorSpentToday();
  const last = lastTutorCost();
  const names = TUTORS.map((x) => x.short).join(', ').replace(/, ([^,]*)$/, ' and $1');
  return `<p class="muted" data-tutor-line>The tutors in the library’s Quiet Rooms (${names}) answer questions about
    your lessons too — about a cent an answer, at most ${t.perDay} a day on this device${
      aiReady() || s.replies ? ` — ${s.replies} so far today (${s.cents.toFixed(2)}¢)` : ''
    }${last ? `; the last cost ${last.cents.toFixed(2)}¢` : ''}. Without the server they answer from the lesson’s own words.</p>`;
}

function fold(key, title, sub, inner) {
  return `<details class="set-fold" data-fold="${key}"${openFolds.has(key) ? ' open' : ''}>
      <summary>${title} <span class="sub">${sub}</span></summary>
      <div class="set-fold-body">${inner}</div>
    </details>`;
}

// everything put back as it was when the settings shut
export function resetSettings() {
  stopSpeaking('sample');
  openFolds.clear();
  pendingImport = null;
  copyVow = false;
  tab = 'settings';
  disposeCharacter(); // (its figure's drawing surface is given back)
}

// which tab is shown ('settings' | 'character') — and, for main.js and the suite, a way to show one
// ('journal' hands over to the journal panel)
export const settingsTab = () => tab;
export function showSettingsTab(id) {
  if (id === 'journal') return toJournal();
  if (!body || !TABS.some(([t]) => t === id)) return;
  tab = id;
  draw();
}

// the row of tabs, with `chosen` marked — drawn here and over the journal
export const escTabsHtml = (chosen) => `
    <div class="set-tabs" role="tablist">
      ${ESC_TABS.map(([id, name]) => `<button role="tab" data-tab="${id}"${id === chosen ? ' class="chosen" aria-selected="true"' : ' aria-selected="false"'}>${name}</button>`).join('')}
    </div>`;
const tabsHtml = () => escTabsHtml(tab);
function bindTabs() {
  for (const b of body.querySelectorAll('[data-tab]')) b.addEventListener('click', () => b.dataset.tab !== tab && showSettingsTab(b.dataset.tab));
  const title = body.closest('.panel')?.querySelector('h1');
  if (title) title.textContent = TABS.find(([id]) => id === tab)[1];
}

export function renderSettings(el, onResume, onJournal, onChronicle) {
  body = el;
  if (onResume) resume = onResume;
  if (onJournal) toJournal = onJournal;
  if (onChronicle) toChronicle = onChronicle;
  draw();
}

function draw() {
  disposeCharacter();
  if (tab === 'character') {
    body.innerHTML = `${tabsHtml()}
      <div class="sheet-section set-top">
        <p class="muted">The game is paused while this is open.</p>
        <button class="primary" data-resume>Return to the game</button>
        <button data-chronicle>Chronicle</button>
      </div>
      <div data-character></div>`;
    body.querySelector('[data-resume]').addEventListener('click', () => resume());
    bindTabs();
    body.querySelector('[data-chronicle]').addEventListener('click', toChronicle);
    renderCharacter(body.querySelector('[data-character]'));
    return;
  }
  body.innerHTML = `${tabsHtml()}
    <div class="sheet-section set-top">
      <p class="muted">The game is paused while this is open.</p>
      <button class="primary" data-resume>Return to the game</button>
    </div>
    <div class="sheet-section">
      <h2>The Reins <span class="sub">camera speed</span></h2>
      <p class="muted">How quickly the camera turns with your mouse, touchpad and arrow keys. Kept in this browser, outside your save.</p>
      <div class="stat-pick">
        ${CONFIG.mouse.feels
          .map((f) => `<button data-feel="${f.id}"${f.id === mouseFeelId() ? ' class="chosen"' : ''}>${f.name}</button>`)
          .join('')}
      </div>
    </div>
    <div class="sheet-section">
      <h2>Lighting <span class="sub">looks or speed</span></h2>
      <p class="muted">Rich is the newer lighting: a warmer color grade, the sun glowing in the haze, soft shade where things meet the ground, and windows that glow at night. Classic is the older, simpler lighting, a little easier on a slow computer. Changing it reloads the game (your progress is saved). Kept in this browser, outside your save.</p>
      <div class="stat-pick">
        <button data-lighting="rich"${lightingId() === 'rich' ? ' class="chosen"' : ''}>Rich</button>
        <button data-lighting="classic"${lightingId() === 'classic' ? ' class="chosen"' : ''}>Classic (faster)</button>
      </div>
    </div>
    <div class="sheet-section">
      <h2>Your Character's Look <span class="sub">a test</span></h2>
      <p class="muted">Classic is the figure the game has always had. Realistic is a test of a lifelike body: real proportions, skin, eyes and hair, in a wool tunic, hose and boots, moving with the same animations. It is only you: the villagers are unchanged, and your outfit as a squire or knight is not made for it yet. Changing it reloads the game (your progress is saved). Kept in this browser, outside your save.</p>
      <div class="stat-pick">
        <button data-hero-look="classic"${heroLookId() === 'classic' ? ' class="chosen"' : ''}>Classic</button>
        <button data-hero-look="real"${heroLookId() === 'real' ? ' class="chosen"' : ''}>Realistic (test)</button>
      </div>
      ${heroLookId() === 'real' ? `<p class="muted">The realistic body's outfit: mock-ups to compare. Changing it reloads the game.</p>
      <div class="stat-pick">
        ${HERO_OUTFITS.map((o) => `<button data-hero-outfit="${o.id}"${heroOutfitId() === o.id ? ' class="chosen"' : ''}>${o.name}</button>`).join('')}
      </div>` : ''}
    </div>
    ${voicesSection()}
    <div class="sheet-section set-folds">
      ${fold('keys', 'The Keys', 'what each one does', keysHtml())}
      ${fold('rules', 'How to Play', 'the rules of the realm', `<div class="set-rules" data-rules>${rulesHtml()}</div>`)}
    </div>
    <div class="sheet-section">
      <h2>The Sage <span class="sub">names each deed&#8217;s virtue</span></h2>
      <p class="muted" data-sage-line>${
        sageEnabled()
          ? `The sage is working for you — he names the virtue of each deed you set on the calendar
              (its color there), and of each bounty and campaign you complete. Whenever he can’t, you
              choose by hand.`
          : `The sage can’t be reached just now, so you name each deed’s virtue by hand. He will be back
              on a later visit.`
      } Nothing to set up: the sage works for every player.</p>
      ${sageCostLine()}
      ${voicesLine()}
      ${tutorLine()}
    </div>
    <div class="sheet-section">
      <h2>The Scribe <span class="sub">back up your save</span></h2>
      <p class="muted">Your save lives only in this browser. Keep a backup copy in case something goes wrong.</p>
      ${
        getVow() && !pendingImport
          ? `<label class="scribe-vow"><input type="checkbox" data-export-vow ${copyVow ? 'checked' : ''} /> Put your vow in the copy too</label>
            <p class="muted">Left out unless ticked. Restoring a copy without it leaves your vow as it is.</p>`
          : ''
      }
      ${
        pendingImport
          ? `<p>Replace your current save with “${esc(pendingImport.name)}”? All your current progress will be replaced by the copy.</p>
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
          ? `<p class="muted">You are in the test world. Nothing done here touches your real
              save. Press / for its commands.</p>
            <div class="row right"><button data-world="true">Return to the real game</button></div>`
          : `<p class="muted">A second world for trying things out: its own save, commands to set
              anything, and days that pass when you tell them to. Nothing done there touches this save.</p>
            <div class="row right"><button data-world="test">Enter the test world</button></div>`
      }
    </div>`;
  bind();
}

// ---------- the voices (src/ui/speech.js) ----------

// a few of the village, for "Hear the village": each in the voice the game gives them
const SAMPLE = [
  { who: CONFIG.folk.flaxwife.name, text: 'Good morning, neighbor. The flax is coming up well.' },
  { who: CONFIG.folk.farmer.name, text: 'Ground’s fit today. Mind the furrows.' },
  { who: 'Sir Warin', text: 'Again. Slower this time, and keep your feet under you.' },
  { who: CONFIG.folk.weaver.name, text: 'You again? I was starting to hope you’d come by.' },
];

function voicesSection() {
  const v = voicesSummary();
  const kinds = v.cast
    ? 'The cast speaks on this device. The first time you play with voices on, the game downloads about 50 MB of voice files. Your browser’s voices can fill in if needed.'
    : !v.can
      ? 'Speech is unavailable here. You can still read every line in the box.'
      : !v.any
        ? 'Waiting for an English voice from this browser.'
        : `This browser has ${v.women} ${v.women === 1 ? 'woman’s voice' : 'women’s voices'} and ${v.men} ${v.men === 1 ? 'man’s voice' : 'men’s voices'} available as a fallback.`;
  const on = voicesOn();
  const auto = voicesMoveOn();
  return `
    <div class="sheet-section" data-voices-section>
      <h2>Voices <span class="sub">the folk speak aloud</span></h2>
      <p class="muted">Each character keeps their own voice. Your lines and the narrator’s stay in the subtitles. These settings apply to this browser.</p>
      <p class="muted" data-voice-kinds>${kinds}</p>
      <div class="stat-pick">
        <button data-voices="on"${on ? ' class="chosen"' : ''}>Spoken, with subtitles</button>
        <button data-voices="off"${!on ? ' class="chosen"' : ''}>Subtitles only</button>
      </div>
      ${
        on && v.can
          ? `<div class="voice-row"><label>Volume <input type="range" min="0" max="1" step="0.05" value="${voiceVolume()}" data-voice-volume /></label>
              <button data-voice-sample>Hear the village</button>
              <button data-voice-emotions title="Happy, angry, scared, sad">Hear Mabel’s moods</button></div>
            <p class="muted">Once a line has been said:</p>
            <div class="stat-pick">
              <button data-voice-auto="on"${auto ? ' class="chosen"' : ''}>Move on by itself</button>
              <button data-voice-auto="off"${!auto ? ' class="chosen"' : ''}>Wait for E</button>
            </div>
            <p class="muted">E, Enter or Space always moves on at once, cutting the voice short.</p>`
          : ''
      }
    </div>`;
}

function bind() {
  bindTabs();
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
      toast(`Camera speed set to ${btn.textContent.toLowerCase()}.`, '');
      draw();
    });
  }

  for (const btn of body.querySelectorAll('[data-lighting]')) {
    btn.addEventListener('click', () => {
      if (btn.dataset.lighting === lightingId()) return;
      setLighting(btn.dataset.lighting);
      location.reload(); // the lighting is laid into the shaders and the world as they are built
    });
  }

  for (const btn of body.querySelectorAll('[data-hero-look]')) {
    btn.addEventListener('click', () => {
      if (btn.dataset.heroLook === heroLookId()) return;
      setHeroLook(btn.dataset.heroLook);
      // the choice is read at load (the rig's measures are laid as it is built); an address that names one would win
      const url = new URL(location.href);
      url.searchParams.delete('hero');
      location.replace(url.toString());
    });
  }

  for (const btn of body.querySelectorAll('[data-hero-outfit]')) {
    btn.addEventListener('click', () => {
      if (btn.dataset.heroOutfit === heroOutfitId()) return;
      setHeroOutfit(btn.dataset.heroOutfit);
      const url = new URL(location.href);
      url.searchParams.delete('outfit');
      location.replace(url.toString());
    });
  }
  for (const btn of body.querySelectorAll('[data-voices]')) {
    btn.addEventListener('click', () => {
      setVoicesOn(btn.dataset.voices === 'on');
      if (!voicesOn()) stopSpeaking();
      draw();
    });
  }
  for (const btn of body.querySelectorAll('[data-voice-auto]')) {
    btn.addEventListener('click', () => {
      setVoicesMoveOn(btn.dataset.voiceAuto === 'on');
      draw();
    });
  }
  body.querySelector('[data-voice-volume]')?.addEventListener('change', (e) => setVoiceVolume(e.target.value));
  body.querySelector('[data-voice-emotions]')?.addEventListener('click', sampleEmotions);
  body.querySelector('[data-voice-sample]')?.addEventListener('click', () => sampleVoices(SAMPLE));

  body.querySelector('[data-export]')?.addEventListener('click', () => {
    const blob = new Blob([exportSave({ vow: copyVow })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `crownbound-save-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Your save was copied to a file.', 'gold');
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
      toast('That file isn’t a save from this game.', 'grim');
      fileInput.value = '';
      return;
    }
    pendingImport = { name: f.name, text };
    draw();
  });
  body.querySelector('[data-import-confirm]')?.addEventListener('click', () => {
    if (importSave(pendingImport.text)) {
      toast('Your save is restored. The game is reloading.', 'gold');
      setTimeout(() => location.reload(), 900);
    } else {
      toast('That file isn’t a save from this game.', 'grim');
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
