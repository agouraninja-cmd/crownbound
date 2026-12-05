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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mus201-5',
    title: 'Chords in sharp and flat keys',
    minutes: 12,
    goals: [
      'Build all seven triads in keys that have sharps or flats',
      'Catch the three common spelling mistakes before they reach the page',
      'Check your own work with a three-step test',
    ],
    steps: [
      {
        say: 'Unit one gave you the pattern. Now you make it automatic in keys with sharps and flats, and learn to check yourself. Practice starts here.',
        board: {
          title: 'Beyond C major',
          lines: [
            'Same pattern in every key: M m m M M m dim',
            'The key signature supplies the sharps and flats',
            'Letters first, accidentals second',
            'Three self-checks before you move on',
          ],
        },
      },
      { say: 'Here is the method. First write the scale with its sharps or flats. Then build each triad by skipping every other letter.' },
      {
        say: 'Start with D major. It has two sharps, F♯ and C♯. Copy the table. Every chord uses the notes of the scale, not just the white keys.',
        board: {
          title: 'Triads in D major',
          lines: [
            'D major scale: D E F♯ G A B C♯',
            'I   D (D F♯ A)         IV  G (G B D)',
            'ii  Em (E G B)         V   A (A C♯ E)',
            'iii F♯m (F♯ A C♯)      vi  Bm (B D F♯)',
            'vii° C♯° (C♯ E G)',
          ],
        },
      },
      { say: 'Look at the vii° chord: C♯, E, G. That G is natural, because G is in the key of D. A triad follows the key signature, not the white keys.' },
      {
        check: {
          ask: 'In B♭ major (B♭ C D E♭ F G A), what are the notes of the iii chord?',
          replies: ['D F A, D minor', 'D F♯ A, D major', 'C E♭ G, C minor', 'E♭ G B♭, E♭ major'],
          right: 0,
          why: 'The third note of B♭ major is D. D F A uses only notes of the key, and F is a minor third above D, so the chord is minor.',
        },
      },
      {
        say: 'Flat keys fool the eye. Here is B♭ major, with two flats, B♭ and E♭. Notice how many chords have a flat in them, and how few are obvious.',
        board: {
          title: 'Triads in B♭ major',
          lines: [
            'B♭ major scale: B♭ C D E♭ F G A',
            'I   B♭ (B♭ D F)        IV  E♭ (E♭ G B♭)',
            'ii  Cm (C E♭ G)        V   F (F A C)',
            'iii Dm (D F A)         vi  Gm (G B♭ D)',
            'vii° A° (A C E♭)',
          ],
        },
      },
      { say: 'The ii chord in B♭ is C minor, and its E♭ is not optional. Leave it out and you have written C major, which is not in the key.' },
      { say: 'Three mistakes turn up again and again. One: forgetting an accidental from the key signature. Two: the wrong quality, such as a major iii.' },
      { say: 'Three: the wrong letter, such as D♯ where the key needs E♭. They sound the same, but the chord reads wrongly, and the next player will stumble.' },
      {
        say: 'So check every chord. Use this test each time. It takes ten seconds, and it catches nearly every slip.',
        board: {
          title: 'The three-step check',
          lines: [
            'Step 1: letters skip one: C E G, D F A, B D F',
            'Step 2: every note is in the scale you wrote',
            'Step 3: qualities run M m m M M m dim',
            'Then play it. Your ear is the last check.',
          ],
        },
      },
      {
        check: {
          ask: 'Someone writes the IV chord of A♭ major as D major (D F♯ A). What went wrong?',
          replies: ['Nothing, D is the fourth note', 'It ignores the key: IV is D♭ (D♭ F A♭)', 'It should be minor', 'The root should be E♭'],
          right: 1,
          why: 'A♭ major is A♭ B♭ C D♭ E♭ F G. The fourth note is D♭, so IV is D♭ F A♭. D major is not in the key at all.',
        },
      },
      {
        check: {
          ask: 'In E major (E F♯ G♯ A B C♯ D♯), what are the notes of the vii° chord?',
          replies: ['D F♯ A', 'D♯ F♯ A', 'D♯ F♯ A♯', 'E G♯ B'],
          right: 1,
          why: 'The seventh note is D♯. Skipping letters gives D♯ F♯ A. A is natural in E major. Two minor thirds stacked make a diminished chord.',
        },
      },
      { say: 'Why does spelling matter? A guitarist reading your chart in E♭ expects E♭, not D♯. Correct spelling is a courtesy to the next musician.' },
      { say: 'Keys with many flats or sharps are common for horn players and jazz. Guitar and piano songs lean toward C, G, D, A and E. Know both.' },
      { pause: 'Questions? If any accidental is unclear, say the scale out loud with its sharps or flats before you build a single chord.' },
      {
        lab: {
          title: 'The same progression in two keys',
          at: 1,
          intro: 'Come to the piano. Ravi will play I, IV, V, I in D major and then in B♭ major, so you can hear that the pattern never changes.',
          steps: [
            {
              do: 'Play the chords D, G, A, D',
              see: 'Bright and open, just like C, F, G, C but higher. The intervals are the same, so the progression sounds the same in every key.',
            },
            {
              do: 'Play the chords B♭, E♭, F, B♭',
              see: 'The keys under your fingers change, but the sound pattern does not. It is warm, settled and closes with a full stop, just as before.',
            },
            {
              do: 'Play C minor, then C major',
              ask: 'Which one belongs to B♭ major as its ii chord?',
              replies: ['C major', 'C minor'],
              right: 1,
              why: 'The ii chord of a major key is minor. C minor uses E♭, which is in B♭ major. C major would need E natural, which is not in the key.',
            },
          ],
          record: 'In your own words: why does the progression sound the same in D and in B♭?',
          after: 'Now you know it by ear and by eye. Every key is the same shape wearing a different starting note.',
        },
      },
      { say: 'Now one on your own. Remember: letters first, accidentals second, and run the check when you finish.' },
      {
        solve: {
          title: 'Spell a V7 in a flat key',
          prompt: 'In B♭ major the V chord is F major. Spell the V7 chord: F major plus a minor seventh above F. Type the four letter names in order.',
          answer: 'F A C E♭',
          accept: ['F A C Eb', 'FACEb', 'F A C E flat', 'F7'],
          hints: [
            'V of B♭ is F. F major is F A C.',
            'A minor seventh is ten half steps above F, which is E♭.',
          ],
          solution: 'B♭ major has B♭ and E♭. V is F, so F major is F A C. Ten half steps above F is E♭. V7 in B♭ is F A C E♭.',
          after: 'F7. It resolves to B♭, with E♭ falling to D.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three-step check you will use on every chord you spell.',
          example: 'Letters skip one, every note is in the scale, and the qualities run M m m M M m dim. Then I play it to hear if it is right.',
        },
      },
    ],
    recap: [
      'The pattern M m m M M m dim is the same in every major key; the key signature supplies the accidentals.',
      'Letters first, accidentals second: skip every other letter, then apply the key.',
      'Common slips: a forgotten accidental, a wrong quality, a wrong letter such as D♯ for E♭.',
      'Check every chord: letters skip, notes belong to the scale, qualities fit the pattern. Then play it.',
    ],
    words: [
      { term: 'key signature', means: 'the sharps or flats written at the start that apply to a whole piece' },
      { term: 'accidental', means: 'a sharp, flat or natural added to a note' },
      { term: 'enharmonic', means: 'two spellings for the same pitch, such as D♯ and E♭' },
      { term: 'quality', means: 'whether a chord is major, minor or diminished' },
    ],
    homework: {
      deed: 'Spell the triads of E♭ major and A major, then check them',
      how: 'Write each scale first with its key signature (E♭ has three flats, A has three sharps). Build all seven triads in each, label each with its Roman numeral and name, and run the three-step check. Play I, IV, V, I in both keys on a keyboard or guitar. Photograph the page.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mus201-6',
    title: 'Inversions and walking bass lines',
    minutes: 12,
    goals: [
      'Name a triad’s inversion from its bass note',
      'Write and read slash chords and the figures 6 and 6/4',
      'Use inversions to make a smooth bass line',
    ],
    steps: [
      {
        say: 'So far every chord had its root at the bottom. Today the bottom note changes. Same chord, new bass, new character.',
        board: {
          title: 'Inversions',
          lines: [
            'Root position: the root is the lowest note',
            'First inversion: the third is lowest',
            'Second inversion: the fifth is lowest',
            'Slash chords: C/E is C major over an E',
          ],
        },
      },
      { say: 'An inversion does not change the chord’s name. C, E, G is C major however you stack it. Only the lowest note, the bass, decides the inversion.' },
      {
        say: 'Here is C major three ways. Copy it down, including the figures. They are shorthand that musicians have used for centuries.',
        board: {
          title: 'C major, three ways',
          lines: [
            'Root position:    C E G, bass C, written C',
            'First inversion:  E G C, bass E, written C/E',
            'Second inversion: G C E, bass G, written C/G',
            'Figures: 6 means first inversion, 6/4 second',
          ],
        },
      },
      { say: 'Why 6 and 6/4? The figures name the intervals above the bass. Over E you find a sixth (C). Over G you find a fourth (C) and a sixth (E).' },
      { say: 'Each position has its own feel. Root position is solid. First inversion is lighter and moves along. Second inversion is unsettled and leans.' },
      {
        check: {
          ask: 'A chord is spelled E, G, C with E as the lowest note. Which chord and inversion is it?',
          replies: ['C major, first inversion, C/E', 'C major, second inversion, C/G', 'E minor, root position', 'C major, root position'],
          right: 0,
          why: 'E, G and C make C major. The lowest note, E, is the third of the chord, so it is first inversion. It is written C/E, or figured 6.',
        },
      },
      {
        say: 'Inversions earn their keep in bass lines. Here is a popular way to play the Canon’s chords in D, with each chord chosen to make the bass step.',
        board: {
          title: 'A bass that walks',
          lines: [
            'D    A/C♯  Bm   F♯m/A  G    D/F♯  G    A',
            'I    V6    vi   iii6   IV   I6    IV   V',
            'Bass: D  C♯  B  A  G  F♯  G  A',
            'Every bass note moves by step',
          ],
        },
      },
      { say: 'Compare the root-position bass: D, A, B, F♯, G, D, G, A. It leaps. The inversions turn the same chords into a smooth, singing line.' },
      { say: 'The pattern is everywhere in pop and folk, because a stepwise bass feels natural to sing along with. Listen for it on the radio this week.' },
      {
        say: 'One more figure: the cadential 6/4. A tonic chord in second inversion often comes right before V. Its bass is already the dominant note.',
        board: {
          title: 'The cadential six-four',
          lines: [
            '| C/G   | G7  | C |',
            '| I 6/4 | V7  | I |',
            'The bass sits on G through the first two chords',
            'Then it falls to C: a perfect authentic cadence',
          ],
        },
      },
      { say: 'Remember the rule from unit one: a perfect authentic cadence needs V and I in root position. Inversions belong in the middle of phrases.' },
      { say: 'A common mistake: calling a chord by its bass note. C/E is not an E chord. The letter before the slash is the chord; the one after is the bass.' },
      {
        check: {
          ask: 'Ravi plays G, D/F♯, Em in G major. Why is the middle chord D/F♯ and not plain D?',
          replies: ['It makes the bass step down: G, F♯, E', 'It turns D into an F♯ minor chord', 'It makes a deceptive cadence', 'It puts the chord in second inversion'],
          right: 0,
          why: 'D/F♯ is D major in first inversion. The bass walks down G, F♯, E by step. The chord is still D major.',
        },
      },
      {
        check: {
          ask: 'What is the bass note of A/C♯, and which inversion is it?',
          replies: ['A, root position', 'C♯, first inversion', 'E, second inversion', 'C♯, second inversion'],
          right: 1,
          why: 'A major is A C♯ E. The note after the slash, C♯, is the third of the chord, so the chord is in first inversion.',
        },
      },
      { pause: 'Questions on slash chords or figures? Tip: play the bass line alone first. If it sings as a melody, the inversions are doing their job.' },
      {
        lab: {
          title: 'One chord, three basses',
          at: 1,
          intro: 'Come to the piano. Ravi will play the same chord with three different bass notes, and then a walking bass.',
          steps: [
            {
              do: 'Play C E G, then E G C, then G C E',
              see: 'Same three notes. The first is solid, the second lighter, the third unsettled, as if it were waiting for something to follow.',
            },
            {
              do: 'Play C, then G/B, then Am with the left hand',
              see: 'The bass walks down C, B, A. With G/B in the middle the line is smooth, where plain G would make it leap.',
            },
            {
              do: 'Play D, then A/C♯, then Bm',
              ask: 'What does the bass play in this walking line?',
              replies: ['D, C♯, B', 'D, A, B', 'D, F♯, B'],
              right: 0,
              why: 'The bass plays D, then C♯ (the third of A/C♯), then B. Each note steps down by one, so the line is smooth.',
            },
          ],
          record: 'In your own words: how does an inversion change a chord, and how does it help a bass line?',
          after: 'You have just heard why arrangers love inversions.',
        },
      },
      { say: 'Now name one yourself. Work out the chord first, then the lowest note.' },
      {
        solve: {
          title: 'Name the slash chord',
          prompt: 'A chord has the notes F, A and C, with C as the lowest note. Write it as a slash chord: the chord name, a slash, then the bass note.',
          answer: 'F/C',
          accept: ['F over C'],
          hints: [
            'F, A and C make an F major chord.',
            'C is the fifth of F, so the chord is in second inversion.',
          ],
          solution: 'F, A and C is F major. The lowest note, C, is the fifth of the chord, so it is second inversion: F/C, figured 6/4.',
          after: 'F/C. The letter names the chord; the slash names the bass.',
        },
      },
      {
        explain: {
          ask: 'Explain what an inversion is, and how you would use one to smooth out a bass line.',
          look: ['bass', 'lowest', 'third', 'fifth', 'step', 'smooth'],
          model: 'An inversion puts a chord note other than the root in the bass. The chord stays the same. I use one when it lets the bass move by step instead of leaping.',
        },
      },
    ],
    recap: [
      'An inversion is decided only by the lowest note: root, third (first inversion) or fifth (second inversion).',
      'Slash chords name the chord and the bass: C/E. Figures 6 and 6/4 mean first and second inversion.',
      'Inversions let a bass line walk by step instead of leaping.',
      'A perfect authentic cadence needs root-position V and I; a cadential 6/4 comes just before V.',
    ],
    words: [
      { term: 'inversion', means: 'a chord with a note other than the root in the bass' },
      { term: 'root position', means: 'a chord with its root as the lowest note' },
      { term: 'slash chord', means: 'a chord symbol with a bass note after the slash, such as C/E' },
      { term: 'figured bass', means: 'numbers like 6 and 6/4 written under a bass note to show the chord' },
      { term: 'bass line', means: 'the melody of the lowest notes in the music' },
      { term: 'cadential 6/4', means: 'a tonic chord in second inversion that comes just before V at a cadence' },
    ],
    homework: {
      deed: 'Find the inversions in a chord chart and hear the difference',
      how: 'Search for a chord chart that has slash chords (many pop and folk charts do), or use the Canon’s chords in D. For each chord write its bass note and name its inversion. Then play the chart twice on a keyboard or guitar: once with plain root-position chords and once with the slash bass notes. Write one sentence on what changed.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mus201-7',
    title: 'Sevenths at work: ii–V–I and falling fifths',
    minutes: 12,
    goals: [
      'Use the falling-fifths progression vi–ii–V–I',
      'Follow the guide tones through ii7–V7–Imaj7',
      'Resolve a dominant seventh correctly',
    ],
    steps: [
      {
        say: 'In unit one you built seventh chords. Now you use them to move: the progressions that drive jazz, pop and gospel.',
        board: {
          title: 'Sevenths at work',
          lines: [
            'Roots that fall by a fifth pull hardest',
            'vi–ii–V–I, and the jazz ii7–V7–Imaj7',
            'Guide tones: the third and the seventh',
            'Resolve: the seventh falls, the leading tone rises',
          ],
        },
      },
      { say: 'Look at the roots of Am, Dm, G, C. A to D is a fifth down. D to G is a fifth down. G to C is a fifth down. Each root falls a fifth.' },
      {
        say: 'This is the falling-fifths progression. Copy it down in letters, in numerals and with sevenths. It is one of the strongest paths in harmony.',
        board: {
          title: 'Falling fifths in C',
          lines: [
            'vi     ii     V      I',
            'Am     Dm     G      C',
            'Am7    Dm7    G7     Cmaj7',
            'Roots: A D G C, each a fifth below the last',
            'Longer: Em Am Dm G C (iii vi ii V I)',
          ],
        },
      },
      { say: 'Why does it pull? Each root is the dominant note of the next chord. A is V of D, D is V of G, and G is V of C. It is a ladder down to home.' },
      { say: 'Now the jazz favorite: ii7, V7, Imaj7. In C that is Dm7, G7, Cmaj7. Hear these three in a row and you have heard the most common move in jazz.' },
      {
        check: {
          ask: 'In C major, vi–ii–V–I is Am, Dm, G, C. How do the roots move?',
          replies: ['Each falls a fifth', 'Each rises a third', 'Each falls a step', 'Each rises a second'],
          right: 0,
          why: 'A to D, D to G and G to C each drop a perfect fifth (or rise a fourth). Falling fifths are the strongest root motion in harmony.',
        },
      },
      {
        say: 'Now a trick every jazz player knows: guide tones. These are the third and the seventh of each chord. They tell you what the chord is.',
        board: {
          title: 'Guide tones in ii7–V7–Imaj7',
          lines: [
            'Dm7: third F, seventh C',
            'G7: third B, seventh F',
            'Cmaj7: third E, seventh B',
            'Thirds: F, B, E',
            'Sevenths: C, F, B',
          ],
        },
      },
      { say: 'The third of Dm7, F, becomes the seventh of G7. The third of G7, B, becomes the seventh of Cmaj7. One guide tone holds; one slides.' },
      { say: 'The sliding guide tones move by half step: C down to B, and F down to E. A single line through the thirds and sevenths traces the whole progression.' },
      {
        say: 'Now how to resolve a dominant seventh. The seventh falls by step. The leading tone, the third, rises to the tonic. Copy this.',
        board: {
          title: 'Resolving G7 to C',
          lines: [
            'B (the leading tone) rises to C',
            'F (the seventh) falls to E',
            'D steps to C or E',
            'G (the bass) leaps to C',
            'The tonic may lose its fifth: that is fine',
          ],
        },
      },
      { say: 'A full G7 has four notes, but the C chord after it often has three. A tonic missing its fifth is normal and sounds fine. Do not worry about it.' },
      { say: 'Practice tip: always start by finding the guide tones. If you know the third and seventh, the other two notes are easy to fill in.' },
      {
        check: {
          ask: 'In C major, which two notes do Dm7 (D F A C) and G7 (G B D F) share?',
          replies: ['D and F', 'F and A', 'D and G', 'C and B'],
          right: 0,
          why: 'Dm7 is D F A C and G7 is G B D F. Only D and F appear in both. Shared notes make the move feel smooth.',
        },
      },
      {
        check: {
          ask: 'G7 resolves to C. What should the seventh of G7, the note F, do?',
          replies: ['Fall by step to E', 'Rise by step to G', 'Stay on F', 'Leap up to A'],
          right: 0,
          why: 'The seventh of a dominant chord wants to fall by step. F falls to E, which is the third of the C chord.',
        },
      },
      { pause: 'Questions? The big idea: roots fall by fifths, and the third and seventh of each chord become the seventh and third of the next.' },
      {
        lab: {
          title: 'ii–V–I and guide tones',
          at: 1,
          intro: 'Come to the piano. Ravi will play ii7, V7, Imaj7, then a guide-tone line on top, then the falling fifths.',
          steps: [
            {
              do: 'Play Dm7, G7, Cmaj7 in a row',
              see: 'Each chord leans into the next, and the last settles like a full stop with a soft glow. This is the sound of jazz harmony.',
            },
            {
              do: 'Play the line F, F, E on top of the chords',
              see: 'The top note stays put, then drops by a half step as the chords land. The movement is tiny and the effect is huge.',
            },
            {
              do: 'Play Am, Dm, G, C',
              ask: 'Which root motion do you hear?',
              replies: ['Falling fifths', 'Rising steps', 'Falling thirds'],
              right: 0,
              why: 'The roots A, D, G, C each fall a fifth. It feels like stepping down a ladder, and each chord sounds as if it must go to the next.',
            },
          ],
          record: 'In your own words: how does the line F, F, E tie the three chords together?',
          after: 'That tiny line is how jazz musicians find their way through a tune.',
        },
      },
      { say: 'Now spell one yourself, in a flat key. Build the triad, then add the seventh.' },
      {
        solve: {
          title: 'Spell ii7 in B♭ major',
          prompt: 'In B♭ major the ii chord is C minor. Spell the ii7 chord: C minor plus a minor seventh above C. Type the four letter names in order.',
          answer: 'C E♭ G B♭',
          accept: ['C Eb G Bb', 'CEbGBb', 'Cm7'],
          hints: [
            'C minor is C, E♭, G.',
            'A minor seventh is ten half steps above C, which is B♭.',
          ],
          solution: 'C minor is C E♭ G. The minor seventh, ten half steps above C, is B♭. So ii7 in B♭ is Cm7: C E♭ G B♭.',
          after: 'Cm7. Next comes F7, then B♭maj7.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why the ii–V–I pulls so strongly, and what a guide tone is.',
          example: 'Each root falls a fifth, so each chord leads to the next. The guide tones, the third and seventh, glide by half steps or hold, so the line is smooth.',
        },
      },
    ],
    recap: [
      'Roots that fall a fifth give the strongest progressions: vi–ii–V–I and ii–V–I.',
      'ii7–V7–Imaj7 is the central move in jazz: Dm7, G7, Cmaj7 in C.',
      'Guide tones are the third and seventh. The third of one chord becomes the seventh of the next.',
      'Resolve V7: the seventh falls by step, the leading tone rises, and the tonic may lose its fifth.',
    ],
    words: [
      { term: 'falling fifths', means: 'chords whose roots each drop a perfect fifth, the strongest root motion' },
      { term: 'ii–V–I', means: 'the three-chord move that is the backbone of jazz harmony' },
      { term: 'guide tones', means: 'the third and seventh of a chord, which define its sound' },
      { term: 'resolution', means: 'the movement of a tense note or chord to a stable one' },
      { term: 'root motion', means: 'how the roots of successive chords move' },
    ],
    homework: {
      deed: 'Play ii7–V7–Imaj7 in three keys and mark the guide tones',
      how: 'On a keyboard or guitar play ii7, V7 and Imaj7 in C (Dm7, G7, Cmaj7), F (Gm7, C7, Fmaj7) and B♭ (Cm7, F7, B♭maj7). Write each chord’s notes and mark the thirds and sevenths. Record one clip on your phone and note which guide tones moved by half step.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mus201-8',
    title: 'Analysis practice: reading unfamiliar chords',
    minutes: 12,
    goals: [
      'Analyze an unfamiliar progression step by step',
      'Tell a borrowed chord from a key change',
      'Say when a progression can be read in two keys',
    ],
    steps: [
      {
        say: 'Analysis is a skill like reading music. A pro looks at a chart and sees the plan in seconds. You get there by doing it, one step at a time.',
        board: {
          title: 'Analysis, step by step',
          lines: [
            'Step 1: find the key',
            'Step 2: write a numeral under every chord',
            'Step 3: mark each chord’s job: T, P or D',
            'Step 4: circle anything outside the key',
          ],
        },
      },
      { say: 'Step one, the key. Look at the last chord, the first chord and any chord that ends a phrase. If a key signature is given, use it.' },
      {
        say: 'Case one is a pattern you will meet again and again. It is the chord progression of Pachelbel’s Canon, written here in D major.',
        board: {
          title: 'Case 1: the Canon’s pattern in D',
          lines: [
            '| D  | A  | Bm  | F♯m |',
            '| I  | V  | vi  | iii |',
            '| G  | D  | G   | A   |',
            '| IV | I  | IV  | V   |',
            'Every chord is in the key: nothing to circle',
          ],
        },
      },
      { say: 'Every chord belongs to D major: D, A, Bm, F♯m, G. Nothing is outside, so the analysis is clean. Not every chart is this tidy.' },
      {
        say: 'Case two has a stranger. Four chords, one of them outside the key. Find it with step four, circle anything outside.',
        board: {
          title: 'Case 2: a circled chord',
          lines: [
            '| D | C    | G  | D |',
            '| I | ♭VII | IV | I |',
            'C major is not in D major: D major has C♯',
            'It is borrowed from D minor, where C is ♭VII',
            'Same home key all along: no modulation',
          ],
        },
      },
      { say: 'D, C, G, D. The C chord has a C natural, but D major has C sharp. It is borrowed from the parallel minor. The chart ends back on D.' },
      { say: 'How do you tell a borrowed chord from a modulation? Borrowing is brief, often one chord. A modulation brings a cadence in the new key and stays there.' },
      {
        check: {
          ask: 'In G major the chords are Em, C, G, D. What are the Roman numerals?',
          replies: ['vi, IV, I, V', 'ii, V, I, IV', 'vi, IV, I, ii', 'iii, IV, I, V'],
          right: 0,
          why: 'In G major, E minor is vi, C is IV, G is I and D is V. The loop vi, IV, I, V is extremely common.',
        },
      },
      {
        say: 'Case three is the tricky one. The same four chords can be read in two keys. Neither reading is wrong. The ear decides which chord is home.',
        board: {
          title: 'Case 3: one loop, two keys',
          lines: [
            '| Am | F   | C   | G   |',
            'In C major:  vi   IV   I    V',
            'In A minor:  i    ♭VI  ♭III ♭VII',
            'The key is where the music feels at rest',
            'Listen to the start, the end and the bass',
          ],
        },
      },
      { say: 'Start on Am and the loop feels minor. End on C and it feels major. When a loop could be either, look at where it rests and what the melody lands on.' },
      { say: 'Step three, function. Under each numeral write T, P or D: tonic, predominant or dominant. It shows the sentence the chords are saying.' },
      {
        check: {
          ask: 'A song in G major has one F major chord in the chorus, and the next chords return to G. What is it?',
          replies: ['Borrowing: F is ♭VII, from G minor', 'A modulation to F major', 'A pivot chord', 'A deceptive cadence'],
          right: 0,
          why: 'G major has F♯, so F natural is outside the key. One chord that returns to G is borrowed, ♭VII from G minor. A modulation would stay and cadence in a new key.',
        },
      },
      { say: 'A common mistake is naming the key from the first chord alone. A chart can begin on vi, like Am above. Check where it lands before you decide.' },
      { pause: 'Questions on the four steps? Say them to yourself: key, numerals, function, circle the strangers.' },
      {
        lab: {
          title: 'Where is home?',
          at: 1,
          intro: 'Come to the piano. Ravi will play the same four chords with two different endings, so you can hear where home is.',
          steps: [
            {
              do: 'Play Am, F, C, G, then end on C',
              see: 'Ending on C sounds finished and bright. C major is home, and the loop reads vi, IV, I, V.',
            },
            {
              do: 'Play Am, F, C, G, then end on Am',
              see: 'Ending on Am sounds darker, and just as finished. Now A minor is home, and the chords read i, ♭VI, ♭III, ♭VII.',
            },
            {
              do: 'Play D, C, G, D',
              ask: 'Which chord is borrowed from outside D major?',
              replies: ['D', 'C', 'G'],
              right: 1,
              why: 'Home is D major, where the song ends. The C chord has a C natural, which D major does not have, so it is borrowed from D minor. G is just IV.',
            },
          ],
          record: 'In your own words: how does the ending change what the loop means?',
          after: 'The notes did not change, only where you rest. That is what key means.',
        },
      },
      { say: 'Your turn. Use the steps: key first, then a numeral for each chord.' },
      {
        solve: {
          title: 'Name the numerals in A major',
          prompt: 'A song in A major uses the chords A, F♯m, D, E. Write the Roman numerals in order, separated by spaces.',
          answer: 'I vi IV V',
          accept: ['I-vi-IV-V', 'I, vi, IV, V'],
          hints: [
            'A major is A B C♯ D E F♯ G♯. F♯ is the sixth note.',
            'D is the fourth note and E is the fifth.',
          ],
          solution: 'A is I. F♯ minor is on the sixth note, so vi. D is on the fourth, IV. E is on the fifth, V. The answer is I vi IV V.',
          after: 'I vi IV V. The same loop you met in C and G, in a new key.',
        },
      },
      {
        explain: {
          ask: 'Explain how you tell a borrowed chord from a modulation, and how you find the key of a chord loop.',
          look: ['borrowed', 'one chord', 'cadence', 'new key', 'rest', 'home'],
          model: 'A borrowed chord is one chord from the parallel key while home stays. A modulation brings a cadence and stays in a new key. For a loop, the key is the chord where it rests.',
        },
      },
    ],
    recap: [
      'Analyze in four steps: find the key, write numerals, mark each job (T, P or D), circle strangers.',
      'A borrowed chord is brief and the home key stays; a modulation cadences in the new key and stays.',
      'A loop can read in two keys, such as Am F C G in C major or A minor. Where it rests decides.',
      'The key is not the first chord. Check where the music lands.',
    ],
    words: [
      { term: 'key center', means: 'the note and chord that feel like home' },
      { term: 'function', means: 'a chord’s job: tonic, predominant or dominant' },
      { term: 'borrowed chord', means: 'a chord taken from the parallel key, such as ♭VII in a major key' },
      { term: '♭VII', means: 'the major chord built a whole step below the tonic' },
      { term: 'analysis', means: 'labeling a piece’s chords with numerals and functions to see its plan' },
    ],
    homework: {
      deed: 'Analyze two songs and compare their chord patterns',
      how: 'Pick two songs you love and find their chord charts. For the verse and chorus of each, work through the four steps: key, numerals, function, circled chords. Write the numerals under the chords. Note which song borrows a chord, and which ends its chorus on V. Write two sentences comparing them.',
      link: 'https://www.musictheory.net/lessons',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mus201-9',
    title: 'Lead sheets, Nashville numbers and transposing',
    minutes: 12,
    goals: [
      'Read a lead sheet and a chord chart',
      'Write a chart in Nashville numbers',
      'Transpose a song to suit a singer',
    ],
    steps: [
      {
        say: 'Now we go to work. Working musicians do not read fat scores. They read one-page charts, and they change keys on the spot. Let us learn how.',
        board: {
          title: 'Charts at work',
          lines: [
            'A lead sheet: melody, chords and words on one page',
            'A chord chart: just chords and bar lines',
            'Nashville numbers: a chart that works in any key',
            'Transposing: the same song in a new key',
          ],
        },
      },
      { say: 'Here is a gig. A singer has booked you for a coffeehouse set. She sends a chart and a text: "Can we do it lower? The chorus is too high for me."' },
      { say: 'That request is everyday. Singers change keys all the time, and the accompanist is expected to handle it without fuss. Here is how.' },
      {
        say: 'First, what you were sent. A chord chart gives the key, the tempo and the chords, one box a bar. A lead sheet adds the tune and the words.',
        board: {
          title: 'A chord chart',
          lines: [
            'Key: G     Tempo: 90     Time: 4/4',
            '| G  | Em | C  | D  |',
            '| G  | Em | C  | D  |',
            'Letters say what to play',
            'A lead sheet adds the tune and the words above',
          ],
        },
      },
      { say: 'The second tool is the Nashville number system. Each chord is its scale degree as a number, so the chart works in any key. Minor chords get a dash.' },
      {
        say: 'This is your Roman numerals in plain digits. It is easy to write by hand, and a bandleader can call out any key and everyone follows.',
        board: {
          title: 'Nashville numbers',
          lines: [
            'Key of G:    G    Em    C    D',
            'Numbers:     1    6-    4    5',
            'Key of F:    F    Dm    B♭   C',
            'Same numbers: 1   6-    4    5',
            'Call the key, read the numbers',
          ],
        },
      },
      { say: 'The system grew up among studio players in Nashville, who had to play a song in whatever key the singer picked. It spread widely.' },
      { say: 'To transpose, move every chord the same interval. Down a whole step, G becomes F, Em Dm, C B♭, and D becomes C. The numbers never change.' },
      {
        check: {
          ask: 'A song in C goes C, F, G, Am. What is it in Nashville numbers?',
          replies: ['1 4 5 6-', '1 5 4 6-', '1 4 5 3-', '1 2 5 6-'],
          right: 0,
          why: 'In C major, C is 1, F is 4, G is 5 and A minor is 6, written 6-. The numbers describe the chords, whatever the key.',
        },
      },
      { say: 'Guitarists have a shortcut, the capo. Clamp it on fret 2 and every shape sounds a whole step higher. A G shape with a capo on fret 2 sounds as A.' },
      {
        say: 'Here is the transposing step by step. Move every chord the same distance, and check by the numbers that the pattern still reads 1, 6-, 4, 5.',
        board: {
          title: 'Transposing G down a step to F',
          lines: [
            'Original:        G    Em    C    D',
            'Down a step:     F    Dm    B♭   C',
            'Up a step:       A    F♯m   D    E',
            'Check one chord: Em down a step is Dm',
            'Check all by the numbers: 1  6-  4  5',
          ],
        },
      },
      { say: 'Choosing the new key: ask the singer for her lowest and highest comfortable notes, then shift the song to fit. Do not guess. Ask.' },
      {
        check: {
          ask: 'A song in C goes C, F, G, Am. You move it up a whole step. What are the new chords?',
          replies: ['D, G, A, Bm', 'D, G, A, B♭m', 'B♭, E♭, F, Gm', 'D, F, A, Bm'],
          right: 0,
          why: 'Up a whole step: C to D, F to G, G to A, A minor to B minor. Every chord moves two half steps, and minor stays minor.',
        },
      },
      {
        check: {
          ask: 'A guitarist wants to play a song in A using easy G shapes. What do they do?',
          replies: ['Put a capo on fret 2', 'Put a capo on fret 1', 'Put a capo on fret 3', 'Tune every string down'],
          right: 0,
          why: 'Each fret raises the sound by a half step. Two frets is a whole step, so G shapes with a capo on fret 2 sound as A.',
        },
      },
      { say: 'Common mistakes: forgetting to move one chord, or moving a minor chord and dropping the minor. Run the numbers; if they match, you are right.' },
      { pause: 'Questions? Remember: the numbers stay the same in every key. Only the letters change.' },
      {
        lab: {
          title: 'The same song, two keys',
          at: 1,
          intro: 'Come to the piano. Ravi will play the chorus in G, then in F, then in A, so you can hear a transposition.',
          steps: [
            {
              do: 'Play G, Em, C, D',
              see: 'A bright, hopeful loop. Home is G, and the pattern is 1, 6-, 4, 5.',
            },
            {
              do: 'Play the same pattern starting on F',
              see: 'F, Dm, B♭, C. Every chord moved down a whole step. The tune feels the same, just lower. That is what the singer asked for.',
            },
            {
              do: 'Play the pattern starting on A',
              ask: 'The singer wants it a step higher than G. Which chords does Ravi play?',
              replies: ['A, F♯m, D, E', 'A, Am, D, E', 'A, Bm, D, E'],
              right: 0,
              why: 'Up a whole step from G is A. The pattern 1, 6-, 4, 5 in A is A, F♯m, D, E. The minor chord stays minor.',
            },
          ],
          record: 'In your own words: what stays the same and what changes when you transpose?',
          after: 'The numbers stay and the letters move. That is the secret of changing keys quickly.',
        },
      },
      { say: 'Now one on your own. Work by the numbers and move each chord the same way.' },
      {
        solve: {
          title: 'Transpose to E major',
          prompt: 'Transpose G, Em, C, D down a minor third (three half steps) to the key of E major. Type the four chords in order.',
          answer: 'E C♯m A B',
          accept: ['E C#m A B', 'E, C♯m, A, B'],
          hints: [
            'Down three half steps: G goes to E.',
            'Use the numbers 1, 6-, 4, 5 in E major (E F♯ G♯ A B C♯ D♯).',
          ],
          solution: 'In E major, 1 is E, 6- is C♯m, 4 is A and 5 is B. Each chord moved down three half steps: G to E, Em to C♯m, C to A, D to B.',
          after: 'E, C♯m, A, B. Same numbers, new letters.',
        },
      },
      { say: 'Last, the handoff. Your answer to the singer is short: the new key, what you will bring and when you can rehearse.' },
      {
        note: {
          prompt: 'Write the text you would send the singer: the new key, what you are sending, and when you can rehearse.',
          example: 'Moved it down a step to F. Chart attached in letters and numbers. I can rehearse Thursday at 6, if that works for you.',
        },
      },
    ],
    recap: [
      'A chord chart gives key, tempo and chords; a lead sheet adds the melody and words.',
      'Nashville numbers write each chord as its scale degree, with a dash for minor: G Em C D is 1 6- 4 5.',
      'To transpose, move every chord by the same interval and check by the numbers.',
      'A capo raises the sound a half step a fret. Ask the singer’s range first, then choose the key.',
    ],
    words: [
      { term: 'lead sheet', means: 'a one-page score with the melody, the chords and the words' },
      { term: 'chord chart', means: 'a page of chords in bars, with the key and tempo' },
      { term: 'Nashville number system', means: 'writing chords as the scale-degree numbers 1 to 7' },
      { term: 'transpose', means: 'to move a whole song to another key' },
      { term: 'capo', means: 'a clamp on a guitar neck that raises all the open strings' },
      { term: 'range', means: 'the span from the lowest to the highest note a voice can sing' },
    ],
    homework: {
      deed: 'Chart one simple song three ways and pick the best key',
      how: 'Choose a song with four or five chords you can play. Write its chord chart in one key, then in Nashville numbers, then in a second key a step or two away. Play both keys and note which one suits your voice. Keep the page or a photo.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mus201-10',
    title: 'Accompanying a singer',
    minutes: 12,
    goals: [
      'Voice chords on piano or guitar so they move smoothly',
      'Leave room for the singer and follow her',
      'Ask the four questions before a first rehearsal',
    ],
    steps: [
      {
        say: 'An accompanist supports. Singers do not hire you to be heard; they hire you so they can be heard. Today is about playing for someone.',
        board: {
          title: 'Accompanying',
          lines: [
            'Your job: support the singer, never compete',
            'Play smooth: the nearest-note voicing',
            'Leave space and stay out of her range',
            'Ask four questions before the rehearsal',
          ],
        },
      },
      { say: 'A singer at a café asks you to play for her on Sunday. Ravi does this every week. His first rule: a good accompanist listens more than they play.' },
      { say: 'Before you play a note, ask four things: what key, what tempo, how many verses and how it ends. One minute of talking saves a bad rehearsal.' },
      {
        say: 'Copy the four questions. Write the answers at the top of your chart. You will need them in the rehearsal, and she will notice you asked.',
        board: {
          title: 'Four questions',
          lines: [
            '1  What key? Her range, not yours',
            '2  What tempo? Tap it out together',
            '3  How many verses and choruses?',
            '4  How does it end? Hold, repeat or stop?',
          ],
        },
      },
      { say: 'Now the sound. A beginner plays the same chord shape in every bar, and the hand leaps around. A pro moves each finger the shortest way.' },
      {
        say: 'This is nearest-note voicing in C major. Look at what happens to the right hand. It barely moves, while the left hand plays the roots.',
        board: {
          title: 'Nearest-note voicing in C',
          lines: [
            'C    E G C    (right hand)',
            'Am   E A C    (G moves up to A)',
            'F    F A C    (E moves up to F)',
            'G    G B D    (every note moves up a step)',
            'Left hand plays the roots: C, A, F, G',
          ],
        },
      },
      { say: 'The right hand moves by a step or stays put. That gives the singer a quiet, steady floor to stand on, with no sudden jumps to distract her.' },
      { say: 'Space matters too. Keep your right hand around or below her melody, not above it, where it fights. When she holds a long note, hold still.' },
      { say: 'Follow her, not the metronome. If she holds a note longer, wait. If she breathes early, cover the gap. A nod and eye contact beat any click.' },
      {
        check: {
          ask: 'The right hand holds E G C for C and the next chord is Am. Which voicing of Am is nearest?',
          replies: ['E A C', 'A C E, an octave higher', 'D A C', 'C E A, an octave higher'],
          right: 0,
          why: 'E G C to E A C changes only one note: G moves up to A. The other voicings make the hand leap.',
        },
      },
      {
        check: {
          ask: 'The singer holds a long note over two bars of the same chord. What does a good accompanist do?',
          replies: ['Play louder to fill the space', 'Keep it soft and steady and let her note ring', 'Switch to a new key', 'Stop playing and leave'],
          right: 1,
          why: 'A long note is her moment. Stay steady and quiet so the note rings and the harmony supports it.',
        },
      },
      {
        say: 'The intro and the ending are part of the job. Agree on both, and count her in. These are the moments she will be nervous.',
        board: {
          title: 'Intro and ending',
          lines: [
            '| C | Am | F | G |   the verse chords',
            'Intro: play the last line of the verse',
            'Ending: hold the I chord, or slow down',
            'Count her in: four clicks or four nods',
          ],
        },
      },
      { say: 'Protect your ears. Loud monitors and amplified rooms add up. If you have to shout to be heard, it is too loud. Earplugs made for musicians exist.' },
      {
        check: {
          ask: 'Your right hand plays above the singer’s melody in every bar. What is the likely problem?',
          replies: ['The piano competes with her line', 'The chords are in the wrong key', 'The bass is too quiet', 'You are in second inversion'],
          right: 0,
          why: 'Notes above or on top of the melody fight for the same space. Keep voicings around or below the singer and let her line stay clear.',
        },
      },
      { pause: 'Questions? Hold on to the three habits: ask first, move smoothly, and leave space.' },
      {
        lab: {
          title: 'Rough chords and smooth chords',
          at: 1,
          intro: 'Come to the piano. Ravi will play the same four chords two ways, and then play under a held note.',
          steps: [
            {
              do: 'Play C, Am, F, G with big jumps',
              see: 'It sounds clumsy. The hand leaps for every chord, and a singer would feel the floor moving under her feet.',
            },
            {
              do: 'Play E G C, E A C, F A C, G B D',
              see: 'The top voices barely move. The chords melt into each other, and the harmony is steady under a voice.',
            },
            {
              do: 'Hold a soft chord under a long note',
              ask: 'Ravi plays softly and steadily while a singer holds a note. Why?',
              replies: ['To stay out of her way and keep the harmony', 'To cover her mistakes', 'To show off'],
              right: 0,
              why: 'The accompanist supports. A steady, quiet chord keeps the harmony going and leaves the long note as the center of attention.',
            },
          ],
          record: 'In your own words: what makes an accompaniment good?',
          after: 'Smooth, steady and out of her way. That is the whole craft.',
        },
      },
      { say: 'Try the nearest-note idea once more on your own, with the next chord in our pattern.' },
      {
        solve: {
          title: 'Find the nearest voicing',
          prompt: 'The right hand holds F A C for the F chord. The next chord is G. Move each note up one step and type the right-hand notes of G in order, lowest first.',
          answer: 'G B D',
          accept: ['GBD', 'G major'],
          hints: [
            'F moves up to G, A moves up to B.',
            'C moves up to D.',
          ],
          solution: 'F A C, each note up a step, gives G B D, which is a G major chord. The whole hand slides up one step, so it barely moves.',
          after: 'G B D. The hand slid up a step. Smooth.',
        },
      },
      {
        note: {
          prompt: 'Write a short note to the singer after rehearsal: the key you settled on, the tempo, the intro and the ending, and one thing to fix.',
          example: 'We settled on F at 84. Intro is the last line of the verse, and we hold the last chord. I will work on the bridge before Sunday.',
        },
      },
    ],
    recap: [
      'Before the first rehearsal ask four things: key, tempo, how many verses, how it ends.',
      'Use nearest-note voicings: move each right-hand note the shortest way from chord to chord.',
      'Keep the right hand around or below the melody, hold still under long notes, and follow the singer, not the click.',
      'Agree on the intro and the ending, count her in, and protect your hearing.',
    ],
    words: [
      { term: 'accompaniment', means: 'music played to support a singer or soloist' },
      { term: 'voicing', means: 'the particular notes and order you choose to play a chord' },
      { term: 'nearest-note voicing', means: 'voicing each chord so every note moves the shortest way' },
      { term: 'tempo', means: 'how fast the beat goes, in beats per minute' },
      { term: 'intro', means: 'a few bars played before the singer begins' },
      { term: 'count-in', means: 'a count or signal that starts everyone together' },
    ],
    homework: {
      deed: 'Record block chords and smooth chords and compare them',
      how: 'Pick a four-chord song you know. With a voice memo running on your phone, play it twice: first with block chords that jump, then with nearest-note voicings like the ones on the board. Listen back and write two sentences on the difference. If a friend sings, ask the four questions first.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mus201-11',
    title: 'Reharmonizing a chorus for a client',
    minutes: 12,
    goals: [
      'Swap a chord for another with the same job',
      'Lift a chorus with a seventh, a bass move or a borrowed chord',
      'Present your options in a clear one-page note',
    ],
    steps: [
      {
        say: 'Arrangers are often asked to freshen a song without touching its tune. That is reharmonizing. You keep the melody and change what is under it.',
        board: {
          title: 'Reharmonizing',
          lines: [
            'Keep the melody, change the chords',
            'Swap within the same function',
            'Color: sevenths and one borrowed chord',
            'Offer options, never replace',
          ],
        },
      },
      { say: 'Here is the case. A songwriter has a chorus that loops C, G, Am, F. She says it sounds flat. She wants fresh options for the same melody.' },
      { say: 'First rule: the melody stays. Every change has to fit the notes she sings. On each strong beat, the melody note should usually be a chord tone.' },
      {
        say: 'Second rule: swap within a function. A chord can be replaced by another in its family, and the sentence still makes sense.',
        board: {
          title: 'Same job, new chord',
          lines: [
            'Tonic family:       I   vi   iii',
            'Predominant family: ii   IV',
            'Dominant family:    V   vii°',
            'Swap inside a family and the sentence stays',
            'In C: F can become Dm, C can become Am',
          ],
        },
      },
      { say: 'So F, a predominant, can become Dm, also a predominant. A melody note of A fits both: A is in F major and in D minor. Check every swap.' },
      {
        check: {
          ask: 'In C major the melody has a B on a strong beat. Which chord holds that note?',
          replies: ['G major (G B D)', 'F major (F A C)', 'A minor (A C E)', 'C major (C E G)'],
          right: 0,
          why: 'Only G major among these has a B. F, A minor and C major all lack it, and the B would clash against them.',
        },
      },
      {
        say: 'Now color. You have three tools. Add sevenths for smoothness. Borrow one chord for a darker turn. Move the bass with inversions for travel.',
        board: {
          title: 'Color',
          lines: [
            'Sevenths: Cmaj7  G  Am7  Fmaj7',
            'Borrow one chord: F becomes Fm (iv)',
            'Fm adds A♭: a darker, wistful turn',
            'Change the bass: C  G/B  Am  F',
            'One borrowed chord is enough, not three',
          ],
        },
      },
      { say: 'Each option has a personality. Sevenths are warm and modern. A borrowed Fm adds a bittersweet moment. A walking bass adds travel.' },
      { say: 'One more lift: the key change. For the last chorus, move up a whole step, from C to D. The same loop sounds brighter, with the same numerals.' },
      {
        check: {
          ask: 'You want one bittersweet moment in a C major chorus. Which change does that?',
          replies: ['Replace F with F minor', 'Replace G with Gmaj7', 'Replace C with Am', 'Replace Am with C'],
          right: 0,
          why: 'F minor has an A♭, which is not in C major. It is borrowed from C minor and gives a short, wistful turn.',
        },
      },
      { say: 'But too many changes spoil a song. Change one thing at a time, and play each version through. If you cannot hear why it is better, it is not.' },
      { say: 'Ethics: it is her song. Give options, say what each does, and let her choose. Do not change her melody or lyrics. Agree on credit and pay first.' },
      {
        check: {
          ask: 'Which swap changes the chord’s job the most?',
          replies: ['Replacing IV with ii', 'Replacing I with vi', 'Replacing V with ii', 'Replacing F with Fmaj7'],
          right: 2,
          why: 'V is a dominant that creates tension. ii is a predominant that moves away. Swapping them changes the job. The other swaps stay within the same family or the same chord.',
        },
      },
      {
        say: 'Delivery matters as much as the ideas. Send a one-page note with versions A, B and C, each with chords, one line on its feel and a short recording.',
        board: {
          title: 'The options page',
          lines: [
            'Version A: Cmaj7  G  Am7  Fmaj7   smooth',
            'Version B: C  G/B  Am  Fm   bittersweet',
            'Version C: C  G  Am  Dm   a new color',
            'Each with: the chords, a line on the feel, a clip',
            'Ask her which one she wants to hear again',
          ],
        },
      },
      { pause: 'Questions? The method: keep the tune, swap within a function, add one color, and offer options.' },
      {
        lab: {
          title: 'Three versions of one chorus',
          at: 1,
          intro: 'Come to the piano. Ravi will play the chorus three ways, and then you decide which version you would send.',
          steps: [
            {
              do: 'Play C, G, Am, F, the original',
              see: 'Plain, bright and familiar. It works, but it asks nothing new of the listener, which is why the client calls it flat.',
            },
            {
              do: 'Play Cmaj7, G, Am7, Fmaj7',
              see: 'Softer and warmer. The sevenths blur the edges, and the loop feels more modern without changing its shape.',
            },
            {
              do: 'Play C, G/B, Am, Fm',
              ask: 'Which bar sounds wistful and darker?',
              replies: ['The F minor', 'The G over B', 'The first C'],
              right: 0,
              why: 'Fm has A♭, which is not in C major. It is borrowed from C minor, and that one note turns the mood.',
            },
          ],
          record: 'In your own words: which version would you send first, and why?',
          after: 'You are doing what an arranger does: options with a reason for each.',
        },
      },
      { say: 'One for you. Pick the chord to borrow from the parallel minor in a new key.' },
      {
        solve: {
          title: 'Borrow the iv chord in D',
          prompt: 'A chorus in D major is D, A, Bm, G. You want to borrow the iv chord from D minor in place of G. Spell it: three letters in order.',
          answer: 'G B♭ D',
          accept: ['G Bb D', 'Gm', 'G minor'],
          hints: [
            'D minor has one flat in its key signature: B♭.',
            'The iv chord of D minor is G minor: G, B♭, D.',
          ],
          solution: 'D minor has one flat, B♭. Its fourth note is G, and the chord on it is minor: G B♭ D. Borrowed into D major, it replaces G.',
          after: 'Gm. The B♭ is the bittersweet note.',
        },
      },
      {
        note: {
          prompt: 'Write the short note to the client for one version: what you changed, what it does, and why you like it.',
          example: 'Version B swaps F for F minor in the last bar. The A♭ makes a wistful turn before the loop returns. I like it for the second chorus.',
        },
      },
    ],
    recap: [
      'Reharmonizing keeps the melody and changes the chords; check each swap against the tune.',
      'Swap within a function: ii for IV, vi for I. Changing the job, such as V for ii, changes the song.',
      'Color with sevenths, a moving bass or one borrowed chord. One is enough.',
      'Offer options on one page, with chords, a line on the feel and a recording. It is the client’s song.',
    ],
    words: [
      { term: 'reharmonize', means: 'to give a melody new chords while keeping the tune' },
      { term: 'substitution', means: 'replacing a chord with another that does the same job' },
      { term: 'chord tone', means: 'a note that belongs to the chord being played' },
      { term: 'strong beat', means: 'a beat where the music feels stressed, such as beat one' },
      { term: 'borrowed chord', means: 'a chord from the parallel key, such as iv in a major key' },
      { term: 'key change', means: 'moving the whole song to a new key, often up a step for the last chorus' },
    ],
    homework: {
      deed: 'Write three versions of one chorus and record each',
      how: 'Pick a four-chord loop from a song you know, or write your own. Write three versions: one with sevenths, one with a moving bass (inversions), and one with a single borrowed chord. Play each and record a phone clip of each. Write one line on how each version feels, and which you would send.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mus201-12',
    title: 'Charting a song by ear',
    minutes: 12,
    goals: [
      'Find the key, the tempo and the chord roots by ear',
      'Count bars and read the form of a song',
      'Hand a band a clear, honest chart',
    ],
    steps: [
      {
        say: 'Bands often need a song nobody has a chart for. Someone looks at the person who knows harmony. Today that person is you.',
        board: {
          title: 'Charting by ear',
          lines: [
            'Step 1: the key. Find the note that feels like home',
            'Step 2: the tempo and the bar count',
            'Step 3: the bass note of each chord',
            'Step 4: major or minor? Write it down',
            'Then play along to test it',
          ],
        },
      },
      { say: 'Here is the case. You play in a friend’s band. Someone wants a song that has no chart. They look at you. It is a normal day for a working musician.' },
      { say: 'Your tools: a phone, a keyboard or guitar, and a player that slows a song without changing its pitch.' },
      { say: 'Step one, the key. Play the song and hum the note where it feels finished, where it wants to rest. Find that note on your instrument. That is the key.' },
      { say: 'Step two, the tempo. Tap along for fifteen seconds and count your taps. Multiply by four. Thirty taps in fifteen seconds is 120 beats per minute.' },
      {
        say: 'Then the bars. In 4/4, four beats make a bar, and phrases usually run four bars, with sections of eight or sixteen. Copy this.',
        board: {
          title: 'Tempo and bars',
          lines: [
            'Taps in 15 seconds × 4 = beats per minute',
            '4 beats = 1 bar in 4/4',
            'Phrases are often 4 bars; sections 8 or 16',
            'A verse of 64 beats is 16 bars',
            'Count bars out loud as you listen',
          ],
        },
      },
      { say: 'Step three, the bass. The bass note under a chord is usually its root. Slow the track, find each bass note on your instrument and write the letters.' },
      { say: 'Step four, the quality. For each root, try the major third above it, then the minor. One sounds bright, one dark. The one that fits is the chord.' },
      {
        check: {
          ask: 'You tap 28 times in 15 seconds. What is the tempo?',
          replies: ['112 BPM', '28 BPM', '56 BPM', '140 BPM'],
          right: 0,
          why: 'Fifteen seconds is a quarter of a minute, so multiply the taps by 4. 28 × 4 = 112 beats per minute.',
        },
      },
      {
        say: 'Here is a chart half done. The bass gives the roots, your ear gives the qualities, and the numerals check that the chords make sense.',
        board: {
          title: 'A chart, half done',
          lines: [
            'Key: A     Tempo: 120     4/4',
            'Bass heard:  A     F♯    D    E',
            'Qualities:   maj   min   maj  maj',
            'Chords:      A     F♯m   D    E',
            'Numerals:    I     vi    IV   V',
          ],
        },
      },
      { say: 'That gives A, F♯m, D, E: I, vi, IV, V. When bass, numerals and ear agree, you are probably right. If one chord sounds off, check its quality first.' },
      {
        check: {
          ask: 'In 4/4 a section runs 32 beats. How many bars is it?',
          replies: ['4', '8', '16', '32'],
          right: 1,
          why: 'Each bar of 4/4 has four beats. 32 ÷ 4 = 8 bars, which is a very common section length.',
        },
      },
      {
        say: 'Check by playing along. If one bar clashes, fix that chord only. Do not rewrite the whole chart. Then hand it over clearly.',
        board: {
          title: 'Hand it over',
          lines: [
            'Key, tempo and time signature at the top',
            'Form: Intro 4, Verse 16, Chorus 8…',
            'Chords in bars, with numbers beneath',
            'Margin notes: stops, hits, key changes',
            'Send a clear photo or PDF, and a recording',
          ],
        },
      },
      { say: 'Fair play: the song belongs to its writers. A chart for your own practice and band rehearsal is fine. Do not post or sell it; find a licensed chart.' },
      {
        check: {
          ask: 'Your chart clashes with the recording at bar 6 only. What should you do?',
          replies: ['Fix the chord in bar 6 and play along again', 'Rewrite the whole chart', 'Change the key of the song', 'Delete bar 6'],
          right: 0,
          why: 'One clash means one wrong chord. Fix just that bar, then play along again to test it. Rewriting everything wastes the work already right.',
        },
      },
      { pause: 'Questions? The four steps again: key, tempo and bars, bass roots, qualities. Then play along.' },
      {
        lab: {
          title: 'Counting the beat and the bars',
          at: 2,
          intro: 'Come to the drum corner. Keep the beat on a drum while the song plays, and count the bars out loud.',
          steps: [
            {
              do: 'Tap the beat on the drum, one two three four',
              see: 'Four taps make one bar. Say one, two, three, four, and start over: that is bar two. Keep the tap steady.',
            },
            {
              do: 'Count eight bars out loud',
              see: 'Phrases fall in groups of four bars, so around bar eight you hear the section turn. The melody or chords change.',
            },
            {
              do: 'Count to the end of the verse',
              ask: 'The verse ends after 64 beats in 4/4. How many bars is that?',
              replies: ['8', '16', '64'],
              right: 1,
              why: '64 beats ÷ 4 beats per bar = 16 bars.',
            },
          ],
          record: 'In your own words: how do you count the beat, the bars and the sections?',
          after: 'A steady drum under the count is how bands keep their charts honest.',
        },
      },
      { say: 'One calculation to try. Tempo is the number you put at the top of the chart, so it must be right.' },
      {
        solve: {
          title: 'Tempo from a tap',
          prompt: 'You tap along to a song and count 30 taps in 15 seconds. What is the tempo in beats per minute?',
          answer: 120,
          unit: 'BPM',
          hints: [
            'A minute is four times as long as fifteen seconds.',
            'Multiply the taps by 4.',
          ],
          solution: '15 seconds is a quarter of a minute. 30 taps × 4 = 120 beats per minute.',
          after: '120 BPM, a steady walking tempo.',
        },
      },
      {
        note: {
          prompt: 'Write the message you would send your band with the chart: key, tempo, any tricky bar, and how you checked it.',
          example: 'Chart attached. Key of A, 120 BPM, 16-bar verse. Bar 12 has a stop. I checked it by playing along with the recording.',
        },
      },
    ],
    recap: [
      'Find the key by humming where the song rests, then tap the tempo: taps in 15 seconds × 4.',
      'In 4/4, four beats make a bar; phrases run four bars and sections eight or sixteen.',
      'Read the bass for the roots, test major and minor thirds for the qualities, then check with numerals.',
      'Play along to test the chart, fix only the bar that clashes, and share it for rehearsal, not for posting or selling.',
    ],
    words: [
      { term: 'chart', means: 'a page of a song’s chords and form for players to read' },
      { term: 'BPM', means: 'beats per minute, the measure of tempo' },
      { term: 'form', means: 'the order of a song’s sections, such as intro, verse and chorus' },
      { term: 'phrase', means: 'a musical sentence, often four bars long' },
      { term: 'by ear', means: 'working out music from listening, without a score' },
    ],
    homework: {
      deed: 'Chart a simple song by ear, then compare it to a published chart',
      how: 'Choose a slow song with simple chords. Find the key, tempo and bar count, the bass notes and the chord qualities. Write a one-page chart with the key, tempo and form at the top. Play along and fix any clash. Then look at a published chart for the same song and note where you differed. Keep your chart for your own practice and do not post it.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mus201-13',
    title: 'Project: plan the harmony of an original song',
    minutes: 12,
    goals: [
      'Choose a key, a mood and a 16-bar form for your song',
      'Plan the chord functions and cadences on paper',
      'Say what finished looks like',
    ],
    steps: [
      {
        say: 'For the next four lessons you build one real thing: the harmony of an original song. By the end it is on paper and on a recording, and it is yours.',
        board: {
          title: 'Your project: a 16-bar song',
          lines: [
            'A verse of 8 bars and a chorus of 8 bars',
            'A chord chart, in two keys',
            'A one-page analysis in Roman numerals',
            'A phone recording of it',
          ],
        },
      },
      { say: 'You need no lyrics or tune yet. A progression you can play, with a plan behind every chord, is the real skill. A melody can come later, in MUS 203.' },
      { say: 'Step one is a mood. Write a single word: hopeful, wistful, driving or calm. The mood guides everything else, from the key to the chords you pick.' },
      { say: 'Step two is the key. Sing a comfortable low note and a comfortable high note, then choose a key that fits between them. Your own voice is the guide.' },
      {
        say: 'Fill in this plan at the top of a fresh page. Leave the blanks for now. You will fill them as you decide.',
        board: {
          title: 'Pick a key and a form',
          lines: [
            'Mood word: ______',
            'Key: ____   Tempo: ____   Time: 4/4',
            'Verse: 8 bars, ending on a half cadence',
            'Chorus: 8 bars, ending on an authentic cadence',
            'One extra color: a seventh or a borrowed chord',
          ],
        },
      },
      { say: 'Step three: cadences first. The verse ends on V, a comma, so the chorus feels like an arrival. The chorus ends V then I, the full stop.' },
      {
        check: {
          ask: 'Your verse ends and the chorus starts next. Which verse ending makes the chorus feel like an arrival?',
          replies: ['An authentic cadence, V to I', 'A plagal cadence, IV to I', 'Ending on the vii° chord', 'A half cadence, ending on V'],
          right: 3,
          why: 'A half cadence ends on V and hangs open. The chorus then lands on I with the feeling of arrival. A finished cadence would end the verse like a full stop.',
        },
      },
      { say: 'Step four: work backward. Each four bars is a phrase: tonic, predominant, dominant, tonic. Plan it on paper before you play a note.' },
      {
        say: 'Here is a plan written only in functions, with no chords yet. T is tonic, P is predominant and D is dominant. Yours can differ.',
        board: {
          title: 'A plan, not a song yet',
          lines: [
            'Bars 1–4:     T    T    P    D',
            'Bars 5–8:     T    P    P    D   (half cadence on V)',
            'Bars 9–12:    T    P    D    T',
            'Bars 13–16:   P    P    D    T   (V to I in bars 15–16)',
          ],
        },
      },
      { say: 'Why a plan at all? Without one, chords wander and phrases never land. With one, even a simple progression sounds like it knows where it is going.' },
      { say: 'Step five: choose the extra color. It might be a seventh chord, an inversion in the bass, or a borrowed chord in the chorus. One is plenty.' },
      {
        check: {
          ask: 'Why plan the cadence bars before the other chords?',
          replies: ['They fix where each phrase lands, so you can work backward', 'They are the only chords that matter', 'Cadences always fall in the first bar', 'It saves time tuning'],
          right: 0,
          why: 'Cadences are where phrases land. Once you know the landing, you can choose chords that lead to it. Working backward gives the song direction.',
        },
      },
      {
        say: 'Step six: say what finished means. Write the list at the top of your page now, and you will check it in lesson sixteen.',
        board: {
          title: 'Finished means',
          lines: [
            'A chord chart in two keys',
            'A one-page analysis with Roman numerals',
            'A phone recording of the song',
            'Checked against the plan, then shared',
          ],
        },
      },
      {
        check: {
          ask: 'What should decide the key of your song?',
          replies: ['The first chord you play', 'The key with the fewest letters', 'Where your own voice sits comfortably', 'Whatever a friend chooses'],
          right: 2,
          why: 'A song has to be singable. Find your comfortable low and high notes and pick a key that sits between them. You can always transpose later.',
        },
      },
      { pause: 'Questions on the plan? Mood, key, form, cadences, extra color. That is the page you will bring next time.' },
      {
        lab: {
          title: 'Three openings, three moods',
          at: 1,
          intro: 'Come to the piano. Ravi will play three common openings, so you can hear how an opening sets the mood.',
          steps: [
            {
              do: 'Play C, G, Am, F',
              see: 'Hopeful and wide open, the I V vi IV sound of a thousand pop songs. It starts at home and keeps going.',
            },
            {
              do: 'Play C, Am, F, G',
              see: 'Warm and nostalgic, an old-time ballad feel. It circles home and always ends ready to return.',
            },
            {
              do: 'Play Am, F, C, G',
              ask: 'Which opening starts on a minor chord and feels the most wistful?',
              replies: ['C, G, Am, F', 'Am, F, C, G', 'C, Am, F, G'],
              right: 1,
              why: 'Am, F, C, G starts on vi, a minor chord, so it begins away from the bright tonic. That gives it a wistful, searching feel.',
            },
          ],
          record: 'In your own words: which mood will your song have, and which opening fits it?',
          after: 'Your ear just made a design choice. Keep the notes.',
        },
      },
      { say: 'One quick calculation to fix the plan in your head. Think of a verse in G and where it must land.' },
      {
        solve: {
          title: 'The verse’s last bar',
          prompt: 'Your 8-bar verse is in G major and ends with a half cadence. Which chord is in bar 8? Type its Roman numeral.',
          answer: 'V',
          accept: ['D', 'D major', 'V chord'],
          hints: [
            'A half cadence ends on the dominant.',
            'The dominant is the fifth note of the scale. In G that is D.',
          ],
          solution: 'A half cadence ends on V. In G major, V is D major. So bar 8 is V, which is the chord D.',
          after: 'V, which is D in G major. The chorus can now land on G.',
        },
      },
      {
        note: {
          prompt: 'Write your plan: your mood word, your key, your tempo, and the chords you might use in the last four bars of the verse.',
          example: 'Wistful, key of A minor, 80 BPM. The verse might end Am, F, C, E for a half cadence on V.',
        },
      },
    ],
    recap: [
      'A song’s harmony begins with a mood word, a key that fits your voice and a plan for the form.',
      'Plan the cadences first: the verse ends on V (half cadence), the chorus on V then I.',
      'Plan each four-bar phrase by function (T, P, D) before choosing chords, and add one extra color.',
      'Say what finished looks like at the start: chart in two keys, analysis, recording, shared.',
    ],
    words: [
      { term: 'form', means: 'the layout of a song’s sections, such as verse and chorus' },
      { term: 'phrase', means: 'a musical sentence, often four bars long' },
      { term: 'half cadence', means: 'a phrase ending on V, which leaves the music open' },
      { term: 'function plan', means: 'a sketch of each bar’s job (T, P or D) before choosing chords' },
      { term: 'mood', means: 'the feeling a piece is meant to give' },
    ],
    homework: {
      deed: 'Plan your song: mood, key, form and function plan',
      how: '1. On one page write your mood word. 2. Sing your comfortable low and high note and choose a key. 3. Write the tempo and the form: 8-bar verse and 8-bar chorus. 4. Sketch the T, P, D plan for all 16 bars, with the cadences first. 5. Note where your one extra color will go. 6. Photograph the page.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mus201-14',
    title: 'Project: write the chords and record a rough take',
    minutes: 12,
    goals: [
      'Turn your plan into a chord chart in letters and numerals',
      'Test every chord by ear and against the key',
      'Record a rough take on your phone',
    ],
    steps: [
      {
        say: 'This is the doing step. You have a plan; now fill in the bars. A rough draft you can play beats a perfect idea in your head.',
        board: {
          title: 'Do it: write the chords',
          lines: [
            'Open your plan',
            'Fill each bar with a chord: letter and numeral',
            'Play it, change it, play it again',
            'Record one rough take',
          ],
        },
      },
      { say: 'Write the key and its scale at the top, with the sharps or flats. Then list the seven triads, as in lesson five. They are your palette.' },
      {
        say: 'Here is a palette for G major, with the borrowed options. You choose chords from this list and nothing else, apart from your one extra.',
        board: {
          title: 'Your palette (example in G)',
          lines: [
            'Scale: G A B C D E F♯',
            'I G    ii Am    iii Bm    IV C',
            'V D    vi Em    vii° F♯°',
            'Borrowed options: ♭VII is F, iv is Cm',
            'Choose from this list, plus one extra',
          ],
        },
      },
      { say: 'Write the cadence bars first: V in bar 8, and V then I in bars 15 and 16. The rest of the bars will have a landing place to aim for.' },
      { say: 'Next, the bass. Play only the bass notes. Where a leap is awkward, use an inversion like D/F♯ to make a step. One or two is enough.' },
      {
        check: {
          ask: 'Your bass goes C, then G, then A. You want it to step from C down to B. Which chord helps?',
          replies: ['G/D', 'Gm', 'G/B', 'G7'],
          right: 2,
          why: 'G/B puts B in the bass, so the line goes C, B, A by step. G/D would keep the bass on D, and Gm and G7 do not change the bass note.',
        },
      },
      { say: 'Then add your one extra. A seventh on V is safest: D7 in bar 15 pulls strongly to G. A borrowed F or Cm in the chorus is bolder.' },
      {
        say: 'Here is an example draft. Yours will differ, and that is the point. It follows the plan: a half cadence in bar 8 and V7 to I at the end.',
        board: {
          title: 'A draft in G',
          lines: [
            '| G  | Em  | C   | D   |    bars 1–4',
            '| G  | C   | Am  | D   |    bars 5–8',
            '| Em | C   | G   | D   |    bars 9–12',
            '| C  | F   | D7  | G   |    bars 13–16',
            'I vi IV V | I IV ii V | vi IV I V | IV ♭VII V7 I',
          ],
        },
      },
      { say: 'Notice what the draft does. It uses a borrowed F in bar 14, a seventh on the V in bar 15, and ends V7 to I. Each choice is on the plan.' },
      {
        check: {
          ask: 'In the draft, F is a borrowed chord in G major. Why is it borrowed?',
          replies: ['G major has F♯, so the F chord has a note outside the key', 'F is the V chord of G', 'F is a seventh chord', 'F is a pivot chord'],
          right: 0,
          why: 'G major has F♯. The F major chord contains F natural, which belongs to G minor, so it is borrowed as ♭VII.',
        },
      },
      {
        say: 'Now play it through, slowly, bar one to sixteen, without stopping. If a chord sounds wrong, circle that bar and play on. Fix circles afterward.',
        board: {
          title: 'The play-through routine',
          lines: [
            'Slow tempo, no stopping',
            'Circle any bar that sounds wrong',
            'Fix the circles, then play again',
            'Record only after one clean pass',
          ],
        },
      },
      { say: 'If a chord feels wrong, ask three questions: is it in the key, does it match the plan, and does the bass step well? One of them usually tells you.' },
      { say: 'When it plays cleanly, record a rough take on your phone. A voice memo is fine. One pass, chords only. Name the file with today’s date.' },
      {
        check: {
          ask: 'Which extra color is the safest first choice for your song?',
          replies: ['Three borrowed chords', 'A new key every phrase', 'A chord from no key at all', 'A seventh on the V chord'],
          right: 3,
          why: 'A seventh on V is built from the key itself, strengthens the pull to I and is easy to play. Save the bolder borrowed chords for when the basics are working.',
        },
      },
      { pause: 'Questions? Remember the draft is allowed to be rough. You are collecting chords, not polishing.' },
      {
        lab: {
          title: 'Hear the extra color',
          at: 1,
          intro: 'Come to the piano. Ravi plays bars 13 to 16 of the draft plain, then with the extra colors added, so you hear what they do.',
          steps: [
            {
              do: 'Play C, F, D, G in bars 13 to 16',
              see: 'It works, but the final cadence is plain. The D to G lands, with little tension before it.',
            },
            {
              do: 'Play D7 in bar 15, then G',
              see: 'The C on top of D7 adds tension that falls to B in the G chord. G feels earned at the end.',
            },
            {
              do: 'Play F in bar 14',
              ask: 'Which note makes F different from the key of G major?',
              replies: ['F natural, where the key has F♯', 'A, which is not in G', 'C, which is not in G'],
              right: 0,
              why: 'G major has F♯. The F chord has F natural, borrowed from G minor, which gives bar 14 a darker, bittersweet turn.',
            },
          ],
          record: 'In your own words: what does your extra color add to your song?',
          after: 'A single extra chord is often the whole difference.',
        },
      },
      { say: 'One check before you write your own. Spell the borrowed chord from the draft.' },
      {
        solve: {
          title: 'Spell the borrowed ♭VII',
          prompt: 'In G major the borrowed ♭VII chord is built a whole step below G. Spell it as a triad: three letters in order.',
          answer: 'F A C',
          accept: ['FAC', 'F major'],
          hints: [
            'A whole step below G is F.',
            'F major is F, A, C.',
          ],
          solution: 'The ♭VII sits a whole step below the tonic. In G that is F. An F major triad is F A C. G major has F♯, so this F is borrowed.',
          after: 'F A C, borrowed from G minor.',
        },
      },
      {
        note: {
          prompt: 'Write down the chord you chose for bar 15 and why it fits your plan, in a sentence or two.',
          example: 'Bar 15 is D7. It is V7, so it pulls to G in bar 16 and finishes the chorus with a full stop, as planned.',
        },
      },
    ],
    recap: [
      'Work from your palette: the seven triads of your key, plus one extra chord.',
      'Write the cadence bars first, then fill the rest, using an inversion where it makes a bass step.',
      'Play the whole chart through slowly, circle bars that sound wrong and fix them afterward.',
      'Record one rough take. A draft you can play beats a perfect idea in your head.',
    ],
    words: [
      { term: 'palette', means: 'the set of chords you choose from for a song' },
      { term: 'draft', means: 'a rough version, written to be improved' },
      { term: 'play-through', means: 'playing a piece from start to finish without stopping' },
      { term: 'rough take', means: 'a quick recording, not polished' },
      { term: 'V7', means: 'the dominant seventh chord, which pulls strongly to I' },
    ],
    homework: {
      deed: 'Write your 16-bar chord chart and record a rough take',
      how: '1. Write the key, scale and the seven triads at the top. 2. Fill all 16 bars with chords in letters and Roman numerals, cadence bars first. 3. Add your one extra color. 4. Play it through slowly, circle bars that sound wrong, and fix them. 5. Record one clean take on your phone as a voice memo. Keep the chart and the audio file.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mus201-15',
    title: 'Project: check, test and improve your harmony',
    minutes: 12,
    goals: [
      'Check your chart against a five-line checklist',
      'Get honest feedback from a listener and act on it',
      'Change one thing at a time and keep every version',
    ],
    steps: [
      {
        say: 'A draft is not a finished song. Here a good draft becomes a better one. Professionals do it the same way: a list, a listener, a change.',
        board: {
          title: 'Check and improve',
          lines: [
            'A checklist for the chart',
            'A listener and two questions',
            'One change at a time',
            'Keep every version',
          ],
        },
      },
      {
        say: 'First the checklist. Go through your chart with a pencil, one line at a time. Each line takes under a minute.',
        board: {
          title: 'The chart checklist',
          lines: [
            '1  Every chord is in the key, or marked as borrowed',
            '2  Numerals match the letters',
            '3  Phrases end with the cadence you planned',
            '4  The bass moves smoothly, or on purpose',
            '5  The extra color appears once or twice',
          ],
        },
      },
      { say: 'Check one: each chord against the scale. A stray note is the most common error. Use the three-step check from lesson five: letters, notes, qualities.' },
      { say: 'Check two: the numerals. Say each chord’s Roman numeral aloud. If a numeral surprises you, look at that chord again.' },
      { say: 'Check three: the cadences. Play bars 7 and 8, then 15 and 16. Does the verse hang open? Does the chorus end like a full stop? If not, fix it.' },
      { say: 'Check four: the bass. Play only the bass notes. Does the line sing? Odd leaps are fine if you chose them, not if they just happened.' },
      {
        check: {
          ask: 'A friend says bar 8 felt finished, but your plan wanted it open. What should you check first?',
          replies: ['Whether bar 8 ends on V, not I', 'The tempo', 'The title', 'The recording volume'],
          right: 0,
          why: 'A phrase that feels finished ends on I. Your plan wanted a half cadence on V. Check the chord in bar 8 and the one before it.',
        },
      },
      { say: 'Now a listener. Play your recording for one person. Ask: where did it feel finished, and where odd? Do not defend; write down what they say.' },
      {
        say: 'Then improve. Choose only one thing to change, save the old version, and compare. This is the method that keeps you in control.',
        board: {
          title: 'Feedback: one change at a time',
          lines: [
            'Ask: where did it feel finished? Where odd?',
            'Pick ONE thing to change',
            'Save the old one: song_v1, song_v2',
            'Play both and keep the one you prefer',
            'Repeat',
          ],
        },
      },
      { say: 'If you change three things at once, you will not know which one helped. And save the old version before every change, so you can always go back.' },
      {
        check: {
          ask: 'You want to try three fixes to your song. What is the best way?',
          replies: ['Change all three and play it once', 'Change one, save the old version and compare', 'Delete the draft and start over', 'Ask three people to choose'],
          right: 1,
          why: 'One change at a time shows what each fix does. Saving the old version means you can always return to what worked.',
        },
      },
      { say: 'Test the key. Move your song a step or two with the numbers from lesson nine. If it feels better in another key, change it. The numerals stay.' },
      {
        say: 'Also write the chart in a second key. It is the copy a singer or horn player may need, and it proves your numerals are right.',
        board: {
          title: 'The second key',
          lines: [
            'Key 1: G      G   Em   C    D',
            'Key 2: F      F   Dm   B♭   C',
            'Numbers:      1   6-   4    5',
            'Check: every chord moved the same distance',
          ],
        },
      },
      {
        check: {
          ask: 'Why save every version of your song as you change it?',
          replies: ['To fill the folder', 'Because teachers require it', 'To change the key', 'So you can go back and compare'],
          right: 3,
          why: 'A saved version means no change can lose something good. You can compare, and go back if the new version is worse.',
        },
      },
      { pause: 'Questions? The rhythm of improving: check, listen, change one thing, compare, save.' },
      {
        lab: {
          title: 'One change, then listen',
          at: 1,
          intro: 'Come to the piano. Ravi plays a draft verse, then the same verse with one change to the bass, so you hear what a single change does.',
          steps: [
            {
              do: 'Play the draft verse: G, Em, C, D',
              see: 'Fine, a little plain. It does what the plan says, and no more.',
            },
            {
              do: 'Change only the bass: G, Em, C/E, D',
              see: 'The bass holds E under two chords, then steps down to D. The line is more connected, and nothing else changed.',
            },
            {
              do: 'Play the original, then the changed version again',
              ask: 'The bass change made the verse more connected. What is the best next step?',
              replies: ['Save it as a new version and keep going', 'Change three more things at once', 'Throw it away'],
              right: 0,
              why: 'Saving it as a new version keeps the improvement safe. Then you can try the next single change on top of it.',
            },
          ],
          record: 'In your own words: what you changed, and what it did for the song.',
          after: 'That is the whole method: one change, listen, decide.',
        },
      },
      { say: 'Here is a typo for you to catch, the kind a checklist finds before an audience does.' },
      {
        solve: {
          title: 'Catch the wrong chord',
          prompt: 'Chords: G, Em, C, D, G, Bm, C, D. Numerals marked: I, vi, IV, V, I, vi, IV, V. Which chord does not match its numeral? Type it.',
          answer: 'Bm',
          accept: ['B minor', 'the Bm', 'Bm in bar 6'],
          hints: [
            'Compare the two halves. They should follow the same pattern.',
            'vi in G major is E minor, not B minor.',
          ],
          solution: 'The second half should repeat the first: G, Em, C, D. The sixth chord is marked vi, which in G major is E minor, but Bm is iii. The chart should read Em in bar 6.',
          after: 'Bm. A numeral check catches typos before the band does.',
        },
      },
      {
        note: {
          prompt: 'Write what your listener said, and the one change you will make because of it.',
          example: 'My friend said bar 12 felt odd. I will try changing the chord in bar 11 and save the old version first.',
        },
      },
    ],
    recap: [
      'Check the chart: chords in the key, numerals matching, cadences as planned, bass smooth, extra color used once or twice.',
      'Ask a listener where it felt finished and where odd, and write down the answer without defending.',
      'Change one thing at a time and save every version so you can compare and go back.',
      'Write the chart in a second key by the numbers; it is the singer’s copy and a proof of your numerals.',
    ],
    words: [
      { term: 'checklist', means: 'a list of things to verify one at a time' },
      { term: 'feedback', means: 'what a listener tells you about your work' },
      { term: 'version', means: 'a saved copy of a piece at one stage of its changes' },
      { term: 'revise', means: 'to change something to make it better' },
      { term: 'stray note', means: 'a note that does not belong to the key or chord it sits in' },
    ],
    homework: {
      deed: 'Check, test and revise your song, and write a second key',
      how: '1. Run the five-line checklist on your chart and fix what you find. 2. Play your recording for one person and ask where it felt finished and where odd; write down their answer. 3. Make one change, save the old version, and compare the two. 4. Write the chart in a second key a step or two away, using the numerals.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mus201-16',
    title: 'Project: finish, show and name your work',
    minutes: 13,
    goals: [
      'Finish the chart, the analysis and a clean recording',
      'Show the work with a clear, specific request',
      'Name the project on a résumé, in a portfolio and in an interview',
    ],
    steps: [
      {
        say: 'You made something real. This lesson finishes it and shows how to tell people about it, in a way an employer, a teacher or a bandmate understands.',
        board: {
          title: 'Finish and show it',
          lines: [
            'A clean chart, with a second key',
            'A one-page analysis',
            'A clean recording',
            'A one-line pitch',
          ],
        },
      },
      {
        say: 'The chart first. Put the title, key, tempo, time signature and your name at the top. Chords sit in clear bars with numerals under. Save a PDF.',
        board: {
          title: 'A finished chart',
          lines: [
            'Title, your name, the date',
            'Key   Tempo   Time   Form (V8 C8)',
            'Bars with letters, numerals underneath',
            'Notes: borrowed chord, seventh, bass moves',
            'The second key on page two',
          ],
        },
      },
      { say: 'Next the analysis: one page. Say the key, the form, the cadences and what your extra color does. Write it for a reader who knows less theory than you.' },
      {
        say: 'Here is a model paragraph, from the example song. Notice that it is short, specific and names each thing a listener can hear.',
        board: {
          title: 'A one-paragraph analysis',
          lines: [
            'The verse is in G major and ends on a half cadence.',
            'The chorus ends with D7 to G, an authentic cadence.',
            'A borrowed F (♭VII) in bar 14 adds a darker turn.',
            'The verse opens with I, vi, IV and V.',
            'Name the key, the form, the cadences and the color.',
          ],
        },
      },
      { say: 'Now a clean recording. Find a quiet room, hold the phone still and count in. Play straight through. If you stumble, keep going. Keep the best take.' },
      { say: 'Show it. Send the chart and recording to two people, with one line on what it is and what you want from them. Specific questions get answers.' },
      {
        check: {
          ask: 'You send your song to a friend. Which request gets the most useful answer?',
          replies: ['Do you like it?', 'Is it good?', 'Tell me where it felt finished and where it felt odd', 'Rate it from one to ten'],
          right: 2,
          why: 'A specific question about finishing and oddness gives you something to act on. Vague questions get a polite yes.',
        },
      },
      {
        say: 'Say it in one line. Keep it short, specific and true. This is the sentence you will use again and again when someone asks what you made.',
        board: {
          title: 'Say it in one line',
          lines: [
            'Short: I wrote and charted a 16-bar song.',
            'Specific: it has a half cadence and a borrowed chord.',
            'Proof: a PDF chart and a recording.',
            'Ask: which part felt finished? Which felt odd?',
          ],
        },
      },
      {
        say: 'On a résumé, treat it like any project: a verb, what you made and a detail. Keep each line true. Here are lines you might adapt.',
        board: {
          title: 'On a résumé',
          lines: [
            'Wrote and charted an original 16-bar song',
            'Analyzed it in Roman numerals; wrote it in two keys',
            'Recorded a demo and revised it from listener feedback',
            'Keep it true: one line each, no big claims',
            'Link to a folder with the PDF and the audio',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best résumé line for the project?',
          replies: ['Music expert', 'Wrote and charted an original 16-bar song with a demo recording', 'Did some music stuff', 'Knows everything about harmony'],
          right: 1,
          why: 'A strong line names a verb, the thing made and a detail that can be checked. Vague claims tell a reader nothing and cannot be backed up.',
        },
      },
      { say: 'A portfolio can be simple: a shared folder with the chart PDF, the analysis page and the audio. Name files clearly, and test the link.' },
      { say: 'In an interview, use the situation, what you did and the result. Say it in two sentences, then stop and let them ask more.' },
      {
        check: {
          ask: 'In an interview, how should you describe the project?',
          replies: ['Read the whole chart aloud', 'Say that it was easy', 'Say nothing about it', 'Say the situation, what you did and the result'],
          right: 3,
          why: 'Situation, action and result give a listener a story in a few seconds. Reading the chart is too long, and downplaying it hides your work.',
        },
      },
      { say: 'What next? MUS 203, Composition and Songwriting, adds a melody and words. MUS 301 covers recording and performing. MUS 102 sharpens your ear.' },
      { pause: 'Any questions about finishing, or about what to learn next? This is the last lesson of the class, so now is the time.' },
      {
        lab: {
          title: 'The performance check',
          at: 1,
          intro: 'Come to the piano. Ravi plays your kind of song straight through, with a slip on purpose, to show you how to keep going.',
          steps: [
            {
              do: 'Play the song through at a steady tempo',
              see: 'The chords flow. A steady pulse matters more than any single chord.',
            },
            {
              do: 'Hit a wrong chord in bar six and keep going',
              see: 'Most listeners barely notice. Keeping the beat hides a slip; stopping makes it loud.',
            },
            {
              do: 'Stop and start again at bar six',
              ask: 'You slip in bar six while playing for friends. What is best?',
              replies: ['Keep the beat and play on', 'Stop and start over', 'Explain the mistake aloud'],
              right: 0,
              why: 'The music is the beat. Playing on keeps it alive, and most slips pass unnoticed. Stopping and explaining draw attention to the mistake.',
            },
          ],
          record: 'In your own words: one thing you learned from making this song.',
          after: 'That is the project. You made it, you checked it, and you can show it.',
        },
      },
      { say: 'One last calculation, the sort you use when you share a recording.' },
      {
        solve: {
          title: 'How long is the demo?',
          prompt: 'Your demo has 16 bars in 4/4 at 96 beats per minute. How long is it, in seconds?',
          answer: 40,
          unit: 'seconds',
          hints: [
            '16 bars of 4 beats is 64 beats.',
            'At 96 beats per minute, 64 beats take 64 ÷ 96 of a minute.',
          ],
          solution: '16 × 4 = 64 beats. 64 ÷ 96 = 2/3 of a minute, which is 40 seconds.',
          after: '40 seconds, short enough to send to anyone.',
        },
      },
      {
        explain: {
          ask: 'Describe your project as you would in an interview: what you made, what you did and what happened.',
          look: ['wrote', 'charted', 'recorded', 'chord', 'feedback', 'revised'],
          model: 'I wrote a 16-bar song and charted its chords with Roman numerals. I recorded a demo, got feedback from a listener and revised one chord. The result is a chart in two keys and a recording.',
        },
      },
    ],
    recap: [
      'A finished chart has a header, bars with letters and numerals, notes on the extras and a second key.',
      'A short analysis names the key, form, cadences and what the extra color does.',
      'Show your work with a specific request, and keep the pitch short, specific and true.',
      'On a résumé use a verb and a detail; in a portfolio use a clean shared folder; in an interview, situation, action, result.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work to show others' },
      { term: 'demo', means: 'a simple recording that shows how a song goes' },
      { term: 'pitch', means: 'a short description meant to interest someone' },
      { term: 'résumé line', means: 'one short, true sentence about something you did' },
      { term: 'clean take', means: 'a recording played straight through without stops' },
    ],
    homework: {
      deed: 'Finish your song and share it with two people',
      how: '1. Make the final chart: header, 16 bars with letters and numerals, and the second key. 2. Write the one-page analysis. 3. Record a clean take. 4. Put the three files in one folder and send the link to two people with one specific question. 5. Write your one-line résumé entry and a two-sentence interview answer.',
      link: 'https://musescore.org',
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
  {
    ask: 'In B♭ major (B♭ C D E♭ F G A), what is the iii chord?',
    replies: ['D major', 'D minor: D F A', 'C minor: C E♭ G', 'E♭ major: E♭ G B♭'],
    right: 1,
    why: 'The third note of B♭ major is D. D F A uses notes of the key, and its third (F) is a minor third above D, so the chord is D minor.',
  },
  {
    ask: 'The notes F, A and C are played with A as the lowest note. How is the chord written, and what is it called?',
    replies: ['F/C, second inversion', 'Am, root position', 'F/A, first inversion', 'F/A, second inversion'],
    right: 2,
    why: 'F, A and C is F major. The lowest note, A, is its third, so it is first inversion, written F/A. The slash names the bass note.',
  },
  {
    ask: 'In ii7 to V7 in C (Dm7 to G7), the third of Dm7 is F. What does that note become in G7?',
    replies: ['Its root', 'Its fifth', 'Its third', 'Its seventh'],
    right: 3,
    why: 'G7 is G B D F, and F is its seventh. The third of ii7 becomes the seventh of V7, and the guide tones link the chords smoothly.',
  },
  {
    ask: 'A song in G goes G, Em, C, D. The singer needs it a whole step lower. What are the new chords?',
    replies: ['F, Dm, B♭, C', 'F♯, D♯m, B, C♯', 'A, F♯m, D, E', 'F, Em, B♭, C'],
    right: 0,
    why: 'Down a whole step: G to F, Em to Dm, C to B♭, D to C. The numbers 1, 6-, 4, 5 stay the same, and minor stays minor.',
  },
  {
    ask: 'A client’s chorus in C has an F chord that sounds flat. Which chord could replace it without changing its job?',
    replies: ['G major', 'A minor', 'D minor', 'B diminished'],
    right: 2,
    why: 'F (IV) is a predominant. D minor (ii) is also a predominant, so the swap keeps the harmonic sentence. G is a dominant and A minor is a tonic substitute.',
  },
  {
    ask: 'You are planning an 8-bar verse that should leave the chorus feeling like an arrival. How should the verse end?',
    replies: ['With an authentic cadence', 'With a plagal cadence', 'With a deceptive cadence', 'With a half cadence on V'],
    right: 3,
    why: 'A half cadence ends on V and hangs open. The chorus then lands on I with a sense of arrival. An authentic cadence would close the verse.',
  },
  {
    ask: 'You tap along to a song and count 33 taps in 15 seconds. What is the tempo?',
    replies: ['120 BPM', '132 BPM', '99 BPM', '165 BPM'],
    right: 1,
    why: 'Fifteen seconds is a quarter of a minute, so multiply by 4. 33 × 4 = 132 beats per minute.',
  },
  {
    ask: 'A loop of Am, F, C, G can be read in C major or A minor. What decides which key it is in?',
    replies: ['The chord that feels like home when the loop rests', 'The loudest chord', 'The first chord only', 'The chord with the longest name'],
    right: 0,
    why: 'The key is where the music feels at rest. Ending on C makes it C major; ending on Am makes it A minor. The notes are the same.',
  },
  {
    ask: 'A pianist’s right hand holds E A C for Am. The next chord is F. Which voicing of F moves the hand the least?',
    replies: ['C F A', 'A C F', 'E G C', 'F A C'],
    right: 3,
    why: 'E A C to F A C changes only E to F; A and C stay. The other voicings make the hand leap or change the chord.',
  },
  {
    ask: 'You charted a popular song by ear for your band. What is the fair use of that chart?',
    replies: ['Sell copies online', 'Post it as your own song', 'Rehearse with your band, and do not post or sell it', 'Print it in a book'],
    right: 2,
    why: 'The song belongs to its writers. A chart for personal practice and band rehearsal is fine, but posting or selling it needs a licensed version.',
  },
];
