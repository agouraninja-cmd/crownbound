import {
  weaponHungUp,
  hangUpWeapon,
  getState,
  postDaily,
  completeDaily,
  removeDaily,
  removeWeekly,
  removeMonthly,
  dailyDeeds,
  unfinishedDeeds,
  settleUnfinished,
  missReasons,
  dailyPattern,
  MISS_REASONS,
  planDaily,
  planChips,
  PLAN_MAX,
  shareXp,
  deedVirtues,
  postWeekly,
  completeWeekly,
  postMonthly,
  completeMonthly,
  setEpicText,
  setEpicProgress,
  buyItem,
  ownedWeapons,
  wieldedWeapon,
  wieldWeapon,
  eatLoaf,
  xpToNext,
  totalLevels,
  STAT_NAMES,
  exportSave,
  isSaveText,
  importSave,
  heroName,
  setHeroName,
  folkMet,
  getVow,
} from '../state/state.js';
import { CONFIG } from '../state/config.js';
import { hourWords } from '../scene/cartday.js';
import { mouseFeelId, setMouseFeel } from '../state/prefs.js';
import { PROVING, worldUrl } from '../proving/proving.js';
import { todayStr, yesterdayStr } from '../state/dates.js';
import { renderGuide } from './guide.js';
import { splitPlan, composePlan, sameWords, chipLabel, calendarUrl } from '../state/plans.js';
import { placeIcon } from './placeIcons.js';
import { renderMap } from './map.js';
import { renderTreasury, resetTreasury } from './treasury.js';
import { renderVow, resetVow } from './vow.js';
import { warePicture, wareLore, hasWareLore } from './wares.js';
import { judgeDeed, sageEnabled, setSageKey } from '../ai/sage.js';
import { toast } from './toasts.js';
import { sfx } from './audio.js';

let overlay, boardPanel, tomePanel, ledgerPanel, treasuryPanel, shopPanel, guidePanel, chestPanel, rackPanel, mapPanel, vowPanel, boardBody, tomeBody, ledgerBody, treasuryBody, shopBody, guideBody, chestBody, rackBody, mapBody, vowBody;
let open = null;
let onOpenChange = () => {};
let shopActions = { isWounded: () => false, onPurchase: () => {}, onEat: () => {}, onWield: () => {}, mapView: null }; // wired by main.js
// A quest on the board is known by its slot: 'weekly', 'monthly', or one of
// today's deeds — 'daily:0', 'daily:1' …
let pickFor = null; // the slot whose virtues are being chosen
let planFor = null; // the daily slot whose when-and-where is being written
let planNote = ''; // why the board asks for it (a carried deed is asked outright)
let planDraft = null; // its words so far, typed or tapped (null = the deed's own plan)
let picked = []; // the virtues ticked for it so far, in the order ticked
let judgingFor = null; // the slot awaiting the sage's verdict
let judgeSeq = 0; // bumped to orphan any in-flight verdict (cancel, close, dismiss)
let editingEpic = false;
let editingName = false; // the Tome's name is being rewritten
let pendingImport = null; // { name, text } awaiting the player's confirmation
let copyVow = false; // the Scribe's copy to carry the vow too (left out unless ticked)
// a deed left undone, being settled: its reason ticked, and whether it is being
// made smaller (and the smaller words typed so far) — keyed by `from|text`
const settling = new Map();

const QUEST_TITLES = { daily: 'Daily Quests', weekly: 'Weekly Bounty', monthly: 'Monthly Campaign' };
const QUEST_DONE_LINES = {
  daily: 'The day is won. The fire grows.',
  weekly: 'A bounty well earned.',
  monthly: 'A campaign concluded in glory.',
};
const POST_FNS = { daily: postDaily, weekly: postWeekly, monthly: postMonthly };

const slotKind = (slot) => slot.split(':')[0];
const slotIndex = (slot) => Number(slot.split(':')[1]); // a daily deed's place in today's list
const slotQuest = (slot) => (slotKind(slot) === 'daily' ? dailyDeeds()[slotIndex(slot)] : getState().quests[slot]);

function completeSlot(slot, virtues) {
  if (slotKind(slot) === 'daily') return completeDaily(virtues, slotIndex(slot));
  return (slot === 'weekly' ? completeWeekly : completeMonthly)(virtues);
}

