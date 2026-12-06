// MUS 202 — Music History & World Music. Professor Callum Fairbrother, the Music
// Room, in the Great Theater. Four lessons and the final test; the shape of a
// lesson is written at the top of ./index.js. Stations: 0 the demonstration
// table, 1 the piano (Ravi), 2 the drum corner.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mus202-1',
    title: 'Music before 1750: chant to Bach',
    minutes: 13,
    goals: [
      'Describe chant, early polyphony, Renaissance and Baroque music',
      'Put the early eras and their main composers in order',
      'Hear the difference between one line, many lines and a bass with chords',
    ],
    steps: [
      {
        say: "Welcome to Music History. I'm Professor Fairbrother. You can read music already. Now learn where it came from, and why it sounds the way it does.",
        board: {
          title: 'MUS 202 · Lesson 1: Music before 1750',
          lines: [
            'About 900 to 1400: chant and the first harmony',
            'About 1400 to 1600: the Renaissance',
            'About 1600 to 1750: the Baroque',
            'Today: how one line became many',
          ],
        },
      },
      { say: 'A warning. History tidies things into eras with neat dates. Real music does not change on a Tuesday. Treat every date today as "around".' },
      {
        say: 'We begin with chant. For centuries in Europe, the music we know best was sung in churches and monasteries, by voices alone.',
        board: {
          title: 'Gregorian chant',
          lines: [
            'One melody, sung in unison: monophony',
            'No instruments, no chords, no regular beat',
            'Latin words, sung in churches and monasteries',
            'Named for Pope Gregory I, by tradition',
            'Neumes: small marks above the words, the first notation',
          ],
        },
      },
      { say: 'Around the year 1000, a monk named Guido of Arezzo drew lines to show how high each note was. That is the ancestor of your staff.' },
      { say: 'He also gave singers syllables for the notes: ut, re, mi, fa, sol, la. Those became the do-re-mi you learned in ear training.' },
      {
        check: {
          ask: 'Why was the staff such a big step for singers?',
          replies: [
            'It made chant louder in large churches',
            'A singer could learn a melody from the page without having heard it',
            'It let two voices sing together for the first time',
          ],
          right: 1,
          why: 'Before lines and syllables, a singer had to hear a chant from a teacher. With the staff, notes on a page told you the pitches. Music could travel by paper.',
        },
      },
      {
        say: 'Then someone added a second line. By about 1200, singers at Notre Dame cathedral in Paris were writing for two, three and even four voices.',
        board: {
          title: 'The first harmony',
          lines: [
            'Organum: a second voice added to a chant',
            'At first it moved in parallel, a fourth or fifth below',
            'Later the voices moved on their own: polyphony',
            'Notre Dame school, around 1200: Léonin and Pérotin',
          ],
        },
      },
      { say: 'Polyphony means many sounds. Each voice is its own melody. This idea will shape European music for the next five hundred years.' },
      {
        lab: {
          title: 'One line, two lines, many lines',
          at: 1,
          intro: 'Come to the piano. Ravi will play you four textures, from the oldest to the newest. Close your eyes and just listen.',
          steps: [
            {
              do: 'Hear a single slow line, like chant',
              see: 'Ravi plays one melody with the right hand, in a free, floating rhythm. There is no beat to tap your foot to. It feels calm, like a long breath.',
            },
            {
              do: 'Hear a second voice move in parallel',
              see: 'Now a second line follows the first, a fifth below, note for note. The sound is hollow and open, like old church music. Both voices rise and fall together.',
            },
            {
              do: 'Hear one melody enter again and again',
              ask: 'Ravi plays a short melody. Two bars later it starts again in a new voice, while the first goes on. What is this texture?',
              replies: ['Monophony: one line only', 'Imitative polyphony, a Renaissance style', 'A melody with strummed chords'],
              right: 1,
              why: 'The same melody enters one voice after another, and the lines overlap. That is imitation, the key technique of Josquin and Palestrina and the Renaissance.',
            },
            {
              do: 'Hear a Baroque bass line with chords',
              ask: 'Ravi plays a steady bass line, fills chords above it, and a melody floats on top. What does the keyboard do in this Baroque "continuo"?',
              replies: ['Plays only the melody', 'Plays the bass line and fills in chords above it', 'Keeps time without sounding any notes'],
              right: 1,
              why: 'In basso continuo, a cello and a keyboard share the bass line, and the keyboard player fills in chords above it. It was the engine room of almost all Baroque music.',
            },
          ],
          record: 'In your own words: how does the sound change from one line to the Baroque bass with chords?',
          after: 'In four short passages you heard about eight hundred years of European music.',
        },
      },
      {
        say: 'The Renaissance, roughly 1400 to 1600, is the golden age of voices. Four or five lines weave together, none more important than the rest.',
        board: {
          title: 'The Renaissance',
          lines: [
            'Imitation: each voice enters with the same tune',
            'Smooth, balanced lines; often sung without instruments',
            'Josquin des Prez (about 1450 to 1521)',
            'Palestrina (about 1525 to 1594)',
            'By 1501, music was printed in Venice',
          ],
        },
      },
      { say: 'Printing mattered. Once music could be copied by the hundred, a song written in one city could be sung in another within a year.' },
      {
        say: 'Around 1600 the mood changed. Composers wanted music that could act out feelings, and so the Baroque was born, along with opera.',
        board: {
          title: 'The Baroque, 1600 to 1750',
          lines: [
            'A melody on top, a bass line below, chords between',
            'Basso continuo: cello and harpsichord or organ',
            'Contrasts: loud and soft, solo and group',
            'Early opera: Monteverdi, L\'Orfeo (1607)',
            'Vivaldi, Handel, Bach',
          ],
        },
      },
      { say: 'Baroque keyboards could not change volume by touch. So composers switched between loud and soft in steps, called terraced dynamics.' },
      { say: 'Two giants were born in 1685: George Frideric Handel and Johann Sebastian Bach. Handel wrote for crowds. Bach wrote for church and craft.' },
      {
        check: {
          ask: 'A piece has a harpsichord playing a bass line with chords, a violin solo, and loud and soft in sudden steps. Which era?',
          replies: ['Medieval', 'Renaissance', 'Baroque', 'Romantic'],
          right: 2,
          why: 'Continuo plus terraced loud-soft contrast is Baroque. Medieval music had no continuo, the Renaissance blended voices evenly, and Romantic music built long crescendos.',
        },
      },
      { say: 'Handel\'s oratorio Messiah was first performed in Dublin in 1742. Bach spent his last twenty-seven years in Leipzig as a church music director.' },
      { say: 'Bach is famous for the fugue: one short theme chased through every voice. Each book of The Well-Tempered Clavier has a prelude and fugue in 24 keys.' },
      {
        solve: {
          title: 'Put them in order',
          prompt: 'Put these in order from earliest to latest and type the four letters: A. Bach\'s Brandenburg Concertos (1721). B. Gregorian chant. C. Josquin\'s motets. D. Notre Dame organum.',
          answer: 'BDCA',
          accept: ['B D C A', 'B, D, C, A', 'B-D-C-A'],
          hints: [
            'Chant is the oldest of the four, sung long before there were two voices.',
            'Organum came from adding a voice to chant, around 1200. Josquin is Renaissance, around 1500. Bach is last.',
          ],
          solution: 'Chant (B) came first, then Notre Dame organum around 1200 (D), then Josquin around 1500 (C), then Bach\'s Brandenburg Concertos in 1721 (A). The order is B, D, C, A.',
          after: 'Chant, organum, Josquin, Bach: roughly 900 years in four steps.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three textures of early music (one line, many equal lines, melody over bass) and one composer for each era.',
          example: 'Chant is one line. Renaissance polyphony is many equal lines, like Josquin. The Baroque is a melody over a bass with chords, like Bach.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Chant is one unaccompanied line; Guido of Arezzo\'s staff and syllables let singers learn music from the page.',
      'Polyphony began as a second voice added to chant, around 1200, and grew into the Renaissance weave of imitating voices.',
      'The Baroque, about 1600 to 1750, is melody over bass and chords, with opera, contrast and Bach and Handel.',
    ],
    words: [
      { term: 'monophony', means: 'music with one melody and nothing else' },
      { term: 'polyphony', means: 'music with several independent melodies at once' },
      { term: 'organum', means: 'the earliest harmony: a second voice added to a chant' },
      { term: 'imitation', means: 'a melody that enters again in another voice, one after another' },
      { term: 'basso continuo', means: 'the Baroque bass line and chords played by cello and keyboard' },
      { term: 'fugue', means: 'a piece built on one theme chased through every voice' },
    ],
    homework: {
      deed: 'Listen to chant, a Renaissance motet and a Bach fugue',
      how: 'Find a recording of chant, then of a Josquin motet, then of a Bach fugue. Give each about five minutes. Write one sentence for each saying how many lines you hear and whether you can find the beat.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mus202-2',
    title: 'Classical and Romantic: Mozart to Mahler',
    minutes: 13,
    goals: [
      'Describe the Classical style and sonata form',
      'Tell Classical and Romantic music apart by ear',
      'Place Haydn, Mozart, Beethoven and Mahler in order',
    ],
    steps: [
      {
        say: 'Last time we stopped at Bach. Today we cover about 160 years, from the elegant 1750s to the enormous symphonies of 1910.',
        board: {
          title: 'MUS 202 · Lesson 2: Classical and Romantic',
          lines: [
            'The Classical era: about 1750 to 1820',
            'The Romantic era: about 1820 to 1900',
            'Mozart, Beethoven, Chopin, Mahler',
            'Today: order and clarity, then feeling and size',
          ],
        },
      },
      { say: 'In the Classical era, composers wanted music that was clear, balanced and natural, like good conversation. Think of a tidy, well-lit room.' },
      {
        say: 'The big change was texture. Out went the Baroque web of equal lines. In came one clear melody with a simple accompaniment below.',
        board: {
          title: 'The Classical style',
          lines: [
            'A clear tune over simple chords: homophony',
            'Phrases of four bars that answer each other',
            'Alberti bass: a broken chord, low-high-middle-high',
            'Forms: sonata, symphony, string quartet',
            'Orchestra of about 30 to 40 players',
          ],
        },
      },
      { say: 'The great names are Joseph Haydn, born in 1732, Wolfgang Amadeus Mozart, born in 1756, and Ludwig van Beethoven, born in 1770.' },
      { say: 'Haydn wrote 104 symphonies, mostly while employed by a noble family. Mozart, from Salzburg, died in Vienna in 1791 at just thirty-five.' },
      { say: 'Mozart wrote over 600 works, among them operas like The Marriage of Figaro (1786). Notice that he wrote for the public stage as well as for nobles.' },
      {
        check: {
          ask: 'A piece has a plain tune in the right hand over a steady low-high-middle-high broken chord in the left. Which style?',
          replies: ['Baroque continuo', 'Renaissance imitation', 'Classical, with an Alberti bass', 'Gregorian chant'],
          right: 2,
          why: 'A broken-chord pattern under a simple tune is the Alberti bass, a hallmark of Classical piano music. Continuo and imitation use a very different texture.',
        },
      },
      {
        lab: {
          title: 'Classical against Romantic at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi has one melody ready, played two ways. Listen for what the left hand and the pedal are doing.',
          steps: [
            {
              do: 'Hear the tune with an Alberti bass',
              see: 'The left hand rocks in a light, even pattern, low-high-middle-high. The tune sits on top, neat and polite. It sounds clear and poised, like a Mozart sonata.',
            },
            {
              do: 'Hear a smooth crescendo, soft to loud',
              see: 'Ravi starts barely audible and leans into the keys until the room is full. A harpsichord could never do this. The piano\'s full name, pianoforte, means soft-loud.',
            },
            {
              do: 'Hear the tune, Romantic style',
              see: 'Now the left hand rolls over a wide span of low and high notes with the pedal down, and the sound blooms. The tune lingers on its high note, then hurries on.',
            },
            {
              do: 'Compare the two readings of the tune',
              ask: 'In the Romantic reading, Ravi lingers on the peak, then speeds up. What is this stretching of time called?',
              replies: ['Rubato', 'Alberti bass', 'A fugue', 'Terraced dynamics'],
              right: 0,
              why: 'Rubato means "robbed time": pulling and pushing the beat for expression. It is a Romantic habit, especially at the piano, and it works only against a steady underlying pulse.',
            },
          ],
          record: 'In your own words: how do the Classical and Romantic readings of the same tune feel different?',
          after: 'Same notes, different world. Classical music values poise, Romantic music values passion.',
        },
      },
      {
        say: 'The Classical masters loved forms, and the greatest was sonata form. It is a three-part story that organizes the first movement of most symphonies.',
        board: {
          title: 'Sonata form',
          lines: [
            'Exposition: two themes; the music moves to a new key',
            'Development: the themes are broken up and travel',
            'Recapitulation: both themes come home in the first key',
            'Often a short coda to finish',
          ],
        },
      },
      { say: 'Think of a hero story: set out, face trouble, return changed. The development is the trouble, with themes in unstable keys.' },
      { say: 'Haydn and Mozart gave this form its shape. A symphony usually has four movements: fast, slow, a dance, and a fast finale.' },
      { say: 'Beethoven grew up in the Classical style and then bent it. His Fifth Symphony premiered in 1808, and in his Ninth, in 1824, he added a chorus.' },
      {
        say: 'After him came the Romantics. They cared less about balance and more about emotion, nature, stories and the individual artist.',
        board: {
          title: 'The Romantic era',
          lines: [
            'Feeling first: long melodies, big climaxes',
            'Program music: music that tells a story (Berlioz, 1830)',
            'Songs and piano: Schubert, Chopin',
            'National pride: folk tunes in concert music',
            'A larger orchestra, 60 to 100 players or more',
          ],
        },
      },
      { say: 'Chopin (1810 to 1849) wrote almost only for piano. Schubert wrote about six hundred songs. Brahms and Tchaikovsky wrote symphonies.' },
      { say: 'Gustav Mahler (1860 to 1911) carried the Romantic symphony to its limit. His Eighth Symphony needed over a thousand performers at its 1910 premiere.' },
      {
        check: {
          ask: 'A symphony needs a huge orchestra, a story about a landscape, and sudden slowing and speeding for emotion. Which era?',
          replies: ['Baroque', 'Classical', 'Romantic', 'Renaissance'],
          right: 2,
          why: 'Big orchestra, storytelling and flexible time (rubato) are Romantic. Classical music kept to a smaller orchestra and a steady, balanced pulse.',
        },
      },
      {
        solve: {
          title: 'Which part of sonata form?',
          prompt: 'In a sonata-form movement, the first theme and the second theme both return, this time both in the home key. What is this section called? Type one word.',
          answer: 'recapitulation',
          accept: ['recap', 'the recapitulation'],
          hints: [
            'It comes after the development, which wanders through other keys.',
            'The word means "going over the main points again".',
          ],
          solution: 'The exposition presents the themes, the development shakes them up in other keys, and the recapitulation brings both themes back in the home key to finish the story.',
          after: 'The recapitulation is the homecoming. Listen for it in any Mozart symphony.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does Romantic music differ from Classical music?',
          look: ['feeling', 'emotion', 'orchestra', 'balance', 'rubato'],
          model: 'Classical music is clear and balanced, with a simple tune over simple chords. Romantic music puts feeling first, with long melodies, a larger orchestra, rubato and music that tells stories.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Classical music (about 1750 to 1820) is clear and balanced: a tune over simple chords, four-bar phrases and sonata form.',
      'Sonata form is exposition, development and recapitulation: themes presented, shaken up and brought home.',
      'Romantic music (about 1820 to 1900) puts feeling first, with bigger orchestras, rubato, songs, piano music and stories.',
    ],
    words: [
      { term: 'homophony', means: 'one melody with chords or accompaniment below it' },
      { term: 'Alberti bass', means: 'a broken-chord accompaniment, low-high-middle-high' },
      { term: 'sonata form', means: 'exposition, development, recapitulation: the classic first-movement shape' },
      { term: 'symphony', means: 'a large work for orchestra, usually in four movements' },
      { term: 'rubato', means: 'stretching and pushing the beat for expression' },
      { term: 'program music', means: 'instrumental music that tells a story or paints a scene' },
    ],
    homework: {
      deed: 'Hear a Mozart first movement and a Romantic work, and compare',
      how: 'Listen to the first movement of a Mozart symphony, then to a Chopin nocturne or a Mahler symphony movement. Write three differences you notice in texture, size and expression.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mus202-3',
    title: 'Blues, jazz, rock and hip-hop',
    minutes: 13,
    goals: [
      'Explain the 12-bar blues and blue notes',
      'Trace how blues grew into jazz, rock and hip-hop',
      'Feel the difference between swing, straight eighths and a backbeat',
    ],
    steps: [
      {
        say: 'Today we cover the century when American music took over the world. And it all starts with one form you can learn in five minutes.',
        board: {
          title: 'MUS 202 · Lesson 3: Blues to hip-hop',
          lines: [
            'Blues: from the South, around 1900',
            'Jazz: New Orleans and the big bands',
            'Rock and roll: the 1950s',
            'Hip-hop: the Bronx, the 1970s',
          ],
        },
      },
      { say: 'The blues came from African American communities in the American South in the late 1800s, grown from work songs, field hollers and spirituals.' },
      {
        say: 'The blues has a shape and a sound. The shape is twelve bars. The sound comes from notes that sit between the keys of a piano.',
        board: {
          title: 'The 12-bar blues (key of C)',
          lines: [
            'Bars 1 to 4:   C7   C7   C7   C7',
            'Bars 5 to 8:   F7   F7   C7   C7',
            'Bars 9 to 12:  G7   F7   C7   C7 (or G7)',
            'I, IV and V, all as dominant sevenths',
            'Blue notes: the lowered 3rd, 5th and 7th',
          ],
        },
      },
      { say: 'A blue note bends the third, fifth or seventh of the scale a little flat, so it sits in the cracks. Singers and guitarists bend into them.' },
      { say: 'Early stars of the blues include Bessie Smith and Robert Johnson. W. C. Handy published "St. Louis Blues" in 1914, and it was a hit.' },
      { say: 'Blues lyrics often say a line, repeat it, and answer it. That is the AAB pattern, and the call and response underneath comes from African music.' },
      {
        check: {
          ask: 'In a 12-bar blues in the key of G, which chord is played in bar 5, where the form moves to the IV?',
          replies: ['G7', 'D7', 'C7', 'F7'],
          right: 2,
          why: 'Bars 5 and 6 are the IV chord. In G, the IV is C, so bar 5 is C7. D is the V, and F is not in the key at all.',
        },
      },
      {
        say: 'In New Orleans around 1900, brass bands, blues and ragtime mixed into something new. Jazz was born, and its secret ingredient was improvisation.',
        board: {
          title: 'Jazz',
          lines: [
            'Improvisation: a soloist invents a melody on the chords',
            'Swing: a long-short, skipping feel in the eighths',
            'Louis Armstrong (1901 to 1971): a first great soloist',
            '1930s: swing big bands; 1940s: bebop (Charlie Parker)',
            '1959: Miles Davis, Kind of Blue',
          ],
        },
      },
      {
        check: {
          ask: 'A soloist plays a melody made up on the spot over the chords of a song. What is that called?',
          replies: ['Sampling', 'Improvisation', 'A backbeat', 'Rubato'],
          right: 1,
          why: 'Making up a melody over a chord pattern as you play is improvisation, the heart of jazz. Sampling reuses old recordings, and the backbeat is an accent on beats 2 and 4.',
        },
      },
      { say: 'In the 1940s, bebop players like Charlie Parker played faster and with richer chords. Jazz became music to listen to, not just to dance to.' },
      { say: 'Rock and roll arrived in the 1950s. It took the blues form, added country and gospel, plugged in an electric guitar and turned it up.' },
      {
        say: 'The beat changed too. The drummer hits the snare on beats two and four. That is the backbeat, and nearly all rock and pop still uses it.',
        board: {
          title: 'Rock and roll',
          lines: [
            'Backbeat: the snare on beats 2 and 4',
            'Electric guitar, bass, drums and a singer',
            'Chuck Berry, Elvis Presley, Little Richard',
            'The Beatles: American tour, 1964',
            'Many early songs are 12-bar blues',
          ],
        },
      },
      { say: 'Now go forward to the early 1970s. In the Bronx, in New York, DJs at block parties found a way to make the dancing last all night.' },
      {
        say: 'A DJ played the break, the short stretch of a record where only the drums played, and looped it with two copies of the same record.',
        board: {
          title: 'Hip-hop',
          lines: [
            'Started in the Bronx, early 1970s',
            'DJing: looping the break; DJ Kool Herc',
            'MCing: rhyming over the beat',
            'Breaking and graffiti: dance and visual art',
            'Sampling: reusing a bit of an old record',
          ],
        },
      },
      { say: 'A rapper is called an MC. By 1979, "Rapper\'s Delight" had carried hip-hop onto the radio, and by the 1980s samplers let producers build new beats.' },
      {
        lab: {
          title: 'Feel the groove at the drum corner',
          at: 2,
          intro: 'Come to the drum corner. Pick up a pair of sticks. We will tap four grooves, and I want you to feel the difference in your body.',
          steps: [
            {
              do: 'Tap straight eighth notes',
              see: 'Every tap is exactly the same length: ONE-and-TWO-and. It is square and even, like a march or a rock song.',
            },
            {
              do: 'Tap swung eighth notes',
              ask: 'Now the first tap of each pair is long and the second short, like a skip: LONG-short, LONG-short. What is this feel?',
              replies: ['A swing feel, as in jazz and blues', 'A march feel', 'A waltz feel'],
              right: 0,
              why: 'A long-short, skipping pair of eighths is swing. It is the feel of jazz and the blues shuffle. Straight eighths, all even, are the rock and march feel.',
            },
            {
              do: 'Hit the drum on 1 and 3, the snare on 2 and 4',
              ask: 'Which beats make the backbeat, the part you want to clap along with?',
              replies: ['Beats 1 and 3', 'Beats 2 and 4', 'Every beat the same'],
              right: 1,
              why: 'The backbeat falls on 2 and 4. It pulls your hands into clapping, and it gives rock, pop and soul their push.',
            },
            {
              do: 'Loop one bar of the beat again and again',
              see: 'Round and round, one bar of plain drums repeats. That is a break loop, and a DJ with two records could keep it going as long as the dancers wished.',
            },
          ],
          record: 'In your own words: how do swing and straight eighths feel different when you tap them?',
          after: 'Swing and backbeat, loops and samples: you now hold the rhythmic keys to a hundred years of popular music.',
        },
      },
      {
        solve: {
          title: 'Find the chord in bar 9',
          prompt: 'A 12-bar blues in the key of A has chords on bars 1 to 4 (I), 5 and 6 (IV), 7 and 8 (I), and bar 9 (V). What chord, as a letter name, is played in bar 9?',
          answer: 'E',
          accept: ['E7', 'e', 'e7', 'E dominant 7'],
          hints: [
            'Bar 9 is the V chord. Count five notes up the A major scale.',
            'A B C♯ D E: the fifth note is E. In a blues it is played as a dominant seventh.',
          ],
          solution: 'The V chord is built on the fifth note of the scale. In A the notes are A B C♯ D E, so V is E. In a blues it is a dominant seventh: E7.',
          after: 'E7. That chord leads the ear back home to A, and the form begins again.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how the blues turned into jazz, rock and hip-hop, and one musical idea each of them kept.',
          example: 'The blues gave jazz its blue notes and improvisation, rock its 12-bar form and its backbeat, and hip-hop its call and response and its rhythm.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The 12-bar blues uses the I, IV and V chords and blue notes, and it grew from African American music in the South around 1900.',
      'Jazz added improvisation and swing; rock and roll added electric guitar and the backbeat on 2 and 4.',
      'Hip-hop began in the Bronx in the early 1970s with DJs looping breaks, MCs rhyming and, later, sampling.',
    ],
    words: [
      { term: 'blue note', means: 'a lowered third, fifth or seventh that bends between keys' },
      { term: 'improvisation', means: 'making up music as it is played' },
      { term: 'swing', means: 'a long-short, skipping feel in paired eighth notes' },
      { term: 'backbeat', means: 'the strong accent on beats 2 and 4' },
      { term: 'break', means: 'the part of a record where only the drums play' },
      { term: 'sampling', means: 'reusing a piece of an older recording in a new track' },
    ],
    homework: {
      deed: 'Listen to one song from each style and tap the beat',
      how: 'Find one blues, one jazz, one rock and one hip-hop song. For each, clap along and write down: is the feel swung or straight, and where does the backbeat fall?',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mus202-4',
    title: 'Music of Africa, India, Indonesia and Latin America',
    minutes: 14,
    goals: [
      'Describe rhythm, raga, tala and gamelan in simple terms',
      'Hear how African rhythms traveled into Latin American music',
      'Clap a clave and a basic tala',
    ],
    steps: [
      {
        say: 'We have spent three lessons on Europe and America. Today we go around the world. First, a warning: no country, let alone a continent, has one music.',
        board: {
          title: 'MUS 202 · Lesson 4: Music of the world',
          lines: [
            'Africa: layered rhythm and call and response',
            'India: raga and tala',
            'Indonesia: gamelan',
            'Latin America: African roots meet Spanish and Portuguese',
          ],
        },
      },
      { say: 'Africa has 54 countries and over a thousand languages. So I will describe only some common traits, and you should hear them as examples, not rules.' },
      {
        say: 'Many West African traditions use layers of rhythm. Several drummers play different patterns at the same time, and the patterns fit together.',
        board: {
          title: 'West African rhythm',
          lines: [
            'Polyphony of rhythm: several patterns at once',
            'Call and response: a leader sings, the group answers',
            'A repeating bell pattern keeps everyone together',
            'Talking drum: pitch that copies the tones of speech',
            'Instruments: djembe, kora, mbira',
          ],
        },
      },
      { say: 'The kora is a 21-string harp-lute played by Mande musicians, called griots. The mbira has metal tines on a board, and the Shona of Zimbabwe play it.' },
      { say: 'Enslaved Africans carried these habits across the Atlantic. They are in the blues, in jazz and in much of Latin American music.' },
      {
        say: 'Now India. Indian classical music has two main traditions: Hindustani in the north and Carnatic in the south. Both rest on two ideas.',
        board: {
          title: 'Raga and tala',
          lines: [
            'Raga: a melodic framework of notes and typical phrases',
            'Each raga has a mood, and some a time of day',
            'Tala: a repeating cycle of beats',
            'Drone: the tanpura holds one pitch under everything',
            'Sitar, sarod, veena; tabla drums',
          ],
        },
      },
      { say: 'A raga is not a tune. It is more like a palette. The performer improvises within it, often opening with a slow alap that has no beat.' },
      {
        check: {
          ask: 'In Indian classical music, what is a tala?',
          replies: [
            'A melodic framework with a mood',
            'A repeating cycle of beats',
            'A string instrument with a long neck',
            'A held drone note',
          ],
          right: 1,
          why: 'A tala is a rhythmic cycle, such as the 16-beat teental. The raga is the melodic framework, the tanpura gives the drone, and the sitar is the instrument.',
        },
      },
      {
        say: 'Next, Indonesia. On Java and Bali the main ensemble is the gamelan: tuned bronze gongs and metal keys, plus drums, played by many people at once.',
        board: {
          title: 'Gamelan',
          lines: [
            'Bronze metallophones, gongs and drums',
            'Two tuning systems: slendro (5 tones) and pelog (7 tones)',
            'Big gong marks the end of each cycle',
            'In Bali, two players interlock fast, alternating notes',
            'Debussy heard gamelan in Paris in 1889',
          ],
        },
      },
      { say: 'Gamelan scales do not match a piano. Each ensemble is tuned as a set, and its notes do not fit our twelve. That is part of its glow.' },
      { say: 'Gamelan often accompanies dance and shadow puppet plays, and a big gong marks the end of a long cycle, like a full stop.' },
      {
        lab: {
          title: 'Clap the rhythms of three continents',
          at: 2,
          intro: 'Come to the drum corner. We will clap four patterns from Africa, Cuba and India. Keep a steady pulse with your foot throughout.',
          steps: [
            {
              do: 'Clap 3 + 3 + 2 over eight pulses',
              see: 'Clap the first, fourth and seventh of eight even pulses. It lurches pleasantly forward, never settling. This pattern, the tresillo, runs through Afro-Cuban, jazz and pop.',
            },
            {
              do: 'Clap the 3-2 son clave across two bars',
              ask: 'The 3-2 son clave has three claps in the first bar and two in the second. How many claps in one full pattern?',
              replies: ['Four', 'Five', 'Eight'],
              right: 1,
              why: 'Three plus two is five. The five claps are spread over two bars of four, and Cuban musicians build whole songs around this pattern.',
            },
            {
              do: 'Count 3 against 2',
              see: 'One hand taps three even notes while the other taps two over the same span. It feels odd at first, then locks in. West African music is full of such crossings.',
            },
            {
              do: 'Clap teental, 16 beats in four groups of four',
              ask: 'Teental has claps on beats 1, 5 and 13, and a wave of the hand instead of a clap. On which beat is the wave?',
              replies: ['Beat 3', 'Beat 9', 'Beat 16'],
              right: 1,
              why: 'The wave, called khali, falls on beat 9, the third group. Claps on 1, 5 and 13 and a wave on 9 are how a teental is kept. Ear and hand together learn it fast.',
            },
          ],
          record: 'In your own words: which of the four patterns was hardest to keep and why?',
          after: 'Four patterns, three continents. Many musicians spend years on a single one.',
        },
      },
      {
        say: 'Latin America is where three streams meet: African rhythm, Spanish and Portuguese melody and harmony, and the music of Indigenous peoples.',
        board: {
          title: 'Latin America',
          lines: [
            'Cuba: son and the clave, a root of New York salsa',
            'Brazil: samba and, in the late 1950s, bossa nova',
            'Argentina and Uruguay: the tango',
            'Mexico: the mariachi',
            'The Andes: panpipes and the charango',
          ],
        },
      },
      { say: 'Samba is carried by big drum sections at Carnival in Brazil, and the tango began in the ports of Buenos Aires and Montevideo in the late 1800s.' },
      { say: 'So when you hear a salsa band, you hear Cuban clave, Spanish song and African-rooted drums. Music history is a river with many branches.' },
      {
        check: {
          ask: 'Which pairing is right?',
          replies: [
            'Tango and Cuba',
            'Gamelan and the Andes',
            'Bossa nova and Brazil',
            'Teental and Indonesia',
          ],
          right: 2,
          why: 'Bossa nova came from Brazil in the late 1950s. The tango is from Argentina and Uruguay, gamelan is from Indonesia, and teental is an Indian tala.',
        },
      },
      {
        solve: {
          title: 'Count the beats of a tala',
          prompt: 'Teental has four groups of four beats. How many beats are in one full cycle?',
          answer: 16,
          unit: 'beats',
          hints: [
            'Multiply the number of groups by the beats in each group.',
            'Four groups times four beats.',
          ],
          solution: 'Four groups of four beats make 4 × 4 = 16 beats. The cycle begins again on a strong clap, the sam, which is beat 1.',
          after: 'Sixteen beats. Indian drummers feel that whole cycle at once.',
        },
      },
      {
        explain: {
          ask: 'In your own words: one thing music from Africa, India, Indonesia or Latin America does that most Western pop does not.',
          look: ['raga', 'tala', 'gamelan', 'clave', 'polyrhythm', 'improvis'],
          model: 'Indian music is built on a raga and a tala, with improvisation inside them. Gamelan uses gongs, interlocking parts and its own tunings. West African music layers rhythms. Latin music builds on a clave.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Many West African traditions layer rhythms and use call and response; those habits crossed the Atlantic into blues, jazz and Latin music.',
      'Indian classical music is built on raga (a melodic framework) and tala (a beat cycle), over a drone.',
      'Gamelan is an ensemble of tuned bronze gongs and keys; Latin American styles grow from African, European and Indigenous roots.',
    ],
    words: [
      { term: 'polyrhythm', means: 'two or more different rhythms played at once' },
      { term: 'raga', means: 'an Indian melodic framework of notes, phrases and mood' },
      { term: 'tala', means: 'an Indian cycle of beats, such as teental with 16' },
      { term: 'drone', means: 'a note held under the music, like the tanpura\'s' },
      { term: 'gamelan', means: 'an Indonesian ensemble of tuned bronze gongs and keys' },
      { term: 'clave', means: 'a repeating five-stroke rhythm pattern, the heart of Cuban music' },
    ],
    homework: {
      deed: 'Hear four world traditions and clap one pattern',
      how: 'Find a recording each of West African drumming, a sitar raga, a Balinese gamelan and a Cuban son. Write one sentence on each. Then clap the 3-2 clave along to the Cuban one.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mus202-5',
    title: 'Name That Era: Listening Like a Detective',
    minutes: 13,
    goals: [
      'Narrow a piece to its era using five clues',
      'Say how sure you are, and what would change your mind',
      'Spot old styles written in a later century',
    ],
    steps: [
      {
        say: "Welcome to Unit 2, Practice. Unit 1 gave you the map of the eras. Now we make you fast with it, on harder material.",
        board: {
          title: 'MUS 202 · Lesson 5: Name that era',
          lines: [
            'Five clues, not a composer\'s name',
            'Narrow the era first, then the style',
            'Say how sure you are',
            'Today: a worked case, four clips, one trap',
          ],
        },
      },
      { say: 'A listener who can say "probably Baroque, and here is why" is useful at any concert, in any classroom, and on any radio show.' },
      {
        say: 'Here is the method. You do not need to know the piece. You collect clues from five places and see which era they agree on.',
        board: {
          title: 'The five clues',
          lines: [
            'Texture: one line, equal voices, or melody over chords',
            'Instruments: voices, harpsichord, piano, a big orchestra',
            'Beat: free, steady drive, or swung with a backbeat',
            'Harmony: bare and old-sounding, or rich and moving',
            'Dynamics: stepped, balanced, or sweeping',
          ],
        },
      },
      { say: 'Start with texture, because it is quickest. One unaccompanied line points to chant. Several equal voices weaving together point to the Renaissance.' },
      { say: 'A melody on top, a steady bass and chords beneath point to the Baroque or later. Then instruments and loudness decide which.' },
      {
        say: 'Here are the fingerprints from Unit 1, gathered on one board. Copy it. They are clues, not proofs, and I will show you why in a minute.',
        board: {
          title: 'Era fingerprints',
          lines: [
            'Chant: one line, no beat, Latin words',
            'Renaissance: equal voices entering one after another',
            'Baroque: continuo, loud and soft in steps',
            'Classical: light chords, Alberti bass, tidy phrases',
            'Romantic: big orchestra, bending tempo, sweeping swells',
          ],
        },
      },
      { say: 'A worked case. A radio plays a harpsichord, a cello on the bass line and a violin melody. The volume jumps up and down in steps. Let me reason aloud.' },
      {
        say: 'Two clues agree, so I can be fairly sure. Always state the clues, the verdict and how sure you are.',
        board: {
          title: 'Worked case',
          lines: [
            'Clue 1: harpsichord and cello on the bass = continuo',
            'Clue 2: loud and soft change in steps = terraced',
            'Verdict: Baroque, probably 1600 to 1750',
            'Confidence: fairly high, since two clues agree',
          ],
        },
      },
      {
        check: {
          ask: 'A small orchestra plays tidy four-bar phrases over a light broken-chord left hand. The mood is polite and clear. Most likely era?',
          replies: ['Baroque', 'Classical', 'Romantic'],
          right: 1,
          why: 'Tidy phrases, light chords and a broken-chord accompaniment are Classical, the style of Haydn and Mozart. Baroque has a continuo, and Romantic music swells and stretches.',
        },
      },
      { say: 'Now the trap. Some composers write in an old style on purpose. Prokofiev\'s Classical Symphony, from around 1917, sounds like Haydn but is modern.' },
      {
        say: 'So a clue gives you the style, and the style is not always the date. Keep a list of the mistakes people really make.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Naming a composer instead of narrowing the era',
            'Trusting one clue (a piano can play any era)',
            'Forgetting revivals: an old style with a new date',
            'Leaving out "probably"',
          ],
        },
      },
      {
        lab: {
          title: 'Four mystery clips at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play four short clips with no titles. For each, pick the era from the clues. Say your reasons to yourself.',
          steps: [
            {
              do: 'Hear Clip A',
              ask: 'The left hand plays low, high, middle, high over and over. The right hand sings a light tune in neat pairs of phrases. Which era?',
              replies: ['Baroque', 'Classical', 'Romantic'],
              right: 1,
              why: 'Low-high-middle-high is the Alberti bass, a Classical habit. Add the neat paired phrases and light touch and the verdict is Classical.',
            },
            {
              do: 'Hear Clip B',
              ask: 'A steady walking bass with a chord on each beat, an ornamented tune, and a sudden drop in volume with no gradual fade. Which era?',
              replies: ['Renaissance', 'Baroque', 'Romantic'],
              right: 1,
              why: 'A walking bass with chords is continuo style, and the sudden drop is a terraced dynamic. Both are Baroque clues, so the two agree.',
            },
            {
              do: 'Hear Clip C',
              ask: 'Wide arpeggios sweep across the keys under a singing tune. The tempo stretches at the climax, and the pedal blurs the chords. Which era?',
              replies: ['Classical', 'Baroque', 'Romantic'],
              right: 2,
              why: 'Sweeping arpeggios, pedal and a stretched tempo are Romantic clues. A Baroque harpsichord has no pedal swell, and Classical music stays more neat and light.',
            },
            {
              do: 'Hear Clip D',
              ask: 'Long-short swung eighths, a bent third and a steady walking bass. This is not European concert music. What fits best?',
              replies: ['Jazz or blues', 'Gregorian chant', 'Renaissance motet'],
              right: 0,
              why: 'Swung eighths, blue notes and a walking bass belong to jazz and blues. Your five clues work outside the concert hall too.',
            },
          ],
          record: 'In your own words: which clip took the most thought, and which clue settled it?',
          after: 'Four clips, four verdicts, and you never needed a composer\'s name. That is the skill.',
        },
      },
      { say: 'Checking your own work is part of the method. Ask which clue would change your mind. If one clue contradicts the rest, listen again before you decide.' },
      {
        check: {
          ask: 'A piece sounds like Haydn, but the program says 1917. What is the best conclusion?',
          replies: [
            'The program must be wrong',
            'A modern composer may have written in a Classical style on purpose',
            'Classical music started in 1917',
          ],
          right: 1,
          why: 'Composers sometimes imitate older styles, as Prokofiev did. When style and date disagree, trust the date for when it was written and the style for how it sounds.',
        },
      },
      {
        solve: {
          title: 'How long did their lives overlap?',
          prompt: 'Mozart lived from 1756 to 1791. Beethoven was born in 1770. For how many years were both alive?',
          answer: 21,
          unit: 'years',
          hints: [
            'Both were alive from the later birth year to the earlier death year.',
            'Subtract Beethoven\'s birth year from Mozart\'s death year.',
          ],
          solution: 'Both were alive from 1770, when Beethoven was born, until 1791, when Mozart died. 1791 − 1770 = 21 years.',
          after: 'Dates like these stop you putting two composers in the wrong era.',
        },
      },
      { say: 'Last, put it into words. A short ear report is how critics, teachers and radio hosts pass on what they hear. Use the desk.' },
      {
        code: {
          title: 'An ear report',
          kind: 'write',
          prompt: 'Write an ear report of 35 to 90 words on a piece with a harpsichord, a steady bass with chords and sudden loud-soft changes. Name the era, give two clues and say how sure you are.',
          starter: 'It sounds old.',
          tests: [
            { name: 'Names the era: Baroque', uses: 'Baroque', flags: 'i' },
            { name: 'Gives at least two clues', count: 'harpsichord|bass|continuo|chords|sudden|steps|terrac', min: 2, flags: 'i' },
            { name: 'Says how sure you are', uses: 'probably|likely|fairly sure|pretty sure|confident|not certain', flags: 'i' },
            { name: '35 to 90 words', words: [35, 90] },
          ],
          hints: [
            'Open with the era: "This sounds Baroque…" and then give your reasons.',
            'Name two clues from the board, such as the harpsichord with a steady bass, and the sudden loud-soft changes.',
          ],
          solution: 'This sounds Baroque, probably from the early 1700s. A harpsichord plays a steady bass line with a chord on each beat, and the loud and soft change in sudden steps instead of gradually. Those two clues agree, so I am fairly sure.',
          review: 'Look for a stated verdict, two real clues from the fingerprints, and an honest word of confidence. A composer\'s name is not needed.',
          after: 'Verdict, clues, confidence. That three-part report works on any piece you hear.',
        },
      },
      { note: { prompt: 'Write your own five-clue checklist in your words, plus the one mistake you are most likely to make.', example: 'Texture, instruments, beat, harmony, dynamics. I might trust a piano as proof of the era, when a piano plays anything.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Date a piece by five clues: texture, instruments, beat, harmony and dynamics. Narrow the era first.',
      'State your clues, your verdict and how sure you are. When clues disagree, listen again.',
      'A style is not always a date: composers sometimes imitate older music on purpose.',
    ],
    words: [
      { term: 'clue', means: 'a sound that points to an era, such as a continuo or a swell' },
      { term: 'Alberti bass', means: 'a broken-chord left hand, low-high-middle-high, common in the Classical era' },
      { term: 'terraced dynamics', means: 'loud and soft changed in steps rather than gradually' },
      { term: 'revival', means: 'a later composer writing in an older style on purpose' },
      { term: 'confidence', means: 'how sure you are, said plainly: probably, fairly sure, not certain' },
    ],
    homework: {
      deed: 'Date three pieces by ear and check yourself',
      how: '1. Ask a friend or use a shuffle to pick three pieces you do not know, and do not look at titles. 2. For each, listen for two minutes and jot the five clues. 3. Write your verdict (era or style) and how sure you are. 4. Then look up the real date and mark yourself. 5. Keep the page, and write one line on the clue that fooled you, if any.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mus202-6',
    title: 'Reading Forms: Timing a Piece Bar by Bar',
    minutes: 13,
    goals: [
      'Turn a tempo and a bar count into seconds',
      'Place a moment of a piece inside its form',
      'Make a timed listening map of a song or a movement',
    ],
    steps: [
      {
        say: "Today's skill is simple and surprisingly useful: turning a form into minutes and seconds. Radio hosts, teachers and critics do this constantly.",
        board: {
          title: 'MUS 202 · Lesson 6: Reading forms',
          lines: [
            'A bar lasts: beats per bar × seconds per beat',
            'Seconds per beat = 60 ÷ beats per minute',
            'Sections add up to a timed map',
            'Today: blues, song form and sonata form',
          ],
        },
      },
      { say: 'Start with the clock. Tempo is beats per minute. At 60 beats a minute, one beat lasts exactly one second. At 120, each beat lasts half a second.' },
      {
        say: 'A worked case. A 12-bar blues in 4/4 at 120 beats per minute. Each bar has four beats, so each bar lasts two seconds.',
        board: {
          title: 'Worked case: 12-bar blues at 120',
          lines: [
            'One beat = 60 ÷ 120 = 0.5 seconds',
            'One bar = 4 × 0.5 = 2 seconds',
            'One chorus = 12 × 2 = 24 seconds',
            'Five choruses = 120 seconds = 2 minutes',
          ],
        },
      },
      { say: 'Start the clock on the first beat of the first bar. A count-in is not part of the music, and counting it makes every later time a few seconds late.' },
      { say: 'Notice I counted the repeats. Players of a blues often take several choruses, one per soloist. Forgetting repeats is the commonest timing mistake.' },
      {
        solve: {
          title: 'One chorus at a slower tempo',
          prompt: 'A 12-bar blues in 4/4 plays at 90 beats per minute. How many seconds does one chorus last? Round to the nearest second.',
          answer: 32,
          tolerance: 0.5,
          unit: 'seconds',
          hints: [
            'One beat lasts 60 ÷ 90 of a second, about 0.667. A bar has four beats.',
            'A bar is about 2.67 seconds. Multiply by the 12 bars.',
          ],
          solution: 'One beat = 60 ÷ 90 = 0.667 s. One bar = 4 × 0.667 = 2.667 s. Twelve bars = 12 × 2.667 = 32 seconds.',
          after: 'Slower tempo, longer chorus. The same sum works for any song.',
        },
      },
      {
        say: 'Now a second form you will meet in jazz and old pop songs. It is the 32-bar song form, called AABA. Each letter is an 8-bar section.',
        board: {
          title: '32-bar song form, AABA',
          lines: [
            'A: the main tune (8 bars)',
            'A: the same tune again (8 bars)',
            'B: the bridge, a contrast (8 bars)',
            'A: the tune comes home (8 bars)',
          ],
        },
      },
      {
        check: {
          ask: 'In an AABA song, which section is the contrast, and how many bars of the 32 does the main tune take in all?',
          replies: [
            'The bridge; 24 bars of A',
            'The first A; 16 bars of A',
            'The bridge; 8 bars of A',
          ],
          right: 0,
          why: 'The B section is the bridge. The A tune appears three times, 3 × 8 = 24 bars, and the bridge takes the other 8.',
        },
      },
      { say: 'This form fills a huge part of the repertoire. Gershwin\'s I Got Rhythm is a famous AABA, and jazz players have built thousands of tunes over it.' },
      {
        solve: {
          title: 'Four choruses of a standard',
          prompt: 'A 32-bar standard in 4/4 at 120 beats per minute is played four times through. How many seconds is that in all?',
          answer: 256,
          unit: 'seconds',
          hints: [
            'At 120, each 4/4 bar lasts 2 seconds. One chorus is 32 bars.',
            'One chorus is 64 seconds. Multiply by four.',
          ],
          solution: 'Each bar = 2 s. One chorus = 32 × 2 = 64 s. Four choruses = 4 × 64 = 256 s, which is 4 minutes 16 seconds.',
          after: 'Now you can plan a set list or a radio slot to the second.',
        },
      },
      { say: 'Live music drifts. Players speed up and slow down, so a form-to-seconds sum is an estimate. The real recording is the final judge.' },
      {
        say: 'One more form, from Lesson 2: sonata form. Here is a typical map with timestamps. It is typical, not any real piece.',
        board: {
          title: 'A typical sonata-form map',
          lines: [
            '0:00 Exposition: theme 1 home, theme 2 in a new key',
            '3:00 Development: themes travel through many keys',
            '5:00 Recapitulation: both themes return in the home key',
            '8:00 Coda: a short ending',
          ],
        },
      },
      {
        check: {
          ask: 'On that map, at 6:10 you hear the second theme again, and it is now in the home key. Which section are you in?',
          replies: ['The exposition', 'The development', 'The recapitulation'],
          right: 2,
          why: 'Both themes returning in the home key is the recapitulation. In the exposition the second theme sits in a new key.',
        },
      },
      { say: 'A timed map like this is called a listening map. You write the time, then the section, then one thing you hear. Let us build one at the table.' },
      {
        lab: {
          title: 'Build a listening map',
          at: 0,
          intro: 'Come to the demonstration table. We will map a short blues recording with a stopwatch and a pencil, the way a radio producer does.',
          steps: [
            {
              do: 'Start the stopwatch with the first beat',
              see: 'You tap the stopwatch as the band counts in. Starting on the first beat, not on the count-in, keeps every later time honest.',
            },
            {
              do: 'Write a time at each change',
              see: 'Every time something changes, you write the clock time: 0:00 the band, 0:24 a new chorus, 0:48 the singer enters. Each line is a time and a few words.',
            },
            {
              do: 'Check your times against the bar sum',
              ask: 'The tempo is 120 and each chorus has 12 bars of 4/4. If a chorus starts at 0:24, when does the next start?',
              replies: ['0:36', '0:48', '1:00'],
              right: 1,
              why: 'One chorus lasts 24 seconds at 120, so the next begins at 0:24 + 0:24 = 0:48. If your map disagrees, you either missed a bar or the band drifted.',
            },
            {
              do: 'Label the form beside your times',
              see: 'You write a letter beside each stretch: chorus 1, chorus 2, solo. Now the page shows both when and what, and anyone could follow it while listening.',
            },
          ],
          record: 'In your own words: why check a stopwatch map against the bar sum?',
          after: 'A timed map shows a piece\'s structure at a glance. You will use it for your project.',
        },
      },
      { say: 'A listening map is a working tool. Teachers hand them out, radio producers cue from them, and critics use them to say exactly where something happens.' },
      { say: 'To check your work, add the section lengths. The total must equal the piece\'s length. If not, you dropped a repeat or misheard a downbeat.' },
      { note: { prompt: 'Write the three steps of making a listening map, in your own words.', example: 'Start the clock on beat one, write a time at every change, then check the times against bars times seconds per bar.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Seconds per beat = 60 ÷ tempo. A bar lasts its beats times that, and a form lasts its bars times a bar.',
      'A 12-bar blues has 12 bars; AABA has four 8-bar sections; sonata form has exposition, development, recapitulation and a coda.',
      'Make a listening map: a timestamp, a section label and one thing you hear. Check the times against the bar sum.',
    ],
    words: [
      { term: 'tempo', means: 'how fast the beat goes, measured in beats per minute' },
      { term: 'bar', means: 'one measure; in 4/4 it holds four beats' },
      { term: 'chorus', means: 'one full pass through a repeating form, such as 12 blues bars' },
      { term: 'AABA', means: 'a 32-bar song form of main tune twice, a bridge, and the tune again' },
      { term: 'listening map', means: 'a timed outline of a piece: times, sections and what you hear' },
    ],
    homework: {
      deed: 'Make a timed listening map of one song or movement',
      how: '1. Pick a song or short piece of three to six minutes. 2. Play it with the player\'s clock visible, or a phone stopwatch. 3. Write at least six lines: a time, a section label (intro, verse, chorus, solo, bridge) and one thing you hear. 4. Add the lengths of your sections and check they equal the piece\'s length. 5. Save the page or photograph it.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mus202-7',
    title: 'Family Trees: How One Style Grows from Another',
    minutes: 13,
    goals: [
      'Trace a style back two steps to its roots',
      'Order key recordings from blues to hip-hop',
      'Hear a shared rhythm in different styles',
    ],
    steps: [
      {
        say: 'Styles do not appear from nowhere. Each one grows out of others. Today we practice tracing a family tree, the way a music writer or a DJ does.',
        board: {
          title: 'MUS 202 · Lesson 7: Family trees',
          lines: [
            'Every style has parents',
            'Trace: roots, then the style, then its children',
            'Use dates and recordings as evidence',
            'Today: blues to rock, funk to hip-hop',
          ],
        },
      },
      { say: 'In Unit 1 you met each style. Now we connect them. A tree is only as good as its evidence, so each branch gets a recording and a date.' },
      {
        say: 'The roots first. African rhythm, call and response, church hymns and work songs met in the American South and became the blues, around 1900.',
        board: {
          title: 'The tree, in dates (about)',
          lines: [
            'Roots: West African rhythm, hymns, field songs',
            '1900s: blues in the Deep South',
            '1910s: jazz in New Orleans',
            '1950s: rock and roll, from blues, gospel and country',
            '1970s: hip-hop, from funk and soul breaks',
          ],
        },
      },
      { say: 'A worked case. Elvis Presley\'s That\'s All Right was recorded in 1954. It was a cover of a blues song by Arthur Crudup, from 1946.' },
      {
        say: 'So one rock and roll record has a blues parent, eight years older. That is a branch with evidence: two recordings, two dates, one line between them.',
        board: {
          title: 'Worked branch',
          lines: [
            'Parent: Arthur Crudup, That\'s All Right (1946)',
            'Child: Elvis Presley, same song (1954)',
            'Link: a blues song sped up with guitar and slapback',
            'Lesson: rock and roll grew out of blues',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair is a parent and a child?',
          replies: [
            'Hip-hop (1970s) and Gregorian chant',
            'Blues (1900s) and rock and roll (1950s)',
            'Gamelan and the tango',
          ],
          right: 1,
          why: 'Rock and roll grew directly from blues, with gospel and country. The other pairs have no family line between them.',
        },
      },
      { say: 'Influence is not copying. Musicians listen, absorb and change what they hear. Name the parent without claiming the child is a copy of it.' },
      { say: 'Another branch. In 1973 DJ Kool Herc played records at a Bronx party and looped the drum breaks, the drums-only parts, so dancers kept going.' },
      { say: 'Breaks came from funk and soul records, such as James Brown\'s. Hip-hop DJs and producers then reused those sounds. This is called sampling.' },
      {
        solve: {
          title: 'Order the family tree',
          prompt: 'Order from earliest to latest and type the five letters. A. The Sugarhill Gang, Rapper\'s Delight (1979). B. Bessie Smith, Downhearted Blues (1923). C. Louis Armstrong\'s Hot Five recordings (1925 to 1928). D. Chuck Berry, Maybellene (1955). E. James Brown, Cold Sweat (1967).',
          answer: 'BCDEA',
          accept: ['B C D E A', 'B, C, D, E, A', 'B-C-D-E-A'],
          hints: [
            'Blues and early jazz are the oldest. Bessie Smith is before Armstrong\'s Hot Five by a couple of years.',
            'After the jazz comes 1955, then 1967, and the 1979 hip-hop record is last.',
          ],
          solution: 'B 1923, C 1925 to 1928, D 1955, E 1967, A 1979. The order is B, C, D, E, A.',
          after: 'Fifty-six years from a blues record to a rap hit, one branch at a time.',
        },
      },
      { say: 'The tree is not a single line. Rock and roll had several parents at once: blues, gospel, country and rhythm and blues.' },
      { say: 'Another habit: say who is who. A recording has a performer, a writer and a date, and the performer is not always the writer.' },
      {
        say: 'Now a thread you can hear. A rhythm can travel through a whole family. Many musicians hear the Bo Diddley beat as the 3-2 clave under another name.',
        board: {
          title: 'One rhythm, many styles',
          lines: [
            'Clave: five strokes over two bars (Cuba)',
            'Bo Diddley beat: five strokes, "shave and a haircut"',
            'Backbeat: snare on beats 2 and 4 (rock, soul)',
            'Break: a looped drum pattern (hip-hop)',
          ],
        },
      },
      {
        lab: {
          title: 'Hear a rhythm travel',
          at: 2,
          intro: 'Come to the drum corner. We will clap and tap one rhythm family as it moves from Cuba to rock to hip-hop.',
          steps: [
            {
              do: 'Clap the 3+3+2 tresillo over eight pulses',
              see: 'Clap the first, fourth and seventh pulses. It leans forward, uneven but steady. This pattern runs through Cuban music and into jazz and pop.',
            },
            {
              do: 'Play the Bo Diddley pattern',
              see: 'Tap the five strokes of "shave and a haircut" and leave a pause where "two bits" would go. Many musicians hear it as the same pattern as the 3-2 clave, and it drove a lot of 1950s rock.',
            },
            {
              do: 'Add a snare on the backbeat',
              ask: 'Under a steady four-beat pulse, a rock drummer hits the snare. On which beats?',
              replies: ['1 and 3', '2 and 4', 'Only beat 1'],
              right: 1,
              why: 'The backbeat falls on beats 2 and 4. It is the heart of rock, soul and funk, and the offbeat accent makes people move.',
            },
            {
              do: 'Loop a one-bar break',
              ask: 'A DJ loops one bar of drums with the kick on beat 1 and the snare on 2 and 4. What makes the loop work for dancers?',
              replies: ['It changes every bar', 'The pattern repeats exactly, so the groove never breaks', 'It has no beat'],
              right: 1,
              why: 'A break works because it repeats exactly. The steady loop gives dancers a groove they can count on, which is why Herc extended it.',
            },
          ],
          record: 'In your own words: which two styles share a rhythm, and what is the rhythm?',
          after: 'One pulse, many families. You just clapped a thread from Havana to the Bronx.',
        },
      },
      {
        say: 'To check a family tree, ask three questions. Is the older thing really older? Can I hear the link? Did the artist say so, or did I guess?',
        board: {
          title: 'Check a branch',
          lines: [
            'Is the parent really older? Check the dates',
            'Can I hear the shared feature? Name it',
            'Is it documented, or my guess? Say which',
            'Credit the parent when you tell the story',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says hip-hop came only from rock and nothing else. What is the best reply?',
          replies: [
            'Agreed, rock is the only parent',
            'Not quite: funk and soul breaks, and records DJs looped, were central',
            'Hip-hop has no ancestors',
          ],
          right: 1,
          why: 'Hip-hop grew from funk and soul breaks, DJs and MCs in the Bronx. Name the evidence, such as the looped break, rather than saying it came from nowhere.',
        },
      },
      { note: { prompt: 'Draw or write one family branch from memory: a parent, a child, their dates and the feature that links them.', example: 'Blues (1900s) to rock and roll (1950s): the 12-bar form and the backbeat link them.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A family tree needs evidence: two recordings, two dates and a feature you can hear in both.',
      'Blues grew from African rhythm and church song; rock and roll from blues, gospel and country; hip-hop from funk and soul breaks.',
      'Rhythms travel: the clave, the Bo Diddley beat, the backbeat and the looped break are one family of ideas.',
    ],
    words: [
      { term: 'cover', means: 'a new recording of a song someone else recorded first' },
      { term: 'sample', means: 'a piece of an old recording reused inside a new one' },
      { term: 'break', means: 'a short drum-only stretch of a record that DJs loop' },
      { term: 'backbeat', means: 'the snare accent on beats 2 and 4' },
      { term: 'tresillo', means: 'a 3+3+2 rhythm over eight pulses' },
    ],
    homework: {
      deed: 'Trace one song back two steps with dates',
      how: '1. Pick a song you like. 2. Find out one song it was based on, covered, sampled or influenced by (the song\'s Wikipedia page or the artist\'s interviews usually say). 3. Then find that song\'s own influence. 4. Write the chain with a date for each, and the feature you can hear in both. 5. Mark which links are documented and which are your guess.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mus202-8',
    title: 'Comparing Traditions Fairly and Precisely',
    minutes: 14,
    goals: [
      'Compare two musical traditions using specific features',
      'Use the numbers of pitch and cycles correctly',
      'Avoid stereotypes when you write about world music',
    ],
    steps: [
      {
        say: 'Writing about the world\'s music is a real skill. Done badly, it becomes lazy stereotype. Done well, it is specific, fair and respectful.',
        board: {
          title: 'MUS 202 · Lesson 8: Comparing fairly',
          lines: [
            'Name the tradition, not just a continent',
            'Compare on the same feature each time',
            'Judge by its own rules and purpose',
            'Use numbers where they exist',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening phrase is the most precise?',
          replies: [
            'African music sounds like drums',
            'Mbira music of the Shona in Zimbabwe',
            'Music from over there',
          ],
          right: 1,
          why: 'It names the instrument, the people and the place. The others are vague or false: Africa has many traditions, and many do not center on drums.',
        },
      },
      { say: 'Start with precision. "African music" covers a whole continent. "Mbira music of the Shona in Zimbabwe" tells the reader exactly what you mean.' },
      { say: 'Here is how the feature approach sounds. Both mark time in cycles, but gamelan\'s ends with a big gong, and a tala is kept by drummers and hand claps.' },
      {
        say: 'Next, choose the feature you compare. If you compare a raga with a symphony, say what you compare: how the melody is organized, how time is kept.',
        board: {
          title: 'Fair comparison',
          lines: [
            'Pick one feature: pitch, time, form or ensemble',
            'Describe each tradition on it in plain words',
            'Say how each fits its own purpose',
            'Do not rank them. Say what is different',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the fairest comparison?',
          replies: [
            'Gamelan is out of tune compared with a piano',
            'Gamelan is tuned as a set to its own scales, not to a piano\'s twelve notes',
            'Piano music is more advanced than gamelan',
          ],
          right: 1,
          why: 'The fair sentence describes gamelan by its own tuning. Calling it out of tune judges it by a piano\'s rules, and calling one more advanced is a ranking, not a comparison.',
        },
      },
      { say: 'Ask of any music: who is it for, and when is it played? A dance, a prayer, a day\'s work and a concert each shape what the music needs to do.' },
      { say: 'Now numbers. Two kinds matter. First, pitch. The standard A is 440 vibrations a second, and each octave up doubles it.' },
      {
        say: 'Cents measure small pitch distances. An octave is 1200 cents, and on a piano each semitone is exactly 100 cents. Gamelan and others use other steps.',
        board: {
          title: 'Pitch numbers',
          lines: [
            'A above middle C: 440 Hz. An octave up doubles it',
            'Octave = 1200 cents. Piano semitone = 100 cents',
            'Perfect fifth on a piano = 7 semitones = 700 cents',
            'Slendro: about 5 steps per octave, roughly 240 cents each',
          ],
        },
      },
      {
        solve: {
          title: 'The octave above',
          prompt: 'The standard A is 440 vibrations a second. What is the frequency of the A one octave above?',
          answer: 880,
          unit: 'Hz',
          hints: ['An octave up doubles the frequency.', 'Two times 440.'],
          solution: 'Each octave doubles the frequency, so one octave above 440 Hz is 2 × 440 = 880 Hz.',
          after: 'Doubling per octave is true in every tuning system.',
        },
      },
      {
        solve: {
          title: 'Equal steps of a five-note scale',
          prompt: 'A scale divides the 1200-cent octave into five equal steps, as slendro is often idealized. How many cents is each step?',
          answer: 240,
          unit: 'cents',
          hints: ['Divide the octave by the number of steps.', '1200 ÷ 5.'],
          solution: '1200 cents ÷ 5 steps = 240 cents a step. Real gamelan sets vary a little, so 240 is an ideal, not a rule.',
          after: 'Piano steps are 100 cents, so slendro steps sound wider, which is part of its sound.',
        },
      },
      { say: 'The second kind of number is the beat cycle. Indian talas count in fixed groups. Teental has 16 beats, jhaptal 10, ektal 12 and rupak 7.' },
      {
        solve: {
          title: 'How long is a cycle?',
          prompt: 'A drummer keeps jhaptal, which has 10 beats, at 120 beats per minute. How many seconds does one full cycle take?',
          answer: 5,
          unit: 'seconds',
          hints: [
            'At 120 beats a minute, each beat lasts half a second.',
            'Ten beats at half a second each.',
          ],
          solution: 'Each beat = 60 ÷ 120 = 0.5 s. A cycle of ten beats = 10 × 0.5 = 5 seconds.',
          after: 'A cycle length like this is how you plan a performance or a class.',
        },
      },
      { say: 'Tala cycles are not always even. Rupak has 7 beats grouped 3 + 2 + 2. Jhaptal has 10, grouped 2 + 3 + 2 + 3. Players feel the groups.' },
      {
        say: 'Last, mistakes. Writers fall into these traps, often without meaning harm. Let us name them so you can catch them in your own drafts.',
        board: {
          title: 'Traps to avoid',
          lines: [
            'Words like primitive, exotic or strange',
            'Treating a whole continent as one music',
            'Judging by Western rules (out of tune, no harmony)',
            'Ignoring purpose: dance, prayer, work, celebration',
            'Forgetting living musicians: it is not only history',
          ],
        },
      },
      {
        lab: {
          title: 'Hear tuning and pitch up close',
          at: 0,
          intro: 'Come to the demonstration table. The tuning fork is here. We will use it to hear how pitch numbers work, one cycle at a time.',
          steps: [
            {
              do: 'Strike the 440 fork and touch its stem to the table',
              see: 'A clear steady A rings, and the whole table hums. That is 440 vibrations every second, and the wood carries them.',
            },
            {
              do: 'Hum the octave below',
              ask: 'You hum the A an octave below the fork. What frequency are you matching?',
              replies: ['220 Hz', '330 Hz', '880 Hz'],
              right: 0,
              why: 'Going down an octave halves the frequency: 440 ÷ 2 = 220 Hz. Going up an octave doubles it to 880.',
            },
            {
              do: 'Compare a piano A with the fork',
              see: 'You play the piano\'s A beside the fork. They match, which is why orchestras tune to it. In some other traditions the reference note is chosen by the ensemble.',
            },
            {
              do: 'Hear two notes 100 cents apart',
              ask: 'A semitone on the piano is 100 cents. How many cents are two semitones, a whole step?',
              replies: ['100', '200', '1200'],
              right: 1,
              why: 'Two semitones are 2 × 100 = 200 cents. Twelve of them make 1200 cents, the octave.',
            },
          ],
          record: 'In your own words: why is it unfair to call another tuning out of tune?',
          after: 'A tuning is a choice of steps. Different traditions chose differently.',
        },
      },
      { say: 'One more mark of respect: credit performers by name, and prefer recordings that come from the people whose music it is.' },
      { say: 'Time to practice the writing itself. Here is a task like a real program note or school report: compare two traditions in one short paragraph.' },
      {
        code: {
          title: 'A fair comparison paragraph',
          kind: 'write',
          prompt: 'In 50 to 110 words, compare gamelan with Hindustani classical music on one feature: how each organizes time or pitch. Name both, say what is different, and avoid words like primitive, exotic or strange.',
          starter: 'Gamelan is exotic and strange.',
          tests: [
            { name: 'Names gamelan', uses: 'gamelan', flags: 'i' },
            { name: 'Names Hindustani or Indian classical music', uses: 'Hindustani|Indian', flags: 'i' },
            { name: 'Names a feature: tuning, tala, raga, cycle or gong', uses: 'tuning|tala|raga|cycle|gong|scale', flags: 'i' },
            { name: 'Uses no loaded words', lacks: 'primitive|exotic|strange|weird|backward', flags: 'i' },
            { name: '50 to 110 words', words: [50, 110] },
          ],
          hints: [
            'Pick one feature, such as how time is organized, and describe each tradition on it.',
            'Gamelan has a big gong that ends a long cycle. Hindustani music has a tala, a repeating beat cycle such as teental with 16 beats.',
          ],
          solution: 'Both gamelan and Hindustani classical music organize time in repeating cycles, but they do it differently. In gamelan, a big gong marks the end of a long cycle while many players interlock their parts. In Hindustani music, a tala such as teental with 16 beats is kept by a tabla player while a soloist improvises inside a raga. In each case the cycle gives the music its shape.',
          review: 'Look for two named traditions, one specific shared feature, a stated difference and no ranking or loaded words.',
          after: 'Specific, fair, and nothing ranked. Anyone reading that learns something true.',
        },
      },
      { explain: { ask: 'Explain in your own words why you should name a tradition and not just a continent when you write about music.', look: ['specific', 'continent', 'tradition', 'stereotype', 'different'], model: 'A continent holds many traditions. Naming one, like the mbira music of the Shona, is accurate and avoids stereotypes. It shows you know what you are talking about.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Name the tradition, pick one feature, and compare on it without ranking.',
      'Pitch numbers: octave up doubles a frequency, octave is 1200 cents, piano semitone is 100. Cycle length is beats times seconds per beat.',
      'Avoid loaded words and Western yardsticks. Judge each music by its own purpose and tuning.',
    ],
    words: [
      { term: 'frequency', means: 'how many vibrations a second a sound has, measured in hertz (Hz)' },
      { term: 'cent', means: 'one hundredth of a piano semitone; an octave is 1200 cents' },
      { term: 'slendro', means: 'a five-note gamelan tuning with roughly equal steps' },
      { term: 'cycle', means: 'a repeating span of beats, such as a tala' },
      { term: 'stereotype', means: 'a lazy, overgeneral picture of a whole people or music' },
    ],
    homework: {
      deed: 'Write a fair comparison of two traditions on one feature',
      how: '1. Choose two named traditions (for example Hindustani classical, gamelan, Shona mbira music, Cuban son, Mande kora music). 2. Listen to one example of each, such as on Smithsonian Folkways. 3. Pick one feature, and write 80 to 120 words comparing them on it. 4. Check your draft for loaded words and rewrite them. 5. Keep the page and the names of the recordings you used.',
      link: 'https://folkways.si.edu',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mus202-9',
    title: 'Program Notes: Writing for a Concert Audience',
    minutes: 14,
    goals: [
      'Write a short program note that tells an audience what to hear',
      'Use only facts you can source, and credit your sources',
      'Hand the work over with a clear cover email',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Each lesson is a real task from people who work in music. First: the writer of the concert program notes.',
        board: {
          title: 'MUS 202 · Lesson 9: Program notes',
          lines: [
            'The job: tell the audience what to listen for',
            'The tools: a template, a score, a reliable source',
            'The rule: every fact traceable',
            'The handoff: the note plus a short email',
          ],
        },
      },
      { say: 'The case. Dana manages a community orchestra. She writes: "Saturday opens with Beethoven\'s Fifth. Can you write 100 words for the program?"' },
      { say: 'Your tools are ordinary: a Google Docs or Word template, the score on a free site such as IMSLP, and a reliable reference from your library.' },
      {
        say: 'A good note has four parts. Most are only a sentence long, and the whole thing fits on half a page.',
        board: {
          title: 'Anatomy of a program note',
          lines: [
            'Hook: what to listen for, in the first sentence',
            'Context: who, when and why it matters',
            'Guide: two or three moments to hear',
            'Close: a line that sends them into the music',
          ],
        },
      },
      {
        say: 'Here are the facts for the Fifth, from standard sources. We will use only these. Copy them to your notes.',
        board: {
          title: 'Facts: Beethoven, Symphony No. 5',
          lines: [
            'Symphony No. 5 in C minor, Op. 67',
            'First performed in Vienna on December 22, 1808',
            'Opening motif: three short notes, then one long',
            'Four movements, about 30 to 35 minutes',
            'Starts in C minor, ends in C major',
          ],
        },
      },
      { say: 'Every date, name and number in a program must come from a source you can point to. If you cannot confirm a fact, cut it or say "about".' },
      {
        check: {
          ask: 'Which opening sentence works best in a program note?',
          replies: [
            'Beethoven was a genius who wrote this masterpiece.',
            'Listen for four notes, three short, one long. The first movement grows from them.',
            'This symphony is very famous, and everyone knows it.',
          ],
          right: 1,
          why: 'It tells the audience exactly what to listen for. The other two are praise and filler, and a listener learns nothing from them.',
        },
      },
      { say: 'Write for someone who has never read music. "A short, hammering motif" explains itself. Any technical word needs its meaning in the same sentence.' },
      {
        say: 'Programs follow a house style. Ask for the orchestra\'s style sheet, and when there is none, keep these habits.',
        board: {
          title: 'Style habits',
          lines: [
            'Full title the first time: Symphony No. 5 in C minor, Op. 67',
            'Composer\'s name, and dates, once',
            'Present tense for what we hear: "the horns enter"',
            'Keep sources in your own file, not in the program',
          ],
        },
      },
      { say: 'An ethics point. Never copy another writer\'s program notes. They are copyrighted. Write from your own listening and your own sources.' },
      {
        check: {
          ask: 'A website says the opening motif is "fate knocking at the door", but you cannot trace who first said it. What do you do?',
          replies: [
            'Print it as a fact, since everyone says it',
            'Call it a famous story, or leave it out',
            'Invent a source so it looks solid',
          ],
          right: 1,
          why: 'The story comes from an early biographer and historians doubt it. If you cannot verify it, frame it as a story or cut it. Never invent a source.',
        },
      },
      {
        solve: {
          title: 'The word budget',
          prompt: 'The program page has 450 words. The soloists\' and sponsors\' notes use 90. The rest is split equally among three pieces. How many words does each piece get?',
          answer: 120,
          unit: 'words',
          hints: ['Subtract what the other notes use from the page.', '450 − 90 = 360. Divide by three pieces.'],
          solution: '450 − 90 = 360 words left. 360 ÷ 3 = 120 words for each piece.',
          after: 'Knowing your limit before you write saves a painful cut later.',
        },
      },
      { say: 'Read your draft aloud. If you run out of breath in a sentence, cut it in two. Then check each fact one more time against your sources.' },
      { say: 'Beginners often write what the music is like, and forget when to hear it. Name a moment: the first notes, the return of the theme, the final chord.' },
      {
        code: {
          title: 'The note for Dana',
          kind: 'write',
          prompt: 'Write a program note of 70 to 120 words for Beethoven\'s Fifth, using only the facts on the board. Tell the audience what to listen for, and avoid empty praise.',
          starter: 'Beethoven was a genius and this is his masterpiece.',
          tests: [
            { name: 'Gives the first-performance year, 1808', uses: '1808' },
            { name: 'Tells the audience what to listen for', uses: 'listen', flags: 'i' },
            { name: 'Mentions the four-note opening', uses: 'four[- ]note|three short|short.*long|four notes', flags: 'i' },
            { name: 'Has no empty praise', lacks: 'genius|masterpiece|amazing|incredible|greatest', flags: 'i' },
            { name: '70 to 120 words', words: [70, 120] },
          ],
          hints: [
            'Open with what to listen for: the opening notes, three short and one long.',
            'Add the context, Vienna in 1808, and one moment to hear: it begins in C minor and ends in C major.',
          ],
          solution: 'Beethoven\'s Symphony No. 5 in C minor, Op. 67, was first performed in Vienna in 1808. Listen for the opening: three short notes and one long one. Beethoven builds much of the first movement from those four notes, tossing them between the strings and the winds. Then follow the symphony\'s journey. It begins in the stormy key of C minor and, three movements later, ends in a blaze of C major. Hear the mood turn from struggle to triumph.',
          review: 'Look for a concrete listening cue, one or two true facts from the board, plain language and no empty praise.',
          after: 'That is a real program note. An audience member could follow it with the music playing.',
        },
      },
      { say: 'The handoff matters as much as the writing. Dana is busy, so send the note with a short email that says what is attached and what you checked.' },
      {
        code: {
          title: 'The cover email',
          kind: 'write',
          prompt: 'Write a short email to Dana of 40 to 90 words. Say the note is attached, give its word count, say what you checked, and end with one question.',
          starter: 'Here you go.',
          tests: [
            { name: 'Says the note is attached', uses: 'attached', flags: 'i' },
            { name: 'Gives a word count', uses: 'words', flags: 'i' },
            { name: 'Says what you checked', uses: 'checked|verified|confirmed', flags: 'i' },
            { name: 'Ends with a question', uses: '\\?' },
            { name: '40 to 90 words', words: [40, 90] },
          ],
          hints: ['Start with Hi Dana, and say the note is attached.', 'Mention the length, what you verified (such as the date) and ask whether she wants movement times added.'],
          solution: 'Hi Dana, attached is the program note for Beethoven\'s Fifth. It is 96 words, inside your limit of 120. I checked the premiere date and the opus number against two sources, and I wrote the note in my own words. Would you like the movement times added too? Thanks, Sam',
          after: 'Short, specific and with a clear next step. Managers love that email.',
        },
      },
      { note: { prompt: 'Write the four parts of a program note, and the one rule about facts, in your own words.', example: 'Hook, context, guide and close. Every fact must come from a source I can point to.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A program note tells an audience what to hear: a hook, context, a guide to two or three moments and a closing line.',
      'Use only facts you can source, never copy another writer\'s notes, and write for someone who cannot read music.',
      'Hand it over with a short email: what is attached, the length, what you checked and one question.',
    ],
    words: [
      { term: 'program note', means: 'a short piece of writing in a concert program about a piece of music' },
      { term: 'motif', means: 'a short musical idea that returns and is developed' },
      { term: 'opus', means: 'a composer\'s numbered work, abbreviated Op.' },
      { term: 'style sheet', means: 'a list of an organization\'s writing rules, such as how to format titles' },
      { term: 'score', means: 'the written music for all the parts of a piece' },
    ],
    homework: {
      deed: 'Write a 100-word program note for a piece and hand it to someone',
      how: '1. Choose a piece you can listen to several times. 2. Find three facts (composer, date, one story) and confirm each in two sources, writing the sources in your own file. 3. Write a note of 100 to 120 words: a hook, context, two moments to hear and a close. 4. Read it aloud and fix any sentence you stumble on. 5. Give it to a friend or family member with a two-line cover note, and ask whether they would know what to listen for.',
      link: 'https://imslp.org',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mus202-10',
    title: 'Teaching It: A Music Class Lesson Plan',
    minutes: 14,
    goals: [
      'Write a lesson objective a teacher can actually check',
      'Plan a 30-minute lesson with times that add up',
      'Lead a call-and-response and fix a rushing group',
    ],
    steps: [
      {
        say: 'Next job: the music teacher. Whether it is a school, an after-school program or a community class, teachers plan on paper first.',
        board: {
          title: 'MUS 202 · Lesson 10: Teaching it',
          lines: [
            'The job: turn what you know into a class',
            'The tool: a lesson plan on one page',
            'The test: can a student show it?',
            'The handoff: a plan someone else could teach',
          ],
        },
      },
      { say: 'The case. Ms. Okoye teaches fifth grade. She has 30 minutes on Friday and wants her class to learn where the blues came from and to play with it.' },
      { say: 'Her tools: a one-page lesson plan, a few recordings, the classroom drums and rhythm sticks, and the national standards for arts education.' },
      {
        say: 'Every lesson plan has the same bones. Learn them once and you can plan almost anything.',
        board: {
          title: 'A one-page lesson plan',
          lines: [
            'Objective: what students will be able to do',
            'Materials: what you need in the room',
            'Warm-up, then the main activity',
            'Check: how you know they got it',
            'Closing: tie it together in two minutes',
          ],
        },
      },
      { say: 'Start with the objective, and use a verb you can see. "Clap the answer phrase" can be checked. "Appreciate the blues" cannot be seen.' },
      {
        check: {
          ask: 'Which objective can a teacher check in the room?',
          replies: [
            'Students will understand the blues',
            'Students will appreciate African American music',
            'Students will clap a four-beat answer to a call on cue',
          ],
          right: 2,
          why: 'Clapping on cue is a thing you can watch and hear. "Understand" and "appreciate" are goals you cannot observe, so rewrite them with a visible verb.',
        },
      },
      {
        say: 'The national arts standards describe four things students do in music. A good plan touches at least two of them.',
        board: {
          title: 'Four artistic processes',
          lines: [
            'Creating: making up music',
            'Performing: playing and singing it',
            'Responding: listening and describing',
            'Connecting: linking music to history and life',
          ],
        },
      },
      { say: 'In Ms. Okoye\'s plan, clapping is Performing, listening to a blues record is Responding, and the story of its history is Connecting.' },
      { say: 'Next, time. Write minutes beside every part, and leave a small buffer. Everything takes longer with twenty-five ten-year-olds.' },
      {
        solve: {
          title: 'Finish the timing',
          prompt: 'A 30-minute plan has a 5-minute warm-up, 8 minutes of listening, 10 minutes of clapping and a 4-minute check. How many minutes remain for the closing?',
          answer: 3,
          unit: 'minutes',
          hints: ['Add up the four parts first.', '5 + 8 + 10 + 4 = 27. Subtract from 30.'],
          solution: '5 + 8 + 10 + 4 = 27 minutes. 30 − 27 = 3 minutes for the closing.',
          after: 'A closing of three minutes is tight but workable. Many teachers shave the listening instead.',
        },
      },
      { say: 'Call and response is the best tool here. You clap a short phrase, the class answers. It teaches the beat and echoes how the blues began.' },
      {
        say: 'Care is part of the craft. Ask yourself these questions before the bell, not after.',
        board: {
          title: 'Classroom care',
          lines: [
            'Noise: agree a stop signal before anyone plays',
            'Instruments: one each, and wipe shared sticks',
            'Recordings: ask your school about use rights',
            'Respect: tell where the music comes from',
          ],
        },
      },
      { say: 'Name the African American communities the blues came from, and treat spirituals and sacred music with care. Invite local musicians if you can.' },
      {
        lab: {
          title: 'Lead a class at the drum corner',
          at: 2,
          intro: 'Come to the drum corner. Pretend a fifth-grade class sits in front of you with rhythm sticks. You are the teacher. Lead them through it.',
          steps: [
            {
              do: 'Give a clear count-in',
              see: 'You say one, two, ready, go and clap the pulse. The class starts together because the count told them the speed and the exact moment.',
            },
            {
              do: 'Model a two-bar pattern, then ask for an echo',
              see: 'You clap the call and they echo it back. A few come in late. You model it again more slowly. Showing first, then asking for the echo, is the order that works.',
            },
            {
              do: 'Half the class speeds up',
              ask: 'The clapping rushes ahead of the pulse. What is the best first move?',
              replies: ['Shout over them', 'Pat the pulse softly together, then restart the pattern', 'Speed up to match them'],
              right: 1,
              why: 'Patting the pulse together resets everyone to the same beat without scolding. Shouting adds noise, and speeding up rewards the rushing.',
            },
            {
              do: 'Hand the call to a student',
              ask: 'You let a student lead the call while you walk to the back of the room. What does that do?',
              replies: ['Wastes class time', 'Hides who knows the pattern', 'Gives the student ownership and lets you listen from the back'],
              right: 2,
              why: 'A student leader gets ownership, and from the back you hear the whole class and who needs help. It is a standard technique.',
            },
          ],
          record: 'In your own words: how did you fix the rushing, and why does it work?',
          after: 'That is real teaching, and the skills carry to any group.',
        },
      },
      {
        check: {
          ask: 'Which is the fastest way to check that a whole class learned the answer phrase?',
          replies: [
            'Ask whether everyone understands',
            'Hear each row clap it while you listen for who is off',
            'Give a written test next week',
          ],
          right: 1,
          why: 'Hearing each row gives you an answer in seconds, and you can fix it right away. "Does everyone understand" gets nods from students who do not.',
        },
      },
      { say: 'Afterward, jot two lines: what worked and what to change. Teachers who do this get better every week. Then send the plan to the department head.' },
      {
        code: {
          title: 'One checkable objective',
          kind: 'write',
          prompt: 'Write one objective beginning "By the end of the lesson, students will be able to…" using a visible verb. Keep it to one or two sentences, and avoid understand or appreciate.',
          starter: 'Students will appreciate the blues.',
          tests: [
            { name: 'Uses the form "students will be able to"', uses: 'students will be able to', flags: 'i' },
            { name: 'Uses a visible verb such as clap, name, sing, play or identify', uses: '\\b(clap|name|identify|echo|sing|play|point|describe|count|perform)\\b', flags: 'i' },
            { name: 'Avoids understand and appreciate', lacks: 'understand|appreciate|know about|learn about', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: '12 to 40 words', words: [12, 40] },
          ],
          hints: ['Use the opening words exactly, then a verb you could watch.', 'Try clap, name or sing, and say what: a call-and-response pattern or two instruments.'],
          solution: 'By the end of the lesson, students will be able to clap the answer to a four-beat call and name two instruments in a blues band.',
          review: 'Look for a verb a teacher could observe, a clear object and a short sentence.',
          after: 'That objective can be checked in the room, which is exactly the point.',
        },
      },
      { note: { prompt: 'Write the parts of a lesson plan, and one way to check understanding quickly, in your own words.', example: 'Objective, materials, warm-up, main activity, check and closing. Have each row clap the phrase while I listen.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A lesson plan has an objective, materials, warm-up, main activity, check and closing, with minutes beside each part.',
      'Write objectives with a verb you can observe, and check understanding by hearing students do it.',
      'Call and response teaches the beat; reset a rushing group by patting the pulse together, and credit where the music comes from.',
    ],
    words: [
      { term: 'objective', means: 'what students will be able to do by the end of a lesson' },
      { term: 'lesson plan', means: 'a one-page outline of a class, with times, activities and a check' },
      { term: 'call and response', means: 'a leader gives a phrase and the group answers it' },
      { term: 'standards', means: 'shared goals for what students learn, such as the national arts standards' },
      { term: 'check for understanding', means: 'a quick way to see whether the class got it' },
    ],
    homework: {
      deed: 'Plan a 20-minute music lesson and teach it to one person',
      how: '1. Choose one idea from this class, such as the 12-bar blues or the clave. 2. Write a one-page plan with an objective, materials, warm-up, main activity, check and closing, and minutes beside each part that add to 20. 3. Teach it to a friend or family member, using a count-in and a call and response. 4. Afterward write two lines on what worked and what you would change. 5. Keep the plan and the two lines.',
      link: 'https://www.nationalartsstandards.org',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mus202-11',
    title: 'Rights, Credit and Sampling: Whose Music Is It?',
    minutes: 14,
    goals: [
      'Tell the composition from the sound recording and who owns each',
      'Count the permissions a project needs',
      'Ask for permission in writing, and credit properly',
    ],
    steps: [
      {
        say: 'Anyone who uses music in a podcast, a video or a classroom meets one question sooner or later: whose music is it? Today is about that.',
        board: {
          title: 'MUS 202 · Lesson 11: Rights and credit',
          lines: [
            'The job: use music legally and respectfully',
            'The tools: a rights sheet and a permission email',
            'The rule: ask first, in writing',
            'I am a teacher, not a lawyer',
          ],
        },
      },
      { say: 'The case. Lena makes a podcast about history. She wants a Chopin nocturne under her intro and a five-second clip from a hip-hop record in the middle.' },
      {
        say: 'First idea. Every recorded song is really two things with two possible owners. Learn to separate them.',
        board: {
          title: 'Two rights in one song',
          lines: [
            'Composition: the notes and words; the writer or publisher',
            'Sound recording: one performance; the performer or label',
            'Two clocks, two owners',
            'You may need permission from both',
          ],
        },
      },
      {
        check: {
          ask: 'Lena uses a 2019 pianist\'s recording of a Chopin nocturne. What is still protected?',
          replies: [
            'Both the composition and the recording',
            'Only the recording',
            'Neither one',
          ],
          right: 1,
          why: 'Chopin died in 1849, so his composition is in the public domain. A 2019 recording is a new performance with its own protection.',
        },
      },
      { say: 'Public domain means no one owns the rights any more. In the U.S. the cutoff for published works moves forward each January 1, so check this year.' },
      { say: 'So Lena can use the Chopin notes freely. For the recording she can ask the pianist, or use a public-domain recording from a site such as Musopen.' },
      {
        say: 'Different uses need different permission. This board lists the common ones in the U.S. Copy it.',
        board: {
          title: 'Which license for which use',
          lines: [
            'Public performance: venues pay ASCAP, BMI, SESAC or GMR',
            'A cover recording for release: a mechanical license',
            'Music in a video or an ad: sync plus master licenses',
            'Free options: public domain, Creative Commons, music libraries',
          ],
        },
      },
      {
        check: {
          ask: 'Lena wants to put a current pop song\'s original recording under her video. How many permissions does she need?',
          replies: [
            'None, if she credits the artist',
            'One, from the artist alone',
            'Two: the song\'s owner and the recording\'s owner',
            'Three, one for each band member',
          ],
          right: 2,
          why: 'Using the original recording in a video takes a sync license for the composition and a master license for the recording. Credit alone is not permission.',
        },
      },
      { say: 'People say a short clip is fair use. Fair use is a defense a court weighs afterward, not a permission slip. Five seconds is not automatically safe.' },
      {
        say: 'Sampling is the same law with an artistic history. Producers clear their samples or get sued, and many credit and pay the musicians they sample.',
        board: {
          title: 'Credit and respect',
          lines: [
            'Name the writer and the performer, exactly as asked',
            'Sampled? Clear it, credit it, pay it',
            'World music: name the tradition and the musicians',
            'Some sacred music is not for sharing: ask the community',
          ],
        },
      },
      {
        solve: {
          title: 'Count the permissions',
          prompt: 'Lena uses three tracks. 1: a friend plays a Chopin nocturne live and records it for her. 2: the original recording of a 2018 song. 3: a track under a Creative Commons license that allows reuse with credit. How many permissions must she ask for?',
          answer: 3,
          unit: 'permissions',
          hints: [
            'Track 1 needs the friend\'s okay for the recording only. Track 2 needs two.',
            'Track 3 needs no request, only credit. Add: 1 + 2 + 0.',
          ],
          solution: 'Track 1: Chopin is public domain, so only the friend\'s OK for the recording, 1. Track 2: composition and recording, 2. Track 3: the license already grants permission, 0, but she must credit. Total 3.',
          after: 'Three requests, and one credit line. Lena can plan her week around that.',
        },
      },
      { say: 'Keep a rights sheet: a row per track with title, composer, performer, owners, what you asked, the date and the answer. It saves you later.' },
      { say: 'Ask early. Replies can take days or weeks, and many labels and publishers have a licensing office or an online form for exactly this.' },
      { say: 'Credit lines should be exact. Write the title, the writer, the performer and the license, in the form the owner asks for.' },
      { say: 'And remember the limits of this lesson. For a project with real money or a big audience, ask a music lawyer or the label\'s licensing office.' },
      {
        code: {
          title: 'A permission request',
          kind: 'write',
          prompt: 'Write a polite email of 50 to 120 words asking a pianist for permission to use her recording of a nocturne in a podcast intro. Say how it will be used, for how long, and how you will credit her.',
          starter: 'Can I use your song?',
          tests: [
            { name: 'Names the podcast', uses: 'podcast', flags: 'i' },
            { name: 'Says how long it will be used', uses: 'seconds|minute|minutes', flags: 'i' },
            { name: 'Offers credit', uses: 'credit', flags: 'i' },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: '50 to 120 words', words: [50, 120] },
          ],
          hints: ['Introduce yourself and the podcast, and name the recording.', 'Say it would be about 30 seconds under the intro, and that you will credit her by name in the show notes.'],
          solution: 'Dear Ms. Alvarez, I host a small history podcast called Long Ago. I would love to use about 30 seconds of your recording of Chopin\'s Nocturne in E-flat in the show\'s intro, once in each episode. I would credit you by name in the show notes and on air. Please let me know whether you would permit this and whether there is a fee. Thank you for considering it.',
          review: 'Look for a clear request, the use and its length, a credit offer, a question about terms and a courteous close.',
          after: 'Clear, polite and specific. Keep a copy of any reply in your rights sheet.',
        },
      },
      { note: { prompt: 'In your own words: the two rights in a recorded song and what public domain means for each.', example: 'The composition and the recording are separate. An old composition can be public domain, while a new recording of it is still protected.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A recorded song has two rights, the composition and the sound recording, and each can have a different owner.',
      'Public domain frees old works, but a new recording of one is still protected. Credit is not permission, and fair use is no permission slip.',
      'Ask in writing, say the use and the length, credit exactly, and keep a rights sheet. For big projects, ask a music lawyer.',
    ],
    words: [
      { term: 'composition', means: 'the notes and words of a song, owned by its writer or publisher' },
      { term: 'sound recording', means: 'one particular recorded performance, owned by its performer or label' },
      { term: 'public domain', means: 'works no one owns any more, free for anyone to use' },
      { term: 'sync license', means: 'permission to use a composition in a video or ad' },
      { term: 'sample', means: 'a clip of an existing recording reused in a new one' },
    ],
    homework: {
      deed: 'Make a rights sheet for five tracks and draft one permission email',
      how: '1. Choose five tracks you might use in a project. 2. In a spreadsheet, make columns for title, composer, performer, who owns the composition, who owns the recording, license and credit line. 3. Fill in what you can find from the track pages, liner notes or the Copyright Office\'s public records. 4. Write a draft permission email for one track, using the model from class. 5. Keep the sheet and the draft; do not send anything unless you really plan to use the music.',
      link: 'https://www.copyright.gov',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mus202-12',
    title: 'Programming a Radio Hour: The Run Sheet',
    minutes: 14,
    goals: [
      'Build a timed run sheet for a one-hour music show',
      'Order tracks so they flow and tell a story',
      'Write a short talk break that adds something true',
    ],
    steps: [
      {
        say: 'Last job of the unit: deciding what plays and when. That is a radio programmer, podcast producer or playlist editor, and the tool is a run sheet.',
        board: {
          title: 'MUS 202 · Lesson 12: The run sheet',
          lines: [
            'The job: fill an hour so it flows and finishes on time',
            'The tool: a run sheet in a spreadsheet',
            'The craft: order, timing and talk breaks',
            'The handoff: the sheet and a short email',
          ],
        },
      },
      { say: 'The case. Marcus runs a campus radio station. He asks for a one-hour Sunday show called From Chant to Hip-Hop, with a short talk break between tracks.' },
      { say: 'Your tools: a spreadsheet, the station\'s music library, a stopwatch and its music log, since stations report plays so artists get paid.' },
      {
        say: 'A run sheet is a plan, in order, to the second. It lets a stranger run your show if you are sick.',
        board: {
          title: 'Run sheet columns',
          lines: [
            'Start time (clock time or minutes into the hour)',
            'Item: a track, a talk break or the station ID',
            'Length (minutes and seconds)',
            'Artist, title and year',
            'Notes: how it begins and ends',
          ],
        },
      },
      { say: 'U.S. broadcast stations must identify themselves at the top of the hour, with call letters and city. Check your station\'s rules for the wording.' },
      {
        check: {
          ask: 'What does a U.S. broadcast station put at the top of the hour?',
          replies: ['A station identification', 'A long guitar solo', 'A few seconds of silence'],
          right: 0,
          why: 'A legal station ID, with call letters and city, goes at the top of the hour. A run sheet reserves that slot first.',
        },
      },
      { say: 'Next, timing. Add up everything, and leave a margin of a minute or two. Talk breaks run long, and it is safer to be short than late.' },
      {
        solve: {
          title: 'How much is left to fill?',
          prompt: 'The hour is 60 minutes. Eight tracks total 42 minutes 30 seconds. Five talk breaks last 90 seconds each. The news and ID block is 5 minutes. How many minutes remain unfilled?',
          answer: 5,
          unit: 'minutes',
          hints: ['Five breaks at 90 seconds is 7 minutes 30 seconds.', '60 − 42.5 − 7.5 − 5 = 5.'],
          solution: 'Talk breaks: 5 × 90 s = 7:30. Total used: 42:30 + 7:30 + 5:00 = 55:00. 60:00 − 55:00 = 5 minutes left.',
          after: 'Five minutes is a good margin. Many producers keep an extra short track in reserve.',
        },
      },
      {
        say: 'Order matters. Neighboring tracks should share something, so the listener feels a path and not a shuffle. Here are four ways.',
        board: {
          title: 'Ways to connect two tracks',
          lines: [
            'Tempo: the same, or double or half',
            'Key: closely related keys sit well together',
            'Sound: the same instrument or voice',
            'Story: a parent followed by its child',
          ],
        },
      },
      {
        check: {
          ask: 'Which order best tells the story from early music to hip-hop?',
          replies: [
            'Rapper\'s Delight, chant, Bessie Smith, Chuck Berry',
            'Chuck Berry, chant, Rapper\'s Delight, Bessie Smith',
            'Chant, Bessie Smith, Chuck Berry, Rapper\'s Delight',
          ],
          right: 2,
          why: 'Chant is oldest, then 1920s blues, then 1950s rock and roll, then 1979 hip-hop. A story order lets the listener hear the family tree.',
        },
      },
      { say: 'A talk break has a job: what they just heard, one true thing, and what is next. Thirty to forty-five seconds is plenty, about 100 words.' },
      {
        say: 'Use this recipe, and never just read a Wikipedia paragraph. People are listening, not reading, so use short sentences and say "you".',
        board: {
          title: 'A good talk break',
          lines: [
            'Back-announce: who and what we just heard',
            'One true fact or story, in short sentences',
            'Front-announce: what is next, and why it follows',
            'Under 45 seconds, spoken to "you"',
          ],
        },
      },
      {
        lab: {
          title: 'Join two tracks at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play the end of one track and the start of another. Your job is to hear which join works, and why.',
          steps: [
            {
              do: 'Hear the end of a slow ballad at 60 beats a minute',
              see: 'A quiet piano line slows and fades. Whatever follows must either match this mood or break it on purpose, and a listener will notice either way.',
            },
            {
              do: 'Hear a fast track at 97 beats a minute next',
              see: 'The beats do not line up with the ballad. The listener feels a small lurch, as if a step were missing from a staircase.',
            },
            {
              do: 'Try other tempos after the ballad',
              ask: 'The ballad is at 60 beats per minute. Which next tempo feels most connected?',
              replies: ['97 beats per minute', '120 beats per minute, double', '143 beats per minute'],
              right: 1,
              why: 'Double (or half) a tempo shares the same underlying pulse, so the join sounds related. 97 and 143 have no simple relationship to 60.',
            },
            {
              do: 'Link by story after a 1928 blues',
              ask: 'After a 12-bar blues from 1928, which track best shows blues turning into rock and roll?',
              replies: ['A Gregorian chant', 'Chuck Berry\'s Maybellene, 1955', 'A gamelan piece'],
              right: 1,
              why: 'Chuck Berry\'s 1955 record is a direct child of the blues. A story link works even when the tempos do not match.',
            },
          ],
          record: 'In your own words: which kind of link did you find easiest to hear, and why?',
          after: 'Tempo, sound and story are three ways to make a join. Good programmers use all three.',
        },
      },
      { say: 'Keep a music log as you go: the track, the artist and the time played. And check your station\'s rules about language before a track goes on air.' },
      { say: 'Say names clearly and slowly. Artist and title are the part listeners want most, so give them twice if the track is unusual.' },
      { say: 'Make a backup plan too. Keep one extra three-minute track in reserve, in case a talk break runs short or a file will not play.' },
      {
        code: {
          title: 'A talk break',
          kind: 'write',
          prompt: 'Write a talk break of 40 to 85 words going from Louis Armstrong\'s West End Blues (1928) to Chuck Berry\'s Maybellene (1955). Back-announce, give one fact with a year, and say what to listen for.',
          starter: 'Now here is another song.',
          tests: [
            { name: 'Back-announces what was just heard', uses: 'that was|we just heard|you just heard', flags: 'i' },
            { name: 'Gives a year', uses: '\\b1[0-9]{3}\\b' },
            { name: 'Tells the listener what to listen for', uses: 'listen', flags: 'i' },
            { name: 'Speaks to the listener as you', uses: '\\byou\\b', flags: 'i' },
            { name: '40 to 85 words', words: [40, 85] },
          ],
          hints: ['Start with That was, and name the artist and title.', 'Then introduce the next track with its year and one thing to hear, such as how the guitar answers the voice.'],
          solution: 'That was Louis Armstrong and His Hot Five playing West End Blues, recorded in Chicago in 1928. Next, from 1955, here is Chuck Berry with Maybellene. Listen for how the guitar answers his voice, just as a blues player might. You can hear the blues turning into rock and roll.',
          review: 'Look for a back-announce, a front-announce with a year, one concrete listening cue and a spoken, direct tone.',
          after: 'A listener could follow that at a glance. Short and true works on air.',
        },
      },
      { note: { prompt: 'Write the columns of a run sheet and the three parts of a good talk break, in your own words.', example: 'Start time, item, length, artist, title, year and notes. Talk breaks back-announce, give one fact, then front-announce.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A run sheet lists every item in order with its start time and length, so anyone could run the hour.',
      'Add up the times and keep a margin; connect neighboring tracks by tempo, key, sound or story.',
      'A talk break back-announces, gives one true fact and front-announces, in under 45 seconds, to "you".',
    ],
    words: [
      { term: 'run sheet', means: 'a timed plan of everything in a show, in order' },
      { term: 'back-announce', means: 'saying who and what was just played' },
      { term: 'front-announce', means: 'saying what comes next' },
      { term: 'segue', means: 'a smooth move from one track to the next' },
      { term: 'music log', means: 'a record of every track played, used for reporting' },
    ],
    homework: {
      deed: 'Build a 30-minute run sheet and record one talk break',
      how: '1. Choose a theme from this class, such as blues to rock. 2. In a spreadsheet or on paper, list six to eight tracks with artist, title, year and length. 3. Add two talk breaks and a station ID slot, with start times that add up to 30 minutes with a one-minute margin. 4. Write a talk break of about 90 words and read it aloud into your phone\'s voice recorder, keeping it under 45 seconds. 5. Save the sheet and the recording.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mus202-13',
    title: 'Project Plan: Pick a Story and Eight Tracks',
    minutes: 14,
    goals: [
      'Choose a thread that gives a listening guide a direction',
      'Pick eight tracks that follow the project\'s rules',
      'Write a one-page plan with facts to verify and sources',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. For four lessons you build one thing and keep it: a listening guide that takes a real person through music history.',
        board: {
          title: 'MUS 202 · Lesson 13: The project',
          lines: [
            'Your project: a listening guide in eight tracks',
            'Four sittings: plan, build, check, show',
            'One page of timeline plus a note on each track',
            'Shared with a real listener, and yours to keep',
          ],
        },
      },
      { say: 'Why this project? It uses everything: dating by ear, forms, family trees, fair writing, notes and rights. It shows you can research, write and teach.' },
      { say: 'The first step is the hardest, and the most important. You choose a thread. A good guide is a story, not a pile of favorites.' },
      {
        say: 'A thread is a story with a direction, from one thing to another. Here are examples. Yours can be one of these or your own.',
        board: {
          title: 'Example threads',
          lines: [
            'How the human voice went from one chant to a gospel choir',
            'How the drum traveled from West Africa to hip-hop',
            'The piano through four centuries',
            'From the court to the concert hall to the club',
            'Your own: a story in one sentence',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a thread you could build a guide around?',
          replies: [
            'The history of music',
            'Music I like',
            'How the voice went from one line of chant to a gospel choir',
          ],
          right: 2,
          why: 'A thread has a direction: from one-line chant to a many-voiced choir. "History of music" is far too big, and "music I like" has no story.',
        },
      },
      {
        say: 'Next, the rules of the project. They keep it finishable in four sittings, and they keep you on safe legal ground. Copy them down.',
        board: {
          title: 'Project rules',
          lines: [
            'Exactly eight tracks',
            'At least four eras or traditions',
            'At least one non-European tradition, named specifically',
            'Forty minutes of listening or less in all',
            'You link to recordings. You do not copy or post them',
          ],
        },
      },
      { say: 'Choose tracks that are clear examples of their era, easy to find on a service or at the library, different from each other and connected to the next.' },
      {
        solve: {
          title: 'The listening budget',
          prompt: 'Your guide has eight tracks and a limit of 40 minutes of listening in all. What is the longest average track length that fits?',
          answer: 5,
          unit: 'minutes',
          hints: ['Divide the total time by the number of tracks.', '40 ÷ 8.'],
          solution: '40 minutes ÷ 8 tracks = 5 minutes a track on average. One long track means the others must be shorter.',
          after: 'A five-minute average is comfortable. Check the length of a track before you commit to it.',
        },
      },
      { say: 'Now choose your audience, and choose a real person: a friend, a parent, a cousin or a club. Their ears decide how much you need to explain.' },
      {
        check: {
          ask: 'Your audience is a twelve-year-old cousin. Which style of note fits best?',
          replies: [
            'Dense technical language to impress her',
            'Plain words and one thing to listen for in each track',
            'Only dates and names',
          ],
          right: 1,
          why: 'Plain words and a single concrete listening cue work for almost any audience, and especially for a young one. Technical terms need explaining, and a list of dates teaches nothing.',
        },
      },
      { say: 'Plan your sources now. For every fact, plan two places to confirm it: a library reference, liner notes, a museum or university page, or Folkways.' },
      { say: 'Wikipedia is a fine place to start, because it points to sources. But confirm each fact in a source outside it, and never copy its sentences.' },
      {
        say: 'Your plan fits on one page. Make it today, and keep it open for the next three lessons.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Thread: one sentence',
            'Audience: a real person, by name',
            'Eight tracks: artist, title, year, length',
            'For each: one fact to verify and where',
            'Total listening time',
          ],
        },
      },
      { say: 'A scope check. Eight tracks are plenty for four sittings. If you want a ninth, save it for a later guide instead of adding it now.' },
      { say: 'Finish the plan before you hunt for more music. A plan that keeps changing is not a plan, and the guide never gets written.' },
      {
        code: {
          title: 'Thread and audience',
          kind: 'write',
          prompt: 'Write two or three sentences of 25 to 70 words. State your guide\'s thread as a journey "from … to …", and name the real person it is for and what they know now.',
          starter: 'A guide about music.',
          tests: [
            { name: 'States a journey, from … to …', uses: '\\bfrom\\b[^.]*\\bto\\b', flags: 'i' },
            { name: 'Names an audience', uses: 'for (my|a|an|the)|audience|friend|cousin|sister|brother|club|class|mom|dad|parent|neighbor', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: '25 to 70 words', words: [25, 70] },
          ],
          hints: ['Start with "My guide follows…" and say from what to what.', 'Then say who it is for: "It is for my cousin Maya, who has never heard…"'],
          solution: 'My guide follows how the drum traveled, from West African ensembles to a hip-hop break in the Bronx. It is for my cousin Maya, who plays in her school\'s drumline but has never heard a kora or a clave. I want her to hear one rhythm family across eight tracks.',
          review: 'Look for a journey with a clear start and end, a named listener and what that listener already knows.',
          after: 'A thread and a listener. Everything else in the guide will serve those two.',
        },
      },
      { explain: { ask: 'Explain in your own words why a guide with a thread is better than a list of your favorite tracks.', look: ['story', 'direction', 'thread', 'listener', 'connect'], model: 'A thread gives the listener a direction, so each track leads to the next and they learn something. A list of favorites has no reason for its order.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a thread, a story with a direction from one thing to another, and a real person to make it for.',
      'Follow the rules: eight tracks, four eras or traditions, a named non-European tradition, 40 minutes at most, links and no copying.',
      'Plan two sources for every fact, and keep the whole plan on one page.',
    ],
    words: [
      { term: 'thread', means: 'the story with a direction that connects a guide\'s tracks' },
      { term: 'audience', means: 'the real person or group a piece is written for' },
      { term: 'scope', means: 'how much a project includes; a small scope is finishable' },
      { term: 'source', means: 'a place you confirm a fact, such as a library reference' },
      { term: 'liner notes', means: 'the text that comes with a recording, about its music and makers' },
    ],
    homework: {
      deed: 'Project step 1: write the one-page plan for your listening guide',
      how: '1. Write your thread as one sentence, from … to …. 2. Name your listener and what they know now. 3. Choose eight tracks that follow the rules (four eras or traditions, a named non-European tradition, 40 minutes or less) and list artist, title, year and length. 4. Beside each track, write one fact to check and the two places you will check it. 5. Add up the total time, and save the page: you will build on it next lesson.',
      link: 'https://folkways.si.edu',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mus202-14',
    title: 'Build It: Writing the Eight Track Notes',
    minutes: 14,
    goals: [
      'Listen three times, each with a different job',
      'Write a 50 to 70 word note with one timed cue',
      'Keep a source list as you write',
    ],
    steps: [
      {
        say: 'Time to build. You have a plan. Today you learn the method and write your first notes. The rest you will finish as homework.',
        board: {
          title: 'MUS 202 · Lesson 14: Build it',
          lines: [
            'Listen 1: just listen, and notice the feeling',
            'Listen 2: with the clock, and write times',
            'Listen 3: pick the one thing to point to',
            'Then write 50 to 70 words',
          ],
        },
      },
      { say: 'Three listens sounds slow, but it is faster than one confused listen and a rewrite. Each listen has one job, so your mind stays on it.' },
      {
        say: 'Every note has the same three lines. The pattern lets you write eight notes without staring at a blank page.',
        board: {
          title: 'Anatomy of a track note',
          lines: [
            'Line 1: who, what, when, where',
            'Line 2: one thing to hear, with a time',
            'Line 3: a link to the next track',
            '50 to 70 words in all',
          ],
        },
      },
      {
        say: 'Here is a worked example, using facts we checked. Louis Armstrong and His Hot Five recorded West End Blues in Chicago in 1928.',
        board: {
          title: 'Worked note: West End Blues',
          lines: [
            'Louis Armstrong and His Hot Five',
            'Recorded in Chicago in 1928',
            'It opens with a solo trumpet and no band',
            'About three minutes long',
          ],
        },
      },
      { say: 'Line two of my note says: "At 0:00 a solo trumpet plays alone, with no band, before the rhythm joins in." That is a cue a listener can find.' },
      {
        check: {
          ask: 'Which cue is the best for a listening guide?',
          replies: [
            'It has a really great solo',
            'At 0:00 the trumpet plays alone before the band comes in',
            'Everyone loves this one',
          ],
          right: 1,
          why: 'A cue has a time and says what is happening. "Really great" and "everyone loves it" give a listener nothing to hear.',
        },
      },
      { say: 'Fact discipline. If a date will not confirm, write "the late 1920s" or cut it. Never round up to sound sure. A guide that is honest is trusted.' },
      {
        check: {
          ask: 'One source says a record is from 1927 and another says 1928. What is the best move?',
          replies: [
            'Use the date you like better',
            'Check a third source, and write "about 1928" if they still disagree',
            'Use both dates side by side',
          ],
          right: 1,
          why: 'A third source breaks the tie. If it does not, "about" is honest. Choosing the one you like, or printing both, hides the doubt.',
        },
      },
      { say: 'Keep a source list in a separate file: one line per fact, with where you confirmed it and the date. It makes the later edit painless.' },
      {
        say: 'Next, watch your adjectives. Words like great and legendary sound sure but say nothing. Replace each with what you actually hear.',
        board: {
          title: 'Words to swap',
          lines: [
            'Great: say what you hear',
            'Legendary: say who, and when',
            'Changed music forever: say what changed',
            'Unique: compared with what?',
            'Very, really: cut',
          ],
        },
      },
      { say: 'Link every note to the next, so the guide reads as one story: "The 12-bar pattern you heard here comes back in the next track, with a backbeat."' },
      { say: 'Read each note aloud when it is done. If you stumble over a sentence, a listener will too, so fix it before you move on.' },
      { say: 'Do not write all eight in one sitting. Tired writing gets thin, and tired checking stops. Four notes, a break, then four more.' },
      { say: 'Write the first two notes now. They take the longest, because you are inventing the method. The rest will go faster.' },
      {
        lab: {
          title: 'Three listens at the table',
          at: 0,
          intro: 'Come to the demonstration table. A short recording will play three times. Use your three jobs and build a cue for your note.',
          steps: [
            {
              do: 'Listen once, eyes closed, no notes',
              see: 'You notice the mood first: warm and slow, with one voice and a guitar. You write only one word, "warm". That is all a first listen needs.',
            },
            {
              do: 'Listen again with a stopwatch',
              see: 'You jot times as things change: 0:00 guitar alone, 0:15 the voice enters, 0:42 the drums drop out and only the voice remains.',
            },
            {
              do: 'Listen a third time and choose a cue',
              ask: 'Which cue is the best one to put in your note?',
              replies: ['It has a good rhythm', 'At 0:42 the drums drop out and only the voice remains', 'It feels nice'],
              right: 1,
              why: 'It has a time and names an event a listener can hear. A good rhythm and a nice feel are opinions, with nothing to find.',
            },
            {
              do: 'Write line two of your note',
              see: 'You write: "At 0:42 the drums drop out and only the voice is left, as if the singer steps closer." One line, one time, one thing to hear.',
            },
          ],
          record: 'In your own words: what job does each of the three listens do?',
          after: 'Three listens, one cue. You will use this eight times.',
        },
      },
      {
        solve: {
          title: 'How long is the whole guide?',
          prompt: 'Your guide has an 80-word introduction, eight track notes of 60 words each and a 40-word closing. How many words is that in all?',
          answer: 600,
          unit: 'words',
          hints: ['Multiply the notes first: eight times 60.', '80 + 480 + 40.'],
          solution: 'Eight notes × 60 words = 480. Add the introduction and the closing: 80 + 480 + 40 = 600 words. That fits on two pages.',
          after: 'Six hundred words is a good size. People will actually read it.',
        },
      },
      {
        code: {
          title: 'A track note, practised',
          kind: 'write',
          prompt: 'Write a track note of 45 to 90 words for West End Blues, using the facts on the board. Include one cue with a time, and end by pointing to the next track. Avoid empty praise.',
          starter: 'This is a great song by a legendary musician.',
          tests: [
            { name: 'Gives the year 1928', uses: '1928' },
            { name: 'Includes a timed cue such as 0:00', uses: '\\b\\d:\\d\\d\\b' },
            { name: 'Points to the next track', uses: 'next|then|follows|comes back', flags: 'i' },
            { name: 'Avoids empty praise', lacks: 'greatest|best ever|legendary|changed music forever|amazing', flags: 'i' },
            { name: '45 to 90 words', words: [45, 90] },
          ],
          hints: ['Start with who and what and when: Louis Armstrong and His Hot Five, West End Blues, Chicago, 1928.', 'Add a cue like "At 0:00 a solo trumpet plays alone", then finish with a sentence that points forward.'],
          solution: 'Louis Armstrong and His Hot Five recorded West End Blues in Chicago in 1928. At 0:00 a solo trumpet plays alone, with no band behind it, before the rhythm joins in. Notice how Armstrong plays and sings with the freedom of a speaking voice. The 12-bar blues pattern you hear here is the root of the next track, where it gets a backbeat and an electric guitar.',
          review: 'Look for the facts in line one, a real timed cue in line two, a plain-spoken link to the next track and no empty praise.',
          after: 'Three lines, one cue, honest facts. Do that eight times and your guide is done.',
        },
      },
      { note: { prompt: 'Write the three lines of a track note and what each of your three listens is for, in your own words.', example: 'Who, what and when; one timed cue; a link to the next track. Listen once for feeling, once for times, once to pick the cue.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Listen three times: once for feeling, once with a clock for times, once to choose the one cue.',
      'Each note has who, what and when; one timed thing to hear; and a link to the next track, in 50 to 70 words.',
      'Keep a source list, say "about" when a date will not confirm, and swap empty adjectives for what you hear.',
    ],
    words: [
      { term: 'cue', means: 'a specific, timed thing for a listener to find in a track' },
      { term: 'timestamp', means: 'a minutes-and-seconds time such as 0:42' },
      { term: 'source list', means: 'your own file of each fact and where you confirmed it' },
      { term: 'adjective', means: 'a describing word, such as great; empty ones tell the reader nothing' },
      { term: 'draft', means: 'a first version, made to be improved' },
    ],
    homework: {
      deed: 'Project step 2: write all eight track notes and an intro',
      how: '1. For each track, listen three times: once for feeling, once with a stopwatch, once to pick a cue. 2. Write a 50 to 70 word note: who, what and when; one timed cue; a link to the next track. 3. Confirm each fact in two sources and record them in your source list. 4. Write a short introduction of about 80 words that states your thread and who it is for. 5. Put the notes, intro and plan in one document and save it.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mus202-15',
    title: 'Check and Improve: Facts, Ears and Edits',
    minutes: 14,
    goals: [
      'Fact-check a guide against two sources',
      'Test it on a real listener and respond well',
      'Edit it shorter and clearer, and credit what you used',
    ],
    steps: [
      {
        say: 'A first draft is a promise. Today you test it. Professionals check in three passes, and each finds a different kind of mistake.',
        board: {
          title: 'MUS 202 · Lesson 15: Check it',
          lines: [
            'Pass 1: facts, two sources each',
            'Pass 2: ears, a real listener',
            'Pass 3: edit, cut and sharpen',
            'Keep a note of every change',
          ],
        },
      },
      { say: 'Pass one is facts. Go through every date, name and number in your guide, and find two sources that agree. Tick each in your source list.' },
      {
        say: 'Mistakes hide in predictable places. Check these first, because they are where even careful writers slip.',
        board: {
          title: 'Where mistakes hide',
          lines: [
            'Dates: born, died, recorded, premiered',
            'Spellings: Pérotin, Josquin des Prez, Bessie Smith',
            'Who did what: composer or performer?',
            'Numbers: minutes, beats, bars, years',
            'Claims like invented or first or best',
          ],
        },
      },
      { say: 'Watch the words invented, first and best. "Josquin invented imitation" is false, since no one did alone. Try: "Josquin was famous for imitation."' },
      {
        check: {
          ask: 'A website gives a recording date of 1954, but the label\'s liner notes say 1955. What next?',
          replies: [
            'Use the one that sounds better',
            'Delete the whole track',
            'Check a third source, and write "about" if they still disagree',
          ],
          right: 2,
          why: 'A third source breaks a tie, and "about" is honest when it does not. Deleting a track over one date is unnecessary.',
        },
      },
      { say: 'Pass two is ears. Give the guide to one real person, with the first track ready to play. Then stay quiet and watch. Silence is information.' },
      {
        say: 'A listener test is simple, but only if you do not defend yourself. Use this short routine.',
        board: {
          title: 'The listener test',
          lines: [
            'Have them read a note while the track plays',
            'Watch where they pause, frown or smile',
            'Ask: which note lost you?',
            'Ask: what did you hear that you had missed?',
            'Say thank you. Do not explain or defend',
          ],
        },
      },
      {
        check: {
          ask: 'Your listener says, "I could not tell when the singing starts." What is the best fix?',
          replies: [
            'Tell her to listen harder',
            'Add a timestamp to that cue',
            'Remove the track',
          ],
          right: 1,
          why: 'If a listener cannot find the cue, the note was unclear. A timestamp fixes it, and it is not the listener\'s fault.',
        },
      },
      { say: 'Fact-checking is no insult to your writing. Every careful publisher does it, and the best writers are the ones who check twice.' },
      { say: 'If you can, wait a day between writing and editing. A rested eye catches what a tired one skips, and you will cut more.' },
      { say: 'Keep a change log: a line each for what the listener said and what you changed. It shows your process, and it is good material for an interview later.' },
      { say: 'When feedback conflicts, decide by the goal. Ask which change helps your named listener find the music, and ignore the rest.' },
      {
        say: 'Pass three is the edit. Aim to cut about one fifth. Short guides get read, and the cuts are almost always filler. Use this list.',
        board: {
          title: 'Edit checklist',
          lines: [
            'Cut filler: very, really, just, a lot',
            'One idea in each sentence',
            'Every cue has a time',
            'Every track points to the next',
            'Credits and sources at the end',
          ],
        },
      },
      {
        solve: {
          title: 'How much to cut',
          prompt: 'Your eight notes total 600 words and you want them at 480, one fifth shorter. On average, how many words must each note lose?',
          answer: 15,
          unit: 'words',
          hints: ['First find the total to cut.', '600 − 480 = 120. Divide by eight.'],
          solution: '600 − 480 = 120 words to cut. 120 ÷ 8 = 15 words from each note, about one sentence fragment.',
          after: 'Fifteen words a note is easy. Cut the filler first.',
        },
      },
      { say: 'Credit what you used. End with a short Sources line, and name performers and writers properly. You link to the music, so you copy nothing.' },
      {
        lab: {
          title: 'Run a listener test',
          at: 0,
          intro: 'Come to the demonstration table. A friend of yours will read the guide while the first track plays. You will run the test the careful way.',
          steps: [
            {
              do: 'Hand over the guide and press play',
              see: 'She reads the first note with the music running. She smiles at the 0:00 cue, so that note does its job.',
            },
            {
              do: 'Stay silent while she reads the second note',
              see: 'She frowns at one word and asks what terraced means. You do not answer. You write the word down, because a question means the note was unclear.',
            },
            {
              do: 'Ask about her favorite track',
              ask: 'She says track five was her favorite. What do you ask next?',
              replies: [
                'What did you hear in it that made it work for you?',
                'Thank her and move on',
                'Explain why track five is actually weaker',
              ],
              right: 0,
              why: 'A specific answer shows which cue worked, and you can copy that into weaker notes. Arguing with her ends the useful part of the test.',
            },
            {
              do: 'Write your list of changes',
              see: 'You write three changes: define terraced, add a time to the cue in track three, and shorten the opening line. All small, all clear.',
            },
          ],
          record: 'In your own words: why stay quiet while a listener reads?',
          after: 'A listener test costs fifteen minutes and finds what you cannot see yourself.',
        },
      },
      { note: { prompt: 'List the three checking passes and one thing you will check in each, in your own words.', example: 'Facts: every date in two sources. Ears: a real listener, staying quiet. Edit: cut one fifth of the words.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Check in three passes: facts against two sources, a real listener, and a tighter edit.',
      'Watch dates, spellings, who did what, and claims like invented, first or best.',
      'In a listener test stay quiet and take notes. A missed cue is a problem with the note, not the listener.',
    ],
    words: [
      { term: 'fact-check', means: 'confirming each claim in two independent sources' },
      { term: 'listener test', means: 'watching a real person use your work, without explaining it' },
      { term: 'edit', means: 'cutting and clarifying a draft without changing its meaning' },
      { term: 'filler', means: 'words that add length but no meaning' },
      { term: 'change log', means: 'a short list of what you changed and why' },
    ],
    homework: {
      deed: 'Project step 3: fact-check, test with a listener and edit',
      how: '1. Go through every date, name and spelling in your draft and confirm each in two sources, ticking your source list. 2. Run a listener test with one real person: have them read a note while a track plays, stay quiet and take notes. 3. Write a change log of what they said and what you changed. 4. Cut your draft by about a fifth, replacing empty adjectives with what you hear. 5. Add a Sources line and save the new version.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mus202-16',
    title: 'Finish and Show: Share It, Name It, Take the Next Step',
    minutes: 14,
    goals: [
      'Finish a guide so a stranger could use it',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in music',
    ],
    steps: [
      {
        say: 'You have a checked, edited guide. Today you finish it, show it to real people, and learn to say what you did in a way that counts.',
        board: {
          title: 'MUS 202 · Lesson 16: Finish and show',
          lines: [
            'Finish: layout, file and checklist',
            'Show: share it with real people',
            'Say it: a résumé line and a 30-second story',
            'Next: where to learn more',
          ],
        },
      },
      {
        say: 'Finishing means a stranger could pick up your guide and use it. Run down this checklist, and tick each item before you share.',
        board: {
          title: 'Finished checklist',
          lines: [
            'A title, and your name',
            'The thread sentence at the top',
            'A timeline: eight tracks, year and length',
            'Eight notes, each with a timed cue',
            'A Sources and credits line',
          ],
        },
      },
      { say: 'Save the finished guide as a PDF so the layout holds on every screen, and name the file clearly, such as Name_Listening_Guide.pdf.' },
      { say: 'Now share it. Send it to your listener, post it in a class group or show it to a teacher. Share the PDF and links, never the audio files.' },
      {
        check: {
          ask: 'Which way of sharing keeps you on safe legal ground?',
          replies: [
            'Posting the full recordings in the guide',
            'Sharing the PDF with titles, artists and links',
            'Pasting a label\'s liner notes into it',
          ],
          right: 1,
          why: 'Titles, artists and links share the information without copying anyone\'s music or writing. Posting recordings or pasting another\'s text needs permission.',
        },
      },
      { say: 'Next, say what you did. Employers and schools read results. Say what you made, for whom, and one number or fact that proves it.' },
      {
        say: 'A résumé line starts with a strong verb and ends with proof. Here is a model. Keep yours true, and nothing more.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you made + for whom + proof',
            'Wrote an eight-track guide on rhythm for a youth drum club',
            'Checked every fact against two sources',
            'Tested with three listeners and revised twice',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Responsible for writing about music',
            'Wrote an eight-track listening guide, tested with three listeners and revised twice',
            'Worked on a music project',
          ],
          right: 1,
          why: 'It has a strong verb, a concrete product and proof of process. "Responsible for" and "worked on" say nothing about what you actually did.',
        },
      },
      { say: 'Do not oversell it. If a friend and two relatives tested it, say so. A true, modest claim is more convincing than an inflated one.' },
      { say: 'A portfolio can be one page: the PDF, two lines on what it is and why you made it, and a screenshot. A school or an employer can open it in a minute.' },
      { say: 'In an interview, tell the project as a 30-second story. A common pattern is called STAR: situation, task, action, result.' },
      {
        say: 'Practice it aloud until it feels natural. Keep each part to a sentence or two, and end on the result.',
        board: {
          title: 'The 30-second story (STAR)',
          lines: [
            'Situation: who and what it was for',
            'Task: what you needed to do',
            'Action: what you did, with specifics',
            'Result: what happened, and what you learned',
          ],
        },
      },
      { say: 'What next? MUS 203 teaches composition, MUS 301 performance, and MUS 102 sharpens the ear this guide depended on.' },
      { say: 'These skills lead to teaching, radio and podcast work, library and archive work, arts administration and criticism.' },
      {
        code: {
          title: 'The résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet of 15 to 45 words for your listening guide. Start with a strong verb, say for whom, and include one number or proof. Keep it true.',
          starter: 'Responsible for a music project.',
          tests: [
            { name: 'Starts with a strong verb', uses: '^(Wrote|Created|Built|Designed|Researched|Produced|Compiled)', flags: 'i' },
            { name: 'Includes a number', uses: '\\b(\\d+|two|three|four|five|six|seven|eight)\\b', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|worked on', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: '15 to 45 words', words: [15, 45] },
          ],
          hints: ['Begin with Wrote, Created or Designed, and say what: an eight-track listening guide.', 'End with proof: facts checked against two sources, or tested with three listeners.'],
          solution: 'Wrote and designed an eight-track listening guide on rhythm for a youth drum club, checking every fact against two sources and revising it twice after testing with three listeners.',
          review: 'Look for a strong opening verb, a named product and audience, a number and nothing that overclaims.',
          after: 'Concrete, honest and short. Put that line on your résumé and be ready to explain it.',
        },
      },
      {
        code: {
          title: 'The 30-second story',
          kind: 'write',
          prompt: 'Write the 30-second interview story of your guide in 60 to 120 words. Say what you wanted to do, what you did with specifics, and what happened.',
          starter: 'I made a music thing.',
          tests: [
            { name: 'Says the goal', uses: 'wanted|needed|goal|asked', flags: 'i' },
            { name: 'Says what you did, with I', uses: '\\bI (wrote|checked|tested|chose|made|built|asked|added|designed)', flags: 'i' },
            { name: 'Gives a result or lesson', uses: 'result|afterward|in the end|learned|feedback|asked for', flags: 'i' },
            { name: '60 to 120 words', words: [60, 120] },
          ],
          hints: ['Open with the situation: who the guide was for and what you wanted.', 'Name two actions, such as choosing eight tracks and testing on three listeners, and end with what happened.'],
          solution: 'I wanted to show my cousin, who plays drums, where her rhythms come from. I chose eight tracks from West Africa to hip-hop and wrote a short note for each, with a time to listen for. I checked every fact against two sources and tested the guide on three listeners. One could not tell when the singing started, so I added timestamps. In the end she asked for a second guide, about guitar.',
          review: 'Look for the goal, two or three concrete actions with I, and an honest result or lesson, all in a few spoken sentences.',
          after: 'Say that aloud twice and it will come out naturally in a real interview.',
        },
      },
      { explain: { ask: 'Explain in your own words why testing your guide on a listener made it stronger.', look: ['listener', 'unclear', 'cue', 'test', 'edit', 'blind'], model: 'A listener finds what the writer cannot see: unclear cues and unfamiliar words. Fixing them makes the guide work for the person it was made for.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a checklist: title, thread, timeline, eight timed notes and a sources line, saved as a PDF. Share links, never the audio.',
      'A résumé line is a strong verb, what you made, for whom and proof. A 30-second interview story follows situation, task, action and result.',
      'To go on: MUS 203 for composition, MUS 301 for performance, MUS 102 for the ear, and the free recordings at Folkways.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work to show a school or employer' },
      { term: 'résumé', means: 'a one-page summary of your work and skills' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a short story' },
      { term: 'PDF', means: 'a file that keeps its layout on any device' },
      { term: 'credits', means: 'the names of writers, performers and sources you used' },
    ],
    homework: {
      deed: 'Project step 4: finish, share and describe your listening guide',
      how: '1. Run down the finished checklist and fix anything missing. 2. Save the guide as a PDF with a clear file name. 3. Share it with your listener, and ask for one sentence about what they heard. 4. Write a résumé bullet and a 30-second story about the project, and say the story aloud twice. 5. Keep the PDF, the bullet and the story together as a one-page portfolio.',
      link: 'https://folkways.si.edu',
    },
  },
];

export const EXAM = [
  {
    ask: 'A piece for harpsichord and cello has a bass line with chords underneath a violin melody, and loud and soft change in sudden steps. Which era?',
    replies: ['Renaissance', 'Classical', 'Baroque', 'Romantic'],
    right: 2,
    why: 'Continuo and terraced dynamics are Baroque. Renaissance music blended voices evenly, Classical music used light chords and sonata form, and Romantic music built long crescendos.',
  },
  {
    ask: 'Monks sing one melody together in Latin, with no instruments and no regular beat. What is this music called?',
    replies: ['Gregorian chant, which is monophonic', 'Organum, which is polyphonic', 'A fugue', 'A madrigal'],
    right: 0,
    why: 'One unaccompanied line is monophony, and chant is the great example. Organum adds a second voice, a fugue chases a theme through voices, and a madrigal is a Renaissance part-song.',
  },
  {
    ask: 'A pianist plays a simple tune over a steady low-high-middle-high broken chord in the left hand. This is most typical of which era?',
    replies: ['The Baroque', 'The Renaissance', 'Medieval chant', 'The Classical era'],
    right: 3,
    why: 'That pattern is the Alberti bass, a hallmark of Haydn and Mozart. Baroque music used a continuo, and chant has no accompaniment at all.',
  },
  {
    ask: 'In sonata form, which section brings both themes back in the home key?',
    replies: ['The exposition', 'The recapitulation', 'The development', 'The coda'],
    right: 1,
    why: 'The exposition presents themes, the development shakes them through other keys, and the recapitulation returns them home. A coda is only a short ending.',
  },
  {
    ask: 'Which set of traits fits Romantic music best?',
    replies: [
      'Small orchestra, strict balance, steady beat',
      'One line of chant in unison',
      'Feeling first, big orchestra, flexible tempo, stories in sound',
      'Basso continuo and terraced dynamics',
    ],
    right: 2,
    why: 'Romantic composers put feeling first and used larger orchestras and rubato. The first answer is Classical, chant is monophony, and the last set is Baroque.',
  },
  {
    ask: 'What are blue notes?',
    replies: [
      'Notes bent slightly flat, such as the third, fifth or seventh',
      'The highest notes of a trumpet',
      'Notes played only on the first beat of a bar',
      'Notes borrowed from a drone',
    ],
    right: 0,
    why: 'A blue note sits between the keys of a piano, a lowered third, fifth or seventh. It gives the blues and jazz their crying, bending sound.',
  },
  {
    ask: 'A drummer plays the snare on beats 2 and 4 of every bar. What is this accent pattern called?',
    replies: ['Swing', 'A drone', 'A clave', 'The backbeat'],
    right: 3,
    why: 'The snare on 2 and 4 is the backbeat. Swing is a long-short feel in eighths, a drone is a held note, and a clave is a five-stroke pattern.',
  },
  {
    ask: 'In the early 1970s, a DJ in the Bronx looped the drum break of a record on two turntables so dancers could keep going. What did this start?',
    replies: ['Bebop', 'Hip-hop', 'Bossa nova', 'Gospel'],
    right: 1,
    why: 'Looping the break helped start hip-hop, along with MCing, breaking and graffiti. Bebop is 1940s jazz, and bossa nova is Brazilian.',
  },
  {
    ask: 'In Indian classical music, what is the difference between a raga and a tala?',
    replies: [
      'A raga is a drum and a tala is a string instrument',
      'A raga is a beat cycle and a tala is a drone',
      'A raga is a melodic framework and a tala is a cycle of beats',
      'There is no difference',
    ],
    right: 2,
    why: 'A raga is a framework of notes and phrases with a mood. A tala is the repeating beat cycle, such as teental with 16 beats. The drone is played by the tanpura.',
  },
  {
    ask: 'Which description fits gamelan?',
    replies: [
      'An Indonesian ensemble of tuned bronze gongs and keys, with its own scales',
      'An Argentine dance for two people',
      'An African harp-lute with 21 strings',
      'A Cuban rhythm pattern in two bars',
    ],
    right: 0,
    why: 'Gamelan is the ensemble of Java and Bali, with slendro and pelog tunings. The tango is from Argentina, the kora is a 21-string West African instrument, and the clave is Cuban.',
  },
  {
    ask: 'A clip has a harpsichord on a steady bass line, with the volume changing in sudden steps. You write "Baroque, probably." Why is "probably" the right word?',
    replies: [
      'Because harpsichords are rare',
      'Because two clues agree, but a later composer might imitate the style on purpose',
      'Because dates are never known',
      'Because a harpsichord can only play in minor',
    ],
    right: 1,
    why: 'Two clues agreeing makes the verdict likely, not certain. Some later composers write in older styles on purpose, so an honest listener says "probably".',
  },
  {
    ask: 'A 12-bar blues in 4/4 plays at 120 beats per minute. How long does one chorus last?',
    replies: ['24 seconds', '12 seconds', '48 seconds', '60 seconds'],
    right: 0,
    why: 'At 120 beats a minute each beat is half a second, so a 4/4 bar is 2 seconds. Twelve bars last 24 seconds.',
  },
  {
    ask: 'An hour of radio has 60 minutes. Tracks total 40 minutes. Four talk breaks last 90 seconds each. News and the station ID take 4 minutes. How many minutes are unfilled?',
    replies: ['6 minutes', '8 minutes', '10 minutes', '12 minutes'],
    right: 2,
    why: 'Four breaks of 90 seconds are 6 minutes. 40 + 6 + 4 = 50 minutes used, which leaves 10 minutes.',
  },
  {
    ask: 'Which is a well-supported branch of a style family tree?',
    replies: [
      'Elvis Presley\'s 1954 recording of a blues song first recorded by Arthur Crudup in 1946',
      'Gamelan grew out of the tango',
      'Hip-hop grew out of Gregorian chant',
      'Bach\'s fugues grew out of rock and roll',
    ],
    right: 0,
    why: 'It has two recordings, two dates and a clear line from blues to rock and roll. The others have no evidence and get the order of time wrong.',
  },
  {
    ask: 'Which sentence compares two musical traditions fairly?',
    replies: [
      'Indian music is more complicated than gamelan',
      'Gamelan sounds primitive next to a symphony',
      'Both gamelan and Hindustani music keep time in repeating cycles, but they mark them differently',
      'African music is mostly drums',
    ],
    right: 2,
    why: 'It names two traditions, compares one feature and ranks neither. The others rank, use a loaded word or treat a whole continent as one music.',
  },
  {
    ask: 'A drummer keeps jhaptal, a 10-beat cycle, at 60 beats per minute. How long is one full cycle?',
    replies: ['5 seconds', '6 seconds', '12 seconds', '10 seconds'],
    right: 3,
    why: 'At 60 beats a minute each beat is one second. Ten beats take ten seconds.',
  },
  {
    ask: 'You are writing a program note for a Mozart piece. Which sentence does the job best?',
    replies: [
      'Mozart was the greatest composer ever.',
      'Listen for the way the violins answer the flutes in the opening bars.',
      'This piece is very famous.',
      'Mozart wrote this masterpiece.',
    ],
    right: 1,
    why: 'A program note should tell the audience what to hear. The other sentences are praise or filler, and a listener cannot act on them.',
  },
  {
    ask: 'Which lesson objective could a teacher check in the room?',
    replies: [
      'Students will appreciate the rhythms of the world',
      'Students will understand the clave',
      'Students will clap the 3-2 clave while a partner keeps the pulse',
      'Students will know about Cuban music',
    ],
    right: 2,
    why: 'Clapping with a partner is a visible, audible action. Appreciate, understand and know about cannot be observed, so rewrite them with a verb you can see.',
  },
  {
    ask: 'A podcaster wants to use a 2021 pianist\'s recording of a Bach fugue in her intro. Whose permission does she need?',
    replies: [
      'Bach\'s heirs, for the composition',
      'No one, since Bach is public domain',
      'Only the podcast platform',
      'The pianist or label for the recording; Bach\'s composition is free',
    ],
    right: 3,
    why: 'Bach\'s composition is in the public domain, but a 2021 recording is a new performance with its own owner. Credit alone is not permission.',
  },
  {
    ask: 'A friend reading your listening guide says she could not tell when the singer comes in. What is the best edit?',
    replies: [
      'Add a timestamp to that cue',
      'Tell her to listen again',
      'Delete the track',
      'Make the note twice as long',
    ],
    right: 0,
    why: 'If a listener cannot find a cue, the note was unclear. A timestamp is a small, precise fix, and the listener test did its job.',
  },
];
