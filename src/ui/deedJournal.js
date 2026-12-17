// Both games use the regular journal while the deed clock and input lock keep running.
let activeDeed = null;

export function setJournalLock(deed) {
  activeDeed = deed;
  const bar = document.querySelector('#menu-bar, #journal-top');
  for (const tab of bar.querySelectorAll('[data-tab]:not([data-tab="journal"])')) {
    tab.classList.toggle('hidden', !!deed);
    tab.disabled = !!deed; // Arrow-key navigation also clicks tabs.
  }
  const back = bar.querySelector('[data-resume]');
  const label = deed ? 'Back to task' : 'Return to the game';
  (back.querySelector('span') || back).textContent = label;
  back.setAttribute('aria-label', label);
  updateJournalHint();
  // A task can end while its editor is still open.
  for (const control of document.querySelectorAll('[data-deed-detail] [data-task-locked]')) {
    control.disabled = false;
    control.removeAttribute('data-task-locked');
  }
}

export function updateJournalHint() {
  const panel = document.getElementById('journal-panel');
  const hint = panel.querySelector('.panel-hint');
  if (!hint) return;
  const vow = panel.querySelector('[data-journal-page="vow"].chosen');
  hint.textContent = (activeDeed ? 'Esc to return to your task' : 'Esc to return to the game')
    + (vow ? ' · the candle keeps burning' : '');
}

export function showJournalOverLock(open) {
  const sheet = document.getElementById('deed-lock');
  sheet.classList.toggle('hidden', open);
  if (open) document.querySelector('[data-journal-page].chosen')?.focus({ preventScroll: true });
  else sheet.querySelector('[data-lock="journal"]')?.focus({ preventScroll: true });
}

export const isLockedDeed = deed => deed === activeDeed;

// Keep the current time slot in place. Other deeds can still be planned normally.
export function protectLockedDeed(detail, deed) {
  if (!isLockedDeed(deed)) return;
  for (const control of detail.querySelectorAll('.cal-move :is(input, select, button), [data-strike], [data-deed-rename], [data-deed-virtue]')) {
    control.disabled = true;
    control.setAttribute('data-task-locked', '');
  }
}
