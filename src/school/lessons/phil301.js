// PHIL 301 — Knowledge, Mind & Reality. Professor Soraya Vandekamp, the
// Seminar Room in the Atheneum (stations: the demonstration table, the round
// table; Jun the graduate assistant; the ship puzzle on show). Epistemology
// (knowledge as justified true belief, Gettier, and the replies); metaphysics
// (time, causation and personal identity); philosophy of mind (the hard
// problem, Nagel, Mary's room, functionalism); and science, AI and the limits
// of explanation (Turing, Searle, what explaining is). PHIL 101 posed doubt
// and the mind-body puzzle in plain words, PHIL 201 gave the tools of logic,
// PHIL 202 told the history up to Kant: this class takes the live questions
// as philosophers argue them now. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phil301-1',
    title: 'Epistemology: knowledge, belief and justification',
    minutes: 13,
    goals: [
      'State the “justified true belief” analysis of knowledge and why it seemed right',
      'Use a Gettier case to show where it fails',
      'Compare the main replies: reliabilism and the demand for no luck',
    ],
    steps: [
      {
        say: 'Welcome to PHIL 301. You know the history now, so we can argue the way philosophers do today. First question: what is knowing?',
        board: {
          title: 'PHIL 301 · Lesson 1: What Is Knowledge?',
          lines: [
            'Knowledge as justified true belief (JTB)',
            'Gettier cases: JTB without knowledge',
            'Replies: reliability and no luck',
          ],
        },
      },
      { say: 'You say you know your phone number, that a friend is home, that the earth is round. Those are very different claims. What do they share?' },
      { say: 'Start with a tidy idea, a version of which Plato weighs in his Theaetetus. For you to know something, three things must hold. Here they are.' },
      {
        say: 'This is the traditional analysis. Copy it down.',
        board: {
          title: 'Knowledge as JTB',
          lines: [
            'S knows that p when:',
            '1. p is true (you cannot know what is false)',
            '2. S believes p',
            '3. S is justified in believing p (has good reasons)',
          ],
        },
      },
      { say: 'Check each part. If you only believed it and it were false, that is a mistake, not knowledge. If you believed it but had no reason, that is a guess.' },
      {
        check: {
          ask: 'Before a fair coin is tossed, Maya feels sure it will land heads, though she has no reason to think so. It lands heads. Which part of JTB fails?',
          replies: [
            'Truth',
            'Belief',
            'Justification: she had no good reason',
            'None; she knew',
          ],
          right: 2,
          why: 'Her belief was true, and she held it. But a hunch about a fair coin has no good reasons behind it, so she did not know. This is why justification is on the list.',
        },
      },
      { say: 'By the mid-1900s, JTB was widely held as the standard analysis. Then in 1963 Edmund Gettier of Wayne State University published a three-page paper.' },
      { say: 'He gave cases of justified true belief where someone clearly does not know. Here is the classic shape in a simple form. Then you try it.' },
      {
        lab: {
          title: 'The stopped clock at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun has an old clock. Bertrand Russell used a case like this to test whether true belief with good reasons is enough.',
          steps: [
            {
              do: 'Look at the clock as you walk in',
              see: 'It reads 2:00. You glance at it, as you always do, and you believe it is two. You have always found it reliable.',
            },
            {
              do: 'Jun reveals the catch',
              see: 'Unknown to you, the clock stopped exactly twelve hours ago. By sheer coincidence, you happened to look at the one moment when it is right.',
            },
            {
              do: 'Check the three conditions',
              ask: 'Is your belief “it is two o’clock” true, believed, and justified?',
              replies: ['Yes, all three', 'No, it is not true', 'No, you do not believe it'],
              right: 0,
              why: 'It is true (it is two), you believe it, and you had good reason: the clock has always been right. JTB says you know.',
            },
            {
              do: 'Ask whether you really know',
              ask: 'Do you actually know the time?',
              replies: ['Yes, since all three hold', 'No, you were right by luck', 'It depends on the clock’s brand'],
              right: 1,
              why: 'Most people say no: the clock is broken, and your belief is true by accident. If JTB can hold without knowledge, JTB is not enough. That is the Gettier problem.',
            },
          ],
          record: 'In your own words: what is missing in the stopped clock case that real knowledge has?',
          after: 'That is the Gettier problem. Philosophers have argued about the fix ever since, and no answer has convinced everyone.',
        },
      },
      {
        say: 'Here is the pattern. In every Gettier case the belief is justified and true, but the truth is connected to the justification only by luck.',
        board: {
          title: 'The Gettier problem',
          lines: [
            'A belief with good reasons that is true by luck',
            'JTB is met, yet we say “no knowledge”',
            'So JTB is not sufficient for knowledge',
            'Fix 1: add a fourth condition. Fix 2: replace justification',
          ],
        },
      },
      { say: 'One reply is reliabilism, linked to Alvin Goldman: knowledge is true belief produced by a reliable process, like good eyesight or sound reasoning.' },
      { say: 'Check it on the clock. Reading a stopped clock is not a reliable process, so no knowledge, though your reasons seemed good. That fits our verdict.' },
      {
        say: 'Another reply says knowledge rules out luck. Your belief must be safe: one that could not easily have been false.',
        board: {
          title: 'Two fixes',
          lines: [
            'Reliabilism: belief produced by a reliable process',
            'Anti-luck: the belief could not easily have been false',
            'Both rule out the stopped clock',
            'Each has hard cases, so the debate goes on',
          ],
        },
      },
      {
        check: {
          ask: 'You read the temperature from a thermometer that works perfectly and see 70°F, which is correct. Why does a reliabilist count this as knowledge?',
          replies: [
            'The belief is produced by a reliable process and is true',
            'The number looks round',
            'Thermometers are expensive',
            'You wanted it to be 70',
          ],
          right: 0,
          why: 'A well-working thermometer is a reliable process. A stopped clock is not, even if it happens to be right. That is the whole difference the reliabilist points to.',
        },
      },
      {
        solve: {
          title: 'Name the problem',
          prompt: 'Cases where someone has a justified true belief but seems not to know are named for the philosopher who published them in 1963. What is his surname?',
          answer: 'Gettier',
          accept: ['Gettier cases', 'Gettier problem', 'Edmund Gettier'],
          hints: [
            'He taught at Wayne State University, and his paper was about three pages long.',
            'It begins with G, and it is the name on the board.',
          ],
          solution: 'Gettier. Edmund Gettier’s 1963 paper “Is Justified True Belief Knowledge?” gave cases where all three conditions hold but we deny knowledge, so JTB is not enough.',
          after: 'Three pages that reorganized a field. Short papers can be powerful.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is a Gettier case, and what does it show about the definition of knowledge as justified true belief?',
          look: ['justified', 'true', 'belief', 'luck', 'accident', 'not enough'],
          model: 'A Gettier case is one where someone has a justified true belief, but it is true only by luck, so we judge that they do not know. It shows JTB is not enough for knowledge. Something more is needed, like a reliable process or no luck.',
        },
      },
      { say: 'Next, we step from what we know to what there is: time, cause, and what makes you the same person you were at six.' },
    ],
    recap: [
      'The traditional analysis says to know that p, p must be true, you must believe it, and you must be justified.',
      'Gettier’s 1963 cases show someone can meet all three and still not know, because the belief is true by luck.',
      'Replies include reliabilism (a reliable process) and anti-luck views; philosophers have not settled on one.',
    ],
    words: [
      { term: 'epistemology', means: 'the study of knowledge, belief and justification' },
      { term: 'justification', means: 'having good reasons or evidence for a belief' },
      { term: 'JTB', means: 'justified true belief: the traditional analysis of knowledge' },
      { term: 'Gettier case', means: 'a case of justified true belief that is true by luck and so seems not to be knowledge' },
      { term: 'reliabilism', means: 'the view that knowledge is true belief produced by a reliable process' },
      { term: 'epistemic luck', means: 'being right by accident, not because of good reasons or a good process' },
    ],
    homework: {
      deed: 'Write your own Gettier-style case and test it on a friend',
      how: 'Build a short story with a person who has good reasons for a belief that is true only by coincidence (a stopped clock, a trick, a lucky mix-up). Write it in five sentences. Read it to a friend and ask: does she know? Record the answer and why.',
      link: 'https://plato.stanford.edu/entries/knowledge-analysis/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phil301-2',
    title: 'Metaphysics: time, causation and personal identity',
    minutes: 14,
    goals: [
      'Contrast two pictures of time and say what each says about the past and future',
      'Compare a regularity view of cause with a counterfactual test',
      'Evaluate competing answers to what makes you the same person over time',
    ],
    steps: [
      {
        say: 'Metaphysics asks what there is and what it is like. Today: what is time, what is it for one thing to cause another, and what makes you you?',
        board: {
          title: 'PHIL 301 · Lesson 2: What There Is',
          lines: [
            'Time: is only the present real?',
            'Cause: what links event to event?',
            'Identity: what keeps you the same person?',
          ],
        },
      },
      { say: 'Time first, briefly. One view, presentism, says only the present exists. The past is gone and the future has not happened.' },
      {
        say: 'The other view, eternalism, says past, present and future are all equally real. “Now” is just where you stand, like “here.”',
        board: {
          title: 'Two pictures of time',
          lines: [
            'Presentism: only the present exists',
            'Eternalism: past, present and future are all real',
            '“Now” on that view is a point of view, like “here”',
            'Physics bears on this, but does not settle it',
          ],
        },
      },
      { say: 'Cause next. The regularity view, from Hume: C causes E if events like C are always followed by events like E. In 1973 David Lewis offered a test.' },
      {
        say: 'This is the counterfactual test. Use it on a case.',
        board: {
          title: 'The counterfactual test',
          lines: [
            'C caused E if: had C not happened, E would not have',
            'A match is struck and lights; no strike, no flame',
            'Test it with “what if not?”',
            'Trouble: a backup cause waiting to act (preemption)',
          ],
        },
      },
      {
        check: {
          ask: 'A rooster crows every dawn, and every dawn the sun rises. Does the counterfactual test say the crowing caused the sunrise?',
          replies: [
            'Yes, since they always go together',
            'No, since had the rooster not crowed, the sun would still have risen',
            'Yes, since the rooster came first',
            'The test cannot say',
          ],
          right: 1,
          why: 'A simple regularity view seems to count crow-then-dawn as cause and effect. The counterfactual test asks what would happen without the crow: the sun rises anyway.',
        },
      },
      { say: 'Now the one that touches you most. Philosophers call it personal identity: what makes the person tomorrow the same person as you?' },
      {
        lab: {
          title: 'The ship, and then you',
          at: 0,
          intro: 'Come to the demonstration table, where the ship of Theseus model sits. We will change one plank at a time. Then I will ask about you.',
          steps: [
            {
              do: 'Replace the first plank',
              see: 'The ship is still the ship. A single plank is no big change, and the crew would say it is the same boat.',
            },
            {
              do: 'Keep replacing planks, one by one',
              see: 'After many years not one original plank is left. Each swap seemed harmless, yet nothing of the old wood remains.',
            },
            {
              do: 'Jun rebuilds a ship from the old planks',
              ask: 'Now two ships stand in the harbor. Which has the best claim to be “the original”?',
              replies: ['The one that kept its shape and history', 'The one rebuilt from the old planks', 'Philosophers have argued for both, and no answer is forced'],
              right: 2,
              why: 'Thomas Hobbes described this version. Both candidates have something: continuity of form, or of matter. The case shows our idea of “same thing” has more than one strand.',
            },
            {
              do: 'Apply it to a person',
              see: 'Many cells in your body are replaced over the years, though many neurons last a lifetime. Yet you say you are the same person.',
            },
          ],
          record: 'In your own words: what do you think makes you the same person as the child in your oldest photo?',
          after: 'Nobody has solved this, and that is why it is still on a philosophy syllabus. Let us look at the main answers.',
        },
      },
      { say: 'Here is where the ship puzzle bites. Your cells turn over, your opinions change, your memories fade. What is the thread that holds you together?' },
      {
        say: 'John Locke proposed that what makes you the same person is memory and consciousness of past actions, not body or soul. Copy it, and its trouble.',
        board: {
          title: 'Locke on personal identity',
          lines: [
            'Same person: connected by memory and consciousness',
            'Reid’s case: a boy is flogged; as an officer he recalls it;',
            'as a general he recalls the officer, not the boy. Same person?',
            'Fix: overlapping chains of memory and character',
          ],
        },
      },
      { say: 'Derek Parfit pushed it in Reasons and Persons (1984). What if a machine scanned you, destroyed you, and rebuilt you perfectly on Mars?' },
      {
        say: 'He argued that what matters is psychological continuity, not a strict “same person.” That shocked many. Here are the three rival answers.',
        board: {
          title: 'What makes you the same person?',
          lines: [
            'Body: the same living animal (animalism)',
            'Memory: Locke’s chain of consciousness',
            'Psychological continuity: Parfit’s overlapping links',
            'Each gets some cases right and some wrong',
          ],
        },
      },
      { say: 'Notice the method: build a case where a theory gives a strange verdict, then ask whether the theory or our reaction should give way.' },
      {
        check: {
          ask: 'A rival view holds that you are your living body, an animal. What is a problem for that view?',
          replies: [
            'Bodies never change',
            'It seems to say that a person whose brain is moved into a new body is not the same person',
            'Animals do not exist',
            'Memory is impossible',
          ],
          right: 1,
          why: 'If you are the animal, the person goes with the animal. Many feel instead that you would go with your mind. Each theory gets some cases right and some wrong.',
        },
      },
      {
        solve: {
          title: 'Count the candidates',
          prompt: 'Theseus’s ship has every plank replaced, one by one. The old planks are collected and reassembled into a second ship. How many ships now have a serious claim to be Theseus’s original?',
          answer: 2,
          accept: ['two'],
          hints: [
            'One ship has continuity of form and history. The other is made of the original planks.',
            'The answer is the number of rival candidates, not the number of planks.',
          ],
          solution: 'Two: the repaired ship (continuous in form and use) and the reassembled ship (same original matter). That is why the case is a puzzle and not a riddle with one right answer.',
          after: 'Hobbes added the second ship in the 1600s. Now you see why persons raise the same problem.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The teleporter',
          kind: 'write',
          prompt: 'A machine will destroy you here and build an exact copy on Mars. Would the person who wakes up be you? Give your answer, a reason, and name one theory (memory, body or psychological continuity) in it.',
          starter: 'I would step in the machine.',
          tests: [
            { name: 'At least 70 words', words: [70, null] },
            { name: 'Takes a clear side (would or would not be me)', uses: '\\b(would (not )?be (me|you)|be me|be you|is me|is not me|isn.t me|not me|not you|same person|not the same|am not|still me|would (not )?survive|would die|just a copy|merely a copy|only a copy|a copy)\\b', flags: 'i' },
            { name: 'Names a theory or what matters', uses: '\\b(memory|memories|body|continuity|psychological|brain|Parfit|Locke)\\b', flags: 'i' },
            { name: 'Gives a reason with “because” or “since”', uses: '\\b(because|since)\\b', flags: 'i' },
            { name: 'Considers an objection', uses: '\\b(however|but|objection|although|critic|on the other hand)\\b', flags: 'i' },
          ],
          hints: [
            'Say in your first sentence whether the Mars person is you, and why.',
            'Name what you think matters: your memories, your body, or the whole psychological pattern.',
            'End with the best objection to your view and a short answer to it.',
          ],
          solution: 'I think the person on Mars would be me, because what matters is psychological continuity: the same memories, character and plans, carried on without a break. On this view the atoms are not special, since my own atoms are replaced all the time. The best objection is that I would be destroyed and a mere copy would be made, so my life would end. However, if the copy is exact, nothing that I care about is lost. A body theorist would disagree, but I find continuity more persuasive.',
          review: 'Look for a clear stand, a named theory (memory, body, psychological continuity), a reason, and the strongest objection answered. Either answer can be well argued.',
          after: 'Parfit thought the question has no deeper fact behind it. Whether you agree is up to you, and that is the work.',
        },
      },
      {
        note: {
          prompt: 'Which of the three, body, memory or psychological continuity, comes closest to how you think of yourself? Write why.',
          example: 'Memory, mostly. If I lost my memories I would feel I was someone new, even in the same body.',
        },
      },
      { say: 'Next time, the most personal problem of all: why is there something it is like to be you?' },
    ],
    recap: [
      'Presentism says only the present is real; eternalism says past, present and future are all real, and “now” is a point of view.',
      'The counterfactual test says C caused E if E would not have happened without C; mere regular succession is not enough.',
      'Locke grounded identity in memory, Parfit in psychological continuity, and others in the body; each theory has hard cases.',
    ],
    words: [
      { term: 'metaphysics', means: 'the study of what exists and what it is like' },
      { term: 'presentism', means: 'the view that only the present moment is real' },
      { term: 'eternalism', means: 'the view that past, present and future are all equally real' },
      { term: 'counterfactual', means: 'a claim about what would have happened if something had been different' },
      { term: 'personal identity', means: 'what makes a person at one time the same person at another' },
      { term: 'psychological continuity', means: 'overlapping links of memory, character and intention over time' },
    ],
    homework: {
      deed: 'Run the ship test on an object you own and on yourself',
      how: 'Pick something you have repaired or rebuilt (a bike, a guitar, a pair of boots). Write what stays the same. Then ask two people: if every part were replaced, is it the same one? Record what each says and what theory you think they used.',
      link: 'https://plato.stanford.edu/entries/identity-personal/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phil301-3',
    title: 'Philosophy of mind: consciousness and the brain',
    minutes: 13,
    goals: [
      'Separate the easy problems of the mind from the hard problem of consciousness',
      'Explain what Nagel’s bat and Mary’s room are meant to show',
      'Compare the identity theory with functionalism and name a scientific theory of consciousness',
    ],
    steps: [
      {
        say: 'You have a brain, and you have experiences: the red of a tomato, the ache of a bruise. How are the two related? Welcome to philosophy of mind.',
        board: {
          title: 'PHIL 301 · Lesson 3: Mind and Brain',
          lines: [
            'The hard problem of consciousness',
            'Nagel’s bat and Mary’s room',
            'The identity theory and functionalism',
            'How scientists study it now',
          ],
        },
      },
      { say: 'Neuroscience has explained much about how you see, remember or decide. Philosophers call those the easy problems: hard work, but solvable.' },
      { say: 'In 1995 David Chalmers pointed to a harder one: why is any of that processing accompanied by an inner experience at all?' },
      { say: 'Say the brain sorts the signals from your eyes perfectly. We can explain that as machinery. The puzzle is why you also see red.' },
      {
        say: 'Here is the contrast. Copy it.',
        board: {
          title: 'Easy vs. hard',
          lines: [
            'Easy: how the brain sorts signals, stores memory, guides action',
            'Hard: why there is something it is like to feel at all',
            'The felt qualities are called “qualia”: the feel of red, of pain',
            'Is the hard problem real? Philosophers disagree',
          ],
        },
      },
      { say: 'In 1974 Thomas Nagel asked, “What is it like to be a bat?” We can learn how echolocation works. Can we learn what it feels like?' },
      {
        check: {
          ask: 'What is Nagel’s point about the bat?',
          replies: [
            'Bats are not conscious',
            'A full physical account might still omit what it is like to be a bat',
            'Echolocation does not exist',
            'Humans can read a bat’s mind',
          ],
          right: 1,
          why: 'Nagel thought a complete physical description may leave out the point of view of the one who experiences. That gap is the target of the hard problem.',
        },
      },
      {
        lab: {
          title: 'Mary’s room at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun will read Frank Jackson’s 1982 thought experiment about Mary, the color scientist.',
          steps: [
            {
              do: 'Meet Mary in her black-and-white room',
              see: 'Mary has lived her whole life in a room with only black, white and gray. She is the world’s best scientist of color vision and knows every physical fact about how it works.',
            },
            {
              do: 'Open the door and show her a red tomato',
              ask: 'When Mary first sees red, does she learn something new?',
              replies: ['Yes, what red looks like', 'No, she already knew everything', 'Only if she is bored'],
              right: 0,
              why: 'Most people feel she learns what it is like to see red. If so, there are facts about experience that physical facts did not include. That is Jackson’s argument.',
            },
            {
              do: 'Hear the physicalist reply',
              see: 'Jun reads one reply: Mary gains a new ability or a new way of knowing the same facts, not a new fact. Another reply: our imagination of “knowing everything” is too weak.',
            },
            {
              do: 'Weigh the two',
              ask: 'If the physicalist reply is right, what is Mary’s new knowledge?',
              replies: ['A new skill or way of knowing something she already knew', 'A fact that no physical science could state', 'Nothing at all'],
              right: 0,
              why: 'The ability reply says seeing red gives her know-how, such as recognizing and imagining red, not a new fact about the world. Whether that is satisfying is exactly the debate.',
            },
          ],
          record: 'In your own words: did Mary learn a new fact, or only a new ability? Why?',
          after: 'Neither camp has won. Jackson himself later gave up the argument, yet it remains one of the most discussed thought experiments.',
        },
      },
      {
        say: 'Mary and the bat point the same way. Keep the argument in a line you can copy.',
        board: {
          title: 'The knowledge argument',
          lines: [
            '1. Mary knows every physical fact about color vision',
            '2. Seeing red, she learns something new',
            '3. So not every fact is a physical fact',
            'Replies: ability view; old fact, new way of knowing',
          ],
        },
      },
      { say: 'Now the main theories. Physicalism says the mind is physical. Its simplest form, the identity theory, says mental states just are brain states.' },
      {
        say: 'Functionalism, from Hilary Putnam and others, says what makes a state mental is the job it does, not what it is made of. A mind is like software.',
        board: {
          title: 'Theories of mind',
          lines: [
            'Physicalism: the mind is wholly physical',
            'Identity theory: mental states are brain states',
            'Functionalism: a state is mental by its causal role',
            'Pain = what is caused by damage, causes wincing and avoidance',
            'On functionalism, other materials might think',
          ],
        },
      },
      { say: 'Most functionalists are physicalists, but on their view silicon might do what neurons do. That is why it matters for AI, in lesson four.' },
      {
        say: 'Scientists build theories too. Global workspace theory says consciousness is information broadcast widely across the brain.',
        board: {
          title: 'How science studies consciousness',
          lines: [
            'Global workspace: information shared across the brain',
            'Integrated information: how far a system’s parts act as one',
            'Neural correlates: which brain activity goes with experience',
            'None is settled; each is tested against evidence',
          ],
        },
      },
      { say: 'Notice they are rivals, and none has won. Consciousness is one of the few big questions where science and philosophy are working on the same problem.' },
      {
        check: {
          ask: 'Why do some philosophers think functionalism might leave out something important about the mind?',
          replies: [
            'It claims minds do not exist',
            'It says only brains can think',
            'Two systems could do the same job, yet one might feel nothing',
            'It refuses to use neuroscience',
          ],
          right: 2,
          why: 'If a mind is only a role, a system playing that role should be conscious, yet we can imagine one with no inner experience. Critics say function misses the feel.',
        },
      },
      {
        solve: {
          title: 'Nagel’s question',
          prompt: 'Thomas Nagel’s 1974 paper asks, “What is it like to be a ___?” Fill in the animal. (One word.)',
          answer: 'bat',
          accept: ['a bat'],
          hints: [
            'It flies at night and navigates by echolocation.',
            'It is the only mammal that truly flies, and it hangs upside down to rest.',
          ],
          solution: 'A bat. Nagel chose it because bats sense the world by echolocation, so different from our senses that it is hard to imagine their point of view. The paper is “What Is It Like to Be a Bat?”',
          after: 'The title is famous because the question seems so simple and the answer so hard.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Describe the color red, or the taste of coffee, to someone who has never had it. Where do your words run out?',
          example: 'I can say coffee is bitter and warm, but the experience itself I can only point at, which is what the hard problem is about.',
        },
      },
      { say: 'Next, we point these questions at a machine: can it think, and what would it take to explain a mind?' },
    ],
    recap: [
      'Easy problems explain what the brain does; the hard problem asks why any of it is accompanied by experience at all.',
      'Nagel’s bat and Jackson’s Mary suggest that physical facts may leave out what it is like; physicalists reply with the ability view and others.',
      'The identity theory says mental states are brain states; functionalism says they are defined by their role, which is why it matters for AI.',
    ],
    words: [
      { term: 'qualia', means: 'the felt qualities of experience, like the redness of red or the sting of pain' },
      { term: 'hard problem', means: 'Chalmers’s name for why physical processing is accompanied by experience at all' },
      { term: 'physicalism', means: 'the view that everything, including the mind, is physical' },
      { term: 'functionalism', means: 'the view that a state is mental because of its causal role, not what it is made of' },
      { term: 'echolocation', means: 'sensing the world by sending out sounds and listening to their echoes, as bats do' },
      { term: 'global workspace', means: 'a scientific theory that consciousness is information broadcast widely across the brain' },
    ],
    homework: {
      deed: 'Read about Mary’s room and write which reply persuades you',
      how: 'Read the first sections of the Stanford Encyclopedia entry on the knowledge argument, or any 1000-word summary of Mary’s room. Write a paragraph: does Mary learn a new fact or an ability? Name the reply that persuades you most and one objection to it.',
      link: 'https://plato.stanford.edu/entries/qualia-knowledge/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phil301-4',
    title: 'Science, AI and the limits of explanation',
    minutes: 14,
    goals: [
      'Explain the Turing test and Searle’s Chinese room, and where each is strong or weak',
      'Separate intelligence, understanding and consciousness when talking about machines',
      'Say what makes a good scientific explanation and where explanation seems to run out',
    ],
    steps: [
      {
        say: 'We end where philosophy meets engineering. Can a machine think? And what would it even take to explain how a mind works?',
        board: {
          title: 'PHIL 301 · Lesson 4: Machines and Explanation',
          lines: [
            'The Turing test (1950)',
            'Searle’s Chinese room (1980)',
            'Intelligence, understanding, consciousness',
            'What makes a good explanation',
          ],
        },
      },
      { say: 'In 1950 Alan Turing swapped “Can machines think?” for a game. A judge chats by text with a human and a machine. Can the judge tell which is which?' },
      { say: 'If the judge cannot reliably tell, Turing argued, we have little ground to deny it thinks. He called it the imitation game, now the Turing test.' },
      {
        say: 'It is a behavior test. Notice what it measures and what it leaves out.',
        board: {
          title: 'The Turing test',
          lines: [
            'A judge converses by text with a human and a machine',
            'If the judge cannot tell, the machine passes',
            'Measures: conversation. Leaves out: inner life',
            'Objection: can behavior alone show thinking?',
          ],
        },
      },
      { say: 'In 1980 John Searle gave an objection that became famous. Let us stage it. Jun will play the person in the room.' },
      {
        lab: {
          title: 'The Chinese room at the round table',
          at: 1,
          intro: 'Come to the round table. Jun will sit in a closed room with a rulebook. You pass in cards. Searle’s question: does the room understand?',
          steps: [
            {
              do: 'Pass a card with Chinese writing into the room',
              see: 'Jun speaks no Chinese. He looks up the symbols in a thick English rulebook, copies out the symbols it says, and passes them back out.',
            },
            {
              do: 'Read the reply card',
              see: 'It is a fluent, sensible answer in Chinese. A native speaker outside would think someone inside understood the language.',
            },
            {
              do: 'Ask what Jun understands',
              ask: 'Does Jun understand Chinese?',
              replies: ['Yes, since his answers are fluent', 'No, he only follows rules about symbols', 'Yes, but only the rulebook'],
              right: 1,
              why: 'Jun manipulates shapes by rules and has no idea what they mean. Searle’s point: running a program that gives the right outputs is not enough for understanding.',
            },
            {
              do: 'Hear the systems reply',
              ask: 'The systems reply says the whole room (man, book, cards) understands. What does Searle’s case then leave open?',
              replies: ['Whether understanding belongs to the system as a whole', 'Whether Jun is honest', 'Whether the book is in English'],
              right: 0,
              why: 'The reply grants Jun does not understand, but claims the larger system might. Searle answered that Jun could memorize the book and still not understand. The debate continues.',
            },
          ],
          record: 'In your own words: is following rules enough for understanding? What more is there?',
          after: 'That is Searle’s thought experiment. People who build and study AI argue over it today.',
        },
      },
      { say: 'Today’s language models, trained on enormous amounts of text, write fluently. The old arguments suddenly feel practical. What should we say?' },
      {
        say: 'Separate three questions that people run together.',
        board: {
          title: 'Three different questions',
          lines: [
            'Intelligence: can it solve problems and use language?',
            'Understanding: does it grasp what the words mean?',
            'Consciousness: is there something it is like to be it?',
            'Evidence for one is not automatically evidence for another',
          ],
        },
      },
      {
        check: {
          ask: 'A chatbot writes a flawless essay on grief. Which conclusion is best supported by that alone?',
          replies: [
            'It feels grief',
            'It writes fluently about grief; understanding or feeling is a further question',
            'It is certainly conscious',
            'It certainly understands nothing',
          ],
          right: 1,
          why: 'Output shows skill with language. It does not settle understanding or experience, and ruling those out would take an argument too. Keep the three questions apart.',
        },
      },
      { say: 'Now explanation itself. To explain something in science is often to show it follows from laws and conditions, or to describe the mechanism behind it.' },
      {
        say: 'Here are some marks of a good explanation. Copy them.',
        board: {
          title: 'A good explanation',
          lines: [
            'Says why, not only that',
            'Predicts something we can check',
            'Could in principle be shown wrong (Popper)',
            'Simpler than rivals that fit the facts equally well',
          ],
        },
      },
      { say: 'Limits show up too. Two theories can fit the same evidence, so evidence alone may not choose. Weather is too sensitive to predict far ahead.' },
      { say: 'A modern limit: a model can predict well while no one can say why. That is a “black box,” and interpretability is the work of opening it.' },
      {
        check: {
          ask: 'Two theories both fit every observation made so far. Which of these is a reasonable step?',
          replies: [
            'Pick whichever you like best',
            'Seek a test where they differ; if none exists, prefer the simpler',
            'Assume both are true',
            'Abandon science',
          ],
          right: 1,
          why: 'A good scientist seeks an observation the theories disagree on. If none can be found, simplicity is a common tie-breaker. Neither is a guarantee.',
        },
      },
      {
        code: {
          title: 'Can a machine think?',
          kind: 'write',
          prompt: 'Argue for or against: “If a machine could pass the Turing test, it would think.” Use Turing or Searle, say which of intelligence, understanding or consciousness you mean, and answer one objection.',
          starter: 'A machine that passes the Turing test would think.',
          tests: [
            { name: 'At least 80 words', words: [80, null] },
            { name: 'Takes a side', uses: '\\b(would (not )?(think|show|prove|understand|be thinking|be enough|count)|does(n.t| not) (think|show|prove|understand|mean)|do(n.t| not) think|could (not )?think|can(not|.t| not)? think|(is|isn.t|is not|would be|would not be) enough|not enough|I agree|I disagree|proves?)\\b', flags: 'i' },
            { name: 'Uses Turing or Searle (or the Chinese room)', uses: '\\b(Turing|Searle|Chinese room)\\b', flags: 'i' },
            { name: 'Says which of intelligence, understanding or consciousness it means', uses: '\\b(intelligen|understand|conscious)\\w*', flags: 'i' },
            { name: 'Answers an objection', uses: '\\b(however|objection|but|critic|reply|some will say)\\b', flags: 'i' },
          ],
          hints: [
            'State your side in the first sentence, and say what “think” means: intelligence, understanding or consciousness.',
            'Use Turing’s behavior test or Searle’s room to support your side.',
            'Raise the best objection to your view and answer it in a sentence or two.',
          ],
          solution: 'Passing the Turing test would not show that a machine understands. Turing’s test measures conversation, and a machine could produce fluent answers without grasping meaning. Searle’s Chinese room shows this: a man following a rulebook gives perfect Chinese answers and understands none of it. Some will say the whole system understands, even if the man does not. However, that reply does not say why a system of rules would give rise to meaning. So I think the test shows intelligence in conversation, not understanding or consciousness.',
          review: 'Look for a clear side, the right use of Turing or Searle, a distinction between intelligence, understanding and consciousness, and an honest answer to an objection. Do not grade the side taken.',
          after: 'Notice how much of the argument was deciding what “think” means. That is half of philosophy.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does Searle say passing the Turing test would not prove understanding?',
          look: ['rules', 'symbols', 'meaning', 'understand', 'behavior', 'Chinese room'],
          model: 'Searle’s Chinese room shows that someone can follow rules for manipulating symbols and give fluent answers without knowing what the symbols mean. So correct behavior, which is all the Turing test checks, does not guarantee understanding.',
        },
      },
      { say: 'That is PHIL 301. You have the questions and the tools. Keep asking what a claim would be evidence for, and what it would leave out.' },
    ],
    recap: [
      'Turing’s test judges a machine by conversation alone; Searle’s Chinese room argues that behavior can come without understanding.',
      'Keep three questions apart: intelligence (skill), understanding (grasping meaning) and consciousness (experience).',
      'A good explanation says why, predicts something checkable and could be wrong; evidence can underdetermine theories and some systems resist prediction.',
    ],
    words: [
      { term: 'Turing test', means: 'a test where a machine passes if a judge cannot tell it from a human in conversation' },
      { term: 'Chinese room', means: 'Searle’s thought experiment: following rules for symbols without understanding them' },
      { term: 'systems reply', means: 'the reply that the whole system, not the man in the room, might understand' },
      { term: 'falsifiable', means: 'able in principle to be shown wrong by some possible observation' },
      { term: 'underdetermination', means: 'when the same evidence fits more than one theory' },
      { term: 'interpretability', means: 'work on understanding why a machine-learning model gives the answers it does' },
    ],
    homework: {
      deed: 'Play the imitation game with a chatbot and write what convinced you',
      how: 'Write five questions you would ask to tell a person from a machine. Put them to an AI chatbot (and, if you can, to a friend). Note which answers seemed human or not, and whether anything would convince you it understands. One page.',
      link: 'https://plato.stanford.edu/entries/chinese-room/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Sam has no evidence at all, only a hunch that the visiting team won last night’s game, and he believes it. They did win. Which part of the traditional analysis is missing?',
    replies: [
      'Truth',
      'Belief',
      'Justification',
      'A good memory',
    ],
    right: 2,
    why: 'A hunch is not a good reason. His belief is true and he holds it, but it is not justified, so even by the traditional analysis he does not know.',
  },
  {
    ask: 'You see a clock showing 3:00, it has always been right, and it is 3:00, but the clock stopped a day ago. What does this case show?',
    replies: [
      'You are justified and right yet do not seem to know, so JTB is not enough',
      'Clocks are never reliable',
      'You did not believe the time',
      'The belief was false',
    ],
    right: 0,
    why: 'This is a Gettier-style case: true, believed and justified, yet the truth is by luck. It shows JTB can hold without knowledge.',
  },
  {
    ask: 'Which pair of views is correctly described?',
    replies: [
      'Presentism says the future is as real as the present',
      'Eternalism says only the present exists',
      'Both say the past does not exist',
      'Presentism says only the present exists; eternalism says past, present and future are all real',
    ],
    right: 3,
    why: 'Presentism limits reality to the present; eternalism treats all times as equally real, with “now” as a point of view.',
  },
  {
    ask: 'A match is struck and it lights. By the counterfactual test, the strike caused the flame if…',
    replies: [
      'Strikes and flames often occur together',
      'Had the match not been struck, it would not have lit',
      'The match is made of wood',
      'The strike came first in time',
    ],
    right: 1,
    why: 'The test asks what would have happened without the cause. Mere regularity or order in time is not enough.',
  },
  {
    ask: 'Parfit imagined a machine that scans you, destroys you and builds an exact copy elsewhere. What did he argue about it?',
    replies: [
      'The copy is certainly a stranger',
      'You certainly die',
      'What matters in survival is psychological continuity, which the copy has',
      'Atoms alone make the person',
    ],
    right: 2,
    why: 'Parfit argued that what matters is the continuing pattern of memory, character and intention, not a strict identity of body. Many disagree.',
  },
  {
    ask: 'What does Chalmers’s “hard problem” ask?',
    replies: [
      'Why physical processing is accompanied by any experience at all',
      'How the brain stores memories',
      'How neurons fire',
      'Why people dream',
    ],
    right: 0,
    why: 'The easy problems are about function: sorting, storing, acting. The hard problem asks why any of it feels like something.',
  },
  {
    ask: 'In Mary’s room, what is the argument meant to show if Mary learns something new on seeing red?',
    replies: [
      'That color is an illusion',
      'That Mary was never a scientist',
      'That red is the best color',
      'That physical facts may leave out facts about experience',
    ],
    right: 3,
    why: 'The knowledge argument says that if Mary learns a new fact, physical facts were not the whole story. Physicalists reply that she gains an ability instead.',
  },
  {
    ask: 'A functionalist says a state is a pain because of…',
    replies: [
      'The material it is made of',
      'The person’s age',
      'Its causal role: what causes it and what it causes',
      'The color of the neurons',
    ],
    right: 2,
    why: 'Functionalism defines mental states by role. That is why, if a machine played the same role, it might count as having the state.',
  },
  {
    ask: 'In the Chinese room, the man produces fluent Chinese replies by following a rulebook. What does Searle conclude?',
    replies: [
      'Passing for a speaker does not show understanding',
      'The man now speaks Chinese',
      'The room is conscious',
      'Chinese cannot be translated',
    ],
    right: 0,
    why: 'Correct outputs from rule-following do not show the symbols are understood. That is Searle’s objection to behavior tests such as Turing’s.',
  },
  {
    ask: 'Two theories fit all the data so far. What is a good scientific response?',
    replies: [
      'Choose one at random',
      'Look for a test on which they predict different outcomes',
      'Declare the question meaningless',
      'Trust whichever is older',
    ],
    right: 1,
    why: 'Seeking a decisive test is how science sorts rival theories; when none exists, simplicity is a common tie-breaker.',
  },
];
