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
      { say: 'Wants should clash. If both people want the same thing, they team up and the scene dies. Give each person a different want, and let them collide.' },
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
];
