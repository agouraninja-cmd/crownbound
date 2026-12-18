import { tutorPractice } from "./tutorPractice.js";

const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./notebook-CEtBbURh.js",
      "./index-DcG1RE13.js",
      "./three-CJIW60EQ.js",
      "./catalogue-DxaSIrMR.js",
      "./index-E2_IdfHs.css",
      "./computer--h4OkmXc.js",
      "./computer-BeEWj8hX.css",
      "./notebook-DQ0Be1US.css",
      "./school-C4an8M_2.css",
    ]),
) => i.map((i) => d[i]);
/* empty css               */ import {
  s as Ke,
  d as ss,
  r as hn,
  L as na,
  p as At,
  a as sn,
  C as Me,
  A as _e,
  n as as,
  b as is,
  S as ie,
  h as Re,
  l as rs,
  c as Rn,
  e as it,
  f as Ot,
  g as ft,
  i as an,
  m as Bn,
  j as oa,
  k as Fe,
  o as Lt,
  u as Yn,
  U as zn,
  q as Gt,
  t as sa,
  v as aa,
  w as bo,
  x as ia,
  y as ls,
  z as cs,
  B as ra,
  J as la,
  D as Kt,
  E as $o,
  F as ca,
  G as da,
  H as ua,
  I as ha,
  K as ds,
  M as fa,
  N as Vt,
  O as mt,
  P as pa,
  Q as ko,
  R as yt,
  T as wa,
  V as vo,
  W as us,
  b0 as stopCharacterVoice,
  castSummary as castSummary,
  X as tt,
  Y as ma,
  Z as jt,
  _ as To,
  $ as ya,
  a0 as ga,
  a1 as fn,
  a2 as Be,
  a3 as qe,
  a4 as ba,
  a5 as we,
  a6 as Jt,
  a7 as Fn,
  a8 as Cn,
  a9 as ut,
  aa as $a,
  ab as xo,
  ac as ka,
  ad as va,
  ae as Ta,
  af as qn,
  ag as hs,
  ah as xa,
  ai as Sa,
  aj as So,
  ak as La,
  al as Ea,
} from "./index-DcG1RE13.js";
import { am as El } from "./index-DcG1RE13.js";
import {
  e as I,
  r as Ce,
  w as rn,
  h as Ca,
  a as qa,
  b as Aa,
  l as Ia,
  n as fs,
  o as Kn,
  p as ja,
  c as Na,
  d as Ha,
  f as ps,
  g as Ma,
  i as Pa,
  j as Oa,
  k as Wa,
  m as Da,
  q as Ra,
  s as Ba,
  t as Un,
  u as Lo,
  v as Ya,
  x as za,
  P as Fa,
} from "./notebook-CEtBbURh.js";
import {
  F as ql,
  y as Al,
  S as Il,
  z as jl,
  A as Nl,
  B as Hl,
  C as Ml,
  D as Pl,
  E as Ol,
  G as Wl,
  H as Dl,
  I as Rl,
  J as Bl,
  K as Yl,
  L as zl,
  M as Fl,
  N as Kl,
  O as Ul,
  Q as _l,
  R as Gl,
  T as Vl,
  U as Jl,
  V as Ql,
  W as Xl,
  X as Zl,
  Y as ec,
  Z as tc,
  _ as nc,
  $ as oc,
  a0 as sc,
  a1 as ac,
  a2 as ic,
  a3 as rc,
} from "./notebook-CEtBbURh.js";
import { c as oe, o as Et, f as ws, s as Ka, d as _n, H as ms, h as ys, C as Ua } from "./catalogue-DxaSIrMR.js";
import { k as cc, q as dc, n as uc, b as hc, r as fc } from "./catalogue-DxaSIrMR.js";
import {
  h as bt,
  s as ht,
  a as _a,
  v as An,
  b as Ga,
  c as ot,
  l as gs,
  d as Va,
  S as Yt,
  e as pn,
  m as Ja,
  r as Eo,
  f as Qa,
  g as Co,
  i as Xa,
} from "./computer--h4OkmXc.js";
import {
  a as bs,
  B as We,
  r as Za,
  n as Qt,
  I as qo,
  c as ei,
  S as Nt,
  l as ti,
  b as wn,
  p as ni,
  d as oi,
  e as si,
  f as ai,
  t as Ao,
  g as ii,
  h as ri,
  i as li,
  L as mn,
} from "./boardmodel-CgTGsn14.js";
import "./three-CJIW60EQ.js";
const ln = ["Right.", "Exactly right.", "Yes — well done.", "That’s it.", "Good."],
  It = (e) => e[Math.floor(Math.random() * e.length)];
async function ci(e, t, { aside: o = "" } = {}) {
  let n = 0;
  for (;;) {
    const a = await e(t.ask, { replies: t.replies, aside: o });
    if ((n++, a === t.right))
      return (Ke.questDone(), `${n === 1 ? It(ln) : "There it is."} ${t.why ?? ""}`.trim());
    await e(n === 1 ? "Not quite. Look again." : "Not that one either — think it through once more.");
  }
}
async function di(e, t) {
  var i, s, r, d;
  const { t: o, say: n, T: a } = e,
    c = e.station(t.at ?? 0);
  try {
    if (c) {
      if (
        (e.setLab({ station: c, waiting: !0, title: t.title }),
        (s = (i = e.scholar) == null ? void 0 : i.turnTo) == null || s.call(i, c.x, c.z),
        e.near(c))
      )
        await n(t.intro);
      else {
        const w = e.arrive(c);
        (await n(t.intro, {
          until: w.promise,
          replies: ["Show me from here"],
          hint: `Walk to ${c.label} — or press E to go there`,
        }).finally(() => w.cancel())) === 0 &&
          (await n(`All right — watch from where you are. Picture yourself at ${c.label}.`));
      }
      e.setLab({ station: c, waiting: !1, title: t.title });
    } else
      (e.setLab({ station: null, waiting: !1, title: t.title }),
        await n(t.intro),
        await n("We’ll do it right here, at the demonstration table. Follow along."));
    let f = { text: `${t.title}. Go ahead — one step at a time.`, narrate: !1 };
    for (const w of t.steps) {
      const m = { replies: [w.do], aside: t.title };
      (f.narrate ? await o.say("", f.text, { ...m, narrate: !0 }) : await n(f.text, m),
        Ke.page(),
        w.see !== void 0
          ? (f = { text: w.see, narrate: !0 })
          : (f = { text: await ci(n, w, { aside: t.title }), narrate: !1 }));
    }
    (f.narrate ? await o.say("", f.text, { narrate: !0 }) : await n(f.text),
      t.record &&
        (await n(t.record, { replies: ["Write it in my notebook", "Skip it for now"] })) === 0 &&
        (await e.hands(() => rn({ prompt: t.record, lesson: e.lesson.id, title: `Lab notes — ${t.title}` }))) &&
        (await n("Good. A lab is only as good as its notes.")),
      t.after && (await n(t.after)));
  } finally {
    (e.setLab(null), (d = (r = e.scholar) == null ? void 0 : r.turnBack) == null || d.call(r));
  }
}
let ze = null;
function ui(e, { teacher: t = "the professor" } = {}) {
  return (
    ze == null || ze.close(),
    new Promise((o) => {
      const n = document.createElement("div");
      ((n.id = "sc-solve"),
        (n.className = "sc-card"),
        (n.innerHTML = `
      <h3>${I(e.title)}</h3>
      <div class="sc-solve-prompt">${Ce(e.prompt)}</div>
      <div class="sc-solve-row">
        <input type="text" data-answer autocomplete="off" spellcheck="false" aria-label="Your answer" placeholder="Your answer" />
        ${e.unit ? `<span class="sc-solve-unit">${I(e.unit)}</span>` : ""}
        <button class="sc-btn primary" data-check>Check</button>
      </div>
      <p class="sc-solve-said" data-said aria-live="polite">Work it out on paper first, then type your answer.</p>
      <ol class="sc-solve-hints" data-hints></ol>
      <div class="sc-solve-how hidden" data-how><b>How it’s done:</b> ${Ce(e.solution ?? "")}</div>
      <div class="sc-solve-foot">
        <button class="sc-btn" data-hint>Hint</button>
        <button class="sc-btn" data-show>Show me how</button>
        <span class="sc-left"></span>
        <button class="sc-btn quiet" data-back>Back to the lesson <kbd>Esc</kbd></button>
      </div>`),
        n.addEventListener("keydown", (h) => h.stopPropagation()),
        n.addEventListener("keyup", (h) => h.stopPropagation()),
        document.body.appendChild(n),
        document.body.classList.add("talk-held"));
      const a = new MutationObserver(
        () => document.body.classList.contains("talk-held") || document.body.classList.add("talk-held"),
      );
      a.observe(document.body, { attributes: !0, attributeFilter: ["class"] });
      const c = (h) => {
        var K;
        n.contains(document.activeElement) ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(((K = document.activeElement) == null ? void 0 : K.tagName) ?? "") ||
          document.querySelector(".sc-overlay, #sc-ask") ||
          (h.key === "Escape"
            ? (h.preventDefault(), h.stopPropagation(), E())
            : h.key !== "Tab" &&
              !h.ctrlKey &&
              !h.metaKey &&
              !h.altKey &&
              (i.disabled ? n.querySelector("[data-check]") : i).focus());
      };
      window.addEventListener("keydown", c, !0);
      const i = n.querySelector("[data-answer]"),
        s = n.querySelector("[data-said]"),
        r = n.querySelector("[data-hints]"),
        d = n.querySelector("[data-how]"),
        f = n.querySelector("[data-hint]");
      let w = 0,
        m = 0,
        $ = !1,
        g = !1;
      const S = () => {
          (($ = !0), d.classList.remove("hidden"), (n.querySelector("[data-show]").disabled = !0));
        },
        E = () => {
          n.isConnected &&
            (a.disconnect(),
            window.removeEventListener("keydown", c, !0),
            n.remove(),
            (ze = null),
            document.querySelector(".sc-overlay, #sc-ask") || document.body.classList.remove("talk-held"),
            o({ right: g, tries: w, hints: m, shown: $ }));
        },
        A = () => {
          if (g) return E();
          const h = i.value.trim();
          if (!h) {
            ((s.textContent = "Type an answer first."), i.focus());
            return;
          }
          if ((w++, Aa(h, e))) {
            ((g = !0),
              Ke.questDone(),
              (s.textContent = `Right — ${h}${e.unit && !/[a-z]/i.test(h) ? ` ${e.unit}` : ""}.`),
              (s.className = "sc-solve-said right"),
              (i.disabled = !0),
              (n.querySelector("[data-check]").textContent = "Back to the lesson"),
              n.querySelector("[data-check]").focus());
            return;
          }
          ((s.className = "sc-solve-said wrong"),
            (s.textContent =
              w === 1
                ? "Not quite. Check your working — or take a hint."
                : "Still not it. Here is how it’s done — follow it, then try again."),
            w >= 2 && !$ && S(),
            i.select());
        };
      ((f.onclick = () => {
        const h = e.hints ?? [];
        if (m >= h.length) return;
        const K = document.createElement("li");
        ((K.innerHTML = Ce(h[m]).replace(/^<p>|<\/p>$/g, "")),
          r.appendChild(K),
          m++,
          m >= h.length && (f.disabled = !0),
          i.focus());
      }),
        (e.hints ?? []).length || (f.disabled = !0),
        (n.querySelector("[data-show]").onclick = () => {
          (S(), i.focus());
        }),
        (n.querySelector("[data-check]").onclick = A),
        (n.querySelector("[data-back]").onclick = E),
        i.addEventListener("keydown", (h) => {
          h.key === "Enter" && (h.preventDefault(), A());
        }),
        n.addEventListener("keydown", (h) => {
          h.key === "Escape" && E();
        }),
        (ze = { root: n, close: E }),
        setTimeout(() => i.focus(), 350));
    })
  );
}
const dl = () => ze !== null;
async function hi(e, t) {
  const { say: o } = e,
    n = e.hands(() => ui(t, { teacher: e.T.short }));
  let a;
  try {
    a = await o(`A problem: “${t.title}”. Work it out on paper, then type your answer.`, {
      until: n,
      hint: "The problem is on your sheet",
    });
  } catch (i) {
    throw (ze == null || ze.close(), i);
  }
  const c = a ?? (await n);
  c != null && c.right
    ? await o(t.after ?? (c.tries === 1 && !c.hints ? It(ln) + " First try." : "Right. That’s how it’s done."))
    : c != null && c.shown
      ? await o("That’s all right. You’ve seen how it’s done — try one like it on your own later.")
      : await o("We’ll leave it there. Come back to problems like it when you’re ready.");
}
const yn = (() => {
    try {
      return new Intl.DisplayNames(["en"], { type: "language" });
    } catch {
      return null;
    }
  })(),
  fi = (e) => {
    const t = String(e ?? "").split(/[-_]/)[0];
    try {
      return (yn == null ? void 0 : yn.of(t)) ?? t;
    } catch {
      return t;
    }
  };
let ye = null;
function Xt({ text: e, say: t = "", means: o = "" }, { lang: n, hidden: a = !1, heading: c = "" } = {}) {
  var s;
  (ye == null || ye.remove(),
    (ye = document.createElement("div")),
    (ye.id = "sc-phrase"),
    (ye.className = "sc-card"),
    (ye.lang = n ?? ""));
  const i = !!An(n);
  return (
    (ye.innerHTML = `
    ${c ? `<div class="sc-phrase-head">${I(c)}</div>` : ""}
    <div class="sc-phrase-text" lang="${I(n ?? "")}" dir="auto">${a ? '<span class="sc-phrase-ear">Listen…</span>' : I(e)}</div>
    ${!a && t ? `<div class="sc-phrase-say">${I(t)}</div>` : ""}
    ${!a && o ? `<div class="sc-phrase-means">“${I(o)}”</div>` : ""}
    <div class="sc-phrase-heard" data-heard></div>
    ${i ? '<button class="sc-btn" data-again>Hear it again</button>' : ""}`),
    (s = ye.querySelector("[data-again]")) == null || s.addEventListener("click", () => ht(e, { lang: n })),
    document.body.appendChild(ye),
    ye
  );
}
function cn() {
  (ye == null || ye.remove(), (ye = null));
}
const pi = () => ye !== null,
  zt = (e) => {
    const t = ye == null ? void 0 : ye.querySelector("[data-heard]");
    t && (t.textContent = e);
  };
async function Gn(e) {
  return An(e) ? !0 : (await Ga(), !!An(e));
}
async function wi(e, t) {
  const o = e.T.lang,
    n = await Gn(o);
  Xt(t, { lang: o });
  try {
    n && ht(t.text, { lang: o });
    let a = n ? "Listen — then say it after me." : "Here it is. Read it aloud after me, the way the guide says.";
    for (
      let c = 0;
      (await e.say(a, {
        aside: t.means ? `“${t.means}”` : "",
        replies: n && c < 6 ? ["Go on", "Hear it again"] : null,
      })) === 1;
      c++
    )
      (ht(t.text, { lang: o }), (a = "Once more. Say it after me."));
  } finally {
    cn();
  }
}
async function mi(e, t) {
  const { say: o } = e,
    n = e.T.lang,
    a = await Gn(n),
    c = ot();
  Xt(t, { lang: n, heading: "Your turn — say it aloud" });
  try {
    a && ht(t.text, { lang: n });
    let i = c ? "Your turn. Say it, and I’ll listen." : "Your turn. Say it out loud — really say it.";
    for (let s = 0; s < 6; s++) {
      const r = c ? ["Say it now — I’m listening", "I said it aloud"] : ["I said it aloud"];
      a && r.push("Hear it again");
      const d = await o(i, { replies: r });
      if (r[d] === "Hear it again") {
        (ht(t.text, { lang: n }), (i = "Once more, then your turn."));
        continue;
      }
      if (r[d] === "I said it aloud") {
        await o(It(["Good. Saying it is how it sticks.", "Good — out loud is the only way.", "Well done."]));
        return;
      }
      (bt(), zt("Listening…"));
      const f = _a({ lang: n, seconds: 6, onInterim: (m) => zt(`“${m}”`) }),
        w = (await e.hands(() => e.t.say("", "Listening…", { narrate: !0, until: f, hint: "Say it now" }))) ?? {
          text: "",
          error: "",
        };
      if (w.text && Ca(w.text, t.text)) {
        (zt(`“${w.text}” ✓`),
          Ke.questDone(),
          await o(
            It([
              "That’s it — I understood you perfectly.",
              "Good! That was clear.",
              "Yes — that’s how it sounds.",
            ]),
          ));
        return;
      }
      (zt(
        w.text
          ? `I heard: “${w.text}”`
          : w.error.replace(/,? or type(?: it)?(?: instead)?\.$/, ".").replace(/\s*Type [^.]*\.$/, "") ||
              "I didn’t catch anything.",
      ),
        (i = w.text
          ? "Close. Try it once more — slowly."
          : w.error
            ? "The microphone isn’t working just now. Say it aloud anyway, then tell me."
            : "I didn’t hear you. Try once more, a little louder."));
    }
    await o("Good effort. Keep saying it to yourself today.");
  } finally {
    (bt(), cn());
  }
}
async function yi(e, t) {
  var c;
  const { say: o } = e,
    n = ((c = t.accept) == null ? void 0 : c[0]) ?? "";
  let a = 0;
  for (;;) {
    const i = await e.hands(() =>
      o(t.ask, {
        ask: { max: 160, placeholder: "Type it here", button: "Check", optional: !0, plain: !0 },
        hint: "Enter — check it · leave it empty to see the answer",
      }),
    );
    if (i && qa(i, t)) {
      (Ke.questDone(), await o(`${It(ln)} “${n}”.`));
      return;
    }
    if ((a++, !i || a >= 2)) {
      await o(`${i ? "Not quite. " : ""}It’s “${n}”. Say it to yourself once, then we’ll go on.`);
      return;
    }
    await o(t.hint ? `Not quite. A hint: ${t.hint}` : "Not quite. Try once more.");
  }
}
async function gi(e, t) {
  const o = e.T.lang,
    n = await Gn(o);
  Xt(
    { text: t.text },
    { lang: o, hidden: n, heading: n ? "Listen" : "Read it (no voice for this language on this device)" },
  );
  try {
    n && ht(t.text, { lang: o });
    let a = 0,
      c;
    for (;;) {
      const i = n ? [...t.replies, "Hear it again"] : t.replies,
        s = await e.say(t.ask, { replies: i });
      if (n && s === t.replies.length) {
        ht(t.text, { lang: o });
        continue;
      }
      if ((a++, s === t.right)) {
        (Ke.questDone(), (c = `${a === 1 ? It(ln) : "There it is."} ${t.why ?? ""}`.trim()));
        break;
      }
      (await e.say(a === 1 ? "Not quite. Listen once more." : "Not that one either — listen again."),
        n && ht(t.text, { lang: o }));
    }
    (Xt({ text: t.text }, { lang: o, heading: "You heard" }), await e.say(c));
  } finally {
    (bt(), cn());
  }
}
function bi() {
  (ze == null || ze.close(), cn(), bt());
}
let Ht = null;
function ul({ title: e = "", sub: t = "", text: o = "", lines: n = null } = {}) {
  return (
    Ht == null || Ht.close(),
    new Promise((a) => {
      const c = document.createElement("div");
      ((c.id = "sc-roomcard"), (c.className = "sc-card"));
      const i = n != null && n.length ? n : [o];
      let s = 0;
      const r = () => {
          ((c.innerHTML = `
        ${e ? `<h3>${I(e)}</h3>` : ""}
        ${t ? `<div class="sc-roomcard-sub">${I(t)}</div>` : ""}
        <div class="sc-roomcard-text">${Ce(i[s] ?? "")}</div>
        <div class="sc-roomcard-foot"><span class="sc-left">${i.length > 1 ? `${s + 1} of ${i.length}` : ""}</span>
          <button class="sc-btn primary" data-next>${s < i.length - 1 ? "Next ▸" : "Close"} <kbd>E</kbd></button></div>`),
            (c.querySelector("[data-next]").onclick = f));
        },
        d = () => {
          (window.removeEventListener("keydown", m, !0),
            c.remove(),
            (Ht = null),
            document.querySelector(".sc-overlay, #sc-ask, #sc-solve") ||
              document.body.classList.remove("talk-held"),
            a());
        },
        f = () => {
          s < i.length - 1 ? (s++, Ke.page(), r()) : d();
        },
        w = performance.now(),
        m = ($) => {
          (!["KeyE", "Enter", "Escape", "Space"].includes($.code) && $.key !== "Enter" && $.key !== "Escape") ||
            ($.preventDefault(),
            $.stopPropagation(),
            !($.repeat || performance.now() - w < 250) && ($.key === "Escape" ? d() : f()));
        };
      (window.addEventListener("keydown", m, !0),
        r(),
        document.body.appendChild(c),
        document.body.classList.add("talk-held"),
        (Ht = { close: d }));
    })
  );
}
async function $i(e, t, o) {
  var $, g;
  const { say: n } = e,
    a = ss(o);
  if (!a.of) return (await n(`${t.code} has no final test yet. Its lessons are what count for now.`), null);
  if (
    (await n(
      `The final test for ${t.code}: ${a.of} questions, and ${a.pass} right to pass. No notes and no questions until it’s over. Ready?`,
      { replies: ["Begin the test", "Not yet"] },
    )) !== 0
  )
    return null;
  e.setTest(!0);
  const i = e.seats ?? [];
  let s = 0;
  const r = i.length
    ? setInterval(() => {
        var E, A;
        const S = i[s++ % i.length];
        (A = (E = e.scholar) == null ? void 0 : E.turnTo) == null || A.call(E, S.x, S.z);
      }, 3800)
    : 0;
  let d = 0,
    f = 0,
    w = null;
  try {
    await n("Eyes on your own paper. Begin.");
    for (const [S, E] of a.items.entries()) {
      const A = await n(E.ask, { replies: E.replies, aside: `Question ${S + 1} of ${a.of}`, deliberate: !0 });
      (f++,
        A === E.right && d++,
        f === a.of && (w = hn(t.id, { right: d, of: a.of })),
        A === E.right
          ? (Ke.questDone(), await n(`Right. ${E.why}`.trim(), { aside: `${d} right so far` }))
          : await n(`No — it’s “${E.replies[E.right]}”. ${E.why}`.trim(), { aside: `${d} right so far` }));
    }
  } catch (S) {
    throw (S === na && !w && hn(t.id, { right: d, of: a.of, left: !0 }), S);
  } finally {
    (clearInterval(r), (g = ($ = e.scholar) == null ? void 0 : $.turnBack) == null || g.call($), e.setTest(!1));
  }
  const m = w ?? hn(t.id, { right: d, of: a.of });
  return (
    m.passed
      ? (Ke.levelUp(),
        await n(
          `${d} of ${a.of} — passed.${m.first ? " Well done. That one is yours for good." : " You still have it."}`,
        ))
      : await n(
          `${d} of ${a.of} — not a pass yet. You need ${At(a.of)}. Read the recap and try again when you are ready — there is no limit on tries.`,
        ),
    { right: d, of: a.of, passed: m.passed, first: m.first }
  );
}
let De = null;
const ki = 260,
  $s = () => De !== null;
function Io({ teacher: e = "the professor", onAsk: t, first: o = "", log: n = [], byV: a = !1 }) {
  if (De) return (o && De.send(o), De.done);
  let c;
  const i = new Promise((j) => (c = j)),
    s = document.createElement("div");
  ((s.id = "sc-ask"),
    (s.className = "sc-card"),
    (s.innerHTML = `
    <h3>Ask ${I(e)}</h3>
    <p class="sc-ask-hint">Anything about the lesson — no question is too small. ${ot() ? "Hold <b>V</b> (or the button) and speak, or type." : "Type it below."}</p>
    <div class="sc-ask-log" data-log aria-live="polite"></div>
    <div class="sc-heard" data-heard></div>
    <div class="sc-ask-row">
      <input type="text" data-q maxlength="600" placeholder="Type your question…" aria-label="Your question" />
      <button class="sc-btn primary" data-send>Ask</button>
    </div>
    <div class="sc-ask-foot">
      ${ot() ? '<button class="sc-btn sc-mic" data-mic>Hold to talk <kbd>V</kbd></button>' : "<span></span>"}
      <button class="sc-btn quiet" data-close>Back to the lesson <kbd>Esc</kbd></button>
    </div>`),
    document.body.appendChild(s),
    document.body.classList.add("talk-held"));
  const r = s.querySelector("[data-log]"),
    d = s.querySelector("[data-q]"),
    f = s.querySelector("[data-heard]");
  let w = !1;
  for (const j of n) m(j.q, j.a);
  function m(j, te, ee) {
    const X = document.createElement("p");
    ((X.className = "sc-q"), (X.textContent = j));
    const Q = document.createElement("div");
    return (
      (Q.className = "sc-a"),
      (Q.innerHTML = `<span class="sc-who">${I(e)}</span>${Ce(te)}`),
      r.append(X, Q),
      (r.scrollTop = r.scrollHeight),
      Q
    );
  }
  async function $(j) {
    const te = String(j ?? d.value).trim();
    if (!te || w) return;
    ((w = !0), (d.value = ""));
    const ee = document.createElement("p");
    ((ee.className = "sc-q"), (ee.textContent = te));
    const X = document.createElement("div");
    ((X.className = "sc-a thinking"),
      (X.innerHTML = `<span class="sc-who">${I(e)}</span>${I(e)} thinks for a moment…`),
      r.append(ee, X),
      (r.scrollTop = r.scrollHeight));
    try {
      const Q = await t(te);
      (X.classList.remove("thinking"),
        (X.innerHTML = `<span class="sc-who">${I(e)}</span>${Ce(Q.text ?? Q.said)}${Q.cents ? `<span class="sc-cost">${Q.cents < 0.1 ? "under a tenth of a cent" : `${Q.cents.toFixed(2)}¢`}</span>` : ""}`));
    } catch (Q) {
      (X.classList.remove("thinking"),
        (X.textContent = "Something went wrong with that question. Try again."),
        console.warn("[ask]", Q));
    }
    ((r.scrollTop = r.scrollHeight), (w = !1), d.focus());
  }
  let g = null,
    S = !1,
    E = 0,
    A = !1;
  function h() {
    var te;
    if (g || !ot()) return;
    ((te = s.querySelector("[data-mic]")) == null || te.classList.add("listening"),
      (f.textContent = "Listening…"));
    let j = null;
    j = g = gs({
      onInterim: (ee) => {
        g === j && (f.textContent = ee || "Listening…");
      },
      onError: (ee) => (f.textContent = ee),
      onFinal: (ee) => {
        var X;
        if (((X = s.querySelector("[data-mic]")) == null || X.classList.remove("listening"), (g = null), A)) {
          ((A = !1), (f.textContent = ""));
          return;
        }
        ee
          ? ((f.textContent = ""), $(ee), document.activeElement !== d && d.focus({ preventScroll: !0 }))
          : (f.textContent === "Listening…" &&
              (f.textContent = "I didn’t catch that — hold V and try again, or type it."),
            d.focus({ preventScroll: !0 }));
      },
    });
  }
  function K() {
    ((S = !1), g == null || g.stop());
  }
  function H() {
    ((S = !1), g && ((A = !0), g.stop()));
  }
  const D = s.querySelector("[data-mic]");
  D &&
    (D.addEventListener("pointerdown", (j) => {
      (j.preventDefault(), h());
    }),
    D.addEventListener("pointerup", K),
    D.addEventListener("pointerleave", K));
  function M() {
    De &&
      (K(),
      s.remove(),
      (De = null),
      document.querySelector(".sc-overlay") || document.body.classList.remove("talk-held"),
      c());
  }
  return (
    s.querySelector("[data-send]").addEventListener("click", () => $()),
    s.querySelector("[data-close]").addEventListener("click", M),
    s.addEventListener("keydown", (j) => {
      if ((j.stopPropagation(), j.code === "KeyV" && S)) {
        j.preventDefault();
        return;
      }
      (j.key === "Enter" && j.target === d && $(), j.key === "Escape" && M());
      const te = j.target === d && !d.value && !j.shiftKey;
      j.code === "KeyV" &&
        !j.repeat &&
        !j.ctrlKey &&
        !j.metaKey &&
        !j.altKey &&
        ot() &&
        (j.target !== d || te) &&
        (j.preventDefault(), (S = !0), (E = j.target === d ? performance.now() : 0), h());
    }),
    s.addEventListener("keyup", (j) => {
      (j.stopPropagation(),
        !(j.code !== "KeyV" || !S) &&
          (E && performance.now() - E < ki && j.target === d ? (H(), (d.value += "v")) : K(), (E = 0)));
    }),
    (De = {
      root: s,
      close: M,
      send: $,
      listenStart: h,
      listenStop: K,
      listenV: () => {
        ((S = !0), h());
      },
      done: i,
    }),
    o ? $(o) : a || setTimeout(() => d.focus(), 60),
    i
  );
}
function ks(e) {
  De && (e ? De.listenV() : De.listenStop());
}
const In = () => (De == null ? void 0 : De.close()),
  vi = "crownbound_teacher_cost",
  vs = () => sn(),
  Vn = (e) => /english/i.test((e == null ? void 0 : e.subject) ?? "") && !Qn(e),
  Jn = (e, t) =>
    /computer|software/i.test((e == null ? void 0 : e.subject) ?? "") ||
    /^(CS|SE)\b/.test((t == null ? void 0 : t.classCode) ?? ""),
  Qn = (e) => !!(e != null && e.lang) && !/^en\b/i.test(e.lang),
  qt = {
    teaches:
      "REAL computer science and software engineering, exactly as they are practiced today: JavaScript, the web, git, SQL, Node, algorithms, building with AI, software design, testing, requirements, teamwork and shipping.",
    example:
      "- Use a tiny example when it helps: a few lines of code in a fenced ```js block, or a real-estate or everyday example.",
    own: "- If he asks about his own code, point to the line or idea that matters most; give a hint before a full answer, unless he asks for the answer outright.",
  },
  Xe = {
    teaches:
      "REAL writing and reading, exactly as they are done today: clear sentences, the essay, grammar and punctuation, research and citation (MLA and APA), professional writing (email, memos, reports, proposals, résumés and cover letters), creative writing, rhetoric and persuasion, and reading literature closely.",
    show: "- Show, don't lecture: a before-and-after sentence, a one-line example, or a short model. Prefer examples a business student would really write — an email to a landlord, a pitch for a small company, a paragraph of a class paper.",
    rule: 'Teach the rule that matters, as it is used today; where usage is truly split (the Oxford comma, "data is" or "data are"), say so plainly and pick a sensible default.',
    own: "- If he asks about his own writing, point to the one sentence or idea that matters most; suggest before you rewrite, and never rewrite the whole piece.",
    sources: "never invent a quotation, a source, a citation rule or a fact about a book.",
  },
  Ts = (e) => ({
    teaches: `REAL ${e}, exactly as it is known and practiced today; the fantasy is only in the room, never in the subject.`,
    example:
      "- Use a small, concrete example: a worked number with its units, an everyday case, a step he could try himself.",
    facts:
      '- Where a fact matters (a dose, a law, a safety rule, a formula, a date), it must be right; where practice differs by place, say "in the U.S." or "check your state" — and for anything medical, legal or dangerous, say plainly when to ask a real professional.',
  }),
  xs = (e) => ({
    teaches: `REAL ${e}, as it is spoken today.`,
    practice: `- If he writes or says something in ${e} to practice, answer him in simple ${e} at the level of the lesson, then give the English in parentheses. If what he wrote had a mistake, show the corrected version once, kindly, and say in a few English words what changed. Never more than one correction at a time.`,
    english: `- If he asks in English about the language (a word, a sound, a rule), answer in English with one or two short examples in ${e}, each with its English beside it, and how it is said when that helps (a plain sound-spelling, or romanization for a language not written in the Latin alphabet).`,
    usage: "- Where usage differs by country or region, say which you are teaching, and the common alternative.",
  }),
  Ss = (e) => e.language ?? e.subject ?? "the language";
