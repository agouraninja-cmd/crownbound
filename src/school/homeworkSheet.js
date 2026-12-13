// STUB (the tutors' builder's, for its own worktree only): the homework builder writes the real
// src/school/homeworkSheet.js (DESIGN.md §H). These two resolve at once to null, so the tutor sheet
// builds and its benches run. The lead drops this commit at the merge.
export function openHomework({ lessonId, helper = null } = {}) {
  return Promise.resolve(null);
}

export function openPractice({ classId, helper = null } = {}) {
  return Promise.resolve(null);
}
