// THEA 203 — Playwriting. Professor Esperanza Ibarguen, the Stage (the Great Theater).
// Character, want and conflict; dialogue that sounds like people; structure, scenes and
// the ten-minute play; revising from a table read. Its stations: 0 the demonstration
// table (a script, index cards, the professor reading), 1 the wings (Marcus, the stage
// manager, as a cold reader and a second voice), 2 the lighting gallery (Bea, a second
// voice up high). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'thea203-1',
    title: 'Character, want and conflict',
    minutes: 13,
    goals: [
      'Give a character a specific want and something in the way',
      'Tell a want from a need, and say what is at stake',
      'Write a short character sheet that an actor could play',
    ],
    steps: [
      {
        say: 'Welcome to Playwriting. A play is words for other people to speak, in a room full of strangers. First question: what makes a story worth watching?',
        board: {
          title: 'THEA 203 · Lesson 1: Character, want, conflict',
          lines: [
            'Drama begins when someone wants something',
            'Conflict: the want meets an obstacle',
            'Stakes: what is lost if they fail',
            'Want and need are not the same thing',
          ],
        },
      },
      { say: 'The answer is wanting. A person who wants nothing is just someone standing on stage. Someone who wants something badly can hold a room.' },
      { say: 'Next ingredient: something in the way. If the want is easy to get, the scene ends in one line. The obstacle is what keeps the scene going.' },
      {
        say: 'Put them together and you have conflict. It does not mean shouting. It means two forces pulling against each other, and it can be quiet and polite.',
        board: {
          title: 'The basic scene engine',
          lines: [
            'WANT: what the character is trying to get',
            'OBSTACLE: what or who stands in the way',
            'STAKES: what it costs to lose',
            'Together: a scene that needs to happen',
          ],
        },
      },
      { say: 'An actor needs something to play. Actors often call the want an objective. As the writer, you decide it first, so the actor can work from your page.' },
      {
        say: 'A good want is specific and active. "Be happy" cannot be played. "Get Dad to sign the form before he leaves for work" can. Start the want with a verb.',
        board: {
          title: 'Weak and strong wants',
          lines: [
            'Weak: to be happy, to feel better, to be loved',
            'Strong: to get Dad to sign the form tonight',
            'Strong: to hide the broken vase before Mom is home',
            'Test: could an actor DO it in this room, right now?',
          ],
        },
      },
      { say: 'Wants should clash. If both want the same thing and agree to share it, the scene dies. Give each a different want or reason, and let them collide.' },
      {
        check: {
          ask: 'Which want gives an actor the most to play in a scene?',
          replies: [
            'To feel better about life',
            'To be a good person',
            'To talk her brother out of selling their late mother\'s house before the buyer arrives',
            'To be remembered',
          ],
          right: 2,
          why: 'The third want is a specific action with a person to affect, a deadline, and a clear obstacle. The others are moods or goals with nothing the actor can do right now.',
        },
      },
      {
        lab: {
          title: 'Two versions of one scene',
          at: 1,
          intro: 'Come to the wings. Marcus and Bea, down from the gallery, will read one scene twice. Listen for the version you would lean forward to watch.',
          steps: [
            {
              do: 'Hear version A: both characters agree',
              see: 'Marcus: "Can I borrow the car?" Bea: "Sure, take it." Marcus: "Thanks." Bea: "No problem." The scene ends in four lines. Nobody wanted anything hard.',
            },
            {
              do: 'Hear version B: they want opposite things',
              see: 'Marcus needs the car in the morning to get to a job interview. Bea has promised it to someone else and is hiding why. Every line is a push. The scene crackles and lasts longer.',
            },
            {
              do: 'Name the want and the obstacle in B',
              ask: 'In version B, what is Bea\'s obstacle?',
              replies: ['Marcus\'s need for the car', 'The weather', 'Her own worry about Marcus'],
              right: 0,
              why: 'Bea wants to keep her promise and her secret. Marcus asking for the car, with his own want, is the thing in her way. Characters are each other\'s best obstacles.',
            },
            {
              do: 'Raise the stakes in B',
              see: 'You add: the interview is at nine and the job saves his rent. Now a refusal costs him something real. The same lines land harder because the stakes are higher.',
            },
          ],
          record: 'In your own words: why was version B more interesting, even though nobody raised a voice?',
          after: 'That is the engine of every play you have ever seen. Want, obstacle, stakes.',
        },
      },
      { say: 'Ask "why now?" Why does this scene happen today and not last year? Something has pushed the want to a boil, and a clock or deadline helps.' },
      {
        say: 'Now a trick for deeper characters. She has a want, which she knows, and a need, which she often does not. That gap is where plays get rich.',
        board: {
          title: 'Want and need',
          lines: [
            'Want: what she goes after (she knows it)',
            'Need: what would truly help her (she may not know)',
            'Maya wants to win the science fair alone',
            'Maya needs to admit she cannot do it alone',
          ],
        },
      },
      { say: 'Give characters small, specific details, too: a job, a habit, a secret. Not "a nurse," but "a night-shift nurse who hates hospital coffee."' },
      { say: 'An obstacle can come from another person, from the world around, or from the character herself. Fear, pride and habit are obstacles inside.' },
      {
        check: {
          ask: 'Sam wants to quit the soccer team but is terrified to tell his coach, who is his uncle. What is the strongest obstacle?',
          replies: [
            'Sam\'s fear of letting his uncle down',
            'The soccer ball',
            'The team\'s next game',
            'The weather',
          ],
          right: 0,
          why: 'An inner obstacle plus a person he cares about creates real tension. The ball and weather are only surroundings, and the game is a clock, not the thing stopping him.',
        },
      },
      {
        say: 'Last: show who someone is through choices under pressure. Saying she is kind means little. Giving up her seat when exhausted means more.',
      },
      {
        note: {
          prompt: 'Think of a real time you wanted something and someone or something stood in the way. Write the want, the obstacle and what was at stake.',
          example: 'I wanted to leave the party early. My friend was my ride and kept stalling. I was afraid of being stuck there until midnight.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a character sheet that can be played',
          kind: 'write',
          prompt: 'Invent a character for a short play. Write her name, a specific want that starts with "to", the obstacle in her way, and what she loses if she fails.',
          starter: 'My character is a person who wants a good life.',
          tests: [
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Gives a want that starts with "to" plus a verb', uses: '\\bwants?\\s*:?\\s*to\\s+[a-z]+', flags: 'i' },
            { name: 'Names an obstacle', uses: '\\b(obstacle|stands? in (her|his|their) way|blocks?|refuses?|stops?|afraid|fear|but)\\b', flags: 'i' },
            { name: 'Says what is at stake', uses: '\\b(stakes?|loses?|lose|lost|fails?|risks?|costs?)\\b', flags: 'i' },
            { name: 'Avoids the weak wants (happy, good life, loved)', lacks: '\\b(be happy|good life|be loved|feel better)\\b', flags: 'i' },
          ],
          hints: [
            'Try: "Rosa wants to ..." then a verb she can do tonight, to a person in the room.',
            'Add one line: "But ... stands in her way." Then one on what happens if she fails.',
          ],
          solution: 'Rosa wants to convince her brother Luis not to sell their late mother\'s house before the buyer arrives at six. Luis stands in her way: he is deep in debt and ashamed of it, so he will not listen. The stakes are the one place where the family still gathers. If Rosa fails, she loses the last piece of her mother she can touch, and Luis loses his sister.',
          review: 'Is the want a specific action a character could do in a room, with a person to act on? Is there a clear obstacle, ideally another character with a want of his or her own? Are the stakes concrete?',
          after: 'You could hand that sheet to an actor and she would know exactly what to do on page one.',
        },
      },
    ],
    recap: [
      'Drama starts when a character wants something and something stands in the way.',
      'A good want is specific and active, a verb an actor can do now, not a mood like happiness.',
      'Stakes make it matter; the best obstacle is often another character with a want of their own.',
      'A character may need something different from what she wants, and inner fears are obstacles too.',
    ],
    words: [
      { term: 'want', means: 'what a character is actively trying to get in a scene' },
      { term: 'need', means: 'what would truly help a character, which she may not know' },
      { term: 'obstacle', means: 'a person, force or fear that blocks the want' },
      { term: 'conflict', means: 'two opposing forces pulling against each other' },
      { term: 'stakes', means: 'what a character stands to lose or gain' },
      { term: 'objective', means: 'an actor\'s word for the character\'s want in a scene' },
    ],
    homework: {
      deed: 'Write a character sheet and one short scene of conflict',
      how: 'Invent two characters. For each, write a specific want that starts with "to", an obstacle and the stakes. Then write half a page of dialogue where each tries to get what they want from the other.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'thea203-2',
    title: 'Dialogue that sounds like people',
    minutes: 13,
    goals: [
      'Write lines that sound like speech but are shaped for the stage',
      'Use subtext so characters do not say exactly what they feel',
      'Give each character a distinct voice and cut small talk',
    ],
    steps: [
      {
        say: 'Last time we gave characters wants. Now we let them talk. Dialogue is the one thing a playwright writes that the audience actually hears.',
        board: {
          title: 'THEA 203 · Lesson 2: Dialogue',
          lines: [
            'Real speech, edited: shorter and sharper',
            'Subtext: what they mean beneath what they say',
            'Voice: each character sounds like only themselves',
            'Cut: greetings, small talk, explaining the obvious',
          ],
        },
      },
      { say: 'Real talk is messy. People interrupt, trail off, repeat themselves and say "um." But if you copy it exactly, a play would be slow and boring.' },
      {
        say: 'Stage dialogue is real talk after an editor has worked on it. It feels natural but moves fast, and every line pushes a want forward.',
        board: {
          title: 'Real talk vs stage talk',
          lines: [
            'Real: "Um, so, like, I was thinking, maybe, well..."',
            'Stage: "I was thinking we should go."',
            'Keep the rhythm of speech; drop the filler',
            'Every line should push a want forward',
          ],
        },
      },
      {
        say: 'The biggest trap is saying exactly what you feel. We call it on the nose. People rarely announce their feelings in clear sentences.',
        board: {
          title: 'On the nose vs subtext',
          lines: [
            'On the nose: "I am angry you forgot my birthday."',
            'Subtext: "Nice cake. Did the bakery run out of candles?"',
            'The words say one thing; the person means another',
            'The audience enjoys figuring out the gap',
          ],
        },
      },
      { say: 'Silence is dialogue, too. A pause, a look away or an unfinished line can say more than a speech. Write the pause where a real person would take it.' },
      {
        check: {
          ask: 'Rina is hurt that her friend skipped her recital. Which line best uses subtext?',
          replies: [
            'I am so sad that you did not come.',
            'You hurt my feelings and I feel awful about it.',
            'It must have been a busy night for you. I saved you a seat. It looked nice empty.',
            'I feel betrayed and I want an apology.',
          ],
          right: 2,
          why: 'The third line never names the feeling, but the saved seat and the polite tone make the hurt clear. The other three simply announce the emotion.',
        },
      },
      {
        lab: {
          title: 'Hear a flat scene, then a layered one',
          at: 0,
          intro: 'Come to the table. I will read two versions of a kitchen scene. Listen to what each version asks the audience to do.',
          steps: [
            {
              do: 'Hear version A, where they say it all',
              see: 'Jo: "I am upset that you moved out without telling me." Kit: "I am sorry. I felt guilty and was too afraid." The audience has nothing left to figure out. The scene feels like a report.',
            },
            {
              do: 'Hear version B, about the dishes',
              see: 'Jo: "You took the good pan." Kit: "It was mine." Jo: "Of course." A long pause. Kit: "I can bring it back." The pan is the argument; the move is the wound.',
            },
            {
              do: 'Name what Jo is really saying',
              ask: 'When Jo says "You took the good pan," what does she most likely mean?',
              replies: ['She needs a pan for dinner', 'She is hurt that Kit left without warning', 'She is happy Kit left'],
              right: 1,
              why: 'The pan is a stand-in for a bigger hurt. Subtext lets the audience feel the real conflict without anyone naming it.',
            },
            {
              do: 'Cover the names in a third scene',
              see: 'One speaker asks question after question in long, winding sentences. The other answers in a word or two. With the names covered, you still know who is speaking. That is voice.',
            },
          ],
          record: 'In your own words: what does the pan stand for, and why is it more powerful than saying "I am hurt"?',
          after: 'When a line works on two levels at once, an actor has something to play and an audience has something to catch.',
        },
      },
      {
        say: 'Voice comes next. Each character should sound like only herself. Look at word length, rhythm, slang, how formal she is, and whether she asks or tells.',
        board: {
          title: 'Ways to make a voice',
          lines: [
            'Short clipped lines vs long winding ones',
            'Questions vs commands',
            'Formal or casual; slang; favorite words',
            'Test: cover the names. Can you tell who speaks?',
          ],
        },
      },
      { say: 'Now exposition: facts the audience needs. The trap is a line where one person tells another what both know: "As you know, Bob, we are siblings."' },
      { say: 'Fix it by hiding facts inside conflict. Instead of explaining that the house is for sale, have two people argue over a sign on the lawn.' },
      {
        check: {
          ask: 'Which line is the weakest way to tell the audience that Eli and Dara are twins?',
          replies: [
            'DARA: "Stop copying my outfit. Mom quit dressing us alike years ago."',
            'ELI: "Twins, as we both know, and born two minutes apart, you and I."',
            'DARA: "You always take my side of the birthday cake."',
            'ELI: "Mom said you came first. Just once, I wish I had."',
          ],
          right: 1,
          why: 'In the second line both characters already know everything said, so the line only serves the audience. The others hide the fact inside a want or a quarrel.',
        },
      },
      { say: 'Let people interrupt. Real people cut each other off and trail off. Use a dash for a cut-off line and dots for a trailing one, and use both sparingly.' },
      { say: 'Now cut. Skip greetings, goodbyes and "how are you?" unless they matter. Enter the talk late and leave early. Short lines, big effect.' },
      { say: 'Read every line aloud as you write. If you stumble or run out of breath, the actor will too. Your own mouth is your first table read.' },
      {
        say: 'Format matters. Put the speaker\'s name in capitals, then the line. Add directions in parentheses only when needed. Let the director decide the rest.',
        board: {
          title: 'Script format',
          lines: [
            'JO: You took the good pan.',
            'KIT: It was mine.',
            'JO: (pause) Of course.',
            'Names in capitals; directions short, in parentheses',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain subtext to a friend and give your own example of a line that means something different from what it says.',
          look: ['subtext', 'mean', 'say', 'feeling', 'line', 'beneath'],
          model: 'Subtext is what a character means under what she says. "Nice cake" can really mean "I am hurt you forgot me." The audience enjoys catching the gap.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite an on-the-nose scene',
          kind: 'write',
          prompt: 'Rewrite this exchange so the characters never name their feelings. Make the quarrel about an object (a cake, a card, a gift), include at least one question, and keep each speaker\'s name in capitals with a colon.',
          starter: 'ANA: I am angry that you forgot my birthday.\nBEN: I feel guilty and I am sorry.',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'At least six lines of dialogue', count: '^[A-Z]{2,}:', flags: 'm', min: 6 },
            { name: 'Never says "I am angry/sad/hurt/sorry"', lacks: '\\bI(\\s+am|[\'’]m|\\s+feel|\\s+was|\\s+felt)\\s+(?:(?:so|very|really|just|truly|too)\\s+)*(angry|sad|hurt|sorry|guilty|upset|jealous|mad|ashamed)\\b|\\byou\\s+(?:make|made)\\s+me\\s+(?:feel\\s+)?(?:so\\s+)?(angry|sad|mad|hurt|upset)\\b', flags: 'i' },
            { name: 'Includes at least one question', uses: '\\?' },
            { name: 'Mentions a concrete object (a cake, a card, a gift...)', uses: '\\b(cakes?|candles?|cards?|gifts?|presents?|balloons?|flowers?|roses?|ribbons?|bows?|wrapping|frosting|icing|plates?|pans?|dish(es)?|forks?|spoons?|cups?|mugs?|glass(es)?|bottles?|wine|phones?|calendars?|chairs?|tables?|coats?|jackets?|scarf|scarves|sweaters?|shirts?|shoes?|hats?|keys?|doors?|box(es)?|bags?|tickets?|rings?|necklaces?|watch|clock|photos?|pictures?|books?|car)\\b', flags: 'i' },
          ],
          hints: [
            'Pick one object, like a cake or a card, and let them fight about that.',
            'Have a line answer a different question than the one asked.',
          ],
          solution: 'ANA: Nice cake.\nBEN: Thanks. I got it this morning.\nANA: This morning. Right. Is it chocolate?\nBEN: Vanilla. I thought you liked vanilla.\nANA: I do. I did. Did the bakery run out of candles?\nBEN: I have some in the car.\nANA: Of course you do. Leave them there.',
          review: 'Do the characters avoid naming their feelings? Does an object carry the conflict? Does each line push a want and sound like a different person? Is the format clean?',
          after: 'Notice how much more the audience learned without a single feeling named.',
        },
      },
    ],
    recap: [
      'Stage dialogue is real speech after an editor: natural in feel, shorter and sharper in fact.',
      'Avoid on-the-nose lines; let characters talk about one thing while meaning another. That gap is subtext.',
      'Give each character a voice through rhythm, word choice and formality; cover the names and test it.',
      'Hide exposition inside conflict, cut small talk, enter late, leave early, and format with names in capitals.',
    ],
    words: [
      { term: 'dialogue', means: 'the words characters speak to each other' },
      { term: 'subtext', means: 'the meaning under what a character actually says' },
      { term: 'on the nose', means: 'dialogue that states exactly what a character feels' },
      { term: 'voice', means: 'a character\'s own style of speaking' },
      { term: 'exposition', means: 'background facts the audience needs to follow the story' },
      { term: 'stage direction', means: 'a note in the script about action or tone, kept brief' },
    ],
    homework: {
      deed: 'Eavesdrop and rewrite five real lines as stage dialogue',
      how: 'In a public place, jot down five real lines you overhear. At home, rewrite them as stage dialogue: shorter, with a want behind each, and with the feelings unspoken. Read them aloud to see how they sound.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'thea203-3',
    title: 'Structure: scenes and the ten-minute play',
    minutes: 13,
    goals: [
      'Build a scene that has a want, an obstacle and a turn',
      'Name the parts of a play\'s shape and map a ten-minute play',
      'Plan within the limits of a small stage',
    ],
    steps: [
      {
        say: 'So far we have people and lines. Now we need shape. Structure is how scenes are arranged so the audience feels the story moving.',
        board: {
          title: 'THEA 203 · Lesson 3: Structure',
          lines: [
            'Scene: a unit of want, obstacle and change',
            'Shape: setup, inciting incident, rising action, climax, end',
            'The ten-minute play: one place, few people, one conflict',
            'Plan for the stage you have',
          ],
        },
      },
      { say: 'The smallest piece is the scene. A scene starts with someone wanting something, runs into an obstacle, and ends with the situation changed.' },
      {
        say: 'That change is called the turn. If a scene starts and ends in the same place, nothing happened. Cut it, or give it a turn.',
        board: {
          title: 'The scene test',
          lines: [
            'Start: who wants what?',
            'Middle: what gets in the way?',
            'End: what is different now?',
            'No change means no scene',
          ],
        },
      },
      {
        check: {
          ask: 'Two friends chat about the weather for three pages. Nobody wants anything, and they part exactly as they began. What is missing?',
          replies: [
            'A longer description of the weather',
            'A turn: a want, an obstacle and a change by the end',
            'More characters walking on',
            'A louder ending',
          ],
          right: 1,
          why: 'A scene needs a want, something blocking it and a change. More weather, more people or more volume cannot replace missing conflict and change.',
        },
      },
      { say: 'Inside a scene, the smallest unit is a beat: one shift in tactic. When a character stops asking nicely and starts begging, that is a new beat.' },
      { say: 'Careful: in a script, "(beat)" in parentheses means something else, a short pause. Same word, two jobs; the context tells you which.' },
      {
        say: 'Now the whole play. Stories rise and fall. In the 1800s a German writer, Gustav Freytag, drew a version of this shape as a pyramid.',
        board: {
          title: 'The shape of a story',
          lines: [
            'Setup: who and where, and what is normal',
            'Inciting incident: something disrupts normal',
            'Rising action: complications, each worse',
            'Climax: the peak; the character must decide',
            'Ending: what has changed',
          ],
        },
      },
      { say: 'The inciting incident knocks the character\'s life off balance and gives her a want she must chase. Without it, there is no story to tell.' },
      { say: 'A tip: link events with "but" and "therefore," not "and then." "She asks; BUT he refuses; THEREFORE she lies." That chain feels inevitable.' },
      { say: 'The rising action is a staircase. Each step makes the problem harder and the choices narrower, until the character must act. That act is the climax.' },
      {
        say: 'Now our special form: the ten-minute play. Festivals and classes love it. It runs about ten pages, since a page of script is roughly a minute.',
        board: {
          title: 'The ten-minute play',
          lines: [
            'About ten pages; about ten minutes on stage',
            'One place, one stretch of time',
            'Two or three characters; one conflict',
            'Start late, end early',
          ],
        },
      },
      { say: 'A good ending feels both surprising and inevitable. The audience did not see it coming, yet looking back, every step led there.' },
      { say: 'Start late means open in the middle of the trouble. No "good morning." End early means stop at the change, not at the cleanup. Trust the audience.' },
      {
        lab: {
          title: 'Lay out a play on index cards',
          at: 0,
          intro: 'Come to the table. I have index cards, one for each event of a ten-minute play. Let us build its shape, then fix its problems.',
          steps: [
            {
              do: 'Lay out the cards in order',
              see: 'You line up nine cards: a couple arrives at a dock, the ferry is canceled, they snack and talk weather, they argue, a secret slips out, he leaves, she stays, a call, the last look.',
            },
            {
              do: 'Find the inciting incident',
              ask: 'Which card is the inciting incident, the thing that disrupts the evening?',
              replies: ['A couple arrives at a dock', 'The ferry is canceled', 'The last look'],
              right: 1,
              why: 'The canceled ferry upends their plan and forces the conflict. Arriving at the dock is the setup, normal life before the disruption.',
            },
            {
              do: 'Pull the card where nothing changes',
              see: 'One card shows them eating a snack and talking about the weather. Remove it and the play tightens. The audience loses nothing and the pace picks up.',
            },
            {
              do: 'Place the climax',
              ask: 'Where does the climax belong, about how far through the play?',
              replies: ['About page 1', 'About page 8 or 9', 'About page 5, the exact middle'],
              right: 1,
              why: 'The climax lands near the end, with just enough time left for the ending. Page 1 is setup, and page 5 is the middle of the rising action.',
            },
          ],
          record: 'In your own words: which card did you cut, and why did the play improve?',
          after: 'Cards are the cheapest rewrite tool in the theater. An event moves in a second, with no retyping.',
        },
      },
      { say: 'The stage has limits, and good writers use them. You cannot cut to another city. Keep one place and few set pieces; light and sound suggest the rest.' },
      {
        solve: {
          title: 'Trim to the time limit',
          prompt: 'A play contest has a ten-minute limit. Your script is 14 pages, and about one page equals one minute on stage. How many pages must you cut?',
          answer: 4,
          unit: 'pages',
          hints: [
            'Subtract the limit from your current length.',
            'One page is about one minute, so pages and minutes match.',
            '14 − 10 = ?',
          ],
          solution: 'The script runs about 14 minutes. The limit is 10. 14 − 10 = 4 pages to cut. Because pauses and actions can run long, cut a little extra to be safe.',
          after: 'Cutting is half of writing. The pages you cut make the others stronger.',
        },
      },
      {
        check: {
          ask: 'Which opening is the better way to start a ten-minute play about a family that must sell its farm?',
          replies: [
            'A long morning scene of the family eating breakfast',
            'The father reading the sale letter aloud to himself',
            'A neighbor explaining the farm\'s history for a page',
            'The mother tearing down the "For Sale" sign while the buyer waits on the porch',
          ],
          right: 3,
          why: 'The last choice begins in the middle of trouble, with action, a want and an obstacle. The others spend precious pages on setup before anything happens.',
        },
      },
      {
        note: {
          prompt: 'Pick a favorite movie or play. In one line each, write its inciting incident, climax and ending.',
          example: 'Finding Nemo. Inciting incident: a diver takes Nemo. Climax: Marlin trusts Nemo to swim into a net to save Dory. Ending: Marlin waves Nemo off to school.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Outline a ten-minute play',
          kind: 'write',
          prompt: 'Outline a ten-minute play in five lines, one for each part of the shape: setup, inciting incident, rising action, climax and ending. Start each line with its label.',
          starter: 'A story happens and then it ends.',
          tests: [
            { name: '40 to 160 words', words: [40, 160] },
            { name: 'A line that starts with Setup', uses: '^\\s*setup\\b', flags: 'im' },
            { name: 'A line that starts with Inciting incident', uses: '^\\s*inciting incident\\b', flags: 'im' },
            { name: 'A line that starts with Rising action', uses: '^\\s*rising action\\b', flags: 'im' },
            { name: 'A line that starts with Climax', uses: '^\\s*climax\\b', flags: 'im' },
            { name: 'A line that starts with Ending', uses: '^\\s*ending\\b', flags: 'im' },
          ],
          hints: [
            'Write five short lines, one starting with each label.',
            'Keep it to one place and two or three characters. Say what each person wants.',
          ],
          solution: 'Setup: Two sisters wait on a bench in an empty bus station at night.\nInciting incident: the younger one admits she took their mother\'s savings and bought a single ticket.\nRising action: they argue about the money and who deserves the seat on the last bus.\nClimax: the older sister must choose between reporting the theft and letting her sister board.\nEnding: she lets her go and sits alone as the bus pulls away.',
          review: 'Does it follow the shape, with one place, a few characters and a single conflict? Does the inciting incident really disrupt things, and does the climax force a choice?',
          after: 'That outline is the spine of a real play. Tomorrow it can be a draft.',
        },
      },
    ],
    recap: [
      'A scene has a want, an obstacle and a turn; if nothing changes, cut it or fix it.',
      'A play\'s shape: setup, inciting incident, rising action, climax and ending.',
      'A ten-minute play runs about ten pages: one place, few characters, one conflict, starting late and ending early.',
      'Write for the stage you have: small sets, simple changes, and trust in the audience\'s imagination.',
    ],
    words: [
      { term: 'scene', means: 'a unit of story with a want, an obstacle and a change' },
      { term: 'turn', means: 'the change in a scene from its start to its end' },
      { term: 'inciting incident', means: 'the event that disrupts normal life and starts the story' },
      { term: 'rising action', means: 'the complications that make the problem steadily harder' },
      { term: 'climax', means: 'the peak of the story, where the character must decide' },
      { term: 'ten-minute play', means: 'a complete short play, about ten pages' },
    ],
    homework: {
      deed: 'Write a one-page outline and the first page of a ten-minute play',
      how: 'Outline your play on index cards or paper: setup, inciting incident, rising action, climax and ending. Then write the first page of the script, starting late, with names in capitals. Read it aloud once.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'thea203-4',
    title: 'Revising from a table read',
    minutes: 13,
    goals: [
      'Run a table read and listen for what it tells you',
      'Ask good questions and sort notes into patterns',
      'Revise in a sensible order, starting by cutting',
    ],
    steps: [
      {
        say: 'A play is not finished when you type the last line. It is finished after you have heard it spoken. Today we learn how to listen to your own work.',
        board: {
          title: 'THEA 203 · Lesson 4: Revising',
          lines: [
            'Table read: actors read the script aloud, seated',
            'Listen first; do not explain or defend',
            'Sort the notes: patterns matter most',
            'Revise big to small; cut first',
          ],
        },
      },
      { say: 'Words on a page can fool you. A line that looks good may trip the tongue, drag or fall flat when spoken. The ear finds what the eye missed.' },
      {
        say: 'A table read is simple. Actors sit round a table and read the script aloud, without moving. The writer listens quietly and takes notes.',
        board: {
          title: 'Running a table read',
          lines: [
            'Invite a few readers, one per role',
            'Give each a copy; someone reads the stage directions',
            'Read straight through without stopping',
            'The writer listens and does NOT explain',
          ],
        },
      },
      { say: 'Choose readers who will give the lines energy and honesty. A shy, flat read is not a test of the play; a committed one is.' },
      { say: 'What do you listen for? Where does the room lean in? Where do people shift and cough? Where does a reader stumble? Each is a clue.' },
      {
        lab: {
          title: 'Hear your scene read cold',
          at: 1,
          intro: 'Come to the wings. Marcus and Bea have never seen your scene. They will read it cold, and you will take notes without saying a word.',
          steps: [
            {
              do: 'Sit silently and listen to the first page',
              see: 'Marcus and Bea read with energy. Two lines get a real laugh, and the room goes quiet at the reveal. Those are the parts that already work.',
            },
            {
              do: 'Mark where the reader stumbles',
              see: 'Marcus stops halfway through a long speech and says, "Sorry, I lost my breath." The speech is too long to say in one go. You mark it with a circle.',
            },
            {
              do: 'Notice a dead stretch',
              see: 'During a long exchange about driving directions, you feel the room fade. Nobody wants anything in that bit, and the readers sound bored. You mark it too.',
            },
            {
              do: 'Decide what the stumble means',
              ask: 'Marcus ran out of breath in a long speech. What is the most likely fix?',
              replies: ['Shorten the speech or break it with an interruption', 'Ask Marcus to read slower', 'Add a longer stage direction'],
              right: 0,
              why: 'A reader who cannot finish a line tells you the line is too long for a real person to say. Cutting or breaking it up fixes the script rather than the reader.',
            },
            {
              do: 'Ask a question after the read',
              ask: 'Which question gives you the most useful information from Bea?',
              replies: ['"What did my main character want in the middle?"', '"Did you like it?"', '"Is it good?"'],
              right: 0,
              why: 'If Bea cannot name the want, it is not clear on the page. Yes-or-no opinion questions tell you very little.',
            },
          ],
          record: 'In your own words: which two places in your scene would you mark, and what might each be telling you?',
          after: 'Everything you marked came from listening, not arguing. That is the whole skill.',
        },
      },
      {
        say: 'After the read, ask questions. Skip "Did you like it?" Ask what the play was about, where they got bored, and what each person wanted.',
      },
      {
        say: 'One good method is Liz Lerman\'s Critical Response Process. Opinions come last, and only if the writer says yes. The board shows the four steps.',
        board: {
          title: 'Critical Response, in short',
          lines: [
            '1. Responders: what was meaningful or striking?',
            '2. Writer asks questions about the work',
            '3. Responders ask neutral questions',
            '4. Opinions only if the writer says yes',
          ],
        },
      },
      {
        check: {
          ask: 'After the read, the writer immediately explains what she "really meant" in the confusing scene. What is wrong with that?',
          replies: [
            'It takes time away from the next reader',
            'The audience will not be there to hear her explain, so the page must work alone',
            'It shows she is proud of her work',
            'Nothing is wrong with it',
          ],
          right: 1,
          why: 'A real audience cannot ask the writer what she meant. If the scene is confusing, the page needs to change. Explaining hides the problem instead of fixing it.',
        },
      },
      { say: 'Notes can sting. Thank the readers, write everything down, and wait a day before you change anything. Your first reaction is not your best judgment.' },
      {
        say: 'Now sort your notes. One person\'s note may be taste. A problem that shows up for three people is a pattern, and patterns deserve your attention.',
        board: {
          title: 'Sorting notes',
          lines: [
            'Pattern: many people hit the same spot. Fix it',
            'Single note: weigh it against your goal',
            'Notes show WHERE the trouble is',
            'They may not show the right fix. That is your job',
          ],
        },
      },
      { say: 'A reader may say, "Add more explanation here." Often the real problem is that the want was unclear. Look past the suggestion to the cause behind it.' },
      {
        say: 'Revise in order. Big things first: story, want, ending. Then scenes and lines. Last, single words. Polishing words in a broken scene wastes time.',
        board: {
          title: 'Revise from big to small',
          lines: [
            '1. Story and ending: does the play work?',
            '2. Each scene: want, obstacle and turn',
            '3. Lines: cut long speeches, sharpen voice',
            '4. Words and format, the very last thing',
          ],
        },
      },
      { say: 'And cut first. Most drafts run long. Cut a line, a speech, even a scene, then reread. If nothing is missed, it stays cut. Save each draft separately.' },
      {
        check: {
          ask: 'After a table read, three of the four people in the room say they lost the thread during the same long speech. What should the writer do first?',
          replies: [
            'Ignore it, because actors can learn anything',
            'Add a stage direction explaining how to say it',
            'Change the other three speeches too',
            'Shorten or break up the speech, then hear it again',
          ],
          right: 3,
          why: 'Three of four is a pattern, so the problem is real. Cutting or breaking the speech fixes the page, and hearing it again checks the fix.',
        },
      },
      {
        explain: {
          ask: 'Explain why a table read teaches a writer more than rereading silently, and what you would listen for.',
          look: ['aloud', 'hear', 'stumble', 'listen', 'ear', 'bored', 'laugh'],
          model: 'Hearing the script aloud shows what silent reading hides. I would listen for where readers stumble, where the room drifts, and where the laughs and quiet moments come.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Plan a revision from three notes',
          kind: 'write',
          prompt: 'You heard your script read. Notes: a reader tripped on a very long speech; the room drifted during a talk about driving directions; nobody could say what Jo wanted. Write a plan of three to five sentences.',
          starter: 'I will fix everything later.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Deals with the long speech', uses: '\\b(speech|monologue)\\b', flags: 'i' },
            { name: 'Plans to cut, shorten or break something up', uses: '\\b(cut|trim|shorten|break|split)\\b', flags: 'i' },
            { name: 'Deals with the dead stretch (directions, drift)', uses: '\\b(directions|drift|dead|boring|bored|stretch)\\b', flags: 'i' },
            { name: 'Clarifies Jo\'s want', uses: '\\b(want|wants|wanted|objective|goal)\\b', flags: 'i' },
            { name: 'Plans to hear it read aloud again', uses: '\\b(again|reread|re-read|second read|second reading|another read|another reading|read aloud|read it aloud)\\b', flags: 'i' },
          ],
          hints: [
            'One sentence for each note, then one on how you will check the changes.',
            'Cutting is a fine fix for a speech and a dead stretch. For Jo, say what she wants.',
          ],
          solution: 'I will break the long speech into three shorter lines and let another character interrupt it. I will cut the talk about driving directions, because nobody wants anything in it. I will add one line early on where Jo says she must reach her sister before midnight, so her want is clear. Then I will hold another read aloud to hear whether it works.',
          review: 'Does the plan answer each of the three notes with a specific change, and does it prefer cutting and clarifying a want to adding explanation? Does it include a way to check the result?',
          after: 'That is a real revision plan. Do it, hear it again, and repeat.',
        },
      },
    ],
    recap: [
      'A table read lets you hear the script: stumbles, drifts, laughs and quiet moments are all clues.',
      'Listen without explaining, and ask questions about what readers understood and wanted, not whether they liked it.',
      'Patterns across readers matter most; notes show where the trouble is, but finding the fix is your job.',
      'Revise from big to small, cut first, keep every draft, and read it aloud again.',
    ],
    words: [
      { term: 'table read', means: 'a reading of a script aloud by actors seated round a table' },
      { term: 'draft', means: 'one complete version of a script, saved under its own number' },
      { term: 'note', means: 'a reaction or suggestion from a reader or listener' },
      { term: 'revise', means: 'to rework a script after feedback' },
      { term: 'cut', means: 'to remove words, lines or scenes' },
      { term: 'pattern', means: 'a problem that several listeners hit in the same place' },
    ],
    homework: {
      deed: 'Hold a table read of your pages and revise one draft',
      how: 'Ask two or three friends to read your pages aloud, by phone or in person, while you listen and mark where they stumble or drift. Ask three questions. Then cut at least ten percent and save the result as draft 2.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'thea203-5',
    title: 'Tactics: how people go after what they want',
    minutes: 13,
    goals: [
      'Name the tactic a character is using and the moment it changes',
      'Climb a tactic ladder so a scene keeps moving without shouting',
      'Mark a draft with tactics to find stretches where nothing is happening',
    ],
    steps: [
      {
        say: 'Welcome to Practice. Unit one gave you want, obstacle and stakes. Now we use them on harder scenes. Today: the way a character goes after her want.',
        board: {
          title: 'THEA 203 · Practice: Tactics',
          lines: [
            'Tactic: what a character DOES to get her want',
            'When a tactic fails, she tries another',
            'Each new tactic is a new beat',
            'Mark tactics in the margin to test a scene',
          ],
        },
      },
      { say: 'A want is where a character is headed. A tactic is how she travels. She can coax, tease, bargain, shame, threaten, confess or ignore.' },
      { say: 'Actors play verbs. If you give them "angry," they can only push. If your page makes them "shame" someone, they know what to do with their face.' },
      {
        say: 'Take Rosa from unit one. She wants her brother Luis to hold off selling their mother\'s house until six. Watch her tactics climb as each one fails.',
        board: {
          title: 'Rosa\'s ladder',
          lines: [
            '1. Coax: "Give it one more day, Luis."',
            '2. Bargain: "I\'ll cover the gas bill if you wait."',
            '3. Shame: "Mom planted that tree herself."',
            '4. Confess: "I can\'t go in there without you."',
          ],
        },
      },
      { say: 'A tactic is always aimed at someone. You cannot coax a wall, so every tactic needs a person in the room to receive it and push back.' },
      { say: 'Notice the order. Cheap tactics come first, and costly ones come last. A person does not confess a secret until politeness has failed.' },
      {
        check: {
          ask: 'Rosa says, "Give it one more day, Luis." Luis shrugs. Rosa then says, "I will pay the gas bill if you wait." What changed?',
          replies: [
            'Rosa moved from coaxing to bargaining, a new beat',
            'Rosa gave up on her want',
            'Luis changed his want',
            'Nothing changed; it is the same tactic',
          ],
          right: 0,
          why: 'Rosa still wants the same thing, but she offers a trade instead of asking nicely. A new tactic starts a new beat.',
        },
      },
      {
        lab: {
          title: 'Name the tactics in a read',
          at: 1,
          intro: 'Come to the wings. Marcus and Bea will read Rosa and Luis. Your job is to listen for each tactic and name it, one verb at a time.',
          steps: [
            {
              do: 'Hear Rosa\'s first four lines',
              see: 'Rosa speaks softly and keeps smiling. "Give it one more day. The buyer can wait a day, right?" Luis checks his phone and says nothing.',
            },
            {
              do: 'Name Rosa\'s tactic',
              ask: 'What is Rosa doing in these lines?',
              replies: ['Threatening Luis', 'Coaxing Luis', 'Confessing to Luis'],
              right: 1,
              why: 'She is asking gently and smiling to keep him warm. Coaxing is the cheapest tactic, so it comes first.',
            },
            {
              do: 'Hear Luis dodge',
              see: 'Luis: "The buyer has other houses to look at." He is not arguing. He is changing the subject to the buyer. Dodging is his tactic, and it blocks her.',
            },
            {
              do: 'Predict her next move',
              ask: 'Coaxing failed. What would a real person try next?',
              replies: ['Say goodbye and leave', 'Offer him something, such as paying a bill', 'Repeat the same words louder'],
              right: 1,
              why: 'A real person tries a different tactic before giving up. Repeating louder is the same tactic, and leaving ends the scene too early.',
            },
            {
              do: 'Hear the turn',
              see: 'Rosa stops smiling. "I can\'t go in there without you." It is her costliest tactic, and Luis finally looks up. The scene has turned.',
            },
          ],
          record: 'In your own words: write the four tactics on the board in order, and say what made Rosa\'s first one fail.',
          after: 'That ladder is how a quiet scene stays tense for three pages.',
        },
      },
      {
        say: 'Three mistakes show up again and again. One: the same tactic repeated until it is boring. Two: a jump to the costly tactic with no reason.',
        board: {
          title: 'Three common mistakes',
          lines: [
            'Same tactic again and again (begging x3)',
            'Skipping the ladder (shouting on line one)',
            'No tactic at all (people just chat)',
            'Fix: name a verb for every stretch',
          ],
        },
      },
      { say: 'Three: no tactic at all. The characters just talk. If you cannot name a verb for a stretch of lines, that stretch is idle, and idle stretches get cut.' },
      {
        say: 'Here is how to check your own work. Read the scene and write a verb in the margin at each shift. Square brackets work. Count the shifts.',
        board: {
          title: 'The margin test',
          lines: [
            'ROSA: Give it one more day.   [coax]',
            'ROSA: I\'ll cover the gas bill.   [bargain]',
            'ROSA: Mom planted that tree.   [shame]',
            'Three or more shifts in a scene? Good.',
          ],
        },
      },
      { say: 'Tactics come from character. A proud person hates to beg. A shy one never threatens. When she must use the tactic she hates, you have drama.' },
      {
        check: {
          ask: 'Dana begs Theo for his bike three times in nearly the same words, and Theo says no each time. What is the best fix?',
          replies: [
            'Have Dana beg louder each time',
            'Add a long speech about bikes',
            'Give Dana a new tactic each time, such as a trade, then a dare',
            'Have Theo say yes on the second try',
          ],
          right: 2,
          why: 'A new tactic gives the actor something fresh and shows Dana adapting. Louder is the same tactic, and giving in early drops the conflict.',
        },
      },
      { say: 'A habit worth keeping: after a draft, read only the verbs in your margins. If they read like a little story, the scene has a spine.' },
      { say: 'The other character has tactics, too. Luis dodges, jokes and stalls. A scene crackles when both people are working, not just one.' },
      {
        note: {
          prompt: 'Recall a real time you wanted something from a person and had to change your approach. List your tactics in order, as verbs.',
          example: 'Wanted my roommate to turn down the music. I joked, then asked nicely, then bargained with a pizza, then finally told her it was too loud.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a scene with a tactic ladder',
          kind: 'write',
          prompt: 'Dana wants Theo to lend her his bike before five. Write a short scene in script form, names in capitals. After each shift of tactic, add the verb in square brackets.',
          starter: 'DANA: Please lend me your bike.\nTHEO: No.\nDANA: Please.\nTHEO: No.',
          tests: [
            { name: '70 to 200 words', words: [70, 200] },
            { name: 'At least eight lines, each with a speaker name in capitals', count: '^[A-Z]{2,}:', min: 8, flags: 'm' },
            { name: 'At least three tactic labels in square brackets', count: '\\[[a-z ]{3,20}\\]', min: 3 },
            { name: 'Mentions the bike', uses: '\\bbike\\b', flags: 'i' },
          ],
          hints: [
            'Start gently, then trade something, then try a harder tactic. Label each shift: [coax], [bargain], [dare].',
            'Let Theo have tactics too: he can stall, joke or change the subject.',
          ],
          solution: 'DANA: Hey, Theo. Nice day for a ride, right? [coax]\nTHEO: Not for me. I\'m busy.\nDANA: I just need the bike until five.\nTHEO: It\'s my bike, Dana.\nDANA: I\'ll wash it. And I\'ll buy you lunch. [bargain]\nTHEO: You can\'t even ride it straight.\nDANA: Then you don\'t think I can do it. Is that it? [dare]\nTHEO: That is not what I said.\nDANA: Then prove it. Give me the bike, and I\'ll bring it back by five. [dare]\nTHEO: Fine. But the helmet stays on.',
          review: 'Does Dana try at least three different tactics, each a real change rather than the same plea louder? Does Theo push back with tactics of his own? Are the labels honest verbs?',
          after: 'Look at that ladder. Each rung is a new thing for an actor to play.',
        },
      },
    ],
    recap: [
      'A tactic is what a character does to get her want; actors play verbs, not feelings.',
      'When a tactic fails, she tries another, and each new tactic is a new beat.',
      'Cheap tactics come first and costly ones last, so a scene builds without shouting.',
      'Write a verb in the margin at each shift; a stretch with no verb is idle and probably gets cut.',
    ],
    words: [
      { term: 'tactic', means: 'what a character does to get her want from someone' },
      { term: 'beat', means: 'one stretch of a scene in which a character uses one tactic' },
      { term: 'ladder', means: 'the order of tactics, from cheap to costly, in a scene' },
      { term: 'dodge', means: 'a tactic that blocks by changing the subject or stalling' },
      { term: 'idle stretch', means: 'a part of a scene where nobody is using a tactic' },
    ],
    homework: {
      deed: 'Mark the tactics in one scene and rewrite it with a three-step ladder',
      how: '1. Take the scene from your unit one homework, or write a half-page one with a want and an obstacle. 2. Print it or copy it on paper. 3. In the margin, write a verb at every shift of tactic. 4. If you find fewer than three, rewrite so the character climbs a ladder. 5. Keep the marked page to show.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'thea203-6',
    title: 'A repair kit for dead dialogue',
    minutes: 13,
    goals: [
      'Diagnose why a page of dialogue is dead, from five common causes',
      'Repair a line using a specific object, an indirect answer or an interruption',
      'Use status, who is up and who is down, to sharpen an exchange',
    ],
    steps: [
      {
        say: 'Unit one taught subtext and voice. Today we repair. Every writer produces dead pages. The skill is knowing what is wrong and which tool fixes it.',
        board: {
          title: 'THEA 203 · Practice: Dead dialogue',
          lines: [
            'Diagnose first, then pick the tool',
            'Five causes: greetings, on the nose, "as you know"',
            'Same voice, and speeches too long to say',
            'Tools: objects, indirect answers, interruption',
          ],
        },
      },
      {
        say: 'Here is a dead page. Read it as an actor would: nothing to play, nothing to fight over, and every line begins by answering the line before.',
        board: {
          title: 'A dead page',
          lines: [
            'ANA: Hello, Ben. How are you today?',
            'BEN: I am fine, Ana. I am angry about my guitar.',
            'ANA: I sold it because we needed money for rent.',
            'BEN: I feel betrayed. You should have asked me.',
          ],
        },
      },
      { say: 'Count the problems. A greeting nobody needs. Two characters stating feelings, which is on the nose. Ana explaining what Ben already knows.' },
      { say: 'Also, both characters answer politely and directly. Real people dodge. They answer the question underneath, or they answer a different question.' },
      {
        check: {
          ask: 'Which line of the dead page is the clearest case of "as you know" exposition?',
          replies: [
            'ANA: Hello, Ben. How are you today?',
            'BEN: I feel betrayed. You should have asked me.',
            'ANA: I sold it because we needed money for rent.',
            'BEN: I am fine, Ana.',
          ],
          right: 2,
          why: 'Ben was there when they needed rent money, so the line serves only the audience. Greeting and feeling lines are other faults.',
        },
      },
      { say: 'Good news: a dead page is a normal stage of a draft. Professionals have them. The difference is that they know the repairs.' },
      { say: 'Repair tool one: the specific object. "My guitar" is a thing. "The red Fender Dad gave me" is a thing with history. Specifics carry feeling for free.' },
      { say: 'Tool two: the indirect answer. Ben never says he is angry. He asks, "Did they at least pay what it was worth?" The anger sits under it.' },
      {
        say: 'Repair tool three: interruption. If Ana starts to explain, let Ben cut her off. A cut-off line shows pressure, and it is also shorter to play.',
        board: {
          title: 'The repair kit',
          lines: [
            'Cut the greeting; enter late',
            'Name the specific object, not the category',
            'Answer indirectly, or answer a different question',
            'Let the other person interrupt',
          ],
        },
      },
      {
        lab: {
          title: 'The same page, repaired',
          at: 0,
          intro: 'Come to the table. I have the dead page and a repaired one. Listen to both, and tell me what each repair did.',
          steps: [
            {
              do: 'Hear the repaired opening',
              see: 'BEN: (holding the empty stand) Where\'s the Fender? ANA: Put the kettle on. BEN: Ana. The greeting is gone, and the empty stand has taken its place.',
            },
            {
              do: 'Spot the repair',
              ask: 'What did "Put the kettle on" do?',
              replies: ['It is an indirect answer: Ana dodges', 'It is exposition', 'It is a greeting'],
              right: 0,
              why: 'Ana avoids the question, so Ben (and the audience) knows she is hiding something. A dodge is an indirect answer.',
            },
            {
              do: 'Hear the interruption',
              see: 'ANA: Rent was due, and the landlord— BEN: Did you sell it to Kowalski? She nods. BEN: He never pays what it\'s worth. One cut-off line and one name tell us the whole history.',
            },
            {
              do: 'Check the specific',
              ask: 'Which detail does the most work in the repaired page?',
              replies: ['The empty stand', 'The word "fine"', 'The kettle'],
              right: 0,
              why: 'An object we can see tells the story before anyone speaks. Specific props and places carry feeling without anyone naming it.',
            },
          ],
          record: 'In your own words: which one repair made the biggest difference, and why?',
          after: 'Notice that no line says "I am angry." You felt it anyway.',
        },
      },
      {
        say: 'One more tool: status. In any exchange someone is up and someone is down. Status is not rank. A child can hold the high status over a parent.',
        board: {
          title: 'Status moves',
          lines: [
            'Up: a joke at the other\'s expense, a sigh, a correction',
            'Down: an apology, a favor asked, a pleading question',
            'Let status swing from line to line',
            'A scene where one person is always up goes flat',
          ],
        },
      },
      { say: 'Repair one cause at a time, then read the page aloud again. If you fix everything at once, you cannot tell which repair helped.' },
      { say: 'And do not make every line a dodge. Sometimes the direct line is the punch, which lands harder after a page of avoiding. Save it for the turn.' },
      { say: 'Lines trade status. A joke at someone\'s expense lifts you. An apology lowers you. Let status swing back and forth, and the exchange feels alive.' },
      {
        check: {
          ask: 'In a hardware store, a clerk answers a customer\'s question with a sigh and "Aisle nine, like the sign says." What is the clerk doing?',
          replies: [
            'Giving the customer high status',
            'Taking the high-status spot with a small put-down',
            'Delivering exposition',
            'Using a specific object',
          ],
          right: 1,
          why: 'The sigh and the jab at the sign put the clerk above the customer. Small status moves like this make dialogue feel real.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would diagnose a dead page and name two repair tools you would try first.',
          look: ['diagnose', 'greeting', 'nose', 'specific', 'indirect', 'interrupt', 'status'],
          model: 'I would read it aloud and mark greetings, feelings stated outright, and lines that tell people what they already know. Then I would add a specific object and let someone answer indirectly or interrupt.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Repair a dead exchange',
          kind: 'write',
          prompt: 'Repair this page. Keep Mina and Joe and the secret that Mina sold his bike, but cut the greeting and stated feelings. Use a specific object, one dodge and one interruption (a dash).',
          starter: 'MINA: Hello, Joe. How are you?\nJOE: I am angry that you sold my bike.\nMINA: I sold it because I felt guilty and needed money.',
          tests: [
            { name: '45 to 130 words', words: [45, 130] },
            { name: 'At least six lines, each with a speaker name in capitals', count: '^[A-Z]{2,}:', min: 6, flags: 'm' },
            { name: 'No greeting or small talk', lacks: '\\b(hello|how are you|good morning|nice to see)\\b', flags: 'i' },
            { name: 'No stated feelings (angry, guilty, betrayed, sad)', lacks: '\\b(i am angry|i feel|i am sad|guilty|betrayed)\\b', flags: 'i' },
            { name: 'An interruption, shown by a dash', uses: '(--|—)' },
            { name: 'Mentions the bike', uses: '\\bbike\\b', flags: 'i' },
          ],
          hints: [
            'Open on the empty hook where the bike hung. Let Mina answer a different question.',
            'Cut Mina off with a dash mid-explanation. Name a specific buyer or a color of the bike.',
          ],
          solution: 'JOE: (pointing at the empty hook) Where\'s the blue Peugeot?\nMINA: Soup is on the stove.\nJOE: Mina.\nMINA: The landlord came on Tuesday and the rent was—\nJOE: Who bought it?\nMINA: A man from the shop on Ash Street.\nJOE: Did he pay what it was worth?\nMINA: He paid what I needed.\nJOE: Dad gave me that bike.',
          review: 'Is the greeting gone, and are feelings shown through objects, dodges and questions instead of stated? Does an interruption appear? Is there a specific object, not just "the bike"?',
          after: 'The page lost words and gained pressure. That is what repair feels like.',
        },
      },
    ],
    recap: [
      'Diagnose a dead page first: greetings, stated feelings, "as you know," one voice, speeches too long to say.',
      'Repair with specific objects, indirect answers and interruptions, so feeling lives under the words.',
      'Status, who is up and who is down, swings through an exchange, and small put-downs and apologies move it.',
      'Read the page aloud; where you stumble or drift, find the cause before you reach for a tool.',
    ],
    words: [
      { term: 'on the nose', means: 'dialogue that says exactly what a character feels' },
      { term: 'indirect answer', means: 'a reply that dodges or answers a different question' },
      { term: 'status', means: 'who holds the higher position in a moment, which can swing line by line' },
      { term: 'exposition', means: 'facts the audience needs, given through the story' },
      { term: 'interruption', means: 'a cut-off line, shown in a script with a dash' },
    ],
    homework: {
      deed: 'Find three dead lines in your own pages and repair each one',
      how: '1. Read your latest pages aloud, alone. 2. Mark any greeting, any stated feeling and any line that tells someone what they already know. 3. Rewrite three of them with a specific object, an indirect answer or an interruption. 4. Keep the before and after side by side on one page.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'thea203-7',
    title: 'Openings, turns and endings on a page budget',
    minutes: 13,
    goals: [
      'Spend a ten-page budget on setup, complication, climax and ending',
      'Write an opening that starts in the middle of trouble',
      'Test an ending for surprise and inevitability',
    ],
    steps: [
      {
        say: 'You know the shape of a ten-minute play. Practice means fitting it onto actual pages. A page is about a minute, so a page budget is a time budget.',
        board: {
          title: 'THEA 203 · Practice: The page budget',
          lines: [
            'About ten pages, about ten minutes',
            'Opening: pages 1–2 (start late)',
            'Complication: pages 3–7',
            'Climax near page 8, then a short ending',
          ],
        },
      },
      {
        say: 'Why a budget? In a short play, space is money. Spend four pages on a morning routine and the story has six pages left to do everything.',
      },
      { say: 'A budget is a guide, not a law. A play can spend three pages on its opening if the opening is itself a fight. Know the plan, then break it on purpose.' },
      { say: 'Opening first. In two pages the audience must learn who, where and what is wrong. The fastest way is to start in the middle of something.' },
      {
        say: 'Take a play about a lost wedding ring. One opening has the bride say, "Today is my wedding." Another has her crawling under a restaurant table.',
        board: {
          title: 'Two openings',
          lines: [
            'A: "Today is my wedding day and I am nervous."',
            'B: Nora crawls under a table, phone light in her teeth.',
            'A tells us. B shows a want and an obstacle.',
            'Start in B. Let line two explain.',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening best starts late in a play about two brothers who find their father\'s will missing?',
          replies: [
            'The brothers talk about how much they loved their father',
            'A narrator explains the family\'s history',
            'Two brothers tear apart a study, each accusing the other of hiding the will',
            'The brothers wake up and eat breakfast',
          ],
          right: 2,
          why: 'The third opening starts with action, a want and an obstacle, already in the middle of trouble. The others spend the opening pages on setup.',
        },
      },
      {
        say: 'Complication next. Each complication must make the want harder to reach, not just add noise. Use "but" and "therefore" to link them.',
      },
      { say: 'If a complication could be swapped for another without changing anything after it, it is noise. A good step changes what happens next.' },
      {
        say: 'A chain for the ring play: Nora looks for it, BUT the manager locks the room, THEREFORE she lies, BUT her fiancé hears. Each step is worse.',
        board: {
          title: 'A complication chain',
          lines: [
            'Nora must find the ring before 6 PM',
            'BUT the manager locks the room',
            'THEREFORE she lies about why she needs in',
            'BUT her fiancé overhears the lie',
          ],
        },
      },
      {
        lab: {
          title: 'Spend a ten-page budget',
          at: 0,
          intro: 'Come to the table. Here are cards for the ring play. Let us place each on the page where it belongs and see what the budget teaches us.',
          steps: [
            {
              do: 'Place the opening card',
              see: 'Nora under the table with her phone light goes on page 1. By page 2 we know the ring is missing and it matters. Nothing else is needed yet.',
            },
            {
              do: 'Place the lie',
              ask: 'About which page does Nora\'s lie to the manager belong?',
              replies: ['Page 1', 'Around pages 3 to 4', 'Page 9'],
              right: 1,
              why: 'The lie is a complication, so it follows the setup. Putting it on page 1 crowds the opening, and page 9 is too late for a complication.',
            },
            {
              do: 'Place the overheard lie',
              see: 'The fiancé overhears around page 6. The stakes now include the marriage, not just the ring. The play has its staircase.',
            },
            {
              do: 'Place the climax',
              ask: 'Where does Nora finally have to choose: confess or keep lying?',
              replies: ['About page 8', 'About page 2', 'About page 5'],
              right: 0,
              why: 'The climax belongs near the end so the staircase has had time to climb. Page 2 is setup and page 5 is still rising action.',
            },
          ],
          record: 'In your own words: which card would you move if the play ran long?',
          after: 'That is a page budget in use. Cards on a table can be rearranged in a minute.',
        },
      },
      {
        say: 'Endings. In a ten-minute play the ending is quick, often a single page or less. It should land on the change, then stop. Do not tidy up afterward.',
      },
      {
        say: 'Test an ending with two questions. Is it surprising, meaning I did not see it coming? Is it inevitable, meaning every step led there?',
        board: {
          title: 'The ending test',
          lines: [
            'Surprising: the audience did not predict it',
            'Inevitable: looking back, it had to happen',
            'Both: the choice came from character',
            'Neither: a coincidence or an explained lesson',
          ],
        },
      },
      { say: 'One trick: write the ending first. If you know the last choice, you can plant its cost in the opening and let every step lean toward it.' },
      { say: 'Beware the lecture ending, where a character explains the moral. Beware, too, the rescue by luck. Let the character choose, and let it cost her.' },
      {
        check: {
          ask: 'In the ring play, Nora\'s friend walks in at page 9 and says, "I found it on the floor!" What is the problem?',
          replies: [
            'The ending is too long',
            'It is a rescue by luck: Nora makes no choice, so the ending is not earned',
            'The ending is too sad',
            'It needs more stage directions',
          ],
          right: 1,
          why: 'A problem solved by someone else\'s lucky find means the character makes no decision. Endings should come from the choices the staircase forced.',
        },
      },
      {
        solve: {
          title: 'Spend the page budget',
          prompt: 'Your ten-page play spends 2 pages on the opening, 1 page on the climax and 2 pages on the ending. How many pages are left for the complications?',
          answer: 5,
          unit: 'pages',
          hints: [
            'Add what is already spent: opening, climax and ending.',
            '2 + 1 + 2 = 5 pages are spoken for.',
            'Subtract that from the ten-page total.',
          ],
          solution: 'Opening 2 + climax 1 + ending 2 = 5 pages. 10 − 5 = 5 pages for the complications, pages 3 to 7, enough for three or four steps of the staircase.',
          after: 'Five pages of complications is a healthy staircase. Fewer, and the climax feels sudden.',
        },
      },
      {
        note: {
          prompt: 'Think of a play, movie or story whose ending surprised you but felt right. In two lines, say what was surprising and why it was inevitable.',
          example: 'In a movie I know, the hero gives up the prize to save a friend. I did not expect it, but she had been choosing people over things the whole time.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a late opening and a page plan',
          kind: 'write',
          prompt: 'For a play about two people locked out of a theater before opening night, write one paragraph naming your opening image, then four lines labeled Pages 1-2, Pages 3-6, Pages 7-8 and Pages 9-10 saying what happens.',
          starter: 'Two people are locked out. Then they get in.',
          tests: [
            { name: '60 to 170 words', words: [60, 170] },
            { name: 'A line starting with Pages 1-2', uses: '^\\s*pages 1\\s*-\\s*2\\b', flags: 'im' },
            { name: 'A line starting with Pages 3-6', uses: '^\\s*pages 3\\s*-\\s*6\\b', flags: 'im' },
            { name: 'A line starting with Pages 7-8', uses: '^\\s*pages 7\\s*-\\s*8\\b', flags: 'im' },
            { name: 'A line starting with Pages 9-10', uses: '^\\s*pages 9\\s*-\\s*10\\b', flags: 'im' },
            { name: 'Names a want', uses: '\\b(wants?|must|needs? to|trying to|tries to)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a picture, such as someone climbing a fire escape, then four plan lines.',
            'Each plan line should say what a character wants or does. Make Pages 7-8 a choice.',
          ],
          solution: 'Opening image: Tess is halfway up a fire escape in her costume, one shoe in her teeth.\nPages 1-2: Tess and Ro, the stage manager, find the stage door locked ten minutes before the curtain; Tess must get in.\nPages 3-6: She tries charm, then a lie about a cue, then a bargain, while Ro keeps changing sides.\nPages 7-8: Ro reveals he locked it on purpose and Tess must choose to expose him or go on.\nPages 9-10: She goes on, leaving the key with him, and the curtain rises.',
          review: 'Does the opening start in the middle of trouble? Does the plan spend pages sensibly, with the choice near pages 7 or 8 and a short ending? Is each part about a character\'s want or action?',
          after: 'A page budget turns a vague idea into a map you can follow.',
        },
      },
    ],
    recap: [
      'A page is about a minute, so a page budget is a time budget; spend it on purpose.',
      'Open in the middle of trouble within two pages, then climb a staircase of complications linked by "but" and "therefore."',
      'The climax comes near page 8, and the ending is short: land on the change and stop.',
      'An ending should be surprising and inevitable; a lecture or a lucky rescue means the character never chose.',
    ],
    words: [
      { term: 'page budget', means: 'a plan for how many pages each part of a play gets' },
      { term: 'staircase', means: 'a run of complications, each making the want harder to reach' },
      { term: 'inevitable', means: 'looks, in hindsight, as if it had to happen' },
      { term: 'lecture ending', means: 'an ending where a character explains the moral' },
      { term: 'rescue by luck', means: 'a problem solved by chance instead of the character\'s choice' },
    ],
    homework: {
      deed: 'Plan a ten-page budget for a play and write its first half page',
      how: '1. Choose an idea for a ten-minute play, yours or the locked-out one. 2. On paper, divide ten pages into opening, complications, climax and ending, and write one line of story for each. 3. Write the first half page of script so that it starts in the middle of trouble. 4. Keep the plan page to show.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'thea203-8',
    title: 'Cutting and compressing to the clock',
    minutes: 13,
    goals: [
      'Time a read and work out how much must go',
      'Cut by methods that keep the want and the turn',
      'Compress a speech into a line an actor can say in one breath',
    ],
    steps: [
      {
        say: 'Almost every first draft runs long. Today is practice in cutting. The aim is not to lose the play. The aim is to lose what the play does not need.',
        board: {
          title: 'THEA 203 · Practice: Cutting to the clock',
          lines: [
            'Time the read aloud, with pauses',
            'Work out what percent must go',
            'Cut greetings, repeats and explanations first',
            'Keep the want and the turn',
          ],
        },
      },
      { say: 'Start by timing. Read the play aloud at a normal pace, doing the pauses and actions, with a stopwatch. The page count only estimates the time.' },
      { say: 'Bring a pencil and mark the time at the end of each page as you read. You will see where the play slows down, not only how long it runs.' },
      { say: 'Pages lie in both directions. A page of one-word lines is short, and a page of speeches is long. The clock tells the truth.' },
      {
        say: 'Next, turn the overrun into a percent. If you need to lose a fifth, that is a different job from losing a tenth, and you can plan it.',
        board: {
          title: 'How much must go?',
          lines: [
            'Read time: 12 minutes. Limit: 10.',
            'Over by 2 minutes',
            '2 ÷ 12 = 0.167, about 17 percent',
            'Cut about one line in every six',
          ],
        },
      },
      {
        check: {
          ask: 'Your timed read runs 12.5 minutes and the limit is 10. About what share of the play must go?',
          replies: [
            'About 10 percent',
            'About 20 percent',
            'About 25 percent',
            'About 2.5 percent',
          ],
          right: 1,
          why: 'The overrun is 2.5 minutes, and 2.5 ÷ 12.5 = 0.20, so about 20 percent. Dividing by the limit instead gives 25, a common slip.',
        },
      },
      { say: 'Now the order of cuts. Cheapest first: greetings and goodbyes, repeated lines, and lines that explain what the audience already saw.' },
      {
        say: 'Next, a trick of speeches. Cut the first sentence and the last sentence of a long speech. People often warm up before the point and tidy up after it.',
        board: {
          title: 'The cut list, cheapest first',
          lines: [
            '1. Greetings, goodbyes, "well" and "so"',
            '2. Lines that repeat an earlier line',
            '3. First and last sentence of a speech',
            '4. A whole beat that does not turn',
          ],
        },
      },
      { say: 'Do not delete for good. Save the cut play as a new draft and keep a cuts file. A cut you can undo is much easier to make.' },
      { say: 'If cutting lines is not enough, merge. Two minor characters can become one. Two short scenes in one place can run together.' },
      { say: 'After cuts, read again aloud. A cut can leave a hole, such as a name nobody introduced. Fix the seam with a word, not a paragraph.' },
      { say: 'Never cut the want or the turn. If a cut makes the audience unsure what someone is after, put it back and cut something else.' },
      {
        lab: {
          title: 'Time a read and cut it',
          at: 2,
          intro: 'Come up to the lighting gallery. Bea has a stopwatch and a ten-page draft. She will read it aloud, and we will find where the time goes.',
          steps: [
            {
              do: 'Start the stopwatch and read',
              see: 'Bea reads at a steady pace, pauses included. The clock stops at 11 minutes 40 seconds. The limit is ten.',
            },
            {
              do: 'Find the dead weight',
              see: 'You mark a four-line greeting, a speech that repeats the first scene, and a beat where two characters agree. Together they add up to about a minute and a half.',
            },
            {
              do: 'Judge a cut',
              ask: 'The draft has a quiet speech where Jo finally admits her want. Should you cut it?',
              replies: ['Yes, it is quiet', 'No, it holds the turn', 'Yes, speeches are always long'],
              right: 1,
              why: 'The speech holds the want and the turn, which a cut must never remove. Length alone is not a reason; function is.',
            },
            {
              do: 'Read again after the cuts',
              see: 'The second read takes 10 minutes 5 seconds. Five more seconds can come from trimming two stage directions. The play is now within the limit.',
            },
          ],
          record: 'In your own words: which three things would you cut first from your own draft, and why?',
          after: 'Notice how much of the cut was greeting and repeats. Most writers find the same.',
        },
      },
      {
        say: 'Last, compress. A long speech can often become one line. Ask what the speech does, then say that, in the character\'s own words, once.',
        board: {
          title: 'Compress a speech',
          lines: [
            'Before: 60 words about how late he always is',
            'What it does: accuses her of not listening',
            'After: "You never wait for me to finish."',
            'Test: can the actor say it in one breath?',
          ],
        },
      },
      {
        check: {
          ask: 'A speech runs 70 words and repeats the same complaint three times. What is the best compression?',
          replies: [
            'Make it 70 words but speak faster',
            'Keep the first version and cut the want',
            'Keep one strong version of the complaint and cut the two repeats',
            'Move it to a stage direction',
          ],
          right: 2,
          why: 'Repeating adds length, not meaning. Keep the strongest version, and the speech does its job in a third of the words.',
        },
      },
      {
        solve: {
          title: 'How much to cut?',
          prompt: 'Your timed read is 14 minutes and the contest limit is 10. What percent of the play must be cut? Round to the nearest whole percent.',
          answer: 29,
          unit: 'percent',
          tolerance: 1,
          hints: [
            'First find how many minutes you are over.',
            'The overrun is 4 minutes. Divide it by the length you have now, 14.',
            '4 ÷ 14 is about 0.2857.',
          ],
          solution: 'Over by 14 − 10 = 4 minutes. 4 ÷ 14 = 0.2857, which is about 29 percent. Cutting by the limit instead (4 ÷ 10) would wrongly say 40 percent.',
          after: 'Twenty-nine percent is a big cut, but it is mostly greetings and repeats.',
        },
      },
      {
        explain: {
          ask: 'Explain your method for cutting a play that runs three minutes too long, and what you would never cut.',
          look: ['time', 'percent', 'greeting', 'repeat', 'merge', 'want', 'turn'],
          model: 'I would time a read, work out the percent, then cut greetings, repeats and the first or last sentence of speeches. I would merge small parts and never cut the want or the turn.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Compress a speech',
          kind: 'write',
          prompt: 'This speech is about 50 words and repeats itself. Rewrite it in 30 words or fewer as ELLA, keeping her want: she wants her father to stop checking her phone.',
          starter: 'ELLA: Dad, I really need to talk to you. You always look at my phone, and I hate it when you look at my phone, and I want you to stop looking at my phone, because it is my phone and it makes me feel like you do not trust me at all, ever.',
          tests: [
            { name: '8 to 30 words in all', words: [8, 30] },
            { name: 'Still a line spoken by ELLA', uses: '^\\s*ELLA\\s*:', flags: 'm' },
            { name: 'Keeps the want: the phone', uses: '\\bphone\\b', flags: 'i' },
            { name: 'No repeating "I hate it when"', lacks: 'hate it when', flags: 'i' },
            { name: 'Mentions trust', uses: '\\btrust', flags: 'i' },
          ],
          hints: [
            'What does the speech do? It asks him to stop and says why. Say each once.',
            'Try: a command about the phone, then one short reason about trust.',
          ],
          solution: 'ELLA: Dad, stop checking my phone. If you trusted me, you wouldn\'t need to.',
          review: 'Is the speech at least half the length, with the want (stop checking the phone) and the reason (trust) each said once, in a voice a teenager could say in one breath?',
          after: 'Thirteen words do what fifty did. That is compression.',
        },
      },
    ],
    recap: [
      'Time the read aloud with a stopwatch, then turn the overrun into a percent: overrun divided by your current length.',
      'Cut cheapest first: greetings, repeats, the first and last sentences of speeches, then whole beats that do not turn.',
      'Merge small characters or scenes when line cuts are not enough, but never cut the want or the turn.',
      'Compress a speech by asking what it does, then saying that once, in a line an actor can speak in one breath.',
    ],
    words: [
      { term: 'overrun', means: 'how much longer a draft is than its time limit' },
      { term: 'compress', means: 'to say the same thing in fewer words' },
      { term: 'merge', means: 'to combine two characters or scenes into one' },
      { term: 'stopwatch read', means: 'a timed read aloud, with pauses and actions' },
    ],
    homework: {
      deed: 'Time a read of your pages and cut ten percent',
      how: '1. Read your pages aloud with a phone stopwatch, including pauses. Write the time. 2. Cut ten percent: greetings and repeats first. 3. Compress one long speech into one line. 4. Read again and write the new time. 5. Keep both versions and both times to show.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'thea203-9',
    title: 'The script page: format and a clean file',
    minutes: 12,
    goals: [
      'Read a call for plays and list exactly what it asks for',
      'Set up a title page, setting and character list the way theaters expect',
      'Export a clean PDF and check it before it leaves your hands',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Here we work as playwrights do today. Our case: a small theater has posted a call for ten-minute plays, and you will send one.',
        board: {
          title: 'THEA 203 · On the Job: The script page',
          lines: [
            'The call says what the theater wants',
            'Front matter: title page, setting, characters',
            'A clean page: readable, numbered, consistent',
            'Export a PDF and proof it before sending',
          ],
        },
      },
      {
        say: 'The call asks for ten pages at most, a PDF, a title page with contact details, a cast list, and no name on the script pages. That is a blind read.',
        board: {
          title: 'What the call asks',
          lines: [
            'Ten pages at most, not counting the title page',
            'PDF only',
            'Title page: title, name, email, phone',
            'Script pages carry the title only, not your name',
          ],
        },
      },
      { say: 'Rule one: the call beats every style guide. Read its rules twice and make a checklist. A script that breaks the rules may be dropped unread.' },
      { say: 'Beyond the call, there is no single law of play format. Publishers and theaters have house styles. What follows is the common, readable core.' },
      {
        say: 'The title page carries the title, your name and contact details. Then comes the front matter: a short setting line and the cast list.',
        board: {
          title: 'The front matter',
          lines: [
            'TITLE: THE LAST BUS',
            'SETTING: A bus shelter, late at night. Now.',
            'CHARACTERS: ROSA (30s), tired, kind',
            'LUIS (late 20s), her brother, defensive',
            'Running time: about 10 minutes',
          ],
        },
      },
      { say: 'The setting line is one short sentence: where and when. The stage is real, so name a place a few chairs and a lamp could suggest.' },
      { say: 'Why list ages and a few words? A casting director scans the list to see how many actors and what kinds. Keep it short, and honest to your pages.' },
      {
        say: 'On the page, the speaker\'s name goes in capitals, then the line. Directions go in parentheses and stay short. Leave the camera to the movies.',
        board: {
          title: 'A clean page',
          lines: [
            'ROSA: One more day. That is all I am asking.',
            'LUIS: (checking his phone) The buyer is on his way.',
            'Do not write "CLOSE UP" or "CUT TO"',
            'Twelve-point type; one-inch margins; numbered pages',
          ],
        },
      },
      {
        check: {
          ask: 'Which direction does NOT belong in a stage script?',
          replies: [
            'LUIS: (checking his phone) The buyer is on his way.',
            'ROSA: (pause) One more day.',
            'CLOSE UP on Rosa\'s trembling hand.',
            'SETTING: A bus shelter, late at night.',
          ],
          right: 2,
          why: 'A camera direction belongs to film, because a stage audience sees the whole stage at once. Short directions for action or setting are normal on the stage.',
        },
      },
      { say: 'Tools: any word processor will do, such as Word or Google Docs. Script programs like Final Draft and WriterDuet have stage-play templates.' },
      { say: 'The tool matters less than the result. Every one of them can export a PDF, which keeps your page breaks exactly as you set them.' },
      {
        lab: {
          title: 'Proof a script page',
          at: 0,
          intro: 'Come to the table. I have a page that a call would reject. We will find what is wrong before the reader does.',
          steps: [
            {
              do: 'Look at the title page',
              see: 'The page says only "my play." No name, no email, and no phone number. The call asked for all three, so nobody could reply.',
            },
            {
              do: 'Count the pages',
              ask: 'The call allows ten pages. The file has eleven script pages plus a title page. What do you do?',
              replies: ['Send it anyway', 'Cut a page before sending', 'Shrink the type to fit'],
              right: 1,
              why: 'The limit is a rule. Shrinking the type is a trick readers spot at once, and sending eleven pages risks an unread rejection.',
            },
            {
              do: 'Check the names',
              see: 'The cast list says LUIS, but page four says LOUIS and page six says LEWIS. An actor reading aloud would stop and ask. Fix every one to match.',
            },
            {
              do: 'Open the PDF on a phone',
              see: 'A line of dialogue is split across two pages with the speaker name left behind. Adjust the break so a speaker\'s name never sits alone at the bottom.',
            },
          ],
          record: 'In your own words: list three checks you will always make before sending a script.',
          after: 'Every one of those mistakes is common, and every one is fixed in five minutes.',
        },
      },
      {
        say: 'Ethics matters, too. Your play is yours from the moment you write it. Send only your own work, credit any collaborator, and be honest on every form.',
      },
      {
        check: {
          ask: 'The call is a blind read. Where should your name appear?',
          replies: [
            'On every page, for reference',
            'Only on the title page, and not on the script pages',
            'In the file name and on every page',
            'Nowhere, even in the email',
          ],
          right: 1,
          why: 'A blind read keeps the name off the script pages so readers judge only the writing. The title page or the email carries your contact details, as the call directs.',
        },
      },
      { say: 'One last habit: export, then open the PDF as a stranger would. Check page one, the last page and one page in the middle before you send.' },
      {
        note: {
          prompt: 'Write your own five-item checklist for sending a script to a call. Think about rules, names, pages and the file.',
          example: 'Read the rules. Count pages. Match every name. Export PDF and open it. Name the file with the title.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the front matter',
          kind: 'write',
          prompt: 'Write the title page and front matter for your own play: a title, "by" and your name, an email line, a setting line, two characters with ages and a few words, and a running time.',
          starter: 'My play is about a house.',
          tests: [
            { name: '30 to 110 words', words: [30, 110] },
            { name: 'A "by" line with a name', uses: '\\bby\\s+[A-Za-z]+', flags: 'i' },
            { name: 'An email line', uses: '(email|e-mail|@)', flags: 'i' },
            { name: 'A setting line', uses: '^\\s*setting\\s*:', flags: 'im' },
            { name: 'Characters with ages', uses: '\\([^)]*\\d[^)]*\\)' },
            { name: 'A running time', uses: 'running time', flags: 'i' },
          ],
          hints: [
            'Start with TITLE, then "by" and your name, then the email.',
            'List characters like: ROSA (30s), tired and kind. End with Running time: about 10 minutes.',
          ],
          solution: 'THE LAST BUS\nby Alex Rivera\nEmail: alex@example.com\n\nSETTING: A bus shelter, late at night. The present.\n\nCHARACTERS:\nROSA (30s), tired and kind\nLUIS (late 20s), her brother, defensive\n\nRunning time: about 10 minutes',
          review: 'Is the front matter complete and in the order a theater expects? Are the characters described in a few useful words, and is the setting one short line?',
          after: 'That is the front door of your script. Readers form an opinion in the first minute.',
        },
      },
    ],
    recap: [
      'The call for plays beats any style guide: read it twice and make a checklist.',
      'A script opens with a title page, a short setting line and a cast list with ages and a few words.',
      'Speaker names go in capitals, directions in parentheses stay short, and camera directions belong to film.',
      'Export a PDF and proof it as a stranger would: pages, names, page breaks and contact details.',
    ],
    words: [
      { term: 'call for plays', means: 'a theater\'s announcement of what scripts it will read and the rules' },
      { term: 'blind read', means: 'a reading where the writer\'s name is kept off the script pages' },
      { term: 'front matter', means: 'the title page, setting and cast list before the dialogue' },
      { term: 'cast list', means: 'the list of characters, with ages and a few words each' },
      { term: 'house style', means: 'the formatting a theater or publisher prefers' },
    ],
    homework: {
      deed: 'Format your pages with a title page, cast list and a proofed PDF',
      how: '1. Open your latest pages in any word processor. 2. Add a title page, a setting line and a cast list with ages. 3. Set names in capitals, twelve-point type, one-inch margins and page numbers. 4. Fix any name spelled two ways. 5. Export a PDF and open it on your phone to check the page breaks.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'thea203-10',
    title: 'Working with actors and a director',
    minutes: 12,
    goals: [
      'Prepare what a director needs before a reading',
      'Answer an actor\'s question with a verb instead of a line reading',
      'Handle requests for changes, and thank people well afterward',
    ],
    steps: [
      {
        say: 'Our case today: Priya, a director at a community theater, wants to hold a reading of your play on Thursday evening. Let us see how the work is done.',
        board: {
          title: 'THEA 203 · On the Job: The room',
          lines: [
            'The writer supplies pages, answers, and trust',
            'The director shapes the reading',
            'Actors ask questions: that is the work',
            'Changes need a clear yes or no',
          ],
        },
      },
      { say: 'Start with the writer\'s role. You are not directing. You provide the pages, answer questions, and listen. Your play speaks through other people now.' },
      {
        say: 'Priya will want a few things. A clean script for every actor, a copy for whoever reads the stage directions, and a cast list.',
        board: {
          title: 'What a director needs',
          lines: [
            'One clean script per actor, plus one spare',
            'A reader for the stage directions',
            'The cast list: how many actors, what ages',
            'Your yes: when, where, and any limits',
          ],
        },
      },
      {
        say: 'On rights: your play is yours from the moment you write it. A free reading among friends needs only a clear yes, in an email.',
      },
      { say: 'State any limit kindly, such as no recording or sharing the file. Registering with the U.S. Copyright Office is optional; its site explains how.' },
      {
        check: {
          ask: 'Priya asks if she can hold a free reading of your play for friends. Which reply is best?',
          replies: [
            'Sure, whatever',
            'Yes to a free reading on Thursday. Please do not record or share the file. Thank you!',
            'No, you must pay me first',
            'I do not know, ask someone else',
          ],
          right: 1,
          why: 'A clear yes with its limits in writing protects both of you and sounds warm. A vague "whatever" or a refusal leaves everyone guessing or hurt.',
        },
      },
      {
        say: 'At the reading, an actor may ask, "What do I want in this pause?" Do not be offended. It means the actor takes your page seriously.',
      },
      { say: 'Answer with a verb, not a sound. "She is trying to win him back" gives the actor something to do. "Say it sadly" gives the actor only a mood.' },
      {
        say: 'That is why parentheses like "(sadly)" and "(with a tear)" do harm. They tell an actor how to feel. Let your lines and wants do that work.',
        board: {
          title: 'Who gets which note',
          lines: [
            'To the actor: a want, a verb, a clue about the past',
            'To the director: what the play is about',
            'To the stage manager: cues, props, timing',
            'Notes about feelings: let the actor find them',
          ],
        },
      },
      {
        lab: {
          title: 'A rehearsal day with the stage manager',
          at: 1,
          intro: 'Come to the wings. Marcus keeps the prompt book. He will show you how a rehearsal day runs and which notes belong to whom.',
          steps: [
            {
              do: 'Read the call sheet',
              see: 'Marcus holds up a one-page call sheet: who is needed, what time, which pages. "Fifteen minutes early is on time," he says. Everyone reads it before they arrive.',
            },
            {
              do: 'Hear an actor\'s question',
              see: 'The actor playing Luis stops and asks, "What does he want when she says it\'s for their mother?" Everyone looks at you.',
            },
            {
              do: 'Choose your answer',
              ask: 'Which answer helps the actor most?',
              replies: ['"He wants to end the talk before he feels anything."', '"Play it angry."', '"Just say the line."'],
              right: 0,
              why: 'A want gives the actor something to do, and it tells him what the pause is for. A mood or a flat order leaves him guessing.',
            },
            {
              do: 'Route a prop note',
              ask: 'The bus shelter needs a bench. Who should hear about it?',
              replies: ['Marcus, the stage manager', 'The audience', 'Luis, the actor'],
              right: 0,
              why: 'Props and cues go through the stage manager, who tracks them in the prompt book. A writer handing out notes to everyone makes noise.',
            },
          ],
          record: 'In your own words: write a verb-answer for one question an actor might ask about your own play.',
          after: 'That is the rhythm of a rehearsal room: pages, questions, answers, and one person calling the cues.',
        },
      },
      {
        say: 'Now changes. If Priya or an actor suggests a cut, ask what problem they are trying to solve. The problem is real, even when the fix is not yours.',
        board: {
          title: 'Answering a request for a change',
          lines: [
            '1. Listen; ask where the trouble is',
            '2. Name the problem, not the fix',
            '3. Say yes, no, or "let me try something"',
            '4. Agree in writing before the next rehearsal',
          ],
        },
      },
      { say: 'Be early, stay quiet while the director works, and bring a pencil. A reading is a gift from people giving up an evening. Treat it that way.' },
      {
        say: 'You may say yes, no, or "let me try something." Many U.S. theater agreements keep the writer\'s words from changing without the writer\'s approval.',
      },
      {
        check: {
          ask: 'An actor says a speech is too long and she keeps running out of breath. What should you do first?',
          replies: [
            'Tell her to practice breathing',
            'Ask where she runs out of breath, then try a cut or a break',
            'Refuse any change',
            'Rewrite the whole scene tonight',
          ],
          right: 1,
          why: 'Breath is a real clue that the line is too long to say. Ask where it breaks, then fix the page. Refusing, or rewriting everything, misses the point.',
        },
      },
      { say: 'Afterward, thank everyone, even if the reading went badly. Send a short note that names one thing each person did well and one thing you learned.' },
      {
        note: {
          prompt: 'Write one question an actor might ask about your own play, and your answer to it as a verb.',
          example: 'Question: What does Rosa want when she goes quiet? Answer: She wants Luis to notice she is scared without her having to say so.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the handoff email to the director',
          kind: 'write',
          prompt: 'Write a short email to Priya. Say yes to a reading on Thursday, attach the script and cast list, name any limit, and say you will attend.',
          starter: 'Hi. Sure, you can do it.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Mentions Thursday', uses: '\\bThursday\\b' },
            { name: 'Mentions the script or pages', uses: '\\b(script|pages|copies)\\b', flags: 'i' },
            { name: 'Mentions the cast or actors', uses: '\\b(cast|actors?)\\b', flags: 'i' },
            { name: 'Names a limit (record, share)', uses: '\\b(record|recording|share|sharing|file)\\b', flags: 'i' },
            { name: 'Says thanks', uses: '\\bthank', flags: 'i' },
          ],
          hints: [
            'Open with a clear yes, then list what you attached.',
            'Name one limit kindly, such as no recording, and say you will be there.',
          ],
          solution: 'Hi Priya,\n\nYes, please go ahead with a reading of my play on Thursday. I have attached the script and a cast list with ages. It takes two or three actors, and you will want one reader for the stage directions.\n\nOne request: please do not record the reading or share the file outside the group. I will be there at least fifteen minutes early, and I am happy to answer any question from the actors.\n\nThank you so much for doing this.\n\nAlex',
          review: 'Is the yes clear, are the attachments and limit named, and is the tone warm and professional? Is it short enough for a busy director to read in a minute?',
          after: 'That is an email a director will gladly answer.',
        },
      },
    ],
    recap: [
      'The writer supplies clean pages, a cast list, answers and a clear yes with any limits, in writing.',
      'Answer an actor\'s question with a want or verb, never with a mood or a line reading.',
      'Props and cues go through the stage manager; notes about the story go to the director.',
      'When someone asks for a change, find the problem behind it, then say yes, no or "let me try something," and thank everyone.',
    ],
    words: [
      { term: 'call sheet', means: 'a one-page notice of who is needed, when and which pages' },
      { term: 'line reading', means: 'a direction telling an actor exactly how to say a line' },
      { term: 'stage manager', means: 'the person who keeps the script of cues and runs the rehearsal and show' },
      { term: 'staged reading', means: 'a performance of a script by actors with scripts in hand' },
      { term: 'rights', means: 'your legal control over who may perform or copy your play' },
    ],
    homework: {
      deed: 'Ask two people to read your pages and send a thank-you note',
      how: '1. Print or share your pages with two friends. 2. Before they read, send each a short message saying what you need: read it aloud, no feedback yet, thank you. 3. After, write down one question they asked and your answer as a verb. 4. Send each a thank-you naming one good thing they did. 5. Keep the messages to show.',
      link: 'https://www.copyright.gov/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'thea203-11',
    title: 'Submitting to a call for ten-minute plays',
    minutes: 12,
    goals: [
      'Write a logline, a short synopsis and a bio that fit a call',
      'Send a clean submission email and keep a tracker',
      'Tell a fair call from one that costs too much or takes your rights',
    ],
    steps: [
      {
        say: 'Today\'s case: a festival has posted a call for ten-minute plays. Writers send them in, readers choose, and a few plays get staged. Let us enter one.',
        board: {
          title: 'THEA 203 · On the Job: Submitting',
          lines: [
            'Read the call twice; make a checklist',
            'Logline, synopsis and bio, short and true',
            'A clean email; one file, as asked',
            'A tracker, and a nose for bad deals',
          ],
        },
      },
      {
        say: 'The call asks for an unproduced play of ten pages or fewer, two to four actors, a PDF by email, a synopsis, and a short bio. It has no fee.',
        board: {
          title: 'The call, as a checklist',
          lines: [
            'Unproduced; ten pages or fewer',
            'Two to four actors',
            'PDF by email before the deadline',
            'Synopsis: about 50 words. Bio: 2–3 sentences',
            'No fee; the writer keeps all rights',
          ],
        },
      },
      { say: 'First, the logline: one sentence that says who wants what and what stands in the way. It is the pitch a busy reader remembers.' },
      {
        say: 'A formula helps: a character, a want, an obstacle and the stakes in one sentence. Here is one for the play we used in unit one.',
        board: {
          title: 'A logline',
          lines: [
            'WHO: a woman',
            'WANTS: to keep her brother from selling their house',
            'BUT: he is ashamed of his debts',
            '"A woman has one night to stop her brother selling the house."',
          ],
        },
      },
      { say: 'Next, the synopsis, about fifty words. Tell the story from the start to the end. Unless the call says otherwise, readers want the ending.' },
      { say: 'Then the bio: two or three true sentences. With no credits, say what is true: you are a student, where you study, and you wrote this in a class.' },
      {
        check: {
          ask: 'Which is the best logline for a play about two sisters and a missing key?',
          replies: [
            'A play about family and the way we live',
            'Two sisters have until dawn to find a key that one of them has hidden',
            'A tender, funny, moving journey of two sisters',
            'A play that asks big questions about trust',
          ],
          right: 1,
          why: 'It names the characters, a want, a deadline and an obstacle. The others use vague praise or themes that tell a reader nothing about the story.',
        },
      },
      {
        say: 'Now the email. Follow the call\'s subject line exactly. Keep the body short: your title, one line, the attachments, your thanks. No apologies.',
        board: {
          title: 'The submission email',
          lines: [
            'Subject: Submission: THE LAST BUS (Rivera)',
            'Dear Festival Readers, I am submitting my ten-minute play.',
            'Attached: script (PDF). Below: synopsis and bio.',
            'Thank you for reading. — Alex Rivera',
          ],
        },
      },
      { say: 'Reuse, but customize. The same logline and bio can go to every call, but the email, the subject line and the page limit must match each call.' },
      {
        lab: {
          title: 'Assemble a submission packet',
          at: 0,
          intro: 'Come to the table. Here is a packet for the festival. Together we will check every piece against the call before it goes out.',
          steps: [
            {
              do: 'Check the checklist',
              see: 'The packet has the PDF, a synopsis of 48 words, a bio of three sentences, and a cover email. The call asked for exactly these. Nothing is missing.',
            },
            {
              do: 'Read the synopsis',
              ask: 'The synopsis ends with "You will have to read the play to find out." Is that right for this call?',
              replies: ['Yes, it builds suspense', 'No, the call wants the ending', 'Yes, readers hate spoilers'],
              right: 1,
              why: 'Readers use the synopsis to judge the whole story, and the call asks for the ending. A teaser costs you the chance to be considered.',
            },
            {
              do: 'Read the email subject',
              see: 'The subject reads "play." The call asked for "Submission: TITLE (Surname)." Fix it, because sorted by subject, an unmarked email can be missed.',
            },
            {
              do: 'Check the bio',
              ask: 'The bio says "award-winning playwright," but you have won nothing. What do you do?',
              replies: ['Keep it; nobody checks', 'Replace it with something true', 'Add three more awards'],
              right: 1,
              why: 'A bio must be true. A student bio that says so plainly is respected, and a false claim can end a relationship with a theater.',
            },
          ],
          record: 'In your own words: write your own bio for a first submission, in two true sentences.',
          after: 'That packet is ready. Nothing in it needed talent, only care.',
        },
      },
      { say: 'Keep a tracker. A spreadsheet in Google Sheets or Excel does it: columns for the play, call, deadline, fee, date sent and answer.' },
      { say: 'Plan the deadline early. If it falls at midnight, have your PDF ready by noon, so a late email or a bad file cannot sink it.' },
      { say: 'Silence is normal. Many calls answer only the plays they choose, and a no says nothing about your talent. Log it, and send the play somewhere else.' },
      {
        say: 'Watch for fees and rights. Prefer calls with no fee. Be careful when a call charges a lot or asks you to give up rights. Ask your teacher first.',
        board: {
          title: 'Fees and rights',
          lines: [
            'Free calls first; set a fee budget',
            'Never give up rights without reading the terms',
            'Check "simultaneous submissions": allowed or not?',
            'Submit only your own, unproduced work if asked',
          ],
        },
      },
      {
        check: {
          ask: 'A contest charges a $40 entry fee and says it will own the winning play. What should you do?',
          replies: [
            'Pay at once; it is a chance to win',
            'Pay twice for two plays',
            'Pause, read the terms, and ask a teacher before sending anything',
            'Send it and read the terms later',
          ],
          right: 2,
          why: 'Giving up the rights to your play is a big step, so read and ask before anything leaves your hands. Never send first and read later.',
        },
      },
      {
        solve: {
          title: 'The fee budget',
          prompt: 'You set a $30 budget for submission fees. You want to enter calls charging $0, $10, $10, $15 and $20. If you enter all five, by how many dollars do you go over budget?',
          answer: 25,
          unit: 'dollars',
          hints: [
            'Add up the five fees.',
            '0 + 10 + 10 + 15 + 20 = 55.',
            'Subtract the $30 budget from the total.',
          ],
          solution: 'The fees total 0 + 10 + 10 + 15 + 20 = $55. The budget is $30, so you would be over by 55 − 30 = $25. Choose the free calls and one or two cheap ones.',
          after: 'A budget keeps a hobby from becoming a bill.',
        },
      },
      {
        note: {
          prompt: 'Imagine your own play is ready. Write a one-sentence logline for it, naming a character, a want and an obstacle.',
          example: 'A night nurse has one shift to keep a patient from learning her son has died.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a logline and a synopsis',
          kind: 'write',
          prompt: 'For a play you have or imagine, write a one-sentence logline, a blank line, then a synopsis of 45 to 70 words that includes the ending.',
          starter: 'It is a play about a family.',
          tests: [
            { name: 'Two paragraphs: logline, then synopsis', paragraphs: [2, 2] },
            { name: '55 to 110 words in all', words: [55, 110] },
            { name: 'The logline names a want', uses: '\\b(wants?|must|has to|needs? to|tries to|trying to|one night|until)\\b', flags: 'i' },
            { name: 'The synopsis gives an ending', uses: '\\b(ends?|ending|finally|in the end|at last|lets|chooses|decides|leaves)\\b', flags: 'i' },
            { name: 'No vague praise (journey, moving, powerful)', lacks: '\\b(moving|powerful|journey|heartwarming|tender)\\b', flags: 'i' },
          ],
          hints: [
            'One sentence for the logline: a character, a want, an obstacle. Then a blank line.',
            'In the synopsis, tell the story start to finish and say how it ends.',
          ],
          solution: 'A woman has one night to stop her brother from selling their late mother\'s house.\n\nRosa meets her brother Luis at a bus shelter hours before the buyer arrives. She coaxes, bargains and shames him, but he is hiding a debt he cannot say aloud. When Rosa admits she cannot face the house alone, he finally speaks. He decides to sell, and she chooses to go with him to sign.',
          review: 'Is the logline a single sentence with a character, a want and an obstacle? Does the synopsis tell the story through to its ending, in plain words without praise?',
          after: 'With a logline and a synopsis, your play can introduce itself.',
        },
      },
    ],
    recap: [
      'A submission packet is a clean PDF, a logline, a synopsis with the ending, a short true bio and a short email.',
      'A logline is one sentence: who wants what, and what stands in the way.',
      'Keep a tracker with the play, call, deadline, fee, date sent and answer; silence and no are normal.',
      'Prefer free calls, set a fee budget, and never give up rights or send first and read terms later.',
    ],
    words: [
      { term: 'logline', means: 'a one-sentence pitch: who wants what and what stands in the way' },
      { term: 'synopsis', means: 'a short summary of the whole story, ending included' },
      { term: 'bio', means: 'two or three true sentences about the writer' },
      { term: 'unproduced', means: 'a play that has not had a full production; each call defines it, so read its wording' },
      { term: 'simultaneous submission', means: 'sending the same play to several calls at once' },
      { term: 'tracker', means: 'a spreadsheet that records each submission and its answer' },
    ],
    homework: {
      deed: 'Write a logline, synopsis and bio and start a submission tracker',
      how: '1. Write a one-sentence logline for your play. 2. Write a synopsis of about 50 words that includes the ending. 3. Write a true two-sentence bio. 4. Open a spreadsheet with columns: play, call, deadline, fee, sent, answer. 5. Find one real call for ten-minute plays, read its rules, and add it to the tracker.',
      link: 'https://newplayexchange.org/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'thea203-12',
    title: 'Ads, audio and speeches: the same skills at work',
    minutes: 12,
    goals: [
      'Turn a client brief into a timed, spoken script',
      'Fit words to seconds, and format a script for the ear',
      'Apply want, obstacle and turn to ads, game lines and speeches',
    ],
    steps: [
      {
        say: 'Not every writer for the ear works in a theater. Today\'s case: Maria owns a bakery and wants a thirty-second radio spot for her Saturday market stall.',
        board: {
          title: 'THEA 203 · On the Job: Writing for the ear',
          lines: [
            'Start from the brief: who, what, one message',
            'Words fit seconds: about 2.5 a second',
            'Audio format: ANNCR, SFX, a clean read',
            'The same craft: want, obstacle, turn',
          ],
        },
      },
      {
        say: 'A client gives you a brief. Ask for four things: who is listening, what you want them to do, the one thing to say, and how long it runs.',
        board: {
          title: 'The brief',
          lines: [
            'Who: busy parents in the neighborhood',
            'Action: visit the Saturday stall',
            'One message: warm bread, fresh at 8 AM',
            'Length: 30 seconds',
          ],
        },
      },
      { say: 'Notice what a spot really is: a tiny play. The listener wants something, such as an easy breakfast. Something is in the way, such as no time.' },
      { say: 'Before you write, say the one message aloud in one breath. If it takes two breaths, the spot is trying to say two things, and one must go.' },
      { say: 'The turn is the moment the problem melts: warm bread from Maria\'s stall. Every craft you have learned still works. It is simply smaller.' },
      { say: 'After you send a draft, expect notes. A client may say "make it pop." Ask what the listener should feel or do, and fix that.' },
      {
        say: 'Timing is the new skill. A steady announcer reads about 2.5 words a second. Sound effects and pauses take time, too, and they have no words.',
        board: {
          title: 'Words to seconds',
          lines: [
            '15 seconds: about 35 words',
            '30 seconds: about 75 words',
            '60 seconds: about 150 words',
            'Subtract time for music, sounds and pauses',
          ],
        },
      },
      {
        say: 'Audio scripts use a simple format. A speaker label in capitals, such as ANNCR for announcer, and sound effects in capitals, too, marked SFX.',
        board: {
          title: 'An audio script',
          lines: [
            'SFX: A busy kitchen. A toaster pops.',
            'MOM: (rushed) Where are my keys?',
            'ANNCR: Saturday mornings, solved. Maria\'s Bakery.',
            'Warm bread, fresh at eight. Market stall, Elm Street.',
          ],
        },
      },
      {
        check: {
          ask: 'A 30-second spot has a 5-second music opening with no words. About how many words fit in the rest?',
          replies: [
            'About 75 words',
            'About 62 words',
            'About 30 words',
            'About 125 words',
          ],
          right: 1,
          why: 'Twenty-five seconds of speaking at 2.5 words a second is about 62 words. Using the full 75 would run the spot past the time.',
        },
      },
      {
        lab: {
          title: 'Hear a spot timed to the second',
          at: 2,
          intro: 'Come up to the gallery. Bea has Maria\'s draft and a stopwatch. She will read it as a radio announcer would, and we will time it.',
          steps: [
            {
              do: 'Read the first draft',
              see: 'Bea reads 92 words at a steady pace. The stopwatch reads 37 seconds. The client asked for thirty.',
            },
            {
              do: 'Choose a cut',
              ask: 'What should go first in a spot that runs seven seconds long?',
              replies: ['The one message, "warm bread, fresh at eight"', 'A second sentence repeating the address', 'The stall\'s name'],
              right: 1,
              why: 'The one message and the name are what the client needs the listener to remember. A repeated address is the cheapest cut.',
            },
            {
              do: 'Read the trimmed draft',
              see: 'At 74 words the read takes just under thirty seconds. It fits. Say the spot aloud once more, the way a listener will hear it.',
            },
            {
              do: 'Check the claim',
              ask: 'The draft says "the only organic bread in town." Maria uses regular flour. What do you do?',
              replies: ['Keep it; it sells', 'Cut it, or replace it with something true', 'Say it faster'],
              right: 1,
              why: 'In the U.S., ads must be truthful and not misleading. Check every factual claim with the client, and write only what is true, such as "baked fresh every morning."',
            },
          ],
          record: 'In your own words: how do you check that a spot fits the time and tells the truth?',
          after: 'Words and seconds, truth and craft. That is the whole job.',
        },
      },
      {
        say: 'The same skills reach games. Dialogue sits in a spreadsheet: a line number, a character, the words and a note on the moment.',
      },
      { say: 'Ask the client for the real constraints: how many characters fit on screen, who speaks, and whether a line can be heard over music.' },
      { say: 'A player may hear a line fifty times. So game lines are short, never repeat a joke, and come in a few varied versions for the same moment.' },
      {
        say: 'A speech is a monologue for one real voice. Use short sentences, repeat a key phrase, and read it aloud for time: 130 to 150 words a minute.',
      },
      {
        check: {
          ask: 'Which line is best for a speech meant to be heard once?',
          replies: [
            'Notwithstanding the aforementioned, our organization shall proceed forthwith.',
            'We did the work. We kept our promise. And we are not done.',
            'The previously discussed initiatives, as outlined in the appendix, remain ongoing.',
            'It is what it is, as they say, at the end of the day.',
          ],
          right: 1,
          why: 'Short sentences and a rhythm of three are easy to hear and remember. Long, stiff sentences lose a listener who cannot go back and reread.',
        },
      },
      {
        solve: {
          title: 'How many words fit?',
          prompt: 'A 40-second radio spot begins with a 4-second music sting that has no words. A voice speaks 2.5 words a second. How many words fit in the rest?',
          answer: 90,
          unit: 'words',
          hints: [
            'First subtract the sting from the 40 seconds.',
            'That leaves 36 seconds of speaking.',
            '36 × 2.5 = ?',
          ],
          solution: 'The speaking time is 40 − 4 = 36 seconds. At 2.5 words a second, 36 × 2.5 = 90 words.',
          after: 'Know the clock, and you know how much room you have.',
        },
      },
      {
        explain: {
          ask: 'Explain how a thirty-second ad is like a tiny play, and how you would check that it fits the time.',
          look: ['want', 'obstacle', 'turn', 'seconds', 'words', 'read', 'aloud'],
          model: 'The listener wants something, something is in the way, and the product is the turn. I would count about 2.5 words a second, read it aloud with a stopwatch, and cut what does not fit.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a thirty-second radio spot',
          kind: 'write',
          prompt: 'Write a radio spot for Maria\'s Bakery of 55 to 80 words. Use at least one SFX line and two ANNCR or voice lines, and end with a call to visit.',
          starter: 'Maria\'s Bakery has good bread. Buy it.',
          tests: [
            { name: '55 to 80 words', words: [55, 80] },
            { name: 'At least one sound effect line', uses: '^\\s*SFX\\s*:', flags: 'im' },
            { name: 'At least three labeled lines in all', count: '^[A-Z]{2,}:', min: 3, flags: 'm' },
            { name: 'Ends with a call to visit or come', uses: '\\b(visit|come|stop by|see us|find us|join us)\\b', flags: 'i' },
            { name: 'No false claim of "only" or "best in the world"', lacks: '\\b(only organic|best in the world|world\'s best)\\b', flags: 'i' },
          ],
          hints: [
            'Start with SFX: a morning rush, then a voice with a problem, then ANNCR solving it.',
            'End with a plain invitation: warm bread, Saturdays at eight, Elm Street.',
          ],
          solution: 'SFX: A busy kitchen. A toaster pops. A child asks for breakfast.\nMOM: (rushed) There is nothing in the house. We are late!\nSFX: A door closes. Footsteps on the street.\nANNCR: Saturday mornings, made easy. Maria\'s Bakery has warm bread and fresh rolls, baked before you woke up.\nMOM: (smiling) Breakfast, sorted.\nANNCR: Visit Maria\'s stall at the Elm Street Saturday market, from eight.',
          review: 'Does the spot have a want, an obstacle and a turn in about 60 words? Is it formatted with clear labels, and are the claims true? Does it end with a plain call to visit?',
          after: 'That fits the clock, tells the truth, and still tells a tiny story.',
        },
      },
    ],
    recap: [
      'Start from the client\'s brief: who is listening, the action, the one message and the length.',
      'A steady announcer reads about 2.5 words a second, so 30 seconds is about 75 words, less any music or pauses.',
      'Use audio format: capital labels and SFX lines; read aloud with a stopwatch before you send it.',
      'Want, obstacle and turn work in ads, game lines and speeches; ads in the U.S. must be truthful, so check every claim.',
    ],
    words: [
      { term: 'brief', means: 'a client\'s short description of the audience, goal, message and length' },
      { term: 'ANNCR', means: 'script shorthand for announcer' },
      { term: 'SFX', means: 'script shorthand for sound effect' },
      { term: 'spot', means: 'a short advertisement for radio or audio' },
      { term: 'sting', means: 'a short burst of music or sound with no words' },
    ],
    homework: {
      deed: 'Write and time a 30-second spot for a real local business',
      how: '1. Pick a real shop or club you know, and write four lines of brief: listener, action, one true message, length. 2. Write a spot of 55 to 80 words with SFX and labeled voices. 3. Record yourself reading it on your phone and check the time. 4. Trim until it runs about 30 seconds. 5. Keep the script and the recording to show. This is practice: do not post it as the business\'s real ad without their say-so.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'thea203-13',
    title: 'Your project: plan a ten-minute play',
    minutes: 13,
    goals: [
      'Turn a seed from your own life into a premise with a want, an obstacle and stakes',
      'Plan within real limits: cast, stage and the time you have',
      'Write a one-page plan with a five-beat outline and a target for the play',
    ],
    steps: [
      {
        say: 'Welcome to Your Project. Over four lessons you will write one finished ten-minute play, test it on real listeners, and send it out. Today we plan.',
        board: {
          title: 'THEA 203 · Your Project: Plan it',
          lines: [
            'The project: one finished ten-minute play',
            'Plan, draft, check and improve, finish and show',
            'Today: a seed, a premise, limits, five beats',
            'Homework: the one-page plan',
          ],
        },
      },
      { say: 'Start with a seed from real life: something overheard, an argument you lost, a place you know well. You write best about what you have watched.' },
      { say: 'Our sample seed: two strangers at a laundromat at night, and one working dryer. We will plan this play beside yours. Call it The Last Dryer.' },
      {
        say: 'A seed is not a premise yet. Ask the question from unit one: who wants what from whom, right now, and what is in the way?',
        board: {
          title: 'Seed to premise: The Last Dryer',
          lines: [
            'INES wants to dry her late father\'s coat by 8 AM',
            'DEV wants the same dryer for his work uniform',
            'Obstacle: one dryer, and neither can wait',
            'Stakes: a funeral, and a job',
          ],
        },
      },
      { say: 'Both want the same dryer, but for different reasons, so their wants collide instead of teaming up. Neither can share, and neither can leave.' },
      {
        check: {
          ask: 'Which seed gives a writer the best start on a ten-minute play?',
          replies: [
            'A story about the meaning of life',
            'Two roommates, one phone call that cannot wait, and a lie one of them told',
            'A hero who saves the world',
            'A long history of a family over fifty years',
          ],
          right: 1,
          why: 'It has two people, one place, a clear want and a secret that creates conflict. The others are too broad for ten pages.',
        },
      },
      {
        say: 'Next, plan within real limits. A cast you could actually find, a stage you could actually build, and the time you actually have. Limits are help.',
        board: {
          title: 'Real limits',
          lines: [
            'Cast: two or three people you could find',
            'Place: one, with two chairs and a lamp',
            'Time: five short sittings to write it',
            'Length: about ten pages',
          ],
        },
      },
      { say: 'Write what you know the way you know it. A real kitchen, a real bus stop, a real boss. Honest detail makes the made-up parts believable.' },
      { say: 'If your plan needs five actors, three cities and a car chase, shrink it now. A small play done is worth more than a big play never finished.' },
      {
        say: 'Now the outline, in five beats, with page targets from unit two. Write one line for each. The ending comes first, because it tells you where to aim.',
        board: {
          title: 'Five beats and pages',
          lines: [
            'Pages 1–2: both reach the dryer at once',
            'Pages 3–5: they bargain, bluff and trade',
            'Pages 6–7: Dev learns about the coat',
            'Page 8: Ines learns his job is at stake, and must choose',
            'Pages 9–10: one gives up the dryer',
          ],
        },
      },
      {
        lab: {
          title: 'Test a plan on index cards',
          at: 0,
          intro: 'Come to the table. I have a one-page plan on cards. Let us test it before a single page of script exists. Find the faults now, while fixing is cheap.',
          steps: [
            {
              do: 'Lay out the five beat cards',
              see: 'You lay them down in order. The first card shows a laundromat at night, and the last shows one character leaving without the dryer. The shape holds.',
            },
            {
              do: 'Look for a turn',
              ask: 'Beats three and four are both "they argue about whose turn it is." What do you do?',
              replies: ['Keep both; arguing is drama', 'Change one beat so a new fact or tactic enters', 'Cut the ending'],
              right: 1,
              why: 'Two beats that do the same thing make the middle drag. Every beat needs a turn, such as a secret or a new tactic.',
            },
            {
              do: 'Count the cast',
              see: 'The card list has five characters, including a manager and a child. The play needs only two. Cross out three and give their function to the two who remain.',
            },
            {
              do: 'Check the target',
              ask: 'Which target is best for a first play?',
              replies: ['A reading with three friends in two weeks', 'A professional run next year', 'No audience at all'],
              right: 0,
              why: 'A real audience on a real date makes you finish. A vague big goal or no audience leaves the play in a drawer.',
            },
          ],
          record: 'In your own words: write the one change your own plan needs most.',
          after: 'Fixing a card costs nothing. Fixing page nine costs an evening.',
        },
      },
      { say: 'Say the logline aloud to one person. If their face goes blank, the premise is still fuzzy. If they ask "and then what?", you have a play.' },
      { say: 'Pick your target now: a reading with friends, a call from your tracker, or a class. Put a date on it. A date turns a hope into a plan.' },
      { say: 'The plan fits on one page: logline, characters with wants, setting, five beats, ending, and target with date. Keep it where you can see it.' },
      {
        check: {
          ask: 'A plan has five characters, three locations and a fire scene for a ten-page play. What should the writer do?',
          replies: [
            'Keep it all and write faster',
            'Add more pages',
            'Shrink it to two or three characters and one place',
            'Add a narrator to explain',
          ],
          right: 2,
          why: 'Ten pages can carry one conflict in one place with two or three people. Extra characters and places eat pages and need actors you may not have.',
        },
      },
      {
        solve: {
          title: 'Plan the sittings',
          prompt: 'You can write a page of first draft in about 15 minutes. Your play is ten pages. How many 30-minute sittings do you need?',
          answer: 5,
          unit: 'sittings',
          hints: [
            'First find the total minutes: 10 pages × 15 minutes.',
            'That is 150 minutes.',
            'Divide 150 by 30.',
          ],
          solution: '10 pages × 15 minutes = 150 minutes. 150 ÷ 30 = 5 sittings. Plan one more for slow days, so schedule six across the week.',
          after: 'A schedule makes ten pages feel like five easy evenings.',
        },
      },
      {
        note: {
          prompt: 'Write the seed for your own play in one line, then the want and the obstacle of your main character.',
          example: 'Seed: two coworkers stuck in a stalled elevator. Want: to get out before a meeting. Obstacle: one of them cannot admit she is afraid.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your one-page plan',
          kind: 'write',
          prompt: 'Write your plan on five labeled lines: Logline, Characters, Setting, Ending and Target. Use your own play or write one for the laundromat seed.',
          starter: 'My play will be about people.',
          tests: [
            { name: '70 to 190 words', words: [70, 190] },
            { name: 'A line starting with Logline', uses: '^\\s*logline\\s*:', flags: 'im' },
            { name: 'A line starting with Characters', uses: '^\\s*characters\\s*:', flags: 'im' },
            { name: 'A line starting with Setting', uses: '^\\s*setting\\s*:', flags: 'im' },
            { name: 'A line starting with Ending', uses: '^\\s*ending\\s*:', flags: 'im' },
            { name: 'A line starting with Target, with a date or day', uses: '^\\s*target\\s*:.*(\\d|monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|month)', flags: 'im' },
          ],
          hints: [
            'Five lines, each starting with its label and a colon.',
            'In Characters, give each person a want. In Target, name who and when.',
          ],
          solution: 'Logline: Two strangers at a laundromat need the last working dryer, and one of them has a funeral in the morning.\nCharacters: INES wants to dry her late father\'s coat by 8 AM. DEV wants to dry his work uniform for a shift he cannot miss.\nSetting: A laundromat at night, one working dryer, two chairs. The present.\nEnding: Ines gives Dev the dryer and keeps the coat damp, wearing it to the funeral anyway.\nTarget: A reading with three friends on Saturday, in two weeks.',
          review: 'Does the plan fit on one page, with a clear want for each character, one place, an ending that is a choice, and a real target with a date?',
          after: 'That page is your map. The next three lessons follow it.',
        },
      },
    ],
    recap: [
      'Start from a seed in your own life, then ask who wants what from whom, right now, and what is in the way.',
      'Plan within real limits: two or three actors, one place, about ten pages and a schedule you can keep.',
      'Outline five beats with page targets and decide the ending first; every beat needs a turn.',
      'Give the play a real target with a date, and keep the whole plan on one page.',
    ],
    words: [
      { term: 'seed', means: 'a small real-life image or situation a play can grow from' },
      { term: 'premise', means: 'the seed turned into wants, obstacles and stakes' },
      { term: 'five beats', means: 'a plan of the play in five short story steps' },
      { term: 'target', means: 'the real audience and date you are writing toward' },
      { term: 'sitting', means: 'one session of writing, here about thirty minutes' },
    ],
    homework: {
      deed: 'Project step 1: write your one-page plan for a ten-minute play',
      how: '1. Choose a seed from your own life. 2. Write its logline, your characters with a want each, the setting and the ending. 3. Outline five beats with page targets. 4. Choose a target and a date: a reading with friends, a call, or a class. 5. List when your five or six sittings will happen. Keep the plan page; it is your project file.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'thea203-14',
    title: 'Your project: draft the whole play',
    minutes: 13,
    goals: [
      'Write a first draft forward without editing, in short timed sittings',
      'Get unstuck with four moves and mark holes instead of stopping',
      'Track pages against your plan and keep every draft safe',
    ],
    steps: [
      {
        say: 'Last time you made a plan. Today you write the draft. The first draft has one job: to exist. It does not have to be good. It has to be finished.',
        board: {
          title: 'THEA 203 · Your Project: Draft it',
          lines: [
            'The first draft only has to exist',
            'Short sittings; write forward',
            'Mark holes; do not stop',
            'Save every draft under its own name',
          ],
        },
      },
      { say: 'Why ugly first? You cannot revise a blank page. A rough page gives you something to cut, fix and improve. Perfect pages come from rough ones.' },
      {
        say: 'These are the rules for each sitting. Set a timer for thirty minutes. Write forward. Do not delete or polish. Stop when the timer rings.',
        board: {
          title: 'The rules of a sitting',
          lines: [
            'Timer: 30 minutes',
            'Write forward; no deleting, no polishing',
            'A hole? Type XXX and keep going',
            'Stop mid-line, knowing what comes next',
          ],
        },
      },
      { say: 'Begin each sitting by reading your last page aloud and your plan for today\'s beat. It gets you back into the voices in two minutes.' },
      { say: 'Stopping in the middle of a line, when you know what comes next, makes tomorrow\'s start easy. Many writers swear by it.' },
      {
        say: 'You will get stuck. Four moves help: ask what she does next, write the worst version, switch to the other want, or mark it and skip.',
        board: {
          title: 'Stuck? Four moves',
          lines: [
            '1. What does she DO next, not say?',
            '2. Write the worst version on purpose',
            '3. Ask what the OTHER person wants now',
            '4. Type XXX, skip, and come back',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through page six, you cannot think of the perfect line for Ines. What is the best move?',
          replies: [
            'Stop writing until you find it',
            'Delete the first five pages and start over',
            'Write XXX where the line goes and keep writing',
            'Wait a week for inspiration',
          ],
          right: 2,
          why: 'A marked hole keeps you moving, and later you will see the missing line more clearly with the whole play around it. Stopping or restarting loses momentum.',
        },
      },
      { say: 'Use the tools you have: a tactic ladder, indirect answers, "but" and "therefore." They work in a rough draft, too.' },
      {
        lab: {
          title: 'A rough draft with holes',
          at: 1,
          intro: 'Come to the wings. Marcus has a rough draft with holes in it. He will read it as it stands, and we will decide what to fix now and what to leave.',
          steps: [
            {
              do: 'Hear the rough read',
              see: 'Marcus reads on, pausing at each XXX with a shrug and a grin. The story still comes through: two people, one dryer, a clock ticking.',
            },
            {
              do: 'Count the holes',
              see: 'There are four XXX marks: a missing joke, a name, a transition and the final line. None blocks the story. All can be filled later.',
            },
            {
              do: 'Decide what to fix now',
              ask: 'The ending is missing entirely, just "XXX the end." What should the writer do before polishing anything?',
              replies: ['Fix the missing joke', 'Write a rough ending, even a bad one', 'Rename the characters'],
              right: 1,
              why: 'Without an ending the draft is not finished, and a rough ending can be improved. The joke and the names are small things.',
            },
            {
              do: 'Check the pace',
              ask: 'The draft reaches the climax on page 5 of 10. What does that suggest?',
              replies: ['The play ends too soon, or the middle is thin', 'The play is perfect', 'The play needs a narrator'],
              right: 0,
              why: 'A climax at the halfway mark leaves five pages of aftermath. Either the staircase needs more steps or the ending drags. Note it, finish, and fix it in draft two.',
            },
          ],
          record: 'In your own words: which hole in your own draft will you mark rather than fix today?',
          after: 'A draft with holes is a draft. Writers who wait for perfection never get to page ten.',
        },
      },
      { say: 'Check pages against your plan after each sitting. If the climax comes too early or late, leave yourself a note and keep going.' },
      { say: 'Keep a parking file. A good line that does not fit goes there, not in the trash. Sometimes it comes back in draft two as the best moment.' },
      {
        say: 'Save safely. Name each draft with its number, such as lastdryer_draft1. Back it up to a second place, such as email or a cloud folder.',
        board: {
          title: 'Keep the work safe',
          lines: [
            'File name: title_draft1',
            'Never overwrite: save draft 2 as a new file',
            'Back up to a second place after each sitting',
            'Keep the parking file beside the draft',
          ],
        },
      },
      {
        check: {
          ask: 'Where does a great line go that does not fit the scene you are writing?',
          replies: [
            'In the parking file, to keep for later',
            'In the scene anyway, to be safe',
            'Into the trash, to stay tidy',
            'Into a stage direction',
          ],
          right: 0,
          why: 'A parking file keeps good material without clogging the scene. Forcing it in hurts the scene, and deleting it loses it.',
        },
      },
      { say: 'Do not reread the whole draft each day. Read only the last page, then move on. Rereading early invites editing, and editing stops the draft.' },
      { say: 'Finish. Write the last page even if it is rough. Type THE END, even over a rough page. A finished draft teaches you what an unfinished one cannot.' },
      {
        solve: {
          title: 'Which sitting holds page eight?',
          prompt: 'You write a page every 15 minutes in 30-minute sittings, starting page 1 at minute 0 of sitting 1. In which sitting (1, 2, 3 …) do you write page 8?',
          answer: 4,
          unit: 'sitting',
          hints: [
            'Each sitting holds two pages.',
            'Pages 1–2 are sitting 1, pages 3–4 sitting 2, and so on.',
            'Page 8 is the second page of which sitting?',
          ],
          solution: 'Each 30-minute sitting holds 2 pages. Sitting 1: pages 1–2. Sitting 2: 3–4. Sitting 3: 5–6. Sitting 4: 7–8. So page 8 falls in sitting 4.',
          after: 'Page eight, the climax, is the fourth evening. Plan for a good night\'s sleep before it.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you will do in a sitting when you get stuck, in your own words.',
          example: 'Type XXX and keep going. Ask what the other character wants. Read the last page aloud.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the opening of your draft',
          kind: 'write',
          prompt: 'Write the opening of your play as a rough draft: at least ten lines of dialogue, names in capitals, starting in the middle of trouble. Use XXX once where you are unsure.',
          starter: 'Hello, how are you today? I am fine.',
          tests: [
            { name: '80 to 230 words', words: [80, 230] },
            { name: 'At least ten lines with a speaker name in capitals', count: '^[A-Z]{2,}:', min: 10, flags: 'm' },
            { name: 'A hole marked XXX', uses: 'XXX' },
            { name: 'No greeting or small talk', lacks: '\\b(hello|how are you|good morning|nice to meet)\\b', flags: 'i' },
          ],
          hints: [
            'Start with two people already in the middle of a problem, not meeting each other.',
            'Give each person a want, and where a line will not come, write XXX and move on.',
          ],
          solution: 'INES: That is my machine.\nDEV: There is no name on it.\nINES: It has my coat in it.\nDEV: And it has been spinning for a minute and a half.\nINES: Please. It has to dry by morning.\nDEV: I have a shift at six. They fire people for dirty shirts.\nINES: It is not a shirt. XXX\nDEV: Then what is it?\nINES: A coat.\nDEV: Everyone has a coat.\nINES: Not like this one.\nDEV: What is wrong with it?\nINES: Nothing. It is wet. That is all.',
          review: 'Does the opening begin in the middle of trouble with two clear wants? Are there at least ten lines, no greetings, and one honest hole marked XXX?',
          after: 'That is a living page. Nine more like it, and you have a play.',
        },
      },
    ],
    recap: [
      'The first draft only has to exist: write forward in timed sittings, with no deleting and no polishing.',
      'Get unstuck by asking what she does, writing the worst version, switching to the other want, or typing XXX.',
      'Check pages against your plan after each sitting and keep a parking file for good lines that do not fit.',
      'Save each draft under its own name, back it up, and finish, even with a rough ending.',
    ],
    words: [
      { term: 'first draft', means: 'the first complete version, rough and unpolished' },
      { term: 'XXX', means: 'a marker typed where something is missing, so writing can continue' },
      { term: 'parking file', means: 'a place to keep good lines that do not fit yet' },
      { term: 'sitting', means: 'one timed session of writing' },
      { term: 'draft number', means: 'the number in a file name that tells which version it is' },
    ],
    homework: {
      deed: 'Project step 2: write the full first draft of your play',
      how: '1. Open your plan. Set a thirty-minute timer for each sitting and write forward, with no editing. 2. Type XXX at any hole and keep going. 3. Keep a parking file for lines that do not fit. 4. Over the week, finish all ten pages, ending included, however rough. 5. Save it as title_draft1 and back it up to a second place.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'thea203-15',
    title: 'Your project: test and improve the draft',
    minutes: 13,
    goals: [
      'Time and check a whole play against a checklist',
      'Run a cold read with real people and gather useful notes',
      'Revise from the top patterns and know when to stop',
    ],
    steps: [
      {
        say: 'You have a draft. Today it meets listeners. We test the whole play, fix the biggest patterns, and stop when the fixing stops helping.',
        board: {
          title: 'THEA 203 · Your Project: Improve it',
          lines: [
            'Rest the draft, then read it aloud with a timer',
            'Check it against the whole-play checklist',
            'A cold read with real people; sort the notes',
            'Draft two fixes patterns, not everything',
          ],
        },
      },
      { say: 'First, rest it. Leave the draft alone for a day if you can. After a day you read it more like a stranger would.' },
      {
        say: 'Then read it aloud alone with a stopwatch. Mark every stumble and every place you feel bored. You are the first listener, and a fair one.',
        board: {
          title: 'The solo read',
          lines: [
            'Stopwatch on; pauses and actions included',
            'Circle every stumble',
            'Star every place you feel bored',
            'Write the total time at the top',
          ],
        },
      },
      {
        say: 'Now use the whole-play checklist. It asks questions about the play, not the words. Answer each with yes or no, and mark every no.',
        board: {
          title: 'The whole-play checklist',
          lines: [
            'Is the want clear by page two?',
            'Does every scene or beat turn?',
            'Does the climax come near page eight?',
            'Is the ending a choice, not luck?',
            'Does the read run within the time limit?',
          ],
        },
      },
      { say: 'Count the lines each character speaks. A big imbalance tells you something: who the play is really about, or who is only a messenger.' },
      {
        check: {
          ask: 'In a two-person play, one character has 70 lines and the other has 10. What is the likeliest problem?',
          replies: [
            'The play is too short',
            'The second character has no real want or tactics of her own',
            'The play has too many characters',
            'The stage is too small',
          ],
          right: 1,
          why: 'A character who barely speaks usually is not pushing back. Give her a want and tactics, and the balance changes because the conflict is two-sided.',
        },
      },
      {
        say: 'Next, a cold read. Ask two or three people who have not seen it to read the parts aloud, by phone, video or in person. Ask before you record.',
      },
      { say: 'Send the script with a short note and no explanation of the play. Your job in the reading is to stay quiet and listen, as in unit one.' },
      {
        lab: {
          title: 'A cold read of the whole play',
          at: 1,
          intro: 'Come to the wings. Marcus and Bea will read your whole play cold, with Marcus timing it. You listen, mark, and then run the checklist.',
          steps: [
            {
              do: 'Listen to the whole read',
              see: 'The read takes 11 minutes 20 seconds. The room laughs twice and goes quiet at the reveal. After page six there is a long stretch where Bea shifts in her chair.',
            },
            {
              do: 'Run the timing check',
              ask: 'The limit is ten minutes and the read took 11:20. About how much must go?',
              replies: ['About 12 percent', 'About 25 percent', 'About 1 percent'],
              right: 0,
              why: 'The overrun is 1:20, or 80 seconds, out of 680 seconds, which is about 12 percent. Mostly greetings and repeats, as you learned in unit two.',
            },
            {
              do: 'Ask the three questions',
              see: 'Marcus says the play is about two people fighting over a dryer. Bea says it is really about grief. Both say the middle dragged after page six. That is a pattern.',
            },
            {
              do: 'Choose the first fix',
              ask: 'Both readers say the middle dragged after page six. What do you fix first?',
              replies: ['Typos in the stage directions', 'The slow stretch after page six', 'The title'],
              right: 1,
              why: 'A pattern across readers shows where the trouble is, and a slow middle hurts the whole play. Typos and the title can wait.',
            },
          ],
          record: 'In your own words: write the top three patterns you would hope to catch from a cold read of your play.',
          after: 'Two readers, one pattern. That is more useful than ten opinions.',
        },
      },
      {
        say: 'After the read, ask the questions from unit one: what was it about, where did your attention drift, what did each person want? Then thank them.',
        board: {
          title: 'Questions after the read',
          lines: [
            'What was the play about?',
            'Where did your attention drift?',
            'What did each person want?',
            'Do not defend or explain; write it all down',
          ],
        },
      },
      { say: 'Sort the notes into patterns. Choose the top three, as you did in unit one. Revise big to small, and if the play runs long, cut before you add a word.' },
      { say: 'Do not try to fix everything. Fix the top three patterns, save it as draft two, and read it to someone again. Look for the patterns to shrink.' },
      { say: 'Know when to stop. Two or three drafts are normal for ten minutes of play. Stop when readers name the want and ending, or the deadline comes.' },
      {
        check: {
          ask: 'Your readers all name the wants and the ending correctly, and the read takes 9 minutes 50 seconds. What next?',
          replies: [
            'Rewrite the whole play from scratch',
            'Add two more pages to be safe',
            'Make small polish, finish the format and move to the final step',
            'Change the ending to be safe',
          ],
          right: 2,
          why: 'The checks you set have been met, so more big changes would likely hurt. Polish the page, proof the format and finish.',
        },
      },
      { say: 'Keep a changes log, a short list of what changed from draft one to two and why. It helps you remember, and in an interview it shows how you work.' },
      {
        solve: {
          title: 'Whose play is it?',
          prompt: 'In your play, DEV speaks 30 lines, INES 25 lines and the ATTENDANT 5 lines. What percent of all the lines does the attendant speak? Round to a whole percent.',
          answer: 8,
          unit: 'percent',
          tolerance: 1,
          hints: [
            'First find all the lines: 30 + 25 + 5.',
            'The total is 60 lines.',
            'Divide the attendant\'s 5 by 60.',
          ],
          solution: 'Total lines = 30 + 25 + 5 = 60. The attendant speaks 5 ÷ 60 = 0.083, about 8 percent. A character at 8 percent may be a messenger; give her a want or merge her.',
          after: 'Numbers will not write the play, but they will tell you where to look.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would run a cold read of your whole play and what you would do with the notes.',
          look: ['cold', 'read', 'time', 'listen', 'questions', 'patterns', 'draft'],
          model: 'I would ask two or three people to read it aloud while I time it and listen quietly. Then I would ask what it was about and where they drifted, sort the notes into patterns, and revise the top three.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the note that asks for a read',
          kind: 'write',
          prompt: 'Write a short message to two friends asking them to read your play aloud. Say how long it takes, that they need no preparation, and list three questions you will ask after.',
          starter: 'Can you read my thing?',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Says how long it takes (minutes)', uses: '\\b(minutes?|ten)\\b', flags: 'i' },
            { name: 'Says no preparation is needed', uses: '\\b(no (need|preparation|prep)|cold|without practicing|no practice)\\b', flags: 'i' },
            { name: 'Lists at least three questions', count: '\\?', min: 3 },
            { name: 'Thanks them', uses: '\\bthank', flags: 'i' },
          ],
          hints: [
            'Say what it is, how long it takes, and that you will just listen.',
            'Write three real questions: what was it about, where did you drift, what did each person want?',
          ],
          solution: 'Hi both,\n\nThank you for agreeing to read my play aloud. It is a ten-minute play for two people, and it takes about ten minutes. There is no need to prepare; a cold read is exactly what I want.\n\nI will just listen and take notes. Afterward I will ask three questions:\n1. What was the play about?\n2. Where did your attention drift?\n3. What did each person want?\n\nIf you do not mind, I would like to record the audio for myself only. Thank you again.',
          review: 'Is it short, kind and clear about the time, no preparation, and the three questions? Does it ask permission to record and promise not to defend the work?',
          after: 'A good invitation makes a good read, and a good read makes a better play.',
        },
      },
    ],
    recap: [
      'Rest the draft, read it aloud with a stopwatch, and run the whole-play checklist before anyone else hears it.',
      'Line counts show who the play is about; a character who hardly speaks usually has no want of her own.',
      'In a cold read, listen quietly, ask what it was about, where they drifted and what each wanted, and sort the notes into patterns.',
      'Fix the top three patterns, cut if it runs long, save draft two, keep a changes log and stop when readers name the want and ending.',
    ],
    words: [
      { term: 'cold read', means: 'a reading by people who have not seen the script before' },
      { term: 'checklist', means: 'a list of questions to ask of the whole play' },
      { term: 'pattern', means: 'a problem that several listeners find in the same place' },
      { term: 'changes log', means: 'a short record of what changed between drafts and why' },
      { term: 'draft two', means: 'the second full version, revised from the first read' },
    ],
    homework: {
      deed: 'Project step 3: hold a cold read of your play and write draft two',
      how: '1. Rest your draft a day, then time a read aloud alone. 2. Run the whole-play checklist and mark each no. 3. Ask two or three people to read it aloud, by phone, video or in person, and ask your three questions. 4. Write down the top three patterns and revise for them, and cut if it runs over the limit. 5. Save draft two and write a three-line changes log.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'thea203-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Proof and package a finished play for an audience',
      'Show it in a real reading or submit it to a call',
      'Describe it truthfully on a résumé, in a portfolio and in an interview',
    ],
    steps: [
      {
        say: 'This is the last step. Today you finish the play, show it, and learn to talk about it honestly: on a résumé, in a portfolio, in an interview.',
        board: {
          title: 'THEA 203 · Your Project: Finish it, show it',
          lines: [
            'Proof it; package it',
            'Show it: a reading, a call, a class',
            'Name it: résumé, portfolio, interview',
            'Then: what to learn next',
          ],
        },
      },
      {
        say: 'First, proof it. Read it aloud one last time. Check page numbers, names, the page limit and the title page from lesson nine.',
        board: {
          title: 'The final proof',
          lines: [
            'Read aloud once more, start to end',
            'Every name spelled the same, everywhere',
            'Title page, setting, cast list in place',
            'Within the page limit; export a PDF',
          ],
        },
      },
      { say: 'Then package it: the PDF, your logline, a fifty-word synopsis and a true bio. Keep them together in one folder you can find in a minute.' },
      {
        say: 'There are three honest ways to show it. A reading with friends. A submission to a call from your tracker. Or a class or club that will hear it.',
        board: {
          title: 'Three ways to show it',
          lines: [
            'A reading: friends, a library room, or a video call',
            'A call: send it, log it, and keep writing',
            'A class, club or open mic that hears new work',
            'Say "reading," not "production"',
          ],
        },
      },
      {
        check: {
          ask: 'A friend reads your play aloud at a living-room gathering with scripts in hand. What do you call it?',
          replies: [
            'A professional production',
            'A staged reading',
            'A world premiere run',
            'A Broadway workshop',
          ],
          right: 1,
          why: 'A staged reading is actors with scripts in hand, and it is the honest name. Calling it a production would claim more than happened.',
        },
      },
      {
        lab: {
          title: 'Set up a staged reading',
          at: 1,
          intro: 'Come to the wings. Marcus has run many readings. He will walk you through setting up a simple one in a living room or a library meeting room.',
          steps: [
            {
              do: 'Set the room',
              see: 'Marcus puts two chairs side by side, a small stand for the reader of the stage directions, and a lamp. No set, no costumes. "The words are the show," he says.',
            },
            {
              do: 'Prepare the scripts',
              ask: 'What should every reader have?',
              replies: ['A clean printed copy with their lines marked', 'Nothing, to keep it fresh', 'The writer\'s explanation'],
              right: 0,
              why: 'A clean copy lets the actor read confidently. Marking their lines with a highlighter helps them keep their place.',
            },
            {
              do: 'Open the reading',
              see: 'You say two sentences: the title, the length, and "thank you for coming." You do not explain the play. Then the reader of directions begins.',
            },
            {
              do: 'Close the reading',
              ask: 'The play ends. What does the writer do first?',
              replies: ['Explain what it meant', 'Thank the readers and the room', 'Argue with a comment'],
              right: 1,
              why: 'A thank-you honors the people who gave their evening. Questions and talk can follow, after the applause.',
            },
          ],
          record: 'In your own words: where and when will you hold your own reading, and who will read?',
          after: 'Two chairs, a lamp and a script. That is theater.',
        },
      },
      {
        say: 'Now name the project. On a résumé, write an action, what it was, and a fact. Only write what is true. "Wrote" and "revised" are strong, honest verbs.',
        board: {
          title: 'A résumé line',
          lines: [
            'Wrote a ten-minute play, "The Last Dryer"',
            'Revised it after a cold read; cut 15 percent',
            'Held a staged reading for a group of friends',
            'Submitted to two festival calls',
          ],
        },
      },
      { say: 'Do not write "award-winning" or "produced" unless it happened. A true small line beats an inflated big one, and people can ask you about it.' },
      { say: 'A portfolio is a folder: the PDF, a one-page sheet with the logline and synopsis, and, if you have one, an audio recording made with permission.' },
      {
        say: 'In an interview, tell the story in four parts: the situation, what you did, the result and what you learned. Keep it short and true.',
        board: {
          title: 'The four-part answer',
          lines: [
            'Situation: I wrote a ten-minute play',
            'Action: I held a cold read and sorted the notes',
            'Result: I cut 15 percent and the ending became clear',
            'Lesson: I listen first, then revise',
          ],
        },
      },
      { say: 'Before you share a recording or a script online, ask your readers. Their voices are theirs. A quick yes in a text is enough.' },
      { say: 'The skills travel. Writing to a limit, taking notes, meeting a deadline and working with others matter in ads, games, speeches and many other jobs.' },
      {
        check: {
          ask: 'You held one staged reading with friends. Which résumé line is honest?',
          replies: [
            'Award-winning playwright',
            'Wrote and revised a ten-minute play; held a staged reading',
            'Produced a play at a major theater',
            'Professional playwright',
          ],
          right: 1,
          why: 'It states what actually happened, with strong verbs. The others claim awards, productions or a profession that did not occur.',
        },
      },
      { say: 'What next? Read produced plays and watch live theater. Try THEA 102 for the actor\'s side, THEA 301 for directing and THEA 302 for production.' },
      { say: 'And write a second play. The loop is the same, but faster: seed, plan, draft, read, revise, show. The best next play is the one you start this week.' },
      {
        note: {
          prompt: 'Write the four-part interview answer about your project in four short lines: situation, action, result, lesson.',
          example: 'I wrote a ten-minute play. I held a cold read. I cut a fifth and made the ending clearer. I learned to listen before I defend.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write two paragraphs about your play. First, a résumé line of one or two sentences. Second, a short interview answer of three to five sentences that says what you did and what you learned.',
          starter: 'I am an award-winning playwright.',
          tests: [
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Names the ten-minute play', uses: 'ten-minute play', flags: 'i' },
            { name: 'Uses an honest action verb (wrote, revised, held)', uses: '\\b(wrote|revised|held|cut|submitted)\\b', flags: 'i' },
            { name: 'Gives a number or percent', uses: '\\d' },
            { name: 'Says what you learned', uses: '\\b(learned|lesson|now i|taught me)\\b', flags: 'i' },
            { name: 'No inflated claims', lacks: '\\b(award-winning|renowned|acclaimed|professional playwright)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one: Wrote and revised a ten-minute play, then a fact with a number.',
            'Paragraph two: the situation, what you did, the result and one thing you learned.',
          ],
          solution: 'Wrote and revised a ten-minute play, "The Last Dryer," and held a staged reading for six friends.\n\nI wanted to finish a complete short play. I planned it in five beats and wrote a draft in five sittings. After a cold read, two listeners said the middle dragged, so I cut 15 percent and the ending became clearer. I learned to listen first and revise second.',
          review: 'Is every claim true and specific, with strong honest verbs, a real number and something learned? Is the interview answer short and told in order: situation, action, result, lesson?',
          after: 'Everything in those lines is something you did. That is the best résumé there is.',
        },
      },
    ],
    recap: [
      'Proof the play aloud, check names, pages and the title page, then package a PDF, a logline, a synopsis and a bio.',
      'Show it in a staged reading, a submission to a call or a class; call a reading a reading.',
      'On a résumé, use honest action verbs and a fact; keep a portfolio folder; tell the interview story as situation, action, result, lesson.',
      'Keep going: read and watch plays, try the acting, directing and production classes, and write a second play.',
    ],
    words: [
      { term: 'staged reading', means: 'actors reading a script with scripts in hand, with little or no set' },
      { term: 'portfolio', means: 'a folder of your finished work and a short description' },
      { term: 'résumé line', means: 'a short true statement of something you did and a fact about it' },
      { term: 'proof', means: 'to read through carefully to catch errors before sending' },
      { term: 'second play', means: 'the next project, done with what the first one taught you' },
    ],
    homework: {
      deed: 'Project step 4: finish your play, show it and write your résumé line',
      how: '1. Proof your play aloud and fix the format from lesson nine; export a PDF. 2. Collect the PDF, your logline, synopsis and bio in one folder. 3. Show it: hold a short reading with friends by video call or in person, or submit to one real call that is free and lets you keep your rights, and log it in your tracker. 4. Write one honest résumé line and a four-line interview answer. 5. Keep the folder: your portfolio.',
      link: 'https://newplayexchange.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which character want gives an actor the most to play?',
    replies: [
      'To get her sister to confess the lie before the guests arrive',
      'To be a good person',
      'To feel peace',
      'To be happy someday',
    ],
    right: 0,
    why: 'A specific action, aimed at a person, with a deadline. The others are moods or broad goals an actor cannot do in a scene.',
  },
  {
    ask: 'A character wants to win a race, but her real need is to forgive her brother. How do writers describe this gap?',
    replies: ['A rhyme', 'Want versus need', 'A stage direction', 'A cue'],
    right: 1,
    why: 'The want is what she chases and knows; the need is what would truly help her. The gap gives the play depth.',
  },
  {
    ask: 'In a scene, where does the best obstacle usually come from?',
    replies: [
      'The set designer',
      'The playwright\'s notes',
      'Another character with a want of their own',
      'A random loud noise',
    ],
    right: 2,
    why: 'A person with an opposing want can push back, change tactics and raise the stakes. Noise or notes cannot.',
  },
  {
    ask: 'A character who feels ignored says, "Wow, you cleaned the whole kitchen. Weird, since you never do." What is this line an example of?',
    replies: ['Exposition', 'Format', 'A blackout', 'Subtext'],
    right: 3,
    why: 'The words are about the kitchen, while the meaning is about feeling ignored. That gap is subtext.',
  },
  {
    ask: 'Which line is most likely "on the nose"?',
    replies: [
      '"I am jealous of your promotion and it makes me feel small."',
      '"Congratulations. I hope the new office has a window."',
      '"Did they give you a parking spot too?"',
      '"You will have less time for us now."',
    ],
    right: 0,
    why: 'The first line announces the feeling outright. The others show jealousy through something else, which gives an actor more to play.',
  },
  {
    ask: 'You cover the character names in a script, and every speaker sounds alike. What is missing?',
    replies: [
      'A bigger set',
      'Distinct voices: rhythm, word choice and formality',
      'A longer title',
      'More stage directions',
    ],
    right: 1,
    why: 'Voice is what lets you tell speakers apart without labels. Vary line length, vocabulary, questions and formality.',
  },
  {
    ask: 'A scene starts with two people tired and arguing, and ends with them tired and arguing in exactly the same way. What is missing?',
    replies: [
      'A bigger argument',
      'A longer cast list',
      'A turn: something must change by the end',
      'More props',
    ],
    right: 2,
    why: 'A scene needs a turn, a change in the situation, a decision or a discovery. Volume and props do not create change.',
  },
  {
    ask: 'In the shape of a play, which event gives the central character her want and starts the story moving?',
    replies: ['The ending', 'The curtain call', 'The setup', 'The inciting incident'],
    right: 3,
    why: 'The inciting incident disrupts normal life and gives the character something to chase. The setup shows the normal before it.',
  },
  {
    ask: 'Your ten-minute play is 13 pages and a page runs about a minute. The limit is 10 minutes. About how many pages must go?',
    replies: ['3', '10', '13', '23'],
    right: 0,
    why: '13 − 10 = 3 pages. Cutting a little more is wise because pauses and action add time.',
  },
  {
    ask: 'During a table read, the room drifts and two readers say they did not know what Jo wanted. What is the best response?',
    replies: [
      'Explain what Jo wanted, then move on',
      'Make the want clear on the page and cut the drifting stretch',
      'Tell the readers to concentrate more',
      'Add a long stage direction describing Jo\'s feelings',
    ],
    right: 1,
    why: 'A real audience cannot ask the writer, so the page must show the want. Cutting the dead stretch tightens the play too.',
  },
  {
    ask: 'Marta wants her boss to approve her leave. She asks politely, he refuses, and she offers to work the weekend. What has she done?',
    replies: [
      'Repeated her first tactic more loudly',
      'Given up on her want',
      'Switched from coaxing to bargaining, starting a new beat',
      'Changed her boss\'s want',
    ],
    right: 2,
    why: 'Her want has not changed, but her tactic has: she moved from asking to offering a trade. A new tactic is a new beat.',
  },
  {
    ask: 'A character says, "I am angry that you sold my car." Which repair best keeps the feeling but fixes the line?',
    replies: [
      'JO: (staring at the empty driveway) Did the man at least pay what the Buick was worth?',
      'JO: I am furious and I feel betrayed about the car.',
      'JO: As you know, I owned a car and you sold it.',
      'JO: Hello. How are you? I am angry about the car.',
    ],
    right: 0,
    why: 'It uses a specific object and an indirect question, and the anger sits underneath. The others state the feeling outright or add a greeting and exposition.',
  },
  {
    ask: 'In a ten-page draft the climax lands on page 3, and seven pages follow. What is the most likely problem?',
    replies: [
      'The opening is too short',
      'There are too many characters',
      'The title is wrong',
      'The staircase is too short, so the ending drags',
    ],
    right: 3,
    why: 'A climax that early leaves a long aftermath. The complications need more steps, or the ending is overstaying. The climax belongs near page eight.',
  },
  {
    ask: 'Your timed read runs 15 minutes and the limit is 12. About what share of the play must go?',
    replies: [
      'About 10 percent',
      'About 20 percent',
      'About 25 percent',
      'About 3 percent',
    ],
    right: 1,
    why: 'You are 3 minutes over, and 3 ÷ 15 = 0.20, so about 20 percent. Dividing by the limit instead gives 25, a common slip.',
  },
  {
    ask: 'A call for plays is a blind read. Where should your name appear?',
    replies: [
      'On every script page',
      'In the page header',
      'On the title page or in the email, not on the script pages',
      'In the middle of the first scene',
    ],
    right: 2,
    why: 'A blind read keeps names off the script pages so readers judge only the writing. Your contact details go where the call tells you.',
  },
  {
    ask: 'An actor asks, "What do I want when she goes quiet?" Which answer helps her most?',
    replies: [
      '"She wants him to notice she is afraid without her having to say so."',
      '"Just say the line sadly."',
      '"Whatever feels right."',
      '"Do not ask the writer."',
    ],
    right: 0,
    why: 'A want gives the actor something to do in the pause. A mood or a brush-off leaves her guessing and may hide a problem in the page.',
  },
  {
    ask: 'A contest charges $40 and says it will own the winning play. What is the best response?',
    replies: [
      'Pay quickly before the deadline',
      'Send two plays to improve the odds',
      'Send it first and read the terms after',
      'Read the terms and ask a teacher or an advisor before sending anything',
    ],
    right: 3,
    why: 'Giving up rights and paying a fee are big steps, so read and ask first. Prefer free calls where you keep your rights.',
  },
  {
    ask: 'A 60-second radio spot has an 8-second music opening with no words. At 2.5 words a second, about how many words fit in the rest?',
    replies: [
      'About 150',
      'About 130',
      'About 120',
      'About 100',
    ],
    right: 1,
    why: 'The speaking time is 52 seconds, and 52 × 2.5 = 130 words. Using the full 60 seconds gives 150, which would run over.',
  },
  {
    ask: 'Midway through your first draft you cannot find the right line for a speech. What is the best move?',
    replies: [
      'Delete the draft and start again',
      'Wait until the line comes',
      'Type XXX, keep writing, and come back to it',
      'Cut the character',
    ],
    right: 2,
    why: 'A marked hole keeps you moving, and the full draft will show you what the missing line needs. Stopping or restarting loses momentum.',
  },
  {
    ask: 'You held one staged reading of your play for friends. Which résumé line is honest?',
    replies: [
      'Award-winning playwright',
      'Wrote and revised a ten-minute play; held a staged reading with friends',
      'Produced a play at a major theater',
      'Professional playwright with several productions',
    ],
    right: 1,
    why: 'It says exactly what happened, in strong verbs. The others claim awards, productions or a career that did not occur, and an interviewer could ask about them.',
  },
];
