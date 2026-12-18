import * as account from "./account.js";
import { authenticate, session, logout, forget, saveKey, guestData, loadWorld, connect } from "./account.js";

import { forgot, offerRecovery } from "./recovery.js";

const journal = document.body.hasAttribute("data-journal-app");

const gate = document.getElementById("account-gate");
const title = gate.querySelector("h1");
const description = gate.querySelector("p");
const buttons = gate.querySelector("nav");
const test = new URLSearchParams(location.search).get("test");
const world = test !== null && test !== "0" ? "test" : "main";
const label = world === "main" ? "main world" : "Proving Ground";

function show(heading, text, actions = {}) {
  gate.querySelector("form")?.remove();
  title.textContent = journal && heading === "Crownbound" ? "Daily Journal" : heading;
  description.textContent = text;
  buttons.replaceChildren();
  for (const [name, action] of Object.entries(actions)) {
    const button = document.createElement("button");
    button.textContent = name;
    button.onclick = action;
    buttons.append(button);
  }
  buttons.firstChild?.focus({ preventScroll:true });
}
function welcome(message = "Log in to save your progress across devices.") {
  show("Crownbound", message, {
    "Log in": () => showForm("login"),
    "Create account": () => showForm("create"),
    "Continue as guest": () => play(),
  });
}

function showForm(mode, name = "", note = "") {
  const create = mode === "create";
  const action = create ? "Create account" : "Log in";
  show(action, note || (create ? "Choose a unique password. You can save a recovery code next." : "Continue with your Crownbound account."));
  const form = document.createElement("form");
  form.innerHTML = `
    <label>Username<input name="username" autocomplete="username" pattern="[a-zA-Z0-9_]{3,24}" title="3–24 letters, numbers or underscores" required maxlength="24" autocapitalize="none" spellcheck="false"></label>
    <label>Password<input type="password" name="password" autocomplete="${create ? "new" : "current"}-password" required minlength="12" maxlength="256"></label>
    ${create ? '<small>Use at least 12 characters.</small><label>Confirm password<input type="password" name="confirm" autocomplete="new-password" required></label>' : ""}
    <div role="alert"></div>
    <button type="submit">${action}</button>
    ${create ? "" : '<button type="button" data-forgot>Forgot username or password?</button>'}
    <button type="button" data-back>Back</button>`;
  buttons.before(form);
  const fields = form.elements;
  form.querySelector("[data-back]").onclick = () => welcome();
  if (!create) form.querySelector("[data-forgot]").onclick = () => forgot(show, (name, note) => showForm("login", name, note));
  fields.username.value = name;
  (name ? fields.password : fields.username).focus();
  const status = form.querySelector('[role="alert"]');
  form.onsubmit = async event => {
    event.preventDefault();
    if (create && fields.password.value !== fields.confirm.value) {
      status.textContent = "The passwords don’t match.";
      return;
    }
    status.textContent = create ? "Creating account…" : "Logging in…";
    for (const field of fields) field.disabled = true;
    try {
      const user = await authenticate(mode, fields.username.value, fields.password.value);
      if (!user.hasRecovery) await offerRecovery();
      await open(user);
    } catch (error) {
      status.textContent = error.status ? error.message : "Couldn’t connect. Check your connection and try again.";
      for (const field of fields) field.disabled = false;
    }
  };
}

function summary(data) {
  const raw = data?.[saveKey(world)];
  if (!raw) return "New game";
  try {
    const game = JSON.parse(raw);
    if (game.stats && game.quests) return [game.rank, game.coins + " coins", "day " + game.daysPlayed].join(" · ");
  } catch {}
  return "Unreadable save";
}

function choose(user, device, remote, conflict) {
  const text = conflict
    ? "Another session saved your " + label + ". Choose which version to keep."
    : "Copy this browser’s " + label + " progress, including your journal and any vow, to " + user.name + "? Your guest save stays on this device.";
  return new Promise(resolve => {
    const actions = {};
    if (summary(device) !== "Unreadable save") {
      actions[(conflict ? "Use device save" : "Copy guest save") + " · " + summary(device)] = () => resolve(device);
    }
    actions[remote ? "Use account save · " + summary(remote) : "Start fresh"] = () => resolve(remote || {});
    actions["Log out"] = async () => { await logout(); location.reload(); };
    show(conflict ? "Choose your save" : "Bring your progress", text, actions);
  });
}

