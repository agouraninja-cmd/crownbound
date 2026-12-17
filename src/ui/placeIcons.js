// A small ink mark for each place a deed is planned at (2026-12-01): a book for
// the library, a racket for the courts, a roof for home… drawn in code as the
// Map and the wares are — no image files. Chosen by the words of the place; a
// place it does not know gets the waymark (a pennant on a staff). The marks
// are drawn in currentColor, so they take the ink of whatever holds them.

const svg = (body) =>
  `<svg class="place-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

const ICONS = {
  // an open book
  book: svg('<path d="M10 5.5C8 4 5 4 3 4.6v10.2c2-.6 5-.6 7 .9 2-1.5 5-1.5 7-.9V4.6C15 4 12 4 10 5.5z"/><path d="M10 5.5v10.2"/>'),
  // a racket and its ball
  racket: svg('<ellipse cx="8" cy="7.5" rx="4.6" ry="5.4" transform="rotate(-35 8 7.5)"/><path d="M5.4 9.6l5-4.2M5.6 6.2l4.3 3.6"/><path d="M11 11.6l5.2 5.2"/><circle cx="15.6" cy="5" r="1.6"/>'),
  // a bar and its weights
  weight: svg('<path d="M5.5 10h9"/><rect x="2.6" y="6.2" width="2.9" height="7.6" rx="0.8"/><rect x="14.5" y="6.2" width="2.9" height="7.6" rx="0.8"/><path d="M1.6 8.4v3.2M18.4 8.4v3.2"/>'),
  // a roof and a door
  home: svg('<path d="M3 9.4L10 3.5l7 5.9"/><path d="M5 8v8.5h10V8"/><path d="M8.6 16.5v-4.6h2.8v4.6"/>'),
  // a quill
  quill: svg('<path d="M16.5 3.2c-5 .8-8.6 4.6-10 10.2l1 1c5.4-1.6 9.2-5.2 9-11.2z"/><path d="M6.5 13.4L3.4 16.6"/><path d="M9.4 10.8l2.4.3"/>'),
  // a bowl with steam
  bowl: svg('<path d="M3 10.5h14c0 3.4-3 6-7 6s-7-2.6-7-6z"/><path d="M7.5 7.6c-.8-1 .8-1.8 0-3M10.5 7.6c-.8-1 .8-1.8 0-3M13.5 7.6c-.8-1 .8-1.8 0-3"/>'),
  // a tree on a mound
  tree: svg('<path d="M10 17V9.8"/><path d="M10 3c-3 0-4.8 2.4-4.4 4.6-1.6.8-1.6 3.4.6 3.8h7.6c2.2-.4 2.2-3 .6-3.8C14.8 5.4 13 3 10 3z"/><path d="M5 17h10"/>'),
  // a purse
  purse: svg('<path d="M6.4 6.6h7.2"/><path d="M7.6 6.6L6.4 4h7.2l-1.2 2.6"/><path d="M6.4 6.6C3.4 8.6 3 16.4 10 16.4s6.6-7.8 3.6-9.8"/>'),
  // a candle
  candle: svg('<rect x="7.6" y="8.4" width="4.8" height="8.2" rx="0.6"/><path d="M10 8.4V7"/><path d="M10 2.8c1.4 1.6 1.4 3-0 4.2-1.4-1.2-1.4-2.6 0-4.2z"/><path d="M5.4 16.6h9.2"/>'),
  // the waymark: a pennant on a staff
  waymark: svg('<path d="M6 17.4V2.8"/><path d="M6 3.4l9 2.6-9 3z"/><path d="M3.8 17.4h4.4"/>'),
};

// the first whose words appear in the place wins
const BY_WORDS = [
  ['racket', /tennis|court|racket|racquet/],
  ['weight', /gym|weight|lift|fitness|\brec\b|rec center|pool/],
  ['book', /librar|study|class|school|college|campus|lecture|hall\b|lab\b/],
  ['home', /home|house|dorm|room|apartment|flat|bed/],
  ['quill', /desk|office|work|business|computer|laptop/],
  ['bowl', /cafe|café|coffee|kitchen|dining|dinner|lunch|breakfast|restaurant|table/],
  ['purse', /bank|store|shop|market|mall/],
  ['candle', /\b(church|chapel|temple|synagogue|shul|mass)\b/], // (whole words: not massage, biomass or Massachusetts)
  ['tree', /park|outside|outdoor|trail|track|field|wood|walk|run|garden/],
];

export function placeKind(where) {
  const w = String(where ?? '').toLowerCase();
  return BY_WORDS.find(([, re]) => re.test(w))?.[0] ?? 'waymark';
}

export function placeIcon(where) {
  return ICONS[placeKind(where)];
}
