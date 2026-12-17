import { saves, accountInfo, logout } from "./account.js";
// Settings owns its markup and draft display choices for one pause session.
// The game supplies the current values, text, and original storage and audio functions.
const art = {
  display: '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  controls: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>',
  voices: '<path d="M8 9l6-5v16l-6-5H3V9h5zM17 8a6 6 0 0 1 0 8M20 5a10 10 0 0 1 0 14"/>',
  guide: '<path d="M6 20H4a2 2 0 0 1-2-2V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v2h-5M5 2a3 3 0 0 1 3 3v11h14v2a4 4 0 0 1-4 4H5a3 3 0 0 0 3-3M18 2a3 3 0 0 0-2 3v11M10 7h3M10 11h3"/>',
  sage: '<path d="M3 12q3-2 5-6l4-4 4 4q2 4 5 6l-2 6-7 4-7-4zM5 16q2-6 7-8 5 2 7 8M8 13l2 1M16 13l-2 1M9 18l3 2 3-2"/>',
  saves: '<path d="M3 21h17M6 17c1-10 6-15 16-15-.3 8-4 13-12 15H6zm0 0-3 3M7 16l10-9M15 11h4"/>',
  styles: '<path d="M3 2l5 2 12 14-2 2L4 7zM14 18l5-5M3 21l6-6M5 13l6 6M14 8l3-4 5-2-2 5-4 4"/>',
  virtues: '<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
  masters: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M4 6a3 3 0 0 0 0 6m16-6a3 3 0 0 1 0 6M1 18q0-4 5-4m12 0q5 0 5 4"/>',
  keys: '<circle cx="16" cy="8" r="6"/><path d="m12 12-10 10m3-3 3 3m0-6 3 3"/>',
  ascension: '<path d="m3 7 5 4 4-8 4 8 5-4-2 10H5zM5 21h14"/>',
  check: '<path d="M5 12l4.5 4.5L19 7" stroke-width="2.5"/>',
  refresh: '<path d="M4 10a8 8 0 0 1 14-4l2 3m0-5v5h-5M20 14a8 8 0 0 1-14 4l-2-3m0 5v-5h5"/>',
  classic: '<path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM12 5 6 8v4q0 4 6 7 6-3 6-7V8zM12 5v14"/>',
  real: '<path d="M3 21c1-4 3-5 6-6l-1-4-1-2 1-4 4-3 5 2 1 4-1 2 2 3h-2l-.5 3-3 1 1 2 5 2M8 9l5-4 4 2M14 10h.5M6 17l6 4 2-2"/>',
  play: '<path d="M6 4l13 8-13 8z" fill="currentColor"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>',
  restore: '<path d="M4 4v6h6M4 10a9 9 0 1 1 .5 6M12 7v5l3 2"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>',
};

function icon(name) {
  return `<svg class="cb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art[name]}</svg>`;
}

const chapters = [
  ["display", "Display"],
  ["controls", "Controls"],
  ["voices", "Voices"],
  ["guide", "How to play"],
  ["sage", "The Sage"],
  ["saves", "Account & saves"],
];

function option(key, id, name, detail = "", image = "") {
  return `<button type="button" data-${key}="${id}" aria-pressed="false">
    ${image}<span class="cb-choice-text"><span>${name}</span>${detail ? `<small>${detail}</small>` : ""}</span>
    <span class="cb-mark">${icon("check")}</span>
  </button>`;
}

function group(title, content, style = "", attr = "") {
  return `<div role="group" aria-label="${title}" class="cb-group" ${attr}>
    <h3>${title}</h3><div class="cb-options ${style}">${content}</div>
  </div>`;
}

function displayPage(game) {
  const landscape = file => `<img src="./assets/settings-${file}.webp" alt="" width="1056" height="352">`;
  return `<div class="menu-paper">
      <div class="j-heading">${icon("display")}<h2>Lighting<span class="sub">Apply changes to reload the game. Your progress is saved and display preferences stay in this browser.</span></h2></div>
      <div class="cb-options cb-scenes" role="group" aria-label="Lighting">
        ${option("lighting", "rich", "Rich", "Warm sunlight, soft shadows and glowing windows at night.", landscape("valley"))}
        ${option("lighting", "classic", "Classic", "Simpler lighting for smoother play on slower computers.", landscape("classic"))}
      </div>
    </div>
    <div class="menu-paper">
      <div class="j-heading">${icon("real")}<h2>Character style</h2></div>
      <div class="cb-options cb-looks" role="group" aria-label="Character style">
        ${option("hero-look", "classic", "Classic", "Original low-poly figure with full armor sets.", icon("classic"))}
        ${option("hero-look", "real", "Realistic", "Natural proportions, detailed clothes and facial movement.", icon("real"))}
      </div>
      ${group("Outfit", game.outfits.map(o => option("hero-outfit", o.id, o.name)).join(""), "cb-outfits", "data-outfits")}
    </div>
    <div class="cb-apply" hidden>
      <span role="status">Display changes pending</span>
      <button data-discard>Discard</button>
      <button class="cb-solid" data-apply>${icon("refresh")}Apply &amp; reload</button>
    </div>`;
}

