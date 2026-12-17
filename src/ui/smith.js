import { DATA } from '../martia/data/smith.js';

// THE SMITH'S PANEL — src/ui/smith.js. Owner: SMITHY (with src/martia/smith.js). LAZY: the one Martia chunk (the
// glue, src/martia/martia.js, imports it; nothing of the first load does).
//
// The panel itself — the parchment titled "The Smithy", id 'smith' — is in the first load, empty (index.html
// #smith-panel / #smith-body; src/ui/panels.js opens and shuts it with the others, Esc and all). What fills it is
// this file's. The glue hosts it: as the city loads it calls
//     initSmith(el, { ctx, smith }) → { open(), close() }
//       el     the panel's body (#smith-body): drawn into on open() and after every act
//       ctx    the glue's ctx (ctx.toast for the answer of an act)
//       smith  the smith district (src/martia/smith.js): view() is the panel's whole reading — every price, damage,
//              share and gate in it is GEAR's (src/state/gear.js) — and buy(slot, mat), wear(id), putBy(slot),
//              reforge(id, mat), mend() are its acts, each → { ok, text, style }; each act is one of state.js's
//              gear mutators, which saves and tells 'gear' itself. NOTHING here is a rule or a price.
//   smithHtml(view, tab) → the panel's inside as a string (pure: the node bench reads it with no document)
//
// FIVE TABS: Buy (swords, maces, armor, and horse armor for a man with a horse — else one line sends him to Hugh;
// each piece by its metal with its grade, its price and what it does, greyed with the reason when he cannot buy;
// a piece he owns already is marked his, with Wear) · Won, never sold (the three high grades listed honestly, and
// his own won pieces) · Your gear (wear; put by for armor and horse armor only — a blade is changed by wearing
// another; re-forge, a won piece never) · Sharpen (the price, and where the
// grindstone is: the act is at the stone, E) · Mend (a whole price, 1 coin a hundredth of repair).
// THE LOOK: the game's own parchment classes (.sheet-section, .kv, .deed.ware, .deed-tag, .muted, button) and ONE
// <style id="martia-smith-style"> of its own (RULINGS R9c: nothing in ui.css), added at init where there is a
// document, on ui.css's own variables (--parchment, --parchment-dark, --parchment-edge, --ink, --ink-faded, --wax).
// Hooks for the benches and the smoke suite: [data-smith-tab], [data-buy="slot:mat"], [data-wear="id"],
// [data-putby="slot"], [data-reforge="id"] (with select[data-reforge-pick="id"]), [data-service="mend"],
// [data-grade="scarce|coveted|legacy"], [data-smith-none], [data-smith-row="slot:mat"], [data-gear-row="id"].

const P = DATA.panel;
export const TABS = ['buy', 'won', 'gear', 'sharpen', 'mend'];

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tagGrade = (grade, name) => `<span class="deed-tag ${grade === 'basic' ? '' : 'tag-gold'}" data-grade-tag="${esc(grade)}">${esc(name)}</span>`;

function buyTab(v) {
  const sections = v.buy
    .map((sec) => {
      const note = sec.note ? `<p class="muted">${esc(sec.note)}</p>` : '';
      const blades = sec.slot === 'sword' ? `<p class="muted">${esc(v.blades)}</p>` : '';
      const rows = sec.rows
        .map((r) => {
          let act;
          if (r.yours) act = r.yours.worn ? `<span class="deed-tag tag-gold">${esc(P.yours)}, ${esc(P.worn)}</span>` : `<span class="deed-tag tag-gold">${esc(P.yours)}</span> <button data-wear="${esc(r.yours.id)}">${esc(P.wear)}</button>`;
          else act = `<button data-buy="${esc(r.slot)}:${esc(r.mat)}"${r.ok ? '' : ' disabled'} title="${esc(r.reason ?? '')}">${esc(r.price)}c</button>`;
          const why = r.reason ? `<span class="smith-why" data-why="${esc(r.why)}">${esc(r.reason)}</span>` : '';
          const rank = r.rank ? ` <span class="deed-tag">${esc(r.rank)}</span>` : '';
          return `<div class="deed ware smith-row${r.ok || r.yours ? '' : ' locked'}" data-smith-row="${esc(r.slot)}:${esc(r.mat)}">
            <span class="deed-text"><b>${esc(r.title)}</b> ${tagGrade(r.grade, r.gradeName)}${rank}
              <span class="smith-does">${esc(r.does)}</span>${why}</span>
            ${act}
          </div>`;
        })
        .join('');
      return `<div class="sheet-section" data-smith-slot="${esc(sec.slot)}"><h2>${esc(sec.head)}</h2>${blades}${note}${rows}</div>`;
    })
    .join('');
  return sections;
}

