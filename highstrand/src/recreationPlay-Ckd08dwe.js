import { ae as T, B as D, V as M, ay as E, F as Y, az as j, P as q } from "./three-CJIW60EQ.js";
import { s as S } from "./index-DcG1RE13.js";
import {
  a as G,
  F as P,
  L as O,
  s as B,
  w as U,
  r as I,
  R as X,
  p as R,
  b as L,
  d as x,
  e as N,
  f as H,
  g as V,
  h as Z,
  i as W,
} from "./campus-CCjg2S4k.js";
import "./catalogue-DxaSIrMR.js";
import "./boardmodel-CgTGsn14.js";
function _(d) {
  const t = document.createElement("dialog");
  ((t.className = "rec-match"),
    t.setAttribute("aria-label", d),
    (t.innerHTML =
      '<header><strong></strong><span></span><button type="button">Leave <kbd>Esc</kbd></button></header><footer><p aria-live="polite"></p><section></section></footer>'),
    (t.querySelector("strong").textContent = d));
  const p = t.querySelector("span"),
    y = t.querySelector("p"),
    e = t.querySelector("section"),
    i = new Promise((n) => {
      ((t.querySelector("button").onclick = () => n()),
        (t.oncancel = (f) => {
          (f.preventDefault(), n());
        }));
    });
  function o(n, f) {
    const l = document.createElement("button");
    return ((l.type = "button"), (l.textContent = n), (l.onclick = f), e.append(l), l);
  }
  function a(n, f, l, b, s = 1) {
    const c = document.createElement("label");
    c.textContent = n;
    const m = document.createElement("input");
    return (Object.assign(m, { type: "range", min: f, max: l, value: b, step: s }), c.append(m), e.append(c), m);
  }
  return {
    dialog: t,
    finished: i,
    button: o,
    slider: a,
    say: (n) => {
      y.textContent = n;
    },
    score: (n) => {
      p.textContent = n;
    },
    clear: () => e.replaceChildren(),
    end(n, f) {
      ((y.textContent = n), e.replaceChildren(), o("Play again", f).focus());
    },
  };
}
function A(d, t, p, y) {
  if (!d) return null;
  const e = new j();
  e.setFromCamera({ x: (t.clientX * 2) / innerWidth - 1, y: 1 - (t.clientY * 2) / innerHeight }, d);
  const i = new M();
  return ((i[p] = 1), e.ray.intersectPlane(new q(i, -y), new M()));
}
function $(d) {
  const t = new T(
    new D().setFromPoints([new M(), new M()]),
    new E({ color: 16770478, dashSize: 0.075, gapSize: 0.05 }),
  );
  t.frustumCulled = !1;
  const p = new Y([0, 0], 1);
  return (
    t.geometry.setAttribute("lineDistance", p),
    (t.visible = !1),
    d.add(t),
    {
      aim(y, e, i, o, a) {
        t.visible = !0;
        const n = t.geometry.attributes.position;
        (n.setXYZ(0, y, e, i),
          n.setXYZ(1, o, e, a),
          (n.needsUpdate = !0),
          p.setX(1, Math.hypot(o - y, a - i)),
          (p.needsUpdate = !0));
      },
      hide() {
        t.visible = !1;
      },
      dispose() {
        (d.remove(t), t.geometry.dispose(), t.material.dispose());
      },
    }
  );
}
function F(d, t) {
  ((t = Math.min(1, t)), d.zoom !== t && ((d.zoom = t), d.updateProjectionMatrix()));
}
function z({ lane: d, z: t, floor: p, update: y }, e, i) {
  let o, a, n, f, l, b, s, c, m, r;
  let stopRoll;
  const sounded = new Set();
  const u = () => e.score("Lane " + d + "   ·   Frame " + l + " / 3   ·   " + s + " pins");
  function h() {
    ((a = L(0)), (n.disabled = f.disabled = !1), (c = 0), (m = !1), (r = 0), u());
  }
  function w() {
    (e.clear(),
      (l = 1),
      (b = s = 0),
      (o = R()),
      (n = e.slider("Aim", -75, 75, 0)),
      (f = e.button("Bowl", () => {
        a = L(+n.value / 100);
        i.hide();
        m = n.disabled = f.disabled = true;
        e.say("Ball in play");
        sounded.clear();
        stopRoll = S.bowl();
      })),
      e.say("Two rolls per frame. Aim just beside the head pin for a strike."),
      h());
  }
  w();
  function C() {
    ((m = !1), (s += r), ++b);
    const g = o.every((v) => v.out || v.fall),
      k = g ? (b === 1 ? "Strike!" : "Spare!") : r ? r + (r === 1 ? " pin." : " pins.") : "Missed!";
    if (g || b === 2) {
      if (l === 3) return (u(), e.end(k + "   " + s + " of 30 pins.", w));
      (l++, (b = 0), (o = R()));
    } else for (const v of o) v.fall && (v.out = !0);
    (e.say(k + (b === 0 ? "   Fresh rack." : "   One more roll.")), h());
  }
  return {
    dispose() { stopRoll?.(); },
    tick(g) {
      if (!m) return;
      c += g;
      x(a, o, g);
      for (const pin of o) {
        if (!pin.fall || pin.scored || sounded.has(pin)) continue;
        S.pinFall(pin, sounded.size === 0);
        sounded.add(pin);
        pin.scored = true;
      }
      r = sounded.size;
      if (stopRoll && (r || a.x > 18.8)) { stopRoll(); stopRoll = null; }
      if (c > 3.5) C();
    },
    draw(g) {
      (y(o, a), n.disabled || i.aim(P, p + 0.057, t, P - O, t - n.value / 100));
      const k = P - Math.min(16.75, a.x);
      (g.position.set(k + 1.75, p + 1.24, t), g.lookAt(k - 1.25, p + 0.09, t));
    },
  };
}
function J({ x: d, z: t, floor: p, update: y }, e, i) {
  let o, a, n, f, l, b, s;
  const c = () => o.slice(1).filter((h) => h.out).length,
    m = () => e.score(c() + " / 6 sunk   ·   " + a + " shots left");
  function r() {
    (e.clear(),
      (a = 12),
      (o = I()),
      m(),
      (n = e.slider("Aim", -180, 180, 0, 0.1)),
      (f = e.slider("Power", 10, 100, 90)),
      (l = e.button("Shoot", () => {
        const h = (n.value * Math.PI) / 180;
        ((o[0].vx = Math.cos(h) * f.value * 0.047),
          (o[0].vz = Math.sin(h) * f.value * 0.047),
          (s = n.disabled = f.disabled = l.disabled = !0),
          a--,
          m(),
          e.say("Shot in play"),
          i.hide(),
          S.tap());
      })),
      e.say("Tap the table to aim. Sink all six balls in twelve shots."));
  }
  r();
  function u(h) {
    if (n.disabled) return;
    const w = A(b, h, "y", p + 0.848 + X);
    w && (n.value = (Math.atan2(w.z - t - o[0].z, w.x - d - o[0].x) * 180) / Math.PI);
  }
  return {
    pointer: u,
    tick(h) {
      if (!s) return;
      const w = N(o, h);
      if ((w.hit && S.tap(0.5), !w.moving)) {
        if (((s = !1), m(), c() === 6 || !a)) return e.end(c() === 6 ? "Table cleared!" : "Out of shots.", r);
        (e.say(o[0].out ? "Scratch. The cue ball is back on the table." : "Tap to line up the next shot."),
          o[0].out && H(o),
          (n.disabled = f.disabled = l.disabled = !1));
      }
    },
    draw(h) {
      ((b = h), y(o));
      const w = h.aspect < 0.89,
        C = 2.65;
      if (
        (F(h, w ? Math.min(0.57, h.aspect * 1.58) : Math.min(0.93, h.aspect * 0.8)),
        h.position.set(d + (w ? -0.01 : 0), p + 0.85 + C, t + (w ? 0 : 0.01)),
        h.lookAt(d, p + 0.85, t),
        !l.disabled)
      ) {
        const g = o[0],
          k = G(o, (n.value * Math.PI) / 180);
        i.aim(d + g.x, p + 0.887, t + g.z, d + k.x, t + k.z);
      }
    },
  };
}
function K({ x: d, z: t, floor: p, update: y }, e) {
  let i, o, a, n, f;
  function l() {
    (e.clear(),
      (i = V()),
      (n = 0),
      (f = !1),
      e.score("You · Gold    /    Club · Red"),
      e.say("Choose a column. Make a line of four in any direction."),
      (a = i.map((s, c) => e.button(String(c + 1), () => b(c, 1)))),
      y(i));
  }
  l();
  function b(s, c) {
    if (f || n || !i[s] || i[s].length === 6) return;
    (S.tap(), i[s].push(c), y(i));
    const m = U(i, s);
    if (m || i.every((r) => r.length === 6)) {
      ((f = !0), e.end(m ? (c === 1 ? "Four in a row! You win." : "The club wins this round.") : "A draw!", l));
      return;
    }
    (c === 1 && (n = 0.55),
      a.forEach((r, u) => {
        r.disabled = !!n || i[u].length === 6;
      }),
      e.say(n ? "The club is choosing a move…" : "Your turn. Choose a column."));
  }
  return {
    pointer(s) {
      if (s.type !== "pointerdown") return;
      const c = A(o, s, "y", p + 0.856);
      c && Math.abs(c.z - t) < 0.48 && b(3 + Math.round((c.x - d) / 0.16), 1);
    },
    key: (s) => {
      /^[1-7]$/.test(s) && b(Number(s) - 1, 1);
    },
    tick(s) {
      n > 0 && ((n = Math.max(0, n - s)), n || b(Z(i), 2));
    },
    draw(s) {
      ((o = s), F(s, 1.33 * s.aspect), s.position.set(d, p + 0.86 + 1.76, t + 0.46), s.lookAt(d, p + 0.86, t));
    },
  };
}
function Q({ x: d, z: t, floor: p, map: y, ctx: e }, i) {
  let o, a, n, f, l, b, s;
  const c = () => i.score("You   " + n + "    /    " + f + "   Club");
  function m() {
    (i.clear(),
      (n = f = 0),
      (o = B(-1)),
      (a = 225),
      c(),
      i.say("Defend the left side. Drag up and down or use the arrow keys. First to three."),
      (s = i.button("Serve", () => {
        ((b = s.disabled = !0), i.say("Drag or use the arrow keys to move."));
      })));
  }
  return (
    m(),
    {
      pointer(r) {
        const u = A(l, r, "z", t);
        u && (a = 225 - ((u.y - p - 1.32) * 450) / 0.63);
      },
      key(r) {
        (r === "ArrowUp" && (a = Math.max(48, a - 38)), r === "ArrowDown" && (a = Math.min(402, a + 38)));
      },
      tick(r) {
        if (!b) return;
        const u = o.vx,
          h = W(o, a, r);
        if ((u !== o.vx && S.tap(0.6), !h)) return;
        const w = h === "player";
        if ((w ? n++ : f++, c(), (b = !1), Math.max(n, f) === 3))
          return i.end(w ? "You win the Summit Cup!" : "The club takes the match.", m);
        (i.say(w ? "Point for you!" : "Point for the club."), (s.disabled = !1), (o = B(w ? 1 : -1)));
      },
      draw(r) {
        ((l = r),
          F(r, 0.81 * r.aspect),
          r.position.set(d, p + 1.32, t + 1.01),
          r.lookAt(d, p + 1.32, t),
          (e.fillStyle = "#0b1833"),
          e.fillRect(0, 0, 800, 450),
          (e.fillStyle = "#16314b"));
        for (let u = 8; u < 800; u += 16) for (let h = 8; h < 450; h += 16) e.fillRect(u, h, 2, 2);
        e.fillStyle = "#718fb0";
        for (let u = 0; u < 450; u += 24) e.fillRect(398, u, 4, 13);
        ((e.shadowBlur = 14),
          (e.fillStyle = e.shadowColor = "#51faee"),
          e.fillRect(24, o.left - 48, 16, 96),
          (e.fillStyle = e.shadowColor = "#fa87f7"),
          e.fillRect(760, o.right - 48, 16, 96),
          (e.fillStyle = e.shadowColor = "#fff9b5"),
          e.beginPath(),
          e.arc(o.x, o.y, 10, 0, 2 * Math.PI),
          e.fill(),
          (e.shadowBlur = 0),
          (y.needsUpdate = !0));
      },
    }
  );
}
const ee = {
  bowling: ["Bowling", z],
  billiards: ["Six-ball Pool", J],
  boardgames: ["Four in a Row", K],
  esports: ["Summit Cup", Q],
};
function re(d, t, p, y) {
  const [e, i] = ee[d],
    o = _(e),
    { dialog: a, finished: n } = o,
    f = $(p),
    l = i(t, o, f);
  ((a.onkeydown = (r) => {
    var u;
    (r.stopPropagation(), (u = l.key) == null || u.call(l, r.key));
  }),
    (a.onpointerdown = a.onpointermove =
      (r) => {
        var u;
        r.target === a && r.buttons && ((u = l.pointer) == null || u.call(l, r));
      }),
    document.body.append(a),
    a.showModal(),
    a.querySelector("section button").focus());
  let b = 0,
    s,
    c;
  const m = 1 / 240;
  return {
    finished: n,
    update(r, u) {
      if (u) {
        for (s || ((s = u), (c = u.zoom)), y.mesh.group.visible = !1, b += Math.min(0.12, r); b >= m;)
          (l.tick(m), (b -= m));
        l.draw(u);
      }
    },
    dispose() {
      l.dispose?.();
      (s && s.zoom !== c && ((s.zoom = c), s.updateProjectionMatrix()),
        (y.mesh.group.visible = !0),
        f.dispose(),
        a.close(),
        a.remove());
    },
  };
}
export { re as startGame };
