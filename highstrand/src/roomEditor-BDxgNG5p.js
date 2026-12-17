import { S as E, T as I, D as C, l as L, j as O, k as U } from "./campus-CCjg2S4k.js";
import "./three-CJIW60EQ.js";
import "./index-DcG1RE13.js";
import "./catalogue-DxaSIrMR.js";
import "./boardmodel-CgTGsn14.js";
const k = (b) => "#" + b.toString(16).padStart(6, "0"),
  A = (b) => Math.round(b * 10) / 10;
function K(b, T, M, p) {
  const { x: v, z: c, turn: x, id: o } = b,
    { w: D, d: g, name: w } = C[o],
    e = D * 50,
    d = g * 50,
    r = k(p.cloth),
    m = k(p.accent),
    s = (h, z, R, t, n, i = 2) => `<rect x="${h}" y="${z}" width="${R}" height="${t}" rx="${i}" fill="${n}"/>`,
    S = s(-e, -d, e * 2, d * 2, o === "rug" ? r : k(p.wood), 5);
  let l = "";
  if (o === "bed")
    ((l += s(-74, -112, 148, 224, "#fff0da")),
      (l += s(-71, -107, 66, 41, "#fffbeb", 9) + s(5, -107, 66, 41, "#fffbeb", 9)),
      (l += s(-77, -58, 154, 173, r) + s(-78, 84, 156, 13, m)));
  else if (o === "sofa" || o === "chair")
    ((l += s(-e + 10, -40, e * 2 - 20, 80, r, 9)), (l += s(-e + 6, -43, e * 2 - 12, 22, m, 9)));
  else if (o === "desk" || o === "table")
    ((l += s(-34, -19, 25, 36, "#fbeed7") + s(-9, -19, 25, 36, "#fbeed7")),
      (l += '<circle cx="44" r="11" fill="#e9decf"/><circle cx="44" r="7" fill="#582e23"/>'));
  else if (o === "rug")
    l += s(-145, -106, 290, 212, "none") + '<path d="M-70,0 0,-76 70,0 0,76Z" fill="' + m + '"/>';
  else if (o === "lamp" || o === "planter")
    ((l += '<circle r="' + (e - 1) + '" fill="' + (o === "lamp" ? "#ffcb72" : "#4b7958") + '"/>'),
      (l += '<circle r="' + e * 0.52 + '" fill="' + (o === "lamp" ? "#ffebc3" : "#96b867") + '"/>'));
  else if (o === "shelf")
    for (let h = 0; h < 12; h++) l += s(-69 + h * 11.5, -17, 11, 34, [r, "#efe4b9", m][h % 3]);
  else if (o === "kitchen")
    ((l += s(-103, -34, 207, 68, "#f8e3ba") + s(16, -27, 78, 52, "#b4cfc6")),
      (l += '<circle cx="-48" r="23" fill="#595149"/>'));
  else if (o === "hearth") {
    l += s(-54, -18, 108, 48, "#563833");
    for (const h of [-28, 0, 28]) l += s(h - 10, -7, 20, 29, "#ff9956", 9);
  }
  return `<g data-index="${T}" transform="translate(${v * 100} ${c * 100}) rotate(${-x * 90})" stroke="#472c21" stroke-width="2.5">
    <title>${w}</title>${S}${l}
    ${M ? `<rect x="${-e - 5}" y="${-d - 5}" width="${2 * e + 10}" height="${2 * d + 10}" rx="8" fill="none" stroke="#fff8b3" stroke-width="6"/><path d="M-12,${d + 13}h24l-12,12z" fill="#fff8b3"/>` : ""}
  </g>`;
}
function Z(b, T) {
  const M = E[b],
    { w: p, d: v } = M,
    c = document.createElement("dialog");
  return (
    (c.className = "highstrand-menu room-editor"),
    c.setAttribute("aria-label", "Decorate my room"),
    (c.innerHTML = `
    <small>Highstrand · ${M.name}</small>
    <h2>Decorate my room</h2>
    <div class="room-colours">${Object.entries(I)
      .map(
        ([x, o]) =>
          `<button data-theme="${x}"><i style="background:linear-gradient(125deg,${k(o.cloth)} 62%,${k(o.accent)} 62%)"></i>${o.name}</button>`,
      )
      .join("")}</div>
    <div class="room-layout">
      <div class="room-tools">
        <small>Furnishings</small>
        <div class="room-items">${Object.entries(C)
          .map(([x, o]) => `<button data-add="${x}">${o.name}</button>`)
          .join("")}</div>
      </div>
      <div class="room-floor">
        <svg aria-label="Floor plan. Drag to move furniture." viewBox="${-50 * p} ${-50 * v} ${100 * p} ${100 * v}" tabindex="0"></svg>
        <div class="room-status" role="status"></div>
        <div class="room-actions">
          <button data-act="rotate">Rotate</button><button data-act="remove">Remove</button>
          <button data-act="undo">Undo</button><button data-act="reset">Restore original</button>
        </div>
      </div>
    </div>
    <p>Drag to move. Use [ and ] to select a piece, arrows to move, R to turn and Delete to remove.</p>
    <footer><button data-act="cancel">Cancel</button><button data-act="save">Save my room</button></footer>`),
    new Promise((x) => {
      const o = c.querySelector("svg"),
        D = c.querySelector(".room-status"),
        g = (t) => c.querySelector('[data-act="' + t + '"]'),
        w = [];
      let e = -1,
        d = null,
        r = L(b, T);
      function m(t = "") {
        const { theme: n, items: i } = r,
          a = I[n],
          u = i[e],
          y = i.map((f, j) => K(f, j, j === e, a)),
          $ = (f) => y.filter((j, q) => (i[q].id === "rug") === f).join("");
        o.innerHTML = `<defs><pattern id="floorboards" patternUnits="userSpaceOnUse" width="160" height="48">
        <rect width="160" height="48" fill="${k(a.wood)}"/>
        <path d="M0 0h160M0 24h160M22 0v24M105 24v24" stroke="${k(a.trim)}" stroke-width="2" opacity=".37"/>
      </pattern></defs>
      <rect x="-50%" y="-50%" width="100%" height="100%" fill="url(#floorboards)"/>
      <rect x="${-p * 40}" y="${-50 * v}" width="${p * 80}" height="10" fill="#c7e7d0"/>
      <path d="M-95 ${50 * v}v-220h190v220" stroke="#ffe3ab" stroke-width="2" stroke-dasharray="7 6" opacity=".7" fill="#ffdca71f"/>
      <text x="0" y="${50 * v - 24}" fill="#fffadf" text-anchor="middle" font-size="27">Door</text>
      ${$(!0)}${$(!1)}`;
        for (const f of c.querySelectorAll("[data-theme]")) f.setAttribute("aria-pressed", f.dataset.theme === n);
        for (const f of c.querySelectorAll("[data-add]")) f.disabled = i.length >= U;
        ((g("undo").disabled = !w.length),
          (g("rotate").disabled = g("remove").disabled = !u),
          (D.textContent = t || (u ? C[u.id].name : a.name) + "   ·   " + i.length + " of " + U + " pieces"));
      }
      function s(t = r) {
        (w.push(t), w.length > 64 && w.shift());
      }
      function S(t) {
        const n = [...r.items];
        ((n[e] = t), (r = { ...r, items: n }), m());
      }
      function l(t, n) {
        for (let i = 0; i <= Math.max(p, v) * 5; i++)
          for (let a = -i; a <= i; a++)
            for (const u of [-i, i])
              for (const [y, $] of [
                [a, u],
                [u, a],
              ]) {
                const f = { ...t, x: A(t.x + y / 5), z: A(t.z + $ / 5) };
                if (O(M, r.items, f, n)) return f;
              }
      }
      function h(t, n, i = !1) {
        const a = { ...r.items[e], x: A(t), z: A(n) };
        if (!O(M, r.items, a, e)) {
          D.textContent = "Keep furniture inside the walls and clear of other pieces and the door.";
          return;
        }
        (i && s(), S(a));
      }
      function z(t) {
        (c.close(), c.remove(), x(t));
      }
      c.onclick = (t) => {
        const n = t.target.closest("button");
        if (!n || n.disabled) return;
        const { add: i, act: a, theme: u } = n.dataset;
        if (a === "save" || a === "cancel") return z(a === "save" ? r : null);
        if (a === "undo") ((r = w.pop()), (e = -1));
        else if (a === "reset") (s(), (r = L(b)), (e = -1));
        else if (u) (u !== r.theme && s(), (r = { ...r, theme: u }));
        else if (i || a === "rotate") {
          const y = r.items[e],
            $ = i ? { id: i, x: 0, z: 0, turn: 0 } : { ...y, turn: (y.turn + 1) % 4 },
            f = l($, i ? -1 : e);
          if (!f) return m("Make a little more space for this piece.");
          (s(), i && (e = r.items.length), S(f), o.focus({ preventScroll: !0 }));
          return;
        } else a === "remove" && (s(), (r = { ...r, items: r.items.filter((y, $) => $ !== e) }), (e = -1));
        m();
      };
      function R(t) {
        const n = new DOMPoint(t.clientX, t.clientY).matrixTransform(o.getScreenCTM().inverse());
        return { x: n.x / 100, z: n.y / 100 };
      }
      ((o.onpointerdown = (t) => {
        var i;
        if (!t.isPrimary || t.button !== 0) return;
        const n = (i = t.target.closest("[data-index]")) == null ? void 0 : i.dataset.index;
        if (((e = n === void 0 ? -1 : Number(n)), e >= 0)) {
          const a = R(t),
            u = r.items[e];
          ((d = { id: t.pointerId, before: r, dx: u.x - a.x, dz: u.z - a.z }), o.setPointerCapture(t.pointerId));
        }
        m();
      }),
        (o.onpointermove = (t) => {
          if (!d || t.pointerId !== d.id) return;
          const n = R(t);
          h(n.x + d.dx, n.z + d.dz);
        }),
        (o.onlostpointercapture = () => {
          (d && d.before !== r && s(d.before), (d = null), m());
        }),
        (c.oncancel = (t) => {
          (t.preventDefault(), z(null));
        }),
        (c.onkeydown = (t) => {
          if ((t.stopPropagation(), d)) return;
          (t.ctrlKey || t.metaKey) && t.code === "KeyZ" && (t.preventDefault(), g("undo").click());
          const n = r.items.length;
          if (n && (t.code === "BracketLeft" || t.code === "BracketRight")) {
            (t.preventDefault(),
              (e = t.code === "BracketLeft" ? (e <= 0 ? n - 1 : e - 1) : (e + 1) % n),
              o.focus({ preventScroll: !0 }),
              m());
            return;
          }
          if (e < 0) return;
          const i = r.items[e],
            a = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[t.code];
          (a && (t.preventDefault(), h(i.x + 0.1 * a[0], i.z + 0.1 * a[1], !0)),
            t.code === "KeyR" && g("rotate").click(),
            t.code === "Delete" && g("remove").click());
        }),
        m(),
        document.body.append(c),
        c.showModal());
    })
  );
}
export { Z as editRoom };
