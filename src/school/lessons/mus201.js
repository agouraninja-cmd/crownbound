// MUS 201 — Harmony & Theory. Professor Callum Fairbrother, the Music Room, in
// the Great Theater. Four lessons and the final test; the shape is written at
// the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mus201-1',
    title: 'Triads and seventh chords in a key',
    minutes: 13,
    goals: [
      'Build the seven triads of any major key and name their qualities',
      'Label them with Roman numerals',
      'Build seventh chords and tell the five kinds apart',
    ],
    steps: [
      {
        say: 'Welcome to Harmony. In 101 you built chords one at a time. Now you will build every chord a key has, and name them all at once.',
        board: {
          title: 'Triads and Sevenths in a Key',
          lines: [
            'Stack thirds on every note of the scale',
            'Seven notes give seven triads',
            'Roman numerals name each chord by its degree',
            'Add one more third: seventh chords',
          ],
        },
      },
      { say: 'Here is the idea. Take a major scale. Build a triad on each note, using only the notes of the scale. Each triad ends up with its own quality.' },
      {
        say: 'Do it in C major. Stack thirds on every note, using only white keys. Copy this table down. It is the most useful table in the class.',
        board: {
          title: 'Triads in C major',
          lines: [
            'I   C major (C E G)       IV  F major (F A C)',
            'ii  D minor (D F A)       V   G major (G B D)',
            'iii E minor (E G B)       vi  A minor (A C E)',
            'vii° B diminished (B D F)',
            'Major: I IV V.  Minor: ii iii vi.  Diminished: vii°',
          ],
        },
      },
      { say: 'Capitals mean major, lowercase minor, a small circle diminished. The pattern M m m M M m dim is the same in every major key.' },
      {
        check: {
          ask: 'In D major, which note is the root of the iii chord, and is it major or minor?',
          replies: ['E, minor', 'F♯, minor', 'F♯, major', 'A, major'],
          right: 1,
          why: 'The third note of D major is F♯. The iii chord is always minor: F♯ A C♯, F♯ minor. Major keys always run M m m M M m dim.',
        },
      },
      {
        say: 'Minor keys have their own set. In natural minor, the chords run i, ii°, III, iv, v, VI, VII. Here is A minor, with no sharps or flats.',
        board: {
          title: 'Triads in A minor (natural)',
          lines: [
            'i   A minor (A C E)       iv  D minor (D F A)',
            'ii° B dim (B D F)          v   E minor (E G B)',
            'III C major (C E G)       VI  F major (F A C)',
            'VII G major (G B D)',
            'Harmonic minor raises G to G♯: V becomes E major',
          ],
        },
      },
      { say: 'Why raise the seventh? So the V chord is major and its third, G♯, becomes a leading tone pulling up to A. That is the V to I strength, even in minor.' },
      { say: 'Jazz players read these chords as a language. Hear ii7, V7, Imaj7 and they know the tune. By the end of this class you will too.' },
      { say: 'Name a chord two ways: by letters, like Dm, and by number, like ii. Letters tell a guitarist what to play; the number tells what it does.' },
      { say: 'Quick check on thinking: the same chord can have different numbers in different keys. C major is I in C but IV in G and V in F. Context decides.' },
      { pause: 'Questions on the table of triads? This is the foundation. Make sure the pattern M m m M M m dim is clear.' },
      {
        say: 'Now add a fourth note: another third on top. Each triad becomes a seventh chord. The size of that top third, with the triad, gives five kinds.',
        board: {
          title: 'Seventh chord types (on C)',
          lines: [
            'Major 7th:  M triad + M7    C E G B    Cmaj7',
            'Dominant 7: M triad + m7    C E G B♭   C7',
            'Minor 7th:  m triad + m7    C E♭ G B♭  Cm7',
            'Half-dim:   dim triad + m7  C E♭ G♭ B♭ Cø7',
            'Full-dim:   dim triad + dim7 C E♭ G♭ B♭♭ C°7',
          ],
        },
      },
      {
        say: 'The sevenths fall out too. I and IV are major sevenths, V alone is a dominant seventh, ii, iii and vi are minor sevenths, vii is half-diminished.',
        board: {
          title: 'Sevenths in C major',
          lines: [
            'Imaj7 = Cmaj7  C E G B     ii7 = Dm7  D F A C',
            'iii7 = Em7  E G B D        IVmaj7 = Fmaj7  F A C E',
            'V7 = G7  G B D F           vi7 = Am7  A C E G',
            'viiø7 = Bø7  B D F A',
          ],
        },
      },
      {
        check: {
          ask: 'In C major the V7 chord is G, B, D, F. What kind of seventh chord is it?',
          replies: ['Major seventh', 'Minor seventh', 'Dominant seventh', 'Half-diminished'],
          right: 2,
          why: 'A major triad (G B D) with a minor seventh (F is ten half steps above G) is a dominant seventh. It is the only chord of this type in a major key.',
        },
      },
      { say: 'The dominant seventh has one special job: its tritone, B to F, wants to resolve. B goes up to C and F down to E. That pull is the engine of harmony.' },
      {
        lab: {
          title: 'Stacking thirds at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will build the triads of C major on white keys, and then the sevenths on top of them.',
          steps: [
            {
              do: 'Play C-E-G, then D-F-A, then E-G-B',
              see: 'The first sounds bright. The second and third are softer, darker. All white keys, each chord a step above the last, with a minor third at the bottom.',
            },
            {
              do: 'Play B-D-F',
              see: 'Tight, tense, unsteady. This is the diminished triad on the seventh note. It wants to move, to C major in particular.',
            },
            {
              do: 'Play G-B-D, then add F on top',
              see: 'G major sounds settled. Add the F and it gains an edge, a restless, bluesy tension. The dominant seventh wants to go to C.',
            },
            {
              do: 'Compare Cmaj7 (C-E-G-B) with C7 (C-E-G-B♭)',
              ask: 'Cmaj7 and C7 differ by one note. Which sounds more tense and bluesy?',
              replies: ['Cmaj7, with its B natural', 'C7, with its B♭', 'They sound the same'],
              right: 1,
              why: 'The B♭ in C7 gives it a dominant, bluesy pull. Cmaj7 sounds smooth and dreamy. One half step changes the whole color.',
            },
          ],
          record: 'In your own words: how does a seventh change the feel of a chord?',
          after: 'You have just heard the chord qualities that most popular music and jazz are made of.',
        },
      },
      {
        solve: {
          title: 'Spell a dominant seventh',
          prompt: 'In the key of A major, the V chord is E. Spell the V7 chord: E G♯ B and a minor seventh above E. Type the four letter names in order.',
          answer: 'E G♯ B D',
          accept: ['E G# B D', 'EG#BD', 'e g# b d', 'E7'],
          hints: [
            'E major triad: E, G♯ (four half steps), B (seven half steps).',
            'A minor seventh is ten half steps above E: E up to D.',
          ],
          solution: 'A major has F♯, C♯, G♯, so E major is E G♯ B. Add the minor seventh, ten half steps above E, which is D. V7 in A = E G♯ B D.',
          after: 'E7. The same shape works for any major key: build the V, then add its seventh.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the pattern of triad qualities in a major key, and what a seventh adds to a chord.',
          example: 'I ii iii IV V vi vii° is major, minor, minor, major, major, minor, diminished. A seventh adds one more note, and the V gets a dominant seventh that pulls to I.',
        },
      },
    ],
    recap: [
      'Stack thirds on each note of a major scale and you get M m m M M m dim: I ii iii IV V vi vii°.',
      'Capital Roman numerals mean major, lowercase minor, a circle diminished.',
      'Harmonic minor raises the seventh so V is major and has a leading tone.',
      'Sevenths: maj7, dominant 7, min7, half-diminished and diminished. V7 is the only dominant seventh in a major key.',
    ],
    words: [
      { term: 'diatonic', means: 'built only from the notes of the key' },
      { term: 'Roman numeral', means: 'a number naming a chord by the scale degree of its root' },
      { term: 'seventh chord', means: 'a triad with another third stacked on top, a seventh above the root' },
      { term: 'dominant seventh', means: 'a major triad plus a minor seventh; V7 in a major key' },
      { term: 'half-diminished', means: 'a diminished triad with a minor seventh' },
      { term: 'leading tone', means: 'the seventh scale degree, a half step below the tonic' },
    ],
    homework: {
      deed: 'Spell all seven triads in two major keys',
      how: 'Pick G major and F major. For each, write the scale, then stack thirds on each note using only scale notes, and label each chord (Roman numeral and name). Check every chord has the right quality: M m m M M m dim. Play three of them on a keyboard to confirm.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mus201-2',
    title: 'Chord progressions and cadences',
    minutes: 13,
    goals: [
      'Say what job each chord does: tonic, predominant or dominant',
      'Name the four main cadences',
      'Write the common progressions in any key',
    ],
    steps: [
      {
        say: 'Chords are not random. They move with a purpose, like words in a sentence. Today we look at how, and at where the sentence ends.',
        board: {
          title: 'Progressions and Cadences',
          lines: [
            'Three jobs: tonic, predominant, dominant',
            'Tonic to predominant to dominant to tonic',
            'Cadences: the punctuation of music',
            'Famous progressions in every key',
          ],
        },
      },
      {
        say: 'Chords fall into three groups by job. Tonic is rest. Predominant moves away. Dominant creates tension that must resolve back to rest.',
        board: {
          title: 'Chord function',
          lines: [
            'Tonic (rest):        I, and vi, iii as substitutes',
            'Predominant (move):  ii, IV',
            'Dominant (tension):  V, V7, vii°',
            'The usual flow: Tonic to Predominant to Dominant to Tonic',
          ],
        },
      },
      { say: 'Think of a sentence. Tonic is the subject at home. Predominant is the verb getting going. Dominant is the held breath. Tonic again is the period.' },
      {
        check: {
          ask: 'In C major, which chord is a typical predominant, leading toward the dominant?',
          replies: ['C major (I)', 'G major (V)', 'D minor (ii)', 'B diminished (vii°)'],
          right: 2,
          why: 'D minor (ii) and F major (IV) are the predominants. C is tonic, G and B° are dominant. A ii chord very often leads to V.',
        },
      },
      {
        say: 'A cadence is the way a phrase ends: two chords that work as punctuation. There are four to know. Copy them down.',
        board: {
          title: 'The four cadences',
          lines: [
            'Authentic: V to I (or V7 to I). The full stop.',
            'Half: ends on V. A comma, a question mark.',
            'Plagal: IV to I. The "Amen".',
            'Deceptive: V to vi. A surprise, not the expected I.',
          ],
        },
      },
      { say: 'A perfect authentic cadence has V and I both in root position, with the tonic note on top of the final chord. It feels the most finished of all.' },
      { say: 'The half cadence is the opposite: it stops on V and hangs. The listener expects more. The deceptive one sets up I and then goes to vi instead.' },
      { say: 'In minor, the authentic cadence needs a major V so the leading tone is there. In A minor that is E major, with its G♯, going to A minor.' },
      { say: 'Cadences let you hear a phrase end even in a song you do not know. Listen for them this week and you will start to expect them.' },
      { say: 'A rule of thumb for writing: end every phrase on purpose. Choose the cadence first, then work backward to the chords that lead there.' },
      { pause: 'Questions on the cadences? Say them in your head: full stop, comma, Amen, surprise.' },
      {
        lab: {
          title: 'Cadences at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play the same phrase four times in C major, each ending with a different cadence.',
          steps: [
            {
              do: 'Listen to G7 resolving to C',
              see: 'The tension of G7 dissolves into the calm of C. Everyone in the room hears it as done. That is the authentic cadence, V7 to I.',
            },
            {
              do: 'Listen to the phrase stopping on G',
              see: 'It hangs open, unfinished. You wait for the answer. That is the half cadence, ending on V.',
            },
            {
              do: 'Listen to F resolving to C',
              see: 'A softer, warmer ending, like the last word of a hymn. That is the plagal cadence, IV to I.',
            },
            {
              do: 'Listen to G7 moving to A minor',
              ask: 'G7 sets up C, but A minor arrives instead. What do you hear, and what is it called?',
              replies: ['A surprise: a deceptive cadence', 'A full stop: an authentic cadence', 'A hymn ending: a plagal cadence'],
              right: 0,
              why: 'V to vi sets up a strong expectation of I, and denies it. A minor shares two notes with C major, so it feels close and yet a surprise.',
            },
          ],
          record: 'In your own words: how does it feel when a cadence goes somewhere you did not expect?',
          after: 'Composers play with your expectations all the time. Cadences are where they do it.',
        },
      },
      { say: 'In jazz, ii7 to V7 to Imaj7 is everywhere. The roots fall by fifths: D to G to C. Falling fifths is the strongest motion in harmony.' },
      {
        say: 'Now some progressions you know. I to V to vi to IV is the pop progression behind hundreds of songs. In C it is C, G, Am, F.',
        board: {
          title: 'Famous progressions',
          lines: [
            'Pop:   I - V - vi - IV    (C G Am F)',
            'Fifties: I - vi - IV - V  (C Am F G)',
            'Jazz:  ii7 - V7 - Imaj7   (Dm7 G7 Cmaj7)',
            'Folk/rock: I - IV - V     (C F G)',
          ],
        },
      },
      {
        say: 'The 12-bar blues is a form: a progression with a fixed length, three lines of four bars. Learn the plan once and play along with thousands of songs.',
        board: {
          title: '12-bar blues (in A)',
          lines: [
            'Bars 1-4:  A   A   A   A      (I I I I)',
            'Bars 5-8:  D   D   A   A      (IV IV I I)',
            'Bars 9-12: E   D   A   A      (V IV I I)',
            'The last bar is often E, to turn it around',
          ],
        },
      },
      {
        check: {
          ask: 'A pop song in G uses I, V, vi, IV. What are the chords?',
          replies: ['G, D, Em, C', 'G, C, D, Em', 'G, D, Am, C', 'G, Em, C, D'],
          right: 0,
          why: 'G major: G (I), D (V), Em (vi), C (IV). The vi chord in G major is E minor, the sixth note of the scale, E.',
        },
      },
      {
        solve: {
          title: 'Bar nine of the blues',
          prompt: 'You are playing a 12-bar blues in A. Which chord is played in bar 9? Type the letter.',
          answer: 'E',
          accept: ['E7'],
          hints: [
            'Bars 9 and 10 use V and then IV.',
            'The V chord in A major is the fifth note above A: A B C♯ D E.',
          ],
          solution: 'Bars 1–4 are I, 5–6 IV, 7–8 I, then bar 9 is V. The fifth note of A major is E. So bar 9 is E (often played E7).',
          after: 'E. Every blues in every key has the same plan; only the letters change.',
        },
      },
      {
        explain: {
          ask: 'Explain the three jobs chords do in a key, and give one example of each in C major.',
          look: ['tonic', 'predominant', 'dominant', 'rest', 'tension', 'resolve'],
          model: 'Tonic is rest, like C. Predominant moves away from rest, like F or Dm. Dominant creates tension that resolves back to tonic, like G or G7.',
        },
      },
    ],
    recap: [
      'Chords have jobs: tonic is rest, predominant moves away, dominant is tension. The flow runs T, PD, D, T.',
      'The four cadences: authentic V to I, half ending on V, plagal IV to I, deceptive V to vi.',
      'Pop is I V vi IV; jazz is ii7 V7 Imaj7; the 12-bar blues is a fixed form on I, IV and V.',
      'You can write any of them in any key by counting scale degrees.',
    ],
    words: [
      { term: 'cadence', means: 'the chords that end a phrase, like punctuation' },
      { term: 'tonic', means: 'the chord of rest and home, built on scale degree 1' },
      { term: 'predominant', means: 'a chord, like ii or IV, that moves away from tonic toward the dominant' },
      { term: 'dominant', means: 'V or V7, the chord of tension that resolves to tonic' },
      { term: 'authentic cadence', means: 'V to I, the strongest ending' },
      { term: 'plagal cadence', means: 'IV to I, the "Amen" ending' },
      { term: 'deceptive cadence', means: 'V moving to vi instead of I' },
    ],
    homework: {
      deed: 'Write a four-chord progression in a key and name its cadence',
      how: 'Pick a key (G, D, A or E). Write the I V vi IV progression in it, then the I IV V ending. Play each on a keyboard or guitar. For the end of each, name the cadence (authentic, half, plagal or deceptive) and describe how it feels in one sentence.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mus201-3',
    title: 'Voice leading and part writing',
    minutes: 13,
    goals: [
      'Write a chord in four voices: soprano, alto, tenor, bass',
      'Connect two chords with the smallest motion',
      'Avoid parallel fifths and octaves, and say why',
    ],
    steps: [
      {
        say: 'Knowing the chords is half of harmony. The other half is how each singer in a choir moves from one chord to the next. That is voice leading.',
        board: {
          title: 'Voice Leading and Part Writing',
          lines: [
            'Four voices: soprano, alto, tenor, bass',
            'Each voice is a melody of its own',
            'Smooth motion: common tones, steps',
            'Forbidden: parallel fifths and octaves',
          ],
        },
      },
      { say: 'Picture a four-part choir. Soprano and alto are the high voices, tenor and bass the low. Every chord you hear is four people singing at once.' },
      {
        say: 'A four-part chord has four notes, but a triad has three. So one note is doubled, usually the root. Keep the voices in their comfortable ranges.',
        board: {
          title: 'Four voices, roughly',
          lines: [
            'Soprano: C4 to G5     Alto: G3 to D5',
            'Tenor:   C3 to G4     Bass: E2 to C4',
            'Keep soprano and alto within an octave of each other',
            'Same for alto and tenor. Bass may be further away.',
            'Double the root in a root-position triad',
          ],
        },
      },
      {
        say: 'Here is I to IV in C major, the smooth way. Keep the note the chords share, and move the others by step.',
        board: {
          title: 'I to IV in C: smoothly',
          lines: [
            'I:  S G   A E   T C   B C',
            'IV: S A   A F   T C   B F',
            'Tenor holds C (the common tone)',
            'Soprano G to A, alto E to F: both by step',
            'Bass leaps C to F, and that is fine',
          ],
        },
      },
      {
        check: {
          ask: 'I (C E G) moves to IV (F A C). Which note is shared by both chords?',
          replies: ['E', 'G', 'F', 'C'],
          right: 3,
          why: 'C is in C major (C E G) and in F major (F A C). Keeping the common tone in the same voice gives the smoothest motion.',
        },
      },
      { say: 'Three habits: keep common tones, move the other voices by step, and take the shortest path. Avoid big leaps in the inner voices.' },
      {
        say: 'Now the forbidden thing. Two voices a perfect fifth apart that move together to another perfect fifth are parallel fifths. Octaves too.',
        board: {
          title: 'Parallel fifths and octaves',
          lines: [
            'Bass C, tenor G (a fifth) up to bass D, tenor A: a fifth',
            'The two voices move in lock-step: parallel fifths',
            'It blurs them into one line and costs independence',
            'Fix: contrary motion, or keep a common tone',
          ],
        },
      },
      { say: 'Fifths and octaves are so pure that two voices moving in them fuse into one sound. Four parts begin to sound like two.' },
      { say: 'Contrary motion is the friend of good part writing: when the bass goes up, let the upper voices go down. The lines frame each other.' },
      { say: 'The spacing rule helps too. Keep soprano and alto, and alto and tenor, within an octave. That keeps the chord compact and singable.' },
      { say: 'Singers need to breathe, and every voice needs a melody. If your alto line is the same note six times, rewrite it. Each part should be worth singing.' },
      { pause: 'Questions? Parallel fifths are the first rule everybody breaks. It will not be the last time.' },
      {
        say: 'Now I to V in C. The leading tone B will want to rise to C later. Keep the soprano G as the common tone, and move the others.',
        board: {
          title: 'I to V in C: smoothly',
          lines: [
            'I:  S G   A E   T C   B C',
            'V:  S G   A D   T B   B G',
            'Soprano G stays (the common tone)',
            'Alto E to D, tenor C to B: both by step down',
            'Bass leaps C to G',
          ],
        },
      },
      {
        lab: {
          title: 'Hear the difference at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi plays the right hand as soprano and alto, the left as tenor and bass. Listen to good and bad voice leading.',
          steps: [
            {
              do: 'Listen to I moving to IV with the tenor holding C',
              see: 'Smooth. The chords seem to flow into each other, like one voice passing a line along to the next. Almost nothing leaps.',
            },
            {
              do: 'Listen to the same chords with every voice leaping',
              see: 'Jumpy and awkward. The chords are the same, but each voice hops, and the line has no sense of travel.',
            },
            {
              do: 'Listen to parallel fifths: C and G moving up to D and A',
              see: 'Two lines marching in lock-step, hollow and empty, like an old chant. It is not wrong in every style, but in classical part writing it is forbidden.',
            },
            {
              do: 'Choose the better voice leading',
              ask: 'Moving C major to F major, one version keeps the C. Another moves every voice. Which is better, and why?',
              replies: ['Keep the C: fewer leaps, smoother lines', 'Move every voice: more variety', 'They are equally good'],
              right: 0,
              why: 'Keeping the common tone and moving the rest by step is the core of good voice leading. It gives each voice a singable line.',
            },
          ],
          record: 'In your own words: why do smooth voices sound better than jumpy ones?',
          after: 'Good part writing is good melody in four voices at once.',
        },
      },
      {
        check: {
          ask: 'Two voices a perfect fifth apart both move up a step, to another perfect fifth. What is this?',
          replies: ['Contrary motion', 'Parallel fifths: avoid it', 'A common tone', 'A deceptive cadence'],
          right: 1,
          why: 'Parallel motion from one perfect fifth to another is parallel fifths. Classical part writing avoids it so the voices stay independent.',
        },
      },
      {
        say: 'One more rule. The leading tone usually rises to the tonic, and a chord seventh falls by step. Respect those pulls and the voices sing well.',
      },
      {
        solve: {
          title: 'The common tone',
          prompt: 'Writing I to V in C major, the I chord has soprano G, alto E, tenor C and bass C. The V chord is G B D. Which note does the soprano keep as the common tone? Type the letter.',
          answer: 'G',
          hints: [
            'The I chord is C E G. The V chord is G B D.',
            'Only one note belongs to both chords.',
          ],
          solution: 'C E G and G B D share one note: G. So the soprano holds G, alto E moves to D, tenor C moves to B, and the bass leaps C to G.',
          after: 'G. Spotting the common tone first makes the rest of the chord fall into place.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three habits of smooth voice leading, and the one rule you must not break.',
          example: 'Keep common tones, move by step, move the shortest distance. Do not write parallel fifths or octaves between two voices.',
        },
      },
    ],
    recap: [
      'A four-part chord uses soprano, alto, tenor and bass, with the root usually doubled in a triad.',
      'Smooth voice leading keeps common tones, moves by step and takes the shortest path.',
      'Avoid parallel fifths and octaves: they fuse two voices into one.',
      'Resolve the leading tone up and a chordal seventh down by step.',
    ],
    words: [
      { term: 'voice leading', means: 'how each voice moves from one chord to the next' },
      { term: 'part writing', means: 'writing chords for separate voices, such as soprano, alto, tenor and bass' },
      { term: 'common tone', means: 'a note that belongs to two chords and can stay put' },
      { term: 'parallel fifths', means: 'two voices moving together from one perfect fifth to another' },
      { term: 'contrary motion', means: 'one voice going up while another goes down' },
      { term: 'doubling', means: 'using the same note in two voices of a chord' },
    ],
    homework: {
      deed: 'Write I to IV to V to I in four voices in C major',
      how: 'On staff paper, or a music notation app, write a four-voice progression C, F, G, C. Keep common tones, move other voices by step, and double the root. Check for parallel fifths and octaves between each pair of voices. Play it on a keyboard and listen for smoothness.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mus201-4',
    title: 'Modulation and borrowed chords',
    minutes: 13,
    goals: [
      'Say what a modulation is and how a pivot chord makes it smooth',
      'Name the closely related keys',
      'Hear and label a borrowed chord, and analyze a short progression',
    ],
    steps: [
      {
        say: 'A song can change its home. That is modulation. A song can also borrow a color from another key without leaving. That is a borrowed chord.',
        board: {
          title: 'Modulation and Borrowed Chords',
          lines: [
            'Modulation: moving to a new home key',
            'The pivot chord: belongs to both keys',
            'Closely related keys: one accidental apart',
            'Borrowed chords: color from the parallel minor',
          ],
        },
      },
      { say: 'Why change keys? Variety, lift, drama. A last chorus a step higher than the rest is a modulation you have heard a hundred times.' },
      {
        say: 'The smoothest changes go to a key with a similar signature: the closely related keys. From C major, those are the keys one sharp or flat away.',
        board: {
          title: 'Closely related keys to C major',
          lines: [
            'G major (V): one sharp, up a fifth',
            'F major (IV): one flat, down a fifth',
            'A minor (vi): the relative minor',
            'E minor (iii) and D minor (ii) are close too',
          ],
        },
      },
      {
        say: 'A pivot chord is the bridge. It exists in both keys, so it means one thing in the old key and another in the new. The ear glides across.',
        board: {
          title: 'Pivot chord: C major to G major',
          lines: [
            'C:  I   vi   ii   V7',
            'Pivot: Am is vi in C and ii in G',
            'Am - D7 - G: ii - V7 - I in the new key',
            'The F♯ in D7 tells the ear the key has changed',
          ],
        },
      },
      {
        check: {
          ask: 'Modulating from C major to G major, which chord could be the pivot?',
          replies: ['D major', 'B♭ major', 'A minor', 'F♯ diminished'],
          right: 2,
          why: 'A minor is vi in C major and ii in G major, so it fits both keys. D major and F♯° do not exist in C, and B♭ is in neither.',
        },
      },
      { say: 'The new key is confirmed by a cadence in it. Once you hear V7 to I in G, you are home in G, whatever came before.' },
      { say: 'Not every modulation is smooth. A direct modulation just jumps: the music stops, and starts again a step higher. Pop songs do it for the last chorus.' },
      { say: 'To spot a modulation, watch for a new accidental that keeps coming back. One passing F♯ is decoration; F♯ in every bar is a new key.' },
      { say: 'Back to the same chords: V7 of the new key is the clearest signal. D7 tells the ear G is home, even if a C major chord was home a moment ago.' },
      { pause: 'Questions on pivot chords? The trick is simply to find a chord both keys share.' },
      {
        say: 'Now borrowing. A major key can borrow chords from its parallel minor, the minor key with the same tonic. In C major that means C minor.',
        board: {
          title: 'Borrowed chords in C major',
          lines: [
            'C minor has E♭, A♭ and B♭ where C major has E, A, B',
            'iv  = F minor  (F A♭ C)',
            '♭VI = A♭ major, ♭VII = B♭ major, ♭III = E♭ major',
            'Common ending: ♭VI - ♭VII - I   (A♭ B♭ C)',
          ],
        },
      },
      { say: 'A very common one is iv, the minor four. C, then F minor, then C. The sound is wistful, as if a cloud crosses the sun. Then it clears.' },
      { say: 'Radiohead\'s song Creep has this: G, B, C, then C minor. The C to C minor is the borrowed iv chord, in the key of G. That sad turn is what you hear.' },
      {
        lab: {
          title: 'Modulation and borrowing at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play a short phrase in C, move it into G through a pivot, and then borrow a chord from minor.',
          steps: [
            {
              do: 'Listen to C, Am, D7, G',
              see: 'It starts in C, but when D7 arrives, with its F♯, the ground shifts. G now sounds like home. Am was the pivot: vi in C and ii in G.',
            },
            {
              do: 'Listen to C, F, C',
              see: 'Bright and plain. A major IV chord, with an A natural, makes the usual open, sunny sound.',
            },
            {
              do: 'Listen to C, F minor, C',
              see: 'The A drops to A♭. Same roots, but the mood turns wistful and darker for a moment before returning to C. That is the borrowed iv.',
            },
            {
              do: 'Name the borrowed chord',
              ask: 'In C major, Ravi plays F, then F minor, then C. What is the F minor chord?',
              replies: ['A pivot chord', 'A borrowed iv chord', 'A deceptive cadence'],
              right: 1,
              why: 'F minor is not in C major. It is borrowed from C minor, where it is the iv chord. The A♭ is the note that gives it away.',
            },
          ],
          record: 'In your own words: how does a borrowed minor chord change the mood of a major key?',
          after: 'Borrowing is one of the easiest ways to make a plain song moving.',
        },
      },
      {
        say: 'Last skill: reading it all. Analyzing a piece means writing a Roman numeral under each chord, so you can see the plan. Do it now.',
        board: {
          title: 'Analyzing a short piece in C',
          lines: [
            '| C  | Am | Dm | G7 |',
            '| I  | vi | ii | V7 |',
            '| C  | F  | Fm | C  |',
            '| I  | IV | iv | I  |   (Fm is borrowed)',
          ],
        },
      },
      {
        check: {
          ask: 'In G major, you see the chord progression G, Em, C, D. What are the Roman numerals?',
          replies: ['I, ii, IV, V', 'I, vi, IV, V', 'I, vi, V, IV', 'I, iii, IV, V'],
          right: 1,
          why: 'G major is I, E minor is vi, C is IV and D is V. It is the "fifties" progression, I vi IV V.',
        },
      },
      {
        solve: {
          title: 'The pivot, read in the new key',
          prompt: 'In a modulation from C major to G major, the pivot chord is A minor, which is vi in C. What Roman numeral is A minor in the new key, G major? Type it.',
          answer: 'ii',
          accept: ['II', 'ii chord'],
          hints: [
            'Count the scale of G major: G (1), A (2).',
            'The second note of G is A, and the chord on it is minor: lowercase.',
          ],
          solution: 'G major: G, A, B, C, D, E, F♯. A is the second note, and its triad (A C E) is minor, so the Roman numeral is ii. The same chord is vi in C and ii in G: that is what makes it a pivot.',
          after: 'ii. Then ii to V7 to I confirms the new key. The pivot did its job.',
        },
      },
      {
        explain: {
          ask: 'Explain what a pivot chord does in a modulation, and how a borrowed chord differs from a modulation.',
          look: ['pivot', 'both keys', 'new key', 'borrowed', 'parallel minor', 'stays'],
          model: 'A pivot chord belongs to both keys, so it carries the music into the new key. A borrowed chord comes from the parallel minor but the home key stays the same; no key change.',
        },
      },
    ],
    recap: [
      'A modulation changes the home key. It is smoothest between closely related keys, through a pivot chord.',
      'A pivot chord is in both keys: Am is vi in C and ii in G.',
      'A new key is confirmed by a cadence in it, often ii, V7, I.',
      'A borrowed chord comes from the parallel minor (iv, ♭VI, ♭VII) and colors a key without changing it.',
    ],
    words: [
      { term: 'modulation', means: 'a change of home key within a piece' },
      { term: 'pivot chord', means: 'a chord belonging to both the old key and the new one' },
      { term: 'closely related keys', means: 'keys whose signatures differ by at most one sharp or flat' },
      { term: 'parallel minor', means: 'the minor key with the same tonic, such as C minor for C major' },
      { term: 'borrowed chord', means: 'a chord taken from the parallel key, such as iv in a major key' },
      { term: 'analysis', means: 'labeling the chords of a piece with Roman numerals to see its plan' },
    ],
    homework: {
      deed: 'Analyze the chords of a song you like in Roman numerals',
      how: 'Find the chord chart of a simple song you know (search "song name chords"). Work out its key, then write a Roman numeral under every chord. Mark any chord that is not in the key as borrowed, or a sign of a modulation. Play it on a guitar or keyboard and note what you hear.',
      link: 'https://www.musictheory.net/lessons',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sequence of triad qualities does every major key have, from I to vii?',
    replies: ['Major, minor, minor, major, major, minor, diminished', 'Major, major, minor, minor, major, minor, diminished', 'Major, minor, major, minor, major, minor, diminished', 'Minor, major, major, minor, minor, major, diminished'],
    right: 0,
    why: 'Stacking thirds on a major scale always gives major, minor, minor, major, major, minor, diminished: I ii iii IV V vi vii°.',
  },
  {
    ask: 'In F major, what are the notes of the vi chord, and what is its quality?',
    replies: ['D F A: D minor', 'D F♯ A: D major', 'E G B♭: E minor', 'G B♭ D: G minor'],
    right: 0,
    why: 'F major: F G A B♭ C D E. The sixth note is D, and D F A is minor. The vi chord is always minor.',
  },
  {
    ask: 'A chord is built C, E, G, B♭. What is it called?',
    replies: ['Cmaj7', 'Cm7', 'Cø7', 'C7'],
    right: 3,
    why: 'A major triad with a minor seventh above the root (B♭, ten half steps) is a dominant seventh: C7. Cmaj7 has B natural.',
  },
  {
    ask: 'Which chord is a typical predominant in the key of G major?',
    replies: ['D major (V)', 'C major (IV)', 'G major (I)', 'F♯ diminished (vii°)'],
    right: 1,
    why: 'IV and ii are the predominants. C is IV in G major. D and F♯° are dominant, and G is the tonic.',
  },
  {
    ask: 'A phrase ends on the V chord and stops there, hanging open. Which cadence is this?',
    replies: ['Authentic cadence', 'Plagal cadence', 'Deceptive cadence', 'Half cadence'],
    right: 3,
    why: 'A phrase that ends on V is a half cadence. It sounds like a comma: the phrase expects more.',
  },
  {
    ask: 'In a 12-bar blues in C, which chord plays in bar 5?',
    replies: ['C', 'G', 'F', 'D'],
    right: 2,
    why: 'Bars 1–4 are I, and the second line starts on IV in bar 5. The IV chord of C is F.',
  },
  {
    ask: 'Two voices sing a perfect fifth apart, then both move up one step to another perfect fifth. What is wrong?',
    replies: ['They are parallel fifths, which classical writing avoids', 'Nothing; this is smooth voice leading', 'They hold a common tone', 'The voices cross each other'],
    right: 0,
    why: 'Parallel perfect fifths merge two voices into one sound and break their independence. Contrary motion or a held common tone fixes it.',
  },
  {
    ask: 'Writing C major to G major in four voices, which is the best way for the soprano to move if it sings G?',
    replies: ['Leap down to E', 'Stay on G', 'Leap up to D', 'Move up to A'],
    right: 1,
    why: 'G belongs to both C (C E G) and G (G B D), so it can stay: the common tone. Smooth voice leading keeps common tones.',
  },
  {
    ask: 'A progression moves from C major to G major using the A minor chord as a bridge. What is A minor called here?',
    replies: ['A borrowed chord', 'A deceptive resolution', 'A pivot chord', 'A passing tone'],
    right: 2,
    why: 'A minor is vi in C and ii in G, so it belongs to both keys. A chord shared by the old and new key is a pivot chord.',
  },
  {
    ask: 'In C major the progression C, Fm, C includes a borrowed chord. What is Fm, and where is it borrowed from?',
    replies: ['The ii chord, from D minor', 'The vi chord, from A minor', 'The iv chord, from C minor', 'The V chord, from G major'],
    right: 2,
    why: 'F minor (F A♭ C) is the iv chord of C minor, the parallel minor. The A♭ is not in C major, which makes it a borrowed chord.',
  },
];