// 'Athleticism', 'Athleticism and Influence', 'Athleticism, Wisdom and Influence'
function virtueNames(keys) {
  const names = keys.map((k) => STAT_NAMES[k]);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// The road to the crown: the Coronation is earned at King, not scheduled
function crownText() {
  const s = getState();
  if (s.coronationAt) {
    const d = new Date(s.coronationAt);
    return `The realm has its King — crowned ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}.`;
  }
  const need = CONFIG.ranks.find((r) => r.title === 'King').totalLevels;
  return `The crown is not given — it is earned. ${totalLevels()} of ${need} virtue levels won.`;
}

// ---------- Quest Board ----------

// A posted quest not yet done, in whichever state it stands: before the sage,
// its virtues being chosen, or waiting to be marked. `strike` lets one of
// today's deeds, the week's bounty or the month's campaign, posted in error,
// be taken down.
function waitingBody(slot, q, strike = false) {
  const text = `<div class="quest-text">“${esc(q.text)}”</div>`;
  if (judgingFor === slot) {
    return `${text}
      <p class="muted">The sage is reading your deed…</p>
      <div class="row right"><button data-sage-cancel>Choose yourself</button></div>`;
  }
  if (pickFor === slot) {
    const picks = Object.entries(STAT_NAMES)
      .map(([k, name]) => {
        const on = picked.includes(k);
        return `<button data-pick="${k}" class="${on ? 'chosen' : ''}" aria-pressed="${on}">${name}</button>`;
      })
      .join('');
    // how the XP would fall, as it is chosen
    const share = picked.length
      ? shareXp(CONFIG.rewards[slotKind(slot)].xp, picked).map((g) => `${STAT_NAMES[g.stat]} +${g.xp}`).join(' · ')
      : 'Choose at least one.';
    return `${text}
      <p class="muted">Which virtue did this deed train? Choose one — or every one it really trained, and the XP is shared among them.</p>
      <div class="stat-pick">${picks}</div>
      <div class="row">
        <span class="grow muted" data-pick-share>${share}</span>
        <button class="primary" data-pick-done ${picked.length ? '' : 'disabled'}>Claim</button>
      </div>`;
  }
  // today's deeds may carry a when-and-where
  const daily = slot.startsWith('daily:');
  if (daily && planFor === slot) {
    const draft = planDraft ?? q.plan ?? '';
    return `${text}
      <p class="muted">${planNote || 'When and where will you do it? Tap one of each, or type it in — a set time and place make a deed far more likely to get done.'}</p>
      ${planChipRows(draft)}
      <div class="row">
        <input type="text" class="grow" data-plan-input maxlength="${PLAN_MAX}" value="${esc(draft)}"
          placeholder="e.g. after class, at the library" />
        <button class="primary" data-plan-save>Set</button>
      </div>
      <div class="row right"><button class="tr-quiet" data-plan-cancel>Not now</button></div>`;
  }
  const plan =
    daily && q.plan
      ? `<p class="deed-plan" data-plan-shown>${placeIcon(splitPlan(q.plan).where)}<span class="plan-mark">When &amp; where:</span> ${esc(q.plan)}
          <button class="tr-quiet" data-plan-open>Change</button>
          <a class="tr-quiet tr-link" data-plan-calendar href="${esc(calendarUrl(q.text, q.plan))}" target="_blank" rel="noopener noreferrer"
            title="Opens Google Calendar with this deed filled in — nothing is saved until you press Save there">Add to my calendar</a></p>`
      : '';
  return `${text}
    ${plan}
    <div class="row right">
      ${strike ? `<button class="tr-quiet" data-strike title="Take this ${daily ? 'deed' : slot === 'weekly' ? 'bounty' : 'campaign'} down">Take down</button>` : ''}
      ${daily && !q.plan ? '<button class="tr-quiet" data-plan-open title="Say when and where you will do it">When &amp; where?</button>' : ''}
      <button class="primary" data-complete>Mark Complete</button>
    </div>`;
}

// The when & where box's quick chips: his own times and places first (learned
// from the plans he has set), then a few to begin with. Tapping one puts it in
// as that half of the plan; tapping it again takes it out.
function planChipRows(draft) {
  const now = splitPlan(draft);
  const chips = planChips();
  const row = (kind, words, icon) =>
    `<div class="plan-chips" data-plan-chips="${kind}">
      <span class="plan-chips-label">${kind === 'when' ? 'When' : 'Where'}</span>
      ${words
        .map((w) => {
          const on = sameWords(now[kind], w);
          return `<button class="plan-chip${on ? ' chosen' : ''}" aria-pressed="${on}" data-plan-chip="${kind}" data-words="${esc(w)}">${icon ? placeIcon(w) : ''}${esc(chipLabel(w))}</button>`;
        })
        .join('')}
    </div>`;
  return row('when', chips.when, false) + row('where', chips.where, true);
}

// the weekly bounty and the monthly campaign: one quest each
function questSlot({ kind, q, sub, placeholder }) {
  if (!q.text) {
    return `
      <div class="quest-block" data-kind="${kind}">
        <h2>${QUEST_TITLES[kind]} <span class="sub">${sub}</span></h2>
        <p class="muted">${placeholder}</p>
        <div class="row">
          <input type="text" class="grow" data-input maxlength="120"
            placeholder="Write it in your own words..." />
          <button class="primary" data-post>Post</button>
        </div>
      </div>`;
  }
  if (!q.completed) {
    return `
      <div class="quest-block" data-kind="${kind}" data-slot="${kind}">
        <h2>${QUEST_TITLES[kind]} <span class="sub">${sub}</span></h2>
        ${waitingBody(kind, q, true)}
      </div>`;
  }
  return `
    <div class="quest-block" data-kind="${kind}">
      <div class="stamp">Done</div>
      <h2>${QUEST_TITLES[kind]}</h2>
      <div class="quest-text">“${esc(q.text)}”</div>
      <p class="muted">${QUEST_DONE_LINES[kind]}</p>
    </div>`;
}

// Today's deeds: as many as the board will take in a day, each done and paid
// on its own. The first one done claims the day (the fire, the stamina).
function dailyBlock(sub) {
  const deeds = dailyDeeds();
  const max = CONFIG.quests.dailyMax;
  const rows = deeds
    .map((q, i) =>
      q.completed
        ? `<div class="deed-slot done">
            <div class="quest-text">“${esc(q.text)}”</div>
            <span class="deed-done">Done${q.virtues?.length ? ` · ${q.virtues.map((k) => STAT_NAMES[k]).join(' · ')}` : ''}</span>
          </div>`
        : `<div class="deed-slot" data-slot="daily:${i}">${waitingBody(`daily:${i}`, q, true)}</div>`
    )
    .join('');
  const post =
    deeds.length >= max
      ? `<p class="muted">The board holds ${max} deeds a day, and no more. Tomorrow it starts empty again.</p>`
      : `${deeds.length ? '' : '<p class="muted">What real deeds will you do today? Lift, learn, build, reach out...</p>'}
        <div class="row">
          <input type="text" class="grow" data-input maxlength="120"
            placeholder="${deeds.length ? `Another deed for today (${deeds.length} of ${max} posted)...` : 'Write it in your own words...'}" />
          <button class="primary" data-post>Post</button>
        </div>`;
  return `
    <div class="quest-block" data-kind="daily">
      <h2>${QUEST_TITLES.daily} <span class="sub">${sub}</span></h2>
      ${rows}
      ${deeds.some((q) => q.completed) ? `<p class="muted">${QUEST_DONE_LINES.daily}</p>` : ''}
      ${post}
    </div>`;
}

// ---------- left undone ----------

// what each reason, when it is the commonest of late, suggests trying
const REASON_HINTS = {
  big: 'make them smaller from the start — a first step, not the whole climb.',
  forgot: 'tie each to a time and a place: “after class, at the library.”',
  time: 'post fewer, or smaller — two done beat five begun.',
  want: 'ask whether each one is really your own goal, or one you think you should have.',
};

const unfinishedKey = (u) => `${u.from}|${u.text}`;

// Yesterday's deeds that were not done, waiting to be settled one by one:
// carried to today, made smaller, or let go. Nothing is lost whichever is chosen.
function unfinishedBlock() {
  const list = unfinishedDeeds();
  if (!list.length) return '';
  const full = dailyDeeds().length >= CONFIG.quests.dailyMax;
  const rows = list
    .map((u, i) => {
      const st = settling.get(unfinishedKey(u)) ?? {};
      const when = u.from === yesterdayStr() ? '' : `<span class="undone-from">from ${deedDate(u.from)}</span>`;
      const nudge =
        u.days >= 2
          ? `<p class="undone-nudge">Undone ${u.days} days now. That usually means it is too big to start — try making it smaller.</p>`
          : '';
      const reasons = Object.entries(MISS_REASONS)
        .map(([k, name]) => `<button data-reason="${k}" class="${st.reason === k ? 'chosen' : ''}" aria-pressed="${st.reason === k}">${name}</button>`)
        .join('');
      const act = st.shrinking
        ? `<p class="muted">What is the smallest first piece of it? Something you could start in two minutes.</p>
          <div class="row">
            <input type="text" class="grow" data-shrink-input maxlength="120" value="${esc(st.draft ?? '')}"
              placeholder="e.g. just the first step of it..." />
            <button class="primary" data-shrink-post ${full ? 'disabled' : ''}>Post the smaller deed</button>
          </div>
          <div class="row right"><button class="tr-quiet" data-shrink-cancel>Never mind</button></div>`
        : `<div class="row right undone-acts">
            <button class="tr-quiet" data-let>Let it go</button>
            <button data-shrink ${full ? 'disabled' : ''} class="${u.days >= 2 ? 'primary' : ''}">Make it smaller</button>
            <button data-carry ${full ? 'disabled' : ''} class="${u.days >= 2 ? '' : 'primary'}">Carry to today</button>
          </div>`;
      return `<div class="deed-slot undone" data-undone="${i}">
          <div class="quest-text">“${esc(u.text)}” ${when}</div>
          ${u.plan ? `<p class="muted undone-plan">You had planned to do it: ${esc(u.plan)}. Was that the right time and place?</p>` : ''}
          ${nudge}
          <div class="undone-why"><span class="muted">Why didn’t it happen? <span class="opt">(optional)</span></span>
            <div class="stat-pick reason-pick">${reasons}</div></div>
          ${act}
        </div>`;
    })
    .join('');
  // the pattern of late: why deeds go undone, and what that suggests
  const tally = Object.entries(missReasons()).sort((a, b) => b[1] - a[1]);
  const pattern = tally.length
    ? `<p class="muted undone-pattern" data-undone-pattern>Of late, deeds go undone for: ${tally
        .map(([k, n]) => `${MISS_REASONS[k].toLowerCase()} ×${n}`)
        .join(' · ')}. Try this: ${REASON_HINTS[tally[0][0]]}</p>`
    : '';
  return `
    <div class="quest-block undone-block" data-kind="undone">
      <h2>Left Undone <span class="sub">no XP lost, whichever you choose</span></h2>
      <p class="muted">Posted, and not done. A miss is a clue, not a crime — carry each to today, make it smaller, or let it go.</p>
      ${full ? `<p class="muted">Today’s board is full (${CONFIG.quests.dailyMax} deeds). Take one down, or let these go.</p>` : ''}
      ${rows}
      ${pattern}
    </div>`;
}

function bindUnfinished() {
  for (const el of boardBody.querySelectorAll('[data-undone]')) {
    const i = Number(el.dataset.undone);
    const u = unfinishedDeeds()[i];
    if (!u) continue;
    const key = unfinishedKey(u);
    const st = () => settling.get(key) ?? {};
    const set = (patch) => settling.set(key, { ...st(), ...patch });
    for (const btn of el.querySelectorAll('[data-reason]')) {
      btn.addEventListener('click', () => {
        set({ reason: st().reason === btn.dataset.reason ? null : btn.dataset.reason });
        renderBoard();
      });
    }
    const settle = (fate, text) => {
      if (!settleUnfinished(i, fate, { text, reason: st().reason })) {
        toast(fate === 'shrink' ? 'Write it smaller than it was.' : 'Today’s board is full.', 'grim');
        return;
      }
      settling.delete(key);
      sfx.page();
      if (fate !== 'let') {
        // it slipped once: the board asks outright when and where it will be done today
        planFor = `daily:${dailyDeeds().length - 1}`;
        planDraft = null;
        planNote = u.plan
          ? 'The last time and place didn’t hold. When and where today, then?'
          : 'It slipped once. When and where will you do it today?';
      }
      toast(
        fate === 'carry' ? 'Carried to today’s board.' : fate === 'shrink' ? 'A smaller deed is posted. Start there.' : 'Let go. No harm done — choose what matters today.',
        fate === 'let' ? '' : 'gold'
      );
      renderBoard();
    };
    el.querySelector('[data-carry]')?.addEventListener('click', () => settle('carry'));
    el.querySelector('[data-let]')?.addEventListener('click', () => settle('let'));
    el.querySelector('[data-shrink]')?.addEventListener('click', () => {
      set({ shrinking: true, draft: '' });
      renderBoard();
      el.ownerDocument.querySelector(`[data-undone="${i}"] [data-shrink-input]`)?.focus();
    });
    el.querySelector('[data-shrink-cancel]')?.addEventListener('click', () => {
      set({ shrinking: false });
      renderBoard();
    });
    const input = el.querySelector('[data-shrink-input]');
    if (input) {
      input.addEventListener('input', () => set({ draft: input.value }));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') settle('shrink', input.value);
        e.stopPropagation(); // typing must not move the player
      });
      el.querySelector('[data-shrink-post]').addEventListener('click', () => settle('shrink', input.value));
    }
  }
}