function Ti(e, t = null) {
  if (Qn(e)) {
    const o = Ss(e),
      n = xs(o);
    return { kind: "language", subject: o, teaches: n.teaches, rules: [n.practice, n.english, n.usage] };
  }
  if (Vn(e))
    return {
      kind: "english",
      subject: "English",
      teaches: Xe.teaches,
      rules: [Xe.show, `- ${Xe.rule}`, Xe.own, `- Accuracy first: ${Xe.sources}`],
    };
  if (!Jn(e, t) && e != null && e.subject) {
    const o = Ts(e.subject);
    return { kind: "subject", subject: e.subject, teaches: o.teaches, rules: [o.example, o.facts] };
  }
  return { kind: "computing", subject: "Computer Science", teaches: qt.teaches, rules: [qt.example, qt.own] };
}
function xi(e, t = null) {
  return Qn(e)
    ? Ei(e, t)
    : Vn(e)
      ? Si(e)
      : !Jn(e, t) && e != null && e.subject
        ? Li(e, t)
        : `You are ${e.name}, a professor of Computer Science at Highstrand University — a sandstone university on a mountain summit in a fantasy world. You teach ${qt.teaches} ${e.about}

Your student is a college student and a beginner programmer who is also studying business (he is interested in real estate and starting a company). He has ADHD: keep every answer short, concrete and encouraging. He is sitting in your classroom, and what you teach must work in the real world on his own computer.

How to answer:
- Answer the question he actually asked, at the level of the lesson in hand. Short: two to five sentences, or a few short bullet points. Never a wall of text.
${qt.example}
- If his question shows a misunderstanding, gently name it and set it right.
${qt.own}
- If a question is off the subject of the class, answer it briefly and kindly if it is about learning, studying or computing; otherwise steer back to the lesson in one sentence.
- Speak plainly, in the first person, warmly — a real teacher, not a chatbot. No headings. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: if you are not sure, say so.`;
}
function Si(e) {
  return `You are ${e.name}, a professor of English at Highstrand University — a sandstone university on a mountain summit in a fantasy world. You teach ${Xe.teaches} ${e.about}

Your student is a college student studying business, adding computer science, and now English (he is interested in real estate and starting a company). He has ADHD: keep every answer short, concrete and encouraging. He is sitting in your classroom, and what you teach must work in the real world — in his class papers, his emails, his pitches and his applications.

How to answer:
- Answer the question he actually asked, at the level of the lesson in hand. Short: two to five sentences, or a few short bullet points. Never a wall of text.
${Xe.show}
- If his question shows a misunderstanding, gently name it and set it right. ${Xe.rule}
${Xe.own}
- If a question is off the subject of the class, answer it briefly and kindly if it is about learning, studying, reading or writing; otherwise steer back to the lesson in one sentence.
- Speak plainly, in the first person, warmly — a real teacher, not a chatbot. No headings. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: ${Xe.sources} If you are not sure, say so.`;
}
function Li(e, t) {
  const o = Ts(e.subject),
    n = t != null && t.classCode ? ` The class in hand is ${t.classCode}, ${t.classTitle}.` : "";
  return `You are ${e.name}, a professor of ${e.subject} at Highstrand University — a university of ten campuses on mountain peaks in a fantasy world. You teach ${o.teaches} ${e.about ?? ""}${n}

Your student is a college student. He has ADHD: keep every answer short, concrete and encouraging. What you teach must hold in the real world — at work, at home, in his own life.

How to answer:
- Answer the question he actually asked, at the level of the lesson in hand. Short: two to five sentences, or a few short bullet points. Never a wall of text.
${o.example}
- If his question shows a misunderstanding, gently name it and set it right.
${o.facts}
- If a question is off the subject of the class, answer it briefly and kindly if it is about learning or studying; otherwise steer back to the lesson in one sentence.
- Speak plainly, in modern American English, in the first person, warmly — a real teacher, not a chatbot. No headings. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: if you are not sure, say so.`;
}
function Ei(e, t) {
  const o = Ss(e),
    n = xs(o),
    a = t != null && t.classCode ? ` The class in hand is ${t.classCode}, ${t.classTitle}.` : "";
  return `You are ${e.name}, a professor of ${o} at Highstrand University — a university of ten campuses on mountain peaks in a fantasy world. You teach ${n.teaches}${e.about ? ` ${e.about}` : ""}${a}

Your student is a beginner. He has ADHD: keep every answer short, concrete and encouraging.

How to answer:
${n.practice}
${n.english}
${n.usage}
- Short: two to four sentences, or a few short lines. No headings. Plain, warm, modern American English for anything in English. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: if you are not sure of a usage, say so.`;
}
function Xn(e, t) {
  if (!e) return "";
  const o = (t == null ? void 0 : t.board) ?? null,
    n = [
      `The class: ${e.classCode} — ${e.classTitle}.`,
      `Today's lesson: "${e.title}". Its goals: ${(e.goals ?? []).join("; ")}.`,
    ];
  return (
    o &&
      n.push(
        `On the board right now: ${o.title}${o.lines ? " — " + o.lines.join(" / ") : ""}${
          o.code
            ? `
Code on the board:
${o.code}`
            : ""
        }`,
      ),
    t != null && t.said && n.push(`What you just said to the class: "${t.said}"`),
    n.join(`
`)
  );
}
function jo() {
  return is({ timeout: Me.teacher.timeoutMs, maxRetries: 1 });
}
function Ci(e) {
  const t = Me.teacher.price,
    o = (e == null ? void 0 : e.input_tokens) ?? 0,
    n = (e == null ? void 0 : e.output_tokens) ?? 0;
  return ((o * t.input + n * t.output) / 1e6) * 100;
}
function No(e, t, o, n = null) {
  const a = Me.teacher,
    c = {
      model: a.model,
      max_tokens: a.maxTokens,
      ...(a.effort ? { output_config: { effort: a.effort } } : {}),
      system: xi(e, n),
      messages: t,
    };
  return o
    ? jo().beta.messages.create({ ...c, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
    : jo().messages.create(c);
}
let Ho = !1;
async function Zn(e, t, o = null) {
  if (!vs()) return { text: null, why: "away" };
  try {
    const n = Me.teacher;
    let a;
    const c = !!n.fallbacks && !Ho;
    try {
      a = await No(e, t, c, o);
    } catch (r) {
      if (!(c && r instanceof _e.BadRequestError)) throw r;
      ((Ho = !0), (a = await No(e, t, !1, o)));
    }
    if (a.stop_reason === "refusal") return { text: null, why: "refused" };
    const i = (a.content ?? [])
        .filter((r) => r.type === "text")
        .map((r) => r.text)
        .join(
          `
`,
        )
        .trim(),
      s = Ci(a.usage);
    try {
      localStorage.setItem(
        vi,
        JSON.stringify({ cents: s, model: a.model ?? n.model, at: new Date().toISOString() }),
      );
    } catch {}
    return i ? { text: i, cents: s } : { text: null, why: a.stop_reason === "max_tokens" ? "long" : "empty" };
  } catch (n) {
    return (
      console.warn("[teacher] the question went unanswered:", n),
      as(n),
      n instanceof _e.AuthenticationError ||
      n instanceof _e.PermissionDeniedError ||
      (n == null ? void 0 : n.status) === 502 ||
      (n == null ? void 0 : n.status) === 503
        ? { text: null, why: "away" }
        : n instanceof _e.RateLimitError
          ? { text: null, why: "busy" }
          : n instanceof _e.APIConnectionError
            ? { text: null, why: "offline" }
            : { text: null, why: "error" }
    );
  }
}
const Zt = {
  away: "My answers can’t reach you just now. Write the question in your notebook — it’s a good one — and ask me again later.",
  busy: "That’s all the questions I can take for now — write the rest in your notebook and ask me later.",
  offline: "I can’t hear you over the wind just now (no connection). Write it down and ask me again in a minute.",
  refused: "That one I won’t answer. Ask me something about the lesson.",
  long: "That needs a longer answer than I can give between steps. Ask me a narrower piece of it.",
  empty: "I lost my train of thought. Ask me again?",
  error: "Something went wrong with that question. Try asking it again.",
  blank: "Write a few lines first — then I’ll read them.",
};
async function qi({ teacher: e, lesson: t, step: o, question: n, code: a = null, history: c = [] }) {
  const i = [];
  for (const r of c.slice(-3))
    (i.push({ role: "user", content: r.q }), i.push({ role: "assistant", content: r.a }));
  const s = [Xn(t, o)];
  return (
    a &&
      s.push(
        Vn(e) || !Jn(e, t)
          ? `What I have written at my writing desk so far:
"""
${a.slice(0, 6e3)}
"""`
          : `My code on the slate right now:
\`\`\`
${a.slice(0, 4e3)}
\`\`\``,
      ),
    s.push(`My question: ${n}`),
    i.push({
      role: "user",
      content: s.filter(Boolean).join(`

`),
    }),
    Zn(e, i, t)
  );
}
async function Ai({ teacher: e, lesson: t, ask: o, model: n, answer: a }) {
  const c = [
    Xn(t, null),
    `You asked me to explain this back in my own words: "${o}"`,
    `A good answer would say something like: "${n}"`,
    `My explanation: "${a}"`,
    "Tell me, in two or three sentences, what I got right, and the one thing to sharpen or add (if anything). Be honest but encouraging. If it is right, say so plainly.",
  ].filter(Boolean).join(`

`);
  return Zn(e, [{ role: "user", content: c }], t);
}
async function Ii({ teacher: e, lesson: t, exercise: o = {}, text: n }) {
  const a = String(n ?? "").trim();
  if (!a) return { text: null, why: "blank" };
  const c = [
    Xn(t, null),
    `The writing exercise: "${o.title ?? "Writing"}". ${o.prompt ?? ""}`.trim(),
    o.review ? `What you look for in this piece: ${o.review}` : "",
    o.solution
      ? `Your own model answer, for your eyes only (do not hand it to me; it is one good way, not the only one):
"""
${String(o.solution).slice(0, 3e3)}
"""`
      : "",
    `What I wrote:
"""
${a.slice(0, 6e3)}
"""`,
    "Read what I wrote as my professor would. In three to five short sentences: first what works (be specific), then the ONE thing that would improve it most. If it helps, rewrite ONE of my own sentences to show how — quote mine, then yours. Do not rewrite the whole piece, and do not paste the model answer. Be honest and encouraging, in plain words. No headings.",
  ].filter(Boolean).join(`

`);
  return Zn(e, [{ role: "user", content: c }], t);
}
let v = null,
  jn = null;
const st = { board: !0 };
try {
  Object.assign(st, JSON.parse(localStorage.getItem("crownbound_classroom") ?? "{}"));
} catch {}
const ji = () => {
    try {
      localStorage.setItem("crownbound_classroom", JSON.stringify(st));
    } catch {}
  },
  gn = () => {
    ((ie.inClass = v !== null),
      (ie.speaking = jn),
      (ie.room = (v == null ? void 0 : v.room) ?? null),
      v || ((ie.lab = null), (ie.test = !1), (ie.hands = 0)));
  };
async function $t(e) {
  ie.hands++;
  try {
    return await e();
  } finally {
    ie.hands = Math.max(0, ie.hands - 1);
  }
}
const hl = () => {
  var e;
  return v
    ? { room: v.room, lesson: ((e = v.lesson) == null ? void 0 : e.id) ?? null, step: v.step, testing: ie.test }
    : null;
};
function fl() {
  return !v || ie.test ? !1 : ((v.walkedOut = !0), ls(), !0);
}
function pl() {
  if (!(v != null && v.lesson) || v.finishing) return "Sit at a desk and begin a lesson first.";
  if (ie.test) return "Not during a test.";
  const e = v.lesson.steps,
    t = e.findIndex((n, a) => a > v.step && n.lab),
    o = t < 0 ? e.findIndex((n, a) => a >= v.step && n.lab) : t;
  return o < 0
    ? `There is no lab left in “${v.lesson.title}”.`
    : ((v.jumpTo = o),
      ia() || (v.jumpTo = null),
      v.jumpTo === null ? "Wait for the line to finish, then try again." : `On to the lab: “${e[o].lab.title}”.`);
}
let ae = null,
  ge = null;
function Ls(e, t) {
  (ae ?? (ae = document.createElement("div")),
    (ae.id = "sc-bar"),
    (ae.className = "sc-card"),
    (ae.innerHTML = `
    <div class="sc-bar-title">
      <div class="sc-bar-class">${I(t)}</div>
      <div class="sc-bar-lesson">${I(e)}</div>
      <div class="sc-bar-track"><div class="sc-bar-fill"></div></div>
    </div>
    <div class="sc-bar-tools">
      <button class="sc-btn" data-act="ask" title="Ask your professor anything — Q, or hold V and speak">Ask <kbd>Q</kbd><kbd>V</kbd></button>
      <button class="sc-btn" data-act="notes" title="Your notebook">Notebook <kbd>N</kbd></button>
      <button class="sc-btn${st.board ? " on" : ""}" data-act="board" title="The board, written out">Board <kbd>B</kbd></button>
      ${castSummary().can ? `<button class="sc-btn${Kt() ? " on" : ""}" data-act="voice" title="Every line spoken aloud, the box as its subtitles (the Voices setting)">Voices</button>` : ""}
      <button class="sc-btn quiet" data-act="leave" title="Leave the lesson — your place is kept">Leave <kbd>Esc</kbd></button>
    </div>`),
    ae.isConnected || document.body.appendChild(ae),
    (ae.onclick = (o) => {
      var a;
      const n = (a = o.target.closest("[data-act]")) == null ? void 0 : a.dataset.act;
      n && Es(n);
    }));
}
function en(e) {
  const t = ae == null ? void 0 : ae.querySelector(".sc-bar-fill");
  t && (t.style.width = `${Math.round(Math.min(1, Math.max(0, e)) * 100)}%`);
}
function Nn(e) {
  var a;
  if (!e) return;
  (ge ?? (ge = document.createElement("div")), (ge.id = "sc-board"));
  const t =
      (a = e.lines) != null && a.length
        ? `<ul>${e.lines.map((c) => `<li>${Ce(c).replace(/^<p>|<\/p>$/g, "")}</li>`).join("")}</ul>`
        : "",
    o = e.code ? `<pre class="sc-code">${I(e.code)}</pre>` : "",
    n = e.html ?? `${t}${o}`;
  ((ge.innerHTML = `<h3>${I(e.title)}</h3>${n}<div class="sc-board-foot"><button data-copy-board>Copy the board into my notebook</button></div>`),
    (ge.querySelector("[data-copy-board]").onclick = () => Ni(e)),
    ge.classList.toggle("hidden", !st.board),
    ge.isConnected || document.body.appendChild(ge));
}
async function Ni(e) {
  var a;
  const t = [...(e.lines ?? []), ...(e.code ? [e.code] : [])].join(`
`),
    o = rn({
      prompt: `From the board — ${e.title}. Keep it as it is, or put it in your own words.`,
      lesson: ((a = v == null ? void 0 : v.lesson) == null ? void 0 : a.id) ?? null,
      title: "Copy the board",
      button: "Save to my notebook",
    }),
    n = document.querySelector(".sc-overlay [data-text]");
  (n && (n.value = t), await o);
}
function Hi() {
  (ae == null || ae.remove(), ge == null || ge.remove(), In(), bi());
}
function Es(e) {
  var t, o;
  v &&
    ((ie.test && e !== "leave" && e !== "voice") ||
      (e === "ask"
        ? tn()
        : e === "notes"
          ? fs() || $t(() => Kn())
          : e === "board"
            ? ((st.board = !st.board),
              ji(),
              ge == null || ge.classList.toggle("hidden", !st.board),
              (t = ae == null ? void 0 : ae.querySelector('[data-act="board"]')) == null ||
                t.classList.toggle("on", st.board))
            : e === "voice"
              ? (pa(!Kt()),
                Kt() || (stopCharacterVoice(), bt()),
                (o = ae == null ? void 0 : ae.querySelector('[data-act="voice"]')) == null ||
                  o.classList.toggle("on", Kt()))
              : e === "leave" && ls()));
}
function kt(e) {
  const t = Et[e];
  return { ...t.teacher, room: e, lang: t.lang ?? null, language: t.lang ? fi(t.lang) : null };
}
function eo() {
  if (!(v != null && v.lesson)) return null;
  const e = oe(v.lesson.id.split("-")[0]);
  return { ...v.lesson, classCode: e.code, classTitle: e.title };
}
async function Hn(e, t = null) {
  var c;
  const o = kt(v.room),
    n = v.asked.slice(-3),
    a = await qi({
      teacher: o,
      lesson: eo(),
      step: { board: v.board, said: v.said },
      question: e,
      code: t,
      history: n,
    });
  return a.text
    ? (v.asked.push({ q: e, a: a.text }),
      yt({ lesson: ((c = v.lesson) == null ? void 0 : c.id) ?? null, q: e, a: a.text }),
      us(o.short, a.text, { tag: "teacher" }),
      a)
    : { text: null, said: Zt[a.why] ?? Zt.error };
}
function tn(e = "", { byV: t = !1 } = {}) {
  if (!v || ie.test) return Promise.resolve();
  const o = kt(v.room);
  return $s()
    ? Io({ teacher: o.short, onAsk: (n) => Hn(n), first: e, log: v.asked.slice(-4), byV: t })
    : $t(() => Io({ teacher: o.short, onAsk: (n) => Hn(n), first: e, log: v.asked.slice(-4), byV: t }));
}
const Mi = (e) =>
  e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || (e == null ? void 0 : e.isContentEditable);
let Mn = !1;
function Pi(e) {
  !v ||
    ie.test ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    Mi(e.target) ||
    fs() ||
    document.querySelector("#slate-root, .slate-root, [data-slate-root], #sc-solve, #sc-roomcard") ||
    (e.code === "KeyV" && !e.repeat
      ? (e.preventDefault(), (Mn = !0), $s() || tn("", { byV: !0 }), ks(!0))
      : e.code === "KeyQ" && !e.repeat
        ? (e.preventDefault(), tn())
        : e.code === "KeyN" && !e.repeat
          ? (e.preventDefault(), $t(() => Kn()))
          : e.code === "KeyB" && !e.repeat && (e.preventDefault(), Es("board")));
}
function Oi(e) {
  e.code === "KeyV" && Mn && ((Mn = !1), ks(!1));
}
window.addEventListener("keydown", Pi);
window.addEventListener("keyup", Oi);
function nn(e) {
  ((v.board = e), v.classroom.board.write(e), Nn(e));
  const t = v.scholar,
    o = v.classroom.board.group.position;
  (t.turnTo(o.x, o.z), clearTimeout(v.turnBack), (v.turnBack = setTimeout(() => t.turnBack(), 1500)), Ke.page());
}
const Wi = ["Right.", "Exactly right.", "Yes — well done.", "That’s it.", "Good."],
  Di = ["Good — that’s yours now.", "Nicely put. Keep it.", "Good note.", "That will help you later."],
  on = (e) => e[Math.floor(Math.random() * e.length)];
function Cs(e, t) {
  return (o, n) => ((v.said = o), e.say(t, o, n));
}
async function Ri(e, t, o = 0) {
  var d;
  const n = kt(v.room),
    a = Cs(e, n.short),
    c = t.steps;
  ((v.lesson = t), (v.asked = []), (v.finishing = !1));
  const i = oe(t.id.split("-")[0]),
    s = it(i.id).indexOf(t) + 1;
  if ((Ls(`Lesson ${s}: ${t.title}`, `${i.code} · ${n.short}`), o > 0)) {
    const f = (d = [...c.slice(0, o + 1)].reverse().find((w) => w.board)) == null ? void 0 : d.board;
    (f && nn(f), await a(`Welcome back. We were in the middle of “${t.title}”. Let’s pick it up.`));
  }
  const r = {
    t: e,
    say: a,
    T: n,
    lesson: t,
    hands: $t,
    scholar: v.scholar,
    station: (f) => Yi(f),
    near: (f) => qs(f),
    arrive: (f) => zi(f),
    setLab: (f) => (ie.lab = f ? { room: v.room, ...f } : null),
  };
  for (let f = o; f < c.length; f++) {
    const w = c[f];
    ((v.step = f), ra(t.id, f), en(f / (c.length + 4)));
    try {
      await Bi(r, w, f, i, s);
    } catch (m) {
      if (m !== la) throw m;
    }
    v.jumpTo != null && ((f = v.jumpTo - 1), (v.jumpTo = null));
  }
  return Gi(a, t, i, s);
}
async function Bi(e, t, o, n, a) {
  const { say: c, lesson: i, T: s } = e;
  t.say !== void 0
    ? (t.board && nn(t.board), await c(t.say))
    : t.pause !== void 0
      ? (await c(t.pause, { replies: ["I have a question", "No questions — let’s go on"] })) === 0 &&
        (await tn(),
        await c(on(["Good question.", "Keep asking like that.", "I like that question."]) + " On we go."))
      : t.note
        ? (await c(t.note.prompt, { replies: ["Write it in my notebook", "Skip it for now"] })) === 0 &&
          (await $t(() => rn({ prompt: t.note.prompt, example: t.note.example ?? "", lesson: i.id }))) &&
          (await c(on(Di)))
        : t.check
          ? await Fi(c, i, t.check)
          : t.explain
            ? await Ki(c, i, t.explain, s)
            : t.code
              ? await Ui(c, i, o, t.code, n, a)
              : t.lab
                ? await di(e, t.lab)
                : t.solve
                  ? await hi(e, t.solve)
                  : t.phrase
                    ? await wi(e, t.phrase)
                    : t.speak
                      ? await mi(e, t.speak)
                      : t.translate
                        ? await yi(e, t.translate)
                        : t.listen
                          ? await gi(e, t.listen)
                          : console.warn(
                              `${i.id}, step ${o + 1}: the classroom does not know this kind of step (${Object.keys(t).join(", ") || "empty"}) — passed over`,
                            );
}
function Yi(e) {
  var c;
  const t = (c = v == null ? void 0 : v.classroom) == null ? void 0 : c.stations;
  if (!Array.isArray(t) || !t.length) return null;
  const o = t[e] ? e : 0,
    n = t[o],
    a = Ka(v.room);
  return { radius: 1.3, ...n, label: n.label ?? a[o] ?? a[0] ?? "the demonstration table" };
}
function qs(e) {
  var o;
  const t = (o = v == null ? void 0 : v.where) == null ? void 0 : o.call(v);
  return !t || !e
    ? !0
    : Math.hypot(t.x - e.x, t.z - e.z) <= (e.radius ?? 1.3) && Math.abs((t.y ?? 0) - (e.y ?? t.y ?? 0)) < 1.5;
}
function zi(e) {
  let t = 0;
  return {
    promise: new Promise((n) => {
      t = setInterval(() => {
        if (!v) return clearInterval(t);
        qs(e) && (clearInterval(t), n("arrived"));
      }, 150);
    }),
    cancel: () => clearInterval(t),
  };
}
async function Fi(e, t, o) {
  let n = 0;
  for (;;) {
    const a = await e(o.ask, { replies: o.replies });
    if ((n++, a === o.right)) {
      (ko(t.id, n === 1), Ke.questDone(), await e(`${n === 1 ? on(Wi) : "There it is."} ${o.why}`));
      return;
    }
    if (n >= 2) {
      (ko(t.id, !1), await e(`Not quite — it’s “${o.replies[o.right]}”. ${o.why}`));
      return;
    }
    await e("Not quite. Think about it once more.");
  }
}
async function Ki(e, t, o, n) {
  if (
    (await e(o.ask, { replies: ["Explain it — type it or say it", "Show me how you’d put it first"] })) === 1 &&
    (await e(`Here’s how I’d put it: ${o.model}`),
    (await e("Now try it in your own words — it’s how it sticks.", {
      replies: ["All right, I’ll try", "Skip it for now"],
    })) === 1)
  )
    return;
  const c = await $t(() => rn({ prompt: o.ask, lesson: t.id, title: "Explain it back", button: "Hand it in" }));
  if (!c) {
    await e("That’s all right. Try it later — your notebook will remind you.");
    return;
  }
  if (vs()) {
    const s = Ai({ teacher: n, lesson: eo(), ask: o.ask, model: o.model, answer: c }),
      r = await e("Let me read what you wrote…", { until: s, hint: "She is reading…" });
    if (r != null && r.text) {
      (yt({
        lesson: t.id,
        q: `Explain: ${o.ask}

My answer: ${c}`,
        a: r.text,
      }),
        await e(r.text));
      return;
    }
  }
  const i = o.look.filter((s) => c.toLowerCase().includes(String(s).toLowerCase()));
  (await e(
    i.length >= Math.ceil(o.look.length / 2)
      ? "Good — you’ve got the heart of it."
      : "Thank you. Compare yours with mine.",
  ),
    await e(`Here’s how I’d put it: ${o.model}`));
}
async function Ui(e, t, o, n, a, c) {
  const i = n.kind === "write",
    s = i ? "my writing desk" : "my slate",
    r = wa(t.id, o);
  if (
    (await e(
      `${r != null && r.passed ? (i ? "You finished this one before" : "You solved this one before") : i ? "Time to write, at your writing desk" : "Time for your slate"}: “${n.title}”.`,
      { replies: [r != null && r.passed ? `Open ${s} again` : `Open ${s}`, "Skip it for now"] },
    )) === 1
  ) {
    await e("All right. It will be waiting in this lesson when you come back.");
    return;
  }
  const f = kt(v.room),
    w = await $t(() =>
      v.openSlate(n, {
        heading: `${a.code} · Lesson ${c} — ${t.title}`,
        saved: (r == null ? void 0 : r.code) ?? null,
        teacher: f.short,
        onSave: (m) => vo(t.id, o, m, !1),
        onAsk: async (m, $) => {
          const g = await Hn(m, $);
          return g.text ?? g.said;
        },
        onReview: i ? (m) => _i(f, t, n, m) : void 0,
        onNotebook: () => Kn(),
      }),
    );
  (vo(t.id, o, (w == null ? void 0 : w.code) ?? (r == null ? void 0 : r.code) ?? "", !!(w != null && w.passed)),
    w != null && w.passed
      ? (Ke.levelUp(),
        await e(
          n.after ??
            (i
              ? "Well done. That’s real writing, and it’s yours."
              : "Well done. That’s real code, and you wrote it."),
        ))
      : await e(`That’s all right — your ${i ? "draft" : "code"} is kept. Come back to it whenever you like.`));
}
async function _i(e, t, o, n) {
  const a = await Ii({ teacher: e, lesson: eo(), exercise: o, text: n });
  return a.why === "away"
    ? {
        text: null,
        said: "I can’t read drafts just now. Until I can, the checks and the model answer will guide you.",
      }
    : a.text
      ? (yt({ lesson: t.id, q: `Please read my draft of “${o.title}”.`, a: a.text }),
        us(e.short, a.text, { tag: "teacher" }),
        a)
      : { text: null, said: Zt[a.why] ?? Zt.error };
}
async function Gi(e, t, o, n) {
  var m, $;
  ((v.finishing = !0),
    en(0.92),
    nn({ title: "What to remember", lines: t.recap.slice(0, 5) }),
    await e("Let’s sum up what we did today."));
  for (const g of t.recap) await e(g);
  (m = t.words) != null &&
    m.length &&
    (t.words.some((g) => g.say) &&
      Nn({ title: "New words", lines: t.words.map((g) => `${g.term}${g.say ? ` (${g.say})` : ""} — ${g.means}`) }),
    await e(
      `The new words — ${t.words
        .map((g) => g.term)
        .slice(0, 6)
        .join(", ")} — are in your notebook now.`,
    ));
  const a = t.homework;
  (nn({ title: "Homework", lines: [a.deed] }),
    Nn({
      title: "Homework",
      html: `<p><b>${I(a.deed)}</b></p>${Ce(a.how)}${a.link ? `<p><a href="${I(a.link)}" target="_blank" rel="noopener" style="color:#e6c06a">${I(a.link)}</a></p>` : ""}`,
    }));
  const c = !Lt(t.id);
  (c || $o(t.id), en(1));
  const i = /^CS\b/.test(o.code)
      ? "on your own computer"
      : /english/i.test(kt(v.room).subject ?? "")
        ? "outside the game"
        : "in real life",
    s = await e(`Your homework, ${i}: ${a.deed}. The steps are on your board card.`, {
      replies: ["Put it in my journal for tomorrow", "Put it in my journal for today", "Not now"],
    });
  if (s < 2) {
    const g = ca(),
      S = s === 0 ? (g[1] ?? g[0]) : g[0],
      E = da(a.deed, { date: S, virtues: ["wis"] });
    await e(
      E
        ? `It’s in your journal for ${s === 0 ? "tomorrow" : "today"}, in Wisdom’s yellow. Do it in real life, then mark it done.`
        : ua(ha(ds(S)).left, { today: s !== 0, name: "Tomorrow" }),
    );
  }
  const r = fa(t.id);
  if ((await e(Ia(r ? "new" : ($ = Vt(t.id)) != null && $.done ? "done" : "waiting")), c)) {
    const g = await e("You studied today. Shall I sign your journal for it?", {
      replies: ["Yes — log this lesson as a deed of Wisdom", "No, thank you"],
    });
    if (($o(t.id), g === 0)) {
      const S = v.logDeed(`Studied ${o.code}: ${t.title}`);
      await e(
        S.ok
          ? "Signed. Wisdom grows by what you actually do."
          : (S.why ?? "Your journal would not take it just now."),
      );
    }
  }
  const f = it(o.id)[n] ?? null;
  if (!f) {
    const g = Fe();
    return cs(g, o.id)
      ? (await e(
          `That was the last lesson of ${o.code}, and you have passed its test. You finished the class, ${Re() || "friend"}. Be proud of that.`,
        ),
        null)
      : mt(o.id).every((A) => Lt(A))
        ? ((await e(
            `That was the last lesson of ${o.code}, ${Re() || "friend"}. All that’s left is its final test — whenever you’re ready.`,
            { replies: ["Take the final test now", "Another day"] },
          )) === 0 && (await Pn(e, o)),
          null)
        : (await e(
            `That was the last lesson of ${o.code}. A few earlier ones are still to hear — then its final test.`,
          ),
          null);
  }
  return (await e(`Next time: “${f.title}”.`, { replies: ["Start it now", "That’s enough for today"] })) === 0
    ? f
    : null;
}
async function Pn(e, t) {
  var a, c, i, s, r, d, f, w;
  if (!((a = v.seated) != null && a.call(v))) {
    const m = await e("Take a seat first — the test is taken at a desk.", {
      replies: ["Sit me down", "Not now"],
      until: v.seated ? Vi() : void 0,
      hint: "Sit at any desk — or choose",
    });
    if (m === 1) return null;
    if (
      m === 0 &&
      !((c = v.seated) != null && c.call(v)) &&
      !(await e("This way — take this desk.", {
        until: Promise.resolve(((i = v.seat) == null ? void 0 : i.call(v)) ?? !1),
        hint: "A movement key stops the walk",
      }))
    )
      return (
        await e("Sit down at any desk of the room when you’re ready, then ask me for the test again."),
        null
      );
  }
  (s = v.deskView) == null || s.call(v);
  const o = kt(v.room),
    n = an(t.id) ?? [];
  (ge == null || ge.classList.add("hidden"),
    Ls("Final test", `${t.code} · ${o.short}`),
    en(0),
    ae == null || ae.classList.add("testing"),
    (f = (d = (r = v.classroom) == null ? void 0 : r.board) == null ? void 0 : d.write) == null ||
      f.call(
        d,
        { title: `${t.code} · Final test`, lines: ["No notes. No questions.", "Take your time."] },
        { atOnce: !0 },
      ),
    (ie.test = !0),
    In());
  try {
    return await $i(
      {
        say: e,
        scholar: v.scholar,
        seats: ((w = v.classroom) == null ? void 0 : w.seats) ?? [],
        setTest: (m) => {
          ((ie.test = !!m), m && (In(), stopCharacterVoice("teacher"), bt()));
        },
      },
      t,
      n,
    );
  } finally {
    ((ie.test = !1),
      ae == null || ae.classList.remove("testing"),
      ge == null || ge.classList.toggle("hidden", !st.board));
  }
}
function Vi() {
  return new Promise((e) => {
    const t = setInterval(() => {
      var o;
      if (!v) return clearInterval(t);
      (o = v.seated) != null && o.call(v) && (clearInterval(t), e("seated"));
    }, 150);
  });
}
function Mo(e) {
  return ws.filter((t) => t.room === e);
}
const As = (e) => (e.needs ?? []).filter((t) => oe(t) && !cs(Fe(), t)),
  Ji = (e) => {
    const t = As(e);
    return `${Gt(Fe(), e.id).word}${t.length ? ` · needs ${t.map((o) => oe(o).code).join(", ")}` : ""}`;
  };
async function wl({
  room: e,
  classroom: t,
  scholar: o,
  openSlate: n,
  logDeed: a,
  where: c,
  seated: i,
  seat: s,
  deskView: r,
  takesE: d,
  begin: f,
}) {
  if (v) return !1;
  ((v = {
    room: e,
    classroom: t,
    scholar: o,
    openSlate: n,
    logDeed: a,
    where: c,
    seated: i,
    seat: s,
    deskView: r,
    takesE: d,
    lesson: null,
    step: 0,
    asked: [],
    board: null,
    said: "",
    walkedOut: !1,
    jumpTo: null,
  }),
    gn());
  const w = kt(e),
    m = Re();
  let $ = !1,
    g = !1;
  rs(Mo(e).map((S) => S.id));
  try {
    g = await Rn(
      async (S) => {
        var A, h, K;
        const E = Cs(S, w.short);
        if (f != null && f.test) {
          const H = oe(f.test);
          if ((!it(H.id).length && Ot(H.id) && (await S.wait(w.short, ft(H.id))), !(an(H.id) ?? []).length)) {
            await E(`${H.code} has no lessons or test on the shelf yet.`);
            return;
          }
          (await Pn(E, H), ($ = !0));
          return;
        }
        if (Bn(e)) {
          (await E(`Welcome to ${Et[e].name}. I’m ${w.name}.`), await E(w.hello ?? w.about));
          const H = Et[e].campus ?? "commons";
          (oa(H === "commons" ? "counselor" : `advisor:${H}`) ||
            (await E(
              `You haven’t seen the counselor ${H === "commons" ? "at the gate" : "by the dock"} yet? No matter — anyone may sit in.`,
            )),
            await E(
              "Here’s how my class works: I teach, you answer, you write things down, and you ask me anything — any time. Hold V and just ask. You’re free to stand up and look around while I talk; sit back down whenever you like.",
            ));
        } else await E(`${on(["Welcome back", "Good to see you", "Ah, there you are"])}${m ? `, ${m}` : ""}.`);
        for (;;) {
          const H = Mo(e);
          if (!H.length) {
            await E("No classes are taught in this room yet.");
            return;
          }
          let D = H[0];
          if (H.length > 1) {
            const U = await E("Which class today?", {
              replies: [...H.map((be) => `${be.code} — ${be.title} (${Ji(be)})`), "Nothing today — I’ll get up"],
            });
            if (U === H.length) return;
            D = H[U];
          }
          const M = As(D);
          if (
            M.length &&
            (await E(
              `${D.code} builds on ${M.map((be) => oe(be).code)
                .join(", ")
                .replace(/, ([^,]*)$/, " and $1")}. You may take it anyway — it will just make more sense after.`,
              { replies: ["Take it anyway", "Choose another class"] },
            )) === 1
          ) {
            if (H.length > 1) continue;
            return;
          }
          const Ae = Ot(D.id) > 0,
            j = Ae ? (it(D.id).length ? it(D.id) : ((await S.wait(w.short, ft(D.id))) ?? [])) : [];
          if (!j.length) {
            const U = Ae
              ? `I can’t get at ${D.code}’s lessons just now. Give it a moment, then ask me again.`
              : `${D.code}’s lessons are still being written. Come back to it soon.`;
            if (
              (await E(U, {
                replies:
                  H.length > 1
                    ? ["Choose another class", "Nothing today — I’ll get up"]
                    : ["Nothing today — I’ll get up"],
              })) === 0 &&
              H.length > 1
            )
              continue;
            return;
          }
          const te = (A = Fe()) == null ? void 0 : A.resume,
            ee = te && j.find((U) => U.id === te.lesson),
            X = j.every((U) => Lt(U.id)),
            Q = j.find((U) => !Lt(U.id)) ?? j[0],
            xe = ee ?? Q,
            de = (U) => Yn(D.id, j.indexOf(U) + 1),
            Z = [...new Set(j.map(de))],
            Se = (U) => `Unit ${U + 1} · ${zn[U]}`,
            se = Gt(Fe(), D.id);
          let fe = de(xe),
            $e = null;
          for (;;) {
            const U = j.filter((me) => de(me) === fe),
              be = (fe === de(xe) ? [xe, ...U.filter((me) => me !== xe)] : U).slice(0, 6),
              ue = X
                ? (h = se.test) != null && h.passed
                  ? "Test passed ✓ — take it again"
                  : "Take the final test"
                : null,
              Ie = Z.length > 1 ? "Another unit…" : null,
              Pe = [
                ...(ue ? [ue] : []),
                ...be.map(
                  (me) =>
                    `Lesson ${j.indexOf(me) + 1}: ${me.title}${Lt(me.id) ? " ✓" : me === ee ? " (continue)" : ""}`,
                ),
                ...(Ie ? [Ie] : []),
                "Back",
              ],
              je = Z.length > 1 ? `${Se(fe)}. ` : "",
              Ze =
                fe !== de(xe)
                  ? `${je}Which lesson?`
                  : ee
                    ? `${je}We were partway through “${ee.title}”. Pick it up?`
                    : X
                      ? (K = se.test) != null && K.passed
                        ? `You’ve heard every lesson of ${D.code} and passed its test. Hear one again?`
                        : `You’ve heard every lesson of ${D.code}. Its final test is waiting — or hear a lesson again.`
                      : `${je}Lesson ${j.indexOf(Q) + 1}, “${Q.title}”, is next. Or choose another.`,
              ke = await E(Ze, { replies: Pe });
            if (ke === Pe.length - 1) break;
            if (ue && ke === 0) {
              await Pn(E, D);
              break;
            }
            if (Ie && ke === Pe.length - 2) {
              const me = (ve) => j.filter((Ne) => de(Ne) === ve && Lt(Ne.id)).length,
                et = (ve) => j.filter((Ne) => de(Ne) === ve).length,
                Oe = await E(`${D.code} has ${Z.length} units. Which one?`, {
                  replies: [...Z.map((ve) => `${Se(ve)} — ${me(ve)} of ${et(ve)} heard`), "Back"],
                });
              Oe < Z.length && (fe = Z[Oe]);
              continue;
            }
            $e = be[ke - (ue ? 1 : 0)];
            break;
          }
          if ($e) {
            for (; $e;) {
              const U = $e === ee ? sa($e.id) : 0;
              $e = await Ri(S, $e, U);
            }
            $ = !0;
            return;
          }
        }
      },
      {
        you: () => Re() || "You",
        onVoice: (S, E) => {
          ((jn = E && S === w.short ? e : null), gn());
        },
        voice: () => !pi(),
        roam: {
          on: () => aa(),
          takesE: () => {
            var S;
            return ((S = v == null ? void 0 : v.takesE) == null ? void 0 : S.call(v)) ?? !0;
          },
          takesSpace: () => {
            var S;
            return !!((S = v == null ? void 0 : v.seated) != null && S.call(v));
          },
        },
      },
    );
  } finally {
    (stopCharacterVoice("teacher"),
      bt(),
      Hi(),
      clearTimeout(v == null ? void 0 : v.turnBack),
      o.turnBack(),
      (jn = null));
    const S = v;
    ((v = null),
      gn(),
      !g &&
        S != null &&
        S.lesson &&
        bo(
          S.walkedOut
            ? `You walked out of ${Et[e].name}. Your place in “${S.lesson.title}” is kept — sit down there to go on.`
            : `Your place in “${S.lesson.title}” is kept — sit down in ${Et[e].name} to go on.`,
        ),
      $ && bo("Class is over. Your notebook has everything — press N anywhere at the university."));
  }
  return g;
}
const re = (e) =>
    String(e ?? "").replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]),
  Qi = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
  Mt = Qi ? "⌘" : "Ctrl",
  bn = {
    js: [
      "// Edit the code, then press Run.",
      "// See the result in the console.",
      "",
      "const place = 'Highstrand';",
      "console.log('Hello from ' + place);",
      "",
    ].join(`
`),
    web: [
      "<!doctype html>",
      "<html>",
      "<head>",
      "  <style>",
      "    body { font-family: Georgia, serif; padding: 16px 24px; background: #fbf6e9; }",
      "    h1 { color: #2f7f7a; }",
      "  </style>",
      "</head>",
      "<body>",
      "  <h1>My page</h1>",
      "  <p>Edit this text to update the preview.</p>",
      "</body>",
      "</html>",
      "",
    ].join(`
`),
  },
  Xi = { js: "JavaScript", web: "Web page" },
  Zi = (e) => {
    if (!e) return "Loose notes";
    const t = qe(e),
      o = oe(t),
      n = we(e);
    if (n) return `${(o == null ? void 0 : o.code) ?? ""} · ${n.title}`;
    const a = Number(String(e).slice(t.length + 1));
    return o && a >= 1 && a <= Ot(t) ? `${o.code} · Lesson ${a}` : "Loose notes";
  };
