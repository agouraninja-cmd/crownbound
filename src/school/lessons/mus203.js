// MUS 203 — Composition & Songwriting. Professor Callum Fairbrother, the Music
// Room, in the Great Theater. Four lessons and the final test; the shape of a
// lesson is written at the top of ./index.js. Stations: 0 the demonstration
// table, 1 the piano (Ravi), 2 the drum corner.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mus203-1',
    title: 'Melody: shape, motif and phrase',
    minutes: 13,
    goals: [
      'Describe a melody by its contour, steps and leaps',
      'Build a melody from a short motif by repeating and varying it',
      'Shape a four-bar phrase that asks a question and answers it',
    ],
    steps: [
      {
        say: 'Welcome to Composition. I write songs for my Friday band, and I can tell you: the melody is the part people take home.',
        board: {
          title: 'MUS 203 · Lesson 1: Melody',
          lines: [
            'Contour: the shape a melody draws',
            'Steps and leaps: how it moves',
            'Motif: a short idea you can build on',
            'Phrase: a musical sentence, usually four bars',
          ],
        },
      },
      { say: 'Good melodies are not magic. Almost all of them have a shape you can see, a small idea repeated, and a sentence that feels finished.' },
      {
        say: 'Start with shape. Draw a melody as a line going up and down. That line is its contour. Most good tunes use only a few simple contours.',
        board: {
          title: 'Contour and range',
          lines: [
            'Arch: up to a peak, then down (the most common)',
            'Wave: up and down, up and down',
            'Ascending or descending: mostly one direction',
            'Range: lowest to highest note, about an octave for a verse',
            'One high point: the peak of the phrase',
          ],
        },
      },
      { say: 'Range matters because someone has to sing it. A verse that stays within about an octave is easy to sing. A huge range makes most people give up.' },
      {
        say: 'Next, how the melody moves. Stepwise motion moves to the next note. A leap skips over notes. Both are useful, but they do different jobs.',
        board: {
          title: 'Steps and leaps',
          lines: [
            'Steps: smooth, singable, easy to follow',
            'Leaps: surprise and emphasis',
            'After a big leap, step back the other way',
            'Twinkle, Twinkle: leap of a fifth, then steps',
            'Somewhere Over the Rainbow: opens with an octave leap',
          ],
        },
      },
      {
        check: {
          ask: 'A melody leaps up a seventh, then leaps up another sixth. What is the most likely problem?',
          replies: [
            'It will sound too smooth',
            'The range is too small',
            'It will have no peak at all',
            'It is hard to sing and the line loses its shape',
          ],
          right: 3,
          why: 'Two big leaps in the same direction spread the notes far apart and strain a singer. A big leap is usually followed by a step back the other way to balance it.',
        },
      },
      {
        say: 'Now the building block. A motif is a short musical idea, as little as two to four notes, with a rhythm you can recognize. Think of how it sounds.',
        board: {
          title: 'The motif',
          lines: [
            'A short pattern of pitches and rhythm',
            'Beethoven\'s Fifth: short, short, short, LONG',
            'It is the seed. The whole phrase grows from it',
            'Repeat it, then change it a little',
          ],
        },
      },
      { say: 'Listen for motifs next time you hear a hit song. Often the whole chorus is one little idea, said three times in slightly different ways.' },
      { say: 'A motif is memorable because it comes back. But exact repetition gets boring, so you develop it: you change it a little each time.' },
      {
        say: 'You have four easy ways to develop a motif. Try them all on one short idea and you will have a melody before you notice.',
        board: {
          title: 'Developing a motif',
          lines: [
            'Repeat: play it again, exactly',
            'Sequence: the same shape, starting on a higher or lower note',
            'Change the rhythm: same notes, new timing',
            'Invert: turn it upside down',
          ],
        },
      },
      {
        lab: {
          title: 'Build a melody at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play you four short melodies. For each one, listen for its shape, its motif and how it ends.',
          steps: [
            {
              do: 'Hear an arch-shaped phrase',
              see: 'Ravi plays C, D, E, G, E, D, C. It climbs to the G, then returns the same way, mostly by steps. It feels like a sentence: a beginning, a high point, a rest.',
            },
            {
              do: 'Hear a melody that leaps in every bar',
              see: 'Now Ravi plays a line that jumps by a sixth or a seventh on every note. It is jagged and hard to hum. The ear cannot find a path through it.',
            },
            {
              do: 'Hear a motif, then a sequence',
              ask: 'Ravi plays E-E-G, then F-F-A, then G-G-B. What has he done to the motif?',
              replies: [
                'Repeated it exactly',
                'Turned it upside down',
                'Moved the same shape up a step each time: a sequence',
              ],
              right: 2,
              why: 'Each time the shape is the same, two repeated notes and a leap up, but it begins one step higher. That is a sequence, the quickest way to make a long phrase from a tiny idea.',
            },
            {
              do: 'Hear a phrase end on D, then on C',
              ask: 'In C major, Ravi plays two phrases. One ends on D, one ends on C. Which sounds like an unfinished question?',
              replies: ['The one that ends on D', 'The one that ends on C', 'They both sound finished'],
              right: 0,
              why: 'C is home, the tonic, so ending there sounds finished. D is the second degree of the scale and wants to move, so ending there leaves the listener waiting. Question, then answer.',
            },
          ],
          record: 'In your own words: what made the first phrase sound finished and the leaping one hard to follow?',
          after: 'Shape, motif, and a question that gets answered: that is most of melody-writing.',
        },
      },
      {
        say: 'Phrases come in pairs. A four-bar phrase asks. The next four bars answer. The first often ends on a note that wants more, the second on home.',
        board: {
          title: 'Question and answer',
          lines: [
            'Bars 1 to 4: the question, ending on 2, 5 or another open note',
            'Bars 5 to 8: the answer, similar start, ending on 1',
            'Same motif, different ending',
            'Chord tones on strong beats make a melody feel grounded',
          ],
        },
      },
      { say: 'Most melodies also have one high point, one peak. If every phrase reaches for the top, none of them stands out. Save the highest note for a moment.' },
      { say: 'One more tool: the strong beats. If you land on a note of the chord on beat 1, the melody feels settled. Notes between those beats can pass through.' },
      {
        check: {
          ask: 'Both of your four-bar phrases in C major end on C, and together they sound flat, with no question and answer. What do you change?',
          replies: [
            'End the first phrase on D or G, and keep C for the second',
            'End the second phrase on D as well',
            'Make the second phrase twice as long',
          ],
          right: 0,
          why: 'If the first phrase already lands on home, the second has nothing left to answer. End the first on an open note such as D or G, and let the second come home to C.',
        },
      },
      {
        solve: {
          title: 'Sequence a motif',
          prompt: 'In C major, a motif is E E G. Write the sequence that starts one scale step higher: use only notes of C major and keep the same shape. Type the three letters.',
          answer: 'F F A',
          accept: ['F, F, A', 'FFA', 'f f a'],
          hints: [
            'The motif starts on E. One scale step up from E is F.',
            'Move each note up one step. E goes to F, so G goes to A.',
          ],
          solution: 'Each note moves up one scale step: E becomes F, E becomes F, and G becomes A. The sequence is F F A.',
          after: 'F F A. Now try one more step up, and you are writing a melody.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you build a four-bar melody from a motif? Name the shape and how you would end it.',
          example: 'I would pick a short motif, repeat it, sequence it up a step, and shape the bars into an arch. The first phrase ends on 2 as a question, the second on 1.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A melody has a contour (arch, wave), moves by steps and leaps, and keeps within a singable range.',
      'A motif is a short idea; repeat, sequence, change its rhythm or invert it to build a phrase.',
      'A phrase of four bars asks and the next four answer: end the question on an unfinished note and the answer on home.',
    ],
    words: [
      { term: 'contour', means: 'the up-and-down shape a melody draws' },
      { term: 'motif', means: 'a short musical idea, a seed for a whole phrase' },
      { term: 'sequence', means: 'the same shape repeated on a higher or lower note' },
      { term: 'phrase', means: 'a musical sentence, usually four bars long' },
      { term: 'range', means: 'the span from the lowest to the highest note' },
      { term: 'tonic', means: 'the home note of the key, the first degree' },
    ],
    homework: {
      deed: 'Write a four-bar melody from a motif',
      how: 'Pick a key and a two-to-four note motif. Write four bars: state the motif, repeat it, sequence it, and shape the last bar to end on a note of the tonic chord. Sing or play it three times. Keep it within an octave.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mus203-2',
    title: 'Lyrics and form: verse, chorus and bridge',
    minutes: 14,
    goals: [
      'Name the sections of a song and what each one is for',
      'Recognize the common song forms',
      'Write lyric lines that show an image and fit a beat',
    ],
    steps: [
      {
        say: 'A song is words and music living together. Last time we built a melody. Today we give it words, and a floor plan: the form of the whole song.',
        board: {
          title: 'MUS 203 · Lesson 2: Lyrics and form',
          lines: [
            'Sections: verse, chorus, bridge',
            'Forms: the floor plan of a song',
            'Lyrics: show, do not tell',
            'Rhyme and stress: words that fit the beat',
          ],
        },
      },
      {
        say: 'Start with the sections. Most pop, rock and folk songs are built from just three kinds of block, repeated in different orders.',
        board: {
          title: 'The sections',
          lines: [
            'Verse: tells the story; new words each time, same melody',
            'Chorus: the main message; the same words every time',
            'Bridge: a change of view; new melody and chords, once',
            'Pre-chorus: a short lift that leads into the chorus',
          ],
        },
      },
      { say: 'The chorus is the heart. It usually holds the title and the hook, the line a listener remembers. It is often the highest and loudest part.' },
      { say: 'Keep each verse the same length and shape. If the first has eight lines, the second should too. The ear learns the plan and enjoys it.' },
      { say: 'The verses carry the details. Each one moves the story along. The chorus then comes back and says what it all means.' },
      {
        say: 'Now put sections in order. These are the four forms you will meet most. Copy them down.',
        board: {
          title: 'Common song forms',
          lines: [
            'Strophic: verse after verse, one melody (Amazing Grace)',
            'Verse-chorus: V C V C B C (most pop songs)',
            'AABA: the 32-bar form; the B is the bridge',
            '12-bar blues: one 12-bar chord pattern, repeated',
          ],
        },
      },
      {
        check: {
          ask: 'Which section is sung with the same words every time and usually has the song\'s title in it?',
          replies: ['The bridge', 'The verse', 'The chorus', 'The pre-chorus'],
          right: 2,
          why: 'The section that repeats with the same words, and holds the title and the hook, is the chorus. Verses change their words each time, and the bridge happens once.',
        },
      },
      { say: 'The bridge gives relief. It comes after the second chorus and brings new chords, a new melody and often a new view. Then the last chorus feels bigger.' },
      { say: 'In AABA form, each section is eight bars, so 32 bars in all. The A returns three times, and the B, a bridge, is the one contrast in the middle.' },
      {
        say: 'Now the words. Beginners write about feelings. Professionals write about things. Compare these two ways of saying the same idea.',
        board: {
          title: 'Show, do not tell',
          lines: [
            'Telling: "I miss you so much, I feel so lonely."',
            'Showing: "Your coffee cup is cold beside the sink."',
            'A concrete image: something you can see, hear or touch',
            'One idea per song, one image per line',
          ],
        },
      },
      { say: 'Aim for one idea per song. A song about leaving home can contain a coat, a door, a light, but not your whole life story.' },
      { say: 'A listener fills in the feeling when you give a good image. If you name the feeling, you do their work for them and the line goes flat.' },
      {
        say: 'Rhyme glues lines together. These are the three patterns to know. Near rhymes, like "home" and "alone", are fine and often better than exact ones.',
        board: {
          title: 'Rhyme schemes',
          lines: [
            'AABB: lines 1 and 2 rhyme, lines 3 and 4 rhyme',
            'ABAB: alternate lines rhyme',
            'ABCB: only lines 2 and 4 rhyme (very common in songs)',
            'Near rhyme: "home" and "alone"',
          ],
        },
      },
      {
        lab: {
          title: 'Fit the words to the beat',
          at: 2,
          intro: 'Come to the drum corner. We will tap a steady beat and speak lyrics over it. Listen for which words land on the strong beats.',
          steps: [
            {
              do: 'Say "I\'m WALKing HOME" with the stresses on beats 1 and 3',
              see: 'The stressed syllables, WALK and HOME, fall on the strong beats. It sounds natural, as if the words were made to be sung.',
            },
            {
              do: 'Shift the stress so "-ing" lands on the strong beat',
              see: 'Now "I\'m walk-ING HOME" with ING on the beat. It sounds wrong, like a stranger with an accent. The ear expects stressed syllables on the beat.',
            },
            {
              do: 'Place the word "tonight" on the beat',
              ask: 'The word "tonight" is said "toNIGHT". Which syllable belongs on the strong beat?',
              replies: ['"to"', '"night"', 'It does not matter'],
              right: 1,
              why: 'The stress is on the second syllable, so "night" takes the strong beat. Putting "to" there would sound like "TOnight", a different, wrong word.',
            },
            {
              do: 'Cram twelve syllables into one bar',
              see: 'The words tumble over each other and the singer rushes. The fix is to cut words or to spread the line across two bars.',
            },
          ],
          record: 'In your own words: why do stressed syllables belong on strong beats?',
          after: 'That match of word stress and beat is called prosody. Getting it right is half of good lyric writing.',
        },
      },
      {
        check: {
          ask: 'Which pair of words is a near rhyme, a pair that is close but not exact?',
          replies: ['"home" and "alone"', '"night" and "light"', '"sink" and "think"', '"in" and "begin"'],
          right: 0,
          why: 'Home and alone share a vowel sound but not the final consonant, so they are a near rhyme. The other pairs rhyme exactly. Near rhymes often sound more natural in a lyric.',
        },
      },
      {
        code: {
          title: 'Write a four-line verse that shows',
          kind: 'write',
          prompt: 'Write a four-line verse about coming home or leaving a place. Use things you can see, hear or touch. Do not name the feeling: leave out sad, happy, lonely, love and angry. Put each line on its own line.',
          starter: 'I feel so lonely when you\'re gone\nI am so sad and all alone\nMy heart is broken, I am blue\nI\'m lonely, sad and missing you',
          tests: [
            { name: 'Exactly four lines', uses: '^[^\\n]+(\\n[^\\n]+){3}\\s*$' },
            { name: 'One block, no blank lines', paragraphs: [1, 1] },
            { name: 'About 16 to 60 words', words: [16, 60] },
            { name: 'No naming of the feeling', lacks: '\\b(sad|happy|lonely|love|angry)\\b', flags: 'i' },
          ],
          hints: [
            'Look around a room or a doorway. What would a camera see? A cup, a coat, a light.',
            'Swap each feeling line for a thing: "I miss you" becomes "your coat is still on its hook".',
          ],
          solution: 'The porch light hums, the moths go round and round\nYour coffee cup is cold, no other sound\nThe screen door knocks, but nobody comes in\nI leave your coat on its hook and let the night begin',
          review: 'Look for concrete images and no naming of the feeling. Praise one strong image, then point to the one line that still tells instead of shows.',
          after: 'Notice how much a cold cup says. The listener supplies the feeling.',
        },
      },
      {
        solve: {
          title: 'How long is the bridge?',
          prompt: 'A song is in 32-bar AABA form, with all four sections the same length. How many bars long is the bridge, the B section?',
          answer: 8,
          unit: 'bars',
          hints: [
            'There are four sections that share the 32 bars equally.',
            '32 divided by 4.',
          ],
          solution: 'Four equal sections share 32 bars, so each is 32 ÷ 4 = 8 bars. The bridge, the B section, is 8 bars.',
          after: '8 bars. Many jazz standards and Broadway songs use exactly this plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what job does each of the verse, the chorus and the bridge do in a song?',
          look: ['story', 'chorus', 'hook', 'bridge', 'contrast', 'title'],
          model: 'The verse tells the story with new words each time. The chorus repeats the main message and the title, the hook. The bridge comes once and gives contrast, new chords and a new view, before the last chorus.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Verses tell the story with new words, the chorus repeats the message and the title, and the bridge gives one contrast.',
      'Common forms: strophic, verse-chorus, 32-bar AABA and the 12-bar blues.',
      'Show with concrete images instead of naming feelings, and put stressed syllables on strong beats.',
    ],
    words: [
      { term: 'verse', means: 'the section that tells the story, new words, same melody' },
      { term: 'chorus', means: 'the repeating section with the main message and title' },
      { term: 'bridge', means: 'a contrasting section that appears once, late in the song' },
      { term: 'hook', means: 'the catchy line or phrase a listener remembers' },
      { term: 'prosody', means: 'matching the stress of words to the strong beats' },
      { term: 'AABA', means: 'a 32-bar form: two A sections, a bridge, then A again' },
    ],
    homework: {
      deed: 'Map the form of a song you love and write a chorus',
      how: 'Pick a favorite song and write down its sections in order with their bar counts. Then write a four-line chorus of your own with a title in it, using one concrete image. Say it aloud on a beat.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mus203-3',
    title: 'Arranging for instruments and voices',
    minutes: 13,
    goals: [
      'Give each part of an arrangement its job and its own register',
      'Build a song from sparse to full across its sections',
      'Transpose a part for an instrument that sounds differently from its written note',
    ],
    steps: [
      {
        say: 'You have a melody, words and a form. Now the question is: who plays what? That decision is an arrangement.',
        board: {
          title: 'MUS 203 · Lesson 3: Arranging',
          lines: [
            'Roles: melody, harmony, bass, rhythm, color',
            'Register: give every part its own space',
            'Build: sparse to full, and back',
            'Transposing instruments',
          ],
        },
      },
      { say: 'The same song can be a lone guitar, a full band or a string quartet. The notes may not change, but the arrangement changes everything.' },
      {
        say: 'Every part in an arrangement has a job. If two parts do the same job in the same place, one of them is probably not needed.',
        board: {
          title: 'Roles in an arrangement',
          lines: [
            'Melody: the tune; often the voice',
            'Harmony: the chords; piano, guitar, strings',
            'Bass: the foundation; bass guitar, cello, left hand',
            'Rhythm: the pulse; drums, shaker, strumming',
            'Color: fills, countermelodies, a solo instrument',
          ],
        },
      },
      { say: 'Now, space. Think of frequency as a room. If every part sits in the same register, they crowd each other and the mix turns muddy.' },
      {
        say: 'Know the ranges. Here are the usual comfortable ranges of voices and the lowest notes of some instruments. Copy them down.',
        board: {
          title: 'Rough ranges',
          lines: [
            'Soprano C4–A5 · Alto G3–E5 · Tenor C3–A4 · Bass E2–E4',
            'Bass guitar: lowest note E1',
            'Cello: lowest note C2',
            'Guitar: lowest note E2',
            'Violin: lowest note G3; flute: lowest C4',
          ],
        },
      },
      { say: 'Low notes also need more room than high ones. Two low parts a third apart sound thick. The same two parts higher up sound clear.' },
      { say: 'So a bass takes the bottom, chords sit in the middle, and the melody rides on top. If the guitar plays the same low notes as the bass, they collide.' },
      {
        check: {
          ask: 'A song has a bass guitar and a cello both playing the same low line, and the melody is also low. The mix sounds muddy. What should you do?',
          replies: [
            'Add another low instrument',
            'Move the melody up to a higher register, away from the bass',
            'Make the bass louder',
            'Play everything in unison',
          ],
          right: 1,
          why: 'Muddiness comes from parts crowding one register. Moving the melody up gives it room above the bass. Adding more low parts or more volume makes it worse.',
        },
      },
      {
        say: 'Next, time. A song should grow. A common plan is to start sparse and add layers, like turning up the light in a room a bit at a time.',
        board: {
          title: 'A build across a song',
          lines: [
            'Verse 1: voice and one chordal instrument',
            'Chorus 1: add drums and bass',
            'Verse 2: back to a little less; add one new color',
            'Bridge: strip back, or change the sound',
            'Last chorus: everything, plus a harmony voice',
          ],
        },
      },
      { say: 'Listen to any song and track one instrument. You will find it drops out for a section, or arrives late. Those choices were made on purpose.' },
      { say: 'Contrast is the point. The chorus feels big because the verse was smaller. The bridge feels fresh because you pulled things away.' },
      { say: 'Singers can double the tune a third or a sixth above to make harmony, or sing it in unison for strength. Doubling in octaves makes a part sound huge.' },
      {
        lab: {
          title: 'Build a groove one layer at a time',
          at: 2,
          intro: 'Come to the drum corner. We will build a groove, layer by layer, and then take it apart. Notice what each part adds.',
          steps: [
            {
              do: 'Play the bass drum alone on beats 1 and 3',
              see: 'A low, steady heartbeat. It gives the pulse, nothing else. The sound is wide open: a lot of space for other parts to fill.',
            },
            {
              do: 'Add the snare on beats 2 and 4',
              see: 'Now the groove has a drive and a shape: boom, clap, boom, clap. The backbeat has made it a groove.',
            },
            {
              do: 'Add a shaker on every eighth note',
              see: 'The shaker fills the gaps with a high, fast shimmer. It sits in a different register from the drums, so all three are heard.',
            },
            {
              do: 'Strip back to the bass drum and a voice for the bridge',
              ask: 'Why strip the arrangement back at the bridge before the last chorus?',
              replies: [
                'Because players get tired',
                'Contrast: when everything returns, the last chorus feels bigger',
                'To save time',
              ],
              right: 1,
              why: 'A listener feels a change most when something is taken away first. Dropping to almost nothing sets up the big return. Contrast gives the arrangement its shape.',
            },
          ],
          record: 'In your own words: which layer changed the feel of the groove most, and why?',
          after: 'Layers, space and contrast: that is arranging. A pro does exactly this, with more instruments.',
        },
      },
      {
        say: 'One more practical matter. Some instruments are written at one pitch and sound at another. A B-flat trumpet sounds a whole step lower than written.',
        board: {
          title: 'Transposing instruments',
          lines: [
            'B♭ trumpet and clarinet: sound a major 2nd below written',
            'A written C on B♭ trumpet sounds B♭',
            'Alto sax (E♭): sounds a major 6th below written',
            'Concert pitch = what really sounds',
            'To write the part: raise it a whole step for a B♭ trumpet',
          ],
        },
      },
      {
        check: {
          ask: 'You want a B-flat trumpet to sound a concert F. Which note do you write for the trumpet?',
          replies: ['E♭', 'G', 'F', 'D'],
          right: 1,
          why: 'A B♭ trumpet sounds a whole step lower than written, so you write a whole step higher than the sound you want. F up a whole step is G.',
        },
      },
      {
        solve: {
          title: 'Transpose a trumpet part',
          prompt: 'A B-flat trumpet sounds a major second (a whole step) below the note written for it. The trumpet reads a written D. What concert note is heard? Type the letter.',
          answer: 'C',
          accept: ['c', 'C natural'],
          hints: [
            'The sounding note is a whole step lower than the written one.',
            'A whole step down from D is two half steps down.',
          ],
          solution: 'The trumpet sounds a whole step below what it reads. A whole step down from D is C. A written D sounds as a concert C.',
          after: 'Written D, sounding C. Every transposing part you write uses the same step.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you arrange a song for voice, guitar, bass and drums across its verse, chorus and bridge?',
          example: 'Verse 1: voice and guitar only. Chorus: add bass and drums. Bridge: strip back to voice and bass. Last chorus: everything, with a harmony above the voice.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Every part has a job (melody, harmony, bass, rhythm, color) and its own register, or the mix turns muddy.',
      'Build from sparse to full, and pull parts away before the big return, so contrast gives the song its shape.',
      'Transposing instruments sound at a different pitch from the one written: a B♭ trumpet sounds a whole step lower.',
    ],
    words: [
      { term: 'arrangement', means: 'the choice of who plays what, and when' },
      { term: 'register', means: 'how high or low a part sits' },
      { term: 'countermelody', means: 'a second melody that plays under or around the tune' },
      { term: 'doubling', means: 'two parts playing the same line, in unison or an octave apart' },
      { term: 'concert pitch', means: 'the pitch that actually sounds, not the one written' },
      { term: 'transposing instrument', means: 'an instrument whose written note differs from its sound' },
    ],
    homework: {
      deed: 'Plan an arrangement of one of your songs',
      how: 'On paper, make a chart with the song\'s sections across the top and instruments down the side. Mark which instruments play in each section so that the song builds, and pull parts away before the final chorus.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mus203-4',
    title: 'Notating, recording and sharing your song',
    minutes: 14,
    goals: [
      'Write a song down as a lead sheet and transpose it to a new key',
      'Capture a first demo and name the tools for the job',
      'Explain in plain terms who owns a song in the U.S. and how to share it',
    ],
    steps: [
      {
        say: 'A song only really exists once other people can learn it, hear it and find it. That means writing it down, recording it and sharing it.',
        board: {
          title: 'MUS 203 · Lesson 4: Notate, record, share',
          lines: [
            'The lead sheet: a song on one page',
            'A first recording: the demo',
            'Copyright: who owns the song',
            'Sharing it with the world',
          ],
        },
      },
      {
        say: 'Start with paper. There are three common ways to write a song down. Which one you pick depends on who will read it.',
        board: {
          title: 'Ways to write a song down',
          lines: [
            'Chord chart: chords and lyrics only (fast, for a band)',
            'Lead sheet: melody, chord symbols and lyrics (one page)',
            'Full score: every part on its own staff',
            'Pop and jazz players read lead sheets and chord charts',
          ],
        },
      },
      { say: 'A lead sheet has the melody on one staff, the chord symbols written above it, and the lyrics under the notes. A band can play from it in minutes.' },
      { say: 'It leaves room. The bass player chooses a bass line and the pianist chooses a voicing. A lead sheet gives structure and trusts the players.' },
      { say: 'MuseScore is free and widely used for notation. It prints a PDF and exports MIDI, a file of the notes you can load into a recording program.' },
      {
        check: {
          ask: 'You want a four-piece band to learn your song quickly at the next rehearsal. What do you hand them?',
          replies: [
            'A full orchestral score',
            'Only the lyrics',
            'A lead sheet or chord chart',
            'A recording with no chords written down',
          ],
          right: 2,
          why: 'A lead sheet or chord chart tells a band the chords, the form and the melody on one page. A full score is overkill, and lyrics alone carry no chords.',
        },
      },
      {
        lab: {
          title: 'From the page to the keys',
          at: 1,
          intro: 'Come to the piano. Ravi has your lead sheet. We will play it at two tempos and talk through what the page does and does not say.',
          steps: [
            {
              do: 'Play from the lead sheet at 60 beats per minute',
              see: 'Ravi plays the melody with the chords C, Am, F and G underneath. One beat takes one second. It is slow and easy to follow, a good speed for learning.',
            },
            {
              do: 'Play it at 120 beats per minute',
              ask: 'At 120 beats per minute in 4/4, how long does a four-bar phrase take?',
              replies: ['4 seconds', '8 seconds', '16 seconds'],
              right: 1,
              why: 'Four bars of 4/4 is 16 beats. At 120 beats per minute each beat lasts half a second, so 16 × 0.5 = 8 seconds.',
            },
            {
              do: 'Play the chords two different ways',
              see: 'First Ravi plays block chords, then a rolling pattern. The lead sheet says only C, Am, F, G, so both are right. The pianist chooses.',
            },
            {
              do: 'Play with a click track',
              see: 'A steady click counts the beat in headphones. Parts played to it line up later, like bricks laid to a string. It is how most recordings are built.',
            },
          ],
          record: 'In your own words: what does a lead sheet tell the player, and what does it leave to them?',
          after: 'A page that says what matters and trusts the player is a good lead sheet.',
        },
      },
      { say: 'Singers differ. If the melody sits too high, move the whole song to a new key: every chord shifts by the same distance. I vi IV V stays I vi IV V.' },
      {
        say: 'Now record. You do not need a studio. A voice memo on a phone is a perfectly good first demo, and many hit songs began that way.',
        board: {
          title: 'A first recording',
          lines: [
            'Demo: a rough recording to capture the idea',
            'Audio: real sound; MIDI: the notes, no sound',
            'DAW: the program for recording and editing',
            'Free choices: Audacity, GarageBand (Mac)',
            'Tracking: recording one part at a time to a click',
          ],
        },
      },
      { say: 'A DAW, digital audio workstation, is where tracks stack up. You record a guitar, then a voice, then add drums, each on its own track.' },
      { say: 'In a DAW you can fix a wrong note or move a part later. That freedom is why many writers record first and polish after.' },
      { say: 'Name your files clearly and save new versions as you go, like "song_v3". Back them up in a second place. Losing a good take is a very bad day.' },
      {
        say: 'Last, who owns it? In the U.S., you own the copyright in an original song as soon as it is written down or recorded. There are two copyrights.',
        board: {
          title: 'Copyright in the U.S.',
          lines: [
            'It exists once the work is fixed: written or recorded',
            'Two copyrights: the song, and the sound recording',
            'Registering with the Copyright Office is extra protection',
            'Mailing yourself a copy does not replace registering',
            'Check your own country\'s laws; they differ',
          ],
        },
      },
      { say: 'In the U.S. you must register before you can sue, and early registration allows more damages. The term is your life plus 70 years.' },
      { say: 'To share it, post it on a site like Bandcamp or SoundCloud, or play it live. Releasing a recording of another writer\'s song needs a license.' },
      {
        check: {
          ask: 'You write a song and record it on your phone. In the U.S., when do you own the copyright?',
          replies: [
            'Only after you mail yourself a copy',
            'Only after you register it',
            'As soon as the song is written or recorded',
            'Only after you sell it',
          ],
          right: 2,
          why: 'Copyright arises automatically once an original work is fixed. Registration adds legal strength, and a mailed copy does not replace it. Selling is not needed.',
        },
      },
      {
        solve: {
          title: 'Transpose a lead sheet',
          prompt: 'Your song in C uses the chords C, Am, F, G (I vi IV V). A singer needs it in G major. Write the same four chords in G, in the same order, separated by spaces.',
          answer: 'G Em C D',
          accept: ['G, Em, C, D', 'g em c d', 'G-Em-C-D'],
          hints: [
            'G major has one sharp: G A B C D E F♯. Build the same I vi IV V on it.',
            'I is G, vi is E minor, IV is C, V is D.',
          ],
          solution: 'In G major, the scale is G A B C D E F♯. The I chord is G, vi is E minor, IV is C and V is D. The chords are G, Em, C, D.',
          after: 'G Em C D. Same song, new key: any lead sheet can be moved this way.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a lead sheet, and who owns your song in the U.S.?',
          look: ['melody', 'chord', 'lyrics', 'copyright', 'recording', 'fixed'],
          model: 'A lead sheet is a one-page chart with the melody, chord symbols and lyrics. In the U.S. the writer owns the copyright once the song is written or recorded; the song and the recording are two copyrights.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A lead sheet carries melody, chords and lyrics on one page; MuseScore is a free way to write one.',
      'A demo can be a phone recording; tracking to a click in a DAW lets you stack parts that line up.',
      'In the U.S., copyright exists once a song is written or recorded; registering adds legal strength; the song and the recording are two copyrights.',
    ],
    words: [
      { term: 'lead sheet', means: 'a one-page chart: melody, chord symbols and lyrics' },
      { term: 'demo', means: 'a rough recording that captures a song idea' },
      { term: 'DAW', means: 'digital audio workstation: the program for recording and editing' },
      { term: 'MIDI', means: 'a file of notes and timing, not sound itself' },
      { term: 'click track', means: 'a steady beat in headphones to record to' },
      { term: 'copyright', means: 'the legal ownership of an original work, from the moment it is fixed' },
    ],
    homework: {
      deed: 'Write a lead sheet for your song and record a demo',
      how: 'Put your song on one page: melody, chord symbols above, lyrics below. Then record a simple demo on your phone. Name it clearly with a version number and save a copy to a second place.',
      link: 'https://musescore.org',
    },
  },
  {
    "id": "mus203-5",
    "title": "Revising a melody until it sings",
    "minutes": 12,
    "goals": [
      "Test a draft melody for range, peak, leaps and ending",
      "Fix a flawed melody with one change at a time",
      "Check your own tune by singing it without an instrument"
    ],
    "steps": [
      {
        "say": "Unit 1 taught you what a melody is made of. Today we fix one. Writers draft fast and revise slowly, and the revising is where tunes get good.",
        "board": {
          "title": "MUS 203 · Lesson 5: Revising",
          "lines": [
            "Draft fast, revise slowly",
            "Four tests: range, peak, leaps, ending",
            "Change one thing at a time",
            "Always sing it back"
          ]
        }
      },
      {
        "say": "Here is my rule. The first version of a melody is a sketch. Nobody owes it loyalty, and almost every good song has a draft that was worse."
      },
      {
        "say": "Run any draft through four tests. They take a minute, and each one points at a repair you already know from Unit 1.",
        "board": {
          "title": "The four tests",
          "lines": [
            "Range: can an ordinary voice sing it? About an octave",
            "Peak: is there one high point, and is it placed on purpose?",
            "Leaps: is each big leap balanced by a step back?",
            "Ending: does each phrase end where you mean it to?"
          ]
        }
      },
      {
        "say": "Range first. Count the semitones from the lowest note to the highest. An octave is twelve. Past about a tenth, most untrained voices run out."
      },
      {
        "say": "Peak next. A phrase with three equally high notes has no focus. Choose one note to be the top and let the rest lead up to it or fall away."
      },
      {
        "say": "Leaps come third. A leap is not a fault, it is a tool. The fault is a pile of them with no step in between to let the voice settle."
      },
      {
        "say": "Let us run a real draft. It is in C major and written as scale degrees: 1 is C, 3 is E, 5 is G, and a small 8 is the C above.",
        "board": {
          "title": "A draft to repair",
          "lines": [
            "Draft: 1 1 1 1 2 1 1 1",
            "Range: 2 semitones. Peak: weak",
            "Leaps: none. Motion: almost none",
            "Ending: on 1, finished, but nothing came before it"
          ]
        }
      },
      {
        "say": "This draft passes the leaps test, because it has none, and fails everything else. Staying on one note is not a shape. The ear has nothing to follow."
      },
      {
        "say": "Ending last. Check where each phrase stops. A question phrase may stop on any note but home, and an answer phrase should stop on home."
      },
      {
        "say": "Fix one thing. Give it a motif with a little leap: 1 1 3, then answer it with 2 2 5. Now there is a rise, a repeat and a question."
      },
      {
        "check": {
          "ask": "A draft melody has a range of 19 semitones. Which test does it most clearly fail?",
          "replies": [
            "Peak",
            "Range",
            "Ending",
            "Leaps"
          ],
          "right": 1,
          "why": "An octave is 12 semitones, and 19 is a fifth beyond that. Most voices cannot sing it comfortably. Range is the first test to fail; a leap may also be in there."
        }
      },
      {
        "say": "Now a harder case. Here the leaps are the problem. Watch how a single repair, stepping back after the big jump, rescues it.",
        "board": {
          "title": "Repairing leaps",
          "lines": [
            "Draft: 1 6 2 7 3 8",
            "Every note is a leap of a sixth or seventh",
            "Repair: 1 3 2 5 4 3",
            "Same start, but now steps follow the leap",
            "Sing both. Which can you remember?"
          ]
        }
      },
      {
        "say": "Notice what I kept: the starting note and the general rise. A repair keeps what works. It does not throw the whole tune out."
      },
      {
        "say": "A good habit: record every version, even bad ones. Next week \"v1\" may show you which idea you liked first, and you can go back to it."
      },
      {
        "check": {
          "ask": "You change the notes, the rhythm and the ending of a draft all at once, and it sounds worse. What is the best next step?",
          "replies": [
            "Change three more things",
            "Go back and change one thing at a time",
            "Give up on the song",
            "Make the tune faster"
          ],
          "right": 1,
          "why": "If you change everything at once you cannot tell which change helped. Revert, change one thing, listen, and keep or undo it."
        }
      },
      {
        "lab": {
          "title": "Repair a draft with Ravi",
          "at": 1,
          "intro": "Come to the piano. Ravi has a draft melody with problems. We will find each fault by ear, then repair it.",
          "steps": [
            {
              "do": "Hear the draft: 1 1 1 1 2 1 1 1",
              "see": "Ravi plays it on one pitch with one tiny step. It sounds like a doorbell. Nothing rises, nothing answers, and you forget it as soon as it stops."
            },
            {
              "do": "Hear the leap draft: 1 6 2 7 3 8",
              "ask": "Ravi plays notes that jump about. What is wrong with this draft?",
              "replies": [
                "The range is too small",
                "Every move is a big leap, and none is balanced by a step",
                "It ends in the wrong key"
              ],
              "right": 1,
              "why": "Each note is a sixth or a seventh from the last one. The line has no steps to let the ear and the voice settle."
            },
            {
              "do": "Hear the repair: 1 3 2 5 4 3",
              "see": "Ravi plays it. It starts the same way, but each leap is followed by a step back, and it finishes calmly on 3. You can hum it after one hearing."
            },
            {
              "do": "Hear two endings for the repair",
              "ask": "One ends on 3 and one ends on 1. Which one sounds finished?",
              "replies": [
                "The one on 3",
                "The one on 1",
                "Neither"
              ],
              "right": 1,
              "why": "Scale degree 1 is home, so ending there sounds finished. Ending on 3 is stable but open. Use 3 for a question and 1 for the answer."
            }
          ],
          "record": "In your own words: which test caught each draft, and which single change fixed it?",
          "after": "You just did what a songwriter does every day: find the weak spot and repair only that."
        }
      },
      {
        "solve": {
          "title": "Measure a melody's range",
          "prompt": "A melody's lowest note is G3 and its highest is E4. How many semitones separate them? Count every half step from G3 up to E4.",
          "answer": 9,
          "unit": "semitones",
          "hints": [
            "From G up to C is 5 semitones.",
            "Then from C up to E is 4 more."
          ],
          "solution": "G3 up to C4 is 5 semitones (G to G♯, A, A♯, B, C). C4 up to E4 is 4. Together: 5 + 4 = 9 semitones, which is less than an octave, so the range is easy to sing.",
          "after": "Nine semitones, a comfortable verse range."
        }
      },
      {
        "solve": {
          "title": "Develop a motif",
          "prompt": "In C major, a motif is E E G (scale degrees 3 3 5). Move the whole shape up two scale steps as a sequence. Write the three notes, separated by spaces.",
          "answer": "G G B",
          "accept": [
            "G, G, B",
            "g g b",
            "G-G-B"
          ],
          "hints": [
            "Two scale steps up from E is G; from G it is B.",
            "Move each note up two letters in the scale: E to G, G to B."
          ],
          "solution": "Up two scale steps: E becomes G, E becomes G, and G becomes B. The sequence is G G B, the same shape on a higher starting note.",
          "after": "A sequence like that can build a whole phrase from three notes."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what are the four tests for a draft melody, and why change only one thing at a time?",
          "look": [
            "range",
            "peak",
            "leaps",
            "ending",
            "one",
            "sing"
          ],
          "model": "The four tests are range, peak, leaps and ending. Changing one thing at a time lets you hear whether each change helped, so you can keep or undo it."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Test every draft for range, peak, leaps and ending.",
      "Repair the weakest part and keep what works.",
      "Change one thing at a time so you can hear what helped.",
      "A melody you can hum after one hearing is doing its job."
    ],
    "words": [
      {
        "term": "draft",
        "means": "a first rough version of a tune, meant to be revised"
      },
      {
        "term": "semitone",
        "means": "the smallest step on a piano, one key to the next"
      },
      {
        "term": "sequence",
        "means": "the same shape repeated starting on a higher or lower note"
      },
      {
        "term": "peak",
        "means": "the highest note of a phrase"
      },
      {
        "term": "revise",
        "means": "to improve a draft by changing one part at a time"
      }
    ],
    "homework": {
      "deed": "Revise one melody with the four tests",
      "how": "Take a short melody of your own, or hum one into a phone voice memo. Then: 1) Write down its lowest and highest notes, or hum low and high and note how wide it feels. 2) Answer the four tests: range, peak, leaps, ending. 3) Change ONE thing and record the new version. 4) Label both versions \"v1\" and \"v2\" and keep them.",
      "link": "https://musescore.org"
    }
  },
  {
    "id": "mus203-6",
    "title": "Lyrics that fit the music",
    "minutes": 12,
    "goals": [
      "Count syllables and stresses so words fit a melody",
      "Use perfect and near rhymes on purpose",
      "Revise a verse by showing a detail instead of naming a feeling"
    ],
    "steps": [
      {
        "say": "Words and music have to agree. This is the craft of fitting a lyric to a tune, and it is a skill you can practice like scales.",
        "board": {
          "title": "MUS 203 · Lesson 6: Lyrics",
          "lines": [
            "Count syllables, mark stress",
            "Rhyme: perfect, near, and none",
            "Show a detail, do not just say the feeling",
            "Read the lyric aloud, then sing it"
          ]
        }
      },
      {
        "say": "In Unit 1 you learned the verse, chorus and bridge. Now we look at the line itself, because a good form with clumsy lines still sounds clumsy."
      },
      {
        "say": "Start with syllables. Each syllable gets one note, or sometimes two. Lines that are meant to match should have close to the same count.",
        "board": {
          "title": "Counting and stress",
          "lines": [
            "A syllable is one beat of a word: to-night has 2",
            "Stressed syllables belong on strong beats",
            "to-NIGHT: the stress is on night",
            "Mark each line: da DUM da DUM da DUM",
            "Lines meant to match: same count, give or take one"
          ]
        }
      },
      {
        "say": "Say your line out loud and tap the stresses. If a stressed syllable lands off the beat, the words sound wrong, and you will hear it right away."
      },
      {
        "say": "Do not trust your eyes for this. A line can look perfect on paper and feel crooked in the mouth. Your voice is the test."
      },
      {
        "check": {
          "ask": "A line has the words \"I walk alone\" set to the notes of a four-beat bar. Which syllable is unstressed and should avoid the strongest beat?",
          "replies": [
            "walk",
            "-lone",
            "Every syllable is stressed",
            "a-"
          ],
          "right": 3,
          "why": "In \"I walk a-LONE\" the stressed syllables are \"walk\" and \"lone\". The \"a-\" is weak, so it belongs off the strong beats."
        }
      },
      {
        "say": "Rhyme next. Rhyme is a signal that a line has ended, and listeners love it. But it comes in more than one flavor.",
        "board": {
          "title": "Kinds of rhyme",
          "lines": [
            "Perfect: night / light (same vowel and ending)",
            "Near (slant): home / alone (similar, not exact)",
            "No rhyme: sometimes the point",
            "Pattern: ABAB, AABB, ABCB",
            "Do not twist the sense to force a rhyme"
          ]
        }
      },
      {
        "say": "Near rhyme is a modern favorite. Pop and hip-hop writers use it all the time because it sounds natural and avoids the singsong of perfect rhyme."
      },
      {
        "say": "You can also rhyme inside a line. \"Rain on the lane\" rhymes within itself. Inside rhyme makes a line feel quick and gives it a little snap."
      },
      {
        "say": "The biggest trap is the forced rhyme. If you bend a line's meaning just to land a rhyme, the listener feels the strain without knowing why."
      },
      {
        "check": {
          "ask": "A line reads \"I felt so sad that day / the sky was cold and gray\". Which revision follows the advice to show a detail?",
          "replies": [
            "I was very sad all day",
            "My coffee went cold and I never touched it",
            "I felt so sad and so blue",
            "The sadness was so sad that day"
          ],
          "right": 1,
          "why": "The coffee gone cold is something a listener can picture. Naming the feeling again, however you word it, tells them instead of showing them."
        }
      },
      {
        "say": "Showing a detail is the oldest trick in songwriting. A picture sticks in the memory far longer than a label for a feeling.",
        "board": {
          "title": "Show, do not tell",
          "lines": [
            "Tell: \"I miss you\"",
            "Show: \"Your coat is still hanging by the door\"",
            "One true detail beats three general words",
            "Use the five senses: see, hear, touch, taste, smell",
            "Keep the feeling; change how you deliver it"
          ]
        }
      },
      {
        "say": "You do not need to be dramatic. Small, ordinary details are best: a bus stop, a key, a kitchen light. Listeners recognize their own lives in them."
      },
      {
        "say": "Another tip: repeat a key word on purpose. A repeated word, set to a repeated note, is how a chorus line gets stuck in somebody's head."
      },
      {
        "solve": {
          "title": "Count the syllables",
          "prompt": "Count the syllables in this line: \"I walk alone down the road tonight\". Remember that \"alone\" has two syllables and \"tonight\" has two.",
          "answer": 9,
          "unit": "syllables",
          "hints": [
            "I, walk = 2. a-lone = 2 more. Keep going: down, the, road.",
            "Then to-night is 2."
          ],
          "solution": "I (1) walk (2) a-lone (4) down (5) the (6) road (7) to-night (9). The line has 9 syllables.",
          "after": "Nine. Now check that the next line has about the same count."
        }
      },
      {
        "say": "Here is a cheap trick for the counting. Clap once for every syllable as you say the line. Your hands will not miscount."
      },
      {
        "solve": {
          "title": "Match a line length",
          "prompt": "Line 1 of a verse has 9 syllables. Line 2 is \"And I hear my footsteps in the dark\", which is 9 syllables if you count it carefully. Line 3 is \"No one is out here but me\". How many syllables is line 3?",
          "answer": 7,
          "unit": "syllables",
          "hints": [
            "No (1) one (2) is (3).",
            "out (4) here (5) but (6) me (7)."
          ],
          "solution": "No (1) one (2) is (3) out (4) here (5) but (6) me (7). Line 3 has 7 syllables, two fewer than the first two, so it will feel short unless it gets a held note or a pause.",
          "after": "A short line can be good, but it should be a choice."
        }
      },
      {
        "note": {
          "prompt": "Write one line that tells a feeling, then rewrite it showing a detail instead.",
          "example": "Tells: \"I was lonely.\" Shows: \"The radio was the only voice in the house.\""
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Match word stress to the strong beats and keep matching lines close in syllables.",
      "Use perfect rhyme, near rhyme or none, but never twist sense to rhyme.",
      "Show a detail a listener can picture instead of naming a feeling.",
      "Read the lyric aloud before you sing it."
    ],
    "words": [
      {
        "term": "syllable",
        "means": "one beat of a word, like to- and -night"
      },
      {
        "term": "stress",
        "means": "the syllable you say harder; it belongs on a strong beat"
      },
      {
        "term": "perfect rhyme",
        "means": "words that end in the same vowel and sound, like night and light"
      },
      {
        "term": "near rhyme",
        "means": "words that almost rhyme, like home and alone"
      },
      {
        "term": "detail",
        "means": "a specific thing a listener can picture"
      }
    ],
    "homework": {
      "deed": "Write and revise one verse of four lines",
      "how": "Pick a topic from your own day. 1) Write four lines about it. 2) Count the syllables of each line and mark the stressed ones. 3) Find one line that only names a feeling and rewrite it as a picture. 4) Read the verse aloud, then sing or speak it to a steady beat on a phone metronome. Save both versions."
    }
  },
  {
    "id": "mus203-7",
    "title": "Arranging a song section by section",
    "minutes": 13,
    "goals": [
      "Plan what plays in each section of a song on a map",
      "Build energy from verse to chorus with layers, not volume alone",
      "Work out how long a song will run from its bars and tempo"
    ],
    "steps": [
      {
        "say": "Unit 1 gave you roles and registers. Today you plan a whole song with them, section by section, on a single page called an arrangement map.",
        "board": {
          "title": "MUS 203 · Lesson 7: Arrangement map",
          "lines": [
            "List the sections in order",
            "Under each, list who plays",
            "Add layers toward the chorus",
            "Check the total length"
          ]
        }
      },
      {
        "say": "An arrangement map is a grid. Instruments go down the side, sections across the top, and a mark says who plays when. Producers read it."
      },
      {
        "say": "Here is a simple map for a song with five parts. Read it left to right and notice how the grid fills up as the song grows.",
        "board": {
          "title": "A first map",
          "lines": [
            "Intro: guitar only",
            "Verse: guitar + voice",
            "Chorus: guitar + voice + bass + drums",
            "Bridge: piano + voice, no drums",
            "Last chorus: everything, plus a harmony"
          ]
        }
      },
      {
        "say": "Notice that the chorus is not just louder. It is fuller. More parts means more energy, and it works even when you turn the volume down."
      },
      {
        "say": "Think of the map as a staircase. Each section steps up a little, and the last chorus is the top of the stairs."
      },
      {
        "say": "Keep a reserve. If everything plays from the start, the chorus has nowhere to go. Save your biggest sound for the last chorus."
      },
      {
        "say": "A producer's habit: draw the map and argue about it on paper first. Moving a box on a page is far cheaper than recording a part again."
      },
      {
        "check": {
          "ask": "A song starts with the full band playing at once and never changes. What is the main problem?",
          "replies": [
            "The song has too few bars",
            "It has no build, so no section feels bigger",
            "The tempo is too slow",
            "The key is wrong"
          ],
          "right": 1,
          "why": "Energy comes from contrast. If every section is as full as the last, the chorus cannot feel like a lift. Start sparse and add parts."
        }
      },
      {
        "say": "Drums are one of the strongest tools for contrast. The same beat can feel calm or urgent depending on how it is played.",
        "board": {
          "title": "Drums and energy",
          "lines": [
            "Verse: light hi-hat or just a kick",
            "Chorus: full backbeat, snare on 2 and 4",
            "Bridge: drop out, or play half-time",
            "Half-time: snare on beat 3 for a slow, heavy feel",
            "A fill leads into the next section"
          ]
        }
      },
      {
        "lab": {
          "title": "Layer a rhythm at the drum corner",
          "at": 2,
          "intro": "Come to the drum corner. A drummer will play the same song four ways so you can hear how drums change a section.",
          "steps": [
            {
              "do": "Hear the verse: kick and a quiet hi-hat",
              "see": "The drummer plays a soft pulse, kick on 1 and 3, hi-hat on every beat. It supports the voice without drawing attention."
            },
            {
              "do": "Hear the chorus: full backbeat",
              "see": "Now the snare cracks on beats 2 and 4 and the hi-hat opens. The same chords feel twice as big, though nothing about the melody has changed."
            },
            {
              "do": "Hear the bridge in half-time",
              "ask": "The snare moves to beat 3 only. How does the section feel?",
              "replies": [
                "Faster and more frantic",
                "Slower and heavier, a change of mood",
                "Exactly the same as the chorus"
              ],
              "right": 1,
              "why": "Half-time puts the snare on beat 3, so the groove feels like it is moving at half the speed. It gives a bridge a different mood without changing the tempo."
            },
            {
              "do": "Hear a fill into the last chorus",
              "see": "A quick roll around the drums in the last beat of the bar tells the band and the listener that a new section starts on the next downbeat."
            }
          ],
          "record": "In your own words: how did the drums change the feel of each section?",
          "after": "You made four sections out of one groove. That is arranging."
        }
      },
      {
        "say": "Now the clock. Radio edits often run near three minutes, but there is no rule. What matters is knowing how long your own plan takes."
      },
      {
        "say": "The clock matters because a song with balanced bars feels right. Sixteen-bar verses and eight-bar choruses are common, though not required."
      },
      {
        "solve": {
          "title": "How long will the song run?",
          "prompt": "A song in 4/4 at 100 beats per minute has: intro 4 bars, verse 16, chorus 8, verse 16, chorus 8, bridge 8, chorus 8, outro 4. How many minutes does it last? Give the answer to two decimals.",
          "answer": 2.88,
          "tolerance": 0.02,
          "unit": "minutes",
          "hints": [
            "Add the bars: 4 + 16 + 8 + 16 + 8 + 8 + 8 + 4.",
            "72 bars times 4 beats is 288 beats. Divide by 100 beats a minute."
          ],
          "solution": "Bars: 4 + 16 + 8 + 16 + 8 + 8 + 8 + 4 = 72. Beats: 72 × 4 = 288. At 100 beats per minute: 288 ÷ 100 = 2.88 minutes, about 2:53.",
          "after": "Under three minutes. A tight, radio-length song."
        }
      },
      {
        "check": {
          "ask": "The map above shows the bridge with piano and voice only. Why drop the drums there?",
          "replies": [
            "To make the song shorter",
            "To create contrast so the last chorus hits harder",
            "Drums cannot play a bridge",
            "To make the voice louder"
          ],
          "right": 1,
          "why": "Taking something away makes the return feel bigger. When the drums come back after the bridge, the last chorus feels like an arrival."
        }
      },
      {
        "say": "Voices are instruments too. A second voice singing a harmony above or below the melody thickens the chorus without adding another instrument.",
        "board": {
          "title": "Using voices",
          "lines": [
            "Unison: everyone sings the same line",
            "Harmony: a line a third above or below",
            "Backing vocals: \"oohs\" and echoes",
            "Lead stays the clearest; backing sits under it",
            "Save big stacked vocals for the last chorus"
          ]
        }
      },
      {
        "say": "The key to the backing voices is restraint. A harmony that is too loud pulls the listener away from the lead line."
      },
      {
        "say": "A practical tip: arrange for the players you actually have. A string section is no use if you have a phone and a guitar. Use what is there."
      },
      {
        "explain": {
          "ask": "In your own words: what is an arrangement map, and how do you build energy from verse to final chorus?",
          "look": [
            "sections",
            "layers",
            "sparse",
            "chorus",
            "drums",
            "contrast"
          ],
          "model": "An arrangement map lists what plays in each section. Start sparse, add layers toward each chorus, drop parts at the bridge for contrast, and save the fullest sound for the last chorus."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "An arrangement map shows who plays in each section.",
      "Energy comes from layers and contrast, not volume alone.",
      "Drums, half-time and dropping out all change a section's feel.",
      "Beats divided by tempo gives the length: 288 beats at 100 is 2.88 minutes."
    ],
    "words": [
      {
        "term": "arrangement map",
        "means": "a grid of who plays in each section of a song"
      },
      {
        "term": "layer",
        "means": "one more part added to build energy"
      },
      {
        "term": "backbeat",
        "means": "snare on beats 2 and 4"
      },
      {
        "term": "half-time",
        "means": "snare on beat 3, so the groove feels half as fast"
      },
      {
        "term": "fill",
        "means": "a short drum figure leading into a new section"
      },
      {
        "term": "outro",
        "means": "the ending section of a song"
      }
    ],
    "homework": {
      "deed": "Draw an arrangement map for a song you love",
      "how": "Pick a song you know well and listen to it twice. 1) List its sections in order (intro, verse, chorus and so on). 2) Under each, write which instruments or voices you hear. 3) Mark where parts enter or drop out. 4) Note the song's total length and count the sections. Keep the page as a photo or file."
    }
  },
  {
    "id": "mus203-8",
    "title": "Keys, capos and transposing instruments",
    "minutes": 12,
    "goals": [
      "Move a chord progression into a new key",
      "Work out the concert pitch of a B-flat or E-flat instrument",
      "Use a capo to change the key without learning new chords"
    ],
    "steps": [
      {
        "say": "Songs rarely stay in the key they were written in. Singers change, instruments change, and you need to move a song quickly and correctly.",
        "board": {
          "title": "MUS 203 · Lesson 8: New keys",
          "lines": [
            "Transpose: move everything by the same distance",
            "Nashville numbers: chords as numbers",
            "Transposing instruments: written is not sounding",
            "Capo: a clamp that raises guitar pitch"
          ]
        }
      },
      {
        "say": "In Unit 1 you moved one lead sheet from C to G. Today we make that automatic, and we handle the awkward cases that come up in real bands."
      },
      {
        "say": "Transposing is about distance. If you move one note up three semitones, you must move every other note up three semitones as well."
      },
      {
        "say": "The fastest method is to think in numbers. Number the chords by their place in the major scale, and the numbers work in every key.",
        "board": {
          "title": "Nashville numbers",
          "lines": [
            "In C: C = 1, Dm = 2, Em = 3, F = 4, G = 5, Am = 6",
            "A song of 1 - 6 - 4 - 5 is C - Am - F - G in C",
            "In D: 1 - 6 - 4 - 5 is D - Bm - G - A",
            "Write the numbers once; read them in any key",
            "Session players use this system every day"
          ]
        }
      },
      {
        "check": {
          "ask": "A chart says 1 - 4 - 5 in the key of A. Which chords do you play?",
          "replies": [
            "A - D - E",
            "A - C - G",
            "A - E - D",
            "A - D - F♯"
          ],
          "right": 0,
          "why": "In A major the scale is A B C♯ D E F♯ G♯. The 1 chord is A, the 4 chord is D and the 5 chord is E."
        }
      },
      {
        "say": "Now the awkward part. Some instruments are built so that the note they read is not the note that sounds. They are called transposing instruments."
      },
      {
        "say": "When two instruments in the same band are in different keys, always say which one you mean: \"concert C\" or \"your C\"."
      },
      {
        "say": "A B-flat trumpet or clarinet reads a C and sounds a B-flat. The band says the instrument is \"in B-flat\". Concert pitch is the sound the room hears.",
        "board": {
          "title": "Transposing instruments",
          "lines": [
            "B♭ trumpet and clarinet: sound a whole step lower",
            "Written C sounds B♭; written D sounds C",
            "E♭ alto sax: sounds a major sixth lower",
            "Written C on alto sax sounds E♭",
            "Concert pitch: what the piano would play"
          ]
        }
      },
      {
        "say": "This is why you cannot hand a trumpet player the piano part. To sound the same note as the piano, he must read a whole step higher."
      },
      {
        "say": "Not every instrument does this. Flutes, violins, voices and pianos read and sound the same note, so they need no change."
      },
      {
        "solve": {
          "title": "Write a part for the trumpet",
          "prompt": "The piano plays a concert C major chord: C, E, G. A B-flat trumpet must play the same notes. Which written note must it read for the concert note E?",
          "answer": "F#",
          "accept": [
            "F♯",
            "f#",
            "F sharp",
            "f sharp"
          ],
          "hints": [
            "A B♭ instrument sounds a whole step lower than written.",
            "So the written note is a whole step above the sounding note: E up a whole step."
          ],
          "solution": "A B♭ trumpet sounds a whole step below what is written. To sound E, it must read a whole step higher: E up a whole step is F♯. So the written note is F♯.",
          "after": "F sharp. The trumpet part is always written a whole step above the piano."
        }
      },
      {
        "say": "Guitarists have their own trick. A capo clamps across the neck and raises every string a semitone per fret, so old shapes sound in a new key.",
        "board": {
          "title": "The capo",
          "lines": [
            "Capo on fret 1: every chord sounds a semitone higher",
            "Capo on fret 2: a whole step higher",
            "Play familiar shapes; the sound changes key",
            "Playing G shapes with capo 2 sounds as A",
            "Great for matching a singer's range fast"
          ]
        }
      },
      {
        "say": "A capo saves you from learning awkward chords. Barre chords are hard on the hands, and the capo does that job for you."
      },
      {
        "check": {
          "ask": "You play G, Em, C, D shapes with a capo on fret 2. What chords does the audience hear?",
          "replies": [
            "G, Em, C, D",
            "A, F♯m, D, E",
            "F, Dm, B♭, C",
            "A, Fm, D, E"
          ],
          "right": 1,
          "why": "Capo 2 raises everything a whole step. G becomes A, Em becomes F♯m, C becomes D and D becomes E."
        }
      },
      {
        "lab": {
          "title": "Move a song at the piano",
          "at": 1,
          "intro": "Come to the piano. Ravi will play one song in three keys so you can hear that the tune is the same and only the pitch moves.",
          "steps": [
            {
              "do": "Hear the progression in C: C, Am, F, G",
              "see": "Ravi plays it low and warm. It is the key you know from your lead sheet in Unit 1."
            },
            {
              "do": "Hear it in D",
              "ask": "Ravi plays the same numbers 1 - 6 - 4 - 5 starting on D. Which chords does he play?",
              "replies": [
                "D, Bm, G, A",
                "D, Am, G, A",
                "D, Bm, F, A"
              ],
              "right": 0,
              "why": "In D major the chords are D, Em, F♯m, G, A, Bm. So 1 - 6 - 4 - 5 is D, Bm, G, A."
            },
            {
              "do": "Hear it in A, a singer's key",
              "see": "The same numbers give A, F♯m, D, E. The shape of the tune is identical; played from the A below, it simply sits lower, which suits a singer with a lower voice."
            },
            {
              "do": "Try a singer's test: sing the verse in each key",
              "see": "For a low voice, the top note in C feels strained. In A it feels easy. Choosing the key by the singer's range is the whole reason to transpose."
            }
          ],
          "record": "In your own words: how did the numbers 1 - 6 - 4 - 5 help you move the song?",
          "after": "Numbers make any key quick. You can now transpose on the spot."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how do you transpose a song, and why is a B-flat trumpet part written differently from the piano part?",
          "look": [
            "numbers",
            "key",
            "whole step",
            "concert",
            "written",
            "capo"
          ],
          "model": "Use chord numbers to move to any key. A B-flat trumpet sounds a whole step lower than written, so its written part is a whole step higher than the piano's concert pitch."
        }
      },
      {
        "say": "Always check by playing it. If the chart sounds wrong in the new key, count the steps again. Transposing slips are easy to make and easy to hear."
      },
      {
        "say": "One last habit: write the new key at the top of the page, with the capo fret if there is one, so the next player is not guessing."
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Number chords by scale position and read the numbers in any key.",
      "A B♭ instrument sounds a whole step below what it reads; an E♭ alto sax sounds a major sixth below.",
      "A capo on fret n raises every chord by n semitones.",
      "Pick the key to suit the singer, not the sheet."
    ],
    "words": [
      {
        "term": "transpose",
        "means": "to move a song to another key by shifting every note and chord"
      },
      {
        "term": "Nashville numbers",
        "means": "a system that names chords by their number in the scale"
      },
      {
        "term": "concert pitch",
        "means": "the sound the room actually hears"
      },
      {
        "term": "transposing instrument",
        "means": "one whose written note differs from its sounding note"
      },
      {
        "term": "capo",
        "means": "a clamp that raises a guitar's pitch fret by fret"
      }
    ],
    "homework": {
      "deed": "Transpose one song into two new keys",
      "how": "Take a song with three or four chords, yours or a simple one you know. 1) Write its chords as Nashville numbers. 2) Write them out in two other keys. 3) Play or sing it in each, and note which key suits your voice best. 4) If you play guitar, find the capo fret that gives the same result with the shapes you know. Keep your page.",
      "link": "https://musescore.org"
    }
  },
  {
    "id": "mus203-9",
    "title": "The working band: charts and rehearsals",
    "minutes": 13,
    "goals": [
      "Write a one-page rehearsal chart a band can read at sight",
      "Plan a set list with keys and tempos",
      "Send a clear rehearsal email with the files attached"
    ],
    "steps": [
      {
        "say": "Now we go to work. Imagine a local band asks you to teach them your song on Thursday. This lesson is how working players handle that.",
        "board": {
          "title": "MUS 203 · Lesson 9: The band chart",
          "lines": [
            "One page, big enough to read at a glance",
            "Key, tempo, feel at the top",
            "Sections in order, bars counted",
            "Set list and an email to the band"
          ]
        }
      },
      {
        "say": "Here is the case. Dana runs a four-piece band that plays Friday nights. She wants your original song in the set by next week. You have one rehearsal."
      },
      {
        "say": "Nobody will read a score in a rehearsal. They need a chart: one page, large type, nothing that makes them stop and decode."
      },
      {
        "say": "A good chart answers every question before anyone asks. The header is the part players check first and most often.",
        "board": {
          "title": "The header of a chart",
          "lines": [
            "Title and writer",
            "Key: G major",
            "Tempo: 96 beats per minute",
            "Time and feel: 4/4, straight eighths",
            "Form: Intro, V, C, V, C, Bridge, C, Out"
          ]
        }
      },
      {
        "say": "Below the header, write the sections in order. Put the chords over the bars and count them. A bar line makes clear how long each chord lasts."
      },
      {
        "say": "Use a big, plain font. Players read charts in dim rooms at arm's length, and a crowded page makes them miss the changes."
      },
      {
        "say": "Here is a slice of a real chart. Each box is one bar. A slash means \"repeat the last chord\". Rehearsal letters mark where to start.",
        "board": {
          "title": "Reading the body",
          "lines": [
            "[A] Verse x2: | G | G | Em | Em |",
            "| C | C | D | D |",
            "[B] Chorus: | G | D | Em | C | (x2)",
            "Bridge: | Am | Am | C | D | (drums out)",
            "Last chorus: repeat, hold last chord (fermata)"
          ]
        }
      },
      {
        "check": {
          "ask": "The chart says \"[B] Chorus x2\". What does a player do at that mark?",
          "replies": [
            "Play the chorus once",
            "Skip it",
            "Play the chorus section twice in a row",
            "Stop and ask the leader"
          ],
          "right": 2,
          "why": "The x2 means play the section two times. Repeat marks save space and keep a chart to one page."
        }
      },
      {
        "say": "Add the little things that save a rehearsal. A \"stop\" where everyone stops. A \"hits\" mark where the band plays one short chord together. A count-in."
      },
      {
        "say": "Mark the places most likely to go wrong: the key change, the odd bar, the stop. Players forgive a plain chart but not a surprise."
      },
      {
        "say": "A set list is also a working document. Players glance at it on stage, so it should be large, clear and ordered for a reason.",
        "board": {
          "title": "The set list",
          "lines": [
            "Open with energy, not your slowest song",
            "Group by key where you can, to ease changes",
            "Put a ballad after two fast songs",
            "End on the strongest song",
            "Mark key and tempo next to each title"
          ]
        }
      },
      {
        "check": {
          "ask": "A set has songs in G, F, A, E and B-flat in that order. A friend suggests regrouping them. What is the best reason?",
          "replies": [
            "Fewer key changes means fewer mistakes and less retuning",
            "Songs must be in alphabetical order",
            "The audience dislikes some keys",
            "It makes the set longer"
          ],
          "right": 0,
          "why": "A band is calmer when neighboring songs share a key or a capo setting. It is a practical choice, not a rule, and mood and pace still matter more."
        }
      },
      {
        "lab": {
          "title": "Read a chart at the demonstration table",
          "at": 0,
          "intro": "Come to the demonstration table. A chart is laid out for the band. We will read it the way a player does, bar by bar.",
          "steps": [
            {
              "do": "Read the header",
              "see": "Key of G, 96 beats per minute, 4/4 with straight eighths. A player now knows the key, speed and feel before playing a single note."
            },
            {
              "do": "Count the verse",
              "ask": "The verse is | G | G | Em | Em | | C | C | D | D | and played twice. How many bars of verse are played in all?",
              "replies": [
                "8",
                "16",
                "32"
              ],
              "right": 1,
              "why": "The verse is eight bars. It is played twice, so a player plays 16 bars of verse in all. The chart took one line to say it."
            },
            {
              "do": "Spot the bridge",
              "see": "The bridge has the note \"drums out\". The drummer sits quiet for the whole bridge, and the loud return of the last chorus lands harder."
            },
            {
              "do": "Plan the ending",
              "ask": "The chart says \"hold last chord (fermata)\". What does the band do?",
              "replies": [
                "Stop at once",
                "Hold the chord until the leader signals the cutoff",
                "Repeat the chorus"
              ],
              "right": 1,
              "why": "A fermata means hold the chord longer than written. The leader cuts it off with a nod or a hand signal, which is why everyone watches the leader."
            }
          ],
          "record": "In your own words: what must be at the top of a chart, and why?",
          "after": "A good chart saves everyone ten minutes of questions. That is what makes you hireable."
        }
      },
      {
        "say": "Now the email. A clear message does half your job. Write it so someone reading it on a phone in a parking lot knows exactly what to do."
      },
      {
        "say": "Here is a model message to Dana and the band. It is short, it says what to do first, and it makes the files easy to find.",
        "board": {
          "title": "A rehearsal email",
          "lines": [
            "Subject: \"Song chart + demo for Thursday 7 PM\"",
            "Line 1: what you need from them",
            "Line 2: the files attached, with names",
            "Line 3: the key, tempo and the one tricky spot",
            "End with the time and place"
          ]
        }
      },
      {
        "explain": {
          "ask": "In your own words: what goes on a band chart, and what should a rehearsal email say?",
          "look": [
            "key",
            "tempo",
            "form",
            "bars",
            "chart",
            "demo"
          ],
          "model": "A chart has title, key, tempo, feel and form, then sections with chords over counted bars. A rehearsal email says what to do, lists the attached chart and demo, names the key and tempo, and gives the time and place."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "A chart is one page with key, tempo, feel and form at the top.",
      "Count bars and use repeat marks so players do not have to guess.",
      "Order a set list for energy and few key changes.",
      "A short, clear email with named files makes a rehearsal work."
    ],
    "words": [
      {
        "term": "chart",
        "means": "a one-page guide for a band: chords, bars and form"
      },
      {
        "term": "set list",
        "means": "the ordered list of songs for a performance"
      },
      {
        "term": "fermata",
        "means": "a mark to hold a note or chord longer than written"
      },
      {
        "term": "count-in",
        "means": "the beats counted aloud to start a song together"
      },
      {
        "term": "hits",
        "means": "short chords the whole band plays together"
      },
      {
        "term": "form",
        "means": "the order of a song's sections"
      }
    ],
    "homework": {
      "deed": "Write a one-page chart and a rehearsal email",
      "how": "Take one of your songs, or any simple three-chord song. 1) Make a one-page chart in a document or on paper: title, key, tempo, feel, form, then chords over counted bars with repeat marks. 2) Print it or save it as a PDF and check that you can read it from an arm's length. 3) Write the rehearsal email described in the lesson and save it as a draft or send it to a friend.",
      "link": "https://musescore.org"
    }
  },
  {
    "id": "mus203-10",
    "title": "Writing to a brief: music for a client",
    "minutes": 13,
    "goals": [
      "Read a client brief and list what is being asked",
      "Plan the music for a fixed length in bars",
      "Deliver files, versions and a short note a client can use"
    ],
    "steps": [
      {
        "say": "Many working composers are paid to write to a brief: a client says what they need, and you deliver. Today is a real example of that.",
        "board": {
          "title": "MUS 203 · Lesson 10: Client briefs",
          "lines": [
            "Read the brief twice",
            "List the deliverables",
            "Match the length in bars",
            "Deliver, then handle revisions"
          ]
        }
      },
      {
        "say": "The case: a local bakery is making a 30-second website video. The owner wants \"warm, friendly, a little upbeat\" music. She does not read music."
      },
      {
        "say": "Her brief is short, like most. The skill is hearing what she actually wants, and then asking the two or three questions that remove the guessing."
      },
      {
        "say": "Start by turning the brief into a checklist. Every item is a question you can answer yes or no before you send the work.",
        "board": {
          "title": "Brief to checklist",
          "lines": [
            "Mood: warm, friendly, a little upbeat",
            "Length: 30 seconds",
            "Instruments: acoustic, nothing harsh",
            "Voice: none, so people can talk over it",
            "Deadline: Friday. Usage: her website"
          ]
        }
      },
      {
        "say": "Ask her for two or three references, songs she likes in this mood. A reference tells you more than a paragraph of adjectives."
      },
      {
        "say": "Clients use mood words loosely, so translate each into something you can write and measure before you start composing.",
        "board": {
          "title": "Mood words, in music",
          "lines": [
            "Warm: acoustic instruments, mid-range, major key",
            "Upbeat: steady pulse, around 100 to 120 beats a minute",
            "Friendly: simple tune, little leaping, nothing harsh",
            "Relaxed: lots of space, soft attacks",
            "Check: does each choice match a word in the brief?"
          ]
        }
      },
      {
        "say": "Then make the first sketch short. A fifteen-second idea shows her your direction before you spend a whole day on it."
      },
      {
        "check": {
          "ask": "A client says she wants music that is \"bright but relaxed\". What is the best first move?",
          "replies": [
            "Write a long, complicated piece",
            "Ask for two or three example songs she likes",
            "Wait until she says exactly what she means",
            "Send three finished versions without asking"
          ],
          "right": 1,
          "why": "Words like bright and relaxed mean different things to different people. Reference songs give you a shared picture in a minute."
        }
      },
      {
        "say": "Now the math of the job. Video is cut to the second, but music is built in bars. You have to know how many bars fit."
      },
      {
        "solve": {
          "title": "Fit the music to 30 seconds",
          "prompt": "The client's video is 30 seconds long. You choose 120 beats per minute in 4/4. How many bars of music fit in 30 seconds?",
          "answer": 15,
          "unit": "bars",
          "hints": [
            "At 120 beats a minute there are 2 beats every second.",
            "30 seconds is 60 beats. A bar of 4/4 is 4 beats."
          ],
          "solution": "At 120 beats per minute there are 2 beats a second. In 30 seconds that is 60 beats. A 4/4 bar has 4 beats, so 60 ÷ 4 = 15 bars.",
          "after": "Fifteen bars exactly, with no stretching."
        }
      },
      {
        "solve": {
          "title": "The 15-second cutdown",
          "prompt": "The client also wants a 15-second version. At 96 beats per minute in 4/4, how many bars last 15 seconds?",
          "answer": 6,
          "unit": "bars",
          "hints": [
            "96 beats a minute is 1.6 beats a second.",
            "15 seconds times 1.6 is 24 beats, which is 6 bars of 4."
          ],
          "solution": "At 96 beats per minute, 15 seconds holds 96 × 15 ÷ 60 = 24 beats. Divided by 4 beats a bar, that is 6 bars.",
          "after": "Six bars, a clean short version."
        }
      },
      {
        "say": "Real clients usually want more than one file. List what you will deliver so there are no surprises on either side.",
        "board": {
          "title": "The deliverables",
          "lines": [
            "Main mix: the full 30-second version",
            "Cutdown: a 15-second version",
            "Loop or \"no intro\" version for the web",
            "Format: WAV, plus MP3 for quick review",
            "Clear names: bakery_30s_v1.wav"
          ]
        }
      },
      {
        "say": "Always name files so that the version is obvious. A client who has three files called \"final\" will pick the wrong one on Friday afternoon."
      },
      {
        "say": "Send the review version first, as an MP3 she can play on her phone. Save the large WAV files for the final delivery."
      },
      {
        "say": "Keep every email. If she says in March that she never asked for a 15-second version, a short written trail will settle it in a minute."
      },
      {
        "check": {
          "ask": "A client asks for \"one more change\" after you have delivered three revisions. What should you have agreed at the start?",
          "replies": [
            "Nothing; just keep revising",
            "A set number of revisions, and what extra ones cost",
            "That revisions are always free",
            "That the client may change the length forever"
          ],
          "right": 1,
          "why": "Agree up front how many rounds of revisions are included. It is fair to both sides, and it prevents a project from running on without end."
        }
      },
      {
        "lab": {
          "title": "Hear a brief become music",
          "at": 0,
          "intro": "Come to the demonstration table. A short brief is on it. Ravi will play three versions so you can judge which one fits.",
          "steps": [
            {
              "do": "Hear version A: slow piano, sad",
              "see": "It is lovely, but it is not \"upbeat\". The mood is wrong, however well it is written."
            },
            {
              "do": "Hear version B: strummed guitar, steady and light",
              "see": "It is warm and friendly, and it leaves room for a voice-over to sit on top. It matches every item on the checklist."
            },
            {
              "do": "Hear version C: loud drums and shouting vocals",
              "ask": "Which checklist item does this one break?",
              "replies": [
                "The deadline",
                "No voice and nothing harsh",
                "The length"
              ],
              "right": 1,
              "why": "The brief said no voice and nothing harsh, so people can talk over it. A loud vocal version breaks both items at once."
            },
            {
              "do": "Choose B and write the delivery note",
              "see": "The note says what is attached, the length, the key, and that she can ask for one tweak to the energy."
            }
          ],
          "record": "In your own words: how did the checklist help you choose a version?",
          "after": "Checking work against the brief is the job. Taste comes second."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how do you turn a client brief into finished music, and what do you deliver?",
          "look": [
            "brief",
            "checklist",
            "bars",
            "revisions",
            "files",
            "reference"
          ],
          "model": "Turn the brief into a checklist, ask for references, work out how many bars fit the length, deliver clearly named files and versions, and agree how many revisions are included."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Turn a brief into a checklist and ask for reference songs.",
      "Beats per minute turns seconds into bars: 30 seconds at 120 is 15 bars.",
      "Deliver clearly named files and a cutdown version.",
      "Agree on the number of revisions at the start."
    ],
    "words": [
      {
        "term": "brief",
        "means": "a client's short description of what they need"
      },
      {
        "term": "reference",
        "means": "an existing song that shows the sound a client wants"
      },
      {
        "term": "cutdown",
        "means": "a shorter version of the same music"
      },
      {
        "term": "deliverable",
        "means": "a file or item you agree to hand over"
      },
      {
        "term": "revision",
        "means": "a round of changes after the client has heard the work"
      }
    ],
    "homework": {
      "deed": "Write 30 seconds of music to a made-up brief",
      "how": "Invent a brief for a friendly local business, or ask a friend for a real one. 1) Write the brief down and turn it into a checklist. 2) Work out how many bars fit 30 seconds at the tempo you choose. 3) Record a simple version on your phone, naming it like \"business_30s_v1\". 4) Write a three-line delivery note and keep it with the file."
    }
  },
  {
    "id": "mus203-11",
    "title": "Recording workflow: levels, files and backups",
    "minutes": 13,
    "goals": [
      "Set a recording level that avoids clipping",
      "Name, organize and back up session files",
      "Export stems and work out file sizes"
    ],
    "steps": [
      {
        "say": "A recording session is a small production line. Done carefully it goes quickly. Done carelessly it ends with a ruined take and no copy.",
        "board": {
          "title": "MUS 203 · Lesson 11: Session workflow",
          "lines": [
            "Set levels before you record",
            "Name and organize every file",
            "Back up in two places",
            "Export stems for a handoff"
          ]
        }
      },
      {
        "say": "The case: a singer-songwriter hires you to record her song at your place on a Saturday. You have a phone, a computer and an hour."
      },
      {
        "say": "The first job is the level. If the sound is too loud, it distorts and cannot be fixed. If it is too quiet, you boost the noise along with the music."
      },
      {
        "say": "Digital audio has a hard ceiling called zero. Anything above it is cut off flat. That is clipping, and it sounds like crackle.",
        "board": {
          "title": "Levels and clipping",
          "lines": [
            "0 dBFS is the digital ceiling",
            "Clipping: loud peaks flattened, and not fixable later",
            "Aim for peaks around -12 to -6 dBFS while tracking",
            "Quiet is fine; clipped is ruined",
            "Test with the loudest part of the song"
          ]
        }
      },
      {
        "say": "Have the singer sing the loudest part of the song while you watch the meter. Set the level so those peaks stay well below the top."
      },
      {
        "say": "Leave headroom for surprises. Singers often get louder on the second take, and a level that was safe in a rehearsal can clip on the real one."
      },
      {
        "check": {
          "ask": "During recording, the meter hits the top and shows red on the loudest line. What do you do?",
          "replies": [
            "Leave it; red means good",
            "Lower the input level and record the take again",
            "Raise the level to get louder",
            "Fix the clipping later with the mixer"
          ],
          "right": 1,
          "why": "Clipping is permanent. Lower the input level and record again. A clean quiet take is always better than a loud distorted one."
        }
      },
      {
        "say": "Settings matter too, and the common ones are easy to remember. Most home recording uses these, and nothing more is needed.",
        "board": {
          "title": "Format settings",
          "lines": [
            "Sample rate: 44,100 or 48,000 samples a second",
            "Bit depth: 24 bits is standard for recording",
            "File type: WAV, uncompressed, for recording",
            "MP3 is for sharing, not for recording",
            "Mono for one voice; stereo for a piano"
          ]
        }
      },
      {
        "lab": {
          "title": "Set a level at the piano",
          "at": 1,
          "intro": "Come to the piano. Ravi will play softly, then loudly, so you can see how the level meter reacts and where clipping starts.",
          "steps": [
            {
              "do": "Watch the meter at a soft level",
              "see": "The meter bounces low, around -30 dBFS. There is no risk of clipping, but the sound is faint and will be noisy if boosted a lot."
            },
            {
              "do": "Watch it at a healthy level",
              "see": "Ravi plays at his normal strength and the peaks reach about -10 dBFS. That is a healthy recording level, with room to spare."
            },
            {
              "do": "Watch it when Ravi plays a big chord",
              "ask": "The meter jumps to the very top and the light turns red. What should you do?",
              "replies": [
                "Keep recording",
                "Lower the input and try the loud part again",
                "Add a copy of the track"
              ],
              "right": 1,
              "why": "A red top means clipping. The only fix is to lower the input and record that loud part again."
            },
            {
              "do": "Check by listening on headphones",
              "see": "Distortion is easier to hear than to see. Listen as well as watch, and trust your ears when the meter is borderline."
            }
          ],
          "record": "In your own words: why is a quiet clean take better than a loud clipped one?",
          "after": "You can raise a quiet take later. You cannot repair a clipped one."
        }
      },
      {
        "say": "Naming files is the least exciting skill and the most often needed. A good name tells you the song, the part and the version."
      },
      {
        "say": "A date helps too. When you have three sessions a week, \"2026-12-05\" in a name keeps takes in order better than any memory."
      },
      {
        "say": "Compare these. The second names are boring and perfect. Six months later you will thank yourself for them.",
        "board": {
          "title": "File names that work",
          "lines": [
            "Bad: Untitled3, new_final, final_FINAL2",
            "Good: harbor_vocal_take2_v1.wav",
            "Good: harbor_guitar_take1_v1.wav",
            "Use the date if you record many sessions",
            "One folder for each song"
          ]
        }
      },
      {
        "solve": {
          "title": "How big is the file?",
          "prompt": "A mono WAV is recorded at 48,000 samples a second and 24 bits (3 bytes) a sample. How many megabytes does one minute take? Use 1 MB = 1,000,000 bytes.",
          "answer": 8.64,
          "tolerance": 0.02,
          "unit": "MB",
          "hints": [
            "One second is 48,000 samples times 3 bytes.",
            "That is 144,000 bytes a second. Multiply by 60 for a minute."
          ],
          "solution": "Each second holds 48,000 × 3 = 144,000 bytes. A minute is 60 seconds: 144,000 × 60 = 8,640,000 bytes, or 8.64 MB.",
          "after": "About 8.64 MB a minute. A four-minute song is 35 MB for one track."
        }
      },
      {
        "check": {
          "ask": "You have 8 mono tracks of a 4-minute song at 8.64 MB a minute. About how much space do the raw tracks take?",
          "replies": [
            "About 70 MB",
            "About 140 MB",
            "About 280 MB",
            "About 1 GB"
          ],
          "right": 2,
          "why": "Each track is 4 × 8.64 = 34.6 MB. Eight tracks is about 276 MB, so about 280 MB. Plan your storage with this arithmetic."
        }
      },
      {
        "say": "Backups: keep the work in two places. If one drive fails, the other saves you. A cloud folder plus a second drive is a simple, common plan."
      },
      {
        "say": "Finally, the handoff. If a client wants a mixer to take over, export stems: each instrument as its own file, all starting at the same point."
      },
      {
        "explain": {
          "ask": "In your own words: how do you set a recording level, and how do you keep session files safe?",
          "look": [
            "level",
            "clipping",
            "names",
            "backup",
            "WAV",
            "stems"
          ],
          "model": "Set the level so the loudest peaks stay below zero, and re-record if it clips. Name files with song, part and version, keep them in a folder for each song, back up in two places, and export stems for a handoff."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Keep peaks below 0 dBFS; a clipped take must be re-recorded.",
      "Record WAV at 24 bits; use MP3 only to share.",
      "Name files by song, part and version, and back up in two places.",
      "File size is samples a second times bytes times seconds."
    ],
    "words": [
      {
        "term": "clipping",
        "means": "distortion from a signal louder than the digital ceiling"
      },
      {
        "term": "dBFS",
        "means": "decibels below the digital maximum; 0 is the ceiling"
      },
      {
        "term": "sample rate",
        "means": "how many times a second the sound is measured"
      },
      {
        "term": "bit depth",
        "means": "how finely each measurement is stored"
      },
      {
        "term": "stem",
        "means": "one instrument or group exported as its own file"
      },
      {
        "term": "WAV",
        "means": "an uncompressed audio file used for recording"
      }
    ],
    "homework": {
      "deed": "Record a clean take and file it properly",
      "how": "Using a phone or computer, record 30 seconds of yourself playing or singing. 1) Watch the meter, or test by recording your loudest bit and listening for distortion. 2) Re-record if it clips. 3) Save it with a clear name like \"song_voice_take1_v1\" in a folder for that song. 4) Copy the folder to a second place, such as a cloud drive or another device.",
      "link": "https://www.audacityteam.org"
    }
  },
  {
    "id": "mus203-12",
    "title": "Rights, splits and getting paid",
    "minutes": 13,
    "goals": [
      "Explain who owns what when two people write a song",
      "Write a split sheet and share the money by percentage",
      "Describe the main ways songwriters are paid in the U.S."
    ],
    "steps": [
      {
        "say": "A song is also a small business. Knowing who owns it, who gets paid, and how to write that down protects your friendships as well as your money.",
        "board": {
          "title": "MUS 203 · Lesson 12: Rights and splits",
          "lines": [
            "Who wrote what: the splits",
            "Co-writers own a song together",
            "Where the money comes from",
            "When to see a professional"
          ]
        }
      },
      {
        "say": "The case: you and a friend write a song together in an afternoon. A month later a local label wants to release it. Who owns it?"
      },
      {
        "say": "The honest answer is: it depends on what you agreed. In the U.S., co-writers own the song together unless they agree otherwise."
      },
      {
        "say": "That is why professionals write a split sheet at the first session. It takes five minutes and prevents most arguments.",
        "board": {
          "title": "The split sheet",
          "lines": [
            "Song title and date",
            "Each writer's full name and contact",
            "Each writer's percentage; the total must be 100",
            "Who wrote lyrics, who wrote music, or both",
            "Everyone signs and dates it"
          ]
        }
      },
      {
        "say": "Splits are a conversation. Some writers split equally. Others split by who wrote words and who wrote music. Agree early, and agree kindly."
      },
      {
        "say": "If you are unsure, write the splits down now and adjust them later by agreement. A written plan beats a memory every time."
      },
      {
        "say": "Keep a short record of each writing session. It is cheap protection if anyone's memory differs later.",
        "board": {
          "title": "A session log",
          "lines": [
            "Date, place and who was in the room",
            "What was written: words, melody, chords",
            "Who brought which idea",
            "What was recorded, and under what file name",
            "Split agreed? Sheet signed?"
          ]
        }
      },
      {
        "check": {
          "ask": "Three people write a song and agree on 40%, 35% and 30%. What is wrong with those splits?",
          "replies": [
            "Nothing",
            "They add up to 105 percent, not 100",
            "Three-way splits are not allowed",
            "The lyricist must always get 50%"
          ],
          "right": 1,
          "why": "40 + 35 + 30 is 105. The shares of a song must total 100 percent. Fix it before anyone signs."
        }
      },
      {
        "solve": {
          "title": "Share the money",
          "prompt": "A song earns $1,200 and its three writers agreed on 50%, 25% and 25%. How many dollars go to a writer with a 25% share?",
          "answer": 300,
          "unit": "dollars",
          "hints": [
            "25% is one quarter.",
            "One quarter of $1,200."
          ],
          "solution": "25% of 1,200 is 0.25 × 1,200 = $300. The 50% writer gets $600, and the two 25% writers get $300 each, which adds to $1,200.",
          "after": "$300 each. Clear splits make the math easy."
        }
      },
      {
        "say": "Money comes to songwriters in several streams. Each one has its own name, and each pays by its own rule, so it helps to know which is which.",
        "board": {
          "title": "Where songwriters are paid",
          "lines": [
            "Performance royalties: radio, TV, venues, streaming",
            "Collected by a PRO: ASCAP, BMI, SESAC, GMR",
            "Mechanical royalties: copies, downloads, streams",
            "Sync fees: music used in video and ads",
            "Sales and live shows: for the artist"
          ]
        }
      },
      {
        "say": "A PRO, a performing rights organization, collects performance money and pays writers. A U.S. writer joins one. Check its terms and fees first."
      },
      {
        "check": {
          "ask": "A video maker wants to use your recorded song in an ad. Which kind of payment is that?",
          "replies": [
            "A performance royalty",
            "A sync fee",
            "A PRO membership",
            "A split"
          ],
          "right": 1,
          "why": "Putting music in sync with moving images is a sync license, and it is usually a negotiated fee. A split is how writers share, not a payment."
        }
      },
      {
        "say": "Covers are different. Playing another writer's song live is usually covered by the venue's licenses. Releasing a recording of it needs a license."
      },
      {
        "say": "Registering a song with the U.S. Copyright Office costs a fee, so it is worth it for songs you plan to release or that matter most."
      },
      {
        "say": "None of this is legal advice. Have an entertainment lawyer or a music-business adviser read any contract, label deal or publishing offer."
      },
      {
        "lab": {
          "title": "Read a split sheet at the demonstration table",
          "at": 0,
          "intro": "Come to the demonstration table. A split sheet is on it. Check it the way a manager would before anyone signs.",
          "steps": [
            {
              "do": "Read the shares",
              "see": "Two writers, \"Dana\" and \"Eli\", each with 50%. The percentages are on the sheet in plain numbers and the total is written at the bottom."
            },
            {
              "do": "Check the total",
              "ask": "A second sheet lists 60%, 30% and 20%. What is the problem?",
              "replies": [
                "The total is 110%",
                "Nothing is wrong",
                "There are too many writers"
              ],
              "right": 0,
              "why": "60 + 30 + 20 is 110. A song's shares cannot exceed 100 percent, and the sheet must be corrected before it is signed."
            },
            {
              "do": "Look for the signatures",
              "see": "Both writers have signed and dated the first sheet. An unsigned sheet is only a plan, not an agreement."
            },
            {
              "do": "Find what is missing",
              "ask": "Neither sheet lists a title or date. Why does it matter?",
              "replies": [
                "It does not",
                "Without a title and date it is unclear which song the sheet covers",
                "Titles are decoration"
              ],
              "right": 1,
              "why": "A sheet that does not say which song and when can be argued about later. Always put the title and date at the top."
            }
          ],
          "record": "In your own words: what should be on a split sheet, and why sign it early?",
          "after": "A five-minute sheet written today saves an argument next year."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how do co-writers protect themselves, and how do songwriters get paid?",
          "look": [
            "split sheet",
            "percent",
            "performance",
            "mechanical",
            "sync",
            "PRO"
          ],
          "model": "Co-writers agree and sign a split sheet that totals 100 percent. Songwriters are paid through performance royalties collected by a PRO, mechanical royalties, and sync fees for use in video, and a lawyer should read any contract."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Co-writers should agree and sign a split sheet totaling 100 percent.",
      "Songwriters earn performance, mechanical and sync income.",
      "A PRO collects performance royalties for its member writers.",
      "Have a professional read any contract; this is not legal advice."
    ],
    "words": [
      {
        "term": "split sheet",
        "means": "a signed note of who owns what share of a song"
      },
      {
        "term": "royalty",
        "means": "a payment each time a song is used or sold"
      },
      {
        "term": "PRO",
        "means": "a performing rights organization that collects royalties"
      },
      {
        "term": "sync license",
        "means": "permission to use music with moving images"
      },
      {
        "term": "mechanical royalty",
        "means": "a payment to the writers each time a song is copied, downloaded or streamed"
      }
    ],
    "homework": {
      "deed": "Write a split sheet for a practice song",
      "how": "Pick a real or pretend co-writing session with a friend. 1) Write a split sheet with title, date, names, percentages that total 100, and what each person wrote. 2) Both of you sign and date it (a photo is fine). 3) Read the U.S. Copyright Office's page on copyright basics, and write down two things you learned.",
      "link": "https://www.copyright.gov"
    }
  },
  {
    "id": "mus203-13",
    "title": "Project: plan your finished song",
    "minutes": 12,
    "goals": [
      "Choose a song project small enough to finish in four sittings",
      "Write a one-page plan with form, key, tempo and references",
      "Set a schedule and a definition of done"
    ],
    "steps": [
      {
        "say": "For the next four lessons you will make one finished song, start to end, and keep it. Today we plan it, because a plan is what gets it finished.",
        "board": {
          "title": "MUS 203 · Lesson 13: Plan",
          "lines": [
            "One song, one recording, one page of notes",
            "Pick the purpose and the audience",
            "Choose form, key, tempo, references",
            "Define \"done\" before you begin"
          ]
        }
      },
      {
        "say": "Finishing is a skill. Most unfinished songs were not bad ideas. They were ideas with no plan, no deadline and no idea of what done looked like."
      },
      {
        "say": "So keep the project small on purpose. One song, about three minutes, voice and one or two instruments, recorded on a phone or a free program."
      },
      {
        "say": "Begin with the purpose. A song written for someone is much easier to finish than a song written for nobody.",
        "board": {
          "title": "Purpose and audience",
          "lines": [
            "A gift for a friend, a birthday, a wedding",
            "A song about a real place or event in your life",
            "A song for a small show or open mic",
            "A demo for a band, or your own portfolio",
            "Who will hear it first? Name one person"
          ]
        }
      },
      {
        "say": "Pick the one that excites you and that you can finish. A song for a friend's birthday has a deadline and a listener built in, which helps a lot."
      },
      {
        "check": {
          "ask": "You have a big idea for a ten-minute song with a full band and strings. What is the best advice for a first project?",
          "replies": [
            "Start with the full version at once",
            "Cut it down to a three-minute song you can finish alone",
            "Wait until you own a studio",
            "Write only the strings first"
          ],
          "right": 1,
          "why": "A finished small song beats an unfinished large one, and you learn the same skills. You can build the big version after you have finished a small one."
        }
      },
      {
        "say": "Now decide the technical basics. Writing them down takes five minutes, and each choice makes the next ones easier.",
        "board": {
          "title": "The one-page plan",
          "lines": [
            "Purpose and first listener",
            "Form: for example Intro, V, C, V, C, Bridge, C",
            "Key and tempo, chosen for the singer",
            "Instruments: only what you actually have",
            "Two reference songs, and what you like in each"
          ]
        }
      },
      {
        "say": "Choose the key for the singer, not for the chords. If you sing it yourself, find the key where your top note feels easy and not strained."
      },
      {
        "say": "Keep a little humility about the plan. It will change as you write, and that is fine. A plan is a map, not a contract."
      },
      {
        "say": "Pick two reference songs: tracks that have the feel you want. Do not copy them. Just note the tempo, the instruments and how each section builds."
      },
      {
        "say": "Write one sentence about each reference: what you love in it. That sentence is your target when you get lost later."
      },
      {
        "check": {
          "ask": "You pick a tempo of 96 beats per minute for a 4/4 song. What is the length of a 16-bar verse?",
          "replies": [
            "About 20 seconds",
            "About 40 seconds",
            "About 60 seconds",
            "About 90 seconds"
          ],
          "right": 1,
          "why": "A 16-bar verse in 4/4 is 64 beats. At 96 beats a minute that is 64 ÷ 96 of a minute, which is about 0.67 minutes, or 40 seconds."
        }
      },
      {
        "solve": {
          "title": "Budget the song's time",
          "prompt": "Your plan: intro 4 bars, verse 16, chorus 8, verse 16, chorus 8, bridge 8, chorus 8, outro 4, in 4/4 at 96 beats per minute. How many seconds will the song last?",
          "answer": 180,
          "tolerance": 1,
          "unit": "seconds",
          "hints": [
            "The bars add up to 72, which is 288 beats.",
            "288 beats at 96 a minute is 3 minutes."
          ],
          "solution": "Bars: 4 + 16 + 8 + 16 + 8 + 8 + 8 + 4 = 72. Beats: 72 × 4 = 288. At 96 beats a minute: 288 ÷ 96 = 3 minutes, which is 180 seconds.",
          "after": "Three minutes on the dot. A good length for a first song."
        }
      },
      {
        "say": "Next, the schedule. You have four sittings. Give each one a job: plan, write, record, finish. Put each one in your calendar as a real appointment."
      },
      {
        "say": "A definition of done keeps you from polishing forever. Write it now, and when you reach it, you stop and you share the song.",
        "board": {
          "title": "What \"done\" means",
          "lines": [
            "A lead sheet on one page",
            "One recording, start to end, with no clipping",
            "A short note: title, writers, date",
            "Played for at least two listeners",
            "Saved in two places"
          ]
        }
      },
      {
        "explain": {
          "ask": "In your own words: why plan a small song project, and what goes in the plan?",
          "look": [
            "purpose",
            "form",
            "key",
            "tempo",
            "done",
            "schedule"
          ],
          "model": "A small, planned project is the kind that gets finished. The plan names the purpose and first listener, the form, key and tempo, the instruments, two references, a schedule, and what done means."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "A song with a purpose and a first listener is easier to finish.",
      "Keep it small: one song, about three minutes, instruments you have.",
      "Choose the key for the singer and write form, tempo and references down.",
      "Decide in advance what \"done\" means, and schedule four sittings."
    ],
    "words": [
      {
        "term": "purpose",
        "means": "the reason a song is being made, and for whom"
      },
      {
        "term": "reference song",
        "means": "an existing track that shows the feel you want"
      },
      {
        "term": "form",
        "means": "the order of a song's sections"
      },
      {
        "term": "definition of done",
        "means": "a written list of what counts as finished"
      },
      {
        "term": "schedule",
        "means": "the sittings you set aside to do the work"
      }
    ],
    "homework": {
      "deed": "Write the one-page plan for your song project",
      "how": "Make a one-page plan. 1) Write the song's purpose and name the first person who will hear it. 2) Choose form, key and tempo, and work out the song length in seconds. 3) List the instruments you will use and two reference songs. 4) Write your definition of done and put the next three sittings in your calendar. Save the page."
    }
  },
  {
    "id": "mus203-14",
    "title": "Project: write the melody, words and chords",
    "minutes": 13,
    "goals": [
      "Draft a chorus with a motif, a chord loop and a title line",
      "Write verse lyrics that show a detail",
      "Capture the draft as a voice memo and a chord page"
    ],
    "steps": [
      {
        "say": "Today is the writing sitting. Remember the plan: purpose, form, key, tempo. Now you fill the form with a real melody, real words and real chords.",
        "board": {
          "title": "MUS 203 · Lesson 14: Draft",
          "lines": [
            "Start with the chorus: the hook and the title",
            "Pick a chord loop in your key",
            "Write verses that show details",
            "Record every idea as it comes"
          ]
        }
      },
      {
        "say": "Start where the song is strongest: the chorus. It repeats most, carries the title, and tells you what the verses must lead up to."
      },
      {
        "say": "Write the title line first. Say it aloud. Does it sound like something a person would sing, and could it be said in one breath?"
      },
      {
        "say": "A chord loop gives the melody something to lean on. These are common, they work, and you already know them from Unit 1.",
        "board": {
          "title": "Chord loops that work",
          "lines": [
            "I - V - vi - IV: in C, C - G - Am - F",
            "vi - IV - I - V: in C, Am - F - C - G",
            "I - vi - IV - V: the classic, in C, C - Am - F - G",
            "Pick one and play it for a while",
            "Hum over it until a tune sticks"
          ]
        }
      },
      {
        "say": "Do not edit while you hum. Record a few minutes of nonsense syllables over the loop. The good phrases are in there, and you will find them later."
      },
      {
        "say": "Now lay out the song so you can see where you are. A short form map keeps the writing sitting from turning into wandering.",
        "board": {
          "title": "Fill the form",
          "lines": [
            "Chorus: title line, hook, four to eight bars",
            "Verse 1: sets the scene, four to eight lines",
            "Verse 2: moves the story on, same melody",
            "Bridge: a change of chords or mood",
            "Check each section against your plan"
          ]
        }
      },
      {
        "say": "If a section will not come, skip it. Write the part you can, and return to the hard one tomorrow. Finishing the draft matters more than the order."
      },
      {
        "check": {
          "ask": "You hum over a chord loop and one little phrase keeps coming back. What should you do with it?",
          "replies": [
            "Delete it as too simple",
            "Keep it as your motif and build the chorus from it",
            "Change it every time",
            "Use it only in the bridge"
          ],
          "right": 1,
          "why": "A phrase that keeps returning is a motif. Short and memorable is the goal, so build the chorus around it and develop it with the tools from Unit 1."
        }
      },
      {
        "lab": {
          "title": "Find the hook at the piano",
          "at": 1,
          "intro": "Come to the piano. Ravi will play a chord loop under you while you try a motif, so you can feel how a hook is found.",
          "steps": [
            {
              "do": "Hear the loop in your key",
              "see": "Ravi plays the four chords round and round at your tempo. After a minute the loop feels like a floor under your feet."
            },
            {
              "do": "Hum a motif on one vowel",
              "see": "Try \"ah\" on a simple shape: three notes up, one down. The vowel lets you hear the shape without worrying about words."
            },
            {
              "do": "Test the motif with the four tests",
              "ask": "Your motif has two big leaps in the same direction and a peak on its first note. What should you fix first?",
              "replies": [
                "The tempo",
                "Balance the leaps with a step back",
                "The key"
              ],
              "right": 1,
              "why": "Two big leaps in the same direction strain the voice. Step back the other way and the shape becomes singable."
            },
            {
              "do": "Fit your title to the motif",
              "see": "Say the title on the rhythm of the motif. If a stressed syllable falls on a weak beat, shift the words or change the rhythm until they agree."
            }
          ],
          "record": "In your own words: how did you know your motif was the hook?",
          "after": "Your hook is the thing you cannot stop humming. Keep it."
        }
      },
      {
        "say": "Now the verses. They set the scene. The chorus says what it all means, but the verse gives the listener the pictures to believe it."
      },
      {
        "say": "Use what you learned in Lesson 6. A verse is not a place to explain. It is a place to show.",
        "board": {
          "title": "Writing the verse",
          "lines": [
            "Four to eight lines, matching syllable counts",
            "One concrete detail in every two lines",
            "End the verse leaning toward the chorus",
            "Near rhyme is fine and sounds natural",
            "Read it aloud on the beat before you sing it"
          ]
        }
      },
      {
        "say": "If you get stuck, write the verse as a plain note to your first listener. Then circle the best true detail and build the lines round it."
      },
      {
        "say": "Check the chorus against the four tests from Lesson 5. If it passes range, peak, leaps and ending, you have a sound draft to build on."
      },
      {
        "check": {
          "ask": "Your verse says \"I was nervous and scared that night\". Which revision shows rather than tells?",
          "replies": [
            "I was truly nervous and scared",
            "My hands wouldn't stop shaking on the keys",
            "I felt so nervous that night",
            "It was a scary, nervous night"
          ],
          "right": 1,
          "why": "The shaking hands are something a listener can picture. The other lines name the feeling again in different words."
        }
      },
      {
        "say": "Capture everything. Record a voice memo of the whole draft, even rough, and write chords and words on one page. You are done when both exist."
      },
      {
        "explain": {
          "ask": "In your own words: how do you draft a song, and what do you capture by the end of the session?",
          "look": [
            "chorus",
            "motif",
            "chords",
            "verse",
            "detail",
            "record"
          ],
          "model": "Start with the chorus and title, choose a chord loop, hum until a motif sticks, write verses that show details, and capture a voice memo plus a page of chords and words."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Write the chorus and title first; it carries the song.",
      "Hum over a chord loop and keep the phrase that returns as your motif.",
      "Write verses that show details, and test lines aloud on the beat.",
      "End the session with a recording and a page of chords and words."
    ],
    "words": [
      {
        "term": "hook",
        "means": "the catchy part of a song that sticks in the memory"
      },
      {
        "term": "chord loop",
        "means": "a short chord pattern that repeats"
      },
      {
        "term": "draft",
        "means": "a first working version of a song"
      },
      {
        "term": "voice memo",
        "means": "a quick phone recording to capture an idea"
      },
      {
        "term": "title line",
        "means": "the chorus line that gives the song its name"
      }
    ],
    "homework": {
      "deed": "Draft your song: chorus, verse, chords and a memo",
      "how": "Use your plan. 1) Choose a chord loop and play it for a few minutes while you hum. 2) Write your chorus, with a title line, and one verse that shows a detail. 3) Record a voice memo of the whole draft, even rough. 4) Write the chords and words on one page and save it with the memo. Name both \"title_draft_v1\"."
    }
  },
  {
    "id": "mus203-15",
    "title": "Project: arrange, record and improve it",
    "minutes": 13,
    "goals": [
      "Make a simple arrangement map and record a full demo",
      "Collect useful feedback from two listeners",
      "Improve the song by changing one thing at a time"
    ],
    "steps": [
      {
        "say": "You have a draft. Now it becomes a recording. Today you arrange it, record a demo from start to end, and then improve it using what listeners say.",
        "board": {
          "title": "MUS 203 · Lesson 15: Record and improve",
          "lines": [
            "Draw an arrangement map",
            "Record the whole song, start to end",
            "Ask two listeners; hear without defending",
            "Change one thing and compare"
          ]
        }
      },
      {
        "say": "Start with the map from Lesson 7. Even a one-instrument song benefits from one, because deciding where the energy builds is most of the arrangement."
      },
      {
        "say": "Here is a map for a voice and guitar song. With so few parts, small changes in how you play make big differences.",
        "board": {
          "title": "A map for voice and guitar",
          "lines": [
            "Intro: guitar alone, soft",
            "Verse: voice and strummed guitar",
            "Chorus: strum harder, add a second voice track",
            "Bridge: guitar fingerpicked, voice close and quiet",
            "Last chorus: full strum, doubled voice"
          ]
        }
      },
      {
        "say": "Set your level using Lesson 11. Sing the loudest chorus line, watch the meter and leave room above it. Do this before you record a single take."
      },
      {
        "say": "Plan your takes before you press record. A short take plan saves an hour of confused recording and many ruined files.",
        "board": {
          "title": "A take plan",
          "lines": [
            "Warm up and check the level on the loudest line",
            "Take 1: the whole song, start to end",
            "Takes 2 and 3: only the weakest sections",
            "Name each take: title_part_take2_v1",
            "Pick the best take of each section"
          ]
        }
      },
      {
        "say": "Keep headphones on for singing if you record a second part, but keep them quiet, so the sound does not leak into the recording."
      },
      {
        "say": "Record the whole song in one pass first. Do not fix mistakes yet. A full take, start to end, shows you the shape of the song as a listener hears it."
      },
      {
        "check": {
          "ask": "Halfway through the first take you make a mistake. What is the best move?",
          "replies": [
            "Stop and start over each time",
            "Keep going to the end, then decide what to fix",
            "Delete the file",
            "Change the song's key"
          ],
          "right": 1,
          "why": "A complete first pass shows the whole song, and you can fix the worst spots after. Stopping at every slip wastes energy and hides the overall shape."
        }
      },
      {
        "say": "After the full take, re-record the parts that need it. Make two or three takes, name them clearly and keep the best one."
      },
      {
        "say": "Now feedback. Pick two listeners, ideally not people who will only say it is great. Give them a small, specific job.",
        "board": {
          "title": "Asking for useful feedback",
          "lines": [
            "Play the song once without comment",
            "Ask: where did your attention drift?",
            "Ask: what line or part do you remember?",
            "Ask: is anything unclear or too loud?",
            "Write what they say; do not argue"
          ]
        }
      },
      {
        "check": {
          "ask": "A listener says the second verse \"drags\". What should you do first?",
          "replies": [
            "Tell her she is wrong",
            "Ask where she felt it drag, then try one change there",
            "Cut the whole verse at once",
            "Ignore it"
          ],
          "right": 1,
          "why": "Feedback is a clue, not an order. Ask where, make one small change such as a shorter line or a lift in the arrangement, and listen again."
        }
      },
      {
        "lab": {
          "title": "Compare two versions at the demonstration table",
          "at": 0,
          "intro": "Come to the demonstration table. Two versions of the same chorus are ready. We will test one change at a time, the way you will.",
          "steps": [
            {
              "do": "Hear version 1",
              "see": "The chorus is played the same strength as the verse. It is pleasant, but it does not feel like a lift."
            },
            {
              "do": "Hear version 2: only the strum changes",
              "see": "The guitar strums harder in the chorus. Nothing else changed, so any improvement came from that one change."
            },
            {
              "do": "Judge a version with three changes",
        "ask": "Version 3 changes the strum, adds a voice and shifts the tempo, and sounds worse. What can you tell?",
        "replies": [
          "The new voice caused the problem",
          "Nothing certain: three changes at once hide the cause",
          "The tempo caused the problem"
        ],
        "right": 1,
        "why": "With three changes at once you cannot tell which one hurt. Undo them, then change one thing at a time and listen after each."
      },
      {
        "do": "Keep a version log",
              "see": "The table has a note card: \"v2: stronger chorus, extra voice. Liked.\" A short log tells you what to keep or undo."
            }
          ],
          "record": "In your own words: why change only one thing between versions?",
          "after": "One change per version tells you what worked. You will use that for the rest of your life as a writer."
        }
      },
      {
        "say": "Decide which feedback to use. You do not owe every suggestion a change. Choose the ones that fit your purpose and your first listener."
      },
      {
        "say": "Wait a day before you act on feedback. The sting fades, and the useful part is easier to see when you are calm."
      },
      {
        "say": "Save every version with its number and a one-line note about what changed. If a change makes things worse, you can go back in seconds."
      },
      {
        "explain": {
          "ask": "In your own words: how do you record and improve your demo?",
          "look": [
            "map",
            "level",
            "full take",
            "feedback",
            "one thing",
            "version"
          ],
          "model": "Draw a map, set the level, record a full take first, collect feedback from two listeners with specific questions, change one thing at a time, and keep numbered versions with notes."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "An arrangement map plans where the song builds, even for one instrument.",
      "Record a full take start to end before fixing details.",
      "Ask listeners where their attention drifted and what they remember.",
      "Change one thing per version and keep numbered versions."
    ],
    "words": [
      {
        "term": "full take",
        "means": "a recording of the whole song from start to end"
      },
      {
        "term": "feedback",
        "means": "what listeners say about your work"
      },
      {
        "term": "version log",
        "means": "a short list of what each saved version changed"
      },
      {
        "term": "double track",
        "means": "recording the same part twice to thicken it"
      },
      {
        "term": "take",
        "means": "one recorded attempt at a part"
      }
    ],
    "homework": {
      "deed": "Record a full demo and test it on two listeners",
      "how": "Use your draft. 1) Draw an arrangement map for the instruments you have. 2) Set your level, then record the whole song start to end, and re-record weak spots. 3) Play it for two people and ask: where did your attention drift, and what do you remember? 4) Change one thing, save it as the next version, and write a one-line version log."
    }
  },
  {
    "id": "mus203-16",
    "title": "Project: finish, share and show your work",
    "minutes": 13,
    "goals": [
      "Finish the song with a lead sheet, final file and credits",
      "Share it safely and credit its writers",
      "Describe the project on a résumé or in an interview"
    ],
    "steps": [
      {
        "say": "This is the finishing sitting. You have a recorded song. Today you make it complete, share it with someone, and learn to talk about it.",
        "board": {
          "title": "MUS 203 · Lesson 16: Finish and show",
          "lines": [
            "Check against your definition of done",
            "Make the lead sheet and final file",
            "Credit, date and protect it",
            "Say what you did, in one clear sentence"
          ]
        }
      },
      {
        "say": "Open your plan from Lesson 13 and read your definition of done. Check each line honestly. Anything missing is today's to-do list."
      },
      {
        "say": "Here is a finishing checklist. A professional runs through it before sending anything to anybody, and so should you.",
        "board": {
          "title": "Finish-line checklist",
          "lines": [
            "Lead sheet: melody, chords above, words below",
            "Final recording: full song, no clipping, named clearly",
            "A file saved in two places",
            "Credits and date written down",
            "Played for two listeners"
          ]
        }
      },
      {
        "say": "Make the lead sheet clean. Use the chart rules from Lesson 9: title, key, tempo, form, and chords over counted bars. One page, big type."
      },
      {
        "say": "Test the sheet. Hand it to a friend who plays and see if they can follow it without asking you anything. Their questions show what is unclear."
      },
      {
        "check": {
          "ask": "Your final recording has clipping on the last chorus. What is the right move before sharing it?",
          "replies": [
            "Share it anyway",
            "Re-record that part at a lower level and re-export",
            "Raise the volume",
            "Rename the file"
          ],
          "right": 1,
          "why": "Clipping cannot be fixed afterward. Lower the input, record the section again, and re-export the file before it goes to anyone."
        }
      },
      {
        "say": "Export your final file as a WAV for your records and an MP3 for sharing. Name it clearly: title_writer_v3_final.mp3 is better than \"final2\"."
      },
      {
        "say": "Now credit and protect it. These small notes cost nothing and are standard practice on any release.",
        "board": {
          "title": "Credits and protection",
          "lines": [
            "Title, writers and the year on the lead sheet",
            "A line such as \"© 2026 Your Name\"",
            "A split sheet if anyone co-wrote it (Lesson 12)",
            "Copyright exists once the song is fixed",
            "Registering is optional; see the Copyright Office"
          ]
        }
      },
      {
        "check": {
          "ask": "You wrote the song alone and recorded it yourself. In the U.S., who owns the song's copyright?",
          "replies": [
            "Nobody until it is registered",
            "You do, as soon as it is written or recorded",
            "The first person to hear it",
            "Whoever posts it online first"
          ],
          "right": 1,
          "why": "Copyright begins when an original work is fixed in writing or on a recording. Registration adds legal strength but ownership does not wait for it."
        }
      },
      {
        "say": "Share it where you control the audience. A private link to your own page, a message to friends, or an open mic night are all fine places to start."
      },
      {
        "say": "You do not need many listeners. Two or three honest ones are worth more than a hundred polite ones, and they will tell you what to write next."
      },
      {
        "say": "Tell listeners what you want: \"I would love one honest sentence.\" Then thank them. Treat the first sharing as a small celebration."
      },
      {
        "lab": {
          "title": "Present your song at the demonstration table",
          "at": 0,
          "intro": "Come to the demonstration table. We will practice how to introduce a finished song in thirty seconds, as you would to a friend or an employer.",
          "steps": [
            {
              "do": "Say what the project is",
              "see": "Try: \"I wrote and recorded an original song for a friend's birthday.\" One sentence, with the purpose and the result."
            },
            {
              "do": "Say what you did",
              "see": "Add: \"I wrote the melody and lyrics, arranged it for voice and guitar, recorded it on my phone, and revised it after feedback from two listeners.\""
            },
            {
              "do": "Choose the better résumé line",
              "ask": "Which line is stronger for a résumé?",
              "replies": [
                "Likes music",
                "Wrote, arranged and recorded an original 3-minute song, with lead sheet and demo",
                "Good at songs"
              ],
              "right": 1,
              "why": "The strong line names the actions and the deliverables. An employer can see what you can do, which is what a résumé is for."
            },
            {
              "do": "Add a link and a number",
              "see": "Add one fact: \"three minutes,\" \"two rounds of listener feedback,\" or \"played at an open mic.\" A fact is more convincing than an adjective."
            }
          ],
          "record": "In your own words: how would you describe your project in one sentence?",
          "after": "You can now say what you made, what you did, and what came of it."
        }
      },
      {
        "say": "Where can this go? Put the song and its lead sheet in a simple portfolio: a folder, a free page, or a profile on a site where musicians share work."
      },
      {
        "say": "What next? You have finished the cycle once. Each of these makes the next song faster and better.",
        "board": {
          "title": "Where to go next",
          "lines": [
            "Write a second song in the same form, faster",
            "Take MUS 301 for performance and recording depth",
            "Collaborate with a friend using a split sheet",
            "Play at an open mic or share online",
            "Keep a notebook of hooks and lines"
          ]
        }
      },
      {
        "explain": {
          "ask": "In your own words: what finishes a song project, and how do you describe it to someone else?",
          "look": [
            "lead sheet",
            "recording",
            "credits",
            "copyright",
            "résumé",
            "share"
          ],
          "model": "Finish with a lead sheet, a clean final recording saved in two places, credits and a date. Share it, then describe the project in a sentence that names what you made and what you did."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Finish by checking the work against the definition of done you wrote.",
      "A clean lead sheet and a clean final recording are the deliverables.",
      "Credit the writers, date the work and keep copies in two places.",
      "On a résumé, name the actions and the deliverables, with one fact."
    ],
    "words": [
      {
        "term": "deliverable",
        "means": "a finished item you hand over"
      },
      {
        "term": "portfolio",
        "means": "a collection of your finished work to show others"
      },
      {
        "term": "credit",
        "means": "naming the people who made a work"
      },
      {
        "term": "résumé",
        "means": "a one-page summary of your experience and skills"
      },
      {
        "term": "open mic",
        "means": "an event where anyone may sign up to perform"
      }
    ],
    "homework": {
      "deed": "Finish your song and share it with someone",
      "how": "Complete your project. 1) Check each line of your definition of done and fix what is missing. 2) Make a clean one-page lead sheet and export the final recording, saved in two places. 3) Write the credit line, such as \"© 2026 Your Name\", and the date. 4) Share the song with one person and ask for one honest sentence. 5) Write a résumé line describing the project. Save everything together."
    }
  },
];

export const EXAM = [
  {
    ask: 'A melody uses a short two-to-four note idea that comes back again and again, a little changed each time. What is that idea called?',
    replies: ['A cadence', 'A motif', 'A bridge', 'A drone'],
    right: 1,
    why: 'A motif is a short musical idea used as a seed for a phrase. A cadence ends a phrase, a bridge is a song section, and a drone is a held note.',
  },
  {
    ask: 'After a large upward leap in a melody, what usually sounds best next?',
    replies: ['Another large leap in the same direction', 'A pause for the rest of the song', 'A leap of exactly the same size', 'A step back in the opposite direction'],
    right: 3,
    why: 'A step back the other way balances the leap and keeps the line singable. Two large leaps in the same direction strain the voice.',
  },
  {
    ask: 'In C major, a four-bar phrase ends on D. How will it likely sound to a listener?',
    replies: ['Unfinished, like a question', 'Completely finished', 'In the wrong key', 'Like a bridge'],
    right: 0,
    why: 'D is not the tonic, so it leaves the ear waiting. A phrase ending on D works as a question, and the answer ends on C.',
  },
  {
    ask: 'Which section of a song usually contains the title and the main hook, with the same words each time?',
    replies: ['The first verse', 'The bridge', 'The chorus', 'The intro'],
    right: 2,
    why: 'The chorus repeats with the same words and carries the title and hook. Verses change their words, and the bridge comes once.',
  },
  {
    ask: 'A 32-bar AABA song has four equal sections. How many bars long is its bridge?',
    replies: ['4', '8', '16', '32'],
    right: 1,
    why: 'Four equal sections share 32 bars, so each is 8 bars, and the bridge is the B section: 8 bars.',
  },
  {
    ask: 'A lyric puts the unstressed syllable of the word "tonight" on a strong beat. What is wrong?',
    replies: ['The rhyme is too exact', 'The word is too short', 'The key is wrong', 'The stress of the word clashes with the beat'],
    right: 3,
    why: 'Tonight is said toNIGHT. Putting "to" on the strong beat makes it sound like a different word. Matching word stress to beat is prosody.',
  },
  {
    ask: 'A bass, a cello and a low melody all sit in the same low register and the mix is muddy. Which fix is best?',
    replies: ['Add more low instruments', 'Turn the bass up', 'Move one part into a different register', 'Play everything in unison'],
    right: 2,
    why: 'Muddiness comes from parts crowding one register. Moving the melody or a color part into its own register gives each part space.',
  },
  {
    ask: 'A B-flat trumpet reads a written E. Which concert pitch sounds?',
    replies: ['D', 'F♯', 'F', 'E♭'],
    right: 0,
    why: 'A B♭ trumpet sounds a whole step below its written note. E down a whole step is D.',
  },
  {
    ask: 'You want a one-page chart with the melody, chord symbols above it and lyrics beneath, for a band to read. What is it called?',
    replies: ['A full score', 'A chord chart', 'A click track', 'A lead sheet'],
    right: 3,
    why: 'A lead sheet has melody, chords and lyrics on one page. A chord chart has no melody, and a full score has every part written out.',
  },
  {
    ask: 'In the U.S., you write an original song and record it on your phone. What is true about the copyright?',
    replies: [
      'You own it only after registering it',
      'You own it only after mailing yourself a copy',
      'You own it as soon as it is fixed in writing or on a recording',
      'You own it only if you release it',
    ],
    right: 2,
    why: 'Copyright arises when an original work is fixed. Registration adds legal strength, and a mailed copy does not replace it.',
  },
  {
    "ask": "A draft melody spans 16 semitones, and most of its moves are leaps of a sixth or more. Which repair should come first?",
    "replies": [
      "Raise the tempo",
      "Add more instruments",
      "Narrow the range and step back after each big leap",
      "Change the key signature"
    ],
    "right": 2,
    "why": "A range past an octave and a pile of big leaps make a tune hard to sing. Narrow the range and balance leaps with steps, changing one thing at a time."
  },
  {
    "ask": "A line has nine syllables and the next line in the verse has fourteen. What is the likely problem?",
    "replies": [
      "The lines will not fit the same tune without squeezing",
      "The rhyme is too perfect",
      "The key is wrong",
      "The bridge is too short"
    ],
    "right": 0,
    "why": "Lines meant to share a melody should have close to the same syllable count. Fourteen syllables will be crammed into a tune made for nine."
  },
  {
    "ask": "A song has the same full band playing at the same strength from the intro to the end. What does an arrangement map help you fix?",
    "replies": [
      "The tempo",
      "The copyright",
      "The file name",
      "The lack of build, by adding and removing parts by section"
    ],
    "right": 3,
    "why": "A map shows who plays in each section, so you can start sparse, add layers toward the chorus and drop parts at the bridge for contrast."
  },
  {
    "ask": "A song runs 64 bars of 4/4 at 128 beats per minute. About how long is it?",
    "replies": [
      "1 minute",
      "2 minutes",
      "3 minutes",
      "4 minutes"
    ],
    "right": 1,
    "why": "64 bars × 4 beats = 256 beats. At 128 beats a minute that is 2 minutes."
  },
  {
    "ask": "A B-flat clarinet plays the written note D. Which concert pitch sounds?",
    "replies": [
      "E",
      "D",
      "C",
      "B"
    ],
    "right": 2,
    "why": "A B-flat instrument sounds a whole step below what it reads. D down a whole step is C."
  },
  {
    "ask": "You play G, C, D shapes with a capo on fret 2. Which chords does the audience hear?",
    "replies": [
      "G, C, D",
      "A, D, E",
      "F, B-flat, C",
      "A, C, D"
    ],
    "right": 1,
    "why": "A capo on fret 2 raises every chord by a whole step. G becomes A, C becomes D and D becomes E."
  },
  {
    "ask": "A chart for a band says \"Key of E, 120, 4/4\" at the top and then lists the form. What is the main reason to put the key, tempo and feel first?",
    "replies": [
      "It looks neat",
      "Players need them before they play a note, and check them most often",
      "The chords are hidden below",
      "Printers need them"
    ],
    "right": 1,
    "why": "Players check the key, tempo and feel first. Putting them at the top saves questions and wasted time in rehearsal."
  },
  {
    "ask": "A client wants a 30-second video track at 120 beats per minute in 4/4. How many bars should you write?",
    "replies": [
      "12 bars",
      "14 bars",
      "16 bars",
      "15 bars"
    ],
    "right": 3,
    "why": "30 seconds at 120 beats a minute is 60 beats. At 4 beats a bar that is 15 bars."
  },
  {
    "ask": "During tracking, the meter shows red on the loudest chorus line. What is the right fix?",
    "replies": [
      "Leave it and fix it in the mix",
      "Raise the volume",
      "Lower the input level and record that part again",
      "Save it as an MP3"
    ],
    "right": 2,
    "why": "Clipping cannot be repaired later. Lower the input level and record the part again so the peaks stay below zero."
  },
  {
    "ask": "Three writers write a song and agree to shares of 40, 30 and 30 percent on a signed split sheet. A song earns $2,000 in total. How much goes to a writer with a 30 percent share?",
    "replies": [
      "$600",
      "$800",
      "$300",
      "$1,000"
    ],
    "right": 0,
    "why": "30 percent of $2,000 is 0.30 × 2,000 = $600. Splits are percentages of the song's total earnings."
  },
];
