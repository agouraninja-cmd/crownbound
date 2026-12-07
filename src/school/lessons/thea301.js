// THEA 301 — Directing. Professor Esperanza Ibarguen, the Stage (the Great Theater).
// The director's concept and script analysis; casting, auditions and building a cast;
// blocking, rehearsal and working with actors; tech week, previews and opening night.
// Its stations: 0 the demonstration table (a script page, a model of the set, a
// calendar), 1 the wings (Marcus, the stage manager: tech and the run), 2 the lighting
// gallery (Bea; the stage seen from above, as an audience sees a picture). It builds on
// THEA 102 (objectives) and THEA 203 (want, obstacle, stakes); the craft of cues and
// prompt books is THEA 202's, planning and marketing THEA 302's. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'thea301-1',
    title: 'The director\'s concept and script analysis',
    minutes: 14,
    goals: [
      'Analyze a script for its circumstances, its spine and its beats',
      'State a concept in a sentence that serves the play',
      'Explain how a concept guides the designers\' choices',
    ],
    steps: [
      {
        say: 'Welcome to Directing. A director does not act, build or light the show. A director decides what the show is about, and helps everyone aim at it.',
        board: {
          title: 'THEA 301 · Lesson 1: Concept and analysis',
          lines: [
            'The director\'s job: one clear vision, shared by all',
            'Analysis: understand the script before you stage it',
            'Concept: the idea that guides every choice',
            'The play comes first; the concept serves it',
          ],
        },
      },
      { say: 'It starts with reading. Read the script three times. First read as an audience member, and just notice how you feel and where you get lost.' },
      { say: 'The second read is for facts: who, where, when and what happened before. The third read is for action: what each person tries to do, scene by scene.' },
      {
        say: 'The facts are called the given circumstances: everything the script tells you is true about the world of the play, before and during the story.',
        board: {
          title: 'Given circumstances',
          lines: [
            'Who: the people and how they are related',
            'Where: the place, and what it is like',
            'When: the time of day, the season, the period',
            'What happened before the play starts',
          ],
        },
      },
      { say: 'Next, find the event: the incident that disrupts normal life and starts the story. You met it as the inciting incident. Know exactly where it lands.' },
      {
        say: 'Then the spine, or through-line: the one central want that drives the whole play, which you can say in a single sentence with a verb.',
        board: {
          title: 'The spine',
          lines: [
            'One sentence: who wants what, against what',
            'Romeo and Juliet: lovers try to love in a city split by a feud',
            'Every scene should serve it, push it or test it',
            'If a choice does not serve the spine, question it',
          ],
        },
      },
      {
        check: {
          ask: 'Which statement works best as the spine of a play about a family selling its farm?',
          replies: [
            'The play is sad and about farms',
            'A mother fights to keep her family\'s land while her children want to sell it',
            'The play has three acts and a barn',
            'The audience should feel nostalgia',
          ],
          right: 1,
          why: 'A spine says who wants what against what, with a verb. It gives every scene something to serve. A mood, a topic or a count of acts gives nothing to direct.',
        },
      },
      { say: 'Then break each scene into beats, small units where the action shifts. A new tactic means a new beat. Mark them in your script for rehearsal.' },
      {
        lab: {
          title: 'Analyze one scene at the table',
          at: 0,
          intro: 'Come to the table. I have a single page, one scene from a play, with a pencil. We are going to analyze it as a director would.',
          steps: [
            {
              do: 'Read the page aloud once, as an audience',
              see: 'Two sisters meet in a kitchen the night before their father\'s funeral. One keeps wiping a clean counter. You feel the tension before you know why.',
            },
            {
              do: 'Underline the given circumstances',
              ask: 'The page says "the night before the funeral" and "his coat still on the chair." Which given circumstance is that?',
              replies: ['Where: a kitchen', 'When and what came before: the night before the funeral, after a death', 'Who: the sisters\' ages'],
              right: 1,
              why: 'The night before the funeral tells you the time and what has just happened. These facts shape every choice an actor will make.',
            },
            {
              do: 'Find the want of each sister',
              see: 'The older wants to keep the house calm and finish the arrangements. The younger wants to tell the truth about their father. Their wants collide in every line.',
            },
            {
              do: 'Write the scene\'s spine in one sentence',
              ask: 'Which sentence is the best spine for this scene?',
              replies: ['A sad scene in a kitchen', 'The younger sister pushes to tell the truth while the older tries to keep the peace', 'Two sisters talk'],
              right: 1,
              why: 'It names who, what each wants and the opposition, using active verbs. The others describe a mood or a topic and offer nothing to stage.',
            },
          ],
          record: 'In your own words: how would knowing the spine change the way you stage the wiping of the counter?',
          after: 'That is a director\'s first hour with a scene. Facts, wants, spine, and only then movement.',
        },
      },
      { say: 'Do not skip analysis. Without it, you stage guesses. With it, every move, light and costume can answer one question: what is this play about?' },
      {
        say: 'Now the concept: a guiding idea for the whole production, ideally one sentence, that tells designers and actors what world and feeling you want.',
        board: {
          title: 'A concept, in one sentence',
          lines: [
            'It answers: what is this play about, and why now?',
            'Example: a family trapped in a house like a ship at sea',
            'It must grow from the script, not be pasted on top',
            'Test: does it help every design choice?',
          ],
        },
      },
      { say: 'A concept can be a time, a place, a metaphor or a feeling. A good concept makes choices easier. A bad one is just a gimmick and fights the lines.' },
      {
        check: {
          ask: 'A director sets a quiet family drama in space, with astronauts, because it looks cool. The lines mention a garden and rain. What is the problem?',
          replies: [
            'Space plays always fail',
            'The audience will not like astronauts',
            'It costs too much to build a spaceship',
            'The concept fights the script instead of serving it',
          ],
          right: 3,
          why: 'A concept must grow from the play. When it contradicts the lines, actors and designers work against each other. Cost and taste are separate matters.',
        },
      },
      { say: 'Your concept goes to the designers of set, lights, sound and costumes. Each proposes ideas in their craft, and you choose those that serve the story.' },
      { say: 'Share it as a short director\'s statement. Be clear but open: you lead a team. The best design ideas often come back better than you imagined.' },
      {
        note: {
          prompt: 'Pick a play or film you know well. Write its spine in one sentence: who wants what, against what.',
          example: 'A shy boy wants to win a school spelling bee against his own fear of speaking in front of people.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a concept statement',
          kind: 'write',
          prompt: 'Choose any play you know. Write four to six sentences: the spine in one sentence, then one choice each for set, lights and costumes that follows from it.',
          starter: 'I want it to look cool and modern.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'States a spine (wants, against, tries, fights)', uses: '\\b(wants?|tries|try|fights?|against|struggles?|must)\\b', flags: 'i' },
            { name: 'Gives a set choice', uses: '\\b(set|stage|walls?|furniture|platform|floor|room)\\b', flags: 'i' },
            { name: 'Gives a lighting choice', uses: '\\b(lights?|lighting|lamps?|spotlights?|shadows?|glow|dim|bright|darkness|wash|beam)\\b', flags: 'i' },
            { name: 'Gives a costume choice', uses: '\\b(costumes?|clothes|clothing|dress(es)?|coats?|fabrics?|cloth|uniforms?|suits?|robes?|shoes|hats?|wears?|wearing|dressed)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: who wants what, against what. Then link each design choice back to it.',
            'Try "Because the spine is ..., the set will ..., the lights will ..., the costumes will ...".',
          ],
          solution: 'The spine of Romeo and Juliet is that two young lovers try to love each other in a city split by a family feud. Because the city is a cage, the set is a high stone wall with a single narrow gap. The lights stay cold and gray in the feud and turn warm and gold only when the lovers are alone. The costumes of the two families are two clashing colors, which the lovers slowly begin to mix.',
          review: 'Does the first sentence say who wants what, against what? Does each design choice follow from the spine rather than from taste alone? Is it specific enough that a designer could begin work?',
          after: 'You have just done a director\'s first design meeting on paper. Every choice points to the same heart.',
        },
      },
    ],
    recap: [
      'Read three times: as an audience, for facts, then for action.',
      'Given circumstances, the event, the spine and the beats are your analysis tools.',
      'A concept is a one-sentence guiding idea that grows from the script and serves the story.',
      'The concept goes to the designers as a shared vision, not a set of orders.',
    ],
    words: [
      { term: 'given circumstances', means: 'the facts of who, where, when and what happened before the play' },
      { term: 'spine', means: 'the central want that drives the whole play, said in one sentence' },
      { term: 'beat', means: 'a small unit of a scene where the action or tactic shifts' },
      { term: 'concept', means: 'the guiding idea of a production that shapes its design and staging' },
      { term: 'through-line', means: 'another name for the spine, the thread running through the play' },
      { term: 'director\'s statement', means: 'a short written note explaining the vision to the team' },
    ],
    homework: {
      deed: 'Analyze one scene: circumstances, wants, spine and a concept',
      how: 'Pick a short scene from a play (many are free online). Read it three times. Write the given circumstances, each character\'s want, the spine in one sentence, and a one-sentence concept with one design idea.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'thea301-2',
    title: 'Casting, auditions and building a cast',
    minutes: 14,
    goals: [
      'Run a fair audition from notice to cast list',
      'Judge actors on what the role needs, not on guesses',
      'Plan an audition schedule that respects everyone\'s time',
    ],
    steps: [
      {
        say: 'Casting is often called ninety percent of directing. The number is a saying, but a well-cast show is half made, and a miscast one is a hard climb.',
        board: {
          title: 'THEA 301 · Lesson 2: Casting',
          lines: [
            'The audition notice: what, when, where, what to bring',
            'Auditions: sides, cold readings, direction',
            'Callbacks: second looks, pairings, chemistry',
            'Fairness: same chance, clear reasons',
          ],
        },
      },
      { say: 'Begin before anyone arrives with an audition notice: the play, the dates, the place, what to prepare, and the rehearsal and show schedule.' },
      { say: 'Be honest about time. Actors cannot commit to rehearsals they do not know about. Ask for a written list of conflicts, such as classes, work or trips.' },
      {
        say: 'At the audition, actors read sides: short pages from the script. A cold reading means little preparation. It shows instinct and listening.',
        board: {
          title: 'Parts of an audition',
          lines: [
            'Greeting: put the actor at ease',
            'Reading sides, cold or prepared',
            'An adjustment: you give direction and watch',
            'Thanks: short, warm, no promises',
          ],
        },
      },
      { say: 'The adjustment is your best tool. Ask for the scene again with a new want. Beyond the first read, you see how she takes direction.' },
      {
        lab: {
          title: 'Run an audition at the table',
          at: 0,
          intro: 'Come to the table. Imagine I am an actor auditioning for the sister in the kitchen scene. You are the director. Let us run one.',
          steps: [
            {
              do: 'Greet the actor and give the sides',
              see: 'You smile, say your name, and tell her she may start when ready. Her shoulders drop. A kind start gets a truer reading.',
            },
            {
              do: 'Watch the first reading',
              see: 'She reads the lines flatly and quickly. She listens poorly and looks at the page. You take notes on what she does, not on what you imagine.',
            },
            {
              do: 'Give an adjustment',
              ask: 'Which direction is best to give after a flat first reading?',
              replies: ['"Be more emotional."', '"Try it again, and this time you are desperate to stop her from leaving."', '"That was not good. Do it right."'],
              right: 1,
              why: 'A specific, actable want gives the actor something to do. "Be emotional" and "do it right" are vague and discouraging.',
            },
            {
              do: 'Watch the second reading',
              see: 'She stops, breathes, and reaches for her partner\'s arm on the second line. The scene wakes up. Her change shows she can take direction and play a want.',
            },
            {
              do: 'Close the audition',
              ask: 'The actor asks, "Did I get it?" What do you say?',
              replies: ['"Yes, you are perfect."', '"Thank you. We will post the cast list on Friday."', '"I do not think so."'],
              right: 1,
              why: 'Do not promise anything at an audition. Say thanks and tell the actor when and how the results will come.',
            },
          ],
          record: 'In your own words: how did the adjustment tell you more than the first reading?',
          after: 'The first reading shows what an actor does. The adjustment shows what an actor can do.',
        },
      },
      {
        check: {
          ask: 'During auditions, an actor reads poorly because she is very nervous. What should the director do?',
          replies: [
            'Reject her right away',
            'Ask her to sit and cry',
            'Give her a moment, offer a calm adjustment, and watch how she responds',
            'Tell the others to ignore her',
          ],
          right: 2,
          why: 'Nerves are normal and say little about acting ability. A calm moment and a new instruction reveal more of what the actor can do. Rejecting her too soon wastes talent.',
        },
      },
      {
        say: 'Callbacks are second looks at a short list. Test chemistry by pairing actors who might play opposite each other, and try the hardest scenes.',
        board: {
          title: 'Callbacks',
          lines: [
            'A short list, not the whole field',
            'Pair actors who might play opposite each other',
            'Try the hardest scene in the play',
            'Look for listening more than showing off',
          ],
        },
      },
      { say: 'Do not ask actors for anything unsafe or unrelated to the role. Questions in an audition are about the work, the schedule and the actor\'s own comfort.' },
      {
        say: 'Fairness matters. Give everyone the same material, time and room. Decide your criteria first, then write notes right after each actor.',
        board: {
          title: 'Casting fairly',
          lines: [
            'Same sides, time and conditions for every actor',
            'Criteria decided first: fit, listening, direction, availability',
            'Notes written right after each audition',
            'Choose for the role, not for friendship or habit',
          ],
        },
      },
      { say: 'Cast with an open mind. Unless the story needs it, do not rule actors out by race, gender or body type. Many theaters call this inclusive casting.' },
      { say: 'Write each actor\'s notes on the audition form: what you saw, not a grade. A week later, "good energy" will not remind you of anything.' },
      { say: 'Think of the whole cast, too. Balance voices and energies. A show of strong actors who cannot listen to each other feels lifeless.' },
      {
        say: 'Post a cast list at the time you promised. Let those not cast hear it kindly, and thank them for coming. Many will return for your next show.',
      },
      {
        solve: {
          title: 'Plan the audition day',
          prompt: 'Twenty-four actors will audition. Plan 7 minutes for each: a 5-minute slot plus 2 minutes to switch to the next actor. How many minutes of auditions is that in all?',
          answer: 168,
          unit: 'minutes',
          hints: [
            'Every actor gets the same 7 minutes of your day.',
            'Multiply the number of actors by the minutes each one takes.',
            '24 × 7 = ?',
          ],
          solution: 'Each actor takes 5 + 2 = 7 minutes. 24 actors × 7 minutes = 168 minutes, which is 2 hours and 48 minutes. Add a break and some slack, so book three hours.',
          after: 'Respect for the clock is respect for the people. Nobody should wait two hours for a five-minute slot.',
        },
      },
      {
        check: {
          ask: 'Two friends of the director audition. A stranger gives a slightly stronger reading of the same part. What should the director do?',
          replies: [
            'Cast a friend, since trust matters most',
            'Cast the stronger actor, unless the criteria point elsewhere',
            'Flip a coin',
            'Cast neither and cancel the show',
          ],
          right: 1,
          why: 'Casting by your criteria keeps the process fair and the show strong. If a friend truly fits better by those criteria, that is different, but friendship alone is not one.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a director gives an adjustment in an audition rather than just watching one reading.',
          look: ['adjustment', 'direction', 'try', 'again', 'take', 'listen', 'want'],
          model: 'An adjustment shows whether an actor can take direction and play a different want. One reading shows only what the actor did first. The change tells you how the actor will work in rehearsal.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A clear audition notice and honest schedule let actors commit knowingly.',
      'Use sides, cold reads and adjustments; the adjustment shows how an actor takes direction.',
      'Cast fairly: same conditions for everyone, criteria first, notes right after, no promises.',
      'Callbacks test chemistry; plan the day\'s time, and post the cast list when you said you would.',
    ],
    words: [
      { term: 'audition', means: 'a short try-out where an actor shows the director what she can do' },
      { term: 'sides', means: 'short pages from the script that actors read at an audition' },
      { term: 'cold reading', means: 'reading a script with little or no preparation' },
      { term: 'callback', means: 'a second audition for actors on the short list' },
      { term: 'adjustment', means: 'a new direction given in the room to see how an actor responds' },
      { term: 'chemistry', means: 'the way two actors work together on stage' },
      { term: 'cast list', means: 'the posted list of who plays each role' },
    ],
    homework: {
      deed: 'Write an audition notice and a fair casting plan for a play',
      how: 'Pick a play. Write the audition notice: dates, place, what to bring, rehearsal and show dates. Then list four criteria you would use, a one-minute adjustment you would give, and a time plan for 12 actors.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'thea301-3',
    title: 'Blocking, rehearsal and working with actors',
    minutes: 14,
    goals: [
      'Block a scene so movement has a reason and the picture is clear',
      'Plan a rehearsal process from table work to polish',
      'Give notes that actors can use, and keep physical work safe',
    ],
    steps: [
      {
        say: 'You have a vision and a cast. Now the work in the room. Blocking is where the story becomes movement on stage, and rehearsal is how it deepens.',
        board: {
          title: 'THEA 301 · Lesson 3: Blocking and rehearsal',
          lines: [
            'Blocking: who moves where, and when',
            'Stage pictures: what the audience sees at each moment',
            'The rehearsal process, step by step',
            'Notes: help that an actor can act on',
          ],
        },
      },
      {
        say: 'First, the map. The stage is divided into nine areas, from the actor\'s view: upstage, center and downstage, each right, center and left.',
        board: {
          title: 'The nine stage areas',
          lines: [
            'Upstage: UR, UC, UL (back row)',
            'Center row: R, C, L',
            'Downstage: DR, DC, DL (front row, near the audience)',
            'Right and left are the actor\'s, facing the audience',
          ],
        },
      },
      { say: 'Traditionally, center and downstage center are strong positions and upstage corners are weaker. These are rules of thumb; break them on purpose.' },
      {
        say: 'Movement needs a reason. An actor should cross the stage because the character wants something, not because the director needs a different picture.',
        board: {
          title: 'Principles of blocking',
          lines: [
            'Motivate every move with a want',
            'Do not cover one actor with another',
            'Open the body toward the audience when possible',
            'Use levels and triangles for variety and depth',
          ],
        },
      },
      {
        check: {
          ask: 'An actor has no reason to move, but the director wants her on the other side of the stage. What is the best fix?',
          replies: [
            'Tell her to walk there without explanation',
            'Move the furniture so the whole scene is somewhere else',
            'Cut her line',
            'Give her a want, such as getting the letter on that side, so the move has a reason',
          ],
          right: 3,
          why: 'Movement is strongest when it comes from a want. Finding the reason keeps the actor honest and the picture clear. Telling her to just go leaves her acting without a purpose.',
        },
      },
      {
        lab: {
          title: 'See the stage picture from above',
          at: 2,
          intro: 'Come up to the lighting gallery. Bea works up here, and from above you see the shape the actors make on the floor. Look down and tell me what it says.',
          steps: [
            {
              do: 'Look at three actors standing in a straight line',
              see: 'They stand side by side, all facing out, like people waiting for a bus. The picture is flat. Nothing tells you who matters.',
            },
            {
              do: 'Ask the actors to form a triangle',
              see: 'One steps forward, one angles toward her, and the third stays back. The eye now moves between three points. The picture has depth.',
            },
            {
              do: 'Judge who has the focus',
              ask: 'Two actors upstage argue wildly while one stands still downstage. As a rule of thumb, where does the eye go first?',
              replies: ['To the two arguing, because motion draws the eye', 'To the still actor, because downstage always wins', 'It cannot be predicted'],
              right: 0,
              why: 'Movement draws the eye. A still actor can compete only when everything around her is calmer or when she is placed to carry the scene.',
            },
            {
              do: 'Check that no one is covered',
              see: 'Looking down, you see one actor standing exactly behind another along the audience\'s line of sight. From the seats she would be hidden. You ask her to step a foot to the side.',
            },
          ],
          record: 'In your own words: what does the audience see in the first picture of your play, and what do you want them to think?',
          after: 'The stage is a moving painting. Bea sees it from above, and the audience sees it from the seats.',
        },
      },
      { say: 'Let actors try things. A director with every move fixed gets stiff acting. Plan your blocking, then listen to what the actors find.' },
      {
        say: 'Now the rehearsal process. It moves in stages, from the head to the body, and from small to whole. A typical order is on the board.',
        board: {
          title: 'The rehearsal process',
          lines: [
            'Table work: read and talk through the script',
            'Blocking: set the movement, scene by scene',
            'Working rehearsals: dig into scenes and wants',
            'Run-throughs, then polish before tech',
          ],
        },
      },
      { say: 'The stage manager pencils your blocking into the prompt book. If you change it, tell the manager so the book matches the stage.' },
      {
        say: 'Notes are your main tool with actors. A useful note is specific, about the character\'s want, and something the actor can do. It is not a line reading.',
        board: {
          title: 'Giving notes',
          lines: [
            'Poor: "Be sadder." Better: "Try to stop him leaving."',
            'One or two notes at a time, not ten',
            'Say what to do, not how it should sound',
            'Private notes for personal matters',
          ],
        },
      },
      { say: 'Say what you see in the actor\'s work, then give a note. "That pause helped. Now try wanting an answer in it." Specific praise says what to keep.' },
      { say: 'Do not give line readings, saying the line exactly as you want it. The actor copies the sound and loses the want. Give the goal instead.' },
      {
        check: {
          ask: 'Which note is the most useful to an actor who is rushing a speech?',
          replies: [
            'Slow down.',
            'You are boring. Pick it up.',
            'Say it exactly like this, and copy me.',
            'Try to make her really understand you, and take your time to find out whether she does.',
          ],
          right: 3,
          why: 'It gives a want and an action instead of a result to produce. "Slow down" and imitation treat the symptom and can feel mechanical. Insults are never a note.',
        },
      },
      { say: 'Safety comes first in physical scenes. Fights and intimate scenes are choreographed and rehearsed slowly, often with a trained coordinator.' },
      { say: 'Get clear consent for anything physical, let anyone stop at any time, and keep the choreography the same each time. No scene is worth a bruise.' },
      {
        solve: {
          title: 'Plan your rehearsal hours',
          prompt: 'You have 20 rehearsals of 3 hours each. You plan to spend a quarter of the total time on blocking. How many hours is that?',
          answer: 15,
          unit: 'hours',
          hints: [
            'Find the total hours first: rehearsals times hours each.',
            '20 × 3 = 60 hours in all.',
            'A quarter of 60 is 60 ÷ 4.',
          ],
          solution: 'Total = 20 × 3 = 60 hours. A quarter of 60 is 60 ÷ 4 = 15 hours for blocking. That leaves 45 hours for table work, working rehearsals and run-throughs.',
          after: 'Plan your time before you start. A calendar is the director\'s gentlest tool.',
        },
      },
      {
        note: {
          prompt: 'Think of a time someone gave you feedback that really helped. What made it useful? Write what they said and what you could do with it.',
          example: 'A coach said, "Watch the ball, not the other team." It was one thing, simple, and I could do it at once.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Blocking is movement with a reason; use the nine areas, triangles and levels, and keep actors from covering each other.',
      'Rehearsal moves from table work to blocking, working rehearsals, run-throughs and polish.',
      'A good note is specific, about the want, doable, and given a few at a time; no line readings.',
      'Physical scenes need training, consent, slow rehearsal and a choreographer when possible.',
    ],
    words: [
      { term: 'blocking', means: 'the planned movement of actors on the stage' },
      { term: 'stage picture', means: 'the arrangement of actors and scenery the audience sees at one moment' },
      { term: 'cover', means: 'when one actor hides another from the audience\'s view' },
      { term: 'table work', means: 'early rehearsals spent reading and discussing the script' },
      { term: 'note', means: 'a piece of direction a director gives an actor after a rehearsal' },
      { term: 'run-through', means: 'a rehearsal of a whole play or act without stopping' },
      { term: 'consent', means: 'clear agreement to any physical contact, which may be taken back at any time' },
    ],
    homework: {
      deed: 'Block a two-person scene with tape or coins and write three notes',
      how: 'Mark the nine stage areas on the floor or paper. Read a short two-person scene aloud and plot each move with a reason. Then write three notes you would give: each specific, doable and based on a want.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'thea301-4',
    title: 'Tech week, previews and opening night',
    minutes: 14,
    goals: [
      'Name the stages from paper tech to opening night',
      'Lead a tech rehearsal calmly, with priorities and clear notes',
      'Hand the show over to the stage manager and the cast',
    ],
    steps: [
      {
        say: 'You have staged your show in a rehearsal room. Now it moves to the real stage and all the departments join. This is tech week, the busiest time.',
        board: {
          title: 'THEA 301 · Lesson 4: Tech and opening',
          lines: [
            'Tech week: lights, sound, scenery and costumes join',
            'Previews: audiences before the official opening',
            'Priorities: safety, then clarity, then polish',
            'Opening night: the show belongs to the cast and crew',
          ],
        },
      },
      {
        say: 'Tech week has a usual order. Each stage adds one layer, so problems are fixed in small pieces. Skipping steps makes everything slower.',
        board: {
          title: 'The stages of tech',
          lines: [
            'Paper tech: a meeting that walks the cues on paper',
            'Cue-to-cue: jump from each cue to the next, skip the rest',
            'Tech and dress runs: full costumes, props, makeup',
            'Previews, then opening',
          ],
        },
      },
      { say: 'Paper tech is a meeting, not a rehearsal. You, the stage manager and designers walk the script and agree where each cue and scene change goes.' },
      { say: 'A cue-to-cue runs only the moments with a cue. Actors stand at the top of each, the cue is set, and everyone jumps ahead. Dialogue between is skipped.' },
      {
        lab: {
          title: 'Run a cue-to-cue from the wings',
          at: 1,
          intro: 'Come to the wings. Marcus has the book, and Bea has the lights. We will jump from cue to cue and fix what we find.',
          steps: [
            {
              do: 'Jump to the first cue',
              see: 'Marcus says, "Top of the scene, cue 3, actors in places." Actors stand ready. A moment later the light fades up. One line is spoken and he calls "Hold for notes."',
            },
            {
              do: 'Spot a problem in the light cue',
              ask: 'The light cue lands two seconds late. To whom do you speak?',
              replies: ['Directly to the lighting operator', 'To the stage manager, who talks to the operator', 'To the actor on stage'],
              right: 1,
              why: 'Notes go through the stage manager so the crew hears one voice. A late cue is often the call, which the manager moves in the book. Skipping that chain causes confusion.',
            },
            {
              do: 'Fix and repeat the cue',
              see: 'Marcus moves his call earlier in the book, tells Bea, and says, "Back to cue 3." This time the light lands on the actor\'s line. You nod, and the team moves on without a speech.',
            },
            {
              do: 'Decide what to fix first',
              ask: 'A platform edge is wobbly, a lamp is slightly off color, and a sound level is a little low. What first?',
              replies: ['The sound level', 'The lamp color', 'The wobbly platform'],
              right: 2,
              why: 'Safety first, then clarity, then polish. A wobbly platform can hurt someone; color and level can be fixed afterward.',
            },
          ],
          record: 'In your own words: why do notes go to the stage manager and not straight to the crew member?',
          after: 'A calm director makes a calm room. The crew hears Marcus and sees you nod.',
        },
      },
      { say: 'In tech, the show\'s problems are mostly technical, not artistic. Fix what is unsafe, then what is unclear, and leave your taste for the end.' },
      {
        say: 'Keep your own notes by department: lights, sound, set, costumes, props, actors. Hand them over in writing daily, so everyone knows tomorrow\'s work.',
      },
      {
        check: {
          ask: 'During a tight tech, you notice an actor repeating a line wrongly and a crew member lost. What is the best response?',
          replies: [
            'Stop the whole company and criticize both in front of everyone',
            'Write both down, fix the safety or cue issues now, and give private notes later',
            'Ignore both until opening night',
            'Rewrite the line without telling anyone',
          ],
          right: 1,
          why: 'Tech is about the cues, so keep moving and write it down. Private notes protect people\'s dignity. Waiting for opening night is too late for real problems.',
        },
      },
      { say: 'Take care of people. Tech days are long, so schedule breaks and meals and end on time. Tired crews make mistakes, and mistakes become safety problems.' },
      { say: 'Remember the actors in tech. They wait through long hours of lights and sound. A calm joke and a clear schedule help them stay ready.' },
      {
        say: 'Previews are performances with audiences before the official opening. The show is still being polished, and an audience teaches what rehearsal cannot.',
        board: {
          title: 'Previews',
          lines: [
            'Real audiences, real reactions',
            'Watch for laughs, silences and confusion',
            'Changes are rehearsed by day before they go in',
            'Notes after each preview, in writing',
          ],
        },
      },
      { say: 'Near opening, the show freezes: no new changes unless safety or a real problem demands one. Actors need tonight\'s show to match tomorrow\'s.' },
      {
        solve: {
          title: 'How long is the cue-to-cue?',
          prompt: 'Your show has 48 cues. A cue-to-cue takes about 4 minutes per cue to set and check. How many hours will it take?',
          answer: 3.2,
          unit: 'hours',
          hints: [
            'Find the total minutes first: cues times minutes each.',
            '48 × 4 = 192 minutes.',
            'Divide by 60 to turn minutes into hours.',
          ],
          solution: '48 cues × 4 minutes = 192 minutes. 192 ÷ 60 = 3.2 hours, which is about 3 hours and 12 minutes. Book a four-hour block so there is time for breaks and fixes.',
          after: 'Always book more than the math says. Real stages always find a surprise.',
        },
      },
      {
        check: {
          ask: 'The day before opening, you think of a clever change to a scene that the actors have never rehearsed. What should you do?',
          replies: [
            'Give it to the actors at the half-hour call',
            'Keep the show as it is, unless there is a safety problem; save the idea for next time',
            'Change the lights to match your new idea without telling anyone',
            'Rewrite the scene overnight',
          ],
          right: 1,
          why: 'Near opening the show is frozen. A late change risks mistakes in front of an audience. Write the idea down for the next show instead.',
        },
      },
      {
        say: 'Opening night is when your job changes. The stage manager now runs the show and the actors carry it. Your last notes should be short and calm.',
        board: {
          title: 'Opening night',
          lines: [
            'The stage manager runs the show now',
            'No big new notes on the day',
            'Thank each department by name',
            'Sit in the house and let go',
          ],
        },
      },
      { say: 'Do not give big new notes on opening day. Thank each department by name, tell the actors you trust them, then watch your work belong to someone else.' },
      {
        explain: {
          ask: 'Explain in your own words why a director gives notes through the stage manager and puts safety before polish during tech.',
          look: ['stage manager', 'safety', 'clear', 'voice', 'crew', 'polish', 'first'],
          model: 'The stage manager keeps one clear voice for the crew and keeps the book correct. Safety comes first because an injury is worse than a late cue, and polish can be fixed after the dangerous problems.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an opening-night note to the cast',
          kind: 'write',
          prompt: 'Write a short, calm note to your cast to give before the first official performance. Thank them, name one thing you love about the show, and tell them what to remember.',
          starter: 'Do not mess it up tonight.',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Says thank you', uses: '\\b(thank|thanks|grateful)\\b', flags: 'i' },
            { name: 'Names something specific (scene, moment, line)', uses: '\\b(scene|moment|line|act|ending|silence|laugh|song|pause)\\b', flags: 'i' },
            { name: 'Gives one thing to remember (listen, breathe, trust)', uses: '\\b(listen|breathe|trust|remember|enjoy|relax|have fun)\\b', flags: 'i' },
            { name: 'Avoids negative orders (do not mess, do not fail)', lacks: '\\b(mess|screw)\\s+(it\\s+)?up\\b|\\b(do not|don[\'’]t)\\s+(fail|mess|screw|blow)\\b', flags: 'i' },
          ],
          hints: [
            'Thank them first, then say one real moment you love.',
            'Finish with one simple instruction, like "Listen to each other and enjoy it."',
          ],
          solution: 'Thank you all for the work you have put into this. My favorite moment is the silence at the end of the kitchen scene, when the whole room holds its breath. Tonight, remember to listen to each other and to trust the person next to you. Breathe, enjoy it and let the audience in. I am proud of every one of you.',
          review: 'Is the note warm and calm, with a specific thing the director loves and one simple thing to remember? Does it avoid piling on last-minute corrections or negative orders?',
          after: 'That note is short enough to remember and kind enough to carry into the dark.',
        },
      },
    ],
    recap: [
      'Tech week runs in layers: paper tech, cue-to-cue, tech and dress runs, previews, then opening.',
      'Lead calmly: notes go through the stage manager, safety comes first, then clarity, then polish.',
      'Plan time for breaks and for problems, and keep notes by department in writing.',
      'On opening night, hand the show to the cast and crew with a short, warm note.',
    ],
    words: [
      { term: 'tech week', means: 'the final rehearsals when lights, sound, scenery and costumes join the actors' },
      { term: 'paper tech', means: 'a meeting where the cues are walked through on paper' },
      { term: 'cue-to-cue', means: 'a technical rehearsal that jumps from one cue to the next' },
      { term: 'dress rehearsal', means: 'a full rehearsal with costumes, props and makeup' },
      { term: 'preview', means: 'a performance for an audience before the official opening' },
      { term: 'freeze', means: 'to stop making changes to the show before opening' },
    ],
    homework: {
      deed: 'Write a tech-week schedule and one note sheet for a short show',
      how: 'Plan five days of tech for a one-act play: paper tech, cue-to-cue, two run-throughs and a dress. Give hours, breaks and an end time. Then draft a note sheet with a heading each for lights, sound, set, costumes and actors.',
    },
  },
  {
    "id": "thea301-5",
    "title": "Scoring a scene: beats, subtext and turning points",
    "minutes": 12,
    "goals": [
      "Mark the beats of a scene by what each person is doing",
      "Name the subtext under a plain line",
      "Find the turning point and test your analysis"
    ],
    "steps": [
      {
        "say": "Unit 1 gave you the tools of analysis. Now we use them on harder scenes until they are habit. Today: scoring a scene, the way a musician scores music.",
        "board": {
          "title": "THEA 301 · Lesson 5: Scoring a scene",
          "lines": [
            "Beats: name each one with a verb, not a feeling",
            "Subtext: what a person means under what she says",
            "Turning point: the moment the scene changes",
            "Test: could someone else stage from your marks?"
          ]
        }
      },
      {
        "say": "Here is a short scene. A father and his daughter sit in a parked car outside her school. He asks, \"Got everything?\" She says, \"Yes.\""
      },
      {
        "say": "He asks about lunch money. She says, \"Dad, it's fine.\" Then he says, \"I could sign the trip form now. Mrs. Okafor called.\" She grabs the door handle."
      },
      {
        "say": "Nothing in those lines mentions money, shame or fear. That is the point. Real people rarely say what they mean. You must know what is underneath."
      },
      {
        "say": "The first mistake is naming beats by feeling: \"sad,\" \"tense,\" \"awkward.\" An actor cannot play a feeling. She can play an action, so use a verb.",
        "board": {
          "title": "Naming a beat",
          "lines": [
            "Weak: \"tense beat\" (a mood, nothing to play)",
            "Strong: \"to stall\" (an action with a target)",
            "Format: to + verb, aimed at the other person",
            "Examples: to stall, to confess, to dodge, to win back"
          ]
        }
      },
      {
        "say": "In the car scene, the father's first beat is to stall. He asks small questions because he fears the big one. Her beat is to reassure him."
      },
      {
        "say": "Subtext is the true meaning under the words. Write it beside the line in your script. \"Got everything?\" really means \"Please talk to me.\"",
        "board": {
          "title": "Subtext",
          "lines": [
            "Line: \"Got everything?\"",
            "Subtext: \"Please talk to me before you go.\"",
            "Line: \"Dad, it's fine.\"",
            "Subtext: \"Do not ask me about money.\""
          ]
        }
      },
      {
        "check": {
          "ask": "A daughter says \"I'm fine\" while gripping a letter she has not opened. Which is the best subtext to write beside the line?",
          "replies": [
            "She is happy",
            "She is hiding fear of the letter and wants to be left alone",
            "She is a calm person",
            "She should say it quietly"
          ],
          "right": 1,
          "why": "Subtext is what the person means and wants under the words, and it comes from the circumstances. A trait or a delivery instruction gives the actor nothing to play."
        }
      },
      {
        "say": "Next, find the turning point: the moment the situation cannot go back. Often it is one line. In the car, it is \"Mrs. Okafor called.\"",
        "board": {
          "title": "The turning point",
          "lines": [
            "One moment where the power or the facts change",
            "Before it: stalling. After it: exposed",
            "Usually near the end of the scene, rarely the start",
            "Build toward it; do not give it away early"
          ]
        }
      },
      {
        "say": "If you cannot find a turning point, the scene may be two scenes, or you may be reading it as only a mood. Go back to the wants."
      },
      {
        "check": {
          "ask": "Beat names are being written for a scene. Which list is the most useful for rehearsal?",
          "replies": [
            "sad, quiet, angrier, sadder, quiet",
            "page one, page two, page three",
            "to stall, to dodge, to confess, to escape",
            "the father, the daughter, the car"
          ],
          "right": 2,
          "why": "Verbs aimed at the other person tell the actors what to do in each unit. Moods describe the result, and page numbers and names tell you nothing about action."
        }
      },
      {
        "say": "Scoring has a limit. A one-page scene may have three to six beats. If you have a beat on every line, you are marking lines, not changes."
      },
      {
        "say": "Check yourself with a test: cover the scene's last beat. Is something missing from the story? If not, that beat is probably not a real one."
      },
      {
        "lab": {
          "title": "Score the car scene at the table",
          "at": 0,
          "intro": "Come to the table. The car scene is on the page, with a pencil and three colors. Let us score it together, as you would in your own script.",
          "steps": [
            {
              "do": "Read the scene aloud once",
              "see": "It takes under a minute. The father's voice drops on the last line. She is already moving toward the door."
            },
            {
              "do": "Name the first beat",
              "ask": "He asks about everything, then lunch money. Which verb names his action?",
              "replies": [
                "To stall",
                "To scold",
                "To celebrate"
              ],
              "right": 0,
              "why": "He keeps the talk small to avoid the real question. Scold and celebrate do not fit what the lines are doing."
            },
            {
              "do": "Mark the turning point",
              "ask": "Which line is the turning point?",
              "replies": [
                "\"Got everything?\"",
                "\"Yes.\"",
                "\"Mrs. Okafor called.\""
              ],
              "right": 2,
              "why": "That line shows he knows something, and she can no longer pretend. Everything after it is a different scene."
            },
            {
              "do": "Name her last beat",
              "ask": "She grabs the door handle. Which verb names her action in the last beat?",
              "replies": [
                "To escape",
                "To apologize",
                "To argue"
              ],
              "right": 0,
              "why": "She leaves and cuts off the question. Her action is an exit, even though she says nothing about it."
            }
          ],
          "record": "In your own words: what changes between the first beat and the last for each person?",
          "after": "Three beats, one turning point, subtext under each line. That is a scored scene."
        }
      },
      {
        "say": "Scoring is not a rule the actors must obey. It is your map. In rehearsal they may find a better beat, and you should listen when they do."
      },
      {
        "note": {
          "prompt": "Take a scene you know from a film. Name its first and last beat with verbs, and say which line is the turning point.",
          "example": "First beat: to charm. Last beat: to beg. Turning point: when she finds the ticket."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Score a scene of your own",
          "kind": "write",
          "prompt": "Think of any scene, from a play, a film or your own life. Write four to seven sentences: name three beats with \"to\" plus a verb, say which line is the turning point, and give one line of subtext.",
          "starter": "The scene is sad and tense.",
          "tests": [
            {
              "name": "4 to 7 sentences",
              "sentences": [
                4,
                7
              ]
            },
            {
              "name": "Three beats named with \"to\" plus a verb",
              "count": "\\bto [a-z]{3,}",
              "min": 3
            },
            {
              "name": "Names the turning point",
              "uses": "\\bturning point\\b",
              "flags": "i"
            },
            {
              "name": "Gives subtext",
              "uses": "\\b(subtext|really means|means|underneath|under the words)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Begin with the first beat: \"In the first beat, he wants to stall.\" Name three beats this way.",
            "Then add \"The turning point is ...\" and \"The subtext of the line ... is ...\"."
          ],
          "solution": "In the scene at the bus stop, the first beat is for Dana to dodge her brother's questions. The second beat is for him to press her about the missing money. The third beat is for Dana to confess that she lent it away. The turning point is her line \"I gave it to Mom.\" The subtext of her line \"It's handled\" is \"Please stop asking before I cry.\"",
          "review": "Are the beats actions with verbs, aimed at another person, rather than moods? Is the turning point one specific moment? Does the subtext say what the person means, not just how she sounds?",
          "after": "Now your scene has a score. An actor could stand up and play it."
        }
      }
    ],
    "recap": [
      "A beat is named with \"to\" plus a verb, aimed at the other person, not with a mood.",
      "Subtext is what a person means under the words, and it comes from the circumstances.",
      "The turning point is the moment the situation cannot go back.",
      "Test your score: remove a beat and see whether the story still works."
    ],
    "words": [
      {
        "term": "subtext",
        "means": "what a person really means under the words she says"
      },
      {
        "term": "turning point",
        "means": "the moment a scene changes so that it cannot go back"
      },
      {
        "term": "score",
        "means": "to mark a script with beats, subtext and turning points"
      },
      {
        "term": "action verb",
        "means": "a \"to\" verb that names what a character does to another"
      },
      {
        "term": "objective",
        "means": "what a character wants from the other person in a scene"
      }
    ],
    "homework": {
      "deed": "Score a two-page scene: beats, subtext and turning point",
      "how": "1. Choose a two-page scene from a play (many are free online) or a scene from your own writing.\n2. Read it three times.\n3. Write three to six beats, each \"to\" plus a verb.\n4. Write subtext beside five lines.\n5. Mark the turning point and say in one sentence why it is the turning point.\n6. Cover the last beat and check whether the story still works. Keep your marked page.",
      "link": "https://www.gutenberg.org/"
    }
  },
  {
    "id": "thea301-6",
    "title": "Casting on hard cases: ties, conflicts and fair choices",
    "minutes": 12,
    "goals": [
      "Score actors with weighted criteria and break a tie fairly",
      "Judge a schedule conflict by the numbers and a policy",
      "Balance a whole cast, not only single roles"
    ],
    "steps": [
      {
        "say": "Casting is easy when one actor is clearly best. This lesson is for the hard cases: a tie, a good actor with a conflict, and more actors than roles.",
        "board": {
          "title": "THEA 301 · Lesson 6: Hard casting cases",
          "lines": [
            "A scoring sheet: criteria set before auditions",
            "Weights: some criteria count double",
            "Ties: a rule written before the first actor walks in",
            "Conflicts: a number and a policy, not a hunch"
          ]
        }
      },
      {
        "say": "Start with a scoring sheet. Pick four criteria: fit for the role, listening, response to direction and availability. Score each from 1 to 5."
      },
      {
        "say": "Score right after each audition. Why? Memory plays tricks. The last actor of the day, or the one who made you laugh, grows larger in your mind."
      },
      {
        "say": "Numbers written at the time keep you fair. They also give you something to point to when an actor asks why, and that matters later in this lesson."
      },
      {
        "say": "Next, decide the weights. If a role depends on fit, count fit double. Set weights before the first audition, so you cannot bend them for a favorite.",
        "board": {
          "title": "A weighted score",
          "lines": [
            "Criteria: fit, listening, direction, availability",
            "Each scored 1 to 5 right after the audition",
            "Fit counts double for this role",
            "Total = (fit × 2) + listening + direction + availability"
          ]
        }
      },
      {
        "solve": {
          "title": "Weighted score for one actor",
          "prompt": "Using the sheet on the board, an actor scores fit 5, listening 3, direction 4 and availability 4. What is her weighted total?",
          "answer": 21,
          "hints": [
            "Fit counts double, so start with 5 × 2.",
            "5 × 2 = 10. Now add the other three scores.",
            "10 + 3 + 4 + 4 = ?"
          ],
          "solution": "Fit counts double: 5 × 2 = 10. Then add listening 3, direction 4 and availability 4. 10 + 3 + 4 + 4 = 21.",
          "after": "The sheet does not choose for you. It makes your reasons visible, and a close total tells you to look harder."
        }
      },
      {
        "check": {
          "ask": "Two actors tie at 21 on the weighted sheet. What is the fairest next step?",
          "replies": [
            "Cast the one you like personally",
            "Use the tie-break written before auditions, like a callback pairing",
            "Choose the one who auditioned first",
            "Cast neither and start over"
          ],
          "right": 1,
          "why": "A tie-break written in advance cannot be bent toward a favorite. A callback pairing also tests what the sheet cannot show: how the two work with a real partner."
        }
      },
      {
        "say": "Conflicts come next. An actor lists three conflicts in twenty rehearsals. Work out the share she can attend and compare it to a limit set in advance.",
        "board": {
          "title": "Conflicts: do the math",
          "lines": [
            "Rehearsals attended ÷ rehearsals held",
            "Compare with the limit set in advance",
            "Ask when the conflicts fall: early ones hurt more",
            "Check conflicts with scenes she is in"
          ]
        }
      },
      {
        "solve": {
          "title": "Attendance share",
          "prompt": "There are 20 rehearsals. An actor lists conflicts with 3 of them. What percent of rehearsals can she attend?",
          "answer": 85,
          "unit": "percent",
          "hints": [
            "She can attend the rehearsals that are not in conflict. How many is that?",
            "20 − 3 = 17 rehearsals.",
            "17 ÷ 20 = 0.85, or 85 percent."
          ],
          "solution": "20 − 3 = 17 rehearsals she can attend. 17 ÷ 20 = 0.85, which is 85 percent. Against a 90 percent limit she falls short, so look at which three nights they are.",
          "after": "The number opens the conversation; it does not close it. Three missed nights for a minor role is not three for a lead."
        }
      },
      {
        "say": "Callbacks and conflicts together decide a cast, but a director also owes every actor a clear, kind answer, whatever the result."
      },
      {
        "say": "Say the three conflicts are the first three table reads. That is when the cast bonds and finds the play. The same 85 percent is a bigger risk."
      },
      {
        "say": "Say instead they fall on nights when her scenes are not called. You can schedule around them. Always ask which rehearsals, not only how many."
      },
      {
        "check": {
          "ask": "An excellent actor lists conflicts with three of the first four rehearsals. What should the director do?",
          "replies": [
            "Say nothing and hope",
            "Ask whether the dates can move, and say plainly that early rehearsals matter most",
            "Cast her and tell her to skip the table reads",
            "Cast the next actor without asking her"
          ],
          "right": 1,
          "why": "Talking openly gives her the chance to fix the conflict and shows your standard. Silence or a quiet swap treats her unfairly, and skipping the early work harms the show."
        }
      },
      {
        "say": "Now the whole cast. With fourteen actors and six roles you may double-cast, or add an ensemble. Decide on purpose and tell everyone how."
      },
      {
        "say": "Never promise a role at an audition, and never change the rules halfway. Actors forgive a no. They do not forgive a rule that moved."
      },
      {
        "say": "Think about how voices and energies fit. Six actors who all play loud and fast make a tiring show. Variety in voice and rhythm helps the audience.",
        "board": {
          "title": "Building a cast",
          "lines": [
            "Pairs: do they listen to each other?",
            "Contrast: different voices, rhythms and looks",
            "Stamina: can they handle the big scenes",
            "Ensemble: a cast that is kind makes better rehearsals"
          ]
        }
      },
      {
        "note": {
          "prompt": "Imagine two actors tied for the lead. Write the tie-break rule you would set in advance and why it is fair.",
          "example": "Pair each with the other lead at callbacks; the stronger scene wins."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Write a tie-break rule",
          "kind": "write",
          "prompt": "Write four to six sentences that you could put in an audition packet: the four criteria, which one counts double and why, and the tie-break you will use.",
          "starter": "We will pick the best people.",
          "tests": [
            {
              "name": "4 to 6 sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Names the criteria (fit, listening, direction, availability)",
              "uses": "\\bfit\\b[\\s\\S]*\\blisten",
              "flags": "i"
            },
            {
              "name": "Says one counts double",
              "uses": "\\b(double|twice|weighted|counts? more)\\b",
              "flags": "i"
            },
            {
              "name": "Gives a tie-break",
              "uses": "\\b(tie|tied|tie-break|callback)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Name the four criteria, then pick one to count double and say why.",
            "End with \"If two actors tie, we will ...\" and give a step you can do fairly."
          ],
          "solution": "We score every actor from 1 to 5 on four criteria: fit for the role, listening, response to direction and availability. Fit counts double, because the role depends on it. We write the scores right after each audition. If two actors tie, we will pair them with the other lead at a callback. The pairing that tells the better story wins, and we will tell everyone how we decided.",
          "review": "Are the criteria clear and set in advance? Is the weighting explained? Is the tie-break something a director could actually do and defend?",
          "after": "Write it in the audition packet, and actors will trust the process even when they are not cast."
        }
      }
    ],
    "recap": [
      "Score actors on set criteria right after auditions, with weights decided in advance.",
      "Break ties with a rule written before the first audition, such as a callback pairing.",
      "Measure a conflict by the number and by when the missed rehearsals fall.",
      "Cast the whole company: pairs, contrast and stamina matter, not only single roles."
    ],
    "words": [
      {
        "term": "scoring sheet",
        "means": "a form where each actor is rated on set criteria"
      },
      {
        "term": "weight",
        "means": "how much one criterion counts compared with the others"
      },
      {
        "term": "tie-break",
        "means": "a rule that decides between equal choices"
      },
      {
        "term": "conflict",
        "means": "a date when an actor cannot attend rehearsal"
      },
      {
        "term": "double-casting",
        "means": "giving one role to two actors who share the performances"
      },
      {
        "term": "ensemble",
        "means": "the group of actors who play the smaller roles together"
      }
    ],
    "homework": {
      "deed": "Make a scoring sheet and score three imagined actors",
      "how": "1. Choose a role from a play you like.\n2. Write four criteria and pick which counts double.\n3. Invent three actors with scores from 1 to 5 and total each one.\n4. If two are close, write the tie-break you would use and say why it is fair.\n5. Write a two-sentence note you could send an actor who has two conflicts.\nKeep the sheet as a file or a page."
    }
  },
  {
    "id": "thea301-7",
    "title": "Blocking harder scenes: groups, levels and focus",
    "minutes": 13,
    "goals": [
      "Stage a group so the audience knows where to look",
      "Use levels, lines of sight and contrast to give and take focus",
      "Spot and fix the common blocking mistakes"
    ],
    "steps": [
      {
        "say": "In unit 1 you blocked two people. Real shows have crowds: a dinner, a courtroom, a chorus. Today we stage groups so each picture has one clear center.",
        "board": {
          "title": "THEA 301 · Lesson 7: Groups and focus",
          "lines": [
            "Focus: where the audience should look right now",
            "Tools: level, contrast, isolation, line of sight",
            "Shapes: triangles, curves, diagonals",
            "Mistakes: the line-up, the cover, the back turned"
          ]
        }
      },
      {
        "say": "Focus is the first question of any picture: who or what should the audience look at? If you cannot answer in one word, the picture is not ready."
      },
      {
        "say": "Say it aloud: \"Right now, the eye should go to the letter.\" Then ask whether every actor, prop and light is helping that, or competing with it."
      },
      {
        "say": "You have four main tools to give focus. Use one or two at a time. If you use all four on one actor, the picture looks forced.",
        "board": {
          "title": "Four tools of focus",
          "lines": [
            "Level: higher or lower than the group",
            "Contrast: still among movement, or moving among still",
            "Isolation: space around one actor",
            "Line of sight: all faces and bodies point to the center"
          ]
        }
      },
      {
        "say": "Take a dinner scene with five people. If all five sit in one row facing the audience, the picture is flat. Directors call it the firing squad."
      },
      {
        "say": "Instead, give the table a shape. Put the host standing at the head, the others in a loose curve turned toward her, so the eye follows their bodies."
      },
      {
        "say": "Triangles are a director's favorite shape. Three points make depth, give each actor a different angle and put the center at one corner.",
        "board": {
          "title": "Shapes that work",
          "lines": [
            "Triangle: three actors at different depths",
            "Curve: a group opening toward the audience",
            "Diagonal: a path from upstage to downstage",
            "Avoid: a straight line facing the house"
          ]
        }
      },
      {
        "check": {
          "ask": "Five actors stand in a straight row facing the audience for a whole scene. Which change helps most?",
          "replies": [
            "Make everyone louder",
            "Break the row into groups at different depths and levels, turned toward the speaker",
            "Put the tallest actor at the end",
            "Add a second row behind them"
          ],
          "right": 1,
          "why": "Groups at different depths and angles give depth and a clear center. Volume does not fix a flat picture, and a second row repeats the problem."
        }
      },
      {
        "say": "Now the other side: giving up focus. A good actor knows when to be still and let someone else have the moment. Teach your cast to give focus."
      },
      {
        "say": "To give focus, an actor turns slightly toward the speaker and stops moving. To take it, she makes a clean move with a reason. A fidget only steals."
      },
      {
        "lab": {
          "title": "See a crowd picture from above",
          "at": 2,
          "intro": "Come up to the gallery with Bea. From here we look down at the stage as a picture. A crowd of six is arranged below. Is the focus clear?",
          "steps": [
            {
              "do": "Look at the first arrangement",
              "see": "Six actors stand in a line along the front edge, all facing out. From above, it is a ruler. Your eye slides along it and finds nothing."
            },
            {
              "do": "Name the problem",
              "ask": "What is the main fault of the picture?",
              "replies": [
                "The costumes clash",
                "No depth, no shape and no center",
                "The stage is too big"
              ],
              "right": 1,
              "why": "A straight line has no depth and no center. Costumes and size are separate matters."
            },
            {
              "do": "Regroup into a triangle",
              "see": "Two actors step upstage and sit on a bench, two stand mid-stage, and the speaker stays downstage center. Now bodies point inward and the eye lands on her."
            },
            {
              "do": "Add one tool of focus",
              "ask": "The speaker must be the clear center. What is the simplest additional tool?",
              "replies": [
                "Everyone fidgets",
                "Let her stand on the low step while the others stay still",
                "Move her off to the side"
              ],
              "right": 1,
              "why": "A small level plus stillness around her uses two tools gently. Fidgeting steals focus and the side is the weakest spot."
            }
          ],
          "record": "In your own words: how did the same six people look different once they had a shape?",
          "after": "Same actors, same stage. The shape did the work."
        }
      },
      {
        "say": "One more habit: check the lines of sight. If the speaker hides behind a lamp or a shoulder, the audience loses her. Walk the seats and look."
      },
      {
        "say": "Three blocking mistakes show up again and again. Learn to spot them from the house, and you will fix most pictures in a minute.",
        "board": {
          "title": "Common blocking mistakes",
          "lines": [
            "The line-up: everyone in a row facing out",
            "The cover: one actor hides another from the house",
            "The back turned: a speaker faces away without reason",
            "The cluster: everyone crowded around one spot"
          ]
        }
      },
      {
        "check": {
          "ask": "An actor stands directly in front of her scene partner, who is speaking. From the house, the speaker is hidden. What is this mistake called?",
          "replies": [
            "A cover",
            "A beat",
            "A callback",
            "A tech cue"
          ],
          "right": 0,
          "why": "A cover hides one actor behind another. The usual fix is a small shift, either one step to the side or a change of level, so both can be seen."
        }
      },
      {
        "say": "To fix a cover, move the actor who is not speaking. The speaker keeps her place and her focus, and the other makes the adjustment."
      },
      {
        "note": {
          "prompt": "Describe a stage picture from a play, a film or a concert that told you exactly where to look. What tool gave the focus?",
          "example": "The singer stood alone in a spotlight while the band was dark. Isolation and light."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Block a three-person scene in words",
          "kind": "write",
          "prompt": "A mother, a son and a neighbor argue over a broken fence. Write four to six sentences blocking the start of the scene: where each stands, who has focus, and which tool gives it.",
          "starter": "They stand in a line and talk.",
          "tests": [
            {
              "name": "4 to 6 sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Places all three characters",
              "uses": "\\bmother\\b[\\s\\S]*\\bson\\b[\\s\\S]*\\bneighbor\\b|\\bneighbor\\b[\\s\\S]*\\bmother\\b[\\s\\S]*\\bson\\b|\\bson\\b[\\s\\S]*\\bmother\\b[\\s\\S]*\\bneighbor\\b",
              "flags": "i"
            },
            {
              "name": "Names a stage area or a direction",
              "uses": "\\b(upstage|downstage|center|left|right|stage|step|bench|gate|fence)\\b",
              "flags": "i"
            },
            {
              "name": "Names a tool of focus",
              "uses": "\\b(focus|level|contrast|still|isolat|line of sight|triangle|turn(s|ed)? toward)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Give each character a place and a reason to be there.",
            "Say who has focus and why: higher level, still while others move, or bodies turned toward them."
          ],
          "solution": "The neighbor stands downstage center at the fence gate, holding the broken board, because the scene begins with her complaint. The mother stands upstage left on the porch step, a level above, with her arms folded. The son sits on the bench stage right and stays still, so the eye goes to the neighbor first. When the mother crosses down to confront her, the mother takes focus by moving while the others stay still. Their bodies turn toward the center, which forms a triangle.",
          "review": "Does each character have a place and a reason to be there? Is there one clear center at each moment, and does the writer name the tool that gives it (level, stillness, line of sight)?",
          "after": "Notice how you answered \"where does the eye go?\" before you wrote a single move."
        }
      }
    ],
    "recap": [
      "Begin every picture by asking where the audience should look.",
      "Four tools give focus: level, contrast, isolation and line of sight. Use one or two.",
      "Triangles and curves give depth. A straight line facing the house is flat.",
      "Check the sight lines from the seats, and teach actors to give and take focus."
    ],
    "words": [
      {
        "term": "focus",
        "means": "the place or person the audience is meant to look at"
      },
      {
        "term": "level",
        "means": "height of an actor above the stage floor"
      },
      {
        "term": "line of sight",
        "means": "the path from a seat to what the audience should see"
      },
      {
        "term": "upstage",
        "means": "the part of the stage farthest from the audience"
      },
      {
        "term": "downstage",
        "means": "the part of the stage nearest the audience"
      }
    ],
    "homework": {
      "deed": "Block a group scene with five coins and a sheet of paper",
      "how": "1. Draw a stage as a rectangle on paper and label the nine areas.\n2. Pick a scene with at least four people (a dinner, a meeting, a party).\n3. Use coins or paper tokens for the actors.\n4. Make three pictures: the start, the middle and the climax. For each, write who has focus and which tool gives it.\n5. Check for a straight line, a cover and a back turned to the audience.\nKeep the three sketches."
    }
  },
  {
    "id": "thea301-8",
    "title": "Fixing a scene that is not working",
    "minutes": 13,
    "goals": [
      "Diagnose a weak scene by asking the right question first",
      "Give a few clear notes in the right order",
      "Plan a rehearsal hour and check whether the fix worked"
    ],
    "steps": [
      {
        "say": "Every director meets a scene that is not working. It drags, or confuses, or nothing feels real. The skill is knowing what is wrong before you fix it.",
        "board": {
          "title": "THEA 301 · Lesson 8: Fixing a scene",
          "lines": [
            "Look first, then ask what you saw",
            "Order: want, clarity, focus, pace, polish",
            "Notes: few, specific, doable",
            "Check: run it again and compare"
          ]
        }
      },
      {
        "say": "The first rule is: do not fix what you have not diagnosed. A director who says \"make it better\" has told the actors nothing and spent their time."
      },
      {
        "say": "Begin with what you see and hear: \"I get bored at the middle,\" or \"I cannot tell who is angry.\" That is data. Your opinion about why comes after."
      },
      {
        "say": "Then use an order of questions. Early problems are often the cause of later ones, so check the foundations before the paint.",
        "board": {
          "title": "The order of questions",
          "lines": [
            "1. Want: does each person want something from the other?",
            "2. Clarity: can the audience follow who and what?",
            "3. Focus: is the eye on the right person?",
            "4. Pace and volume: can we hear and feel the rhythm?",
            "5. Polish: small habits, small gestures"
          ]
        }
      },
      {
        "say": "Say a scene feels flat. Do not start with \"louder.\" Ask what each actor wants and what stands in the way. Often there is no obstacle."
      },
      {
        "check": {
          "ask": "A scene feels flat. The actors know their lines and move well, but nothing seems at stake. Where should the director look first?",
          "replies": [
            "The costumes",
            "What each character wants and what stands in the way",
            "The lighting level",
            "The length of the pauses"
          ],
          "right": 1,
          "why": "A scene with no want or no obstacle has no energy, however well it is spoken and staged. Fix the foundation before the finish."
        }
      },
      {
        "say": "Now the notes themselves. Give a few at a time. An actor who hears eight notes remembers two. Choose the ones that fix the most.",
        "board": {
          "title": "How to give notes",
          "lines": [
            "Three or fewer per actor per run",
            "Say what to do, not what was wrong",
            "Tie each to a want or a picture",
            "Give notes after the run, not during it"
          ]
        }
      },
      {
        "say": "Compare two notes. \"Stop rushing\" says what was wrong. \"Let her answer land before you speak\" says what to do, and the pace follows."
      },
      {
        "say": "Order your notes by importance. Safety comes first, then clarity of the story, then focus and pace, then small polish if time is left."
      },
      {
        "check": {
          "ask": "Which note is the most useful to an actor who talks over her partner's lines?",
          "replies": [
            "You are rude on stage",
            "Wait until you see her thought finish in her eyes, then answer",
            "Try to be more polite",
            "Say it faster to save time"
          ],
          "right": 1,
          "why": "It names an action the actor can do, and the cue pickup follows from it. The others judge her or ask for a mood or a speed."
        }
      },
      {
        "say": "Now plan the time. A rehearsal is not only running a scene. It has a warm-up, runs, notes and time to fix. Count them before you walk in.",
        "board": {
          "title": "A rehearsal hour",
          "lines": [
            "Warm-up: body, voice and focus",
            "Runs: the scene played straight through",
            "Notes: short, right after each run",
            "Fix time: what is left, used on one or two problems"
          ]
        }
      },
      {
        "solve": {
          "title": "Time left to fix",
          "prompt": "A rehearsal is 90 minutes. Warm-up takes 10 minutes. You run the scene 3 times at 12 minutes each, with 6 minutes of notes after each run. How many minutes are left to work on fixes?",
          "answer": 26,
          "unit": "minutes",
          "hints": [
            "Add the time already spent: warm-up, runs and notes.",
            "Runs: 3 × 12 = 36. Notes: 3 × 6 = 18. Warm-up: 10.",
            "90 − (10 + 36 + 18) = ?"
          ],
          "solution": "Runs: 3 × 12 = 36 minutes. Notes: 3 × 6 = 18 minutes. Warm-up: 10 minutes. Total used: 36 + 18 + 10 = 64. 90 − 64 = 26 minutes left to work on fixes.",
          "after": "Twenty-six minutes is not much. That is why you pick two or three problems, not ten."
        }
      },
      {
        "lab": {
          "title": "Diagnose a flat scene",
          "at": 0,
          "intro": "Come to the table. Here are notes from a run of the car scene. The actors are skilled, yet the scene is flat. Let us find out why, in order.",
          "steps": [
            {
              "do": "Read the director's observations",
              "see": "The father speaks his lines clearly. The daughter speaks hers clearly. Both stand still. You notice that you are looking at your watch by the second page."
            },
            {
              "do": "Ask the want question",
              "ask": "You ask the daughter what she wants from him in this scene. She says, \"To get out of the car.\" Is that a strong want?",
              "replies": [
                "Yes, it is the whole scene",
                "It is a start, but she has no reason to stay, so there is no obstacle",
                "It is wrong"
              ],
              "right": 1,
              "why": "Wanting to leave is fine, but if nothing makes her stay there is no tension. Give her a reason: she cannot leave without hearing him."
            },
            {
              "do": "Give one clear note",
              "ask": "Which single note best fixes the missing obstacle?",
              "replies": [
                "\"Be sadder.\"",
                "\"You want to leave, but need him to stop asking; keep checking his face.\"",
                "\"Speak up.\""
              ],
              "right": 1,
              "why": "It adds a second want that fights the first, which creates the obstacle. The others ask for a mood or a volume."
            },
            {
              "do": "Run it again and compare",
              "see": "The daughter glances at his face, starts to speak, stops. The silence between them now has weight. You stop looking at your watch."
            }
          ],
          "record": "In your own words: how did you know the fix worked?",
          "after": "You checked the want first and fixed one thing. That is how a director saves a scene without wasting the cast."
        }
      },
      {
        "say": "Never fix a scene by making an actor copy you. A line reading you give is borrowed, and it breaks when you are not in the room."
      },
      {
        "say": "Fix one problem at a time, and write each note down so you remember what you asked for. A notes log shows you which problems keep returning."
      },
      {
        "say": "Always check the fix. Run the scene again and ask what you asked at the start: do I still look at my watch? If so, the diagnosis was wrong."
      },
      {
        "explain": {
          "ask": "Explain in your own words why you diagnose a scene in order, from want to polish, instead of fixing whatever you notice first.",
          "look": [
            "want",
            "order",
            "foundation",
            "cause",
            "notes"
          ],
          "model": "Problems often have one cause underneath. If the want is missing, volume and pauses will not help. Starting with the foundation saves time and avoids confusing the actors with notes that do not fix anything."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Diagnose before you fix: say what you saw, then look for the cause.",
      "Check in order: want, clarity, focus, pace, polish.",
      "Give three or fewer notes, each telling the actor what to do.",
      "Plan the rehearsal hour, then run the scene again to see whether the fix worked."
    ],
    "words": [
      {
        "term": "diagnosis",
        "means": "finding the cause of a problem before trying to fix it"
      },
      {
        "term": "obstacle",
        "means": "whatever stands in the way of what a character wants"
      },
      {
        "term": "stakes",
        "means": "what a character stands to gain or lose in a scene"
      },
      {
        "term": "pickup",
        "means": "how quickly an actor answers after the last words of a line"
      },
      {
        "term": "run",
        "means": "playing a scene or act straight through"
      }
    ],
    "homework": {
      "deed": "Write a diagnosis and three notes for a scene that drags",
      "how": "1. Watch a short scene from a film or a recorded play, or read one aloud with a friend.\n2. Write what you saw and heard in two sentences, without guessing at causes.\n3. Go through the five questions in order and note the first one that fails.\n4. Write three notes, each telling an actor what to do and tied to a want.\n5. Plan a 60-minute rehearsal on paper with times for warm-up, runs, notes and fixes.\nKeep the page."
    }
  },
  {
    "id": "thea301-9",
    "title": "On the job: the first design meeting and your statement",
    "minutes": 13,
    "goals": [
      "Prepare a director's statement and a design-meeting agenda",
      "Split a production budget by percentages and check rights to the play",
      "Explain a concept to a team in an email they can act on"
    ],
    "steps": [
      {
        "say": "Meet Maple Street Community Players. They want you to direct a ninety-minute comedy in the spring, with volunteer designers. Today: how you start.",
        "board": {
          "title": "THEA 301 · Lesson 9: The first design meeting",
          "lines": [
            "The case: a community theater, a volunteer team",
            "Your documents: statement, agenda, calendar, budget",
            "The first meeting sets the tone for the whole show",
            "Rights first: no plan without permission to perform"
          ]
        }
      },
      {
        "say": "Before any meeting, check the rights. Most published plays are under copyright. To perform one for an audience, you need a license."
      },
      {
        "say": "A license comes from the publisher or its licensing company. It costs money and takes time, so ask before you announce a title."
      },
      {
        "say": "An old play in the public domain, like a Shakespeare comedy, is usually free to perform. Use an old edition: modern ones can carry rights."
      },
      {
        "check": {
          "ask": "A community theater wants to stage a published modern play and sell tickets. What should the director do first?",
          "replies": [
            "Announce the show and ask later",
            "Contact the publisher or its licensing company to get performance rights",
            "Change the title so nobody notices",
            "Copy the script for free from a friend"
          ],
          "right": 1,
          "why": "Performing a copyrighted play for an audience needs a license, and a license can be refused or take weeks. Check before you cast, announce or sell a ticket."
        }
      },
      {
        "say": "Now write your director's statement. It is one page at most, and designers read it first. Keep it short, specific and open to their ideas.",
        "board": {
          "title": "The director's statement",
          "lines": [
            "The play in one sentence, the spine",
            "Your concept, one sentence",
            "The feeling you want the audience to leave with",
            "Two or three questions you want the designers to answer"
          ]
        }
      },
      {
        "say": "Avoid long speeches about art. Designers are busy volunteers. A short, clear page respects their time and gets better ideas back."
      },
      {
        "say": "Then plan the first design meeting with an agenda. Send it two days ahead and keep the meeting to an hour. End with who does what by when.",
        "board": {
          "title": "A design-meeting agenda",
          "lines": [
            "Welcome and introductions, five minutes",
            "The director's statement, ten minutes",
            "Each designer's first thoughts, twenty-five minutes",
            "Budget, calendar and rights, ten minutes",
            "Actions: who, what, by when, ten minutes"
          ]
        }
      },
      {
        "say": "Every meeting should end with actions written down and sent to everyone the same day. \"We will figure it out\" is not an action."
      },
      {
        "say": "The budget comes next, and it is a share, not a guess. Set the total, then divide it by percent before anyone falls in love with an expensive idea.",
        "board": {
          "title": "Splitting the budget",
          "lines": [
            "Total: set by the theater, in dollars",
            "Sets 40%, costumes 25%, lights and sound 20%",
            "Props 10%, and 5% held in reserve",
            "Check: the percentages add to 100"
          ]
        }
      },
      {
        "solve": {
          "title": "The costume budget",
          "prompt": "Maple Street gives the show $2,400. Using the shares on the board, how many dollars go to costumes?",
          "answer": 600,
          "unit": "dollars",
          "hints": [
            "Costumes get 25 percent, which is one quarter.",
            "25 percent of $2,400 is 0.25 × 2,400.",
            "2,400 ÷ 4 = ?"
          ],
          "solution": "25 percent is one quarter. $2,400 ÷ 4 = $600 for costumes. Check the rest: sets $960, lights and sound $480, props $240, reserve $120. Together they make $2,400.",
          "after": "Show the split at the meeting. Designers can then plan their own work to a real number."
        }
      },
      {
        "lab": {
          "title": "Test a concept in light",
          "at": 2,
          "intro": "Come up to the gallery. Bea has three light looks ready for our comedy about a family in a crowded house. Let us see which serves the concept.",
          "steps": [
            {
              "do": "See the first look",
              "see": "A cold, even white wash lights the whole stage. It is clear and flat, like an office. Nothing feels warm or crowded."
            },
            {
              "do": "See the second look",
              "see": "Warm lamps glow from low on the sides, with pools of light on the table and the doorway. The house feels packed and lived in."
            },
            {
              "do": "Choose the look that serves the concept",
              "ask": "The concept is \"a family squeezed into one warm, noisy house.\" Which look serves it?",
              "replies": [
                "The cold white wash",
                "The warm side lamps and pools",
                "Neither, since lighting does not matter"
              ],
              "right": 1,
              "why": "The warm pools match the concept's feeling of closeness. The cold wash fights it, and lighting always matters to the audience's feeling."
            },
            {
              "do": "Ask Bea about safety",
              "ask": "Bea says every lamp on the gallery has a safety cable. Who decides whether a lamp is safely hung?",
              "replies": [
                "The director, by looking at it",
                "The lighting technician or master electrician, who is trained",
                "Any actor nearby"
              ],
              "right": 1,
              "why": "The director leads the vision but does not judge safety work. Trained crew check cables, loads and hanging."
            }
          ],
          "record": "In your own words: how would you describe your concept to Bea so she could choose her lights?",
          "after": "A concept helps a designer say yes or no. That is its whole job."
        }
      },
      {
        "check": {
          "ask": "Your concept is \"a family squeezed into one warm, noisy house.\" A designer proposes a wide, empty, cold set. What is the best director's response?",
          "replies": [
            "Accept it, since designers are always right",
            "Ask how the idea serves the concept, and invite a version that fits",
            "Reject it and give her your own drawing",
            "Say nothing and decide later"
          ],
          "right": 1,
          "why": "You lead the vision and the designers bring ideas. Asking how an idea serves the concept keeps the conversation open and tied to the play."
        }
      },
      {
        "say": "Keep a shared folder, in Google Drive or similar, for the statement, the calendar and the budget. One place means no lost versions."
      },
      {
        "say": "A shared calendar helps too. Put the meeting, the rehearsals and the deadlines on it, and invite the whole team."
      },
      {
        "say": "Leading designers is a conversation. Their ideas, tested against the concept, are often better than the first one you had."
      },
      {
        "note": {
          "prompt": "Write your own one-sentence concept for a play or film you know, then one question you would ask a designer about it.",
          "example": "Concept: a lighthouse that feels like a prison. Question: how could the light show the keeper's fear?"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Email your concept to the designers",
          "kind": "write",
          "prompt": "Write five to seven sentences to your designers: the play's spine, your one-sentence concept, the budget total, and the date and place of the first meeting. Invite their ideas.",
          "starter": "Hi everyone, we are doing a play.",
          "tests": [
            {
              "name": "5 to 7 sentences",
              "sentences": [
                5,
                7
              ]
            },
            {
              "name": "States the spine or what the play is about",
              "uses": "\\b(spine|wants?|tries|about)\\b",
              "flags": "i"
            },
            {
              "name": "States the concept",
              "uses": "\\bconcept\\b",
              "flags": "i"
            },
            {
              "name": "Gives the budget as a number",
              "uses": "\\$\\s?\\d"
            },
            {
              "name": "Gives a meeting time or date",
              "uses": "\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|\\d{1,2}(:\\d\\d)?\\s?(am|pm))\\b",
              "flags": "i"
            },
            {
              "name": "Invites their ideas",
              "uses": "\\b(ideas?|thoughts?|suggest|questions?)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with the play in one sentence, then the concept, then the practical details.",
            "End by asking for their ideas and thanking them for their time."
          ],
          "solution": "Thank you for joining the design team for our spring comedy. The play is about a family that wants a quiet holiday while twelve relatives pile into one small house. My concept is a warm, crowded house where every surface is full, so the set and lights should feel packed and cozy. We have $2,400 for the whole show, and I will share the split at our meeting. Please come on Saturday at 10 am to the theater lobby. I would love your ideas on how your craft can show the crowding, and please send any questions before then.",
          "review": "Is the spine clear in one sentence? Is the concept stated simply? Are the budget and meeting details concrete, and does the writer invite ideas instead of giving orders?",
          "after": "That email is something a volunteer team can act on. Notice that it asks for ideas as well as giving a vision."
        }
      }
    ],
    "recap": [
      "Check performance rights before announcing any play. Old public-domain plays are usually free to perform; check the edition.",
      "A director's statement is a short, open page: spine, concept, feeling and questions for designers.",
      "Send an agenda ahead, end every meeting with written actions, and split the budget by percent.",
      "The concept helps designers choose. Safety decisions belong to trained crew."
    ],
    "words": [
      {
        "term": "performance rights",
        "means": "legal permission to stage a play for an audience"
      },
      {
        "term": "public domain",
        "means": "work no longer under copyright, free to perform"
      },
      {
        "term": "agenda",
        "means": "the list of what a meeting will cover and how long each part takes"
      },
      {
        "term": "action item",
        "means": "a task written down with an owner and a date"
      },
      {
        "term": "reserve",
        "means": "a part of the budget held back for surprises"
      }
    ],
    "homework": {
      "deed": "Write a one-page director's statement and a meeting agenda",
      "how": "1. Choose a play (a public-domain one such as a Shakespeare comedy keeps rights simple).\n2. Write a one-page statement: the spine, a one-sentence concept, the feeling you want, and three questions for designers.\n3. Write an agenda for a one-hour design meeting with times that add to 60 minutes.\n4. Split an imaginary $2,000 budget by percent and check the shares add to 100.\n5. Save the page and send it to a friend for a reaction.",
      "link": "https://www.folger.edu/"
    }
  },
  {
    "id": "thea301-10",
    "title": "On the job: running auditions for a real company",
    "minutes": 13,
    "goals": [
      "Prepare an audition form, sign-up plan and callback notice",
      "Run auditions with fair, safe and legal practice",
      "Write a kind message to an actor who was not cast"
    ],
    "steps": [
      {
        "say": "Maple Street asks you to run auditions, and thirty people sign up. This lesson is about the real paperwork and the real rules around those few hours.",
        "board": {
          "title": "THEA 301 · Lesson 10: Real auditions",
          "lines": [
            "Documents: notice, form, sign-up sheet, cast list",
            "Schedule: slots and rooms worked out in advance",
            "Safe practice: policies, permission, open doors",
            "Words: kind, clear and honest"
          ]
        }
      },
      {
        "say": "Start with the audition form. Each actor fills one in. It is how you learn about conflicts and about what roles they will accept before you choose."
      },
      {
        "say": "A good form is one page. Ask only what you need for the show. Never ask for anything personal that has nothing to do with the work.",
        "board": {
          "title": "The audition form",
          "lines": [
            "Name, email and phone, so you can reach them",
            "Roles the actor wants, and will accept",
            "Conflicts with the rehearsal and show dates",
            "Prior experience, optional, and one line only"
          ]
        }
      },
      {
        "say": "Left off: weight, health, relationships. Ask age only for a youth cast, with a guardian's contact. Ask about a skill, not the person."
      },
      {
        "say": "Next, the sign-up. Online forms and shared spreadsheets such as Google Sheets work well. Offer slots in a fixed length, and let actors pick one."
      },
      {
        "say": "Keep the forms in a private folder until the show ends. If someone asks why they were not cast, your notes are your honest answer."
      },
      {
        "say": "Send each actor a confirmation with the date, the place and what to prepare. Add a reminder the day before. Fewer people will be lost."
      },
      {
        "say": "Leave a few open slots for people who are late to decide. Rigid schedules lose good actors for no good reason."
      },
      {
        "solve": {
          "title": "The audition schedule",
          "prompt": "Thirty actors sign up, each for a 6-minute slot. You will use two audition rooms at the same time, half the actors in each. How many minutes will the auditions take in all?",
          "answer": 90,
          "unit": "minutes",
          "hints": [
            "Each room sees half of the thirty actors.",
            "30 ÷ 2 = 15 actors per room, 6 minutes each.",
            "15 × 6 = ?"
          ],
          "solution": "Two rooms means 30 ÷ 2 = 15 actors in each. 15 × 6 = 90 minutes. Add a short break and some slack, so book two hours.",
          "after": "Two rooms need two people you trust to judge. Agree on the criteria before the doors open."
        }
      },
      {
        "say": "Safe practice matters most with new or young actors. Many organizations have a written safe-space policy. Learn yours and follow it every time.",
        "board": {
          "title": "Safe practice at auditions",
          "lines": [
            "Keep the door open or have two adults in the room",
            "No private, late-night or off-site auditions",
            "Under 18: get a parent or guardian's permission",
            "Nothing physical unless the role needs it and the actor consents"
          ]
        }
      },
      {
        "check": {
          "ask": "A director wants to audition a student actor alone in a closed room after hours. What is the right choice?",
          "replies": [
            "Go ahead, since it is faster",
            "Audition in an open space with another adult present, in normal hours",
            "Ask the student to keep it a secret",
            "Do it by text message"
          ],
          "right": 1,
          "why": "Open doors and a second adult protect actors and the director. Private, late or secret auditions are against standard safe practice and most organization policies."
        }
      },
      {
        "say": "On a union production, such as one under Actors' Equity Association rules in the U.S., the union sets hours and breaks. Ask the producer first."
      },
      {
        "check": {
          "ask": "Why does an audition form ask about conflicts with the rehearsal dates?",
          "replies": [
            "To rule out actors with busy lives",
            "So you can plan around them or know about them before casting",
            "To make the form look official",
            "Because actors enjoy long forms"
          ],
          "right": 1,
          "why": "Conflicts affect the rehearsal plan and your casting choices. Knowing them early lets you plan fairly. You are not ruling people out for being busy."
        }
      },
      {
        "say": "When results are ready, post the cast list as promised. Email each person who auditioned, not only those cast. Silence feels worse than a no."
      },
      {
        "say": "A message to someone not cast should be short and kind. Thank them, say something true and specific, and tell them how to join the next project.",
        "board": {
          "title": "The \"not cast\" message",
          "lines": [
            "Thank them for the time and work",
            "Say one true, specific, kind thing",
            "Do not promise future roles you cannot give",
            "Say how they can still be part of it"
          ]
        }
      },
      {
        "note": {
          "prompt": "Think of a time you did not get something you wanted. What message would have helped you? Write two sentences you would send.",
          "example": "Thank you for trying out. Your timing in the second scene made the room laugh. Please try again next season."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Write the \"not cast\" email",
          "kind": "write",
          "prompt": "Write four to six sentences to an actor who was not cast. Thank her, say one specific true thing, and tell her how she can stay involved.",
          "starter": "You did not get the part.",
          "tests": [
            {
              "name": "4 to 6 sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Thanks her",
              "uses": "\\bthank",
              "flags": "i"
            },
            {
              "name": "Says something specific and kind",
              "uses": "\\b(your|you)\\b[^.!?]*\\b(reading|scene|laugh|timing|choice|listening|energy|moment|voice)\\b",
              "flags": "i"
            },
            {
              "name": "Invites her to stay involved",
              "uses": "\\b(crew|next|again|future|backstage|audience|volunteer|understudy|join)\\b",
              "flags": "i"
            },
            {
              "name": "Does not insult her",
              "lacks": "\\b(bad|terrible|awful|untalented|not good enough)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Open with thanks, then name one real thing you noticed in her audition.",
            "Close by naming a way to stay involved: crew, the next audition or coming to the show."
          ],
          "solution": "Thank you for auditioning for our spring comedy. We had many strong readings, and the choice was hard. Your timing in the kitchen scene made the whole room laugh, and I will remember it. We were not able to offer you a role this time. I would love for you to audition again next season, and we always need backstage help if you want to be part of this show.",
          "review": "Is it kind and honest, with no false promise? Does it name one true specific thing? Does it give her a real way to stay involved?",
          "after": "A good no keeps a person in your theater community. That is worth the extra two minutes."
        }
      }
    ],
    "recap": [
      "Use a one-page form that asks only what the show needs, and nothing personal that the show does not need.",
      "Plan the schedule by multiplying slots by actors, divided across rooms.",
      "Follow safe practice: open doors, a second adult, parent permission under 18, consent.",
      "Tell everyone who auditioned the result, and make a no thankful and specific."
    ],
    "words": [
      {
        "term": "audition form",
        "means": "a page each actor fills in with contact details, roles wanted and conflicts"
      },
      {
        "term": "safe-space policy",
        "means": "an organization's written rules for keeping everyone safe"
      },
      {
        "term": "slot",
        "means": "a fixed block of time reserved for one actor"
      },
      {
        "term": "guardian",
        "means": "a parent or other adult responsible for a person under 18"
      },
      {
        "term": "union production",
        "means": "a show run under the rules of an actors' union"
      }
    ],
    "homework": {
      "deed": "Make an audition form, a schedule and a \"not cast\" message",
      "how": "1. Choose a play and write a one-page audition form for it: contact details, roles, conflicts, one line of experience.\n2. Plan a schedule for 24 actors at 6 minutes each in one room, then in two rooms. Write both totals.\n3. Write five rules of safe practice for your auditions.\n4. Write a four-sentence \"not cast\" message.\nKeep it all in one file.",
      "link": "https://actorsequity.org/"
    }
  },
  {
    "id": "thea301-11",
    "title": "On the job: running rehearsals, reports and hard moments",
    "minutes": 13,
    "goals": [
      "Write a rehearsal report the whole team can use",
      "Handle lateness and conflict privately, with clear expectations",
      "Keep rehearsals safe, and report any injury"
    ],
    "steps": [
      {
        "say": "Three weeks in, Maple Street's show has problems that are not acting: an actor is late, a prop is risky, and nobody knows what happened last night.",
        "board": {
          "title": "THEA 301 · Lesson 11: Rehearsal as a leader",
          "lines": [
            "The rehearsal report: what happened, what is next",
            "People problems: private, specific, written",
            "Safety: stop, fix, report",
            "Your stage manager is your partner"
          ]
        }
      },
      {
        "say": "Begin with the stage manager. In many theaters, they run the logistics: the sign-in, the calls and the timing. You lead the work; they run the room."
      },
      {
        "say": "After every rehearsal, the stage manager writes the rehearsal report and emails it to the team. You give the notes. It is the show's memory."
      },
      {
        "say": "A good rehearsal report fits on one page, and everyone on the team can find their part in it. Send it the same night, while it is fresh.",
        "board": {
          "title": "The rehearsal report",
          "lines": [
            "Date, place, start and end times, who was called",
            "What was worked: scenes, pages, what was run",
            "Notes by department: set, props, lights, sound, costumes",
            "Questions that need an answer, and from whom",
            "Next rehearsal: date, time, what will be worked"
          ]
        }
      },
      {
        "say": "Why departments? The prop master reads only the props notes. The costume designer reads only costumes. Clear headings save everyone's time."
      },
      {
        "say": "Keep the tone neutral. \"Lamp over table is dim in beat two\" helps. \"Lights were sloppy\" blames, and people stop reading."
      },
      {
        "lab": {
          "title": "Write the report with Marcus",
          "at": 1,
          "intro": "Come to the wings. Marcus has the sign-in sheet from tonight and a laptop. We will build tonight's rehearsal report together.",
          "steps": [
            {
              "do": "Read the sign-in sheet",
              "see": "Eleven of twelve actors signed in. One signed in fifteen minutes after the call. Marcus has a small note: \"Sofia, 7:15 for a 7:00 call.\""
            },
            {
              "do": "Write the factual header",
              "ask": "Which line belongs in the header of the report?",
              "replies": [
                "Tonight went badly because of Sofia",
                "Tuesday, March 4, 7:00 to 10:00 PM, stage; called: all actors, scenes 1 to 3",
                "Everyone worked hard"
              ],
              "right": 1,
              "why": "The header states the facts: date, time, place and who was called. Blame and praise belong elsewhere, if anywhere."
            },
            {
              "do": "Add a props note",
              "ask": "The prop knife in scene 3 has a metal tip. Which note do you write?",
              "replies": [
                "\"Knife looks great.\"",
                "\"Props: replace the metal-tipped knife with a rubber one; do not use it.\"",
                "\"Be careful with the knife.\""
              ],
              "right": 1,
              "why": "A clear action, an owner and a deadline fix a safety problem. A vague warning leaves a risk on the stage."
            },
            {
              "do": "Write the next call",
              "see": "Marcus types: \"Next rehearsal: Thursday, March 6, 7:00 PM. Work scenes 4 to 6. Props: new knife by then.\" He presses send before leaving."
            }
          ],
          "record": "In your own words: why is a short factual report better than a long one full of opinions?",
          "after": "The report is a memory, a promise and a to-do list on one page."
        }
      },
      {
        "say": "Rehearsal also brings people problems. Most are small and fixable early, and the worst ones come from waiting."
      },
      {
        "say": "Now the late actor. First, never call anyone out in front of the cast. Embarrassment ends cooperation. Speak privately, soon, and about facts."
      },
      {
        "say": "Use a simple structure for a hard talk. Say what you saw, say why it matters to the show, ask what is going on, and agree on what happens next.",
        "board": {
          "title": "A private conversation",
          "lines": [
            "What happened: \"You arrived 15 minutes late three times\"",
            "Why it matters: \"The scene cannot start without you\"",
            "Ask: \"What is getting in the way?\"",
            "Agree: a clear expectation and a date to check"
          ]
        }
      },
      {
        "check": {
          "ask": "An actor has been late three times this month. What should the director do first?",
          "replies": [
            "Announce it in front of the whole cast",
            "Speak privately and specifically, ask what is going on, and agree what happens next",
            "Remove her from the show without a word",
            "Ignore it and hope it improves"
          ],
          "right": 1,
          "why": "A private talk about facts keeps her dignity and often solves the problem. Public shaming or silence makes things worse, and a surprise removal is unfair."
        }
      },
      {
        "say": "Write down what you agreed, with the date, and keep it. Shared expectations are fairer to everyone, and a record helps if the problem returns."
      },
      {
        "say": "Most lateness is not rudeness. A bus schedule, a job or a family problem often sits behind it, and a calm question finds out which."
      },
      {
        "say": "Safety is a different rule, and it comes first. If something is unsafe, stop the rehearsal now. A show can lose a minute, but not an actor.",
        "board": {
          "title": "Safety: stop, fix, report",
          "lines": [
            "Stop: the rehearsal, at once, not at the break",
            "Fix: take the item out of use until it is repaired",
            "Report: tell the technical director or manager",
            "Record: write what happened and what you did"
          ]
        }
      },
      {
        "check": {
          "ask": "A ladder on stage has a cracked rung, and the actors are about to use it. What is the right response?",
          "replies": [
            "Tell actors to be careful",
            "Stop the rehearsal, take the ladder out of use, and tell the technical director or manager",
            "Finish the scene first",
            "Fix it yourself with tape"
          ],
          "right": 1,
          "why": "Unsafe equipment comes out of use at once, and the person responsible is told. Warnings and quick repairs leave the risk in place."
        }
      },
      {
        "say": "If anyone is hurt, help first, and call emergency services if it is serious. Then write an incident report: date, what happened, who saw it."
      },
      {
        "note": {
          "prompt": "What is one thing a stage manager would want in a report that a director might forget? Write two sentences.",
          "example": "The start and end times, because the next rehearsal plan depends on them."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Write a rehearsal report",
          "kind": "write",
          "prompt": "Write five to eight sentences as a rehearsal report: the date and time, what was worked, a note for at least two departments, and the next call.",
          "starter": "We rehearsed and it went fine.",
          "tests": [
            {
              "name": "5 to 8 sentences",
              "sentences": [
                5,
                8
              ]
            },
            {
              "name": "Gives a date or time",
              "uses": "\\b(\\d{1,2}(:\\d\\d)?\\s?(am|pm)|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b",
              "flags": "i"
            },
            {
              "name": "Says what was worked (scenes, pages, act)",
              "uses": "\\b(scenes?|pages?|act|run)\\b",
              "flags": "i"
            },
            {
              "name": "Gives notes for at least two departments",
              "count": "\\b(props?|lights?|lighting|sound|costumes?|set|scenery)\\b",
              "min": 2,
              "flags": "i"
            },
            {
              "name": "Gives the next call",
              "uses": "\\bnext (rehearsal|call)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with facts: date, time, place and what was worked.",
            "Then give a note for two departments, and end with \"Next rehearsal: ...\" and what will be worked."
          ],
          "solution": "Rehearsal report for Tuesday, March 4, 7:00 to 10:00 PM on the stage. We worked scenes 1 to 3 and ran scene 2 twice. Props: replace the metal-tipped knife in scene 3 with a rubber one before Thursday. Lights: the lamp over the kitchen table is too dim for the second beat and needs a brighter setting. Costumes: please send the final measurements for the two sisters by Friday. Next rehearsal: Thursday, March 6, 7:00 PM, to work scenes 4 to 6.",
          "review": "Is it factual and short, with times, scenes and next steps? Does each note name an owner or department and a clear action? Does it avoid blame?",
          "after": "Anyone can read that report and know what to do. That is the whole point."
        }
      }
    ],
    "recap": [
      "A rehearsal report is one page: facts, what was worked, notes by department, questions and the next call.",
      "For a hard talk, speak privately and specifically, ask what is wrong, and agree on what happens next.",
      "Safety rule: stop, fix, report. Take unsafe equipment out of use immediately.",
      "If anyone is hurt, help first and then write an incident report."
    ],
    "words": [
      {
        "term": "rehearsal report",
        "means": "a page sent after each rehearsal listing what was done and what comes next"
      },
      {
        "term": "call",
        "means": "the time an actor or crew member must be at rehearsal"
      },
      {
        "term": "sign-in sheet",
        "means": "a list actors sign when they arrive, showing who came and when"
      },
      {
        "term": "incident report",
        "means": "a written record of an accident or injury"
      },
      {
        "term": "department",
        "means": "a group on a show with one craft, such as lights or costumes"
      }
    ],
    "homework": {
      "deed": "Write a rehearsal report and a script for a hard talk",
      "how": "1. Invent a rehearsal of a short play: date, times, scenes worked.\n2. Write a one-page report with a header, what was worked, notes for three departments, and the next call.\n3. Write a short script for a private talk with an actor who is late, using the four steps from class.\n4. List three safety hazards you would check in a rehearsal room.\nKeep the page."
    }
  },
  {
    "id": "thea301-12",
    "title": "On the job: leading any team, from a stage to a store",
    "minutes": 14,
    "goals": [
      "Turn directing tools into plans, feedback and delegation at work",
      "Give specific, kind feedback and hand tasks off clearly",
      "Write a short plan email a manager can approve"
    ],
    "steps": [
      {
        "say": "Directing teaches skills that any workplace needs. Say you are a new shift lead at a café, asked to train three hires in two weeks.",
        "board": {
          "title": "THEA 301 · Lesson 12: Leading a team",
          "lines": [
            "The case: a shift lead with three new hires",
            "Directing tools carry over to any team",
            "Documents: a one-page plan, a checklist, a feedback note",
            "Result: an email a manager can say yes to"
          ]
        }
      },
      {
        "say": "Start with your spine. A director names what the show is about. A lead names one goal: three new hires ready to run a shift in two weeks."
      },
      {
        "say": "Then your concept, the guiding idea. For example: \"Learn by doing, with a coach beside you.\" That idea shapes every training decision you make."
      },
      {
        "say": "Next, plan. Casting becomes matching people to tasks by strengths and availability. Rehearsal becomes practice. A run sheet becomes a checklist.",
        "board": {
          "title": "Directing tools at work",
          "lines": [
            "Spine becomes the team goal in one sentence",
            "Casting becomes matching tasks to people and times",
            "Rehearsal becomes practice with feedback",
            "Run sheet becomes a checklist for each shift"
          ]
        }
      },
      {
        "check": {
          "ask": "In a workplace, which is the closest match to a director's spine?",
          "replies": [
            "A list of everyone's names",
            "The one-sentence goal the whole team is working toward",
            "The color of the uniform",
            "The weekly schedule"
          ],
          "right": 1,
          "why": "The spine says what the whole effort is for, and every task should serve it. A name list, a uniform or a schedule supports the work but does not state its purpose."
        }
      },
      {
        "say": "Then the schedule. Match each person to a time when you are both free, and put the practice on a calendar, not just in your head."
      },
      {
        "say": "Now the numbers. You can train two people at a time, and each person needs six hours of side-by-side practice. Your own time is what you must count."
      },
      {
        "solve": {
          "title": "Your training hours",
          "prompt": "Three new hires each need 6 hours of practice with you. You can train two people at once. How many hours of your time does it take?",
          "answer": 12,
          "unit": "hours",
          "hints": [
            "Three people in groups of two make two groups.",
            "One group of two, then one group of one: two sessions.",
            "2 sessions × 6 hours = ?"
          ],
          "solution": "Three people in groups of at most two need 2 sessions. Each session takes 6 hours of your time. 2 × 6 = 12 hours.",
          "after": "Put the 12 hours in your plan, and show your manager where they fall in the schedule."
        }
      },
      {
        "say": "A plan is one page. It lets your manager see the goal, the steps, who does what and by when, and what you need from her.",
        "board": {
          "title": "A one-page plan",
          "lines": [
            "Goal in one sentence",
            "Steps with dates, in order",
            "Owner for each step, you or someone else",
            "Risks and what you need from your manager"
          ]
        }
      },
      {
        "say": "Delegating is a skill. The stage manager runs the show from the wings because you trust her. Hand off a task with goal, deadline and limits."
      },
      {
        "say": "Check in, but do not hover. A short check at the halfway point lets you help early without taking the job back."
      },
      {
        "say": "Do not hand off a task as a vague hope. \"Can someone clean up?\" gets nothing. \"Maria, please restock the lids by 3:00\" gets a result."
      },
      {
        "say": "Feedback is your notes, outside the theater. Use the same shape: specific, doable and tied to the goal, and given soon, in private for anything hard.",
        "board": {
          "title": "Giving feedback at work",
          "lines": [
            "Say what you saw, not what you think of the person",
            "Say what to do next time",
            "Tie it to the goal: \"so customers wait less\"",
            "Praise what worked, specifically and truthfully"
          ]
        }
      },
      {
        "check": {
          "ask": "A new hire keeps forgetting to wipe the counter. Which feedback is best?",
          "replies": [
            "You are lazy",
            "Between orders, wipe the counter; it keeps the line moving and keeps customers happy",
            "Why can you never remember?",
            "Never mind, I will do it myself"
          ],
          "right": 1,
          "why": "It says what to do, when and why, tied to the goal. Labels and sarcasm attack the person, and taking over teaches nothing."
        }
      },
      {
        "say": "Last, the retrospective, a post-mortem by another name. After two weeks, ask what worked, what did not, and what to change next time."
      },
      {
        "check": {
          "ask": "At the end of the training, you ask the new hires what worked and what to change. This step is most like which part of a production?",
          "replies": [
            "Casting",
            "The post-show review of what to keep and change",
            "Opening night",
            "Blocking"
          ],
          "right": 1,
          "why": "Looking back to keep what worked and change what did not is the post-mortem. It makes the next project better."
        }
      },
      {
        "note": {
          "prompt": "Think of a team you belong to. Which directing tool (spine, notes, rehearsal, run sheet, post-mortem) would help it most? Write two sentences.",
          "example": "Our study group needs a spine: one goal for the semester. Then every meeting could serve it."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Email your plan to a manager",
          "kind": "write",
          "prompt": "Write five to seven sentences to your manager: the goal, the main steps with dates, who does what, and one thing you need from her.",
          "starter": "I will train the new people.",
          "tests": [
            {
              "name": "5 to 7 sentences",
              "sentences": [
                5,
                7
              ]
            },
            {
              "name": "States the goal",
              "uses": "\\bgoal\\b",
              "flags": "i"
            },
            {
              "name": "Gives dates or days",
              "uses": "\\b(monday|tuesday|wednesday|thursday|friday|week|day \\d|by [a-z]+day|\\d{1,2}(st|nd|rd|th)?)\\b",
              "flags": "i"
            },
            {
              "name": "Says who does what",
              "uses": "\\b(I will|I'll|will train|will shadow|each hire|they will)\\b",
              "flags": "i"
            },
            {
              "name": "Asks for something",
              "uses": "\\b(please|could you|need|ask|approve|would you)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Open with the goal in one sentence, then give the steps in order with days.",
            "Close with what you need from her, such as approval of the schedule."
          ],
          "solution": "My goal is to have all three new hires running a shift on their own within two weeks. In week one I will train two of them together on Monday for 6 hours, and the third on Tuesday for 6 hours. In week two each hire will work a shift beside me, and I will give written feedback after each one. I will keep a simple checklist of the skills we cover and share it with you on Friday. I will ask the team on the last day what worked and what to change. Could you please approve the schedule by Friday so I can book the shifts?",
          "review": "Is the goal one clear sentence? Are the steps dated and owned? Does it ask for a specific decision, and is it short enough for a busy manager to read?",
          "after": "That is a plan a manager can approve in two minutes. You learned it from a theater."
        }
      }
    ],
    "recap": [
      "Directing tools carry over: spine becomes the team goal, rehearsal becomes practice, run sheets become checklists.",
      "A plan is one page: goal, dated steps, owners, risks and what you need.",
      "Delegate with a goal, a deadline and limits. Feedback is specific, doable and tied to the goal.",
      "Close each project with a retrospective: what worked, what to change."
    ],
    "words": [
      {
        "term": "delegate",
        "means": "to hand a task to someone else, with its goal and deadline"
      },
      {
        "term": "feedback",
        "means": "specific information given to help someone do better"
      },
      {
        "term": "retrospective",
        "means": "a team review of what worked and what to change after a project"
      },
      {
        "term": "checklist",
        "means": "a list of steps to check off, so nothing is forgotten"
      },
      {
        "term": "shift lead",
        "means": "a worker who guides a small team during a work shift"
      }
    ],
    "homework": {
      "deed": "Write a one-page plan for a real group task and share it",
      "how": "1. Pick a real group task: a class project, a club event, a family trip, or a shift at work.\n2. Write the goal in one sentence.\n3. List five steps with dates and who does each.\n4. Write a feedback note for one real person, using the rule from class: specific, doable and tied to the goal.\n5. Send the plan to someone involved and ask for one change.\nKeep the page and any reply."
    }
  },
  {
    "id": "thea301-13",
    "title": "Your project: plan a ten-minute scene",
    "minutes": 13,
    "goals": [
      "Choose a scene small enough to finish, and secure the rights and a space",
      "Turn your analysis into a one-page project plan",
      "Work backward from a showing date to a rehearsal calendar"
    ],
    "steps": [
      {
        "say": "This is your capstone. In four lessons you will direct a real ten-minute scene with friends, show it, and keep the proof. Today you plan it.",
        "board": {
          "title": "THEA 301 · Lesson 13: Plan the project",
          "lines": [
            "The project: direct a ten-minute scene, show it live",
            "Small on purpose: two or three actors, one room",
            "Today: choose, analyze, plan, schedule",
            "Homework each lesson is that step, done in real life"
          ]
        }
      },
      {
        "say": "Start small: two or three actors, a three-to-ten-minute scene, one room, three to ten viewers. A finished small project beats a big unfinished one."
      },
      {
        "say": "Choose the script. You may use a scene from a public-domain play, such as Shakespeare or an older play, or a short scene you wrote in Playwriting."
      },
      {
        "say": "Do not pick a published modern scene without permission. Rights apply to a showing for others, even a small one, if you invite people."
      },
      {
        "check": {
          "ask": "You want to direct a scene from a modern published play for friends in your living room. What is the safest plan?",
          "replies": [
            "Use it and say nothing",
            "Choose a public-domain or your own scene, or ask the publisher about rights first",
            "Change the names and call it yours",
            "Charge for tickets to cover costs"
          ],
          "right": 1,
          "why": "Public-domain or original scenes remove the rights problem. Renaming characters does not make a copyrighted scene yours, and tickets make a permission question bigger."
        }
      },
      {
        "say": "Cut if you must. A long scene can lose its middle. Keep the spine and the turning point, and tell your actors the cut before the first rehearsal."
      },
      {
        "say": "Now analyze it with your earlier tools. Read three times, list the given circumstances, find the spine, score the beats, mark the turning point."
      },
      {
        "say": "Next, write your one-page project plan. It is a version of the director's statement, with logistics added. You will use it all month.",
        "board": {
          "title": "The one-page project plan",
          "lines": [
            "The scene: title, length, where it comes from",
            "The spine and a one-sentence concept",
            "The cast needed, and the space and audience",
            "The calendar: rehearsals and the showing date",
            "Risks: a conflict, a missing prop, a weather problem"
          ]
        }
      },
      {
        "say": "Here is what each part of the plan must answer before you invite anyone. If you can answer all five in a sentence, you are ready.",
        "board": {
          "title": "Five questions before you invite",
          "lines": [
            "What scene, and how long?",
            "May I use it, and may I use the space?",
            "Who will act, and for how many hours?",
            "When is the showing, and who is the audience?",
            "What could go wrong, and what is my plan?"
          ]
        }
      },
      {
        "say": "Think about the audience too. Three to ten people is enough. Invite them early, and tell them it is a short scene and roughly when it ends."
      },
      {
        "say": "Pick a space you may use. A living room, a library meeting room or a dorm lounge all work. Ask permission from whoever owns it, and ask early."
      },
      {
        "say": "Then count the people you need. Casting here means asking friends or classmates. Still be fair, clear and kind: no one owes you a yes."
      },
      {
        "check": {
          "ask": "Which of these is the best size for your first directing project?",
          "replies": [
            "A full two-hour play with a cast of twenty",
            "A ten-minute scene with two or three actors in one room",
            "A musical with a live band",
            "A scene with no rehearsal at all"
          ],
          "right": 1,
          "why": "A small project you can finish teaches the whole process: plan, cast, rehearse and show. A large one often stalls, and a scene with no rehearsal teaches nothing."
        }
      },
      {
        "say": "Finally, work backward. Choose the showing date first, then place four rehearsals before it, with days between them so everyone can rest.",
        "board": {
          "title": "Working backward",
          "lines": [
            "Showing date: fixed first",
            "Last rehearsal: one or two days before",
            "Four rehearsals, about 75 to 90 minutes each",
            "Share the calendar and ask for conflicts early"
          ]
        }
      },
      {
        "solve": {
          "title": "The total rehearsal time",
          "prompt": "You plan 4 rehearsals of 90 minutes each. Each actor attends all four. How many hours does each actor give to rehearsals?",
          "answer": 6,
          "unit": "hours",
          "hints": [
            "First find the total minutes: 4 × 90.",
            "4 × 90 = 360 minutes.",
            "360 ÷ 60 = ?"
          ],
          "solution": "4 rehearsals × 90 minutes = 360 minutes. 360 ÷ 60 = 6 hours. Tell your actors the total up front so they can say yes or no with their eyes open.",
          "after": "Six hours is a fair ask of a friend. Say it plainly in your invitation."
        }
      },
      {
        "lab": {
          "title": "Plan the calendar at the table",
          "at": 0,
          "intro": "Come to the table. A wall calendar is laid out with the showing date circled in red, four weeks away. Let us plan backward from it.",
          "steps": [
            {
              "do": "Mark the showing date",
              "see": "You circle Saturday, four weeks away, at 7:00 PM. A neat red ring makes the whole project feel real."
            },
            {
              "do": "Place the last rehearsal",
              "ask": "Where does the last rehearsal belong?",
              "replies": [
                "The morning of the showing",
                "One or two days before the showing",
                "Two weeks before the showing"
              ],
              "right": 1,
              "why": "A day or two before leaves time to fix a last problem and lets people rest. The same morning is rushed, and two weeks early the scene goes cold."
            },
            {
              "do": "Place the other three rehearsals",
              "see": "You spread them out: week one, week two, week three and the last one two days before. Each has an aim written beside it: read, block, work, run."
            },
            {
              "do": "Find the conflict risk",
              "ask": "One actor works Thursday nights. What is the best step?",
              "replies": [
                "Hold rehearsals on Thursdays and hope",
                "Ask all actors for conflicts now and set the days around them",
                "Cast someone else without asking"
              ],
              "right": 1,
              "why": "Asking early lets you choose days that work for everyone. Ignoring a known conflict and a silent swap both cost trust."
            }
          ],
          "record": "In your own words: why do you fix the showing date before the rehearsals?",
          "after": "A date on the wall turns a hope into a project."
        }
      },
      {
        "note": {
          "prompt": "Write the scene you want to direct, the space you will ask to use, and the two or three people you might invite.",
          "example": "Scene: the balcony scene, cut to ten minutes. Space: the library meeting room. People: Dana and Marcus."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Write your project plan summary",
          "kind": "write",
          "prompt": "Write five to seven sentences: your scene and its length, the spine, a one-sentence concept, who you will ask to act, where you will show it, and the showing date.",
          "starter": "I will direct a play with my friends.",
          "tests": [
            {
              "name": "5 to 7 sentences",
              "sentences": [
                5,
                7
              ]
            },
            {
              "name": "Names the scene and its length in minutes",
              "uses": "\\b\\d+[- ]?minutes?\\b|\\b(ten|five|seven|eight|nine)[- ]minute\\b",
              "flags": "i"
            },
            {
              "name": "States the spine",
              "uses": "\\b(spine|wants?|tries|fights|against)\\b",
              "flags": "i"
            },
            {
              "name": "States a concept",
              "uses": "\\bconcept\\b",
              "flags": "i"
            },
            {
              "name": "Names a space or audience",
              "uses": "\\b(room|library|lounge|living room|hall|audience|guests|friends)\\b",
              "flags": "i"
            },
            {
              "name": "Gives a showing date",
              "uses": "\\b(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\\d{1,2}/\\d{1,2})\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Begin with the scene: its title, where it comes from and how long it runs.",
            "Then give the spine and concept, and end with the cast, the space and the showing date."
          ],
          "solution": "I will direct a ten-minute scene from a Shakespeare comedy, cut down for two actors. The spine is that a proud young woman fights to hide that she loves the man she mocks. My concept is a library after closing, where whispers are everywhere and nobody wants to be overheard. I will ask two classmates to act, and I will tell them the total rehearsal time of six hours. We will rehearse in the library meeting room if the librarian agrees. The showing is on Saturday, April 12, for about eight friends.",
          "review": "Is the scene small and specific? Are the spine and concept clear and linked? Are the space, the cast and the date all named, so someone else could read the plan and begin?",
          "after": "This one page is your compass for the next three weeks. Keep it where you can see it."
        }
      }
    ],
    "recap": [
      "Start small: two or three actors, a ten-minute scene, one room, a small audience.",
      "Use a public-domain or original scene, and check rights before you invite anyone.",
      "Your plan is one page: scene, spine, concept, cast, space, calendar and risks.",
      "Fix the showing date first, then place four rehearsals backward from it."
    ],
    "words": [
      {
        "term": "capstone",
        "means": "a final project that uses everything learned in a course"
      },
      {
        "term": "project plan",
        "means": "a short document with the goal, steps, people and dates"
      },
      {
        "term": "showing",
        "means": "a small, informal performance for an invited audience"
      },
      {
        "term": "public domain",
        "means": "work free to use because its copyright has ended"
      },
      {
        "term": "scope",
        "means": "how much a project tries to do"
      }
    ],
    "homework": {
      "deed": "Choose a scene, write the one-page plan and set the date",
      "how": "1. Choose a public-domain or original scene of three to ten minutes (Project Gutenberg and the Folger site have free plays).\n2. Read it three times; write its circumstances, spine, beats and turning point.\n3. Write the one-page plan from class: scene, spine, concept, cast, space, risks.\n4. Pick a showing date about four weeks away and place four rehearsals backward from it.\n5. Ask whoever controls your space for permission, and ask two or three people if they might act.\nKeep the plan and the calendar.",
      "link": "https://www.gutenberg.org/"
    }
  },
  {
    "id": "thea301-14",
    "title": "Your project: cast, read, block and rehearse",
    "minutes": 14,
    "goals": [
      "Invite volunteers clearly and fairly, with an easy way to say no",
      "Run a table read and a blocking rehearsal from a written agenda",
      "Mark blocking on your script and report each rehearsal"
    ],
    "steps": [
      {
        "say": "Plan done, now you do. This lesson covers asking people to join, the table read and the blocking. Keep your plan beside you.",
        "board": {
          "title": "THEA 301 · Lesson 14: Do the project",
          "lines": [
            "Invite: clear ask, honest time, easy no",
            "Rehearsal 1: table read and beats",
            "Rehearsal 2: blocking and notation",
            "After each: a short report to the cast"
          ]
        }
      },
      {
        "say": "Begin with the invitation. A good ask names the scene, the total hours, the dates, the place and the showing, and says plainly that no is fine."
      },
      {
        "say": "Say who the audience is and how long the scene runs. People agree more easily to something they can picture from start to end."
      },
      {
        "say": "Friends say yes to be nice, then drop out. A clear, honest ask with an easy no gets you people who really can come."
      },
      {
        "solve": {
          "title": "The rehearsal agenda",
          "prompt": "A rehearsal is 90 minutes. You plan 10 minutes of warm-up, 20 of reading the scene aloud, 35 of blocking and 10 of notes. How many minutes are left for a run-through?",
          "answer": 15,
          "unit": "minutes",
          "hints": [
            "Add the planned parts first.",
            "10 + 20 + 35 + 10 = 75 minutes.",
            "90 − 75 = ?"
          ],
          "solution": "The planned parts add to 10 + 20 + 35 + 10 = 75 minutes. 90 − 75 = 15 minutes. That fits one run of a ten-minute scene with a little room.",
          "after": "Write the timings on your agenda. A rehearsal with times runs better than one without."
        }
      },
      {
        "say": "The table read comes first. Sit together and read the scene aloud. Stop only for questions. Then talk about the wants and the beats you scored.",
        "board": {
          "title": "The table read",
          "lines": [
            "Read the whole scene aloud, seated, without stopping",
            "Share your spine and your concept in two sentences",
            "Ask each actor what her character wants",
            "Agree on the beats, then mark them in all scripts"
          ]
        }
      },
      {
        "say": "Keep a short warm-up before you read: stretch, breathe and read one line to each other. It lowers nerves for people who have never acted."
      },
      {
        "say": "Let the actors speak first about what the character wants. Their answers often beat yours, and a want an actor chose herself is easier to play."
      },
      {
        "check": {
          "ask": "At the table read, an actor says her character wants something different from your analysis. What should you do?",
          "replies": [
            "Tell her she is wrong",
            "Listen, test her idea in the scene, and decide together if it serves the spine",
            "Ignore her",
            "Cut her lines"
          ],
          "right": 1,
          "why": "Actors often find real wants. Testing the idea against the spine keeps the scene together and the actor invested, and you stay in charge of the decision."
        }
      },
      {
        "say": "At the second rehearsal, block. Tape the playing area with painter's tape (ask first), add chairs or boxes for furniture, then block beat by beat.",
        "board": {
          "title": "Blocking in a living room",
          "lines": [
            "Tape the playing area and the entrances",
            "Use chairs and boxes for furniture",
            "Block one beat at a time, with a reason for each move",
            "Write each move in your script in pencil"
          ]
        }
      },
      {
        "say": "Never ask for anything unsafe. In this project, no stage fighting, no real weapons, no stunts. Stage a struggle as a freeze or a move away."
      },
      {
        "check": {
          "ask": "The scene calls for a fight. Your volunteer actors have no stage combat training. What is the right choice?",
          "replies": [
            "Rehearse it fast so it looks real",
            "Stage it without physical contact, or cut it, since no one is trained",
            "Use a real knife for realism",
            "Let the actors invent it"
          ],
          "right": 1,
          "why": "Stage combat needs training and a fight captain. Without them, change the scene so nobody can be hurt. A real knife is never acceptable."
        }
      },
      {
        "say": "Now mark your script. Directors use short abbreviations so they can write fast. \"X\" means cross. DSR is downstage right, and USL is upstage left."
      },
      {
        "lab": {
          "title": "Mark blocking with Marcus",
          "at": 1,
          "intro": "Come to the wings. Marcus has a prompt book open. He shows you how directors mark moves in pencil, and we will try a page together.",
          "steps": [
            {
              "do": "Read the shorthand",
              "see": "Marcus points to the key: X is a cross, SR and SL are stage right and left, US and DS are upstage and downstage. Everything is in pencil, because plans change."
            },
            {
              "do": "Mark a cross",
              "ask": "The actor walks from the door at upstage left to the table at downstage center. Which note is right?",
              "replies": [
                "X to DSC",
                "X to USR",
                "Stay at USL"
              ],
              "right": 0,
              "why": "The actor crosses (X) to downstage center (DSC). USR is the wrong side of the stage, and staying put is no move at all."
            },
            {
              "do": "Add the reason",
              "ask": "Next to the note, what else do you write?",
              "replies": [
                "The actor's name only",
                "The beat or want that drives the move, such as \"to reach the letter\"",
                "The time of day"
              ],
              "right": 1,
              "why": "A reason tied to a want helps you remember why a move is there and helps the actor play it honestly."
            },
            {
              "do": "Keep it in pencil",
              "see": "Marcus smiles. \"Everything changes in rehearsal,\" he says. \"If it's in ink, you will fight it. If it's in pencil, you will listen.\""
            }
          ],
          "record": "In your own words: why is every blocking note written in pencil and tied to a want?",
          "after": "Short marks, a reason beside each, in pencil. That is a working director's script."
        }
      },
      {
        "say": "A simple order keeps a rehearsal calm. Write it on one page and bring a copy for the actors, and a pencil for yourself.",
        "board": {
          "title": "A rehearsal agenda",
          "lines": [
            "Arrive early, set the room, tape the area",
            "Warm-up: ten minutes",
            "The work: read or block, in order of the scene",
            "Notes and a short run: ten to twenty minutes",
            "Thanks, the next call, and a report the same night"
          ]
        }
      },
      {
        "say": "End each rehearsal with a short report to the cast, as in lesson 11: what you did, any notes, and the next call. Keep it to five lines."
      },
      {
        "note": {
          "prompt": "Which would be harder for you: asking friends to be in your scene, or running the table read? Write two sentences about how you would prepare.",
          "example": "Asking is harder. I would write out the ask first and include the easy no."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Write your invitation",
          "kind": "write",
          "prompt": "Write four to six sentences inviting a friend to act in your scene: what it is, the time it asks, the dates, the place, and that she may say no freely.",
          "starter": "Do you want to be in my play?",
          "tests": [
            {
              "name": "4 to 6 sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Says what the scene is",
              "uses": "\\b(scene|play|show)\\b",
              "flags": "i"
            },
            {
              "name": "Gives the time asked in hours or rehearsals",
              "uses": "\\b(\\d+|four|six)\\s*(hours?|rehearsals?)\\b",
              "flags": "i"
            },
            {
              "name": "Gives a date or place",
              "uses": "\\b(saturday|sunday|monday|tuesday|wednesday|thursday|friday|april|may|june|march|library|room|lounge)\\b",
              "flags": "i"
            },
            {
              "name": "Gives an easy no",
              "uses": "\\b(no pressure|no worries|feel free to say no|it's fine to say no|totally fine|if you can't|if you cannot|if it doesn't work)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Say what it is and how much time it takes, honestly, with dates.",
            "End with a line that makes a no easy, such as \"No pressure at all.\""
          ],
          "solution": "I am directing a ten-minute scene from a Shakespeare comedy, and I would love for you to play one of the two parts. It asks for four rehearsals of about ninety minutes, which is six hours in all. We will meet in the library meeting room on four evenings in April, and the showing is for a few friends on Saturday, April 12. I will send the calendar so you can check it against your week. No pressure at all if the time does not work, and I will understand.",
          "review": "Is the ask clear about the scene, the hours, the dates and the place? Is a no genuinely easy and not hidden or guilt-trip?",
          "after": "A clear ask with an easy no gets you a cast that actually comes."
        }
      }
    ],
    "recap": [
      "Invite with the scene, the total hours, the dates and the place, and make no easy to say.",
      "At the table read, read the whole scene, share the spine, ask each actor about her want.",
      "Block beat by beat in a taped space, marking each move in pencil with its reason.",
      "Never stage anything unsafe, and send a short report after each rehearsal."
    ],
    "words": [
      {
        "term": "table read",
        "means": "the cast reads the script aloud seated, with no movement"
      },
      {
        "term": "playing area",
        "means": "the part of the room where the scene happens"
      },
      {
        "term": "X",
        "means": "prompt-book shorthand for a cross, an actor's move from one place to another"
      },
      {
        "term": "spike tape",
        "means": "colored tape marking where furniture and edges go on the floor"
      },
      {
        "term": "prompt book",
        "means": "the script marked with blocking and cues"
      }
    ],
    "homework": {
      "deed": "Invite your actors, hold a table read and a blocking rehearsal",
      "how": "1. Send your invitation to two or three people, with the scene, total hours, dates, place and an easy no.\n2. Hold the first rehearsal: warm-up, table read, talk about each character's want, mark the beats.\n3. Hold the second rehearsal: tape the playing area, use chairs for furniture, block beat by beat.\n4. Mark your script in pencil with X, directions and the reason for each move.\n5. After each rehearsal, send a five-line report to the cast.\nKeep the invitation, the marked script and the reports. If you are working alone, read the parts aloud yourself and record it, and ask a friend to listen."
    }
  },
  {
    "id": "thea301-15",
    "title": "Your project: preview, feedback and improvement",
    "minutes": 13,
    "goals": [
      "Run a preview for a few viewers and ask questions that bring useful answers",
      "Sort feedback by how many people noticed, and fix the clear problems first",
      "Check the stage picture and the sound by recording a run"
    ],
    "steps": [
      {
        "say": "Your scene is staged. Now you learn what an audience actually sees: a mini preview, honest questions and a short list of fixes.",
        "board": {
          "title": "THEA 301 · Lesson 15: Check and improve",
          "lines": [
            "A preview: two to four trusted viewers",
            "Ask what they saw, not whether they liked it",
            "Count, sort, then fix the clear problems first",
            "Check again: record the run and look closely"
          ]
        }
      },
      {
        "say": "Invite two to four people you trust to be honest. Say it is a work in progress, ask them to watch quietly, and promise a few questions after."
      },
      {
        "say": "Choose a room with the same light and seating you will use at the showing. A preview in the wrong place teaches the wrong lessons."
      },
      {
        "say": "Do not explain the scene first. If you explain, you cannot learn what the scene says by itself, and that is the only thing an audience gets."
      },
      {
        "say": "After the run, ask questions that bring facts. \"Did you like it?\" brings politeness. These four questions bring useful answers.",
        "board": {
          "title": "Questions for your viewers",
          "lines": [
            "What did you think the scene was about?",
            "Where were you most interested?",
            "Where did you get lost or bored?",
            "What do you remember most?"
          ]
        }
      },
      {
        "check": {
          "ask": "After a preview, which question brings the most useful answer from a viewer?",
          "replies": [
            "Did you like it?",
            "Where did you get lost or bored?",
            "Was it good?",
            "Do you think I am a good director?"
          ],
          "right": 1,
          "why": "A question about a specific moment brings facts you can act on. Questions about liking or being good bring politeness, not information."
        }
      },
      {
        "say": "Ask each viewer alone or write the answers on paper first. One loud opinion can change what everyone else says."
      },
      {
        "say": "Write the answers down as people say them. Do not argue or explain. If you defend your choices, people stop telling you the truth."
      },
      {
        "solve": {
          "title": "Count the feedback",
          "prompt": "Six viewers watched. Four of them said they got lost at the same moment. What percent of viewers got lost there? Round to the nearest whole number.",
          "answer": 67,
          "unit": "percent",
          "tolerance": 1,
          "hints": [
            "Divide the viewers who got lost by all the viewers.",
            "4 ÷ 6 = 0.666...",
            "As a percent, 0.667 × 100 = ?"
          ],
          "solution": "4 ÷ 6 = 0.6667, or about 67 percent. When more than half of the viewers hit the same problem, it is a real problem, not one person's taste.",
          "after": "Counting turns a pile of opinions into a priority. Fix what most people noticed first."
        }
      },
      {
        "check": {
          "ask": "One viewer says she hated the costume color. The other five say nothing about it. How should the director treat it?",
          "replies": [
            "Change it at once",
            "Note it as one person's taste, and fix what most people noticed first",
            "Argue with her",
            "Throw away all the feedback"
          ],
          "right": 1,
          "why": "One opinion is a clue, not a verdict. Counting how many people noticed a problem tells you what to fix first."
        }
      },
      {
        "say": "Now sort the feedback. One person's taste is a clue. Several people saying the same thing is a problem. Safety goes to the top.",
        "board": {
          "title": "Sorting feedback",
          "lines": [
            "Safety: fix at once, whoever noticed it",
            "Clarity: several viewers lost at the same moment",
            "Focus and sound: a few viewers could not see or hear",
            "One-person taste: note it, but do not rush to change"
          ]
        }
      },
      {
        "say": "Here is the order to fix things in, so your limited rehearsal time goes where it counts most.",
        "board": {
          "title": "What to fix first",
          "lines": [
            "Safety problems, at once",
            "Clarity: where the story is lost",
            "Focus and sound: what cannot be seen or heard",
            "Polish: small habits and gestures"
          ]
        }
      },
      {
        "say": "Choose the top three fixes. Use the diagnosis order from lesson 8 and look first at want and clarity. Do not try to fix everything."
      },
      {
        "say": "Tell your cast the fixes as notes: few, specific and doable. Thank the actors for what is working, so they know what to keep."
      },
      {
        "lab": {
          "title": "Watch a run with the sound off",
          "at": 2,
          "intro": "Come up to the gallery. Bea has a scene recording on a screen. First we watch it with the sound off, as you would check your own video.",
          "steps": [
            {
              "do": "Watch with the sound off",
              "see": "Two actors argue at a table. Without words, you can see the picture: one stands and leans in, the other sits turned away. You can read the conflict before any line."
            },
            {
              "do": "Check the stage picture",
              "ask": "At one moment the standing actor blocks the seated one from the camera. What is that?",
              "replies": [
                "A cover",
                "A callback",
                "A blackout"
              ],
              "right": 0,
              "why": "One actor hides another from view. With the sound off it is plain, and a small shift fixes it."
            },
            {
              "do": "Now listen with the screen hidden",
              "see": "You close your eyes. The lines are clear until the seated actor's speech, where her voice drops and you lose the words. The picture hid this problem."
            },
            {
              "do": "Plan the fix",
              "ask": "Which fix suits a speech that drops away at the end?",
              "replies": [
                "Ask her to aim the end of the line toward the back wall and keep her breath up",
                "Cut the speech",
                "Turn the music up"
              ],
              "right": 0,
              "why": "A voice note solves it at the source. Cutting a good speech or drowning it in music hides the problem rather than fixing it."
            }
          ],
          "record": "In your own words: what could you notice with the sound off that you could not with it on?",
          "after": "Two recordings of the same run, one for the eyes and one for the ears. That is a director's second pair of eyes."
        }
      },
      {
        "say": "Record a run on a phone, with everyone's permission. Watch once with the sound off for the picture, once with eyes closed for the sound."
      },
      {
        "note": {
          "prompt": "Write three questions you will ask your viewers after the preview. Which one are you most afraid to hear the answer to?",
          "example": "What did you think it was about? Where did you get lost? I am afraid of the second."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Write your top three fixes",
          "kind": "write",
          "prompt": "Imagine your preview is done. Write four to six sentences listing your top three fixes, each tied to what viewers said or what you saw in the recording.",
          "starter": "I will fix everything.",
          "tests": [
            {
              "name": "4 to 6 sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Mentions viewers or the recording",
              "uses": "\\b(viewers?|audience|friends|people|recording|video|they said)\\b",
              "flags": "i"
            },
            {
              "name": "Lists first, second and third fixes",
              "uses": "\\bfirst\\b[\\s\\S]*\\bsecond\\b[\\s\\S]*\\b(third|last|finally)\\b",
              "flags": "i"
            },
            {
              "name": "Says what to change",
              "uses": "\\b(fix|change|move|cut|add|slow|clarify|shift|speak|louder|turn)\\b",
              "flags": "i"
            },
            {
              "name": "Ties a fix to a want or the story",
              "uses": "\\b(want|wants|story|clear|clarity|beat|turning point)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Use \"First, ... Second, ... Third, ...\" and tie each fix to what someone saw or heard.",
            "End by saying how you will check whether the fixes worked."
          ],
          "solution": "Four of six viewers said they got lost at the turning point, so my first fix is to make her want to leave clearer in the beat before it. Second, the recording shows the standing actor covers the seated one, so I will shift him one step and lower his level. Third, two people could not hear the last speech, so I will give a note to aim the end of the line to the back wall. I will run the scene again and ask the same four questions to see whether the confusion is gone.",
          "review": "Does each fix come from something seen or heard, and is it specific and doable? Is the order sensible, with the biggest problem first? Does the writer say how the fix will be checked?",
          "after": "Three fixes and a plan to check them. That is how a good preview turns into a better show."
        }
      }
    ],
    "recap": [
      "Invite a few trusted viewers, do not explain first, and ask what they saw and where they got lost.",
      "Write answers down without defending your choices.",
      "Sort feedback: safety first, then what many noticed, then one-person taste.",
      "Record a run: watch with the sound off for the picture, and listen with your eyes closed for the sound."
    ],
    "words": [
      {
        "term": "preview",
        "means": "a showing to a few viewers before the final one, to learn what to fix"
      },
      {
        "term": "feedback",
        "means": "what viewers say about what they saw and heard"
      },
      {
        "term": "triage",
        "means": "sorting problems by how urgent and how common they are"
      },
      {
        "term": "cover",
        "means": "when one actor hides another from the audience's view"
      },
      {
        "term": "rehearsal recording",
        "means": "a video of a run used to check picture and sound"
      }
    ],
    "homework": {
      "deed": "Run a preview, collect feedback and list your top three fixes",
      "how": "1. Invite two to four trusted viewers to watch a run of your scene (a recording with a friend's permission is a good extra).\n2. Do not explain first. Run the scene once.\n3. Ask the four questions from class and write down every answer.\n4. Count how many people mention the same problem, and sort the list: safety, clarity, focus and sound, taste.\n5. Write your top three fixes with a reason each, and give your actors the notes.\n6. Watch your recording once with the sound off and once with your eyes closed.\nKeep the answers and the list."
    }
  },
  {
    "id": "thea301-16",
    "title": "Your project: finish, show it and name it",
    "minutes": 14,
    "goals": [
      "Run a show-day routine and a calm showing",
      "Close the project with thanks and a short review",
      "Put the project on a résumé, in a portfolio and into an interview answer"
    ],
    "steps": [
      {
        "say": "Today you finish: show the scene, thank your cast, review it, and turn it into proof of your skills for a résumé, a portfolio and an interview.",
        "board": {
          "title": "THEA 301 · Lesson 16: Finish and show",
          "lines": [
            "Show day: early, calm and ready",
            "After: thanks, review, keep the proof",
            "Name it: résumé, portfolio, interview",
            "Next: where to learn and practice more"
          ]
        }
      },
      {
        "say": "On the day, Marcus's golden rule applies: be early. Set up the room, tape the playing area and check anything an actor might trip on."
      },
      {
        "say": "Run a short warm-up with the cast, then one quiet run-through if time allows. Say what is working. Nerves settle when people feel prepared."
      },
      {
        "say": "Welcome your audience in a sentence or two: the title, the length and thanks. Then sit at the back and watch your scene as an audience does."
      },
      {
        "check": {
          "ask": "The showing has a small mistake, and a line is dropped. What should the director do afterward?",
          "replies": [
            "Blame the actor in front of everyone",
            "Thank the cast, and share notes privately later",
            "Say nothing ever",
            "Cancel the next showing"
          ],
          "right": 1,
          "why": "Thank the cast first. Mistakes in live performance are normal, and notes are more useful once people are rested. Public blame hurts the team and teaches nothing."
        }
      },
      {
        "say": "Afterward, thank everyone: the actors, the person who lent the space, and the audience. Send a short note the same day. People remember being thanked."
      },
      {
        "say": "Then write a short review while it is fresh. It is your post-mortem, and it makes your next project better. Keep it to one page.",
        "board": {
          "title": "Your post-mortem",
          "lines": [
            "What worked, and why?",
            "What did not, and what caused it?",
            "What would I change next time?",
            "What did I learn about leading people?"
          ]
        }
      },
      {
        "say": "Keep the proof in a small portfolio. A hiring manager or a theater company wants to see what you did, not just hear it.",
        "board": {
          "title": "A director's portfolio page",
          "lines": [
            "Your one-page plan and director's statement",
            "One annotated script page with beats and blocking",
            "A photo or short recording, with everyone's permission",
            "Your schedule, a rehearsal report and feedback notes"
          ]
        }
      },
      {
        "say": "Always ask permission before you share a photo or video of other people. Many people say yes, and the ones who say no deserve to be heard."
      },
      {
        "say": "Now the résumé. Use a short line that begins with a past-tense verb, says what you did, how big it was and what came of it. Use only true numbers.",
        "board": {
          "title": "A résumé line",
          "lines": [
            "Start with a verb: Directed, Led, Cast, Scheduled",
            "Say what and how much: a ten-minute scene, a cast of three",
            "Say the result: a showing for an audience of eight",
            "Use only true numbers, never rounded up"
          ]
        }
      },
      {
        "say": "Notice what you can honestly claim: you planned, scheduled, led rehearsals, solved problems, took feedback and finished. Those skills fit many jobs."
      },
      {
        "check": {
          "ask": "Which résumé line is best for your project?",
          "replies": [
            "Directed a play",
            "Directed a ten-minute scene with a cast of three and led four rehearsals",
            "I am a very talented director",
            "Was in charge of a thing"
          ],
          "right": 1,
          "why": "It starts with a verb and gives true specifics about size and result. Vague or boastful lines give an employer nothing to check."
        }
      },
      {
        "say": "For an interview, tell the story in four parts: the situation, your task, what you did, and the result. Interviewers call it the STAR method."
      },
      {
        "explain": {
          "ask": "Explain in your own words how you would answer \"Tell me about a time you led a team,\" using your scene project.",
          "look": [
            "situation",
            "task",
            "did",
            "result",
            "feedback"
          ],
          "model": "I directed a ten-minute scene. My task was to lead a cast of three to a showing in four weeks. I planned a calendar, ran rehearsals with agendas, took viewer feedback and fixed the top problems. The result was a finished showing, and I learned to give clear, kind notes."
        }
      },
      {
        "say": "For what next, take THEA 302, Production Practicum, to plan a full show. Volunteer as an assistant director or stage manager at a local theater."
      },
      {
        "say": "You can also read one good book. William Ball's A Sense of Direction is a classic on directing, and any library can find it for you."
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "code": {
          "title": "Write your résumé lines",
          "kind": "write",
          "prompt": "Write three to four short sentences for your résumé about the project. Each one begins with a verb like Directed, Led, Cast or Scheduled, and one includes a true number.",
          "starter": "I did a play.",
          "tests": [
            {
              "name": "3 to 4 sentences",
              "sentences": [
                3,
                4
              ]
            },
            {
              "name": "At least three sentences begin with a strong verb",
              "count": "(^|[.!?]\\s+)(Directed|Led|Cast|Staged|Organized|Scheduled|Planned|Coached|Wrote|Ran|Managed|Presented|Gathered)\\b",
              "min": 3
            },
            {
              "name": "Includes a number",
              "uses": "\\d|\\b(three|four|five|six|eight|ten|twelve)\\b",
              "flags": "i"
            },
            {
              "name": "Avoids \"I am\"",
              "lacks": "\\bI am\\b|\\bI was\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Start each sentence with a past-tense verb: Directed, Led, Presented.",
            "Give a number you can prove: how many actors, rehearsals or guests."
          ],
          "solution": "Directed a ten-minute scene with a cast of three volunteers. Led four rehearsals using written agendas and short reports. Presented the scene to an audience of eight and gathered written feedback. Revised the staging after the preview to fix three problems viewers named.",
          "review": "Does each line start with a verb and say something specific and true? Are the numbers real? Is it short enough to fit as a résumé bullet?",
          "after": "Four lines you can put on a résumé tomorrow. All of them are true because you did the work."
        }
      }
    ],
    "recap": [
      "On show day, be early, warm up the cast, welcome the audience briefly and watch from the back.",
      "Thank everyone, and write a one-page review while it is fresh.",
      "Keep a portfolio: plan, annotated script, photo or recording with permission, and schedule.",
      "Name the project with a verb-first résumé line and a STAR interview story, using only true facts."
    ],
    "words": [
      {
        "term": "post-mortem",
        "means": "a review after a project of what worked and what to change"
      },
      {
        "term": "portfolio",
        "means": "a small collection of work that shows what you can do"
      },
      {
        "term": "STAR",
        "means": "an interview story told as situation, task, action and result"
      },
      {
        "term": "résumé",
        "means": "a short page that lists a person's experience and skills"
      },
      {
        "term": "assistant director",
        "means": "someone who helps a director run rehearsals and keep notes"
      }
    ],
    "homework": {
      "deed": "Show your scene, thank your cast and write your résumé line",
      "how": "1. Hold your showing for a small audience, or record a final run if people cannot come.\n2. Arrive early, set the room, warm up the cast and thank everyone afterward.\n3. Write a one-page review: what worked, what did not, what you would change, what you learned.\n4. Assemble a portfolio page: your plan, one annotated script page, a photo or video (with permission) and your schedule.\n5. Write three résumé lines and a four-sentence STAR story about the project.\nKeep the portfolio in one folder.",
      "link": "https://www.folger.edu/"
    }
  },
];

export const EXAM = [
  {
    ask: 'Which sentence best states the spine of a play?',
    replies: [
      'A young woman fights her town to keep her late father\'s theater open',
      'The play takes place in a theater',
      'The audience should feel inspired',
      'There are three scenes and a prologue',
    ],
    right: 0,
    why: 'A spine names who wants what, against what, with an active verb. The other replies give a setting, a mood or a structure.',
  },
  {
    ask: 'The script says "the night before the wedding" and mentions "the bride\'s mother has not spoken in days." In analysis, these facts are...',
    replies: ['Blocking notes', 'Given circumstances', 'Casting criteria', 'Sound cues'],
    right: 1,
    why: 'Given circumstances are the facts about who, where, when and what came before. They guide every actor and designer.',
  },
  {
    ask: 'A good directorial concept is one that...',
    replies: [
      'Looks as different as possible from the script',
      'Hides the lines so the design can speak',
      'Grows from the script and helps every design choice',
      'Is kept secret from the designers',
    ],
    right: 2,
    why: 'A concept serves the play and gives the team a shared guide. One that fights the lines or is hidden from the team does harm.',
  },
  {
    ask: 'What is an adjustment in an audition?',
    replies: [
      'A change to the audition schedule',
      'A fix to the actor\'s costume',
      'A note on the headshot',
      'A new direction given to see how the actor responds',
    ],
    right: 3,
    why: 'The director gives a new want or tactic and watches the actor change, which shows how well she takes direction.',
  },
  {
    ask: 'Twenty actors each need 6 minutes, including a short changeover. How long is the audition block, before any break?',
    replies: ['120 minutes', '26 minutes', '60 minutes', '240 minutes'],
    right: 0,
    why: '20 × 6 = 120 minutes, or two hours. Book a little more for a break and slack.',
  },
  {
    ask: 'Which approach to casting is the fairest?',
    replies: [
      'Cast friends first',
      'Use the same sides and conditions for all, with criteria decided in advance',
      'Cast whoever auditions first',
      'Choose only by how well the actor knows the director',
    ],
    right: 1,
    why: 'Same material, same time and written criteria let you compare actors on what the role needs, which is both fair and effective.',
  },
  {
    ask: 'In blocking, an actor crosses the stage with no reason. What is the strongest fix?',
    replies: [
      'Tell her to cross faster',
      'Cut the cross to save time',
      'Give the move a want, such as reaching a letter on the far side',
      'Add more lights where she ends up',
    ],
    right: 2,
    why: 'Movement works best when a want drives it. A reason makes the move honest and makes the picture clear.',
  },
  {
    ask: 'Which note is most useful to an actor who is rushing a scene?',
    replies: [
      'You are too fast and it is annoying',
      'Be slower and sadder',
      'Say it exactly like me',
      'Try to make her see that you mean it, and wait until she answers',
    ],
    right: 3,
    why: 'It gives a want and an action to play, from which the pace follows. The others judge or force a result.',
  },
  {
    ask: 'In tech, a wobbly platform, a small color problem on a lamp and a low sound level all need fixing. Which comes first?',
    replies: ['The lamp color', 'The wobbly platform', 'The sound level', 'All at once'],
    right: 1,
    why: 'Safety comes first, then clarity, then polish. A platform that might fail could injure someone.',
  },
  {
    ask: 'Your show has 30 cues and a cue-to-cue takes about 3 minutes per cue. How many hours will it take?',
    replies: ['1 hour', '3 hours', '1.5 hours', '90 hours'],
    right: 2,
    why: '30 × 3 = 90 minutes, which is 1.5 hours. Book extra time for breaks and fixes.',
  },
  {
    "ask": "Which beat name is most useful to an actor?",
    "replies": [
      "Sad",
      "Page three",
      "To stall",
      "Quiet"
    ],
    "right": 2,
    "why": "A beat is named with \"to\" plus a verb, an action aimed at the other person. A mood, a page number or a volume gives the actor nothing to do."
  },
  {
    "ask": "In scoring a scene, the turning point is...",
    "replies": [
      "The moment the situation changes and cannot go back",
      "The first line of the scene",
      "The page where the set changes",
      "The line the audience laughs at"
    ],
    "right": 0,
    "why": "The turning point is the moment after which the situation cannot return to what it was. It is not tied to the first line, the set or the laughs."
  },
  {
    "ask": "Weighted scores put two actors tied at 17. What is the fairest next step?",
    "replies": [
      "Cast the one you know best",
      "Flip a coin in the room",
      "Choose the first one who auditioned",
      "Use the tie-break set in advance, such as a callback pairing"
    ],
    "right": 3,
    "why": "A tie-break written before auditions cannot be bent toward a favorite, and a callback tests what scores cannot show."
  },
  {
    "ask": "Six actors stand in a straight row facing the house for a whole scene. Which fix helps most?",
    "replies": [
      "Make them speak louder",
      "Group them at different depths and levels, turned toward the speaker",
      "Put the shortest actor first",
      "Remove the lights"
    ],
    "right": 1,
    "why": "Shapes with depth and bodies turned toward a center give focus. Volume does not fix a flat picture."
  },
  {
    "ask": "A scene is flat though the actors are clear and well rehearsed. What should the director check first?",
    "replies": [
      "What each character wants and what stands in the way",
      "The costume colors",
      "The ticket price",
      "The length of the program"
    ],
    "right": 0,
    "why": "A scene with no want or no obstacle has no energy. Diagnose the foundation first, then clarity, focus, pace and polish."
  },
  {
    "ask": "A rehearsal is 120 minutes: 15 minutes of warm-up, two runs of 20 minutes, and 10 minutes of notes after each run. How many minutes remain for fixes?",
    "replies": [
      "65",
      "85",
      "45",
      "30"
    ],
    "right": 2,
    "why": "Runs: 2 × 20 = 40. Notes: 2 × 10 = 20. Warm-up: 15. Used: 75. 120 − 75 = 45 minutes for fixes."
  },
  {
    "ask": "A community theater wants to sell tickets to a published modern play. What must the director check first?",
    "replies": [
      "The color of the program",
      "Whether the lobby has chairs",
      "How many friends are coming",
      "That the theater has performance rights from the publisher or licensing company"
    ],
    "right": 3,
    "why": "Performing a copyrighted play for an audience needs a license. Check before announcing or selling anything."
  },
  {
    "ask": "Which is the right way to audition a student actor?",
    "replies": [
      "Alone in a closed room after hours",
      "In an open space or with a second adult present, in normal hours, with permission if under 18",
      "Over private text messages",
      "At the director's home"
    ],
    "right": 1,
    "why": "Safe practice keeps doors open and a second adult present, with a guardian's permission for minors. Private, late or off-site auditions break standard policies."
  },
  {
    "ask": "After a preview, which question to your viewers brings the most useful answer?",
    "replies": [
      "Did you like it?",
      "Was I good?",
      "Where did you get lost or bored?",
      "Will you come again?"
    ],
    "right": 2,
    "why": "A question about a specific moment brings facts you can use. Questions about liking, being good or coming again bring politeness."
  },
  {
    "ask": "Which résumé line best describes a directing project?",
    "replies": [
      "Directed a ten-minute scene with a cast of three and led four rehearsals",
      "Directed things",
      "I am a great leader",
      "Did a play once"
    ],
    "right": 0,
    "why": "A good line starts with a verb and gives true, checkable specifics. Vague or boastful lines give an employer nothing to check."
  },
];