function controlsPage(game) {
  return `<p class="cb-intro">Camera speed applies immediately to your mouse, touchpad and arrow keys.</p>
    ${group("Camera speed", game.feels.map(f => option("feel", f.id, f.name)).join(""), "cb-speed")}
    <div class="cb-group cb-keys"><h3>The keys</h3>${game.keys()}</div>`;
}

function voicePage(game) {
  const v = game.voice;
  const info = v.cast
    ? "The first time voices play, the game downloads about 50 MB. Browser voices can fill in if needed."
    : !v.can ? "Speech is unavailable on this device. You can still read every line in the subtitles."
    : !v.any ? "Waiting for an English voice from your browser."
    : `Browser fallback available with ${v.women} female and ${v.men} male voices.`;
  return `<p class="cb-intro">Each character has a distinct voice. Your lines and the narrator’s appear as subtitles.</p>
    ${group("Dialogue", option("voices", "on", "Spoken with subtitles") + option("voices", "off", "Subtitles only"))}
    <p class="cb-help" data-voice-kinds>${info}</p>
    <div data-audio>
      <div class="cb-group">
        <h3><label for="cb-volume">Voice volume</label></h3>
        <div class="cb-volume">${icon("voices")}
          <input type="range" id="cb-volume" min="0" max="1" step="0.05" value="${game.volume}" data-voice-volume>
          <output for="cb-volume"></output>
        </div>
        <div class="cb-actions">
          <button data-voice-sample>${icon("play")}Hear the village</button>
          <button data-voice-emotions title="Happy, angry, scared, sad">${icon("play")}Hear Mabel’s moods</button>
          <button data-stop hidden>Stop preview</button>
        </div>
      </div>
      ${group("After each line", option("voice-auto", "on", "Continue automatically") + option("voice-auto", "off", "Wait for E"))}
      <p class="cb-help">Press <kbd>E</kbd>, <kbd>Enter</kbd> or <kbd>Space</kbd> to skip to the next line at any time.</p>
    </div>`;
}

function guidePage() {
  return `<label class="cb-search">${icon("search")}<input type="search" placeholder="Search the guide" aria-label="Search the guide"></label>
    <p role="status" class="cb-help" hidden>No matching topics. Try another word.</p>
    <div class="cb-rules" data-rules></div>`;
}

function sagePage(game) {
  return `<p class="cb-intro">The Sage names the virtue of each deed, bounty and campaign.</p>
    <section class="cb-group"><h3>Virtue judgments</h3>
      <p data-sage-line>${game.sage ? "The Sage is available. If he can’t name a virtue, you can choose it yourself." : "The Sage is unavailable right now. Choose each virtue by hand until he returns."}</p>
      ${game.sageCost()}
    </section>
    <section class="cb-group"><h3>Village conversations</h3>${game.neighbors()}</section>
    <section class="cb-group"><h3>Library tutors</h3>${game.tutors()}</section>`;
}

