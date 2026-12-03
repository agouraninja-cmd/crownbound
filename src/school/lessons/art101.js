// ART 101 — Drawing I. Professor Nilufar Barzegar, the Art Studio (the Great Theater, Highstrand
// Commons). Contour, proportion, light and value, and perspective: drawing what is really there, with
// pencil and charcoal. Its stations: 0 the demonstration table (the still life and its lamp, the glass
// pane), 1 the model’s stand (Cosmo, the model), 2 the kiln (not used here). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'art101-1',
    title: 'Seeing what is there: contour drawing',
    minutes: 12,
    goals: [
      'Draw the edge of an object slowly, by eye, as one continuous line',
      'Tell a symbol from what you really see',
      'Use line weight and overlaps to make a flat line drawing feel solid',
    ],
    steps: [
      {
        say: 'Welcome to the Art Studio. I’m Professor Barzegar. Today you get a pencil, a sheet of paper, and a new way of looking.',
        board: {
          title: 'ART 101 · Lesson 1: Contour drawing',
          lines: [
            'Drawing is mostly seeing',
            'Contour: the edge where one thing ends',
            'Blind contour trains the eye',
            'Line weight and overlap add depth',
          ],
        },
      },
      { say: 'Most people think they can’t draw. What they can’t do yet is look. The hand is usually fine; the eye is in a hurry.' },
      { say: 'When you were small you learned symbols. An eye is an almond with a circle. A house is a square with a triangle on top.' },
      { say: 'Your brain keeps those symbols and hands them to you before you have really looked. Drawing well means putting them down.' },
      {
        say: 'Our first tool is contour: the line that follows an edge, where one shape stops and another begins.',
        board: {
          title: 'Contour',
          lines: [
            'Contour = the edge of a shape, drawn as a line',
            'Your eye follows the edge; your pencil follows your eye',
            'Go slowly: slower than feels natural',
            'Draw what you see, not what you know',
          ],
        },
      },
      {
        check: {
          ask: 'You draw a coffee mug from the side. Which drawing is a symbol rather than an observation?',
          replies: [
            'A neat oval top and a perfect letter C handle, drawn from memory',
            'A lopsided oval, matched to the real rim’s tilt',
            'A handle that is narrower at the top, because this one is',
          ],
          right: 0,
          why: 'A symbol is what you know about mugs. An observation is what this mug does: its rim tilts, its handle tapers. A messy but true line beats a tidy but invented one.',
        },
      },
      { say: 'An exercise from the teacher Kimon Nicolaïdes, in a book from 1941: blind contour. You draw without looking at the paper.' },
      { say: 'Your eye and your pencil move together along one edge. You will not see the drawing until you are done. The result will look odd. That is fine.' },
      {
        lab: {
          title: 'Blind contour of a hand',
          at: 1,
          intro: 'Come over to the model’s stand. Cosmo is resting a hand on his knee. We will draw it without looking at the paper.',
          steps: [
            {
              do: 'Pick one edge and set your pencil down',
              see: 'You choose the outside edge of Cosmo’s thumb. Your pencil touches the paper where your eyes touch that edge. You turn your face away from the page.',
            },
            {
              do: 'Move your eyes along the edge, slowly',
              see: 'Your eyes creep along the thumb, past the knuckle, up the first finger. The pencil creeps with them. Your hand wants to speed up. You hold it back.',
            },
            {
              do: 'Lift the pencil and look at the page',
              ask: 'The hand looks wobbly and one finger is far too big. Is this a failed drawing?',
              replies: [
                'No: blind contour trains seeing, not neatness',
                'Yes: a good drawing never wobbles',
                'Yes: you should peek every few seconds',
              ],
              right: 0,
              why: 'The point is the slow looking. The wobble shows where you hurried or lost the edge. Do it again and your eyes will already know the shape better.',
            },
            {
              do: 'Draw it again, peeking only at the start',
              see: 'The second hand is steadier. The fingers are closer to the right size, because you spent a minute really looking at them first.',
            },
            {
              do: 'Press harder where fingers overlap the palm',
              ask: 'Where does the line usually go heaviest?',
              replies: [
                'Where one shape overlaps another, and on the shadow side',
                'On the top edge where the window light lands',
                'Everywhere, so the drawing is easy to read',
              ],
              right: 0,
              why: 'Heavier line at overlaps and on the shadow side, lighter on the lit and distant edges. It is a habit, not a law, but it makes a flat line feel solid.',
            },
          ],
          record: 'In your own words: what was different about the drawing you made while looking only at the hand?',
          after: 'Even a bad blind contour teaches your eyes. Artists warm up with them for the rest of their lives.',
        },
      },
      {
        say: 'Now put that care into line weight. A line need not be the same all the way along.',
        board: {
          title: 'Line weight and overlap',
          lines: [
            'Heavy: overlaps, shadow side, the edge nearest you',
            'Light: the lit side, the edge farthest away',
            'Overlap: the shape in front is whole; the one behind is cut',
            'Lift your pencil where an edge disappears',
          ],
        },
      },
      { say: 'Overlap may be the oldest trick in drawing. If one shape cuts into another, the viewer knows which is in front, with no shading at all.' },
      {
        check: {
          ask: 'Two apples sit on a table. The left apple’s outline is broken where the right apple overlaps it. Which is nearer you?',
          replies: [
            'The left apple',
            'The right apple',
            'You can’t tell without shading',
          ],
          right: 1,
          why: 'The apple that stays whole is in front; the one that is cut off sits behind it. Overlap tells depth before any shading does.',
        },
      },
      {
        say: 'One more kind: cross-contour. Instead of the edge, you draw lines that wrap around the form, like the hoops on a barrel.',
        board: {
          title: 'Three ways to use contour',
          lines: [
            'Blind: eyes on the subject, never the paper',
            'Modified: peek now and then to place the next piece',
            'Cross-contour: lines that curve around the form',
            'Warm up with blind; draw with modified',
          ],
        },
      },
      { say: 'Cross-contour lines tell you whether a surface curves toward you or away. A cup’s hoops bend more at the edges and flatten in the middle.' },
      {
        note: {
          prompt: 'In your own words: what is a symbol, and what do you do to draw what you really see instead?',
          example: 'A symbol is the shape my brain stored. To avoid it I look at the edge, draw slowly, and trust the line even if it looks odd.',
        },
      },
      {
        check: {
          ask: 'You are drawing a shoe and your line keeps coming out too fast and smooth. What is the best fix?',
          replies: [
            'Slow your eyes along the edge, and let the pencil match them',
            'Press harder to force the line to behave',
            'Draw the whole shoe from memory first',
          ],
          right: 0,
          why: 'A smooth, quick line is the symbol arriving. Slowing the eye brings back the bumps, creases and corners that make this shoe this shoe.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Everything we do this term is built on this: look slowly, draw what is there, and let the line show the edge.' },
    ],
    recap: [
      'Contour is the line that follows an edge. Your eye leads and the pencil follows.',
      'A symbol is what you know; an observation is what is in front of you. Drawing is putting symbols down.',
      'Blind contour trains your eye. A wobbly result is normal and useful.',
      'Heavier line at overlaps and in shadow, lighter on the lit and far edges, makes a drawing feel solid.',
    ],
    words: [
      { term: 'contour', means: 'the line that follows the edge of a shape' },
      { term: 'blind contour', means: 'drawing an edge without looking at the paper, to train the eye' },
      { term: 'cross-contour', means: 'curved lines that wrap around a form to show its surface' },
      { term: 'line weight', means: 'how heavy or light a line is' },
      { term: 'overlap', means: 'one shape partly covering another, showing which is in front' },
    ],
    homework: {
      deed: 'Draw your hand three times: blind, modified and with line weight',
      how: 'Set a timer for 3 minutes. Draw your resting hand as a blind contour (do not look at the paper). Then a modified contour, peeking only to place a knuckle. Then draw it again and add line weight: heavy at overlaps, light on the far edges. Sign and date all three. Keep them; you will compare them at the end of the term.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'art101-2',
    title: 'Shape, proportion and measuring by eye',
    minutes: 13,
    goals: [
      'Break an object into simple shapes before adding detail',
      'Measure one part against another by sighting with a pencil',
      'Use the head as a unit to place the parts of a standing figure',
    ],
    steps: [
      {
        say: 'Last time you drew an edge. This time you will get the whole thing the right size, which is harder than it sounds.',
        board: {
          title: 'ART 101 · Lesson 2: Shape and proportion',
          lines: [
            'Big shapes first, details last',
            'Negative space: the shape between things',
            'Sighting: measure with a pencil at arm’s length',
            'The head as a unit for the figure',
          ],
        },
      },
      { say: 'Beginners start with the details: an eye, a handle, a bolt. Then the rest of the picture has nowhere to go. Start with the biggest shapes.' },
      {
        say: 'Look at a pitcher and see a cylinder with a smaller cylinder for its neck. Look at a person and see a box for the ribs and an egg for the head.',
        board: {
          title: 'Simplify to basic shapes',
          lines: [
            'Box · cylinder · sphere · cone',
            'Pitcher: two cylinders and a loop',
            'Head: an egg. Chest: a box. Hips: a smaller box',
            'Block them in lightly, then refine',
          ],
        },
      },
      { say: 'Draw those shapes lightly, so they can be moved. A first line is a guess. A second line over it is a correction. That is how drawing works.' },
      { say: 'There is another trick. You can draw the empty space instead. The gap between a chair’s legs and its seat is a shape too: negative space.' },
      {
        check: {
          ask: 'You are drawing a chair and the legs look wrong. What is a good negative-space check?',
          replies: [
            'Draw the shape of the air between the legs and seat',
            'Add more lines inside each leg',
            'Erase the chair and start again',
          ],
          right: 0,
          why: 'The gaps are easier to see accurately because you have no symbol for them. If the gap shapes match, the legs must be right.',
        },
      },
      {
        say: 'Now measuring. Hold a pencil at arm’s length, elbow locked, one eye closed. Slide your thumb to mark the height of something.',
        board: {
          title: 'Sighting with a pencil',
          lines: [
            '1. Lock your elbow; same distance every time',
            '2. Close one eye',
            '3. Pencil top at one end, thumb at the other',
            '4. Keep that length and compare it to another part',
            '5. Pick ONE unit and measure everything in it',
          ],
        },
      },
      { say: 'The pencil does not measure inches. It gives you a ratio. If the pitcher is twice as tall as the bowl is wide, you draw it twice as tall.' },
      {
        lab: {
          title: 'Sighting the still life',
          at: 0,
          intro: 'Come to the demonstration table. A bowl and a pitcher sit under the lamp. We will measure them with a pencil.',
          steps: [
            {
              do: 'Lock your arm and measure the bowl’s width',
              see: 'With one eye shut, you slide your thumb so the pencil tip and thumb match the bowl’s width. That length is your unit.',
            },
            {
              do: 'Keeping your thumb, measure the pitcher’s height',
              see: 'You carry the unit up the pitcher: one, two, three. The pitcher is three bowl-widths tall.',
            },
            {
              do: 'Plan your drawing',
              ask: 'You will draw the bowl 2 inches wide. How tall should the pitcher be?',
              replies: ['6 inches', '3 inches', '9 inches'],
              right: 0,
              why: 'The pitcher is 3 units and a unit is 2 inches on your page, so 3 × 2 = 6 inches. The ratio stays the same, whatever the size of the page.',
            },
            {
              do: 'Check an angle with the pencil',
              see: 'You hold the pencil along the table’s far edge, tilted a little. Without moving it, you lay it on your paper and copy the tilt. The line is now correct.',
            },
          ],
          record: 'In your own words: why do you keep your arm locked and your thumb in place while measuring?',
          after: 'Sighting is how artists have fixed proportion for centuries. You will use it all term.',
        },
      },
      { say: 'Two cautions. First, always sight from the same spot: lean in and your measurements change. Second, trust the pencil over your feelings.' },
      {
        say: 'Now the figure. Artists often use the head as the unit. An adult is about seven and a half heads tall on average.',
        board: {
          title: 'The figure in heads',
          lines: [
            'Average adult: about 7½ heads tall',
            'Artists’ ideal figure is often drawn at 8',
            'Eyes: about halfway down the head',
            'Arms spread: about as wide as the person is tall',
            'Children: fewer heads (a big head, short body)',
          ],
        },
      },
      { say: 'These are averages, not rules. Cosmo will differ from the chart. Measure the person in front of you, and use the chart to catch mistakes.' },
      { say: 'Then check across the whole drawing. Is the knee about halfway down the leg? Does the hand reach mid-thigh? Compare, then correct.' },
      {
        check: {
          ask: 'A beginner draws a standing adult with the eyes near the top of the head. What is the usual proportion?',
          replies: [
            'The eyes sit about halfway down the head',
            'The eyes sit a quarter of the way down',
            'The eyes sit at the very top of the skull',
          ],
          right: 0,
          why: 'Most people place the eyes too high because the forehead and the hair above are skipped. The eyes are about halfway between the chin and the top of the skull.',
        },
      },
      {
        solve: {
          title: 'Scaling a figure',
          prompt: 'You measure Cosmo as 7.5 heads tall, and you draw his head 2 inches high. How tall, in inches, should the whole figure be on your page?',
          answer: 15,
          unit: 'inches',
          hints: [
            'The head is your unit. The figure is 7.5 units, and each unit is 2 inches.',
            '7.5 × 2 = ?',
          ],
          solution: 'Figure height = 7.5 heads × 2 inches per head = 15 inches. If the paper is shorter than that, make the head smaller and the ratio still works.',
          after: 'Plan the size first, and your figure will never run off the bottom of the page.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why measure everything against one unit instead of guessing each part?',
          look: ['unit', 'ratio', 'compare', 'proportion'],
          model: 'One unit makes every part comparable. If each part is a ratio of the same unit, errors cannot pile up, and the drawing keeps its proportions at any size.',
        },
      },
      { pause: PAUSE },
      { say: 'Block in the big shapes, measure with one unit, and correct as you go. That is the foundation under every good drawing.' },
    ],
    recap: [
      'Start with the big simple shapes (box, cylinder, sphere, cone); details come last.',
      'Negative space, the shape between things, is easier to see truly than the things themselves.',
      'Sight with a pencil from one fixed spot and one unit; the pencil gives ratios, not inches.',
      'An adult is about seven and a half heads tall; the eyes sit about halfway down the head.',
    ],
    words: [
      { term: 'proportion', means: 'the size of one part compared with another or with the whole' },
      { term: 'negative space', means: 'the empty shape between and around objects' },
      { term: 'sighting', means: 'measuring by holding a pencil at arm’s length and comparing lengths' },
      { term: 'ratio', means: 'how many times one length fits in another' },
      { term: 'block in', means: 'to draw the big simple shapes first, lightly' },
    ],
    homework: {
      deed: 'Draw a mug and a bottle using sighting, then check with negative space',
      how: 'Put a mug and a bottle on a table. Sit in one spot and do not move. Use a pencil at arm’s length to find how many mug-widths tall the bottle is. Block both in lightly at that ratio, then check the shape of the gap between them. Photograph the setup and compare it to your drawing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'art101-3',
    title: 'Light, shadow and value',
    minutes: 13,
    goals: [
      'Name the parts of light and shadow on a rounded form',
      'Build a value scale from white to black with pencil',
      'Predict where a shadow falls when the light moves',
    ],
    steps: [
      {
        say: 'So far you have drawn edges. Now we turn flat shapes into solid things, and that takes light.',
        board: {
          title: 'ART 101 · Lesson 3: Light and value',
          lines: [
            'Value: how light or dark something is',
            'Light on a round form has six parts',
            'Squint to see big areas of value',
            'Pencil and charcoal: from light to dark',
          ],
        },
      },
      { say: 'Value just means light or dark, with color left out. A black-and-white photograph is all value.' },
      { say: 'Drawing in value is like drawing in grays. The darkest dark and the lightest light make a drawing feel strong and real.' },
      {
        say: 'Imagine a white egg under one lamp. Light falls on it and the form shows in a series of steps, from light to dark.',
        board: {
          title: 'Light on a round form',
          lines: [
            'Highlight: the brightest spot, facing the light',
            'Light, then halftone: the main body of the form',
            'Core shadow: the darkest band on the object itself',
            'Reflected light: a little bounce inside the shadow',
            'Cast shadow: what the object throws on the table',
          ],
        },
      },
      { say: 'The core shadow is not at the very edge. A little light bounces up from the table and softens the edge. Many beginners miss that bounce.' },
      { say: 'The cast shadow is darkest where the object touches the table, and fades as it stretches away. It points away from the light.' },
      {
        check: {
          ask: 'A ball on a table is lit from the upper left. Where will its cast shadow fall?',
          replies: [
            'On the table, to the right of the ball',
            'On the table to the upper left of the ball',
            'Directly under the ball only',
          ],
          right: 0,
          why: 'Shadows always fall away from the light. Light from the upper left throws the shadow to the right, with the ball between the light and the shadow.',
        },
      },
      {
        lab: {
          title: 'Light on an egg',
          at: 0,
          intro: 'Come to the demonstration table. A white egg sits on gray paper under a single lamp. Let’s watch light do its work.',
          steps: [
            {
              do: 'Squint at the egg',
              see: 'Squinting blurs the detail. You see three big areas: a pale one facing the lamp, a darker band on the far side, and a dark shape on the table.',
            },
            {
              do: 'Find the core shadow',
              see: 'It is a soft band of dark across the egg’s far side. Between it and the egg’s edge, a thin strip is lighter. That is reflected light.',
            },
            {
              do: 'Move the lamp to the right of the egg',
              ask: 'The lamp was on the left, and the cast shadow lay to the right. Now it moves to the right. Where does the shadow go?',
              replies: [
                'To the left of the egg',
                'It stays to the right',
                'It shrinks to nothing',
              ],
              right: 0,
              why: 'The cast shadow always points away from the light. When the light changes sides, the shadow does too, and the core shadow flips with it.',
            },
            {
              do: 'Raise the lamp higher',
              see: 'The cast shadow pulls in short and tight, almost under the egg. The core shadow moves toward the bottom. With the lamp low, the shadow is long.',
            },
          ],
          record: 'In your own words: where did the darkest dark appear, and what lightened the edge of the shadow?',
          after: 'Still-life painters have studied this for centuries. Light is the real subject; the object is just where it lands.',
        },
      },
      {
        say: 'Now the tools. Pencils are graded: H is hard and pale, B is soft and dark, HB is in the middle. A 2B or 4B gives you rich darks.',
        board: {
          title: 'Making values',
          lines: [
            'Hatching: parallel lines, closer = darker',
            'Cross-hatching: a second set across the first',
            'Blending: smudge with a finger or a paper stump',
            'Kneaded eraser: lifts graphite to make highlights',
            'Charcoal: richer darks, smudges easily',
          ],
        },
      },
      { say: 'Build a value scale first: a row of boxes, from the white of the paper to the darkest you can make, in even steps. Nine steps is common.' },
      { say: 'Keep the paper’s own white for your highlight. If you shade over it you cannot get it back, except with a kneaded eraser.' },
      {
        say: 'Here is a scale you can copy. The darkest dark and the lightest light go in first; the rest are steps between them.',
        board: {
          title: 'A nine-step value scale',
          lines: [
            '1 = paper white (keep it for the highlight)',
            '2–4 = light tones (the lit side)',
            '5–6 = halftones (turning away from the light)',
            '7–8 = core shadow and cast shadow',
            '9 = the darkest dark, in the deepest corner only',
          ],
        },
      },
      {
        check: {
          ask: 'Your shaded apple looks flat and gray. What is the most likely fix?',
          replies: [
            'Push the darks darker and keep a bright highlight',
            'Make everything a middle gray so it is smoother',
            'Outline it heavily in black',
          ],
          right: 0,
          why: 'Flat means the values are too close together. Contrast, a real dark and a real light, creates the illusion of volume. Outlining does not help.',
        },
      },
      { say: 'Work from the whole to the parts. Lay a light tone over the shadow areas first, then deepen them, and leave the details for last.' },
      {
        code: {
          title: 'Describe the light',
          kind: 'write',
          prompt: 'Imagine an egg lit from the left by one lamp. In 30 to 120 words, describe where the highlight, the core shadow and the cast shadow are. Say which way the shadow falls.',
          starter: 'The egg looks round and has a shadow.',
          tests: [
            { name: '30 to 120 words', words: [30, 120] },
            { name: 'Names the highlight', uses: 'highlight', flags: 'i' },
            { name: 'Names the core shadow', uses: 'core shadow', flags: 'i' },
            { name: 'Names the cast shadow', uses: 'cast shadow', flags: 'i' },
            { name: 'Says which way the shadow falls', uses: '\\b(right|away from the light|opposite)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the lamp: say it is on the left, and the highlight faces it.',
            'Next, describe the darkest band on the egg itself (the core shadow) and the shadow on the table (the cast shadow).',
          ],
          solution: 'The lamp is on the left, so the highlight is a small bright patch on the egg’s upper left. The light then fades across the body into a soft halftone. The core shadow is a darker band on the far side, with a thin strip of reflected light between it and the egg’s edge. The cast shadow falls on the table to the right, away from the lamp. It is darkest where the egg touches the table and fades as it stretches out.',
          review: 'Look for the correct order from light to dark, a cast shadow that falls away from the light, and mention of reflected light as a bonus.',
          after: 'Good. If you can say where the light goes, you can draw it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how are the core shadow and the cast shadow different?',
          example: 'The core shadow is on the object, where the form turns from the light. The cast shadow is on the table, where the object blocks the light.',
        },
      },
      { pause: PAUSE },
      { say: 'Value does more than shading. It tells the eye where to look. Next time you pass a drawing, notice where the darkest dark sits.' },
    ],
    recap: [
      'Value is how light or dark something is. Contrast of value makes a drawing look solid.',
      'On a rounded form: highlight, light, halftone, core shadow, reflected light, and a cast shadow on the surface.',
      'A cast shadow always falls away from the light and is darkest where the object touches the ground.',
      'Build values with hatching, blending and an eraser; keep the paper’s white for the highlight.',
    ],
    words: [
      { term: 'value', means: 'how light or dark a tone is, with color ignored' },
      { term: 'highlight', means: 'the brightest spot on an object, facing the light' },
      { term: 'core shadow', means: 'the darkest band on the object itself, where it turns from the light' },
      { term: 'reflected light', means: 'light bounced from a nearby surface into a shadow' },
      { term: 'cast shadow', means: 'the shadow an object throws onto the surface beneath it' },
      { term: 'hatching', means: 'shading with parallel lines; closer lines look darker' },
    ],
    homework: {
      deed: 'Draw an egg or a ball under one lamp, with a nine-step value scale',
      how: 'Draw a row of nine small boxes and fill them from the white of the paper to your darkest, in even steps. Then set an egg, ball or orange on plain paper under one lamp in a dim room. Draw it, labeling the highlight, core shadow, reflected light and cast shadow. Move the lamp and draw the cast shadow again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'art101-4',
    title: 'Perspective: drawing space and objects',
    minutes: 13,
    goals: [
      'Find the horizon line and the vanishing point in a scene',
      'Draw a box in one-point and two-point perspective',
      'Add depth with size, overlap and atmosphere',
    ],
    steps: [
      {
        say: 'Last piece: space. Railroad tracks run side by side, but they seem to meet far away. Perspective is how a drawing says that.',
        board: {
          title: 'ART 101 · Lesson 4: Perspective',
          lines: [
            'The horizon line is your eye level',
            'Parallel lines going away meet at a vanishing point',
            'One-point and two-point perspective',
            'Size, overlap and atmosphere add depth',
          ],
        },
      },
      { say: 'Nothing here is magic. It is how your eye works. The same logic fits cameras, video games and the buildings you see every day.' },
      { say: 'In the early 1400s the Florentine architect Filippo Brunelleschi worked out how to draw this with geometry. Artists have used it ever since.' },
      {
        say: 'First, the horizon line. It is simply your eye level, a level line across your view. Stand or crouch, and it goes with you.',
        board: {
          title: 'Horizon line and vanishing point',
          lines: [
            'Horizon line = your eye level',
            'Above your eye level, you look up at things',
            'Below it, you look down on things',
            'Lines receding from you meet on the horizon',
            'That meeting place is a vanishing point (VP)',
          ],
        },
      },
      { say: 'A useful test: anything that is exactly at your eye level lands on the horizon line. People standing level with you have their eyes on it.' },
      {
        check: {
          ask: 'You crouch down behind a fence so your eyes are only two feet off the ground. What happens to the horizon line in your drawing?',
          replies: [
            'It drops low on the page, and things look tall',
            'It rises high on the page',
            'It stays where it was when you stood up',
          ],
          right: 0,
          why: 'The horizon is your eye level. A low eye puts it low in the picture, so everything rises above it. A bird’s-eye view puts it high.',
        },
      },
      {
        say: 'One-point perspective: you face a hallway or a road head-on. The near faces are square-on, and all the receding lines run to one vanishing point.',
        board: {
          title: 'One-point perspective',
          lines: [
            '1. Draw the horizon line',
            '2. Put one vanishing point on it',
            '3. Draw a square front face',
            '4. Run lines from its corners to the VP',
            '5. Close the back with a smaller square',
          ],
        },
      },
      { say: 'Verticals stay vertical and horizontals stay level, except the ones going away from you. Those slope toward the vanishing point.' },
      {
        say: 'Two-point: you see a corner of a box, so two sides slant away, each toward its own vanishing point, both on the horizon.',
        board: {
          title: 'Two-point perspective',
          lines: [
            'Horizon line with two VPs, far apart',
            'The nearest vertical edge is the tallest line',
            'Top and bottom edges run to the left and right VPs',
            'Edges above eye level slope down, below slope up',
          ],
        },
      },
      { say: 'To see perspective plainly, artists have long drawn through a frame or a glass pane. Albrecht Dürer printed pictures of artists doing it in the 1500s.' },
      {
        lab: {
          title: 'Tracing a room on glass',
          at: 0,
          intro: 'Come to the demonstration table. A pane of glass stands in a frame. We will trace the room onto it, the way artists have for centuries.',
          steps: [
            {
              do: 'Close one eye and keep your head still',
              see: 'You stand a step back and lock your head in place with one eye shut. Through the pane you see the studio’s far wall and its floor tiles.',
            },
            {
              do: 'Trace the floor’s tile lines with a marker',
              see: 'The tile lines that run straight away from you lean toward each other on the glass. All of them tilt toward a single spot.',
            },
            {
              do: 'Mark the spot where they meet',
              ask: 'The lines meet at a spot level with your eyes. What is that spot called, and what level is it on?',
              replies: [
                'A vanishing point, on the horizon',
                'A focal point, on the floor',
                'A corner, at the ceiling',
              ],
              right: 0,
              why: 'Lines that are parallel in the room meet at a vanishing point on the horizon line, which is at your eye level. The glass just lets you see it.',
            },
            {
              do: 'Crouch and trace the floor again',
              see: 'The vanishing point moves down the glass with your eyes. The horizon moved because you did. The room did not change at all.',
            },
          ],
          record: 'In your own words: what stayed the same and what changed when you crouched?',
          after: 'Drawing in perspective is just copying what the glass shows. Artists have done it for centuries; a phone camera does it now.',
        },
      },
      {
        say: 'Perspective also works without lines. Things farther away look smaller, overlap what is behind them, and often look paler and bluer.',
        board: {
          title: 'More depth cues',
          lines: [
            'Size: the same object shrinks as it moves away',
            'Overlap: near objects cover far ones',
            'Placement: far things sit higher on the page, near the horizon',
            'Atmosphere: distant things are paler, bluer, softer',
          ],
        },
      },
      { say: 'Circles follow the same law. A round plate seen from the side is an ellipse, and the lower your eye is to it, the thinner the ellipse.' },
      { say: 'Forms that point at you are squashed the same way: foreshortening. Draw the short shape you see, not the long arm or foot you know is there.' },
      {
        check: {
          ask: 'You draw two identical trees, one near and one far. Which setup shows depth best?',
          replies: [
            'The far tree smaller, higher up, paler and partly covered by the near one',
            'Both trees the same size and the same darkness',
            'The far tree larger so you can see it',
          ],
          right: 0,
          why: 'Depth cues stack: smaller, higher on the page, lighter and overlapped all say “far.” Using several together makes the space believable.',
        },
      },
      {
        solve: {
          title: 'Where the horizon crosses a person',
          prompt: 'You sit on a tall stool, your eyes 4 feet above the floor. A standing person 6 feet tall is across the room, on the same floor. How many feet up their body does your horizon line cross them?',
          answer: 4,
          unit: 'feet',
          hints: [
            'The horizon line is your eye level.',
            'Your eyes are 4 feet up, and the floor is level, so the horizon sits 4 feet above the floor everywhere in the room.',
          ],
          solution: 'The horizon is at your eye level, 4 feet above the floor, all across the room. The person stands on the same floor, so the horizon crosses them 4 feet up, about two-thirds of the way. Their head is above it, their feet below.',
          after: 'The horizon crosses every standing person at the same height. Check a drawing of a crowd with that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do the lines of a hallway seem to meet, when they are really parallel?',
          look: ['parallel', 'vanishing point', 'horizon', 'farther', 'smaller'],
          model: 'The farther away something is, the smaller it looks, so the gap between parallel lines shrinks until the lines seem to meet at a vanishing point on the horizon.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have the four tools: contour, proportion, value and perspective. Everything in drawing is some mix of those.' },
    ],
    recap: [
      'The horizon line is your eye level, and it moves when you stand or crouch.',
      'Parallel lines that go away from you meet at a vanishing point on the horizon.',
      'One-point perspective faces a scene head-on. Two-point shows a corner, with two vanishing points.',
      'Size, overlap, height on the page and paler distance all add depth.',
    ],
    words: [
      { term: 'horizon line', means: 'a level line at your eye height where receding lines meet' },
      { term: 'vanishing point', means: 'the place on the horizon where parallel receding lines meet' },
      { term: 'one-point perspective', means: 'a view square-on to a scene, with a single vanishing point' },
      { term: 'two-point perspective', means: 'a view of a corner, with two vanishing points' },
      { term: 'foreshortening', means: 'the squashed look of a form pointing toward you' },
      { term: 'atmospheric perspective', means: 'distant things looking paler, bluer and softer' },
    ],
    homework: {
      deed: 'Draw a room or street in one-point perspective, with the horizon marked',
      how: 'Sit at a window or in a room and look straight at one wall or down one street. Draw the horizon line first, then one vanishing point on it. Draw at least three receding edges (a table, a roof line, a curb) toward that point. Add three depth cues: size, overlap and paler distance. Then take a photo from the same spot and check that your lines meet where the photo’s lines do.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You draw a chair, and you keep drawing a perfect symbol instead of what you see. What helps most?',
    replies: [
      'Slow your eye along each edge, and draw only what is there',
      'Draw faster so you can’t think',
      'Trace the chair from a photo every time',
      'Press harder so the line looks confident',
    ],
    right: 0,
    why: 'A symbol is the shape your brain stored. Slow looking at the actual edges replaces it with observation, which is the whole skill of drawing.',
  },
  {
    ask: 'In a line drawing, two pears overlap. What is the best use of line weight?',
    replies: [
      'Make every line the same so it looks neat',
      'Press harder where one pear overlaps the other',
      'Make the nearest edges the lightest',
      'Use a heavy line only on the outside edge',
    ],
    right: 1,
    why: 'Heavy line at overlaps and on shadow sides, lighter on the far and lit edges, gives a flat line drawing some weight and depth.',
  },
  {
    ask: 'You sight a lamp as 4 units tall and its base as 2 units wide. You draw the base 1.5 inches wide. How tall should the lamp be?',
    replies: ['6 inches', '1.5 inches', '4 inches', '3 inches'],
    right: 3,
    why: 'Two units are 1.5 inches, so one unit is 0.75 inch. The lamp is 4 units: 4 × 0.75 = 3 inches. Equivalently, it is twice as tall as the base is wide.',
  },
  {
    ask: 'On average, about how many heads tall is an adult, and where do the eyes sit on the head?',
    replies: [
      'About 4 heads tall, eyes near the top',
      'About 7½ heads tall, eyes about halfway down',
      'About 12 heads tall, eyes at the top',
      'About 7½ heads tall, eyes a quarter down',
    ],
    right: 1,
    why: 'An adult is about seven and a half heads tall, and the eyes sit about halfway between the top of the skull and the chin.',
  },
  {
    ask: 'A sphere is lit from the upper right. Which of these spots is the darkest?',
    replies: [
      'The highlight on the sphere',
      'The middle of the lit side',
      'The cast shadow where the sphere touches the table',
      'The reflected light in the shadow',
    ],
    right: 2,
    why: 'The cast shadow is darkest right at the contact point, then fades as it lengthens. Reflected light is a lighter strip inside the object’s shadow.',
  },
  {
    ask: 'Your shaded drawing of an orange looks like a flat gray disc. What do you do?',
    replies: [
      'Deepen the core shadow and keep a clean highlight',
      'Smudge everything to one middle gray',
      'Darken the whole background evenly',
      'Add a thick outline',
    ],
    right: 0,
    why: 'Flatness comes from values too close together. A real dark, a real light and a modeled turn between them make the form look round.',
  },
  {
    ask: 'You move from standing to sitting on the floor to draw a room. What happens to the horizon line?',
    replies: [
      'It moves up the page',
      'It stays level with where you stood',
      'It moves down the page, because your eye level is lower',
      'It disappears',
    ],
    right: 2,
    why: 'The horizon is your eye level. A lower eye puts it lower in the picture, and the same room appears to rise above it.',
  },
  {
    ask: 'In one-point perspective, the edges of a box that go away from you run toward…',
    replies: [
      'A vanishing point on the horizon',
      'The nearest corner of the page',
      'A point on the ground at your feet',
      'Nowhere: they stay parallel',
    ],
    right: 0,
    why: 'Receding parallel lines meet at the vanishing point, which sits on the horizon line at your eye level.',
  },
  {
    ask: 'You draw a distant mountain and want it to look far away. Which choice does that best?',
    replies: [
      'Dark, sharp and large',
      'Pale, soft and bluish, with less detail',
      'Dark and tiny with lots of detail',
      'Heavy outline and bright color',
    ],
    right: 1,
    why: 'Atmosphere makes distant things paler, bluer and softer. It is one of several depth cues, alongside size, overlap and height on the page.',
  },
  {
    ask: 'Which is a symbol rather than an observation?',
    replies: [
      'A hand drawn with the thumb too short, because it is foreshortened',
      'A tilted rim matched to the one in front of you',
      'A star-shaped hand with five equal sausage fingers',
      'A wobbly but accurate shoe outline',
    ],
    right: 2,
    why: 'Five equal sausage fingers are the symbol of a hand. A real hand has fingers of different lengths and a thumb that foreshortens.',
  },
];
