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
];
