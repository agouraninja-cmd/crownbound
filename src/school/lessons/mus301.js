// MUS 301 — Performance & Recording. Professor Callum Fairbrother, the Music
// Room, in the Great Theater. Four lessons and the final test; the shape of a
// lesson is written at the top of ./index.js. Stations: 0 the demonstration
// table (tuning forks, a microphone and an interface, a small mixer), 1 the
// piano (Ravi), 2 the drum corner.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mus301-1',
    title: 'Practice that works: plan, slow down, repeat',
    minutes: 13,
    goals: [
      'Plan a practice session with a goal for each part',
      'Practice slowly and raise the tempo in small steps',
      'Fix a trouble spot by isolating it instead of replaying the whole piece',
    ],
    steps: [
      {
        say: 'Welcome to the last class in the series. I am a cellist, and the best thing I know is practice. Most people practice in a way that barely works.',
        board: {
          title: 'MUS 301 · Lesson 1: Practice that works',
          lines: [
            'Plan: a goal for every part of the session',
            'Slow: the speed at which you play it perfectly',
            'Repeat: clean repetitions, not just many of them',
            'Isolate: fix the trouble spot, not the whole piece',
          ],
        },
      },
      { say: 'Hours alone do not make you better. Attention does. Researchers call it deliberate practice: specific goals, close listening and feedback.' },
      {
        say: 'Start with a plan. Before you touch the instrument, write what you want to get better at today. A vague session produces a vague result.',
        board: {
          title: 'A 40-minute session',
          lines: [
            '5 min: warm up (scales, long notes)',
            '25 min: the hard spots, one goal each',
            '5 min: a run-through of the whole piece',
            '5 min: write what worked and what is next',
          ],
        },
      },
      { say: 'Most of the time should go to the hard parts. Playing the easy bars again feels good, but it does not make you better.' },
      { say: 'A good goal is small and checkable: "bars 5 to 8 at 60 beats per minute, with no wrong notes, three times in a row." You can tell when it is done.' },
      {
        say: 'Now the big idea: slow down. The fastest way to play fast is to practice slowly. Your hands learn exactly what you repeat, mistakes included.',
        board: {
          title: 'Slow practice',
          lines: [
            'Find the tempo where you play it perfectly',
            'Use a metronome so the pulse is honest',
            'Slow enough to hear and watch every note',
            'You repeat what you play, wrong notes too',
          ],
        },
      },
      { say: 'If you speed through a mistake, you teach your hands the mistake. If you play it right slowly, you teach them the right way. Slow is not a punishment.' },
      {
        check: {
          ask: 'You can play a passage perfectly at 60 beats per minute, but at 100 you hit wrong notes. Where should you practice?',
          replies: [
            'At 100, so you get used to the speed',
            'At 60 or just above, then raise it a little at a time',
            'At 140, to make 100 feel easy',
            'Skip it and play the whole piece',
          ],
          right: 1,
          why: 'Practice at the speed you play it perfectly, and move up in small steps. Playing at 100 with mistakes teaches the mistakes. Going faster still just makes more of them.',
        },
      },
      { say: 'Break a long piece into chunks of one or two bars. Learn each alone, then join neighbors: chunk one with two, then two with three, like a chain.' },
      { say: 'Repeat, but with care. A common rule of thumb is to play a chunk right three times in a row. If you miss on the third, the count starts again.' },
      {
        say: 'Then raise the tempo in small steps. After a few clean repetitions, nudge the metronome up. Climb a ladder one rung at a time.',
        board: {
          title: 'The tempo ladder',
          lines: [
            'Start where it is clean, say 60',
            'Three clean repetitions? Raise it 4 to 8 beats per minute',
            'A miss? Drop back one rung and try again',
            'Aim a little above the performance tempo',
          ],
        },
      },
      {
        lab: {
          title: 'Fix a trouble spot at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi has an eight-bar passage with one tricky spot. Watch how he fixes it, step by step.',
          steps: [
            {
              do: 'Hear a full-speed run-through',
              see: 'Ravi plays all eight bars fast. Bars 5 and 6 stumble, a wrong note and a stall, but he pushes on to the end. The same stumble happens the next time too.',
            },
            {
              do: 'Isolate bars 5 and 6 at half speed',
              see: 'Slowly, every note is clean. Ravi spots the problem he missed at speed: a hand shift in bar 6 that needs to start early. He marks it in pencil.',
            },
            {
              do: 'Choose the next move',
              ask: 'Ravi stumbles at bars 5 and 6 every time. What is the best next step?',
              replies: [
                'Start again from bar 1, at full speed',
                'Loop bars 5 and 6 slowly until clean, then raise the tempo',
                'Play something else and hope it improves',
              ],
              right: 1,
              why: 'Do not replay what already works. Loop only the trouble spot, slowly, until it is clean, then raise the tempo and join it back to the bars on either side.',
            },
            {
              do: 'Join bars 4 to 7 and raise the click by 5',
              see: 'After three clean repetitions at 60, he joins the neighbors and nudges the metronome to 65. It holds. The spot that stumbled is now just part of the line.',
            },
          ],
          record: 'In your own words: why is slow, isolated practice faster in the end than playing the whole piece again and again?',
          after: 'That loop is the whole secret: isolate, slow, clean repeats, then speed.',
        },
      },
      { say: 'Spacing helps too. Thirty minutes every day beats a three-hour cram on Sunday. Sleep helps your hands keep what you learned.' },
      { say: 'Keep a practice log, even one line a day. After a month you can see which spots gave way and which ones are still stubborn.' },
      { say: 'Record yourself on your phone and listen back. You will hear things you cannot hear while playing: rushing, a weak ending, a note out of tune.' },
      {
        solve: {
          title: 'Climb the tempo ladder',
          prompt: 'You start a passage clean at 60 beats per minute. After each set of clean repetitions you raise the tempo by 5. How many raises will it take to reach 100?',
          answer: 8,
          unit: 'raises',
          hints: [
            'Work out the gap between the start and the goal.',
            'The gap is 40 beats per minute. Divide by 5.',
          ],
          solution: 'The gap is 100 − 60 = 40 beats per minute. Each raise adds 5, so 40 ÷ 5 = 8 raises. At three clean repetitions each, that is 24 clean repetitions, a few days of work.',
          after: 'Eight raises. A plan like this turns a hard passage into a schedule.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write a 20-minute practice plan for one piece you are working on, with a goal for each part.',
          example: '5 min scales. 10 min bars 9 to 12 at 60, three clean in a row, then 65. 5 min run-through, then write down what to fix tomorrow.',
        },
      },
      {
        check: {
          ask: 'You played a passage right once. Your teacher says that is not enough. What is she asking you to do?',
          replies: [
            'Play it right several times in a row, so it becomes reliable',
            'Play it faster at once',
            'Never play it again',
            'Play it once more, with a mistake',
          ],
          right: 0,
          why: 'One good play can be luck. Several clean repetitions show your hands know it. Then raise the tempo.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plan each session with small, checkable goals, and spend most of it on the hard spots.',
      'Practice slowly, at the tempo where you play it perfectly, and raise the metronome a few beats at a time.',
      'Isolate a trouble spot, repeat it clean, join it to its neighbors, and practice daily instead of cramming.',
    ],
    words: [
      { term: 'deliberate practice', means: 'focused practice with a specific goal and feedback' },
      { term: 'metronome', means: 'a device that clicks a steady beat at a chosen tempo' },
      { term: 'chunking', means: 'breaking a piece into small sections to learn one at a time' },
      { term: 'tempo', means: 'the speed of the beat, in beats per minute' },
      { term: 'run-through', means: 'playing a whole piece from start to end without stopping' },
    ],
    homework: {
      deed: 'Practice one passage with the tempo ladder for 20 minutes',
      how: 'Pick an 8-bar passage you find hard. Find the tempo where it is clean. Loop it with a metronome, raise it by 5 after three clean repetitions, and note the final tempo. Record the last clean play and listen back.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mus301-2',
    title: 'Ensemble skills: blend, balance and following',
    minutes: 13,
    goals: [
      'Tune by ear using beats between two pitches',
      'Balance the melody against the accompaniment and blend a section',
      'Keep time together and follow a leader',
    ],
    steps: [
      {
        say: 'Playing alone, you decide everything. In an ensemble, you share the decisions. The main skill is the same as in ear training: listening.',
        board: {
          title: 'MUS 301 · Lesson 2: Ensemble skills',
          lines: [
            'Tune: match a shared pitch by ear',
            'Blend: sound like one section, not four soloists',
            'Balance: the tune above the accompaniment',
            'Follow: breath, eyes and a steady pulse',
          ],
        },
      },
      { say: 'Ravi, our accompanist, says a good player in a group listens more than they play. I agree. If you can hear everyone, you can fit in.' },
      {
        say: 'Start with tuning. Everyone must agree on a pitch. In orchestras and bands the usual standard is A at 440 vibrations per second, the note of our fork.',
        board: {
          title: 'Tuning by beats',
          lines: [
            'Reference pitch: A = 440 Hz (vibrations per second)',
            'Two close pitches make a wobble: beats',
            'Beats per second = difference in Hz',
            '440 and 442 give 2 beats every second',
            'Beats slow as you get closer; zero means in tune',
          ],
        },
      },
      { say: 'Why? Two sounds close in pitch drift in and out of step. When they line up, the sound is loud. When they oppose, it is soft. That is the wobble.' },
      {
        check: {
          ask: 'You play along with a fork at 440 and hear three wobbles each second. How far off is your pitch?',
          replies: ['About 3 Hz away from 440', 'Exactly in tune', 'About 30 Hz away', 'Exactly one octave off'],
          right: 0,
          why: 'Beats per second equal the difference in frequency. Three wobbles a second means you are about 3 Hz above or below 440. As you correct, the wobble slows to nothing.',
        },
      },
      {
        lab: {
          title: 'Hear tuning beats at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. We have two tuning forks, and a bit of putty. We are going to hear beats and then make them disappear.',
          steps: [
            {
              do: 'Strike the 440 fork alone',
              see: 'A pure, steady tone. The note rings for many seconds and fades smoothly. Nothing wobbles.',
            },
            {
              do: 'Strike 440 and a fork tuned to 444 together',
              see: 'The sound swells and fades: wow, wow, wow, wow, four times a second. The two pitches drift in and out of step.',
            },
            {
              do: 'Press a pinch of putty on the higher fork and strike both',
              see: 'The putty makes that fork vibrate a little slower, so its pitch drops. Now the wobble is slower, about two a second.',
            },
            {
              do: 'Add more putty until the beating stops',
              ask: 'The wobble has slowed to one beat a second. How far apart are the forks?',
              replies: ['1 Hz', '440 Hz', '4 Hz'],
              right: 0,
              why: 'Beats per second equal the difference in frequency, so one beat a second means 1 Hz apart. Add a little more putty and the beating stops: the forks match.',
            },
          ],
          record: 'In your own words: how can you tell by ear that two instruments are not quite in tune?',
          after: 'That is how every orchestra tunes. Listen for the wobble, and make it slow until it stops.',
        },
      },
      {
        say: 'Next, balance. Not every part is equally important at every moment. At any moment the group has a lead voice, and everything else supports it.',
        board: {
          title: 'Balance and blend',
          lines: [
            'The melody leads; the accompaniment is softer',
            'Loud and soft are relative to who has the tune',
            'Blend: match attack, release and vibrato',
            'Singers match vowel shapes to sound like one voice',
          ],
        },
      },
      { say: 'If the tune moves to the cello, the violins quiet down. When the tune comes back to them, they rise. Everyone must know who has it now.' },
      { say: 'Listen across the group. If you can hear the player next to you but not the one across, the group is probably too loud or too far apart.' },
      { say: 'Blend means matching. If one flute starts notes sharply and another softly, they sound like two. If they start together, they sound like one.' },
      {
        say: 'Now following. A group moves together by watching and breathing. The leader, a conductor or a lead player, shows the tempo and the entrances.',
        board: {
          title: 'Following a leader',
          lines: [
            'A count-in: "one, two, ready, go" sets the tempo',
            'Watch the leader\'s breath before an entrance',
            'Cut-offs: end a note together, on the same beat',
            'Listen to the bass and drums for the beat',
          ],
        },
      },
      { say: 'Breathe together. Before a group enters, the leader breathes in, and everyone feels the tempo from that breath. Singers do this by habit.' },
      { say: 'The rhythm section holds the time. If you speed up, the bass and drums will not follow. If you hear that you are ahead or behind, adjust to them.' },
      { say: 'In rehearsal, stop when something goes wrong, say where, fix it, and play again. Mark your part in pencil so the fix survives to the concert.' },
      {
        check: {
          ask: 'The melody moves from the violins to the cello. What should the violins do?',
          replies: [
            'Keep playing at the same volume',
            'Play louder to stay in front',
            'Pull back and support, so the cello is heard',
            'Stop playing at once',
          ],
          right: 2,
          why: 'When the tune passes to another part, the other players become the support. Staying equally loud would bury the melody.',
        },
      },
      {
        solve: {
          title: 'Count the beats',
          prompt: 'A violinist plays A at 443 Hz against a fork at 440 Hz. How many beats per second do you hear?',
          answer: 3,
          unit: 'beats per second',
          hints: [
            'Beats per second equal the difference between the two frequencies.',
            '443 minus 440.',
          ],
          solution: 'Beats per second = |443 − 440| = 3. The violinist is sharp by 3 Hz. Lowering the string slightly slows the beats to zero.',
          after: 'Three a second. A good player hears that wobble in half a second and fixes it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the three things an ensemble must do together?',
          look: ['tune', 'balance', 'blend', 'time', 'listen', 'follow'],
          model: 'An ensemble tunes to a shared pitch, balances so the melody leads, blends so sections sound like one, keeps the same time by following the leader and the rhythm section, and listens throughout.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Tune by listening for beats: the wobble per second equals the difference in Hz, and it stops when the pitches match.',
      'Balance so the part with the tune leads, and blend by matching attacks, releases and vowels.',
      'Keep time together by following the leader\'s breath and the rhythm section, and end notes on the same beat.',
    ],
    words: [
      { term: 'beats', means: 'the wobble you hear when two close pitches sound together' },
      { term: 'intonation', means: 'how well a player\'s pitch matches the pitch it should be' },
      { term: 'blend', means: 'making several players sound like one' },
      { term: 'balance', means: 'setting the loudness of each part so the right one leads' },
      { term: 'count-in', means: 'a spoken or clicked count that sets the tempo before starting' },
      { term: 'cut-off', means: 'the gesture that ends a note for everyone together' },
    ],
    homework: {
      deed: 'Play with a recording and check balance, tune and time',
      how: 'Play along with a track or a friend. Listen: are you in tune (any wobble)? Are you louder than the melody? Do you enter and end together? Write one thing to fix and try again.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mus301-3',
    title: 'Microphones, interfaces and a first recording',
    minutes: 14,
    goals: [
      'Name the parts of a home recording chain and what each one does',
      'Set levels so a take does not clip',
      'Compute the size of an audio file from its settings',
    ],
    steps: [
      {
        say: 'Now we record. A recording setup sounds complicated, but it is a short chain. Learn the chain and every piece makes sense.',
        board: {
          title: 'MUS 301 · Lesson 3: Your first recording',
          lines: [
            'Sound → microphone → interface → computer',
            'The mic turns vibration into a tiny electrical signal',
            'The interface boosts it and turns it into numbers',
            'The computer stores the numbers as a file',
          ],
        },
      },
      { say: 'Remember the tuning fork on the table. It makes air vibrate. A microphone has a thin membrane that moves with the air and makes a tiny signal.' },
      {
        say: 'There are two main kinds of microphone. Each has its place, and the choice comes down to how much detail you need and how rough the setting is.',
        board: {
          title: 'Two kinds of microphone',
          lines: [
            'Dynamic: rugged, no power needed; loud sources, live stage',
            'Condenser: sensitive and detailed; studio voices and guitar',
            'Most condensers need 48 volt phantom power from the interface',
            'Polar pattern: where it listens; cardioid = mostly the front',
          ],
        },
      },
      { say: 'A cardioid mic hears the front best and rejects the back, which keeps out noise behind it. Up close, bass swells: the proximity effect.' },
      {
        say: 'The audio interface sits between the mic and the computer. Its preamp boosts the faint signal, and a converter turns it into digital numbers.',
        board: {
          title: 'The audio interface',
          lines: [
            'Gain knob: how much the preamp boosts the mic',
            'Converter: turns the signal into numbers (and back)',
            'Sample rate: numbers per second (44,100 or 48,000)',
            'Bit depth: precision of each number (16 or 24)',
            'Headphone output: hear yourself while you play',
          ],
        },
      },
      { say: 'The sample rate must be over twice the highest pitch you want to capture. We hear up to about 20,000 Hz, so 44,100 samples per second is plenty.' },
      {
        check: {
          ask: 'An interface records at 48,000 samples per second. What is the highest frequency it can capture, by the rule of twice?',
          replies: ['96,000 Hz', '48,000 Hz', '24,000 Hz', '12,000 Hz'],
          right: 2,
          why: 'The highest frequency captured is half the sample rate: 48,000 ÷ 2 = 24,000 Hz. That is above human hearing, which tops out around 20,000 Hz.',
        },
      },
      {
        say: 'Now the key rule: do not clip. The digital ceiling is 0 dBFS, so every level below it is negative: −6 is quieter than −2. Past 0, the wave is chopped.',
        board: {
          title: 'Setting levels',
          lines: [
            'Have the performer play the loudest part',
            'Turn the gain until peaks are around −12 to −6 dBFS',
            'Never hit 0: a clipped take cannot be repaired',
            'Quiet is fixable later; clipped is not',
          ],
        },
      },
      { say: 'Always record a short test first. Play the loudest part, listen back in headphones, and only then start the real take.' },
      { say: 'Aim for peaks near the middle of the meter, leaving room. With 24-bit recording, a quieter take loses nothing audible, so there is no need to push it.' },
      { say: 'Wear closed headphones while you record, so the click and the backing track do not leak into the microphone.' },
      { say: 'The room matters too. A quiet room with soft things in it, like curtains or a bed, beats a bare room with echoes. Turn off fans and phones.' },
      {
        lab: {
          title: 'Record a voice at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A condenser microphone is set up with the interface. Try singing into it and watch the meter.',
          steps: [
            {
              do: 'Sing a note into the mic from about a foot away',
              see: 'A clear, natural sound. The meter bounces up to about −10 dBFS on the loudest notes, comfortably in the middle. You hear a touch of the room behind it.',
            },
            {
              do: 'Move in to about two inches',
              see: 'The voice turns boomy and close, with extra bass. That is the proximity effect. Hard p and b sounds make little puffs, the pops that a pop filter prevents.',
            },
            {
              do: 'Turn the gain up until the meter hits the top',
              see: 'On the loud notes the sound turns harsh and crackly. That is clipping. Look at the meter: it went to 0 and the wave is chopped flat.',
            },
            {
              do: 'Decide what to do with the clipped take',
              ask: 'The loudest line of your take clipped. What is the right fix?',
              replies: [
                'Lower the gain and record the line again',
                'Turn it down afterward in the mix',
                'Add reverb to hide it',
              ],
              right: 0,
              why: 'Turning a clipped take down only makes a quieter chopped wave. The damage is in the recording. Lower the gain at the interface and sing it again.',
            },
            {
              do: 'Hang a thick blanket behind the singer',
              see: 'The room echo drops away and the voice sounds drier and closer. Soft material soaks up reflections, so the mic hears more of you and less of the room.',
            },
          ],
          record: 'In your own words: what three things would you check before pressing record?',
          after: 'Distance, level and room: get those right and a simple setup sounds good.',
        },
      },
      {
        say: 'Last, how big is the file? Uncompressed audio is just numbers, so you can compute its size. Here is CD audio: 44,100 samples, 16 bits, two channels.',
        board: {
          title: 'File size of one minute',
          lines: [
            'bits per second = rate × bit depth × channels',
            '44,100 × 16 × 2 = 1,411,200 bits per second',
            '÷ 8 = 176,400 bytes per second',
            '× 60 = 10,584,000 bytes, about 10.6 MB per minute',
          ],
        },
      },
      {
        solve: {
          title: 'Size of a mono voice track',
          prompt: 'A voice is recorded in mono at 48,000 samples per second and 24 bits per sample, for one minute. How many megabytes is it? (1 MB = 1,000,000 bytes.)',
          answer: 8.64,
          tolerance: 0.1,
          unit: 'MB',
          hints: [
            'Bytes per second = samples per second × bytes per sample × channels. 24 bits is 3 bytes.',
            '48,000 × 3 × 1 = 144,000 bytes per second. Multiply by 60.',
          ],
          solution: '24 bits = 3 bytes. 48,000 × 3 × 1 = 144,000 bytes per second. × 60 s = 8,640,000 bytes = 8.64 MB. Stereo would double it.',
          after: 'About 8.6 MB a minute. A ten-track song takes only a few hundred megabytes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe your own recording setup, or what you would need, and one thing you will do to avoid clipping.',
          example: 'I would use a condenser mic into an interface, set the gain while singing the loudest part so peaks sit near −10, and hang a blanket behind me.',
        },
      },
      {
        check: {
          ask: 'You want to record a loud guitar amp on a noisy stage, and you want a tough microphone that needs no phantom power. Which type?',
          replies: ['A dynamic microphone', 'A condenser microphone with phantom power', 'Any microphone with the gain at maximum', 'No microphone can do this'],
          right: 0,
          why: 'Dynamic mics are rugged, need no power and handle loud sources well. A condenser is more sensitive and needs phantom power.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The chain is microphone, interface (preamp and converter), then computer; a dynamic mic is rugged and a condenser needs phantom power.',
      'Set the gain so peaks sit around −12 to −6 dBFS and never clip; a clipped take must be recorded again.',
      'File size is rate × bit depth × channels × seconds ÷ 8; the sample rate must be over twice the highest frequency.',
    ],
    words: [
      { term: 'audio interface', means: 'a box that boosts a mic signal and converts it to digital' },
      { term: 'gain', means: 'how much a preamp boosts the signal' },
      { term: 'clipping', means: 'distortion when a signal goes past the maximum level' },
      { term: 'sample rate', means: 'how many digital measurements of the sound are taken a second' },
      { term: 'phantom power', means: '48 volts sent down a mic cable to power a condenser' },
      { term: 'proximity effect', means: 'extra bass when a directional mic is close to the source' },
    ],
    homework: {
      deed: 'Record a 30-second take and check the level',
      how: 'Use a phone or a mic. Record 30 seconds of voice or an instrument in a quiet room. Check the meter: do the loudest notes stay below the top? Record a second take with a blanket behind you and compare.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mus301-4',
    title: 'Mixing, mastering and giving a recital',
    minutes: 14,
    goals: [
      'Balance a mix using level, EQ, compression and panning',
      'Say what mastering does and how loud a master should be',
      'Plan a recital and handle nerves while performing',
    ],
    steps: [
      {
        say: 'You have tracks. Now you turn them into a song people can play on any speaker. That has two steps: mixing and mastering. Then comes the live show.',
        board: {
          title: 'MUS 301 · Lesson 4: Mix, master, perform',
          lines: [
            'Mix: balance the tracks into one stereo song',
            'Master: the final polish across the whole song',
            'Recital: bring it all to a live audience',
          ],
        },
      },
      {
        say: 'Mixing starts with level. Get the faders right and most of the job is done. After that you shape each sound with a few tools.',
        board: {
          title: 'The mixing tools',
          lines: [
            'Level: how loud each track is (the faders)',
            'Pan: left, right or center in the stereo field',
            'EQ: turn parts of the pitch range up or down',
            'Compression: evens out loud and soft',
            'Reverb and delay: a sense of space',
          ],
        },
      },
      { say: 'EQ trims a range of pitch. Cut before you boost. A common trouble zone is the low-middle, roughly 200 to 500 Hz, where tracks pile up into mud.' },
      { say: 'A compressor turns down the loud parts, so the quiet ones can be heard. Do not overdo it: too much squashes the life out of a performance.' },
      { say: 'Pan to make space. Put the lead vocal and the bass in the center, and spread other instruments left and right so each has room.' },
      { say: 'Reverb places a sound in a room. A little on a voice makes it sit in the song. A lot makes it sound far away and washed out.' },
      { say: 'Good habits: mix at a moderate volume, take breaks so your ears stay fresh, and check on earbuds, a speaker and a car. Compare with a song you love.' },
      {
        check: {
          ask: 'In your mix the vocal is loud on some words and nearly vanishes on others. Which tool is best for evening that out?',
          replies: ['Reverb', 'Panning', 'A compressor', 'A boost at 300 Hz'],
          right: 2,
          why: 'A compressor reduces the gap between loud and soft, so quiet words stay audible. Reverb adds space, panning moves a sound sideways, and an EQ boost changes tone, not level swings.',
        },
      },
      {
        lab: {
          title: 'Shape a mix at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A small mixer has three tracks on it: a voice, a guitar and a shaker. Let us make them sit together.',
          steps: [
            {
              do: 'Play all three with the faders level',
              see: 'The voice is buried and the words are hard to make out. The guitar sounds woolly and takes up the room the voice needs.',
            },
            {
              do: 'Raise the voice and lower the guitar',
              see: 'Now the voice sits in front and the words are clear. Level alone fixed most of it. It is the strongest tool you have.',
            },
            {
              do: 'Cut the guitar a little around 300 Hz',
              see: 'The wool lifts. The guitar sounds a bit thinner but cleaner, and it no longer fights the voice. You made room instead of just adding volume.',
            },
            {
              do: 'Pan the guitar left and the shaker right',
              ask: 'The voice stays in the center. Why keep it there?',
              replies: [
                'The lead vocal is the focus, so it sits in the middle',
                'Panned voices are illegal',
                'It makes the voice quieter',
              ],
              right: 0,
              why: 'The lead voice and the bass usually sit in the center because they carry the song. Instruments panned to the sides open up space around them.',
            },
          ],
          record: 'In your own words: which change made the biggest difference to the mix?',
          after: 'Level first, then EQ, then pan. Real mixers work in much the same order.',
        },
      },
      {
        say: 'Mastering is the last polish on the finished mix. It sets the overall loudness and balance, and makes a set of songs match each other.',
        board: {
          title: 'Mastering and loudness',
          lines: [
            'Leave headroom: send the mix peaking around −6 dBFS',
            'Master: final EQ, gentle compression, overall level',
            'Streaming services turn loud tracks down, to about −14 LUFS',
            'LUFS measures perceived loudness over the whole song',
            'Louder is not better: squashed songs sound tired',
          ],
        },
      },
      {
        solve: {
          title: 'Make headroom for mastering',
          prompt: 'Your mix peaks at −2 dBFS. The mastering engineer asks for peaks around −6 dBFS. By how many dB do you change the master fader? Use a negative number to turn it down.',
          answer: -4,
          unit: 'dB',
          accept: ['−4', '-4 dB', '−4 dB', 'minus 4', 'minus 4 dB', 'down 4', '4 dB down'],
          hints: [
            'You want to move the peak from −2 to −6.',
            'Subtract the current level from the target: −6 − (−2).',
          ],
          solution: 'Target minus current: −6 − (−2) = −4. Turn the master down by 4 dB and the peak moves from −2 to −6 dBFS.',
          after: 'Minus four. A little room now makes the master cleaner later.',
        },
      },
      { say: 'Now the stage. A recital runs from ten minutes for a first one to an hour. Plan it like a story: a clear start, some variety, a strong ending.' },
      {
        say: 'Choose the order carefully. Open with something you play securely, to settle your nerves. Close with something that lets you shine.',
        board: {
          title: 'Planning a recital',
          lines: [
            'Open with a piece you can play in your sleep',
            'Vary tempo, key and mood from piece to piece',
            'Put the showpiece or crowd-pleaser last',
            'Keep to the time you promised',
            'Run through the whole program at least twice for an audience',
          ],
        },
      },
      { say: 'Nerves are normal. Your body is getting ready, and it uses adrenaline. Slow breaths help. A few run-throughs in front of friends help even more.' },
      { say: 'Walk on, stand tall, take a breath and a moment of quiet, then start. Bow at the end, whatever happened. It tells the room you meant it.' },
      { say: 'If you slip, keep going. The audience does not have the score in front of them. A player who recovers calmly is more impressive than one who stops.' },
      {
        check: {
          ask: 'You are planning a ten-minute recital of three pieces. Which order is best?',
          replies: [
            'The hardest piece first, while you are fresh',
            'A secure piece first, a contrast in the middle, the showpiece last',
            'Three pieces of the same speed and mood',
            'Whatever you practiced last, first',
          ],
          right: 1,
          why: 'Opening with a piece you know well settles nerves, a contrast keeps the audience awake, and the showpiece sends them home happy. The hardest piece first adds risk at the worst time.',
        },
      },
      {
        code: {
          title: 'Introduce your piece',
          kind: 'write',
          prompt: 'Write a spoken introduction for a recital piece, three to five sentences. Say what it is, why you chose it, and what to listen for. No apologies: leave out sorry, um, uh and hopefully.',
          starter: 'Um, sorry, this is a song I wrote. Hopefully it is okay.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'About 30 to 90 words', words: [30, 90] },
            { name: 'In your own voice: uses I or my', uses: '\\b(I|my)\\b', flags: 'i' },
            { name: 'No apologies', lacks: '\\b(sorry|um|uh|hopefully)\\b', flags: 'i' },
          ],
          hints: [
            'Say the piece\'s name and what kind of piece it is.',
            'Give the audience one thing to listen for, such as the quiet start or the big chorus.',
          ],
          solution: 'This is a song I wrote called Porch Light. I wrote it the winter my grandfather sold his house. It starts quietly, with just the guitar, and builds to the chorus. Listen for the moment the voice comes in.',
          review: 'Look for a clear statement of what the piece is, a reason, and one thing to listen for. Praise a confident, specific line, then point out any hedging or apology.',
          after: 'Confident and short. The audience will listen the way you introduce it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the order of a ten-minute recital program and say why you chose it.',
          example: 'Open with the easy waltz to settle my nerves, then the slow song, and close with the fast one that I love. The tempo changes keep it varied.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Mix by level first, then EQ, compression, panning and reverb, and check on more than one speaker.',
      'Mastering is the last polish: leave about −6 dBFS of headroom, and streaming services normalize loudness to around −14 LUFS.',
      'Plan a recital with a secure opener and a strong close, run it for an audience, and keep going through slips.',
    ],
    words: [
      { term: 'mixing', means: 'balancing recorded tracks into one stereo song' },
      { term: 'EQ', means: 'a tool that turns ranges of pitch up or down' },
      { term: 'compression', means: 'a tool that evens out the loud and soft parts' },
      { term: 'mastering', means: 'the final polish of a finished mix: level, tone, consistency' },
      { term: 'headroom', means: 'the room left between your loudest peak and the maximum' },
      { term: 'recital', means: 'a short concert of prepared pieces for an audience' },
    ],
    homework: {
      deed: 'Give a short recital for two people',
      how: 'Choose two or three pieces and an order. Play the whole program for a friend or family member, with a spoken introduction for each piece. Keep going through any slips, then ask what they liked best.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mus301-5',
    title: 'Diagnose a passage before you drill it',
    minutes: 12,
    goals: [
      'Name the kind of mistake a passage has: notes, rhythm, shift, tension or memory',
      'Choose the fix that matches the mistake',
      'Test a fix with cold run-throughs and log the result',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know the method from lesson one. Now we use it on real trouble, and first we find out what the trouble actually is.',
        board: {
          title: 'MUS 301 · Lesson 5: Diagnose first',
          lines: [
            'Name the kind of mistake',
            'Pick the fix that matches it',
            'Test the fix with cold run-throughs',
            'Log what worked',
          ],
        },
      },
      { say: 'Most players drill without diagnosing. They repeat a bad passage faster and harder and hope. Repeating the wrong thing only locks it in.' },
      {
        say: 'After a bad pass, ask one question: what kind of wrong was that? There are five common kinds, and each has its own cure.',
        board: {
          title: 'Five kinds of trouble',
          lines: [
            'Notes: you read or remember them wrong',
            'Rhythm: right notes, wrong place in time',
            'Shift: the hand arrives late or in the wrong spot',
            'Tension: tight hands, shoulders or breath',
            'Memory: you lose your place, not your skill',
          ],
        },
      },
      { say: 'Wrong notes first. Play it very slowly, or say the note names out loud. If you cannot name them, you do not know the passage yet. Check the page.' },
      { say: 'Rhythm problems hide inside right notes. Tap the rhythm on your knee while you count out loud. If you cannot tap it, your fingers cannot play it.' },
      {
        say: 'A great rhythm fix is to practice in altered rhythms. Play the same notes long-short, then short-long, then evenly again.',
        board: {
          title: 'Rhythm variations',
          lines: [
            'Long-short, long-short through the passage',
            'Short-long, short-long through the passage',
            'Then play it evenly again',
            'Every note gets its turn to be the one you land on',
          ],
        },
      },
      {
        check: {
          ask: 'Every note is right, but the passage sounds lumpy: some notes come early and some late. What kind of trouble is this?',
          replies: ['Wrong notes', 'Rhythm', 'Memory', 'A broken instrument'],
          right: 1,
          why: 'Right notes in the wrong places in time is a rhythm problem. Tap it, count it, and practice it in long-short and short-long patterns.',
        },
      },
      { say: 'Shifts and leaps: the hand has to travel. Practice only the move between two notes, slowly, ten times. Start moving early, before the beat.' },
      { say: 'Tension is something you feel. If your jaw, shoulders or wrists tighten, speed makes it worse. Stop, shake out, breathe, and play at an easy tempo.' },
      {
        say: 'Memory slips are different. You know the music but lose your place. The cure is more starting points, so you can restart from anywhere.',
        board: {
          title: 'Fixing memory slips',
          lines: [
            'Pick three restart points: bar numbers or letters in pencil',
            'Jump in cold at each one, from any bar',
            'Know what every part does, not only the tune',
          ],
        },
      },
      { say: 'Write each diagnosis in your log next to the bar number. In a month, the log shows which kind of trouble you have most often.' },
      { say: 'Another trick is to practice backward. Learn the last chunk first, then the one before it. You always finish on the part you know best.' },
      {
        lab: {
          title: 'Diagnose three bad passes at the piano',
          at: 1,
          intro: 'Come to the piano. Ravi will play three passages that each go wrong in a different way. Your job is to name the problem before he fixes it.',
          steps: [
            {
              do: 'Hear pass one',
              see: 'Ravi plays a run that sounds smooth, but two notes in the middle are wrong. When he says the note names out loud, he finds he had read a sharp as a natural.',
            },
            {
              do: 'Name the problem with pass two',
              ask: 'Ravi plays all the right notes, but the third beat keeps arriving late. What is the problem?',
              replies: ['Rhythm', 'Wrong notes', 'Memory'],
              right: 0,
              why: 'The notes are right and the timing is off. A rhythm problem is fixed with counting, tapping and altered rhythms, not with extra speed.',
            },
            {
              do: 'Hear pass three',
              see: 'Ravi stumbles at a leap, then his shoulders rise. He stops, shakes out his hands, and plays the leap slowly, starting the move early. It lands.',
            },
            {
              do: 'Watch the cold test',
              see: 'He plays the fixed spot three times, with no warm-up on it. Three clean passes. He marks a check next to the bar and writes the fix in his log.',
            },
          ],
          record: 'In your own words: why does naming the kind of mistake save time?',
          after: 'Diagnose, match the fix, then test it. That is the order, every time.',
        },
      },
      {
        say: 'A fix only counts if it survives a cold start. Play the spot three times, with no warm-up, as if it were the concert.',
        board: {
          title: 'The cold test',
          lines: [
            '3 clean out of 3: fixed for today',
            '2 out of 3: keep working at this tempo',
            '1 or 0 out of 3: back to the slower tempo',
            'Write the result in your log',
          ],
        },
      },
      {
        check: {
          ask: 'You keep missing the jump between two notes in bar 12, though each note alone is easy. Which practice matches?',
          replies: [
            'Play the whole piece faster',
            'Play louder so the jump feels bolder',
            'Practice only the move between the two notes, slowly, starting it early',
            'Choose an easier piece',
          ],
          right: 2,
          why: 'The notes are not the problem, the travel is. Take the move out alone, slow it down, and leave early so you arrive on time.',
        },
      },
      {
        solve: {
          title: 'How long is one pass?',
          prompt: 'You loop a two-bar chunk in 4/4 at 80 beats per minute. How many seconds does one pass through the chunk take?',
          answer: 6,
          unit: 'seconds',
          hints: [
            'Count the beats first: two bars of four beats.',
            'Eight beats at 80 beats per minute. One beat lasts 60 ÷ 80 seconds.',
          ],
          solution: 'Eight beats × (60 ÷ 80) = 8 × 0.75 = 6 seconds a pass. Ten passes take a minute, so a quick loop is cheap. Careful repetition costs minutes, not hours.',
          after: 'Six seconds. Short loops mean many repetitions, which is the point.',
        },
      },
      {
        note: {
          prompt: 'In your own words: pick a trouble spot you have now, name its kind (notes, rhythm, shift, tension or memory), and write the fix you will try.',
          example: 'Bar 12 of my piece is a shift problem. I will practice only the jump, slowly, leaving early, then run the cold test three times.',
        },
      },
      {
        check: {
          ask: 'Your wrists ache and get tighter as the tempo rises. What is the best response?',
          replies: [
            'Stop, relax, and drop to a tempo that feels easy',
            'Push through, because the pain means it is working',
            'Practice longer without a break',
            'Grip harder for control',
          ],
          right: 0,
          why: 'Tension builds bad habits and can lead to injury. Stop and relax. If pain stays, rest and see a doctor or a teacher who knows about playing health.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Name the trouble first: wrong notes, rhythm, a shift, tension or memory. Each has a different fix.',
      'Match the fix: say the notes, tap the rhythm, drill only the move, relax at an easy tempo, or add restart points.',
      'A fix only counts after a cold test of three clean passes, and the result goes in your log.',
    ],
    words: [
      { term: 'diagnose', means: 'to name what is actually wrong before trying to fix it' },
      { term: 'altered rhythms', means: 'practicing the same notes in different rhythms to make timing exact' },
      { term: 'restart point', means: 'a marked spot where you can begin again without the bars before it' },
      { term: 'cold test', means: 'playing a fixed spot with no warm-up to see if it really holds' },
      { term: 'practice log', means: 'a written note of what you worked on and what happened' },
    ],
    homework: {
      deed: 'Diagnose one trouble spot, fix it, and cold-test it',
      how: '1. Record yourself playing a piece you know, once through.\n2. Listen back and pick the worst spot. Write its kind: notes, rhythm, shift, tension or memory.\n3. Spend 10 minutes on the matching fix.\n4. Play the spot three times cold. Write the score (such as 2 of 3) and the date in a log.\nKeep the log page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mus301-6',
    title: 'Tuning and time in a real rehearsal',
    minutes: 13,
    goals: [
      'Measure tuning in cents and judge how far off a note is',
      'Keep steady time against a drummer or a click',
      'Find your place after you get lost in a rehearsal',
    ],
    steps: [
      {
        say: 'In lesson two you learned to hear beats. Real rehearsals add a dozen players, a short clock and a conductor who wants to start on time.',
        board: {
          title: 'MUS 301 · Lesson 6: Tuning and time',
          lines: [
            'Cents: a finer ruler for tuning',
            'Time: steady against the click and the drums',
            'Getting lost: how to rejoin without stopping',
          ],
        },
      },
      {
        say: 'Musicians measure small tuning differences in cents. A semitone, the step between neighboring piano keys, is 100 cents. An octave is 1200.',
        board: {
          title: 'Cents',
          lines: [
            '1 semitone = 100 cents',
            '1 octave = 12 semitones = 1200 cents',
            '10 cents sharp: a little above the pitch',
            'Clip-on tuners show cents, needle left or right',
          ],
        },
      },
      { say: 'How much is a cent? Tiny. Many listeners hear 10 to 20 cents on a long note alone, and the beats between two players make it easier to notice.' },
      { say: 'A tuner shows you the note and how far you are from it. Use it to check yourself before rehearsal. Once the group plays, trust your ears for blending.' },
      {
        check: {
          ask: 'A tuner says your note is "+25 cents." What does that mean?',
          replies: [
            'You are a quarter of a semitone sharp',
            'You are 25 semitones sharp',
            'You are a quarter of an octave flat',
            'Your note is exactly in tune',
          ],
          right: 0,
          why: 'A semitone is 100 cents, so +25 means a quarter of a semitone above the note. You are sharp and should lower the pitch a little.',
        },
      },
      { say: 'Instruments drift. Warm air raises a wind instrument\'s pitch, strings change with heat, and new guitar strings stretch. Retune during rehearsal.' },
      {
        solve: {
          title: 'Cents between two notes',
          prompt: 'On the piano, how many cents apart are A and the E above it, seven semitones higher? Each semitone is 100 cents.',
          answer: 700,
          unit: 'cents',
          hints: [
            'Count semitones from A up to E.',
            'Seven semitones, 100 cents each.',
          ],
          solution: 'Seven semitones × 100 cents = 700 cents. It is a perfect fifth, and on a piano, which uses equal temperament, it is exactly 700 cents.',
          after: '700 cents. Now you can put a number on any step between two notes.',
        },
      },
      {
        say: 'Now time. Your pulse must stay steady even when you are excited. Everyone rushes at the loud, fun part. Listen to the drummer, not to yourself.',
        board: {
          title: 'Steady time',
          lines: [
            'Rushing: speeding up where it is exciting or easy',
            'Dragging: slowing down where it is hard or sad',
            'Lock to the hi-hat or the click, not to your own part',
            'Subdivide: feel the small beats between big ones',
          ],
        },
      },
      {
        lab: {
          title: 'Rush and drag in the drum corner',
          at: 2,
          intro: 'Come over to the drum corner. A student will play with a click while the group builds up to a loud chorus. Listen for what happens to the time.',
          steps: [
            {
              do: 'Start the click at 100 beats per minute',
              see: 'The verse is steady. Every drum hit lands right on the click, and the quiet bars feel relaxed.',
            },
            {
              do: 'Play into the chorus',
              see: 'The group gets louder and the pulse creeps forward. By the end of the chorus, the click is behind them, a common sort of rushing.',
            },
            {
              do: 'Decide what the group should do',
              ask: 'The band is rushing in the chorus. What is the best fix?',
              replies: [
                'Everyone plays louder to cover it',
                'Everyone locks to the drummer and feels the small beats',
                'Stop the click so it is less obvious',
              ],
              right: 1,
              why: 'The rhythm section holds the time. If everyone listens to the drums and feels the small beats between the big ones, the chorus can be loud without hurrying.',
            },
            {
              do: 'Play the chorus again, locked to the hi-hat',
              see: 'Same loud chorus, same tempo. The click and the group stay together to the last note.',
            },
          ],
          record: 'In your own words: why do groups tend to rush at the loud part?',
          after: 'Excitement speeds the pulse up. A calm ear on the drums slows it back down.',
        },
      },
      { say: 'Ask what pitch the group tunes to. Most use A = 440, but some orchestras tune a little higher, around 442. A group follows one standard.' },
      { say: 'Count your rests out loud in your head, and write the number of bars in pencil. A rest is music too, and counting it gets you in on time.' },
      { say: 'Now reading your part in a rehearsal. Pencils are part of every musician\'s kit. Mark cues, breaths, repeats and the changes your conductor asks for.' },
      { say: 'Scores have rehearsal letters or measure numbers. When the conductor says "from letter C," find it fast. Number the measures if your part has none.' },
      {
        say: 'You will get lost sometimes. Everyone does. The skill is to rejoin without stopping the group.',
        board: {
          title: 'When you are lost',
          lines: [
            'Do not stop the whole group, and do not guess loudly',
            'Keep the beat in your head, counting bars',
            'Listen for a landmark: the bass line, a big chord, the drums',
            'Rejoin at the next landmark or the next rehearsal letter',
          ],
        },
      },
      { say: 'If you cannot find your place by the next letter, drop out for a few bars and listen. Then come back in. Silence is better than a wrong, loud note.' },
      {
        check: {
          ask: 'You lose your place in a rehearsal, and the group is playing. What is the best move?',
          replies: [
            'Stop and wave the group to stop',
            'Play louder until you find it',
            'Keep counting, listen for a landmark, and rejoin at the next letter',
            'Put your instrument down for good',
          ],
          right: 2,
          why: 'Keep the beat in your head, listen for a landmark such as the bass or a big chord, and come back in at the next clear spot. Stopping the group wastes everyone\'s time.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you keep good time when the music gets loud and exciting?',
          look: ['drummer', 'click', 'listen', 'rush', 'subdivide', 'beat'],
          model: 'Listen to the drummer or the click instead of my own part, feel the small beats between the big ones, and watch for the urge to rush where the music gets loud or easy.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A cent is one hundredth of a semitone, and a tuner shows how many cents you are off.',
      'Keep time by locking to the drummer or click and feeling the small beats, especially where excitement makes you rush.',
      'When lost, keep counting, listen for a landmark and rejoin at the next letter. Never stop the group.',
    ],
    words: [
      { term: 'cent', means: 'one hundredth of a semitone, a unit for tiny tuning differences' },
      { term: 'rushing', means: 'speeding up without meaning to' },
      { term: 'dragging', means: 'slowing down without meaning to' },
      { term: 'subdivide', means: 'feel the smaller beats between the main beats' },
      { term: 'rehearsal letter', means: 'a letter printed on the score so a group can start from a spot' },
    ],
    homework: {
      deed: 'Check your tuning and time against a tuner and a click',
      how: '1. Get a free tuner app and a free metronome app.\n2. Play your open strings, a scale or sustained notes for the tuner. Write down how many cents off each one is.\n3. Play a short passage with the metronome at a tempo that is easy, and record it.\n4. Listen back. Do you rush anywhere? Write the bar where you speed up.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mus301-7',
    title: 'Record clean: placement, noise and storage',
    minutes: 13,
    goals: [
      'Place a microphone for an acoustic instrument and judge the result',
      'Work out how distance changes level and why noise matters',
      'Estimate the disk space for a multitrack session',
    ],
    steps: [
      {
        say: 'You know the chain and clipping from lesson three. Now for clean recordings: where the mic goes, how to keep noise down, and how to track files.',
        board: {
          title: 'MUS 301 · Lesson 7: Record clean',
          lines: [
            'Placement: where the mic goes, and how far',
            'Noise: keep the quiet parts quiet',
            'Storage: know what a session costs on disk',
          ],
        },
      },
      {
        say: 'Distance is your first tool. Sound spreads as it travels, so doubling your distance from the source drops the level about 6 decibels in open space.',
        board: {
          title: 'Distance and level',
          lines: [
            'Double the distance: about 6 dB quieter',
            'Close mic: loud, dry, a lot of bass',
            'Far mic: more of the room, less of the instrument',
            'Find the spot where it sounds good to your ears first',
          ],
        },
      },
      { say: 'Use your own ears to place a mic. Put one ear where you think the mic should go and listen to the instrument. The mic will hear much the same.' },
      { say: 'An acoustic guitar is a good example. The big sound hole booms. Pointing a close mic right at it gives a heavy, muddy sound.' },
      { say: 'A common starting point is to aim the mic at the 12th fret, about 6 to 12 inches away. It hears the wood, the strings and some of the hole together.' },
      {
        lab: {
          title: 'Place a mic on an acoustic guitar',
          at: 0,
          intro: 'Come to the demonstration table. A guitarist is strumming a steady chord, and a condenser mic is on a stand. We will try three positions.',
          steps: [
            {
              do: 'Aim the mic at the sound hole, three inches away',
              see: 'The recording is boomy and thick. The low strings dominate and every strum sounds like a thud. It is loud, but there is no sparkle.',
            },
            {
              do: 'Move it to the 12th fret, eight inches away',
              see: 'Much better. You hear the strings and the wood, and the low end settles. The chord sounds like the guitar in the room.',
            },
            {
              do: 'Choose the right fix',
              ask: 'The guitar still sounds a little boomy at the 12th fret. What do you try next?',
              replies: [
                'Move the mic a bit away from the sound hole, toward the neck',
                'Turn the gain up',
                'Push the mic closer to the hole',
              ],
              right: 0,
              why: 'Pointing away from the hole thins the boom. Gain only makes it louder, and moving closer to the hole makes the booming worse.',
            },
            {
              do: 'Move the mic back to two feet',
              see: 'The sound opens up and you hear the room around the guitar. It is natural, but quieter, so the gain goes up, and the background noise comes up with it.',
            },
          ],
          record: 'In your own words: how did the sound change as the mic moved from the hole to the 12th fret to two feet away?',
          after: 'Move, listen, move again. Placement matters more than any plug-in you add later.',
        },
      },
      { say: 'That last step shows the tradeoff. Farther away, you need more gain, and the noise in the room comes up as much as the music does.' },
      {
        say: 'Noise is measured against your signal. The gap between your recorded signal and the background hiss and hum is the signal-to-noise ratio.',
        board: {
          title: 'Keeping noise down',
          lines: [
            'Turn off fans, refrigerators, air conditioners and phones',
            'Record with the source close, with sensible gain',
            'Check the silent gap: hum or hiss before you play?',
            'More distance means more gain and more noise',
          ],
        },
      },
      {
        check: {
          ask: 'You double the distance between the mic and your voice. About what happens to the level at the mic, in an open space?',
          replies: ['It drops about 6 dB', 'It rises 6 dB', 'It does not change', 'It drops to zero'],
          right: 0,
          why: 'Each doubling of distance drops the level about 6 dB. That is why a closer mic usually gives a stronger, cleaner signal relative to the room noise.',
        },
      },
      {
        solve: {
          title: 'Move the mic back',
          prompt: 'Your mic is 6 inches from your voice. You move it to 24 inches. By about how many decibels does the level at the mic drop? Use the rule: each doubling is about 6 dB.',
          answer: 12,
          unit: 'dB',
          hints: [
            'How many times do you double 6 inches to reach 24?',
            '6 to 12 is one doubling, 12 to 24 is another. Two doublings.',
          ],
          solution: '6 → 12 inches is one doubling, 12 → 24 is another. Two doublings × about 6 dB = about 12 dB quieter, so you would need about 12 dB more gain, and the room noise comes up with it.',
          after: 'Twelve decibels. Closer mics give you more of the instrument and less of the room.',
        },
      },
      { say: 'Record ten seconds of silence at the start of a session. That room tone shows any hum or hiss, and noise-reduction tools can learn from it.' },
      { say: 'Two mics can fight: sound reaches them at different times and parts cancel, leaving a thin, hollow sound. Check two-mic tracks together.' },
      { say: 'For two players, keep their mics at least three times as far apart as each is from its own player. That is the 3 to 1 rule.' },
      { say: 'Label every take as you go. Say the song name and take number into the mic, or type it into your program. "Take 3, chorus" saves hours later.' },
      {
        say: 'Finally, storage. Audio files add up. A little arithmetic tells you how much room a session needs before you start.',
        board: {
          title: 'Session size',
          lines: [
            'One track: rate × bytes per sample × seconds',
            '48,000 × 3 bytes × 180 s = 25,920,000 bytes',
            'That is about 25.9 MB per mono track for 3 minutes',
            'Multiply by the number of tracks',
          ],
        },
      },
      {
        solve: {
          title: 'Four tracks on the disk',
          prompt: 'You record four mono tracks for 3 minutes each, at 48,000 samples per second and 24 bits (3 bytes) per sample. About how many megabytes is the session? (1 MB = 1,000,000 bytes.)',
          answer: 103.68,
          tolerance: 1,
          unit: 'MB',
          hints: [
            'One 3-minute track is 180 seconds at 48,000 × 3 bytes a second.',
            '144,000 bytes a second × 180 = 25,920,000 bytes a track. Now multiply by four.',
          ],
          solution: '48,000 × 3 = 144,000 bytes a second. × 180 s = 25,920,000 bytes, about 25.9 MB a track. × 4 tracks = 103.68 MB.',
          after: 'About 104 MB. Even a big session fits on a phone, but back it up anyway.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe where you would put the mic for your instrument or voice, and one noise you will turn off first.',
          example: 'I would put the mic about eight inches from my voice, slightly off to one side, and I will turn off the fan and silence my phone first.',
        },
      },
      {
        check: {
          ask: 'A close mic aimed right at a guitar\'s sound hole sounds boomy and thick. What helps most?',
          replies: [
            'Aim it at the 12th fret or off to the side',
            'Turn the gain all the way up',
            'Move it closer to the hole',
            'Record at a lower sample rate',
          ],
          right: 0,
          why: 'The hole resonates and exaggerates the low notes. Aiming at the 12th fret or slightly off the hole gets a more balanced sound.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Doubling the distance from the source drops the level about 6 dB, so closer mics give a stronger signal against room noise.',
      'Start placement by listening: aim at the 12th fret, not the sound hole, and for two players keep their mics 3 to 1.',
      'Label takes and do the arithmetic: rate × bytes per sample × seconds × tracks tells you the session size.',
    ],
    words: [
      { term: 'signal-to-noise ratio', means: 'how much louder your music is than the background hiss and hum' },
      { term: 'placement', means: 'where a microphone is put in relation to the source' },
      { term: '3 to 1 rule', means: 'with two mics on two players, keep the mics three times as far apart as each is from its own player' },
      { term: 'take', means: 'one recorded attempt at a part' },
      { term: 'session', means: 'a recording project with its tracks and files' },
    ],
    homework: {
      deed: 'Compare three mic positions and write down which is best',
      how: '1. Use a phone or a microphone and a quiet room.\n2. Record 20 seconds of your voice or instrument at 3 distances: about 4 inches, 12 inches and 36 inches.\n3. Say the distance at the start of each take.\n4. Listen with headphones. Write which one sounds best, which is noisiest and why.\nSave the three files.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mus301-8',
    title: 'Mixing practice: clear up a muddy mix',
    minutes: 13,
    goals: [
      'Find a problem frequency range and fix it with a cut',
      'Compute what a compressor does to a loud peak',
      'Check a mix fairly against a reference track',
    ],
    steps: [
      {
        say: 'You know the mixing tools. Now we practice on a mix that does not work yet. The first skill is knowing where in the pitch range the trouble is.',
        board: {
          title: 'MUS 301 · Lesson 8: Mixing practice',
          lines: [
            'Hear the problem in a range of pitch',
            'Fix it with level and EQ, then compression',
            'Check against a reference track',
          ],
        },
      },
      {
        say: 'Learn a rough map of the pitch range. Each region has a character, and naming it makes problems easier to find.',
        board: {
          title: 'A map of the spectrum',
          lines: [
            'Below 80 Hz: rumble and bass weight',
            '200 to 500 Hz: warmth, and mud when crowded',
            '1 to 3 kHz: clarity, and harshness when too much',
            '5 to 8 kHz: bite, and sharp "s" sounds when too much',
            'Above 10 kHz: air and sparkle',
          ],
        },
      },
      { say: 'These numbers are guidelines, not laws. Every voice and instrument is different. Use the map to know where to look, then trust your ears.' },
      { say: 'The most common fix is the high-pass filter: it cuts everything below a chosen pitch. On a voice or guitar, a cut below 80 Hz removes unheard rumble.' },
      {
        say: 'Fix problems in a sensible order. Level first, then cuts, then compression, then boosts and effects. Each step makes the next one easier.',
        board: {
          title: 'A mixing order',
          lines: [
            '1. Balance the faders, with the vocal on top',
            '2. High-pass what does not need low end',
            '3. Cut the clashing ranges',
            '4. Compress what swings too much',
            '5. Add space last',
          ],
        },
      },
      {
        check: {
          ask: 'A mix sounds muddy and crowded, with guitar, keys and vocal all fighting. Where is the first place to look?',
          replies: [
            'Around 200 to 500 Hz, where tracks pile up',
            'Above 10 kHz, the air',
            'Below 20 Hz',
            'The panning of the drums',
          ],
          right: 0,
          why: 'The low-middle range is where several instruments overlap, so it is the most common source of mud. A small cut on one or two tracks usually clears it.',
        },
      },
      {
        lab: {
          title: 'Clear a muddy mix at the table',
          at: 0,
          intro: 'Come to the demonstration table. The little mixer has a voice, a guitar and keys, and all three are crowded together. Let us clean it up.',
          steps: [
            {
              do: 'Play the mix as it stands',
              see: 'Everything sounds thick and cloudy. The words of the vocal are hard to follow, and the keys and guitar seem to be the same instrument.',
            },
            {
              do: 'High-pass the guitar and the voice at 80 Hz',
              see: 'The low rumble goes away. You do not miss anything, but the whole mix feels lighter and the speaker has more room for the bass.',
            },
            {
              do: 'Cut the keys by 3 dB around 300 Hz',
              see: 'The cloud lifts. The guitar can be heard on its own, and the vocal sits more clearly on top. The keys are a bit thinner, but they fit.',
            },
            {
              do: 'Choose the next step',
              ask: 'You still want the vocal to stand out. What is the best next move?',
              replies: [
                'Cut a little of the vocal\'s competing range in the guitar',
                'Turn everything else down to zero',
                'Add heavy reverb to the vocal',
              ],
              right: 0,
              why: 'Cutting a competing track in the vocal\'s range makes room without a volume war. Silencing everything else ruins the mix, and heavy reverb pushes the voice back.',
            },
          ],
          record: 'In your own words: why is cutting often better than boosting when a mix is crowded?',
          after: 'Cuts make room. Boosts add more to a mix that already has too much in it.',
        },
      },
      { say: 'Harsh "s" sounds on a vocal sit around 5 to 8 kHz. A small cut there, or a tool called a de-esser, tames them. Too much cut makes the singer lisp.' },
      { say: 'Now compression with numbers. A compressor has a threshold, the level where it starts working, and a ratio, how strongly it squeezes what goes above.' },
      {
        say: 'A 4 to 1 ratio means that for every 4 dB the signal goes over the threshold, only 1 dB comes out. Here is a worked case.',
        board: {
          title: 'Compression by the numbers',
          lines: [
            'Threshold −20 dB, ratio 4:1, a peak at −8 dB',
            'The peak is 12 dB over the threshold',
            'Out: 12 ÷ 4 = 3 dB over, so the peak comes out at −17 dB',
            'Gain reduction: −8 to −17 is 9 dB',
          ],
        },
      },
      {
        solve: {
          title: 'Squeeze a loud peak',
          prompt: 'A compressor has a threshold of −18 dB and a ratio of 4:1. A peak arrives at −6 dB. At what level does the peak come out, in dB?',
          answer: -15,
          unit: 'dB',
          accept: ['−15', '-15 dB', '−15 dB', 'minus 15'],
          hints: [
            'How many dB over the threshold is the peak? −6 minus −18.',
            'It is 12 dB over. At 4:1, only a quarter of that, 3 dB, stays over the threshold. Add 3 to −18.',
          ],
          solution: 'The peak is −6 − (−18) = 12 dB over the threshold. At 4:1, 12 ÷ 4 = 3 dB over. The output is −18 + 3 = −15 dB, so the compressor turned the peak down by 9 dB.',
          after: 'Minus fifteen. Now you know what the knobs actually do.',
        },
      },
      { say: 'Set the threshold so the compressor works on the loud parts only. If its gain reduction meter is always moving a lot, you are squeezing too hard.' },
      { say: 'Give your ears breaks. After an hour of mixing, hearing gets tired and everything starts to sound the same. Come back the next day and listen fresh.' },
      { say: 'Always compare fairly. When you turn an effect on, the sound often gets louder, and louder always sounds better. Match the levels before you decide.' },
      { say: 'A reference track helps. Load a song you love in the same style, match its volume to your mix, and flip between the two. Where is yours different?' },
      {
        check: {
          ask: 'You turn on EQ, and the mix sounds richer. You then notice it is also a little louder. What should you do before deciding it is better?',
          replies: [
            'Nothing, louder is always better',
            'Match the level with and without the EQ, and listen again',
            'Boost it another 6 dB',
            'Turn off your speakers',
          ],
          right: 1,
          why: 'Louder sounds better to the ear, so compare at equal loudness. Then you hear what the EQ really did, not just that it was louder.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when a mix sounds muddy, what do you do, step by step?',
          look: ['level', 'cut', 'high-pass', 'EQ', 'compress', 'reference'],
          model: 'Balance the levels first, high-pass tracks that do not need low end, cut the crowded range around 200 to 500 Hz on one or two tracks, compress what swings too much, and compare to a reference at the same loudness.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Know the map: rumble under 80 Hz, mud around 200 to 500 Hz, clarity near 1 to 3 kHz, bite near 5 to 8 kHz, air above 10 kHz.',
      'Mix in order: levels, high-pass, cuts, compression, then space. A compressor turns down what goes over its threshold by its ratio.',
      'Compare at equal loudness and against a reference track, so louder is not mistaken for better.',
    ],
    words: [
      { term: 'high-pass filter', means: 'a filter that cuts everything below a chosen pitch' },
      { term: 'mud', means: 'a cloudy, crowded sound, usually from the low-middle pitch range' },
      { term: 'threshold', means: 'the level at which a compressor starts to turn the sound down' },
      { term: 'ratio', means: 'how strongly a compressor squeezes the signal above its threshold' },
      { term: 'reference track', means: 'a finished song you compare your mix against' },
    ],
    homework: {
      deed: 'Fix one muddy recording with a high-pass and one cut',
      how: '1. Open any free audio editor (Audacity is free at audacityteam.org) and load a recording of your voice or instrument.\n2. Apply a high-pass filter at about 80 Hz and listen. Keep it if nothing good was lost.\n3. Try a cut of 2 to 3 dB around 300 Hz and compare with the original at equal volume.\n4. Export both versions and write two sentences on what changed.',
      link: 'https://www.audacityteam.org/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mus301-9',
    title: 'The gig: set list, stage plot and soundcheck',
    minutes: 14,
    goals: [
      'Build the documents a venue needs: a set list, an input list and a stage plot',
      'Run a soundcheck and stop feedback before it starts',
      'Plan a set that fits the time you were booked for',
    ],
    steps: [
      {
        say: 'Unit three is the job. This is how working musicians do it today. Our case: a Friday-night booking at a café, a three-piece band, a 45-minute set.',
        board: {
          title: 'MUS 301 · Lesson 9: The gig',
          lines: [
            'The case: a café, three players, 45 minutes',
            'Documents: set list, input list, stage plot',
            'Soundcheck: for the sound person, not for practice',
            'The result: a short email that makes you easy to hire',
          ],
        },
      },
      { say: 'A week ahead, email the venue. Confirm the date, load-in time, what they provide (sound system, outlets) and when you are paid.' },
      {
        say: 'Three pieces of paper make a band look professional. Keep them short and send them ahead as a single PDF.',
        board: {
          title: 'The gig documents',
          lines: [
            'Set list: songs in order, with keys and tempos',
            'Input list: every mic or cable the sound person must plug in',
            'Stage plot: a drawing of who stands where',
            'Contact: one phone number for the band leader',
          ],
        },
      },
      {
        say: 'The set list is a plan, not a wish list. Open with something that settles you in, and put your best song near the end.',
        board: {
          title: 'Building a set list',
          lines: [
            'Open with a song you can play cold',
            'Best song near the end, not last-minute',
            'Vary tempo and mood, slow, then fast',
            'Keep two spare songs in your pocket',
          ],
        },
      },
      { say: 'Print it large, with a marker, and tape it to the floor or stand. Under stage lights, small print disappears.' },
      { say: 'The input list tells the sound person what they mix. One line per sound: lead vocal, acoustic guitar with pickup, bass, each drum mic.' },
      { say: 'Acoustic guitars and basses with pickups often need a DI, a direct-input box that plugs the instrument into the mixer. Say if you bring your own.' },
      { say: 'A stage plot is a simple top-down drawing: boxes for people, lines for cables, a note where monitors go. It saves ten minutes at load-in.' },
      {
        say: 'Arrive early. Load in, set up quietly and be ready to soundcheck at the time you were given. Soundcheck has a usual order.',
        board: {
          title: 'Soundcheck order',
          lines: [
            'Line check: one sound at a time, drums and bass first',
            'Then guitar, keys and vocals',
            'Play a short loud section of one song together',
            'Ask for the monitors you need, then stop',
          ],
        },
      },
      { say: 'Soundcheck is for the sound person. It is not rehearsal. Play a few bars of each sound, a section of one song, then stop and thank them.' },
      { say: 'The thing to prevent is feedback, the howl when a mic hears its own speaker and the sound loops. It starts as a ring and grows fast.' },
      {
        lab: {
          title: 'Ring out a stage monitor',
          at: 0,
          intro: 'Come to the demonstration table. A microphone, a small speaker and the mixer are set up like a stage. Watch how a sound person stops feedback.',
          steps: [
            {
              do: 'Raise the vocal mic in the monitor until it rings',
              see: 'At first the voice just gets louder. Then a thin whistle starts at one pitch and grows louder on its own. That is the start of feedback.',
            },
            {
              do: 'Pull the fader down, then turn the mic away from the speaker',
              see: 'The whistle stops at once. A cardioid mic rejects sound from behind it, so the monitor should sit in the direction the mic hears worst.',
            },
            {
              do: 'Decide the right fix',
              ask: 'The mic rings when the monitor is loud. What is the best long-term fix?',
              replies: [
                'Angle the monitor behind the mic\'s dead zone and turn it down a little',
                'Face the monitor at the mic from the front',
                'Ask the singer to sing louder',
              ],
              right: 0,
              why: 'Put the speaker where the mic hears least, and use only as much volume as you need. A speaker aimed at the mic from the front invites feedback.',
            },
            {
              do: 'Cut the one ringing pitch by 3 dB with an EQ',
              see: 'The ring is gone and the voice sounds the same. A small cut at the exact pitch that rings buys you more volume before feedback.',
            },
          ],
          record: 'In your own words: how does feedback start and how do you stop it?',
          after: 'Lower the level, aim the monitor away from the mic, and cut the pitch that rings.',
        },
      },
      { say: 'Protect your ears: loud stages damage hearing for good. NIOSH advises under 85 decibels averaged over 8 hours; each 3 dB more halves the time.' },
      { say: 'Musician\'s earplugs reduce the level evenly, so music still sounds natural. They are not expensive. Wear them at rehearsal too.' },
      { say: 'Even a small gig needs a written agreement: date, load-in, set length, pay and when, and cancellations. A confirmed email works.' },
      {
        check: {
          ask: 'Which one belongs on a stage plot?',
          replies: [
            'The band\'s lyrics',
            'Where each player stands and where the monitors go',
            'The tax forms for the venue',
            'A list of every song you know',
          ],
          right: 1,
          why: 'A stage plot is a simple drawing of who stands where, with cables and monitors, so the sound person can set up quickly.',
        },
      },
      {
        solve: {
          title: 'Fit the set to the clock',
          prompt: 'You are booked for a 45-minute set. Your songs average 3 minutes 30 seconds, and you allow 20 seconds of talking or tuning between songs. How many whole songs fit?',
          answer: 11,
          unit: 'songs',
          hints: [
            'Convert the set to seconds: 45 × 60. Each song plus its gap takes 3:30 + 0:20.',
            '2,700 seconds in the set. Each song plus gap is 230 seconds. Divide and round down.',
          ],
          solution: '45 minutes = 2,700 seconds. Each song and gap = 210 + 20 = 230 seconds. 2,700 ÷ 230 is about 11.7, so 11 whole songs fit, with a little time left over for a short intro.',
          after: 'Eleven. Plan ten, and keep one spare.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the order of a set for your own band or solo act, and say why the first and last songs are where they are.',
          example: 'I open with a mid-tempo song I know cold, put the slow song fourth, and end with the fast one because the crowd is warmed up by then.',
        },
      },
      {
        check: {
          ask: 'A vocal mic starts to ring while the band plays. What do you do first?',
          replies: [
            'Turn the mic up',
            'Pull its level down, and move the mic or monitor so they do not face each other',
            'Stop all sound check forever',
            'Plug in another speaker',
          ],
          right: 1,
          why: 'Lower the level first so the howl stops, then change the geometry: the mic and its speaker should not face each other.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Send the venue a set list, an input list and a stage plot, and confirm time, equipment, load-in and pay in writing.',
      'Soundcheck is for the sound person: line check, one loud section, then stop. Stop feedback with level, placement and a small cut.',
      'Plan the set to the clock, and protect your hearing with musician\'s earplugs.',
    ],
    words: [
      { term: 'set list', means: 'the songs you will play, in order' },
      { term: 'input list', means: 'a list of every sound that needs a mic or a cable' },
      { term: 'stage plot', means: 'a drawing of where players, gear and monitors go on stage' },
      { term: 'DI box', means: 'a small box that connects an instrument straight to a mixer' },
      { term: 'feedback', means: 'a loud howl caused by a mic hearing its own speaker' },
      { term: 'monitor', means: 'a speaker aimed at the performers so they can hear themselves' },
    ],
    homework: {
      deed: 'Make a set list, an input list and a stage plot for a gig',
      how: '1. Imagine a real or pretend 30-minute gig for you or a band.\n2. Write a set list with song, key and tempo. Check the total time against 30 minutes.\n3. Write an input list with one line for every mic or cable.\n4. Sketch a stage plot on paper and photograph it.\n5. Put all three on one page or PDF.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mus301-10',
    title: 'Teaching a first private lesson',
    minutes: 13,
    goals: [
      'Plan a 30-minute first lesson with a clear structure',
      'Write a short studio policy and an email to a parent',
      'Handle music copying and student safety the way professionals do',
    ],
    steps: [
      {
        say: 'Many working musicians teach. It is steady work and it makes you a better player. Our case: the parent of a ten-year-old wants lessons for a beginner.',
        board: {
          title: 'MUS 301 · Lesson 10: Teaching a lesson',
          lines: [
            'The case: a ten-year-old, a beginner, 30 minutes',
            'A plan with a rhythm: warm up, review, new, play',
            'A studio policy a parent can read in a minute',
            'The result: a clear email to the parent',
          ],
        },
      },
      { say: 'First, the student. Ask what they like to hear and want to play, and whether they have an instrument. A child who loves a song will practice it.' },
      {
        say: 'A lesson needs a shape, so you never wonder what comes next. Here is a simple plan that works for many ages.',
        board: {
          title: 'A 30-minute lesson',
          lines: [
            '5 min: warm up (a scale or a sound game)',
            '10 min: review last week and fix one thing',
            '10 min: one new idea, played right away',
            '5 min: play a song together, then set the week\'s goal',
          ],
        },
      },
      { say: 'Teach one new idea per lesson. A beginner who learns one thing well leaves happy. A beginner who learns five things leaves lost.' },
      { say: 'Let the student play within the first two minutes. Talking for ten minutes before a first sound is the quickest way to lose a child.' },
      {
        lab: {
          title: 'Watch a first lesson at the piano',
          at: 1,
          intro: 'Come to the piano. I will play a ten-year-old beginner, and Ravi will teach me. Watch how he keeps the lesson moving.',
          steps: [
            {
              do: 'Watch the warm-up',
              see: 'Ravi has the student clap a steady beat, then play it on one key. In two minutes the student has made sound and kept time.',
            },
            {
              do: 'Watch the new idea',
              see: 'Ravi teaches three notes, one at a time, naming each as it is played. He demonstrates once, then the student plays it back.',
            },
            {
              do: 'Choose the teacher\'s next move',
              ask: 'The student plays the three notes but slumps and says "I\'m bored." What is the best response?',
              replies: [
                'Add a short song that uses those three notes',
                'Say the lesson is almost over',
                'Teach three new notes at once',
              ],
              right: 0,
              why: 'A tiny song gives the notes a purpose. New facts piled on a bored student mostly make things worse, and ending early teaches nothing.',
            },
            {
              do: 'Watch the goal for the week',
              see: 'Ravi writes one line on a card: "Play the three-note song twice a day, five days." The student takes it home. It is small and clear.',
            },
          ],
          record: 'In your own words: what made this lesson work for a ten-year-old?',
          after: 'Sound early, one idea, a purpose and a small goal for the week.',
        },
      },
      { say: 'Praise specifically. "Your hand was relaxed on that one" teaches; "good job" does not. Correct one thing at a time and end on a success.' },
      {
        say: 'Now the business side. A short studio policy keeps things friendly. Parents like to know the rules before the first lesson.',
        board: {
          title: 'A studio policy: one page',
          lines: [
            'Lesson time, length and place',
            'Payment: how much, how, and when',
            'Cancellations: how much notice, and make-ups',
            'Practice: how much a week, and what to bring',
          ],
        },
      },
      { say: 'Write it plainly and send it before the first lesson. A policy is not a threat. It is a kindness, because nobody has to guess.' },
      { say: 'Keep a short progress note after each lesson: what you covered, what went well, and next goal. You teach better, and parents see progress.' },
      { say: 'When a student has not practiced, ask before you scold. Often the music is too hard, the goal too big, or the week too busy. Shrink the goal.' },
      {
        check: {
          ask: 'A student comes back having not practiced at all this week. What is the best first response?',
          replies: [
            'Tell them they will never improve',
            'Give them twice as much to practice',
            'Cancel the lessons',
            'Ask what got in the way, then shrink the goal',
          ],
          right: 3,
          why: 'Scolding teaches a student to hide. Find the obstacle, such as a hard piece or a busy week, and set a smaller goal that they can win.',
        },
      },
      {
        say: 'Two things professionals handle carefully. First, copying: photocopying copyrighted sheet music is usually illegal, so buy copies.',
        board: {
          title: 'Copying and safety',
          lines: [
            'Buy method books and songs. Do not photocopy them',
            'Old compositions are often public domain (check the edition)',
            'Teach a child in view of a parent or in an open space',
            'Check your state\'s rules for working with children',
          ],
        },
      },
      { say: 'Second, safety with children. Many teachers leave the door open, teach in a shared room or have a parent nearby. Schools often run background checks.' },
      {
        check: {
          ask: 'Which structure gives a 30-minute beginner lesson the best shape?',
          replies: [
            'Thirty minutes of talking about theory',
            'A warm-up, review, one new idea, then a song and a weekly goal',
            'Five new ideas, quickly',
            'Free play with no plan',
          ],
          right: 1,
          why: 'A rhythm of warm-up, review, one new idea and play keeps a young student engaged, and a small goal gives them something to do at home.',
        },
      },
      {
        solve: {
          title: 'A school year of practice',
          prompt: 'A student practices 15 minutes a day, 5 days a week, for 36 weeks. How many hours of practice is that in total?',
          answer: 45,
          unit: 'hours',
          hints: [
            'Minutes a week first: 15 × 5.',
            '75 minutes a week × 36 weeks is 2,700 minutes. Divide by 60.',
          ],
          solution: '15 × 5 = 75 minutes a week. 75 × 36 = 2,700 minutes. 2,700 ÷ 60 = 45 hours. A small daily habit adds up to a lot.',
          after: 'Forty-five hours. Show a parent that number and the habit looks worthwhile.',
        },
      },
      {
        code: {
          title: 'Write to the parent',
          kind: 'write',
          prompt: 'Write a short email to a parent whose child will start lessons. Four to seven sentences: say when the first lesson is, what it will cover, the practice goal, and the cancellation rule. Be warm and plain.',
          starter: 'Hi, lessons start soon. Please let me know.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says when the first lesson is', uses: '\\b(first lesson|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|at \\d)', flags: 'i' },
            { name: 'Mentions practice', uses: '\\bpractice', flags: 'i' },
            { name: 'Mentions cancelling', uses: '\\bcancel', flags: 'i' },
          ],
          hints: [
            'Open by saying you are glad to teach the child, and name the first lesson day and time.',
            'Add one line about the practice goal, such as 15 minutes a day, and one about cancelling with 24 hours\' notice.',
          ],
          solution: 'Hello Ms. Rivera, I am glad to be teaching Sam. Our first lesson is Tuesday at 4:00 in my studio, and it will last 30 minutes. We will start with a clapping game, learn three notes and play a short song. Sam should practice 15 minutes a day, five days a week. If you need to cancel, please tell me 24 hours ahead so we can find a make-up time. Thank you, and see you Tuesday.',
          review: 'Look for a warm opening, a clear day and time, what the first lesson covers, a practice goal and a plain cancellation rule. Praise warmth and clarity; point out any vague line.',
          after: 'Clear, warm and short. A parent can reply to that in one line.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the one new idea you would teach a total beginner in your instrument and how you would make it a song.',
          example: 'On guitar I would teach two chords, E minor and C, and have them play one strum each in a slow song.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plan a 30-minute lesson as warm-up, review, one new idea, then a song and a small goal for the week.',
      'Give a parent a one-page studio policy and a clear email, and keep a short note after every lesson.',
      'Buy copyrighted music instead of copying it, and teach children in view of a parent or in an open space.',
    ],
    words: [
      { term: 'studio policy', means: 'a short page of the rules for lessons: times, payment, cancellations' },
      { term: 'lesson plan', means: 'a written structure for what happens in one lesson' },
      { term: 'progress note', means: 'a short record of what a lesson covered and what is next' },
      { term: 'public domain', means: 'creative work that no longer has a copyright owner and is free to use' },
      { term: 'make-up lesson', means: 'a replacement lesson for one that was cancelled' },
    ],
    homework: {
      deed: 'Write a lesson plan and a one-page studio policy',
      how: '1. Choose a skill you could teach a beginner on your instrument or voice.\n2. Write a 30-minute plan with the four parts: warm-up, review, new idea and a song.\n3. Write a one-page studio policy with time, payment, cancellations and practice.\n4. Ask a friend to read it and tell you one thing that is unclear. Fix it.\nKeep both pages.',
      link: 'https://imslp.org/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mus301-11',
    title: 'Recording a client\'s demo, start to delivery',
    minutes: 14,
    goals: [
      'Prepare a session with a track sheet and a clear agreement',
      'Run a session, keep files organized and back them up',
      'Deliver files in the right formats, with notes on ownership',
    ],
    steps: [
      {
        say: 'Home studios are everywhere now, and many musicians earn money by recording others. Our case: a singer-songwriter wants a two-song demo.',
        board: {
          title: 'MUS 301 · Lesson 11: A client\'s demo',
          lines: [
            'The case: two songs, voice and guitar, one day',
            'Before: a track sheet and an agreement',
            'During: levels, labeled takes, notes',
            'After: backup, mix, delivery and a short email',
          ],
        },
      },
      { say: 'Before the day, talk. Ask for the songs, key, tempo and instruments, and what the demo is for. A café demo differs from one for a label.' },
      {
        say: 'Then write down the plan on a track sheet. It is one page that keeps you and the client on the same page.',
        board: {
          title: 'A track sheet',
          lines: [
            'Song title, key, tempo and a click, or no click',
            'One line for each track: vocal, guitar, and what mic',
            'Takes planned and who plays what',
            'A notes column: what to fix, what to keep',
          ],
        },
      },
      { say: 'Put the agreement in writing too. A short email will do: price, hours, how many revisions are included, and the delivery date.' },
      {
        say: 'Ownership matters, so say it plainly. The songwriter owns the song. Who owns the recording is a separate question, and the agreement answers it.',
        board: {
          title: 'Two copyrights, in plain words',
          lines: [
            'The song: the words and music, owned by the writer',
            'The recording: the particular performance captured',
            'Say in writing who owns the recording',
            'Credit everyone who played or helped',
          ],
        },
      },
      { say: 'This is not legal advice. For a bigger project or a record deal, a music lawyer or a musicians union is worth it. For a demo, a clear email will do.' },
      { say: 'On the day, set up before the client arrives. Mics placed, levels checked, headphones working, water on the table. A calm start makes a calm singer.' },
      {
        lab: {
          title: 'Run a recording session at the table',
          at: 0,
          intro: 'Come to the demonstration table. We will walk through a session day, step by step, from setting levels to saving the files.',
          steps: [
            {
              do: 'Set levels on the loudest part of the song',
              see: 'The singer belts the chorus. The meter peaks around −9 dBFS. You leave the gain there, so even a bigger take would not clip.',
            },
            {
              do: 'Name the file before the first take',
              see: 'You type "Lantern_vox_take01" into the program. Song, part and take number, in that order. Every take after it gets the next number.',
            },
            {
              do: 'Judge the first take',
              ask: 'The first vocal take is good but the second verse is weak. What do you do?',
              replies: [
                'Record another full take, and keep notes on the best parts of each',
                'Delete everything and start tomorrow',
                'Fix it later with effects',
              ],
              right: 0,
              why: 'Keep every take until the mix. Another take gives you choices, and notes on the best lines let you assemble the strongest version, called a comp.',
            },
            {
              do: 'Back up the session at the end of the day',
              see: 'You copy the whole session folder to an external drive and a cloud folder. If one fails, two copies are left.',
            },
          ],
          record: 'In your own words: why name each take and keep notes while you record?',
          after: 'Clear names and notes mean the mix takes minutes to find, not hours.',
        },
      },
      { say: 'Back up in a simple pattern: three copies of important files, on two kinds of storage, one kept elsewhere, such as the cloud. People call it 3-2-1.' },
      { say: 'Mix it, then share a first draft as an MP3 for phones. Ask for notes in one batch, and say how many changes are included.' },
      { say: 'During the session, watch the singer. Nervous people perform badly when they cannot hear themselves, so build a headphone mix they like.' },
      {
        check: {
          ask: 'During a session, the singer says the headphones sound wrong and they cannot hear themselves. What do you do first?',
          replies: [
            'Tell them to sing louder',
            'Ignore it, since the final mix will fix it',
            'Adjust the headphone mix until they hear themselves comfortably',
            'Record without headphones from now on',
          ],
          right: 2,
          why: 'A singer who cannot hear well sings out of tune and out of time. The headphone mix is separate from the final mix, so change it until they are comfortable.',
        },
      },
      {
        say: 'Delivery has standard formats. Send the final mix as a WAV file for quality, and an MP3 for easy sharing. Many clients also want stems.',
        board: {
          title: 'What to deliver',
          lines: [
            'Final mix as WAV, 24-bit, same sample rate as the session',
            'An MP3 for phones, email and quick listening',
            'Stems if asked: the vocal, the guitar, each as its own file',
            'A short note: credits, ownership, and the project folder',
          ],
        },
      },
      {
        check: {
          ask: 'Why should a session\'s tracks be labeled with the song, part and take number?',
          replies: [
            'It looks professional, but nothing else changes',
            'So the best take of each part can be found fast and nothing is lost or mixed up',
            'Files without names do not play',
            'It makes the files smaller',
          ],
          right: 1,
          why: 'Good names turn a folder of takes into something you can navigate. You can find the best chorus in seconds, and you can hand the project to another engineer.',
        },
      },
      {
        solve: {
          title: 'Size the session',
          prompt: 'You record 8 mono tracks of 4 minutes each at 48,000 samples a second and 24 bits (3 bytes). How many megabytes is the session? (1 MB = 1,000,000 bytes.)',
          answer: 276.48,
          tolerance: 2,
          unit: 'MB',
          hints: [
            'One track: 48,000 × 3 bytes a second × 240 seconds.',
            '144,000 bytes a second × 240 = 34,560,000 bytes a track. Multiply by 8.',
          ],
          solution: '48,000 × 3 = 144,000 bytes a second. × 240 s = 34,560,000 bytes, or 34.56 MB a track. × 8 tracks = 276.48 MB. Three backup copies would be about 830 MB in all.',
          after: 'About 276 MB. Storage is cheap. Losing a client\'s take is not.',
        },
      },
      { say: 'Finish with a short email when you deliver. Say what is attached, what the client can do next and how to reach you. Thank them, and keep it brief.' },
      {
        explain: {
          ask: 'In your own words: what do you prepare, do and deliver for a client\'s demo? Name at least one thing for each.',
          look: ['track sheet', 'agreement', 'levels', 'label', 'backup', 'WAV', 'MP3'],
          model: 'Before: a track sheet and a written agreement on price, revisions and ownership. During: set levels, label every take and keep notes. After: back up in three copies, mix, and deliver a WAV, an MP3 and a short email.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Prepare with a track sheet and a written agreement that covers price, revisions, credits and who owns the recording.',
      'On the day, set levels on the loudest part, name every take and keep notes, then back up in a 3-2-1 pattern.',
      'Deliver a WAV and an MP3, stems if asked, and a short email with credits and next steps.',
    ],
    words: [
      { term: 'track sheet', means: 'a one-page plan listing each track, its mic and the takes planned' },
      { term: 'comp', means: 'a best-of version put together from parts of several takes' },
      { term: 'stem', means: 'a group of tracks saved as one file, such as all the vocals' },
      { term: '3-2-1 backup', means: 'three copies, on two kinds of storage, with one kept somewhere else' },
      { term: 'revision', means: 'a round of changes requested after a first mix' },
      { term: 'WAV', means: 'an uncompressed audio file format used for quality' },
    ],
    homework: {
      deed: 'Plan and record a mini demo for a friend or yourself',
      how: '1. Write a one-page track sheet for one song: title, key, tempo, each track and its mic.\n2. Write a short agreement email to yourself or a friend: the song, how many revisions, who owns the recording, and the delivery date.\n3. Record the song, naming each take with the song, part and take number.\n4. Copy the folder to two places. Save the sheet, the email and a screenshot of the files.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mus301-12',
    title: 'Releasing a song: rights, metadata and royalties',
    minutes: 13,
    goals: [
      'List what a distributor needs to release a song',
      'Explain the two copyrights and what a performing rights organization does',
      'Write a short artist bio for a release',
    ],
    steps: [
      {
        say: 'You have a song recorded and mixed. This lesson is how musicians get it to listeners and what paperwork protects them. Our case: releasing a single.',
        board: {
          title: 'MUS 301 · Lesson 12: Releasing a song',
          lines: [
            'The case: one finished song, ready for streaming',
            'Metadata, artwork and a distributor',
            'Rights: the song, the recording and who gets paid',
            'The result: a short bio and a release sheet',
          ],
        },
      },
      { say: 'Most independent artists use a distributor, a company that delivers songs to streaming services. Compare their fees and terms first.' },
      {
        say: 'A distributor asks for details called metadata. Get them right once, because mistakes follow the song everywhere.',
        board: {
          title: 'Metadata a release needs',
          lines: [
            'Title, artist name, release date and genre',
            'Songwriters and their shares, and the performers',
            'Cover art, square, often 3000 by 3000 pixels',
            'The final master, usually a 24-bit or 16-bit WAV file',
            'Codes: ISRC for the recording, UPC for the release',
          ],
        },
      },
      { say: 'The ISRC is a code for one recording, the UPC a barcode for the release. Distributors usually make both for you. Keep them in your notes.' },
      { say: 'Check the loudness. Services adjust volume, and many aim near minus 14 LUFS. They differ, so check your distributor for its target.' },
      {
        say: 'Now rights. A song has two copyrights, and people mix them up. Knowing which is which helps you get paid correctly.',
        board: {
          title: 'The two copyrights',
          lines: [
            'The composition: the melody and lyrics, owned by the writers',
            'The sound recording: the performance captured on tape',
            'A song you wrote and recorded yourself: you own both',
            'A co-writer or a label may own a share',
          ],
        },
      },
      { say: 'If you wrote it with someone, agree on shares in writing before release and have everyone sign. A one-page split sheet avoids fights later.' },
      {
        say: 'Songwriters are paid when songs are performed in public. In the U.S., performing rights organizations collect those fees: ASCAP, BMI, SESAC and GMR.',
        board: {
          title: 'Getting paid as a writer',
          lines: [
            'Join one performing rights organization as a writer',
            'Register each song you write with it',
            'It collects fees from radio, venues and streaming',
            'Unregistered songs can be hard to claim later',
          ],
        },
      },
      { say: 'Join one of them as a writer and register your songs on time. Money for songs you never registered can be hard to claim later.' },
      {
        check: {
          ask: 'You wrote a song alone and recorded it yourself. Who owns the two copyrights?',
          replies: [
            'The streaming service owns both',
            'You own the composition and the recording',
            'The venue where you play owns both',
            'Nobody owns them until you pay a fee',
          ],
          right: 1,
          why: 'Creative work is protected the moment it is made. You own both, unless you have signed something that gives a share away. Registering helps you prove it.',
        },
      },
      { say: 'Covers have rules. To release a recording of someone else\'s song in the U.S., you need a mechanical license. Many distributors can arrange one.' },
      { say: 'Playing a cover live at a venue is usually covered by the venue\'s own licenses. Releasing a recording is different, so do not skip the license.' },
      { say: 'Old compositions, such as much classical music, are public domain. A particular recording of one is still protected. Record your own and you are free.' },
      {
        solve: {
          title: 'Split a royalty payment',
          prompt: 'Three writers agree in writing on shares of 50%, 30% and 20%. A payment of $240 arrives for the composition. How many dollars does the 20% writer get?',
          answer: 48,
          unit: 'dollars',
          accept: ['$48', '48 dollars', '48.00'],
          hints: [
            '20% is 0.20.',
            '0.20 × 240.',
          ],
          solution: '20% of $240 = 0.20 × 240 = $48. The 50% writer gets $120, the 30% writer gets $72, and 120 + 72 + 48 = 240, so the shares add up.',
          after: 'Forty-eight dollars. A written split makes this a quick sum instead of an argument.',
        },
      },
      { say: 'You can also register with the U.S. Copyright Office, for a fee and a form. It is optional, but it matters if you ever must enforce your rights.' },
      {
        check: {
          ask: 'You want to release your own recording of someone else\'s song in the U.S. What do you need?',
          replies: [
            'A stage plot',
            'Nothing, since covers are always free to release',
            'A DI box',
            'A mechanical license',
          ],
          right: 3,
          why: 'Releasing a recording of another writer\'s song needs a mechanical license. Many distributors can arrange it. Live covers at a venue are usually covered by the venue.',
        },
      },
      {
        code: {
          title: 'Write your artist bio',
          kind: 'write',
          prompt: 'Write a short artist bio for your release, three or four sentences. Say who you are, what your music sounds like, and what this song is about. Be specific: no clichés like "passionate" or "unique".',
          starter: 'I am a passionate, unique artist who loves music.',
          tests: [
            { name: 'Three to four sentences', sentences: [3, 4] },
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Says what it sounds like', uses: '\\b(sound|sounds|acoustic|guitar|piano|voice|vocal|folk|pop|rock|jazz|beat|synth|strings|drums)\\b', flags: 'i' },
            { name: 'No clichés', lacks: '\\b(passionate|unique|journey|talented)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who you are and where you make music.',
            'Say what the song is about in one concrete sentence, such as a moment or a place.',
          ],
          solution: 'Maya Chen writes quiet folk songs in a Portland apartment, with a fingerpicked guitar and a close, unhurried voice. Her new single, Porch Light, is about her grandfather\'s last winter in the house he built. She records at home, and the sound of the room is part of the music. The song is out on all major streaming services.',
          review: 'Look for a concrete picture of the artist and sound, one specific detail about the song, and no empty praise words. Praise the detail; flag any claim that could not be checked.',
          after: 'Specific beats flattering. A listener or an editor can quote a bio like that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: for a song you have made, who owns the composition and the recording, and what would you put on a split sheet?',
          example: 'I wrote it alone, so I own both. If a friend adds a guitar part, we would write down whether they own a share or are just paid for the session.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A release needs metadata, square cover art, a final master and a distributor, and the ISRC and UPC codes that identify it.',
      'A song has two copyrights, the composition and the recording. Agree on splits in writing and register with a performing rights organization.',
      'Releasing a cover needs a mechanical license, and a specific recording of a public domain piece is still protected.',
    ],
    words: [
      { term: 'distributor', means: 'a company that delivers your music to streaming services' },
      { term: 'metadata', means: 'the details attached to a song: title, artist, writers, codes' },
      { term: 'ISRC', means: 'a code that identifies one specific recording' },
      { term: 'split sheet', means: 'a signed page saying what share of a song each writer owns' },
      { term: 'performing rights organization', means: 'a group that collects royalties when songs are performed publicly' },
      { term: 'mechanical license', means: 'permission to record and release someone else\'s song' },
    ],
    homework: {
      deed: 'Fill in a release sheet and write an artist bio',
      how: '1. Pick a song you have recorded or plan to record.\n2. Make a one-page release sheet: title, artist name, writers and shares, genre, date, and a line for the cover art idea.\n3. Write your three- or four-sentence artist bio.\n4. Look up one performing rights organization on its website and write two sentences on what it offers.\nSave the page.',
      link: 'https://www.copyright.gov/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mus301-13',
    title: 'Your project: plan one recorded performance',
    minutes: 12,
    goals: [
      'Choose a piece you can finish in about three weeks',
      'Write what done looks like, so you can tell when you are finished',
      'Build a practice and recording schedule you can keep',
    ],
    steps: [
      {
        say: 'Unit four is yours. For four lessons you will carry one project from idea to a finished recording you can play for people and keep.',
        board: {
          title: 'MUS 301 · Lesson 13: Plan the project',
          lines: [
            'The project: one piece, practiced, recorded, mixed, shared',
            '13 plan it · 14 do it · 15 check it · 16 finish it',
            'Each lesson\'s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Choose the piece first. It should be something you love, and something you can nearly play already. Two to four minutes is a good length.' },
      { say: 'Aim a little below your limit. A piece you can play at 80 percent now will be great in three weeks. A piece that is far too hard will be a struggle.' },
      {
        say: 'Write a project brief. One page, so you and a friend can read it in a minute. It answers five questions.',
        board: {
          title: 'The project brief',
          lines: [
            'What: the piece, its length, and the version you will play',
            'Why: who it is for and what you want it to do',
            'Done looks like: a recording and a live performance',
            'When: dates for each of the four steps',
            'What you need: instrument, mic or phone, a quiet room',
          ],
        },
      },
      { say: 'The most useful line is "done looks like." Without it, you will keep tinkering forever. Write it so a stranger could check it.' },
      {
        say: 'Good success measures are concrete. Pick two or three from this list, and put numbers on them.',
        board: {
          title: 'Done looks like…',
          lines: [
            'Plays cleanly at tempo, 3 of 3 cold runs',
            'One finished recording, mixed, with no clipping',
            'Played live for at least two people',
            'Ready by a date you wrote down',
          ],
        },
      },
      { say: 'Now the schedule. Work backward from your date, in four blocks that match the four lessons: plan, practice and record, check and fix, finish.' },
      {
        say: 'Be realistic with time. Twenty minutes a day beats a three-hour Sunday plan that you never keep.',
        board: {
          title: 'A schedule you can keep',
          lines: [
            '20 minutes a day, 5 days a week',
            'Short and daily beats long and rare',
            'Leave one day free for slips and sick days',
          ],
        },
      },
      {
        solve: {
          title: 'Add up your practice time',
          prompt: 'You plan 20 minutes of practice a day, 5 days a week, for 3 weeks. How many minutes of practice is that in all?',
          answer: 300,
          unit: 'minutes',
          hints: [
            'Minutes a week: 20 × 5.',
            '100 minutes a week × 3 weeks.',
          ],
          solution: '20 × 5 = 100 minutes a week. × 3 weeks = 300 minutes, which is 5 hours. That is plenty to learn a short piece well.',
          after: 'Three hundred minutes. A small plan, kept, is enough.',
        },
      },
      { say: 'Plan the recording as well as the practice. What mic will you use? What room? What time of day is quiet? Test them this week, not on the day.' },
      { say: 'Write down what could go wrong: a noisy room, a sick week, a piece that proves too hard. A plan with a Plan B survives real life.' },
      { say: 'Decide on an audience. A recording only you hear is practice. A friend, a family member or a few people online makes it real, and makes you finish.' },
      { say: 'Tell one person your plan and your date. A promise to someone else makes you much more likely to follow through.' },
      {
        check: {
          ask: 'Which "done looks like" line is the most useful?',
          replies: [
            'The piece sounds great',
            'I feel ready',
            'Three clean cold runs at goal tempo and a mixed take with no clipping by March 14',
            'I practiced a lot',
          ],
          right: 2,
          why: 'A good measure has numbers and a date, so anyone can check it. "Sounds great" and "feel ready" cannot be checked.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your project brief, four to six sentences: the piece and its length, who it is for, what done looks like with a number, and the date it will be finished.',
          starter: 'I am going to play a song. It will be good.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Has a number (a tempo, a count or a date)', uses: '\\d' },
            { name: 'Names who it is for or who will hear it', uses: '\\b(for|friend|family|audience|listeners|parents|class)\\b', flags: 'i' },
            { name: 'Says when it will be done', uses: '\\b(by|before|on|until)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the piece\'s name, who wrote it and how long it is.',
            'Finish with a measurable goal and a date, such as three clean runs at 90 by the 20th.',
          ],
          solution: 'I will record and perform "Blackbird", a three-minute fingerstyle guitar piece, for my family. Done means I can play it cleanly at 94 beats per minute three times in a row with no warm-up. I will also have one mixed recording with no clipping and play it live for at least two people. I will practice 20 minutes a day, five days a week, and finish by the 20th of next month.',
          review: 'Look for a named piece, an audience, a measurable done line with a number, and a date. Praise anything specific; point out vague words such as good or ready.',
          after: 'That brief is something you can check yourself against in three weeks.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what could get in the way of your project, and what is one thing you will do about it?',
          example: 'My room is noisy in the evening, so I will record before breakfast. If I miss a day I will do ten minutes instead of nothing.',
        },
      },
      {
        check: {
          ask: 'Your piece is much too hard to play at tempo. What is the wisest adjustment to the plan?',
          replies: [
            'Choose a simpler piece or a shorter section you can finish well',
            'Skip practice and just record',
            'Play it at half speed and call it done',
            'Give up on the project',
          ],
          right: 0,
          why: 'A finished simple piece beats an unfinished hard one. You can take on a harder piece in your next project.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a piece slightly below your limit, two to four minutes long, that you love.',
      'Write a one-page brief with five parts: what, why, what done looks like with numbers, when and what you need.',
      'Schedule short daily practice, test your recording setup early, and pick a real audience.',
    ],
    words: [
      { term: 'project brief', means: 'a one-page plan: what you will make, for whom, and when it is done' },
      { term: 'success measure', means: 'a concrete, checkable sign that the work is finished' },
      { term: 'milestone', means: 'a dated step on the way to a finished project' },
      { term: 'audience', means: 'the people who will hear or see your work' },
    ],
    homework: {
      deed: 'Write your one-page project brief and schedule',
      how: '1. Choose your piece and write its name, length and who wrote it.\n2. Write the brief: what, why, what done looks like (with numbers), when, and what you need.\n3. Put four dates on a calendar for plan, practice and record, check, and finish.\n4. Tell one person your plan and the date. Save the page.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mus301-14',
    title: 'Your project: practice it and record the takes',
    minutes: 13,
    goals: [
      'Run your practice plan and keep a log that shows progress',
      'Record at least three labeled takes of the whole piece',
      'Save and back up your project files',
    ],
    steps: [
      {
        say: 'Step two is doing. You have a brief and a schedule. Now comes the work itself: practice, then record, with habits that keep it on track.',
        board: {
          title: 'MUS 301 · Lesson 14: Do it',
          lines: [
            'Practice with your plan and keep a log',
            'Record several full takes, labeled',
            'Back up before you stop for the day',
          ],
        },
      },
      { say: 'Use the methods from unit two. Diagnose each hard spot, apply the matching fix, and finish with a cold test. Write each result in the log.' },
      {
        say: 'Your log can be tiny. One line a day is enough. After two weeks it is a map of your progress.',
        board: {
          title: 'A one-line practice log',
          lines: [
            'Date and minutes',
            'Spot and kind: notes, rhythm, shift, tension, memory',
            'Tempo, and the cold test score (such as 2 of 3)',
            'Next step for tomorrow',
          ],
        },
      },
      { say: 'Raise the tempo in small steps and stop to rest when your hands get tight. Slow days are part of the plan, not a failure.' },
      { say: 'About a week before recording, start playing the whole piece start to finish without stopping. Mistakes will happen. Keep going, as in a performance.' },
      {
        say: 'Run-throughs are different from practice. In practice you stop and fix. In a run-through you play on and notice what to fix next time.',
        board: {
          title: 'Practice and run-through',
          lines: [
            'Practice: stop, fix, repeat, test cold',
            'Run-through: play on, note the spots, no stopping',
            'Do both every week, in that order',
          ],
        },
      },
      { say: 'Set up for recording the day before. Mic placement, levels on your loudest passage, a quiet room, a phone on silent. Then sleep on it.' },
      {
        lab: {
          title: 'A recording day at the table',
          at: 0,
          intro: 'Come to the demonstration table. We will walk through the recording day for your project, the way you will do it at home.',
          steps: [
            {
              do: 'Record ten seconds of silence, then set the level',
              see: 'The silence shows a faint hum from a fridge. You will turn it off next time. Then you play the loudest passage, and the meter peaks near −10 dBFS.',
            },
            {
              do: 'Say the slate, then play take one',
              see: 'You say "Blackbird, take one" and then play. Take one has a clean start but a slip in the last section. You write that in your notes.',
            },
            {
              do: 'Decide what to do after take one',
              ask: 'Take one had one slip near the end. What should you do?',
              replies: [
                'Keep it, take notes, and record two more full takes',
                'Delete it and quit',
                'Record only the last section, and never the whole piece',
              ],
              right: 0,
              why: 'Keep every take until the mix. Further full takes give you choices, and your notes tell you which section of each take is best.',
            },
            {
              do: 'Back up the folder to two places',
              see: 'You copy "Blackbird_project" to an external drive and a cloud folder. Three takes, the silence clip and your notes are safe in two places.',
            },
          ],
          record: 'In your own words: why record several full takes, and why keep notes on each one?',
          after: 'Three takes, three notes and two copies. That is a professional session at home.',
        },
      },
      { say: 'Play whole takes, not tiny pieces, at the start. The feeling of the whole piece matters, and you can patch a small spot later if you must.' },
      { say: 'Do not record when you are tired or frustrated. After three or four takes your playing usually does not get better. Stop, rest and come back.' },
      { say: 'Use a click track only if you practiced with one. A click you are not used to makes you tense, and tense playing sounds stiff on a recording.' },
      { say: 'Warm up before you press record: scales, long notes, then a slow pass of the piece. Your first take should not be your coldest playing.' },
      {
        say: 'Name your files so you can find them in a year: piece, part, take and date.',
        board: {
          title: 'File names that work',
          lines: [
            'Blackbird_gtr_take02_0314',
            'Piece, then part, then take number, then date',
            'No spaces, and no names like "final2" or "new"',
          ],
        },
      },
      {
        check: {
          ask: 'Which file name will still make sense in a year?',
          replies: [
            'take1',
            'final',
            'new recording FINAL real',
            'Blackbird_gtr_take02_0314',
          ],
          right: 3,
          why: 'Piece, part, take and date tell you exactly what a file is. Names like "final" or "take1" collide and mean nothing later.',
        },
      },
      {
        check: {
          ask: 'After four takes your playing is getting worse and your hands feel tight. What is the best choice?',
          replies: [
            'Record ten more takes today',
            'Stop, rest, and come back for fresh takes another day',
            'Raise the tempo to wake yourself up',
            'Delete the project',
          ],
          right: 1,
          why: 'Tired playing rarely improves with repetition and risks tension. Rest, then record again fresh. A day off often gives the best take.',
        },
      },
      {
        solve: {
          title: 'How big are the takes?',
          prompt: 'You record three stereo takes of 3 minutes each at 48,000 samples a second and 24 bits (3 bytes). How many megabytes in all? (1 MB = 1,000,000 bytes.)',
          answer: 155.52,
          tolerance: 2,
          unit: 'MB',
          hints: [
            'Stereo means two channels. Bytes a second: 48,000 × 3 × 2.',
            '288,000 bytes a second × 180 seconds = 51,840,000 bytes a take. Multiply by 3.',
          ],
          solution: '48,000 × 3 × 2 = 288,000 bytes a second. × 180 s = 51,840,000 bytes, 51.84 MB a take. × 3 takes = 155.52 MB.',
          after: 'About 156 MB. Plenty of space on any drive.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you get from "I can nearly play it" to three good recorded takes?',
          look: ['practice', 'log', 'cold test', 'run-through', 'levels', 'takes', 'backup'],
          model: 'I will practice with my log and cold tests, do full run-throughs without stopping, set levels on my loudest part, record several labeled takes, rest if I tire, and back up the folder.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Practice with the unit-two methods, and keep a one-line log of the spot, the tempo and the cold test score.',
      'Do full run-throughs before recording, then record several labeled full takes, resting if you tire.',
      'Name files by piece, part, take and date, and back up the folder in two places.',
    ],
    words: [
      { term: 'run-through', means: 'playing the whole piece without stopping, like a performance' },
      { term: 'slate', means: 'a spoken or written label at the start of a take' },
      { term: 'room tone', means: 'a few seconds of silence that shows the noise of the room' },
      { term: 'take', means: 'one recorded attempt at the whole piece' },
    ],
    homework: {
      deed: 'Practice for the week and record three labeled takes',
      how: '1. Follow your schedule and write a one-line log each day you practice.\n2. Do two full run-throughs without stopping.\n3. Record ten seconds of room tone, then three full takes. Say the slate before each.\n4. Name the files by piece, part, take and date, and copy the folder to a second place.\nSave the log and the files.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mus301-15',
    title: 'Your project: listen, get feedback, improve it',
    minutes: 13,
    goals: [
      'Listen to your takes with a checklist instead of your feelings',
      'Ask someone for feedback that is specific and useful',
      'Choose the best parts of your takes and fix one thing',
    ],
    steps: [
      {
        say: 'Step three is checking. You have takes. Now you decide what is good, what to fix, and how to make the whole thing better without overworking it.',
        board: {
          title: 'MUS 301 · Lesson 15: Check and improve',
          lines: [
            'Listen with a checklist',
            'Ask one person specific questions',
            'Comp the best parts, fix one thing, mix',
          ],
        },
      },
      { say: 'Wait a day before judging a take. You will hear it more fairly. Listen on headphones first, then on a speaker or in a car.' },
      {
        say: 'Listen with a checklist. Your ear is easy to fool when you are listening for your own mistakes. Go through the same points every time.',
        board: {
          title: 'A listening checklist',
          lines: [
            'Notes and pitch: any wrong or out-of-tune spots?',
            'Time: does it rush or drag? Any bar that lurches?',
            'Tone and feel: does it sound like you meant it?',
            'Sound: any clipping, hum, pops, noises or clicks?',
          ],
        },
      },
      { say: 'Mark the time of each problem. Write "1:42, a rushed bar" and "2:10, a breath noise." Short notes tell you where to go back and fix.' },
      { say: 'First listen once, eyes closed, all the way through, before you mark anything. That is how a listener hears it, and it shows what stands out.' },
      { say: 'Do not expect perfection. Real recordings have small imperfections, and listeners like a little humanity. Fix what distracts, and leave the rest.' },
      { say: 'Fix problems in the order a listener would notice them: wrong notes, clipping and noise first, then timing, and last the small points of tone.' },
      {
        check: {
          ask: 'You find ten small problems in your takes. Which do you fix first?',
          replies: [
            'Tiny tone differences nobody could hear',
            'Only the parts you already like',
            'None, because listeners never notice anything',
            'The ones a listener would notice most, such as wrong notes, clipping and noise',
          ],
          right: 3,
          why: 'Spend effort where it changes the listener\'s experience. A clipped note or a wrong note matters far more than a slight difference in tone.',
        },
      },
      {
        say: 'Now feedback. A friend who says "that was good" has not helped you. Ask for specific things, and ask only one or two people you trust.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Send the recording, not a long explanation',
            'Ask three questions: what is the best part?',
            'Where did your attention drift?',
            'Is anything unclear, too quiet or too loud?',
          ],
        },
      },
      { say: 'When feedback comes, listen and say thank you. Do not argue. If two people mention the same spot, fix it. If only one does, you decide.' },
      {
        check: {
          ask: 'A friend says, "It was nice." What do you do to get more useful feedback?',
          replies: [
            'Thank them and stop asking',
            'Ask where their attention drifted and which moment they liked best',
            'Tell them they are wrong',
            'Delete the recording',
          ],
          right: 1,
          why: 'Specific questions get specific answers. "Where did you lose interest?" is easier to answer than "Was it good?"',
        },
      },
      {
        lab: {
          title: 'Comp the best parts at the table',
          at: 0,
          intro: 'Come to the demonstration table. Three takes of the same piece are open on the screen. We will build one best version from them.',
          steps: [
            {
              do: 'Listen to take one, section by section',
              see: 'The verse is lovely, but the bridge rushes. You mark the verse as the best of the three, and write "bridge: no" in your notes.',
            },
            {
              do: 'Listen to take two and take three',
              see: 'Take two has a clean bridge but a weak ending. Take three has the best ending, with a breath noise at 2:10. You mark each for what it does best.',
            },
            {
              do: 'Choose the cut points',
              ask: 'Where should you switch from one take to another when you comp?',
              replies: [
                'At a quiet spot between phrases, so the join is not heard',
                'In the middle of a loud note',
                'Exactly where each take starts',
              ],
              right: 0,
              why: 'Cut where there is a natural gap or a held note at the same pitch. A switch in the middle of a note makes a click or a jump.',
            },
            {
              do: 'Play the comp from start to finish',
              see: 'Verse from take one, bridge from take two, ending from take three. It sounds like one performance. You save it as a new file and keep all the originals.',
            },
          ],
          record: 'In your own words: how do you decide where to cut between takes?',
          after: 'Comp quietly, join between phrases, and always keep the originals.',
        },
      },
      {
        say: 'Fix one thing at a time, and save each version so you can go back if a fix makes things worse.',
        board: {
          title: 'Improving without overworking',
          lines: [
            'Fix one thing, then listen again',
            'Save versions: v1, v2, v3. Never overwrite',
            'Stop when it meets your done line',
          ],
        },
      },
      { say: 'If a comp cannot fix a short spot, re-record just that section and join it in, called a punch-in. Match your mic position and the room exactly.' },
      { say: 'Then do a mix pass using lesson eight. High-pass the rumble, cut any mud, keep the level moderate and compare to a reference track at equal loudness.' },
      {
        solve: {
          title: 'Track your progress',
          prompt: 'In your log this week, you ran the cold test 20 times and played the hard bridge cleanly 14 times. What percent of your cold tests were clean?',
          answer: 70,
          unit: 'percent',
          accept: ['70%', '70 percent'],
          hints: [
            'Divide clean tests by total tests.',
            '14 ÷ 20, then multiply by 100.',
          ],
          solution: '14 ÷ 20 = 0.70, which is 70 percent. If last week it was 40 percent, the log shows real progress.',
          after: 'Seventy percent. Numbers in a log make progress something you can see.',
        },
      },
      {
        code: {
          title: 'Ask for feedback',
          kind: 'write',
          prompt: 'Write a short message that sends your recording to a friend and asks for feedback. Three to five sentences: say what you recorded, and ask two or three specific questions.',
          starter: 'Hey, listen to this and tell me what you think.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Says what the recording is', uses: '\\b(recorded|recording|piece|song|track)\\b', flags: 'i' },
            { name: 'Asks for specifics (best part, drift, unclear)', uses: '\\b(best|favorite|drift|lost|unclear|quiet|loud|rush|part)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you recorded and its length, and thank them for listening.',
            'Ask two or three questions such as which part was best and where their attention drifted.',
          ],
          solution: 'Hi Sam, I recorded a three-minute guitar piece and I would love your honest ear. Which part was your favorite? Where did your attention drift, if anywhere? Did anything sound too quiet, too loud or rushed? Thanks for listening.',
          review: 'Look for a clear description of the recording and two or three specific, answerable questions. Praise specific questions; point out vague ones such as "what do you think?"',
          after: 'Specific questions get answers you can act on.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three biggest problems from your checklist, in the order you will fix them.',
          example: '1. Clipping at 2:10. 2. The bridge rushes. 3. A breath noise before the last verse.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Wait a day, then listen with a checklist: notes, time, tone and feel, and technical noise. Mark each problem by time.',
      'Ask one or two trusted people three specific questions, and fix what several of them mention.',
      'Comp the best sections from your takes, cutting between phrases, keep the originals, fix one thing at a time and do a mix pass.',
    ],
    words: [
      { term: 'comping', means: 'assembling one best version from the best parts of several takes' },
      { term: 'critical listening', means: 'listening on purpose to judge what works and what does not' },
      { term: 'feedback', means: 'an honest reaction from a listener that helps you improve' },
      { term: 'punch-in', means: 're-recording a short section into an existing take' },
    ],
    homework: {
      deed: 'Check your takes, get feedback and make an improved version',
      how: '1. Wait a day. Listen to your takes with the four-point checklist and write each problem with its time.\n2. Send your best take to one trusted person with two or three specific questions.\n3. Make a comp or a re-record that fixes the most important problem.\n4. Save the checklist, their reply and the improved file.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mus301-16',
    title: 'Your project: finish it, share it, put it to work',
    minutes: 13,
    goals: [
      'Export a finished recording and share it with real listeners',
      'Give a short live performance of the piece',
      'Describe the project truthfully on a résumé or in an interview',
    ],
    steps: [
      {
        say: 'Last step: finish and show. You have a piece, a log, takes, feedback and an improved version. Now you put it in front of people and keep it.',
        board: {
          title: 'MUS 301 · Lesson 16: Finish it',
          lines: [
            'Export the final version and keep the project folder',
            'Share it live and as a file',
            'Describe it on a résumé or in an interview',
            'Choose what to learn next',
          ],
        },
      },
      { say: 'Finishing is a skill. A piece is done when it meets your brief, not when you stop hearing flaws. Open your brief and tick off each line.' },
      {
        say: 'Export in two formats. A WAV is the master and your keepsake. An MP3 is for sharing quickly on a phone or in a message.',
        board: {
          title: 'Export checklist',
          lines: [
            'WAV master, 24-bit, same sample rate as your session',
            'MP3 copy for sharing, named with your name and the title',
            'Peaks below 0 dBFS, with no clipping',
            'The whole project folder copied to a second place',
          ],
        },
      },
      {
        solve: {
          title: 'Size of the final master',
          prompt: 'Your final stereo master is 3 minutes 30 seconds, at 48,000 samples a second and 24 bits (3 bytes). How many megabytes is the WAV file? (1 MB = 1,000,000 bytes.)',
          answer: 60.48,
          tolerance: 1,
          unit: 'MB',
          hints: [
            'Seconds first: 3 minutes 30 seconds is 210 seconds. Stereo is two channels.',
            '48,000 × 3 × 2 = 288,000 bytes a second. Multiply by 210.',
          ],
          solution: '3:30 = 210 seconds. 48,000 × 3 × 2 = 288,000 bytes a second. × 210 = 60,480,000 bytes, which is 60.48 MB.',
          after: 'About 60 MB. An MP3 of it would be a few megabytes.',
        },
      },
      { say: 'Keep the whole project folder for good: brief, log, takes, feedback, final files. It is your evidence that you can plan and finish real work.' },
      {
        check: {
          ask: 'Your final recording has one small slip you can barely hear, and it meets your done line. What do you do?',
          replies: [
            'Re-record forever until it is flawless',
            'Finish and share it, and note the slip for your next project',
            'Delete the project',
            'Hide it from everyone',
          ],
          right: 1,
          why: 'Done means it meets your brief. Perfection is not the goal, and finished work you share teaches more than a perfect take you never release.',
        },
      },
      { say: 'Ask before you film or post anyone. A short clip of your live playing is good portfolio material, but only with the permission of everyone in it.' },
      { say: 'Now share it. Share it with friends and family. If it is someone else\'s song, keep it private: a public release needs lesson twelve\'s license.' },
      { say: 'Then perform it live for at least two people, with a spoken introduction as in lesson four. Playing it live proves it is really yours.' },
      {
        lab: {
          title: 'Rehearse your short performance',
          at: 1,
          intro: 'Come to the piano. Ravi will run a mini performance with me, the way you will play for your friends. Watch how he handles the whole thing.',
          steps: [
            {
              do: 'Watch the introduction',
              see: 'Ravi stands, breathes, and says in two sentences what the piece is and what to listen for. No apologies, no "um". The room settles.',
            },
            {
              do: 'Watch him play, with one slip',
              see: 'In the middle he hits a wrong note. He does not stop or wince. He plays on and the room barely notices. The ending is strong.',
            },
            {
              do: 'Choose how to close',
              ask: 'The piece is over. What does a good performer do next?',
              replies: [
                'Bow or nod, say thank you, and ask for feedback later',
                'Apologize for the slip immediately',
                'Hurry off without a word',
              ],
              right: 0,
              why: 'A calm bow or a thank you finishes cleanly. Apologizing points out the slip and hurrying off makes the room feel unfinished. Feedback can wait.',
            },
          ],
          record: 'In your own words: what will you do at the start, the middle and the end of your performance?',
          after: 'A calm start, a recovery plan and a clean finish. You have all three now.',
        },
      },
      {
        say: 'You can now say what you did. Describe it truthfully on a résumé or portfolio. Use a verb, a number and the result, and never exaggerate.',
        board: {
          title: 'Describing the project',
          lines: [
            'Start with a verb: recorded, mixed, performed, planned',
            'Add a number: minutes, takes, listeners, a date',
            'Say the result: shared, performed, improved',
            'Do not claim what you did not do',
          ],
        },
      },
      { say: 'Here is an example: "Planned, practiced and recorded a three-minute guitar piece at home, mixed it and performed it for 12 listeners." Plain and true.' },
      {
        say: 'In an interview, tell it as a short story. Say the situation, what you decided to do, what you did, and what happened. Keep it under a minute.',
        board: {
          title: 'The project as a story',
          lines: [
            'Situation: what you wanted to make',
            'Task: what done had to look like',
            'Action: the practice, the recording, the fixes',
            'Result: the finished track and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest and most honest?',
          replies: [
            'Responsible for being passionate about audio',
            'Very talented recording engineer',
            'Recorded and mixed a three-minute piano piece at home, then performed it for 12 listeners',
            'Did some music stuff',
          ],
          right: 2,
          why: 'It starts with verbs, has numbers, names the result and claims only what happened. The other lines are vague or boast without evidence.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines about your project, 20 to 60 words in all. Start with verbs, include a number, and say the result. Do not use "passionate", "talented" or "responsible for".',
          starter: 'I did music stuff and I am very passionate about it.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Uses an action verb', uses: '\\b(recorded|mixed|performed|planned|practiced|wrote|produced|arranged|played)\\b', flags: 'i' },
            { name: 'No empty claims', lacks: '\\b(passionate|talented|responsible for|stuff)\\b', flags: 'i' },
          ],
          hints: [
            'Start with two verbs, such as Planned and recorded.',
            'Add how long the piece is, how many takes or listeners, and what you finished.',
          ],
          solution: 'Planned, practiced and recorded a three-minute guitar piece at home from three takes. Mixed a final version and performed it live for 12 listeners.',
          review: 'Look for strong verbs, at least one number, a clear result and nothing exaggerated. Praise precision; flag any claim a reader could not check.',
          after: 'Plain, honest and specific. An employer can read that in five seconds.',
        },
      },
      { say: 'What next? Pick one: a harder piece, a band to join, a student to teach, or a three-song EP. Write it down while it is fresh.' },
      {
        note: {
          prompt: 'In your own words: what did this project teach you, and what will you make next?',
          example: 'Cold tests saved me hours, and recording in the morning gave a quieter room. Next I will record a song I wrote and release it.',
        },
      },
      { say: 'Look back at the whole project. Which step took longest, and which went better than you expected? That is where your next skill to learn is hiding.' },
      { pause: PAUSE },
    ],
    recap: [
      'Finish against your own "done looks like" line, export a WAV master and an MP3 copy, and back up the whole folder.',
      'Share the recording and perform the piece live for real people, with a short introduction and a calm recovery plan.',
      'Describe the project truthfully with verbs, numbers and results, tell it as a short story, and pick your next step.',
    ],
    words: [
      { term: 'master', means: 'the final, finished version of a recording' },
      { term: 'portfolio', means: 'a collection of your best work that you can show to others' },
      { term: 'résumé line', means: 'a short, factual sentence about something you did' },
      { term: 'deliverable', means: 'the finished thing you hand to someone' },
    ],
    homework: {
      deed: 'Finish the project, perform it and write your résumé line',
      how: '1. Check your brief and tick each "done looks like" line.\n2. Export a WAV master and an MP3, and copy the whole folder to a second place.\n3. Perform the piece for at least two people with a spoken introduction and write their one-line reactions.\n4. Write one or two truthful résumé lines and one sentence about what you will make next.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You stumble at bars 5 and 6 every time you play a piece through. What is the most effective practice?',
    replies: [
      'Play the whole piece again at full speed',
      'Loop bars 5 and 6 slowly until clean, then raise the tempo',
      'Skip those bars in the performance',
      'Play them once, fast, and move on',
    ],
    right: 1,
    why: 'Isolate the trouble spot, slow it down, repeat it clean, then speed up and rejoin the neighbors. Replaying the whole piece repeats the stumble.',
  },
  {
    ask: 'You start a passage clean at 70 beats per minute and raise it 5 after each clean set. How many raises to reach 100?',
    replies: ['4', '5', '7', '6'],
    right: 3,
    why: 'The gap is 100 − 70 = 30. Each raise adds 5, so 30 ÷ 5 = 6 raises.',
  },
  {
    ask: 'A violin plays A against a 440 Hz fork and you hear 3 beats every second. How far off is the violin, and what do you do?',
    replies: [
      'About 3 Hz off; adjust until the wobble slows to nothing',
      'About 30 Hz off; retune the whole instrument',
      'Exactly in tune; no beats mean the opposite',
      'One octave off; play an octave lower',
    ],
    right: 0,
    why: 'Beats per second equal the difference in Hz. Three beats a second means about 3 Hz off. Adjust the pitch until the beats slow and stop.',
  },
  {
    ask: 'Four players share the tune, which moves from the violins to the cello. What should the violins do at that moment?',
    replies: [
      'Play louder to stay in front',
      'Keep exactly the same volume',
      'Stop playing for the rest of the piece',
      'Pull back and support so the cello is heard',
    ],
    right: 3,
    why: 'Balance means the part with the tune leads and the rest support it. Staying equally loud or louder buries the melody.',
  },
  {
    ask: 'You want to record a quiet acoustic guitar in a studio with a sensitive, detailed microphone. Which type, and what does it need?',
    replies: [
      'A dynamic mic, plus 48 V phantom power',
      'A condenser mic, plus 48 V phantom power',
      'A dynamic mic that needs no power',
      'A cardioid mic with no preamp',
    ],
    right: 1,
    why: 'Condenser mics are sensitive and detailed, and most need 48-volt phantom power from the interface. Dynamic mics are tougher but less detailed and need none.',
  },
  {
    ask: 'An interface records at 44,100 samples per second. What is the highest frequency it can capture?',
    replies: ['44,100 Hz', '88,200 Hz', '11,025 Hz', '22,050 Hz'],
    right: 3,
    why: 'The highest frequency captured is half the sample rate: 44,100 ÷ 2 = 22,050 Hz, a bit above the limit of human hearing.',
  },
  {
    ask: 'The loudest line of a take hit the top of the meter and sounds crackly. What is the best fix?',
    replies: [
      'Turn the track down in the mix',
      'Add reverb',
      'Lower the gain and record the line again',
      'Raise the sample rate afterward',
    ],
    right: 2,
    why: 'A clipped wave is already chopped flat, and turning it down only makes a quieter chopped wave. Lower the gain and record again.',
  },
  {
    ask: 'In a mix the voice jumps loud and soft, so quiet words get lost. Which tool evens it out?',
    replies: ['A compressor', 'Panning', 'More reverb', 'A cut at 300 Hz'],
    right: 0,
    why: 'Compression turns down the loud parts so the quiet parts can be heard. Panning and reverb change position and space, and an EQ cut changes tone.',
  },
  {
    ask: 'What does mastering do?',
    replies: [
      'It records the singer a second time',
      'It gives the finished mix a final polish: overall tone, level and consistency',
      'It writes the lead sheet',
      'It tunes the instruments before the session',
    ],
    right: 1,
    why: 'Mastering is the last step. It balances the tone, sets the overall level and makes songs match each other. Recording, writing and tuning come before it.',
  },
  {
    ask: 'You play a wrong note in the middle of your recital piece. What should you do?',
    replies: [
      'Stop and start again from the top',
      'Apologize to the audience at once',
      'Keep going calmly; the audience does not have your score',
      'Walk off the stage',
    ],
    right: 2,
    why: 'Keep going. Most listeners will not notice, and a calm recovery sounds better than a stop. Practice playing through slips in your run-throughs.',
  },
  {
    ask: 'You fix a trouble spot and play it three times with no warm-up. Two are clean and one has a miss. What is the best next step?',
    replies: [
      'Call it fixed for good and move on',
      'Keep working at this tempo and test it again',
      'Raise the tempo by 20 beats a minute',
      'Stop practicing for the week',
    ],
    right: 1,
    why: 'A fix counts after three clean cold runs. Two out of three means keep working at this tempo and test again.',
  },
  {
    ask: 'A clip-on tuner shows your note at "−50 cents." How far is your note from the target pitch?',
    replies: [
      'Half a semitone flat',
      'Half a semitone sharp',
      'Fifty semitones flat',
      'Exactly in tune',
    ],
    right: 0,
    why: 'A semitone is 100 cents. Minus 50 means half a semitone below the note, so you are flat and should raise the pitch.',
  },
  {
    ask: 'A mic is 8 inches from your voice and you move it to 32 inches. About how much quieter is the signal, using 6 dB per doubling?',
    replies: ['3 dB', '6 dB', '12 dB', '24 dB'],
    right: 2,
    why: '8 → 16 → 32 inches is two doublings, about 12 dB. You would need more gain, and the room noise comes up with it.',
  },
  {
    ask: 'A compressor has a threshold of −24 dB and a 3:1 ratio. A peak arrives at −12 dB. At what level does the peak come out?',
    replies: ['−8 dB', '−12 dB', '−16 dB', '−20 dB'],
    right: 3,
    why: 'The peak is 12 dB over the threshold. At 3:1 only 12 ÷ 3 = 4 dB stays over, so the output is −24 + 4 = −20 dB.',
  },
  {
    ask: 'A vocal mic starts to howl through a stage monitor that points straight at it. What is the right first move?',
    replies: [
      'Lower its level and aim the monitor away from the mic',
      'Turn the mic up so the singer is louder than the howl',
      'Ask the band to play quieter forever',
      'Plug in a second monitor',
    ],
    right: 0,
    why: 'Pull the level down to stop the howl, then change the geometry so the monitor sits where the mic hears least.',
  },
  {
    ask: 'Which belongs on a one-page studio policy for private music lessons?',
    replies: [
      'The student\'s favorite color',
      'Your opinion of other teachers',
      'Lesson time, payment terms and the cancellation rule',
      'A list of every song you know',
    ],
    right: 2,
    why: 'A policy tells parents the rules before the first lesson: when, how much and how to cancel. It prevents misunderstandings.',
  },
  {
    ask: 'Two friends write a song together and plan to release it. What should they do before the release?',
    replies: [
      'Hope they will agree later',
      'Sign a split sheet that states each writer\'s share',
      'Let the first one who uploads it keep all of it',
      'Wait until it earns money',
    ],
    right: 1,
    why: 'A signed split sheet says who owns what share of the song. It is easy to write at the start and very hard to settle after money arrives.',
  },
  {
    ask: 'A client wants to listen quickly on a phone and also keep a high-quality master. What do you deliver?',
    replies: [
      'Only an MP3',
      'Only the whole session folder',
      'A screenshot of the mix',
      'A WAV master and an MP3 for easy listening',
    ],
    right: 3,
    why: 'A WAV keeps full quality, and an MP3 is small enough to play on a phone or send in a message. Many clients want both.',
  },
  {
    ask: 'Your project has four steps: plan, do, check, finish. Which activity belongs in the check step?',
    replies: [
      'Listen with a checklist and ask a friend three specific questions',
      'Buy new gear',
      'Delete every take but the first',
      'Release the song at once',
    ],
    right: 0,
    why: 'Checking means judging the work fairly: listen with a checklist and gather specific feedback, then decide what to fix.',
  },
  {
    ask: 'Which line best describes a home recording project on a résumé?',
    replies: [
      'Did some music stuff for fun',
      'Passionate and talented recording genius',
      'Recorded and mixed a three-minute piece at home, then performed it for 12 listeners',
      'Responsible for being good at audio',
    ],
    right: 2,
    why: 'A strong line starts with verbs, uses numbers and states a result that is true. Vague praise and empty claims prove nothing.',
  },
];
