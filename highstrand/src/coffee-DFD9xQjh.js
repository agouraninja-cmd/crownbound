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
import { bB as m, bC as f, al as p } from "./index-DcG1RE13.js";
import { carryDrink, getCampusDrink } from "./libraryItems.js";
import { c as r } from "./campus-CCjg2S4k.js";
import "./three-CJIW60EQ.js";
import "./catalogue-DxaSIrMR.js";
import "./boardmodel-CgTGsn14.js";
const c = [
  {
    id: "coffee",
    name: "House coffee",
    cost: 0,
    hint: "Courtesy of the library",
    note: "Pia slides a stoneware cup across the counter. The steam smells faintly of orange peel.",
  },
  {
    id: "honey",
    name: "Wild honey latte",
    cost: 1,
    hint: "1 coin",
    note: "Pia draws a little owl in the foam. The honey comes from the hives by the faculty treehouses.",
  },
  {
    id: "cacao",
    name: "Spiced chocolate",
    cost: 1,
    hint: "1 coin",
    note: "Cinnamon curls in the steam. Under your saucer, someone has tucked a recipe for chocolate biscuits.",
  },
];
async function _() {
  const a = "The Lantern Café",
    o = m().coins,
    d = await r({
      title: a,
      kicker: "Pia  ·  Lantern Archive  ·  Second floor",
      body:
        `“Something to warm you up after the swim?”
Your purse holds ` +
        o +
        (o === 1 ? " coin." : " coins.") +
        (getCampusDrink()?.sips ? " I can swap your current cup for a fresh one." : ""),
      choices: c.map(({ id: t, name: i, cost: n, hint: l }) => ({ id: t, label: i, hint: l, disabled: n > o })),
    }),
    e = c.find((t) => t.id === d);
  if (!e || (e.cost && !f(e.cost).ok)) return;
  carryDrink(e);
  const s = await r({
    kicker: a,
    title: e.name,
    body: e.note + "\n\nTake your cup anywhere on campus. Press G to sip.",
    choices: [
      { id: "study", label: "Review my study cards" },
      { id: "read", label: "Browse further reading" },
    ],
    close: "Take my drink",
  });
  if (!s) return;
  const { openStudy: u, openShelf: h } = await p(
    async () => {
      const { openStudy: t, openShelf: i } = await import("./notebook-CEtBbURh.js").then((n) => n.a8);
      return { openStudy: t, openShelf: i };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    import.meta.url,
  );
  return s === "study" ? u() : h("further");
}
export { _ as orderCoffee };
