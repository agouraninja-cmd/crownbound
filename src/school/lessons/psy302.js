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
];