// Switching engines at the mountain pass releases the previous WebGL world.
// The save determines the destination. Never put a save or login in the URL.
async function crossPass() {
  if (account.accountInfo) await account.saves.flush();
  else sessionStorage.setItem("crownbound:action", "guest");
  const url = new URL(location.href);
  if (test === "campus") url.searchParams.set("test", "1");
  location.replace(url);
  // Keep position tracking paused until the previous document unloads.
  await new Promise(() => {});
}

async function enterWorld() {
  const versions = JSON.parse(document.getElementById("scene-assets").textContent || "{}");
  const assetURL = path => Object.hasOwn(versions, path) ? path + "?v=" + versions[path] : path;
  let saved;
  try {
    saved = JSON.parse(account.saves.getItem(saveKey(world)));
  } catch (error) {
    if (account.accountInfo) throw error;
    // A malformed guest slot follows the game's normal recovery path.
  }
  const campus = test === "campus" || saved?.travel?.at === "campus";
  const menu = await import("./settings.js");
  globalThis.crownboundRelease = { account, menu, crossPass, assetURL };
  if (campus) {
    const { a2: TextureLoader } = await import("./three-CJIW60EQ.js");
    new TextureLoader().manager.setURLModifier(assetURL);
    await import("./index-DcG1RE13.js");
  } else {
    const { entry, style } = document.querySelector('meta[name="lowlands"]').dataset;
    const css = document.getElementById("world-style");
    await new Promise((resolve, reject) => {
      css.onload = resolve;
      css.onerror = reject;
      css.href = style;
    });
    await import(new URL(entry, document.baseURI).href);
  }
}

async function play() {
  show("Crownbound", journal ? "Opening your journal…" : "Opening your " + label + "…");
  try {
    if (journal) {
      const { startJournal } = await import("./journalApp.js");
      startJournal(world);
    } else await enterWorld();
    gate.remove();
  } catch (error) {
    console.error("Crownbound could not start", error);
    show("Unable to open Crownbound", journal ? "Check your connection and browser storage. Your existing save has not been replaced." : "Check that WebGL and browser storage are enabled, then try again.", {
      "Try again": () => location.reload(),
      "Back to login": async () => { await logout(); location.reload(); },
    });
  }
}

async function open(user) {
  show("Crownbound", "Loading your " + label + "…");
  try {
    const slot = await loadWorld(user, world);
    let main;
    if (world === "test") {
      const other = await loadWorld(user, "main");
      main = (other.conflict ? other.data : other.device || other.data)?.[saveKey("main")];
    }
    const device = slot.device || (!slot.data && guestData(world));
    let data = slot.data || {};
    if (device) {
      data = slot.device && !slot.conflict ? device : await choose(user, device, slot.data, slot.conflict);
    }
    connect(user, world, slot, data, main);
    await play();
  } catch (error) {
    if (error.status === 401) {
      forget();
      welcome(error.message);
      return;
    }
    show("Unable to load your save", "Check your connection. Your account save hasn’t been replaced.", {
      "Try again": () => open(user),
      "Log out": async () => { await logout(); welcome(); },
    });
  }
}

// Pages caches even index.html. Check once at startup, before reading any
// save or consuming a pending login. Windows already does this in play.mjs.
async function refreshBuild() {
  if (location.hostname !== "agouraninja-cmd.github.io") return false;
  const url = new URL(location.href);
  if (url.searchParams.has("cb-release")) {
    url.searchParams.delete("cb-release");
    history.replaceState(history.state, "", url);
    return false;
  }
  try {
    const response = await fetch("./desktop-release.json?check=" + Date.now(), {
      cache: "no-store", signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return false;
    const { source } = await response.json();
    if (!/^[a-f0-9]{40}$/.test(source) || source.startsWith(document.getElementById("game-build").textContent))
      return false;
    url.searchParams.set("cb-release", source);
    location.replace(url);
    return true;
  } catch {
    return false;
  }
}

if (!await refreshBuild()) {
  if (world === "test") {
    const link = document.querySelector(".journal-link");
    if (link) link.href = "./journal.html?test=1";
  }
  const action = sessionStorage.getItem("crownbound:action");
  sessionStorage.removeItem("crownbound:action");
  if (session()) await open(session());
  else if (action === "login" || action === "create") showForm(action);
  else if (action === "guest") await play();
  else welcome();
}
