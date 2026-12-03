// The nine new peaks of Highstrand University, one lazy import each: a peak is
// heavy (its halls, its people, its rock), so it is loaded the first time he
// goes there, as the Commons is (main.js buildPlace).
//
//   PEAKS[id]()                    → Promise of the peak's module ({ buildPeak })
//   buildPeakById(id, { clock })   → Promise of the place itself (what main.js is given)
//   PEAK_IDS                       the nine, in the ring's order (the Commons is scene/campus/campus.js)
//
// A peak whose file is not written yet fails with a plain message when it is
// ASKED for — never when this file is imported — so the game and the benches
// load with any number of the nine in place.
//
// The import is by a pattern (`./${id}.js`): Vite bundles whichever peak files
// exist when it builds, and plain node (the benches) imports the file itself.

export const PEAK_IDS = ['languages', 'law', 'business', 'construction', 'engineering', 'tech', 'health', 'sports', 'farming'];

async function load(id) {
  if (!PEAK_IDS.includes(id)) throw new Error(`peaks: there is no peak "${id}" (they are: ${PEAK_IDS.join(', ')}; the Commons is scene/campus/campus.js)`);
  let mod;
  try {
    mod = await import(`./${id}.js`);
  } catch (err) {
    throw new Error(`peaks: the peak "${id}" could not be loaded — is src/scene/peaks/${id}.js written yet? (${err?.message ?? err})`);
  }
  if (typeof mod.buildPeak !== 'function') throw new Error(`peaks: src/scene/peaks/${id}.js has no buildPeak({ clock }) export`);
  return mod;
}

export const PEAKS = Object.fromEntries(PEAK_IDS.map((id) => [id, () => load(id)]));

export async function buildPeakById(id, opts = {}) {
  const { buildPeak } = await load(id);
  return buildPeak(opts);
}