function wonTab(v) {
  const grades = v.won.grades
    .map(
      (g) => `<div class="deed ware smith-row locked" data-grade="${esc(g.grade)}">
        <span class="deed-text"><b>${esc(g.gradeName)}</b> <span class="muted">${esc(g.metals.join(', '))}</span>
          <span class="smith-does">${esc(g.line)}</span></span>
        <span class="deed-tag tag-grim">${esc(P.neverSold)}</span>
      </div>`
    )
    .join('');
  const mine = v.won.mine.length
    ? v.won.mine
        .map(
          (r) => `<div class="deed ware smith-row" data-won-row="${esc(r.id)}">
            <span class="deed-text"><b>${esc(r.title)}</b> ${tagGrade(r.grade, r.gradeName)} <span class="deed-tag tag-gold">${esc(P.wonTag)}${r.worn ? `, ${esc(P.worn)}` : ''}</span></span>
          </div>`
        )
        .join('')
    : `<p class="muted" data-smith-none="won">${esc(v.won.none)}</p>`;
  return `<div class="sheet-section"><h2>${esc(P.tabs.won)}</h2>${grades}</div>
    <div class="sheet-section"><h2>${esc(P.wonYours)}</h2>${mine}</div>`;
}

function gearTab(v) {
  if (!v.gear.length) return `<div class="sheet-section"><p class="muted" data-smith-none="gear">${esc(v.gearNone)}</p></div>`;
  const rows = v.gear
    .map((r) => {
      const tags = [r.worn ? P.worn : null, r.won ? P.wonTag : null].filter(Boolean).map((t) => `<span class="deed-tag tag-gold">${esc(t)}</span>`).join(' ');
      const lines = r.lines.map((l) => `<span class="smith-does">${esc(l)}</span>`).join('');
      const acts = [];
      if (r.canWear) acts.push(`<button data-wear="${esc(r.id)}">${esc(P.wear)}</button>`);
      if (r.canPutBy) acts.push(`<button data-putby="${esc(r.slot)}">${esc(P.putBy)}</button>`);
      let forge = '';
      if (r.reforge.length) {
        const opts = r.reforge.map((o) => `<option value="${esc(o.mat)}">${esc(o.name)}: ${esc(o.price)}c</option>`).join('');
        forge = `<span class="smith-forge"><span class="muted">${esc(P.reforgeIn)}</span>
          <select data-reforge-pick="${esc(r.id)}">${opts}</select>
          <button data-reforge="${esc(r.id)}">${esc(P.reforge)}</button></span>`;
      } else if (r.neverReforged) forge = `<span class="muted smith-forge">${esc(r.neverReforged)}</span>`;
      return `<div class="deed ware smith-row" data-gear-row="${esc(r.id)}">
        <span class="deed-text"><b>${esc(r.title)}</b> ${tagGrade(r.grade, r.gradeName)} ${tags}${lines}${forge}</span>
        ${acts.join(' ')}
      </div>`;
    })
    .join('');
  return `<div class="sheet-section"><h2>${esc(P.tabs.gear)}</h2>${rows}</div>`;
}

function sharpenTab(v) {
  const s = v.sharpen;
  const why = s.reason ? `<p class="smith-why">${esc(s.reason)}</p>` : '';
  return `<div class="sheet-section" data-service-tab="sharpen"><h2>${esc(P.tabs.sharpen)}</h2>
    <p>${esc(s.what)}</p><p class="muted">${esc(s.held)}</p>${why}<p><b>${esc(s.go)}</b></p></div>`;
}

