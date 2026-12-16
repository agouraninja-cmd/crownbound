// Photograph the outfits of the five paths on the armor bench (scripts/bench/armor.html):
//   node scripts/bench/armor.mjs                      every shot, to scripts/bench/armor-<name>.png
//   node scripts/bench/armor.mjs sword1 wizard2       just these (an outfit and its tier, at rest)
//   node scripts/bench/armor.mjs sword1 -- peace=1    extra query after `--` goes on every shot
// The bench is served by the dev server on a port of its own:  npx vite --port 5201 --strictPort
// The shots: every outfit × tier at rest (sword0 … meric2); one mid-stride and one crouched for each path
// (sword-stride, sword-crouch …); the crowned head (crown, crown-sword); each thing held, as it is carried and
// in the pose it is used in (wand, wand-cast, staff, staff-walk, staff-cast, book, book-read, crossbow,
// crossbow-aim …); the weapon slung behind each outfit (slung…); `count`, which prints every outfit's numbers.
// GEAR · LOOKS: `blades` (every material's sword and mace); the worn armor layer in bronze over the swordsman's,
// the artificer's, the meric's and the wizard's outfits and the plain tunic, at rest, mid-stride and crouched
// (layer-sword, layer-sword-stride, layer-sword-crouch, … layer-plain-crouch), in mail (mail-…), over the dragic's
// (layer-dragic: bracers) and a Lord meric's bark and leaves (layer-meric-lord, mail-meric-lord), in other metals (layer-orichalcum, layer-star-iron), a tinted sword in hand
// (steel-bronze); a mare in barding, standing and mid-gallop, in three metals (horse-bronze, horse-bronze-gallop,
// horse-chain…, horse-orichalcum…), none (horse), at grass (horse-graze), and the barding alone (horse-form).
// The layer swinging the weapon in hand (layer-sword-swing, mail-artificer-swing), sat by a fire (layer-plain-sit,
// mail-wizard-sit) and astride his mare in barding to match, at a stand, a canter and a gallop (layer-sword-ride,
// mail-plain-ride, layer-artificer-ride).
// Prints each shot's report — the outfit's triangles and meshes, the body's meshes it hides, the net draw
// calls, the thing in hand — and exits non-zero on a page error, a NaN, an outfit that does not come off
// clean, or two rigs that share anything.
import puppeteer from 'puppeteer-core';

