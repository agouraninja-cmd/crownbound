// Which body the hero wears: 'classic' (the figure built in code, playerMesh.js)
// or 'real' (the realistic test body — MakeHuman's CC0 human, realHero.js).
// A device preference in its own localStorage slot, read once at load (the
// rig's measures are laid at load, so a change takes hold on the next load);
// ?hero=real or ?hero=classic on the address overrides it for that load.
const STORAGE = 'crownbound_hero';
export const HERO_LOOKS = ['classic', 'real'];

// Match the campus and keep the asset-free figure available to node simulations.
const defaultLook = typeof Image === 'undefined' ? 'classic' : 'real';

function read() {
  try {
    const q = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('hero') : null;
    if (HERO_LOOKS.includes(q)) return q;
    const s = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE) : null;
    return HERO_LOOKS.includes(s) ? s : defaultLook;
  } catch {
    return defaultLook;
  }
}
const chosen = read();

export const REAL_HERO = chosen === 'real';
export const heroLookId = () => chosen;

// kept for the next load; the running game is not changed
export function setHeroLook(id) {
  if (!HERO_LOOKS.includes(id)) return;
  try {
    localStorage.setItem(STORAGE, id);
  } catch {}
}