function renderBoard() {
  const s = getState();
  const epic = s.quests.epic;
  const r = CONFIG.rewards;

  const epicBody =
    !epic.text || editingEpic
      ? `<div class="row">
          <input type="text" class="grow" data-epic-input maxlength="160"
            value="${esc(epic.text)}" placeholder="The one great deed of this year..." />
          <button class="primary" data-epic-save>Inscribe</button>
        </div>`
      : `<div class="quest-text">“${esc(epic.text)}”</div>
        <div class="row">
          <div class="xpbar grow" title="${epic.progressPct}%"><div style="width:${epic.progressPct}%"></div></div>
          <span>${epic.progressPct}%</span>
        </div>
        <div class="row">
          <input type="number" data-epic-pct min="0" max="100" value="${epic.progressPct}" style="width:90px" />
          <button data-epic-update>Update Progress</button>
          <span class="grow"></span>
          <button data-epic-edit>Rewrite</button>
        </div>`;

  boardBody.innerHTML = `
    ${unfinishedBlock()}
    ${dailyBlock(`+${r.daily.xp} XP · +${r.daily.coins} coins each · the first refills stamina`)}
    ${questSlot({
      kind: 'weekly',
      q: s.quests.weekly,
      sub: `+${r.weekly.xp} XP · +${r.weekly.coins} coins · resets Monday`,
      placeholder: 'One bigger task for this week.',
    })}
    ${questSlot({
      kind: 'monthly',
      q: s.quests.monthly,
      sub: `+${r.monthly.xp} XP · +${r.monthly.coins} coins · resets the 1st`,
      placeholder: 'One big campaign for this month.',
    })}
    <div class="quest-block">
      <h2>The Epic Quest <span class="sub">the year&#8217;s great work</span></h2>
      ${epicBody}
      <p class="countdown" style="margin-top:10px">${crownText()}</p>
    </div>`;

  bindBoard();
}