function mendTab(v) {
  const m = v.mend;
  const button = m.button ? `<button data-service="mend"${m.ok ? '' : ' disabled'}>${esc(m.button)}</button>` : '';
  const why = m.reason ? `<p class="smith-why">${esc(m.reason)}</p>` : '';
  return `<div class="sheet-section" data-service-tab="mend"><h2>${esc(P.tabs.mend)}</h2>
    <p>${esc(m.what)}</p><p class="muted">${esc(m.held)}</p>${why}${button}</div>`;
}

// the panel's inside for a view (src/martia/smith.js view()) on one tab
export function smithHtml(v, tab = 'buy') {
  const t = TABS.includes(tab) ? tab : 'buy';
  const tabs = TABS.map((id) => `<button class="smith-tab${id === t ? ' on' : ''}" data-smith-tab="${id}">${esc(P.tabs[id])}</button>`).join('');
  const body = { buy: buyTab, won: wonTab, gear: gearTab, sharpen: sharpenTab, mend: mendTab }[t](v);
  return `<div class="sheet-section">
      <div class="kv"><span>${esc(P.purse)}</span><span class="v" data-smith-purse>${esc(v.purse)}</span></div>
      <p class="muted">${esc(v.where)}</p>
      <div class="smith-tabs">${tabs}</div>
    </div>
    ${body}`;
}

const STYLE = `
#smith-body .smith-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 2px; }
#smith-body .smith-tabs button { padding: 3px 10px; font-size: 14px; }
#smith-body .smith-tabs button.on { background: linear-gradient(var(--parchment-dark), var(--parchment-edge)); border-color: var(--ink); color: var(--ink); font-weight: bold; }
#smith-body .smith-does { display: block; color: var(--ink-faded); font-size: 13px; }
#smith-body .smith-why { display: block; color: var(--wax); font-size: 13px; font-style: italic; }
#smith-body .smith-forge { display: block; margin-top: 3px; font-size: 13px; }
#smith-body .smith-forge select { font: inherit; font-size: 13px; background: var(--parchment); color: var(--ink); border: 1px solid var(--parchment-edge); margin: 0 4px; }
#smith-body .smith-forge button { padding: 2px 10px; font-size: 13px; }
#smith-body .deed.smith-row.locked .deed-text b { color: var(--ink-faded); }
`;

export function initSmith(el, api = {}) {
  const { ctx, smith } = api;
  let tab = 'buy';
  if (typeof document !== 'undefined' && document.head && !document.getElementById('martia-smith-style')) {
    const st = document.createElement('style');
    st.id = 'martia-smith-style';
    st.textContent = STYLE;
    document.head.appendChild(st);
  }
  function render() {
    if (!el || !smith?.view) return;
    el.innerHTML = smithHtml(smith.view(), tab);
  }
  const told = (r) => {
    if (r?.text) ctx?.toast?.(r.text, r.ok ? 'gold' : 'grim');
  };
  el?.addEventListener?.('click', (e) => {
    const b = e.target?.closest?.('button');
    if (!b || b.disabled || !el.contains(b)) return;
    const d = b.dataset;
    if (d.smithTab) tab = d.smithTab;
    else if (d.buy) {
      const [slot, mat] = d.buy.split(':');
      told(smith.buy(slot, mat));
    } else if (d.wear) told(smith.wear(d.wear));
    else if (d.putby) told(smith.putBy(d.putby));
    else if (d.reforge) {
      const pick = [...el.querySelectorAll('select[data-reforge-pick]')].find((x) => x.dataset.reforgePick === d.reforge);
      if (pick?.value) told(smith.reforge(d.reforge, pick.value));
    } else if (d.service === 'mend') told(smith.mend());
    else return;
    render();
  });
  return {
    open() {
      render();
    },
    close() {},
    // (for the smoke suite: the tab on show, and a way to turn to one)
    tab: () => tab,
    show(id) {
      if (TABS.includes(id)) tab = id;
      render();
    },
  };
}
