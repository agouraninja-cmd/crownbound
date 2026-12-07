// The Ascension's scenarios (v5: the Four Paths, the Character tab, Sir Warin's
// work, the Coronation), in a file of their own beside smoke.mjs — which opens
// the browser, loads the game once on a blank save, and hands this what it
// needs. Each scenario seeds the saves it wants (`load(seed)`) and reads the
// game through window.__game.ascent.
//   node scripts/smoke.mjs paths        the four paths: the choosing and its warning, lessons, every
//                                       path's arts, the wizard's spellcasters, the artificer's bench
//   node scripts/smoke.mjs character    the Character tab beside Settings on Esc
//   node scripts/smoke.mjs ascension    Sir Warin's work: wolves, the boar, the bandits, the militia —
//                                       by arms and by wits — and what a fall costs
//   node scripts/smoke.mjs coronation   the ceremony, held once, and the crown worn after
//
// Wherever a number is checked it is worked out from the game's own tables
// (window.__game.CONFIG, ascent.rules), so re-tuning does not break the suite.
// Fights and arts are STEPPED BY HAND inside one evaluate (the player, then the
// arts, the foes and their work, sixty times a second of the world's time), as
// the `body` scenario steps the player: their numbers do not hang on the
// software renderer's frame rate.

export const ASCENT_SCENARIOS = ['paths', 'character', 'ascension', 'coronation'];

