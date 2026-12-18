// The game replaces the Journal body on each action. Keep the game's controls,
// handlers, state and save data intact. Enhance only the freshly rendered page.
const panel = document.getElementById("journal-panel");
const body = document.getElementById("journal-body");
const tabs = document.getElementById("journal-tabs");
const top = document.getElementById("menu-bar");
const paths = {
  settings:
    "M10 2h4l.7 2.7 2.2 1.2 2.7-.7 2 3.5-2 2v2.6l2 2-2 3.5-2.7-.7-2.2 1.2L14 22h-4l-.7-2.7-2.2-1.2-2.7.7-2-3.5 2-2v-2.6l-2-2 2-3.5 2.7.7 2.2-1.2Z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0Z",
  character: "M16 7a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 1 1 8.8 0Z M3 21v-2c0-3.5 4.2-5.5 8.6-5.5s8.6 2 8.6 5.5v2Z",
  journal: "M12 6Q8 3 2 4v15q5-1 10 2 4-3 10-2V4Q16 3 12 6v15M5 8l4 1M5 12l4 1M15 9l4-1M15 13l4-1",
  diary: "M3 21l5-1L21 7a2.8 2.8 0 0 0-4-4L4 16l-1 5Zm11-15 4 4M4 16l4 4m4 1h9",
  deeds:
    "M6 5c0-3 4-3 4 0v1H5m3-3h11a2 2 0 0 1 2 2v12h-5M6 6v13a2 2 0 1 1-4 0v-2h14v2a2 2 0 0 1-2 2H4M10 11l2 2 5-5",
  sleep: "M19 16A9 9 0 0 1 8 4a9.2 9.2 0 1 0 12 11.5Zm-2-14v5m-2.5-2.5h5M21 9v3m-1.5-1.5h3",
  vow: "M12 1c-1 3-3.5 4.2-3 6.3.9 3.6 6 2.3 6-.4 0-2.8-2-4.1-3-5.9Zm0 8.5V12m-5 7v-7h10v7M3 19h18l-3 3H6Zm11-7v3",
  daily:
    "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5",
  weekly: "M5 22V3M3 3h18l-4 5 4 5H5m3-7h5M8 9h3M2 22h6",
  monthly:
    "M3 21h18M4 21V10L3 8V4h3v2h3V4h2v4l-1 2v11m4 0V10l-1-2V4h2v2h3V4h3v4l-1 2v11M10 12h4M7 12v3m10-3v3M10 21v-3a2 2 0 0 1 4 0v3",
  epic: "M3 8l5 4 4-8 4 8 5-4-2 10H5ZM5 21h14M2 6h1m18 0h1M12 2v1m0 10v2",
  undone: "M3 11A9 9 0 1 1 5 18M3 5v6h6m3-4v5l4 2",
  bell: "M5 10a7 7 0 1 1 14 0c0 5 2 6 2 7H3c0-1 2-2 2-7ZM10 20q2 3 4 0M12 1v2",
  plus: "M5 12h14M12 5v14",
  dawn: "M2 18h20M5 22h14M6 18a6 6 0 1 1 12 0M12 4v4M4 8l2 2m14-2-2 2M1 13l2 1m20-1-2 1",
  wins: "M8 3h8v6a4 4 0 0 1-8 0V3Zm0 2H3v1a6 6 0 0 0 6 6m7-7h5v1a6 6 0 0 1-6 6m-3 1v4m-4 4v-2l4-2 4 2v2H8Z",
  lessons: "M12 6C9 4 6 4 2 4v14c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v14M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1",
  intention: "M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 8V3m-3 3 3-3 3 3M4 9l2 2m12 0 2-2M1 14h2m18 0h2",
  feather: "M2 22 16 8M6 18c-1-7 0-11 6-13l2 3 1-4 7-2-2 7-5 2 3 1C15 17 10 18 6 18Z",
};
function icon(name) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  node.setAttribute("class", "j-icon");
  node.setAttribute("viewBox", "0 0 24 24");
  node.setAttribute("aria-hidden", "true");
  const line = document.createElementNS(node.namespaceURI, "path");
  line.setAttribute("d", paths[name]);
  node.append(line);
  return node;
}
function element(tag, cls, text) {
  const node = document.createElement(tag);
  node.className = cls;
  if (text) node.textContent = text;
  return node;
}
for (const link of top.querySelectorAll("[data-tab]")) link.prepend(icon(link.dataset.tab));
function prepareNavigation() {
  for (const link of tabs.querySelectorAll("[data-journal-page]")) {
    const page = link.dataset.journalPage;
    if (!link.querySelector("svg")) link.prepend(icon(page));
    link.id = "journal-" + page;
    link.setAttribute("aria-controls", "journal-body");
  }
}
prepareNavigation();
new MutationObserver(prepareNavigation).observe(tabs, { childList: true });

