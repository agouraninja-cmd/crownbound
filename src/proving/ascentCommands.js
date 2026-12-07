// The Proving Ground's commands for the Ascension Arc (v5): the Four Paths, their
// arts, Sir Warin, the work along the east road, the militia and the Coronation.
// commands.js spreads these into its table (so `help` lists them); it hands over
// `fail` (a command refused) so this file imports nothing of it.
//
// As everywhere in the test world: where the game has a function the command
// calls it (choosePath, learnArt, finishTask …), so it tests the real rule; only
// what no rule does (a path taken below the rank of Squire, an art learned below
// its level, work reopened) is set on the save by hand and commit()-ed.
import { CONFIG } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import { getState, commit, STAT_NAMES, choosePath, canChoosePath, pathId, pathLevel, pathPower, armorShare, setFocus, taskState, militiaStrength, knownFolk, coronationOwed, isCrowned } from '../state/state.js';
import { PATHS, PATH_ORDER, FOCI, ARTS, artsOf, artById, artStatus, an } from '../state/paths.js';
import { FOE_KINDS } from '../combat/foeMesh.js';

const TASKS = ['wolves', 'boar', 'bandits'];
const pathWord = (word) => {
  const w = (word ?? '').toLowerCase();
  return PATH_ORDER.find((id) => id === w || PATHS[id].name.toLowerCase() === w || (w.length >= 3 && PATHS[id].name.toLowerCase().startsWith(w))) ?? null;
};

export function ascentCommands({ fail }) {
  const needPath = () => pathId() ?? fail('He has no path yet. “path sword”, “path wizard”, “path artificer” or “path sorcerer” first.');
  const needAscent = (game) => game.ascent ?? fail('The Ascension is not running here.');
  const inVillage = (game) => {
    if (game.place?.() === 'campus') fail('That is for Brackenley and the east road. “go village” first.');
  };

  return [
    {
      name: 'path',
      group: 'The Four Paths',
      usage: `path | path ${PATH_ORDER.join(' | ')} | path none`,
      about: 'Show his path, take one (whatever his rank — the game itself asks for a Squire), or give it up so it can be chosen again from Sir Warin.',
      run([word]) {
        const s = getState();
        if (!word) {
          const id = pathId();
          if (!id) return `No path chosen. ${canChoosePath() ? 'Sir Warin will offer one: he is a Squire or better.' : `Sir Warin offers one at the rank of ${CONFIG.paths.minRank}.`}`;
          const known = artsOf(id).filter((a) => artStatus(a, pathLevel(), s.path.learned) === 'learned').map((a) => a.name);
          return `${PATHS[id].name}: ${STAT_NAMES[PATHS[id].virtue]} ${pathLevel()}, arts ×${pathPower().toFixed(2)}, outfit turns ${Math.round(armorShare() * 100)}% of a blow. Knows: ${known.join(', ') || 'nothing yet'}.`;
        }
        if (word.toLowerCase() === 'none') {
          delete s.path;
          commit('path');
          return 'He walks no path. Sir Warin will offer the choosing again (to a Squire).';
        }
        const id = pathWord(word) ?? fail(`Which path? ${PATH_ORDER.join(', ')} — or none.`);
        if (!s.path && canChoosePath()) {
          choosePath(id); // the game's own choosing
        } else {
          s.path = { id, chosenAt: new Date().toISOString(), learned: {}, ...(id === 'wizard' ? { focus: 'wand' } : {}) };
          commit('path');
        }
        return `He is ${an(PATHS[id].name)} (${STAT_NAMES[PATHS[id].virtue]} ${pathLevel()}). “art all” teaches him everything; Sir Warin teaches what his level allows.`;
      },
    },
    {
      name: 'art',
      also: ['arts'],
      group: 'The Four Paths',
      usage: 'art | art <name> | art all | art none',
      about: 'List his path’s arts, or teach one (or all) whatever his level, or forget them all. “cool” makes every art ready at once.',
      run([word]) {
        const id = needPath();
        const s = getState();
        const list = artsOf(id);
        if (!word) return list.map((a) => `${a.slot} ${a.name} [${a.id}] — ${artStatus(a, pathLevel(), s.path.learned)} (level ${a.level})`).join(' · ');
        const w = word.toLowerCase();
        if (w === 'none') {
          s.path.learned = {};
          commit('path');
          return 'He has forgotten every art. Sir Warin will teach them again.';
        }
        const which = w === 'all' ? list : [list.find((a) => a.id === w || String(a.slot) === w || a.name.toLowerCase().startsWith(w)) ?? fail(`No such art of the ${PATHS[id].name}. ${list.map((a) => a.id).join(', ')} — or all, or none.`)];
        s.path.learned = { ...s.path.learned, ...Object.fromEntries(which.map((a) => [a.id, todayStr()])) };
        commit('path');
        return `Learned: ${which.map((a) => `${a.name} (${a.slot})`).join(', ')}.`;
      },
    },
    {
      name: 'cool',
      also: ['ready'],
      group: 'The Four Paths',
      usage: 'cool',
      about: 'Every art is ready again at once (no cooldown left).',
      run(args, game) {
        needAscent(game).arts.readyAll();
        return 'Every art is ready.';
      },
    },
    {
      name: 'focus',
      group: 'The Four Paths',
      usage: `focus ${Object.keys(FOCI).join(' | ')} | none`,
      about: 'Put a wizard’s spellcaster in his hand (X does it in play), or his weapon back.',
      run([word]) {
        if (pathId() !== 'wizard') fail('Only a wizard carries a spellcaster. “path wizard” first.');
        const w = (word ?? '').toLowerCase();
        if (w !== 'none' && !Object.hasOwn(FOCI, w)) fail(`Which? ${Object.keys(FOCI).join(', ')} — or none.`);
        setFocus(w === 'none' ? null : w);
        return w === 'none' ? 'His weapon is in his hand.' : `${FOCI[w].name} in hand.`;
      },
    },
    {
      name: 'task',
      also: ['work'],
      group: 'The Ascension',
      usage: `task | task ${TASKS.join(' | ')} take | reset`,
      about: 'Show Sir Warin’s work, take a piece of it whatever his rank (its foes appear when he is near), or put it back as if never taken.',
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
          return `The ${id}: as if never taken. Sir Warin will offer it again (to a ${CONFIG.arc[id].rank}).`;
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
      about: 'Hold the Coronation ceremony now (he must have reached King: “rank king”), or take the crown off again so it can be held once more.',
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
        if (game.abed()) fail('He is in bed, out of stamina. “stamina full” gets him up first.');
        const a = needAscent(game);
        const spot = a.places().warin;
        game.moveTo(spot.x, spot.z);
        setTimeout(() => a.crown(), 300);
        return 'The Coronation…';
      },
    },
    {
      name: 'warin',
      group: 'The Ascension',
      usage: 'warin forget',
      about: 'Sir Warin no longer knows him: his first words are said again.',
      run([word]) {
        if (word !== 'forget') fail('“warin forget”.');
        const s = getState();
        if (s.met) delete s.met.warin;
        commit();
        return 'Sir Warin has never seen him before.';
      },
    },
  ];
}

// (for `help`'s sake and the smoke suite: every art's id, by path)
export const ART_IDS = Object.fromEntries(PATH_ORDER.map((id) => [id, ARTS.filter((a) => a.path === id).map((a) => a.id)]));
export { artById };
