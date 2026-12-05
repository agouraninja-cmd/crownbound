// THEA 101 — Intro to Theater. Professor Esperanza Ibarguen, the Stage (the Great
// Theater). What theater is and the kinds of stage, a quick history from Athens to
// the musical, the jobs behind a show, and reading a script and reviewing a play.
// Its stations: 0 the demonstration table (stage plans, a script page), 1 the wings
// (Marcus, the stage manager, and the prompt book), 2 the lighting gallery (Bea).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'thea101-1',
    title: 'What theater is: stage, audience and play',
    minutes: 12,
    goals: [
      'Say what makes theater different from film and television',
      'Tell the main kinds of stage apart: proscenium, thrust, arena and black box',
      'Use the stage directions: upstage, downstage, stage left and stage right',
    ],
    steps: [
      {
        say: "Welcome to the Stage. I'm Professor Ibarguen. I was afraid of audiences once. Now I can't imagine a better room to stand in.",
        board: {
          title: 'THEA 101 · Lesson 1: What theater is',
          lines: [
            'Live performers + a live audience, in the same place',
            'A play: a story told by actors, for people watching',
            'Kinds of stage change how the audience sees',
            'Stage directions: a language for where to stand',
          ],
        },
      },
      { say: 'Here is the simplest definition I know. Theater is live people performing for live people, at the same time, in the same room.' },
      { say: 'Film is recorded. You can watch a movie a thousand times and the actors never notice. Tonight\'s performance happens once, then it is gone.' },
      { say: 'So the audience is part of the show. Their laughter, their silence, even their coughing shapes how the actors play. No two nights match.' },
      {
        check: {
          ask: 'A friend says, "A recorded video of a play is the same thing as theater." What is the best reply?',
          replies: [
            'Not quite. Theater needs performers and audience together, live',
            'Yes. If the words and actors are the same, nothing is lost',
            'No. Theater must always be performed outdoors',
          ],
          right: 0,
          why: 'A recording keeps the words and pictures, but the live exchange between performers and audience is gone. Theater can happen indoors or out, so the location is not the point.',
        },
      },
      { say: 'A play is the thing the actors perform: a story told in speech and action. The script is its plan, and the production is what you see on the night.' },
      {
        say: 'Every theater has a stage and a place for the audience. How they are arranged changes the whole experience. Here are the four you will meet most.',
        board: {
          title: 'Four kinds of stage',
          lines: [
            'Proscenium: audience faces a "picture frame" opening',
            'Thrust: stage pushes out, audience on three sides',
            'Arena ("in the round"): audience all around',
            'Black box: a plain room; seats and stage can move',
          ],
        },
      },
      { say: 'The proscenium is the classic one. The arch around the stage frames the action like a painting. This is the stage you are standing on.' },
      { say: 'A thrust brings the actors close, with people on three sides. Arena puts them in the middle, with the audience all around and no back wall.' },
      { say: 'A black box is just a dark, empty room. Small companies love it because the same space can be set up many different ways, cheaply.' },
      {
        check: {
          ask: 'A company wants the audience on all four sides, so every seat is close and there is no back wall. Which stage fits?',
          replies: [
            'Proscenium, because it frames the action',
            'Thrust, because it has three sides',
            'Arena, also called in the round',
            'Fly tower, because it holds the scenery',
          ],
          right: 2,
          why: 'Arena stages, "in the round", surround the actors with the audience. A thrust has only three sides of seating. A fly tower is part of the backstage machinery, not a seating style.',
        },
      },
      {
        say: 'Now the language of the stage. Directions are given from the ACTOR\'S point of view, facing the audience. Stage right is the actor\'s right hand.',
        board: {
          title: 'Stage directions (actor faces the audience)',
          lines: [
            'Downstage: toward the audience',
            'Upstage: away from the audience, toward the back wall',
            'Stage right: the actor\'s right (audience\'s left)',
            'Stage left: the actor\'s left (audience\'s right)',
            'Center stage: the middle',
          ],
        },
      },
      {
        say: 'Stage directions are a shared language. A director who says "cross downstage left" wants no discussion, and ten people move at once.',
        board: {
          title: 'Reading a direction',
          lines: [
            '"Cross to downstage right" =',
            'walk toward the audience and toward your own right',
            '"Exit upstage left" = leave by the back-left',
            'Always the actor\'s point of view',
          ],
        },
      },
      { say: 'Why "upstage"? Old stages were built on a slope, rising toward the back wall. An actor walking away from the audience literally walked up the stage.' },
      {
        lab: {
          title: 'Standing on the stage plan',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a small model stage with a few wooden figures. Let us place them.',
          steps: [
            {
              do: 'Face the audience at center stage',
              see: 'You stand in the middle of the model, looking out at the empty seats. Stage right is your right hand, and stage left is your left.',
            },
            {
              do: 'Move the king figure upstage left',
              ask: 'Which spot is that on the model?',
              replies: [
                'Toward the back wall, on the actor\'s left',
                'Toward the audience, on the actor\'s right',
                'Toward the back wall, on the actor\'s right',
              ],
              right: 0,
              why: 'Upstage means toward the back wall, and left is the actor\'s left, not the audience\'s. That is the most common mix-up for beginners.',
            },
            {
              do: 'Move the queen figure downstage right',
              see: 'She stands near the front edge, on your right. An actor there is closest to the audience and easy to see clearly.',
            },
            {
              do: 'Cross the king to the queen',
              see: 'The king travels diagonally from upstage left to downstage right. Even on a model, that diagonal cross feels more dramatic than a straight line.',
            },
          ],
          record: 'In your own words: why do actors need a shared language for directions like "downstage"?',
          after: 'Now you can follow any rehearsal. Directors give these directions all day long, and nobody has time to point.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a live event you have been to: a play, concert or game. What did the live audience add that a recording would lose?',
          example: 'At the concert, the whole crowd sang the last chorus. On video it just sounds like noise, but there it gave me chills.',
        },
      },
      {
        code: {
          title: 'Write a stage direction in plain words',
          kind: 'write',
          prompt: 'Describe where an actor stands and moves in two or three sentences, using at least two stage directions (downstage, upstage, stage left, stage right, center).',
          starter: 'The actor goes over there and stands by the thing.',
          tests: [
            { name: '2 to 3 sentences', sentences: [2, 3] },
            { name: 'At least two stage directions', count: '\\b(downstage|upstage|stage left|stage right|center stage|centre stage)\\b', min: 2, flags: 'i' },
            { name: 'No vague "over there"', lacks: '\\bover there\\b', flags: 'i' },
          ],
          hints: [
            'Name exact places: "stage left", "center stage", "downstage". Remember they are from the actor\'s point of view.',
            'Try: "Mara enters stage left. She crosses to center stage and stops downstage, facing the audience."',
          ],
          solution: 'Mara enters stage left and walks to center stage. She stops, then crosses downstage right to look out at the audience.',
          review: 'Does the student use stage directions correctly, from the actor\'s point of view, in clear short sentences? Vague words like "over there" should be replaced with named places.',
          after: 'That is a real stage direction. A stage manager could write it straight into the script.',
        },
      },
    ],
    recap: [
      'Theater is live performers and a live audience in the same place at the same time.',
      'The four main stages are proscenium, thrust, arena (in the round) and black box.',
      'Stage directions are given from the actor\'s point of view, facing the audience.',
      'Upstage is away from the audience; downstage is toward them.',
    ],
    words: [
      { term: 'proscenium', means: 'a stage framed by an arch, like a picture frame, with the audience facing it' },
      { term: 'thrust stage', means: 'a stage that extends into the audience, with seats on three sides' },
      { term: 'arena stage', means: 'a stage in the middle with the audience all around it ("in the round")' },
      { term: 'black box', means: 'a plain, flexible room where stage and seating can be arranged any way' },
      { term: 'upstage', means: 'the part of the stage farthest from the audience' },
      { term: 'downstage', means: 'the part of the stage closest to the audience' },
      { term: 'stage left / right', means: 'the actor\'s left or right when facing the audience' },
    ],
    homework: {
      deed: 'Walk a room and name its directions out loud',
      how: 'Pick a room at home. Decide where the "audience" is, then stand in the middle facing them. Say aloud where five objects are: "the lamp is upstage left", "the door is stage right". Then draw a quick bird\'s-eye sketch and label it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'thea101-2',
    title: 'From Greek tragedy to the modern musical',
    minutes: 13,
    goals: [
      'Place the main periods of theater history in order',
      'Say what each period contributed: Greek, Medieval, Elizabethan, Realism, Musical',
      'Explain how the stage and the audience changed from period to period',
    ],
    steps: [
      {
        say: 'Today is a quick tour of about twenty-five hundred years. Theater changes with the people who make it, so every age leaves something behind.',
        board: {
          title: 'THEA 101 · Lesson 2: A short history',
          lines: [
            'Greek: festivals, chorus, tragedy and comedy',
            'Medieval: religious plays in streets and churches',
            'Elizabethan: Shakespeare and the public playhouse',
            'Realism: ordinary rooms and real speech',
            'Musical: story told with song and dance',
          ],
        },
      },
      { say: 'Start in Athens, in the fifth century BCE. Plays were part of a festival honoring the god Dionysus, held in a big open-air theater on a hillside.' },
      { say: 'Thousands watched. The actors, all men, wore masks so the far seats could read the character. A chorus of singers and dancers commented on the action.' },
      { say: 'Greek playwrights wrote two main kinds of play. Tragedy dealt with serious suffering and fate. Comedy poked fun at politics and people.' },
      {
        say: 'Three great tragedians survive: Aeschylus, Sophocles and Euripides. Aristophanes was the great comic playwright. Sophocles wrote Oedipus the King.',
        board: {
          title: 'Greek theater, 5th century BCE',
          lines: [
            'Tragedy: Aeschylus, Sophocles, Euripides',
            'Comedy: Aristophanes',
            'Open-air hillside theater, thousands of seats',
            'Masks, a chorus, all-male cast',
          ],
        },
      },
      {
        check: {
          ask: 'Which detail best describes theater in ancient Athens?',
          replies: [
            'Indoor playhouses with lit stages and paid tickets',
            'Open-air festival performances with masks and a chorus',
            'Plays on wagons pulled through the streets',
          ],
          right: 1,
          why: 'Athenian plays were part of an outdoor religious festival, with masks and a chorus. Wagon plays belong to the medieval period, and indoor lit playhouses came much later.',
        },
      },
      { say: 'Rome borrowed much from Greece, with Plautus and Terence writing comedies. After Rome fell, organized theater faded in Europe for a long time.' },
      { say: 'It came back through the church. Medieval towns staged Bible stories, called mystery plays, using streets and wagons as stages.' },
      { say: 'One famous medieval play, Everyman, is a morality play. A man meets Death and finds that only his good deeds will go with him. It still gets staged.' },
      {
        say: 'Then, in the late 1500s in England, came the public playhouse. William Shakespeare wrote for the Globe, a round open-air theater with a thrust stage.',
        board: {
          title: 'Elizabethan England, late 1500s',
          lines: [
            'Public playhouses, like the Globe (opened 1599)',
            'Thrust stage; poor "groundlings" stood in the yard',
            'Few sets: the poetry painted the scene',
            'Women\'s roles played by boys and young men',
          ],
        },
      },
      { say: 'There was almost no scenery. If the scene was a forest at night, a character just said so, and the audience imagined it. Words did the work of lights.' },
      { say: 'In England, women were not allowed on the public stage until 1660, when theaters reopened after the Puritans had closed them. Then actresses arrived.' },
      {
        check: {
          ask: 'A Shakespeare play needs a moonlit forest, but the Globe has no lighting. How did the audience know where they were?',
          replies: [
            'Painted backdrops lit by modern spotlights',
            'The characters described it in their lines',
            'A narrator read the setting before every scene',
            'The audience read it in a printed program',
          ],
          right: 1,
          why: 'The playhouse had little scenery and daylight shows, so the language itself set the scene. The Globe had no electric lights, and plays did not rely on narrators or programs.',
        },
      },
      { say: 'Jump to the 1800s. Henrik Ibsen put ordinary people in ordinary rooms. His A Doll\'s House (1879) shocked audiences with a wife who walks out.' },
      { say: 'This is realism: speech and rooms that look like real life. It brought a new acting style, led by Constantin Stanislavski in Moscow.' },
      {
        say: 'Finally, the musical. Show Boat (1927) mixed story and song. Oklahoma! (1943) wove songs and dances into the plot. Hamilton (2015) used hip-hop.',
        board: {
          title: 'From realism to the musical',
          lines: [
            'Realism: Ibsen, A Doll\'s House (1879)',
            'Stanislavski: acting from inner truth',
            'Musical: Show Boat (1927), Oklahoma! (1943)',
            'Song and dance carry the story forward',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Connect a period to what it left us',
          kind: 'write',
          prompt: 'In two or three sentences, name a theater period from today and one thing it gave to theater that still exists. Use the name of the period or a person from it.',
          starter: 'Old plays were different back then.',
          tests: [
            { name: '2 to 3 sentences', sentences: [2, 3] },
            { name: 'Names a period or person from the lesson', uses: '\\b(Greeks?|Athens|Aeschylus|Sophocles|Euripides|Aristophanes|medieval|mystery|Everyman|Elizabethan|Shakespeare|Globe|realism|Ibsen|Stanislavski|musical|Oklahoma|Show Boat|Hamilton)\\b', flags: 'i' },
            { name: 'Says what it gave theater', uses: '\\b(gave|gives|left|introduced|invented|began|started|created|brought|showed|shows|taught)\\b', flags: 'i' },
          ],
          hints: [
            'Pick one period and one lasting idea: the chorus, the thrust stage, realistic speech, songs that tell the story.',
            'Try: "Shakespeare wrote for the Globe. Its thrust stage put actors close to the crowd, and many modern theaters still do the same."',
          ],
          solution: 'The Greeks held plays in a big open-air theater. They gave us the idea of tragedy and comedy, and we still use both words today.',
          review: 'Does the student connect a named period or figure to one specific lasting contribution, in two or three clear sentences? The facts must be accurate.',
          after: 'Good. Every show you see is built on those layers, and now you can name them.',
        },
      },
      {
        note: {
          prompt: 'Which period would you most like to have seen a play in, and why? Think about the stage, the audience and the story.',
          example: 'The Globe. Standing in the yard so close to the actors, hearing every word with no microphones. It would feel alive.',
        },
      },
    ],
    recap: [
      'Greek theater: outdoor festivals, masks, a chorus, and the first tragedies and comedies.',
      'Medieval theater told religious stories in streets and churches; Elizabethan theater, with Shakespeare, used words more than scenery.',
      'Realism, from Ibsen on, put ordinary people and everyday speech on stage.',
      'The modern musical weaves song and dance into the story itself.',
    ],
    words: [
      { term: 'tragedy', means: 'a serious play about suffering, often ending in loss or death' },
      { term: 'comedy', means: 'a play meant to amuse, often ending happily' },
      { term: 'chorus', means: 'in Greek theater, a group that sang, danced and commented on the action' },
      { term: 'mystery play', means: 'a medieval play that told a Bible story' },
      { term: 'groundlings', means: 'the standing audience in the yard of an Elizabethan playhouse' },
      { term: 'realism', means: 'a style that shows ordinary life and speech as they really are' },
      { term: 'musical', means: 'a play in which songs and dance help tell the story' },
    ],
    homework: {
      deed: 'Build a one-page theater history timeline',
      how: 'On one sheet of paper draw a line and mark five points: Greek theater, medieval plays, Shakespeare, realism, the musical. Under each, write one sentence and one name. Then look up one play from your list (a summary is enough) and add a note about what it is about.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'thea101-3',
    title: 'Who makes a show: actor, director, designer, crew',
    minutes: 13,
    goals: [
      'Name the main jobs in a production and what each does',
      'Tell the difference between the director, the designers and the stage manager',
      'Explain how a cue moves from the prompt book to the lights',
    ],
    steps: [
      {
        say: 'The audience sees actors. But for every actor on this stage, there are three or four people you will never see. Today you meet them.',
        board: {
          title: 'THEA 101 · Lesson 3: Who makes a show',
          lines: [
            'Playwright: writes the script',
            'Director: shapes the whole production',
            'Actors: bring the characters to life',
            'Designers: set, costume, lighting, sound',
            'Stage manager and crew: run the show',
          ],
        },
      },
      { say: 'It starts with the playwright, who writes the words. Without a script there is nothing to stage. The script is a plan, though, not a finished show.' },
      { say: 'Actors are the people the audience watches. They study a character, learn the lines, and turn written words into a living person every night.' },
      {
        say: 'Here is the creative team, in the order a production meets them. Copy this down; then we will add the people who run the show.',
        board: {
          title: 'The main creative roles',
          lines: [
            'Playwright: the words',
            'Director: the meaning and the plan',
            'Actors: the living characters',
            'Designers: what is seen and heard',
          ],
        },
      },
      { say: 'The director reads the script and decides what the production will mean. They guide the actors and pull the designers toward one shared idea.' },
      { say: 'Think of the director as the person who answers the question "what is this show about?" and then makes sure every choice answers it too.' },
      {
        say: 'Designers build the world the audience sees and hears. Each one has a specialty, and they have to work together.',
        board: {
          title: 'The designers',
          lines: [
            'Set designer: the space, walls, furniture',
            'Costume designer: what everyone wears',
            'Lighting designer: what we see, when, in what color',
            'Sound designer: music, noises, microphones',
          ],
        },
      },
      {
        check: {
          ask: 'The audience should feel a scene is cold and lonely. Which designer most directly controls the color and brightness of the stage?',
          replies: [
            'The costume designer',
            'The lighting designer',
            'The playwright',
            'The stage manager',
          ],
          right: 1,
          why: 'The lighting designer chooses what is seen, and its color and brightness. Costumes help, but light shapes the whole stage. The playwright writes words; the stage manager runs the show.',
        },
      },
      {
        say: 'The people at work backstage have names too. Here is the chain of command for a show once the director steps away.',
        board: {
          title: 'Running the show',
          lines: [
            'Producer: raises money, hires the team',
            'Technical director: oversees building the set',
            'Stage manager: calls every cue, runs backstage',
            'Crew: carpenters, electricians, props, dressers',
          ],
        },
      },
      {
        check: {
          ask: 'The show has started and the director is sitting in the audience. Who tells the crew when to change the scenery?',
          replies: [
            'The director, by shouting from the seats',
            'The playwright, by phone',
            'The stage manager, over the headset',
            'The lead actor, by gesture',
          ],
          right: 2,
          why: 'Once the show begins, the stage manager is in charge backstage and calls each cue. The director\'s work is done in rehearsal and they usually do not interrupt a performance.',
        },
      },
      { say: 'Behind the designers is the crew. Carpenters build, electricians hang lights, props people find every object actors touch.' },
      { say: 'Now the person I trust most in any theater: the stage manager. They run rehearsals, keep the schedule, and once the show opens, they run the show.' },
      {
        lab: {
          title: 'In the wings with the stage manager',
          at: 1,
          intro: 'Come to the wings. Marcus, our stage manager, has the prompt book open, and the show is about to begin. Watch how a cue travels.',
          steps: [
            {
              do: 'Look at the prompt book',
              see: 'Every page of the script is marked in pencil. In the margins are small boxes: "LX 14", "SND 3", "FLY 2". Each is a cue, with a number and a place in the text.',
            },
            {
              do: 'Listen as Marcus says "Standby lights 14"',
              see: 'Marcus speaks quietly into the headset. Up in the gallery, Bea\'s hand rests on the controls. Nobody moves yet. "Standby" means: be ready.',
            },
            {
              do: 'Wait for the line, then hear "Lights 14, go"',
              see: 'An actor speaks the last word before the cue. Marcus says "Lights 14, go." On the word "go", the stage lights fade to a cold blue.',
            },
            {
              do: 'Check who gave the order',
              ask: 'Who decided that the light should change at that exact word?',
              replies: [
                'Marcus decided it alone on opening night',
                'The director and designers set it earlier, and Marcus calls it',
                'Bea invents it whenever she feels like it',
              ],
              right: 1,
              why: 'Cues are planned in rehearsal by the director and the designers, then written in the prompt book. The stage manager calls them on time so every show matches.',
            },
          ],
          record: 'In your own words: why does a show need one person calling every cue instead of everyone acting on their own?',
          after: 'That calm "standby, go" is the heartbeat of a show. Nobody in the audience ever hears it.',
        },
      },
      { say: 'A dresser is another hidden job. In a quick change, an actor may have fifteen seconds to swap a costume while the dresser holds the pieces.' },
      { say: 'Marcus told you the golden rule: be early. Fifteen minutes early is on time. In theater, one late person makes an entire company stand still.' },
      {
        lab: {
          title: 'In the lighting gallery with Bea',
          at: 2,
          intro: 'Now up to the lighting gallery. Bea is hanging a lamp, and I want you to see how a color changes a scene.',
          steps: [
            {
              do: 'Check the safety cable on the lamp',
              see: 'Bea clips a steel cable from the lamp to the pipe. "The lamp falls, the cable catches it," she says. "We never skip this step."',
            },
            {
              do: 'Put an amber filter in front of the lamp',
              see: 'The stage below goes warm and golden, like late afternoon. The actors\' faces look kind and relaxed.',
            },
            {
              do: 'Swap it for a deep blue filter',
              ask: 'What does the same scene feel like now?',
              replies: [
                'Cold, like night or sadness',
                'Hot, like a summer noon',
                'Exactly the same as before',
              ],
              right: 0,
              why: 'Blue light tends to read as cool, night or sorrow, while amber reads as warm. Light changes mood without changing a single word of the play.',
            },
          ],
          record: 'In your own words: what show would you light in amber, and which in blue? Why?',
          after: 'That is light doing the acting. A good designer lets you feel the scene before an actor says a word.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between the director, a designer, and the stage manager?',
          look: ['director', 'designer', 'stage manager', 'cue', 'vision'],
          model: 'The director decides what the show means and guides the actors and designers toward one idea. A designer builds one part of what you see or hear, like set, costume, light or sound. The stage manager runs rehearsals and calls every cue during the show so it runs the same each night.',
        },
      },
    ],
    recap: [
      'The playwright writes the script; the director decides what the production means.',
      'Designers shape the set, costumes, lighting and sound, working toward one shared idea.',
      'Crews build, hang, find and dress everything the audience sees.',
      'The stage manager runs rehearsals, keeps the prompt book and calls every cue.',
    ],
    words: [
      { term: 'playwright', means: 'the person who writes a play' },
      { term: 'director', means: 'the person who shapes the whole production and guides the actors' },
      { term: 'designer', means: 'a specialist for set, costume, lighting or sound' },
      { term: 'stage manager', means: 'the person who runs rehearsals and calls the show from the prompt book' },
      { term: 'cue', means: 'a signal to start a light, sound or scenery change' },
      { term: 'prompt book', means: 'the marked copy of the script that holds every cue' },
      { term: 'crew', means: 'the backstage workers who build, run and move the show' },
    ],
    homework: {
      deed: 'Read the credits of a show or film and list five jobs',
      how: 'Watch the credits of a film or the program of a play. Pick five jobs you did not know about, such as dresser, props master or sound designer, and write one line on what you think each does. Then look up two of them to see if you were right.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'thea101-4',
    title: 'Reading and reviewing a play',
    minutes: 13,
    goals: [
      'Read a play script and tell dialogue from stage directions',
      'Describe, interpret and judge a performance',
      'Write a short, fair review of a performance',
    ],
    steps: [
      {
        say: 'A play on the page looks strange at first. It is not a story. It is a plan for people to act out. Today you learn to read one and review one.',
        board: {
          title: 'THEA 101 · Lesson 4: Reading and reviewing',
          lines: [
            'A script: dialogue + stage directions',
            'Read for want, conflict and action',
            'A review: describe, interpret, judge',
            'Give reasons, not just opinions',
          ],
        },
      },
      {
        say: 'Here is how a script is laid out. Each character\'s name comes before the lines, usually in capitals. Stage directions describe actions.',
        board: {
          title: 'A script page',
          lines: [
            'MARA: (entering, out of breath) Did you see him?',
            'JOE: (not looking up) See who?',
            'MARA: (crossing to the window) The man at the gate.',
            '(A long silence. JOE puts down his book.)',
          ],
        },
      },
      { say: 'Words in parentheses and plain lines like "A long silence" are stage directions. They are for the makers of the show, not for the actors to say.' },
      {
        say: 'Compare two ways to write the same thing. One is a novel and one is a script. The script leaves the thoughts out, because the actors must show them.',
        board: {
          title: 'Novel versus script',
          lines: [
            'Novel: "Mara felt afraid of the man at the gate."',
            'Script: MARA: (glancing at the door) Did you lock it?',
            'The script shows the fear in what she does and says',
            'Actors and directors fill in the rest',
          ],
        },
      },
      { say: 'Scripts are divided into acts, and acts into scenes. A scene usually takes place in one setting and time, and changes when the place or time jumps.' },
      {
        check: {
          ask: 'In this script line, which part is a stage direction? "JOE: (not looking up) See who?"',
          replies: [
            'JOE',
            '(not looking up)',
            'See who?',
          ],
          right: 1,
          why: 'The name tells us who speaks, and "See who?" is the spoken line. The words in parentheses tell the actor how to act and are never said aloud.',
        },
      },
      { say: 'When you read a script, do not just follow the plot. Ask what each character wants, who or what is in the way, and what each line is really doing.' },
      { say: 'In that little scene, Mara wants Joe to react, and Joe is avoiding it. The dialogue is polite, but the subtext, what lies under the words, is tension.' },
      { say: 'Now reviews. A review is not a plot summary and it is not only "I loved it." A good review gives readers a picture, an interpretation and a verdict.' },
      {
        say: 'Think of it in three steps. First describe what you saw. Then interpret what it meant or how it worked. Then judge: was it good, and why?',
        board: {
          title: 'The review, in three steps',
          lines: [
            '1. Describe: what happened on stage',
            '2. Interpret: what it meant, how it worked',
            '3. Judge: was it effective? Give reasons',
            'Name specifics: an actor, a light, a moment',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the strongest part of a review?',
          replies: [
            'The play was good and I liked it a lot.',
            'In the second scene, a single red light on the empty chair made the loss feel real.',
            'The play has three acts and lasts two hours.',
          ],
          right: 1,
          why: 'It names a specific moment, a light, and shows its effect. "I liked it" gives no reasons, and run time is a fact, not a judgment.',
        },
      },
      { say: 'Reading aloud matters. A script is written to be heard, and a line that looks dull on the page can come alive in a voice.' },
      { say: 'Watch out for the plot-summary trap. Readers can look up the story. Your review should tell them what it was like to be in the room.' },
      { say: 'Be fair. You can dislike a show and still be specific and respectful. Critique the choices, not the people, and say what worked too.' },
      {
        lab: {
          title: 'Reading a scene aloud',
          at: 0,
          intro: 'Back to the table. Here is a short scene on one sheet. Read it out loud with me, then we will decide what it is about.',
          steps: [
            {
              do: 'Read Mara\'s and Joe\'s lines out loud, flat',
              see: 'Read without feeling, the lines sound like two people talking about a stranger. Nothing seems to be at stake.',
            },
            {
              do: 'Read them again, with Mara desperate and Joe avoiding',
              see: 'Now the scene crackles. The same words feel loaded. Joe\'s "See who?" sounds like a door closing.',
            },
            {
              do: 'Decide what Mara wants',
              ask: 'What does Mara want in this scene?',
              replies: [
                'She wants Joe to take her seriously and act',
                'She wants to know the time',
                'She wants to leave the house for good',
              ],
              right: 0,
              why: 'Mara keeps pushing, and Joe keeps dodging. Her want is clear from what she does: she wants Joe to face what she saw. The script does not say it aloud, so you find it by reading closely.',
            },
          ],
          record: 'In your own words: what changed between the flat reading and the second one?',
          after: 'Reading for want and conflict is the first thing every actor and director does with a script.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a show or film you saw recently. Write one sentence that describes a moment, and one that judges it with a reason.',
          example: 'Describe: the hero stood silent in the rain. Judge: it worked because nobody spoke, so we felt how alone he was.',
        },
      },
      {
        code: {
          title: 'Write a short review',
          kind: 'write',
          prompt: 'Write a review paragraph of any performance you have seen (a play, school show, concert or film). Describe one moment, say what it did, and give a verdict with a reason.',
          starter: 'It was good. I liked it.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Gives a verdict with a reason (because, since, made me...)', uses: '\\b(because|since|so that|which made|made me|made the)\\b', flags: 'i' },
            { name: 'Names something from the show', uses: '\\b(scene|actor|actress|light|lighting|set|costume|music|sound|stage|moment|song|character|cast)\\b', flags: 'i' },
            { name: 'Not just "good" and "liked"', lacks: '^(It was good\\. I liked it\\.?)$', flags: 'i' },
          ],
          hints: [
            'Start by describing one specific moment: who was on stage, what they did, what the light or sound was doing.',
            'Then add a judgment with a reason: "It worked because..." or "It fell flat because...". End with a verdict.',
          ],
          solution: 'In the school production I saw last spring, the final scene stopped me. The lead actor stood alone at center stage while a single white light narrowed around him. He said his last line almost in a whisper, and the whole room went quiet. It worked because he did not push the moment. He trusted the silence, and the audience felt it too. The weaker part was the middle, where the scene changes dragged. Overall the show earned its ending, and I would recommend it.',
          review: 'Does the review describe a specific moment, interpret what it did, and give a reasoned verdict? It should be fair, name specifics, and not simply summarize the plot or say "good".',
          after: 'That is a real review. Critics do exactly this, and your opinion now has reasons behind it.',
        },
      },
    ],
    recap: [
      'A script has dialogue and stage directions; stage directions are not spoken.',
      'Read a script for what each character wants, what blocks them, and what lies under the words.',
      'A review describes, interprets and judges, with specific moments and reasons.',
      'Be fair: critique the choices on stage, and say what worked as well as what did not.',
    ],
    words: [
      { term: 'dialogue', means: 'the words characters speak to each other' },
      { term: 'stage directions', means: 'the script\'s notes about actions and settings, not spoken aloud' },
      { term: 'act', means: 'a main division of a play, made up of one or more scenes' },
      { term: 'scene', means: 'a section of a play that happens in one place and time' },
      { term: 'subtext', means: 'the meaning underneath what characters actually say' },
      { term: 'review', means: 'a written opinion of a performance, backed with reasons' },
    ],
    homework: {
      deed: 'Read a ten-minute play and write a 100-word review',
      how: 'Find a short play script or scene online, from a school drama site or the public domain. Read it out loud once. Underline one stage direction and one line of subtext. Then write 100 words: describe one moment, say what it does, and give a verdict.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'thea101-5',
    title: 'Reading a scene closely: want, obstacle, tactic',
    minutes: 13,
    goals: [
      'Say what a character wants in one active sentence',
      'Name the obstacle in the way and the tactic used against it',
      'Mark where a scene turns into a new beat',
    ],
    steps: [
      {
        say: 'In Lesson 4 you read a script for want and conflict. Today we practice it on a fresh scene until you can do it fast and with confidence.',
        board: {
          title: 'THEA 101 · Lesson 5: Reading a scene closely',
          lines: [
            'Want: what the character is trying to get',
            'Obstacle: what stands in the way',
            'Tactic: what the character does about it',
            'Beat: one stretch of action with one tactic',
          ],
        },
      },
      { say: 'Here is a short scene I wrote for class. Read it slowly. Do not ask what happens. Ask what each person is trying to get.' },
      {
        say: 'Two people in a kitchen. Nora has a letter. Ben has a pot on the stove.',
        board: {
          title: 'The scene: "The Letter"',
          lines: [
            'NORA: (holding an envelope) It came this morning.',
            'BEN: (not looking up) Leave it on the table.',
            'NORA: It\'s from the county.   BEN: Then it can wait.',
            'NORA: (sitting) It\'s the third one.',
            'BEN: (stirring) Supper\'s at six.',
          ],
        },
      },
      { say: 'Nobody says what is in the letter. Nobody says what they feel. Yet you already sense a fight. That gap is where actors do their work.' },
      {
        say: 'A want is stated as a verb, something the character does to the other person. "Nora wants to make Ben open the letter." Not "Nora is worried."',
        board: {
          title: 'Stating a want',
          lines: [
            'Weak: "Nora is anxious about the letter."',
            'Strong: "Nora wants to make Ben open it with her."',
            'Use: to make, to get, to stop, to convince',
            'Aim it at the OTHER character',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best statement of Ben\'s want in this scene?',
          replies: [
            'Ben wants to avoid the letter by changing the subject',
            'Ben is sad and tired',
            'Ben wants to cook a good supper',
          ],
          right: 0,
          why: 'It is an action aimed at Nora. "Sad and tired" is a feeling, and cooking is only what his hands are doing. His lines keep steering away from the letter.',
        },
      },
      { say: 'Next, the obstacle. It is whatever stops the character from getting the want. For Nora, the obstacle is Ben himself, and his refusal to look up.' },
      { say: 'Obstacles can also be inside a person, like fear or pride. Ben may be avoiding the letter because he is afraid of what it says.' },
      { say: 'The tactic is how a character goes after the want. At first Nora just informs: "It came this morning." That is a gentle tactic. It does not work.' },
      { say: 'When a tactic fails, people try another. Nora sits down and says "It\'s the third one." Now she presses. She is making it harder to ignore.' },
      {
        say: 'That change of tactic is a beat. A beat is a stretch of the scene with one tactic, and it ends when the tactic or the want shifts.',
        board: {
          title: 'Beats in "The Letter"',
          lines: [
            'Beat 1: Nora informs, Ben deflects',
            'Beat 2: Nora presses (she sits: "the third one")',
            'Beat 3: Ben shuts it down ("Supper\'s at six")',
            'A tactic changes? A new beat begins.',
          ],
        },
      },
      {
        check: {
          ask: 'In a different scene a girl begs her father for the car, then threatens to walk, then goes quiet. How many tactics did she use?',
          replies: [
            'One: she wants the car',
            'Three: beg, threaten, go quiet',
            'None: she never gets the car',
          ],
          right: 1,
          why: 'The want stays the same, the car. Each new way of going after it is a tactic, and each change likely starts a new beat.',
        },
      },
      {
        lab: {
          title: 'Marking the beats',
          at: 0,
          intro: 'Come to the table. The scene is laid out on one sheet with a pencil beside it. Let us mark it the way a director does.',
          steps: [
            {
              do: 'Underline each character\'s first line',
              see: 'Nora\'s opener is a plain report. Ben\'s answer is a command that closes the topic. Already you can see she wants more than he will give.',
            },
            {
              do: 'Find the line where Nora\'s tactic changes',
              ask: 'Which line starts a new beat?',
              replies: [
                'NORA: It came this morning.',
                'NORA: (sitting) It\'s the third one.',
                'BEN: Supper\'s at six.',
              ],
              right: 1,
              why: 'Before it she only informs. With "the third one" she sits and applies pressure. The shift from informing to pressing is the new beat.',
            },
            {
              do: 'Draw a line across the page at that spot',
              see: 'The page now has chunks. Each one has a different feel: the first light, the second tight, the last closed. That is how you break a scene into rehearsal pieces.',
            },
          ],
          record: 'In your own words: what makes a beat end?',
          after: 'Directors rehearse a scene beat by beat, not line by line. You just marked a rehearsal plan.',
        },
      },
      { say: 'A common mistake is playing the feeling, not the want. An actor playing "sad" gets stuck. One playing "get Ben to open it" always has something to do.' },
      { say: 'Here is a quick test of a good want. Could the other character say yes or no to it? If so, you have an action you can play.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick a scene from a movie or show you know. Write one character\'s want as a verb aimed at someone, and the obstacle in the way.',
          example: 'In the heist scene, Rosa wants to convince Dan to stay. The obstacle is that Dan already told his wife he is done.',
        },
      },
      {
        code: {
          title: 'Find the wants in a new scene',
          kind: 'write',
          prompt: 'Read the scene below, then write three to five sentences: what Dev wants, what Mia wants, and what stands in the way.\n\nDEV: (counting coins on the counter) It\'s forty short.\nMIA: (taking her coat from the hook) Then I\'ll find the forty.\nDEV: By Friday?\nMIA: (at the door) Tell Mom I went to rehearsal.',
          starter: 'They talk about money.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '35 to 110 words', words: [35, 110] },
            { name: 'Names both Dev and Mia', uses: '(?=[\\s\\S]*\\bDev\\b)(?=[\\s\\S]*\\bMia\\b)' },
            { name: 'States a want with "wants"', uses: '\\bwants?\\b', flags: 'i' },
            { name: 'Names an obstacle', uses: '\\b(obstacle|blocks?|stands in the way|stops?|prevents?|but)\\b', flags: 'i' },
          ],
          hints: [
            'Start with Dev: "Dev wants to make Mia ..." Use a verb aimed at her, not a feeling.',
            'Then Mia, then the obstacle: "Mia wants to leave without explaining. What stands in the way is ..."',
          ],
          solution: 'Dev wants to make Mia face the money problem before she leaves. Mia wants to get out of the house without a fight, and she hides behind a promise to find the money. What stands in the way is that each needs the other to go along: Dev will not let it drop, and Mia will not admit where the forty will come from. Her last line is a dodge, so Dev loses this round.',
          review: 'Does the student state each want as an action aimed at the other character (not a feeling), name an obstacle, and use the scene\'s actual lines as evidence?',
          after: 'Good. A want you can act and an obstacle you can feel: that is the base of every scene.',
        },
      },
    ],
    recap: [
      'State a want as a verb aimed at the other character, not as a feeling.',
      'An obstacle stands in the way; a tactic is what the character does about it.',
      'A new tactic usually starts a new beat, and directors rehearse beat by beat.',
      'Play the want, not the feeling, and the actor always has something to do.',
    ],
    words: [
      { term: 'objective', means: 'what a character wants in a scene, stated as an action' },
      { term: 'obstacle', means: 'whatever stands in the way of the objective' },
      { term: 'tactic', means: 'what a character does to get what they want' },
      { term: 'beat', means: 'a stretch of a scene with one tactic, ending when it shifts' },
      { term: 'deflect', means: 'to steer a conversation away from what someone is pushing' },
    ],
    homework: {
      deed: 'Mark the wants and beats in a one-page scene',
      how: '1. Find a short scene in a play or screenplay (ten to fifteen lines is plenty).\n2. Print it or copy it by hand.\n3. Write each character\'s want in the margin as a verb aimed at the other person.\n4. Draw a line wherever a tactic changes and label each beat in three words.\n5. Keep the marked page. It is your first rehearsal sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'thea101-6',
    title: 'Fixing a weak review',
    minutes: 12,
    goals: [
      'Spot the four common faults in a weak review',
      'Rewrite a vague line into one with a specific moment and a reason',
      'Check your own review against a short checklist before you share it',
    ],
    steps: [
      {
        say: 'You wrote a first review in Lesson 4. Today you practice the harder skill, editing. Good reviewers rewrite. We will fix a weak one together.',
        board: {
          title: 'THEA 101 · Lesson 6: Fixing a weak review',
          lines: [
            'Four common faults:',
            '1. Plot summary instead of experience',
            '2. Vague praise: "great", "amazing"',
            '3. A verdict with no reason',
            '4. Attacking people instead of choices',
          ],
        },
      },
      {
        say: 'Here is a weak review of a school play. Read it with a red pencil in your mind.',
        board: {
          title: 'A weak review',
          lines: [
            'The play is about a family who loses their farm.',
            'First the father tells them, then they argue,',
            'then they move. The acting was amazing and',
            'the lights were great. I loved it. Five stars.',
          ],
        },
      },
      { say: 'Fault one: it is a summary. Anyone can read the story on the program. The review never says what it was like to sit there.' },
      { say: 'Fault two: "amazing" and "great" are empty. They do not tell a reader which actor, which moment, or what the lights did.' },
      { say: 'Fault three: "I loved it" is a verdict with no reason. The reader cannot tell whether to trust you or not.' },
      { say: 'A good fix keeps your opinion. It only adds the evidence, so the reader can see why you feel as you do.' },
      {
        check: {
          ask: 'Which fault does "The costumes were beautiful" show?',
          replies: [
            'Plot summary',
            'Vague praise: it names no costume and no effect',
            'Attacking a person',
          ],
          right: 1,
          why: 'It says something is good but not what, or how it worked. A fix names a costume and what it did: "The frayed gray coat showed how long he had worn it."',
        },
      },
      {
        say: 'Here is the repair. Take any vague line and ask three questions: Which one? What did it do? So what? Then rewrite.',
        board: {
          title: 'The repair: Which? What? So what?',
          lines: [
            'Vague: "The lights were great."',
            'Which? The slow fade in the last scene',
            'What did it do? It left the father alone in a patch',
            'So what? We felt the house was already gone',
          ],
        },
      },
      { say: 'Put together: "In the last scene the lights faded slowly until only the father was lit, and the empty room around him made the loss real."' },
      {
        check: {
          ask: 'Which rewrite is best for "The acting was amazing"?',
          replies: [
            'The acting was amazing and the whole cast was fantastic.',
            'The lead actor spoke her last line softly, so the quiet room leaned in to hear it.',
            'The actors were in the play for two hours.',
          ],
          right: 1,
          why: 'It names a person, a moment and an effect. The first only repeats the praise louder, and the third states a fact, not an experience.',
        },
      },
      { say: 'Now fault four. You may dislike a show, but critique the choices, not the people. "The scene changes dragged" is fair. "The crew is lazy" is not.' },
      { say: 'Fair critics also say what worked. Praise that is specific shows readers you were paying attention, which makes your criticism count.' },
      { say: 'Reviews also have readers. Write for someone who has not seen the show, and they will thank you for every picture you give them.' },
      {
        say: 'A last check before you share any review. Does it have a specific moment, a reason, a fair tone, and more experience than plot?',
        board: {
          title: 'Before you share a review',
          lines: [
            'A specific moment, named',
            'A reason for every verdict',
            'Fair: choices, not people',
            'More experience than plot',
          ],
        },
      },
      {
        check: {
          ask: 'A review says, "The director is clueless." What is the best fix?',
          replies: [
            'Keep it. Strong words show confidence',
            'Name the choice: "Staging the fight upstage hid the actors\' faces."',
            'Delete the whole review',
          ],
          right: 1,
          why: 'Naming the choice and its effect is specific and fair. It criticizes a decision, not a person, and the reader can judge it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Take one vague line you have said or written about a show ("it was great"). Rewrite it using Which? What did it do? So what?',
          example: 'Vague: the music was great. Better: the cello in the funeral scene played one long note, which made everyone hold their breath.',
        },
      },
      {
        code: {
          title: 'Rewrite the weak review',
          kind: 'write',
          prompt: 'Rewrite the weak review above, or one like it, into a review of 70 to 130 words. Keep the verdict, but add at least two specific moments and two reasons.',
          starter: 'The play is about a family who loses their farm. The acting was amazing and the lights were great. I loved it. Five stars.',
          tests: [
            { name: '70 to 130 words', words: [70, 130] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'At least two reasons (because, so, which made)', count: '\\b(because|so that|which made|which left|made the|made us|made me|so the)\\b', min: 2, flags: 'i' },
            { name: 'Names something on stage', uses: '\\b(scene|actor|actress|light|lights|lighting|set|costume|music|sound|stage|moment|character|cast)\\b', flags: 'i' },
            { name: 'No "amazing" or "great"', lacks: '\\b(amazing|great|fantastic)\\b', flags: 'i' },
          ],
          hints: [
            'Find one moment (a line, a light, a movement) and describe it in a sentence. Then say what it did: "...which made the room go quiet."',
            'Do this twice. Finish with a one-sentence verdict and a reason, not stars.',
          ],
          solution: 'The last scene of this school play stayed with me. The father stood alone in the kitchen while the lights faded slowly, so the empty chairs around him disappeared one at a time. The room went still because nobody onstage said a word. Earlier, the daughter delivered her goodbye almost in a whisper, which made the scene feel private, as if we were listening through a wall. The scene changes in the middle dragged, and the sound of moving furniture pulled me out of the story. Still, the quiet ending earned my respect. I would recommend this show.',
          review: 'Does the rewrite replace vague praise with specific moments and effects, give reasons for the verdict, stay fair in tone, and spend more words on experience than on plot?',
          after: 'That is the same review, but now a reader can picture the room. This is the difference between a fan and a critic.',
        },
      },
    ],
    recap: [
      'Weak reviews summarize the plot, praise vaguely, give no reason, or attack people.',
      'Repair a vague line by asking: Which one? What did it do? So what?',
      'Critique the choices on stage, not the people, and say what worked too.',
      'Check your review for a moment, a reason, a fair tone and more experience than plot.',
    ],
    words: [
      { term: 'vague', means: 'too general to tell the reader anything specific' },
      { term: 'verdict', means: 'the judgment at the end: whether it worked, and why' },
      { term: 'critique', means: 'a careful, fair judgment of choices and their effects' },
      { term: 'specific', means: 'naming the exact moment, person or thing' },
    ],
    homework: {
      deed: 'Rewrite a weak review of your own',
      how: '1. Find a short review you wrote or any online review of a show, film or concert that uses vague praise.\n2. Mark every vague word and every sentence that only summarizes the plot.\n3. Rewrite it in 80 to 120 words using Which? What did it do? So what?\n4. Read both versions aloud and note what the second one adds.\n5. Save both so you can show the change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'thea101-7',
    title: 'Ground plans, scale and calling a cue',
    minutes: 14,
    goals: [
      'Read a scale ground plan and turn drawn inches into real feet',
      'Place furniture on a plan using stage directions',
      'Say the standard words for calling a cue: standby, then go',
    ],
    steps: [
      {
        say: 'Before anyone builds a set, someone draws it from above. That drawing is a ground plan. Today you read one and then call a cue like a stage manager.',
        board: {
          title: 'THEA 101 · Lesson 7: Ground plans and cues',
          lines: [
            'Ground plan: the set seen from directly above',
            'Drawn to scale, so inches stand for feet',
            'Center line: splits the stage left from right',
            'Cues: standby first, then go',
          ],
        },
      },
      { say: 'Every drawing on a ground plan is flat and small. A scale tells you how small. It is a fixed ratio between the drawing and the real thing.' },
      {
        say: 'A common scale for stage plans is one-half inch to one foot. Another is one-quarter inch to one foot, for larger stages. The title block says which.',
        board: {
          title: 'Reading the scale',
          lines: [
            'Scale 1/2" = 1\'-0" means: half an inch drawn',
            'is one real foot',
            '1 inch drawn = 2 feet real',
            '3 inches drawn = 6 feet real',
          ],
        },
      },
      {
        solve: {
          title: 'Draw to feet',
          prompt: 'On a plan at 1/2" = 1\'-0", a door is drawn 1 1/2 inches wide. How many feet wide is the real door?',
          answer: 3,
          unit: 'feet',
          accept: ['3 ft', '3 feet', '3.0'],
          hints: [
            'Half an inch is one foot. How many halves fit in 1 1/2 inches?',
            'There are three half-inches in 1 1/2 inches, so three feet.',
          ],
          solution: 'Half an inch = 1 foot, so each inch = 2 feet. 1.5 inches × 2 = 3 feet. A standard door is about 3 feet wide.',
          after: 'Yes. Always check the scale first. A ground plan with no scale is only a sketch.',
        },
      },
      { say: 'Next, the center line. A dashed line runs from the back wall to the audience through the middle of the stage. Positions are measured from it.' },
      {
        check: {
          ask: 'A sofa is drawn 4 feet stage left of the center line. In real life, where is it?',
          replies: [
            'Four feet to the actor\'s left of the middle',
            'Four feet to the audience\'s left of the middle',
            'Four feet upstage of the middle',
          ],
          right: 0,
          why: 'Stage left is the actor\'s left, facing the audience. Four feet "stage left of the center line" is sideways, not toward the back wall.',
        },
      },
      { say: 'Why draw first? Moving a wall on paper costs an eraser. Moving it after it is built costs wood, paint and a whole night of work.' },
      { say: 'Sizes matter too. A chair is about a foot and a half across, so you can check any drawing against things you already know.' },
      { say: 'Ground plans come with a legend too, a key that says what each symbol means: a door swing, a stair, a platform with its height.' },
      { say: 'A designer also draws the plaster line, the line of the proscenium wall, and the sightlines, which show which seats see what.' },
      { say: 'If a sofa is placed where the sightline cuts behind a wall, people in the side seats see nothing. Good designers check sightlines before building.' },
      {
        say: 'Now cues. A cue is a signal for a change: a light, a sound, scenery. The stage manager calls them in a set rhythm so no one is surprised.',
        board: {
          title: 'Calling a cue',
          lines: [
            '"Standby light cue 12" = get ready',
            '(a pause, until the moment in the script)',
            '"Light cue 12, go." = do it now',
            'Short, calm and always the same words',
          ],
        },
      },
      {
        say: 'Standby gives the operator a few seconds to place a hand on the button. Go means act at once. Nobody says "maybe" or "whenever."',
        board: {
          title: 'The cue sheet line',
          lines: [
            'Cue number: Lx 12 (light) or Sd 5 (sound)',
            'Where: the line or action that triggers it',
            'What: fade stage to black, 3 seconds',
            'The stage manager writes it in the prompt book',
          ],
        },
      },
      {
        lab: {
          title: 'Calling three cues',
          at: 1,
          intro: 'Come into the wings with Marcus. He has the prompt book open. He will let you call a few cues out loud.',
          steps: [
            {
              do: 'Read the first cue in the book',
              see: 'It says: "Lx 12, on the line \'I will not go back\', fade stage lights to black, 3 seconds." Marcus nods for you to begin.',
            },
            {
              do: 'Say the warning for cue 12',
              ask: 'What do you say first?',
              replies: [
                '"Light cue 12, go."',
                '"Standby light cue 12."',
                '"Lights, please."',
              ],
              right: 1,
              why: 'The warning always comes first so the operator can be ready. "Go" comes only at the exact moment in the script.',
            },
            {
              do: 'Wait for the line, then call the cue',
              see: 'The actor speaks the line. You say, "Light cue 12, go," and above you the stage fades smoothly to black. Marcus smiles: "Not a second late."',
            },
            {
              do: 'Mark the cue in the book with a pencil',
              see: 'You write "Lx 12 GO" in the margin beside the line. The next stage manager could run the show from your page.',
            },
          ],
          record: 'In your own words: why does the stage manager always say standby before go?',
          after: 'That is the job. The audience never hears a stage manager, only the right thing happening at the right instant.',
        },
      },
      {
        check: {
          ask: 'You hear "Go" called with no standby before it. What is the problem?',
          replies: [
            'None. Go is the only word that matters',
            'The operator had no warning and may be caught off guard',
            'The actors will forget their lines',
          ],
          right: 1,
          why: 'Standby gives the operator a few seconds to be ready. Without it, even a skilled crew can miss the moment or jump at the wrong time.',
        },
      },
      { say: 'A common mistake on a plan is forgetting the scale and measuring in the wrong units. Another is calling "go" with no standby, which startles the crew.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'How far across?',
          prompt: 'On a plan at 1/4" = 1\'-0", two chairs are drawn 3 inches apart. How many feet apart are the real chairs?',
          answer: 12,
          unit: 'feet',
          accept: ['12 ft', '12 feet'],
          hints: [
            'A quarter inch is one foot. How many quarter-inches fit in 3 inches?',
            'There are four quarter-inches in each inch, so 4 × 3 feet.',
          ],
          solution: 'A quarter inch = 1 foot, so each inch = 4 feet. 3 inches × 4 = 12 feet.',
          after: 'Right. On a bigger stage the same drawing size means more feet, which is why the scale in the title block matters.',
        },
      },
      {
        note: {
          prompt: 'Write the exact words you would say to call a sound cue number 5 where a door slams. Include the warning and the go.',
          example: 'Standby sound cue 5. ... Sound cue 5, go.',
        },
      },
    ],
    recap: [
      'A ground plan is the set seen from above, drawn to a scale such as 1/2" = 1\'.',
      'Multiply drawn inches by the scale to find real feet, and always check the title block.',
      'Measure left and right from the center line, and check sightlines before building.',
      'Call cues in two parts: "Standby…" then "…go" at the exact moment.',
    ],
    words: [
      { term: 'ground plan', means: 'a scale drawing of a set seen from directly above' },
      { term: 'scale', means: 'the ratio between drawn size and real size, such as 1/2 inch to a foot' },
      { term: 'center line', means: 'the imaginary line down the middle of the stage, front to back' },
      { term: 'sightline', means: 'the line of sight from a seat to the stage, showing what can be seen' },
      { term: 'cue', means: 'a signal for a change in lights, sound or scenery' },
      { term: 'standby', means: 'the warning given before a cue so the operator is ready' },
    ],
    homework: {
      deed: 'Draw a ground plan of one room to scale',
      how: '1. Choose a room at home and measure its length and width with a tape measure or by counting your steps.\n2. Pick a scale (one square of graph paper = one foot works well).\n3. Draw the room from above with the door, windows and three pieces of furniture, and label the scale.\n4. Draw a dashed center line and mark which way is downstage.\n5. Keep the plan to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'thea101-8',
    title: 'Telling periods apart from the clues',
    minutes: 12,
    goals: [
      'Use a stage\'s clues to tell the Greek, Elizabethan and realistic styles apart',
      'Explain why a period\'s stage shaped how its plays were written',
      'Describe how one scene would change if staged in each period',
    ],
    steps: [
      {
        say: 'In Lesson 2 you met the big periods. Today you work like a detective. Given a few clues, you name the period and say why.',
        board: {
          title: 'THEA 101 · Lesson 8: Periods from clues',
          lines: [
            'Greek: open air, masks, chorus, daylight festival',
            'Elizabethan: bare stage, daylight, words paint the scene',
            'Realism: box set, an invisible "fourth wall"',
            'Clues: light, scenery, who acts, how the words work',
          ],
        },
      },
      { say: 'The key idea: the stage shapes the writing. A playwright writes for the theater that exists, with its light, its space and its audience.' },
      {
        say: 'Start with Athens in the fifth century BCE. Plays were performed outdoors at a festival for the god Dionysus, in daylight, to a huge hillside.',
        board: {
          title: 'Clues: ancient Athens',
          lines: [
            'Open-air hillside, daytime festival',
            'Masks, so far seats could read each face',
            'A chorus that sings, dances and comments',
            'Violence happens offstage and is reported',
          ],
        },
      },
      { say: 'Why offstage violence? Greek plays kept it offstage by custom, and masks and a huge crowd made fighting hard to show.' },
      { say: 'So a messenger described it. In Oedipus, the blinding is reported that way.' },
      {
        check: {
          ask: 'A play has a masked chorus and a messenger who describes a death. Which stage most likely fits?',
          replies: [
            'An ancient Athenian open-air theater',
            'A modern living-room box set',
            'A black box with lights hung overhead',
          ],
          right: 0,
          why: 'Masks, a chorus and reported violence are Greek habits. A box set shows a realistic room, and fighting would be shown on stage there.',
        },
      },
      {
        say: 'Now London, the late 1500s. The Globe was an open-air playhouse. Plays happened in the afternoon with no stage lights, and little scenery.',
        board: {
          title: 'Clues: Elizabethan London',
          lines: [
            'Open-air playhouse, afternoon daylight',
            'A bare platform with few props',
            'All-male companies; boys played women',
            'Speech tells the audience where and when',
          ],
        },
      },
      { say: 'When a character says "How dark the night is," the audience takes his word for it, though it is bright afternoon. Language did the work of the lights.' },
      {
        say: 'Last, realism, late 1800s. Gas, then electric light, let a theater go dark and shape the picture. The set became a real room with a missing wall.',
        board: {
          title: 'Clues: realism',
          lines: [
            'A box set: three walls, the fourth is the audience',
            'Electric light controls mood and time',
            'Ordinary people, everyday speech',
            'Detail: real objects, real doors',
          ],
        },
      },
      {
        check: {
          ask: 'A script says: "(The kitchen. Morning light through the window. NORA stirs a pot.)" Which period shows?',
          replies: [
            'Greek, because of the morning',
            'Elizabethan, because of the pot',
            'Realism, because it describes a real room with its light',
            'Medieval pageant, because of the stirring',
          ],
          right: 2,
          why: 'Detailed setting and controlled light belong to realism. A Greek or Elizabethan playwright would have had a character say where they were.',
        },
      },
      { say: 'The musical later joined song, dance and story into one show.' },
      { say: 'In Oklahoma! (1943), often called the first fully integrated musical, the songs push the plot.' },
      { say: 'Here is the real skill. Take one scene and ask how each period would stage it. The scene stays the same. The theater changes everything around it.' },
      { say: 'Take a quarrel that ends in a death. Greek: a messenger reports it. Elizabethan: the actors fight on a bare platform and words set the night.' },
      { say: 'Realism would show the room, the lamp, the door slamming. Modern directors can mix all of these on purpose, borrowing a mask or a bare stage.' },
      { say: 'Always check the clues against each other. One clue can mislead you, but three together almost never do.' },
      {
        solve: {
          title: 'Name the period',
          prompt: 'A playhouse is open to the sky and has no lights. Boys play the women. A character says, "This is the forest, and it is midnight," and the audience believes him. In one word, which style of theater is this?',
          answer: 'Elizabethan',
          accept: ['elizabethan', 'Shakespearean', 'shakespeare'],
          hints: [
            'Daylight, no lights, boys in women\'s roles: which London theater is that?',
            'The word starts with E and names the English queen of the age.',
          ],
          solution: 'Open-air playhouse, no lighting, all-male cast and speech that sets the scene: the Elizabethan theater of Shakespeare\'s time.',
          after: 'Yes. Four clues, one answer. Always give the clues, not just the name.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick one period. Write two clues from its stage and one way those clues shaped how plays were written.',
          example: 'Greek: masks and a huge hillside. So actors used big gestures and the words had to be clear.',
        },
      },
      {
        code: {
          title: 'One scene, two stages',
          kind: 'write',
          prompt: 'A man learns that his friend has betrayed him. In four to six sentences, describe how this scene would be staged in two different periods (Greek, Elizabethan or realism). Name the period each time.',
          starter: 'He is sad.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 130 words', words: [45, 130] },
            { name: 'Names at least two periods', count: '\\b(Greek|Greece|Athens|Athenian|Elizabethan|Shakespear\\w*|realism|realistic|realist)\\b', min: 2, flags: 'i' },
            { name: 'Mentions a staging clue', uses: '\\b(mask|masks|chorus|messenger|box set|walls?|lights?|lighting|bare|platform|words|daylight|offstage)\\b', flags: 'i' },
          ],
          hints: [
            'Choose two periods. For each, think: who speaks, what is on stage, and how does the audience know where we are?',
            'Try: "In a Greek play a messenger would report the betrayal. In a realistic play, we would see the man read the letter in his kitchen."',
          ],
          solution: 'In a Greek play, the news would come from a messenger who steps forward and describes what happened. The masked chorus would answer with a song that tells the audience how to feel. In a realistic play, the same scene would happen inside a box set of a kitchen. We would see the man read a letter under a warm lamp, and the electric light would dim slowly as he understands. The story is the same, but the theater changes how we learn it.',
          review: 'Does the student correctly name two periods and give at least one stage clue for each (masks, chorus, messenger, bare stage, box set, lighting), and show how the stage changes the staging?',
          after: 'Exactly. The theater itself is a collaborator. That is why directors study history before they stage anything.',
        },
      },
    ],
    recap: [
      'The stage shapes the writing. Playwrights write for the theater that exists.',
      'Greek: open air, masks, chorus, reported violence. Elizabethan: bare stage, daylight, words set the scene.',
      'Realism: a box set, controlled light, everyday speech and real objects.',
      'When you name a period, name the clues that prove it.',
    ],
    words: [
      { term: 'chorus', means: 'in Greek plays, a group that sings, dances and comments on the action' },
      { term: 'messenger', means: 'a character who reports offstage events, such as a death' },
      { term: 'box set', means: 'a realistic set of three walls, with the fourth wall open to the audience' },
      { term: 'fourth wall', means: 'the invisible wall between the actors and the audience in realism' },
      { term: 'Elizabethan', means: 'of England in the late 1500s, the time of Shakespeare' },
    ],
    homework: {
      deed: 'Write a clue sheet for three theater periods',
      how: '1. Make three columns on a page: Greek, Elizabethan, Realism.\n2. Under each, list four clues that tell you the period (the stage, light, actors, how the words work).\n3. Pick a scene from a play or film you know and write two sentences on how each period would stage it.\n4. Check one fact in each column against a library book or a trusted encyclopedia site.\n5. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'thea101-9',
    title: 'The rehearsal report',
    minutes: 13,
    goals: [
      'Say what a rehearsal report is for and who reads it',
      'Turn messy rehearsal notes into a clear report by department',
      'Keep a report factual, short and free of blame',
    ],
    steps: [
      {
        say: 'Welcome to the working world of theater. Our first case is the most common document in the business. After every rehearsal, someone writes a report.',
        board: {
          title: 'THEA 101 · Lesson 9: The rehearsal report',
          lines: [
            'Written by the stage manager, after each rehearsal',
            'Sent by email, often as a shared document',
            'Read by the director and every department',
            'Facts, sorted by who has to act',
          ],
        },
      },
      { say: 'Here is why it exists. The director, set builders, costume shop and designers are not in the room every night. The report tells them what happened.' },
      { say: 'Marcus, our stage manager, writes one every night. Let us follow him through a rehearsal of a community theater play and see what goes into it.' },
      {
        say: 'Tonight Marcus kept notes as the rehearsal ran. They are messy, which is normal. Notes are written fast, in the dark.',
        board: {
          title: 'Marcus\'s notes, 7:00 to 10:00 PM',
          lines: [
            'Started 7:05. Dana 10 min late (bus). Break 8:20.',
            'Teacup cracked in scene 2. Need a spare.',
            'Director: shorten window curtain by 6 inches.',
            'Light cue 4 felt late. Table needed for scene 3.',
            'Ended 10:00. Next: tomorrow 7 PM, scenes 3 and 4.',
          ],
        },
      },
      { say: 'The job is to sort them. Who must act on each item? The teacup goes to props, the curtain to costumes or scenery, the cue to lighting.' },
      {
        say: 'The report has a standard layout. Learn it, because you will see it in nearly every theater in the country.',
        board: {
          title: 'The shape of a rehearsal report',
          lines: [
            'Top: date, hours, who was late or absent',
            'Then one short section per department',
            'Props · Scenery · Costumes · Lighting · Sound',
            'Bottom: what the next rehearsal will cover',
          ],
        },
      },
      {
        check: {
          ask: 'The note says "Teacup cracked in scene 2. Need a spare." Which department section does it belong in?',
          replies: [
            'Lighting',
            'Sound',
            'Props',
            'Costumes',
          ],
          right: 2,
          why: 'A teacup the actors handle is a hand prop, so the props department needs to find a spare. Lighting, sound and costumes have nothing to fix.',
        },
      },
      {
        say: 'Compare two versions of the same note. The second gives the reader everything they need and nothing they do not.',
        board: {
          title: 'Weak line versus strong line',
          lines: [
            'Weak: "Some prop problems tonight."',
            'Strong: "Teacup cracked, scene 2. Spare by Thursday."',
            'Weak: "Lights were off."',
            'Strong: "Q4 late by about 2 sec on \'I will not go\'."',
          ],
        },
      },
      { say: 'Keep each item to one short line: what happened, what is needed, and when. "Teacup cracked in scene 2. Spare needed by Thursday." That is a good line.' },
      { say: 'Notice what a good report leaves out: feelings and blame. "Dana was lazy" is an opinion. "Dana arrived 10 minutes late" is a fact.' },
      {
        check: {
          ask: 'Which line belongs in a rehearsal report?',
          replies: [
            'Dana was careless again tonight.',
            'Dana arrived at 7:10, ten minutes after her 7:00 call.',
            'The director seemed grumpy.',
          ],
          right: 1,
          why: 'It states times and facts anyone can check. The other two are opinions about a person\'s character or mood, which do not belong in a document many people read.',
        },
      },
      { say: 'Tools matter little. Many stage managers use Google Docs or a spreadsheet and email a link or a PDF. What matters is that it is clear and prompt.' },
      { say: 'Send it the same night or early the next morning. A report that arrives two days late is useless, because the shop has already built the wrong thing.' },
      {
        lab: {
          title: 'Presetting the props table',
          at: 1,
          intro: 'Come to the wings. Before a rehearsal, the props table must be set. We will check it, and you will find a problem to report.',
          steps: [
            {
              do: 'Read the props list taped above the table',
              see: 'The list names six items for scene 2: a teacup, a lamp, a letter, a key ring, a coat and a loaf. Each item has an outline taped on the table where it goes.',
            },
            {
              do: 'Match each item to its outline',
              see: 'Five items sit in their outlines. The outlines are a stage manager\'s safeguard: anyone can see at once what is missing.',
            },
            {
              do: 'Pick up the teacup and look closely',
              ask: 'There is a crack in the rim. What do you do?',
              replies: [
                'Use it anyway and fix it after the show',
                'Set it aside and put a note in the report asking props for a spare',
                'Throw it away and say nothing',
              ],
              right: 1,
              why: 'A cracked cup can cut an actor or break on stage. Take it out of use, and tell the props department through the report so they can replace it.',
            },
          ],
          record: 'In your own words: why is a missing or broken prop reported in writing?',
          after: 'That is how a small problem stays small. Written notes mean the right person fixes it before the next rehearsal.',
        },
      },
      { say: 'Finish with next steps. End the report with the schedule for the next rehearsal, so nobody has to ask what is happening tomorrow.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a meeting you were in. Write two facts about it that could go in a short report, and one opinion that should stay out.',
          example: 'Facts: it began at 4:05 and we agreed to meet Friday. Opinion left out: Sam was rude.',
        },
      },
      {
        code: {
          title: 'Write the rehearsal report',
          kind: 'write',
          prompt: 'Use Marcus\'s notes to write the rehearsal report as a short email to the team. Give the date line, then notes under Props, Scenery or Costumes, Lighting and Next rehearsal.',
          starter: 'Rehearsal was bad. Dana was lazy.',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: '4 to 12 sentences or lines', sentences: [4, 12] },
            { name: 'Has a props note', uses: '\\bprops?\\b', flags: 'i' },
            { name: 'Has a lighting note', uses: '\\blight(s|ing)?\\b', flags: 'i' },
            { name: 'Says when the next rehearsal is', uses: '\\bnext\\b[\\s\\S]*\\b(7|seven)\\b|\\b(7|seven)\\b[\\s\\S]*\\bnext\\b', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(lazy|careless|stupid|useless|terrible|fault)\\b', flags: 'i' },
          ],
          hints: [
            'Start with facts: "Rehearsal ran 7:05 to 10:00. Dana arrived at 7:10." Then one line per department.',
            'End with "Next rehearsal: tomorrow at 7 PM, scenes 3 and 4." No opinions about people.',
          ],
          solution: 'Hi all, here is the report for tonight\'s rehearsal. We ran 7:05 to 10:00 with a break at 8:20, and Dana arrived at 7:10. Props: the teacup used in scene 2 has a cracked rim, so we need a spare by Thursday, and scene 3 needs a table. Costumes: please shorten the window curtain by six inches, per the director. Lighting: cue 4 felt late and should be looked at. Next rehearsal is tomorrow at 7 PM, scenes 3 and 4. Thanks, Marcus',
          review: 'Is it organized by department, factual, brief, free of blame, and does it end with the next rehearsal? Could a props lead act on it without a phone call?',
          after: 'A report like that makes everyone\'s next day easier. It is a small document that quietly holds the whole show together.',
        },
      },
    ],
    recap: [
      'A rehearsal report tells every department what happened and what it must do.',
      'Sort notes by department, one short factual line each, and end with the next rehearsal.',
      'Report facts, not opinions or blame, and send it the same night or morning.',
      'Take a broken prop out of use and report it so the right person can replace it.',
    ],
    words: [
      { term: 'rehearsal report', means: 'a daily note from the stage manager telling every department what happened' },
      { term: 'department', means: 'a team within a production, such as props, costumes or lighting' },
      { term: 'hand prop', means: 'a small object that an actor carries or uses on stage' },
      { term: 'preset', means: 'to put props, scenery or lights in their starting places before a scene' },
      { term: 'blame', means: 'saying who was at fault; a report states facts and leaves it out' },
    ],
    homework: {
      deed: 'Write a one-page report of a real meeting or practice',
      how: '1. Attend or recall a real meeting, class, practice or rehearsal from this week.\n2. List the facts: date, start and end time, who was there, what was decided.\n3. Sort them under two or three headings and write one short line for each.\n4. Add "Next:" with the next date and what will happen.\n5. Cut anything that is opinion or blame, then save the page or send it to someone who was there.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'thea101-10',
    title: 'Schedules, call sheets and tech week',
    minutes: 12,
    goals: [
      'Read and write a call sheet with times and places for each person',
      'Say what happens in tech week, from cue-to-cue to dress rehearsal',
      'Work out call times from the curtain time',
    ],
    steps: [
      {
        say: 'A theater show is a hundred people arriving at the right minute. The tool that makes it happen is the call sheet. Today we read one and build one.',
        board: {
          title: 'THEA 101 · Lesson 10: Call sheets and tech week',
          lines: [
            'Call sheet: who arrives when, where, for what',
            'Written by the stage manager, one for each day',
            'Tech week: the show meets its lights and sound',
            'Count back from curtain to find every call',
          ],
        },
      },
      { say: 'A call is the time a person must be ready for work. "Dana, call 5:30" means Dana is in the building and set to begin at 5:30, not walking in the door.' },
      {
        say: 'A call sheet shows the day on one page. It lists times, places and contacts, so anyone can find out what to do without asking.',
        board: {
          title: 'A call sheet, Friday',
          lines: [
            'Date, venue, and the stage manager\'s phone number',
            '5:30 PM  Actors: makeup, in the green room',
            '6:00 PM  Crew: preset props and check lights',
            '7:00 PM  Half hour call     7:25 PM  Places',
            '7:30 PM  Curtain',
          ],
        },
      },
      { say: 'Two calls are standard. Half hour comes about thirty minutes before curtain. Places comes about five minutes before, when actors take their spots.' },
      { say: 'Some theaters call half hour at thirty-five minutes. Use your venue\'s sheet; in this class we use thirty.' },
      {
        check: {
          ask: 'Curtain is at 8:00 PM. When is the half hour call?',
          replies: [
            '7:00 PM',
            '7:30 PM',
            '7:55 PM',
          ],
          right: 1,
          why: 'The half hour call is about thirty minutes before curtain, so 7:30. Places comes later, around 7:55, once actors are ready to start.',
        },
      },
      { say: 'Before a show opens, there is tech week, usually the week of the opening. For the first time the actors, lights, sound and scenery all work together.' },
      {
        say: 'Tech has steps. The first is cue-to-cue, which skips the long scenes and jumps from one cue to the next, so the crew can practice the changes.',
        board: {
          title: 'The steps of tech week',
          lines: [
            'Cue-to-cue: jump from cue to cue, skip the talk',
            'Tech run: the whole show, stopping to fix problems',
            'Dress rehearsal: costumes, makeup and no stopping',
            'Preview: the first audience, before opening night',
          ],
        },
      },
      { say: 'Tech takes longer than people expect. A single light cue may need ten tries to get right, so tech schedules are long and calls are often early.' },
      {
        check: {
          ask: 'Which rehearsal runs the show start to finish, in full costume, and tries not to stop?',
          replies: [
            'Cue-to-cue',
            'Table read',
            'Dress rehearsal',
          ],
          right: 2,
          why: 'A dress rehearsal is a full run in costume and makeup, as close to a performance as possible. Cue-to-cue skips scenes, and a table read has no staging at all.',
        },
      },
      {
        say: 'Each department gets its own call. Actors need time for makeup and warm-up. Crew need time to preset. The stage manager arrives earliest of all.',
        board: {
          title: 'An example of who calls when',
          lines: [
            'Stage manager: first in, last out',
            'Crew: 90 minutes before curtain, to preset',
            'Actors: about two hours before, for makeup',
            'Everyone in place by half hour',
          ],
        },
      },
      { say: 'Tech runs are slow because lights and sound meet the actors for the first time. Every problem found there is one the audience will never see.' },
      { say: 'A call sheet is also a way to respect people\'s time. Crew and actors have jobs and families. A clear sheet means nobody waits for no reason.' },
      { say: 'Try one yourself. The trick is to write down the fixed time first, then subtract one step at a time instead of doing it all in your head.' },
      {
        solve: {
          title: 'Count back from curtain',
          prompt: 'Curtain is at 7:30 PM. Actors have a call 90 minutes before the half hour call. How many minutes before curtain do the actors arrive?',
          answer: 120,
          unit: 'minutes',
          accept: ['120 minutes', '2 hours'],
          hints: [
            'First find the half hour call: 30 minutes before curtain.',
            'Then add 90 more minutes before that: 30 + 90.',
          ],
          solution: 'The half hour call is 30 minutes before curtain. Actors arrive 90 minutes before that, so 30 + 90 = 120 minutes before curtain, which is 5:30 PM.',
          after: 'Right: 5:30 PM. Counting backward from one fixed time is how every call sheet is built.',
        },
      },
      { say: 'Always work from the one fixed time: curtain. Then every call follows from it, and a change to curtain changes every other line on the sheet.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'How long was rehearsal?',
          prompt: 'A rehearsal ran from 7:00 PM to 10:00 PM with one 10-minute break and one 5-minute break. How many minutes of actual work were there?',
          answer: 165,
          unit: 'minutes',
          accept: ['165 minutes'],
          hints: [
            'Total time first: 7:00 to 10:00 is 3 hours, or 180 minutes.',
            'Now take away both breaks: 180 minus 10 minus 5.',
          ],
          solution: 'Total: 3 hours = 180 minutes. Breaks: 10 + 5 = 15. Work: 180 − 15 = 165 minutes.',
          after: 'Good. Stage managers track exactly this, because working hours are limited and must be reported.',
        },
      },
      {
        note: {
          prompt: 'Imagine a show with curtain at 7:00 PM on Friday. Write the actors\' call, the half hour call and places, with the times.',
          example: 'Actors 5:00 PM. Half hour 6:30 PM. Places 6:55 PM. Curtain 7:00 PM.',
        },
      },
    ],
    recap: [
      'A call sheet gives everyone their time, place and contact on one page.',
      'Half hour is about thirty minutes before curtain; places is about five minutes before.',
      'Tech week runs cue-to-cue, tech run, dress rehearsal and previews before opening.',
      'Build every call by counting back from the one fixed time, curtain.',
    ],
    words: [
      { term: 'call', means: 'the time a person must be ready to begin work' },
      { term: 'call sheet', means: 'a one-page schedule of who arrives when and where' },
      { term: 'half hour', means: 'the call about thirty minutes before curtain' },
      { term: 'places', means: 'the call, a few minutes before curtain, for actors to take starting spots' },
      { term: 'tech week', means: 'the days when actors, lights, sound and scenery first work together' },
      { term: 'cue-to-cue', means: 'a rehearsal that skips from one cue to the next to practice changes' },
    ],
    homework: {
      deed: 'Make a call sheet for a real event of your own',
      how: '1. Pick a real event you will attend or run: a dinner, a game, a class presentation or a family gathering.\n2. Fix the one key time (like the start) and write it at the top.\n3. Count backward and write every other time: setup, arrival, last check.\n4. Add place and a phone number for each time.\n5. Make it one page (a document or a photo of paper) and share it with the people involved.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'thea101-11',
    title: 'Front of house: tickets, safety and the curtain speech',
    minutes: 13,
    goals: [
      'Name the front of house jobs and what each protects',
      'Work out ticket income from seats, a percentage sold and a price',
      'Write a short curtain speech that covers the audience\'s needs',
    ],
    steps: [
      {
        say: 'Most of the theater you have studied happens behind the curtain. Today we turn around and face the audience. This side is called front of house.',
        board: {
          title: 'THEA 101 · Lesson 11: Front of house',
          lines: [
            'Front of house: everything the audience touches',
            'Box office, ushers, programs, the lobby, the seats',
            'The house manager is in charge on show night',
            'Safety first, then comfort, then the show',
          ],
        },
      },
      { say: 'The box office sells and tracks tickets. Ushers greet people, check tickets and show them to their seats. The house manager runs it all on the night.' },
      {
        say: 'The house manager works with the stage manager. Together they decide when to open the doors and when the curtain goes up.',
        board: {
          title: 'A show night, front of house',
          lines: [
            '1 hour before: box office opens',
            '30 minutes before: house opens, ushers in place',
            'Curtain speech, then the stage manager says go',
            'Intermission and a clear way out at all times',
          ],
        },
      },
      { say: 'Safety comes first. A venue\'s fire code limits how many people may be inside. Never sell more tickets than seats, and never block an exit.' },
      { say: 'In the U.S., public venues must also offer accessible seating. Check your venue\'s rules, and ask people what they need before you guess.' },
      {
        check: {
          ask: 'The show is almost sold out. A friend asks to add six folding chairs in the aisle. What does the house manager say?',
          replies: [
            'Yes, the more the better',
            'No. Aisles and exits must stay clear, and capacity is a fire safety limit',
            'Yes, but only if they sit quietly',
          ],
          right: 1,
          why: 'Blocked aisles and over-capacity crowds are real dangers in an emergency. The law and the venue set a limit, and the house manager keeps to it.',
        },
      },
      { say: 'Now money. A small theater lives on ticket sales. To check whether a show can pay for itself, you need to calculate income quickly and correctly.' },
      {
        solve: {
          title: 'Ticket income',
          prompt: 'A theater has 120 seats. For Saturday, 85% are sold at $15 each. How much did the box office take in?',
          answer: 1530,
          unit: 'dollars',
          accept: ['$1,530', '1530.00'],
          hints: [
            'First find the seats sold: 85% of 120.',
            '85% of 120 is 102. Then multiply 102 by $15.',
          ],
          solution: '85% of 120 = 0.85 × 120 = 102 seats. 102 × $15 = $1,530.',
          after: 'Yes, $1,530. A house manager knows this number before the curtain goes up.',
        },
      },
      {
        say: 'A house manager keeps a short list in mind all night. It is the same list at every venue, and it protects every person in the room.',
        board: {
          title: 'The house manager\'s safety list',
          lines: [
            'Exits marked, lit and unblocked',
            'Aisles clear; no standing or extra chairs',
            'Accessible seats held for those who need them',
            'Know the venue\'s emergency plan before doors open',
          ],
        },
      },
      { say: 'Not every ticket brings money. Some seats are comps, free tickets for guests like cast families or reviewers. Count them separately.' },
      {
        check: {
          ask: 'A theater sold 100 tickets, and 10 of those were comps. At $12 each, how much did it earn?',
          replies: [
            '$1,200',
            '$1,080',
            '$120',
          ],
          right: 1,
          why: 'Only 90 tickets were paid for, and 90 × $12 = $1,080. The 10 comps count as people in the seats but not as money.',
        },
      },
      {
        say: 'Last, the curtain speech. Before the show, the house manager or a cast member speaks to the audience for under a minute. It has a set order.',
        board: {
          title: 'The curtain speech: what to cover',
          lines: [
            'Welcome, and the name of the show',
            'Turn off phones; no photos or recording',
            'Where the exits are, and where the restrooms are',
            'Running time and when intermission will be',
            'Thank them, then enjoy the show',
          ],
        },
      },
      { say: 'Practice it aloud before the night. A speech read cold sounds like a warning label, and one you know sounds like a host.' },
      { say: 'Keep it warm and short. People want to hear the rules, but they also want to feel welcome. Aim for under a minute and speak slowly.' },
      { say: 'Many venues also add a line about silencing phones and a way to leave quietly if there is an emergency. Follow your venue\'s own safety wording.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a curtain speech',
          kind: 'write',
          prompt: 'Write a curtain speech of 45 to 100 words for a one-hour play called "The Letter". Welcome the audience, ask them to silence phones, point out the exits, give the running time, and thank them.',
          starter: 'Hi everyone. Enjoy the show.',
          tests: [
            { name: '45 to 100 words', words: [45, 100] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Welcomes the audience', uses: '\\b(welcome|good evening|thank you for coming|glad you)\\b', flags: 'i' },
            { name: 'Asks to silence phones', uses: '\\b(phone|phones|cell|mobile)\\b', flags: 'i' },
            { name: 'Points out the exits', uses: '\\bexits?\\b', flags: 'i' },
            { name: 'Gives the running time', uses: '\\b(hour|minutes?|intermission)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a welcome and the title. Then, in order: phones, exits, running time, thanks.',
            'Try: "Good evening, and welcome to The Letter. Please silence your phones. The exits are ..."',
          ],
          solution: 'Good evening, and welcome to The Letter. Please silence your phones now, and please do not take photos or record. The exits are at the back of the house and on both sides, and the restrooms are in the lobby. Tonight\'s play runs about one hour with no intermission. Thank you for coming. We hope you enjoy the show.',
          review: 'Does the speech welcome the audience, cover phones, exits, running time and thanks, in a warm, brief tone a stranger could follow?',
          after: 'Say it aloud once. A good curtain speech is clear, calm and short, and it makes the whole room relax.',
        },
      },
      {
        note: {
          prompt: 'Think of a public place you were in (a theater, gym, school or stadium). Where were the exits, and how did you know?',
          example: 'At the school gym, a lit sign above the double doors showed the exit, and an usher pointed at it before we sat.',
        },
      },
    ],
    recap: [
      'Front of house is everything the audience touches: box office, ushers, lobby and seats.',
      'Never sell more than the seats or block aisles and exits. Capacity is a safety limit.',
      'Ticket income is paid tickets times price; comps fill seats but earn nothing.',
      'A curtain speech welcomes, covers phones, exits and running time, and thanks.',
    ],
    words: [
      { term: 'front of house', means: 'the parts of a theater the audience uses, and the staff who run them' },
      { term: 'house manager', means: 'the person in charge of the audience\'s side on show night' },
      { term: 'box office', means: 'the place or system where tickets are sold' },
      { term: 'comp', means: 'a free ticket given to a guest' },
      { term: 'capacity', means: 'the most people a space may safely hold' },
      { term: 'curtain speech', means: 'a short welcome and safety message said before the show' },
    ],
    homework: {
      deed: 'Check a real venue\'s exits and write a short welcome',
      how: '1. Next time you are in a public building (a library, school, theater, church or gym), find the two nearest exits and note how you found them.\n2. Write the venue name and your exit notes on a page.\n3. Write a 50-word welcome speech for an event there: greeting, phones, exits, thanks.\n4. Say it aloud once and time it. It should take under a minute.\n5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'thea101-12',
    title: 'A light cue sheet and working safely at height',
    minutes: 14,
    goals: [
      'Read and write a light cue sheet that a board operator could run',
      'Explain how color and brightness change the mood of a scene',
      'Describe the safety rules for working with lights above the stage',
    ],
    steps: [
      {
        say: 'Light is cheap magic, as Bea says. Today you go up to the lighting gallery and learn how a designer\'s idea reaches the person at the lighting board.',
        board: {
          title: 'THEA 101 · Lesson 12: Light cues and safety',
          lines: [
            'The designer decides what to light and how',
            'The cue sheet writes it down for the operator',
            'The operator runs it at the board, on the call',
            'Safety: no one works up high without training',
          ],
        },
      },
      { say: 'Stage lights are called instruments. Each is hung from a pipe overhead, aimed at a spot on stage, and fitted with a colored filter called a gel.' },
      {
        say: 'Color and brightness set the mood. Warm amber feels like morning or comfort. Cold blue feels like night or grief. Bright feels open; dim feels close.',
        board: {
          title: 'Light and mood',
          lines: [
            'Warm amber: morning, comfort, home',
            'Cool blue: night, cold, loneliness',
            'High brightness: open, public, honest',
            'Low brightness: private, tense, secret',
          ],
        },
      },
      {
        check: {
          ask: 'A director wants a scene to feel like a lonely winter night. Which choice fits best?',
          replies: [
            'Bright amber on the whole stage',
            'Dim, cool blue with one small warm lamp in the corner',
            'Full white light and no color',
          ],
          right: 1,
          why: 'Cool blue and low brightness read as night and cold, and the warm lamp adds a hint of company the character lacks. Bright amber would feel cozy, and plain white is neutral.',
        },
      },
      {
        say: 'The cue sheet is where an idea becomes an order. Each line tells the operator which cue, where it happens, what changes and how fast.',
        board: {
          title: 'A light cue sheet',
          lines: [
            'Q4   p.12 "I will not go back"',
            '     House to black, stage wash 80% to 20%, 6 sec',
            'Q5   p.13 door closes',
            '     Blue wash in, 10 sec; kitchen lamp to 40%',
          ],
        },
      },
      { say: 'Designers draw a light plot, a map of every instrument: where it hangs, where it aims and what gel it holds. The cue sheet builds on it.' },
      { say: 'Cues are numbered in order. Q means cue. The page and the line from the script say exactly when, so the stage manager knows when to call it.' },
      {
        solve: {
          title: 'How fast is the fade?',
          prompt: 'A cue takes a light from 80% down to 20% over 6 seconds, steadily. How many percentage points does it drop each second?',
          answer: 10,
          unit: 'points per second',
          accept: ['10%', '10 points'],
          hints: [
            'How far does it drop in all? 80 minus 20.',
            'Spread that 60 points over 6 seconds.',
          ],
          solution: 'Total drop = 80 − 20 = 60 points. 60 ÷ 6 seconds = 10 points per second.',
          after: 'Yes. A slow fade like that feels like time passing. A quick snap feels like a shock.',
        },
      },
      { say: 'Light also directs the eye. A bright patch says look here, and darkness hides a scene change. Audiences follow light without knowing it.' },
      { say: 'Now the part that matters most. Lighting work happens above the stage, with heavy, hot equipment. People get hurt when they rush or skip steps.' },
      {
        say: 'Rules of the gallery, as Bea teaches them. These are not suggestions. They exist because a dropped lamp can seriously hurt someone below.',
        board: {
          title: 'Safety up high',
          lines: [
            'Every instrument has a safety cable. Never skip it.',
            'Lamps are hot. Let them cool before touching.',
            'Only trained crew climb ladders or catwalks',
            'Tools tied to the wrist; the floor below roped off',
          ],
        },
      },
      {
        check: {
          ask: 'A lamp is hung and aimed. A new volunteer says the safety cable is a hassle and can be added later. What is the right response?',
          replies: [
            'Fine, if you are quick',
            'Fine, if the lamp seems tight',
            'No. The safety cable goes on at the time it is hung, every time',
          ],
          right: 2,
          why: 'A clamp can loosen from vibration or a bump. The cable is what stops the lamp reaching the floor, and it is never optional.',
        },
      },
      { say: 'Bea has one rule above the others. If you are unsure of any step up here, stop and ask. Nobody is ever scolded for asking before a risky step.' },
      {
        lab: {
          title: 'In the lighting gallery with Bea',
          at: 2,
          intro: 'Come up to the lighting gallery. Bea is going to show you how a cue is built and how the safety checks are done.',
          steps: [
            {
              do: 'Look at one lamp and its clamp and cable',
              see: 'The lamp hangs from the pipe by a metal clamp. A steel cable runs from its body around the pipe, as a second line of safety.',
            },
            {
              do: 'Ask Bea which check comes first',
              ask: 'What does she check before anyone touches the lamp?',
              replies: [
                'That it has cooled, and that the area below is clear',
                'That the color is right',
                'That the cue number is written',
              ],
              right: 0,
              why: 'A hot lamp burns skin, and anything dropped lands on people below. Safety comes before focus, color or cue numbers.',
            },
            {
              do: 'Watch Bea run cue 4 on the board',
              see: 'She moves a fader slowly. The house lights fade to black while the stage wash eases down from 80% to 20% over six seconds, exactly as the sheet says.',
            },
            {
              do: 'Compare the sheet with what you saw',
              see: 'Every line of the sheet matches the stage: cue number, page, change and time. A new operator could repeat it tomorrow from the paper alone.',
            },
          ],
          record: 'In your own words: why does a cue sheet need the page, the change and the time?',
          after: 'A cue sheet is a recipe. Anyone trained can run the show the same way, night after night.',
        },
      },
      { say: 'You do not need a ladder for your own practice. The homework uses a lamp and a pencil, and keeps both feet on the floor.' },
      { say: 'A cue sheet is also a handoff. You write it so a stranger could run the show tomorrow. That is the test of any good theater document.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Choose a moment from a film or story. Write the mood, the light color you would use and one cue line for it.',
          example: 'Mood: a sad goodbye. Cool blue, 30%, fade over 8 seconds on her last word.',
        },
      },
    ],
    recap: [
      'Warm and cool colors and bright and dim levels shape a scene\'s mood.',
      'A cue sheet gives the cue number, the script moment, the change and the time.',
      'A fade\'s speed is the total change divided by the seconds it takes.',
      'Every hung lamp gets a safety cable, and only trained crew work at height.',
    ],
    words: [
      { term: 'instrument', means: 'a stage light, hung on a pipe and aimed at the stage' },
      { term: 'gel', means: 'a colored filter placed in front of a stage light' },
      { term: 'cue sheet', means: 'a list of numbered changes, with when and how they happen' },
      { term: 'fade', means: 'a gradual change in brightness over a set number of seconds' },
      { term: 'safety cable', means: 'a steel line that stops a hung lamp from falling if its clamp fails' },
      { term: 'board operator', means: 'the person who runs the lighting cues at the control board' },
    ],
    homework: {
      deed: 'Write a light cue sheet for a two-minute scene at home',
      how: '1. Choose a two-minute scene from a play, a song or your own idea.\n2. Write four cues with a number, the moment, the color or brightness and a time in seconds.\n3. Test it safely with a lamp or phone flashlight and a dimmer you already own, or just act it out in your head. Do not climb, rewire or change fixtures.\n4. Ask a friend to read your cues aloud while you watch the light change.\n5. Keep the sheet and note one cue to improve.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'thea101-13',
    title: 'Your project: plan a prompt book for one scene',
    minutes: 13,
    goals: [
      'Choose a short scene you can really stage as a reading',
      'Write a one-sentence concept and a plan for four sittings',
      'Say what a prompt book is and what goes in it',
    ],
    steps: [
      {
        say: 'This is your project unit. Over four lessons you will build something real and keep it: a prompt book for one scene, and a small staged reading of it.',
        board: {
          title: 'THEA 101 · Lesson 13: Plan your project',
          lines: [
            'Project: a prompt book and a reading of ONE scene',
            'Lesson 13: plan it',
            'Lesson 14: build it    Lesson 15: test and fix it',
            'Lesson 16: show it and name it on a résumé',
          ],
        },
      },
      { say: 'A prompt book is the stage manager\'s master copy of a show. It holds the script, every move and every cue, so a stranger could run the show.' },
      {
        say: 'Yours will be small: a scene of two to three minutes, a plan of the space, a short props list and a few cues, on paper or in a document.',
        board: {
          title: 'What goes in your prompt book',
          lines: [
            'The scene, with room in the margins',
            'Moves marked beside the lines (blocking)',
            'A ground plan of the space you will use',
            'A cue list and a props list',
          ],
        },
      },
      { say: 'It costs nothing. You need a phone, paper or a document, a friend or two to read the other parts, and a room at home. No theater is needed.' },
      {
        say: 'First choice: the scene. Pick one that is short, has two characters and has a clear want. Old public-domain plays are free, and they are plenty.',
        board: {
          title: 'Choosing your scene',
          lines: [
            'Two characters, one to two pages, 2 to 3 minutes',
            'A clear want and a clear obstacle (Lesson 5)',
            'In the public domain, so it is free to use',
            'A place and objects you can find at home',
          ],
        },
      },
      { say: 'Good sources are Project Gutenberg and the Folger Shakespeare Library\'s free online texts.' },
      { say: 'Choose a play by a writer who died long ago, such as Shakespeare or Chekhov, in an old edition. A modern edition\'s notes may be protected.' },
      {
        check: {
          ask: 'Which scene is the best choice for a first project?',
          replies: [
            'A forty-page act with twelve characters',
            'A two-page scene with two characters who clearly want something',
            'A scene from a new movie, copied from a website',
          ],
          right: 1,
          why: 'It is short, easy to read with one friend, and has a want to play. A twelve-person act is too big to stage alone, and a new movie\'s script is protected by copyright.',
        },
      },
      { say: 'Next, a concept. A concept is one sentence about how you will stage the scene. It guides every choice. "A quarrel in a kitchen at night" is a concept.' },
      {
        check: {
          ask: 'Which is the strongest concept sentence for a scene about two old friends who have drifted apart?',
          replies: [
            'It is a play.',
            'Two friends meet on a bench in the cold, and one keeps checking his watch.',
            'This scene is really good.',
          ],
          right: 1,
          why: 'It gives a place, a condition and an action you can show. The first and third say nothing about how to stage anything.',
        },
      },
      { say: 'Now plan your time. Four lessons means four sittings. Write what you will finish in each, and be modest. Small and finished beats large and half-done.' },
      {
        say: 'Here is a plan you can copy. Each step matches a lesson, and each leaves you with something you can show.',
        board: {
          title: 'Your four sittings',
          lines: [
            '1. Plan: scene chosen, concept written, helpers asked',
            '2. Build: moves, ground plan, props and cues marked',
            '3. Test: read it through, collect notes, revise',
            '4. Show: a reading for others, a program, a résumé line',
          ],
        },
      },
      { say: 'Ask your helpers now. One reader for the second part is enough. If nobody is free, you can record that part on your phone and play it back.' },
      { say: 'One more rule for the whole project: finished beats perfect. Every real production opens with things its makers wish they had done better.' },
      { say: 'Be honest about the space. A kitchen, a hallway or a patch of living room is fine. Write down its size, since the plan will be drawn to scale.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In 50 to 120 words, write your plan: the scene you chose, your one-sentence concept, what each character wants, and who will help you read it.',
          starter: 'I will do a scene.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: '4 to 9 sentences', sentences: [4, 9] },
            { name: 'Names a scene and says where it is from', uses: '\\b(scene|act)\\b', flags: 'i' },
            { name: 'States a concept', uses: '\\b(concept|idea)\\b', flags: 'i' },
            { name: 'Says what a character wants', uses: '\\bwants?\\b', flags: 'i' },
            { name: 'Names a helper or reader', uses: '\\b(friend|reader|sister|brother|classmate|partner|roommate|mom|dad|record)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the scene and where you found it. Then write the concept as one sentence about place and action.',
            'Add a want for each character, aimed at the other person, and finish with who will read the second part.',
          ],
          solution: 'I chose a short scene between two sisters from a public-domain play I found at Project Gutenberg. My concept is two sisters arguing over a letter in a dim kitchen, with one of them refusing to sit down. The older sister wants to make her sister read the letter aloud. The younger wants to avoid it by changing the subject. My friend Sam will read the older sister, and I will play the younger one. I will stage it in my living room, using a table and one lamp.',
          review: 'Does the plan name a real, short scene with two characters, give a one-sentence concept about place and action, state a want for each, and name a helper? Is it doable in four sittings with no money?',
          after: 'A plan like that is half the work. Now you know what you are building, and for whom.',
        },
      },
      {
        note: {
          prompt: 'Write the title of your chosen scene and where you will find the text. Then write the one thing about it you most want an audience to feel.',
          example: 'Scene: the balcony talk. Text: Folger website. I want the audience to feel how risky it is to speak.',
        },
      },
    ],
    recap: [
      'A prompt book holds the script, the moves and the cues so a stranger could run the show.',
      'Choose a short public-domain scene with two characters, a clear want and a place you can find.',
      'A concept is one sentence about place and action that guides every choice.',
      'Plan four sittings, ask a helper now, and keep the project small enough to finish.',
    ],
    words: [
      { term: 'prompt book', means: 'the stage manager\'s master copy: script, moves, cues and contacts' },
      { term: 'concept', means: 'a one-sentence idea for how a scene will be staged' },
      { term: 'public domain', means: 'old enough that its copyright has ended, so anyone may use it' },
      { term: 'blocking', means: 'the planned moves of the actors on stage' },
      { term: 'staged reading', means: 'a performance with scripts in hand and simple movement' },
    ],
    homework: {
      deed: 'Choose your scene and write your one-page project plan',
      how: '1. Browse a free play text and choose a two-character scene of one to two pages.\n2. Copy it into a document or print it, leaving wide margins.\n3. Write your concept in one sentence and a want for each character.\n4. Ask one friend or family member to be your reader, and write the date you will meet.\n5. Write what you will finish in each of the four sittings, and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'thea101-14',
    title: 'Your project: mark the moves, the plan and the cues',
    minutes: 14,
    goals: [
      'Mark blocking in the margin with standard stage shorthand',
      'Draw a simple ground plan of your space with a center line',
      'List the props and write three cues you could call',
    ],
    steps: [
      {
        say: 'Today you build. You turn your chosen scene into a working prompt book, the same way a stage manager does it, one layer at a time.',
        board: {
          title: 'THEA 101 · Lesson 14: Build the prompt book',
          lines: [
            'Layer 1: moves in the margin (blocking)',
            'Layer 2: a ground plan of your space',
            'Layer 3: a props list',
            'Layer 4: cues, with a standby for each',
          ],
        },
      },
      { say: 'Work in pencil. Blocking changes in rehearsal, and every stage manager owns a worn pencil. In a document, use comments or a color you can undo.' },
      {
        say: 'Blocking is written in shorthand so it fits in a narrow margin. Learn these few marks, and you can mark any scene.',
        board: {
          title: 'Blocking shorthand',
          lines: [
            'X = cross (walk to)       Ent / Exit = enter / leave',
            'DS / US = downstage / upstage',
            'SL / SR = stage left / stage right, C = center',
            'DSR = downstage right    sit, stand, turn',
          ],
        },
      },
      { say: 'Write each mark beside the exact word where the move happens. "X to DSR" next to a line means: on this word, the actor walks to downstage right.' },
      {
        check: {
          ask: 'What does "NORA: X to SL, sit" mean beside a line?',
          replies: [
            'Nora crosses to stage left and sits',
            'Nora exits upstage and stands',
            'Nora turns to the audience',
          ],
          right: 0,
          why: 'X means cross, SL is stage left (the actor\'s left), and then she sits. The marks are always written from the actor\'s point of view.',
        },
      },
      { say: 'Let each move come from a want. A character crosses to push or to avoid. If you cannot say why, cut the move. Movement without reason is noise.' },
      {
        lab: {
          title: 'Marking blocking on the page',
          at: 0,
          intro: 'Come to the table. A scene page and a pencil are waiting. We will mark three moves in the margin together.',
          steps: [
            {
              do: 'Read the first beat and decide the want',
              see: 'Nora wants Ben to open the letter. Her first move should be toward him, since she is pushing. Ben\'s should be away from her, to the stove.',
            },
            {
              do: 'Mark Nora\'s first move beside her opening line',
              ask: 'Which mark fits: Nora walks toward Ben at the stove, which is downstage right?',
              replies: [
                'NORA: X to DSR',
                'NORA: Exit SL',
                'NORA: sit US',
              ],
              right: 0,
              why: 'X is cross and DSR is the place. An exit would remove her from the scene, and sitting upstage does not move her toward him.',
            },
            {
              do: 'Mark Nora\'s sit at the line "It\'s the third one"',
              see: 'You write "sit" next to that line, and a small vertical bar before the word to show the move happens right on it, not before.',
            },
            {
              do: 'Read the page back, only the margin',
              see: 'You can follow the whole scene from the marks alone: cross, sit, turn away. That is what a good prompt book gives a stage manager.',
            },
          ],
          record: 'In your own words: why mark a move beside a specific word, not just somewhere on the page?',
          after: 'Exact placement means a replacement actor, or you a month from now, can restage it perfectly.',
        },
      },
      { say: 'Keep moves few. A still actor with a reason holds an audience better than one who wanders. Three or four strong moves beat fifteen small ones.' },
      { say: 'Layer two, the ground plan. Draw your space from above to scale, and mark the center line, downstage, the door and the audience.' },
      {
        say: 'Keep it simple. Graph paper helps. One square can be one foot, so a living room 12 feet by 15 feet is a rectangle 12 squares by 15.',
        board: {
          title: 'Your ground plan',
          lines: [
            'Scale in the corner: 1 square = 1 foot',
            'The audience side at the bottom of the page',
            'Dashed center line; label DS, US, SL and SR',
            'Door, window and every piece of furniture',
          ],
        },
      },
      { say: 'Layer three, props. Make a list of every object your actors touch, and mark the scene and the page where each appears. This is your props list.' },
      { say: 'Use things you own. A mug is a teacup, a folded paper is a letter. Props only need to look right from the seats, and an audience will believe it.' },
      {
        check: {
          ask: 'Where does the letter in "The Letter" belong in the prompt book?',
          replies: [
            'In the lighting cue list',
            'On the props list, with the page where Nora enters holding it',
            'Nowhere. The audience can imagine it',
          ],
          right: 1,
          why: 'Anything an actor handles goes on the props list with its place in the script, so it is ready and in the right spot at the start.',
        },
      },
      {
        say: 'Layer four, cues. Three is plenty for a short scene: perhaps lights up at the start, one change at the turning point, and lights out at the end.',
        board: {
          title: 'A cue list for a short scene',
          lines: [
            'Q1  Start: lamp on, room lights low',
            'Q2  p.1 "It\'s the third one": lamp dims to 50%',
            'Q3  End: lamp out, 3 sec',
            'Write "Standby" a line before each',
          ],
        },
      },
      { say: 'If you have no lights, use a lamp you switch, or a phone flashlight held by your helper. A sound cue can be a ring tone or a song you play.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three blocking marks for your own scene, each beside the line where it happens, and why that character moves.',
          example: 'Line 2: Nora X to DSR because she pushes toward Ben. Line 6: Ben X to SL to avoid her.',
        },
      },
    ],
    recap: [
      'Mark blocking in the margin in shorthand: X to cross, DS, US, SL, SR and C for places.',
      'Place each mark beside the exact word where the move happens, and give it a reason.',
      'Draw a scaled ground plan with a center line, the audience side, door and furniture.',
      'Keep a props list and a short cue list with a standby before each cue.',
    ],
    words: [
      { term: 'X', means: 'stage shorthand for cross: walk to a place' },
      { term: 'DSR', means: 'downstage right: toward the audience, on the actor\'s right' },
      { term: 'props list', means: 'a list of every object the actors handle, with the page of each' },
      { term: 'cue list', means: 'a numbered list of lights, sounds and changes, with when each happens' },
      { term: 'margin', means: 'the blank edge of a script page where the moves are written' },
    ],
    homework: {
      deed: 'Build your prompt book: moves, plan, props and three cues',
      how: '1. In your scene copy, mark at least six moves in the margin with shorthand, each beside the exact word.\n2. Draw a ground plan of your real space on graph paper with a scale, a center line, DS and the furniture.\n3. List every prop with its page, using household objects.\n4. Write three cues with a number, the moment and the change, plus a "Standby" line for each.\n5. Photograph or scan the pages and keep them together.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'thea101-15',
    title: 'Your project: test it, take notes and revise',
    minutes: 13,
    goals: [
      'Run a read-through and watch it for what works and what does not',
      'Receive notes without arguing, and sort them into what to change',
      'Revise the prompt book, and check it by the clock',
    ],
    steps: [
      {
        say: 'A prompt book on paper is a guess. Today you find out how good the guess is. You will run the scene, collect notes and make it better.',
        board: {
          title: 'THEA 101 · Lesson 15: Test, take notes, revise',
          lines: [
            'Run the scene with your helper, on your plan',
            'Watch for what works and what confuses',
            'Take notes, sort them, change a few things',
            'Time it, and run it again',
          ],
        },
      },
      { say: 'Say aloud what you are testing before you begin: the moves, the cues and the clarity of the wants. A test with no question gives no answer.' },
      { say: 'Set up your space as the plan says. Place the furniture, set the props from your list and put your helper where the audience would sit.' },
      { say: 'Run the whole scene once without stopping, even if it goes wrong. A stopped run tells you little. A full run shows where it really breaks.' },
      { say: 'If you are playing a part, that is hard to judge from inside. Record the run on your phone, propped where the audience would sit, and watch it after.' },
      {
        say: 'While you watch, use a short checklist. It keeps your eye on the things that matter most, and off the things that do not.',
        board: {
          title: 'The watching checklist',
          lines: [
            'Can you tell what each character wants?',
            'Does every move have a reason?',
            'Do the cues land on the right words?',
            'Could a stranger run it from your pages?',
          ],
        },
      },
      {
        check: {
          ask: 'During the run, a cue happens two seconds late. What do you do?',
          replies: [
            'Stop the scene and start over every time',
            'Finish the run, then note the cue and fix its standby or its mark',
            'Delete the cue',
          ],
          right: 1,
          why: 'Finish the run so you see the whole picture, then fix the cause. Usually the standby was missing or the mark was beside the wrong word.',
        },
      },
      { say: 'Watch the scene once with a pencil in hand, not as the maker. Pretend you have never seen it, and mark every place your attention slips.' },
      { say: 'Now notes. Ask your helper three simple questions: What did you think each person wanted? When were you confused? What stuck with you?' },
      { say: 'When you get a note, write it down and say thank you. Do not argue or explain. A note tells you what an audience saw, whatever you meant.' },
      {
        check: {
          ask: 'Your helper says, "I did not know why she sat down." What is the best response?',
          replies: [
            '"You just missed it. She obviously sits to pressure him."',
            '"Thanks." Write it down, then ask what they thought was happening',
            '"Then my idea is bad. I give up."',
          ],
          right: 1,
          why: 'Writing it down and asking what they thought happened gives you real information. Arguing makes them stop telling you, and giving up wastes a useful note.',
        },
      },
      {
        say: 'You will not use every note. Sort them into three piles so you know what to do with each.',
        board: {
          title: 'Sorting notes',
          lines: [
            'Must fix: the audience was confused or it was unsafe',
            'Try it: a good idea you can test once',
            'Let go: a taste that does not fit your concept',
            'Change a little at a time, then run again',
          ],
        },
      },
      { say: 'Change one or two things, not ten. Change everything and you cannot tell which change helped. Then run the scene again and see if the note is gone.' },
      {
        say: 'Time the scene too. Stage managers always keep a running time. Your target is two to three minutes, so measure with a phone clock.',
        board: {
          title: 'Running time',
          lines: [
            'Run once without stopping and time it',
            'Target: 2 to 3 minutes',
            'Too long? Cut a repeated move, or trim pauses',
            'Write the final time on the first page',
          ],
        },
      },
      {
        solve: {
          title: 'Cut to the time',
          prompt: 'Your scene runs 4 minutes 30 seconds, and you want it to run 3 minutes. How many seconds must you trim?',
          answer: 90,
          unit: 'seconds',
          accept: ['90 seconds', '1:30', '1 minute 30 seconds'],
          hints: [
            'Change both times to seconds: 4:30 is 270 seconds, and 3:00 is 180.',
            'Subtract: 270 minus 180.',
          ],
          solution: '4 min 30 s = 270 seconds. 3 min = 180 seconds. 270 − 180 = 90 seconds to trim.',
          after: 'Ninety seconds is a lot. Most of it will come from pauses and repeated moves rather than from the words.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Turn notes into changes',
          kind: 'write',
          prompt: 'You received three notes: (1) "I did not know why she sat." (2) "The lamp cue was late." (3) "The scene felt too long." In 4 to 7 sentences, say how you will change the prompt book for each.',
          starter: 'I will fix everything.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '45 to 120 words', words: [45, 120] },
            { name: 'Deals with the sitting', uses: '\\b(sit|sat|sitting|sits)\\b', flags: 'i' },
            { name: 'Deals with the lamp cue', uses: '\\b(lamp|cue|standby)\\b', flags: 'i' },
            { name: 'Deals with the length', uses: '\\b(cut|trim|shorten|time|timing|seconds|minutes|pause)\\b', flags: 'i' },
          ],
          hints: [
            'For each note, name the cause and one small change: a move, a mark, a cut.',
            'Try: "For the sit, I will ... because ..." and then do the lamp and the length the same way.',
          ],
          solution: 'For the sit, I will make the reason clearer by having Nora stop beside Ben first and then sit only on "It\'s the third one," so the move reads as pressure. For the lamp cue, I will add a standby a line earlier and move the mark to the exact word. For the length, I will trim two long pauses and cut one repeated cross, which should save about thirty seconds. Then I will run the scene again and time it, and see whether each note is gone.',
          review: 'Does each change address the cause of its note (the reason for a move, a missing standby, pauses and repeats), stay small and testable, and plan a second run to check?',
          after: 'Exactly. Notes in, small changes out, and then test again. That is the loop every production runs.',
        },
      },
      {
        note: {
          prompt: 'After your run, write one thing that worked, one thing that confused your helper, and one change you will make.',
          example: 'Worked: the lamp dimming. Confused: why I sat. Change: sit only on the "third one" line.',
        },
      },
    ],
    recap: [
      'Run the whole scene without stopping, set up as your plan says, and record it if you play a part.',
      'Watch with a short checklist: wants, reasons for moves, cue placement and clarity.',
      'Take notes without arguing, sort them into must fix, try and let go, and change a little at a time.',
      'Time the scene and keep it within two to three minutes, then run it again.',
    ],
    words: [
      { term: 'read-through', means: 'a first run of the whole scene to see how it works' },
      { term: 'notes', means: 'observations on what worked and what to change after a run' },
      { term: 'revise', means: 'to change something based on what you learned from testing it' },
      { term: 'running time', means: 'how long the scene takes from start to finish' },
    ],
    homework: {
      deed: 'Run your scene, gather three notes and revise your book',
      how: '1. Set up your space and props as your plan shows.\n2. Run the scene all the way through with your helper, and record it on your phone if you play a part.\n3. Ask your helper the three questions: what each person wanted, where they were confused, what stuck.\n4. Write the notes, sort them into must fix, try and let go, and make one or two changes in your book.\n5. Run it again, time it, and write the time and what changed on the first page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'thea101-16',
    title: 'Your project: show it and put it on your résumé',
    minutes: 13,
    goals: [
      'Give a finished reading for real people, with a one-page program',
      'Write honest résumé lines about the project',
      'Tell the project aloud in an interview, and say what to study next',
    ],
    steps: [
      {
        say: 'Today you finish. A project nobody sees is only practice. You will show your scene, then turn it into something an employer or school would recognize.',
        board: {
          title: 'THEA 101 · Lesson 16: Show it and name it',
          lines: [
            'Give a short staged reading for real people',
            'Make a one-page program',
            'Write honest résumé lines and a portfolio entry',
            'Tell it in thirty seconds, and plan what is next',
          ],
        },
      },
      { say: 'Choose your audience. Two to five people is plenty: family, friends or classmates. Ask them to come to a specific place at a specific time.' },
      { say: 'Do the basics of a good house. Welcome them, ask for phones to be silenced and point out the exits, just as Lesson 11 taught. Keep the speech short.' },
      { say: 'Then run the scene with your helper. If something goes wrong, keep going. Real actors do, and an audience forgives what you do not stop for.' },
      {
        say: 'If you would like a record, film it only with everyone\'s permission. Ask first, and if anyone says no, do not record or post them.',
        board: {
          title: 'Showing it well',
          lines: [
            'Welcome, phones, exits: under one minute',
            'Run the scene all the way through',
            'Thank the audience and ask for one thing they noticed',
            'Film or share only with permission',
          ],
        },
      },
      {
        check: {
          ask: 'You want to post a video of your reading online. Your helper says she would rather not be on it. What do you do?',
          replies: [
            'Post it anyway; it is your project',
            'Skip the video of her, or share only your own part with her agreement',
            'Blur her face with no word to her',
          ],
          right: 1,
          why: 'People decide how their image is used. A project is better when everyone in it is glad to be part of it.',
        },
      },
      {
        say: 'Make a one-page program. It is small, but it is the single page that tells a stranger what your project was, who did what and when it happened.',
        board: {
          title: 'A one-page program',
          lines: [
            'Title, the author of the scene, the date and place',
            'Cast: each character and who played them',
            'Production: Director, Stage Manager, Designer (you)',
            'A note of thanks and one line about your concept',
          ],
        },
      },
      { say: 'Now the part that helps your future. A project is only useful on a résumé if it is described plainly and truthfully. Never claim more than you did.' },
      {
        say: 'Résumé lines start with a strong verb, say what you did and give a number if you can. They sound like results, not like duties.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Weak: "Responsible for a theater project."',
            'Strong: "Directed and stage-managed a 3-minute scene."',
            'Strong: "Wrote a prompt book with 6 moves and 3 cues."',
            'Honest: say what you did, no more',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is both strong and honest for a solo home project?',
          replies: [
            'Produced a Broadway show',
            'Helped with some theater stuff',
            'Directed and stage-managed a 3-minute staged reading for 4 viewers',
          ],
          right: 2,
          why: 'It starts with a verb, gives real numbers and claims only what happened. The first claims too much, and the second says nothing.',
        },
      },
      { say: 'For a portfolio, gather three things: your prompt book as a PDF, your program and, with permission, a short clip. Put them in one named folder.' },
      { say: 'In an interview, tell it in thirty seconds. Say the situation, what you did and how it turned out. Then say one thing you would do differently.' },
      {
        say: 'Here is a template. Practice it aloud until it sounds like you, not like a script.',
        board: {
          title: 'The thirty-second story',
          lines: [
            'Situation: I wanted to learn how a show is run',
            'What I did: planned, marked and ran a scene',
            'Result: a reading for four people, with 3 cues',
            'Next time: I would add a second reader earlier',
          ],
        },
      },
      { say: 'Skills carry over. You practiced planning, clear notes, staying calm under pressure and working with other people. Those matter in any job.' },
      { say: 'Where next? Acting classes build on wants and tactics. Stagecraft goes deeper into sets, lights and sound. Playwriting and directing go further still.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines about your project. Each line starts on its own line with a strong verb, says what you did and includes a number. Say only what is true.',
          starter: 'I did a play thing.',
          tests: [
            { name: '14 to 60 words', words: [14, 60] },
            { name: 'At least two lines start with a strong verb', count: '^\\s*(Directed|Stage-managed|Wrote|Staged|Designed|Built|Created|Produced|Led|Ran|Organized|Planned|Drew|Marked|Coordinated|Rehearsed|Performed)\\b', min: 2, flags: 'im' },
            { name: 'Includes a number', uses: '\\d', flags: 'i' },
            { name: 'No empty phrases', lacks: '\\b(responsible for|helped with|worked on|team player)\\b', flags: 'i' },
          ],
          hints: [
            'Put each line on its own line. Start with a verb like Directed, Wrote or Staged.',
            'Add a real number: minutes, cues, moves, viewers. Do not claim anything you did not do.',
          ],
          solution: 'Directed and stage-managed a 3-minute staged reading of a public-domain scene for 4 viewers.\nWrote a prompt book with 8 moves, a scale ground plan and 3 light cues.',
          review: 'Do both lines begin with a strong verb, say what the student actually did with a real number, avoid empty phrases and claim nothing untrue?',
          after: 'Those two lines are honest and specific. Keep the folder, and keep adding to it. A portfolio grows one project at a time.',
        },
      },
      {
        note: {
          prompt: 'Practice your thirty-second story aloud. Then write it down in four short sentences: situation, what you did, result and next time.',
          example: 'I wanted to see how a show is run. I planned and marked a scene. Four people watched. Next time I would add a second reader earlier.',
        },
      },
    ],
    recap: [
      'Show your work to real people, with a short welcome, a clear run and thanks.',
      'A one-page program names the title, the cast and the production roles, including you.',
      'Résumé lines start with a strong verb, give a number and claim only what is true.',
      'Tell the project in thirty seconds: situation, what you did, result and what you would change.',
    ],
    words: [
      { term: 'program', means: 'a one-page handout naming the show, the cast and the production team' },
      { term: 'portfolio', means: 'a folder of your best work, kept to show others' },
      { term: 'résumé', means: 'a one-page summary of your experience, written as short results' },
      { term: 'permission', means: 'someone\'s clear agreement before you film or share them' },
    ],
    homework: {
      deed: 'Show your scene, make your program and write two résumé lines',
      how: '1. Invite two to five people and give your short welcome (phones, exits, thanks).\n2. Perform the scene with your helper and thank the audience.\n3. Make a one-page program with the title, the cast and your production roles.\n4. Write two honest résumé lines that start with verbs and include numbers.\n5. Put your prompt book (as a PDF), program and résumé lines in one folder, and say aloud your thirty-second story once.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which best defines theater?',
    replies: [
      'Live performers and a live audience, together in the same place',
      'Any story shown on a screen',
      'A play read silently on the page',
      'A concert with no story',
    ],
    right: 0,
    why: 'Theater depends on a live exchange between performers and audience. Recordings and silent reading remove that, and a concert may have no play at all.',
  },
  {
    ask: 'A company stages a play with the audience seated on all four sides of the acting area. What kind of stage is this?',
    replies: [
      'Proscenium',
      'Thrust',
      'Fly tower',
      'Arena, or in the round',
    ],
    right: 3,
    why: 'Seating on all four sides is an arena (in the round) stage. A proscenium faces one direction, and a thrust has three sides of seating.',
  },
  {
    ask: 'An actor faces the audience and is told to cross "stage left". Which way does she move?',
    replies: [
      'Toward her own right hand',
      'Toward the audience\'s left hand',
      'Toward her own left hand',
      'Toward the back wall',
    ],
    right: 2,
    why: 'Stage directions are given from the actor\'s point of view. Stage left is her left, which appears on the audience\'s right.',
  },
  {
    ask: 'Which feature belongs to ancient Greek theater?',
    replies: [
      'Women actors in leading roles',
      'A chorus and masks in an open-air festival',
      'Electric lighting',
      'Printed tickets sold for each seat',
    ],
    right: 1,
    why: 'Greek plays used masks and a chorus at an outdoor festival, with an all-male cast. Electric light and printed tickets came millennia later.',
  },
  {
    ask: 'Why did Shakespeare\'s characters often describe the scene in their lines?',
    replies: [
      'The Globe had little scenery and no electric lights',
      'The actors forgot the set',
      'Theaters banned all props',
      'The audience could not see the stage',
    ],
    right: 0,
    why: 'With daylight performances and little scenery, the words themselves told the audience where and when the scene happened.',
  },
  {
    ask: 'Which play is usually named as a milestone of realism?',
    replies: [
      'Oedipus the King',
      'Everyman',
      'Oklahoma!',
      'A Doll\'s House',
    ],
    right: 3,
    why: 'Ibsen\'s A Doll\'s House (1879) put ordinary people in a real home speaking everyday speech. Oedipus is Greek, Everyman is medieval and Oklahoma! is a musical.',
  },
  {
    ask: 'During a show the lights change at exactly the same word every night. Who calls that cue?',
    replies: [
      'The playwright from the audience',
      'The actor who speaks the line',
      'The stage manager, from the prompt book',
      'The costume designer',
    ],
    right: 2,
    why: 'The stage manager marks every cue in the prompt book and calls it during the show so each performance matches. Designers set cues earlier in rehearsal.',
  },
  {
    ask: 'A director wants the audience to feel that a scene is a cold, empty night. Who builds the colors and brightness that help create it?',
    replies: [
      'The lighting designer',
      'The set painter alone',
      'The playwright on opening night',
      'The ticket seller',
    ],
    right: 0,
    why: 'The lighting designer chooses what is lit, how bright, and what color. Their work shapes mood without changing a single word.',
  },
  {
    ask: 'In a script line "ANA: (whispering) I am fine," what does the word "whispering" tell us?',
    replies: [
      'It is a word Ana says aloud',
      'A stage direction about how to say the line',
      'The end of the scene',
      'The name of the next character',
    ],
    right: 1,
    why: 'Words in parentheses are stage directions for the actor. They are not spoken aloud, and they do not name characters or mark scenes.',
  },
  {
    ask: 'Which sentence belongs in a strong theater review?',
    replies: [
      'Loved it, five stars, go see it.',
      'The play lasts two hours and has two acts.',
      'The set was ugly and the cast should be fired.',
      'The lone spotlight on the empty chair made the loss feel real, which is why the final scene worked.',
    ],
    right: 3,
    why: 'A strong review names a specific moment and explains its effect with a reason. Bare opinions, plain facts and personal attacks do not do that.',
  },
  {
    ask: 'Which is the best statement of a character\'s want in a scene?',
    replies: [
      'She is nervous and sad',
      'She is standing near the window',
      'She wants to make her brother admit he lied',
      'She is in the kitchen',
    ],
    right: 2,
    why: 'A want is an action aimed at the other character. A feeling, a position and a place are not things she is trying to get.',
  },
  {
    ask: 'A ground plan is drawn at 1/2 inch to 1 foot. A table is drawn 3 inches long. How long is the real table?',
    replies: [
      '6 feet',
      '3 feet',
      '1.5 feet',
      '12 feet',
    ],
    right: 0,
    why: 'Half an inch is one foot, so each inch is two feet. Three inches is six feet.',
  },
  {
    ask: 'Which is the right order when a stage manager calls a light cue?',
    replies: [
      '"Go," then "standby"',
      '"Standby light cue 5," then "Light cue 5, go."',
      '"Standby" and nothing after it',
      '"Lights" at any moment',
    ],
    right: 1,
    why: 'Standby warns the operator to be ready, and go means act now. Reversing them or leaving out the warning risks a missed or startling cue.',
  },
  {
    ask: 'Which line belongs in a rehearsal report?',
    replies: [
      'The cast was lazy tonight.',
      'The director seemed upset.',
      'Rehearsal felt bad.',
      'The teacup cracked in scene 2, and a spare is needed by Thursday.',
    ],
    right: 3,
    why: 'It states a fact, names the department that must act and gives a date. The others are opinions or moods that nobody can act on.',
  },
  {
    ask: 'Curtain is at 7:30 PM. When is the half hour call?',
    replies: [
      '6:30 PM',
      '7:25 PM',
      '7:00 PM',
      '7:30 PM',
    ],
    right: 2,
    why: 'The half hour call is about thirty minutes before curtain, which is 7:00. Places comes about five minutes before curtain.',
  },
  {
    ask: 'A script says: "(A bare platform. NORA: This is the forest, and it is midnight.)" and the audience believes her. Which period fits best?',
    replies: [
      'Elizabethan, where words set the scene',
      'Realism, where a box set shows the forest',
      'Greek, where a messenger reports it',
      'A modern musical, where songs set the time',
    ],
    right: 0,
    why: 'A bare stage in daylight, with a character saying where and when it is, is the Elizabethan habit. Realism would build the room, and Greek theater would use a chorus or messenger.',
  },
  {
    ask: 'A theater has 80 seats. For Friday, 75% are sold at $20 each. How much did the box office take in?',
    replies: [
      '$1,500',
      '$1,600',
      '$1,000',
      '$1,200',
    ],
    right: 3,
    why: '75% of 80 is 60 seats, and 60 × $20 = $1,200.',
  },
  {
    ask: 'A volunteer wants to hang a stage lamp without its safety cable because the clamp "feels tight." What is the right answer?',
    replies: [
      'Fine, tight clamps never fail',
      'No. Every hung lamp gets its safety cable, every time',
      'Fine, if the lamp is turned off',
      'Only on lamps over the audience',
    ],
    right: 1,
    why: 'A clamp can loosen from a bump or vibration, and the cable is what keeps the lamp from falling. It is never optional.',
  },
  {
    ask: 'After a test run of your scene, a friend says she did not understand why a character crossed the room. What do you do first?',
    replies: [
      'Explain why she is wrong',
      'Delete the whole scene',
      'Cut all movement from the scene',
      'Write the note down, ask what she thought was happening, then check the move\'s reason',
    ],
    right: 3,
    why: 'A note tells you what an audience saw. Listening and asking shows whether the move needs a clearer reason, or should be cut.',
  },
  {
    ask: 'Which résumé line best describes a small, solo home theater project?',
    replies: [
      'Directed and stage-managed a 3-minute staged reading for 4 viewers',
      'Responsible for theater things',
      'Produced a major stage show',
      'Helped with a play',
    ],
    right: 0,
    why: 'It begins with a verb, gives real numbers and claims only what happened. The others are vague or claim more than was done.',
  },
];
