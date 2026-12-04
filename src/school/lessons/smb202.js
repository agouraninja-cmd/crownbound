// SMB 202 — Sports Broadcasting & Production. Professor Gina Mirabelli, the Press Box (the
// Clubhouse, Laurelcrest). Voice, breath and the microphone; play-by-play (pace, description,
// silence); color commentary and studio shows; production (cameras, replays, the truck).
// Its stations: 0 the demonstration table, 1 the broadcast desk, 2 the stats board. The people:
// Leroy, the sound engineer, and Hana, the stats intern. COMM 101 taught public speaking; this
// class takes it to a live microphone. Writing the story is SMB 201's; rights, short video and
// audience data are SMB 301's; analysing the numbers is the SA classes'.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'smb202-1',
    title: 'Voice, breath and the microphone',
    minutes: 13,
    goals: [
      'Breathe and speak from the chest so a call can build without strain',
      'Place yourself at a microphone to avoid pops and muddiness',
      'Estimate how long a script takes to read at your pace',
    ],
    steps: [
      {
        say: 'Welcome to the Press Box. Listeners cannot see you. They hear a voice and decide in seconds whether to stay. Today we build that voice.',
        board: {
          title: 'SMB 202 · Lesson 1: Voice and the microphone',
          lines: [
            'Breath: low, steady, from the belly',
            'Voice: from the chest, not the throat',
            'Mic: close, a little off to the side, a steady distance',
            'Pace: know your speed, then vary it on purpose',
          ],
        },
      },
      { say: 'Start with breath, because every other skill rides on it. A voice with no air behind it goes thin and tight, and a three-hour game will wear it out.' },
      {
        say: 'Breathe low. Put a hand on your belly. When you breathe in, it should move out first, and your shoulders should stay down.',
        board: {
          title: 'Breathing for a long call',
          lines: [
            'Stand or sit tall; shoulders down and loose',
            'In through the nose or mouth: belly moves out',
            'Out slowly on the words, like letting air from a tire',
            'Take a breath at each natural pause, never mid-phrase',
          ],
        },
      },
      { say: 'Posture matters here. Slumped in a chair, your ribs cannot open. Sit on the front half of the seat with your feet flat, and keep your chin level.' },
      { say: 'Chest voice next. A voice from the throat sounds tight and tires fast. A voice from the chest sounds warm and carries. Try humming, then speaking low.' },
      {
        say: 'Warm up before air, like any athlete. Hum, roll your lips, read aloud and sip water. If your throat feels rough, swallow instead of clearing it hard.',
        board: {
          title: 'A five-minute warm-up',
          lines: [
            'Shake out your jaw and shoulders',
            'Hum up and down; lip trills ("brrr")',
            'Read a paragraph aloud, slowly, then faster',
            'Sip water; swallow rather than clear your throat',
          ],
        },
      },
      {
        say: 'Now the microphone. A broadcast mic hears closely. Stay a few inches away, stay steady, and talk slightly across it, not straight into it.',
        board: {
          title: 'Working the microphone',
          lines: [
            'Close enough to sound warm, a few inches away',
            'A little off-axis stops "p" and "b" from popping',
            'Keep the distance steady as you move your head',
            'Never blow or tap on a mic to test it',
          ],
        },
      },
      { say: 'Headphones matter too. Wear them so you hear yourself and the program. If you cannot hear yourself, you will shout without knowing it.' },
      { say: 'Leroy will tell you: get close and the bass swells, get far and you sound thin and the room noise creeps in. Find your distance and keep it.' },
      {
        check: {
          ask: 'Your "p" and "b" sounds make little thumps on the recording. What is the best fix?',
          replies: [
            'Speak louder',
            'Speak from the throat',
            'Stand much farther away',
            'Move slightly off to the side of the mic, or use a pop filter',
          ],
          right: 3,
          why: 'Those thumps are bursts of air. Turning a little off-axis, or a foam or mesh filter, breaks them up. Louder or farther only makes other problems.',
        },
      },
      {
        check: {
          ask: 'Where should you take a breath while reading a long sentence on air?',
          replies: [
            'At a natural pause, such as a comma or the end of a thought',
            'In the middle of a phrase, so you never run out',
            'Never, until the sentence ends',
          ],
          right: 0,
          why: 'Breathing at natural pauses keeps the meaning clear and the voice steady. A gasp in the middle of a phrase breaks the thought for the listener.',
        },
      },
      {
        lab: {
          title: 'Chest voice and the mic',
          at: 1,
          intro: 'Come to the broadcast desk. Put on the headset. Leroy has the meter up, and we will see what your voice does at the microphone.',
          steps: [
            {
              do: 'Read a line from the throat, then from the chest',
              see: 'Leroy watches the screen. The throat voice is thin and sharp and your neck feels tight. The chest voice is fuller. You can feel a buzz in your chest.',
            },
            {
              do: 'Say "Pete’s big blast" close and straight into the mic',
              see: 'The meter jumps on "P" and "b," and the headphones thump. Leroy winces. "That is a plosive. Listeners hear that as a bump in the speakers."',
            },
            {
              do: 'Turn a little off to the side and say it again',
              ask: 'What changed in the headphones?',
              replies: [
                'The thumps are gone or much softer, since the air misses the mic',
                'The mic is louder',
                'Nothing changed',
              ],
              right: 0,
              why: 'The burst of air now passes beside the capsule instead of hitting it. The words are still clear because the mic still hears your voice.',
            },
            {
              do: 'Lean far away from the mic and keep talking',
              ask: 'What does Leroy hear?',
              replies: [
                'A louder, richer voice',
                'No change',
                'A thinner voice with more room noise, since the mic hears more of the booth',
              ],
              right: 2,
              why: 'Farther away, your voice is weaker and the room gets louder compared with it. A steady, close distance keeps the mix balanced.',
            },
          ],
          record: 'In your own words: how do you place yourself at a mic, and why?',
          after: 'Close, steady, a little off to the side, and the voice from your chest. Leroy says it is the best thing a voice can do for him.',
        },
      },
      {
        say: 'Pace is the last piece. Everyone has a natural pace, and speaking at about 150 words a minute is common for a calm, clear voice. Learn yours.',
        board: {
          title: 'Know your pace',
          lines: [
            'Many speakers talk near 150 words a minute',
            'Time = words ÷ words per minute',
            '180 words at 150 wpm = 1.2 minutes = 72 seconds',
            'Mark your script; practice with a timer',
          ],
        },
      },
      { say: 'Pace is not fixed. A fast clip of action may need 200 words a minute for a few seconds. A calm intro may sit lower. Choose it on purpose.' },
      { say: 'On a live broadcast you will rarely have a script. But for intros, promos and reads between plays you will, and the clock cannot wait.' },
      {
        solve: {
          title: 'How long is the read?',
          prompt: 'A pregame read has 225 words. You speak at 150 words per minute. How many seconds does it take?',
          answer: 90,
          unit: 'seconds',
          accept: ['1.5 minutes', '1:30'],
          hints: [
            'Divide the words by your pace: 225 ÷ 150 gives minutes.',
            '225 ÷ 150 = 1.5 minutes. Now turn minutes into seconds: multiply by 60.',
          ],
          solution: 'Time = 225 words ÷ 150 words per minute = 1.5 minutes. 1.5 × 60 = 90 seconds.',
          after: 'Ninety seconds. If the slot is 60, you cut 75 words, or practice a faster read.',
        },
      },
      {
        note: {
          prompt: 'Record yourself reading a paragraph for one minute. Write down how many words you read and how it sounded to you.',
          example: 'I read 160 words in a minute. I sounded rushed at the end and my "p" sounds popped.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Breathe low from the belly and take air at natural pauses. Speak from the chest, not the throat, and warm up before you go on air.',
      'At the microphone, stay a few inches away, keep a steady distance and turn slightly off-axis to avoid pops.',
      'Know your pace. Many speakers talk near 150 words a minute. Time of a read equals words divided by words per minute.',
      'A broadcast voice is trained like an athlete’s body: breath, warm-up and repetition.',
    ],
    words: [
      { term: 'plosive', means: 'a "p" or "b" sound that puffs air and makes a thump on a microphone' },
      { term: 'pop filter', means: 'a screen in front of a mic that breaks up bursts of air' },
      { term: 'off-axis', means: 'speaking slightly to the side of the mic, not straight into it' },
      { term: 'words per minute', means: 'how many words a person speaks in a minute, a measure of pace' },
      { term: 'on air', means: 'live, with the broadcast going out to listeners' },
    ],
    homework: {
      deed: 'Record a 60-second read and time it',
      how: 'Use your phone’s voice recorder. Read a 150-word paragraph aloud, standing, after a two-minute warm-up. Hold the phone a few inches away and a little to the side. Play it back and note any pops, thin sounds, or rushed spots, then record once more and compare. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'smb202-2',
    title: 'Play-by-play: pace, description, silence',
    minutes: 13,
    goals: [
      'Describe the action so a listener can see it, in present tense',
      'Match your pace to the play and give the score often',
      'Use silence and crowd sound on purpose',
    ],
    steps: [
      {
        say: 'Play-by-play is the voice of the game. On radio you are the listener’s eyes. On television you are a guide to what the picture cannot say.',
        board: {
          title: 'SMB 202 · Lesson 2: Play-by-play',
          lines: [
            'Describe what is happening, in the present tense',
            'Pace: slow with the game, fast with the action',
            'Give the score and time often',
            'Silence is a tool: let big moments breathe',
          ],
        },
      },
      { say: 'The first rule is to describe, not to judge. Say what the ball is doing, who has it and where. Opinions belong to the color commentator.' },
      {
        say: 'Use the present tense and active verbs. The action is happening now, so the call should too. "Lopez steals it" is better than "Lopez has stolen it."',
        board: {
          title: 'Describe it as it happens',
          lines: [
            'Who: the name, then the action',
            'Where: the spot on the court or field',
            'What: a strong verb (steals, drives, fires, scoops)',
            'Now: present tense, short phrases',
          ],
        },
      },
      { say: 'Say the name first. A listener who hears "Steals it, Lopez!" has to wait for the name. "Lopez steals it" gives the listener the name right away.' },
      {
        say: 'Radio and television call a game differently. On radio the voice carries everything. On television, the picture shows it, so say less and add more.',
        board: {
          title: 'Radio and television',
          lines: [
            'Radio: paint the picture, score and clock often',
            'TV: do not describe what viewers can see',
            'TV: name, context, what the picture cannot show',
            'Both: be accurate; never guess at a name',
          ],
        },
      },
      { say: 'Describe from the ball’s point of view. Follow it, and let the other players appear when they matter. A call that chases every body is hard to follow.' },
      { say: 'Accuracy beats flair. If you are not sure who has the ball, say "a Westfield player" until you are. A wrong name is worse than a short delay.' },
      {
        check: {
          ask: 'On radio, a goal has just been scored. Which call does the most for a listener who cannot see?',
          replies: [
            'Wow, what a goal!',
            'Park scored a goal and that was a great goal.',
            'Jess Park from the right side of the box, low and into the corner. Lakeview leads 3-2.',
          ],
          right: 2,
          why: 'It says who, where, how, and gives the score. The others give only emotion, or repeat the fact without telling the listener anything.',
        },
      },
      {
        lab: {
          title: 'Call a fast break',
          at: 0,
          intro: 'Come to the demonstration table. Leroy is running a clip of a fast break with the sound off. You will choose how to call it.',
          steps: [
            {
              do: 'Watch the clip with no sound',
              see: 'Westfield’s Lopez grabs a loose ball near midcourt. Two dribbles, a drive down the right side, a floater from eight feet. It drops as the buzzer sounds. Westfield 58, Eastside 57.',
            },
            {
              do: 'Choose the first words of your call',
              ask: 'Which opening works best for radio as she grabs the ball?',
              replies: [
                'Lopez has the loose ball at midcourt, and she is going!',
                'The Westfield team is playing well tonight.',
                'And a basketball is now being dribbled.',
              ],
              right: 0,
              why: 'It names the player and the place, with a verb and rising energy. The others say nothing a listener needs at that moment.',
            },
            {
              do: 'Time the buzzer',
              ask: 'The ball drops and the horn sounds. What should you do?',
              replies: [
                'Keep talking at full speed to describe the net',
                'Say "It’s good!", then pause and let the crowd roar',
                'Stay silent and do not say the score',
              ],
              right: 1,
              why: 'The moment is the crowd’s. A short call, then silence, lets listeners hear the arena. Give the score right after the roar fades.',
            },
            {
              do: 'Say the final score after the cheer',
              see: 'You wait a few seconds of arena noise, then say, "Westfield 58, Eastside 57, and that is the ballgame." Leroy nods. "That is the call: short, then the sound, then the facts."',
            },
          ],
          record: 'In your own words: why is the pause after the buzzer part of the call?',
          after: 'The pause is not empty. It is the roar of the crowd, and it makes the call land.',
        },
      },
      {
        say: 'Pace follows the game. Slow, easy talk when the ball is bouncing around midfield. Quicker phrases as the play builds. A big call, then silence.',
        board: {
          title: 'Pace and silence',
          lines: [
            'Slow action: relaxed and conversational',
            'Rising action: shorter phrases, faster, higher energy',
            'The peak: one clear call',
            'Then silence. Let the sound of the arena tell it.',
          ],
        },
      },
      { say: 'Do not shout for the sake of it. Raise your energy for the real peaks only, or the big moments will have nowhere left to go.' },
      { say: 'Give the score often, so anyone who has just tuned in is never lost for long. Many crews give it after every scoring play and every few minutes.' },
      { say: 'Avoid cliché. "He gave 110 percent" tells nobody anything. Say what you see: the sprint back on defense, the dive for the loose ball.' },
      { say: 'Preparation helps. Learn the names and numbers beforehand, keep a spotting board, and write a few facts on the page. You will use only some of them.' },
      {
        check: {
          ask: 'A defender makes a game-saving block and the crowd erupts. What do you do?',
          replies: [
            'Make a short, clear call, then let the crowd sound carry for a beat',
            'Talk over the crowd to keep the energy going',
            'Stop speaking for the rest of the quarter',
          ],
          right: 0,
          why: 'A short call, then silence, lets listeners feel the arena. Talking over it competes with the best sound you have. Silence does not mean you stop for good.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a play-by-play announcer do on radio that television mostly leaves to the picture?',
          look: ['describe', 'score', 'where', 'see', 'picture', 'eyes'],
          model: 'On radio the announcer is the listener’s eyes, describing who, where and what, and giving the score and clock often. On television the picture shows the action, so the announcer adds context.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a radio call',
          kind: 'write',
          prompt: 'Clip: Westfield’s Lopez grabs a loose ball near midcourt, dribbles twice, drives down the right side, and hits a floater from eight feet at the buzzer. Westfield wins 58-57. Write the call as it happens: 4 to 8 short sentences, present tense, with the final score.',
          starter: 'A basketball player did something and the game ended.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Between 30 and 110 words', words: [30, 110] },
            { name: 'Names Lopez', uses: 'Lopez' },
            { name: 'Gives the score, 58 and 57', uses: '58[\\s\\S]*57|57[\\s\\S]*58' },
            { name: 'Mentions the buzzer, horn or clock', uses: 'buzzer|horn|clock|seconds', flags: 'i' },
            { name: 'Uses present-tense action (steals, grabs, dribbles, drives, shoots)', uses: '\\b(steals|grabs|picks|scoops|snags|collects|dribbles|drives|pushes|races|cuts|rises|floats|lofts|shoots|launches|fires|lifts|takes|goes|has|gets|sprints|flips|lays|puts|beats|sinks|drops|spins|is (going|driving|dribbling|racing|rising|shooting))\\b', flags: 'i' },
            { name: 'No more than three exclamation marks', count: '!', max: 3 },
          ],
          hints: [
            'Start with the name and the place: "Lopez has the loose ball at midcourt."',
            'Follow each move with its own short sentence, then the buzzer and the score.',
          ],
          solution: 'Lopez has the loose ball at midcourt. Two dribbles, and she is gone. She drives down the right side. Floater from eight feet, up before the buzzer. It drops! Westfield 58, Eastside 57.',
          review: 'A short, present-tense call: name first, strong verbs, place, the buzzer and the score. Energy should rise with the play and not be spent in the first line.',
          after: 'Short sentences, strong verbs, then the score. Now say it aloud once, and time it.',
        },
      },
    ],
    recap: [
      'Describe what is happening, in the present tense, with the name first and strong verbs. Opinions belong to the color commentator.',
      'On radio you are the listener’s eyes: give names, places, the score and the clock often. On television, say less and add what the picture cannot.',
      'Match your pace to the action: relaxed on slow play, faster as it builds, one clear call at the peak.',
      'Silence is a tool. After a big moment, pause and let the crowd tell it, then give the score.',
    ],
    words: [
      { term: 'play-by-play', means: 'the announcer who describes the action as it happens' },
      { term: 'spotting board', means: 'a sheet of names and numbers that helps an announcer name every player fast' },
      { term: 'present tense', means: 'verbs that say the action is happening now, as in "she drives"' },
      { term: 'call', means: 'an announcer’s description of a play or a moment' },
      { term: 'crowd sound', means: 'the noise of the arena, treated as part of the broadcast' },
    ],
    homework: {
      deed: 'Call two minutes of a game aloud and record it',
      how: 'Play a game clip with the sound off (or watch a live game) and call it into your phone’s recorder: name first, present tense, score and clock at least every two minutes. Listen back. Count how often you gave the score and where you talked over a big moment. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'smb202-3',
    title: 'Color commentary and studio shows',
    minutes: 13,
    goals: [
      'Add analysis that explains why something happened, without talking over the call',
      'Work with a play-by-play partner and a producer',
      'Read a show rundown and work out its timing',
    ],
    steps: [
      {
        say: 'The play-by-play tells you what happened. The color commentator tells you why. Together they are a duet, and today we learn both parts of it.',
        board: {
          title: 'SMB 202 · Lesson 3: Color and studio',
          lines: [
            'Play-by-play: what. Color: why and what it means',
            'Wait for the pause. Never talk over the call.',
            'One idea at a time; a story only if it helps',
            'A studio show runs on a rundown and a clock',
          ],
        },
      },
      { say: 'Be honest about the game. If a team is making mistakes, say so kindly and plainly. Listeners can tell when a commentator is only cheering.' },
      { say: 'Many color commentators are former players or coaches, and what they bring is insight: what the defense was doing, what the pitcher was setting up.' },
      {
        say: 'Good color has three jobs. Explain the play. Add a fact or story the audience does not know. And bring the emotion of the moment, briefly.',
        board: {
          title: 'The three jobs of color',
          lines: [
            'Explain: "That works because the weak side is empty."',
            'Add: a stat, a story or a detail the viewer lacks',
            'Feel: a short reaction at the big moments',
            'Always short: one clear idea per turn',
          ],
        },
      },
      { say: 'Timing is the craft. The play-by-play announcer sets up the pause: "What did you see there?" You fill it with one idea and give the mic back.' },
      { say: 'Prepare as a pair. Agree on signals: a raised hand when you have a thought, a nod when you are done. Small signals prevent collisions.' },
      { say: 'Do not talk over a live call. Wait for the dead ball, the timeout or the break between plays. Practice sensing where those gaps will be.' },
      {
        check: {
          ask: 'The play-by-play announcer says, "And a free kick for Eastside. What did you see?" What should the color commentator do?',
          replies: [
            'Say what the foul was and why the referee called it, in one or two sentences',
            'Read the player’s entire career statistics',
            'Say nothing, because color is only for goals',
          ],
          right: 0,
          why: 'The announcer has asked a question and set up a gap. A short, clear explanation is exactly what color is for.',
        },
      },
      {
        check: {
          ask: 'A color commentator gets a stat from a fan website. What should she do before saying it on air?',
          replies: [
            'Say it fast so nobody can question it',
            'Avoid stats altogether',
            'Check it against the official stats and note what date it covers',
          ],
          right: 2,
          why: 'Official stats come from the league or the scorer. A stat on air goes to thousands of people, so it must be correct and dated.',
        },
      },
      {
        lab: {
          title: 'Turn a number into insight',
          at: 2,
          intro: 'Come to the stats board. Hana has a number for you. A number alone is not color. We will make it explain something.',
          steps: [
            {
              do: 'Read the number on the board',
              see: 'Hana points: "Rivera is hitting .250 but her on-base percentage is .350." On-base percentage counts how often a batter reaches base, walks included.',
            },
            {
              do: 'Choose the color line',
              ask: 'Which line best turns this into color for the viewer?',
              replies: [
                'Rivera has a .350 on-base percentage.',
                'She hits .250, but reaches base 35 percent of the time because she draws walks.',
                'Rivera is a very good hitter.',
              ],
              right: 1,
              why: 'It explains why the numbers differ, and what the number means for the team. A bare number or an opinion does not.',
            },
            {
              do: 'Ask Hana where the number came from',
              see: 'Hana checks the source before she lets you say it. "These are through last night. Say \'through Tuesday,\' so people know how fresh it is." You mark the date on your card.',
            },
            {
              do: 'Decide when to say it',
              ask: 'When do you work it in?',
              replies: [
                'Over the pitch, as the ball is thrown',
                'Never, since it is too complicated',
                'Between pitches or at a break, when the call is not live',
              ],
              right: 2,
              why: 'Color waits for a gap. Between pitches or during a break is when listeners can take in a number without missing the play.',
            },
          ],
          record: 'In your own words: what is the difference between a number and a piece of color?',
          after: 'A number is a fact. Color is the fact plus what it means. Hana will check your source either way.',
        },
      },
      {
        say: 'Now the studio show: pregame, halftime, postgame. A host leads, analysts react, and everything is timed to a plan. That plan is the rundown.',
        board: {
          title: 'A show rundown',
          lines: [
            'Host opens: 1:00',
            'Segment 1 (highlights + analysis): 5:00',
            'Break: 2:00 · Segment 2 (preview): 5:00',
            'A show is a clock with a story in each block',
          ],
        },
      },
      {
        say: 'Studio shows live on timing. A time the show must hit exactly, for a break or the end of the show, is a hard out. The host lands the segment on it.',
        board: {
          title: 'Show timing words',
          lines: [
            'Rundown: the plan, segment by segment',
            'Hard out: a time you must finish on, exactly',
            'Tease: a short promo for what is coming after the break',
            'Wrap: finish the thought now',
          ],
        },
      },
      { say: 'The producer builds the rundown and talks in the host’s ear through an earpiece called an IFB. When she says "wrap," you wrap.' },
      { say: 'Preparation for a host means reading the rundown, knowing the first and last line of each segment, and having one question ready for each guest.' },
      { say: 'Hosts keep the show moving, ask the analyst the question a viewer would ask, and stay fair enough to be trusted. Analysts keep answers short.' },
      {
        solve: {
          title: 'Timing a studio show',
          prompt: 'A half-hour show has 3 commercial breaks of 2 minutes each, and the rest is 4 equal segments. How many minutes is each segment?',
          answer: 6,
          unit: 'minutes',
          hints: [
            'First find the commercial time: 3 breaks × 2 minutes.',
            'Subtract it from 30 minutes, then divide what is left by 4 segments.',
          ],
          solution: 'Commercials: 3 × 2 = 6 minutes. Content: 30 − 6 = 24 minutes. 24 ÷ 4 = 6 minutes per segment.',
          after: 'Six minutes a segment. If one runs long, another gets shorter, and the producer makes that call.',
        },
      },
      {
        note: {
          prompt: 'Watch a studio show and write down one thing the analyst explained that the picture did not show. Say why it helped.',
          example: 'He said the offense lined up three receivers to the left to pull the safety over. That explained why the running back got free.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the color',
          kind: 'write',
          prompt: 'Lopez’s floater just dropped to win it. Notes: Eastside’s center, Grant, was the only defender back; Grant has five blocked shots tonight; Lopez stopped at eight feet instead of taking the ball to the rim. Write 2 to 4 sentences of color that explain why the shot worked.',
          starter: 'Great shot. Wow.',
          tests: [
            { name: 'Between 2 and 4 sentences', sentences: [2, 4] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Explains why (because, which is why, so)', uses: 'because|which is why|that is why|that.s why|so she|so lopez|since', flags: 'i' },
            { name: 'Uses the notes (Grant, the blocks, eight feet or the rim)', uses: 'Grant|block|eight feet|8 feet|rim', flags: 'i' },
            { name: 'No empty superlatives (amazing, unbelievable, incredible)', lacks: '\\b(amazing|unbelievable|incredible)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what Lopez saw: Grant was the only one back, and she has five blocks tonight.',
            'Then say why the floater worked: she stopped short of the rim, so Grant could not reach the ball.',
          ],
          solution: 'That is a smart finish. Grant was the only Eastside player back, and she has five blocks tonight, so Lopez never took the ball all the way to her. She stopped at eight feet and floated it over Grant’s reach, which is why the shot was there.',
          review: 'Two to four sentences that explain why the play worked, using the notes, with a reason word such as because, and no empty superlatives. The voice is the color commentator’s, not the play-by-play’s.',
          after: 'Explain, add, feel: in that order. Then hand the call back.',
        },
      },
    ],
    recap: [
      'Play-by-play says what happened. Color says why, adds a fact or a story, and gives a short reaction. One clear idea at a time.',
      'Wait for a gap: the dead ball, the timeout or the pause the play-by-play leaves. Never talk over a live call.',
      'A number becomes color when you say what it means. Check where the number came from and what date it covers.',
      'A studio show runs on a rundown and a clock, and the producer talks to the host through an IFB earpiece.',
    ],
    words: [
      { term: 'color commentary', means: 'analysis that explains why plays happen and adds facts and stories' },
      { term: 'rundown', means: 'the producer’s timed plan of every segment of a show' },
      { term: 'IFB', means: 'the earpiece through which a producer talks to the on-air host' },
      { term: 'segment', means: 'one timed block of a show between commercial breaks' },
      { term: 'on-base percentage', means: 'how often a batter reaches base, counting walks as well as hits' },
    ],
    homework: {
      deed: 'Write a 3-segment rundown for a 30-minute postgame show',
      how: 'Make a table with a time, a segment, who is on and what it covers. Include an open, three segments, two commercial breaks, and a sign-off that add up to 30 minutes exactly. Check that your total is right, then write one question the host asks the analyst in each segment. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'smb202-4',
    title: 'Production: cameras, replays, the truck',
    minutes: 13,
    goals: [
      'Name the main roles in a broadcast truck and what each does',
      'Follow how a director calls cameras and a producer calls replays',
      'Work out the length of a slow-motion replay',
    ],
    steps: [
      {
        say: 'Behind every voice is a crew. A live game is built in real time by a team in a truck, and everyone speaks the same short language.',
        board: {
          title: 'SMB 202 · Lesson 4: The truck',
          lines: [
            'Producer: the story and the replays',
            'Director: calls the cameras and shots',
            'Technical director: presses the buttons',
            'Replay, graphics, audio: each does one job',
          ],
        },
      },
      { say: 'The truck is a mobile control room outside the stadium. Inside, a crew watches many pictures at once and chooses, every few seconds, what viewers see.' },
      { say: 'Some games are now produced from a control room far away, the camera feeds sent over fiber or the internet. The jobs and the language are the same.' },
      {
        say: 'Start with the people. Each has a job, and a broadcast works only when each one does it and trusts the others to do theirs.',
        board: {
          title: 'Who is in the truck',
          lines: [
            'Producer: decides what story and which replays',
            'Director: chooses and calls the shots',
            'Technical director (TD): operates the switcher',
            'Replay, graphics and audio operators; camera crews',
          ],
        },
      },
      { say: 'There are many cameras on a big game: some on tripods, some handheld on the sideline, some high above. Each operator frames a different view.' },
      { say: 'The producer thinks about the story: what does the audience need to see next? The director thinks about the picture: which camera shows it best?' },
      {
        say: 'The director calls shots aloud: "Ready camera two. Take two." The technical director presses the button on "take." Everyone hears it and prepares.',
        board: {
          title: 'The language of the truck',
          lines: [
            '"Ready two": camera 2 and the TD get set',
            '"Take two": the TD cuts to camera 2',
            '"Dissolve to three": a slower blend',
            '"Roll replay" (often the producer): the clip plays',
          ],
        },
      },
      { say: 'The graphics operator puts the score, the clock and names on screen. A wall of monitors shows every camera, so a mistake is caught at once.' },
      { say: 'Ready, then take. Always in that order. It keeps the whole crew a step ahead, and it is why a live broadcast rarely misses.' },
      {
        check: {
          ask: 'Who actually presses the button that puts a camera on the air?',
          replies: [
            'The announcer',
            'The camera operator',
            'The technical director, when the director says "take"',
            'The sound engineer',
          ],
          right: 2,
          why: 'The director chooses and calls the shot. The technical director operates the switcher that puts it on air. Camera operators frame the picture.',
        },
      },
      {
        lab: {
          title: 'Listen in on the truck',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has patched the truck’s intercom into your headset. Listen as they build one replay.',
          steps: [
            {
              do: 'Listen as the play happens',
              see: 'A midfielder is fouled near the box. The producer says, "We need that again. Give me the angle from four." A voice answers, "Replay ready."',
            },
            {
              do: 'Decide who cues the clip',
              ask: 'Who finds the foul in the recorded video and plays it?',
              replies: [
                'The replay operator',
                'The graphics operator',
                'The color commentator',
              ],
              right: 0,
              why: 'The replay operator records every camera and can find, cue and play any moment. The graphics operator makes the on-screen text.',
            },
            {
              do: 'Hear the director call the cut',
              see: 'The producer: "Roll replay." The director: "Take replay." On the monitor, the foul runs again from a second angle, in slow motion, with a "REPLAY" tag in the corner. Then: "Ready two. Take two." Back to live.',
            },
            {
              do: 'Check the audio',
              ask: 'The announcers are talking over the replay. Who mixes the crowd, announcers and effects?',
              replies: [
                'The director',
                'The camera operator',
                'The audio engineer, known as the A1',
              ],
              right: 2,
              why: 'The A1 balances every microphone and sound so listeners hear clearly. Leroy does this job. The director chooses the pictures.',
            },
          ],
          record: 'In your own words: why do truck crews say "ready" before "take"?',
          after: 'A whole crew moving as one, because everyone knows what comes next.',
        },
      },
      {
        say: 'Replays are the producer’s most useful tool. They explain a play, settle an argument, and show a missed angle. Used well, they add to the story.',
        board: {
          title: 'Replays',
          lines: [
            'Record every camera, all game long',
            'Choose the best angle, not just the closest',
            'Slow motion shows detail; normal speed shows flow',
            'Replay only when the live action is quiet',
          ],
        },
      },
      { say: 'The cardinal rule is never to replay over live action. Wait for the dead ball. Miss a live play to show a replay, and the audience notices.' },
      { say: 'Announcers wear headsets that let the producer speak to them. Good ones hear "stand by" and "replay coming" without losing the call.' },
      { say: 'Cameras tell their own story. A wide shot gives the whole field. A tight shot gives a face. A good director mixes the two so the viewer gets both.' },
      {
        solve: {
          title: 'How long is the replay?',
          prompt: 'A clip lasts 8 seconds at normal speed. It is replayed at half speed. How many seconds does the replay last?',
          answer: 16,
          unit: 'seconds',
          hints: [
            'At half speed, everything takes twice as long.',
            'Multiply the normal length by 2.',
          ],
          solution: 'Half speed means the same action is stretched over twice the time. 8 seconds × 2 = 16 seconds.',
          after: 'Sixteen seconds. That is a long time on a live broadcast, so the producer picks which replays earn that much.',
        },
      },
      {
        check: {
          ask: 'The play is live and the ball is in the corner. The producer wants to show a replay. What should the crew do?',
          replies: [
            'Wait for the whistle or a dead ball, then roll the replay',
            'Cut to the replay right away so the audience does not miss it',
            'Skip all replays for the whole game',
          ],
          right: 0,
          why: 'Interrupting live action risks the audience missing the next play. Replays go in the gaps, and the producer lines them up while play continues.',
        },
      },
      {
        note: {
          prompt: 'Watch two minutes of a live game and count how many times the picture changes. Which camera angles do you see?',
          example: 'I counted 14 cuts in two minutes: wide field, a tight shot of the coach, and a slow-motion replay from behind the net.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A broadcast truck is a team: the producer shapes the story, the director calls the shots, the technical director presses the buttons.',
      'Replay, graphics and audio operators each do one job. The audio engineer (the A1) mixes every sound the listener hears.',
      '"Ready" comes before "take," always. It keeps the whole crew a step ahead of the show.',
      'Replays go in the gaps, never over live play, and a slow-motion replay takes longer than the original clip.',
    ],
    words: [
      { term: 'producer', means: 'the person who decides the story and the replays of a broadcast' },
      { term: 'director', means: 'the person who chooses and calls the cameras and shots' },
      { term: 'technical director', means: 'the operator who presses the buttons on the switcher' },
      { term: 'switcher', means: 'the control board that chooses which picture goes on air' },
      { term: 'replay operator', means: 'the person who records, finds and plays back clips' },
      { term: 'A1', means: 'the audio engineer who mixes the sound of a broadcast' },
    ],
    homework: {
      deed: 'Watch 10 minutes of a live game and log every shot change',
      how: 'Watch a live or recorded game. For 10 minutes, write the time and the kind of shot each time the picture changes: wide, tight, replay, graphic. Note when a replay ran and whether it interrupted live play. Then write which crew roles you think made each choice. 30 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are about to go on air for a three-hour game. Which habit will best protect your voice?',
    replies: [
      'Speak from the throat so you sound sharper',
      'Warm up, breathe from the belly and sip water',
      'Clear your throat hard before every segment',
      'Shout the first hour to sound exciting',
    ],
    right: 1,
    why: 'Low breath, a warm-up and water keep the voice relaxed and steady. Throat-voice, hard throat-clearing and shouting strain it, and a long game asks a lot.',
  },
  {
    ask: 'Your "p" and "b" sounds thump on the recording. What do you try first?',
    replies: [
      'Turn slightly off to the side of the mic or add a pop filter',
      'Speak much louder',
      'Move far away from the mic',
      'Tap the mic to test it',
    ],
    right: 0,
    why: 'The thump is a burst of air hitting the mic. A little off-axis, or a pop filter, breaks it up.',
  },
  {
    ask: 'A script has 300 words. You speak at 150 words a minute. How long will it take?',
    replies: [
      '30 seconds',
      '1 minute',
      '3 minutes',
      '2 minutes',
    ],
    right: 3,
    why: 'Time = words ÷ words per minute = 300 ÷ 150 = 2 minutes.',
  },
  {
    ask: 'Which radio call gives a listener the most?',
    replies: [
      'What a play!',
      'Baker takes the pass at the top of the circle and fires. Saved by Ruiz. Still 2-2, six minutes left.',
      'Something just happened on the ice.',
      'The goalie made a save.',
    ],
    right: 1,
    why: 'It names the players, the place and the result, then gives the score and the clock. The others tell the listener almost nothing.',
  },
  {
    ask: 'The winning basket drops at the buzzer and the arena erupts. What is the best play-by-play move?',
    replies: [
      'Keep talking over the crowd without a break',
      'Describe the last ten minutes of the game',
      'Make a short clear call, let the crowd sound carry a beat, then give the score',
      'Say nothing about the score the whole night',
    ],
    right: 2,
    why: 'A short call, then silence, lets listeners hear the moment. The score follows once the roar fades.',
  },
  {
    ask: 'What is a color commentator’s main job?',
    replies: [
      'Call every pass in the same way the play-by-play does',
      'Explain why a play worked and add a fact or story the audience does not have',
      'Read the box score aloud over live play',
      'Argue with the play-by-play announcer',
    ],
    right: 1,
    why: 'Color explains and adds. It waits for a gap and gives one clear idea, then hands the call back.',
  },
  {
    ask: 'A batter hits .250 but her on-base percentage is .350. Which statement is the best color?',
    replies: [
      'She is a good hitter.',
      'She hits .250, which is average.',
      'Her on-base percentage is .350.',
      'She hits just .250 but reaches base more often because she draws walks.',
    ],
    right: 3,
    why: 'It explains why the numbers differ and what that means. A bare number or an opinion does not.',
  },
  {
    ask: 'A half-hour show has 2 commercial breaks of 3 minutes each, and the rest is 3 equal segments. How long is each segment?',
    replies: [
      '8 minutes',
      '10 minutes',
      '6 minutes',
      '12 minutes',
    ],
    right: 0,
    why: 'Commercials: 2 × 3 = 6 minutes. Content: 30 − 6 = 24. 24 ÷ 3 = 8 minutes per segment.',
  },
  {
    ask: 'In a broadcast truck, who calls "ready two, take two"?',
    replies: [
      'The audio engineer',
      'The replay operator',
      'The color commentator',
      'The director',
    ],
    right: 3,
    why: 'The director chooses and calls the shots. The technical director then presses the button on "take."',
  },
  {
    ask: 'A clip of 6 seconds is shown at half speed. How long does the replay last?',
    replies: [
      '3 seconds',
      '6 seconds',
      '12 seconds',
      '24 seconds',
    ],
    right: 2,
    why: 'At half speed the action takes twice as long: 6 × 2 = 12 seconds.',
  },
];
