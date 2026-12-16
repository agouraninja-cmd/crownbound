// A DOM stand-in, good enough to load the game's modules and build its world in
// plain node (a dev tool, not the game): every element swallows what is done to
// it, a canvas's context is a Proxy that takes any call, storage is a Map.
// Imported FIRST by the plain-node benches that load the game's modules (scripts/bench/*.node.mjs:
// ascent, glue, saves, held, masters, rules, bodies, insides, land, character, yard, hall …).
// (location.search is ?test=1: the Proving Ground's save slot, in that Map.)
// A module's stylesheet (`import './ascent.css'` — vite's business) loads as nothing.
import { register } from 'node:module';
register(`data:text/javascript,${encodeURIComponent("export async function load(url, context, next) { return url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : next(url, context); }")}`);
const el = () => {
  const e = {
    style: {},
    dataset: {},
    children: [],
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    appendChild(c) {
      e.children.push(c);
      return c;
    },
    remove() {},
    insertAdjacentElement() {},
    addEventListener() {},
    removeEventListener() {},
    querySelector: () => null,
    querySelectorAll: () => [],
    setAttribute() {},
    getContext: () => ctx,
    closest: () => null,
    offsetWidth: 0,
    textContent: '',
    width: 64,
    height: 64,
    // markup set on it: one child for each element at the top of the markup (a row of tiles drawn as
    // a string), each of which "finds" whatever is asked of it — enough for the HUD's art bar
    set innerHTML(v) {
      e.children = [];
      let depth = 0;
      for (const m of String(v).matchAll(/<(\/)?([a-zA-Z][a-zA-Z0-9]*)[^>]*?(\/)?>/g)) {
        if (m[1]) depth -= 1;
        else {
          if (depth === 0) {
            const c = el();
            c.querySelector = () => el();
            e.children.push(c);
          }
          if (!m[3] && !/^(br|hr|img|input|meta|link)$/i.test(m[2])) depth += 1;
        }
      }
    },
    get innerHTML() {
      return '';
    },
  };
  e.firstChild = { style: {} };
  return e;
};
const ctx = new Proxy(
  {},
  {
    get: (t, k) =>
      k === 'canvas'
        ? el()
        : k === 'measureText'
          ? () => ({ width: 10 })
          : k === 'createLinearGradient' || k === 'createRadialGradient'
            ? () => ({ addColorStop() {} })
            : k === 'getImageData'
              ? () => ({ data: new Uint8ClampedArray(4) })
              : () => {},
    set: () => true,
  }
);
globalThis.document = { createElement: el, createElementNS: el, getElementById: el, body: el(), documentElement: el(), addEventListener() {}, hasFocus: () => true, hidden: false, querySelector: () => null, querySelectorAll: () => [] };
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
globalThis.removeEventListener = () => {};
globalThis.location = { search: '?test=1', href: 'http://localhost/?test=1' };
const store = new Map();
globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
globalThis.sessionStorage = globalThis.localStorage;
globalThis.performance ??= { now: () => Date.now() };
globalThis.requestAnimationFrame = () => 0;
globalThis.cancelAnimationFrame = () => {};
globalThis.HTMLElement = class {};
globalThis.matchMedia = () => ({ matches: false });
globalThis.innerWidth = 1280;
globalThis.innerHeight = 800;
globalThis.devicePixelRatio = 1;
globalThis.navigator ??= { userAgent: 'node' };
export const stubbed = true;
