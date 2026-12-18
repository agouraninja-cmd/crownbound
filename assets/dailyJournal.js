import { calendarRecords, isJournalDate, journalFields } from './journalHistory.js';

const prompts = [
  ['wins', 'Wins', 'What went well today?'],
  ['lessons', 'Lessons', 'What did you learn today?'],
  ['intention', 'Intention for tomorrow', 'What will you focus on tomorrow?'],
  ['original', 'Original entry'],
];

function preview(entry) {
  return Object.values(journalFields(entry))[0].trim().slice(0, 90);
}

export function calendarViews(active) {
  return '<span class="cal-views">' + ['Day', 'Week', 'History'].map(label => {
    const view = label.toLowerCase();
    return `<button class="cal-view${active === view ? ' chosen' : ''}" data-cal-view="${view}" aria-pressed="${active === view}">${label}</button>`;
  }).join('') + '</span>';
}

const dateName = (day, weekday) => new Date(day + 'T12:00:00').toLocaleDateString('en-US',
  { weekday, month: weekday ?? 'short', day: 'numeric', year: 'numeric' });

function add(parent, tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

// The same date picker and dated index serve the diary and the read-only
// calendar. Dates are pinned while writing, even if the clock passes midnight.
export function renderDailyJournal(body, { state, today, save, spanLabel, history = false, date, openEntry, switchView }) {
  const records = history ? calendarRecords(state) : new Map();
  const entries = state.journalEntries ?? {};
  const pastDates = () => [...new Set([...records.keys(), ...Object.keys(entries)])]
    .filter(day => day < today).sort().reverse();
  let day = date ?? (history ? pastDates()[0] ?? shift(today, -1) : today);

  function shift(value, delta) {
    const d = new Date(value + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  }

  body.innerHTML = `
    <section class="quest-block day-book" data-day-book="${history ? 'history' : 'entry'}">
      <h2>${history ? 'Calendar history' : 'Daily Journal'}</h2>
      ${history ? calendarViews('history') : ''}
      <div class="book-nav">
        <button data-earlier aria-label="Previous day">Previous day</button>
        <input type="date" min="1000-01-01" max="${today}" aria-label="Choose date">
        <button data-later aria-label="Next day">Next day</button>
        <button data-today>Today</button>
      </div>
      <h3 aria-live="polite"></h3>
      ${history ? '<div class="book-deeds"></div><h4>Daily Journal</h4>' : ''}
      <div class="book-fields"></div>
      ${history ? '<button data-write></button>' : `
        <div class="book-foot"><span role="status"></span><button data-save-entry class="primary">Save entry</button></div>`}
    </section>
    <aside class="quest-block book-index">
      <h2>${history ? 'Past days' : 'Past entries'}</h2>
      <div class="book-list"></div>
    </aside>`;
  const find = selector => body.querySelector(selector);
  const picker = find('input[type=date]');
  const compactDate = document.body.hasAttribute('data-journal-app') && document.createElement('span');
  if (compactDate) {
    compactDate.className = 'book-date';
    picker.before(compactDate);
    compactDate.append(picker);
  }
  const fields = find('.book-fields');
  const list = find('.book-list');
  const status = find('[role=status]');
  const buttons = new Map();

  function showDay(value) {
    if (!isJournalDate(value) || value > today || value < picker.min) {
      picker.value = day;
      return;
    }
    if (history && value === today) return switchView('day');
    buttons.get(day)?.classList.remove('chosen');
    day = value;
    buttons.get(day)?.classList.add('chosen');
    picker.value = day;
    if (compactDate) compactDate.dataset.date = dateName(day, 'short');
    find('[data-earlier]').disabled = day === picker.min;
    find('[data-later]').disabled = find('[data-today]').disabled = day === today;
    find('h3').textContent = (day === today ? 'Today · ' : '') + dateName(day, 'long');
    const entry = journalFields(entries[day]);
    fields.replaceChildren();
    for (const [key, title, hint] of prompts) {
      if (!entry[key] && (history || key === 'original')) continue;
      const section = add(fields, history ? 'div' : 'label', '');
      section.dataset.prompt = key;
      add(section, 'strong', title);
      if (history) {
        add(section, 'p', entry[key]).className = 'book-note';
      } else {
        const editor = add(section, 'textarea', '');
        editor.name = key;
        editor.rows = key === 'original' ? 4 : 2;
        editor.placeholder = hint ?? '';
        editor.value = entry[key] ?? '';
      }
    }
    if (!history) {
      status.textContent = entries[day] ? 'Saved in this world' : 'Saves as you write';
      return;
    }
    if (!entries[day]) add(fields, 'p', 'No entry for this day.');
    const deeds = find('.book-deeds');
    deeds.replaceChildren();
    const tasks = [...(records.get(day) ?? [])].sort((a, b) => (a.at ?? Infinity) - (b.at ?? Infinity));
    if (!tasks.length) add(deeds, 'p', 'No deeds recorded for this day.');
    for (const task of tasks) {
      const row = add(deeds, 'div', '');
      const time = Number.isInteger(task.at) ? spanLabel(task.at, task.mins) : 'Time not recorded';
      add(row, 'small', time + (task.where ? ' · ' + task.where : ''));
      add(row, 'strong', task.text);
      add(row, 'span', task.completed ? 'Completed' : 'Unfinished').className = task.completed ? 'done' : '';
    }
    find('[data-write]').textContent = entries[day] ? 'Edit journal entry' : 'Write journal entry';
  }

  function refreshIndex() {
    const dates = pastDates();
    buttons.clear();
    list.replaceChildren();
    for (const value of dates) {
      const button = add(list, 'button', '');
      add(button, 'strong', dateName(value));
      const n = records.get(value)?.length ?? 0;
      const summary = history ? [n ? n + (n === 1 ? ' deed' : ' deeds') : '', entries[value] && 'Journal entry'].filter(Boolean).join(' · ')
        : preview(entries[value]);
      add(button, 'span', summary);
      button.onclick = () => {
        showDay(value);
        find('.day-book').scrollIntoView({ block: 'nearest' });
      };
      buttons.set(value, button);
    }
    if (!dates.length) add(list, 'p', history ? 'Days with deeds or journal entries will appear here.' : 'Earlier entries will appear here, newest first.');
    buttons.get(day)?.classList.add('chosen');
  }
  refreshIndex();
  picker.onchange = () => showDay(picker.value);
  find('[data-earlier]').onclick = () => showDay(shift(day, -1));
  find('[data-later]').onclick = () => showDay(shift(day, 1));
  find('[data-today]').onclick = () => showDay(today);
  for (const field of [picker, fields]) field.addEventListener('keydown', event => {
    if (event.key !== 'Escape') event.stopPropagation();
  });
  if (history) {
    for (const button of body.querySelectorAll('[data-cal-view]')) button.onclick = () => switchView(button.dataset.calView);
    find('[data-write]').onclick = () => openEntry(day);
  } else {
    function write() {
      const previous = entries[day];
      state.journalEntries = entries;
      const draft = {};
      for (const editor of fields.querySelectorAll('textarea')) draft[editor.name] = editor.value;
      const entry = journalFields(draft);
      if (Object.keys(entry).length) entries[day] = entry;
      else delete entries[day];
      try {
        save();
      } catch {
        if (previous === undefined) delete entries[day];
        else entries[day] = previous;
        status.textContent = 'Could not save. Copy your text before leaving.';
        return;
      }
      status.textContent = entries[day] ? 'Saved in this world' : 'Entry cleared';
      if (day < today && !!previous !== !!entries[day]) {
        // Rebuild only the index so the caret and undo history stay intact.
        refreshIndex();
      } else if (buttons.has(day)) buttons.get(day).lastChild.textContent = preview(entries[day]);
    }
    fields.oninput = find('[data-save-entry]').onclick = write;
  }
  showDay(day);
}
