// A DOM stand-in, good enough to load the game's modules and build its world in
// plain node (a dev tool, not the game): every element swallows what is done to
// it, a canvas's context is a Proxy that takes any call, storage is a Map.
// Imported FIRST by scripts/bench/ascent.node.mjs and warin.node.mjs.
// (location.search is ?test=1: the Proving Ground's save slot, in that Map.)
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
    set innerHTML(v) {},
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
