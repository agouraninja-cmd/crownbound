// THEA 201 — Voice & Movement. Professor Esperanza Ibarguen, the Stage (the Great
// Theater). Breath, posture and a relaxed voice; projection, articulation and range;
// movement, weight, gesture and character; stage combat safety and physical
// storytelling. Its stations: 0 the demonstration table (posture, a walking
// exercise, a script), 1 the wings (Marcus, the stage manager, as a partner for
// safe stage combat), 2 the lighting gallery (Bea, a voice to reach: the farthest
// listener). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'thea201-1',
    title: 'Breath, posture and a relaxed voice',
    minutes: 12,
    goals: [
      'Stand with easy alignment and breathe low into the body',
      'Release tension in the jaw, tongue and neck before you speak',
      'Care for your voice so it lasts through a long run',
    ],
    steps: [
      {
        say: 'Welcome to Voice and Movement. You will use your voice for the rest of your life. Let us learn how it works, so it works for you.',
        board: {
          title: 'THEA 201 · Lesson 1: Breath, posture, voice',
          lines: [
            'Posture: a long, easy line from head to heels',
            'Breath: low, quiet, from the middle of the body',
            'Relaxation: jaw, tongue and neck stay loose',
            'Care: rest, water, no straining',
          ],
        },
      },
      { say: 'Your voice starts with air. Air from the lungs passes the vocal folds in your throat, which vibrate. Your mouth then shapes that sound into words.' },
      { say: 'Think of a guitar. The strings are the vocal folds, the breath is the player\'s hand, and the guitar\'s body is your throat, mouth and nose.' },
      { say: 'So the voice is a system: breath, vibration, shaping. If any part is tight, the whole sound suffers. We start from the bottom, with the body.' },
      {
        say: 'Posture first. Stand with ears over shoulders, shoulders over hips, and hips over ankles. Soft knees, never locked.',
        board: {
          title: 'Easy alignment',
          lines: [
            'Feet hip-width, weight even on both feet',
            'Knees soft, not locked',
            'Ears over shoulders, over hips, over ankles',
            'Imagine a string lifting the crown of your head',
          ],
        },
      },
      { say: 'Why does it matter? A slumped chest squeezes the lungs; a lifted chin tightens the throat. Easy alignment gives breath room and a free path.' },
      {
        say: 'Now breath. Nervous people breathe high, with raised shoulders. Actors breathe low. Your belly and lower ribs widen as you breathe in.',
        board: {
          title: 'Low breathing',
          lines: [
            'The diaphragm, a muscle under the lungs, lowers',
            'Belly and lower ribs expand; shoulders stay still',
            'Breathe out slowly on a sound: "sss" or "ahh"',
            'Place a hand on your belly to feel it move',
          ],
        },
      },
      {
        check: {
          ask: 'Cleo takes a big breath before her line, and her shoulders jump up toward her ears. What should she change?',
          replies: [
            'Lift her shoulders even higher for more air',
            'Let the breath drop low so her belly and ribs widen and her shoulders stay still',
            'Hold the breath until she speaks',
            'Breathe only through her nose, however fast',
          ],
          right: 1,
          why: 'Raised shoulders mean a shallow, upper-chest breath that makes the voice tight. A low breath lets the diaphragm move fully and gives steady air. Holding the breath adds tension.',
        },
      },
      {
        lab: {
          title: 'Align, breathe, and release',
          at: 0,
          intro: 'Come to the table. Stand here beside me and do exactly what I say. I will tell you what to feel as we go.',
          steps: [
            {
              do: 'Stand with easy alignment, knees soft',
              see: 'You feel your weight settle evenly on both feet. The space between your ears and shoulders opens a little. You feel taller without effort.',
            },
            {
              do: 'Hand on belly: breathe in for four counts',
              see: 'Your belly moves out under your hand, and your lower ribs widen at the sides. Your shoulders stay quiet. The breath is silent and easy.',
            },
            {
              do: 'Breathe out on a long "sss" for eight counts',
              see: 'The air runs out steadily, and you feel the muscles of your lower belly slowly draw in. The sound stays even instead of fading fast.',
            },
            {
              do: 'Check your breath',
              ask: 'Your hand on your belly barely moves, but your shoulders rise. What does that tell you?',
              replies: [
                'You are breathing low and well',
                'You are not breathing at all',
                'You are breathing high; let the breath drop lower',
              ],
              right: 2,
              why: 'Rising shoulders and a still belly mean a high, shallow breath. Let the air drop low so the belly and ribs move instead.',
            },
          ],
          record: 'In your own words: where did you feel the breath in your body, and what did your shoulders do?',
          after: 'That low, quiet breath is the base of everything we do this semester.',
        },
      },
      { say: 'Feel it for yourself later: put two fingers lightly on your throat and hum. The buzz you feel is your vocal folds at work. Stop if it hurts.' },
      { say: 'A relaxed voice is not a weak voice. Relaxed means free of extra effort, so all your energy goes into the sound and the meaning.' },
      { say: 'Now release. Tension hides in three places: the jaw, the tongue and the neck. Tight there, and your voice sounds pinched and tired.' },
      {
        say: 'A few releases. Massage your jaw hinge. Let your tongue hang out. Make slow half-circles with your head. Then yawn and sigh on a low "haaah".',
        board: {
          title: 'Release tension',
          lines: [
            'Jaw: massage the hinge in front of your ears',
            'Tongue: stick it out, let it soften, pull it back',
            'Neck: slow half-circles, never force',
            'Yawn-sigh: a low, open "haaah"',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best habit for protecting your voice during a long rehearsal week?',
          replies: [
            'Whisper loudly all day to save the voice',
            'Clear your throat hard between every line',
            'Warm up, drink water, rest, and avoid straining',
            'Skip sleep so you have more time to rehearse',
          ],
          right: 2,
          why: 'Warm-up, water, rest and no straining protect the vocal folds. Forced whispering and harsh throat clearing are rough on them, and lack of sleep wears the whole body, including the voice.',
        },
      },
      { say: 'Care for the instrument: water, sleep, warm-ups, rest after loud work. If your voice hurts or stays hoarse for weeks, see a doctor.' },
      {
        note: {
          prompt: 'Notice your own habits for a day. Where does tension show up when you speak: shoulders, jaw, throat? Write what you notice.',
          example: 'When I am nervous in class, my shoulders creep up and my voice goes thin. I forget to breathe out.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your own pre-speech routine',
          kind: 'write',
          prompt: 'Write a routine of three or four steps for the two minutes before you speak: posture, breath, and one release. Start each step with an action word.',
          starter: 'Get ready and talk.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Includes posture (stand, knees, aligned, shoulders)', uses: '\\b(stand|standing|knees|align|aligned|alignment|posture|shoulders)\\b', flags: 'i' },
            { name: 'Includes breath (breathe, breath, exhale, belly)', uses: '\\b(breathe|breath|breathing|exhale|inhale|belly|ribs)\\b', flags: 'i' },
            { name: 'Includes a release (jaw, tongue, neck, yawn, sigh)', uses: '\\b(jaw|tongue|neck|yawn|sigh|loosen|release)\\b', flags: 'i' },
          ],
          hints: [
            'One step for posture, one for breath, one for release. Begin each with a verb.',
            'Try: "Stand with soft knees. Breathe low into your belly. Massage your jaw and yawn once."',
          ],
          solution: 'Stand with your feet hip-width and your knees soft. Breathe low, letting your belly and ribs widen, then exhale on a long "sss". Massage your jaw and let your tongue hang loose. Finish with one yawn and a low sigh.',
          review: 'Does the routine cover posture, breath and a release, in short action steps a person could really do in two minutes? It should be realistic and safe.',
          after: 'Use it before your next presentation, audition or class. It is a small habit with a big return.',
        },
      },
    ],
    recap: [
      'Voice is breath, vibration and shaping. Tension anywhere hurts the whole sound.',
      'Easy alignment: ears over shoulders over hips over ankles, knees soft.',
      'Breathe low: the belly and lower ribs widen, and the shoulders stay still.',
      'Release jaw, tongue and neck, and protect your voice with warm-ups, water and rest.',
    ],
    words: [
      { term: 'alignment', means: 'standing with head, shoulders, hips and ankles in an easy vertical line' },
      { term: 'diaphragm', means: 'the dome-shaped muscle under the lungs that lowers to draw air in' },
      { term: 'vocal folds', means: 'the two bands of tissue in the throat that vibrate to make sound' },
      { term: 'breath support', means: 'steady control of the outgoing air that keeps the voice even' },
      { term: 'tension', means: 'unneeded tightness that makes the voice thin or tired' },
      { term: 'warm-up', means: 'gentle exercises that prepare the body and voice' },
    ],
    homework: {
      deed: 'Do a five-minute breath and voice warm-up each day for three days',
      how: 'Each day: stand with easy alignment, take ten low breaths with a hand on your belly, exhale on a long "sss", massage your jaw, yawn-sigh three times, and hum gently. Afterward, write one line on how your voice felt. Stop if anything hurts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'thea201-2',
    title: 'Projection, articulation and range',
    minutes: 13,
    goals: [
      'Project to the back of a room without shouting or straining',
      'Speak clearly by shaping consonants and vowels with lips and tongue',
      'Use pitch, pace, volume and pauses to keep a voice alive',
    ],
    steps: [
      {
        say: 'Last time we built the base. Today the voice goes out into the room. Three words: projection, articulation and range.',
        board: {
          title: 'THEA 201 · Lesson 2: Projection, articulation, range',
          lines: [
            'Projection: reaching the back row, not shouting',
            'Articulation: crisp consonants, clear vowels',
            'Range and variety: pitch, pace, volume, pause',
            'Always: breath and relaxed throat',
          ],
        },
      },
      { say: 'Projection is not shouting. Shouting squeezes the throat and tires it fast. Projection is breath, intention and clear speech sent to a far listener.' },
      {
        say: 'Here is the recipe. Breathe low. Pick a person at the far end of the room. Mean what you say to them. Let the air do the work, not the neck.',
        board: {
          title: 'How to project',
          lines: [
            '1. Breathe low, stay easy through the neck',
            '2. Pick a target at the far end of the room',
            '3. Speak TO that person, with full intention',
            '4. Let the air carry the sound; no pushing',
          ],
        },
      },
      {
        check: {
          ask: 'Eli must be heard in the last row. He tightens his neck and pushes. After ten minutes his voice is raspy. What went wrong?',
          replies: [
            'He used breath support and targeted a far listener',
            'He pushed from the throat instead of using breath and intention',
            'He drank water before speaking',
            'He stood with easy alignment',
          ],
          right: 1,
          why: 'Pushing from the throat strains the vocal folds. Projection comes from low breath, a clear target, and meaning. Alignment and water help rather than hurt.',
        },
      },
      { say: 'Next, articulation. Clear speech is shaped by the lips, the tongue and the teeth. Consonants carry meaning to the back row.' },
      { say: 'Think of your mouth as a shaping tool. Open it enough for vowels to ring, and let the tongue tip and lips do quick, exact work on consonants.' },
      { say: 'Vowels carry the sound; consonants carry the sense. "Cat", "bat", "pat" differ only by their first consonant. If you blur it, the word is lost.' },
      {
        say: 'Warm up your articulation with tongue twisters. Say them slowly and crisply first, then faster. Over-shape every consonant on purpose.',
        board: {
          title: 'Tongue twisters',
          lines: [
            'Unique New York',
            'Red leather, yellow leather',
            'Peter Piper picked a peck of pickled peppers',
            'Slow and crisp first; speed comes later',
          ],
        },
      },
      {
        lab: {
          title: 'Speak to the back row',
          at: 2,
          intro: 'Come stand below the lighting gallery. Bea is climbing down from her lamps to sit in the back row, and you will speak to her from here.',
          steps: [
            {
              do: 'Say a line mumbled, from the stage',
              see: 'Bea cups her hand to her ear in the last row. She can tell you are speaking but cannot make out the words. Vowels carried, but your consonants did not.',
            },
            {
              do: 'Say it again with crisp consonants and a far target',
              see: 'You aim the line at Bea\'s face. T, K and P pop, and the words are suddenly clear. You did not get any louder, but the sound arrives.',
            },
            {
              do: 'Push the same line from your throat, just once',
              see: 'You tense your neck and push. It is loud but harsh, and you can feel the strain in your throat. Bea says the words are not clearer, just uglier.',
            },
            {
              do: 'Compare the three tries',
              ask: 'Which try would you use for a long run of eight shows a week?',
              replies: [
                'The mumble, to save energy',
                'The pushed line, because it is loud',
                'The crisp, targeted line on low breath',
              ],
              right: 2,
              why: 'The crisp, targeted line carries to the back with the least strain. Pushing wears the voice out, and mumbling loses the audience.',
            },
          ],
          record: 'In your own words: what was the difference between loud and clear?',
          after: 'Clear beats loud every time. A clear line reaches farther than a muddy shout.',
        },
      },
      { say: 'Resonance is the richness a voice gains as it rings in the open throat, mouth and nose. A relaxed, open body adds it with no extra effort.' },
      { say: 'Now range: the span of pitches your voice can reach, low to high. One pitch, speed and volume makes a monotone. Variety keeps people listening.' },
      {
        say: 'You can vary four things. Pitch: how high or low. Pace: how fast. Volume: how loud or soft. Pause: a silence. Change one at a time, and on purpose.',
        board: {
          title: 'Four ways to vary a voice',
          lines: [
            'Pitch: higher for surprise, lower for weight',
            'Pace: faster for excitement, slower for importance',
            'Volume: softer can draw people in',
            'Pause: silence before or after a key word',
          ],
        },
      },
      { say: 'Silence is a tool. A pause before a key word makes listeners lean in. Beginners rush to fill every gap, and that hides the best moments.' },
      {
        check: {
          ask: 'A speaker reads a speech in one pitch at the same speed. Which single change would most help the key sentence stand out?',
          replies: [
            'Say the whole speech faster',
            'Lower the volume to a mumble for the entire speech',
            'Slow down, pause before the key sentence, then say it clearly',
            'Raise the pitch of every word',
          ],
          right: 2,
          why: 'A pause and a slower pace signal that something important is coming. Doing the same thing to every word keeps it flat.',
        },
      },
      { say: 'Practice in rooms of different sizes. A small room needs less volume and the same clarity. Your target moves, but the technique does not change.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between projecting and shouting, and how does articulation help?',
          look: ['breath', 'throat', 'strain', 'consonants', 'target', 'clear'],
          model: 'Projecting uses low breath and a far-away target to send clear sound across a room without strain. Shouting pushes from a tight throat and tires the voice. Crisp consonants carry the words to the back row, so I do not need to be much louder.',
        },
      },
      {
        code: {
          title: 'Mark a sentence for variety',
          kind: 'write',
          prompt: 'Rewrite the sentence so a speaker would say it with life. Use at least two slashes "/" for pauses, and put one or two key words in CAPITAL letters for emphasis.',
          starter: 'We have worked for months and now the day has finally come to open the show.',
          tests: [
            { name: 'At least two pauses marked with "/"', count: '/', min: 2 },
            { name: 'At least one key word in CAPITALS', uses: '\\b[A-Z]{3,}\\b' },
            { name: 'Still one to two sentences', sentences: [1, 2] },
            { name: 'At least 10 words', words: [10, null] },
          ],
          hints: [
            'Put a slash where a pause would help the listener, such as after "months" and before "open".',
            'Try: "We have worked for MONTHS / and now / the day has finally come / to OPEN the show."',
          ],
          solution: 'We have worked for MONTHS / and now / the day has finally come / to OPEN the show.',
          review: 'Are the pauses placed where they help meaning, and is the emphasis on words that matter? The sentence should still read clearly as the same sentence.',
          after: 'Read it aloud. Notice how pauses and stress turn a flat line into a living one.',
        },
      },
    ],
    recap: [
      'Projection is breath plus a far target plus intention, not shouting.',
      'Crisp consonants carry words to the back row; tongue twisters train them.',
      'Clear beats loud: a clear voice reaches farther and tires less.',
      'Vary pitch, pace, volume and pause on purpose so the voice stays alive.',
    ],
    words: [
      { term: 'projection', means: 'sending a clear voice to the back of a room with breath and intention' },
      { term: 'articulation', means: 'shaping consonants and vowels clearly with lips, tongue and teeth' },
      { term: 'range', means: 'the span of pitches a voice can reach, from its lowest note to its highest' },
      { term: 'pitch', means: 'how high or low a voice sounds' },
      { term: 'pace', means: 'the speed at which you speak' },
      { term: 'monotone', means: 'a voice that stays on one pitch and speed' },
      { term: 'resonance', means: 'the richness a voice gains as it rings in the open spaces of the throat, mouth and nose' },
    ],
    homework: {
      deed: 'Record yourself reading one page twice, flat and then varied',
      how: 'Choose a page from a book or a speech. Record yourself reading it flat. Then mark where to pause, which words to stress, and where to slow down. Record it again with those changes. Listen to both and write down what the second version does better.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'thea201-3',
    title: 'Movement: weight, gesture and character',
    minutes: 13,
    goals: [
      'Start from a neutral, balanced body before building a character',
      'Use weight, speed and a leading body part to make a character move',
      'Choose gestures that mean something, and drop the ones that do not',
    ],
    steps: [
      {
        say: 'A character is not only what they say. We know a lot about someone by the way they walk through a door. Today we build characters from the body.',
        board: {
          title: 'THEA 201 · Lesson 3: Movement and character',
          lines: [
            'Neutral: a balanced start with nothing added',
            'Weight: heavy or light, grounded or floating',
            'Leading: which part of the body goes first',
            'Gesture: a movement that means something',
          ],
        },
      },
      { say: 'Start with neutral. Stand balanced and relaxed, hands at your sides, face quiet. Nothing added. That is your default, and you build from it.' },
      { say: 'Most of us have habits: a hunch, a crossed leg, a hand in a pocket. Neutral helps you notice them, so you can choose a different body for a character.' },
      {
        say: 'First tool: weight. Imagine your body very heavy, as if wading through mud, then very light, as if walking on clouds. Each one tells a story.',
        board: {
          title: 'Weight',
          lines: [
            'Heavy: sinks into the floor; slow, tired or powerful',
            'Light: floats; quick, nervous or playful',
            'Where is the weight: feet, belly, head?',
            'Same body, very different person',
          ],
        },
      },
      {
        check: {
          ask: 'You are playing a tired old night watchman who has walked the same halls for forty years. Which weight and speed fit best?',
          replies: [
            'Light and quick, bouncing on the toes',
            'Light and frantic, darting about',
            'Sharp, fast, and tense',
            'Heavy and slow, weight low in the feet',
          ],
          right: 3,
          why: 'Weight low, a heavy, slow walk shows tiredness and long habit. Light, quick movement suggests youth or nerves, which would send a different message.',
        },
      },
      { say: 'Second tool: the leading center. Pick a body part and let it lead you into the room: head, chest, hips or knees. Each suggests a different person.' },
      { say: 'Lead with the chest and you look proud or brave. Lead with the head, thoughtful; with the chin, snooty. Lead with the hips, easygoing or sly.' },
      {
        lab: {
          title: 'Walk three people across the stage',
          at: 0,
          intro: 'Come to the table, then walk a lane of the stage. I will name a character, and you will move in the way you think they would.',
          steps: [
            {
              do: 'Walk in neutral, hands at your sides',
              see: 'You cross the lane at an easy, even pace. You feel your own habits: how you swing your arms, which foot is bolder. This is your baseline.',
            },
            {
              do: 'Walk leading with your chest, weight high and light',
              see: 'Your head lifts and your steps feel bold and a little quick. People watching would guess a proud, confident person, maybe a little vain.',
            },
            {
              do: 'Walk leading with your head, weight low and heavy',
              see: 'Your head pushes forward, your steps are slow and planted, and your shoulders round. You look like someone carrying worry or a heavy load.',
            },
            {
              do: 'Predict a new walk',
              ask: 'Which walk would suit a nervous, shy student who hopes not to be noticed?',
              replies: [
                'Light and quick, shoulders drawn in, head slightly down',
                'Chest leading, bold and high',
                'Heavy and slow, stomping each step',
              ],
              right: 0,
              why: 'Quick, light steps with shoulders drawn in and head down read as shy and wary. The bold, chest-first walk reads as confident, and a stomp reads as angry or determined.',
            },
          ],
          record: 'In your own words: what did you notice about how your body changed with each walk?',
          after: 'You changed the person without changing a word. The audience will believe the body first.',
        },
      },
      {
        say: 'Speed is another dial. Rushed movement can read as nervous or eager; slow, smooth movement as calm, tired or sinister. Vary it with the scene.',
        board: {
          title: 'Dials for a character\'s movement',
          lines: [
            'Weight: heavy ... light',
            'Speed: slow ... quick',
            'Leading part: head, chest, hips, knees',
            'Gesture: small and precise ... large and open',
          ],
        },
      },
      { say: 'Now gesture. A gesture is a movement of the hands, arms, head or body that means something. In theater, the best gestures are chosen and purposeful.' },
      {
        say: 'Beginners often fidget: touching hair, shifting feet, waving hands for no reason. It steals attention from the story. Stillness makes a gesture count.',
        board: {
          title: 'Gesture, chosen',
          lines: [
            'Each gesture should have a reason',
            'Stillness first; move on purpose',
            'Large enough to read from the back row',
            'Match the gesture to the want: reach, push, hide',
          ],
        },
      },
      {
        check: {
          ask: 'In a scene, Pablo keeps adjusting his collar, brushing his hair, and shifting his feet. What is the best note for him?',
          replies: [
            'Add more of the same movements',
            'Hold still and gesture only when it serves what the character wants',
            'Stand behind a chair for the whole show',
            'Speak much faster',
          ],
          right: 1,
          why: 'Nervous habits distract from the story. Stillness lets each deliberate gesture carry meaning.',
        },
      },
      { say: 'Gesture works best when it comes from the want. A character who wants to push someone away may already be pushing. Let the objective move the body.' },
      { say: 'Do not play a cartoon. Pick one or two clear choices and commit. Audiences read small details, and a single honest choice beats five exaggerated ones.' },
      { say: 'Your best source is real people. Borrow how a grandparent stands or how a coach walks. Real observation makes believable characters.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Watch a person on a street, in a shop or on screen. Describe how they walk: weight, speed, which part leads, and what it says about them.',
          example: 'An older man in a grocery store. Heavy, slow, head forward. He seemed to be thinking about every step. He looked patient.',
        },
      },
      {
        code: {
          title: 'Describe a character by how they move',
          kind: 'write',
          prompt: 'In three or four sentences, describe how a character walks into a room. Use weight (heavy or light), a leading body part, and one gesture that shows what they want.',
          starter: 'He walks in and sits down.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Mentions weight (heavy or light)', uses: '\\b(heavy|heavily|light|lightly|weight)\\b', flags: 'i' },
            { name: 'Names a leading body part', uses: '\\b(chest|head|hips?|chin|knees?|shoulders?|belly|nose)\\b', flags: 'i' },
            { name: 'Includes a gesture', uses: '\\b(gesture|hand|hands|reaches?|pushes?|points?|waves?|clutches|clasps?|folds|arm|arms)\\b', flags: 'i' },
          ],
          hints: [
            'Choose one weight word and one body part that leads. Then add one purposeful gesture from the hands or arms.',
            'Try: "Marta enters light and quick, her head leading, tipped down. Her hands clutch her bag. She reaches toward the door as if to leave."',
          ],
          solution: 'Marta enters light and quick, her head leading the way, tipped down. Her shoulders are drawn in, and she clutches her bag with both hands. She reaches toward the door, as if she would like to leave.',
          review: 'Does it use weight, a leading part and a gesture that shows what the character wants, in short sentences? The body should tell a story.',
          after: 'Now go and walk that character across a room. See if you can feel who she is.',
        },
      },
    ],
    recap: [
      'Start from neutral, a balanced body, so you can notice and change your habits.',
      'Weight and a leading body part shape a character: heavy or light, chest or head.',
      'A gesture should mean something, and stillness makes it count.',
      'Let the objective move the body: a character who wants to push away may already be pushing.',
    ],
    words: [
      { term: 'neutral', means: 'a balanced, relaxed starting posture with no character added' },
      { term: 'weight', means: 'the sense of heaviness or lightness in a movement' },
      { term: 'leading center', means: 'the part of the body that seems to lead a character into a room' },
      { term: 'gesture', means: 'a purposeful movement of the hands, arms, head or body' },
      { term: 'physical habit', means: 'a movement a person repeats without thinking' },
    ],
    homework: {
      deed: 'People-watch for 15 minutes and build one character from it',
      how: 'Sit somewhere public for fifteen minutes. Pick one person and notice weight, speed, leading body part and habitual gestures. Write five sentences describing them. Then, in private, try walking and sitting like them and notice what your body feels.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'thea201-4',
    title: 'Stage combat safety and physical storytelling',
    minutes: 13,
    goals: [
      'Explain why stage combat is choreographed and rehearsed slowly',
      'Name the safety rules: distance, partner control, signals and warm-ups',
      'Tell a story with the body alone, without words',
    ],
    steps: [
      {
        say: 'Today we cover fights that look real and are completely safe. A good stage fight is a dance with a story, and its first rule is that nobody gets hurt.',
        board: {
          title: 'THEA 201 · Lesson 4: Safe fights and body stories',
          lines: [
            'Stage combat: choreographed, rehearsed, controlled',
            'Safety first: distance, control, signals',
            'The story sells it, not the force',
            'Physical storytelling: the body alone tells it',
          ],
        },
      },
      { say: 'The key idea is that nothing in stage combat is a real fight. Every move is planned in advance, practiced slowly, and agreed by both partners.' },
      { say: 'The audience believes the fight because of the actors\' reactions and angles, not because anyone is hit. Safe fighting is acting plus good teamwork.' },
      {
        say: 'Here are the safety rules, and they are not optional. Copy them down. Real fight directors teach every one of them, every time.',
        board: {
          title: 'Stage combat safety',
          lines: [
            'Warm up the body before any fight work',
            'Choreograph it; never improvise a blow',
            'Slow first, then build speed gradually',
            'Keep distance; blows pass beside the target, not on it',
            'Agree a stop word; "Hold" stops all action',
          ],
        },
      },
      {
        check: {
          ask: 'The fight is working in slow motion. The director says, "Now run it at full speed!" Which is the safe choice?',
          replies: [
            'Do it at full speed right away to save time',
            'Skip the warm-up to start sooner',
            'Build speed in steps, checking each time that both partners feel safe',
            'Add a few new moves on the spot',
          ],
          right: 2,
          why: 'Speed builds a little at a time, and both partners confirm they are comfortable at each step. Jumping to full speed, or improvising, is how people get hurt.',
        },
      },
      { say: 'Another rule: the partner receiving the action controls it. They set the timing and do the moving themselves, so no real force ever lands on them.' },
      {
        say: 'Add the reaction and the story. Fights are about what each person wants. Know why your character is fighting, and the movement will feel true.',
        board: {
          title: 'What makes a fight read',
          lines: [
            'A clear want: why are they fighting?',
            'Eye contact before and after the move',
            'A big, readable reaction to the hit',
            'Control: always the same, every night',
          ],
        },
      },
      { say: 'Distance is set in rehearsal. The reaction sells the hit: a snap of the head or a stagger makes it read from the seats.' },
      {
        lab: {
          title: 'A safe push with Marcus',
          at: 1,
          intro: 'Come to the wings. Marcus has agreed to be your partner. We will walk through a simple pushing fight, slowly, with all the rules.',
          steps: [
            {
              do: 'Warm up, then agree on the stop word with Marcus',
              see: 'You loosen your shoulders and wrists. Marcus nods: "If anyone says Hold, we both freeze right away." You both repeat it back aloud.',
            },
            {
              do: 'Walk the move at half speed, with space between',
              see: 'Your hands rest on his shoulders with no force at all. Marcus steps back on his own timing and lets his arms fly out. He makes the shove; it looks real.',
            },
            {
              do: 'Add the reaction and your eye contact',
              see: 'Marcus gasps and stumbles a half-step. You keep your eyes on his the whole time, checking that he is ready. The audience would swear the push was real.',
            },
            {
              do: 'Review who controls the move',
              ask: 'In the push, who decides when the move is released and how it lands?',
              replies: [
                'The attacker alone',
                'The person being attacked, because they control the timing and reaction',
                'The audience',
              ],
              right: 1,
              why: 'The person receiving the action controls it. They set the timing and move themselves, so no real force is used, and their reaction sells the push.',
            },
          ],
          record: 'In your own words: which safety rule mattered most in that push, and why?',
          after: 'Safe, slow, agreed. That is how professionals stay safe through eight shows a week.',
        },
      },
      { say: 'Never practice a fight with a friend on your own, just for fun. Real stage combat is learned in a class with a trained fight director in the room.' },
      { say: 'Fights end, too. Plan the ending as carefully as the blow: who wins, who falls, who exits. An unplanned ending is where accidents happen.' },
      { say: 'Professional shows hold a "fight call" before each performance: a short, slow run-through of every fight to check footing and timing.' },
      { say: 'With weapons, props are checked before every show and the floor is cleared. Only trained actors handle them, under a trained fight director.' },
      {
        say: 'Last topic: physical storytelling. Sometimes there are no words. A scene told with posture, gesture and movement alone can be very powerful.',
        board: {
          title: 'Telling a story with the body',
          lines: [
            'Beginning, middle, end, with no words',
            'Clear gesture: reach, recoil, hide, welcome',
            'Use the whole body and the space',
            'Show a change: the story is what changes',
          ],
        },
      },
      {
        check: {
          ask: 'You must show in silence that a character finds a letter, reads it, and is crushed by the news. Which plan tells the story best?',
          replies: [
            'Reach for it eagerly, read it, then your body crumples as you sink slowly',
            'Stand still and stare into space the whole time',
            'Wave your arms constantly',
            'Walk off immediately',
          ],
          right: 0,
          why: 'A clear beginning (eager reach), middle (reading), and end (crumpling) shows the change, so the audience follows the story without a word.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are three safety rules of stage combat, and why do they matter?',
          look: ['warm', 'slow', 'distance', 'choreograph', 'stop', 'partner'],
          model: 'Choreograph the fight and never improvise, so both partners know every move. Start slow and build speed gradually, so mistakes happen at a safe speed. Keep distance and agree a stop word, so no blow lands and anyone can stop the action.',
        },
      },
      {
        code: {
          title: 'Plan a safe fight in writing',
          kind: 'write',
          prompt: 'In 3 to 5 sentences, plan a short, safe stage push. Include a warm-up, a stop word, working slowly first, and how the partner who is hit reacts.',
          starter: 'We will just do the fight and see how it goes.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Includes a warm-up', uses: '\\b(warm|warm-up|warm up|stretch|loosen)\\b', flags: 'i' },
            { name: 'Includes a stop word or signal', uses: '\\b(stop word|"?hold"?|stop|signal|freeze)\\b', flags: 'i' },
            { name: 'Says to go slowly or at half speed first', uses: '\\b(slow|slowly|half speed|half-speed|walk through)\\b', flags: 'i' },
            { name: 'Describes the partner\'s reaction', uses: '\\b(react|reaction|stumbles?|gasps?|stagger|snap|recoil)\\b', flags: 'i' },
          ],
          hints: [
            'Cover safety in order: warm up, agree a stop word, walk it slowly, then add the reaction.',
            'Try: "We warm up first. We agree that Hold means freeze. We walk the push slowly, then my partner stumbles back."',
          ],
          solution: 'We warm up our shoulders and wrists first. We agree that "Hold" means everyone freezes. We walk the push slowly, my hands on his shoulders with no force, and build speed in steps. My partner decides the timing and reacts with a stumble and a gasp.',
          review: 'Does the plan cover warm-up, a stop word, slow-first practice, no real force, and the partner\'s reaction? It should be safe and realistic, with no improvised blows.',
          after: 'That is the plan a real fight director would ask for. Never skip a step.',
        },
      },
    ],
    recap: [
      'Stage combat is choreographed and rehearsed slowly. Nothing is improvised, and no blow carries real force.',
      'Safety rules: warm up, go slow first, keep distance, agree a stop word, and let the receiver control the timing.',
      'The reaction, not the force, sells the hit, and a fight call checks it before every show.',
      'Physical storytelling shows a beginning, middle and end through the body alone.',
    ],
    words: [
      { term: 'stage combat', means: 'planned, rehearsed fighting for the stage that looks real and is safe' },
      { term: 'choreography', means: 'the planned sequence of movements in a fight or dance' },
      { term: 'fight call', means: 'a short run-through of every fight before a performance' },
      { term: 'stop word', means: 'an agreed word, such as "Hold", that freezes all action at once' },
      { term: 'physical storytelling', means: 'telling a story with the body, gesture and movement alone' },
    ],
    homework: {
      deed: 'Tell a one-minute story without words and film it',
      how: 'Plan a one-minute silent story with a clear beginning, middle and end: finding something, a change, a result. Film it on your phone, standing in a clear space with room around you. Show it to a friend and ask them to say what happened. If it is unclear, adjust the gestures and try again.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sequence best describes how the voice is made?',
    replies: [
      'Air from the lungs vibrates the vocal folds, and the mouth shapes the sound',
      'The tongue makes the sound and the lungs only listen',
      'The ears make the sound and the throat shapes it',
      'Sound is made only in the nose',
    ],
    right: 0,
    why: 'Breath passes the vocal folds, which vibrate, and the mouth, tongue and lips shape the result into words.',
  },
  {
    ask: 'As an actor breathes in for a long speech, which sign shows a healthy low breath?',
    replies: [
      'The shoulders lift toward the ears',
      'The belly and lower ribs widen while the shoulders stay still',
      'The chin tilts up and the throat tightens',
      'The breath is held for a count of ten',
    ],
    right: 1,
    why: 'A low breath lets the diaphragm move fully. The belly and lower ribs widen, and the shoulders stay quiet. Raised shoulders signal a high, shallow breath.',
  },
  {
    ask: 'An actor\'s voice is hoarse after a week of rehearsals with a lot of pushing. Which is the best first response?',
    replies: [
      'Whisper as hard as possible all day',
      'Push even harder to build strength',
      'Clear the throat forcefully every few minutes',
      'Rest, drink water, warm up gently, and stop straining',
    ],
    right: 3,
    why: 'Rest, hydration and gentle warm-ups help recovery. Pushing, forced whispering and harsh throat clearing add strain. See a doctor if hoarseness lasts for weeks.',
  },
  {
    ask: 'What is the difference between projection and shouting?',
    replies: [
      'There is none; they are the same',
      'Projection uses breath, a far target and clear speech, while shouting strains the throat',
      'Projection is quieter than speaking',
      'Shouting uses breath support and projection does not',
    ],
    right: 1,
    why: 'Projection sends clear sound with low breath and intention. Shouting pushes from a tight throat and tires the voice.',
  },
  {
    ask: 'Which warm-up best trains crisp consonants?',
    replies: [
      'Holding a note for thirty seconds',
      'Humming with your mouth shut',
      'Slow, crisp tongue twisters like "Unique New York"',
      'Yawning widely',
    ],
    right: 2,
    why: 'Tongue twisters practice quick, exact shaping with the tongue and lips. A held note trains breath, humming warms resonance, and a yawn releases tension.',
  },
  {
    ask: 'A speaker uses the same pitch, pace and volume for ten minutes. Which change gives the best variety?',
    replies: [
      'Speak faster all the time',
      'Pause before key sentences, vary pitch and pace, and sometimes drop the volume',
      'Raise the volume until the end',
      'Read only in a whisper',
    ],
    right: 1,
    why: 'Pausing and varying pitch, pace and volume on purpose keeps listeners engaged. Doing the same thing the whole time brings back the monotone.',
  },
  {
    ask: 'An actor plays a proud, confident general. Which movement choice fits best?',
    replies: [
      'Leading with the chest, upright, steady and grounded steps',
      'Head forward, shoulders rounded, shuffling steps',
      'Quick, light, nervous darting',
      'Hands constantly in pockets, eyes down',
    ],
    right: 0,
    why: 'Leading with the chest and standing tall suggest confidence and pride. The other choices suggest age, nerves or shyness.',
  },
  {
    ask: 'During a quiet scene, an actor keeps touching her hair and shifting her feet without reason. What should she do?',
    replies: [
      'Add more of the same',
      'Make every gesture bigger',
      'Look at the floor',
      'Stay still, and gesture only when it serves what the character wants',
    ],
    right: 3,
    why: 'Fidgeting draws attention away from the story. Stillness lets each chosen gesture mean something.',
  },
  {
    ask: 'In a rehearsed stage fight, who controls the timing of the action?',
    replies: [
      'The attacker, who can change moves freely',
      'The audience',
      'The person receiving the action, within the agreed choreography',
      'No one; it is improvised',
    ],
    right: 2,
    why: 'The partner receiving the blow controls timing and reaction within the choreography. So no real force ever lands on them.',
  },
  {
    ask: 'A partner says "Hold" during a fight rehearsal. What must everyone do?',
    replies: [
      'Finish the move first',
      'Speed up to end it quickly',
      'Freeze right away and check what is wrong',
      'Ignore it unless the director repeats it',
    ],
    right: 2,
    why: 'A stop word must end all action at once. Anyone, at any time, can call it, and no one asks why until everyone is still.',
  },
];
