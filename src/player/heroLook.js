// Which body the hero wears: 'classic' (the figure built in code, playerMesh.js)
// or 'real' (the realistic test body — MakeHuman's CC0 human, realHero.js).
// A device preference in its own localStorage slot, read once at load (the
// rig's measures are laid at load, so a change takes hold on the next load);
// ?hero=real or ?hero=classic on the address overrides it for that load.
const STORAGE = 'crownbound_hero';
export const HERO_LOOKS = ['classic', 'real'];

function read() {
  try {
    const q = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('hero') : null;
    if (HERO_LOOKS.includes(q)) return q;
    const s = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE) : null;
    return HERO_LOOKS.includes(s) ? s : 'classic';
  } catch {
    return 'classic';
  }
}
const chosen = read();

export const REAL_HERO = chosen === 'real';
export const heroLookId = () => chosen;

// Each outfit has its own public/hero/hero-<id>.json, except the original
// hood (hero.json). Like the body, ?outfit= overrides the choice for one load.
const OUTFIT_STORAGE = 'crownbound_hero_outfit';
export const HERO_OUTFITS = [
  { id: 'peasant', name: 'Field Hand' },
  { id: 'hood', name: 'Woad Hood' },
  { id: 'ploughman', name: 'Ploughman' },
  { id: 'harvester', name: 'Harvester' },
  { id: 'shepherd', name: 'Shepherd' },
];
const isOutfit = (id) => HERO_OUTFITS.some((o) => o.id === id);
function readOutfit() {
  try {
    const q = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('outfit') : null;
    if (isOutfit(q)) return q;
    const s = typeof localStorage !== 'undefined' ? localStorage.getItem(OUTFIT_STORAGE) : null;
    return isOutfit(s) ? s : 'peasant';
  } catch {
    return 'peasant';
  }
}
const outfit = readOutfit();
export const heroOutfitId = () => outfit;
// the built files' name, without the extension
export const heroOutfitFile = () => (outfit === 'hood' ? 'hero' : 'hero-' + outfit);
export function setHeroOutfit(id) {
  if (!isOutfit(id)) return;
  try {
    localStorage.setItem(OUTFIT_STORAGE, id);
  } catch {}
}

// kept for the next load; the running game is not changed
export function setHeroLook(id) {
  if (!HERO_LOOKS.includes(id)) return;
  try {
    localStorage.setItem(STORAGE, id);
  } catch {}
}
