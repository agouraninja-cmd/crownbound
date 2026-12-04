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
];
