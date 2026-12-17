// State is part of this character's save. Animation clocks are session-local.
let hooks,
  drink = null,
  book = null,
  hud;

export function getCampusDrink() {
  return drink;
}
export function getLibraryBook() {
  return book;
}

function saveBag() {
  const state = hooks.state();
  state.library ??= {};
  state.library.satchel = {
    drink: drink?.sips ? { id: drink.id, name: drink.name, sips: drink.sips } : null,
    book,
  };
  hooks.save();
  renderBag();
}

export function carryDrink({ id, name }) {
  drink = { id, name, sips: 3, sipStart: -1 };
  saveBag();
}

export function borrowBook(volume, cloth) {
  book = volume ? { id: volume.id, title: volume.title, author: volume.author, cloth } : null;
  saveBag();
}

function sip() {
  if (!drink?.sips || !hooks.canUse()) return;
  const now = performance.now();
  if (drink.sipStart >= 0 && now - drink.sipStart < 1800) return;
  const cup = drink;
  cup.sips--;
  cup.sipStart = now;
  saveBag();
  if (!cup.sips)
    setTimeout(() => {
      if (cup === drink) {
        drink = null;
        renderBag();
      }
    }, 1800);
}

function read() {
  if (book && hooks.canUse()) hooks.read(book.id);
}

function renderBag() {
  if (!hud) return;
  hud.replaceChildren();
  const add = (key, label, description, action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.title = description;
    button.setAttribute("aria-label", description);
    button.setAttribute("aria-keyshortcuts", key);
    const shortcut = document.createElement("kbd");
    shortcut.textContent = key;
    button.append(shortcut, label);
    button.onclick = action;
    hud.append(button);
  };
  if (drink?.sips) add("G", "Sip · " + drink.sips, "Sip " + drink.name, sip);
  if (book) add("B", "Read", "Read " + book.title, read);
}

export function setCampusBag(options) {
  if (!options) {
    drink = book = hooks = null;
    if (hud) hud.hidden = true;
    return;
  }
  hooks = options;
  const saved = hooks.state()?.library?.satchel;
  drink = saved?.drink?.sips ? { ...saved.drink, sipStart: -1 } : null;
  book = Number.isInteger(saved?.book?.id) ? saved.book : null;
  if (!hud) {
    hud = document.createElement("div");
    hud.id = "library-bag";
    document.getElementById("hud-vitals").append(hud);
    for (const type of ["mousedown", "pointerdown", "click"]) {
      hud.addEventListener(type, (event) => event.stopPropagation());
    }
    window.addEventListener("keydown", (event) => {
      if (
        !hooks ||
        event.repeat ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.target.closest?.("input, textarea, select, [contenteditable], [role=dialog]")
      )
        return;
      if (event.code === "KeyG") sip();
      if (event.code === "KeyB") read();
    });
  }
  hud.hidden = false;
  renderBag();
}
