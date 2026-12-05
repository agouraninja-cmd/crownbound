// ART 201 — Painting I. Professor Nilufar Barzegar, the Art Studio (the Great Theater, Highstrand
// Commons). Surfaces and preparing to paint, mixing from a limited palette, painting a still life
// from observation, and layers, brushwork and finishing — acrylic and oil as they are used today.
// Its stations: 0 the demonstration table (the panel and gesso, the palette and seven tubes, the
// still life under its lamp, the test patches), 1 the model’s stand (not used here), 2 the kiln
// (not used here). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'art201-1',
    title: 'Materials, surfaces and preparing to paint',
    minutes: 12,
    goals: [
      'Tell acrylic from oil paint by what holds the color and how each dries',
      'Choose a support and know which paints may go on which ground',
      'Prime a panel with gesso so it is ready to paint on',
    ],
    steps: [
      {
        say: 'Welcome back to the Art Studio. Today nobody paints a picture. We make a picture possible, because paint is only as good as what is under it.',
        board: {
          title: 'ART 201 · Lesson 1: Materials and surfaces',
          lines: [
            'Paint = pigment + binder',
            'Acrylic and oil: same colors, different habits',
            'The support, the ground and gesso',
            'Safety and studio habits',
          ],
        },
      },
      {
        say: 'Every paint is two things mixed together: pigment, which is a colored powder, and a binder, the glue that holds the powder to the surface.',
        board: {
          title: 'What paint is',
          lines: [
            'Paint = pigment (the color) + binder (the glue)',
            'Acrylic: the binder is an acrylic polymer; thin it with water',
            'Oil: the binder is a drying oil, usually linseed oil',
            'Oil is thinned and cleaned with mineral spirits or oil',
            'Same pigments in both; the binder changes everything else',
          ],
        },
      },
      { say: 'Acrylic dries when its water evaporates. In minutes it is a tough plastic film. Wet, it washes out with soap and water. Dry, it will not.' },
      { say: 'Oil dries by reacting with oxygen in the air. That is slow: touch-dry in days, fully cured in months. The upside is hours of wet blending.' },
      {
        check: {
          ask: 'You have one afternoon, a small apartment with little ventilation, and you want to finish a layer in a sitting. Which paint?',
          replies: ['Oil, because it dries fastest', 'Acrylic, which dries fast and cleans up with water', 'Oil, because it needs no cleanup'],
          right: 1,
          why: 'Acrylic dries in minutes and washes up with water, so it suits a short sitting and a room with little air. Oil dries slowly and needs solvents or oil to clean up.',
        },
      },
      {
        say: 'Next, what the paint goes on. The support is the physical base: canvas, panel or paper. Each has a personality.',
        board: {
          title: 'Supports',
          lines: [
            'Stretched canvas: light and springy, the common choice',
            'Canvas panel: canvas glued to board; cheap, good for practice',
            'Wood or hardboard panel: rigid; seal and prime both sides',
            'Paper: fine for acrylic; oil needs a ground first',
            'Oil on raw canvas slowly rots the fibers: prime first',
          ],
        },
      },
      { say: 'That is why we use a ground, the layer between support and paint. The usual one is gesso, a chalky white primer. It seals the surface and adds tooth.' },
      { say: 'Tooth means a slight grip, like very fine sandpaper. Paint bites into it instead of sliding. A glassy surface gives you paint that skates.' },
      {
        say: 'Here is how you prime. Thin coats, patiently. Most people rush this step and pay for it later.',
        board: {
          title: 'Priming a panel',
          lines: [
            '1. Wipe the surface clean and dry',
            '2. Brush on a thin coat of acrylic gesso, one direction',
            '3. Let it dry, then sand lightly with fine paper',
            '4. Second coat crosswise; two or three coats in all',
            '5. Optional: tone it with a thin wash of a mid color',
          ],
        },
      },
      { say: 'Two or three thin coats beat one thick coat. Thick gesso cracks and keeps every brush ridge. Alternating the direction evens out the texture.' },
      {
        check: {
          ask: 'Which layering is safe and standard?',
          replies: [
            'Oil paint straight on bare, unprimed canvas',
            'Acrylic paint over a dry oil painting',
            'Oil paint over dry acrylic gesso',
          ],
          right: 2,
          why: 'Acrylic gesso is a fine ground for both acrylic and oil. Acrylic will not grip an oily surface, and raw linseed oil slowly damages bare canvas.',
        },
      },
      { say: 'One more step, optional but wonderful: toning. A thin wash of a mid color, like burnt sienna or yellow ochre, over the white. Glare fools the eye.' },
      { say: 'On bright white, every color you lay down looks too dark. On a mid-tone, you judge values properly, and your first marks cover the white fast.' },
      {
        say: 'A word on safety, since you will spend years around this stuff.',
        board: {
          title: 'Studio safety',
          lines: [
            'Ventilate when you use solvents; keep lids on',
            'Oily rags can heat up and catch fire on their own',
            'Dry them flat outdoors, or keep them in water in a metal can',
            'Some pigments (cadmium, cobalt) are toxic: keep off skin, mouth',
            'Never pour solvent or paint water down the drain',
          ],
        },
      },
      {
        lab: {
          title: 'Priming a hardboard panel',
          at: 0,
          intro: 'Come to the demonstration table. A hardboard panel, a jar of gesso and a flat brush are waiting. We will prime it together.',
          steps: [
            {
              do: 'Stir the gesso and thin it a little',
              see: 'Straight from the jar it is as thick as yogurt. With a spoonful of water stirred in it flows off the brush like cream and stops showing every bristle.',
            },
            {
              do: 'Brush on a first thin coat',
              see: 'It goes on chalky white and semi-transparent, with faint streaks. You take it over the edges, and you turn the panel over and coat the back as well.',
            },
            {
              do: 'Check the back of the panel',
              ask: 'Why do we prime the back of a thin panel too?',
              replies: [
                'So the panel does not warp as one side dries and shrinks',
                'So the panel is heavier',
                'The back is where the gesso hides the signature',
              ],
              right: 0,
              why: 'A coat on one side only pulls that side tight as it dries, and a thin panel bows. Sealing both sides keeps the two faces in balance.',
            },
            {
              do: 'Sand lightly once it is dry',
              see: 'The surface feels like fine paper: smooth, but not glossy. A bit of white dust comes off. The brush ridges are gone.',
            },
            {
              do: 'Add a second coat, brushing crosswise',
              ask: 'You brushed the first coat left to right. Which way does the second coat go?',
              replies: ['Up and down, crosswise to the first', 'Left to right again', 'In circles'],
              right: 0,
              why: 'Crosswise strokes fill in the lines the first coat left and give an even tooth. Same direction repeats the ridges; circles leave swirls.',
            },
          ],
          record: 'In your own words: why do we prime thin coats, and what job does the gesso do for the paint?',
          after: 'That panel will wait for you without complaint. Priming well is the most unglamorous part of painting, and one of the most important.',
        },
      },
      {
        check: {
          ask: 'Which gesso routine gives the best surface?',
          replies: [
            'Three thin coats, each brushed crosswise to the last',
            'One very thick coat, to save time',
            'Two coats, both brushed the same direction',
          ],
          right: 0,
          why: 'Thin coats dry evenly and do not crack. Crosswise strokes balance the texture. One thick coat cracks and keeps ridges.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the order for preparing a panel, with one reason for each step.',
          example: 'Clean it so paint grips. Thin gesso so it levels. Sand for a smooth tooth. A second coat crosswise to even it. Tone it to judge values.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: choose paint and a surface that suit each other, and prepare the surface well before the first color goes on.' },
    ],
    recap: [
      'Paint is pigment plus binder. Acrylic dries by evaporation in minutes; oil cures by oxygen over months.',
      'Prime every support. Acrylic gesso is a safe ground under both acrylic and oil; never put acrylic over oil.',
      'Use two or three thin coats of gesso, crosswise, sanded lightly, and coat both sides of a thin panel.',
      'Tone the white if you like, ventilate, and keep oily rags from catching fire.',
    ],
    words: [
      { term: 'pigment', means: 'the colored powder in paint' },
      { term: 'binder', means: 'the glue in paint that holds pigment to the surface: acrylic polymer or drying oil' },
      { term: 'support', means: 'the physical base you paint on, such as canvas, panel or paper' },
      { term: 'ground', means: 'the prepared layer between the support and the paint' },
      { term: 'gesso', means: 'a chalky white acrylic primer that seals a support and gives it tooth' },
      { term: 'tooth', means: 'the slight grip of a surface that holds paint' },
      { term: 'toning', means: 'covering the white ground with a thin wash of a mid-tone color' },
    ],
    homework: {
      deed: 'Prime a small panel with gesso and tone it',
      how: 'Buy an 8 × 10 inch hardboard or canvas panel and a small jar of acrylic gesso at an art or craft store. Thin the gesso with a little water. Brush on two thin coats on the front, crosswise, sanding lightly between. Coat the back of a hardboard panel too. When dry, wash on a thin mid-tone like burnt sienna or yellow ochre, thinned. Keep it for lesson 3.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'art201-2',
    title: 'Mixing color: the limited palette',
    minutes: 13,
    goals: [
      'Name a seven-tube palette and say what each tube is for',
      'Mix greens, oranges, neutrals and darks from it',
      'Work out a mixing recipe in parts for a batch of any size',
    ],
    steps: [
      {
        say: 'Today we mix. In Design & Color you learned what color is. Now you learn to make it with real paint on a palette, which is harder and more fun.',
        board: {
          title: 'ART 201 · Lesson 2: Mixing color',
          lines: [
            'Seven tubes make nearly every color',
            'Warm and cool versions of each primary',
            'Neutrals and darks from complements',
            'Mixing by parts, and working out a batch',
          ],
        },
      },
      { say: 'A beginner buys thirty tubes and gets muddy paintings. A skilled painter may use just six or seven. A few colors you know well beat many you do not.' },
      {
        say: 'The trick is to own two of each primary: one that leans warm and one that leans cool. That gives you wide mixing range from very few tubes.',
        board: {
          title: 'A seven-tube palette',
          lines: [
            'Yellows: cadmium yellow (warm), lemon yellow (cool)',
            'Reds: cadmium red (warm), alizarin crimson (cool)',
            'Blues: ultramarine (warm), phthalo blue (cool)',
            'Plus titanium white',
            'Phthalo is very strong: a speck tints a whole puddle',
          ],
        },
      },
      { say: 'Warm and cool mean which way a color leans. Ultramarine leans a little toward violet. Phthalo blue leans toward green. Two blues, two greens.' },
      {
        say: 'Greens show the idea. You do not need a tube of green. Each yellow and blue pair gives its own.',
        board: {
          title: 'Mixing greens',
          lines: [
            'Lemon yellow + phthalo blue: bright, vivid green',
            'Cadmium yellow + ultramarine: a softer, duller green',
            'Cadmium yellow + a touch of ultramarine: warm, sunlit green',
            'A touch of red calms any green toward neutral',
            'Start with the light color; add the dark in dabs',
          ],
        },
      },
      { say: 'Why is one pair vivid, another dull? Every pigment absorbs some light. A violet-leaning blue soaks up part of the green you want, so it is duller.' },
      {
        check: {
          ask: 'You want the brightest, cleanest orange you can mix. Which pair?',
          replies: [
            'Cadmium yellow and cadmium red, both leaning warm',
            'Lemon yellow and alizarin crimson, both leaning cool',
            'Cadmium yellow, cadmium red and a little ultramarine',
          ],
          right: 0,
          why: 'Two warm pigments both lean toward orange, so little light is lost. Cool ones lean away from it, and a third color, like blue, only dulls the mix.',
        },
      },
      {
        say: 'Now neutrals and darks. Complements, the colors opposite each other, cancel each other. That is how you get grays and browns that look alive.',
        board: {
          title: 'Neutrals and darks',
          lines: [
            'Complements mix to browns and grays',
            'Orange + blue, red + green, violet + yellow',
            'Ultramarine + alizarin crimson: a deep, rich dark',
            'Zorn palette: yellow ochre, red, ivory black, white',
            'More of one side makes the gray warm or cool',
          ],
        },
      },
      { say: 'The Swedish painter Anders Zorn is known for a palette of four: yellow ochre, vermilion, ivory black and white. Great portraits came from it.' },
      { say: 'White lightens a color but also makes it paler and less intense. For a lighter yellow, try a bit of lemon yellow before reaching for white.' },
      { say: 'Darks need care. Strong pigments like phthalo take over fast, so always add the dark to the light, a dab at a time, never the other way around.' },
      {
        check: {
          ask: 'Your mix of green is too bright and too yellow for a shadow under a leaf. What helps most?',
          replies: [
            'Add white to push it back from the light',
            'Add more lemon yellow',
            'Add a touch of red, green’s complement',
          ],
          right: 2,
          why: 'Red is the complement of green: it darkens and dulls it. White would make it paler and chalkier. Yellow brightens, which is the opposite of what you want.',
        },
      },
      { say: 'One trap for acrylic painters: acrylic dries a shade darker than it looked wet. Mix a little lighter, or paint a test patch and wait for it to dry.' },
      {
        lab: {
          title: 'Mixing a string of colors',
          at: 0,
          intro: 'Come to the demonstration table. Your palette, a knife and the seven tubes are laid out. We will mix a few colors that every painter needs.',
          steps: [
            {
              do: 'Mix lemon yellow with a dab of phthalo blue',
              see: 'You get a bright, cool, spring green. A little more blue and the blue takes over fast: phthalo is that strong. You start again, adding blue a speck at a time.',
            },
            {
              do: 'Mix cadmium yellow with ultramarine',
              see: 'This green is softer and warmer, more like a leaf in sun on a late summer day. Same idea, different pair of tubes, and a different green.',
            },
            {
              do: 'Pick a green for fresh spring grass',
              ask: 'A friend wants a fresh, bright spring-grass green. Which pair?',
              replies: [
                'Cadmium yellow and ultramarine',
                'Lemon yellow and phthalo blue',
                'Yellow ochre and alizarin crimson',
              ],
              right: 1,
              why: 'Lemon yellow and phthalo blue are both cool, so the mix stays clean and bright. Cadmium and ultramarine give a duller green; ochre and crimson make no green at all.',
            },
            {
              do: 'Add blue to orange, a little at a time',
              see: 'The orange turns brownish, then a warm gray. You stop where you like it. Adding more blue makes the gray cooler; adding more orange makes it warmer.',
            },
            {
              do: 'Add white to the gray-brown in steps',
              ask: 'As you add white in steps, what happens to the color?',
              replies: [
                'It gets lighter and less intense',
                'It gets darker and richer',
                'It gets more saturated and stays the same value',
              ],
              right: 0,
              why: 'White raises the value, and it also dilutes the color’s intensity. That is why a tint can look chalky. Dark and rich needs less white, not more.',
            },
          ],
          record: 'In your own words: how did changing just one tube change the green you got?',
          after: 'You just made greens and grays from six colors plus white. That is a whole landscape and half a portrait.',
        },
      },
      {
        say: 'A pro also mixes by parts, so a color can be made again tomorrow. Say a recipe is 3 parts yellow to 1 part blue. For 20 mL, that is 4 parts in all.',
        board: {
          title: 'Mixing by parts',
          lines: [
            'Recipe: 3 parts yellow, 1 part blue (4 parts in all)',
            'Batch: 20 mL; one part = 20 ÷ 4 = 5 mL',
            'Yellow: 3 × 5 = 15 mL · Blue: 1 × 5 = 5 mL',
            'Same method for any recipe and any batch size',
          ],
        },
      },
      {
        solve: {
          title: 'A batch of light green',
          prompt: 'A light green is 5 parts white, 2 parts yellow and 1 part blue, measured by volume. You need 24 mL of it in all. How many mL of white do you use?',
          answer: 15,
          unit: 'mL',
          hints: [
            'Add the parts first: 5 + 2 + 1 = 8 parts in all.',
            'One part is 24 mL ÷ 8 = 3 mL. White is 5 parts, so multiply that by 5.',
          ],
          solution: 'Parts in all: 5 + 2 + 1 = 8. One part: 24 ÷ 8 = 3 mL. White: 5 × 3 = 15 mL (yellow 6 mL, blue 3 mL; they add up to 24).',
          after: 'Write recipes like that in a notebook and you can match a favorite color a month from now.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write a mixing recipe, in parts, for a color you love, and say which of the seven tubes it uses.',
          example: 'A shadow green: 3 parts cadmium yellow, 2 parts ultramarine, 1 part cadmium red.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: few tubes, warm and cool of each, add dark to light a dab at a time, and write down what works.' },
    ],
    recap: [
      'A seven-tube palette has a warm and a cool of each primary, plus white, and mixes nearly everything.',
      'Mix with fewer paints for brighter color; each extra pigment dulls it. Complements make rich neutrals and darks.',
      'Add the strong dark to the light a dab at a time. White lightens but also weakens the color.',
      'Write recipes in parts, then scale to any batch: total the parts, divide, multiply.',
    ],
    words: [
      { term: 'limited palette', means: 'a small, chosen set of paints used for a whole painting' },
      { term: 'warm and cool', means: 'which way a color leans: toward red or yellow, or toward blue or green' },
      { term: 'complements', means: 'colors opposite on the wheel that dull each other when mixed' },
      { term: 'neutral', means: 'a gray or brown mixed so that no hue stands out' },
      { term: 'tint', means: 'a color with white added to lighten it' },
      { term: 'parts', means: 'equal units of volume used to write a mixing recipe' },
    ],
    homework: {
      deed: 'Mix and label five greens from your tubes',
      how: 'With three to four tubes (a yellow, a blue, a red and white), mix five greens on a palette or paper plate: a bright one, a dull one, a dark one, a light one and an olive. Paint a swatch of each on scrap paper or gesso board and write the recipe in parts under it. Let it dry and note which swatches changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'art201-3',
    title: 'Painting from observation: still life',
    minutes: 13,
    goals: [
      'Set up and light a small still life for painting',
      'Plan with a three-value sketch and block in big shapes first',
      'Judge each patch by comparing it to its neighbors, then refine the edges',
    ],
    steps: [
      {
        say: 'Now we put it together. Today you paint what you see, not what you know. A still life holds still, so you can learn at your own speed.',
        board: {
          title: 'ART 201 · Lesson 3: Still life',
          lines: [
            'Set up one light and a few objects',
            'Plan values, then block in big shapes',
            'Compare, never copy a name',
            'Edges, then highlights, last',
          ],
        },
      },
      { say: 'Cosmo holds a pose for twenty minutes, then needs a rest. A bowl of fruit will hold its pose all week. That is why painters love still life.' },
      {
        say: 'A good setup does half the work. Keep it simple and lit from one side.',
        board: {
          title: 'The setup',
          lines: [
            'Three to five objects of different sizes and shapes',
            'One light source, from one side: a lamp is steadiest',
            'A plain cloth or a dark backdrop; no clutter',
            'Tape the positions so you can reset them',
            'Sit or stand where you can step back and look',
          ],
        },
      },
      { say: 'Why a lamp? Sunlight moves. In an hour the shadows travel across the table, and halfway through your painting the picture you started is gone.' },
      {
        say: 'Before you touch the canvas, make a plan. Small and quick: a thumbnail with just three values. It tells you where the picture is going.',
        board: {
          title: 'The plan',
          lines: [
            'Thumbnail: three values only, light, middle and dark',
            'Pick a format: tall, wide or square',
            'Place the main object off center',
            'Decide the light direction and keep it all the way',
            'Draw big shapes in thinned paint, with a large brush',
          ],
        },
      },
      {
        check: {
          ask: 'The white bowl’s shadowed side looks about as dark as the lit side of the gray cloth. How do you paint them?',
          replies: [
            'About the same value, even though one is white and one is gray',
            'The bowl much lighter, because the bowl is white',
            'The bowl’s shadow darker than anything, because shadows are black',
          ],
          right: 0,
          why: 'You paint what you see, by comparison. The label “white bowl” does not decide the value. The light does. Shadows also rarely come out black.',
        },
      },
      {
        say: 'Now the block-in. The idea is to go from general to specific: big shapes first, details last. Details are the reward, never the plan.',
        board: {
          title: 'The block-in',
          lines: [
            '1. A few thin lines of thinned dark paint to place things',
            '2. Fill big shapes with middle values, big brush',
            '3. Squint, compare each patch with its neighbors, correct',
            '4. Medium shapes, then small ones',
            '5. Details and highlights last',
          ],
        },
      },
      { say: 'Squinting is the secret. It blurs the detail and leaves only big masses of light and dark. If a patch looks wrong when you squint, it is wrong.' },
      { say: 'Local color is the object’s own color, but light changes it. A white bowl in shadow is a cool gray. Beside a red cloth it picks up a warm blush.' },
      {
        say: 'Learn the five zones of light on a rounded object. You drew them in Drawing I as value. Now each one has a color.',
        board: {
          title: 'Light on a form',
          lines: [
            'Light: where the lamp hits, local color plus the lamp’s color',
            'Halftone: the middle, where the form turns',
            'Core shadow: the darkest band, just inside the shadow edge',
            'Reflected light: lifts the shadow, never as bright as light',
            'Cast shadow: on the table, darkest where it touches the object',
          ],
        },
      },
      { say: 'Under a warm lamp, shadows tend to lean cool. In cool daylight they often lean warm. Painting that shift is what makes a picture feel lit.' },
      { say: 'Edges carry depth. Hard where light meets dark sharply, soft where a form turns, lost where similar values meet. All hard edges look cut out.' },
      {
        check: {
          ask: 'Where should the sharpest edge in the painting be?',
          replies: [
            'Everywhere, so the picture looks finished',
            'Along the far back of the table',
            'At the focal point, where you want the eye to land',
          ],
          right: 2,
          why: 'The eye goes to the sharpest edge and strongest contrast. Put them at the focal point and let the rest soften to support it.',
        },
      },
      { say: 'Highlights come last, and small: a little thick, light paint at the very end. A highlight is rarely pure white; it carries the lamp’s color.' },
      {
        lab: {
          title: 'Blocking in a pear',
          at: 0,
          intro: 'Come to the demonstration table. A pear, a white cup and a gray cloth sit under a lamp. Your toned panel is on the easel.',
          steps: [
            {
              do: 'Squint at the setup',
              see: 'The details vanish. Three or four big shapes are left: the lit side of the pear, the shadowed cloth, the cup’s pale top and the dark backdrop behind them.',
            },
            {
              do: 'Choose what to paint first',
              ask: 'Which gets the big brush first?',
              replies: [
                'The pear’s large shadow shape and the cloth',
                'The small highlight on the pear',
                'The stem and the tiny cast shadow',
              ],
              right: 0,
              why: 'Big masses first and details last. If you start with the highlight, you have nothing to compare it with yet, and it will almost certainly be wrong.',
            },
            {
              do: 'Block in the cloth and the backdrop',
              see: 'Thin, flat patches of middle value cover the toned panel. The painting looks rough, but all the big relationships are already there.',
            },
            {
              do: 'Paint the pear’s edge where it turns from the lamp',
              ask: 'Where does the pear’s edge go soft?',
              replies: [
                'Where the form turns from light into shadow',
                'Along the top, where the lamp hits hardest',
                'Nowhere: it stays hard all round',
              ],
              right: 0,
              why: 'A form turning away from the light has a gradual edge. A hard edge appears where the object stops and something else starts, such as its outline against a darker cloth.',
            },
            {
              do: 'Add one dab of highlight, thick and last',
              see: 'One small stroke of warm light paint on the pear’s skin and it jumps from flat to round. Nothing else on the panel changed.',
            },
          ],
          record: 'In your own words: what changed in the picture when you moved from big shapes to the highlight?',
          after: 'Big shapes, then medium, then small. Follow that order and a still life almost paints itself.',
        },
      },
      {
        code: {
          title: 'Write your painting plan',
          kind: 'write',
          prompt: 'Write a plan for your own still life in four to seven sentences. Name your objects, say where the light comes from, say what you will block in first, and where the sharpest edge will be.',
          starter: 'I will paint some stuff.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says where the light comes from', uses: '\\b(?:lamp|window|sun|sunlight|light)\\b', flags: 'i' },
            { name: 'Says what is blocked in first', uses: '\\b(?:block|blocking|big shapes|large shapes|thin)\\b', flags: 'i' },
            { name: 'Says where the sharpest edge will be', uses: '\\bedge\\b', flags: 'i' },
            { name: 'Between 35 and 120 words', words: [35, 120] },
          ],
          hints: [
            'Start with the objects: three or four, such as a pear, a cup and a cloth.',
            'Then add the lamp’s side, what you block in first, and the edge you will keep sharpest.',
          ],
          solution: 'I will paint a green pear, a white cup and a folded gray cloth. One lamp will stand on my left, so the shadows fall to the right. I will block in the big shapes first, in thin paint with my largest brush, comparing each value to its neighbor. Then I will work on the medium shapes. The sharpest edge will be the cup’s lit rim, where I want the eye to land. The highlight comes last.',
          review: 'Look for real objects, a named light direction, a block-in that goes from big shapes to small, and a sharp edge chosen on purpose at the focal point.',
          after: 'That is a plan a painter could follow. Keep it on the easel.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you paint big shapes first and details last?',
          look: ['big', 'shapes', 'compare', 'details'],
          model: 'The big shapes set the values and the relationships that every detail depends on. If you paint a detail first, you have nothing to judge it against and it is usually wrong. Details last also keep you from overworking a spot.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: plan in three values, block in big shapes, compare as you go, and save the sharp edges and highlights for the end.' },
    ],
    recap: [
      'Light a few objects from one lamp. Sunlight moves too much to paint by.',
      'Plan in three values, then paint general to specific: big shapes first, details and highlights last.',
      'Judge every patch by comparing it with its neighbors. A white bowl in shadow can be as dark as a gray cloth in light.',
      'Put the sharpest edge at the focal point; let the others soften. Shadows lean cool under a warm lamp.',
    ],
    words: [
      { term: 'still life', means: 'a painting or drawing of objects that hold still' },
      { term: 'block-in', means: 'the first stage: big shapes laid in with thin paint' },
      { term: 'local color', means: 'the color an object is in plain light, before shadow or reflections' },
      { term: 'core shadow', means: 'the darkest band on a rounded form, just inside the shadow’s edge' },
      { term: 'reflected light', means: 'light bouncing back into a shadow from a nearby surface' },
      { term: 'focal point', means: 'the place in a picture where the eye lands first' },
    ],
    homework: {
      deed: 'Paint one piece of fruit in 25 minutes, big shapes first',
      how: 'Put one piece of fruit on a plain cloth beside a lamp. On your toned panel or any gesso scrap, make a three-value thumbnail first, then block in the big shapes in thin paint with your biggest brush. Squint often. Add one small highlight at the very end. Stop when time is up, and write two lines about what you would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'art201-4',
    title: 'Layers, brushwork and finishing a painting',
    minutes: 13,
    goals: [
      'Build a painting in layers, thin to thick, and follow fat over lean in oil',
      'Choose between glazing, scumbling, impasto and dry brush',
      'Finish, varnish, sign and care for a painting and its brushes',
    ],
    steps: [
      {
        say: 'Few paintings are done in one pass. They grow in layers, and each layer has a job. Today is how to build them, and how to finish.',
        board: {
          title: 'ART 201 · Lesson 4: Layers and finishing',
          lines: [
            'Thin to thick, big brush to small',
            'Fat over lean in oil',
            'Glaze, scumble, impasto, dry brush',
            'Signing, varnishing and caring for your work',
          ],
        },
      },
      {
        say: 'A painting has three jobs, in order. Each layer takes up where the one before left off.',
        board: {
          title: 'Layers: thin to thick',
          lines: [
            'Underpainting: thin paint, big brush, sets the values',
            'Middle layers: opaque, thicker, build form and color',
            'Last layer: details and the thickest highlights',
            'Rule of thumb: thin to thick, big brush to small',
          ],
        },
      },
      {
        say: 'Oil has an extra rule. Fat means paint with more oil in it. Lean means less oil, more solvent. Each layer must be a bit fatter than the one below.',
        board: {
          title: 'Fat over lean (oil)',
          lines: [
            'Fat = more oil · Lean = less oil, more solvent',
            'Lean layers dry first and stiffest',
            'Each new layer gets a little more oil than the one below',
            'Reverse it and the stiff top skin can crack',
          ],
        },
      },
      { say: 'Why does it crack? A lean top layer dries stiff while the fat layer under it is still moving. As the lower one shifts, the rigid skin splits.' },
      { say: 'Acrylic has no fat over lean, since every layer is plastic. Its problem is speed: it dries before you can blend. A retarder medium buys you minutes.' },
      {
        check: {
          ask: 'In oil, you paint a first layer straight from the tube, then a second layer thinned with lots of solvent. What risks going wrong?',
          replies: [
            'Nothing, because the order of layers does not matter',
            'The lean top layer dries stiff first and can crack',
            'The thin layer will never dry',
          ],
          right: 1,
          why: 'The top layer is leaner than the one below, which breaks fat over lean. It dries stiff while the layer below is still moving, so it can crack.',
        },
      },
      {
        say: 'Now some ways to use a layer. Painters have names for them, and each one is a tool you can reach for.',
        board: {
          title: 'Five ways to lay paint',
          lines: [
            'Glaze: thin, transparent color over a dry layer; it glows',
            'Scumble: thin, opaque paint dragged over dark; hazy',
            'Impasto: thick paint that holds the mark of the brush',
            'Dry brush: little paint, dragged; broken texture',
            'Wet into wet: blend while both layers are still wet',
          ],
        },
      },
      { say: 'Brushwork is part of the picture. Let strokes follow the form: curved round a ball, straight along a flat plane. Visible strokes keep it alive.' },
      { say: 'One caution. Do not scrub back into half-dry paint. It drags the layers together into mud. Lay a stroke, leave it, and move on.' },
      {
        check: {
          ask: 'You want the shadow side of a red apple to glow deeper without losing the form underneath. Which technique?',
          replies: [
            'Impasto with thick white',
            'A thin glaze of transparent red over the dry layer',
            'A scumble of opaque white',
          ],
          right: 1,
          why: 'A glaze is transparent, so the light passes through it, bounces off the layer below and comes back deeper and richer. Thick white or an opaque scumble would hide the form.',
        },
      },
      { say: 'Knowing when to stop is a skill. Step back, squint, list three things to fix, and fix only those. Then stop. One more hour ruins many paintings.' },
      {
        say: 'Finishing is a few quiet steps. Do them and the painting lasts.',
        board: {
          title: 'Finishing',
          lines: [
            'Let it dry fully before anything goes on top',
            'Acrylic: about three days before varnishing; check the label',
            'Oil: usually six months to a year; check the label',
            'Varnish is a clear coat that protects and evens the sheen',
            'Sign it in paint on the front; date it on the back',
          ],
        },
      },
      { say: 'Care: keep it out of direct sun, damp rooms and heat. Dust it with a soft dry brush. Carry it upright; never stack paintings face to face.' },
      { say: 'Wash acrylic out of a brush while it is wet: dry acrylic is plastic and ruins the bristles. Wipe oil off, rinse in solvent or oil, then use soap.' },
      {
        lab: {
          title: 'Test patches: glaze, scumble, impasto',
          at: 0,
          intro: 'Come to the demonstration table. Three little test panels sit under the lamp, each with a dry layer of paint on it. We will try the techniques.',
          steps: [
            {
              do: 'Glaze alizarin crimson over the dry yellow',
              see: 'The transparent red sinks into the yellow. The result is a glowing orange with a depth you cannot get by mixing the same two colors on the palette.',
            },
            {
              do: 'Scumble thin white over the dark patch',
              see: 'The white drags and breaks over the dark, leaving a bluish, hazy gray, like smoke or a far hillside. The dark shows through in places.',
            },
            {
              do: 'Check an oil patch finished a week ago',
              ask: 'The oil patch feels dry to the touch after a week. Is it ready to varnish?',
              replies: [
                'No: oil takes months to cure all the way through',
                'Yes: dry to the touch means done',
                'Yes, but only if it is varnished with a thick coat',
              ],
              right: 0,
              why: 'Oil is touch-dry long before it has cured. Varnish too soon traps the solvents and can crack. Plan on six months to a year, and check the paint maker’s label.',
            },
            {
              do: 'Load the brush and drag a thick stroke',
              see: 'The impasto ridge keeps the brush’s mark. Under the lamp it catches light on top and throws a tiny shadow beside it, almost like a carving.',
            },
          ],
          record: 'In your own words: which of the techniques would you use for glowing shadows, and which for a hazy distance?',
          after: 'Glaze for glow, scumble for haze, impasto for light. You will mix and match them all your life.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write a short care label for a painting you will finish: where to hang it, how to clean it and when to varnish.',
          example: 'Hang away from sun and heat. Dust gently with a soft brush. Acrylic: varnish after a few days. Oil: wait at least six months.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: thin to thick, fat over lean in oil, one technique for each effect, and finish it with care.' },
    ],
    recap: [
      'Build a painting in layers: thin underpainting, opaque middle layers, details and thick highlights last.',
      'In oil, keep each layer fatter than the one below (fat over lean) or the top can crack. Acrylic has no such rule.',
      'Glaze for glow, scumble for haze, impasto for texture, dry brush for broken edges. Do not scrub back into half-dry paint.',
      'Varnish only after it has fully dried (acrylic days, oil often six months to a year), sign it, keep it from sun, and wash brushes right away.',
    ],
    words: [
      { term: 'underpainting', means: 'the first thin layer of a painting that sets values and drawing' },
      { term: 'fat over lean', means: 'in oil, each layer should hold more oil than the layer beneath it' },
      { term: 'glaze', means: 'a thin transparent layer of color over a dry layer' },
      { term: 'scumble', means: 'a thin, broken layer of opaque paint over a darker layer' },
      { term: 'impasto', means: 'paint applied thickly so that it keeps the mark of the brush' },
      { term: 'varnish', means: 'a clear final coat that protects the painting and evens its sheen' },
    ],
    homework: {
      deed: 'Paint a small study in layers and write its care label',
      how: 'In about thirty minutes, paint one object on a primed panel in three layers: a thin underpainting, a middle layer of opaque color and a few thick highlights. Try one glaze or one scumble. Let it dry. Sign it in paint, date the back, photograph it, and write a three-line care label for it on a card.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'art201-5',
    title: 'Value studies and the gray underpainting',
    minutes: 12,
    goals: [
      'Mix a nine-step value scale and use it as a ruler',
      'Check the values of a painting by squinting and in a black-and-white photo',
      'Paint a gray underpainting that separates lights from shadows',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Unit two is practice, harder material until you are sure. We start with value, the skeleton under every painting.',
        board: {
          title: 'ART 201 · Lesson 5: Value studies',
          lines: [
            'Value: how light or dark, ignoring color',
            'A nine-step scale is your ruler',
            'Check by squinting and in black and white',
            'The gray underpainting (grisaille)',
          ],
        },
      },
      { say: 'Value matters more than color. A painting with the right values and wrong colors still reads. The reverse falls apart. Photographers know it too.' },
      {
        say: 'First, the ruler. Mix nine grays from black to white and paint them in a row. You will hold real paint against what you see.',
        board: {
          title: 'A nine-step value scale',
          lines: [
            '1 = black ... 5 = middle gray ... 9 = white',
            'Black plus white makes a slightly cool gray',
            'Mix the middle gray first, then split each half',
            'Dark steps: add white to black a dab at a time',
            'Paint 1 inch squares, touching, and label them',
          ],
        },
      },
      { say: 'Acrylic dries a touch darker than it looks wet. So check the scale when it is dry, and remix any step that crept toward its neighbor.' },
      { say: 'Your seven tubes have no black, so add a small tube of ivory black. Keep the strip beside you and hold it against any patch that puzzles you.' },
      {
        say: 'Now the check. Your eye is easily fooled by color, so use two tools that throw the color away.',
        board: {
          title: 'Two ways to see value alone',
          lines: [
            'Squint: detail blurs and only light and dark remain',
            'Take a photo and switch it to black and white',
            'Compare both with your scale, step by step',
            'Do it at the start, the middle and the end',
          ],
        },
      },
      {
        check: {
          ask: 'A red apple and a green leaf look very different. In a black-and-white photo they become the same gray. What does that tell you?',
          replies: [
            'The photo is wrong',
            'They have the same value, so in the painting they will blend unless you change one',
            'One of them should be painted gray',
          ],
          right: 1,
          why: 'Different hues can share a value. If you want them to separate, change the value or an edge, not just the color.',
        },
      },
      {
        say: 'Here is the worked case. A pear, a cup and a cloth under one lamp. Before any color, paint the whole thing in gray. This is a grisaille.',
        board: {
          title: 'The gray underpainting, step by step',
          lines: [
            '1. Draw the shapes with thinned dark paint',
            '2. Block the shadow shapes with a dark gray',
            '3. Block the lit shapes with a light gray',
            '4. Add the middle grays where form turns',
            '5. Let it dry; color goes over it in later layers',
          ],
        },
      },
      { say: 'Use a big brush and keep it loose. Edges and small shapes come later. At this stage you are placing masses of light and dark, nothing more.' },
      { say: 'Why paint gray first? You solve the hardest problem, light and dark, with no color to distract you. Then thin color over it keeps those values.' },
      {
        say: 'Now the mistakes people really make. Learn their names and you will catch them on your own panels.',
        board: {
          title: 'Three value mistakes',
          lines: [
            'Timid values: everything in the middle grays',
            'Darks too dark too early, so nothing is left to deepen',
            'A lit patch painted darker than a nearby shadow',
            'Fix: compare each patch with its neighbor and the scale',
          ],
        },
      },
      {
        check: {
          ask: 'Your underpainting looks flat. Every patch is between steps 4 and 6 on your scale. What is the best fix?',
          replies: [
            'Add more detail',
            'Use brighter colors',
            'Push the shadows down to steps 2 and 3 and the lights up to 7 and 8',
            'Start a new panel in color',
          ],
          right: 2,
          why: 'Flatness is a compressed value range. Widening it, darker darks and lighter lights, brings the form back before you add any color or detail.',
        },
      },
      { say: 'Do not rush this layer. Twenty minutes of gray now saves hours of repainting, because you are solving the hardest problem while it is still cheap.' },
      { say: 'Group your values into two families. Everything in the light stays lighter than everything in shadow. Break that rule on purpose, never by accident.' },
      {
        solve: {
          title: 'Mixing a middle gray',
          prompt: 'Your light gray is 1 part black to 4 parts white by volume. You need 30 mL of it for a large shadow. How many mL of black?',
          answer: 6,
          unit: 'mL',
          hints: [
            'Add the parts first: 1 + 4 = 5 parts in all.',
            'One part is 30 mL ÷ 5 = 6 mL, and black is one part.',
          ],
          solution: 'Parts in all: 1 + 4 = 5. One part: 30 ÷ 5 = 6 mL. Black is 1 part, so 6 mL, and white is 4 parts, 24 mL.',
          after: 'Mix a little more than you think you need. Matching a gray a second time is harder than mixing extra.',
        },
      },
      {
        lab: {
          title: 'A gray underpainting on a test patch',
          at: 0,
          intro: 'Come to the demonstration table. A small primed panel holds a pencil sketch of the pear and cup, and a jar of mixed grays waits beside it.',
          steps: [
            {
              do: 'Block in the shadow shapes with the dark gray',
              see: 'The pear and the cup each get a dark shape on the side away from the lamp, and the cast shadows join them. The panel already looks solid.',
            },
            {
              do: 'Fill the lit shapes with the light gray',
              see: 'The lit sides jump forward. The white of the ground shows through here and there, and you let it. Brush strokes stay loose.',
            },
            {
              do: 'Switch the camera to black and white',
              ask: 'On the screen, the cup’s lit side and the pear’s shadow look the same gray. What do you do?',
              replies: [
                'Leave it: the objects are different colors',
                'Lighten the cup or darken the pear’s shadow until they separate',
                'Add a black outline around both',
              ],
              right: 1,
              why: 'The photo shows what squinting shows: two patches that fight. Change one value so that light and shadow families stay apart.',
            },
            {
              do: 'Glaze a thin transparent color over one half',
              see: 'On the glazed half the gray shows through as a soft, warm tone, and every value stays where you set it. That is the payoff of the underpainting.',
            },
          ],
          record: 'In your own words: what problem did the gray layer solve, and how did the black-and-white check help?',
          after: 'Painters have used this method for centuries. You decide value once, then color rides on top.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three checks you will run on a painting’s values before you add color.',
          example: 'Squint at it. Photograph it in black and white. Hold my value scale next to the darkest and lightest patches.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: build the ruler, check values with a squint and a gray photo, and settle light against dark before color.' },
    ],
    recap: [
      'A nine-step value scale from black to white is a ruler you can hold against any patch of a painting.',
      'Check values by squinting and by switching a photo of the painting to black and white.',
      'A gray underpainting settles light and shadow first; thin color over it keeps those values.',
      'Flat paintings usually have a compressed range: widen the darks and lights, and keep lit areas lighter than shadow.',
    ],
    words: [
      { term: 'value', means: 'how light or dark a color is, apart from its hue' },
      { term: 'value scale', means: 'a row of steps from black through gray to white, used as a ruler' },
      { term: 'grisaille', means: 'a painting or underpainting done in shades of gray' },
      { term: 'compressed range', means: 'values bunched in the middle, with no strong darks or lights' },
      { term: 'value family', means: 'the group of light values or the group of shadow values in a painting' },
    ],
    homework: {
      deed: 'Paint a nine-step value scale and a small gray still life',
      how: '1. On a primed panel or heavy paper, mix black and white into nine grays and paint them as touching one-inch squares, labeled 1 to 9. 2. Light one object with a lamp. Photograph it, then switch the photo to black and white. 3. In about 30 minutes, paint a 5 × 7 inch gray underpainting using only your scale. 4. Photograph your painting in black and white and compare it with the object. Keep both photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'art201-6',
    title: 'Matching color from life',
    minutes: 13,
    goals: [
      'Judge any color by three questions: how warm, how light, how bright',
      'Mix a match by adjusting one thing at a time against a test card',
      'Scale a mixed color up, or tint it, by parts',
    ],
    steps: [
      {
        say: 'Mixing from a recipe is easy. Matching a color you can see on a real apple is the skill. Today you will train the eye and the knife.',
        board: {
          title: 'ART 201 · Lesson 6: Matching color',
          lines: [
            'Three questions: warm or cool, light or dark, bright or dull',
            'Test card, side by side with the object',
            'Change one thing at a time',
            'Write the recipe; scale it by parts',
          ],
        },
      },
      { say: 'Every color has three properties. Ask about them in order and your guess lands close. Which way does it lean, how light is it, and how strong is it?' },
      {
        say: 'Here they are, with a green apple as the example. Say them out loud when you look at a color. It sounds silly and it works.',
        board: {
          title: 'The three questions',
          lines: [
            'Temperature: warmer or cooler than the color beside it?',
            'Value: lighter or darker? Use your scale',
            'Saturation: brighter or duller than a tube color?',
            'The apple: a warm, mid-light, medium-bright green',
            'Start with your best guess, then refine',
          ],
        },
      },
      { say: 'Most colors in life are duller than you expect. Beginners mix too bright. When a mix looks garish, add a little of its complement and it settles.' },
      {
        check: {
          ask: 'Your mixed green is the right value and temperature but looks too bright next to the real apple. What do you add?',
          replies: [
            'A small touch of red, its complement',
            'More yellow',
            'A big dab of white',
          ],
          right: 0,
          why: 'A little of the complement lowers saturation without changing value much. White would lighten it and more yellow would make it brighter and warmer.',
        },
      },
      {
        say: 'Now the method. A test card is a scrap of the ground you paint on. Mix, brush a patch on the card, and hold it beside the object.',
        board: {
          title: 'Matching, step by step',
          lines: [
            '1. Ask the three questions and mix a first guess',
            '2. Paint a patch on a test card of your ground',
            '3. Hold it next to the object, in the same light',
            '4. Change ONE thing: value, temperature or saturation',
            '5. Repeat; write the recipe when it matches',
          ],
        },
      },
      { say: 'Mix with a palette knife, not a brush. It blends cleanly, wastes less paint and lets you scoop exactly the amount you want to add.' },
      { say: 'Change only one thing at a time. If you add white and blue and red together, you will not know which one fixed it, and you cannot repeat it.' },
      { say: 'Remember that acrylic dries a shade darker. Mix a hair lighter than your target, or let the test card dry for a minute before you judge.' },
      { say: 'Do this with a real object in front of you. A photo has its own color shifts, and a screen adds light of its own, so it is a poor thing to match.' },
      { say: 'Light matters too. Look at the object and the card under the same lamp. A warm bulb makes everything yellower, and the card follows the object.' },
      {
        say: 'Colors also borrow from their neighbors. A white cup beside a red cloth picks up a warm blush on the side facing the cloth. Paint it.',
        board: {
          title: 'Colors borrow from neighbors',
          lines: [
            'A white cup near red cloth: a warm pink on that side',
            'Shadows lean toward the cool side of the light',
            'A wood table: orange, a little blue, and white',
            'Reflected color is usually soft, never a hard shape',
          ],
        },
      },
      {
        check: {
          ask: 'A wood tabletop mixes as orange plus a touch of blue plus white. The match is too orange. What is the best adjustment?',
          replies: [
            'Add yellow',
            'Add a little more blue, a tiny bit at a time',
            'Add black',
            'Throw it out and start over with red',
          ],
          right: 1,
          why: 'Blue is orange’s complement, so a bit more lowers the orange without a big change in value. Black would deaden it and more yellow would make it brighter.',
        },
      },
      {
        solve: {
          title: 'Tinting a color by parts',
          prompt: 'You matched a leaf green and want a lighter tint for the cloth: 1 part green to 3 parts white. You have 12 mL of the green. How many mL of white do you add?',
          answer: 36,
          unit: 'mL',
          hints: [
            'The ratio is 1 part green to 3 parts white, so white is three times the green.',
            'Three times 12 mL is the amount of white.',
          ],
          solution: 'The tint is 1 : 3, green to white. With 12 mL of green, white = 3 × 12 = 36 mL. You make 48 mL of tint in all.',
          after: 'That is a lot of tint from a little green, which is why white goes in a little at a time.',
        },
      },
      {
        lab: {
          title: 'Matching an apple’s green',
          at: 0,
          intro: 'Come to the demonstration table. A green apple sits under the lamp with a test card, a palette and the seven tubes next to it.',
          steps: [
            {
              do: 'Ask the three questions of the apple',
              see: 'Compared with the blue cloth beside it, the apple is warm. It is mid-light on the lit side and medium bright, duller in the shadow.',
            },
            {
              do: 'Mix a first guess and paint a patch on the card',
              see: 'Lemon yellow and a little phthalo blue make a clean, bright green. Next to the apple the card is cooler and brighter. It is not a match yet.',
            },
            {
              do: 'Fix one thing: the temperature',
              ask: 'The patch is cooler than the apple. What do you adjust first?',
              replies: [
                'Add a bit more yellow',
                'Add white',
                'Add black',
              ],
              right: 0,
              why: 'Yellow warms a green. Fix temperature first, then check value and saturation. White and black change value and are the wrong first move.',
            },
            {
              do: 'Dull it with a tiny touch of red',
              see: 'The bright patch settles into a green that sits quietly beside the apple. Held next to it, the edges of the card almost vanish.',
            },
          ],
          record: 'In your own words: which of the three questions did you fix first, and how did you know when to stop?',
          after: 'Warm first, then value, then dullness. Do it in that order and your matches arrive in three or four tries.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own three-question routine for a color you want to match, with one tip for each question.',
          example: 'Warm or cool: compare with the color beside it. Light or dark: use my scale. Bright or dull: compare with a tube.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: ask three questions, fix one thing at a time on a test card, and write the recipe so you can make it again.' },
    ],
    recap: [
      'Judge a color by temperature, value and saturation, in that order, then mix a first guess.',
      'Paint a patch on a test card of the same ground and hold it beside the object in the same light.',
      'Change only one thing at a time; dull a too-bright mix with a touch of its complement.',
      'Acrylic dries darker, so mix a hair light; scale or tint recipes by parts.',
    ],
    words: [
      { term: 'temperature', means: 'how warm or cool a color leans' },
      { term: 'saturation', means: 'how bright or dull a color is' },
      { term: 'test card', means: 'a scrap of your ground used to try a mix against the real thing' },
      { term: 'tint', means: 'a color lightened with white' },
      { term: 'reflected color', means: 'color an object picks up from a neighbor near it' },
    ],
    homework: {
      deed: 'Match three colors from objects in your home',
      how: '1. Pick three things at home: something green, something brown, something with a soft color like a mug. 2. For each, ask the three questions and write them down. 3. Mix a match on a palette, paint a patch on a test card, hold it next to the object under one lamp, and adjust one thing at a time. 4. Label each card with its recipe in parts and photograph the cards beside the objects.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'art201-7',
    title: 'Edges, checking the drawing and corrections',
    minutes: 12,
    goals: [
      'Use hard, soft and lost edges to describe form and focus',
      'Check the drawing with a mirror, a flipped photo and measuring',
      'Fit a reference photo to a panel without stretching it',
    ],
    steps: [
      {
        say: 'Two things ruin a good start. Every edge looks the same, or a shape is a little off and nobody noticed. Today is how to fix both.',
        board: {
          title: 'ART 201 · Lesson 7: Edges and checks',
          lines: [
            'Hard, soft and lost edges',
            'Where the eye goes: the sharpest edge',
            'Checks: mirror, flipped photo, measuring',
            'Fitting a reference to the panel',
          ],
        },
      },
      {
        say: 'An edge is where one shape meets another. Painters use three kinds, and mixing them is what makes a flat shape look like a round thing in air.',
        board: {
          title: 'Three kinds of edge',
          lines: [
            'Hard: a crisp line between two shapes',
            'Soft: the shapes blur into each other',
            'Lost: the edge disappears, similar values meet',
            'Hard edges pull the eye; soft ones let it rest',
            'Where form turns away, the edge goes soft',
          ],
        },
      },
      { say: 'Look at the pear. Its edge against the dark cloth is crisp. Where its shadow slips into the table you can hardly find the edge. Both are right.' },
      { say: 'Squint at a real pear and watch. Some edges stay sharp and some melt away completely. You are not inventing the difference, you are noticing it.' },
      { say: 'Use your sharpest edges where you want the viewer to look: on the main object, the lit rim, the point of contrast. Soften the rest.' },
      {
        check: {
          ask: 'Every edge in your painting is crisp, and the whole picture feels stiff and cut out. What is the best change?',
          replies: [
            'Make every edge softer',
            'Keep a few crisp edges on the focus and soften or lose the others',
            'Add outlines to the soft ones',
          ],
          right: 1,
          why: 'Variety does the work. A few crisp edges where you want attention and softer ones elsewhere describe form and guide the eye. All soft is mush; all hard is stiff.',
        },
      },
      { say: 'To soften an edge in acrylic, work while it is wet with a clean damp brush, or glaze a thin tone over it. Oil blends longer, but the idea is the same.' },
      {
        say: 'Now catching drawing errors. After an hour at an easel your eye gets used to its own mistakes, so you must trick it into seeing the picture fresh.',
        board: {
          title: 'Four ways to see the drawing fresh',
          lines: [
            'Look at the painting in a mirror',
            'Flip a photo of it left to right on your phone',
            'Turn it upside down for a minute',
            'Step back ten feet, or leave the room and return',
          ],
        },
      },
      { say: 'Do these checks early and often. A drawing error found at the block-in stage costs a minute. Found at the highlights, it can cost the painting.' },
      { say: 'In a mirror a crooked bowl or a leaning pear jumps out in a second. The flipped image reads as new, so your brain has nothing to defend.' },
      {
        say: 'Measuring was part of Drawing I. It works with a brush too. Hold it at arm’s length, lock your elbow, and compare one length to another.',
        board: {
          title: 'Measuring with a brush',
          lines: [
            'Arm straight, one eye shut, brush handle as a ruler',
            'Pick a unit: the width of the cup at the rim',
            'How many units tall is the pear? How far apart?',
            'Compare with the painting: same count?',
          ],
        },
      },
      {
        say: 'If you work from a photo, it rarely has the same proportions as your panel. Do not stretch it. Scale it and crop it.',
        board: {
          title: 'Fitting a reference to a panel',
          lines: [
            'Scale the photo until it covers the panel on both sides',
            'The side that runs over is cropped, not squeezed',
            'Crop to give the main object room to breathe',
            'Mark the crop on the print, or a grid, and work from that',
          ],
        },
      },
      {
        check: {
          ask: 'A 4 × 6 inch photo is scaled to fit an 8 × 10 inch panel with no empty space. What happens?',
          replies: [
            'It fits exactly',
            'The photo has to be squeezed to 8 × 10',
            'It must be cropped on the long side',
            'The panel must be cut down to 8 × 12',
          ],
          right: 2,
          why: 'The photo’s shape is 2 : 3 and the panel’s is 4 : 5. Scaled to cover the short side, the long side runs over and is cropped. Squeezing distorts the picture.',
        },
      },
      {
        solve: {
          title: 'How much is cropped?',
          prompt: 'A 4 × 6 inch photo is scaled by 2 so its short side is 8 inches, to cover an 8 × 10 inch panel. How many inches of its long side are cropped?',
          answer: 2,
          unit: 'inches',
          hints: [
            'Scaled by 2, the 6 inch side becomes 12 inches.',
            'The panel’s long side is 10 inches, so subtract.',
          ],
          solution: 'The short side 4 × 2 = 8 inches fits the panel. The long side 6 × 2 = 12 inches, but the panel is 10. 12 − 10 = 2 inches are cropped.',
          after: 'Two inches is a real choice. Decide on purpose which two inches to lose.',
        },
      },
      {
        lab: {
          title: 'Soften, sharpen, then check in the mirror',
          at: 0,
          intro: 'Come to the demonstration table. A half-painted still life stands on an easel with a hand mirror beside it. Something in it is off.',
          steps: [
            {
              do: 'Hold the hand mirror to the painting',
              see: 'In the mirror the bowl leans left and the pear is too far from the cup. You could not see it at the easel.',
            },
            {
              do: 'Measure the pear against the cup’s width with the brush',
              ask: 'The pear is three cup-widths tall in the setup and four in the painting. What is wrong?',
              replies: [
                'The pear is drawn too tall',
                'The pear is drawn too short',
                'The cup is painted too dark',
              ],
              right: 0,
              why: 'Four units against three means the painted pear is a third too tall. Measuring puts a number on what the eye only senses.',
            },
            {
              do: 'Scrape and repaint the pear’s top while the paint is wet',
              see: 'The wet paint wipes off with a rag and a palette knife. You restate the shape at its true height in a few strokes.',
            },
            {
              do: 'Soften the shadow edge with a damp brush',
              see: 'The shadow side melts into the table while the crisp rim against the cloth stays sharp. The pear now sits in space.',
            },
          ],
          record: 'In your own words: which check caught the problem, and how did you fix it?',
          after: 'Check early, when a mistake costs a few strokes. Late in a painting a drawing error costs the whole thing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write which edges you will keep sharp in your next painting, which you will soften, and why.',
          example: 'Sharp on the pear’s lit rim, soft where its shadow meets the table, lost where the cup meets the dark cloth.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: vary your edges to guide the eye, and trick your eye with a mirror and a measuring brush while mistakes are cheap.' },
    ],
    recap: [
      'Use hard edges where you want attention, soft where form turns away, and lost where values meet.',
      'Look at the painting in a mirror, upside down, or as a flipped photo to see its drawing errors.',
      'Measure with a brush at arm’s length, using one length as the unit.',
      'Scale a reference photo to cover the panel and crop the extra; never stretch it.',
    ],
    words: [
      { term: 'hard edge', means: 'a crisp, sharp boundary between two shapes' },
      { term: 'soft edge', means: 'a boundary where two shapes blend into each other' },
      { term: 'lost edge', means: 'a boundary that disappears because the values are the same' },
      { term: 'crop', means: 'to cut away the outer part of an image to fit a frame' },
      { term: 'proportion', means: 'the size of one part compared with another' },
    ],
    homework: {
      deed: 'Check a painting with a mirror and fix one error',
      how: '1. Take any painting or study you have made, or paint a quick 5 × 7 of one object. 2. Look at it in a bathroom or hand mirror, then photograph it and flip the photo. 3. Write down the two biggest drawing errors you see. 4. Fix one of them and soften one hard edge. 5. Photograph before and after side by side, with a one-line note on what changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'art201-8',
    title: 'When a painting goes wrong: troubleshooting',
    minutes: 12,
    goals: [
      'Name the cause of the common painting problems: mud, chalk, streaks and cracks',
      'Choose the right fix: wipe, wait, repaint or start over',
      'Run a short end-of-session check so problems do not pile up',
    ],
    steps: [
      {
        say: 'Every painter has a drawer of failures. The difference between a beginner and a pro is not fewer failures. The pro knows the cause and the fix.',
        board: {
          title: 'ART 201 · Lesson 8: Troubleshooting',
          lines: [
            'Problem, cause, fix',
            'Mud, chalk, streaks, cracks',
            'Wipe, wait, repaint, or start over',
            'An end-of-session check',
          ],
        },
      },
      {
        say: 'Here is the chart I keep taped by my easel. Learn the causes and the fixes follow.',
        board: {
          title: 'Common problems and their causes',
          lines: [
            'Mud: too many pigments mixed, overworking, dirty water',
            'Chalky color: too much white in the mix',
            'Streaky coverage: thin paint, or a transparent color',
            'Cracks: thick paint on a flexible base; in oil, lean over fat',
            'Sticky or peeling: skipped priming, or an oily surface',
          ],
        },
      },
      { say: 'Mud is the most common one: dull gray-brown. Each pigment you add cancels a little of the others, so more mixing means less color.' },
      { say: 'Painters call fussing over one spot being precious, and it is how mud is made. A bold stroke left alone usually looks fresher.' },
      { say: 'Prevent mud with fewer pigments, a clean brush between colors, and by not stroking the same wet spot again and again. Lay a stroke and leave it.' },
      {
        check: {
          ask: 'A passage you reworked four times has turned a dull brown-gray. What is the most likely cause?',
          replies: [
            'The gesso was too thin',
            'Overworking mixed the wet layers together and the colors cancelled each other',
            'The paint was too fresh',
          ],
          right: 1,
          why: 'Going back and forth drags colors into each other and they cancel into mud. Let it dry, then paint a clean opaque layer over it.',
        },
      },
      { say: 'Chalky color comes from too much white, which lightens but also weakens. For a light color, start with a light pigment such as lemon yellow.' },
      { say: 'Streaks usually come from a transparent color, such as a dark red or blue, painted thinly. Mix in an opaque color, or build two or three coats.' },
      {
        say: 'Now, the decision. When you spot a problem, you have four choices. The right one depends on how wet the paint is and how big the problem is.',
        board: {
          title: 'Wipe, wait, repaint or start over',
          lines: [
            'Wipe: wet paint, small problem; rag or palette knife',
            'Wait: paint half dry; leave it and come back',
            'Repaint: dry paint; an opaque layer over it',
            'Start over: a base problem, like no priming',
            'Never scrub half-dry paint: it tears and muddies',
          ],
        },
      },
      { say: 'Acrylic dries fast, so wiping works for minutes only. After that it is a plastic skin, and the cure is a fresh opaque layer on top.' },
      { say: 'A base problem, such as paint peeling off an oily or glossy surface, cannot be fixed on top. Prime again, or begin on a new panel.' },
      {
        check: {
          ask: 'You notice a wrong shape while the acrylic is still wet, one minute after you painted it. What is the best move?',
          replies: [
            'Paint over it with the same wet color and hope',
            'Wipe it with a damp rag, then restate the shape',
            'Wait a week',
            'Start a new painting',
          ],
          right: 1,
          why: 'Wet acrylic comes off cleanly with a damp rag. After it dries it will not, so act quickly when the paint is wet and the problem is small.',
        },
      },
      {
        say: 'Finally, stop problems early. Take five minutes at the end of each session. It beats a week of repair later.',
        board: {
          title: 'End-of-session check',
          lines: [
            'Step back ten feet and squint',
            'Photograph it and switch to black and white',
            'Write three things to fix next time',
            'Clean brushes; lay out paint for tomorrow',
          ],
        },
      },
      {
        check: {
          ask: 'Why write down three things to fix next time, instead of just remembering them?',
          replies: [
            'It makes the painting dry faster',
            'It is required by the paint maker',
            'The next sitting starts with a plan and no wasted time deciding',
          ],
          right: 2,
          why: 'Tomorrow you will be fresh and forget the details. A short list means the first ten minutes go to fixing, not to wondering what is wrong.',
        },
      },
      {
        lab: {
          title: 'Rescue a muddy patch',
          at: 0,
          intro: 'Come to the demonstration table. Two test patches sit under the lamp: one muddy from overworking, one with a thin red that will not cover.',
          steps: [
            {
              do: 'Look at the muddy patch and describe it',
              see: 'It is a dull gray-brown with drag marks. The bright orange and blue you started with have cancelled each other.',
            },
            {
              do: 'Let it dry, then paint a clean opaque layer over it',
              ask: 'Why wait for the muddy layer to dry first?',
              replies: [
                'So the wet paint under does not mix into the new color',
                'So the paint becomes darker',
                'There is no reason',
              ],
              right: 0,
              why: 'Fresh paint over wet mud drags it up into the new color. Over a dry layer, the new stroke stays clean.',
            },
            {
              do: 'Paint the thin red in two coats with opaque orange mixed in',
              see: 'The first coat is still streaky and the second fills it in. With the opaque orange mixed in, the third coat covers evenly.',
            },
            {
              do: 'Compare both patches with the original muddy one',
              see: 'Both repaired patches read clean beside the mud. You spent ten minutes and lost no panel.',
            },
          ],
          record: 'In your own words: write one problem, its cause and the fix you would try first.',
          after: 'Most problems are fixed by waiting, then painting a clean layer. The panic is the expensive part.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write a problem you have had on a painting, what caused it and what you would do next time.',
          example: 'My greens went muddy because I kept going back into them wet. Next time I will lay the stroke and leave it.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: name the cause, pick wipe, wait, repaint or start over, and check your work at the end of every session.' },
    ],
    recap: [
      'Mud comes from too many pigments or overworking; chalk from too much white; streaks from thin or transparent paint.',
      'Wipe wet paint, wait on half-dry paint, repaint over dry paint with an opaque layer, and start over for a base problem.',
      'Never scrub half-dry paint, and never fix a priming problem from the top.',
      'End each session by stepping back, photographing in black and white, and writing three fixes.',
    ],
    words: [
      { term: 'mud', means: 'dull gray-brown color that comes from too much mixing or overworking' },
      { term: 'chalky', means: 'weak, pale color that comes from too much white' },
      { term: 'opaque', means: 'paint that covers what is under it' },
      { term: 'transparent', means: 'paint you can see through, which lets layers beneath show' },
      { term: 'overworking', means: 'painting back into the same area until the colors go dull' },
    ],
    homework: {
      deed: 'Fix a painting problem and write a trouble log',
      how: '1. Take a painting or study with a problem, or make a quick 5 × 7 and overwork one patch on purpose until it goes muddy. 2. Write the problem, its likely cause and the fix you will try. 3. Let it dry, then repaint with a clean opaque layer. 4. Photograph before and after. 5. Keep a one-page trouble log with the problem, cause, fix and result for what you tried.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'art201-9',
    title: 'A commission: scoping, quoting and agreeing',
    minutes: 13,
    goals: [
      'Ask the questions that define a commissioned painting before you start',
      'Work out a fair quote from hours, a rate and materials',
      'Write a short, clear message that quotes and sets terms',
    ],
    steps: [
      {
        say: 'Unit three is the work as paid painters do it today. Many working painters earn part of their living from commissions, paintings someone orders.',
        board: {
          title: 'ART 201 · Lesson 9: Commissions',
          lines: [
            'A commission: a painting someone asks you to make',
            'Scope it: the questions to ask first',
            'Quote it: hours, rate and materials',
            'Agree it in writing: price, deposit, revisions',
          ],
        },
      },
      { say: 'Our case today is simple and common. A neighbor, Dana, wants a portrait of her dog Biscuit as a birthday gift for her mother.' },
      {
        say: 'Before you name a price you need to know what you are pricing. Ask these questions, and write the answers down.',
        board: {
          title: 'Scoping questions',
          lines: [
            'What is the subject, and what photo will you use?',
            'What size, and what medium?',
            'When is it needed? Is there a hard date?',
            'What is the budget she has in mind?',
            'Where will it hang, and who is it for?',
          ],
        },
      },
      { say: 'Most trouble comes from a gap between what the client imagines and what you imagine. Questions close that gap before you pick up a brush.' },
      {
        say: 'One question deserves its own mention: the photo. A picture belongs to whoever took it, so check that the photo is hers or that she has permission.',
        board: {
          title: 'The reference photo',
          lines: [
            'Ask for the original, large, sharp, in good light',
            'It should be her photo, or one she may use',
            'Never paint a stranger’s or a professional’s photo for pay',
            'Ask for two or three angles if she has them',
          ],
        },
      },
      {
        check: {
          ask: 'A client sends a photo of her dog that she found on a photographer’s website. What do you do?',
          replies: [
            'Paint it: it is just a reference',
            'Ask her for a photo she took, or for the photographer’s permission',
            'Change the dog’s color slightly and paint it',
          ],
          right: 1,
          why: 'The photographer owns the photo. Painting it closely for pay can infringe that right. A photo she took, or written permission, keeps the job clean.',
        },
      },
      {
        say: 'Now the quote. Most painters begin with a simple formula: hours times an hourly rate, plus materials. You choose the rate, and it will rise.',
        board: {
          title: 'A simple quote',
          lines: [
            'Hours of work × your hourly rate',
            'Plus materials: panel, paint, gesso, varnish, frame',
            'Example: 6 hours × $25 = $150',
            'Materials $18, so the quote is $168',
            'Round to a clean number and put it in writing',
          ],
        },
      },
      { say: 'Count hours honestly. Include photographing, the drawing, drying time you spend waiting and delivery. Beginners nearly always guess too few hours.' },
      {
        say: 'Next, write the terms down. A short written agreement protects both of you, and it shows you are serious.',
        board: {
          title: 'What goes in the agreement',
          lines: [
            'What: subject, size, medium, from which photo',
            'Price, a deposit up front, and when the rest is due',
            'Delivery date, and what happens if it slips',
            'How many rounds of changes are included',
            'Permission to show the finished work in your portfolio',
          ],
        },
      },
      { say: 'A deposit, commonly about half, covers materials and shows commitment. One round of revisions means small changes are free; big ones cost extra.' },
      { say: 'Settle copyright too. In the U.S., the painter generally keeps it unless they sign it over in writing. The client owns the painting itself.' },
      {
        check: {
          ask: 'A client wants a different pose after you finished the painting, and your terms never mentioned changes. What would have helped most?',
          replies: [
            'A written agreement that states how many revisions are included',
            'A verbal promise',
            'Hoping she does not notice',
          ],
          right: 0,
          why: 'Clear written terms, including a number of revision rounds, say in advance what is included. Without them the job drifts, and so does the relationship.',
        },
      },
      { say: 'For a large job, a mural or a business client, ask a professional about the contract. Today’s message is the small version.' },
      {
        solve: {
          title: 'Quote and deposit',
          prompt: 'You estimate 6 hours at $25 an hour, plus $18 for materials. You ask for half the quote as a deposit. How many dollars is the deposit?',
          answer: 84,
          unit: 'dollars',
          hints: [
            'First the quote: 6 × $25 = $150, then add the $18 for materials.',
            'The quote is $168. Half of that is the deposit.',
          ],
          solution: 'Labor: 6 × 25 = $150. Plus materials $18 gives a quote of $168. A deposit of half is 168 ÷ 2 = $84.',
          after: 'Put both numbers in the message: the total and the deposit. People like knowing exactly what they owe.',
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write a short, friendly message to Dana that quotes the portrait at $168, asks for an $84 deposit, includes one round of revisions and gives a finish date.',
          starter: 'Hi, sure, I can paint your dog. Tell me what you want and I’ll let you know.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Five to twelve sentences', sentences: [5, 12] },
            { name: 'States a price in dollars', uses: '\\$\\s?\\d+' },
            { name: 'Mentions the deposit', uses: 'deposit', flags: 'i' },
            { name: 'Mentions revisions', uses: 'revision|changes', flags: 'i' },
            { name: 'Gives a date', uses: 'ready by|finished by|deliver(ed)? by|done by|within \\d+', flags: 'i' },
          ],
          hints: [
            'Start with thanks, then say what you will paint: the size and the medium.',
            'Give the total, then the deposit and when the rest is due, then the revisions and the date.',
          ],
          solution: 'Hi Dana, thank you for asking me to paint Biscuit. I would be glad to. An 8 by 10 inch acrylic portrait from your photo is $168. That covers about six hours of work and the materials. I ask for an $84 deposit to start, and the rest when you approve the finished painting. The price includes one round of revisions. I will have it ready by March 15. Please send the clearest photo you have, and confirm you took it or may use it. Does that sound good to you?',
          review: 'The professor looks for a clear price, a deposit, a stated number of revisions, a date, a friendly tone and a request for a usable photo.',
          after: 'That is the whole business message. Short, clear, kind, and every number in it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the five questions you would ask a new client before quoting a painting.',
          example: 'What is the subject and photo? What size and medium? When is it needed? What is the budget? Who is it for and where will it hang?',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: ask first, quote with hours and materials, and write the terms down so everyone knows the plan.' },
    ],
    recap: [
      'Scope a commission by asking about subject, photo, size, medium, date, budget and where it will hang.',
      'A simple quote is hours times your rate, plus materials; count every hour honestly.',
      'Write the price, deposit, delivery date, revisions and portfolio permission down; the client needs a photo they may use.',
      'For large jobs, ask a professional about the contract.',
    ],
    words: [
      { term: 'commission', means: 'a painting that a client orders from an artist' },
      { term: 'scope', means: 'what a job includes: its size, subject, time and limits' },
      { term: 'quote', means: 'a price you state to a client before the work begins' },
      { term: 'deposit', means: 'part of the price paid in advance to start the work' },
      { term: 'revisions', means: 'rounds of changes the client may ask for' },
      { term: 'copyright', means: 'the legal right to copy and sell images you make' },
    ],
    homework: {
      deed: 'Write a quote and terms for an imagined commission',
      how: '1. Imagine a friend wants a small painting of a pet, place or object. Write the five scoping questions and answer them as the friend might. 2. Estimate your hours honestly and pick an hourly rate. Add materials from your own supplies. 3. Write the quote and a half deposit. 4. Write a half-page message with the price, deposit, date, revisions and photo rule. 5. Save it as a document. No money changes hands.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'art201-10',
    title: 'Reading labels, safety sheets and the studio budget',
    minutes: 13,
    goals: [
      'Read a paint tube’s label: pigment name, lightfastness, grade and cautions',
      'Find what you need on a safety data sheet',
      'Work out what a painting really costs to make',
    ],
    steps: [
      {
        say: 'Professionals read labels. It keeps them safe, it keeps their work from fading, and it keeps them from overspending. Today you learn to read them.',
        board: {
          title: 'ART 201 · Lesson 10: Labels and budget',
          lines: [
            'Tube labels: pigment, lightfastness, grade',
            'Cautions and the AP seal',
            'The safety data sheet (SDS)',
            'What a painting costs to make',
          ],
        },
      },
      { say: 'Our case: you are buying a starter set of acrylics for a shared apartment, and you want paints that last and are safe around roommates.' },
      {
        say: 'Pick up a tube. The front names the color, but the small print tells the truth. Here is what to find.',
        board: {
          title: 'Reading a tube',
          lines: [
            'Name: a brand’s own name, e.g. Cadmium Red Medium',
            'Pigment code: PR108, PB29, PW6, PBk9',
            'Lightfastness: ASTM I or II is permanent enough',
            'Series: the price tier, based on the pigment’s cost',
            'Grade: student or artist, and the cautions',
          ],
        },
      },
      { say: 'The pigment code is the same everywhere. PB29 is ultramarine blue in any brand. Compare codes and you can tell two tubes are the same color.' },
      { say: 'Lightfastness says how well a color resists fading in light. A rating of ASTM I or II is the standard for paintings meant to hang for years.' },
      {
        check: {
          ask: 'A tube is labeled “Cadmium Red Hue”. What does “Hue” most likely mean?',
          replies: [
            'It contains extra cadmium',
            'It imitates cadmium red with other, usually cheaper, pigments',
            'It is oil, not acrylic',
          ],
          right: 1,
          why: 'Hue on a tube means the color is matched with other pigments, so it is usually cheaper and often less strong. The pigment code tells you what is really in it.',
        },
      },
      { say: 'Student grade paint has less pigment and more filler, and costs less. Artist grade is stronger and mixes cleaner. For practice, student grade is fine.' },
      { say: 'Series, grade and rating all show up in price. Knowing them is how a pro buys well: spend on the colors you use most and save on the rest.' },
      {
        say: 'Now safety. You know some pigments are toxic. The label, the seal and the safety data sheet tell you what to do about it.',
        board: {
          title: 'Safety on the label',
          lines: [
            'AP seal: certified non-toxic by a toxicologist’s review',
            'ASTM D4236: the U.S. standard for art-material cautions',
            'A caution label means a health hazard: read and follow it',
            'Cadmium, cobalt: keep off skin; do not sand or spray dry paint',
            'Keep art supplies away from children and food',
          ],
        },
      },
      {
        say: 'For anything you are unsure of, find the safety data sheet, the SDS. Most makers post one for each product on their website, free.',
        board: {
          title: 'A safety data sheet: where to look',
          lines: [
            'Section 2: hazards of the product',
            'Section 4: first aid',
            'Section 7: handling and storage',
            'Section 8: protection and ventilation',
            'Section 13: how to dispose of it',
          ],
        },
      },
      { say: 'Wipe brushes on a paper towel first. Never pour paint or solvent down a drain; take solvents and soaked rags to a hazardous waste drop-off.' },
      {
        check: {
          ask: 'You want to know how to store and dispose of a jar of mineral spirits. Which source is best?',
          replies: [
            'A friend’s opinion',
            'The color on the jar',
            'The safety data sheet, sections on storage and disposal',
          ],
          right: 2,
          why: 'The SDS is written for exactly this. It lists hazards, storage, protection and disposal, and the maker has to stand behind it.',
        },
      },
      {
        say: 'Last, the budget. A pro knows what a painting costs. Add up every part, and you will price honestly and stop being surprised.',
        board: {
          title: 'Cost of one painting',
          lines: [
            'Support: panel or canvas',
            'Paint used: a tube’s price divided by paintings it makes',
            'Gesso, brushes, varnish: a small share each',
            'Frame, hanging hardware, packing',
            'Keep it all in a simple spreadsheet or notebook',
          ],
        },
      },
      {
        solve: {
          title: 'What a painting costs',
          prompt: 'One painting uses a $3.50 panel, a share of a $14 tube of cadmium red that makes 8 paintings, and a $12 frame. What is the cost of the painting in dollars?',
          answer: 17.25,
          unit: 'dollars',
          hints: [
            'The tube’s share is $14 ÷ 8 paintings.',
            'Add the panel, the tube’s share and the frame.',
          ],
          solution: 'Tube share: 14 ÷ 8 = $1.75. Total: 3.50 + 1.75 + 12 = $17.25.',
          after: 'That is before your time. Add the hours from last lesson and you have a real price.',
        },
      },
      {
        lab: {
          title: 'Reading three tubes',
          at: 0,
          intro: 'Come to the demonstration table. Three tubes of acrylic lie in a row. Let us read their labels together.',
          steps: [
            {
              do: 'Read the Cadmium Red Medium tube',
              see: 'It says: Pigment PR108. Lightfastness ASTM I. Series 4. A line saying it conforms to ASTM D4236. A caution about cadmium, which should not be sanded or sprayed.',
            },
            {
              do: 'Read the tube marked “Ultramarine Blue”',
              ask: 'Its label shows PB29 and ASTM I, Series 1. How does it compare in price with the cadmium?',
              replies: [
                'It is probably cheaper: a lower series',
                'It is probably more expensive',
                'You cannot tell anything from a series',
              ],
              right: 0,
              why: 'Many makers print a series, a price tier set by the pigment’s cost. Series 1 is the cheapest, and cadmium sits much higher. Series numbers differ from brand to brand, so compare within one brand.',
            },
            {
              do: 'Read the tube marked “Student Red Hue”',
              see: 'No pigment you know by name, a rating of ASTM II, a lower price and a thinner look when brushed out next to the cadmium.',
            },
            {
              do: 'Choose a tube for a painting meant to hang for years',
              ask: 'Which tube should you pick for a painting that will hang in a bright room?',
              replies: [
                'One with no lightfastness rating',
                'One rated ASTM III',
                'One rated ASTM I or II',
              ],
              right: 2,
              why: 'ASTM I and II are the ratings for good lightfastness. Lower ratings fade in bright light, which spoils a painting meant to last.',
            },
          ],
          record: 'In your own words: what three things on a tube’s label would you check before buying it?',
          after: 'Three tubes, three minutes, and now you know what each is and what it costs.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would choose between a cheap tube and an expensive one for a painting you plan to sell.',
          look: ['lightfastness', 'pigment', 'grade', 'price'],
          model: 'I would check the pigment code and lightfastness rating. For a painting I sell it should be ASTM I or II, and an artist-grade tube gives stronger color. For practice, cheaper student paint is fine.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: read the label, check the sheet when unsure, and know what each painting costs before you set a price.' },
    ],
    recap: [
      'A tube’s label gives the pigment code, lightfastness (ASTM I or II is permanent enough), series, grade and cautions.',
      '“Hue” on a tube means a cheaper stand-in; the pigment code tells what is really in it.',
      'The AP seal and ASTM D4236 labels mark safety; the safety data sheet covers hazards, storage and disposal.',
      'Add up panel, paint share, supplies and frame to find what a painting costs.',
    ],
    words: [
      { term: 'pigment code', means: 'a standard letter and number naming a pigment, such as PB29' },
      { term: 'lightfastness', means: 'how well a color resists fading in light' },
      { term: 'series', means: 'a price tier printed on many tubes, based on the pigment’s cost' },
      { term: 'student grade', means: 'paint with less pigment and more filler, at a lower price' },
      { term: 'safety data sheet', means: 'a maker’s document on a product’s hazards, handling and disposal (SDS)' },
      { term: 'AP seal', means: 'a mark meaning a toxicologist reviewed the product and found it non-toxic' },
    ],
    homework: {
      deed: 'Read your paint labels and cost one painting',
      how: '1. Take every tube, jar or bottle of paint and medium you own, or look at paints in an art store. 2. For five of them, write the name, pigment code, lightfastness, series and any caution. 3. Find one safety data sheet online from a maker’s website and note what it says about disposal. 4. Make a simple list of what one small painting costs you. 5. Keep it as a page or spreadsheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'art201-11',
    title: 'Photographing and documenting finished work',
    minutes: 12,
    goals: [
      'Photograph a painting square, even and free of glare with a phone',
      'Prepare an image to an entry’s size and name your files',
      'Keep an inventory sheet that records each painting',
    ],
    steps: [
      {
        say: 'A show, a gallery and a client will see your photo before they see your painting. A good picture of good work is part of the job.',
        board: {
          title: 'ART 201 · Lesson 11: Documenting work',
          lines: [
            'Square, even light, no glare',
            'Crop, resize, name your files',
            'The inventory sheet',
            'What a call for entry asks',
          ],
        },
      },
      { say: 'Our case: a local library is taking entries for a small show. The form asks for a photo of each painting. Yours has a bright glare bar across the top.' },
      {
        say: 'Phone cameras are good enough. What matters is the setup. Do these things and your picture will look professional.',
        board: {
          title: 'Photographing a painting',
          lines: [
            'Hang it flat on a wall, or stand it on an easel, upright',
            'Camera level and centered, facing the painting straight on',
            'Use daylight from a window, or open shade, never flash',
            'Turn on the phone’s grid and line up its edges',
            'Shoot at the highest quality, with filters off',
          ],
        },
      },
      { say: 'Glare is the main enemy. Light from the front bounces off the paint’s surface straight into the lens, especially off varnish or thick paint.' },
      {
        say: 'To avoid glare, light the painting from both sides at about forty-five degrees. If you use a window, put the window to the painting’s side.',
        board: {
          title: 'Lighting the painting',
          lines: [
            'Two lamps or windows, one each side, at about 45°',
            'Same strength, same color of bulb',
            'No lamp behind the camera shining straight at it',
            'Turn off room lights that add a color cast',
          ],
        },
      },
      {
        check: {
          ask: 'Your photo has a white glare bar near the top of the painting. What is the likely cause?',
          replies: [
            'A light shining straight at the painting from near the camera',
            'The painting was not dry',
            'The canvas is too large',
          ],
          right: 0,
          why: 'Light from near the camera bounces off the paint’s surface straight back into the lens. Move the lights to the sides at about 45° and the bar goes away.',
        },
      },
      { say: 'Test shots cost nothing. Take five, compare them, and keep the best. Nobody ever got a good photograph of a painting on the first try.' },
      { say: 'Keep the camera square to the painting. Tilt it up or down and the picture becomes a trapezoid, wider at one end. Your phone’s grid shows it fast.' },
      { say: 'Zoom in once on the result. Look for dust, fuzz and a crooked corner. Retaking a photo takes a minute, and a bad one can cost you an entry.' },
      { say: 'Check the color against the real painting, side by side. If it looks too yellow or too blue, adjust the white balance in your phone’s photo editor.' },
      {
        say: 'Now prepare the file. Different shows ask for different things, so read the entry details. Typical ones look like this.',
        board: {
          title: 'Preparing an image',
          lines: [
            'Crop to the painting’s edges, with no wall or frame',
            'JPEG is the usual format',
            'Longest side often 1,500 to 3,000 pixels; read the call',
            'Name it: lastname_title_year.jpg',
            'Keep the full-size original as well',
          ],
        },
      },
      {
        say: 'Finally, a record. Every artist needs to know what exists and where it is. A simple sheet is enough, and it saves you at the next show.',
        board: {
          title: 'The inventory sheet',
          lines: [
            'Title and year',
            'Size, height first: 10 × 8 in',
            'Medium: acrylic on panel',
            'Price, and the status: for sale, sold, loaned',
            'The file name of its photo',
          ],
        },
      },
      {
        check: {
          ask: 'Which file name best follows a clear, consistent habit?',
          replies: [
            'IMG_2231.jpg',
            'painting final FINAL new.jpg',
            'reyes_pears-on-blue_2026.jpg',
          ],
          right: 2,
          why: 'A name with your last name, the title and the year sorts well and says what it is. Names like IMG_2231 tell no one anything, and “final new” is a mess by the third try.',
        },
      },
      {
        solve: {
          title: 'Resizing for an entry',
          prompt: 'A painting 8 inches wide and 10 inches tall is cropped to 3,200 pixels wide and 4,000 tall. The entry wants 2,000 pixels on the longest side. How many pixels wide is the resized picture?',
          answer: 1600,
          unit: 'pixels',
          hints: [
            'The longest side goes from 4,000 to 2,000. That is half.',
            'Keep the shape: multiply the width by the same fraction.',
          ],
          solution: 'The scale is 2,000 ÷ 4,000 = 0.5. The width becomes 3,200 × 0.5 = 1,600 pixels. The picture is 1,600 × 2,000.',
          after: 'Resize with the sides locked, so the shape of the painting never changes.',
        },
      },
      {
        lab: {
          title: 'Lighting a painting for the camera',
          at: 0,
          intro: 'Come to the demonstration table. A small painting stands on an easel with two lamps on stands and a phone on a tripod.',
          steps: [
            {
              do: 'Switch on one lamp beside the camera, aimed at the painting',
              see: 'A hard white bar of glare lies across the thick paint at the top, and the shadows are heavy. You cannot judge the colors at all.',
            },
            {
              do: 'Move the lamp to one side only',
              see: 'The glare moves away but the far side now looks darker. The light is uneven, and the texture throws long shadows.',
            },
            {
              do: 'Place a second lamp on the other side, at about 45°',
              ask: 'Why does the second lamp help?',
              replies: [
                'It lights both sides evenly and keeps glare off the lens',
                'It makes the colors brighter',
                'It dries the paint',
              ],
              right: 0,
              why: 'Two matched lamps at an angle give an even light across the surface. Neither one aims straight back at the lens, so glare stays out.',
            },
            {
              do: 'Check the phone’s grid against the painting’s edges',
              see: 'The top edge sits an eighth of an inch off the line. You nudge the tripod down, and the painting’s edges run parallel to the grid.',
            },
          ],
          record: 'In your own words: write the setup you will use at home to photograph a painting, in order.',
          after: 'Two lamps, a level camera and ten minutes. That is better than most galleries’ first snapshots.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the columns of your inventory sheet, and one sample row for a painting you have made.',
          example: 'Title, year, size, medium, price, status, photo. Pears on Blue, 2026, 10 × 8 in, acrylic on panel, $120, for sale, reyes_pears_2026.jpg.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: light from both sides, shoot square, crop and name the file, and keep a record of every painting.' },
    ],
    recap: [
      'Shoot a painting upright and square, in daylight or two lamps at about 45°, with no flash.',
      'Glare comes from a light shining straight at the painting; check the phone’s grid for crooked edges.',
      'Crop to the edges, resize with the shape locked, and name files lastname_title_year.jpg.',
      'Keep an inventory sheet of title, size, medium, price, status and photo.',
    ],
    words: [
      { term: 'glare', means: 'a bright reflection of light off a shiny or thick paint surface' },
      { term: 'white balance', means: 'the camera setting that makes colors look natural under the light' },
      { term: 'crop', means: 'to trim an image to the edges of the work' },
      { term: 'pixels', means: 'the tiny dots that make up a digital image; used to give its size' },
      { term: 'inventory sheet', means: 'a list recording each work you have made and where it stands' },
    ],
    homework: {
      deed: 'Photograph two paintings and start an inventory sheet',
      how: '1. Take two paintings or studies you made, large or small. 2. Hang them on a wall, light them from both sides at an angle, and shoot square with your phone’s grid on and no flash. 3. Crop each to its edges and check the color against the real painting. 4. Name the files lastname_title_year.jpg. 5. Make an inventory sheet with title, year, size, medium, price, status and file name for each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'art201-12',
    title: 'Pricing, invoicing and entering a show',
    minutes: 13,
    goals: [
      'Price a painting by size and work out what you keep after a venue’s cut',
      'Make a clear invoice and keep the records a seller needs',
      'Read a call for entry and decide whether and how to enter',
    ],
    steps: [
      {
        say: 'You can paint, you can quote and you can photograph. The last piece of the working life is the business side: price, paperwork and shows.',
        board: {
          title: 'ART 201 · Lesson 12: Selling and showing',
          lines: [
            'Pricing by size',
            'What the venue keeps',
            'Invoices and records',
            'Calls for entry',
          ],
        },
      },
      { say: 'Our case: a café has offered to hang three of your paintings and will sell them for you. It will take a share of each sale. Let us price one.' },
      {
        say: 'There is no single right price. Two common methods give a starting point, and you adjust from there. Be consistent, and you can explain every number.',
        board: {
          title: 'Two ways to price a painting',
          lines: [
            'By size: width × height in inches × a price per square inch',
            'By time: hours × rate, plus materials, as for a commission',
            'Compare the two and start with the higher',
            'Raise the rate slowly as you sell and show more',
            'Never let one painting’s price depend on who is asking',
          ],
        },
      },
      { say: 'Pricing by size has a virtue: it is fair and easy to explain. A bigger painting costs more. Customers understand that without being told.' },
      { say: 'Do not undercut yourself. If you sell for less on the street than the café asks, nobody will pay the café’s price. Keep the same prices everywhere.' },
      {
        check: {
          ask: 'A friend offers to buy a painting priced at $144 for $80 because they are a friend. What is the best way to respond?',
          replies: [
            'Accept it to avoid awkwardness, and tell nobody',
            'Keep the price the same everywhere, and offer a small gift or a smaller piece',
            'Raise the price for strangers',
          ],
          right: 1,
          why: 'Selling at one price everywhere protects your other buyers and the venues. A gift or a smaller work is a generous way to honor a friendship without breaking your prices.',
        },
      },
      {
        say: 'Most venues take a cut when something sells, often a third to a half. Read the agreement before you sign, and ask what happens to unsold work.',
        board: {
          title: 'Venues and their cut',
          lines: [
            'Many galleries and shops keep about 30% to 50%',
            'Ask: who pays for hanging, insurance and packing?',
            'Ask: how long will the work stay, and when are you paid?',
            'Get it in writing, with a list of the works and prices',
          ],
        },
      },
      {
        solve: {
          title: 'What do you keep?',
          prompt: 'A 12 × 16 inch painting is priced at $0.75 per square inch. The café keeps 40% when it sells. How many dollars do you receive?',
          answer: 86.4,
          unit: 'dollars',
          hints: [
            'Area is 12 × 16 square inches. The price is the area times $0.75.',
            'If the café keeps 40%, you keep 60% of the price.',
          ],
          solution: 'Area: 12 × 16 = 192 sq in. Price: 192 × 0.75 = $144. You keep 60%: 144 × 0.6 = $86.40.',
          after: 'Know your number before you hang the work. Make sure it still pays for the materials and the hours.',
        },
      },
      {
        say: 'When something sells, make an invoice. It is a plain page, and a professional always sends one. It is also your record of the sale.',
        board: {
          title: 'An invoice',
          lines: [
            'Your name and contact details; the date',
            'An invoice number: 001, 002, and so on',
            'The buyer’s name',
            'The work: title, medium, size, price',
            'How and by when to pay; thank them',
          ],
        },
      },
      { say: 'Keep receipts. In the U.S., sales are income and materials may be deductible. Ask a tax professional, and ask about sales tax.' },
      {
        say: 'Finally, shows. Many take entries by a call for entry, or prospectus. It lists the rules, and missing one can mean your work is rejected.',
        board: {
          title: 'Reading a call for entry',
          lines: [
            'Deadline, and the fee, if any',
            'Size, medium and number of works allowed',
            'Image size and file format',
            'Ready to hang: wire on the back, no sawtooth hangers',
            'Dates to deliver and collect, and the venue’s cut',
          ],
        },
      },
      {
        check: {
          ask: 'A call for entry asks for work “ready to hang”. What should you do?',
          replies: [
            'Bring it unframed in a plastic bag',
            'Hang it yourself on the gallery wall',
            'Leave a note asking them to hang it',
            'Attach wire or hangers to the back and make sure it hangs by itself',
          ],
          right: 3,
          why: 'Ready to hang means the venue can put it on a wall without fitting hardware. Wire and secure fixings on the back are the usual mark of it.',
        },
      },
      { say: 'Keep a folder for each show: the call, your entry, the confirmation and the dates. Set a calendar reminder two days before each deadline.' },
      { say: 'Choose shows that fit you. Read the entry fee, the cut and the rules. A show near home with a modest fee is a good first step, and it builds a record.' },
      {
        explain: {
          ask: 'Explain how you would decide whether to enter a show you found, using the call for entry.',
          look: ['fee', 'deadline', 'size', 'image', 'hang'],
          model: 'I would check the deadline and the fee, then whether my work meets the size and medium rules. I would make sure I can supply the image in the right format and have the painting ready to hang, and I would see what the venue keeps.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: price by a fair rule you can explain, keep one price everywhere, invoice every sale and read every rule of a show.' },
    ],
    recap: [
      'Price by size or by hours plus materials, and keep the same price in every venue.',
      'Venues often keep 30% to 50% of a sale; figure what you receive before you agree.',
      'An invoice names you, the buyer, the work, the price and how to pay; keep receipts and ask a tax professional about income.',
      'Read a call for entry for deadline, fee, size, image format, ready-to-hang rules and the venue’s cut.',
    ],
    words: [
      { term: 'price per square inch', means: 'a rate multiplied by a painting’s area to price it' },
      { term: 'commission (venue)', means: 'the share of a sale that a gallery or shop keeps' },
      { term: 'invoice', means: 'a document asking for payment and recording a sale' },
      { term: 'call for entry', means: 'a notice from a show that explains how to enter work' },
      { term: 'ready to hang', means: 'framed or finished with wire so it can go straight on a wall' },
    ],
    homework: {
      deed: 'Price a painting, write an invoice and read a call for entry',
      how: '1. Choose one of your paintings. Measure it and price it two ways: by size at a rate you choose, and by hours plus materials. 2. Work out what you would keep if a venue took 40%. 3. Write a one-page sample invoice for it to an imaginary buyer. 4. Find a real call for entry online or at a library or art center and list its deadline, fee, rules and venue cut. No entry or payment is needed. Keep the pages.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'art201-13',
    title: 'Project: plan a still life you can finish',
    minutes: 13,
    goals: [
      'Choose objects, light and a composition for a small still life',
      'Plan a limited palette and three value thumbnails',
      'Write a schedule of four sittings and a clear finish line',
    ],
    steps: [
      {
        say: 'Now the part that makes it yours. Over four lessons you will paint one finished still life, from your own home, and keep it. Today we plan it.',
        board: {
          title: 'ART 201 · Lesson 13: Plan your project',
          lines: [
            'The project: one 8 × 10 acrylic still life',
            'Three objects from your own home',
            'Palette, thumbnails and a schedule',
            'A finish line: what “done” means',
          ],
        },
      },
      { say: 'Why one painting, and not ten? Because finishing teaches what practice cannot: a painting has to be brought all the way home.' },
      {
        say: 'Start with the objects. Choose well and half the work is done. Choose badly and you will fight them for a week.',
        board: {
          title: 'Choosing three objects',
          lines: [
            'Different sizes: one tall, one round, one small',
            'Matte surfaces first: a pear, a ceramic mug, a wooden bowl',
            'Skip shiny glass and chrome for now; they are hard',
            'Pick things you like; you will look at them for hours',
            'A plain cloth or a wall for the background',
          ],
        },
      },
      { say: 'Light it with a single lamp from one side, as in lesson 3. Tape the positions of the objects and the lamp, so you can reset them every sitting.' },
      { say: 'Keep it simple. Three plain things painted well teach more than a crowded table painted badly.' },
      { say: 'Take a photo of the setup too. It is not what you paint from, but it reminds you where everything stood if the table gets bumped.' },
      {
        say: 'Now thumbnails. Make three small sketches, each in three values, in five minutes each. They are cheap, so you can be bold.',
        board: {
          title: 'Three value thumbnails',
          lines: [
            'Draw a 2 × 2.5 inch box, the shape of your panel',
            'Try three arrangements of the same objects',
            'Use only light, middle and dark',
            'Place the main object off center',
            'Pick the one that reads best at arm’s length',
          ],
        },
      },
      {
        check: {
          ask: 'Your three thumbnails show the tall bottle dead in the middle of the picture each time. What is the best improvement?',
          replies: [
            'Make the bottle bigger',
            'Move the main object off center, and try one with it low and to one side',
            'Take the other objects away',
          ],
          right: 1,
          why: 'Centered objects feel static. Placing the main one off center with room around it makes a more lively and balanced picture.',
        },
      },
      {
        say: 'Then the palette. You do not need every tube. Choose a limited palette from the seven, and write down which tubes you will use.',
        board: {
          title: 'Palette and costs',
          lines: [
            'Pick one warm and one cool for each color you need',
            'Always titanium white; burnt sienna too, if you own it',
            'Use up what you own before you buy',
            'Cost from lesson 10: panel + paint share + frame',
          ],
        },
      },
      {
        say: 'A schedule makes a plan real. Four sittings, thirty to forty-five minutes each. One goal for each, written now.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1: plan, set up and thumbnails (today)',
            'Sitting 2: drawing and the gray underpainting',
            'Sitting 3: critique, then second layers of color',
            'Sitting 4: finish, photograph and present',
          ],
        },
      },
      { say: 'Write the times in a calendar. A painting scheduled is a painting finished. A painting that waits for a free evening usually waits forever.' },
      {
        say: 'Last, the finish line. Decide today what done looks like, so you know when to stop. A list of three things is enough.',
        board: {
          title: 'My finish line',
          lines: [
            'The values read in a black-and-white photo',
            'The edges vary: a few hard, most soft',
            'It is signed, dated and photographed',
          ],
        },
      },
      {
        check: {
          ask: 'Why decide today what “done” looks like?',
          replies: [
            'So you can finish faster by being sloppy',
            'Because the paint company requires it',
            'So you know when to stop and do not fuss it into mud',
          ],
          right: 2,
          why: 'Without a finish line, painters keep tinkering. A short list of what done means tells you when to stop, and protects the fresh strokes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your three objects, where the lamp will stand, and why you chose them.',
          example: 'A pear, a blue mug and a small bottle; the lamp low on the left; they differ in size and have matte surfaces.',
        },
      },
      {
        lab: {
          title: 'Setting up the still life',
          at: 0,
          intro: 'Come to the demonstration table. A pear, a mug and a bottle wait beside the lamp, with a pad for thumbnails. Let us arrange them.',
          steps: [
            {
              do: 'Place the lamp low to one side and tape its position',
              see: 'The light rakes across the objects. Shadows fall long and clear on the cloth, and every form shows its light and shade.',
            },
            {
              do: 'Group the three objects, tall at the back, small in front',
              see: 'They overlap a little so they feel like a family. The mug’s handle points out of the picture, which is a thing to fix.',
            },
            {
              do: 'Turn the mug so its handle points into the group',
              ask: 'Why turn the handle in?',
              replies: [
                'A handle pointing out leads the eye off the painting',
                'It makes the mug lighter',
                'It makes no difference',
              ],
              right: 0,
              why: 'Lines that point out of the picture pull the eye away. Turning the handle inward keeps the viewer looking at the group.',
            },
            {
              do: 'Draw one three-value thumbnail of the group',
              see: 'Light side, shadow side and the dark gap between the objects come out as three simple shapes. The picture already reads in a quarter of a minute.',
            },
          ],
          record: 'In your own words: describe your setup and which object will be the main one.',
          after: 'Ten minutes of arranging will save you hours of fixing. Your setup is the first brushstroke.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a short plan for your own still life: name the three objects, the tubes you will use, the thumbnail you chose and why, and when done looks like.',
          starter: 'I will paint a still life.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the objects', uses: 'object|pear|mug|bottle|bowl|apple|cup|jar|vase|orange|lemon|book', flags: 'i' },
            { name: 'Names the tubes or colors', uses: 'tube|palette|yellow|blue|red|white|sienna|crimson', flags: 'i' },
            { name: 'Mentions the thumbnail', uses: 'thumbnail|sketch', flags: 'i' },
            { name: 'Says when it is done', uses: 'done|finish', flags: 'i' },
          ],
          hints: [
            'Begin with the three objects and the light: one lamp from the left, perhaps.',
            'Then the palette, the thumbnail you chose and why, and last what done looks like.',
          ],
          solution: 'My still life will be a pear, a blue mug and a small bottle on a gray cloth, lit by one lamp from the left. I will use cadmium yellow, lemon yellow, ultramarine, alizarin, burnt sienna and white. I chose the thumbnail with the pear low and to the right, because the tall bottle then stands behind it and the shadows lead in. It is done when its values read in a black-and-white photo, the edges vary, and it is signed and photographed.',
          review: 'The professor looks for three named objects, a lamp, a limited list of tubes, a reason for the thumbnail and a clear finish line.',
          after: 'A plan in words is half the painting. Keep it where you can see it for the next three sittings.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: three objects, one lamp, three thumbnails, a short palette, four dated sittings and a finish line you wrote yourself.' },
    ],
    recap: [
      'Choose three matte objects of different sizes, light them with one lamp, and tape their positions.',
      'Draw three value thumbnails and choose the one that reads best, with the main object off center.',
      'Pick a limited palette from the seven tubes and figure the cost of the painting.',
      'Schedule four sittings in your calendar and write a finish line of three things.',
    ],
    words: [
      { term: 'thumbnail', means: 'a small, quick sketch used to plan a picture' },
      { term: 'composition', means: 'how the shapes and objects are arranged in the picture' },
      { term: 'finish line', means: 'the short list that says when a painting is done' },
      { term: 'still life', means: 'a painting of arranged objects that do not move' },
    ],
    homework: {
      deed: 'Plan your still life: set up, thumbnails and schedule',
      how: '1. Choose three matte objects from home, of different sizes, and a plain cloth or wall. 2. Set them under one lamp, tape the positions and photograph the setup. 3. Draw three three-value thumbnails and circle the best. 4. List the tubes you will use and the cost. 5. Put four sittings in your calendar and write your three-line finish line. Keep the thumbnails and the plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'art201-14',
    title: 'Project: draw it and lay the underpainting',
    minutes: 13,
    goals: [
      'Draw the setup on a toned panel and check the drawing before painting',
      'Lay a gray underpainting and a first thin layer of color',
      'Mix paint in quantity by parts and keep it from drying out',
    ],
    steps: [
      {
        say: 'Sitting two. Today the painting begins. You will draw, check the drawing, paint it in gray, and start color. Forty-five minutes is enough.',
        board: {
          title: 'ART 201 · Lesson 14: Draw and underpaint',
          lines: [
            'Set up and tone the panel',
            'Draw, then check in the mirror',
            'The gray underpainting',
            'The first thin layer of color',
          ],
        },
      },
      { say: 'If a sitting runs short, stop after the gray. A finished underpainting is worth more than a rushed hint of color painted over a half-finished one.' },
      { say: 'Time-box it. Ten minutes to draw, twenty to underpaint, ten for the first color and five to clean up. A clock keeps you out of the details.' },
      {
        say: 'Begin by resetting your setup exactly where you taped it. Then tone the panel with a thin mid-tone, and while it dries, look hard at the objects.',
        board: {
          title: 'Starting the sitting',
          lines: [
            'Reset the objects and the lamp on their tape marks',
            'Tone the panel with thin burnt sienna or ochre',
            'Squint: where are the three biggest shapes?',
            'Have your value scale and a clean jar of water ready',
          ],
        },
      },
      { say: 'Work the whole panel evenly. Do not drift to the shiny part of the pear before the cloth and the table are covered. Every area gets its turn.' },
      { say: 'Draw with a small brush and thinned dark paint, not pencil. Keep it simple: the outlines of the big shapes and where they sit on the panel.' },
      { say: 'Then check the drawing with the mirror, as in lesson 7, before any other paint goes on. A wrong shape costs one minute now and an hour later.' },
      {
        check: {
          ask: 'Your drawing looks right at the easel, but in the mirror the bottle leans. What do you do?',
          replies: [
            'Ignore the mirror; it is the easel view that matters',
            'Correct the bottle now, while the line is thin and wet',
            'Wait and fix it in the last layer',
          ],
          right: 1,
          why: 'The mirror shows the error your eye got used to. A thin wet line wipes off easily, so correct it now, before the shape is covered with paint.',
        },
      },
      {
        say: 'Now the underpainting, lesson 5 put to use. Work big shapes in gray with the biggest brush that fits. Keep your value scale beside you.',
        board: {
          title: 'The gray underpainting',
          lines: [
            'Shadow shapes first, in a dark gray',
            'Then the lit shapes, in a light gray',
            'Middle grays where forms turn',
            'Photograph it in black and white and compare',
          ],
        },
      },
      { say: 'A stay-wet palette is a shallow tray with damp paper under a sheet of baking parchment. A food-container lid and a paper towel will do.' },
      { say: 'Do not stop to fix small things. If you notice an edge that is off, make a note. Keep going until the whole panel has been covered in gray.' },
      {
        say: 'Then the first color. Mix enough for the big areas, like the cloth, in one go. A pro mixes in parts, so a color can be matched again.',
        board: {
          title: 'Mixing enough',
          lines: [
            'Write the recipe in parts as you mix',
            'Mix a little more than you think you need',
            'Keep the mix covered, or on a stay-wet palette',
            'Thin layers of color over the dry gray, lights first',
          ],
        },
      },
      { say: 'Acrylic skins over within minutes. A stay-wet palette, or a light mist from a spray bottle, keeps your mixes usable for the whole sitting.' },
      {
        solve: {
          title: 'Mixing the cloth color',
          prompt: 'Your cloth color is 3 parts white, 1 part ultramarine and 1 part burnt sienna. You need 40 mL for the large area. How many mL of white?',
          answer: 24,
          unit: 'mL',
          hints: [
            'Add the parts: 3 + 1 + 1 = 5 parts in all.',
            'One part is 40 ÷ 5 mL; white is 3 of those parts.',
          ],
          solution: 'Parts in all: 3 + 1 + 1 = 5. One part is 40 ÷ 5 = 8 mL. White is 3 parts: 24 mL (blue 8 mL, sienna 8 mL).',
          after: 'Write the recipe in your notebook next to the painting’s name, and you can mix the same cloth color next week.',
        },
      },
      {
        check: {
          ask: 'You are halfway through the sitting and your mixed cloth color has formed a skin. What would have prevented it?',
          replies: [
            'A bigger brush',
            'Misting it or keeping it on a stay-wet palette',
            'Using white',
          ],
          right: 1,
          why: 'Acrylic dries by evaporation. A stay-wet palette or a light misting slows it and keeps your colors workable.',
        },
      },
      {
        lab: {
          title: 'Block in the group',
          at: 0,
          intro: 'Come to the demonstration table. A toned panel stands on the easel with the pear, mug and bottle lit under the lamp. We will draw and underpaint.',
          steps: [
            {
              do: 'Draw the three shapes with thinned dark paint',
              see: 'Four or five lines place the bottle, the mug and the pear, and the horizon of the table. The panel is still mostly empty and that is correct.',
            },
            {
              do: 'Hold the mirror to the drawing',
              ask: 'In the mirror the pear sits too close to the mug. What now?',
              replies: [
                'Leave it; it will correct itself',
                'Wipe and move the pear’s outline now',
                'Add a heavy shadow between them',
              ],
              right: 1,
              why: 'Fix the placement while it is a thin line. Later, every shape would have to be repainted around the mistake.',
            },
            {
              do: 'Block the shadows, then the lights, in gray',
              see: 'In twenty minutes the three objects stand out in solid gray masses. The shadow of the bottle runs onto the cloth in one clean shape.',
            },
            {
              do: 'Brush a thin layer of the cloth color over the dry gray',
              see: 'The cloth turns a warm gray-blue and every light and shadow keeps its place. You stop. The rest waits for the next sitting.',
            },
          ],
          record: 'In your own words: what did you fix in the drawing, and how did you know it needed fixing?',
          after: 'Stopping at a plan done well is the skill. Details tomorrow, and it will still be there.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the sequence is drawing, mirror check, gray underpainting, then color.',
          look: ['mirror', 'value', 'color', 'fix'],
          model: 'I draw first and check it in the mirror because a drawing error is cheapest to fix early. The gray settles light and dark so that color has nothing to wreck, and then thin color rides on top.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: draw, check in the mirror, paint in gray, add a first thin color, and stop on time so tomorrow starts clean.' },
    ],
    recap: [
      'Reset the setup on its tape marks, tone the panel, and draw with thinned paint.',
      'Check the drawing in a mirror before covering it with paint; fix it while the lines are thin.',
      'Paint the gray underpainting in big masses, then brush a first thin layer of color over it.',
      'Mix in parts and in quantity, and keep acrylic wet with a stay-wet palette or a light mist.',
    ],
    words: [
      { term: 'underpainting', means: 'the first layer of a painting, which sets the drawing and values' },
      { term: 'block-in', means: 'laying in the big shapes first with a large brush' },
      { term: 'stay-wet palette', means: 'a palette with damp paper that keeps acrylic from drying out' },
      { term: 'time-box', means: 'to give a task a fixed time and stop when it is up' },
    ],
    homework: {
      deed: 'Draw your still life and lay the gray underpainting',
      how: '1. Reset your setup on its tape marks. Tone your 8 × 10 panel with a thin mid-tone and let it dry. 2. Draw the big shapes with thinned dark paint and check them in a mirror. Fix what is off. 3. Paint the gray underpainting in about 20 minutes. 4. Photograph the panel in black and white and compare it with the setup. 5. If time remains, brush on one thin layer of color. Write your recipes in parts and photograph your progress.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'art201-15',
    title: 'Project: critique it and improve it',
    minutes: 13,
    goals: [
      'Critique your own painting with a fixed set of checks',
      'Ask another person for useful feedback and sort it',
      'Fix problems in a sensible order and stop before overworking',
    ],
    steps: [
      {
        say: 'Sitting three. A painting rarely works on the first pass. Today you find what is wrong, decide what matters and fix only that.',
        board: {
          title: 'ART 201 · Lesson 15: Critique and improve',
          lines: [
            'Check it yourself, with fresh eyes',
            'Ask someone else the right questions',
            'Fix in order: drawing, value, edges, color, detail',
            'Stop before it turns to mud',
          ],
        },
      },
      { say: 'Critique is not criticism. It is a way of seeing, the way an editor reads a draft. The painting stays the same; you learn what it needs.' },
      {
        say: 'Start with your own checks, and do them in this order. Each one uses something you learned in unit two.',
        board: {
          title: 'Your own checks',
          lines: [
            'Step back ten feet and squint: what do you see first?',
            'Photograph in black and white: do the values read?',
            'Look in a mirror: any leaning or crooked shapes?',
            'Compare with the setup: color, edges, proportions',
            'Write the three biggest problems, no more',
          ],
        },
      },
      { say: 'Limit yourself to three problems. Ten problems are overwhelming, and fixing them all at once is how mud gets made. Three is a plan.' },
      {
        check: {
          ask: 'In your black-and-white photo, the lit side of the mug and the bottle’s shadow are the same gray. Which check found that?',
          replies: [
            'The mirror check',
            'The black-and-white value check',
            'The ten-foot squint, and only that one',
          ],
          right: 1,
          why: 'The black-and-white photo removes color and shows values alone. The mirror finds drawing errors; both are useful and they find different problems.',
        },
      },
      {
        say: 'Now bring in another person. A friend or family member sees what you cannot. But asking “do you like it?” gets you nothing useful.',
        board: {
          title: 'Questions to ask a viewer',
          lines: [
            'What do you see first?',
            'Where does your eye go next?',
            'Is anything confusing or hard to read?',
            'What looks like it is supposed to be something else?',
            'Say only what you see, not what to change',
          ],
        },
      },
      { say: 'Choose your viewer well. Someone kind and honest, who does not paint, is ideal; they see the picture as a stranger would see it.' },
      { say: 'Listen without defending. If someone says the bottle looks flat, do not explain. Write it down. You will decide later which comments are right.' },
      { say: 'Sort what you hear. A comment two people make is worth fixing. A comment one person makes about taste is just an opinion. You are the painter.' },
      {
        say: 'Now fix, and fix in order. Each stage depends on the one before, so do the big things first.',
        board: {
          title: 'Fix in this order',
          lines: [
            '1. Drawing: shapes, proportions, placement',
            '2. Value: the darks, the lights, the families',
            '3. Edges: soften some, sharpen the focus',
            '4. Color: temperature and saturation',
            '5. Detail and highlights, last of all',
          ],
        },
      },
      { say: 'Fixing a highlight when a shape is wrong is like polishing a car with a flat tire. Work from big to small, and you will rarely repaint anything.' },
      {
        check: {
          ask: 'The bottle’s shadow is too light, and the mug’s handle is a bit crooked. Which do you fix first?',
          replies: [
            'The shadow value, then the handle',
            'The handle, since it is a detail',
            'Neither: both are fine',
          ],
          right: 0,
          why: 'Value is a bigger structure than a handle’s angle, so it comes before detail. Fixing in order keeps you from repainting later.',
        },
      },
      { say: 'Use opaque paint over dry layers. Do not scrub back into wet or half-dry paint. Lay each stroke and leave it, as we learned in lesson 8.' },
      {
        lab: {
          title: 'Critique a half-finished painting',
          at: 0,
          intro: 'Come to the demonstration table. A half-finished still life stands on the easel. We will find its three biggest problems and fix them.',
          steps: [
            {
              do: 'Step back and squint at the painting',
              see: 'You see the bright tablecloth first, not the pear that is meant to be the focus. The picture feels scattered.',
            },
            {
              do: 'Photograph the painting and switch it to black and white',
              ask: 'In the gray photo the pear nearly vanishes into the cloth. What is the best fix?',
              replies: [
                'Darken the cloth behind the pear, or lighten the pear',
                'Make the pear bright red',
                'Add more detail on the cloth',
              ],
              right: 0,
              why: 'The pear and cloth share a value, so they blend. Changing one of their values separates them. A brighter color alone would not change the gray.',
            },
            {
              do: 'Darken the cloth beside the pear and soften its edge',
              see: 'The pear now glows against the darker cloth and the eye lands on it first. The softened edge keeps the cloth from looking cut out.',
            },
            {
              do: 'Write the next two fixes and stop',
              see: 'Your list reads: warm the cloth’s shadow, add a light on the bottle. Two items, nothing more. The brush goes down.',
            },
          ],
          record: 'In your own words: what were the three biggest problems you found, and in what order will you fix them?',
          after: 'Three problems, fixed in order. A painting rises out of that routine, one sitting at a time.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your painting’s three biggest problems and the order in which you will fix them.',
          example: '1. The pear and the cloth are the same value. 2. The bottle leans. 3. The cloth’s shadow is too cool.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: check it yourself in order, ask others what they see, fix big to small, and stop while the paint is still fresh.' },
    ],
    recap: [
      'Critique your own work with a squint at ten feet, a black-and-white photo, a mirror and a comparison with the setup.',
      'Limit yourself to the three biggest problems and write them down.',
      'Ask a viewer what they see first and what confuses them, listen without defending, and sort what you hear.',
      'Fix in order: drawing, value, edges, color, then detail; use opaque paint over dry layers.',
    ],
    words: [
      { term: 'critique', means: 'a careful look at a work to see what works and what needs change' },
      { term: 'focal point', means: 'the place in a picture where the eye lands first' },
      { term: 'overworking', means: 'painting back into an area until it goes dull and heavy' },
      { term: 'feedback', means: 'what another person tells you about how your work looks to them' },
    ],
    homework: {
      deed: 'Critique your painting, ask one person and make three fixes',
      how: '1. Run your four checks on your still life: ten-foot squint, black-and-white photo, mirror, comparison with the setup. 2. Write the three biggest problems. 3. Show it to one person and ask: What do you see first? Is anything confusing? Write their answers down exactly. 4. Fix the three problems in order, using opaque paint over dry layers. 5. Photograph it before and after, and keep your list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'art201-16',
    title: 'Project: finish, show and say what you learned',
    minutes: 14,
    goals: [
      'Finish, sign, photograph and record your painting properly',
      'Write a short, honest artist statement and a résumé line',
      'Tell the story of the project in thirty seconds and plan what to learn next',
    ],
    steps: [
      {
        say: 'Sitting four, and the last. Today you finish the painting, record it, and learn how to talk about it so that others understand what you did.',
        board: {
          title: 'ART 201 · Lesson 16: Finish and show',
          lines: [
            'Finish: last touches, signature, drying',
            'Photograph and record it',
            'A statement and a résumé line',
            'Tell the story; plan what comes next',
          ],
        },
      },
      { say: 'Look at your finish line from lesson 13. Check each item against the painting. If all three are true, it is done, and you stop.' },
      {
        say: 'The last touches come in a short, fixed order. Highlights go on last, small and bright, only where light is strongest.',
        board: {
          title: 'The last touches',
          lines: [
            'A few highlights where the light is strongest',
            'One accent: a touch of the brightest color',
            'Check the edges of the panel for drips',
            'Sign in paint, lower corner, small and plain',
            'Date it and write the title on the back',
          ],
        },
      },
      { say: 'Let it dry at least three days before you stack, wrap or varnish it, and check your paint’s label for its own advice. Acrylic feels dry before it is.' },
      { say: 'Varnish is optional for an acrylic study. It protects the surface and evens the sheen. Use one made for acrylic, and follow its label.' },
      {
        check: {
          ask: 'You finished your acrylic painting this morning. A friend wants to wrap it for a gift tonight. What do you say?',
          replies: [
            'Wrap it now: acrylic dries in minutes',
            'Give it a few days to dry fully, then wrap it with paper between it and the wrapping',
            'Varnish it with thick oil varnish first',
          ],
          right: 1,
          why: 'Acrylic is touch-dry fast but takes days to harden. Wrapping too soon can stick the paint to the paper. Wait, and keep a clean sheet between.',
        },
      },
      {
        say: 'Then record it the way you learned in lesson 11: two lamps, square, no flash, cropped, named. Add it to your inventory sheet with its size and cost.',
        board: {
          title: 'The record',
          lines: [
            'A final photo, square and even',
            'Process photos: setup, thumbnail, underpainting, finish',
            'File name: lastname_title_year.jpg',
            'Inventory sheet: title, size, medium, cost, status',
          ],
        },
      },
      {
        say: 'Now to say something about it. An artist statement is a short paragraph about what you made and why. Keep it plain and true.',
        board: {
          title: 'A short artist statement',
          lines: [
            'Two to five sentences, in your own plain words',
            'What you painted, how, and in what materials',
            'Why: what you were trying to learn or see',
            'No grand claims; say it so a stranger understands',
          ],
        },
      },
      { say: 'Read your statement aloud. If it sounds like nobody you know would say it, rewrite it in the way you would tell a friend across a table.' },
      { say: 'Avoid big empty words like “masterpiece” or “journey”. Say what happened: “I painted a pear and a mug under one lamp to learn how light turns a form.”' },
      {
        say: 'A résumé line, or a portfolio caption, is a single factual sentence. It names what you did and how. Do not inflate.',
        board: {
          title: 'A résumé or portfolio line',
          lines: [
            'Start with a verb: painted, designed, completed',
            'Name the work and the medium: an 8 × 10 acrylic still life',
            'Add a fact: from observation, four sessions, a limited palette',
            'Never claim a show, a sale or a title you did not earn',
          ],
        },
      },
      {
        check: {
          ask: 'Which portfolio line is honest and specific?',
          replies: [
            'Award-winning professional painter',
            'Master of color and light',
            'Painted an 8 × 10 acrylic still life from observation over four sessions',
          ],
          right: 2,
          why: 'It says what was done, in what medium, and how, with nothing unearned. Titles and awards you do not hold are the quickest way to lose a reader’s trust.',
        },
      },
      {
        code: {
          title: 'Write your artist statement',
          kind: 'write',
          prompt: 'Write your own artist statement for your still life in two to five sentences: what you painted, what materials you used and what you were trying to learn.',
          starter: 'This painting is a stunning masterpiece about the journey of life.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Says it is acrylic', uses: 'acrylic', flags: 'i' },
            { name: 'Speaks in the first person', uses: '\\bI\\b|\\bmy\\b', flags: 'i' },
            { name: 'Names what it taught you', uses: 'learn|practice|tried|wanted to', flags: 'i' },
            { name: 'Avoids big empty words', lacks: 'masterpiece|stunning|journey|amazing', flags: 'i' },
          ],
          hints: [
            'Begin with what you painted: the objects and the light.',
            'Add your materials, then one sentence on what you were trying to learn.',
          ],
          solution: 'I painted a pear, a blue mug and a small bottle under one lamp, in acrylic on an 8 by 10 inch panel. I used a limited palette of six tubes and white, and I started with a gray underpainting. I wanted to learn how light turns a round form, and how to finish a painting in a few short sittings. I fixed the values after a friend told me the pear was getting lost.',
          review: 'The professor looks for plain, specific words: the subject, the materials, one real learning and no inflated claims.',
          after: 'That is a real artist statement. Honest and clear beats grand every time.',
        },
      },
      {
        explain: {
          ask: 'Tell the story of your project in your own words as you would in a thirty-second interview answer: the task, what you did, and the result.',
          look: ['painted', 'learned', 'result', 'problem'],
          model: 'I painted an 8 by 10 acrylic still life in four sittings. I planned it with thumbnails, built it from a gray underpainting, fixed the values after a critique, then photographed and signed it. I learned to check values before color and to stop on time.',
        },
      },
      {
        say: 'Last: what next. Each of these builds on what you just did. Pick one, and write it down with a date.',
        board: {
          title: 'What to learn next',
          lines: [
            'Paint the same setup in oil and compare',
            'A second still life with shiny glass or metal',
            'A portrait or landscape from a photo you took',
            'A local figure-drawing session or class',
            'Show a piece in a small local exhibit',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: finish on your finish line, record it well, say plainly what you did and what you learned, and choose your next painting.' },
    ],
    recap: [
      'Finish with a few highlights, sign it, date the back, and let acrylic dry at least three days before wrapping or varnishing.',
      'Photograph it properly, keep process photos and update your inventory sheet.',
      'Write a plain, honest statement and a one-line portfolio or résumé entry; never claim what you did not earn.',
      'Tell the project as task, action and result in thirty seconds, then choose and date your next painting.',
    ],
    words: [
      { term: 'artist statement', means: 'a short paragraph in your own words about a work and why you made it' },
      { term: 'portfolio', means: 'a selection of your best work, shown to others' },
      { term: 'process photos', means: 'pictures of a work at each stage, showing how it was made' },
      { term: 'caption', means: 'a short line naming a work: title, medium, size and year' },
      { term: 'résumé line', means: 'one factual sentence naming what you did and how' },
    ],
    homework: {
      deed: 'Finish, photograph and present your still life',
      how: '1. Check your painting against your three-item finish line and add the last highlights. 2. Sign it, and write the title and date on the back. Let it dry at least three days. 3. Photograph it with two lamps, crop and name the file. 4. Make a one-page portfolio sheet: the final photo, two process photos, a caption and your statement. 5. Write your résumé line and a 30-second spoken story. Choose and date your next painting.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A painter wants to paint in oil on a cotton canvas. What must be done first?',
    replies: [
      'Nothing: oil goes straight on raw canvas',
      'Coat it with thinned linseed oil to seal it',
      'Prime it with acrylic gesso',
      'Wash it in mineral spirits',
    ],
    right: 2,
    why: 'Raw linseed oil damages bare canvas over time, so oil needs a ground. Acrylic gesso is the usual one: it seals the fibers and gives paint tooth.',
  },
  {
    ask: 'What is the main difference between acrylic and oil paint?',
    replies: [
      'Acrylic uses different pigments from oil',
      'Acrylic is made with water-based polymer that dries in minutes; oil cures slowly by oxygen',
      'Oil dries faster than acrylic',
      'Acrylic can only be used on paper',
    ],
    right: 1,
    why: 'The pigments are the same; the binder differs. Acrylic dries by evaporation within minutes, oil cures by oxygen over days and months.',
  },
  {
    ask: 'A thin hardboard panel is primed on the front only. What is most likely to happen?',
    replies: [
      'It will warp as the primed side dries and pulls',
      'It will repel the paint',
      'Nothing: one side is enough',
      'The gesso will turn yellow',
    ],
    right: 0,
    why: 'Drying gesso shrinks and pulls the face it is on. Without a coat on the back to balance it, a thin panel bows. Prime both sides.',
  },
  {
    ask: 'Which pair makes the brightest, cleanest green?',
    replies: [
      'Cadmium yellow and ultramarine',
      'Yellow ochre and alizarin crimson',
      'Cadmium red and phthalo blue',
      'Lemon yellow and phthalo blue',
    ],
    right: 3,
    why: 'Both lean cool and toward green, so the mix loses little light. Cadmium yellow and ultramarine give a softer, duller green. Red and ochre pairs do not make green.',
  },
  {
    ask: 'Your recipe is 3 parts yellow and 2 parts blue, and you need 50 mL of paint. How much yellow?',
    replies: ['20 mL', '25 mL', '30 mL', '15 mL'],
    right: 2,
    why: 'There are 5 parts in all, so one part is 50 ÷ 5 = 10 mL. Yellow is 3 parts, which is 30 mL, and blue is 20 mL.',
  },
  {
    ask: 'A mixed green is too bright for a shadow. Which addition darkens and dulls it best?',
    replies: [
      'A touch of red, its complement',
      'A large dab of white',
      'More of the yellow',
      'A drop of water',
    ],
    right: 0,
    why: 'Red is the complement of green, so it cancels some of the green and darkens the mix. White raises the value; yellow brightens.',
  },
  {
    ask: 'When painting a still life, what should you do first?',
    replies: [
      'Paint the highlights so you can see the shine',
      'Block in the big shapes with thin paint',
      'Paint the smallest details with a fine brush',
      'Cover the whole canvas in thick paint',
    ],
    right: 1,
    why: 'Painting goes general to specific. Big shapes set the values every later detail depends on, and highlights come last.',
  },
  {
    ask: 'The shadow side of a white cup looks as dark as the lit side of a gray cloth. How should you paint them?',
    replies: [
      'The cup lighter, because it is white',
      'Both black, because both are in shadow',
      'The cup’s shadow lighter than the cloth’s lit side',
      'About the same value, matching what you see',
    ],
    right: 3,
    why: 'Painting from observation means comparing what you see, not painting what you know. The light decides the value, not the object’s name.',
  },
  {
    ask: 'In oil painting, why must each layer be a little fatter than the one below?',
    replies: [
      'To make the painting dry faster',
      'So the top layer stays flexible and does not crack as the layers under it move',
      'To save paint',
      'To make the colors brighter',
    ],
    right: 1,
    why: 'A lean top layer over a fat one dries stiff while the lower layer still moves, and the top can crack. Fat over lean keeps the more flexible layer on top.',
  },
  {
    ask: 'You finished an oil painting last month. A friend says to varnish it now. What is the best advice?',
    replies: [
      'Yes: varnish any time it is touch-dry',
      'Yes: but only use thick varnish',
      'Wait: oil usually needs six months to a year to cure fully',
      'Never varnish oil paintings',
    ],
    right: 2,
    why: 'Oil feels dry long before it has cured through. Varnishing too soon can trap solvents and crack. Wait months, and check the paint maker’s label.',
  },
  {
    ask: 'In a black-and-white photo of your painting, a red apple and a green leaf turn the same gray. What should you do if they must stand apart?',
    replies: [
      'Nothing: they are different colors',
      'Add a black outline to each',
      'Change the value of one of them, or the edge between them',
      'Make both brighter',
    ],
    right: 2,
    why: 'Different hues can share a value. Color alone will not separate them in the painting. Change one value, or the edge, and they will stand apart.',
  },
  {
    ask: 'A color match is off. You add white, blue and red together and it looks closer, but you cannot repeat it. What should you have done?',
    replies: [
      'Change one thing at a time on a test card and write the recipe',
      'Use more colors for a better chance',
      'Match by memory, without the object',
      'Mix it on the painting itself',
    ],
    right: 0,
    why: 'Changing one thing at a time shows which change helped, and a written recipe makes it repeatable. A test card keeps the painting safe.',
  },
  {
    ask: 'A 5 × 7 inch photo is scaled so its short side covers an 8 inch side of a panel that is 8 × 10 inches. How much of the long side is cropped?',
    replies: ['0.6 inches', '2 inches', '3 inches', '1.2 inches'],
    right: 3,
    why: 'The scale is 8 ÷ 5 = 1.6, so the long side is 7 × 1.6 = 11.2 inches. The panel is 10 inches long, so 11.2 − 10 = 1.2 inches are cropped.',
  },
  {
    ask: 'You scrubbed into half-dry acrylic and the layer tore and went muddy. What is the best next step?',
    replies: [
      'Scrub harder until it is smooth',
      'Let it dry fully, then paint a clean, opaque layer over it',
      'Pour water on it',
      'Add a thick glaze of transparent color',
    ],
    right: 1,
    why: 'Half-dry paint tears if you work it. Waiting until it is dry lets you cover the damage with a clean opaque layer that will not drag.',
  },
  {
    ask: 'You estimate 8 hours at $20 an hour, plus $30 in materials, and ask for half the quote as a deposit. How much is the deposit?',
    replies: ['$80', '$30', '$190', '$95'],
    right: 3,
    why: 'Labor is 8 × 20 = $160. Adding $30 makes a quote of $190. Half of $190 is $95.',
  },
  {
    ask: 'A tube is labeled “Cadmium Yellow Hue”. What does the word “Hue” tell you?',
    replies: [
      'It holds more cadmium than usual',
      'It is a cheaper stand-in matched with other pigments',
      'It is an oil paint',
      'It is safe to eat',
    ],
    right: 1,
    why: 'Hue means the color is imitated with other pigments, so it is cheaper and often weaker. The pigment code on the tube tells what is really in it.',
  },
  {
    ask: 'Your photo of a painting shows a bright glare bar across the paint. What is the best way to get rid of it?',
    replies: [
      'Light it with two matched lamps at about 45° on both sides',
      'Use the flash',
      'Aim one bright lamp straight at it',
      'Tilt the camera up',
    ],
    right: 0,
    why: 'Light that comes from near the camera bounces straight back into the lens. Lamps at the sides, at about 45°, light the surface evenly without glare.',
  },
  {
    ask: 'A painting 10 × 20 inches is priced at $0.50 per square inch. The venue keeps 30% when it sells. How much do you receive?',
    replies: ['$30', '$100', '$70', '$50'],
    right: 2,
    why: 'Area is 10 × 20 = 200 square inches, so the price is 200 × 0.50 = $100. You keep 70% of it: $70.',
  },
  {
    ask: 'On sitting three of your project you find ten problems with your painting. What is the best plan?',
    replies: [
      'Fix all ten in one go',
      'Pick the three biggest, fix them in order from big to small, and stop',
      'Start a new painting',
      'Ignore them all and sign it',
    ],
    right: 1,
    why: 'Three problems make a plan. Fixing ten at once overworks the paint into mud. Work from drawing and value toward detail, and stop when you are done.',
  },
  {
    ask: 'Which line best describes your finished project on a résumé or portfolio?',
    replies: [
      'Award-winning painter of light',
      'Master colorist and professional artist',
      'Painted an 8 × 10 acrylic still life from observation in four sessions, from plan to photographed finish',
      'Famous for glowing still lifes',
    ],
    right: 2,
    why: 'It is specific and true: what was done, in what medium and how. Titles and awards you have not earned cost a reader’s trust.',
  },
];
