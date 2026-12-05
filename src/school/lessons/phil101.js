// PHIL 101 — Intro to Philosophy. Professor Soraya Vandekamp, the Seminar Room
// in the Atheneum (stations: the demonstration table, the round table; Jun the
// graduate assistant; the trolley model and the ship puzzle). The first
// philosophy class: what philosophy is and how an argument is built, doubt and
// what we can know (Descartes), the mind-body problem and the self, and free
// will and the meaning of life. Ethics, formal logic and the history of the
// subject belong to PHIL 102, 201 and 202 and are only touched here. The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phil101-1',
    title: 'What philosophy is and how arguments work',
    minutes: 12,
    goals: [
      'Say what philosophy is and how it differs from just having opinions',
      'Pick out the premises and the conclusion of an argument',
      'Tell a good argument from a merely loud one',
    ],
    steps: [
      {
        say: 'Welcome to the Seminar Room, and to PHIL 101. I’m Professor Vandekamp. Pull up a chair. You’ll do most of the talking here, not me.',
        board: {
          title: 'PHIL 101 · Lesson 1: Arguments',
          lines: [
            'What philosophy is',
            'Premises and conclusions',
            'Good reasons versus loud opinions',
            'Building and testing a short argument',
          ],
        },
      },
      { say: 'Philosophy means “love of wisdom.” In practice it is asking the questions that are left over after science, law and common sense have done their work.' },
      { say: 'What is real? What can I know? What should I do? What makes a life good? Those are the big four, and we will visit all of them.' },
      { say: 'That is different from a late-night bull session. A philosopher gives reasons for what she thinks, and invites you to attack them.' },
      {
        say: 'Those reasons have a shape, and learning the shape is the main skill of this class. It is called an argument.',
        board: {
          title: 'An argument',
          lines: [
            'Premises: the reasons offered',
            'Conclusion: the claim they are meant to support',
            'Not a quarrel. A set of reasons for a claim.',
          ],
        },
      },
      { say: 'Take a small one. “Every mammal has a backbone. A dolphin is a mammal. So a dolphin has a backbone.” Two premises, one conclusion.' },
      { say: 'Words give it away. “So,” “therefore,” “thus,” “hence” point to a conclusion. “Because,” “since,” “given that” point to premises.' },
      {
        check: {
          ask: '“Since the museum is closed on Mondays, and today is Monday, we should go tomorrow.” What is the conclusion?',
          replies: ['The museum is closed on Mondays', 'Today is Monday', 'We should go tomorrow', 'We should go to a museum'],
          right: 2,
          why: '“Since” flags the reasons: the closing day and today’s date. The claim they support, and the thing being argued for, is that we should go tomorrow.',
        },
      },
      {
        lab: {
          title: 'Taking an argument apart',
          at: 1,
          intro: 'Come to the round table. Jun has three short arguments on cards. Your job is to find the joints in each, like a mechanic with an engine.',
          steps: [
            {
              do: 'Read the first card',
              ask: '“Sleep matters for learning, because people who sleep after studying remember more.” Which part is the conclusion?',
              replies: ['Sleep matters for learning', 'People remember more after sleep', 'Studying is hard'],
              right: 0,
              why: '“Because” introduces the reason. The conclusion is the claim the reason is offered for: sleep matters for learning.',
            },
            {
              do: 'Read the second card',
              see: '“No honest person lies. Pat lied. So Pat is not honest.” Jun says: “Two premises, one conclusion. Notice that if both premises are true, the conclusion has to be.”',
            },
            {
              do: 'Read the third card',
              see: '“Everyone I know loves this band, so it must be the best band.” Jun frowns. “The premise might be true. But does it make the conclusion likely? Be honest.”',
            },
            {
              do: 'Ask: does it support the claim?',
              ask: 'What is the main trouble with the third card?',
              replies: ['It has no conclusion', 'The premise is false', 'Even if true, the premise does not give good reason for the conclusion'],
              right: 2,
              why: 'The premise says friends like the band. That is weak evidence about which band is best. Your friends are a small, similar group. A good argument needs reasons that actually support its claim.',
            },
          ],
          record: 'In your own words: what are the two questions you ask of any argument?',
          after: 'Those are the two questions: are the premises true, and do they support the conclusion? Everything in this class and the next hangs on them.',
        },
      },
      {
        say: 'Now the two tests, written down. Copy these. You will use them for the rest of your life.',
        board: {
          title: 'Two questions for every argument',
          lines: [
            '1. Are the premises true (or at least believable)?',
            '2. If they are, do they support the conclusion?',
            'Strong support = the conclusion follows from the premises',
            'A bad argument can still have a true conclusion',
          ],
        },
      },
      { say: 'That last line matters. “The sky is blue because 2 plus 2 is 4” is a terrible argument for a true claim. Attack the argument, not the conclusion.' },
      { say: 'And it works the other way. If you dislike a conclusion, you must find a bad premise or a weak link. You are not allowed to just frown at it.' },
      {
        check: {
          ask: '“You’re wrong about taxes because you’re too young to understand them.” What has gone wrong?',
          replies: [
            'It attacks the person, not the reasons',
            'Its conclusion is false',
            'It has two conclusions',
            'Nothing; young people do not know taxes',
          ],
          right: 0,
          why: 'Her age is no premise about taxes. A fair reply would answer her actual reasons. That habit, going after the speaker instead of the case, is a famous mistake.',
        },
      },
      {
        say: 'One more tool. Good arguments often have a hidden premise, one nobody states. Drag it into the light and you can test it.',
        board: {
          title: 'A hidden premise',
          lines: [
            '“It is legal, so it is fine.”',
            'Hidden: whatever is legal is morally fine',
            'Is that true? Name something legal and unkind.',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down one thing you believe strongly, and the best reason someone could give against it.',
          example: 'I believe homework helps learning. Against it: some studies find little benefit for young children.',
        },
      },
      {
        code: {
          title: 'Build an argument',
          kind: 'write',
          prompt: 'Write a short argument about something you care about, such as sleep, exercise, saving money or a school rule. State two premises and then the conclusion, beginning it with “Therefore”.',
          starter: 'I think people should do this, and that is that.',
          tests: [
            { name: 'At least 25 words', words: [25, null] },
            { name: 'A conclusion marked with Therefore, So or Thus', uses: '\\b(therefore|so|thus|hence)\\b', flags: 'i' },
            { name: 'Gives a reason (because, since, given that, first, second)', uses: '\\b(because|since|given that|first|second)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Write your two reasons as two plain sentences. Each should be something a reader could check.',
            'Then add a last sentence that starts with “Therefore” and names the claim your reasons support.',
          ],
          solution: 'Because sleep helps memory, and because I have an exam on Friday, I should sleep before cramming. First, studies of students show better recall after sleep. Second, I will have less time if I stay up and make mistakes. Therefore I should study in the evening and go to bed on time.',
          review: 'Look for two real premises and a conclusion that follows. Do the premises actually support the claim, or is it just repeated? Name one hidden premise if there is one.',
          after: 'You just did what philosophers do all day: stated reasons and a claim in a form someone else can check and challenge.',
        },
      },
      { say: 'Next time we ask the oldest question in the subject: what, if anything, can you be completely sure of?' },
    ],
    recap: [
      'Philosophy asks the big questions and answers with reasons that anyone may challenge.',
      'An argument is premises offered in support of a conclusion. Words like “therefore” and “because” are the clues.',
      'Test every argument twice: are the premises true, and do they support the conclusion?',
      'Attack the argument, not the person. A bad argument can still have a true conclusion.',
    ],
    words: [
      { term: 'argument', means: 'a set of reasons (premises) offered to support a claim (the conclusion)' },
      { term: 'premise', means: 'a reason given in an argument' },
      { term: 'conclusion', means: 'the claim that the premises are meant to support' },
      { term: 'hidden premise', means: 'a reason the speaker needs but never says out loud' },
      { term: 'philosophy', means: 'from Greek, “love of wisdom”: asking the big questions with reasons' },
    ],
    homework: {
      deed: 'Take apart one real argument from an op-ed, ad or video comment',
      how: 'Find a short argument from a news opinion piece, an ad or a friend. On paper, write its conclusion, its premises, and one hidden premise. Then answer the two questions: are the premises true, and do they support the conclusion?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phil101-2',
    title: 'Knowledge and doubt: what can we be sure of?',
    minutes: 12,
    goals: [
      'Explain skepticism and why a philosopher takes it seriously',
      'Tell what Descartes doubted and what he found he could not doubt',
      'Say what separates knowing something from merely believing it',
    ],
    steps: [
      {
        say: 'Last time we learned to build arguments. Now we use them on a hard question: how do you know anything at all?',
        board: {
          title: 'Lesson 2: Knowledge and Doubt',
          lines: [
            'Skepticism: the challenge',
            'Descartes’ method of doubt',
            'The one thing he could not doubt',
            'What makes a belief knowledge',
          ],
        },
      },
      { say: 'Start close to home. You are sure you are awake right now. How do you know you are not dreaming?' },
      { say: 'Dreams can feel completely real while they last. So whatever test you use, the dreamer’s mind could use it too and get fooled.' },
      {
        say: 'That worry has a name. A skeptic is someone who says we know less than we think. Here is the skeptic’s basic move.',
        board: {
          title: 'The skeptic’s argument',
          lines: [
            '1. I cannot rule out that I am dreaming (or deceived).',
            '2. If I cannot rule it out, I do not know things I sense.',
            '3. So I do not know what my senses seem to show me.',
          ],
        },
      },
      { say: 'Most philosophers do not become skeptics. They treat it as a puzzle: it looks valid, so which premise is wrong? That hunt teaches a lot.' },
      {
        check: {
          ask: 'A philosopher takes skepticism seriously. What does that most likely mean?',
          replies: [
            'She believes nothing can be known',
            'She wants a good reply to the skeptic’s argument',
            'She thinks dreaming is common',
            'She refuses to talk about it',
          ],
          right: 1,
          why: 'Taking it seriously means treating it as a real challenge that needs an answer, not agreeing with it. The argument is a test of our ideas about knowledge.',
        },
      },
      { say: 'The famous version is René Descartes. In his Meditations, published in 1641, he decides to throw out every belief that could possibly be doubted.' },
      {
        lab: {
          title: 'Descartes’ doubt, step by step',
          at: 0,
          intro: 'Come to the demonstration table. We will run Descartes’ experiment. Anything that survives the doubt, we keep.',
          steps: [
            {
              do: 'Doubt the senses',
              see: 'Sticks look bent in water and distant towers look round. If the senses fool us sometimes, Descartes says, it is wise never to trust them completely.',
            },
            {
              do: 'Doubt that you are awake',
              see: 'You have dreamed you were reading, and it seemed as real as this. So “I have hands, I am at a table” could be a dream. Even that falls.',
            },
            {
              do: 'Doubt even arithmetic',
              see: 'Descartes imagines an evil demon who tricks him so that even “2 + 3 = 5” is a mistake. Nothing is left that cannot be doubted — or so it seems.',
            },
            {
              do: 'Look for what survives',
              ask: 'Suppose a demon is deceiving you about everything. What can you still be sure of?',
              replies: ['That the table in front of you is real', 'That you exist, since someone is being deceived', 'That 2 + 3 = 5'],
              right: 1,
              why: 'To be deceived, there must be someone being deceived. Even in doubt, you are thinking. Descartes: “I think, therefore I am.” That one claim survives every doubt.',
            },
          ],
          record: 'In your own words: why can’t the demon fool you about your own existence?',
          after: 'That is the cogito, “I think, therefore I am.” It is a small foundation, but Descartes thought he could rebuild everything else on it.',
        },
      },
      {
        say: 'Descartes got his fixed point. But look how little it gave him: that he exists, as a thinking thing. The outside world was still in doubt.',
        board: {
          title: 'Descartes in brief',
          lines: [
            'Method: doubt anything that can be doubted',
            'Survivor: “I think, therefore I am”',
            'Problem: how to get back to the outside world',
            'His rescue (a good God) convinces few readers today',
          ],
        },
      },
      { say: 'Modern versions swap the demon for tech. Suppose your brain sits in a vat, wired to a computer that feeds you every experience. You’d never know.' },
      { say: 'Now compare two replies. One: “I can’t prove otherwise, so I’ll never be sure.” Two: “Certainty may be too high a bar for knowledge.”' },
      {
        say: 'Many philosophers take the second route. Maybe knowing does not require being perfectly certain. So what does it require?',
        board: {
          title: 'Knowledge: a classic definition',
          lines: [
            'Knowledge = justified true belief',
            'Belief: you think it is so',
            'True: it really is so',
            'Justified: you have good reasons',
            'Gettier (1963): sometimes all three, and still luck',
          ],
        },
      },
      { say: 'Test it. You think your friend is home because her car is out front. She is home, but that car is her sister’s; hers is in the shop.' },
      { say: 'Belief, true, and good reasons. Yet it feels like luck. Edmund Gettier raised cases like this in 1963, and philosophers still argue about them.' },
      {
        check: {
          ask: 'A man guesses a coin will land heads, firmly believes it, and it does. Why is that not knowledge?',
          replies: [
            'The belief was not true',
            'It was true, but he had no good reason for it',
            'He did not believe it',
            'Coins cannot be known about',
          ],
          right: 1,
          why: 'It is a true belief, but it is not justified: a lucky guess. Knowledge needs more than being right by accident.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between believing something and knowing it?',
          look: ['true', 'reasons', 'justified', 'luck'],
          model: 'Believing is just thinking something is so. Knowing is believing something that is true and having good reasons, not just luck. You can believe falsely, or be right by accident, without knowing.',
        },
      },
      { say: 'Keep this in your pocket: doubt is a tool, not a home. Next, a question closer to you: what exactly is a mind?' },
    ],
    recap: [
      'Skepticism asks how we can know anything when dreams, illusions or a deceiver could fool us. Philosophers treat it as a puzzle to answer.',
      'Descartes doubted everything he could and found one claim that survives: “I think, therefore I am.”',
      'A common first definition of knowledge is justified true belief; Gettier’s cases show luck can slip in.',
      'Certainty may be too high a bar for knowing. Good reasons and being right may be enough.',
    ],
    words: [
      { term: 'skepticism', means: 'the view, or the challenge, that we know much less than we think' },
      { term: 'cogito', means: 'Descartes’ “I think, therefore I am”: the claim that survives all doubt' },
      { term: 'justified', means: 'supported by good reasons or evidence' },
      { term: 'knowledge', means: 'traditionally, justified true belief' },
      { term: 'certainty', means: 'being completely sure, with no possible doubt' },
      { term: 'Gettier case', means: 'an example of justified true belief that seems to be luck, not knowledge' },
    ],
    homework: {
      deed: 'Write what you know, believe and merely guess about three things',
      how: 'Pick three claims, such as “my phone will ring tomorrow,” “the earth is 4.5 billion years old,” “my friend is honest.” For each, say whether it is knowledge, belief or a guess, and give your reasons. Which was hardest?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phil101-3',
    title: 'Mind, body and the self',
    minutes: 12,
    goals: [
      'State the mind-body problem',
      'Contrast dualism and physicalism and give one strength of each',
      'Explain a puzzle about what keeps a person the same over time',
    ],
    steps: [
      {
        say: 'Today we go inside. You have a brain, a lump of tissue. You also have thoughts, pains and the color red. How do those two fit together?',
        board: {
          title: 'Lesson 3: Mind, Body and Self',
          lines: [
            'The mind-body problem',
            'Dualism and physicalism',
            'What makes you the same person over time',
          ],
        },
      },
      { say: 'Stub your toe. Neurons fire. That is one story, written in the language of physics and chemistry.' },
      { say: 'Here is another: it hurts. That is a feeling, felt by you alone. Nobody can open the skull and see the hurt.' },
      {
        say: 'The puzzle of how these relate has a name, and you can state it in a line.',
        board: {
          title: 'The mind-body problem',
          lines: [
            'The body is physical: matter, measurable, public.',
            'The mind has thoughts and feelings: private, felt.',
            'How are they related? Same thing? Two things?',
          ],
        },
      },
      { say: 'Two classic answers. Dualism says mind and body are two different kinds of thing. Physicalism says the mind is physical: in the end, the brain.' },
      { say: 'Descartes was a dualist. His argument: I can doubt my body exists, but not that I think. So the thinker and the body must be different things.' },
      { say: 'The standard objection is an old one. If a mind is not physical, how does it move a physical arm? How does a pinprick cause a feeling?' },
      {
        check: {
          ask: 'A neuroscientist says, “Every thought is a pattern of brain activity.” Which view is she closest to?',
          replies: ['Dualism', 'Physicalism', 'Skepticism', 'Determinism'],
          right: 1,
          why: 'Physicalism says mental states are physical states, in the end of the brain. Dualism would say thoughts are a separate kind of thing from brain activity.',
        },
      },
      {
        say: 'Physicalism has evidence behind it. Damage part of the brain and part of the mind goes, such as speech or memory. Anesthesia switches off feeling.',
        board: {
          title: 'Two answers, side by side',
          lines: [
            'DUALISM: mind and body are two kinds of thing',
            '  + explains why feelings seem so unlike matter',
            '  − how do they interact?',
            'PHYSICALISM: the mind is the brain at work',
            '  + fits what we see in injuries and anesthesia',
          ],
        },
      },
      { say: 'But physicalism has its own hard question. Knowing every neuron, why is there something it is like to feel pain? Why isn’t it all dark inside?' },
      { say: 'That is sometimes called the hard problem of consciousness. Nobody has solved it. A philosopher is honest about that.' },
      {
        check: {
          ask: 'Which is the best objection to dualism?',
          replies: [
            'Brains are made of matter',
            'It is hard to explain how a non-physical mind could move a physical body',
            'It says nothing about feelings',
            'It was proposed long ago',
          ],
          right: 1,
          why: 'The interaction problem. If mind is non-physical, how does it push on matter, and how does matter affect it? Age is not a reason, and feelings are what dualism tries to honor.',
        },
      },
      {
        lab: {
          title: 'The ship puzzle',
          at: 0,
          intro: 'Come to the demonstration table. The model of a ship sits here. It is Plutarch’s puzzle, and it is also your puzzle, because you change too.',
          steps: [
            {
              do: 'Replace one plank',
              see: 'A plank rots, so the carpenter swaps in a new one. Nobody says the ship has become a different ship. It is still the same vessel, with one new board.',
            },
            {
              do: 'Replace every plank, one by one',
              see: 'Years pass, and every original plank is gone. Every part is new, yet at each step the ship seemed to stay the same. Is it the same ship now?',
            },
            {
              do: 'Build a ship of the old planks',
              see: 'Suppose someone collected the discarded planks and rebuilt them into a ship. Now two ships exist. Which is the “real” original?',
            },
            {
              do: 'Take it to yourself',
              ask: 'Much of the matter in your body is replaced over the years. What does that suggest about what makes you you?',
              replies: ['You are exactly the same atoms always', 'Sameness may rest on continuity of pattern or memory, not on matter', 'You are a new person every day'],
              right: 1,
              why: 'Matter turns over, yet you remain you. Philosophers suggest bodily continuity or psychological continuity (memory, character) as the glue. None is perfect, and that is the puzzle.',
            },
          ],
          record: 'In your own words: what makes you the same person you were at age eight?',
          after: 'That puzzle is called personal identity. John Locke said the key is memory; others say the body. Both have trouble, so it is still open.',
        },
      },
      {
        say: 'Here is where the identity theories stand, before the teleporter.',
        board: {
          title: 'What makes you the same person?',
          lines: [
            'Body: the same living organism, continuing',
            'Memory (Locke): linked by remembering',
            'Character: the same values and habits',
            'Each fails some case, which is why it is a puzzle',
          ],
        },
      },
      { say: 'One more. A teleporter scans you, destroys your body and builds an exact copy on Mars. Did you travel, or die? Your answer shows your theory.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which feels more right to you, dualism or physicalism? Write the strongest reason for your side, then the strongest reason against.',
          example: 'Physicalism: injuries to the brain change thought. But it still does not explain why pain feels like something.',
        },
      },
      { say: 'Good. Hold both thoughts. Next: if you are a physical thing in a physical world, are your choices really yours?' },
    ],
    recap: [
      'The mind-body problem asks how private thoughts and feelings relate to a physical brain and body.',
      'Dualism says mind and body are different kinds of thing; its trouble is how they interact.',
      'Physicalism says the mind is the brain at work; its trouble is explaining why there is felt experience.',
      'Personal identity asks what keeps you the same through change: body, memory, or something else.',
    ],
    words: [
      { term: 'dualism', means: 'the view that mind and body are two different kinds of thing' },
      { term: 'physicalism', means: 'the view that everything, including the mind, is physical' },
      { term: 'consciousness', means: 'felt experience: there is something it is like to be you' },
      { term: 'hard problem', means: 'why physical processes in a brain come with felt experience at all' },
      { term: 'personal identity', means: 'what makes you the same person over time' },
    ],
    homework: {
      deed: 'Ask two people what makes them the same person over time',
      how: 'Ask a friend and a family member: “If your memory was erased, would you still be you? What if your body was replaced piece by piece?” Write down their answers and say which theory (body, memory, something else) each is using.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phil101-4',
    title: 'Free will and the meaning of life',
    minutes: 12,
    goals: [
      'Set out the problem of free will and three answers to it',
      'Say what it means to ask whether life has meaning',
      'Argue both sides of a hard question, fairly',
    ],
    steps: [
      {
        say: 'Last stop in this course: two questions everyone meets sooner or later. Am I free? And what is all this for?',
        board: {
          title: 'Lesson 4: Freedom and Meaning',
          lines: [
            'Determinism and free will',
            'Three answers',
            'Does life have meaning?',
            'Arguing both sides',
          ],
        },
      },
      { say: 'You chose a seat in this room this morning. Could you have chosen otherwise? Most of us say yes, and we hold people responsible on that basis.' },
      {
        say: 'Now the threat. Science finds causes for events, brain events included. If everything is caused, nothing seems able to have gone otherwise.',
        board: {
          title: 'The problem of free will',
          lines: [
            'Determinism: every event is fixed by earlier events',
            'Free will: you could have chosen otherwise',
            'They look like they clash. Do they?',
          ],
        },
      },
      { say: 'Three answers. Hard determinists say all is determined, so free will is an illusion. Libertarians say we are free, so choices are not determined.' },
      { say: 'The third group, compatibilists, includes many philosophers. They say free will and determinism can both be true, given what “free” means.' },
      { say: 'Careful: “libertarian” here is about free will, not about the political party. The two ideas are unrelated.' },
      {
        say: 'Compatibilism changes the question. Free does not mean uncaused. It means caused in the right way: by your own reasons and desires, without force.',
        board: {
          title: 'Three answers',
          lines: [
            'Hard determinism: all caused, so no free will',
            'Libertarianism: free, so not fully determined',
            'Compatibilism: caused, yet free when you act on your own reasons',
          ],
        },
      },
      { say: 'Test it. One man hands over his wallet to be generous. Another does it because a robber holds a knife. Both are caused. Only one is free.' },
      {
        check: {
          ask: 'A compatibilist would say you act freely when…',
          replies: [
            'Nothing at all causes your choice',
            'You act on your own reasons and wishes, without being forced',
            'You do whatever you feel like, whatever the cost',
            'You could stop the laws of nature',
          ],
          right: 1,
          why: 'For the compatibilist, free means acting from your own reasons, not under compulsion. Being caused is fine. Being forced is what takes freedom away.',
        },
      },
      { say: 'Why it matters: praise and blame. If nobody could ever have done otherwise, is anyone responsible? Your answer shapes how you think about punishment.' },
      { say: 'Now the other question. “What is the meaning of life?” It has two readings: a purpose built into the universe, or a worth you find in living.' },
      {
        say: 'Albert Camus, in 1942, said the universe offers no built-in meaning, and we keep asking anyway. He called that clash the absurd.',
        board: {
          title: 'Where does meaning come from?',
          lines: [
            'Given: a purpose set from outside (religious views)',
            'Made: meaning you create by what you choose to do',
            'Camus: no given meaning, yet we can live fully',
          ],
        },
      },
      { say: 'Camus pictured Sisyphus, forever pushing a rock up a hill. He concluded: “one must imagine Sisyphus happy.” The effort itself can be enough.' },
      { say: 'A thought experiment from Robert Nozick, 1974: a machine could give you any pleasant life you like, completely realistic. Would you plug in forever?' },
      { say: 'Most people say no. That suggests we want more than feeling good. We want to actually do things, be someone, and be in touch with what is real.' },
      {
        check: {
          ask: 'What does most people’s “no” to Nozick’s machine suggest?',
          replies: [
            'Pleasure is all that matters',
            'We care about more than pleasant feelings: real activity and truth',
            'The machine is impossible',
            'People are irrational',
          ],
          right: 1,
          why: 'If feelings were all that mattered, the machine would be perfect. Turning it down suggests we value real achievement, relationships and contact with reality.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In a sentence or two: what, for you, makes a life feel meaningful? A given purpose, or something you make?',
          example: 'For me it is people I care about and work I choose. Nobody handed me that; I build it.',
        },
      },
      {
        code: {
          title: 'Argue both sides',
          kind: 'write',
          prompt: 'Pick one question: “Are people free?” or “Would you plug into Nozick’s machine?” Write two short paragraphs. Paragraph one argues for one answer; paragraph two gives the strongest reply from the other side. Then say which you find stronger.',
          starter: 'Yes.',
          tests: [
            { name: 'Two paragraphs, separated by a blank line', paragraphs: [2, 4] },
            { name: 'At least 60 words', words: [60, null] },
            { name: 'Gives a reason (because, since or for example)', uses: '\\b(because|since|for example|for instance)\\b', flags: 'i' },
            { name: 'Answers the other side (however, but, critics, objection…)', uses: '\\b(however|but|critic|objection|on the other hand|others)\\b', flags: 'i' },
          ],
          hints: [
            'First paragraph: your answer and one reason, with an example if you can.',
            'Second paragraph: begin “However,” or “A critic would say,” and state the other side as strongly as you can.',
            'Finish by saying which side you find stronger, and why.',
          ],
          solution: 'I think people are free in the way that matters. When I choose to study tonight, I act on my own reasons and wishes, and nobody forces me. For example, if I were held at knifepoint, I would not be free, and everyone understands the difference.\n\nHowever, a critic would say that my reasons and wishes were caused by my genes and upbringing, so they were never really mine to choose. That is a fair worry, because I did not pick my starting point. Still, I find the first view stronger, because we need some word for the difference between acting freely and being forced.',
          review: 'Look for a clear position with a reason, a fair and strong statement of the other side, and an honest verdict. Praise changing a mind for a good reason.',
          after: 'That is the skill: state the other side so well that its supporters would say, “Yes, that’s what we think.” Then judge.',
        },
      },
      { say: 'That is PHIL 101: building arguments, doubting carefully, mind versus brain, arguing both sides. PHIL 102 asks next: how should we live?' },
    ],
    recap: [
      'Determinism says earlier events fix every event. Hard determinists deny free will, libertarians affirm it, compatibilists say both can be true.',
      'For compatibilists, acting freely means acting on your own reasons without being forced.',
      'Meaning may be given from outside or made by how you live; Camus argued a life can be full without a given purpose.',
      'A fair thinker states the other side at its strongest before answering it.',
    ],
    words: [
      { term: 'determinism', means: 'the view that every event is fixed by earlier events and the laws of nature' },
      { term: 'free will', means: 'the ability to choose between real alternatives' },
      { term: 'compatibilism', means: 'the view that free will and determinism can both be true' },
      { term: 'the absurd', means: 'Camus’s name for the clash between our wish for meaning and a silent universe' },
      { term: 'responsibility', means: 'being fairly open to praise or blame for what you do' },
    ],
    homework: {
      deed: 'Hold a ten-minute debate on one hard question with a friend',
      how: 'Choose one: Are we free? What makes a life meaningful? Argue a side you do NOT hold for five minutes, then swap. Afterward write two sentences on what you learned from the side you disagree with.',
    },
  },
  // ───────────────────────────────────────────── Lesson 5
  {
    id: 'phil101-5',
    title: 'Reconstructing a long argument',
    minutes: 12,
    goals: [
      'Number the premises and conclusion of a messy paragraph',
      'Tell a main conclusion from a step along the way',
      'Spot and state a hidden premise, then test the whole thing',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we practice, on arguments the way they actually arrive: long, messy and out of order.',
        board: {
          title: 'PHIL 101 · Lesson 5: Reconstruction',
          lines: ['Real arguments are tangled', 'Step 1: find the main conclusion', 'Step 2: list the reasons in order', 'Step 3: add what is missing, then test'],
        },
      },
      { say: 'Nobody speaks in tidy premises. People ramble, repeat themselves and put the conclusion first, last or nowhere. Reconstruction is cleaning that up.' },
      { say: 'Here is a paragraph. “The town library should stay open on Sundays. Many people work all week. Sunday is the only day they can come.”' },
      {
        say: 'First find the main conclusion. Ask, “What is this person trying to get me to accept?” Everything else is there to support it.',
        board: {
          title: 'Reconstructed, in standard form',
          lines: ['P1. Many people work all week.', 'P2. Sunday is the only day they can come.', 'P3. (hidden) A library should serve those people.', 'C. The library should stay open on Sundays.'],
        },
      },
      { say: 'See P3? She never said it, but without it the argument has a gap. Reconstruction means writing the missing step down, so it can be tested.' },
      { say: 'Next, a wrinkle. Some claims are both supported and used as a reason. Call them intermediate conclusions, or steps along the way.' },
      {
        say: 'Example: “The bridge is closed, so the bus will detour, so it will be late, so I should leave early.” Only the last claim is the main conclusion.',
        board: {
          title: 'A chain of reasoning',
          lines: ['The bridge is closed.  (premise)', '→ The bus will detour.  (step)', '→ The bus will be late.  (step)', '→ I should leave early.  (main conclusion)'],
        },
      },
      {
        check: {
          ask: '“Our budget is tight, so we cannot hire, so the team must cut its goals, so we should drop the second product.” Which is the main conclusion?',
          replies: ['We cannot hire', 'The team must cut its goals', 'Our budget is tight', 'We should drop the second product'],
          right: 3,
          why: 'Each “so” moves one step along. The final claim is the one the whole chain is aimed at. The earlier “so” claims are steps, and the budget is the starting premise.',
        },
      },
      { say: 'Now your turn. Here is a short chain. Count the steps along the way, the claims that are supported and then used as reasons.' },
      {
        solve: {
          title: 'Count the steps',
          prompt: '“The road is icy, so the bus will run slowly, so students will arrive late, so first period should start later today.” How many intermediate conclusions (steps along the way) does it contain?',
          answer: 2,
          hints: [
            'Find the main conclusion first: it is the last claim, about first period.',
            'The first claim is a premise. Count the claims between the premise and the main conclusion.',
          ],
          solution: 'Premise: the road is icy. Step 1: the bus will run slowly. Step 2: students will arrive late. Main conclusion: first period should start later. Two steps.',
          after: 'Good. That is the skeleton. Now we test it, link by link.',
        },
      },
      { say: 'Testing a chain means testing every link. A chain is only as strong as its weakest “so.” Ask of each link: if the first is true, must the next be?' },
      {
        say: 'Look at the icy road chain again. Do icy roads always mean late students? Probably not. That link is weak, and it is where I would push.',
        board: {
          title: 'Test each link',
          lines: ['Icy road → slow bus: likely', 'Slow bus → late students: maybe', 'Late students → later start: a policy leap', 'Weakest link first'],
        },
      },
      {
        check: {
          ask: '“Dana always wins at chess, so she must be smart, so she will do well on the physics test.” Which link is weakest?',
          replies: ['Winning at chess, so she must be smart', 'Smart, so she will do well at physics', 'Dana plays chess', 'They are all equally strong'],
          right: 1,
          why: 'Chess skill may suggest general smarts, but doing well at physics also takes study, interest and math. The last link claims far more than the reason supports.',
        },
      },
      { say: 'One habit to build now. When you reconstruct, state the argument in your own words, as a friendly neutral person would. Do not change its meaning.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how is finding the main conclusion different from finding any conclusion?',
          example: 'Many claims in a text are conclusions of small steps. The main one is what everything else is working toward.',
        },
      },
      {
        code: {
          title: 'Reconstruct an argument',
          kind: 'write',
          prompt: 'Reconstruct this argument in standard form: “Our club should drop the $5 dues. Several members skip meetings because of the cost, and a club that loses members cannot do anything.” Label Premise 1, Premise 2, a Hidden premise and the Conclusion.',
          starter: 'The club should drop dues.',
          tests: [
            { name: 'A Premise 1 label', uses: 'premise\\s*1', flags: 'i' },
            { name: 'A Premise 2 label', uses: 'premise\\s*2', flags: 'i' },
            { name: 'A Hidden premise', uses: 'hidden premise', flags: 'i' },
            { name: 'A Conclusion label', uses: 'conclusion', flags: 'i' },
            { name: 'At least 30 words', words: [30, null] },
          ],
          hints: [
            'Premise 1 is about members skipping meetings because of the cost. Premise 2 is about clubs that lose members.',
            'The hidden premise connects dues to losing members: dropping the dues would keep members coming. Write it as its own line.',
          ],
          solution: 'Premise 1: Several members skip meetings because of the $5 dues.\nPremise 2: A club that loses members cannot do anything.\nHidden premise: Dropping the dues would bring those members back.\nConclusion: The club should drop the dues.',
          review: 'Look for the main conclusion stated plainly, the stated reasons numbered, and a real hidden premise that the argument needs, not a repeat of the conclusion.',
          after: 'Now it is on paper, and anyone can attack it. Is the hidden premise true? That is where the discussion starts.',
        },
      },
      { say: 'Next time we learn to meet an argument fairly: how to build the strongest version of a view you disagree with.' },
    ],
    recap: [
      'Reconstruct a messy argument by finding the main conclusion first, then listing the reasons in order.',
      'Steps along the way are claims that are supported and then used as reasons. Only the final claim is the main conclusion.',
      'Write down hidden premises so they can be tested. Then test each link in the chain, weakest first.',
      'State the argument as a neutral friend would. Do not change its meaning.',
    ],
    words: [
      { term: 'reconstruction', means: 'rewriting a messy argument in clean standard form so it can be tested' },
      { term: 'standard form', means: 'premises numbered in order, then the conclusion' },
      { term: 'intermediate conclusion', means: 'a claim that is supported by earlier reasons and then used as a reason itself' },
      { term: 'main conclusion', means: 'the final claim the whole argument is aimed at' },
    ],
    homework: {
      deed: 'Reconstruct one real opinion paragraph in standard form',
      how: '1. Find a paragraph of 80–150 words from an opinion column, a review or a post you disagree with or are curious about. 2. Underline its main conclusion. 3. On paper, number the premises in order and write any hidden premise. 4. Mark the weakest link. Keep the page.',
    },
  },

  // ───────────────────────────────────────────── Lesson 6
  {
    id: 'phil101-6',
    title: 'Fair play: the strongest version of the other side',
    minutes: 12,
    goals: [
      'Restate a view you disagree with so its holder would agree',
      'Raise an objection and give a reply, in that order',
      'Spot a strawman and repair it',
    ],
    steps: [
      {
        say: 'Last time you learned to take an argument apart. Now the harder skill: taking apart the best version of an argument, not the weakest.',
        board: {
          title: 'PHIL 101 · Lesson 6: Fair Play',
          lines: ['The principle of charity', 'Strawman versus steelman', 'Objection and reply', 'Four moves for disagreeing well'],
        },
      },
      { say: 'The principle of charity says: when you interpret someone, choose the most reasonable reading that fits their words. Not the silliest one.' },
      { say: 'Why? Because beating a silly version proves nothing about the real view. It is like winning a race by running against a scarecrow.' },
      {
        say: 'The silly version has a name: a strawman. You swap the real view for a weaker one that is easy to knock over, then act as if you won.',
        board: {
          title: 'Strawman example',
          lines: ['Real view: schools should limit phone use in class', 'Strawman: “You want to ban all technology forever!”', 'Easy to beat. Not what she said.'],
        },
      },
      {
        check: {
          ask: 'She says, “We should cut back on sugary drinks in schools.” He replies, “So you want to control what everyone eats?” What is that?',
          replies: ['A fair reading', 'A strawman', 'A hidden premise', 'An objection with a reply'],
          right: 1,
          why: 'She proposed a limit on one product in one place. He replaced it with a sweeping claim that is far easier to attack. That swap is a strawman.',
        },
      },
      { say: 'The opposite is a steelman: build the strongest fair version of the other side, then see whether your view survives it.' },
      {
        say: 'A famous recipe, from the philosopher Daniel Dennett, who took it from Anatol Rapoport. Four steps, in order. Copy them down.',
        board: {
          title: 'Four moves, in order',
          lines: ['1. Restate their view so well they say “Yes, exactly.”', '2. List any points you agree with.', '3. Say what you learned from them.', '4. Only then, raise your objection.'],
        },
      },
      { say: 'Try it on a topic where reasonable people disagree. Come to the round table. Jun has a card with a view, and three tries at restating it.' },
      {
        lab: {
          title: 'Steelman the card',
          at: 1,
          intro: 'Come to the round table. Jun has put a view on the card, and he wants you to pick the best restatement of it.',
          steps: [
            {
              do: 'Read the card',
              see: 'The card reads: “Homework should be optional. Many students have jobs or care for family, and what matters is whether they learn, not whether a worksheet is returned.”',
            },
            {
              do: 'Choose a restatement',
              ask: 'Which restatement would the card’s author most likely accept?',
              replies: [
                'She thinks students are lazy and want no work',
                'She thinks learning matters more than the paperwork, and some students have limited time',
                'She thinks teachers should not teach',
              ],
              right: 1,
              why: 'The first and third attribute things she never said. The second keeps her two reasons: learning is the goal, and some students have real time limits.',
            },
            {
              do: 'Find a point of agreement',
              ask: 'Which is a fair point of agreement for someone who opposes the card?',
              replies: [
                'Nothing in it is worth agreeing with',
                'Some students really do have heavy responsibilities outside school',
                'Homework never helps anyone',
              ],
              right: 1,
              why: 'Even an opponent can grant that some students have jobs or care duties. Naming that point shows you listened and makes your later objection more credible.',
            },
            {
              do: 'Raise a fair objection',
              see: 'Jun smiles. “Now an objection that hits her actual view: if homework is optional, do the students who most need practice skip it? That is the real worry, not that she is lazy.”',
            },
          ],
          record: 'In your own words: why does an objection land harder after a fair restatement?',
          after: 'Exactly. Fair restatement earns you a hearing. Jun’s objection attacks her reasons, not her character.',
        },
      },
      {
        say: 'Now the shape of a good objection. State the objection, then the best reply the other side could give. Philosophers call it objection and reply.',
        board: {
          title: 'Objection and reply',
          lines: ['Objection: here is a problem with the view', 'Reply: here is what its supporter would say', 'Verdict: does the objection still stand?', 'Do all three, not just the first'],
        },
      },
      { say: 'Be careful with the verdict. Sometimes the reply wins. Sometimes the objection still stands. Either answer is fine, if you give your reasons.' },
      { say: 'If you only list objections, you have a pile of complaints. If you add the reply, you can see whether the objection really sinks the view.' },
      {
        check: {
          ask: 'You object to a view and then realize its supporter has a good answer. What should you do?',
          replies: ['Hide the answer so your objection looks strong', 'State the reply, and say whether the objection still stands', 'Switch topics', 'Say the supporter is biased'],
          right: 1,
          why: 'Honest argument includes the strongest reply. Then you can judge: does the objection survive, need repair, or fall? Hiding replies only fools the reader, and eventually yourself.',
        },
      },
      { say: 'This is not just manners. It is how you find out whether you are right. If your view survives the best opposing case, you can trust it more.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words the difference between a strawman and a steelman, with a quick example of each.',
          look: ['weak', 'strong', 'version', 'fair', 'real view'],
          model: 'A strawman swaps someone’s real view for a weaker, easier one and attacks that. A steelman builds the strongest version of their view first. If a friend says we should exercise more, a strawman says “so you want us in the gym all day”; a steelman says she thinks regular movement protects health.',
        },
      },
      {
        code: {
          title: 'Steelman and answer',
          kind: 'write',
          prompt: 'Pick a view you disagree with, such as “School should start later in the day.” Write a short fair restatement, one point you agree with, and one objection that attacks the real view. Use the labels Restatement, Agree and Objection.',
          starter: 'That view is silly.',
          tests: [
            { name: 'A Restatement label', uses: 'restatement', flags: 'i' },
            { name: 'An Agree label', uses: 'agree', flags: 'i' },
            { name: 'An Objection label', uses: 'objection', flags: 'i' },
            { name: 'Gives a reason (because, since, for example)', uses: '\\b(because|since|for example|for instance)\\b', flags: 'i' },
            { name: 'At least 45 words', words: [45, null] },
          ],
          hints: [
            'Restatement: say what the view is and the best reason its supporters give. Make it sound like them.',
            'Agree: grant one real point. Objection: aim at their actual reason, not at their character.',
          ],
          solution: 'Restatement: People who want school to start later say that teenagers’ sleep patterns shift, so early classes leave many of them tired, since they cannot fall asleep sooner.\nAgree: I agree that sleep matters a great deal for learning.\nObjection: Later starts would push the end of the day later, which may collide with jobs, sports and bus schedules, so the benefit might be smaller than they hope.',
          review: 'Look for a restatement the other side would accept, a genuine point of agreement, and an objection aimed at their reasons rather than at them.',
          after: 'You built the best case before you aimed at it. That is the move that earns trust in a meeting and in an essay.',
        },
      },
      { say: 'Next, a tool that philosophers love and that works in every field: the thought experiment, a made-up case that tests a principle.' },
    ],
    recap: [
      'The principle of charity: interpret people in the most reasonable way their words allow.',
      'A strawman swaps a real view for a weak one. A steelman builds the strongest version before you reply.',
      'Four moves: restate it fairly, name points of agreement, say what you learned, then object.',
      'A good objection comes with the best reply, so you can see whether it really stands.',
    ],
    words: [
      { term: 'principle of charity', means: 'choosing the most reasonable reading of what someone says' },
      { term: 'strawman', means: 'a weak, easy-to-beat version of a view, put in place of the real one' },
      { term: 'steelman', means: 'the strongest fair version of a view, built before you reply to it' },
      { term: 'objection', means: 'a reason to think a claim or argument is mistaken' },
      { term: 'reply', means: 'the answer a view’s supporter gives to an objection' },
    ],
    homework: {
      deed: 'Steelman a view you disagree with, then talk it over with someone who holds it',
      how: '1. Pick a view you disagree with (not a painful personal one). 2. Write the strongest restatement you can in four or five sentences, plus one point you agree with. 3. Show it to a friend or relative who holds that view, or find a writer who does, and ask, “Did I get your view right?” 4. Write down what they corrected.',
    },
  },

  // ───────────────────────────────────────────── Lesson 7
  {
    id: 'phil101-7',
    title: 'Thought experiments as tools',
    minutes: 12,
    goals: [
      'Say what a thought experiment is for and how it is built',
      'Use a case to find the principle behind a gut reaction',
      'Notice when a thought experiment is stretched too far',
    ],
    steps: [
      {
        say: 'Welcome back. Today we use the two exhibits on the demonstration table. Philosophers test ideas with imaginary cases, and you can too.',
        board: {
          title: 'PHIL 101 · Lesson 7: Thought Experiments',
          lines: ['An imagined case that tests a principle', 'Vary one thing at a time', 'Reactions are data', 'Limits of the method'],
        },
      },
      { say: 'A thought experiment is a made-up case, simple enough to think about clearly, that tests an idea. Philosophers rely on them.' },
      { say: 'The method: take a principle, build a case where it gives a surprising answer, and see if your gut agrees. If they clash, something has to give.' },
      {
        say: 'The classic is the trolley case, posed by Philippa Foot in 1967. A runaway trolley will kill five people. You can divert it so it kills one.',
        board: {
          title: 'The trolley case',
          lines: ['Five on the main track, one on the side track', 'You can switch the trolley to the side track', 'Most people say: switch it', 'Principle: save more lives'],
        },
      },
      {
        say: 'Now change one detail. You stand on a bridge beside a heavy stranger. Pushing him off would stop the trolley and save five. Do you push?',
        board: {
          title: 'The bridge version',
          lines: ['Same count: five saved, one lost', 'But now you push a man to his death', 'Most people say: do not push', 'So the count is not the whole story'],
        },
      },
      { say: 'Most people say no, even though it is the same count: one life for five. So the count of lives cannot be the whole story. Something else matters.' },
      {
        check: {
          ask: 'What does it show that people switch the trolley but will not push the stranger?',
          replies: ['People are inconsistent and nothing can be learned', 'Something besides the number of lives seems to matter to us', 'The trolley case has no answer', 'Pushing is always illegal'],
          right: 1,
          why: 'When the numbers are equal but reactions differ, a second factor is at work, such as using a person as a tool, or doing versus allowing. Finding that factor is the point of the experiment.',
        },
      },
      { say: 'This is the skill: vary one detail at a time, notice which change flips your reaction, and name the principle that explains the flip.' },
      { say: 'Let me show you at the model. Come to the demonstration table. We will run the trolley variations, and then the ship puzzle.' },
      {
        lab: {
          title: 'Varying the trolley and the ship',
          at: 0,
          intro: 'Come to the demonstration table. Both exhibits are set up, and we will change one thing at a time.',
          steps: [
            {
              do: 'Run the switch version',
              see: 'You throw the switch. The trolley turns to the side track. One person is lost; five are saved. Most visitors agree this is the right call.',
            },
            {
              do: 'Run the bridge version',
              see: 'The heavy stranger falls and stops the trolley. Five are saved, one is lost. Most visitors say this is wrong, though the numbers are the same.',
            },
            {
              do: 'Name the changed detail',
              ask: 'Which change between the two versions best explains the different reactions?',
              replies: [
                'The number of people saved',
                'In one case you redirect a threat; in the other you use a person as a tool',
                'The color of the trolley',
              ],
              right: 1,
              why: 'The numbers did not change. What changed is how the one person dies: as a side effect of redirecting danger, or as the means of stopping it. Many philosophers build on that difference.',
            },
            {
              do: 'Study the ship',
              ask: 'Every plank of the ship has been replaced over time. What principle is being tested?',
              replies: [
                'A thing stays the same only if all its parts stay the same',
                'Ships must be built of oak',
                'Old things are worth more than new things',
              ],
              right: 0,
              why: 'If sameness required the very same parts, the repaired ship would be a new ship. Since we usually say it is the same, parts alone cannot be what keeps something the same over time.',
            },
          ],
          record: 'In your own words: what did changing one detail at a time teach you?',
          after: 'Good. Changing one detail at a time is what turns a story into an experiment.',
        },
      },
      { say: 'Now the warnings. Thought experiments can mislead if the case is too strange, too vague or too far from anything we have a real feel for.' },
      {
        say: 'Four checks to run on any thought experiment before trusting its result. Copy them down.',
        board: {
          title: 'Check before you trust it',
          lines: ['Is the case clear, with nothing hidden?', 'Is it close enough to real life for gut reactions to count?', 'Does the answer depend on one odd detail?', 'Do other people react the same way?'],
        },
      },
      { say: 'A case where you are certain of every outcome is nothing like real life. Our gut reactions were trained on real life, with all its doubt.' },
      {
        check: {
          ask: 'A thought experiment says: “Imagine you are certain of every outcome, with no uncertainty at all.” What is the danger?',
          replies: ['It is too simple to be interesting', 'Our gut reactions are shaped by uncertain real situations, so they may not carry over', 'Certainty is impossible to imagine', 'Nothing; real life works the same way'],
          right: 1,
          why: 'Real choices are made with doubt, risk and unknown side effects. A case with perfect certainty can get reactions that would not hold in real life, so conclusions should be drawn carefully.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make up your own two-version thought experiment about fairness or honesty. What detail do you change, and does your reaction flip?',
          example: 'You find a wallet. Version 1: it has no ID. Version 2: it has an ID and a phone number. Does that change what you should do?',
        },
      },
      { say: 'Next time, writing: how to turn all this into one clear, tight paragraph that makes a claim, defends it and answers a doubt.' },
    ],
    recap: [
      'A thought experiment is an imagined case that tests a principle against our gut reactions.',
      'Change one detail at a time. If your reaction flips, find the detail that did it and name the principle behind it.',
      'The trolley and the bridge have the same numbers but different reactions, so more than the count of lives matters.',
      'Before trusting a case, check that it is clear, realistic enough and not resting on one odd detail.',
    ],
    words: [
      { term: 'thought experiment', means: 'an imagined case built to test a principle' },
      { term: 'principle', means: 'a general rule that is meant to cover many cases' },
      { term: 'intuition', means: 'a quick gut reaction that something is right or wrong' },
      { term: 'variation', means: 'a copy of a case with one detail changed' },
    ],
    homework: {
      deed: 'Design a two-version thought experiment and test it on two people',
      how: '1. Write a short case about a choice (lying, sharing, keeping a promise). 2. Write a second version that changes exactly one detail. 3. Ask two people what they would do in each version, and why. 4. On a page, write whether the answers flipped, and what principle might explain it.',
    },
  },

  // ───────────────────────────────────────────── Lesson 8
  {
    id: 'phil101-8',
    title: 'One tight paragraph: claim, reason, doubt, reply',
    minutes: 12,
    goals: [
      'Write a paragraph that makes one claim and defends it',
      'Include the best objection and your reply inside the paragraph',
      'Check your own draft with a short list of questions',
    ],
    steps: [
      {
        say: 'You can now build, test and fairly oppose an argument. Today you put it on paper. Philosophy is mostly written, because writing shows the gaps.',
        board: {
          title: 'PHIL 101 · Lesson 8: The Paragraph',
          lines: ['Claim first', 'One reason, spelled out', 'The best objection', 'Your reply, and what it shows'],
        },
      },
      { say: 'The unit of philosophical writing is the paragraph with a job. One paragraph defends one claim. If you have two claims, you have two paragraphs.' },
      { say: 'Most weak student writing starts with background and arrives at a point somewhere near the end, if at all. Philosophers lead with the point.' },
      {
        say: 'Here is a four-part pattern that works for almost anything. Claim, reason, objection, reply. Copy it down.',
        board: {
          title: 'The CROR paragraph',
          lines: ['Claim: what I say, in one sentence', 'Reason: the best support, with an example', 'Objection: the strongest doubt', 'Reply: why the claim still stands'],
        },
      },
      { say: 'Let me show one. “Phones should be put away during class. A buzzing phone splits your attention, and split attention means weaker learning.”' },
      { say: 'It goes on: “One objection is that students may need a phone for emergencies. I agree, so phones stay away, but a teacher may excuse emergencies.”' },
      { say: 'Notice what the reply did. It did not deny the objection. It absorbed it and shaped the claim more carefully. That often makes the claim sharper.' },
      {
        check: {
          ask: 'Which sentence is the best opening for a paragraph defending the claim that cities should add bike lanes?',
          replies: ['Bikes have a long history and many kinds.', 'Cities should add bike lanes because they make streets safer and cheaper to run.', 'Many people have opinions on bike lanes.', 'There are several sides to this question.'],
          right: 1,
          why: 'It states the claim first and previews the reasons. The others circle the topic without committing to anything a reader could challenge.',
        },
      },
      {
        say: 'Next, the reason. A good reason is specific and checkable. “It is just better” is not a reason. “Lanes separate bikes from cars” is.',
        board: {
          title: 'Reasons that work',
          lines: ['Specific: names a real thing', 'Checkable: a reader could test it', 'Relevant: it bears on the claim', 'Better with an example'],
        },
      },
      { say: 'Use an example where you can. An example makes the reason real, and it gives your reader something to test against what they know.' },
      {
        check: {
          ask: 'Which objection is the strongest to put in a paragraph, for the claim that phones should be put away in class?',
          replies: ['Some people like phones', 'Phones are expensive', 'Phones can matter for emergencies and some learning tools', 'Teachers have phones too'],
          right: 2,
          why: 'Pick the objection a thoughtful opponent would really raise, one that touches the claim’s weak spot. Safety and learning tools are real concerns. The others do not threaten the claim.',
        },
      },
      { say: 'Then check your own work. Philosophers do this before anyone else reads it. Here is a short list that catches most problems.' },
      {
        say: 'Read your paragraph aloud, slowly, and ask these questions of it.',
        board: {
          title: 'Self-check',
          lines: ['Can I say the claim in one sentence?', 'Is the reason specific, and checkable?', 'Is the objection one my opponent would pick?', 'Does the reply answer it, or dodge it?', 'Did I use any word twice with two meanings?'],
        },
      },
      { say: 'That last question catches a lot. If “free” means one thing in sentence two and another in sentence four, your argument slips, and you may not notice.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why the reply in a paragraph should answer the objection rather than deny it.',
          look: ['objection', 'reply', 'fair', 'sharper', 'claim'],
          model: 'If the objection has a real point, denying it loses the reader’s trust. A good reply grants what is right in it and shows why the claim still stands, often by making the claim more careful, so the argument is stronger afterward.',
        },
      },
      {
        code: {
          title: 'Write a CROR paragraph',
          kind: 'write',
          prompt: 'Write one paragraph (80–140 words) defending a claim you care about, such as a school rule, a habit or a local issue. Give your claim first, a reason with an example, an objection that begins “One objection is” and a reply that begins “I reply that”.',
          starter: 'There are many opinions about this.',
          tests: [
            { name: 'Between 80 and 140 words', words: [80, 140] },
            { name: 'The objection begins “One objection is”', uses: 'one objection is', flags: 'i' },
            { name: 'The reply begins “I reply that”', uses: 'i reply that', flags: 'i' },
            { name: 'Gives a reason (because, since, for example)', uses: '\\b(because|since|for example|for instance)\\b', flags: 'i' },
            { name: 'At least four sentences', sentences: [4, null] },
          ],
          hints: [
            'Start with your claim in one sentence. Then give your single strongest reason and one example.',
            'Choose the objection a smart opponent would raise, and begin it “One objection is”. Then write the reply, beginning “I reply that”, and say what it shows.',
          ],
          solution: 'Our town should keep its library open on Sundays. The library is the one free place where people can use computers, borrow books and study, and many people can only come on a weekend because they work all week. For example, a parent who works two weekday shifts has no other day to bring her children. One objection is that Sunday hours cost the town extra money for staff. I reply that the cost is small next to the number of people served, and the library could trim a slow weekday morning to pay for it. So Sunday hours are worth keeping.',
          review: 'Look for the claim up front, a specific reason with an example, an objection a smart opponent would raise, and a reply that answers it instead of dodging.',
          after: 'That is a complete philosophical paragraph. Everything in unit three is a larger version of it.',
        },
      },
      { say: 'In unit three you take these skills to work. We start with a manager’s proposal that needs an honest look.' },
    ],
    recap: [
      'One paragraph defends one claim. Put the claim first.',
      'The CROR pattern: Claim, Reason with an example, Objection, Reply.',
      'The reply should answer the objection, often by making the claim more careful, not deny it.',
      'Self-check: one-sentence claim, checkable reason, a real objection, an honest reply, and no word changing its meaning.',
    ],
    words: [
      { term: 'claim', means: 'the one point a paragraph is written to defend' },
      { term: 'CROR', means: 'a paragraph pattern: Claim, Reason, Objection, Reply' },
      { term: 'ambiguity', means: 'a word or phrase that can be read in two ways' },
      { term: 'equivocation', means: 'using one word with two meanings in the same argument' },
    ],
    homework: {
      deed: 'Write a CROR paragraph and get one reader’s objection',
      how: '1. Choose a claim you hold about your school, job or neighborhood. 2. Write one paragraph with a claim, a reason with an example, the best objection and your reply (80–140 words). 3. Run the self-check list on it. 4. Show it to one person and ask for the objection you missed. Keep both versions.',
      link: 'https://owl.purdue.edu/',
    },
  },
  // ───────────────────────────────────────────── Lesson 9
  {
    id: 'phil101-9',
    title: 'On the job: testing a manager’s proposal',
    minutes: 12,
    goals: [
      'Find the hidden assumptions in a business proposal',
      'Ask for the evidence a decision needs, politely and specifically',
      'Write a short reply email that helps instead of just objecting',
    ],
    steps: [
      {
        say: 'Unit three takes your skills to work. Employers rarely say “philosophy,” but they pay for this: someone who can test a plan before money is spent.',
        board: {
          title: 'PHIL 101 · Lesson 9: The Proposal',
          lines: ['A manager’s memo lands in your inbox', 'Find the argument inside it', 'Ask for evidence, not just “why?”', 'Reply so the work gets better'],
        },
      },
      { say: 'Here is a realistic case. You work at a small online shop. Your manager, Priya, sends a memo to the team. Let me read you the heart of it.' },
      {
        say: '“Replace email support with a chatbot. It answers instantly, and support is our biggest cost. So we will save money and keep customers happy.”',
        board: {
          title: 'Priya’s memo, reconstructed',
          lines: ['P1. A chatbot answers instantly.', 'P2. Support is our biggest cost.', 'C1. We will save money.', 'C2. Customers will stay happy.', 'C. Replace email support with a chatbot.'],
        },
      },
      { say: 'You know the first move: reconstruct it. Notice two steps along the way, saving money and happy customers, feeding one decision.' },
      { say: 'Next, hidden premises. What must be true for the memo to work? Say them out loud, because nobody in the meeting will.' },
      {
        say: 'I count three. Fast answers make customers happy. The bot can actually solve their problems. And the bot costs less to run than staff.',
        board: {
          title: 'Hidden premises in the memo',
          lines: ['Fast answers = happy customers?', 'Can the bot solve the actual problems?', 'Is the bot cheaper once setup is counted?', 'What happens to a customer it cannot help?'],
        },
      },
      {
        check: {
          ask: 'Which hidden premise is the biggest risk to the plan?',
          replies: ['Instant answers are nice', 'The bot can resolve most of the problems customers write in about', 'Priya is the manager', 'Support exists'],
          right: 1,
          why: 'An instant reply that does not solve the problem makes people angrier. Whether the bot can really resolve typical requests decides whether the plan works, so it is the thing to test.',
        },
      },
      { say: 'Now the professional move. You do not say “Your plan is bad.” You say what you would need to see. Ask specifically, and kindly.' },
      { say: 'In a real shop the evidence is already there: the support inbox. Put it in Excel or Google Sheets, one row a ticket, with a column for the topic.' },
      {
        say: 'Counting the tickets by topic would show how many are simple, like order status, and how many need a person, like a damaged item or a refund dispute.',
        board: {
          title: 'The evidence to ask for',
          lines: ['Last 3 months of tickets, by topic', 'Share that are simple and repeatable', 'Share that need judgment or a refund', 'Cost of the bot per month, including setup'],
        },
      },
      {
        check: {
          ask: 'Which request would Priya find most useful?',
          replies: ['“This will never work.”', '“Can we sort last quarter’s tickets by topic to see how many a bot could handle?”', '“Are you sure?”', '“I read that chatbots are bad.”'],
          right: 1,
          why: 'It is specific, it can be done this week, and it points at the exact weak premise. The others are either vague or sound like opposition for its own sake.',
        },
      },
      { say: 'Two standards. First, be accurate: quote the memo correctly, and do not exaggerate its flaws. Second, be honest about what you do not know.' },
      { say: 'Say “I might be wrong about this” when it is true. People trust a colleague who marks the edges of her own claims. And always propose a next step.' },
      {
        say: 'A good reply email is short. It states the goal you share, names one concern with the reason, makes a request and offers help.',
        board: {
          title: 'A four-part reply email',
          lines: ['Shared goal: “I want faster support too.”', 'One concern, with its reason', 'A specific request for evidence', 'An offer: “I can pull the tickets.”'],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a plan someone proposed at school, work or home. What was one hidden premise in it?',
          example: 'A friend proposed a road trip split three ways. The hidden premise was that everyone could afford the same share.',
        },
      },
      {
        code: {
          title: 'Write the reply to Priya',
          kind: 'write',
          prompt: 'Write a short email (70–130 words) to Priya about the chatbot plan. Name the goal you share, one concern with its reason, a specific request for evidence and an offer to help. Begin with “Hi Priya,”.',
          starter: 'This plan is a mistake.',
          tests: [
            { name: 'Starts with a greeting to Priya', uses: 'hi priya', flags: 'i' },
            { name: 'Between 70 and 130 words', words: [70, 130] },
            { name: 'Names the shared goal (goal, also, too, share)', uses: '\\b(goal|also want|too|share)\\b', flags: 'i' },
            { name: 'Gives a reason for the concern (because, since, if)', uses: '\\b(because|since|if)\\b', flags: 'i' },
            { name: 'Makes a request or offer (could, can we, I can, I’d be happy)', uses: '\\b(could|can we|i can|happy to|offer)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the goal you both share: faster, cheaper support that customers like.',
            'Name one concern, with the reason, then ask for a specific piece of evidence, such as last quarter’s tickets sorted by topic.',
          ],
          solution: 'Hi Priya,\n\nI like the goal of faster support, and I want to cut costs too. My one concern is that a bot may answer quickly but not solve problems such as damaged items, and that could upset customers, because a fast reply that does not help is still a failure. Could we sort last quarter’s tickets by topic to see how many a bot could really handle? I can pull the numbers into a spreadsheet by Thursday.\n\nThanks,\nSam',
          review: 'Look for a friendly, specific email: a shared goal, one concern with a reason, a clear request for evidence and an offer, with no attack on Priya herself.',
          after: 'That email would make a manager glad you are on the team. It tests the plan and helps at the same time.',
        },
      },
      { say: 'Next, a harder case, where the question is not only “will it work?” but “is it right?” A decision with real people on the other end.' },
    ],
    recap: [
      'At work, reconstruct a proposal, then list the hidden premises it needs. Ask which one is riskiest.',
      'Ask for evidence the way a helper would: specific, doable and aimed at the weak premise.',
      'Be accurate about what the memo says, and honest about what you do not know.',
      'A good reply email: shared goal, one concern with a reason, a specific request and an offer to help.',
    ],
    words: [
      { term: 'proposal', means: 'a plan put forward with reasons for adopting it' },
      { term: 'assumption', means: 'something taken for granted that a plan depends on' },
      { term: 'evidence', means: 'facts or data that bear on whether a claim is true' },
      { term: 'stakeholder', means: 'anyone affected by a decision' },
    ],
    homework: {
      deed: 'Write a reply email that tests a real proposal, kindly',
      how: '1. Find a real proposal: a memo, a club plan, a family decision, or a company announcement. 2. Reconstruct its argument and list three hidden premises. 3. Write a 70–130 word email: shared goal, one concern with a reason, a specific request for evidence, an offer to help. 4. Send it, or save it as a draft, and note any answer.',
    },
  },

  // ───────────────────────────────────────────── Lesson 10
  {
    id: 'phil101-10',
    title: 'On the job: a decision with people on the other end',
    minutes: 13,
    goals: [
      'Map who is affected by a decision and what each cares about',
      'Separate the facts, the values and the risks in a hard case',
      'Write down a recommendation with its limits',
    ],
    steps: [
      {
        say: 'Some work questions are not just “will it work?” They are “is it fair?” Today’s case is the kind a review committee at a company actually meets.',
        board: {
          title: 'PHIL 101 · Lesson 10: Weighing a Decision',
          lines: ['A hiring tool that sorts résumés', 'Who is affected?', 'Facts, values and risks', 'A recommendation with limits'],
        },
      },
      { say: 'The case. A company with 2,000 applicants wants software to sort résumés and send only the top 200 to a human. It will save recruiters weeks.' },
      { say: 'The tool was trained on the company’s past hiring data. You sit on a small review group. Your manager asks, “Should we use it?”' },
      {
        say: 'Start with the people. A stakeholder is anyone a decision affects. A decision that lists only the people who will like it is half-thought.',
        board: {
          title: 'Stakeholders',
          lines: ['Applicants: want a fair look', 'Recruiters: want time back', 'Company: wants good hires, low risk', 'Current staff: want good colleagues'],
        },
      },
      { say: 'For each stakeholder, ask what they care about, and what the tool does to it. Put it in a table, in Excel or Google Sheets or on a whiteboard.' },
      { say: 'Next, separate three kinds of question. Facts: does it work? Values: what do we owe applicants? Risks: what happens if we are wrong?' },
      {
        say: 'Keeping them apart is the skill. People often argue about values while disagreeing about facts, and neither side moves.',
        board: {
          title: 'Three kinds of question',
          lines: ['Fact: Does the tool sort well? Is it biased?', 'Value: How much fairness is owed?', 'Risk: Who is hurt if it errs, and how badly?', 'Name which kind you are arguing'],
        },
      },
      {
        check: {
          ask: '“Is the tool more likely to reject women applicants than men with the same skills?” What kind of question is that?',
          replies: ['A value question', 'A question of fact, which can be tested with data', 'A risk question only', 'A question with no answer'],
          right: 1,
          why: 'It can be checked by comparing outcomes for matched applicants. What to do if the answer is yes is a value question, but the first one is factual.',
        },
      },
      { say: 'Why the factual question matters: a tool trained on past hiring can copy past habits. If old hires skewed one way, the tool may learn to prefer that.' },
      { say: 'Law matters too. In the U.S., employers must follow equal-employment rules, and some places have rules on automated tools. Check where you are.' },
      { say: 'That is a reason to bring in a lawyer or the compliance team. Philosophy does not replace them. It helps you ask the questions to bring them.' },
      { say: 'Come to the round table. Jun has laid out the stakeholder cards for this case. Let us walk through it as a review group would.' },
      {
        lab: {
          title: 'Review group: the résumé tool',
          at: 1,
          intro: 'Come to the round table. Jun has laid out cards for each stakeholder and each kind of question.',
          steps: [
            {
              do: 'Read the applicants’ card',
              see: 'It reads: “I spent hours on my résumé. If software throws it out before any person sees it, I want to know it was a fair test of my skills.”',
            },
            {
              do: 'Sort the question',
              ask: 'Card: “Should we value speed over a fair look for every applicant?” What kind of question?',
              replies: ['A fact', 'A value', 'A risk of error only'],
              right: 1,
              why: 'It asks how to weigh two things we care about. Data can inform it but cannot settle it. Saying so keeps the room from pretending a spreadsheet has the answer.',
            },
            {
              do: 'Find the missing evidence',
              ask: 'Which would help most before deciding?',
              replies: [
                'A test of the tool on past applicants, comparing outcomes across groups',
                'The tool’s price list',
                'A poll of who likes software',
              ],
              right: 0,
              why: 'Running the tool on past applicants whose results are known lets you see whether it treats equal skill equally. Price matters later, after the tool is shown to be fair.',
            },
            {
              do: 'Draft a safeguard',
              see: 'Jun writes: “Use it only to sort, never to reject on its own. A person reads a sample of the résumés it sets aside, plus every one it flags as unclear, and applicants may ask for human review.”',
            },
          ],
          record: 'In your own words: what is one safeguard that lets the company use the tool and still protect applicants?',
          after: 'A safeguard is what a thoughtful review group often lands on: not yes or no, but yes, with conditions.',
        },
      },
      {
        say: 'Now write the recommendation. It should say what you advise, why, what you are unsure of and what would change your mind.',
        board: {
          title: 'A recommendation with limits',
          lines: ['Advice: use it only with these safeguards', 'Because: speed gains, if fairness is checked', 'Unsure: whether it is biased until tested', 'I would change my mind if: tests show bias'],
        },
      },
      {
        check: {
          ask: 'Which is the best closing line for a recommendation?',
          replies: ['“This is obviously the right answer.”', '“I advise a pilot with safeguards, and I would drop it if tests show unequal results.”', '“Whatever the committee decides is fine.”', '“Software is the future.”'],
          right: 1,
          why: 'It says what to do, names conditions and states what would change the advice. A recommendation that cannot be proved wrong is not a recommendation, only a mood.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick a decision in your own life that affects other people. Who are its stakeholders, and which of them might be forgotten?',
          example: 'Choosing roommates affects the landlord, my current roommate and the new person. The one most easily forgotten is the new person’s budget.',
        },
      },
      { say: 'Next, a different skill: running a meeting where people disagree, so the disagreement helps rather than hurts.' },
    ],
    recap: [
      'List the stakeholders, anyone affected, and what each cares about, before judging a decision.',
      'Separate questions of fact, value and risk, and say which kind you are arguing about.',
      'A tool trained on past data can copy past habits, so test it on known cases and check the law with the experts who know it.',
      'Write recommendations with conditions: advice, reasons, doubts and what would change your mind.',
    ],
    words: [
      { term: 'stakeholder', means: 'a person or group affected by a decision' },
      { term: 'bias', means: 'a pattern of treating equal cases unequally' },
      { term: 'safeguard', means: 'a condition added to reduce the chance of harm' },
      { term: 'pilot', means: 'a small, limited trial before a full rollout' },
      { term: 'compliance', means: 'following the rules and laws that apply to your work' },
    ],
    homework: {
      deed: 'Make a stakeholder table for one real decision',
      how: '1. Choose a decision that affects other people (a club rule, a purchase, a schedule change). 2. In a spreadsheet or on paper, list each stakeholder, what they care about and how the decision touches it. 3. Mark each open question as fact, value or risk. 4. Write a three-sentence recommendation with one condition and what would change your mind.',
    },
  },

  // ───────────────────────────────────────────── Lesson 11
  {
    id: 'phil101-11',
    title: 'On the job: running a meeting when people disagree',
    minutes: 12,
    goals: [
      'Say what a disagreement is really about: facts, values or goals',
      'Use ground rules and a few phrases to keep it fair',
      'Write meeting notes that record decisions and who does what',
    ],
    steps: [
      {
        say: 'Last case in this unit: the meeting. Whole careers are spent in rooms where people disagree. Philosophy gives you tools to make that useful.',
        board: {
          title: 'PHIL 101 · Lesson 11: The Meeting',
          lines: ['What are we really disagreeing about?', 'Ground rules', 'Phrases that keep it fair', 'Notes with decisions and owners'],
        },
      },
      { say: 'The case. Your team is deciding whether to move a project deadline. Two colleagues, Marcus and Lena, are talking over each other. The room is tense.' },
      { say: 'Marcus says, “We have to hold the date.” Lena says, “That is irresponsible.” Neither has said why, so there is nothing to test.' },
      {
        say: 'Your first job is to find what the disagreement is about. Most disagreements are one of three kinds. Name the kind, and the room often calms.',
        board: {
          title: 'Three kinds of disagreement',
          lines: ['Facts: Can we finish by Friday?', 'Values: Speed or quality, which matters more?', 'Goals: Are we even trying for the same thing?', 'Match the method to the kind'],
        },
      },
      { say: 'Facts are settled by checking. Values are settled by talking through what matters and why. Goals need a step back: are we aiming at the same target?' },
      {
        check: {
          ask: 'Marcus: “We can finish by Friday.” Lena: “No, the testing alone takes a week.” What kind of disagreement is it?',
          replies: ['A disagreement of values', 'A disagreement of goals', 'A disagreement of fact, settled by checking the testing time', 'No real disagreement'],
          right: 2,
          why: 'Both want the project done well. They disagree about a number that can be checked. Pulling up the test plan resolves it faster than arguing.',
        },
      },
      { say: 'Next, ground rules. They are simple and they work. Agree on them out loud at the start, so nobody feels singled out later.' },
      {
        say: 'Four rules do most of the work. They are the same ideas you used in lesson six, put into a meeting.',
        board: {
          title: 'Ground rules',
          lines: ['One person speaks at a time', 'Attack the idea, never the person', 'Restate before you reply', 'Say what would change your mind'],
        },
      },
      { say: 'Then a few phrases. “Let me check I have your view right.” “What would we need to see to agree?” “What is the strongest reason on the other side?”' },
      { say: 'One more tool: the parking lot. When a side issue comes up, write it on a list to return to, so the meeting stays on its question.' },
      {
        check: {
          ask: 'Two people are arguing over a side issue that would take the whole hour. What do you do?',
          replies: ['Let them finish; it is important', 'Write it in a parking lot and return to the main question', 'End the meeting', 'Pick a winner'],
          right: 1,
          why: 'Parking the issue respects it, because it is written down, and protects the meeting’s purpose. The key is that it must really be revisited, or people stop trusting the list.',
        },
      },
      { say: 'The meeting’s lasting product is the notes. Good notes answer three things: what we decided, who will do what, and by when.' },
      {
        say: 'Send them the same day, in plain bullets, in an email or a shared doc. A decision nobody wrote down was not really made.',
        board: {
          title: 'Meeting notes',
          lines: ['Decision: new deadline, March 14', 'Reason: testing needs a full week', 'Open question: client approval (parked)', 'Actions: Lena, update plan, Mon. Marcus, tell client, Tue.'],
        },
      },
      { say: 'Notice the notes record the reason, too. When someone asks in a month why the date moved, the reason is there, and nobody reruns the argument.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you would decide whether a disagreement is about facts, values or goals, and why it matters.',
          look: ['facts', 'values', 'goals', 'check', 'method'],
          model: 'Ask what would settle it. If a number or event could settle it, it is a fact. If people weigh things differently, it is values. If they are aiming at different outcomes, it is goals. Each kind needs a different method: checking, talking through priorities, or agreeing on the target.',
        },
      },
      {
        code: {
          title: 'Write the meeting notes',
          kind: 'write',
          prompt: 'Write the notes (60–120 words) for a meeting where the team moved a deadline from March 7 to March 14. Include the labels Decision, Reason and Actions, name two people with a task each and a due day.',
          starter: 'We talked about the deadline.',
          tests: [
            { name: 'A Decision label', uses: 'decision', flags: 'i' },
            { name: 'A Reason label', uses: 'reason', flags: 'i' },
            { name: 'An Actions label', uses: 'actions?', flags: 'i' },
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Mentions a due day (Mon, Tue, Wed, Thu, Fri, or a date)', uses: '\\b(mon|tue|wed|thu|fri|march|by)\\b', flags: 'i' },
          ],
          hints: [
            'Decision: one line with the new date. Reason: the fact that settled it, such as the testing time.',
            'Actions: two bullets, each with a name, a task and a day, such as “Lena will update the plan by Monday.”',
          ],
          solution: 'Decision: The project deadline moves from March 7 to March 14.\nReason: The test plan shows that testing alone needs a full week, so the earlier date was not realistic.\nOpen question (parked): whether the client will approve the new date.\nActions:\n- Lena will update the project plan by Monday.\n- Marcus will tell the client about the new date by Tuesday.\n- Priya will book the testing room by Wednesday.',
          review: 'Look for a clear decision, the reason it was made, two or more named actions with due days, and plain bullets someone could act on without having been there.',
          after: 'Notes like these save the team from rerunning the same argument. That is a real contribution.',
        },
      },
      { say: 'Next time, our last case: the one-page brief you hand to someone who has to decide.' },
    ],
    recap: [
      'Find out what a disagreement is about: facts, values or goals. Each kind needs a different method.',
      'Ground rules: one speaker at a time, attack ideas not people, restate before replying, say what would change your mind.',
      'A parking lot keeps side issues from taking over, as long as they really are revisited.',
      'Notes record the decision, the reason and who does what by when, and go out the same day.',
    ],
    words: [
      { term: 'ground rules', means: 'rules a group agrees on for how it will talk' },
      { term: 'facilitate', means: 'to guide a discussion so it stays fair and useful' },
      { term: 'parking lot', means: 'a list of side issues to return to later' },
      { term: 'action item', means: 'a task with a named owner and a due date' },
    ],
    homework: {
      deed: 'Take notes in a real meeting or class and send them out',
      how: '1. Choose a real meeting, club session or study group (or a class discussion). 2. Take notes under Decision, Reason, Open questions and Actions (who, what, by when). 3. Within a day, send them to the group or save them as a draft. 4. Write one sentence on whether a disagreement was about facts, values or goals.',
    },
  },

  // ───────────────────────────────────────────── Lesson 12
  {
    id: 'phil101-12',
    title: 'On the job: the one-page decision brief',
    minutes: 13,
    goals: [
      'Lay out a one-page brief a busy person could decide from',
      'Compare options with a weighted table, and know its limits',
      'State your confidence honestly, and what you do not know',
    ],
    steps: [
      {
        say: 'Everything in this unit leads here. At work you often write a brief: a page that helps someone else decide. Employers notice who writes them well.',
        board: {
          title: 'PHIL 101 · Lesson 12: The Brief',
          lines: ['Bottom line first', 'Options and how they compare', 'Objections and replies', 'What we do not know, and the next step'],
        },
      },
      { say: 'The case. Your office must choose a new scheduling program, and your director has ten minutes to read your page before she decides.' },
      { say: 'She will not read three pages of background. She will read one page, probably on a phone. So your job is to make the page easy to decide from.' },
      {
        say: 'Lead with the bottom line: your recommendation in one or two sentences. Then give the support. The reader can stop anywhere and still have the answer.',
        board: {
          title: 'The one-page brief',
          lines: ['1. Bottom line: what I recommend', '2. The options and how they compare', '3. Strongest objection, and my reply', '4. Risks and unknowns', '5. Next step and who does it'],
        },
      },
      {
        say: 'This is your paragraph, widened: claim, reasons, objection, reply. Now add what you do not know, and what happens next.',
        board: {
          title: 'Paragraph to brief',
          lines: ['CROR paragraph + options table', '+ what we do not know', '+ next step with an owner', 'One page, readable on a phone'],
        },
      },
      { say: 'For comparing options, a table is the usual tool, in Word, Excel or Google Sheets. List the options, the criteria that matter and score each.' },
      { say: 'Weighted scoring adds one idea: not every criterion matters equally, so give each a weight, and multiply. Let me show you.' },
      {
        say: 'Say cost counts 50 percent, support 30 and setup 20. Program A scores 3, 5 and 4 out of 5 on those. Multiply each score by its weight.',
        board: {
          title: 'Weighted score, Program A',
          lines: ['Cost: 3 × 0.5 = 1.5', 'Support: 5 × 0.3 = 1.5', 'Setup: 4 × 0.2 = 0.8', 'Total: 1.5 + 1.5 + 0.8 = 3.8 out of 5'],
        },
      },
      {
        solve: {
          title: 'Score Program B',
          prompt: 'Using the same weights (cost 0.5, support 0.3, setup 0.2), Program B scores 4 on cost, 2 on support and 5 on setup. What is its weighted total out of 5?',
          answer: 3.6,
          tolerance: 0.05,
          hints: [
            'Multiply each score by its weight: 4 × 0.5, 2 × 0.3 and 5 × 0.2.',
            'That gives 2.0, 0.6 and 1.0. Add them.',
          ],
          solution: 'Cost: 4 × 0.5 = 2.0. Support: 2 × 0.3 = 0.6. Setup: 5 × 0.2 = 1.0. Total = 3.6, slightly below Program A’s 3.8.',
          after: 'A at 3.8 and B at 3.6. Close. And that closeness is the first thing a careful analyst would say.',
        },
      },
      { say: 'A warning. The numbers look objective, but the weights and the scores are judgments. Change the weights a little and the winner may flip. Say so.' },
      {
        check: {
          ask: 'Program A scores 3.8 and B scores 3.6. What should the brief say?',
          replies: ['A wins, case closed', 'They are close, so the weights matter. Show how the result changes if the weights change', 'B wins because setup is easy', 'Scores are meaningless'],
          right: 1,
          why: 'A gap of 0.2 on scores that rest on judgment is not decisive. Showing how the ranking shifts when weights shift gives the director an honest picture and a basis for her own choice.',
        },
      },
      { say: 'Next, state your confidence. “I am fairly confident the A is the better fit, because of support quality, but I have not tested its setup myself.”' },
      { say: 'Do not claim certainty you do not have, and do not hedge everything into mush. Say what you know, what you are guessing and what would settle it.' },
      {
        check: {
          ask: 'Which sentence states confidence best?',
          replies: ['“A is definitely the best.”', '“Maybe A, maybe B, hard to say.”', '“I recommend A, fairly confident; setup is untested, and a trial would settle it.”', '“Whatever you pick is fine.”'],
          right: 2,
          why: 'It gives a clear recommendation, an honest confidence level, the one thing not known and the step that would settle it. That is what a decision-maker can use.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a choice you must make soon. List two criteria and say which matters more to you, and why.',
          example: 'Choosing a laptop: battery life matters more than screen size, because I study in the library all day.',
        },
      },
      {
        code: {
          title: 'Write the brief',
          kind: 'write',
          prompt: 'Write a one-page-style brief (100–170 words) recommending Program A or B to your director. Use the labels Bottom line, Objection, Reply and Next step, and say what you do not know.',
          starter: 'I think we should pick one.',
          tests: [
            { name: 'A Bottom line label', uses: 'bottom line', flags: 'i' },
            { name: 'An Objection label', uses: 'objection', flags: 'i' },
            { name: 'A Reply label', uses: 'reply', flags: 'i' },
            { name: 'A Next step label', uses: 'next step', flags: 'i' },
            { name: 'Names something not known (unknown, not sure, have not, don’t know)', uses: '(unknown|not sure|have not|haven’t|don’t know|do not know)', flags: 'i' },
            { name: 'Between 100 and 170 words', words: [100, 170] },
          ],
          hints: [
            'Start with “Bottom line:” and one clear recommendation with your main reason.',
            'Add the strongest objection to your pick and your reply, then one thing you do not know, and finish with a next step and an owner.',
          ],
          solution: 'Bottom line: I recommend Program A. It scores 3.8 out of 5 against 3.6 for Program B on the criteria we agreed, mainly because its support quality is much better.\n\nObjection: Program A costs more, and cost matters most to us.\n\nReply: The difference is small next to the hours staff lose when support is poor. If cost mattered even more to us, Program B would pull ahead, so the choice rests on how much we value good support.\n\nWhat we do not know: I have not tested A’s setup myself, and its price after the first year is unknown.\n\nNext step: Ask A for a one-week trial. I can arrange it by Friday.',
          review: 'Look for a bottom line first, a real objection with an honest reply, a statement of what is unknown, and a next step with an owner and a time, all short enough to read in a few minutes.',
          after: 'That page is something a director can decide from. It is also the most useful single document you can learn to write.',
        },
      },
      { say: 'Unit four is your own project: you will build a position paper of your own, start to finish, and keep it.' },
    ],
    recap: [
      'A brief leads with the bottom line, then options, the best objection and reply, unknowns and the next step.',
      'A weighted table multiplies each score by its weight, but weights and scores are judgments, so show how close calls change.',
      'State your confidence plainly: what you know, what you are guessing and what would settle it.',
      'Keep the page short enough to read on a phone in ten minutes, and always end with a next step and an owner.',
    ],
    words: [
      { term: 'bottom line', means: 'the recommendation, stated first so the reader can stop anywhere' },
      { term: 'criteria', means: 'the things you judge options by' },
      { term: 'weighting', means: 'giving each criterion a share of importance' },
      { term: 'sensitivity', means: 'how much a result changes when your assumptions change' },
      { term: 'confidence', means: 'how sure you are, stated honestly' },
    ],
    homework: {
      deed: 'Write a one-page brief for a real choice you or a group faces',
      how: '1. Pick a real choice between two or three options (a laptop, a class, a place for a club meeting). 2. Build a weighted table in a spreadsheet: criteria, weights that add to 1, scores out of 5. 3. Write a one-page brief: bottom line, options, strongest objection and reply, what you do not know, next step. 4. Change one weight and note whether the winner flips.',
    },
  },
  // ───────────────────────────────────────────── Lesson 13
  {
    id: 'phil101-13',
    title: 'Your project, step one: choose the question and plan',
    minutes: 12,
    goals: [
      'Choose a question worth a one-page position paper',
      'Turn it into one narrow, defensible claim with defined terms',
      'Outline two reasons, an objection and a reply',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will write a real one-page position paper on a question you care about, and keep it. Today we plan it.',
        board: {
          title: 'PHIL 101 · Lesson 13: Plan the Paper',
          lines: ['Your project: a one-page position paper', 'Choose a debatable, real question', 'Make one narrow claim', 'Outline: reasons, objection, reply'],
        },
      },
      { say: 'A position paper takes a stand on a question and defends it fairly. It is the same thing as a decision brief, aimed at a question you choose.' },
      { say: 'The question matters most. A weak question gives a weak paper, however well you write. Spend real time on choosing.' },
      {
        say: 'Four tests for a good question. Run your idea through them before you commit. A question that fails one is easy to fix now and hard to fix later.',
        board: {
          title: 'Is it a good question?',
          lines: ['Debatable: reasonable people disagree', 'Real: it matters to you or people you know', 'Learnable: you can find facts about it', 'Sized: one page can address it'],
        },
      },
      { say: 'Good ones: “Should our school start later?” “Should our town add bike lanes?” “Should I take a gap year?” Each is a real choice with real sides.' },
      { say: 'Poor ones: “Is war bad?” is too large. “Is the sky blue?” has no debate. “What is the meaning of everything?” has no page-sized answer.' },
      {
        check: {
          ask: 'Which is the best question for a one-page position paper?',
          replies: ['Is justice good?', 'Should our library keep its Sunday hours?', 'What is time?', 'Is 2 + 2 equal to 4?'],
          right: 1,
          why: 'It is debatable, local, learnable and small enough for a page. The others are too large, too abstract or settled.',
        },
      },
      {
        say: 'Next, make a claim. State your answer in one sentence, narrow enough to defend. “Should” claims are common: they say what someone ought to do.',
        board: {
          title: 'From question to claim',
          lines: ['Question: Should our town add bike lanes?', 'Too broad: “Bikes are good.”', 'Narrow: “Main Street should get bike lanes now.”', 'One sentence, one thing to defend'],
        },
      },
      { say: 'Then define your key words, using your lesson-eight skills. If “safe” or “fair” carries your claim, say in a sentence what you mean by it.' },
      { say: 'And say what you are not claiming. “I am not saying every street needs a lane.” Limits make a claim stronger, because they cannot be knocked over.' },
      {
        check: {
          ask: 'Which claim is narrower and easier to defend?',
          replies: ['Everyone should exercise more.', 'Our school should add a 20-minute walking break after lunch.', 'Health matters.', 'Schools are too strict.'],
          right: 1,
          why: 'It names who, what and how much, so a reader knows exactly what you must prove. The others are too general to test.',
        },
      },
      {
        say: 'Now the outline. Two reasons, the strongest objection, your reply, and one thing you do not know. That is the skeleton of the page.',
        board: {
          title: 'Outline',
          lines: ['Claim, in one sentence', 'Reason 1, with something checkable', 'Reason 2, with something checkable', 'Objection and reply', 'What I do not know'],
        },
      },
      { say: 'For each reason, write one thing a reader could check: a number from an official page, a news report, a firsthand account. Plan where you will look.' },
      { say: 'Free places to start: your library’s databases, official sites like a town or school page, and the Stanford Encyclopedia of Philosophy for ideas.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three questions you might write about. Run each through the four tests, and circle the best.',
          example: 'Later school start: debatable, real, learnable, sized. Meaning of life: not sized. I circle the first.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan (70–140 words) with the labels Question, Claim, Reason 1, Reason 2, Objection and Not claiming. Use a question you really care about.',
          starter: 'I want to write about something interesting.',
          tests: [
            { name: 'A Question label', uses: 'question', flags: 'i' },
            { name: 'A Claim label', uses: 'claim', flags: 'i' },
            { name: 'Reason 1 and Reason 2 labels', uses: 'reason\\s*1[\\s\\S]*reason\\s*2', flags: 'i' },
            { name: 'An Objection label', uses: 'objection', flags: 'i' },
            { name: 'A Not claiming label', uses: 'not claiming', flags: 'i' },
            { name: 'Between 70 and 140 words', words: [70, 140] },
          ],
          hints: [
            'Write the question first, then your answer in one sentence under Claim.',
            'For each reason, say what a reader could check. End with the objection a smart opponent would raise and one limit on what you are claiming.',
          ],
          solution: 'Question: Should Main Street get protected bike lanes?\nClaim: Main Street should get protected bike lanes in the next two years.\nReason 1: Lanes that separate bikes from cars lower collisions, and the town’s own crash report lists several on Main Street.\nReason 2: More people would bike to the library and shops, which keeps short trips off the road.\nObjection: Shop owners fear losing parking.\nNot claiming: That every street needs a lane, or that cars should be banned.',
          review: 'Look for a debatable, real question, one narrow claim, reasons a reader could check, a fair objection and a stated limit.',
          after: 'That is a plan a paper can grow from. Keep it. Next lesson you draft.',
        },
      },
      { say: 'Next time we draft: writing the reasons, finding evidence you can trust and putting your objection where it belongs.' },
    ],
    recap: [
      'Choose a question that is debatable, real, learnable and small enough for one page.',
      'State one narrow claim in a sentence, define its key words and say what you are not claiming.',
      'Outline: two reasons a reader can check, the strongest objection, your reply and one thing you do not know.',
      'Plan where your evidence will come from before you draft.',
    ],
    words: [
      { term: 'position paper', means: 'a short paper that takes a stand on a question and defends it fairly' },
      { term: 'scope', means: 'how much a claim covers, and what it leaves out' },
      { term: 'narrow claim', means: 'a claim specific enough that a reader knows what must be proved' },
      { term: 'outline', means: 'a skeleton of the paper’s parts, written before drafting' },
    ],
    homework: {
      deed: 'Project step 1: choose your question and write your plan',
      how: '1. List three possible questions and run each through the four tests (debatable, real, learnable, sized). 2. Choose one. 3. Write your plan: question, one-sentence claim, two reasons with something a reader could check, the strongest objection, what you are not claiming. 4. Name where you will look for evidence. Keep this page for lessons 14–16.',
      link: 'https://plato.stanford.edu/',
    },
  },

  // ───────────────────────────────────────────── Lesson 14
  {
    id: 'phil101-14',
    title: 'Your project, step two: draft with evidence',
    minutes: 13,
    goals: [
      'Draft your reasons with real, checkable evidence',
      'Judge whether a source deserves trust',
      'Place the objection and reply where a reader needs them',
    ],
    steps: [
      {
        say: 'You have a plan. Today you draft. The goal is not a beautiful page, it is a complete one. Polish comes later.',
        board: {
          title: 'PHIL 101 · Lesson 14: Draft',
          lines: ['Write the whole page, roughly', 'Evidence you can trust', 'Objection and reply in the middle', 'Aim for about 400 words'],
        },
      },
      { say: 'Many people stall because they try to write and edit at once. Do not. Write it ugly, then fix it. A bad draft can be improved. A blank page cannot.' },
      {
        say: 'Here is a word budget for a one-page paper of about 400 words. It keeps the parts in balance and stops you from spending the page on background.',
        board: {
          title: 'About 400 words',
          lines: ['Claim and why it matters: 50', 'Reason 1 with evidence: 100', 'Reason 2 with evidence: 100', 'Objection and reply: 100', 'What I do not know, and a closing line: 50'],
        },
      },
      { say: 'Open with the claim, not “Throughout history.” For example: “Main Street should get protected bike lanes within two years.” Then say why it matters.' },
      {
        say: 'Each reason gets its own paragraph: a topic sentence stating the reason, then the evidence. Your reader should see the reason before the proof.',
        board: {
          title: 'A reason paragraph',
          lines: ['Topic sentence: the reason as a claim', 'Evidence: named, checkable, specific', 'Link: why it supports my claim', 'One reason, one paragraph'],
        },
      },
      {
        check: {
          ask: 'Which is the best topic sentence for a reason paragraph?',
          replies: ['Many people have thought about bikes.', 'Protected lanes lower collisions between bikes and cars.', 'Here is some information.', 'Let us now turn to cars.'],
          right: 1,
          why: 'It states the reason as a claim a reader can check, and everything after it is evidence. The others announce or wander without saying anything.',
        },
      },
      { say: 'Now evidence. It must be something a reader could look up. “I read it somewhere” is not evidence. Name the source: a report, a site, a person.' },
      { say: 'But sources differ in trust. A town’s crash report beats a rumor. A company’s page about its own product is useful but not neutral.' },
      {
        say: 'Four questions to ask of any source. They take a minute and catch most bad evidence.',
        board: {
          title: 'Judging a source',
          lines: ['Who wrote it, and how would they know?', 'When? Is it recent enough?', 'What is it based on: data, or opinion?', 'Does the writer gain from my believing it?'],
        },
      },
      { say: 'Come to the demonstration table. Jun has three sources on cards for the bike lane question. Let us judge them as you would for your own paper.' },
      {
        lab: {
          title: 'Judging three sources',
          at: 0,
          intro: 'Come to the demonstration table. Jun has put three source cards on it for the bike lane paper.',
          steps: [
            {
              do: 'Read card one',
              see: 'Card one: the town’s traffic safety report from last year, listing every crash on Main Street by date and type, signed by the town engineer.',
            },
            {
              do: 'Read card two',
              see: 'Card two: an anonymous post saying “everyone knows bike lanes ruin downtown shops,” with no names or numbers.',
            },
            {
              do: 'Rank the cards',
              ask: 'Which source best supports a claim about crashes on Main Street?',
              replies: ['The anonymous post', 'The town’s traffic safety report', 'Neither; sources do not matter'],
              right: 1,
              why: 'It is named, dated, specific and written by someone who would know. The post has no author, no data and no way to check it.',
            },
            {
              do: 'Handle the biased card',
              ask: 'Card three is from a bike shop’s website saying lanes boost sales. How should you use it?',
              replies: [
                'Quote it as proof',
                'Ignore it completely',
                'Use it carefully, say who wrote it, and look for a neutral source that agrees',
              ],
              right: 2,
              why: 'A bike shop may be right, but it gains if you believe it. Say where it comes from and find independent support, so a reader can trust your evidence.',
            },
          ],
          record: 'In your own words: how will you decide whether a source in your paper deserves trust?',
          after: 'That four-question habit is how analysts, reporters and lawyers check their sources. Use it every time.',
        },
      },
      { say: 'Put the objection after your reasons. State it fairly, in its strongest form, then reply. Use lesson six’s moves: restate, agree, learn, answer.' },
      { say: 'Finish with one honest line about what you do not know, and one closing sentence that returns to your claim. No new arguments in the closing.' },
      {
        check: {
          ask: 'Where should the objection and your reply go in a one-page paper?',
          replies: ['At the very start, before your claim', 'After your reasons, before the closing line', 'Nowhere; it weakens the paper', 'In a footnote only'],
          right: 1,
          why: 'Your reasons come first so the reader knows your case. Then the strongest objection and your reply test it, and the closing line returns to the claim. Hiding the objection loses trust.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why a draft should be written first and edited later, rather than both at once.',
          look: ['draft', 'edit', 'blank', 'improve', 'finish'],
          model: 'Writing and editing use different thinking. If you edit while you draft, you stall and never finish. A rough complete draft can be improved, while a perfect first paragraph and nothing else cannot. So write it ugly, then fix it.',
        },
      },
      {
        code: {
          title: 'Draft a reason paragraph',
          kind: 'write',
          prompt: 'Draft one reason paragraph (80–140 words) for your project. Start with a topic sentence stating the reason, then give evidence with a named source, including the words “For example” and “according to”.',
          starter: 'Here is some information about my topic.',
          tests: [
            { name: 'Between 80 and 140 words', words: [80, 140] },
            { name: 'Includes “for example”', uses: 'for example', flags: 'i' },
            { name: 'Names a source with “according to”', uses: 'according to', flags: 'i' },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Explains why the evidence matters (so, which means, because, therefore)', uses: '\\b(so|which means|because|therefore)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the reason as a claim, such as “Protected lanes lower collisions.”',
            'Give one example with a named source, then add a sentence that says why it supports your claim.',
          ],
          solution: 'Protected bike lanes lower collisions between bikes and cars. According to the town’s traffic safety report, most of the bike crashes on Main Street last year happened where cyclists share the lane with traffic. For example, three of the five crashes were at the block by the library, where there is no separate space for bikes. Because the report lists each crash by location and type, a reader can look up the same numbers. This means lanes would address the exact places where people are getting hurt, so the evidence supports building them first on this block.',
          review: 'Look for a topic sentence stating the reason, a named, checkable source, a specific example and a sentence connecting the evidence back to the claim.',
          after: 'That is a real reason paragraph. Do the second one the same way and your page is half done.',
        },
      },
      { say: 'Next, how to make a draft better. You will test it on a real reader, which is the most useful hour you will spend on this project.' },
    ],
    recap: [
      'Write a complete rough draft first. Editing comes later, and a bad draft can be improved.',
      'Each reason gets its own paragraph, with the reason stated first and then evidence a reader could look up.',
      'Judge sources by who wrote them, when, what they rest on and whether the writer gains from your belief.',
      'Put the objection and reply after the reasons, then close with what you do not know and a line returning to the claim.',
    ],
    words: [
      { term: 'draft', means: 'a rough, complete version meant to be improved' },
      { term: 'topic sentence', means: 'the first sentence of a paragraph, stating its main point' },
      { term: 'source', means: 'where a piece of evidence comes from' },
      { term: 'citation', means: 'a note telling the reader where evidence came from' },
    ],
    homework: {
      deed: 'Project step 2: draft your whole one-page paper',
      how: '1. Open your plan from lesson 13. 2. Find one checkable piece of evidence for each reason and write down its source (name, date, link). 3. Run each source through the four questions. 4. Write the whole draft in one sitting, about 400 words: claim, two reason paragraphs, objection and reply, what you do not know, a closing line. Do not edit yet. Save it.',
    },
  },

  // ───────────────────────────────────────────── Lesson 15
  {
    id: 'phil101-15',
    title: 'Your project, step three: test and improve it',
    minutes: 12,
    goals: [
      'Get honest feedback from a real reader and use it well',
      'Revise in passes: claim, links, words, then length',
      'Keep a short log of what changed and why',
    ],
    steps: [
      {
        say: 'You have a draft. Now it gets good. Today is about testing it on someone who is not you, and then revising with a plan.',
        board: {
          title: 'PHIL 101 · Lesson 15: Test and Improve',
          lines: ['You cannot see your own gaps', 'Three questions for a reader', 'Revise in passes', 'Keep a log of changes'],
        },
      },
      { say: 'You wrote the draft, so your brain fills every gap. You know what you meant, so you do not see what you left out. A fresh reader sees it all.' },
      { say: 'So find one real reader: a friend, a relative, a classmate. Someone who is not an expert is better than you would guess. Experts forgive gaps.' },
      {
        say: 'Do not ask “Is it good?” They will say “yes” to be kind. Ask three specific questions instead, and write down the answers without arguing.',
        board: {
          title: 'Three questions for your reader',
          lines: ['1. In one sentence, what is my claim?', '2. Where did you first stop believing me?', '3. What objection did I miss?', 'Do not defend. Just write it down.'],
        },
      },
      { say: 'Question one tests clarity. If they cannot state your claim, your claim is not clear, however sure you are. Question two finds your weakest link.' },
      { say: 'Question three finds the missing objection. A tip: when they speak, you will want to explain. Do not. Each explanation you give is a gap in the paper.' },
      {
        check: {
          ask: 'Your reader says, “I stopped believing you at paragraph two.” What is the best response?',
          replies: ['Explain what you really meant so they agree', 'Ask which sentence lost them, and write it down', 'Tell them they read it too fast', 'Ignore it; one reader proves nothing'],
          right: 1,
          why: 'That sentence is a gift: it shows where the paper loses a real reader. Explaining aloud just fills the gap in conversation, not on the page.',
        },
      },
      { say: 'Now revise in passes, one job at a time. Trying to fix everything at once makes you fix nothing. Four passes, in this order.' },
      {
        say: 'Pass one: the claim. Is it one narrow sentence at the top? Pass two: the links. Is each reason supported and does it support the claim?',
        board: {
          title: 'Four passes',
          lines: ['1. Claim: one narrow sentence, up top', '2. Links: reason → evidence → claim', '3. Words: any term used two ways? vague?', '4. Length: cut what does not serve the claim'],
        },
      },
      { say: 'Pass three: words. Hunt for words that shift meaning, and for fuzzy ones like “things” and “very.” Pass four: cut. Every sentence must earn its place.' },
      {
        say: 'Read it aloud at the end. Your ear catches clumsy sentences your eye skims over. If you can, leave it overnight before the last look.',
        board: {
          title: 'Before you call it done',
          lines: ['Read it aloud, slowly', 'Sleep on it, then look again', 'Check every number against its source', 'Reread the claim: is it still true to the page?'],
        },
      },
      {
        check: {
          ask: 'You have a long list of problems with your draft. What is the best way to start?',
          replies: ['Fix everything at once', 'Work one pass at a time: claim first, then links, then words, then length', 'Start by trimming words', 'Ask for more feedback instead'],
          right: 1,
          why: 'Each pass has one job, so you can see what you are changing. Big structural problems, such as the claim, come first, because they change everything after them.',
        },
      },
      { say: 'Come to the round table. Jun has a reader’s report on a sample paper. Let us decide what the writer should change first.' },
      {
        lab: {
          title: 'Reading a reader’s report',
          at: 1,
          intro: 'Come to the round table. Jun has a reader’s report on a sample paper about later school start times.',
          steps: [
            {
              do: 'Read the report',
              see: 'The reader writes: “Your claim was clear. I stopped believing you at the sleep study, because you never said who ran it. I also wondered about bus schedules.”',
            },
            {
              do: 'Choose the first fix',
              ask: 'Which change should the writer make first?',
              replies: [
                'Name the source of the sleep study',
                'Add a longer introduction',
                'Remove the claim and start over',
              ],
              right: 0,
              why: 'The reader named the exact spot where belief broke. Fixing a named weak link comes before adding new material.',
            },
            {
              do: 'Handle the missed objection',
              ask: 'The reader asked about bus schedules. What is the best way to use that?',
              replies: [
                'Add the objection and a reply to the paper',
                'Ignore it, since it is a small point',
                'Say the reader misunderstood',
              ],
              right: 0,
              why: 'A question a thoughtful reader asks is an objection a reader will ask again. Answering it in the paper makes the argument stronger.',
            },
            {
              do: 'Log the change',
              see: 'Jun writes in the log: “Change 1: named the source of the sleep study. Why: reader stopped believing here. Change 2: added bus-schedule objection and reply.”',
            },
          ],
          record: 'In your own words: why is a short log of changes useful?',
          after: 'A change log keeps you honest about what you fixed and why. It also becomes a story you can tell in an interview.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Who will be your reader, and what will you say to them? Write the three questions you will ask.',
          example: 'My roommate Dev. I will say, “Please read this and tell me the claim in one sentence, where you stopped believing me, and what I missed.”',
        },
      },
      {
        code: {
          title: 'Write your revision log',
          kind: 'write',
          prompt: 'Write a revision log (60–120 words) for your project. List three changes, each beginning “Change 1:”, “Change 2:” and “Change 3:”, and say why you made each, using the word “because”.',
          starter: 'I fixed some things.',
          tests: [
            { name: 'Change 1, 2 and 3 are listed', uses: 'change\\s*1[\\s\\S]*change\\s*2[\\s\\S]*change\\s*3', flags: 'i' },
            { name: 'Gives reasons with “because”', count: 'because', min: 2 },
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Mentions the reader', uses: 'reader|friend|classmate|roommate', flags: 'i' },
          ],
          hints: [
            'Think of three real edits: a claim sharpened, a source named, an objection added.',
            'For each, write “Change N:” then what you did, then “because” and the reader’s comment or your own check that led to it.',
          ],
          solution: 'Change 1: I rewrote my claim to name Main Street and a time frame, because my reader could not say it in one sentence.\nChange 2: I named the town report as the source of my crash numbers, because my reader stopped believing me at that line.\nChange 3: I added an objection about parking and a reply, because my roommate asked what shop owners would say. I also cut a paragraph of background that did not support the claim.',
          review: 'Look for three specific changes, each with a real reason that traces back to a reader or a check, not “I made it better.”',
          after: 'That log is evidence of real work. Keep it with your paper.',
        },
      },
      { say: 'Next time we finish: the last polish, sharing it, and how to name this on a résumé and in an interview.' },
    ],
    recap: [
      'You cannot see your own gaps, so test the draft on a real reader.',
      'Ask three questions: what is my claim, where did you stop believing me, and what did I miss. Do not defend.',
      'Revise in four passes: claim, links, words, then length. Read it aloud at the end.',
      'Keep a short log of changes and the reasons for them.',
    ],
    words: [
      { term: 'revision', means: 'changing a draft on purpose to make it clearer and stronger' },
      { term: 'feedback', means: 'a reader’s honest response to your work' },
      { term: 'pass', means: 'one read-through of a draft with one job in mind' },
      { term: 'change log', means: 'a short list of what you changed and why' },
    ],
    homework: {
      deed: 'Project step 3: test your draft on a reader and revise it',
      how: '1. Give your draft to one real reader (not an expert is fine) and ask: What is my claim in one sentence? Where did you first stop believing me? What objection did I miss? Write the answers down without arguing. 2. Revise in four passes: claim, links, words, length. 3. Read it aloud once. 4. Write a change log of three changes with reasons. Save both versions.',
    },
  },

  // ───────────────────────────────────────────── Lesson 16
  {
    id: 'phil101-16',
    title: 'Your project, step four: finish, share and say it',
    minutes: 12,
    goals: [
      'Finish the paper as a clean page with sources, and share it',
      'Write an honest résumé line and portfolio note about it',
      'Tell the story of the project in an interview, and pick what to learn next',
    ],
    steps: [
      {
        say: 'The last step. A project is not done when you stop. It is done when it is clean, shared and you can talk about it. That is today.',
        board: {
          title: 'PHIL 101 · Lesson 16: Finish and Show',
          lines: ['A clean one-page final', 'Sources listed', 'Share it with someone', 'Résumé line, portfolio and interview story'],
        },
      },
      { say: 'First, the final page. A clear title that states your claim or question. Your name and the date. About 400 words. Short paragraphs. A readable font.' },
      { say: 'Under it, list your sources: name, date and link or place. A reader should be able to find all your evidence. That is what makes it trustworthy.' },
      { say: 'Do one last proofreading read. Check names, numbers and links against your sources. A small error in a fact can sink a good argument.' },
      {
        say: 'Then save it as a PDF, so it looks the same on any device. Name the file clearly, such as “Main-Street-Bike-Lanes-Position-Paper.pdf”.',
        board: {
          title: 'Finish checklist',
          lines: ['Title states claim or question', 'Name and date', 'About 400 words, clear paragraphs', 'Sources listed', 'Saved as a PDF'],
        },
      },
      {
        check: {
          ask: 'Which file name will still make sense in a year?',
          replies: ['final2-new.pdf', 'Main-Street-Bike-Lanes-Position-Paper.pdf', 'stuff.pdf', 'paper.pdf'],
          right: 1,
          why: 'A descriptive name tells you and anyone you share it with what it is. Names like “final2” only make sense on the day you save them.',
        },
      },
      { say: 'Now share it. A paper nobody reads is practice. Give it to someone with a stake: the person it is about, your school, your town council, your team.' },
      { say: 'If you send it, be polite and brief. Say what you wrote in one sentence, attach the page and ask for a response. Send nothing untrue or unfair.' },
      { say: 'Whether it changes anything is not the point. The point is that you made an argument in public, and answered the other side. That is a real skill.' },
      {
        say: 'Next, how to say it. A résumé line has three parts: a strong verb, what you did and what it produced. Keep it true. Never invent numbers or results.',
        board: {
          title: 'A résumé line',
          lines: ['Verb + what you did + what came of it', '“Wrote a one-page position paper on...”', '“...tested it with a reader and revised it”', 'Only claim what is true'],
        },
      },
      { say: 'Example: “Wrote a one-page position paper on protected bike lanes, tested it with a reader, revised it and shared it with my town council.”' },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['“Changed my town’s transportation policy.”', '“Wrote and revised a position paper on bike lanes after testing it with a reader.”', '“Expert in philosophy.”', '“Did a paper.”'],
          right: 1,
          why: 'It says exactly what you did and nothing you did not. The first claims a result you do not have, the third is vague and the last says almost nothing.',
        },
      },
      { say: 'In an interview, tell it as a short story: situation, task, action, result. Keep the result honest, even if it is modest.' },
      { say: 'Your result might be: “My reader found a gap in my evidence, I fixed it, and my final paper was clearer.” That is a real, believable result.' },
      {
        say: 'And what next? PHIL 102 asks how to decide what is right. PHIL 201 builds logic and fallacies. Both would strengthen the paper you wrote.',
        board: {
          title: 'What to learn next',
          lines: ['PHIL 102 Ethics: weighing right and wrong', 'PHIL 201 Logic: validity and fallacies', 'Keep writing: one page a month', 'Read: the Stanford Encyclopedia of Philosophy'],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words what you learned from the whole project, and one thing you would do differently.',
          look: ['claim', 'evidence', 'reader', 'revise', 'objection'],
          model: 'I learned that a narrow claim, checkable evidence and a fair reply to the best objection make an argument hold up. Testing it on a reader showed gaps I could not see. Next time I would find my reader earlier, before I was attached to the draft.',
        },
      },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write a résumé line and a short interview answer (60–130 words in all) about your project. Use the labels Résumé line and Interview answer. In the answer, cover the Situation, Action and Result, and keep it true.',
          starter: 'I did a paper once.',
          tests: [
            { name: 'A Résumé line label', uses: 'r[eé]sum[eé] line', flags: 'i' },
            { name: 'An Interview answer label', uses: 'interview answer', flags: 'i' },
            { name: 'Mentions a result or what changed (result, found, fixed, revised, clearer)', uses: '\\b(result|found|fixed|revised|clearer|learned)\\b', flags: 'i' },
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
          ],
          hints: [
            'For the résumé line, start with a verb: wrote, researched, tested, revised.',
            'For the answer, say what the situation was, what you did and what the result was, even if the result is small.',
          ],
          solution: 'Résumé line: Researched and wrote a one-page position paper on protected bike lanes, tested the draft with a reader and revised it.\n\nInterview answer: I wanted to take a clear stand on a local question, so I chose bike lanes on Main Street. I drafted a page with two reasons and the strongest objection, and I asked a friend where she stopped believing me. She found a source I had not named, so I fixed it and added a reply about parking. The result was a clearer paper, and I shared it with the town council.',
          review: 'Look for a truthful résumé line that starts with a strong verb and an interview answer with situation, action and an honest result, with no invented numbers.',
          after: 'That is how you turn a homework project into evidence of your skills, truthfully.',
        },
      },
      { say: 'You have finished PHIL 101: you can build, test and fairly oppose an argument, and you made a paper to prove it. Well done.' },
    ],
    recap: [
      'A finished paper has a clear title, your name, about 400 words, listed sources and a proofread check of every fact. Save it as a PDF.',
      'Share it with someone who has a stake, politely and briefly. An argument made in public is the real exercise.',
      'A résumé line is a strong verb, what you did and what came of it, and only what is true.',
      'In an interview tell it as a short story: situation, task, action and an honest result.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'proofread', means: 'to read carefully for errors in facts, words and numbers' },
      { term: 'résumé', means: 'a one-page summary of your experience and skills' },
      { term: 'STAR story', means: 'situation, task, action, result: a way to tell what you did' },
    ],
    homework: {
      deed: 'Project step 4: finish, share and write your résumé line',
      how: '1. Produce the final page: title, your name and date, about 400 words, sources listed. 2. Proofread every fact and number against your sources. 3. Save it as a PDF with a clear file name. 4. Share it with one person who has a stake, politely, and note their reply. 5. Write one honest résumé line and a four-sentence interview story (situation, action, result). Keep everything in one folder.',
    },
  },
];

