import assert from 'node:assert/strict';
import { archiveCalendar, backupText, calendarRecords, journalFields, vetJournal } from '../../src/journal/journalHistory.js';

const state = {
  quests: {
    daily: { date: '2028-02-28', deeds: [{ text: 'Reading', completed: true, at: 540, mins: 30, where: 'Library' }] },
    ahead: {
      '2028-02-29': [{ text: 'Practice', at: 600, mins: 45 }],
      '2028-03-01': [{ text: 'Running' }],
    },
    unfinished: [{ text: 'Practice', from: '2028-02-29' }, { text: 'Drawing', from: '2028-02-25' }],
  },
  history: [
    { type: 'daily', date: '2028-02-28', questText: 'Reading' },
    { type: 'daily', date: '2028-02-27', questText: 'Cooking' },
    { type: 'weekly', date: '2028-02-27', questText: 'Errands' },
  ],
  misses: [{ date: '2028-02-26', text: 'Swimming' }],
  journalEntries: { '2028-02-29': 'Leap day', '2027-02-29': 'Invalid', '2028-03-01': 3 },
  vow: { text: 'Private' },
};
vetJournal(state);
assert.deepEqual(state.journalEntries, { '2028-02-29': 'Leap day' });
const reflection = { wins: 'Finished the book', lessons: 'Keep notes', intention: 'Read before work' };
assert.deepEqual(journalFields(state.journalEntries['2028-02-29']), { original: 'Leap day' });
assert.deepEqual(journalFields({ lessons: '  ', wins: 2, intention: 'Try again' }), { intention: 'Try again' });
state.journalEntries['2028-02-28'] = reflection;
state.journalEntries['2028-02-27'] = { wins: '   ' };
vetJournal(state);
assert.deepEqual(state.journalEntries, { '2028-02-29': 'Leap day', '2028-02-28': reflection });
archiveCalendar(state, '2028-03-01', ({ at, mins }) => ({ at, mins }));
state.quests.daily.deeds[0].text = 'Changed';
const days = calendarRecords(state);
assert.equal(days.size, 5);
assert.deepEqual(days.get('2028-02-28'), [{ text: 'Reading', completed: true, at: 540, mins: 30, where: 'Library' }]);
assert.deepEqual(days.get('2028-02-29'), [{ text: 'Practice', at: 600, mins: 45, completed: false }]);
assert.deepEqual(days.get('2028-02-27'), [{ text: 'Cooking', completed: true }]);
assert.equal(days.get('2028-02-26')[0].completed, false);
assert.equal(days.get('2028-02-25')[0].text, 'Drawing');
assert.equal(JSON.parse(backupText(state)).journalEntries, undefined);
assert.equal(JSON.parse(backupText(state, { vow: true })).journalEntries, undefined);
const copy = JSON.parse(backupText(state, { journal: true }));
assert.deepEqual(copy.journalEntries, state.journalEntries);
assert.equal(copy.vow, undefined);
console.log('PASS journal dates, calendar rollover, older saves and backup privacy');
