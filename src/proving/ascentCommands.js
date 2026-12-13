// The Proving Ground's commands for the Four Masters and the Ascension: his mentor, his title,
// the arts of all four paths and the six he carries on his keys, the spellcaster in his hand,
// the knocking stone, the work along the east road, the militia and the Coronation.
// commands.js spreads these into its table (so `help` lists them); it hands over `fail` (a
// command refused) so this file imports nothing of it. (`tp` to the masters' places is
// commands.js's, from the glue's places().)
//
// As everywhere in the test world: where the game has a function the command calls it
// (chooseMentor, setKey, setFocus, showStone …), so it tests the real rule; only what no rule
// does (a mentor taken below the rank of Squire, an art learned below its level, work
// reopened) is set on the save by hand and commit()-ed.
import { CONFIG, MASTER_ORDER, masterWho } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import {
  getState, commit, STAT_NAMES, getTraining, mentorId, canChooseMentor, chooseMentor, virtueLevelOf, armorShare,
  artsKnown, keysOf, setKey, knowsWizardArt, setFocus, stoneShown, showStone,
  taskState, militiaStrength, knownFolk, coronationOwed, isCrowned,
} from '../state/state.js';
import { PATHS, PATH_ORDER, FOCI, FOCUS_ORDER, ARTS, artsOf, artById, allNumbered, artStatus, nextOf, titleOf, inWords } from '../state/paths.js';
import { FOE_KINDS } from '../combat/foeMesh.js';

const TASKS = ['wolves', 'boar', 'bandits'];
const pathWord = (word) => {
  const w = (word ?? '').toLowerCase();
  return PATH_ORDER.find((id) => id === w || PATHS[id].name.toLowerCase() === w || (w.length >= 3 && PATHS[id].name.toLowerCase().startsWith(w))) ?? null;
};
// a master by his id ("idonea") or by the path he is known for ("wizard")
const masterWord = (word) => {
  const w = (word ?? '').toLowerCase();
  if (MASTER_ORDER.includes(w)) return w;
  const path = pathWord(w);
  return path ? MASTER_ORDER.find((id) => CONFIG.masters[id].path === path) : null;
};
// one of the 24 numbered arts, by its id or its name (or the start of its name)
const artWord = (word) => {
  const w = (word ?? '').toLowerCase();
  const all = allNumbered();
  return all.find((a) => a.id === w || a.name.toLowerCase() === w) ?? (w.length >= 3 ? all.find((a) => a.name.toLowerCase().startsWith(w)) : null) ?? null;
};
const sayKeys = () => keysOf().map((id, i) => `${i + 1} ${id ? artById(id).name : '—'}`).join(' · ');