function rewardToast(res) {
  const xp = res.gains.map((g) => `+${g.xp} ${STAT_NAMES[g.stat]} XP`).join(' · ');
  toast(`${xp} · +${res.coins} coins`, 'gold');
  sfx.questDone();
  for (const g of res.gains) {
    for (const lvl of g.levelUps) {
      toast(`${STAT_NAMES[g.stat]} rises to level ${lvl}!`, 'gold');
      sfx.levelUp();
    }
  }
}

// the manual picker, begun afresh for a slot
function openPicker(slot) {
  pickFor = slot;
  picked = [];
}

function bindBoard() {
  bindUnfinished();
  // posting: one box per kind (the daily's adds another deed to today's list)
  for (const block of boardBody.querySelectorAll('.quest-block[data-kind]')) {
    const kind = block.dataset.kind;
    const input = block.querySelector('[data-input]');
    const postBtn = block.querySelector('[data-post]');
    if (!postBtn) continue;
    const post = () => {
      if (!input.value.trim()) return;
      POST_FNS[kind](input.value);
      renderBoard();
    };
    postBtn.addEventListener('click', post);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') post();
      e.stopPropagation(); // typing must not move the player
    });
  }

  // a posted quest's own buttons
  for (const el of boardBody.querySelectorAll('[data-slot]')) {
    const slot = el.dataset.slot;
    el.querySelector('[data-complete]')?.addEventListener('click', () => {
      if (!sageEnabled()) {
        openPicker(slot);
        renderBoard();
        return;
      }
      // the sage's verdict is final; the picker is every failure's fallback
      judgingFor = slot;
      pickFor = null;
      const seq = ++judgeSeq;
      renderBoard();
      judgeDeed(slotQuest(slot).text).then(({ virtues, keyTrouble }) => {
        if (seq !== judgeSeq || judgingFor !== slot) return; // cancelled, closed, or superseded
        judgingFor = null;
        if (virtues) {
          const res = completeSlot(slot, virtues);
          if (res) {
            toast(`The sage judges this deed ${virtueNames(virtues)}.`, '');
            rewardToast(res);
          }
        } else {
          toast(
            keyTrouble
              ? 'The sage rejected your key — check it in the Tome.'
              : 'The sage is silent. Choose yourself.',
            'grim'
          );
          openPicker(slot);
        }
        renderBoard();
      });
    });
    el.querySelector('[data-sage-cancel]')?.addEventListener('click', () => {
      judgeSeq += 1; // orphan the in-flight verdict
      judgingFor = null;
      openPicker(slot);
      renderBoard();
    });
    for (const btn of el.querySelectorAll('[data-pick]')) {
      btn.addEventListener('click', () => {
        const stat = btn.dataset.pick;
        picked = picked.includes(stat) ? picked.filter((k) => k !== stat) : [...picked, stat];
        renderBoard();
      });
    }
    el.querySelector('[data-pick-done]')?.addEventListener('click', () => {
      if (!picked.length) return;
      const res = completeSlot(slot, picked);
      pickFor = null;
      picked = [];
      if (res) rewardToast(res);
      renderBoard();
    });
    el.querySelector('[data-plan-open]')?.addEventListener('click', () => {
      planFor = slot;
      planNote = '';
      planDraft = null;
      renderBoard();
      boardBody.querySelector(`[data-slot="${slot}"] [data-plan-input]`)?.focus();
    });
    const planInput = el.querySelector('[data-plan-input]');
    if (planInput) {
      const setPlan = () => {
        planDaily(slotIndex(slot), planInput.value);
        const set = planInput.value.trim();
        planFor = null;
        planNote = '';
        planDraft = null;
        if (set) toast('Set. When the hour comes, go.', 'gold');
        renderBoard();
      };
      planInput.addEventListener('input', () => {
        planDraft = planInput.value;
      });
      planInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') setPlan();
        e.stopPropagation(); // typing must not move the player
      });
      el.querySelector('[data-plan-save]').addEventListener('click', setPlan);
      el.querySelector('[data-plan-cancel]').addEventListener('click', () => {
        planFor = null;
        planNote = '';
        planDraft = null;
        renderBoard();
      });
      // a chip fills its half of the plan (or, tapped again, empties it)
      for (const chip of el.querySelectorAll('[data-plan-chip]')) {
        chip.addEventListener('click', () => {
          const kind = chip.dataset.planChip;
          const parts = splitPlan(planInput.value);
          parts[kind] = sameWords(parts[kind], chip.dataset.words) ? '' : chip.dataset.words;
          planDraft = composePlan(parts);
          renderBoard();
        });
      }
    }
    el.querySelector('[data-strike]')?.addEventListener('click', () => {
      // the deeds below it move up a place: nothing may be left pointing at the old one
      judgeSeq += 1;
      judgingFor = pickFor = planFor = planDraft = null;
      if (slot === 'weekly') removeWeekly();
      else if (slot === 'monthly') removeMonthly();
      else removeDaily(slotIndex(slot));
      renderBoard();
    });
  }

  const epicInput = boardBody.querySelector('[data-epic-input]');
  if (epicInput) {
    epicInput.addEventListener('keydown', (e) => e.stopPropagation());
    boardBody.querySelector('[data-epic-save]').addEventListener('click', () => {
      if (!epicInput.value.trim()) return;
      setEpicText(epicInput.value);
      editingEpic = false;
      toast('The Epic Quest is inscribed.', 'gold');
      renderBoard();
    });
  }
  boardBody.querySelector('[data-epic-edit]')?.addEventListener('click', () => {
    editingEpic = true;
    renderBoard();
  });
  boardBody.querySelector('[data-epic-update]')?.addEventListener('click', () => {
    const v = Number(boardBody.querySelector('[data-epic-pct]').value);
    setEpicProgress(v);
    toast(`The great work stands at ${getState().quests.epic.progressPct}%.`, 'gold');
    renderBoard();
  });
  boardBody.querySelector('[data-epic-pct]')?.addEventListener('keydown', (e) => e.stopPropagation());
}

// ---------- Character Sheet (the Tome) ----------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function deedDate(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ’${String(y).slice(2)}`;
}

function deedRows(history) {
  if (!history.length) return `<p class="muted">No deeds written yet. The board is waiting.</p>`;
  return [...history]
    .reverse()
    .map((h) => {
      const tag =
        h.type === 'epic'
          ? `the great work · ${h.progressPct}%`
          : `${deedVirtues(h).map((k) => STAT_NAMES[k]).join(' + ') || '—'} · ${h.type}`;
      return `<div class="deed">
        <span class="deed-date">${deedDate(h.date)}</span>
        <span class="deed-text">“${esc(h.questText)}”</span>
        <span class="deed-tag">${tag}</span>
      </div>`;
    })
    .join('');
}

