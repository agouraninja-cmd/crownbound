// The Quest Board, for the phone (The Pocket Board, 2026-12-03 — the owner: "an
// iOS app for the Crownbound task board so you can plan and mark different tasks
// completed from your phone connected to your actual Crownbound account").
//
// It is the game's board and nothing more: today and the six days after it, a
// deed set at a time for a length at a place in the colour of its virtue, deeds
// left undone to settle, the week's bounty, the month's campaign, the Epic. It
// holds no rules of its own — every change is one of ops.js's deeds, done by
// state.js as the game does it — and no save of its own: what it shows is the
// ACCOUNT's save (sync.js), with whatever he has just done laid on top until the
// account has it. So it wants an account, and says so.
//
// One page, drawn whole from the save each time something changes (render()),
// with a sheet that slides up for a form (never redrawn while he types in it).
// Clicks are heard once, at the document, by each element's data-act.
import './app.css';
import '../proving/proving.js';
import { CONFIG, rankProgress } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import {
  loadState, getState, onChange, STAT_NAMES, heroName, calendarDays, deedsOn, deedTime, deedXp, shareXp, lockingDeed,
  unfinishedDeeds, MISS_REASONS, whereChips, dailyDoneToday, totalLevels,
} from '../state/state.js';
import { timeLabel, spanLabel, lengthLabel, chipLabel, sameWords, calendarUrl, WHERE_MAX } from '../state/plans.js';
import { placeIcon } from '../ui/placeIcons.js';
import { sageWillJudge, judgeDeed, sageEnabled } from '../ai/sage.js';
import { refOf, whyNot } from '../account/ops.js';
import { wordsFor } from '../account/api.js';
import { status, onStatus, signUp, signIn, signOut, recover, deleteAccount, run, flush, startBoardSync } from '../account/sync.js';

const VIRTUES = ['ath', 'int', 'wis', 'inf'];
const Q = CONFIG.quests.quarter;
const DEFAULT_MINS = CONFIG.rewards.daily.minutes;
const PASS_MIN = CONFIG.account.passMin;

const $app = document.getElementById('app');
const $sheet = document.getElementById('sheet');
const $back = document.getElementById('sheet-back');
const $notes = document.getElementById('notes');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// ---------- what is on the screen ----------

let tab = 'days'; // 'days' | 'quests' | 'account'
let day = null; // the day shown (null: today)
let sheet = null; // the form slid up: { kind, … } (see SHEETS)
const gate = { mode: 'in', busy: false, note: '', email: '', pass: '', code: '', recovery: null }; // signed out
const settling = new Map(); // a deed left undone → the reason tapped for it
const judging = new Set(); // deeds the sage is reading (their words)

loadState({ sleep: false });

const shownDay = () => (day && calendarDays().includes(day) ? day : todayStr());

// ---------- small marks, drawn in code as everything in the game is ----------

