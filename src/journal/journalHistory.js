// Local calendar dates only. Keep personal writing separate from the quest
// history used for experience, streaks and the Chronicler.
export function isJournalDate(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(day + 'T00:00:00Z');
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === day;
}

// Free-form entries predate the prompts. Keep their text under its own
// label so adding a reflection never assigns old writing to a new prompt.
export function journalFields(entry) {
  if (typeof entry === 'string') return entry.trim() ? { original: entry } : {};
  const fields = {};
  for (const key of ['wins', 'lessons', 'intention', 'original']) {
    const text = entry?.[key];
    if (typeof text === 'string' && text.trim()) fields[key] = text;
  }
  return fields;
}

export function vetJournal(state) {
  for (const [key, valid] of [
    ['journalEntries', value => Object.keys(journalFields(value)).length],
    ['calendarHistory', value => Array.isArray(value) && value.every(q => typeof q?.text === 'string')],
  ]) {
    const record = state[key];
    if (!record || typeof record !== 'object' || Array.isArray(record)) delete state[key];
    else for (const day of Object.keys(record)) {
      if (!isJournalDate(day) || !valid(record[day])) delete record[day];
    }
  }
}

export function archiveCalendar(state, today, deedTime) {
  const { daily, ahead } = state.quests;
  function keep(day, deeds) {
    if (!isJournalDate(day) || day >= today || !deeds?.length) return;
    state.calendarHistory ??= {};
    state.calendarHistory[day] = deeds.map(q => ({
      text: q.text, completed: !!q.completed, ...deedTime(q),
      ...(q.where ? { where: q.where } : {}),
    }));
  }
  keep(daily.date, daily.deeds);
  for (const [day, deeds] of Object.entries(ahead ?? {})) keep(day, deeds);
}

// Pre-archive saves kept outcomes but often dropped the schedule. Never
// combine those records with a full snapshot of the same day.
export function calendarRecords(state) {
  const dates = new Map(Object.entries(state.calendarHistory ?? {}));
  function add(day, text, completed) {
    if (!isJournalDate(day) || state.calendarHistory?.[day] || !text) return;
    if (!dates.has(day)) dates.set(day, []);
    dates.get(day).push({ text, completed });
  }
  for (const h of state.history) if (h.type === 'daily') add(h.date, h.questText, true);
  for (const m of state.misses ?? []) add(m.date, m.text, false);
  for (const u of state.quests.unfinished ?? []) add(u.from, u.text, false);
  return dates;
}

export function backupText(state, { vow = false, journal = false } = {}) {
  const copy = { ...state };
  if (!vow) delete copy.vow;
  if (!journal) delete copy.journalEntries;
  return JSON.stringify(copy, null, 2);
}
