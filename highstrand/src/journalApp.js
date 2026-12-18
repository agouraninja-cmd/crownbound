import { mount } from "./journalCore.js";
import { accountInfo, logout, saves, saveKey } from "./account.js";
import { offerRecovery } from "./recovery.js";

export function startJournal(world) {
  const find = selector => document.querySelector(selector);
  const account = find("#journal-account");
  const status = find("[data-account-status]");
  const name = accountInfo?.player ?? "Guest";
  find("[data-owner]").textContent = name;
  status.textContent = accountInfo ? accountInfo.message : "Saved on this device";
  find("[data-account]").onclick = () => account.showModal();
  find("[data-done]").onclick = () => account.close();
  find("[data-recovery]").hidden = !accountInfo;
  find("[data-recovery]").onclick = offerRecovery;
  const change = find("[data-change]");
  change.textContent = accountInfo ? "Log out" : "Sign in or create account";
  change.onclick = async () => {
    if (accountInfo) {
      if (!await saves.flush() && !confirm("Your latest changes haven’t synced. Log out anyway?")) return;
      await logout();
    }
    location.reload();
  };
  // Guest play shares local storage with the game. Never write an old
  // snapshot over progress made in another tab.
  if (accountInfo) mount(saves);
  else {
    const key = saveKey(world);
    let last = saves.getItem(key);
    mount({
      getItem: name => saves.getItem(name),
      setItem(name, value) {
        if (name !== key || saves.getItem(key) !== last) {
          const warning = find("#account-warning");
          warning.textContent = "This save changed elsewhere. Copy any new text and reload before editing.";
          warning.hidden = false;
          throw Error("Guest save changed");
        }
        saves.setItem(name, value);
        last = value;
      },
    });
  }
  const tabs = find("#journal-tabs");
  tabs.addEventListener("keydown", event => {
    const buttons = [...tabs.querySelectorAll("button")];
    const index = buttons.indexOf(event.target);
    const delta = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (index < 0 || !delta) return;
    event.preventDefault();
    const next = buttons[(index + delta + buttons.length) % buttons.length];
    next.click();
    next.focus();
  });
  const menu = find("#game-menu");
  const cover = tabs.parentElement;
  const title = cover.querySelector("h1");
  const mobile = matchMedia("(max-width: 44rem), (max-height: 32rem) and (pointer: coarse)");
  function updateTitle() {
    title.textContent = mobile.matches ? tabs.querySelector(".chosen").textContent : "Journal";
  }
  function layout() {
    // Keep one tab list and one scroll area. Rotation never rebuilds a draft.
    (mobile.matches ? menu : cover).append(tabs);
    updateTitle();
  }
  layout();
  mobile.addEventListener("change", layout);
  new MutationObserver(updateTitle).observe(tabs, { subtree: true, attributeFilter: ["aria-selected"] });
  menu.hidden = false;
  if (!CSS.supports("field-sizing", "content")) fitEntries(find("#journal-body"), mobile);
}

// Older iOS versions lack field-sizing. Measure after a date change, a
// rotation or a font load as well as on input, without jumping the page.
function fitEntries(body, mobile) {
  const panel = body.parentElement;
  function fit(field) {
    if (!mobile.matches) {
      field.style.removeProperty("height");
      return;
    }
    const top = panel.scrollTop;
    field.style.height = "auto";
    field.style.height = field.scrollHeight + "px";
    panel.scrollTop = top;
  }
  const refresh = () => body.querySelectorAll(".book-fields textarea").forEach(fit);
  body.addEventListener("input", event => {
    if (event.target.matches(".book-fields textarea")) fit(event.target);
  });
  new MutationObserver(records => {
    if (records.some(({ target }) => target === body || target.matches(".book-fields"))) refresh();
  }).observe(body, { childList: true, subtree: true });
  window.addEventListener("resize", refresh);
  document.fonts.ready.then(refresh);
}