const PATHS = ['sword', 'wizard', 'artificer', 'dragic', 'meric'];
const CLOSE = 'views=20,4,1.5,0.62;-90,4,1.5,0.62;180,20,1.5,0.62;90,4,1.5,0.62';
const WIDE = 'ahead=0.4&views=-90,6,4.1,0.42;-35,10,4.1,0.42;150,14,4.1,0.42';
const RIDE = 'views=-90,6,3.4,-0.2;-30,12,3.4,-0.2;150,14,3.4,-0.2'; // a man astride, the horse under him in the frame
const TALL = 'ahead=0.3&views=-90,4,4.8,0.62;-35,8,4.8,0.62;150,12,4.8,0.62';
const ALL = [
  ['count', 'path=sword&tier=0&count=1'],
  ...PATHS.flatMap((p) => [0, 1, 2].map((t) => [`${p}${t}`, `path=${p}&tier=${t}`])),
  ['sword-stride', 'path=sword&tier=2&pose=stride'],
  ['sword-crouch', 'path=sword&tier=1&pose=crouch'],
  ['wizard-stride', 'path=wizard&tier=2&pose=stride&hand=staff'],
  ['wizard-crouch', 'path=wizard&tier=1&pose=crouch'],
  ['artificer-stride', 'path=artificer&tier=2&pose=stride'],
  ['artificer-crouch', 'path=artificer&tier=0&pose=crouch'],
  ['dragic-stride', 'path=dragic&tier=2&pose=stride'],
  ['dragic-crouch', 'path=dragic&tier=1&pose=crouch'],
  ['meric-stride', 'path=meric&tier=2&pose=stride'],
  ['meric-crouch', 'path=meric&tier=1&pose=crouch'],
  ['wizard-sprint', 'path=wizard&tier=2&pose=sprint&hand=staff'],
  ['crown', `crowned=1&${CLOSE}`],
  ['crown-sword', 'path=sword&tier=2&crowned=1'],
  ['wand', `path=wizard&tier=0&hand=wand&${WIDE}`],
  ['wand-cast', `path=wizard&tier=0&hand=wand&pose=art&art=cast&at=0.6&${WIDE}`],
  ['staff', `path=wizard&tier=1&hand=staff&${TALL}`],
  ['staff-walk', `path=wizard&tier=1&hand=staff&pose=stride&${TALL}`],
  ['staff-sprint', `path=wizard&tier=0&hand=staff&pose=sprint&${TALL}`],
  ['staff-crouch', `path=wizard&tier=2&hand=staff&pose=crouch&${TALL}`],
  ['staff-cast', `path=wizard&tier=1&hand=staff&pose=art&art=cast&at=0.6&${TALL}`],
  ['staff-raise', `path=wizard&tier=2&hand=staff&pose=art&art=raise&at=0.6&${TALL}`],
  ['book', `path=wizard&tier=1&hand=book&${WIDE}`],
  ['book-read', `path=dragic&tier=0&hand=book&pose=read&${WIDE}`],
  ['book-flick', `path=wizard&tier=0&hand=book&pose=art&art=flick&at=0.5&${WIDE}`],
  ['crossbow', `path=artificer&tier=1&hand=crossbow&${WIDE}`],
  ['crossbow-level', `path=artificer&tier=1&hand=crossbow&pose=aim&${WIDE}`],
  ['crossbow-aim', `path=artificer&tier=2&hand=crossbow&pose=art&art=aim&at=0.6&${WIDE}`],
  ['slung', 'path=sword&tier=2&peace=1&weapon=3'],
  ['slung-wizard', 'path=wizard&tier=2&hand=staff&weapon=2'],
  ['slung-artificer', 'path=artificer&tier=2&peace=1&weapon=4'],
  // GEAR · LOOKS
  ['blades', 'blades=1'],
  ...[['sword', 'path=sword&tier=1'], ['artificer', 'path=artificer&tier=1'], ['meric', 'path=meric&tier=1'], ['wizard', 'path=wizard&tier=1'], ['plain', 'tier=0']].flatMap(([n, o]) => [
    [`layer-${n}`, `${o}&armor=bronze`],
    [`layer-${n}-stride`, `${o}&armor=bronze&pose=stride`],
    [`layer-${n}-crouch`, `${o}&armor=bronze&pose=crouch`],
    [`mail-${n}`, `${o}&armor=chain`],
    [`mail-${n}-stride`, `${o}&armor=chain&pose=stride`],
  ]),
  ['layer-dragic', 'path=dragic&tier=1&armor=bronze'],
  ['mail-dragic', 'path=dragic&tier=2&armor=chain&pose=stride'],
  ['layer-meric-lord', 'path=meric&tier=2&armor=bronze'],
  ['mail-meric-lord', 'path=meric&tier=2&armor=chain'],
  ['layer-lord', 'path=artificer&tier=2&armor=tempered-steel'],
  ['layer-orichalcum', 'path=sword&tier=2&armor=orichalcum&pose=stride'],
  ['layer-star-iron', 'path=wizard&tier=2&armor=star-iron'],
  ['steel-bronze', `path=sword&tier=1&weapon=3&metal=bronze&armor=bronze&${CLOSE}`],
  ['steel-mace', 'path=artificer&tier=2&weapon=4&metal=cobalt-steel&armor=cobalt-steel&pose=stride'],
  // swinging, sat by a fire, and astride (his own mare, in barding to match): the layer in every pose
  ['layer-sword-swing', 'path=sword&tier=1&weapon=3&metal=bronze&armor=bronze&pose=swing'],
  ['mail-artificer-swing', 'path=artificer&tier=1&weapon=4&metal=chain&armor=chain&pose=swing&at=0.6'],
  ['layer-plain-sit', 'armor=bronze&pose=sit'],
  ['mail-wizard-sit', 'path=wizard&tier=1&armor=chain&pose=sit'],
  ['layer-sword-ride', `path=sword&tier=2&armor=bronze&pose=ride&barding=bronze&${RIDE}`],
  ['mail-plain-ride', `armor=chain&pose=ride&barding=chain&speed=7&${RIDE}`],
  ['layer-artificer-ride', `path=artificer&tier=1&armor=orichalcum&pose=ride&barding=orichalcum&speed=12&${RIDE}`],
  ['horse', 'horse=1'],
  ...['bronze', 'chain', 'orichalcum'].flatMap((m) => [[`horse-${m}`, `horse=1&barding=${m}`], [`horse-${m}-gallop`, `horse=1&barding=${m}&gait=gallop&at=0.1`]]),
  ['horse-graze', 'horse=1&barding=star-iron&gait=graze'],
  ['horse-trot', 'horse=1&barding=adamant&gait=trot&saddled=0'],
  ['horse-form', 'horse=1&barding=bronze&model=1'],
];

const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const names = cut < 0 ? argv : argv.slice(0, cut);
const extra = cut < 0 ? '' : argv.slice(cut + 1).map((e) => '&' + e).join('');
const wanted = names.length ? ALL.filter(([n]) => names.includes(n)) : ALL;
const port = process.env.BENCH_PORT || 5201;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let failed = false;
try {
  for (const [name, query] of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = `scripts/bench/armor-${name}.png`;
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/armor.html?${query}${extra}`, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__bench, { timeout: 120000 });
      await new Promise((r) => setTimeout(r, 300));
      const report = await page.evaluate(() => window.__bench);
      await page.screenshot({ path: out });
      const errors = [...pageErrors, ...report.errors];
      if (errors.length || report.nan || report.restores === false || report.twoRigs === false || report.layerAgain === true) failed = true;
      console.log(JSON.stringify({ shot: out, ...report, errors }));
    } catch (e) {
      failed = true;
      console.error(`${name}: the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
