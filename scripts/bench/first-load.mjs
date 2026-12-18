// The first load of a built game (dist/): the script index.html names and every chunk it imports statically (the
// same rule as martia-contract.node.mjs --dist), with each file's bytes and gzip (node's default level, and level 9),
// plus the css the page links; then each lazy entry chunk (the city of Martia is one: it must NOT be in the first load).
//
//   npx vite build --outDir <dir>  &&  node scripts/bench/first-load.mjs <dir>
//
// THE BUDGET: the first load may grow at most 32,768 B gzip (default level) over MAIN as it was merged into the
// Martia branch: origin/main 6bb20f8, built with `npx vite build` and measured by this very file at 1,084,694 B gzip
// (RULINGS R42, re-measured by group LOAD in R43's mend). Why main and not the build before Martia (944,974 at
// cf152f3, the old pin): main's own work since then (the five virtues, the masters, the farm, the journal) is no part
// of Martia's share; what is over main is Martia's alone (its gear rules, its gate and door, the merge's glue).
// THE CITY'S PLAN is not in the first load (src/scene/martia/plan.js, ~10 KB gzipped: R43 moved it behind the lazy
// import, with the city's chunk and the Map's and How to Play's lazy city parts): a first-load chunk that holds the
// plan's own words fails here, and so does a build where no chunk holds them (the words would be stale).
// THE CITY'S LAZY CHUNKS (DESIGN §8: the Martia chunk ≤ 220 KB gzip; RULINGS R48): the city's entry chunk and
// every chunk it ALONE pulls — a chunk of its static imports that is not in the first load and that no lazy chunk
// but the city's own imports (its entry, what that entry alone pulls, and Martia's other lazy parts: the Map's
// mapCity and How to Play's rulesCity, which share the districts' data chunk). A chunk the rest of the game also
// imports (main's peaks people, the university's catalogue) is not the city's and is not counted. Their gzip
// (default level) is summed and held to CITY_BUDGET_GZ, read as 220,000 B (the stricter reading of 220 KB): it was
// 209,674 at R48 (entry 172,501 + the districts' data 30,287 + the club's 6,886).
// Prints the totals; exits 1 if a budget is broken, the plan is in the first load, or no city entry chunk is found.
import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';

const PRE_MARTIA_GZ = 1084694; // main 6bb20f8's first load (see the head)
const BUDGET_GZ = 32768;
const CITY_BUDGET_GZ = 220000; // DESIGN §8: the Martia chunk ≤ 220 KB gzip (see the head)
const CITY_PARTS = /^(mapCity|rulesCity)-.*\.js$/; // Martia's other lazy parts (src/ui/mapCity.js, src/ui/rulesCity.js)

const DIST = process.argv[2] || 'dist';
const html = readFileSync(path.join(DIST, 'index.html'), 'utf8');
const entry = path.basename(html.match(/<script[^>]+src="([^"]+)"/)[1]);
const dir = path.join(DIST, 'assets');
const files = readdirSync(dir);
const read = (f) => readFileSync(path.join(dir, f));
const staticOf = (code) => [...code.matchAll(/(?:\bfrom\s*|\bimport\s*)["']\.\/([^"'()]+?\.js)["']/g)].map((m) => m[1]);
const first = new Set();
const queue = [entry];
while (queue.length) {
  const f = queue.shift();
  if (first.has(f) || !files.includes(f)) continue;
  first.add(f);
  queue.push(...staticOf(read(f).toString()));
}
const css = [...html.matchAll(/href="\/?assets\/([^"]+\.css)"/g)].map((m) => m[1]);
let total = [0, 0, 0];
for (const f of [...first, ...css]) {
  const b = read(f);
  const row = [b.length, gzipSync(b).length, gzipSync(b, { level: 9 }).length];
  total = total.map((x, i) => x + row[i]);
  console.log(f.padEnd(32), row.join(' '));
}
console.log('first load in all'.padEnd(32), total.join(' '), `(${first.size} js + ${css.length} css; bytes, gzip, gzip -9)`);
for (const f of files.filter((n) => /^entry-.*\.js$/.test(n))) {
  const b = read(f);
  console.log('lazy', f, b.length, gzipSync(b).length, gzipSync(b, { level: 9 }).length);
}
// the city's plan: words plan.js alone holds (a site's description, a sign's id), never in a first-load chunk
const PLAN_WORDS = ['the busiest street: stalls down both curbs', 'sign-strip-south'];
const planIn = (f) => PLAN_WORDS.some((w) => read(f).includes(w));
const planFirst = [...first].filter(planIn);
const planLazy = files.filter((f) => f.endsWith('.js') && !first.has(f) && PLAN_WORDS.every((w) => read(f).includes(w)));
const planOk = planFirst.length === 0 && planLazy.length > 0;
console.log(`${planOk ? 'all good' : 'FAIL'}: the city's plan is ${planFirst.length ? `IN THE FIRST LOAD (${planFirst.join(', ')})` : 'not in the first load'}; lazy chunks that hold it: ${planLazy.join(', ') || 'NONE (the plan words are stale?)'}`);
const growth = total[1] - PRE_MARTIA_GZ;
const ok = growth <= BUDGET_GZ;
console.log(`${ok ? 'all good' : 'FAIL'}: the first load is ${growth >= 0 ? '+' : ''}${growth} B gzip over main 6bb20f8 (budget ${BUDGET_GZ}, ${BUDGET_GZ - growth} B left)`);

// the city's lazy chunks (see the head): the entry, then — again and again until nothing more joins — each chunk of
// the entry's static closure outside the first load whose every static importer is already the city's or one of
// Martia's other lazy parts
const cityEntry = files.find((n) => /^entry-.*\.js$/.test(n));
const importsOf = new Map(files.filter((f) => f.endsWith('.js')).map((f) => [f, staticOf(read(f).toString())]));
const closure = new Set();
for (const q = cityEntry ? [cityEntry] : []; q.length; ) {
  const f = q.shift();
  if (closure.has(f) || !importsOf.has(f) || first.has(f)) continue;
  closure.add(f);
  q.push(...importsOf.get(f));
}
const city = new Set(cityEntry ? [cityEntry] : []);
for (let grew = true; grew; ) {
  grew = false;
  for (const f of closure) {
    if (city.has(f)) continue;
    const importers = [...importsOf].filter(([g, list]) => g !== f && list.includes(f)).map(([g]) => g);
    if (importers.every((g) => city.has(g) || CITY_PARTS.test(g))) {
      city.add(f);
      grew = true;
    }
  }
}
const cityRows = [...city].map((f) => [f, gzipSync(read(f)).length]);
const cityGz = cityRows.reduce((a, [, n]) => a + n, 0);
const shared = [...closure].filter((f) => !city.has(f));
const cityOk = !!cityEntry && cityGz <= CITY_BUDGET_GZ;
console.log(`${cityOk ? 'all good' : 'FAIL'}: the city's lazy chunks are ${cityEntry ? `${cityGz} B gzip (${cityRows.map(([f, n]) => `${f} ${n}`).join(' + ')}; budget ${CITY_BUDGET_GZ}, ${CITY_BUDGET_GZ - cityGz} B left)` : 'NOT FOUND (no entry-*.js chunk)'}; pulled but the rest of the game's too, not counted: ${shared.join(', ') || 'none'}`);
process.exit(ok && planOk && cityOk ? 0 : 1);