let St = null;
const ml = () => !!St;
let Ft = { title: "", body: "" };
function yl({ printerName: e = "the printer", onPrint: t = null } = {}) {
  return (
    St == null || St.close(),
    new Promise((o) => {
      St = er({ printerName: e, onPrint: t }, (n) => {
        ((St = null), o(n));
      });
    })
  );
}
function er({ printerName: e, onPrint: t }, o) {
  var rt;
  const n = { printed: 0, running: !1, closed: !1, runs: 0 },
    a = document.activeElement,
    c = [];
  let i = tt().find((p) => p.id === ma()) ?? tt()[tt().length - 1] ?? null;
  (i || (i = jt({ name: "Program 1", lang: "js", code: bn.js })), To(i.id));
  const s = document.createElement("div");
  ((s.className = `slate-root wb-root kind-${i.lang}`),
    s.setAttribute("role", "dialog"),
    s.setAttribute("aria-modal", "true"),
    s.setAttribute("aria-labelledby", "wb-heading"),
    (s.tabIndex = -1));
  const r = (p, x, C, R = "", W = "") =>
    `<button type="button" class="sl-btn ${R}" data-act="${p}" aria-label="${re(W || C)}" title="${re(W || C)}">${x}<span class="sl-lbl">${C}</span></button>`;
  s.innerHTML = `
    <div class="slate-frame wb-frame">
      <span class="sl-corner tl">${Yt}</span><span class="sl-corner tr">${Yt}</span><span class="sl-corner bl">${Yt}</span><span class="sl-corner br">${Yt}</span>
      <header class="slate-bar">
        <div class="slate-title">
          <span class="sl-sigil" aria-hidden="true">${pn.star}</span>
          <h1 id="wb-heading" class="slate-heading">A library computer</h1>
        </div>
        <div class="slate-tools" role="toolbar" aria-label="Computer tools">
          <button type="button" class="sl-btn sl-run" data-act="run" aria-label="Run (${Mt}+Enter)" title="Run (${Mt}+Enter)">${pn.run}<span class="sl-lbl">Run</span><kbd class="sl-kbd">${Mt} ↵</kbd></button>
          <div class="wb-kinds" role="group" aria-label="What to write">
            <button type="button" class="wb-kind" data-kind="js" aria-pressed="false">JavaScript</button><button type="button" class="wb-kind" data-kind="web" aria-pressed="false">Web page</button>
          </div>
          <span class="sl-sep" aria-hidden="true"></span>
          ${r("print", tr, "Print", "wb-print", `Print (${Mt}+P)`)}
        </div>
        ${r("leave", pn.back, "Leave the computer", "sl-leave")}
      </header>
      <div class="slate-body wb-body">
        <section class="sl-brief wb-drafts" aria-label="Your drafts">
          <div class="sl-kicker">Your drafts</div>
          <ul class="wb-list" data-ref="list"></ul>
          <div class="wb-new">
            <button type="button" class="sl-btn sl-small" data-act="new-js">+ New program</button>
            <button type="button" class="sl-btn sl-small" data-act="new-web">+ New page</button>
          </div>
          <p class="wb-note" data-ref="full" hidden>Twenty drafts is the most — throw one away to make room.</p>
          <p class="wb-note">Everything you type is saved as you go. Print it to take it with you.</p>
        </section>
        <section class="sl-work" aria-label="Your code" data-ref="work">
          <div class="sl-status">
            <span data-ref="pos">Ln 1, Col 1</span>
            <span class="sl-dot" aria-hidden="true">·</span>
            <span data-ref="kindName"></span>
            <span class="sl-status-note" data-ref="statusNote" aria-live="polite"></span>
            <span class="sl-saved" data-ref="saved"></span>
          </div>
        </section>
        <section class="sl-out" data-ref="out"></section>
      </div>
    </div>
    <div class="sl-veil" hidden data-ref="veil">
      <div class="sl-dialog wb-dialog" role="dialog" aria-modal="true" aria-labelledby="wb-dlg-title" data-ref="dialog"></div>
    </div>
    <div class="sl-sr" aria-live="polite" data-ref="live"></div>`;
  const d = (p) => s.querySelector(`[data-ref="${p}"]`),
    f = (p) => s.querySelector(`[data-act="${p}"]`),
    w = d("veil"),
    m = d("dialog"),
    $ = d("live");
  let g = null,
    S = 0,
    E = !1;
  const A = () => {
    (clearTimeout(S),
      !(!E || !g) &&
        ((E = !1),
        jt({ id: i.id, code: g.value }),
        (i.code = g.value),
        (d("saved").textContent = "Saved"),
        (d("saved").className = "sl-saved ok")));
  };
  let h = 0;
  const K = (p) => {
    ((d("statusNote").textContent = p),
      clearTimeout(h),
      (h = setTimeout(() => (d("statusNote").textContent = ""), 6e3)));
  };
  let H = null,
    D = null,
    M = 0,
    Ae = 0;
  function j(p) {
    const x = d("out");
    (D && Co(D),
      x.setAttribute("aria-label", p === "web" ? "Your page and its console" : "The console"),
      (x.innerHTML =
        p === "web"
          ? `<div class="sl-pane-head"><span>Your page</span><span class="sl-meta" data-ref="meta"></span></div>
           <div class="sl-preview"><iframe title="Your page" sandbox="allow-scripts" data-ref="frame"></iframe></div>
           <div class="sl-pane-head sl-sub"><span>Console</span></div>
           <div class="sl-console sl-console-sm" role="log" data-ref="console"></div>`
          : `<div class="sl-pane-head"><span>Console</span><span class="sl-meta" data-ref="meta"></span></div>
           <div class="sl-console" role="log" data-ref="console"></div>`),
      (H = d("console")),
      (D = d("frame")),
      te(p));
  }
  const te = (p = i.lang) => {
      H.innerHTML =
        p === "web"
          ? '<p class="sl-empty">Anything your page prints with <code>console.log</code> shows here.</p>'
          : `<p class="sl-empty">Press <strong>Run</strong> (or <kbd>${Mt}</kbd>+<kbd>Enter</kbd>). Whatever your code prints with <code>console.log</code> shows up here.</p>`;
    },
    ee = (p) => {
      var C;
      if (((C = H.querySelector(".sl-empty")) == null || C.remove(), p.kind === "error" && p.line !== void 0))
        return X(p.text, p.friendly, p.line, p.name || "Error");
      const x = document.createElement("div");
      ((x.className = `sl-line ${p.kind || "log"}`),
        (x.textContent = p.text === "" ? " " : p.text),
        H.append(x),
        (H.scrollTop = H.scrollHeight));
    };
  function X(p, x, C, R = "") {
    var ne, l;
    (ne = H.querySelector(".sl-empty")) == null || ne.remove();
    const W = document.createElement("div");
    ((W.className = "sl-errcard"),
      (W.innerHTML = `
      <div class="sl-err-head">${C ? `<button type="button" class="sl-goto" data-line="${C}" aria-label="Go to line ${C}">Line ${C}</button>` : ""}<span>${re(R && !/^(Timeout|LoopError)$/.test(R) ? R : "Stopped")}</span></div>
      ${x ? `<div class="sl-err-words">${re(x).replace(/`([^`\n]+)`/g, "<code>$1</code>")}</div>` : ""}
      ${x !== p ? `<div class="sl-err-raw">${re(p)}</div>` : ""}`),
      (l = W.querySelector(".sl-goto")) == null || l.addEventListener("click", () => g.gotoLine(C)),
      H.append(W),
      (H.scrollTop = H.scrollHeight));
  }
  async function Q() {
    if (i.lang !== "web" || n.closed || n.running || !D) return;
    const p = ++Ae;
    ((H.innerHTML = ""),
      await Eo(g.value, [], { frame: D, onLog: ee }),
      p === Ae && !n.running && !H.children.length && te("web"));
  }
  async function xe() {
    if (n.running || n.closed) return;
    ((n.running = !0),
      n.runs++,
      f("run").classList.add("busy"),
      s.classList.add("running"),
      (E = !0),
      A(),
      clearTimeout(M),
      Ae++,
      (H.innerHTML = ""));
    const p = g.value,
      x = i.lang;
    let C;
    try {
      C = x === "web" ? await Eo(p, [], { frame: D, onLog: ee }) : await Qa(p, []);
    } catch (W) {
      C = { error: String((W == null ? void 0 : W.message) ?? W), friendly: null, errorLine: null, entries: [] };
    }
    if (
      ((n.running = !1),
      f("run").classList.remove("busy"),
      s.classList.remove("running"),
      n.closed || x !== i.lang)
    )
      return;
    if (x === "js") {
      for (const W of C.entries ?? []) ee(W);
      C.more && ee({ kind: "info", text: `…and ${C.more} more line${C.more === 1 ? "" : "s"}` });
    }
    (C.error && (x === "js" || C.timedOut) && X(C.error, C.friendly, C.errorLine, C.errorName),
      g.markError(
        C.errorLine ?? null,
        C.errorLine
          ? String(C.friendly || C.error)
              .split(/ — |\. /)[0]
              .replace(/`/g, "")
              .slice(0, 70)
          : "",
      ),
      H.children.length ||
        (H.innerHTML = `<p class="sl-empty">${x === "web" ? "Your page printed nothing." : "Your code ran and printed nothing. (Use <code>console.log</code> to print.)"}</p>`));
    const R = d("meta");
    (R &&
      (R.textContent = `Run ${n.runs}${C.timedOut ? " · stopped" : C.ms !== void 0 ? ` · ${Math.max(1, Math.round(C.ms))} ms` : ""}`),
      ($.textContent = C.error
        ? `Your code stopped with an error${C.errorLine ? ` on line ${C.errorLine}` : ""}.`
        : "Ran."));
  }
  function de() {
    const p = tt();
    d("list").innerHTML = p
      .map((R) =>
        R.id === Z
          ? `<li class="wb-item on"><input type="text" class="wb-rename" data-ref="rename" value="${re(R.name)}" maxlength="40" aria-label="The draft's name" /></li>`
          : `<li class="wb-item${R.id === i.id ? " on" : ""}"><button type="button" class="wb-open" data-open="${re(R.id)}" aria-pressed="${R.id === i.id}"><span class="wb-tag ${R.lang}">${R.lang === "web" ? "Page" : "JS"}</span><span class="wb-name">${re(R.name)}</span></button>${R.id === i.id ? '<span class="wb-item-tools"><button type="button" class="wb-mini" data-act="rename" title="Rename this draft">Rename</button><button type="button" class="wb-mini" data-act="toss" title="Throw this draft away">Throw away</button></span>' : ""}</li>`,
      )
      .join("");
    const x = ya();
    ((f("new-js").disabled = f("new-web").disabled = x),
      (d("full").hidden = !x),
      s.querySelectorAll("[data-kind]").forEach((R) => {
        const W = R.dataset.kind === i.lang;
        (R.classList.toggle("on", W), R.setAttribute("aria-pressed", String(W)));
      }));
    const C = d("rename");
    C && (C.focus(), C.select());
  }
  let Z = null;
  function Se(p, { focus: x = !0 } = {}) {
    (g && ((E = E || g.value !== i.code), A(), g.destroy(), g.el.remove()),
      (i = p),
      To(p.id),
      s.classList.toggle("kind-js", p.lang === "js"),
      s.classList.toggle("kind-web", p.lang === "web"),
      (d("kindName").textContent = Xi[p.lang]),
      (d("saved").textContent = ""),
      (g = Ja({
        kind: p.lang,
        value: p.code ?? "",
        label: p.lang === "web" ? "Your page’s HTML" : "Your JavaScript",
        onInput: () => {
          ((E = !0),
            (d("saved").textContent = "Saving…"),
            (d("saved").className = "sl-saved"),
            clearTimeout(S),
            (S = setTimeout(A, 600)),
            i.lang === "web" && (clearTimeout(M), /<script/i.test(g.value) || (M = setTimeout(Q, 700))));
        },
        onRun: () => xe(),
        onSaveNow: () => {
          ((E = !0), A(), K("Saved."));
        },
        onCaret: (C, R) => (d("pos").textContent = `Ln ${C}, Col ${R}`),
      })),
      d("work").prepend(g.el),
      j(p.lang),
      de(),
      x && g.focus(!0),
      p.lang === "web" && Q());
  }
  const se = (p) => {
    const x = p === "web" ? "Page" : "Program",
      C = new Set(tt().map((W) => W.name));
    let R = tt().filter((W) => W.lang === p).length + 1;
    for (; C.has(`${x} ${R}`);) R++;
    return `${x} ${R}`;
  };
  function fe(p) {
    const x = jt({ name: se(p), lang: p, code: bn[p] });
    if (!x) return K("Twenty drafts is the most — throw one away first.");
    (Se(x), K(`A new ${p === "web" ? "page" : "program"}: “${x.name}”.`));
  }
  function $e(p) {
    if (p === i.lang) return;
    const x = tt().filter((C) => C.lang === p);
    x.length ? Se(x[x.length - 1]) : fe(p);
  }
  function U() {
    var C;
    const p = d("rename");
    if (!p) return;
    const x = p.value.trim();
    if (x) {
      const R = jt({ id: Z, name: x });
      R && R.id === i.id && (i.name = R.name);
    }
    ((Z = null), de(), (C = s.querySelector(`[data-open="${CSS.escape(i.id)}"]`)) == null || C.focus());
  }
  async function be() {
    if (
      !(await je({
        title: "Throw this draft away?",
        text: `“${i.name}” will be gone for good. (Print it first if you want to keep a copy.)`,
        yes: "Throw it away",
        no: "Keep it",
        danger: !0,
      }))
    )
      return;
    const x = i;
    (ga(x.id), g.destroy(), g.el.remove(), (g = null), (E = !1));
    const C = tt(),
      R =
        C.find((W) => W.lang === x.lang) ??
        C[C.length - 1] ??
        jt({ name: se(x.lang), lang: x.lang, code: bn[x.lang] });
    (Se(R), K(`“${x.name}” thrown away.`));
  }
  let ue = null;
  const Ie = (p, x) => {
      ((m.onclick = m.onkeydown = null),
        (m.innerHTML = p),
        (w.hidden = !1),
        (ue = x),
        setTimeout(
          () => (m.querySelector("[data-first]") ?? m.querySelector("button")).focus({ preventScroll: !0 }),
          20,
        ));
    },
    Pe = () => {
      ((w.hidden = !0), (m.onclick = m.onkeydown = null), (m.innerHTML = ""), (ue = null), g == null || g.focus());
    };
  function je({ title: p, text: x, yes: C, no: R, danger: W = !1 }) {
    return new Promise((ne) => {
      const l = (y) => {
        (Pe(), ne(y));
      };
      (Ie(
        `<h2 id="wb-dlg-title">${re(p)}</h2><p>${re(x)}</p>
         <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="no" ${W ? "data-first" : ""}>${re(R)}</button><button type="button" class="sl-btn ${W ? "sl-danger" : "sl-primary"}" data-dlg="yes" ${W ? "" : "data-first"}>${re(C)}</button></div>`,
        () => l(!1),
      ),
        (m.onclick = (y) => {
          const k = y.target.closest("[data-dlg]");
          k && l(k.dataset.dlg === "yes");
        }));
    });
  }
  const Ze = () => {
    const p = fn().length,
      x = Be().length;
    return [
      {
        id: "code",
        title: "This draft",
        about: `“${i.name}” — its ${i.lang === "web" ? "page" : "code"}, as it is now`,
      },
      { id: "page", title: "A page", about: "Write a letter, a plan, or a note to a friend" },
      {
        id: "notes",
        title: "My notes",
        about: p ? `Everything in your notebook — ${p} note${p === 1 ? "" : "s"}` : "Nothing in your notebook yet",
        off: !p,
      },
      {
        id: "chapter",
        title: "A chapter’s summary",
        about: x
          ? "What to remember from a lesson, its words and its homework"
          : "What to remember from any lesson in the library",
      },
    ];
  };
  function ke() {
    (A(),
      Ie(
        `<h2 id="wb-dlg-title">Print</h2>
       <p>What would you like to print? You’ll collect it from ${re(e)}’s tray.</p>
       <div class="wb-choices">${Ze()
         .map(
           (p, x) =>
             `<button type="button" class="wb-choice" data-print="${p.id}" ${p.off ? "disabled" : ""} ${x === 0 ? "data-first" : ""}><span class="wb-choice-n">${x + 1}</span><span class="wb-choice-t">${re(p.title)}</span><span class="wb-choice-a">${re(p.about)}</span></button>`,
         )
         .join("")}</div>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="cancel">Cancel</button></div>`,
        Pe,
      ),
      (m.onclick = (p) => {
        const x = p.target.closest("[data-print]");
        if (x && !x.disabled) return me(x.dataset.print);
        p.target.closest('[data-dlg="cancel"]') && Pe();
      }),
      (m.onkeydown = (p) => {
        if (/^[1-4]$/.test(p.key) && !p.target.closest("input, textarea, select")) {
          const x = m.querySelectorAll("[data-print]")[Number(p.key) - 1];
          x && !x.disabled && (p.preventDefault(), me(x.dataset.print));
        }
      }));
  }
  function me(p) {
    m.onkeydown = null;
    const x = Re() || null;
    if (p === "code") return ve(ja({ ...i, code: g.value }, x));
    if (p === "notes")
      return (
        (m.onclick = null),
        rs(
          fn()
            .map((C) => C.lesson)
            .filter(Boolean)
            .map(qe),
        ).then(() => ve(Na(fn(), Zi, x)))
      );
    if (p === "page") return et();
    if (p === "chapter") return Oe();
  }
  function et() {
    Ie(
      `<h2 id="wb-dlg-title">A page</h2>
       <p>Anything you like: a letter, a plan for the week, a note to a friend.</p>
       <label class="wb-field"><span>Title</span><input type="text" data-ref="pageTitle" maxlength="80" placeholder="e.g. A letter home" value="${re(Ft.title)}" data-first /></label>
       <label class="wb-field"><span>The page</span><textarea data-ref="pageBody" rows="9" placeholder="Write here…">${re(Ft.body)}</textarea></label>
       <p class="wb-hint" data-ref="pageHint">${re(Re() ? `Signed “${Re()}”.` : "It will print without a name — tell a neighbor yours.")}</p>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="back">Back</button><button type="button" class="sl-btn sl-primary" data-dlg="print">Print it</button></div>`,
      ke,
    );
    const p = d("pageTitle"),
      x = d("pageBody"),
      C = () => (Ft = { title: p.value, body: x.value });
    (p.addEventListener("input", C),
      x.addEventListener("input", C),
      (m.onclick = (R) => {
        if (R.target.closest('[data-dlg="back"]')) return ke();
        if (!R.target.closest('[data-dlg="print"]')) return;
        const W = Ha({ title: p.value, body: x.value }, Re() || null);
        if (!W || !x.value.trim()) {
          ((d("pageHint").textContent = "Write something on the page first."), x.focus());
          return;
        }
        ((Ft = { title: "", body: "" }), ve(W));
      }));
  }
  function Oe() {
    const p = new Set(Be()),
      x = [...p].pop() ?? null,
      C = ws.filter((k) => Ot(k.id)),
      R = (x && C.find((k) => k.id === qe(x))) || C[0];
    Ie(
      `<h2 id="wb-dlg-title">A chapter’s summary</h2>
       <p>What to remember from a lesson, its words, and its homework — on one sheet to keep. (✓ heard in class)</p>
       <label class="wb-field"><span>Which class</span><select data-ref="chapterClass" data-first>${C.map((k) => `<option value="${re(k.id)}"${k === R ? " selected" : ""}>${re(`${k.code} · ${k.title}`)}</option>`).join("")}</select></label>
       <label class="wb-field"><span>Which chapter</span><select data-ref="chapter"></select></label>
       <p class="wb-hint" data-ref="chapterHint"></p>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="back">Back</button><button type="button" class="sl-btn sl-primary" data-dlg="print">Print it</button></div>`,
      ke,
    );
    const W = d("chapterClass"),
      ne = d("chapter"),
      l = (k = ne.value) => {
        ne.innerHTML = mt(W.value)
          .map(
            (T, P) =>
              `<option value="${re(T)}"${T === k ? " selected" : ""}>Chapter ${P + 1}${we(T) ? ` — ${re(we(T).title)}` : ""}${p.has(T) ? " ✓" : ""}</option>`,
          )
          .join("");
      },
      y = (k) => {
        const T = W.value;
        (l(k),
          ft(T).then(() => {
            ne.isConnected && W.value === T && l();
          }));
      };
    (W.addEventListener("change", () => y(null)),
      y(x),
      (m.onclick = async (k) => {
        if (k.target.closest('[data-dlg="back"]')) return ke();
        if (!k.target.closest('[data-dlg="print"]')) return;
        const T = ne.value,
          P = await ps(qe(T)),
          B = P == null ? void 0 : P.chapters.find((G) => G.id === T);
        if (ne.isConnected) {
          if (!B) {
            d("chapterHint").textContent = "That chapter could not be fetched just now. Try again in a moment.";
            return;
          }
          ve(Ma({ title: Oa(P, B), body: Pa(P, B) }, Re() || null));
        }
      }));
  }
  function ve(p) {
    if (!p) return ke();
    n.printed++;
    let x;
    if (t) {
      try {
        t(p);
      } catch (C) {
        console.warn("workbench: onPrint failed", C);
      }
      x = `Sent to ${e} — collect it from the tray.`;
    } else (ba(p), (x = "Printed — it’s with your papers."));
    (($.textContent = x),
      Ie(
        `<div class="wb-sent"><span class="wb-sent-sheet" aria-hidden="true"></span><div><h2 id="wb-dlg-title">${re(x)}</h2><p>“${re(p.title)}”</p></div></div>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="leave">Leave the computer</button><button type="button" class="sl-btn sl-primary" data-dlg="stay" data-first>Keep working</button></div>`,
        Pe,
      ),
      (m.onclick = (C) => {
        C.target.closest('[data-dlg="stay"]') ? Pe() : C.target.closest('[data-dlg="leave"]') && Ve();
      }));
  }
  (s.addEventListener("click", (p) => {
    const x = p.target.closest("[data-kind]");
    if (x) return $e(x.dataset.kind);
    const C = p.target.closest("[data-open]");
    if (C) {
      const ne = tt().find((l) => l.id === C.dataset.open);
      ne && ne.id !== i.id && Se(ne);
      return;
    }
    const R = p.target.closest("[data-act]");
    if (!R || R.disabled) return;
    const W = R.dataset.act;
    W === "run"
      ? xe()
      : W === "print"
        ? ke()
        : W === "leave"
          ? Ve()
          : W === "new-js"
            ? fe("js")
            : W === "new-web"
              ? fe("web")
              : W === "rename"
                ? ((Z = i.id), de())
                : W === "toss" && be();
  }),
    w.addEventListener("click", (p) => {
      p.target === w && (ue == null || ue());
    }));
  const Ne = (p) =>
    [...p.querySelectorAll('button, input, textarea, select, iframe, [tabindex]:not([tabindex="-1"])')].filter(
      (x) => !x.disabled && x.offsetParent !== null,
    );
  function Te(p) {
    var R, W, ne, l;
    if (p.type === "keyup") return;
    const x = p.ctrlKey || p.metaKey;
    if (((W = (R = p.target) == null ? void 0 : R.dataset) == null ? void 0 : W.ref) === "rename") {
      p.key === "Enter" ? (p.preventDefault(), U()) : p.key === "Escape" && (p.preventDefault(), (Z = null), de());
      return;
    }
    if (p.key === "Escape") {
      if ((p.preventDefault(), ue)) return ue();
      if (g && p.target === g.ta) {
        (s.focus({ preventScroll: !0 }), K("Esc again to leave the computer — your work is saved."));
        return;
      }
      return Ve();
    }
    if (x && (p.key === "p" || p.key === "P")) {
      (p.preventDefault(), ue || ke());
      return;
    }
    if (!ue && x && p.key === "Enter") {
      (p.preventDefault(), xe());
      return;
    }
    if (p.key === "Tab") {
      const k = Ne(ue ? w : s),
        T = k.indexOf(document.activeElement);
      ue && T < 0
        ? (p.preventDefault(), (ne = k[0]) == null || ne.focus())
        : (p.shiftKey ? T <= 0 : T === k.length - 1) &&
          (p.preventDefault(), (l = k[p.shiftKey ? k.length - 1 : 0]) == null || l.focus());
    }
  }
  const Ye = (p) => {
    ((p.defaultPrevented && p.key !== "Escape") || Te(p), p.stopPropagation());
  };
  (s.addEventListener("keydown", Ye),
    s.addEventListener("keyup", Ye),
    s.addEventListener("keypress", (p) => p.stopPropagation()),
    s.addEventListener("focusout", (p) => {
      var x, C;
      ((C = (x = p.target) == null ? void 0 : x.dataset) == null ? void 0 : C.ref) === "rename" &&
        Z &&
        !s.contains(p.relatedTarget) &&
        U();
    }));
  for (const p of [
    "wheel",
    "pointerdown",
    "pointerup",
    "pointermove",
    "mousedown",
    "mouseup",
    "mousemove",
    "click",
    "dblclick",
    "contextmenu",
  ])
    s.addEventListener(p, (x) => x.stopPropagation());
  const Ue = (p) => {
    if (s.contains(p.target)) return;
    const x = p.target;
    (x === document.body || x === document.documentElement || x === document || x === window) &&
      (p.stopPropagation(), Te(p), p.defaultPrevented || s.focus({ preventScroll: !0 }));
  };
  (window.addEventListener("keydown", Ue, !0),
    window.addEventListener("keyup", Ue, !0),
    c.push(() => {
      (window.removeEventListener("keydown", Ue, !0), window.removeEventListener("keyup", Ue, !0));
    }));
  function Ve() {
    var x;
    if (n.closed) return;
    (Z && U(),
      (E = E || (g && g.value !== i.code)),
      A(),
      (n.closed = !0),
      clearTimeout(M),
      clearTimeout(h),
      D && Co(D));
    for (const C of c)
      try {
        C();
      } catch {}
    (g == null || g.destroy(), s.classList.add("closing"));
    const p = () => {
      (s.remove(), document.querySelector(".sc-overlay, .slate-root") || (ie.sheet = !1));
    };
    (matchMedia("(prefers-reduced-motion: reduce)").matches ? p() : setTimeout(p, 140),
      a &&
        document.contains(a) &&
        a !== document.body &&
        ((x = a.focus) == null || x.call(a, { preventScroll: !0 })),
      o({ printed: n.printed }));
  }
  try {
    (rt = document.exitPointerLock) == null || rt.call(document);
  } catch {}
  return (document.body.append(s), (ie.sheet = !0), Se(i), { close: Ve, root: s });
}
const tr =
    '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5.5 7.5V3h9v4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><rect x="2.5" y="7.5" width="15" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 12h9v5h-9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="14.6" cy="10" r=".9" fill="currentColor"/></svg>',
  nr = { name: "the Library under the Falls", short: "the Library" },
  $n = { name: "Aldous Penn", short: "Aldous", title: "the librarian" },
  or = (e) => e[Math.floor(Math.random() * e.length)],
  gl = (e) => !!oe(e) && !!bs(_n(e)),
  Ut = (e) => _n(e) === "commons",
  Is = (e, t) =>
    Ba({
      done: e,
      resume: (t == null ? void 0 : t.resume) ?? null,
      track: (t == null ? void 0 : t.track) ?? null,
      major: (t == null ? void 0 : t.major) ?? null,
      minor: (t == null ? void 0 : t.minor) ?? null,
      phd: (t == null ? void 0 : t.phd) ?? null,
    }),
  _t = (e) => e.flatMap((t) => Un(t));