export async function runAscent(scenario, { page, errors, PORT, DAY, WAIT, promptOffered }) {
  const want = (ok, what) => {
    if (!ok) errors.push(`${scenario}: ${what}`);
    return !!ok;
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const g = (fn, arg) => page.evaluate(fn, arg);
  const until = async (test, arg, ms = 30000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await g(test, arg)) return true;
      await wait(200);
    }
    return false;
  };
  const dstr = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const toasts = () => g(() => (window.__seen?.toasts ?? []).join(' | '));
  const captions = () => g(() => (window.__seen?.captions ?? []).join(' | '));

  // ---------- a save to begin from ----------
  // levels: [Athleticism, Intelligence, Wisdom, Influence] — they must add up to the rank given.
  const FLOOR = { Peasant: 4, Squire: 12, Knight: 25, Lord: 45, King: 70 };
  const CEIL = { Peasant: 11, Squire: 24, Knight: 44, Lord: 69, King: 999 };
  const learned = (...ids) => Object.fromEntries(ids.map((id) => [id, dstr(-3)]));
  function seed({ rank = 'Peasant', levels = [1, 1, 1, 1], name = 'Wat', coins = 0, owned = [], wielded = 'stick', path = null, arc = null, met = null, folk = null, coronationAt = null, history = [] } = {}) {
    const total = levels.reduce((a, b) => a + b, 0);
    if (total < FLOOR[rank] || total > CEIL[rank]) throw new Error(`a ${rank} has ${FLOOR[rank]}–${CEIL[rank]} levels: ${total} given`);
    const iso = new Date().toISOString();
    const [ath, int, wis, inf] = levels.map((level) => ({ level, xp: 0 }));
    return {
      saveVersion: 14,
      createdAt: iso,
      lastPlayedAt: iso,
      lastQuestDate: dstr(-1),
      rank,
      stats: { ath, int, wis, inf },
      coins,
      treasury: { name: '', current: 0, goal: 10000, pledge: 0, log: [], rolls: [], conquered: [] },
      streak: { current: 1, best: 3 },
      quests: {
        daily: { date: dstr(0), deeds: [] },
        weekly: { text: '', completed: false, weekStart: '2020-01-06' },
        monthly: { text: '', completed: false, monthStart: '2020-01-01' },
        epic: { text: '', progressPct: 0 },
      },
      history: [{ date: dstr(-1), questText: 'Lifted', statTrained: 'ath', type: 'daily' }, ...history],
      chronicle: [],
      daysPlayed: 30,
      stamina: { current: 480, date: dstr(0) },
      counters: { date: dstr(0), dummyHits: 0, ratsKilled: 0 },
      sleep: { retiredAt: null, lastRewardDate: null, wellRestedDate: null, log: [] },
      shop: { owned },
      chest: { wielded, loaves: 0 },
      farm: { stage: 0, done: [], workedOn: null, part: {} },
      coronationAt,
      thatch: { begun: dstr(-30) },
      name,
      ...(path ? { path } : {}),
      ...(arc ? { arc } : {}),
      ...(met ? { met } : {}),
      ...(folk ? { folk } : {}),
    };
  }
  const pathOf = (id, arts, more = {}) => ({ id, chosenAt: new Date().toISOString(), learned: learned(...arts), ...more });

  // The seed is put in place by the NEW page, before any of the game's own code
  // runs: nothing the page being left may still save can undo it.
  await page.evaluateOnNewDocument(() => {
    const s = sessionStorage.getItem('smoke-seed');
    if (s === null) return;
    sessionStorage.removeItem('smoke-seed');
    localStorage.setItem('crownbound_save', s);
  });

  // ---------- the world stepped by hand, and what is struck in the yard ----------
  const rig = () =>
    g(() => {
      const G = window.__game;
      const A = G.ascent;
      const p = G.player;
      const DT = 1 / 60;
      const hits = [];
      A.trainer.onStruck = (t, d) => hits.push({ kind: t.kind, x: t.x, z: t.z, d });
      const key = (code, k) => window.dispatchEvent(new KeyboardEvent('keydown', { code, key: k, bubbles: true }));
      window.__v5 = {
        hits,
        run(seconds) {
          const yaw = G.orbitCam.getYaw();
          for (let i = 0; i < Math.round(seconds / DT); i++) {
            p.update(DT, yaw, G.colliders);
            A.update(DT);
          }
        },
        // stepped until the test holds: → the seconds it took, or -1
        runUntil(test, max = 8) {
          const yaw = G.orbitCam.getYaw();
          for (let t = 0; t < max; t += DT) {
            p.update(DT, yaw, G.colliders);
            A.update(DT);
            if (test()) return t + DT;
          }
          return -1;
        },
        // set down on his feet, whole, turned to a spot, the eye behind him (an art is aimed where the eye looks)
        put(x, z, fx, fz) {
          p.respawn(x, z);
          const yaw = Math.atan2(fx - x, fz - z);
          p.faceYaw(yaw);
          G.orbitCam.setView(yaw + Math.PI, 0.22, 5.2);
          A.arts.reset();
          A.arts.readyAll();
          hits.length = 0;
        },
        art: (n) => key(`Digit${n}`, String(n)), // the number key itself: ascent.js's own listener
        F: () => key('KeyF', 'f'), // player.js's own listener: an art of the hand or the air, else the plain swing
        X: () => key('KeyX', 'x'),
        stamina: () => G.getState().stamina.current,
        taken: () => hits.map((h) => [h.kind, +h.d.toFixed(3)]),
      };
    });

  const load = async (save, extra = '') => {
    if (save) await g((s) => sessionStorage.setItem('smoke-seed', s), JSON.stringify(save));
    await page.goto(`http://localhost:${PORT}/?smoke=${scenario}${DAY}${extra}`, { waitUntil: WAIT, timeout: 60000 });
    want(await until(() => !!window.__game?.ascent && window.__game.player.isEnabled(), null, 60000), 'the game never came up after a load');
    await wait(1200);
    await rig();
  };

  // a talk heard to its end: `pick(shown, said)` chooses a reply (its index); → the lines said
  const talk = async (pick = () => 0, max = 600) => {
    const said = [];
    let idle = 0;
    for (let i = 0; i < max; i++) {
      const now = await g(() => ({ live: window.__game.folk.talking(), shown: window.__game.folk.talkShown(), aside: document.querySelector('#talk [data-talk-aside]')?.textContent ?? '' }));
      if (!now.live) {
        if (++idle > 12) break;
        await wait(200);
        continue;
      }
      idle = 0;
      const shown = now.shown;
      if (!shown || !shown.written || shown.call) {
        await wait(150);
        continue;
      }
      if (said.at(-1)?.text !== shown.text || said.at(-1)?.replies?.join() !== shown.replies?.join()) said.push({ who: shown.who, text: shown.text, replies: shown.replies, aside: now.aside });
      if (shown.replies) {
        const k = await pick(shown, said);
        if (k === null) break;
        await page.keyboard.press(`Digit${k + 1}`);
      } else await page.keyboard.press('Enter');
      await wait(340);
    }
    return said;
  };
  const heard = (said, re) => said.some((l) => re.test(l.text) || re.test(l.aside ?? ''));
  const withinBox = (said, whose) => {
    for (const l of said) want(l.text.length <= 118, `${whose}: a line of ${l.text.length} letters (“${l.text.slice(0, 60)}…”)`);
  };
  // the keys his again, no talk staged
  const free = (ms = 30000) => until(() => !window.__game.folk.visiting() && !window.__game.folk.talking() && window.__game.player.isEnabled(), null, ms);
  const vitals = () =>
    g(() => {
      const G = window.__game;
      const s = G.getState();
      return { stamina: s.stamina.current, cap: s.stamina.current, coins: s.coins, xp: Object.values(s.stats).reduce((n, v) => n + v.level * 100000 + v.xp, 0), streak: s.streak.current, best: s.streak.best, hp: G.player.hp, mode: G.player.mode, rank: s.rank };
    });
  const samePay = (a, b, what) => want(a.coins === b.coins && a.xp === b.xp && a.streak === b.streak && a.best === b.best && b.stamina <= a.stamina, `${what} paid or took something (${JSON.stringify(a)} → ${JSON.stringify(b)})`);
  const frames = (n = 2) => g((n) => new Promise((r) => { let k = n; const f = () => (--k <= 0 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  const yard = () =>
    g(() => {
      const A = window.__game.ascent;
      const P = A.places();
      const T = A.trainer.targets;
      const at = ({ x, z, r }) => ({ x, z, r });
      return { warin: P.warin, knight: { x: A.trainer.spot.x, z: A.trainer.spot.z }, pells: T.filter((t) => t.kind === 'pell').map(at), butt: at(T.find((t) => t.kind === 'butt')), bench: { x: A.trainer.bench.x, z: A.trainer.bench.z, facing: A.trainer.bench.facing } };
    });
  const put = async (x, z, fx, fz) => {
    await g(([x, z, fx, fz]) => window.__v5.put(x, z, fx, fz), [x, z, fx, fz]);
    await frames(2);
  };
  // E at Sir Warin, from a guest's distance
  const toWarin = async (Y) => {
    await put(Y.warin.x, Y.warin.z, Y.knight.x, Y.knight.z);
    const offer = await promptOffered();
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.folk.talking(), null, 20000), 'E by Sir Warin began no talk');
    return offer;
  };

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'paths') {
    await rig();

    // 0) the tables: four paths of four virtues, six arts each, taught in turn; the swordsman's armor the best
    const tables = await g(() => {
      const { rules: R } = window.__game.ascent;
      const C = window.__game.CONFIG;
      const bad = [];
      const grows = { sword: 'ath', wizard: 'wis', artificer: 'int', sorcerer: 'inf' };
      if (R.PATH_ORDER.length !== 4) bad.push(`${R.PATH_ORDER.length} paths, not four`);
      for (const [id, v] of Object.entries(grows)) if (R.PATHS[id]?.virtue !== v) bad.push(`the ${id} does not grow from ${v}`);
      for (const id of R.PATH_ORDER) {
        const arts = R.artsOf(id);
        if (arts.length !== 6 || arts.some((a, i) => a.slot !== i + 1)) bad.push(`${id}: not six arts on the keys 1–6`);
        if (arts[0].level !== 1) bad.push(`${id}: its first art is not taught at level 1`);
        for (let i = 1; i < arts.length; i++) if (arts[i].level <= arts[i - 1].level) bad.push(`${id}: ${arts[i].id} is not taught later than ${arts[i - 1].id}`);
        for (const a of arts) {
          if (!(a.cost > 0)) bad.push(`${a.id} costs no stamina`);
          if (!(a.lesson?.length >= 2)) bad.push(`${a.id}: no lesson`);
          for (const line of a.lesson ?? []) if (line.length > 118) bad.push(`${a.id}: a lesson line of ${line.length} letters`);
        }
        const armor = C.paths.armor[id];
        if (!(armor[0] > 0 && armor[0] < armor[1] && armor[1] < armor[2] && armor[2] < 1)) bad.push(`${id}: its outfit does not grow with his rank`);
      }
      for (let t = 0; t < 3; t++) for (const id of ['wizard', 'artificer', 'sorcerer']) if (C.paths.armor.sword[t] <= C.paths.armor[id][t]) bad.push(`the swordsman's armor is not the best at tier ${t} (against the ${id})`);
      const sword = R.ARTS.filter((a) => a.path === 'sword');
      if (!sword.some((a) => a.does.some((d) => d.kind === 'bolt' && d.range >= 12))) bad.push('the swordsman has no long-range art');
      if (!sword.some((a) => a.slot === 'air') || !sword.some((a) => a.cast.air && typeof a.slot === 'number')) bad.push('the swordsman has no art of the air');
      const wiz = R.artsOf('wizard');
      if (!wiz.some((a) => a.cast.hands) || !wiz.some((a) => !a.cast.hands)) bad.push('the wizard has not both lesser spells (a bare hand) and great ones (the spellcaster)');
      if (!R.artsOf('sorcerer').every((a) => a.cast.hands)) bad.push('a sorcerer’s art wants something in the hand');
      if (!R.artsOf('artificer').some((a) => a.cast.show)) bad.push('the artificer has no device shown in his hands');
      return bad;
    });
    for (const b of tables) want(false, b);

    // 1) a peasant: the knight is there, teaches nothing yet, and says how far off a Squire is
    const Y = await yard();
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    {
      await put(Y.warin.x, Y.warin.z, Y.knight.x, Y.knight.z);
      const offer = await promptOffered();
      want(/talk with the knight/.test(offer), `a stranger's prompt by the knight says “${offer}”`);
      const before = await vitals();
      for (const k of ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'KeyX']) await page.keyboard.press(k);
      await wait(600);
      const after = await vitals();
      want(after.stamina === before.stamina && after.mode === 'normal', 'the number keys did something for a man with no path');
      want(await g(() => document.getElementById('hud-arts').classList.contains('hidden') && document.getElementById('hud-path').classList.contains('hidden')), 'an art bar or a path is shown to a man with none');
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 20000), 'E by the knight began no talk');
      const said = await talk((shown) => Math.max(0, shown.replies.indexOf('What do you teach?')));
      want(await free(), 'the keys never came back after the peasant’s talk');
      withinBox(said, 'the peasant’s talk');
      want(heard(said, /I am Sir Warin/) && heard(said, /Four paths\./) && heard(said, /chosen once/), `the knight did not say who he is and what he teaches (${said.map((l) => l.text).join(' / ')})`);
      const short = C.ranks.find((r) => r.title === 'Squire').totalLevels - 4;
      want(heard(said, new RegExp(`${short} more virtue levels and you are a Squire`)), 'he did not say how far off a Squire is');
      const s = await g(() => ({ met: window.__game.getState().met?.warin, path: window.__game.getState().path ?? null, can: window.__game.ascent.rules.canChoosePath(), took: window.__game.ascent.rules.choosePath('sword') }));
      want(s.met === true, 'the meeting with Sir Warin was not kept');
      want(s.path === null && !s.can && s.took === false, 'a peasant could choose a path');
      samePay(before, await vitals(), 'the peasant’s talk');
      await put(Y.warin.x, Y.warin.z, Y.knight.x, Y.knight.z);
      want(/talk with Sir Warin/.test(await promptOffered()), 'once met, his prompt does not name him');
      // the pells are free: a peasant's stick strikes one for the stick's own 1
      const swing = await g(([pell]) => {
        const V = window.__v5;
        V.put(pell.x - 1.4, pell.z, pell.x, pell.z);
        const s0 = V.stamina();
        V.F();
        V.run(1.2);
        return { hits: V.taken(), spent: s0 - V.stamina() };
      }, [Y.pells[1]]);
      want(swing.hits.length === 1 && swing.hits[0][0] === 'pell' && swing.hits[0][1] === 1, `a peasant's swing at a pell: ${JSON.stringify(swing.hits)}`);
      want(swing.spent === C.stamina.attackCost, `a peasant's swing cost ${swing.spent} stamina`);
    }

    // 2) a Squire: the choosing, with its warning — and the first lesson (the Wizard)
    await load(seed({ rank: 'Squire', levels: [3, 3, 3, 3] }));
    {
      const before = await vitals();
      want(await g(() => window.__game.ascent.rules.canChoosePath()), 'a Squire with no path cannot choose one');
      const offer = await toWarin(Y);
      want(/talk with the knight/.test(offer), `a new Squire's prompt by the knight says “${offer}”`);
      const count = { menu: 0, sure: 0 };
      let keptNothing = null;
      const said = await talk(async (shown) => {
        const r = shown.replies;
        const at = (start) => r.findIndex((x) => x.startsWith(start));
        if (at('How does a path grow?') >= 0) {
          // the menu of paths: first how a path grows, then the Wizard — and after thinking again, the Wizard once more
          if (count.menu++ === 0) return at('How does a path grow?');
          if (count.sure === 1 && keptNothing === null) keptNothing = await g(() => !window.__game.getState().path);
          return at('The Wizard');
        }
        if (at('I choose the Wizard') >= 0) return at('I choose the Wizard');
        if (at('I understand. I choose the Wizard.') >= 0) return count.sure++ === 0 ? at('Let me think again') : 0;
        return 0;
      });
      await page.screenshot({ path: 'scripts/smoke-paths-chosen.png' });
      want(await free(), 'the keys never came back after the choosing');
      withinBox(said, 'the choosing');
      const menu = said.find((l) => l.replies?.some((x) => x.startsWith('The Swordsman')));
      want(menu && ['The Swordsman (Athleticism)', 'The Wizard (Wisdom)', 'The Artificer (Intelligence)', 'The Sorcerer (Influence)'].every((x) => menu.replies.includes(x)), `the four paths were not offered, each with its virtue (${menu?.replies})`);
      // the warning, heard before he may say yes
      const order = (re) => said.findIndex((l) => re.test(l.text));
      const yes = said.findIndex((l) => l.replies?.includes('I understand. I choose the Wizard.'));
      for (const [re, what] of [
        [/Before you say yes, hear how this works/, 'that there is something to hear first'],
        [/A path is only as strong as your Wisdom/, 'that a path is as strong as its virtue'],
        [/every level of Wisdom makes every art strike harder/, 'that each level makes the arts stronger'],
        [/Nothing raises Wisdom but real deeds/, 'that only real deeds raise it'],
        [/neglect your Wisdom, and you will be a poor Wizard/, 'what neglect costs'],
      ])
        want(order(re) >= 0 && order(re) < yes, `the warning does not say ${what} before the choice is made`);
      want(heard(said, /One path, for good\. There is no changing it later\. Are you sure\?/), 'he is not told the choice is for good');
      want(keptNothing === true, '“Let me think again” kept a path all the same');
      want(heard(said, /You are a Wizard of Brackenley/) && heard(said, /a wand, a spell book, a staff\. X changes/), 'the Wizard was not told what he is and what he casts through');
      want(heard(said, /Now\. Your first lesson\./) && heard(said, /Point, and mean it/) && heard(said, /You have learned Firebolt\. Press 1 to use it\./), 'the first lesson was not taught');
      await wait(900);
      const w = await g(() => {
        const G = window.__game;
        const s = G.getState();
        const A = G.ascent;
        return {
          path: s.path,
          met: s.met?.warin,
          types: s.history.map((h) => h.type),
          told: s.history.map((h) => h.questText),
          armor: G.player.armor,
          hand: A.state().hand,
          worn: A.armor.worn(),
          line: document.getElementById('hud-path').classList.contains('hidden') ? '' : document.getElementById('hud-path').textContent,
          barShown: !document.getElementById('hud-arts').classList.contains('hidden'),
          tiles: [...document.querySelectorAll('#hud-arts .art-tile')].map((t) => `${t.dataset.slot}:${t.dataset.art}:${t.dataset.state}:${t.querySelector('.art-note').textContent}`),
          again: A.rules.choosePath('sword'),
          can: A.rules.canChoosePath(),
        };
      });
      console.log('chosen:', JSON.stringify(w));
      want(w.path?.id === 'wizard' && !!w.path.chosenAt && w.path.focus === 'wand', `the path was not kept as the Wizard's, wand in hand (${JSON.stringify(w.path)})`);
      want(!!w.path?.learned?.firebolt && Object.keys(w.path.learned).length === 1, 'Firebolt alone should be learned');
      want(w.types.includes('path') && w.types.includes('lesson') && w.told.includes('Chose the path of the Wizard') && w.told.includes('Learned Firebolt from Sir Warin'), 'the choosing and the lesson are not in the deed list');
      want(w.met === true, 'the meeting was not kept');
      want(w.armor === C.paths.armor.wizard[0], `his outfit turns aside ${w.armor}, not a Squire wizard's ${C.paths.armor.wizard[0]}`);
      want(w.worn.path === 'wizard' && w.worn.tier === 0 && w.worn.pieces > 0 && !w.worn.crowned, `he is not dressed as a Squire wizard (${JSON.stringify(w.worn)})`);
      want(w.hand === 'wand', `the wand is not in his hand (${w.hand})`);
      want(w.line === 'Wizard', `his path is not written under his rank (“${w.line}”)`);
      want(w.barShown && w.tiles.join(' ') === '1:firebolt:ready: 2:frost:unlearned:ask Sir Warin 3:ward:locked:Wisdom 5 4:fireball:locked:Wisdom 8 5:chain:locked:Wisdom 12 6:starfall:locked:Wisdom 18', `the art bar reads ${w.tiles.join(' ')}`);
      want(w.again === false && w.can === false, 'a path could be chosen twice');
      samePay(before, await vitals(), 'the choosing');

      // an art he could be taught, pressed: he is sent to Sir Warin for it
      await put(Y.butt.x, Y.butt.z + 6, Y.butt.x, Y.butt.z);
      await page.keyboard.press('Digit2');
      want(await until(() => /Sir Warin can teach you Frost Shard now/.test((window.__seen?.toasts ?? []).join('|')), null, 8000), 'pressing an art he is ready for does not send him to Sir Warin');

      // a visit: what comes next, how the path grows, the work he has (left for now), and the next art taught
      const offer2 = await toWarin(Y);
      want(/talk with Sir Warin/.test(offer2), `a squire's prompt by Sir Warin says “${offer2}”`);
      const asked = new Set();
      const visit = await talk((shown) => {
        const r = shown.replies;
        const at = (start) => r.findIndex((x) => x.startsWith(start));
        for (const q of ['What comes next?', 'How does my path grow?', 'Is there work for me?']) {
          if (at(q) >= 0 && !asked.has(q)) {
            asked.add(q);
            return at(q);
          }
        }
        if (at('Not yet') >= 0) return at('Not yet');
        if (at('Teach me') >= 0) return at('Teach me');
        return r.length - 1;
      });
      want(await free(), 'the keys never came back after the visit');
      withinBox(visit, 'a squire’s visit');
      want(heard(visit, /You have grown\. Wisdom 3\. I have something new for you\./), 'he does not say a new art is ready');
      want(visit[0]?.replies?.[0] === 'Teach me Frost Shard', `the visit does not offer the next art first (${visit[0]?.replies})`);
      want(heard(visit, /Frost Shard — and you are ready for it now/), '“What comes next?” does not name the art that is ready');
      want(heard(visit, /Wolves have come down into the Brackenwood/) && heard(visit, new RegExp(`${C.arc.wolves.pay} coins for the pack\\. Coins only`)), 'a Squire is not offered the wolves, for coin only');
      want(heard(visit, /Then it will keep/), '“Not yet” was not taken for an answer');
      want(heard(visit, /Cold is for choosing where it happens/) && heard(visit, /You have learned Frost Shard\. Press 2 to use it\./), 'Frost Shard was not taught');
      const v = await g(() => ({ learned: Object.keys(window.__game.getState().path.learned), arc: window.__game.getState().arc ?? null }));
      want(v.learned.join() === 'firebolt,frost', `learned: ${v.learned}`);
      want(!v.arc?.wolves, 'the wolves were taken though he said not yet');

      // the spells, at the straw butt: what each spellcaster does to a Firebolt, and what a bare hand cannot do
      await put(Y.butt.x, Y.butt.z + 6, Y.butt.x, Y.butt.z);
      const spells = await g(([butt]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const C = G.CONFIG;
        const fire = R.artById('firebolt');
        const spark = R.ARTS.find((a) => a.path === 'wizard' && a.slot === 'basic');
        const base = (art) => art.does[0].dmg * C.paths.rankPower[G.getState().rank] * R.pathPower();
        const out = { focus: [] };
        const at = () => V.put(butt.x, butt.z + 6, butt.x, butt.z);
        const hand = () => A.state().hand;
        // the wand: a Firebolt, and at once another (it has not gathered again), and a Spark on F
        at();
        let s0 = V.stamina();
        V.art(1);
        out.mode = G.player.mode;
        V.run(1.2);
        out.wand = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(fire) * R.FOCI.wand.power).toFixed(3), cost: Math.max(1, Math.round(fire.cost * R.FOCI.wand.cost)), left: A.arts.state().cooling.firebolt ?? 0, wait: fire.cooldown * R.FOCI.wand.cooldown };
        s0 = V.stamina();
        V.art(1);
        V.run(0.2);
        out.again = { spent: s0 - V.stamina(), hits: V.hits.length };
        at();
        s0 = V.stamina();
        V.F();
        out.sparkMode = G.player.mode;
        V.run(1.2);
        out.spark = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(spark) * R.FOCI.wand.power).toFixed(3), cost: Math.max(1, Math.round(spark.cost * R.FOCI.wand.cost)) };
        // X: the book, the staff, his weapon, the wand again
        for (const item of ['book', 'staff']) {
          at();
          V.X();
          s0 = V.stamina();
          V.art(1);
          V.run(1.2);
          out.focus.push({ item, hand: hand(), saved: G.getState().path.focus, hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(fire) * R.FOCI[item].power).toFixed(3), cost: Math.max(1, Math.round(fire.cost * R.FOCI[item].cost)) });
        }
        // his weapon in hand: a Squire's bare hand casts nothing, and F is a plain swing again
        at();
        V.X();
        s0 = V.stamina();
        V.art(1);
        V.run(0.6);
        out.bare = { hand: hand(), saved: G.getState().path.focus ?? null, spent: s0 - V.stamina(), hits: V.hits.length, bolts: A.arts.state().bolts };
        s0 = V.stamina();
        V.F();
        out.swingMode = G.player.mode;
        V.run(1.0);
        out.swing = { spent: s0 - V.stamina(), bolts: A.arts.state().bolts };
        V.X();
        out.back = hand();
        // an art above his level
        at();
        s0 = V.stamina();
        V.art(4);
        V.run(0.3);
        out.locked = { spent: s0 - V.stamina(), mode: G.player.mode };
        return out;
      }, [Y.butt]);
      console.log('spells:', JSON.stringify(spells));
      const near = (a, b) => Math.abs(a - b) < 0.02;
      want(spells.mode === 'art', 'key 1 did not begin the Firebolt');
      want(spells.wand.hits.length === 1 && spells.wand.hits[0][0] === 'butt' && near(spells.wand.hits[0][1], spells.wand.dmg), `the wand's Firebolt struck ${JSON.stringify(spells.wand.hits)}, wanted the butt for ${spells.wand.dmg}`);
      want(spells.wand.spent === spells.wand.cost, `the wand's Firebolt cost ${spells.wand.spent}, not ${spells.wand.cost}`);
      want(spells.wand.left > 0 && spells.wand.left < spells.wand.wait, `a Firebolt cast is not gathering again (${spells.wand.left} of ${spells.wand.wait})`);
      want(spells.again.spent === 0 && spells.again.hits === 1, 'a spell still gathering was cast again');
      want(spells.sparkMode === 'art' && spells.spark.hits.length === 1 && near(spells.spark.hits[0][1], spells.spark.dmg) && spells.spark.spent === spells.spark.cost, `F with the wand in hand: ${JSON.stringify(spells.spark)}`);
      for (const f of spells.focus) {
        want(f.hand === f.item && f.saved === f.item, `X did not put the ${f.item} in his hand (${f.hand}, saved ${f.saved})`);
        want(f.hits.length === 1 && near(f.hits[0][1], f.dmg) && f.spent === f.cost, `the ${f.item}'s Firebolt: ${JSON.stringify(f)}`);
      }
      want(spells.focus[1].dmg > spells.focus[0].dmg && spells.focus[0].dmg > spells.wand.dmg, 'the staff does not hit hardest and the wand softest');
      want(spells.focus[0].cost < spells.wand.cost, 'the book is not the thrifty one');
      want(spells.bare.hand === null && spells.bare.saved === null && spells.bare.spent === 0 && spells.bare.hits === 0 && spells.bare.bolts === 0, `a Squire's bare hand cast a spell (${JSON.stringify(spells.bare)})`);
      want(spells.swingMode === 'attack' && spells.swing.spent === C.stamina.attackCost && spells.swing.bolts === 0, `F with his weapon in hand is not a plain swing (${spells.swingMode}, ${JSON.stringify(spells.swing)})`);
      want(spells.back === 'wand', 'a fourth X did not take up the wand again');
      want(spells.locked.spent === 0 && spells.locked.mode === 'normal', 'an art above his level was cast');
      const told = await toasts();
      want(/Spell book in hand\. Thrifty/.test(told) && /Staff in hand\. Mighty/.test(told) && /Your weapon is back in your hand/.test(told) && /Wand in hand\. Quick/.test(told), 'X does not say what is in his hand');
      want(/You need your wand, book or staff in hand to cast \(X\)\. Bare hands come with the rank of Knight\./.test(told), 'a Squire is not told why his bare hand casts nothing');
      want(/Fireball is taught at Wisdom level 8\. Yours is 3\./.test(told), 'he is not told at what level an art is taught');
      // seen: the staff in hand, a Firebolt on its way
      await put(Y.butt.x, Y.butt.z + 6, Y.butt.x, Y.butt.z);
      await g(() => { const V = window.__v5; V.X(); V.X(); V.art(1); V.run(0.3); window.__game.orbitCam.setView(window.__game.player.facing + Math.PI - 0.9, 0.2, 4.2); });
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-paths-wizard.png' });
    }

    // 3) a Knight wizard: the lesser spells from his bare hand, at less power; the great ones still want the spellcaster
    await load(seed({ rank: 'Knight', levels: [3, 3, 16, 3], path: pathOf('wizard', ['firebolt', 'frost', 'ward', 'fireball', 'chain'], { focus: null }), met: { warin: true } }));
    {
      const k = await g(([butt]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const C = G.CONFIG;
        const fire = R.artById('firebolt');
        const ball = R.artById('fireball');
        const rp = C.paths.rankPower.Knight * R.pathPower();
        const out = { armor: G.player.armor, worn: A.armor.worn(), hand: A.state().hand, tiles: A.arts.bar().map((b) => b.state).join() };
        V.put(butt.x, butt.z + 6, butt.x, butt.z);
        let s0 = V.stamina();
        V.art(1);
        V.run(1.3);
        out.bare = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(fire.does[0].dmg * rp * C.paths.handsPower).toFixed(3) };
        V.put(butt.x, butt.z + 6, butt.x, butt.z);
        s0 = V.stamina();
        V.art(4);
        V.run(0.5);
        out.great = { spent: s0 - V.stamina(), hits: V.hits.length, mode: G.player.mode };
        // the Ward, and a blow taken under it
        V.put(butt.x, butt.z + 6, butt.x, butt.z);
        V.art(3);
        V.run(0.8);
        out.guard = G.player.guard;
        G.player.takeDamage(10, G.player.pos.x, G.player.pos.z + 1);
        out.hp = G.player.hp;
        out.max = G.player.maxHp;
        out.ward = R.artById('ward').does[0].guard;
        // the wand taken up: the Fireball flies, and bursts on the butt
        V.put(butt.x, butt.z + 7, butt.x, butt.z);
        V.X();
        s0 = V.stamina();
        V.art(4);
        V.run(2.2);
        out.ball = { hand: A.state().hand, hits: V.taken(), spent: s0 - V.stamina(), burst: +(ball.does[0].burst.dmg * rp * R.FOCI.wand.power).toFixed(3) };
        return out;
      }, [Y.butt]);
      console.log('knight wizard:', JSON.stringify(k));
      const near = (a, b) => Math.abs(a - b) < 0.02;
      want(k.armor === C.paths.armor.wizard[1] && k.worn.tier === 1, `a Knight wizard's outfit: ${k.armor}, tier ${k.worn.tier}`);
      want(k.hand === null, 'he should begin with his weapon in hand');
      want(k.tiles === 'ready,ready,ready,nofocus,nofocus,locked', `a Knight's bare-handed art bar reads ${k.tiles}`);
      want(k.bare.hits.length === 1 && near(k.bare.hits[0][1], k.bare.dmg) && k.bare.spent > 0, `a Knight's bare-handed Firebolt: ${JSON.stringify(k.bare)}`);
      want(k.great.spent === 0 && k.great.hits === 0 && k.great.mode === 'normal', 'a great spell was cast from a bare hand');
      want(/Fireball is too great a spell for bare hands\. Take up your wand, book or staff \(X\)\./.test(await toasts()), 'he is not told a great spell wants the spellcaster');
      want(near(k.guard, k.ward), `the Ward's guard is ${k.guard}`);
      want(near(k.max - k.hp, 10 * (1 - k.armor) * (1 - k.ward)), `a blow of 10 under the Ward and his outfit took ${k.max - k.hp}`);
      want(k.ball.hand === 'wand' && k.ball.spent > 0 && k.ball.hits.some((h) => near(h[1], k.ball.burst)), `the Fireball through the wand: ${JSON.stringify(k.ball)}`);
    }

    // 4) a Lord swordsman: his swing is his path's, and the six arts — the lunge, the whirl, the air, the wind's edge
    await load(seed({ rank: 'Lord', levels: [30, 5, 5, 5], owned: ['cudgel', 'quarterstaff', 'sword'], wielded: 'sword', path: pathOf('sword', ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm']), met: { warin: true } }));
    {
      const s = await g(([pells]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const C = G.CONFIG;
        const p = G.player;
        const blade = (p.attackDamage + C.paths.edge.Lord) * R.pathPower();
        const dmg = (id, i = 0) => +(R.artById(id).does[i].dmg * blade).toFixed(3);
        const mid = pells[1];
        const out = { armor: p.armor, worn: A.armor.worn(), weapon: p.attackDamage, hand: A.state().hand, bar: A.arts.bar().map((b) => b.state).join() };
        const west = (d) => V.put(mid.x - d, mid.z, mid.x, mid.z);
        const cast = (n) => {
          const s0 = V.stamina();
          V.art(n);
          return () => s0 - V.stamina();
        };
        // the plain swing
        west(1.5);
        let spent = (() => { const s0 = V.stamina(); V.F(); return () => s0 - V.stamina(); })();
        V.run(1.2);
        out.swing = { hits: V.taken(), spent: spent(), dmg: +blade.toFixed(3) };
        // 1 the Lunge: carried forward, through the pell's ground
        west(3.2);
        let x0 = p.pos.x;
        spent = cast(1);
        V.run(1.2);
        out.lunge = { hits: V.taken(), spent: spent(), moved: p.pos.x - x0, dmg: dmg('lunge') };
        // 2 the Whirlwind: between two pells, each cut twice
        V.put(pells[0].x - 1.3, (pells[0].z + pells[1].z) / 2, pells[0].x, (pells[0].z + pells[1].z) / 2);
        spent = cast(2);
        V.run(1.3);
        out.whirl = { hits: V.taken(), spent: spent(), posts: new Set(V.hits.map((h) => h.z)).size };
        // 3 the Rising Cut, and in the air F: the Falling Cut
        west(1.5);
        spent = cast(3);
        const up = V.runUntil(() => p.airborne && p.mode === 'normal', 3);
        out.rising = { up, y: p.pos.y - p.groundAt(p.pos.x, p.pos.z), hits: V.taken() };
        V.F();
        out.fallMode = p.mode;
        const down = V.runUntil(() => !p.airborne && p.mode === 'normal', 4);
        V.run(0.3);
        out.falling = { down, hits: V.taken(), spent: spent(), rise: dmg('rising'), fall: +(R.artById('falling').does[0].burst.dmg * blade).toFixed(3) };
        // 4 the Wind's Edge: a pell struck from ten paces
        west(10);
        spent = cast(4);
        V.run(1.6);
        out.edge = { hits: V.taken(), spent: spent(), dmg: dmg('edge'), from: 10 };
        // …and begun in the air
        west(8);
        p.launch(9.4);
        V.run(0.25);
        V.art(4);
        out.edgeAir = { mode: p.mode, airborne: p.airborne };
        V.run(1.8);
        out.edgeAir.hits = V.hits.length;
        // 5 the Flash Step: six paces in a blink, nothing touching him on the way
        V.put(mid.x - 9, mid.z + 1.5, mid.x, mid.z + 1.5);
        x0 = p.pos.x;
        spent = cast(5);
        V.run(0.16);
        p.takeDamage(10, p.pos.x + 1, p.pos.z);
        out.flash = { ghostHp: p.hp };
        V.run(1.0);
        out.flash.moved = p.pos.x - x0;
        out.flash.spent = spent();
        // 6 the Storm of Blades: six cuts and a seventh that flies
        west(1.6);
        spent = cast(6);
        V.run(2.2);
        out.storm = { hits: V.hits.length, spent: spent(), last: V.taken().at(-1), wave: dmg('storm', 6) };
        // his outfit: the heaviest there is
        V.put(mid.x - 4, mid.z, mid.x, mid.z);
        p.takeDamage(10, p.pos.x + 1, p.pos.z);
        out.blow = p.maxHp - p.hp;
        return out;
      }, [Y.pells]);
      console.log('swordsman:', JSON.stringify(s));
      const near = (a, b) => Math.abs(a - b) < 0.02;
      want(s.weapon === 4, `the arming sword's damage is ${s.weapon}`);
      want(s.armor === C.paths.armor.sword[2] && s.worn.path === 'sword' && s.worn.tier === 2, `a Lord swordsman's outfit: ${s.armor}, ${JSON.stringify(s.worn)}`);
      want(s.bar === 'ready,ready,ready,ready,ready,ready', `his art bar reads ${s.bar}`);
      want(s.swing.hits.length === 1 && near(s.swing.hits[0][1], s.swing.dmg) && s.swing.spent === C.stamina.attackCost, `a swordsman's plain swing: ${JSON.stringify(s.swing)}`);
      want(s.swing.dmg > s.weapon * 2, 'a swordsman’s swing is no stronger than the weapon alone');
      want(s.lunge.hits.length >= 1 && near(s.lunge.hits[0][1], s.lunge.dmg) && s.lunge.moved > 1.2, `the Lunge: ${JSON.stringify(s.lunge)}`);
      want(s.whirl.hits.length === 4 && s.whirl.posts === 2, `the Whirlwind between two pells: ${JSON.stringify(s.whirl)}`);
      want(s.rising.up > 0 && s.rising.y > 0.5 && s.rising.hits.length === 1 && near(s.rising.hits[0][1], s.falling.rise), `the Rising Cut: ${JSON.stringify(s.rising)} (wanted ${s.falling.rise})`);
      want(s.fallMode === 'art' && s.falling.down > 0 && s.falling.hits.length === 2 && near(s.falling.hits[1][1], s.falling.fall), `F in the air, the Falling Cut: ${s.fallMode}, ${JSON.stringify(s.falling)}`);
      want(s.edge.hits.length === 1 && near(s.edge.hits[0][1], s.edge.dmg), `the Wind's Edge from ten paces: ${JSON.stringify(s.edge)}`);
      want(s.edgeAir.mode === 'art' && s.edgeAir.airborne && s.edgeAir.hits >= 1, `the Wind's Edge begun in the air: ${JSON.stringify(s.edgeAir)}`);
      want(s.flash.moved > 4.5 && s.flash.ghostHp === 20, `the Flash Step: ${JSON.stringify(s.flash)}`);
      want(s.storm.hits === 7 && near(s.storm.last[1], s.storm.wave), `the Storm of Blades: ${JSON.stringify(s.storm)}`);
      want(near(s.blow, 10 * (1 - C.paths.armor.sword[2])), `a blow of 10 took ${s.blow} from a Lord swordsman`);
      // each art cost its own stamina
      const prices = await g(() => Object.fromEntries(window.__game.ascent.rules.ARTS.map((a) => [a.id, a.cost])));
      want(s.lunge.spent === prices.lunge && s.whirl.spent === prices.whirl && s.falling.spent === prices.rising + prices.falling && s.edge.spent === prices.edge && s.flash.spent === prices.flash && s.storm.spent === prices.storm, `the arts' stamina: ${JSON.stringify([s.lunge.spent, s.whirl.spent, s.falling.spent, s.edge.spent, s.flash.spent, s.storm.spent])}`);
      // seen: the Whirlwind
      await g(([pells]) => { const V = window.__v5; V.put(pells[0].x - 1.3, (pells[0].z + pells[1].z) / 2, pells[0].x, (pells[0].z + pells[1].z) / 2); V.art(2); V.run(0.3); window.__game.orbitCam.setView(window.__game.player.facing + Math.PI - 1.0, 0.25, 4.6); }, [Y.pells]);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-paths-sword.png' });
    }

    // 5) an artificer: the lesson sends him to the bench, and what he builds there is his
    await load(seed({ rank: 'Squire', levels: [2, 6, 2, 2], path: pathOf('artificer', []), met: { warin: true } }));
    {
      const before = await vitals();
      await toWarin(Y);
      const said = await talk((shown) => {
        const k = shown.replies.findIndex((x) => x.startsWith('Teach me'));
        return k >= 0 ? k : shown.replies.length - 1;
      });
      want(await free(), 'the keys never came back after the artificer’s lesson');
      withinBox(said, 'the artificer’s lesson');
      want(heard(said, /Teach me Crossbow/) || said[0]?.replies?.[0] === 'Teach me Crossbow', 'the Crossbow is not offered');
      want(heard(said, /To the bench, then, and build the Crossbow\./) && heard(said, /Build the Crossbow at the workbench/), 'he is not sent to the bench');
      const a = await g(() => ({ learned: Object.keys(window.__game.getState().path.learned), building: window.__game.ascent.state().building }));
      want(a.learned.length === 0 && a.building === 'crossbow', `before the bench: ${JSON.stringify(a)}`);
      // a lesson heard is not lost with the tab: after a reload the device still waits at the bench
      await load();
      const kept = await g(() => ({ building: window.__game.ascent.state().building, saved: window.__game.getState().path.building ?? null }));
      want(kept.building === 'crossbow' && kept.saved === 'crossbow', `after a reload the bench has forgotten the Crossbow (${JSON.stringify(kept)})`);
      // …and its tile on the art bar sends him to the bench, not back to Sir Warin
      const tileSays = () => document.querySelector('#hud-arts .art-tile[data-art="crossbow"] .art-note')?.textContent ?? null;
      want(await until(() => document.querySelector('#hud-arts .art-tile[data-art="crossbow"] .art-note')?.textContent === 'build at bench', null, 10000), `the Crossbow's tile, taught and not yet built, reads “${await g(tileSays)}”`);
      // back to Sir Warin before it is built: he is told to build it, and is not taught it a second time
      await toWarin(Y);
      const again = await talk((shown) => shown.replies.length - 1);
      want(await free(), 'the keys never came back after the visit before the bench');
      want(/You have not built the Crossbow yet\. The bench is by the east rail\./.test(again[0]?.text ?? '') && !again[0]?.replies?.some((x) => x.startsWith('Teach me')), `with the Crossbow waiting at the bench, Sir Warin opens “${again[0]?.text}” [${again[0]?.replies}]`);
      await put(Y.bench.x, Y.bench.z, Y.bench.x + Math.sin(Y.bench.facing), Y.bench.z + Math.cos(Y.bench.facing));
      const offer = await promptOffered();
      want(/build the Crossbow/.test(offer), `the bench offers “${offer}”`);
      await page.keyboard.press('KeyE');
      want(await until(() => !!window.__game.getState().path.learned.crossbow, null, 20000), 'the Crossbow was never built');
      want(await until(() => window.__game.player.mode === 'normal', null, 10000), 'he never straightened from the bench');
      want(/You have built the Crossbow\. Press 1 to use it\./.test(await toasts()), 'he is not told it is built');
      want((await g(() => window.__game.getState().path.building ?? null)) === null, 'the save still holds the Crossbow as waiting to be built');
      await put(Y.bench.x, Y.bench.z, Y.bench.x + Math.sin(Y.bench.facing), Y.bench.z + Math.cos(Y.bench.facing));
      await wait(500);
      want(!/build the Crossbow/.test(await g(() => { const p = document.getElementById('interact-prompt'); return p.classList.contains('hidden') ? '' : p.textContent; })), 'the bench still offers the Crossbow once it is built');
      samePay(before, await vitals(), 'the lesson and the bench');
      const shot = await g(([butt]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const art = R.artById('crossbow');
        V.put(butt.x, butt.z + 7, butt.x, butt.z);
        const s0 = V.stamina();
        V.art(1);
        V.run(0.3);
        const shown = A.state().hand;
        V.run(1.5);
        return { shown, after: A.state().hand, hits: V.taken(), spent: s0 - V.stamina(), dmg: +(art.does[0].dmg * G.CONFIG.paths.rankPower.Squire * R.pathPower()).toFixed(3), cost: art.cost, armor: G.player.armor };
      }, [Y.butt]);
      console.log('artificer:', JSON.stringify(shot));
      want(shot.shown === 'crossbow' && shot.after === null, `the crossbow is not in his hands for the shot and put away after (${shot.shown}, ${shot.after})`);
      want(shot.hits.length === 1 && shot.hits[0][0] === 'butt' && Math.abs(shot.hits[0][1] - shot.dmg) < 0.02 && shot.spent === shot.cost, `the quarrel: ${JSON.stringify(shot)}`);
      want(shot.armor === C.paths.armor.artificer[0], `an artificer's outfit: ${shot.armor}`);
    }

    // 6) a sorcerer: from his bare hand, as a Squire — and no arts in a place of peace
    await load(seed({ rank: 'Squire', levels: [2, 2, 2, 6], path: pathOf('sorcerer', ['wild', 'push', 'flames']), met: { warin: true } }));
    {
      const r = await g(([pell]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const rp = G.CONFIG.paths.rankPower.Squire * R.pathPower();
        const out = { hand: A.state().hand, armor: G.player.armor, worn: A.armor.worn() };
        V.put(pell.x - 5, pell.z, pell.x, pell.z);
        let s0 = V.stamina();
        V.art(1);
        V.run(1.4);
        out.wild = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(R.artById('wild').does[0].dmg * rp).toFixed(3) };
        V.put(pell.x - 2, pell.z, pell.x, pell.z);
        V.art(2);
        V.run(1.0);
        out.push = { hits: V.taken(), dmg: +(R.artById('push').does[0].dmg * rp).toFixed(3) };
        V.put(pell.x - 2.4, pell.z, pell.x, pell.z);
        V.art(3);
        V.run(2.2);
        out.flames = { hits: V.hits.length, each: V.taken()[0], dmg: +(R.artById('flames').does[0].dmg * rp).toFixed(3) };
        // his weapon stays in the other hand
        V.put(pell.x - 1.4, pell.z, pell.x, pell.z);
        V.F();
        out.swingMode = G.player.mode;
        V.run(1.2);
        out.swing = V.taken();
        return out;
      }, [Y.pells[1]]);
      console.log('sorcerer:', JSON.stringify(r));
      const near = (a, b) => Math.abs(a - b) < 0.02;
      want(r.hand === null, `a sorcerer has something in his casting hand (${r.hand})`);
      want(r.armor === C.paths.armor.sorcerer[0] && r.worn.path === 'sorcerer', `a sorcerer's outfit: ${r.armor}`);
      want(r.wild.hits.length === 1 && near(r.wild.hits[0][1], r.wild.dmg) && r.wild.spent > 0, `the Wild Bolt from a Squire's bare hand: ${JSON.stringify(r.wild)}`);
      want(r.push.hits.length === 1 && near(r.push.hits[0][1], r.push.dmg), `the Force Push: ${JSON.stringify(r.push)}`);
      want(r.flames.hits >= 5 && near(r.flames.each[1], r.flames.dmg), `the Burning Hands: ${JSON.stringify(r.flames)}`);
      want(r.swingMode === 'attack' && r.swing.length === 1 && r.swing[0][1] === 1, `a sorcerer's plain swing with his stick: ${r.swingMode}, ${JSON.stringify(r.swing)}`);
    }

    // 7) Highstrand, a place of peace. He is set down on a peak (the test world's way: no journey told)
    // and tries the keys of his path: nothing is cast, nothing spent, and nothing SAID of arts — the
    // same digits answer a class's menus while he walks its room. The art bar is put away; he keeps his
    // outfit; F is turned away by the game's own line. Home again, the keys are his.
    {
      const said0 = (await g(() => (window.__seen?.toasts ?? []).length));
      await g(() => {
        window.__game.places.enter('tech');
      });
      want(await until(() => window.__game.places.peak() === 'tech' && !window.__game.places.travelling() && window.__game.player.isEnabled(), null, 150000), 'he was never set down on a peak of Highstrand');
      await wait(600);
      const s0 = await g(() => window.__game.getState().stamina.current);
      await g(() => {
        const V = window.__v5;
        V.art(1);
        V.art(3);
        V.X();
      });
      await frames(8);
      const there = await g((n) => {
        const G = window.__game;
        return { stamina: G.getState().stamina.current, mode: G.player.mode, peaceful: G.player.peaceful, arts: G.ascent.arts.state(), bar: document.body.classList.contains('has-arts'), worn: G.ascent.armor.worn(), said: (window.__seen?.toasts ?? []).slice(n).join(' | ') };
      }, said0);
      console.log('at Highstrand:', JSON.stringify(there));
      want(there.peaceful && there.stamina === s0 && there.mode === 'normal' && there.arts.bolts + there.arts.zones + there.arts.queue === 0 && Object.keys(there.arts.cooling).length === 0, `an art was cast at Highstrand: ${JSON.stringify(there)}`);
      want(!/No arts at Highstrand|worn out|hands are empty|spellcaster|is taught at|can teach you/i.test(there.said), `the keys of his path spoke up at Highstrand: “${there.said}”`);
      want(!there.bar, 'the art bar is still shown at Highstrand');
      want(there.worn.path === 'sorcerer', `he lost his outfit on the way to Highstrand (${JSON.stringify(there.worn)})`);
      await g(() => window.__v5.F());
      want(await until(() => /No fighting at Highstrand/.test((window.__seen?.toasts ?? []).join('|')), null, 8000), 'F at Highstrand is not turned away by the game’s own line');
      want((await g(() => window.__game.player.mode)) === 'normal' && (await g(() => window.__game.getState().stamina.current)) === s0, 'F did something at Highstrand');
      await g(() => {
        window.__game.places.enter('village');
      });
      want(await until(() => window.__game.places.place() === 'village' && !window.__game.places.travelling() && window.__game.player.isEnabled(), null, 150000), 'he never came home from Highstrand');
      await wait(600);
      const home = await g(([pell]) => {
        const G = window.__game;
        const V = window.__v5;
        V.put(pell.x - 5, pell.z, pell.x, pell.z);
        const s1 = V.stamina();
        V.art(1);
        V.run(1.4);
        return { hits: V.taken().length, spent: s1 - V.stamina(), peaceful: G.player.peaceful };
      }, [Y.pells[1]]);
      await frames(4);
      want(home.hits === 1 && home.spent > 0 && !home.peaceful && (await g(() => document.body.classList.contains('has-arts'))), `home from Highstrand, the Wild Bolt: ${JSON.stringify(home)}`);
    }
    console.log('paths check: the choosing and its warning, lessons, the four paths’ arts, the spellcasters, the bench');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'character') {
    // The Character page: a second tab of the Esc panel, beside Settings.
    const open = async () => {
      await page.keyboard.press('Escape');
      want(await until(() => window.__game.openPanelId() === 'settings', null, 10000), 'Esc did not open the settings');
    };
    const tabs = () => g(() => [...document.querySelectorAll('#settings-panel [data-tab]')].map((b) => `${b.textContent}${b.getAttribute('aria-selected') === 'true' ? '*' : ''}`).join(' | '));
    const toCharacter = async () => {
      await page.click('#settings-panel [data-tab="character"]');
      want(await until(() => !!document.querySelector('#settings-panel [data-character] [data-ch-virtues]'), null, 10000), 'the Character tab did not draw');
      await frames(3);
    };
    const read = () =>
      g(() => {
        const q = (sel) => document.querySelector(`#settings-panel ${sel}`);
        const text = (sel) => q(sel)?.textContent.replace(/\s+/g, ' ').trim() ?? null;
        // a row reads "what: how it stands"
        const rows = (sel) => [...document.querySelectorAll(`#settings-panel ${sel} .ch-row`), ...(q(sel)?.matches('.ch-row') ? [q(sel)] : [])].map((r) => `${r.querySelector('span').textContent}: ${r.querySelector('b').textContent}`).join(' · ');
        return {
          title: document.querySelector('#settings-panel h1')?.textContent,
          name: text('[data-ch-name]'),
          rank: text('[data-ch-rank]'),
          vitals: rows('[data-ch-vitals]'),
          virtues: [...document.querySelectorAll('#settings-panel [data-virtue]')].map((v) => `${v.dataset.virtue}:${v.querySelector('.ch-v-level').textContent}${v.classList.contains('mine') ? ':mine' : ''}`),
          arts: [...document.querySelectorAll('#settings-panel [data-ch-arts] [data-art]')].map((a) => `${a.querySelector('.ch-key').textContent}:${a.dataset.art}:${a.dataset.state}`),
          artWords: text('[data-ch-arts]'),
          nopath: text('[data-ch-nopath]'),
          arc: q('[data-ch-arc]') ? `${rows('[data-ch-arc]')} · ${q('[data-ch-arc] p').textContent}` : null,
          tasks: [...document.querySelectorAll('#settings-panel [data-task]')].map((t) => `${t.dataset.task}:${t.dataset.state}`),
          militia: q('[data-militia]') ? rows('[data-militia]') : null,
          crown: q('[data-crown]') ? rows('[data-crown]') : null,
          figure: window.__game.ascent.figure(), // (what is drawn of him: the tab's own little scene)
          none: !!q('.ch-figure.none'),
          resume: !!q('[data-resume]'),
        };
      });

    // a peasant: two tabs; the Character tab tells him where the paths begin
    await rig();
    await open();
    want((await tabs()) === 'Settings* | Character', `the Esc panel's tabs read “${await tabs()}”`);
    await toCharacter();
    const p = await read();
    console.log('character (peasant):', JSON.stringify(p));
    want((await tabs()) === 'Settings | Character*', 'the Character tab is not marked as shown');
    want(p.title === 'Character', `the panel's title on the Character tab is “${p.title}”`);
    want(p.name === 'No name yet' && p.rank === 'Peasant', `a nameless peasant reads “${p.name}”, “${p.rank}”`);
    want(p.vitals === 'Health: 20 of 20 · Stamina today: 480 of 480 · In hand: The trusty stick — damage 1', `his vitals read “${p.vitals}”`);
    want(p.virtues.join() === 'ath:level 1,int:level 1,wis:level 1,inf:level 1', `his virtues read ${p.virtues}`);
    want(p.arts.length === 0 && /The Four Paths at the rank of Squire/.test(p.nopath) && /The Swordsman Athleticism/.test(p.nopath) && /The Sorcerer Influence/.test(p.nopath) && /once, and for good/.test(p.nopath), `a peasant's page does not tell of the four paths (“${p.nopath}”)`);
    want(p.arc === null, 'the Ascension is shown to a peasant who has none of it');
    want(p.resume, 'no way back to the game on the Character tab');
    want(p.none || (p.figure?.triangles > 400 && p.figure.worn.path === null && p.figure.weapon), `his figure is not drawn, a peasant with his stick (${JSON.stringify(p.figure)})`);
    await page.keyboard.press('Escape');
    want((await g(() => window.__game.ascent.figure())) === null, 'his figure’s drawing surface was not given back when the panel shut');
    want(await until(() => window.__game.openPanelId() === null && window.__game.player.isEnabled(), null, 10000), 'Esc did not shut the Character tab and hand back the keys');
    await open();
    want((await tabs()) === 'Settings* | Character', 'the panel did not open on Settings again');
    await page.keyboard.press('Escape');
    await wait(500);

    // a Knight wizard, staff in hand, the wolves done by wits and the boar in hand
    await load(
      seed({
        rank: 'Knight',
        levels: [4, 4, 13, 4],
        path: pathOf('wizard', ['firebolt', 'frost', 'ward', 'fireball'], { focus: 'staff' }),
        arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'wits' }, boar: { taken: dstr(-1) } },
        met: { warin: true },
        folk: { flaxwife: { met: dstr(-20) }, clerkwife: { met: dstr(-19) }, thatcher: { met: dstr(-18) } },
      })
    );
    await g(() => window.__game.player.takeDamage(6, window.__game.player.pos.x + 1, window.__game.player.pos.z));
    await open();
    await toCharacter();
    const k = await read();
    console.log('character (knight wizard):', JSON.stringify(k));
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const staff = await g(() => window.__game.ascent.rules.FOCI.staff.power);
    const grown = 1 + 12 * C.paths.powerPerLevel; // (Wisdom 13)
    const hurt = 6 * (1 - C.paths.armor.wizard[1]);
    want(k.name === 'Wat' && k.rank === 'Knight · Wizard', `he reads “${k.name}”, “${k.rank}”`);
    want(
      k.vitals === `Health: ${Math.ceil(20 - hurt)} of 20 · Stamina today: 480 of 480 · In hand: Staff · Outfit: the Wizard’s, as a Knight wears it — turns aside ${Math.round(C.paths.armor.wizard[1] * 100)}% of every blow · Arts strike: ×${(grown * C.paths.rankPower.Knight * staff).toFixed(2)} — Wisdom 13 ×${grown.toFixed(2)}, a Knight ×${C.paths.rankPower.Knight}, the staff ×${staff}`,
      `a wounded Knight wizard's vitals read “${k.vitals}”`
    );
    want(k.virtues.join() === 'ath:level 4,int:level 4,wis:level 13:mine,inf:level 4', `his virtues read ${k.virtues}`);
    want(k.arts.join() === '1:firebolt:learned,2:frost:learned,3:ward:learned,4:fireball:learned,5:chain:ready,6:starfall:locked', `his arts read ${k.arts}`);
    want(/Sir Warin can teach you this now/.test(k.artWords) && /Taught at Wisdom level 18/.test(k.artWords) && /At your rank the lesser spells can also be cast bare-handed, at \d+% power\./.test(k.artWords), 'the arts do not say how each stands');
    want(k.tasks.join() === 'wolves:done,boar:taken,bandits:closed', `the Ascension's work reads ${k.tasks}`);
    want(/The wolves in the Brackenwood: Done — by wits/.test(k.arc) && /The great boar by the east road: In hand: follow the mark/.test(k.arc) && k.arc.includes(`The bandits’ camp short of ${C.realm.city}: Work for a Lord`), `the Ascension reads “${k.arc}”`);
    want(k.militia === `The Brackenley militia: 3 of ${C.arc.militia.friends} neighbors know you by name`, `the militia reads “${k.militia}”`);
    want(k.crown === 'The Coronation: At the rank of King (70 virtue levels)', `the Coronation reads “${k.crown}”`);
    want(/never XP/.test(k.arc), 'the page does not say the work pays no XP');
    want(k.none || (k.figure?.triangles > 400 && k.figure.worn.path === 'wizard' && k.figure.worn.tier === 1 && k.figure.hand === 'staff' && !k.figure.weapon), `his figure is not drawn as a Knight wizard, staff in hand (${JSON.stringify(k.figure)})`);
    await page.screenshot({ path: 'scripts/smoke-character.png' });
    // nothing on the page is a thing to press but the tabs and the way back
    const pressable = await g(() => [...document.querySelectorAll('#settings-panel [data-character] button, #settings-panel [data-character] input, #settings-panel [data-character] a')].length);
    want(pressable === 0, `${pressable} things to press on the Character page (it is read-only)`);
    await page.click('#settings-panel [data-tab="settings"]');
    want(await until(() => !document.querySelector('#settings-panel [data-character]') && document.querySelector('#settings-panel h1').textContent === 'Settings', null, 8000), 'the Settings tab did not come back');
    await page.click('#settings-panel [data-resume]');
    want(await until(() => window.__game.openPanelId() === null, null, 8000), '“Return to the game” did not shut the panel');

    // a Lord who has done none of the work: it is given one piece at a time, and the page says which comes first
    await load(seed({ rank: 'Lord', levels: [12, 12, 12, 12], path: pathOf('sword', ['lunge']), met: { warin: true } }));
    await open();
    await toCharacter();
    const l = await read();
    console.log('character (lord, no work done):', JSON.stringify({ tasks: l.tasks, arc: l.arc }));
    want(l.tasks.join() === 'wolves:open,boar:open,bandits:open', `a Lord's work reads ${l.tasks}`);
    // (and what his blow is worth, every part of it: the stick's 1, a Lord's training, Athleticism 12)
    const lords = 1 + 11 * C.paths.powerPerLevel;
    want(
      l.vitals.endsWith(`Your blow: ${Number(((1 + C.paths.edge.Lord) * lords).toFixed(2))} — the weapon’s 1 + ${C.paths.edge.Lord} for a Lord’s training, ×${lords.toFixed(2)} for Athleticism 12`),
      `a Lord swordsman's vitals read “${l.vitals}”`
    );
    want(/The wolves in the Brackenwood: Sir Warin has it to give/.test(l.arc) && /The great boar by the east road: After the wolves/.test(l.arc) && l.arc.includes(`The bandits’ camp short of ${C.realm.city}: After the boar`), `a Lord with no work done reads “${l.arc}”`);
    await page.keyboard.press('Escape');
    want(await until(() => window.__game.openPanelId() === null, null, 8000), 'Esc did not shut the Lord’s Character tab');
    console.log('character check: two tabs on Esc, a peasant’s page, a Knight wizard’s, and a Lord’s work in its order');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'ascension') {
    // Sir Warin's work. In the page: `fight(band)` — he stands his ground and the world is stepped
    // while his arts are used on whatever comes (a fixed order of keys, no dodging), as far as the
    // band's end or his own.
    const fighter = () =>
      g(() => {
        const G = window.__game;
        const A = G.ascent;
        const p = G.player;
        const V = window.__v5;
        const DT = 1 / 60;
        V.band = (id) => A.foes.list.filter((f) => f.band === id && f.side === 'foe').map((f) => ({ kind: f.kind, hp: +Math.max(0, f.hp).toFixed(1), state: f.state }));
        V.alive = (id) => A.foes.alive(id).length;
        // → { t: seconds of the world, hp, bitten: [damage of each blow taken], won }
        // takeFirst: he holds his hand until the first blow has landed on him (twenty seconds at most).
        // A fight is dice — set down among a pack already bunched and coming, his first whirl can
        // kill all five before one of them bites (about one fight in five, measured in plain node) —
        // so a scenario that means to read a foe's blow takes one on purpose, and fights after.
        V.fight = (id, keys, { max = 90, takeFirst = false } = {}) => {
          const bitten = [];
          // each blow counted by itself, as it lands (two wolves can bite in the same step)
          const take = p.takeDamage;
          p.takeDamage = (amount, x, z) => {
            const hp = p.hp;
            const out = take.call(p, amount, x, z);
            if (p.hp < hp - 1e-6) bitten.push(+(hp - p.hp).toFixed(3));
            return out;
          };
          let t = 0;
          let k = 0;
          let next = 0;
          let held = takeFirst;
          try {
            while (t < max && p.hp > 0 && A.foes.alive(id).length) {
              const foes = A.foes.alive(id);
              let best = foes[0];
              for (const f of foes) if (Math.hypot(f.x - p.pos.x, f.z - p.pos.z) < Math.hypot(best.x - p.pos.x, best.z - p.pos.z)) best = f;
              const yaw = Math.atan2(best.x - p.pos.x, best.z - p.pos.z);
              G.orbitCam.setView(yaw + Math.PI, 0.3, 7);
              if (held && (bitten.length || t >= 20)) held = false;
              if (!held && t >= next && p.mode === 'normal' && !p.airborne) {
                const key = keys[k++ % keys.length];
                if (key === 'F') {
                  p.faceYaw(yaw);
                  V.F();
                } else V.art(key);
                next = t + 0.25;
              }
              p.update(DT, G.orbitCam.getYaw(), G.colliders);
              A.update(DT);
              t += DT;
            }
          } finally {
            p.takeDamage = take;
          }
          return { t: +t.toFixed(1), hp: +p.hp.toFixed(2), bitten, won: A.foes.alive(id).length === 0 && p.hp > 0 };
        };
      });
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const P = await g(() => window.__game.ascent.places());
    const near = (a, b, e = 0.02) => Math.abs(a - b) < e;
    const task = (id) => g((id) => JSON.parse(JSON.stringify(window.__game.getState().arc?.[id] ?? null)), id);
    const deeds = () => g(() => window.__game.getState().history.map((h) => `${h.type}: ${h.questText}`));
    const promptNow = () => g(() => { const p = document.getElementById('interact-prompt'); return p.classList.contains('hidden') ? '' : p.textContent; });
    const Y = await yard();

    // 1) the gates: a peasant has no work; a Squire is offered the wolves alone
    await rig();
    const gates = await g(() => { const R = window.__game.ascent.rules; return { states: ['wolves', 'boar', 'bandits'].map((id) => R.taskState(id)).join(), took: R.takeTask('wolves'), mark: window.__game.ascent.arc.waymark() }; });
    want(gates.states === 'closed,closed,closed' && gates.took === false && gates.mark === null, `a peasant's work: ${JSON.stringify(gates)}`);

    // 2) a Squire swordsman takes the wolves from Sir Warin, and kills them
    await load(seed({ rank: 'Squire', levels: [9, 1, 1, 1], path: pathOf('sword', ['lunge', 'whirl', 'rising', 'edge']), met: { warin: true } }));
    await fighter();
    {
      const before = await vitals();
      want((await g(() => ['wolves', 'boar', 'bandits'].map((id) => window.__game.ascent.rules.taskState(id)).join())) === 'open,closed,closed', 'a Squire should be offered the wolves and nothing more');
      await toWarin(Y);
      const said = await talk((shown) => {
        const at = (start) => shown.replies.findIndex((x) => x.startsWith(start));
        if (at('I’ll see to it') >= 0) return at('I’ll see to it');
        if (at('Is there work for me?') >= 0) return at('Is there work for me?');
        return shown.replies.length - 1;
      });
      want(await free(), 'the keys never came back after the work was taken');
      withinBox(said, 'the wolves, given');
      want(heard(said, /Wolves have come down into the Brackenwood/) && heard(said, /Take the east road into the wood/) && heard(said, /The wolves: follow the mark along the east road/), 'the wolves were not given as work');
      want(heard(said, new RegExp(`A wiser man might not need to fight at all: Wisdom ${C.arc.wolves.wits}`)), 'he is not told there is another way, for a wiser man');
      const t = await task('wolves');
      want(t?.taken === dstr(0) && !t.done, `the wolves, taken: ${JSON.stringify(t)}`);
      want((await g(() => window.__game.ascent.rules.takeTask('boar'))) === false, 'a Squire could take the boar');
      const mark = await g(() => { const w = window.__game.ascent.arc.waymark(); return w && { id: w.id, label: w.label }; });
      want(mark?.id === 'site-wolves' && mark.label === 'The wolves', `the mark to the work: ${JSON.stringify(mark)}`);
      samePay(before, await vitals(), 'taking the work');

      // out along the east road: the pack is there, five of them
      await put(P.wolves.x, P.wolves.z, P.wolves.x + 1, P.wolves.z + 1);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack never came to its clearing');
      const pack = await g(() => window.__v5.band('wolves'));
      want(pack.length === 5 && pack.filter((f) => f.kind === 'wolf').length === 4 && pack.filter((f) => f.kind === 'alpha').length === 1, `the pack: ${JSON.stringify(pack)}`);
      want(pack.every((f) => f.hp === C.foes[f.kind].hp), 'the pack is not whole');
      // a watch fire, to a man without the learning for it
      const fire = await g(() => window.__game.ascent.arc.fires.map((f) => ({ x: f.x, z: f.z, off: f.off }))[0]);
      want(fire.off === false, 'the watch fires are not offered while the wolves are in hand');
      await put(fire.x + 1.2, fire.z, fire.x, fire.z);
      want(/light the watch fire/.test(await promptOffered()), 'no prompt at a watch fire');
      await page.keyboard.press('KeyE');
      want(await until(() => /An old watch fire, built and never lit\. You can’t think what good it would do\. \(Wisdom 4\)/.test((window.__seen?.toasts ?? []).join('|')), null, 8000), 'a man of little Wisdom is not told the fire is beyond him');
      want((await g(() => window.__game.ascent.arc.state().lit.join())) === 'false,false,false', 'a fire was lit without the Wisdom for it');

      // into the clearing: they see him, the warning is given, and their bites are a wolf's less his outfit's share
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.wolves.x, z: window.__game.ascent.arc.sites.wolves.z }));
      await g(([s]) => { window.__v5.put(s.x - 7, s.z, s.x, s.z); }, [site]);
      const xp0 = (await vitals()).xp;
      const coins0 = (await vitals()).coins;
      const fight = await g(() => window.__v5.fight('wolves', [2, 'F', 1, 'F', 3, 'F', 'F', 4, 'F'], { takeFirst: true }));
      console.log('wolves by arms:', JSON.stringify({ ...fight, bitten: fight.bitten.length }));
      want(fight.won, `a Squire swordsman of Athleticism 9 did not beat the wolves (${JSON.stringify(fight)})`);
      const armor = C.paths.armor.sword[0];
      const bites = [C.foes.wolf.damage * (1 - armor), C.foes.alpha.damage * (1 - armor)];
      want(fight.bitten.length > 0 && fight.bitten.every((b) => bites.some((w) => near(b, w, 0.01))), `the bites taken (${[...new Set(fight.bitten)]}) are not a wolf's or the alpha's less his outfit's share (${bites})`);
      want(/The pack has your scent/.test(await captions()), 'no warning as the pack sees him');
      await g(() => window.__v5.run(2.5)); // (the bounty is told a moment after)
      const done = await task('wolves');
      want(done?.done === dstr(0) && done.how === 'arms', `the wolves, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.wolves.pay, `the bounty: ${after.coins - coins0} coins, not ${C.arc.wolves.pay}`);
      want(after.xp === xp0 && after.streak === before.streak, 'killing wolves paid XP or fed the streak');
      want((await deeds()).includes('chapter: Killed the wolves in the Brackenwood'), 'the deed list does not tell of the wolves');
      want(/The last wolf is down/.test(await captions()) && new RegExp(`The reeve pays the wolf bounty: \\+${C.arc.wolves.pay} coins`).test(await toasts()), 'the end of the wolves was not told');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-wolves.png' });
      // done is done: no pack, no fires offered, no mark; and the boar still wants a Knight
      await g(() => window.__v5.run(1));
      const quiet = await g(() => ({ fires: window.__game.ascent.arc.fires.every((f) => f.off), mark: window.__game.ascent.arc.waymark(), again: window.__game.ascent.rules.finishTask('wolves', 'arms', 'x') }));
      want(quiet.fires && quiet.mark === null && quiet.again === null, `after the wolves: ${JSON.stringify(quiet)}`);
      await toWarin(Y);
      let askedWork = false;
      const next = await talk((shown) => {
        const k = shown.replies.findIndex((x) => x.startsWith('Is there work for me?'));
        if (k < 0 || askedWork) return shown.replies.length - 1;
        askedWork = true;
        return k;
      });
      want(await free(), 'the keys never came back after asking for more work');
      want(heard(next, /Nothing I would send you to yet\. That is work for a Knight\./), `a Squire with the wolves done is not told the boar wants a Knight (${next.map((l) => l.text).join(' / ')})`);
    }

    // 3) the wolves by wits: three watch fires, and no blow struck — and what a fall costs
    await load(seed({ rank: 'Squire', levels: [2, 2, 6, 2], path: pathOf('wizard', ['firebolt', 'frost', 'ward'], { focus: 'wand' }), arc: { wolves: { taken: dstr(-1) } }, met: { warin: true } }));
    await fighter();
    {
      // first, a fall: among the pack with no fight in him
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.wolves.x, z: window.__game.ascent.arc.sites.wolves.z }));
      await put(P.wolves.x, P.wolves.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack never came (the fall)');
      const before = await vitals();
      await g(([s]) => {
        const G = window.__game;
        const V = window.__v5;
        V.put(s.x - 2.5, s.z, s.x, s.z);
        V.runUntil(() => G.player.hp <= 0, 60);
      }, [site]);
      want(await until(() => /You wake up on your straw cot, aching\. The wolves are still in the wood\./.test((window.__seen?.toasts ?? []).join('|')), null, 30000), `the fall to the wolves was not told as theirs (${await toasts()})`);
      want(await until(() => window.__game.player.hp === window.__game.player.maxHp && window.__game.player.isEnabled(), null, 30000), 'he did not wake whole at home');
      const home = await g(() => ({ d: Math.hypot(window.__game.player.pos.x - window.__game.wakeSpot.x, window.__game.player.pos.z - window.__game.wakeSpot.z), foes: window.__game.ascent.foes.list.length, spawned: window.__game.ascent.arc.state().spawned.wolves }));
      want(home.d < 3 && home.foes === 0 && !home.spawned, `after the fall: ${JSON.stringify(home)}`);
      const t = await task('wolves');
      want(t?.taken && !t.done, 'a fall lost him the work');
      samePay(before, await vitals(), 'a fall');
      await rig();
      await fighter();

      // back, and the pack is whole again; the three fires
      await put(P.wolves.x, P.wolves.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack was not there again after the fall');
      const pack = await g(() => window.__v5.band('wolves'));
      want(pack.length === 5 && pack.every((f) => f.hp === C.foes[f.kind].hp), `the pack is not whole again (${JSON.stringify(pack)})`);
      const fires = await g(() => window.__game.ascent.arc.fires.map((f) => ({ x: f.x, z: f.z })));
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      for (const [i, f] of fires.entries()) {
        // (set down on the side of the fire away from the pack)
        const out = Math.hypot(f.x - site.x, f.z - site.z) || 1;
        await put(f.x + ((f.x - site.x) / out) * 1.25, f.z + ((f.z - site.z) / out) * 1.25, f.x, f.z);
        want(/light the watch fire/.test(await promptOffered()), `no prompt at watch fire ${i + 1}`);
        await page.keyboard.press('KeyE');
        want(await until((i) => window.__game.ascent.arc.state().lit[i], i, 15000), `watch fire ${i + 1} never caught`);
        if (i === 1) {
          await frames(3);
          await page.screenshot({ path: 'scripts/smoke-ascension-fires.png' });
        }
      }
      want(await until(() => !!window.__game.getState().arc.wolves.done, null, 15000), 'three fires did not end the wolves');
      await wait(2500);
      const done = await task('wolves');
      want(done.how === 'wits', `the wolves by fires: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.wolves.pay && after.xp === xp0, `the same bounty for wits, and no XP (${after.coins - coins0} coins)`);
      want((await deeds()).includes('chapter: Drove the wolves out of the Brackenwood with watch fires'), 'the deed list does not tell of the fires');
      const said = await toasts();
      want(/The watch fire catches\. Two more/.test(said) && /Two fires burning\. One more\./.test(said), 'the fires’ count was not told');
      want(/Three fires burning: the pack breaks and runs/.test(await captions()), 'the pack’s breaking was not told');
      want(await until(() => window.__game.ascent.foes.list.filter((f) => f.band === 'wolves').length === 0, null, 20000), 'the pack driven off is still there');
    }

    // 3b) on the road nothing fights him. With the pack on him he takes the road to Highstrand (the
    // journey's card over the world, his keys withheld, half a minute on foot): he is set down whole,
    // and was never killed behind the card; the pack is gone with the place.
    await load(seed({ rank: 'Squire', levels: [2, 2, 6, 2], path: pathOf('wizard', ['firebolt', 'frost', 'ward'], { focus: 'wand' }), arc: { wolves: { taken: dstr(-1) } }, met: { warin: true } }));
    await fighter();
    {
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.wolves.x, z: window.__game.ascent.arc.sites.wolves.z }));
      await put(P.wolves.x, P.wolves.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack never came (the road)');
      const said0 = await g(() => (window.__seen?.toasts ?? []).length);
      const road = await g(([s]) => {
        const G = window.__game;
        const V = window.__v5;
        V.put(s.x - 2.5, s.z, s.x, s.z);
        const seen = V.runUntil(() => G.ascent.foes.alive('wolves').some((f) => f.mark), 10); // they have his scent
        const hp = G.player.hp;
        G.places.travelTo('campus', 'walk');
        return { seen, hp, max: G.player.maxHp, travelling: G.places.travelling(), after: G.ascent.foes.alive('wolves').filter((f) => f.mark).length };
      }, [site]);
      want(road.seen > 0 && road.after > 0 && road.travelling, `he did not take the road with the pack on him (${JSON.stringify(road)})`);
      await wait(4000);
      const mid = await g(() => ({ travelling: window.__game.places.travelling(), hp: window.__game.player.hp, card: !!document.getElementById('journey') }));
      want(mid.travelling && mid.hp === road.hp, `four seconds along the road: ${JSON.stringify(mid)} (he set out with ${road.hp})`);
      want(await until(() => window.__game.places.place() === 'campus' && !window.__game.places.travelling(), null, 150000), 'he never arrived at Highstrand from the wolves’ clearing');
      const there = await g((n) => ({ hp: window.__game.player.hp, foes: window.__game.ascent.foes.list.length, said: (window.__seen?.toasts ?? []).slice(n).join(' | ') }), said0);
      console.log('the road, with the pack on him:', JSON.stringify({ ...road, arrived: there.hp }));
      want(there.hp === road.hp && !/You wake up on your straw cot/.test(there.said), `he was set upon on the journey: ${road.hp} → ${there.hp} (“${there.said}”)`);
      want(there.foes === 0, `${there.foes} foes still abroad with him at Highstrand`);
      const t = await task('wolves');
      want(t?.taken && !t.done, 'the road lost him the work');
    }

    // 4) a Knight: the great boar, taken in the old wolf pit; and the militia raised
    const knows = (n) => Object.fromEntries(['flaxwife', 'clerkwife', 'thatcher', 'reeve', 'alewife', 'potter', 'wright', 'dairy', 'cottar', 'carter'].slice(0, n).map((id) => [id, { met: dstr(-10) }]));
    await load(seed({ rank: 'Knight', levels: [4, 4, 13, 4], path: pathOf('wizard', ['firebolt', 'frost', 'ward', 'fireball', 'chain'], { focus: 'staff' }), arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'wits' } }, met: { warin: true }, folk: knows(8) }));
    await fighter();
    {
      const before = await vitals();
      const R0 = await g(() => { const R = window.__game.ascent.rules; return { states: ['wolves', 'boar', 'bandits'].map((id) => R.taskState(id)).join(), can: R.canRaiseMilitia(), known: R.knownFolk(), raised: R.militiaRaised() }; });
      want(R0.states === 'done,open,closed' && R0.can && R0.known === 8 && !R0.raised, `a Knight eight neighbors know: ${JSON.stringify(R0)}`);
      await toWarin(Y);
      const picked = new Set();
      const said = await talk((shown) => {
        const at = (start) => shown.replies.findIndex((x) => x.startsWith(start));
        for (const q of ['Raise the militia', 'I’ll see to it']) {
          if (at(q) >= 0 && !picked.has(q)) {
            picked.add(q);
            return at(q);
          }
        }
        if (at('Is there work for me?') >= 0 && picked.size < 2) return at('Is there work for me?');
        return shown.replies.length - 1;
      });
      want(await free(), 'the keys never came back after the boar was taken');
      withinBox(said, 'the boar and the militia, given');
      want(heard(said, /A boar\. A great one\./) && heard(said, /It charges, in a straight line/), 'the boar was not given as work');
      const m = await g(() => { const R = window.__game.ascent.rules; return { raised: R.militiaRaised(), n: R.militiaStrength(), arc: window.__game.getState().arc }; });
      want(m.raised && m.n === Math.min(C.arc.militia.max, Math.max(2, Math.floor(8 / 3))), `the militia: ${JSON.stringify(m)}`);
      want(heard(said, new RegExp(`${m.n} of them will stand with you`)) && heard(said, /The Brackenley militia is raised\./), 'the raising of the militia was not told');
      want(!!m.arc.boar?.taken, 'the boar was not taken');
      want((await deeds()).includes('chapter: Raised the militia of Brackenley'), 'the deed list does not tell of the militia');
      want(heard(said, /There is an old wolf pit out there/), 'a man of Wisdom 13 is not told of the pit');
      samePay(before, await vitals(), 'the boar taken and the militia raised');

      const site = await g(() => ({ x: window.__game.ascent.arc.sites.boar.x, z: window.__game.ascent.arc.sites.boar.z, pit: { x: window.__game.ascent.arc.pit.x, z: window.__game.ascent.arc.pit.z } }));
      await put(P.boar.x, P.boar.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.boar, null, 15000), 'the boar never came');
      const boar = await g(() => window.__v5.band('boar'));
      want(boar.length === 1 && boar[0].kind === 'boar' && boar[0].hp === C.foes.boar.hp, `the boar: ${JSON.stringify(boar)}`);
      // the pit covered (set down on the side of it away from the boar — which is held off
      // while the suite waits on real frames: this is about the pit, not about how fast he is)
      await g(() => window.__game.ascent.foes.truce(true));
      const away = Math.hypot(site.pit.x - site.x, site.pit.z - site.z) || 1;
      const ux = (site.pit.x - site.x) / away;
      const uz = (site.pit.z - site.z) / away;
      await put(site.pit.x + ux * 1.9, site.pit.z + uz * 1.9, site.pit.x, site.pit.z);
      want(/cover the pit with brush/.test(await promptOffered()), 'no prompt at the old wolf pit');
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.ascent.arc.state().pit, null, 15000), 'the pit was never covered');
      want(/The pit is covered\. Get it between you and the boar/.test(await toasts()), 'he is not told what to do with the covered pit');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-pit.png' });
      // the pit between him and the boar, until it charges across it
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      const lured = await g(([pit]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const p = G.player;
        p.hp = p.maxHp;
        A.foes.truce(false);
        const seen = [];
        let t = 0;
        while (t < 120 && A.foes.alive('boar').length) {
          const b = A.foes.alive('boar')[0];
          if (seen.at(-1) !== b.state) seen.push(b.state);
          if (b.state !== 'charge' && b.state !== 'windup') {
            // the pit kept between the two of them, four paces and a half behind it
            const dx = pit.x - b.x;
            const dz = pit.z - b.z;
            const d = Math.hypot(dx, dz) || 1;
            p.teleport(pit.x + (dx / d) * 4.5, pit.z + (dz / d) * 4.5);
            p.faceYaw(Math.atan2(-dx, -dz));
          }
          V.run(0.1);
          t += 0.1;
        }
        V.run(2.5);
        return { t: +t.toFixed(1), hp: p.hp, max: p.maxHp, alive: A.foes.alive('boar').length, seen: seen.join('>') };
      }, [site.pit]);
      console.log('boar in the pit:', JSON.stringify(lured));
      want(lured.alive === 0, `the boar never went into the pit (${JSON.stringify(lured)})`);
      want(/windup>charge/.test(lured.seen), `the boar did not paw the ground and charge (${lured.seen})`);
      want(lured.hp === lured.max, `the boar taken in the pit still gored him (${lured.hp} of ${lured.max})`);
      const done = await task('boar');
      want(done?.done === dstr(0) && done.how === 'wits', `the boar, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.boar.pay && after.xp === xp0, `the boar's bounty: ${after.coins - coins0} coins`);
      want((await deeds()).includes('chapter: Took the great boar in the old wolf pit'), 'the deed list does not tell of the pit');
      want(/The great boar is in the pit/.test(await captions()), 'the boar’s end in the pit was not told');
    }

    // 4b) the boar by arms: a Knight swordsman stands and trades blows with it
    await load(seed({ rank: 'Knight', levels: [16, 3, 3, 3], owned: ['cudgel', 'quarterstaff', 'sword'], wielded: 'sword', path: pathOf('sword', ['lunge', 'whirl', 'rising', 'edge', 'flash']), arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'arms' }, boar: { taken: dstr(-1) } }, met: { warin: true } }));
    await fighter();
    {
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.boar.x, z: window.__game.ascent.arc.sites.boar.z }));
      await put(P.boar.x, P.boar.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.boar, null, 15000), 'the boar never came (by arms)');
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      const fight = await g(([s]) => {
        const V = window.__v5;
        V.put(s.x - 8, s.z, s.x, s.z);
        return V.fight('boar', [1, 'F', 2, 'F', 3, 'F', 'F', 4, 'F', 5, 'F'], { max: 150 });
      }, [site]);
      console.log('boar by arms:', JSON.stringify({ ...fight, bitten: fight.bitten.length, blows: [...new Set(fight.bitten)] }));
      want(fight.won, `a Knight swordsman of Athleticism 16 did not kill the boar (${JSON.stringify(fight)})`);
      want(fight.bitten.every((b) => near(b, C.foes.boar.damage * (1 - C.paths.armor.sword[1]), 0.01)), `the boar's blows (${[...new Set(fight.bitten)]}) are not its own less a Knight swordsman's outfit`);
      await g(() => window.__v5.run(2.5));
      const done = await task('boar');
      want(done?.how === 'arms', `the boar, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.boar.pay && after.xp === xp0, `the boar's bounty by arms: ${after.coins - coins0} coins`);
      want((await deeds()).includes('chapter: Killed the great boar by the east road'), 'the deed list does not tell of the boar killed');
      want(/The great boar is dead/.test(await captions()), 'the boar’s death was not told');
    }

    // 5) a Lord: the bandits' camp, the militia at his back — talked off the road without a blow
    await load(
      seed({
        rank: 'Lord',
        levels: [8, 8, 21, 8],
        path: pathOf('wizard', ['firebolt', 'frost', 'ward', 'fireball', 'chain', 'starfall'], { focus: 'staff' }),
        arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'wits' }, boar: { taken: dstr(-5), done: dstr(-4), how: 'wits' }, bandits: { taken: dstr(-1) }, militia: { raised: dstr(-4) } },
        met: { warin: true },
        folk: knows(9),
      })
    );
    await fighter();
    {
      const camp = await g(() => ({ x: window.__game.ascent.arc.sites.bandits.x, z: window.__game.ascent.arc.sites.bandits.z, post: { x: window.__game.ascent.arc.post.x, z: window.__game.ascent.arc.post.z } }));
      await put(P.bandits.x, P.bandits.z, camp.x, camp.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.bandits, null, 15000), 'the bandits never came to their camp');
      const band = await g(() => window.__v5.band('bandits'));
      want(band.length === 6 && band.filter((f) => f.kind === 'bandit').length === 5 && band.filter((f) => f.kind === 'chief').length === 1, `the camp: ${JSON.stringify(band)}`);
      // the militia fall in as he nears the camp
      want(await until(() => window.__game.ascent.arc.state().mustered, null, 20000), 'the militia never fell in');
      const n = await g(() => window.__game.ascent.foes.alive('militia', 'ally').length);
      want(n === Math.min(C.arc.militia.max, Math.max(2, Math.floor(9 / 3))), `${n} of the militia fell in`);
      want(new RegExp(`${n} of the Brackenley militia fall in behind you`).test(await toasts()), 'the muster was not told');
      // the toll post: a parley
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      const out = Math.hypot(camp.post.x - camp.x, camp.post.z - camp.z) || 1;
      await put(camp.post.x + ((camp.post.x - camp.x) / out) * 1.2, camp.post.z + ((camp.post.z - camp.z) / out) * 1.2, camp.post.x, camp.post.z);
      const offer = await promptOffered();
      want(/call for a parley/.test(offer), `the toll post offers “${offer}”`);
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 40000), 'their chief never came out to talk');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-parley.png' });
      const said = await talk(() => 0);
      withinBox(said, 'the parley');
      want(said.some((l) => l.who === 'Fulk') && heard(said, /This road is mine now/) && heard(said, /you have brought the village with you/) && heard(said, /We are leaving\. This road has grown too clever for us\./), `the parley was not heard out (${said.map((l) => l.text).join(' / ')})`);
      want(said[0]?.replies?.[0] === 'Let me tell you how this ends.', `a wise man's first reply is “${said[0]?.replies?.[0]}”`);
      want(await until(() => !!window.__game.getState().arc.bandits.done, null, 20000), 'the parley did not end the bandits');
      want(await free(), 'the keys never came back after the parley');
      await wait(2500);
      const done = await task('bandits');
      want(done.how === 'wits', `the bandits, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.bandits.pay && after.xp === xp0, `the carters' thanks: ${after.coins - coins0} coins`);
      want((await deeds()).includes('chapter: Talked the bandits off the east road without a blow'), 'the deed list does not tell of the parley');
      want(await until(() => window.__game.ascent.foes.list.filter((f) => f.band === 'bandits').length === 0, null, 25000), 'the bandits talked off the road are still there');
      // all three done: Sir Warin has nothing more
      const all = await g(() => ['wolves', 'boar', 'bandits'].map((id) => window.__game.ascent.rules.taskState(id)).join());
      want(all === 'done,done,done', `the work at the end: ${all}`);
    }

    // 6) the bandits by arms: a wiser head is not needed to try — and without the Wisdom the parley ends in steel
    await load(
      seed({
        rank: 'Lord',
        levels: [30, 5, 5, 5],
        owned: ['cudgel', 'quarterstaff', 'sword'],
        wielded: 'sword',
        path: pathOf('sword', ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm']),
        arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'arms' }, boar: { taken: dstr(-5), done: dstr(-4), how: 'arms' }, bandits: { taken: dstr(-1) }, militia: { raised: dstr(-4) } },
        met: { warin: true },
        folk: knows(9),
      })
    );
    await fighter();
    {
      const camp = await g(() => ({ x: window.__game.ascent.arc.sites.bandits.x, z: window.__game.ascent.arc.sites.bandits.z, post: { x: window.__game.ascent.arc.post.x, z: window.__game.ascent.arc.post.z } }));
      await put(P.bandits.x, P.bandits.z, camp.x, camp.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.bandits && window.__game.ascent.arc.state().mustered, null, 25000), 'the camp and the militia never came (by arms)');
      const out = Math.hypot(camp.post.x - camp.x, camp.post.z - camp.z) || 1;
      await put(camp.post.x + ((camp.post.x - camp.x) / out) * 1.2, camp.post.z + ((camp.post.z - camp.z) / out) * 1.2, camp.post.x, camp.post.z);
      want(/call for a parley/.test(await promptOffered()), 'the toll post offers no parley (by arms)');
      // first he only turns the toll down — “Not today.” — and is let go: their chief stood by him for
      // the whole of the talk, the truce holds while he goes back, and standing where he is he is not set upon
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 40000), 'their chief never came out to talk (the toll turned down)');
      const hp0 = await g(() => window.__game.player.hp);
      await wait(7000); // (a slow reader: the world runs on behind the speech box)
      const stood = await g(() => { const G = window.__game; const c = G.ascent.foes.alive('bandits').find((f) => f.kind === 'chief'); return c ? Math.hypot(c.x - G.player.pos.x, c.z - G.player.pos.z) : -1; });
      want(stood > 0 && stood < 4.5, `seven seconds into his own parley their chief is ${stood.toFixed(1)} paces off`);
      const no = await talk((shown) => shown.replies.indexOf('Not today.'));
      want(await free(), 'the keys never came back after the toll was turned down');
      want(heard(no, /Then go back the way you came\. And bring your purse the next time\./), `“Not today.” was not answered (${no.map((l) => l.text).join(' / ')})`);
      const let_ = await g(() => ({ truce: window.__game.ascent.foes.truced(), arc: window.__game.ascent.arc.state(), said: (window.__seen?.captions ?? []).join(' | ') }));
      // (how long the truce then lasts is the world's business — the chief is back at his fire in a few seconds — so it is not asked here whether it still holds)
      want(!let_.arc.parleying && /The truce holds while you go/.test(let_.said), `let go: ${JSON.stringify(let_)}`);
      const waited = await g(() => {
        const G = window.__game;
        const t = window.__v5.runUntil(() => !G.ascent.foes.truced(), 30);
        window.__v5.run(6);
        return { t, hp: G.player.hp, marked: G.ascent.foes.alive('bandits').filter((f) => f.mark === 'player').length, walkingOn: G.ascent.arc.state().walkingOn, said: (window.__seen?.captions ?? []).join(' | ') };
      });
      console.log('“Not today.”:', JSON.stringify({ ...waited, said: undefined }));
      want(waited.t > 0 && waited.hp === hp0 && waited.marked === 0 && !waited.walkingOn && !/Take him/.test(waited.said), `told to go back, he was set upon where he stood: ${JSON.stringify({ ...waited, said: undefined })}`);
      // and now the threat
      want(/call for a parley/.test(await promptOffered()), 'the toll post offers no second parley');
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 40000), 'their chief never came out to talk (by arms)');
      const said = await talk((shown) => Math.max(0, shown.replies.findIndex((x) => x.startsWith('Leave this road'))));
      want(await free(), 'the keys never came back after the parley broke');
      want(said[0]?.replies?.join(' | ') === 'Leave this road, or I will make you. | Not today.' && new RegExp(`A wiser head might talk him round\\. \\(Wisdom ${C.arc.bandits.wits}\\)`).test(said[0].aside), `without the Wisdom, the parley offers ${said[0]?.replies} (“${said[0]?.aside}”)`);
      want(heard(said, /With farmers at your back\? I have buried better\./), 'the chief does not answer a threat');
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      const fight = await g(([camp]) => {
        const V = window.__v5;
        V.put(camp.x - 6, camp.z - 6, camp.x, camp.z);
        return V.fight('bandits', [2, 'F', 1, 'F', 3, 'F', 'F', 4, 'F', 5, 'F', 6, 'F'], { max: 150 });
      }, [camp]);
      console.log('bandits by arms:', JSON.stringify({ ...fight, bitten: fight.bitten.length }));
      want(fight.won, `a Lord swordsman with the militia did not break the camp (${JSON.stringify(fight)})`);
      await g(() => window.__v5.run(2.5));
      const done = await task('bandits');
      want(done?.how === 'arms', `the bandits, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.bandits.pay && after.xp === xp0, `the camp's bounty: ${after.coins - coins0} coins`);
      want((await deeds()).includes('chapter: Broke the bandit camp on the east road, with the militia'), `the deed list does not tell of the camp and the militia (${(await deeds()).slice(-2)})`);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-camp.png' });
    }
    console.log('ascension check: the gates, the wolves by arms and by fires, a fall, the boar in the pit and by arms, the militia, the bandits by parley and by arms');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'coronation') {
    // The crown was earned the moment he reached King (the `crown` scenario); this is the ceremony held for it.
    const Y = await yard();
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const crownedAt = new Date(Date.now() - 2 * 864e5).toISOString();
    const king = (more = {}) =>
      seed({
        rank: 'King',
        levels: [22, 16, 16, 16],
        owned: ['cudgel', 'quarterstaff', 'sword', 'mace'],
        wielded: 'sword',
        path: pathOf('sword', ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm']),
        arc: { wolves: { taken: dstr(-90), done: dstr(-89), how: 'arms' }, boar: { taken: dstr(-60), done: dstr(-59), how: 'arms' }, bandits: { taken: dstr(-30), done: dstr(-29), how: 'arms' } },
        coronationAt: crownedAt,
        history: [{ date: dstr(-2), questText: 'Crowned King', statTrained: null, type: 'coronation' }],
        ...more,
      });

    // a man not yet King is offered no crown
    const not = await g(() => ({ owed: window.__game.ascent.rules.coronationOwed(), crowned: window.__game.ascent.rules.isCrowned() }));
    want(!not.owed && !not.crowned, 'a peasant is owed a coronation');

    await load(king());
    const owed = await g(() => ({ owed: window.__game.ascent.rules.coronationOwed(), crowned: window.__game.ascent.rules.isCrowned(), worn: window.__game.ascent.armor.worn() }));
    want(owed.owed && !owed.crowned && !owed.worn.crowned && owed.worn.tier === 2, `a King not yet crowned: ${JSON.stringify(owed)}`);
    // the Quest Board's line under the deeds: what it says of the crown, read with the Board open
    const boardSays = async () => {
      await g(() => window.__game.openPanel('board'));
      await until(() => window.__game.openPanelId() === 'board', null, 10000);
      const text = await g(() => document.querySelector('#quest-body .countdown')?.textContent ?? '');
      await page.keyboard.press('Escape');
      await until(() => window.__game.openPanelId() === null, null, 10000);
      return text;
    };
    const waiting = await boardSays();
    want(waiting === 'The crown is earned. Sir Warin waits in the training yard to set it on your head.', `the Board, the crown earned and not yet held: “${waiting}”`);
    const before = await vitals();

    // "Not yet": nothing is held, and it is asked again
    const offer = await toWarin(Y);
    want(/talk with the knight/.test(offer), `a King who never met the knight is offered “${offer}”`);
    // (the crown put off, he is still the man's teacher: the talk goes on as a visit, and is left with a goodbye)
    const said1 = await talk((shown) => (shown.replies.includes('Not yet') ? shown.replies.indexOf('Not yet') : shown.replies.length - 1));
    want(await free(), 'the keys never came back after “Not yet”');
    withinBox(said1, 'the asking');
    want(heard(said1, /Was there something else\?/) && said1.at(-2)?.replies?.at(-1) === 'Goodbye', `a crown put off does not leave him his teacher (${said1.map((l) => l.text).join(' / ')})`);
    want(heard(said1, /I have never trained a king/) && heard(said1, new RegExp(`Wat\\. ${C.ranks.find((r) => r.title === 'King').totalLevels} levels of virtue`)) && heard(said1, /There is a crown waiting for you\. Are you ready\?/) && heard(said1, /Then when you are\. It has waited this long\./), `the asking was not heard (${said1.map((l) => l.text).join(' / ')})`);
    want(await g(() => window.__game.ascent.rules.coronationOwed() && !window.__game.getState().arc.crowned), '“Not yet” held the coronation all the same');

    // "I am ready": the ceremony
    await toWarin(Y);
    const said2 = await talk(() => 0);
    want(!heard(said2, /I have never trained a king/), 'he introduces himself twice');
    // the keys are withheld through it; he kneels; the crown is set on his head
    want(await until(() => /The men of Brackenley have come to the yard/.test((window.__seen?.captions ?? []).join('|')), null, 30000), 'the ceremony never began');
    want(!(await g(() => window.__game.player.isEnabled())), 'the keys are his during the ceremony');
    want(await g(() => window.__game.ascent.busy()), 'the deed’s lock is not told to wait for the ceremony');
    want(await until(() => window.__game.player.mode === 'art' && window.__game.player.art?.anim === 'kneel', null, 30000), 'he never knelt');
    const guardSeen = await g(() => window.__game.scene.children.filter((o) => o.name === 'coronation-guard').length);
    await frames(3);
    await page.screenshot({ path: 'scripts/smoke-coronation-kneel.png' });
    want(await until(() => !!window.__game.getState().arc.crowned, null, 40000), 'the crown was never set on his head');
    want(await until(() => window.__game.ascent.armor.worn().crowned, null, 10000), 'the crown is not on his head');
    want(await until(() => /Long live the King/.test((window.__seen?.captions ?? []).join('|')), null, 30000), 'nobody cried “Long live the King”');
    await frames(3);
    await page.screenshot({ path: 'scripts/smoke-coronation-crowned.png' });
    want(await until(() => /You are crowned King of Aldermere\. The crown is yours to wear/.test((window.__seen?.toasts ?? []).join('|')), null, 40000), 'the crowning was not told at its end');
    want(await free(40000), 'the keys never came back after the ceremony');
    const after = await g(() => ({ arc: window.__game.getState().arc, owed: window.__game.ascent.rules.coronationOwed(), crowned: window.__game.ascent.rules.isCrowned(), worn: window.__game.ascent.armor.worn(), mode: window.__game.player.mode, guard: window.__game.scene.children.filter((o) => o.name === 'coronation-guard').length }));
    want(after.crowned && !after.owed && after.arc.crowned === dstr(0) && after.worn.crowned, `after the ceremony: ${JSON.stringify(after)}`);
    want(after.mode === 'normal', `he is left ${after.mode}`);
    want(!(await g(() => window.__game.ascent.busy())), 'the ceremony over, the deed’s lock is still told to wait');
    want(guardSeen >= 6 && after.guard === 0, `the guard: ${guardSeen} drawn up for the ceremony, ${after.guard} left in the yard after it`);
    samePay(before, await vitals(), 'the Coronation');

    // held once: a visit after it is a visit; a reload keeps the crown on his head
    await toWarin(Y);
    const said3 = await talk((shown) => shown.replies.length - 1);
    want(await free(), 'the keys never came back after a king’s visit');
    want(!heard(said3, /There is a crown waiting/) && said3[0]?.replies?.includes('Is there work for me?'), `a crowned king is asked again (${said3.map((l) => l.text).join(' / ')})`);
    await load(null);
    const kept = await g(() => ({ crowned: window.__game.ascent.rules.isCrowned(), worn: window.__game.ascent.armor.worn(), again: window.__game.ascent.rules.coronationOwed() }));
    want(kept.crowned && kept.worn.crowned && !kept.again, `after a reload: ${JSON.stringify(kept)}`);
    // …and the Board gives the day the crown was set on his head (today), not the day it was earned (two days ago)
    const now = new Date();
    const told = await boardSays();
    const day = `${now.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][now.getMonth()]} ${now.getFullYear()}`;
    want(told === `The realm has its King — crowned ${day}.`, `the Board after the ceremony: “${told}” (wanted the day it was held, ${day})`);
    await page.keyboard.press('Escape');
    await until(() => window.__game.openPanelId() === 'settings', null, 10000);
    await page.click('#settings-panel [data-tab="character"]');
    await until(() => !!document.querySelector('#settings-panel [data-ch-rank]'), null, 10000);
    await frames(3);
    const page2 = await g(() => ({ rank: document.querySelector('#settings-panel [data-ch-rank]').textContent, crown: document.querySelector('#settings-panel [data-crown] b')?.textContent, figure: window.__game.ascent.figure() }));
    want(page2.rank === 'King, crowned · Swordsman' && page2.crown === 'Crowned' && (!page2.figure || page2.figure.worn.crowned), `the Character page of a crowned king: ${JSON.stringify(page2)}`);
    await page.screenshot({ path: 'scripts/smoke-coronation-page.png' });
    await page.keyboard.press('Escape');
    console.log('coronation check: asked, put off, held once, the crown worn after and kept across a load');
  }
}
