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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'smb202-5',
    title: 'Drills: copy you can read cold',
    minutes: 13,
    goals: [
      'Mark a script so you breathe, pause and stress the right words',
      'Rewrite print-style sports copy so it sounds natural aloud',
      'Work out how long a read runs when the pace changes',
    ],
    steps: [
      {
        say: 'In lesson one you learned breath, chest voice and the mic. Today we practice until it is automatic, on copy you have never seen before.',
        board: {
          title: 'SMB 202 · Lesson 5: Copy you can read cold',
          lines: [
            'A cold read: you see the words for the first time on air',
            'Scan ahead: your eyes stay one line in front of your voice',
            'Mark it: slashes for breaths, underlines for stress',
            'Write for the ear: short sentences, numbers as you say them',
          ],
        },
      },
      { say: 'Copy written for a page is not copy written for the ear. A listener cannot reread. If a sentence is hard to say, it is hard to hear.' },
      {
        say: 'Mark your copy before you read it. One slash for a short breath, two for a long one, an underline under the word that carries the meaning.',
        board: {
          title: 'Marking a script',
          lines: [
            'One slash: a quick breath. Two: a full stop and a breath',
            'Underline the one word that matters most in a phrase',
            'Circle names you might trip on and write them as they sound',
            'Use a pencil, big type and double spacing',
          ],
        },
      },
      { say: 'Stress changes meaning. "Lopez scored in the FIRST half" and "LOPEZ scored in the first half" answer different questions. Stress what is new.' },
      { say: 'Names are where announcers get caught. Circle each one and write it as it sounds, such as "ZAH-vee-er." If you are unsure, ask first.' },
      {
        say: 'Write for the ear. Print packs a score in parentheses. Aloud, you say "Lakeview beat Westfield, twenty-four to twenty-one." Spell out what you say.',
        board: {
          title: 'Write for the ear',
          lines: [
            'One idea per sentence; about 15 words is plenty',
            'Say scores in words: "twenty-four to twenty-one"',
            'Round long numbers: "just over two hundred yards"',
            'No parentheses; no stacked clauses',
          ],
        },
      },
      { say: 'Say the job before the name. "Quarterback Marcus Reed" lets the ear settle on who he is before the name arrives.' },
      { say: 'Warm up before a cold read, too. Two minutes of humming and lip trills means the first sentence comes out as clear as the last.' },
      { say: 'Keep your place with a pencil or a finger as you read. Losing your spot on air is a mistake you can prevent for free.' },
      { say: 'Read ahead with your eyes while your voice finishes the line. If you read word by word, you will stumble at the first surprise on the page.' },
      {
        check: {
          ask: 'You are reading cold and see a long name you cannot say. What do you do first?',
          replies: [
            'Skip the name and say "the player"',
            'Say it as best you can and move on fast',
            'Stop the read and make a face at the mic',
            'Ask for the pronunciation before you go on air, and mark it',
          ],
          right: 3,
          why: 'A name said wrong is a mistake the player hears too. Ask the team contact or the player, then write it as it sounds. Skipping it is only for emergencies.',
        },
      },
      {
        check: {
          ask: 'Which version is best for the ear?',
          replies: [
            'Lakeview (11-3) won 24-21 on Friday.',
            'Lakeview won on Friday, twenty-four to twenty-one. That makes them eleven and three.',
            'Final: LV 24, WF 21.',
          ],
          right: 1,
          why: 'It is two short sentences with the numbers written as you say them. The others are print shorthand that you would have to translate aloud as you read.',
        },
      },
      {
        lab: {
          title: 'Mark it and read it cold',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has a page you have never seen. You will mark it, then read it, and he will tell you what the mic heard.',
          steps: [
            {
              do: 'Scan the page before you speak',
              see: 'The page is a 100-word pregame read. It holds two long names, a record, and a sentence of 38 words with three commas and a dash.',
            },
            {
              do: 'Split the 38-word sentence',
              ask: 'What is the best way to handle it?',
              replies: [
                'Read it in one breath at top speed',
                'Cut it into two or three short sentences, with a breath mark at each break',
                'Skip it',
              ],
              right: 1,
              why: 'A sentence you cannot say in one comfortable breath will not be heard well either. Shorter sentences and breath marks keep the meaning clear.',
            },
            {
              do: 'Read it aloud, eyes one line ahead',
              see: 'The meter stays steady. Leroy hears one stumble on a name you did not circle. "That is the one you skipped marking. Mark every name."',
            },
            {
              do: 'Read it again after marking the name',
              ask: 'Why does the second read sound better?',
              replies: [
                'You prepared the one place you were likely to trip',
                'You read faster',
                'The mic was turned up',
              ],
              right: 0,
              why: 'Marking removes surprises. Nobody reads perfectly cold, but you can see the traps coming and be ready for them.',
            },
          ],
          record: 'In your own words: what three marks do you put on a script, and why?',
          after: 'Slashes, underlines, circled names. Ninety seconds of marking can save you from a mistake the whole audience hears.',
        },
      },
      {
        say: 'Now timing with a changing pace. A call is rarely one speed. You may open calm, then speed up for a rush, so time each stretch on its own.',
        board: {
          title: 'Timing a read with two paces',
          lines: [
            'Time of each part = words ÷ words per minute',
            'Add the parts, then change minutes to seconds',
            'Example: 60 words at 120 wpm = 0.5 min = 30 s',
            'Check the total against the slot you were given',
          ],
        },
      },
      {
        solve: {
          title: 'A read at two speeds',
          prompt: 'A 270-word read starts with 90 words at 180 words per minute (a fast clip). The other 180 words are at 150 words per minute. How many seconds in all?',
          answer: 102,
          unit: 'seconds',
          hints: [
            'Time each part: 90 ÷ 180 minutes, then 180 ÷ 150 minutes.',
            'That is 0.5 minutes plus 1.2 minutes. Add them, then multiply by 60.',
          ],
          solution: 'Part one: 90 ÷ 180 = 0.5 min. Part two: 180 ÷ 150 = 1.2 min. Total 1.7 min × 60 = 102 seconds.',
          after: 'A hundred and two seconds. If the slot is ninety, you know the read needs about thirty words cut.',
        },
      },
      { say: 'Always time a read before you go live, and then read it once at your real pace, not the pace you hope for. Hopeful pace runs out on air.' },
      {
        note: {
          prompt: 'Think of a sports story from the news. Write the first two sentences again the way you would say them aloud, in your own words.',
          example: 'Print: "The Hawks (9-2) topped the Bears 3-1." Aloud: "The Hawks beat the Bears, three to one. That makes them nine and two."',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write it for the ear',
          kind: 'write',
          prompt: 'Rewrite this print copy as a radio read: "The Lakeview Lions (11-3) defeated the Westfield Wolves 24-21 Friday, with QB Marcus Reed going 18-of-26 for 231 yards." Use 3 to 6 short sentences.',
          starter: 'The Lakeview Lions (11-3) defeated the Westfield Wolves 24-21 Friday, with QB Marcus Reed going 18-of-26 for 231 yards.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Names Lakeview and Reed', uses: 'Lakeview[\\s\\S]*Reed|Reed[\\s\\S]*Lakeview' },
            { name: 'No parentheses', lacks: '[()]' },
            { name: 'No digit-to-digit scores like 24-21', lacks: '\\d\\s?[-–]\\s?\\d' },
          ],
          hints: [
            'Split it: one sentence for the result, one for Reed, one for the record.',
            'Spell out the scores as you would say them: "twenty-four to twenty-one."',
          ],
          solution: 'Lakeview beat Westfield on Friday night, twenty-four to twenty-one. Quarterback Marcus Reed led the way. He completed eighteen of his twenty-six passes. That is two hundred and thirty-one yards. The win makes Lakeview eleven and three.',
          review: 'Short sentences, numbers written as they are said, no parentheses or print shorthand, and the names kept. The copy should be easy to read aloud on the first try.',
          after: 'Now read it aloud once and time it. If you stumbled, split the sentence again.',
        },
      },
    ],
    recap: [
      'Mark copy before you read it: slashes for breaths, underlines for stress, circled names written as they sound.',
      'Write for the ear: short sentences, scores and numbers spelled as you say them, no parentheses.',
      'Time each stretch of a read at its own pace: words divided by words per minute, then add.',
      'Nobody reads cold perfectly. You prepare the traps you can see.',
    ],
    words: [
      { term: 'cold read', means: 'reading copy aloud that you have not seen before' },
      { term: 'breath mark', means: 'a slash on a script that shows where to take a breath' },
      { term: 'stress', means: 'the word you say a little louder or longer to carry the meaning' },
      { term: 'copy', means: 'the written words an announcer reads aloud' },
    ],
    homework: {
      deed: 'Mark and read three short sports stories aloud, then record one',
      how: '1. Print or copy three short sports news paragraphs. 2. Mark each with slashes, underlines and circled names, and write the names as they sound. 3. Rewrite any score or number the way you would say it. 4. Read each aloud, then record the best one on your phone and play it back. Keep the marked pages. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'smb202-6',
    title: 'Messy action: fast play, errors and delays',
    minutes: 13,
    goals: [
      'Call fast, crowded action by following the ball and naming the player first',
      'Correct a mistake on air calmly and move on',
      'Handle a delay, such as an injury, without guessing or going silent for long',
    ],
    steps: [
      {
        say: 'Lesson two gave you the basics. Real games are messier: players cross, play stops, and you will get a name wrong. Today we practice that.',
        board: {
          title: 'SMB 202 · Lesson 6: Messy action',
          lines: [
            'Fast play: follow the ball, name first, short phrases',
            'A mistake: correct it once, plainly, and go on',
            'A delay: say what you know, fill with prepared facts',
            'Never guess about an injury',
          ],
        },
      },
      { say: 'In fast action, drop the extras. Keep to who has the ball and where it is going. The listener can wait for the rest.' },
      {
        say: 'A pass-and-shot might last four seconds. That is room for four short phrases, not one long sentence. Aim for three to five words each.',
        board: {
          title: 'Four seconds, four phrases',
          lines: [
            'Ruiz to Baker.',
            'Back to Ruiz, he turns.',
            'Shoots!',
            'Saved by the keeper. Corner kick.',
          ],
        },
      },
      {
        say: 'If two players cross and you lose track, say what you are sure of: "A Westfield player has it." Then name him when you see the number again.',
        board: {
          title: 'Lost track? Say what you know',
          lines: [
            '"A Westfield player has it."',
            'Find the number or the color of the jersey',
            'Then name him: "It is Reyes."',
            'A short accurate call beats a confident wrong one',
          ],
        },
      },
      {
        say: 'Everyone slips. If you call the wrong name, fix it once, calmly: "Correction, that was Ruiz." Then move on. Do not apologize at length.',
        board: {
          title: 'Fixing an error on air',
          lines: [
            'Say it once: "Correction, that was Ruiz."',
            'Calm voice, same pace as before',
            'No long apology; the game is the story',
            'Wrong fact? Same rule: "fourteen, not twelve"',
          ],
        },
      },
      { say: 'Keep your spotting board in front of you, with numbers and positions. In a scramble your eyes go to the board, then back to the ball.' },
      { say: 'Wrong facts get the same treatment. "Sorry, that is fourteen points, not twelve." A quick fix builds trust. Hiding a mistake or ignoring it loses it.' },
      {
        say: 'Now a delay. A player is down, play stops, and the crowd goes quiet. The audience wants to know what is happening, and you may not know.',
        board: {
          title: 'When play stops for an injury',
          lines: [
            'Say what you can see: the player is down, trainers are out',
            'Do not guess at the injury or its cause',
            'Use the time for the score, the clock and prepared notes',
            'Wish the player well; wait for the team to say more',
          ],
        },
      },
      { say: 'Guessing about an injury can be wrong, and it can frighten a family listening. Say what you see, and leave the rest to the team and the doctors.' },
      { say: 'Prepared notes are for moments like this. Keep a page of facts: records, streaks, a story about the school. Use two or three, not twenty.' },
      {
        check: {
          ask: 'You called "Jackson" but the player was Reyes. The play is over. What do you say?',
          replies: [
            'Nothing, since no one noticed',
            'A long apology about how you misread the numbers',
            '"Correction, that was Reyes," and then go on with the game',
          ],
          right: 2,
          why: 'A quick, calm fix is honest and keeps the call moving. Saying nothing leaves a wrong name on the record. A long apology takes attention from the game.',
        },
      },
      {
        check: {
          ask: 'A player is down and trainers are on the field. Which line is best?',
          replies: [
            'He looks like he tore something. That is probably a season-ender.',
            'Reyes is down at midfield. Trainers are out. Westfield leads fourteen to ten.',
            '(Silence for two minutes)',
          ],
          right: 1,
          why: 'It says what you can see and gives the score and clock. The first guesses about an injury. A long silence leaves the listener wondering whether the broadcast failed.',
        },
      },
      {
        lab: {
          title: 'A fast break, a slip and a delay',
          at: 0,
          intro: 'Come to the demonstration table. Leroy has a clip with three trouble spots in it. We will call each one.',
          steps: [
            {
              do: 'Watch a six-second scramble in front of the goal',
              see: 'Four players collide. The ball squirts loose, a Lakeview player taps it, and it rolls just wide. You are not sure who made the last touch.',
            },
            {
              do: 'Choose your call for the last touch',
              ask: 'Which call is best when you are unsure?',
              replies: [
                'Park taps it, wide! (a guess, said with confidence)',
                'A Lakeview player taps it, and it rolls wide of the post.',
                'Something happened and the ball is out.',
              ],
              right: 1,
              why: 'It says what you saw and nothing you did not. A confident wrong name is worse than a short, accurate phrase.',
            },
            {
              do: 'Hear that the replay shows it was Park',
              see: 'The replay is clear. Leroy nods at the mic. The delay between the play and the replay is only a few seconds.',
            },
            {
              do: 'Choose the correction',
              ask: 'What do you say when the replay shows it was Park?',
              replies: [
                '"And that was Park, by the way." — then on with the call',
                'A two-minute explanation of the confusion',
                'Say nothing about it',
              ],
              right: 0,
              why: 'The audience hears the name once, calmly, and the game goes on. You do not have to say you were wrong. You only have to set it right.',
            },
          ],
          record: 'In your own words: what do you do when you are not sure who made a play?',
          after: 'Say what you saw. Add the name when you know it. Listeners trust an announcer who is careful.',
        },
      },
      { say: 'Prepare for the bad moments before the game. Ask the team for the name of the trainer and the usual way they share news of an injury.' },
      { say: 'Dead air is a gap with no sound at all. Crowd noise is not dead air. A pause full of cheering is fine. A pause full of nothing is not.' },
      {
        explain: {
          ask: 'In your own words: how do you handle a mistake on air, and why is that better than hiding it?',
          look: ['correct', 'once', 'calm', 'trust', 'move', 'honest'],
          model: 'Fix it once, calmly, in a short phrase, then go on. It is honest and it keeps the broadcast moving. Listeners trust an announcer who corrects errors more than one who hides them.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fill an injury delay',
          kind: 'write',
          prompt: 'Westfield’s Reyes is down at midfield. Trainers are on the field. It is 14-10, Westfield, with six minutes left in the fourth. Write what you say on air: 3 to 6 sentences, with no guesses about the injury.',
          starter: 'He looks hurt. It might be his knee.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names Reyes', uses: 'Reyes' },
            { name: 'Mentions the trainers', uses: 'trainer', flags: 'i' },
            { name: 'Gives the score, 14 and 10', uses: '14[\\s\\S]*10|10[\\s\\S]*14|fourteen[\\s\\S]*ten|ten[\\s\\S]*fourteen', flags: 'i' },
            { name: 'No guess at the injury', lacks: 'knee|ankle|broken|torn|tore|fracture|concussion|ACL|serious|season-ender', flags: 'i' },
          ],
          hints: [
            'Say what you can see: where Reyes is, who has come out to him.',
            'Then give the score and the time left, and wish him well.',
          ],
          solution: 'Reyes is down near midfield. The Westfield trainers are on the field with him. We will let them do their work. Westfield leads fourteen to ten, with six minutes left in the fourth quarter. Our best wishes to number twenty-two.',
          review: 'Plain facts only: who is down, who is helping, the score and the clock. No guesses about the injury, and a short human note. A good announcer keeps the listener informed without claiming to know more than the team does.',
          after: 'Facts, the score, a kind word. That is how you fill a delay without guessing.',
        },
      },
    ],
    recap: [
      'In fast play, follow the ball and keep to short phrases with the name first. Say only what you are sure of.',
      'Correct a mistake once, plainly: "Correction, that was Reyes." Then move on. Do not apologize at length.',
      'In a delay, say what you can see, give the score and clock, and use prepared notes. Never guess about an injury.',
      'Dead air is no sound at all. A cheering crowd is not dead air.',
    ],
    words: [
      { term: 'correction', means: 'a short on-air fix of a wrong name or fact' },
      { term: 'dead air', means: 'a gap in a broadcast with no sound at all' },
      { term: 'delay', means: 'a stop in play, such as an injury or a review' },
      { term: 'notes page', means: 'a sheet of facts prepared for a gap in play' },
    ],
    homework: {
      deed: 'Call 5 minutes of a fast game and fix one error on tape',
      how: '1. Choose a fast sport such as hockey, soccer or basketball, live or recorded, sound off. 2. Record yourself calling five minutes. 3. Play it back and find one wrong name or fact, then record a calm "correction" line and place it in your notes. 4. Count the times you named the player first. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'smb202-7',
    title: 'Color that earns its air, and good questions',
    minutes: 13,
    goals: [
      'Work out a stat such as on-base percentage and check it before you say it',
      'Trade the mic with a partner without collisions',
      'Ask an open question that gets a coach or player to say something real',
    ],
    steps: [
      {
        say: 'You learned the three jobs of color. Now we make them sharp. A good analyst has fewer words and more point, and checks the numbers before saying them.',
        board: {
          title: 'SMB 202 · Lesson 7: Color and questions',
          lines: [
            'Check a stat: work it out yourself from its parts',
            'Hand the call back cleanly: finish, then stop',
            'Open questions: how, why, walk me through',
            'Listen to the answer and ask the next question',
          ],
        },
      },
      { say: 'Start with a number. On-base percentage counts how often a batter reaches base, so walks and hit-by-pitch count along with hits.' },
      {
        say: 'The standard formula divides times on base by at-bats plus walks, hit-by-pitch and sacrifice flies. Keep it on a card, and check it.',
        board: {
          title: 'On-base percentage',
          lines: [
            'Times on base = hits + walks + hit by pitch',
            'Chances = at-bats + walks + hit by pitch + sac flies',
            'OBP = times on base ÷ chances',
            'Say it to three decimals: ".335"',
          ],
        },
      },
      { say: 'Why check it? The number goes out to thousands of people. If the board says .435 and your arithmetic says .335, someone has made an error.' },
      {
        solve: {
          title: 'Check an on-base percentage',
          prompt: 'A batter has 40 hits, 15 walks, 2 hit-by-pitch, 150 at-bats and 3 sacrifice flies. What is her on-base percentage, to three decimals?',
          answer: 0.335,
          tolerance: 0.002,
          hints: [
            'Times on base: 40 + 15 + 2. Chances: 150 + 15 + 2 + 3.',
            '57 ÷ 170. Round to three decimals.',
          ],
          solution: 'Times on base = 40 + 15 + 2 = 57. Chances = 150 + 15 + 2 + 3 = 170. 57 ÷ 170 = 0.335.',
          after: 'Point three three five. If the board said anything else, you ask Hana before you say it.',
        },
      },
      { say: 'Once the number is right, make it mean something. "She reaches base about one time in three" is easier to hear than "point three three five."' },
      {
        say: 'Now partnership. When the play-by-play hands you the mic, give one idea and give it back. Think of passing a ball, not holding it.',
        board: {
          title: 'Trading the mic',
          lines: [
            'Wait for the gap the play-by-play leaves',
            'One idea, in one or two sentences',
            'End on a falling tone so your partner knows you are done',
            'If you collide, the color commentator yields',
          ],
        },
      },
      { say: 'Say where a number came from when it matters: "through Tuesday’s game," or "according to the league." The date and the source make a stat honest.' },
      { say: 'Small cues keep it clean. End your thought with a downward tone, so your partner knows you are finished. A rising tone says you have more.' },
      { say: 'If you both start at once, one of you stops, and it should be the color commentator. The call comes first. The analysis can wait.' },
      {
        check: {
          ask: 'You and your partner both begin to speak at once. Who stops?',
          replies: [
            'The play-by-play announcer',
            'Neither, so you finish at the same time',
            'Whoever speaks quieter',
            'The color commentator, since the call comes first',
          ],
          right: 3,
          why: 'The play-by-play call is the thread of the broadcast. Analysis can wait a few seconds, and a clean hand-back builds the partnership.',
        },
      },
      {
        say: 'Interviews are the last skill. After a game, a coach or player gives you a few minutes. A good question makes them say something worth hearing.',
        board: {
          title: 'Good interview questions',
          lines: [
            'Open: "How did you…", "Why…", "Walk me through…"',
            'Avoid yes-or-no questions: they get one word',
            'One question at a time, short',
            'Listen: your next question grows from the answer',
          ],
        },
      },
      { say: 'Thank the person at the end, by name, and say the name of the team again. A coach who is thanked will talk to you again next week.' },
      { say: 'Be fair. Do not ask a trap question. After a loss, ask what went wrong, not "Are you embarrassed?" Respect gets better answers, and they come back.' },
      {
        check: {
          ask: 'After a tough loss, which question to a coach is best?',
          replies: [
            'Did you lose because of the defense?',
            'Walk me through that fourth quarter. What changed?',
            'Are you upset about the loss?',
          ],
          right: 1,
          why: 'It is open, fair, and invites a real answer. The others are yes-or-no questions that get a word, or invite an angry reply.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do announcers check a stat themselves before saying it on air?',
          look: ['check', 'wrong', 'source', 'trust', 'thousands', 'arithmetic'],
          model: 'The number goes to thousands of people, so a wrong one is a public error. Working it out from its parts, and confirming the source, makes sure it is right before it is said.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Three open questions',
          kind: 'write',
          prompt: 'Your team just lost 21-20 on a missed field goal. Write 3 or 4 open questions for the coach: none that start with Did, Do, Was, Were, Is, Are, Can, Could or Will.',
          starter: 'Did you lose because of the defense? Was the referee bad? Are you upset?',
          tests: [
            { name: 'Three or four questions', count: '\\?', min: 3, max: 4 },
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'No yes-or-no openers', lacks: '(^|[.?!]\\s+)(Did|Do|Does|Was|Were|Is|Are|Can|Could|Will|Would|Have|Has)\\b', flags: 'i' },
            { name: 'Uses how, why, what or walk me through', uses: '\\b(how|why|what|walk me through|tell us)\\b', flags: 'i' },
            { name: 'No trap words (embarrass, blame, fault, upset)', lacks: 'embarrass|blame|fault|upset', flags: 'i' },
          ],
          hints: [
            'Start with "Walk me through the last drive" or "How did the offense…"',
            'Each question should need a sentence or two to answer.',
          ],
          solution: 'Walk me through the final drive. What did you see in the defense on that last play? How do you keep the team focused for next week? What did you like most about how they played tonight?',
          review: 'Open questions that begin with how, why, what or walk me through. Fair, short, and no yes-or-no openers or trap words. Each should invite more than a word in reply.',
          after: 'Open and fair. Now ask one of them to a real person this week.',
        },
      },
    ],
    recap: [
      'Check a stat yourself before you say it. On-base percentage is times on base divided by chances, to three decimals.',
      'Turn a number into meaning: "about one time in three" is easier to hear than a decimal.',
      'Trade the mic cleanly: one idea, a falling tone, then stop. If you collide, the color commentator yields.',
      'Ask open, fair questions: how, why, walk me through. Listen, then ask the next.',
    ],
    words: [
      { term: 'on-base percentage', means: 'how often a batter reaches base, counting hits, walks and hit-by-pitch' },
      { term: 'hand-back', means: 'ending your turn so the play-by-play announcer can take the call' },
      { term: 'open question', means: 'a question that needs more than a yes or a no' },
      { term: 'trap question', means: 'a question meant to embarrass or catch someone out' },
    ],
    homework: {
      deed: 'Check three stats by hand and write five open questions',
      how: '1. Find a box score and pick three players. 2. Work out one rate for each (batting average, on-base percentage or shooting percentage) from the raw counts. 3. Compare each to the published figure. 4. Write five open questions you could ask a coach about that game. Keep the page. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'smb202-8',
    title: 'Production drills: rundowns, cues and replays',
    minutes: 13,
    goals: [
      'Fill in a rundown and find the time left in a segment',
      'Give and take a clean countdown cue',
      'Work out what speed a replay needs to fit its slot',
    ],
    steps: [
      {
        say: 'In lesson four you met the truck. Today you work like the crew: you count time, give cues and fit a replay into a hole of exact length.',
        board: {
          title: 'SMB 202 · Lesson 8: Production drills',
          lines: [
            'Rundown: add the parts, subtract from the total',
            'Cues: "stand by", then a count, then "go"',
            'A replay must fit its slot, so pick the speed to match',
            'Stay calm: the clock does not care how you feel',
          ],
        },
      },
      { say: 'A rundown is a table. Each row has a segment, a length and a person. The total must equal the show length exactly, or something has to give.' },
      {
        say: 'To find missing time, add up what you have and subtract from the total. Do it in seconds to avoid slips with minutes and seconds.',
        board: {
          title: 'Finding time in a rundown',
          lines: [
            'Open 0:45 · Segment A 5:30 · Break 2:00',
            'Segment B 6:15 · Break 2:00 · Close ?',
            'Total show: 20:00',
            'Close = 20:00 − (all the rest)',
          ],
        },
      },
      {
        solve: {
          title: 'How long is the close?',
          prompt: 'A 20-minute show runs: open 0:45, segment A 5:30, break 2:00, segment B 6:15, break 2:00. How many seconds are left for the close?',
          answer: 210,
          unit: 'seconds',
          accept: ['3:30', '3.5 minutes'],
          hints: [
            'Add everything in seconds: 45 + 330 + 120 + 375 + 120.',
            'That is 990 seconds. The show is 1,200 seconds.',
          ],
          solution: 'In seconds: 45 + 330 + 120 + 375 + 120 = 990. The show is 20 × 60 = 1,200. 1,200 − 990 = 210 seconds, or 3:30.',
          after: 'Three and a half minutes for the close. If a guest runs long, the producer takes it from there.',
        },
      },
      { say: 'Many rundowns carry one flexible piece, a segment that can be dropped or stretched so the show can land on its exact end time.' },
      {
        check: {
          ask: 'A show is running two minutes long with one segment left. What does the producer usually do?',
          replies: [
            'Cut or shorten the flexible segment so the show lands on time',
            'Ask the host to talk faster through everything',
            'Let the show run over the end time',
          ],
          right: 0,
          why: 'A flexible segment exists for this moment. Rushing the host makes the whole show worse, and a show that runs over can cost the next program its start.',
        },
      },
      { say: 'Next, cues. A cue tells a person exactly when to start. The usual pattern is "stand by," a count, and then the action or a hand signal.' },
      {
        say: 'A countdown usually runs "in five, four, three," and the last two numbers are shown by fingers, not spoken, so no voice goes on air.',
        board: {
          title: 'A clean cue',
          lines: [
            '"Stand by, host." The person gets ready',
            '"In five, four, three…" spoken',
            'Two and one: shown with fingers, silent',
            'Then the point: "Go" or a pointing hand',
          ],
        },
      },
      { say: 'Cues come by voice in the headset, by hand signal in a studio, and by light. Learn which one your crew uses before the show starts.' },
      { say: 'Why silent for the last two counts? Because the microphone may already be open. Anything said aloud at that moment could go out to every listener.' },
      { say: 'Write your times in seconds on the rundown. A minute and a half is easy to misread under pressure, but ninety is just ninety.' },
      { say: 'When you are the one cued, do not start early and do not wait. Eyes on the hand, breath ready, and the first word comes on the point.' },
      {
        check: {
          ask: 'The producer counts down for the host and shows "two" and "one" with fingers. Why?',
          replies: [
            'To save time',
            'So the spoken count does not go out on the open microphone',
            'Because hosts cannot hear numbers',
          ],
          right: 1,
          why: 'The last seconds are silent so that the producer’s voice never reaches the air. The first numbers can be spoken because the mic is not yet live.',
        },
      },
      {
        lab: {
          title: 'The producer in your ear',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy will play the producer in your headset. You are the host, and the show runs short and long in turn.',
          steps: [
            {
              do: 'Hear "stand by, host, in five, four, three"',
              see: 'You see two fingers, then one, then a pointing hand. You begin your open on the point and the meter shows a clean start.',
            },
            {
              do: 'Hear "stretch" in your ear mid-segment',
              ask: 'What does "stretch" ask of you?',
              replies: [
                'Stop talking right now',
                'Fill more time, with a question or a fact, because the show is running short',
                'Talk faster',
              ],
              right: 1,
              why: 'Stretch means there is extra time to fill. A prepared question or fact does it. The opposite word is wrap, which asks you to finish.',
            },
            {
              do: 'Hear "wrap, thirty seconds"',
              ask: 'What do you do?',
              replies: [
                'Finish the idea and head to the break in about thirty seconds',
                'Ask a new question to keep the topic going',
                'Stop in mid-sentence',
              ],
              right: 0,
              why: 'Wrap means land the segment. A new question would run past the break, and cutting off in the middle of a sentence is jarring.',
            },
            {
              do: 'Land the segment on the break',
              see: 'You end your sentence, say "We will be right back," and the meter drops. Leroy gives a thumbs-up. "Right on the clock."',
            },
          ],
          record: 'In your own words: what do stretch and wrap each ask you to do?',
          after: 'Stretch fills, wrap lands. A host who responds in the moment is one a producer trusts.',
        },
      },
      { say: 'A host also tells the audience what is coming. "After the break, a look at the second half" is a promise, so keep it.' },
      {
        say: 'Last, the replay slot. A producer says "I have twelve seconds for the replay." Your clip is three seconds long. What speed fits?',
        board: {
          title: 'Fitting a replay',
          lines: [
            'Speed = clip length ÷ time available',
            'A 3 s clip in a 12 s slot: 3 ÷ 12 = 0.25',
            'That is one-quarter speed',
            'Slower than that and the replay will not fit',
          ],
        },
      },
      {
        solve: {
          title: 'Which speed fits?',
          prompt: 'A clip is 5 seconds at normal speed. The replay slot is 10 seconds. What speed, as a decimal of normal speed, fits exactly?',
          answer: 0.5,
          accept: ['1/2', 'half', 'half speed', '50%'],
          hints: [
            'Speed = clip length ÷ slot length.',
            '5 ÷ 10.',
          ],
          solution: 'Speed = 5 seconds ÷ 10 seconds = 0.5, or half speed. Half speed doubles the length: 5 × 2 = 10.',
          after: 'Half speed, exactly. Producers do this arithmetic in their heads dozens of times a game.',
        },
      },
      {
        note: {
          prompt: 'Make a rundown for a 10-minute show about your day. List four parts with lengths in minutes and seconds that add to exactly ten.',
          example: 'Open 0:30, school 3:00, sports 4:00, tomorrow 2:00, close 0:30. Total 10:00.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'To find missing time in a rundown, add the parts in seconds and subtract from the total.',
      'A clean cue is "stand by," a spoken count, then silent fingers for the last two, then the point.',
      'Stretch means fill more time; wrap means land the segment. Respond in the moment.',
      'Replay speed that fits a slot is the clip length divided by the time available.',
    ],
    words: [
      { term: 'cue', means: 'a signal that tells a person exactly when to begin' },
      { term: 'stretch', means: 'a producer’s call to fill more time' },
      { term: 'wrap', means: 'a producer’s call to finish the segment now' },
      { term: 'slot', means: 'the exact time set aside for a piece of the show' },
    ],
    homework: {
      deed: 'Build a 15-minute rundown and time it with a stopwatch',
      how: '1. Open a spreadsheet (Google Sheets or Excel) or a sheet of paper. 2. Make columns for segment, length, running total and who speaks. 3. Plan a 15-minute postgame show with two breaks of two minutes each. 4. Check that the lengths add to 15:00 exactly, then read the first segment aloud against a stopwatch. Keep the file. 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'smb202-9',
    title: 'On the job: prepping a game for the station',
    minutes: 13,
    goals: [
      'Build a prep package: a spotting board, a pronunciation sheet and a notes page',
      'Ask a team’s media contact for what you need in a clear, polite email',
      'Check every fact and note its source and date before it goes on air',
    ],
    steps: [
      {
        say: 'A real Monday. The sports director at a college station asks, "Can you call Friday’s volleyball match?" You have four days. Here is how you prepare.',
        board: {
          title: 'SMB 202 · Lesson 9: Prepping a game',
          lines: [
            'The case: a college volleyball match, Friday night',
            'Get the roster and the game notes from the school',
            'Build a spotting board, a name sheet and a notes page',
            'Check every fact and write down where it came from',
          ],
        },
      },
      { say: 'Most schools have a sports information director, the SID. That person sends rosters, game notes and stats to the media. Be on good terms with them.' },
      {
        say: 'Start by asking. A short, polite email on Monday gets you the roster, the pronunciations and a name for Friday. Waiting until Friday gets you nothing.',
        board: {
          title: 'What to ask the media contact for',
          lines: [
            'The roster with numbers, positions and hometowns',
            'How to say each hard name; ask for a phonetic spelling',
            'Season stats and the game notes (many schools post them)',
            'Where and when to arrive, and who to ask for',
          ],
        },
      },
      { say: 'Keep the email short, with the game, the date and your station in the first line. Make clear what you need and by when. Thank them.' },
      {
        say: 'A spotting board is one page that lets you name a player in a second. Two columns, the teams, numbers large, positions and one fact each.',
        board: {
          title: 'A spotting board',
          lines: [
            'One page, big print, home team on the left',
            'Number, name, position, class year, one fact',
            'Color-code the starters with a highlighter',
            'Pronunciations written in the margin',
          ],
        },
      },
      { say: 'Next, the notes page. Collect eight to ten facts, a streak, a record, a story, and expect to use only a few. Notes are for gaps, not for reading out.' },
      { say: 'Facts have sources. A line from the school’s notes is good. "I think she was an all-star" is not. If you cannot say where it came from, leave it off.' },
      {
        say: 'Dates matter too. "Rivera leads the conference in aces" is true on one Friday and false on another. Write "through Tuesday’s matches" on the card.',
        board: {
          title: 'Every fact on the notes page',
          lines: [
            'The fact itself, in words you can say',
            'Where it came from: school, league or scorer',
            'The date it covers: "through Tuesday"',
            'No source? Leave it off the card.',
          ],
        },
      },
      { say: 'Arrive with two copies of everything. A page left on the bus or a printer that jams on Friday afternoon should never cost you the game.' },
      { say: 'Learn the other side too. Fans listening in the visiting town want their players named right, and the visitors’ media contact will help you.' },
      { say: 'Real professionals keep their prep in a binder or on a tablet. Paper is still common in the booth, since it never freezes and needs no battery.' },
      {
        check: {
          ask: 'The media guide says a player is a junior, but a fan tells you she is a senior. What do you do?',
          replies: [
            'Say senior, since fans know their team',
            'Say junior, and never look again',
            'Ask the team’s media contact to confirm, then use the school’s answer',
          ],
          right: 2,
          why: 'The school’s own roster is the source of record. A fan may be right or wrong, so you confirm it with the media contact before it goes on air.',
        },
      },
      {
        check: {
          ask: 'Which belongs on a notes page for a three-hour broadcast?',
          replies: [
            'A script to read between every play',
            'Eight to ten dated, sourced facts you will use only as gaps come',
            'Every statistic the team has recorded this year',
          ],
          right: 1,
          why: 'Notes are a reserve. A short, checked list lets you reach for a fact without hunting, and a huge list buries the one you need.',
        },
      },
      {
        lab: {
          title: 'Check a note before you use it',
          at: 2,
          intro: 'Come to the stats board. Hana has a fact on your notes page that she wants you to check before Friday. We will check it the way she does.',
          steps: [
            {
              do: 'Read the note on your card',
              see: 'Your card says: "Rivera leads the conference with 62 aces." Hana frowns. "Where did you get that?" You got it from a fan’s post.',
            },
            {
              do: 'Choose the source to check against',
              ask: 'Where do you look to confirm it?',
              replies: [
                'The conference’s official statistics page',
                'A different fan’s post',
                'Your memory of last season',
              ],
              right: 0,
              why: 'Official stats come from the league or the scorer. Another fan can repeat the same mistake, and your memory can slip.',
            },
            {
              do: 'Compare the official number',
              see: 'The official page says 58 aces through last Saturday’s matches. Hana nods. "Close, but not the same. You would have been wrong on air."',
            },
            {
              do: 'Rewrite the note for your card',
              ask: 'Which version is right to use?',
              replies: [
                'Rivera leads the conference with 62 aces.',
                'Rivera leads the conference with 58 aces, through last Saturday.',
                'Rivera has a lot of aces.',
              ],
              right: 1,
              why: 'It has the checked number, the date and nothing extra. "A lot of aces" is vague, and the first has a number no one confirmed.',
            },
          ],
          record: 'In your own words: how do you check a stat before it goes on your notes page?',
          after: 'Official source, official number, and the date. That habit is the difference between a pro and a fan with a microphone.',
        },
      },
      { say: 'Last, the clock. Plan to arrive early for any broadcast. Prep is no good if you arrive as the teams take the court.' },
      {
        explain: {
          ask: 'In your own words: why does a broadcaster note the source and the date of each fact on the notes page?',
          look: ['source', 'date', 'check', 'wrong', 'official', 'true'],
          model: 'A fact is only reliable if you know where it came from and when. Stats change, so the date shows how fresh it is, and the source lets you check it. That keeps wrong numbers off the air.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Email the media contact',
          kind: 'write',
          prompt: 'Write the Monday email to the school’s sports information director. You are calling Friday’s volleyball match for the campus station. Ask for the roster, how to say the hard names, and the game notes. 4 to 8 sentences.',
          starter: 'Hey, send me stuff for the game.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says which game and when (Friday)', uses: 'Friday', flags: 'i' },
            { name: 'Asks for the roster', uses: 'roster', flags: 'i' },
            { name: 'Asks about pronunciation', uses: 'pronounc|phonetic|say the names|say each name', flags: 'i' },
            { name: 'Thanks them', uses: 'thank', flags: 'i' },
            { name: 'Not slangy (no "hey" or "dude")', lacks: '\\b(hey|dude|yo)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who you are and what you will call: the station, the match and the date.',
            'Then three clear asks, a thank-you, and your name and number.',
          ],
          solution: 'Hello Ms. Carter, my name is Sam Lee and I will call Friday’s volleyball match for the campus radio station. Could you send me the roster with numbers, positions and class years? I would also like a phonetic spelling for any names that are hard to say. If the game notes and season stats are ready, I would be glad to have those too. I will be at the gym by 6:00 on Friday. Thank you for your help. Sam Lee, 555-0134.',
          review: 'A polite professional email: who and what in the first line, the game and the day, three clear requests (roster, pronunciations, notes), and a thank-you. No slang. It should read like something a busy person can answer in two minutes.',
          after: 'Short, clear and early. That is the email a busy media contact answers first.',
        },
      },
    ],
    recap: [
      'Prep starts days ahead: email the school’s media contact for the roster, pronunciations and game notes.',
      'Build a spotting board, a pronunciation sheet and a notes page of eight to ten facts you may use.',
      'Every fact gets a source and a date. Check stats against an official source, never a fan’s post.',
      'Arrive early. Prep means little if you reach the booth as the teams take the court.',
    ],
    words: [
      { term: 'sports information director', means: 'the school staff member who gives the media rosters, notes and stats (an SID)' },
      { term: 'game notes', means: 'a short sheet of facts, records and storylines for a game' },
      { term: 'roster', means: 'the list of a team’s players with numbers and positions' },
      { term: 'source of record', means: 'the official place a fact comes from, such as a school or a league' },
    ],
    homework: {
      deed: 'Make a prep package for a real upcoming game',
      how: '1. Pick a real upcoming school or local game. 2. Find the roster and team stats on the school’s or league’s site. 3. Make a one-page spotting board and a notes page of eight facts, each with its source and date. 4. Write the email you would send to the media contact (do not send unless you are really calling it). Keep all three pages. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'smb202-10',
    title: 'On the job: game day, setup to sign-off',
    minutes: 13,
    goals: [
      'Plan a game-day arrival and a sound check that leaves time to fix problems',
      'Read a sponsor spot live and in the time you are given',
      'Keep your honesty and fairness on air, including about a team you like',
    ],
    steps: [
      {
        say: 'Friday night, a high school football game. The station sends you and one engineer, with a headset, a mixer and a laptop.',
        board: {
          title: 'SMB 202 · Lesson 10: Game day',
          lines: [
            'Arrive early: setup, connection, sound check',
            'Test before you need it: headset, backup, levels',
            'Read sponsor spots exactly as written, on time',
            'Stay fair and accurate, even for a team you love',
          ],
        },
      },
      { say: 'Arrive early. The venue may be locked, the booth may have no power, and the internet line may not work. Every problem needs time to solve.' },
      {
        say: 'Set up in order. Power first, then the connection to the station, then the microphones and headphones. Test each before you move on.',
        board: {
          title: 'Setup, in order',
          lines: [
            'Power and tape down every cable',
            'Connection to the station: test the line, confirm backup',
            'Microphones, headsets and a talk-back to the studio',
            'Sound check: voice levels, crowd, cue to the studio',
          ],
        },
      },
      {
        say: 'Always bring a backup: a second headset, spare cables, batteries, a phone to call in from. Something fails on every big night.',
        board: {
          title: 'The backup bag',
          lines: [
            'A second headset and spare cables',
            'Batteries and a power strip',
            'A phone with the studio’s number saved',
            'Tape, a pen and a paper copy of your prep',
          ],
        },
      },
      { say: 'Do a sound check with the studio. Speak normally, then louder. The engineer sets levels so your peaks stay below the red on the meter.' },
      { say: 'Crowd sound should sit under your voice, not on top of it. If the crowd mic is too loud, nobody hears the call. Leroy does this every game.' },
      { say: 'Keep a game-day log: the time on air, each break, each sponsor read and any problem. It helps the station if anything is questioned later.' },
      {
        say: 'Sponsors pay for the broadcast, so live reads are part of the job. Read them as written: name right, offer clear, contact exactly as given.',
        board: {
          title: 'A live sponsor read',
          lines: [
            'Say who it is from: "brought to you by…"',
            'One clear offer, as written, no extra claims',
            'The place or phone number, said slowly',
            'Time it: 20 seconds is about 50 words',
          ],
        },
      },
      { say: 'Between plays, glance at the clock and the down-and-distance board. You can give the score only if you know it, and the booth is no place to guess.' },
      { say: 'Do not add promises the sponsor did not approve. "The best prices in town" is a claim somebody can challenge. Read what is on the page.' },
      {
        check: {
          ask: 'The kickoff is at 7:00. Setup takes 45 minutes, the sound check 15 minutes, and you want a 30-minute cushion. When do you arrive?',
          replies: [
            'At 6:45',
            'At 6:15',
            'At 5:30',
            'At 7:00',
          ],
          right: 2,
          why: '45 + 15 + 30 = 90 minutes before 7:00 is 5:30. A cushion is what lets you fix a dead cable without missing the start.',
        },
      },
      {
        check: {
          ask: 'During the sound check, your loudest word makes the meter hit the red. What is the right fix?',
          replies: [
            'Leave it, since red means loud and exciting',
            'Turn the input down a little so your peaks stay below the red',
            'Move your mouth against the microphone',
          ],
          right: 1,
          why: 'Red means the sound is clipping and will distort. Lowering the input keeps your loudest moment clean. Moving closer only makes the peaks worse.',
        },
      },
      {
        lab: {
          title: 'Sound check with Leroy',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy is the engineer for your game. We will run your sound check as it happens in a real press box.',
          steps: [
            {
              do: 'Say a line in your normal voice',
              see: 'The meter bounces in the green and touches yellow on your loudest word. Leroy says, "Good. That is your average."',
            },
            {
              do: 'Say it again, as you would on a touchdown',
              see: 'The meter jumps to the red and the sound clips. Leroy turns the input down a notch. "Now your peak fits."',
            },
            {
              do: 'Turn up the crowd mic to check it',
              ask: 'The crowd now drowns out your voice in the headphones. What does Leroy do?',
              replies: [
                'Turn the crowd down until your voice sits above it',
                'Ask you to shout',
                'Turn off your microphone',
              ],
              right: 0,
              why: 'The crowd should be heard, but under the voice. Shouting makes your peaks worse, and turning off the mic would silence the call.',
            },
            {
              do: 'Test the backup line',
              ask: 'Why test the backup now, before the game?',
              replies: [
                'To find out it works while there is still time to fix it',
                'Because it makes the show sound better',
                'You should never need a backup',
              ],
              right: 0,
              why: 'A backup you never tested is a hope. Testing early means a failure becomes a short fix, not a lost broadcast.',
            },
          ],
          record: 'In your own words: what do you check in a sound check, and why before the game?',
          after: 'Levels, crowd, backup, all before the first snap. That is why the broadcast sounds calm.',
        },
      },
      { say: 'Now ethics. You may love the home team, and your station may expect warmth. Still, tell the truth: your team’s mistake is still a mistake.' },
      { say: 'Do not give betting tips, and do not mention gambling odds unless your station’s policy says so. Many schools and stations have a rule against it.' },
      {
        solve: {
          title: 'How many minutes before kickoff?',
          prompt: 'Kickoff is 7:00 p.m. Setup takes 45 minutes, the sound check takes 15, and you want a 30-minute cushion. How many minutes before kickoff do you arrive?',
          answer: 90,
          unit: 'minutes',
          hints: [
            'Add everything you need: setup, sound check, and the cushion.',
            '45 + 15 + 30.',
          ],
          solution: 'Setup 45 + sound check 15 + cushion 30 = 90 minutes before kickoff, so 5:30 p.m.',
          after: 'Ninety minutes. A cushion is the cheapest equipment you will ever carry.',
        },
      },
      {
        note: {
          prompt: 'Imagine your own school’s team makes a bad mistake in a big game. Write what you would say on air in one honest, fair sentence.',
          example: 'That was a costly fumble at midfield. Westfield takes over, and Lakeview needs a stop right now.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a 20-second sponsor read',
          kind: 'write',
          prompt: 'Dalton’s Hardware, on Main Street, is a game sponsor. Offer: free paint samples this week. Write a live read of about 50 words (3 to 6 sentences) that says who it is from, the offer and the address.',
          starter: 'Dalton’s has the best prices anywhere.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 40 and 60 words', words: [40, 60] },
            { name: 'Says who it is from', uses: 'brought to you by|presented by|sponsored by|thanks to', flags: 'i' },
            { name: 'Names Dalton’s Hardware', uses: 'Dalton' },
            { name: 'Gives the street, Main Street', uses: 'Main Street', flags: 'i' },
            { name: 'Mentions the free paint samples', uses: 'paint samples', flags: 'i' },
            { name: 'No unapproved claims (best, cheapest, guaranteed)', lacks: '\\b(best|cheapest|lowest|guarantee|guaranteed)\\b', flags: 'i' },
          ],
          hints: [
            'Open with "This broadcast is brought to you by Dalton’s Hardware."',
            'Then the offer, then the address, said slowly in its own sentence.',
          ],
          solution: 'This quarter is brought to you by Dalton’s Hardware, on Main Street. This week, stop in for free paint samples. Pick a few colors and take them home to try. That is Dalton’s Hardware, on Main Street. Thank you, Dalton’s, for supporting our team.',
          review: 'A sponsor read in about 50 words: who it is from, one clear offer, the address said plainly, and no claims the sponsor did not give. It should be easy to say aloud at a steady pace.',
          after: 'Say it aloud with a stopwatch. Fifty words at 150 a minute is twenty seconds.',
        },
      },
    ],
    recap: [
      'Arrive early: setup, connection and sound check each need time. Count the minutes backward from kickoff and add a cushion.',
      'Set up in order and test everything, including the backup. Keep your peaks below the red and the crowd under the voice.',
      'Read sponsor spots as written: who it is from, one offer, the contact said slowly. Add no claims.',
      'Stay honest and fair on air, even about a team you love, and keep to your station’s rules on gambling talk.',
    ],
    words: [
      { term: 'sound check', means: 'a test of microphones and levels before going on air' },
      { term: 'levels', means: 'how loud each sound is in the mix' },
      { term: 'live read', means: 'a sponsor message the announcer reads on air' },
      { term: 'cushion', means: 'extra time built in for problems' },
      { term: 'game-day log', means: 'a written record of times, breaks, reads and problems during a broadcast' },
    ],
    homework: {
      deed: 'Write a game-day checklist and time a sponsor read',
      how: '1. Write a one-page game-day checklist: arrival time, power, connection, mics, backup, sound check and log. 2. Count backward from a real kickoff time to find your arrival. 3. Write a 50-word sponsor read for a made-up business. 4. Read it aloud against a stopwatch and note the time. Keep the page. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'smb202-11',
    title: 'On the job: the studio show rundown',
    minutes: 13,
    goals: [
      'Build a rundown in a spreadsheet and back-time it from the end of the show',
      'Respond to a producer’s cues and changes in your ear',
      'Write a clear note to a producer about a change to the show',
    ],
    steps: [
      {
        say: 'Case two. A local streaming channel runs a thirty-minute postgame show at 10:00 on Fridays. You are the new host. Today you build the rundown.',
        board: {
          title: 'SMB 202 · Lesson 11: The studio rundown',
          lines: [
            'The case: a 30-minute postgame show, 10:00 to 10:30',
            'The tool: a spreadsheet with a row for every piece',
            'Back-time: count backward from the hard out',
            'Changes happen: one calm note to the producer',
          ],
        },
      },
      { say: 'Real shows keep their rundown in a spreadsheet, usually Google Sheets or Excel. Everyone sees the same live copy, and changes show up at once.' },
      {
        say: 'A good rundown has columns for the start time, the segment, the length, who speaks, and notes. Add a running total so you can see where you are.',
        board: {
          title: 'Rundown columns',
          lines: [
            'Start time · Segment · Length',
            'Who: host, analyst, guest, video',
            'Notes: the first and last words, cues, graphics',
            'Running total, so the show adds up to 30:00',
          ],
        },
      },
      { say: 'Back-timing means starting at the end. The show must finish at 10:30:00, so you subtract each piece going backward to find when it must begin.' },
      {
        say: 'Say the last segment is six minutes, so it starts at 10:24. The break before it is two minutes, so it starts at 10:22. Keep going back.',
        board: {
          title: 'Back-timing from the hard out',
          lines: [
            'Hard out: 10:30:00',
            'Segment 3 (6:00) starts at 10:24:00',
            'Break (2:00) starts at 10:22:00',
            'Segment 2 (7:30) starts at 10:14:30',
          ],
        },
      },
      { say: 'Why back-time? Because the end is fixed. The program after yours starts on the dot, and a show that runs over steals its time and annoys everyone.' },
      {
        say: 'A rundown row also holds cues. Write the first words and the last words of each segment, so a host or a producer can find the exit at a glance.',
        board: {
          title: 'One rundown row',
          lines: [
            '10:14:30 · Segment 2 · 7:30 · host + analyst',
            'In-cue: "Now to the second half…"',
            'Out-cue: "…and that is the turning point."',
            'Graphic: score bug; video: clip 2',
          ],
        },
      },
      { say: 'Share the rundown with everyone before the show, and send a new copy when it changes. An old version in a host’s hand is how a show goes wrong.' },
      { say: 'Use two numbers: when a segment is planned to start, and when it actually did. The difference tells the producer whether to stretch or cut.' },
      { say: 'Keep a pen on the rundown. Mark the real start time of each segment as it happens, and note which ones ran short or long.' },
      { say: 'Always know your first and last line of each segment. The producer may ask you to wrap early, and you need a clean last line ready to hand.' },
      { say: 'A change comes. A guest cancels or a segment runs two minutes long. The producer decides, and the host adapts without drama.' },
      {
        check: {
          ask: 'A show must end at 10:30:00. The last segment is 5:00. When must it start?',
          replies: [
            '10:25:00',
            '10:30:00',
            '10:05:00',
            '10:35:00',
          ],
          right: 0,
          why: 'Back-time from the end: 10:30:00 minus 5:00 is 10:25:00. The end time is fixed, so everything else is counted backward from it.',
        },
      },
      {
        check: {
          ask: 'A producer sends a new rundown mid-show. What should you do?',
          replies: [
            'Keep using the old one you printed',
            'Switch to the new version and confirm any change that touches you',
            'Ignore it until the break is over',
          ],
          right: 1,
          why: 'The newest rundown is the plan. Two versions in the room cause collisions, so you switch and confirm what changed for you.',
        },
      },
      {
        lab: {
          title: 'A segment runs long',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy is the producer in your ear tonight. Your second segment is running long, and you have to adapt.',
          steps: [
            {
              do: 'Hear that the guest ran a minute and a half over',
              see: 'The clock reads 10:23:30 and segment two is still going. The rundown had it ending at 10:22:00. Leroy: "We are ninety seconds long. We need to find it."',
            },
            {
              do: 'Choose where to find the time',
              ask: 'What is the best way for the producer to recover ninety seconds?',
              replies: [
                'Shorten or drop the flexible third segment’s opening item',
                'Cut the commercial break',
                'Run the show five minutes past the end',
              ],
              right: 0,
              why: 'The flexible piece exists for this. Commercial breaks are sold time, and running over takes time from the next program.',
            },
            {
              do: 'Hear "wrap" in your ear',
              see: 'Leroy: "Host, wrap the guest in fifteen." You finish the thought, thank the guest by name, and look to the camera for the break.',
            },
            {
              do: 'Tell the producer what you changed',
              ask: 'After the break, what do you tell Leroy?',
              replies: [
                'Nothing, since he saw it',
                'A short note: what ran long, what you cut, and the new start time',
                'A long complaint about the guest',
              ],
              right: 1,
              why: 'A short, specific note keeps everyone in the same picture. Silence leaves guessing, and a complaint solves nothing.',
            },
          ],
          record: 'In your own words: how does a host help a producer when a segment runs long?',
          after: 'Wrap when asked, land clean and tell the producer plainly. That is how a host earns more airtime.',
        },
      },
      {
        solve: {
          title: 'When does segment two start?',
          prompt: 'A show must end at 10:30:00. The last segment is 6:00, a break before it is 2:00, and segment two is 7:30. How many minutes after 10:00 does segment two begin?',
          answer: 14.5,
          tolerance: 0.05,
          unit: 'minutes after 10:00',
          accept: ['10:14:30', '14:30'],
          hints: [
            'Back-time: 10:30:00 minus 6:00 is when the last segment starts. Then subtract the break, then segment two.',
            '30 − 6 − 2 − 7.5 = 14.5 minutes after 10:00.',
          ],
          solution: 'Last segment starts at 10:24:00. The break starts at 10:22:00. Segment two begins 7:30 before that, at 10:14:30, which is 14.5 minutes after 10:00.',
          after: 'Fourteen and a half minutes past ten. The producer checks this arithmetic before every show.',
        },
      },
      {
        note: {
          prompt: 'Imagine a guest cancels at the last minute. Write one sentence you would say on air to explain the change without drama.',
          example: 'Our guest cannot join us tonight, so we will spend a little extra time on tonight’s highlights.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A note to the producer',
          kind: 'write',
          prompt: 'Segment two ran 90 seconds long. Write a short note to your producer: what happened, what you propose to cut from segment three, and why. 3 to 6 sentences.',
          starter: 'It ran long. Sorry.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Says segment two or the guest ran long', uses: 'segment (two|2)|guest', flags: 'i' },
            { name: 'Gives the time, 90 seconds or a minute and a half', uses: '90 seconds|ninety seconds|minute and a half|1:30', flags: 'i' },
            { name: 'Proposes to cut or shorten something', uses: '\\b(cut|shorten|trim|drop)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|so that|so we|since)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the fact: segment two ran ninety seconds long.',
            'Then your proposal, with a reason: which item in segment three to cut, and why that one.',
          ],
          solution: 'Segment two ran ninety seconds long because the guest had more to say about the second half. I would like to cut the first item in segment three, the league standings, since we can mention them in the close. That puts us back on time for the 10:30 hard out. Please tell me if you would rather trim something else.',
          review: 'A calm, specific note: what happened with the time, what to cut, and why that choice is best. It should help the producer decide, not just apologize.',
          after: 'Facts, a proposal, a reason. A producer can act on that in ten seconds.',
        },
      },
    ],
    recap: [
      'Real rundowns live in a spreadsheet: start time, segment, length, who, notes and a running total.',
      'Back-time from the hard out: subtract each piece going backward to find when it must start.',
      'When a segment runs long, wrap when asked and let the producer cut the flexible piece.',
      'Tell the producer plainly what changed: what, how long, and what you propose.',
    ],
    words: [
      { term: 'rundown', means: 'the plan of a show, segment by segment, with times' },
      { term: 'back-timing', means: 'counting backward from the end of a show to find start times' },
      { term: 'hard out', means: 'a time a show must end on exactly' },
      { term: 'running total', means: 'a column that adds up the lengths as you go down a rundown' },
    ],
    homework: {
      deed: 'Build and back-time a 30-minute rundown in a spreadsheet',
      how: '1. Open Google Sheets or Excel. 2. Make columns: start time, segment, length, who, notes, running total. 3. Plan a 30-minute postgame show with two 2-minute breaks and four segments. 4. Fill the start times by back-timing from a 10:30 hard out, and check the lengths add to 30:00. Save the file. 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'smb202-12',
    title: 'On the job: streaming a small game',
    minutes: 13,
    goals: [
      'Plan a one-camera stream: permission, power, connection and audio',
      'Know the basic rules about music, minors and venue permission',
      'Write a short after-event report that says what worked, what failed and what is next',
    ],
    steps: [
      {
        say: 'Case three. A youth league wants a live stream of its Saturday games. You have a camera, a laptop and a phone. Many careers begin on crews this small.',
        board: {
          title: 'SMB 202 · Lesson 12: Streaming a small game',
          lines: [
            'The case: a youth league game, one camera, one laptop',
            'Permission first: the league, the venue, the families',
            'Power, connection and audio: plan each one',
            'Report afterward: what worked, what failed, what next',
          ],
        },
      },
      { say: 'Permission comes before equipment. Ask the league who may film. Many leagues require written consent for children, and some forbid streams.' },
      {
        say: 'For minors, follow the league or school policy, and ask if in doubt. Check the venue too: some fields and gyms have their own rules.',
        board: {
          title: 'Permission checklist',
          lines: [
            'The league or school says yes in writing',
            'Families know about the stream and can opt out',
            'The venue allows cameras and a tripod',
            'Names and faces of children follow the league’s policy',
          ],
        },
      },
      { say: 'Do not play popular songs in a stream. They belong to someone, and platforms can mute or remove the video. Use music you have the right to use.' },
      {
        say: 'Now the gear. A single camera on a tripod from the middle of the sideline gives a steady wide shot. Keep it high, and keep the sun behind it.',
        board: {
          title: 'One-camera setup',
          lines: [
            'Tripod at midfield or center court, as high as allowed',
            'Wide shot: follow play, do not zoom constantly',
            'Sun behind the camera, not in the lens',
            'Spare battery, charged, and a power cable if there is an outlet',
          ],
        },
      },
      { say: 'The connection is the weak spot. A wired internet cable is steadier than wi-fi. If the venue has none, test a phone’s mobile data before game day.' },
      { say: 'Test the stream a day early with a private link. Check that the picture and sound match and that the stream stays up for twenty minutes.' },
      { say: 'Audio is the first thing viewers notice. A bad picture is forgiven, but an echo or a hum is not. Use a headset mic and keep the call clear.' },
      { say: 'Keep a notebook. Write down the problem, the time and the fix as it happens, so the report afterward is written from facts, not memory.' },
      { say: 'An echo means a delayed copy of the stream is playing through speakers near your mic. Wear headphones and mute the player on your own computer.' },
      {
        say: 'Tell viewers what to expect. Say the teams, the field and the time at the start, and repeat the score every few minutes for people who join late.',
        board: {
          title: 'The stream’s opening and its rhythm',
          lines: [
            'Open: teams, place, date, who you are',
            'Repeat the score every few minutes',
            'Name sponsors and thank the league as agreed',
            'Close: final score and when the next game is',
          ],
        },
      },
      { say: 'A simple score bug, a small graphic in the corner, helps viewers. Many free streaming programs let you add one. Keep it small and accurate.' },
      {
        check: {
          ask: 'You hear your own voice echoing a second late through the laptop speakers. What is the usual cause and fix?',
          replies: [
            'The stream replays into your mic: wear headphones, mute the player',
            'Your voice is too loud; whisper',
            'The camera is too high; lower it',
          ],
          right: 0,
          why: 'The delayed copy is the live stream itself, picked up by your mic. Headphones and a muted player break the loop. Whispering does not.',
        },
      },
      {
        check: {
          ask: 'The league has not answered your request to stream. What do you do on Saturday?',
          replies: [
            'Stream anyway, since you asked',
            'Wait for a clear yes, and only then plan to stream',
            'Stream but blur the kids’ faces',
          ],
          right: 1,
          why: 'Permission comes first, especially with minors. Silence is not a yes, and a blurred picture does not replace a league’s consent.',
        },
      },
      {
        lab: {
          title: 'Fix a stream problem',
          at: 0,
          intro: 'Come to the demonstration table. Leroy has set up a test stream with a problem in it. We will find it the way a small crew does.',
          steps: [
            {
              do: 'Listen to the test stream through the speakers',
              see: 'Your voice returns a second late, and each word makes the next one harder to say. The sound also pumps up and down.',
            },
            {
              do: 'Choose the first fix',
              ask: 'What is the first thing to try?',
              replies: [
                'Put on headphones and mute the player on your computer',
                'Buy a bigger microphone',
                'Restart the game',
              ],
              right: 0,
              why: 'The loop is speaker to microphone. Headphones remove it at no cost, and muting the player stops the stream playing back into the room.',
            },
            {
              do: 'Check the picture after the audio is fixed',
              see: 'The audio is clean. The picture freezes for two seconds every minute. Leroy checks the connection, and the wi-fi signal is weak.',
            },
            {
              do: 'Choose the next fix',
              ask: 'What helps most?',
              replies: [
                'A wired internet cable, or a stronger mobile connection',
                'A louder voice',
                'Zoom in on the field',
              ],
              right: 0,
              why: 'A wired connection is steadier than wi-fi. Voice and zoom have nothing to do with a connection that freezes the picture.',
            },
          ],
          record: 'In your own words: what are the two first checks when a stream has an echo or a frozen picture?',
          after: 'Headphones for echo, a steadier connection for freezing. Most small-stream problems are one of the two.',
        },
      },
      {
        solve: {
          title: 'Will the battery last?',
          prompt: 'A camera battery lasts 140 minutes. You will film a 2-hour game, plus 30 minutes of warm-up and 30 minutes of setup and tests. How many minutes short is one battery?',
          answer: 40,
          unit: 'minutes',
          hints: [
            'Total running time: 120 + 30 + 30 minutes.',
            '180 minutes needed, 140 available.',
          ],
          solution: 'Needed: 120 + 30 + 30 = 180 minutes. One battery gives 140. 180 − 140 = 40 minutes short, so bring a spare.',
          after: 'Forty minutes short. A second battery is the cheapest insurance in the bag.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you would test the day before a stream, and what you would do if the test failed.',
          example: 'I would test the venue’s wi-fi. If it is weak, I would ask for a wired cable or use mobile data.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The after-event report',
          kind: 'write',
          prompt: 'Write a short report to the league’s athletic director after Saturday’s stream: one thing that worked, one problem and the fix, and what you need next time. 4 to 7 sentences.',
          starter: 'It went fine.',
          tests: [
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Names a problem (echo, lag, dropped, froze)', uses: 'problem|issue|echo|lag|dropped|froze|freez', flags: 'i' },
            { name: 'Says how it was or will be fixed', uses: '\\b(fix|fixed|solved|replaced|switched|wired|headphones)\\b', flags: 'i' },
            { name: 'Says what is needed next time', uses: 'next time|next game|next week|for the next', flags: 'i' },
            { name: 'Talks about the stream, camera or audio', uses: 'camera|audio|stream|picture', flags: 'i' },
          ],
          hints: [
            'Open with what worked, with one number if you have it: how long it ran, how many tuned in.',
            'Then the one problem, the fix, and the single thing you need next time.',
          ],
          solution: 'Saturday’s stream ran for the full two hours, and families told us the picture looked steady. We did have one problem. The audio echoed for the first ten minutes because the stream was playing through the laptop speakers. We fixed it by switching to headphones and muting the player. Next time, I would like a wired internet cable at the field and a second camera battery. Thank you for your support.',
          review: 'A short professional report: one success, one problem with its fix, and one specific request for next time. Plain, honest and specific, so the reader can act on it.',
          after: 'Worked, failed, next. An athletic director will read that all the way through.',
        },
      },
    ],
    recap: [
      'Permission comes first: the league or school, the venue and the families, especially where children are filmed.',
      'Plan power, a steady connection and clean audio. Test it all a day early, with a private link.',
      'Do not use music you have no right to use. An echo is usually the stream playing back into your mic.',
      'After the event, report what worked, what failed and the fix, and what you need next time.',
    ],
    words: [
      { term: 'score bug', means: 'a small on-screen graphic showing the score and time' },
      { term: 'private link', means: 'a stream address only invited people can open, used for testing' },
      { term: 'echo', means: 'a delayed copy of your voice caused by sound looping back into a mic' },
      { term: 'consent', means: 'clear permission, in writing where needed, to film or share' },
      { term: 'after-event report', means: 'a short note on what worked, what failed and what is next' },
    ],
    homework: {
      deed: 'Plan a one-camera stream and write the after-event report',
      how: '1. Pick a real local game you could stream with a phone on a tripod. 2. Write a one-page plan: who to ask for permission, where the camera goes, power and battery math, internet, and audio. 3. Do a private test: record two minutes of a family member’s game or a practice with permission, and watch it back. 4. Write the after-event report as if it were real. Keep both pages. 45 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'smb202-13',
    title: 'Your project: plan a three-minute demo reel',
    minutes: 13,
    goals: [
      'Choose a game clip you have the right to use and set a clear goal for the reel',
      'Split three minutes into an intro, a call, color and a wrap, with word counts',
      'Make a prep sheet for the clip, with every fact sourced',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one thing: a three-minute demo reel. It is your calling card, the sample a station or team asks to hear.',
        board: {
          title: 'SMB 202 · Lesson 13: Plan the reel',
          lines: [
            'The project: a three-minute demo, voiced by you',
            '13 plan it · 14 record it · 15 improve it · 16 show it',
            'Today: choose a clip, set the plan, prep the facts',
            'Homework each time is a step of the real reel',
          ],
        },
      },
      { say: 'Why a demo? Hiring is often one question: "What does this person sound like?" A reel answers it in three minutes, and it is yours to keep.' },
      {
        say: 'Start with the clip. You need action you may legally use. Any recording is fine for private practice, but only some may be shared.',
        board: {
          title: 'Choosing a clip you can use',
          lines: [
            'Best: a game you recorded yourself, with permission',
            'Good: footage a school or league gives you to use',
            'Fine for practice only: any game with the sound off',
            'Do not post a broadcast’s video that is not yours',
          ],
        },
      },
      { say: 'If you share only the audio of your own voice, the rules are simpler. For video, you need the rights to the footage. When in doubt, ask the owner.' },
      { say: 'Pick action with a clear story: a close finish, a comeback or a big play. Two to three minutes of footage is plenty.' },
      {
        say: 'Now the budget. Three minutes is 180 seconds. Split it before you write a word, because the clock is what forces good choices.',
        board: {
          title: 'The 180-second plan',
          lines: [
            'Intro: who, what, where, the score — 20 s',
            'Play-by-play of the clip — 90 s',
            'Color: why it worked, one stat — 50 s',
            'Wrap: the final, the next game — 20 s',
          ],
        },
      },
      { say: 'Turn seconds into words. At about 150 words a minute, 50 seconds is about 125 words. Write less, so you can breathe and let the crowd be heard.' },
      {
        say: 'Think about who will listen. A station manager hears dozens of reels, so the first twenty seconds must show your voice and your sense of the game.',
        board: {
          title: 'What a listener wants to hear',
          lines: [
            'A clear, warm voice in the first ten seconds',
            'The facts right: names, score, clock',
            'Energy that rises with the play, then silence',
            'A clean ending, not a trailing off',
          ],
        },
      },
      { say: 'Do not try to cram a whole game into the reel. One good play, told well, shows more than ten plays rushed.' },
      { say: 'A reel should show range in a little space. You call a play, you explain it, and you sign off cleanly. A hiring person is listening for all three.' },
      { say: 'Write a goal line for the reel: who it is for and what it should prove. "A sample for the campus station that shows I can call fast action" is enough.' },
      { say: 'Next, the prep card from lessons nine and ten: names with pronunciations, the score, the clock, and three or four sourced, dated facts.' },
      {
        check: {
          ask: 'You want to post your reel online. Which clip is safest to use?',
          replies: [
            'A clip of a national broadcast, saved from TV',
            'A game you recorded yourself, with the league’s permission',
            'A clip from a video site, since it is already public',
          ],
          right: 1,
          why: 'You made the recording, and the league has said yes. Footage from a broadcast or another person’s upload belongs to someone else, even if it is easy to find.',
        },
      },
      {
        check: {
          ask: 'The call is 90 seconds. At about 150 words a minute, how many words is that, roughly?',
          replies: [
            'About 100',
            'About 225',
            'About 500',
          ],
          right: 1,
          why: '150 words a minute is 2.5 words a second. 90 seconds times 2.5 is 225 words. Less is better, since you need silence for the crowd.',
        },
      },
      {
        lab: {
          title: 'The numbers card for your clip',
          at: 2,
          intro: 'Come to the stats board. Hana will help you build the facts card for your reel: only what you can source, and only what you will use.',
          steps: [
            {
              do: 'List what you know about the game',
              see: 'You write the teams, the date, the final score and the player who made the big play. Hana asks, "Where is each of those from?" You mark the box score.',
            },
            {
              do: 'Choose which fact is color',
              ask: 'Which one fact do you pick for your 50 seconds of color?',
              replies: [
                'A season stat that explains why the big play worked, with its date',
                'Every number from the box score',
                'A rumor about the coach',
              ],
              right: 0,
              why: 'One checked fact that explains the play is color. A pile of numbers loses the listener, and a rumor has no source.',
            },
            {
              do: 'Write the date next to the stat',
              see: 'Hana nods as you write "through Saturday’s game" beside the number. "Now it is honest."',
            },
            {
              do: 'Cut the card to one page',
              ask: 'What belongs on the card?',
              replies: [
                'Names with pronunciations, the score, the clock, and three or four sourced facts',
                'A full transcript of what you will say',
                'Nothing, since you will remember it',
              ],
              right: 0,
              why: 'The card is a reserve for the moment you need it. A full script makes you read, and no card means a stumble on the first name.',
            },
          ],
          record: 'In your own words: what goes on the one-page card for your reel, and why only that?',
          after: 'One page: names, score, a few sourced facts. That is the prep of a professional.',
        },
      },
      {
        solve: {
          title: 'How many words of color?',
          prompt: 'The reel is 180 seconds. The intro is 20, the call is 90, and the wrap is 20. At 150 words per minute, how many words fit in the color section?',
          answer: 125,
          unit: 'words',
          hints: [
            'First find the seconds left: 180 − 20 − 90 − 20.',
            '50 seconds is 50 ÷ 60 of a minute. Multiply by 150.',
          ],
          solution: 'Color time = 180 − 20 − 90 − 20 = 50 seconds. 50 ÷ 60 × 150 = 125 words. Plan a little less, so there is room to breathe.',
          after: 'A hundred and twenty-five at most. Aim for a hundred and let the pauses work.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a demo reel only three minutes, and what should it show?',
          look: ['short', 'range', 'call', 'color', 'listen', 'voice'],
          model: 'A hiring person listens to many reels, so a short one gets heard. In three minutes it should show range: a play called, a play explained, and a clean intro and sign-off in a clear voice.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The reel’s plan',
          kind: 'write',
          prompt: 'Write your plan in 4 to 7 sentences: the clip and where it came from, who the reel is for, how the 180 seconds are split, and one fact you will use as color with its source.',
          starter: 'I will make a reel.',
          tests: [
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Says where the clip came from', uses: 'recorded|permission|league|school|gave me|my own|friend', flags: 'i' },
            { name: 'Says who the reel is for', uses: 'station|team|school|employer|internship|audition|coach', flags: 'i' },
            { name: 'Gives the time split (seconds or minutes)', uses: 'seconds|minute|\\b20\\b|\\b90\\b|\\b50\\b', flags: 'i' },
            { name: 'Names a source for the color fact', uses: 'source|box score|stats|official|roster', flags: 'i' },
          ],
          hints: [
            'Open with the clip, where it came from and who said you could use it.',
            'Then the split: intro 20, call 90, color 50, wrap 20, and the one fact with its source.',
          ],
          solution: 'My reel will use a recording I made of my school’s soccer match, with the coach’s permission. It is for the campus radio station’s call for new announcers. The reel runs three minutes: a 20-second intro, a 90-second call of the last goal, 50 seconds of color, and a 20-second wrap. For color, I will use the striker’s goal total from the school’s official stats page, dated through Saturday. I will keep it to one page of prep.',
          review: 'A clear plan: a clip with its source and permission, an audience, the time split adding to 180 seconds, and one sourced fact for color. A reader should know exactly what you will record.',
          after: 'That plan is your contract with yourself. Next lesson, you record it.',
        },
      },
    ],
    recap: [
      'The project is a three-minute demo reel: an intro, a call of one clip, color, and a wrap, in your own voice.',
      'Use only footage you may use: your own recording with permission, or footage the owner gives you. Anything else is for private practice.',
      'Budget the 180 seconds first: 20 intro, 90 call, 50 color, 20 wrap. At 150 words a minute, write less than the clock allows.',
      'Make a one-page card: names with pronunciations, the score and a few sourced, dated facts.',
    ],
    words: [
      { term: 'demo reel', means: 'a short sample of your work that you send to someone who might hire you' },
      { term: 'goal line', means: 'one sentence saying who a project is for and what it should prove' },
      { term: 'rights', means: 'the legal permission to use a recording' },
      { term: 'prep card', means: 'a one-page sheet of names, score and sourced facts for a call' },
    ],
    homework: {
      deed: 'Choose your clip, write the one-page plan and the prep card',
      how: '1. Choose a real game you may use: your own recording with permission, or footage a school or league lets you use. 2. Write your goal line and the 180-second split. 3. Make a one-page prep card with names, pronunciations, the score and three sourced, dated facts. 4. Save both pages in a folder called "Demo reel". 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'smb202-14',
    title: 'Your project: record the reel',
    minutes: 13,
    goals: [
      'Set up a quiet space and a phone or microphone so the reel sounds clean',
      'Record full takes and keep a take log',
      'Cut a take to length by working out how many words to trim',
    ],
    steps: [
      {
        say: 'Today you record. You have a plan and a prep card. The goal is not a perfect take. It is several complete takes, so you have something to improve.',
        board: {
          title: 'SMB 202 · Lesson 14: Record the reel',
          lines: [
            'Quiet room, soft walls, phone a few inches off to the side',
            'Warm up, then record the whole reel, start to end',
            'Say the take number at the start; keep a log',
            'Three or more takes; back up the files',
          ],
        },
      },
      { say: 'Find a quiet room. Soft things, such as a closet of clothes or a blanket, soak up echo. Bare walls make you sound as if you are in a bathroom.' },
      {
        say: 'Turn off fans, phones and notifications. Close the window if you can. A hum you do not hear while recording is clear in a headset.',
        board: {
          title: 'Before you press record',
          lines: [
            'Quiet room, soft surroundings',
            'Phone on airplane mode so it does not buzz',
            'Mic a few inches away, slightly to the side',
            'A two-minute warm-up: hum, trill, read a paragraph',
          ],
        },
      },
      { say: 'Keep your script and card on a stand or taped to the wall, so you are not rustling paper near the microphone.' },
      {
        say: 'Do a ten-second test. Record a sentence, listen with headphones, and check for pops, hum and level. Fix it now, not after three takes.',
        board: {
          title: 'The ten-second test',
          lines: [
            'Say your name and the score at your real volume',
            'Listen back on headphones, not the phone speaker',
            'Pops? Turn slightly off to the side',
            'Hum or echo? Find the source and switch it off',
          ],
        },
      },
      { say: 'Record the whole reel in one go, not line by line. A full take keeps the pace and energy real, and it is how an announcer works on a live night.' },
      { say: 'If you stumble, keep going and fix it in the next take, or pause, breathe and restart from the top of that part. Do not stop for every small slip.' },
      { say: 'Say a slate at the start of each take: "Demo reel, take three." Later, when you listen, you will know which is which without guessing.' },
      {
        say: 'Keep a take log. A line per take: its number, its length, and one note on what was good and what was not. The log makes your improvements deliberate.',
        board: {
          title: 'A take log',
          lines: [
            'Take 1 · 3:25 · rushed the call, good intro',
            'Take 2 · 3:10 · stumbled on a name at 1:05',
            'Take 3 · 3:02 · clean call, color too long',
            'Mark your best take with a star',
          ],
        },
      },
      { say: 'Drink water, but skip milk and sugary drinks just before you record. They can leave your mouth sticky and add clicks to the recording.' },
      { say: 'Time matters. A reel of three minutes and a few seconds is fine, but five minutes is too long. If a take runs long, trim words, not your pace.' },
      { say: 'A free program such as Audacity records and edits on a computer. A phone’s voice recorder is enough to start. Use what you have.' },
      {
        check: {
          ask: 'Your phone’s voice memo sounds echoey in your bare bedroom. What helps most?',
          replies: [
            'Talk louder',
            'Record in a closet or under a blanket, where soft things soak up the echo',
            'Hold the phone far away',
          ],
          right: 1,
          why: 'Echo comes from sound bouncing off hard walls. Soft surroundings absorb it. Louder or farther only adds other problems.',
        },
      },
      {
        check: {
          ask: 'You stumble 40 seconds into a 3-minute take. What is usually best?',
          replies: [
            'Stop and delete everything',
            'Keep going to the end, then use the next take to fix it',
            'Start over every time, forever',
          ],
          right: 1,
          why: 'Finishing a take gives you a whole sample to review. Stopping at every slip never lets you hear your pace across three minutes.',
        },
      },
      {
        lab: {
          title: 'A recording session with Leroy',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy will run your session as a producer would. We will record a take and check it before moving on.',
          steps: [
            {
              do: 'Record a ten-second test line',
              see: 'You say your name and the score. Leroy plays it back through the headphones. There is a faint hum under the voice.',
            },
            {
              do: 'Find the hum',
              ask: 'What is the first thing to check?',
              replies: [
                'Anything nearby that makes noise: a fan, a fridge, a charger',
                'The color of the microphone',
                'How loud your voice is',
              ],
              right: 0,
              why: 'A steady hum is almost always a machine in the room. Switching it off is free and fixes it at the source.',
            },
            {
              do: 'Turn off the fan and record take one',
              see: 'The hum is gone. You say "Demo reel, take one" and record the full three minutes without stopping. You note a rushed section near the middle.',
            },
            {
              do: 'Log the take',
              ask: 'Which log line is most useful?',
              replies: [
                '"Take 1 · 3:20 · rushed the call at 1:30, good intro"',
                '"Take 1 · fine"',
                '"Take 1 · bad"',
              ],
              right: 0,
              why: 'A number, a length and a specific note tell you what to fix. "Fine" and "bad" tell you nothing about the next take.',
            },
          ],
          record: 'In your own words: what are the first two things you check before you record a real take?',
          after: 'Quiet, soft, tested. A take log makes every next take better than the last.',
        },
      },
      {
        solve: {
          title: 'Trim to three minutes',
          prompt: 'Your take runs 3:25. You want to land at 3:00. At about 150 words per minute, about how many words should you cut?',
          answer: 62.5,
          tolerance: 3,
          unit: 'words',
          hints: [
            'First find the seconds to remove: 3:25 minus 3:00 is 25 seconds.',
            '150 words a minute is 2.5 words a second. Multiply 25 by 2.5.',
          ],
          solution: '25 seconds × 2.5 words per second = 62.5 words. So cut about 60 words, a few sentences, rather than speak faster.',
          after: 'Around sixty words. Cut the weakest sentences, not the best silence.',
        },
      },
      {
        note: {
          prompt: 'After your first take, write one sentence about what you want to change in the next one, and the time in the take where it happened.',
          example: 'At about 1:30 I rushed the third pass. In take two I will slow down and breathe before the shot.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the 20-second intro',
          kind: 'write',
          prompt: 'Write the intro of your reel, about 50 words (3 to 6 sentences): who you are, what game it is, where, and the score or situation. Use plain, spoken language.',
          starter: 'Hello.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 40 and 60 words', words: [40, 60] },
            { name: 'Says who you are (my name, I am, this is)', uses: 'my name|I am|I’m|I\'m|this is', flags: 'i' },
            { name: 'Says the game or sport', uses: 'game|match|race|meet|volleyball|soccer|football|basketball|baseball|softball|hockey|tennis', flags: 'i' },
            { name: 'Gives a number (score, minute or period)', uses: '\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten)\\b', flags: 'i' },
            { name: 'No parentheses', lacks: '[()]' },
          ],
          hints: [
            'Start with your name and the matchup: "This is Sam Lee at Eastside Field."',
            'End on the situation: the score, the time left, what is at stake.',
          ],
          solution: 'Hello, I am Sam Lee, and this is the Friday night match between Eastside and Westfield. We are at Eastside Field. It is tied one to one with three minutes left. The winner moves on to the league final, and Westfield has the ball on the right side.',
          review: 'A short spoken intro: who is speaking, what game and where, and the situation with a number. About fifty words, easy to say, with no print shorthand.',
          after: 'Say it three times aloud and time it. Twenty seconds is the target.',
        },
      },
    ],
    recap: [
      'Record in a quiet, soft room with the phone or mic a few inches off to the side. Test ten seconds and fix hum and pops first.',
      'Record the whole reel in one go, say the take number, and keep going through a stumble.',
      'Keep a take log: number, length and one specific note, so each take improves on the last.',
      'To trim a take, cut words, not pace. At 150 words a minute, each second is about 2.5 words.',
    ],
    words: [
      { term: 'take', means: 'one complete recording of the reel' },
      { term: 'slate', means: 'a spoken label at the start of a take, such as "take three"' },
      { term: 'take log', means: 'a list of each take with its length and notes' },
      { term: 'room tone', means: 'the quiet background sound of a room, which hum or echo can spoil' },
    ],
    homework: {
      deed: 'Record at least three full takes of your reel and log them',
      how: '1. Choose a quiet, soft place and test ten seconds. 2. Record the whole reel with your clip, saying "Demo reel, take one" first. 3. Record at least two more takes, each time fixing the main thing from your last note. 4. Keep a take log with number, length and a note, and star your best. Save all files. A free program such as Audacity can help. 45 minutes.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'smb202-15',
    title: 'Your project: check and improve the reel',
    minutes: 13,
    goals: [
      'Review your best take with a scorecard and check each fact against its source',
      'Get honest feedback from one real listener and choose the one change to make',
      'Measure your pace from a transcript and make light edits',
    ],
    steps: [
      {
        say: 'You have takes and a log. Now you listen like a producer. The goal is not perfection. It is the two or three changes that matter most.',
        board: {
          title: 'SMB 202 · Lesson 15: Check and improve',
          lines: [
            'Listen after a break, with fresh ears and headphones',
            'Score it; check every fact against its source',
            'One real listener, three questions',
            'Fix the biggest problem first; edit lightly',
          ],
        },
      },
      { say: 'Wait an hour, or a day, before you listen. Right after recording, you hear what you meant. After a break, you hear what is actually there.' },
      {
        say: 'Listen with headphones and a pencil. Make a scorecard with a few items you can judge yes or no, so the result is not just a feeling.',
        board: {
          title: 'The reel scorecard',
          lines: [
            'Clear intro: who, what, where, score?',
            'Name first, present tense, strong verbs?',
            'Silence after the big moment?',
            'Pops, hum, rushed spots? Score given on time?',
          ],
        },
      },
      { say: 'Note timestamps. "At 1:05 a pop on Pete’s" is something you can fix. "It sounded rough somewhere" is not. Write the minute and second.' },
      { say: 'Check every fact against its source: names against the roster, the score against the box score, the stat against the official page and its date.' },
      { say: 'If a fact is wrong, re-record that line, or cut it. A sample with a wrong name is worse than a shorter one that is accurate.' },
      { say: 'Measure your pace. Type or write out what you said, count the words, and divide by the minutes. That tells you if you rushed or dragged.' },
      {
        say: 'Then get a real listener. Ask a friend, a coach or a teacher to hear the reel without any explanation, and answer three questions.',
        board: {
          title: 'Three questions for a listener',
          lines: [
            'What was happening in the game, in your words?',
            'Was there any moment you were lost or bored?',
            'What is the one thing you would change?',
            'Do not defend your work; write down what you hear',
          ],
        },
      },
      {
        say: 'Your ears fool you. Listen once for the facts, once for the voice, and once for the pace, rather than trying to hear everything at once.',
        board: {
          title: 'Three listens, three jobs',
          lines: [
            'Listen 1: facts — names, score, clock, stats',
            'Listen 2: voice — pops, hum, energy, breath',
            'Listen 3: pace — rushed, dragged or just right',
            'Note a timestamp for every problem',
          ],
        },
      },
      { say: 'Do not argue with feedback. If one listener says a part dragged, it may be one opinion. If two say it, it is a fact about your reel.' },
      { say: 'Choose one big change. Maybe your call rushed, or the intro was long. Fixing one thing well beats a long list done halfway.' },
      {
        check: {
          ask: 'Your friend says the middle of the reel “dragged.” What is the most useful follow-up?',
          replies: [
            'Explain why you made those choices',
            'Ask where exactly it dragged, and what made it feel slow',
            'Say that the reel is fine',
          ],
          right: 1,
          why: 'A specific minute and reason gives you something to fix. Defending the choice, or dismissing it, ends the useful part of the feedback.',
        },
      },
      {
        check: {
          ask: 'You find a wrong player name at 1:20 in your best take. What is best?',
          replies: [
            'Re-record that part, or use a take where the name is right',
            'Leave it, since only you will notice',
            'Say the name louder next time',
          ],
          right: 0,
          why: 'A reel is a sample of your accuracy. A wrong name is the first thing a hiring person will notice, so correct it before you share.',
        },
      },
      {
        lab: {
          title: 'Fact-check the transcript',
          at: 2,
          intro: 'Come to the stats board. Hana has your transcript and the official box score. We will check each fact the way she does before a broadcast.',
          steps: [
            {
              do: 'Read the facts in your transcript',
              see: 'You said that Lopez scored 14 points, that it was a 58-57 final, and that Grant had five blocks. Hana opens the official box score.',
            },
            {
              do: 'Compare the score and the points',
              see: 'The final is 58-57, which matches. Lopez has 16 points, not 14. Hana points: "That is a mistake in your reel."',
            },
            {
              do: 'Choose the fix',
              ask: 'What do you do about the 14 points?',
              replies: [
                'Fix the number in a new take, or cut the line',
                'Leave it, because it is close',
                'Change the box score',
              ],
              right: 0,
              why: 'The official number is the one to use. A line that is nearly right is still wrong, and the box score is not yours to change.',
            },
            {
              do: 'Note the lesson in your log',
              ask: 'Which log note helps you most?',
              replies: [
                '"Check every player’s points against the box score before re-recording."',
                '"Be more careful."',
                '"Hana was right."',
              ],
              right: 0,
              why: 'A specific habit can be repeated. "Be more careful" cannot be checked, so it does not change what you do.',
            },
          ],
          record: 'In your own words: how do you check the facts in your reel before you share it?',
          after: 'Each fact, against its source, with its date. That is what makes a reel trustworthy.',
        },
      },
      {
        solve: {
          title: 'Measure your pace',
          prompt: 'The transcript of your three-minute reel has 440 words. What was your pace in words per minute, to one decimal?',
          answer: 146.7,
          tolerance: 0.5,
          unit: 'words per minute',
          hints: [
            'Three minutes is 3. Divide the words by the minutes.',
            '440 ÷ 3.',
          ],
          solution: 'Pace = words ÷ minutes = 440 ÷ 3 = 146.7 words per minute, close to the calm 150 many speakers use.',
          after: 'About one forty-seven. That is a steady call, with room for a faster play.',
        },
      },
      { say: 'Edit lightly. Trim long silences, cut a stumble and balance the volume. Keep the breaths. A reel that sounds alive beats one that sounds scrubbed.' },
      {
        note: {
          prompt: 'After your listener’s feedback, write the one change you will make and why it matters most.',
          example: 'My listener said the intro was too long. I will cut it to 20 seconds so the call starts sooner.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your review of your own reel',
          kind: 'write',
          prompt: 'Write your self-review in 4 to 6 sentences: one thing that worked, one problem with its timestamp, one fact you checked, and the one change you will make.',
          starter: 'It was okay.',
          tests: [
            { name: 'Between 4 and 6 sentences', sentences: [4, 6] },
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Gives a timestamp such as 1:05', uses: '\\d:\\d\\d' },
            { name: 'Names something that worked', uses: 'worked|strength|good|well|clear|clean', flags: 'i' },
            { name: 'Says a fact was checked', uses: 'checked|box score|roster|official|source', flags: 'i' },
            { name: 'Names the one change', uses: 'change|fix|re-record|cut|trim|improve', flags: 'i' },
          ],
          hints: [
            'Say what worked first, then the problem with its minute and second.',
            'Then the fact you checked against its source, and the single change you will make.',
          ],
          solution: 'The intro worked well, because it named the teams and the score in about twenty seconds. At 1:05 I rushed the name of the Westfield forward and slurred it. I checked the score and Lopez’s points against the official box score, and the points were wrong, so I will fix them. My one change is to re-record the middle with the name on my card and the right number.',
          review: 'A specific, honest self-review: a real strength, a problem with a timestamp, a fact checked against a named source, and one clear change. It should read like notes you can act on tonight.',
          after: 'Strength, problem, check, change. Then do the one change.',
        },
      },
    ],
    recap: [
      'Listen after a break, with headphones and a scorecard. Note timestamps so each problem can be fixed.',
      'Check every name, score and stat against its source, and fix or cut anything wrong before you share.',
      'Get one real listener and three questions. Do not defend; write down what you hear, and pick the one biggest change.',
      'Measure pace as words divided by minutes, and edit lightly. A live-sounding reel beats a scrubbed one.',
    ],
    words: [
      { term: 'scorecard', means: 'a short list of yes-or-no items you use to judge your own work' },
      { term: 'timestamp', means: 'the minute and second in a recording where something happens' },
      { term: 'transcript', means: 'the written words of what was said in a recording' },
      { term: 'fact-check', means: 'compare each fact with its official source' },
    ],
    homework: {
      deed: 'Score your best take, check its facts and get one listener’s view',
      how: '1. Listen to your starred take with headphones after a break and score it on your scorecard, with timestamps. 2. Check every name, score and stat against its source. 3. Ask one real listener the three questions, without explaining first, and write their answers. 4. Choose one change, re-record or edit it, and note the new length. 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'smb202-16',
    title: 'Your project: finish, show it and what next',
    minutes: 13,
    goals: [
      'Package the reel with a clear title, a short description and an honest credit line',
      'Describe the reel on a résumé and in an interview',
      'Choose your next steps toward real broadcasting work',
    ],
    steps: [
      {
        say: 'Your reel is nearly done. Today you finish it, label it and learn how to put it in front of the people who can use it.',
        board: {
          title: 'SMB 202 · Lesson 16: Finish and show it',
          lines: [
            'Finish: the final file, named plainly',
            'Describe: what it is, how long, your role, the rights',
            'Show: a link or file, sent with a short note',
            'Next: keep practicing, and call a real game',
          ],
        },
      },
      { say: 'Export the final file in a common format, such as MP3 for audio. Name it so it is easy to find: "Sam Lee – Demo Reel – 3 min," not "final2."' },
      {
        say: 'Add a short description. A person who opens your reel should know in two lines what it is, how long it is, what you did, and what footage it uses.',
        board: {
          title: 'The reel’s description',
          lines: [
            'What: a three-minute play-by-play and color demo',
            'Game: Eastside vs. Westfield soccer, recorded with permission',
            'My role: wrote, voiced and edited it',
            'Contact: your email, in one place',
          ],
        },
      },
      { say: 'Be honest in the credit line. Say what you did yourself and what you did not. A hiring person trusts a plain description more than a grand one.' },
      {
        say: 'When you send it, write a short note. Say who you are, what the reel is, how long, and what you are asking for, such as a chance to call a game.',
        board: {
          title: 'The note that goes with the reel',
          lines: [
            'Who you are, in one line',
            'What is attached and how long it is',
            'What you are asking: a tryout, an internship, feedback',
            'A thank-you and your contact details',
          ],
        },
      },
      { say: 'Share where it is easy to open. A link to a file set to view-only, or a simple page, is better than a large attachment that may not open.' },
      { say: 'Keep your own copy, safe, in two places. Your first reel is the start of a body of work, and you will want it a year from now.' },
      {
        say: 'Now the résumé. One line, one action, one number. Begin with a verb: called, voiced, produced. Add what, how long and for whom.',
        board: {
          title: 'A résumé line for the reel',
          lines: [
            'Start with a verb: "Voiced and edited…"',
            'What: a three-minute play-by-play demo',
            'A number: 3 minutes, 4 takes, 225 words',
            'Plain words; no inflated claims',
          ],
        },
      },
      { say: 'Example: "Voiced and edited a three-minute play-by-play demo of a high school soccer match, over four takes." True, clear and specific.' },
      { say: 'In an interview, expect "walk me through your reel." Say the goal, one choice you made, one thing you fixed, and what you would do next.' },
      { say: 'Be truthful about problems. "My first take rushed, so I slowed down and re-recorded" shows you can listen to yourself, which employers want.' },
      {
        check: {
          ask: 'Which résumé line for the reel is best?',
          replies: [
            'Voiced and edited a three-minute play-by-play demo of a soccer match across four takes.',
            'Amazing broadcaster with a great voice and lots of experience.',
            'Did a reel.',
          ],
          right: 0,
          why: 'It starts with verbs, says what, how long and how, and makes no inflated claim. The others are vague or boastful.',
        },
      },
      {
        check: {
          ask: 'Where is the best place to put your reel when you send it to a station?',
          replies: [
            'In a link they can open without signing in',
            'Only in a text message',
            'On a device only you can open',
          ],
          right: 0,
          why: 'The easier it is to open, the more likely it is heard. A link to a file with view access works on any device.',
        },
      },
      {
        lab: {
          title: 'The interview, with Leroy',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy plays the station manager who just heard your reel. He has three questions for you.',
          steps: [
            {
              do: 'Hear his first question: "Walk me through your reel."',
              ask: 'Which answer is best?',
              replies: [
                'It is three minutes, and I made it to show I can call fast action and then explain it.',
                'It is fine, I guess.',
                'I recorded it and then I went home.',
              ],
              right: 0,
              why: 'It says the length, the goal and what it shows in one breath. The others give the manager nothing to work with.',
            },
            {
              do: 'Hear his second question: "What would you change?"',
              ask: 'Which answer is best?',
              replies: [
                'Nothing, it is perfect',
                'I slowed the rushed middle. Next I would add a second game for range.',
                'I would change everything',
              ],
              right: 1,
              why: 'It names a real fix and a next step. "Perfect" and "everything" both say you cannot judge your own work.',
            },
            {
              do: 'Hear his third question: "Where did the footage come from?"',
              ask: 'Which answer is best?',
              replies: [
                'I found it online.',
                'I recorded it myself at a game, with the league’s permission.',
                'I do not remember.',
              ],
              right: 1,
              why: 'The source and the permission are what he needs to hear. An unclear answer may cost you the job even if the reel is good.',
            },
            {
              do: 'Hear his last words',
              see: 'Leroy nods. "I would put you on the board for a high school game. Send me a note this week with your link." You write it down.',
            },
          ],
          record: 'In your own words: how do you answer "walk me through your reel" in three sentences?',
          after: 'Goal, a choice, a fix. A calm three-sentence answer is better than a long one.',
        },
      },
      { say: 'What next? Keep your reel alive. Record a second one every few months, with a new sport or a new role, and replace the old one when it is better.' },
      { say: 'Call real games. Many schools, leagues and student stations need announcers. A few real broadcasts teach more than any amount of practice.' },
      {
        explain: {
          ask: 'In your own words: what do you say about your reel in an interview, and why is honesty important?',
          look: ['goal', 'choice', 'fix', 'honest', 'truth', 'trust'],
          model: 'Say what the reel is for, one choice you made, and one thing you fixed or would improve. Be honest about the footage and your role, since employers trust plain, accurate answers more than big claims.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé that describe the reel. Begin with a verb, say what it is, how long, and include one number.',
          starter: 'I made a reel.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(Voiced|Called|Produced|Recorded|Wrote|Edited|Created|Hosted|Announced|Built|Directed)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten)\\b', flags: 'i' },
            { name: 'Says what it is (demo, reel, play-by-play)', uses: 'demo|reel|play-by-play|broadcast', flags: 'i' },
            { name: 'No empty brag (amazing, best, great, awesome)', lacks: '\\b(amazing|best|great|awesome|incredible)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with "Voiced" or "Called," then say what you made.',
            'Add the length and one more number, such as takes or words.',
          ],
          solution: 'Voiced, produced and edited a three-minute play-by-play demo reel of a high school soccer match, recorded over four takes and fact-checked against the official box score.',
          review: 'A résumé line with an action verb, a clear description of the reel, at least one number, and no empty praise. It should be true, specific and short enough to read in five seconds.',
          after: 'Verb, thing, number. That one line may be what gets your reel played.',
        },
      },
    ],
    recap: [
      'Name the final file plainly, add a two-line description with your role and the footage’s source, and keep your own safe copy.',
      'Share a link that opens without signing in, with a short, honest note and your contact.',
      'A résumé line begins with a verb, says what and how long, and includes a number, with no empty praise.',
      'In an interview, give the goal, one choice and one fix. Keep calling real games, and make a new reel every few months.',
    ],
    words: [
      { term: 'credit line', means: 'a short note saying who made a work and what each person did' },
      { term: 'portfolio', means: 'a collection of your best work that you show to others' },
      { term: 'view-only link', means: 'a link that lets someone open a file but not change it' },
      { term: 'action verb', means: 'a strong verb such as "voiced" or "produced" that starts a résumé line' },
    ],
    homework: {
      deed: 'Finish the reel, write its description and send it to one real person',
      how: '1. Export the final audio with a plain name, such as "Your Name – Demo Reel – 3 min." 2. Write a two-line description: what it is, the game, your role, and where the footage came from. 3. Write your résumé line. 4. Send the file or a view-only link, with a short, honest note, to one real person, such as a teacher, a coach or a station contact. Keep a copy of the message. 40 minutes.',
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
  {
    ask: 'You are reading cold and see a long name you cannot say. What is the best move before you go on air?',
    replies: [
      'Say it as best you can and hope no one notices',
      'Skip the name and say "the player"',
      'Ask for the pronunciation, then write it as it sounds on your copy',
      'Read the name very fast',
    ],
    right: 2,
    why: 'A name said wrong is heard by the player and the family. Ask the team contact, then mark it. Skipping is only for an emergency.',
  },
  {
    ask: 'Which version of a score is best to read aloud on the radio?',
    replies: [
      'Lakeview beat Westfield, twenty-four to twenty-one.',
      'Lakeview (11-3) 24, Westfield 21.',
      'LV 24, WF 21.',
      'Final: 24-21.',
    ],
    right: 0,
    why: 'Written the way you say it, in a short sentence with the teams named. The others are print shorthand you would have to translate while reading.',
  },
  {
    ask: 'A player is down and trainers are on the field. Which line is best on air?',
    replies: [
      'He looks like he tore a ligament. That could be the season.',
      'We are hearing it might be a concussion.',
      'Reyes is down at midfield and trainers are with him. It is 14-10, Westfield, with six minutes left.',
      'Nothing. Stay silent until play restarts.',
    ],
    right: 2,
    why: 'It says what you can see and gives the score and clock, with no guess about the injury. The others guess, or leave the listener wondering.',
  },
  {
    ask: 'You called the wrong name on a play, and you now know it was Reyes. What should you do?',
    replies: [
      'Say nothing, since the play is over',
      'Make a calm, quick correction, such as "that was Reyes," and go on',
      'Apologize at length until the break',
      'Blame the stats board',
    ],
    right: 1,
    why: 'A short fix is honest and keeps the call moving. Silence leaves the wrong name, and a long apology takes attention from the game.',
  },
  {
    ask: 'A batter has 30 hits, 10 walks, no hit-by-pitch, 100 at-bats and no sacrifice flies. What is her on-base percentage?',
    replies: [
      '.300',
      '.333',
      '.364',
      '.400',
    ],
    right: 2,
    why: 'Times on base = 30 + 10 = 40. Chances = 100 + 10 = 110. 40 ÷ 110 = .364.',
  },
  {
    ask: 'A show must end at 8:30:00. The last segment is 4:00 and the break before it is 2:00. When does the break begin?',
    replies: [
      '8:24:00',
      '8:26:00',
      '8:28:00',
      '8:22:00',
    ],
    right: 0,
    why: 'The last segment starts at 8:26:00 (8:30 minus 4:00). The break before it starts 2:00 earlier, at 8:24:00.',
  },
  {
    ask: 'A producer has a 16-second slot for a replay. The clip is 4 seconds at normal speed. What speed fits exactly?',
    replies: [
      'Half speed',
      'One-quarter speed',
      'Normal speed',
      'One-eighth speed',
    ],
    right: 1,
    why: 'Speed = clip length ÷ slot = 4 ÷ 16 = one-quarter. A quarter-speed replay takes four times as long as the clip.',
  },
  {
    ask: 'A youth league has not answered your request to stream its games. What is the right choice?',
    replies: [
      'Stream anyway, since you asked',
      'Stream, but only close-ups of adults',
      'Stream and take it down if someone complains',
      'Wait for a clear yes from the league, and do not stream until you have it',
    ],
    right: 3,
    why: 'Permission comes first, especially for minors. Silence is not a yes, and taking a video down later does not undo the problem.',
  },
  {
    ask: 'You are planning a demo reel you will share online. Which video is the safest to use?',
    replies: [
      'A clip of a national broadcast, saved from TV',
      'A highlight someone else uploaded to a video site',
      'A game you recorded yourself with the league’s permission',
      'A clip a friend sent without saying where it came from',
    ],
    right: 2,
    why: 'You made it and the league said yes. Broadcast footage and uploads belong to someone else, even when they are easy to find.',
  },
  {
    ask: 'Which is the best résumé line for a finished demo reel?',
    replies: [
      'Voiced and edited a three-minute play-by-play demo of a high school soccer match across four takes.',
      'Talented, passionate announcer with an amazing voice.',
      'Made a reel for fun.',
      'Responsible for broadcasting.',
    ],
    right: 0,
    why: 'It begins with action verbs, says what and how long, and includes a number with no empty praise. The others are vague or boastful.',
  },
];
