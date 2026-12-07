// THE SMITH'S PANEL — src/ui/smith.js. Owner: SMITHY (with src/martia/smith.js). LAZY: the one Martia chunk.
// Stub laid by the wiring commit (2026-12-07): it draws nothing.
//
// The panel itself — the parchment titled "The Smithy", id 'smith' — is in the first load, empty (index.html
// #smith-panel / #smith-body; src/ui/panels.js opens and shuts it with the others, Esc and all). What fills it
// is this file's. The glue hosts it (src/martia/martia.js): as the city loads it calls
//     initSmith(el, api) → { open(), close() }
//       el    the panel's body (#smith-body): draw into it
//       api   { ctx, smith } — the glue's ctx (ctx.state, ctx.facts(), ctx.toast …) and the smith district's
//             own handle (whatever src/martia/smith.js chooses to put on it for its panel: prices, buy, wear, mend)
//       open()   the panel has just been opened (ctx.openPanel('smith')): draw it
//       close()  it has been shut
// To hold: Buy (swords, maces, armor, barding by material; a "Won, never sold" list for the three high grades),
// Your gear (wear / put by / re-forge), Sharpen, Mend — reading src/state/gear.js for every number.
export function initSmith(el, api) {
  return {
    open() {},
    close() {},
  };
}
