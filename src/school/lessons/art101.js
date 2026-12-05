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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'art101-5',
    title: 'Contour practice: hands, shoes and folds',
    minutes: 13,
    goals: [
      'Work a complicated object edge by edge instead of all at once',
      'Draw cloth folds by finding where they start and which way they run',
      'Check a drawing for errors with a mirror and a squint',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 gave you the tools. Now you practice on harder things, until looking slowly is just how you look.',
        board: {
          title: 'ART 101 · Lesson 5: Contour practice',
          lines: [
            'Hard subjects: shoes, hands, cloth',
            'Work one edge at a time',
            'Folds start at a point of tension',
            'Check your work: mirror and squint',
          ],
        },
      },
      { say: 'A shoe is a good teacher. It has curves, corners, laces and a sole, and it looks different from every side. Nobody carries a clean symbol of one.' },
      { say: 'Do not draw the shoe. Draw one edge of it. Start at the heel, follow the top edge to the toe, and stop. Then start again at the next edge.' },
      {
        say: 'Here is a working order that keeps you from getting lost. It is the same for a shoe, a bike or a hand.',
        board: {
          title: 'Working a complicated object',
          lines: [
            '1. Outer silhouette, one slow pass',
            '2. Big inner edges: the sole, the tongue',
            '3. Overlaps: where one part crosses another',
            '4. Small details last: laces, stitches',
            '5. Then add line weight',
          ],
        },
      },
      {
        check: {
          ask: 'You are drawing a sneaker and you start with the laces, because they are interesting. What goes wrong?',
          replies: [
            'The laces have nowhere to go, because the big shape is not there yet',
            'Nothing: details first is the fastest way',
            'The laces will be too neat to look real',
          ],
          right: 0,
          why: 'Small details need a frame to sit in. Place the silhouette and the big inner edges first, and the laces land in the right spot almost by themselves.',
        },
      },
      { say: 'Now cloth. A draped cloth looks hopeless until you notice one thing: folds do not appear at random. They are made by tension.' },
      { say: 'Cloth hangs from a point, is pressed by an object, or is pulled tight. At that point the folds start and radiate out like the spokes of a wheel.' },
      {
        say: 'Learn two shapes. A pipe fold hangs straight down like an organ pipe. A zigzag fold bends back and forth where cloth is squeezed.',
        board: {
          title: 'Reading folds',
          lines: [
            'Find the point of tension: a hook, a knee, a pinch',
            'Folds start there and fan out',
            'Pipe fold: hangs straight, rounded like a tube',
            'Zigzag fold: bends back and forth where cloth is squeezed',
          ],
        },
      },
      {
        lab: {
          title: 'Folds on the draped chair',
          at: 1,
          intro: 'Come over to the model’s stand. Cosmo has draped a cloth over the chair back. We will draw its folds as contour.',
          steps: [
            {
              do: 'Find where the cloth is held up',
              see: 'The cloth rests on the top rail of the chair and pinches slightly over one corner. That corner is where the deepest folds begin.',
            },
            {
              do: 'Trace the silhouette in one slow pass',
              see: 'Your pencil follows the cloth’s outer edge: a soft zigzag along the hem, a straighter line down the side. It takes about a minute.',
            },
            {
              do: 'Draw the folds as they fan out from the corner',
              ask: 'Which way should the main fold lines run?',
              replies: [
                'Out and down from the pinched corner, like spokes',
                'Straight across the cloth in even rows',
                'Parallel to the hem at the bottom',
              ],
              right: 0,
              why: 'Folds follow tension. They begin where the cloth is held or pinched and spread from there. Even rows would be a pattern, not an observation.',
            },
            {
              do: 'Press harder where one fold overlaps another',
              see: 'The overlaps jump forward. One fold now clearly sits in front of the next, and the cloth stops looking flat.',
            },
          ],
          record: 'In your own words: where did the folds begin, and how did you find that spot?',
          after: 'Cloth is just paper with a point of tension. Find the point and the folds make sense.',
        },
      },
      {
        say: 'Now the mistakes. These are the ones I see in nearly every first sketchbook, so check yourself for them.',
        board: {
          title: 'Common contour mistakes',
          lines: [
            'Outline only: no line weight, no overlaps',
            'Pressing too light, so you cannot correct',
            'Erasing every wobble: keep the first guess',
            'Hurrying: the line gets smooth and false',
            'Drawing one big shape, never edge by edge',
          ],
        },
      },
      { say: 'About erasing: do not. Draw the right line next to the wrong one. The wrong line shows you how far off you were, and you learn from it.' },
      {
        check: {
          ask: 'The brim of your drawn hat looks wrong. What is the most useful next step?',
          replies: [
            'Erase it and redraw it from memory',
            'Draw a second, corrected line beside it, looking at the real brim',
            'Smudge it so the mistake does not show',
          ],
          right: 1,
          why: 'A second line beside the first is a correction made by looking. Erasing and redrawing from memory brings the symbol back.',
        },
      },
      {
        say: 'Last, how to check your own work. Artists have used one trick for centuries: look at the drawing in a mirror.',
        board: {
          title: 'Four ways to check a drawing',
          lines: [
            'Mirror: flip it, and errors jump out',
            'Squint: the big shapes and values show up',
            'Step back: look from across the room',
            'Photo: line it up over your drawing',
          ],
        },
      },
      { say: 'Your eye gets used to a drawing as you work. A mirror makes it new, and the crooked eye or the leaning bottle shows at once.' },
      {
        check: {
          ask: 'You hold your finished sketch up to a bathroom mirror and the whole shoe leans left. What does that tell you?',
          replies: [
            'The mirror is lying: it only flips things',
            'The shoe leans in your drawing; correct the angle',
            'The paper is too small',
          ],
          right: 1,
          why: 'A mirror only reverses left and right. A lean you could not see while drawing is really there, so you fix the angle where it began.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are two things you will do differently now when you draw something complicated?',
          example: 'I will start with the outer shape, then big inner edges, then details. And I will check my drawing in a mirror before I call it done.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. You now have a working order, a way to read folds, and a way to check yourself. Next we practice measuring.' },
    ],
    recap: [
      'Work a complicated object in order: silhouette, big inner edges, overlaps, then small details.',
      'Folds start at a point of tension and fan out from it. Look for the pinch or the hook.',
      'Do not erase a wrong line. Draw the corrected one beside it and learn from the gap.',
      'Check your work with a mirror, a squint, distance and a photo laid over it.',
    ],
    words: [
      { term: 'silhouette', means: 'the outer outline of an object, like its shadow shape' },
      { term: 'point of tension', means: 'where cloth is held, pinched or pulled, and folds begin' },
      { term: 'pipe fold', means: 'a fold that hangs straight and round, like an organ pipe' },
      { term: 'zigzag fold', means: 'a fold that bends back and forth where cloth is squeezed' },
      { term: 'mirror check', means: 'flipping a drawing in a mirror to see its errors fresh' },
    ],
    homework: {
      deed: 'Draw your own shoe, then check it in a mirror and fix one error',
      how: '1. Put one of your shoes on a table, side-on. 2. Set a timer for 20 minutes. 3. Draw the silhouette, then the sole and tongue, then overlaps, then laces, adding line weight at the end. 4. Hold the page up to a mirror and find the one thing that looks wrong. 5. Draw the correction beside it, without erasing. Keep both lines. Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'art101-6',
    title: 'Proportion practice: angles, plumb lines and fixes',
    minutes: 13,
    goals: [
      'Measure an angle by eye against a vertical or horizontal line',
      'Use a plumb line to find what sits above what',
      'Find and fix a proportion error before adding shading',
    ],
    steps: [
      {
        say: 'You already sight lengths with a pencil. Today you add two more tools: angles and plumb lines. Together they catch almost every error.',
        board: {
          title: 'ART 101 · Lesson 6: Proportion practice',
          lines: [
            'Sighting measures lengths',
            'Angles: how tilted is this edge?',
            'Plumb line: what lines up vertically',
            'Check early, fix early',
          ],
        },
      },
      { say: 'Angles first. Beginners draw an edge steeper or flatter than it really is. Compare it to something you know is true: a vertical or a horizontal.' },
      { say: 'Hold your pencil straight up and down at arm’s length, or lay it flat across. Now ask: how far does this edge lean away from that line?' },
      {
        say: 'Think of a clock face. A small lean is not one o’clock, which is 30 degrees; it is nearer two minutes past twelve.',
        board: {
          title: 'Measuring an angle by eye',
          lines: [
            'Hold the pencil vertical or horizontal',
            'See how far the edge leans from it',
            'Copy that lean onto the page the same way',
            'Check: lay your pencil on the drawn line',
          ],
        },
      },
      {
        check: {
          ask: 'You hold your pencil vertical and the table leg leans left a little. On your paper, the leg is perfectly vertical. What do you do?',
          replies: [
            'Nothing: a vertical leg looks neat',
            'Redraw the leg leaning left by the same small amount',
            'Make the leg horizontal',
          ],
          right: 1,
          why: 'The pencil shows the real lean, so copy it. A neat vertical is a symbol; the true small lean is what makes the table look like this table.',
        },
      },
      { say: 'Now plumb lines. Imagine a thread hanging straight down from one point. Anything the thread touches is lined up vertically.' },
      { say: 'Hold your pencil vertical through the tip of the model’s nose. Does it touch the chin? A heel? A shoulder? That tells you where each part goes.' },
      {
        say: 'Plumb lines find alignment. Level lines, which are horizontal, find the same thing across.',
        board: {
          title: 'Plumb and level lines',
          lines: [
            'Plumb: a vertical line through one point',
            'What does it touch below? That is aligned',
            'Level: a horizontal line through one point',
            'Use both to place the next shape',
          ],
        },
      },
      {
        check: {
          ask: 'A vertical pencil through the top of a lamp shade also touches the middle of its base. What does that tell you about the drawing?',
          replies: [
            'The base should sit directly under the top of the shade',
            'The lamp is leaning over',
            'The shade is too wide',
          ],
          right: 0,
          why: 'A plumb line that touches both says they stack vertically. If your drawing puts the base off to one side, you know where the error is.',
        },
      },
      {
        solve: {
          title: 'From mug to bottle',
          prompt: 'You sight the mug as 3 units tall and the bottle as 7.5 units tall. You draw the mug 2 inches tall. How tall, in inches, should the bottle be on your page?',
          answer: 5,
          unit: 'inches',
          hints: [
            'Find what one unit is on your page: the mug is 3 units and 2 inches.',
            'One unit is 2 ÷ 3 of an inch. The bottle is 7.5 units, so multiply.',
          ],
          solution: 'One unit = 2 ÷ 3 = 0.667 inch. The bottle is 7.5 units, and 7.5 × 0.667 = 5 inches. Or: the bottle is 7.5 ÷ 3 = 2.5 times the mug, and 2.5 × 2 = 5.',
          after: 'Once you have one real measurement on the page, every other part is just a ratio.',
        },
      },
      { say: 'Say you sight a vase against its neighbor and the ratio is off by a third. Catch that now and you move a line. Catch it later and you redraw.' },
      { say: 'Now the habit that saves the most time: check early. Most proportion errors are made in the first five minutes, and shading over them hides them.' },
      {
        say: 'So after you block in the big shapes, stop. Run through a short list before you go on.',
        board: {
          title: 'The five-minute check',
          lines: [
            'Is the whole thing the right size on the page?',
            'Lengths: sight two or three pairs',
            'Angles: compare the main edges to vertical',
            'Plumb: do the big parts stack as they should?',
            'Fix now: draw the correction, then continue',
          ],
        },
      },
      {
        check: {
          ask: 'You are 40 minutes into a drawing and notice the head is too small. Why is that harder to fix than at minute five?',
          replies: [
            'Everything since has been built from the wrong size',
            'Pencil gets harder to erase over time',
            'Heads are always too small',
          ],
          right: 0,
          why: 'Every later line was placed against the first block-in. If it was off, so is everything else. Check early, while a fix costs only a few lines.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do a plumb line and an angle check work together to catch a mistake?',
          look: ['plumb', 'vertical', 'angle', 'lean', 'line up'],
          model: 'The angle check shows whether an edge leans the right amount. The plumb line shows what sits straight above or below what. If both agree with the real object, the shapes are placed right; if not, I know which part to move.',
        },
      },
      { pause: PAUSE },
      { say: 'Pilots, surgeons and draftspeople all run a checklist, because the check is faster than the mistake. A short list of your own works the same way.' },
      { say: 'Before shading, always check. A beautiful shaded drawing of the wrong proportions is still the wrong drawing.' },
    ],
    recap: [
      'Measure an angle by holding your pencil vertical or horizontal and copying the lean you see.',
      'A plumb line shows what sits straight above or below what; a level line does the same across.',
      'Once one length is fixed on the page, every other length is a ratio of it.',
      'Check proportion in the first five minutes. Shading over an error hides it, not fixes it.',
    ],
    words: [
      { term: 'plumb line', means: 'an imagined vertical line, like a thread with a weight, used to line things up' },
      { term: 'level line', means: 'a horizontal line used to compare heights across a subject' },
      { term: 'angle', means: 'how far an edge leans away from vertical or horizontal' },
      { term: 'alignment', means: 'parts lying along the same vertical or horizontal line' },
      { term: 'block-in', means: 'the first light drawing of the big shapes and sizes' },
    ],
    homework: {
      deed: 'Draw a chair or lamp with sighting, angle and plumb checks, and photograph both',
      how: '1. Choose a chair or a lamp and sit in one spot. 2. Block it in lightly for 10 minutes. 3. Sight two length ratios and two angles with your pencil, and write each one beside the drawing. 4. Use one plumb line to check that two parts are aligned. 5. Correct what is wrong. 6. Photograph the object and your drawing from the same spot and lay one over the other on your phone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'art101-7',
    title: 'Value practice: thumbnails, range and mistakes',
    minutes: 13,
    goals: [
      'Plan a drawing’s light and dark in a small thumbnail first',
      'Keep a full range of values, from white paper to a real dark',
      'Spot the common shading mistakes and fix them',
    ],
    steps: [
      {
        say: 'You learned how light falls on one egg. Today you use value across a whole drawing, which is where most people go wrong.',
        board: {
          title: 'ART 101 · Lesson 7: Value practice',
          lines: [
            'Plan values in a small thumbnail first',
            'Three values: light, middle, dark',
            'Use the whole range of the pencil',
            'Squint to check',
          ],
        },
      },
      { say: 'Here is a problem. If you shade as you go, you do not know how dark is too dark. You run out of room and the drawing ends up gray.' },
      { say: 'The professional fix is a thumbnail: a tiny drawing, about the size of a matchbook, done in three or four minutes, to plan the values first.' },
      {
        say: 'A thumbnail uses only three values: the white of the paper, one middle gray, and a dark. If it works small, it works large.',
        board: {
          title: 'The three-value thumbnail',
          lines: [
            'Draw a small box, about 2 by 3 inches',
            'Block in the main shapes, no details',
            'Light = paper. Middle = one gray. Dark = your darkest',
            'Where is the darkest dark? Put it with intent',
          ],
        },
      },
      {
        check: {
          ask: 'Your thumbnail looks flat and gray everywhere. What most likely went wrong?',
          replies: [
            'You used too many middle values and no real dark or light',
            'The thumbnail is too small',
            'You should have used a harder pencil for the dark',
          ],
          right: 0,
          why: 'Gray everywhere means the values sit too close together. A thumbnail forces you to choose a light, a middle and a dark, and the contrast makes the picture read.',
        },
      },
      { say: 'Professional illustrators do this daily. A thumbnail costs five minutes and saves an hour of a drawing that does not work.' },
      { say: 'Let’s try one at the still-life table. The lamp is on, and the apple and bowl cast clear shadows.' },
      {
        lab: {
          title: 'Squint at the still life',
          at: 0,
          intro: 'Come to the demonstration table. The lamp lights an apple and a bowl. We will find the three values by squinting.',
          steps: [
            {
              do: 'Squint until the details blur',
              see: 'The apple’s stem and the bowl’s rim fade. What is left is three big patches: the bright side, a middle tone, and a dark shadow shape on the table.',
            },
            {
              do: 'Find the lightest light and the darkest dark',
              ask: 'Where is the darkest dark in this still life?',
              replies: [
                'In the cast shadow right where the apple meets the table',
                'On the bright side of the bowl',
                'On the lit top of the apple',
              ],
              right: 0,
              why: 'Cast shadows are darkest where the object touches the surface and fade as they lengthen. That contact point is the darkest dark in most still lifes.',
            },
            {
              do: 'Sketch a three-value thumbnail',
              see: 'In three minutes you lay down the paper white for the light, one gray for the middle, and a dark shape for the shadow. The still life already looks solid.',
            },
            {
              do: 'Compare your thumbnail with the still life, squinting',
              see: 'They match. The shapes of your three values are almost the shapes of the real light and shadow. You have a plan for the big drawing.',
            },
          ],
          record: 'In your own words: what does squinting remove, and why is that useful for planning values?',
          after: 'Squint, then draw the three big patches. Details come later, when the structure is already right.',
        },
      },
      { say: 'Next: range. Every pencil has a lightest mark and a darkest mark. Beginners use only the middle of that range, because they are afraid to go dark.' },
      {
        say: 'Go dark on purpose. A true dark gives you room for every gray between it and the paper.',
        board: {
          title: 'Using the full range',
          lines: [
            'Reserve white for the highlight: do not shade it',
            'Put in your darkest dark early, so you can judge',
            'Compare each gray to your scale',
            'Soft grays between: blend last, not first',
          ],
        },
      },
      {
        say: 'Now the mistakes. The first is muddy shading: rubbing everything with a finger until it becomes one smooth gray with no edges.',
        board: {
          title: 'Common value mistakes',
          lines: [
            'Overblending: everything one smooth gray',
            'No dark: all values bunch in the middle',
            'Shading the highlight: nothing left for white',
            'Outlining the shadow: a hard line, not a shape',
            'Same dark everywhere: no sense of depth',
          ],
        },
      },
      { say: 'Fixes are simple. Keep some edges sharp and let others soften. Lift out highlights with a kneaded eraser. Make the darkest dark darker than you dare.' },
      {
        check: {
          ask: 'Your sphere has a highlight, but you smudged it gray while blending. How do you get it back?',
          replies: [
            'Press a kneaded eraser on the spot to lift the graphite',
            'Draw a white line over it with a pencil',
            'Shade the whole sphere darker so the spot looks lighter',
          ],
          right: 0,
          why: 'A kneaded eraser lifts graphite and brings the paper white back. A pencil cannot draw white, and making everything darker works only if you keep a real light.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how will you plan values the next time you start a drawing?',
          example: 'I will draw a small thumbnail with three values, find my darkest dark, and keep the paper white for the highlight.',
        },
      },
      { pause: PAUSE },
      { say: 'Try it on anything: a face, a street, a bowl of fruit. Three values in a matchbook-sized box will tell you if the picture can work.' },
      { say: 'Plan small, then work big. That habit is why professional drawings do not end up gray.' },
    ],
    recap: [
      'A thumbnail with three values (light, middle, dark) plans a drawing’s light before you commit.',
      'Squinting hides details and shows the big shapes of light and shadow.',
      'Use the full range of the pencil: a true dark and the paper’s white make every gray in between work.',
      'Avoid overblending, no dark, shaded highlights and hard outlines around shadows.',
    ],
    words: [
      { term: 'thumbnail', means: 'a very small, quick drawing used to plan a bigger one' },
      { term: 'value range', means: 'the span from the lightest to the darkest tone you use' },
      { term: 'squint', means: 'half-closing your eyes to blur detail and see big shapes' },
      { term: 'kneaded eraser', means: 'a soft, shapeable eraser that lifts graphite without rubbing' },
      { term: 'overblending', means: 'smudging tones until edges and contrast disappear' },
    ],
    homework: {
      deed: 'Draw three value thumbnails of one object, then one finished shaded drawing',
      how: '1. Set up a piece of fruit or a mug beside one lamp. 2. Draw three thumbnails about 2 by 3 inches, each with a different light direction, using only three values. 3. Pick the one you like best. 4. Draw the object at full size from that plan, 20 minutes, with a true dark and a clean highlight. 5. Squint at your drawing and the object and fix one value that is too close to its neighbor. Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'art101-8',
    title: 'Perspective practice: boxes, ellipses and checking',
    minutes: 13,
    goals: [
      'Build any object inside a perspective box',
      'Draw a cylinder with an ellipse that matches its eye level',
      'Check a perspective drawing against a photo',
    ],
    steps: [
      {
        say: 'You know what the horizon and vanishing points do. Today you use them to build real objects, not just boxes in a room.',
        board: {
          title: 'ART 101 · Lesson 8: Perspective practice',
          lines: [
            'Everything starts as a box',
            'Boxes hold cylinders, books, tables, houses',
            'Ellipses: round shapes in perspective',
            'Check against a photo',
          ],
        },
      },
      { say: 'Here is the trick that makes perspective easy: nearly everything fits inside a box. Draw the box first, in perspective, then carve the object out.' },
      { say: 'A book is a box. A table is a long box on four thin ones. A house is a box with a triangle on top. Even a car begins as a rough box.' },
      {
        say: 'Start with one corner of the box. Draw the near vertical edge. Then run edges from its top and bottom toward your vanishing point.',
        board: {
          title: 'Building a box',
          lines: [
            '1. Horizon line, then a vanishing point on it',
            '2. Near vertical edge: the box’s closest corner',
            '3. Edges from its top and bottom to the point',
            '4. Close the box with a far vertical edge',
            '5. Carve the real object out of the box',
          ],
        },
      },
      {
        check: {
          ask: 'You draw a box in one-point perspective. Its top edges go toward the vanishing point, but the bottom edges stay perfectly level. What is wrong?',
          replies: [
            'The bottom edges must also go toward the vanishing point',
            'Nothing: bottom edges never move',
            'The vanishing point should be below the box',
          ],
          right: 0,
          why: 'All edges that recede from you, top and bottom alike, run toward the vanishing point. Only the vertical edges and the edges parallel to the picture stay unchanged.',
        },
      },
      { say: 'Round things are harder. A mug seen from the side looks fine, but from above its top is not a circle. It is an ellipse.' },
      { say: 'The trap is how people draw an ellipse: a pointed oval, like a lemon. A true ellipse has smooth, rounded ends and is symmetrical both ways.' },
      {
        say: 'The ellipse changes with your eye level. Look straight down on a cup and its top is nearly a circle. Look from the side and it flattens to a line.',
        board: {
          title: 'Ellipses and eye level',
          lines: [
            'Eye level near the top: the ellipse is thin',
            'Eye well above: the ellipse is wide, almost round',
            'Rounded ends: never pointed like a lemon',
            'Lower ellipse is a little rounder than the top one',
          ],
        },
      },
      {
        check: {
          ask: 'You stand above a glass and draw the rim as a thin flat ellipse. A friend says it looks wrong. What is the likely problem?',
          replies: [
            'From above, the rim should be a wider, rounder ellipse',
            'The rim should be a perfect circle from every angle',
            'The ellipse should have pointed ends',
          ],
          right: 0,
          why: 'The more you look down on a round rim, the more open the ellipse. A thin ellipse belongs to an eye level near the rim. A perfect circle appears only when looking straight down.',
        },
      },
      {
        lab: {
          title: 'The glass pane check',
          at: 0,
          intro: 'Come to the demonstration table. A glass pane stands before the still life. We will trace its edges and check our perspective.',
          steps: [
            {
              do: 'Close one eye and trace the box of the table on the glass',
              see: 'With a marker you draw the table’s top edges on the pane. The lines run toward one point beyond the table, just as the rules say.',
            },
            {
              do: 'Extend the traced edges until they meet',
              ask: 'Where do the extended lines meet?',
              replies: [
                'At a vanishing point on the horizon line',
                'At the center of the glass',
                'They never meet, because they are parallel',
              ],
              right: 0,
              why: 'Parallel edges that go away from you appear to meet at a vanishing point on the horizon. Real parallel lines never touch; in perspective they seem to converge.',
            },
            {
              do: 'Trace the glass’s round base as an ellipse',
              see: 'Your eye level is a little above the glass, so both are gentle ovals. The rim ellipse is the larger, and the base ellipse is a little rounder.',
            },
            {
              do: 'Compare your tracing with your own earlier sketch',
              see: 'Your sketch from last time has the horizon too high and the ellipse too thin. The glass shows exactly where.',
            },
          ],
          record: 'In your own words: what does tracing on glass show that a quick sketch hides?',
          after: 'The glass pane is a truth machine. Artists used it long ago, and a phone camera does the same job today.',
        },
      },
      { say: 'Drawings in perspective fail in predictable ways: a horizon that wanders, lines that miss their point, ellipses that are too thin or too round.' },
      { say: 'The last skill is checking. A photograph is a perspective drawing made by a lens, so it is a good judge of yours.' },
      {
        say: 'Take a photo from the same spot as your drawing. Hold the drawing up beside it, or put a clear sheet over the phone and trace its main lines.',
        board: {
          title: 'Checking against a photo',
          lines: [
            'Photograph from exactly where you drew',
            'Mark the horizon in both: same height?',
            'Do the receding edges aim at the same point?',
            'Compare the ellipses: same openness?',
            'Fix one thing, not everything at once',
          ],
        },
      },
      {
        solve: {
          title: 'Is the drawing too small?',
          prompt: 'You print your photo to fill the same size of page as your drawing. In the photo, a door is 5.0 inches tall. In your drawing, the same door is 4.0 inches tall. By what percent of the photo’s height is the drawing too short?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Find the difference: 5.0 − 4.0.',
            'Divide that difference by the photo’s height, 5.0, and make it a percent.',
          ],
          solution: 'The difference is 1.0 inch. 1.0 ÷ 5.0 = 0.2, which is 20 percent. Your door is 20 percent too short, so the whole scene may be scaled small.',
          after: 'A single measured number tells you whether the problem is your scale or just one line.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it easier to draw a box first and then carve out an object?',
          look: ['box', 'vanishing', 'perspective', 'edges', 'simple'],
          model: 'A box is the easiest form to get right in perspective, because all its edges follow the vanishing points. Once the box is correct, the object inside it inherits correct perspective as I carve it out.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep your checking photos. Over a term they show, in plain pictures, your horizon getting steadier and your ellipses rounder.' },
      { say: 'You now have a method for any object: box, carve, check with a photo. That ends Unit 2. Next, how artists use these skills for work.' },
    ],
    recap: [
      'Nearly any object begins as a box. Get the box right in perspective, then carve the object out of it.',
      'A round rim is an ellipse, not a pointed oval, and it opens up the more you look down on it.',
      'A photograph taken from your spot is a fair judge of your perspective: compare horizon, vanishing points and ellipses.',
      'A measured ratio between photo and drawing tells you whether you drew too small or just one line wrong.',
    ],
    words: [
      { term: 'ellipse', means: 'the smooth oval that a circle becomes when seen at an angle' },
      { term: 'eye level', means: 'the height of your eyes, which is also where the horizon line sits' },
      { term: 'box method', means: 'building an object by first drawing a perspective box around it' },
      { term: 'convergence', means: 'receding parallel lines appearing to meet at a vanishing point' },
      { term: 'scale', means: 'how large a drawing is compared with the real thing' },
    ],
    homework: {
      deed: 'Draw a table scene in perspective with boxes and ellipses, checked by photo',
      how: '1. Sit at a table with a book, a mug and a bowl. 2. Mark your horizon line first. 3. Build the book and the table edge as boxes, and draw the mug and bowl rims as ellipses. 4. Photograph the scene from the exact seat you drew from. 5. On your phone, draw a line along the table’s receding edges and see if they meet near your drawn vanishing point. 6. Fix one error and write what it was beside the drawing.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'art101-9',
    title: 'On the job: sketching a room for a client',
    minutes: 13,
    goals: [
      'Measure a room and draw it as a scaled plan with dimensions',
      'Photograph and sketch a space the way designers and contractors do',
      'Send the client a short, clear note with the sketch',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Drawing is not only for galleries. People are paid every day for sketches that help someone decide, build or buy.',
        board: {
          title: 'ART 101 · Lesson 9: Sketching a room',
          lines: [
            'The job: a client wants a room changed',
            'Measure, sketch, photograph',
            'A plan is a drawing from above, to scale',
            'Send it back with a clear note',
          ],
        },
      },
      { say: 'Here is a real case. A client, Mrs. Ortiz, wants a desk and shelves in her small home office. Her contractor needs to know what fits.' },
      { say: 'You are the one who visits. You bring a tape measure, graph paper, a pencil and your phone. That is the whole kit, and it is what designers carry.' },
      { say: 'First, ask permission before you photograph anything in someone’s home. It is her space and her privacy, and a polite question builds trust.' },
      {
        say: 'Then sketch the room freehand, from above, before you measure anything. Do not worry about scale yet. You are making a map to write numbers on.',
        board: {
          title: 'A site sketch, step by step',
          lines: [
            '1. Walk the room and sketch its outline from above',
            '2. Mark doors, windows, outlets, heating vents',
            '3. Measure wall to wall; write each number on the sketch',
            '4. Note the ceiling height and window sills',
            '5. Photograph each wall, with the tape in view',
          ],
        },
      },
      {
        check: {
          ask: 'You sketch the room, then measure. You find the sketch looks too long. What do you do?',
          replies: [
            'Redraw the sketch to look like the measurements',
            'Leave it: the numbers matter, not how the sketch looks',
            'Change the measurements to match the sketch',
          ],
          right: 1,
          why: 'A site sketch is a map for numbers, not a picture. The measurements are the record. Never change a measurement to make the sketch look better.',
        },
      },
      { say: 'Measure the same wall twice. Rooms are rarely square, and a wall measured at the floor may differ from one at head height.' },
      {
        lab: {
          title: 'A site sketch of a model room',
          at: 0,
          intro: 'Come to the demonstration table. A small model of Mrs. Ortiz’s office stands here, with a tape measure laid beside it.',
          steps: [
            {
              do: 'Sketch the room’s outline from above',
              see: 'You draw a rough rectangle with one corner cut off, because the real room has a closet there. You mark the door on the south wall and the window on the east.',
            },
            {
              do: 'Measure the north wall and write it down',
              ask: 'The north wall reads 11 feet 6 inches. Where do you write it?',
              replies: [
                'Along the north wall on the sketch, as 11′ 6″',
                'In a list on a separate page with no drawing',
                'Inside the room as a title',
              ],
              right: 0,
              why: 'A number written along its wall can never be mistaken for another. A separate list invites mix-ups, especially a day later.',
            },
            {
              do: 'Measure the window’s width and height from the floor',
              see: 'The window is 36 inches wide and its sill sits 30 inches off the floor. You write both next to it. A desk under it could be no taller than the sill.',
            },
            {
              do: 'Photograph the wall where the desk may go',
              see: 'The photo shows the wall, the outlet and the tape reaching from the corner to the window. The tape makes the photo a measurement, not only a picture.',
            },
          ],
          record: 'In your own words: why do you photograph with the tape measure in view?',
          after: 'A sketch with numbers and a photo with a ruler can be used by someone who has never seen the room.',
        },
      },
      { say: 'Next, turn the sketch into a plan. A plan is a drawing from above, scaled so that a small length on paper stands for a real length.' },
      { say: 'A common U.S. scale for a room plan is a quarter inch on paper for one foot in the room. People write it as one-quarter inch equals one foot.' },
      {
        say: 'Graph paper makes this easy. If each square is a quarter inch, each square is one foot, and you just count squares.',
        board: {
          title: 'Drawing the plan to scale',
          lines: [
            'Common scale: 1/4 inch on paper = 1 foot',
            'Graph paper at 1/4 inch: one square is one foot',
            'Draw walls, then doors, windows and furniture',
            'Write the scale and the date on the sheet',
            'Add dimensions along each wall',
          ],
        },
      },
      {
        solve: {
          title: 'Drawing a wall to scale',
          prompt: 'At a scale of 1/4 inch = 1 foot, how long, in inches, should you draw a wall that is 14 feet long?',
          answer: 3.5,
          unit: 'inches',
          hints: [
            'Each foot of real wall is a quarter of an inch on paper.',
            'Multiply 14 by 0.25.',
          ],
          solution: 'Each foot is 1/4 inch, or 0.25 inch. 14 × 0.25 = 3.5 inches. A wall of 14 feet is 3.5 inches on the plan, or 14 squares on quarter-inch graph paper.',
          after: 'Scale lets one small sheet carry a whole room. Always write the scale on it.',
        },
      },
      {
        check: {
          ask: 'The contractor will cut shelves from your plan. Which note matters most on the sheet?',
          replies: [
            'The artist’s name in large letters',
            'The scale, the date and the measured dimensions',
            'A decorative border',
          ],
          right: 1,
          why: 'Anyone building from a drawing needs the scale, the date, so they know it is current, and the dimensions. Style is extra, and accuracy is the job.',
        },
      },
      { say: 'Ethics for this kind of work: say what you measured and what you did not. If a wall is hidden behind a bookcase, write “not measured”.' },
      { say: 'Do not guess about anything structural. Whether a wall carries weight, or where a pipe runs, is for a licensed contractor or engineer to decide.' },
      {
        say: 'Finally, the note back to the client. It is short, and it puts what she needs in the first lines.',
        board: {
          title: 'The note to the client',
          lines: [
            'Line 1: what is attached',
            'Line 2: the main finding (it fits, or it does not)',
            'Line 3: anything you could not measure',
            'Line 4: what you need from her, and by when',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: what are three things you would bring or do on a site visit, and why?',
          example: 'A tape measure, so I record real numbers; graph paper, so I can scale it; and permission to photograph, because it is her home.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Not every artist works in a studio. Many draw with a tape measure in their hand, and that is a real, useful skill.' },
    ],
    recap: [
      'A site sketch is a freehand map of the room with measured numbers written beside each wall.',
      'A plan is a drawing from above at a scale. For rooms in the U.S., 1/4 inch on paper stands for 1 foot.',
      'Ask permission to photograph, put the tape in the photo, and say what you did not measure.',
      'Send the client a short note: what is attached, what it shows, what is missing and what you need.',
    ],
    words: [
      { term: 'site sketch', means: 'a quick drawing of a real place, with measurements written on it' },
      { term: 'plan', means: 'a drawing of a space as seen from above, drawn to scale' },
      { term: 'scale', means: 'the fixed ratio between a length on paper and the real length' },
      { term: 'dimension', means: 'a measured length written on a drawing' },
      { term: 'elevation', means: 'a drawing of a wall as seen from the front, not from above' },
    ],
    homework: {
      deed: 'Measure one room in your home and draw its plan at 1/4 inch = 1 foot',
      how: '1. Choose a bedroom, kitchen or study in your own home. 2. Sketch its outline freehand, from above, marking doors, windows and outlets. 3. Measure each wall with a tape measure, twice, and write each number on the sketch. 4. Redraw it to scale on graph paper at 1/4 inch = 1 foot, adding the scale and the date. 5. Write a four-line note to a pretend client: what is attached, what it shows, what you could not measure, and what you need. Photograph the plan and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'art101-10',
    title: 'On the job: thumbnails and roughs for a design brief',
    minutes: 13,
    goals: [
      'Turn a written brief into six quick thumbnails',
      'Choose two options and refine them into roughs',
      'Hand the roughs to a client in a clear, short email',
    ],
    steps: [
      {
        say: 'Today the job is design. Someone has a poster, a logo or a storyboard to make, and they need to see ideas before anyone spends days on one.',
        board: {
          title: 'ART 101 · Lesson 10: Thumbnails and roughs',
          lines: [
            'A client brief says what is needed',
            'Thumbnails: many tiny ideas, fast',
            'Roughs: the best two, drawn larger',
            'A short note sends them to the client',
          ],
        },
      },
      { say: 'Here is a real case. A neighborhood bakery wants a poster for its Saturday bread sale. The owner emails you a brief of five lines.' },
      {
        say: 'A brief tells you what the work is for. Read it for four things before you draw a line.',
        board: {
          title: 'Reading a brief',
          lines: [
            'What is it? A poster, 11 by 17 inches',
            'Who is it for? People walking past',
            'What must it say? Name, date, time, one picture',
            'What are the limits? Black ink only, a small budget',
          ],
        },
      },
      { say: 'If the brief is vague, ask. A good question before you start is worth hours. “Must I use a logo?” and “Where will it hang?” are the usual ones.' },
      { say: 'Now thumbnails. These are the small drawings you made in Lesson 7, and in design they are the main tool. You draw six, not one.' },
      { say: 'Why six? Your first idea is usually the one everyone has. By the fifth or sixth you start to find ideas that are really yours.' },
      {
        say: 'Keep each thumbnail small, about two by three inches, in the poster’s proportions. Spend two minutes on each, and write no words in them yet.',
        board: {
          title: 'Six thumbnails in twelve minutes',
          lines: [
            'Draw six boxes, same shape as the final poster',
            'Two minutes each: block shapes, not details',
            'Put the picture and the title in a different place each time',
            'Use three values so it reads from far away',
            'Do not erase or judge until all six are done',
          ],
        },
      },
      {
        check: {
          ask: 'You draw your first thumbnail and love it, so you stop. What did you give up?',
          replies: [
            'The chance to find a better idea after the obvious one',
            'Nothing: one good idea is all you need',
            'The right to charge the client',
          ],
          right: 0,
          why: 'The first idea is usually the common one. Drawing five more costs ten minutes and often turns up something stronger, or shows you the first was best.',
        },
      },
      { say: 'Next, choose. Put the six on a table and squint. Which two read best from across the room? Which has a clear focal point?' },
      { say: 'Pick two that are truly different, not two versions of one idea. A client who is shown two cousins has only one real choice.' },
      { say: 'Then draw each larger: a rough. It is neat enough to judge, but loose enough that nobody will feel bad asking for changes.' },
      {
        check: {
          ask: 'You are showing two roughs. Which pair gives the client the most useful choice?',
          replies: [
            'The same loaf in two shades of gray',
            'One with a big loaf photo-style, one with a bold word design',
            'Two nearly identical layouts, one with a slightly bigger title',
          ],
          right: 1,
          why: 'Different directions let a client react to real differences. Near-copies waste a round and hide what they would actually prefer.',
        },
      },
      { say: 'A word on sources. Use a reference photo only if it is yours or licensed for that use. Never copy another artist’s poster, even loosely.' },
      {
        say: 'And tell the client how much feedback is included. Two rounds of changes is common. Say so early, in writing, so a third round is a fair conversation.',
        board: {
          title: 'Handing over the roughs',
          lines: [
            'Subject line: the project and what is attached',
            'Say what each option is in one sentence',
            'Say which you recommend, and why',
            'State the next step and the date you need an answer',
            'Attach clear scans or photos of both roughs',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff email',
          kind: 'write',
          prompt: 'Write the email to the bakery owner, in 60 to 130 words. Attach two roughs: Option A is a big loaf picture, Option B is a bold word design. Recommend one, and ask for her choice by Thursday.',
          starter: 'Hi, here are some ideas for the poster. Let me know what you think.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'Mentions Option A', uses: 'option a', flags: 'i' },
            { name: 'Mentions Option B', uses: 'option b', flags: 'i' },
            { name: 'Gives a recommendation', uses: '\\b(recommend|suggest|prefer)\\b', flags: 'i' },
            { name: 'Asks for an answer by Thursday', uses: 'thursday', flags: 'i' },
            { name: 'Mentions the attachment', uses: '\\b(attach|attached|attachment)\\w*', flags: 'i' },
          ],
          hints: [
            'Open with what is attached: two rough ideas for the Saturday bread sale poster.',
            'Describe each option in one sentence, then say which you recommend and why, and end by asking for her choice by Thursday.',
          ],
          solution: 'Hello Maria, I have attached two rough ideas for the Saturday bread sale poster. Option A is a large picture of a loaf with a small title. Option B is bold lettering that reads from across the street, with a tiny loaf. I recommend Option B, because people will pass the window quickly and the words will be seen first. Could you tell me your choice by Thursday? I will then draw it at full size and send you a final version for approval. Thank you, Sam',
          review: 'Look for a clear first line about what is attached, one sentence per option, a stated recommendation with a reason, and a specific day for the answer.',
          after: 'That email respects her time. She knows what she has, what you suggest and what to do next.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why draw six thumbnails and then pick two, instead of working up the first idea?',
          look: ['idea', 'better', 'options', 'choice', 'different'],
          model: 'The first idea is usually the obvious one. Drawing more shows better ones, and picking two really different options gives the client a real choice and saves a round of changes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'This is how real design work begins: a brief, many small ideas, two good options, and a short, clear email.' },
    ],
    recap: [
      'Read a brief for what it is, who it is for, what it must say and what the limits are.',
      'Draw six quick thumbnails at the final proportions before developing any one idea.',
      'Show two truly different roughs, not two versions of one idea, and say which you recommend.',
      'Use only images you own or may use, and state in writing how many rounds of changes are included.',
    ],
    words: [
      { term: 'brief', means: 'a short written description of what a client needs and the limits of the job' },
      { term: 'thumbnail', means: 'a tiny quick drawing of an idea, used to explore many options' },
      { term: 'rough', means: 'a larger, loose drawing of a chosen idea, good enough to judge' },
      { term: 'focal point', means: 'the spot where the viewer’s eye is led first' },
      { term: 'round of changes', means: 'one cycle of the client giving feedback and the artist revising' },
    ],
    homework: {
      deed: 'Make six thumbnails and two roughs for a poster brief, and write the email',
      how: '1. Pick a real small thing you would like a poster for: a bake sale, a club meeting, a garage sale. 2. Write a five-line brief for it: what, who, what it says, limits. 3. Draw six thumbnails in boxes the same shape as an 11 by 17 inch poster, two minutes each. 4. Choose two different ones and redraw each larger as a rough. 5. Write the handoff email to a pretend client (60 to 130 words) with a recommendation and a deadline. Photograph the thumbnails, roughs and email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'art101-11',
    title: 'On the job: labeled sketches for science and medicine',
    minutes: 13,
    goals: [
      'Make a labeled observational sketch with a title, date and scale',
      'Draw what is there instead of what you expect to see',
      'Follow privacy and consent rules when sketching in a real workplace',
    ],
    steps: [
      {
        say: 'Today the job is observation. Scientists, nurses, engineers and field workers sketch what they see so that someone else can understand it later.',
        board: {
          title: 'ART 101 · Lesson 11: Labeled sketches',
          lines: [
            'A sketch as a record, not a picture',
            'Title, date, place, scale',
            'Draw what is there, not what you expect',
            'Ask permission; protect privacy',
          ],
        },
      },
      { say: 'A biologist walks a creek and sketches a beetle. A civil engineer sketches a crack in a wall. An archaeologist draws a pot as it lies in the soil.' },
      { say: 'Why not just take a photo? Photos help, but a sketch lets you choose. You show the parts that matter and leave out glare and clutter.' },
      {
        say: 'A good field sketch is a document. It carries enough that a stranger could use it a year from now.',
        board: {
          title: 'What goes on a field sketch',
          lines: [
            'Title: what the subject is',
            'Date, time and place',
            'Scale: a bar, or "actual size" or "2× life size"',
            'Labels: short words with a line to the part',
            'Your name or initials',
          ],
        },
      },
      {
        check: {
          ask: 'You sketch a leaf and write only “leaf” on the page. What is missing that a scientist would want?',
          replies: [
            'The date, place and a scale, so someone else can use it',
            'A decorative frame',
            'A shaded background',
          ],
          right: 0,
          why: 'A record without date, place and scale cannot be checked or compared. Looks do not matter as much as the facts around the drawing.',
        },
      },
      { say: 'The hardest rule: draw what is there. Your brain wants a perfect, symmetrical leaf. A real leaf has one lobe bigger, a torn edge and a bug hole.' },
      { say: 'The lens helps too. A cheap hand lens costs a few dollars and shows veins, hairs and joints your eye slides past.' },
      { say: 'Those flaws are data. A student who draws a neat leaf has discarded the evidence. A student who draws the torn edge has kept it.' },
      {
        lab: {
          title: 'Labeled specimen sketch',
          at: 0,
          intro: 'Come to the demonstration table. A leaf, a ruler and a hand lens sit on a sheet of white paper. Let’s make a record of it.',
          steps: [
            {
              do: 'Measure the leaf with the ruler',
              see: 'The leaf is 9 centimeters long and 5 centimeters wide at its widest point. You write both on the page before drawing anything.',
            },
            {
              do: 'Draw the outline at actual size',
              see: 'Using sighting, you draw the leaf as one slow contour. One side bulges more than the other, and a notch near the tip is bitten out.',
            },
            {
              do: 'Add the veins and look through the lens',
              ask: 'Under the lens the veins branch in a net, not in parallel lines. What do you draw?',
              replies: [
                'A net of branching veins, as you see it',
                'Parallel lines, like a blade of grass',
                'No veins, to keep it simple',
              ],
              right: 0,
              why: 'Draw what is in front of you. Net-like veins and parallel veins are real, different features, and recording the wrong one makes the sketch useless.',
            },
            {
              do: 'Label three parts and add a scale bar',
              see: 'You label the tip, the notch and the stem, each with a short word and a thin line. A 2 cm bar below shows the size. Your name and the date go in the corner.',
            },
          ],
          record: 'In your own words: what did the lens show you that you missed with your eyes alone?',
          after: 'That sketch can be checked against the real leaf by anyone. That is what makes it a record.',
        },
      },
      {
        say: 'Sometimes a sketch must be enlarged. Insects and cells are smaller than a pencil mark. The scale tells the reader how much you magnified.',
        board: {
          title: 'Magnification and scale',
          lines: [
            'Actual size: written “1×”',
            'Twice life size: “2×”; half: “0.5×”',
            'Drawn length ÷ real length = magnification',
            'A scale bar stays true if the page is copied',
          ],
        },
      },
      {
        solve: {
          title: 'How big to draw the beetle',
          prompt: 'A beetle is 3 centimeters long. You want to draw it at 4× life size. How long, in centimeters, is the drawing?',
          answer: 12,
          unit: 'centimeters',
          hints: [
            '4× means four times as long as real.',
            'Multiply 3 by 4.',
          ],
          solution: 'Drawn length = real length × magnification = 3 cm × 4 = 12 cm. Write “4×” on the page so the reader can work backward to the real size.',
          after: 'A number like 4× lets anyone recover the true size from your drawing.',
        },
      },
      { say: 'One more thing: consent and privacy. If you ever sketch in a clinic, a school or someone’s home, the people there did not agree to be drawn.' },
      { say: 'Ask first, and follow the place’s rules. In U.S. health care, patient information is protected by law, so students sketch only what is allowed.' },
      {
        check: {
          ask: 'During a visit to a clinic you want to sketch a patient’s hand. What should you do first?',
          replies: [
            'Sketch quickly before anyone notices',
            'Ask your supervisor and the patient, and follow the clinic’s privacy rules',
            'Take a photo as well, in case the sketch is bad',
          ],
          right: 1,
          why: 'People have a right to say no, and health information is protected. Permission comes first, and anything you cannot ask about, you do not draw.',
        },
      },
      {
        say: 'Last, who reads your sketch. Write for the next person. A hand-off might be a lab notebook, an email to a supervisor, or a photo posted to a team.',
        board: {
          title: 'Passing the sketch on',
          lines: [
            'Photograph it flat, in good light, with the page square',
            'Name the file: date_subject_initials',
            'Say in one line what the sketch shows',
            'Keep the original in a notebook',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: how is a sketch used as a record different from a sketch made to look nice?',
          example: 'A record keeps real flaws, includes date, place and scale, and could be used by a stranger. A nice picture can be tidied up and leave things out.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A drawing that tells the truth, with a scale and a date, is worth far more at work than a pretty one.' },
    ],
    recap: [
      'A field sketch is a record: title, date, place, scale, labels and your initials.',
      'Draw what is actually there. Flaws and oddities are data, not mistakes to tidy.',
      'Magnification is drawn length divided by real length. Write it on the page, with a scale bar.',
      'Ask permission and follow privacy rules in any workplace. Never sketch people who have not agreed.',
    ],
    words: [
      { term: 'field sketch', means: 'a quick drawing made on the spot as a record of what was observed' },
      { term: 'label', means: 'a short word with a thin line pointing to a part of a drawing' },
      { term: 'scale bar', means: 'a drawn line of known length that shows size even after copying' },
      { term: 'magnification', means: 'how many times larger the drawing is than the real object' },
      { term: 'consent', means: 'a person’s agreement, given freely, to be drawn or photographed' },
    ],
    homework: {
      deed: 'Make a labeled field sketch of a plant, tool or insect, with a scale bar',
      how: '1. Choose one small natural object (a leaf, seed, shell) or tool you own. 2. Measure it with a ruler and write the size on the page. 3. Draw it as a slow contour at actual size or at a stated magnification. 4. Label three parts with short words and thin lines. 5. Add a title, date, place, scale bar and your initials. 6. Photograph it flat in good light and name the file date_subject_initials.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'art101-12',
    title: 'On the job: quotes, rights and delivering drawings',
    minutes: 13,
    goals: [
      'Write a quote that states what is included and what costs extra',
      'Explain who owns a drawing and what a client may do with it',
      'Scan or photograph a drawing and deliver a clean file',
    ],
    steps: [
      {
        say: 'You can draw. Today is the business end: how people who draw for pay agree on the work, protect it and send it off properly.',
        board: {
          title: 'ART 101 · Lesson 12: Quotes, rights, delivery',
          lines: [
            'A quote: what, how much, how many changes',
            'Rights: who owns the drawing',
            'Delivery: a clean file at the right size',
            'Get it in writing',
          ],
        },
      },
      { say: 'Say a friend asks for a drawing of her shop for her website. You say yes. Now what? If you only say “sure”, there is no price, deadline or limit.' },
      {
        say: 'A short written quote fixes that. It can be an email. Five things should be in it.',
        board: {
          title: 'What a quote says',
          lines: [
            'The work: subject, size, number of drawings',
            'The price, and what it includes',
            'Rounds of changes included, and the price of extra ones',
            'The deadline',
            'How and when you are paid',
          ],
        },
      },
      { say: 'Pricing is the hard part. A fair way to start is hours times an hourly rate, plus materials. Time the work honestly, and add time for changes.' },
      {
        solve: {
          title: 'Price with extra rounds',
          prompt: 'Your quote is a flat $240, with two rounds of changes included. Each extra round costs $40. The client wants four rounds in all. What is the total, in dollars?',
          answer: 320,
          unit: 'dollars',
          hints: [
            'Two of the four rounds are already included in $240.',
            'That leaves two extra rounds at $40 each. Add them to $240.',
          ],
          solution: 'Four rounds minus the two included leaves 2 extra rounds. 2 × $40 = $80. $240 + $80 = $320.',
          after: 'Putting the price of an extra round in writing keeps the work fair for both of you.',
        },
      },
      {
        check: {
          ask: 'A client keeps asking for “just one more change” after your two included rounds. What protects you best?',
          replies: [
            'A quote that stated two rounds and the price of extra ones',
            'Saying nothing and doing the work',
            'Raising the price after the work is done',
          ],
          right: 0,
          why: 'A written limit makes a fair conversation possible. Without it, you either work for free or argue about what was promised.',
        },
      },
      { say: 'Next, rights. In the U.S., the maker owns the copyright from the moment a drawing exists. Work done as an employee usually belongs to the employer.' },
      { say: 'That means a client who pays you does not automatically own the drawing. What they get is what you agree: a license to use it, or a full transfer.' },
      {
        say: 'Say it plainly in the quote: “She may use the drawing on her website and flyers. I keep the copyright and may show it in my portfolio.”',
        board: {
          title: 'Rights, in plain words',
          lines: [
            'Copyright starts with the maker, with no form needed',
            'A license lets the client use it in stated ways',
            'A transfer gives up ownership, and is usually priced higher',
            'Say whether you may show it in your portfolio',
            'For a big contract, ask a lawyer: check your state',
          ],
        },
      },
      {
        check: {
          ask: 'A client says, “I paid you, so I own it, right?” and the quote says nothing about rights. What is the best answer?',
          replies: [
            'Yes: payment always transfers copyright',
            'Say what use was agreed, and write it in the quote or an email',
            'Refuse to discuss it',
          ],
          right: 1,
          why: 'Rights come from what you agree, in writing. Without that, both sides guess, and guesses cause disputes. For a big job, get advice from a lawyer.',
        },
      },
      { say: 'Respect other people’s rights too. Do not copy a photograph or another artist’s drawing and sell it. Draw from your own photos or licensed images.' },
      {
        say: 'Now delivery. Paper has to become a file. Scanning is best. A phone photo in even daylight, with the page flat and square, is a good second.',
        board: {
          title: 'Making a clean file',
          lines: [
            'Scan at 300 dpi for print; 150 is fine for screens',
            'No scanner? Photograph flat, in daylight, no shadow',
            'Crop to the page edge; fix tilt and brightness',
            'Save as PNG or JPEG; PDF for several pages',
            'Name it: lastname_project_v1.png',
          ],
        },
      },
      {
        solve: {
          title: 'Pixels for a scan',
          prompt: 'You scan a drawing that is 8 inches wide at 300 dpi (dots per inch). How many pixels wide is the file?',
          answer: 2400,
          unit: 'pixels',
          hints: [
            'Dpi means pixels for every inch of the drawing.',
            'Multiply 8 inches by 300.',
          ],
          solution: 'Width in pixels = inches × dpi = 8 × 300 = 2,400 pixels. A printer will have enough detail to make a clear print at that size.',
          after: 'Resolution is just a multiplication. More dots per inch means more detail, and a bigger file.',
        },
      },
      { say: 'Do not edit the look of your drawing to flatter it. Fix tilt and brightness only. Changing the lines is a new drawing, not a scan.' },
      { say: 'Keep your original and send a copy. Number the versions, so “v2” is never confused with “final”. Clients will thank you for a clear name.' },
      {
        explain: {
          ask: 'In your own words: why should the price of extra changes and the rights be written down before you start?',
          look: ['written', 'agree', 'rights', 'changes', 'fair'],
          model: 'If both are written before the work starts, nobody has to guess. The client knows the limits and the price, and I know what use I allowed, so there is no argument later about what was promised.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A quote, a rights line and a clean file are not extras. They are what makes the work professional, and they take ten minutes.' },
    ],
    recap: [
      'A quote states the work, the price, the rounds of changes included, the deadline and how you are paid.',
      'In the U.S. the maker owns the copyright automatically. A client gets only the use you agree to, in writing.',
      'Draw from your own or properly licensed images, never from another artist’s work.',
      'Deliver a clean file: scan at 300 dpi for print, name it clearly and number its versions.',
    ],
    words: [
      { term: 'quote', means: 'a written statement of the work, the price and the terms before work begins' },
      { term: 'copyright', means: 'the legal right of the maker to control copies and uses of a work' },
      { term: 'license', means: 'permission to use a work in stated ways, without owning it' },
      { term: 'dpi', means: 'dots per inch: how many pixels a scan makes for each inch of the page' },
      { term: 'version', means: 'one numbered state of a file, such as v1 or v2' },
    ],
    homework: {
      deed: 'Write a quote for a small drawing job and make a clean scan of a drawing',
      how: '1. Imagine a small job: one drawing of a friend’s shop, pet or house. 2. Write a quote of five lines: the work, the price, rounds of changes included and the price of extra ones, the deadline, and how you are paid. 3. Add one line saying what use the client may make of the drawing and that you may show it in your portfolio. 4. Scan one of your drawings at 300 dpi, or photograph it flat in daylight. 5. Crop it and name the file lastname_project_v1. Keep the quote and the file.',
      link: 'https://www.copyright.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'art101-13',
    title: 'Your project: plan a finished drawing of one corner',
    minutes: 13,
    goals: [
      'Choose a subject you can reach again and again, in your own home',
      'Write a short plan with a goal, a schedule and a finish line',
      'Make three thumbnails and pick the one to carry through',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you will make one real piece of work, from plan to finished sheet, and it is yours to keep.',
        board: {
          title: 'ART 101 · Lesson 13: Plan the project',
          lines: [
            'The project: one corner of your home, drawn well',
            'Lesson 13 plan · 14 draw · 15 check · 16 finish',
            'A plan has a goal, a schedule, a finish line',
            'Three thumbnails, one choice',
          ],
        },
      },
      { say: 'The project in one sentence: draw one corner of your own home, from thumbnail to finished drawing, and show the whole process on one sheet.' },
      { say: 'Why a corner of your home? You can sit in front of it again and again, at the same hour, in the same light. That matters more than you think.' },
      { say: 'A good corner has two or three objects of different sizes, a bit of wall or window, and a place where light falls. A chair by a window is perfect.' },
      {
        say: 'Choose with a short test. If your corner passes all four, you have a good subject.',
        board: {
          title: 'Is it a good subject?',
          lines: [
            'Can I sit and look at it for 40 minutes?',
            'Does it hold still, and can I come back to it?',
            'Does it have a clear light and dark?',
            'Does it have something near and something far?',
          ],
        },
      },
      {
        check: {
          ask: 'You want to draw your dog asleep on the sofa. Why might that be a poor choice for this project?',
          replies: [
            'The dog is not a corner of the house',
            'A dog moves, so you cannot return to the same pose',
            'Dogs have no shadows',
          ],
          right: 1,
          why: 'This project needs a subject that holds still across four sittings. Still life and furniture do. A living thing is good for quick sketches, not for a long study.',
        },
      },
      {
        say: 'Now the goal. Write it in one line you could check. “Draw well” cannot be checked. “A finished 9 by 12 inch drawing with a full range of value” can.',
        board: {
          title: 'A goal you can check',
          lines: [
            'Not checkable: “get better at drawing”',
            'Checkable: size, subject, one skill, a date',
            '“A 9 × 12 drawing of my chair, full value range”',
            'Test: could a friend tell if you did it?',
          ],
        },
      },
      {
        check: {
          ask: 'Which project goal can you actually check at the end?',
          replies: [
            'Draw as well as I can',
            'Become a better artist',
            'Finish a 9 by 12 inch value drawing of my chair by Sunday',
          ],
          right: 2,
          why: 'A checkable goal names the work, the size and the date, so you and a friend could both say yes or no at the end.',
        },
      },
      { say: 'If your corner is not at hand every day, no problem. You only need it at your four sittings, so pick a spot you will not tidy away.' },
      { say: 'Tell one person your plan. Saying it aloud to a friend or parent can make it more likely that you will do it.' },
      { say: 'Then a finish line. Decide now what done looks like: the drawing, a scan, a caption, and the thumbnails and block-in that led to it.' },
      {
        say: 'And a schedule. Four sittings of about 35 minutes each is plenty. Put them in your calendar, with the day and the hour, so they happen.',
        board: {
          title: 'The four sittings',
          lines: [
            'Sitting 1: plan and three thumbnails',
            'Sitting 2: block in, check, begin values',
            'Sitting 3: check, ask for feedback, improve',
            'Sitting 4: finish, scan, caption, show',
          ],
        },
      },
      {
        solve: {
          title: 'Does the time fit?',
          prompt: 'You have four sittings of 35 minutes. Your plan needs 20 minutes of planning, 30 of block-in, 45 of values and 25 of finishing. How many minutes are left over?',
          answer: 20,
          unit: 'minutes',
          hints: [
            'First find the time you have: 4 × 35.',
            'Add the time the plan needs: 20 + 30 + 45 + 25. Subtract it from what you have.',
          ],
          solution: 'Time you have: 4 × 35 = 140 minutes. Time needed: 20 + 30 + 45 + 25 = 120 minutes. Left over: 140 − 120 = 20 minutes, a small cushion for checking.',
          after: 'Always leave a cushion. Work takes longer than the plan says.',
        },
      },
      { say: 'Now go to your corner and make thumbnails. This is Lesson 7’s skill, used for a real purpose.' },
      {
        lab: {
          title: 'Three thumbnails of one corner',
          at: 0,
          intro: 'Come to the demonstration table. A model corner stands here: a stool, a jug and a folded cloth by a window lamp. Plan it.',
          steps: [
            {
              do: 'Draw three small boxes in the shape of your final page',
              see: 'Your final page will be 9 by 12 inches, so each box is 3 by 4: the same shape, one third the size. Three equal boxes sit side by side.',
            },
            {
              do: 'Frame the corner a different way in each box',
              see: 'One box shows the whole stool and jug. One is closer on the jug. One is tilted, with the window light entering from the left. Each takes about three minutes.',
            },
            {
              do: 'Squint at the three and choose one',
              ask: 'One thumbnail has a clear dark, a clear light and the jug off-center. What makes it strongest?',
              replies: [
                'A clear value contrast and a focal point that is not dead center',
                'It has the most objects in it',
                'It is the neatest one',
              ],
              right: 0,
              why: 'A strong thumbnail reads from across the room: clear light and dark, and a focal point the eye finds quickly. Neatness and quantity do not make a picture work.',
            },
            {
              do: 'Write your goal and finish line under it',
              see: 'You write: “Finished 9 × 12 drawing of the stool and jug, full value range, scanned, with caption.” It is short, and you can check each part.',
            },
          ],
          record: 'In your own words: why did the thumbnail you chose work better than the other two?',
          after: 'A thumbnail and a goal give you something to come back to when the middle of the work gets hard.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a project plan of 50 to 120 words for your corner drawing. Name the subject, state your goal, give the date of your first sitting and say what the finished work will include.',
          starter: 'I will draw a corner of my house.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'Names a subject', uses: '\\b(chair|stool|window|shelf|lamp|desk|corner|jug|table|plant)\\b', flags: 'i' },
            { name: 'States a goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'Gives a date or day for the first sitting', uses: '\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow|tonight)\\b', flags: 'i' },
            { name: 'Says what is finished at the end', uses: '\\b(scan|caption|finished|sheet)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the subject: the corner and the objects in it.',
            'Then your goal (a finished drawing with full range of value), the day of the first sitting, and the scan, caption and sheet you will end with.',
          ],
          solution: 'I will draw the corner of my bedroom: the wooden chair, the lamp and the window behind them. My goal is a finished 9 by 12 inch drawing with a full range of value, from white paper to a true dark. My first sitting is Saturday at four, with three thumbnails. I will draw in four sittings of about 35 minutes. At the end I will have a scan of the drawing, a short caption and one sheet showing the thumbnails, the block-in and the finished piece.',
          review: 'Look for a specific subject, a checkable goal, a named first sitting, and a clear finish line with named parts.',
          after: 'That plan is a promise to yourself. Keep it where you will see it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is your corner, and when is your first sitting?',
          example: 'My corner is the chair by my bedroom window, with the lamp. My first sitting is Saturday at 4 PM.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Plan done. In the next lesson you draw. Bring your thumbnails and your chosen corner.' },
    ],
    recap: [
      'Choose a subject that holds still, has clear light and dark, and has something near and something far.',
      'Write a goal you can check, a finish line, and four sittings with days and hours.',
      'Leave a cushion in your schedule. Work takes longer than planned.',
      'Draw three thumbnails at the final page’s proportions and choose the one that reads best when you squint.',
    ],
    words: [
      { term: 'project plan', means: 'a short written statement of goal, schedule and finish line' },
      { term: 'finish line', means: 'a clear description of what counts as done' },
      { term: 'sitting', means: 'one planned session of work' },
      { term: 'cushion', means: 'spare time left in a schedule for things that take longer' },
      { term: 'focal point', means: 'the place where the viewer’s eye goes first' },
    ],
    homework: {
      deed: 'Choose your corner, make three thumbnails and write your project plan',
      how: '1. Walk around your home and choose a corner that passes the four-question test. 2. Photograph it (for your own record). 3. Draw three thumbnails, each 3 by 4 inches, framing it differently. 4. Squint and choose one. 5. Write your plan (50 to 120 words): subject, goal, finish line, and four sittings with days and hours. Put the four sittings in your calendar. Keep the thumbnails and the plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'art101-14',
    title: 'Your project: block in and build the values',
    minutes: 13,
    goals: [
      'Block in your chosen corner and check it before going further',
      'Build values from light to dark in stages',
      'Keep a simple work log of what you did and what you changed',
    ],
    steps: [
      {
        say: 'You have a plan and a thumbnail. Today you start the real drawing, using what you practiced in Unit 2.',
        board: {
          title: 'ART 101 · Lesson 14: Do the work',
          lines: [
            'Page first: size, margins, the thumbnail’s shape',
            'Block in, then the five-minute check',
            'Values in stages, light to dark',
            'Keep a log of what you change',
          ],
        },
      },
      {
        say: 'Set up the same way every time. Same seat, same lamp, same hour if you can. When the light changes, your shadows move, and the drawing drifts.',
        board: {
          title: 'Setting up each sitting',
          lines: [
            'Same seat: mark the floor with tape',
            'One light source; close curtains that change it',
            'Paper on a firm board, tilted a little toward you',
            'Pencils, kneaded eraser and thumbnail at hand',
          ],
        },
      },
      { say: 'Use two or three pencils, not ten. A soft one, such as 4B, for darks, a middle one, such as HB, for the block-in, and a kneaded eraser are enough.' },
      { say: 'Mark the page first. Draw a light border, 9 by 12, and put a tiny cross at the center. Then lay your thumbnail beside the page, where you can see it.' },
      {
        say: 'Block in the big shapes lightly: the largest object first, then the others against it. Use one unit for sighting and write it on the page.',
        board: {
          title: 'Block-in order',
          lines: [
            'Biggest shape first, at the right size on the page',
            'Sight the others as ratios of it',
            'Angles and plumb lines for the main edges',
            'Light line, easy to change',
            'Stop at 10 minutes and check',
          ],
        },
      },
      {
        check: {
          ask: 'At the 10-minute mark, you sight the jug and find it a third too small beside the stool. What do you do?',
          replies: [
            'Start shading, and fix it later',
            'Draw a corrected jug now, beside the first one',
            'Make the stool smaller to match the jug',
          ],
          right: 1,
          why: 'Errors are cheapest to fix now. Draw the true jug beside the first and keep working from the corrected line.',
        },
      },
      { say: 'Let’s practice the order on the model corner, to feel the rhythm before you do it at home.' },
      {
        lab: {
          title: 'A work session on the model corner',
          at: 0,
          intro: 'Come to the demonstration table. The model corner stands in lamplight: a stool, a jug and a folded cloth. Let’s do one real session.',
          steps: [
            {
              do: 'Block in the stool, then sight the jug against it',
              see: 'The stool is 4 units tall on your sighting pencil and the jug is 2. On the page the stool is 6 inches, so the jug is 3 inches. A few light lines and the corner is placed.',
            },
            {
              do: 'Run the five-minute check',
              ask: 'A plumb line through the top of the jug touches the stool leg, but your drawing puts the leg far to the right. What now?',
              replies: [
                'Move the leg toward the plumb line in the drawing',
                'Leave it: the leg looks fine to the eye',
                'Move the jug to the right instead',
              ],
              right: 0,
              why: 'The plumb line is a measurement, and it says the leg sits under the jug. Trust the measurement over your impression.',
            },
            {
              do: 'Lay the first light tone over every shadow shape',
              see: 'A pale even gray goes over the cast shadows and the shadow side of the jug. The whole picture suddenly has an arrangement of light and dark.',
            },
            {
              do: 'Deepen the core shadow and the contact shadow',
              see: 'The darkest values go where the jug meets the stool and in the core shadow. A clean highlight stays in the paper’s white. The jug looks round now.',
            },
          ],
          record: 'In your own words: what changed in the drawing when you put the first light tone over all the shadows at once?',
          after: 'Block in, check, then tone in stages. That order protects you from hiding mistakes under shading.',
        },
      },
      {
        say: 'Build the values in stages. Do not finish one object while the rest is blank. Bring the whole drawing along together.',
        board: {
          title: 'Values in stages',
          lines: [
            'Stage 1: a pale tone over all the shadow shapes',
            'Stage 2: mid-tones; keep the lightest light clean',
            'Stage 3: the darkest darks, at contacts and cores',
            'Stage 4: soften some edges, sharpen others',
            'Squint after every stage',
          ],
        },
      },
      {
        check: {
          ask: 'You finish shading the jug completely, but the stool and the cloth are bare. What is the risk?',
          replies: [
            'Nothing: you can match the rest to it later',
            'The jug is now your only reference, and the rest may not match its values',
            'The jug will look too light',
          ],
          right: 1,
          why: 'Values are relative. If one object is finished first, everything else must be forced to agree with it, and you lose the chance to judge the whole picture.',
        },
      },
      { say: 'Keep a work log. After each sitting, write three lines on the back of the page or in a notebook: the date, what you did and one thing you changed.' },
      { say: 'If you get stuck, stop and squint. Nearly every stuck drawing is stuck because a value or a proportion is off, and the squint finds it.' },
      { say: 'The log is useful twice. It shows you what you learn, and it gives you real material for the caption you will write in Lesson 16.' },
      {
        explain: {
          ask: 'In your own words: why check the block-in and build the values in stages, instead of finishing one part at a time?',
          look: ['check', 'whole', 'relative', 'mistake', 'stages'],
          model: 'Mistakes in size or placement are cheap to fix early, before shading. And values are relative, so building the whole picture in stages lets me judge the light and dark of everything together.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Do not rush to detail. Details are the reward for getting the big shapes and values right, and they take the least time.' },
      { say: 'Your homework is the real thing: sitting two of your project. Take your time, and keep the log.' },
    ],
    recap: [
      'Set up the same way each time: same seat, same lamp, same hour if possible.',
      'Block in the biggest shape first, sight the rest as ratios, then stop and check at ten minutes.',
      'Build values in stages across the whole drawing, and squint after each stage.',
      'Keep a three-line log after each sitting: date, what you did, one thing you changed.',
    ],
    words: [
      { term: 'work log', means: 'a short written record of what was done and changed at each sitting' },
      { term: 'stage', means: 'one pass of work applied across the whole drawing' },
      { term: 'contact shadow', means: 'the darkest shadow where an object touches the surface' },
      { term: 'relative', means: 'judged by comparison with other values, not alone' },
      { term: 'drift', means: 'a slow change in a drawing caused by changing light or position' },
    ],
    homework: {
      deed: 'Do sitting 2: block in your corner, check it, and begin the values',
      how: '1. Set up at your corner at the planned hour, with one lamp or steady window light. 2. Draw a light 9 by 12 inch border on good paper and keep your thumbnail beside you. 3. Block in for about 10 minutes, then run the five-minute check and correct what is off. 4. Begin the stages: a pale tone over all the shadows, then mid-tones as far as the time allows, keeping a clean highlight. The darkest darks can wait for your next sittings. 5. Write a three-line log. Photograph the drawing after each sitting.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'art101-15',
    title: 'Your project: check, get feedback and improve',
    minutes: 13,
    goals: [
      'Check your own drawing with the four tests you know',
      'Ask for feedback with useful questions and take it calmly',
      'Choose the one or two changes that improve the drawing most',
    ],
    steps: [
      {
        say: 'Your drawing is far along. Today you step back and ask what it needs. Almost every drawing needs one or two changes.',
        board: {
          title: 'ART 101 · Lesson 15: Check and improve',
          lines: [
            'Check yourself: mirror, squint, distance, photo',
            'Ask someone with useful questions',
            'Choose one or two changes',
            'Do them; do not start over',
          ],
        },
      },
      { say: 'First, your own eye. You have four tests from Lesson 5, and each finds a different kind of problem.' },
      {
        say: 'Run them in order, and write what each one shows. Do not fix anything yet. Only notice.',
        board: {
          title: 'The four self-checks',
          lines: [
            'Mirror: shows crooked lines and lopsided shapes',
            'Squint: shows weak or muddy value structure',
            'Distance: shows what reads from across the room',
            'Photo overlay: shows size and perspective errors',
          ],
        },
      },
      { say: 'Then ask someone else. After hours of looking at a drawing, you cannot see it fresh. A friend, a teacher or a parent can.' },
      { say: 'But a vague question gets a vague answer. If you ask “Do you like it?”, they will say “Yes, it’s nice”, and you learn nothing.' },
      {
        say: 'Ask something they can answer in a sentence. Where does your eye go first? Does anything look off? What is the darkest part?',
        board: {
          title: 'Questions that get real answers',
          lines: [
            'Where does your eye go first?',
            'Does anything look too big, too small or tilted?',
            'Which part feels flat?',
            'What would you change? (then stop talking)',
          ],
        },
      },
      {
        check: {
          ask: 'You ask a friend, “What do you think?” and she says, “It’s good!” What is the best next question?',
          replies: [
            'Why are you lying?',
            'Where does your eye go first, and does anything feel flat?',
            'Can I have your honest feedback on my whole life?',
          ],
          right: 1,
          why: 'Specific questions are easy to answer honestly. “Where does your eye go?” tests your focal point, and “feel flat?” tests your values.',
        },
      },
      { say: 'When you get feedback, your only job is to listen and write it down. Do not explain or defend. You can decide what to use afterward.' },
      { say: 'Not all feedback is right. It tells you what a person experienced; what to do is your decision. If three people say the same thing, take it seriously.' },
      {
        check: {
          ask: 'One friend says the stool looks too small. Two others say nothing about it. Your own sighting says it is correct. What do you do?',
          replies: [
            'Make the stool bigger right away',
            'Re-check with your photo overlay, then decide by what you measure',
            'Throw away the drawing',
          ],
          right: 1,
          why: 'One opinion is a prompt to look again, not an order. A measurement settles it: if the overlay agrees with you, keep it; if not, fix it.',
        },
      },
      {
        say: 'Now triage. List every problem, then pick the one or two that would improve the drawing most. Do not try to fix everything.',
        board: {
          title: 'Choosing the changes',
          lines: [
            'List every problem you and others found',
            'Which one changes the whole picture most?',
            'Big first: proportion, then value, then detail',
            'Pick one or two; do those well',
            'Leave the rest for the next drawing',
          ],
        },
      },
      { say: 'Why only one or two? Each change can create a new problem. Change five things at once and you no longer know what helped.' },
      {
        code: {
          title: 'Write your critique notes',
          kind: 'write',
          prompt: 'Write notes of 50 to 120 words on your own drawing. Say what works, name one problem you found by a self-check, say what feedback you want, and name the one change you will make.',
          starter: 'My drawing is okay.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'Says what works', uses: '\\b(works|strong|good|well|successful)\\b', flags: 'i' },
            { name: 'Names a problem', uses: '\\b(problem|flat|too|weak|off|wrong|tilt)\\w*', flags: 'i' },
            { name: 'Mentions a self-check', uses: '\\b(mirror|squint|photo|distance|overlay)\\b', flags: 'i' },
            { name: 'Names one change', uses: '\\b(change|fix|improve|darken|move|redraw)\\w*', flags: 'i' },
          ],
          hints: [
            'Start with something that works in your drawing, so your notes are honest and fair.',
            'Then name the problem a self-check showed, and the one change you will make because of it.',
          ],
          solution: 'What works: the highlight on the jug is clean and the stool looks solid. A squint shows the values are strong near the window. The mirror check showed a problem: the stool leans slightly to the left. The photo overlay also showed the cloth is a little too light. I want my friend to tell me where her eye goes first and whether anything looks flat. The one change I will make is to fix the lean of the stool and darken the cloth’s shadow.',
          review: 'Look for something honestly good, a specific problem tied to a named check, a question for the viewer, and one clear change.',
          after: 'Notes like these are what real artists write before a critique. They keep you honest.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why make only one or two changes, and why ask specific questions of the people who look at your drawing?',
          look: ['specific', 'one', 'change', 'feedback', 'problem'],
          model: 'Specific questions get answers I can use, where “do you like it?” gets only politeness. And one or two changes can be done well and checked, while many at once can create new problems and hide what helped.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep the “before” photo. Seeing the drawing before and after your change is how you learn which fixes really work.' },
      { say: 'In your homework you check, ask and improve. Then your drawing is ready to finish.' },
    ],
    recap: [
      'Run the four self-checks (mirror, squint, distance, photo) and write what each shows before fixing anything.',
      'Ask specific questions: where does your eye go first, what looks off, what feels flat?',
      'Listen and write down feedback without defending. What to use is your decision, and measurements settle disputes.',
      'Choose one or two changes that matter most, big problems before small ones, and leave the rest.',
    ],
    words: [
      { term: 'critique', means: 'a careful look at a work, naming what works and what could improve' },
      { term: 'feedback', means: 'what someone else experiences when they look at your work' },
      { term: 'triage', means: 'sorting problems so the most important are handled first' },
      { term: 'overlay', means: 'laying a photo or clear sheet over a drawing to compare lines' },
      { term: 'self-check', means: 'a test you run on your own work, such as the mirror or squint' },
    ],
    homework: {
      deed: 'Do sitting 3: run the four checks, ask two people, make one or two changes',
      how: '1. Run all four self-checks on your drawing and write what each shows. 2. Ask two people (in person, or by sending a photo) three specific questions: where does your eye go first, does anything look off, which part feels flat. Write their answers down without arguing. 3. List all problems and choose the one or two that matter most. 4. Make those changes. 5. Photograph the drawing before and after, and write a three-line log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'art101-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Decide when a drawing is finished, and finish it cleanly',
      'Make a one-page sheet that shows your process, with a short caption',
      'Describe the work on a résumé, in a portfolio or in an interview',
    ],
    steps: [
      {
        say: 'This is the last lesson of the course. Today you finish the drawing, show it properly, and learn how to describe what you made.',
        board: {
          title: 'ART 101 · Lesson 16: Finish and show',
          lines: [
            'Know when to stop',
            'Scan and clean the file',
            'A one-page process sheet and a caption',
            'Résumé line, portfolio and interview',
          ],
        },
      },
      { say: 'First, knowing when to stop. Many drawings are ruined by one more hour. A drawing is finished when it meets the goal you wrote in Lesson 13.' },
      { say: 'Go back to that line. Is the value range full? Is the proportion checked? Is the highlight clean? If yes to all, stop. More work is fiddling.' },
      {
        say: 'Finish cleanly. Use a kneaded eraser to clear smudges at the edges and lift any highlight that got dirty. Sign small, in a corner, with the date.',
        board: {
          title: 'Finishing touches',
          lines: [
            'Re-check against your goal line',
            'Clean edges and smudges; lift highlights',
            'Add the darkest darks last, if needed',
            'Sign and date, small, in a corner',
            'Fixative: open air or good ventilation, per the can',
          ],
        },
      },
      {
        check: {
          ask: 'You have met every part of your written goal, but you feel the drawing could use “a bit more”. What is the best move?',
          replies: [
            'Stop: the goal is met, and extra work often hurts',
            'Keep working until you are sick of it',
            'Start the whole drawing again',
          ],
          right: 0,
          why: 'A written finish line exists so that you know when to stop. Overworking smudges values and loses the fresh marks that made the drawing good.',
        },
      },
      { say: 'Next, the file. Scan or photograph the drawing as you did in Lesson 12: 300 dpi for print, flat, in daylight, cropped square to the edge.' },
      { say: 'Also scan your thumbnail and one block-in photo. Together with the finished piece, they tell the story of how the drawing was made.' },
      {
        say: 'Now put them on one sheet. A process sheet shows three steps: the thumbnail, the block-in and the finished drawing, with a short caption.',
        board: {
          title: 'The one-page process sheet',
          lines: [
            'Letter size, in landscape; plain white background',
            'Left: thumbnail. Middle: block-in. Right: finished piece',
            'Small labels: “Plan”, “Block-in”, “Finished”',
            'Caption underneath, two to four sentences',
            'Your name, the date, the title, the size',
          ],
        },
      },
      {
        check: {
          ask: 'Which caption is the most useful for a portfolio?',
          replies: [
            'Here is a drawing I did',
            'Chair by the Window. Graphite, 9 × 12 in. A four-sitting study of value and proportion.',
            'Best drawing ever, please hire me',
          ],
          right: 1,
          why: 'A good caption gives the title, the materials, the size and one line on what you were doing. It is plain, specific and true.',
        },
      },
      { say: 'Let’s write one. Keep it short: a title, what it is made with, how big it is, and one honest sentence on what you worked on.' },
      {
        code: {
          title: 'Write your caption',
          kind: 'write',
          prompt: 'Write a caption of 30 to 80 words for your finished drawing. Give a title, the materials, the size, and what you practiced.',
          starter: 'This is my drawing.',
          tests: [
            { name: '30 to 80 words', words: [30, 80] },
            { name: 'Mentions the materials', uses: '\\b(graphite|pencil|charcoal|paper|ink)\\b', flags: 'i' },
            { name: 'Gives the size', uses: '\\b\\d+\\s*(x|×|by)\\s*\\d+\\b', flags: 'i' },
            { name: 'Says what you practiced', uses: '\\b(value|proportion|perspective|contour|light|study|practic\\w+)\\b', flags: 'i' },
            { name: 'Mentions the sittings or the process', uses: '\\b(sitting|sittings|hours|minutes|thumbnail|block)\\w*', flags: 'i' },
          ],
          hints: [
            'Start with the title and the materials: graphite on paper, for example.',
            'Then the size in inches, and one sentence on what you practiced and how long it took.',
          ],
          solution: 'Chair by the Window. Graphite on paper, 9 by 12 inches. I drew the chair and lamp from life over four sittings of about 35 minutes. I began with thumbnails to plan the light, checked the proportion with sighting and a plumb line, and built the values in stages. This drawing is a study in value, from the clean white of the highlight to the darkest contact shadow.',
          review: 'Look for a title, materials, size and a plain sentence about what was practiced. It should be honest and short, with no boasting.',
          after: 'Now your work can speak for itself, even when you are not in the room.',
        },
      },
      { say: 'On a résumé, name what you did and the skills it shows: “Completed a four-sitting observational drawing, planned and revised against a written goal.”' },
      {
        say: 'In an interview, tell it in three beats: the goal, what you did, what you learned. Thirty seconds, and always a little about what you would change.',
        board: {
          title: 'Naming the project',
          lines: [
            'Résumé: one line naming the work and the skills it shows',
            'Portfolio: the sheet, with title, size and caption',
            'Interview: goal → what I did → what I learned',
            'Never claim more than you did',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: tell your project in three beats, goal, what you did and what you learned.',
          example: 'My goal was a finished drawing of my chair and lamp. I planned with thumbnails, checked the proportion early and asked two people for feedback. I learned to fix big problems before small ones.',
        },
      },
      { say: 'Last, what comes next. ART 102 teaches design and color; ART 201 is painting. Both lean on every skill you used here. Draw a little every day.' },
      { pause: 'Any questions? This is the end of the course, so ask me anything — hold V to talk, or type it.' },
      { say: 'You started this course unable to see what was in front of you. Now you can plan, draw, check and show it. That is real, and it is yours.' },
    ],
    recap: [
      'A drawing is finished when it meets the goal you wrote. Stop there, clean it up, sign and date it.',
      'Scan it at 300 dpi (or photograph it flat in daylight), and show thumbnail, block-in and finished piece on one sheet.',
      'A good caption gives the title, the materials, the size and one honest line on what you practiced.',
      'On a résumé or in an interview, state the goal, what you did and what you learned, without claiming more.',
    ],
    words: [
      { term: 'process sheet', means: 'one page showing the stages of a work from plan to finish' },
      { term: 'caption', means: 'a short label giving a work’s title, materials, size and purpose' },
      { term: 'portfolio', means: 'a collection of your best work, shown to teachers, clients or employers' },
      { term: 'fixative', means: 'a spray that keeps pencil or charcoal from smudging; use it in open air, as its can says' },
      { term: 'study', means: 'a drawing made to practice a skill, not to be a final artwork' },
    ],
    homework: {
      deed: 'Finish your drawing, make the process sheet and write the caption',
      how: '1. Re-read your goal from Lesson 13 and check the drawing against it. If it is met, stop. 2. Clean the edges, lift highlights, then sign and date it small. 3. Scan or photograph the finished drawing, your best thumbnail and a block-in photo at 300 dpi or in good daylight. 4. Put the three side by side on one letter-size page (a slide or a document works), with labels and a caption of 30 to 80 words. 5. Write one résumé line and a 30-second spoken version, and say it aloud once. Save the sheet as a PDF.',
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
  {
    ask: 'You hold your finished shoe sketch up to a mirror, and the heel suddenly looks too high. What is the best conclusion?',
    replies: [
      'The mirror has distorted it; ignore it',
      'The shoe is wrong in a way you could not see, so correct it with a second line',
      'Erase the shoe and redraw it from memory',
      'Add heavier line weight so it looks confident',
    ],
    right: 1,
    why: 'A mirror only flips left and right, so it shows errors your eye had become used to. Draw a corrected line beside the first and keep working from it.',
  },
  {
    ask: 'A cloth hangs from a single hook on a wall. Where do its main folds begin?',
    replies: [
      'At the hem, spreading upward',
      'In straight, even rows across the cloth',
      'At the hook, the point of tension, and fan out from it',
      'Wherever you find it easiest to draw',
    ],
    right: 2,
    why: 'Folds are made by tension. At the hook the cloth is held, and the folds radiate from that point like spokes.',
  },
  {
    ask: 'You sight a mug as 4 units tall and a bottle as 10 units. You draw the mug 2 inches tall. How tall should the bottle be?',
    replies: ['4 inches', '8 inches', '2.5 inches', '5 inches'],
    right: 3,
    why: 'One unit is 2 ÷ 4 = 0.5 inch, and the bottle is 10 units: 10 × 0.5 = 5 inches. The bottle is 2.5 times the mug, and 2.5 × 2 = 5.',
  },
  {
    ask: 'Why do you draw a small three-value thumbnail before a large shaded drawing?',
    replies: [
      'To make the final drawing look smaller',
      'To plan where the lights and darks go before committing time',
      'Thumbnails are required by every client',
      'To avoid needing a dark value at all',
    ],
    right: 1,
    why: 'A thumbnail takes minutes and shows whether the pattern of light and dark works. If it fails small, you have lost almost nothing.',
  },
  {
    ask: 'You look down steeply on a bowl and draw its rim as a very thin ellipse. A viewer says it looks wrong. What is the fix?',
    replies: [
      'Make the ellipse pointed at the ends',
      'Make the rim a wider, rounder ellipse, because your eye level is well above it',
      'Draw the rim as a straight line',
      'Make the ellipse thinner still',
    ],
    right: 1,
    why: 'The more you look down on a round rim, the more open its ellipse. A thin ellipse suits an eye level close to the rim.',
  },
  {
    ask: 'At 1/4 inch = 1 foot, how long should you draw an 18-foot wall on a plan?',
    replies: ['4.5 inches', '18 inches', '2.25 inches', '9 inches'],
    right: 0,
    why: 'Each foot is 0.25 inch, so 18 × 0.25 = 4.5 inches. On quarter-inch graph paper that is 18 squares.',
  },
  {
    ask: 'A client’s brief asks for a poster. Which pair of roughs gives her the most useful choice?',
    replies: [
      'Two layouts that differ only in the title color',
      'The same layout in two sizes',
      'Two different ideas: one led by a picture, one led by lettering',
      'One rough, since two would confuse her',
    ],
    right: 2,
    why: 'Real differences let a client react and decide. Near-copies waste a round and hide what she would actually choose.',
  },
  {
    ask: 'A beetle is 3 cm long and you draw it at 2× life size. What do you write on the sketch and how long is the drawing?',
    replies: [
      '“2×”, drawn 6 cm long',
      '“2×”, drawn 1.5 cm long',
      '“0.5×”, drawn 6 cm long',
      '“2×”, drawn 3 cm long',
    ],
    right: 0,
    why: '2× means twice as long as real. 3 × 2 = 6 cm. Writing the magnification lets any reader recover the true size.',
  },
  {
    ask: 'Your quote is $150 flat with two rounds of changes included, and extra rounds are $30 each. The client wants five rounds. What is the total?',
    replies: ['$180', '$150', '$300', '$240'],
    right: 3,
    why: 'Five rounds less the two included leaves three extra rounds: 3 × $30 = $90. $150 + $90 = $240. Writing the price of extras avoids an argument.',
  },
  {
    ask: 'You have four 35-minute sittings for your project. What is the best use of the third sitting?',
    replies: [
      'Choose the subject and make thumbnails',
      'Check the drawing, ask for specific feedback and make one or two changes',
      'Scan the work and write the caption',
      'Start the drawing again from scratch',
    ],
    right: 1,
    why: 'The plan runs: plan, draw, check and improve, then finish and show. Sitting three is for checking, feedback and a few well-chosen changes.',
  },
];