function journalEntries(chronicle) {
  return [...chronicle]
    .reverse()
    .map(
      (e) => `<div class="journal-entry">
        <div class="journal-week">Week of ${deedDate(e.week)}</div>
        <p class="journal-prose">${esc(e.text)}</p>
      </div>`
    )
    .join('');
}

// The Pattern: where his days actually go, read from the last 30 days of the
// board — done against left undone, whether a when & where helps, what his deeds
// trained, and why the rest slipped. Only shows; nothing here is paid or taken.
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
function patternSection() {
  const p = dailyPattern(30);
  const posted = p.done + p.undone;
  if (!posted) {
    return `<p class="muted" data-pattern>No deeds yet to read a pattern from. Post them at the board — in a few days this will show you where your days go and where they slip.</p>`;
  }
  const rows = [
    `<div class="kv" data-pattern-done><span>Daily deeds done</span><span class="v">${p.done} of ${posted} · ${pct(p.done, posted)}%</span></div>
     <div class="xpbar" title="${pct(p.done, posted)}%"><div style="width:${pct(p.done, posted)}%"></div></div>`,
  ];
  // does a when & where help him? shown once any deed has had one
  const pl = p.planned, un = p.unplanned;
  const plN = pl.done + pl.undone, unN = un.done + un.undone;
  if (plN) {
    let verdict = '';
    if (plN >= 3 && unN >= 3) {
      const gap = pct(pl.done, plN) - pct(un.done, unN);
      if (gap >= 10) verdict = 'Your times and places are working — give every deed one.';
      else if (gap <= -10) verdict = 'Your times and places aren’t holding — choose ones you can really keep.';
    }
    rows.push(`<div data-pattern-plans>
      <div class="kv"><span>With a when &amp; where</span><span class="v">${pl.done} of ${plN} done · ${pct(pl.done, plN)}%</span></div>
      <div class="kv"><span>Without one</span><span class="v">${un.done} of ${unN} done · ${pct(un.done, unN)}%</span></div>
      ${verdict ? `<p class="muted">${verdict}</p>` : ''}
    </div>`);
  }
  // what the deeds done trained, and which virtue none did
  const trained = Object.entries(p.trained).sort((a, b) => b[1] - a[1]);
  if (trained.length) {
    const untouched = Object.keys(STAT_NAMES).filter((k) => !p.trained[k]).map((k) => STAT_NAMES[k]);
    rows.push(`<div class="kv" data-pattern-trained><span>Deeds done trained</span><span class="v">${trained.map(([k, n]) => `${STAT_NAMES[k]} ${n}`).join(' · ')}</span></div>
      ${untouched.length ? `<p class="muted">Untouched these 30 days: ${untouched.join(', ')}.</p>` : ''}`);
  }
  // why the rest went undone, and the one thing to try
  const why = Object.entries(p.reasons).sort((a, b) => b[1] - a[1]);
  if (why.length) {
    rows.push(`<div data-pattern-why>
      <div class="kv"><span>Why deeds went undone</span><span class="v">${why.map(([k, n]) => `${MISS_REASONS[k].toLowerCase()} ×${n}`).join(' · ')}</span></div>
      <p class="muted">Try this: ${REASON_HINTS[why[0][0]]}</p>
    </div>`);
  } else if (p.undone) {
    rows.push(`<p class="muted" data-pattern-why>When a deed goes undone, say why at the board — this will show you what stops you most often.</p>`);
  }
  return `<div data-pattern>${rows.join('')}</div>`;
}

