// MARTIA'S SMOKE SCENARIOS — the settled contracts, seen in the running game (the lead's file):
//   panels       ctx.openPanel raises exactly three panels — 'board' (the deed board: the journal, on its Deeds page),
//                'map' and 'smith' — and refuses every other id (a district opens nothing else).
//   gear-reason  the reason 'gear' — and only that reason — re-runs main.js's applyPurchases() and ascent.js's
//                dress(), which cache the hand's damage and the armor's share on the player.
// Both run on the bench's fixture (?martia=fixture), so they need no city. See the head of scripts/smoke-martia.mjs
// for how a scenario is written; this file imports nothing from the runner.
const alive = async (t) => {
  t.want(await t.until(() => !!window.__game?.martia), 'the game never published __game.martia');
  return t.want(await t.g(() => Promise.race([window.__game.martia.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 60000))])), 'martia.ready never settled');
};

export const scenarios = {
  panels: async (t) => {
    await t.seed(t.save({ rank: 'Knight', coins: 400 }));
    await t.load('martia=fixture');
    if (!(await alive(t))) return;
    // what each id raises: 'board' is the journal, on its Deeds page (panels.js PAGE_OF; R41)
    const RAISES = { board: { open: 'journal', page: 'deeds' }, map: { open: 'map', page: null }, smith: { open: 'smith', page: null } };
    for (const id of ['board', 'map', 'smith']) {
      const got = await t.g((id) => {
        const G = window.__game;
        G.player.setEnabled(true);
        const answer = G.martia.ctx.openPanel(id);
        return { answer, open: G.openPanelId(), page: G.openJournalPage() };
      }, id);
      t.want(got.answer === true && got.open === RAISES[id].open && got.page === RAISES[id].page, `ctx.openPanel('${id}') did not raise the panel: ${JSON.stringify(got)}`);
      await t.page.keyboard.press('Escape');
      t.want(await t.until(() => window.__game.openPanelId() === null, null, 8000), `Esc did not shut the ${id} panel`);
      await t.wait(400);
    }
    const refused = await t.g(() => {
      const G = window.__game;
      return ['treasury', 'chest', 'shop', 'settings', 'tome', 'city-board', '', undefined].map((id) => [String(id), G.martia.ctx.openPanel(id), G.openPanelId()]);
    });
    t.want(refused.every(([, answer, open]) => answer === false && open === null), `ctx.openPanel let another panel through: ${JSON.stringify(refused)}`);
  },

  'gear-reason': async (t) => {
    await t.seed(t.save({ rank: 'Knight', coins: 400, owned: ['sword'], wielded: 'sword', path: { id: 'sword', level: 1, learned: {} } }));
    await t.load('martia=fixture');
    if (!(await alive(t))) return;
    const got = await t.g(() => {
      const G = window.__game;
      const p = G.player;
      const d0 = p.attackDamage;
      const a0 = p.armor;
      p.attackDamage = 999; // (two numbers no rule gives: whoever re-runs the caches wipes them)
      p.armor = 0.987;
      G.martia.ctx.state.commit('coins');
      const coins = { d: p.attackDamage, a: p.armor };
      G.martia.ctx.state.commit('martia');
      const martia = { d: p.attackDamage, a: p.armor };
      G.martia.ctx.state.commit('gear');
      return { d0, a0, coins, martia, d1: p.attackDamage, a1: p.armor };
    });
    t.want(got.coins.d === 999 && got.coins.a === 0.987 && got.martia.d === 999 && got.martia.a === 0.987, `another reason re-ran applyPurchases or dress: ${JSON.stringify(got)}`);
    t.want(got.d1 === got.d0 && got.a1 === got.a0 && got.d0 !== 999, `the reason 'gear' did not re-run applyPurchases() and dress(): ${JSON.stringify(got)}`);
  },
};
