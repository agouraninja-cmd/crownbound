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
];
