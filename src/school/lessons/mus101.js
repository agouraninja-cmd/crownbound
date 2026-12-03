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
];