const ICON = {
  crown: '<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M6 38h52l4-26-14 11L32 4 16 23 2 12z" fill="currentColor"/><rect x="6" y="38" width="52" height="5" rx="1.5" fill="currentColor"/></svg>',
  flame: '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1c1 5 7 7 7 14a7 7 0 0 1-14 0c0-3 1.6-4.6 2.6-6.6C6.4 11 8 12 8.6 13 9.6 9.6 8.6 5 10 1z" fill="currentColor"/></svg>',
  coin: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="currentColor"/><circle cx="10" cy="10" r="5" fill="none" stroke="rgba(43,32,20,.45)" stroke-width="1.2"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  days: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  scroll: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h11a2 2 0 0 1 2 2v1h-3v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h10V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.700 2 7.500 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

// ---------- notes (a line that comes and goes) ----------

function say(text, style = '') {
  const el = document.createElement('div');
  el.className = `note ${style}`;
  el.textContent = text;
  $notes.appendChild(el);
  setTimeout(() => el.classList.add('gone'), 3800);
  setTimeout(() => el.remove(), 4400);
}

// a quest done: what it paid, told as the game's board tells it
function sayReward(res) {
  say(`${res.gains.map((g) => `+${g.xp} ${STAT_NAMES[g.stat]} XP`).join(' · ')} · +${res.coins} coins`, 'gold');
  for (const g of res.gains) for (const lvl of g.levelUps) say(`${STAT_NAMES[g.stat]} rises to level ${lvl}!`, 'gold');
  if (res.first) say(`The day is claimed. Your fire burns: day ${getState().streak.current}.`, 'gold');
}

// do one of the board's deeds (ops.js); a refusal is told, and nothing is queued
function act(op) {
  const res = run(op);
  if (!res.ok) say(whyNot(op, res.why), 'grim');
  return res;
}

// ---------- words for days and times ----------

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LONG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dateOf = (ymd) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const dayChip = (ymd, i) => (i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `${WEEKDAYS[dateOf(ymd).getDay()]} ${dateOf(ymd).getDate()}`);
const dayTitle = (ymd) => `${LONG_DAYS[dateOf(ymd).getDay()]}, ${MONTHS[dateOf(ymd).getMonth()]} ${dateOf(ymd).getDate()}`;
const nowMinute = () => new Date().getHours() * 60 + new Date().getMinutes();
// the start first offered: the next quarter hour today, else nine in the morning
const firstStart = (ymd) => (ymd === todayStr() ? Math.min(1440 - Q, Math.ceil((nowMinute() + 1) / Q) * Q) : 9 * 60);

function startOptions(at) {
  let out = '';
  for (let m = 0; m < 1440; m += Q) out += `<option value="${m}"${m === at ? ' selected' : ''}>${timeLabel(m)}</option>`;
  return out;
}
function lengthOptions(mins) {
  let out = '';
  for (let m = Q; m <= CONFIG.quests.maxMinutes; m += Q) out += `<option value="${m}"${m === mins ? ' selected' : ''}>${lengthLabel(m)} · ${deedXp({ mins: m })} XP</option>`;
  return out;
}
const virtueToggles = (keys) =>
  `<div class="virtues">${VIRTUES.map((k) => `<button class="vbtn v-${k}${keys.includes(k) ? ' chosen' : ''}" data-act="tick" data-k="${k}" aria-pressed="${keys.includes(k)}">${STAT_NAMES[k]}</button>`).join('')}</div>`;
const shareLine = (xp, keys) => shareXp(xp, keys).map((g) => `${STAT_NAMES[g.stat]} +${g.xp}`).join(' · ');

// ---------- signed out: the door ----------

function gateHtml() {
  const g = gate;
  if (g.recovery) {
    return `<div class="gate">
      <div class="gate-mark">${ICON.crown}</div>
      <h1>Write this down</h1>
      <p>This is your <b>recovery code</b>: the only way back into your account if you forget your password. (The game sends no email, so it can’t send you a reset.)</p>
      <p class="code" data-code>${esc(g.recovery)}</p>
      <button data-act="copy-code">Copy it</button>
      <button class="primary" data-act="code-ok">I’ve written it down</button>
    </div>`;
  }
  const forgot = g.mode === 'forgot';
  return `<form class="gate" data-gate-form novalidate>
      <div class="gate-mark">${ICON.crown}</div>
      <h1>Crownbound</h1>
      <p class="gate-sub">The Quest Board, in your pocket.</p>
      <div class="seg">
        <button type="button" data-act="gate-mode" data-mode="in" class="${g.mode !== 'up' ? 'chosen' : ''}">Sign in</button>
        <button type="button" data-act="gate-mode" data-mode="up" class="${g.mode === 'up' ? 'chosen' : ''}">Create account</button>
      </div>
      ${forgot ? '<p class="hint">Your email, the recovery code you were given when you made the account, and a new password.</p>' : ''}
      <input type="email" data-gate="email" autocomplete="email" inputmode="email" autocapitalize="off" maxlength="254" placeholder="Email" value="${esc(g.email)}" />
      ${forgot ? `<input type="text" data-gate="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="Recovery code" value="${esc(g.code)}" />` : ''}
      <input type="password" data-gate="pass" autocomplete="${g.mode === 'in' ? 'current-password' : 'new-password'}" maxlength="200"
        placeholder="${g.mode === 'in' ? 'Password' : `${forgot ? 'New password' : 'Password'} (${PASS_MIN} letters or more)`}" value="${esc(g.pass)}" />
      <button type="submit" class="primary" data-gate-go${g.busy ? ' disabled' : ''}>${g.mode === 'up' ? 'Create my account' : forgot ? 'Set the new password' : 'Sign in'}</button>
      <p class="gate-note${g.note ? ' on' : ''}" data-gate-note>${esc(g.note)}</p>
      ${g.mode === 'in' ? '<button type="button" class="link" data-act="gate-mode" data-mode="forgot">Forgot your password?</button>' : ''}
      ${forgot ? '<button type="button" class="link" data-act="gate-mode" data-mode="in">Back to signing in</button>' : ''}
      <p class="hint gate-foot">It is the same account as in the game: there, press Esc and look under Your Account.
        Sign in on both and your deeds are one board.</p>
      ${installHint()}
    </form>`;
}

// On an iPhone in Safari (not yet on the Home Screen): how to put it there.
function installHint() {
  const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const native = location.protocol === 'capacitor:';
  if (standalone || native) return '';
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  return `<p class="hint install" data-install>${
    ios
      ? 'To keep it on your Home Screen like any app: tap <b>Share</b>, then <b>Add to Home Screen</b>.'
      : 'On an iPhone, open this page in Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>.'
  }</p>`;
}

async function gateGo() {
  const g = gate;
  if (g.busy) return;
  const email = g.email.trim();
  if (!email || !g.pass || (g.mode === 'forgot' && !g.code.trim())) {
    g.note = g.mode === 'forgot' ? 'Your email, your recovery code and a new password.' : 'Your email and a password.';
    return render();
  }
  if (g.mode !== 'in' && g.pass.length < PASS_MIN) {
    g.note = `A password needs ${PASS_MIN} letters or more.`;
    return render();
  }
  g.busy = true;
  g.note = 'One moment… (the server may take a minute to wake)';
  render();
  try {
    const out = g.mode === 'up' ? await signUp(email, g.pass) : g.mode === 'forgot' ? await recover(email, g.code.trim(), g.pass) : await signIn(email, g.pass);
    g.note = '';
    g.pass = g.code = '';
    if (out?.recovery) g.recovery = out.recovery;
    else say('Signed in. This is your board.', 'gold');
    tab = 'days';
  } catch (err) {
    g.note = wordsFor(err);
  } finally {
    g.busy = false;
    render();
  }
}

// ---------- the head: who he is, how he stands ----------

function headHtml() {
  const s = getState();
  const p = rankProgress(s.stats);
  const lit = s.streak.current > 0;
  return `<header class="head">
      <div class="head-who">
        <span class="head-name">${esc(heroName() || 'Traveler')}</span>
        <span class="head-rank">${esc(s.rank)}</span>
      </div>
      <div class="head-stats">
        <span class="stat flame${lit && dailyDoneToday() ? '' : lit ? ' low' : ' dead'}" title="Days in a row with a deed done">${ICON.flame}<b data-streak>${s.streak.current}</b></span>
        <span class="stat coin" title="Coins">${ICON.coin}<b data-coins>${s.coins}</b></span>
      </div>
      <div class="rankup" title="The road to the next rank">
        <div class="bar"><div class="bar-fill" style="width:${(p.frac * 100).toFixed(1)}%"></div></div>
        <span>${p.next ? `${p.need} ${p.need === 1 ? 'level' : 'levels'} to ${p.next}` : 'Crowned'}</span>
      </div>
    </header>`;
}

// ---------- the days ----------

function deedCard(q, i, date) {
  const keys = q.virtues ?? [];
  const t = deedTime(q);
  const today = date === todayStr();
  const m = nowMinute();
  const running = today && !q.completed && t && m >= t.at && m < t.at + t.mins;
  const tag = judging.has(q.text) && !keys.length ? 'the sage is reading…' : keys.length ? keys.map((k) => STAT_NAMES[k]).join(' · ') : 'no virtue named';
  const cls = ['deed', keys[0] ? `v-${keys[0]}` : 'v-none', keys[1] ? `v2-${keys[1]}` : '', q.completed ? 'done' : '', running ? 'running' : ''].filter(Boolean).join(' ');
  const body = `<span class="deed-time">${t ? spanLabel(t.at, t.mins) : 'No time yet'}${running ? ' · now' : ''}</span>
        <span class="deed-text">${esc(q.text)}</span>
        ${q.where ? `<span class="deed-where">${placeIcon(q.where)}${esc(q.where)}</span>` : ''}
        <span class="deed-tag">${q.completed ? 'Done · ' : ''}${tag} · ${deedXp(q)} XP</span>`;
  if (q.completed) return `<div class="${cls}" data-deed="${i}"><div class="deed-body">${body}</div><span class="deed-check on">${ICON.check}</span></div>`;
  return `<div class="${cls}" data-deed="${i}">
      <button class="deed-body" data-act="open-deed" data-i="${i}" aria-label="Open ${esc(q.text)}">${body}</button>
      ${today ? `<button class="deed-check" data-act="done-deed" data-i="${i}" aria-label="Mark ${esc(q.text)} done">${ICON.check}</button>` : ''}
    </div>`;
}

function undoneHtml() {
  const list = unfinishedDeeds();
  if (!list.length) return '';
  const rows = list
    .map((u, i) => {
      const key = `${u.from}|${u.text}`;
      const why = settling.get(key) ?? null;
      const small = u.days >= 2;
      const reasons = Object.entries(MISS_REASONS)
        .map(([k, label]) => `<button class="chip${why === k ? ' chosen' : ''}" data-act="why" data-i="${i}" data-k="${k}">${label}</button>`)
        .join('');
      return `<div class="undone" data-undone="${i}">
          <p class="undone-text">${esc(u.text)}</p>
          <p class="hint">${u.days >= 2 ? `Undone ${u.days} days running — it is probably too big. Try a first piece of it.` : `Left undone ${u.from === todayStr() ? 'today' : `on ${LONG_DAYS[dateOf(u.from).getDay()]}`}.`}${u.plan ? ` You had said: ${esc(u.plan)}.` : ''}</p>
          <div class="chips"><span class="chips-label">What got in the way?</span>${reasons}</div>
          <div class="row">
            <button class="${small ? '' : 'primary'}" data-act="carry" data-i="${i}">Carry to today</button>
            <button class="${small ? 'primary' : ''}" data-act="shrink" data-i="${i}">Make it smaller</button>
            <button class="quiet" data-act="let-go" data-i="${i}">Let it go</button>
          </div>
        </div>`;
    })
    .join('');
  return `<section class="block" data-undone-block>
      <h2>Left Undone</h2>
      <p class="hint">Nothing is lost and nothing is owed. Choose what becomes of each.</p>
      ${rows}
    </section>`;
}

function daysHtml() {
  const days = calendarDays();
  const date = shownDay();
  const today = todayStr();
  const list = deedsOn(date);
  const order = list
    .map((q, i) => ({ q, i, at: deedTime(q)?.at ?? 1e9 }))
    .sort((a, b) => a.at - b.at || a.i - b.i);
  const strip = days
    .map((d, i) => {
      const n = deedsOn(d).filter((q) => !q.completed).length;
      return `<button class="day${d === date ? ' chosen' : ''}" data-act="day" data-day="${d}">${dayChip(d, i)}${n ? `<i>${n}</i>` : ''}</button>`;
    })
    .join('');
  const now = date === today ? lockingDeed() : null;
  const full = list.length >= CONFIG.quests.dailyMax;
  const doneCount = list.filter((q) => q.completed).length;
  return `${date === today ? undoneHtml() : ''}
    <nav class="days" data-days>${strip}</nav>
    <section class="block">
      <h2>${dayTitle(date)}</h2>
      ${
        now
          ? `<div class="now" data-now>
              <p><b>Now:</b> ${esc(now.deed.text)} <span class="hint">until ${timeLabel(now.at + now.mins)}</span></p>
              <p class="hint">While its time runs the game is locked. Do the deed, then mark it done here.</p>
            </div>`
          : ''
      }
      <div class="deeds" data-deeds>
        ${order.map(({ q, i }) => deedCard(q, i, date)).join('') || `<p class="empty">${date === today ? 'Nothing set for today yet.' : 'Nothing set for this day yet.'}</p>`}
      </div>
      <p class="hint tally">${
        full
          ? `This day holds its ${CONFIG.quests.dailyMax} deeds.`
          : `${list.length} of ${CONFIG.quests.dailyMax} deeds set${doneCount ? ` · ${doneCount} done` : ''}. Each pays ${CONFIG.rewards.daily.xpPer15} XP a quarter hour and ${CONFIG.rewards.daily.coins} coins.`
      }</p>
      <button class="primary wide" data-act="new-deed"${full ? ' disabled' : ''}>${ICON.plus} Set a deed</button>
    </section>`;
}

// ---------- the bounty, the campaign, the Epic ----------

function standingCard(kind, title, sub, reward, placeholder) {
  const q = getState().quests[kind];
  let body;
  if (!q.text) {
    body = `<div class="row">
        <input type="text" data-post="${kind}" maxlength="140" placeholder="${placeholder}" />
        <button class="primary" data-act="post" data-kind="${kind}">Post</button>
      </div>`;
  } else if (q.completed) {
    body = `<p class="standing done">${esc(q.text)}</p><p class="hint">Done. Another may be posted when the ${kind === 'weekly' ? 'week' : 'month'} turns.</p>`;
  } else {
    body = `<p class="standing">${esc(q.text)}</p>
      <div class="row">
        <button class="primary" data-act="claim" data-kind="${kind}">Mark complete</button>
        <button class="quiet" data-act="unpost" data-kind="${kind}">Take down</button>
      </div>`;
  }
  return `<section class="block" data-standing="${kind}">
      <h2>${title}</h2>
      <p class="hint">${sub} +${reward.xp} XP, +${reward.coins} coins.</p>
      ${body}
    </section>`;
}

function questsHtml() {
  const s = getState();
  const epic = s.quests.epic;
  const king = CONFIG.ranks.at(-1);
  const crown = s.coronationAt
    ? `Crowned ${new Date(s.coronationAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.`
    : `${totalLevels()} of ${king.totalLevels} virtue levels won on the road to the crown.`;
  return `${standingCard('weekly', 'Weekly Bounty', 'One greater deed for the week.', CONFIG.rewards.weekly, 'This week I will…')}
    ${standingCard('monthly', 'Monthly Campaign', 'The month’s great undertaking.', CONFIG.rewards.monthly, 'This month I will…')}
    <section class="block" data-epic>
      <h2>The Epic Quest</h2>
      <p class="hint">The year’s great work. ${crown}</p>
      ${epic.text ? `<p class="standing">${esc(epic.text)}</p>` : '<p class="empty">Not yet written.</p>'}
      <button class="quiet" data-act="epic-text">${epic.text ? 'Rewrite it' : 'Write it'}</button>
      ${
        epic.text
          ? `<div class="epic-bar">
              <input type="range" min="0" max="100" step="1" value="${epic.progressPct}" data-epic-range aria-label="How far along" />
              <b data-epic-pct>${epic.progressPct}%</b>
            </div>
            <button data-act="epic-save" data-epic-save disabled>Save progress</button>`
          : ''
      }
    </section>`;
}

// ---------- the account ----------

// The server could not be reached: the phone is off the network — or the server,
// which sleeps when nobody has called for a while, is taking its minute to wake.
const away = () => (navigator.onLine === false ? 'No connection.' : 'Reaching the server — it can take a minute to wake.');

function syncLine(st) {
  if (st.phase === 'offline') return st.pending ? `${away()} ${st.pending} ${st.pending === 1 ? 'change is' : 'changes are'} kept on this phone and sent as soon as it answers.` : `${away()} What you see is as it last stood.`;
  if (st.phase === 'error') return `The server could not help (${st.note || 'no reason given'}). It will be tried again.`;
  if (st.pending) return `Sending ${st.pending} ${st.pending === 1 ? 'change' : 'changes'} to your account…`;
  return 'Everything here is in your account.';
}

function accountHtml() {
  const st = status();
  return `<section class="block" data-account>
      <h2>Your Account</h2>
      <p>Signed in as <b>${esc(st.email)}</b>.</p>
      <p class="hint" data-sync-line>${esc(syncLine(st))}</p>
      <div class="row">
        <button data-act="sync-now">Check now</button>
        <button data-act="sign-out">Sign out</button>
      </div>
    </section>
    <section class="block">
      <h2>The Game</h2>
      <p class="hint">This board and the Quest Board in the game are one. A deed set or done here shows there within
        half a minute — and marking a deed done here lifts the game’s lock on its time.</p>
      <a class="button" href="${esc(CONFIG.account.gameUrl)}" target="_blank" rel="noopener">Open the game</a>
      ${installHint()}
    </section>
    <section class="block">
      <h2>Delete Your Account</h2>
      <p class="hint">The account and the save kept in it are deleted for good. A save in a browser where you play the game stays there.</p>
      <button class="quiet danger" data-act="delete-open">Delete my account…</button>
    </section>`;
}

// ---------- the page ----------

function render() {
  const st = status();
  // signed out — or just signed up, and the recovery code not yet put away
  if (!st.signedIn || gate.recovery) {
    closeSheet();
    $app.innerHTML = gateHtml();
    return;
  }
  const scroll = document.scrollingElement?.scrollTop ?? 0;
  const strip = $app.querySelector('[data-days]')?.scrollLeft ?? 0;
  const body = tab === 'quests' ? questsHtml() : tab === 'account' ? accountHtml() : daysHtml();
  const offline = st.phase === 'offline' ? `<p class="offline" data-offline>${away()} Changes are kept here and sent as soon as it answers.</p>` : '';
  $app.innerHTML = `${headHtml()}${offline}<main class="page" data-tab="${tab}">${body}</main>
    <nav class="tabs">
      <button class="${tab === 'days' ? 'chosen' : ''}" data-act="tab" data-tab="days">${ICON.days}<span>Days</span></button>
      <button class="${tab === 'quests' ? 'chosen' : ''}" data-act="tab" data-tab="quests">${ICON.scroll}<span>Quests</span></button>
      <button class="${tab === 'account' ? 'chosen' : ''}" data-act="tab" data-tab="account">${ICON.person}<span>Account</span>${st.pending ? '<i></i>' : ''}</button>
    </nav>`;
  if (document.scrollingElement) document.scrollingElement.scrollTop = scroll;
  const days = $app.querySelector('[data-days]');
  if (days) days.scrollLeft = strip;
}

// ---------- the sheet (a form slid up from the foot) ----------

const SHEETS = {
  // a new deed on the shown day: { date, text, at, mins, where, virtues }
  add(s) {
    const judged = sageWillJudge(s.text || '·');
    const ask = judged
      ? 'The sage will name its virtue — its color here. Or name it yourself:'
      : sageEnabled()
        ? 'Which virtue does it train?'
        : 'Which virtue does it train? (The sage can’t be reached just now.)';
    const places = whereChips()
      .map((w) => `<button class="chip${sameWords(s.where, w) ? ' chosen' : ''}" data-act="place" data-place="${esc(w)}">${placeIcon(w)}${esc(chipLabel(w))}</button>`)
      .join('');
    return `<h2>Set a deed <span class="sub">${esc(dayTitle(s.date))}</span></h2>
      <input type="text" data-draft="text" maxlength="120" placeholder="What will you do?" value="${esc(s.text)}" enterkeyhint="done" />
      <div class="two">
        <label>Starts<select data-draft="at" data-num>${startOptions(s.at)}</select></label>
        <label>For<select data-draft="mins" data-num>${lengthOptions(s.mins)}</select></label>
      </div>
      <input type="text" data-draft="where" maxlength="${WHERE_MAX}" placeholder="Where? (optional)" value="${esc(s.where)}" enterkeyhint="done" />
      <div class="chips">${places}</div>
      <p class="hint">${ask}</p>
      ${virtueToggles(s.virtues)}
      <div class="row end">
        <button class="quiet" data-act="close">Cancel</button>
        <button class="primary" data-act="set-deed" data-set>Set ${spanLabel(s.at, s.mins)}</button>
      </div>`;
  },
  // an undone deed, opened: { date, ref, at, mins, where }
  deed(s) {
    const list = deedsOn(s.date);
    const q = list.find((d) => !d.completed && d.text === s.ref.text && (deedTime(d)?.at ?? null) === s.ref.at) ?? list.find((d) => !d.completed && d.text === s.ref.text);
    if (!q) return null; // done or taken down meanwhile
    const keys = q.virtues ?? [];
    const t = deedTime(q);
    const today = s.date === todayStr();
    const link = t
      ? `<a class="link" href="${esc(calendarUrl(q.text, { start: new Date(dateOf(s.date).getTime() + t.at * 60000), minutes: t.mins, where: q.where }))}" target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>`
      : '';
    return `<h2>${esc(q.text)} <span class="sub">${t ? spanLabel(t.at, t.mins) : 'no time yet'}${q.where ? ` · ${esc(q.where)}` : ''}</span></h2>
      ${!t ? '<p class="hint">It came back without a time. When will you do it?</p>' : ''}
      <div class="two">
        <label>Starts<select data-draft="at" data-num>${startOptions(s.at)}</select></label>
        <label>For<select data-draft="mins" data-num>${lengthOptions(s.mins)}</select></label>
      </div>
      <div class="row">
        <input type="text" data-draft="where" maxlength="${WHERE_MAX}" placeholder="Where? (optional)" value="${esc(s.where)}" enterkeyhint="done" />
        <button data-act="save-when">${t ? 'Save' : 'Set the time'}</button>
      </div>
      <p class="label">Trains</p>
      ${virtueToggles(keys)}
      <p class="hint" data-share>${judging.has(q.text) && !keys.length ? 'The sage is reading your deed…' : keys.length ? shareLine(deedXp(q), keys) : 'Name the virtue it trains — one, or each it truly trains, and the XP is shared.'}</p>
      <div class="row end wrap">
        ${link}
        <button class="quiet danger" data-act="take-down">Take down</button>
        ${today ? `<button class="primary" data-act="complete"${keys.length ? '' : ' disabled'}>Mark complete</button>` : '<span class="hint">Marked done on its day.</span>'}
      </div>
      <button class="quiet wide" data-act="close">Close</button>`;
  },
  // the bounty or the campaign, claimed: { kind2, virtues }
  claim(s) {
    const q = getState().quests[s.kind2];
    const reward = CONFIG.rewards[s.kind2];
    return `<h2>${esc(q.text)} <span class="sub">${s.kind2 === 'weekly' ? 'the week’s bounty' : 'the month’s campaign'}</span></h2>
      <p class="hint">Which virtue did it train? One, or each it truly trained — the ${reward.xp} XP is shared.</p>
      ${virtueToggles(s.virtues)}
      <p class="hint" data-share>${s.virtues.length ? shareLine(reward.xp, s.virtues) : '&nbsp;'}</p>
      <div class="row end">
        <button class="quiet" data-act="close">Cancel</button>
        <button class="primary" data-act="claim-go"${s.virtues.length ? '' : ' disabled'}>Claim</button>
      </div>`;
  },
  // a deed left undone, made smaller: { u, text }
  shrink(s) {
    return `<h2>Make it smaller <span class="sub">${esc(s.u.text)}</span></h2>
      <p class="hint">What is a first piece of it you could start in two minutes?</p>
      <input type="text" data-draft="text" maxlength="120" placeholder="A smaller first step" value="${esc(s.text)}" enterkeyhint="done" />
      <div class="row end">
        <button class="quiet" data-act="close">Cancel</button>
        <button class="primary" data-act="shrink-go">Set it for today</button>
      </div>`;
  },
  // the Epic, written: { text }
  epic(s) {
    return `<h2>The Epic Quest <span class="sub">the year’s great work</span></h2>
      <input type="text" data-draft="text" maxlength="200" placeholder="This year I will…" value="${esc(s.text)}" enterkeyhint="done" />
      <div class="row end">
        <button class="quiet" data-act="close">Cancel</button>
        <button class="primary" data-act="epic-go">Inscribe</button>
      </div>`;
  },
  // the account, deleted: { pass, note, busy }
  delete(s) {
    return `<h2>Delete your account?</h2>
      <p>The account and the save kept in it are deleted for good. This board will have nothing to show.</p>
      <input type="password" data-draft="pass" autocomplete="current-password" maxlength="200" placeholder="Your password, to be sure" value="${esc(s.pass)}" />
      <p class="gate-note${s.note ? ' on' : ''}">${esc(s.note ?? '')}</p>
      <div class="row end">
        <button class="quiet" data-act="close">Keep it</button>
        <button class="danger" data-act="delete-go"${s.busy ? ' disabled' : ''}>Delete my account</button>
      </div>`;
  },
};

function openSheet(next) {
  sheet = next;
  drawSheet();
}
function drawSheet() {
  const html = sheet ? SHEETS[sheet.kind](sheet) : null;
  if (!html) return closeSheet();
  $sheet.innerHTML = `<div class="grab" aria-hidden="true"></div>${html}`;
  $sheet.classList.remove('hidden');
  $back.classList.remove('hidden');
  document.body.classList.add('sheet-open');
}
function closeSheet() {
  sheet = null;
  $sheet.classList.add('hidden');
  $back.classList.add('hidden');
  document.body.classList.remove('sheet-open');
}

// ---------- what a tap does ----------

const deedAt = (i) => deedsOn(shownDay())[i];

const ACTIONS = {
  // the door
  'gate-mode'(el) {
    gate.mode = el.dataset.mode;
    gate.note = '';
    gate.pass = '';
    render();
  },
  'copy-code'() {
    navigator.clipboard?.writeText(gate.recovery).then(
      () => say('Copied. Paste it somewhere safe.'),
      () => say('It could not be copied. Write it down by hand.', 'grim')
    );
  },
  'code-ok'() {
    gate.recovery = null;
    say('Your account is made. This is your board.', 'gold');
    render();
  },

  tab(el) {
    tab = el.dataset.tab;
    render();
    document.scrollingElement?.scrollTo(0, 0);
  },
  day(el) {
    day = el.dataset.day;
    render();
  },
  close: closeSheet,

  // a new deed
  'new-deed'() {
    const date = shownDay();
    openSheet({ kind: 'add', date, text: '', at: firstStart(date), mins: DEFAULT_MINS, where: '', virtues: [] });
  },
  place(el) {
    sheet.where = sameWords(sheet.where, el.dataset.place) ? '' : el.dataset.place;
    drawSheet();
  },
  tick(el) {
    const k = el.dataset.k;
    if (sheet.kind === 'deed') {
      // an open deed: its virtues are changed at once
      const q = deedsOn(sheet.date).find((d) => !d.completed && d.text === sheet.ref.text);
      const keys = q?.virtues ?? [];
      act({ type: 'deed.virtues', ref: sheet.ref, virtues: keys.includes(k) ? keys.filter((x) => x !== k) : [...keys, k] });
      judging.delete(sheet.ref.text); // named by hand while the sage read: his word is not waited on
    } else {
      sheet.virtues = sheet.virtues.includes(k) ? sheet.virtues.filter((x) => x !== k) : [...sheet.virtues, k];
    }
    drawSheet();
  },
  'set-deed'() {
    const s = sheet;
    const text = s.text.trim();
    if (!text) return say('Write what you will do first.', 'grim');
    const judged = sageWillJudge(text);
    if (!s.virtues.length && !judged) return say('Name the virtue it trains.', 'grim');
    const res = act({ type: 'deed.add', date: s.date, text, at: s.at, mins: s.mins, where: s.where.trim(), virtues: s.virtues });
    if (!res.ok) return;
    closeSheet();
    say(`Set for ${spanLabel(s.at, s.mins)}.`);
    if (!s.virtues.length) askSage(s.date, refOf(s.date, res.result));
  },

  // a deed, opened
  'open-deed'(el) {
    const date = shownDay();
    const q = deedAt(+el.dataset.i);
    if (!q || q.completed) return;
    const t = deedTime(q);
    openSheet({ kind: 'deed', date, ref: refOf(date, q), at: t ? t.at : firstStart(date), mins: t ? t.mins : DEFAULT_MINS, where: q.where ?? '' });
  },
  'save-when'() {
    const s = sheet;
    const res = act({ type: 'deed.when', ref: s.ref, at: s.at, mins: s.mins, where: s.where.trim() });
    if (!res.ok) return closeSheet();
    s.ref = { ...s.ref, at: s.at };
    say(`Set for ${spanLabel(s.at, s.mins)}.`);
    drawSheet();
  },
  'take-down'() {
    act({ type: 'deed.remove', ref: sheet.ref });
    closeSheet();
  },
  complete() {
    const res = act({ type: 'deed.done', ref: sheet.ref });
    closeSheet();
    if (res.ok && res.result) sayReward(res.result);
  },
  // the tick on a deed's card: done at once if its virtue is named, else its sheet asks
  'done-deed'(el) {
    const date = shownDay();
    const q = deedAt(+el.dataset.i);
    if (!q || q.completed) return;
    if (!q.virtues?.length) {
      ACTIONS['open-deed'](el);
      return say('Name the virtue it trained, then mark it complete.');
    }
    const res = act({ type: 'deed.done', ref: refOf(date, q) });
    if (res.ok && res.result) sayReward(res.result);
  },

  // left undone
  why(el) {
    const u = unfinishedDeeds()[+el.dataset.i];
    if (!u) return;
    const key = `${u.from}|${u.text}`;
    if (settling.get(key) === el.dataset.k) settling.delete(key);
    else settling.set(key, el.dataset.k);
    render();
  },
  carry: (el) => settle(+el.dataset.i, 'carry'),
  'let-go': (el) => settle(+el.dataset.i, 'let'),
  shrink(el) {
    const u = unfinishedDeeds()[+el.dataset.i];
    if (u) openSheet({ kind: 'shrink', u, text: '' });
  },
  'shrink-go'() {
    const into = sheet.text.trim();
    if (!into || into === sheet.u.text) return say('Write a smaller first step — different words.', 'grim');
    const i = unfinishedDeeds().findIndex((u) => u.text === sheet.u.text && u.from === sheet.u.from);
    closeSheet();
    settle(i, 'shrink', into);
  },

  // the bounty and the campaign
  post(el) {
    const kind = el.dataset.kind;
    const text = $app.querySelector(`[data-post="${kind}"]`)?.value.trim() ?? '';
    if (!text) return say('Write it first.', 'grim');
    act({ type: `${kind}.set`, text });
  },
  unpost(el) {
    const kind = el.dataset.kind;
    act({ type: `${kind}.remove`, text: getState().quests[kind].text });
  },
  claim(el) {
    openSheet({ kind: 'claim', kind2: el.dataset.kind, virtues: [] });
  },
  'claim-go'() {
    const s = sheet;
    const res = act({ type: `${s.kind2}.done`, text: getState().quests[s.kind2].text, virtues: s.virtues });
    closeSheet();
    if (res.ok && res.result) sayReward(res.result);
  },
  'epic-text'() {
    openSheet({ kind: 'epic', text: getState().quests.epic.text });
  },
  'epic-go'() {
    const text = sheet.text.trim();
    if (!text) return say('Write it first.', 'grim');
    act({ type: 'epic.text', text });
    closeSheet();
  },
  'epic-save'() {
    const pct = Number($app.querySelector('[data-epic-range]')?.value ?? NaN);
    if (!Number.isFinite(pct)) return;
    const res = act({ type: 'epic.progress', pct });
    if (res.ok && !res.same) say(`The Epic Quest stands at ${pct}%.`, 'gold');
  },

  // the account
  'sync-now'() {
    flush().then(() => say(status().phase === 'offline' ? away() : 'Up to date.'));
  },
  async 'sign-out'() {
    if (status().pending && !confirm('Some changes have not reached your account yet and would be lost. Sign out anyway?')) return;
    await signOut();
    gate.mode = 'in';
    gate.note = '';
    tab = 'days';
    render();
  },
  'delete-open'() {
    openSheet({ kind: 'delete', pass: '', note: '', busy: false });
  },
  async 'delete-go'() {
    const s = sheet;
    if (!s.pass) {
      s.note = 'Your password, to be sure it is you.';
      return drawSheet();
    }
    s.busy = true;
    drawSheet();
    try {
      await deleteAccount(s.pass);
      closeSheet();
      gate.mode = 'up';
      say('Your account is deleted.');
      render();
    } catch (err) {
      s.busy = false;
      s.note = wordsFor(err);
      if (sheet === s) drawSheet();
    }
  },
};

function settle(i, fate, into = '') {
  const u = unfinishedDeeds()[i];
  if (!u) return;
  const reason = settling.get(`${u.from}|${u.text}`) ?? null;
  const res = act({ type: 'undone.settle', text: u.text, from: u.from, fate, into, reason });
  if (!res.ok) return;
  settling.delete(`${u.from}|${u.text}`);
  if (fate === 'let') say('Let go. Nothing is owed.');
  else {
    say(fate === 'carry' ? 'Carried to today. Give it a time.' : 'A smaller step is set for today. Give it a time.');
    day = null; // it is on today's list now, waiting for its time
  }
}

// The sage names a deed set without a virtue, as he does at the game's board —
// once, and only while a judgment is cheap enough (sage.js keeps that law).
function askSage(date, ref) {
  judging.add(ref.text);
  render();
  judgeDeed(ref.text).then(({ virtues }) => {
    if (!judging.delete(ref.text)) return; // named by hand meanwhile
    const q = deedsOn(date).find((d) => !d.completed && d.text === ref.text);
    if (q && !q.virtues?.length) {
      if (virtues) {
        act({ type: 'deed.virtues', ref, virtues });
        say(`The sage names it ${virtues.map((k) => STAT_NAMES[k]).join(' and ')}.`);
      } else say('The sage is silent. Open the deed and name its virtue yourself.', 'grim');
    }
    render();
    if (sheet?.kind === 'deed') drawSheet();
  });
}

document.addEventListener('click', (e) => {
  if (e.target === $back) return closeSheet();
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  ACTIONS[el.dataset.act]?.(el, e);
});

// what is typed or chosen in a form is kept as it is typed (the form is not redrawn for it)
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.gate) gate[t.dataset.gate] = t.value;
  else if (t.dataset.draft && sheet) sheet[t.dataset.draft] = 'num' in t.dataset ? Number(t.value) : t.value;
  else if ('epicRange' in t.dataset) {
    $app.querySelector('[data-epic-pct]').textContent = `${t.value}%`;
    $app.querySelector('[data-epic-save]').disabled = Number(t.value) === getState().quests.epic.progressPct;
  }
});
document.addEventListener('change', (e) => {
  // a start or a length chosen: the button that names the span follows it
  if (e.target.matches?.('select[data-draft]') && sheet?.kind === 'add') {
    const set = $sheet.querySelector('[data-set]');
    if (set) set.textContent = `Set ${spanLabel(sheet.at, sheet.mins)}`;
  }
});
// the door is a form: its button, or Enter in a field, signs in
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if ('gateForm' in e.target.dataset) gateGo();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet) return closeSheet();
  if (e.key !== 'Enter' || e.target.tagName !== 'INPUT' || e.target.dataset.gate) return;
  if (e.target.dataset.post) ACTIONS.post({ dataset: { kind: e.target.dataset.post } });
  else e.target.blur(); // (a sheet's own button is pressed by hand: Enter only puts the keys away)
});

// ---------- kept current ----------

// a rollover's words worth telling on the phone (the rest are the game's own to tell)
const TELL = /left undone|fire died|clerk has closed|goal won|rises to level/i;

onChange(() => {
  render();
  if (sheet?.kind === 'deed' || sheet?.kind === 'claim') drawSheet();
});
let shownAs = ''; // how the connection stood when the page was last drawn for it
onStatus(() => {
  const st = status();
  if (!st.signedIn) return render();
  // the bar that says "no connection" and the dot on Account come and go with it —
  // but a box being typed in (the bounty's) is never redrawn under his thumbs
  const as = `${st.phase === 'offline'}|${st.pending > 0}`;
  const typing = $app.contains(document.activeElement) && document.activeElement.tagName === 'INPUT';
  if (as !== shownAs && !typing) {
    shownAs = as;
    return render();
  }
  const line = $app.querySelector('[data-sync-line]');
  if (line) line.textContent = syncLine(st);
});
startBoardSync({
  onAdopt(messages) {
    for (const m of messages ?? []) if (TELL.test(m.text)) say(m.text, m.style === 'gold' ? 'gold' : m.style === 'grim' ? 'grim' : '');
    render();
    if (sheet?.kind === 'deed') drawSheet();
  },
  onDropped(op, why) {
    say(whyNot(op, why), 'grim');
  },
  onSignedOut() {
    gate.mode = 'in';
    gate.note = 'You have been signed out. Sign in again.';
    render();
  },
});
// the minute turns: a deed's "now" comes and goes
setInterval(() => !document.hidden && !sheet && status().signedIn && tab === 'days' && render(), 60 * 1000);

render();

// Off the network the app still opens (sw.js keeps its own files). Only where
// a page may have one: not in the native app, whose files are in its bundle.
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && import.meta.env?.PROD) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// for the smoke suite's eyes
if (new URLSearchParams(location.search).has('smoke')) window.__board = { getState, status, flush, run, deedsOn };
