import { saves } from "./account.js";
import { bA as J } from "./index-DcG1RE13.js";
import { C as N } from "./boardmodel-CgTGsn14.js";
import { a4 as P, e as l, a5 as W, a6 as I } from "./notebook-CEtBbURh.js";
import "./three-CJIW60EQ.js";
import "./catalogue-DxaSIrMR.js";
/* empty css               */ import "./computer--h4OkmXc.js";
const $ = [
  [
    120,
    "Adventure",
    "Treasure Island",
    "Robert Louis Stevenson",
    "A sea chest, a map and a ship with the wrong crew.",
  ],
  [215, "Adventure", "The Call of the Wild", "Jack London", "A stolen dog learns the laws of the frozen Yukon."],
  [
    11,
    "Fantasy",
    "Alice’s Adventures in Wonderland",
    "Lewis Carroll",
    "Follow a very late rabbit into an impossible world.",
  ],
  [55, "Fantasy", "The Wonderful Wizard of Oz", "L. Frank Baum", "A cyclone takes a Kansas girl far from home."],
  [
    244,
    "Mystery",
    "A Study in Scarlet",
    "Arthur Conan Doyle",
    "Two new flatmates investigate a death in an empty house.",
  ],
  [
    43,
    "Mystery",
    "The Strange Case of Dr. Jekyll and Mr. Hyde",
    "Robert Louis Stevenson",
    "A London lawyer traces the link between two lives.",
  ],
  [105, "Romance", "Persuasion", "Jane Austen", "An old love returns, eight years after a broken engagement."],
  [946, "Romance", "Lady Susan", "Jane Austen", "A widow plots two marriages in a trail of private letters."],
  [35, "Science fiction", "The Time Machine", "H. G. Wells", "A dinner guest returns from the year 802,701."],
  [201, "Science fiction", "Flatland", "Edwin A. Abbott", "A square tries to imagine a third dimension."],
  [
    1656,
    "Philosophy",
    "Apology",
    "Plato",
    "Socrates addresses the jury that will decide his fate.",
    "Translated by Benjamin Jowett",
  ],
  [
    2680,
    "Philosophy",
    "Meditations",
    "Marcus Aurelius",
    "A Roman emperor’s private reminders on how to live.",
    "Translated by Meric Casaubon",
  ],
  [
    205,
    "Nature",
    "Walden and On the Duty of Civil Disobedience",
    "Henry David Thoreau",
    "Two years beside a pond, followed by an essay on conscience.",
  ],
  [
    10012,
    "Nature",
    "The Mountains of California",
    "John Muir",
    "An explorer follows the glaciers, forests and rivers of the Sierra.",
  ],
  [
    103,
    "Voyages",
    "Around the World in Eighty Days",
    "Jules Verne",
    "A gentleman wagers half his fortune on a race against time.",
    "Translated by George M. Towle",
  ],
  [829, "Voyages", "Gulliver’s Travels", "Jonathan Swift", "A ship’s surgeon visits four strange societies."],
  [
    1041,
    "Poetry",
    "Shakespeare’s Sonnets",
    "William Shakespeare",
    "One hundred and fifty-four poems on time, beauty and love.",
  ],
  [
    2678,
    "Poetry",
    "Poems, Series One",
    "Emily Dickinson",
    "Short verses on the natural world and the interior life.",
    "Edited by Mabel Loomis Todd and T. W. Higginson",
  ],
  [
    844,
    "Drama",
    "The Importance of Being Earnest",
    "Oscar Wilde",
    "An invented brother complicates two engagements.",
  ],
  [
    2542,
    "Drama",
    "A Doll’s House",
    "Henrik Ibsen",
    "A secret loan threatens a seemingly happy household.",
    "Translated by R. Farquharson Sharp",
  ],
  [
    23,
    "Memoir",
    "Narrative of the Life of Frederick Douglass",
    "Frederick Douglass",
    "The abolitionist recounts his struggle for literacy and freedom.",
  ],
  [
    2376,
    "Memoir",
    "Up from Slavery",
    "Booker T. Washington",
    "An educator tells the story of his life and the school he built.",
  ],
  [
    21,
    "Folklore",
    "Aesop’s Fables",
    "Aesop",
    "A treasury of brief stories told through the lives of animals.",
    "Translated by George Fyler Townsend",
  ],
].map(([n, s, i, t, o, a]) => ({ id: n, genre: s, title: i, author: t, summary: o, credit: a }));
function R(n, s) {
  const i = (o) => o.toLowerCase().replace(/['’.]/g, ""),
    t = i(s).trim().split(/\s+/);
  return $.filter((o) => {
    if (n !== "all" && n !== o.genre) return !1;
    const a = i([o.title, o.author, o.genre, o.credit].join(" "));
    return t.every((m) => a.includes(m));
  });
}
function O(n) {
  const s = n
    .replace(
      /\r\n/g,
      `
`,
    )
    .split(/^## /m);
  if (s.shift() !== "" || !s.length) throw new Error("Missing book text");
  return s.map((i) => {
    const t = i.indexOf(`
`),
      o = i.slice(0, t).trim(),
      a = i.slice(t + 1).trim();
    if (t < 1 || !o || !a) throw new Error("Incomplete section");
    return { title: o, body: a };
  });
}
const F = (n) => `${J}_classic_${n}`;
function q(n) {
  try {
    const s = JSON.parse(saves.getItem(F(n)));
    if (Number.isInteger(s == null ? void 0 : s.section) && s.section >= 0 && Number.isFinite(s.scroll)) return s;
  } catch {}
  return null;
}
const L = N.flat(),
  V = {
    Adventure: [
      "#245054",
      "M18 3a15 15 0 1 0 0 30a15 15 0 1 0 0-30 M9 27l5-13 13-5-5 13z M14 14l8 8 M18 4v3m0 22v3M4 18h3m22 0h3",
    ],
    Fantasy: [
      "#623558",
      "M22 31A14 14 0 1 1 16 4Q2 19 22 31Z M25 6Q25 15 33 16Q25 16 25 25Q25 16 17 16Q25 15 25 6Z",
    ],
    Mystery: ["#783530", "M15 4a11 11 0 1 0 0 22a11 11 0 1 0 0-22 M8 15a7 7 0 0 1 7-7 M24 22l9 9-2 2-9-9"],
    Romance: [
      "#724057",
      "M18 31C9 23 3 18 3 11a8 8 0 0 1 15-2a8 8 0 0 1 15 2C33 18 27 23 18 31Z M7 12q1-5 5-4M14 20l4 4 8-8",
    ],
    "Science fiction": [
      "#254a68",
      "M18 6a12 12 0 1 0 0 24a12 12 0 1 0 0-24 M6 18Q-8 34 19 21Q43 9 28 10 M20 12h1 M12 15h1",
    ],
    Philosophy: ["#763e22", "M3 10L18 3l15 7z M4 14h28 M6 14v13h4V14m6 0v13h4V14m6 0v13h4V14 M4 28h28M2 32h32"],
    Nature: ["#365339", "M18 3l-8 10h4L6 22h6l-7 7h26l-7-7h6l-8-9h4z M18 12v21 M13 20l5 3 5-3"],
    Voyages: [
      "#34425e",
      "M17 4Q7 11 5 22h12z M20 9l10 13H20Z M3 25h30l-6 5H9Z M2 33q4-3 8 0q4-3 8 0q4-3 8 0q4-3 8 0",
    ],
    Poetry: ["#6b334a", "M4 33L26 10 M9 27Q10 6 32 4Q32 13 28 16l-6 1 3 2Q19 26 9 27Z M17 13v6"],
    Drama: [
      "#674134",
      "M4 6Q18 10 32 6L30 18Q27 30 18 32Q8 30 6 18Z M9 14q4-3 7 2q-4 3-7-2 M27 14q-4-3-7 2q4 3 7-2 M12 22q6 3 12 0q-6 11-12 0",
    ],
    Memoir: [
      "#2e534a",
      "M18 9Q10 4 3 7v21q7-3 15 2q8-5 15-2V7q-7-3-15 2v21 M7 12l7 1 M7 17l7 1 M22 13l7-1 M22 18l7-1",
    ],
    Folklore: [
      "#674628",
      "M18 9a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M18 2v4m0 24v4M2 18h4m24 0h4M6 6l3 3m18 18l3 3M30 6l-3 3M9 27l-3 3 M13 17h1m8 0h1M16 22q2 2 4 0",
    ],
  };
function j(n) {
  const s = q(n.id),
    [i, t] = V[n.genre];
  return `<button class="classic-entry" data-volume="${n.id}">
    <span class="classic-cover${s ? " marked" : ""}" aria-hidden="true" style="--cloth:${i}">
      <svg viewBox="0 0 36 36"><path d="${t}"/></svg>
    </span>
    <span class="classic-info">
      <span class="classic-line">${l(n.genre)}${s ? ` · Resume § ${s.section + 1}` : ""}</span>
      <strong>${l(n.title)}</strong><em>${l(n.author)}</em>
      <span class="classic-summary">${l(n.summary)}</span>
    </span>
  </button>`;
}
function B(n) {
  return n
    .split(/\n\n+/)
    .map((s) =>
      s.startsWith("```\n")
        ? `<pre>${l(s.slice(4, -4))}</pre>`
        : `<p>${l(s).replace(/_([^_]+)_/g, "<em>$1</em>")}</p>`,
    )
    .join("");
}
import { borrowBook, getLibraryBook } from "./libraryItems.js";

// Plain-text transcriptions have no embedded face or page sizes. Keep the
// supplied paragraph/verse divisions and use local letterpress-style faces.
function edition(book) {
  if ([1041, 2680, 1656, 829, 946, 105, 21].includes(book.id)) return "garamond";
  if ([55, 11, 120, 205, 103, 23, 10012].includes(book.id)) return "caslon";
  return "standard";
}

function openClassics(mode) {
  const ordering = mode === "order";
  const copy =
    mode.startsWith("copy-") && $.find((b) => b.id === Number(mode.slice(5)) && b.id === getLibraryBook()?.id);
  const title = ordering ? "Order a physical copy" : "Free Classics";
  return new Promise((resolve) => {
    const overlay = P(
      `
      <header class="classic-head">
        <div><div class="lib-kicker">${ordering ? "Circulation desk" : "Lantern Archive"}</div><h2>${title}</h2></div>
        <button class="sc-btn quiet" data-close>Close</button>
      </header>
      <div class="classic-tools" data-filters>
        <input type="search" placeholder="Find a title or author" aria-label="Find a title or author">
        <select aria-label="Genre" data-genre>
          <option value="all">All genres</option>
          ${L.map((genre) => `<option>${l(genre)}</option>`).join("")}
        </select>
      </div>
      <div class="classic-tools" data-tools hidden>
        <button class="sc-btn" data-back ${copy ? "hidden" : ""}>Books</button>
        <select data-sections aria-label="Jump to section"></select>
        <button class="sc-btn" data-size="-2" aria-label="Smaller text">A−</button>
        <button class="sc-btn" data-size="2" aria-label="Larger text">A+</button>
        <button class="sc-btn" data-full aria-pressed="false">Full screen</button>
      </div>
      <div class="sc-body classic-list"></div>
      <article class="sc-body classic-page" tabindex="0" aria-label="Book" hidden>
        <div class="folio-head"><span></span><span></span></div>
        <div class="folio-clip"><div class="folio-flow"></div></div>
        <div class="folio-foot"><span></span><span></span></div>
      </article>
      <div class="sc-foot">
        <span class="sc-left" role="status"></span>
        <button class="sc-btn" data-return hidden>Return copy</button>
        <button class="sc-btn" data-cancel hidden>Back</button>
        <button class="sc-btn primary" data-order hidden>Order copy</button>
        <button class="sc-btn" data-prev hidden>Previous</button>
        <button class="sc-btn primary" data-next hidden>Next</button>
      </div>`,
      { cls: "classic-sheet", label: title },
    );
    const find = (selector) => overlay.querySelector(selector);
    const sheet = find(".classic-sheet"),
      list = find(".classic-list"),
      article = find("article");
    const clip = find(".folio-clip"),
      flow = find(".folio-flow");
    const filters = find("[data-filters]"),
      search = find("input"),
      genre = find("[data-genre]");
    const heading = find("h2"),
      status = find("[role=status]"),
      sections = find("[data-sections]");
    const prev = find("[data-prev]"),
      next = find("[data-next]"),
      expand = find("[data-full]");
    const order = find("[data-order]"),
      giveBack = find("[data-return]"),
      cancel = find("[data-cancel]");
    const controller = new AbortController(),
      { signal } = controller;
    let active = null,
      loading = false,
      selected = null,
      size = 20;
    let pages = 1,
      visible = 1,
      page = 0,
      pitch = 0,
      progress = 0;
    genre.value = L.includes(mode) ? mode : "all";

    function catalogue() {
      selected = null;
      cancel.hidden = order.hidden = true;
      filters.hidden = false;
      const results = R(genre.value, search.value);
      list.innerHTML = results.map(j).join("") || "<p>No books match. Try a different title or genre.</p>";
      const held = getLibraryBook();
      giveBack.hidden = !(ordering && held);
      status.textContent = ordering
        ? held
          ? "Carrying " + held.title
          : "Choose a classic for the librarian to bind. There’s no charge."
        : `${results.length} of ${$.length} books · Public domain in the U.S.`;
    }
    function confirm(book) {
      selected = book;
      const held = getLibraryBook();
      const same = held?.id === book.id;
      list.innerHTML = `<div class="classic-order">${j(book)}
        <p>${
          same
            ? "You’re carrying this book. Press B on campus to read it."
            : held
              ? "The librarian will exchange your copy of <i>" + l(held.title) + "</i> for this volume."
              : "The librarian will hand you a clothbound copy to carry and read anywhere on campus."
        }</p></div>`;
      filters.hidden = true;
      giveBack.hidden = !same;
      cancel.hidden = false;
      order.hidden = same;
      order.textContent = held ? "Exchange copy" : "Order copy";
      status.textContent = "One volume at a time · Free";
      (same ? giveBack : order).focus();
    }
    order.onclick = () => {
      if (!selected) return;
      borrowBook(selected, V[selected.genre][0]);
      list.innerHTML = `<div class="classic-order">${j(selected)}
        <p>“Here you go. I put a ribbon in it to keep your place.”</p></div>`;
      order.hidden = cancel.hidden = true;
      status.textContent = "Press B to read your book on campus.";
      find("[data-close]").textContent = "Take book";
      find("[data-close]").focus();
    };
    giveBack.onclick = () => {
      borrowBook(null);
      catalogue();
      status.textContent = "Copy returned. Your bookmark is saved.";
      search.focus();
    };
    cancel.onclick = catalogue;

    function savePlace() {
      if (!active) return;
      const bookmark = { section: active.index, scroll: progress };
      try {
        saves.setItem(F(active.book.id), JSON.stringify(bookmark));
      } catch {}
    }
    function displayPage(index) {
      const last = Math.floor((pages - 1) / visible) * visible;
      page = Math.max(0, Math.min(last, Math.floor(index / visible) * visible));
      flow.style.transform = "translateX(" + -page * pitch + "px)";
      const first = active.index === 0,
        final = active.index + 1 === active.parts.length;
      prev.disabled = first && page === 0;
      next.disabled = final && page === last;
      prev.textContent = !first && !page ? "Previous section" : "Previous";
      next.textContent = !final && page === last ? "Next section" : "Next";
      find(".folio-foot span:first-child").textContent = page + 1;
      find(".folio-foot span:last-child").textContent = page + 1 < pages ? page + 2 : "";
      find(".folio-head span:last-child").textContent = page + 1 < pages ? active.book.title : "";
      const range = visible === 2 && page + 1 < pages ? page + 1 + "–" + (page + 2) : page + 1;
      status.textContent = `§ ${active.index + 1} of ${active.parts.length} · ${range} of ${pages}`;
    }
    function paginate() {
      if (!active || !clip.clientWidth || !clip.clientHeight) return;
      // Measure layout before transforms. The sheet gently scales in, which
      // would otherwise accumulate several pixels of drift on every turn.
      const width = parseFloat(getComputedStyle(clip).width) || clip.clientWidth;
      // Leave room for the gutter and at least 18 em of text on each page.
      visible = width * 0.45 >= size * 18 ? 2 : 1;
      article.classList.toggle("spread", visible === 2);
      const gap = Math.round(width * 0.1);
      flow.style.columnGap = gap + "px";
      flow.style.columnCount = String(visible);
      pitch = (width + gap) / visible;
      const rects = flow.lastElementChild.getClientRects();
      const end = rects[rects.length - 1];
      const bounds = flow.getBoundingClientRect();
      const x = end && bounds.width ? ((end.left - bounds.left) * width) / bounds.width : 0;
      pages = Math.max(1, 1 + Math.floor(x / pitch + 0.1));
      displayPage(Math.floor(progress * pages + 0.00001));
    }
    function section(index, position = 0) {
      const part = active.parts[index];
      if (!part) return;
      active.index = index;
      progress = Math.max(0, Math.min(1, position));
      sections.selectedIndex = index;
      const credit = active.book.credit;
      flow.innerHTML = `<h3>${l(part.title)}</h3>${credit && !index ? '<p class="classic-credit">' + l(credit) + "</p>" : ""}${B(part.body)}`;
      find(".folio-head span:first-child").textContent = active.book.author;
      paginate();
      article.focus({ preventScroll: true });
      savePlace();
    }
    function turn(step) {
      if (!active || (step === 1 ? next.disabled : prev.disabled)) return;
      const target = page + visible * step;
      if (target < 0 || target >= pages) section(active.index + step, step < 0 ? 1 : 0);
      else {
        displayPage(target);
        progress = page / pages;
        savePlace();
      }
      if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
        clip.animate?.(
          [
            { opacity: 0.6, transform: "translateX(" + step * 6 + "px)" },
            { opacity: 1, transform: "translateX(0)" },
          ],
          { duration: 155 },
        );
    }
    function reading(on) {
      list.hidden = filters.hidden = on;
      article.hidden = prev.hidden = next.hidden = find("[data-tools]").hidden = !on;
      sheet.classList.toggle("reading", on);
      heading.textContent = on ? active.book.title : title;
    }
    async function open(book) {
      if (loading || !book) return;
      loading = true;
      status.textContent = "Opening " + book.title + "…";
      try {
        const response = await fetch("./lantern/" + book.id + ".txt", { signal });
        if (!response.ok) throw Error("Book unavailable");
        const parts = O(await response.text());
        if (signal.aborted) return;
        active = { parts, book, index: 0 };
        sheet.style.setProperty("--binding", V[book.genre][0]);
        article.dataset.edition = edition(book);
        article.dataset.genre = book.genre;
        article.setAttribute("aria-label", book.title);
        sections.innerHTML = parts.map((part, i) => `<option>${i + 1} · ${l(part.title)}</option>`).join("");
        const mark = q(book.id);
        reading(true);
        if (mark && parts[mark.section]) section(mark.section, mark.scroll);
        else section(0);
        document.fonts?.ready.then(paginate);
      } catch (error) {
        if (!signal.aborted) status.textContent = "Couldn’t open this book. Select it to try again.";
      } finally {
        loading = false;
      }
    }
    function setExpanded(on) {
      overlay.classList.toggle("classic-full", on);
      expand.setAttribute("aria-pressed", String(on));
      expand.textContent = on ? "Exit full screen" : "Full screen";
      paginate();
    }
    function shrink() {
      setExpanded(false);
      if (document.fullscreenElement === overlay) document.exitFullscreen?.().catch(() => {});
    }
    expand.onclick = async () => {
      if (overlay.classList.contains("classic-full")) return shrink();
      setExpanded(true);
      // The in-page version also works where an embedded player disallows
      // native fullscreen. Never take the game out of its own fullscreen.
      if (!document.fullscreenElement && document.fullscreenEnabled && overlay.requestFullscreen) {
        try {
          await overlay.requestFullscreen();
        } catch {}
      }
    };
    document.addEventListener("fullscreenchange", () => setExpanded(document.fullscreenElement === overlay), {
      signal,
    });
    const resize = new ResizeObserver(paginate);
    resize.observe(clip);
    sheet.addEventListener("animationend", paginate, { signal });
    document.fonts?.addEventListener?.("loadingdone", paginate, { signal });
    window.addEventListener("pagehide", savePlace, { signal });
    function close() {
      savePlace();
      controller.abort();
      resize.disconnect();
      shrink();
      I(overlay, removeKeys);
      resolve();
    }
    const removeKeys = W(overlay, (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (overlay.classList.contains("classic-full")) shrink();
        else if (!cancel.hidden) catalogue();
        else close();
      } else if (active && event.target !== sections) {
        const step = ["ArrowLeft", "PageUp"].includes(event.key)
          ? -1
          : ["ArrowRight", "PageDown"].includes(event.key)
            ? 1
            : 0;
        if (step) {
          event.preventDefault();
          turn(step);
        }
      }
    });
    let swipe = null;
    clip.addEventListener(
      "touchstart",
      (event) => {
        swipe = event.touches[0];
      },
      { passive: true },
    );
    clip.addEventListener(
      "touchend",
      (event) => {
        const finish = event.changedTouches[0];
        if (!swipe || !finish) return;
        const dx = finish.clientX - swipe.clientX,
          dy = finish.clientY - swipe.clientY;
        if (Math.abs(dx) > 58 && Math.abs(dy) < Math.abs(dx) * 0.65 && window.getSelection()?.isCollapsed)
          turn(dx < 0 ? 1 : -1);
        swipe = null;
      },
      { passive: true },
    );
    find("[data-close]").onclick = close;
    find("[data-back]").onclick = () => {
      savePlace();
      shrink();
      const id = active.book.id;
      active = null;
      reading(false);
      flow.replaceChildren();
      catalogue();
      (find('[data-volume="' + id + '"]') || search).focus();
    };
    search.oninput = genre.onchange = () => {
      list.scrollTop = 0;
      catalogue();
    };
    list.onclick = (event) => {
      const id = event.target.closest("[data-volume]")?.dataset.volume;
      if (!id || selected) return;
      const book = $.find((book) => book.id === Number(id));
      ordering ? confirm(book) : open(book);
    };
    sections.onchange = () => section(sections.selectedIndex);
    prev.onclick = () => turn(-1);
    next.onclick = () => turn(1);
    for (const button of overlay.querySelectorAll("[data-size]")) {
      button.onclick = () => {
        size = Math.max(16, Math.min(30, size + Number(button.dataset.size)));
        article.style.fontSize = size + "px";
        paginate();
      };
    }
    catalogue();
    sheet.focus();
    if (copy) open(copy);
  });
}
export { openClassics };
