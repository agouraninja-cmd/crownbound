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
];
