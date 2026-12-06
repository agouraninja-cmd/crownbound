// MUS 101 — Music Fundamentals. Professor Callum Fairbrother, the Music Room, in
// the Great Theater. Four lessons and the final test; the shape is written at
// the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mus101-1',
    title: 'Pitch, the staff and reading notes',
    minutes: 13,
    goals: [
      'Say what pitch is, and what an octave does to it',
      'Name notes on the treble and bass staff, ledger lines included',
      'Use sharps, flats and naturals, and tell a half step from a whole step',
    ],
    steps: [
      {
        say: 'Welcome to Music Fundamentals. I play cello all day and guitar on Fridays, and all of it starts with the page you are about to learn to read.',
        board: {
          title: 'Pitch, the Staff and Reading Notes',
          lines: [
            'Pitch: how high or low a sound is',
            'Seven letters: A B C D E F G, then again',
            'Five lines and four spaces: the staff',
            'Treble clef, bass clef, middle C',
            'Sharps, flats, half steps and whole steps',
          ],
        },
      },
      { say: 'Sound is vibration. Pluck a string and it shakes back and forth. The faster it shakes, the higher the pitch you hear.' },
      { say: 'We count the shaking in hertz, vibrations a second. The tuning fork on the table rings at 440 hertz. Come over and meet it.' },
      {
        lab: {
          title: 'The tuning fork and the table',
          at: 0,
          intro: 'Come to the demonstration table. Ravi has two tuning forks laid out. We will hear what pitch really is.',
          steps: [
            {
              do: 'Strike the first fork on your knee',
              see: 'A clean, steady, thin tone. It is the note A, and the fork is stamped 440. Its prongs are swinging back and forth 440 times every second.',
            },
            {
              do: 'Touch its stem to the tabletop',
              see: 'The whole table sings, much louder than the fork alone. The wood vibrates with the fork and moves more air. That is what a piano soundboard does.',
            },
            {
              do: 'Strike the second fork, stamped 880',
              see: 'The same note A, but higher and brighter. It sounds like the first one, only lighter. Your ear hears them as the same letter.',
            },
            {
              do: 'Work out how the two are related',
              ask: 'The forks ring at 440 and 880 hertz. What is the relationship between them?',
              replies: ['880 is double 440: an octave higher', '880 is 440 plus a little: a half step', '880 is a different note entirely'],
              right: 0,
              why: 'Double the frequency and you land on the same letter name, one octave up. Halve it and you go one octave down. Every octave is a doubling.',
            },
          ],
          record: 'In your own words: what makes one pitch higher than another?',
          after: 'Every instrument you will ever play does this: something vibrates, and the speed of the vibration is the pitch.',
        },
      },
      {
        say: 'Music uses seven letter names: A, B, C, D, E, F, G. After G, start over at A, higher. The distance from one letter to the same letter is an octave.',
        board: {
          title: 'The musical alphabet',
          lines: [
            'A  B  C  D  E  F  G  A  B  C ...',
            'Up the alphabet: higher. Down: lower.',
            'Same letter, 8 letters apart = an octave',
            'Octave up: frequency x 2',
            'Octave down: frequency / 2',
          ],
        },
      },
      {
        say: 'Now we write pitch down. The staff is five lines and four spaces. Higher on the staff means higher in sound. Count lines from the bottom.',
        board: {
          title: 'The staff and the treble clef',
          lines: [
            'Staff: 5 lines, 4 spaces, counted from the bottom up',
            'The treble clef (G clef) curls around the 2nd line: G',
            'Treble lines, bottom to top:  E G B D F',
            'Treble spaces, bottom to top: F A C E',
            'Voices, violin, flute, right hand of the piano',
          ],
        },
      },
      { say: 'A note is a position. Where it sits tells you its letter, but only the clef says how to read it. Change the clef and the same spot is a new letter.' },
      { say: 'People remember the lines with Every Good Boy Does Fine. The spaces spell the word FACE, bottom to top. Say it out loud once.' },
      {
        check: {
          ask: 'A note sits on the bottom line of the treble staff. Which note is it?',
          replies: ['E', 'F', 'G', 'D'],
          right: 0,
          why: 'The treble lines from the bottom are E, G, B, D, F. The note in the first space above that line is F, the first letter of FACE.',
        },
      },
      {
        say: 'Low sounds go on the bass clef. Its two dots sit around the 4th line, which is F. Cello, tuba and the piano\'s left hand read it.',
        board: {
          title: 'The bass clef',
          lines: [
            'The bass clef (F clef): two dots around the 4th line, F',
            'Bass lines, bottom to top:  G B D F A',
            'Bass spaces, bottom to top: A C E G',
            'Good Boys Do Fine Always',
            'All Cows Eat Grass',
          ],
        },
      },
      {
        say: 'Notes can run past the staff. A short extra line is a ledger line. Middle C sits on one just below the treble staff, and just above the bass staff.',
        board: {
          title: 'Middle C joins the two staves',
          lines: [
            'Middle C = C4, near the middle of the piano',
            'Treble staff: a ledger line below the bottom line',
            'Bass staff: a ledger line above the top line',
            'One note, two ways to write it',
            'Pianists read both staves at once (the grand staff)',
          ],
        },
      },
      { say: 'I cannot tell you how often I have seen a student read bass notes as treble. Check the clef first, every single time, before you read a note.' },
      {
        check: {
          ask: 'A note sits in the top space of the bass staff, below the top line. Which note is it?',
          replies: ['C', 'E', 'A', 'G'],
          right: 3,
          why: 'The bass spaces from the bottom are A, C, E, G, so the top space is G. The line above it is A. Do not mix the lines (G B D F A) with the spaces.',
        },
      },
      { say: 'Black keys have two names. The key between C and D is C sharp or D flat. Which name is used depends on the key of the music, which we get to soon.' },
      { pause: 'Questions about the staff or the clefs? Take a moment. Everything else in music reading sits on this.' },
      {
        say: 'One more idea before the piano. The distance between neighbor keys is a half step, the smallest step we use. Two half steps make a whole step.',
        board: {
          title: 'Half steps, sharps and flats',
          lines: [
            'Half step: to the very next key, black or white',
            'Whole step: two half steps',
            'Sharp (♯): up a half step. Flat (♭): down a half step.',
            'Natural (♮): cancels a sharp or flat',
            'White-key half steps: E to F and B to C only',
          ],
        },
      },
      {
        lab: {
          title: 'Finding your way on the keyboard',
          at: 1,
          intro: 'Come to the piano. Ravi has the lid open. We will find middle C and walk up the keys, half step by half step.',
          steps: [
            {
              do: 'Find a group of two black keys',
              see: 'The black keys come in groups of two and then three, again and again. That pattern is how a pianist never gets lost.',
            },
            {
              do: 'Play the white key just left of the two black keys',
              see: 'That is C. The one near the middle of the piano is middle C, the note the ledger line stood for.',
            },
            {
              do: 'Play C, then the black key right above it',
              see: 'You moved up one half step. That key is C sharp. Called from the other side, as D flat, it is the very same key.',
            },
            {
              do: 'Play E, then the next white key',
              ask: 'E to F has no black key between them. How big is that step?',
              replies: ['A half step', 'A whole step', 'A step and a half'],
              right: 0,
              why: 'No key sits between E and F, so they are neighbors: one half step. The same is true of B and C. Everywhere else the white keys have a black key between.',
            },
          ],
          record: 'In your own words: how do you find middle C on a keyboard?',
          after: 'Now the notes on the page have places under your fingers.',
        },
      },
      {
        solve: {
          title: 'Octaves of A',
          prompt: 'The A above middle C is 440 hertz. What is the frequency in hertz of the A one octave BELOW it?',
          answer: 220,
          unit: 'hertz',
          hints: [
            'Each octave up doubles the frequency. Each octave down halves it.',
            'Half of 440 is 220.',
          ],
          solution: 'One octave down halves the frequency: 440 ÷ 2 = 220 hertz. Two octaves down would be 110, and one octave up would be 880.',
          after: 'Same letter, doubled or halved. That doubling is why an octave sounds like the same note.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how the treble clef and the bass clef divide the notes between them, and where middle C lives.',
          look: ['treble', 'bass', 'high', 'low', 'middle C', 'ledger'],
          model: 'The treble clef covers higher notes and the bass clef lower ones. Middle C sits between them, on a ledger line below the treble staff or above the bass staff.',
        },
      },
    ],
    recap: [
      'Pitch is how fast something vibrates. An octave doubles the frequency and keeps the letter name.',
      'Treble lines: E G B D F, spaces F A C E. Bass lines: G B D F A, spaces A C E G.',
      'Middle C sits on a ledger line between the two staves.',
      'A half step is to the next key. A whole step is two. Sharps raise and flats lower by a half step.',
    ],
    words: [
      { term: 'pitch', means: 'how high or low a sound is, set by how fast it vibrates' },
      { term: 'octave', means: 'the distance between a note and the next one with the same letter; double the frequency' },
      { term: 'staff', means: 'the five lines and four spaces on which notes are written' },
      { term: 'clef', means: 'the sign at the start of a staff that says which lines are which notes' },
      { term: 'ledger line', means: 'a short extra line for a note above or below the staff' },
      { term: 'half step', means: 'the smallest step: from a key to the very next key' },
      { term: 'sharp', means: 'a sign that raises a note by one half step' },
      { term: 'flat', means: 'a sign that lowers a note by one half step' },
    ],
    homework: {
      deed: 'Find every note name on a keyboard, and name 10 notes from a song sheet',
      how: 'Open a free online piano keyboard or use a real one. Find middle C, then play and say every white key up to the next C. Then open any beginner song sheet and say aloud the letter name of the first ten notes. Check yourself against the letters printed under a notes-with-letters version.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mus101-2',
    title: 'Rhythm, meter and time signatures',
    minutes: 13,
    goals: [
      'Count note and rest values against a steady beat',
      'Read 4/4, 3/4 and 6/8, and say what the two numbers mean',
      'Add up the beats in a measure, using dots and ties',
    ],
    steps: [
      {
        say: 'Pitch tells you which note. Rhythm tells you when, and for how long. Without rhythm, a melody is just a list of pitches.',
        board: {
          title: 'Rhythm, Meter and Time Signatures',
          lines: [
            'The beat: the steady pulse you tap your foot to',
            'Note values: how many beats each note lasts',
            'Measures and bar lines',
            'Time signatures: 4/4, 3/4, 6/8',
            'Dots and ties make notes longer',
          ],
        },
      },
      { say: 'Start with the beat. Put on any song and tap your foot. That steady pulse is the beat. It does not change as the notes above it change.' },
      {
        say: 'Note shapes tell you how long to hold. In the most common meter, a quarter note gets one beat. Everything else is a fraction or a multiple of that.',
        board: {
          title: 'Note values (quarter = 1 beat)',
          lines: [
            'Whole note: 4 beats',
            'Half note: 2 beats',
            'Quarter note: 1 beat',
            'Eighth note: 1/2 beat (two to a beat)',
            'Sixteenth note: 1/4 beat (four to a beat)',
          ],
        },
      },
      { say: 'Each note has a rest of the same length: a silence you count but do not play. A rest is music too. Skipping one is a very common rhythm mistake.' },
      {
        say: 'Bar lines slice music into measures. The time signature says what a measure holds: top, beats a measure; bottom, which note is the beat.',
        board: {
          title: 'Reading a time signature',
          lines: [
            '4/4: four beats a measure, quarter note = 1 beat',
            '3/4: three beats a measure, quarter note = 1 beat',
            '2/4: two beats a measure',
            'Bottom number 4 = quarter note, 8 = eighth note',
            '4/4 is also called common time',
          ],
        },
      },
      {
        check: {
          ask: 'In 3/4, how many quarter-note beats are in each measure?',
          replies: ['Four', 'Three', 'Six', 'Seven'],
          right: 1,
          why: 'The top number is the number of beats in a measure: three. The bottom 4 says the beat is a quarter note. A waltz feels like ONE-two-three.',
        },
      },
      { say: 'Eighth notes are usually joined by a beam across the top, so you can see the beats at a glance. Two beamed eighths fill one quarter-note beat.' },
      { say: 'Beats are not all equal. In 4/4 the first beat is strongest, the third is medium, and two and four are light. That pattern is the meter.' },
      {
        say: 'Now to make a note longer. A dot after a note adds half its value. A tie joins two notes into one longer sound.',
        board: {
          title: 'Dots and ties',
          lines: [
            'Dot adds half: dotted half = 2 + 1 = 3 beats',
            'Dotted quarter = 1 + 1/2 = 1 1/2 beats',
            'A tie adds the two notes: half tied to quarter = 3 beats',
            'Ties join notes of the same pitch only',
          ],
        },
      },
      {
        say: 'Let me work a measure for you in 4/4. A dotted half is 3 beats. A quarter is 1. Three plus one is four, so that measure is exactly full.',
        board: {
          title: 'Does the measure add up? (4/4)',
          lines: [
            'Dotted half + quarter = 3 + 1 = 4   full',
            'Half + quarter + quarter = 2 + 1 + 1 = 4   full',
            'Quarter + 2 eighths + half = 1 + 1 + 2 = 4   full',
            'Dotted quarter + eighth + half = 1.5 + .5 + 2 = 4',
          ],
        },
      },
      { say: 'A tie is how a note crosses a bar line. A held note that must cover five beats in 4/4 is a whole note tied to a quarter in the next measure.' },
      { pause: 'Any questions on how the measures add up? That arithmetic is the heart of counting rhythm.' },
      {
        say: 'Drummers do not count in their heads alone. They say it. Eighth notes get an and: one-and-two-and-three-and-four-and. Come to the drum corner.',
      },
      {
        lab: {
          title: 'Feeling three meters on the drums',
          at: 2,
          intro: 'Come to the drum corner. Ravi sits behind a hand drum and will play. We will feel the beat in three different meters.',
          steps: [
            {
              do: 'Tap a steady beat and count 1-2-3-4',
              see: 'You hear four evenly spaced pulses, with the first one a little stronger. This is 4/4. Most pop, rock and folk songs live here.',
            },
            {
              do: 'Switch to a 1-2-3, 1-2-3 count',
              see: 'The accent now falls every third beat: BOOM-tap-tap, BOOM-tap-tap. That lilting swing is 3/4, the waltz.',
            },
            {
              do: 'Count 1-2-3-4-5-6 with the accent on 1 and 4',
              see: 'It rolls like a gentle rocking horse: ONE-two-three, FOUR-five-six. Six eighth notes in two groups of three. That is 6/8.',
            },
            {
              do: 'Decide how many big beats you feel in 6/8',
              ask: 'In 6/8, played at a fair pace, how many main pulses do you feel in a measure?',
              replies: ['Six', 'Two', 'Three', 'Eight'],
              right: 1,
              why: 'You feel two big pulses, each divided in three. Six eighth notes are counted as two groups of three. Six on top is the number of eighths, not the number of big beats.',
            },
          ],
          record: 'In your own words: how does 3/4 feel different from 4/4?',
          after: 'Meter is a feeling in your body before it is a number on the page.',
        },
      },
      {
        say: '6/8 is a compound meter. Each beat splits into threes. 4/4 and 3/4 are simple meters, where each beat splits into twos.',
        board: {
          title: 'Simple vs compound',
          lines: [
            'Simple meter: each beat splits into 2  (4/4, 3/4, 2/4)',
            'Compound meter: each beat splits into 3  (6/8, 9/8, 12/8)',
            '6/8: two beats, each a dotted quarter',
            'A dotted quarter = 3 eighth notes',
          ],
        },
      },
      {
        check: {
          ask: 'In 6/8, how many eighth notes does a dotted quarter plus a dotted quarter make?',
          replies: ['Four', 'Five', 'Six', 'Eight'],
          right: 2,
          why: 'A dotted quarter is 1.5 quarter beats, which is 3 eighths. Two of them make 6 eighths: a full measure of 6/8.',
        },
      },
      {
        solve: {
          title: 'Fill the measure',
          prompt: 'A measure in 4/4 holds a dotted half note, an eighth note, and then one more note to fill it. How many beats (quarter = 1) must the last note last?',
          answer: 0.5,
          unit: 'beats',
          accept: ['1/2', 'half a beat', '.5'],
          hints: [
            'A dotted half is 3 beats. An eighth note is half a beat.',
            '3 + 0.5 = 3.5 beats so far. The measure needs 4.',
          ],
          solution: 'Dotted half = 2 + 1 = 3 beats. Eighth = 0.5. Together 3.5. A 4/4 measure holds 4, so 4 − 3.5 = 0.5 beat: another eighth note.',
          after: 'Half a beat, another eighth. Check any measure this way and you will catch mistakes in a score.',
        },
      },
      {
        note: {
          prompt: 'Write in your own words what 3/4 and 6/8 each mean, and how they feel different.',
          example: '3/4 is three quarter-note beats, a waltz. 6/8 is six eighths in two groups of three, so it feels like two bouncy beats.',
        },
      },
    ],
    recap: [
      'The beat is a steady pulse. Note values say how long each note lasts against it: whole 4, half 2, quarter 1, eighth 1/2.',
      'A time signature: top is beats a measure, bottom says which note gets the beat.',
      'A dot adds half the note\'s value. A tie joins two notes of the same pitch.',
      '6/8 is compound: six eighths felt as two groups of three.',
    ],
    words: [
      { term: 'beat', means: 'the steady pulse that you tap your foot to' },
      { term: 'measure', means: 'one bar of music, the space between two bar lines' },
      { term: 'time signature', means: 'two numbers at the start: beats a measure over the note that gets the beat' },
      { term: 'meter', means: 'the pattern of strong and weak beats' },
      { term: 'dotted note', means: 'a note made half again as long by a dot' },
      { term: 'tie', means: 'a curved line joining two notes of the same pitch into one' },
      { term: 'compound meter', means: 'a meter where each beat divides into three, like 6/8' },
    ],
    homework: {
      deed: 'Tap out the meter of five songs you like, and name each one',
      how: 'Pick five songs. For each, tap the beat and count 1-2-3-4 or 1-2-3 to find where the strong beat returns. Write down whether it is in 4, 3, or a rolling six. Most will be 4/4; try to find one in 3/4 (many waltzes, and some ballads) or 6/8 (many slow, rocking songs).',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mus101-3',
    title: 'Scales, keys and the circle of fifths',
    minutes: 13,
    goals: [
      'Build a major scale and a natural minor scale from any note',
      'Read a key signature and name its key',
      'Use the circle of fifths to find keys and relative minors',
    ],
    steps: [
      {
        say: 'A scale is a ladder of notes that a piece of music climbs and falls on. Pick a ladder, and you have picked a key.',
        board: {
          title: 'Scales, Keys and the Circle of Fifths',
          lines: [
            'The major scale: whole and half steps in a pattern',
            'The natural minor scale: another pattern',
            'Key signatures: sharps or flats at the start',
            'Relative minor: the same notes, different home',
            'The circle of fifths: a map of every key',
          ],
        },
      },
      {
        say: 'The major scale is the sound of do-re-mi. It uses a pattern of steps you can build from any starting note. W is whole, H is half.',
        board: {
          title: 'The major scale',
          lines: [
            'Pattern: W  W  H  W  W  W  H',
            'C major: C D E F G A B C  (all white keys)',
            'Half steps fall at E-F and B-C: places 3-4 and 7-8',
            'The first note is the tonic, the home note',
          ],
        },
      },
      {
        say: 'On the white keys, starting at C, the pattern falls out for free: half steps at E to F and B to C. C major has no sharps and no flats.',
      },
      {
        say: 'Start on G instead and use the same pattern. G A B C D E, then you need a whole step up from E. The white key F is only a half step. So you raise it.',
        board: {
          title: 'G major, built by the pattern',
          lines: [
            'G  A  B  C  D  E  F♯  G',
            ' W  W  H  W  W  W  H',
            'F is a half step above E: we need a whole step, so F♯',
            'G major has one sharp: F♯',
          ],
        },
      },
      {
        check: {
          ask: 'Build D major with W W H W W W H. Which two notes are sharp?',
          replies: ['F♯ and C♯', 'B♭ and E♭', 'F♯ only', 'C♯ and G♯'],
          right: 0,
          why: 'D, E (W), F♯ (W), G (H), A (W), B (W), C♯ (W), D (H). The third and seventh notes need raising: F♯ and C♯. D major has two sharps.',
        },
      },
      {
        say: 'The key signature puts the sharps or flats once at the start. If F♯ is in it, every F on the page is played as F♯.',
        board: {
          title: 'Key signatures',
          lines: [
            'Order of sharps: F C G D A E B',
            'Order of flats:  B E A D G C F',
            'One sharp = G major. Two = D. Three = A. Four = E.',
            'One flat = F major. Two = B♭. Three = E♭. Four = A♭.',
            'No sharps or flats: C major (or A minor)',
          ],
        },
      },
      { say: 'A shortcut for sharp keys: take the last sharp and go up a half step. F♯ and C♯ end on C♯; up a half step is D, so D major.' },
      { say: 'For flat keys, the next-to-last flat names the key. B♭ and E♭: the next-to-last is B♭, so B♭ major. One flat only is F major; learn that one by heart.' },
      {
        check: {
          ask: 'A key signature has three flats: B♭, E♭ and A♭. What major key is it?',
          replies: ['A♭ major', 'B♭ major', 'E♭ major', 'F major'],
          right: 2,
          why: 'With flats, the next-to-last flat names the major key. The flats in order are B♭, E♭, A♭, so the next-to-last is E♭: E♭ major.',
        },
      },
      { say: 'The first note is the tonic, the one the whole key leans toward. The seventh note sits a half step below it and pulls up hard: the leading tone.' },
      { say: 'Say the notes of a major scale aloud as do re mi fa sol la ti do. Your ear already knows this ladder, and the last note wants to land on home.' },
      { pause: 'Questions on building a scale or reading a signature? Take a moment before the minor side of things.' },
      {
        say: 'The natural minor scale sounds darker. Every major key has a relative minor with exactly the same notes, starting on its sixth note.',
        board: {
          title: 'The natural minor scale',
          lines: [
            'Pattern: W  H  W  W  H  W  W',
            'A minor: A B C D E F G A (all white keys)',
            'Relative minor: start on the 6th note of the major scale',
            'C major and A minor share a key signature',
            'Harmonic minor: raise the 7th (A B C D E F G♯ A)',
          ],
        },
      },
      { say: 'A scale on paper is only half of it. Come hear what these patterns really sound like, at the piano with Ravi.' },
      {
        lab: {
          title: 'Major and minor at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play C major, then G major, then A minor. Listen for what the black key does.',
          steps: [
            {
              do: 'Play C major, white keys from C up to C',
              see: 'It sounds bright and finished, and the last C feels like home. The half steps E-F and B-C are the only places the keys are neighbors.',
            },
            {
              do: 'Play G major from G up to G, with the black key F♯',
              see: 'Bright, like C major. The F♯ is a half step under the top G, a leading tone that pulls up to it. A plain F there would sound wrong for this scale.',
            },
            {
              do: 'Play A minor, white keys from A up to A',
              see: 'Same keys as C major, but starting on A. The mood turns darker and a little sad. The home note is now A.',
            },
            {
              do: 'Name which note is home in A minor',
              ask: 'A minor and C major use exactly the same notes. What makes one major and the other minor?',
              replies: ['Which note the music treats as home', 'The number of sharps in each', 'Whether the piano is tuned differently'],
              right: 0,
              why: 'Same notes, different home. Start and end on C and you hear major; start and end on A and you hear minor. The home note and the step pattern from it decide the mood.',
            },
          ],
          record: 'In your own words: how does the sound change when you start the same notes on A instead of C?',
          after: 'A key is not just a list of notes. It is which note feels like home.',
        },
      },
      {
        say: 'Now the map. Up a perfect fifth, seven half steps, adds a sharp. Down a fifth adds a flat. Bend it into a clock and it closes: the circle of fifths.',
        board: {
          title: 'The circle of fifths (major keys)',
          lines: [
            'Clockwise, up a fifth, one more sharp each step:',
            'C  G  D  A  E  B  F♯(6 sharps)',
            'Counterclockwise, down a fifth, one more flat:',
            'C  F  B♭  E♭  A♭  D♭  G♭(6 flats)',
            'Inside: each key\'s relative minor (C: Am, G: Em)',
          ],
        },
      },
      {
        solve: {
          title: 'Sharps in a key',
          prompt: 'Using the circle of fifths: how many sharps are in the key signature of A major?',
          answer: 3,
          hints: [
            'Count up the circle from C: C (0), G (1), D (2), then A.',
            'A major has F♯, C♯ and G♯.',
          ],
          solution: 'Going clockwise from C, each key adds one sharp: G has 1, D has 2, A has 3. The sharps are F♯, C♯ and G♯ (the first three in the order F C G D A E B).',
          after: 'Three sharps. You can do this for any key in seconds now, with no memorizing.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend how to find the relative minor of a major key, and what it shares with that key.',
          look: ['sixth', 'same notes', 'key signature', 'relative', 'minor'],
          model: 'The relative minor starts on the sixth note of the major scale. It uses exactly the same notes and the same key signature, only with a different note as home.',
        },
      },
    ],
    recap: [
      'A major scale follows W W H W W W H from any starting note. The natural minor follows W H W W H W W.',
      'A key signature collects the sharps or flats once at the start. Sharps run F C G D A E B; flats run B E A D G C F.',
      'Every major key has a relative minor on its sixth note that shares its signature.',
      'The circle of fifths: each step clockwise adds a sharp, each step counterclockwise adds a flat.',
    ],
    words: [
      { term: 'scale', means: 'an ordered ladder of notes within an octave' },
      { term: 'tonic', means: 'the first note of a scale and the home note of the key' },
      { term: 'key signature', means: 'the sharps or flats at the start of a staff that belong to the key' },
      { term: 'relative minor', means: 'the minor key that shares a key signature with a major key' },
      { term: 'circle of fifths', means: 'a diagram of the keys in order of a perfect fifth, one more sharp or flat each step' },
      { term: 'natural minor', means: 'the minor scale with pattern W H W W H W W' },
      { term: 'harmonic minor', means: 'a minor scale with its seventh note raised' },
    ],
    homework: {
      deed: 'Build four major scales on paper, and check them against a keyboard',
      how: 'Write out C, G, F and D major scales note by note using W W H W W W H, and mark the sharps or flats. Then play each on a keyboard or an online piano. If the last notes sound unfinished, a step is wrong. Then write the relative minor of each (6th note up) and play it too.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mus101-4',
    title: 'Intervals and chords: how notes stack',
    minutes: 13,
    goals: [
      'Name an interval by its number and its quality',
      'Build major, minor, diminished and augmented triads',
      'Spell a chord from its root using half steps',
    ],
    steps: [
      {
        say: 'Two notes at once, or one after another, make an interval. Three notes stacked make a chord. Songs are built from these two ideas.',
        board: {
          title: 'Intervals and Chords',
          lines: [
            'Interval: the distance between two notes',
            'Number: count letter names, inclusive',
            'Quality: major, minor, perfect, augmented, diminished',
            'Triad: three notes stacked in thirds',
            'Four kinds of triad, built from the root',
          ],
        },
      },
      {
        say: 'First the number. Count the letter names from the lower note to the upper one, including both. C up to E: C, D, E is three, so it is a third.',
        board: {
          title: 'Naming the number',
          lines: [
            'C to D: second.   C to E: third.',
            'C to F: fourth.   C to G: fifth.',
            'C to A: sixth.    C to B: seventh.',
            'C to C (next one up): octave',
            'The same letter twice: a unison',
          ],
        },
      },
      { say: 'Why count letters first? C up to E and C up to F♭ are both four half steps, but one is a third and one a fourth. The letters keep spelling honest.' },
      {
        say: 'The number is not enough. A third can be wide or narrow. The quality tells which, and we find it by counting half steps. Here is the table.',
        board: {
          title: 'Intervals above C, in half steps',
          lines: [
            'm2 = 1    M2 = 2    m3 = 3    M3 = 4    P4 = 5',
            'tritone = 6',
            'P5 = 7    m6 = 8    M6 = 9    m7 = 10    M7 = 11',
            'P8 (octave) = 12',
            'm = minor, M = major, P = perfect',
          ],
        },
      },
      { say: 'Fourths, fifths and octaves are called perfect. Seconds, thirds, sixths and sevenths come in two sizes: major, or minor, a half step narrower.' },
      { say: 'Quick example: G up to B is four half steps, a major third, and B up to D is three, a minor third. So G, B, D is G major. Same recipe, any root.' },
      { say: 'The tritone is six half steps, exactly halfway round the octave. It sounds restless, and is an augmented fourth or diminished fifth. Blues uses it.' },
      {
        check: {
          ask: 'C up to E♭: it is a third by letters. How many half steps, and so what quality?',
          replies: ['4 half steps: major third', '3 half steps: minor third', '3 half steps: major third', '5 half steps: perfect fourth'],
          right: 1,
          why: 'C to E♭ is three half steps: C, C♯, D, E♭. Three half steps is a minor third. C to E (four) would be a major third.',
        },
      },
      {
        say: 'Now stack thirds: a root, a third above it, another third above that. Three notes make a triad, and the size of the two thirds sets its color.',
        board: {
          title: 'The four triads',
          lines: [
            'Major:      M3 + m3   root 0, 4, 7   C E G',
            'Minor:      m3 + M3   root 0, 3, 7   C E♭ G',
            'Diminished: m3 + m3   root 0, 3, 6   C E♭ G♭',
            'Augmented:  M3 + M3   root 0, 4, 8   C E G♯',
            'Numbers are half steps above the root',
          ],
        },
      },
      {
        say: 'Major is bright and settled. Minor is darker. Diminished is tense and wants to resolve. Augmented floats, unsettled.',
      },
      {
        check: {
          ask: 'Which set of notes spells an A minor triad?',
          replies: ['A C♯ E', 'A C E', 'A C E♭', 'A B♭ E'],
          right: 1,
          why: 'Minor is root, then 3 half steps, then 7. From A: C is three up, E is seven up. A C E is all white keys. A C♯ E would be A major.',
        },
      },
      { say: 'In a chord, the root is the note it is named for and built on. The third above it gives the color, and the fifth gives the chord its strength.' },
      { say: 'Name it by how it is built, not by its sound alone. Spell from the root, count thirds, and name the chord. Ears come later; this is the sure method.' },
      { pause: 'Questions on counting half steps or on the four triads? This table is the one to know cold.' },
      {
        say: 'Chords are named by root and quality: C major, A minor, B diminished. On a chord chart, C means C major and Am means A minor.',
        board: {
          title: 'Chord symbols',
          lines: [
            'C: C major (C E G)',
            'Cm  or  C-: C minor (C E♭ G)',
            'C°  or  Cdim: C diminished',
            'C+  or  Caug: C augmented',
            'Slash chords like C/E: C chord, E in the bass',
          ],
        },
      },
      { say: 'Almost every chord on a guitar or piano is one of these shapes, or one with a note added. Harmony and Theory takes that further.' },
      {
        lab: {
          title: 'Building triads at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play the four triads on C, one after the other. Listen, and count the half steps with me.',
          steps: [
            {
              do: 'Play C, E and G together',
              see: 'C major: warm, open and happy. C to E is four half steps and E to G is three. Together, root to top is seven.',
            },
            {
              do: 'Lower the E to E♭ and play again',
              see: 'C minor: the same chord with its middle note dropped a half step. The bright color turns darker. Only one note moved.',
            },
            {
              do: 'Lower the top note to G♭ as well',
              see: 'C diminished: tight, tense and unstable, like a question left hanging. Both thirds are minor thirds.',
            },
            {
              do: 'Raise the top of the major chord to G♯',
              ask: 'C, E, G♯ sounds eerie and unresolved. What kind of triad is it?',
              replies: ['Augmented', 'Diminished', 'Minor'],
              right: 0,
              why: 'Two major thirds stacked (C to E, E to G♯) make an augmented triad. The fifth is raised a half step, to 8 half steps from the root.',
            },
          ],
          record: 'In your own words: what changes in a chord when you lower its middle note by a half step?',
          after: 'One note moves by a half step and the whole mood of the chord changes. That is the engine of harmony.',
        },
      },
      {
        solve: {
          title: 'Spell F major',
          prompt: 'Spell the F major triad: root, then four half steps up, then three more. Type the three letter names in order, like `A C E`.',
          answer: 'F A C',
          accept: ['FAC', 'f a c'],
          hints: [
            'Four half steps above F: F, F♯, G, G♯, A. That note is A.',
            'Three more half steps above A: B♭, B, C. That note is C.',
          ],
          solution: 'F + 4 half steps = A (F, F♯, G, G♯, A). A + 3 half steps = C (A, B♭, B, C). So F major is F A C. All white keys, because the half steps fall in the right places.',
          after: 'F A C. Now try G major, then D minor. Same recipe each time.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the recipe for a major triad and a minor triad, in half steps above the root.',
          example: 'Major: root, 4 half steps, 7 half steps. Minor: root, 3 half steps, 7 half steps. Only the middle note moves.',
        },
      },
    ],
    recap: [
      'An interval has a number (count letter names) and a quality (count half steps): m3 = 3, M3 = 4, P5 = 7.',
      'A triad stacks two thirds on a root. Major 0-4-7, minor 0-3-7, diminished 0-3-6, augmented 0-4-8.',
      'Major sounds bright, minor dark, diminished tense, augmented floating.',
      'A chord symbol gives the root and quality: C, Am, B°.',
    ],
    words: [
      { term: 'interval', means: 'the distance between two notes' },
      { term: 'third', means: 'an interval spanning three letter names, like C to E' },
      { term: 'perfect fifth', means: 'seven half steps; the most stable interval after the octave' },
      { term: 'triad', means: 'a chord of three notes stacked in thirds' },
      { term: 'root', means: 'the note a chord is built on and named for' },
      { term: 'diminished', means: 'smaller than minor or perfect by a half step' },
      { term: 'augmented', means: 'larger than major or perfect by a half step' },
    ],
    homework: {
      deed: 'Spell and play 8 triads on a keyboard or fretboard',
      how: 'On a keyboard or an online piano, spell and play a major and a minor triad on C, F, G and A. Count half steps each time (4+3 for major, 3+4 for minor) before you play, then listen for bright versus dark. Write down the letters for each.',
      link: 'https://www.musictheory.net/lessons',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mus101-5',
    title: 'Counting rhythms until they are automatic',
    minutes: 12,
    goals: [
      'Count eighths and sixteenths aloud with 1 e & a',
      'Read rests and syncopation without losing the beat',
      'Find what a measure is missing, and fix it',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we practice until they are quick. Rhythm is first, because a wrong rhythm ruins a right note.',
        board: {
          title: 'Counting Rhythms Until They Are Automatic',
          lines: [
            'Say the count out loud, always',
            'Beats: 1  2  3  4',
            'Eighths: 1 & 2 & 3 & 4 &',
            'Sixteenths: 1 e & a 2 e & a',
            'Rests are beats too: count them silently',
          ],
        },
      },
      { say: 'The first habit is counting out loud. Silent counting drifts. Spoken counting holds you to the beat, even when you are nervous.' },
      { say: 'When a beat is split in two, the second half is "and". When it is split in four, we say "1 e and a". Say it once now, slowly.' },
      {
        say: 'Worked case in 4/4: a quarter, two eighths, a quarter rest, then a quarter. Count it and add it up.',
        board: {
          title: 'Worked case in 4/4',
          lines: [
            'quarter | two eighths | quarter rest | quarter',
            'Count:  1 | 2 & | 3 (silent) | 4',
            '1 + 1/2 + 1/2 + 1 + 1 = 4 beats. Full.',
            'The rest sits on beat 3 and is not played',
            'Tap the rest with your finger, do not skip it',
          ],
        },
      },
      { say: 'Good. The key move: write the count under every note, beat by beat. If the counts run past 4 before the bar line, a value is wrong.' },
      { say: 'The rest sits on beat 3. Nothing sounds, but you still count it and your foot still lands.' },
      {
        check: {
          ask: 'In 4/4, a measure holds a dotted half note and then one more note. Which note fills it exactly?',
          replies: ['A half note', 'A quarter note', 'An eighth note', 'A whole note'],
          right: 1,
          why: 'A dotted half lasts 3 beats. Four beats minus three leaves one beat, which is a quarter note.',
        },
      },
      {
        say: 'Now syncopation. That is when the accent lands off the beat, on an "and" or a weak beat. A tied eighth over the beat is the usual trick.',
        board: {
          title: 'Syncopation',
          lines: [
            'Accent on the weak part of the beat',
            'Typical: eighth, quarter, eighth in the middle of a beat',
            'Count: 1 & 2 & : the long note starts on the "and"',
            'Keep your foot tapping steady throughout',
            'Funk, jazz, rock and reggae lean on it',
          ],
        },
      },
      { say: 'The foot is your anchor. If it keeps a steady beat, the syncopated notes fall in between and feel like swing. If the foot wobbles, everything wobbles.' },
      { say: 'Try it: tap a steady beat with your foot, then clap only on the "and" of beat 2. That clap is syncopated.' },
      {
        lab: {
          title: 'Clap it, count it, drum it',
          at: 2,
          intro: 'Come to the drum corner. Ravi gives you a hand drum. We will clap one pattern three ways and feel why counting matters.',
          steps: [
            {
              do: 'Tap a steady beat of four on the drum',
              see: 'Four even taps, no hurry. That is the pulse. Everything else hangs from it.',
            },
            {
              do: 'Clap two eighths on beat 2 while you keep tapping',
              see: 'The clap fits in the space of one tap. Two quick claps, "2 and", before beat 3 arrives.',
            },
            {
              do: 'Leave beat 3 empty and finish on beat 4',
              see: 'Silence on beat 3 feels short at first. It is exactly one beat long. Your hand still drops for it.',
            },
            {
              do: 'Check the last move',
              ask: 'You skipped the rest and played beat 4 early. What happens to the pattern?',
              replies: ['Nothing, rests are optional', 'It is a beat short and speeds up', 'It turns into 3/4 and stays right'],
              right: 1,
              why: 'A rest is a beat you must give. Skip it and the measure is short, so everything after it lands early.',
            },
          ],
          record: 'In your own words: how do you keep a rest from collapsing?',
          after: 'Rests are the hardest notes to play. You just played one.',
        },
      },
      { say: 'The common mistakes. One: rushing short notes. Two: cutting rests short. Three: counting the beats but not the "ands" in between.' },
      { say: 'Fix them one at a time. Slow and correct beats fast and wrong, in every kind of music.' },
      {
        say: 'Now check your own work. After each measure, add it up: a quarter is 1, an eighth is half, and a dot adds half again.',
        board: {
          title: 'The two-minute check',
          lines: [
            '1. Say the time signature: how many beats?',
            '2. Write the beat value under each note',
            '3. Add them to the bar line',
            '4. Over or under? Fix the value, not the bar line',
            '5. Clap and count it aloud once',
          ],
        },
      },
      {
        check: {
          ask: 'A 3/4 measure holds a quarter note, an eighth note and an eighth rest. How much is missing?',
          replies: ['Two beats', 'Half a beat', 'One quarter-note beat', 'Nothing, it is full'],
          right: 2,
          why: '1 + 1/2 + 1/2 = 2 beats. The measure needs 3, so one quarter-note beat is still missing.',
        },
      },
      { pause: 'Questions about counting or rests? Ask now. After this you will do one on your own.' },
      {
        solve: {
          title: 'Fix the 6/8 measure',
          prompt: 'In 6/8 each eighth note is one count and a measure has 6 counts. A measure holds a dotted quarter note, then an eighth note and another eighth note. How many eighth notes are MISSING?',
          answer: 1,
          unit: 'eighth notes',
          hints: [
            'A dotted quarter equals three eighths.',
            'Three plus one plus one is five eighths. The bar needs six.',
          ],
          solution: 'Dotted quarter = 3 eighths. 3 + 1 + 1 = 5. A 6/8 measure needs 6, so one more eighth note, or one eighth rest, is missing.',
          after: 'You fixed it by adding, not by guessing. That is how editors catch errors.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps you take to check that a measure is correct.',
          example: 'Say the time signature, write the beats under each note, add them up, and fix any note that makes the total wrong.',
        },
      },
    ],
    recap: [
      'Count out loud: "1 e and a" for sixteenths, "1 and" for eighths. Silent counting drifts.',
      'A rest is a beat you give, silently. Skip it and everything after lands early.',
      'Syncopation puts the accent off the beat; the steady foot is your anchor.',
      'Prove a measure by adding its note values to the time signature, then fix any value that is wrong.',
    ],
    words: [
      { term: 'subdivision', means: 'splitting a beat into smaller equal parts, like eighths or sixteenths' },
      { term: 'syncopation', means: 'an accent placed on a weak beat or the off-beat' },
      { term: 'rest', means: 'a silence that lasts as long as the note it matches' },
      { term: 'pulse', means: 'the steady beat felt under the music' },
      { term: 'downbeat', means: 'the first beat of a measure' },
    ],
    homework: {
      deed: 'Count and clap 8 measures of rhythm aloud, and check each one adds up',
      how: '1. Open any song sheet or the rhythm exercises at musictheory.net. 2. Pick 8 measures. 3. Write the beat count under every note and rest. 4. Add each measure and fix any that does not total the time signature. 5. Clap all 8 measures aloud while tapping your foot, and record 30 seconds on your phone. Keep the page and the recording.',
      link: 'https://www.musictheory.net/exercises',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mus101-6',
    title: 'Keys and scales without guessing',
    minutes: 12,
    goals: [
      'Name any major key from its key signature in seconds',
      'Spell major and minor scales, including harmonic minor',
      'Check a scale by its pattern and its letter names',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we make them quick and sure. Two helpers do most of the work: the order of sharps and flats, and the pattern.',
        board: {
          title: 'Keys and Scales Without Guessing',
          lines: [
            'Sharps in order: F C G D A E B',
            'Flats in order: B E A D G C F',
            'Major key: one half step above the last sharp',
            'Major key: the second-to-last flat',
            'Relative minor: down three half steps',
          ],
        },
      },
      { say: 'Read a key signature in two moves. With sharps, find the last one and go up a half step. That is the major key. Say it a few times to yourself.' },
      {
        say: 'Worked case. Three sharps: F, C, G. The last is G sharp. One half step up is A. So three sharps means A major. Its relative minor is F sharp minor.',
        board: {
          title: 'Worked case: three sharps',
          lines: [
            'Sharps: F♯ C♯ G♯',
            'Last sharp: G♯. Up a half step: A',
            'Major key: A major',
            'Down three half steps from A: F♯',
            'Relative minor: F♯ minor',
          ],
        },
      },
      { say: 'Flats work the other way. The second-to-last flat names the major key. Two flats, B flat and E flat: the second-to-last is B flat.' },
      { say: 'One flat, F major, is the one exception you just memorize.' },
      {
        check: {
          ask: 'A key signature has four flats: B♭ E♭ A♭ D♭. What is the major key?',
          replies: ['D♭ major', 'A♭ major', 'E♭ major', 'G♭ major'],
          right: 1,
          why: 'The second-to-last flat is A♭, so the key is A♭ major. D♭ is the last flat, not the key.',
        },
      },
      { say: 'Next, minor scales come in three flavors. Natural minor is the one you built. Harmonic minor raises the seventh note a half step.' },
      { say: 'Melodic minor raises the sixth and seventh going up.' },
      {
        say: 'Why raise the seventh? In natural minor it sits a whole step under the tonic and feels weak. Raised, it pulls up to the tonic.',
        board: {
          title: 'A minor in three forms',
          lines: [
            'Natural: A B C D E F G A',
            'Harmonic: A B C D E F G♯ A',
            'Melodic up: A B C D E F♯ G♯ A',
            'Melodic down: A G F E D C B A (natural)',
            'Raised notes are accidentals, not in the key signature',
          ],
        },
      },
      { say: 'A common mistake is thinking a raised note stays raised. An accidental lasts only to the bar line, so mark it again each measure.' },
      {
        check: {
          ask: 'A piece in A minor has G♯ in measure 1. In measure 2 the same G appears with no sign. How is it played?',
          replies: ['Either one, the player decides', 'G sharp again, because the sign carries on', 'G flat, to balance the sharp', 'G natural, because the sign lasted only to the bar line'],
          right: 3,
          why: 'An accidental lasts to the end of its measure. In the next measure the key signature rules again, and A minor has no sharps.',
        },
      },
      { say: 'Practice it on paper: write A harmonic minor and mark the G sharp every time that note shows up in a measure.' },
      { say: 'A raised note must be marked in the music.' },
      {
        lab: {
          title: 'Two minors on the piano',
          at: 1,
          intro: 'Come to the piano. We will play A natural minor and A harmonic minor and listen to the difference at the top.',
          steps: [
            {
              do: 'Play A natural minor up, all white keys A to A',
              see: 'It sounds soft and a little sad. The last two notes, G then A, are a whole step apart, so it drifts into the top.',
            },
            {
              do: 'Play it again, but use G sharp instead of G',
              see: 'The jump from F to G sharp is a step and a half, a strange gap. The seventh now leans hard onto the A above it.',
            },
            {
              do: 'Check what changed',
              ask: 'Which scale degree did you raise by a half step?',
              replies: ['The sixth', 'The seventh', 'The third', 'The fifth'],
              right: 1,
              why: 'Harmonic minor raises only the seventh. Melodic minor, going up, raises the sixth and seventh.',
            },
          ],
          record: 'In your own words: how does the raised seventh change the way the scale ends?',
          after: 'That small raised note is the sound of a thousand film scores.',
        },
      },
      {
        say: 'To check any scale, use two tests. Each letter name appears exactly once, in order, and the half steps fall where the pattern says.',
        board: {
          title: 'Two tests for a scale',
          lines: [
            'Letters: each of 7 appears once, in order',
            'Major pattern: W W H W W W H',
            'B♭ major: B♭ C D E♭ F G A',
            'Not: B♭ C D D♯ F G A (D appears twice)',
            'If the letters repeat, the spelling is wrong',
          ],
        },
      },
      { pause: 'Questions? Keys are a lot of rules in a small space. Ask now.' },
      {
        solve: {
          title: 'Which key?',
          prompt: 'A piece has a key signature of two flats, B♭ and E♭. The music is in a major key. Type the letter and flat of the key, like `Bb`.',
          answer: 'Bb',
          accept: ['B♭', 'B flat', 'Bb major', 'B♭ major'],
          hints: [
            'For flat keys, the second-to-last flat names the major key.',
            'The flats are B♭ then E♭. The one before the last is B♭.',
          ],
          solution: 'With flats, the major key is the second-to-last flat. Two flats are B♭ and E♭, so the second-to-last is B♭. The key is B♭ major.',
          after: 'Two seconds and no guessing. Do five more and it is automatic.',
        },
      },
      {
        solve: {
          title: 'Harmonic minor',
          prompt: 'In A harmonic minor, what is the seventh note of the scale? Type the letter and sharp, like `F#`.',
          answer: 'G#',
          accept: ['G♯', 'G sharp', 'g#'],
          hints: [
            'A natural minor is A B C D E F G.',
            'Harmonic minor raises the seventh note by one half step.',
          ],
          solution: 'Natural minor on A: A B C D E F G. The seventh is G. Raise it a half step: G♯. So A harmonic minor is A B C D E F G♯.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how to find the major key from a key signature with sharps and with flats.',
          example: 'Sharps: go up a half step from the last sharp. Flats: the second-to-last flat is the key. One flat is F major.',
        },
      },
    ],
    recap: [
      'Sharps: the key is a half step above the last sharp. Flats: the key is the second-to-last flat. One flat is F.',
      'The relative minor is three half steps below its major.',
      'Harmonic minor raises the seventh. Melodic minor raises the sixth and seventh going up.',
      'Check a scale: each letter once in order, and half steps where the pattern says.',
    ],
    words: [
      { term: 'tonic', means: 'the home note of a key, the first note of its scale' },
      { term: 'relative minor', means: 'the minor key that shares a major key\'s signature' },
      { term: 'harmonic minor', means: 'a minor scale with the seventh note raised a half step' },
      { term: 'melodic minor', means: 'a minor scale with the sixth and seventh raised going up' },
      { term: 'accidental', means: 'a sharp, flat or natural added to a note outside the key signature' },
    ],
    homework: {
      deed: 'Name the key of 5 songs and write out one scale in each form',
      how: '1. Find five songs you like with printed sheet music (free pages like IMSLP or musescore.com list the key). 2. Read each key signature and name the major key and its relative minor. 3. Write out the A natural, harmonic and melodic minor scales on paper. 4. Check each with the two tests: letters once each, and the half steps. 5. Keep the page.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mus101-7',
    title: 'Intervals and chords you can spell on sight',
    minutes: 12,
    goals: [
      'Name intervals by number and quality, and avoid the usual errors',
      'Spell major and minor triads in root position',
      'Read triad inversions and slash chords like C/E',
    ],
    steps: [
      {
        say: 'You can name an interval now. The next step is speed and accuracy, because chords are built from intervals and one wrong note spoils the whole chord.',
        board: {
          title: 'Intervals and Chords on Sight',
          lines: [
            'Number first: count letter names',
            'Quality second: count half steps',
            'm3 = 3, M3 = 4, P4 = 5, P5 = 7',
            'Triad: root, third, fifth',
            'Inversion: a different note in the bass',
          ],
        },
      },
      { say: 'Always count the number by letters first, and the quality by half steps second. The most common error is doing it the other way around.' },
      {
        say: 'Worked case. E up to C: letters E F G A B C make a sixth. E to C is eight half steps. A major sixth is nine, so this is a minor sixth.',
        board: {
          title: 'Worked case: E up to C',
          lines: [
            'Letters: E F G A B C, six letters: a sixth',
            'Half steps: E→C is 8',
            'Major sixth = 9, minor sixth = 8',
            'Answer: minor sixth',
            'E up to D♯ is 11 half steps, a seventh, not a sixth',
          ],
        },
      },
      { say: 'Notice that you never need to guess. Count the letters, count the half steps, compare to the table.' },
      { say: 'Do the same every time and you will be right every time.' },
      {
        check: {
          ask: 'D up to B♭: the letters make a sixth, and it is 8 half steps. What interval is it?',
          replies: ['Major sixth', 'Minor sixth', 'Perfect sixth', 'Augmented fifth'],
          right: 1,
          why: 'Eight half steps over a sixth is a minor sixth. A major sixth is 9. Sixths are never perfect.',
        },
      },
      {
        say: 'Triads next. A triad is root, third, fifth. Major is four half steps then three; minor is three then four. Spell letters first, then fix accidentals.',
        board: {
          title: 'Spelling a triad',
          lines: [
            'Step 1: letters: skip every other: root, third, fifth',
            'Step 2: check half steps: 4+3 major, 3+4 minor',
            'Step 3: fix with sharps or flats',
            'B♭ major: B♭ D F (4 then 3)',
            'B♭ minor: B♭ D♭ F (3 then 4)',
          ],
        },
      },
      { say: 'Letters first is the discipline. For B flat major, the letters are B, D and F. Then check the half steps and add flats where needed.' },
      { say: 'Quick test of that habit. Spell A major, and watch the middle letter.' },
      {
        check: {
          ask: 'Which notes spell the A major triad?',
          replies: ['A C E', 'A C♯ E', 'A D E', 'A B♭ E'],
          right: 1,
          why: 'Letters are A, C, E. A to C♯ is four half steps and C♯ to E is three, so the C needs its sharp. A C E would be A minor.',
        },
      },
      { say: 'This keeps you from writing a C sharp where a D flat belongs.' },
      {
        say: 'Inversions. Take C major, C E G. Put E in the bass and it is first inversion, E G C. Put G in the bass and it is second inversion.',
        board: {
          title: 'Inversions of C major',
          lines: [
            'Root position: C E G (C in the bass)',
            'First inversion: E G C (E in the bass)',
            'Second inversion: G C E (G in the bass)',
            'Same three notes, same chord name',
            'Slash chord: C/E means C major, E in the bass',
          ],
        },
      },
      { say: 'Why bother? Inversions let a bass line move smoothly.' },
      { say: 'A bass that goes C, then E, then F, moves in small steps with no big jumps. Playing C, then F in root position leaps a fourth.' },
      {
        lab: {
          title: 'Same chord, three bottoms',
          at: 1,
          intro: 'Come to the piano. We play C major in three positions and listen to the bottom note change the color.',
          steps: [
            {
              do: 'Play C E G with the C at the bottom',
              see: 'Firm and settled. The root in the bass sounds like solid ground.',
            },
            {
              do: 'Play E G C with the E at the bottom',
              see: 'Lighter and a bit unsettled. It is the same chord, but the bass is no longer the root, so it feels less anchored.',
            },
            {
              do: 'Play G C E with the G at the bottom',
              ask: 'This chord has G in the bass. What do we call it?',
              replies: ['Root position, C', 'First inversion, C/E', 'Second inversion, C/G', 'G major'],
              right: 2,
              why: 'The bass note decides the inversion. G is the fifth of C, so G C E is second inversion, written C/G.',
            },
          ],
          record: 'In your own words: what stays the same and what changes when a chord is inverted?',
          after: 'Same notes, new bass. Now a slash chord on a chart will not surprise you.',
        },
      },
      { pause: 'Questions on intervals, triads or inversions? Ask now.' },
      {
        solve: {
          title: 'Spell B♭ major',
          prompt: 'Spell the B♭ major triad: root, then 4 half steps, then 3 more. Type the three letter names with their flats, like `Bb D F`.',
          answer: 'Bb D F',
          accept: ['B♭ D F', 'BbDF', 'B♭DF'],
          hints: [
            'Letters first: B, D, F. B♭ to D is 4 half steps.',
            'D to F is 3 half steps, so no more accidentals are needed.',
          ],
          solution: 'Letters: B, D, F. B♭ up four half steps is D (B♭, B, C, C♯, D). D up three is F. So B♭ major is B♭ D F.',
          after: 'Only the root carries a flat. The key signature of B♭ major hides the others.',
        },
      },
      {
        solve: {
          title: 'Name the bass',
          prompt: 'D minor is D F A. What is the bass note of its FIRST inversion? Type one letter.',
          answer: 'F',
          accept: ['f'],
          hints: [
            'First inversion puts the third of the chord in the bass.',
            'The third of D minor is F.',
          ],
          solution: 'First inversion has the chord\'s third in the bass. D minor\'s third is F, so the inversion is F A D, written Dm/F.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the order of steps for spelling a triad without mistakes.',
          example: 'Find the letters by skipping, then check the half steps for the quality, then fix the sharps and flats.',
        },
      },
    ],
    recap: [
      'Count the number by letter names first, then the quality by half steps.',
      'Spell a triad by letters first (root, third, fifth), then correct it with accidentals.',
      'An inversion puts the third or fifth in the bass. The chord keeps its name.',
      'A slash chord like C/E names the chord and its bass note.',
    ],
    words: [
      { term: 'root position', means: 'a chord with its root in the bass' },
      { term: 'first inversion', means: 'a chord with its third in the bass' },
      { term: 'second inversion', means: 'a chord with its fifth in the bass' },
      { term: 'slash chord', means: 'a chord symbol with a bass note, like C/E' },
      { term: 'quality', means: 'the kind of interval or chord: major, minor, perfect, diminished' },
    ],
    homework: {
      deed: 'Spell 10 intervals and 6 triads on paper, then check them on a keyboard',
      how: '1. Write down ten intervals starting on random notes (for example E up to C). 2. For each, count the letters, then the half steps, then name it. 3. Spell the major and minor triads on B♭, F and D. 4. Play each one on a keyboard or an online piano and check the half steps. 5. Keep the page.',
      link: 'https://www.musictheory.net/exercises',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mus101-8',
    title: 'Reading a short melody from start to finish',
    minutes: 13,
    goals: [
      'Prepare a melody: clef, key, time and trouble spots, before playing',
      'Spot steps, leaps and repeated notes, and use them to read faster',
      'Check a read-through and fix the weak measure',
    ],
    steps: [
      {
        say: 'Now it all comes together. Pitch, rhythm, key and intervals meet in a melody, so the habit that matters is a short checklist before you play.',
        board: {
          title: 'Reading a Short Melody',
          lines: [
            '1. Clef, key signature, time signature',
            '2. Find the lowest and highest note',
            '3. Tap the rhythm first, with no pitch',
            '4. Mark steps, leaps and repeats',
            '5. Play slowly, then fix the weak spot',
          ],
        },
      },
      { say: 'Good players do not just start. They look first. Ten seconds of looking saves a minute of stopping and starting.' },
      {
        say: 'Our worked case is the famous tune from Beethoven\'s ninth symphony, Ode to Joy. Its melody is in the public domain. Here are the first notes.',
        board: {
          title: 'Ode to Joy: measures 1 to 4',
          lines: [
            'Treble clef, no sharps or flats: C major',
            'Time signature 4/4',
            'm1: E E F G   m2: G F E D',
            'm3: C C D E   m4: E(dotted) D D',
            'Notes are mostly steps, with repeated notes',
          ],
        },
      },
      { say: 'Look at the shape. The tune creeps up a step at a time, turns around at G, comes down to C and rises again. Almost no leaps.' },
      { say: 'That makes it easy to read.' },
      { say: 'Step two is the rhythm, tapped alone. The first three measures are four quarters each. Measure four is a dotted quarter, an eighth and a half note.' },
      { say: 'Tap it a few times.' },
      {
        check: {
          ask: 'In measure 4, a dotted quarter, an eighth and a half note fill 4/4. How many beats do they add up to?',
          replies: ['3', '4', '4 1/2', '5'],
          right: 1,
          why: 'A dotted quarter is 1.5 beats, the eighth is 0.5 and the half is 2. 1.5 + 0.5 + 2 = 4, a full measure.',
        },
      },
      {
        say: 'Step three, mark the motion. Each move is a repeat, a step to the next letter, a skip of a third, or a leap of a fourth or more.',
        board: {
          title: 'Reading by motion',
          lines: [
            'Repeat: same note again',
            'Step: next letter up or down',
            'Skip: a third',
            'Leap: a fourth or more',
            'Read the first note, then follow the motion',
          ],
        },
      },
      { say: 'This is how fluent readers work. They do not read every note as a separate letter.' },
      {
        check: {
          ask: 'A melody moves from C up to F with no notes between. What kind of motion is it?',
          replies: ['A repeat', 'A step', 'A skip', 'A leap'],
          right: 3,
          why: 'C to F is a fourth. Steps move to the next letter, skips are thirds, and a fourth or more is a leap.',
        },
      },
      { say: 'They read a first note and then follow steps, skips and leaps by shape.' },
      {
        lab: {
          title: 'Play it slowly and fix the weak spot',
          at: 1,
          intro: 'Come to the piano. We will play the first four measures of Ode to Joy at half speed and hunt for the one spot that goes wrong.',
          steps: [
            {
              do: 'Find E above middle C and play measure 1 slowly',
              see: 'E E F G: two repeats, a step up and another step up. With your hand in place you barely need to look.',
            },
            {
              do: 'Play measure 2 and 3 in a row, counting aloud',
              see: 'G F E D and C C D E. The line falls and turns back. The count keeps your hand on the beat across the bar line.',
            },
            {
              do: 'Play measure 4 and find the short note',
              ask: 'In measure 4, which note is the quick one that people rush through?',
              replies: ['The eighth-note D after the dotted note', 'The first E', 'The last half-note D'],
              right: 0,
              why: 'The dotted quarter is long, so the eighth after it gets squeezed and rushed. Count "3 and" and give it exactly half a beat.',
            },
          ],
          record: 'In your own words: which spot in a melody is usually the weak one, and how do you fix it?',
          after: 'The trouble is almost never the notes. It is the rhythm around the dotted note.',
        },
      },
      { say: 'When a spot goes wrong, do not replay the whole piece. Loop just that measure and one note on either side, slowly, five times in a row.' },
      { say: 'Then reconnect.' },
      {
        say: 'Last, check yourself. Record a read-through on your phone and listen back. Is the beat steady? Are the rests full? Fix one thing at a time.',
        board: {
          title: 'Checking a read-through',
          lines: [
            'Record it. Listen back once.',
            'Beat steady? Rests full?',
            'Any wrong notes: mark them in pencil',
            'Loop only the weak measure',
            'Play the whole line again',
          ],
        },
      },
      { pause: 'Questions on the checklist or the tune? Ask now.' },
      {
        solve: {
          title: 'The range of the phrase',
          prompt: 'In the first four measures of Ode to Joy, the lowest note is C and the highest is G, in the same octave. How many half steps from C up to G?',
          answer: 7,
          unit: 'half steps',
          hints: [
            'C to G is a fifth by letters: C D E F G.',
            'A perfect fifth is 7 half steps.',
          ],
          solution: 'C up to G is a perfect fifth, which is 7 half steps (C, C♯, D, D♯, E, F, F♯, G). This phrase never spans more than that, which is why it is easy to sing.',
          after: 'A range of a fifth. Anyone can sing that, which is part of why the tune is loved.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the checklist you run through before you play a new melody.',
          example: 'Clef, key, time signature, lowest and highest note, tap the rhythm, mark steps and leaps, then play slowly.',
        },
      },
    ],
    recap: [
      'Before playing, check the clef, key signature and time signature, then find the lowest and highest note.',
      'Tap the rhythm alone first. The weak spot is usually the rhythm around a dotted note.',
      'Read by motion: repeat, step, skip, leap. Read a first note and follow the shape.',
      'Record a read-through, listen back, and loop only the weak measure.',
    ],
    words: [
      { term: 'melody', means: 'a line of notes that sounds like a tune' },
      { term: 'step', means: 'a move to the next letter name, up or down' },
      { term: 'leap', means: 'a move of a fourth or more' },
      { term: 'range', means: 'the distance from a melody\'s lowest note to its highest' },
      { term: 'phrase', means: 'a short stretch of melody that feels like one musical sentence' },
    ],
    homework: {
      deed: 'Read and play a 4-measure melody using the checklist, and record it',
      how: '1. Pick a simple melody you can find in print: Ode to Joy, Amazing Grace or a children\'s song. 2. Run the checklist: clef, key, time, lowest and highest note. 3. Tap the rhythm with no pitch. 4. Mark steps and leaps in pencil. 5. Play it slowly on a keyboard or your instrument and record it on your phone. Keep the marked page and the recording.',
      link: 'https://imslp.org',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mus101-9',
    title: 'Reading a lead sheet at rehearsal',
    minutes: 13,
    goals: [
      'Find the key, tempo, form and chords on a lead sheet',
      'Follow repeats, endings and section letters without getting lost',
      'Write a progression in numbers and say what you need to a band',
    ],
    steps: [
      {
        say: 'Now we go to work. Picture a Friday-night band like mine. The leader emails a chart Wednesday and rehearsal is Thursday. That chart is a lead sheet.',
        board: {
          title: 'Reading a Lead Sheet at Rehearsal',
          lines: [
            'Lead sheet: melody, chords and lyrics on one page',
            'Header: title, key, tempo, time signature',
            'Chord symbols sit above the measure',
            'Letters mark sections: A, B, C',
            'Repeats and endings tell you the road map',
          ],
        },
      },
      { say: 'Working musicians read lead sheets more than any other kind of music.' },
      { say: 'They are short and fast to read, and they leave room for you to play your own part.' },
      { say: 'First, read the header before anything else. Key, tempo and time signature. Skip it and you start in the wrong key at the wrong speed.' },
      {
        say: 'Chords sit above the staff. A letter is a major chord, and a letter with a small m is minor. G, Em, C and D you can already spell.',
        board: {
          title: 'Chord symbols you know',
          lines: [
            'G = G major (G B D)',
            'Em = E minor (E G B)',
            'C = C major (C E G)',
            'D = D major (D F♯ A)',
            'C/E = C major with E in the bass',
          ],
        },
      },
      { say: 'You may see a 7 after a letter, as in G7, or maj7. Those add a fourth note. They are for a later class.' },
      { say: 'For now, play the plain triad and the band will still sound right.' },
      {
        say: 'Next, the road map. Letters mark verse, chorus and bridge. A double bar with dots means repeat. Endings change one bar on the second pass.',
        board: {
          title: 'The road map',
          lines: [
            'Double bar with dots: repeat',
            '1st ending, 2nd ending: skip the first on the repeat',
            'D.C. al Fine: go back to the start, stop at Fine',
            'A slash / means keep playing the chord',
            'Section letters: A verse, B chorus',
          ],
        },
      },
      { say: 'The usual rehearsal mistake is getting lost at a repeat. Before you play, trace the whole route with a finger.' },
      { say: 'Where you go, in what order, and where it stops.' },
      {
        check: {
          ask: 'A chart says "D.C. al Fine." What do you do when you reach it?',
          replies: [
            'Stop playing right there',
            'Go back to the start and play until the word Fine',
            'Repeat the last four measures',
            'Skip ahead to the coda',
          ],
          right: 1,
          why: 'D.C. means go back to the beginning (da capo). Al Fine means play until you reach the word Fine, and stop there.',
        },
      },
      { say: 'Bands often write chords as numbers. In a given key, the I chord is the home chord, IV is the chord on the fourth note, and V is on the fifth.' },
      { say: 'This is the Nashville system.' },
      {
        say: 'Why numbers? If the singer wants a different key, a numbered chart still works. In G, one-four-five is G, C, D. In A, the same numbers are A, D, E.',
        board: {
          title: 'Chords as numbers (key of G)',
          lines: [
            'G major scale: G A B C D E F♯',
            '1 = G    4 = C    5 = D',
            '6m = Em (minor on the sixth note)',
            'Progression 1 - 6m - 4 - 5 = G Em C D',
            'Same numbers in A: A F♯m D E',
          ],
        },
      },
      {
        lab: {
          title: 'Play a four-chord chart',
          at: 1,
          intro: 'Come to the piano. Ravi has a chart on the stand. C, Am, F, G, one chord a measure. We will play it the way a band would.',
          steps: [
            {
              do: 'Play C major, C E G, for a full measure of four beats',
              see: 'Count four slowly. The chord rings, steady and open. Hold it until the count says change.',
            },
            {
              do: 'Move to A minor, A C E, as the count comes round',
              see: 'The chord shares C and E with the last one. Only the G moves, up to A, and the chord darkens. Move on beat one, not early.',
            },
            {
              do: 'Go to F, F A C, then G, G B D',
              see: 'F is warm and G leans back toward C. Together the four chords form the loop under hundreds of songs.',
            },
            {
              do: 'Name the chart in numbers',
              ask: 'In the key of C, what are the chords C, Am, F, G as numbers?',
              replies: ['1, 6m, 5, 4', '1, 2m, 4, 5', '1, 6m, 4, 5', '1, 3m, 4, 5'],
              right: 2,
              why: 'C is 1, Am is built on the sixth note so it is 6m, F is on the fourth note, G on the fifth. So 1, 6m, 4, 5.',
            },
          ],
          record: 'In your own words: what are the first three things you check on a lead sheet?',
          after: 'You just read a chart and named it in numbers. A real band does exactly this.',
        },
      },
      { say: 'Second habit: ask before you guess. At rehearsal a short, clear question saves everyone time. "Is the bridge in the same key?" beats a wrong note.' },
      {
        check: {
          ask: 'Your chart is in the key of G. The leader calls out a "four" chord. Which chord is it?',
          replies: ['D', 'C', 'Em', 'A'],
          right: 1,
          why: 'In G major the fourth note is C, so the four chord is C. D is the five chord and Em is 6m.',
        },
      },
      { pause: 'Any questions about charts, repeats or the numbers? Ask now.' },
      {
        solve: {
          title: 'The four chord in D',
          prompt: 'A chart is in the key of D major and the leader says "play the IV chord." Type the letter name of that chord.',
          answer: 'G',
          accept: ['g'],
          hints: [
            'The D major scale is D E F♯ G A B C♯.',
            'The IV chord is built on the fourth note of the scale.',
          ],
          solution: 'D major: D E F♯ G A B C♯. The fourth note is G, so the IV chord is G major.',
        },
      },
      {
        solve: {
          title: 'The five chord in A',
          prompt: 'The same tune is moved to the key of A. Which letter name is the V chord?',
          answer: 'E',
          accept: ['e'],
          hints: [
            'The A major scale is A B C♯ D E F♯ G♯.',
            'The V chord is built on the fifth note.',
          ],
          solution: 'A major: A B C♯ D E F♯ G♯. The fifth note is E, so V is E major. Numbers made the change easy.',
          after: 'That is why working bands love numbers. The chart works in any key.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what you read on a lead sheet before you play a note, and how you find the road map.',
          example: 'Key, tempo, time signature, then the section letters and repeats. I trace the route with a finger before I play.',
        },
      },
      { say: 'Last, tell it to someone. After rehearsal, send a short note: "Thanks for the chart. I will be ready on the bridge." Brief and specific.' },
    ],
    recap: [
      'A lead sheet gives the key, tempo, time signature, chords, melody and lyrics. Read the header first.',
      'Trace the road map: sections, repeats, endings and D.C. al Fine, before you play.',
      'Chords as numbers (I, IV, V, 6m) work in any key, so a singer can change keys without a new chart.',
      'Ask short, clear questions in rehearsal, and play the plain triad when a chord has extra notes you do not know yet.',
    ],
    words: [
      { term: 'lead sheet', means: 'a one-page chart of a song with its melody, chord symbols and lyrics' },
      { term: 'chord chart', means: 'a page with only the chord symbols and the form of a song' },
      { term: 'repeat sign', means: 'a double bar with dots that sends you back to play again' },
      { term: 'D.C. al Fine', means: 'go back to the beginning and play to the word Fine' },
      { term: 'Nashville numbers', means: 'a way of writing chords as numbers of the key\'s scale degrees' },
    ],
    homework: {
      deed: 'Make a chord chart of a public-domain song and write its chords as numbers',
      how: '1. Pick a traditional song with simple chords, such as Amazing Grace or Auld Lang Syne. 2. Find a free chord chart online or work out three or four chords. 3. Write the title, key, tempo and time signature at the top. 4. Under each measure write the chord, then rewrite the whole chart in numbers (1, 4, 5, 6m). 5. Keep the page, and if you can, play along with it.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mus101-10',
    title: 'Transposing for a singer, a capo or a horn',
    minutes: 13,
    goals: [
      'Move a song to a new key by shifting every chord the same distance',
      'Use a capo to change the key of guitar chords',
      'Say what a B♭ instrument plays when the band says concert C',
    ],
    steps: [
      {
        say: 'Here is a real request. A singer says, "This is too high for me." You can move the whole song down in minutes.',
        board: {
          title: 'Transposing for a Singer, a Capo or a Horn',
          lines: [
            'Transposing: moving everything the same distance',
            'Find the interval between the old key and the new',
            'Shift every chord and every note by it',
            'A capo does it for a guitar',
            'Some horns read a different pitch than they sound',
          ],
        },
      },
      { say: 'Transposing means the song keeps its shape. Every note and chord moves the same distance, so it sounds identical, only higher or lower.' },
      { say: 'Find the distance first. If the song is in C and the singer wants A, count down from C to A: that is three half steps, a minor third.' },
      {
        say: 'Then move every chord the same three half steps down. C becomes A, F becomes D, G becomes E, and Am becomes F sharp minor. Check each one.',
        board: {
          title: 'Worked case: C down to A',
          lines: [
            'Interval: C down to A = 3 half steps',
            'C → A     F → D',
            'G → E     Am → F♯m',
            'Minor stays minor, major stays major',
            'In numbers the chart never changed: 1 4 5 6m',
          ],
        },
      },
      { say: 'Notice that the quality stays the same. A minor chord moves to a minor chord. Only the letter name changes, never the kind.' },
      {
        check: {
          ask: 'A song in G is moved up a whole step (2 half steps) for a singer. What does the G chord become?',
          replies: ['F', 'A', 'B', 'G♯'],
          right: 1,
          why: 'G up two half steps is A (G, G♯, A). Every chord in the song moves up the same two half steps.',
        },
      },
      { say: 'The most common mistake is moving some chords but not others, or a wrong count of half steps.' },
      { say: 'Write the old and new letters side by side and check each pair.' },
      {
        say: 'Now the capo. It clamps across a guitar neck. Each fret raises every string a half step, so the same shapes sound in a higher key.',
        board: {
          title: 'The capo',
          lines: [
            'Capo on fret 1 raises everything one half step',
            'G, C and D shapes with capo on fret 2 sound A, D, E',
            'Capo on fret 3 with G shapes sounds B♭',
            'Easy shapes, any key',
            'Tune first, then clamp it on and check',
          ],
        },
      },
      { say: 'This is why folk players love a capo. They keep the easy open shapes, and the capo moves the key to fit the singer. No new fingerings.' },
      {
        lab: {
          title: 'The same loop in two keys',
          at: 1,
          intro: 'Come to the piano. Ravi plays the four-chord loop in C. You will move it to a new key and hear it stay the same.',
          steps: [
            {
              do: 'Play C, Am, F, G in order',
              see: 'The loop you know. Warm, steady and familiar. Remember how it feels.',
            },
            {
              do: 'Move each chord up a whole step: D, Bm, G, A',
              see: 'It is the same loop but brighter. The shape of the song has not changed, only where it sits. That is transposing.',
            },
            {
              do: 'Check the interval you moved',
              ask: 'You moved from C to D. How many half steps is that?',
              replies: ['1', '2', '3', '4'],
              right: 1,
              why: 'C up to D is a whole step, which is two half steps. Every chord moved the same two half steps.',
            },
          ],
          record: 'In your own words: how do you move a chart to a new key?',
          after: 'Same loop, different home. Singers adjust keys all the time. You can do it in a minute.',
        },
      },
      { say: 'Now horns. Some instruments, like the B flat clarinet and trumpet, are transposing instruments.' },
      { say: 'Their written note sounds a different pitch, a whole step lower.' },
      {
        say: 'So when a band plays in concert C, the B flat trumpet reads D. The written note is up a whole step, and the horn brings it back down.',
        board: {
          title: 'B♭ instruments',
          lines: [
            'Written C sounds B♭ (a whole step lower)',
            'Concert pitch is what the piano plays',
            'For a B♭ trumpet or clarinet: write up a whole step',
            'Concert C → written D',
            'Concert F → written G',
          ],
        },
      },
      {
        check: {
          ask: 'The piano plays a concert F. What does the B♭ clarinet player read to sound the same note?',
          replies: ['E♭', 'F', 'G', 'B♭'],
          right: 2,
          why: 'A B♭ instrument sounds a whole step lower than written, so it writes a whole step higher. F up a whole step is G.',
        },
      },
      { pause: 'Questions about transposing or the capo? Ask now.' },
      {
        solve: {
          title: 'Down for the singer',
          prompt: 'A song in C has the chord F. The singer asks for it 3 half steps lower (C down to A). Type the new letter name for the F chord.',
          answer: 'D',
          accept: ['d'],
          hints: [
            'Count down 3 half steps from F: E, E♭, D.',
            'The chord keeps its quality, so a major chord stays major.',
          ],
          solution: 'F down 3 half steps: F, E, E♭, D. So F becomes D, the same distance C moved to A. The chord is D major.',
        },
      },
      {
        solve: {
          title: 'The trumpet part',
          prompt: 'The band plays a concert G. What written note does the B♭ trumpet player read? Type the letter.',
          answer: 'A',
          accept: ['a'],
          hints: [
            'A B♭ instrument sounds a whole step LOWER than it reads.',
            'So the written note is a whole step HIGHER than concert pitch. G up two half steps is...',
          ],
          solution: 'A B♭ instrument sounds a whole step below what is written, so write a whole step above concert pitch. G up two half steps is A.',
          after: 'Concert G, written A. The trumpet player never has to think about it once the part is right.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps you follow to move a song to a key that fits a singer.',
          example: 'Find how many half steps the new key is from the old one, then move every chord by exactly that much and check each pair.',
        },
      },
    ],
    recap: [
      'To transpose, find the distance between keys and move every note and chord by it. Quality never changes.',
      'Write the old and new chord names side by side and check each pair.',
      'A capo on fret N raises the key N half steps, keeping easy open shapes.',
      'A B♭ instrument reads a whole step above concert pitch. Concert C is written D.',
    ],
    words: [
      { term: 'transpose', means: 'to move music to another key by shifting every note the same distance' },
      { term: 'capo', means: 'a clamp across a guitar neck that raises every string by the same number of frets' },
      { term: 'concert pitch', means: 'the actual sounding pitch, what a piano plays' },
      { term: 'transposing instrument', means: 'an instrument whose written notes sound at a different pitch' },
      { term: 'singer\'s key', means: 'the key where a song\'s highest and lowest notes feel comfortable to sing' },
    ],
    homework: {
      deed: 'Move a 4-chord progression to three keys and test it with a capo or keyboard',
      how: '1. Write the chords C, Am, F, G. 2. Transpose them up a whole step (D), down 3 half steps (A) and down 2 half steps (B♭), checking each pair. 3. Play each version on a keyboard. On a guitar, a capo only raises the key, so try the D version with C shapes and the capo on fret 2. 4. Write the progression in numbers (1, 6m, 4, 5) beside each. 5. Keep the page.',
      link: 'https://www.musictheory.net/exercises',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mus101-11',
    title: 'Planning a first lesson for a beginner',
    minutes: 12,
    goals: [
      'Plan a short lesson with one clear goal and a place for each activity',
      'Explain a music idea to a beginner in plain words',
      'Write a practice plan and a short note to a parent',
    ],
    steps: [
      {
        say: 'Another way these skills pay off is teaching. A neighbor asks you to start their ten-year-old on music. Here is how a teacher plans that first lesson.',
        board: {
          title: 'Planning a First Lesson',
          lines: [
            'One goal for the whole lesson',
            'Warm-up, new idea, practice, play, plan',
            'Show it, then let them do it',
            'Praise something specific',
            'Short daily practice beats one long session',
          ],
        },
      },
      { say: 'Start with a single goal. Not "learn to read music." Something you can finish in thirty minutes, like "find middle C and play C, D, E."' },
      {
        say: 'Then build the lesson in five parts: a warm-up, a quick review, one new idea, a little practice and a tiny song to finish on a win.',
        board: {
          title: 'A 30-minute plan',
          lines: [
            'Warm-up: clap a steady beat (3 min)',
            'New idea: find middle C, then C D E (10 min)',
            'Practice in short rounds (10 min)',
            'Play: Hot Cross Buns, E D C (5 min)',
            'Plan for the week and goodbye (2 min)',
          ],
        },
      },
      { say: 'Hot Cross Buns is a good first tune. It is a traditional rhyme, free to use, and it only needs three notes: E, D and C.' },
      { say: 'A beginner can play it in minutes.' },
      { say: 'Teach one idea at a time. If you explain the staff, the clef, rhythm and note names at once, a beginner remembers none of it. One idea, then use it.' },
      { say: 'Show first, then ask them to do it. Play the C yourself. Say "that is C, it sits right to the left of the two black keys." Then let them find it.' },
      {
        check: {
          ask: 'A beginner plays Hot Cross Buns and rushes the short notes. What is the best response?',
          replies: ['Slow down together and count aloud', 'Tell them to stop and read more theory', 'Play it faster so they catch up', 'Skip the song and move on'],
          right: 0,
          why: 'Rushing is normal. Slowing the tune and counting aloud together builds a steady beat without making the student feel wrong.',
        },
      },
      {
        check: {
          ask: 'A beginner is learning middle C today. Which is the better way to teach it?',
          replies: [
            'Explain the whole staff and every clef first',
            'Show it, say how to find it, then have them find it',
            'Give them a chart of all 88 keys to memorize',
            'Wait until they ask',
          ],
          right: 1,
          why: 'Show one thing, say it plainly, then let them do it. Explaining everything at once overloads a beginner and none of it sticks.',
        },
      },
      { say: 'Praise something specific. "Nice steady beat on that last line" teaches more than "good job." They learn what to repeat.' },
      {
        lab: {
          title: 'Teach a steady beat by echoing',
          at: 2,
          intro: 'Come to the drum corner. Ravi plays the student. You lead the first minute, by clapping short patterns for him to echo.',
          steps: [
            {
              do: 'Tap a steady beat of four and have Ravi join you',
              see: 'He joins on the second beat and matches your pace. A steady beat is the base of everything else.',
            },
            {
              do: 'Clap one measure and have him echo it back',
              see: 'He copies the rhythm almost exactly. Echoing is easy to start, there is no reading yet, and it builds listening.',
            },
            {
              do: 'Make it a little harder and look at what he did',
              ask: 'He rushes the short notes in your pattern. What do you do?',
              replies: [
            'Play it faster so he catches up',
            'Tell him he is wrong and move on',
            'Slow down together, count aloud, and try again',
          ],
              right: 2,
              why: 'Slow the pattern and count together. Rushing short notes is a normal beginner habit and it fades with a steady count.',
            },
          ],
          record: 'In your own words: how do you teach a beginner without overwhelming them?',
          after: 'Echoing is how most children first learn rhythm. It works for adults too.',
        },
      },
      {
        say: 'Now the week. A beginner does best with ten minutes a day, five days a week. Make the assignment small and clear: play it three times, slowly.',
        board: {
          title: 'The practice plan',
          lines: [
            '10 minutes a day, 5 days a week',
            'One thing to practice, named clearly',
            'Slow first, then a little faster',
            'A place to mark each day done',
            'Keep it short and easy to start',
          ],
        },
      },
      { say: 'Finish with a short note to the parent: what was learned, what to practice, and when. A teacher makes that note after every lesson.' },
      { say: 'Keep it kind and plain.' },
      {
        say: 'A sample note: "Thanks for today. We found middle C and played Hot Cross Buns. This week, three slow plays, five days. Next time, a new note."',
        board: {
          title: 'A note to a parent',
          lines: [
            'Thank them for the time',
            'Say what was learned today',
            'Name the practice, and how often',
            'Say what comes next time',
            'Keep it short and kind',
          ],
        },
      },
      { pause: 'Any questions about planning a lesson or teaching a beginner? Ask now.' },
      {
        solve: {
          title: 'A month of practice',
          prompt: 'A beginner practices 10 minutes a day, 5 days a week. How many minutes is that over 4 weeks?',
          answer: 200,
          unit: 'minutes',
          hints: [
            'First work out one week: 10 minutes times 5 days.',
            'Then multiply the week by 4.',
          ],
          solution: '10 × 5 = 50 minutes a week. 50 × 4 = 200 minutes in four weeks. Short daily practice adds up to over three hours.',
          after: 'Over three hours from ten minutes at a time. That is why short daily practice wins.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the parts of a thirty-minute first lesson and why one idea at a time matters.',
          example: 'Warm-up, one new idea, practice, a tiny song, and a plan. One idea at a time because a beginner can only hold so much.',
        },
      },
    ],
    recap: [
      'Give a first lesson one clear goal, and build it in five parts: warm-up, new idea, practice, a tiny song, a plan.',
      'Teach one idea at a time: show it, say it plainly, then let them do it.',
      'Ten minutes a day beats an hour on Sunday. Name one thing to practice.',
      'Send a short, kind note: what was learned, what to practice, what comes next.',
    ],
    words: [
      { term: 'lesson plan', means: 'a short written outline of what a lesson will cover and in what order' },
      { term: 'warm-up', means: 'an easy opening activity that gets a student ready to work' },
      { term: 'echo', means: 'a student copies a pattern the teacher plays or claps' },
      { term: 'practice plan', means: 'the small task a student does between lessons' },
      { term: 'assignment', means: 'the one clear thing a student is asked to practice' },
    ],
    homework: {
      deed: 'Write a one-page lesson plan and teach it to someone for 10 minutes',
      how: '1. Write one goal, such as "find middle C and play C D E." 2. Fill in the five parts with minutes: warm-up, new idea, practice, Hot Cross Buns, plan. 3. Teach it for ten minutes to an adult friend or a family member, with a parent nearby if the learner is a child. 4. Write a two-line note about what went well and one thing to change. 5. Keep the plan and the note.',
      link: 'https://www.musictheory.net/lessons',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mus101-12',
    title: 'Making a clean part for a bandmate',
    minutes: 13,
    goals: [
      'List what a clear, professional part must show',
      'Transpose a part for a B♭ instrument and number its measures',
      'Proofread a part and send it with a short note',
    ],
    steps: [
      {
        say: 'Last case in this unit. The leader says, "Can you write out the melody for our trumpet player by Friday?" A clean part gets used.',
        board: {
          title: 'Making a Clean Part',
          lines: [
            'Title, key, tempo, time signature',
            'Measure numbers and rehearsal letters',
            'Written for the player\'s instrument',
            'Readable size, no crowding',
            'Proofread, export, send',
          ],
        },
      },
      { say: 'Music software makes this easy. MuseScore is free and widely used. You enter notes, it spaces and prints them, and you export a PDF anyone can open.' },
      { say: 'Start with the header. Title and composer at the top, then key, tempo and time signature at the start.' },
      { say: 'If a player has to guess, you have made a bad part.' },
      {
        say: 'Next, help them find their place. Number every measure, and put a boxed letter at the start of each section. "From letter B" is how a band talks.',
        board: {
          title: 'Finding your place',
          lines: [
            'Measure numbers at the start of every line',
            'Boxed rehearsal letters: A, B, C',
            'A 32-bar tune in four 8-bar sections',
            'A = bar 1, B = bar 9, C = bar 17, D = bar 25',
            'Everyone can say: "from bar 17"',
          ],
        },
      },
      { say: 'Write it for their instrument. A B flat trumpet reads a whole step higher than concert pitch, as we saw.' },
      { say: 'If you forget, the player sounds wrong and blames the part.' },
      {
        check: {
          ask: 'A song is in concert F, one flat. What key do you write the part in for a B♭ trumpet?',
          replies: ['F, one flat', 'G, one sharp', 'E♭, three flats', 'C, no sharps or flats'],
          right: 1,
          why: 'A B♭ part is written a whole step above concert pitch. F up a whole step is G, which has one sharp.',
        },
      },
      { say: 'Make it easy to read. Use a size a player can see on a music stand. Do not crowd measures together to save a page. Space is kindness.' },
      {
        check: {
          ask: 'You must put a page turn in a trumpet part. Where is the best place?',
          replies: ['It does not matter', 'In the middle of a fast phrase', 'Right before the last note', 'At a rest or a quiet bar'],
          right: 3,
          why: 'A player has no free hand mid-phrase. A rest or quiet bar gives time to turn, and you can repeat a measure on both pages if it is tight.',
        },
      },
      { say: 'Think about page turns. A player has no free hand mid-phrase. Put a turn at a rest or a quiet bar, and if it is tight, repeat a measure on both pages.' },
      {
        lab: {
          title: 'Proofread a part',
          at: 0,
          intro: 'Come to the demonstration table. Ravi has printed a draft trumpet part with a few errors in it. We will go through it with a pencil.',
          steps: [
            {
              do: 'Read the header against the song',
              see: 'The title is right, but the key signature shows no sharps. The song is in concert F, so a trumpet part needs one sharp. Circle it.',
            },
            {
              do: 'Count the beats in measure 6',
              see: 'The time signature is 4/4. The measure holds a half note, a quarter note and an eighth note, only 3 1/2 beats. A half beat is missing.',
            },
            {
              do: 'Decide the fix for measure 6',
              ask: 'Measure 6 is half a beat short. What is the right fix?',
              replies: [
            'Change the time signature to 3/4',
            'Add an eighth note or an eighth rest',
            'Delete the half note',
          ],
              right: 1,
              why: 'The bar needs exactly four beats. Half a beat is an eighth, so add an eighth note or rest. The tune, not the bar line, is what you correct.',
            },
          ],
          record: 'In your own words: the three things you check first when you proofread a part.',
          after: 'A pencil and three checks catch most mistakes before a bandmate ever sees them.',
        },
      },
      {
        say: 'Proofread in order: header first, then add up every measure, then accidentals and repeats. Then play it slowly from the page alone.',
        board: {
          title: 'The proofreading list',
          lines: [
            '1. Title, key and time signature right?',
            '2. Does every measure add up?',
            '3. Accidentals and key signature correct?',
            '4. Repeats and endings match the song?',
            '5. Play it slowly from the page alone',
          ],
        },
      },
      {
        say: 'Then export it as a PDF and name it clearly: song title, instrument, key. "Ode-to-Joy_Bb-Trumpet.pdf" tells everyone what it is before they open it.',
        board: {
          title: 'Send it',
          lines: [
            'Export as PDF',
            'Name: Song_Instrument.pdf',
            'Short email: what it is, key, anything unusual',
            'Ask them to tell you about any mistake',
            'Keep the original file',
          ],
        },
      },
      { say: 'A good email is two lines: "Here is the trumpet part, in D (concert C). Tell me of any mistake." They know you will fix it.' },
      { pause: 'Questions about making or sending a part? Ask now.' },
      {
        solve: {
          title: 'The letter C',
          prompt: 'A 32-measure tune has four equal sections lettered A, B, C and D. Section A starts at measure 1. At which measure number does section C start?',
          answer: 17,
          unit: 'measure',
          hints: [
            'Four equal sections of 32 measures means 8 measures each.',
            'A starts at 1, B at 9, so C starts at 9 plus 8.',
          ],
          solution: '32 ÷ 4 = 8 measures a section. A is measure 1, B is measure 9 and C is measure 17.',
          after: 'Now "from letter C" and "from bar 17" mean the same thing to everyone.',
        },
      },
      {
        solve: {
          title: 'The trumpet key',
          prompt: 'A tune is in concert F major. For a B♭ trumpet part, what major key do you write it in? Type the letter name.',
          answer: 'G',
          accept: ['g', 'G major'],
          hints: [
            'A B♭ part is written a whole step above concert pitch.',
            'F up two half steps is G.',
          ],
          solution: 'Written pitch is a whole step above concert pitch. F up a whole step is G, so the part is in G major (one sharp).',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what makes a part clear and easy for another musician to use.',
          look: ['header', 'measure numbers', 'letters', 'instrument', 'proofread', 'readable'],
          model: 'It shows the key, tempo and time signature, numbers the measures, marks sections with letters, is written for the player\'s instrument, is easy to read and has been proofread.',
        },
      },
    ],
    recap: [
      'A clean part shows title, key, tempo and time signature, numbered measures and boxed section letters.',
      'Write it for the player\'s instrument: a B♭ trumpet part is a whole step above concert pitch.',
      'Proofread in order: header, every measure adds up, accidentals and repeats, then play it slowly.',
      'Export a PDF, name it Song_Instrument.pdf and send a two-line note.',
    ],
    words: [
      { term: 'part', means: 'the music written out for one player or instrument' },
      { term: 'rehearsal letter', means: 'a boxed letter that marks a section so a band can start together' },
      { term: 'measure number', means: 'the number printed over a bar so players can find their place' },
      { term: 'engraving', means: 'laying out music so it is neat, evenly spaced and readable' },
      { term: 'page turn', means: 'the moment a player must turn the page; best placed at a rest' },
    ],
    homework: {
      deed: 'Make a clean one-page part in MuseScore, proofread it and send it to someone',
      how: '1. Install MuseScore (free from musescore.org) or use any notation app. 2. Enter the first 8 measures of a simple tune such as Ode to Joy, with title, key, tempo and time signature. 3. Turn on measure numbers and add a rehearsal letter A. 4. Proofread with the five-step list and fix any measure that does not add up. 5. Export a PDF named Song_Instrument.pdf and email it to a friend or yourself with a two-line note.',
      link: 'https://musescore.org',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mus101-13',
    title: 'Project: plan your one-page lead sheet',
    minutes: 12,
    goals: [
      'Choose a short public-domain tune that fits your skills and voice',
      'Name the tune\'s key, meter, range and form before you write anything',
      'Plan four sittings and decide what "finished" means',
    ],
    steps: [
      {
        say: 'Now the project that makes this class yours. Over four lessons you make one real thing: a one-page lead sheet of a tune, in a voice\'s key.',
        board: {
          title: 'Project: Your One-Page Lead Sheet',
          lines: [
            'A short tune, melody plus chords, on one page',
            'In a key that fits a real voice',
            'A proofreading pass and a recording to go with it',
            'Four sittings: plan, write, check, show',
            'Yours to keep, and to show',
          ],
        },
      },
      { say: 'Pick a tune that is short and free to use. Eight to sixteen measures, traditional, and one you know by ear.' },
      { say: 'Ode to Joy, Amazing Grace and Auld Lang Syne all work.' },
      { say: 'Why public domain? Traditional tunes can be copied and shared freely. A modern pop song is protected, and you should not publish a copy of it.' },
      {
        say: 'Check three things about the tune: it fits in about an octave, its key has two sharps or flats at most, and it is mostly quarters and eighths.',
        board: {
          title: 'Is the tune a good choice?',
          lines: [
            '8 to 16 measures, one section or two',
            'Range of about an octave or less',
            'No more than two sharps or flats',
            'Mostly quarter and eighth notes',
            'Public domain: traditional or very old',
          ],
        },
      },
      { say: 'Then gather the facts, the same way you read a melody. Key, time signature, first note, lowest and highest note, and how many measures.' },
      {
        say: 'Write the facts on one card so every later sitting can look back at it.',
        board: {
          title: 'The tune card',
          lines: ['Title and source', 'Key and time signature', 'Number of measures', 'Lowest and highest note', 'The key you will write it in'],
        },
      },
      { say: 'Write them down.' },
      {
        check: {
          ask: 'Which tune is the best fit for this project?',
          replies: [
            'A 100-measure orchestral piece in six flats',
            'A current chart-topping song with a fast, wide-ranging melody',
            'A traditional hymn tune of 16 measures in the key of G',
            'A tune you cannot hum',
          ],
          right: 2,
          why: 'Short, traditional and in an easy key means you can finish and share it. A protected song or a huge piece makes the project hard and risky to publish.',
        },
      },
      { say: 'Next, choose the key for a voice. Think of a real singer, maybe you. The highest note should feel easy to reach, not a strain.' },
      {
        say: 'If the tune\'s top note is too high, move the whole tune down. We did this in unit three. Find the distance, then shift every note and chord by it.',
        board: {
          title: 'Choosing the key',
          lines: [
            'Find the tune\'s lowest and highest note',
            'Compare with the singer\'s comfortable range',
            'Too high? Move down by half steps',
            'Re-check the key signature after moving',
            'Write down the new key',
          ],
        },
      },
      {
        lab: {
          title: 'Find a tune\'s range at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play the first phrase of a hymn tune. We find its lowest note, its highest note and how wide it is.',
          steps: [
            {
              do: 'Listen to the whole phrase twice',
              see: 'It rises, hangs near the top for a moment and settles back down to where it began. That shape is easy to hear.',
            },
            {
              do: 'Find the lowest note on the keyboard',
              see: 'It is the note the phrase begins and ends on. Mark it with a finger so you can measure from it.',
            },
            {
              do: 'Find the highest note and count from the lowest',
              ask: 'The lowest note is E and the highest is the next C above. How many half steps wide is the tune?',
              replies: ['6', '7', '8', '10'],
              right: 2,
              why: 'E up to C is 8 half steps: E, F, F♯, G, G♯, A, A♯, B, C. That is a minor sixth, small enough for most voices.',
            },
          ],
          record: 'In your own words: how do you know whether a tune fits a singer\'s range?',
          after: 'A range of an octave or less is comfortable for most people. Now you can measure it yourself.',
        },
      },
      { say: 'Plan four sittings. One to plan, one to write, one to check and improve, one to finish and show. About thirty minutes each is plenty.' },
      { say: 'And decide what finished looks like before you start.' },
      { say: 'A one-page PDF, a clear key and time signature, measures that add up, chords above, and a short recording.' },
      {
        check: {
          ask: 'A singer can comfortably reach up to the note C. The tune you want has a top note of E, four half steps higher. What do you do?',
          replies: [
            'Raise the tune instead',
            'Ask the singer to strain for the E',
            'Change only the last chord',
            'Move the whole tune down 4 half steps or more',
          ],
          right: 3,
          why: 'Transposing down by four half steps puts E on C. Every note and chord moves the same distance so the tune stays the same.',
        },
      },
      { pause: 'Any questions about choosing a tune or planning the project? Ask now.' },
      {
        solve: {
          title: 'How wide is the tune?',
          prompt: 'A tune you are considering has a lowest note of D and a highest note of B in the same octave. How many half steps is it from D up to B?',
          answer: 9,
          unit: 'half steps',
          hints: [
            'D to B is a sixth by letters: D E F G A B.',
            'Count the half steps one key at a time, or recall a major sixth is 9.',
          ],
          solution: 'D up to B: D, D♯, E, F, F♯, G, G♯, A, A♯, B is 9 half steps, a major sixth. That fits within an octave, so it is comfortable to sing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the tune you chose, its key, its range, and the key you will write it in.',
          example: 'Amazing Grace, key of G, 3/4, lowest note D and highest note the D an octave above. That fits my voice, so I will keep G.',
        },
      },
    ],
    recap: [
      'Choose a short, traditional tune: 8 to 16 measures, about an octave, one or two sharps or flats at most.',
      'Gather the facts first: key, time signature, first note, lowest and highest note, number of measures.',
      'Pick a key that fits a real voice, and transpose by half steps if the top note is too high.',
      'Plan four sittings and decide what finished looks like: a one-page PDF and a short recording.',
    ],
    words: [
      { term: 'public domain', means: 'old enough or freed so anyone may copy, share and perform it' },
      { term: 'range', means: 'the distance between a tune\'s lowest and highest notes' },
      { term: 'project plan', means: 'a short list of steps and what finished looks like' },
      { term: 'form', means: 'how a tune is organized into sections, such as verse and chorus' },
    ],
    homework: {
      deed: 'Project step 1: choose your tune and write its key, range and plan on one page',
      how: '1. Pick a traditional tune of 8 to 16 measures that you know by ear (Ode to Joy, Amazing Grace, Auld Lang Syne). 2. Find a free copy of its melody in print or online. 3. Write down its key, time signature, number of measures, lowest and highest note and the half steps between. 4. Decide the key you will use for a comfortable voice. 5. Write four sittings and what finished looks like. Keep the page.',
      link: 'https://imslp.org',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mus101-14',
    title: 'Project: write the melody and chords',
    minutes: 13,
    goals: [
      'Write out your tune\'s rhythm first, then its pitches, measure by measure',
      'Choose a chord for each measure that contains its main notes',
      'Lay out the page with a header and chords above the staff',
    ],
    steps: [
      {
        say: 'This sitting is the doing. You have a tune, a key and a plan. Today you write it down, and the order you work in makes it much easier.',
        board: {
          title: 'Project: Write the Melody and Chords',
          lines: [
            '1. Header: title, key, tempo, time signature',
            '2. Rhythm first: durations only',
            '3. Then the pitches, measure by measure',
            '4. Add up every measure as you go',
            '5. Chords above, one per measure to start',
          ],
        },
      },
      { say: 'Start with the header. Title, key signature, time signature and a tempo word or number.' },
      { say: 'A finished page tells the player everything before the first note.' },
      { say: 'Next, rhythm first. Write only the durations, with the note heads on one line.' },
      { say: 'A rhythm with the wrong total is much easier to fix before the pitches are in.' },
      {
        say: 'Worked case: the first phrase of Ode to Joy in C. Measure one is E E F G, all quarters. Write the rhythm, then each note on its line or space.',
        board: {
          title: 'Worked case: Ode to Joy, m. 1 to 2',
          lines: [
            'Time 4/4, key C, treble clef',
            'm1: E E F G (quarter notes, 4 beats)',
            'm2: G F E D (quarter notes, 4 beats)',
            'Check: each measure is 4 beats',
            'Then chords above the staff',
          ],
        },
      },
      { say: 'Do it one measure at a time and add up each one before you move on. A mistake in measure two is easy to find.' },
      { say: 'A mistake you find at measure sixteen is a mess.' },
      {
        check: {
          ask: 'In 4/4 you write a dotted quarter, an eighth and a quarter note. What do you need to complete the measure?',
          replies: [
            'A half note',
            'One more quarter note',
            'A dotted half note',
            'Nothing, it is full',
          ],
          right: 1,
          why: '1.5 + 0.5 + 1 = 3 beats. The measure needs 4, so one more quarter note, or a quarter rest, finishes it.',
        },
      },
      {
        say: 'Now the chords. A simple trick: put a chord over each measure that holds the note on the strong beats. Beat one is the strongest.',
        board: {
          title: 'Choosing a chord for a measure',
          lines: [
            'In C major, use C, F or G to start',
            'C has C E G. F has F A C. G has G B D.',
            'Look at the note on beat 1 and beat 3',
            'Pick the chord that contains it',
            'Try it and listen',
          ],
        },
      },
      { say: 'In measure one of Ode to Joy, beat one is E. C major has E in it, so C is a good fit. In measure two, beat one is G, which sits in both C and G.' },
      { say: 'Try both and listen.' },
      { say: 'There are many right answers. Your ears decide. If a chord clashes with a long melody note, change it. The melody always wins.' },
      {
        check: {
          ask: 'In the key of C, beat one of a measure is the note A. Which chord is the best first try?',
          replies: ['G', 'C', 'F', 'D'],
          right: 2,
          why: 'F major is F A C, so it holds the A. G is G B D and C is C E G, neither of which has an A.',
        },
      },
      {
        lab: {
          title: 'Test your chords against the melody',
          at: 1,
          intro: 'Come to the piano. Play your melody with the right hand and the chord for each measure with your left. Your ears are the judge.',
          steps: [
            {
              do: 'Play the first measure\'s melody and hold its chord below',
              see: 'If the chord contains the melody note on beat one, they ring together. It sounds settled and sweet.',
            },
            {
              do: 'Swap in a chord that does not contain that note',
              see: 'Now it grinds a little, a dissonance. Not wrong in every setting, but for a simple tune it sounds off.',
            },
            {
              do: 'Pick the better chord',
              ask: 'Beat one of a measure is the note B. In C major, which chord contains B?',
              replies: ['C', 'F', 'G', 'Am'],
              right: 2,
              why: 'G major is G, B, D, so it holds the B. C is C E G and F is F A C, neither has a B.',
            },
          ],
          record: 'In your own words: how do you decide which chord goes over a measure?',
          after: 'You have just harmonized a melody. That is the first step of arranging.',
        },
      },
      {
        say: 'Lay out the page. Chord symbols go above the staff over the measure they belong to, with measure numbers and a double bar at the end.',
        board: {
          title: 'The page layout',
          lines: [
            'Title centered at the top',
            'Chords above the staff, over beat 1',
            'Measure numbers at the start of each line',
            'Final double bar at the end',
            'One page, clear and uncrowded',
          ],
        },
      },
      { say: 'Use paper or MuseScore, whichever you like. Paper is faster for a short tune. Software is neater and easier to fix. Either one counts.' },
      { pause: 'Questions about the rhythm, the pitches or the chords? Ask now.' },
      {
        solve: {
          title: 'Which chord has the F?',
          prompt: 'In the key of C, the note on beat one of a measure is F. Which of the chords C, F or G contains that note? Type the chord letter.',
          answer: 'F',
          accept: ['f'],
          hints: [
            'Spell each chord: C is C E G, F is F A C, G is G B D.',
            'Which one has the letter F in it?',
          ],
          solution: 'F major is F, A, C, so it holds the F. C has no F and G has none. F is the chord to try first.',
        },
      },
      {
        solve: {
          title: 'Which chord has the B?',
          prompt: 'The note on beat one is B, in the key of C. Which of C, F or G contains it? Type the chord letter.',
          answer: 'G',
          accept: ['g'],
          hints: [
            'G major is G, B, D.',
            'C is C E G and F is F A C.',
          ],
          solution: 'G major is G, B, D, so it holds the B. Neither C (C E G) nor F (F A C) does.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the order you work in when you write a tune out, and why.',
          example: 'Header, then rhythm, then pitches, adding up each measure as I go, then chords. Mistakes are easier to find early.',
        },
      },
    ],
    recap: [
      'Write the header first, then the rhythm, then the pitches, adding up each measure as you go.',
      'Choose a chord for each measure that contains its note on beat one, and trust your ears.',
      'Chord symbols sit above the staff over beat one, with measure numbers and a final double bar.',
      'Many chord choices work. The melody wins if a chord clashes.',
    ],
    words: [
      { term: 'harmonize', means: 'to add chords under a melody' },
      { term: 'strong beat', means: 'a beat that feels more important, such as beat 1 in 4/4' },
      { term: 'dissonance', means: 'notes that sound tense or clashing when played together' },
      { term: 'double bar', means: 'two bar lines that mark the end of a section or piece' },
    ],
    homework: {
      deed: 'Project step 2: write out your tune\'s melody and chords on a page',
      how: '1. Open your plan from last time and a copy of the tune. 2. On paper or in MuseScore, write the header: title, key, time signature, tempo. 3. Write the rhythm, then the pitches, adding up every measure. 4. Choose one chord per measure and write it above. 5. Play it through slowly on a keyboard or instrument. Keep the page.',
      link: 'https://musescore.org',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mus101-15',
    title: 'Project: check and improve it',
    minutes: 12,
    goals: [
      'Proofread your page for the usual errors with a checklist',
      'Test the lead sheet by playing it and by handing it to someone',
      'Revise from what you find, and fix one thing at a time',
    ],
    steps: [
      {
        say: 'You have a first draft. Every real musician checks work before it goes out. Today you find your own mistakes before anyone else does.',
        board: {
          title: 'Project: Check and Improve It',
          lines: [
            'Proofread with a checklist',
            'Play it slowly from the page',
            'Hand it to another person',
            'Listen to what they stumble on',
            'Fix one thing at a time',
          ],
        },
      },
      { say: 'Proofreading is not rereading. Your eyes see what you meant, not what is there. A checklist makes you look at things one at a time.' },
      {
        say: 'Look for the same few mistakes each time. A short list of the usual ones keeps you honest.',
        board: {
          title: 'The usual mistakes',
          lines: ['A measure that does not add up', 'A sharp or flat missed', 'A chord over the wrong bar', 'A repeat or ending left out', 'A top note too high to sing'],
        },
      },
      {
        say: 'Here is the list: header, key and time signature, every measure adding up, accidentals, chords over the right bar, repeats and the double bar.',
        board: {
          title: 'The proofreading checklist',
          lines: [
            '1. Title, key, time signature and tempo',
            '2. Every measure adds up to the time signature',
            '3. Accidentals match the key and the tune',
            '4. Chords sit over the right measure',
            '5. Repeats, endings and the final double bar',
          ],
        },
      },
      { say: 'The commonest errors are the same ones we have seen all unit.' },
      {
        check: {
          ask: 'You proofread and find a missing sharp in measure 7, a chord over the wrong bar and a typo in the title. What do you fix first?',
          replies: ['All three at once without checking', 'The title, since it is on top', 'The one that changes the notes played, the sharp', 'None, until someone complains'],
          right: 2,
          why: 'Fix the biggest problem first, the one that changes what is played, then re-run the checklist. Small ones follow.',
        },
      },
      { say: 'A measure with the wrong beat count, a missed sharp or flat, and a chord over the wrong bar.' },
      {
        check: {
          ask: 'You proofread a 3/4 measure and find a half note, a quarter note and an eighth note. What is wrong?',
          replies: [
            'It is half a beat too long',
            'It is a beat too short',
            'Nothing, it totals 3',
            'It should be in 4/4',
          ],
          right: 0,
          why: '2 + 1 + 0.5 = 3.5 beats. A 3/4 measure holds 3, so it is half a beat over. Shorten the half note or remove the eighth.',
        },
      },
      { say: 'Next, play it. Slowly, from the page alone, with no looking at the original. If you stumble, the page probably has a problem, not just your fingers.' },
      { say: 'Do it slowly. A tempo you can play cleanly will tell you more than a fast one full of slips.' },
      { say: 'Then hand it to someone. A friend who reads a little music, a teacher, or a classmate. Watch where they hesitate.' },
      { say: 'You will learn more in a minute than in an hour alone.' },
      {
        lab: {
          title: 'Play your page cold',
          at: 1,
          intro: 'Come to the piano. Ravi plays your draft from the page, cold, the way a stranger would. Watch where he hesitates.',
          steps: [
            {
              do: 'Let Ravi play the first line from the page',
              see: 'He goes smoothly through the first four measures, which tells you the header and the opening are clear.',
            },
            {
              do: 'Watch measure 7',
              see: 'He pauses at a note with no accidental where the tune needs a sharp. The page left something out, not the player.',
            },
            {
              do: 'Decide what the pause means',
              ask: 'A player stumbles at a spot every time. What does that most likely mean?',
              replies: [
            'The player is bad at music',
            'The page is unclear or wrong at that spot',
            'Nothing, players always stumble',
          ],
              right: 1,
              why: 'A repeated stumble at the same place usually points to a problem on the page: a missing accidental, a crowded measure or a wrong value.',
            },
          ],
          record: 'In your own words: what did you learn from watching someone read your page?',
          after: 'A fresh reader finds in a minute what the writer misses for hours. Welcome the stumble.',
        },
      },
      {
        say: 'Fix one thing at a time and run the checklist again. Changing five things at once can hide a new mistake. Save a copy of each version.',
        board: {
          title: 'Revising',
          lines: [
            'Fix the biggest problem first',
            'Re-run the checklist after each change',
            'Save a copy: version 1, version 2',
            'Play it again slowly',
            'Stop when it reads clearly',
          ],
        },
      },
      { say: 'Check the voice too. If your singer strains at the top note, move the key down.' },
      { say: 'That is a change to every note and chord, so do it carefully and recheck.' },
      { pause: 'Questions on checking your page or what to change? Ask now.' },
      {
        solve: {
          title: 'How far to move it down',
          prompt: 'Your tune\'s top note is E and a singer\'s comfortable top is C below it. How many half steps down must you move the whole tune?',
          answer: 4,
          unit: 'half steps',
          hints: [
            'Count down from E: E, E♭ (D♯), D, D♭ (C♯), C.',
            'Count the steps between the notes, not the notes.',
          ],
          solution: 'E down to C: E to D♯ is 1, to D is 2, to C♯ is 3, to C is 4. Move every note and chord down 4 half steps.',
        },
      },
      {
        solve: {
          title: 'Catch the error',
          prompt: 'A 4/4 measure has a half note, a quarter note, a quarter note and an eighth note. By how many beats is it OVER? Type a number.',
          answer: 0.5,
          unit: 'beats',
          accept: ['1/2', '.5'],
          hints: [
            'Add the values: 2 + 1 + 1 + 0.5.',
            'Compare the total with the 4 beats the measure holds.',
          ],
          solution: '2 + 1 + 1 + 0.5 = 4.5 beats. A 4/4 measure holds 4, so it is over by half a beat. Remove the eighth or shorten a note.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you check a page of music and why a second reader helps.',
          look: ['checklist', 'measure', 'adds up', 'play', 'someone else', 'stumble'],
          model: 'I go down a checklist: header, key, every measure adds up, accidentals, chords and repeats. Then I play it slowly. A second reader helps because they spot what I miss and stumble where the page is unclear.',
        },
      },
    ],
    recap: [
      'Proofread with a checklist: header, every measure adds up, accidentals, chords and repeats.',
      'Play it slowly from the page, then hand it to another reader and watch where they hesitate.',
      'A repeated stumble usually means the page is unclear or wrong at that spot.',
      'Fix one thing at a time, re-check, and save a copy of each version.',
    ],
    words: [
      { term: 'proofread', means: 'to check work carefully, one item at a time, for mistakes' },
      { term: 'draft', means: 'a first version that is meant to be improved' },
      { term: 'revise', means: 'to change a piece of work to make it better' },
      { term: 'sight-read', means: 'to play music from the page the first time you see it' },
    ],
    homework: {
      deed: 'Project step 3: proofread your lead sheet and have someone play it',
      how: '1. Go down the five-point checklist and add up every measure in pencil. 2. Fix every error and save the corrected version. 3. Play it slowly from the page alone. 4. Ask a friend or family member who reads a little music to play it, or sing it, and note where they hesitate. 5. Make one improvement from that, and keep both versions.',
      link: 'https://musescore.org',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mus101-16',
    title: 'Project: finish it and show it',
    minutes: 12,
    goals: [
      'Export a clean PDF and make a short recording to go with it',
      'Describe the project honestly on a résumé or in a portfolio',
      'Say what to learn next in music',
    ],
    steps: [
      {
        say: 'You have a checked, improved lead sheet. Today you finish it and learn how to show it, so the work does something for you after this class.',
        board: {
          title: 'Project: Finish It and Show It',
          lines: [
            'Export a clean one-page PDF',
            'Record a short take of the tune',
            'Write two honest lines about it',
            'Put it where someone can see it',
            'Choose what to learn next',
          ],
        },
      },
      { say: 'First, export. A PDF looks the same on every device. Name it clearly: the tune, the key and your name, like "Amazing-Grace_G_Lead-Sheet.pdf".' },
      { say: 'Then record. Your phone is enough. Play or sing the tune once, slowly and steadily, with the chords. Thirty to sixty seconds is plenty.' },
      {
        say: 'How long will it take to record? Count it. Sixteen measures of four beats at eighty beats a minute is sixty-four beats, which is forty-eight seconds.',
        board: {
          title: 'How long is the tune?',
          lines: [
            'Total beats = measures × beats per measure',
            'Seconds = total beats ÷ tempo × 60',
            '16 measures × 4 beats = 64 beats',
            '64 ÷ 80 = 0.8 minute',
            '0.8 × 60 = 48 seconds',
          ],
        },
      },
      { say: 'Do two or three takes and keep the best. It is normal. Listen for a steady beat and clean notes, not perfection.' },
      { say: 'You are showing the work, not the stage.' },
      {
        check: {
          ask: 'Your tune is 8 measures of 3/4 at 60 beats a minute. About how long is one pass?',
          replies: ['40 seconds', '30 seconds', '24 seconds', '8 seconds'],
          right: 2,
          why: '8 measures × 3 beats = 24 beats. At 60 beats a minute each beat is one second, so one pass takes 24 seconds.',
        },
      },
      {
        lab: {
          title: 'Run it from top to bottom',
          at: 1,
          intro: 'Come to the piano. A last full run-through, as if for the recording: count in, play, and finish cleanly.',
          steps: [
            {
              do: 'Count in one full measure aloud before you start',
              see: 'The count sets the tempo. Players who skip it rush the first notes and spend the whole take catching up.',
            },
            {
              do: 'Play straight through, and do not stop for a slip',
              see: 'A wrong note is only a small bump. Stopping makes it a big one. Keep the beat and keep going to the double bar.',
            },
            {
              do: 'Decide which take to keep',
              ask: 'Take one has a wrong note but a steady beat. Take two is clean but rushed. Which is usually better?',
              replies: [
                'Take one, since the steady beat is the harder part',
                'Take two, since it has no wrong notes',
                'Neither, you must make a perfect take',
              ],
              right: 0,
              why: 'A listener forgives a wrong note faster than a wobbly beat. Steady time is the foundation, so keep the take with the steady beat.',
            },
          ],
          record: 'In your own words: what makes a recording good enough to share?',
          after: 'Good enough is a steady beat and a clean finish. That is something you can share.',
        },
      },
      { say: 'Now show it. Put the PDF and the recording in one folder, send them to a friend or a teacher, or add them to an online portfolio page.' },
      { say: 'Sharing is part of the work. A lead sheet nobody sees helps nobody, and a friend\'s reaction tells you what to improve next time.' },
      {
        say: 'A résumé line must be honest and specific. Say what you made, with what, and a number. Never claim you arranged music professionally.',
        board: {
          title: 'Naming it honestly',
          lines: [
            'Wrote and transposed a 16-measure lead sheet',
            'Used MuseScore (name only tools you used)',
            'Checked it against a proofreading list',
            'Recorded a demonstration take',
            'Skills: notation, transposing, chord charts',
          ],
        },
      },
      {
        say: 'In an interview, use three parts: what I made, a problem I solved, and what I learned. "The range was too high, so I moved it down four half steps."',
      },
      { say: 'Be ready for the honest follow-up. This is a beginner project. Say what you can do and what you are learning, and do not claim more.' },
      {
        check: {
          ask: 'An interviewer asks about your lead sheet. Which answer is best?',
          replies: ['I am a professional arranger', 'I made a 16-measure sheet, moved it to suit a singer, and learned to proofread', 'I wrote a hit song', 'It was easy and I learned nothing'],
          right: 1,
          why: 'Say what you made, a problem you solved and what you learned, honestly. Do not claim more than you did.',
        },
      },
      {
        say: 'And what next? Ear training teaches you to hear what you wrote. Harmony gives you more chords. Songwriting lets you make your own tune.',
        board: {
          title: 'What to learn next',
          lines: [
            'MUS 102: ear training and sight-singing',
            'MUS 201: harmony and theory',
            'MUS 203: composition and songwriting',
            'MUS 301: performance and recording',
            'And keep playing every week',
          ],
        },
      },
      { pause: 'Questions on finishing, sharing or what to study next? Ask now.' },
      {
        solve: {
          title: 'How long is the take?',
          prompt: 'Your tune has 16 measures in 4/4 and you will play it at 80 beats per minute. About how many seconds is one pass?',
          answer: 48,
          unit: 'seconds',
          hints: [
            'Total beats are 16 measures times 4 beats each.',
            'Divide the beats by 80 to get minutes, then multiply by 60.',
          ],
          solution: '16 × 4 = 64 beats. 64 ÷ 80 = 0.8 minute. 0.8 × 60 = 48 seconds for one pass.',
          after: 'Under a minute. Easy to record, easy to share.',
        },
      },
      {
        note: {
          prompt: 'Write the two honest lines about this project that you would put on a résumé or in a portfolio.',
          example: 'Wrote and transposed a 16-measure lead sheet in MuseScore, checked it against a proofreading list and recorded a demo take.',
        },
      },
    ],
    recap: [
      'Export a clean PDF named with the tune, the key and your name, and record a steady 30 to 60 seconds.',
      'A steady beat matters more than a perfect note, so keep the take with the best time.',
      'Name the work honestly and specifically: what you made, with what, and one number.',
      'Next steps: ear training (MUS 102), harmony (MUS 201), songwriting (MUS 203) and performance (MUS 301).',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show someone' },
      { term: 'export', means: 'to save finished work as a file others can open, such as a PDF' },
      { term: 'demo', means: 'a short recording that shows what a piece sounds like' },
      { term: 'count-in', means: 'the spoken or clicked beats that set the tempo before a take begins' },
    ],
    homework: {
      deed: 'Project step 4: export your PDF, record a take, and share them',
      how: '1. Make the final fixes and export a one-page PDF named with the tune and key. 2. Record two or three takes of the tune on your phone, with a count-in, and keep the best. 3. Put the PDF and recording in one folder. 4. Send the folder to a friend, family member or teacher, or add it to a free portfolio page. 5. Write your two honest résumé lines and keep them with the project.',
      link: 'https://musescore.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A fork rings at 262 hertz. You find the same letter name one octave above it. About what frequency will it have?',
    replies: ['131 hertz', '264 hertz', '524 hertz', '786 hertz'],
    right: 2,
    why: 'One octave up doubles the frequency: 262 × 2 = 524 hertz (about). Halving, 131, would be an octave below.',
  },
  {
    ask: 'What note sits on the second space of the treble staff (counting from the bottom)?',
    replies: ['G', 'B', 'F', 'A'],
    right: 3,
    why: 'The treble spaces from the bottom are F, A, C, E. The second space is A. G and B are lines.',
  },
  {
    ask: 'On the bass staff, a note is on the middle line. Which note is it?',
    replies: ['D', 'F', 'B', 'E'],
    right: 0,
    why: 'The bass lines from the bottom are G, B, D, F, A. The middle (third) line is D.',
  },
  {
    ask: 'In 4/4 a measure holds a half note, a quarter note and two eighth notes. Is the measure full?',
    replies: ['No, it is one beat short', 'No, it is one beat too long', 'No, it is half a beat short', 'Yes: 2 + 1 + 1/2 + 1/2 = 4'],
    right: 3,
    why: 'Half = 2 beats, quarter = 1, two eighths = 1. Total 4 beats, exactly a 4/4 measure.',
  },
  {
    ask: 'A song feels like ONE-two-three, FOUR-five-six, two rolling beats each in three. Which time signature is it?',
    replies: ['3/4', '6/8', '4/4', '2/4'],
    right: 1,
    why: 'Two beats divided in three: compound meter, 6/8. 3/4 has three equal beats, and 4/4 and 2/4 divide each beat in two.',
  },
  {
    ask: 'A dotted quarter note tied to an eighth note lasts how many quarter-note beats?',
    replies: ['2', '1 1/2', '2 1/2', '1 3/4'],
    right: 0,
    why: 'A dotted quarter is 1.5 beats and an eighth is 0.5. Tied together: 2 beats.',
  },
  {
    ask: 'Which set of notes spells the G major scale?',
    replies: ['G A B C D E F G', 'G A B♭ C D E♭ F G', 'G A B C D E F♯ G', 'G A♭ B C D E F G'],
    right: 2,
    why: 'W W H W W W H from G needs F♯ as the seventh note: G A B C D E F♯ G. G major has exactly one sharp.',
  },
  {
    ask: 'A key signature shows two sharps, F♯ and C♯. What are the major key and its relative minor?',
    replies: ['D major and B minor', 'A major and F♯ minor', 'G major and E minor', 'E major and C♯ minor'],
    right: 0,
    why: 'Last sharp C♯, up a half step: D major. The relative minor is the sixth note of D major: B. So D major and B minor.',
  },
  {
    ask: 'C up to A is a sixth by letters. In half steps it is 9. What interval is that?',
    replies: ['Minor sixth', 'Major sixth', 'Perfect sixth', 'Minor seventh'],
    right: 1,
    why: 'Nine half steps above the root is a major sixth. Minor sixth would be 8, and a minor seventh 10. Sixths are never perfect.',
  },
  {
    ask: 'Which triad has a minor third on the bottom and a major third on top, like A C E?',
    replies: ['Major', 'Diminished', 'Augmented', 'Minor'],
    right: 3,
    why: 'Minor third plus major third (3 + 4 half steps) is a minor triad. A major triad is the other way round.',
  },
  {
    ask: 'In 2/4 a measure holds an eighth note, an eighth rest and a quarter note. How does it stand?',
    replies: ['It is full: 2 beats exactly', 'It is half a beat short', 'It is a beat over', 'It is a beat short'],
    right: 0,
    why: '0.5 + 0.5 + 1 = 2 beats, exactly a 2/4 measure. Rests count like notes, so the eighth rest counts as half a beat.',
  },
  {
    ask: 'A key signature has three flats: B♭, E♭ and A♭. What is the major key?',
    replies: ['B♭ major', 'A♭ major', 'E♭ major', 'D♭ major'],
    right: 2,
    why: 'With flats the major key is the second-to-last flat. The flats end A♭, so the one before it, E♭, names the key.',
  },
  {
    ask: 'In E harmonic minor, which note of E natural minor is raised by a half step?',
    replies: ['The sixth, C', 'The seventh, D', 'The third, G', 'The fifth, B'],
    right: 1,
    why: 'Harmonic minor raises only the seventh. In E minor the seventh is D, so it becomes D♯.',
  },
  {
    ask: 'G up to E: the letters make a sixth, and it is 9 half steps. What interval is it?',
    replies: ['Minor sixth', 'Perfect sixth', 'Major seventh', 'Major sixth'],
    right: 3,
    why: 'Nine half steps over a sixth is a major sixth. A minor sixth is 8, and sixths are never perfect.',
  },
  {
    ask: 'The chord F A C is played with A in the bass. What is it called?',
    replies: ['First inversion, F/A', 'Root position', 'Second inversion, F/C', 'A minor'],
    right: 0,
    why: 'A is the third of F major. A chord with its third in the bass is in first inversion, written F/A.',
  },
  {
    ask: 'A chart in the key of G says "1 - 4 - 5 - 1." What are the chords?',
    replies: ['G, D, C, G', 'G, C, D, G', 'G, B, D, G', 'G, C, E, G'],
    right: 1,
    why: 'In G major the fourth note is C and the fifth is D. So 1, 4, 5, 1 is G, C, D, G.',
  },
  {
    ask: 'A song in G is moved down a whole step for a singer. What does its D chord become?',
    replies: ['E', 'B♭', 'C', 'C♯'],
    right: 2,
    why: 'Down a whole step is two half steps: D, C♯, C. So the D chord becomes C, and every other chord moves the same distance.',
  },
  {
    ask: 'Which plan is best for a beginner\'s first 30-minute lesson?',
    replies: [
      'Explain the staff, both clefs, rhythm and all note names',
      'Play for 30 minutes and let them watch',
      'A long assignment of an hour a day',
      'One goal, a warm-up, one new idea, a tiny song and a short practice plan',
    ],
    right: 3,
    why: 'One idea at a time, a chance to do it, a tiny song to finish on and a small plan for the week is how a beginner actually learns.',
  },
  {
    ask: 'Which choice makes a part hardest for another musician to use?',
    replies: [
      'No measure numbers, rehearsal letters or key shown',
      'A clear header and numbered measures',
      'Written in the key for the player\'s instrument',
      'A page turn placed at a rest',
    ],
    right: 0,
    why: 'Without a key, measure numbers or letters a player cannot find the place or start together. The other choices all help.',
  },
  {
    ask: 'Your lead sheet project has a 4/4 measure that adds to 4 1/2 beats. What is the best first move?',
    replies: [
      'Change the time signature to 9/8',
      'Fix a note value or remove a note so the bar adds to 4',
      'Leave it, nobody will notice',
      'Erase the bar line',
    ],
    right: 1,
    why: 'A measure must add up to the time signature. Change a value or remove a note, not the bar line or the meter.',
  },
];