function renderTome() {
  const s = getState();

  const ladder = CONFIG.ranks
    .map(
      (r) => `<span class="rank-chip${r.title === s.rank ? ' current' : ''}">${r.title}</span>`
    )
    .join('');

  const statRows = Object.entries(STAT_NAMES)
    .map(([k, name]) => {
      const st = s.stats[k];
      const next = xpToNext(k);
      return `
        <div class="stat-row">
          <span>${name}</span><span class="lvl">Lv ${st.level}</span>
          <div class="xpbar" title="${st.xp} / ${next} XP"><div style="width:${(st.xp / next) * 100}%"></div></div>
        </div>`;
    })
    .join('');

  // his name, once a neighbour has asked it of him — his to rewrite here
  const name = heroName();
  const nameRow = !name
    ? ''
    : editingName
      ? `<div class="row hero-name">
           <input type="text" class="grow" data-name-input maxlength="${CONFIG.hero.nameMax}" value="${esc(name)}" autocomplete="off" spellcheck="false" />
           <button class="primary" data-name-save>Keep it</button>
           <button class="tr-quiet" data-name-cancel>Leave it</button>
         </div>`
      : `<div class="hero-name"><span data-hero-name>${esc(name)}</span><button class="tr-quiet" data-name-edit title="Change your name">Rename</button></div>`;
  // the folk who know him by it
  const friends = folkMet('flaxwife') ? `<div class="kv"><span>Friends</span><span class="v">${esc(CONFIG.folk.flaxwife.name)}, of the flax garth</span></div>` : '';

  tomeBody.innerHTML = `
    <div class="sheet-section">
      ${nameRow}
      <div class="rank-ladder">${ladder}</div>
    </div>
    <div class="sheet-section">
      <p class="countdown"><span class="big">${crownText()}</span></p>
    </div>
    <div class="sheet-section">
      <h2>Virtues</h2>
      ${statRows}
    </div>
    <div class="sheet-section">
      <h2>The Pattern <span class="sub">the last 30 days</span></h2>
      ${patternSection()}
    </div>
    <div class="sheet-section">
      <h2>Wealth</h2>
      <div class="kv"><span>Coins (quest rewards)</span><span class="v">${s.coins}</span></div>
      <p class="muted">Your real-life savings are kept at the Exchequer&#8217;s table.</p>
    </div>
    <div class="sheet-section">
      <h2>The Chronicle</h2>
      <div class="kv"><span>Streak</span><span class="v">${s.streak.current} days (best ${s.streak.best})</span></div>
      <div class="kv"><span>Days played</span><span class="v">${s.daysPlayed}</span></div>
      <div class="kv"><span>Deeds recorded</span><span class="v">${s.history.length}</span></div>
      ${friends}
      <div class="deed-list">${deedRows(s.history)}</div>
    </div>
    <div class="sheet-section">
      <h2>The Weekly Chronicle</h2>
      ${
        s.chronicle.length
          ? `<div class="deed-list journal">${journalEntries(s.chronicle)}</div>`
          : `<p class="muted">${
              sageEnabled()
                ? 'The chronicler has not written anything yet. He writes about each week once it has ended.'
                : 'Set up the sage (below) and the chronicler will write about your weeks in his own hand.'
            }</p>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Scribe <span class="sub">back up your save</span></h2>
      <p class="muted">Your save lives only in this browser. Keep a backup copy in case something goes wrong.</p>
      ${
        getVow() && !pendingImport
          ? `<label class="scribe-vow"><input type="checkbox" data-export-vow ${copyVow ? 'checked' : ''} /> Put your vow in the copy too</label>
            <p class="muted">Left out unless ticked. Restoring a copy without it leaves your vow as it is.</p>`
          : ''
      }
      ${
        pendingImport
          ? `<p>Replace your current save with “${esc(pendingImport.name)}”? All your current progress will be replaced by the copy.</p>
            <div class="row">
              <button class="primary" data-import-confirm>Restore the copy</button>
              <button data-import-cancel>Keep mine</button>
            </div>`
          : `<div class="row">
              <button data-export>Download a copy</button>
              <button data-import-pick>Restore from a copy</button>
              <input type="file" accept=".json,application/json" data-import-file class="hidden" />
            </div>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Reins <span class="sub">camera speed</span></h2>
      <p class="muted">How quickly the camera turns with your mouse, touchpad and arrow keys. Kept in this browser, outside your save.</p>
      <div class="stat-pick">
        ${CONFIG.mouse.feels
          .map(
            (f) =>
              `<button data-feel="${f.id}"${f.id === mouseFeelId() ? ' class="chosen"' : ''}>${f.name}</button>`
          )
          .join('')}
      </div>
    </div>
    <div class="sheet-section">
      <h2>The Sage</h2>
      ${
        sageEnabled()
          ? `<p class="muted">The sage is working for you — he names the virtue of each completed
              deed himself. Whenever he can’t, you choose by hand as before.</p>
            <div class="row right"><button data-sage-clear>Dismiss the sage</button></div>`
          : `<p class="muted">Give the sage an API key (console.anthropic.com) and he will name the
              virtue of each completed deed. The key stays in this browser, outside your save.</p>
            <div class="row">
              <input type="password" class="grow" data-sage-key placeholder="sk-ant-..." />
              <button data-sage-set>Use this key</button>
            </div>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Proving Ground</h2>
      ${
        PROVING
          ? `<p class="muted">You are in the test world. Nothing done here touches your real
              save. Press / for its commands.</p>
            <div class="row right"><button data-world="true">Return to the real game</button></div>`
          : `<p class="muted">A second world for trying things out: its own save, commands to set
              anything, and days that pass when you tell them to. Nothing done there touches this save.</p>
            <div class="row right"><button data-world="test">Enter the test world</button></div>`
      }
    </div>`;

  tomeBody.querySelector('[data-name-edit]')?.addEventListener('click', () => {
    editingName = true;
    renderTome();
  });
  const nameInput = tomeBody.querySelector('[data-name-input]');
  if (nameInput) {
    const keep = () => {
      if (!setHeroName(nameInput.value)) {
        nameInput.focus(); // no name at all: the old one stands until one is written
        return;
      }
      editingName = false;
      sfx.page();
      renderTome();
    };
    const leaveIt = () => {
      editingName = false;
      renderTome();
    };
    nameInput.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') keep();
      else if (e.key === 'Escape') leaveIt(); // the first Esc puts the quill down; the next shuts the Tome
    });
    tomeBody.querySelector('[data-name-save]').addEventListener('click', keep);
    tomeBody.querySelector('[data-name-cancel]').addEventListener('click', leaveIt);
    nameInput.focus();
    nameInput.select();
  }
  tomeBody.querySelector('[data-export]')?.addEventListener('click', () => {
    const blob = new Blob([exportSave({ vow: copyVow })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `crownbound-save-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Your save was copied to a file.', 'gold');
  });

  tomeBody.querySelector('[data-export-vow]')?.addEventListener('change', (e) => {
    copyVow = e.target.checked;
  });

  const fileInput = tomeBody.querySelector('[data-import-file]');
  tomeBody.querySelector('[data-import-pick]')?.addEventListener('click', () => fileInput.click());
  fileInput?.addEventListener('change', async () => {
    const f = fileInput.files[0];
    if (!f) return;
    const text = await f.text();
    if (!isSaveText(text)) {
      toast('That file isn’t a save from this game.', 'grim');
      fileInput.value = '';
      return;
    }
    pendingImport = { name: f.name, text };
    renderTome();
  });
  tomeBody.querySelector('[data-import-confirm]')?.addEventListener('click', () => {
    if (importSave(pendingImport.text)) {
      toast('Your save is restored. The game is reloading.', 'gold');
      setTimeout(() => location.reload(), 900);
    } else {
      toast('That file isn’t a save from this game.', 'grim');
      pendingImport = null;
      renderTome();
    }
  });
  tomeBody.querySelector('[data-import-cancel]')?.addEventListener('click', () => {
    pendingImport = null;
    renderTome();
  });

  for (const btn of tomeBody.querySelectorAll('[data-feel]')) {
    btn.addEventListener('click', () => {
      if (btn.dataset.feel === mouseFeelId()) return;
      setMouseFeel(btn.dataset.feel);
      toast(`Camera speed set to ${btn.textContent.toLowerCase()}.`, '');
      renderTome();
    });
  }

  tomeBody.querySelector('[data-sage-set]')?.addEventListener('click', () => {
    const k = tomeBody.querySelector('[data-sage-key]').value.trim();
    if (!k) return;
    setSageKey(k);
    toast('The sage is now working for you.', 'gold');
    renderTome();
  });
  tomeBody.querySelector('[data-sage-clear]')?.addEventListener('click', () => {
    setSageKey(null);
    toast('The sage leaves the village.', '');
    renderTome();
  });

  // the other world is this same page with ?test=1 on its address (or off it)
  tomeBody.querySelector('[data-world]').addEventListener('click', (e) => {
    location.href = worldUrl(e.target.dataset.world === 'test');
  });

  for (const inp of tomeBody.querySelectorAll('input')) {
    inp.addEventListener('keydown', (e) => e.stopPropagation());
  }
}

