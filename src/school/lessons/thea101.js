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
];
