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
            'Smooth, balanced lines; usually sung without instruments',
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
            'Opera begins: Monteverdi, L\'Orfeo (1607)',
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
      { say: 'Bach is famous for the fugue, where one short theme is chased through every voice. The Well-Tempered Clavier has a prelude and fugue in all 24 keys.' },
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
          intro: 'Come to the piano. Ravi has the same melody ready in three different styles. Listen for what the left hand and the pedal are doing.',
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
            'Programme music: music that tells a story (Berlioz, 1830)',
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
      { term: 'programme music', means: 'instrumental music that tells a story or paints a scene' },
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
            'Louis Armstrong (1901 to 1971): the first great soloist',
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
          prompt: 'A 12-bar blues in the key of C has chords on bars 1 to 4 (I), 5 and 6 (IV), 7 and 8 (I), and bar 9 (V). What chord, as a letter name, is played in bar 9?',
          answer: 'G',
          accept: ['G7', 'g', 'g7', 'G dominant 7'],
          hints: [
            'Bar 9 is the V chord. Count five notes up the C major scale.',
            'C D E F G: the fifth note is G. In a blues it is played as a dominant seventh.',
          ],
          solution: 'The V chord is built on the fifth note of the scale. In C the notes are C D E F G, so V is G. In a blues it is a dominant seventh: G7.',
          after: 'G7. That chord leads the ear back home to C, and the form begins again.',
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
      'Hear how African rhythms travelled into Latin American music',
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
      { say: 'Enslaved Africans carried these habits across the Atlantic. They are in the blues, in jazz and in nearly all Latin American music.' },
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
            'Cuba: son and the clave; salsa grew from it in New York',
            'Brazil: samba and, in the late 1950s, bossa nova',
            'Argentina and Uruguay: the tango',
            'Mexico: the mariachi',
            'The Andes: panpipes and the charango',
          ],
        },
      },
      { say: 'Samba is carried by dozens of drummers at Carnival in Brazil, and the tango began in the ports of Buenos Aires and Montevideo in the late 1800s.' },
      { say: 'So when you hear a salsa band, you hear Cuban clave, Spanish guitar and African drums in the same song. Music history is a river with many branches.' },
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
];