// ---------- The Sleep Ledger ----------

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function nightDate(iso) {
  const d = new Date(iso);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function nightTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

const NIGHT_TAGS = {
  dawn: ['well rested', 'tag-gold'],
  late: ['up too late', 'tag-grim'],
  unwitnessed: ['morning not logged', ''],
};

function renderLedger() {
  const log = getState().sleep.log;
  const week = log.slice(-7).reverse(); // newest morning first
  const wellRested = week.filter((n) => n.verdict === 'dawn').length;

  const rows = week
    .map((n) => {
      const [tagText, tagClass] = NIGHT_TAGS[n.verdict] ?? ['—', ''];
      let times = `in bed ${nightTime(n.bed)}`;
      if (n.wake) {
        const mins = Math.max(0, Math.round((new Date(n.wake) - new Date(n.bed)) / 60000));
        times += ` · up ${nightTime(n.wake)} · ${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`;
      } else {
        times += ' · no morning logged';
      }
      return `<div class="deed">
        <span class="deed-date">${nightDate(n.wake ?? n.bed)}</span>
        <span class="deed-text">${times}</span>
        <span class="deed-tag ${tagClass}">${tagText}</span>
      </div>`;
    })
    .join('');

  ledgerBody.innerHTML = `
    <div class="sheet-section">
      <p class="muted">Sleep in your cot to log the night; come back in the morning to log the morning.
      Seven hours in bed and back by ${CONFIG.sleep.wakeByHour} o&#8217;clock earns the Well-Rested bonus.</p>
      ${
        week.length
          ? `<div class="kv"><span>This week</span>
              <span class="v">${wellRested} of ${week.length} night${week.length === 1 ? '' : 's'} well-rested</span></div>
            <div class="deed-list">${rows}</div>`
          : `<p class="muted" style="text-align:center; margin-top:14px">No nights recorded yet.
              Sleep in your cot, and the morning will be counted.</p>`
      }
    </div>`;
}

// ---------- the wares' pictures and their "read more" (shop + chest) ----------

// The wares whose "read more" is unfolded, by id. Kept while the panel is
// open, so a purchase or a weapon swap re-renders without folding them;
// emptied on close, so every visit opens tidy.
const openWares = new Set();

// a ware's picture — a button that unfolds its "read more", where it has one
function warePic(item) {
  const pic = warePicture(item.id, item.name);
  if (!hasWareLore(item.id)) return `<span class="ware-pic">${pic}</span>`;
  const open = openWares.has(item.id);
  return `<button class="ware-pic" data-more="${item.id}" aria-expanded="${open}"
    title="Read more about ${item.name}">${pic}</button>`;
}

// the words that unfold (or fold) a ware's "read more", after its flavor line
function wareMoreLink(item) {
  if (!hasWareLore(item.id)) return '';
  const open = openWares.has(item.id);
  return `<button class="ware-more-link" data-more="${item.id}" aria-expanded="${open}">${
    open ? 'Read less &#9652;' : 'Read more &#9662;'
  }</button>`;
}

// the unfolded "read more" itself, when open — it takes a whole line of the row
const wareMore = (item, inChest = false) => (openWares.has(item.id) ? wareLore(item, inChest) : '');

function bindWareToggles(body, rerender) {
  for (const btn of body.querySelectorAll('[data-more]')) {
    btn.addEventListener('click', () => {
      const id = btn.dataset.more;
      if (openWares.has(id)) openWares.delete(id);
      else openWares.add(id);
      sfx.page();
      rerender();
    });
  }
}

// ---------- The Chapwoman's Cart (open by day: CONFIG.shop.opens–closes) ----------

const SHOP_SECTIONS = [
  ['hand', 'Wares for the Hand'],
  ['home', 'Wares for the Home'],
  ['comforts', 'Small Comforts'],
];

function renderShop() {
  const s = getState();
  const rankIdx = (title) => CONFIG.ranks.findIndex((r) => r.title === title);

  const sections = SHOP_SECTIONS.map(([cat, title]) => {
    const rows = CONFIG.shop.items
      .filter((i) => i.category === cat)
      .map((item) => {
        const owned = item.once && s.shop.owned.includes(item.id);
        const locked = item.minRank && rankIdx(s.rank) < rankIdx(item.minRank);
        const larderFull = item.id === 'loaf' && s.chest.loaves >= CONFIG.chest.larderCap;
        let action;
        if (owned) action = `<span class="deed-tag tag-gold">owned</span>`;
        else if (locked) action = `<span class="deed-tag tag-grim">for a ${item.minRank}</span>`;
        else
          action = `<button data-buy="${item.id}" ${s.coins < item.price || larderFull ? 'disabled' : ''}
            title="${larderFull ? 'The larder in your chest is full.' : ''}">${item.price}c</button>`;
        return `<div class="deed ware${locked ? ' locked' : ''}">
          ${warePic(item)}
          <span class="deed-text"><b>${item.name}</b> — <span class="muted">${item.flavor}</span>
            ${wareMoreLink(item)}</span>
          ${action}
          ${wareMore(item)}
        </div>`;
      })
      .join('');
    return `<div class="sheet-section"><h2>${title}</h2>${rows}</div>`;
  }).join('');

  shopBody.innerHTML = `
    <div class="sheet-section">
      <div class="kv"><span>Your purse</span><span class="v">${s.coins} coins</span></div>
      <p class="muted">The peddler sells comfort and swagger. Virtue is not for sale, at any price.
        Click an item&#8217;s picture to read more about it.</p>
    </div>
    ${sections}`;

  bindWareToggles(shopBody, renderShop);

  for (const btn of shopBody.querySelectorAll('[data-buy]')) {
    btn.addEventListener('click', () => {
      const res = buyItem(btn.dataset.buy);
      if (res.ok) {
        const where = res.item.id === 'loaf' ? ' It’s waiting in your chest at home.' : '';
        toast(`${res.item.name} — bought and paid for.${where}`, 'gold');
        sfx.questDone();
        shopActions.onPurchase(res.item);
      } else if (res.why === 'coins') {
        toast('You don’t have enough coins for that.', 'grim');
      }
      renderShop();
    });
  }
}

// ---------- The Weapon Rack (by the door) ----------
// Every weapon not in hand hangs here, the stick among them; the hand holds
// one, or none while all of them are on their pegs.

function renderRack() {
  const inHand = wieldedWeapon();
  const hung = weaponHungUp(); // every weapon on the pegs, hands empty
  const damageOf = (w) => w.damage ?? CONFIG.player.attackDamage;

  const weapons = ownedWeapons()
    .map((w) => {
      const held = w.id === inHand.id && !hung;
      const action = held
        ? `<span class="deed-tag tag-gold">in hand</span> <button data-hang>Hang up</button>`
        : `<button data-wield="${w.id}">Take up</button>`;
      return `<div class="deed ware">
        ${warePic(w)}
        <span class="deed-text"><b>${w.name}</b> — <span class="muted">${w.flavor}</span>
          <span class="muted">(${damageOf(w)} damage)</span> ${wareMoreLink(w)}</span>
        ${action}
        ${wareMore(w, true)}
      </div>`;
    })
    .join('');

  rackBody.innerHTML = `
    <div class="sheet-section">
      <div class="kv"><span>In your hand</span><span class="v">${hung ? 'nothing' : inHand.name}</span></div>
      <p class="muted">You carry one weapon; the rest hang here on their pegs. Hang up the one
        in your hand to walk around empty-handed &#8212; but you can&#8217;t swing with empty hands.</p>
    </div>
    <div class="sheet-section">
      <h2>Weapons</h2>
      ${weapons}
    </div>`;

  for (const btn of rackBody.querySelectorAll('[data-wield]')) {
    btn.addEventListener('click', () => {
      if (wieldWeapon(btn.dataset.wield)) {
        toast(`You take down ${wieldedWeapon().name}.`, '');
        shopActions.onWield();
      }
      renderRack();
    });
  }
  rackBody.querySelector('[data-hang]')?.addEventListener('click', () => {
    hangUpWeapon(true);
    toast(`You hang ${inHand.name} on its pegs.`, '');
    shopActions.onWield();
    renderRack();
  });
  bindWareToggles(rackBody, renderRack);
}

// ---------- The Chest (beside the cot) ----------

function renderChest() {
  const s = getState();
  const loaves = s.chest.loaves;
  const hale = !shopActions.isWounded();
  const loaf = CONFIG.shop.items.find((i) => i.id === 'loaf');
  chestBody.innerHTML = `
    <div class="sheet-section">
      <p class="muted">Your weapons hang on the rack by the door.</p>
    </div>
    <div class="sheet-section">
      <h2>The Larder</h2>
      <div class="deed ware${loaves ? '' : ' locked'}">
        ${warePic(loaf)}
        <div class="deed-text">
          <div class="kv"><span>Loaves</span><span class="v">${loaves} of ${CONFIG.chest.larderCap}</span></div>
          <span class="muted">${
            loaves
              ? 'A loaf heals every wound at once. Bread keeps; eat it when you’re hurt.'
              : `Empty. The peddler sells loaves at her cart, ${hourWords(CONFIG.shop.opens)} to ${hourWords(CONFIG.shop.closes)}.`
          }</span>
          ${wareMoreLink(loaf)}
        </div>
        ${wareMore(loaf, true)}
      </div>
      <div class="row right">
        <button class="primary" data-eat ${!loaves || hale ? 'disabled' : ''}
          title="${loaves && hale ? 'You aren’t hurt — bread keeps.' : ''}">Eat a loaf</button>
      </div>
    </div>`;

  bindWareToggles(chestBody, renderChest);
  chestBody.querySelector('[data-eat]').addEventListener('click', () => {
    if (shopActions.isWounded() && eatLoaf()) {
      toast('Warm bread. The aches ease.', 'gold');
      shopActions.onEat();
    }
    renderChest();
  });
}

// ---------- open/close ----------

function close() {
  if (!open) return;
  open = null;
  pickFor = null;
  picked = [];
  judgeSeq += 1; // a verdict landing after close is discarded, not applied unseen
  judgingFor = null;
  editingEpic = false;
  editingName = false;
  pendingImport = null;
  copyVow = false;
  settling.clear();
  planFor = null;
  planNote = '';
  planDraft = null;
  openWares.clear();
  resetTreasury();
  resetVow();
  overlay.classList.add('hidden');
  boardPanel.classList.add('hidden');
  tomePanel.classList.add('hidden');
  ledgerPanel.classList.add('hidden');
  treasuryPanel.classList.add('hidden');
  shopPanel.classList.add('hidden');
  guidePanel.classList.add('hidden');
  chestPanel.classList.add('hidden');
  rackPanel.classList.add('hidden');
  mapPanel.classList.add('hidden');
  vowPanel.classList.add('hidden');
  onOpenChange(false);
}

export { close as closePanel };

// which panel is open ('board', 'map', …), or null
export function openPanelId() {
  return open;
}

export function openPanel(id) {
  open = id;
  sfx.page();
  overlay.classList.remove('hidden');
  boardPanel.classList.toggle('hidden', id !== 'board');
  tomePanel.classList.toggle('hidden', id !== 'tome');
  ledgerPanel.classList.toggle('hidden', id !== 'ledger');
  treasuryPanel.classList.toggle('hidden', id !== 'treasury');
  shopPanel.classList.toggle('hidden', id !== 'shop');
  guidePanel.classList.toggle('hidden', id !== 'guide');
  chestPanel.classList.toggle('hidden', id !== 'chest');
  rackPanel.classList.toggle('hidden', id !== 'rack');
  mapPanel.classList.toggle('hidden', id !== 'map');
  vowPanel.classList.toggle('hidden', id !== 'vow');
  if (id === 'board') renderBoard();
  else if (id === 'ledger') renderLedger();
  else if (id === 'treasury') renderTreasury(treasuryBody);
  else if (id === 'shop') renderShop();
  else if (id === 'guide') renderGuide(guideBody);
  else if (id === 'chest') renderChest();
  else if (id === 'rack') renderRack();
  else if (id === 'map') renderMap(mapBody, shopActions.mapView());
  else if (id === 'vow') renderVow(vowBody);
  else renderTome();
  onOpenChange(true);
}

export function isPanelOpen() {
  return open !== null;
}

export function initPanels(openChangeCallback, shopHooks) {
  onOpenChange = openChangeCallback;
  if (shopHooks) shopActions = { ...shopActions, ...shopHooks };
  overlay = document.getElementById('panel-overlay');
  boardPanel = document.getElementById('quest-panel');
  tomePanel = document.getElementById('tome-panel');
  ledgerPanel = document.getElementById('ledger-panel');
  treasuryPanel = document.getElementById('treasury-panel');
  shopPanel = document.getElementById('shop-panel');
  guidePanel = document.getElementById('guide-panel');
  chestPanel = document.getElementById('chest-panel');
  rackPanel = document.getElementById('rack-panel');
  mapPanel = document.getElementById('map-panel');
  vowPanel = document.getElementById('vow-panel');
  boardBody = document.getElementById('quest-body');
  tomeBody = document.getElementById('tome-body');
  ledgerBody = document.getElementById('ledger-body');
  treasuryBody = document.getElementById('treasury-body');
  shopBody = document.getElementById('shop-body');
  guideBody = document.getElementById('guide-body');
  chestBody = document.getElementById('chest-body');
  rackBody = document.getElementById('rack-body');
  mapBody = document.getElementById('map-body');
  vowBody = document.getElementById('vow-body');

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) close();
  });
  overlay.addEventListener('mousedown', (e) => {
    if (e.target === overlay) close();
  });
}
