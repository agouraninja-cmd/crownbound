// THEA 102 — Acting I. Professor Esperanza Ibarguen, the Stage (the Great Theater).
// Relaxation, presence and listening; objectives, obstacles and tactics; scene work
// with a partner; a monologue and the audition. Its stations: 0 the demonstration
// table (warm-ups, a scene script), 1 the wings (Marcus, the stage manager, who
// reads with the student), 2 the lighting gallery (Bea; the light the student
// auditions in). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'thea102-1',
    title: 'Relaxation, presence and listening',
    minutes: 12,
    goals: [
      'Warm up your body, breath and voice before you act',
      'Explain what presence means and how to find it',
      'Listen to a scene partner and let what you hear change you',
    ],
    steps: [
      {
        say: 'Welcome back to the Stage. In THEA 101 you watched. Today you act. Do not worry. We begin with the easiest thing in the world: standing still.',
        board: {
          title: 'THEA 102 · Lesson 1: Presence and listening',
          lines: [
            'Warm up: body, breath, voice',
            'Presence: be here, now, with this person',
            'Listening: acting is reacting',
            'Repetition: a classic listening exercise',
          ],
        },
      },
      { say: 'An actor is an instrument. A violinist tunes before a concert; an actor tunes too. It starts with the body, because tension blocks everything.' },
      {
        say: 'Here is a short warm-up. Do it in this order, a minute or two in all. It works the same for a school play or a job interview.',
        board: {
          title: 'A quick warm-up',
          lines: [
            '1. Stand, feet hip-width, knees soft',
            '2. Roll shoulders, shake out hands and feet',
            '3. Breathe low: in 4 counts, out 6 counts',
            '4. Hum, then say a tongue twister slowly',
            '5. Ask: what do I notice in this room?',
          ],
        },
      },
      { say: 'Why hum? Humming wakes up the voice gently and shows you where you hold tension in the jaw, the face and the chest. It is a very gentle workout.' },
      { say: 'Notice step five. Presence means your attention is in the room, with the person in front of you, not on how you look or what comes next.' },
      { say: 'Beginners think acting is showing feeling. Experienced actors say it is paying attention. Feeling follows attention, not the other way around.' },
      {
        check: {
          ask: 'Dana is about to act. She feels tight, and her shoulders are up near her ears. What should she do first?',
          replies: [
            'Squeeze her muscles harder so she looks serious',
            'Roll her shoulders, shake out her hands, and take a low slow breath',
            'Skip the warm-up so she is not tired',
            'Think hard about how bad she feels',
          ],
          right: 1,
          why: 'Releasing tension and breathing low calms the body so it can respond. Squeezing and over-thinking add tension, and skipping the warm-up leaves it in.',
        },
      },
      {
        check: {
          ask: 'At the start of a scene, Ravi hears his partner\'s line, then answers at once with the line he planned. What went wrong?',
          replies: [
            'He spoke too quietly',
            'He moved too little',
            'He did not let the line land, so he was waiting to talk, not listening',
            'He warmed up too much',
          ],
          right: 2,
          why: 'Answering on cue without taking the line in is "waiting to talk". Listening means hearing it, letting it change you, and then answering from that.',
        },
      },
      {
        say: 'Now listening. Real conversations change you. When your friend says something surprising, your face and voice change before you decide anything.',
        board: {
          title: 'Acting is reacting',
          lines: [
            'Hear the line as if for the first time',
            'Let it land: pause, breathe, feel it',
            'Then answer from what you heard',
            'Do not wait for your turn; take it in',
          ],
        },
      },
      { say: 'The common beginner mistake is "waiting to talk". You hear your cue word and your mouth takes over. The audience can see you were not listening.' },
      { say: 'A famous teacher named Sanford Meisner built a whole training on this. His first exercise is called repetition, and you are about to try it.' },
      {
        lab: {
          title: 'The repetition exercise',
          at: 0,
          intro: 'Come to the table. Marcus is taking a break from the prompt book, and he will be your partner. Look at him, and do exactly what I say.',
          steps: [
            {
              do: 'Look at Marcus and say what you notice: "You are smiling."',
              see: 'Marcus says back, "I am smiling." You say it again: "You are smiling." The words are plain, but you start noticing his eyes, his shoulders, his mouth.',
            },
            {
              do: 'Keep repeating, and let it shift',
              see: 'After a few rounds "You are smiling" no longer sounds the same. It becomes teasing, then curious. Neither of you decided that. You were each reacting to the other.',
            },
            {
              do: 'Change what you notice: "You are looking away."',
              see: 'Marcus glances down and says, "I am looking away." Your voice softens without any plan. You are listening with your whole body now.',
            },
            {
              do: 'Notice where the change came from',
              ask: 'Where did the changing feeling in the exercise come from?',
              replies: [
                'From you deciding the emotion beforehand',
                'From speaking louder each time',
                'From really hearing and watching your partner',
              ],
              right: 2,
              why: 'In repetition the feeling is not planned. It comes from paying attention to what your partner actually does. That is the skill: real listening makes real reactions.',
            },
          ],
          record: 'In your own words: how did the same few words change as you and Marcus repeated them?',
          after: 'That is a big lesson in a small exercise. If you listen, you do not have to invent anything.',
        },
      },
      {
        say: 'One more tool before we leave warm-ups: the pause. Silence is not empty. A pause before a line tells the audience you are thinking.',
        board: {
          title: 'The three habits of a present actor',
          lines: [
            'Breathe: low and easy, never held',
            'Look: really see your partner',
            'Pause: let it land before you speak',
          ],
        },
      },
      { say: 'Presence helps in real life too. In an interview, a hard talk or a first date, the person who is really listening is the one people remember.' },
      { say: 'Be patient with yourself. These are skills, like a layup or a guitar chord. Everyone feels awkward at first, and every actor you admire started there.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Next time you talk with someone, listen as if for the first time. Afterward, write what you noticed about their face or voice that you usually miss.',
          example: 'My friend said "I\'m fine," but her voice dropped on the last word. I usually just say "okay" and keep going.',
        },
      },
      {
        code: {
          title: 'Plan your own warm-up',
          kind: 'write',
          prompt: 'Write a warm-up of three or four steps you could do in two minutes before speaking or acting. Start each step with an action word, and include one breathing step.',
          starter: 'Warm up and get ready.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Includes a breathing step', uses: '\\b(breathe|breath|breathing|exhale|inhale)\\b', flags: 'i' },
            { name: 'Includes a body step (shake, roll, stretch, stand)', uses: '\\b(shake|roll|stretch|stand|loosen|relax|rotate)\\b', flags: 'i' },
          ],
          hints: [
            'Think body, breath and voice, in that order. Start each sentence with a verb like "Stand", "Roll", "Breathe" or "Hum".',
            'Try: "Stand with soft knees. Roll your shoulders and shake out your hands. Breathe in for four counts and out for six."',
          ],
          solution: 'Stand with your feet hip-width and your knees soft. Roll your shoulders and shake out your hands. Breathe in for four counts and out for six. Hum a low note, then say a tongue twister slowly.',
          review: 'Is it a short, practical warm-up covering body, breath and ideally voice, in steps that start with action words? It should be something a person could really do in about two minutes.',
          after: 'Good. Do that warm-up for real before your next speech, interview or rehearsal.',
        },
      },
    ],
    recap: [
      'Warm up body, breath and voice. Releasing tension comes first.',
      'Presence means your attention is here, with your partner, and not on yourself.',
      'Acting is reacting: listen as if for the first time and let what you hear change you.',
      'Repetition exercises build real listening. The feeling comes from your partner, not from a plan.',
    ],
    words: [
      { term: 'warm-up', means: 'physical and vocal exercises done before a rehearsal or performance' },
      { term: 'presence', means: 'being fully here, paying attention to the person and the moment' },
      { term: 'listening', means: 'taking in what a partner says and does and letting it change you' },
      { term: 'repetition exercise', means: 'a listening exercise where partners repeat a simple phrase, reacting to each other' },
      { term: 'tension', means: 'unneeded tightness in the body that blocks voice and feeling' },
    ],
    homework: {
      deed: 'Do a two-minute warm-up and one listening conversation',
      how: 'Do the five-step warm-up from the board before any conversation, call or meeting today. In one conversation, listen fully: no phone, no planning your reply. Afterward, write three sentences on what you heard that you might have missed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'thea102-2',
    title: 'Objectives, obstacles and tactics',
    minutes: 13,
    goals: [
      'State a character\'s objective as an action verb',
      'Name the obstacle that stands in the way and the stakes if it fails',
      'Change tactics when one does not work, as people do in real life',
    ],
    steps: [
      {
        say: 'Last time you learned to listen. Today you learn to want. A character who wants nothing is just a person standing on a stage.',
        board: {
          title: 'THEA 102 · Lesson 2: Objective, obstacle, tactics',
          lines: [
            'Objective: what I want from the other person',
            'Obstacle: what stands in my way',
            'Tactics: the things I try to get it',
            'Stakes: what happens if I fail',
          ],
        },
      },
      { say: 'The idea comes from Constantin Stanislavski, the Russian director you met in the history lesson. He asked actors one question: "What do I want?"' },
      { say: 'An objective is what your character wants from the other person in this scene. It is active and written as a verb: to convince, to comfort, to escape.' },
      {
        say: 'Compare a weak objective with a strong one. "To be sad" is a state, and you cannot do it. "To make Joe stay" is something you can try, and fail at.',
        board: {
          title: 'Weak and strong objectives',
          lines: [
            'Weak: "to be angry"  (a feeling, nothing to do)',
            'Strong: "to make him apologize"',
            'Weak: "to be nice"',
            'Strong: "to get her to forgive me"',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest objective for a character who wants her brother to come home for the holidays?',
          replies: [
            'To feel lonely',
            'To be a good sister',
            'To persuade him to come home',
            'To be in the kitchen',
          ],
          right: 2,
          why: '"To persuade him" is an action aimed at another person, and it can succeed or fail. Feeling lonely is a state, being good is vague, and being in the kitchen is only a location.',
        },
      },
      {
        check: {
          ask: 'Two characters both want the last seat on a lifeboat. In this scene, what is the obstacle for each?',
          replies: [
            'The ocean is cold',
            'The other character, who wants the same seat',
            'Neither has an obstacle',
            'The audience is watching',
          ],
          right: 1,
          why: 'Each person is the other\'s obstacle, because only one can have the seat. That conflict is what makes the scene work. The cold ocean is the setting, not the thing in the way of the want.',
        },
      },
      { say: 'Every good scene has an obstacle. Something or someone is in the way. If the character could just get what she wants, there would be no scene.' },
      { say: 'The obstacle can be the other person, who wants something else. Or a rule, a lie, a fear, or time running out. A bigger obstacle means more tension.' },
      {
        say: 'Put the three together and you have a scene. Here is a quick example you can copy down and use for any scene you ever work on.',
        board: {
          title: 'One scene, three parts',
          lines: [
            'Objective: to get my sister to lend me her car',
            'Obstacle: she needs it for work tonight',
            'Tactics: ask · charm · bargain · guilt-trip',
            'Stakes: my job interview tomorrow',
          ],
        },
      },
      { say: 'Stakes are what the character stands to lose. Asking to borrow a pen, the stakes are low. Asking for her father\'s forgiveness, they are high.' },
      {
        say: 'Now tactics. Tactics are the different things a person tries. If asking nicely fails, you might plead, joke, bargain, or threaten. Each one is a verb.',
        board: {
          title: 'Tactics: things I do to get it',
          lines: [
            'to charm · to plead · to tease · to bargain',
            'to flatter · to challenge · to scold · to dare',
            'One tactic fails, so try another',
            'The change in tactic is the drama',
          ],
        },
      },
      {
        lab: {
          title: 'Get the key',
          at: 0,
          intro: 'Come to the table. I have set a pretend key under my hand. Your objective is to get it from me. I will play the obstacle.',
          steps: [
            {
              do: 'Ask me politely: "Please, may I have the key?"',
              see: 'I fold my arms and say, "No." Politeness alone is not enough. Your first tactic has failed, and you feel the scene needing something more.',
            },
            {
              do: 'Switch to a new tactic: charm me',
              see: 'You smile and compliment my patience. I laugh, but I do not hand it over. You have changed tactics and the scene has moved. Your voice and body have changed too.',
            },
            {
              do: 'Try a stronger tactic: challenge me',
              see: 'You say, "You do not trust me, do you?" I stop smiling. Now the stakes are real, and the audience would be leaning in.',
            },
            {
              do: 'Name what you did',
              ask: 'What happened each time your tactic failed?',
              replies: [
                'You gave up your objective',
                'You kept the objective and chose a new tactic',
                'You stopped listening to me',
              ],
              right: 1,
              why: 'The objective stays the same while the tactics change. That is what makes a character persistent and believable, in a play and in life.',
            },
          ],
          record: 'In your own words: what was your objective, what was my obstacle, and what three tactics did you try?',
          after: 'You just played a scene with a want, an obstacle and changing tactics. That is the engine of acting.',
        },
      },
      { say: 'Stanislavski gave actors a question for situations far from their own: the "magic if". What would I do if I were in this situation?' },
      { say: 'It is not magic. You need not have lived the character\'s life. You imagine yourself in it with the same want, and your own truth does the work.' },
      { say: 'You already do this all day. You decide you want something, meet resistance, and try another way. Acting just makes it deliberate and visible.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are an objective, an obstacle and a tactic? Give one example from your own life.',
          look: ['objective', 'want', 'obstacle', 'tactic', 'verb'],
          model: 'An objective is what I want from someone, written as a verb, such as to get my sister to lend me her car. An obstacle is what is in the way, like her needing it. A tactic is what I try, like asking nicely, bargaining or teasing, and I change it when it fails.',
        },
      },
      {
        code: {
          title: 'Write an objective, an obstacle and two tactics',
          kind: 'write',
          prompt: 'Describe a small everyday scene in 3 or 4 sentences. State the objective with "wants to" and a verb, name the obstacle, and give two different tactics.',
          starter: 'He is sad and she is there.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'States an objective (wants to + verb)', uses: '\\bwants? to \\w+', flags: 'i' },
            { name: 'Names an obstacle', uses: '\\b(but|refuses?|will not|won[\'’]t|blocks?|stands in|in the way|obstacle)\\b', flags: 'i' },
            { name: 'Gives two tactics (then / next / when that fails)', uses: '\\b(then|next|when that fails|so (he|she|they|I) tries|instead)\\b', flags: 'i' },
          ],
          hints: [
            'Use this shape: "Ana wants to ..." then "But ..." then "First she ... Then she ...".',
            'Try: "Ana wants to borrow her sister\'s car. But her sister needs it tonight. First she asks nicely, then she offers to wash it."',
          ],
          solution: 'Ana wants to borrow her sister\'s car for the weekend. But her sister refuses, because she needs it for work. First Ana asks sweetly. Then she bargains by offering to wash the car and fill the tank.',
          review: 'Does it state a clear objective as an action, name a real obstacle, and show a change of tactic when the first one fails? It should be a small concrete scene, not a feeling.',
          after: 'That is how actors think about a scene. You could play that out right now.',
        },
      },
    ],
    recap: [
      'An objective is what a character wants from another person, written as an active verb.',
      'An obstacle is whatever stands in the way. The stakes are what happens if the character fails.',
      'Tactics are the different things a character tries; the objective stays when a tactic fails.',
      'The "magic if" asks what you would do if you were in the character\'s situation.',
    ],
    words: [
      { term: 'objective', means: 'what a character wants from another person in a scene, stated as a verb' },
      { term: 'obstacle', means: 'whatever stands in the way of the objective' },
      { term: 'tactic', means: 'an action a character tries in order to get the objective' },
      { term: 'stakes', means: 'what the character stands to gain or lose' },
      { term: 'magic if', means: 'Stanislavski\'s question: what would I do if I were in this situation?' },
    ],
    homework: {
      deed: 'Watch one movie scene and name objective, obstacle and tactics',
      how: 'Pick a short scene from a film or show you like. Watch it twice. Write one line each for what each character wants (as a verb), what is in the way, and two tactics each person tries. Notice the moment a tactic changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'thea102-3',
    title: 'Scene work with a partner',
    minutes: 13,
    goals: [
      'Break a scene into beats and know what changes at each turn',
      'Share the scene with your partner: give, take, and make eye contact',
      'Rehearse in steps from reading the script to playing it off book',
    ],
    steps: [
      {
        say: 'Now you bring a partner in. Scene work is where listening, wanting and tactics all happen at once. It is hard and it is where acting gets fun.',
        board: {
          title: 'THEA 102 · Lesson 3: Scene work',
          lines: [
            'Read the whole scene, then break it into beats',
            'Each beat: a change in objective or tactic',
            'Give and take with your partner',
            'Rehearse in steps; keep it alive',
          ],
        },
      },
      { say: 'Start by reading the whole scene aloud, two or three times, before you decide anything. Learn who each person is, what happens, and where it turns.' },
      { say: 'A beat is a small unit of action inside a scene. It ends when something changes: new information, a shift in tactic, or someone leaving.' },
      {
        say: 'Here is a short scene. Two roommates, Kim and Lee. Kim has eaten Lee\'s birthday cake. Look for where it turns.',
        board: {
          title: 'Scene: The Cake',
          lines: [
            'KIM: Hey! Happy birthday. Um, about the cake...',
            'LEE: (looking at the empty box) Where is it?',
            'KIM: I was going to replace it. Honestly!',
            'LEE: (a long pause) It was my grandmother\'s recipe.',
          ],
        },
      },
      { say: 'Beat one: Kim dodges with a cheerful hello. Beat two: Lee finds the empty box. The big turn is Lee\'s last line: Kim can no longer joke.' },
      {
        check: {
          ask: 'In "The Cake", where does the biggest turn, the start of a new beat, happen?',
          replies: [
            'When Kim says "Hey! Happy birthday"',
            'When Lee says it was his grandmother\'s recipe',
            'When Kim says "Um"',
          ],
          right: 1,
          why: 'Lee\'s last line reveals the stakes. The cake meant something, and Kim cannot joke any more. A beat ends where a character\'s objective or tactic must change.',
        },
      },
      {
        check: {
          ask: 'Mia says her lines well but stares at the floor the whole scene. What is the best note for her?',
          replies: [
            'Look at your partner; the scene lives between the two of you',
            'Speak louder',
            'Memorize faster',
            'Walk more',
          ],
          right: 0,
          why: 'Scene work is a live exchange. Eye contact lets you receive what your partner gives and respond truthfully. Volume and memorizing do not fix the missing connection.',
        },
      },
      { say: 'Now partnership. Good scene work is give and take. When your partner speaks, you receive. When you speak, you give. Both of you move the scene.' },
      {
        say: 'Three rules help beginners. Look at your partner, not at the floor. Do not plan your next line while they talk. And never "go through the motions".',
        board: {
          title: 'Scene partner rules',
          lines: [
            'Make eye contact; it is where the scene lives',
            'Listen first, answer second',
            'Do not act at the audience; act to your partner',
            'Share the stage: give focus, take focus',
          ],
        },
      },
      {
        lab: {
          title: 'Play "The Cake" with Marcus',
          at: 1,
          intro: 'Come to the wings. Marcus will play Lee, and you will be Kim. We will take the scene in three passes.',
          steps: [
            {
              do: 'Read it flat, together, standing apart',
              see: 'You read the lines without looking up. It sounds like two people reading a menu. Nothing is at stake, and the turn on Lee\'s last line is lost.',
            },
            {
              do: 'Decide objectives: Kim wants to be forgiven',
              see: 'Marcus decides Lee wants an honest apology. You keep your eyes on his. Kim\'s jokes now sound nervous, because they are really tactics to avoid the truth.',
            },
            {
              do: 'Play it again and listen on the last line',
              see: 'When Marcus says "It was my grandmother\'s recipe," he waits a beat. You let it land. Your face changes before you speak, and the room goes quiet.',
            },
            {
              do: 'Choose Kim\'s next move',
              ask: 'After that last line, what is the most believable new tactic for Kim?',
              replies: [
                'Drop the jokes and speak sincerely: "I am so sorry"',
                'Keep joking as if nothing happened',
                'Leave without a word',
              ],
              right: 0,
              why: 'The line changed the stakes, so a joking tactic would ignore what Kim just heard. Sincerity answers it. Leaving is possible, but a sincere apology best fits Kim\'s objective of being forgiven.',
            },
          ],
          record: 'In your own words: what changed in the scene after you listened to Lee\'s last line?',
          after: 'That is scene work: a want, a partner, a turn, and a real reaction at the turn.',
        },
      },
      { say: 'Practical point: always know where your scene partner will be. Blocking is the planned movement, and good partners keep it clear so no one is hidden.' },
      { say: 'Rehearsal goes in steps. First read with the book in hand. Then get on your feet with the script. Then work "off book", lines memorized.' },
      { say: 'Memorize by objective, not by rote. Learn what you want and why, and the words follow. Then run lines with someone who can read the cues.' },
      {
        say: 'Last tip: keep it alive. Do not repeat what you did last time. Let tonight\'s partner, and tonight\'s audience, change you a little.',
        board: {
          title: 'Rehearsal steps',
          lines: [
            '1. Read aloud, find the beats',
            '2. Choose an objective for each person',
            '3. On your feet, with the script',
            '4. Off book: lines memorized by objective',
            '5. Keep listening; keep it fresh',
          ],
        },
      },
      { say: 'Do not decide the whole performance at home. Prepare the want and the beats, then let your partner surprise you. A live scene lets both of you change.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a real argument or hard talk you have had. Where was the turn, the moment something changed? What was each person trying to get?',
          example: 'The turn was when my brother said "I was scared." Before that we were both trying to win. After, we were just talking.',
        },
      },
    ],
    recap: [
      'Read the whole scene first; then break it into beats, small units that end when something changes.',
      'Scene work is give and take: look at your partner, listen first, answer second.',
      'The turn of a scene changes the stakes, so the objective or tactic must change with it.',
      'Rehearse in steps: read, get on your feet, go off book, and keep it fresh.',
    ],
    words: [
      { term: 'beat', means: 'a small unit of action in a scene, ending when something changes' },
      { term: 'turn', means: 'the moment in a scene when something shifts and the characters must respond' },
      { term: 'scene partner', means: 'the actor you play opposite in a scene' },
      { term: 'give and take', means: 'sharing focus: one actor gives, the other receives, and then it swaps' },
      { term: 'off book', means: 'performing with the lines memorized, no script in hand' },
      { term: 'blocking', means: 'the planned movement and positions of actors on stage' },
    ],
    homework: {
      deed: 'Read a two-person scene aloud with a friend, twice',
      how: 'Find a short two-person scene (a school drama site or a play you like) and ask a friend to read it with you. First read it flat. Then decide what each person wants and read again, looking at each other. Mark the turn. Say what changed between the two readings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'thea102-4',
    title: 'Monologue and audition basics',
    minutes: 13,
    goals: [
      'Choose a monologue that fits you and tells a story',
      'Prepare it with an objective, a listener and a turn',
      'Walk through an audition from slating to leaving the room',
    ],
    steps: [
      {
        say: 'A monologue is one person speaking, with a listener real or imagined. It is also what most auditions ask for. Let us make yours strong.',
        board: {
          title: 'THEA 102 · Lesson 4: Monologue and audition',
          lines: [
            'Choose: a fit, a story, a want',
            'Prepare: objective, listener, turn',
            'Audition: slate, perform, leave well',
            'Auditions are conversations, not exams',
          ],
        },
      },
      { say: 'Choosing matters most. Pick a piece you understand and care about, with a character near your age. Do not choose what you think they want.' },
      { say: 'Most auditions ask for about one to two minutes, so check the length. That is roughly 150 to 300 words. Read it aloud with a timer.' },
      {
        say: 'Look for a monologue that has a story, a clear want, and a change, so you have somewhere to go. Avoid pieces that are only one long feeling.',
        board: {
          title: 'A good monologue has',
          lines: [
            'A character who wants something from someone',
            'A listener: someone you speak to, not the wall',
            'A turn: a moment when the thinking changes',
            'About 1 to 2 minutes spoken',
          ],
        },
      },
      {
        check: {
          ask: 'Sam found a monologue that is two pages of one character describing feeling sad. What is the biggest problem for an audition?',
          replies: [
            'It is too happy',
            'It has no clear want, listener or turn, so there is nothing to play',
            'It is too short',
            'It uses too many words he knows',
          ],
          right: 1,
          why: 'A piece that is one long feeling gives the actor nothing to do. A strong monologue has a want, a listener and a turn. The piece is not too happy, and the problem is not the vocabulary.',
        },
      },
      { say: 'Prepare it like a scene with one invisible partner. Pick a specific person, place them just beside the panel, and decide what you want from them.' },
      {
        check: {
          ask: 'Where should an actor look while performing an audition monologue to an imaginary listener?',
          replies: [
            'At the floor',
            'At the panel\'s faces the whole time',
            'At a spot just above or beside the panel, where the listener "stands"',
            'At the ceiling',
          ],
          right: 2,
          why: 'Putting the imaginary listener just off to the side keeps you speaking to a real person and keeps the panel from feeling stared at. The floor or ceiling disconnects you from the piece.',
        },
      },
      { say: 'Mark the turn, where the character realizes something or changes tactics. Let your voice, pace and body change there, so the piece has shape.' },
      { say: 'Auditions follow a pattern: check in, fill out a form, get called in, slate, perform, leave. A callback may follow. Knowing the steps calms nerves.' },
      {
        say: 'To slate is to say your name and the piece you will perform, looking at the panel. Keep it simple and warm, then take a breath before you begin.',
        board: {
          title: 'Audition steps',
          lines: [
            'Arrive early; bring a headshot and résumé if asked',
            'Slate: "Hi, I\'m ___. I\'ll be doing ___."',
            'Breathe, find your listener, begin',
            'Finish, hold a beat, say "Thank you", leave',
          ],
        },
      },
      {
        lab: {
          title: 'Audition in the light',
          at: 2,
          intro: 'Come up to the lighting gallery. Bea has put one lamp on a mark on stage. That spot is where you will stand to slate and perform.',
          steps: [
            {
              do: 'Step into the light and slate',
              see: 'You stand on the mark and say, "Hi, I am ___, and I will be doing a piece from ___." The light is warm and a little bright. It is easy to see only the first row.',
            },
            {
              do: 'Take a breath, find your listener, begin',
              see: 'You look slightly above the panel, as if the person you are talking to stood there. Your first line comes out slower and more steady than you expected.',
            },
            {
              do: 'Hit the turn, then finish and hold',
              see: 'At the turn your voice drops and your pace slows. You finish, hold one beat in silence, and say, "Thank you." Bea says that moment of stillness was the best part.',
            },
            {
              do: 'Make a mistake and recover',
              ask: 'You forget a line in the middle. What is the best choice?',
              replies: [
                'Stop and start over, apologizing',
                'Walk off the mark',
                'Take a breath, stay in character, and find the next thought',
              ],
              right: 2,
              why: 'Panels expect small slips. Staying calm and in the moment shows professionalism. Apologizing and starting over breaks the piece and makes the slip larger.',
            },
          ],
          record: 'In your own words: what did the light, the mark and the slate change about how you felt?',
          after: 'You just ran an audition from start to finish. The rest is practice.',
        },
      },
      {
        say: 'Last, a note on what to wear and bring. Keep it simple, comfortable and clean, and bring what was asked for. Nothing distracting.',
        board: {
          title: 'Audition checklist',
          lines: [
            'Two contrasting pieces, ready if asked',
            'Headshot and résumé (if the call asks for them)',
            'Comfortable clothes you can move in',
            'Water, a pencil, and arrive 15 minutes early',
          ],
        },
      },
      { say: 'Panels are people, and most of them want you to be good. They are looking for someone they would like to work with, not someone perfect.' },
      { say: 'Be kind to everyone you meet, including other actors waiting. Theater is a small world, and a good attitude is remembered.' },
      { say: 'Pair two contrasting pieces if you can, one serious and one light. A panel often asks for both, and the contrast shows your range.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write two sentences: one monologue or speech you could imagine performing, and what the speaker wants from the listener.',
          example: 'A speech where a daughter tells her father she is leaving. She wants him to say he is proud of her.',
        },
      },
      {
        code: {
          title: 'Write your slate and your monologue plan',
          kind: 'write',
          prompt: 'Write your audition slate as one sentence. Then, in two or three sentences, say who your character speaks to, what the character wants, and where the turn is.',
          starter: 'I will do a piece. It is about a person who is sad.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Slate names the piece ("I\'ll be doing" or "I will be doing")', uses: '\\b(I[\'’]ll|I will|I am going to) be (doing|performing|reading)\\b', flags: 'i' },
            { name: 'Says who the character speaks to or wants something from', uses: '\\b(speaks? to|talking to|wants? to|wants? (him|her|them)|listener)\\b', flags: 'i' },
            { name: 'Names the turn', uses: '\\b(turn|changes?|realizes?|realises?|shifts?)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence is the slate: "Hi, I\'m ___, and I\'ll be doing ___ from ___."',
            'Then add: who they speak to, what they want, and the moment it turns. Use the words "wants to" and "turn".',
          ],
          solution: 'Hi, I am Jordan, and I will be doing a monologue from a school play. The character speaks to her older brother and wants to convince him to stay. The turn comes when she realizes that begging will not work, and she speaks quietly instead.',
          review: 'Does it include a clear slate, a named listener and want, and a specific turn in the speech? The plan should sound playable, not just a mood.',
          after: 'Practice that out loud, standing, with a timer. That is a real audition plan.',
        },
      },
    ],
    recap: [
      'Choose a monologue that fits you, tells a story, and has a want, a listener and a turn.',
      'Prepare it like a scene: choose a specific listener, know what you want, and mark the turn.',
      'In the room, slate, take a breath, perform, hold a beat, say thank you and leave kindly.',
      'If you slip, stay calm and in character. Panels want to like you.',
    ],
    words: [
      { term: 'monologue', means: 'a long speech by one character, often to a listener' },
      { term: 'slate', means: 'to say your name and the piece you will perform at the start of an audition' },
      { term: 'headshot', means: 'a photo of an actor\'s face, handed in at auditions' },
      { term: 'résumé', means: 'a short list of an actor\'s training and past roles' },
      { term: 'panel', means: 'the group of people watching an audition' },
      { term: 'callback', means: 'a second audition for actors the panel wants to see again' },
    ],
    homework: {
      deed: 'Time and perform a 90-second monologue for one person',
      how: 'Choose a short monologue from a play or a school drama site. Read it aloud with a timer, then perform it once for a friend or a mirror. Slate first. Afterward write: where was the turn, and did you pause there? Try it again with that change.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'thea102-5',
    title: 'Raising the stakes: playable objectives',
    minutes: 12,
    goals: [
      'Rewrite a vague objective as an action you can play on a partner',
      'Name the stakes: what you lose if you fail',
      'Catch the common mistake of playing an emotion instead of an action',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the parts: objective, obstacle, tactics. Now you practice until they are automatic, on harder material.',
        board: {
          title: 'Lesson 5: Stakes and playable objectives',
          lines: [
            'An objective is a verb aimed at another person',
            'Stakes: what happens to me if I fail?',
            'Test: can my partner say yes or no?',
            'Do not play a feeling; play an action',
          ],
        },
      },
      { say: 'Last time you wrote objectives like "to get the key." That works, but a scene gets alive when something real is at risk. That risk is the stakes.' },
      { say: 'Let us rebuild one objective together. Start with a weak one: "I want to be sad." Say it out loud and notice there is nothing to do.' },
      {
        say: 'Here is the repair. We turn a feeling into an action, aim it at a person, and add what is at risk. Watch the three versions.',
        board: {
          title: 'From weak to strong',
          lines: [
            'Weak: I want to be sad.',
            'Better: I want Mom to notice I am upset.',
            'Strong: I want Mom to cancel the move.',
            'Stakes: if she does not, I lose my best friend.',
          ],
        },
      },
      { say: 'The strong version has a verb, a person and a result. Mom can say yes or no. And the stakes tell you why it matters, so your body cares.' },
      {
        check: {
          ask: 'Which objective is the most playable on a scene partner?',
          replies: [
            'I want to feel nervous',
            'I want my boss to give me Friday off',
            'I want to be a good person',
            'I want the scene to go well',
          ],
          right: 1,
          why: 'It has a verb, a person who can say yes or no, and a clear result. The others are feelings or hopes about yourself, so there is nothing to do to anyone.',
        },
      },
      {
        say: 'Here is a quick test for any objective. Ask: can my partner give it to me, or refuse? If they cannot, it is not an objective yet. It is a mood.',
        board: {
          title: 'The playability test',
          lines: [
            'Is there a verb? (get, stop, convince, win)',
            'Is there a person on the other end?',
            'Can that person say yes or no?',
            'If any answer is no, rewrite it',
          ],
        },
      },
      { say: 'Try it on your own day. "I want to get through this meeting" fails the test. "I want my manager to approve my plan" passes it.' },
      { say: 'Now stakes. Ask: what do I lose if I fail? Small stakes make a flat scene. High, personal stakes make the audience lean forward.' },
      { say: 'Be careful: high does not mean loud. A person asking quietly for a cancelled move can be more tense than someone who is shouting for it.' },
      {
        say: 'The big mistake is playing the emotion. Try to be angry and you push and fake it. Pursue your goal, get blocked, and anger shows up on its own.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Playing a feeling instead of an action',
            'An objective with no person in it',
            'Stakes too small to care about',
            'Pushing volume instead of pursuing the goal',
          ],
        },
      },
      {
        check: {
          ask: 'Sam says, "In this scene I am furious." What is the best note?',
          replies: [
            'Yell louder so it reads',
            'Pick an action: what does Sam want from the other person, and what is in the way?',
            'Make a mean face',
            'Skip the scene',
          ],
          right: 1,
          why: 'Fury is the result of wanting something and being blocked. Give Sam a want and an obstacle, and the feeling arrives honestly, without forcing.',
        },
      },
      { say: 'Time to play. Come to the wings. Marcus will read with you. You will ask for the same thing twice, and only the stakes will change.' },
      {
        lab: {
          title: 'Same words, different stakes',
          at: 1,
          intro: 'Marcus is in the wings with the prompt book. You will ask him, "Can you cover my shift Friday?" Try it two ways and notice the difference.',
          steps: [
            {
              do: 'Ask lightly: "Can you cover my shift Friday?"',
              see: 'Marcus shrugs: "Maybe. I will check." It is polite and flat. Nothing is at risk, so nothing happens between you.',
            },
            {
              do: 'Set stakes first: your sister gets married Friday',
              see: 'You say the same words, but now you lean in and slow down. Marcus looks up. He can tell this matters, and he answers more carefully.',
            },
            {
              do: 'Notice what changed',
              ask: 'What changed between the two asks?',
              replies: [
                'The words changed',
                'The stakes changed, so the pursuit changed',
                'You spoke much louder',
              ],
              right: 1,
              why: 'The words stayed the same. Knowing what you lose made you pursue harder, and that made the moment real. Stakes change behavior without any extra acting.',
            },
            {
              do: 'Try a third way: ask with high stakes, but quietly',
              see: 'You keep the stakes and drop the volume. Marcus leans in to hear you. The quiet feels more urgent than shouting would.',
            },
          ],
          record: 'In your own words: what did you do differently when you knew what was at stake?',
          after: 'That is the whole trick. Real stakes create real pursuit, and you never had to fake a thing.',
        },
      },
      { say: 'Notice you did not decide how to feel. You decided what you wanted and what it cost you to lose, and your body followed.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of one request you made this week. Write it as an objective with a verb and a person, then add the stakes.',
          example: 'I wanted my roommate to move her bike. If she did not, I would be late for class again.',
        },
      },
      {
        code: {
          title: 'Repair three weak objectives',
          kind: 'write',
          prompt: 'Rewrite this weak objective three ways, each a different scene: "I want to be happy." Each must say who you want something from and what you want them to do, starting with "I want".',
          starter: 'I want to be happy.',
          tests: [
            { name: 'Three sentences', sentences: [3, 3] },
            { name: 'Each starts with "I want"', count: '(^|[.!?]\\s+)I want', min: 3 },
            { name: 'Names the other person or "to" an action', count: '\\b(to|my|her|him|them)\\b', min: 4 },
          ],
          hints: [
            'Pick a person: a friend, a boss, a parent. Then pick something they can give or refuse.',
            'Try: "I want my boss to say yes to a raise. I want my friend to forgive me. I want my coach to put me in the game."',
          ],
          solution: 'I want my boss to say yes to a raise. I want my friend to forgive me for missing her party. I want my coach to put me in the game.',
          review: 'Is each one a want aimed at a particular person, with a result that person can give or refuse? None should be only a feeling.',
          after: 'Good. Those three you can play tomorrow. Keep that "can they say no?" test in your pocket.',
        },
      },
    ],
    recap: [
      'A playable objective is a verb aimed at another person, who can say yes or no.',
      'Stakes are what you lose if you fail. Real stakes drive real pursuit.',
      'Play an action, never a feeling. The feeling shows up when you are blocked.',
      'High stakes do not need volume. Quiet and urgent can be stronger than loud.',
    ],
    words: [
      { term: 'stakes', means: 'what a character stands to lose if they do not get what they want' },
      { term: 'playable', means: 'something you can actually do to a scene partner' },
      { term: 'action', means: 'a verb a character does to change another person' },
      { term: 'pursuit', means: 'the active, ongoing effort to get what you want' },
    ],
    homework: {
      deed: 'Write five objectives from real life and test each one',
      how: '1. Think of five things you asked for or wanted from someone this week. 2. Write each as "I want [person] to [result]". 3. Beside each, write the stakes: what you lost if it failed. 4. Cross out any a person could not say yes or no to, and rewrite it. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'thea102-6',
    title: 'Reading a script like an actor',
    minutes: 12,
    goals: [
      'Pull the given circumstances out of a short scene',
      'Mark where the beats change and why',
      'Check your own reading against what the text actually says',
    ],
    steps: [
      {
        say: 'Before you rehearse, you read. An actor reads like a detective, looking for clues about who, where and what is at stake.',
        board: {
          title: 'Lesson 6: Script analysis',
          lines: [
            'Given circumstances: who, where, when, what just happened',
            'Find the want in the first few lines',
            'Mark the beats: where something changes',
            'Check each choice against the text',
          ],
        },
      },
      { say: 'The facts that are true in the scene are its given circumstances. They are the rules of its world. You cannot change them, but you can use them.' },
      { say: 'Good actors write these facts down. It feels like homework, but it saves you from guessing in the middle of a scene.' },
      {
        say: 'Here is the short list. Ask these five questions of any scene you are given, and write the answers in the margin.',
        board: {
          title: 'The five questions',
          lines: [
            'Who am I? Who am I talking to?',
            'Where are we? What is the time and weather?',
            'What just happened before the scene starts?',
            'What do I want right now?',
            'What is in my way?',
          ],
        },
      },
      { say: 'Let us practice on a tiny scene. Two coworkers. Priya is leaving early to catch a flight, and Ben is holding the keys to the office. Read it once.' },
      {
        say: 'Look for the clues. Words like "again" and "last time" tell you the history. A line that changes the subject tells you a beat has turned.',
        board: {
          title: 'Scene: The Keys',
          lines: [
            'PRIYA: I need those keys. My flight leaves at six.',
            'BEN: You said that last time. Then you stayed.',
            'PRIYA: This time I have a ticket. Look.',
            'BEN: (reading it) Fine. But you lock up Monday.',
          ],
        },
      },
      {
        check: {
          ask: 'In "The Keys," what does the line "You said that last time" tell the actor playing Ben?',
          replies: [
            'It is a rule about airports',
            'There is history: Priya has broken her word before',
            'Ben is the boss',
            'The scene is set at night',
          ],
          right: 1,
          why: 'The words "last time" are a clue about what happened before the scene. Ben does not trust her, and that shapes how he plays every line.',
        },
      },
      { say: 'Now beats. Priya starts by demanding. Ben pushes back with the history. She changes tactic and shows the ticket. Ben gives in. That is three beats.' },
      { say: 'Mark each beat with a short label, like "demand," "doubt," "proof," "give in." Labels are verbs, so you can play them.' },
      {
        check: {
          ask: 'Where does the biggest change in "The Keys" happen?',
          replies: [
            'When Priya says "I need those keys"',
            'When Priya shows the ticket and Ben reads it',
            'When Ben says "Fine"',
            'At the very first word',
          ],
          right: 1,
          why: 'Showing the ticket is a new tactic, and it works. Ben moves from refusing to reading. The next line is the result of that change.',
        },
      },
      { say: 'A common mistake is deciding how a character feels before you read the whole scene. Read to the end first. The last line often explains the first.' },
      { say: 'Another mistake is inventing facts that fight the text. If the script says she has a ticket, do not decide she is lying unless the lines support it.' },
      {
        say: 'You can add choices the text does not forbid. For example, you decide Ben is tired. That fits. Always ask: does the script allow it?',
        board: {
          title: 'Check your own reading',
          lines: [
            'Can I point to the line that supports this choice?',
            'Does it fight anything the script says?',
            'Does it give me something to play?',
            'If not, choose again',
          ],
        },
      },
      { say: 'Let us do one on a different scene. Come to the table. Together we will pull the facts and the beats out of a fresh page.' },
      {
        lab: {
          title: 'Mark up a scene',
          at: 0,
          intro: 'On the table is a marked-up page of a scene between a customer and a clerk. I want you to find the clues, as a detective would.',
          steps: [
            {
              do: 'Underline every fact you can prove from the lines',
              see: 'You find three: it is closing time, the receipt is missing, and the clerk has helped this customer before. Each one is a given circumstance.',
            },
            {
              do: 'Find the clerk\'s want in the first two lines',
              ask: 'The clerk says, "We close in five minutes." What does the clerk want?',
              replies: [
                'To get the customer to leave soon',
                'To sell more items',
                'To make a new friend',
              ],
              right: 0,
              why: 'The clerk is aiming the line at the customer. It is a clue to the want: to wrap up and get out on time. Notice it is a result the customer can give or refuse.',
            },
            {
              do: 'Mark the beat where the customer starts to plead',
              see: 'The customer drops the angry tone and says "Please, it is my daughter\'s gift." The beat turns here, from demanding to begging. The clerk\'s objective now has an obstacle.',
            },
          ],
          record: 'In your own words: which clue was easiest to miss on the first read?',
          after: 'Good detective work. Every scene hides its clues, and the actor who finds them has something real to play.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick any short scene you know, from a play, show or film. Write its given circumstances in your own words, in three lines.',
          example: 'Two sisters, a kitchen, the night before a funeral. One just found their father\'s letter and has not shown the other.',
        },
      },
      {
        code: {
          title: 'The five questions',
          kind: 'write',
          prompt: 'Using "The Keys" above, answer these in about four sentences: who Priya is talking to, where they are, what she wants, and what is in her way.',
          starter: 'Priya is in a scene.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Names Ben', uses: '\\bBen\\b' },
            { name: 'Names what Priya wants (keys)', uses: '\\bkeys?\\b', flags: 'i' },
            { name: 'Names an obstacle', uses: '\\b(obstacle|in her way|blocks?|refuses?|doubts?|distrust|last time)\\b', flags: 'i' },
          ],
          hints: [
            'Answer each question in its own sentence: who, where, want, obstacle.',
            'Try: "Priya is talking to Ben. They are at the office. She wants the keys. Ben is in her way because she broke her word last time."',
          ],
          solution: 'Priya is talking to Ben, a coworker who holds the keys. They are at the office, and her flight leaves at six. She wants the keys so she can leave on time. Ben is in her way because she said she would leave last time and then stayed.',
          review: 'Does it answer who, where, want and obstacle using facts from the scene? Choices should be supported by the lines.',
          after: 'Good. That page of answers is your road map. Keep one for every scene.',
        },
      },
    ],
    recap: [
      'Read like a detective: find the given circumstances, the facts you cannot change.',
      'Ask the five questions of every scene: who, where, what just happened, want, obstacle.',
      'Mark beats with verb labels where the tactic or the situation changes.',
      'Check every choice against the text. Support it with a line, or choose again.',
    ],
    words: [
      { term: 'given circumstances', means: 'the facts of the scene that are true: who, where, when and what came before' },
      { term: 'beat', means: 'a small unit of action that ends when something changes' },
      { term: 'subtext', means: 'what a character really means beneath the words they say' },
      { term: 'clue', means: 'a line or detail in the script that tells the actor something about the scene' },
    ],
    homework: {
      deed: 'Mark up a scene with the five questions and three beats',
      how: '1. Find a short scene (one to two pages) from a play. Public-domain scripts are free online. 2. Print or copy it. 3. In the margin, answer the five questions. 4. Mark each beat with a verb label. 5. Underline one line that supports your biggest choice. Keep the page.',
      link: 'https://www.gutenberg.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'thea102-7',
    title: 'Learning lines and rehearsing alone',
    minutes: 11,
    goals: [
      'Memorize a short speech by meaning, not by rote',
      'Run lines with a partner, using the right kind of help',
      'Plan a short rehearsal schedule that fits a busy week',
    ],
    steps: [
      {
        say: 'Today is practical: how to learn lines and how to rehearse without a director. These habits save hours, and they work for any speech you must give.',
        board: {
          title: 'Lesson 7: Lines and solo rehearsal',
          lines: [
            'Learn the thought, then the words',
            'Short, spaced sessions beat one long night',
            'Run lines on your feet, not just in your head',
            'Ask a partner to give cues, not to correct tone',
          ],
        },
      },
      { say: 'Most beginners learn lines by staring at the page. Rereading feels like learning, but it is mostly recognizing. Recalling is the real skill.' },
      {
        say: 'Here is a method that works. First, understand every line: why does my character say this, and what do I want right then? Lines stick to meaning.',
        board: {
          title: 'A line-learning routine',
          lines: [
            '1. Read the speech aloud for meaning',
            '2. Say each thought in your own words',
            '3. Cover the page; say it; check; repeat',
            '4. Add movement: walk, sit, stand',
            '5. Sleep on it and say it cold next day',
          ],
        },
      },
      { say: 'Step three is the key. Covering the page and trying to say it forces your memory to pull the words out. That effort is what builds the memory.' },
      { say: 'Step five is not a joke. Sleep helps you remember. Two short sessions on two days beat one long session the night before.' },
      {
        check: {
          ask: 'Which plan is best for learning a one-minute speech in a busy week?',
          replies: [
            'Read it ten times on the last night',
            'Ten minutes on each of four days: understand, cover and say, then say it cold',
            'Skip learning it and read it from the page',
            'Learn only the first line',
          ],
          right: 1,
          why: 'Short, spaced sessions that include active recall build memory best. Reading over and over feels productive but mostly trains recognition, not recall.',
        },
      },
      {
        say: 'Do not memorize a tone. If you copy how you said a line yesterday, you will sound flat today. Learn the words and the want, and let delivery change.',
        board: {
          title: 'Words, want, delivery',
          lines: [
            'Memorize: the words and the want behind them',
            'Do not memorize: a tone, a face or a gesture',
            'Let your partner and the room change the delivery',
            'The want stays; the sound is new every time',
          ],
        },
      },
      { say: 'This is why a line can feel brand new on the hundredth night. The words never change, but the person across from you does.' },
      {
        say: 'Now running lines with a partner. Be clear about what you want from them. The most helpful job is giving cues and saying "line" when you stall.',
        board: {
          title: 'Running lines with a partner',
          lines: [
            'Tell them: read the other lines, nothing else',
            'If stuck, say "line" and they give you the next words',
            'No acting advice during a run; save it for after',
            'Do one run slow, one run at speed',
          ],
        },
      },
      {
        check: {
          ask: 'Your partner keeps stopping to say "try it sadder." What should you do?',
          replies: [
            'Do what they say each time',
            'Ask them to just cue lines and take notes for the end',
            'Quit the rehearsal',
            'Memorize their tone',
          ],
          right: 1,
          why: 'Running lines is for memory. Notes come after the run so the flow is not broken. Ask kindly for what helps: cues now, thoughts later.',
        },
      },
      { say: 'Rehearsing alone has a trap: only saying the words in your head. Say them aloud, standing up. Your mouth and body must learn them too.' },
      { say: 'A phone is a good rehearsal partner. Record yourself, then listen with a pencil. Listen for rushing, mumbling and lines that sound memorized.' },
      { say: 'Keep each rehearsal short and ask one question of it, such as "Do I know the middle?" A clear question keeps you from drifting.' },
      { say: 'Let us practice the cover-and-say step right now. Come to the wings. Marcus will hold the script and give you cues.' },
      {
        lab: {
          title: 'Cover and say with Marcus',
          at: 1,
          intro: 'Marcus has the script and a pencil. Say the speech once, covered, and he will mark where you stalled.',
          steps: [
            {
              do: 'Say the four-line speech with the page covered',
              see: 'You get the first two lines easily, then stall on the third. Marcus quietly marks it with a small dot in the margin. He says nothing.',
            },
            {
              do: 'Ask for the line, then say it again',
              see: 'Marcus gives you the first three words. You continue to the end. The stall point is now clear: the third line follows a change of thought.',
            },
            {
              do: 'Understand the stall',
              ask: 'Why did you probably stall at the third line?',
              replies: [
                'You learned the words but not the change of thought there',
                'You were too quiet',
                'The page was too small',
              ],
              right: 0,
              why: 'Stalls usually happen at a turn, where the character\'s thought shifts. Learn the reason for the change, and the words come with it.',
            },
            {
              do: 'Say it once more while walking across the stage',
              see: 'Walking makes the speech flow. It goes cleaner the third time and the stall point is gone. Marcus gives you a nod.',
            },
          ],
          record: 'In your own words: where did you stall, and what was the thought behind that line?',
          after: 'Do that loop at home: say, mark, understand, say again. A week of that beats a month of staring.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own line-learning plan for a speech you have coming up: how many days, how many minutes, and when you will say it cold.',
          example: 'Four days, ten minutes after lunch. Day one: understand. Day two: cover and say. Day three: with movement. Day four: say it cold.',
        },
      },
      {
        code: {
          title: 'Write a four-day rehearsal plan',
          kind: 'write',
          prompt: 'Write a rehearsal plan for a one-minute speech on four days. Use the words Day 1, Day 2, Day 3 and Day 4, and include one step where you cover the page and say it aloud.',
          starter: 'I will practice.',
          tests: [
            { name: 'Mentions Day 1 to Day 4', count: '\\bDay [1-4]\\b', min: 4 },
            { name: 'Includes covering the page', uses: '\\b(cover|covered|covering)\\b', flags: 'i' },
            { name: 'Says it aloud', uses: '\\b(aloud|out loud)\\b', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
          ],
          hints: [
            'Give each day one job: understand, cover and say, add movement, say it cold.',
            'Try: "Day 1: read it aloud and say each thought in my own words. Day 2: cover the page and say it aloud..."',
          ],
          solution: 'Day 1: read the speech aloud and put each thought in my own words. Day 2: cover the page and say it aloud, then check the words I missed. Day 3: say it aloud while walking and record it on my phone. Day 4: say it cold in the morning, then once more for a friend.',
          review: 'Is it a realistic, spaced plan across four days with a cover-and-say step and speaking aloud? Each day should have its own simple job.',
          after: 'That is a plan you can really follow. Put it on your calendar now.',
        },
      },
    ],
    recap: [
      'Learn the meaning and the want first; words stick to meaning.',
      'Cover the page and say it: recall builds memory, rereading mostly does not.',
      'Short sessions over several days, with sleep between, beat a single long night.',
      'Run lines aloud and on your feet; ask partners for cues, with notes saved for the end.',
    ],
    words: [
      { term: 'recall', means: 'pulling words out of memory without looking, which is what builds memory' },
      { term: 'cue', means: 'the last words of the other actor\'s line, which signal you to speak' },
      { term: 'run lines', means: 'to say the lines of a scene aloud, usually with a partner' },
      { term: 'line', means: 'what an actor says when they stall and need the next words' },
    ],
    homework: {
      deed: 'Learn a 60-second speech over four short sessions',
      how: '1. Choose a speech of about 100 to 150 words: a monologue, a poem or a toast you will give. 2. Plan four sessions of 10 minutes on four days. 3. Do the five-step routine from the board. 4. On day four say it cold and record it on your phone. 5. Note where you stalled.',
      link: 'https://www.gutenberg.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'thea102-8',
    title: 'Notes, adjustments and honest self-review',
    minutes: 11,
    goals: [
      'Take a director\'s note and turn it into something you can play',
      'Review your own recorded work without cruelty or flattery',
      'Make one change at a time and check that it worked',
    ],
    steps: [
      {
        say: 'Acting is rewriting with your whole body. You try, get feedback, and adjust. Today you practice that loop, the habit that makes people improve.',
        board: {
          title: 'Lesson 8: Notes and adjustments',
          lines: [
            'A note is information, not an attack',
            'Translate a note into an action to play',
            'Change one thing at a time',
            'Check: did the scene get clearer?',
          ],
        },
      },
      { say: 'Directors give notes after a run, like "more energy" or "I did not believe you." These describe results. Your job is to find the action behind them.' },
      {
        say: 'Here are three common notes and the playable fix. Notice the fix always goes back to objective, obstacle or listening.',
        board: {
          title: 'Turning notes into actions',
          lines: [
            '"More energy" -> raise the stakes; pursue harder',
            '"I did not believe you" -> be specific; who, what for?',
            '"You are rushing" -> breathe; let the line land',
            '"Too much" -> do less; trust the want',
          ],
        },
      },
      { say: 'The first rule of taking a note: say "thank you" and write it down. Do not explain or argue in the moment. You may ask a question to understand.' },
      { say: 'A good question is "Do you want it bigger or more urgent?" These sound similar but they are different adjustments. Asking gets you the right fix.' },
      {
        check: {
          ask: 'The director says, "I did not believe you." What is the best first move?',
          replies: [
            'Say you did believe yourself',
            'Ask what moment, then check the objective and the stakes there',
            'Speak louder in every line',
            'Skip the scene next time',
          ],
          right: 1,
          why: 'Find the exact moment, then ask whether you were pursuing a specific want. Disbelief usually means a general or empty choice, not too little volume.',
        },
      },
      { say: 'Try the note for real before you judge it. A change that feels odd the first time often reads well from the seats.' },
      { say: 'Make one change at a time. If you change your objective, your pace and your voice all at once, you will not know which one helped.' },
      { say: 'Now self-review. Recording yourself is the best tool you own. The skill is watching it like a fair coach: kind and exact.' },
      {
        say: 'Use a simple form for self-review. Name one thing that worked, one moment that was unclear, and one change to try next.',
        board: {
          title: 'Fair self-review',
          lines: [
            'One thing that worked (be specific)',
            'One moment that was unclear (give the time)',
            'One change to try next (an action)',
            'Avoid: "I was terrible" or "I was perfect"',
          ],
        },
      },
      {
        check: {
          ask: 'After watching her tape, Lena writes, "I was awful." What is a more useful review?',
          replies: [
            'Delete the tape',
            '"At 0:20 I looked away; I will keep my eyes on my partner in that line"',
            '"I was great, no changes"',
            '"Everyone else is better"',
          ],
          right: 1,
          why: 'A useful review names a moment and a change. Harsh or glowing words give you nothing to do. A specific note on one moment leads straight to a better take.',
        },
      },
      {
        say: 'Notice that the kind notes and the exact notes are the same notes. Being fair to yourself is what makes the review useful.',
        board: {
          title: 'The adjustment loop',
          lines: [
            '1. Try it (record it if you can)',
            '2. Review: worked / unclear / change',
            '3. Make one change',
            '4. Try again and compare',
          ],
        },
      },
      { say: 'Loops like this are how every skill improves, from free throws to spreadsheets. Acting simply makes the loop visible and a little fun.' },
      { say: 'Let us try the loop. Go to the lighting gallery. Bea has a monitor that plays back your take, and she will help you note what you see.' },
      {
        lab: {
          title: 'Review a take with Bea',
          at: 2,
          intro: 'Bea has the monitor on. She will play your 30-second take. Watch it once for fun, then once with a pencil.',
          steps: [
            {
              do: 'Watch the take once with no notes',
              see: 'You see yourself blink a lot and rush the end. Your first feeling is embarrassment, which is normal. Bea says everyone has that reaction.',
            },
            {
              do: 'Watch again and note one moment that worked',
              see: 'At the pause before your second line, your face changed and the thought was clear. You write down "pause before line two worked."',
            },
            {
              do: 'Choose one change to try next',
              ask: 'You noticed you rushed the last line. Which change is best?',
              replies: [
                'Breathe before the last line and let the thought land',
                'Fix your voice, pace, posture and eyebrows all at once',
                'Cut the last line',
              ],
              right: 0,
              why: 'One clear action tied to one moment is easy to test. Many changes at once hide what worked, and cutting the line avoids the problem.',
            },
          ],
          record: 'In your own words: what did you see on the tape that you could not feel while you were acting?',
          after: 'That is the loop: try, review, one change, try again. Do it a few times and you will see real progress.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the most useful note anyone has given you, on anything. Then write the action that note asks you to take.',
          example: 'A coach said I rushed my serve. The action: take one breath and bounce the ball twice before I toss.',
        },
      },
      {
        code: {
          title: 'Write a fair self-review',
          kind: 'write',
          prompt: 'Write a three-part review of any recent performance, speech or presentation of yours: one thing that worked, one moment that was unclear, and one change to try. Use those three labels.',
          starter: 'It was fine.',
          tests: [
            { name: 'Has "Worked:"', uses: 'worked\\s*:', flags: 'i' },
            { name: 'Has "Unclear:"', uses: 'unclear\\s*:', flags: 'i' },
            { name: 'Has "Change:"', uses: 'change\\s*:', flags: 'i' },
            { name: 'Avoids harsh words', lacks: '\\b(terrible|awful|worst|stupid|perfect)\\b', flags: 'i' },
          ],
          hints: [
            'Write three short lines, one for each label. Name a specific moment in each.',
            'Try: "Worked: I paused before my main point. Unclear: the middle, where I read my notes. Change: look up at the start of each point."',
          ],
          solution: 'Worked: I paused before my main point and people leaned in. Unclear: the middle, where I read straight from my notes. Change: look up at the start of each point and say it from memory.',
          review: 'Is each part specific, fair and tied to a moment? The change should be one action, not a general promise to do better.',
          after: 'Good. A fair review, written down, is a coach that goes with you everywhere.',
        },
      },
    ],
    recap: [
      'A note is information. Say thank you, write it down, and find the action behind it.',
      'Ask a clarifying question when two fixes sound alike: bigger or more urgent?',
      'Change one thing at a time, so you can tell what helped.',
      'Review your own work like a fair coach: one thing that worked, one unclear moment, one change.',
    ],
    words: [
      { term: 'note', means: 'feedback a director gives an actor after a run' },
      { term: 'adjustment', means: 'a change an actor makes in response to a note' },
      { term: 'self-review', means: 'watching or listening to your own work in order to improve it' },
      { term: 'take', means: 'one recorded attempt at a scene or speech' },
    ],
    homework: {
      deed: 'Record a 30-second speech, review it, change one thing, redo it',
      how: '1. With your phone, record yourself saying any 30 to 60 seconds you know: your speech from last lesson works. 2. Watch it twice, once for fun and once with a pencil. 3. Write one thing that worked, one unclear moment with its time, and one change. 4. Record again with only that change. 5. Compare the two takes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'thea102-9',
    title: 'The audition packet: headshot, résumé, email',
    minutes: 12,
    goals: [
      'Build the three pieces of an audition packet: headshot, résumé and email',
      'Write an honest one-page acting résumé when you have little experience',
      'Answer a casting notice the way a working actor does',
    ],
    steps: [
      {
        say: 'Unit three is the job. Today the case is simple: a community theater posts a casting notice, and you want to be considered. What do you actually send?',
        board: {
          title: 'Lesson 9: The audition packet',
          lines: [
            'Headshot: a clear, honest photo of your face',
            'Résumé: one page, true, easy to scan',
            'Email: short, polite, with what they asked for',
            'Read the notice twice before you write',
          ],
        },
      },
      { say: 'Start with the casting notice itself. It is a set of instructions, like a job posting. Directors notice who follows them and who does not.' },
      {
        say: 'Here is a typical notice. Find what you must send, when, and what dates you must be free for.',
        board: {
          title: 'Sample casting notice',
          lines: [
            'Town Players: "Our Town" (ages 16 and up)',
            'Auditions: Sat, March 8, 10 a.m. to 1 p.m.',
            'Prepare a one-minute monologue; bring a résumé',
            'Rehearsals Tue/Thu 7 to 9 p.m.; show May 2 to 4',
            'Email your availability to casting@townplayers.example',
          ],
        },
      },
      { say: 'Notice the details: an audition window, a one-minute limit, rehearsal nights and three performances. Your email should answer every one.' },
      {
        check: {
          ask: 'The notice asks for a one-minute monologue. You have a three-minute favorite. What do you do?',
          replies: [
            'Perform all three minutes anyway',
            'Choose or cut a piece that runs about one minute, and time it',
            'Perform only the first line',
            'Ask them to extend the audition',
          ],
          right: 1,
          why: 'Honoring the time limit shows you can follow directions and respect everyone\'s schedule. A panel may stop an overlong piece, so cut it yourself and time it aloud.',
        },
      },
      {
        say: 'Now the headshot: a photo that looks like you on a good day. For a community show a clear phone photo is fine.',
        board: {
          title: 'A good phone headshot',
          lines: [
            'Soft daylight; a window in front of you',
            'Plain background, no clutter',
            'Shoulders up, eyes on the lens',
            'No filters; it should look like you',
          ],
        },
      },
      { say: 'Crop from the shoulders up, look into the lens, and wear something simple. The goal is that you recognize the person at the door from the photo.' },
      { say: 'Next, the résumé. One page. Put your name and contact at the top, then roles, training, and skills. List the newest first, and never invent anything.' },
      {
        say: 'If you have no roles yet, that is normal. Lead with training, such as this class, and add school or church or club performances, and real skills.',
        board: {
          title: 'A first acting résumé',
          lines: [
            'Name, phone, email, height optional',
            'Training: Acting I, Highstrand Commons',
            'Experience: school play, club skit, speeches',
            'Special skills: guitar, a language, juggling',
            'Keep it to one page, in a plain font',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs on an honest first résumé?',
          replies: [
            'Lead role, national tour',
            'Acting I coursework; Narrator, school assembly skit',
            'Trained with a famous director',
            'Fluent in six languages, if you are not',
          ],
          right: 1,
          why: 'True, small credits are fine and expected at the start. Invented credits are easy to check, and getting caught costs you far more than a short résumé does.',
        },
      },
      { say: 'Then the email. It is a short business message: who you are, what you are applying for, what is attached, and your availability.' },
      { say: 'Be wary of scams. A real casting call does not charge you to audition. Never pay to be seen, and keep your home address private.' },
      { say: 'In the U.S., stage actors may join Actors\' Equity and screen actors SAG-AFTRA. Community theater is usually open to anyone, no union needed.' },
      { say: 'Let us look at a real packet. Come to the table. I have a résumé there with problems in it. Fix it the way a casting director would.' },
      {
        lab: {
          title: 'Fix the résumé',
          at: 0,
          intro: 'This résumé is two pages long, has a joke email address and lists a role the actor never played. Let us repair it.',
          steps: [
            {
              do: 'Read the first page and mark what a director cannot use',
              see: 'You circle a long paragraph about hobbies, a photo of a pet and an email address that is a joke. A director scans for roles, training and a way to reach you.',
            },
            {
              do: 'Check the claim "Lead, Hamlet, Royal Theatre"',
              ask: 'The actor was never in that show. What should be done with that line?',
              replies: [
                'Keep it; no one will check',
                'Remove it and list only roles actually played',
                'Change Hamlet to a smaller show',
              ],
              right: 1,
              why: 'Directors know each other and call each other. A false credit can end an audition and a reputation. Short and true always beats long and invented.',
            },
            {
              do: 'Cut it to one page and use a plain email address',
              see: 'With the hobbies, the pet photo and the false line gone, the page is clean: name, contact, training, two roles, three skills. It takes five seconds to scan.',
            },
          ],
          record: 'In your own words: what makes a résumé easy for a busy director to use?',
          after: 'Short, true and clear. That is a professional résumé at any level.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the true items you could put on a first acting résumé: training, any performing, speeches, and special skills.',
          example: 'Training: Acting I. Experience: toast at my sister\'s wedding, school choir. Skills: guitar, a little Spanish.',
        },
      },
      {
        code: {
          title: 'Write the audition email',
          kind: 'write',
          prompt: 'Write a short email answering the Town Players notice. Include a greeting, who you are, the audition you want, that your résumé is attached, and that you are free Tuesday and Thursday evenings.',
          starter: 'Hi, I want to audition.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Starts with a greeting', uses: '^\\s*(Hello|Hi|Dear)\\b', flags: 'i' },
            { name: 'Mentions the résumé attached', uses: '\\b(r[ée]sum[ée]|attached)\\b', flags: 'i' },
            { name: 'Mentions Tuesday', uses: 'Tuesday', flags: 'i' },
            { name: 'Mentions Thursday', uses: 'Thursday', flags: 'i' },
            { name: 'Mentions Our Town or the audition', uses: '\\b(Our Town|audition)\\b', flags: 'i' },
          ],
          hints: [
            'Greeting, who you are, what you want, what is attached, when you are free, thank you.',
            'Try: "Hello, my name is Sam Lee and I would like to audition for Our Town on March 8. My résumé is attached..."',
          ],
          solution: 'Hello, my name is Sam Lee, and I would like to audition for Our Town on March 8. My résumé and headshot are attached. I am free for rehearsals on Tuesday and Thursday evenings and for all three performances in May. Thank you for your time, and I look forward to meeting you.',
          review: 'Is it short, polite and complete? It should answer what the notice asked: the audition, the attachments and the availability.',
          after: 'That is a real packet email. Always reread the notice before sending.',
        },
      },
    ],
    recap: [
      'A casting notice is a set of instructions. Follow every one, including time limits.',
      'A headshot is a clear, honest, simple photo of your face; a phone and daylight will do.',
      'A first résumé is one page, true, and leads with training if you have few roles.',
      'The email is short and answers what was asked. Real casting calls never charge to audition.',
    ],
    words: [
      { term: 'casting notice', means: 'a posted call that says what show, what dates and what to send' },
      { term: 'headshot', means: 'a clear photo of an actor\'s face, used by casting directors' },
      { term: 'résumé', means: 'a one-page list of an actor\'s training, roles and skills' },
      { term: 'availability', means: 'the dates and times you are free for rehearsal and performance' },
      { term: 'credit', means: 'a role or job listed on a résumé' },
    ],
    homework: {
      deed: 'Make a one-page résumé and a phone headshot',
      how: '1. Write a one-page résumé: name, contact, training, any performing (speeches count), and skills. Only true items. 2. Have a friend take a head-and-shoulders photo in soft daylight, plain background, no filter. 3. Save both in one folder. 4. Draft the email you would send with them. Do not send it anywhere yet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'thea102-10',
    title: 'The self-tape: filming an audition at home',
    minutes: 12,
    goals: [
      'Set up light, sound and framing with only a phone',
      'Slate, perform and name a self-tape the way casting directors expect',
      'Follow submission instructions exactly',
    ],
    steps: [
      {
        say: 'Many auditions begin as a self-tape: a short video you record and send. The case today: a casting director wants a one-minute tape by Friday.',
        board: {
          title: 'Lesson 10: The self-tape',
          lines: [
            'Follow the instructions exactly',
            'Light on your face, quiet room, plain wall',
            'Phone steady, at eye level',
            'Slate, perform, hold a beat, stop',
          ],
        },
      },
      { say: 'The notice is your rulebook. It tells you the length, the format, who reads the other part, and where to send the file. Print it and tick it off.' },
      {
        say: 'Here is the setup. You need almost nothing: a phone, a stand or a stack of books, a lamp or a window, and a quiet room.',
        board: {
          title: 'Setup checklist',
          lines: [
            'Phone on a stack of books, lens at eye level',
            'Light in front of you, or a window facing you',
            'Plain wall behind you, no clutter',
            'Quiet room: phone on silent, door shut',
            'Frame from mid-chest up, a little space above the head',
          ],
        },
      },
      { say: 'Light matters most. Face the window or put a lamp just behind the phone. Light coming from behind you turns you into a silhouette.' },
      { say: 'Sound comes next. Your phone picks up everything: a fridge hum, a fan, traffic. Turn off what you can and test a few seconds first.' },
      {
        check: {
          ask: 'Your tape looks dark and your face is hard to see. A bright window is behind you. What is the best fix?',
          replies: [
            'Turn so the window is in front of you or beside you',
            'Raise your voice',
            'Add a filter',
            'Move the phone farther away',
          ],
          right: 0,
          why: 'Light should fall on your face. A bright window behind you makes you a dark shape. Turning to face it, or adding a lamp near the phone, fixes it with no cost.',
        },
      },
      { say: 'Many tapes are read with a partner who stands off camera, near the lens. They read the other lines flatly. You look at them, not into the camera.' },
      { say: 'Unless the notice says otherwise, your eyeline is just beside the lens. Looking right into the lens is for direct address to the audience.' },
      {
        say: 'Now the order of the tape. Start with a slate, then breathe, then perform. When you finish, hold a beat in the moment and stop.',
        board: {
          title: 'The shape of a tape',
          lines: [
            'Slate: name, role, and one fact the notice asks for',
            'Breathe; let your thought start',
            'Perform; stay in the moment to the end',
            'Hold a beat, then stop the recording',
          ],
        },
      },
      { say: 'Expect to record several takes. Watch each one with the sound on. Pick the take where you are the most alive, not the one with no stumbles.' },
      {
        check: {
          ask: 'Take two has a tiny stumble but you were alive and honest. Take five is perfect but flat. Which do you send?',
          replies: [
            'Take five; perfect is best',
            'Take two; casting directors want truth, and a small slip is human',
            'A mix of both',
            'Neither; record twenty more',
          ],
          right: 1,
          why: 'Casting directors watch many tapes and respond to someone alive and truthful. A small stumble rarely matters; a flat take does. Do not chase perfect.',
        },
      },
      {
        say: 'Name the file the way the notice asks. If it says nothing, use LastName_FirstName_Role. Check the file size and the link.',
        board: {
          title: 'Before you send',
          lines: [
            'File named as asked (or Last_First_Role)',
            'Length and size within the limits',
            'Watch it once with sound on',
            'Open the link in a private window',
          ],
        },
      },
      { say: 'Then the email: a short note with the link or attachment. Test the link in a private window, so you know the person on the other end can open it.' },
      { say: 'Let us practice the lighting part for real. Go up to the gallery. Bea will set a lamp, and you will see how much it changes what a camera sees.' },
      {
        lab: {
          title: 'Light the face',
          at: 2,
          intro: 'Bea has one lamp and a phone on a stand. You will see three different light positions, and judge what a camera would catch.',
          steps: [
            {
              do: 'Stand with the lamp behind you',
              see: 'On Bea\'s phone screen you are a dark shape with a bright edge. You can see your outline but not your eyes. A director could not tell what you are feeling.',
            },
            {
              do: 'Move the lamp to the side',
              see: 'One half of your face is lit and the other half sits in shadow. It looks dramatic but hides one eye. Bea says it is fine for a film but not for an audition tape.',
            },
            {
              do: 'Put the lamp in front, just behind the phone',
              ask: 'Which light position is best for a self-tape, and why?',
              replies: [
                'Behind you, so you glow',
                'In front of you, so both eyes and the whole face are lit',
                'Beside you, for drama',
              ],
              right: 1,
              why: 'Directors want to see your eyes and face, because that is where the thinking shows. Soft light from the front, near the camera, does that best.',
            },
          ],
          record: 'In your own words: what did the lamp change about how your face read on screen?',
          after: 'You do not need gear. You need light on your face and a quiet room, and now you know how to find both.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Look around your home. Write down where you would put the phone, where you would stand, and which light you would use for a tape.',
          example: 'Stand facing the kitchen window, phone on books on the table, plain wall behind. Silence the fridge by taping the door.',
        },
      },
      {
        code: {
          title: 'Write your tape plan',
          kind: 'write',
          prompt: 'Write a plan for filming a one-minute self-tape at home. Mention the light, the sound, where the phone goes, the slate, and how you will name the file.',
          starter: 'I will film it.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Mentions light', uses: '\\b(light|lamp|window)\\b', flags: 'i' },
            { name: 'Mentions sound or quiet', uses: '\\b(sound|quiet|silent|silence|noise)\\b', flags: 'i' },
            { name: 'Mentions the slate', uses: '\\bslate\\b', flags: 'i' },
            { name: 'Mentions the file name', uses: '\\b(file|name|named)\\b', flags: 'i' },
          ],
          hints: [
            'One sentence each: light, sound, phone, slate, file name.',
            'Try: "I will face the window for light. I will turn off the fan for quiet sound. The phone goes on books at eye level..."',
          ],
          solution: 'I will face the living room window so the light falls on my face. I will turn off the fan and silence my phone so the sound is quiet. The phone goes on a stack of books at eye level. I will slate with my name and the role, then perform. I will name the file Lee_Sam_Narrator.',
          review: 'Does the plan cover light, sound, phone position, slate and file name in realistic, simple steps?',
          after: 'Good plan. Print it and tape it to the wall by your phone stand.',
        },
      },
    ],
    recap: [
      'The notice is the rulebook. Follow its length, format and delivery instructions exactly.',
      'Put light on your face from the front, keep the room quiet, and set the phone at eye level.',
      'Slate, breathe, perform, hold a beat, stop. Choose the alive take, not the flawless one.',
      'Name the file as asked and test the link before you send it.',
    ],
    words: [
      { term: 'self-tape', means: 'an audition you record yourself and send in' },
      { term: 'slate', means: 'saying your name and the piece before you begin' },
      { term: 'eyeline', means: 'where an actor looks, usually just beside the camera lens' },
      { term: 'reader', means: 'the person who reads the other character\'s lines off camera' },
      { term: 'take', means: 'one recorded attempt' },
    ],
    homework: {
      deed: 'Film a one-minute self-tape and write down what you would fix',
      how: '1. Set up with the checklist: light on your face, quiet room, phone at eye level. 2. Ask a friend to read the other lines, or speak a solo piece. 3. Record at least three takes. 4. Pick the most alive one. 5. Name the file LastName_FirstName_Piece. 6. Write one thing you would fix. Keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'thea102-11',
    title: 'In the rehearsal room: working professionally',
    minutes: 12,
    goals: [
      'Follow the habits that make a rehearsal run well',
      'Read a rehearsal schedule and report conflicts the right way',
      'Keep scene work safe and respectful, including touch',
    ],
    steps: [
      {
        say: 'You got the part. Now the job is real. The case: your first rehearsal week for a community show. These are habits any good coworker has.',
        board: {
          title: 'Lesson 11: Rehearsal professionalism',
          lines: [
            'Be early, be prepared, bring a pencil',
            'Read the schedule; report conflicts at once',
            'Take notes from the director only',
            'Ask before any touch; keep scenes safe',
          ],
        },
      },
      { say: 'In theater, fifteen minutes early is on time. If rehearsal is at seven, you are warmed up and in the room by 6:45.' },
      {
        say: 'Here is a typical rehearsal schedule. Learn to read it. The stage manager sends one out, usually by email, for the week ahead.',
        board: {
          title: 'Rehearsal schedule',
          lines: [
            'Tue 7:00-9:00 p.m.: Act 1, Scenes 1-3 (Emily, Mr. Webb)',
            'Thu 7:00-9:00 p.m.: Act 1, Scene 4, whole cast',
            'Sat 10:00 a.m.-1:00 p.m.: run Act 1',
            'Off book (no scripts) by Thursday',
          ],
        },
      },
      { say: 'Notice who is called. Only the actors named for a scene must come. Check the schedule every time it changes, and confirm that you got it.' },
      {
        check: {
          ask: 'Your name is not on Tuesday\'s call. What should you do?',
          replies: [
            'Show up anyway and wait',
            'Skip all rehearsals that week',
            'Do not come, but use the night to learn lines; ask the stage manager if unsure',
            'Call the director at home',
          ],
          right: 2,
          why: 'A call lists who is needed. Staying home respects everyone\'s time. Use it for homework, and ask the stage manager if you are unsure, since that is their job.',
        },
      },
      { say: 'Now conflicts. If you cannot make a rehearsal, tell the stage manager early, in writing, with the date and reason. Never send word through others.' },
      { say: 'The best time to report a conflict is before you accept the part. Check your calendar against the notice, as we did last lesson.' },
      { say: '"Off book" means you no longer carry the script. It is a deadline, not a suggestion. After that date, the director will assume you know your lines.' },
      {
        say: 'Notes during rehearsal come from the director. Do not give notes to other actors, even to be helpful. It can confuse them and it breaks trust.',
        board: {
          title: 'Rehearsal etiquette',
          lines: [
            'Phone silent and away during rehearsal',
            'Write notes in pencil; do not argue; say thank you',
            'No advice to other actors; ask the director',
            'Props and set are not toys; leave them as found',
          ],
        },
      },
      {
        check: {
          ask: 'During a run, you think your scene partner should speak slower. What do you do?',
          replies: [
            'Tell them right away in front of everyone',
            'Keep it to yourself; if it affects you, ask the director or stage manager later',
            'Copy them so you look bad too',
            'Skip your next line',
          ],
          right: 1,
          why: 'Notes come from the director. A fellow actor\'s note, even a kind one, can shake their confidence. Take your concern to the right person, privately.',
        },
      },
      { say: 'Safety comes first. Scenes can include a slap, a shove, a hug or a kiss. In every case, talk it through and agree before you try it.' },
      {
        say: 'The rule is simple: ask first, agree on exactly what will happen, rehearse it slowly, and stop if anyone is uncomfortable.',
        board: {
          title: 'Touch in rehearsal',
          lines: [
            'Ask first; agree on exactly what will happen',
            'Walk it slowly; repeat it the same way each time',
            'Say "stop" and the scene stops; no questions asked',
            'In professional work, an intimacy coordinator may help',
          ],
        },
      },
      { say: 'A directed stage fight is choreographed, step by step, and often taught by a fight director. Never improvise a fall or a blow with a real fist.' },
      { say: 'Let us practice. Go to the wings. Marcus will give you a few real situations, and you will answer as a professional.' },
      {
        lab: {
          title: 'Answer the stage manager',
          at: 1,
          intro: 'Marcus has the rehearsal schedule. He will hand you three real-life situations. Choose the response a good company member would make.',
          steps: [
            {
              do: 'Marcus says: "Call is 6:45 for a 7:00 start."',
              see: 'You are at the door at 6:40, script in hand, with a pencil. Marcus nods and marks you present. He says nothing, which is the best thing he can say.',
            },
            {
              do: 'Marcus: "You have a work conflict next Thursday."',
              ask: 'What is the best way to handle it?',
              replies: [
                'Tell a cast member to mention it',
                'Email the stage manager now with the date and the reason',
                'Say nothing and hope it works out',
              ],
              right: 1,
              why: 'Early, written and direct. It lets the stage manager rearrange the schedule. Passing messages through others, or staying silent, is how scenes go unrehearsed.',
            },
            {
              do: 'Marcus: "The fight scene is Tuesday. What do we do first?"',
              ask: 'What comes before the first practice of a scene with a shove or a slap?',
              replies: [
                'Do it at full speed to see how it goes',
                'Talk through every move, agree on it, and walk it slowly',
                'Skip rehearsal and improvise on opening night',
              ],
              right: 1,
              why: 'Safe stage contact is planned and slow first. Agreeing the exact moves protects both actors and keeps the scene repeatable every night.',
            },
          ],
          record: 'In your own words: what do good company members do that makes the stage manager\'s job easier?',
          after: 'Early, prepared, clear and kind. Those habits will serve you on any team.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a team you have been on: a class, job or club. What habit made the group work well? Write how it matches what we covered.',
          example: 'Our coach always sent the schedule a week ahead and asked us to confirm. That is the stage manager\'s call sheet.',
        },
      },
      {
        code: {
          title: 'Write a conflict email',
          kind: 'write',
          prompt: 'Write a short email to a stage manager named Marcus. Report that you cannot attend rehearsal on Thursday, March 20 because of a work shift, and say what you will do to stay prepared.',
          starter: 'I cannot come.',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Addresses Marcus', uses: '\\bMarcus\\b' },
            { name: 'Gives the date', uses: '\\b(Thursday|March 20)\\b', flags: 'i' },
            { name: 'Gives the reason', uses: '\\b(work|shift)\\b', flags: 'i' },
            { name: 'Says how you will stay prepared', uses: '\\b(lines|script|catch up|prepared|review)\\b', flags: 'i' },
          ],
          hints: [
            'Greet Marcus, give the date and the reason, say how you will stay prepared, and thank him.',
            'Try: "Hi Marcus, I have a work shift on Thursday, March 20, and cannot attend. I will review my lines and..."',
          ],
          solution: 'Hi Marcus, I have a work shift on Thursday, March 20, and I cannot attend rehearsal that night. I will review my lines and Act 1 blocking beforehand. Please send me any notes I miss. Thank you for letting me know the schedule so early.',
          review: 'Is it early, clear, polite and specific? It should state the date and reason and show the actor will make up the work.',
          after: 'Good. A clear email like that makes you the actor everyone wants to cast again.',
        },
      },
    ],
    recap: [
      'Arrive early and prepared, with a pencil and your phone away.',
      'Read the schedule, confirm it, and report conflicts early and in writing to the stage manager.',
      'Take notes from the director and no one else; say thank you and do not argue.',
      'Ask first and agree on every touch, rehearse slowly, and stop when anyone says stop.',
    ],
    words: [
      { term: 'call time', means: 'the time an actor must arrive and be ready' },
      { term: 'off book', means: 'having learned your lines so you no longer carry the script' },
      { term: 'conflict', means: 'a date you cannot attend, reported to the stage manager' },
      { term: 'blocking', means: 'the planned movement of actors on the stage' },
      { term: 'stage manager', means: 'the person who runs rehearsals and calls the show' },
    ],
    homework: {
      deed: 'Make a rehearsal calendar and send a mock conflict note',
      how: '1. Invent a 4-week rehearsal schedule (two evenings a week) and put it on your own calendar. 2. Mark the dates you already have work, class or family plans. 3. Write the email you would send to a stage manager about one conflict. 4. Show it to a friend and ask if it is clear. Do not send it to anyone real.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'thea102-12',
    title: 'Acting skills at work: presenting and interviewing',
    minutes: 12,
    goals: [
      'Use objective, listening and presence in a work presentation',
      'Prepare a three-minute update the way an actor prepares a scene',
      'Handle an interview question by listening before you answer',
    ],
    steps: [
      {
        say: 'Most people who study acting do not become actors. They use it at work. The case: your manager wants a three-minute update at Monday\'s meeting.',
        board: {
          title: 'Lesson 12: Acting skills at work',
          lines: [
            'Objective: what do I want the room to do?',
            'Listener: who is in the room and what do they need?',
            'Presence: breathe, pause, look up',
            'Listening: answer the question they asked',
          ],
        },
      },
      { say: 'Start like an actor. Ask what you want. Not "to get through it." Something a person can say yes to: "I want the team to approve the new schedule."' },
      {
        say: 'Then think about the listeners, as you did with a scene partner. A boss wants the decision; a coworker wants what changes for them.',
        board: {
          title: 'Prepare a three-minute update',
          lines: [
            'Objective: what decision or action do I want?',
            'Open: one sentence that says why it matters',
            'Middle: three points, no more',
            'Close: the ask, said plainly',
          ],
        },
      },
      { say: 'Three points is the limit for a three-minute talk. People remember three things. If you have seven, choose the three that serve your objective.' },
      {
        check: {
          ask: 'Dev has seven facts for a three-minute update. What should he do?',
          replies: [
            'Say all seven, quickly',
            'Pick the three that best serve what he wants the team to do',
            'Read them from slides at a mumble',
            'Skip the update',
          ],
          right: 1,
          why: 'An objective tells you what to keep. Fast delivery of seven facts loses the room; three clear ones, ending in an ask, gets a decision.',
        },
      },
      { say: 'Now presence. Before you speak, breathe low: in for four, out for six. Plant your feet. Look at one person, then another, as with a scene partner.' },
      { say: 'Use the pause. Silence before your key point makes people look up. Rushing is the nerve-driven mistake nearly everyone makes.' },
      { say: 'If you use slides, they are scenery, not the show. Keep few words on each, and look at the people, not the screen.' },
      {
        say: 'Rehearse it aloud, on your feet, with a timer, exactly as you did a monologue. Do it twice in a row, and cut what runs over.',
        board: {
          title: 'Rehearse like an actor',
          lines: [
            'Say it aloud, standing, with a timer',
            'Record once; listen for rushing and filler words',
            'Know the first sentence and the last cold',
            'Leave one minute for questions',
          ],
        },
      },
      { say: 'Now the interview, a scene where the other person asks the questions. The skill is the same: listen to what they really ask before you answer.' },
      {
        say: 'A classic question is "Tell me about a time you faced a problem." Use a simple shape: the situation, what you did, and the result.',
        board: {
          title: 'Answer shape for an interview question',
          lines: [
            'Situation: one or two sentences of context',
            'Action: what YOU did, specifically',
            'Result: what changed; a number if you have one',
            'Stop; let them respond',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a time you handled a conflict. You start telling a long story about your whole summer job. What went wrong?',
          replies: [
            'You smiled too much',
            'You answered a different question; listen to what they asked first',
            'You spoke too quietly',
            'You made eye contact',
          ],
          right: 1,
          why: 'Listening is the first acting skill. Hear the question, pause, and aim your answer at what they asked. A long unrelated story signals you were waiting to talk.',
        },
      },
      { say: 'Be honest. Acting skills are for clarity and calm, not for pretending to be someone else. Never claim things you did not do.' },
      { say: 'Let us run it. Go to the table. I will play a manager asking for your update, and you will give the first thirty seconds.' },
      {
        lab: {
          title: 'The thirty-second open',
          at: 0,
          intro: 'You are at a team meeting. I am your manager. You have thirty seconds to start your update. Choose how you will begin.',
          steps: [
            {
              do: 'Take a breath, plant your feet and look up',
              see: 'The room settles as you pause. Two people look up from their phones. You have not said a word, and you already have their attention.',
            },
            {
              do: 'Choose your first sentence',
              ask: 'Which is the best way to begin your update?',
              replies: [
                'Sorry, I am not very good at this, but...',
                'I want us to approve the new schedule today, and here is why it matters.',
                'So, um, I guess I will just start.',
              ],
              right: 1,
              why: 'It states what you want and why it matters, in one clear sentence. Apologizing or stalling tells the room to expect a weak talk.',
            },
            {
              do: 'Make your first point, then pause',
              see: 'You say, "First, it cuts overtime by a day each week." Then you stop for two seconds. The room has time to take it in, and someone nods.',
            },
          ],
          record: 'In your own words: how did the breath and the pause change the way the room reacted?',
          after: 'That is the actor\'s toolkit at work. Breathe, aim, pause. It works in a meeting as it does on a stage.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a talk or an interview you must give soon. Write your objective in one sentence: what you want the listeners to do.',
          example: 'I want my manager to approve two extra days off to study for my exam.',
        },
      },
      {
        code: {
          title: 'Write a three-point update',
          kind: 'write',
          prompt: 'Write the outline of a three-minute update for a team: one sentence of objective, then three numbered points, then the ask. Use any work, club or class project.',
          starter: 'I will talk about the project.',
          tests: [
            { name: 'Has an objective with "I want"', uses: '\\bI want\\b', flags: 'i' },
            { name: 'Has points 1, 2 and 3', count: '(^|\\n)\\s*[1-3][.)]', min: 3, max: 3 },
            { name: 'Has an ask', uses: '\\b(ask|please|approve|decide|vote|agree)\\b', flags: 'i' },
            { name: 'Under 90 words', words: [20, 90] },
          ],
          hints: [
            'Start with "I want ___ to ___." Then write 1., 2., 3. on separate lines, then the ask.',
            'Try: "I want the team to approve the new schedule.\\n1. It cuts overtime.\\n2. ...\\n3. ...\\nPlease approve it today."',
          ],
          solution: 'I want the team to approve the new schedule.\n1. It cuts overtime by one day a week.\n2. It gives everyone a free Friday afternoon.\n3. We can test it for four weeks and go back if it fails.\nPlease approve the four-week test today.',
          review: 'Is there a clear objective, exactly three focused points that serve it, and a plain ask? It should be short enough to say in three minutes.',
          after: 'Good. Say it aloud twice before Monday and you will own the room.',
        },
      },
    ],
    recap: [
      'Prepare a talk like a scene: know what you want the listeners to do.',
      'Choose three points that serve the objective, open with why it matters, and close with a clear ask.',
      'Breathe, plant your feet, pause before your key point, and look at people, not the screen.',
      'In an interview, listen first, answer the question asked, and shape it: situation, action, result.',
    ],
    words: [
      { term: 'objective', means: 'what you want the listeners to do or decide after you speak' },
      { term: 'the ask', means: 'the clear request you make at the end of a talk' },
      { term: 'filler words', means: 'sounds like "um" and "like" that fill the silence' },
      { term: 'pause', means: 'a short silence that gives listeners time to take a point in' },
    ],
    homework: {
      deed: 'Prepare and rehearse a 3-minute talk and record it once',
      how: '1. Choose a real thing you might present: a club update, a class summary, or why you deserve a schedule change. 2. Write your objective and three points. 3. Say it aloud, standing, with a timer, twice. 4. Record once on your phone. 5. Count the filler words and note one change. Keep the outline.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'thea102-13',
    title: 'Project: plan your audition monologue',
    minutes: 12,
    goals: [
      'Define the project: a 90-second monologue, self-taped and ready to send',
      'Choose a piece with a checklist, and find a legal copy of the text',
      'Set a four-week plan with dates and a clear finish line',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will carry one thing from idea to finished work: a 90-second monologue, filmed at home, ready to send.',
        board: {
          title: 'Lesson 13: Plan the project',
          lines: [
            'The project: a 90-second self-taped monologue',
            'You will also make a résumé line and a prep sheet',
            'This lesson: choose the piece and plan the weeks',
            'Homework each lesson is one step of the project',
          ],
        },
      },
      { say: 'Why a project? Skills fade if you only study them. A finished tape shows what you can do, and it is yours to keep and to show.' },
      {
        say: 'Good projects begin with a finish line. Write it now: what will exist at the end, how long, and who will see it? Be exact.',
        board: {
          title: 'The finish line',
          lines: [
            'One monologue of 90 seconds (about 200 words)',
            'One take you are proud of, filmed at home',
            'A prep sheet: who, where, want, obstacle, turn',
            'A one-line résumé entry and a file ready to send',
          ],
        },
      },
      { say: 'Now choose the piece. This is the choice that matters most. A good piece fits you now, gives you something to play, and is legal for you to use.' },
      {
        say: 'Use a checklist. Read three candidates and score each on these five questions. The winner is the one you cannot stop thinking about.',
        board: {
          title: 'Choosing a monologue',
          lines: [
            'Do I understand it, and want to say it?',
            'Does the speaker want something from someone?',
            'Is there a turn: a moment where it changes?',
            'Is it close to my age and life?',
            'Is the text free to use, and about 200 words?',
          ],
        },
      },
      { say: 'Avoid pieces everyone does, and avoid pieces about a pain you have not lived through. Pick one you can believe in without pretending.' },
      {
        check: {
          ask: 'Maya loves a monologue, but it is a general, poetic speech to no one, with no turn. What should she do?',
          replies: [
            'Perform it anyway',
            'Keep looking for a piece with a listener, a want and a turn',
            'Cut it to ten words',
            'Change the words so it fits',
          ],
          right: 1,
          why: 'A speech with no listener and no turn gives an actor little to play. A piece with a want, a listener and a turn gives you something to do every second.',
        },
      },
      { say: 'Now the legal part. Old plays, like Shakespeare\'s, are in the public domain and free to use. Most modern plays are protected.' },
      { say: 'Translations count too. A modern English version of Chekhov is usually protected, so look for an old one.' },
      { say: 'A private practice tape may use a modern piece. For anything you post, use free texts or get permission. When unsure, ask a librarian.' },
      {
        check: {
          ask: 'You want a free, legal text for a project you may post online. Which source is the best choice?',
          replies: [
            'Any modern play from a website with no permission',
            'A public-domain play, such as Shakespeare or Chekhov, from a library',
            'A song lyric',
            'A film script from a streaming site',
          ],
          right: 1,
          why: 'Public-domain plays are free to use, and a library or Project Gutenberg offers them. Modern scripts and lyrics are protected, and posting them can break the rules.',
        },
      },
      { say: 'Next, the plan. Four weeks is plenty. Give each week a job and a date, and put them on your calendar, because a plan on paper is the one that happens.' },
      {
        say: 'Here is a simple four-week plan, matched to the next three lessons. You can slide it, but do not drop a week.',
        board: {
          title: 'Four-week plan',
          lines: [
            'Week 1: choose, analyze, cut to 90 seconds',
            'Week 2: learn it; rehearse; first recorded draft',
            'Week 3: review, ask for feedback, revise',
            'Week 4: final take, package, share',
          ],
        },
      },
      { say: 'Name the risks now. You may get busy, feel shy or lose the file. Write one fix for each. A plan with fixes is a plan that survives a bad week.' },
      { say: 'Come to the table. We will test a candidate piece against the checklist, the way you will do it for yourself.' },
      {
        lab: {
          title: 'Test a candidate piece',
          at: 0,
          intro: 'On the table are three monologue pages. Take the first one and run it through the five questions.',
          steps: [
            {
              do: 'Read the first piece aloud once',
              see: 'It is a young woman telling her brother she is leaving town. It runs about 180 words. You feel an easy rhythm and you understand every line.',
            },
            {
              do: 'Find the want, the listener and the turn',
              ask: 'The speaker begs her brother not to be angry, then says she is going anyway. Where is the turn?',
              replies: [
                'At the beginning, when she says hello',
                'Where she stops begging and states her decision',
                'At the last word',
              ],
              right: 1,
              why: 'The turn is where her tactic changes, from begging to telling him her choice. That shift gives the actor two clear colors to play in one short speech.',
            },
            {
              do: 'Time it and score it',
              see: 'At a natural pace it runs 85 seconds, which fits. It scores four of five; the only miss is that the language is a little old, but it is free to use.',
            },
          ],
          record: 'In your own words: what made this piece a good candidate, or a poor one?',
          after: 'Do the same for three pieces of your own, and the winner will be clear.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the finish line of your own project in your words, and the date you want to be done.',
          example: 'A 90-second tape of a monologue from Twelfth Night, with a prep sheet, done by April 20.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in about five sentences: the piece you chose and why, the finish line, and what you will do each week (Week 1 to Week 4).',
          starter: 'I will do a monologue.',
          tests: [
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'Mentions the four weeks', count: '\\bWeek [1-4]\\b', min: 4 },
            { name: 'Says why the piece was chosen', uses: '\\b(because|since|chose|want|turn)\\b', flags: 'i' },
            { name: 'Names a finish line', uses: '\\b(90|ninety|finish|tape|video|done)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one names the piece and why. Then one sentence for each week.',
            'Try: "I chose a speech from Twelfth Night because it has a clear want and a turn. Week 1: cut it to 90 seconds..."',
          ],
          solution: 'I chose a speech from Twelfth Night because the speaker wants something and the speech has a clear turn. My finish line is one 90-second self-tape that I am proud of. Week 1: I will analyze it and cut it to 90 seconds. Week 2: I will learn it and record a first draft. Week 3: I will review it, ask for feedback and revise. Week 4: I will record the final take and share it.',
          review: 'Does it name a piece with a reason, a concrete finish line and a job for each of four weeks? It should be realistic for a busy week.',
          after: 'Good. Put those four dates on your calendar tonight.',
        },
      },
    ],
    recap: [
      'A project begins with a finish line: what exists, how long, and who will see it.',
      'Choose a piece with the checklist: understand it, a want, a listener, a turn, and a fit for you.',
      'Use public-domain texts for anything public, and ask a librarian when unsure.',
      'Plan four weeks with a job and a date each, and write a fix for each risk.',
    ],
    words: [
      { term: 'finish line', means: 'a clear, specific description of what will be done when a project is finished' },
      { term: 'public domain', means: 'works whose copyright has ended, free for anyone to use' },
      { term: 'prep sheet', means: 'a page of notes: who, where, want, obstacle and turn' },
      { term: 'candidate', means: 'a piece you are considering for a project' },
    ],
    homework: {
      deed: 'Choose a monologue and write a four-week project plan',
      how: '1. Read three monologues of about 150 to 250 words from public-domain plays. 2. Score each on the five-question checklist and pick the best. 3. Time it aloud; cut it to 90 seconds or less. 4. Write the finish line and one job for each week. 5. Put the four dates on your calendar.',
      link: 'https://www.gutenberg.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'thea102-14',
    title: 'Project: learn it, rehearse it, record a draft',
    minutes: 12,
    goals: [
      'Turn your prep sheet into specific playable choices',
      'Keep a short rehearsal log and stay on schedule',
      'Record a first draft that you can review honestly',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You have a piece and a plan. Now the work: learn it, rehearse it, and record a first draft. A draft is allowed to be rough.',
        board: {
          title: 'Lesson 14: Do the work',
          lines: [
            'Prep sheet: who, where, want, obstacle, turn',
            'Make specific choices; use your own life',
            'Rehearse in short sessions; keep a log',
            'Record a first draft, rough but complete',
          ],
        },
      },
      { say: 'Begin with the prep sheet. Write five answers on one page: who you speak to, where you are, what you want, what is in the way, and where it turns.' },
      { say: 'Be specific about the listener. Not "someone". Choose one real, clear person in your life, or one clear invented one, and picture their face.' },
      {
        say: 'Specific choices make a speech real. Compare these two ways of saying the same line to the listener.',
        board: {
          title: 'General versus specific',
          lines: [
            'General: I am speaking to a friend, I feel sad',
            'Specific: my sister, at her door, I want her to forgive me',
            'General: a room',
            'Specific: the hallway outside her flat, late, a light on',
          ],
        },
      },
      { say: 'Notice the specific version gives you a verb. You can try to get her to forgive you. You cannot try to feel sad.' },
      {
        check: {
          ask: 'Which choice is the most useful on a prep sheet?',
          replies: [
            'The listener is someone I am angry at',
            'The listener is my brother; I want him to stay one more week',
            'The room is a sad place',
            'The turn is a big feeling',
          ],
          right: 1,
          why: 'It names a person and a result he can give or refuse. The others describe moods, which cannot be played. Specific choices turn into action.',
        },
      },
      {
        say: 'Now the work schedule. Use short sessions, as you did with your line plan: ten to twenty minutes, standing, out loud, most days.',
        board: {
          title: 'A rehearsal session',
          lines: [
            'Warm up: breath, shoulders, voice (2 minutes)',
            'Work one hard part slowly (5 minutes)',
            'Run the whole piece once, standing',
            'Write your three-line log',
          ],
        },
      },
      {
        say: 'Keep a rehearsal log. After each session write three short lines. It takes one minute, and it shows you what is changing.',
        board: {
          title: 'The rehearsal log',
          lines: [
            'Date and minutes spent',
            'What I worked on (the turn? the first line?)',
            'One thing that got better; one question',
            'Next time: one thing to try',
          ],
        },
      },
      { say: 'A log keeps you honest. When you feel stuck, read it. You will see the progress you could not feel, and the places you keep skipping.' },
      { say: 'Do not try to be finished too soon. Early sessions are for the words and the want. Fancy choices come later, once the piece is in your body.' },
      {
        check: {
          ask: 'It is day three and Jordan still stumbles over the middle of the speech. What is the best next step?',
          replies: [
            'Give up on the piece',
            'Find the thought behind the stumble, say that part slowly a few times, then add it back in',
            'Read the whole thing twenty times',
            'Skip the middle in the tape',
          ],
          right: 1,
          why: 'Stumbles usually come at a change of thought. Working that part alone, with its reason, fixes it faster than repeating the whole speech.',
        },
      },
      { say: 'Now the draft. Set up as you learned: light on your face, quiet room, phone at eye level. Slate, breathe, perform. Record two or three takes.' },
      { say: 'Do not review the take right away. Walk away for an hour, or a day. Then you can watch it as a fair coach, not as a nervous performer.' },
      { say: 'If the draft is rough, good. A rough, finished draft is worth more than a perfect first line. Next lesson you will make it better.' },
      { say: 'Let us rehearse one hard moment together. Come to the wings. Marcus will play your listener, so you can speak to someone real.' },
      {
        lab: {
          title: 'Speak to a real listener',
          at: 1,
          intro: 'Marcus will stand where your listener stands, and say nothing. Say your speech\'s turn to him, and watch what changes.',
          steps: [
            {
              do: 'Say the turn to the wall, looking at nothing',
              see: 'The words come out, but they float. You can hear that nobody is receiving them. It sounds like reciting.',
            },
            {
              do: 'Say the turn again to Marcus, picturing your chosen listener',
              see: 'Your eyes find his, your pace slows, and you pause before the key line. Marcus does not move, but the moment feels alive.',
            },
            {
              do: 'Notice the difference',
              ask: 'What made the second version stronger?',
              replies: [
                'You spoke louder',
                'You had a specific listener to affect',
                'You memorized it better',
              ],
              right: 1,
              why: 'A specific listener gives every line a target. Your eyes, pace and pauses follow from trying to reach someone, not from a plan about how to sound.',
            },
          ],
          record: 'In your own words: who is your listener, and what did you notice when you spoke to them?',
          after: 'Put a real face in front of you at every rehearsal, and the speech will keep itself alive.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Fill in your prep sheet in your own words: listener, place, want, obstacle and turn. Make each answer specific.',
          example: 'Listener: my brother. Place: his kitchen. Want: for him to stay a week. Obstacle: his pride. Turn: when I stop begging and say what I need.',
        },
      },
      {
        code: {
          title: 'Write your prep sheet',
          kind: 'write',
          prompt: 'Write your prep sheet for your chosen monologue in five short lines: Listener, Place, Want, Obstacle, Turn. Use those five labels and be specific.',
          starter: 'Listener: someone.',
          tests: [
            { name: 'Has Listener:', uses: 'listener\\s*:', flags: 'i' },
            { name: 'Has Place:', uses: 'place\\s*:', flags: 'i' },
            { name: 'Has Want:', uses: 'want\\s*:', flags: 'i' },
            { name: 'Has Obstacle:', uses: 'obstacle\\s*:', flags: 'i' },
            { name: 'Has Turn:', uses: 'turn\\s*:', flags: 'i' },
            { name: 'At least 30 words', words: [30, null] },
          ],
          hints: [
            'Write one line for each label. Each answer should be a particular person, place or action.',
            'Try: "Listener: my brother. Place: his kitchen. Want: for him to stay. Obstacle: his pride. Turn: when I stop begging."',
          ],
          solution: 'Listener: my older brother, Sam.\nPlace: his kitchen, early in the morning.\nWant: for him to stay one more week before he moves.\nObstacle: his pride, and the fight we had.\nTurn: when I stop begging and tell him how much I need him.',
          review: 'Are all five filled with specific answers, with a want that is a verb aimed at the listener? None should be a mood.',
          after: 'Good. That page is your map. Keep it with your log.',
        },
      },
    ],
    recap: [
      'Fill in a prep sheet: listener, place, want, obstacle and turn, each one specific.',
      'Rehearse in short sessions, aloud and on your feet, and keep a one-minute log.',
      'Work a stumble at its source: the thought behind it, not the whole speech again.',
      'Record a rough first draft, then wait before you watch it.',
    ],
    words: [
      { term: 'draft', means: 'a first complete version that is allowed to be rough' },
      { term: 'rehearsal log', means: 'a short record of what you practiced and what to try next' },
      { term: 'specific', means: 'clear and particular, such as one real person in one real place' },
      { term: 'prep sheet', means: 'a page of notes: listener, place, want, obstacle and turn' },
    ],
    homework: {
      deed: 'Rehearse your piece three times and record a first draft',
      how: '1. Fill in your prep sheet: listener, place, want, obstacle, turn. 2. Rehearse three times this week for 10 to 20 minutes, standing and aloud; write a three-line log each time. 3. Set up your phone as in lesson 10. 4. Record two or three takes and save the best as Draft1. 5. Do not watch it for a few hours.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'thea102-15',
    title: 'Project: check it, get feedback, improve it',
    minutes: 12,
    goals: [
      'Check your draft against clear criteria',
      'Ask a trusted viewer for useful, specific feedback',
      'Revise with one change at a time and compare takes',
    ],
    steps: [
      {
        say: 'You have a draft. Now we make it good. This is where most people stop, and where most improvement happens: checking, feedback and revision.',
        board: {
          title: 'Lesson 15: Check and improve',
          lines: [
            'Check the draft against a list of criteria',
            'Ask a trusted viewer specific questions',
            'Choose the most useful notes; ignore the rest',
            'Revise one thing at a time, then compare',
          ],
        },
      },
      { say: 'Start by checking your own draft. Wait until you are calm, then watch it twice: once as a viewer, and once with a pencil and a list.' },
      {
        say: 'A criteria list keeps you fair. Here is the one for your monologue. Give each line a yes, a partly or a no, and a time.',
        board: {
          title: 'Draft checklist',
          lines: [
            'Under 90 seconds; no long, dead pauses',
            'I can see my eyes; the sound is clear',
            'The want is clear from the first lines',
            'The turn is visible: something changes',
            'The ending is held a beat, not rushed',
          ],
        },
      },
      { say: 'Mark a time stamp beside each problem. "At 0:40 the turn is missed" is a note you can fix. "Weak middle" is not.' },
      {
        check: {
          ask: 'Which self-note is the most useful?',
          replies: [
            'It was boring',
            'At 0:40 I rush the turn; I will pause and breathe before it',
            'I hate my voice',
            'It was perfect',
          ],
          right: 1,
          why: 'It names a moment and an action. A vague or harsh note gives you nothing to do, and praise with no detail teaches nothing.',
        },
      },
      { say: 'Now feedback from another person. Pick someone who will be honest and kind. Show them the tape, and do not explain it before they watch.' },
      {
        say: 'Ask specific questions. A vague "What do you think?" gets a vague "It was good." Specific questions get answers you can use.',
        board: {
          title: 'Questions to ask a viewer',
          lines: [
            'What did you think I wanted?',
            'Where did you stop believing me?',
            'Where did you lean in?',
            'What was one thing that confused you?',
          ],
        },
      },
      { say: 'Then listen. Say thank you. Take notes. Do not defend your choices while they speak, and do not change everything because of one opinion.' },
      { say: 'Look for patterns. If two people say the middle drags, it probably does. If one person likes a part another dislikes, it is a matter of taste.' },
      {
        check: {
          ask: 'Ana\'s friend says, "I thought you wanted money from him." Ana meant she wanted his forgiveness. What does this note show?',
          replies: [
            'The friend is wrong, so ignore it',
            'Her want did not read clearly, so she should sharpen the verb and the stakes',
            'She should explain it before every viewing',
            'She should rewrite the play',
          ],
          right: 1,
          why: 'If a viewer reads the wrong want, the playing was not clear. That is useful information, and you can fix it by pursuing the real want more specifically.',
        },
      },
      {
        say: 'Now revise. Choose the two or three notes that matter most, and change one at a time. Record a short take after each so you can compare.',
        board: {
          title: 'The revision loop',
          lines: [
            'Pick the note that matters most',
            'Change one thing; record a short take',
            'Watch both takes side by side',
            'Keep the better one; then the next note',
          ],
        },
      },
      { say: 'Keep the old take. Watch both, side by side. If the change did not help, go back. Not every note should be taken, and that is fine.' },
      { say: 'Beware the over-fix. A speech can be revised until it has lost its life. When the want is clear and the turn is visible, stop polishing.' },
      { say: 'Let us try the loop on one moment. Go up to the gallery. Bea will play a short take, and we will check it against the list together.' },
      {
        lab: {
          title: 'Check a take against the list',
          at: 2,
          intro: 'Bea plays a 60-second take. Use the draft checklist, score it, and choose one change.',
          steps: [
            {
              do: 'Watch it once as a viewer',
              see: 'It is clear and warm, and you like the actor. At the end she says "thanks" and rushes off. You feel the ending was cut short.',
            },
            {
              do: 'Watch again with the checklist',
              see: 'The sound is clear, the want is clear, and the turn at 0:35 is visible. The only "no" is the ending, which is rushed. You write: "0:55: hold a beat."',
            },
            {
              do: 'Choose the revision',
              ask: 'What is the best single change to make?',
              replies: [
                'Rewrite the whole speech',
                'Hold a beat at the end before saying thanks',
                'Speak twice as fast',
              ],
              right: 1,
              why: 'One clear fix to the one real problem. A held beat lets the moment land, and the rest of the take already works, so there is no reason to change it.',
            },
          ],
          record: 'In your own words: which line of the checklist is hardest for you to judge, and why?',
          after: 'Score, pick one change, redo it, and compare. Repeat the loop and the work will keep getting better.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three questions you will ask your viewer, and the name of the person you will ask.',
          example: 'My cousin Ravi. What did you think I wanted? Where did you stop believing me? Where did you lean in?',
        },
      },
      {
        code: {
          title: 'Write your revision plan',
          kind: 'write',
          prompt: 'Write a short revision plan with three lines: Check (one thing your checklist found, with a time), Feedback (one thing a viewer said), and Change (the one change you will try).',
          starter: 'I will make it better.',
          tests: [
            { name: 'Has Check:', uses: 'check\\s*:', flags: 'i' },
            { name: 'Has Feedback:', uses: 'feedback\\s*:', flags: 'i' },
            { name: 'Has Change:', uses: 'change\\s*:', flags: 'i' },
            { name: 'Gives a time like 0:40', uses: '\\b\\d:\\d\\d\\b' },
            { name: 'At least 25 words', words: [25, null] },
          ],
          hints: [
            'Three lines, one for each label. Put a time stamp like 0:40 in the Check line.',
            'Try: "Check: at 0:40 I rush the turn. Feedback: my cousin did not hear my want. Change: pause and breathe before the turn."',
          ],
          solution: 'Check: at 0:40 I rush the turn and the ending at 1:20 is cut short.\nFeedback: my cousin thought I wanted money, not forgiveness.\nChange: breathe before the turn and name my want clearly in the first two lines.',
          review: 'Is each line specific, with a time stamp and a single actionable change? It should not be a general promise to try harder.',
          after: 'Good. Do that one change, record it, and compare it with your draft.',
        },
      },
    ],
    recap: [
      'Check the draft with a criteria list and time stamps, once calm, twice through.',
      'Ask a trusted viewer specific questions, and listen without defending.',
      'Look for patterns across viewers; one opinion alone is only a taste.',
      'Revise one change at a time, keep old takes, compare, and stop when it is clear and alive.',
    ],
    words: [
      { term: 'criteria', means: 'the list of standards you check your work against' },
      { term: 'feedback', means: 'what another person tells you about how your work came across' },
      { term: 'revision', means: 'a change made to improve work after reviewing it' },
      { term: 'time stamp', means: 'the minute and second in a recording where something happens' },
    ],
    homework: {
      deed: 'Check your draft, get one viewer\'s feedback, and record a revision',
      how: '1. Watch Draft1 twice with the checklist and mark time stamps. 2. Show it to one honest, kind person; ask the four questions and write their answers without arguing. 3. Choose one change. 4. Record Draft2 with only that change. 5. Watch both side by side and write which is better and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'thea102-16',
    title: 'Project: finish it, show it, and what comes next',
    minutes: 12,
    goals: [
      'Record, name and package a final take ready to send',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Choose your next steps in acting or in any work that needs presence',
    ],
    steps: [
      {
        say: 'You have a revised draft. This is the last step: finish, show and tell. A project that no one sees teaches you less than one you share.',
        board: {
          title: 'Lesson 16: Finish and show',
          lines: [
            'Record the final take; stop when it is clear and alive',
            'Name and package it so it is easy to open',
            'Describe it: résumé, portfolio, interview',
            'Choose what to learn next',
          ],
        },
      },
      { say: 'Set a time for the final take, rested and warmed up. Do the five-step warm-up from lesson one. Then record three takes and stop.' },
      { say: 'Resist recording ten more. Often the first or second take, with fresh energy, is the best one. Choose the take that is the most alive.' },
      {
        say: 'Then package it. Make it easy for a stranger to open and to understand in a few seconds. A well-named file shows care.',
        board: {
          title: 'Package the project',
          lines: [
            'Video: LastName_FirstName_Monologue (.mp4 or .mov)',
            'Prep sheet: one page, saved as a PDF',
            'Résumé: one page, true and current',
            'A folder with all three and a short note',
          ],
        },
      },
      {
        check: {
          ask: 'You are sending your tape to a director you do not know. Which package is best?',
          replies: [
            'A giant file named "final_final2" with no note',
            'A clearly named video, your résumé and a short polite email, all in one message or folder',
            'A link to a private page they cannot open',
            'Your whole phone gallery',
          ],
          right: 1,
          why: 'A clear name, a résumé and a short note make you easy to say yes to. A busy person will not hunt for your work or request access.',
        },
      },
      { say: 'Now describe it. On a résumé the project becomes one line. Start with a verb, say what it was, and add a number or a fact.' },
      {
        say: 'Here is how the project reads in three places. The facts are the same; the length and the words change.',
        board: {
          title: 'One project, three ways',
          lines: [
            'Résumé: Prepared and self-taped a 90-second monologue',
            'Portfolio: the video, the prep sheet, one paragraph',
            'Interview: situation, action, result in 45 seconds',
            'All three tell the truth and show what you did',
          ],
        },
      },
      { say: 'In an interview, you can use it as a story about any job: you chose a goal, planned four weeks, practiced, took feedback and finished on time.' },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a project you finished." Which answer uses your monologue best?',
          replies: [
            'I did some acting once',
            'I set a four-week goal, rehearsed, took feedback, revised and delivered on time',
            'It was a long time ago and I do not remember',
            'I am naturally good at this',
          ],
          right: 1,
          why: 'It shows planning, steady work, openness to feedback and finishing. Those are the skills an employer wants, and the project is real proof of them.',
        },
      },
      { say: 'Be honest in every place you show it. Say it was a self-tape of a public-domain piece, made in a class. Honesty is part of your reputation.' },
      { say: 'Now ask yourself what you learned. Which habit helped most: warming up, listening, objectives, the log, feedback? Keep that one every day.' },
      { say: 'Then choose what is next. You could audition at a community theater, take THEA 201 for voice and movement, or use these skills in work and speeches.' },
      {
        say: 'Set one small next step and a date. "Send my tape to one local audition by month\'s end" is a plan. "Do more acting" is a wish.',
        board: {
          title: 'Where to go next',
          lines: [
            'Audition: community theater, school, a club',
            'Learn: THEA 201 Voice & Movement',
            'Use it: talks, interviews, sales, teaching',
            'Pick one step and put a date on it',
          ],
        },
      },
      { say: 'Come to the table one last time. Let us practice the 45-second story you would tell in an interview about this project.' },
      {
        lab: {
          title: 'Tell the project in 45 seconds',
          at: 0,
          intro: 'I will be the interviewer. You have three parts to your answer: situation, action and result. Build it step by step.',
          steps: [
            {
              do: 'Say the situation in one or two sentences',
              see: 'You say: "I wanted proof that I could prepare a performance on my own, so I set a four-week project." The professor nods and waits.',
            },
            {
              do: 'Say what you did, specifically',
              ask: 'Which action sentence is best?',
              replies: [
                'I tried my best and it went fine',
                'I chose a piece, rehearsed most days, kept a log and revised after feedback',
                'Things just worked out',
              ],
              right: 1,
              why: 'It names specific things you did, in order. Vague words like "tried my best" say nothing an interviewer can picture or check.',
            },
            {
              do: 'Finish with the result',
              see: 'You say: "I delivered a 90-second self-tape on time, and I use the same plan for talks at work." The professor smiles. Forty-five seconds, exactly.',
            },
          ],
          record: 'In your own words: which part of your story would an employer care about most?',
          after: 'Situation, action, result. A simple shape that turns any project into proof.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the one line you would put on your résumé about this project, starting with a verb.',
          example: 'Prepared, rehearsed and self-taped a 90-second monologue over four weeks, revising after viewer feedback.',
        },
      },
      {
        code: {
          title: 'Write your résumé line and next step',
          kind: 'write',
          prompt: 'Write two parts: a Résumé line that starts with a verb and tells what you did, and a Next step with a date. Label them "Résumé:" and "Next:".',
          starter: 'I did a project.',
          tests: [
            { name: 'Has Résumé:', uses: 'r[ée]sum[ée]\\s*:', flags: 'i' },
            { name: 'Has Next:', uses: 'next\\s*:', flags: 'i' },
            { name: 'Mentions the monologue or tape', uses: '\\b(monologue|tape|self-tape|video)\\b', flags: 'i' },
            { name: 'Has a date or time frame', uses: '\\b(by|before|within|week|month|April|May|June|Friday|Monday)\\b', flags: 'i' },
            { name: 'At least 20 words', words: [20, null] },
          ],
          hints: [
            'Two labeled lines. The résumé line starts with a verb like "Prepared" or "Self-taped".',
            'Try: "Résumé: Prepared and self-taped a 90-second monologue. Next: send it to one local audition by the end of the month."',
          ],
          solution: 'Résumé: Prepared, rehearsed and self-taped a 90-second monologue over four weeks, revising after viewer feedback.\nNext: send the tape to one local audition by the end of next month.',
          review: 'Is the résumé line true, specific and verb-first, and is the next step concrete with a time frame? It should not promise things not done.',
          after: 'That is finished work with a next step. Send it, and keep going.',
        },
      },
    ],
    recap: [
      'Do a proper warm-up, record a few takes, and choose the most alive, not the most polished.',
      'Name and package the work so a stranger can open it and understand it quickly.',
      'Describe it truthfully as a résumé line, a portfolio piece and a 45-second interview story.',
      'Choose one next step with a date: an audition, THEA 201, or the same skills at work.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your best finished work to show to others' },
      { term: 'package', means: 'to organize and name finished work so it is easy to open and read' },
      { term: 'next step', means: 'one small action with a date that moves a goal forward' },
      { term: 'résumé line', means: 'one verb-first sentence that says what you did' },
    ],
    homework: {
      deed: 'Record the final take, package it and write your résumé line',
      how: '1. Warm up, then record three final takes; pick the most alive. 2. Name it LastName_FirstName_Monologue and save it with your prep sheet and résumé in one folder. 3. Write one résumé line and one 45-second interview story. 4. Show the video to one person. 5. Write your next step with a date.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Before a rehearsal, which warm-up step does the most to release tension for speaking?',
    replies: [
      'Rolling the shoulders, shaking out the hands, and breathing low and slowly',
      'Clenching every muscle until it hurts',
      'Reading the script silently once',
      'Talking as loudly as possible',
    ],
    right: 0,
    why: 'Releasing tension in the body and breathing low prepares you to respond. Clenching adds tension, and reading silently or shouting does not release it.',
  },
  {
    ask: 'In the repetition exercise, partners say a simple phrase again and again. Where does the changing feeling come from?',
    replies: [
      'The actors agree on it beforehand',
      'Each actor tries to speak louder',
      'The script',
      'Each actor really noticing and reacting to the other',
    ],
    right: 3,
    why: 'Repetition trains listening. The shifts come from what each partner actually does and says, not from plans or a script.',
  },
  {
    ask: 'Which is a strong, playable objective for a character who wants a friend to stop gossiping about her?',
    replies: [
      'To feel hurt',
      'To be a good person',
      'To get her friend to stop',
      'To sit down',
    ],
    right: 2,
    why: 'An objective is an action aimed at another person, written as a verb. "To get her friend to stop" can succeed or fail. A feeling or a location gives nothing to play.',
  },
  {
    ask: 'A character asks nicely for a favor and is refused. She then jokes, and then pleads. What are the jokes and the pleading?',
    replies: [
      'Obstacles',
      'Tactics',
      'Stakes',
      'Beats of silence',
    ],
    right: 1,
    why: 'Tactics are the different things a character tries to get the objective. The refusal is the obstacle, and what she could lose is the stakes.',
  },
  {
    ask: 'What does it mean when two actors say the "turn" of a scene is at a certain line?',
    replies: [
      'The actor must turn to face the audience',
      'The scene is over',
      'That is the moment something changes, so the objective or tactic must change',
      'The director calls a break',
    ],
    right: 2,
    why: 'The turn is where new information or a shift in feeling changes the situation. It starts a new beat, and the character must respond to it.',
  },
  {
    ask: 'A good scene partner does which of these?',
    replies: [
      'Plans the next line while the partner speaks',
      'Looks at the floor to stay focused',
      'Plays the scene to the audience, not the partner',
      'Listens, makes eye contact, and answers from what was just heard',
    ],
    right: 3,
    why: 'Scene work is give and take. You respond to what your partner actually does. Planning ahead, looking down or playing out to the audience breaks the connection.',
  },
  {
    ask: 'Which steps put rehearsal in the right order?',
    replies: [
      'Perform, memorize, read, block',
      'Memorize, perform, read, rest',
      'Read aloud and find beats, work on your feet with the script, then go off book',
      'Go off book, read for the first time, then discuss',
    ],
    right: 2,
    why: 'Actors usually understand the scene first, then get on their feet with the script, and memorize last, by objective. Memorizing before understanding leads to flat, rote lines.',
  },
  {
    ask: 'Which monologue is the best choice for an audition that asks for one to two minutes?',
    replies: [
      'A piece about 150 to 300 words, with a want, a listener, and a turn',
      'A long piece of about 1,500 words that you can cut on the spot',
      'A single sentence repeated',
      'Any piece, as long as it is famous',
    ],
    right: 0,
    why: 'One to two minutes is roughly 150 to 300 words. A good choice has a want, a listener, and a turn, so there is something to play. A famous piece is no better if it does not fit you.',
  },
  {
    ask: 'At an audition, what is "slating"?',
    replies: [
      'Cutting the monologue to fit the time',
      'Saying your name and the piece you will perform',
      'Walking off the stage',
      'Handing in your headshot after the show',
    ],
    right: 1,
    why: 'To slate is to introduce yourself and your piece to the panel before you begin. It is also a moment to breathe and settle.',
  },
  {
    ask: 'You forget a line in the middle of your audition monologue. What is the best choice?',
    replies: [
      'Stop, apologize, and start over',
      'Run off the stage',
      'Say it was the panel\'s fault',
      'Take a breath, stay in character, and find your next thought',
    ],
    right: 3,
    why: 'Panels expect small slips and want to see calm professionalism. Staying present shows skill. Apologizing and restarting makes the slip bigger.',
  },
  {
    ask: 'Which objective can a scene partner actually give you or refuse?',
    replies: [
      'I want to feel confident',
      'I want to be a good actor',
      'I want my coach to put me in the game',
      'I want the scene to be nice',
    ],
    right: 2,
    why: 'It has a verb, a person and a result that person can grant or deny. The others are feelings or hopes about yourself, which cannot be played on someone.',
  },
  {
    ask: 'A director says, "I did not believe you." What is the best first step?',
    replies: [
      'Argue that you meant it',
      'Speak louder',
      'Ask about the moment, then check your objective and stakes there',
      'Memorize the line again',
    ],
    right: 2,
    why: 'Disbelief usually means the choice was general or empty at that moment. Find the moment, then make the want and the stakes specific. Volume rarely fixes it.',
  },
  {
    ask: 'In a script, the line "You said that last time" most clearly gives the actor what?',
    replies: [
      'The weather',
      'A clue about history that shapes how the character plays the scene',
      'The set design',
      'A stage direction for lighting',
    ],
    right: 1,
    why: 'Words like "last time" are clues in the given circumstances. They tell you what happened before the scene and why your character behaves as they do.',
  },
  {
    ask: 'You must learn a one-minute speech in a busy week. Which plan works best?',
    replies: [
      'Reread it ten times on the last night',
      'Short sessions on several days: cover the page, say it aloud, and say it cold the next day',
      'Copy the tone of your first reading every time',
      'Learn it in the car without saying it aloud',
    ],
    right: 1,
    why: 'Short, spaced sessions with active recall and sleep between them build memory. Rereading mostly trains recognition, and a copied tone makes delivery flat.',
  },
  {
    ask: 'After watching your own tape, which review is the most useful?',
    replies: [
      'It was awful',
      'It was perfect',
      'At 0:40 I rush the turn; I will breathe before it and try again',
      'Everyone else is better',
    ],
    right: 2,
    why: 'A useful review names a moment and one action to try. Harsh or glowing words give you nothing to do, and one clear change is easy to test.',
  },
  {
    ask: 'A casting notice asks for a one-minute monologue and a résumé. You have only a school play and a class on your résumé. What do you do?',
    replies: [
      'Add a made-up lead role so it looks stronger',
      'List the true items, lead with your training, and keep it to one page',
      'Skip the résumé',
      'Send a five-page résumé',
    ],
    right: 1,
    why: 'True, small credits are expected at the start, and training counts. False credits are easy to check and can cost you the audition and your reputation.',
  },
  {
    ask: 'Your self-tape looks dark because a bright window is behind you. What is the simplest fix?',
    replies: [
      'Turn so the light falls on your face from the front',
      'Add a filter',
      'Speak more softly',
      'Move farther from the phone',
    ],
    right: 0,
    why: 'Directors need to see your eyes and face. Light from the front, near the camera, does that. A window behind you turns you into a silhouette.',
  },
  {
    ask: 'In rehearsal, a scene calls for a shove. What should happen first?',
    replies: [
      'Do it at full speed to see how it feels',
      'Improvise it on opening night',
      'Talk it through, agree on exact moves, and walk it slowly',
      'Ask another actor to give you notes on it',
    ],
    right: 2,
    why: 'Safe stage contact is planned and slow first. Agreeing every move protects both actors and lets the moment repeat the same way every night.',
  },
  {
    ask: 'You have to give a three-minute update at work. Which preparation uses actor\'s skills best?',
    replies: [
      'Read seven facts as fast as you can',
      'Know what you want the team to do, pick three points, rehearse aloud and end with a clear ask',
      'Apologize first, then improvise',
      'Memorize every word of a long script',
    ],
    right: 1,
    why: 'An objective tells you what to keep. Three points are remembered, rehearsing aloud builds ease, and a plain ask turns the talk into a decision.',
  },
  {
    ask: 'An interviewer asks, "Tell me about a project you finished." Which answer uses the monologue project best?',
    replies: [
      'I am just naturally good at performing',
      'It was a while ago and I do not remember much',
      'I set a four-week goal, rehearsed on a schedule, took feedback, revised and delivered on time',
      'I did some acting once and it went fine',
    ],
    right: 2,
    why: 'It names specific actions in order: goal, plan, practice, feedback, revision and delivery. Those show skills an employer can picture and trust.',
  },
];
