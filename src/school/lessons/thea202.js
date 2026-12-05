// THEA 202 — Stagecraft: Sets, Lights & Sound. Professor Esperanza Ibarguen, the Stage
// (the Great Theater). Reading a floor plan and building a set safely; stage lighting;
// sound, props and costumes; running a show from the stage manager's prompt book.
// Its stations: 0 the demonstration table (a floor plan, a flat, a tape measure),
// 1 the wings (Marcus, the stage manager: the props table, the prompt book),
// 2 the lighting gallery (Bea, the lighting technician: an instrument, gels, a console).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'thea202-1',
    title: 'Reading a floor plan and building a set safely',
    minutes: 13,
    goals: [
      'Read a floor plan, its scale and its stage directions',
      'Explain how a simple flat is built, covered and braced',
      'Work safely in a scene shop and keep a set safe for actors',
    ],
    steps: [
      {
        say: 'Welcome to Stagecraft. Every show you have loved had a crew that built it, lit it and ran it. Today we start with the floor: the set.',
        board: {
          title: 'THEA 202 · Lesson 1: Floor plans and sets',
          lines: [
            'Floor plan: the set seen from above, drawn to scale',
            'Flat: the basic wall of a stage set',
            'Bracing: how scenery stays standing',
            'Safety: the first rule of every shop',
          ],
        },
      },
      { say: 'A floor plan is the set drawn as if you took the roof off and looked straight down. Walls, doors, furniture and platforms appear as outlines.' },
      { say: 'Why draw it? The director, carpenters, designers and actors must all agree on where everything stands before anyone cuts wood.' },
      {
        say: 'The stage has its own words for places. They are named from the actor\'s point of view, standing on stage and facing the audience.',
        board: {
          title: 'Stage directions (actor faces the audience)',
          lines: [
            'Stage right: the actor\'s right hand',
            'Stage left: the actor\'s left hand',
            'Downstage: toward the audience',
            'Upstage: away from the audience',
          ],
        },
      },
      { say: 'Old stages sloped upward toward the back, so walking away from the audience meant walking "up" the stage. The words stayed when the floors went flat.' },
      {
        check: {
          ask: 'An actor faces the audience and walks to the side of the stage that is on the audience\'s right. Which direction is that, in stage terms?',
          replies: [
            'Stage right',
            'Stage left',
            'Upstage',
            'Downstage',
          ],
          right: 1,
          why: 'The audience\'s right is the actor\'s left, because they face each other. So the actor walks stage left. Always think from the actor\'s view.',
        },
      },
      {
        say: 'Two lines anchor a plan. The center line runs straight back from the middle of the audience. The plaster line marks the front of the stage opening.',
        board: {
          title: 'The two anchor lines',
          lines: [
            'Center line: splits the stage left from right',
            'Plaster line: the front edge of the stage opening',
            'Measure left or right from the center line',
            'Measure upstage from the plaster line',
          ],
        },
      },
      {
        say: 'A plan is drawn to scale. In the U.S., a common theater scale is half an inch on paper for one foot of real stage. Written as 1/2 inch equals 1 foot.',
        board: {
          title: 'Scale: 1/2 inch = 1 foot',
          lines: [
            '1 inch on paper = 2 feet on stage',
            'Real feet × 1/2 = inches on paper',
            'Inches on paper × 2 = real feet',
            'Example: a 10-foot wall draws 5 inches long',
          ],
        },
      },
      {
        solve: {
          title: 'Drawing a wall to scale',
          prompt: 'The back wall of your set is 18 feet long. Your plan is drawn at 1/2 inch = 1 foot. How many inches long is the wall on paper?',
          answer: 9,
          unit: 'inches',
          hints: [
            'One foot of stage takes half an inch of paper.',
            'Multiply the 18 feet by 1/2 inch.',
            '18 × 0.5 = ?',
          ],
          solution: 'Each foot becomes 1/2 inch. 18 feet × 1/2 inch = 9 inches. Check by going back: 9 inches × 2 feet per inch = 18 feet.',
          after: 'Good. The same trick works backward: a door that draws 1.5 inches wide is 3 feet in real life.',
        },
      },
      {
        say: 'Now the building. The basic piece of scenery is the flat: a wooden frame covered with a skin, a wall you can move. Many walls and doors are flats.',
        board: {
          title: 'Anatomy of a flat',
          lines: [
            'Stiles: the two upright sides',
            'Rails: the top and bottom crosspieces',
            'Toggles: crossbars in between for strength',
            'Skin: muslin (soft flat) or thin plywood (hard flat)',
          ],
        },
      },
      { say: 'A common flat is four feet wide, so a wall is built in four-foot sections. An 18-foot wall is four flats and a narrow filler, joined edge to edge.' },
      {
        lab: {
          title: 'Mark the floor, check the set',
          at: 0,
          intro: 'Come to the table. I have a plan, a tape measure and a small flat. Let us put the plan on the floor and make sure it will stand.',
          steps: [
            {
              do: 'Tape the center line on the floor',
              see: 'A long strip of tape runs from the middle of the stage straight upstage. Every other measurement will start from it or from the plaster line.',
            },
            {
              do: 'Read the back wall\'s position',
              ask: 'The plan shows the back wall 6 inches upstage of the plaster line, at 1/2 inch = 1 foot. How far is that in real life?',
              replies: ['3 feet', '6 feet', '12 feet'],
              right: 2,
              why: 'Each half inch is one foot, so 6 inches is 12 half-inches: 12 feet. Dividing by two instead gives the wrong answer.',
            },
            {
              do: 'Stand the small flat and let go',
              see: 'It rocks, then leans and would fall onto an actor. A tall flat standing alone is a hazard.',
            },
            {
              do: 'Brace it and weigh it',
              see: 'A stage brace runs from the flat to a screw in the floor, and a sandbag sits on the foot. The flat now stands still when you push it lightly.',
            },
            {
              do: 'Check the sightlines from a side seat',
              ask: 'From the far side seat you can see backstage past the edge of the wall. What do you add?',
              replies: ['More paint on the wall', 'Masking: a flat or curtain to hide the gap', 'A brighter light'],
              right: 1,
              why: 'Masking is any flat or curtain that hides the wings and the backstage crew from the audience. Paint or light will not fix a line of sight.',
            },
          ],
          record: 'In your own words: why do we measure every set piece from the plaster line and the center line?',
          after: 'That is how a drawing becomes a stage. Plan, tape, build, brace, check.',
        },
      },
      { say: 'Tall pieces that cannot stand on their own may be flown, hung from lines above the stage, like the scenery over the fly tower you can see up there.' },
      {
        say: 'Now safety, which comes before speed. A show is never worth an injury. These are the habits every scene shop teaches on the first day.',
        board: {
          title: 'Shop safety',
          lines: [
            'Eye and hearing protection for tools',
            'Never use a power tool alone or without training',
            'Tie hair back, no loose sleeves or jewelry',
            'Ladders: three points of contact, a partner below',
            'Sets must leave exits clear and use fire-safe materials',
          ],
        },
      },
      {
        check: {
          ask: 'Dev is finishing a flat late at night and the shop is empty. He wants to use the table saw to finish quickly. What should he do?',
          replies: [
            'Use it, but carefully and fast',
            'Use it with only the safety glasses on',
            'Stop and cut it with a trained person nearby, or wait for tomorrow',
            'Ask a friend to hold the wood in place while he cuts',
          ],
          right: 2,
          why: 'Power tools are used with training and another person present. A friend holding the wood puts hands near the blade. The deadline can wait; fingers cannot grow back.',
        },
      },
      {
        say: 'The set must also be safe for the actors. Platforms need rails or marked edges, stairs need grip, and loose cables must never cross a dark path.',
      },
      {
        note: {
          prompt: 'Sketch the floor plan of one room you know well: doors, windows, big furniture. Label stage left, stage right, upstage and downstage.',
          example: 'My kitchen as a stage: door is stage left, table center, window upstage. The audience sits where the fridge is.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A floor plan is the set seen from above, drawn to scale and measured from the center line and the plaster line.',
      'Stage left and right are the actor\'s left and right as the actor faces the audience; downstage is toward the audience.',
      'A flat is a framed wall with a skin; it must be braced or weighted, and masking hides the wings.',
      'Safety comes first: protection, training, a partner, clear exits, and fire-safe materials.',
    ],
    words: [
      { term: 'floor plan', means: 'a drawing of the set from above, to scale' },
      { term: 'plaster line', means: 'the front edge of the stage opening, the zero line for measuring upstage' },
      { term: 'center line', means: 'the line from the middle of the audience straight back across the stage' },
      { term: 'upstage', means: 'the part of the stage farthest from the audience' },
      { term: 'flat', means: 'a wooden frame covered with a skin, used as a scenery wall' },
      { term: 'sightline', means: 'the line of sight from a seat to the stage' },
      { term: 'masking', means: 'curtains or flats that hide the wings from the audience' },
    ],
    homework: {
      deed: 'Draw a floor plan of a room to scale on graph paper',
      how: 'Measure one room in your home with a tape measure. On graph paper, let one square equal one foot. Draw the walls, door, window and large furniture. Mark which wall is "upstage" if the audience sat at the door.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'thea202-2',
    title: 'Stage lighting: instruments, color and cues',
    minutes: 13,
    goals: [
      'Name the main stage lights and what each does',
      'Choose color and angle to light an actor and set a mood',
      'Count how many lamps a circuit can carry, and read a light cue',
    ],
    steps: [
      {
        say: 'Last time, the set. Now the light. If the audience cannot see the actor\'s face, they cannot follow the story. Light does more than show things.',
        board: {
          title: 'THEA 202 · Lesson 2: Stage lighting',
          lines: [
            'The jobs of light: visibility, focus, mood, time and place',
            'Instruments: Fresnel, ellipsoidal, PAR, LED',
            'Color: warm and cool, and what a filter does',
            'Cues: changes in the light, numbered and timed',
          ],
        },
      },
      { say: 'Lighting designers play with four things: how bright the light is, what color it is, where it comes from, and how it moves from one look to another.' },
      {
        say: 'Start with the lamps. An instrument is the stage word for a light. Three older types are still everywhere, and LED versions of all three now exist.',
        board: {
          title: 'Common instruments',
          lines: [
            'Fresnel: soft-edged beam, a wash of light',
            'Ellipsoidal (Leko): sharp edge, shutters, can cast patterns',
            'PAR can: bright oval beam, a rugged workhorse',
            'LED: color-changing fixtures with no gels',
          ],
        },
      },
      { say: 'The ellipsoidal has shutters, metal blades that slice the beam to fit a doorway or a table. A pattern called a gobo can project leaves or windows.' },
      {
        check: {
          ask: 'You want a crisp, sharp-edged pool of light on a doorway, with no spill onto the wall beside it. Which instrument fits best?',
          replies: [
            'An ellipsoidal, with its shutters',
            'A Fresnel with barn doors left wide open',
            'A bare household bulb',
            'A PAR can aimed at the ceiling',
          ],
          right: 0,
          why: 'The ellipsoidal\'s shutters shape a sharp edge. A Fresnel has a soft edge that spills, and a bare bulb and a PAR aimed at the ceiling cannot be shaped at all.',
        },
      },
      {
        say: 'Color comes from gels, thin sheets of colored plastic in front of the lamp. Warm colors like amber suggest sun and comfort. Cool ones suggest night.',
      },
      {
        say: 'A gel is a filter, so it only removes light. A red gel lets red through and blocks most of the rest. Blue cloth under red light looks nearly black.',
        board: {
          title: 'Color and filters',
          lines: [
            'Warm: amber, pink. Cool: blue, lavender',
            'A gel passes its own color and blocks most of the rest',
            'Light mixes by adding: red + green = yellow',
            'Red + green + blue light together = white',
          ],
        },
      },
      {
        check: {
          ask: 'Nina\'s costume is bright blue. The lighting designer washes the stage in deep red light. What will the audience most likely see?',
          replies: [
            'A bright, vivid blue costume',
            'A purple costume',
            'A bright yellow costume',
            'A dark, almost black costume',
          ],
          right: 3,
          why: 'Blue cloth reflects blue light. Deep red light contains almost none, so the costume has little to reflect and looks very dark. This is why designers and costumers talk early.',
        },
      },
      { say: 'So when you plan color, think of the whole picture: set, skin tone and costume. A pretty gel that turns a face gray is the wrong gel.' },
      {
        say: 'Now direction. A classic way to light an actor uses two instruments, one from each side, about forty-five degrees up from the front.',
        board: {
          title: 'Lighting one acting area',
          lines: [
            'Two lights from the front, one from each side',
            'Each about 45 degrees up and out from the actor',
            'One warm, one cool: faces keep shape',
            'Add backlight to lift actors from the background',
          ],
        },
      },
      { say: 'Light from straight above makes dark eye sockets. Light from one side shows half a face. A crossing pair keeps a face readable and gives it shape.' },
      {
        lab: {
          title: 'Focus a light and change its color',
          at: 2,
          intro: 'Come up to the lighting gallery. Bea will hang an instrument with you. Watch every step, because the safety steps are the real lesson.',
          steps: [
            {
              do: 'Check the clamp and clip on the safety cable',
              see: 'Bea tightens the clamp to the pipe, then loops a steel cable around the pipe and the lamp. If the clamp ever failed, the cable would catch the lamp.',
            },
            {
              do: 'Aim the beam at the doorway',
              see: 'A bright circle lands on the stage, too big and soft at the edge. It spills onto the wall beside the door.',
            },
            {
              do: 'Push the shutters in to shape it',
              see: 'The blades cut the circle into a rectangle that fits the doorway exactly. The edge is crisp and the wall goes dark.',
            },
            {
              do: 'Slip an amber gel into the frame',
              ask: 'The scene is a late afternoon in summer. How does the amber look suit it?',
              replies: ['It feels warm and golden', 'It feels cold and eerie', 'It looks like a hospital'],
              right: 0,
              why: 'Amber matches low sunlight, so the audience reads a warm afternoon. A blue gel would suggest night or coldness.',
            },
            {
              do: 'Run the cue: fade up over three seconds',
              see: 'The light rises smoothly to full in three seconds. Bea says "that was cue 4, three-second fade, full." She writes it in the cue sheet.',
            },
          ],
          record: 'In your own words: why does Bea check the safety cable before she focuses the lamp?',
          after: 'Hang, focus, color, cue. That is the basic routine of every lighting technician in every theater in the world.',
        },
      },
      {
        say: 'A cue is a recorded change in the light. It has a number, the brightness of each light in percent, and a fade time in seconds. The console stores it.',
        board: {
          title: 'A light cue',
          lines: [
            'LX 4: Fade up, 3 seconds, to 100 percent',
            'LX 5: Fade to half, 5 seconds, cool wash only',
            'LX 6: Blackout, 1 second',
            'A cue sheet lists every cue, its page and its look',
          ],
        },
      },
      { say: 'Power matters too. A circuit has a limit. The rule is watts equals volts times amps. A common U.S. stage circuit is 120 volts at 20 amps.' },
      {
        say: 'So that circuit carries 120 times 20, or 2,400 watts. For a safety margin, many crews load it to only 80 percent. That is 1,920 watts.',
      },
      {
        solve: {
          title: 'Lamps on a circuit',
          prompt: 'A 20-amp, 120-volt circuit is loaded to 80 percent of its limit. How many 500-watt lamps can it safely carry?',
          answer: 3,
          unit: 'lamps',
          hints: [
            'Find the circuit\'s total watts first: volts times amps.',
            '120 × 20 = 2,400 watts. Take 80 percent of that: 1,920.',
            '1,920 ÷ 500 = 3.84. You cannot add part of a lamp, and you must not go over.',
          ],
          solution: 'Total = 120 V × 20 A = 2,400 W. At 80 percent: 0.8 × 2,400 = 1,920 W. 1,920 ÷ 500 = 3.84, so round down to 3 lamps (1,500 W). Four lamps would be 2,000 W, over the safe load.',
          after: 'Always round down. A tripped breaker in the middle of a scene is a cue nobody wrote.',
        },
      },
      {
        note: {
          prompt: 'Look at one light in your day, like a window at sunset or a lamp at night. Where does it come from, what color is it, and what mood does it make?',
          example: 'A desk lamp, warm and low from the left. It makes the room feel private and quiet, like a late-night scene.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Light controls brightness, color, direction and movement; the main instruments are Fresnel, ellipsoidal, PAR and LED.',
      'A gel is a filter: it blocks most colors but its own, so costume colors can change a lot under colored light.',
      'Light each area from two sides at about 45 degrees, often one warm and one cool.',
      'A cue is a numbered, timed change; circuits are limited by watts = volts × amps, and safety cables are never skipped.',
    ],
    words: [
      { term: 'instrument', means: 'a stage light' },
      { term: 'ellipsoidal', means: 'a spotlight with shutters that gives a sharp-edged, shapeable beam' },
      { term: 'Fresnel', means: 'a lamp with a ringed lens that gives a soft-edged wash of light' },
      { term: 'gel', means: 'a thin colored plastic sheet that filters a lamp\'s light' },
      { term: 'gobo', means: 'a metal or glass pattern placed in a light to project a shape' },
      { term: 'cue', means: 'a numbered, timed change in the light, sound or scenery' },
      { term: 'circuit', means: 'one electrical line with a limit on how many watts it can carry' },
    ],
    homework: {
      deed: 'Light a face with a lamp and photograph three angles',
      how: 'Ask a friend or use a mirror. Use one lamp, in a dim room. Photograph the face lit from the front, from one side, and from straight above. Write one sentence on the mood each makes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'thea202-3',
    title: 'Sound, props and costumes',
    minutes: 13,
    goals: [
      'Plan and write sound cues, and stop feedback',
      'Make a props list and run a props table',
      'Explain what a costume plot is and why costumes must work on stage',
    ],
    steps: [
      {
        say: 'We have a set and a light. Now we add the things you hear, hold and wear. Sound, props and costumes make the world feel lived in.',
        board: {
          title: 'THEA 202 · Lesson 3: Sound, props, costumes',
          lines: [
            'Sound: effects, music and the actors\' voices',
            'Props: everything an actor handles',
            'Costumes: what tells us who someone is',
            'Each department keeps a plan and a list',
          ],
        },
      },
      { say: 'Sound has two jobs. Reinforcement helps the audience hear the actors. Design adds music and effects, like a doorbell, rain or a telephone.' },
      {
        say: 'A basic sound system is simple. Sources send signal to a mixing board. The board balances them with faders. Amplifiers send the result to speakers.',
        board: {
          title: 'The sound chain',
          lines: [
            'Source: microphone, laptop, live musician',
            'Mixer: faders set how loud each source is',
            'Amplifier: makes the signal strong enough',
            'Speakers: placed so sound seems to come from the right place',
          ],
        },
      },
      { say: 'Sound cues are written like light cues: a number, what plays, how loud, the fade. Many shows play them from a laptop; an operator presses go.' },
      {
        say: 'Here is the classic microphone problem: feedback, the howling squeal. A mic hears the speaker, which sends the sound back, louder each time.',
      },
      {
        check: {
          ask: 'A wireless mic squeals when Maya walks near the front speaker. What is the best first fix?',
          replies: [
            'Ask Maya to talk much louder',
            'Lower the mic\'s volume and keep it away from the speaker\'s path',
            'Turn the speakers up so they drown it out',
            'Take the batteries out during the scene',
          ],
          right: 1,
          why: 'Feedback is a loop, so you break it: lower the gain, move the mic or the speaker so the mic does not hear it. Turning speakers up makes the loop worse.',
        },
      },
      { say: 'Levels matter. Dialogue must stay clear over any music. A good designer sets effects under the voices so no line is lost.' },
      { say: 'A safety note. Long exposure to loud sound damages hearing for good. About 85 dBA is the usual limit for an eight-hour day. Keep levels fair.' },
      {
        say: 'Now props, short for properties: the movable objects on stage that are not scenery or costume. A letter, a teacup, a sword, a phone, a chair.',
        board: {
          title: 'Kinds of props',
          lines: [
            'Hand props: carried by actors (a letter, a cup)',
            'Set props: furniture and decor (a lamp, a rug)',
            'Consumables: used up (food, drink, paper to tear)',
            'Practicals: items that really work (a lamp that lights)',
          ],
        },
      },
      { say: 'To build a props list, read the script with a pencil. Mark every object named or implied, with its page, its scene and the actor who uses it.' },
      {
        lab: {
          title: 'Run the props table',
          at: 1,
          intro: 'Come over to the wings. Marcus has a props table for the second act. He will show you how a show never loses a teacup.',
          steps: [
            {
              do: 'Trace each prop\'s outline on the table with tape',
              see: 'Every item now has a taped silhouette. When the letter is gone, an empty outline shows everyone, at once, that it is on stage.',
            },
            {
              do: 'Check the candle on the props list',
              ask: 'In scene 2, Ben lights a candle. What does the props manager check first?',
              replies: ['Whether open flames are allowed in this theater and who is trained', 'Whether the candle matches the wallpaper', 'How cheaply the candle can be bought'],
              right: 0,
              why: 'Fire is a safety rule before it is a style choice. Many theaters use electric candles or need approval from the fire marshal for flame.',
            },
            {
              do: 'Preset the props before the show',
              see: 'Marcus walks the table with his list and checks each prop off, then does the same at the half-hour call. Props that start on stage are set by hand.',
            },
            {
              do: 'Find a missing prop at half hour',
              ask: 'The bottle for Act 2 is not on the table at half hour. What does Marcus do?',
              replies: ['Find it or set the spare, and tell the actors about the change', 'Say nothing and hope', 'Ask the actor to pretend with empty hands'],
              right: 0,
              why: 'The stage manager finds or replaces the prop before places is called, and tells the actors about any change. Pretending is the last resort, not the plan.',
            },
          ],
          record: 'In your own words: why is a taped outline better than just telling people where things go?',
          after: 'A props table is a tiny act of trust. Everything has a home, and everyone can see when it is missing.',
        },
      },
      {
        say: 'Costumes tell us who a person is before they speak: age, job, money, mood. Colors and cloth carry meaning, and so does a worn-out sleeve.',
      },
      {
        say: 'The costume designer builds a costume plot. It is a chart listing every character, every scene, and every costume piece they wear in it.',
        board: {
          title: 'A costume plot (a piece of it)',
          lines: [
            'Character: Nora (scene 1) blue dress, apron',
            'Character: Nora (scene 3) blue dress, no apron, coat',
            'Notes: quick change in the stage right wing, 30 seconds',
            'Each actor\'s measurements are on file',
          ],
        },
      },
      { say: 'A costume must work on a body in motion. Actors run, sit, fight and breathe hard. If it will not let them move, it does not belong on stage.' },
      {
        check: {
          ask: 'The designer makes a gorgeous tight jacket for a character who sword-fights in Act 2. The actor cannot lift his arms. What is the likely fix?',
          replies: [
            'Make the actor lift his arms less',
            'Cut the fight scene',
            'Rebuild the jacket so it lets him move, then test it in a fight rehearsal',
            'Keep the jacket and hope the stitching stretches',
          ],
          right: 2,
          why: 'A costume is for action as well as looks. Adding room under the arm and testing in rehearsal solves it. Bending the show or the actor around the clothes puts the cart before the horse.',
        },
      },
      { say: 'Keep every costume in a labeled bag or on a rack with the actor\'s name. Wardrobe crews wash, mend and press before every show.' },
      {
        note: {
          prompt: 'Think of a movie scene you remember. What sound or costume told you the most about a character without a word being said?',
          example: 'In a scary film, the quiet hum of a refrigerator suddenly stopping. It told me something was wrong.',
        },
      },
      {
        code: {
          title: 'Write three sound cues',
          kind: 'write',
          prompt: 'A scene starts with a quiet kitchen at night, a phone rings once, then a door slams. Write three numbered sound cues (SQ 1, SQ 2, SQ 3). Each needs what plays and a level or fade.',
          starter: 'Phone rings. Door slams.',
          tests: [
            { name: 'Three numbered cues, SQ 1 to SQ 3', count: '\\bSQ\\s?[123]\\b', min: 3 },
            { name: 'Mentions the phone', uses: '\\b(phone|ring)', flags: 'i' },
            { name: 'Mentions the door', uses: '\\bdoor\\b', flags: 'i' },
            { name: 'Gives a level or fade (percent, dB, seconds, fade)', uses: '\\b(percent|%|dB|decibel|second|fade|quiet|soft|loud)', flags: 'i' },
          ],
          hints: [
            'Start each line with SQ and a number, then say what plays.',
            'Add how loud or how long: "fade in over 5 seconds", "quiet", "full level".',
          ],
          solution: 'SQ 1: Kitchen hum at low level, fade in over 5 seconds, quiet. SQ 2: Phone rings once, medium level, no fade. SQ 3: Door slams offstage, loud, on the actor\'s line.',
          review: 'Are the cues numbered and clearly separate, does each say what plays, and does each give a level, fade or timing someone could really set on a board?',
          after: 'That is a sound plot in miniature. The operator can run your cues with no questions.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sound has reinforcement and design jobs; feedback is a loop you break by lowering gain or moving the mic away from the speaker.',
      'Protect hearing: long exposure to loud sound does lasting harm, with about 85 dBA (A-weighted decibels) the usual limit for an eight-hour day.',
      'A props list comes from reading the script; a taped props table shows at a glance when something is missing.',
      'A costume plot tracks every costume by character and scene, and costumes must let actors move.',
    ],
    words: [
      { term: 'feedback', means: 'a howling loop when a microphone hears the sound from its own speaker' },
      { term: 'fader', means: 'a slider on a mixing board that sets one source\'s volume' },
      { term: 'sound cue', means: 'a numbered sound change: what plays, how loud and how long' },
      { term: 'hand prop', means: 'an object an actor carries or uses on stage' },
      { term: 'practical', means: 'a prop that really works, like a lamp that lights' },
      { term: 'props table', means: 'a table in the wings where each prop waits in a taped outline' },
      { term: 'costume plot', means: 'a chart of every costume each character wears in every scene' },
    ],
    homework: {
      deed: 'Make a props list for one scene of a play or film',
      how: 'Pick a short scene from a play you have read or a film clip. Read or watch it, and list every object an actor uses. Mark which ones are hand props and which are consumables. Note one safety issue.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'thea202-4',
    title: 'Running a show: the stage manager\'s prompt book',
    minutes: 14,
    goals: [
      'Explain what a stage manager does before and during a show',
      'Give the calls and a cue in the right order',
      'Plan a show\'s call times and running time',
    ],
    steps: [
      {
        say: 'Now the person who holds it all together. Sets, lights, sound, props and costumes all meet in one pair of hands: the stage manager.',
        board: {
          title: 'THEA 202 · Lesson 4: Running a show',
          lines: [
            'The stage manager: the link between all departments',
            'The prompt book: the script with every cue',
            'Calls: half hour, fifteen, five, places',
            'Standby and go: the two words of calling a cue',
          ],
        },
      },
      { say: 'In rehearsal, the stage manager takes notes, tracks the schedule and writes down every move and change. During the show, the stage manager runs it.' },
      {
        say: 'The core tool is the prompt book. It is a binder with the script, the blocking notes, every cue marked in pencil, the contact list and the schedule.',
        board: {
          title: 'Inside a prompt book',
          lines: [
            'The script, one page per sheet, in a binder',
            'Cue marks in pencil: lights (LX), sound (SQ)',
            'Blocking notes and prop moves',
            'Contact sheet and the rehearsal schedule',
          ],
        },
      },
      { say: 'The stage manager sits in the wings or at a booth with a clear view and a headset, and is the one person every department can reach.' },
      { say: 'Pencil is the point. A show keeps changing. Cues move, lines are cut. The book must change with it, and everyone must work from the latest page.' },
      {
        say: 'Now the calls: announcements at set times before curtain, so nobody is late. These are the usual times, but each theater sets its own.',
        board: {
          title: 'The calls before curtain',
          lines: [
            'Half hour: 30 minutes before the show begins',
            'Fifteen: 15 minutes before',
            'Five: five minutes before',
            'Places: everyone to their starting positions',
          ],
        },
      },
      {
        check: {
          ask: 'Curtain is at 8:00 PM. When does the stage manager call "fifteen"?',
          replies: [
            'At 7:30 PM',
            'At 7:45 PM',
            'At 7:15 PM',
            'At 8:15 PM',
          ],
          right: 1,
          why: 'Fifteen means fifteen minutes before curtain: 8:00 minus 15 is 7:45. Half hour would be 7:30, and five would be 7:55.',
        },
      },
      {
        say: 'During the show, the stage manager calls cues on a headset. Every cue gets two lines. The first is the standby, a warning that a cue is coming.',
      },
      {
        say: 'The second is the go, said at the exact moment in the script. The operator hears "standby" and answers, so the stage manager knows they are ready.',
        board: {
          title: 'Calling a cue',
          lines: [
            'SM: "Standby lights 14, sound 15."',
            'Operators: "Lights standing by." "Sound standing by."',
            'SM, at the right word: "Lights 14, go. Sound 15, go."',
            'The cue happens when go is said, not before',
          ],
        },
      },
      { say: 'Each department has its own letters. LX is lights and SQ is sound; flying scenery may be a separate list. The SM calls them in script order.' },
      { say: 'Why two words? Because "go" must always be a safe signal. A standby gives everyone a moment to get ready, so go lands exactly on time.' },
      {
        lab: {
          title: 'Call a cue from the wings',
          at: 1,
          intro: 'Come to the wings. Marcus will give you the headset and the book. Today you call one cue, and you will feel how quiet the work is.',
          steps: [
            {
              do: 'Find cue 14 in the book and mark it',
              see: 'On the script page, a pencil line points to the word "Tonight." Beside it you write LX 14 and SQ 15, and a small mark one line earlier for the warning.',
            },
            {
              do: 'Give the standby',
              see: 'You say, "Standby lights 14, sound 15." In your headset you hear Bea: "Lights standing by." Then the sound operator: "Sound standing by."',
            },
            {
              do: 'Choose when to say go',
              ask: 'When do you say "go" for cue 14?',
              replies: ['As soon as both operators answer', 'On the word "Tonight," the moment in the script', 'When the actor looks at you'],
              right: 1,
              why: 'Standby readies the crew, but go belongs to the exact moment in the script. Calling it early moves the cue away from the story.',
            },
            {
              do: 'Handle a problem: the light is stuck',
              ask: 'After standby, Bea says the lamp for cue 14 is flickering and might fail. What do you call?',
              replies: ['"Go" anyway, because the show must go on', '"Hold, please" and sort it out before going', 'Nothing, hoping she fixes it'],
              right: 1,
              why: '"Hold" tells everyone to wait. The stage manager decides whether to fix it first or change the cue. Safety and a clean show come first.',
            },
          ],
          record: 'In your own words: why do the crew listen only to the stage manager\'s voice during the show?',
          after: 'Quiet and clear, that is a stage manager\'s voice. The audience should never know you were there.',
        },
      },
      {
        check: {
          ask: 'Which best describes a stage manager\'s prompt book during a run of a show?',
          replies: [
            'A finished copy that nobody may change',
            'A pencil-marked binder that is updated as cues and lines change',
            'A list of reviews and ticket sales',
            'A cue sheet used only by the lighting operator',
          ],
          right: 1,
          why: 'The book is the show\'s living record, marked in pencil so changes can be made. It holds all departments\' cues, not only the lights.',
        },
      },
      {
        say: 'The stage manager also writes reports. After each rehearsal or show, one goes to every department: what happened, what went wrong, what to fix.',
      },
      {
        say: 'In an emergency, the stage manager is in charge backstage. If someone is hurt or there is a fire, the show stops and the emergency plan begins.',
      },
      {
        solve: {
          title: 'When does the show end?',
          prompt: 'Curtain is at 7:30 PM. Act 1 runs 55 minutes, intermission is 15 minutes, and Act 2 runs 50 minutes. At what time is the final blackout? Type it like 9:15.',
          answer: '9:30',
          accept: ['9:30pm', '9:30 pm', '9:30 p.m.', '930', '09:30'],
          hints: [
            'Add the three times together to get the total minutes.',
            '55 + 15 + 50 = 120 minutes, which is two hours.',
            'Two hours after 7:30 PM.',
          ],
          solution: 'Total = 55 + 15 + 50 = 120 minutes, or two hours. 7:30 PM plus two hours is 9:30 PM. Real shows add a few minutes for late starts and long applause.',
          after: 'The front of house team needs that number to know when the parking lot fills up again.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend what "standby" and "go" mean, and why a stage manager uses both.',
          look: ['standby', 'go', 'ready', 'warning', 'moment', 'cue'],
          model: 'Standby is a warning that a cue is about to happen, so the operator is ready. Go is the exact moment to do it. Two words keep the cue safe and on time.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The stage manager links every department, keeps the prompt book in pencil, and runs the show once rehearsals end.',
      'Calls come at fixed times before curtain: half hour, fifteen, five, then places.',
      'A cue has a standby, then a go on the exact moment; "hold" stops everything when something is wrong.',
      'Reports, a clear schedule and calm leadership in emergencies are part of the job.',
    ],
    words: [
      { term: 'stage manager', means: 'the person who runs rehearsals and calls the show from the wings' },
      { term: 'prompt book', means: 'the binder with the script, blocking, cues and contacts' },
      { term: 'call', means: 'a timed announcement before the show, like half hour' },
      { term: 'standby', means: 'the warning that a cue is about to be called' },
      { term: 'go', means: 'the word that makes a cue happen' },
      { term: 'hold', means: 'a command to stop and wait until a problem is solved' },
      { term: 'places', means: 'the call for all performers to take their starting positions' },
    ],
    homework: {
      deed: 'Mark five cues in a script and write a call sheet',
      how: 'Take a short scene. Mark five moments for a light or sound change in pencil. Write the standby and go lines for each, and a half-hour, fifteen and five-minute time for an imaginary 7:30 PM curtain.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'thea202-5',
    title: 'Drafting a plan: scale, clearances and steps',
    minutes: 13,
    goals: [
      'Draw and read a plan at quarter-inch scale',
      'Place doors, furniture and platforms so actors can move',
      'Work out a platform’s steps and check your own math',
    ],
    steps: [
      {
        say: 'In unit one you learned to read a floor plan. Now you draft one, the way a designer does, and catch the mistakes that cost shows real time.',
        board: {
          title: 'THEA 202 · Lesson 5: Drafting a plan',
          lines: [
            'A second scale: 1/4 inch = 1 foot',
            'Placing things in the right order',
            'Clearances: door swings and paths',
            'Platforms and steps, and checking your math',
          ],
        },
      },
      {
        say: 'Quarter-inch scale is the other common one. A big stage fits on a page. Half-inch suits small sets or detail. Write the scale on every drawing.',
        board: {
          title: 'Scale: 1/4 inch = 1 foot',
          lines: [
            '1 inch on paper = 4 feet on stage',
            'Feet ÷ 4 = inches on paper',
            'Inches on paper × 4 = feet',
            'Example: a 12-foot wall draws 3 inches long',
          ],
        },
      },
      {
        solve: {
          title: 'A platform at quarter scale',
          prompt: 'A platform is 12 feet long. Your plan is drawn at 1/4 inch = 1 foot. How many inches long is the platform on paper?',
          answer: 3,
          unit: 'inches',
          hints: [
            'One foot of stage takes a quarter inch of paper.',
            'Divide the 12 feet by 4.',
            '12 ÷ 4 = ?',
          ],
          solution: 'Each foot is 1/4 inch, so 12 feet × 1/4 inch = 3 inches. Check backward: 3 inches × 4 feet per inch = 12 feet.',
          after: 'Good. At this scale a ruler in inches reads in groups of four feet.',
        },
      },
      { say: 'Doors may also open outward, toward the wings. They need the same clear arc there. Decide which way each door opens before you place anything near it.' },
      {
        say: 'A worked case. A kitchen scene needs a door, a window, a table with two chairs and a counter, all inside a playing area 20 feet wide and 14 feet deep.',
      },
      { say: 'Notice what you already know. The kitchen is 20 by 14 feet, so at quarter scale its box on paper is 5 inches by 3.5 inches. Draw that first.' },
      {
        say: 'Place the things that cannot move first: doors and windows. Then the big furniture. Then the small pieces. Last, walk every actor’s path in your head.',
        board: {
          title: 'Order of placing',
          lines: [
            '1. Fixed things: doors, windows, stairs',
            '2. Big furniture: table, counter, bed',
            '3. Small furniture and set dressing',
            '4. Walk every path an actor must take',
          ],
        },
      },
      {
        say: 'A door is not a rectangle on a plan. It swings. A three-foot door sweeps an arc three feet wide, and nothing may stand inside that arc.',
        board: {
          title: 'Clearances',
          lines: [
            'Door swing: keep the whole arc clear',
            'Crossing paths: about 3 feet (36 in) wide is a common rule',
            'Wings: room for actors to stand and props to wait',
            'Exits and aisles are never blocked',
          ],
        },
      },
      {
        check: {
          ask: 'A 3-foot door opens into the room. Your plan puts a chair 2 feet from the hinge, in front of the door. What happens?',
          replies: [
            'Nothing; chairs can sit anywhere',
            'The door hits the chair; move the chair out of the arc',
            'The door only needs 1 foot of room',
            'The chair blocks the audience’s view of the door',
          ],
          right: 1,
          why: 'A door sweeps an arc as wide as the door. A chair 2 feet from the hinge is inside it, so the door will hit the chair, and so will the actor.',
        },
      },
      {
        say: 'Directors love levels: platforms that lift some actors so the audience sees everyone. A platform is only useful if actors can reach it safely.',
      },
      {
        say: 'A step has a riser, its height, and a tread, the part you stand on. About seven inches is a common stage riser. Check your venue’s rules.',
        board: {
          title: 'Platforms and steps',
          lines: [
            'Riser: the height of one step (about 7 in is common)',
            'Tread: the flat part you step on',
            'Steps needed = platform height ÷ riser',
            'Every open edge gets a rail or a clear mark',
          ],
        },
      },
      {
        solve: {
          title: 'Steps up to a platform',
          prompt: 'A platform is 21 inches tall. You want steps with a 7-inch riser. How many risers (steps up, counting the one onto the platform) do you need?',
          answer: 3,
          unit: 'risers',
          hints: [
            'Divide the platform’s height by the height of one riser.',
            '21 ÷ 7 = ?',
            'Check it by multiplying back.',
          ],
          solution: '21 inches ÷ 7 inches per riser = 3 risers. Check: 3 × 7 = 21. If the check did not land on 21, a number was wrong.',
          after: 'Always check by working backward. A wrong riser count is how people trip.',
        },
      },
      { say: 'Platforms must also hold weight. Ask the shop how a platform is built for the number of actors on it, and never stand a heavy load on an untested one.' },
      {
        say: 'Checking backward is the habit that saves you. Whenever you find a number, run it the other way. If you do not land where you started, find the slip.',
      },
      {
        say: 'The mistakes people really make on a plan are small and expensive. Learn this list, and check your own drawing against it before anyone cuts wood.',
        board: {
          title: 'Five common plan mistakes',
          lines: [
            'Using the wrong scale, or none written',
            'Measuring from the wrong zero line',
            'Forgetting that a flat is a few inches thick',
            'Forgetting wing space and the door swing',
            'Never walking the plan as an actor',
          ],
        },
      },
      {
        check: {
          ask: 'A wall measures 5 inches on a 1/4-inch plan. A tired builder reads it at 1/2-inch scale. What does he build?',
          replies: [
            'A 20-foot wall, which is correct',
            'A 2.5-foot wall',
            'A 40-foot wall',
            'A 10-foot wall, half what it should be',
          ],
          right: 3,
          why: 'At 1/4 inch per foot, 5 inches is 20 feet. Read at 1/2 inch per foot it is 10 feet, half as long. A scale written on the plan prevents this.',
        },
      },
      { say: 'Now we move from paper to the floor. Taping a plan at full size is the cheapest test there is. Nothing is built yet, so a mistake costs only tape.' },
      {
        lab: {
          title: 'Tape out the kitchen and walk it',
          at: 0,
          intro: 'Come to the table. We will tape the kitchen scene on the real floor and walk it, because a plan is only finished once an actor has crossed it.',
          steps: [
            {
              do: 'Tape the playing area and the door',
              see: 'You tape a 20 by 14 foot box, then mark the door at stage left. A curved strip of tape shows its three-foot swing.',
            },
            {
              do: 'Choose where a chair can sit',
              ask: 'Which spot is safe for the chair beside the door?',
              replies: ['Inside the swing, near the hinge', 'Just outside the swing’s edge', 'Right in the doorway'],
              right: 1,
              why: 'The chair has to sit outside the whole arc of the door, or the door will strike it. Just past the arc’s edge is the closest safe place.',
            },
            {
              do: 'Walk from the door to the table as the actor',
              see: 'The path between the counter and the table is tight. Your shoulder brushes the counter. Measured with the tape, it is 24 inches wide.',
            },
            {
              do: 'Decide what to move',
              ask: 'Your path is 24 inches wide, and the working rule is about 36. What do you do?',
              replies: ['Nothing; 24 is close enough', 'Move the table about a foot away from the counter', 'Take the counter out of the show'],
              right: 1,
              why: 'Moving the table a foot gives the actor about 36 inches, and the picture stays the same. You fix the drawing, not the show.',
            },
          ],
          record: 'In your own words: why do we place doors and windows before furniture?',
          after: 'Plan, tape, walk, fix. A designer repeats that until nobody trips.',
        },
      },
      {
        note: {
          prompt: 'In your own words, list the order you place things on a plan, and say what you check last.',
          example: 'Doors and windows first, big furniture, small pieces, then I walk each actor’s path and check the door swings.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'At 1/4 inch = 1 foot, feet ÷ 4 gives inches on paper; always write the scale on the plan.',
      'Place fixed things first, then big furniture, then small pieces, and last walk every actor’s path.',
      'A door swings an arc that must stay clear; a crossing path of about 36 inches is a common working width.',
      'Steps needed = platform height ÷ riser; check your math by working backward.',
    ],
    words: [
      { term: 'riser', means: 'the height of one step' },
      { term: 'tread', means: 'the flat part of a step that you stand on' },
      { term: 'door swing', means: 'the arc a door sweeps when it opens' },
      { term: 'clearance', means: 'the empty space that must stay free around or between things' },
      { term: 'level', means: 'a platform that puts actors at different heights' },
      { term: 'quarter-inch scale', means: 'a plan scale where 1/4 inch on paper equals 1 foot' },
    ],
    homework: {
      deed: 'Tape a short scene on your floor and walk it three times',
      how: '1. Pick a room and a short scene with a door or entrance. 2. Use painter’s tape on the floor to mark a playing area, the door and its swing, and two pieces of furniture. 3. Measure each path with a tape measure; aim for about 36 inches. 4. Walk it as each character. 5. Take a photo and write down one thing you moved.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'thea202-6',
    title: 'The lighting plot, channels and electrical math',
    minutes: 13,
    goals: [
      'Read an instrument schedule from a lighting plot',
      'Work out the amps and load of lamps on a circuit',
      'Mix colors of light and write a cue with a fade',
    ],
    steps: [
      {
        say: 'You can hang and focus a light. Now you will do what a designer hands the crew: a plot, a schedule and the math that keeps the power on.',
        board: {
          title: 'THEA 202 · Lesson 6: The lighting plot',
          lines: [
            'The plot: where every instrument hangs, seen from above',
            'The schedule: a list that describes every instrument',
            'Electrical math: amps, load and the 80 percent rule',
            'Color mixing and a cue with a fade',
          ],
        },
      },
      {
        say: 'A lighting plot is a floor plan for the lights. It shows each instrument as a symbol at its hanging position, with a number so the crew can find it.',
      },
      { say: 'Each instrument has a unit number on the plot. When Bea says “fix unit 12,” the plot tells her which lamp, on which pipe, and where it is aimed.' },
      {
        say: 'The instrument schedule is the list that goes with it. Each row is one instrument, and each column answers a question the crew will ask.',
        board: {
          title: 'One row of an instrument schedule',
          lines: [
            'Position: 1st electric, hanging position 3',
            'Type and watts: ellipsoidal, 575 W',
            'Channel and circuit: ch 12, circuit 7',
            'Color: L201 (a blue filter number)',
            'Purpose: cool front light, center',
          ],
        },
      },
      {
        say: 'A channel is the number you type at the console. A circuit is the real electrical line. A patch connects the two, so channel 12 turns on circuit 7.',
      },
      {
        say: 'Why the extra step? You can group lights on one channel, or move a lamp to another circuit without renumbering the whole show.',
      },
      {
        check: {
          ask: 'On the console you bring up channel 12, but the wrong light comes on. Which record most likely holds the mistake?',
          replies: [
            'The costume plot',
            'The patch, which links channels to circuits',
            'The prompt book’s contact sheet',
            'The set’s floor plan',
          ],
          right: 1,
          why: 'The patch decides which circuit each channel controls. If channel 12 lights the wrong lamp, the patch or the schedule is wrong. Fix it and update the paper.',
        },
      },
      {
        say: 'Now the electricity. Amps equal watts divided by volts. A common U.S. stage circuit is 120 volts, 20 amps, and crews stay under 80 percent of it.',
        board: {
          title: 'Electrical math',
          lines: [
            'Amps = watts ÷ volts',
            'Watts = volts × amps',
            '20 A × 120 V = 2,400 W; 80 percent is 1,920 W',
            'Over the limit trips the breaker or heats the wire',
          ],
        },
      },
      {
        solve: {
          title: 'Amps on a circuit',
          prompt: 'Three 575-watt lamps share one 120-volt circuit. How many amps do they draw? Round to one decimal place.',
          answer: 14.4,
          tolerance: 0.1,
          unit: 'amps',
          hints: [
            'First add up the watts: three lamps at 575 W each.',
            '3 × 575 = 1,725 watts.',
            'Divide the watts by the volts: 1,725 ÷ 120.',
          ],
          solution: 'Total watts = 3 × 575 = 1,725 W. Amps = 1,725 ÷ 120 = 14.375, which is about 14.4 A. A 20-amp circuit’s 80 percent limit is 16 A, so this is safe.',
          after: 'Good. Fourteen and a bit is under sixteen, so the circuit is safe. Always compare to the 80 percent number.',
        },
      },
      {
        say: 'LED fixtures draw much less power. A fixture that matches a 575-watt lamp may use about 150 watts. That is why many theaters have switched.',
      },
      {
        solve: {
          title: 'LED fixtures on a circuit',
          prompt: 'A circuit’s safe load is 1,920 watts. LED fixtures draw 150 watts each. How many can you put on it?',
          answer: 12,
          unit: 'fixtures',
          hints: [
            'Divide the safe load by the watts one fixture draws.',
            '1,920 ÷ 150 = 12.8.',
            'You cannot add part of a fixture, and you must not go over.',
          ],
          solution: '1,920 W ÷ 150 W = 12.8. Round down, because the load must stay under the safe limit. That is 12 fixtures (1,800 W). Thirteen would be 1,950 W, over the limit.',
          after: 'Always round down. A tripped breaker is a cue nobody wrote.',
        },
      },
      { say: 'Upkeep differs too. Gel fades and burns out under heat and must be replaced. An LED mixes its color electronically, so it needs no gel frame.' },
      {
        say: 'Color mixes by adding light. Red and green make yellow. Green and blue make cyan. Red and blue make magenta. All three together make white.',
        board: {
          title: 'Mixing colored light',
          lines: [
            'Red + green = yellow',
            'Green + blue = cyan',
            'Red + blue = magenta',
            'Red + green + blue = white',
          ],
        },
      },
      {
        check: {
          ask: 'An LED fixture has red, green and blue. Maya needs a yellow sunset glow. Which mix works?',
          replies: [
            'Green and blue',
            'Red and blue',
            'Red and green',
            'Blue alone',
          ],
          right: 2,
          why: 'Red light plus green light make yellow, because light adds. Green and blue make cyan, and red and blue make magenta.',
        },
      },
      {
        say: 'Tungsten lamps have a quirk. As you dim them, they glow warmer and more orange. Do not expect a lamp at 30 percent to look like the same lamp at full.',
      },
      {
        say: 'Cues use numbers with room to grow. If you must add a cue between 4 and 5, you call it 4.5. Nothing is renumbered, and the script stays clear.',
        board: {
          title: 'A light cue with a fade',
          lines: [
            'LX 4: fade up front wash to 70%, 4 seconds',
            'LX 4.5: add the amber window special, 2 seconds',
            'LX 5: fade the front wash to 20%, 6 seconds',
            'Write each on the cue sheet with its page number',
          ],
        },
      },
      { say: 'Time to put paper and power together. Never plug in a lamp you have not checked against the schedule and the load, and never skip the safety cable.' },
      {
        lab: {
          title: 'Read the plot and patch a circuit',
          at: 2,
          intro: 'Come up to the lighting gallery. Bea has a plot taped to the rail and an instrument ready. We will hang from the paper, not from guessing.',
          steps: [
            {
              do: 'Find instrument 12 on the plot and the schedule',
              see: 'On the plot, symbol 12 hangs at the first electric, position 3. In the schedule it is an ellipsoidal with a blue filter, patched to circuit 7.',
            },
            {
              do: 'Check the load before you plug in',
              ask: 'Circuit 7 already holds two 575-watt lamps. Adding a third makes 1,725 watts. Is that under the 1,920-watt limit?',
              replies: ['Yes, it is under the limit', 'No, it is over the limit', 'It cannot be checked'],
              right: 0,
              why: '1,725 W is less than 1,920 W, so a third lamp is safe. Adding a fourth would make 2,300 W, which is over.',
            },
            {
              do: 'Clip the safety cable, then plug in',
              see: 'Bea checks that the cable loops the pipe and the lamp before the plug goes in. The safety cable always comes before the power.',
            },
            {
              do: 'Bring up channel 12 at 70 percent',
              ask: 'The wrong lamp lights. Which record do you open first?',
              replies: ['The patch', 'The costume plot', 'The set’s floor plan'],
              right: 0,
              why: 'The patch ties channel to circuit. A wrong lamp means a wrong patch or a lamp plugged into the wrong circuit. Fix it and update the paper.',
            },
          ],
          record: 'In your own words: what does the patch do, and why keep channels and circuits separate?',
          after: 'Paper first, power second. A good tech trusts the plot, then checks it.',
        },
      },
      {
        explain: {
          ask: 'Explain how to tell whether a set of lamps is safe on one circuit.',
          look: ['watts', 'volts', 'amps', 'limit', '80', 'add'],
          model: 'Add up the watts of all the lamps, then divide by the volts to get amps. Compare to the circuit’s limit, and stay under 80 percent of it for safety.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A plot shows where lights hang; an instrument schedule lists each one’s type, watts, channel, circuit, color and purpose.',
      'A patch links a console channel to a circuit; if the wrong lamp lights, check the patch first.',
      'Amps = watts ÷ volts; keep a circuit under 80 percent of its limit and round the lamp count down.',
      'Light mixes by adding colors, and cues leave room for new numbers, like 4.5.',
    ],
    words: [
      { term: 'lighting plot', means: 'a drawing that shows every instrument and where it hangs' },
      { term: 'instrument schedule', means: 'a list describing each instrument: type, watts, channel, color and purpose' },
      { term: 'channel', means: 'the number you use at the console to control a light' },
      { term: 'patch', means: 'the link between a console channel and a circuit' },
      { term: 'load', means: 'the total watts drawn on a circuit' },
      { term: 'amp', means: 'the unit for how much electric current flows' },
    ],
    homework: {
      deed: 'Write an instrument schedule and the electrical math for a scene',
      how: '1. Choose a short scene and decide on six imaginary lights: type, watts, color and purpose. 2. Make a table with those columns plus channel and circuit. 3. Put them on 120-volt, 20-amp circuits, and work out the amps on each. 4. Keep each circuit under 80 percent, which is 1,920 watts. 5. Save it as a spreadsheet or on paper. This is paperwork only: do not touch real wiring.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'thea202-7',
    title: 'Sound levels, mic placement and tracking props',
    minutes: 13,
    goals: [
      'Estimate how loud a sound is at a distance',
      'Place a microphone and ring out a system safely',
      'Track a prop and time a quick change',
    ],
    steps: [
      {
        say: 'Small mistakes show in sound and props: a squeal, a missing cup, a costume half on at an entrance. Today we practice avoiding all three.',
        board: {
          title: 'THEA 202 · Lesson 7: Sound and props',
          lines: [
            'Decibels: loudness, distance and hearing safety',
            'Microphones: where to put them',
            'Ringing out a system',
            'Props tracks and quick-change timing',
          ],
        },
      },
      {
        say: 'Loudness is measured in decibels, written dB. The scale is not a plain ruler. Every ten decibels louder sounds about twice as loud to the ear.',
      },
      {
        say: 'Distance matters a lot. In open space, every time you double your distance from a speaker, the sound drops about six decibels.',
        board: {
          title: 'Distance and decibels',
          lines: [
            'Double the distance: about 6 dB quieter',
            'Half the distance: about 6 dB louder',
            '+10 dB sounds about twice as loud',
            'This is a rule of thumb for open space',
          ],
        },
      },
      {
        solve: {
          title: 'Sound at a distance',
          prompt: 'A speaker reads 90 dB at 1 meter. Using the 6-dB-per-doubling rule, about how loud is it at 4 meters?',
          answer: 78,
          tolerance: 1,
          unit: 'dB',
          hints: [
            'Going from 1 m to 4 m doubles the distance twice.',
            'Each doubling drops about 6 dB, so two doublings drop 12 dB.',
            '90 − 12 = ?',
          ],
          solution: '1 m to 2 m is one doubling, and 2 m to 4 m is a second. Two doublings drop about 12 dB. 90 − 12 = 78 dB.',
          after: 'Good. That is why the front row hears more than the back, and why levels are set from the middle of the house.',
        },
      },
      {
        say: 'Hearing is the safety issue. In the U.S., 85 dBA for eight hours is the usual advised limit. Every 3 decibels louder cuts the safe time in half.',
      },
      {
        check: {
          ask: 'A crew member works near speakers at about 91 dBA. By the rule that each 3 dB cuts safe time in half, about how long is that safe for?',
          replies: [
            'The full eight hours',
            'About four hours',
            'About two hours',
            'About thirty minutes',
          ],
          right: 2,
          why: '85 is the eight-hour level. 88 halves it to four hours, and 91 halves it again to two hours. Hearing protection or lower levels fix it.',
        },
      },
      { say: 'Protect your ears first. Foam earplugs cost a dollar or two. If you must work near loud speakers, wear them and take quiet breaks.' },
      {
        say: 'Now microphones. Actors in musicals usually wear small wireless mics. The common types are a headset, a lavalier clipped to the chest, and a handheld.',
        board: {
          title: 'Microphones',
          lines: [
            'Headset: close to the mouth, steady level',
            'Lavalier (lav): clipped on the chest, more clothing noise',
            'Handheld: for singers and speakers',
            'Closer to the mouth means less feedback',
          ],
        },
      },
      {
        say: 'The closer a microphone sits to the mouth, the less gain you need, and the less likely it hears the speakers. Gain is how much a mic is amplified.',
      },
      { say: 'Placement matters too. A headset mic sits about an inch from the corner of the mouth. Moved to the cheek or too far away, the voice turns thin.' },
      {
        say: 'Ringing out finds the loudest safe level before feedback starts. Raise a mic slowly until you hear a faint ring, then back off a little.',
      },
      {
        check: {
          ask: 'While you slowly raise a microphone, you hear a faint ring starting. What should you do?',
          replies: [
            'Keep raising it to see how loud it gets',
            'Back the level off a little and mark that setting',
            'Turn the speakers up as well',
            'Ask the actor to move toward the speaker',
          ],
          right: 1,
          why: 'The ring tells you the limit. Back off below it and keep a margin, then mark the level. Raising it more or moving toward the speaker makes real feedback.',
        },
      },
      {
        say: 'Props need a paper trail too. A props track follows each prop through the show: where it starts, who moves it, when, and where it ends up.',
        board: {
          title: 'A props track',
          lines: [
            'Item: the red letter',
            'Preset: stage left props table',
            'Scene 1: Nora takes it on her entrance, page 4',
            'Scene 3: Tom returns it, page 31',
            'Strike: back to the table, then the prop box',
          ],
        },
      },
      {
        say: 'A costume piece needs its own track. Quick changes are rehearsed with a clock, because a change a few seconds too long means a missed entrance.',
      },
      { say: 'Quick-change tricks: velcro or snaps instead of buttons, a dresser waiting with the next piece, and clothes laid out in the order they go on.' },
      {
        solve: {
          title: 'The quick change',
          prompt: 'An actor leaves the stage and must be back for her next entrance 40 seconds later. Her costume change takes 52 seconds in rehearsal. How many seconds short is the change?',
          answer: 12,
          unit: 'seconds',
          hints: [
            'Compare the time she has with the time the change needs.',
            'The change needs 52 seconds and she has 40.',
            '52 − 40 = ?',
          ],
          solution: 'She has 40 seconds and needs 52. 52 − 40 = 12 seconds short. Fix it with velcro, a dresser, a simpler piece, or a changed entrance, then rehearse it again.',
          after: 'Good. The fix could be velcro, a dresser to help, or a simpler costume piece. Then you time it again.',
        },
      },
      { say: 'A track needs an owner. Add a column for who is responsible for each prop, so when something is missing at half hour you have a name, not a mystery.' },
      {
        lab: {
          title: 'Track a prop through a scene',
          at: 1,
          intro: 'Come over to the wings. Marcus has the props table and a scene with a letter and a tea tray. We will build the track together.',
          steps: [
            {
              do: 'List every handoff of the letter',
              see: 'You read the script and mark the letter three times: Nora takes it, Tom reads it, Nora burns it. On a sheet you write the page of each.',
            },
            {
              do: 'Decide what happens to the burned letter',
              ask: 'The letter is burned each night. What does the props manager keep in the track?',
              replies: ['Nothing; it is just paper', 'A fresh copy preset every night, and how the fire is made safe', 'One copy used for every show'],
              right: 1,
              why: 'A consumable must be replaced before every show. The track says who restocks it, and the flame needs the venue’s approval or a safe electric version.',
            },
            {
              do: 'Time the tray handoff in the wings',
              see: 'Marcus times a stagehand passing the tray to an actor in the wings. It takes 8 seconds. The actor needs it in 5.',
            },
            {
              do: 'Choose the fix',
              ask: 'The handoff takes 8 seconds but only 5 are available. What is the best fix?',
              replies: ['Tell the actor to hurry', 'Move the tray to a table closer to the entrance', 'Give the actor a smaller tray'],
              right: 1,
              why: 'Moving the preset closer cuts the time without risk. Rushing causes spills, and a smaller tray changes the show.',
            },
          ],
          record: 'In your own words: why does every prop have a home and a track?',
          after: 'A props track is boring until the night it saves a scene.',
        },
      },
      {
        note: {
          prompt: 'In your own words, what are two things that cause feedback, and what is one fix for each?',
          example: 'The mic is too close to a speaker: move it. The gain is too high: lower it a little.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Doubling your distance from a speaker drops it about 6 dB; 10 dB sounds about twice as loud.',
      'At 85 dBA eight hours is the usual limit, and every 3 dB louder halves the safe time.',
      'Close mics need less gain; ring out slowly, then back off below the first ring.',
      'A props track follows every prop; time quick changes with a clock and fix the real cause.',
    ],
    words: [
      { term: 'decibel', means: 'the unit for loudness, written dB' },
      { term: 'gain', means: 'how much a microphone’s signal is amplified' },
      { term: 'lavalier', means: 'a small microphone clipped to the chest or hair' },
      { term: 'ring out', means: 'raise a mic’s level until it starts to ring, then back off' },
      { term: 'props track', means: 'a sheet that follows each prop from preset to strike' },
      { term: 'quick change', means: 'a costume change done in the wings in a few seconds' },
    ],
    homework: {
      deed: 'Measure a sound at two distances and make a props track',
      how: '1. Use a free sound-meter app on your phone. 2. Play music from a speaker at a steady level and measure it at 1 meter and again at 2 meters. 3. Write down both readings and the drop. 4. Then pick a short scene and make a props track for three props. 5. Indoors, walls bounce sound, so your drop may be smaller than 6 dB; that is a real lesson too. Keep levels modest and do not play loud sound near your ears.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'thea202-8',
    title: 'Calling cues, cue-to-cue and recovering from errors',
    minutes: 14,
    goals: [
      'Write the standby and go lines for a sequence of cues',
      'Explain what happens in a cue-to-cue and a dress rehearsal',
      'Recover from a late cue and report it without blame',
    ],
    steps: [
      {
        say: 'You have called one cue. Now you will call a sequence, plan a technical rehearsal, and learn the hardest skill: what to do when something goes wrong.',
        board: {
          title: 'THEA 202 · Lesson 8: Calling a show',
          lines: [
            'A sequence of cues, with standbys and gos',
            'The technical rehearsal: cue-to-cue',
            'When a cue goes wrong',
            'Notes and reports without blame',
          ],
        },
      },
      {
        say: 'A tech rehearsal is where the show meets its lights, sound and scenery. The cast does not run the whole play. The crew works through the hard parts.',
      },
      {
        say: 'In a cue-to-cue, the stage manager skips to each cue. Actors say a line before it, the cue runs, and all move on. Timing and levels get set.',
        board: {
          title: 'Rehearsals before opening',
          lines: [
            'Dry tech: crew only, no actors, to check the cues',
            'Cue-to-cue: skip ahead to each cue and fix it',
            'Dress rehearsal: full show, costumes, as if an audience',
            'Previews: first audiences, last changes',
          ],
        },
      },
      {
        check: {
          ask: 'The crew is setting light levels for forty cues, and the actors have been on stage for hours. Which rehearsal fits best?',
          replies: [
            'A cue-to-cue, skipping the scenes between cues',
            'A full dress rehearsal with the audience',
            'A table read with no crew',
            'A dry tech with the actors at home',
          ],
          right: 0,
          why: 'A cue-to-cue skips the stretches between cues, so the crew can set levels and timing without making the cast act the whole play again.',
        },
      },
      { say: 'Tech week is long and tiring. Stay kind, drink water and keep notes short. A tired crew makes mistakes, and the stage manager sets the mood.' },
      {
        say: 'Now a sequence. Real calling is a rhythm. You give a standby for every cue that is coming, and then call each go on its word, one after another.',
      },
      {
        say: 'When cues come close, you may stand by two at once. Each cue gets its own go, and you say the number each time so nobody fires the wrong one.',
        board: {
          title: 'Calling two cues in a row',
          lines: [
            'SM: "Standby lights 22 and sound 23."',
            'Operators: "Lights standing by." "Sound standing by."',
            'SM, on the line: "Lights 22, go."',
            'SM, on the door slam: "Sound 23, go."',
          ],
        },
      },
      {
        code: {
          title: 'Write the calls for three cues',
          kind: 'write',
          prompt: 'Page 12: the lights fade down on the word "goodnight" (LX 8), a clock chimes on the door closing (SQ 9), and the lights come up to a morning look on the word "Wake" (LX 10). Write the standby and go lines you would call.',
          starter: 'Standby the lights. Go.',
          tests: [
            { name: 'Gives a standby that names the cues', uses: '\\bstand\\s?by\\b[^.]*\\b(8|9|10)\\b', flags: 'i' },
            { name: 'Calls a go for LX 8, SQ 9 and LX 10', count: '\\b(go)\\b', min: 3, flags: 'i' },
            { name: 'Names lights and sound', uses: '\\blight.*\\bsound|\\bsound.*\\blight', flags: 'i' },
            { name: 'Ties each go to the cue’s moment', uses: '\\b(goodnight|door|wake)\\b', flags: 'i' },
          ],
          hints: [
            'Start with one standby that names all three cues.',
            'Then write a go for each cue, saying the moment it happens: the word "goodnight", the door, the word "Wake".',
          ],
          solution: 'Standby lights 8, sound 9 and lights 10. On "goodnight": Lights 8, go. On the door closing: Sound 9, go. On "Wake": Lights 10, go.',
          review: 'Is there a standby that names the cues, then one go for each cue tied to its moment, with lights and sound called by their own numbers?',
          after: 'That is a calling script. The operators can follow it without a single question.',
        },
      },
      { say: 'Always say the cue number. “Lights, go” could mean anything. “Lights 22, go” can mean only one thing, and the operator knows it was the one stood by.' },
      {
        say: 'Now the hard part. Sooner or later a cue is late, wrong or missed. The audience has not noticed yet. What you do next decides whether they ever will.',
      },
      {
        say: 'Rule one: do not rush to fix the past. Call the next cue exactly on time, so the show lands back on its feet. Fix the cause after the show.',
        board: {
          title: 'When a cue goes wrong',
          lines: [
            'Stay calm: your voice sets the crew’s mood',
            'Call the next cue on time; do not chase the past',
            'If it is unsafe, say "hold" and stop',
            'Write it down; sort out the cause after the show',
          ],
        },
      },
      {
        check: {
          ask: 'Light cue 12 is two seconds late. Sound cue 13 is coming in ten seconds. What does the stage manager do?',
          replies: [
            'Apologize loudly on headset and wait',
            'Call sound 13 on its moment, and note cue 12 for the report',
            'Skip cue 13 to give lights time to catch up',
            'Stop the show at once',
          ],
          right: 1,
          why: 'A two-second slip is small. Call the next cue on time, and write it down. "Hold" is for something unsafe, not for a slip the audience will not notice.',
        },
      },
      { say: 'Operators help, too. If one says “I missed it,” answer “Thanks, next cue” on the headset, and save the talk for after the show.' },
      {
        say: 'Notes are facts, not blame. "Cue 12 was two seconds late" is a note. "Sam was slow" is not. Facts get fixed; blame makes people hide mistakes.',
      },
      {
        say: 'You also track when each act begins and ends, so the front of house knows when to open the doors and the actors know their breaks.',
      },
      {
        solve: {
          title: 'When does Act 2 begin?',
          prompt: 'Act 1 ends at 8:42 PM. The intermission lasts 15 minutes. At what time does Act 2 begin? Type it like 9:15.',
          answer: '8:57',
          accept: ['8:57pm', '8:57 pm', '8:57 p.m.', '857', '08:57'],
          hints: [
            'Add the intermission to the time Act 1 ends.',
            'If the minutes stay under 60, the hour does not change.',
            'Add the minutes: 42 + 15 = ?',
          ],
          solution: '8:42 plus 15 minutes is 8:57. The minutes add to 57, which does not pass 60, so the hour stays 8. Act 2 begins at 8:57 PM.',
          after: 'Good. The lobby bell rings a couple of minutes before that, so the audience is back in time.',
        },
      },
      { say: 'Keep a running clock in the book. Write each act’s real start and end time, even when it differs from the plan. The report will need those numbers.' },
      {
        note: {
          prompt: 'Write one cue-calling mistake you could make, and your plan for the moment right after it happens.',
          example: 'I call go too early. I call the next cue on time, then write what happened and tell the operator after the show.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A cue-to-cue skips between cues so the crew can set levels and timing; dry tech, dress and previews follow.',
      'Stand by every cue, call each go on its moment, and say each cue’s number every time.',
      'When a cue goes wrong, stay calm, call the next cue on time, say "hold" only if it is unsafe, and write it down.',
      'Notes are facts, not blame; track act times so the front of house and the cast know the clock.',
    ],
    words: [
      { term: 'cue-to-cue', means: 'a tech rehearsal that skips from each cue to the next' },
      { term: 'dry tech', means: 'a technical rehearsal with the crew only and no actors' },
      { term: 'dress rehearsal', means: 'a full run with costumes, lights and sound, as if for an audience' },
      { term: 'preview', means: 'a performance for early audiences while changes continue' },
      { term: 'note', means: 'a fact written down after a rehearsal that needs fixing' },
      { term: 'hold', means: 'a command to stop everything and wait' },
    ],
    homework: {
      deed: 'Call a three-minute scene aloud with a recorded cue list',
      how: '1. Choose a short scene with at least six cues for light or sound. 2. Write the cue list with page numbers. 3. Ask a friend or family member to read the scene aloud. 4. Call the standbys and gos aloud, or have your friend press a flashlight or music cue. 5. Write down three notes as facts, without blame.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'thea202-9',
    title: 'On the job: building a school’s set on a budget',
    minutes: 14,
    goals: [
      'Make a cut list and a materials budget for a set',
      'Name the safety and fire rules that apply to a shop job',
      'Send a client a clear estimate by email',
    ],
    steps: [
      {
        say: 'Now we leave practice and go to work. A scene shop runs on lumber, paper and promises. Today you take a real job from request to estimate.',
        board: {
          title: 'THEA 202 · Lesson 9: A set on a budget',
          lines: [
            'The case: a school asks for a cottage set',
            'The paperwork: cut list, budget, schedule',
            'Safety data sheets and fire rules',
            'The estimate email to the client',
          ],
        },
      },
      {
        say: 'The case. Ms. Alvarez teaches drama at a middle school. She wants a two-wall cottage for the spring play, on a $600 budget, in four weeks.',
      },
      {
        say: 'Before any wood is cut, a builder writes things down. Four documents carry nearly every shop job, whether it is a school play or a touring show.',
        board: {
          title: 'The documents of a shop job',
          lines: [
            'Cut list: every piece of wood, its size and how many',
            'Materials list: what to buy, with prices',
            'Budget: the total, plus a reserve',
            'Schedule: who builds what, by which date',
            'Safety data sheets (SDS) for paints and glues',
          ],
        },
      },
      {
        say: 'Start with the wood. Flats are often framed in one-by-three lumber. Names lie: a one-by-three is really 3/4 inch thick and 2 1/2 inches wide.',
      },
      {
        say: 'A four-foot flat has two full-height stiles and rails between them. The rails fit between the stiles, so each is shorter than the flat is wide.',
        board: {
          title: 'A cut list for one 4 by 8 foot flat (1x3)',
          lines: [
            'Stiles: 2 pieces, 96 in each (full height)',
            'Rails: 2 pieces, top and bottom',
            'Toggles: 1 or 2 crossbars between the stiles',
            'Rail length = 48 in − 2 × 2.5 in',
            'Skin: one 4 by 8 foot sheet of thin plywood',
          ],
        },
      },
      {
        solve: {
          title: 'Rail length for a flat',
          prompt: 'A flat is 4 feet wide and framed with 1x3 lumber that is really 2.5 inches wide. A rail fits between the two stiles. How long is each rail, in inches?',
          answer: 43,
          unit: 'inches',
          hints: [
            'A 4-foot flat is 48 inches wide.',
            'The two stiles together take up 2 × 2.5 inches.',
            '48 − 5 = ?',
          ],
          solution: '4 feet = 48 inches. The two stiles use 2 × 2.5 = 5 inches of that width. The rail fits in the gap: 48 − 5 = 43 inches.',
          after: 'Good. Forgetting the stiles would give a rail 5 inches too long, and the frame would not close.',
        },
      },
      {
        say: 'Next the money. The materials list is a spreadsheet, in Excel or Google Sheets: a row per item, with a quantity, a price and a line total.',
        board: {
          title: 'A budget sheet (the cottage)',
          lines: [
            'Plywood: 6 sheets × $42 = $252',
            'Paint: 3 gallons × $28 = $84',
            'Hardware (screws, hinges, brace cleats): $35',
            'Lumber: $96',
            'Total: $467 of a $600 budget',
          ],
        },
      },
      {
        say: 'Always hold a reserve called a contingency. Prices rise and boards split. Ten percent of the budget is common, so a surprise does not sink the job.',
      },
      { say: 'Another trick: price the job honestly, even when it is more than the client hoped. A low number that grows later costs you her trust.' },
      {
        solve: {
          title: 'What is left in reserve?',
          prompt: 'The total comes to $467 of a $600 budget. You keep a contingency of 10 percent of the budget. How many dollars are left after setting that aside?',
          answer: 73,
          unit: 'dollars',
          hints: [
            'First find what is left of the $600 after the $467.',
            '600 − 467 = 133. The contingency is 10 percent of $600.',
            '133 − 60 = ?',
          ],
          solution: '$600 − $467 = $133 left. The reserve is 10 percent of $600 = $60. $133 − $60 = $73 still unspent, free to use if a price rises.',
          after: 'Good. A shop that spends the whole budget on paper has no cushion at all.',
        },
      },
      {
        say: 'Safety is paperwork too. Every paint, glue and sealer has a safety data sheet, an SDS, from its maker. It says what is in it and how to handle it.',
      },
      {
        say: 'The SDS covers hazards, protective gear, ventilation, first aid and storage. Keep the sheets in a binder where every crew member can read them.',
        board: {
          title: 'Safety on a shop job',
          lines: [
            'SDS: read before opening any paint, glue or sealer',
            'Fire: ask the fire marshal what your venue requires',
            'Ladders: three points of contact, a partner below',
            'Eye and ear protection; no power tools alone',
            'Ventilate when painting or gluing',
          ],
        },
      },
      {
        check: {
          ask: 'A volunteer opens a can of spray adhesive he has never used. Where should the crew look first for how to use it safely?',
          replies: [
            'The prompt book',
            'The lighting plot',
            'The safety data sheet for that product',
            'The costume plot',
          ],
          right: 2,
          why: 'The SDS lists the hazards, the gloves or mask to wear and the ventilation needed. Theater paperwork like the prompt book will not tell you that.',
        },
      },
      {
        say: 'Fire rules matter most where children gather. Many fire codes require flame-retardant scenery. Rules vary by place, so ask the fire marshal early.',
      },
      {
        check: {
          ask: 'The fire marshal says the cottage’s fabric must be flame retardant, and the treated fabric costs $60 more than your budget allows. What do you do?',
          replies: [
            'Use the untreated fabric and say nothing',
            'Tell the client the new cost and show the options',
            'Skip the fabric; the audience will not notice',
            'Treat the cloth yourself with a home spray',
          ],
          right: 1,
          why: 'A fire rule is not optional. You tell the client the true cost, and offer choices such as using the reserve, a plain wall or a cheaper design.',
        },
      },
      {
        say: 'Now the part that makes you hireable: telling the client. An estimate email answers her first question first, the total, then what it includes.',
        board: {
          title: 'The estimate email',
          lines: [
            'Line 1: the total and the deadline it meets',
            'Then: what it includes and what it does not',
            'Then: the safety or fire items you will handle',
            'End: one clear next step for her to take',
          ],
        },
      },
      {
        code: {
          title: 'Write the estimate email',
          kind: 'write',
          prompt: 'Write a short email to Ms. Alvarez. Give the $467 total, say it leaves a reserve inside her $600 budget, mention flame-retardant treatment or safety, and ask her to approve it.',
          starter: 'Hi Ms. Alvarez,',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'States the $467 total', uses: '\\$\\s?467' },
            { name: 'Mentions the budget or a reserve', uses: '\\b(budget|reserve|contingency)\\b', flags: 'i' },
            { name: 'Mentions safety, fire or flame retardant', uses: '\\b(safe|safety|fire|flame)', flags: 'i' },
            { name: 'Asks her to approve or confirm', uses: '\\b(approve|confirm|let me know|sign off)', flags: 'i' },
          ],
          hints: [
            'Put the total in the first sentence, so she sees it right away.',
            'Say how much of her $600 that leaves as a reserve, and name the fire or safety work.',
            'End with one clear request, such as asking her to approve by Friday.',
          ],
          solution: 'Hi Ms. Alvarez, the materials for your cottage set come to $467, which fits inside your $600 budget and leaves a reserve of $133. That includes flame-retardant treatment for the fabric and safety data sheets for every paint. We can have both walls built within four weeks. Please let me know by Friday if you approve this estimate, and I will place the order. Thank you.',
          review: 'Does the email give the total first, mention the budget or reserve, say how safety or fire rules are handled, and end with a clear request? Is it short and polite?',
          after: 'That is an estimate a client can say yes to in one minute.',
        },
      },
      {
        note: {
          prompt: 'In your own words, what are two assumptions you would write into an estimate so there are no surprises later?',
          example: 'The client supplies the script on time, and prices are good for 30 days. Changes after approval are priced separately.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A shop job runs on four documents: a cut list, a materials list, a budget with a reserve, and a schedule.',
      'Rails fit between the stiles, so each is shorter than the flat is wide; a 1x3 is really 2.5 inches wide.',
      'Read the safety data sheet before using any paint or glue, and ask the fire marshal early what the venue requires.',
      'A good estimate email gives the total first, says what is included, names safety work, and asks for one next step.',
    ],
    words: [
      { term: 'cut list', means: 'a list of every piece of wood to cut, with its size and count' },
      { term: 'contingency', means: 'money set aside for surprises, often ten percent' },
      { term: 'safety data sheet', means: 'the maker’s sheet on a product’s hazards and safe handling (SDS)' },
      { term: 'flame retardant', means: 'treated so that it burns slowly or not at all' },
      { term: 'estimate', means: 'a written price and plan given to a client before work begins' },
      { term: 'stile', means: 'the upright side of a flat' },
    ],
    homework: {
      deed: 'Write a cut list and budget for a simple two-flat set',
      how: '1. Imagine two flats, each 4 feet wide and 8 feet tall, framed with 1x3 lumber and covered in a sheet of plywood. 2. Make a cut list: stiles, rails and toggles with lengths. 3. Look up two real prices at a hardware store’s website. 4. Put them in a spreadsheet with a total and a 10 percent reserve. 5. Write a three-sentence estimate email to an imaginary client. This is paperwork only; do not cut anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'thea202-10',
    title: 'On the job: lighting an awards night in a ballroom',
    minutes: 14,
    goals: [
      'Read a venue’s tech rider before designing',
      'Follow rigging, power and DMX address rules',
      'Plan a load-in schedule backward from the doors',
    ],
    steps: [
      {
        say: 'Concerts, conferences and company parties hire lighting crews every week. Today you lead the lights for a one-night awards show in a hotel ballroom.',
        board: {
          title: 'THEA 202 · Lesson 10: A ballroom awards night',
          lines: [
            'The case: three hundred guests, one night',
            'The venue’s tech rider, read first',
            'Rigging, power and control rules',
            'A load-in schedule worked backward from doors',
          ],
        },
      },
      {
        say: 'The case. A credit union hires you for its awards night. Doors open at 6:00 PM. The room is yours from 2:00 PM, and you must be out by midnight.',
      },
      {
        say: 'Your first job is reading, not designing. A venue sends a tech rider, a spec sheet of its stage size, power, rigging rules and house rules.',
        board: {
          title: 'The documents of a load-in',
          lines: [
            'Tech rider: what the venue has and allows',
            'Lighting plot and instrument schedule',
            'Power and cable plan',
            'Load-in schedule and a contact sheet',
          ],
        },
      },
      {
        say: 'Ballrooms are built for dinners, not rigging. With nothing to hang from, crews use floor stands, ground truss, or the hotel’s approved points.',
      },
      {
        say: 'Rigging means hanging things overhead. It is dangerous and needs training. Only qualified riggers do it, using gear rated for the load.',
        board: {
          title: 'Rigging rules',
          lines: [
            'Overhead rigging only by qualified riggers',
            'Never hang a light from ceiling grids, pipes or ducts',
            'Every stand and truss has a rated load; stay under it',
            'Stand bases need sandbags or weights',
            'Ask the venue’s rigger when in doubt',
          ],
        },
      },
      {
        check: {
          ask: 'A volunteer wants to clamp a lamp to a pipe in the ballroom ceiling to save a stand. What should you say?',
          replies: [
            'Fine, if the clamp is tight and the cable is on',
            'Only if it is a small lamp',
            'No; use a floor stand or ask the venue’s rigger what is approved',
            'Yes, but only after the guests arrive',
          ],
          right: 2,
          why: 'Ceiling pipes may be sprinkler lines or ducts, and none of them is rated for a lamp. Use something rated, or ask the venue’s rigger to approve a point.',
        },
      },
      {
        say: 'Power is next. Use only the outlets the venue names. Never open an electrical panel; tying into building power is for a licensed electrician.',
      },
      {
        say: 'Cables are a hazard, too. Run them where no one walks. Where they must cross a path, use a cable ramp or tape them flat, and keep exits clear.',
      },
      { say: 'Crews also keep a first-aid kit and a fire extinguisher near the work, and learn where the venue’s exits and alarms are before they begin.' },
      {
        say: 'Lamps get hot. Tungsten lamps burn skin and scorch cloth, so keep them from curtains and let them cool first. Ladders and lifts need training.',
      },
      {
        say: 'Now control. Most lights take orders from the console over a cable, using a standard called DMX. One DMX line, a universe, carries 512 channels.',
        board: {
          title: 'DMX in short',
          lines: [
            'One universe = 512 channels',
            'A fixture listens on its own run of channels',
            'The start address is its first channel',
            'A fixture using 8 channels at address 1 uses 1 through 8',
            'Two fixtures must not overlap their channels',
          ],
        },
      },
      {
        check: {
          ask: 'LED fixture A is set to address 1 and uses 8 channels. What is the first free address for fixture B, which also uses 8?',
          replies: [
            'Address 8',
            'Address 9',
            'Address 10',
            'Address 16',
          ],
          right: 1,
          why: 'Fixture A uses channels 1 through 8. The next free channel is 9. Address 8 would overlap, and 10 or 16 would leave gaps for no reason.',
        },
      },
      {
        say: 'Now time. A load-in schedule is built backward from the moment the doors open, working out how long each job takes and when it must start.',
      },
      {
        solve: {
          title: 'Latest start for the load-in',
          prompt: 'Doors open at 6:00 PM. You need a 30-minute buffer before the doors, 45 minutes to program cues, 60 minutes to focus, and 90 minutes to hang and cable. What is the latest start time? Type it like 2:15.',
          answer: '2:15',
          accept: ['2:15pm', '2:15 pm', '2:15 p.m.', '215', '14:15'],
          hints: [
            'Add all the work together: 30 + 45 + 60 + 90.',
            'That makes 225 minutes, which is 3 hours and 45 minutes.',
            'Subtract 3 hours 45 minutes from 6:00 PM.',
          ],
          solution: '30 + 45 + 60 + 90 = 225 minutes = 3 hours 45 minutes. 6:00 PM minus 3:45 is 2:15 PM. With the ballroom free at 2:00, you start with 15 minutes to spare.',
          after: 'Good. Fifteen minutes to spare is thin. A real lead would ask for the room earlier.',
        },
      },
      {
        lab: {
          title: 'Check the plot against the rider',
          at: 2,
          intro: 'Come up to the gallery. Bea has the hotel’s rider and your plot side by side. We will find what will not work before load-in day.',
          steps: [
            {
              do: 'Read the rider’s power section',
              see: 'The rider says the stage area has two 20-amp circuits. The plot has 8 LED fixtures at 150 watts each, and four more 575-watt lamps.',
            },
            {
              do: 'Add up the load',
              ask: 'Eight at 150 W plus four at 575 W is how many watts, and can two 20-amp circuits at 80 percent (3,840 W) carry it?',
              replies: ['3,500 W; yes, it is under 3,840', '3,500 W; no, it is over the limit', '1,200 W; yes, it is far under'],
              right: 0,
              why: '8 × 150 = 1,200 and 4 × 575 = 2,300, which is 3,500 W. That is under 3,840 W, so two circuits can carry it, with little room to add anything.',
            },
            {
              do: 'Read the rider’s rigging section',
              see: 'It says: no overhead hanging; floor stands only, 10 feet tall at most; every base must be weighted.',
            },
            {
              do: 'Fix the plot',
              ask: 'The plot hangs six lamps from a pipe over the stage. What do you change?',
              replies: ['Move them onto weighted floor stands under 10 feet', 'Hang them from the ceiling grid', 'Ignore the rule'],
              right: 0,
              why: 'The rider decides what is allowed. Floor stands within the height limit, with weighted bases, follow it. Overhead points are not permitted.',
            },
          ],
          record: 'In your own words: what in a rider can force you to change your design?',
          after: 'You just saved yourself a very bad load-in day. Read the rider first, every time.',
        },
      },
      {
        say: 'Last, tell the venue. A short message to the tech director confirms your load-in time, power needs and headcount before they have to ask.',
        board: {
          title: 'The load-in message',
          lines: [
            'Arrival time and who is coming',
            'Power: two 20-amp circuits, near the stage',
            'Rigging: floor stands only, weighted',
            'Load-out: out by midnight',
            'Your phone number for the day',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words, write the first two sentences of your load-in message to the venue’s tech director.',
          example: 'Hi Dana, we will arrive at 2:00 PM with three crew. We need two 20-amp circuits near the stage and plan floor stands only.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Read the venue’s tech rider first: its power, rigging and house rules can change your whole design.',
      'Overhead rigging is for qualified riggers only; never hang from a ceiling, pipe or duct, and respect rated loads.',
      'One DMX universe carries 512 channels, and each fixture needs its own start address with no overlap.',
      'Build the load-in schedule backward from the doors, and confirm it to the venue in a short message.',
    ],
    words: [
      { term: 'tech rider', means: 'a venue’s spec sheet listing its stage, power and rules' },
      { term: 'rigging', means: 'hanging equipment overhead, done only by trained people' },
      { term: 'load-in', means: 'bringing in and setting up the equipment for a show' },
      { term: 'DMX', means: 'the standard control cable and signal for stage lights' },
      { term: 'universe', means: 'one DMX line of 512 channels' },
      { term: 'address', means: 'the first DMX channel a fixture listens to' },
    ],
    homework: {
      deed: 'Plan the lighting and load-in for an imagined event',
      how: '1. Pick an event, like a school dance or a talent night, in a room you know. 2. List 8 imagined fixtures and their watts, and check the load against two 20-amp circuits at 80 percent. 3. Give each LED fixture a DMX address with no overlaps. 4. Work out a load-in schedule backward from doors. 5. Write the short message to the venue. This is paperwork only: do not hang or wire anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'thea202-11',
    title: 'On the job: sound check and props for a touring show',
    minutes: 14,
    goals: [
      'Write an input list and run a sound check in order',
      'Make a props pack list that is counted in and out',
      'Handle prop weapons, borrowed items and school rules safely',
    ],
    steps: [
      {
        say: 'Touring companies play places never built for plays: gyms, cafeterias, church halls. Today you are the technician for a small show on the road.',
        board: {
          title: 'THEA 202 · Lesson 11: A touring show',
          lines: [
            'The case: a play in three school gyms',
            'The input list and the stage plot',
            'The sound check, in order',
            'The props pack list, counted in and out',
          ],
        },
      },
      {
        say: 'The case. A four-actor play for young audiences tours three school gyms in a week. You have a van, an hour to set up and one chance at a sound check.',
      },
      {
        say: 'Two documents go to each gym ahead of time. The input list says which microphones and sources you need. The stage plot is a simple drawing from above.',
        board: {
          title: 'Input list for the tour',
          lines: [
            '1. Ana, headset mic',
            '2. Ben, headset mic',
            '3. Cleo, headset mic',
            '4. Dev, headset mic',
            '5. Laptop, music and effects (stereo)',
          ],
        },
      },
      {
        say: 'The input list tells the gym’s staff what to expect and keeps you honest. Every sound has a number and a source, so nothing surprises you.',
      },
      {
        say: 'Gyms are hard on sound. Hard walls and a high ceiling make echoes, and words smear. The cure is not volume. Aim speakers at the audience, not walls.',
      },
      {
        check: {
          ask: 'In an echoing gym the dialogue sounds muddy. Which is the best first move?',
          replies: [
            'Turn the speakers up so the voices cut through',
            'Aim the speakers at the audience, away from the walls, and keep levels moderate',
            'Take the microphones off the actors',
            'Put the speakers behind the actors',
          ],
          right: 1,
          why: 'More volume feeds the echo. Aiming the sound at the audience and not the walls gives clearer words. Speakers behind the actors push the mics toward feedback.',
        },
      },
      {
        say: 'A sound check follows a fixed order, so nothing is skipped when you are in a hurry. First you check every channel works. Then you check how it sounds.',
        board: {
          title: 'The order of a sound check',
          lines: [
            '1. Line check: every mic and source makes sound',
            '2. Set rough levels from the middle of the room',
            '3. Ring out each mic, then back off',
            '4. Run the show’s loudest and quietest moments',
            '5. Mark the settings and note them',
          ],
        },
      },
      {
        check: {
          ask: 'You have finished the line check. All four mics and the laptop make sound. What is next?',
          replies: [
            'Pack up; the check is finished',
            'Set rough levels from the middle of the room, then ring out',
            'Raise every mic until the ring begins, then stop',
            'Start the show',
          ],
          right: 1,
          why: 'A line check only proves that the signal flows. You still set levels from where the audience sits and ring out each mic before the show.',
        },
      },
      {
        say: 'Hearing safety travels with you. Full gyms are loud. Keep the show clear without being painful, and wear earplugs when you work near speakers.',
      },
      {
        say: 'Now props. On tour, a prop box is the show’s memory. A props pack list names every item, how many there are, and which box it travels in.',
        board: {
          title: 'A props pack list',
          lines: [
            'Box 1: teapot, 4 cups, tray (count: 6)',
            'Box 2: red letter, spare letter, quill (count: 3)',
            'Box 3: rope, lantern (electric), basket (count: 3)',
            'Count out of the box at load-in',
            'Count back into the box at load-out',
          ],
        },
      },
      {
        say: 'Count every item when it comes out and when it goes back in. A cup left under a bleacher in the first gym is a cup you will not have in the second.',
      },
      {
        say: 'Prop weapons need extra care. Schools often ban them. Check the school’s rules first, and never use a real blade or anything that could truly hurt.',
      },
      {
        say: 'Open flames are the same: do not carry them into schools. Use an electric lantern or a battery candle, and tell the staff what you are using.',
      },
      {
        say: 'Borrowed and rented items are a matter of honor. Photograph them before packing, keep a receipt, and return them on time in the shape you got them.',
      },
      {
        lab: {
          title: 'Pack the props and check the sound',
          at: 1,
          intro: 'Come over to the wings. Marcus has the road cases open. Today we pack the van and run a check the way a touring crew does.',
          steps: [
            {
              do: 'Count the props out of Box 1',
              see: 'The list says six items. Your count is five: the teapot, four cups and the tray should make six, but one cup is missing.',
            },
            {
              do: 'Decide what to do about the missing cup',
              ask: 'One cup is missing before the show. What is the best move?',
              replies: ['Check the last venue, ask the crew, and set the spare if there is one', 'Skip the cup scene', 'Have an actor mime it'],
              right: 0,
              why: 'Find it or replace it before the show. Marcus keeps a spare cup in every box for this reason. Cutting or miming the scene should be the last resort.',
            },
            {
              do: 'Run a line check on the headset mics',
              see: 'Three mics make sound. The fourth, Dev’s, is silent. You check the battery and the cable, and the display shows a dead battery.',
            },
            {
              do: 'Choose the fix',
              ask: 'Dev’s mic has a dead battery. What do you do?',
              replies: ['Replace the battery and test again, then note it', 'Tell Dev to speak louder', 'Turn up the other three mics'],
              right: 0,
              why: 'A dead battery is a simple fix. Replace it, test the mic again, and write it on the check sheet. Louder voices and other mics do not solve a silent channel.',
            },
          ],
          record: 'In your own words: why do we count props in and out, and not only before the show?',
          after: 'Count in, count out, and test everything twice. A touring crew lives on those habits.',
        },
      },
      {
        note: {
          prompt: 'In your own words, what are the first three things you would check on arriving at a new gym with your van?',
          example: 'Where the power is, how the room echoes, and where the exits are. Then I would unload and start the line check.',
        },
      },
      {
        code: {
          title: 'Write a tour input list',
          kind: 'write',
          prompt: 'A talk-show scene needs a host with a handheld mic, three guests with lavalier mics, and a laptop playing music. Write a numbered input list with five lines, each naming who or what and the mic or source.',
          starter: '1. Host',
          tests: [
            { name: 'Five numbered lines', count: '(^|\\n)\\s*[1-5][\\.\\):]', min: 5 },
            { name: 'Names the handheld mic', uses: '\\bhandheld\\b', flags: 'i' },
            { name: 'Names three lavalier mics', count: '\\blav(alier)?\\b', min: 3, flags: 'i' },
            { name: 'Names the laptop or music source', uses: '\\b(laptop|music|playback)\\b', flags: 'i' },
          ],
          hints: [
            'Number each line, one for each channel: the host first.',
            'Write the host as a handheld, then three guests each with a lavalier (lav).',
            'The fifth line is the laptop, which plays the music.',
          ],
          solution: '1. Host, handheld mic\n2. Guest 1, lav mic\n3. Guest 2, lav mic\n4. Guest 3, lav mic\n5. Laptop, music playback (stereo)',
          review: 'Are there five numbered lines, each saying who or what and which mic or source, with the host on a handheld, three guests on lavaliers and the laptop for music?',
          after: 'Send that list to the venue and their sound person will already know your show.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'An input list numbers every mic and source; a stage plot shows where people and gear stand.',
      'Check sound in order: line check, rough levels from the middle, ring out, key moments, mark the settings.',
      'In an echoing room, aim speakers at the audience and keep levels moderate; protect hearing.',
      'Count props out and in, follow school rules on weapons and flame, and return borrowed items as you found them.',
    ],
    words: [
      { term: 'input list', means: 'a numbered list of every microphone and sound source' },
      { term: 'stage plot', means: 'a simple drawing from above of where people and gear stand' },
      { term: 'line check', means: 'testing that every mic and source makes sound' },
      { term: 'pack list', means: 'a list of every prop and the box it travels in' },
      { term: 'load-out', means: 'packing and removing the equipment after a show' },
      { term: 'headset mic', means: 'a small microphone worn near the mouth on a headband' },
    ],
    homework: {
      deed: 'Make an input list and a props pack list for a short play',
      how: '1. Choose a short play for four actors, real or imagined. 2. Write an input list for each microphone and the music source. 3. Draw a simple stage plot from above on paper. 4. Write a pack list for ten props in three boxes, with a count. 5. Photograph both pages. Keep it paperwork only; do not bring any prop that looks like a real weapon to a public place.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'thea202-12',
    title: 'On the job: the show report after a hard night',
    minutes: 14,
    goals: [
      'Write a show report that states facts and what to fix',
      'Follow the first steps when someone is hurt backstage',
      'Know who gets the report and what stays private',
    ],
    steps: [
      {
        say: 'The show is over and the audience is gone, but your work is not. A stage manager’s last job each night is to write down what happened, usefully.',
        board: {
          title: 'THEA 202 · Lesson 12: The show report',
          lines: [
            'The case: a night that went wrong',
            'Rehearsal reports, show reports, incident reports',
            'Safety first when someone is hurt',
            'Facts, not blame, and what stays private',
          ],
        },
      },
      {
        say: 'The case. Friday night, 212 people in the house. The show starts 11 minutes late because of a seating line. In Act 2, light cue 22 is missed.',
      },
      {
        say: 'Then the worst: an actor slips on spilled tea and twists her ankle. She wants to finish the scene. The show ran 2 hours 12 minutes in all.',
      },
      {
        say: 'A stage manager keeps three kinds of paperwork. They are written for different readers, so keep them apart.',
        board: {
          title: 'Three kinds of report',
          lines: [
            'Rehearsal report: what was done, what was missed, what is next',
            'Show report: times, house count and problems by department',
            'Incident report: facts about an injury or accident',
            'Each is signed, dated and sent on time',
          ],
        },
      },
      {
        say: 'A show report has a fixed shape. Facts first: the date, curtain time, house count and running time. Then the problems, department by department.',
      },
      {
        say: 'Each problem names the cue or place, what happened and what you propose. It blames no one. The reader wants to fix the show, not find a villain.',
        board: {
          title: 'A show report (the heart of it)',
          lines: [
            'Fri, 7:41 PM curtain (11 min late). House: 212',
            'Running time: 2 h 12 min. Ended 9:53 PM',
            'Lights: cue 22 missed; board op caught cue 23',
            'Props: tea spilled on stage left floor in Act 2',
            'Injury: one actor, see incident report',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in a show report?',
          replies: [
            'Sam is hopeless and keeps missing cues',
            'The lighting department is careless',
            'Cue 22 was missed in Act 2; the operator recovered at cue 23',
            'The audience was probably bored by the end',
          ],
          right: 2,
          why: 'A fact names the cue, what happened and the recovery. Opinions and blame about people cannot be fixed, and they make people hide mistakes.',
        },
      },
      {
        say: 'Now the safety side. When someone is hurt backstage, the stage manager decides whether the show stops. People come first, and the show comes second.',
      },
      {
        say: 'Follow the venue’s emergency plan. Call first aid or 911 when needed. Do not move a badly hurt person unless there is danger. Keep the area calm.',
        board: {
          title: 'When someone is hurt',
          lines: [
            'Stop the action if it is unsafe: call "hold"',
            'Send for first aid; call 911 if it is serious',
            'Stay with the person; do not move them if badly hurt',
            'Make the area safe: wipe the spill, mark it',
            'Write the incident report while it is fresh',
          ],
        },
      },
      {
        check: {
          ask: 'An actor slips on spilled tea and cries out. The audience is watching. What does the stage manager do first?',
          replies: [
            'Wait to see whether the scene ends by itself',
            'Call "hold" if it is unsafe, and send for help',
            'Tell the crew to start the next scene',
            'Write the report right away',
          ],
          right: 1,
          why: 'A person who may be hurt comes before the scene. Calling hold stops the action, and help is sent at once. The report comes afterward, while memories are fresh.',
        },
      },
      {
        say: 'The incident report is a plain record of an injury. Who was hurt, where and when, what happened, who saw it, what was done, and who was told.',
      },
      {
        say: 'Medical details are private. The stage manager shares them only with those who need them, such as the company manager or the venue’s safety staff.',
      },
      { say: 'Keep your notes honest. If you are unsure of a time or a name, check it or write “not sure.” A guess written as fact can mislead the team.' },
      {
        say: 'Send your show report by the next morning to the people who need it. Typically that is the director, the production manager and each department head.',
      },
      {
        solve: {
          title: 'When did the show end?',
          prompt: 'The show began at 7:41 PM and ran 2 hours 12 minutes, including intermission. At what time did it end? Type it like 9:15.',
          answer: '9:53',
          accept: ['9:53pm', '9:53 pm', '9:53 p.m.', '953', '21:53'],
          hints: [
            'Add 2 hours first: 7:41 becomes 9:41.',
            'Then add the 12 minutes.',
            '9:41 plus 12 minutes = ?',
          ],
          solution: '7:41 PM plus 2 hours is 9:41 PM. Plus 12 minutes is 9:53 PM. The show was planned for 7:30, so the delay of 11 minutes is also in the report.',
          after: 'Good. Writing the real times down, not the planned ones, is what makes a report useful.',
        },
      },
      {
        lab: {
          title: 'Handle the slip, then file the report',
          at: 1,
          intro: 'Come over to the wings. Marcus will walk you through the night when an actor slipped. We will do it step by step, as it was done.',
          steps: [
            {
              do: 'Call hold and check on the actor',
              see: 'Marcus says "Hold, please" on the headset. The crew freezes. The actor is sitting, holding her ankle, and says she can move her foot.',
            },
            {
              do: 'Decide what happens next',
              ask: 'The actor says she is in pain but wants to finish. What does Marcus do?',
              replies: ['Let her go on, since she says she can', 'Send for first aid, and let a trained person decide whether she continues', 'Cut her last scene without telling her'],
              right: 1,
              why: 'Stage managers do not judge injuries. First aid or a medic checks her, and she decides with them whether to go on. Pushing on can make it worse.',
            },
            {
              do: 'Make the stage safe',
              see: 'A crew member wipes up the tea and marks the spot with tape. Marcus checks the other props for leaks.',
            },
            {
              do: 'Start the incident report',
              ask: 'Which detail belongs on the incident report?',
              replies: ['Who saw it, what happened and what was done', 'A guess about whose fault it was', 'The actor’s full medical history'],
              right: 0,
              why: 'An incident report records facts: who, where, when, what happened, who saw it and what was done. Blame and private medical history do not belong.',
            },
          ],
          record: 'In your own words: why does the stage manager write the incident report that night?',
          after: 'People first, then the show, then the paper. That is the order, every time.',
        },
      },
      {
        note: {
          prompt: 'In your own words, why is a show report written as facts without blame? Give one fact and one opinion that would not belong.',
          example: 'Fact: cue 22 was missed. Opinion: the operator is careless. Facts can be fixed, and blame makes people hide mistakes.',
        },
      },
      {
        code: {
          title: 'Write the show report',
          kind: 'write',
          prompt: 'Write a short show report for Friday night. Include the 7:41 curtain (11 minutes late), the 212 house, cue 22 missed, the actor’s slip, and a note that an incident report is filed. Stick to facts.',
          starter: 'Show report, Friday.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Gives the 7:41 start and 11 minutes late', uses: '7:41[\\s\\S]*11\\s+min|11\\s+min[\\s\\S]*7:41', flags: 'i' },
            { name: 'Gives the house count of 212', uses: '\\b212\\b' },
            { name: 'Mentions cue 22', uses: '\\bcue\\s?22\\b', flags: 'i' },
            { name: 'Mentions the slip and an incident report', uses: '(slip|fell|ankle)[\\s\\S]*incident report|incident report[\\s\\S]*(slip|fell|ankle)', flags: 'i' },
            { name: 'Avoids blame words', lacks: '\\b(lazy|careless|hopeless|stupid|fault)\\b', flags: 'i' },
          ],
          hints: [
            'Start with facts: the date, the curtain time, how late it was, the house.',
            'Then list the problems by department, each with the cue or place.',
            'End by saying an incident report is filed, and name no blame.',
          ],
          solution: 'Show report, Friday. Curtain was at 7:41 PM, 11 minutes late because of a seating line. House count: 212. Running time 2 hours 12 minutes. Lights: cue 22 was missed in Act 2, and the operator recovered at cue 23. Props: tea spilled on the stage left floor. An actor slipped and twisted her ankle; first aid attended, and an incident report is filed. Spill cleaned and marked.',
          review: 'Does the report state the times, the house count, the missed cue and the slip as facts, mention the incident report, and avoid blaming anyone?',
          after: 'A director can act on that report before breakfast.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A stage manager writes rehearsal reports, show reports and incident reports, signed, dated and sent on time.',
      'A show report gives times, house count and problems by department, as facts with a proposed fix, never blame.',
      'When someone is hurt, people come first: call hold if unsafe, send for first aid or 911, make the area safe.',
      'Medical details stay private; the report goes next morning to the director, production manager and department heads.',
    ],
    words: [
      { term: 'show report', means: 'the stage manager’s record of a performance: times, house count and problems' },
      { term: 'incident report', means: 'a factual record of an injury or accident' },
      { term: 'house count', means: 'the number of people in the audience' },
      { term: 'running time', means: 'how long a performance lasts from curtain to final blackout' },
      { term: 'production manager', means: 'the person who manages budget, schedule and crew for a show' },
      { term: 'first aid', means: 'the immediate care given to someone who is hurt before a medic arrives' },
    ],
    homework: {
      deed: 'Write a show report for any performance you attend or watch',
      how: '1. Watch or attend a short performance: a school show, a livestream or a recorded play. 2. Note the start time, end time and how many people were there. 3. Write a show report by department: lights, sound, props, anything that went wrong, each as a fact with a proposed fix. 4. Leave out blame. 5. Keep a copy to show.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'thea202-13',
    title: 'Your project: plan a staged scene and its packet',
    minutes: 14,
    goals: [
      'Choose a scene and break it down for its technical needs',
      'Set a small scope, a four-sitting schedule and safety rules',
      'Write a one-page plan for your own production',
    ],
    steps: [
      {
        say: 'Four lessons, one project. You will stage a ten-minute scene in your own home with friends, and run it as its designer and stage manager.',
        board: {
          title: 'THEA 202 · Lesson 13: Plan your project',
          lines: [
            'The project: a ten-minute scene, run from a packet',
            'Choosing a scene you may use',
            'The breakdown: what the scene needs',
            'Scope, schedule and safety rules',
          ],
        },
      },
      {
        say: 'Here is the project in one sentence. You will stage a scene of about ten minutes and run it from a production packet you build yourself.',
      },
      { say: 'Why a scene, not a whole play? A scene is small enough to finish, and it still needs every skill in this class: plan, light, sound, props and calling.' },
      {
        say: 'The packet is what a real crew works from. You will make every page in it, and by lesson sixteen you will have something you can show an employer.',
        board: {
          title: 'The production packet',
          lines: [
            'Floor plan, to scale, with the door swings',
            'Light plan: what lights, where, which cues',
            'Sound cues and the props list',
            'Prompt book with standbys and gos',
            'Reports: rehearsal and show',
          ],
        },
      },
      {
        say: 'Start by choosing the scene. Pick one that runs eight to twelve minutes, with at most three actors, set in one room. Small is smart.',
      },
      {
        say: 'You may use a scene from a play in the public domain, a ten-minute play you wrote in playwriting class, or a scene a friend wrote and lets you stage.',
      },
      {
        say: 'Copyright matters. A modern play is protected, and staging it publicly needs permission. Reading it at home is fine; posting a video is not.',
        board: {
          title: 'Choosing a scene you may use',
          lines: [
            'Public domain: old plays (check the translation)',
            'Your own writing, or a friend’s with permission',
            'Modern published plays: private reading only',
            'Never post a protected play without permission',
          ],
        },
      },
      {
        check: {
          ask: 'You love a 2015 play and want to film your scene and post it online. What should you do?',
          replies: [
            'Post it; it is only ten minutes',
            'Post it with a note that you do not own it',
            'Choose a public-domain scene or your own writing instead, or get permission',
            'Change a few words and post it',
          ],
          right: 2,
          why: 'A modern play is protected. A note does not give permission, and small changes do not either. Public-domain or original work is safe to share.',
        },
      },
      {
        say: 'Now the breakdown. Read your scene with a pencil, and mark every place, object, sound, light change and costume. This is where the plan starts.',
      },

      {
        say: 'Each mark gets a page number. If a character lights a lamp, you mark a light cue, a prop and a safe way to do it. One line can hide three jobs.',
        board: {
          title: 'A breakdown (one page)',
          lines: [
            'p. 2: a phone rings (sound cue, practical or sound)',
            'p. 3: Nora pours tea (hand prop, a spill risk)',
            'p. 5: lights dim for evening (light cue)',
            'p. 7: a door slams (sound cue)',
            'p. 8: Nora puts on a coat (costume, a quick change)',
          ],
        },
      },
      {
        check: {
          ask: 'The script says, "Nora lights a candle and the room goes quiet." Which breakdown does the scene need?',
          replies: [
            'A real lit candle, because the script says so',
            'A prop candle that is battery powered, a light cue and a quiet sound cue',
            'Nothing, since it is only one line',
            'A sound cue only',
          ],
          right: 1,
          why: 'One line has three jobs: a safe prop, a light cue and a sound cue. A real flame is the wrong way to do it at home, and this is why you break the script down.',
        },
      },
      {
        say: 'Set your scope: four to eight cues, twenty dollars or less, and gear you already own. A finished small show beats a half-built big one.',
      },
      {
        say: 'Now the schedule: four sittings, each matching a lesson. Plan now. Build next. Run it with friends. Then finish and show it.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Sitting 1: plan, breakdown, packet outline (today)',
            'Sitting 2: build the plan, lights, sound and props',
            'Sitting 3: run and improve',
            'Sitting 4: the final run, the report, the show',
          ],
        },
      },
      {
        solve: {
          title: 'The rehearsal time',
          prompt: 'Your scene runs 10 minutes. You plan three run-throughs, each followed by a 15-minute notes session. How many minutes is that in all?',
          answer: 75,
          unit: 'minutes',
          hints: [
            'One run-through plus its notes takes 10 + 15 minutes.',
            'That is 25 minutes, and you do it three times.',
            '3 × 25 = ?',
          ],
          solution: 'Each round is 10 minutes of running plus 15 of notes: 25 minutes. Three rounds is 3 × 25 = 75 minutes, a little more than an hour.',
          after: 'Good. Schedule your friends for ninety minutes, so you have a few minutes to spare.',
        },
      },
      {
        say: 'Safety comes before fun. This project has no open flame, no ladders, no rewiring and no real weapons. Lamps stay stable and cords stay out of paths.',
        board: {
          title: 'Ground rules for the project',
          lines: [
            'No open flame: battery candles only',
            'No ladders and no rewiring; use lamps as they are',
            'Cords out of paths; lamps on stable tables',
            'Prop weapons are cardboard, clearly toys, or none',
            'Sound at conversation level; protect your ears',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words, why do you break a scene down before building anything?',
          look: ['read', 'mark', 'cue', 'prop', 'plan', 'need'],
          model: 'The breakdown finds every place, prop, sound, light and costume the scene needs, so I can plan the work and the safety before building anything.',
        },
      },
      {
        code: {
          title: 'Write your one-page plan',
          kind: 'write',
          prompt: 'Write a short plan for your project. Name your scene, say where you will stage it, list at least four cues, and give one safety rule.',
          starter: 'My scene is',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Names the scene or its title', uses: '\\b(scene|play|act)\\b', flags: 'i' },
            { name: 'Says where it will be staged', uses: '\\b(room|kitchen|living|garage|backyard|bedroom|library|studio|space)\\b', flags: 'i' },
            { name: 'Lists at least four cues', count: '\\b(cue|lights?|sound|phone|door|music)\\b', min: 4, flags: 'i' },
            { name: 'Gives a safety rule', uses: '\\b(no open flame|battery|safe|safety|no ladder|cords?|stable)\\b', flags: 'i' },
          ],
          hints: [
            'Start by naming the scene and where you will stage it.',
            'List four cues: for example a light change, a phone ring, a door slam and music.',
            'End with one safety rule from the ground rules.',
          ],
          solution: 'My scene is the kitchen scene from a ten-minute play I wrote, for two actors. I will stage it in my living room with the couch as the wall. The cues are a lights-down cue at the start, a phone ring, a door slam and a music fade at the end. Props are a teapot, two cups and a coat. Safety: no open flame, battery candle only, and cords kept out of the path.',
          review: 'Does the plan name the scene, say where it will be staged, list at least four cues and state a real safety rule? Is it small enough to finish?',
          after: 'That is a plan. Next time, we build it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a ten-minute scene, staged in your own space and run from a packet you build.',
      'Choose a scene you may use: public domain, your own, or a friend’s with permission, never a protected play you will post.',
      'The breakdown marks every place, prop, sound, light and costume by page; keep four to eight cues and twenty dollars or less.',
      'Four sittings: plan, build, run and improve, final run and show, under the ground rules.',
    ],
    words: [
      { term: 'production packet', means: 'the set of plans and papers a crew works from' },
      { term: 'breakdown', means: 'a script marked up with every need for light, sound, props and costumes' },
      { term: 'scope', means: 'how big a project is, what it will and will not include' },
      { term: 'public domain', means: 'works whose copyright has ended, free for anyone to use' },
      { term: 'ground rules', means: 'safety rules set before any work begins' },
    ],
    homework: {
      deed: 'Choose your scene and write its breakdown and one-page plan',
      how: '1. Choose a scene of eight to twelve minutes, with at most three actors, from a public-domain play or your own writing. 2. Read it with a pencil and write a breakdown by page: places, props, sounds, light changes, costumes. 3. Pick four to eight cues. 4. Write a one-page plan: your scene, where you will stage it, who will help, and your safety rules. 5. Ask two friends or family members if they will help you over the next two sittings.',
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'thea202-14',
    title: 'Your project: build the plan, lights, sound and props',
    minutes: 14,
    goals: [
      'Tape a to-scale floor plan on a real floor',
      'Light and sound the scene safely with what you own',
      'Mark a prompt book with standbys and gos',
    ],
    steps: [
      {
        say: 'Last time you planned. Today you build. By the end, your space should look like a stage, your cues should exist, and your book should be marked.',
        board: {
          title: 'THEA 202 · Lesson 14: Build it',
          lines: [
            'Tape the floor plan and set the furniture',
            'Light it with lamps you already own',
            'Record and sort the sound cues',
            'Props table and a marked prompt book',
          ],
        },
      },
      {
        say: 'Begin with the plan on paper, to scale. Measure your room, draw it at quarter inch to the foot, and place the door, furniture and playing area.',
      },
      {
        solve: {
          title: 'Your plan on paper',
          prompt: 'Your playing area is 12 feet wide and 9 feet deep. At 1/4 inch = 1 foot, how many inches long is the 9-foot side on paper?',
          answer: 2.25,
          tolerance: 0.01,
          unit: 'inches',
          hints: [
            'Each foot takes a quarter inch.',
            'Divide 9 by 4.',
            '9 ÷ 4 = ?',
          ],
          solution: '9 feet × 1/4 inch per foot = 2.25 inches. The 12-foot side is 3 inches. Check: 2.25 × 4 = 9.',
          after: 'Good. Draw the plan, then tape it on the floor at full size, and walk it.',
        },
      },
      {
        say: 'Tape it. Painter’s tape usually peels clean; test a corner first. Mark the playing area, door swing, furniture and center line. Then walk every path.',
        board: {
          title: 'Tape the floor',
          lines: [
            'Playing area, from your measured plan',
            'Door and its swing, kept clear',
            'Furniture in place; paths about 36 inches wide',
            'A center line and a front edge for the audience',
          ],
        },
      },
      {
        say: 'Now the light. You will hang nothing. You will use lamps you own, with LED bulbs, which stay cool. The goal is to light faces and shift the mood.',
      },
      { say: 'Why LED? An old bulb can reach a temperature that burns skin and scorches paper. LED bulbs stay far cooler and draw much less power.' },
      {
        say: 'Copy the pro layout in small: two lamps on tables in front, one to each side, aimed at the playing area, and one warm lamp as a special.',
        board: {
          title: 'Lighting with lamps',
          lines: [
            'Two lamps in front, one each side, aimed at faces',
            'One warm lamp as a special (a window, a doorway)',
            'LED bulbs only; never cover a bulb with cloth or paper',
            'Cords taped or routed away from paths',
            'Cues: lamps on, lamps off, and dimming with a lamp switch',
          ],
        },
      },
      {
        check: {
          ask: 'To make a lamp look amber, a friend drapes a red scarf over the bulb. What do you say?',
          replies: [
            'Great idea; it is a gel',
            'It is fine if it is a thin scarf',
            'Only if the lamp is turned low',
            'No; cloth on a bulb can start a fire. Use a warm LED bulb instead',
          ],
          right: 3,
          why: 'Cloth near any bulb can overheat and burn. A warm-colored LED bulb or a lamp with a warm shade gives the look without the danger.',
        },
      },
      {
        say: 'Sound next. Record the effects you need on your phone, such as a doorbell, a door slam or a phone ring. Save each file with its cue number.',
      },
      {
        say: 'Name them SQ 1, SQ 2 and so on, in a playlist in order. Play them from a phone or laptop at a level that keeps voices clear. Protect your ears.',
      },
      {
        check: {
          ask: 'Your recorded door slam is much louder than the actors’ voices. What is the best fix?',
          replies: [
            'Leave it; the surprise is the point',
            'Lower its level so that it is clear but does not drown out the dialogue',
            'Ask the actors to speak louder',
            'Play it on a second phone at full volume',
          ],
          right: 1,
          why: 'Effects sit under the voices so no line is lost. Setting the level once and marking it means the cue is the same every time.',
        },
      },
      {
        say: 'Props. Gather what the breakdown lists from your home. Use cardboard for anything dangerous. Put them on a table with a taped outline for each.',
      },
      { say: 'Test every prop in rehearsal. A cup that tips, a coat that sticks or a chair that wobbles will fail in front of friends. Fix it now.' },
      {
        say: 'Then the prompt book. Print the script, bind it, and mark every cue in pencil. Write the standby and go in the margin at the exact word.',
        board: {
          title: 'Your prompt book, page by page',
          lines: [
            'The script, one page per sheet, in pencil',
            'LX and SQ marks with numbers, at the exact word',
            'A standby mark a line or two before each cue',
            'Props and quick changes noted in the margin',
            'Contact list and your rehearsal schedule up front',
          ],
        },
      },
      { say: 'Leave a blank page at the back of the book for notes. Every run teaches you something, and you want it written down, not left in your head.' },
      {
        lab: {
          title: 'Set up the room as a stage',
          at: 0,
          intro: 'Come to the table. I have a model of a living room and a tape measure. We will set it up as you will set up your own room.',
          steps: [
            {
              do: 'Tape the playing area and the door swing',
              see: 'The playing area is a 12 by 9 foot rectangle, with a curved line for the door’s arc near the stage left corner.',
            },
            {
              do: 'Place two lamps and a warm special',
              ask: 'Where do the two main lamps go to light faces well?',
              replies: ['Both directly above the actors', 'Both behind the actors, aimed at the audience', 'In front, one on each side, aimed at the playing area'],
              right: 2,
              why: 'Two lamps in front, one from each side, light faces with shape, as on a real stage. Overhead light shadows the eyes, and back light leaves faces dark.',
            },
            {
              do: 'Run the phone playlist for cues SQ 1 to SQ 3',
              see: 'The doorbell is quiet, the phone ring is medium, and the door slam is loud. You lower the slam until it is clear but does not cover the voices.',
            },
            {
              do: 'Check the room for hazards',
              ask: 'A lamp cord crosses the actors’ path. What do you do?',
              replies: ['Leave it, they will step over it', 'Tape it flat or move the lamp so the cord is out of the path', 'Hide it under the rug'],
              right: 1,
              why: 'Cords in paths trip actors in the dark. Taping it flat or moving the lamp fixes it. A rug can hide it but also lift it and cause a trip.',
            },
          ],
          record: 'In your own words: which of these four jobs, plan, lights, sound or props, is hardest in your own space, and why?',
          after: 'That is a stage built from a living room. Now it is yours to repeat at home.',
        },
      },
      {
        note: {
          prompt: 'Write your cue list in order, with a number and the word that triggers each cue.',
          example: 'LX 1: lights up at the first line. SQ 2: phone rings on "Did you hear that?" SQ 3: door slam on the exit.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Draw the plan to scale, then tape it full size, mark the door swing and walk every path.',
      'Light faces from the front with two lamps and a warm special; LED bulbs only, never cloth over a bulb.',
      'Name sound cues SQ 1, SQ 2 and so on, set their levels once under the voices, and keep them quiet.',
      'Mark the prompt book in pencil with standbys and gos at the exact word, and give every prop a taped outline.',
    ],
    words: [
      { term: 'playing area', means: 'the part of the floor where the actors perform' },
      { term: 'special', means: 'a light used for one spot or effect, like a window' },
      { term: 'playlist', means: 'a list of sound files played in order' },
      { term: 'prompt book', means: 'the binder with the script and every cue marked in pencil' },
      { term: 'LX', means: 'the usual short mark for a lighting cue' },
      { term: 'SQ', means: 'the usual short mark for a sound cue' },
    ],
    homework: {
      deed: 'Build your project: tape, lamps, sound files, props and prompt book',
      how: '1. Draw your playing area to scale, then tape it full size with painter’s tape, door swing included. 2. Set two lamps in front and a warm special, using LED bulbs and keeping cords out of paths. 3. Record or download your sound cues, name them SQ 1, SQ 2 and so on, and set their levels. 4. Gather props on a table with taped outlines. 5. Print the script and mark every cue in pencil. Photograph each.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'thea202-15',
    title: 'Your project: run it, check it and improve it',
    minutes: 14,
    goals: [
      'Run a cue-to-cue and a full run-through with friends',
      'Check sightlines, sound and safety against a checklist',
      'Write a rehearsal report of facts and fix the top three notes',
    ],
    steps: [
      {
        say: 'Your stage is built. Now comes the hardest part: running it with real people. Things you could not predict will go wrong, and that helps.',
        board: {
          title: 'THEA 202 · Lesson 15: Run it, fix it',
          lines: [
            'The cue-to-cue, then a full run',
            'The check: see, hear, safety',
            'Notes as facts, and which to fix first',
            'The rehearsal report',
          ],
        },
      },
      {
        say: 'Begin with a short briefing. Tell your friends the plan, the safety rules and the exits, and that you will stop the run if anything looks unsafe.',
      },
      { say: 'Give each helper one job. One reads a part, one presses play on the sound, one sits in the far seat. People who have a job stay calm.' },
      {
        say: 'Then run a cue-to-cue. Skip to each cue, say a line before it, and call the standby and the go. You will fix levels and timing before the full run.',
        board: {
          title: 'Run order for the sitting',
          lines: [
            'Briefing and safety rules (5 minutes)',
            'Cue-to-cue: each cue, once, fixed (15 minutes)',
            'Full run, no stopping (10 minutes)',
            'Notes as facts; fix the top three (15 minutes)',
          ],
        },
      },
      {
        check: {
          ask: 'In the full run, the phone cue goes off a second late. What do you do in the moment?',
          replies: [
            'Stop the run and start over',
            'Apologize to everyone',
            'Keep going, call the next cue on time, and write the late cue as a note',
            'Skip the phone cue from now on',
          ],
          right: 2,
          why: 'You rehearse the way you will perform: keep calm, call the next cue on time, and write it down. Stopping is for safety, not for one late cue.',
        },
      },
      {
        say: 'During the run, sit where the audience will sit. You cannot judge a show from the wings. A friend can help by sitting in the farthest seat.',
      },
      { say: 'Do not coach in the middle of a run. If you stop to fix things, you never learn whether the show survives a mistake. Write it down and keep going.' },
      {
        say: 'Use a three-part check. Is everyone safe? Can the audience see? Can they hear? A show that fails any of the three must be fixed first.',
        board: {
          title: 'The three-part check',
          lines: [
            'See: faces lit; no one hidden behind furniture',
            'Hear: lines clear; effects under the voices',
            'Safe: cords clear, exits clear, no one rushed',
            'Ask a friend in the far seat each question',
          ],
        },
      },
      {
        check: {
          ask: 'A friend in the far seat says she could not hear an actor who turns upstage to speak. Which fix works best?',
          replies: [
            'Turn the speakers up',
            'Have the actor face out toward the audience, or move that moment downstage',
            'Cut the actor’s lines',
            'Ask the friend to sit closer',
          ],
          right: 1,
          why: 'Voices carry the way a body faces. Turning out, or moving the moment downstage, fixes the cause. More volume adds noise, and moving the friend hides the problem.',
        },
      },
      {
        say: 'Take notes as facts, with the place: "Page 5, Nora hidden by the lamp." Then order the fixes: safety first, then hearing and seeing, then polish.',
      },
      { say: 'Sort every note into a bin: fix now, fix before the show, or leave it. Some notes are only taste, and taste can wait.' },
      {
        say: 'You cannot fix everything. Choose the three notes that matter most and fix them before the next run. A short fixed list beats a long ignored one.',
      },
      { say: 'Then test each fix. A change you did not run again is only a guess. Re-run the moment, or the whole cue, to prove that it works.' },
      {
        say: 'Then write a rehearsal report. It records the date, who came, how long the run took, the notes by department, the fixes you made and what comes next.',
        board: {
          title: 'A rehearsal report',
          lines: [
            'Date, time, who was there, running time',
            'Lights: lamp 2 cord across path; fixed, taped',
            'Sound: SQ 3 too loud; lowered by half',
            'Props: cup missing at start; added to the table list',
            'Next: run again Saturday; fix the p. 5 sightline',
          ],
        },
      },
      {
        lab: {
          title: 'Check sightlines and light from the house',
          at: 2,
          intro: 'Come up to the gallery with Bea. From here the whole stage is laid out like your living room. We will run the three-part check as a crew does.',
          steps: [
            {
              do: 'Look at the stage from the far seat',
              see: 'From the back, an actor playing a scene at the stage left sofa is half hidden by the lamp stand. Her face is in shadow.',
            },
            {
              do: 'Decide what to fix first',
              ask: 'The actor’s face is in shadow, and a cord crosses the path behind her. Which is fixed first?',
              replies: ['The shadow on her face', 'The cord across the path', 'The color of the lamp'],
              right: 1,
              why: 'Safety comes before seeing. A cord in the path can trip someone, so tape it flat first, then fix the lighting.',
            },
            {
              do: 'Move the lamp and re-aim it',
              see: 'Bea moves the stand a foot stage right and tilts the lamp. The actor’s face is lit again and the sofa is no longer hidden.',
            },
            {
              do: 'Write the note as a fact',
              ask: 'Which note is written correctly?',
              replies: ['"Nora’s face was in shadow on page 5; the lamp was moved a foot stage right."', '"The lighting was bad because Sam set it badly."', '"Everything needs fixing."'],
              right: 0,
              why: 'A good note says where, what, and what was done. Blame and vague notes do not help anyone act.',
            },
          ],
          record: 'In your own words: which of the three checks, see, hear or safe, do you think will be hardest in your own room?',
          after: 'Safe first, then see, then hear. Fix them in that order.',
        },
      },
      {
        code: {
          title: 'Write your rehearsal report',
          kind: 'write',
          prompt: 'Write a short rehearsal report for your run. Give the date, the running time, one note each for lights, sound and props, the fix you made, and what you will do next.',
          starter: 'Rehearsal report.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Gives a running time', uses: '\\b\\d+\\s*(min|minutes)\\b', flags: 'i' },
            { name: 'Has a note for lights', uses: '\\b(light|lamp)', flags: 'i' },
            { name: 'Has a note for sound', uses: '\\b(sound|SQ|cue|volume|loud)', flags: 'i' },
            { name: 'Has a note for props', uses: '\\b(prop|cup|table|tea|coat)', flags: 'i' },
            { name: 'Says what is next', uses: '\\b(next|will|plan)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the date, who came and how long the run took in minutes.',
            'Give one fact for lights, one for sound and one for props, each with its fix.',
            'End with what you will do before the next run.',
          ],
          solution: 'Rehearsal report, Saturday. Two actors and one helper attended. The run took 11 minutes. Lights: the lamp cord crossed the path; I taped it flat. Sound: SQ 3, the door slam, was too loud and covered a line, so I lowered it by half. Props: a cup was missing at the start, so I added it to the props table list. Next: run again on Sunday and fix the page 5 sightline.',
          review: 'Does the report give the running time, a fact and a fix for lights, sound and props, and say what is next, without blaming anyone?',
          after: 'A report like that is what an employer calls organized.',
        },
      },
      {
        note: {
          prompt: 'Write the top three notes from your own run, in order of importance, with safety first.',
          example: '1. A cord crossed the path. 2. The door slam covered a line. 3. The coat prop was off the table at the start.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Brief everyone on safety, run a cue-to-cue, then a full run you do not stop, and sit where the audience sits.',
      'Check three things in order: safe, then see and hear; ask a friend in the far seat.',
      'Take notes as facts with page and place, and fix the top three before the next run.',
      'A rehearsal report records the date, running time, notes by department, fixes and what is next.',
    ],
    words: [
      { term: 'briefing', means: 'a short talk before work to share the plan and the safety rules' },
      { term: 'run-through', means: 'running the whole scene without stopping' },
      { term: 'sightline', means: 'the line of sight from a seat to the stage' },
      { term: 'rehearsal report', means: 'a written record of a rehearsal: what happened and what is next' },
      { term: 'notes', means: 'facts written down after a run that need to be fixed' },
    ],
    homework: {
      deed: 'Run your scene twice with friends and write a rehearsal report',
      how: '1. Brief your friends on the plan, exits and safety rules. 2. Run a cue-to-cue, then a full run. 3. Ask someone to sit in the farthest seat and tell you what they could not see or hear. 4. Write down notes as facts, and fix the three most important. 5. Run it again, then write a rehearsal report with the date, running time, notes by department, fixes and next steps. Keep it as a file or photo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'thea202-16',
    title: 'Your project: show it, and put it to work for you',
    minutes: 14,
    goals: [
      'Run your final performance, record it and report on it',
      'Assemble a portfolio packet from what you made',
      'Describe your project on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'This is the last sitting of your project. You will show your scene, finish your paperwork, and turn it into something an employer understands.',
        board: {
          title: 'THEA 202 · Lesson 16: Show it',
          lines: [
            'The final run and the show report',
            'The portfolio packet, assembled',
            'Résumé lines that are true and specific',
            'The interview story, and what to learn next',
          ],
        },
      },
      {
        say: 'On show day, arrive early, do the safety walk, run the sound line check, and call the half hour. Treat your friends like a real audience.',
      },
      {
        say: 'Record the run on your phone from the back of the room. A recording lets you watch your own calling and see errors you never felt in the moment.',
      },
      {
        say: 'Then write the show report as in the hard-night case: times, who was there, problems by department as facts, fixes, and what you would change.',
        board: {
          title: 'After the performance',
          lines: [
            'Record the run; stay with the cues, not the camera',
            'Write the show report the same day',
            'Thank everyone who helped, by name',
            'Collect photos of the plan, lamps and props',
          ],
        },
      },
      {
        check: {
          ask: 'After the show a friend is sorry that cue 3 was late. What belongs in the show report?',
          replies: [
            'A note that your friend was careless',
            'Nothing; nobody noticed',
            'The fact that cue 3 was about a second late, and the fix you plan',
            'A long apology',
          ],
          right: 2,
          why: 'Facts and a fix are what a report is for. Blame is useless, and leaving it out hides what you could improve.',
        },
      },
      {
        say: 'Now the portfolio: a small collection of your work with a short note on each piece. A hiring manager looks for a minute, so make it easy to scan.',
      },
      {
        say: 'Put your packet’s pages into one PDF, with three photos and a video link if you may share it. Add a one-paragraph description at the front.',
        board: {
          title: 'Your portfolio packet',
          lines: [
            'One paragraph: the project, your role, the date',
            'Floor plan, light plan and instrument list',
            'Cue sheet and a page of the prompt book',
            'Props list, rehearsal report and show report',
            'Three photos, and a video link if you may share it',
          ],
        },
      },
      {
        check: {
          ask: 'Your video includes a modern play that is protected by copyright. What should you do before sharing the portfolio?',
          replies: [
            'Post the video publicly anyway',
            'Leave the video out of the public packet, and share the paper pages and photos only',
            'Say you made it all up',
            'Upload it publicly but blur the title',
          ],
          right: 1,
          why: 'The designs, plots and reports are yours to share. A protected play is not, so keep the video private unless you have permission.',
        },
      },
      {
        say: 'Next, the résumé. Say what you did with an action word, a number and a result. Never claim a job you did not have. This was a real project.',
      },
      {
        say: '"Interested in stage management" says nothing. "Designed and stage-managed a 10-minute scene, calling 6 cues for 3 actors" is specific and true.',
        board: {
          title: 'Résumé lines (all true)',
          lines: [
            'Planned a 10-minute staged scene with a $20 budget',
            'Drew a to-scale floor plan and a lighting plot',
            'Wrote and called 6 light and sound cues from a prompt book',
            'Led 3 rehearsals with 3 volunteers; wrote reports',
          ],
        },
      },
      {
        say: 'An interview story has four parts: the situation, your task, what you did and the result. Keep it under a minute, then ask what they want next.',
      },
      { say: 'Keep a master list of everything you have done, then pick the lines that fit each job. One page, true, specific and proofread twice is the goal.' },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a time you solved a problem." Which answer is best?',
          replies: [
            '"I am a great problem solver."',
            '"A door slam covered a line, so I lowered its level and marked it. It stayed clear."',
            '"I never have problems."',
            '"I do not remember any."',
          ],
          right: 1,
          why: 'A short story with a problem, an action and a result shows what you can do. Claims and blanks do not.',
        },
      },
      {
        lab: {
          title: 'Tell Marcus about your project',
          at: 1,
          intro: 'Come over to the wings. Marcus is hiring for a crew. He will ask a few real questions, and you answer in short stories from your project.',
          steps: [
            {
              do: 'Marcus asks: "What did you do?"',
              ask: 'Which opening answer is best?',
              replies: ['"I planned, built and called a ten-minute scene with six cues."', '"I helped out with a play."', '"It was a school thing."'],
              right: 0,
              why: 'It names the verbs, the size and a number. A vague answer gives him nothing to picture.',
            },
            {
              do: 'Marcus asks: "What went wrong?"',
              see: 'You say a cord crossed the path, you taped it flat and made a rule to check cords before every run. He nods and writes something.',
            },
            {
              do: 'Marcus asks: "How do you handle safety?"',
              ask: 'Which answer is best?',
              replies: ['"We were careful."', '"I set ground rules first: no flame, no ladders, cords taped, quiet levels."', '"Safety is boring."'],
              right: 1,
              why: 'Concrete rules show that safety was a plan. “Careful” says nothing, and a joke can lose the job.',
            },
          ],
          record: 'In your own words: write your 30-second answer to "Tell me about your project."',
          after: 'That is an interview answer. Practice it aloud until it sounds easy.',
        },
      },
      {
        say: 'What next? Volunteer on a school or community theater crew. Take a safety course for work at height. Read about stagehands, lights, sound and props.',
      },
      {
        say: 'Many stagehands belong to a union, such as IATSE, and learn through apprenticeships. Crews like people who show up early and listen.',
      },
      {
        explain: {
          ask: 'Explain how you would describe your project to a hiring manager in under a minute.',
          look: ['project', 'planned', 'built', 'cues', 'result', 'safety'],
          model: 'I planned and ran a ten-minute scene. I drew the plan, lit it safely, wrote and called six cues from a prompt book, fixed my notes, and wrote reports. It ran cleanly.',
        },
      },
      {
        code: {
          title: 'Write three résumé lines',
          kind: 'write',
          prompt: 'Write three résumé lines about your project. Each starts with an action word, and at least two include a number. Do not claim anything you did not do.',
          starter: '- ',
          tests: [
            { name: 'Three lines that start with a dash', count: '(^|\\n)\\s*[-•*]\\s', min: 3 },
            { name: 'At least two numbers', count: '\\b\\d+\\b', min: 2 },
            { name: 'Uses action words', uses: '\\b(planned|built|drew|wrote|called|led|designed|ran|managed|tested)\\b', flags: 'i' },
            { name: 'Mentions the cues, plan or reports', uses: '\\b(cue|plan|plot|report|prompt book|schedule)', flags: 'i' },
            { name: 'Under 90 words', words: [10, 90] },
          ],
          hints: [
            'Start each line with a dash and a verb such as planned, drew, wrote or called.',
            'Add a real number: minutes, cues, people or dollars.',
            'Keep each line to one idea.',
          ],
          solution: '- Planned and staged a 10-minute scene with a $20 budget\n- Drew a to-scale floor plan and a lighting plot for a 12 by 9 foot space\n- Wrote and called 6 light and sound cues from a prompt book\n- Led 3 rehearsals and wrote a report after each',
          review: 'Does each line start with an action word, are at least two lines specific with numbers, and is every claim true to what the student actually did?',
          after: 'Those lines are ready for any résumé. Keep them honest, and keep them current.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Run the final performance with a safety walk and line check, record it, and write the show report the same day.',
      'A portfolio packet holds a one-paragraph description, your plans, cue sheets, reports and photos; keep protected material private.',
      'Résumé lines use an action word, a number and a result, and are always true.',
      'Tell your project as a short story: situation, task, action, result; then keep learning on a real crew.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work with a note on each piece' },
      { term: 'action word', means: 'a strong verb that starts a résumé line, like planned or wrote' },
      { term: 'stagehand', means: 'a crew member who builds, moves and runs scenery and equipment' },
      { term: 'union', means: 'an organization of workers in a trade, such as IATSE for stage crews' },
      { term: 'apprenticeship', means: 'paid training on the job under an experienced worker' },
    ],
    homework: {
      deed: 'Perform, record and report; assemble a packet; write three résumé lines',
      how: '1. Do the safety walk, then run your scene for friends and record it from the back of the room, with everyone’s okay. 2. Write the show report the same day: times, who came, problems by department as facts, fixes. 3. Put your floor plan, light plan, cue sheet, props list and both reports into one PDF with a one-paragraph description on top and three photos. 4. Write three honest résumé lines with numbers. 5. Say your 30-second project story aloud to a friend. Keep the files.',
      link: 'https://www.usitt.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'An actor stands on stage facing the audience and steps to her right. Which stage direction is that?',
    replies: ['Stage right', 'Stage left', 'Upstage', 'Downstage'],
    right: 0,
    why: 'Stage directions are from the actor\'s point of view while facing the audience. Her right is stage right.',
  },
  {
    ask: 'On a plan drawn at 1/2 inch = 1 foot, a platform measures 6 inches long. How long is it in real life?',
    replies: ['3 feet', '12 feet', '6 feet', '24 feet'],
    right: 1,
    why: 'Each half inch is a foot, so 6 inches is 12 feet. Multiply inches by two.',
  },
  {
    ask: 'Which part of a flat is the horizontal crosspiece at the top or bottom?',
    replies: ['Stile', 'Toggle', 'Rail', 'Gobo'],
    right: 2,
    why: 'Stiles are the uprights, rails run across the top and bottom, and toggles are the crossbars in between. A gobo is a lighting pattern.',
  },
  {
    ask: 'A tall flat stands alone and wobbles when someone brushes it. What should the crew do?',
    replies: [
      'Paint it so it grips the floor',
      'Remove the lights near it',
      'Tell actors to avoid touching it',
      'Brace it to the floor or weight it with sandbags',
    ],
    right: 3,
    why: 'Bracing or weighting keeps scenery from falling on someone. Other fixes avoid the problem instead of solving it.',
  },
  {
    ask: 'Which light gives a sharp-edged beam that shutters can shape?',
    replies: ['Ellipsoidal', 'Fresnel', 'Bare bulb', 'Work light'],
    right: 0,
    why: 'The ellipsoidal has shutters and a lens system built to shape the beam. The Fresnel has a soft edge.',
  },
  {
    ask: 'Under deep red light, a bright green costume will most likely look...',
    replies: ['Brighter green', 'Very dark', 'Purple', 'Unchanged'],
    right: 1,
    why: 'Green cloth reflects green light, and red light has almost none, so the costume looks dark. A gel filters out colors other than its own.',
  },
  {
    ask: 'A 20-amp, 120-volt circuit is loaded to 80 percent. How many 300-watt lamps fit on it?',
    replies: ['8', '7', '6', '5'],
    right: 2,
    why: '120 × 20 = 2,400 W; 80 percent is 1,920 W; 1,920 ÷ 300 = 6.4, so six lamps. Eight would be 2,400 W, with no safety margin.',
  },
  {
    ask: 'A microphone squeals loudly whenever the actor stands near a speaker. What is happening, and what helps?',
    replies: [
      'The cable is broken; replace the speaker',
      'The actor is speaking too softly; speak louder',
      'The batteries are dying; change them',
      'Feedback; lower the gain or move the mic away from the speaker',
    ],
    right: 3,
    why: 'The microphone is hearing its own amplified sound, a feedback loop. Break it by lowering the gain or changing the positions.',
  },
  {
    ask: 'The script says an actor hands a letter to another. In a prop plan, the letter is...',
    replies: ['A hand prop', 'A set prop', 'A practical', 'A gobo'],
    right: 0,
    why: 'A hand prop is carried or used by an actor. Set props are furniture and decor, and a practical is a prop that really works.',
  },
  {
    ask: 'Curtain is at 7:00 PM. The stage manager calls "half hour." What time is it?',
    replies: ['6:30 PM', '6:45 PM', '6:55 PM', '7:30 PM'],
    right: 0,
    why: 'Half hour means thirty minutes before curtain. 7:00 minus 30 minutes is 6:30.',
  },
  {
    ask: 'On a plan drawn at 1/4 inch = 1 foot, a wall measures 5 inches. How long is the real wall?',
    replies: ['10 feet', '2.5 feet', '20 feet', '40 feet'],
    right: 2,
    why: 'At 1/4 inch per foot, each inch is 4 feet, so 5 inches is 20 feet. Using 1/2 inch by mistake would give 10 feet.',
  },
  {
    ask: 'A 3-foot door swings into the room. Which place is safe for a chair near the hinge side?',
    replies: ['Inside the door’s swing', 'Just outside the edge of the swing', 'Right in the doorway', 'Against the hinge, touching the door'],
    right: 1,
    why: 'The whole arc of the door must stay clear. A chair just outside the swing is safe; any place inside it will be struck by the door.',
  },
  {
    ask: 'A platform is 28 inches tall and you use steps with a 7-inch riser. How many risers do you need?',
    replies: ['3', '5', '7', '4'],
    right: 3,
    why: '28 ÷ 7 = 4 risers. Check by multiplying back: 4 × 7 = 28.',
  },
  {
    ask: 'Each lamp draws 600 watts on a 120-volt, 20-amp circuit kept under 80 percent (1,920 watts). How many lamps can go on it?',
    replies: ['3', '4', '5', '2'],
    right: 0,
    why: '1,920 ÷ 600 = 3.2, so round down to 3 lamps (1,800 W). Four lamps would be 2,400 W, over the safe limit.',
  },
  {
    ask: 'A speaker reads 84 dB at 2 meters. About how loud is it at 8 meters, using 6 dB per doubling of distance?',
    replies: ['78 dB', '72 dB', '60 dB', '81 dB'],
    right: 1,
    why: '2 to 4 to 8 meters is two doublings, so it drops about 12 dB. 84 − 12 = 72 dB.',
  },
  {
    ask: 'A crew member works near speakers at about 88 dBA. If 85 dBA is safe for 8 hours and each 3 dB halves the time, about how long is 88 dBA safe for?',
    replies: ['8 hours', '6 hours', '4 hours', '1 hour'],
    right: 2,
    why: '88 is 3 dB above 85, so the safe time halves once: 8 hours becomes 4 hours.',
  },
  {
    ask: 'An actor has 40 seconds offstage, and her costume change takes 52 seconds. What is the best first fix?',
    replies: ['Tell her to hurry', 'Ask her to skip the change', 'Cut her entrance', 'Make the change faster with velcro and a dresser, then time it again'],
    right: 3,
    why: 'Fix the cause: easier fasteners and help can save the 12 seconds. Then rehearse it with a clock. Rushing causes mistakes and missing costumes.',
  },
  {
    ask: 'During a run, light cue 12 is two seconds late and sound cue 13 is ten seconds away. What does the stage manager do?',
    replies: ['Call sound 13 on time and note cue 12 for the report', 'Stop the show', 'Skip sound 13', 'Blame the operator on headset'],
    right: 0,
    why: 'Call the next cue on time to get the show back on its feet, and write the late cue down as a fact. Hold is for unsafe problems, not for small slips.',
  },
  {
    ask: 'A hotel ballroom has a ceiling pipe above the stage. The plot wants a lamp clamped to it. What is the right move?',
    replies: ['Clamp it; the safety cable will catch it', 'Clamp it, but only a small lamp', 'Ask the venue’s rigger what is approved, and use a rated floor stand if told no', 'Hang it after the guests arrive'],
    right: 2,
    why: 'Ceiling pipes may be sprinklers or ducts, not rated for lamps. Rigging overhead is for qualified people, so ask the venue and use rated stands.',
  },
  {
    ask: 'After your run-through, a friend in the far seat could not hear an actor who spoke while facing upstage. What is the best improvement?',
    replies: ['Turn the actor’s speakers up', 'Have the actor face out, or move that moment downstage, and run it again', 'Cut the actor’s lines', 'Ask the friend to move closer next time'],
    right: 1,
    why: 'Voices carry the way a body faces. Turning out or moving downstage fixes the cause, and a rerun proves it. Volume and moving the friend only hide it.',
  },
];
