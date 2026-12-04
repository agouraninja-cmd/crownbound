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
];
