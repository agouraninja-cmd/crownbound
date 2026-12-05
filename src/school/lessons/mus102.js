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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mus102-5',
    title: 'Solfege drills: patterns, leaps and staying in tune',
    minutes: 12,
    goals: [
      'Sing solfege patterns from any starting note without guessing',
      'Catch the three common mistakes: drifting, skipping do and sliding to a note',
      'Check your own pitch against a piano or a tuner',
    ],
    steps: [
      {
        say: 'Unit one gave you the names. Now we build speed and accuracy. Ten minutes of careful drills beats an hour of mumbling.',
        board: {
          title: 'Solfege Drills',
          lines: [
            'Find do first, every time',
            'Drill in patterns, not at random',
            'Hear the note in your head, then sing it once',
            'Check against a piano or a tuner',
          ],
        },
      },
      { say: 'I will show one worked case, then you do one, then you do another on your own. Slow is fine. Wrong and fast just teaches your voice the wrong thing.' },
      {
        say: 'Worked case. A song starts on mi, and the key is B♭ major. First write the scale, because the scale is your map.',
        board: {
          title: 'Worked case: start on mi in B♭',
          lines: [
            'B♭ major: B♭ C D E♭ F G A',
            'do re mi fa sol la ti = those seven notes',
            'Mi is the third note: D',
            'Sing do (B♭), then mi (D), then compare',
          ],
        },
      },
      { say: 'Notice the order. Key first, scale second, starting note third. Singers who skip the first two steps are the ones who start a tune in the wrong place.' },
      {
        say: 'Leaps are the hard part, so drill them in a ladder. Start with the stable notes, since your ear trusts them, and add neighbors one at a time.',
        board: {
          title: 'A drill ladder',
          lines: [
            '1. do mi sol mi do',
            '2. do sol do (a fifth up, a fifth down)',
            '3. do re mi re do',
            '4. mi fa sol fa mi',
            '5. sol la ti do ti la sol',
          ],
        },
      },
      {
        check: {
          ask: 'You must sing "do sol" starting from F. Which letter name is sol in F major?',
          replies: ['G', 'C', 'B♭', 'A'],
          right: 1,
          why: 'F major runs F G A B♭ C. Sol is the fifth note, so it is C. G is only the second note.',
        },
      },
      { say: 'Now the mistakes. Mistake one is drifting flat. Tired or unsure voices sink a little at a time, so you finish a tune lower than you began.' },
      {
        say: 'The fix for drifting is a reference. Sing do again at the end of the drill and compare it with the do you began on. Did you come home?',
      },
      { say: 'Mistake two is skipping do. Without the home note you have no map. Sing do mi sol mi do first, then your first note.' },
      { say: 'Mistake three is sliding. You aim at a leap, land low, and scoop up to fix it. Your ear heard the note too late.' },
      {
        say: 'Musicians call hearing the note in your head before you sing it audiation. Think the pitch, then sing it once, straight.',
        board: {
          title: 'Fixing the three mistakes',
          lines: [
            'Drifting flat: sing do again at the end and compare',
            'Skipping do: sing the tonic triad first',
            'Sliding: hear the note in your head, sing it once',
          ],
        },
      },
      {
        check: {
          ask: 'You sing a leap from do up to sol, land a bit low and slide up to fix it. What practice helps most?',
          replies: ['Sing louder so it is easier to hear', 'Hear sol in your head first, then sing it once', 'Avoid leaps and sing only steps', 'Sing faster so the slide is shorter'],
          right: 1,
          why: 'Audiation fixes it: your voice follows what your mind hears. If the pitch is not in your head first, your voice has to search for it.',
        },
      },
      {
        say: 'Checking your own work is part of practice. A tuner app shows your note and how many cents sharp or flat it is. A hundred cents make one half step.',
      },
      { say: 'Singers are never perfect to the cent. A few cents either way is normal. A note that shows nearly a half step off means you landed on the wrong note.' },
      { pause: 'Any questions? If you can, hum do right now, then mi, and ask yourself whether you heard the mi before you made it.' },
      {
        lab: {
          title: 'Match the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play one note at a time. Your job is to hear it first, sing it once, and check yourself against the key.',
          steps: [
            {
              do: 'Ravi plays C. Hum it back',
              see: 'You hum C. When you land exactly on it, your voice and the piano seem to melt into one sound. A little off and you hear two notes.',
            },
            {
              do: 'Ravi plays C, then E. Sing do, then mi',
              see: 'Do is the home sound. Mi is a bright leap above it. Held against the piano, the match is easy to hear.',
            },
            {
              do: 'Sing the same do-mi leap again from G',
              see: 'You move the whole pattern up. G is do, B is mi. The shape of the leap is the same in every key: movable do at work.',
            },
            {
              do: 'Judge your own note',
              ask: 'You sing sol but Ravi’s key sounds higher than your note. What do you do?',
              replies: ['Sing the same note louder', 'Think the note higher, then sing it again', 'Give up on the leap'],
              right: 1,
              why: 'Your note is flat. Think the higher pitch first, sing it once, and compare again. Louder does not change the pitch.',
            },
          ],
          record: 'In your own words: which of the three mistakes are you most likely to make, and what is your fix?',
          after: 'Matching a piano is the plainest way to check your ear. Every choir singer does it.',
        },
      },
      {
        solve: {
          title: 'Find the letter in a new key',
          prompt: 'In B♭ major, which letter name is la? B♭ major is B♭ C D E♭ F G A. Type the letter.',
          answer: 'G',
          hints: [
            'Count along the scale: do is B♭, re is C, mi is D.',
            'Fa is E♭, sol is F, la is the next note.',
          ],
          solution: 'B♭ major: do B♭, re C, mi D, fa E♭, sol F, la G, ti A. La is the sixth note: G.',
          after: 'G. Do that for any key and you can sing a tune you only see written in letters.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-minute daily drill: which patterns, and how you will check your pitch.',
          example: 'Sing do mi sol mi do, then the ladder up to sol la ti do. End on do and compare it with my first note. Check with a tuner app.',
        },
      },
    ],
    recap: [
      'Key first, scale second, starting note third. Never start a pattern without do.',
      'Drill leaps in a ladder, starting with the stable notes do, mi and sol.',
      'The three common mistakes are drifting flat, skipping do and sliding to a note. Each has a simple fix.',
      'Hear the note in your head before you sing it, and check yourself against a piano or a tuner.',
    ],
    words: [
      { term: 'drill', means: 'a short, focused practice pattern repeated until it is secure' },
      { term: 'audiation', means: 'hearing a note in your head before you sing or play it' },
      { term: 'tonic triad', means: 'the three stable notes do, mi and sol sung or played together' },
      { term: 'cent', means: 'one hundredth of a half step, used to measure how sharp or flat a note is' },
      { term: 'flat', means: 'slightly lower than the pitch you meant' },
      { term: 'tuner', means: 'an app or device that shows the note you sing or play and how far off it is' },
    ],
    homework: {
      deed: 'Do a 5-minute solfege drill in two keys and log your pitch',
      how: '1. Open a free tuner app and a piano app. 2. Play a starting note for a key, then sing do mi sol mi do and the ladder in this lesson. 3. Check the first and the last do with the tuner and write both note names. 4. Repeat in a second key. 5. Write three lines: what drifted, what was easy, what to repeat tomorrow. Keep the page.',
      link: 'https://www.teoria.com/en/exercises/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mus102-6',
    title: 'Interval drills and the pairs that fool you',
    minutes: 13,
    goals: [
      'Separate the interval pairs that sound alike',
      'Hear harmonic intervals played together as well as melodic ones',
      'Keep a confusion table that shows what to practice next',
    ],
    steps: [
      {
        say: 'You have your anchor songs. Practice is where the hard pairs show up. Some intervals really do sound alike, and every student mixes them up.',
        board: {
          title: 'Interval Drills',
          lines: [
            'Sort: step or leap, up or down',
            'Then size, then color',
            'Watch the pairs that fool you',
            'Track your mistakes in a confusion table',
          ],
        },
      },
      { say: 'Here is a worked case. You hear two notes, the second a leap above the first, bright, close and open. Is it a minor third or a major third?' },
      {
        say: 'Use color. Minor thirds sound darker, major thirds brighter. Then sing your anchors: Greensleeves for minor, When the Saints for major.',
        board: {
          title: 'Pair one: minor third or major third',
          lines: [
            'm3 = 3 half steps, darker: Greensleeves',
            'M3 = 4 half steps, brighter: When the Saints',
            'Sing both anchors, then compare to what you heard',
            'Decide, then check on a piano',
          ],
        },
      },
      {
        say: 'Pair two is the fourth and the fifth. Both sound hollow. The fifth is wider and stronger. Here Comes the Bride is a fourth, Twinkle is a fifth.',
        board: {
          title: 'Pair two: fourth or fifth',
          lines: [
            'P4 = 5 half steps: Here Comes the Bride',
            'P5 = 7 half steps: Twinkle, Twinkle',
            'Fifth sounds wider and more open',
            'P4 up and P5 down land on the same note name',
          ],
        },
      },
      {
        check: {
          ask: 'A leap sounds hollow and strong, as wide as the first two notes of Twinkle, Twinkle. Which interval?',
          replies: ['Perfect fourth', 'Perfect fifth', 'Major third', 'Major second'],
          right: 1,
          why: 'Twinkle’s first leap is a perfect fifth, seven half steps. A fourth is also hollow but smaller, like Here Comes the Bride.',
        },
      },
      { say: 'Pair three is the major sixth and the minor sixth. Like thirds, one is brighter. Major sixth is nine half steps, minor sixth is eight.' },
      { say: 'Pair four is the tritone against the perfect fifth and fourth. The tritone is six half steps, tense and unsettled. It is not hollow and calm.' },
      { say: 'Between a fourth and a fifth sits the tritone, five, six and seven half steps. Hear all three in a row and the middle one is the one that wobbles.' },
      {
        say: 'Every real interval can also be played together, a harmonic interval. The ear hears these differently, and you will meet them in chords.',
        board: {
          title: 'Played together (harmonic)',
          lines: [
            'Seconds: crunchy and rubbing',
            'Thirds and sixths: sweet and blended',
            'Fourths and fifths: hollow and open',
            'Octave: so blended it sounds like one note',
          ],
        },
      },
      { say: 'Descending intervals need their own practice. Mary Had a Little Lamb starts with a major second down. Für Elise starts with a half step down.' },
      {
        say: 'For other descending leaps, you can hear your upward anchor played backward in your head. The distance is the same, only the direction changes.',
      },
      {
        say: 'Now the confusion table. After each drill, write what you called each interval and what it really was. Patterns appear within a week.',
        board: {
          title: 'A confusion table',
          lines: [
            'Heard   | I said | Really was',
            'C to E  |  m3    |  M3',
            'C to F  |  P5    |  P4',
            'Same mistake twice: practice that pair first',
          ],
        },
      },
      {
        check: {
          ask: 'Your table shows you often call a minor third a major third. What should you practice?',
          replies: ['Only the intervals you already know', 'Only large leaps', 'Hearing m3 and M3 side by side, with anchors', 'Counting half steps while listening'],
          right: 2,
          why: 'Practice the pair you mix up, back and forth with its anchors. Counting half steps checks your answer afterward, but it does not train the hearing.',
        },
      },
      { say: 'A good drill session is short. Do ten questions, check each one, write down the misses, and stop. Ten careful answers beat fifty fast guesses.' },
      { pause: 'Questions? Hum the Twinkle leap and the Here Comes the Bride leap one after the other. Feel the wider one.' },
      {
        lab: {
          title: 'Intervals played together',
          at: 1,
          intro: 'Come to the piano. Ravi will play two notes at the same moment this time. Listen for crunchy, sweet or hollow.',
          steps: [
            {
              do: 'Listen to C and D together',
              see: 'A rubbing, crunchy sound, as if the two notes are pushing against each other. That is a second.',
            },
            {
              do: 'Listen to C and E together',
              see: 'Sweet and blended, the sound inside a major chord. A major third played together.',
            },
            {
              do: 'Listen to C and G together',
              see: 'Hollow, open and steady. Nothing rubs. A perfect fifth, the strong sound at the center of a chord.',
            },
            {
              do: 'Name the mystery pair',
              ask: 'Ravi plays two notes together. They blend so completely they sound like one note at two heights. What is it?',
              replies: ['A second', 'A tritone', 'An octave'],
              right: 2,
              why: 'Only an octave blends that fully. The two notes share so much that the ear fuses them. Seconds rub and tritones are tense.',
            },
          ],
          record: 'In your own words: which pair do you mix up most, and what anchor will you use to separate it?',
          after: 'Hearing intervals together is the first step toward hearing chords. We use it in the next unit.',
        },
      },
      {
        solve: {
          title: 'Turn the interval upside down',
          prompt: 'C up to G is a perfect fifth. Now go from G up to the next C. What interval is that? Type its name, such as perfect fifth.',
          answer: 'perfect fourth',
          accept: ['P4', 'fourth', 'a perfect fourth', '4th'],
          hints: [
            'Count half steps from G up to C: G to G♯ is one.',
            'G, G♯, A, A♯, B, C is five steps, and five half steps is a fourth.',
          ],
          solution: 'G up to C is five half steps: a perfect fourth. A fifth and a fourth always add up to an octave: 7 + 5 = 12 half steps.',
          after: 'A perfect fourth. A fifth plus a fourth fill an octave, a handy way to check.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would tell a perfect fourth from a perfect fifth by ear, and how you would check your answer.',
          look: ['wider', 'anchor', 'sing', 'half steps', 'Twinkle', 'Bride'],
          model: 'A fifth is wider than a fourth. I sing the anchors, Twinkle for a fifth and Here Comes the Bride for a fourth, and decide which my interval matches. Then I check on a piano by counting half steps: seven for a fifth, five for a fourth.',
        },
      },
    ],
    recap: [
      'Practice the pairs that fool you: m3 and M3, P4 and P5, m6 and M6, tritone and fifth.',
      'Sing both anchors, decide, then check on a piano. Counting half steps checks an answer; it does not train hearing.',
      'Harmonic intervals played together sound crunchy (seconds), sweet (thirds, sixths), hollow (fourths, fifths) or fused (octave).',
      'Keep a confusion table, and practice the pair you mix up most.',
    ],
    words: [
      { term: 'harmonic interval', means: 'two notes sounded at the same time' },
      { term: 'melodic interval', means: 'two notes sounded one after the other' },
      { term: 'tritone', means: 'an interval of six half steps, tense and unsettled' },
      { term: 'confusion table', means: 'a list of what you called each interval against what it really was' },
      { term: 'inversion', means: 'turning an interval upside down: a fifth becomes a fourth' },
    ],
    homework: {
      deed: 'Drill 20 random intervals and fill in a confusion table',
      how: '1. Open a free interval-training page. 2. Do 20 questions, writing down each interval you heard and what you answered. 3. Make a three-column table: Heard, I said, Really was. 4. Circle the pair you mixed up most. 5. Pick the two anchor songs for that pair and sing them back to back. Keep the table.',
      link: 'https://www.teoria.com/en/exercises/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mus102-7',
    title: 'Longer rhythms: counting, ties and syncopation',
    minutes: 13,
    goals: [
      'Write a two-measure rhythm on a counting grid',
      'Hear a tie and a syncopation as they really sound',
      'Check that every measure adds up before you hand it in',
    ],
    steps: [
      {
        say: 'In unit one your rhythms fit in one measure. Real music runs two, four and eight measures, with surprises. Today we practice harder patterns.',
        board: {
          title: 'Longer Rhythms',
          lines: [
            'Counting grid: 1 & 2 & 3 & 4 &',
            'A tie joins two notes into one sound',
            'Syncopation: a stress between the beats',
            'Add up every measure',
          ],
        },
      },
      { say: 'A counting grid makes eighth notes easy. Say "1 and 2 and 3 and 4 and". Each number is a beat and each "and" is the half beat between.' },
      {
        say: 'Worked case. You hear ta, ta, ti-ti, ta. Put it on the grid, one mark where each note starts.',
        board: {
          title: 'Worked case on the grid',
          lines: [
            'Count:  1   2   3  &   4  &',
            'Notes:  ta  ta  ti ti  ta',
            'Four beats, five notes',
            'Two eighths share beat 3',
          ],
        },
      },
      { say: 'A tie joins two notes of the same pitch into one longer sound. You hear the first and hold through the second without striking again.' },
      { say: 'A tie can cross the barline between measures. Add the tied beats to the measure where each note begins, and the count still comes out right.' },
      {
        say: 'Syncopation is the hard one. A note begins between beats and is held across the next. The classic is ti-ta-ti: eighth, quarter, eighth.',
        board: {
          title: 'Syncopation: ti ta ti',
          lines: [
            'Count:  1  &   2  &',
            'Notes:  ti ta--- ti',
            'The long note starts on the "and"',
            'It feels pushed ahead of the beat',
          ],
        },
      },
      {
        check: {
          ask: 'The pattern ti, ta, ti is an eighth, a quarter and an eighth. How many beats does it fill?',
          replies: ['One', 'Two', 'Three', 'Four'],
          right: 1,
          why: 'An eighth is half a beat, the quarter is one beat and the last eighth is half a beat. Half plus one plus half is two beats.',
        },
      },
      {
        check: {
          ask: 'A 4/4 measure holds ta, ti-ti, ta-a. How many notes are there, and how many beats?',
          replies: ['Four notes, four beats', 'Four notes, five beats', 'Three notes, four beats', 'Five notes, four beats'],
          right: 0,
          why: 'Ta is one note, ti-ti is two notes and ta-a is one: four notes. The beats are 1 + 1 + 2 = 4. Notes and beats are different counts.',
        },
      },
      { say: 'Mistake one: counting notes instead of beats. A measure of four beats can hold three notes or eight. Always add up beats.' },
      { say: 'Mistake two: rushing. Beginners speed up on the easy parts. Keep your foot tapping a steady beat through the entire pattern.' },
      { say: 'Mistake three: writing what you expect instead of what you hear. Syncopation sounds wrong at first because it is off the beat. Trust the tap.' },
      {
        say: 'Here is the method for a longer dictation. Work one measure at a time and check it before you move on.',
        board: {
          title: 'Dictating two measures',
          lines: [
            '1. Hear all of it once, tapping the beat',
            '2. Replay and write the first measure only',
            '3. Add it up: four beats, or three in 3/4',
            '4. Repeat for the second measure',
            '5. Say the whole thing back and compare',
          ],
        },
      },
      { say: 'Practice with a metronome at a slow tempo, around sixty beats a minute. If you can clap ti ta ti there without rushing, you can do it anywhere.' },
      { say: 'Say the pattern aloud while you tap. Your mouth, hands and ears should agree. If one of them disagrees, slow down and find which.' },
      { pause: 'Questions? Tap a steady beat with your foot right now and clap ti ta ti against it.' },
      {
        lab: {
          title: 'Syncopation at the drum',
          at: 2,
          intro: 'Come to the drum corner. Ravi will play the pattern. Keep your foot on the beat, and find where the long note starts.',
          steps: [
            {
              do: 'Tap the beat while Ravi plays a plain pattern',
              see: 'Boom on every beat. Your foot and the drum agree. This is the pulse everything else lines up against.',
            },
            {
              do: 'Listen to ti, ta, ti, ta, ta',
              see: 'The first note is short, the second lands between the beats and rings across beat two, and then two steady beats. The middle one feels pushed.',
            },
            {
              do: 'Put the pattern on the grid',
              see: 'Count 1 and 2 and 3 4. Notes start on 1, on the first "and" and on the second "and". The long note starts on the first "and" and rings over beat 2.',
            },
            {
              do: 'Check the measure',
              ask: 'The pattern ti ta ti ta ta fills how many beats?',
              replies: ['Three', 'Four', 'Five'],
              right: 1,
              why: 'Ti ta ti is two beats, and the two ta add two more: a full measure of 4/4.',
            },
          ],
          record: 'In your own words: how can you tell a syncopated note from one that is on the beat?',
          after: 'Syncopation hides between the beats. Keep the pulse in your foot and it stays easy to hear.',
        },
      },
      {
        solve: {
          title: 'Beats left in the measure',
          prompt: 'A 3/4 measure begins with ti, ta, ti (an eighth, a quarter and an eighth). How many beats are left to fill?',
          answer: 1,
          unit: 'beat',
          hints: [
            'The first three notes are half a beat, a beat and half a beat.',
            'That is two beats. A 3/4 measure holds three.',
          ],
          solution: 'Ti ta ti = 0.5 + 1 + 0.5 = 2 beats. A 3/4 measure holds 3, so one beat is left: one ta, or a rest.',
          after: 'One beat left. Checking the total is how you catch an error before anyone sees it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do you check at the end of a rhythm dictation, and why?',
          example: 'I add up the beats in every measure. If a measure comes up short or long, I heard a note wrong, and I go back and listen again.',
        },
      },
    ],
    recap: [
      'A counting grid, 1 & 2 & 3 & 4 &, gives every eighth note its place.',
      'A tie joins two notes into one sound. A syncopation starts a note on the "and" and holds it over the beat.',
      'The mistakes are counting notes instead of beats, rushing and writing what you expect.',
      'Dictate one measure at a time, add up each one, and say the whole pattern back.',
    ],
    words: [
      { term: 'counting grid', means: 'a line of 1 & 2 & 3 & 4 & that lines every note up with the beat' },
      { term: 'tie', means: 'a curve joining two notes of the same pitch into one longer sound' },
      { term: 'syncopation', means: 'a stress that falls between the beats instead of on them' },
      { term: 'pulse', means: 'the steady beat felt underneath the music' },
      { term: 'off-beat', means: 'the half beat between two beats, the "and"' },
    ],
    homework: {
      deed: 'Write two-measure rhythm dictations from three songs you know',
      how: '1. Pick three songs you know well. 2. For each, tap the beat and listen to two measures. 3. Write the rhythm in ta and ti-ti on a counting grid. 4. Add up the beats in each measure. 5. Say it back against the original. Mark any measure that did not add up and listen again. Keep the pages.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mus102-8',
    title: 'Melodies and chord progressions in dictation',
    minutes: 14,
    goals: [
      'Take down a longer melody in solfege and letters',
      'Hear the bass line and name a four-chord progression',
      'Check a dictation by singing it back and playing it',
    ],
    steps: [
      {
        say: 'This is the practice that turns hearing into skill: a full melody, then the chords under it. Slow method, steady checks.',
        board: {
          title: 'Dictation, Harder',
          lines: [
            'Melody: do, rhythm, steps and leaps, check',
            'Chords: hear the bass line first',
            'Common four: I vi IV V',
            'Sing it, play it, compare',
          ],
        },
      },
      { say: 'Worked melody case. In C major you hear mi, sol, la, sol, mi, re, do. First sing do and hold the key in your head. Then sing along with each note.' },
      {
        say: 'Write solfege first, then translate. Solfege is how your ear hears. Letters are a translation once the key is known.',
        board: {
          title: 'Worked melody in C major',
          lines: [
            'Solfege: mi  sol la  sol mi  re  do',
            'Letters: E   G   A   G   E   D   C',
            'Mostly steps, with one leap up to sol',
            'Ends on do: it feels finished',
          ],
        },
      },
      { say: 'Always write the rhythm too. A melody is notes and lengths together. Do the rhythm pass first, with your foot on the beat, and the notes then fit.' },
      { say: 'Notice the ending. A tune that lands on do sounds finished. One that stops on re or ti sounds like a question. That helps you find the last note.' },
      {
        check: {
          ask: 'A melody in G major is heard as sol, la, ti, do, ti. What are the letters?',
          replies: ['D E F♯ G F♯', 'G A B C B', 'D E F G F', 'G A B C D'],
          right: 0,
          why: 'G major runs G A B C D E F♯. Sol is D, la is E, ti is F♯ and do is G. So the tune is D E F♯ G F♯.',
        },
      },
      { say: 'Now chords. Under a melody, listen to the bass, the lowest sound. The bass usually plays the root of each chord, and you can sing it in solfege.' },
      {
        say: 'One progression you will hear constantly is I, vi, IV, V. In C that is C, A minor, F, G. Pop songs from the 1950s to today use it.',
        board: {
          title: 'The I vi IV V progression',
          lines: [
            'In C: C   Am   F   G',
            'Bass in solfege: do  la  fa  sol',
            'vi is minor: lowercase numeral',
            'V pulls the loop back to I',
          ],
        },
      },
      {
        say: 'The vi chord is the minor chord built on la. It sounds like a sad cousin of home, close to I but darker.',
        board: {
          title: 'Chord roots from the bass',
          lines: [
            'Hear the lowest note: that is the root',
            'Sing it in solfege: do, la, fa or sol',
            'Match to a numeral: I, vi, IV or V',
            'Then say whether the chord is major or minor',
          ],
        },
      },
      {
        say: 'To name a progression, sing the bass notes in solfege. Then replace each with its chord: do with I, la with vi, fa with IV, sol with V.',
      },
      { say: 'Mistake: naming chords from the melody. The melody may be on any note of the chord. The bass tells you the root.' },
      { say: 'Mistake: forgetting the last chord. Many songs end by landing on I. If the progression feels unfinished, listen for one more chord.' },
      {
        check: {
          ask: 'You sing the bass of a loop as do, la, fa, sol. Which progression is it?',
          replies: ['I, IV, V, I', 'I, vi, IV, V', 'vi, IV, I, V', 'I, V, vi, IV'],
          right: 1,
          why: 'Do is I, la is vi, fa is IV and sol is V. The loop is I, vi, IV, V. The order of the bass notes tells you the order of the chords.',
        },
      },
      { say: 'Once you have the numerals, play the chords while you sing the melody. If the two clash, one guess is wrong, and your ear will tell you which.' },
      { pause: 'Questions? Sing do, la, fa, sol now and notice how the move from la to fa feels, and how sol leads you home.' },
      {
        lab: {
          title: 'Bass line and chords at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play a four-chord loop. First you will pick out the bass, and then name the chords.',
          steps: [
            {
              do: 'Listen to the whole loop once',
              see: 'Four chords that cycle and return to the start. The feel is warm and familiar, a loop you have heard in a hundred songs.',
            },
            {
              do: 'Listen to the bass notes alone',
              see: 'Ravi plays only the lowest notes: C, A, F, G. Sing them back as do, la, fa, sol. Each one tells you a chord’s root.',
            },
            {
              do: 'Listen to the second chord closely',
              see: 'The second chord is darker than the first. That darker color is the minor chord on la, vi.',
            },
            {
              do: 'Name the progression',
              ask: 'The bass goes C, A, F, G. Which Roman numerals are those in C major?',
              replies: ['I, IV, V, vi', 'I, vi, IV, V', 'I, ii, V, I'],
              right: 1,
              why: 'C is I, A (minor) is vi, F is IV and G is V. The progression is I, vi, IV, V.',
            },
          ],
          record: 'In your own words: how do you find the bass line, and why does it help to sing it?',
          after: 'The bass is the foundation. Name the bass and you have named the chords.',
        },
      },
      {
        solve: {
          title: 'The same progression in G',
          prompt: 'Write I, vi, IV, V in G major as chord names. G major is G A B C D E F♯. Minor chords add m, like Am. Type them in order.',
          answer: 'G Em C D',
          accept: ['G, Em, C, D', 'GEmCD', 'G Emin C D'],
          hints: [
            'I is G, the chord on do. IV is the chord on the fourth note, V on the fifth.',
            'vi is on the sixth note, E, and it is minor: Em.',
          ],
          solution: 'I = G (do), vi = E minor (la), IV = C (fa), V = D (sol). The loop is G, Em, C, D.',
          after: 'G, Em, C, D. The same loop works in every key. That is the point of numerals.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would work out the chords of a song you hear, starting with the bass.',
          look: ['bass', 'root', 'solfege', 'numeral', 'sing', 'check'],
          model: 'I listen for the bass, the lowest notes, because they usually play the roots. I sing them in solfege, convert each to a Roman numeral, and name the chords in the key. Then I play them on a piano and check against the song.',
        },
      },
    ],
    recap: [
      'Dictate a melody in solfege first, then letters. A tune that lands on do sounds finished.',
      'For chords, hear the bass line first. Sing it in solfege and name the numerals.',
      'I, vi, IV, V is one of the most common loops: C, Am, F, G in C major.',
      'Always check by singing it back and playing it. The ear is trained by correction.',
    ],
    words: [
      { term: 'bass line', means: 'the lowest notes in the music, usually the roots of the chords' },
      { term: 'root', means: 'the note a chord is built on and named for' },
      { term: 'Roman numeral', means: 'a symbol like I, IV or vi that names a chord by its scale degree' },
      { term: 'progression', means: 'a series of chords played one after another' },
      { term: 'loop', means: 'a progression that repeats over and over' },
      { term: 'resolve', means: 'to move from tension to rest' },
    ],
    homework: {
      deed: 'Find the bass notes and chords of one song and write them down',
      how: '1. Pick a song with simple chords and play it on a speaker or headphones. 2. Listen only to the bass and sing the lowest notes in solfege. 3. Write the key if you can find it, then the solfege and the Roman numerals. 4. Play the chords on a piano or guitar app. 5. If it does not sound right, change a chord and try again. Keep your page and note what you got right.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mus102-9',
    title: 'On the job: learning a song by ear for a gig',
    minutes: 14,
    goals: [
      'Map a song’s form, key, tempo and chords from a recording',
      'Write a one-page chart in Nashville numbers',
      'Send the chart to the band with the facts they need',
    ],
    steps: [
      {
        say: 'Working musicians learn new songs fast. Here is the case: my Friday band adds a song, the leader sends a recording, and rehearsal is in three days.',
        board: {
          title: 'Learn a Song by Ear',
          lines: [
            'Case: a new song, a recording, three days',
            'Map the form, then find key and tempo',
            'Chords by their bass notes, in numbers',
            'One clean page, sent to the band',
          ],
        },
      },
      { say: 'Do not start by playing along. Listen all the way through first with a pencil. You are mapping the song, the way a surveyor maps ground.' },
      {
        say: 'Map the form. Write each section and when it starts on the recording. Verse, chorus and bridge repeat, so you will not learn it twice.',
        board: {
          title: 'The form map',
          lines: [
            'Intro 0:00   Verse 0:15   Chorus 0:45',
            'Verse 1:10   Chorus 1:40   Bridge 2:05',
            'Chorus 2:30  Outro 3:00',
            'Letters for repeats: A verse, B chorus, C bridge',
          ],
        },
      },
      { say: 'Find the key. Hum along until one note feels like home. The last note of the melody, or the last bass note, is usually do.' },
      {
        say: 'Check your do. Play it on an instrument and sing do mi sol over it. If it sounds settled, you have the key. If not, try the next note.',
        board: {
          title: 'Finding the key by ear',
          lines: [
            '1. Hum until one note feels like home',
            '2. Play that note, sing do mi sol over it',
            '3. Settled? That is do. Wrong? Try a neighbor',
            '4. Major or minor: bright or dark?',
          ],
        },
      },
      { say: 'If the tune sounds dark and sad over your do, it may be minor. Try la as home, la ti do re mi, and see if it settles better.' },
      {
        check: {
          ask: 'A song’s last bass note is D, and it sounds like home. Which major key is it probably in?',
          replies: ['D major', 'A major', 'G major', 'B major'],
          right: 0,
          why: 'Songs usually end on the tonic, do. If D sounds like home, D is do, so the key is D major. Always check by singing do mi sol over it.',
        },
      },
      { say: 'Find the tempo. Tap along for fifteen seconds and let a tap-tempo tool or a metronome app turn it into beats per minute, BPM.' },
      {
        say: 'Now the chords. Slow the recording down with the player’s speed control, pitch kept the same, and sing the bass notes in solfege.',
        board: {
          title: 'The Nashville numbers',
          lines: [
            'Number the chord by its scale degree: 1 4 5',
            'A minor chord gets a dash: 6-',
            'Key of G: 1 = G, 4 = C, 5 = D, 6- = Em',
            'The same chart works in every key',
          ],
        },
      },
      { say: 'The Nashville number system is used by session players and bands everywhere. If the singer wants another key, you change one note, not the page.' },
      { say: 'Write the chart: sections as headings, one measure per box, chord numbers in the boxes. Leave out the lyrics, and put a few cue words at each change.' },
      { say: 'Lyrics are protected by copyright. A chord chart for your own band’s rehearsal is normal practice. Do not post another writer’s full lyrics online.' },
      {
        check: {
          ask: 'In the key of G, a Nashville chart shows 1, 4, 5, 1. Which chords are those?',
          replies: ['G, D, C, G', 'G, C, D, G', 'G, C, E, G', 'G, B, D, G'],
          right: 1,
          why: 'Key of G: 1 is G, 4 is C and 5 is D. So 1, 4, 5, 1 is G, C, D, G. The number counts from the key note.',
        },
      },
      { say: 'Test it before you send it. Play your chart along with the recording, start to end. Where it fights the recording, fix the chart.' },
      { pause: 'Questions? Think of a song you could chart this week. What key do you think it is in?' },
      {
        lab: {
          title: 'Find the key of a song',
          at: 1,
          intro: 'Come to the piano. Ravi will play a short tune for the band. Your job is to find do and the starting pitch.',
          steps: [
            {
              do: 'Listen to the tune once, all the way',
              see: 'A cheerful tune of eight measures. It ends on a note that feels like a door closing. That final note is a good guess for do.',
            },
            {
              do: 'Play the last note and sing do mi sol over it',
              see: 'The three notes settle against the last note. It sounds right: the last note is do, and the tune is in a major key.',
            },
            {
              do: 'Sing the tune’s first note against do',
              see: 'The tune starts on a note above do, a leap of a third. In solfege it starts on mi, and you can write it as 3 in a chart.',
            },
            {
              do: 'Choose a count for the chart',
              ask: 'The tune’s phrases are four measures long, and it has eight measures in all. How many phrases?',
              replies: ['One', 'Two', 'Four'],
              right: 1,
              why: 'Eight measures divided into phrases of four make two phrases. Marking phrases on the chart helps the whole band find the sections.',
            },
          ],
          record: 'In your own words: what are the five facts you need to chart a song?',
          after: 'Form, key, tempo, chords and cues. Give the band those five things and your chart is done.',
        },
      },
      {
        solve: {
          title: 'Tempo from a tap',
          prompt: 'You tap four beats along with a recording, and a stopwatch says it took 2.5 seconds. What is the tempo in beats per minute?',
          answer: 96,
          unit: 'BPM',
          hints: [
            'Beats per second is 4 divided by 2.5.',
            'Multiply by 60 to get beats per minute: 1.6 times 60.',
          ],
          solution: '4 beats in 2.5 seconds is 1.6 beats a second. 1.6 × 60 = 96 beats per minute.',
          after: '96 BPM. Tell the drummer the number and you will start together.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the email you would send the band with your chart. What facts go in it?',
          example: 'Hi all, the chart is attached. Key of G, about 96 BPM, form A B A B C B. Chords are in numbers, so we can change key easily. Tell me if anything sounds off.',
        },
      },
    ],
    recap: [
      'Listen all the way through first and map the form: sections, repeats and times.',
      'The key is usually the last note, do. Tap for the tempo and sing the bass notes for the chords.',
      'Write the chords as Nashville numbers on one clean page, with cue words but not the full lyrics.',
      'Test the chart against the recording before you send it, and put the key, tempo and form in your message.',
    ],
    words: [
      { term: 'chart', means: 'a one-page guide to a song’s form and chords for a band' },
      { term: 'form', means: 'the order of a song’s sections, such as verse, chorus and bridge' },
      { term: 'Nashville numbers', means: 'a way of naming chords by scale degree so the chart works in any key' },
      { term: 'BPM', means: 'beats per minute, the tempo of a song' },
      { term: 'cue', means: 'a short word or note written on a chart to mark where a section starts' },
      { term: 'copyright', means: 'the legal right of a creator to control copying and sharing of the work' },
    ],
    homework: {
      deed: 'Make a one-page chart of a song and send it to someone',
      how: '1. Pick a song with a simple structure. 2. Write the form with times. 3. Find the key by testing the last note, and the tempo by tapping. 4. Write the chords as numbers and as chord names in the key. 5. Play along with the recording and fix what clashes. 6. Email or text the page to a friend, a bandmate or yourself, with the key, tempo and form in the message.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mus102-10',
    title: 'On the job: tuning an ensemble and protecting your ears',
    minutes: 13,
    goals: [
      'Tune to a reference pitch and hear beats slow as you match it',
      'Read a tuner in cents and know what is close enough',
      'Name safe listening limits and protect your hearing at work',
    ],
    steps: [
      {
        say: 'Case: the band’s first rehearsal. The guitar and keyboard disagree, the singer is flat and the drummer asks why everything sounds off.',
        board: {
          title: 'Tuning and Hearing',
          lines: [
            'One reference pitch for everyone: A = 440',
            'Beats: a wobble that slows as you match',
            'A tuner reads cents sharp or flat',
            'Your ears are your tools: protect them',
          ],
        },
      },
      { say: 'Every instrument tunes to one reference, or the band fights itself. The standard reference is A at 440 vibrations a second.' },
      { say: 'The keyboard or piano sets the pitch in most bands, since a player cannot retune it in the middle of a song. Everybody else tunes to it.' },
      {
        say: 'Here is how your ear tunes. Play your note against the reference. If they differ slightly, you hear a slow wobble called beats.',
        board: {
          title: 'Beats: an ear’s tuner',
          lines: [
            '440 and 442: two wobbles a second',
            '440 and 441: one wobble a second',
            '440 and 440: no wobble, one steady tone',
            'Slower wobble means closer to the match',
          ],
        },
      },
      { say: 'The number of beats a second equals the difference in vibrations. Tune until the wobble slows, then stops. That is your match.' },
      {
        check: {
          ask: 'A reference sounds at 440 and your string sounds at 443 vibrations a second. How many beats a second do you hear?',
          replies: ['One', 'Two', 'Three', 'Four'],
          right: 2,
          why: 'Beats a second equal the difference: 443 minus 440 is 3. Tune until they slow down and vanish.',
        },
      },
      {
        say: 'A clip-on or app tuner is the quick tool. It names the note you play and shows how far off you are, in cents, a hundredth of a half step.',
        board: {
          title: 'Reading a tuner',
          lines: [
            'Note name: which note it hears',
            'Needle left: flat, so raise the pitch',
            'Needle right: sharp, so lower the pitch',
            'Middle: in tune',
          ],
        },
      },
      { say: 'A needle in the middle means in tune. Small swings are normal. A tuner showing a whole half step off means you are on the wrong note.' },
      { say: 'Tune in the room where you play, with the instrument warm. Cold instruments drift. Tune again after a few songs, because pitch moves.' },
      {
        say: 'Now your ears. Musicians work around loud sound, and hearing damage is slow and permanent. Standards give exposure limits to plan by.',
        board: {
          title: 'Safe listening time',
          lines: [
            '85 dBA: eight hours',
            '88 dBA: four hours (every 3 dB halves the time)',
            '91 dBA: two hours',
            '94 dBA: one hour',
            'These are NIOSH recommendations',
          ],
        },
      },
      { say: 'A rehearsal with a drum kit can pass 100 decibels. Good habits: foam or musician earplugs, distance from the amplifier and breaks in quiet.' },
      { say: 'Musician earplugs lower all pitches evenly, so music still sounds natural, only quieter. Cheap foam plugs are better than none.' },
      {
        check: {
          ask: 'At 91 dBA, about how long does the NIOSH guide say you can listen safely in a day?',
          replies: ['Eight hours', 'Four hours', 'Two hours', 'Thirty minutes'],
          right: 2,
          why: 'The limit starts at eight hours for 85 dBA and halves with every 3 dB. At 88 it is four hours, and at 91 it is two.',
        },
      },
      { say: 'If your ears ring after a loud night or sounds seem muffled for more than a day, see a doctor or an audiologist. Do not wait.' },
      { pause: 'Questions? Think about the loudest place you play or listen. Would you wear plugs there?' },
      {
        lab: {
          title: 'Beats at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play A against another A that is slightly off. Listen for the wobble, and then hear it stop.',
          steps: [
            {
              do: 'Listen to the reference A, then the string slightly sharp',
              see: 'Together they shimmer with a slow wobble, a pulse about two times a second. The two notes are not quite the same.',
            },
            {
              do: 'Listen as Ravi lowers the string toward the match',
              see: 'The wobble slows to one a second, then slower, then one beat every few seconds. The notes are drawing together.',
            },
            {
              do: 'Listen to the matched pair',
              see: 'The wobble is gone. Two notes now sound like one, steady and warm. That is what in tune sounds like.',
            },
            {
              do: 'Judge the next one',
              ask: 'The wobble is getting faster as Ravi turns the peg. What does that mean?',
              replies: ['He is moving away from the match', 'He is arriving at the match', 'The string is breaking'],
              right: 0,
              why: 'A faster wobble means the two pitches are further apart. Turn the other way until the wobble slows.',
            },
          ],
          record: 'In your own words: how does your ear tell you that two notes are in tune?',
          after: 'Beats are the ear’s own tuner, and every tuning job uses them.',
        },
      },
      {
        solve: {
          title: 'Safe minutes',
          prompt: 'Under the NIOSH guide, 85 dBA allows 8 hours and every 3 dB more halves the time. How many minutes are safe at 94 dBA?',
          answer: 60,
          unit: 'minutes',
          hints: [
            '88 dBA allows 4 hours, and 91 dBA allows 2 hours.',
            '94 dBA allows half of 2 hours.',
          ],
          solution: '85: 8 h. 88: 4 h. 91: 2 h. 94: 1 h, which is 60 minutes.',
          after: 'One hour at 94. A rehearsal room can easily go past that, so plan for plugs.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would tune your instrument to a band’s reference note and why you would also protect your hearing.',
          look: ['reference', '440', 'beats', 'tuner', 'plugs', 'hearing'],
          model: 'I play my note against the reference A, 440, and adjust until the beats slow and stop, then check with a tuner. I wear earplugs in loud rooms because hearing damage is slow and permanent.',
        },
      },
    ],
    recap: [
      'A band tunes to one reference, usually A at 440 vibrations a second, set by the piano or keyboard.',
      'Beats are the wobble between two close pitches. They slow and stop as you match.',
      'A tuner shows cents, a hundredth of a half step. A needle near the middle is close enough.',
      'Loud sound harms slowly. By the NIOSH guide, 85 dBA is eight hours and every 3 dB halves it. Wear plugs and see a doctor about ringing.',
    ],
    words: [
      { term: 'reference pitch', means: 'the one note everyone tunes to, usually A at 440' },
      { term: 'beats', means: 'the slow wobble you hear when two pitches are almost the same' },
      { term: 'cents', means: 'hundredths of a half step on a tuner' },
      { term: 'decibel', means: 'the unit for how loud a sound is, written dB or dBA' },
      { term: 'earplugs', means: 'inserts that lower sound before it reaches the ear' },
      { term: 'audiologist', means: 'a health professional who tests and treats hearing' },
    ],
    homework: {
      deed: 'Tune one instrument or your voice with a tuner and log the results',
      how: '1. Open a free tuner app. 2. Sing or play five notes and write the note name and how many cents off the tuner shows. 3. Adjust and try again until two are near the middle. 4. Use a free sound-meter app on your phone to read the loudness in two places you spend time. It is only a rough guide. 5. Write one sentence about whether any place needs ear protection.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mus102-11',
    title: 'On the job: sight-singing in an audition and a rehearsal',
    minutes: 14,
    goals: [
      'Prepare a sight-singing example in the minute you are given',
      'Mark a choir score so you do not make the same mistake twice',
      'Write a short, honest email to a director about your experience',
    ],
    steps: [
      {
        say: 'Case: a community choir has openings. The director will ask you to sing a scale, match some notes and sight-sing four measures after a short look.',
        board: {
          title: 'Audition and Rehearsal',
          lines: [
            'Typical audition: scale, match pitches, sight-sing',
            'One minute to look: key, meter, leaps',
            'Sing the tonic triad before you begin',
            'Sing it through, even if you slip',
          ],
        },
      },
      { say: 'Directors want to hear whether you match pitch, keep time and recover. They are not looking for perfect. They want someone who can learn.' },
      {
        say: 'When you are handed the page, use the minute well. This order works for nearly every sight-singing test.',
        board: {
          title: 'Your minute',
          lines: [
            '1. Key signature: where is do?',
            '2. Time signature: how do you count?',
            '3. Mark the leaps and tricky spots',
            '4. Tap the rhythm once, softly',
            '5. Sing do mi sol mi do, then begin',
          ],
        },
      },
      { say: 'Find do from the signature. Two or more flats: do is the next to last flat (one flat is F major). Sharps: do is a half step above the last sharp.' },
      {
        check: {
          ask: 'A piece has two flats: B♭ and E♭. Which major key is it?',
          replies: ['E♭ major', 'F major', 'B♭ major', 'A♭ major'],
          right: 2,
          why: 'With two or more flats, do is the next to last flat. The flats are B♭ and E♭, so the next to last is B♭: B♭ major.',
        },
      },
      {
        say: 'Count the meter out loud before you sing. Two measures of counting give your body the beat.',
        board: {
          title: 'Counting yourself in',
          lines: [
            '4/4: count 1 2 3 4, then begin',
            '3/4: count 1 2 3, then begin',
            'Pick a tempo you can hold to the end',
            'Slower and steady beats fast and shaky',
          ],
        },
      },
      { say: 'Choose a slow tempo for your first read. Directors forgive slow. They do not forgive a performance that falls apart halfway through.' },
      { say: 'Sing in solfege or on a neutral syllable, whichever the director asks. Solfege shows you know where each note lives in the key.' },
      { say: 'Some singers use the hand signs from Kodály training to anchor the pitches. They are a memory aid, and many choirs use them.' },
      { say: 'If you slip, keep going. Stopping to restart looks worse than a wrong note, because the music is a line in time.' },
      {
        say: 'In rehearsal you meet the same skills again. The choir sight-reads new pieces all the time, and the habit that matters most is marking the score.',
        board: {
          title: 'Marking a score',
          lines: [
            'Use pencil, never pen',
            'Circle leaps and wrong notes you missed',
            'Write solfege above a hard spot',
            'Mark breaths and the director’s changes',
          ],
        },
      },
      { say: 'Listen to the section around you. Singing with a section means blending your sound with theirs, not leading them.' },
      { say: 'Bring a pencil, water and the music. Be on time. Directors remember people who are ready.' },
      {
        check: {
          ask: 'In a choir rehearsal you miss a leap and the director repeats the passage. What should you do?',
          replies: ['Ignore it and wait for the next page', 'Pencil a note on the leap and sing it correctly now', 'Sing louder so you are heard', 'Stop singing until the passage ends'],
          right: 1,
          why: 'Mark the spot while it is fresh and use the repeat. A pencil mark with solfege over the leap fixes the problem for next week.',
        },
      },
      { pause: 'Questions? Picture the first minute of an audition. Which of the five steps would you most likely skip?' },
      {
        lab: {
          title: 'A sight-singing audition',
          at: 1,
          intro: 'Come to the piano. Ravi is the director today. He will give a starting pitch and a short exercise. Use your minute.',
          steps: [
            {
              do: 'Take the key from the signature',
              see: 'The page shows one sharp, so the key is G major. G is do. Ravi plays G and you hum it.',
            },
            {
              do: 'Sing do mi sol mi do',
              see: 'The tonic triad sets the key in your ear. You are ready to begin and you know where home is.',
            },
            {
              do: 'Sing the exercise in solfege',
              see: 'Do re mi, a leap up to sol, and a stepwise return. You keep time and finish, even though one note is a little flat.',
            },
            {
              do: 'Hear the director’s comment',
              ask: 'Ravi says, “Nice rhythm, but the sol was low.” What do you do next time?',
              replies: ['Think the sol before you sing it', 'Sing everything louder', 'Skip the leap'],
              right: 0,
              why: 'A low leap is fixed by hearing the note in your head first. Audiation, from lesson five, is the cure.',
            },
          ],
          record: 'In your own words: what are the first three things you do when you are handed a sight-singing page?',
          after: 'Key, meter, tonic triad. Do those three and you will start every audition calm.',
        },
      },
      {
        solve: {
          title: 'Name the key',
          prompt: 'A choir piece has two flats, B♭ and E♭. Which major key is it? Type the letter and flat, like A♭.',
          answer: 'B♭',
          accept: ['Bb', 'B flat', 'B-flat', 'Bb major', 'B♭ major'],
          hints: [
            'With two or more flats, the key is the next to last flat.',
            'The flats are B♭ and E♭. The next to last is the first one.',
          ],
          solution: 'For keys of two or more flats, do is the next to last flat. With B♭ and E♭, that is B♭. The key is B♭ major.',
          after: 'B♭ major. The same rule works for every flat key.',
        },
      },
      {
        note: {
          prompt: 'In your own words: draft a short email to a choir director about yourself. Say what you have done and what you want to learn.',
          example: 'Hello, I would like to audition for the choir. I took ear training and can sight-sing in solfege, though I am still learning. I want to sing in a group. Which day is best?',
        },
      },
    ],
    recap: [
      'A choir audition tests matching pitch, keeping time and recovering. Directors look for someone who can learn.',
      'Use your minute: key signature, time signature, leaps, then sing the tonic triad and begin.',
      'In rehearsal, mark the score in pencil, listen to your section and use repeats to fix mistakes.',
      'Be honest and brief in an email to a director about what you have done and want to learn.',
    ],
    words: [
      { term: 'audition', means: 'a short test of a performer before joining a group' },
      { term: 'sight-singing', means: 'singing written music you have not seen before' },
      { term: 'key signature', means: 'the sharps or flats at the start of a piece that name its key' },
      { term: 'section', means: 'a group of singers who sing the same part, such as altos' },
      { term: 'score', means: 'the written music for a piece' },
      { term: 'blend', means: 'making your voice match the sound of those around you' },
    ],
    homework: {
      deed: 'Do a mock audition: sight-sing a new exercise and record it',
      how: '1. Find a short sight-singing exercise online or in a book, one you have never seen. 2. Set a timer for one minute and prepare: key, meter, leaps, then the tonic triad. 3. Record yourself singing it once on your phone, without stopping. 4. Listen back and write what went well and one fix. 5. Write a three-sentence email to an imaginary director about your experience. Keep the recording and the email.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mus102-12',
    title: 'On the job: transcribing a part and writing it down',
    minutes: 14,
    goals: [
      'Transcribe a short line from a recording into notation',
      'Proofread a transcription so every measure adds up',
      'Know when sharing a transcription is allowed',
    ],
    steps: [
      {
        say: 'Case: a bandmate cannot hear the bass line of a song and asks you to write it out. Transcribing is writing down music you hear: a daily job skill.',
        board: {
          title: 'Transcribing a Part',
          lines: [
            'Loop a short passage and slow it down',
            'Rhythm first, then pitches',
            'Enter it in notation software',
            'Proofread, then share properly',
          ],
        },
      },
      { say: 'Do not transcribe the whole song at once. Pick a section of two to four measures and work on it until it is right.' },
      {
        say: 'Set up your tools: a player that can loop a section and slow it down without changing pitch, and free notation software such as MuseScore.',
        board: {
          title: 'The workflow',
          lines: [
            '1. Loop two to four measures',
            '2. Tap the beat, find the meter',
            '3. Write the rhythm on one pitch',
            '4. Add the pitches, checking with an instrument',
            '5. Play it back and compare',
          ],
        },
      },
      { say: 'Rhythm goes in first, on a single repeated note. The pitches come second, and the rhythm will not change while you chase them.' },
      { say: 'For the pitches, find do of the key, then work out each note by step or leap using your interval anchors and solfege.' },
      { say: 'Check each note by playing it on a piano or guitar. If the sound does not match the recording, the note is wrong. Trust your ear over your guess.' },
      {
        check: {
          ask: 'You are transcribing a bass line. Which should you put into the software first?',
          replies: ['The pitches, then the rhythm', 'The rhythm on one note, then the pitches', 'The lyrics', 'The title and a page number'],
          right: 1,
          why: 'Rhythm first on a single note keeps the timing stable while you work out the pitches. Titles can wait.',
        },
      },
      { say: 'Bass lines use low notes. If the recording is hard to hear, use headphones and raise the bass setting. The harmony will not change.' },
      {
        say: 'Now proofread. Every transcription gets this check before it leaves your hands. A part full of errors wastes everyone’s rehearsal.',
        board: {
          title: 'Proofreading checklist',
          lines: [
            'Does every measure add up to the meter?',
            'Right key signature and clef?',
            'Accidentals marked where the notes need them?',
            'Does playback match the recording?',
            'Title, tempo and your name on the page',
          ],
        },
      },
      { say: 'Software helps. Most programs shade a measure that does not add up. Never trust the shading alone: play the part back and listen.' },
      {
        say: 'Share it properly. A transcription of a song someone else wrote is a copy of their work. Using it in your band for practice is normal.',
        board: {
          title: 'Sharing a transcription',
          lines: [
            'Study and band rehearsal: normal',
            'Selling or posting widely: needs permission',
            'Recording the song for release: needs a license',
            'Credit the song and its writer on the page',
          ],
        },
      },
      { say: 'Selling it, posting it widely or recording the song for release needs permission or a license. Check the rules where you live.' },
      { say: 'Give credit on the page: the song, who wrote it, and that it is your transcription. It tells the reader what they have in their hands.' },
      {
        check: {
          ask: 'You transcribe a song for your band’s rehearsal. Which of these usually needs permission?',
          replies: ['Playing it from the page at a rehearsal', 'Selling your copies online', 'Writing it for your own study', 'Marking the page with a pencil'],
          right: 1,
          why: 'Selling or widely posting a transcription of someone else’s song copies their work without permission. Practice and study are different.',
        },
      },
      { pause: 'Questions? Picture a four-measure line you could transcribe this week. Where would you loop it?' },
      {
        lab: {
          title: 'Proofread by ear',
          at: 1,
          intro: 'Come to the piano. Ravi will play what is written on the page, and you will compare it with the original line.',
          steps: [
            {
              do: 'Listen to the original two-measure line',
              see: 'A steady bass line of walking notes, one a beat, rising and then falling. It is simple and strongly in time.',
            },
            {
              do: 'Listen to Ravi play your transcription',
              see: 'Almost the same, but the third note is a step too high. The line sounds wrong at that one spot.',
            },
            {
              do: 'Fix the note and play it again',
              see: 'With the third note corrected, the two versions match. The line sounds right, and the page agrees with the sound.',
            },
            {
              do: 'Check the page',
              ask: 'The second measure on the page holds only three quarter notes in 4/4. What is wrong?',
              replies: ['A beat is missing: add a note or rest', 'Nothing, three is fine', 'The key is wrong'],
              right: 0,
              why: 'A 4/4 measure holds four beats. Three quarter notes leave one beat unfilled, so add a quarter note or a rest.',
            },
          ],
          record: 'In your own words: what are the first three things on your proofreading checklist?',
          after: 'Playback catches what your eyes miss. Always listen to it before you send it.',
        },
      },
      {
        solve: {
          title: 'How long is the clip',
          prompt: 'A six-measure phrase in 4/4 plays at 100 BPM. About how many seconds does it last, so you know how long to loop it?',
          answer: 14.4,
          tolerance: 0.1,
          unit: 'seconds',
          hints: [
            'Six measures of four beats is 24 beats.',
            'At 100 beats a minute, 24 beats take 24 times 60 divided by 100 seconds.',
          ],
          solution: '6 × 4 = 24 beats. At 100 BPM each beat is 0.6 seconds, so 24 × 0.6 = 14.4 seconds.',
          after: '14.4 seconds. A short loop like that is easy to practice again and again.',
        },
      },
      {
        explain: {
          ask: 'Explain your steps for transcribing a short line and checking that it is right.',
          look: ['loop', 'rhythm', 'pitches', 'proofread', 'playback', 'measure'],
          model: 'I loop a short section and slow it down, write the rhythm first on one note, then work out the pitches against the key. I proofread that each measure adds up, then listen to the playback against the recording.',
        },
      },
    ],
    recap: [
      'Transcribe short sections: loop and slow the recording, rhythm first on one note, then the pitches.',
      'Check every note on an instrument. Trust your ear over your guess.',
      'Proofread before sharing: measures add up, key and accidentals right, playback matches, title and credit on the page.',
      'Using a transcription for rehearsal or study is normal. Selling or posting it widely needs permission or a license.',
    ],
    words: [
      { term: 'transcribe', means: 'to write down music you hear' },
      { term: 'loop', means: 'to repeat a short section of a recording over and over' },
      { term: 'notation software', means: 'a program for writing and playing back music, such as MuseScore' },
      { term: 'playback', means: 'the program playing your written music back to you' },
      { term: 'proofread', means: 'to check written work carefully for mistakes before sharing' },
      { term: 'license', means: 'permission to use someone’s work under stated terms' },
    ],
    homework: {
      deed: 'Transcribe a short line into notation and proofread it',
      how: '1. Pick a two to four measure line you can hear clearly, like a simple bass line or melody. 2. Install free notation software or use a web version. 3. Enter the rhythm on one note, then the pitches. 4. Use the proofreading checklist and the software’s playback. 5. Save it as a PDF with the song title, tempo and your name. Keep it for your own study. Do not post it publicly.',
      link: 'https://musescore.org',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mus102-13',
    title: 'Your project: plan a four-week ear-training log',
    minutes: 12,
    goals: [
      'Test where your ear is now, with a baseline you can repeat',
      'Choose one target and a schedule you can really keep',
      'Set up a practice log and a before recording',
    ],
    steps: [
      {
        say: 'This unit is one project, yours to keep: a four-week ear-training log with a recording at the start and another at the end. Today we plan it.',
        board: {
          title: 'Your Project: Ear-Training Log',
          lines: [
            'Four weeks, ten minutes a day',
            'A baseline test now, a retest at the end',
            'One target, one log, two recordings',
            'Show it at the end',
          ],
        },
      },
      { say: 'Why a project? Skills grow from practice you can see. A log shows you what is improving, and it is something you can show someone else.' },
      { say: 'Start with a baseline. A baseline is where you stand today, measured in a way you can repeat. Without it, you cannot say you improved.' },
      {
        say: 'Your baseline has four small parts. Do them once, honestly, without looking things up, and write the scores down.',
        board: {
          title: 'The baseline test',
          lines: [
            '1. Twenty intervals on a free training page',
            '2. One two-measure rhythm dictation',
            '3. One short melody picked out by ear',
            '4. Record yourself sight-singing one exercise',
          ],
        },
      },
      { say: 'Write each score as a number you can compare, such as 12 of 20. Words like "pretty good" cannot be compared later.' },
      {
        check: {
          ask: 'Why do you take a baseline test before you start practicing?',
          replies: ['To show off', 'To have a starting number to compare with later', 'To skip the practice', 'To fill the log'],
          right: 1,
          why: 'A baseline is your starting score. At the end you test again and compare: that is how you know the practice worked.',
        },
      },
      { say: 'Now choose one target. People who work on everything improve at nothing. Pick the weakest area your baseline showed.' },
      {
        say: 'A good target is specific, measurable and has a date. Here is how the same wish looks vague and then sharp.',
        board: {
          title: 'A sharp target',
          lines: [
            'Vague: get better at intervals',
            'Sharp: raise my interval score from 12/20 to 16/20',
            'Date: the end of week four',
            'Check: the same kind of test, new questions',
          ],
        },
      },
      { say: 'Set a schedule you can keep. Ten minutes a day, five days a week, at the same time. A small plan done is better than a big plan dropped.' },
      { say: 'Tie practice to something you already do: after breakfast, before a shower, on the bus. A cue makes the habit stick.' },
      {
        say: 'Now the log. It is a simple table with one row for each session, and it should take one minute to fill in, or you will stop.',
        board: {
          title: 'The practice log',
          lines: [
            'Date | Minutes | What I drilled',
            'Score (like 14/20) | One note about mistakes',
            'Example: Mon, 10, intervals, 13/20, mixed m3 and M3',
          ],
        },
      },
      {
        check: {
          ask: 'Which target is best for a four-week project?',
          replies: ['Be a great musician', 'Raise my interval score from 12/20 to 16/20 by week four', 'Practice a lot', 'Learn everything in the class'],
          right: 1,
          why: 'It is specific, it has a number and it has a date. The others cannot be measured, so you would never know if you succeeded.',
        },
      },
      { say: 'Tell one person your target. A friend who will ask how it is going makes it far likelier that you finish. Say the number out loud.' },
      { say: 'Plan for a bad day. Decide now what you will do on a day you miss: one missed day is fine, two in a row means restart the next morning.' },
      { pause: 'Questions on the plan? Think about which of the four baseline parts you expect to score lowest on.' },
      {
        lab: {
          title: 'Take the baseline together',
          at: 0,
          intro: 'Come to the demonstration table. Ravi will walk through a sample baseline with you so you know what to expect on your own.',
          steps: [
            {
              do: 'Hear five sample intervals and write your guesses',
              see: 'Five quick pairs of notes, one pair every few seconds. You write a name for each, using your anchor songs as you go.',
            },
            {
              do: 'Hear a two-measure rhythm and write it on a grid',
              see: 'You tap the beat, hear it twice and write ta and ti-ti beat by beat. Then you add up each measure.',
            },
            {
              do: 'Score yourself',
              see: 'You got three of five intervals and the rhythm was right. You write 3 of 5 and 1 of 1 on the sheet. Scores in numbers, not words.',
            },
            {
              do: 'Pick the target',
              ask: 'Your lowest score is the intervals. What is the best first target?',
              replies: ['Raise the interval score by a set amount', 'Do everything better', 'Skip the intervals'],
              right: 0,
              why: 'A named weak spot and a number you can compare make a real target. A wish to do everything better cannot be tested.',
            },
          ],
          record: 'In your own words: what is your target, and what will your score be when you reach it?',
          after: 'A baseline, a target and a date. That is a plan, and a plan makes the next three lessons easy.',
        },
      },
      {
        solve: {
          title: 'Count the practice',
          prompt: 'You plan 10 minutes a day, 5 days a week, for 4 weeks. How many minutes of practice is that in all?',
          answer: 200,
          unit: 'minutes',
          hints: [
            'First find the minutes in one week: 10 times 5.',
            'Fifty minutes a week, for four weeks.',
          ],
          solution: '10 × 5 = 50 minutes a week. 50 × 4 = 200 minutes, a little over three hours.',
          after: '200 minutes, or about three hours and twenty minutes. Small, and enough to improve.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your target for the project and the days and time you will practice.',
          example: 'Raise my interval score from 12/20 to 16/20 by the end of week four. Practice Monday to Friday after breakfast, ten minutes.',
        },
      },
    ],
    recap: [
      'The project is a four-week ear-training log with a baseline at the start and a retest at the end.',
      'Take a baseline of four parts and write the scores as numbers you can compare.',
      'Choose one target that is specific, measurable and dated, and a schedule of ten minutes a day.',
      'Keep a log that takes a minute to fill in, and plan what to do on a missed day.',
    ],
    words: [
      { term: 'baseline', means: 'a measured starting point you can compare with later' },
      { term: 'target', means: 'a specific, measurable goal with a date' },
      { term: 'practice log', means: 'a table that records each session and what happened' },
      { term: 'cue', means: 'something you already do that reminds you to start a habit' },
      { term: 'retest', means: 'taking the same kind of test again to measure progress' },
    ],
    homework: {
      deed: 'Take your baseline test and make your log and a before recording',
      how: '1. Do twenty intervals on a free training page and write the score. 2. Write one two-measure rhythm dictation and one melody picked out by ear. 3. Record yourself sight-singing one short exercise on your phone. 4. Write your target as a number with a date. 5. Make your log table and the first row. Keep the scores, the recording and the log.',
      link: 'https://www.teoria.com/en/exercises/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mus102-14',
    title: 'Your project: do the daily ten minutes',
    minutes: 12,
    goals: [
      'Run a ten-minute session with a warm-up, a drill and real music',
      'Log each session in a minute, including your mistakes',
      'Keep going through slow days without quitting',
    ],
    steps: [
      {
        say: 'This week you start doing it. The plan is only worth something if you show up. Today we make a session simple enough to repeat.',
        board: {
          title: 'The Ten-Minute Session',
          lines: [
            '2 minutes: warm up',
            '5 minutes: drill your target',
            '2 minutes: real music',
            '1 minute: fill in the log',
          ],
        },
      },
      { say: 'Warm up first. Sing a scale and the tonic triad slowly. Your voice and your ear both need to wake up before they do hard work.' },
      { say: 'Drill your target for five minutes. If your target is intervals, work your confusion table. Slow, careful answers count more than fast ones.' },
      {
        say: 'Stop when you are wrong, and find out why. Do not just move on. Fix the mistake once and the same mistake fades.',
        board: {
          title: 'When you miss one',
          lines: [
            '1. Say what you thought it was',
            '2. Find out what it really was',
            '3. Sing both, back to back',
            '4. Write the pair in your log',
          ],
        },
      },
      {
        check: {
          ask: 'You call an interval a major third and the answer is a minor third. What do you do?',
          replies: ['Move on quickly', 'Sing both and write the pair in your log', 'Stop practicing', 'Guess harder next time'],
          right: 1,
          why: 'Sing the two back to back so your ear hears the difference, then log the pair. Repeated mistakes show you where to focus.',
        },
      },
      {
        say: 'Real music is the other half. Spend two minutes picking out a song you like. Hear a melody on the radio and name its first interval.',
        board: {
          title: 'Two minutes of real music',
          lines: [
            'Pick a tune you already like',
            'Name its first interval and sing it',
            'Find its first three notes on a keyboard',
            'Write the solfege of those notes',
          ],
        },
      },
      { say: 'Keep the first week easy on purpose. Winning the first few sessions builds the habit, and difficulty can rise in week two.' },
      { say: 'Spread your sessions out. Ten minutes on five days beats fifty minutes on one day, because the ear learns best with sleep between sessions.' },
      { say: 'Log every session, even the bad ones. A log with only good days tells you nothing, and the bad days show you what to practice.' },
      {
        say: 'Expect plateaus. For a week or two your scores may sit still or even drop. That is normal, and it means your brain is sorting the new skill.',
        board: {
          title: 'A slow week is normal',
          lines: [
            'Scores move up in steps, not in a line',
            'A flat week still counts as practice',
            'Do not change the plan after one bad day',
            'Change it after two weeks with no gain',
          ],
        },
      },
      { say: 'A common trap is skipping the log. Keep the log open where you practice, and fill it in before you put the instrument down.' },
      { say: 'Another trap is making it too long. If ten minutes becomes thirty, you will quit by Thursday. Stay short and stay steady.' },
      { say: 'If you miss a day, do not make up for it with a long day. Just start again tomorrow. A miss only matters if it turns into a habit.' },
      {
        check: {
          ask: 'You miss Monday’s practice. What is the best plan?',
          replies: ['Do an hour on Tuesday to catch up', 'Quit the project', 'Do your normal ten minutes on Tuesday', 'Skip the log for the week'],
          right: 2,
          why: 'Return to your normal session. One miss is fine, and a huge catch-up session is how people burn out.',
        },
      },
      { pause: 'Questions? Decide now where and when your first session happens, and set a reminder on your phone.' },
      {
        lab: {
          title: 'A model ten-minute session',
          at: 1,
          intro: 'Come to the piano. Ravi will run one full session with you, so you see what ten minutes looks like.',
          steps: [
            {
              do: 'Warm up with the scale and the tonic triad',
              see: 'Do re mi fa sol la ti do, then do mi sol mi do. Slow and quiet. By the end your voice is awake and the key is in your ear.',
            },
            {
              do: 'Drill five intervals, checking each',
              see: 'Ravi plays five pairs. You sort, sing the anchor and answer. One is wrong, so you sing both back to back and log the pair.',
            },
            {
              do: 'Pick out a bar of a song you like',
              see: 'You hum the first phrase of a tune and find its first three notes on the keyboard. Real music, two minutes, and it was fun.',
            },
            {
              do: 'Log the session',
              ask: 'Which line belongs in the log for a session like this?',
              replies: ['"Good."', 'Mon, 10 min, intervals, 4/5, mixed m3 and M3', 'Nothing, I will remember'],
              right: 1,
              why: 'A useful line has a date, minutes, what you drilled, a score and one note on the mistake. It takes less than a minute.',
            },
          ],
          record: 'In your own words: what will your own ten-minute session look like, and when will you do it?',
          after: 'That is the whole session. Do it five days a week and four weeks will change your ear.',
        },
      },
      {
        solve: {
          title: 'Your score today',
          prompt: 'In a drill you got 14 of 20 intervals right. What percent is that? Type just the number.',
          answer: 70,
          unit: 'percent',
          hints: [
            'Divide 14 by 20.',
            '14 divided by 20 is 0.7. Multiply by 100.',
          ],
          solution: '14 ÷ 20 = 0.7, and 0.7 × 100 = 70 percent.',
          after: '70 percent. A score as a percent is easy to compare from week to week.',
        },
      },
      {
        explain: {
          ask: 'Explain what a good ten-minute session contains and what you do when you get an answer wrong.',
          look: ['warm up', 'drill', 'real music', 'log', 'both', 'back to back'],
          model: 'A session has a warm-up, a drill on my target, a little real music and a log entry. When I get one wrong I find out what it really was, sing both back to back and write the pair in my log.',
        },
      },
    ],
    recap: [
      'A session is ten minutes: warm up, drill your target, play with real music and fill in the log.',
      'When you miss an answer, find the real answer, sing both back to back and log the pair.',
      'Short sessions on most days beat long sessions rarely. Log every session, even the bad ones.',
      'Plateaus are normal. Do not change the plan after one bad day, and after a missed day just start again.',
    ],
    words: [
      { term: 'warm-up', means: 'easy practice at the start of a session to get ready' },
      { term: 'drill', means: 'focused repeated practice on one skill' },
      { term: 'plateau', means: 'a stretch of practice where scores stop rising for a while' },
      { term: 'habit', means: 'something you do regularly without having to decide each time' },
      { term: 'log entry', means: 'one row in your practice log for a single session' },
    ],
    homework: {
      deed: 'Do three ten-minute sessions and log each one',
      how: '1. Choose a time and a place and set a phone reminder. 2. Run a session: 2 minutes warm-up, 5 minutes drill on your target, 2 minutes picking out a real tune, 1 minute logging. 3. Do it three times this week on different days. 4. Fill in a log row each time with your score and one note about mistakes. Keep the log.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mus102-15',
    title: 'Your project: check your log and improve',
    minutes: 12,
    goals: [
      'Read your log to find the pattern in your mistakes',
      'Retest with fresh questions and compare fairly',
      'Change the plan using what the numbers show',
    ],
    steps: [
      {
        say: 'You have a log. Now you check your work like a professional: read the numbers, find the pattern and make one change.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Read the log: scores and mistakes',
            'Find the pattern, not just the average',
            'Retest with new questions',
            'Change one thing, then try again',
          ],
        },
      },
      { say: 'Start with the scores. Look at them in order. Are they rising, flat or falling? One number alone says little.' },
      { say: 'Then read your notes. The mistakes you wrote will repeat. If you wrote "m3 and M3" four times, you have found your weak spot.' },
      {
        say: 'Count the mistakes by type. A short tally shows where most of your errors are.',
        board: {
          title: 'A mistake tally',
          lines: [
            'm3 called M3: 6 times',
            'P4 called P5: 3 times',
            'Rhythm syncopation: 2 times',
            'Most common: m3 and M3. Practice that first.',
          ],
        },
      },
      {
        check: {
          ask: 'Your tally shows six m3-for-M3 mistakes and two of everything else. What should you do?',
          replies: ['Spread practice evenly over everything', 'Spend most of your drill time on m3 and M3', 'Stop practicing intervals', 'Ignore the tally'],
          right: 1,
          why: 'Put your drill time where the errors are. Six mistakes of one kind show a clear weak spot that practice can fix.',
        },
      },
      { say: 'Now the retest. Use the same kind of test as the baseline, but with new questions. If you reuse questions you may remember the answers.' },
      {
        say: 'Compare fairly. Same number of questions, same conditions, same time of day if you can. Then work out the gain in percentage points.',
        board: {
          title: 'Comparing scores',
          lines: [
            'Baseline: 12 of 20 = 60 percent',
            'Retest: 16 of 20 = 80 percent',
            'Gain: 80 minus 60 = 20 percentage points',
            'Same kind of test, new questions',
          ],
        },
      },
      { say: 'Do not retest too often. Once at the end, and perhaps once at the halfway mark. Testing daily just measures your mood.' },
      { say: 'Be honest if the gain is small. A small gain is information, not failure. It tells you what to change.' },
      { say: 'Change one thing at a time. If you change your drill, your schedule and your method all at once, you will not know which one worked.' },
      { say: 'If you made no gain, ask three questions. Did you practice on enough days? Did you drill the weak spot? Did you check your answers?' },
      {
        say: 'If you did all three and still stalled, the plan may be too hard. Step back to easier material, secure it, and then climb again.',
        board: {
          title: 'If the scores stall',
          lines: [
            'Enough days? Aim for four or five a week',
            'On the weak spot? Use the tally',
            'Checking answers? Sing both, log the pair',
            'Too hard? Go back a step, then climb',
          ],
        },
      },
      { say: 'Ask someone to listen. A friend, a teacher or a choir director can hear things you cannot hear in your own voice.' },
      {
        check: {
          ask: 'You scored 12 of 20 at the start and 15 of 20 at the retest. What is the gain in percentage points?',
          replies: ['3', '15', '25', '75'],
          right: 1,
          why: '12 of 20 is 60 percent and 15 of 20 is 75 percent. The gain is 75 minus 60: 15 percentage points. Three is only the extra correct answers.',
        },
      },
      { pause: 'Questions? Look at your own log. What is the most common mistake in your notes?' },
      {
        lab: {
          title: 'Read an error pattern',
          at: 1,
          intro: 'Come to the piano. Ravi has brought a student’s log and will play the intervals that gave her trouble. You will find the pattern.',
          steps: [
            {
              do: 'Read the student’s log notes',
              see: 'Most notes say the same thing: she called minor thirds major thirds, and twice she called a fourth a fifth.',
            },
            {
              do: 'Listen to a minor third and a major third back to back',
              see: 'Same leap size almost, but one is darker. She was listening for size and missing the color.',
            },
            {
              do: 'Listen to the fourth and the fifth back to back',
              see: 'The fifth is wider and sounds stronger. Her fourths were too quick to answer, so she did not sing the anchor.',
            },
            {
              do: 'Choose her next step',
              ask: 'What should her next two weeks of practice focus on?',
              replies: ['m3 against M3 by color, with anchors', 'Only rhythm', 'Only the fifth'],
              right: 0,
              why: 'Her most frequent error is m3 for M3. Practice that pair, listening for color, singing both anchors, before anything else.',
            },
          ],
          record: 'In your own words: what pattern did you find in your own log, and what will you change?',
          after: 'A pattern in your mistakes is the most useful thing in your log. Aim your practice at it.',
        },
      },
      {
        solve: {
          title: 'Percentage points gained',
          prompt: 'Your baseline was 12 of 20 and your retest is 17 of 20. By how many percentage points did you improve?',
          answer: 25,
          unit: 'points',
          hints: [
            'Turn each score into a percent: 12 of 20 is 60 percent.',
            '17 of 20 is 85 percent. Subtract.',
          ],
          solution: '12/20 = 60 percent. 17/20 = 85 percent. 85 − 60 = 25 percentage points.',
          after: '25 points. That is a number you can put on a résumé line, if it is true.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what pattern is in your log, and what one change will you make for the next two weeks?',
          example: 'I keep calling minor thirds major. For the next two weeks I will spend half my drill on m3 and M3 side by side, with anchors, and keep everything else the same.',
        },
      },
    ],
    recap: [
      'Read your log for the trend in the scores and the repeats in your mistake notes. Tally the mistakes by type.',
      'Retest with the same kind of test, new questions, and compare in percentage points.',
      'Change one thing at a time, aimed at your most common mistake. If scores stall, check days, focus and checking.',
      'Be honest about a small gain. It is information, and a listener can hear what you cannot.',
    ],
    words: [
      { term: 'tally', means: 'a count of how often each kind of mistake happened' },
      { term: 'percentage points', means: 'the difference between two percents, such as 80 minus 60' },
      { term: 'pattern', means: 'a mistake or result that repeats' },
      { term: 'fair comparison', means: 'comparing two tests made the same way with new questions' },
      { term: 'stall', means: 'a stretch where scores stop improving' },
    ],
    homework: {
      deed: 'Tally your mistakes, retest with new questions and compare',
      how: '1. Read your log and tally your mistakes by type. 2. Circle the most common one and spend two sessions drilling it. 3. Retest with a fresh set of twenty intervals and a new rhythm and melody. 4. Work out the percentage-point gain for each part. 5. Write one paragraph: what improved, what did not and the one change you will make. Keep the tally and the paragraph.',
      link: 'https://www.musictheory.net/exercises',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mus102-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Record an after take and compare it with your before take',
      'Write a one-page summary of what you did and found',
      'Describe the project truthfully on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Time to finish. A project that stays in a drawer does not help anyone. Today you wrap yours up and make it something you can show.',
        board: {
          title: 'Finish and Show',
          lines: [
            'Record your after take',
            'Compare before and after',
            'One-page summary',
            'A résumé line and an interview answer',
          ],
        },
      },
      { say: 'Start with the after recording. Use the same exercise you sang at the start, in the same room and the same way, so the comparison is fair.' },
      { say: 'Listen to both takes back to back. Notice pitch, timing and confidence. Write down two things that improved and one that did not.' },
      {
        say: 'Now the summary. One page, plain language, so a stranger understands it. Four short parts is enough.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Goal: what I set out to do, with the number',
            'Method: what I did and for how long',
            'Result: scores before and after',
            'Next: what I will do now',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the Result part of your summary?',
          replies: ['I worked hard and learned a lot', 'My interval score rose from 12/20 to 16/20', 'Music is wonderful', 'I will practice more'],
          right: 1,
          why: 'A result states a measured change. The others are feelings or plans, and they belong elsewhere or nowhere.',
        },
      },
      { say: 'Tell the truth. If the score barely moved, say so. Twenty questions is a small test, so say "about" and how you measured.' },
      { say: 'Show it to a person. A teacher, a choir director, a bandmate or a friend. Ask what they hear that you missed.' },
      {
        say: 'Now put it on paper for work. A résumé line says what you did, how, and the result. Use only numbers that are true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Completed a four-week ear-training program, 200 minutes',
            'Raised interval identification from 60% to 80%',
            'Kept a practice log and recorded before and after takes',
            'Never claim a number you did not measure',
          ],
        },
      },
      { say: 'Ask for a reference if someone helped. A teacher or director who heard your before and after can say so in a sentence.' },
      { say: 'A portfolio is a folder of proof. Put your summary, your log and both recordings in one place with clear names, and keep it.' },
      { say: 'In an interview, answer in three parts: what you did, what happened and what you learned. Practice it aloud until it takes under a minute.' },
      {
        check: {
          ask: 'An interviewer asks about your ear-training project. Which answer is strongest?',
          replies: ['It was just a class thing', 'I ran a four-week log, gained 20 points on intervals and found thirds were my weak spot', 'I am naturally good at music', 'I do not remember'],
          right: 1,
          why: 'It says what you did, the measured result and what you learned. That is a complete, believable answer under a minute.',
        },
      },
      { say: 'What next? Ear training never finishes. Keep a short daily habit, sing in a choir, play with others or take a lesson with a teacher.' },
      {
        say: 'In the game, harmony in MUS 201 and songwriting in MUS 203 build on this ear. Performance and recording in MUS 301 will use it every day.',
        board: {
          title: 'What to learn next',
          lines: [
            'Keep a ten-minute daily habit',
            'Sing in a choir or play in a band',
            'MUS 201: harmony and theory',
            'MUS 203 and 301: songwriting and performance',
          ],
        },
      },
      { pause: 'Questions on the wrap-up? Say your one-minute interview answer aloud once before you move on.' },
      {
        lab: {
          title: 'Hear your before and after',
          at: 2,
          intro: 'Come to the drum corner. Ravi will play a student’s before and after takes of the same rhythm and say what he hears.',
          steps: [
            {
              do: 'Listen to the before take',
              see: 'The beat wanders. The pattern speeds up in the middle and a rest is dropped. It sounds nervous.',
            },
            {
              do: 'Listen to the after take',
              see: 'The same rhythm, steady all the way. The rest is held for a full beat. It sounds calm and sure.',
            },
            {
              do: 'Compare out loud',
              see: 'Two things improved: steadiness and the rest. One did not: the last note is still a bit late. Honest notes like these go in the summary.',
            },
            {
              do: 'Decide what to write',
              ask: 'Which line best reports what you heard?',
              replies: ['Much better, no problems', 'Steadier and rests held; the last note is still late', 'It was fine'],
              right: 1,
              why: 'A good summary names what improved and what still needs work. It is specific, and it is true.',
            },
          ],
          record: 'In your own words: what improved between your before and after takes, and what did not?',
          after: 'A before and after is the simplest proof of progress. Keep both takes.',
        },
      },
      {
        solve: {
          title: 'Total your hours',
          prompt: 'Your log shows 18 sessions of 10 minutes each. How many hours of practice is that?',
          answer: 3,
          unit: 'hours',
          hints: [
            'Total minutes: 18 times 10.',
            '180 minutes, divided by 60 minutes in an hour.',
          ],
          solution: '18 × 10 = 180 minutes. 180 ÷ 60 = 3 hours.',
          after: 'Three hours. A number like that goes straight into your summary and your résumé line.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would describe your ear-training project in an interview, in under a minute.',
          look: ['four weeks', 'log', 'score', 'before', 'after', 'learned'],
          model: 'I ran a four-week ear-training log with a baseline and a retest. My interval score went up and I recorded a before and after take. I learned that my weak spot was thirds, and I still practice ten minutes a day.',
        },
      },
    ],
    recap: [
      'Record an after take the same way as the before take, and compare them honestly.',
      'Write a one-page summary: goal with a number, method, result before and after, and what comes next.',
      'Put only true, measured numbers on a résumé. Keep a portfolio folder with the summary, log and both takes.',
      'In an interview say what you did, what happened and what you learned. Then keep a daily habit and sing or play with others.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of work you can show as proof of what you can do' },
      { term: 'summary', means: 'a short page that tells what you did, how and what happened' },
      { term: 'résumé', means: 'a one-page record of your experience and skills for an employer' },
      { term: 'before and after', means: 'two recordings or tests made the same way to show change' },
      { term: 'interview', means: 'a conversation where an employer asks about your experience' },
    ],
    homework: {
      deed: 'Record your after take, write the summary and a résumé line',
      how: '1. Record the same sight-singing exercise as in your before take, in the same way. 2. Listen to both and write two things that improved and one that did not. 3. Write a one-page summary: goal, method, result, next. 4. Write one résumé line using only true numbers. 5. Put the log, summary and both recordings in one folder and show it to one person. Keep the folder.',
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
  {
    ask: 'You must sing a drill that starts on mi in the key of F major. F major is F G A B♭ C D E. Which note do you start on?',
    replies: ['F', 'G', 'A', 'B♭'],
    right: 2,
    why: 'Mi is the third note of the scale. In F major the third note is A. Find the key and the scale first, then the starting note.',
  },
  {
    ask: 'You sing a leap, land low and slide up to fix it. What is the best fix in practice?',
    replies: ['Sing louder', 'Hear the note in your head before singing it once', 'Sing faster', 'Skip leaps'],
    right: 1,
    why: 'Hearing the note first, audiation, sets the pitch before your voice moves. Sliding up is a sign you did not hear it in advance.',
  },
  {
    ask: 'An interval played together sounds hollow, open and steady, with no rubbing. Which is most likely?',
    replies: ['A second', 'A tritone', 'A perfect fifth', 'A minor second'],
    right: 2,
    why: 'Seconds rub and the tritone is tense. A perfect fifth is open and steady, the strong sound at the center of many chords.',
  },
  {
    ask: 'A syncopated pattern is ti, ta, ti in 4/4. How many beats does that pattern fill?',
    replies: ['One', 'Three', 'Four', 'Two'],
    right: 3,
    why: 'An eighth (half a beat), a quarter (one beat) and an eighth (half a beat) make two beats. Add them up in beats, not notes.',
  },
  {
    ask: 'You hear a loop whose bass goes do, la, fa, sol in C major. Which chords are these?',
    replies: ['C, Am, F, G', 'C, F, G, C', 'C, G, F, C', 'C, Em, Am, G'],
    right: 0,
    why: 'Do is C, la is A (a minor chord), fa is F and sol is G. The progression is I, vi, IV, V.',
  },
  {
    ask: 'You are learning a new song by ear for your band. What should you do before playing along?',
    replies: ['Play along from the first note', 'Listen through and map the form with times', 'Write out the lyrics', 'Ask the singer to learn it first'],
    right: 1,
    why: 'Map the sections first: intro, verse, chorus and so on. Knowing the form makes everything else faster, and repeats mean less to learn.',
  },
  {
    ask: 'Your band is tuning. Your string and the keyboard A beat about three times a second. What do you do?',
    replies: ['Play louder', 'Stop and leave it', 'Tune the keyboard instead', 'Adjust until the beats slow and stop'],
    right: 3,
    why: 'Beats mean the pitches differ. Adjust your string until the wobble slows and disappears. A player usually cannot retune a piano or keyboard.',
  },
  {
    ask: 'At a choir audition you are handed a page. What do you do first with your minute?',
    replies: ['Start singing at once', 'Read the key signature and the time signature', 'Ask to change the tempo', 'Memorize the words'],
    right: 1,
    why: 'The key signature tells you where do is and the time signature tells you how to count. Then mark leaps, sing the tonic triad and begin.',
  },
  {
    ask: 'In a rehearsal you transcribe a bass line and one 4/4 measure holds only three quarter notes. What is wrong?',
    replies: ['The key is wrong', 'The tempo is too fast', 'The clef is wrong', 'A beat is missing'],
    right: 3,
    why: 'A 4/4 measure must hold four beats. Three quarter notes leave a beat unfilled, so add a note or a rest. Proofread every measure.',
  },
  {
    ask: 'At the end of your four-week ear-training project, how do you compare your results fairly?',
    replies: ['Retest with the same kind of test and new questions', 'Say it felt easier', 'Use the same twenty questions you saw before', 'Only count your best day'],
    right: 0,
    why: 'A fair retest uses the same kind of test with fresh questions, so you measure the skill and not your memory of the answers.',
  },
];
