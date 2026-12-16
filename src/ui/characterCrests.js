// Shield marks for the five styles, each in the color of its virtue.
const marks = {
  sword: '<path d="M9 31v-9C9 13 16 8 24 8s15 5 15 14v9l-11 9V27l9-5-13 2-13-2 9 5v13z"/><path d="m21 6 3-3 3 3-3 15zm2 22h2v14h-2z"/>',
  wizard: '<path d="M7 35q5-4 13-5l3-13 12-9-3 11 3 12q6 1 10 5c-8 5-30 5-38-1zm14-7 12 1-1-3-11-1z" fill-rule="evenodd"/><path d="m14 7 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm26 8 1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>',
  artificer: '<path fill-rule="evenodd" d="M20 5h8l1 5 4 2 5-3 5 6-4 4 1 4 5 2-2 8-6-1-3 3v6l-7 2-3-5h-3l-4 5-7-4 2-6-3-3-5 1-1-8 5-2 1-4-3-4 6-5 5 4 3-1zm4 9a10 10 0 1 0 0 20 10 10 0 1 0 0-20zm0 5a5 5 0 1 1 0 10 5 5 0 1 1 0-10z"/>',
  dragic: '<path fill-rule="evenodd" d="M2 24Q24 0 46 24 24 48 2 24zm6 0q16 16 32 0-16-16-32 0zm16-7a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 2q-4 5 0 10 4-5 0-10z"/><path d="m24 3 4 8-4-1-4 1zm0 42-4-8 4 1 4-1zM10 8l7 4-4 2zm28 0-3 6-4-2z"/>',
  meric: '<path d="M24 5Q12 20 24 29 36 20 24 5zM5 16q0 17 17 19Q20 22 5 16zm38 0q0 17-17 19 2-13 17-19zM4 32q7 13 19 7-7-1-19-7zm40 0q-7 13-19 7 7-1 19-7z"/>',
};

export const crest = (id) => `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${marks[id]}</svg>`;