export const EXAM = [
  {
    ask: '“All birds lay eggs. A robin is a bird. So a robin lays eggs.” What is the conclusion?',
    replies: ['All birds lay eggs', 'A robin is a bird', 'Eggs are laid by birds', 'A robin lays eggs'],
    right: 3,
    why: 'The conclusion is the claim the other statements support, here introduced by “so.” The first two are premises.',
  },
  {
    ask: 'Someone argues: “This diet is good because a famous actor follows it.” What is the main problem?',
    replies: [
      'The conclusion is true',
      'The premise gives little reason to believe the conclusion',
      'There are too many premises',
      'It has no conclusion',
    ],
    right: 1,
    why: 'Being followed by a famous person says almost nothing about nutrition. A good argument needs premises that support its conclusion.',
  },
  {
    ask: 'Your friend says, “I can’t prove I’m not dreaming, so I know nothing.” Which reply is most reasonable?',
    replies: [
      'Agree: nothing can be known',
      'Ignore it, because dreams are rare',
      'Ask whether knowledge really requires absolute certainty',
      'Say he is not a real philosopher',
    ],
    right: 2,
    why: 'The skeptic assumes knowing demands certainty. Questioning that premise is the usual, productive reply. Attacking the person is no answer.',
  },
  {
    ask: 'Descartes doubted everything he could. Which claim did he find he could NOT doubt?',
    replies: [
      'That his body exists',
      'That 2 + 3 = 5',
      'That the sun will rise',
      'That he exists, because he is thinking',
    ],
    right: 3,
    why: 'Even a deceiving demon needs someone to deceive. The thinker exists, so “I think, therefore I am” survives all his doubt.',
  },
  {
    ask: 'A student guesses a lottery number, believes it strongly, and wins. Why is that not knowledge on the usual definition?',
    replies: [
      'The belief was false',
      'It was true but not justified; it was luck',
      'Lotteries are random, so nothing can be known about them',
      'He did not really believe it',
    ],
    right: 1,
    why: 'Knowledge is traditionally justified true belief. He had true belief but no good reasons, so it was luck.',
  },
  {
    ask: 'A patient’s speech is lost after damage to one brain region. Which view does that evidence most naturally support?',
    replies: [
      'Physicalism: mental abilities depend on the brain',
      'Dualism: the mind is separate from the body',
      'Skepticism about other minds',
      'Determinism',
    ],
    right: 0,
    why: 'If a mental ability disappears when a brain region is damaged, that suggests mental life depends on the brain. Dualists must give a more complicated story.',
  },
  {
    ask: 'What is the “interaction problem” for dualism?',
    replies: [
      'Brains are too complicated to study',
      'Two people can have different thoughts',
      'It is hard to explain how a non-physical mind and a physical body could affect each other',
      'Dualists cannot define consciousness',
    ],
    right: 2,
    why: 'If the mind is not physical, how does a thought move an arm, or a pinprick cause a feeling? That is the classic objection to dualism.',
  },
  {
    ask: 'After years, every plank of a ship has been replaced. What does the puzzle ask?',
    replies: [
      'How ships float',
      'Whether the ship is still the same ship, and what makes anything stay the same over time',
      'Whether carpenters are honest',
      'Whether wood is alive',
    ],
    right: 1,
    why: 'It is a puzzle about identity over time. It applies to people too, since the matter in a body turns over.',
  },
  {
    ask: 'A compatibilist says a man is free when he donates because he wants to help. What makes it free?',
    replies: [
      'Nothing caused his wish',
      'He could break the laws of physics',
      'Nobody knows his motives',
      'He acted on his own reasons and wishes, not under force',
    ],
    right: 3,
    why: 'Compatibilists say freedom is acting from your own reasons without compulsion. The wish can have causes; a knife at his throat would take freedom away.',
  },
  {
    ask: 'Most people refuse to live forever in a perfect pleasure machine. What does Nozick think that suggests?',
    replies: [
      'People are mistaken about what they want',
      'Pleasant experiences are all that matter',
      'We value more than feelings, such as doing real things and contact with reality',
      'The machine is too expensive',
    ],
    right: 2,
    why: 'If only pleasant feelings counted, the machine would be ideal. Refusing it suggests we also want real achievement, relationships and truth.',
  },
  {
    ask: '“The pool should open at 6 AM. Lap swimmers have no other time to come, and a pool should serve its swimmers.” Which is a hidden premise?',
    replies: ['The pool exists', 'Lap swimmers are the only users', 'Opening earlier would let lap swimmers come when they otherwise cannot', 'Swimming is healthy'],
    right: 2,
    why: 'The argument needs a link from “no other time” to “open at 6.” It silently assumes an early opening would actually let those swimmers come. That is the unstated step to test.',
  },
  {
    ask: '“Rent rose, so the corner shop closed, so jobs were lost, so the council should cap rent.” How many intermediate conclusions does it have?',
    replies: ['Two', 'One', 'Three', 'Four'],
    right: 0,
    why: 'Rent rising is the premise. The shop closing and jobs lost are the steps along the way. “The council should cap rent” is the main conclusion. So there are two steps.',
  },
  {
    ask: 'Ana says, “We should cut the number of weekly meetings.” Ben replies, “So you want us never to talk to each other?” What has Ben done?',
    replies: ['Made a fair restatement', 'Built a strawman of her view', 'Asked for evidence', 'Raised a hidden premise'],
    right: 1,
    why: 'Ana proposed fewer meetings. Ben swapped in a much stronger claim, that nobody should talk, and attacked that. Replacing a view with an easier one is a strawman.',
  },
  {
    ask: 'You give an objection to a plan, and the plan’s author has a strong reply. In a fair paper, what do you include?',
    replies: ['Only your objection', 'Neither, to stay neutral', 'The reply, but not the objection', 'The objection, the best reply and your verdict on whether the objection stands'],
    right: 3,
    why: 'A fair argument states the objection at full strength, gives the strongest reply and judges the result. Leaving out the reply hides how well the objection really does.',
  },
  {
    ask: 'Your manager proposes ending weekly team check-ins to save time. Which reply is the most useful?',
    replies: ['“That is a bad idea.”', '“Could we track how many blockers get raised in check-ins for two weeks, to see what we would lose?”', '“Everyone likes check-ins.”', '“I read that meetings are fine.”'],
    right: 1,
    why: 'It is specific, doable and aimed at the unstated premise, that check-ins add little. The other replies oppose without giving the manager anything to act on.',
  },
  {
    ask: 'Two coworkers disagree: one says “we must ship Friday,” the other says “the testing alone needs a week.” What kind of disagreement is it at its core?',
    replies: ['A disagreement of values', 'A disagreement of goals', 'A disagreement of fact, settled by checking the test plan', 'No disagreement'],
    right: 2,
    why: 'Both want a good release. They disagree about how long testing takes, which can be checked. Looking at the test plan settles it faster than arguing.',
  },
  {
    ask: 'Using weights of 0.6 for cost and 0.4 for quality, Option A scores 5 on cost and 2 on quality. What is its weighted total?',
    replies: ['3.8', '3.5', '4.2', '3.2'],
    right: 0,
    why: '5 × 0.6 = 3.0 and 2 × 0.4 = 0.8, which add to 3.8. Remember the weights themselves are judgments, so say how a different weighting would change the result.',
  },
  {
    ask: 'Which is the best question for a one-page position paper?',
    replies: ['Is truth important?', 'Is the sun a star?', 'What is the nature of existence?', 'Should our school keep its late-bus service?'],
    right: 3,
    why: 'It is debatable, real, learnable and small enough for a page. The others are too abstract, settled or too large.',
  },
  {
    ask: 'You finish a draft. What is the most useful thing to ask a first reader?',
    replies: ['“Is it good?”', '“In one sentence, what is my claim, and where did you first stop believing me?”', '“Do you agree with me?”', '“Can you fix my spelling?”'],
    right: 1,
    why: 'These questions test whether the claim is clear and reveal the weakest link. “Is it good?” invites a polite yes and tells you nothing.',
  },
  {
    ask: 'Which résumé line about your position paper is honest and strong?',
    replies: ['“Changed city policy on bike lanes.”', '“Philosophy expert.”', '“Wrote a position paper.”', '“Wrote and revised a one-page position paper on bike lanes after testing it with a reader.”'],
    right: 3,
    why: 'It says exactly what you did, with a strong verb, and claims no result you did not get. The first invents an outcome, the second is vague and the third says very little.',
  },
];