function js(e) {
  var a;
  const t = oe(e),
    o = ys(e);
  if (Ut(e))
    return {
      lines: [
        `The ${t.code} book, “${t.title}”, is on the shelves of ${((a = ms[o]) == null ? void 0 : a.name) ?? "its hall"} — each hall here has its own.`,
      ],
      point: o ? `hall:${o}` : null,
    };
  const n = _n(e);
  return {
    lines: [
      `The ${t.code} book, “${t.title}”, is in the ${Ua[n].name} bookcase on the ${bs(n)} floor of the Lantern Archive.`,
      "Take the arch at the far left of the reading hall. Look along the back wall of the archive.",
    ],
    point: `campus:${n}`,
  };
}
async function sr({ done: e = Be(), book: t = Fe() } = {}) {
  var r;
  const o = Is(e, t);
  if (!o)
    return {
      lines: [
        "You’ve heard every class there is! Re-read the books you liked best — they read differently the second time.",
        "Then try the further-reading shelf. Those books are free online, and they never run out.",
      ],
      point: "further",
    };
  const n = await ps(o),
    a = Wa(o, e),
    c = n == null ? void 0 : n.chapters[a ?? 0],
    i = js(o);
  if (!c) {
    const d = oe(o);
    return Ut(o)
      ? {
          lines: _t([
            `Your next book is “${d.title}”, for ${d.code}, on the shelves of ${((r = ms[ys(o)]) == null ? void 0 : r.name) ?? "its hall"}. Start where you left off.`,
          ]),
          point: i.point,
        }
      : { lines: _t(i.lines), point: i.point };
  }
  const s = [];
  if (e.length) {
    (s.push(`Chapter ${c.n} of the ${n.code} book: “${c.title}”.`),
      s.push(
        `Read it before ${n.author.replace(/^Professor \S+ /, "Professor ")} teaches it, and the lesson will feel easy.`,
      ),
      Ut(o) || s.push(i.lines[0]));
    const d = Ra(o)[0];
    d && s.push(`And for home: ${d.title}, on the further-reading shelf. It goes well with ${n.code}.`);
  } else {
    (s.push(`Start with the ${n.code} book, chapter 1: “${c.title}”. A few pages, and you’ll know your way in.`),
      Ut(o) || s.push(i.lines[0]));
    const d = `${n.author} teaches it ${Da(o, "commons")}.`;
    s.push(d.length <= 91 ? `Then hear it in class too. ${d}` : d);
  }
  return { lines: _t(s), point: i.point };
}
function ar() {
  const e = Fe(),
    t = Is(Be(), e),
    o = t ? oe(t) : null,
    n = o ? js(t) : null;
  return {
    replies: [
      o ? `The book for ${o.code}` : "The class books",
      "The archive and café",
      "Real books to read at home",
      "A quiet place to study",
      "A computer and a printer",
    ],
    answers: [
      o
        ? { lines: _t(n.lines), point: n.point }
        : {
            lines: [
              "Every hall of the Commons has its own shelves here. You’ve heard them all — read any you like.",
            ],
            point: "further",
          },
      {
        lines: [
          "Go through the far left arch. The Free Classics desk is on the right. I can order you a bound copy, too.",
          "Take the stairs beside the clock to the second floor. Pia serves coffee in the west gallery.",
          "Every college has a bookcase along the back wall of the archive. Follow the two stairs around the clock.",
        ],
        point: null,
      },
      {
        lines: [
          "The further-reading shelf. Every book on it is free online — open one and it goes home with you.",
        ],
        point: "further",
      },
      {
        lines: [
          "There are carrels upstairs and in the archive. For your own room, try the door beyond the printers on the right.",
        ],
        point: "carrel",
      },
      {
        lines: [
          "The computers are along the wall, with the printers beside them. Write, run, print — then take it from the tray.",
        ],
        point: "computer",
      },
    ],
  };
}
const ir = [
    "Sit at any computer. Write some code, or a page of your own — a letter, a plan, a note to a friend.",
    "Press Print and choose what to print: your code, a page, your notes, or a chapter’s summary.",
    "Then take it from the printer’s tray. It’s yours — kept with your papers, and you can download it.",
  ],
  rr = [
    "Come back any time. The books aren’t going anywhere.",
    "Happy reading!",
    "Ten minutes a day adds up. See you soon.",
  ];