function savesPage(game) {
  return `<p class="cb-intro">You’re in the ${game.testWorld ? "test world" : "main world"}. Each world has its own save.</p>
    <section class="cb-group">
      ${accountInfo ? `<h3>Logged in as <span data-account-name></span></h3>
        <p data-account-status role="status"></p>
        <p class="cb-help">Progress, journal entries, vows and bookmarks save automatically. Display and audio settings stay on this device.</p>
        <div class="cb-actions">
          <button class="cb-solid" data-save-now>${icon("saves")}Save now</button>
          <button data-logout>Log out</button>
        </div>` : `<h3>Playing as a guest</h3>
        <p>Your progress stays in this browser. Log in to continue across devices.</p>
        <div class="cb-actions"><button class="cb-solid" data-auth="login">Log in</button><button data-auth="create">Create account</button></div>`}
    </section>
    <section class="cb-group">
      <h3>Back up your save</h3>
      <p>Download a copy of your progress before switching browsers or clearing your data.</p>
      ${game.hasVow ? `<label class="cb-vow"><input type="checkbox" data-export-vow>Include my vow in the backup</label>
        <p class="cb-help">Your vow stays private by default. Restoring a copy without it keeps your current vow.</p>` : ""}
      <div class="cb-actions">
        <button class="cb-solid" data-export>${icon("download")}Download a copy</button>
        <button data-import-pick>${icon("restore")}Restore from a copy</button>
        <input type="file" accept=".json,application/json" data-import-file hidden>
      </div>
      <p class="cb-help" role="status" data-save-status></p>
      <div class="cb-confirm" hidden>
        <h3>Replace this save?</h3>
        <p>Restoring “<strong data-filename></strong>” will replace all progress in this world.</p>
        <div class="cb-actions"><button data-import-cancel>Keep my save</button><button data-import-confirm>Replace my save</button></div>
      </div>
    </section>
    <section class="cb-group"><h3>The Proving Ground</h3>
      <p>${game.testWorld ? "You’re in the test world. Press <kbd>/</kbd> for commands. Actions here leave your main save untouched." : "Try commands and advance time at your own pace in the test world. Your main save stays untouched."}</p>
      <div class="cb-actions"><button data-world="${game.testWorld ? "true" : "test"}">${game.testWorld ? "Return to the main world" : "Enter the test world"}</button></div>
    </section>`;
}

function select(root, key, value) {
  for (const button of root.querySelectorAll(`[data-${key}]`)) {
    const active = button.getAttribute("data-" + key) === value;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("chosen", active);
  }
}

async function beforeTravel() {
  if (accountInfo) await saves.flush();
  else sessionStorage.setItem("crownbound:action", "guest");
}

function bindDisplay(page, game) {
  const initial = game.display;
  const draft = { ...initial };
  const fields = { lighting: "lighting", "hero-look": "look", "hero-outfit": "outfit" };
  const applyBar = page.querySelector(".cb-apply");
  const hasOutfitChange = () => draft.look === "real" && draft.outfit !== initial.outfit;
  function sync() {
    for (const [key, field] of Object.entries(fields)) select(page, key, draft[field]);
    page.querySelector("[data-outfits]").hidden = draft.look !== "real";
    const dirty = draft.lighting !== initial.lighting || draft.look !== initial.look || hasOutfitChange();
    applyBar.hidden = !dirty;
    page.closest("#settings-body").querySelector('[data-section="display"]').classList.toggle("cb-pending", dirty);
  }
  for (const [key, field] of Object.entries(fields)) {
    for (const button of page.querySelectorAll(`[data-${key}]`)) {
      button.onclick = () => { draft[field] = button.getAttribute("data-" + key); sync(); };
    }
  }
  applyBar.querySelector("[data-discard]").onclick = () => {
    Object.assign(draft, initial);
    sync();
    page.querySelector(".chosen").focus();
  };
  applyBar.querySelector("[data-apply]").onclick = async () => {
    await beforeTravel();
    const url = new URL(location.href);
    if (draft.lighting !== initial.lighting) game.setLighting(draft.lighting);
    if (draft.look !== initial.look) {
      game.setLook(draft.look);
      url.searchParams.delete("hero");
    }
    if (hasOutfitChange()) {
      game.setOutfit(draft.outfit);
      url.searchParams.delete("outfit");
    }
    if (url.href !== location.href) location.replace(url.href);
    else location.reload();
  };
  sync();
}

function bindVoices(page, game) {
  const find = selector => page.querySelector(selector);
  const audio = find("[data-audio]");
  const stop = find("[data-stop]");
  const volume = find("[data-voice-volume]");
  const setMode = spoken => {
    select(page, "voices", spoken ? "on" : "off");
    audio.hidden = !spoken || !game.voice.can;
    if (audio.hidden) stop.hidden = true;
  };
  for (const button of page.querySelectorAll("[data-voices]")) {
    button.onclick = () => {
      const spoken = button.dataset.voices === "on";
      game.setVoices(spoken);
      if (!spoken) game.stopSample();
      setMode(spoken);
    };
  }
  for (const button of page.querySelectorAll("[data-voice-auto]")) {
    button.onclick = () => {
      game.setAuto(button.dataset.voiceAuto === "on");
      select(page, "voice-auto", button.dataset.voiceAuto);
    };
  }
  function readVolume() {
    const label = Math.round(Number(volume.value) * 100) + "%";
    find("output").value = label;
    volume.setAttribute("aria-valuetext", label);
  }
  volume.oninput = () => { readVolume(); game.setVolume(volume.value); };
  readVolume();
  select(page, "voice-auto", game.auto ? "on" : "off");
  setMode(game.voicesOn);
  find("[data-voice-sample]").onclick = () => { game.sample(); stop.hidden = false; };
  find("[data-voice-emotions]").onclick = () => { game.emotions(); stop.hidden = false; };
  stop.onclick = () => { game.stopSample(); stop.hidden = true; };
}

