// Keep records, grades and notes intact. Only clear active selections the
// catalogue can no longer open. Both the mountain and village load old saves.
export function retireCourses(state) {
  const school = state.school;
  if (!school || typeof school !== 'object') return;
  if (school.major === 'religion') {
    school.major = null;
    school.track = 'undecided';
  }
  if (school.minor === 'religion') delete school.minor;
  if (school.phd?.field === 'religion') delete school.phd;
  if (/^rel(101|201|202|203|301|302)-/.test(school.resume?.lesson)) delete school.resume;
}