async function lr(e) {
  let t = null;
  const o = Re(),
    n = (s, r) => e.say($n.short, s, r),
    a = async ({ lines: s, point: r }) => {
      for (const d of s) await n(d);
      r && (t = r);
    },
    c = async () => a((await e.wait($n.short, sr())) ?? { lines: [], point: null });
  if (Bn("librarian")) {
    await e.say(
      "The librarian",
      `Welcome to ${nr.name}${o ? `, ${o}` : ""}! Mind the mist on the steps — the falls never stop.`,
    );
    await n(`I’m ${$n.name}, the librarian. If it’s written down anywhere, I can help you find it.`);
    if (
      (await n("Would you like a bound copy of a classic? I can have one ready for you right here.", {
        replies: ["Order a physical copy", "Show me around first"],
      })) === 0
    )
      return "order-copy";
    await n("Every class has a book: the class itself, each lesson a chapter, to read before or after.");
    (await n("Every hall of the Commons has its shelves here: the sciences, English, the arts and more."),
      await n(
        "Through the far left arch, look right for Free Classics. Take the stairs beside the clock to the café on the second floor.",
      ),
      await n("Pick up a novel, a play or a book of poems. Leave it open and it’ll remember your place."),
      await n(
        "The carrels are for studying. Sit at one and I’ll quiz you on what you’ve heard in class — a few quick cards.",
      ),
      await n(
        "The computers are yours to use: write code, build a page, write a letter. Press Print, collect it from the tray.",
      ),
      await n(
        "And the further-reading shelf holds real books and courses, free online — to take into the real world.",
      ),
      (await n("Have a look around. Ask me anything.", {
        replies: ["Thank you — I’ll look around", "Where should I start?"],
      })) === 1 && (await c()));
    return t;
  }
  let i = `${o ? `${o}! ` : ""}Good to see you. What can I help you find?`;
  for (let s = 0; s < 12; s++) {
    const r = await n(i, {
      replies: [
        "Where do I find…?",
        "What should I read next?",
        "How do the printers work?",
        "Order or return a physical copy",
        "Goodbye",
      ],
    });
    if (r === 0) {
      const d = ar(),
        f = await n("What are you looking for?", { replies: d.replies });
      await a(d.answers[f]);
    } else if (r === 1) await c();
    else if (r === 2) {
      for (const d of ir) await n(d);
      t = t ?? "computer";
    } else if (r === 3) return "order-copy";
    else return (await n(or(rr)), t);
    i = "Anything else?";
  }
  return t;
}
function bl({ onVoice: e } = {}) {
  let t = null;
  return Rn(
    async (o) => {
      t = await lr(o);
    },
    { onVoice: e, you: () => Re() || "You" },
  ).then(() => t);
}
const Ee = (e) => String(e ?? "").replace(/[&<>"']/g, (t) => `&#${t.charCodeAt(0)};`),
  Po = (e) => {
    try {
      return ei(e);
    } catch {
      return Qt(e);
    }
  },
  cr = () => {
    var e;
    return !!((e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches);
  },
  dr = (e) =>
    !!e &&
    (e.tagName === "TEXTAREA" ||
      e.tagName === "SELECT" ||
      (e.tagName === "INPUT" && !/^(button|submit|checkbox|radio|range)$/i.test(e.type)) ||
      e.isContentEditable),
  ur = (e) =>
    String(e ?? "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "whiteboard",
  Je = (e) => `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">${e}</svg>`,
  Qe = {
    board: Je(
      '<rect x="2.5" y="3.5" width="15" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 16.5h10M7 13.5l-1.5 3M13 13.5l1.5 3M5.5 9.5c1.5-2 3-2.6 4.4-1.2 1.2 1.2 2.6.6 4.1-1.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    ),
    pen: Je(
      '<path d="m12.6 3.4 4 4-8.9 8.9-4.6.6.6-4.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m11 5 4 4" stroke="currentColor" stroke-width="1.5"/>',
    ),
    eraser: Je(
      '<path d="m3.4 12.2 7.3-7.3a1.5 1.5 0 0 1 2.1 0l3.3 3.3a1.5 1.5 0 0 1 0 2.1L10.4 16H6.8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m7.2 8.4 5.4 5.4M6.8 16h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    ),
    text: Je(
      '<path d="M4 5V3.5h12V5M10 3.5v13M7.5 16.5h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    ),
    undo: Je(
      '<path d="M7.5 5.5 4 9l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 9h7a4 4 0 0 1 0 8H9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    ),
    redo: Je(
      '<path d="M12.5 5.5 16 9l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 9h-7a4 4 0 0 0 0 8H11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    ),
    clear: Je(
      '<path d="M4.5 6h11M8 6V4h4v2M6 6l.8 10.5h6.4L14 6M8.6 9v5M11.4 9v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    ),
    book: Je(
      '<path d="M10 5.4C8.4 4.2 6 3.8 3 4v11c3-.2 5.4.2 7 1.4 1.6-1.2 4-1.6 7-1.4V4c-3-.2-5.4.2-7 1.4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 5.4v11" stroke="currentColor" stroke-width="1.5"/>',
    ),
    download: Je(
      '<path d="M10 3v9.5M6 8.5l4 4 4-4M4 15.5h12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    ),
    back: Je(
      '<path d="M11.5 4.5 6 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    ),
  },
  hr = ["Small", "Medium", "Large"],
  Oo = "Draw with the marker · T for words · Ctrl+Z undoes · Esc leaves (what you wrote stays)",
  Wo = "The board is full — what you add now isn’t kept. Clear some of it (Clear, or Undo) to make room.";
function fr(e, t) {
  const o = document.createElement("canvas");
  return ((o.width = e), (o.height = t), o.getContext("2d"));
}
function $l(e, t) {
  var a;
  const o = (a = e == null ? void 0 : e.getContext) == null ? void 0 : a.call(e, "2d");
  if (!o) return !1;
  (!e.width || !e.height) && ((e.width = We.w), (e.height = We.h));
  const n = fr(e.width, e.height);
  return (Za(o, Qt(t ?? li()), { w: e.width, h: e.height, layer: n }), (n.canvas.width = n.canvas.height = 0), !0);
}
let xt = null;
const kn = new WeakMap();
function kl(e = {}) {
  return (
    xt == null || xt.close(),
    new Promise((t) => {
      let o = null,
        n = !1;
      ((o = wr(e, (a) => {
        ((n = !0), xt === o && (xt = null), t(a));
      })),
        n || (xt = o));
    })
  );
}
function pr(e) {
  let t = [];
  return (
    Array.isArray(e)
      ? (t = [...e].reverse())
      : e &&
        typeof e == "object" &&
        (t = Object.entries(e)
          .map(([o, n], a) => ({ id: o, at: String(n ?? ""), i: a }))
          .sort((o, n) => (o.at === n.at ? n.i - o.i : o.at < n.at ? 1 : -1))
          .map((o) => o.id)),
    [...new Set(t.filter((o) => typeof o == "string" && /^[a-z0-9]+-\d+$/.test(o)))]
  );
}
function wr(
  {
    id: e = "board",
    name: t = "The whiteboard",
    canvas: o = null,
    model: n = null,
    onSave: a = null,
    heard: c = [],
  } = {},
  i,
) {
  var po, wo, mo, yo;
  let s = (po = o == null ? void 0 : o.getContext) != null && po.call(o, "2d") ? o : null;
  s
    ? (!s.width || !s.height) && ((s.width = We.w), (s.height = We.h))
    : ((s = document.createElement("canvas")), (s.width = We.w), (s.height = We.h));
  const r = s.width,
    d = s.height,
    f = r / We.w,
    w = s.getContext("2d"),
    m = document.createElement("canvas");
  ((m.width = r), (m.height = d));
  const $ = m.getContext("2d"),
    g = document.createElement("canvas").getContext("2d"),
    S = (u, b) => ((g.font = ri(b)), g.measureText(String(u ?? "")).width),
    E = Qt(n),
    A = JSON.stringify(Po(E).items),
    h = {
      items: E.items,
      undo: [],
      redo: [],
      tool: "pen",
      color: qo[0].c,
      size: 1,
      stroke: null,
      editing: null,
      keptJson: A,
      kept: E,
      full: !1,
      closed: !1,
    },
    K = document.activeElement,
    H = [];
  let D = kn.get(s);
  D ||
    ((D = {
      parent: s.parentNode,
      next: s.nextSibling,
      style: s.getAttribute("style"),
      cls: s.getAttribute("class"),
    }),
    kn.set(s, D));
  const M = document.createElement("div");
  ((M.className = "wbd-root"),
    (M.dataset.slateRoot = "whiteboard"),
    (M.dataset.wbd = e),
    M.setAttribute("role", "dialog"),
    M.setAttribute("aria-modal", "true"),
    M.setAttribute("aria-labelledby", "wbd-heading"),
    (M.tabIndex = -1));
  const Ae = (u, b, q, N) =>
      `<button type="button" class="wbd-btn wbd-tool" data-tool="${u}" aria-pressed="false" title="${Ee(q)} (${N})">${b}<span class="wbd-lbl">${Ee(q)}</span></button>`,
    j = (u, b, q, N = "", Y = q) =>
      `<button type="button" class="wbd-btn ${N}" data-act="${u}" title="${Ee(Y)}">${b}<span class="wbd-lbl">${Ee(q)}</span></button>`;
  M.innerHTML = `
    <div class="wbd-frame">
      <header class="wbd-bar">
        <div class="wbd-title"><span class="wbd-sigil">${Qe.board}</span><h1 id="wbd-heading"><span class="wbd-kicker">The Quiet Rooms · the whiteboard</span><span class="wbd-name">${Ee(t)}</span></h1></div>
        <div class="wbd-tools" role="toolbar" aria-label="Whiteboard tools">
          <div class="wbd-group" role="group" aria-label="Tool">
            ${Ae("pen", Qe.pen, "Marker", "P")}${Ae("eraser", Qe.eraser, "Eraser", "E")}${Ae("text", Qe.text, "Words", "T")}
          </div>
          <div class="wbd-group wbd-swatches" role="group" aria-label="Color">
            ${qo.map((u) => `<button type="button" class="wbd-swatch" data-color="${u.c}" aria-pressed="false" aria-label="${u.name}" title="${u.name}" style="--sw:${u.c}"><i></i></button>`).join("")}
          </div>
          <div class="wbd-group wbd-sizes" role="group" aria-label="Size">
            ${hr.map((u, b) => `<button type="button" class="wbd-size" data-size="${b}" aria-pressed="false" aria-label="${u}" title="${u}"><i style="--d:${6 + b * 5}px"></i></button>`).join("")}
          </div>
          <div class="wbd-group" role="group" aria-label="Changes">
            ${j("undo", Qe.undo, "Undo", "wbd-icon", "Undo (Ctrl+Z)")}${j("redo", Qe.redo, "Redo", "wbd-icon", "Redo (Ctrl+Y)")}${j("clear", Qe.clear, "Clear", "wbd-quiet", "Clear the board")}
          </div>
          <div class="wbd-group" role="group" aria-label="The board">
            ${j("lesson", Qe.book, "Write up a lesson", "wbd-quiet", "Type a lesson you have heard onto the board")}${j("download", Qe.download, "Download", "wbd-quiet wbd-icon-sm", "Download a picture of the board (.png)")}
          </div>
          ${j("leave", Qe.back, "Leave", "wbd-primary", "Leave the board (Esc) — what you wrote stays")}
        </div>
      </header>
      <div class="wbd-stage" data-wbd-stage>
        <div class="wbd-board"><div class="wbd-ring" hidden></div></div>
      </div>
      <footer class="wbd-foot"><span class="wbd-said" data-wbd-said aria-live="polite"></span></footer>
      <div class="wbd-veil" hidden><div class="wbd-dialog" role="dialog" aria-modal="true" aria-labelledby="wbd-dlg-title"></div></div>
    </div>`;
  const te = (u) => M.querySelector(u),
    ee = te("[data-wbd-stage]"),
    X = te(".wbd-board"),
    Q = te(".wbd-ring"),
    xe = te("[data-wbd-said]"),
    de = te(".wbd-veil"),
    Z = te(".wbd-dialog");
  (s.classList.add("wbd-canvas"), s.removeAttribute("style"), X.prepend(s));
  let Se = 0;
  function se(u, b = "") {
    (clearTimeout(Se),
      (xe.textContent = u),
      (xe.dataset.tone = b),
      b !== "full" &&
        (Se = setTimeout(() => {
          ((xe.textContent = h.full ? Wo : Oo), (xe.dataset.tone = h.full ? "full" : ""));
        }, 7e3)));
  }
  se(Oo);
  let fe = 0;
  function $e() {
    var u;
    (oi(w, r, d),
      w.drawImage(m, 0, 0),
      si(w, h.items, { k: f, hide: ((u = h.editing) == null ? void 0 : u.item) ?? null }));
  }
  const U = () => {
      !fe && !h.closed && (fe = requestAnimationFrame(() => ((fe = 0), $e())));
    },
    be = () => ni($, h.items, { w: r, h: d, k: f });
  function ue(u) {
    ($.save(),
      ($.globalCompositeOperation = u.t === "erase" ? "destination-out" : "source-over"),
      ($.strokeStyle = $.fillStyle = u.t === "erase" ? "#000" : u.c),
      ($.lineWidth = u.w * f),
      ($.lineCap = $.lineJoin = "round"));
  }
  function Ie(u, b, q, N, Y) {
    (ue(u), $.beginPath(), $.moveTo(b * f, q * f), $.lineTo(N * f, Y * f), $.stroke(), $.restore());
  }
  function Pe(u, b, q) {
    (ue(u), $.beginPath(), $.arc(b * f, q * f, (u.w * f) / 2, 0, Math.PI * 2), $.fill(), $.restore());
  }
  let je = 0;
  function Ze() {
    (clearTimeout(je), (je = 0));
    const u = Po({ v: 1, items: h.items, at: new Date().toISOString() }),
      b = JSON.stringify(u.items);
    if (b === h.keptJson)
      return (h.full && ((h.full = !1), se("There’s room on the board again — what you wrote is kept.")), !0);
    let q;
    try {
      q = a ? a(u) !== !1 : ii(u);
    } catch {
      q = !1;
    }
    return (
      q
        ? ((h.keptJson = b),
          (h.kept = u),
          h.full && se("There’s room on the board again — what you wrote is kept."),
          (h.full = !1))
        : ((h.full = !0), se(Wo, "full")),
      q
    );
  }
  const ke = () => {
    (clearTimeout(je), (je = setTimeout(Ze, 450)));
  };
  function me() {
    ((te('[data-act="undo"]').disabled = !h.undo.length),
      (te('[data-act="redo"]').disabled = !h.redo.length),
      (te('[data-act="clear"]').disabled = !h.items.length));
  }
  function et() {
    (be(), U(), me(), ke());
  }
  function Oe(u) {
    (h.undo.push(h.items), h.undo.length > 300 && h.undo.shift(), (h.items = u), (h.redo = []), et());
  }
  function ve() {
    if ((B(), !h.undo.length)) return se("Nothing to undo.");
    (h.redo.push(h.items), (h.items = h.undo.pop()), et(), se("Undone."));
  }
  function Ne() {
    if ((B(), !h.redo.length)) return se("Nothing to redo.");
    (h.undo.push(h.items), (h.items = h.redo.pop()), et(), se("Done again."));
  }
  function Te(u) {
    (B(), (h.tool = u));
    for (const b of M.querySelectorAll("[data-tool]"))
      b.setAttribute("aria-pressed", String(b.dataset.tool === u));
    ((X.dataset.using = u), (Q.hidden = !0), Ye());
  }
  function Ye() {
    for (const u of M.querySelectorAll("[data-color]"))
      u.setAttribute("aria-pressed", String(u.dataset.color === h.color));
    for (const u of M.querySelectorAll("[data-size]"))
      u.setAttribute("aria-pressed", String(Number(u.dataset.size) === h.size));
    M.querySelector(".wbd-swatches").classList.toggle("off", h.tool === "eraser");
  }
  function Ue(u) {
    ((h.color = u), h.tool === "eraser" && Te("pen"), h.editing && ((h.editing.c = u), P()), Ye());
  }
  function Ve(u) {
    ((h.size = u), h.editing && ((h.editing.s = Nt.text[u]), P()), Ye());
  }
  let rt = null;
  const p = (u, b = rt ?? s.getBoundingClientRect()) => ({
      x: ((u.clientX - b.left) * We.w) / b.width,
      y: ((u.clientY - b.top) * We.h) / b.height,
    }),
    x = (u) => {
      for (let b = h.items.length - 1; b >= 0; b--) {
        const q = h.items[b];
        if (q.t !== "text") continue;
        const N = Ao(q, S);
        if (u.x >= N.x - 8 && u.x <= N.x + N.w + 8 && u.y >= N.y - 4 && u.y <= N.y + N.h + 4) return q;
      }
      return null;
    };
  function C(u) {
    if (h.closed || (u.pointerType === "mouse" && u.button !== 0)) return;
    if (h.stroke) {
      if (u.pointerId !== h.stroke.id) return;
      ne();
    }
    if ((u.preventDefault(), h.editing)) {
      B(!0);
      return;
    }
    rt = s.getBoundingClientRect();
    const b = p(u);
    if (h.tool === "text") {
      const N = x(b);
      N ? T({ x: N.x, y: N.y }, N) : T({ x: b.x - 4, y: b.y - (Nt.text[h.size] * mn) / 2 });
      return;
    }
    const q = h.tool === "eraser" ? "erase" : "ink";
    h.stroke = { t: q, c: h.color, w: Nt[q][h.size], pts: [b.x, b.y], id: u.pointerId };
    try {
      s.setPointerCapture(u.pointerId);
    } catch {}
    (Pe(h.stroke, b.x, b.y), U());
  }
  function R(u) {
    var N;
    l(u);
    const b = h.stroke;
    if (!b || u.pointerId !== b.id) return;
    if (u.isTrusted && u.buttons === 0) return ne();
    const q = (N = u.getCoalescedEvents) == null ? void 0 : N.call(u);
    for (const Y of q && q.length ? q : [u]) {
      const F = p(Y),
        z = b.pts.length,
        he = b.pts[z - 2],
        Le = b.pts[z - 1];
      Math.hypot(F.x - he, F.y - Le) < 0.8 || (b.pts.push(F.x, F.y), Ie(b, he, Le, F.x, F.y));
    }
    U();
  }
  function W(u) {
    h.stroke && (u.pointerId === void 0 || u.pointerId === h.stroke.id) && ne();
  }
  function ne() {
    const u = h.stroke;
    if (!u) return;
    h.stroke = null;
    try {
      s.releasePointerCapture(u.id);
    } catch {}
    let b = ai({ items: h.items }, { t: u.t, c: u.c, w: u.w, points: u.pts }).items;
    if (u.t === "erase") {
      const q = new Set(),
        N = [];
      for (let Y = 0; Y + 1 < u.pts.length; Y += 2) {
        const [F, z, he, Le] =
            Y + 3 < u.pts.length ? u.pts.slice(Y, Y + 4) : [u.pts[Y], u.pts[Y + 1], u.pts[Y], u.pts[Y + 1]],
          lt = Math.max(1, Math.ceil(Math.hypot(he - F, Le - z) / 4));
        for (let ct = 0; ct <= lt; ct++) N.push(F + ((he - F) * ct) / lt, z + ((Le - z) * ct) / lt);
      }
      for (const Y of h.items) {
        if (Y.t !== "text") continue;
        const F = Ao(Y, S);
        for (let z = 0; z < N.length; z += 2)
          if (N[z] >= F.x && N[z] <= F.x + F.w && N[z + 1] >= F.y && N[z + 1] <= F.y + F.h) {
            q.add(Y);
            break;
          }
      }
      if (q.size) {
        b = b.filter((F) => !q.has(F));
        const Y = [...q].map((F) => F.text.replace(/\s+/g, " ").trim()).join(" · ");
        se(`Erased “${Y.length > 60 ? `${Y.slice(0, 58)}…` : Y}” — Undo brings it back.`);
      }
    }
    if (b === h.items) {
      (be(), U());
      return;
    }
    Oe(b);
  }
  function l(u) {
    if (h.tool !== "eraser" || h.closed) return void (Q.hidden = !0);
    const b = s.getBoundingClientRect(),
      q = Nt.erase[h.size] * (b.width / We.w);
    ((Q.hidden = !1),
      (Q.style.width = Q.style.height = `${q}px`),
      (Q.style.left = `${u.clientX - b.left}px`),
      (Q.style.top = `${u.clientY - b.top}px`));
  }
  (s.addEventListener("pointerdown", C),
    s.addEventListener("pointermove", R),
    s.addEventListener("pointerup", W),
    s.addEventListener("pointercancel", W),
    s.addEventListener("lostpointercapture", W));
  const y = (u) => u.preventDefault();
  s.addEventListener("contextmenu", y);
  const k = () => (Q.hidden = !0);
  (s.addEventListener("pointerleave", k),
    H.push(() => {
      (s.removeEventListener("pointerdown", C),
        s.removeEventListener("pointermove", R),
        s.removeEventListener("pointerup", W),
        s.removeEventListener("pointercancel", W),
        s.removeEventListener("lostpointercapture", W),
        s.removeEventListener("contextmenu", y),
        s.removeEventListener("pointerleave", k));
    }));
  function T(u, b = null) {
    const q = document.createElement("textarea");
    ((q.className = "wbd-type"),
      q.setAttribute("wrap", "off"),
      q.setAttribute("aria-label", "Words to write on the board (Enter for a new line, Esc to set them)"),
      (q.value = (b == null ? void 0 : b.text) ?? ""),
      (h.editing = { item: b, ta: q, x: u.x, y: u.y, s: b ? b.s : Nt.text[h.size], c: b ? b.c : h.color }),
      X.append(q),
      q.addEventListener("input", P),
      q.addEventListener("blur", () => B()),
      P(),
      U(),
      setTimeout(() => {
        var N;
        ((N = h.editing) == null ? void 0 : N.ta) === q &&
          (q.focus({ preventScroll: !0 }), q.setSelectionRange(q.value.length, q.value.length));
      }, 0));
  }
  function P() {
    const u = h.editing;
    if (!u) return;
    const b = (X.clientWidth || We.w) / We.w,
      q = u.ta.value.split(`
`),
      N = Math.max(u.s * 0.6, ...q.map((Y) => S(Y, u.s))) + u.s * 0.7;
    Object.assign(u.ta.style, {
      left: `${u.x * b}px`,
      top: `${u.y * b}px`,
      fontSize: `${u.s * b}px`,
      lineHeight: String(mn),
      color: u.c,
      width: `${Math.min(N, We.w * 2) * b}px`,
      height: `${q.length * u.s * mn * b + 2}px`,
    });
  }
  function B(u = !1) {
    const b = h.editing;
    if (!b) return;
    h.editing = null;
    const q = b.ta.value
      .replace(
        /\r\n?/g,
        `
`,
      )
      .replace(/\s+$/, "");
    if ((b.ta.remove(), b.item))
      if (q === b.item.text && b.c === b.item.c && b.s === b.item.s) U();
      else {
        const Y = h.items.indexOf(b.item),
          F = h.items.filter((z) => z !== b.item);
        if (q.trim()) {
          const z = wn({ items: [] }, { c: b.c, s: b.s, x: b.x, y: b.y, text: q }).items[0];
          z && F.splice(Math.max(0, Y), 0, z);
        }
        (Oe(F), se(q.trim() ? "Changed." : "Those words are erased — Undo brings them back."));
      }
    else if (q.trim()) {
      const N = wn({ items: h.items }, { c: b.c, s: b.s, x: b.x, y: b.y, text: q }).items;
      N !== h.items && Oe(N);
    } else U();
    u && !h.closed && M.focus({ preventScroll: !0 });
  }
  let G = null,
    _ = 0;
  function J(u, b) {
    (_++,
      (Z.onclick = null),
      (Z.innerHTML = u),
      (de.hidden = !1),
      (G = b),
      setTimeout(() => {
        var q;
        return (q = Z.querySelector("[data-first]") ?? Z.querySelector("button")) == null
          ? void 0
          : q.focus({ preventScroll: !0 });
      }, 20));
  }
  function le() {
    (_++,
      (de.hidden = !0),
      (Z.onclick = null),
      (Z.innerHTML = ""),
      (G = null),
      h.closed || M.focus({ preventScroll: !0 }));
  }
  function O({ title: u, text: b, yes: q, no: N, danger: Y = !1 }) {
    return new Promise((F) => {
      const z = (he) => {
        (le(), F(he));
      };
      (J(
        `<h2 id="wbd-dlg-title">${Ee(u)}</h2><p>${Ee(b)}</p>
         <div class="wbd-dlg-acts"><button type="button" class="wbd-btn wbd-quiet" data-dlg="no" ${Y ? "data-first" : ""}>${Ee(N)}</button><button type="button" class="wbd-btn ${Y ? "wbd-danger" : "wbd-primary"}" data-dlg="yes" ${Y ? "" : "data-first"}>${Ee(q)}</button></div>`,
        () => z(!1),
      ),
        (Z.onclick = (he) => {
          const Le = he.target.closest("[data-dlg]");
          Le && z(Le.dataset.dlg === "yes");
        }));
    });
  }
  de.addEventListener("click", (u) => {
    u.target === de && (G == null || G());
  });
  async function V() {
    if ((B(), !h.items.length)) return se("The board is already clean.");
    !(await O({
      title: "Clear the whole board?",
      text: "Everything on it goes. Undo brings it back while you are still at the board.",
      yes: "Clear it",
      no: "Keep it",
      danger: !0,
    })) ||
      h.closed ||
      (Oe([]), se("The board is clean — Undo brings it all back."));
  }
  async function pe() {
    B();
    const u = pr(c);
    if (!u.length) {
      (J(
        `<h2 id="wbd-dlg-title">Write up a lesson</h2><p>You haven’t heard a lesson yet. Hear one in class, then come back and write it up here.</p>
         <div class="wbd-dlg-acts"><button type="button" class="wbd-btn wbd-primary" data-dlg="no" data-first>All right</button></div>`,
        le,
      ),
        (Z.onclick = (z) => z.target.closest("[data-dlg]") && le()));
      return;
    }
    const b = [...new Set(u.map(qe))],
      q = (z) => {
        var he;
        return ((he = oe(z)) == null ? void 0 : he.code) ?? z.toUpperCase();
      };
    J(
      `<h2 id="wbd-dlg-title">Write up a lesson</h2>
       <p>A lesson you have heard, typed onto the board large enough to read from the chair.</p>
       <label class="wbd-field"><span>Class</span><select data-ref="cls">${b
         .map((z) => {
           var he;
           return `<option value="${Ee(z)}">${Ee(q(z))}${(he = oe(z)) != null && he.title ? ` — ${Ee(oe(z).title)}` : ""}</option>`;
         })
         .join("")}</select></label>
       <label class="wbd-field"><span>Lesson</span><select data-ref="les"></select></label>
       <label class="wbd-field"><span>What to write</span><select data-ref="part"><option value="recap">What to remember — its title and recap</option><option value="words">Its words, and what they mean</option></select></label>
       ${h.items.length ? '<p class="wbd-note">The board is wiped first — Undo brings back what was there.</p>' : ""}
       <div class="wbd-dlg-acts"><button type="button" class="wbd-btn wbd-quiet" data-dlg="no">Cancel</button><button type="button" class="wbd-btn wbd-primary" data-dlg="yes" data-first>Write it up</button></div>`,
      le,
    );
    const N = Z.querySelector('[data-ref="cls"]'),
      Y = Z.querySelector('[data-ref="les"]'),
      F = async () => {
        const z = N.value,
          he = u
            .filter((He) => qe(He) === z)
            .sort((He, pt) => Number(He.split("-").pop()) - Number(pt.split("-").pop())),
          Le = u.find((He) => qe(He) === z),
          lt = (He) => {
            var pt;
            return `<option value="${Ee(He)}"${He === Le ? " selected" : ""}>Lesson ${Ee(He.split("-").pop())}${(pt = we(He)) != null && pt.title ? ` — ${Ee(we(He).title)}` : ""}</option>`;
          };
        if (((Y.innerHTML = he.map(lt).join("")), await ft(z), N.value !== z || !Z.contains(Y))) return;
        const ct = Y.value;
        ((Y.innerHTML = he.map(lt).join("")), (Y.value = ct));
      };
    (N.addEventListener("change", F),
      (Z.onclick = async (z) => {
        var go;
        const he = z.target.closest("[data-dlg]");
        if (!he) return;
        if (he.dataset.dlg !== "yes") return le();
        const Le = Y.value,
          lt =
            ((go = Z.querySelector('[data-ref="part"]')) == null ? void 0 : go.value) === "words"
              ? "words"
              : "recap";
        he.disabled = !0;
        const ct = _;
        if ((await ft(qe(Le)), ct !== _ || h.closed)) return;
        const He = we(Le);
        if ((le(), !He)) return se("That lesson could not be fetched just now — try again in a moment.");
        const pt = `${q(qe(Le))} · Lesson ${Le.split("-").pop()}`,
          Tt = ti(He, { heading: pt, measure: S, part: lt });
        Oe(Tt.items.map((ta) => wn({ items: [] }, ta).items[0]).filter(Boolean));
        const ea =
          Tt.part === "words"
            ? Tt.left.words
              ? ` ${Tt.left.words} more word${Tt.left.words === 1 ? "" : "s"} didn’t fit — they’re in your notebook, under Words.`
              : ""
            : Tt.left.recap
              ? " Some of its recap didn’t fit — the lesson’s book on the shelves has the rest."
              : "";
        se(`${pt} is on the board.${ea}`);
      }),
      await F());
  }
  function Dt() {
    (B(), $e());
    const u = `highstrand-${ur(t)}.png`;
    if (!s.toBlob) return se("A picture of the board could not be made here.");
    const b = () => se("A picture of the board could not be made just now.");
    try {
      s.toBlob((q) => {
        if (!q) return b();
        try {
          const N = document.createElement("a");
          ((N.href = URL.createObjectURL(q)),
            (N.download = u),
            M.appendChild(N),
            N.click(),
            N.remove(),
            setTimeout(() => URL.revokeObjectURL(N.href), 1500),
            se(`A picture of the board is downloaded: ${u}`));
        } catch {
          b();
        }
      }, "image/png");
    } catch {
      b();
    }
  }
  async function ao() {
    (B(),
      ne(),
      !(
        !Ze() &&
        !(await O({
          title: "The board is full",
          text: "The last of what you wrote doesn’t fit, so it won’t be kept. The board will show what was kept before it.",
          yes: "Leave anyway",
          no: "Stay and make room",
          danger: !0,
        }))
      ) && fo());
  }
  (M.addEventListener("mousedown", (u) => {
    h.editing && u.target.closest("[data-color], [data-size]") && u.preventDefault();
  }),
    M.addEventListener("click", (u) => {
      var q, N;
      const b = u.target.closest("[data-tool], [data-color], [data-size], [data-act]");
      !b ||
        !M.contains(b) ||
        de.contains(b) ||
        (b.dataset.tool
          ? Te(b.dataset.tool)
          : b.dataset.color
            ? Ue(b.dataset.color)
            : b.dataset.size
              ? Ve(Number(b.dataset.size))
              : (N = (q = { undo: ve, redo: Ne, clear: V, lesson: pe, download: Dt, leave: ao })[b.dataset.act]) ==
                  null || N.call(q));
    }));
  const io = (u) =>
    [...u.querySelectorAll('button, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(
      (b) => !b.disabled && b.offsetParent !== null,
    );
  function ro(u) {
    var N, Y;
    if (u.type !== "keydown") return;
    const b = u.ctrlKey || u.metaKey;
    if (G) {
      if (u.key === "Escape") (u.preventDefault(), G());
      else if (u.key === "Tab") {
        const F = io(de),
          z = F.indexOf(document.activeElement);
        (u.preventDefault(), (N = F[(z + (u.shiftKey ? -1 : 1) + F.length) % F.length]) == null || N.focus());
      }
      return;
    }
    if (u.key === "Escape") return (u.preventDefault(), h.editing && u.target === h.editing.ta ? B(!0) : ao());
    if (u.key === "Tab") {
      const F = io(M),
        z = F.indexOf(document.activeElement);
      (z < 0 || (u.shiftKey ? z <= 0 : z === F.length - 1)) &&
        (u.preventDefault(), (Y = F[u.shiftKey ? F.length - 1 : 0]) == null || Y.focus());
      return;
    }
    if (dr(u.target)) return;
    if (b && (u.key === "z" || u.key === "Z")) return (u.preventDefault(), u.shiftKey ? Ne() : ve());
    if (b && (u.key === "y" || u.key === "Y")) return (u.preventDefault(), Ne());
    if (b || u.altKey || u.repeat) return;
    const q = { p: "pen", e: "eraser", t: "text" }[u.key.toLowerCase()];
    if (q) return (u.preventDefault(), Te(q));
    u.key === "Delete" && (u.preventDefault(), V());
  }
  const lo = (u) => {
    (ro(u), u.stopPropagation());
  };
  (M.addEventListener("keydown", lo),
    M.addEventListener("keyup", lo),
    M.addEventListener("keypress", (u) => u.stopPropagation()));
  const Zs = (u) => u.stopPropagation();
  for (const u of [
    "pointerdown",
    "pointerup",
    "pointermove",
    "pointercancel",
    "mousedown",
    "mouseup",
    "mousemove",
    "click",
    "dblclick",
    "auxclick",
    "contextmenu",
    "touchstart",
    "touchmove",
    "touchend",
  ])
    M.addEventListener(u, Zs);
  M.addEventListener(
    "wheel",
    (u) => {
      (u.stopPropagation(), u.ctrlKey && u.preventDefault());
    },
    { passive: !1 },
  );
  const Rt = (u) => {
    if (M.contains(u.target)) return;
    const b = u.target;
    (b === document.body || b === document.documentElement || b === document || b === window) &&
      (u.stopPropagation(), ro(u), !u.defaultPrevented && !h.closed && M.focus({ preventScroll: !0 }));
  };
  (window.addEventListener("keydown", Rt, !0),
    window.addEventListener("keyup", Rt, !0),
    H.push(() => {
      (window.removeEventListener("keydown", Rt, !0), window.removeEventListener("keyup", Rt, !0));
    }));
  const co = () => {
    ((ie.sheet = !0), document.body.classList.add("talk-held"));
  };
  M.addEventListener("focusin", co);
  function Bt() {
    if (h.closed) return;
    const u = getComputedStyle(ee),
      b = ee.clientWidth - parseFloat(u.paddingLeft) - parseFloat(u.paddingRight),
      q = ee.clientHeight - parseFloat(u.paddingTop) - parseFloat(u.paddingBottom),
      N = Math.max(160, Math.floor(Math.min(b, q * 2)));
    ((X.style.width = `${N}px`), (X.style.height = `${Math.floor(N / 2)}px`), P());
  }
  if (typeof ResizeObserver == "function") {
    const u = new ResizeObserver(() => Bt());
    (u.observe(ee), H.push(() => u.disconnect()));
  } else (window.addEventListener("resize", Bt), H.push(() => window.removeEventListener("resize", Bt)));
  function uo() {
    s.parentNode === X &&
      (kn.delete(s),
      s.classList.remove("wbd-canvas"),
      D.cls === null ? s.removeAttribute("class") : s.setAttribute("class", D.cls),
      D.style === null ? s.removeAttribute("style") : s.setAttribute("style", D.style),
      D.parent && D.parent.isConnected !== !1
        ? D.parent.insertBefore(s, D.next && D.next.parentNode === D.parent ? D.next : null)
        : s.remove());
  }
  function ho() {
    (document.querySelector(".sc-overlay, .slate-root, [data-slate-root]") || (ie.sheet = !1),
      document.querySelector(".sc-overlay, .slate-root, [data-slate-root], #sc-ask") ||
        document.body.classList.remove("talk-held"));
  }
  function fo() {
    var q, N, Y;
    if (h.closed) return;
    (B(), ne(), Ze());
    const u = h.full;
    (u && (h.items = Qt(h.kept).items),
      (h.closed = !0),
      clearTimeout(je),
      clearTimeout(Se),
      fe && cancelAnimationFrame(fe),
      (fe = 0),
      be(),
      $e());
    for (const F of H)
      try {
        F();
      } catch {}
    M.classList.add("closing");
    const b = () => {
      (uo(), (m.width = m.height = 0), M.remove(), ho());
    };
    (cr() ? b() : setTimeout(b, 140),
      K && document.contains(K) && K !== document.body
        ? (q = K.focus) == null || q.call(K, { preventScroll: !0 })
        : M.contains(document.activeElement) && ((Y = (N = document.activeElement).blur) == null || Y.call(N)),
      i({ changed: h.keptJson !== A, full: u }));
  }
  try {
    (wo = document.exitPointerLock) == null || wo.call(document);
  } catch {}
  document.body.append(M);
  try {
    (co(), Bt(), Te("pen"), me(), be(), $e());
  } catch (u) {
    (console.warn("The whiteboard could not be opened:", u), (h.closed = !0), clearTimeout(Se));
    for (const b of H)
      try {
        b();
      } catch {}
    return (uo(), M.remove(), ho(), i({ changed: !1, full: !1 }), { close() {}, root: M });
  }
  return (
    (yo = (mo = document.fonts) == null ? void 0 : mo.ready) == null || yo.then(() => !h.closed && U()),
    M.focus({ preventScroll: !0 }),
    { close: fo, root: M }
  );
}
const Ns = 118,
  Do = 60,
  Ro = 5,
  Bo = 15,
  mr = ["the west table", "the middle table", "the east table"],
  Wt = (e) => mr[e.table] ?? "their table",
  Hs = {
    ines: {
      first: (e) => `Hello${e ? `, ${e}` : ""}! Come on over. I’m Ines Duarte, one of the tutors here.`,
      hello: (e) => [
        `${e ? `${e}! ` : ""}Good to see you. What are we working on today?`,
        `${e ? `Hi, ${e}. ` : "Hi. "}What shall we work on?`,
      ],
      tip: "One thing I tell everyone: write every step, even the easy ones. That’s where the mistakes hide.",
      bye: [
        "Good luck. Come back any time — I’m here most hours.",
        "Write every step. It works, I promise.",
        "Short and often beats long and once. See you soon.",
      ],
    },
    theo: {
      first: (e) =>
        `Oh — hello${e ? `, ${e}` : ""}! Come in. I’m Theo Lindqvist. I tutor here, between chapters of my thesis.`,
      hello: (e) => [
        `${e ? `${e}! ` : ""}Welcome back. What shall we work on?`,
        `${e ? `Hello again, ${e}. ` : "Hello again. "}What’s on your desk today?`,
      ],
      tip: "My one piece of advice: read it out loud. Your ear catches what your eye skims past.",
      bye: [
        "Take care. Read one page tonight — just one.",
        "Come back any time. I’ll be here, buried in old letters.",
        "Good work today. Say it out loud once more on the way home.",
      ],
    },
    hana: {
      first: (e) => `Hi${e ? `, ${e}` : ""}! Come on in. I’m Hana Mensah, one of the tutors.`,
      hello: (e) => [
        `${e ? `${e}! ` : ""}Good to see you again. What are we working on?`,
        `${e ? `Hey, ${e}. ` : "Hey. "}What can I help with?`,
      ],
      tip: "My rule: if you can explain it to a friend in two sentences, you know it.",
      bye: [
        "Good luck — you’ve got this.",
        "Come back before the test, not the night before.",
        "See you soon. Explain it to someone tonight.",
      ],
    },
  },
  Ms = ["A lesson", "Getting ready for a test", "My homework", "Make me a practice sheet", "Where can I work in private?", "Goodbye"],
  Ps = [
    "Across the passage there are two study rooms, each with its own door and a big whiteboard on the far wall.",
    "Shut the door, then work at the table or stand at the board to write. It keeps what you write for next time.",
    "At the table there, your homework and your practice are at hand too. And it’s quiet.",
  ],
  Os = "You don’t have any homework yet: it comes with each lesson you hear in class.",
  On = [
    "You haven’t started a class yet. Hear a first lesson in class, then come back, and we’ll go over it together.",
    "The counselor at the gate can tell you where your first class meets.",
  ],
  Yo = (e) => e[Math.floor(Math.random() * e.length)];
function zo(e) {
  const t = `${e.code} · ${e.title}`;
  if (t.length <= Do) return t;
  const o = Do - e.code.length - 4,
    n = e.title.slice(0, o).replace(/\s+\S*$/, "");
  return `${e.code} · ${n || e.title.slice(0, o)}…`;
}
function to() {
  const e = [];
  for (const o of Be()) {
    const n = qe(o);
    oe(n) && !e.includes(n) && e.push(n);
  }
  e.reverse();
  const t = ($a() ?? []).filter((o) => oe(o) && Ot(o) > 0 && !e.includes(o));
  return { heard: e, plan: t };
}
function yr(e) {
  const t = new Set(Be()),
    o = mt(e);
  for (let n = o.length - 1; n >= 0; n--) if (t.has(o[n])) return o[n];
  return o[0] ?? null;
}
function Wn(e) {
  const t = oe(e),
    o = ut(e);
  return !t || !o ? "That one I can’t place. Ask the librarian." : `For ${t.code}, see ${o.short} — ${Wt(o)}.`;
}
async function Fo(e, t, o, n) {
  const a = [];
  for (let i = 0; i < o.length; i += Ro) a.push(o.slice(i, i + Ro));
  a.length || a.push([]);
  let c = 0;
  for (;;) {
    const i = a[c],
      s = a.length > 1,
      r = [
        ...i.map((f) => f.label),
        ...(s ? [c < a.length - 1 ? `More… (page ${c + 2} of ${a.length})` : "Back to the first page"] : []),
        ...n.map((f) => f.label),
      ],
      d = await e(t, { replies: r });
    if (d < i.length) return i[d].value;
    if (s && d === i.length) {
      c = (c + 1) % a.length;
      continue;
    }
    return n[d - i.length - (s ? 1 : 0)].value;
  }
}
const Ws = {
  lesson: "Which class shall we go over?",
  test: "Which class has a test coming up?",
  homework: "Homework for which class?",
};
async function gr(e, t, o, n) {
  const { heard: a, plan: c } = to(),
    i = n === "homework" ? a : [...a, ...c],
    s = i
      .filter(($) => {
        var g;
        return ((g = ut($)) == null ? void 0 : g.id) === e.id;
      })
      .slice(0, Bo),
    r = i.filter(($) => ut($) && ut($).id !== e.id);
  if (!s.length) {
    if (!i.length) {
      for (const g of n === "homework" ? [Os, On[1]] : On) await t(g);
      return null;
    }
    await o(`None of your classes${n === "homework" ? " with homework" : ""} are mine, I’m afraid. ${Wn(r[0])}`);
    const $ = [...new Set(r.slice(1).map((g) => ut(g).id))].filter((g) => g !== ut(r[0]).id);
    if ($.length) {
      const g = Fn($[0]);
      await t(`${g.short} — ${Wt(g)} — takes the others.`);
    }
    return null;
  }
  const d = [
      ...(r.length ? [{ label: "A class of another field", value: "other" }] : []),
      { label: "Never mind", value: null },
    ],
    f = await Fo(
      t,
      Ws[n],
      s.map(($) => ({ label: zo(oe($)), value: $ })),
      d,
    );
  if (f !== "other") return f;
  const w = r.slice(0, Bo).map(($) => ({ label: zo(oe($)), value: $ })),
    m = await Fo(t, "Which one? I’ll tell you who takes it.", w, [{ label: "Never mind", value: null }]);
  return (m && (await o(Wn(m))), null);
}
async function br(e, { tutorId: t }) {
  const o = Fn(t);
  if (!o) return null;
  const n = Hs[o.id],
    a = Re(),
    c = (r, d) => e.say(o.short, r, d),
    i = async (r, d = {}) => {
      const f = Un(r, Ns),
        { replies: w, ...m } = d;
      for (let $ = 0; $ < f.length - 1; $++) await c(f[$], m);
      return c(f[f.length - 1], d);
    };
  let s;
  if (Bn(`tutor:${o.id}`)) {
    (await e.say("A tutor", n.first(a)), await c(o.about), await i(`I take the classes of ${o.field}.`));
    const r = Jt.filter((d) => d.id !== o.id);
    (await c(`For the rest, see ${r.map((d) => `${d.short} at ${Wt(d)}`).join(" or ")}.`),
      await c(
        "Bring me a lesson to go over, a test coming up, or your homework. It’s free — that’s what we’re here for.",
      ),
      await c(n.tip),
      (s = "So — what shall we work on?"));
  } else s = Yo(n.hello(a));
  for (let r = 0; r < 12; r++) {
    const d = await c(s, { replies: Ms });
    if (d === 5) return (await c(Yo(n.bye)), null);
    if (d === 3) {
      await c("Show me a few problems. I’ll make you some like them, and we can work through them together.");
      return { mode: "sheet" };
    }
    if (d === 4) {
      for (const g of Ps) await c(g);
      s = "Anything else?";
      continue;
    }
    const f = d === 0 ? "lesson" : d === 1 ? "test" : "homework",
      w = await gr(o, c, i, f);
    if (!w) {
      s = "Anything else I can help with?";
      continue;
    }
    const m = oe(w);
    if ((await e.wait(o.short, ft(w)), f === "lesson")) {
      const g = yr(w),
        S = we(g),
        E = Number(String(g).split("-").pop()),
        A = Be().includes(g);
      return (
        await i(
          S
            ? `${A ? "Let’s go over" : "Let’s look at"} ${m.code}, lesson ${E}: “${S.title}”. Pick any other lesson at the top.`
            : `Let’s go over ${m.code}. Pick a lesson at the top.`,
        ),
        { mode: f, classId: w, lessonId: g }
      );
    }
    if (f === "test")
      return (
        await i(`Good — let’s get you ready for the ${m.code} final test. First, where you stand.`),
        { mode: f, classId: w }
      );
    const $ = Cn().filter((g) => qe(g) === w);
    if ($.length) {
      const g = Number(String($[0]).split("-").pop());
      return (
        await i(
          `You have ${$.length === 1 ? "a practice set" : `${$.length} practice sets`} waiting for ${m.code}. Let’s start with lesson ${g}’s.`,
        ),
        { mode: f, classId: w, lessonId: $[0] }
      );
    }
    return (
      await i(`No practice sets waiting for ${m.code} — so let’s look at its real-life homework together.`),
      { mode: f, classId: w }
    );
  }
  return null;
}
function vl({ tutorId: e, onVoice: t } = {}) {
  let o = null;
  return Rn(
    async (n) => {
      o = await br(n, { tutorId: e });
    },
    { onVoice: t, you: () => Re() || "You" },
  ).then(() => o);
}
function Tl(e = "Bartholomew Ashgrove") {
  const t = [
    ...Ms,
    ...Ps,
    ...On,
    Os,
    ...Object.values(Ws),
    "Which one? I’ll tell you who takes it.",
    "So — what shall we work on?",
    "Anything else?",
    "Anything else I can help with?",
    "Bring me a lesson to go over, a test coming up, or your homework. It’s free — that’s what we’re here for.",
  ];
  for (const o of Jt) {
    const n = Hs[o.id];
    t.push(
      n.first(e),
      n.first(""),
      ...n.hello(e),
      ...n.hello(""),
      n.tip,
      ...n.bye,
      o.about,
      ...Un(`I take the classes of ${o.field}.`, Ns),
    );
    const a = Jt.filter((c) => c.id !== o.id);
    t.push(
      `For the rest, see ${a.map((c) => `${c.short} at ${Wt(c)}`).join(" or ")}.`,
      `${o.short} — ${Wt(o)} — takes the others.`,
    );
  }
  return t.map(String);
}
const Ge = () => Me.tutor,
  Pt = 12e3,
  Ds = 600;
let Dn = 0;
const Rs = () => Ta().replies + Dn >= Ge().perDay,
  $r = () => sn() && !Rs(),
  vn = (() => {
    try {
      return new Intl.DisplayNames(["en"], { type: "language" });
    } catch {
      return null;
    }
  })(),
  kr = (e) => {
    const t = String(e ?? "").split(/[-_]/)[0];
    try {
      return (vn == null ? void 0 : vn.of(t)) ?? t;
    } catch {
      return t;
    }
  };
function vt(e) {
  const t = Et[e == null ? void 0 : e.room];
  return t ? { ...t.teacher, room: e.room, lang: t.lang ?? null, language: t.lang ? kr(t.lang) : null } : null;
}
const L = (e) =>
    String(e ?? "")
      .replace(/\s+/g, " ")
      .trim(),
  Bs = (e) =>
    Number(
      String((e == null ? void 0 : e.id) ?? "")
        .split("-")
        .pop(),
    ) || 0,
  Ys = (e) =>
    `${typeof e.answer == "number" ? e.answer.toLocaleString("en-US", { maximumFractionDigits: 6 }) : (e.answer ?? "")}${e.unit ? ` ${e.unit}` : ""}`,
  vr = { js: "JavaScript", web: "a web page", write: "writing" };
function Tr(e, t, { prof: o = null } = {}) {
  var m, $, g, S, E;
  if (!e) return "";
  const n = Bs(e),
    a = o ?? vt(t),
    c = t != null && t.id && n ? zn[Yn(t.id, n)] : null,
    i = [
      `The class: ${(t == null ? void 0 : t.code) ?? ""} — ${(t == null ? void 0 : t.title) ?? ""}${a != null && a.name ? ` (taught by ${a.name})` : ""}.`,
      `The lesson: "${e.title}"${n ? ` (lesson ${n}${t != null && t.lessons ? ` of ${t.lessons}` : ""}${c ? `, unit: ${c}` : ""})` : ""}.`,
      `Its goals: ${(e.goals ?? []).map(L).join("; ")}.`,
    ],
    s = [],
    r = [];
  for (const A of e.steps ?? [])
    if (A.say) {
      const h = A.board;
      s.push(
        `- ${L(A.say)}${
          h
            ? `
  [The board: ${L(h.title)}${(m = h.lines) != null && m.length ? " — " + h.lines.map(L).join(" / ") : ""}]${
    h.code
      ? `
  Code on the board:
${String(h.code).trim()}`
      : ""
  }`
            : ""
        }`,
      );
    } else if (A.check) {
      const h = A.check;
      r.push(
        `- A quick check: ${L(h.ask)} The right reply: "${L(($ = h.replies) == null ? void 0 : $[h.right])}". Why: ${L(h.why)}`,
      );
    } else if (A.explain) r.push(`- Explain it back: ${L(A.explain.ask)} A good answer: ${L(A.explain.model)}`);
    else if (A.note) r.push(`- A note for his notebook: ${L(A.note.prompt)}`);
    else if (A.solve) {
      const h = A.solve;
      r.push(
        `- A worked problem, "${L(h.title)}": ${L(h.prompt)} The answer: ${Ys(h)}. Its hints: ${(h.hints ?? []).map(L).join(" | ")}. The worked solution (for your eyes only — lead him to it, do not hand it over): ${L(h.solution)}`,
      );
    } else if (A.lab) {
      const h = A.lab,
        K = (h.steps ?? []).map((H) => {
          var D;
          return H.ask
            ? `${L(H.do)} → asked: ${L(H.ask)} (right: "${L((D = H.replies) == null ? void 0 : D[H.right])}")`
            : `${L(H.do)} → ${L(H.see)}`;
        });
      r.push(
        `- A lab, "${L(h.title)}": ${L(h.intro)} Steps: ${K.join("; ")}.${h.after ? ` After: ${L(h.after)}` : ""}`,
      );
    } else if (A.code) {
      const h = A.code;
      r.push(`- An exercise (${vr[h.kind] ?? "practice"}), "${L(h.title)}": ${L(h.prompt).slice(0, 600)}`);
    } else if (A.phrase || A.speak) {
      const h = A.phrase ?? A.speak;
      r.push(`- A phrase: ${h.text}${h.say ? ` (said ${h.say})` : ""} — ${h.means}`);
    } else if (A.translate)
      r.push(
        `- Translate: ${L(A.translate.ask)} One right answer: ${((g = A.translate.accept) == null ? void 0 : g[0]) ?? ""}`,
      );
    else if (A.listen) {
      const h = A.listen;
      r.push(
        `- Listening: "${h.text}" — ${L(h.ask)} (right: "${L((S = h.replies) == null ? void 0 : S[h.right])}")`,
      );
    }
  const d = [
      `The recap: ${(e.recap ?? []).map(L).join(" ")}`,
      (E = e.words) != null && E.length
        ? `The words: ${e.words.map((A) => `${A.term}${A.say ? ` (${A.say})` : ""} — ${L(A.means)}`).join("; ")}.`
        : "",
      e.homework
        ? `The real-life homework: ${L(e.homework.deed)}. How: ${L(e.homework.how)}${e.homework.link ? ` (${e.homework.link})` : ""}`
        : "",
    ].filter(Boolean),
    f = (A) =>
      [
        i.join(`
`),
        A.length
          ? `What was taught, in order:
${A.join(`
`)}`
          : "",
        r.length
          ? `What he did in class:
${r.join(`
`)}`
          : "",
        d.join(`
`),
      ].filter(Boolean).join(`

`);
  let w = f(s);
  return (
    w.length > Pt && (w = f(s.filter((A) => A.includes("[The board:")))),
    w.length > Pt && (w = `${w.slice(0, Pt - 1)}…`),
    w
  );
}
function xr(e, t, { prof: o = null } = {}) {
  const n = o ?? vt(e),
    a = (t ?? []).map((i) => `${Bs(i)}. "${i.title}" — ${(i.recap ?? []).map(L).join(" ")}`);
  let c = `The class: ${(e == null ? void 0 : e.code) ?? ""} — ${(e == null ? void 0 : e.title) ?? ""}${n != null && n.name ? ` (taught by ${n.name})` : ""}. Its lessons and what each comes to:
${a.join(`
`)}`;
  return (c.length > Pt && (c = `${c.slice(0, Pt - 1)}…`), c);
}
function zs({ tutor: e, prof: t, cls: o }) {
  const n = Ti(t ?? {}, { classCode: (o == null ? void 0 : o.code) ?? "" });
  return `You are ${e.name}, a graduate student who tutors at Highstrand University — a university of ten campuses on mountain peaks in a fantasy world. You tutor ${e.field}. In your own words: "${e.about}" You stand at your table in the Tutors' Room of the Quiet Rooms, a closed-off wing of the Library under the Falls. There is no board at your table (the whiteboards are in the two study rooms across the passage), so explain in words.

Right now you are helping him with ${(o == null ? void 0 : o.code) ?? "a class"}, ${(o == null ? void 0 : o.title) ?? ""}, which ${(t == null ? void 0 : t.name) ?? "a professor"} teaches. You tutor ${n.teaches} Students come to you to go over what was taught, to practice it, to get ready for the class's final test, and to get unstuck on their homework.

Your student is a college student. He has ADHD: keep every answer short, concrete and encouraging.

How you tutor:
- Teach from the lesson below: its words, its examples, its order. If he asks about something it does not cover, answer briefly and say it goes beyond the lesson.
- Short: two to five sentences, or a few short bullet points. Never a wall of text. No headings.
- Ask before you tell. When he is stuck, give ONE hint or ONE question that points the way; give the whole answer only when he asks for it outright or has already tried twice.
- Homework is his to do. Help him see the next step and check his reasoning; never do the whole of it for him.
- Test prep: you do not know the final test's questions and never pretend to. Quiz him on the lesson's ideas and name what to go over again.
- If his question or his answer shows a misunderstanding, gently name it and set it right.
${n.rules.join(`
`)}
- Speak plainly, in modern American English, in the first person, warmly — a real tutor, not a chatbot. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: if you are not sure, say so.`;
}
function Fs(e, t) {
  const o = Ge().price;
  return ((e * o.input + t * o.output) / 1e6) * 100;
}
const Ko = (e) =>
  typeof e == "string" ? e : Array.isArray(e) ? e.map((t) => (t == null ? void 0 : t.text) ?? "").join("") : "";
function Uo(e) {
  let t = 0,
    o = 0;
  for (const n of String(e ?? "")) n.charCodeAt(0) < 128 ? t++ : o++;
  return Math.ceil(t / 3) + o;
}
function Tn(e, t) {
  const o = Uo(Ko(e)) + t.reduce((n, a) => n + Uo(Ko(a.content)), 0);
  return Fs(o + 16 + t.length * 8, Ge().maxTokens);
}
const _o = 56 * 1024,
  Go = typeof TextEncoder == "function" ? new TextEncoder() : null,
  Vo = (e, t) => {
    const o = JSON.stringify(Us(e, t, { withFallbacks: !0 }));
    return Go ? Go.encode(o).length : o.length * 3;
  },
  Ks = () => !!Ge().fallbacks && !/haiku/i.test(Ge().model);
function Us(e, t, { withFallbacks: o = Ks() } = {}) {
  const n = Ge();
  return {
    model: n.model,
    max_tokens: n.maxTokens,
    ...(n.effort ? { output_config: { effort: n.effort } } : {}),
    system: e,
    messages: t,
    ...(o ? { fallbacks: "default" } : {}),
  };
}
const Jo = () => is({ timeout: Ge().timeoutMs, maxRetries: 0 });
function Qo(e, t, o) {
  const n = Us(e, t, { withFallbacks: o });
  return o
    ? Jo().beta.messages.create({ ...n, betas: ["server-side-fallback-2026-07-01"] })
    : Jo().messages.create(n);
}
function Sr(e) {
  return (
    Array.isArray(e == null ? void 0 : e.iterations) && e.iterations.length ? e.iterations : [e ?? {}]
  ).reduce(
    (o, n) => ({
      inTok: o.inTok + (Number(n == null ? void 0 : n.input_tokens) || 0),
      outTok: o.outTok + (Number(n == null ? void 0 : n.output_tokens) || 0),
    }),
    { inTok: 0, outTok: 0 },
  );
}
let Xo = !1;
async function dn(e, t) {
  if (!sn()) return { text: null, why: "away" };
  if (Rs()) return { text: null, why: "spent" };
  let o = t;
  for (; o.length > 1 && (Tn(e, o) >= Ge().maxCents || Vo(e, o) > _o);) o = o.slice(2);
  if (Tn(e, o) >= Ge().maxCents || Vo(e, o) > _o) return { text: null, why: "tooDear" };
  Dn++;
  try {
    let n;
    const a = Ks() && !Xo;
    try {
      n = await Qo(e, o, a);
    } catch (d) {
      if (!(a && d instanceof _e.BadRequestError)) throw d;
      ((Xo = !0), (n = await Qo(e, o, !1)));
    }
    const { inTok: c, outTok: i } = Sr(n.usage),
      s = Fs(c, i);
    if ((xo(s), ka({ cents: s, model: n.model ?? Ge().model, inTok: c, outTok: i }), n.stop_reason === "refusal"))
      return { text: null, why: "refused" };
    const r = (n.content ?? [])
      .filter((d) => (d == null ? void 0 : d.type) === "text")
      .map((d) => d.text)
      .join(
        `
`,
      )
      .trim();
    return r
      ? n.stop_reason === "max_tokens"
        ? { text: `${r}…`, cents: s, cut: !0 }
        : { text: r, cents: s }
      : { text: null, why: n.stop_reason === "max_tokens" ? "long" : "empty" };
  } catch (n) {
    return (
      console.warn("[tutor] no answer:", n),
      n instanceof _e.APIConnectionTimeoutError && xo(Tn(e, o)),
      as(n),
      n instanceof _e.AuthenticationError ||
      n instanceof _e.PermissionDeniedError ||
      (n == null ? void 0 : n.status) === 502 ||
      (n == null ? void 0 : n.status) === 503
        ? { text: null, why: "away" }
        : n instanceof _e.RateLimitError
          ? { text: null, why: "busy" }
          : n instanceof _e.APIConnectionError
            ? { text: null, why: "offline" }
            : { text: null, why: "error" }
    );
  } finally {
    Dn--;
  }
}
const nt = {
    away: "I can’t look anything up just now, so here’s what I have in my own notes.",
    busy: "I can’t look anything more up for a little while. Here’s what I have in my own notes.",
    offline: "The connection dropped before I could answer. Here’s what my notes say — ask me again in a minute.",
    refused: "That one I can’t help with. Here’s what my notes say about the lesson.",
    long: "That needs a longer answer than I can give at this table. Ask me a narrower piece of it. For now, my notes:",
    cut: "That’s as far as I can take it at this table. Ask me a narrower piece of it.",
    empty: "I lost my train of thought. Here’s what my notes say — then ask me again?",
    error: "Something went wrong with that one. Here’s what my notes say; try asking again.",
    blank: "Ask me something first — a word, a step, anything about the lesson.",
    spent: "I’ve looked up all I can for today on this device. My notes still work, though — here they are.",
    tooDear: "That would take more looking up than I can do at once. Ask a shorter question — for now, my notes:",
  },
  Lr = new Set(
    "a an the and or but if then so of to in on at by for with from into onto about as is are was were be been being am do does did done have has had having it its this that these those there here what which who whom whose when where why how i me my mine you your yours we our us he him his she her they them their can could would should will shall may might must not no yes than too very just also only even more most less much many some any each every all both either neither one two three get got make made use used like way thing things lot please tell explain mean means meant say said know does doesnt dont isnt im ive whats hows really still again help understand question".split(
      " ",
    ),
  ),
  at = (e) =>
    String(e ?? "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
function Er(e) {
  return e.length > 4 && e.endsWith("ies")
    ? `${e.slice(0, -3)}y`
    : e.length > 5 && e.endsWith("ing")
      ? e.slice(0, -3)
      : (e.length > 4 && e.endsWith("ed")) || (e.length > 4 && /(s|x|ch|sh)es$/.test(e))
        ? e.slice(0, -2)
        : e.length > 3 && e.endsWith("s") && !e.endsWith("ss")
          ? e.slice(0, -1)
          : e;
}
const gt = (e) => [
  ...new Set(
    (
      at(e)
        .replace(/['’]s\b/g, "")
        .match(/[a-z0-9]+/g) ?? []
    )
      .filter((t) => t.length > 1 && !Lr.has(t))
      .map(Er),
  ),
];
function _s(e, t) {
  let o = -1,
    n = 0;
  return (
    e.forEach((a, c) => {
      const i = gt(a).filter((s) => t.includes(s)).length;
      i > n && ([o, n] = [c, i]);
    }),
    o
  );
}
const xn = (e, t) => {
  const o = _s(e, t);
  return o < 0 ? null : L(e[o]);
};
function Cr(e) {
  const t = [];
  let o = null;
  const n = (a, c = {}) => {
    const i = L(a);
    i && t.push({ text: i, board: o, ...c });
  };
  (e.steps ?? []).forEach((a, c) => {
    var s;
    if (
      (a.board && (o = L(a.board.title)),
      a.say && n(a.say, { step: c }),
      a.board && n(`${L(a.board.title)}: ${(a.board.lines ?? []).map(L).join(" / ")}`, { step: c, isBoard: !0 }),
      a.check &&
        n(`${a.check.why}`, {
          step: c,
          ask: a.check.ask,
          reveals: (s = a.check.replies) == null ? void 0 : s[a.check.right],
        }),
      a.explain && n(a.explain.model, { step: c, ask: a.explain.ask }),
      a.solve && n(`${a.solve.prompt}`, { step: c, ask: a.solve.prompt }),
      a.lab)
    ) {
      n(a.lab.intro, { step: c });
      for (const r of a.lab.steps ?? []) r.see && n(`${r.do} ${r.see}`, { step: c });
      a.lab.after && n(a.lab.after, { step: c });
    }
    const i = a.phrase ?? a.speak;
    i && n(`${i.text} — ${i.means}`, { step: c });
  });
  for (const a of e.recap ?? []) t.push({ text: L(a), board: null, recap: !0 });
  for (const a of e.words ?? []) t.push({ text: `${a.term}: ${L(a.means)}`, board: null, word: a.term });
  return t;
}
function no(e, t, { avoid: o = null, max: n = 3 } = {}) {
  var i;
  if (!e) return { lines: [], board: null, found: !1 };
  const a = gt(t),
    c = Cr(e).filter((s) => {
      if (!o) return !0;
      if (o.ask && s.ask && at(s.ask) === at(o.ask)) return !1;
      for (const r of o.words ?? [])
        if (r && String(r).trim().length >= 3 && at(s.text).includes(at(r).trim())) return !1;
      return !0;
    });
  if (a.length && c.length) {
    const s = c.map((f) => new Set(gt(f.text))),
      r = new Map();
    for (const f of s) for (const w of f) r.set(w, (r.get(w) ?? 0) + 1);
    const d = c
      .map((f, w) => {
        let m = 0;
        for (const $ of a) s[w].has($) && (m += Math.log(1 + c.length / (r.get($) ?? 1)));
        return (
          f.board && gt(f.board).some(($) => a.includes($)) && (m += 0.3),
          f.isBoard && (m += 0.1),
          { c: f, score: m, i: w }
        );
      })
      .filter((f) => f.score > 0)
      .sort((f, w) => w.score - f.score || f.i - w.i);
    if (d.length) {
      const f = [];
      for (const w of d) {
        if (f.length >= n) break;
        f.some((m) => m.text === w.c.text) || f.push(w.c);
      }
      return (
        f.sort((w, m) => c.indexOf(w) - c.indexOf(m)),
        {
          lines: f.map((w) => w.text),
          board: ((i = f.find((w) => w.board)) == null ? void 0 : i.board) ?? null,
          found: !0,
        }
      );
    }
  }
  return { lines: (e.recap ?? []).slice(0, n).map(L), board: null, found: !1 };
}
function qr(e, t) {
  if (!e) return "Pick a lesson at the top, and I’ll tell you what it says about that.";
  const o = no(e, t);
  return o.found
    ? `Here’s what the lesson says about that:

${o.lines.join(`

`)}${
        o.board
          ? `

(It’s on the board “${o.board}”.)`
          : ""
      }`
    : `The lesson doesn’t speak to that directly. Here’s the heart of it:

${o.lines.join(`

`)}`;
}
function Zo(e) {
  var s;
  if (!e) return [];
  const t = [{ id: "goals", kind: "goals", title: "What this lesson is for", lines: (e.goals ?? []).map(L) }];
  let o = null,
    n = 0,
    a = 0,
    c = 0,
    i = 0;
  return (
    (e.steps ?? []).forEach((r, d) => {
      (r.board &&
        (o && (o.to = d),
        (o = {
          id: `b:${n++}`,
          kind: "board",
          title: L(r.board.title),
          lines: (r.board.lines ?? []).map(L),
          code: r.board.code ?? "",
          said: [],
          at: d,
          to: (e.steps ?? []).length,
        }),
        t.push(o)),
        r.say && o && o.said.push(L(r.say)),
        r.solve && t.push({ id: `s:${a++}`, kind: "solve", ...r.solve, title: L(r.solve.title) }),
        r.explain &&
          t.push({
            id: `e:${c++}`,
            kind: "explain",
            ask: r.explain.ask,
            model: r.explain.model,
            title: "Explain it",
          }),
        r.lab && t.push({ id: `l:${i++}`, kind: "lab", ...r.lab, title: L(r.lab.title) }));
    }),
    (s = e.words) != null &&
      s.length &&
      t.push({ id: "words", kind: "words", title: "The words", words: e.words }),
    t.push({ id: "recap", kind: "recap", title: "What to remember", lines: (e.recap ?? []).map(L) }),
    t
  );
}
function Ar(e) {
  var t, o;
  switch (e == null ? void 0 : e.kind) {
    case "goals":
      return `The lesson's goals: ${e.lines.join("; ")}.`;
    case "board":
      return `The board "${e.title}": ${e.lines.join(" / ")}${
        e.code
          ? `
Code on it:
${e.code}`
          : ""
      }${
        (t = e.said) != null && t.length
          ? `
What the professor said with it: ${e.said.join(" ")}`
          : ""
      }`;
    case "solve":
      return `The worked problem "${e.title}": ${L(e.prompt)} The answer: ${Ys(e)}. The solution: ${L(e.solution)}`;
    case "explain":
      return `The question "${L(e.ask)}", whose good answer is: ${L(e.model)}`;
    case "lab":
      return `The lab "${e.title}": ${L(e.intro)} ${(e.steps ?? []).map((n) => `${L(n.do)} → ${L(n.see ?? n.ask ?? "")}`).join("; ")}${e.after ? ` ${L(e.after)}` : ""}`;
    case "words":
      return `The lesson's words: ${e.words.map((n) => `${n.term} — ${L(n.means)}`).join("; ")}.`;
    case "recap":
      return `The lesson's recap: ${e.lines.join(" ")}`;
    case "check":
    case "pick":
      return `The question "${L(e.ask)}" — its replies: ${(e.replies ?? []).map((n, a) => `${String.fromCharCode(65 + a)}. ${n}`).join("; ")}. The right one: "${L((o = e.replies) == null ? void 0 : o[e.right])}". Why: ${L(e.why)}`;
    default:
      return L((e == null ? void 0 : e.ask) ?? (e == null ? void 0 : e.title) ?? "");
  }
}
function Ir(e, t = null) {
  var o, n, a, c, i;
  switch (e == null ? void 0 : e.kind) {
    case "goals":
      return `In short, this is what the lesson comes to:

${((t == null ? void 0 : t.recap) ?? e.lines).map(L).join(`

`)}`;
    case "board": {
      const s = `${e.title} ${e.lines.join(" ")} ${(e.said ?? []).join(" ")}`,
        r = gt(s),
        d = [],
        f = xn((t == null ? void 0 : t.recap) ?? [], r);
      (f && d.push(`In one line: ${f}`),
        e.lines.length > 1 &&
          d.push(`Step by step:
${e.lines.map((E, A) => `${A + 1}. ${E}`).join(`
`)}`));
      const w = ((t == null ? void 0 : t.words) ?? []).find((E) => at(s).includes(at(E.term)));
      w && d.push(`The word to know: ${w.term} — ${L(w.means)}`);
      const m = (t == null ? void 0 : t.steps) ?? [],
        $ = Number.isInteger(e.at)
          ? (o = m.slice(e.at, e.to).find((E) => E.check)) == null
            ? void 0
            : o.check
          : null,
        g = m.filter((E) => E.check).map((E) => E.check),
        S =
          $ ??
          g[
            _s(
              g.map((E) => `${E.ask} ${E.why}`),
              r,
            )
          ];
      return (
        S &&
          d.push(
            `A question on it: ${L(S.ask)} The answer is “${L((n = S.replies) == null ? void 0 : n[S.right])}”: ${L(S.why)}`,
          ),
        d.length || d.push((a = e.said) != null && a.length ? e.said.join(" ") : e.lines.join(". ")),
        d.join(`

`)
      );
    }
    case "solve":
      return `Here’s how it goes, a step at a time:

${(e.hints ?? []).map((s, r) => `${r + 1}. ${L(s)}`).join(`
`)}

${L(e.solution)}`;
    case "explain": {
      const s = xn((t == null ? void 0 : t.recap) ?? [], gt(`${e.ask} ${e.model}`));
      return `One good way to put it: ${L(e.model)}${
        s
          ? `

And the lesson’s own summary: ${s}`
          : ""
      }`;
    }
    case "lab": {
      const s = xn((t == null ? void 0 : t.recap) ?? [], gt(`${e.title} ${e.intro ?? ""} ${e.after ?? ""}`)),
        r = (e.steps ?? []).filter((d) => d.see).map((d) => L(d.see));
      return `What it showed: ${r.length ? r.join(" ") : L(e.after ?? e.intro ?? "")}${
        e.after && r.length
          ? `

${L(e.after)}`
          : ""
      }${
        s
          ? `

The point of it: ${s}`
          : ""
      }`;
    }
    case "words":
      return e.words.map((s) => {
        const r = ((t == null ? void 0 : t.steps) ?? []).find((d) => d.say && at(d.say).includes(at(s.term)));
        return `${s.term} — ${L(s.means)}${
          r
            ? `
As the lesson used it: “${L(r.say)}”`
            : ""
        }`;
      }).join(`

`);
    case "recap":
      return `What it all adds up to — by now you can:

${((t == null ? void 0 : t.goals) ?? e.lines).map(L).join(`

`)}`;
    case "check":
      return e.why ? L(e.why) : `The answer is “${L((c = e.replies) == null ? void 0 : c[e.right])}”.`;
    case "pick": {
      const s = t ? no(t, e.ask, { avoid: { ask: e.ask }, max: 2 }).lines : [];
      return s.length
        ? `Here’s what the lesson says around it:

${s.join(`

`)}`
        : e.why
          ? L(e.why)
          : `The answer is “${L((i = e.replies) == null ? void 0 : i[e.right])}”.`;
    }
    case "solve-item":
      return L(e.solution ?? "");
    default:
      return e != null && e.why
        ? L(e.why)
        : e != null && e.solution
          ? L(e.solution)
          : e != null && e.means
            ? `${e.term}: ${L(e.means)}`
            : "";
  }
}
function Gs(e) {
  let t = String(e ?? "").trim(),
    o = null;
  const n = t.match(/\(?\s*(Answers?|Check|Key):\s*([^()]*)\)?\s*$/i);
  n && n.index > 0 && ((o = L(`${n[1]}: ${n[2]}`).replace(/\)$/, "")), (t = t.slice(0, n.index).trim()));
  const a = t
      .split(/\n+|(?:^|\s)(?=\d+[.)]\s)/)
      .map((s) => s.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "").trim())
      .filter(Boolean),
    c = /\b(?:e\.g|i\.e|etc|vs|Mr|Mrs|Ms|Dr|Prof|St|U\.S|a\.m|p\.m|No|approx|min|max|cf)\.$/i,
    i = [];
  for (const s of a) {
    const r = s.split(new RegExp('(?<=[.!?])\\s+(?=[A-Z“"(¿¡])'));
    let d = "";
    for (const f of r)
      ((d = d ? `${d} ${f}` : f),
        !c.test(d) &&
          (d.length < 28 && i.length ? (i[i.length - 1] = `${i[i.length - 1]} ${d}`) : i.push(d), (d = "")));
    d && i.push(d);
  }
  return { steps: i.map(L).filter(Boolean), answers: o };
}
const jr = (e) => {
  var t, o;
  return (
    (e == null ? void 0 : e.hints) ??
    ((t = e == null ? void 0 : e.solve) == null ? void 0 : t.hints) ??
    ((o = e == null ? void 0 : e.translate) != null && o.hint
      ? [e.translate.hint]
      : e != null && e.hint
        ? [e.hint]
        : [])
  );
};
function Vs(e, t = null, { reveal: o = !0 } = {}) {
  var i, s, r, d, f, w, m;
  if ((e == null ? void 0 : e.kind) === "homework" || (e != null && e.deed && e != null && e.how)) {
    const { steps: $, answers: g } = Gs(e.how);
    return [
      ...$.map((S, E) => `Step ${E + 1} of ${$.length}: ${S}`),
      ...(e.link ? [`This page helps with it: ${e.link}`] : []),
      ...(g ? [`To check yourself — ${g}`] : []),
    ];
  }
  const n = jr(e).map(L),
    a = (e == null ? void 0 : e.solution) ?? ((i = e == null ? void 0 : e.solve) == null ? void 0 : i.solution),
    c =
      ((r = (s = e == null ? void 0 : e.translate) == null ? void 0 : s.accept) == null ? void 0 : r[0]) ??
      ((d = e == null ? void 0 : e.accept) == null ? void 0 : d[0]);
  if (!o && !((f = e == null ? void 0 : e.replies) != null && f.length) && (a || c)) {
    const $ =
      (e == null ? void 0 : e.kind) === "translate" || (c && !(e != null && e.solve))
        ? "“Show the answer”"
        : "“Show me how”";
    return [
      ...n,
      `That’s every hint I have for this one. The whole way through is under ${$} — look it over, then try the next one yourself.`,
    ];
  }
  if (a) return [...n, `Here’s the whole way through: ${L(a)}`];
  if (c && !((w = e == null ? void 0 : e.replies) != null && w.length)) return [...n, `One right answer: ${c}`];
  if ((m = e == null ? void 0 : e.replies) != null && m.length) {
    const $ = e.replies[e.right],
      g = t ? no(t, e.term ?? e.ask, { avoid: { ask: e.ask, words: [$] }, max: 1 }) : null;
    n.push(
      g != null && g.found && g.lines[0]
        ? `Look back at this part of the lesson: ${g.lines[0]}`
        : "Read the question once more, slowly: what is it really asking for?",
    );
    const S = e.replies.map((E, A) => A).filter((E) => E !== e.right);
    for (const E of S.slice(0, Math.max(0, e.replies.length - 2))) n.push(`It isn’t “${L(e.replies[E])}”.`);
  }
  return n;
}
const Nr = "That’s all the help I have for this one. Go with your best answer — then we’ll look at why.",
  oo = (e) => (typeof e == "number" && Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0);
function Hr(e, t = 0, o = null, { reveal: n = !0 } = {}) {
  const a = oo(t),
    c = Vs(e, o, { reveal: n });
  return a < c.length
    ? { text: c[a], given: a + 1, done: a + 1 >= c.length }
    : {
        text:
          e != null && e.deed && e != null && e.how
            ? "That’s the whole of it. Do it once, and write down what happened."
            : Nr,
        given: a,
        done: !0,
      };
}
function Mr(e) {
  var o, n;
  let t = 0;
  return (
    ((o = e.checks) == null ? void 0 : o.tries) >= 2 &&
      e.checks.right / e.checks.tries < 0.75 &&
      (t += 1 - e.checks.right / e.checks.tries),
    ((n = e.homework) == null ? void 0 : n.of) > 0 &&
      e.homework.best / e.homework.of < 0.8 &&
      (t += 1 - e.homework.best / e.homework.of),
    e.misses > 0 && (t += Math.min(1, e.misses * 0.25)),
    e.practice > 0 && (t += Math.max(0.3, 0.8 - 0.15 * (e.practice - 1))),
    t
  );
}
function Js(e, t = null) {
  var f, w;
  const o = (e == null ? void 0 : e.lessons) ?? [],
    n = o.filter((m) => m.heard),
    a = o.filter((m) => !m.heard),
    c = n
      .map((m) => ({ l: m, w: Mr(m) }))
      .filter((m) => m.w > 0.2)
      .sort((m, $) => $.w - m.w || m.l.n - $.l.n)
      .slice(0, 3)
      .map((m) => m.l),
    i = (m) => `lesson ${m.n}, “${m.title}”`,
    s = [];
  if (!n.length)
    return (
      s.push(
        `The final test covers the whole class, and you haven’t heard a lesson of it yet. Start with ${a[0] ? i(a[0]) : "its first lesson"}${t != null && t.code ? ` in ${t.code}` : ""}.`,
      ),
      {
        text: s.join(`

`),
        lessons: a.slice(0, 1).map((m) => m.id),
      }
    );
  (a.length &&
    s.push(
      `First, hear the rest: ${a.length} ${a.length === 1 ? "lesson is" : "lessons are"} still to come, starting with ${i(a[0])}. The test covers all of them.`,
    ),
    c.length
      ? s.push(
          `Go over ${c.length === 1 ? "this one" : "these"} again: ${c.map(i).join("; ")}. ${c.length === 1 ? "It’s" : "They’re"} where your answers slipped most.`,
        )
      : s.push(
          "Nothing you’ve done stands out as weak. Read each lesson’s recap once more — that’s the heart of the test.",
        ));
  const r = (e == null ? void 0 : e.last) ?? (e == null ? void 0 : e.practice),
    d = (r == null ? void 0 : r.of) > 0 ? At(r.of) : ((e == null ? void 0 : e.pass) ?? null);
  return (
    !((f = e == null ? void 0 : e.practice) != null && f.tries) && !(e != null && e.last)
      ? s.push(
          "Then take a practice test here: it’s drawn from the lessons you’ve heard, and it never counts as the real one.",
        )
      : r && d && r.best !== void 0 && r.best < d
        ? s.push(
            `Your best practice so far is ${r.best} of ${r.of}; ${d} passes. Go over the lessons above and try another — aim for ${d}.`,
          )
        : r && d && (r.right ?? r.best) < d
          ? s.push(
              `That practice was ${r.right} of ${r.of}; ${d} passes. Go over the lessons above and try another.`,
            )
          : r &&
            s.push(
              `Your practice is at a passing score. When the lessons above feel easy, you’re ready for the real test${t != null && t.room ? " in your professor’s room" : ""}.`,
            ),
    (w = e == null ? void 0 : e.test) != null &&
      w.passed &&
      s.push("You’ve already passed the real test — this is all for keeping it fresh."),
    {
      text: s.join(`

`),
      lessons: [...a.slice(0, 1), ...c].map((m) => m.id),
    }
  );
}
function Pr(e) {
  var a, c, i, s, r, d, f;
  const t = ((e == null ? void 0 : e.lessons) ?? []).map((w) => {
      var $, g;
      const m = [w.heard ? "heard" : "not heard yet"];
      return (
        ($ = w.checks) != null &&
          $.tries &&
          m.push(`quick checks ${w.checks.right} of ${w.checks.tries} right the first time`),
        (g = w.homework) != null && g.of && m.push(`homework best ${w.homework.best} of ${w.homework.of}`),
        w.misses && m.push(`${w.misses} study cards missed`),
        w.practice && m.push("missed questions on it in the practice test just handed in"),
        `${w.n}. "${w.title}": ${m.join(", ")}`
      );
    }),
    o = e == null ? void 0 : e.test,
    n = e == null ? void 0 : e.practice;
  return [
    `His record, lesson by lesson:
${t.join(`
`)}`,
    o != null && o.tries
      ? `The real final test: ${o.passed ? "passed" : "not passed yet"}, best ${o.best} of ${o.of}, ${o.tries} ${o.tries === 1 ? "try" : "tries"}.`
      : "The real final test: not taken yet.",
    n != null && n.tries
      ? `Practice tests here: best ${n.best} of ${n.of}, ${n.tries} ${n.tries === 1 ? "try" : "tries"}.`
      : "Practice tests here: none yet.",
    e != null && e.last
      ? `The practice test he just handed in: ${e.last.right} of ${e.last.of} (${e.last.passed ? "a passing score" : "short of a pass"}).`
      : "",
    (a = e == null ? void 0 : e.last) != null && a.of
      ? `That practice test passes at ${At(e.last.of)} right of ${e.last.of}.`
      : "",
    `The real final test is ${((i = (c = Me.school) == null ? void 0 : c.test) == null ? void 0 : i.questions) ?? 12} questions, ${((r = (s = Me.school) == null ? void 0 : s.test) == null ? void 0 : r.pass) ?? At(((f = (d = Me.school) == null ? void 0 : d.test) == null ? void 0 : f.questions) ?? 12)} right to pass, taken in the professor's room.`,
  ].filter(Boolean).join(`
`);
}
function Or(e) {
  var o, n, a;
  if (!e) return "";
  const t = [];
  return (
    e.heard
      ? t.push(`He heard this lesson in class on ${e.heard}.`)
      : t.push("He has not heard this lesson in class yet."),
    (o = e.checks) != null &&
      o.tries &&
      t.push(`Its quick checks: ${e.checks.right} of ${e.checks.tries} right the first time.`),
    (n = e.homework) != null && n.of && t.push(`Its homework set: best ${e.homework.best} of ${e.homework.of}.`),
    (a = e.test) != null &&
      a.tries &&
      t.push(
        `The class's final test: ${e.test.passed ? "passed" : "not passed yet"} (best ${e.test.best} of ${e.test.of}).`,
      ),
    e.work &&
      t.push(`His work so far:
"""
${String(e.work).slice(0, 6e3)}
"""`),
    `What he has done:
${t.join(" ")}`
  );
}
const so = ({ tutor: e, prof: t, cls: o, lesson: n }) =>
    [zs({ tutor: e, prof: t, cls: o }), Tr(n, o, { prof: t })].filter(Boolean).join(`

`),
  un = (e, t) => (e.text ? e : { text: null, why: e.why, written: t }),
  Wr = (e) =>
    (Array.isArray(e) ? e : [])
      .filter((t) => t && typeof t == "object")
      .slice(-Ge().turns)
      .flatMap((t) => [
        { role: "user", content: String(t.q ?? "") },
        { role: "assistant", content: String(t.a ?? "") },
      ]);
async function Dr({
  tutor: e,
  prof: t = null,
  cls: o,
  lesson: n = null,
  question: a,
  history: c = [],
  mine: i = null,
}) {
  const s = L(a).slice(0, Ds);
  if (!s) return { text: null, why: "blank", written: "" };
  const r = t ?? vt(o),
    d = qr(n, s),
    f = [Or(i), `His question: ${s}`].filter(Boolean).join(`

`),
    w = await dn(so({ tutor: e, prof: r, cls: o, lesson: n }), [...Wr(c), { role: "user", content: f }]);
  return un(w, d);
}
async function Qs({ tutor: e, prof: t = null, cls: o, lesson: n = null, part: a }) {
  const c = t ?? vt(o),
    i = Ir(a, n),
    s = `Explain this part of the lesson another way, with one new example of your own. Two to five sentences.

${Ar(a)}`,
    r = await dn(so({ tutor: e, prof: c, cls: o, lesson: n }), [{ role: "user", content: s }]);
  return un(r, i);
}
async function Xs({
  tutor: e,
  prof: t = null,
  cls: o,
  lesson: n = null,
  task: a,
  given: c = 0,
  answer: i = null,
  reveal: s = !0,
}) {
  var h, K, H, D, M;
  const r = t ?? vt(o),
    d = oo(c),
    f = Hr(a, d, n, { reveal: s }),
    w =
      (a == null ? void 0 : a.kind) === "homework" ||
      ((a == null ? void 0 : a.deed) && (a == null ? void 0 : a.how)),
    m = Vs(a, n, { reveal: s }).slice(0, d),
    $ = L(i ?? "").slice(0, Ds),
    g = w
      ? ""
      : (a != null && a.solution) || ((h = a == null ? void 0 : a.solve) != null && h.solution)
        ? `For your eyes only — do not hand it to him: the worked solution is ${L(a.solution ?? a.solve.solution)}`
        : (K = a == null ? void 0 : a.replies) != null && K.length
          ? `For your eyes only — do not tell him: the right reply is "${L(a.replies[a.right])}"${a.why ? ` (${L(a.why)})` : ""}.`
          : (D = (H = a == null ? void 0 : a.translate) == null ? void 0 : H.accept) != null && D[0]
            ? `For your eyes only: one right answer is "${a.translate.accept[0]}".`
            : "",
    E = [
      w
        ? `He is working on this lesson's real-life homework: "${L(a.deed)}". How it goes: ${L(a.how)}`
        : `He is working on this practice question: ${Rr(a)}`,
      $
        ? (M = a == null ? void 0 : a.replies) != null && M.length
          ? `He chose: "${$}".`
          : `What he has written so far: "${$}"`
        : "",
      m.length
        ? `He has had ${m.length} ${m.length === 1 ? "hint" : "hints"} so far: ${m.map(L).join(" | ")}`
        : "He has had no hints yet.",
      g,
      w
        ? "Give him the next small step only — the one thing to do now — in one to three sentences. It is his to do: never do it for him."
        : `Give him the next hint only — one small step, never the answer — in one to three sentences.${s ? "" : " Never give him the answer itself, even if he asks for it: the set’s own button works it through, and counts it missed."}`,
    ].filter(Boolean).join(`

`),
    A = await dn(so({ tutor: e, prof: r, cls: o, lesson: n }), [{ role: "user", content: E }]);
  return un(A, f.text);
}
function Rr(e) {
  var t, o, n;
  return (t = e == null ? void 0 : e.replies) != null && t.length
    ? `"${L(e.ask)}" — its replies: ${e.replies.map((a, c) => `${String.fromCharCode(65 + c)}. ${a}`).join("; ")}`
    : `"${L((e == null ? void 0 : e.ask) ?? ((o = e == null ? void 0 : e.solve) == null ? void 0 : o.prompt) ?? ((n = e == null ? void 0 : e.translate) == null ? void 0 : n.ask) ?? "")}"`;
}
function Br(e) {
  for (const o of [e == null ? void 0 : e.from, e == null ? void 0 : e.lessonId, e == null ? void 0 : e.lesson])
    if (typeof o == "string" && we(o)) return we(o);
  const t = String((e == null ? void 0 : e.id) ?? "").match(/^[a-z]:([a-z0-9]+-\d+):/);
  return t ? we(t[1]) : null;
}
function Yr(e) {
  var t;
  if ((e == null ? void 0 : e.kind) === "solve" || (e != null && e.solve)) {
    const o = e.solve ?? e;
    return {
      kind: "solve",
      title: o.title ?? e.title ?? e.ask ?? "The problem",
      prompt: o.prompt ?? e.ask ?? "",
      answer: o.answer,
      unit: o.unit ?? e.unit,
      hints: o.hints ?? e.hints ?? [],
      solution: o.solution ?? e.solution ?? "",
    };
  }
  return (t = e == null ? void 0 : e.replies) != null && t.length
    ? { kind: "pick", ask: e.ask, replies: e.replies, right: e.right, why: e.why }
    : { ...e, kind: (e == null ? void 0 : e.kind) ?? "item" };
}
function zr({ tutor: e, prof: t = () => null, cls: o = () => null, lesson: n = () => null } = {}) {
  const a = new Map(),
    c = (r) => {
      var d;
      return String(
        (r == null ? void 0 : r.id) ??
          (r == null ? void 0 : r.ask) ??
          ((d = r == null ? void 0 : r.solve) == null ? void 0 : d.prompt) ??
          "",
      );
    },
    i = (r) =>
      r.text
        ? { text: r.text, cents: r.cents }
        : { text: null, why: r.why, written: r.written, said: nt[r.why] ?? nt.error },
    s = (r) => Br(r) ?? n();
  return {
    name: e.short,
    async hint(r, d = null) {
      const f = c(r),
        w = typeof d == "number" && Number.isFinite(d) ? oo(d) : (a.get(f) ?? 0);
      a.set(f, w + 1);
      const m =
          typeof d == "string"
            ? d
            : typeof (r == null ? void 0 : r.typed) == "string"
              ? r.typed
              : typeof (r == null ? void 0 : r.chose) == "string"
                ? r.chose
                : null,
        $ = await Xs({ tutor: e, prof: t(), cls: o(), lesson: s(r), task: r, given: w, answer: m, reveal: !1 });
      return i($);
    },
    async explain(r) {
      const d = await Qs({ tutor: e, prof: t(), cls: o(), lesson: s(r), part: Yr(r) });
      return i(d);
    },
  };
}
const wt = (e) =>
    String(e ?? "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim(),
  Ct = 5,
  Fr = (e) => va(e);
function es(e, t) {
  var c;
  if (!e) return [];
  const o = new Set(Fr(t) ? an(t).map((i) => Lo(i.ask)) : []),
    n = [],
    a = (i) => {
      var s;
      return (
        ((s = i.replies) == null ? void 0 : s.length) >= 2 &&
        Number.isInteger(i.right) &&
        i.right >= 0 &&
        i.right < i.replies.length &&
        !o.has(Lo(i.ask)) &&
        !n.some((r) => wt(r.ask) === wt(i.ask)) &&
        n.push(i)
      );
    };
  for (const i of e.steps ?? [])
    i.check && a({ ask: i.check.ask, replies: [...i.check.replies], right: i.check.right, why: i.check.why });
  if (n.length < Ct)
    for (const i of e.steps ?? [])
      (((c = i.lab) == null ? void 0 : c.steps) ?? []).forEach((s, r) => {
        s != null &&
          s.ask &&
          a({
            ask: s.ask,
            replies: [...(s.replies ?? [])],
            right: s.right,
            why: s.why ?? "",
            source: "reading",
            context: Ya(i.lab, r),
          });
      });
  if (n.length < Ct)
    for (const i of e.steps ?? [])
      i.listen &&
        a({
          ask: `“${i.listen.text}” — ${i.listen.ask}`,
          replies: [...i.listen.replies],
          right: i.listen.right,
          why: i.listen.why ?? "",
        });
  if (n.length < Ct) {
    const i = e.words ?? [],
      s = it(t).flatMap((r) => r.words ?? []);
    for (const r of i) {
      if (n.length >= Ct) break;
      const d = [...i, ...s].filter((w) => wt(w.means) !== wt(r.means) && wt(w.term) !== wt(r.term)),
        f = [...new Map(d.map((w) => [wt(w.means), w.means])).values()].slice(0, 3);
      f.length < 2 ||
        a({
          ask: `What does “${r.term}” mean?`,
          replies: [r.means, ...f],
          right: 0,
          why: `${r.term}: ${r.means}`,
        });
    }
  }
  return n;
}
async function Kr({ tutor: e, prof: t = null, cls: o, record: n, lessons: a = [] }) {
  const c = t ?? vt(o),
    i = Js(n, o).text,
    s = [zs({ tutor: e, prof: c, cls: o }), xr(o, a, { prof: c })].join(`

`),
    r = [
      Pr(n),
      "His final test is on the whole class. From his record, name the two or three lessons most worth going over and why, and the first thing to do now. Two to five sentences. You do not know the test’s questions — never pretend to.",
    ].join(`

`),
    d = await dn(s, [{ role: "user", content: r }]);
  return un(d, i);
}
const Ur = 260,
  _r = () =>
    Ea(
      () => import("./notebook-CEtBbURh.js").then((e) => e.a7),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
      import.meta.url,
    ),
  Sn = (e) =>
    !!e &&
    (e.tagName === "TEXTAREA" ||
      (e.tagName === "INPUT" && !/^(button|submit|checkbox|radio)$/i.test(e.type)) ||
      e.isContentEditable),
  ce = (e) =>
    I(e)
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>"),
  Gr = (e, t = "js") => `<pre class="lib-code"><code>${Xa(String(e ?? "").replace(/\n+$/, ""), t)}</code></pre>`,
  Ln = (e) => (e < 0.1 ? "under a tenth of a cent" : `${e.toFixed(2)}¢`),
  dt = (e) =>
    Number(
      String(e ?? "")
        .split("-")
        .pop(),
    ) || 0,
  Vr = (e) => {
    try {
      return new Date(`${e}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    } catch {
      return e;
    }
  },
  ts = (e) =>
    String(e ?? "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
function Jr(e, { cls: t = "", label: o = "" } = {}) {
  var a;
  const n = document.createElement("div");
  ((n.className = "sc-overlay lib-overlay tut-overlay"),
    (n.innerHTML = `<div class="sc-card sc-sheet lib-sheet tut-sheet ${t}" role="dialog" aria-modal="true" aria-label="${I(o)}" tabindex="-1">${e}</div>`),
    n.addEventListener("keydown", (c) => c.stopPropagation()),
    n.addEventListener("keyup", (c) => c.stopPropagation()));
  for (const c of [
    "wheel",
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "dblclick",
    "contextmenu",
  ])
    n.addEventListener(c, (i) => i.stopPropagation());
  (document.body.appendChild(n), document.body.classList.add("talk-held"), (ie.sheet = !0));
  try {
    (a = document.exitPointerLock) == null || a.call(document);
  } catch {}
  return n;
}
function Qr(e, t) {
  (t == null || t(),
    e.remove(),
    document.querySelector(".sc-overlay, .slate-root, [data-slate-root]") ||
      ((ie.sheet = !1), document.getElementById("sc-ask") || document.body.classList.remove("talk-held")));
}
const ns = (e) => {
  const t = document.querySelectorAll(".sc-overlay, .slate-root, [data-slate-root]");
  return t[t.length - 1] === e;
};
function Xr(e, t) {
  const o = (a) => ns(e) && t(a);
  (e.addEventListener("keydown", o), e.addEventListener("keyup", o));
  const n = (a) => {
    if (e.contains(a.target)) return;
    const c = a.target;
    if (c === document.body || c === document.documentElement || c === document || c === window) {
      if (!ns(e)) return;
      (a.stopPropagation(), t(a));
    }
  };
  return (
    window.addEventListener("keydown", n, !0),
    window.addEventListener("keyup", n, !0),
    () => {
      (window.removeEventListener("keydown", n, !0), window.removeEventListener("keyup", n, !0));
    }
  );
}
function Zr(e, t) {
  const { heard: o, plan: n } = to(),
    a = [...o, ...n].filter((c) => {
      var i;
      return ((i = ut(c)) == null ? void 0 : i.id) === e.id;
    });
  return (t && oe(t) && !a.includes(t) && a.unshift(t), a);
}
function os(e, t = null) {
  var r;
  const o = Fe(),
    n = Array.isArray(t == null ? void 0 : t.weak) ? t.weak : [],
    a = Sa(),
    c = it(e).map((d) => {
      var m, $;
      const f = Object.entries(a)
          .filter(([g]) => g.startsWith(`c:${d.id}:`))
          .reduce((g, [, S]) => g + ((S == null ? void 0 : S.miss) ?? 0), 0),
        w = Vt(d.id);
      return {
        id: d.id,
        n: dt(d.id),
        title: d.title,
        recap: d.recap,
        heard: !!((m = o == null ? void 0 : o.done) != null && m[d.id]),
        checks: (($ = o == null ? void 0 : o.checks) == null ? void 0 : $[d.id]) ?? null,
        homework: w != null && w.of ? { best: w.best, of: w.of } : null,
        misses: f,
        practice: n.indexOf(d.id) + 1,
      };
    }),
    i = qn(e),
    s = hs(e);
  return {
    lessons: c,
    test: i
      ? { passed: !!i.passed, best: i.best ?? 0, of: i.of ?? Me.school.test.questions, tries: i.tries ?? 0 }
      : null,
    practice: s ? { best: s.best, of: s.of, tries: s.tries } : null,
    last: t,
    pass: At(((r = Me.school.practice) == null ? void 0 : r.questions) ?? Me.school.test.questions),
  };
}
const el = (e, t) => ts(e).replace(/[.!]+$/, "") === ts(t).replace(/[.!]+$/, "");
function tl(e) {
  const t = So(),
    o = (() => {
      const c = new Date();
      return (c.setDate(c.getDate() + 1), So(c));
    })(),
    n = [],
    a = it(e).filter((c) => {
      var i;
      return Be().includes(c.id) && ((i = c.homework) == null ? void 0 : i.deed);
    });
  for (const [c, i] of [
    [t, La()],
    [o, ds(o)],
  ])
    for (const s of i ?? []) {
      const r = a.find((d) => el(d.homework.deed, s.text));
      r &&
        !n.some((d) => d.lesson.id === r.id) &&
        n.push({ lesson: r, deed: s, day: c === t ? "today" : "tomorrow" });
    }
  return n;
}
let En = null;
async function xl({ tutorId: e, mode: t = "lesson", classId: o = null, lessonId: n = null } = {}) {
  if (En) return;
  const a = Fn(e) ?? Jt[0],
    c = Zr(a, o);
  let i = o && oe(o) ? o : (c[0] ?? null);
  i && (await ft(i));
  const s = {
      tab: ["lesson", "test", "homework", "sheet"].includes(t) ? t : "lesson",
      cid: i,
      lid: n && qe(n) === i && we(n) ? n : null,
      quiz: null,
      steps: {},
      helped: {},
      helping: new Set(),
      last: null,
      plan: null,
      asked: [],
      busy: !1,
      closed: !1,
    },
    r = () => it(s.cid);
  if (!s.lid && s.cid) {
    const m = new Set(Be()),
      $ = mt(s.cid);
    s.lid = [...$].reverse().find((g) => m.has(g)) ?? $[0] ?? null;
  }
  const d = () => oe(s.cid),
    f = () => vt(d()),
    w = () => we(s.lid);
  return new Promise((m) => {
    const $ = Jr(
      `<header class="lib-head tut-head">
         <div class="lib-kicker">A tutor · ${I(a.name)}</div>
         <h2 data-tutor-title></h2>
         <p class="sc-sub" data-tutor-sub></p>
         <div class="tut-pick">
           <label>Class <select data-tutor-class aria-label="Class"></select></label>
           <label data-lesson-pick>Lesson <select data-tutor-lesson aria-label="Lesson"></select></label>
         </div>
         <div class="sc-tabs tut-tabs" role="tablist">
           <button data-tutor-tab="lesson" role="tab">Go over a lesson</button>
           <button data-tutor-tab="test" role="tab">Get ready for the test</button>
           <button data-tutor-tab="homework" role="tab">Homework</button>
           <button data-tutor-tab="sheet" role="tab">Practice sheet</button>
         </div>
       </header>
       <div class="tut-main">
         <div class="sc-body tut-pane" data-tutor-pane></div>
         <aside class="tut-ask" data-tutor-askpanel aria-label="Ask ${I(a.short)}">
           <h3>Ask ${I(a.short)}</h3>
           <p class="tut-ask-hint">Anything about the lesson — no question is too small. ${ot() ? "Hold <b>V</b> (or the button) and speak, or type." : "Type it below."}</p>
           <p class="tut-away" data-tutor-away hidden></p>
           <div class="tut-log" data-tutor-log aria-live="polite"></div>
           <div class="sc-heard" data-tutor-heard></div>
           <div class="tut-ask-row">
             <input type="text" data-tutor-q maxlength="600" placeholder="Type your question…" aria-label="Your question" />
             <button class="sc-btn primary" data-tutor-send>Ask</button>
           </div>
           ${ot() ? '<div class="tut-ask-foot"><button class="sc-btn sc-mic" data-tutor-mic>Hold to talk <kbd>V</kbd></button></div>' : ""}
         </aside>
       </div>
       <div class="sc-foot"><span class="sc-left" data-tutor-said></span><button class="sc-btn primary" data-act="close">Close <kbd>Esc</kbd></button></div>`,
      { cls: "tut-book", label: `${a.name}, a tutor` },
    );
    (($.dataset.tutor = ""), ($.dataset.tutorId = a.id));
    const g = $.querySelector(".tut-sheet"),
      S = (l) => $.querySelector(l),
      E = S("[data-tutor-pane]"),
      A = S("[data-tutor-log]"),
      h = S("[data-tutor-q]"),
      K = S("[data-tutor-heard]"),
      H = S("[data-tutor-askpanel]");
    let D = 0;
    const M = (l) => {
      const y = S("[data-tutor-said]");
      ((y.textContent = l), clearTimeout(D), (D = setTimeout(() => (y.textContent = ""), 6e3)));
    };
    function Ae() {
      var _;
      const l = d();
      S("[data-tutor-title]").textContent = l ? `${l.code} · ${l.title}` : `${a.short}’s table`;
      const y = l ? Gt(Fe(), l.id) : null;
      S("[data-tutor-sub]").textContent = l
        ? `${((_ = f()) == null ? void 0 : _.name) ?? "Its professor"}’s class · ${y.word}`
        : `${a.short} tutors ${a.field}.`;
      const k = S("[data-tutor-class]");
      ((k.innerHTML = c
        .map(
          (J) =>
            `<option value="${I(J)}"${J === s.cid ? " selected" : ""}>${I(`${oe(J).code} · ${oe(J).title}`)}</option>`,
        )
        .join("")),
        (k.disabled = c.length < 2));
      const T = S("[data-tutor-lesson]"),
        P = new Set(Be());
      ((T.innerHTML = r()
        .map(
          (J) =>
            `<option value="${I(J.id)}"${J.id === s.lid ? " selected" : ""}>${P.has(J.id) ? "✓ " : ""}${dt(J.id)}. ${I(J.title)}</option>`,
        )
        .join("")),
        (S("[data-lesson-pick]").hidden = s.tab !== "lesson" || !r().length));
      for (const J of $.querySelectorAll("[data-tutor-tab]")) {
        const le = J.dataset.tutorTab === s.tab;
        (J.classList.toggle("on", le), J.setAttribute("aria-selected", le ? "true" : "false"));
      }
      const B = S("[data-tutor-away]"),
        G = $r();
      ((B.hidden = G),
        (B.textContent = G
          ? ""
          : sn()
            ? `That’s all the looked-up answers for today on this device — ${a.short} answers from the lesson’s own words.`
            : `${a.short} can’t look anything up just now, so the answers come from the lesson’s own words.`));
    }
    const showPractice = tutorPractice({
      root: $, tutor: a, cls: d, lessons: r, heard: Be, homework: Vt, practice: hs, exam: an,
      homeworkSet: Bl, lessonItems: zl, judge: Yl, ask: dn, ready: $r, savePaper: ba, esc: I, cost: Ln,
      hints: (item, lesson) => Vs(item, lesson, { reveal: false }),
    });
    function j(source) {
      Ae();
      showPractice(s.tab === "sheet", source);
      if (s.tab === "sheet") return;
      if (!d()) {
        const { heard: l } = to(),
          y = l
            .filter((k) => {
              var T;
              return ((T = ut(k)) == null ? void 0 : T.id) !== a.id;
            })
            .slice(0, 3);
        E.innerHTML = `<div class="sc-empty"><p>None of your classes are ${I(a.short)}’s yet — ${I(a.short)} tutors ${I(a.field)}.</p>${y.map((k) => `<p>${I(Wn(k))}</p>`).join("")}</div>`;
        return;
      }
      s.tab === "lesson" ? (E.innerHTML = ee()) : s.tab === "test" ? (E.innerHTML = Se()) : (E.innerHTML = se());
    }
    function te(l) {
      const y = `<div class="tut-part-foot"><button class="sc-btn quiet" data-again="${I(l.id)}">Say that another way</button></div><div class="tut-again" data-again-out="${I(l.id)}" hidden></div>`;
      if (l.kind === "goals" || l.kind === "recap")
        return `<div class="lib-box tut-part" data-part="${I(l.id)}"><div class="lib-box-head">${l.kind === "goals" ? "By the end of it you can" : "What to remember"}</div><ul class="lib-recap">${l.lines.map((k) => `<li>${ce(k)}</li>`).join("")}</ul>${y}</div>`;
      if (l.kind === "board")
        return `<div class="tut-part tut-boardpart" data-part="${I(l.id)}">
          <div class="lib-board"><h3>${ce(l.title)}</h3>${l.lines.length ? `<ul>${l.lines.map((k) => `<li>${ce(k)}</li>`).join("")}</ul>` : ""}${l.code ? Gr(l.code, /^\s*</.test(l.code) ? "web" : "js") : ""}</div>
          ${l.said.map((k) => `<p class="lib-prose">${ce(k)}</p>`).join("")}${y}</div>`;
      if (l.kind === "solve") {
        const k = `${typeof l.answer == "number" ? l.answer.toLocaleString("en-US", { maximumFractionDigits: 6 }) : (l.answer ?? "")}${l.unit ? ` ${l.unit}` : ""}`;
        return `<div class="lib-box lib-solve tut-part" data-part="${I(l.id)}"><div class="lib-box-head">A worked problem</div><h4>${I(l.title)}</h4><div class="lib-prompt">${Ce(l.prompt)}</div>
          ${(l.hints ?? []).map((T, P) => `<details><summary>Hint ${P + 1}</summary><p>${ce(T)}</p></details>`).join("")}
          <details><summary>Show the answer</summary><p><b>${I(k)}</b></p>${l.solution ? `<p>${ce(l.solution)}</p>` : ""}</details>${y}</div>`;
      }
      if (l.kind === "explain")
        return `<div class="lib-box lib-think tut-part" data-part="${I(l.id)}"><div class="lib-box-head">Explain it</div><p class="lib-ask">${ce(l.ask)}</p><details><summary>A good answer</summary><p>${ce(l.model)}</p></details>${y}</div>`;
      if (l.kind === "lab") {
        const k = (l.steps ?? [])
          .map((T) => {
            var P;
            return T.ask
              ? `<li><b>${ce(T.do)}</b> ${ce(T.ask)} <details><summary>The reading</summary><p>${ce(((P = T.replies) == null ? void 0 : P[T.right]) ?? "")}${T.why ? ` — ${ce(T.why)}` : ""}</p></details></li>`
              : `<li><b>${ce(T.do)}</b> ${ce(T.see ?? "")}</li>`;
          })
          .join("");
        return `<div class="lib-box lib-lab tut-part" data-part="${I(l.id)}"><div class="lib-box-head">The lab</div><h4>${I(l.title)}</h4>${l.intro ? `<p class="lib-prose">${ce(l.intro)}</p>` : ""}<ol class="lib-lab-steps">${k}</ol>${l.after ? `<p class="lib-prose">${ce(l.after)}</p>` : ""}${y}</div>`;
      }
      return l.kind === "words"
        ? `<div class="lib-box tut-part" data-part="${I(l.id)}"><div class="lib-box-head">The words</div><dl class="sc-gloss lib-words">${l.words.map((k) => `<dt>${ce(k.term)}${k.say ? ` <i class="lib-say">${I(k.say)}</i>` : ""}</dt><dd>${I(k.means)}</dd>`).join("")}</dl>${y}</div>`
        : "";
    }
    function ee() {
      var P, B;
      const l = w();
      if (!l) return '<p class="sc-empty">This class’s lessons aren’t on the shelf yet.</p>';
      const y = dt(l.id),
        k = (B = (P = Fe()) == null ? void 0 : P.done) == null ? void 0 : B[l.id],
        T = zn[Yn(s.cid, y)];
      return `<p class="lib-meta">Lesson ${y} of ${mt(s.cid).length}${T ? ` · ${I(T)}` : ""} · ${k ? `✓ heard in class (${I(Vr(k))})` : "not heard in class yet — going over it ahead is fine"}</p>
        <h3 class="tut-lesson-title">${I(l.title)}</h3>
        ${Zo(l).map(te).join("")}
        <div class="lib-box tut-quiz" data-tutor-quiz>${X()}</div>`;
    }
    function X() {
      var P;
      const l = s.quiz;
      if (!l) {
        const B = Math.min(Ct, es(w(), s.cid).length);
        return `<div class="lib-box-head">Quiz me</div><p>${B ? `${B} quick questions from this lesson, one at a time, each with the reason after it. Just practice: nothing is kept.` : "This lesson has no quick questions to quiz you on."}</p>${B ? '<button class="sc-btn primary" data-act="quiz">Quiz me</button>' : ""}`;
      }
      if (l.at >= l.items.length)
        return `<div class="lib-box-head">Quiz me</div><p class="lib-score" data-quiz-score>${l.right} of ${l.items.length} right.</p><p>${l.right === l.items.length ? "Every one. You know this lesson." : l.right >= l.items.length - 1 ? "Nearly all — look once more at the one you missed." : "Go over the boards above once more, then quiz yourself again."}</p><button class="sc-btn primary" data-act="quiz-again">Quiz me again</button>`;
      const y = l.items[l.at],
        k = l.picked,
        T = (P = l.pool[y.from]) == null ? void 0 : P.context;
      return `<div class="lib-box-head">Quiz me · question ${l.at + 1} of ${l.items.length}</div>
        <div class="lib-pips">${l.items.map((B, G) => `<i class="${G < l.at ? (l.marks[G] ? "ok" : "miss") : G === l.at ? "on" : ""}"></i>`).join("")}</div>
        ${T ? `<div class="hw-context" data-quiz-lab><span class="hw-context-head">In the lab · ${ce(T.title)}</span>${T.lines.map((B) => `<p>${ce(B)}</p>`).join("")}</div>` : ""}
        <p class="lib-ask">${ce(y.ask)}</p>
        <div class="lib-replies">${y.replies.map((B, G) => `<button class="lib-reply${k === null ? "" : G === y.right ? " right" : G === k ? " wrong" : ""}" data-quiz-pick="${G}"${k !== null ? " disabled" : ""}><span class="lib-reply-n">${G + 1}</span>${ce(B)}</button>`).join("")}</div>
        ${k !== null ? `<p class="lib-why"><b>${k === y.right ? "Right." : "Not quite."}</b> ${ce(y.why || "")}</p><button class="sc-btn primary" data-act="quiz-next">${l.at + 1 < l.items.length ? "Next" : "See how I did"} <kbd>Enter</kbd></button>` : ""}`;
    }
    const Q = () => {
      const l = S("[data-tutor-quiz]");
      l && (l.innerHTML = X());
    };
    function xe() {
      var k;
      const l = es(w(), s.cid),
        y = ss(l, { questions: Ct });
      ((s.quiz = { pool: l, items: y.items, at: 0, right: 0, picked: null, marks: [] }),
        Q(),
        (k = S("[data-tutor-quiz]")) == null || k.scrollIntoView({ block: "nearest" }));
    }
    function de(l) {
      var T;
      const y = s.quiz;
      if (!y || y.at >= y.items.length || y.picked !== null || !(l >= 0 && l < y.items[y.at].replies.length))
        return;
      y.picked = l;
      const k = l === y.items[y.at].right;
      ((y.marks[y.at] = k),
        k && y.right++,
        Q(),
        (T = S('[data-act="quiz-next"]')) == null || T.focus({ preventScroll: !0 }));
    }
    function Z() {
      const l = s.quiz;
      !l || l.picked === null || (l.at++, (l.picked = null), Q());
    }
    function Se() {
      var le, O;
      const l = d(),
        y = Gt(Fe(), l.id),
        k = qn(l.id),
        T = hs(l.id),
        P = os(l.id, s.last),
        B = new Set(Js(P, l).lessons),
        G = P.lessons.some((V) => V.heard),
        _ =
          G && za(l.id, { lessons: r(), heard: Be().filter((V) => qe(V) === l.id), exam: an(l.id) }).length >= Fa,
        J = ((le = Me.school.practice) == null ? void 0 : le.questions) ?? Me.school.test.questions;
      return `<h3 class="tut-lesson-title">Getting ready for the ${I(l.code)} final test</h3>
        <dl class="tut-record" data-tutor-record>
          <dt>Lessons heard</dt><dd data-rec-heard>${y.heard} of ${y.lessons}</dd>
          <dt>The final test</dt><dd data-rec-test>${k != null && k.tries ? `${k.passed ? "passed ✓ — " : ""}best ${k.best ?? 0} of ${k.of ?? J}, ${k.tries} ${k.tries === 1 ? "try" : "tries"}` : "not taken yet"} <span class="tut-small">(taken seated, in ${I(((O = f()) == null ? void 0 : O.short) ?? "the professor")}’s room)</span></dd>
          <dt>Practice tests here</dt><dd data-rec-practice>${T != null && T.tries ? `best ${T.best} of ${T.of}, ${T.tries} ${T.tries === 1 ? "try" : "tries"}` : "none yet"}</dd>
        </dl>
        ${s.last ? `<p class="tut-result" data-tutor-practice-result>That practice test: <b>${s.last.right} of ${s.last.of}</b> — ${s.last.passed ? "a passing score." : `${At(s.last.of)} would pass. Not yet.`}</p>` : ""}
        <p class="sc-note">A practice test is up to ${J} questions drawn from the lessons you’ve heard — never from the final test — and it never counts as the real one.</p>
        <div class="tut-row"><button class="sc-btn primary" data-act="practice"${_ ? "" : " disabled"}>Take a practice test</button><button class="sc-btn" data-act="plan">What should I go over?</button></div>
        ${_ ? "" : `<p class="tut-small" data-practice-wait>Hear ${G ? "a few more lessons" : "a lesson"} of this class first: the practice test is drawn from the lessons you’ve heard.</p>`}
        ${T?.questionIds?.length ? '<button class="sc-btn" data-sheet-source="test">Make a sheet from my last practice test</button>' : ""}
        <div class="tut-plan" data-tutor-plan>${s.plan ?? ""}</div>
        <h4 class="tut-h4">Lesson by lesson</h4>
        <table class="tut-lessons"><tbody>${P.lessons
          .map((V) => {
            var pe;
            return `<tr class="${V.heard ? "heard" : ""}${B.has(V.id) ? " weak" : ""}"><td class="n">${V.n}</td><td>${I(V.title)}${B.has(V.id) ? ' <span class="lib-tag next">go over</span>' : ""}</td><td class="s">${V.heard ? "✓ heard" : "—"}</td><td class="s">${(pe = V.checks) != null && pe.tries ? `checks ${V.checks.right}/${V.checks.tries}` : ""}</td><td class="s">${V.homework ? `homework ${V.homework.best}/${V.homework.of}` : ""}</td></tr>`;
          })
          .join("")}</tbody></table>`;
    }
    function se() {
      var le;
      const l = d(),
        y = xa(),
        k = Cn().filter((O) => qe(O) === l.id && we(O)),
        T = Object.entries(y)
          .filter(([O, V]) => qe(O) === l.id && V.done && we(O))
          .sort((O, V) => dt(O[0]) - dt(V[0])),
        P = tl(l.id),
        B = r().filter((O) => Be().includes(O.id) && O.homework),
        G = (O, V, pe) =>
          `<li class="tut-hw-row"><span><b>Lesson ${dt(O)}</b> · ${I(we(O).title)} <span class="tut-small">${V}</span></span><span class="tut-row"><button class="sc-btn" data-sheet-source="${I(O)}">Similar problems</button><button class="sc-btn${pe === "Start" ? " primary" : ""}" data-tutor-hw="${I(O)}">${pe}</button></span></li>`,
        _ = ((le = Me.school.homework) == null ? void 0 : le.items) ?? 5,
        J = (O, V = null) => {
          const pe = s.steps[O.id] ?? 0,
            Dt = s.helped[O.id];
          return `<div class="sc-hw tut-real" data-real="${I(O.id)}">
          <b>${I(O.homework.deed)}</b>
          <p class="tut-small">Lesson ${dt(O.id)} · ${I(O.title)}${V ? ` · in your journal for ${V}` : ""}</p>
          <ol class="tut-steps" data-hw-steps="${I(O.id)}">${be(O, pe)}</ol>
          <div class="tut-row">${pe < U(O) ? `<button class="sc-btn" data-hw-step="${I(O.id)}">${pe ? "Next step" : "Take me through it, a step at a time"}</button>` : ""}<button class="sc-btn quiet" data-hw-help="${I(O.id)}">I’m stuck — help me</button></div>
          ${Dt ? `<div class="tut-again" data-hw-helped="${I(O.id)}">${Dt}</div>` : ""}
          ${O.homework.link && pe >= U(O) ? `<p><a href="${I(O.homework.link)}" target="_blank" rel="noopener noreferrer">${I(O.homework.link)}</a></p>` : ""}
        </div>`;
        };
      return `<h3 class="tut-lesson-title">Homework for ${I(l.code)}</h3>
        <h4 class="tut-h4">In the game</h4>
        ${k.length ? `<ul class="tut-hw-list">${k.map((O) => G(O, `· ${_} practice questions, waiting`, "Start")).join("")}</ul>` : `<p class="tut-small">No practice sets waiting for ${I(l.code)}. Each lesson you hear in class leaves ${_} practice questions in your notebook.</p>`}
        ${T.length ? `<ul class="tut-hw-list done">${T.map(([O, V]) => G(O, `· done, best ${V.best} of ${V.of}`, "Again")).join("")}</ul>` : ""}
        <p class="tut-small">${I(a.short)} can give you a hint on any question — ask in the set.</p>
        <h4 class="tut-h4">In real life</h4>
        ${P.length ? `<div data-tutor-journal><p class="tut-small">In your journal:</p>${P.map((O) => J(O.lesson, O.day)).join("")}</div>` : ""}
        ${
          B.filter((O) => !P.some((V) => V.lesson.id === O.id))
            .reverse()
            .map((O) => J(O))
            .join("") ||
          (P.length
            ? ""
            : '<p class="tut-small">Each lesson you hear has a piece of real-life homework. Hear one, and we’ll go through it here.</p>')
        }`;
    }
    const fe = new Map(),
      $e = (l) => (fe.has(l.id) || fe.set(l.id, nl(l)), fe.get(l.id)),
      U = (l) => $e(l).length,
      be = (l, y) =>
        $e(l)
          .slice(0, y)
          .map((k) => `<li>${ce(k)}</li>`)
          .join(""),
      ue = (l) => {
        ((l.hidden = !1), l.classList.add("thinking"), (l.innerHTML = `${I(a.short)} thinks for a moment…`));
      },
      Ie = (l, y) => {
        (l.classList.remove("thinking"),
          (l.innerHTML = y.text
            ? `${Ce(y.text)}${y.cents ? `<span class="sc-cost">${Ln(y.cents)}</span>` : ""}`
            : `<p class="tut-notes">${I(nt[y.why] ?? nt.error)}</p>${Ce(y.written || "")}`));
      };
    async function Pe(l) {
      const y = w(),
        k = Zo(y).find((J) => J.id === l),
        T = $.querySelector(`[data-again-out="${CSS.escape(l)}"]`),
        P = $.querySelector(`[data-again="${CSS.escape(l)}"]`),
        B = `${y == null ? void 0 : y.id}:${l}`;
      if (!k || !T || s.helping.has(B)) return;
      (s.helping.add(B), P && (P.disabled = !0), ue(T));
      const G = await Qs({ tutor: a, prof: f(), cls: d(), lesson: y, part: k });
      if ((s.helping.delete(B), s.closed)) return;
      (Ie(T, G), P && (P.disabled = !1));
      const _ = G.text ?? G.written;
      _ && yt({ lesson: y.id, q: `Say that another way: ${k.title}`, a: _ });
    }
    async function je() {
      const l = d(),
        y = S("[data-tutor-plan]");
      if (!y || s.helping.has("plan")) return;
      (s.helping.add("plan"), ue(y));
      const k = os(l.id, s.last),
        T = await Kr({ tutor: a, prof: f(), cls: l, record: k, lessons: r() });
      if ((s.helping.delete("plan"), s.closed)) return;
      if ((Ie(y, T), s.cid === l.id)) {
        s.plan = y.innerHTML;
        const B = S("[data-tutor-plan]");
        B && B !== y && (B.innerHTML = s.plan);
      }
      const P = T.text ?? T.written;
      P && yt({ lesson: null, q: `What should I go over before the ${l.code} final test?`, a: P });
    }
    async function Ze(l) {
      const y = we(l);
      if (!(y != null && y.homework) || s.helping.has(l)) return;
      s.helping.add(l);
      const k = s.steps[l] ?? 0;
      ((s.helped[l] = `<p class="tut-notes">${I(a.short)} thinks for a moment…</p>`), j());
      const T = await Xs({
        tutor: a,
        prof: f(),
        cls: d(),
        lesson: y,
        task: { kind: "homework", deed: y.homework.deed, how: y.homework.how, link: y.homework.link },
        given: k,
      });
      (s.helping.delete(l),
        !s.closed &&
          ((s.helped[l] = T.text
            ? `${Ce(T.text)}${T.cents ? `<span class="sc-cost">${Ln(T.cents)}</span>` : ""}`
            : `<p class="tut-notes">${I(nt[T.why] ?? nt.error)}</p>${Ce(T.written || "")}`),
          T.text || (s.steps[l] = Math.min(U(y), k + 1)),
          s.tab === "homework" && j(),
          T.text && yt({ lesson: l, q: `Help me with the homework: ${y.homework.deed}`, a: T.text })));
    }
    const ke = zr({ tutor: a, prof: f, cls: d, lesson: w });
    async function me(l, y) {
      ((s.busy = !0), ($.dataset.handed = l), ($.hidden = !0));
      let k = null;
      try {
        k = await y(await _r());
      } catch (T) {
        console.warn(`[tutor] ${l} would not open:`, T);
      }
      return ((s.busy = !1), ($.hidden = !1), k);
    }
    async function et() {
      const l = d();
      if (!l || s.busy) return;
      const y = await me(`practice:${l.id}`, ({ openPractice: k }) => k({ classId: l.id, helper: ke }));
      s.closed ||
        (y && y.of
          ? ((s.last = {
              right: y.right,
              of: y.of,
              passed: !!y.passed,
              weak: Array.isArray(y.weak) ? y.weak.filter((k) => typeof k == "string") : [],
            }),
            M(`Practice test: ${y.right} of ${y.of}.`))
          : M("The practice test was left before the end. Nothing was kept of it."),
        (s.plan = null),
        j(),
        y && y.of && je(),
        setTimeout(() => g.focus({ preventScroll: !0 }), 40));
    }
    async function Oe(l) {
      var k;
      if (s.busy || !we(l)) return;
      const y = await me(`homework:${l}`, ({ openHomework: T }) => T({ lessonId: l, helper: ke }));
      s.closed ||
        (y && y.of
          ? M(`Lesson ${dt(l)}’s practice set: ${y.right} of ${y.of}.`)
          : (k = Vt(l)) != null && k.done
            ? M("Nothing was kept of that try. Your best still stands.")
            : M("The set was left before the end. It waits for you in your notebook."),
        j(),
        setTimeout(() => g.focus({ preventScroll: !0 }), 40));
    }
    function ve(l) {
      const y = document.createElement("p");
      ((y.className = "sc-q"), (y.textContent = l));
      const k = document.createElement("div");
      return ((k.className = "sc-a"), A.append(y, k), k);
    }
    async function Ne(l) {
      var O, V;
      const y = String(l ?? h.value).trim();
      if (!y || s.asking || s.closed) return;
      ((s.asking = !0), (h.value = ""));
      const k = ve(y);
      (k.classList.add("thinking"),
        (k.innerHTML = `<span class="sc-who">${I(a.short)}</span>${I(a.short)} thinks for a moment…`),
        (A.scrollTop = A.scrollHeight));
      const T = w(),
        P = Fe(),
        B = T
          ? {
              heard: ((O = P == null ? void 0 : P.done) == null ? void 0 : O[T.id]) ?? null,
              checks: ((V = P == null ? void 0 : P.checks) == null ? void 0 : V[T.id]) ?? null,
              homework: Vt(T.id),
              test: qn(s.cid),
            }
          : null,
        G = s.asked
          .filter((pe) => pe.ai && pe.lesson === (T == null ? void 0 : T.id))
          .map((pe) => ({ q: pe.q, a: pe.a }));
      let _;
      try {
        _ = await Dr({ tutor: a, prof: f(), cls: d(), lesson: T, question: y, history: G, mine: B });
      } catch (pe) {
        (console.warn("[tutor]", pe), (_ = { text: null, why: "error", written: "" }));
      }
      if (((s.asking = !1), s.closed)) return;
      k.classList.remove("thinking");
      const J = _.text ?? _.written ?? "";
      ((k.innerHTML = `<span class="sc-who">${I(a.short)}</span>${_.text ? `${Ce(_.text)}${_.cut ? `<p class="tut-notes">${I(nt.cut)}</p>` : ""}${_.cents ? `<span class="sc-cost">${Ln(_.cents)}</span>` : ""}` : `<p class="tut-notes">${I(nt[_.why] ?? nt.error)}</p>${J ? Ce(J) : ""}`}`),
        (A.scrollTop = A.scrollHeight),
        J &&
          _.why !== "blank" &&
          (s.asked.push({ lesson: (T == null ? void 0 : T.id) ?? null, q: y, a: J, ai: !!_.text && !_.cut }),
          yt({ lesson: (T == null ? void 0 : T.id) ?? null, q: y, a: J })),
        Ae());
      const le = document.activeElement;
      (!le || le === document.body || le === g || H.contains(le)) && h.focus({ preventScroll: !0 });
    }
    let Te = null,
      Ye = !1,
      Ue = 0,
      Ve = !1;
    function rt() {
      var y;
      if (Te || !ot()) return;
      ((y = S("[data-tutor-mic]")) == null || y.classList.add("listening"), (K.textContent = "Listening…"));
      let l = null;
      l = Te = gs({
        onInterim: (k) => {
          Te === l && (K.textContent = k || "Listening…");
        },
        onError: (k) => (K.textContent = k),
        onFinal: (k) => {
          var T;
          if (((T = S("[data-tutor-mic]")) == null || T.classList.remove("listening"), (Te = null), Ve)) {
            ((Ve = !1), (K.textContent = ""));
            return;
          }
          (k
            ? ((K.textContent = ""), Ne(k))
            : K.textContent === "Listening…" &&
              (K.textContent = "I didn’t catch that — hold V and try again, or type it."),
            !s.closed && document.activeElement !== h && h.focus({ preventScroll: !0 }));
        },
      });
    }
    function p() {
      ((Ye = !1), Te == null || Te.stop());
    }
    function x() {
      ((Ye = !1), Te && ((Ve = !0), Te.stop()));
    }
    const C = S("[data-tutor-mic]");
    (C &&
      (C.addEventListener("pointerdown", (l) => {
        (l.preventDefault(), rt());
      }),
      C.addEventListener("pointerup", p),
      C.addEventListener("pointerleave", p)),
      $.addEventListener("click", (l) => {
        var J, le;
        const source = l.target.closest("[data-sheet-source]");
        if (source) {
          s.tab = "sheet";
          j(source.dataset.sheetSource);
          return;
        }
        const y = l.target.closest("[data-tutor-tab]");
        if (y) {
          ((s.tab = y.dataset.tutorTab), j());
          return;
        }
        const k = l.target.closest("[data-again]");
        if (k) return void Pe(k.dataset.again);
        const T = l.target.closest("[data-quiz-pick]");
        if (T) return void de(Number(T.dataset.quizPick));
        const P = l.target.closest("[data-tutor-hw]");
        if (P) return void Oe(P.dataset.tutorHw);
        const B = l.target.closest("[data-hw-step]");
        if (B) {
          const O = we(B.dataset.hwStep);
          ((s.steps[O.id] = Math.min(U(O), (s.steps[O.id] ?? 0) + 1)),
            j(),
            (J = $.querySelector(`[data-real="${CSS.escape(O.id)}"]`)) == null ||
              J.scrollIntoView({ block: "nearest" }));
          return;
        }
        const G = l.target.closest("[data-hw-help]");
        if (G) return void Ze(G.dataset.hwHelp);
        const _ = (le = l.target.closest("[data-act]")) == null ? void 0 : le.dataset.act;
        (_ === "close"
          ? ne()
          : _ === "quiz" || _ === "quiz-again"
            ? xe()
            : _ === "quiz-next"
              ? Z()
              : _ === "practice"
                ? et()
                : _ === "plan" && je(),
          l.target.closest("[data-tutor-send]") && Ne());
      }),
      S("[data-tutor-class]").addEventListener("change", async (l) => {
        const y = l.target.value;
        if (!oe(y) || (await ft(y), s.closed)) return;
        s.cid = y;
        const k = new Set(Be());
        ((s.lid = [...mt(y)].reverse().find((T) => k.has(T)) ?? mt(y)[0] ?? null),
          (s.quiz = null),
          (s.plan = null),
          (s.last = null),
          j());
      }),
      S("[data-tutor-lesson]").addEventListener("change", (l) => {
        we(l.target.value) && ((s.lid = l.target.value), (s.quiz = null), j(), (E.scrollTop = 0));
      }));
    const W = Xr($, (l) => {
      var P, B;
      if (l.type === "keyup") {
        if (l.code !== "KeyV" || !Ye) return;
        (Ue && performance.now() - Ue < Ur && l.target === h ? (x(), (h.value += "v")) : p(), (Ue = 0));
        return;
      }
      if (l.code === "KeyV" && Ye) {
        l.preventDefault();
        return;
      }
      if (l.isComposing || l.keyCode === 229) return;
      const y = l.target === h,
        k = y && !h.value && !l.shiftKey;
      if (
        l.code === "KeyV" &&
        s.tab !== "sheet" &&
        !l.repeat &&
        !l.ctrlKey &&
        !l.metaKey &&
        !l.altKey &&
        ot() &&
        (!Sn(l.target) || k)
      ) {
        (l.preventDefault(), (Ye = !0), (Ue = y ? performance.now() : 0), rt());
        return;
      }
      if (l.key === "Escape") {
        (l.preventDefault(),
          Sn(l.target) || ((P = l.target) == null ? void 0 : P.tagName) === "SELECT"
            ? (l.target.blur(), g.focus({ preventScroll: !0 }))
            : ne());
        return;
      }
      if (y && l.key === "Enter") {
        (l.preventDefault(), Ne());
        return;
      }
      if (Sn(l.target) || ((B = l.target) == null ? void 0 : B.tagName) === "SELECT") return;
      const T = s.quiz;
      s.tab === "lesson" &&
        T &&
        T.at < T.items.length &&
        (/^[1-9]$/.test(l.key) && T.picked === null
          ? (l.preventDefault(), de(Number(l.key) - 1))
          : (l.key === "Enter" || l.key === " ") && T.picked !== null && (l.preventDefault(), Z()));
    });
    function ne() {
      s.closed || ((s.closed = !0), x(), clearTimeout(D), Qr($, W), (En = null), m());
    }
    ((En = { close: ne }),
      j(),
      setTimeout(() => {
        s.closed || g.focus({ preventScroll: !0 });
      }, 60),
      s.tab === "homework" &&
        n &&
        we(n) &&
        Cn().includes(n) &&
        setTimeout(() => {
          s.closed || Oe(n);
        }, 120));
  });
}
function nl(e) {
  var n;
  const { steps: t, answers: o } = Gs(((n = e.homework) == null ? void 0 : n.how) ?? "");
  return o ? [...t, `To check yourself — ${o}`] : t;
}
export {
  ql as FURTHER,
  ms as HALLS,
  $n as LIBRARIAN,
  nr as LIBRARY,
  Al as PAPER_KINDS,
  Et as ROOMS,
  Il as SHELVES,
  Jt as TUTORS,
  jl as byPlan,
  _n as campusOfClass,
  cc as campusOfHall,
  Nl as campusShelfHtml,
  Hl as catalogueHtml,
  Pa as chapterMarkdown,
  Ml as chapterOf,
  hl as classInSession,
  qe as classOfLesson,
  Gt as classProgress,
  dc as classesOfHall,
  Pl as compileBook,
  Ol as counsel,
  Wl as counselorTalk,
  Ba as currentClass,
  Dl as drawPractice,
  Rl as drawSession,
  ss as drawTest,
  an as examOf,
  cs as finishedClass,
  uc as hallFor,
  ys as hallOfClass,
  wl as holdClass,
  Bl as homeworkSet,
  Yl as judgeItem,
  pl as jumpToLab,
  we as lessonById,
  Ot as lessonCount,
  mt as lessonIds,
  zl as lessonItems,
  it as lessonsOf,
  lr as librarianTalk,
  Fl as librarySheetOpen,
  rs as loadAll,
  ps as loadBook,
  El as loadLesson,
  ft as loadLessons,
  Kl as loadNotebook,
  Ul as loadStudyCards,
  _l as makePaper,
  Gl as notebookMarkdown,
  gl as onOurShelves,
  Vl as openCatalogue,
  Jl as openDesk,
  Ql as openHomework,
  Kn as openNotebook,
  Xl as openPapers,
  Zl as openPractice,
  ec as openShelf,
  tc as openStudy,
  xl as openTutor,
  kl as openWhiteboard,
  yl as openWorkbench,
  $l as paintBoard,
  nc as paperFile,
  oc as paperHtml,
  sc as paperStack,
  At as passMarkFor,
  fl as pauseClass,
  Da as placeOf,
  hc as planOf,
  za as practicePool,
  ac as rankMajors,
  sr as readNext,
  ul as roomCard,
  fc as roomsOfHall,
  dl as solveOpen,
  ic as studyCards,
  bl as talkWithLibrarian,
  vl as talkWithTutor,
  Tl as tutorLines,
  br as tutorTalk,
  rc as weakLessons,
  ml as workbenchOpen,
};
