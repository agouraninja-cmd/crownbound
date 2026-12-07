// PSY 302 — Cognitive Psychology. Professor Anneliese Sjoberg, the Observation Lab
// (the Agora, Highstrand Commons). How the mind takes in, stores and uses
// information: attention and perception, the making and losing of memories,
// language, reasoning and decisions, and the predictable errors in judgment.
// Its stations: 0 the demonstration table (headphones, a gaze-and-count film,
// garden-path sentences), 1 the one-way glass (Tomas), 2 the testing table
// (Dana: a word list, the four-card puzzle). PSY 101 gave the memory stores, the
// Stroop card and retrieval practice in brief; this class goes into how they work.
// PSY 202 (social) owns attribution and group biases; here the biases are the
// ones in a single mind's judgment. The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy302-1',
    title: 'Attention and perception',
    minutes: 13,
    goals: [
      'Explain why attention is limited and how it filters what you notice',
      'Describe inattentional blindness and the real cost of multitasking',
      'Say how the brain builds a percept from the senses and from expectation',
    ],
    steps: [
      {
        say: 'Welcome to Cognitive Psychology. This class asks how a mind takes in the world, keeps it and uses it. We begin at the door: what gets in.',
        board: {
          title: 'PSY 302 · Lesson 1: Attention and perception',
          lines: [
            'Attention is a limited spotlight',
            'What it misses, and why',
            'Why multitasking costs you',
            'Perception: the brain builds what you see',
          ],
        },
      },
      { say: 'Right now your senses take in far more than you can use. Your clothes on your skin, a hum in the room. Until I said it, you did not notice them.' },
      {
        say: 'Attention is how the mind picks. In 1953 Colin Cherry used headphones: a different message in each ear, and the listener repeats one.',
        board: {
          title: 'Selective attention',
          lines: [
            'Cocktail party effect: you follow one voice in a crowd',
            'Dichotic listening: a different message in each ear',
            'Shadowing: repeat aloud the message in one ear',
            'Result: you know the other ear’s voice and pitch,',
            'but almost nothing of what it said',
          ],
        },
      },
      { say: 'Listeners could say if the ignored voice was male or female, but not its words. Physical features pass the filter. Meaning mostly does not.' },
      { say: 'But not always. Some people do catch their own name in the ear they were ignoring. Important signals can break through. That fact shaped the theories.' },
      {
        say: 'Broadbent proposed a filter early on, before meaning. Treisman then showed it is a volume dial that turns the unattended message down, not off.',
        board: {
          title: 'Two ideas about the filter',
          lines: [
            'Broadbent (1958): a filter blocks the unattended message',
            'Treisman (1960s): the unattended message is turned down',
            'Your name, or a warning word, still has a low threshold',
            'and can break through the volume dial',
          ],
        },
      },
      {
        check: {
          ask: 'You are deep in a book at a noisy cafe. Someone across the room says your name, and you look up. Which idea fits best?',
          replies: [
            'The unattended speech was fully blocked, so you were lucky',
            'Important words, like your name, can break through an attenuated signal',
            'You were really paying attention to the speaker all along',
            'Names are stored in a different ear',
          ],
          right: 1,
          why: 'Treisman’s idea says ignored speech is turned down, not off, and personally important words have a low threshold, so they can still get through.',
        },
      },
      { say: 'Attention also has a cost the other way: what you do not attend to may not be seen at all, even when it is right in front of you.' },
      {
        say: 'In 1999 Daniel Simons and Christopher Chabris asked people to count basketball passes in a film. A person in a gorilla suit walked through the middle.',
        board: {
          title: 'Inattentional blindness',
          lines: [
            'Task: count passes by the team in white',
            'A gorilla walks through, thumps its chest, leaves',
            'About half of viewers never saw it',
            'You miss what you are not attending to',
            'Not poor eyesight: a limit of attention',
          ],
        },
      },
      { say: 'Nobody is immune to it. Change blindness is its cousin: a big change goes unseen if it happens during a blink or a film cut.' },
      { say: 'That matters. Drivers can look straight at a cyclist and not see them if attention is elsewhere. Looking is not the same as seeing.' },
      {
        say: 'So can you do two things at once? Mostly you cannot. What feels like doing both is switching, and each switch costs time and accuracy.',
        board: {
          title: 'Multitasking',
          lines: [
            'Two demanding tasks compete for the same attention',
            'Switching costs time, and you often make more errors',
            'Phone use while driving: hand-held OR hands-free',
            'raises crash risk; the talking, not the hands, is the cost',
            'Easy, automatic tasks combine more easily (walking + talking)',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says hands-free calls are safe because her eyes stay on the road. What do studies of attention suggest?',
          replies: [
            'She is right: only looking away matters',
            'Hands-free calls help her drive better',
            'The conversation still takes attention, so driving can suffer even with eyes on the road',
            'Only text messages affect attention',
          ],
          right: 2,
          why: 'Attention is limited, not just vision. A call takes some of it, so reaction and awareness drop, which is why many places restrict hand-held phones but the risk does not vanish with hands-free.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Two ears and a gorilla',
          at: 0,
          intro: 'Come to the demonstration table. Put on the headphones, and then we will watch a short film. Pay close attention to what you notice.',
          steps: [
            {
              do: 'Put on the headphones',
              see: 'A story plays in your left ear and a different one in your right. You are told to repeat the left story out loud, word for word. It takes steady effort.',
            },
            {
              do: 'Repeat the left story for a minute',
              see: 'Afterward you are asked about the right ear. You can say a woman was speaking, in a higher voice. You cannot say a word of what she said.',
            },
            {
              do: 'Judge what got through',
              ask: 'Why could you report the voice but not the words?',
              replies: [
                'Physical features pass the filter; meaning mostly does not',
                'The right ear is weaker than the left',
                'You were not listening at all',
              ],
              right: 0,
              why: 'Attention filters first on physical features such as pitch and location. Meaning is mostly lost from the ignored channel, though a loud or important word can still break in.',
            },
            {
              do: 'Count the passes in the film',
              see: 'You count the white team’s passes: 15. Pleased, you are asked, "Did you see the gorilla?" You watch again. It walks right across the middle, in plain view.',
            },
            {
              do: 'Explain what happened',
              ask: 'You looked right at the gorilla and did not see it. What explains that?',
              replies: [
                'Your eyes were closed',
                'Inattentional blindness: attention was on the counting',
                'The gorilla was not on screen',
              ],
              right: 1,
              why: 'The picture fell on your eyes, but attention was on the counting, so it never became part of what you were aware of. That is inattentional blindness.',
            },
          ],
          record: 'In your own words: what is one place in daily life where you could miss something in plain view?',
          after: 'Attention is a spotlight, not a floodlight. Where it points decides what you see.',
        },
      },
      { say: 'Now perception. Attention picks, and perception builds. What you see is not a photograph. The brain makes a best guess from clues.' },
      {
        say: 'Two forces work together. Bottom-up processing starts with the raw input. Top-down processing brings what you know and expect.',
        board: {
          title: 'Building a percept',
          lines: [
            'Bottom-up: starts from the senses (edges, tones)',
            'Top-down: starts from knowledge and expectation',
            'The same shape reads as "B" between A and C,',
            'and as "13" between 12 and 14',
            'Context decides what you see',
          ],
        },
      },
      { say: 'The Gestalt psychologists listed rules for grouping: things that are close, alike or enclosed look like one. Your brain finds wholes first.' },
      {
        solve: {
          title: 'Looking away at speed',
          prompt: 'A driver is going 60 miles per hour, which is 88 feet per second. She looks at her phone for 5 seconds. How many feet does the car travel in that time?',
          answer: 440,
          unit: 'feet',
          hints: [
            'Distance = speed × time. Her speed is 88 feet each second.',
            'Multiply 88 by 5.',
          ],
          solution: '60 mph = 88 ft/s. In 5 seconds the car covers 88 × 5 = 440 feet, longer than a football field with its end zones (360 feet), with no one watching the road.',
          after: 'Four hundred forty feet. Attention has costs measured in distance.',
        },
      },
      {
        note: {
          prompt: 'Think of a time you missed something obvious because your attention was elsewhere. What was it, and what were you attending to?',
          example: 'I walked past my professor in the hallway while I was reading my phone. My attention was on a text, so I did not register her at all.',
        },
      },
    ],
    recap: [
      'Attention is a limited, selective spotlight. Ignored speech is turned down, not off, so important words like your name can break through.',
      'Inattentional blindness: what you do not attend to can pass through plain view unnoticed, even something as large as a gorilla.',
      'Multitasking is mostly switching, and each switch costs time and accuracy. A hands-free call still takes attention.',
      'Perception combines bottom-up input with top-down expectation, so context changes what you see.',
    ],
    words: [
      { term: 'selective attention', means: 'focusing on one thing while filtering out others' },
      { term: 'cocktail party effect', means: 'following one voice among many, yet noticing your own name' },
      { term: 'inattentional blindness', means: 'missing something in plain view because attention is elsewhere' },
      { term: 'change blindness', means: 'failing to notice a big change in a scene' },
      { term: 'bottom-up processing', means: 'perception built from the raw sensory input' },
      { term: 'top-down processing', means: 'perception shaped by knowledge and expectation' },
      { term: 'Gestalt principles', means: 'rules by which the mind groups parts into wholes' },
    ],
    homework: {
      deed: 'Run a selective attention test on a friend',
      how: 'Search for the "selective attention test" video by Daniel Simons (the basketball passes). Before showing it, tell a friend to count the passes by the team in white. Afterward ask what else they noticed. Note whether they saw the gorilla, then rewatch together. Write three sentences on what it showed you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy302-2',
    title: 'How memory is stored and lost',
    minutes: 14,
    goals: [
      'Describe working memory and the limits of what it can hold',
      'Explain encoding, retrieval cues and why we forget',
      'Show that memory is rebuilt, and how a false memory can form',
    ],
    steps: [
      {
        say: 'Last time, how things get in. Now, how they stay, and how they go. Memory is not a recording. It is more like a story you retell each time.',
        board: {
          title: 'PSY 302 · Lesson 2: Memory',
          lines: [
            'Working memory and its small capacity',
            'Encoding: how well it goes in',
            'Forgetting: decay, interference, missing cues',
            'Reconstruction and false memory',
          ],
        },
      },
      { say: 'In 101 you met three stores: sensory, short-term and long-term. Today we look closer at the middle one, which we now call working memory.' },
      {
        say: 'Working memory is a workbench, not just a shelf. You hold information and also use it, to do a sum or follow a sentence. Baddeley split it into parts.',
        board: {
          title: 'Working memory (Baddeley)',
          lines: [
            'Phonological loop: the inner voice (words, numbers)',
            'Visuospatial sketchpad: images and layout',
            'Central executive: directs attention among them',
            'Episodic buffer: ties it together with long-term memory',
            'Capacity: about four chunks, held only briefly',
          ],
        },
      },
      { say: 'You may have heard "seven plus or minus two," from George Miller in 1956. Later work, by Nelson Cowan and others, put it nearer four chunks.' },
      { say: 'A chunk is a meaningful unit. The letters F B I C I A are six items, but "FBI CIA" is two. Chunking is how experts hold so much.' },
      {
        solve: {
          title: 'Chunking a number',
          prompt: 'A student tries to remember 149217762001, twelve digits. She groups it as three years: 1492, 1776 and 2001. How many chunks is she holding?',
          answer: 3,
          hints: [
            'A chunk is one meaningful unit. Each year is one unit.',
            'Count the years she grouped.',
          ],
          solution: 'Twelve separate digits would overload working memory, which holds about four chunks. As three familiar years, it is just 3 chunks, well within the limit.',
          after: 'Three chunks instead of twelve. Meaning is memory’s best friend.',
        },
      },
      {
        say: 'Now encoding, how information goes in. Craik and Lockhart argued that deeper, meaning-based processing builds stronger memories.',
        board: {
          title: 'Levels of processing',
          lines: [
            'Shallow: how a word looks ("is it in capitals?")',
            'Medium: how it sounds ("does it rhyme with chair?")',
            'Deep: what it means ("would it fit in a sentence?")',
            'Deeper encoding gives better recall later',
            'Tie new facts to what you already know',
          ],
        },
      },
      {
        check: {
          ask: 'One student highlights a page in yellow. Another writes her own example of each idea. Who likely remembers more, and why?',
          replies: [
            'The highlighter, since it marks the main words',
            'The writer, since producing an example is meaning-based and deeper',
            'Neither, since memory does not depend on method',
            'The highlighter, since color helps recall',
          ],
          right: 1,
          why: 'Thinking about meaning and making your own example is deep processing. Highlighting can feel productive but often involves only shallow attention to how the page looks.',
        },
      },
      { say: 'Getting it back out matters just as much. Retrieval works best when the cue at recall matches the cue at study. This is encoding specificity.' },
      { say: 'Ever walk into a room and forget why you came? Going back to where you started often brings it back. The place was a cue.' },
      {
        say: 'Now forgetting. Ebbinghaus tracked his own memory in the 1880s with nonsense syllables. Loss was fast at first, then slowed. Remember the shape.',
        board: {
          title: 'Why we forget',
          lines: [
            'Forgetting curve: steep drop first, then a slow tail',
            'Decay: traces fade with time and disuse (partly)',
            'Interference: old learning blocks new, or new blocks old',
            'Retrieval failure: it is stored, but the cue is missing',
            'Spacing study over days beats cramming once',
          ],
        },
      },
      { say: 'Many "lost" memories are not gone. They are there but cannot be reached. That is why a smell or a song can bring back a day you thought was gone.' },
      {
        check: {
          ask: 'After moving house, a woman keeps writing her old address on forms, though she has typed the new one many times. Which idea fits best?',
          replies: [
            'Decay, since the new address faded',
            'Retrieval cue mismatch with no memory stored',
            'Proactive interference: the old, well-learned address intrudes on the new',
            'Change blindness',
          ],
          right: 2,
          why: 'Proactive interference means old learning gets in the way of new. Her old address was practiced for years, so it often wins over the new one even though both are stored.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The word that was never there',
          at: 2,
          intro: 'Come over to the testing table. Dana will hear a list of words and then recall it. Watch what she gets wrong, and why.',
          steps: [
            {
              do: 'Read Dana a list of 15 words',
              see: 'You read, one every two seconds: bed, rest, awake, tired, dream, wake, snooze, blanket, doze, slumber, snore, nap, peace, yawn, drowsy. Then you ask Dana to write down every word she remembers.',
            },
            {
              do: 'Read what Dana wrote',
              see: 'She wrote 9 words, including "sleep." The word "sleep" was never on the list. She is sure she heard it, and says it was near the start.',
            },
            {
              do: 'Explain the extra word',
              ask: 'Why did Dana "remember" a word that was not there?',
              replies: [
                'She was lying',
                'Her mind filled in the theme: all the words point to "sleep," so the idea felt familiar',
                'The word was spoken too quietly to hear',
              ],
              right: 1,
              why: 'Each word pointed to sleep, so the idea was activated again and again. Dana’s mind rebuilt the list from its meaning and added the central word, as Roediger and McDermott found.',
            },
            {
              do: 'Check the order of her recall',
              see: 'Dana’s list starts with "bed" and "rest" and ends with "yawn" and "drowsy." The middle ones, such as "blanket" and "doze," are missing. This is the serial position effect.',
            },
            {
              do: 'Explain her best and worst words',
              ask: 'Why are the first and last words recalled best?',
              replies: [
                'Early words were rehearsed; late words are still in working memory',
                'Words in the middle are less important',
                'Short words are always easier',
              ],
              right: 0,
              why: 'The early words get more rehearsal, so they enter long-term memory. The last words are still held in working memory when recall starts. The middle gets neither advantage.',
            },
          ],
          record: 'In your own words: what does Dana’s false word tell you about how memory works?',
          after: 'Memory is built, not played back. Even honest, confident memories can contain things that never happened.',
        },
      },
      {
        say: 'More proof. Elizabeth Loftus showed films of car crashes. People asked how fast the cars were going when they "smashed" guessed higher than for "hit."',
        board: {
          title: 'Memory is rebuilt',
          lines: [
            'Bartlett (1932): retold stories shift and shorten',
            'Loftus & Palmer (1974): "smashed" vs "hit" changed estimates',
            'Misinformation after the event can alter the memory',
            'Flashbulb memories feel vivid, but details still change',
            'Confidence is not accuracy',
          ],
        },
      },
      { say: 'That matters for witnesses. A leading question or another witness’s story can reshape what someone sincerely remembers. Sincere is not correct.' },
      {
        explain: {
          ask: 'In your own words: why can a person be completely confident in a memory that is wrong?',
          look: ['rebuilt', 'reconstruct', 'feel', 'vivid', 'confidence', 'accuracy'],
          model: 'Memory is rebuilt each time we recall it, filling gaps with what makes sense. A rebuilt memory can feel just as vivid and sure as a true one, so confidence is not a good sign of accuracy.',
        },
      },
    ],
    recap: [
      'Working memory is a small workbench holding about four chunks, briefly. Chunking packs more meaning into each slot.',
      'Deeper, meaning-based encoding gives stronger memories, and recall is best when cues at recall match cues at study.',
      'Forgetting comes from decay, interference and missing cues. The loss is steepest early, which is why spaced review works.',
      'Memory is reconstructed, so false memories happen. Confidence is not accuracy.',
    ],
    words: [
      { term: 'working memory', means: 'the small workbench that holds and uses information briefly' },
      { term: 'chunking', means: 'grouping items into meaningful units to hold more' },
      { term: 'levels of processing', means: 'the idea that deeper, meaning-based encoding lasts longer' },
      { term: 'encoding specificity', means: 'recall works best when cues match those at learning' },
      { term: 'proactive interference', means: 'old learning getting in the way of new' },
      { term: 'serial position effect', means: 'best recall for the first and last items in a list' },
      { term: 'false memory', means: 'a vivid memory of something that did not happen' },
    ],
    homework: {
      deed: 'Test your own recall, now and tomorrow',
      how: 'Write 15 unrelated words, read them aloud once, then wait 10 minutes (do something else) and write all you can. Note which positions you got and whether you added any intruders. Do it again the next day without looking and compare. Write one sentence about what you lost first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy302-3',
    title: 'Language, reasoning and decisions',
    minutes: 14,
    goals: [
      'Name the levels of language and explain how a sentence is understood',
      'Tell deduction from induction, and spot a common logic error',
      'Compute an expected value and explain framing and loss aversion',
    ],
    steps: [
      {
        say: 'You have a spotlight and a memory. Now what the mind does with them: it understands, it reasons, it chooses, all day, without noticing.',
        board: {
          title: 'PSY 302 · Lesson 3: Language, reasoning, decisions',
          lines: [
            'Understanding a sentence',
            'Logic and where it goes wrong',
            'Choosing: expected value',
            'Framing, loss aversion, two modes of thought',
          ],
        },
      },
      {
        say: 'Language first. Linguists describe it in levels. Each level builds on the one below, and a sentence you understand in an instant uses all of them.',
        board: {
          title: 'Levels of language',
          lines: [
            'Phoneme: a sound that changes meaning (b vs p)',
            'Morpheme: smallest unit of meaning (un-break-able = 3)',
            'Syntax: the rules for word order',
            'Semantics: what the words mean',
            'Pragmatics: what is meant ("Can you pass the salt?")',
          ],
        },
      },
      { say: 'Notice that "Can you pass the salt?" is a request, not a question about your arm. Understanding speech is far more than looking up words.' },
      { say: 'We also guess as we go. We do not wait for the end of a sentence. We build a meaning from the first words, and sometimes we guess wrong.' },
      {
        say: 'Those are garden-path sentences. They lead you down one path, then force you back. Try reading each one slowly, once.',
        board: {
          title: 'Garden-path sentences',
          lines: [
            'The old man the boats.',
            'The horse raced past the barn fell.',
            'Fix: "old" is a noun (the old); "man" is a verb',
            'Fix: the horse that was raced past the barn fell',
            'Lesson: the mind commits to a reading early',
          ],
        },
      },
      {
        check: {
          ask: 'The word "unbreakable" has how many morphemes?',
          replies: ['One', 'Two', 'Four', 'Three'],
          right: 3,
          why: 'Un- (not), break (the root) and -able (can be): three smallest units of meaning. Morphemes are about meaning; syllables (un-break-a-ble, four here) are about sound.',
        },
      },
      { say: 'Next, reasoning. Deduction goes from rules to a certain conclusion. All birds have feathers, a robin is a bird, so a robin has feathers.' },
      { say: 'Induction goes from cases to a likely rule. Ten white swans, so swans are white. It is useful but never certain: Australia has black swans.' },
      { say: 'People often fail at plain logic. The classic proof is a card puzzle by Peter Wason. Dana will try it at the testing table in a moment.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The four-card puzzle',
          at: 2,
          intro: 'Come to the testing table. Dana has four cards and a rule. Her job is to check whether the rule is true.',
          steps: [
            {
              do: 'Read the rule',
              see: 'Four cards lie face up: E, K, 4 and 7. Each has a letter on one side and a number on the other. The rule: "If a card has a vowel on one side, it has an even number on the other."',
            },
            {
              do: 'Choose the cards to turn',
              ask: 'Which cards must be turned over to test the rule?',
              replies: ['E and 4', 'E and 7', 'E only', 'All four'],
              right: 1,
              why: 'E must be checked, since a vowel needs an even number. 7 must be checked, since an odd number must not hide a vowel. 4 cannot break the rule, whatever is on its back, and K is no vowel.',
            },
            {
              do: 'Watch what Dana picks',
              see: 'Dana turns E and 4, the most common choice. Under 4 she finds a vowel and says, "See? It works." Under E, an even number. She thinks the rule is confirmed, but she never checked the 7.',
            },
            {
              do: 'Try the same logic with a drinking rule',
              see: 'Four cards: beer, cola, age 25, age 16. The rule: "If someone drinks beer, they must be 21 or older." Dana turns beer and age 16 at once, which is the right pair, as with E and 7.',
            },
            {
              do: 'Explain the difference',
              ask: 'Why do people find the drinking rule far easier than the same logic with letters?',
              replies: [
                'Familiar, real-world rules make the logic easier to see',
                'Beer is more interesting than vowels',
                'The drinking version has fewer cards',
              ],
              right: 0,
              why: 'The structure is identical. A rule with a social meaning, such as who may drink, helps us see which cases could break it. Abstract symbols give us no such help, so we look for confirming cases.',
            },
          ],
          record: 'In your own words: what should you look for when you test a rule?',
          after: 'To test a rule, look for the case that could break it, not the case that agrees with it.',
        },
      },
      { say: 'Now decisions. An economist’s rational chooser weighs each option by how likely it is and how much it is worth. That product is expected value.' },
      {
        say: 'Expected value is the average result if you could repeat a choice many times. Multiply each outcome by its probability and add.',
        board: {
          title: 'Expected value (EV)',
          lines: [
            'EV = sum of (probability × value) over outcomes',
            'Gamble: 50% chance of $100, 50% chance of $0',
            'EV = 0.5 × 100 + 0.5 × 0 = $50',
            'A sure $50 has the same EV, yet most people',
            'prefer the sure $50 (risk aversion)',
          ],
        },
      },
      {
        solve: {
          title: 'The expected value of a gamble',
          prompt: 'Option A is a sure $50. Option B is a 50 percent chance of winning $120 and a 50 percent chance of winning nothing. What is the expected value of Option B, in dollars?',
          answer: 60,
          unit: 'dollars',
          hints: [
            'Multiply each outcome by its probability: 0.5 × 120 and 0.5 × 0.',
            'Add them together.',
          ],
          solution: 'EV of B = 0.5 × 120 + 0.5 × 0 = 60 + 0 = $60. That beats the sure $50 on average. Many people still take the sure thing, because a certain gain feels safer than a gamble.',
          after: 'Sixty dollars on average. Still, plenty of people would take the sure fifty.',
        },
      },
      {
        say: 'Kahneman and Tversky found that people do not follow the math. A loss weighs more than an equal gain, by roughly two to one. That is loss aversion.',
        board: {
          title: 'How people really choose',
          lines: [
            'Loss aversion: losing $10 hurts more than gaining $10 helps',
            'Framing: the same facts, said two ways, change choices',
            '"90% survive" feels better than "10% die"',
            'Two modes: fast, automatic (System 1)',
            'and slow, effortful (System 2)',
          ],
        },
      },
      {
        check: {
          ask: 'Store A lists $50 and takes $5 off for cash. Store B lists $45 and adds $5 for cards. Prices are identical. Why might B feel worse?',
          replies: [
            'The surcharge is larger in dollars',
            'It is framed as a loss, and losses weigh more than equal gains',
            'People cannot add',
            'System 2 only reads discounts',
          ],
          right: 1,
          why: 'The numbers are the same, but a surcharge frames the $5 as a loss and a discount as a gain. Because of loss aversion, the loss frame is felt more strongly.',
        },
      },
      { say: 'Kahneman calls the modes System 1, quick and automatic, and System 2, slow and careful. Next lesson is mostly System 1 making quiet mistakes.' },
      {
        note: {
          prompt: 'Write an example of a decision you made recently where the way it was framed, as a loss or a gain, may have changed your choice.',
          example: 'I shrugged at a "cash discount" on one site but grumbled at a "card fee" on another, though the totals were the same.',
        },
      },
    ],
    recap: [
      'Language has levels: phonemes, morphemes, syntax, semantics and pragmatics. We guess meaning as we hear, which is why garden-path sentences trip us.',
      'Deduction gives certain conclusions from rules. Induction gives likely rules from cases and is never certain.',
      'In the four-card puzzle, test a rule by looking for cases that could break it. People look for confirming cases.',
      'Expected value is the sum of probability times value. Real choices show loss aversion and framing.',
    ],
    words: [
      { term: 'morpheme', means: 'the smallest unit of meaning in a word' },
      { term: 'syntax', means: 'the rules for ordering words in a sentence' },
      { term: 'pragmatics', means: 'what a speaker means beyond the literal words' },
      { term: 'garden-path sentence', means: 'a sentence that leads you to a wrong reading, then forces a rethink' },
      { term: 'deduction', means: 'reasoning from rules to a certain conclusion' },
      { term: 'induction', means: 'reasoning from cases to a likely rule' },
      { term: 'expected value', means: 'the average result: the sum of probability times value' },
      { term: 'loss aversion', means: 'feeling a loss more strongly than an equal gain' },
    ],
    homework: {
      deed: 'Try the four-card puzzle on three people',
      how: 'Draw four cards showing E, K, 4 and 7, and state the rule: "If a card has a vowel on one side, it has an even number on the other." Ask three people which cards they would turn to test it. Keep a tally of their picks. Then try the drinking-age version with another friend and compare.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy302-4',
    title: 'Biases, mistakes and better thinking',
    minutes: 14,
    goals: [
      'Name the main shortcuts in judgment and the errors they cause',
      'Use natural frequencies to reason about base rates',
      'Pick a practical way to guard against a bias, and design a study of one',
    ],
    steps: [
      {
        say: 'Last lesson: a fast mode and a slow one. Today, the fast mode’s shortcuts. They usually work, and sometimes they fail the same way every time.',
        board: {
          title: 'PSY 302 · Lesson 4: Biases',
          lines: [
            'Heuristics: quick rules of thumb',
            'Availability, representativeness, anchoring',
            'Confirmation, overconfidence, hindsight',
            'Habits that help, and a study to test one',
          ],
        },
      },
      { say: 'A heuristic is a rule of thumb: quick, cheap and often right. A bias is what you get when the rule is used where it does not fit.' },
      {
        say: 'Tversky and Kahneman named three in 1974. We judge likelihood by how easily examples come to mind, by fit to a picture, or from a starting number.',
        board: {
          title: 'Three classic heuristics',
          lines: [
            'Availability: judge by how easily examples come to mind',
            'Representativeness: judge by how well it fits a stereotype',
            'Anchoring: stick close to a number you were given',
            'Each often works, and each has predictable misses',
          ],
        },
      },
      { say: 'Availability: after a plane crash makes the news, people fear flying more, though driving is riskier. Vivid stories feel like frequency.' },
      { say: 'Anchoring: ask one group if Chicago has over 500,000 people, another if over five million, then ask both to guess. Guesses follow the first number.' },
      {
        check: {
          ask: 'A shopper sees a jacket marked "Was $300, now $120" and feels she got a bargain. Which bias is at work most directly?',
          replies: [
            'Hindsight bias',
            'Anchoring: the $300 sets the reference for what it "should" cost',
            'Confirmation bias',
            'Representativeness',
          ],
          right: 1,
          why: 'The $300 acts as an anchor. A $120 jacket seems a deal because it is judged against that high number, not against what the shopper would pay for it on its own.',
        },
      },
      { say: 'Representativeness trips us on base rates. We look at how well a case fits and ignore how common the category is. That is the base rate fallacy.' },
      {
        say: 'Here is the standard way to repair it: use counts, not percentages. Picture 1,000 people and count them.',
        board: {
          title: 'Base rates, with counts',
          lines: [
            '1,000 people. 1% have a condition: 10 people',
            'A test finds 90% of them: 9 positives',
            'The 990 healthy: 9% false alarms is about 89',
            'Total positives: 9 + 89 = 98',
            'Real chance given a positive: 9 ÷ 98, about 9%',
          ],
        },
      },
      { say: 'Many people guess about 90 percent. The truth is about 9. The condition is rare, so false alarms from the many healthy outnumber real cases.' },
      {
        solve: {
          title: 'A positive result, by counts',
          prompt: 'In 1,000 people, 10 have a rare condition. The test catches 9 of those 10. It also wrongly flags 89 of the 990 healthy people. Of everyone flagged, about what percent really have it?',
          answer: 9,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Total flagged = true positives plus false positives = 9 + 89.',
            'Divide the true positives, 9, by that total of 98, and turn it into a percent.',
          ],
          solution: 'Flagged = 9 + 89 = 98. Real cases among them = 9. 9 ÷ 98 = 0.092, about 9 percent. A positive from a test of a rare condition is often a false alarm.',
          after: 'About nine percent. That is why doctors often confirm a positive with a second test.',
        },
      },
      {
        say: 'Next, three biases about how we handle evidence. They feed each other.',
        board: {
          title: 'Biases in handling evidence',
          lines: [
            'Confirmation: seek and favor what agrees with you',
            'Overconfidence: feeling surer than your accuracy earns',
            'Hindsight: "I knew it all along," after learning the result',
            'Each protects the ego, and each hides your errors',
          ],
        },
      },
      { say: 'Confirmation bias is the four-card puzzle again: we seek what agrees. Overconfidence is why most people rate their driving above average.' },
      {
        check: {
          ask: 'After an election, a man says, "I could see this coming all along." Before it, he told friends he thought it was a toss-up. Which bias is this?',
          replies: [
            'Overconfidence only',
            'Anchoring',
            'Availability',
            'Hindsight bias',
          ],
          right: 3,
          why: 'Hindsight bias is believing, after the result is known, that you predicted it. His own earlier words show he did not.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'So can we think better? A little, if we plan for our own errors. Knowing about a bias is not enough. You need a habit that catches it.',
        board: {
          title: 'Habits that help',
          lines: [
            'Consider the opposite: list reasons you could be wrong',
            'Take the outside view: what happens to most cases like this?',
            'Use counts and base rates, not feelings',
            'Pre-mortem: imagine it failed, then ask why',
            'Write your prediction down, and check it later',
          ],
        },
      },
      { say: 'These work because they call in System 2 just when System 1 is likely to err. A written prediction cannot be quietly rewritten by hindsight.' },
      {
        code: {
          title: 'Design a study of a thinking task',
          kind: 'write',
          prompt: 'Design a small study to test whether "consider the opposite" reduces anchoring. Say who is compared, what each group is asked, what you measure and how you assign people.',
          starter: 'I think thinking about the opposite helps.',
          tests: [
            { name: 'A real description (four to eight sentences)', sentences: [4, 8] },
            { name: 'Names the anchor or estimate task', uses: '\\b(anchor|anchors|estimate|estimates|guess)\\b', flags: 'i' },
            { name: 'Uses random assignment', uses: '\\brandom(ly)?\\b', flags: 'i' },
            { name: 'Compares two groups', uses: '\\b(group|groups|condition|conditions)\\b', flags: 'i' },
            { name: 'Says what is measured (the estimates, or the gap between them)', uses: '\\b(measure|measured|compare|compared|difference|gap)\\b', flags: 'i' },
            { name: 'Does not say "prove"', lacks: '\\bprove[sd]?\\b', flags: 'i' },
          ],
          hints: [
            'Start with who: 80 students, assigned by chance to a control group or a consider-the-opposite group.',
            'Give both groups the same high or low anchor number and ask them to estimate a fact, such as a city’s population.',
            'Say what you measure: how far each group’s estimates move toward the anchor. Predict which group will be closer to the truth.',
          ],
          solution: 'I will recruit 80 students and randomly assign 40 to a control group and 40 to a consider-the-opposite group. All will first see the number 5,000,000 and then estimate the population of Chicago. The control group will simply answer. The other group will first write two reasons the anchor might be wrong. I will measure each person’s estimate and compare the average gap from the true value. I predict the second group’s estimates will sit closer to the truth.',
          review: 'Look for random assignment, a control, the same anchor for all, a clear measure and a prediction. Praise a specific definition of the measure. The one thing to improve is usually a missing comparison group or no stated measure.',
          after: 'That is a real design: random groups, one change, one measure. A lab could run it tomorrow.',
        },
      },
      {
        explain: {
          ask: 'Pick one bias from today and explain, in your own words, a habit you could use to catch it.',
          look: ['bias', 'habit', 'opposite', 'base rate', 'write', 'check'],
          model: 'Overconfidence: I tend to feel sure of my predictions. The habit is to write down my prediction and how sure I am, then check it later. Seeing my real hit rate on paper makes me more honest about how sure I should be.',
        },
      },
    ],
    recap: [
      'A heuristic is a quick rule that usually works; a bias is its predictable miss. The big three are availability, representativeness and anchoring.',
      'Base rates matter: picture 1,000 people and count. A positive on a rare condition is often a false alarm.',
      'Confirmation, overconfidence and hindsight bias distort how we handle evidence and hide our own errors.',
      'Knowing a bias is not enough. Habits such as considering the opposite, the outside view and written predictions catch it.',
    ],
    words: [
      { term: 'heuristic', means: 'a quick rule of thumb for judgment' },
      { term: 'availability heuristic', means: 'judging likelihood by how easily examples come to mind' },
      { term: 'anchoring', means: 'staying close to a starting number' },
      { term: 'base rate', means: 'how common something is in the whole group' },
      { term: 'confirmation bias', means: 'favoring evidence that agrees with what you believe' },
      { term: 'overconfidence', means: 'feeling surer than your accuracy deserves' },
      { term: 'hindsight bias', means: 'believing you knew the outcome all along' },
      { term: 'pre-mortem', means: 'imagining a plan has failed to find why before you start' },
    ],
    homework: {
      deed: 'Run the anchoring experiment on six people',
      how: 'Ask three friends: "Is Chicago’s population more or less than 500,000? What is your guess?" Ask three others: "More or less than 5 million? What is your guess?" Write down all six guesses and compare the two groups’ averages. Note that six is far too few to prove anything. Say how you would run it properly.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'psy302-5',
    title: 'Attention traps, found and fixed',
    minutes: 13,
    goals: [
      'Find the attention trap in a real screen, sign or alarm and name its mechanism',
      'Fix it by changing one thing, and test whether the fix worked',
      'Measure a clash of habits (Stroop) and the cost of switching tasks',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: Practice. Unit 1 gave you ideas. Now you use them like tools, on real situations, until you can do it without me.',
        board: {
          title: 'PSY 302 · Lesson 5: Attention traps, found and fixed',
          lines: [
            'Find the trap in a real screen or sign',
            'Name the mechanism behind it',
            'Fix one thing, then test the fix',
            'Measure clashes and switch costs',
          ],
        },
      },
      {
        say: 'We take a real situation, name the trap the mind falls into, change something, and check that the change worked. Start with a worked case.',
        board: {
          title: 'Worked case: the hidden opening hours',
          lines: [
            'A cafe puts its hours in a bright box at the top',
            'Visitors keep phoning to ask when it opens',
            'The box looks like an ad, so people skip it',
            'That habit is called banner blindness',
            'Fix: plain text near the top, no ad styling',
          ],
        },
      },
      { say: 'The owner thought visitors were lazy. They were not. They have learned to skip whatever looks like an ad. Blame the design before the person.' },
      {
        say: 'Use the same loop every time. Say what the person is trying to do, find where the eye goes, find what competes, and change one thing.',
        board: {
          title: 'The four-step loop',
          lines: [
            '1. What is the person trying to do?',
            '2. Where does attention go first?',
            '3. What competes with the thing that matters?',
            '4. Change ONE thing, then test again',
          ],
        },
      },
      {
        check: {
          ask: 'A hospital ward’s monitors beep all day, and most beeps are false alarms. Staff start to respond slowly. Which idea fits best?',
          replies: [
            'Inattentional blindness: the nurses were counting something else',
            'Habituation: a signal that is usually meaningless gets tuned out',
            'Change blindness: the screens changed during a blink',
            'Top-down processing makes real alarms sound quieter',
          ],
          right: 1,
          why: 'When a signal is almost always false, attention learns to discount it, and the real one gets the same slow response. The usual fix is fewer, better alarms, not louder ones.',
        },
      },
      { say: 'Now a skill you can measure. Remember the Stroop cards: name the ink color when the word spells another color. The clash slows you.' },
      {
        solve: {
          title: 'The Stroop gap',
          prompt: 'Dana times herself naming ink colors for 20 words. When the words match their ink it takes 14 seconds. When the words name other colors it takes 23 seconds. How many seconds slower is she per word?',
          answer: 0.45,
          tolerance: 0.01,
          unit: 'seconds per word',
          hints: [
            'First find the total extra time: 23 minus 14.',
            'Divide that extra time by the 20 words.',
          ],
          solution: 'Extra time: 23 − 14 = 9 seconds. Per word: 9 ÷ 20 = 0.45 seconds. Reading is automatic, so the word fights the color you are trying to name.',
          after: 'Less than half a second a word, and you feel it. That is automatic habit against deliberate effort.',
        },
      },
      { say: 'That 0.45 is a number you can compare before and after a change. A design argument gets much stronger when it carries a number.' },
      { say: 'Search is another skill. Finding one item in a crowd slows as the crowd grows, unless it differs in one simple feature, like color. Then it pops out.' },
      {
        lab: {
          title: 'Find the Reset button',
          at: 0,
          intro: 'Come to the demonstration table. Several screens are laid out, each with a button to find. The times you read here are for demonstration.',
          steps: [
            {
              do: 'Search the crowded screen',
              see: 'Twenty-four gray buttons with similar labels. Finding "Reset" takes you about eleven seconds, and you read several wrong labels on the way.',
            },
            {
              do: 'Search the grouped screen',
              see: 'The same buttons in three labeled groups of eight, with space between. You go to the right group first and find "Reset" in about four seconds.',
            },
            {
              do: 'Say why grouping helped',
              ask: 'The button count did not change. Why was the grouped screen faster?',
              replies: [
                'Fewer buttons were on it',
                'Closeness grouped them, so you could skip whole sets',
                'Your eyes were warmed up by then',
              ],
              right: 1,
              why: 'Things close together read as a set (the Gestalt rule of proximity), so you skip sets that cannot hold your target. Nothing was removed.',
            },
            {
              do: 'Search the pop-out screen',
              see: 'One red "Reset" among twenty-three gray buttons. You see it at once, and it would take about the same time among forty.',
            },
            {
              do: 'Make eight buttons red',
              ask: 'Now eight of the twenty-four buttons are red. What happens to the pop-out?',
              replies: [
                'It gets stronger with more red',
                'Nothing changes',
                'It fades: when many things stand out, none does',
              ],
              right: 2,
              why: 'Pop-out comes from being different from the surroundings. Make many items different and the difference is gone.',
            },
          ],
          record: 'In your own words: where on a screen you use would one pop-out color help?',
          after: 'Group things, then give the one thing that matters one clear signal.',
        },
      },
      {
        say: 'Four rules came out of that table. Group related items, give the key item one signal, cut what competes, and test with people.',
        board: {
          title: 'Rules for guiding attention',
          lines: [
            'Group related things close together',
            'Give the key item ONE distinct signal',
            'If everything shouts, nothing is heard',
            'Remove what competes and does no work',
            'Test with people; do not trust your own eye',
          ],
        },
      },
      {
        check: {
          ask: 'A designer makes every important notice on a form red, bold and flashing. Users now overlook the one that really matters. What is the best fix?',
          replies: [
            'Make all of them larger still',
            'Keep one red notice for the critical item and tone down the rest',
            'Add a second warning sound to each',
            'Move them all to the footer',
          ],
          right: 1,
          why: 'Pop-out depends on contrast with the surroundings. One distinct signal on the one critical item restores it. More shouting makes it worse.',
        },
      },
      { say: 'One more trap. Switching between tasks has a price, even when each task is easy. You can see it by timing yourself on a simple number-and-letter job.' },
      {
        solve: {
          title: 'The cost of switching',
          prompt: 'Dana counts 1 to 10 in 6 seconds, and says the letters A to J in 6 seconds. Alternating 1, A, 2, B and so on up to 10, J takes her 20 seconds. How many extra seconds did switching cost?',
          answer: 8,
          unit: 'seconds',
          hints: [
            'Doing the two jobs one after the other takes 6 + 6 seconds.',
            'Subtract that from the 20 seconds the alternating took.',
          ],
          solution: 'Separately: 6 + 6 = 12 seconds. Alternating: 20 seconds. The extra 20 − 12 = 8 seconds is the cost of switching, 19 switches in all.',
          after: 'Nothing hard in either task, and it still cost you. Real work switches cost more.',
        },
      },
      {
        say: 'How do you know a fix worked? Not because it looks better to you. You already know where everything is, so your own eye is the worst test.',
        board: {
          title: 'Check your own work',
          lines: [
            'Did you change only one thing?',
            'Did you measure before AND after?',
            'Did you test with people other than yourself?',
            'Did you ask three or more, so one odd view cannot mislead?',
            'Did it fix the task, not just look nicer?',
          ],
        },
      },
      { say: 'Try the five-second test. Show a screen for five seconds, hide it, and ask what the person remembers. That is what the design said first.' },
      {
        note: {
          prompt: 'Pick one screen or sign you see daily. Where does your eye go first, and what competes with what matters? Write both.',
          example: 'My lock screen: my eye goes to the big clock, but the message I need is small and gray under six others.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You can now audit a screen: find the trap, name the mechanism, fix one thing, test it. Next time we do the same for memory, and study itself.' },
    ],
    recap: [
      'Banner blindness and habituation show that people skip what looks like an ad or usually means nothing. Fix the design before blaming the person.',
      'Group related items, give the key item one distinct signal, and cut what competes. When everything is flagged, nothing stands out.',
      'Stroop clashes and task switching cost real time, even for easy tasks. Measure them rather than guess.',
      'A fix is proven by changing one thing and testing it with several other people, for example with a five-second test.',
    ],
    words: [
      { term: 'banner blindness', means: 'skipping page content that looks like an advertisement' },
      { term: 'habituation', means: 'tuning out a signal that comes often and means little' },
      { term: 'Stroop interference', means: 'the slowing when an automatic reading clashes with the task' },
      { term: 'pop-out', means: 'a single item that differs in one feature and is found at once' },
      { term: 'proximity', means: 'the grouping rule: things close together look like a set' },
      { term: 'switch cost', means: 'the time and accuracy lost when changing tasks' },
      { term: 'five-second test', means: 'showing a design briefly and asking what people remember' },
    ],
    homework: {
      deed: 'Run a five-second test on a screen or sign',
      how: '1. Pick a web page, app screen or poster you could improve: your own, a club’s, or a public one. 2. Show it to three people for five seconds, then hide it. 3. Ask each one: what was it for, and what did you notice first? 4. Write their answers in a small table. 5. Write one change, one sentence on why it should help, and keep the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'psy302-6',
    title: 'Studying with memory in mind',
    minutes: 14,
    goals: [
      'Swap rereading for self-testing, and explain why the swap works',
      'Plan spaced reviews, including a Leitner-box schedule',
      'Judge a study plan by what it makes you retrieve, not by how it feels',
    ],
    steps: [
      {
        say: 'Now make memory work for you. Most students study in ways that feel good and teach little. We swap them for ways that feel harder and teach more.',
        board: {
          title: 'PSY 302 · Lesson 6: Studying with memory in mind',
          lines: [
            'Test yourself instead of rereading',
            'Space it out: little and often',
            'Mix it up (interleaving)',
            'Check what you really know',
          ],
        },
      },
      {
        say: 'Worked case. Two students, same notes, same hour. A rereads three times. B reads once, then closes the notes and recalls.',
        board: {
          title: 'Worked case: two ways to study',
          lines: [
            'A rereads her notes three times',
            'B reads once, then recalls with the notes shut',
            'A feels fluent: "I know this"',
            'B feels stuck: "I forgot a lot"',
            'A week later, B usually remembers more',
          ],
        },
      },
      { say: 'Rereading feels smooth because the words look familiar. Familiar is not retrievable. That is the fluency illusion, and it fools nearly everyone.' },
      { say: 'Pulling something out of memory strengthens it more than putting it in again. This is the testing effect, shown by Roediger and Karpicke in 2006.' },
      {
        check: {
          ask: 'Which of these is retrieval practice?',
          replies: [
            'Highlighting the key lines of a chapter',
            'Copying your notes out neatly',
            'Closing the book, writing what you remember, then checking',
            'Listening to the lecture recording a second time',
          ],
          right: 2,
          why: 'Retrieval means pulling it out with no help, then checking. The other three put information in again, which feels productive but strengthens memory less.',
        },
      },
      {
        say: 'A card system can do the spacing for you. The study carrels in the library use boxes like these, and a paper deck works the same way.',
        board: {
          title: 'Leitner boxes',
          lines: [
            'Box 1: review every day',
            'Box 2: review every 2 days',
            'Box 3: review every 4 days',
            'Right: move up a box. Wrong: back to box 1',
            'Hard cards come up often; easy ones rarely',
          ],
        },
      },
      {
        solve: {
          title: 'Leitner timing',
          prompt: 'You learn a card on day 0 and put it in box 1. You get it right on day 1, so it moves to box 2, reviewed every 2 days. You get it right on day 3 and move it to box 3, reviewed every 4 days. On what day do you next see it?',
          answer: 7,
          unit: 'day number',
          hints: [
            'After day 3, the card waits one box 3 gap.',
            'Add the 4-day gap to day 3.',
          ],
          solution: 'Day 1: right, up to box 2. Day 3, two days later: right, up to box 3. Box 3 comes up every 4 days, so 3 + 4 = day 7.',
          after: 'Day 7. Easy cards fade into the background and hard ones keep coming back.',
        },
      },
      { say: 'Notice the boxes decide what you review, so you never have to. Fewer daily decisions means fewer excuses, and that matters on a tired night.' },
      { say: 'Spacing is the second tool. Hours spread over days beat one long session, because each return takes effort to retrieve, and that effort builds memory.' },
      {
        lab: {
          title: 'Reread or recall?',
          at: 2,
          intro: 'Come to the testing table. Dana studied two lists of twenty words, one by rereading and one by testing herself. Let us see how she did.',
          steps: [
            {
              do: 'Read Dana’s study log',
              see: 'She reread list A three times, and tested herself on list B three times, with the same total minutes. List A felt easy. List B kept slipping, and she grumbled.',
            },
            {
              do: 'Check her first test',
              see: 'Right afterward she writes what she can. List A: 14 of 20. List B: 12 of 20. She says, "See, rereading works better."',
            },
            {
              do: 'Predict the surprise test',
              ask: 'Dana is tested again two days later. What do you expect?',
              replies: [
                'List A stays ahead, since it was easier',
                'List B pulls ahead, since retrieval practice lasts longer',
                'Both lists fall to zero',
              ],
              right: 1,
              why: 'Rereading often looks good at once and fades fast. Retrieval practice costs effort now and lasts longer, so the order tends to flip after a delay.',
            },
            {
              do: 'Read the two-day scores',
              see: 'Two days later: list A, 6 of 20. List B, 11 of 20.',
            },
            {
              do: 'Advise Dana',
              ask: 'What should Dana change about how she studies?',
              replies: [
                'Self-test, and spread the sessions over several days',
                'Reread four times instead of three',
                'Study only the night before',
              ],
              right: 0,
              why: 'Her own scores say it. Self-testing held up, and spreading sessions adds the effort of coming back to a fading memory.',
            },
          ],
          record: 'In your own words: which subject of yours is a good place to switch from rereading to self-testing?',
          after: 'Dana’s numbers are made up for the demonstration, but the pattern is what studies keep finding.',
        },
      },
      { say: 'Notice that Dana’s feeling and her score disagreed. Judging by feel is the trap. Judge by what you can write down with the notes shut.' },
      {
        say: 'Third tool: mixing. One problem type in a block feels smooth. Mixed types make you choose the method each time, as a real exam does.',
        board: {
          title: 'Blocked or mixed?',
          lines: [
            'Blocked: AAA BBB CCC (smooth, feels great)',
            'Mixed: ABC BCA CAB (bumpy, feels worse)',
            'Mixed makes you pick the right method',
            'In studies of math practice, mixed won later tests',
            'Use it when problems look alike but differ',
          ],
        },
      },
      {
        check: {
          ask: 'Maya has an exam in three weeks and nine hours to spend. Which plan fits the research best?',
          replies: [
            'One nine-hour session the weekend before',
            'Reread everything the night before',
            'Highlight each chapter in week one, then rest',
            'Nine one-hour sessions over three weeks, each opening with self-testing',
          ],
          right: 3,
          why: 'Spaced sessions that begin by retrieving give the effort-and-return pattern memory needs. One long session and last-night rereading give a quick, fragile hold.',
        },
      },
      { say: 'Three mistakes to watch. Trusting how it feels. Stopping after one correct recall. Studying mostly what you already know, because it is pleasant.' },
      {
        solve: {
          title: 'How big is the lead?',
          prompt: 'Two groups studied the same 20 items. One group reread. The other self-tested. A week later the rereaders averaged 8 of 20 and the self-testers averaged 12 of 20. By how many percentage points do the self-testers lead?',
          answer: 20,
          unit: 'percentage points',
          hints: [
            'Turn each average into a percent of 20 items.',
            '12 of 20 is 60 percent. 8 of 20 is 40 percent.',
          ],
          solution: '12 ÷ 20 = 60 percent. 8 ÷ 20 = 40 percent. The lead is 60 − 40 = 20 percentage points.',
          after: 'Twenty points, from a change of method that cost no extra time.',
        },
      },
      {
        say: 'Put it together as a plan with dates. A good plan names what you will test, when, and how you will score yourself.',
        board: {
          title: 'Your study plan',
          lines: [
            '1. List what you must know, in small pieces',
            '2. Self-test first, then check your notes',
            '3. Spread sessions over days, not one night',
            '4. Mix problem types; keep hard cards coming',
            '5. Score each time: the log is the proof',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why can rereading feel like learning when it is not?',
          look: ['familiar', 'fluent', 'retrieve', 'recognize', 'feel'],
          model: 'Rereading makes the words look familiar, so it feels like I know them. But recognizing something on the page is easier than pulling it out of memory with no help, so the feeling overstates what I can recall.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, we practice reasoning on a warranty, a medical test and a workplace rule. Keep your study plan and your first score.' },
    ],
    recap: [
      'Retrieval practice beats rereading for lasting memory, even though it feels harder. The fluency illusion makes rereading feel better than it is.',
      'Spacing spreads the effort of retrieval over days. A Leitner box schedule does it by moving cards up on a right answer and back to box 1 on a miss.',
      'Mixed practice feels bumpy but teaches you to choose the right method, which is what exams ask.',
      'Judge a plan by what you can write with the notes shut, and keep a score log as proof.',
    ],
    words: [
      { term: 'testing effect', means: 'recalling something strengthens memory more than rereading it' },
      { term: 'fluency illusion', means: 'the false feeling of knowing that comes from familiarity' },
      { term: 'spacing', means: 'spreading study over days instead of one session' },
      { term: 'Leitner boxes', means: 'a card system that reviews missed cards more often' },
      { term: 'interleaving', means: 'mixing problem types in practice instead of blocking them' },
      { term: 'retention', means: 'how much of what you learned you still have later' },
    ],
    homework: {
      deed: 'Make a dated study plan with three self-tests',
      how: '1. Pick a real exam, skill or topic you want to remember. 2. List 15 things to know as questions on cards or one sheet. 3. Write three dates over the next two weeks for a self-test: close your notes, answer from memory, then check. 4. Score each test and write it down. 5. Keep the plan and the first score.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'psy302-7',
    title: 'Reasoning and choices on real cases',
    minutes: 14,
    goals: [
      'Work out the expected value of a real offer and say what it leaves out',
      'Test a rule by looking for the case that could break it',
      'Turn a test result into counts of people to find what a positive means',
    ],
    steps: [
      {
        say: 'Unit 1 gave you expected value and the logic traps. Today you apply them to cases you will really meet: a warranty, a medical test, a rule at work.',
        board: {
          title: 'PSY 302 · Lesson 7: Reasoning and choices, on real cases',
          lines: [
            'Expected value on a real offer',
            'If–then logic that fails',
            'Test a rule by trying to break it',
            'Base rates in counts of people',
          ],
        },
      },
      {
        say: 'Worked case. A store sells a $60 warranty on a $400 phone. Say 8 in 100 such phones break and cost $400 to fix. Good buy by expected value?',
        board: {
          title: 'Worked case: the extended warranty',
          lines: [
            'A $400 phone; the warranty costs $60',
            'Say 8 in 100 break and cost $400 to fix',
            'Expected repair cost: 0.08 × $400 = $32',
            'You pay $60 to cover $32 of expected loss',
            'The seller keeps the gap',
          ],
        },
      },
      { say: 'Expected value is not the whole answer. If a surprise $400 bill would wreck your month, cover can still be sensible. But now you know its price.' },
      {
        solve: {
          title: 'Expected cost of a plan',
          prompt: 'A shop sells a $30 protection plan on a $150 pair of headphones. Suppose 1 in 10 pairs fail, and a replacement costs $150. What is the expected replacement cost per pair?',
          answer: 15,
          unit: 'dollars',
          hints: [
            'Expected cost = chance of failing × cost of replacing.',
            'The chance is 1 in 10, or 0.10. Multiply by 150.',
          ],
          solution: 'Expected cost = 0.10 × $150 = $15 per pair. The plan costs $30 to cover $15 of expected loss, so it costs twice what the risk is worth.',
          after: 'Fifteen dollars of risk for thirty dollars of price. Now you can decide with the number in view.',
        },
      },
      { say: 'Look at what we did: a chance, an amount, and one multiplication. That is all expected value is. The skill is finding honest numbers to put in.' },
      { say: 'Now logic. People mix up "if A then B" with "if B then A". If it rains, the street is wet. A wet street does not prove rain: a hose could do it.' },
      {
        check: {
          ask: 'Rule: if an employee is on the night shift, they get a parking pass. You meet someone with a parking pass. What can you conclude?',
          replies: [
            'They work the night shift',
            'Nothing sure: other people may get passes too',
            'They do not work nights',
            'They lost their old pass',
          ],
          right: 1,
          why: 'The rule says what night workers get. It does not say only night workers get one. Concluding the reverse is the converse error.',
        },
      },
      { say: 'To test a rule, look for cases that could break it, not cases that match. That was the four-card puzzle. Now a fresh version.' },
      {
        lab: {
          title: 'Four cards, one shipping rule',
          at: 2,
          intro: 'Come to the testing table. Dana is checking a shipping rule on four cards, and has to pick which cards to turn over.',
          steps: [
            {
              do: 'Read the rule',
              see: 'Rule: "If an order is over $50, it ships free." Each card has an order total on one side and the shipping on the other. You see four cards: $80, $30, Free, Paid.',
            },
            {
              do: 'Choose the cards to turn',
              ask: 'Which two cards must be turned over to test the rule?',
              replies: [
                '$80 and Free',
                '$80 and Paid',
                '$30 and Free',
                'Only $80',
              ],
              right: 1,
              why: '$80 must show free shipping. Paid must not hide a total over $50. $30 cannot break the rule, and Free could hide any total.',
            },
            {
              do: 'Watch Dana’s pick',
              see: 'Dana turns $80 and Free, the cards that seem to match. She finds Free under $80 and $120 under Free, and says the rule holds. She never looked behind Paid.',
            },
            {
              do: 'Turn the Paid card',
              see: 'Under Paid you find $65. An order over $50 paid for shipping, so the rule is false.',
            },
            {
              do: 'Draw the lesson',
              ask: 'What does Dana’s mistake teach?',
              replies: [
                'Trust the cards that match the rule',
                'Check only the cards you can see',
                'Look for the cases that could prove it wrong',
              ],
              right: 2,
              why: 'Agreeing cases pile up without proving much. One case that breaks the rule settles it, so the useful search is for the breaker.',
            },
          ],
          record: 'In your own words: write a rule from your own life and name the case that could break it.',
          after: 'A rule is tested by trying to break it. A pile of agreeing cases proves little.',
        },
      },
      { say: 'Notice the habit this fights: we look for support. For any claim or plan, ask which single case would show it is wrong, and go look for that.' },
      { say: 'Base rates next. Percentages confuse most people, including many doctors in studies. Counts are easier. Picture 2,000 real people and count them.' },
      {
        say: 'Worked case. A condition affects 1 in 200 people. A test catches 9 in 10 who have it and wrongly flags 1 in 10 who do not. Take 2,000 people.',
        board: {
          title: 'Worked case: a test in counts',
          lines: [
            'Condition: 1 in 200, so 10 of 2,000 have it',
            'The test catches 9 in 10 of them: 9 positives',
            'The other 1,990 are healthy',
            'It flags 1 in 10 of them: 199 false positives',
            'Positives in all: 9 real + 199 false = 208',
          ],
        },
      },
      {
        solve: {
          title: 'A different test, in counts',
          prompt: 'A condition affects 1 in 100 people. A test catches all who have it and wrongly flags 1 in 20 of the healthy. Among 2,000 people, what percent of the positives are real? Round to one decimal.',
          answer: 16.8,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Real cases: 20 of 2,000. The other 1,980 are healthy, and 1 in 20 of them is flagged.',
            '1,980 ÷ 20 = 99 false positives. Positives in all: 20 + 99 = 119.',
          ],
          solution: 'Real cases: 20, all positive. False positives: 1,980 ÷ 20 = 99. Total positives: 119. Real share: 20 ÷ 119 = 0.168, about 16.8 percent.',
          after: 'About one positive in six is real. The rarity of the condition does most of the work.',
        },
      },
      { say: 'The pattern reaches beyond medicine. When what you test for is rare, even a good test gives many false alarms. Auditors need this too.' },
      {
        check: {
          ask: 'A smoke alarm rarely sounds without a fire, but fires are rare too. A friend says, "It went off, so there is surely a fire." What is missing?',
          replies: [
            'The make of the alarm',
            'The age of the friend',
            'Whether she heard it herself',
            'How often it sounds with no fire, set against how rare real fires are',
          ],
          right: 3,
          why: 'To read a signal you need its false alarm rate and how common the real thing is. A rare event with a leaky alarm gives mostly false alarms.',
        },
      },
      {
        say: 'Here is a checklist for any case like these. Run it on a claim before you repeat it, and you will catch most of the common slips.',
        board: {
          title: 'Reasoning checklist',
          lines: [
            'Name the rule: is it if–then, and which way round?',
            'Hunt for the case that would break it',
            'Turn percentages into counts of 1,000 people',
            'Weigh each outcome by its chance',
            'Say which number you are least sure of',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do counts of real people make a test result easier to read than percentages?',
          look: ['count', '1,000', 'false', 'real', 'base rate'],
          model: 'With counts I can see how many truly have it and how many false alarms, side by side. Percentages hide that a rare condition has few real cases, so even a small false alarm rate gives more false positives than real ones.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, we hunt for biases in the wild, and learn the three tools that correct them. Keep your expected value habit: price the risk before you decide.' },
    ],
    recap: [
      'Expected value is chance times amount. It prices a risk, but it leaves out whether you can afford the bad outcome, so say what it leaves out.',
      'A rule "if A then B" does not mean "if B then A". Test a rule by hunting for the case that could break it.',
      'Turn percentages into counts of real people. A positive on a rare condition is often a false alarm.',
      'Before repeating a claim, run the checklist: the rule, the breaker, the counts, the weights, the weakest number.',
    ],
    words: [
      { term: 'expected cost', means: 'the chance of a loss times its size, averaged over many cases' },
      { term: 'converse error', means: 'wrongly treating "if A then B" as "if B then A"' },
      { term: 'falsification', means: 'testing a claim by looking for the case that would disprove it' },
      { term: 'base rate', means: 'how common something is in the whole group' },
      { term: 'false positive', means: 'a test result that says yes when the answer is no' },
      { term: 'natural frequencies', means: 'counts of people in place of percentages' },
    ],
    homework: {
      deed: 'Work out the expected cost of a real choice',
      how: '1. Pick a real choice with a price: an extended warranty, a subscription, a ticket price or a deposit. 2. Write the price, and the chance and size of the bad outcome, noting where each number came from. 3. Multiply to get the expected cost, and compare it with the price. 4. Write one sentence on what the number leaves out, such as a loss you could not afford. This is practice only: no money moves.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'psy302-8',
    title: 'Catching biases in the wild',
    minutes: 14,
    goals: [
      'Name the bias in a real case and ask the better question',
      'Use three correcting tools: consider the opposite, the outside view and a premortem',
      'Measure your own confidence with a prediction log',
    ],
    steps: [
      {
        say: 'Knowing biases by name does not protect you. Experts fall for them too. What helps is catching them in real cases, and a routine that corrects them.',
        board: {
          title: 'PSY 302 · Lesson 8: Catching biases in the wild',
          lines: [
            'Spot it: name the bias in a real case',
            'Correct it: three tools that work',
            'Measure it: calibrate your confidence',
            'Keep a log you can check',
          ],
        },
      },
      {
        say: 'Worked case. A shark film is a hit and beach bookings drop. Attacks are very rare, but the scenes are vivid. What comes easily to mind feels likely.',
        board: {
          title: 'Worked case: the shark headline',
          lines: [
            'A film about sharks is a hit; beach bookings drop',
            'Shark attacks are in fact very rare',
            'Vivid scenes come to mind easily',
            'Easy to recall feels likely: availability',
            'Better question: how often, really? Look up the count',
          ],
        },
      },
      { say: 'Notice the move. We named the bias, then asked a better question. A name alone is only a label. The better question is the tool.' },
      {
        check: {
          ask: 'A team has spent six months on a feature that testers dislike. The lead says, "We have put too much into it to stop now." Which error is this?',
          replies: [
            'Sunk cost: past spending is steering a future choice',
            'Base rate neglect',
            'Hindsight bias',
            'Change blindness',
          ],
          right: 0,
          why: 'Money and time already spent are gone whichever way you choose. Only future costs and benefits should count. Sunk cost thinking keeps people in bad projects.',
        },
      },
      { say: 'We never called the lead foolish. Sunk cost catches smart people, because stopping feels like admitting the loss. Naming it makes it easier to see.' },
      { say: 'Three tools correct most bias. Consider the opposite: write one honest reason you might be wrong. Use the outside view. And run a premortem.' },
      {
        say: 'The outside view asks how projects like yours usually go, before you think about yours. It targets the planning fallacy: underestimating time.',
        board: {
          title: 'Three correcting tools',
          lines: [
            'Consider the opposite: list one reason you are wrong',
            'Outside view: how did similar cases usually turn out?',
            'Premortem: imagine it failed, then write why',
            'Decide in advance what would change your mind',
            'Write the decision and the reason down',
          ],
        },
      },
      { say: 'Confidence can be measured. If you say you are 90 percent sure on many questions, about nine in ten should be right. That match is called calibration.' },
      {
        solve: {
          title: 'Overconfidence in points',
          prompt: 'Over a month you gave 20 answers a confidence of 90 percent. 14 of them turned out right. By how many percentage points were you overconfident?',
          answer: 20,
          unit: 'percentage points',
          hints: [
            'First find the percent you actually got right: 14 of 20.',
            '14 ÷ 20 = 70 percent. Subtract from 90.',
          ],
          solution: '14 ÷ 20 = 70 percent right. You claimed 90 percent, so you were overconfident by 90 − 70 = 20 percentage points.',
          after: 'Twenty points. Most people find they are overconfident, so a log is worth keeping.',
        },
      },
      { say: 'You cannot feel your own overconfidence from the inside. It feels like knowing. Only a count of hits and misses shows it, which is why we keep a log.' },
      {
        lab: {
          title: 'Behind the glass: a team guesses',
          at: 1,
          intro: 'Come to the one-way glass. Tomas is watching a team estimate how many days a job will take. Watch how the first number steers the rest.',
          steps: [
            {
              do: 'Hear the first round',
              see: 'The manager says, "I think about 100 days." Six team members then say 90, 95, 100, 105, 110 and 100, one after another. Nobody says 50.',
            },
            {
              do: 'Name the force',
              ask: 'What is steering the team’s answers?',
              replies: [
                'Anchoring on the first number said aloud',
                'The serial position effect',
                'Chunking',
              ],
              right: 0,
              why: 'The first number acts as an anchor, and later guesses adjust only a little from it. Everyone also copies the manager, so the group sounds more certain than it is.',
            },
            {
              do: 'Try private guesses',
              see: 'Tomas suggests a change. Each person writes a private guess first, then the papers are opened together. They read 45, 70, 120, 60, 90 and 150.',
            },
            {
              do: 'Compare the two rounds',
              ask: 'Why might the average of the private guesses be more trustworthy?',
              replies: [
                'Because the numbers are higher',
                'Each guess was independent, so errors do not copy one another',
                'Because the manager guessed last',
              ],
              right: 1,
              why: 'Independent guesses carry independent information, and some of their errors cancel. Once people speak in turn, they copy the anchor and the information is lost.',
            },
            {
              do: 'Read the outcome',
              see: 'The job took 75 days. The spoken guesses averaged 100, the private ones 89. Neither was right, but the private set was closer and showed a wide range of views.',
            },
          ],
          record: 'In your own words: where could you collect private guesses before a group discussion?',
          after: 'Anchors spread through a room. Independent first guesses keep the information in it.',
        },
      },
      { say: 'Notice the private guesses ran from 45 to 150. That spread was information the spoken round hid. A premortem likewise invites doubt while it is cheap.' },
      {
        check: {
          ask: 'Before launching, a team imagines the project has failed a year from now and writes down why. What is this, and what is it for?',
          replies: [
            'A postmortem: learning from a failure after it happens',
            'A pilot: trying it on a few users',
            'A benchmark: comparing with competitors',
            'A premortem: surfacing risks while they can still be fixed',
          ],
          right: 3,
          why: 'Imagining failure in advance gives people permission to voice doubts they would otherwise keep quiet. The risks it finds can still be fixed.',
        },
      },
      {
        say: 'The best habit is a log. Write predictions with a confidence and a check date. Later you see your real hit rate, which feeling cannot show you.',
        board: {
          title: 'The prediction log',
          lines: [
            'Write the prediction and a confidence, 50 to 99 percent',
            'Write the date you will check it',
            'Mark it right or wrong when the date comes',
            'Group by confidence and compare with your hit rate',
            'Overconfident? Lower your numbers next time',
          ],
        },
      },
      { say: 'Do not be harsh with yourself if the log disagrees with your gut. The point is to learn how far to trust yourself in each area, and adjust.' },
      {
        note: {
          prompt: 'Write one recent decision and the bias most likely behind it. Then write one honest reason you might be wrong.',
          example: 'I kept my phone plan because I had already paid for the year. Sunk cost. I may be wrong: a cheaper plan would pay back the loss in months.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That closes Unit 2. Unit 3 leaves the lab and shows how people are paid to use all this: testing screens, training, research and more.' },
    ],
    recap: [
      'Name the bias, then ask the better question: sunk costs give way to future costs, vivid stories to real counts.',
      'Three tools correct most bias: consider the opposite, take the outside view, and run a premortem before you commit.',
      'Anchors spread through a room. Collect independent private guesses before discussion.',
      'Calibration is measured with a prediction log: confidence, check date, and your real hit rate.',
    ],
    words: [
      { term: 'availability', means: 'judging how likely something is by how easily it comes to mind' },
      { term: 'sunk cost', means: 'past spending that cannot be recovered but still steers a choice' },
      { term: 'outside view', means: 'judging a plan by how similar plans usually turn out' },
      { term: 'planning fallacy', means: 'underestimating how long and how costly a task will be' },
      { term: 'premortem', means: 'imagining a plan has failed to find its risks in advance' },
      { term: 'calibration', means: 'matching your confidence to how often you are right' },
    ],
    homework: {
      deed: 'Start a log of ten predictions with confidence',
      how: '1. Write ten things you can check within a week: the weather, a game, how long a task will take, whether a friend replies. 2. Beside each, write your confidence from 50 to 99 percent and the date you will check. 3. When the dates pass, mark each right or wrong. 4. Of the predictions you rated 80 percent or higher, count how many came true. 5. Write one sentence on whether you were over- or under-confident.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'psy302-9',
    title: 'On the job: testing a screen with users',
    minutes: 14,
    goals: [
      'Run a small usability test: a realistic task, think-aloud, and notes on behavior',
      'Tie each problem you see to a mechanism and a rule of thumb',
      'Report the top findings to a client in a short, ranked email',
    ],
    steps: [
      {
        say: 'Unit 3 is the work itself. People are paid to apply cognitive psychology. User research is a big job: finding where a design fights the mind.',
        board: {
          title: 'PSY 302 · Lesson 9: On the job, testing a screen with users',
          lines: [
            'The request: why do people give up on this form?',
            'Tools: a task script, notes, a spreadsheet',
            'Standards: usability rules of thumb, accessibility',
            'Result: a short email with ranked findings',
          ],
        },
      },
      {
        say: 'The case. Priya runs a dental clinic’s website. Of 250 people who start the booking form, 90 finish. She asks you to find out why.',
        board: {
          title: 'The case: Priya’s booking form',
          lines: [
            'Priya runs a dental clinic’s website',
            'Of 250 people who start the form, 90 finish',
            'She asks: "Why are people giving up?"',
            'You run a small usability test',
            'Five people, one task each, watched in turn',
          ],
        },
      },
      {
        solve: {
          title: 'The drop-off',
          prompt: 'Of 250 people who start Priya’s booking form, 90 finish. What percent of starters give up?',
          answer: 64,
          unit: 'percent',
          hints: [
            'First find how many gave up: 250 minus 90.',
            'Divide that number by 250.',
          ],
          solution: '250 − 90 = 160 gave up. 160 ÷ 250 = 0.64, so 64 percent of starters give up.',
          after: 'Sixty-four percent. That tells you there is a problem, not why. Watching people tells you why.',
        },
      },
      { say: 'Before you test anything, ask Priya one question: what counts as success? Here it is simple: more of the 250 finishing the form.' },
      { say: 'Analytics show where people leave. A usability test shows why. You need both. Give a person a realistic task and watch without helping.' },
      {
        say: 'Write the task in plain words, ask the person to think aloud, and then stay quiet. When they are stuck, that is your data, not your cue to help.',
        board: {
          title: 'Running a usability test',
          lines: [
            'One realistic task: "Book a cleaning for next Tuesday"',
            'Ask the person to think aloud as they go',
            'Do not help; note where they hesitate',
            'Record what they DO, not only what they say',
            'Five people find most big problems; fix, then repeat',
          ],
        },
      },
      { say: 'A rule of thumb from Jakob Nielsen: each tester finds about a third of the problems, so five find most big ones. Fix them, then test five more.' },
      {
        lab: {
          title: 'Behind the glass: five bookings',
          at: 1,
          intro: 'Come to the one-way glass. Tomas has a recording of the first tester. Watch what she does, not what she says.',
          steps: [
            {
              do: 'Watch the first tester',
              see: 'She says, "This is easy," then pauses over the date field for eight seconds. She types "tues," gets a red error, and sighs.',
            },
            {
              do: 'Write your notes',
              ask: 'Which note belongs in your log?',
              replies: [
                '"Said it was easy," and nothing else',
                'Hesitated 8 seconds at the date field; the error never named the format',
                'She is not good with computers',
              ],
              right: 1,
              why: 'Notes record behavior and the exact moment, not a guess about the person. What she did points to a fixable cause: the error gave no format.',
            },
            {
              do: 'Read testers two to five',
              see: 'Three more stumble at the date field. One cannot find the "Submit" button, which is gray and sits below the footer text. All five answer the insurance question easily.',
            },
            {
              do: 'Rank the problems',
              ask: 'Which finding goes first in your report to Priya?',
              replies: [
                'The date field: four of five stumbled, and it blocks the booking',
                'The gray button: one of five missed it',
                'The insurance question: everyone finished it',
              ],
              right: 0,
              why: 'Rank by how many people were hit and whether it blocks the task. Four of five at a blocking step beats one of five, and a step that worked is no finding.',
            },
            {
              do: 'Score each problem',
              see: 'You rate each problem by how many people it hit and whether it blocks the task. The date field is high, the gray button is medium, and the insurance question is none.',
            },
          ],
          record: 'In your own words: why record what people do instead of asking whether they liked it?',
          after: 'You do not have to guess. The recording showed exactly where the form fought the mind.',
        },
      },
      { say: 'Now match each problem to a mechanism. The date field: working memory and error prevention. The gray button: attention, since it did not stand out.' },
      {
        say: 'Two rules of thumb come up often. Hick’s law: more options on screen, slower choice. Fitts’s law: small or distant targets take longer to hit.',
        board: {
          title: 'Rules of thumb in the field',
          lines: [
            'Hick’s law: more choices means slower choosing',
            'Fitts’s law: small, far targets take longer to hit',
            'Error prevention: accept "tues" or show the format first',
            'Contrast: WCAG asks for 4.5 to 1 on normal text',
            'Plain words: use the labels people already use',
          ],
        },
      },
      {
        check: {
          ask: 'A phone form has a tiny "Next" link in the top corner, far from where the thumb rests. Which rule of thumb predicts trouble?',
          replies: [
            'Hick’s law',
            'The serial position effect',
            'Fitts’s law: small, distant targets are slow to hit',
            'Proactive interference',
          ],
          right: 2,
          why: 'Fitts’s law links hitting time to distance and size. A tiny link far from the thumb is slow and easy to miss. A bigger button near the thumb fixes it.',
        },
      },
      { say: 'Standards matter. Many organizations follow WCAG, the Web Content Accessibility Guidelines. Good contrast and clear labels help everyone.' },
      { say: 'Ethics: testers give you time and honesty. Tell them you are testing the screen, not them. Never record without asking, and keep names out of notes.' },
      {
        check: {
          ask: 'During a test, the tester asks, "Where do I click?" What should you do?',
          replies: [
            'Point to the button so they can finish',
            'End the test, since the form is plainly broken',
            'Explain how the whole page is laid out',
            'Ask what they would try, and note that they were stuck',
          ],
          right: 3,
          why: 'Their confusion is the finding. If you help, you hide the problem real visitors will meet alone. A neutral prompt keeps the test honest.',
        },
      },
      { say: 'Now the result. Priya wants a short email, not a thesis: what you did, the top findings in order, and one recommendation each. Write it.' },
      {
        code: {
          title: 'The email to Priya',
          kind: 'write',
          prompt: 'Write a short email to Priya (70 to 170 words). Say you tested five people, give the top two findings in order, and make one recommendation for each.',
          starter: 'Hi,\n\nThe test went fine. People had some trouble.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Addressed to Priya', uses: 'Priya' },
            { name: 'Says five people were tested', uses: '\\b(five|5)\\b', flags: 'i' },
            { name: 'Names the date field', uses: 'date', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
          ],
          hints: [
            'Open with her name and one line on what you did: five people, one booking task.',
            'Give the date field first, say how many stumbled, then the gray button.',
            'End each finding with a sentence that starts "I recommend…".',
          ],
          solution: 'Hi Priya,\n\nI tested your booking form with five people, giving each one task: book a cleaning for next Tuesday. I watched without helping.\n\nFirst, the date field. Four of five stumbled and typed a date in a format the form rejected, and the error did not say what it wanted. I recommend a date picker, or the format shown above the field.\n\nSecond, the Submit button. One person could not find it because it is gray and sits below the footer text. I recommend a bright button directly under the last field.\n\nI would test again with five new people after the fixes.\n\nThanks,\nAlex',
          review: 'Looks for: five testers named, the date field first with a count, a clear recommendation for each finding, and a plain, courteous tone.',
          after: 'That is something a client can act on: findings in order, with a fix for each.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a usability test show that the booking numbers alone cannot?',
          look: ['why', 'watch', 'behavior', 'numbers', 'where'],
          model: 'The numbers show where people leave but not why. Watching people try a real task shows the exact moment they get stuck and what caused it, so I can fix the cause and not guess.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next we turn to training. The same mind, a different client: a company that needs people to remember a procedure after the class is over.' },
    ],
    recap: [
      'Analytics show where people leave. A usability test with a realistic task and think-aloud shows why.',
      'Note behavior, not opinions, and rank problems by how many people they hit and whether they block the task.',
      'Hick’s law, Fitts’s law, error prevention and contrast turn attention and memory findings into design fixes.',
      'Report to a client in a short email: what you did, the top findings in order, and one recommendation each.',
    ],
    words: [
      { term: 'usability test', means: 'watching real people try a realistic task on a design' },
      { term: 'think-aloud', means: 'asking a tester to say what they are thinking as they work' },
      { term: 'Hick’s law', means: 'the more choices there are, the longer the choosing takes' },
      { term: 'Fitts’s law', means: 'small or distant targets take longer to hit' },
      { term: 'error prevention', means: 'designing so mistakes are hard to make or easy to fix' },
      { term: 'WCAG', means: 'the common guidelines for making web content accessible' },
    ],
    homework: {
      deed: 'Test a form or app with three people and write it up',
      how: '1. Pick a real sign-up form, menu or app you can use: a club’s, a school’s or a public site. 2. Write one task, such as "find the opening hours" or "start the sign-up form" (stop before sending real details). 3. Ask three willing people to do it while thinking aloud. Do not help. Say you are testing the page, not them. 4. Note where each one hesitates, in a table. 5. Write a five-sentence email: what you did, the top two problems, one fix each.',
      link: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'psy302-10',
    title: 'On the job: training that sticks',
    minutes: 14,
    goals: [
      'Rebuild a training plan using chunking, practice, retrieval and spacing',
      'Fix a crowded slide and write a one-page job aid',
      'Hand a training plan to the next trainer in a one-page note',
    ],
    steps: [
      {
        say: 'Training is another job built on this class. When a company teaches a task, someone decides the pace and when to test. They use memory research.',
        board: {
          title: 'PSY 302 · Lesson 10: On the job, training that sticks',
          lines: [
            'The request: new hires forget the procedure',
            'Tools: slides, a short quiz, a one-page job aid',
            'Standards: plain words, access for all, private scores',
            'Result: a handoff the next trainer can run',
          ],
        },
      },
      {
        say: 'The case. Marcus trains new delivery drivers. His two-hour session covers a 12-step vehicle check. Two weeks later, many skip the later steps.',
        board: {
          title: 'The case: the vehicle check',
          lines: [
            'Marcus trains new drivers at a delivery company',
            'A two-hour session on a 12-step vehicle check',
            'Two weeks later, drivers skip steps 7 to 12',
            'His manager asks: "Can you fix the training?"',
            'You rebuild the plan using memory research',
          ],
        },
      },
      { say: 'Look at it as a cognitive psychologist. Twelve steps at once overload working memory, and nothing makes drivers pull them back out. So they fade.' },
      { say: 'Notice we do not blame the drivers. Same move as in Lesson 5: look at what the design of the training asked of a mind, then change that.' },
      {
        say: 'Four fixes follow from the class. Chunk the steps. Show one done, then let them do one. Quiz from memory. Space the refreshers over days.',
        board: {
          title: 'Four fixes',
          lines: [
            'Chunk: 12 steps become 3 sets of 4 (front, sides, back)',
            'Show a worked example, then let them do one',
            'Quiz from memory at the start and end of the session',
            'Short refresher quizzes after a day and a week',
            'Cut slide text that repeats the narration word for word',
          ],
        },
      },
      {
        solve: {
          title: 'Plan the session',
          prompt: 'Marcus has 120 minutes. He plans 3 chunks, each with 12 minutes of teaching and 8 minutes of hands-on practice. He also wants a 10-minute opening quiz and a 10-minute closing quiz. How many minutes are left over?',
          answer: 40,
          unit: 'minutes',
          hints: [
            'One chunk takes 12 + 8 = 20 minutes. Find the time for three.',
            'Add the two quizzes, then subtract the total from 120.',
          ],
          solution: 'Chunks: 3 × (12 + 8) = 60 minutes. Quizzes: 10 + 10 = 20. Total 80 minutes. Left over: 120 − 80 = 40 minutes, for a break and questions.',
          after: 'A real timetable beats a good intention. Forty spare minutes is a healthy cushion.',
        },
      },
      { say: 'Notice the plan has no long talk. People learn a procedure by doing it and recalling it, so the time goes to practice and quizzes.' },
      {
        check: {
          ask: 'Marcus opens by asking drivers to write the steps they remember from a short video. Why is that useful?',
          replies: [
            'It makes them practice pulling steps from memory and shows what they know',
            'It lets him skip the teaching',
            'It proves who the best driver is',
            'It uses up spare minutes',
          ],
          right: 0,
          why: 'Opening with recall is retrieval practice, and it shows him which steps need teaching. It is a learning tool, not a test of the person.',
        },
      },
      {
        lab: {
          title: 'Fix a crowded slide',
          at: 0,
          intro: 'Come to the demonstration table. Here is one of Marcus’s slides. Let us see what it does to a learner, then rebuild it.',
          steps: [
            {
              do: 'Watch the old session',
              see: 'The slide holds 90 words of steps and a small photo. Marcus reads it aloud word for word while trainees read along. Afterward the trainees recall four steps.',
            },
            {
              do: 'Diagnose the slide',
              ask: 'Why might reading the slide aloud, word for word, hurt learning?',
              replies: [
                'The words and his voice compete for the same verbal channel, adding load',
                'Voices are always distracting',
                'Slides should never contain words',
              ],
              right: 0,
              why: 'Studies of learning from slides (Mayer’s work) found that on-screen text repeating the narration can add load without adding meaning. A picture with a short label works better.',
            },
            {
              do: 'Split it into three slides',
              see: 'Each slide shows four steps: one photo of the part and a four-word label per step. Marcus talks through the photo instead of reading it out.',
            },
            {
              do: 'Add a "your turn" slide',
              see: 'Trainees walk the first four steps on a real truck, then write the steps from memory before the next chunk begins.',
            },
            {
              do: 'Judge the new plan',
              ask: 'Which change cuts the load on working memory the most?',
              replies: [
                'A larger font',
                'A louder voice',
                'Chunking the steps into small sets with a picture and a label',
              ],
              right: 2,
              why: 'Small sets keep each chunk within what working memory can hold, and a labeled picture gives the words a place to attach. Size and volume change neither.',
            },
          ],
          record: 'In your own words: what is one slide or page you use that could be split into chunks?',
          after: 'Less on the screen, more in the doing. That is how the steps move into memory.',
        },
      },
      { say: 'Whenever you teach, ask what the learner must pull out, and when. If the answer is "nothing, ever," the learning is already leaking.' },
      { say: 'The part most trainers skip: spacing. A two-minute quiz a day later and a week later keeps the steps alive, and usually beats a second long session.' },
      {
        say: 'Training is only part of it. A job aid, a one-page checklist at the point of work, moves memory out of the head. Pilots and hospitals use them too.',
        board: {
          title: 'The job aid',
          lines: [
            'A job aid is a one-page checklist used while working',
            'Steps in order, twelve words or fewer each',
            'One picture per set of steps',
            'A date and a version number at the foot',
            'Test it: can a new hire follow it unaided?',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus must pick a refresher plan. Which is best for keeping the steps in memory?',
          replies: [
            'A second two-hour lecture next month',
            'A one-minute quiz after a day and again after a week',
            'An email with the manual attached',
            'A poster on the wall, with no quiz',
          ],
          right: 1,
          why: 'Short retrieval at spaced intervals slows forgetting at little cost. A lecture is costly, and an attachment or poster asks for no recall at all.',
        },
      },
      { say: 'Standards: write in plain words, give pictures a text description for screen readers, and keep each driver’s quiz scores private. Share group results.' },
      { say: 'Now the result. Marcus wants a handoff for the next trainer: what to teach, when to test and what to hand out. One page, in the order of the day.' },
      {
        note: {
          prompt: 'Write the first three lines of a handoff for a training you could give: the goal, the chunks, and when the first quiz happens.',
          example: 'Goal: new volunteers can open the pantry safely. Chunks: doors and alarms, food storage, record-keeping. First quiz: five questions at the start of session two.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a different bench: the research assistant, who runs studies by a protocol and treats every participant with care.' },
    ],
    recap: [
      'A training that overloads working memory and never asks for recall fades. Chunk the steps, practice each chunk, and quiz from memory.',
      'On-screen text that repeats the narration adds load. Use a picture with a short label and talk through it.',
      'Space the refreshers: a short quiz after a day and again after a week costs little and slows forgetting.',
      'A job aid and a one-page handoff move the knowledge from one head into the workplace.',
    ],
    words: [
      { term: 'chunking', means: 'splitting a long task into small meaningful sets' },
      { term: 'worked example', means: 'a finished model of a task shown before the learner tries one' },
      { term: 'redundancy effect', means: 'extra load when slide text just repeats the narration' },
      { term: 'job aid', means: 'a short checklist or guide used at the moment of work' },
      { term: 'refresher', means: 'a brief later review to slow forgetting' },
      { term: 'handoff', means: 'a short note that lets another person run the work' },
    ],
    homework: {
      deed: 'Teach a five-step task to someone and test it later',
      how: '1. Pick a safe task you do well, such as making a spreadsheet chart, backing up a phone or folding a map. 2. Write the steps in three chunks or fewer, with a picture or example for each. 3. Teach one willing person, with a hands-on try after each chunk. 4. Quiz them from memory right away and again the next day, and record both scores. 5. Write a one-page handoff: goal, chunks, quiz times and a short job aid.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'psy302-11',
    title: 'On the job: running a study as an assistant',
    minutes: 14,
    goals: [
      'Follow a protocol and obtain informed consent as a research assistant',
      'Counterbalance conditions and keep a clean data log',
      'Check that two observers’ counts agree, and report data without overclaiming',
    ],
    steps: [
      {
        say: 'Research assistants do much of the daily work in psychology. They follow a protocol, treat people well and keep clean records. Slips spoil studies.',
        board: {
          title: 'PSY 302 · Lesson 11: On the job, running a study',
          lines: [
            'The request: run 24 sessions of a memory study',
            'Tools: consent form, script, spreadsheet',
            'Standards: consent, privacy, fairness',
            'Result: a clean data file and a note to the lead',
          ],
        },
      },
      {
        say: 'The case. Jo assists Dr. Okoro. The study asks whether a short walk before a word list changes recall. Twenty-four volunteers each do both.',
        board: {
          title: 'The case: a walk and a word list',
          lines: [
            'Jo assists Dr. Okoro, the lead researcher',
            'Question: does a 10-minute walk change word recall?',
            'Two conditions: walk first, or sit first',
            '24 volunteers, each trying both on different days',
            'Jo runs it by the protocol and logs everything',
          ],
        },
      },
      { say: 'Start with ethics, which comes first. Before anything is measured, a person must know what they agree to. In the U.S., an IRB reviews studies.' },
      {
        say: 'An IRB is an institutional review board, a committee that checks a study on people before it starts. The consent script is part of what it approves.',
        board: {
          title: 'Informed consent',
          lines: [
            'Say what the study is, how long, and any risks',
            'Say taking part is voluntary; they may stop any time',
            'Say who sees the data and how it stays private',
            'Get a signature or a clear yes before you begin',
            'Children: a parent’s permission plus the child’s own yes',
          ],
        },
      },
      { say: 'The Belmont Report, from 1979, names three principles behind these rules: respect for persons, doing good and no harm, and fairness in who is asked.' },
      {
        check: {
          ask: 'Halfway through, a volunteer says she wants to stop. What should Jo do?',
          replies: [
            'Ask her to finish so the data are complete',
            'Offer her extra money to stay',
            'Let her go at once, thank her, and treat her data as the consent form promised',
            'Keep her in the room but stop recording',
          ],
          right: 2,
          why: 'Taking part is voluntary, and leaving must be free and easy. Pressure or pay to stay undermines consent. Her data are handled as the form promised.',
        },
      },
      { say: 'Now the protocol: the written script every session follows. Same words, timing and room. If sessions differ, you cannot tell what caused a result.' },
      { say: 'Order matters too. If everyone walks first, practice or tiredness could look like a walk effect. So half walk first, half sit first: counterbalancing.' },
      {
        solve: {
          title: 'Counterbalance',
          prompt: 'Jo has 24 volunteers and two orders, walk first and sit first. She wants equal numbers in each order. How many volunteers go in each order?',
          answer: 12,
          unit: 'volunteers',
          hints: [
            'Two orders, equal numbers, 24 people in all.',
            'Divide 24 by 2.',
          ],
          solution: '24 ÷ 2 = 12 volunteers per order. With equal halves, any effect of order cancels out when you compare the two conditions.',
          after: 'Twelve each. Any practice effect now falls evenly on both conditions.',
        },
      },
      { say: 'This is why a lab assistant never decides who goes first by feel. A fixed schedule, written down in advance, protects the study from your hunches.' },
      {
        say: 'Keep the data in a spreadsheet, one row per session. Use an ID, never a name, and log anything odd, like noise or a late start.',
        board: {
          title: 'Logging data',
          lines: [
            'One row per session; one column per fact',
            'Use an ID like P07, never a name',
            'Record condition, order, date and score',
            'Note anything odd: noise, late start, interruption',
            'Keep the file in the lab’s folder, not on your phone',
          ],
        },
      },
      {
        solve: {
          title: 'Mean and gap',
          prompt: 'Four volunteers recalled these numbers of words after sitting: 9, 12, 10, 13. After the walk they recalled: 11, 13, 12, 14. By how much is the walk mean higher than the sit mean?',
          answer: 1.5,
          tolerance: 0.05,
          unit: 'words',
          hints: [
            'Find each mean: add the four scores and divide by 4.',
            'Sit: 44 ÷ 4 = 11. Walk: 50 ÷ 4 = 12.5. Subtract.',
          ],
          solution: 'Sit: (9 + 12 + 10 + 13) ÷ 4 = 44 ÷ 4 = 11. Walk: (11 + 13 + 12 + 14) ÷ 4 = 50 ÷ 4 = 12.5. The gap is 12.5 − 11 = 1.5 words.',
          after: 'A gap of 1.5 words. Whether it means anything is for the lead researcher, with all 24.',
        },
      },
      { say: 'With four people, 1.5 words could be chance. Dr. Okoro will run a statistical test on all 24. Your job is to keep the data trustworthy.' },
      {
        lab: {
          title: 'Two observers, one tally',
          at: 1,
          intro: 'Come to the one-way glass. Tomas and a second coder each counted the same tape. Let us see whether their counts agree.',
          steps: [
            {
              do: 'Read the two totals',
              see: 'Both watched a 10-minute tape of a child at play and ticked each time the child shared a toy. Tomas counted 18 shares. The second observer counted 19.',
            },
            {
              do: 'Decide what to do',
              ask: 'The totals differ. What is the best next step?',
              replies: [
                'Take the higher count',
                'Average them and move on',
                'Compare event by event and talk through the gaps',
              ],
              right: 2,
              why: 'Totals can match by luck while the two lists disagree. Comparing event by event finds the unclear cases so the definition of sharing can be tightened.',
            },
            {
              do: 'Compare the tick lists',
              see: 'Of the 20 events that either of them marked, the two agree on 17. They disagree on 3.',
            },
            {
              do: 'Work out the agreement',
              ask: 'What percent agreement is that?',
              replies: [
                '70 percent',
                '85 percent',
                '17 percent',
                '3 percent',
              ],
              right: 1,
              why: '17 agreements out of 20 events is 17 ÷ 20 = 0.85, or 85 percent. Higher agreement means the measure is more reliable.',
            },
            {
              do: 'Write the rule',
              see: 'All three disagreements are "handed over a toy while the child was crying." They agree it is unclear, and write a rule: handing over counts only if the child lets go.',
            },
          ],
          record: 'In your own words: why does a clear written definition matter when two people count?',
          after: 'Reliable counts need a clear definition and a check of agreement. Any lab values that skill.',
        },
      },
      { say: 'Last, the debrief. When a session ends, tell the person what the study was about, thank them and take questions. If a task hid its aim, explain why.' },
      {
        check: {
          ask: 'Which header row is best for the study log in the spreadsheet?',
          replies: [
            'Name, phone number, notes',
            'Nickname, mood, favorite word',
            'Date, weather',
            'ID, condition, order, date, words recalled, notes',
          ],
          right: 3,
          why: 'Each row needs an ID instead of a name and the facts that tell the analysis what happened: condition, order, date, score and anything odd.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must every session follow the same protocol?',
          look: ['same', 'script', 'cause', 'compare', 'chance'],
          model: 'If sessions differ, I cannot tell whether a result came from the condition or from how I ran it. A fixed script keeps everything the same except the one thing being tested, so I can compare fairly.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next is the last job case: choices, nudges and artificial intelligence, where psychology meets products that millions of people use.' },
    ],
    recap: [
      'Informed consent comes first: say what the study is, that it is voluntary, who sees the data, and let anyone leave. An IRB reviews studies on people.',
      'A protocol keeps every session the same. Counterbalancing spreads order effects evenly across conditions.',
      'Log one row a session, with an ID instead of a name, and note anything odd. Your job is trustworthy data, not conclusions.',
      'When two people count, compare event by event and report percent agreement, then tighten the definition.',
    ],
    words: [
      { term: 'protocol', means: 'the written script every session of a study follows' },
      { term: 'informed consent', means: 'a person’s free yes, given after knowing what the study involves' },
      { term: 'IRB', means: 'a review board that checks studies on people before they begin' },
      { term: 'counterbalancing', means: 'varying the order of conditions across participants' },
      { term: 'reliability', means: 'how consistent a measure is, for example between two observers' },
      { term: 'debrief', means: 'the explanation given to a participant after the session' },
    ],
    homework: {
      deed: 'Write a protocol and consent script for a tiny recall demo',
      how: '1. Pick a harmless demo: recalling 12 common words after hearing them once. 2. Write a one-page protocol: what you will say, the timing and the scoring rule. 3. Write a short consent script: what it is, five minutes, voluntary, can stop any time, no names kept. 4. Run it with one adult who agrees, then debrief. Do not ask about health or private matters. 5. Log it in a sheet with an ID, not a name. This is a classroom demo: real research on people needs an ethics board’s approval.',
      link: 'https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'psy302-12',
    title: 'On the job: choices, nudges and AI',
    minutes: 14,
    goals: [
      'Read an A/B test, including what happens after the sign-up',
      'Tell a fair nudge from a dark pattern using a simple test',
      'Guard against over-trusting fluent AI output, and write a recommendation',
    ],
    steps: [
      {
        say: 'Advertising, product design and AI lean on one fact from this class: how options are shown changes what people choose. That power needs rules.',
        board: {
          title: 'PSY 302 · Lesson 12: On the job, choices, nudges and AI',
          lines: [
            'The request: raise sign-ups; review an AI tool',
            'Tools: an A/B test table, a short recommendation note',
            'Standards: honest design, an easy way out',
            'Result: a recommendation your manager can act on',
          ],
        },
      },
      {
        say: 'The strongest nudge is the default. In a well-known study of European countries, where donation was the default, far more people were registered.',
        board: {
          title: 'Defaults and nudges',
          lines: [
            'A default is what happens if the person does nothing',
            'Most people keep the default: effort, inertia, trust',
            'Organ donation: opt-out countries show far higher consent',
            'Nudge: a design change that steers without banning',
            'A fair nudge: open, easy to refuse, helps the person',
          ],
        },
      },
      { say: 'Defaults work because deciding takes effort, and many read the setting as advice. Used well they help: auto-enrollment raised retirement sign-ups.' },
      {
        say: 'The case. Lena manages a small fitness app. She wants more newsletter sign-ups: a pre-ticked box, or an unticked box with a benefit line?',
        board: {
          title: 'The case: the sign-up box',
          lines: [
            'Lena manages a small fitness app',
            'She asks: "How do we get more sign-ups?"',
            'Idea A: a pre-ticked box in the form',
            'Idea B: an unticked box with a benefit line',
            'You test, then recommend',
          ],
        },
      },
      {
        check: {
          ask: 'Why would a pre-ticked box raise sign-ups, and what is the risk?',
          replies: [
            'It improves the newsletter; there is no risk',
            'People leave the default alone, so some join without meaning to and may be annoyed',
            'Pre-ticked boxes are always illegal',
            'It teaches people to read forms',
          ],
          right: 1,
          why: 'A default gets many people to stay put, so sign-ups rise, but some never chose it. Those people mark it spam or leave. Some places also bar pre-ticked consent, so check your region.',
        },
      },
      { say: 'The standard tool is the A/B test: show A to some visitors and B to others, chosen at random, and compare. Random choice keeps the groups alike.' },
      {
        solve: {
          title: 'Compare the versions',
          prompt: 'Version A (pre-ticked) was shown to 1,000 visitors and 180 signed up. Version B (unticked, with a benefit line) was shown to 1,000 visitors and 120 signed up. How many percentage points higher is version A?',
          answer: 6,
          unit: 'percentage points',
          hints: [
            'Turn each into a percent of 1,000 visitors.',
            'A is 18 percent and B is 12 percent. Subtract.',
          ],
          solution: 'A: 180 ÷ 1,000 = 18 percent. B: 120 ÷ 1,000 = 12 percent. A is 18 − 12 = 6 percentage points higher.',
          after: 'Six points. But a sign-up is not a happy reader. Look at what happens next.',
        },
      },
      { say: 'Six points sounds clear, but it counts only the first click. What the person does a month later is the better measure of whether the design helped.' },
      { say: 'So check the later numbers. Count who is still subscribed after a month, not just who signed up. The next table does exactly that.' },
      {
        lab: {
          title: 'Three sign-up forms',
          at: 0,
          intro: 'Come to the demonstration table. Lena’s forms are laid side by side with a month of results. The numbers are for demonstration.',
          steps: [
            {
              do: 'Read the month’s results',
              see: 'A (pre-ticked): 1,000 visitors, 180 sign-ups, 60 unsubscribed within a month. B (unticked, benefit line): 1,000 visitors, 120 sign-ups, 12 unsubscribed.',
            },
            {
              do: 'Count who stayed',
              ask: 'After a month, how many readers does A still have, and B?',
              replies: [
                'A has 120 and B has 108',
                'A has 180 and B has 120',
                'A has 60 and B has 12',
                'A has 240 and B has 132',
              ],
              right: 0,
              why: 'Readers kept = sign-ups minus unsubscribes. A: 180 − 60 = 120. B: 120 − 12 = 108. The gap shrank from 60 to 12.',
            },
            {
              do: 'Question the winner',
              ask: 'What should make you hesitate to recommend A?',
              replies: [
                'Nothing; more is always better',
                'The color of the checkbox',
                'Many of its readers never chose it, which risks complaints and spam marks',
              ],
              right: 2,
              why: 'A pre-ticked box counts people who never made a choice. They are likelier to complain, mark mail as spam or leave, and that can hurt the sender’s standing.',
            },
            {
              do: 'Try version C',
              see: 'Version C: unticked box, a benefit line, and a first email with a one-click unsubscribe. Sign-ups: 150. Unsubscribed within a month: 15. Readers kept: 135.',
            },
            {
              do: 'Look at the old cancel flow',
              see: 'Lena’s app cancel flow takes five screens, and the button is small gray text. The "Subscribe" button is a single bright click. You flag the gap.',
            },
            {
              do: 'Name it',
              ask: 'What is a design that makes quitting harder than joining called?',
              replies: [
                'A pilot test',
                'A dark pattern: a design that tricks or traps people',
                'A premortem',
              ],
              right: 1,
              why: 'Designs that hide the exit or push people into choices they did not intend are dark patterns. They harm trust and can draw regulators’ attention.',
            },
          ],
          record: 'In your own words: what makes a nudge fair rather than a trap?',
          after: 'A fair nudge helps people do what they would choose, and lets them say no as easily as yes.',
        },
      },
      {
        say: 'Use a simple honesty test on any nudge. Ask whether the person would agree if they saw exactly what you did, and whether no is as easy as yes.',
        board: {
          title: 'The honest-design test',
          lines: [
            'Would they agree if they saw exactly what you did?',
            'Is saying no as easy as saying yes?',
            'Does it serve the person, not just the metric?',
            'Look at later results: unsubscribes, complaints',
            'Traps and hidden costs harm trust, and may be unlawful',
          ],
        },
      },
      { say: 'Now AI. People tend to trust machine output, especially when it reads smoothly. That is automation bias. A fluent wrong answer gets less checking.' },
      {
        check: {
          ask: 'An AI tool drafts a summary of a customer report. It reads smoothly and confidently. Before you use it in a client email, what should you do?',
          replies: [
            'Send it, because smooth writing means it is accurate',
            'Ask the tool if it is sure, and trust the reply',
            'Check only the first line',
            'Check the key facts and numbers against the source',
          ],
          right: 3,
          why: 'Fluency is not accuracy. A tool can state an error in the same calm tone as a fact. You are responsible for what you send, so verify what matters.',
        },
      },
      { say: 'Psychology predicts this failure. A clear paragraph feels sure, the same trap as the rereading illusion. Build a checking step into the workflow.' },
      { say: 'The result: Lena wants a recommendation, not a lecture. Say what you tested, what you found, what you recommend and the one risk. Short paragraphs.' },
      {
        code: {
          title: 'The recommendation to Lena',
          kind: 'write',
          prompt: 'Write a short note to Lena (70 to 170 words). Recommend one sign-up design, give one number from the test, and name one risk or check.',
          starter: 'Lena, go with A. It gets more sign-ups.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Addressed to Lena', uses: 'Lena' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Mentions unsubscribes, complaints or opting out', uses: 'unsubscrib|opt.?out|complain', flags: 'i' },
          ],
          hints: [
            'Open with her name and the design you recommend, in one sentence.',
            'Give a number from the month’s results, such as readers kept or unsubscribes.',
            'End with one risk or check, such as a longer test or the cancel flow.',
          ],
          solution: 'Hi Lena,\n\nI recommend version C: an unticked box with a benefit line, and a first email with a one-click unsubscribe.\n\nThe pre-ticked box (A) got more sign-ups, 180 against 120, but 60 of them unsubscribed within a month, against 12 for B. C got 150 sign-ups and only 15 unsubscribed, so it kept 135 readers who chose to be there, more than A’s 120.\n\nThe risk: this is one month and 1,000 visitors a version, so the gap could move. I would check opens and unsubscribes again next month, and shorten the cancel flow.\n\nThanks,\nAlex',
          review: 'Looks for: a clear recommendation, a number from the results (readers kept, not only sign-ups), one honest risk, and no pressure tactic.',
          after: 'Clear, honest and short. A manager can act on that.',
        },
      },
      {
        note: {
          prompt: 'Write one nudge you meet in daily life, such as a default or a "most popular" label. Is it fair by the honest-design test?',
          example: 'An app pre-selects annual billing. I could change it, but the monthly option is hidden. By the test, it is not quite fair.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Unit 4 begins next: one project, yours, run over four lessons. You will design and run an experiment on how you learn.' },
    ],
    recap: [
      'Defaults are the strongest nudge, because deciding takes effort. They can help people, and they can hide a choice they never made.',
      'In an A/B test, compare the later results too, such as readers kept after a month, not only sign-ups.',
      'Honest-design test: would they agree if they saw what you did, and is no as easy as yes? Dark patterns fail it.',
      'Fluent AI output can be wrong. Check key facts against the source, and put the check into the workflow.',
    ],
    words: [
      { term: 'default', means: 'the option that applies if the person does nothing' },
      { term: 'nudge', means: 'a design change that steers a choice without forbidding any option' },
      { term: 'A/B test', means: 'comparing two versions shown to randomly assigned groups' },
      { term: 'dark pattern', means: 'a design that tricks or traps people into a choice' },
      { term: 'automation bias', means: 'trusting machine output more than it deserves' },
      { term: 'opt-out', means: 'joining by default, with a way to leave' },
    ],
    homework: {
      deed: 'Audit one real nudge and write a recommendation',
      how: '1. Find a real default, a pre-ticked box or a "most popular" label in an app or site you use. 2. Write what it nudges you to do and who gains. 3. Apply the honest-design test: could you say no as easily as yes? 4. Write a recommendation of about 100 words: keep, change or remove it, and what you would measure. 5. Optional: ask an AI tool to summarize a page you know well, and check three of its facts against the page. Paste in nothing private.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'psy302-13',
    title: 'Your project: plan a self-experiment',
    minutes: 14,
    goals: [
      'Turn a vague wish into a question that two methods and one measure can answer',
      'Design a fair comparison: random split, same time, two tests, a written prediction',
      'Write a one-page protocol and a dated prediction before collecting any data',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. Over four lessons you run a real experiment on yourself, to see which study method works better for you. Keep it.',
        board: {
          title: 'PSY 302 · Lesson 13: Your project, plan it',
          lines: [
            'The project: a self-experiment on how you learn',
            'The question: does self-testing beat rereading for me?',
            'The plan: material, method, measures, prediction',
            'Homework: a one-page protocol, written in real life',
          ],
        },
      },
      { say: 'Why yourself? You have a learner on hand. A careful one-person study can teach you something real, if you are honest about its limits.' },
      {
        say: 'Start with the question. A good one names two methods, one measure and a time frame. "What is the best way to study?" is too big for anyone to score.',
        board: {
          title: 'The question',
          lines: [
            'Good: in 2 days, do I recall more from testing or rereading?',
            'It names two methods, one measure, one time frame',
            'Bad: "What is the best way to study?"',
            'Too big, and no one can score it',
            'Make yours small enough to finish in a week',
          ],
        },
      },
      { say: 'Pick real material you need to learn: vocabulary, class facts or a license test. Twenty items is the right size, each with one clear answer.' },
      {
        check: {
          ask: 'Which is the best question for a one-person study of study methods?',
          replies: [
            'How should everyone study?',
            'In two days, do I remember more items from a self-tested set or a reread set?',
            'Is studying good?',
            'Why is rereading so popular?',
          ],
          right: 1,
          why: 'It names the two methods, a measure (items remembered) and a time frame. The others are too big, or cannot be scored by one person in a week.',
        },
      },
      {
        say: 'Now the design. Split the twenty items at random, give both sets the same minutes, and test twice. Write your prediction down before you start.',
        board: {
          title: 'Design choices',
          lines: [
            '20 items, split at random: 10 for each method',
            'Same minutes on each set, say 10',
            'Test from a blank page: recall, not recognition',
            'Test twice: 10 minutes later, and 2 days later',
            'Write your prediction BEFORE you start',
          ],
        },
      },
      { say: 'The random split matters. Give yourself the easy items for one method and you fool yourself. Shuffle, deal two piles, flip a coin for the method.' },
      { say: 'Write a prediction with a confidence, as in Lesson 8: "Self-testing beats rereading by three items at two days. 70 percent sure."' },
      {
        lab: {
          title: 'Plan with Dana',
          at: 2,
          intro: 'Come to the testing table. Dana wants to run this same experiment on herself. Help her fix her plan before she starts.',
          steps: [
            {
              do: 'Read Dana’s plan',
              see: 'Dana has 20 vocabulary words, listed from easy to hard. She will reread the first ten and self-test the last ten, and test once, right after studying.',
            },
            {
              do: 'Find the flaw in the split',
              ask: 'What is the biggest flaw in how she splits the words?',
              replies: [
                'The first ten are easier, so the sets are not matched',
                'Twenty words are too many',
                'Vocabulary cannot be tested',
              ],
              right: 0,
              why: 'If one method gets the easier items, an advantage may come from the items, not the method. Shuffle and deal at random so difficulty spreads evenly.',
            },
            {
              do: 'Read her fixed split',
              see: 'Dana shuffles the cards, deals two piles, and flips a coin to give one pile rereading. She still plans to test only once, right after studying.',
            },
            {
              do: 'Add a test',
              ask: 'What should she add so she can see how well each method lasts?',
              replies: [
                'A second test two days later',
                'A third study method',
                'A bigger font on the cards',
              ],
              right: 0,
              why: 'From Lesson 6, rereading can look good at once and fade, while retrieval practice lasts. Only a later test can show which pattern she has.',
            },
            {
              do: 'Read her final rules',
              see: 'Dana adds ten minutes a pile and no peeking. She writes her prediction on paper first: "Self-testing wins by 3 items, 70 percent sure."',
            },
            {
              do: 'Say why it comes first',
              ask: 'Why write the prediction before starting?',
              replies: [
                'To save time later',
                'So hindsight cannot make her feel she knew it all along',
                'Because the test needs it to run',
              ],
              right: 1,
              why: 'Afterward we tend to feel we expected whatever happened. A dated written prediction keeps a record of what she really believed.',
            },
          ],
          record: 'In your own words: which two or three things will you keep the same across both methods?',
          after: 'Fair comparisons change one thing and hold the rest still. That is the heart of every experiment.',
        },
      },
      { say: 'Notice what Dana changed: how she split, when she tested, and when she wrote her prediction. All three protect the result from her own hopes.' },
      {
        say: 'A word on honesty. It is your own time and data, so risk is tiny. But the first rule still holds: never change the plan after seeing results.',
        board: {
          title: 'Ethics and honesty',
          lines: [
            'It is your own data and time, so risk is tiny',
            'Do not test other people without their agreement',
            'Do not change the plan after you see the results',
            'Write down what could go wrong with your design',
            'Say what one person’s data cannot show',
          ],
        },
      },
      {
        check: {
          ask: 'After the test, your prediction turns out wrong. What do you do with your plan and prediction?',
          replies: [
            'Rewrite the prediction so it looks right',
            'Drop the unlucky items from the result',
            'Keep the prediction as written, report the result, and learn from the gap',
            'Run it again and report only the better run',
          ],
          right: 2,
          why: 'A prediction proved wrong is information. Changing it, trimming items or reporting only the better run would turn an experiment into a story you like.',
        },
      },
      { say: 'One limit to name now: it is one person and twenty items. Your result will tell you about you, this material and this week, not a rule for everyone.' },
      {
        solve: {
          title: 'The time budget',
          prompt: 'You study each set of 10 items for 10 minutes. The first test takes about 5 minutes for both sets, and the second test takes about 5 minutes. About how many minutes of work is that in all?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Study time is 10 + 10 minutes.',
            'Add the two tests: 5 + 5 minutes.',
          ],
          solution: '20 minutes of study, plus 5 for the first test, plus 5 for the second: 30 minutes across two days.',
          after: 'Thirty minutes. Small enough to finish, big enough to teach you something.',
        },
      },
      { say: 'Thirty minutes is deliberate. A project you can finish teaches more than a grand one you drop. Keep it small, and keep it honest.' },
      {
        code: {
          title: 'Write your hypothesis',
          kind: 'write',
          prompt: 'Write your prediction in two or three sentences. Name the two methods, the measure and the time, say how many items you expect the winner to lead by, and how sure you are.',
          starter: 'I think one way will work better.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names self-testing', uses: 'self-test|retriev|test myself', flags: 'i' },
            { name: 'Names rereading', uses: 'reread', flags: 'i' },
            { name: 'Gives a confidence in percent', uses: '(percent|%)', flags: 'i' },
            { name: 'Gives the time frame', uses: '(two days|2 days|day 2)', flags: 'i' },
          ],
          hints: [
            'Say which method you expect to win, and over what delay.',
            'Give a number of items out of ten that the winner should lead by.',
            'End with how sure you are, in percent.',
          ],
          solution: 'I predict that after two days I will recall more items from the set I self-tested than from the set I reread. I expect the self-tested set to lead by three or more items out of ten. I am about 70 percent sure, because rereading often makes me feel I know things when I do not.',
          review: 'Looks for: both methods named, the measure and the delay, a size of difference, and an honest percent of confidence.',
          after: 'A prediction you can be wrong about. That is what makes it an experiment.',
        },
      },
      {
        note: {
          prompt: 'Describe your material and why you chose it. How will you know each item has one clear right answer?',
          example: 'Twenty Spanish words from this week’s class. Each card has an English cue and one Spanish answer, so I can mark it right or wrong.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you run it. Have your twenty cards and your written protocol ready, and do not look at the answers early.' },
    ],
    recap: [
      'A good project question names two methods, one measure and a time frame, and is small enough to finish in a week.',
      'Fair comparison: split the items at random, give both sets the same time, and test twice, soon and after two days.',
      'Write the prediction with a confidence before you start, and never change it after seeing the results.',
      'Name the limits now: one person, twenty items, one week. The result is a clue about you, not a rule for everyone.',
    ],
    words: [
      { term: 'hypothesis', means: 'a prediction you can test and be wrong about' },
      { term: 'random assignment', means: 'splitting items or people into groups by chance' },
      { term: 'confound', means: 'something besides the method that could explain a difference' },
      { term: 'protocol', means: 'the written steps you will follow exactly' },
      { term: 'blank-page test', means: 'recall tested with a cue only, no answers in view' },
    ],
    homework: {
      deed: 'Write a one-page protocol and a dated prediction',
      how: '1. Choose 20 things you need to learn, each with one clear answer, on index cards or one sheet. 2. Shuffle them, deal two piles of ten, and flip a coin: heads, pile 1 is reread and pile 2 is self-tested. 3. Write one page: your question, materials, the 10-minute rule for each method, the two tests (after 10 minutes and after 2 days) and what you keep the same. 4. Write your prediction with a confidence percent and the date. 5. Keep the page: you will use it in the next three lessons.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'psy302-14',
    title: 'Your project: run it and log it',
    minutes: 14,
    goals: [
      'Run both study sessions and the first test exactly as planned',
      'Keep a log of times, interruptions and scores, and score from blank pages',
      'Handle a slip honestly instead of hiding it',
    ],
    steps: [
      {
        say: 'You have a plan. Now the quiet part: following it. Most projects fail here, not because the idea was bad, but because the steps drift.',
        board: {
          title: 'PSY 302 · Lesson 14: Your project, run it and log it',
          lines: [
            'Run the study exactly as planned',
            'Log times, interruptions and what went wrong',
            'Test from a blank page, with no peeking',
            'Score honestly, and write down the odd things',
          ],
        },
      },
      {
        say: 'On day 0 you study set one by rereading. For set two you cover the answers, quiz yourself, check each one, and cycle the misses back in.',
        board: {
          title: 'Session day (day 0)',
          lines: [
            'Phone off, same room, a timer for each set',
            'Method R: read each item, then reread, 10 minutes',
            'Method T: see the cue, answer from memory, check',
            'Both sets get the same ten minutes',
            'Write the start time and any interruption',
          ],
        },
      },
      { say: 'Use a timer for each set. Same ten minutes. If the phone rings, stop the timer and note it. Clean data is better than a nice story.' },
      {
        check: {
          ask: 'Halfway through the self-test set a call comes, and you talk for six minutes. What should you do?',
          replies: [
            'Ignore it and carry on',
            'Count the six minutes as study time',
            'Drop that set from the project',
            'Pause the timer, note the call, and finish the ten minutes afterward',
          ],
          right: 3,
          why: 'Both sets must get the same study minutes. Stopping the timer keeps that true, and the note tells you later what happened.',
        },
      },
      { say: 'The first test comes ten minutes later. Do something unrelated first, like a chore. Then turn over each cue and write the answer from memory.' },
      { say: 'Before you go to the bench, check your own kit: cards, timer, a pen, the answer sheets and your written prediction. Then watch Dana run hers.' },
      {
        lab: {
          title: 'Run a session with Dana',
          at: 2,
          intro: 'Come to the testing table. Dana is running her own session. Watch for the slips that could spoil her results.',
          steps: [
            {
              do: 'Watch the self-test set',
              see: 'Her timer reaches 8 minutes on the self-test set. Then she peeks at the rereading set’s answers "just to check one."',
            },
            {
              do: 'Decide about the peek',
              ask: 'What should Dana do about the peek?',
              replies: [
                'Say nothing; one peek is nothing',
                'Record the peek and mark that item, so the scoring can account for it',
                'Throw out the whole experiment',
                'Peek at the others to be fair',
              ],
              right: 1,
              why: 'Hiding a slip hides a possible cause. Logging it and marking the item lets her decide, before she sees the totals, how to score it.',
            },
            {
              do: 'Read the first test',
              see: 'Ten minutes later Dana tests. She gets 6 of 10 from the reread set and 5 of 10 from the self-test set. She frowns: "It feels like rereading won."',
            },
            {
              do: 'Judge the early score',
              ask: 'Should Dana change her plan because of this score?',
              replies: [
                'Yes; rereading wins, so stop self-testing',
                'Yes; drop the self-test set',
                'No; the two-day test is still to come',
              ],
              right: 2,
              why: 'The plan has a second test for a reason: the two methods can differ with delay. One early score is not the result, and the plan was set before it.',
            },
            {
              do: 'Read the day-2 test',
              see: 'Two days later Dana tests again from blank pages: 2 of 10 from the reread set, 5 of 10 from the self-test set.',
            },
            {
              do: 'Fill in her log row',
              see: 'Her sheet records Day 0, 10-minute and Day 2 scores for each method, plus a notes column that says "peeked once."',
            },
          ],
          record: 'In your own words: what could go wrong in your own session, and how will you log it?',
          after: 'Dana’s numbers are made up. Yours will be real, and the log is what makes them worth trusting.',
        },
      },
      { say: 'Notice what Dana did right: she noted the peek, kept the plan after an early score, and logged one row. Nothing clever, only careful.' },
      {
        say: 'Set up the table before you collect: two methods, two tests, items right out of ten, and a notes column. Keep the answer sheets to re-score.',
        board: {
          title: 'Your data table',
          lines: [
            'Rows: Method R and Method T',
            'Columns: right at 10 minutes, right at day 2',
            'Add: minutes studied, interruptions, notes',
            'Keep the raw answer sheets, not only totals',
            'Mark by a rule you wrote in advance',
          ],
        },
      },
      {
        solve: {
          title: 'Retention',
          prompt: 'Method T: 7 items right at 10 minutes and 6 right at day 2. What percent of the first score did you keep at day 2? Round to the nearest whole percent.',
          answer: 86,
          tolerance: 0.6,
          unit: 'percent',
          hints: [
            'Retention is the later score divided by the earlier one.',
            'Divide 6 by 7, then multiply by 100.',
          ],
          solution: '6 ÷ 7 = 0.857, about 86 percent. Retention is the day-2 score as a share of the 10-minute score.',
          after: 'Retention shows how fast something fades, which a single test cannot.',
        },
      },
      { say: 'Retention is also fair across sets. A set that starts high has more to lose, so the share it keeps is a fairer second yardstick beside the raw drop.' },
      { say: 'Notice the table does not say which method won. Do not decide yet. Finish both tests first. A project is fair when the rules came before the numbers.' },
      {
        check: {
          ask: 'Method R gets 8 of 10 at 10 minutes and Method T gets 6 of 10. A friend says, "So rereading is better." What is the best reply?',
          replies: [
            'Not yet: the day-2 test shows what lasts, so wait for it',
            'Agreed; rereading is better',
            'The experiment is invalid now',
            'Self-testing always wins, whatever the numbers',
          ],
          right: 0,
          why: 'The plan has two tests so you can see both the early and the lasting result. A single early number answers only part of the question.',
        },
      },
      {
        say: 'Do the day-2 test at about the same time of day as the first. Sleep, mood and coffee all change recall. Note any big difference, like a bad night.',
        board: {
          title: 'Day-2 checklist',
          lines: [
            'Same time of day as the first test, if you can',
            'Cues only; answers face down',
            'Write each answer before you check any',
            'Score by the rule you wrote, then total',
            'Note sleep, mood or anything that stood out',
          ],
        },
      },
      { say: 'If something goes wrong, like a missed test day, do not hide it. Note it and test as soon as you can. A late test is still data if logged.' },
      {
        note: {
          prompt: 'Write the exact times for your day-0 session, your 10-minute test and your day-2 test, and one thing you will do to avoid peeking.',
          example: 'Day 0 at 7 PM. Ten-minute test at 7:30. Day-2 test at 7 PM. I will keep the answer side of the cards face down in an envelope.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you check what you found. Bring your table and your answer sheets, and your prediction, still written as you first wrote it.' },
    ],
    recap: [
      'Follow the plan exactly: a timer for each set, the same minutes, a blank-page test, and no peeking.',
      'Log the start times, interruptions and slips. A slip written down can be handled. A hidden one spoils the result.',
      'Keep the raw answer sheets and mark by a rule written in advance, so scoring does not bend to your hopes.',
      'Do not judge the early score alone. The day-2 test shows what lasts, and retention shows how fast things fade.',
    ],
    words: [
      { term: 'retention', means: 'the later score as a share of the earlier score' },
      { term: 'peeking', means: 'looking at answers during study or testing when you should not' },
      { term: 'data log', means: 'the record of what you did, when and what you scored' },
      { term: 'scoring rule', means: 'a rule written in advance for marking an answer right or wrong' },
      { term: 'deviation', means: 'any departure from the written plan, noted in the log' },
    ],
    homework: {
      deed: 'Run your day-0 session and first test, and log them',
      how: '1. Follow your protocol: study set one by rereading for 10 minutes and set two by self-testing for 10 minutes, with a timer. 2. Log the start time and every interruption. 3. Wait ten minutes doing something unrelated, then test from blank pages and score each set. 4. Enter the scores in your table. 5. Two days later test again, score, and enter the results. Keep the answer sheets.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'psy302-15',
    title: 'Your project: check and improve it',
    minutes: 14,
    goals: [
      'Read your numbers as gaps, retention and item counts, without overreading them',
      'List the threats to your result, and compare it with your prediction',
      'Plan round two by changing one thing',
    ],
    steps: [
      {
        say: 'You have numbers. Now check them. The hardest part of a study is not collecting data. It is not believing what you hoped to see.',
        board: {
          title: 'PSY 302 · Lesson 15: Your project, check and improve it',
          lines: [
            'Read the numbers without fooling yourself',
            'Ask what else could explain them',
            'Compare the result with your prediction',
            'Plan round two: change one thing',
          ],
        },
      },
      {
        say: 'A worked example. Method R scored 7, then 3. Method T scored 6, then 5. At ten minutes R led by one. At day two T led by two. Look at both gaps.',
        board: {
          title: 'Worked example',
          lines: [
            'Method R: 7 of 10 at 10 minutes, 3 of 10 at day 2',
            'Method T: 6 of 10 at 10 minutes, 5 of 10 at day 2',
            'Day 2: T leads by 2 items, or 20 percentage points',
            'At 10 minutes R led by 1 item',
            'Retention: R kept 43 percent, T kept 83 percent',
          ],
        },
      },
      { say: 'So what do we claim? Carefully: in this test, the self-tested set kept more at two days. Not "better for everyone." One person, ten items a set.' },
      { say: 'A small sample is shaky. One item is ten points. One more lucky guess would turn a gap of two into a gap of one. Always say how big one item is.' },
      {
        solve: {
          title: 'Size of the gap',
          prompt: 'Each set has 10 items, so one item is worth 10 percentage points. At day 2, method T scored 5 of 10 and method R scored 3 of 10. By how many percentage points does T lead?',
          answer: 20,
          unit: 'percentage points',
          hints: [
            'Turn each score into a percent of 10 items.',
            '5 of 10 is 50 percent. 3 of 10 is 30 percent.',
          ],
          solution: '5 of 10 is 50 percent and 3 of 10 is 30 percent. T leads by 20 percentage points, which is two items.',
          after: 'Twenty points sounds big. It is two items. Say both.',
        },
      },
      { say: 'Say both numbers in your report. Percentage points show the size of the gap, and the item count keeps you honest about how little rests on it.' },
      {
        check: {
          ask: 'Self-testing led by two items out of ten at day 2. Which statement is the most honest?',
          replies: [
            'This proves self-testing is better for everyone',
            'Self-testing won, so rereading is useless',
            'In my test the self-tested set led by two items; it is one person and a small sample',
            'The result is meaningless, since it is only one person',
          ],
          right: 2,
          why: 'It reports what happened and names the limit. The first two overclaim, and the last throws away a real clue that a larger test could check.',
        },
      },
      {
        say: 'Now play devil’s advocate against your own result. List other reasons it could look this way. Each is a threat, and each can be fixed in round two.',
        board: {
          title: 'What else could explain it?',
          lines: [
            'Item difficulty: were the two sets truly matched?',
            'Order: was one set studied when you were fresher?',
            'Sleep or time of day; the first test is extra practice too',
            'Peeking, interruptions or uneven minutes',
            'Luck: a few items went right or wrong by chance',
          ],
        },
      },
      {
        lab: {
          title: 'Spot the flaw behind the glass',
          at: 1,
          intro: 'Come to the one-way glass. Tomas has a classmate’s study plan and result. Find what weakens it.',
          steps: [
            {
              do: 'Read Sam’s plan and result',
              see: 'Sam studied 20 words. He reread the first ten at night and self-tested the last ten in the morning. At day 2 he got 4 of 10 on the first set and 8 of 10 on the second.',
            },
            {
              do: 'Find the flaw',
              ask: 'Which flaw makes Sam’s result hard to trust?',
              replies: [
                'Method and time of day changed together, so he cannot tell which mattered',
                'He used twenty words',
                'He tested at day 2',
              ],
              right: 0,
              why: 'Night against morning is a second difference besides the method. When two things change together, the result cannot be pinned on either one.',
            },
            {
              do: 'Read Tomas’s fix',
              see: 'Tomas suggests: shuffle the words, deal two piles, and study both in the same session, one right after the other, switching which goes first on later days.',
            },
            {
              do: 'Judge the fix',
              ask: 'Why does switching which pile goes first help?',
              replies: [
                'It shortens the study',
                'It lets him peek at answers',
                'It makes the words easier',
                'It cancels any advantage of being fresher in the first slot',
              ],
              right: 3,
              why: 'Whichever pile goes first may get fresher attention. Alternating spreads that advantage evenly over both methods.',
            },
            {
              do: 'Read Sam’s prediction note',
              see: 'Sam writes his prediction, 75 percent sure, before the new round. In round one he wrote none, and afterward he said, "I knew it would work."',
            },
            {
              do: 'Name the missing piece',
              ask: 'What did the missing prediction allow in round one?',
              replies: [
                'A better memory',
                'A longer test',
                'Hindsight bias: saying he knew it all along',
              ],
              right: 2,
              why: 'Without a written prediction he could rewrite his past belief to match the result. Hindsight makes outcomes feel obvious after they happen.',
            },
          ],
          record: 'In your own words: which flaw is most likely in your own plan, and how can you check?',
          after: 'Every flaw you find in your own design is a fix for round two, not a failure.',
        },
      },
      { say: 'Notice Tomas fixed each flaw with a rule: match the sets, switch the order, write the prediction down. Good method is good rules set early.' },
      { say: 'For scoring, mark each blank-page answer right or wrong by the rule you wrote in advance. If you re-score later, use the same rule.' },
      { say: 'Compare with your prediction. If it said three items and you got two, say so. If rereading won, say that. The gap is what you learned.' },
      {
        check: {
          ask: 'Your result was the opposite of your prediction. What belongs in your report?',
          replies: [
            'Only the data that agree with the plan',
            'The prediction as written, the result, and your best explanation of the gap',
            'A new prediction that matches the result',
            'A note that the study failed',
          ],
          right: 1,
          why: 'A wrong prediction is a finding. Report what you wrote, what happened and why you think they differ. Silence or a rewrite would hide what you learned.',
        },
      },
      {
        say: 'Round two: change one thing. More items, a longer delay, other material, or a friend who agrees to try it. Only one, so you see what moved.',
        board: {
          title: 'Version two: change one thing',
          lines: [
            'More items: 30 a set makes one item matter less',
            'A longer delay: a week, not only 2 days',
            'Different material, to see whether it holds',
            'A friend who agrees to repeat it',
            'Change ONE thing, so you know what caused any change',
          ],
        },
      },
      { say: 'If rereading won for you, that is a real finding about you, this material and this week. Report it. Honest data beat a happy story every time.' },
      {
        explain: {
          ask: 'In your own words: why is two items out of ten not enough to say a method is better for everyone?',
          look: ['small', 'sample', 'one person', 'chance', 'luck', 'item'],
          model: 'With ten items a set, one lucky or unlucky item shifts the result by ten points. It is one person on one material in one week, so chance or other things could explain the gap. It is a clue for me, not a rule for everyone.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the last lesson: finish the project, put it on one page, and learn how to show it to someone who might hire or teach you.' },
    ],
    recap: [
      'Read gaps in items and in percentage points, and add retention. Always say how big one item is.',
      'List the threats: unmatched items, order, sleep, peeking, luck. Each one is a fix for round two.',
      'Report the prediction as written next to the result. A gap between them is what you learned.',
      'Round two changes one thing only: more items, a longer delay, other material, or a second person.',
    ],
    words: [
      { term: 'sample size', means: 'how many items or people the result rests on' },
      { term: 'percentage points', means: 'the difference between two percents' },
      { term: 'threat to validity', means: 'a reason the result might not mean what it seems' },
      { term: 'hindsight bias', means: 'feeling after the fact that you knew what would happen' },
      { term: 'replication', means: 'running the study again to see whether it holds' },
    ],
    homework: {
      deed: 'Score, compare, list threats and plan round two',
      how: '1. Finish your day-2 test and score both sets. 2. For each method compute: the 10-minute score, the day-2 score, retention (day 2 divided by 10 minutes) and the gap in percentage points. 3. Put your original prediction next to the result. 4. List three threats to your result and say how big one item is. 5. Write a round-two plan that changes one thing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'psy302-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Write a one-page report with a clear chart and honest limits',
      'Put the project on a résumé, in a portfolio and in a one-minute interview story',
      'Name the next steps for learning more about the mind and research',
    ],
    steps: [
      {
        say: 'You have a result and a round-two plan. Now finish it so someone can read it in two minutes. A project that is not shown is a project half done.',
        board: {
          title: 'PSY 302 · Lesson 16: Your project, finish it and show it',
          lines: [
            'A one-page report anyone can read',
            'A chart that shows the result at a glance',
            'The résumé line and the interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report has five parts, all on one page: question, method, results, what you learned with its limits, and the next step. Keep each short.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: one sentence',
            'Method: how you split, studied and tested',
            'Results: a small table and one chart',
            'What I learned, and the limits (one person, ten items)',
            'Next step: your round-two plan',
          ],
        },
      },
      { say: 'Make one chart: two bars a method, at ten minutes and day two, with the number on each bar. Start the axis at 0 and label it "items right out of 10."' },
      {
        solve: {
          title: 'Read the chart',
          prompt: 'A chart shows Method R: 7 items right at 10 minutes and 3 at day 2. Method T: 6 at 10 minutes and 5 at day 2. How many items did Method R lose between the two tests?',
          answer: 4,
          unit: 'items',
          hints: [
            'R started at 7 and ended at 3.',
            'Subtract: 7 minus 3.',
          ],
          solution: 'R went from 7 to 3, so it lost 7 − 3 = 4 items. T went from 6 to 5, so it lost only 1 item.',
          after: 'Four lost against one. A reader sees that in five seconds if the bars carry numbers.',
        },
      },
      { say: 'A chart is an argument made of bars. Every choice, from the title to the axis, should help a stranger see the result without asking you.' },
      {
        check: {
          ask: 'Which title is best for your chart?',
          replies: [
            'Study methods',
            'My results',
            'Why self-testing wins',
            'Items recalled out of 10, by method, at 10 minutes and at day 2',
          ],
          right: 3,
          why: 'A good title says what is measured and when. "Why self-testing wins" claims more than ten items can show, and the other two say nothing.',
        },
      },
      {
        say: 'On a résumé, name what you did in plain verbs: designed, ran, analyzed, wrote. Give the size, and do not claim more than you showed.',
        board: {
          title: 'On a résumé',
          lines: [
            'Designed and ran a controlled self-experiment on study methods',
            'Split 20 items at random; tested recall at 10 minutes and 2 days',
            'Analyzed results in a spreadsheet; wrote a one-page report',
            'Keep it honest: name the sample and the limits',
            'Keep the sheet and report in one shared folder',
          ],
        },
      },
      { say: 'Do not write "proved" or "discovered." Write "found that, in my test." Employers in research and design like hearing that you know your limits.' },
      {
        say: 'In an interview, tell it in four beats: situation, task, what you did, result. Then add what you would change. It takes about a minute.',
        board: {
          title: 'Say it in an interview',
          lines: [
            'Situation: I wanted to know how I study best',
            'Task: compare self-testing with rereading fairly',
            'Action: random split, same minutes, two tests, a written plan',
            'Result: in my test, one method kept more (say your numbers)',
            'Learned: what I would change in round two',
          ],
        },
      },
      {
        lab: {
          title: 'Present it at the table',
          at: 0,
          intro: 'Come to the demonstration table. Dana has pinned up her one-page report and chart. Help her tighten it before she shows it.',
          steps: [
            {
              do: 'Read Dana’s first draft',
              see: 'Her title says "Self-testing is the BEST way to learn." Her chart has no axis label, and the bars carry no numbers.',
            },
            {
              do: 'Choose what to fix first',
              ask: 'What would you fix first?',
              replies: [
                'Add numbers to the bars and a label to the axis, and tone down the title',
                'Make the title bigger',
                'Add more colors to the bars',
              ],
              right: 0,
              why: 'Numbers and labels let a reader check the claim, and a modest title matches what the data can support. Size and color change neither.',
            },
            {
              do: 'Read her rewrite',
              see: 'Dana retitles it "In my test, self-testing kept more at two days." She adds the numbers, and one sentence on limits: one person, ten items a set.',
            },
            {
              do: 'Judge the new sentence',
              ask: 'Why does the sentence on limits help her?',
              replies: [
                'It makes the report longer',
                'It makes her look unsure',
                'It shows she knows what the data can and cannot show',
                'It hides a mistake',
              ],
              right: 2,
              why: 'Naming limits is what makes a small result credible. Readers trust a writer who says what the data cannot show.',
            },
          ],
          record: 'In your own words: what is the one sentence a reader should take from your report?',
          after: 'Plain claims, honest limits, numbers on the page. That makes a small project credible.',
        },
      },
      { say: 'Ask yourself the interview question once, out loud: what did you do, and what did you find? If it takes more than a minute, trim it.' },
      { say: 'Where does it go? One folder with the report, sheet, chart and protocol. Add it to a portfolio or cover letter. Remove private details first.' },
      { say: 'Show it to one real person: a teacher, friend or mentor. Ask what was unclear. One round of feedback beats an hour of polishing alone.' },
      {
        say: 'Where next? Research methods and statistics help you judge a gap like yours. Make It Stick, by Brown, Roediger and McDaniel, is a good read.',
        board: {
          title: 'What to learn next',
          lines: [
            'PSY 203 Research Methods: sampling, measures, stats',
            'An introductory statistics course: means, spread, tests',
            'UX research or learning design, the jobs from Unit 3',
            'Read "Make It Stick" on how learning works',
            'Round two of this project, with a friend',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé bullet and interview answer',
          kind: 'write',
          prompt: 'Write one résumé bullet (one sentence) and a three-sentence interview answer about your project. Name the method, the size and one honest limit.',
          starter: 'I did a study.',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives a size (ten, twenty or a number)', uses: '\\b(10|20|ten|twenty)\\b', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|one person|small sample', flags: 'i' },
            { name: 'Does not claim proof', lacks: '\\b(proved|proof|prove)\\b', flags: 'i' },
          ],
          hints: [
            'Start the bullet with a verb: Designed, ran, analyzed or wrote.',
            'In the answer, say the question, what you did, and the result in your own numbers.',
            'End with one honest limit, such as one person or ten items a set.',
          ],
          solution: 'Designed and ran a self-experiment comparing self-testing with rereading on 20 study items, tracked in a spreadsheet and summarized in a one-page report. I wanted to know how I study best, so I split twenty items at random into two sets, studied each for ten minutes and tested myself at ten minutes and two days. In my test the self-tested set kept more at two days. It is one person and ten items per set, so next I would use more items and ask a friend to repeat it.',
          review: 'Looks for: a bullet that opens with a verb, the method and size, a result stated carefully, and one honest limit. No claim of proof.',
          after: 'Specific, honest and short. That is a project someone can believe.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a small project credible to a stranger?',
          look: ['honest', 'limits', 'numbers', 'method', 'plain'],
          model: 'It says exactly what I did, shows the numbers, claims only what the data support and names the limits. A stranger can see I did not oversell a small result, so they can trust the rest.',
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is the most honest and useful?',
          replies: [
            'Proved that self-testing is the best way to study',
            'Studied memory',
            'Designed and ran a self-experiment on study methods: 20 items, two tests, one-page report',
            'Expert in cognitive psychology research',
          ],
          right: 2,
          why: 'It uses plain verbs, says what was done and how big, and claims nothing it did not show. "Proved" and "expert" overclaim, and "studied memory" says nothing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the class. You can test attention and memory, spot and correct bias, work in the jobs that use them, and run a study of your own. Well done.' },
    ],
    recap: [
      'A one-page report has five parts: question, method, results with one clear chart, what you learned with limits, and the next step.',
      'On a résumé use plain verbs and size, and say "found that, in my test." Never claim you proved something.',
      'Tell the interview story in four beats: situation, task, action, result, then what you would change.',
      'Keep the report, sheet, chart and protocol in one folder, show it to one person, and plan round two or a statistics course next.',
    ],
    words: [
      { term: 'one-page report', means: 'a short write-up: question, method, results, limits, next step' },
      { term: 'axis label', means: 'the words that say what a chart’s numbers measure' },
      { term: 'portfolio', means: 'a collection of your work, shown to teachers or employers' },
      { term: 'STAR story', means: 'situation, task, action, result: a way to tell an experience' },
      { term: 'overclaim', means: 'saying your data show more than they do' },
    ],
    homework: {
      deed: 'Finish your report, chart and résumé line, and show someone',
      how: '1. Make one chart from your table: bars for each method at 10 minutes and day 2, numbers on the bars, a clear title. 2. Write the one-page report: question, method, results, what you learned with limits, next step. 3. Write one résumé bullet and a three-sentence interview answer. 4. Put the report, chart, sheet and protocol in one folder, with private details removed. 5. Show it to one person and write down one thing they found unclear.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Reading at a busy party, you suddenly hear your own name across the room. Which idea best explains this?',
    replies: [
      'Ignored speech is turned down, not off, and personal words can break through',
      'You were secretly listening to everyone',
      'The filter blocks all unattended speech',
      'Your ears amplify names',
    ],
    right: 0,
    why: 'Treisman’s attenuation idea says unattended messages are turned down, not off. Personally important words have a low threshold, so they can still get through.',
  },
  {
    ask: 'A man looks straight at a motorcycle at an intersection, then pulls out and hits it. He says he never saw it. What is the best explanation?',
    replies: [
      'He has bad eyesight',
      'He was lying about looking',
      'Motorcycles are invisible at that distance',
      'Inattentional blindness: attention was elsewhere, so the bike did not register',
    ],
    right: 3,
    why: 'Looking is not seeing. If attention is on other things, a clear stimulus in plain view can fail to register, the same effect as the gorilla in the passing film.',
  },
  {
    ask: 'A student tries to remember the phone number 5558675309. She groups it as 555, 867 and 5309. What is she doing, and why does it help?',
    replies: [
      'Interference, which clears space in memory',
      'Chunking, which fits more information into limited working memory',
      'Shadowing, which keeps attention on one voice',
      'Priming, which strengthens long-term memory',
    ],
    right: 1,
    why: 'Grouping items into meaningful units is chunking. Working memory holds only about four chunks, so three groups are far easier to hold than ten separate digits.',
  },
  {
    ask: 'Which study method is the best use of what research says about encoding and forgetting?',
    replies: [
      'Reread the chapter four times the night before',
      'Highlight every key sentence in yellow',
      'Write your own examples and quiz yourself, spread over several days',
      'Copy the notes word for word once',
    ],
    right: 2,
    why: 'Making your own examples is deep, meaning-based processing, and self-testing spread over days beats cramming. Rereading and highlighting feel easy but encode shallowly.',
  },
  {
    ask: 'After hearing the words hospital, nurse, doctor, ill, medicine and ward, a listener "remembers" hearing the word sick, which was not said. Why?',
    replies: [
      'Serial position effect',
      'Decay of the list',
      'The theme made "sick" feel familiar, so memory rebuilt it: a false memory',
      'Proactive interference from an old list',
    ],
    right: 2,
    why: 'Each word pointed to the same idea, so the idea was repeatedly activated and then "remembered" as if heard. This is the false memory effect, a sign that memory is rebuilt.',
  },
  {
    ask: 'Four cards show A, B, 2 and 3. The rule: "If a card has a vowel on one side, it has an even number on the other." Which cards must be turned to test it?',
    replies: [
      'A and 2',
      'A and 3',
      'B and 2',
      'All four',
    ],
    right: 1,
    why: 'Only a vowel with an odd number can break the rule. So turn A, which may hide an odd number, and 3, which may hide a vowel. Turning 2 or B cannot disprove it.',
  },
  {
    ask: 'Option A: a sure $40. Option B: a 25 percent chance of $200 and a 75 percent chance of nothing. How do their expected values compare?',
    replies: [
      'A is higher, since $40 is certain and B’s is $0',
      'They are the same at $40 each',
      'B is higher, at $50 against $40',
      'B is $200 and A is $40',
    ],
    right: 2,
    why: 'EV of B = 0.25 × 200 + 0.75 × 0 = $50, which is more than the $40 for sure. Many people still take the sure $40, a sign of risk aversion.',
  },
  {
    ask: 'A surgeon says "90 percent of patients survive this operation." Another says "10 percent die." Patients react differently to the two. Which concept does this show?',
    replies: [
      'Framing',
      'Hindsight bias',
      'The base rate fallacy',
      'Chunking',
    ],
    right: 0,
    why: 'The facts are identical, but one is framed as a gain and the other as a loss. Because losses weigh more heavily, the "die" version feels worse. This is a framing effect.',
  },
  {
    ask: 'A disease affects 1 in 1,000 people. A test catches every case but also gives a false alarm to 5 percent of healthy people. Roughly what fraction of positives are real?',
    replies: [
      'About 95 percent',
      'About 50 percent',
      'About 5 percent',
      'About 2 percent',
    ],
    right: 3,
    why: 'In 1,000 people: 1 real case, and 5 percent of 999 is about 50 false alarms. So about 1 in 51 positives is real, about 2 percent. The rarity of the disease drives it.',
  },
  {
    ask: 'Which habit is best at reducing overconfidence in your own predictions?',
    replies: [
      'Thinking harder about how sure you feel',
      'Asking friends who always agree with you',
      'Reading only the news that confirms your view',
      'Writing your prediction and how sure you are, then checking it later',
    ],
    right: 3,
    why: 'A written record shows your real hit rate and defeats hindsight. Feeling sure, asking agreeable friends and reading agreeing news all feed overconfidence instead.',
  },
  {
    ask: 'A clinic puts its opening hours in a bright box that looks like an ad, and visitors keep phoning to ask when it opens. What best explains this?',
    replies: [
      'Visitors are careless readers',
      'The text is too small to see on any screen',
      'Banner blindness: people have learned to skip what looks like an ad',
      'The hours changed during a blink',
    ],
    right: 2,
    why: 'People skip content that looks like advertising. The fix is plain text near the top with no ad styling, then testing it with a few people.',
  },
  {
    ask: 'A trainer must teach a 12-step process in one afternoon. Which plan best fits what memory research says?',
    replies: [
      'Three chunks of four steps, a try after each, a recall quiz, and short quizzes a day and a week later',
      'One long lecture on all twelve steps, then a handout',
      'Read each step aloud from a slide crowded with text',
      'Give everyone the manual to reread before their next shift',
    ],
    right: 0,
    why: 'Chunks fit working memory, practice and recall build the memory, and spaced quizzes slow forgetting. A lecture, crowded slide or manual asks for no recall.',
  },
  {
    ask: 'Two students study the same material for the same time. One rereads. The other reads once, then tests herself and checks. A week later, who usually remembers more?',
    replies: [
      'The rereader, since the material felt easier',
      'Neither; method does not matter after a week',
      'The rereader, since she saw it more times',
      'The self-tester; retrieval practice tends to last longer although it feels harder',
    ],
    right: 3,
    why: 'Pulling information out of memory strengthens it more than seeing it again. Rereading feels fluent now but fades faster, which is the fluency illusion.',
  },
  {
    ask: 'A condition affects 1 in 100 people. A test catches everyone who has it and wrongly flags 1 in 20 of the healthy. Among 2,000 people, about what share of positives are real?',
    replies: [
      'About 95 percent',
      'About 17 percent',
      'About 50 percent',
      'About 5 percent',
    ],
    right: 1,
    why: 'Of 2,000 people, 20 have it and all test positive. Of the 1,980 healthy, 99 are flagged. That is 20 real out of 119 positives, about 17 percent.',
  },
  {
    ask: 'Four cards each show a color on one side and "stamp" or "no stamp" on the other. Rule: "If a card is red, it says stamp." You see red, blue, stamp, no stamp. Which two must you turn?',
    replies: [
      'Red and stamp',
      'Blue and stamp',
      'Red and no stamp',
      'Blue and no stamp',
    ],
    right: 2,
    why: 'Red must show stamp. No stamp must not be red. Blue cannot break the rule, and a stamp card is fine whatever its color. Test a rule by looking for what could break it.',
  },
  {
    ask: 'You rate 20 answers at 80 percent confidence, and 11 turn out right. What does that show?',
    replies: [
      'You are well calibrated',
      'You are underconfident',
      'Your answers were all luck',
      'You are overconfident: 55 percent right against the 80 percent you claimed',
    ],
    right: 3,
    why: '11 of 20 is 55 percent, far below 80. Well-calibrated confidence would give about 16 right. A prediction log is how you spot the gap.',
  },
  {
    ask: 'In a usability test of five people, four hesitate at the same field, and one says she would prefer a different color. Which should you report first?',
    replies: [
      'The field that stopped four of five people',
      'The color preference, since she said it aloud',
      'Neither; five people is too few to report',
      'Whichever the designer likes best',
    ],
    right: 0,
    why: 'Rank by how many people were affected and whether the task is blocked. What people do outweighs one opinion, and five testers are enough to find the big problems.',
  },
  {
    ask: 'During a lab study, a volunteer says she wants to leave halfway through. What should the research assistant do?',
    replies: [
      'Ask her to finish so the data are complete',
      'Let her go at once, thank her, and handle her data as the consent form promised',
      'Offer extra pay to stay',
      'Keep her in the room but stop recording',
    ],
    right: 1,
    why: 'Taking part is voluntary, and a person may stop at any time. Pressure or pay to stay undermines consent. Her data are handled as the form said.',
  },
  {
    ask: 'A site hides its cancel button in tiny gray text behind five screens, while "Subscribe" is one bright click. What is this, and what is the concern?',
    replies: [
      'A good default; it helps people stay informed',
      'A pilot test; it needs more users',
      'Hick’s law at work; there is nothing to change',
      'A dark pattern; it traps people, harms trust, and may break consumer rules',
    ],
    right: 3,
    why: 'Making quitting harder than joining fails the honest-design test: no should be as easy as yes. Dark patterns trap people and can draw regulators’ attention.',
  },
  {
    ask: 'In your self-experiment you give the easy words to the self-test set and the hard words to the reread set. What is wrong with this plan?',
    replies: [
      'The sets are not matched, so any gap could come from the words, not the method',
      'Nothing; hard words need more rereading',
      'Twenty words are too few to test anything',
      'The second test should be shorter',
    ],
    right: 0,
    why: 'Item difficulty is a confound. Shuffle the items and deal them at random so that easy and hard words fall evenly on both methods.',
  },
];