function bindSaves(page, game) {
  const find = selector => page.querySelector(selector);
  const file = find("[data-import-file]");
  const prompt = find(".cb-confirm");
  const status = find("[data-save-status]");
  const picker = find("[data-import-pick]");
  let pending = null;
  find("[data-export]").onclick = () => {
    const copy = game.exportSave({ vow: find("[data-export-vow]")?.checked ?? false });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([copy], { type: "application/json" }));
    link.download = `crownbound-save-${game.saveDate()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    status.textContent = "Backup download started.";
  };
  function clear() {
    pending = null;
    prompt.hidden = true;
    file.value = "";
    find("[data-filename]").textContent = "";
  }
  picker.onclick = () => { clear(); file.click(); };
  file.onchange = async () => {
    const chosen = file.files[0];
    if (!chosen) return;
    status.textContent = "";
    try {
      const data = await chosen.text();
      if (file.files[0] !== chosen || !page.isConnected) return;
      if (!game.validSave(data)) {
        status.textContent = "Choose a Crownbound save file to restore.";
        clear();
        return;
      }
      pending = data;
      find("[data-filename]").textContent = chosen.name;
      prompt.hidden = false;
      find("[data-import-cancel]").focus();
    } catch {
      clear();
      status.textContent = "The file could not be read. Choose another copy.";
    }
  };
  find("[data-import-cancel]").onclick = () => { clear(); picker.focus(); };
  find("[data-import-confirm]").onclick = () => {
    if (!pending) return;
    const restored = game.restore(pending);
    clear();
    if (restored) {
      status.textContent = "Save restored. Reloading the game…";
      beforeTravel().then(() => location.reload());
    } else {
      status.textContent = "This file could not be restored. Choose another copy.";
      picker.focus();
    }
  };
  find("[data-world]").onclick = async () => { await beforeTravel(); location.href = game.worldURL(!game.testWorld); };
}

function setupGuide(page, rules) {
  const list = page.querySelector("[data-rules]");
  list.innerHTML = rules();
  for (const section of list.querySelectorAll(":scope > .sheet-section")) {
    const title = section.querySelector("h2");
    if (!title) continue;
    const topic = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = title.textContent;
    title.remove();
    section.replaceWith(topic);
    topic.append(summary, section);
  }
  const topics = Array.from(list.children);
  const input = page.querySelector("input");
  input.oninput = () => {
    const query = input.value.trim().toLowerCase();
    for (const topic of topics) {
      topic.hidden = !topic.textContent.toLowerCase().replace(/\s+/g, " ").includes(query);
    }
    page.querySelector("[role=status]").hidden = topics.some(t => !t.hidden);
  };
}

// The bar stays mounted while the game swaps panels beneath it.
export function bindGameMenu(menu, switchTo, resume) {
  for (const button of menu.querySelectorAll("[data-tab]")) {
    button.onclick = () => {
      if (!button.classList.contains("chosen")) switchTo(button.dataset.tab);
    };
  }
  menu.querySelector("[data-resume]").onclick = resume;
  menu.addEventListener("keydown", event => {
    if (event.key === "Escape") return;
    // Keep menu navigation and text entry out of the game's key bindings.
    event.stopPropagation();
    if (event.key === "Tab") {
      const stops = [...menu.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")]
        .filter(el => el.tabIndex >= 0 && !el.disabled && el.getClientRects().length);
      const first = stops[0], last = stops.at(-1);
      if (event.target === menu || event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
      return;
    }
    const row = event.target.closest('[role="tablist"], .menu-sections');
    if (!row) return;
    const buttons = [...row.querySelectorAll("button")];
    const index = buttons.indexOf(event.target);
    const move = { ArrowLeft: index - 1, ArrowRight: index + 1, ArrowUp: index - 1,
      ArrowDown: index + 1, Home: 0, End: buttons.length - 1 };
    if (!Object.hasOwn(move, event.key)) return;
    event.preventDefault();
    const next = buttons[(move[event.key] + buttons.length) % buttons.length];
    next.focus();
    next.click();
  });
}

export function selectGameTab(menu, id) {
  for (const button of menu.querySelectorAll("[data-tab]")) {
    const current = button.dataset.tab === id;
    button.classList.toggle("chosen", current);
    button.setAttribute("aria-selected", String(current));
    button.tabIndex = current ? 0 : -1;
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    panel.classList.toggle("hidden", !current);
    if (current) panel.scrollTop = 0;
  }
  if (!menu.contains(document.activeElement)) menu.focus({ preventScroll: true });
}

function cover(title, sections) {
  return `<header class="menu-cover"><div class="menu-width">
    <h1 id="${title.toLowerCase()}-title">${title}</h1>
    <nav class="menu-sections" aria-label="${title} sections">
      ${sections.map(([id, label]) => `<button data-section="${id}">${icon(id)}${label}</button>`).join("")}
    </nav>
  </div></header>`;
}

function bindSections(root, change) {
  const buttons = [...root.querySelectorAll("[data-section]")];
  let active;
  function show(id) {
    if (active === id) return;
    for (const button of buttons) {
      button.setAttribute("aria-current", String(button.dataset.section === id));
    }
    change(id, active);
    active = id;
    root.closest(".panel").scrollTop = 0;
  }
  for (const button of buttons) button.onclick = () => show(button.dataset.section);
  show(buttons[0].dataset.section);
}

export function renderCharacterMenu(root, render, openChronicle) {
  root.innerHTML = '<div class="menu-width" data-character></div>';
  const sheet = root.firstElementChild;
  render(sheet);
  // Keep the same live portrait and event handlers across sheet sections.
  const sections = [
    ["styles", "Styles"], ["virtues", "Virtues"],
    sheet.querySelector("[data-ch-keys]") ? ["keys", "Keys"] : ["masters", "Masters"],
  ];
  if (sheet.querySelector("[data-ch-arc]")) sections.push(["ascension", "Ascension"]);
  root.insertAdjacentHTML("afterbegin", cover("Character", sections));
  bindSections(root, id => {
    sheet.dataset.character = id;
  });
  const nav = root.querySelector(".menu-sections");
  nav.insertAdjacentHTML("beforeend", `<button data-chronicle>${icon("guide")}Chronicle</button>`);
  nav.querySelector("[data-chronicle]").onclick = openChronicle;
}

export function renderCrownboundSettings(root, game) {
  const pages = { display: displayPage, controls: controlsPage, voices: voicePage, guide: guidePage, sage: sagePage, saves: savesPage };
  root.innerHTML = cover("Settings", chapters) + `<div class="cb-book menu-width">
    ${chapters.map(([id, label]) => `<section class="cb-page${id === "display" ? "" : " menu-paper"}" id="cb-${id}" aria-label="${label}" hidden>
      ${id === "display" ? "" : `<div class="j-heading">${icon(id)}<h2>${label}</h2></div>`}
      ${pages[id](game)}
    </section>`).join("")}
  </div>`;
  const find = selector => root.querySelector(selector);
  const controls = find("#cb-controls");
  select(controls, "feel", game.feel);
  for (const button of controls.querySelectorAll("[data-feel]")) {
    button.onclick = () => {
      game.setFeel(button.dataset.feel);
      select(controls, "feel", button.dataset.feel);
    };
  }
  bindDisplay(find("#cb-display"), game);
  bindVoices(find("#cb-voices"), game);
  bindSaves(find("#cb-saves"), game);
  if (accountInfo) {
    find("[data-account-name]").textContent = accountInfo.player;
    find("[data-account-status]").textContent = accountInfo.message;
    find("[data-save-now]").onclick = () => saves.flush();
    find("[data-logout]").onclick = async () => {
      if (!await saves.flush() && !confirm("Progress hasn’t synced. Log out anyway?")) return;
      await logout();
      location.reload();
    };
  } else {
    for (const button of root.querySelectorAll("[data-auth]")) {
      button.onclick = () => {
        sessionStorage.setItem("crownbound:action", button.dataset.auth);
        location.reload();
      };
    }
  }
  bindSections(root, (id, previous) => {
    if (previous === "voices") {
      game.stopSample();
      find("[data-stop]").hidden = true;
    }
    if (id === "guide" && !find("[data-rules]").children.length) setupGuide(find("#cb-guide"), game.rules);
    for (const [key] of chapters) find("#cb-" + key).hidden = key !== id;
  });
}
