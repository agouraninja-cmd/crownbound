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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'phil301-5',
    title: 'Testing a knowledge claim, step by step',
    minutes: 13,
    goals: [
      'Run a four-question test on a claim to know something',
      'Separate being certain, being persuaded and knowing',
      'Spot a lucky belief in a realistic case and say why it is lucky',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you theories. This unit is practice: new cases, until the moves feel automatic. Today: knowledge claims.',
        board: {
          title: 'PHIL 301 · Practice: Test the Claim',
          lines: [
            'Four questions for any “I know that…”',
            'Certain is not the same as knowing',
            'Persuaded is not the same as justified',
            'Spot the luck, then name it',
          ],
        },
      },
      { say: 'People say “I know” all day: I know the store is open, I know she is lying. Most of those claims are never tested. We are going to test them.' },
      { say: 'Think of an editor checking a story before it runs. She does not ask whether it sounds good. She asks what the writer actually has. Be that editor.' },
      {
        say: 'Here is the checklist. Philosophers and good editors both run something like it. Copy it.',
        board: {
          title: 'The four-question test',
          lines: [
            '1. Is it true? (Not just believed)',
            '2. Does the person really believe it?',
            '3. What are their reasons, and are they good ones?',
            '4. Could it easily have been false? (Luck check)',
          ],
        },
      },
      { say: 'Questions one to three are the old JTB list. Question four is the lesson of Gettier: even good reasons can hook up to the truth by accident.' },
      {
        check: {
          ask: 'Sam says, “I know the exam is Friday.” The syllabus said Friday, but the teacher moved it to Thursday. Which question fails first?',
          replies: [
            'Is it true?',
            'Does he believe it?',
            'Does he have reasons?',
            'None of them',
          ],
          right: 0,
          why: 'He believes it and has a good reason, the syllabus. But it is false, so he cannot know it. He had a justified false belief, which is a mistake, not knowledge.',
        },
      },
      { say: 'Next, a trap. Many people think knowing means being certain. If that were true, almost nobody would know anything. Your memory can slip.' },
      {
        say: 'Most philosophers today accept fallibilism: you can know something even though you could, in principle, be wrong. Here is the contrast.',
        board: {
          title: 'Certain, persuaded, knowing',
          lines: [
            'Certain: you feel no doubt (a feeling)',
            'Persuaded: someone argued well or confidently',
            'Knowing: true, believed, well grounded, not lucky',
            'Fallibilism: you can know without being certain',
          ],
        },
      },
      {
        check: {
          ask: 'A man is completely certain a lottery ticket will win, because he dreamed it. It does win. What is the best verdict?',
          replies: [
            'He knew, because he was certain',
            'He did not know: certainty is a feeling, and a dream gives no good reasons',
            'He knew, because it was true',
            'Nobody can say',
          ],
          right: 1,
          why: 'Certainty is how sure he felt. Knowing needs good grounds. He was sure and right, but his reasons were poor, so it was luck.',
        },
      },
      { say: 'Now the luck check on a harder case. In 1976 Alvin Goldman published the barn county story, which he credited to Carl Ginet. Go to the round table.' },
      {
        lab: {
          title: 'Barn county at the round table',
          at: 1,
          intro: 'Come to the round table. Jun has laid out a model of a country road. Henry is driving along it, and we will ask what he knows.',
          steps: [
            {
              do: 'Henry looks at a barn from the road',
              see: 'He thinks, “That is a barn.” His eyesight is good, the light is fine, and it really is a barn.',
            },
            {
              do: 'Jun reveals the county',
              see: 'This county is full of fake barns: painted fronts with nothing behind. Henry has passed several and has not noticed. He happened to look at the one real barn.',
            },
            {
              do: 'Run questions one to three',
              ask: 'Is his belief true, believed and based on good reasons?',
              replies: ['Yes to all three', 'No, it is false', 'No, he does not believe it'],
              right: 0,
              why: 'It is a real barn, he believes it, and normal sight is a good reason. Questions one to three all pass.',
            },
            {
              do: 'Run question four, the luck check',
              ask: 'Could Henry easily have been wrong?',
              replies: ['Yes, a glance at the next barn would have fooled him', 'No, his eyes are perfect', 'It does not matter'],
              right: 0,
              why: 'With fakes all around, he could easily have looked at one and believed the same thing. His belief is true by luck of where he looked. Many say he does not know.',
            },
          ],
          record: 'In your own words: how is Henry’s luck different from the stopped clock’s luck?',
          after: 'Notice that nothing was wrong with his eyes or his reasoning. The luck is in the surroundings. That is why this case is so useful.',
        },
      },
      { say: 'One more caution before you write. A verdict of “does not know” is not an insult. It says the belief rests on less than it seems to.' },
      { say: 'Keep that point. Luck can sit inside you, like a guess, or outside you, like the barns. The fourth question has to look at both.' },
      {
        say: 'When you test a claim, write your verdict in a fixed order so you do not skip steps. Here is a good form.',
        board: {
          title: 'Writing up a verdict',
          lines: [
            'State the claim: “Nina knows her package is on the porch.”',
            'Run Q1–Q4, one short sentence each',
            'Name the weakest link',
            'Give the verdict: knows, does not know, or unclear',
          ],
        },
      },
      {
        code: {
          title: 'Run the four questions',
          kind: 'write',
          prompt: 'Nina’s phone says her package was delivered, so she believes it is on her porch. The courier scanned the wrong house, but a neighbor happened to carry the box to Nina’s porch. Test the claim “Nina knows the package is on her porch” with the four questions, and give a verdict.',
          starter: 'Nina knows it.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Says whether it is true', uses: 'true', flags: 'i' },
            { name: 'Mentions her reasons or evidence', uses: 'reason|evidence|justif|tracking|phone', flags: 'i' },
            { name: 'Names the luck or accident', uses: 'luck|lucky|accident|chance|coincid', flags: 'i' },
            { name: 'Gives a verdict', uses: 'does not know|doesn.t know|did not know|no knowledge|not know', flags: 'i' },
          ],
          hints: [
            'Go in order: true? believed? reasons? could it easily have been false?',
            'Her reasons seem good, the delivery notice. Where does the truth come from, though?',
            'End with “so Nina does not know, because…”',
          ],
          solution: 'The claim is true: the package really is on her porch. Nina believes it, and her reasons look good, since the tracking notice said “delivered.” But the notice pointed at the wrong house. The package got there only because a neighbor moved it by chance. She could easily have been wrong, so her belief is true by luck. My verdict: Nina does not know, even though she was justified and right. This is a Gettier-style case.',
          review: 'Look for all four questions in order, the luck located in the neighbor, and a clear verdict.',
          after: 'Clean. You found the weakest link, which is the mark of a good test.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how being certain differs from knowing, and why the fourth question, the luck check, is needed.',
          look: ['certain', 'feeling', 'reasons', 'luck', 'true', 'fallibilism'],
          model: 'Certainty is a feeling of no doubt; knowing needs a true belief on good grounds that is not right by luck. You can be certain and wrong, or know without being certain. The luck check catches cases like the barn county, where the reasons look good and the belief is true, but only by chance.',
        },
      },
      { say: 'Your homework is real practice. Next lesson we turn to cause and identity on harder cases. Same method: test the claim, name the weakest link.' },
    ],
    recap: [
      'Test a claim with four questions: is it true, believed, well grounded, and not lucky?',
      'Certainty is a feeling and persuasion is a pressure; neither is knowing.',
      'Luck can be inside you (a guess) or outside you (fake barns), so check both.',
      'Write the verdict in order and name the weakest link.',
    ],
    words: [
      { term: 'fallibilism', means: 'the view that you can know something without being certain you are right' },
      { term: 'luck check', means: 'asking whether a belief could easily have been false' },
      { term: 'weakest link', means: 'the one part of a claim to knowledge that fails or is shakiest' },
      { term: 'fake barn case', means: 'Goldman’s case of a true, justified belief that is lucky because of its surroundings' },
    ],
    homework: {
      deed: 'Test three “I know” claims you heard this week and write verdicts',
      how: '1. Collect three claims that someone said they know (a friend, a post, a news story, or your own).\n2. For each, write the four questions with one sentence each.\n3. Name the weakest link and give a verdict: knows, does not know, or unclear.\n4. Mark which claim was hardest to judge and why. Keep the page.',
      link: 'https://plato.stanford.edu/entries/knowledge-analysis/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'phil301-6',
    title: 'Cause and identity on hard cases',
    minutes: 14,
    goals: [
      'Separate a real cause from a coincidence or a common cause',
      'Apply the counterfactual test and spot a backup cause',
      'Test a theory of personal identity against a splitting case',
    ],
    steps: [
      {
        say: 'Today we practice metaphysics on hard cases. Cause first, then identity. The method: state the claim, build the case, see what the theory says.',
        board: {
          title: 'PHIL 301 · Practice: Hard Cases',
          lines: [
            'Cause or coincidence?',
            'The counterfactual test, with backups',
            'A splitting case for personal identity',
            'Always: claim, case, verdict',
          ],
        },
      },
      { say: 'Start with the most common mistake in the world: seeing two things rise together and calling one the cause of the other.' },
      {
        say: 'Here are three reasons two things can go together without one causing the other.',
        board: {
          title: 'Why things go together',
          lines: [
            'A causes B',
            'B causes A (the arrow runs backward)',
            'A third thing causes both (a common cause)',
            'Pure coincidence',
          ],
        },
      },
      { say: 'Take a town where drownings and ice cream sales both climb every summer. Nobody thinks ice cream drowns people. A third thing explains both.' },
      {
        solve: {
          title: 'Find the common cause',
          prompt: 'In a town, ice cream sales and swimming drownings both rise sharply every July and fall by November. One factor causes both to rise. In one word, what is it?',
          answer: 'weather',
          accept: ['heat', 'hot weather', 'warm weather', 'temperature', 'summer', 'warmth', 'the weather', 'the heat', 'the season', 'season'],
          hints: [
            'What changes in July that makes people want ice cream and also want to swim?',
            'It is something you could check on a thermometer.',
          ],
          solution: 'Hot weather. Warm days send people to the ice cream stand and into the water. More swimmers means more drownings. The two series match because of the common cause, not because one causes the other.',
          after: 'A common cause is the first thing to look for when two series rise together.',
        },
      },
      { say: 'Now the counterfactual test from unit one: C caused E if, had C not happened, E would not have. It works well, but it has a famous weak point.' },
      { say: 'Lewis’s stock example: Suzy and Billy each throw a rock at a bottle. Suzy’s arrives first and the bottle shatters. Billy’s was right behind.' },
      {
        lab: {
          title: 'The two rocks at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun has set up a bottle and two rocks on rails. We will run the counterfactual test on a case with a backup.',
          steps: [
            {
              do: 'Launch both rocks',
              see: 'Suzy’s rock hits the bottle first. It shatters. Billy’s rock sails through the empty space where the bottle was a moment before.',
            },
            {
              do: 'Remove Suzy’s throw and rerun',
              see: 'Without Suzy’s throw, Billy’s rock hits the bottle a moment later. The bottle still shatters.',
            },
            {
              do: 'Apply the test',
              ask: 'Had Suzy not thrown, would the bottle still have shattered?',
              replies: ['Yes, Billy’s rock would have broken it', 'No, only Suzy’s rock could', 'It would not have been there'],
              right: 0,
              why: 'Billy’s rock was a backup. So the simple test says Suzy’s throw did not cause the shattering, which is plainly wrong.',
            },
            {
              do: 'Decide what the test has missed',
              ask: 'Which of Suzy’s rock and Billy’s rock actually produced the shattering?',
              replies: ['Billy’s: it was still in flight', 'Suzy’s: it hit the bottle and Billy’s never did', 'Neither did'],
              right: 1,
              why: 'Suzy’s rock did the breaking. This is preemption: one cause cuts off a backup. The fix is to look at the actual chain of events, not only what would have happened.',
            },
          ],
          record: 'In your own words: what question would you add to the counterfactual test to handle a backup cause?',
          after: 'Good. In practice we run the test and then ask: did the chain of events actually run through C?',
        },
      },
      {
        say: 'So the working method is two steps. Test with “what if not?”, then trace what actually happened, and watch for backups.',
        board: {
          title: 'A working causal test',
          lines: [
            '1. Name the event and its supposed effect',
            '2. Ask: had it not happened, would the effect have?',
            '3. Look for a backup cause or a common cause',
            '4. Trace the actual chain from C to E',
          ],
        },
      },
      {
        check: {
          ask: 'Two fires from two sparks burn down a shed; either alone would have. What does the plain “what if not?” test say about the first spark?',
          replies: [
            'It says the first spark caused it, since the shed burned',
            'It says the first spark was not a cause, since the shed would have burned anyway',
            'It says the shed was never in danger',
            'It cannot be applied to fires',
          ],
          right: 1,
          why: 'Remove one spark and the shed still burns, so the plain test calls neither spark a cause. That is overdetermination, another case where the simple test gives an odd answer.',
        },
      },
      { say: 'Now identity. Last time you met three theories: body, memory and psychological continuity. Let us use one hard case on all three.' },
      {
        say: 'Parfit’s fission case is a thought experiment about splitting. Suppose each half of your brain could be put into a new body, and both succeed.',
        board: {
          title: 'The fission case',
          lines: [
            'Your brain is divided; each half is moved to a body',
            'Both new people remember your life and share your character',
            'Both cannot be you: they are two people, not one',
            'So what is going on?',
          ],
        },
      },
      {
        check: {
          ask: 'On Locke’s memory view, which seems to follow in the fission case?',
          replies: [
            'Neither new person is connected to you by memory',
            'Both are connected to you by memory, but they cannot both be identical to you',
            'Only the body matters',
            'You are destroyed and nothing continues',
          ],
          right: 1,
          why: 'Both remember your life, so the memory view seems to count both as you. But one person cannot be two people, so the view runs into trouble. That is why Parfit said identity may not be what matters.',
        },
      },
      { say: 'Parfit’s answer: maybe being the same person is not all-or-nothing. What matters may be continuity of mind, which can be shared across two branches.' },
      {
        explain: {
          ask: 'In your own words: why does the splitting case cause trouble for a theory that says you are whoever remembers your life?',
          look: ['both', 'remember', 'two people', 'cannot', 'identity'],
          model: 'If both halves remember my life, the theory says both are me. But they are two people who go on to live different lives, and one person cannot be two. So memory alone cannot be what makes someone the same person, or identity is not what matters.',
        },
      },
      { pause: PAUSE },
      { say: 'Same method both times: a claim, a case, a verdict. When a theory gives an odd verdict, that is what you write about, not a sign you failed.' },
      { say: 'Your homework applies the causal test to a real claim. You will be surprised how many news claims fail step three.' },
    ],
    recap: [
      'When two things go together, ask whether one causes the other, the arrow is reversed, or a common cause drives both.',
      'The “what if not?” test can mislead when there is a backup cause or two causes together.',
      'So also trace the actual chain of events from cause to effect.',
      'A splitting case is a hard test for identity: both branches seem to continue you, yet they are two people.',
    ],
    words: [
      { term: 'common cause', means: 'a third factor that produces both of two things that go together' },
      { term: 'preemption', means: 'one cause acting first and cutting off a backup that would have caused the same effect' },
      { term: 'overdetermination', means: 'an effect that has two causes, either of which would have been enough' },
      { term: 'fission case', means: 'a thought experiment in which one person divides into two continuers' },
    ],
    homework: {
      deed: 'Find a news claim that says X causes Y and test it with the four steps',
      how: '1. Find a short news or social-media claim that says one thing causes another.\n2. Write the four steps of the causal test: name the claim, ask “what if not?”, list a backup or common cause, trace the chain.\n3. Note what evidence you would need to be more sure.\n4. Keep the page and a link to the claim.',
      link: 'https://plato.stanford.edu/entries/causation-metaphysics/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'phil301-7',
    title: 'Building and stress-testing a thought experiment',
    minutes: 14,
    goals: [
      'Break a thought experiment into setup, verdict and what it is meant to show',
      'State the main replies to the knowledge argument',
      'Write a short thought experiment and its strongest objection',
    ],
    steps: [
      {
        say: 'Philosophy of mind runs on thought experiments. Today you take one apart, the way an engineer takes apart a machine, and then you build your own.',
        board: {
          title: 'PHIL 301 · Practice: Thought Experiments',
          lines: [
            'Parts of a thought experiment',
            'Take apart: Mary’s room',
            'Replies and their costs',
            'Build one of your own',
          ],
        },
      },
      { say: 'A thought experiment is a made-up case with a point. It only works if the setup is clear, the verdict is natural, and the lesson follows from it.' },
      {
        say: 'There are three parts, and a good critic goes after each one separately. Copy them.',
        board: {
          title: 'Three parts',
          lines: [
            'Setup: the imagined case, stated plainly',
            'Verdict: what we are inclined to say about it',
            'Lesson: what the case is meant to show',
            'Attack any part: setup, verdict or the step to the lesson',
          ],
        },
      },
      { say: 'Now Mary, from Frank Jackson’s 1982 paper. Mary knows every physical fact about color vision but has lived her whole life in a black-and-white room.' },
      {
        say: 'Here is the knowledge argument as a short chain. Check what each step claims.',
        board: {
          title: 'The knowledge argument',
          lines: [
            'P1. Mary knows every physical fact about color vision',
            'P2. On seeing red she learns something new',
            'C1. So there are facts about experience that are not physical',
            'C2. So physicalism is false',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of the thought experiment is the verdict?',
          replies: [
            'Mary lives in a black-and-white room',
            'On seeing red, she learns something new',
            'So physicalism is false',
            'Jackson published in 1982',
          ],
          right: 1,
          why: 'The setup is the room and Mary’s knowledge. The verdict is our natural reaction: she learns something. The lesson is that physicalism is false. Critics can attack any of the three.',
        },
      },
      { say: 'Mary is one case. A second famous one uses a zombie, not the film kind: a being like you in every physical way, with no experience inside.' },
      {
        say: 'This is David Chalmers’s zombie argument from the 1990s. Notice how it is built, then test it yourself.',
        board: {
          title: 'The zombie argument',
          lines: [
            'Setup: a being physically just like you, with no inner life',
            'Verdict: we can conceive of it without contradiction',
            'Lesson: so experience is more than physical structure',
            'Weak step: conceivable does not show possible',
          ],
        },
      },
      {
        check: {
          ask: 'A critic says: “I can imagine water that is not H2O, but that does not make it possible.” Which part of the zombie argument does this attack?',
          replies: [
            'The step from what we can conceive to what is possible',
            'The claim that zombies are physically identical',
            'The date of publication',
            'The idea that experience exists',
          ],
          right: 0,
          why: 'The critic grants the imagining and denies that it shows real possibility. It is a good example of attacking the step to the lesson, not the setup.',
        },
      },
      { say: 'Here is how people reply to Mary. Each reply attacks a different part of the argument, and each has a price. Go to the round table.' },
      {
        lab: {
          title: 'Three replies at the round table',
          at: 1,
          intro: 'Come to the round table. Jun has three cards, one for each reply to Mary. Place each on the part of the argument it attacks.',
          steps: [
            {
              do: 'Read the ability reply',
              see: 'It says that when Mary sees red she gains a skill, like knowing how to imagine or recognize red, not a new fact. Know-how is not a fact.',
            },
            {
              do: 'Read the old-fact reply',
              see: 'It says she already knew the fact, but she now knows it in a new way, through experience instead of through description. The same fact can be known in two ways.',
            },
            {
              do: 'Read the deny-the-verdict reply',
              ask: 'Which reply says that Mary would not really learn anything new?',
              replies: ['The ability reply', 'The old-fact reply', 'The deny-the-verdict reply'],
              right: 2,
              why: 'Some say that if Mary truly knew all the physical facts, she could work out what red looks like. They say our intuition of her surprise comes from picturing her with less than full knowledge.',
            },
            {
              do: 'Compare the prices',
              ask: 'What is the main cost of the ability reply?',
              replies: ['It cannot explain why knowing a skill feels like learning a fact', 'It requires two Marys', 'It denies that Mary exists'],
              right: 0,
              why: 'The ability reply must say that what she gains is not factual, yet she feels she learns what red is like. Defenders say that feeling is the skill itself. Critics are not persuaded.',
            },
          ],
          record: 'In your own words: which reply do you find most convincing, and what is its biggest cost?',
          after: 'Good work. Frank Jackson himself later changed his mind and rejected the knowledge argument. That is allowed.',
        },
      },
      { say: 'A thought experiment is a tool for finding where your own assumptions hide. The goal is not to win but to see what you are committed to.' },
      { say: 'Notice: a good thought experiment survives because philosophers keep arguing about it, not because everyone agrees.' },
      { say: 'Common errors: smuggling in the conclusion, making the case so odd no verdict is natural, and leaving out a detail that decides it.' },
      {
        solve: {
          title: 'Name the reply',
          prompt: 'One reply says Mary gains a skill, not a new fact, when she first sees red. In one word, what does this reply call what she gains?',
          answer: 'ability',
          accept: ['an ability', 'the ability', 'ability hypothesis', 'know-how', 'knowing how', 'a skill', 'skill', 'the ability reply'],
          hints: [
            'It is named after what Mary gains, a kind of know-how.',
            'It is the first word in the name of the reply on the first card.',
          ],
          solution: 'Ability. The ability reply says Mary acquires know-how, such as recognizing and imagining red, rather than a new fact about the world.',
          after: 'Right. Now you can build your own.',
        },
      },
      {
        code: {
          title: 'Build a thought experiment',
          kind: 'write',
          prompt: 'Write a short thought experiment about a mind or a machine. Give the setup, the verdict most people would give, what it is meant to show, and the strongest objection.',
          starter: 'Imagine a robot.',
          tests: [
            { name: 'Between 90 and 200 words', words: [90, 200] },
            { name: 'States a setup with imagine, suppose or picture', uses: 'imagine|suppose|picture', flags: 'i' },
            { name: 'Gives a verdict or what we would say', uses: 'verdict|most people|we would say|we are inclined|seems|intuit', flags: 'i' },
            { name: 'Says what it shows', uses: 'show|suggest|conclu|lesson|point', flags: 'i' },
            { name: 'Includes an objection', uses: 'object|reply|critic|but |however', flags: 'i' },
          ],
          hints: [
            'Write the setup in two or three sentences.',
            'Then: “Most people would say…” and “This is meant to show…”',
            'Finish with “A critic would object that…”',
          ],
          solution: 'Imagine a machine that tells a perfect sunset story whenever you ask. It has never seen a sunset, only read about them. Most people would say it does not know what a sunset is like. This is meant to show that using words well is not the same as having experience. A critic would object that you also learned the word “sunset” from other people, and that the machine may be learning from many descriptions the way a child does. The case seems to show less than it first appears.',
          review: 'Look for a clear setup, a stated verdict, a lesson, and an objection that is a real one.',
          after: 'Good. You have all three parts and an honest objection.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: name the three parts of a thought experiment and say which part a critic attacked in the Mary replies.',
          look: ['setup', 'verdict', 'lesson', 'attack', 'reply'],
          model: 'A thought experiment has a setup, a verdict and a lesson. The ability reply and the old-fact reply accept the setup and the verdict but deny that Mary learns a new fact, so they attack the step to the lesson. The deny-the-verdict reply attacks the verdict itself.',
        },
      },
      { say: 'Your homework builds one of your own and tests it on someone. That is how you see whether your verdict is natural.' },
    ],
    recap: [
      'A thought experiment has a setup, a verdict and a lesson; critics can attack each separately.',
      'Mary’s room argues that complete physical knowledge would still leave something to learn; replies include the ability reply and the old-fact reply.',
      'Common faults are smuggling in the conclusion and leaving out a detail that decides the case.',
      'To build one, state the setup plainly, the verdict honestly, and the strongest objection fairly.',
    ],
    words: [
      { term: 'thought experiment', means: 'an imagined case used to test an idea' },
      { term: 'knowledge argument', means: 'Jackson’s argument from Mary’s room against physicalism' },
      { term: 'ability reply', means: 'the answer that Mary gains a skill, not a new fact' },
      { term: 'intuition', means: 'a natural first judgment about a case, before argument' },
    ],
    homework: {
      deed: 'Write a short thought experiment and test it on someone',
      how: '1. Write a thought experiment of 100–150 words about a mind or a machine.\n2. Label the setup, the verdict and the lesson.\n3. Read it to a friend and ask what they would say. Write down the verdict they gave.\n4. Write the best objection they raised or you can think of.',
      link: 'https://plato.stanford.edu/entries/qualia-knowledge/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'phil301-8',
    title: 'Writing a fair philosophical argument',
    minutes: 13,
    goals: [
      'Rebuild a paragraph of reasoning as premises and a conclusion',
      'State a view you reject in its strongest form',
      'Write an objection and a reply in a short argument',
    ],
    steps: [
      {
        say: 'Last practice lesson. Philosophers do their work on paper. Today you write one argument fairly: rebuild it, state the other side well, and answer it.',
        board: {
          title: 'PHIL 301 · Practice: A Fair Argument',
          lines: [
            'Premises and conclusion',
            'The strongest form of the other side',
            'Objection and reply',
            'Check the logic before you send it',
          ],
        },
      },
      { say: 'Start with a messy paragraph. People rarely speak in neat premises. Your first job is to pull the argument out and put it in a plain list.' },
      {
        say: 'Take this one: “The program replied perfectly in a chat, so it understands, and anything that understands thinks.” Rebuild it.',
        board: {
          title: 'Rebuilt in standard form',
          lines: [
            'P1. The program replied perfectly in a chat.',
            'P2. Anything that replies perfectly in chat understands.',
            'P3. Anything that understands thinks.',
            'C. So the program thinks.',
          ],
        },
      },
      { say: 'Now ask two questions, the ones from PHIL 201. Is it valid, so that if the premises are true the conclusion must be? And are the premises true?' },
      {
        check: {
          ask: 'The argument above has P1, P2, P3 and a conclusion that follows from them. Where would Searle attack it?',
          replies: [
            'P1, since the program did not reply',
            'P2, since fluent replies may come from rules without understanding',
            'The conclusion, since it is valid',
            'P3, since nothing understands',
          ],
          right: 1,
          why: 'The argument is valid, so the only way out is to deny a premise. Searle’s Chinese room attacks P2: fluent output without any understanding.',
        },
      },
      { say: 'Next skill: the strongest form of a view you reject. If you answer a weak version, your reader will notice. Call it steelmanning.' },
      {
        say: 'Here is a quick recipe for stating a view fairly. Try it on any position you plan to reject.',
        board: {
          title: 'State it so its owner agrees',
          lines: [
            'Use words its defender would use',
            'Give the best reason for it, not the worst',
            'Say what it gets right',
            'Then say where you disagree and why',
          ],
        },
      },
      {
        check: {
          ask: 'A student writes, “People who believe machines can think are just fooled by flashy chat.” What is wrong with this as a statement of their view?',
          replies: [
            'It is too long',
            'It is a weak, insulting version no defender would accept',
            'It uses too many premises',
            'It is valid',
          ],
          right: 1,
          why: 'It attacks a cartoon. A fair version says: if a system does everything a thinker does, we have little ground to deny that it thinks. That is Turing’s argument, and it deserves an answer.',
        },
      },
      { say: 'Why bother being fair? Because a reader who sees you dodge the best objection stops trusting everything else you wrote.' },
      { say: 'This habit is useful far from a classroom. A good memo, a good lawyer and a good doctor all state the other side before they decide.' },
      { say: 'Then comes the heart of philosophical writing: the objection and the reply. You raise the best objection to your own view, and you answer it.' },
      {
        say: 'Here is a short pattern. It keeps a short piece honest and easy to read.',
        board: {
          title: 'A short argument pattern',
          lines: [
            'Claim: say what you will defend',
            'Reason: give your best one or two',
            'Objection: “One might object that…”',
            'Reply: “But this misses… / I grant… but…”',
          ],
        },
      },
      {
        solve: {
          title: 'Valid but not sound',
          prompt: 'An argument is valid: if its premises were true, its conclusion would have to be. But one premise is false. Is the argument sound? Answer yes or no.',
          answer: 'no',
          accept: ['No', 'not sound', 'unsound', 'it is not sound'],
          hints: [
            'Sound means valid and every premise is true.',
            'Count how many conditions are met.',
          ],
          solution: 'No. A sound argument is valid and has all true premises. One false premise makes it unsound, even if the logic is perfect. That is why we check premises, not only logic.',
          after: 'Yes. Check both before you hand an argument to anyone.',
        },
      },
      {
        code: {
          title: 'An argument with an objection and a reply',
          kind: 'write',
          prompt: 'Write a short argument (100–220 words) on one question: can a machine that passes the Turing test be said to think? Take a side, give a reason, state one objection fairly, and reply to it.',
          starter: 'Machines can think.',
          tests: [
            { name: 'Between 100 and 220 words', words: [100, 220] },
            { name: 'States a claim', uses: 'I (will )?(argue|claim|hold|think|believe|defend)|my view|this essay', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|reason|since|premise', flags: 'i' },
            { name: 'Raises an objection', uses: 'object|critic|one might|someone might|Searle', flags: 'i' },
            { name: 'Replies to it', uses: 'reply|respond|but |however|I grant|even so', flags: 'i' },
          ],
          hints: [
            'Start with “I will argue that…” and a one-line reason.',
            'Then: “Someone might object that… (use Searle if you like).”',
            'End with “But…” and your answer.',
          ],
          solution: 'I will argue that passing the Turing test is good evidence of thinking, though not proof. If a machine could answer a skilled questioner for an hour on any topic, we would have no better test for thinking in people either, because we judge other people by what they say and do. Someone might object, as Searle did, that following rules for symbols is not understanding. I grant that a rule-follower inside a room does not understand. But the question was about the whole system, and we do not yet know that understanding cannot belong to a system. So the test counts as evidence, and the objection shows only that the evidence is not conclusive.',
          review: 'Look for a stated claim, a real reason, one fair objection and a reply that actually answers it.',
          after: 'That is the shape of every good philosophy paper, in miniature.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down one view you disagree with, and its strongest reason, in words its defender would accept.',
          example: 'Many people think free will is an illusion because every choice has causes. The best reason is that our brains follow physical law.',
        },
      },
      { say: 'Before you write, check the logic in one line: does the conclusion follow if the premises are true? Then check each premise on its own.' },
      { say: 'Unit three takes all this to work. People do these exact jobs, in courts, hospitals and companies. Bring your four questions with you.' },
    ],
    recap: [
      'Rebuild a messy paragraph as premises and a conclusion, then check validity and truth.',
      'A valid argument with a false premise is unsound; check the premises as well as the logic.',
      'State a view you reject in a form its defender would accept, then answer that.',
      'A short argument: claim, reason, objection, reply.',
    ],
    words: [
      { term: 'standard form', means: 'an argument written as numbered premises and a conclusion' },
      { term: 'steelmanning', means: 'stating the strongest version of a view before answering it' },
      { term: 'objection', means: 'a reason to think a claim or argument is mistaken' },
      { term: 'reply', means: 'an answer to an objection that defends the original claim' },
    ],
    homework: {
      deed: 'Write a 150-word argument with an objection and a reply',
      how: '1. Pick a question from this class (for example: do you stay the same person over time?).\n2. Write 150 words: your claim, one reason, one fair objection, a reply.\n3. Rebuild the main reason as premises and a conclusion and check it is valid.\n4. Read it aloud once and fix any sentence that is hard to say.',
      link: 'https://plato.stanford.edu/entries/identity-personal/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'phil301-9',
    title: 'On the job: evidence and testimony in a legal case',
    minutes: 14,
    goals: [
      'Name the standards of proof used in U.S. courts and say what each asks',
      'Weigh an eyewitness using reasons and the base rate, not confidence',
      'Write a one-page evidence summary an attorney could use',
    ],
    steps: [
      {
        say: 'Unit three is the work world. Today you are a paralegal at a law firm. An attorney hands you a case: how good is our evidence?',
        board: {
          title: 'PHIL 301 · On the Job: Evidence',
          lines: [
            'The case: a hit-and-run and one eyewitness',
            'Standards of proof',
            'Weighing a witness: reasons, not confidence',
            'The result: an evidence summary memo',
          ],
        },
      },
      { say: 'Your role matters. A paralegal organizes facts and drafts papers under an attorney’s supervision. You give no legal advice. The attorney decides.' },
      { say: 'The case: a car hit a cyclist at night and drove off. A bystander, Mr. Hale, picked our client from a photo lineup. Our client is the accused driver.' },
      { say: 'Everything you learned about knowledge now has a job. A court is a machine for deciding what to treat as established, and it uses different bars.' },
      {
        say: 'In the U.S., the bar depends on the kind of case. Copy these three.',
        board: {
          title: 'Standards of proof (U.S.)',
          lines: [
            'Preponderance: more likely than not (most civil cases)',
            'Clear and convincing: highly probable (some civil issues)',
            'Beyond a reasonable doubt: the criminal standard',
            'Higher stakes, higher bar',
          ],
        },
      },
      {
        check: {
          ask: 'A town sues a company for dumping, a civil case. Which standard of proof usually applies?',
          replies: [
            'Beyond a reasonable doubt',
            'Preponderance of the evidence',
            'Certainty',
            'No standard applies',
          ],
          right: 1,
          why: 'Most civil cases need only a preponderance: more likely than not. Criminal convictions need proof beyond a reasonable doubt, because liberty is at stake.',
        },
      },
      {
        check: {
          ask: 'A witness is right 90% of the time, but the event she reports is very rare. Why can her report still be more likely wrong than right?',
          replies: [
            'Because 90% is low',
            'Because with a rare event, her few mistakes can outnumber her true reports',
            'Because witnesses are always wrong',
            'It cannot be',
          ],
          right: 1,
          why: 'When something is rare, even a small error rate produces many false reports compared with the few true ones. That is why the base rate matters.',
        },
      },
      { say: 'Notice how this connects to our fallibilism. Courts never ask for certainty. They ask for enough, and how much depends on what is at risk.' },
      { say: 'Now the witness. Mr. Hale is sure. He says he is 100 percent certain. What do you do with that?' },
      {
        say: 'Memory research shows a witness’s confidence can swell after feedback or a poor view, so later certainty is weak evidence. So ask about conditions.',
        board: {
          title: 'Weighing an eyewitness',
          lines: [
            'Distance, light and time he saw the car',
            'Did he see a face or only a shape?',
            'How the lineup was run (a blind administrator?)',
            'Confirm with other evidence: video, damage, records',
          ],
        },
      },
      { say: 'Now a number. People forget the base rate: how common something is before the witness speaks. Try this classic taxi puzzle on paper.' },
      {
        solve: {
          title: 'The taxi puzzle',
          prompt: 'In a city, 15% of taxis are blue and 85% are green. A witness says the taxi was blue. Tests show she is right 80% of the time about color at night. What is the chance the taxi was really blue? Answer as a percent.',
          answer: 41,
          tolerance: 1,
          unit: 'percent',
          accept: ['41%', '41.4', '41.38', '0.41'],
          hints: [
            'Take 1,000 taxis. 150 are blue and 850 are green.',
            'She calls 80% of the blue ones blue (120) and 20% of the green ones blue (170).',
            'Of the 290 she calls blue, 120 really are. 120 ÷ 290.',
          ],
          solution: 'Out of 1,000 taxis: 150 blue, 850 green. She says blue for 0.8 × 150 = 120 blue taxis and 0.2 × 850 = 170 green ones. Of those 290 “blue” calls, 120 are right: 120 ÷ 290 ≈ 41%. A good witness is still wrong more often than right when the thing is rare.',
          after: 'Yes. A reliable witness plus a rare event can still be a weak case. That is the base rate at work.',
        },
      },
      { say: 'A witness is not useless. Her word is one piece of evidence, weighed with others. You tell the attorney which pieces are firm.' },
      { say: 'Experts face a bar too. U.S. federal judges screen expert testimony under Daubert (1993): is the method tested, reviewed, with a known error rate?' },
      {
        lab: {
          title: 'Weigh the evidence at the round table',
          at: 1,
          intro: 'Come to the round table. Jun has laid out the hit-and-run file in four folders. Sort what you can rely on and what you cannot.',
          steps: [
            {
              do: 'Open the witness statement',
              see: 'Mr. Hale saw the car for about two seconds from across a wide street at night. He is certain. He did not see the driver’s face.',
            },
            {
              do: 'Open the lineup record',
              see: 'The officer who ran the lineup knew which photo was the suspect and said, “Take your time, he is in there.”',
            },
            {
              do: 'Judge the lineup',
              ask: 'What is the main weakness in how the lineup was run?',
              replies: ['It took too long', 'The officer knew the suspect and may have signaled', 'There were too many photos'],
              right: 1,
              why: 'When the officer knows who the suspect is, he can nudge the witness without meaning to. Many departments use a blind administrator to avoid this.',
            },
            {
              do: 'Open the traffic camera file',
              ask: 'The camera shows a dark sedan with a dented fender, but no plate. What does it do for the case?',
              replies: ['It proves our client was there', 'It is one more piece that must be matched to our client’s car', 'It is useless'],
              right: 1,
              why: 'The footage fits the witness’s account but identifies no one. Matched against the client’s car and repair records, it could become strong evidence either way.',
            },
          ],
          record: 'In your own words: which piece of evidence would you want checked first, and why?',
          after: 'That is the whole job: sort what is firm from what is shaky and tell the attorney plainly.',
        },
      },
      {
        say: 'Before you write, know the shape. Attorneys read dozens of memos, so a good one is short, ordered and plain.',
        board: {
          title: 'Shape of an evidence memo',
          lines: [
            'To, from, and a one-line subject',
            'What the evidence is, in a few lines',
            'What is firm, and what is shaky',
            'What you recommend checking next',
          ],
        },
      },
      {
        code: {
          title: 'The evidence summary',
          kind: 'write',
          prompt: 'Write a short memo to the attorney (90–180 words) about the hit-and-run. Say what the evidence is, what is strong, what is weak, and what you recommend checking next.',
          starter: 'To the attorney: The witness is sure.',
          tests: [
            { name: 'Between 90 and 180 words', words: [90, 180], },
            { name: 'Addressed to the attorney', uses: 'attorney|counsel|To:', flags: 'i' },
            { name: 'Names the witness or lineup', uses: 'witness|Hale|lineup', flags: 'i' },
            { name: 'Says what is weak', uses: 'weak|concern|problem|risk|limit|doubt', flags: 'i' },
            { name: 'Recommends a next step', uses: 'recommend|suggest|next step|should check|should be checked', flags: 'i' },
          ],
          hints: [
            'Open with “To:” the attorney and a one-line subject.',
            'Use two short groups: what is firm, what is shaky.',
            'End with a plain recommendation, such as getting the camera footage matched to the client’s car.',
          ],
          solution: 'To: Attorney Ruiz. Re: Evidence summary, hit-and-run. Our main evidence is Mr. Hale, who saw the car for about two seconds at night and picked our client from a lineup. He is certain, but he did not see the driver’s face. The lineup was run by an officer who knew the suspect, which is a real weakness. The traffic camera shows a dark sedan with a dented fender but no plate. I recommend that we check the camera footage against our client’s car and repair records first, and request the lineup procedures in writing. Please decide how to proceed.',
          review: 'Look for plain organization: evidence, strong, weak, recommendation. No legal advice from the paralegal.',
          after: 'That is a memo an attorney can use in a minute. Short, ordered, honest about what is weak.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down the three standards of proof in your own words, with one real situation for each.',
          example: 'Preponderance: a landlord and tenant argue over a deposit. Beyond reasonable doubt: a trial for a crime.',
        },
      },
      { say: 'Ethics note. Confidentiality is a core duty in legal work. What is in the file stays in the firm. Treat every case file as private.' },
    ],
    recap: [
      'U.S. courts use different bars: preponderance, clear and convincing, and beyond a reasonable doubt.',
      'A witness’s confidence is not the same as accuracy; ask about distance, light, time and procedure.',
      'A reliable witness about a rare event can still be wrong more often than right: use the base rate.',
      'An evidence memo sorts firm from shaky and recommends next steps; the attorney decides.',
    ],
    words: [
      { term: 'burden of proof', means: 'which side must prove a claim, and how strongly' },
      { term: 'preponderance', means: 'more likely than not; the usual standard in civil cases in the U.S.' },
      { term: 'base rate', means: 'how common something is before any new evidence' },
      { term: 'Daubert', means: 'the U.S. federal standard for screening whether expert testimony is reliable' },
      { term: 'paralegal', means: 'a trained assistant who prepares legal work under an attorney’s supervision' },
    ],
    homework: {
      deed: 'Build an evidence table for one claim in the news',
      how: '1. Pick one claim from a news story that matters to you.\n2. Make a table with columns: piece of evidence, source, what it shows, how firm it is (firm, shaky, unknown).\n3. Fill in at least five rows, including a weak one.\n4. Write two sentences: what you would need to check next. Keep the table.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'phil301-10',
    title: 'On the job: does it cause it? Evidence for decisions',
    minutes: 14,
    goals: [
      'Say why a before-and-after drop does not prove the cause',
      'Compare a treated group with a comparison group and compute a relative risk',
      'Write an honest recommendation about a cause for a manager',
    ],
    steps: [
      {
        say: 'You are now a quality analyst at a hospital. A manager brings good news and a request. Say what the good news does and does not show.',
        board: {
          title: 'PHIL 301 · On the Job: Cause',
          lines: [
            'The case: hand-washing signs and infections',
            'Before and after is not enough',
            'Comparison groups and relative risk',
            'The result: an email that is honest about doubt',
          ],
        },
      },
      { say: 'The manager says: “We put up reminder signs in March. Infections fell from 12 to 7 a month. The signs worked, right? Can I tell the board?”' },
      { say: 'This is a question about cause, and you already have the tools. Start with the common mistakes in the claim: what else changed?' },
      {
        say: 'Before you accept a before-and-after result, run this list in a spreadsheet or on paper. Copy it.',
        board: {
          title: 'Before-and-after traps',
          lines: [
            'Chance: small counts bounce around from month to month',
            'Other changes at the same time (new cleaner, staff)',
            'Seasons and trends already moving',
            'Measurement: did how you count change?',
          ],
        },
      },
      {
        check: {
          ask: 'Infections were unusually high the month before the signs, then returned toward normal. Which trap is this?',
          replies: [
            'Measurement change',
            'Regression toward the usual level, which looks like improvement',
            'The signs causing infections',
            'Nothing is wrong',
          ],
          right: 1,
          why: 'After an unusually bad month, the next month tends to be closer to normal even with no change. A dip right after a spike is often just that.',
        },
      },
      { say: 'The better design compares groups at the same time. If one ward gets signs and a similar ward does not, the same seasons and trends hit both.' },
      { say: 'The best version assigns wards by chance, a randomized trial, so no hidden factor sorts the groups. Not always possible; you can come close.' },
      {
        solve: {
          title: 'Relative risk',
          prompt: 'Ward A used the signs: 18 of 200 patients got an infection. Ward B did not: 30 of 200 did. The relative risk is Ward A’s risk divided by Ward B’s. What is it?',
          answer: 0.6,
          tolerance: 0.01,
          accept: ['.6', '0.60', '60%', '3/5'],
          hints: [
            'Ward A’s risk is 18 ÷ 200 = 0.09. Ward B’s is 30 ÷ 200.',
            'Divide 0.09 by 0.15.',
          ],
          solution: 'Ward A’s risk is 18/200 = 9%. Ward B’s is 30/200 = 15%. The relative risk is 0.09 ÷ 0.15 = 0.6. Ward A had 40% fewer infections, a drop of 6 percentage points.',
          after: 'Good. Always give both the relative figure and the plain difference, because each can mislead alone.',
        },
      },
      { say: 'Even then, a number is not a cause. In 1965 Austin Bradford Hill, a medical statistician, listed things that make a causal reading stronger.' },
      {
        say: 'You do not tick them like a checklist. You use them to think. Here are the ones you would use most.',
        board: {
          title: 'Hill’s helpful considerations',
          lines: [
            'Timing: the cause came before the effect',
            'Dose: more of the cause, more of the effect',
            'Consistency: seen in other places and studies',
            'Plausible mechanism: a way it could work',
            'Experiment: changing it changes the result',
          ],
        },
      },
      {
        lab: {
          title: 'Read the infection table at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun has printed the monthly counts for both wards. Read them before you draw any conclusion.',
          steps: [
            {
              do: 'Read Ward A’s counts before and after the signs',
              see: 'Ward A fell from 12 to 7 infections a month after the signs went up in March.',
            },
            {
              do: 'Read Ward B’s counts over the same months',
              see: 'Ward B, with no signs, fell from 11 to 9 over the same months. A new cleaning contract started in February for the whole hospital.',
            },
            {
              do: 'Compare the drops',
              ask: 'How much of Ward A’s fall might be explained by the hospital-wide cleaning change?',
              replies: ['None of it', 'Some of it, since Ward B also fell', 'All of it, so the signs did nothing'],
              right: 1,
              why: 'Ward B fell too, so part of the drop is shared. Ward A fell more. The signs may have helped, but the evidence is suggestive, not proof.',
            },
            {
              do: 'Decide what you would tell the board',
              ask: 'Which statement fits the evidence best?',
              replies: ['The signs caused the drop', 'Infections fell, more in Ward A; encouraging but not conclusive', 'Signs do nothing'],
              right: 1,
              why: 'An honest report says what was seen, what else changed, and how sure you are. Encouraging but not conclusive is accurate and still useful.',
            },
          ],
          record: 'In your own words: what extra information would make you more confident the signs worked?',
          after: 'That is how analysts speak: clear on what the data show, careful about what they cannot.',
        },
      },
      {
        check: {
          ask: 'Wards with more hand-washing reminders also had more staff training that year. Which Hill consideration helps most to pull the two apart?',
          replies: [
            'Dose: do infections fall step by step with more reminders, with training held the same?',
            'Color of the signs',
            'The manager’s opinion',
            'The date of the report',
          ],
          right: 0,
          why: 'A dose pattern, more of the cause and more of the effect, is harder to explain by chance. You still need to hold the other factor, training, steady.',
        },
      },
      { say: 'Numbers need words around them. Your manager is not a statistician and has five minutes. Lead with what to do, and keep the figures short.' },
      { say: 'The shape of a good report to a busy reader is simple. Use this one whenever you send findings upward.' },
      {
        say: 'Copy this shape. It works for a hospital, a shop, or a school.',
        board: {
          title: 'Shape of a findings email',
          lines: [
            'Answer first: yes, no, or not yet',
            'The two or three numbers that matter',
            'What else changed, and how sure you are',
            'What you recommend doing next',
          ],
        },
      },
      { say: 'Now tell the manager. A good email gives the answer first, then the reason, then what to do. No jargon, no hiding the doubt.' },
      {
        code: {
          title: 'The email to the manager',
          kind: 'write',
          prompt: 'Write a short email (90–180 words) to the manager. Say what the numbers show, what else changed, how sure you are, and what you recommend before telling the board.',
          starter: 'Hi, the signs worked.',
          tests: [
            { name: 'Between 90 and 180 words', words: [90, 180] },
            { name: 'Reports what the numbers show', uses: 'ward|fell|dropped|infections|relative risk', flags: 'i' },
            { name: 'Names something else that changed', uses: 'cleaning|also fell|other change|Ward B|same time', flags: 'i' },
            { name: 'Says how sure', uses: 'not conclusive|suggest|encourag|uncertain|cannot be sure|not certain|not proof', flags: 'i' },
            { name: 'Recommends something', uses: 'recommend|suggest|next|before', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: “The signs may have helped, but we cannot be sure yet.”',
            'Give the two ward numbers and the cleaning change.',
            'End with what to do: collect more months, then report to the board.',
          ],
          solution: 'Hi Dana, short answer: the signs may have helped, but I would not tell the board they worked yet. Infections fell from 12 to 7 a month in Ward A, but Ward B, which had no signs, also fell from 11 to 9, and a new cleaning contract started hospital-wide in February. Ward A’s risk was 9% against 15% in Ward B, a relative risk of 0.6. That is encouraging but not conclusive, since the counts are small. I recommend we track three more months in both wards before we report. I can send the table today.',
          review: 'Answer first, numbers second, the confound named, uncertainty stated plainly, and one clear recommendation.',
          after: 'A manager can act on that. Honest and short wins trust.',
        },
      },
      { pause: PAUSE },
      { say: 'The ethics here is simple and hard: report what you find even when the manager hopes for something else. Never trim the data to fit the story.' },
      {
        explain: {
          ask: 'In your own words: why is a drop after a change not proof that the change caused it? Name two other explanations.',
          look: ['other', 'change', 'chance', 'trend', 'comparison', 'cause'],
          model: 'Things can fall for other reasons: chance in small counts, a season or trend already moving, something else that changed at the same time, or regression after an unusual month. A comparison group over the same period helps rule these out.',
        },
      },
    ],
    recap: [
      'A before-and-after drop can come from chance, other changes, trends or regression to the usual level.',
      'Compare a treated group with a similar untreated group over the same time.',
      'Relative risk divides one group’s risk by the other’s; give the plain difference too.',
      'Report what you found, how sure you are, and what to check next.',
    ],
    words: [
      { term: 'confounder', means: 'another factor that could explain a result and is mixed in with the one you are testing' },
      { term: 'relative risk', means: 'one group’s chance of an outcome divided by another group’s' },
      { term: 'randomized trial', means: 'a study that assigns people to groups by chance to compare them' },
      { term: 'regression to the mean', means: 'the tendency for an unusually high or low result to move back toward normal' },
    ],
    homework: {
      deed: 'Run a two-week habit log with a comparison and write what it shows',
      how: '1. Pick a harmless habit to test, such as a screen-free hour before bed, and an outcome you can rate 1–5 each day. Do not change medicines or anything medical.\n2. In a spreadsheet, log the outcome for 14 days, alternating days with and without the habit.\n3. Compute the average on each kind of day.\n4. Write three sentences: what you saw, what else might explain it, how sure you are.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'phil301-11',
    title: 'On the job: consciousness, capacity and consent',
    minutes: 14,
    goals: [
      'Describe how clinicians describe levels of consciousness and score responsiveness',
      'List the four abilities in a decision-making capacity check',
      'Write a careful consult note that refers the decision to the right person',
    ],
    steps: [
      {
        say: 'Today the philosophy of mind meets a hospital. These questions are asked on real wards, and some are asked by ethics consultants who know philosophy.',
        board: {
          title: 'PHIL 301 · On the Job: The Mind at Bedside',
          lines: [
            'Levels of consciousness and the Glasgow Coma Scale',
            'Decision-making capacity: four abilities',
            'Who someone is when memory fades',
            'The result: a careful consult note',
          ],
        },
      },
      { say: 'A word on role. Nothing here lets you assess a real patient; doctors and nurses do that. You are learning the questions in the work.' },
      { say: 'Question one: how awake and aware is someone? Clinicians separate wakefulness from awareness, much as philosophers separate waking from experience.' },
      {
        say: 'They use standard terms. Learn the common ones.',
        board: {
          title: 'Levels of consciousness',
          lines: [
            'Coma: eyes closed, no sign of awareness',
            'Unresponsive wakefulness: eyes open, no sign of awareness',
            'Minimally conscious state: some clear but inconsistent responses',
            'Emerging from it: reliable communication returns',
          ],
        },
      },
      {
        check: {
          ask: 'A patient’s eyes are open and cycle through sleep and waking, but she shows no sign of awareness. Which term fits?',
          replies: [
            'Coma',
            'Unresponsive wakefulness',
            'Minimally conscious state',
            'Normal awareness',
          ],
          right: 1,
          why: 'Open eyes with no sign of awareness is unresponsive wakefulness. Separating wakefulness from awareness is where philosophy of mind helps clinicians think.',
        },
      },
      { say: 'So teams describe responsiveness alike, they use the Glasgow Coma Scale, in use since 1974. It has three parts; scores run from 3 to 15.' },
      {
        say: 'You add the best response in each part. Here are the main steps to know.',
        board: {
          title: 'Glasgow Coma Scale',
          lines: [
            'Eyes: 4 open on their own · 3 to voice · 2 to pressure · 1 none',
            'Verbal: 5 oriented · 4 confused · 3 words · 2 sounds · 1 none',
            'Motor: 6 obeys · 5 localizes · 4 withdraws · 3 · 2 · 1 (none)',
            'Add the three. 15 is the highest. 3 is the lowest.',
          ],
        },
      },
      {
        solve: {
          title: 'Add the score',
          prompt: 'A chart notes: eyes open to voice (3), verbal confused (4), motor obeys commands (6). What is the total Glasgow Coma Scale score?',
          answer: 13,
          hints: [
            'You only add the three scores that are written in brackets.',
            '3 + 4 + 6.',
          ],
          solution: 'Add the three parts: 3 + 4 + 6 = 13. A trained clinician reads the number alongside the whole picture; it is a common language, not a verdict.',
          after: 'Yes. A shared scale lets teams talk about the same thing in the same way.',
        },
      },
      { say: 'Why a scale? Because “he seems out of it” means different things to different nurses. A number gives teams a shared way to see change over hours.' },
      { say: 'A number is never the whole picture, though. Trained clinicians read it together with the person, the history and the scans.' },
      { say: 'Question two is about decisions. Awake patients can still struggle to decide. A hospital asks: can this person make this choice for himself?' },
      { say: 'The case: Mr. Ortiz, 78, with early memory problems, is told he needs surgery. He says no. The nurse worries. The team asks for help.' },
      {
        say: 'The law and medicine start by presuming capacity. Clinicians then look at four abilities. Copy them.',
        board: {
          title: 'Decision-making capacity',
          lines: [
            'Understand the information given',
            'Appreciate how it applies to his own situation',
            'Reason about the options',
            'Express a clear choice',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Ortiz says, “I do not have a heart problem,” though he was told he does and has seen the tests. Which ability is in question?',
          replies: [
            'Express a choice',
            'Understand',
            'Appreciate: applying the information to himself',
            'Reasoning about options',
          ],
          right: 2,
          why: 'He may have heard and repeated the facts, but not accepted that they apply to him. That is appreciation. A clinician would explore it, not assume it.',
        },
      },
      {
        lab: {
          title: 'A consult at the round table',
          at: 1,
          intro: 'Come to the round table. Jun plays the ethics team. We will go through the Ortiz case together and decide what to refer on.',
          steps: [
            {
              do: 'Read the surgeon’s note',
              see: 'Mr. Ortiz can repeat the risks in his own words. He refuses because he “does not want to be cut open” and says his late wife told him never to.',
            },
            {
              do: 'Check the abilities against the note',
              ask: 'He understands the risks and gives a reason that is his own. What does that suggest about capacity?',
              replies: ['He clearly lacks capacity', 'Capacity looks possible; a clinician should assess it formally', 'It is none of the team’s business'],
              right: 1,
              why: 'Refusing is not evidence of incapacity. People may make choices others disagree with. The team asks for a formal assessment by the treating clinician and does not decide it alone.',
            },
            {
              do: 'Ask about his earlier wishes',
              see: 'His daughter says he signed an advance directive years ago refusing certain procedures. His memory problems began recently.',
            },
            {
              do: 'Weigh the philosophical question',
              ask: 'If he now has memory loss, should an earlier self’s wishes bind the later one?',
              replies: ['Always: the earlier wishes win', 'Never: the present self decides', 'Thoughtful people disagree, so the team weighs both and his current voice'],
              right: 2,
              why: 'Ronald Dworkin argued for honoring earlier wishes; Rebecca Dresser argued for the present person’s interests. It is the personal identity problem on a ward.',
            },
          ],
          record: 'In your own words: whose wishes should count more, the earlier self or the present self, and why?',
          after: 'No formula settles it. Ethics consultants lay out the considerations and the people who decide do so carefully.',
        },
      },
      {
        code: {
          title: 'A careful consult note',
          kind: 'write',
          prompt: 'Write a short consult note (80–160 words) on the Ortiz case. State the question, the relevant facts, and a recommendation that the treating clinician assess capacity. Do not diagnose.',
          starter: 'Mr. Ortiz is wrong to refuse surgery.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'States the question', uses: 'question|asked|request', flags: 'i' },
            { name: 'Uses the four abilities or capacity', uses: 'capacity|understand|appreciate|reason', flags: 'i' },
            { name: 'Mentions earlier wishes or the directive', uses: 'directive|earlier|previous|wishes|daughter', flags: 'i' },
            { name: 'Refers to the treating clinician', uses: 'treating|clinician|physician|surgeon|team', flags: 'i' },
          ],
          hints: [
            'Start with “Question:” and one line.',
            'List two or three facts, including the directive.',
            'End with “I recommend that the treating clinician assess capacity.”',
          ],
          solution: 'Question: Can Mr. Ortiz refuse the recommended surgery, and does he have capacity to decide? Facts: he can repeat the risks, gives a reason that is his own, and has a signed advance directive from years ago. His memory problems began recently. Refusing does not itself show lack of capacity. I recommend that the treating clinician assess capacity formally, covering whether he understands, appreciates, reasons and can express a choice, and that the team weigh the directive alongside his present voice. This note is advice only. The decision rests with the treating team and Mr. Ortiz.',
          review: 'Look for the question, relevant facts, a referral to the right person, and no diagnosis.',
          after: 'That is a careful note: clear, humble about its role, and useful to the team.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is refusing a treatment not proof that someone lacks capacity? Name two of the four abilities.',
          look: ['capacity', 'understand', 'appreciate', 'reason', 'choice', 'disagree'],
          model: 'Capacity is about the ability to make a decision, not whether others agree with it. A person may refuse for reasons that are their own. Clinicians check abilities such as understanding the information and appreciating how it applies to them.',
        },
      },
      { say: 'Ethics note. Capacity is specific to a decision and to a time. Someone may be able to choose a meal and not a surgery, or be clearer in the morning.' },
    ],
    recap: [
      'Clinicians separate wakefulness from awareness: coma, unresponsive wakefulness, minimally conscious state.',
      'The Glasgow Coma Scale adds eyes, verbal and motor scores, from 3 to 15.',
      'Capacity checks four abilities: understand, appreciate, reason, express a choice.',
      'An advance directive raises the identity question: does an earlier self bind a later one?',
    ],
    words: [
      { term: 'decision-making capacity', means: 'a person’s ability to understand, appreciate and reason about a choice and state it' },
      { term: 'informed consent', means: 'agreeing to a treatment after understanding what it involves' },
      { term: 'advance directive', means: 'a written statement of wishes for future care' },
      { term: 'minimally conscious state', means: 'a condition with some clear but inconsistent signs of awareness' },
      { term: 'ethics consult', means: 'a hospital service that helps teams think through hard decisions' },
    ],
    homework: {
      deed: 'Write a one-page “what matters to me” note and share it',
      how: '1. Write one page: what matters most to you in life, what you would want people to know if you could not speak for yourself, and who you would trust to speak for you.\n2. Share it with someone you trust and ask what they would add.\n3. Note one question you are unsure about.\n4. This is a personal note, not a legal document. To make one, check your own state’s forms.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'phil301-12',
    title: 'On the job: judging an AI system’s claims',
    minutes: 14,
    goals: [
      'Turn a vague claim like “it understands customers” into a test you can run',
      'Count errors from a sample and project what they mean at scale',
      'Write an honest recommendation about using an AI system',
    ],
    steps: [
      {
        say: 'Last case in this unit. You are an operations analyst at a small online shop. Your manager is excited about an AI chatbot and wants your view.',
        board: {
          title: 'PHIL 301 · On the Job: The AI Claim',
          lines: [
            'The case: a vendor’s chatbot for customer support',
            'From “understands” to a test',
            'Sample, count, project',
            'The result: a recommendation memo',
          ],
        },
      },
      { say: 'The vendor’s slide says: “Our assistant truly understands your customers and is 95% accurate.” Your manager asks, “Can we trust that?”' },
      { say: 'Everything in the last lessons applies. “Understands” is a claim from the Chinese room debate, and “95%” is a number with no stated test.' },
      {
        say: 'Start by turning each vague claim into a question you can check. Copy the pattern.',
        board: {
          title: 'From claim to test',
          lines: [
            '“Understands” becomes: handles our real questions correctly',
            '“95% accurate” becomes: at what task, on whose questions?',
            'Who graded the answers, and how?',
            'What happens on the 5% that goes wrong?',
          ],
        },
      },
      {
        check: {
          ask: 'The vendor tested on its own list of easy questions. What is the main problem with the 95% figure?',
          replies: [
            'It tested too many questions',
            'It may not match your real customers’ questions',
            'It is too high to be true',
            'Nothing is wrong',
          ],
          right: 1,
          why: 'A test only tells you about the cases in it. Your shop’s questions about returns, sizes and odd orders may be harder. Test on your own real cases.',
        },
      },
      { say: 'The plan: borrow fifty past customer questions, remove names and private details, run them through a trial of the system, and grade the answers.' },
      { say: 'Use a spreadsheet, Excel or Google Sheets. One row a question, with columns for the question, the answer, correct or not, and the type of error.' },
      {
        say: 'Grade with a simple scale and write down what went wrong. Types of error teach you more than the total does.',
        board: {
          title: 'Grading the answers',
          lines: [
            'Correct: the answer is right and complete',
            'Wrong: a false claim (like a made-up refund rule)',
            'Unsafe: asks for private data or makes a promise',
            'Should have handed off to a human',
          ],
        },
      },
      {
        solve: {
          title: 'What does 8% mean?',
          prompt: 'You grade 50 test answers and find 4 with a false claim. If the shop gets 500 chats a day, about how many chats a day would you expect to contain a false claim at that rate?',
          answer: 40,
          tolerance: 1,
          hints: [
            '4 out of 50 is 8%.',
            '8% of 500.',
          ],
          solution: '4 ÷ 50 = 8%. 8% of 500 chats is 0.08 × 500 = 40 chats a day. Even a good-sounding figure can mean many mistakes at scale, which is why handoff matters.',
          after: 'Yes. A small rate times a large volume is a lot of real customers.',
        },
      },
      {
        check: {
          ask: 'The bot answers 40 of 50 test questions correctly and the vendor says “80%.” What should you add to the report?',
          replies: [
            'Nothing; 80% is exact',
            'That 50 questions is a small sample, so the true rate could differ',
            'That 80% is perfect',
            'That the vendor lied',
          ],
          right: 1,
          why: 'A small sample gives a rough estimate. Say so, and plan a fresh check after real use.',
        },
      },
      { say: 'One more caution. A small sample has wide uncertainty. Fifty answers is a start, not a guarantee, so say that in your report.' },
      {
        lab: {
          title: 'Audit the chatbot at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun has printed the first ten graded answers from the trial. Find the pattern in the mistakes.',
          steps: [
            {
              do: 'Read the first wrong answer',
              see: 'A customer asks about returning sale items. The bot says, “You have 90 days,” but the shop’s policy is 30 days.',
            },
            {
              do: 'Read the second wrong answer',
              see: 'A customer asks for a refund on a damaged order. The bot promises a refund and a coupon the shop does not offer.',
            },
            {
              do: 'Classify the errors',
              ask: 'What type of error are these two?',
              replies: ['Made-up policy stated as fact', 'Slow response', 'Rude tone'],
              right: 0,
              why: 'The bot is fluent and confident but wrong about the shop’s rules. Fluent text is not the same as correct text, which is Searle’s warning in daily form.',
            },
            {
              do: 'Choose the safeguard',
              ask: 'Which safeguard best fits these errors?',
              replies: ['Let the bot answer anything', 'Have it quote the written policy and hand off to a person on refunds', 'Turn it off permanently'],
              right: 1,
              why: 'Limit the bot to checked sources on policy and send money decisions to a human. That keeps the benefit and reduces the harm.',
            },
          ],
          record: 'In your own words: what rule would you give the bot so it makes fewer false promises?',
          after: 'A pattern of errors points to a fix. That is the use of an audit.',
        },
      },
      { say: 'Real teams use frameworks. In 2023 the U.S. standards agency NIST published its AI Risk Management Framework: govern, map, measure, manage.' },
      { say: 'Your memo does not need the framework’s words. It needs the habit: define the use, measure it, manage the risks, name who is in charge.' },
      {
        say: 'Shape of the memo matters here too. The manager must be able to say yes, no or later after one read.',
        board: {
          title: 'Shape of a recommendation memo',
          lines: [
            'Recommendation first, in one line',
            'How you tested, in one line',
            'Results: the numbers and the kinds of error',
            'Limits and who stays in charge',
          ],
        },
      },
      {
        code: {
          title: 'The recommendation memo',
          kind: 'write',
          prompt: 'Write a short memo (90–180 words) to the manager about the chatbot. Say how you tested it, what errors you found, and whether you recommend using it, with what limits.',
          starter: 'The chatbot is great.',
          tests: [
            { name: 'Between 90 and 180 words', words: [90, 180] },
            { name: 'Says how it was tested', uses: 'test|sample|sampled|trial|graded', flags: 'i' },
            { name: 'Reports errors', uses: 'error|wrong|mistake|false', flags: 'i' },
            { name: 'Recommends with limits', uses: 'recommend|only if|limit|pilot', flags: 'i' },
            { name: 'Mentions a human or handoff', uses: 'human|handoff|hand off|review|person', flags: 'i' },
          ],
          hints: [
            'Lead with your recommendation in one line.',
            'Give the test: 50 questions, 4 wrong, the kind of error.',
            'End with the limits: policy from written text, handoff to a person on money.',
          ],
          solution: 'Hi Sam, my recommendation: use the chatbot as a limited pilot, not as a full replacement. I tested it on 50 past customer questions with private details removed, and graded each answer in a spreadsheet. Four answers, 8%, were wrong, mostly made-up refund and return rules stated as fact. At 500 chats a day that could be about 40 chats with a false claim. I recommend that it quote our written policy only, hand off any refund or complaint to a human, and tell customers it is a bot. Fifty questions is a small sample, so I suggest we review a fresh sample after two weeks.',
          review: 'Look for method, results with numbers, a recommendation with conditions, and honest uncertainty.',
          after: 'That is a memo that helps a manager decide, and it protects customers too.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down one claim about AI that you have seen advertised, and the test you would run to check it.',
          example: 'Claim: “It writes like a human.” Test: ten blind samples, five human and five AI, and ask ten readers to pick.',
        },
      },
      { say: 'Ethics note. Tell customers when they talk to a machine, keep their private data out of tests, and keep a person in charge of key decisions.' },
    ],
    recap: [
      'Turn a vague claim like “understands” into a test on your own real cases.',
      'Grade a sample in a spreadsheet and record the types of error, not only the total.',
      'A small error rate times a large volume is many real people: plan a handoff to a human.',
      'Report the method, the numbers, the limits and your recommendation honestly.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of how a system really performs' },
      { term: 'test set', means: 'a collection of cases used to measure a system' },
      { term: 'handoff', means: 'passing a case from a machine to a person' },
      { term: 'risk register', means: 'a list of what could go wrong, how likely, and who owns the fix' },
      { term: 'pilot', means: 'a small, limited trial before using something widely' },
    ],
    homework: {
      deed: 'Audit a free public chatbot on 15 questions you can check',
      how: '1. Choose a free public chatbot. Do not type private information.\n2. Write 15 questions with answers you can verify from a reliable source, such as facts, dates or simple rules.\n3. In a spreadsheet, log each question, its answer, whether it is correct, and the error type.\n4. Compute the error rate and write a three-sentence recommendation.',
      link: 'https://www.nist.gov/itl/ai-risk-management-framework',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'phil301-13',
    title: 'Your project: plan a position paper',
    minutes: 13,
    goals: [
      'Choose a live question in knowledge, mind or AI and narrow it to one you can answer',
      'Write your claim in one sentence and map its argument, objection and reply',
      'Plan four sittings and three sources for the paper',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will write one real thing, a position paper on a live question, and finish with a piece you can show anyone.',
        board: {
          title: 'PHIL 301 · Your Project',
          lines: [
            'A position paper: about 1,200 words',
            'Lesson 13: plan it. 14: draft it',
            'Lesson 15: test it on readers. 16: finish and show it',
            'Each homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why a paper? It is the skill employers and graduate schools ask for: take a hard question, reason clearly, say it plainly.' },
      { say: 'It is also yours to keep. A paper on a question you care about is better than any exercise, because someone can read it and see how you think.' },
      {
        say: 'Step one is choosing a question. It must be live, so smart people disagree, and narrow, so you can answer it in 1,200 words.',
        board: {
          title: 'Choosing a question',
          lines: [
            'Live: thoughtful people really disagree',
            'Narrow: one claim, not a whole field',
            'Yours: you care about it and have a view',
            'Findable: you can get three good sources',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the better paper question: “What is mind?” or “Should a hospital treat a patient’s earlier written wishes as binding after memory loss?”',
          replies: [
            'The first, since it is bigger',
            'The second, since it is live, narrow and answerable',
            'Neither can be answered',
            'Both are equally narrow',
          ],
          right: 1,
          why: 'A paper needs a question you can answer with one clear claim. “What is mind?” takes a lifetime. The second can be answered in a position, with reasons.',
        },
      },
      { say: 'Philosophers say you do not know what you think until you write it. A plan is a way of finding out early, while changes are cheap.' },
      { say: 'Here are starters from this class. You can use one or invent your own. Pick the one that makes you want to argue.' },
      {
        say: 'Pick one that fits your life. A nurse might choose the hospital case, a coder the machine-mind one.',
        board: {
          title: 'Question starters',
          lines: [
            'Does passing a test like Turing’s count as evidence of thinking?',
            'Can an earlier self’s wishes bind a later self?',
            'Is confidence in an eyewitness good evidence of accuracy?',
            'Would a perfect copy of you be you?',
          ],
        },
      },
      { say: 'Do not wait to feel ready. Pick a question today. A paper on an imperfect question beats an unwritten paper on a perfect one.' },
      { say: 'Step two is your claim: one sentence that says what you think and could be wrong. “It is complicated” is not a claim. “X, because Y” is.' },
      {
        check: {
          ask: 'Which sentence is a claim a paper could defend?',
          replies: [
            'Machines and minds are interesting topics',
            'Many philosophers have written on this',
            'Passing the Turing test is good, though not conclusive, evidence of thinking',
            'It depends on many things',
          ],
          right: 2,
          why: 'A claim takes a side and could be wrong. The others only announce a topic or dodge. A good claim already hints at its own limits, like “good, though not conclusive.”',
        },
      },
      { say: 'Step three is the map. Before you draft, sketch the skeleton: your claim, your best reason, the best objection, and how you reply.' },
      {
        say: 'This is the argument map, one page. Draw it on paper in five boxes.',
        board: {
          title: 'The argument map',
          lines: [
            'Claim: what I will defend',
            'Reason 1 and Reason 2, with an example each',
            'Best objection, in its strongest form',
            'My reply, and what I concede',
          ],
        },
      },
      {
        lab: {
          title: 'Map an argument at the round table',
          at: 1,
          intro: 'Come to the round table. Jun has a claim on a card and five empty boxes. We will fill the map together for one question.',
          steps: [
            {
              do: 'Read the claim card',
              see: 'It reads: “A hospital should give weight to a patient’s earlier written wishes, but not treat them as final.”',
            },
            {
              do: 'Place the best reason',
              ask: 'Which is the strongest reason for the claim?',
              replies: ['Paperwork is boring', 'Earlier wishes show what the person valued when fully able to decide', 'Hospitals like rules'],
              right: 1,
              why: 'A good reason bears on the claim. The wishes were made when the person could weigh the issues, and that gives them real authority.',
            },
            {
              do: 'Place the best objection',
              ask: 'Which objection is strongest against the claim?',
              replies: ['The present person may be content, so the old wishes may not serve them', 'Nobody signs forms', 'It costs money'],
              right: 0,
              why: 'This is Dresser’s worry: the present self has interests too. A strong objection is one the author finds hard to answer.',
            },
            {
              do: 'Place the reply',
              see: 'Jun writes: “I grant that present interests matter, which is why the wishes are weighed, not final. A team can look at both.”',
            },
          ],
          record: 'In your own words: which box of the map would be hardest for your own question, and why?',
          after: 'Your map will not be perfect. Its job is to show you where the argument is thin before you spend time writing.',
        },
      },
      { say: 'Step four is sources. Plan three: a reference for the lay of the land, a primary source (the thinker’s own words), and one real case or study.' },
      {
        code: {
          title: 'Your plan in one paragraph',
          kind: 'write',
          prompt: 'Write your plan (60–140 words): your question, your claim in one sentence, your two reasons, the best objection, and the three sources you will use.',
          starter: 'My paper is about minds.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'States a question', uses: 'question|should|whether|can |does |would ', flags: 'i' },
            { name: 'States a claim', uses: 'claim|I will argue|I argue|my view|thesis', flags: 'i' },
            { name: 'Names an objection', uses: 'object|critic|worry|challenge', flags: 'i' },
            { name: 'Names sources', uses: 'source|read|Stanford|book|article|paper', flags: 'i' },
          ],
          hints: [
            'Start with the question in one line.',
            'Write your claim as “I will argue that…”',
            'End with the three sources and the best objection.',
          ],
          solution: 'My question is whether a hospital should treat a patient’s earlier written wishes as binding after memory loss. My claim: I will argue that they deserve real weight but should not be final. My two reasons: they were made when the patient could weigh the choice, and they respect who the person was. The best objection is that the present person may have different interests. My sources will be the Stanford Encyclopedia entry on personal identity for background, a passage by Dworkin or Dresser as a primary source, and one real case from a hospital ethics article.',
          review: 'Look for a real question, a one-sentence claim, two reasons, an honest objection and three kinds of source.',
          after: 'That is a plan. It will change as you write, which is fine.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four dates you will work on the paper this week: planning, drafting, reader feedback and finishing.',
          example: 'Mon: plan. Wed: draft. Fri: ask two readers. Sun: finish.',
        },
      },
    ],
    recap: [
      'Choose a live, narrow, personal question you can answer in about 1,200 words.',
      'Write one claim sentence that takes a side and could be wrong.',
      'Map the argument first: claim, reasons, strongest objection, reply.',
      'Plan three sources and four sittings before you draft.',
    ],
    words: [
      { term: 'position paper', means: 'a short paper that states and defends a view on a question' },
      { term: 'claim', means: 'the one-sentence view a paper defends' },
      { term: 'argument map', means: 'a one-page sketch of claim, reasons, objection and reply' },
      { term: 'primary source', means: 'a thinker’s own words, not someone else’s summary of them' },
    ],
    homework: {
      deed: 'Project step 1: choose your question, claim and map, and plan sources',
      how: '1. Choose one live question from this class and write it at the top of a page.\n2. Write your claim as one sentence, then two reasons, the best objection and your reply, as a one-page map.\n3. List three sources: a reference entry, a primary source and a real case or study.\n4. Write four dates for the four sittings. Keep the page: it is the start of your project.',
      link: 'https://plato.stanford.edu/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'phil301-14',
    title: 'Your project: draft the paper',
    minutes: 14,
    goals: [
      'Draft an introduction that states the question, claim and route',
      'Write body paragraphs with one idea, an example and a source each',
      'Give credit to sources properly and keep the thinking your own',
    ],
    steps: [
      {
        say: 'You have a map and sources. Today you draft. The first draft is not meant to be good. It is meant to exist, so you have something to improve.',
        board: {
          title: 'PHIL 301 · Your Project: Draft',
          lines: [
            'Budget the words',
            'Introduction: question, claim, route',
            'Body: one idea a paragraph',
            'Credit your sources',
          ],
        },
      },
      { say: 'Start with a word budget. A 1,200-word paper without a plan runs long in the middle and rushes the objection. Budget it like a schedule.' },
      {
        solve: {
          title: 'Budget the words',
          prompt: 'Your paper is 1,200 words. The introduction is 150, the conclusion 150, and the objection-and-reply section 300. The rest is split equally across three body sections. How many words is each body section?',
          answer: 200,
          hints: [
            'Subtract 150, 150 and 300 from 1,200.',
            'Divide what is left by 3.',
          ],
          solution: '1,200 − 150 − 150 − 300 = 600. Divided across three body sections, that is 200 words each.',
          after: 'Yes. A budget keeps the objection from being squeezed out at the end.',
        },
      },
      { say: 'The introduction has three jobs, and it can do them in five or six sentences. Many drafts spend a whole page circling.' },
      {
        say: 'Here is the shape. Copy it, and notice that the claim comes early.',
        board: {
          title: 'The introduction',
          lines: [
            'Hook: a short case or a puzzle that raises the question',
            'The question, stated plainly',
            'Your claim: “I will argue that…”',
            'The route: what each section does',
          ],
        },
      },
      {
        check: {
          ask: 'A draft opens: “Since the dawn of time, humans have wondered about minds.” What is wrong with this opening?',
          replies: [
            'It is too specific',
            'It is empty: it names no case, question or claim',
            'It contains a claim',
            'It is too short',
          ],
          right: 1,
          why: 'A sweeping opening wastes your best sentences. Start with a concrete case or a puzzle and get to your claim within a paragraph.',
        },
      },
      { say: 'Body paragraphs next. One idea each, in a fixed pattern a reader can follow without effort. Philosophers rely on the same habit.' },
      {
        say: 'Use this pattern for each body paragraph. It keeps you from drifting.',
        board: {
          title: 'A body paragraph',
          lines: [
            'Topic sentence: the one idea of this paragraph',
            'Reason or source: what supports it',
            'Example: a short case that makes it concrete',
            'Link back: how it supports your claim',
          ],
        },
      },
      {
        say: 'Between the paragraphs sits the glue. Short links tell the reader how each idea connects to the one before.',
        board: {
          title: 'Link words that carry an argument',
          lines: [
            'Adding: also, moreover, in addition',
            'Contrasting: however, yet, on the other hand',
            'Reasoning: because, so, it follows that',
            'Conceding: granted, admittedly, even so',
          ],
        },
      },
      { say: 'Credit matters. When you use someone’s idea or words, say so. Quote exactly with quote marks, or paraphrase and still credit the source.' },
      { say: 'Pick one style, such as MLA, APA or Chicago, and use it throughout. Your school or reader may name one. Purdue OWL explains each.' },
      {
        check: {
          ask: 'You paraphrase a sentence from a book in your own words, with no quote marks and no credit. Is this plagiarism?',
          replies: [
            'No, since the words are yours',
            'Yes: the idea still needs credit',
            'Only if you copy it word for word',
            'Only in school',
          ],
          right: 1,
          why: 'Plagiarism covers ideas as well as words. Credit the source even when you rewrite. Honest credit also makes your paper look more serious.',
        },
      },
      { say: 'Close with a conclusion that adds something: your claim restated in light of the objection, and what follows. Do not just repeat the intro.' },
      { say: 'A note on tools. If you use an AI system to brainstorm, say so, and check every fact it gives you. The thinking in the paper has to be yours.' },
      {
        code: {
          title: 'Draft a body paragraph with an objection',
          kind: 'write',
          prompt: 'Write one body paragraph (100–200 words) for your paper. State its one idea, support it with a reason or a source, give a short example, then raise an objection to it and reply.',
          starter: 'Earlier wishes matter.',
          tests: [
            { name: 'Between 100 and 200 words', words: [100, 200] },
            { name: 'Gives a reason', uses: 'because|reason|since|argues|according to', flags: 'i' },
            { name: 'Gives an example', uses: 'for example|for instance|consider|suppose|imagine', flags: 'i' },
            { name: 'Raises an objection', uses: 'object|critic|one might|worry|however', flags: 'i' },
            { name: 'Replies', uses: 'reply|respond|but |yet |I grant', flags: 'i' },
          ],
          hints: [
            'First sentence: the one idea of the paragraph.',
            'Use “for example” and a short case.',
            'Then: “One might object… But…”',
          ],
          solution: 'A person’s earlier written wishes deserve real weight, because they were made when the person could weigh the choice with full understanding. For example, consider a retired teacher who writes that she does not want a feeding tube if she can no longer recognize her family. Years later she has advanced dementia and the question arises. Her written wish expresses what she cared about when she could decide. One might object that the present woman may seem content and may not recognize the wish as hers. I grant that her present interests matter. But the wish is not a trump card. It is strong evidence about what she valued, and a team should weigh it alongside what she seems to want now.',
          review: 'Look for a single clear idea, a supported reason, a concrete example, a fair objection and a reply.',
          after: 'That paragraph does the whole job in miniature. Repeat it, and you have a paper.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are the four parts of a body paragraph, and why does each paragraph get only one idea?',
          look: ['topic', 'reason', 'example', 'link', 'one idea', 'reader'],
          model: 'A body paragraph has a topic sentence, a reason or source, an example, and a link back to the claim. Keeping it to one idea lets the reader follow without effort and lets you see which paragraphs are doing real work.',
        },
      },
      { say: 'Write badly first and fix later. Many writers set a timer, keep typing and never stop to polish. Polishing comes in lesson 15.' },
    ],
    recap: [
      'Budget the words before you draft, and protect the objection section.',
      'An introduction gives a concrete hook, the question, your claim and the route.',
      'A body paragraph has one idea, a reason or source, an example and a link back.',
      'Credit ideas as well as words, use one citation style, and own your thinking.',
    ],
    words: [
      { term: 'topic sentence', means: 'the sentence that states a paragraph’s one idea' },
      { term: 'paraphrase', means: 'putting someone’s idea in your own words, still with credit' },
      { term: 'plagiarism', means: 'using someone’s words or ideas without credit' },
      { term: 'citation style', means: 'a set format for crediting sources, such as MLA, APA or Chicago' },
    ],
    homework: {
      deed: 'Project step 2: write a full first draft of about 1,200 words',
      how: '1. Use your map and word budget from lesson 13.\n2. Write the introduction, three body sections, the objection and reply, and a short conclusion.\n3. Credit each source as you use it, in one citation style.\n4. Do not stop to polish. Save the draft with today’s date in the file name.',
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'phil301-15',
    title: 'Your project: test it on readers and improve it',
    minutes: 14,
    goals: [
      'Ask two real readers for useful feedback with specific questions',
      'Sort feedback into big problems, middle problems and small ones',
      'Revise the paper, cutting words and strengthening the weakest part',
    ],
    steps: [
      {
        say: 'You have a draft. Now comes the step most people skip: let someone else read it. Your own eyes cannot see what you meant but did not write.',
        board: {
          title: 'PHIL 301 · Your Project: Improve',
          lines: [
            'Ask two readers',
            'Ask specific questions',
            'Sort the feedback',
            'Revise: big first, small last',
          ],
        },
      },
      { say: 'Choose two different readers. A friend outside philosophy tests clarity. Someone who likes to argue tests the logic.' },
      { say: 'A reader who says “it is good” gives you nothing. So ask for something you can act on. Specific questions get specific answers.' },
      {
        say: 'Here are good questions to send with the draft. Copy a few.',
        board: {
          title: 'Questions for readers',
          lines: [
            'In one sentence, what is my claim?',
            'Where did you stop following me?',
            'What is the strongest objection I missed?',
            'Which paragraph could be cut?',
          ],
        },
      },
      {
        check: {
          ask: 'A reader’s one-sentence version of your claim is different from yours. What does this tell you?',
          replies: [
            'The reader is careless',
            'The draft does not yet say what you meant, so fix the draft',
            'Your claim was perfect',
            'The topic is too hard',
          ],
          right: 1,
          why: 'A reader’s summary shows what your page actually says. If it differs from what you meant, the page needs work, not the reader.',
        },
      },
      {
        check: {
          ask: 'A reader says your paper is “great” and nothing else. What is the best next move?',
          replies: [
            'Stop: you are done',
            'Thank them and ask a specific question, like where they stopped following you',
            'Ask them to lie less',
            'Argue with them',
          ],
          right: 1,
          why: 'General praise gives you nothing to act on. A specific question turns kindness into information.',
        },
      },
      { say: 'When feedback comes, do not defend. Say thank you, write everything down, and decide later. Arguing with a reader teaches the next one to be quiet.' },
      { say: 'Some advice will be wrong, and that is fine. You are the author. Take what makes the paper truer, and leave what only makes it different.' },
      { say: 'Then sort it. Not all advice is equal. Some changes rescue the paper, and some only polish it, so do the big ones first.' },
      {
        say: 'Use three piles. Copy them and sort every comment you receive.',
        board: {
          title: 'Sort the feedback',
          lines: [
            'Big: the claim is unclear or the argument has a hole',
            'Middle: a paragraph is muddled, an example is weak',
            'Small: wording, commas, typos',
            'Fix big, then middle, then small',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the comments at the round table',
          at: 1,
          intro: 'Come to the round table. Jun has laid out four comments from readers of a draft. Put each in the right pile before we revise.',
          steps: [
            {
              do: 'Read comment one: “I cannot tell what you are arguing.”',
              ask: 'Which pile is this?',
              replies: ['Small', 'Middle', 'Big'],
              right: 2,
              why: 'If the claim is not clear, nothing else matters yet. Revise the introduction and the claim first.',
            },
            {
              do: 'Read comment two: “An example does not fit”',
              ask: 'Which pile is this?',
              replies: ['Middle', 'Small', 'Big'],
              right: 0,
              why: 'A weak example hurts one paragraph, not the whole paper. It goes in the middle pile.',
            },
            {
              do: 'Read comment three: “Check the comma after ‘however.’”',
              see: 'This is a small, easy fix. It goes in the small pile and gets done last.',
            },
            {
              do: 'Read comment four: “Nobody would say that objection”',
              ask: 'What should you do?',
              replies: ['Ignore it', 'Rewrite the objection in a form its defender would accept', 'Delete the objection'],
              right: 1,
              why: 'An honest objection is what makes a paper credible. Steelman it, then answer it, which is a big or middle fix depending on how weak it was.',
            },
          ],
          record: 'In your own words: which comment would you most want a reader to give you, and why?',
          after: 'Good sorting saves hours. Fix the big thing first and some small things disappear on their own.',
        },
      },
      { say: 'Techniques for revising. First, a reverse outline: write one line for what each paragraph actually does. Gaps and repeats jump out.' },
      { say: 'Second, read it aloud: your ear catches clumsy sentences before your eye does. Third, cut about ten percent. Drafts are better shorter.' },
      { say: 'Revise in passes, not all at once: one pass for the argument, one for the structure, and one last pass for the sentences themselves.' },
      {
        solve: {
          title: 'Cut ten percent',
          prompt: 'Your draft is 1,250 words and you decide to cut ten percent. How many words should the revised paper have?',
          answer: 1125,
          tolerance: 5,
          unit: 'words',
          accept: ['1,125', '1125 words'],
          hints: [
            'Ten percent of 1,250 is 125.',
            'Subtract 125 from 1,250.',
          ],
          solution: '10% of 1,250 is 125. 1,250 − 125 = 1,125 words. Cutting is easier when you have a number to reach.',
          after: 'Yes. A target stops you from cutting nothing.',
        },
      },
      {
        say: 'Last, check the facts and credits. Every date, quotation and claim about what someone said should be verified against the source.',
        board: {
          title: 'Final checks before you share',
          lines: [
            'Every quote matches the source exactly',
            'Every name, date and title is right',
            'Every idea from a source is credited',
            'The conclusion follows from what you argued',
          ],
        },
      },
      {
        code: {
          title: 'Ask a reader, in writing',
          kind: 'write',
          prompt: 'Write a short message (60–120 words) to a reader asking for feedback on your draft. Say what the paper is about, what you want them to look for, and when you need the answer.',
          starter: 'Please read my paper.',
          tests: [
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Says what the paper is about', uses: 'paper|draft|essay|argues|about', flags: 'i' },
            { name: 'Asks specific questions', uses: 'claim|where|strongest|unclear|confus|objection|cut', flags: 'i' },
            { name: 'Gives a date or time', uses: 'by |before |Friday|Sunday|Monday|Tuesday|Wednesday|Thursday|Saturday|tomorrow|week', flags: 'i' },
            { name: 'Thanks the reader', uses: 'thank|appreciate', flags: 'i' },
          ],
          hints: [
            'One line on the paper: question and claim.',
            'Two or three specific questions.',
            'A date and a thank-you.',
          ],
          solution: 'Hi Maya, thank you for offering to read my draft. It is a 1,200-word paper arguing that a hospital should give real, but not final, weight to a patient’s earlier written wishes. Could you tell me, in one sentence, what my claim is? Please mark where you stop following me, and tell me the strongest objection I missed. Honest is better than kind. If you can send comments by Friday, I will have time to revise. I really appreciate it.',
          review: 'Look for a short description, specific questions and a deadline, written warmly.',
          after: 'That message gets better feedback than “please read my paper.” Use it as a template.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down the three piles and one example of a comment that would go in each.',
          example: 'Big: I cannot tell your claim. Middle: this example does not fit. Small: a typo.',
        },
      },
    ],
    recap: [
      'Ask two different readers specific questions, and do not defend when they answer.',
      'Sort feedback into big, middle and small, and fix in that order.',
      'Revise with a reverse outline, a read-aloud and a cut of about ten percent.',
      'Check every quote, date and credit before you share the paper.',
    ],
    words: [
      { term: 'reverse outline', means: 'a list made after drafting of what each paragraph actually does' },
      { term: 'feedback', means: 'a reader’s response that helps you improve your work' },
      { term: 'steelman', means: 'restate a view in its strongest form before answering it' },
      { term: 'revision', means: 'rewriting to improve ideas and structure, not only fixing typos' },
    ],
    homework: {
      deed: 'Project step 3: get two readers’ feedback and revise your draft',
      how: '1. Send your draft and three specific questions to two different readers, with a deadline.\n2. Write their answers down and sort every comment into big, middle and small.\n3. Revise the big problems first, then the middle, then the small. Cut about ten percent.\n4. Keep a short log: what each reader said and what you changed.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'phil301-16',
    title: 'Your project: finish it, show it, use it',
    minutes: 13,
    goals: [
      'Finish the paper with a title, an abstract and a clean final check',
      'Put the project on a résumé and in a portfolio, and say it in an interview',
      'Name your next steps for learning more',
    ],
    steps: [
      {
        say: 'Last lesson of the project, and of the class. Today you finish the paper, show it, and learn how to talk about it to people who can open doors.',
        board: {
          title: 'PHIL 301 · Your Project: Show It',
          lines: [
            'Finish: title, abstract, final read',
            'Show: a portfolio page',
            'Say it: résumé line and interview answer',
            'Next steps',
          ],
        },
      },
      { say: 'Look back for a moment. You started this class asking what knowing is. Now you can test a claim, trace a cause and judge an AI claim. That is real.' },
      { say: 'Finishing is a skill. Many good papers die at 90 percent. Set a rule: one last read aloud, one last check of facts and credits, and then you stop.' },
      {
        say: 'Start with the title. It should say what you argue, not just the topic. A reader should know your claim before page one.',
        board: {
          title: 'Title and abstract',
          lines: [
            'Title: says your claim or your question',
            'Abstract: about 100 words, one paragraph',
            'It states: the question, claim, reason, objection met',
            'Write it last, when you know what the paper says',
          ],
        },
      },
      {
        check: {
          ask: 'Which title is best for a paper arguing that earlier written wishes deserve weight but are not final?',
          replies: [
            'Thoughts on Minds',
            'Philosophy and Hospitals',
            'Weighing the Earlier Self: Why Advance Directives Guide but Do Not Bind',
            'My Paper',
          ],
          right: 2,
          why: 'It names the topic and tells the reader your position. The others tell nothing about what you argue.',
        },
      },
      { say: 'The abstract is a miniature of the whole paper. Someone should be able to decide from it alone whether to read on, and what they will find.' },
      {
        code: {
          title: 'Write your abstract',
          kind: 'write',
          prompt: 'Write an abstract (70–120 words) for a paper that argues a hospital should give real but not final weight to a patient’s earlier written wishes after memory loss. Include the question, the claim, the main reason, and the objection you answer.',
          starter: 'This paper is about wishes.',
          tests: [
            { name: 'Between 70 and 120 words', words: [70, 120] },
            { name: 'Gives the question', uses: 'question|whether|asks', flags: 'i' },
            { name: 'Gives the claim', uses: 'argue|claim|I hold|defend|maintain', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|reason|since', flags: 'i' },
            { name: 'Mentions the objection', uses: 'object|critic|worry|challenge', flags: 'i' },
          ],
          hints: [
            'Sentence one: the question. Sentence two: the claim.',
            'Sentence three: the main reason.',
            'Sentence four: the objection and how you answer it.',
          ],
          solution: 'This paper asks whether a hospital should treat a patient’s earlier written wishes as binding after memory loss. I argue that they deserve real weight but should not be final, because they were made when the person could weigh the choice and express what she valued. The main objection is that the present person has interests that may differ. I reply that the wishes should be weighed alongside the patient’s present voice, not obeyed blindly, and I show how a care team can do this in one concrete case.',
          review: 'Look for the question, claim, reason and answered objection in about 100 words, with no new claims.',
          after: 'Exactly right. Notice there is nothing in the abstract the paper does not do.',
        },
      },
      {
        say: 'One more thing before you share it. Read the first and last paragraph together. Does the ending answer the question the beginning asked?',
        board: {
          title: 'The last read',
          lines: [
            'Does the ending answer the opening question?',
            'Does every paragraph earn its place?',
            'Is the strongest objection met fairly?',
            'Would you sign your name to every sentence?',
          ],
        },
      },
      { say: 'Now show it. A portfolio is just a place where someone can find your best work. It can be a folder, a PDF, or a simple web page, and it can be free.' },
      {
        say: 'A portfolio page needs very little. Copy this list for your paper.',
        board: {
          title: 'A portfolio page',
          lines: [
            'Title, your name and the date',
            'The abstract at the top',
            'The paper as a PDF someone can open',
            'Two sentences on what you learned',
          ],
        },
      },
      { say: 'Next, the résumé. One line, built from a verb, a thing and a result. Employers read hundreds. Yours should say what you did and what it shows.' },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Interested in philosophy and AI',
            'Wrote a 1,200-word paper on advance directives, revised after two readers’ feedback',
            'Philosophy student',
            'Good at thinking',
          ],
          right: 1,
          why: 'It names what you made, how big it was, and shows you revised from feedback. Specific beats general every time.',
        },
      },
      { say: 'Name the skills the project shows. They are real and they transfer: argument analysis, clear writing, research, and handling objections fairly.' },
      { say: 'In an interview, expect “tell me about a project.” Have a two-minute answer: the question, your claim, the hardest objection, what you learned.' },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write a one-sentence résumé line for your paper, then a short interview answer (50–110 words in all) covering the question, your claim, the hardest objection and what you learned.',
          starter: 'I wrote a paper.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Names the paper or its size', uses: 'paper|essay|1,200|word', flags: 'i' },
            { name: 'States the claim', uses: 'argue|claim|concluded|position', flags: 'i' },
            { name: 'Names the hardest objection', uses: 'object|critic|challenge|hardest|pushback', flags: 'i' },
            { name: 'Says what was learned', uses: 'learn|learned|taught|realized', flags: 'i' },
          ],
          hints: [
            'Line one: Wrote a … paper on …, revised after … ',
            'Then: the question, the claim, the hardest objection.',
            'End with one thing you learned.',
          ],
          solution: 'Résumé line: Wrote a 1,200-word position paper on advance directives, revised after feedback from two readers. Interview answer: my paper asks whether earlier written wishes should bind a hospital after memory loss. I argue they deserve real weight but not final say. The hardest objection was that the present person has interests too. I learned that a reader’s feedback shows what the page actually says, and that stating an objection fairly makes an argument stronger.',
          review: 'Look for a concrete résumé line and a short spoken-style answer with all four parts.',
          after: 'That is ready to use. Say it aloud once, and it will come out smoothly.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what skills does your paper show, and how would you describe them to an employer in two sentences?',
          look: ['argument', 'writing', 'research', 'objection', 'feedback', 'skills'],
          model: 'The paper shows that I can take a hard question, research it, state a clear position, answer the best objection and revise from feedback. These are the skills of analysis and clear communication, useful in law, medicine, tech and management.',
        },
      },
      { say: 'Where next? PHIL 302 turns these skills to justice and the state. Keep reading the Stanford Encyclopedia, and write another paper.' },
    ],
    recap: [
      'Finish with a title that states your claim, an abstract written last, and one last check of facts and credits.',
      'A portfolio page can be a title, an abstract, a PDF and two sentences on what you learned.',
      'A résumé line names what you made, its size and a result such as revision from feedback.',
      'Prepare a two-minute interview answer: question, claim, hardest objection and what you learned.',
    ],
    words: [
      { term: 'abstract', means: 'a short summary of a paper’s question, claim, reason and answered objection' },
      { term: 'portfolio', means: 'a collection of your best work that others can look at' },
      { term: 'transferable skill', means: 'an ability that helps in many kinds of work' },
      { term: 'interview answer', means: 'a short spoken summary of your project, about two minutes long' },
    ],
    homework: {
      deed: 'Project step 4: finish the paper, write the abstract and show it',
      how: '1. Do a last read aloud and a final check of quotes, dates and credits.\n2. Give the paper a title that states your claim and write a 100-word abstract.\n3. Save it as a PDF and make a portfolio page or folder with the title, abstract, PDF and two sentences on what you learned.\n4. Write a résumé line and say a two-minute interview answer aloud once. Send the paper to one person.',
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
  {
    ask: 'You are testing the claim “Ana knows the train leaves at 8.” She read an old timetable, but the train happens to leave at 8 today because of a rare change. Which question of the four tests fails?',
    replies: [
      'Is it true?',
      'Does she believe it?',
      'Could it easily have been false? (the luck check)',
      'Is it a claim?',
    ],
    right: 2,
    why: 'It is true and she believes it, and an old timetable looks like a reason. But the truth came by luck of a rare change, so she could easily have been wrong. The luck check fails.',
  },
  {
    ask: 'Ice cream sales and drownings both climb every July. What is the best next step before saying one causes the other?',
    replies: [
      'Ban ice cream',
      'Look for a common cause such as hot weather',
      'Assume the sales cause the drownings',
      'Ignore both',
    ],
    right: 1,
    why: 'Two things can rise together because a third thing drives both. Hot weather explains more swimmers and more ice cream, with no causal link between the two.',
  },
  {
    ask: 'In Lewis’s rock case, Suzy’s rock breaks the bottle and Billy’s would have a moment later. What does the simple “had it not happened” test wrongly say about Suzy’s throw?',
    replies: [
      'That it caused the shattering',
      'That it did not cause it, since the bottle would have broken anyway',
      'That the bottle did not break',
      'That Billy’s throw preempted hers',
    ],
    right: 1,
    why: 'With the backup rock, the bottle breaks even without Suzy’s throw, so the plain test says she did not cause it. Tracing the actual chain shows she did. This is preemption.',
  },
  {
    ask: 'In a thought experiment, a critic says, “I can imagine it, but imagining does not make it possible.” Which part is being attacked?',
    replies: [
      'The setup',
      'The step from the verdict to the lesson',
      'The date of publication',
      'The title',
    ],
    right: 1,
    why: 'The critic grants the imagining and denies it shows real possibility. That attacks the step from what we conceive to what the case is meant to show.',
  },
  {
    ask: 'An argument is valid, but one of its premises is false. What is the right description?',
    replies: [
      'Sound',
      'Unsound',
      'Invalid',
      'Both valid and sound',
    ],
    right: 1,
    why: 'A sound argument is valid and has only true premises. A false premise makes it unsound even if the logic is perfect.',
  },
  {
    ask: 'A U.S. civil case about a disputed deposit usually asks which standard of proof?',
    replies: [
      'Beyond a reasonable doubt',
      'Certainty',
      'No proof is needed',
      'Preponderance of the evidence',
    ],
    right: 3,
    why: 'Most civil cases need a preponderance: more likely than not. The criminal standard, beyond a reasonable doubt, is higher because liberty is at stake.',
  },
  {
    ask: '15% of taxis are blue and 85% are green. A witness who is right 80% of the time says the taxi was blue. About how likely is it that it was blue?',
    replies: [
      '41%',
      '80%',
      '15%',
      '95%',
    ],
    right: 0,
    why: 'Of 1,000 taxis she calls 120 of the 150 blue ones blue and 170 of the 850 green ones blue. 120 out of 290 is about 41%. The base rate pulls the answer far below 80%.',
  },
  {
    ask: 'Infections fall after reminder signs go up, but they fell almost as much in a ward with no signs. What is the best summary?',
    replies: [
      'The signs clearly worked',
      'The signs did nothing',
      'Both wards fell, so something shared may explain part of the drop; the signs may have added a little',
      'The data are useless',
    ],
    right: 2,
    why: 'A comparison ward shows what would have happened anyway. Part of the drop is shared, so a careful report says the signs may have helped but the evidence is not conclusive.',
  },
  {
    ask: 'A chart reads eyes 3, verbal 4, motor 6 on the Glasgow Coma Scale. What is the total?',
    replies: [
      '10',
      '12',
      '15',
      '13',
    ],
    right: 3,
    why: 'Add the three parts: 3 + 4 + 6 = 13. The scale gives teams a shared language, and clinicians read it with the whole picture.',
  },
  {
    ask: 'A bot answers 4 of 50 test questions with a false claim, and the shop gets 500 chats a day. About how many chats a day would you expect to contain a false claim at that rate?',
    replies: [
      '40',
      '4',
      '8',
      '400',
    ],
    right: 0,
    why: '4 of 50 is 8%, and 8% of 500 is 40. A small error rate over a large volume is many real customers, which is why a handoff to a person matters.',
  },
];
