// The first load of a built game (dist/): the script index.html names and every chunk it imports statically (the
// same rule as martia-contract.node.mjs --dist), with each file's bytes and gzip (node's default level, and level 9),
// plus the css the page links; then each lazy entry chunk (the city of Martia is one: it must NOT be in the first load).
//
//   npx vite build --outDir <dir>  &&  node scripts/bench/first-load.mjs <dir>
//
// The budget (Martia, 2026-12-15): the first load may grow at most 32,768 B gzip (default level) over the build
// before Martia, which measured 944,974 B gzip. Prints the totals; exits 1 if the budget is broken.
import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';

const PRE_MARTIA_GZ = 944974;
const BUDGET_GZ = 32768;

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
const growth = total[1] - PRE_MARTIA_GZ;
const ok = growth <= BUDGET_GZ;
console.log(`${ok ? 'all good' : 'FAIL'}: the first load is ${growth >= 0 ? '+' : ''}${growth} B gzip over the build before Martia (budget ${BUDGET_GZ})`);
process.exit(ok ? 0 : 1);
