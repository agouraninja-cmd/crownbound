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
      { say: 'Acrylic dries when its water evaporates. In minutes it turns into a tough plastic film. Wet, it washes out with soap and water. Dry, it will not come out.' },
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
      { say: 'That is why we use a ground, the layer between support and paint. The usual ground is gesso, a chalky white primer. It seals the surface and gives it tooth.' },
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
      { say: 'One more step, optional but wonderful: toning. A thin wash of a mid color, like burnt sienna or yellow ochre, over the white. White glare fools your eye.' },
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
      { say: 'A beginner buys thirty tubes and gets muddy paintings. A professional often uses six or seven. A few colors you know well beat many you do not.' },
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
      { say: 'Warm and cool here mean which way a color leans. Ultramarine leans a little toward violet. Phthalo blue leans toward green. Two blues, two different greens.' },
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
      { say: 'Why does one pair look vivid and another dull? Each pigment absorbs light. The more pigments you stir in, the more light is absorbed, and the duller it gets.' },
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
        say: 'Now neutrals and darks. Complements, the colors opposite each other, cancel each other out when mixed. That is how you get grays and browns that look alive.',
        board: {
          title: 'Neutrals and darks',
          lines: [
            'Complements mix to browns and grays',
            'Orange + blue, red + green, violet + yellow',
            'Ultramarine + burnt sienna: a rich dark',
            'Zorn palette: yellow ochre, red, ivory black, white',
            'More of one side makes the gray warm or cool',
          ],
        },
      },
      { say: 'The Swedish painter Anders Zorn is known for a palette of four: yellow ochre, vermilion, ivory black and white. Great portraits came from that. Limits help.' },
      { say: 'Value works the same way. White lightens a color but also makes it paler and less intense. For a lighter yellow, try a bit of lemon yellow before reaching for white.' },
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
        say: 'A professional also mixes by parts, so a color can be made again tomorrow. Say a recipe is 3 parts yellow to 1 part blue. For 20 mL, that is 4 parts in all.',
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
          example: 'A shadow green: 3 parts cadmium yellow, 2 parts ultramarine, 1 part burnt sienna.',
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
      { say: 'Ask Cosmo to hold a pose for twenty minutes and he will need a rest. A bowl of fruit will hold it all week. That is why painters have loved still life for centuries.' },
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
            '1. A few thin lines of burnt umber to place things',
            '2. Fill big shapes with middle values, big brush',
            '3. Squint, compare each patch with its neighbors, correct',
            '4. Medium shapes, then small ones',
            '5. Details and highlights last',
          ],
        },
      },
      { say: 'Squinting is the secret. It blurs the detail and leaves only big masses of light and dark. If a patch looks wrong when you squint, it is wrong.' },
      { say: 'Local color is the object’s own color. But light changes it. A white bowl in shadow is a cool gray. Next to a red cloth it picks up a warm blush: reflected color.' },
      {
        say: 'Learn the five zones of light on a rounded object. You drew them in Drawing I as value. Now each one has a color.',
        board: {
          title: 'Light on a form',
          lines: [
            'Light: where the lamp hits, local color plus the lamp’s color',
            'Halftone: the middle, where the form turns',
            'Core shadow: the darkest band, just inside the shadow edge',
            'Reflected light: lifts the shadow’s edge, never as light as the light',
            'Cast shadow: on the table, darkest where it touches the object',
          ],
        },
      },
      { say: 'Under a warm lamp, shadows tend to lean cool. In cool daylight they often lean warm. Painting that shift is what makes a picture feel lit.' },
      { say: 'Edges carry depth. Hard edges where light meets dark sharply, soft where the form turns, lost where two similar values meet. If every edge is hard, it looks cut out.' },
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
      { say: 'Highlights come last, and they come small. A little thick, light paint at the very end. A highlight is rarely pure white; it carries the color of the lamp.' },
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
          solution: 'I will paint a green pear, a white cup and a folded gray cloth. One lamp will stand on my left, so the shadows fall to the right. I will block in the big shapes first, in thin paint with my largest brush, comparing each value to its neighbor. Then I will work on the medium shapes. The sharpest edge will be the pear’s rim, where I want the eye to land. The highlight comes last.',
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
        say: 'Oil has an extra rule. Fat means paint with more oil in it. Lean means less oil, more solvent. Each layer has to be a little fatter than the one under it.',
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
      { say: 'Why does it crack? A lean top layer dries hard and stiff while the fat layer under it is still moving. As the lower one shifts, the rigid top skin splits.' },
      { say: 'Acrylic has no fat over lean, because every layer is plastic. Its problem is speed: it dries before you can blend. A slow-drying medium, a retarder, buys you minutes.' },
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
      { say: 'Brushwork is part of the picture. Let your strokes follow the form: curved around a ball, straight along a flat plane. Strokes you can see keep a painting alive.' },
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
      { say: 'Knowing when to stop is a skill. Step back, squint, list three things to fix, and fix only those. Then stop. Most paintings are ruined by one more hour.' },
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
      { say: 'Care: keep it out of direct sun, damp rooms and heat. Dust it with a soft dry brush. Do not touch the paint. Carry it upright, and never stack paintings face to face.' },
      { say: 'Brushes cost real money. Wash acrylic out while it is wet, because dry acrylic is plastic and ruins the bristles. Wipe oil off, rinse in solvent or oil, then wash with soap.' },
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
      'So the top layer is not stiff and cracks when the layers move',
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
];
