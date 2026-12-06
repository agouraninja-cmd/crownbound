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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'thea201-5',
    title: 'The breath budget: phrasing a long speech',
    minutes: 13,
    goals: [
      'Mark a speech for where to breathe so no thought is split',
      'Work out how long a speech runs from its words and your pace',
      'Catch the usual breath mistakes in your own recording',
    ],
    steps: [
      {
        say: 'Unit one gave you the instrument. Now we practice until it holds up in real speeches. First skill: spending your breath wisely across a long line.',
        board: {
          title: 'THEA 201 · Lesson 5: The breath budget',
          lines: [
            'Breathe where the meaning pauses, never inside a phrase',
            'Mark your breaths on the page before you rehearse',
            'Small quiet top-ups beat one giant gulp',
            'Check: is the last word as strong as the first?',
          ],
        },
      },
      { say: 'Most speeches are longer than one breath. The skill is choosing where to refill, so the audience hears a thinking person and not a gasping one.' },
      { say: 'A good breath spot is where a thinker would pause anyway: a period, a comma, a change of idea, or just before the word that matters most.' },
      {
        say: 'We mark the page. A single slash means a quick top-up breath. A double slash means a full breath at the end of a thought. Copy this system.',
        board: {
          title: 'Marking a speech for breath',
          lines: [
            '/  a quick, quiet top-up at a comma or small pause',
            '//  a full low breath at a period or a new idea',
            'Underline the one word that matters in each phrase',
            'Never mark a breath in the middle of a phrase',
          ],
        },
      },
      { say: 'Here is a worked case. “We came a long way, / through rain and dark, / and we are still here. //” Three phrases, two quick breaths, one full one.' },
      { say: 'Notice what I did not do. I did not breathe after “through”. That would cut the phrase in half and the listener would lose the picture.' },
      {
        check: {
          ask: 'Which marking puts the breath in the best place? “When the bell rings stand up and walk to the door.”',
          replies: [
            'When the bell rings stand / up and walk to the door',
            'When the bell rings, / stand up and walk to the door',
            'When the bell / rings stand up and walk to the door',
            'When the bell rings stand up and walk to / the door',
          ],
          right: 1,
          why: 'The breath belongs where the thought turns: after the “when” clause. The other marks cut through “stand up”, “the bell rings” or “to the door”, which splits a phrase.',
        },
      },
      { say: 'A trained voice is not one with a bigger chest. It is one that plans its breaths, so the audience never notices them.' },
      { say: 'How long can one breath last? That depends on you, and on your pace. Test your own rather than guessing, and never push until the last drop is gone.' },
      {
        say: 'Pace gives us arithmetic. A clear speaking pace for a room is about 130 to 150 words a minute. Words divided by pace gives minutes.',
        board: {
          title: 'The numbers',
          lines: [
            'Clear pace for a room: about 130–150 words a minute',
            'At 150 words a minute that is 2.5 words a second',
            'Minutes = words ÷ pace',
            'Words = minutes × pace',
          ],
        },
      },
      {
        solve: {
          title: 'How many words fit the slot?',
          prompt: 'You are given a four-minute slot at a team meeting. You speak at 150 words a minute. About how many words should your speech be?',
          answer: 600,
          unit: 'words',
          accept: ['600 words'],
          hints: [
            'Words = minutes × pace.',
            'Multiply 4 minutes by 150 words a minute.',
          ],
          solution: 'Words = minutes × pace = 4 × 150 = 600 words. Aim a little under, so pauses and breaths fit in.',
          after: 'Always leave room for the pauses. A speech that exactly fills the slot has no room to breathe.',
        },
      },
      {
        lab: {
          title: 'Find your one-breath length',
          at: 0,
          intro: 'Come to the table. We will measure your real breath, then spend it on a phrase. Stay easy; never push for the last of the air.',
          steps: [
            {
              do: 'Breathe low, then speak a steady count, “one, two…”',
              see: 'You count smoothly until the air feels about three-quarters used. You stop there, not at empty. That comfortable stopping point is your working breath.',
            },
            {
              do: 'Read a 12-word phrase on one breath',
              see: 'The phrase fits. Your last word is as clear as your first, and your shoulders never moved. That is a phrase length you can trust.',
            },
            {
              do: 'Read a 30-word sentence on one breath',
              see: 'By word twenty your voice thins, the pitch sags and the last words fade to a whisper. You pushed past your working breath.',
            },
            {
              do: 'Choose the fix',
              ask: 'The 30-word sentence faded at the end. What is the best fix?',
              replies: [
                'Take a bigger gulp of air first',
                'Mark a quick top-up breath at a natural pause in the middle',
                'Speak faster to finish before the air runs out',
              ],
              right: 1,
              why: 'A quiet top-up at a natural pause keeps the thought whole. A bigger gulp tightens the chest, and rushing blurs the words.',
            },
          ],
          record: 'In your own words: how many words of a phrase did your breath carry comfortably?',
          after: 'Now you know your own number. Plan every speech around it.',
        },
      },
      { say: 'Here are the mistakes people really make. The gulp: a big noisy breath. The fade: the last words disappear. The rush: no pauses at all.' },
      {
        say: 'One more mistake: the lock. A nervous speaker holds the breath just before the first word. Breathe out a little first, then speak.',
        board: {
          title: 'Common breath mistakes and fixes',
          lines: [
            'Gulp: big, noisy breath. Fix: small quiet top-ups',
            'Fade: last words vanish. Fix: breathe sooner',
            'Rush: no pauses. Fix: breathe at the meaning',
            'Lock: breath held before a line. Fix: let a little out',
          ],
        },
      },
      {
        check: {
          ask: 'Dana’s last words always drop to a whisper. Her phrases are 25 words long. What should she try first?',
          replies: [
            'Speak louder from the start of each phrase',
            'Stand on tiptoe to open the chest',
            'Hold her breath longer before speaking',
            'Shorten the phrases by marking an extra quick breath in the middle',
          ],
          right: 3,
          why: 'Fading means the air ran out. Shorter phrases with a top-up keep the last word strong. Volume, tiptoes and a held breath do not add air.',
        },
      },
      { say: 'How do you check your own work? Record a minute on your phone. Listen once for gasps, once for fades. The last word should match the first.' },
      {
        explain: {
          ask: 'In your own words: where should a speaker breathe in a long speech, and why there?',
          look: ['pause', 'comma', 'period', 'thought', 'phrase', 'top-up'],
          model: 'Breathe where the meaning pauses: at a period for a full breath, at a comma for a quick top-up. Never breathe in the middle of a phrase, because it splits the thought and the listener loses it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Mark a speech for breath',
          kind: 'write',
          prompt: 'Rewrite the passage with a single slash “/” for quick breaths and a double slash “//” at the end. Then add one sentence saying why you placed one breath where you did.',
          starter: 'We have rehearsed for six weeks and tonight the doors open and the audience takes their seats.',
          tests: [
            { name: 'At least three slashes in all', count: '/', min: 3 },
            { name: 'Ends the speech with a double slash', uses: '\\/\\/' },
            { name: 'Gives a reason (because, so, or since)', uses: '\\b(because|so that|since|so)\\b', flags: 'i' },
            { name: 'At least 20 words', words: [20, null] },
          ],
          hints: [
            'Put a slash after “weeks” and after “open”, where the thought turns.',
            'Try: “We have rehearsed for six weeks, / and tonight the doors open, / and the audience takes their seats. // I breathed after weeks because the thought turns there.”',
          ],
          solution: 'We have rehearsed for six weeks, / and tonight the doors open, / and the audience takes their seats. // I placed a breath after “open” because a new idea begins there.',
          review: 'Are the breaths at natural pauses, with none in the middle of a phrase, and is the reason sensible? A good answer explains the choice in one plain sentence.',
          after: 'Read it aloud on your own breath. If a phrase fades, add a slash.',
        },
      },
    ],
    recap: [
      'Breathe at the meaning: a quick top-up at a comma, a full breath at a period, never mid-phrase.',
      'Mark your breaths on the page before you rehearse, and plan around your own working breath.',
      'A clear pace is about 130 to 150 words a minute. Words ÷ pace = minutes.',
      'The usual mistakes are the gulp, the fade, the rush and the lock. Recording yourself shows which one is yours.',
    ],
    words: [
      { term: 'phrasing', means: 'grouping words into thoughts, with breaths and pauses between them' },
      { term: 'top-up breath', means: 'a quick, quiet breath taken at a small pause' },
      { term: 'working breath', means: 'the comfortable length of speech your breath carries without strain' },
      { term: 'pace', means: 'speaking speed, often counted in words a minute' },
      { term: 'breath mark', means: 'a slash on a script showing where to breathe' },
    ],
    homework: {
      deed: 'Mark one page of a speech for breath and record it',
      how: '1. Pick a page of a speech or book, about 150 words. 2. Print it or copy it by hand and mark / and // where you will breathe. 3. Count its words and work out its time at 150 words a minute. 4. Record yourself reading it with a phone voice memo. 5. Listen for gasps and fades, move one mark, and record again. Save both recordings and the marked page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'thea201-6',
    title: 'Clear speech: habits you can hear',
    minutes: 12,
    goals: [
      'Name four common habits that blur speech',
      'Use the record, listen and fix loop on one habit at a time',
      'Give useful feedback on a recording',
    ],
    steps: [
      {
        say: 'You hear everyone’s speech habits but your own. Today we catch yours with a recording, then fix one thing at a time.',
        board: {
          title: 'THEA 201 · Lesson 6: Habits you can hear',
          lines: [
            'Dropped endings: the last t, d, s or ing goes missing',
            'Mumble: the lips and jaw barely move',
            'Upspeak: statements rise like questions',
            'Trailing off: the last words fade away',
          ],
        },
      },
      {
        say: 'Habit one, dropped endings. “Want to” becomes “wanna”. “And” shrinks to a mutter. That is fine in a chat and lost in a big room or on a phone line.',
        board: {
          title: 'Dropped endings',
          lines: [
            'Said: “wanna go” · Clear: “want to go”',
            'Said: “an’ then” · Clear: “and then”',
            'Finish the last sound: t, d, s, k, ing',
            'Hardest when you are rushed or nervous',
          ],
        },
      },
      { say: 'Why do endings matter? The last sound often carries meaning: “walk” or “walked”, “cat” or “cats”. Lose it and you change the sentence.' },
      { say: 'Habit two, the mumble. The jaw hardly opens, so the vowels are muffled. The words are there but the listener has to work to find them.' },
      { say: 'Habit three, upspeak. A statement ends on a rising pitch, so “My name is Jo” sounds like a question. The listener hears doubt.' },
      {
        check: {
          ask: 'Sam says, “The meeting starts at nine,” but his voice climbs at the end, as if he were asking. Which habit is this?',
          replies: [
            'Dropped endings',
            'Upspeak',
            'The mumble',
            'Projection',
          ],
          right: 1,
          why: 'A statement that ends on a rising pitch is upspeak. The fix is to let the pitch settle down on the last word of a statement.',
        },
      },
      { say: 'Habit four, trailing off. The air runs out and the last words, often the important ones, vanish. Lesson five’s breath budget is the cure.' },
      { say: 'One caution. Accents and regional speech are not habits to fix. Clear means the listener understands you, not that you sound like someone else.' },
      {
        say: 'The cure for each habit is the same loop. Record, listen, pick one habit, fix it, record again. One habit at a time, or you will fix none.',
        board: {
          title: 'The record, listen and fix loop',
          lines: [
            '1. Record 30 seconds of normal reading',
            '2. Listen once for words, once for endings',
            '3. Choose the single habit that hurts most',
            '4. Redo it with that one change',
            '5. Compare the two recordings',
          ],
        },
      },
      { say: 'Listen with headphones if you can. Trust the recording, not how it felt. In the moment, nearly everyone thinks they sounded clearer than they did.' },
      {
        lab: {
          title: 'Fix a habit with Bea',
          at: 2,
          intro: 'Come under the lighting gallery. Bea sits in the back row and tells you honestly what reaches her. Read the sentence as you normally would.',
          steps: [
            {
              do: 'Read “We open on Friday and we need you early” as usual',
              see: 'Bea calls down that she heard “open Friday” and “early” but lost “and we need you”. Your jaw barely moved and the small words ran together.',
            },
            {
              do: 'Read it again, jaw open, finishing every ending',
              see: 'Bea nods. Now she hears “and”, “need” and the d on “and” clearly. It feels exaggerated to you, but it sounds natural from the back.',
            },
            {
              do: 'Say “My name is Jo” with the pitch rising at the end',
              see: 'Bea tilts her head and calls up, “Is that a question? Are you not sure of your name?” The rising pitch made a fact sound doubtful.',
            },
            {
              do: 'Choose the fix',
              ask: 'How do you fix the rising ending on a statement?',
              replies: [
                'Speak louder on the last word',
                'Let the pitch settle down on the last word',
                'Add “you know” at the end',
              ],
              right: 1,
              why: 'A settling pitch tells the listener the statement is finished and true. Volume and filler words do not change the shape of the ending.',
            },
          ],
          record: 'In your own words: which habit sounded biggest from the back row, and how did you change it?',
          after: 'That is the loop: hear it, name it, change one thing, hear it again.',
        },
      },
      {
        say: 'A ten-second warm-up helps. Trill your lips, stretch your tongue out and in, then say “red leather, yellow leather” slowly and crisply, twice.',
        board: {
          title: 'A ten-second articulation warm-up',
          lines: [
            'Lip trill: blow air through loose, buzzing lips',
            'Tongue: out, in, side to side, slowly',
            '“Red leather, yellow leather” twice, crisp',
            'Open the jaw a little more than feels natural',
          ],
        },
      },
      { say: 'Do the warm-up right before you speak, in a corridor or the car if you must. Ten seconds of it is worth more than a minute of worry.' },
      {
        check: {
          ask: 'Tomás records himself and hears dropped endings, upspeak and a mumble. What should he do first?',
          replies: [
            'Fix all three in the next take',
            'Talk louder and hope the rest improves',
            'Choose the one that hurts most, fix it, and record again',
            'Stop recording because it feels strange',
          ],
          right: 2,
          why: 'One change at a time works. Three at once is too much to hold in your head, and nothing improves. Feeling odd about the recording is normal, and it is no reason to stop.',
        },
      },
      { say: 'If your voice is often hoarse or hurts, that is not a habit to drill. See a doctor, and ask about a speech-language pathologist.' },
      {
        note: {
          prompt: 'Record 20 seconds of yourself reading aloud, then listen. Which of the four habits do you hear, and in which words?',
          example: 'I drop the ends of words when I rush. “Going to” turned into “gonna” twice, and my last sentence faded.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a useful listening note',
          kind: 'write',
          prompt: 'A friend sends you a recording where the endings drop and the last words fade. In three or four sentences, write feedback that names the habit, quotes some words, and suggests one change.',
          starter: 'It was good.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Names a habit', uses: '\\b(ending|endings|drop|dropped|mumble|upspeak|fade|fades|fading|trail|trailing)\\b', flags: 'i' },
            { name: 'Quotes some of the words', uses: '[“"][^”"]{3,}[”"]' },
            { name: 'Suggests one change', uses: '\\b(try|next time|could|should|open|finish|breathe|slow)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you heard, quote the words, then offer one change.',
            'Try: “I heard the endings drop. In “and we are going to start” the d and t disappeared. Next time, try finishing each word.”',
          ],
          solution: 'I noticed the endings dropped, and your last words faded. In “we will meet at the door” I could not hear “door”. Next time, try breathing sooner and finishing each word.',
          review: 'Does the note name one habit, quote the exact words, and suggest one change, kindly and specifically? Vague praise or a list of five problems is not useful feedback.',
          after: 'Good feedback is specific and kind, and it asks for one change.',
        },
      },
    ],
    recap: [
      'Four habits blur speech: dropped endings, the mumble, upspeak and trailing off.',
      'Record, listen, pick one habit, fix it and record again. One at a time.',
      'Accents are not flaws. Clear means understood.',
      'Good feedback is specific, quotes the words and asks for one change.',
    ],
    words: [
      { term: 'dropped ending', means: 'leaving off the last sound of a word, such as the t in “want to”' },
      { term: 'mumble', means: 'speech with the lips and jaw barely moving, so the vowels blur' },
      { term: 'upspeak', means: 'ending a statement on a rising pitch, so it sounds like a question' },
      { term: 'trailing off', means: 'letting the voice fade at the end of a phrase' },
      { term: 'feedback', means: 'specific notes that help someone improve' },
    ],
    homework: {
      deed: 'Record 30 seconds, find one habit, fix it and record again',
      how: '1. Read a paragraph aloud for 30 seconds and record it on your phone. 2. Listen once for words and once for endings. 3. Write down the one habit that hurts most and two examples. 4. Record the same paragraph again, fixing only that habit. 5. Listen to both and write two sentences on what changed. Keep both recordings and your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'thea201-7',
    title: 'Building a character from a short description',
    minutes: 13,
    goals: [
      'Turn a one-line character description into physical choices',
      'Count a stage crossing in steps and time it',
      'Cut the clichés and tics that weaken a physical character',
    ],
    steps: [
      {
        say: 'In unit one you met the dials: weight, speed, the leading part and gesture. Today you use them on a real brief, the way a working actor does.',
        board: {
          title: 'THEA 201 · Lesson 7: A character from a brief',
          lines: [
            'Read the brief: who, what they want, where they are',
            'Set two or three dials, no more',
            'Test the walk, then the stillness',
            'Cut anything that does not serve the want',
          ],
        },
      },
      { say: 'Real actors do this daily. A role arrives as a page of description, and they have a week to decide how that person stands, walks and waits.' },
      { say: 'A director gives you a line: “Mrs. Okoro, sixty, a retired nurse, hurrying to a hospital bed.” That is a brief. Your body will turn it into a person.' },
      { say: 'Step one is reading the brief for what the body can show. Age, job, and above all what the character wants right now.' },
      { say: 'Ask three questions of any brief. Who is this person? What do they want in this moment? What is in the way? The body answers all three.' },
      {
        say: 'Step two is choosing dials. A nurse who has stood for forty years may be steady and low in the feet. Hurrying adds speed. Worry adds a leaning head.',
        board: {
          title: 'Worked case: Mrs. Okoro',
          lines: [
            'Weight: low, steady, trained feet',
            'Speed: quick, but not running',
            'Leading part: head, a little forward',
            'Gesture: one hand grips her bag strap',
          ],
        },
      },
      {
        check: {
          ask: 'The brief reads “a teenage skateboarder, bored, waiting for a friend.” Which set of choices fits best?',
          replies: [
            'Heavy and slow, chest leading, one big gesture',
            'Loose and light, hips leading, slouching, a lazy kick of the board',
            'Stiff and tense, chin up, hands clasped',
            'Quick and sharp, head darting, hands waving',
          ],
          right: 1,
          why: 'Loose, light, hip-led movement reads as casual and young, and the lazy kick shows boredom. The others suggest a different person or a different mood.',
        },
      },
      { say: 'Now arithmetic. On stage, distance becomes counts. A crossing takes so many steps and so much time, and a director needs both.' },
      {
        solve: {
          title: 'How many steps is the crossing?',
          prompt: 'The stage is 30 feet wide. Mrs. Okoro crosses it with a short, careful step of 1.5 feet. How many steps does she take?',
          answer: 20,
          unit: 'steps',
          accept: ['20 steps'],
          hints: [
            'Steps = distance ÷ length of one step.',
            'Divide 30 feet by 1.5 feet.',
          ],
          solution: 'Steps = 30 ÷ 1.5 = 20 steps. At two steps a second, the crossing takes about 10 seconds.',
          after: 'Now you can tell the stage manager exactly how long you need.',
        },
      },
      {
        lab: {
          title: 'Test a character’s crossing',
          at: 0,
          intro: 'Come to the table, then cross the stage. We will try Mrs. Okoro three ways and see which one the brief really wants.',
          steps: [
            {
              do: 'Cross with all three dials at full strength',
              see: 'You rush, lean far forward and clutch the strap with both hands. It reads as a cartoon of worry. The audience laughs when they should feel for her.',
            },
            {
              do: 'Cross with each dial at about half strength',
              see: 'Now you hurry steadily, your head a little forward, one hand gripping the strap. The worry feels real, and the audience leans in.',
            },
            {
              do: 'Stop at the door and stand still for a breath',
              see: 'Your stillness tells the audience she is gathering herself before she goes in. One quiet moment says more than another ten steps.',
            },
            {
              do: 'Judge the choices',
              ask: 'Which version best serves the scene?',
              replies: [
                'The full-strength version, because it is the most visible',
                'The half-strength version with a still moment at the door',
                'Neither, because movement distracts from the lines',
              ],
              right: 1,
              why: 'Restraint reads as truth. Moderate choices plus a still moment let the audience see the person, not the technique.',
            },
          ],
          record: 'In your own words: what changed when you turned the dials down to half?',
          after: 'Two or three honest choices beat ten loud ones, every time.',
        },
      },
      { say: 'Notice what the half-strength walk gave us: room. Room for the voice, room for the other actor, and room for the audience to imagine the rest.' },
      { say: 'The common mistakes. Cliché: playing the idea of an old woman instead of this woman. Tics: five small gestures that all mean different things.' },
      {
        say: 'Another mistake is carrying the character’s tension into your own neck and jaw. Your body can look tight while your breath stays free. Check both.',
        board: {
          title: 'Check your own work',
          lines: [
            'Cliché? Is it a person or an idea of a person?',
            'Tics? Keep one gesture, cut the rest',
            'Tension? Is your breath still low and free?',
            'Want? Does every move serve what they want?',
          ],
        },
      },
      {
        check: {
          ask: 'An actor playing an old man adds a limp, a cough, a stoop, shaking hands and a squint. What is the best note?',
          replies: [
            'Add a stutter to make it complete',
            'Keep all five and play them faster',
            'Choose the one or two that serve what he wants, and drop the rest',
            'Play the scene seated so the choices disappear',
          ],
          right: 2,
          why: 'Five tics make a cartoon. One or two chosen details, tied to what the man wants, read as a real person.',
        },
      },
      {
        say: 'Film yourself from the front, the way the audience sees you. What feels big from inside often looks small from the seats.',
        board: {
          title: 'From brief to body',
          lines: [
            '1. Read the brief: who, want, obstacle',
            '2. Set two or three dials at half strength',
            '3. Film from the front and watch it back',
            '4. Cut the tics, keep one clear gesture',
          ],
        },
      },
      { say: 'Then repeat. A first idea is a draft. The second walk is usually better, and the third is usually the one the director keeps.' },
      {
        note: {
          prompt: 'Take the brief “a night-shift baker, tired, waiting for a bus”. Which two dials would you set, and why?',
          example: 'Heavy weight and slow speed, because he is tired. Hips and shoulders drooping, because he has been on his feet since midnight.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a physical character score',
          kind: 'write',
          prompt: 'In four or five sentences, write a physical score for this brief: a nervous young waiter, first night on the job, carrying a tray of water glasses. Set two dials, name one gesture, and describe one still moment.',
          starter: 'He is nervous and walks to the table.',
          tests: [
            { name: '4 to 5 sentences', sentences: [4, 5] },
            { name: 'Sets weight or speed', uses: '\\b(heavy|heavily|light|lightly|weight|slow|slowly|quick|quickly|fast)\\b', flags: 'i' },
            { name: 'Names a leading or held body part', uses: '\\b(head|chest|hips?|chin|knees?|shoulders?|hands?|wrists?|eyes)\\b', flags: 'i' },
            { name: 'Describes a still moment', uses: '\\b(still|pause|pauses|freeze|freezes|stops?|holds?)\\b', flags: 'i' },
          ],
          hints: [
            'Pick weight and speed, name the body part that leads, then add one pause.',
            'Try: “He moves light and quick, his shoulders tight. His eyes lead him to each table. He grips the tray with both hands. At the last table he stops for one breath before he sets a glass down.”',
          ],
          solution: 'He moves light and quick, his shoulders tight near his ears. His eyes lead him from table to table, and he grips the tray with both hands. He steps in small, careful steps. At the last table he stops for one breath before he sets a glass down.',
          review: 'Does the score set two dials, name a gesture and use a still moment, in short, concrete sentences? It should be playable by an actor, not a general mood.',
          after: 'That is a score an actor could rehearse tomorrow morning.',
        },
      },
    ],
    recap: [
      'Start from the brief: who the person is and what they want right now.',
      'Set two or three dials at moderate strength. Restraint reads as truth.',
      'Distance becomes counts: steps = distance ÷ step length. Time your crossings.',
      'Cut clichés and extra tics, watch for tension in your own body, and film yourself from the front.',
    ],
    words: [
      { term: 'brief', means: 'a short description of a character or task to build from' },
      { term: 'physical score', means: 'a planned set of body choices for a character, written down' },
      { term: 'cliché', means: 'a stock, overused choice that plays an idea, not a person' },
      { term: 'tic', means: 'a small repeated movement that distracts from the story' },
      { term: 'stillness', means: 'a deliberate pause in movement that gives a moment weight' },
    ],
    homework: {
      deed: 'Film three short walks for one character brief and pick the best',
      how: '1. Choose a brief such as “a tired night nurse arriving for her shift.” 2. In a clear space, film three 15-second walks, changing one dial each time. 3. Watch all three. 4. Write which one served the brief best and why, in three sentences. 5. Count your steps across your room and time the winner. Keep the clips and your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'thea201-8',
    title: 'A full fight sequence, planned and called',
    minutes: 14,
    goals: [
      'Plan a six-move fight sequence on paper with a safe speed ladder',
      'Run a fight call and use the stop word correctly',
      'Know what to do when something goes wrong in rehearsal',
    ],
    steps: [
      {
        say: 'In unit one you learned the rules for a single push. Today you plan a whole sequence the way a fight director does, and run it the way a company does.',
        board: {
          title: 'THEA 201 · Lesson 8: Plan the sequence',
          lines: [
            'Write each move as a numbered beat',
            'Climb a speed ladder, never leap it',
            'Run a fight call before every performance',
            'Know the plan if something goes wrong',
          ],
        },
      },
      { say: 'Fight directors write beat sheets because memory fails under stage lights. The page is what the whole company, and the stage manager, can check.' },
      { say: 'A fight is written down like a recipe. Each move is one beat, in order, with who does what. If it is not on paper, it is not rehearsed, and not safe.' },
      {
        say: 'Here is a short sequence in six beats: a grab, a pull free, a shove, a stumble, a duck and a freeze. Read it on the board.',
        board: {
          title: 'A six-beat sequence',
          lines: [
            '1. A grabs B’s sleeve',
            '2. B pulls free',
            '3. A shoves (hands on shoulders, no force)',
            '4. B stumbles back, on B’s own timing',
            '5. B ducks, 6. A freezes, the fight ends',
          ],
        },
      },
      { say: 'Look at beat four. B moves B’s own body. The attacker never supplies the force. That is the rule you learned: the receiver controls the action.' },
      {
        check: {
          ask: 'A writes beat three as “A shoves B hard enough that B falls.” What is wrong with it?',
          replies: [
            'It is not a numbered beat',
            'Real force is written in, so B’s fall depends on A’s push instead of B’s own timing',
            'It is too short',
            'It does not name the attacker',
          ],
          right: 1,
          why: 'In safe stage combat no blow carries real force. B falls on B’s own timing, because B decides how and when to move.',
        },
      },
      { say: 'Next, the speed ladder. You never go from slow to full speed in one step. You climb: quarter speed, half, three-quarter, and only then full.' },
      {
        say: 'Each rung is run several times. If anyone feels unsure, you stay on that rung. Speed is earned by both partners, not demanded by the schedule.',
        board: {
          title: 'The speed ladder',
          lines: [
            'Quarter speed: learn the order and the distance',
            'Half speed: add timing and eye contact',
            'Three-quarter: add the reaction and the sound',
            'Full speed: only after every rung is clean',
          ],
        },
      },
      {
        solve: {
          title: 'Count the run-throughs',
          prompt: 'Your six-beat fight is run at four speeds: quarter, half, three-quarter and full. Each speed is run three times. How many run-throughs is that?',
          answer: 12,
          unit: 'run-throughs',
          accept: ['12 run-throughs'],
          hints: [
            'Run-throughs = number of speeds × runs at each speed.',
            'Multiply 4 by 3.',
          ],
          solution: 'Run-throughs = 4 speeds × 3 runs = 12. At about 30 seconds each, that is roughly six minutes of the rehearsal, a small price for safety.',
          after: 'Twelve slow, careful runs are what make eight shows a week safe.',
        },
      },
      { say: 'Before every performance the company runs a fight call: a slow walk-through of every fight, on the real stage, with real props and shoes.' },
      {
        lab: {
          title: 'Run a fight call with Marcus',
          at: 1,
          intro: 'Come to the wings. Marcus will run the fight call, as stage managers do every night. You and I will walk the sequence together.',
          steps: [
            {
              do: 'Check the floor and your shoes before you start',
              see: 'Marcus points to a bright patch of spilled water near the downstage edge. You wipe it dry before anyone steps there. Marcus nods and marks it in his book.',
            },
            {
              do: 'Walk the six beats at half speed',
              see: 'Each beat lands on the count, with eye contact, no force and clear space between you. Marcus watches from the wings and says nothing, which means it is clean.',
            },
            {
              do: 'Marcus calls “Hold” in the middle of beat four',
              see: 'You freeze at once, hands still, breath steady. Marcus walks over, checks your footing and asks, “All right to go again?” You answer, and you restart that beat.',
            },
            {
              do: 'Choose the response',
              ask: 'Your partner’s ankle twists during beat four, and they say “Hold”. What do you do?',
              replies: [
                'Finish the beat so the rehearsal is not wasted',
                'Freeze, step back, and tell the stage manager so they can check on your partner',
                'Walk away without a word',
              ],
              right: 1,
              why: 'The stop word always means everyone stops. Then the stage manager takes charge. Finishing the beat or leaving silently puts your partner at risk.',
            },
          ],
          record: 'In your own words: what did the fight call check that rehearsal alone might miss?',
          after: 'A fight call catches the wet spot, the loose shoe and the forgotten beat before the audience arrives.',
        },
      },
      {
        say: 'Here is the response plan for any injury, the same in every theater. Copy it down and keep it with your rehearsal notes.',
        board: {
          title: 'If someone is hurt',
          lines: [
            '1. Say “Hold”. Everyone freezes',
            '2. Keep the person still, never move them',
            '3. Call the stage manager at once',
            '4. Get trained help; call emergency services if serious',
            '5. Write an incident report afterward',
          ],
        },
      },
      { say: 'If someone is hurt, the first step is always the same: stop, keep everyone still, and call the stage manager. Never move an injured person yourself.' },
      { say: 'After any injury, however small, the company writes an incident report: the date, who was hurt, what happened and what was done.' },
      { say: 'Physical storytelling uses the same planning. Write your silent story as beats too: find it, read it, react, change. Then rehearse it in slow steps.' },
      {
        check: {
          ask: 'Your silent story has four beats on paper, but in the room you add a new fall you never planned. What is the right call?',
          replies: [
            'Keep it, since it felt great',
            'Add it only if the audience laughs',
            'Do it faster the next time',
            'Cut it, or write it down, plan it and climb the ladder with it before using it',
          ],
          right: 3,
          why: 'Anything physical goes on paper and up the speed ladder first. A new move invented in the moment is how people get hurt.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we write a fight as numbered beats and climb a speed ladder?',
          look: ['beats', 'paper', 'slow', 'speed', 'safe', 'partner'],
          model: 'Writing the fight as numbered beats means both partners know every move in order, so nothing is improvised. The speed ladder lets us find mistakes at slow speeds, where nobody gets hurt, before we add pace.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a fight beat sheet',
          kind: 'write',
          prompt: 'Write a four-beat fight or silent story as numbered beats (1., 2., 3., 4.). Then add one sentence naming the stop word and who controls the timing of the hit.',
          starter: 'They fight and one person falls.',
          tests: [
            { name: 'Numbered beats 1 to 4', uses: '1\\.[\\s\\S]*2\\.[\\s\\S]*3\\.[\\s\\S]*4\\.' },
            { name: 'Names a stop word or signal', uses: '\\b(hold|stop word|signal|freeze)\\b', flags: 'i' },
            { name: 'Says who controls the timing', uses: '\\b(receiver|partner|person being|controls|own timing)\\b', flags: 'i' },
            { name: 'At least 25 words', words: [25, null] },
          ],
          hints: [
            'Number four beats, each one a single clear move.',
            'Try: “1. A grabs B’s sleeve. 2. B pulls free. 3. A shoves with no force. 4. B stumbles back. The stop word is Hold, and B controls the timing.”',
          ],
          solution: '1. A grabs B’s sleeve. 2. B pulls free. 3. A raises both hands to B’s shoulders with no force. 4. B stumbles back on B’s own timing. The stop word is Hold, and B, the partner receiving the action, controls the timing.',
          review: 'Are the beats numbered, clear and free of real force, with a stop word named and the receiver in control? It should be safe for a fight director to approve.',
          after: 'Any real fight director would sign off on a beat sheet like that.',
        },
      },
    ],
    recap: [
      'Write every fight as numbered beats. If it is not on paper, it is not rehearsed.',
      'Climb the speed ladder: quarter, half, three-quarter, full. Never skip a rung.',
      'A fight call before every show checks the floor, the shoes, the props and the order.',
      'On “Hold” everyone stops. After an injury, stop, call the stage manager and file a report.',
    ],
    words: [
      { term: 'beat', means: 'one planned move in a fight or one step of a silent story' },
      { term: 'beat sheet', means: 'the written, numbered list of every move in a sequence' },
      { term: 'speed ladder', means: 'rehearsing at quarter, half, three-quarter and full speed in turn' },
      { term: 'fight call', means: 'a slow walk-through of every fight before each performance' },
      { term: 'incident report', means: 'a written record of an injury or accident and what was done' },
    ],
    homework: {
      deed: 'Write a four-beat silent story and rehearse it on the speed ladder',
      how: '1. Pick a simple silent story with no fighting, such as finding a lost key. 2. Write it as four numbered beats. 3. Rehearse it at quarter, half and full speed in a clear space, three times each. 4. Film the full-speed run. 5. Show it to a friend and ask what happened. Keep the beat sheet and the clip. Do not rehearse any real fight moves.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'thea201-9',
    title: 'Speaking at work: the team meeting and the microphone',
    minutes: 13,
    goals: [
      'Prepare your voice and body for a talk to a room of forty',
      'Use a microphone and a sound check the way a working speaker does',
      'Reply to the organizer with the details they need',
    ],
    steps: [
      {
        say: 'Now we take the instrument to work. Your manager says, “Can you give a four-minute update to the whole department on Thursday? About forty people.”',
        board: {
          title: 'THEA 201 · Lesson 9: Speaking at work',
          lines: [
            'The request: four minutes, forty people, a room',
            'Ask: microphone? slides? questions? how long?',
            'Arrive early for a sound check',
            'Reply to the organizer in writing',
          ],
        },
      },
      { say: 'A talk at work is a performance with a small stage. People will judge your whole message by how clear and calm you sound in the first thirty seconds.' },
      { say: 'Most people who speak for a living are not actors. They are teachers, managers, nurses, salespeople. They all use what you learned in unit one.' },
      { say: 'First, ask questions before you say yes. Is there a microphone? Slides? A podium or open floor? Will questions come during or after?' },
      {
        say: 'Then do the arithmetic from lesson five. Four minutes at 140 words a minute is 560 words. Leave room for a pause, a slide change and a breath.',
        board: {
          title: 'Plan the talk',
          lines: [
            'Slot minus question time = speaking time',
            'Speaking time × 140 words = your word limit',
            'Aim for ten percent under, for pauses',
            'Mark the breaths and the one key word per phrase',
          ],
        },
      },
      {
        solve: {
          title: 'How long can the speech be?',
          prompt: 'The organizer gives you a five-minute slot and wants one minute for questions. You speak at 140 words a minute. What is your word limit?',
          answer: 560,
          unit: 'words',
          accept: ['560 words'],
          hints: [
            'First find your speaking time: slot minus question time.',
            'Four minutes of speaking at 140 words a minute is 4 × 140.',
          ],
          solution: 'Speaking time = 5 − 1 = 4 minutes. Words = 4 × 140 = 560. Aim for about 500 so pauses fit.',
          after: 'Organizers love a speaker who ends on time. It is the first thing they remember.',
        },
      },
      { say: 'Now the room. A room of forty has a back row, just like the Great Theater. Pick a listener at the back and speak to them, as you did with Bea.' },
      {
        say: 'If there is a microphone, learn three habits. Hold a handheld mic a few inches away and keep that distance as you turn. Never tap it.',
        board: {
          title: 'Microphone habits',
          lines: [
            'Handheld: a few inches from the mouth, pointed at it',
            'Keep the distance steady when you turn your head',
            'Do not tap or blow into it; speak a test line',
            'A mic means you can speak naturally, not louder',
          ],
        },
      },
      {
        check: {
          ask: 'You are handed a handheld microphone. You test it by tapping the top and saying “Check, check.” What is the problem?',
          replies: [
            'Nothing; tapping is standard',
            'You did not say “check” loudly enough',
            'Tapping can hurt the equipment and the audience’s ears; speak a real line instead',
            'You held it too close to the speakers',
          ],
          right: 2,
          why: 'Tapping makes a loud thump through the speakers and can damage the mic. Speak a few real words at your talking volume, which also tests the sound you will actually make.',
        },
      },
      {
        lab: {
          title: 'The sound check',
          at: 2,
          intro: 'Come under the lighting gallery. Bea will be your sound listener in the back row. Real speakers do this every time, before the audience comes.',
          steps: [
            {
              do: 'Arrive fifteen minutes early and find the microphone',
              see: 'Bea shows you the mic and the volume. Nobody else is in the room yet, so you can try everything calmly. This is what arriving early buys you.',
            },
            {
              do: 'Speak the first sentence of your talk at normal volume',
              see: 'Bea, from the back row, gives a thumbs-up. Your normal speaking voice is enough with the mic. You feel your shoulders drop.',
            },
            {
              do: 'Walk to where you will stand and speak again',
              see: 'Near the speaker the sound squeals for a moment. Bea calls for a quick fix, and you agree to stand a little farther from it. A problem found now never reaches the audience.',
            },
            {
              do: 'Choose your plan',
              ask: 'During the check Bea says she cannot hear your last words. What do you do?',
              replies: [
                'Shout the next sentence',
                'Move the mic a little closer and breathe sooner, keeping the voice relaxed',
                'Skip the mic and hope the room is quiet',
              ],
              right: 1,
              why: 'A few inches closer and a sooner breath fix the fade without strain. Shouting tires the voice, and skipping the mic lets the back row down.',
            },
          ],
          record: 'In your own words: what did the sound check find that you could not have known alone?',
          after: 'That fifteen minutes is the cheapest insurance in public speaking.',
        },
      },
      { say: 'Nerves are normal, and they are only energy, as Professor Ibarguen says. Breathe low for four counts before you stand, and let it out slowly.' },
      { say: 'Think about access. Face the audience when you speak, because many people read lips. Repeat any question you are asked before you answer it.' },
      { say: 'Offer your slides ahead of time if the organizer wants captions or a handout. Describe any image that matters. It helps everyone, not just a few.' },
      { say: 'Do not read the slides aloud. The audience reads faster than you speak. Say what the slide does not, and let the slide carry the rest.' },
      {
        say: 'The result goes in writing. After you agree, reply with what you need. Short, specific, polite. The organizer has twenty speakers to manage.',
        board: {
          title: 'The reply to the organizer',
          lines: [
            'Confirm the date, time and your slot length',
            'Ask for a microphone and a sound check time',
            'Say what you will send, and when',
            'Thank them in one line',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening of a reply email is best?',
          replies: [
            'Hi! Sure, whatever works. I will figure it out.',
            'Hi Priya, I can speak Thursday for four minutes. May I have a mic and a 1:45 sound check?',
            'I might be able to do it. I will get back to you.',
            'Sorry for the trouble. I will try to be loud.',
          ],
          right: 1,
          why: 'It confirms the day, time and length, and asks for the mic and check by name. The others leave the organizer guessing or sound unprepared.',
        },
      },
      {
        note: {
          prompt: 'Think of the next time you must speak to a group. Write the first three things you will ask the organizer before you say yes.',
          example: 'Is there a microphone? How long is my slot? Will people ask questions during or after?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the reply to the organizer',
          kind: 'write',
          prompt: 'In four or five sentences, write the reply to the organizer: confirm the day and the four-minute slot, ask for a microphone, ask for a sound check fifteen minutes early, and say you will send your slides by Wednesday.',
          starter: 'Okay, I will do it.',
          tests: [
            { name: '4 to 5 sentences', sentences: [4, 5] },
            { name: 'Mentions the microphone', uses: '\\b(microphone|mic)\\b', flags: 'i' },
            { name: 'Asks for a sound check', uses: '\\b(sound check|check)\\b', flags: 'i' },
            { name: 'Mentions the slides and Wednesday', uses: 'slides[\\s\\S]*wednesday|wednesday[\\s\\S]*slides', flags: 'i' },
            { name: 'Mentions four minutes', uses: '\\b(four|4)[- ]?minutes?\\b', flags: 'i' },
          ],
          hints: [
            'Confirm, ask for the mic, ask for the check, then promise the slides.',
            'Try: “Hi Priya, I can speak on Thursday for four minutes. Could I have a microphone, and a sound check fifteen minutes early? I will send my slides by Wednesday. Thank you!”',
          ],
          solution: 'Hi Priya, I can speak on Thursday for my four-minute slot. Could I have a handheld microphone? I would also like a sound check fifteen minutes early. I will send my slides by Wednesday. Thank you for organizing this.',
          review: 'Does the reply confirm the slot, ask for a mic and a sound check, and promise the slides by Wednesday, briefly and politely? An organizer should have to ask nothing more.',
          after: 'An email like that tells the organizer you are a professional.',
        },
      },
    ],
    recap: [
      'Ask before you say yes: microphone, slides, slot length and questions.',
      'Speaking time × your pace gives your word limit. Aim ten percent under.',
      'Arrive early for a sound check. Hold the mic a few inches away, never tap it, and speak a real line.',
      'Face the audience, repeat questions, and reply to the organizer in writing with exactly what you need.',
    ],
    words: [
      { term: 'sound check', means: 'a test of the microphone and speakers before the audience arrives' },
      { term: 'slot', means: 'the time you have been given to speak' },
      { term: 'organizer', means: 'the person running the event who plans who speaks and when' },
      { term: 'lavalier', means: 'a tiny clip-on microphone worn on a collar or lapel' },
      { term: 'handout', means: 'a printed summary given to the audience' },
    ],
    homework: {
      deed: 'Plan a four-minute talk and write the organizer email for it',
      how: '1. Pick a real topic you could speak on for four minutes, such as how to do something you know well. 2. Work out your word limit at 140 words a minute. 3. Write the outline and mark three breaths. 4. Write the email a speaker would send the organizer, asking for a mic and a sound check. 5. Say the first minute aloud and time it. Keep the outline and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'thea201-10',
    title: 'Voice-over: recording a script for a client',
    minutes: 13,
    goals: [
      'Set up a quiet place and a free recording tool',
      'Fit a script to a time limit and record it cleanly',
      'Deliver a file with a clear note to the client',
    ],
    steps: [
      {
        say: 'A small business asks you to record a sixty-second voice-over for a video about their shop. Many people do this real work from a spare room.',
        board: {
          title: 'THEA 201 · Lesson 10: Voice-over',
          lines: [
            'The job: a 60-second read of a client’s script',
            'Setup: a quiet room and a free recorder',
            'Fit: words ÷ pace = seconds',
            'Delivery: a clean file and a short note',
          ],
        },
      },
      { say: 'Voice-over is a trade with real clients: shop videos, training courses, audiobooks, phone menus. Most of it is small jobs, done well and on time.' },
      { say: 'Voice-over means your voice is heard while something else is seen: a video, a slideshow, an online lesson. The listener cannot see your face or hands.' },
      { say: 'That changes the craft. Your voice carries the warmth, the energy and the meaning. It is the same low breath and clear speech you already know.' },
      {
        say: 'Setup first. You need a quiet room with soft things in it: a closet of clothes, a bed, a sofa. Hard walls make a hollow, echoing sound.',
        board: {
          title: 'A home recording setup',
          lines: [
            'Quiet room: turn off fans, fridge noise, notifications',
            'Soft surfaces: clothes, blankets, curtains',
            'Phone voice memo or the free Audacity program',
            'A few inches from the mic, a little off to the side',
          ],
        },
      },
      { say: 'Why a little off to the side? Sounds like p and b push a puff of air that thumps on the mic. Speaking past it, not into it, softens that.' },
      {
        check: {
          ask: 'Your recording sounds hollow, like you are in a bathroom. What is the best fix?',
          replies: [
            'Speak louder',
            'Record in a room with soft things, such as in front of a closet of clothes',
            'Record in the kitchen where it is brighter',
            'Speak faster so there is less echo',
          ],
          right: 1,
          why: 'Echo comes from hard, bare surfaces. Soft things absorb the sound. A kitchen is one of the hardest rooms, and louder or faster speech does not remove an echo.',
        },
      },
      { say: 'Now the fit. A script is a number of words and a video is a number of seconds. A clear, friendly read runs about 150 words a minute.' },
      {
        solve: {
          title: 'How much must be cut?',
          prompt: 'The client’s script is 180 words. The video is exactly 60 seconds, and you read at 150 words a minute. How many words must be cut so it fits?',
          answer: 30,
          unit: 'words',
          accept: ['30 words'],
          hints: [
            'First find how many words fit in 60 seconds at 150 words a minute.',
            'Words that fit = 150. Then subtract that from 180.',
          ],
          solution: 'At 150 words a minute, 60 seconds holds 150 words. The script has 180, so cut 180 − 150 = 30 words, or ask the client which lines to trim.',
          after: 'Always tell the client what you cut, or ask them to cut it. It is their script.',
        },
      },
      {
        lab: {
          title: 'Record, listen, deliver',
          at: 0,
          intro: 'Come to the table. We will run a voice-over the way a small studio would, from one clean take to the file you send.',
          steps: [
            {
              do: 'Warm up, then slate: say your name and “take one”',
              see: 'Your breath is low and your jaw loose. The slate at the start of the file tells the editor which take it is. It takes three seconds and saves an hour.',
            },
            {
              do: 'Read the script once, marked for breath and key words',
              see: 'You hit most breaths. One sentence runs long and your last words fade, and a puff of air thumps on “p” in “perfect”.',
            },
            {
              do: 'Listen back with headphones before you record again',
              see: 'You hear the fade and the thump clearly, though you did not feel them. You move the mic slightly off to the side and plan a quick top-up.',
            },
            {
              do: 'Choose what to send',
              ask: 'You made four takes. The third is best but has a cough at the end. What do you deliver?',
              replies: [
                'Only take three, with the cough, and say nothing',
                'Take three, a clean second read of the last line, and a note saying what you did',
                'All four takes with no note',
              ],
              right: 1,
              why: 'Give the client the best take, fix the flaw with a clean pickup of the last line, and say what you did. A pile of unlabeled takes makes extra work for them.',
            },
          ],
          record: 'In your own words: what could you hear on playback that you could not feel while recording?',
          after: 'Headphones on playback are how every professional catches the flaws.',
        },
      },
      {
        say: 'Before you record, read the whole script aloud once, marking breaths and key words. Never record a script you have only read silently.',
        board: {
          title: 'Before you press record',
          lines: [
            'Read it aloud once; mark breaths with / and //',
            'Underline one key word a phrase',
            'Check hard names and numbers with the client',
            'Warm up: breath, jaw, lips',
          ],
        },
      },
      { say: 'Read the script like a person talking to one friend, not like an announcer addressing a stadium. The microphone is close, so quiet and warm works.' },
      { say: 'Leave small pauses where the video changes scenes. The editor will thank you. If you rush, the picture and the words fight each other.' },
      { say: 'Ethics matter too. Record only scripts you have permission to record, and agree in writing what the client may do with it and what they will pay.' },
      {
        say: 'Last, delivery. Use a clear file name, send the format the client asked for, and attach a short note listing what is in it and what you changed.',
        board: {
          title: 'The delivery',
          lines: [
            'File name: Client_Project_YourName_take3',
            'Format: whatever the client asked for, such as WAV or MP3',
            'Note: what is in the file, and what you changed',
            'Offer one round of small fixes',
          ],
        },
      },
      {
        check: {
          ask: 'Which delivery note is best?',
          replies: [
            'Here you go!',
            'Attached: Promo_take3.mp3, 58 seconds. I trimmed two lines to fit; tell me if you object.',
            'I did my best and recorded it four times.',
            'File is attached. Please pay me.',
          ],
          right: 1,
          why: 'It names the file, the length and the change, and invites a reply. The client knows what they have and what to do next.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you set up and check a home voice-over so it sounds professional?',
          look: ['quiet', 'soft', 'headphones', 'mic', 'listen', 'take'],
          model: 'Record in a quiet room with soft surfaces, speak a few inches from the mic and slightly off to the side, and listen back with headphones. Fix the breath, the fade or the thumps, then deliver the best take with a clear note.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the delivery note',
          kind: 'write',
          prompt: 'In three or four sentences, write the note you send the client with your voice-over. Name the file, its length, one change you made, and offer to fix anything small.',
          starter: 'Here is the recording.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Names a file (mp3, wav or attached)', uses: '\\b(mp3|wav|attached|file)\\b', flags: 'i' },
            { name: 'Gives a length in seconds', uses: '\\b\\d{2}\\s*seconds?\\b', flags: 'i' },
            { name: 'Says one change', uses: '\\b(trimmed|cut|changed|fixed|re-?recorded|removed|shortened)\\b', flags: 'i' },
            { name: 'Offers a fix', uses: '\\b(fix|adjust|redo|re-?record|change|let me know|tell me)\\b', flags: 'i' },
          ],
          hints: [
            'Name the file, give the length, say what you changed, then offer help.',
            'Try: “Attached is the MP3, 58 seconds. I trimmed two lines to fit. Let me know if you want any small fixes.”',
          ],
          solution: 'Attached is the file, Shop_Promo_Rivera_take3.mp3, at 58 seconds. I trimmed two lines to fit your 60-second video. If anything sounds off, tell me and I will gladly re-record it.',
          review: 'Does the note name the file and length, say what changed and offer a small fix, in plain, warm sentences? A client should know exactly what they are getting.',
          after: 'Clear notes bring clients back.',
        },
      },
    ],
    recap: [
      'Record in a quiet, soft room, a few inches from the mic and slightly off to the side.',
      'Words ÷ pace = seconds. At about 150 words a minute, 60 seconds holds about 150 words.',
      'Slate every take, listen back with headphones, and send the best take with a pickup if needed.',
      'Get permission, agree on use and payment, and deliver a clearly named file with a short note.',
    ],
    words: [
      { term: 'voice-over', means: 'a voice heard over a video, slideshow or lesson, without the speaker on screen' },
      { term: 'slate', means: 'a short spoken label at the start of a take, such as your name and the take number' },
      { term: 'take', means: 'one recorded attempt at a read' },
      { term: 'pickup', means: 'a re-recorded line or phrase spliced in to fix a flaw' },
      { term: 'plosive', means: 'a burst of air on sounds like p and b that can thump on a microphone' },
      { term: 'Audacity', means: 'a free program for recording and editing audio' },
    ],
    homework: {
      deed: 'Record a 60-second voice-over for a script and write the delivery note',
      how: '1. Write or choose a 150-word script, such as a description of your favorite local place. 2. Set up in a quiet, soft room with your phone or Audacity. 3. Slate and record two takes. 4. Listen back with headphones and pick the better one. 5. Write the delivery note with file name, length and one change. Keep the recording and the note.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'thea201-11',
    title: 'In the rehearsal room: calls, notes and reports',
    minutes: 14,
    goals: [
      'Read a call sheet and plan your arrival and warm-up time',
      'Take a director’s note and act on it',
      'Write a short, factual report of a problem to the stage manager',
    ],
    steps: [
      {
        say: 'You have been cast in a community theater show with one fight. A stage manager emails you the call sheet. This is the paperwork of a working theater.',
        board: {
          title: 'THEA 201 · Lesson 11: The rehearsal room',
          lines: [
            'Call sheet: who comes, when, where, what for',
            'Early is on time; on time is late',
            'Notes: take them, write them, apply them',
            'Reports: short, factual, to the stage manager',
          ],
        },
      },
      { say: 'The stage manager runs the rehearsal room, as Marcus does here. He keeps the schedule, the safety and the prompt book. His word is the room’s rule.' },
      { say: 'Community theaters and school shows run on volunteers and borrowed rooms. Reliability is the most valued skill, more than talent.' },
      { say: 'A call sheet lists each person’s call time. That is when you must be ready to work, not when you start getting ready.' },
      {
        say: 'Marcus’s golden rule is “Be early.” Fifteen minutes early is on time. Add your own warm-up before that and you walk in ready, not rushed.',
        board: {
          title: 'Your arrival plan',
          lines: [
            'Find your call time on the call sheet',
            'Subtract your warm-up (voice and body)',
            'Subtract a buffer of fifteen minutes',
            'That is when you must arrive',
          ],
        },
      },
      {
        solve: {
          title: 'When do you arrive?',
          prompt: 'The curtain is at 8:00 PM. Your fight call is 90 minutes before curtain. Your vocal and body warm-up takes 20 minutes before that, and you arrive 15 minutes before the warm-up. How many minutes before curtain do you arrive?',
          answer: 125,
          unit: 'minutes',
          accept: ['125 minutes'],
          hints: [
            'Add the three stages backward from the curtain.',
            '90 + 20 + 15 minutes.',
          ],
          solution: 'Arrival = 90 + 20 + 15 = 125 minutes before curtain, which is 5:55 PM. A fight call is never rushed, so the warm-up never is either.',
          after: 'Two hours and five minutes early. That is a professional’s evening.',
        },
      },
      {
        say: 'Rehearsals have a rhythm: warm-up, work on scenes, notes at the end. Your job in each part is different, and it helps to know which part you are in.',
        board: {
          title: 'The shape of a rehearsal',
          lines: [
            'Warm-up: body, voice, a fight call if there is one',
            'Work: scenes, run and stopped, with the director',
            'Notes: written down, never argued',
            'Close: check the call sheet for tomorrow',
          ],
        },
      },
      { say: 'In rehearsal you get notes. A note is a director’s instruction: “Stronger on that word.” “Wait before you stand.” Write each one down at once.' },
      { say: 'The right answer to a note is “Thank you,” then try it. Do not defend or argue in front of the cast. Talk privately later if you must.' },
      {
        check: {
          ask: 'The director says, “On the second line, don’t rush the word ‘never’.” What is the best response?',
          replies: [
            'Explain that you rushed it because you were nervous',
            'Write it down, say “Thank you,” and try it slower on the next run',
            'Say you think rushing was the better choice',
            'Nod and do nothing different',
          ],
          right: 1,
          why: 'A note is a request to try something. Writing it down and trying it shows you are easy to direct. Explaining or arguing wastes the room’s time.',
        },
      },
      {
        lab: {
          title: 'A fight call and a report',
          at: 1,
          intro: 'Come to the wings. Marcus is running the fight call. Notice what he checks, and what he asks of you if something is wrong.',
          steps: [
            {
              do: 'Check in with Marcus on arrival and sign the sheet',
              see: 'Marcus ticks your name off the call sheet and says, “Fight call at six-thirty.” He wants to know who is here before anything begins.',
            },
            {
              do: 'Walk the fight slowly with your partner at half speed',
              see: 'You notice a loose floor board near the downstage edge, where your partner steps back. Nothing has gone wrong yet, but your foot caught it for a moment.',
            },
            {
              do: 'Say “Hold” and tell Marcus what you noticed',
              see: 'Marcus nods, thanks you, and kneels to check the board. He marks it in his book, and the crew carpenter is sent for. The fight does not resume until it is fixed.',
            },
            {
              do: 'Choose the report',
              ask: 'Which sentence is the best way to report it to Marcus?',
              replies: [
                'The stage floor is terrible and dangerous.',
                'The board downstage left lifts under my right foot when I step back in beat four.',
                'Someone should fix the floor eventually.',
              ],
              right: 1,
              why: 'A good report says where, what and when, in plain facts. Vague or dramatic complaints cannot be acted on, and an exact one can be fixed in minutes.',
            },
          ],
          record: 'In your own words: why do the where, what and when matter in a report?',
          after: 'Facts first, feelings second. That is how a stage manager can keep a cast safe.',
        },
      },
      { say: 'Reports go to the stage manager in writing when they are not urgent: an email or the rehearsal report form. Urgent problems get “Hold”, aloud.' },
      {
        say: 'A short report has four parts: what you saw, where, when, and what you suggest. Add nothing else. Do not guess who is to blame.',
        board: {
          title: 'A short factual report',
          lines: [
            'What: the plain fact, no opinion',
            'Where: the exact spot',
            'When: date, time and what you were doing',
            'Suggest: one fix, or ask what to do',
          ],
        },
      },
      {
        check: {
          ask: 'During a run you feel pain in your wrist after a prop sword hit it. What is the right order?',
          replies: [
            'Finish the scene, then say nothing',
            'Say “Hold,” tell the stage manager, get it checked, and write it in the incident report',
            'Keep going and ice it at home later',
            'Tell the cast on social media',
          ],
          right: 1,
          why: 'Any pain gets a “Hold”, the stage manager’s attention and a report. Playing on risks a worse injury, and the record protects you and the company.',
        },
      },
      { say: 'Notice the pattern: nothing here is dramatic. The best safety culture sounds calm, plain and a little boring. That is what keeps people unhurt.' },
      { say: 'Your standards at work: be early, write down notes, keep the room safe, and report facts. Directors cast people they want to work with again.' },
      {
        note: {
          prompt: 'Think of a note you were given at school or work. How did you react, and how could you have used “Thank you, I will try it” instead?',
          example: 'A teacher told me to slow down my presentation. I argued that I had little time. Next time I will just try it slower.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a short report to the stage manager',
          kind: 'write',
          prompt: 'In four or five sentences, write an email to the stage manager reporting that a floor board near downstage left lifted under your foot during the fight at tonight’s rehearsal. Give what, where, when, and one suggestion.',
          starter: 'The floor is bad and someone could get hurt.',
          tests: [
            { name: '4 to 5 sentences', sentences: [4, 5] },
            { name: 'Says what (board lifted)', uses: '\\b(board|boards|floor)\\b[\\s\\S]*\\b(lift|lifts|lifted|loose|raised)\\b|\\b(lift|lifts|lifted|loose|raised)\\b[\\s\\S]*\\b(board|boards|floor)\\b', flags: 'i' },
            { name: 'Says where (downstage left)', uses: 'downstage', flags: 'i' },
            { name: 'Says when (tonight, rehearsal)', uses: '\\b(tonight|rehearsal|today|this evening)\\b', flags: 'i' },
            { name: 'Suggests a fix', uses: '\\b(suggest|please|could|check|fix|repair|tape)\\b', flags: 'i' },
          ],
          hints: [
            'Give what, where, when, then one suggestion. No blame.',
            'Try: “Hi Marcus, during tonight’s fight rehearsal a floor board near downstage left lifted under my foot. It happens when I step back in beat four. Could someone check it before the next run?”',
          ],
          solution: 'Hi Marcus, during tonight’s fight rehearsal a floor board near downstage left lifted under my right foot. It happened in beat four when I stepped back. Nobody was hurt. Could the crew check and fix it before tomorrow’s run? Thank you.',
          review: 'Does the email say what, where and when in plain facts, add no blame and suggest one fix? A stage manager should be able to act on it without asking questions.',
          after: 'That email could save someone a broken ankle.',
        },
      },
    ],
    recap: [
      'Read the call sheet. Arrive early, and plan backward from the call: arrival, warm-up, fight call.',
      'Take a note by writing it down, saying “Thank you” and trying it. Do not argue in the room.',
      'Say “Hold” for any urgent safety issue and tell the stage manager at once.',
      'A report states what, where and when in plain facts and suggests one fix.',
    ],
    words: [
      { term: 'call sheet', means: 'the schedule listing who must be where, and when' },
      { term: 'call time', means: 'the time you must be ready to work' },
      { term: 'note', means: 'a director’s instruction or correction after a run' },
      { term: 'rehearsal report', means: 'a written summary of a rehearsal with problems and decisions' },
      { term: 'prompt book', means: 'the stage manager’s copy of the script marked with every cue' },
    ],
    homework: {
      deed: 'Write a call-time plan and a mock report for a pretend show',
      how: '1. Invent a show with curtain at 7:30 PM and a fight call 75 minutes earlier. 2. Add your own 20-minute warm-up and a 15-minute buffer. 3. Work out your arrival time and write it as a one-line call sheet. 4. Write a four-sentence report about a pretend problem (a loose shoe lace, a dim light). 5. Read it aloud to check it states what, where and when. Keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'thea201-12',
    title: 'Auditions: the movement call and the self-tape',
    minutes: 14,
    goals: [
      'Read a casting notice and follow it exactly',
      'Film a clean self-tape with a phone',
      'Send a submission that is honest and easy to open',
    ],
    steps: [
      {
        say: 'A local theater posts a casting notice: send a one-minute self-tape of a monologue, with your name and role. Many auditions work this way now.',
        board: {
          title: 'THEA 201 · Lesson 12: The self-tape',
          lines: [
            'Read the notice; do exactly what it asks',
            'Set up: phone, light, plain wall, quiet',
            'Slate, perform, and use your voice and body',
            'Send an honest, easy-to-open submission',
          ],
        },
      },
      { say: 'Casting teams may watch hundreds of tapes. They are not looking for a perfect actor. They are looking for a reason to say yes, and a reason to stop.' },
      { say: 'Rule one, always: follow the notice exactly. Length, format, file name, deadline. Casting teams cannot watch tapes that break the rules.' },
      {
        say: 'Rule two: be careful who is asking. Legitimate auditions do not charge to be considered. If a notice wants money or ID numbers, check it first.',
        board: {
          title: 'Read the notice',
          lines: [
            'Who is casting and for what show?',
            'What to send: length, format, file name',
            'Deadline and where to send it',
            'Never pay to audition; ask a teacher if unsure',
          ],
        },
      },
      { say: 'Now the setup. Your phone is enough. Use the back camera, held horizontally, on a stack of books or a tripod. Frame as the notice asks.' },
      {
        check: {
          ask: 'The notice asks for a self-tape “standing, full body.” How should you frame it?',
          replies: [
            'Close on your face only',
            'Shoulders and head, sitting down',
            'Your whole body from head to feet, standing, held horizontally',
            'From the side, in profile',
          ],
          right: 2,
          why: 'Do what the notice says. A full-body request means the casting team wants to see how you stand and move, so head to feet, standing and landscape.',
        },
      },
      {
        say: 'Light comes from in front of you, such as a window, not from behind. A plain wall keeps the eye on you. Turn off fans and silence your phone.',
        board: {
          title: 'The setup',
          lines: [
            'Phone horizontal, steady, at chest height',
            'Light on your face: face the window, never back to it',
            'Plain wall behind; clear floor around you',
            'Quiet room; test the sound with a short clip',
          ],
        },
      },
      { say: 'Start with a slate: look at the camera and say your name and the role. Then breathe and begin. A slate takes five seconds, and teams expect it.' },
      {
        lab: {
          title: 'Set up and shoot a self-tape',
          at: 0,
          intro: 'Come to the table. We will set up the camera and shoot a one-minute self-tape, as you would in your living room.',
          steps: [
            {
              do: 'Frame yourself and test a ten-second clip',
              see: 'You see yourself cut off at the knees, with a bright window behind you. Your face is in shadow. You turn to face the window and step back until your whole body fits.',
            },
            {
              do: 'Slate, then perform the first half of the monologue',
              see: 'Your voice is clear and your body is still, with one chosen gesture. You remember to look just beside the lens at an imaginary partner, not into the camera.',
            },
            {
              do: 'Watch it back before you send anything',
              see: 'You spot a fast first line and a tic in your left hand. You reshoot with a slower start and keep your hands quiet until the moment the speech needs them.',
            },
            {
              do: 'Choose which take to send',
              ask: 'Take two acts best; a car horn sounds briefly but every word is clear. Take four is clean but flatter. Which do you send?',
              replies: [
                'Take two, because acting matters most',
                'Take four, since a clean tape is easier to judge',
                'Whichever is longest',
              ],
              right: 0,
              why: 'A brief noise that hides no words is forgivable; teams hire acting. If a noise drowned out words, reshoot instead.',
            },
          ],
          record: 'In your own words: what did you fix after watching the first take back?',
          after: 'Watching yourself is humbling, and it is the best coach you have.',
        },
      },
      { say: 'Your monologue should be one you can connect to. Choose words you can mean. A simple speech told honestly beats a showy one told flat.' },
      { say: 'Movement matters even in a small frame. Stand easily aligned, keep your weight even, and let one clear gesture do the work. Stillness reads on camera.' },
      { say: 'Some auditions include a movement call: a group warms up and moves together. Wear clothes you can move in, mention any injury and stay in your limits.' },
      { say: 'Honesty is part of the job. List only real credits on your résumé, and mention limits, such as a bad knee, before any fight or dance call.' },
      {
        say: 'Then the submission. Use the notice’s file name and format. Write a short email: name, role, contact details. Send it before the deadline.',
        board: {
          title: 'The submission email',
          lines: [
            'Subject: exactly what the notice asks',
            'Line one: your name and the role you want',
            'Attach or link the tape, as asked',
            'Your phone or email, and thanks',
          ],
        },
      },
      {
        check: {
          ask: 'Which file name best follows a notice that asks for “Lastname_Firstname_Role”?',
          replies: [
            'my audition video final.mov',
            'Rivera_Dana_Juliet.mp4',
            'Dana-Rivera-Audition.mp4',
            'IMG_4471.mp4',
          ],
          right: 1,
          why: 'It follows the pattern exactly: last name, first name, role. The others make the casting team rename your file or guess whose it is.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a self-tape easy for a casting team to say yes to?',
          look: ['notice', 'slate', 'light', 'sound', 'still', 'file'],
          model: 'It follows the notice exactly. It has good light on the face, clear sound and a plain background. It starts with a slate, uses steady posture and one chosen gesture, and arrives on time with the right file name.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the submission email',
          kind: 'write',
          prompt: 'In three or four sentences, write the email that sends your self-tape. Give your name, the role you want, the file name Rivera_Dana_Juliet, and thank them.',
          starter: 'Here is my video.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Names the role', uses: '\\b(juliet|role)\\b', flags: 'i' },
            { name: 'Gives the file name', uses: 'Rivera_Dana_Juliet' },
            { name: 'Thanks them', uses: '\\b(thank|thanks|appreciate)\\b', flags: 'i' },
            { name: 'Names the sender', uses: '\\bDana\\b' },
          ],
          hints: [
            'Say who you are and the role, name the file, and thank them.',
            'Try: “Hello, my name is Dana Rivera and I am auditioning for Juliet. My tape is attached as Rivera_Dana_Juliet.mp4. Thank you for considering me.”',
          ],
          solution: 'Hello, my name is Dana Rivera, and I am submitting for the role of Juliet. My one-minute tape is attached as Rivera_Dana_Juliet.mp4. You can reach me at this email. Thank you for your time.',
          review: 'Does the email name the sender and the role, use the exact file name and thank the team, briefly and professionally? A casting director should be able to file it in seconds.',
          after: 'A clean, quick email is the best first impression you can make.',
        },
      },
    ],
    recap: [
      'Read the casting notice and follow it exactly: length, format, file name and deadline. Never pay to audition.',
      'Film horizontally with light on your face, a plain wall and quiet sound. Slate, then perform.',
      'Watch it back before sending. Send the best performance that is still easy to watch.',
      'Be honest about your credits and any physical limits, and send a short email with the right file name.',
    ],
    words: [
      { term: 'self-tape', means: 'an audition you film yourself and send in' },
      { term: 'casting notice', means: 'a posted call for actors that says what to send and by when' },
      { term: 'movement call', means: 'an audition where actors warm up and move together' },
      { term: 'résumé', means: 'a one-page list of your acting credits, training and skills' },
      { term: 'submission', means: 'what you send to be considered: tape, résumé and email' },
    ],
    homework: {
      deed: 'Film a one-minute self-tape and write the submission email',
      how: '1. Write your own one-minute speech about a moment that changed your mind, or pick a short public-domain speech. 2. Set up your phone horizontally, with light on your face and a plain wall behind you. 3. Slate and film two takes. 4. Watch both, pick one, and name the file Lastname_Firstname_Role. 5. Write the submission email, but do not send it unless you choose to. Keep the tape and the email.',
      link: 'https://www.gutenberg.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'thea201-13',
    title: 'Your project: plan your voice and body kit',
    minutes: 13,
    goals: [
      'Choose a short piece and two clear goals for your voice and body',
      'Record an honest baseline before you change anything',
      'Schedule four short sittings you can really keep',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing: your own Voice and Body Kit. A ten-minute warm-up you wrote, and a short piece you perform and record.',
        board: {
          title: 'THEA 201 · Lesson 13: Plan the project',
          lines: [
            'The kit: a 10-minute warm-up + a recorded 60–90 s piece',
            'Lesson 13 plan · 14 do · 15 check · 16 finish and show',
            'Every homework is one real step of it',
            'You keep it: files, notes and a portfolio page',
          ],
        },
      },
      { say: 'Projects are how people prove skill. A teacher or employer rarely asks what you studied. They ask what you made, and how you know it worked.' },
      { say: 'Why this project? Because you can finish it alone, with a phone. It uses everything: breath, speech, movement, safety. And it proves what you can do.' },
      { say: 'Choose the piece first. It should be 60 to 90 seconds when spoken. It can be your own words, such as a short talk, or a public-domain speech or poem.' },
      {
        say: 'Pick something you can mean. A shaky piece you care about beats a perfect piece that bores you. Avoid anything still under copyright.',
        board: {
          title: 'Choosing your piece',
          lines: [
            '60–90 seconds spoken, about 140–210 words',
            'Words you can mean: a story, an argument, a poem',
            'Your own writing, or public domain (gutenberg.org)',
            'It must allow a gesture and a change of pace',
          ],
        },
      },
      {
        solve: {
          title: 'How many words is the piece?',
          prompt: 'You want your piece to run 90 seconds when spoken at 140 words a minute. About how many words should it be?',
          answer: 210,
          unit: 'words',
          accept: ['210 words'],
          hints: [
            'Convert 90 seconds to minutes first: 1.5 minutes.',
            'Words = 1.5 minutes × 140 words a minute.',
          ],
          solution: '90 seconds = 1.5 minutes. Words = 1.5 × 140 = 210. Aim a little under, so breaths and pauses fit.',
          after: 'Two hundred words fit nicely on one page.',
        },
      },
      {
        say: 'A word on size. A small project that you finish is worth ten big ones that you abandon. Keep the piece short and the plan simple.',
        board: {
          title: 'Keep the project small',
          lines: [
            'One piece, 60–90 seconds',
            'Two goals, one voice and one body',
            'Four sittings of about 30 minutes',
            'One folder for every file',
          ],
        },
      },
      { say: 'Next, set two goals, no more: one for your voice, one for your body. Make each goal something a friend could see or hear, not a feeling.' },
      {
        check: {
          ask: 'Which pair of goals is best for the project?',
          replies: [
            'Sound amazing and be a better actor',
            'End each phrase without fading, and hold one still moment at the key line',
            'Never feel nervous again',
            'Be louder than everyone else',
          ],
          right: 1,
          why: 'Both goals can be seen or heard on a recording: a phrase ending, a still moment. Vague goals like “amazing” or “never nervous” cannot be checked.',
        },
      },
      { say: 'Before you change anything, record a baseline: read the piece cold, as you naturally would. It stings a little, but it is how you will see growth.' },
      {
        lab: {
          title: 'Plan the kit and record a baseline',
          at: 0,
          intro: 'Come to the table. We will make the plan for your kit together, then record a baseline the way you will at home.',
          steps: [
            {
              do: 'Read your piece aloud, cold, and record it on your phone',
              see: 'You stumble on one line and speed up in the middle. Your last words fade twice. The recording is honest, and it gives you something to beat.',
            },
            {
              do: 'Listen once, and write down what you hear',
              see: 'You list three things: speeding up, two fades, and hands stuck in your pockets. You circle the two you will work on first.',
            },
            {
              do: 'Choose two goals from your list',
              see: 'You choose “end every phrase” for your voice and “hands out of pockets, one clear gesture” for your body. Both can be checked on the next recording.',
            },
            {
              do: 'Check the plan',
              ask: 'Your list has seven problems. How many should you take on first?',
              replies: [
                'All seven, so you finish faster',
                'Two: one for the voice and one for the body',
                'None until you feel confident',
              ],
              right: 1,
              why: 'Two goals are enough to hold in mind while you perform. Seven at once means none improve, and waiting for confidence never produces a recording to compare.',
            },
          ],
          record: 'In your own words: what did the baseline recording show that surprised you?',
          after: 'The baseline is the starting line. Every improvement is measured against it.',
        },
      },
      { say: 'Now schedule. Four short sittings of about 30 minutes, on four days over the next two weeks. Put them in your calendar like appointments.' },
      {
        say: 'Each sitting has a job, and they match lessons fourteen to sixteen. Build and mark, rehearse and film, review and fix, then the final take.',
        board: {
          title: 'The four sittings',
          lines: [
            'Sitting 1: build the warm-up, mark the script',
            'Sitting 2: rehearse, film a practice run',
            'Sitting 3: review with a friend, fix one thing',
            'Sitting 4: final take, notes, portfolio page',
          ],
        },
      },
      { say: 'Make a folder on your computer or phone called Voice Kit. Put the baseline, the script and a notes page in it. Everything lives there.' },
      { say: 'Two safety rules for the project. Stop if anything hurts, and never practice fight moves without a trained partner. This project needs none.' },
      {
        note: {
          prompt: 'Write your two goals for the project, one for your voice and one for your body, so a friend could see or hear them.',
          example: 'Voice: end every phrase without fading. Body: stand still with open hands at the most important line.',
        },
      },
      {
        check: {
          ask: 'Why record a baseline before practicing?',
          replies: [
            'To embarrass yourself',
            'To show a friend',
            'To have something honest to compare your later recordings against',
            'It is optional and rarely helps',
          ],
          right: 2,
          why: 'Without a baseline you cannot tell whether you improved. Your memory of how you sounded is unreliable, but a recording is not.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In four or five sentences, write the plan for your kit: the piece you chose and its length, one voice goal, one body goal, and when your four sittings will be.',
          starter: 'I will practice.',
          tests: [
            { name: '4 to 5 sentences', sentences: [4, 5] },
            { name: 'Names a piece or length', uses: '\\b(piece|speech|poem|monologue|talk|seconds|minute)\\b', flags: 'i' },
            { name: 'Has a voice goal', uses: '\\b(voice|breath|breathe|phrase|ending|endings|fade|clear|pace|pitch)\\b', flags: 'i' },
            { name: 'Has a body goal', uses: '\\b(body|gesture|hands?|still|stance|posture|stand|walk)\\b', flags: 'i' },
            { name: 'Gives a schedule', uses: '\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|weeks|days?|sittings?)\\b', flags: 'i' },
          ],
          hints: [
            'Name the piece and length, then one voice goal, one body goal, then the schedule.',
            'Try: “I chose a 90-second speech about my town. My voice goal is to end every phrase. My body goal is one still gesture at the key line. I will work on Monday, Wednesday, Friday and Sunday.”',
          ],
          solution: 'I chose a 90-second talk about why I love my town. My voice goal is to end every phrase without fading. My body goal is to keep my hands open and still at the key line. I will hold four sittings this week and next, on Monday, Wednesday, Friday and Sunday.',
          review: 'Does the plan name the piece and its length, one checkable voice goal, one checkable body goal and four dated sittings? It should read like a plan someone could really follow.',
          after: 'That page is your contract with yourself.',
        },
      },
    ],
    recap: [
      'The project is a Voice and Body Kit: a ten-minute warm-up and a recorded 60 to 90 second piece.',
      'Choose a piece you can mean, 140 to 210 words, your own or in the public domain.',
      'Set two checkable goals, one voice and one body, and record a baseline first.',
      'Schedule four short sittings, keep every file in one folder, and stop if anything hurts.',
    ],
    words: [
      { term: 'baseline', means: 'your honest first recording, kept to measure later progress against' },
      { term: 'public domain', means: 'works whose copyright has ended, free for anyone to perform' },
      { term: 'monologue', means: 'a speech spoken by one person' },
      { term: 'goal', means: 'one clear, checkable thing you want to improve' },
      { term: 'sitting', means: 'one planned practice session' },
    ],
    homework: {
      deed: 'Choose your piece, record a baseline and write your two goals',
      how: '1. Make a folder called Voice Kit. 2. Choose a piece of 140 to 210 words: your own writing or a public-domain speech or poem. 3. Record yourself reading it cold with your phone. 4. Listen once and write what you hear. 5. Write your voice goal, your body goal and the dates of your four sittings, and put them in your calendar. Keep all of it in the folder.',
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'thea201-14',
    title: 'Your project: build the warm-up and rehearse',
    minutes: 14,
    goals: [
      'Write a ten-minute warm-up from the parts you have learned',
      'Mark your script for breath, key words and one gesture',
      'Keep a practice log and film a rehearsal run',
    ],
    steps: [
      {
        say: 'Today the kit gets built. First the warm-up, then the marked script, then a rehearsal you film. Every part comes from something you already know.',
        board: {
          title: 'THEA 201 · Lesson 14: Build it',
          lines: [
            'A ten-minute warm-up in five parts',
            'The marked script: breaths, key words, a gesture',
            'A practice log, one line a sitting',
            'A filmed rehearsal run',
          ],
        },
      },
      { say: 'Professional actors warm up before every rehearsal and show. It is not vanity. A warm body and a free voice are what let the work show up.' },
      { say: 'A warm-up has an order, and the order is the same one you learned in unit one: body first, then breath, then release, then sound, then speech.' },
      {
        say: 'Five parts of two minutes each make ten. Alignment and gentle stretch, low breath, release for jaw and neck, a hum and sigh, then crisp articulation.',
        board: {
          title: 'The ten-minute warm-up',
          lines: [
            '1. Align and stretch gently (2 min)',
            '2. Low breath with a long “sss” (2 min)',
            '3. Release jaw, tongue and neck (2 min)',
            '4. Hum, sigh and easy projection (2 min)',
            '5. Tongue twisters, slow then crisp (2 min)',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the tongue twisters go in a warm-up?',
          replies: [
            'First, before anything else',
            'Last, after body, breath and release have prepared you',
            'Never; they are only for children',
            'In the middle of the breath work',
          ],
          right: 1,
          why: 'Fast, exact speech asks the most of the instrument, so it comes after the body, breath and throat are ready. Crisp consonants on a tense body only add strain.',
        },
      },
      { say: 'Keep it gentle. A warm-up should leave you feeling awake and easy, never tired. If it becomes a workout, you have gone too far.' },
      { say: 'Write it as a list you can read at a glance, with a time next to each step. Tape it to your wall. A warm-up you must remember will be skipped.' },
      {
        solve: {
          title: 'How many runs fit a sitting?',
          prompt: 'A sitting is 30 minutes. The warm-up takes 10. Each rehearsal run of your 1.5-minute piece is followed by 2 minutes of listening. How many complete runs fit?',
          answer: 5,
          unit: 'runs',
          accept: ['5 runs', 'five'],
          hints: [
            'Time left after the warm-up is 30 − 10 minutes.',
            'Each run plus review is 1.5 + 2 = 3.5 minutes. Divide, and count only whole runs.',
          ],
          solution: 'Time left = 30 − 10 = 20 minutes. Each run and review takes 1.5 + 2 = 3.5 minutes. 20 ÷ 3.5 is about 5.7, so five complete runs fit.',
          after: 'Five good runs beat twenty tired ones. Stop when your voice says stop.',
        },
      },
      { say: 'Now the script. Mark it as in lesson five: a slash for a quick breath, a double slash for a full one, and one key word underlined in each phrase.' },
      { say: 'Add your body goal on the page too. Write a small “G” where your gesture belongs, and “still” where you stop moving. Marks you can see get used.' },
      {
        lab: {
          title: 'Rehearse with Bea in the back row',
          at: 2,
          intro: 'Come under the lighting gallery. Bea sits in the back row as your listener. Run your warm-up, then perform the first half of your piece for her.',
          steps: [
            {
              do: 'Run the five-part warm-up at a calm pace',
              see: 'Your shoulders loosen and your breath settles. By the tongue twisters your words feel quick and exact. You are warm, not tired.',
            },
            {
              do: 'Perform the first half, following your breath marks',
              see: 'Bea nods at the first two phrases. At the third your breath runs short, and the last word fades. You mark one more quick breath in the script.',
            },
            {
              do: 'Perform it again, adding your one gesture and still moment',
              see: 'Bea sees the gesture clearly from the back. The still moment, held for a breath, makes the next line land. Your hands no longer drift.',
            },
            {
              do: 'Choose your note to yourself',
              ask: 'Bea says the gesture was good but your voice got quieter during it. What is the likely cause?',
              replies: [
                'The gesture is the wrong choice entirely',
                'You held your breath or tensed during the move; keep the breath low and moving',
                'The back row is too far away',
              ],
              right: 1,
              why: 'Gestures often steal breath and focus when you are new to them. Keep the breath low and easy as you move, and the voice will hold its strength.',
            },
          ],
          record: 'In your own words: what did you change in the script after performing it for Bea?',
          after: 'You just did what working actors do: perform, notice, mark, repeat.',
        },
      },
      {
        say: 'Mark the script now. Here is a sample of how one marked line looks, so you can copy the system for your own page.',
        board: {
          title: 'A marked line',
          lines: [
            'We came a LONG way, / through rain and DARK, //',
            'G (open hands) on “long”',
            'still: stop for one breath after “dark”',
            '/ quick breath   // full breath',
          ],
        },
      },
      { say: 'Do not judge the clip right away if you are tired. Wait until later, or the next day. A rested eye sees what is really there.' },
      { say: 'Now film a rehearsal run on your phone, standing, from the front. Do not stop if you stumble. Finish the piece and watch it afterward. Do it once.' },
      {
        say: 'Keep a practice log. One line a sitting: the date, the minutes, one thing that worked and one to fix. A log turns hours into evidence.',
        board: {
          title: 'The practice log',
          lines: [
            'Date and minutes practiced',
            'One thing that worked',
            'One thing to fix next time',
            'How your voice felt afterward (never ignore pain)',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through a sitting your throat feels scratchy and sore. What should you do?',
          replies: [
            'Push through to finish the plan',
            'Whisper the rest as hard as you can',
            'Stop, drink water, rest, and write it in the log; see a doctor if it lasts',
            'Clear your throat hard and keep going',
          ],
          right: 2,
          why: 'Pain or soreness is the signal to stop. Rest and water help; pushing, forced whispering and harsh throat clearing add strain. Ongoing hoarseness needs a doctor.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the warm-up go in the order body, breath, release, sound, speech?',
          look: ['body', 'breath', 'release', 'ready', 'speech', 'strain'],
          model: 'Each part prepares the next. A free body allows a low breath, a low breath keeps the throat relaxed, and an easy throat lets the voice come out. Crisp speech comes last, so it never rides on a tense body.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write out your warm-up',
          kind: 'write',
          prompt: 'In five or six sentences, write your own warm-up, one sentence a step: stretch, breath, release, hum, and tongue twisters, with a time for each. Begin each sentence with an action word.',
          starter: 'Warm up for ten minutes.',
          tests: [
            { name: '5 to 6 sentences', sentences: [5, 6] },
            { name: 'Includes alignment or stretch', uses: '\\b(stand|align|aligned|stretch|posture|knees)\\b', flags: 'i' },
            { name: 'Includes breath', uses: '\\b(breathe|breath|breathing|exhale|belly|ribs|sss)\\b', flags: 'i' },
            { name: 'Includes release', uses: '\\b(jaw|tongue|neck|yawn|sigh|release|loosen)\\b', flags: 'i' },
            { name: 'Includes tongue twisters', uses: '\\b(twisters?|articulat\\w*|consonants?)\\b', flags: 'i' },
            { name: 'Gives times', uses: '\\b(\\d+|two|one|three)\\s*(min|minutes?)\\b', flags: 'i' },
          ],
          hints: [
            'One sentence per part, each with a time: two minutes for each is fine.',
            'Try: “Stand tall and stretch gently for two minutes. Breathe low and exhale on “sss” for two minutes. Massage your jaw and neck for two minutes. Hum and sigh for two minutes. Say tongue twisters slowly for two minutes.”',
          ],
          solution: 'Stand with soft knees and stretch gently for two minutes. Breathe low and exhale on a long “sss” for two minutes. Massage your jaw, soften your tongue and roll your neck for two minutes. Hum and sigh for two minutes. Say two tongue twisters, slow then crisp, for two minutes.',
          review: 'Does the warm-up cover stretch, breath, release, sound and articulation in order, each with an action and a time? A stranger should be able to follow it without help.',
          after: 'Tape it up. Your warm-up now exists outside your head.',
        },
      },
    ],
    recap: [
      'The warm-up runs body, breath, release, sound, speech: five parts, two minutes each.',
      'Mark your script with breaths, key words, one gesture (G) and one stillness.',
      'Film a rehearsal run and finish it even if you stumble; keep a one-line practice log.',
      'Stop at pain, rest, and see a doctor if hoarseness lasts. Never push through strain.',
    ],
    words: [
      { term: 'warm-up routine', means: 'a planned, timed sequence of exercises that readies body and voice' },
      { term: 'marked script', means: 'a script annotated with breaths, key words and movement' },
      { term: 'rehearsal run', means: 'one full performance of the piece, used to practice and learn from' },
      { term: 'practice log', means: 'a short written record of each practice session' },
      { term: 'key word', means: 'the one word in a phrase that matters most' },
    ],
    homework: {
      deed: 'Write your warm-up, mark your script and film a rehearsal run',
      how: '1. Write your five-part, ten-minute warm-up as a list with times, and tape it up. 2. Print or copy your piece and mark breaths with / and //, one key word per phrase, a G for your gesture and “still” for your pause. 3. Do the warm-up, then film one full run standing. 4. Add a line to your practice log. 5. Save the warm-up list, the marked script, the clip and the log in your Voice Kit folder. Stop if anything hurts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'thea201-15',
    title: 'Your project: check it and make it better',
    minutes: 14,
    goals: [
      'Review your recording against a checklist and your baseline',
      'Get one useful piece of feedback from a real person',
      'Change one thing at a time and measure the result',
    ],
    steps: [
      {
        say: 'Now the part that separates people who practice from people who improve: looking honestly at the evidence, and changing one thing at a time.',
        board: {
          title: 'THEA 201 · Lesson 15: Check and improve',
          lines: [
            'Watch your clip against a checklist',
            'Compare with the baseline',
            'Get feedback from one real person',
            'Change one thing, then record again',
          ],
        },
      },
      { say: 'Most beginners skip this step and just practice more. More of the same habit only makes the habit stronger, so checking comes before repeating.' },
      { say: 'Watch your rehearsal clip three times. Once with the sound off, to see your body. Once with your eyes closed, to hear your voice. Once normally.' },
      {
        say: 'Use a checklist so you are not guessing. Each item is a plain yes or no that you can answer from the recording. Write your answers down.',
        board: {
          title: 'The review checklist',
          lines: [
            'Breath: are the breaths at natural pauses?',
            'Endings: is the last word of each phrase clear?',
            'Pace: slower on the key lines, never rushed?',
            'Body: one clear gesture and one still moment?',
            'Safety: did the voice and body stay free of strain?',
          ],
        },
      },
      {
        check: {
          ask: 'On playback you see your hands drift and fidget during the middle of the piece. Which checklist item catches it?',
          replies: [
            'Breath',
            'Endings',
            'Body: one clear gesture and one still moment',
            'Pace',
          ],
          right: 2,
          why: 'Fidgeting hands break the one-gesture, one-still-moment goal. Breath, endings and pace are voice items, and none of them can see your hands.',
        },
      },
      { say: 'Be kind to yourself while you watch. Treat the person on the screen as a student you are coaching, not as someone you are judging.' },
      { say: 'Now count. Counting turns a feeling into a number. Count the fades, the rushed lines and the fidgets in the baseline, then in your latest run.' },
      {
        solve: {
          title: 'How much did you improve?',
          prompt: 'Your baseline had 6 faded phrase endings. Your latest run has 2. By what percent did the fades drop? Round to the nearest whole number.',
          answer: 67,
          tolerance: 1,
          unit: 'percent',
          accept: ['67%', '66.7'],
          hints: [
            'Percent drop = (old − new) ÷ old × 100.',
            '(6 − 2) ÷ 6 = 4 ÷ 6 = 0.667, which is about 67%.',
          ],
          solution: 'Drop = 6 − 2 = 4. 4 ÷ 6 = 0.667. As a percent that is about 67%.',
          after: 'A number like that is worth putting on your portfolio page.',
        },
      },
      { say: 'Now one real person. Ask a friend or family member to watch the clip with you. Do not explain it first. Their honest first reaction is the data.' },
      { say: 'Ask exactly two questions. What did you understand and feel? What was one moment you lost track? Then say thank you and stop talking. No defending.' },
      {
        lab: {
          title: 'Take feedback from Marcus',
          at: 1,
          intro: 'Come to the wings. Marcus has watched your run from the dark. He gives notes the way a stage manager does: short, plain and kind.',
          steps: [
            {
              do: 'Ask Marcus the two questions, then stay quiet',
              see: 'Marcus says, “I understood the story. I lost you in the middle, where you sped up and your hands moved a lot.” You write it down and do not explain.',
            },
            {
              do: 'Match his note to the checklist and your count',
              see: 'It matches two items: pace and body. Your own count showed the same speeding in the middle. Two sources agree, so you trust it.',
            },
            {
              do: 'Pick the one change for the next run',
              see: 'You choose to slow down on the middle section, and nothing else. Marcus nods. “One thing,” he says. “Then run it again.”',
            },
            {
              do: 'Judge a change plan',
              ask: 'Which plan is the best way to improve the middle section?',
              replies: [
                'Fix pace, hands, breath, gestures and volume all in the next run',
                'Change only the pace in the middle, record, and compare with the last run',
                'Cut the middle section completely',
              ],
              right: 1,
              why: 'One change per run tells you whether that change worked. Changing five things at once hides the cause of any improvement or damage.',
            },
          ],
          record: 'In your own words: what feedback did you get and what is the one change you will test?',
          after: 'One note, one change, one comparison. That loop is the whole craft of improving.',
        },
      },
      {
        say: 'Here is how to handle each kind of feedback you may receive. Sort it before you act, and thank everyone the same.',
        board: {
          title: 'Sorting feedback',
          lines: [
            'Seen or heard by two sources: act on it',
            'Seen by one source: test it once',
            'A matter of taste: thank them, no change',
            'A pain or strain: stop and rest first',
          ],
        },
      },
      { say: 'Look for patterns in feedback. If two people and your own count agree, act on it. If one person likes what you dislike, think before you change it.' },
      { say: 'Some feedback is only taste, like “I would have chosen another speech.” Thank people for it, but act only on what you can see or hear.' },
      {
        say: 'Then record the second run, with only that one change. Compare it with the run before it, and with the baseline, using the same checklist.',
        board: {
          title: 'The improvement loop',
          lines: [
            '1. Watch and count against the checklist',
            '2. Get two honest answers from one person',
            '3. Choose one change',
            '4. Record again and count again',
            '5. Keep the change if the count improves',
          ],
        },
      },
      {
        check: {
          ask: 'Your second run has fewer fades but one more rushed line than the first. What do you conclude?',
          replies: [
            'The change failed completely and should be dropped',
            'Nothing; counts mean little',
            'Both runs are identical',
            'Keep the fix for fades, and test one new change for pace in the next run',
          ],
          right: 3,
          why: 'The change helped what it aimed at, so keep it. The rushed line is the next single thing to fix. Improvement is a series of small tested steps.',
        },
      },
      {
        note: {
          prompt: 'Write the one change you will test in your next run, and the number you will count to know whether it worked.',
          example: 'I will slow down the middle section. I will count rushed lines. I want fewer than two.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your review',
          kind: 'write',
          prompt: 'In four or five sentences, write your review of your latest run: one thing that improved with a number, one thing you will change, and one piece of feedback you received.',
          starter: 'It went fine.',
          tests: [
            { name: '4 to 5 sentences', sentences: [4, 5] },
            { name: 'Includes a number', uses: '\\b\\d+\\b|\\b(one|two|three|four|five|six)\\b', flags: 'i' },
            { name: 'Names what improved', uses: '\\b(improved|fewer|better|clearer|dropped|slower|steadier)\\b', flags: 'i' },
            { name: 'Names a next change', uses: '\\b(next|will change|will try|will slow|will fix|plan to)\\b', flags: 'i' },
            { name: 'Mentions feedback', uses: '\\b(friend|said|feedback|noted|told|heard)\\b', flags: 'i' },
          ],
          hints: [
            'Include one number, one improvement, one change for next time and one thing someone said.',
            'Try: “My fades dropped from six to two. My friend said I rushed the middle. Next I will slow down that section. I think the pace and the pauses will then match.”',
          ],
          solution: 'My faded endings dropped from six to two since the baseline. My friend said she lost me in the middle, where I rushed. Next I will slow the middle section and change nothing else. I will count rushed lines in the next run to see if it worked.',
          review: 'Does the review give a real number, one honest next change and one piece of feedback received, in plain sentences? It should be specific enough that a coach could act on it.',
          after: 'That is a real review. Keep it in the folder.',
        },
      },
    ],
    recap: [
      'Watch your clip three times, then check it against a plain yes-or-no checklist.',
      'Count what you can: fades, rushed lines, fidgets. A number beats a feeling.',
      'Ask one real person two questions and listen without defending.',
      'Change one thing per run, record again, and keep the change only if the count improves.',
    ],
    words: [
      { term: 'checklist', means: 'a list of plain yes-or-no questions used to review work' },
      { term: 'feedback', means: 'honest, specific reactions that help you improve' },
      { term: 'iterate', means: 'to improve by repeating: change one thing, test, and repeat' },
      { term: 'evidence', means: 'something you can see, hear or count that shows what happened' },
      { term: 'taste', means: 'a personal preference that is not a fault to fix' },
    ],
    homework: {
      deed: 'Review your clip, get feedback, change one thing and re-record',
      how: '1. Watch your rehearsal clip three times and fill in the five-item checklist. 2. Count fades, rushed lines and fidgets in the baseline and the clip. 3. Show the clip to a friend or family member, ask the two questions and write down what they say. 4. Choose one change and record the piece again. 5. Count again and write two sentences comparing the runs. Save the notes and clips in your folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'thea201-16',
    title: 'Your project: finish it, show it, move on',
    minutes: 14,
    goals: [
      'Record a final take and write short notes on what changed',
      'Put the project on a résumé or portfolio page honestly',
      'Describe the project in an interview and name what to learn next',
    ],
    steps: [
      {
        say: 'The last step: a final take, a short write-up, and a way to tell a stranger what you did. A project that is not shown might as well not exist.',
        board: {
          title: 'THEA 201 · Lesson 16: Finish and show',
          lines: [
            'The final take, with a calm warm-up first',
            'Before and after: baseline next to final',
            'A portfolio page and an honest résumé line',
            'Ninety seconds for an interview, and what next',
          ],
        },
      },
      { say: 'Before the final take, run your warm-up fully. Wear what you wore for the rehearsal clips, and use the same spot, so the comparison is fair.' },
      { say: 'Choose the room and the hour with care. Record when you are rested, in the quiet part of the day, and not right after a meal or a long talk.' },
      { say: 'Do not record twenty takes. Do three at most. Your best take is usually the second or third, before tiredness and overthinking creep in.' },
      {
        say: 'Pick the take that meets your two goals, not the one with the most energy. Check it against the checklist from lesson fifteen and your own plan.',
        board: {
          title: 'Choosing the final take',
          lines: [
            'Warm up fully; use the same spot as the baseline',
            'Three takes at most; rest between',
            'Choose the take that meets your two goals',
            'Do not judge on the first watch; wait an hour',
          ],
        },
      },
      {
        check: {
          ask: 'You made three takes. Take one is the most energetic, but your last words fade. Take three meets both goals. Which do you choose?',
          replies: [
            'Take one, because energy matters most',
            'Take three, because it meets the goals you set',
            'Record ten more takes',
            'Whichever you filmed first',
          ],
          right: 1,
          why: 'The project measured your goals. A take that meets both shows the work. Energy alone is not what you were practicing, and ten more takes only bring tiredness.',
        },
      },
      { say: 'Now show the change. Put the baseline and the final take side by side, and write a short note on what changed, with numbers from your counts.' },
      {
        solve: {
          title: 'The length of the before-and-after reel',
          prompt: 'Your baseline clip is 95 seconds and your final take is 88 seconds. You put them back to back with a 5-second title card between them. How many seconds long is the reel?',
          answer: 188,
          unit: 'seconds',
          accept: ['188 seconds'],
          hints: [
            'Add all three pieces: the two clips and the title card.',
            '95 + 5 + 88.',
          ],
          solution: 'Reel = 95 + 5 + 88 = 188 seconds, which is 3 minutes 8 seconds. Short enough that a busy person will watch it.',
          after: 'Three minutes is about as long as a busy stranger will usually give a clip.',
        },
      },
      { say: 'A portfolio page can be one document or one web page: a title, two sentences on the project, the clips, your numbers and one thing you learned.' },
      {
        lab: {
          title: 'Show it: the portfolio page and the pitch',
          at: 0,
          intro: 'Come to the table. We will lay out your page and practice saying it aloud, the way you would for a teacher or an employer.',
          steps: [
            {
              do: 'Write the title and two plain sentences about the project',
              see: 'You write “Voice and Body Kit: a ten-minute warm-up and a recorded 90-second piece.” The second sentence says your two goals. Plain words, no bragging.',
            },
            {
              do: 'Add the before-and-after clips and your numbers',
              see: 'Under the clips you write “Faded endings: 6 to 2.” You add the feedback: “A friend said I rushed the middle; I slowed it.” Facts are more persuasive than adjectives.',
            },
            {
              do: 'Say the ninety-second version aloud to the room',
              see: 'You say what you made, what you measured, what you changed and what you learned. You finish in about a minute and a half. Your voice stays low and clear.',
            },
            {
              do: 'Judge a sentence for the résumé',
              ask: 'Which line is honest and useful for a résumé skills section?',
              replies: [
                'Professional voice actor and stage fight expert',
                'Self-directed voice and movement training; recorded and refined a 90-second piece',
                'Excellent communicator',
              ],
              right: 1,
              why: 'It says exactly what you did, with no inflated title. Claiming a profession or expertise you do not have is dishonest, and empty praise says nothing.',
            },
          ],
          record: 'In your own words: what is the one number or fact you would put first on the page?',
          after: 'Plain, specific and true. Any employer reads that as a sign of a reliable person.',
        },
      },
      {
        say: 'On a résumé, keep it honest. Say what the project was, what you did and one result. Never call it a job or a course you did not take.',
        board: {
          title: 'A résumé line, honestly',
          lines: [
            'Name it: Voice and Body Kit (self-directed project)',
            'Say what you did: warm-up routine, recorded piece',
            'Give one result: fades cut from 6 to 2',
            'Skills: public speaking, clear voice, body awareness',
          ],
        },
      },
      {
        say: 'Interviews ask, “Tell me about a project.” Have a ninety-second answer: goal, action, what you measured, what you learned. Practice it aloud.',
        board: {
          title: 'The ninety-second answer',
          lines: [
            'Goal: why you did it',
            'Action: what you built and practiced',
            'Result: the number or the change',
            'Learning: what you would do next time',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best way to begin your answer to “Tell me about a project”?',
          replies: [
            'I am not really good at this.',
            'I did a thing with my voice. It was fine.',
            'I wanted to speak clearly, so I built a ten-minute warm-up and recorded a piece weekly.',
            'It was for a class, so it does not count.',
          ],
          right: 2,
          why: 'It states a goal, an action and a rhythm in one clear sentence, which invites the next question. The other openings undersell the work.',
        },
      },
      { say: 'Keep the kit going. A warm-up you use before every talk, class or audition is the real prize. The recording is only the proof you started.' },
      { say: 'What next? Take a real voice lesson, join a community theater class, or take Stagecraft, THEA 202, or Directing, THEA 301, here at the Great Theater.' },
      { say: 'If your voice is often hoarse or sore, see a doctor and ask about a speech-language pathologist. That comes before any more training.' },
      {
        explain: {
          ask: 'In your own words: what did your project show, and how would you describe it to an employer in two sentences?',
          look: ['goal', 'warm-up', 'recorded', 'measured', 'improved', 'learned'],
          model: 'I wanted to speak more clearly, so I built a ten-minute warm-up and recorded a 90-second piece. By counting faded endings and changing one thing at a time, I cut them from six to two and learned how to practice with evidence.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your project summary',
          kind: 'write',
          prompt: 'In four or five sentences, write the summary for your portfolio page: what the project was, your goal, one result with a number, and what you will do next.',
          starter: 'I did a project.',
          tests: [
            { name: '4 to 5 sentences', sentences: [4, 5] },
            { name: 'Names the project (warm-up or recorded piece)', uses: '\\b(warm-up|warm up|recorded|recording|piece|kit)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\b\\d+\\b|\\b(one|two|three|four|five|six|ten)\\b', flags: 'i' },
            { name: 'States a goal', uses: '\\b(goal|wanted|aimed|to speak|to project|to end)\\b', flags: 'i' },
            { name: 'Says what is next', uses: '\\b(next|will keep|will continue|will take|plan to|going to)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you built, what you wanted, one number, and what comes next.',
            'Try: “I built a ten-minute warm-up and recorded a 90-second piece. I wanted to end every phrase clearly. My faded endings dropped from six to two. Next I will use the warm-up before every talk.”',
          ],
          solution: 'I built a ten-minute warm-up and recorded a 90-second piece. My goal was to end every phrase clearly and hold one still moment. Across three recordings, my faded endings dropped from six to two. Next I will keep using the warm-up before every talk and take a community theater class.',
          review: 'Does the summary say what was made, the goal, one real number and the next step, in plain, honest sentences? It should read as true to anyone who sees the recordings.',
          after: 'That paragraph, with your two clips beneath it, is a real portfolio entry. Well done.',
        },
      },
    ],
    recap: [
      'Warm up fully, record three takes at most, and choose the one that meets your two goals.',
      'Show the change: baseline and final side by side, with numbers and one line of feedback.',
      'Put it on a résumé honestly: name the project, what you did and one result.',
      'Prepare a ninety-second answer, keep the warm-up going, and see a doctor for lasting hoarseness.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, shown to teachers or employers' },
      { term: 'before and after', means: 'showing the first version next to the improved one' },
      { term: 'résumé line', means: 'one short, honest sentence about what you did and achieved' },
      { term: 'self-directed', means: 'done on your own, without a class or employer assigning it' },
      { term: 'speech-language pathologist', means: 'a health professional who treats voice and speech problems' },
    ],
    homework: {
      deed: 'Record your final take, build a portfolio page and say the 90-second pitch',
      how: '1. Run your warm-up and record up to three takes of your piece. 2. Choose the one that meets your two goals. 3. Make a one-page document with a title, two sentences about the project, your baseline and final clips, your numbers and what you learned. 4. Write one honest résumé line. 5. Say your ninety-second interview answer aloud to a friend or a recording. Keep the page, the clips and the line in your Voice Kit folder.',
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
  {
    ask: 'A speech runs 480 words. At 120 words a minute, how long will it take?',
    replies: [
      '3 minutes',
      '5 minutes',
      '4 minutes',
      '6 minutes',
    ],
    right: 2,
    why: 'Minutes = words ÷ pace = 480 ÷ 120 = 4. Always leave extra room for breaths and pauses.',
  },
  {
    ask: 'Where is the best place for a quick breath? “When the lights go down, take your places and wait for the cue.”',
    replies: [
      'When the lights / go down, take your places and wait for the cue',
      'When the lights go down, / take your places and wait for the cue',
      'When the lights go down, take your places and wait for / the cue',
      'When the lights go down, take your / places and wait for the cue',
    ],
    right: 1,
    why: 'Breathe where the thought turns, after the opening clause. Breathing inside “the lights go down”, “take your places” or “the cue” splits a phrase.',
  },
  {
    ask: 'Priya ends every statement with a rising pitch, and her listeners think she is unsure. What should she practice?',
    replies: [
      'Letting the pitch settle down on the last word of a statement',
      'Speaking much faster',
      'Dropping the endings of her words',
      'Whispering the last word',
    ],
    right: 0,
    why: 'Rising endings turn statements into questions. A settling pitch tells listeners the thought is finished and sure.',
  },
  {
    ask: 'A stage is 40 feet wide. A character crosses it in steps of 2 feet. How many steps is that?',
    replies: [
      '10 steps',
      '80 steps',
      '40 steps',
      '20 steps',
    ],
    right: 3,
    why: 'Steps = distance ÷ step length = 40 ÷ 2 = 20. Counting steps lets a director time a crossing exactly.',
  },
  {
    ask: 'You are asked to give a talk to forty people in a room with a microphone. What should you do first?',
    replies: [
      'Ask about the slot, the microphone, slides and questions, and arrange a sound check',
      'Write the whole speech before asking anything',
      'Plan to shout so the back row can hear',
      'Wait and see what the room is like on the day',
    ],
    right: 0,
    why: 'A speaker finds out the facts before saying yes, and arranges a sound check. A shouted talk tires the voice and a surprise room risks the whole thing.',
  },
  {
    ask: 'Your home recording sounds echoey and hollow. Which fix helps most?',
    replies: [
      'Record in a bare tiled bathroom',
      'Speak much louder',
      'Move to a room with soft furnishings, such as in front of hanging clothes',
      'Record in the kitchen',
    ],
    right: 2,
    why: 'Soft things absorb sound and cut echo. Bare tile and kitchens are echoey, and volume does not remove an echo.',
  },
  {
    ask: 'The director gives you a note. What is the best professional response?',
    replies: [
      'Explain why you did it your way',
      'Write it down, say thank you, and try it',
      'Say nothing and ignore it',
      'Argue in front of the cast',
    ],
    right: 1,
    why: 'A note is a request to try something. Writing it down and trying it shows you are easy to work with. Explaining or arguing wastes the room’s time.',
  },
  {
    ask: 'During a fight rehearsal, a floor board lifts under your foot. Which report to the stage manager is best?',
    replies: [
      'The floor is awful and dangerous.',
      'Someone should fix the floor soon.',
      'A board near downstage left lifted under my foot when I stepped back in beat four.',
      'I almost died on that stage.',
    ],
    right: 2,
    why: 'A good report gives where, what and when in plain facts, so the problem can be found and fixed. Vague or dramatic reports cannot be acted on.',
  },
  {
    ask: 'A casting notice asks for a self-tape named “Lastname_Firstname_Role” and wants you to pay a fee to be considered. What should you do?',
    replies: [
      'Pay the fee and send the tape right away',
      'Skip the file name and send it anyway',
      'Send your ID numbers so they can verify you',
      'Follow the file name exactly, and check the fee with a teacher, since real auditions do not charge to audition',
    ],
    right: 3,
    why: 'Follow the instructions exactly, and be cautious about any request for money or private details. Legitimate auditions do not charge you to be considered.',
  },
  {
    ask: 'Your baseline had 8 faded endings and your final take has 2. What is the best honest résumé or portfolio line?',
    replies: [
      'Professional voice coach',
      'Excellent communicator with perfect speech',
      'Voice and Body Kit, a self-directed project: cut faded endings from 8 to 2 over three recordings',
      'Trained by Professor Ibarguen in all stage skills',
    ],
    right: 2,
    why: 'It names the project, says it was self-directed, and gives a real number. Inflated titles or claims of training you did not receive are dishonest.',
  },
];
