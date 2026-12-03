// "Your Account", in the settings (Esc): make an account, sign in, sign out —
// and, when this browser and the account each hold a save, choose between them.
// What an account IS, and how the save is kept in step with it and with the
// phone's Quest Board, is src/account/sync.js; this is only its face.
//
//   accountHtml()            the section, as it stands
//   bindAccount(body, draw)  its buttons (draw = the settings' own redraw)
//   resetAccount()           the settings shut: half-typed forms are forgotten
import { CONFIG } from '../state/config.js';
import { PROVING } from '../proving/proving.js';
import { getVow } from '../state/state.js';
import { status, onStatus, signUp, signIn, signOut, recover, deleteAccount, choice, choose, setVowKept } from '../account/sync.js';
import { wordsFor } from '../account/api.js';
import { toast } from './toasts.js';

let mode = 'up'; // 'up' (create) | 'in' (sign in) | 'forgot' | 'delete'
let busy = false; // an answer is awaited
let note = ''; // what went wrong, or what is being waited on
let recoveryCode = null; // just made: shown once, to be written down
let pair = null; // { local, remote }: the two saves a choice is owed between
const draft = { email: '', pass: '', code: '' };
let section = null; // the section's element while the settings are open
let redraw = () => {};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// the phone's board lives beside the game: this page's own folder + app/
export const boardUrl = () => new URL('./app/', location.href.split(/[?#]/)[0]).toString();

function ago(at) {
  if (!at) return '';
  const s = Math.max(0, Math.round((Date.now() - at) / 1000));
  if (s < 10) return 'a moment ago';
  if (s < 90) return `${s} seconds ago`;
  const m = Math.round(s / 60);
  return m < 90 ? `${m} minutes ago` : `${Math.round(m / 60)} hours ago`;
}

// how the save stands with the account, in a line
function stateLine(st) {
  if (st.reloading) return 'Loading your account’s save…';
  if (st.phase === 'offline') return 'The server can’t be reached just now. Your save is safe in this browser, and is sent as soon as it can be.';
  if (st.phase === 'error') return `The server could not take your save (${esc(st.note || 'no reason given')}). It will be tried again.`;
  if (st.phase === 'busy' && !st.lastSyncAt) return 'Saving to your account…';
  return st.lastSyncAt ? `Your save is kept in your account — last checked ${ago(st.lastSyncAt)}.` : 'Your save is kept in your account.';
}

function lastPlayed(iso) {
  if (!iso) return 'never played';
  const d = new Date(iso);
  const today = new Date();
  const same = d.toDateString() === today.toDateString();
  return `last played ${same ? 'today' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
}

function saveCard(title, s, which) {
  const who = s ? `${s.name ? `${esc(s.name)} · ` : ''}${esc(s.rank)} · ${s.levels} virtue levels` : 'It could not be read.';
  const more = s ? `${s.days} ${s.days === 1 ? 'day' : 'days'} played · ${s.deeds} ${s.deeds === 1 ? 'quest' : 'quests'} done · ${s.coins} coins<br />${lastPlayed(s.lastPlayedAt)}` : '';
  return `<div class="acct-save" data-acct-save="${which}">
      <h3>${title}</h3>
      <p>${who}</p>
      <p class="muted">${more}</p>
      <button data-acct-choose="${which}"${busy || !s ? ' disabled' : ''}>Keep this one</button>
    </div>`;
}

function formHtml() {
  const tabs = `<div class="stat-pick acct-tabs">
      <button data-acct-mode="up"${mode === 'up' ? ' class="chosen"' : ''}>Create an account</button>
      <button data-acct-mode="in"${mode === 'in' || mode === 'forgot' ? ' class="chosen"' : ''}>Sign in</button>
    </div>`;
  const email = `<input type="email" data-acct-email autocomplete="email" maxlength="254" placeholder="Email" value="${esc(draft.email)}" />`;
  const pass = (label, auto) =>
    `<input type="password" data-acct-pass autocomplete="${auto}" maxlength="200" placeholder="${label}" value="${esc(draft.pass)}" />`;
  const hint = `<p class="muted acct-note${note ? ' on' : ''}" data-acct-note>${esc(note)}</p>`;
  if (mode === 'forgot') {
    return `${tabs}
      <p class="muted">Enter the recovery code you were given when you made the account, and a new password.</p>
      <div class="acct-form">
        ${email}
        <input type="text" data-acct-code autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="Recovery code" value="${esc(draft.code)}" />
        ${pass(`New password (${CONFIG.account.passMin} letters or more)`, 'new-password')}
        <button class="primary" data-acct-go${busy ? ' disabled' : ''}>Set the new password</button>
      </div>
      ${hint}
      <button class="tr-quiet tr-link" data-acct-mode="in">Back to signing in</button>`;
  }
  return `${tabs}
      <div class="acct-form">
        ${email}
        ${pass(mode === 'up' ? `Password (${CONFIG.account.passMin} letters or more)` : 'Password', mode === 'up' ? 'new-password' : 'current-password')}
        <button class="primary" data-acct-go${busy ? ' disabled' : ''}>${mode === 'up' ? 'Create my account' : 'Sign in'}</button>
      </div>
      ${hint}
      ${mode === 'in' ? '<button class="tr-quiet tr-link" data-acct-mode="forgot">Forgot your password?</button>' : ''}`;
}

function inner() {
  const st = status();
  if (PROVING) return '<p class="muted">Accounts belong to the real game. Nothing done in the test world is sent to one.</p>';
  if (recoveryCode) {
    return `<div class="acct-recovery" data-acct-recovery>
        <p><b>Write this down before you go on.</b> It is your recovery code: the only way back into your
          account if you forget your password. (The game sends no email, so it can’t send you a reset.)</p>
        <p class="acct-code" data-acct-code-shown>${esc(recoveryCode)}</p>
        <div class="row">
          <button data-acct-copy>Copy it</button>
          <button class="primary" data-acct-recovery-ok>I’ve written it down</button>
        </div>
      </div>`;
  }
  if (!st.signedIn) {
    return `<p class="muted">With an account your save is kept on the game’s server as well as in this browser. Sign in
        at another computer and carry on where you left off — and plan your day and mark deeds done from your
        phone, with the <a href="${esc(boardUrl())}" target="_blank" rel="noopener">Quest Board app</a>. It is free.</p>
      ${formHtml()}`;
  }
  if (st.conflict) {
    return `<div class="acct-choice" data-acct-choice>
        <p>Signed in as <b>${esc(st.email)}</b>. This browser and your account each hold a save.
          <b>Which one do you want to keep?</b> The other is replaced by it.</p>
        <div class="acct-pair">
          ${saveCard('This browser’s save', pair?.local, 'local')}
          ${saveCard('Your account’s save', pair?.remote, 'remote')}
        </div>
        <p class="muted acct-note${note ? ' on' : ''}" data-acct-note>${esc(note)}</p>
        <p class="muted">Nothing is sent to or taken from your account until you choose. If you keep the account’s,
          this browser’s save is set aside first, as the Scribe sets one aside.</p>
        <div class="row"><button class="tr-quiet" data-acct-out>Sign out instead</button></div>
      </div>`;
  }
  if (mode === 'delete') {
    return `<p>Signed in as <b>${esc(st.email)}</b>.</p>
      <p>Delete your account and the save kept in it? Your phone’s board will have nothing to show. The save in
        this browser stays as it is.</p>
      <div class="acct-form">
        <input type="password" data-acct-pass autocomplete="current-password" maxlength="200" placeholder="Your password, to be sure" value="${esc(draft.pass)}" />
        <button class="danger" data-acct-delete${busy ? ' disabled' : ''}>Delete my account</button>
        <button data-acct-mode="in">Keep it</button>
      </div>
      <p class="muted acct-note${note ? ' on' : ''}" data-acct-note>${esc(note)}</p>`;
  }
  return `<p data-acct-line>Signed in as <b>${esc(st.email)}</b>. <span data-acct-state>${stateLine(st)}</span></p>
    <p class="muted">On your phone: open the <a href="${esc(boardUrl())}" target="_blank" rel="noopener" data-acct-app>Quest Board app</a>
      in Safari, tap Share, then “Add to Home Screen”, and sign in with this email. Deeds you set or mark done
      there show up here within half a minute, and the game’s show up there.</p>
    ${
      getVow()
        ? `<label class="scribe-vow"><input type="checkbox" data-acct-vow ${st.vow ? 'checked' : ''} /> Keep my vow in my account too</label>
          <p class="muted">Left out unless ticked: your vow stays in this browser alone.</p>`
        : ''
    }
    <div class="row">
      <button data-acct-out${busy ? ' disabled' : ''}>Sign out</button>
      <button class="tr-quiet" data-acct-mode="delete">Delete my account…</button>
    </div>`;
}

export function accountHtml() {
  return `<div class="sheet-section" data-account>
      <h2>Your Account <span class="sub">your save kept safe, and on your phone</span></h2>
      ${inner()}
    </div>`;
}

export function resetAccount() {
  mode = 'up';
  note = '';
  draft.email = draft.pass = draft.code = '';
  section = null;
  // (a recovery code not yet acknowledged, and a choice still owed, are shown again next time)
}

// one of the account's deeds, with the form's own busy / trouble handling around it
async function attempt(fn) {
  if (busy) return;
  busy = true;
  note = 'One moment… (the server may take a minute to wake)';
  redraw();
  try {
    await fn();
    note = '';
  } catch (err) {
    note = wordsFor(err);
  } finally {
    busy = false;
    if (section?.isConnected) redraw();
  }
}

// what a sign-in found: a choice to make, or the two already level
function linked(out, welcome) {
  draft.pass = draft.code = '';
  pair = out?.choose ?? null;
  if (out?.recovery) recoveryCode = out.recovery;
  if (out?.reloading) return;
  if (!pair) toast(welcome, 'gold');
}

export function bindAccount(body, draw) {
  redraw = draw;
  section = body.querySelector('[data-account]');
  if (!section || PROVING) return;
  const $ = (sel) => section.querySelector(sel);

  // a choice owed from an earlier sitting: the two saves are fetched to be shown
  if (status().conflict && !pair && !busy) {
    choice().then((p) => {
      pair = p;
      if (p && section?.isConnected) redraw();
    });
  }

  for (const [sel, key] of [['[data-acct-email]', 'email'], ['[data-acct-pass]', 'pass'], ['[data-acct-code]', 'code']]) {
    const el = $(sel);
    el?.addEventListener('input', () => (draft[key] = el.value));
    el?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') ($('[data-acct-go]') ?? $('[data-acct-delete]'))?.click();
    });
  }
  for (const btn of section.querySelectorAll('[data-acct-mode]')) {
    btn.addEventListener('click', () => {
      mode = btn.dataset.acctMode;
      note = '';
      draft.pass = '';
      redraw();
    });
  }
  $('[data-acct-go]')?.addEventListener('click', () => {
    const email = draft.email.trim();
    if (!email || !draft.pass || (mode === 'forgot' && !draft.code.trim())) {
      note = mode === 'forgot' ? 'Your email, your recovery code and a new password.' : 'Your email and a password.';
      redraw();
      return;
    }
    if (mode !== 'in' && draft.pass.length < CONFIG.account.passMin) {
      note = `A password needs ${CONFIG.account.passMin} letters or more.`;
      redraw();
      return;
    }
    const pass = draft.pass;
    if (mode === 'up') attempt(async () => linked(await signUp(email, pass), 'Your account is made. Your save is kept in it from now on.'));
    else if (mode === 'in') attempt(async () => linked(await signIn(email, pass), 'Signed in. Your save is kept in your account.'));
    else attempt(async () => linked(await recover(email, draft.code.trim(), pass), 'Your password is set anew.'));
  });

  $('[data-acct-copy]')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(recoveryCode).then(
      () => toast('Recovery code copied. Paste it somewhere safe.', ''),
      () => toast('It could not be copied. Write it down by hand.', 'grim')
    );
  });
  $('[data-acct-recovery-ok]')?.addEventListener('click', () => {
    recoveryCode = null;
    redraw();
  });

  for (const btn of section.querySelectorAll('[data-acct-choose]')) {
    btn.addEventListener('click', () => {
      const which = btn.dataset.acctChoose;
      attempt(async () => {
        await choose(which);
        pair = null;
        if (which === 'local') toast('This browser’s save is now your account’s.', 'gold');
      });
    });
  }

  $('[data-acct-vow]')?.addEventListener('change', (e) => {
    setVowKept(e.target.checked);
    toast(e.target.checked ? 'Your vow is kept in your account too.' : 'Your vow is kept in this browser alone, and is taken out of your account.', '');
  });
  $('[data-acct-out]')?.addEventListener('click', () => {
    attempt(async () => {
      await signOut();
      pair = null;
      mode = 'in';
      toast('Signed out. Your save stays in this browser.', '');
    });
  });
  $('[data-acct-delete]')?.addEventListener('click', () => {
    if (!draft.pass) {
      note = 'Your password, to be sure it is you.';
      redraw();
      return;
    }
    const pass = draft.pass;
    attempt(async () => {
      await deleteAccount(pass);
      draft.pass = '';
      mode = 'up';
      toast('Your account is deleted. Your save stays in this browser.', '');
    });
  });
}

// While the settings are open the line that says how the save stands keeps
// itself current; a change of who is signed in, or a choice newly owed, redraws
// the section (never while a form is being typed in: those states do not change
// under a signed-out player).
let shape = '';
onStatus((st) => {
  const next = `${st.signedIn}|${!!st.conflict}|${st.reloading}`;
  const changed = next !== shape;
  shape = next;
  if (!section?.isConnected || busy) return;
  if (changed) redraw();
  else {
    const line = section.querySelector('[data-acct-state]');
    if (line) line.innerHTML = stateLine(st);
  }
});