export function ascentCommands({ fail }) {
  const needMentor = () => getTraining() ?? fail(`He has no mentor yet. “mentor ${MASTER_ORDER.join('”, “mentor ')}” first.`);
  const needAscent = (game) => game.ascent ?? fail('The Ascension is not running here.');
  const inVillage = (game) => {
    if (game.place?.() === 'campus') fail('That is for Brackenley and the east road. “go village” first.');
  };
  // arts learned whatever his levels — each onto the first empty key, as a lesson puts it (and the wand in
  // his hand with his first spell)
  const teach = (list) => {
    const t = getTraining();
    const knewSpell = knowsWizardArt();
    const told = [];
    for (const art of list) {
      if (t.learned[art.id]) continue;
      t.learned = { ...t.learned, [art.id]: todayStr() };
      if (t.building === art.id) delete t.building;
      const at = t.keys.indexOf(null);
      if (at >= 0) t.keys[at] = art.id;
      told.push(`${art.name} (${at >= 0 ? `key ${at + 1}` : 'not carried'})`);
    }
    if (!knewSpell && artsOf('wizard').some((a) => t.learned[a.id])) t.focus = 'wand';
    commit('training');
    return told;
  };

  return [
    {
      name: 'mentor',
      also: ['master'],
      group: 'The Four Masters',
      usage: `mentor | mentor ${MASTER_ORDER.join(' | ')} | mentor none`,
      about: 'Show his mentor, take one (here at any rank — the game itself waits for a Squire), or have none, so the masters offer themselves again.',
      run([word]) {
        const s = getState();
        if (!word) {
          const t = getTraining();
          if (!t) return `No mentor yet. ${canChooseMentor() ? 'Any of the four masters will take him: he is a Squire or better.' : `The masters take a squire at the rank of ${CONFIG.paths.minRank}.`}`;
          return `The squire of ${masterWho(t.mentor)} since ${t.since.slice(0, 10)}. Title: ${PATHS[t.title].name}. Knows ${artsKnown().length} of the ${allNumbered().length} arts.`;
        }
        if (word.toLowerCase() === 'none') {
          delete s.training;
          commit('training');
          return `He has no mentor. The masters will offer themselves again (to a ${CONFIG.paths.minRank}).`;
        }
        const id = masterWord(word) ?? fail(`Which master? ${MASTER_ORDER.join(', ')} (or sword, wizard, artificer, sorcerer) — or none.`);
        let note = '';
        if (canChooseMentor()) {
          chooseMentor(id); // the game's own choosing
        } else if (s.training) {
          s.training.mentor = id; // (his arts, keys and title stay as they are)
          if (id !== 'gervase') delete s.training.shown; // (the stone is shown to Master Gervase's squires only)
          commit('training');
        } else {
          // (his title by the rule — or his mentor's own path, when a hand-edited save wrote his levels as words
          // and no virtue's level is a number to lead: the title is always one of the four, as state.js keeps it)
          const own = CONFIG.masters[id].path;
          s.training = { mentor: id, since: new Date().toISOString(), title: titleOf(s.stats, null, own) ?? own, learned: {}, keys: [null, null, null, null, null, null] };
          commit('training');
          note = ` (Here any rank may take a mentor — in the game he waits to be a ${CONFIG.paths.minRank}.)`;
        }
        return `He is the squire of ${masterWho(id)}. Title: ${PATHS[getTraining().title].name}.${note}`;
      },
    },
    {
      name: 'title',
      group: 'The Four Masters',
      usage: 'title',
      about: 'His title — the path of his strongest virtue (a tie keeps the title he has) — and the share of a blow its outfit turns aside.',
      run() {
        const t = getTraining();
        if (!t) return 'No title yet: it comes with a mentor (“mentor warin”).';
        const path = PATHS[t.title];
        const levels = PATH_ORDER.map((id) => `${STAT_NAMES[PATHS[id].virtue]} ${virtueLevelOf(id)}`).join(', ');
        return `Title: ${path.name} — ${STAT_NAMES[path.virtue]} is his strongest virtue (${levels}; a tie keeps the title he has). His outfit turns ${Math.round(armorShare() * 100)}% of a blow.`;
      },
    },
    {
      name: 'art',
      also: ['arts'],
      group: 'The Four Masters',
      usage: `art | art <name> | art all [${PATH_ORDER.join(' | ')}] | art none`,
      // (every count of the arts read from paths.js, as it is said: a re-tune of the arts never leaves these lying)
      about: `List the arts of all four paths and how each stands, or teach one (a path’s arts, or all ${allNumbered().length}) whatever his levels, or forget them all. A new art goes on the first empty key. “cool” makes every art ready at once.`,
      run([word, which]) {
        const t = needMentor();
        if (!word) {
          const stands = (art) => {
            if (t.learned[art.id]) {
              const key = t.keys.indexOf(art.id);
              return key >= 0 ? `learned, key ${key + 1}` : 'learned';
            }
            const ready = artStatus(art, virtueLevelOf(art.path), t.learned) === 'ready' && nextOf(art.path, t.learned) === art;
            return ready ? 'ready' : `at ${art.level}`;
          };
          return PATH_ORDER.map((id) => `${PATHS[id].name} (${STAT_NAMES[PATHS[id].virtue]} ${virtueLevelOf(id)}): ${artsOf(id).map((a) => `${a.name} [${a.id}] ${stands(a)}`).join(', ')}`).join(' · ');
        }
        const w = word.toLowerCase();
        if (w === 'none') {
          t.learned = {};
          t.keys = [null, null, null, null, null, null];
          delete t.building;
          delete t.focus; // (no spell known: no spellcaster)
          commit('training');
          return 'He has forgotten every art. The masters will teach them again, each their own kind.';
        }
        let list;
        if (w === 'all') {
          const path = which ? pathWord(which) ?? fail(`Which path? ${PATH_ORDER.join(', ')} — or leave it off for all ${allNumbered().length}.`) : null;
          list = path ? artsOf(path) : allNumbered();
        } else {
          const f = ARTS.find((a) => typeof a.slot !== 'number' && (a.id === w || (w.length >= 3 && a.name.toLowerCase().startsWith(w))));
          if (f) fail(f.slot === 'air' ? `The ${f.name} is no lesson: it comes with the ${artById(f.with).name} (F in the air).` : `The ${f.name} is no lesson: it comes with any wizard’s spell (F with a spellcaster in hand).`);
          list = [artWord(w) ?? fail(`No such art. By its id or name: ${allNumbered().map((a) => a.id).join(', ')} — or all, or none.`)];
        }
        const told = teach(list);
        if (!told.length) return 'He knows them already.';
        const loose = told.some((x) => x.endsWith('(not carried)'));
        return `Learned: ${told.join(', ')}.${loose ? ` All ${inWords(keysOf().length)} keys are full: “keys 3 <art>” puts one on a key.` : ''}`;
      },
    },
    {
      name: 'keys',
      also: ['key'],
      group: 'The Four Masters',
      usage: 'keys | keys <1–6> <art> | keys <1–6> none | keys clear',
      about: 'Show what he carries on the keys 1–6, put an art he knows on one (an art already on another key changes places with it), empty one, or empty them all.',
      run([k, word]) {
        const t = needMentor();
        if (!k) return sayKeys();
        if (k.toLowerCase() === 'clear') {
          for (let n = 1; n <= 6; n++) setKey(n, null);
          return `Every key is empty. ${sayKeys()}`;
        }
        const n = Number(k);
        if (!Number.isInteger(n) || n < 1 || n > 6) fail('A key is 1 to 6: “keys 3 lunge”, “keys 3 none” or “keys clear”.');
        if (!word) fail(`What goes on key ${n}? “keys ${n} <art>” or “keys ${n} none”.`);
        if (word.toLowerCase() === 'none') {
          setKey(n, null);
          return sayKeys();
        }
        const art = artWord(word) ?? fail(`No such art: by its id or name (${allNumbered().map((a) => a.id).join(', ')}).`);
        if (!t.learned[art.id]) fail(`He has not learned ${art.name}. “art ${art.id}” first.`);
        setKey(n, art.id); // the game's own rule: an art already on another key changes places
        return sayKeys();
      },
    },
    {
      name: 'cool',
      also: ['ready'],
      group: 'The Four Masters',
      usage: 'cool',
      about: 'Every art is ready again at once (no cooldown left).',
      run(args, game) {
        needAscent(game).arts.readyAll();
        return 'Every art is ready.';
      },
    },
    {
      name: 'focus',
      group: 'The Four Masters',
      usage: `focus ${FOCUS_ORDER.join(' | ')} | none`,
      about: 'Put a spellcaster in his hand (X does it in play), or his weapon back — for anyone who knows a wizard’s spell.',
      run([word]) {
        if (!knowsWizardArt()) fail('He knows no wizard’s spell, so he has no spellcaster. “art firebolt” first.');
        const w = (word ?? '').toLowerCase();
        if (w !== 'none' && !Object.hasOwn(FOCI, w)) fail(`Which? ${FOCUS_ORDER.join(', ')} — or none.`);
        setFocus(w === 'none' ? null : w);
        return w === 'none' ? 'His weapon is in his hand.' : `${FOCI[w].name} in hand.`;
      },
    },
    {
      name: 'stone',
      group: 'The Four Masters',
      usage: 'stone | stone shown | stone hidden',
      // (help lists this to anyone: nothing of the knock or of what is under the stone, which he shows only to his own)
      about: 'Whether Master Gervase has shown his squire his stone — have it shown now, or forgotten.',
      run([word]) {
        const w = (word ?? '').toLowerCase();
        const theirs = 'Only Master Gervase’s squires are shown the stone.';
        if (!w) return stoneShown() ? `Shown (${getTraining().shown}): it opens to his three knocks.` : mentorId() === 'gervase' ? 'Not shown yet: to him it is a stone like any other.' : theirs;
        if (w === 'shown') {
          if (!showStone()) fail(`${theirs} “mentor gervase” first.`);
          return 'Shown: the stone opens to his three knocks.';
        }
        if (w === 'hidden') {
          const t = getTraining();
          if (t) delete t.shown;
          commit('training');
          return 'To him it is a stone like any other again.';
        }
        return fail('“stone shown” or “stone hidden”.');
      },
    },
    // one a master: he no longer knows him (also “forget <master>”: console.js hands it on here)
    ...MASTER_ORDER.map((id) => ({
      name: id,
      group: 'The Four Masters',
      usage: `${id} forget`,
      about: `${masterWho(id)} no longer knows him: the first meeting comes again. (Also “forget ${id}”.)`,
      forgets: true,
      run([word]) {
        if ((word ?? '').toLowerCase() !== 'forget') fail(`“${id} forget”.`);
        const s = getState();
        if (s.met) delete s.met[id];
        commit();
        return `${masterWho(id)} has never seen him before.`;
      },
    })),
    {
      name: 'task',
      also: ['work'],
      group: 'The Ascension',
      usage: `task | task ${TASKS.join(' | ')} take | reset`,
      about: 'Show his mentor’s work, take a piece of it whatever his rank (its foes appear when he is near), or put it back as if never taken.',
      run([word, what], game) {
        const s = getState();
        if (!word) return `${TASKS.map((id) => `${id}: ${taskState(id)}${s.arc?.[id]?.how ? ` (by ${s.arc[id].how})` : ''}`).join(' · ')} · militia: ${s.arc?.militia?.raised ? `raised, ${militiaStrength()} strong` : `not raised (${knownFolk()} of ${CONFIG.arc.militia.friends} neighbors know him)`}`;
        const id = TASKS.find((q) => q === word.toLowerCase()) ?? fail(`Which? ${TASKS.join(', ')}.`);
        if (what === 'take') {
          s.arc = { ...s.arc, [id]: { taken: todayStr() } };
          commit('arc');
          return `The ${id} are his to deal with. “tp ${id}” sets him down on the road near them.`;
        }
        if (what === 'reset') {
          const arc = { ...s.arc };
          delete arc[id];
          s.arc = arc;
          commit('arc');
          game.ascent?.arc.reset();
          return `The ${id}: as if never taken. His mentor will offer it again (to a ${CONFIG.arc[id].rank}).`;
        }
        return fail(`“task ${id} take” or “task ${id} reset”.`);
      },
    },
    {
      name: 'militia',
      group: 'The Ascension',
      usage: 'militia raise | reset | here',
      about: 'Raise the village militia whatever his rank or how many know him, send them home again, or (raised) have them fall in beside him now.',
      run([word], game) {
        const s = getState();
        if (word === 'raise') {
          s.arc = { ...s.arc, militia: { raised: todayStr() } };
          commit('arc');
          return `The militia is raised: ${militiaStrength()} will come (it grows with the neighbors who know him: ${knownFolk()}).`;
        }
        if (word === 'reset') {
          const arc = { ...s.arc };
          delete arc.militia;
          s.arc = arc;
          commit('arc');
          game.ascent?.foes.clear('militia');
          return 'The militia has gone home, and must be raised again.';
        }
        if (word === 'here') {
          inVillage(game);
          if (!s.arc?.militia?.raised) fail('Not raised. “militia raise” first.');
          needAscent(game).arc.muster();
          return 'They fall in behind him.';
        }
        return fail('“militia raise”, “militia reset” or “militia here”.');
      },
    },
    {
      name: 'foes',
      also: ['foe'],
      group: 'The Ascension',
      usage: `foes ${FOE_KINDS.join(' | ')} [how many] | foes clear`,
      about: 'Set foes down a few paces ahead of him to fight (the militia come as allies), or clear every foe away.',
      run([word, count], game) {
        inVillage(game);
        const a = needAscent(game);
        if (word === 'clear') {
          a.foes.clear();
          a.arc.reset();
          return 'Every foe is gone.';
        }
        const kind = FOE_KINDS.find((k) => k === (word ?? '').toLowerCase()) ?? fail(`Which? ${FOE_KINDS.join(', ')} — or clear.`);
        const n = Math.min(8, Math.max(1, Number(count) || 1));
        const p = game.player;
        for (let i = 0; i < n; i++) {
          const yaw = p.facing + (i - (n - 1) / 2) * 0.35;
          const x = p.pos.x + Math.sin(yaw) * (8 + (i % 2) * 1.5);
          const z = p.pos.z + Math.cos(yaw) * (8 + (i % 2) * 1.5);
          a.foes.spawn(kind, x, z, { side: kind === 'militia' ? 'ally' : 'foe', band: 'test', seed: 70 + i, look: i, home: { x, z, r: 3 } });
        }
        return `${n} ${kind}${n === 1 ? '' : 's'} ahead of him.`;
      },
    },
    {
      name: 'crown',
      group: 'The Ascension',
      usage: 'crown | crown reset',
      about: 'Hold the Coronation now at his mentor’s place (he must have reached King: “rank king”), or take the crown off again so it can be held once more.',
      run([word], game) {
        const s = getState();
        if (word === 'reset') {
          const arc = { ...s.arc };
          delete arc.crowned;
          s.arc = arc;
          commit('arc');
          return isCrowned() ? 'Still crowned?' : 'The crown is off his head. The ceremony can be held again.';
        }
        inVillage(game);
        if (!coronationOwed()) fail(isCrowned() ? 'He is crowned already. “crown reset” takes it off again.' : 'He has not reached King. “rank king” first.');
        const id = mentorId() ?? fail('He has no mentor to crown him. “mentor warin” (or idonea, gervase, basilia) first.');
        if (game.abed()) fail('He is in bed, out of stamina. “stamina full” gets him up first.');
        const a = needAscent(game);
        const spot = a.places()?.[id] ?? fail(`${masterWho(id)}’s place is not built here.`);
        game.moveTo(spot.x, spot.z, spot.y);
        // a moment later, by the world's clock (held under a panel, as the ceremony's own beats are)
        if (a.later) a.later(0.3, () => a.crown());
        else setTimeout(() => a.crown(), 300);
        return 'The Coronation…';
      },
    },
  ];
}

// (for `help`'s sake and the smoke suite: every art's id, by path)
export const ART_IDS = Object.fromEntries(PATH_ORDER.map((id) => [id, ARTS.filter((a) => a.path === id).map((a) => a.id)]));
export { artById };
