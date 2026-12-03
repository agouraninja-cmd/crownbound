// MUS 102 — Ear Training & Sight-Singing. Professor Callum Fairbrother, the Music
// Room, in the Great Theater. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mus102-1',
    title: 'Hearing steps: solfege and scale degrees',
    minutes: 12,
    goals: [
      'Sing and name the notes of a major scale in solfege',
      'Name any note of a major key by its scale degree',
      'Hear which notes feel stable and which want to move',
    ],
    steps: [
      {
        say: 'Welcome back. In this class your ear gets as much training as your eyes did in 101. Anyone can improve: it is practice, not talent.',
        board: {
          title: 'Hearing Steps',
          lines: [
            'Solfege: do re mi fa sol la ti do',
            'Scale degrees: 1 2 3 4 5 6 7 8',
            'Movable do: do is the home note of any key',
            'Stable notes: do, mi, sol',
            'Active notes: re, fa, la, ti want to move',
          ],
        },
      },
      { say: 'Your ear does not hear letter names. It hears relationships: how far each note is from home. Solfege names those relationships.' },
      {
        say: 'Every note of a major scale has a syllable. Sing them going up, then down. Do is always the home note, wherever the key puts it.',
        board: {
          title: 'The major scale in solfege',
          lines: [
            'Degree:  1    2   3   4   5    6   7   8',
            'Syllable: do  re  mi  fa  sol  la  ti  do',
            'In C:    C    D   E   F   G    A   B   C',
            'In G:    G    A   B   C   D    E   F♯  G',
          ],
        },
      },
      { say: 'This is called movable do. The syllables stay with the scale degrees. In C, do is C. In G, do is G. The song sounds the same, shifted.' },
      { say: 'The Kodály method teaches singers with hand signs for each syllable, one hand height for each step up. You will see them in choirs everywhere.' },
      {
        check: {
          ask: 'In the key of D major, which letter name is sol?',
          replies: ['G', 'A', 'B', 'F♯'],
          right: 1,
          why: 'D major: D (do), E (re), F♯ (mi), G (fa), A (sol). Sol is the fifth note, so it is A.',
        },
      },
      { say: 'Not all notes feel alike. Do, mi and sol are stable: you could stop there and rest. Re, fa, la and ti are restless and lean toward a neighbor.' },
      {
        say: 'Ti leans up to do. Fa leans down to mi. Re leans down to do. Hear a restless note and your ear expects what comes next.',
        board: {
          title: 'Where the active notes lean',
          lines: [
            'ti (7) pulls up to do (8): the leading tone',
            'fa (4) pulls down to mi (3)',
            're (2) pulls down to do (1)',
            'la (6) leans down to sol (5)',
          ],
        },
      },
      {
        check: {
          ask: 'You sing do re mi fa sol and stop on la. Which note does la lean toward most naturally?',
          replies: ['Do, at once', 'Sol, a step down', 'Re, a leap down', 'Mi, a leap down'],
          right: 1,
          why: 'La is restless and leans down a step to sol, a stable note. It can also climb to ti, but its natural pull is down to rest.',
        },
      },
      { say: 'Minor has its own flavor. In do-based minor the third, sixth and seventh are lowered: do re me fa sol le te do. The home note stays do.' },
      { say: 'Some teachers sing minor with la as home instead, la-based minor. Both are used. The idea is the same: name each note by its place in the scale.' },
      { say: 'Here is a good habit. Before you sing anything, sing do. Then sing the first note of your tune. That gives your voice a map before you travel.' },
      { pause: 'Questions so far? Take a second to sing do re mi fa sol la ti do on your own, softly, before the piano.' },
      {
        lab: {
          title: 'Do re mi at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play the scale, and then play it with the last note left off. You will feel the missing note.',
          steps: [
            {
              do: 'Listen to C major, do to do',
              see: 'Eight notes climbing, the last one landing like a door closing. It sounds finished: do again, an octave up.',
            },
            {
              do: 'Listen to the scale without its last note',
              see: 'Do re mi fa sol la ti, and then silence. It hangs in the air. Your mind wants to hum the final do. That wanting is ti pulling to do.',
            },
            {
              do: 'Listen to do mi sol mi do',
              see: 'It sounds calm and settled all the way through. Do, mi and sol are the three stable notes, the notes of the tonic chord.',
            },
            {
              do: 'Predict where the lean goes',
              ask: 'Ravi plays do re mi fa and stops on fa. Where does your ear want to go next?',
              replies: ['Down to mi, or up to sol', 'Back to do, at once', 'Up to ti'],
              right: 0,
              why: 'Fa is restless. It leans down a half step to mi most strongly, and it can also climb on to sol. It does not jump to ti.',
            },
          ],
          record: 'In your own words: how does the end of a scale feel without its last note?',
          after: 'Your ear already knows this. Solfege just gives it names.',
        },
      },
      {
        say: 'Here is a tune you know. Twinkle, Twinkle opens do do sol sol la la sol. Do, then sol, then la, then back to sol. Sing it in solfege.',
        board: {
          title: 'Twinkle in solfege',
          lines: [
            'do do sol sol la la sol',
            'fa fa mi mi re re do',
            'Steps and leaps: do up to sol is a leap',
            'sol to la is a step; la back to sol, a step',
          ],
        },
      },
      {
        solve: {
          title: 'Name the note in another key',
          prompt: 'The melody of a song in G major begins on mi. G major has one sharp, F♯. What letter name is mi? Type the letter.',
          answer: 'B',
          hints: [
            'G major: G (do), A (re), then the third note.',
            'The third note above G, counting G A B, is B. B has no sharp or flat in G major.',
          ],
          solution: 'G major: G = do, A = re, B = mi, C = fa, D = sol, E = la, F♯ = ti. Mi is the third note: B.',
          after: 'B. Now you can name any note in any key without waiting for a keyboard.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is movable do, and why is it useful to a singer?',
          example: 'Do is the home note of whatever key I am in. Because the syllables follow the scale, I can learn a tune once and sing it in any key.',
        },
      },
      { say: 'Practice this for a few minutes a day. Sing a scale, sing a short tune in solfege, name where your voice is in the scale. That is ear training.' },
    ],
    recap: [
      'Solfege gives each note of the scale a syllable: do re mi fa sol la ti do. In movable do, do is the home note of any key.',
      'Scale degrees number the same notes 1 to 8, so the 5th is sol in any key.',
      'Do, mi and sol are stable. Ti, fa, re and la are active, and lean to a neighbor.',
      'Ti pulls up to do; fa pulls down to mi.',
    ],
    words: [
      { term: 'solfege', means: 'syllables (do re mi fa sol la ti) used to name the notes of a scale' },
      { term: 'scale degree', means: 'the number of a note within its scale, counted from the tonic' },
      { term: 'movable do', means: 'a system where do is always the home note of the current key' },
      { term: 'tonic', means: 'the home note of the key: do, or scale degree 1' },
      { term: 'leading tone', means: 'the seventh note, a half step below the tonic, that pulls up to it' },
      { term: 'stable note', means: 'a note that feels at rest: do, mi or sol' },
    ],
    homework: {
      deed: 'Sing a major scale in solfege each day for three days',
      how: 'Pick a comfortable starting note from a piano app or a tuner. Sing do re mi fa sol la ti do up and down, slowly. Then sing the first line of a song you know, in solfege (Twinkle works: do do sol sol la la sol). Do it once a day for three days and write one sentence each day about what felt hard.',
      link: 'https://www.musictheory.net/exercises',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mus102-2',
    title: 'Intervals by ear',
    minutes: 13,
    goals: [
      'Hear the size of an interval and name it',
      'Use a well-known song to recall each interval',
      'Tell steps from leaps, and up from down',
    ],
    steps: [
      {
        say: 'You can name an interval on paper. Now name one you only hear. The trick is a memory hook: a song you already know that begins with it.',
        board: {
          title: 'Intervals by Ear',
          lines: [
            'Step or leap? Up or down?',
            'Small, medium, large',
            'Anchor each interval to a song you know',
            'Sing it, do not just guess',
          ],
        },
      },
      { say: 'First sort. Is the second note close to the first (a step) or far (a leap)? Then up or down? That already cuts the answers in half.' },
      {
        say: 'Now the hooks. Each of these songs opens with the interval named. Hear it in your head, then sing the two notes.',
        board: {
          title: 'Song anchors, going up',
          lines: [
            'm2: the Jaws theme',
            'M2: Happy Birthday ("py" up to "birth")',
            'm3: Greensleeves, Smoke on the Water',
            'M3: When the Saints Go Marching In',
            'P4: Here Comes the Bride',
          ],
        },
      },
      {
        say: 'The big ones. The fifth and the sixth are the wide, open sounds. Octaves sound like the same note, higher or lower.',
        board: {
          title: 'More song anchors',
          lines: [
            'P5 up: Twinkle Twinkle, the Star Wars theme',
            'M6 up: My Bonnie Lies over the Ocean',
            'P8 up: Somewhere Over the Rainbow',
            'Tritone: Maria (West Side Story), The Simpsons',
            'M2 down: Mary Had a Little Lamb (E D C)',
          ],
        },
      },
      { say: 'Anchors work best when they are yours. If a song from this list is not in your head, choose a different one that starts with the same interval.' },
      {
        check: {
          ask: 'A melody starts C then G, a leap upward that sounds wide, open and strong. Which interval?',
          replies: ['Major third', 'Perfect fifth', 'Minor second', 'Major sixth'],
          right: 1,
          why: 'C up to G is a perfect fifth, seven half steps: the opening of Twinkle, Twinkle. A third or second would be much closer together.',
        },
      },
      { say: 'Small versus large is the first filter. Seconds are steps, thirds the smallest leaps. Fourths and fifths are larger, with a hollow, stable ring.' },
      {
        say: 'Major and minor have a color too. Major intervals sound bright, minor ones darker. Compare m3 and M3: the same leap, bright against dark.',
        board: {
          title: 'Major versus minor intervals',
          lines: [
            'm3 (3 half steps): darker, sadder',
            'M3 (4 half steps): brighter, happier',
            'm6 (8) is darker than M6 (9)',
            'Perfect intervals (P4, P5, P8): neither bright nor dark',
          ],
        },
      },
      { say: 'Sing before you guess. Sing both notes and feel the distance in your throat. A guess made with your voice beats one made by listening alone.' },
      { say: 'Counting half steps on the piano checks an anchor; it is not how you hear it. Seven is a fifth, four a major third. Your ear does the hearing.' },
      { say: 'Trust the first impression. The longer you stare at an interval you cannot hear, the less sure you get. Hear it, sing it, name it, move on.' },
      { pause: 'Questions? Take a moment to hum the opening of your favorite song and ask what interval it starts with.' },
      {
        lab: {
          title: 'Guess the interval at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play two notes at a time, always starting from C. You will sort, then name.',
          steps: [
            {
              do: 'Listen to C and D played one after the other',
              see: 'The second note is right next door. A step. It sounds like "py" up to "birth" in Happy Birthday: a major second.',
            },
            {
              do: 'Listen to C then E',
              see: 'A small leap, bright and open, like the start of When the Saints Go Marching In. Four half steps: a major third.',
            },
            {
              do: 'Listen to C then F',
              see: 'A bigger leap that feels solid and square, like Here Comes the Bride. A perfect fourth, five half steps.',
            },
            {
              do: 'Name a mystery interval',
              ask: 'Ravi plays C, then the C an octave above. How does it sound, and what is it?',
              replies: ['The same note, higher: an octave', 'Dark and unsettled: a tritone', 'A small step: a minor second'],
              right: 0,
              why: 'The two notes blend until they sound like one note at two heights. That is the octave: Over the Rainbow, and 12 half steps.',
            },
          ],
          record: 'In your own words: which song anchors will you use for a third, a fourth and a fifth?',
          after: 'Everyone builds their own list of anchors. The one that comes to mind fastest is the one that works.',
        },
      },
      { say: 'Direction matters too. Going down has its own songs. Mary Had a Little Lamb starts E down to D, a major second descending.' },
      { say: 'Für Elise begins E, then D sharp: a descending half step, then back up. A tiny, tense, unmistakable motion.' },
      {
        check: {
          ask: 'A melody drops from E to D, a step down, like the first two notes of Mary Had a Little Lamb. What is it?',
          replies: ['Ascending minor third', 'Descending major second', 'Ascending major second', 'Descending perfect fifth'],
          right: 1,
          why: 'E to D is two half steps down: a descending major second. The notes get lower, and the size is a step.',
        },
      },
      {
        solve: {
          title: 'How many half steps?',
          prompt: 'Twinkle, Twinkle starts with a perfect fifth: C up to G. Count the half steps from C to G. How many?',
          answer: 7,
          unit: 'half steps',
          hints: [
            'C to C♯ is one, C♯ to D is two. Keep counting up to G.',
            'C, C♯, D, D♯, E, F, F♯, G: seven steps.',
          ],
          solution: 'C→C♯ 1, →D 2, →D♯ 3, →E 4, →F 5, →F♯ 6, →G 7. A perfect fifth is seven half steps.',
          after: 'Seven. When you hear that wide, hollow leap, it is a fifth.',
        },
      },
      {
        explain: {
          ask: 'Explain how you could tell a perfect fifth from a minor third when you hear them, using a song you know.',
          look: ['song', 'wide', 'small', 'leap', 'Twinkle', 'Greensleeves'],
          model: 'A fifth is a wide, open leap, like the first two notes of Twinkle, Twinkle. A minor third is a smaller, darker leap, like the start of Greensleeves.',
        },
      },
    ],
    recap: [
      'Sort first: step or leap, up or down. Then name the size.',
      'Anchor each interval to a song: P4 Here Comes the Bride, P5 Twinkle, M3 When the Saints, m3 Greensleeves.',
      'Major intervals sound brighter than minor ones; perfect intervals sound hollow and stable.',
      'Descending intervals have anchors too, such as Mary Had a Little Lamb for a major second down.',
    ],
    words: [
      { term: 'interval', means: 'the distance in pitch between two notes' },
      { term: 'step', means: 'a move to the next note of the scale: a second' },
      { term: 'leap', means: 'a move bigger than a step: a third or more' },
      { term: 'ascending', means: 'going up in pitch' },
      { term: 'descending', means: 'going down in pitch' },
      { term: 'anchor song', means: 'a familiar tune that begins with a given interval, used to remember it' },
    ],
    homework: {
      deed: 'Build your own list of anchor songs for 8 intervals',
      how: 'On paper, write down the interval name (m2 through the octave) and one song you know that begins with it, going up. Check each by playing the first two notes on a piano app and counting half steps. Replace any anchor that turns out wrong.',
      link: 'https://www.musictheory.net/exercises',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mus102-3',
    title: 'Rhythm dictation and sight-reading',
    minutes: 13,
    goals: [
      'Take down a short rhythm you hear, in syllables',
      'Count and clap a written rhythm without stopping',
      'Sight-read a short melody by preparing before you start',
    ],
    steps: [
      {
        say: 'Two skills today. Dictation: hearing a rhythm and writing it down. Sight-reading: seeing new music and performing it on the first try.',
        board: {
          title: 'Rhythm Dictation and Sight-Reading',
          lines: [
            'Find the beat first',
            'Rhythm syllables: ta, ti-ti, ta-a, ta-a-a',
            'Dictation: listen, mark the beats, then write',
            'Sight-reading: look ahead, never stop',
          ],
        },
      },
      { say: 'The beat comes first. Always. Before you write anything, tap a steady pulse until you are sure of it. Every rhythm is measured against it.' },
      {
        say: 'We name rhythms with syllables so we can say them. They are not pitch names. A quarter note is ta, two eighths are ti-ti, a half note is ta-a.',
        board: {
          title: 'Rhythm syllables',
          lines: [
            'Quarter note: ta (1 beat)',
            'Two eighths: ti-ti (1 beat)',
            'Half note: ta-a (2 beats)',
            'Dotted half: ta-a-a (3 beats)',
            'Quarter rest: a silent beat, say "rest"',
          ],
        },
      },
      { say: 'Say a pattern out loud while you clap it: ta ta ti-ti ta. Four beats, five notes. Your mouth and hands learn what the page means together.' },
      {
        check: {
          ask: 'You hear ta, ta, ti-ti, ta. How many beats is the pattern?',
          replies: ['Five', 'Three', 'Four', 'Six'],
          right: 2,
          why: 'Ta is 1 beat, ta is 1, ti-ti together make 1, and the last ta is 1. That is 4 beats, a full measure of 4/4. It has five notes, but notes are not beats.',
        },
      },
      {
        say: 'The method: hear it whole, hear it again while you tap the beat, then write measure by measure. Do not write on the first listen.',
        board: {
          title: 'Taking a rhythm dictation',
          lines: [
            '1. Listen once, only the whole shape',
            '2. Tap the beat, count it, find the meter',
            '3. Write in syllables, beat by beat',
            '4. Check: does each measure add up?',
          ],
        },
      },
      { say: 'Silence counts too. A rest is a beat you hear as quiet. In dictation, listen for the gap as carefully as the notes: it is part of the pattern.' },
      { say: 'Say it before you write it. If you can say ta, ti-ti, ta-a back correctly, you have heard it. Writing is only a matter of putting the symbols down.' },
      { say: 'In 3/4 the same syllables work, but a measure holds three beats. Ta, ta, ta fills it. So does ta-a, ta, and so does ta-a-a, one long note.' },
      { pause: 'Questions? Dictation feels odd at first. Everyone starts by getting the beat right and the details wrong.' },
      {
        lab: {
          title: 'Rhythm dictation at the drum',
          at: 2,
          intro: 'Come to the drum corner. Ravi will play short patterns. First find the beat, then name what you heard in syllables.',
          steps: [
            {
              do: 'Tap the beat as Ravi plays pattern one',
              see: 'A steady pulse under a pattern. Ravi plays boom, boom, boom-boom, boom: the notes, with two of them squeezed into a single beat.',
            },
            {
              do: 'Say pattern one in syllables',
              see: 'Ta, ta, ti-ti, ta: four beats, filling one measure of 4/4. The two quick drum hits are the ti-ti.',
            },
            {
              do: 'Listen to pattern two with a long note in it',
              see: 'Boom... boom-boom... boom. The first hit rings for two beats, the others take one each. Ta-a, ti-ti, ta.',
            },
            {
              do: 'Count the beats of pattern two',
              ask: 'Pattern two is ta-a, ti-ti, ta. How many beats long is it?',
              replies: ['Three', 'Four', 'Five'],
              right: 1,
              why: 'Ta-a is 2 beats, ti-ti is 1, and ta is 1. Two plus one plus one is four: a full measure of 4/4.',
            },
          ],
          record: 'In your own words: which part of the rhythm was hardest to hear, and how did you find it?',
          after: 'Dictation is detective work. Find the beat, then fit each sound into it.',
        },
      },
      { say: 'Now the other direction. Sight-reading is where you take written music and perform it cold. Preparation matters more than speed.' },
      {
        say: 'Before the first note, spend ten seconds scanning. A pilot checks the instruments before takeoff. You check these things.',
        board: {
          title: 'Before you sight-read',
          lines: [
            'Key signature: which sharps or flats?',
            'Time signature: how does it count?',
            'Tricky spots: leaps, accidentals, rests',
            'Pick a tempo you can keep to the end',
          ],
        },
      },
      { say: 'The cardinal rule: never stop. A wrong note is gone in a half second. Stopping to fix it turns one mistake into a ruined performance.' },
      { say: 'Look ahead. Your eyes should be a beat or two in front of your voice or hands, always. That is the hardest habit and the most important.' },
      {
        check: {
          ask: 'You hit a wrong note in the middle of a sight-reading piece. What should you do?',
          replies: ['Stop and start over', 'Go back to fix that note', 'Keep going in time', 'Slow way down for the rest'],
          right: 2,
          why: 'Keep going in time. The beat is more important than any single note. Fixing mistakes comes in practice, never in the first read.',
        },
      },
      {
        solve: {
          title: 'Count the notes',
          prompt: 'A 4/4 measure is spoken as "ti-ti ti-ti ta-a". How many separate notes would you write down in that measure?',
          answer: 5,
          unit: 'notes',
          hints: [
            'Each ti-ti is two eighth notes.',
            'Ti-ti, ti-ti is 4 eighths, and ta-a is one half note.',
          ],
          solution: 'Ti-ti = 2 eighth notes, ti-ti = 2 more, ta-a = 1 half note. Notes: 2 + 2 + 1 = 5. Beats: 1 + 1 + 2 = 4, a full measure of 4/4.',
          after: 'Five notes in four beats. Always check that the measure adds up.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the first three things you will check before sight-reading a piece.',
          example: 'The key signature, the time signature, and any tricky spots like leaps. Then I pick a tempo I can hold to the very end.',
        },
      },
    ],
    recap: [
      'Find the beat first. Then fit each sound into it, measure by measure.',
      'Rhythm syllables: ta is a quarter, ti-ti two eighths, ta-a a half note.',
      'Dictation: listen whole, tap the beat, write in syllables, check that each measure adds up.',
      'Sight-reading: scan key, meter and tricky spots, pick a safe tempo, look ahead, never stop.',
    ],
    words: [
      { term: 'dictation', means: 'writing down music you hear' },
      { term: 'sight-reading', means: 'performing written music you have not seen before' },
      { term: 'rhythm syllables', means: 'spoken names like ta and ti-ti that stand for note lengths' },
      { term: 'tempo', means: 'the speed of the beat' },
      { term: 'subdivision', means: 'splitting a beat into smaller equal parts' },
      { term: 'look ahead', means: 'keeping your eyes a beat or two before the notes you are playing' },
    ],
    homework: {
      deed: 'Clap and say 5 written rhythms, then dictate 3 to yourself',
      how: 'Find five rhythm exercises online or in a method book (search "rhythm reading exercises"). Clap each while saying ta and ti-ti, without stopping even if you slip. Then have a friend, or a recording, play three short patterns and write them in syllables. Check that every measure adds up.',
      link: 'https://www.musictheory.net/exercises',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mus102-4',
    title: 'Hearing chords and melodies',
    minutes: 13,
    goals: [
      'Hear whether a chord is major or minor',
      'Hear the I, IV and V chords and the pull of the V back to I',
      'Take down a short melody by ear, in solfege and in note names',
    ],
    steps: [
      {
        say: 'Last piece: whole chords and whole melodies. Hearing a chord means hearing its color. Hearing a melody means hearing each note inside the key.',
        board: {
          title: 'Hearing Chords and Melodies',
          lines: [
            'Chord color: major bright, minor dark',
            'I, IV and V: home, away, tension',
            'Melody: find do, get the rhythm, then the notes',
            'Check every guess by singing it back',
          ],
        },
      },
      { say: 'Start with color. A major chord sounds bright and settled. A minor chord sounds darker. Hear them side by side and the difference is clear.' },
      {
        say: 'Four chord colors. Major and minor are the common ones. Diminished is tight and tense. Augmented sounds like it is floating.',
        board: {
          title: 'Chord colors',
          lines: [
            'Major: bright, happy, settled',
            'Minor: dark, sad, serious',
            'Diminished: tense, wants to resolve',
            'Augmented: dreamy, unsettled, floating',
            'Dominant 7th (e.g. G7): bluesy, wants to go home',
          ],
        },
      },
      {
        check: {
          ask: 'You hear a chord that sounds dark and serious, not tense or floating. Which is most likely?',
          replies: ['Augmented', 'Major', 'Diminished', 'Minor'],
          right: 3,
          why: 'Dark and serious is minor. A diminished chord would sound much tighter and more unstable, and an augmented one floats.',
        },
      },
      {
        say: 'Three chords do most of the work. I, on do, is home. V, on sol, is tension. IV, on fa, is a step away. Many folk and pop songs are built on them.',
        board: {
          title: 'I, IV and V in C major',
          lines: [
            'I = C major (C E G): home',
            'IV = F major (F A C): away, open',
            'V = G major (G B D): tension, wants to resolve',
            'V to I: the strongest pull back home',
          ],
        },
      },
      { say: 'The ending of a hymn, "Amen", is IV to I. A bluesy song builds tension on V before landing on I. Listen to a song you love and feel where it rests.' },
      { say: 'Roman numerals name the chord by its scale degree. Capital for major, as in I, IV and V. Lowercase for minor, as in vi. It works in every key.' },
      { say: 'Say the chord roots in solfege too: I is do, IV is fa, V is sol. Singing the roots is a quick way to hear where a progression is going.' },
      { say: 'Practice with songs. Play a favorite and sing its bass notes. Many pop songs use just four chords, and your ear will start to name them.' },
      { say: 'Do not worry if you cannot name a chord yet. Say whether it sounds like home, away, or tension. That is already hearing harmony.' },
      { pause: 'Questions on chord colors or I, IV and V? These are the sounds under almost every song you know.' },
      {
        lab: {
          title: 'Chords by ear at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play chords without telling you what they are. Listen for color, then for how they move.',
          steps: [
            {
              do: 'Listen to a C major chord, then a C minor chord',
              see: 'The first sounds open and bright. The second, with one note lowered, is darker and sadder. Same root, one note different.',
            },
            {
              do: 'Listen to C, then F, then C again',
              see: 'C sounds like home. F moves away without tension, a gentle step out. Back to C, it settles. That is the Amen sound.',
            },
            {
              do: 'Listen to C, then G, then C',
              see: 'G has a tension in it, a pull. When C returns, there is a clear sense of arriving home. That is V to I.',
            },
            {
              do: 'Identify the chord that ends a progression',
              ask: 'Ravi plays C, F, G and stops on G. What does your ear want to hear next?',
              replies: ['C, the chord of home', 'F, to start again', 'A minor chord'],
              right: 0,
              why: 'G (V) is full of tension, and it resolves to C (I). Stopping on V feels unfinished, like a question without its answer.',
            },
          ],
          record: 'In your own words: how does the C chord feel when it follows G, compared with when it follows F?',
          after: 'You just heard harmony working. Home, away, tension, home.',
        },
      },
      {
        say: 'Now melodies. Do not try to catch everything at once. Find do first. Hum along until one note feels like home. Everything else is relative to it.',
        board: {
          title: 'Melody dictation, step by step',
          lines: [
            '1. Find do: which note feels like home?',
            '2. Rhythm first: tap and write the beats',
            '3. Notes next: steps, leaps, up, down',
            '4. Sing it back to check, then write letter names',
          ],
        },
      },
      { say: 'Listen for the shape. Does the melody climb, fall, or wander? Steps are easy to hear. A leap is a landmark: use your interval anchors.' },
      { say: 'Write in solfege first, then in letters. Solfege matches how your ear hears. Letters are only a translation once you know the key.' },
      {
        check: {
          ask: 'A melody in C major is dictated as do, mi, sol, mi, do. What are its note names?',
          replies: ['C E G E C', 'C D E D C', 'C F A F C', 'C E G B C'],
          right: 0,
          why: 'In C major, do is C, mi is E, sol is G. So do mi sol mi do is C E G E C. It outlines the C major chord, up and back down.',
        },
      },
      {
        solve: {
          title: 'Dictation in another key',
          prompt: 'A melody in F major is heard as sol, fa, mi, re, do. F major has one flat, B♭. Write the note names in order, like `C B♭ A G F`.',
          answer: 'C B♭ A G F',
          accept: ['C Bb A G F', 'CBbAGF', 'c bb a g f', 'C B-flat A G F', 'C Bflat A G F'],
          hints: [
            'F major: F (do), G (re), A (mi), B♭ (fa), C (sol).',
            'Sol is C, fa is B♭, mi is A, re is G, do is F.',
          ],
          solution: 'F major: do F, re G, mi A, fa B♭, sol C. Sol fa mi re do is C, B♭, A, G, F: the scale falling from the 5th note.',
          after: 'C, B♭, A, G, F. Do not forget the flat. That is why you know the key first.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would take down a short melody you hear, step by step.',
          look: ['do', 'home', 'rhythm', 'steps', 'sing', 'solfege'],
          model: 'First find do, the home note. Then write the rhythm, then the notes by steps and leaps, singing it back to check. I write solfege first and convert to letters once I know the key.',
        },
      },
    ],
    recap: [
      'Chord colors: major bright, minor dark, diminished tense, augmented floating.',
      'I is home, V is tension, IV is a step away. V pulls back to I, and IV to I is the Amen sound.',
      'Dictate a melody by finding do, then rhythm, then the notes. Sing back every guess.',
      'Write in solfege first, then convert to letters once the key is known.',
    ],
    words: [
      { term: 'chord quality', means: 'the color of a chord: major, minor, diminished or augmented' },
      { term: 'tonic chord', means: 'the chord built on do, the chord of home (I)' },
      { term: 'dominant chord', means: 'the chord built on sol (V), which creates tension and resolves to I' },
      { term: 'subdominant chord', means: 'the chord built on fa (IV), a step away from home' },
      { term: 'resolution', means: 'the move from tension to rest, such as V to I' },
      { term: 'contour', means: 'the up-and-down shape of a melody' },
    ],
    homework: {
      deed: 'Pick out a simple melody by ear and write it in solfege and letters',
      how: 'Choose a short tune you know well, like Happy Birthday or Twinkle, Twinkle. Without looking it up, find do, then find each note on a piano app, one at a time. Write the rhythm, the solfege, then the letter names. Check your answer against a sheet.',
      link: 'https://www.musictheory.net/exercises',
    },
  },
];

export const EXAM = [
  {
    ask: 'In movable-do solfege, a melody in G major starts on sol. Which letter name is that?',
    replies: ['G', 'C', 'D', 'E'],
    right: 2,
    why: 'G major: G (do), A (re), B (mi), C (fa), D (sol). Sol is the fifth note, D.',
  },
  {
    ask: 'Which scale degree is the leading tone, the note that pulls up to the tonic?',
    replies: ['The 2nd', 'The 7th', 'The 5th', 'The 4th'],
    right: 1,
    why: 'The seventh note, ti, sits a half step below do and pulls strongly up to it. Fa leans down, and sol is stable.',
  },
  {
    ask: 'You sing do re mi fa sol la ti and stop. What does your ear want to hear next?',
    replies: ['Do, one octave higher', 'Sol again', 'Fa, to go back down', 'Re, to start over'],
    right: 0,
    why: 'Ti pulls up to do. A scale left hanging on ti sounds unfinished until the top do arrives.',
  },
  {
    ask: 'Two notes have the same letter name, and the higher one vibrates twice as fast as the lower. Which interval is this?',
    replies: ['Perfect fifth', 'Minor sixth', 'Octave', 'Tritone'],
    right: 2,
    why: 'Two notes of the same name with double or half the frequency blend as one: the octave, 12 half steps.',
  },
  {
    ask: 'A melody leaps up like "Here Comes the Bride" does at its opening. Which interval is that leap?',
    replies: ['Perfect fourth', 'Major second', 'Minor third', 'Perfect fifth'],
    right: 0,
    why: 'The opening of the Wedding March climbs a perfect fourth, five half steps. A fifth would be like Twinkle, Twinkle, and a third would be smaller.',
  },
  {
    ask: 'A melody is dictated as: a note is repeated, then steps up by two half steps (G G A). What is the second interval?',
    replies: ['Minor third', 'Major second', 'Perfect fourth', 'Minor second'],
    right: 1,
    why: 'G up to A is two half steps: a major second, like the start of Happy Birthday after the repeated note.',
  },
  {
    ask: 'Spoken, a 4/4 measure is "ta, ti-ti, ta, ta". How many beats does it hold?',
    replies: ['Three', 'Five', 'Six', 'Four'],
    right: 3,
    why: 'Ta is 1, ti-ti makes 1, ta is 1, ta is 1: four beats, a full measure. It has five notes, but notes are not beats.',
  },
  {
    ask: 'While sight-reading you fumble a note in measure three. What is the best move?',
    replies: ['Stop and try the measure again', 'Keep going and stay in time', 'Go back to the start of the piece', 'Play louder to cover it'],
    right: 1,
    why: 'Stay in time and keep going. A single wrong note passes in a moment; stopping breaks the beat and the performance.',
  },
  {
    ask: 'You hear a chord that sounds dark and sad, with a settled feel but a clearly different color from major. Which is it?',
    replies: ['Major triad', 'Augmented triad', 'Minor triad', 'Dominant seventh'],
    right: 2,
    why: 'A dark, settled color is a minor triad. An augmented chord floats, and a dominant seventh wants to move on.',
  },
  {
    ask: 'In C major, the progression C, G, C pulls strongly back home. Which chord carries the tension?',
    replies: ['The G chord (V)', 'The first C chord (I)', 'The last C chord (I)', 'None; all three feel the same'],
    right: 0,
    why: 'G (V) carries the tension, and it resolves to C (I). The C chords feel like rest, and the G is where the pull comes from.',
  },
];