function heading(section, name) {
  const title = section.querySelector("h2");
  const row = element("div", "j-heading");
  title.before(row);
  row.append(icon(name), title);
  const done = section.querySelector(".stamp");
  if (done) row.append(done);
  return row;
}
function dayStrip(calendar) {
  for (const day of calendar.querySelectorAll("[data-cal-day]")) {
    const date = new Date(day.dataset.calDay + "T12:00:00");
    const label = date.toLocaleDateString("en-US", { weekday: "short" });
    const count = day.querySelector(".cal-count");
    const full = date.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" });
    day.title = full;
    day.setAttribute("aria-label", full + (count ? ", deeds scheduled: " + count.textContent : ""));
    day.replaceChildren(
      element("span", "j-weekday", label),
      element("span", "j-date", String(date.getDate())),
    );
    if (count) day.append(count);
  }
}
function planner(calendar) {
  const row = heading(calendar, "daily");
  const week = calendar.dataset.calMode === "week";
  body.classList.toggle("j-week", week);
  const head = calendar.querySelector(".cal-head");
  row.append(head.querySelector(".cal-views"));
  const reminder = calendar.querySelector(".cal-remind");
  reminder.prepend(icon("bell"));
  reminder.before(head.querySelector(".cal-legend"));
  if (week) {
    previousEditor = false;
    for (const column of calendar.querySelectorAll("[data-wk-col]")) {
      const date = new Date(column.dataset.wkCol + "T12:00:00");
      const title = column.querySelector(".cal-wk-head");
      if (/\d/.test(title.firstChild.textContent)) {
        title.firstChild.textContent = date.toLocaleDateString("en-US", { weekday: "long" });
      }
      column
        .querySelector("[data-wk-add]")
        ?.setAttribute("aria-label", "Add a deed for " + title.firstChild.textContent);
    }
    head.nextElementSibling.textContent =
      "Select a deed to edit it. Use “Also on” to repeat it on other days.";
    return;
  }
  dayStrip(calendar);
  const day = calendar.querySelector(".cal-dayname");
  const left = calendar.querySelector(".cal-dayleft");
  const current = calendar.querySelector(".cal-now");
  const date = new Date(calendar.dataset.cal + "T12:00:00");
  const shortDate = date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const shortDay = current ? "Today" : date.toLocaleDateString("en-GB", { weekday: "short" });
  day.replaceChildren(
    element("span", "j-long", (current ? "Today · " : "") + day.textContent),
    element("span", "j-brief", shortDay + " · " + shortDate),
  );
  left.textContent = left.textContent.replace(/^(\d+) hrs left of \1 hours$/, "$1 hours available");
  const editor = calendar.querySelector(".cal-form, .cal-detail");
  if (!editor) {
    const add = element("button", "primary j-add", "Add deed");
    add.prepend(icon("plus"));
    add.type = "button";
    add.addEventListener("click", () => {
      const time = new Date();
      const mins = time.getHours() * 60 + time.getMinutes();
      const start = current ? Math.min(1425, 15 * Math.ceil((mins + 1) / 15)) : 540;
      calendar.querySelector('[data-cal-q="' + start + '"]')?.click();
    });
    head.append(add);
  }
  const prompt = head.nextElementSibling;
  if (prompt.matches("p.muted")) {
    if (editor) prompt.remove();
    else prompt.textContent = "Choose a time or drag across the hours to schedule your first deed.";
  }
  if (editor) {
    const where = editor.querySelector("[data-cal-where]");
    if (where) where.placeholder = "Where? (optional)";
    editor.setAttribute("role", "group");
    editor.setAttribute("aria-label", editor.matches(".cal-form") ? "New deed" : "Edit deed");
  }
  const timeGrid = calendar.querySelector("[data-cal-hours]");
  timeGrid.setAttribute("role", "region");
  timeGrid.setAttribute("aria-label", "Daily schedule");
  // The calendar has its own scroll position. Reveal a newly opened editor
  // without scrolling the timeline, or jumping on each edit.
  if (editor && !previousEditor) {
    editor.scrollIntoView({ block: editor.offsetHeight > panel.clientHeight - 70 ? "start" : "nearest" });
  }
  previousEditor = Boolean(editor);
}
let previousEditor = false;
const drafts = new Map();
function deeds() {
  const calendar = body.querySelector(".cal-block");
  const undone = body.querySelector(".undone-block");
  if (undone) heading(undone, "undone");
  const goals = element("div", "j-goals");
  for (const block of body.querySelectorAll(".quest-block:not(.cal-block,.undone-block)")) {
    const kind = block.dataset.kind || "epic";
    const title = heading(block, kind);
    const input = block.querySelector("[data-input], [data-epic-input]");
    if (input) {
      input.setAttribute("aria-label", title.querySelector("h2").firstChild.textContent.trim());
      if (drafts.has(kind)) input.value = drafts.get(kind);
      input.addEventListener("input", () => drafts.set(kind, input.value));
    } else drafts.delete(kind);
    goals.append(block);
  }
  body.append(goals);
  planner(calendar);
}
function sleep() {
  const ask = body.querySelector("[data-sleep-ask]");
  if (ask) {
    heading(ask, "dawn");
    for (const button of ask.querySelectorAll(".jr-yn button"))
      button.setAttribute("aria-pressed", button.classList.contains("chosen"));
  }
  const plan = body.querySelector("[data-sleep-plan]");
  heading(plan, "sleep");
  const description = plan.querySelector("p.muted");
  if (description && plan.querySelector(".jr-times")) {
    description.textContent =
      "Choose a bedtime and wake-up time. The next time you play after each night, you’ll be asked how it went. This tracks real sleep only. It awards no XP, and resting at your cot doesn’t count.";
  }
  const nights = body.querySelector("[data-sleep-nights]");
  heading(nights, "journal");
  const empty = nights.querySelector(":scope > p");
  if (empty) {
    empty.classList.add("j-empty");
    empty.prepend(icon("dawn"), element("strong", "", "No nights logged yet"));
    empty.lastChild.textContent =
      body.querySelector("[data-sleep-set]") && !body.querySelector("[data-sleep-cancel]")
        ? "Set a sleep plan to start your nightly record."
        : "Your first night will appear here after you check in.";
  }
  const times = body.querySelector("[data-sleep-hours]");
  if (times) times.setAttribute("aria-live", "polite");
}
function vow() {
  const setup = body.querySelector("[data-vow-setup]");
  if (setup) {
    const label = setup.querySelector(".vow-label");
    label.htmlFor = "j-vow-name";
    setup.querySelector("[data-vow-text]").id = label.htmlFor;
    if (!setup.closest("details")) {
      setup.prepend(element("h2", "", "Make a vow"));
      heading(setup, "vow");
    }
  }
  const week = body.querySelector("[data-vow-week]");
  if (week) {
    heading(week.parentElement, "daily");
    for (const button of week.children)
      button.setAttribute("aria-pressed", button.classList.contains("picked"));
  }
  for (const summary of body.querySelectorAll(".vow-fold summary")) {
    const name = { plans: "feather", pattern: "deeds", side: "sleep", self: "vow" }[
      summary.parentElement.dataset.fold
    ];
    if (name) summary.prepend(icon(name));
  }
}
const labels = {
  "cal-text": "Deed",
  "cal-where": "Location",
  "move-where": "Location",
  "epic-pct": "Epic quest completion percentage",
  "shrink-input": "Smaller deed",
  "vow-limit": "Weekly limit",
  "vow-cost": "Cost per day",
  "vow-cost-set": "Cost per day",
  "vow-back": "Days already kept",
  "instead-input": "Another activity",
};
function enhance() {
  const active = tabs.querySelector(".chosen");
  if (!active || !body.firstElementChild) return;
  const page = active.dataset.journalPage;
  body.dataset.page = page;
  if (page !== "deeds") previousEditor = false;
  body.setAttribute("aria-labelledby", active.id);
  for (const tab of tabs.children) tab.tabIndex = tab === active ? 0 : -1;
  const book = body.querySelector("[data-day-book]");
  if (book) {
    body.classList.remove("j-week");
    const row = heading(book, page === "diary" ? "feather" : "daily");
    if (document.body.hasAttribute("data-journal-app")) {
      const fields = book.querySelector(".book-fields");
      const decorate = () => {
        for (const label of fields.querySelectorAll("label[data-prompt]")) {
          const name = label.dataset.prompt;
          label.querySelector("strong").prepend(icon(name === "original" ? "feather" : name));
        }
      };
      decorate();
      new MutationObserver(decorate).observe(fields, { childList: true });
    }
    if (book.querySelector(".cal-views")) row.append(book.querySelector(".cal-views"));
    heading(body.querySelector(".book-index"), "journal");
    previousEditor = false;
  } else if (page === "deeds") deeds();
  if (page === "sleep") sleep();
  if (page === "vow") {
    vow();
    panel.querySelector(".panel-hint").textContent = body.querySelector("[data-candle]")
      ? "Esc to return to the game · the candle keeps burning"
      : "Esc to return to the game";
  }
  for (const field of body.querySelectorAll("input:not([aria-label])")) {
    const key = Object.keys(labels).find((key) => field.hasAttribute("data-" + key));
    if (key) field.setAttribute("aria-label", labels[key]);
    if (field.dataset.vplan) field.setAttribute("aria-label", field.placeholder);
  }
}
const observer = new MutationObserver(() => {
  observer.disconnect();
  try {
    enhance();
  } finally {
    observer.observe(body, { childList: true });
  }
});
if (body.firstElementChild) enhance();
observer.observe(body, { childList: true });
new MutationObserver(() => {
  if (panel.classList.contains("hidden")) {
    drafts.clear();
    previousEditor = false;
  }
}).observe(panel, { attributes: true, attributeFilter: ["class"] });
