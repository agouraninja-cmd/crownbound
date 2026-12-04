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
];
