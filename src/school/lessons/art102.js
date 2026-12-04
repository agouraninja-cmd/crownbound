// ART 102 — Design & Color. Professor Nilufar Barzegar, the Art Studio (the Great Theater, Highstrand
// Commons). The elements of design, composition, color theory, and one poster taken from sketch to
// finish — the grammar under every poster, slide, website and package. Its stations: 0 the
// demonstration table (rubbings, paints, the posters pinned up), 1 the model’s stand (Cosmo, posing for
// thumbnail sketches), 2 the kiln (Lena, texture pressed into clay). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'art102-1',
    title: 'Line, shape, texture and the elements of design',
    minutes: 12,
    goals: [
      'Name the seven elements of design and spot each in an image',
      'Tell a geometric shape from an organic one, and a shape from a form',
      'Tell actual texture from visual texture',
    ],
    steps: [
      {
        say: 'Welcome back. In drawing you learned to see. In this class you learn how to arrange what you see, and why one picture works while another does not.',
        board: {
          title: 'ART 102 · Lesson 1: The elements of design',
          lines: [
            'Seven blocks: line, shape, form, space, color, value, texture',
            'Every poster, logo and painting is made of them',
            'Today: line, shape, form and texture',
            'Color gets its own lesson',
          ],
        },
      },
      { say: 'Designers call them the elements of design. Books vary a little: some list five, some seven. We will use seven.' },
      {
        say: 'Start with line. A line is a mark with length that goes somewhere. It can be thick or thin, straight, curved, jagged, or broken.',
        board: {
          title: 'Line',
          lines: [
            'Straight: calm, stable · Curved: soft, flowing',
            'Jagged: tense, energetic · Thin: delicate · Thick: bold',
            'Horizontal: rest · Vertical: strength · Diagonal: motion',
            'Implied line: eyes in a photo pointing somewhere',
          ],
        },
      },
      { say: 'Lines also send the eye places. A road, a pointing arm, a row of lamp posts: none are drawn lines, but all of them lead you through the picture.' },
      { say: 'Try it now: a calm lake is a long flat line. A mountain peak is a sharp diagonal. Without a single color, they already feel different.' },
      {
        check: {
          ask: 'A poster for a thunderstorm film uses sharp zigzags and heavy diagonals. What feeling do those lines carry?',
          replies: [
            'Tension, energy and motion',
            'Calm and stability',
            'Softness and flowing water',
          ],
          right: 0,
          why: 'Jagged, diagonal lines read as tense and moving. Horizontals feel resting, and gentle curves feel soft. The designer chose the lines to match the mood.',
        },
      },
      {
        say: 'When a line closes up it becomes a shape: a flat area with an edge. Shapes come in two families.',
        board: {
          title: 'Shape and form',
          lines: [
            'Geometric: circle, square, triangle. Orderly, man-made',
            'Organic: leaf, puddle, cloud. Irregular, natural',
            'Positive shape: the object · negative: the space around',
            'Shape is flat (2D). Form has depth (3D): a sphere, not a circle',
          ],
        },
      },
      { say: 'A circle on a page is a shape. Add shading and it becomes a sphere: a form. Same outline, but now you can almost pick it up.' },
      {
        say: 'Next, texture: how a surface feels, or looks like it feels. It comes in two kinds.',
        board: {
          title: 'Texture',
          lines: [
            'Actual texture: you can feel it (rough paper, thick paint)',
            'Visual texture: only looks rough or smooth on flat paper',
            'A drawn brick wall has visual texture; a real one is actual',
            'Texture adds interest and contrast to a flat design',
          ],
        },
      },
      {
        lab: {
          title: 'Pressing texture into clay',
          at: 2,
          intro: 'Come over to the kiln. Lena has rolled out a slab of soft clay, and we are going to press some textures into it.',
          steps: [
            {
              do: 'Press a leaf into the clay and peel it away',
              see: 'The leaf leaves its veins as fine raised and sunken lines. Tiny details come through in soft clay.',
            },
            {
              do: 'Press a rough piece of burlap in next to it',
              see: 'A grid of small bumps appears. Beside the leaf’s flowing veins, the burlap looks like a different world.',
            },
            {
              do: 'Run a finger across the smooth part',
              ask: 'The smooth clay beside the leaf and the burlap does what for the design?',
              replies: [
                'It gives the eye a place to rest, so the textures stand out',
                'It does nothing; only the textured parts matter',
                'It ruins the design and must be textured too',
              ],
              right: 0,
              why: 'Texture works by contrast. Smooth areas make rough areas look rougher, and rough ones make smooth look smoother. Texture everywhere is as dull as none.',
            },
            {
              do: 'Ask Lena about firing',
              ask: 'The tile will come out smaller after drying and firing. By roughly how much?',
              replies: [
                'About ten percent, so designs shrink too',
                'About fifty percent',
                'It stays exactly the same size',
              ],
              right: 0,
              why: 'Clay loses water as it dries and shrinks again in the kiln, about a tenth overall. Lena makes things a little larger than she wants the finished piece to be.',
            },
          ],
          record: 'In your own words: how would you describe the difference between the leaf and the burlap, without using the word “texture”?',
          after: 'Everything in a studio teaches the same thing: contrast makes each element speak.',
        },
      },
      { say: 'On a flat page you can’t press anything, so designers fake it. A photo of rough stone, or dry-brush strokes, gives visual texture.' },
      {
        check: {
          ask: 'A website uses a photo of a wooden table as its background. You cannot feel the wood. What kind of texture is it?',
          replies: [
            'Visual: it only looks like wood',
            'Actual: it has a grain',
            'Neither: backgrounds have no texture',
          ],
          right: 0,
          why: 'Actual texture needs a real surface you could touch. A picture of wood on a screen is visual texture only, though it can feel warm to look at.',
        },
      },
      {
        say: 'The last two elements we’ll touch lightly here. Space: the area around and between things. And value, light and dark, which you met in drawing.',
        board: {
          title: 'The seven elements',
          lines: [
            'Line · Shape · Form · Space',
            'Color · Value · Texture',
            'Space includes empty areas: leaving room is a choice',
            'Next lesson: how to arrange them',
          ],
        },
      },
      { say: 'Do you notice the pattern? Design is a short list of ingredients, and a designer chooses and combines them on purpose.' },
      {
        explain: {
          ask: 'In your own words: what is the difference between a shape and a form? Give one example.',
          look: ['flat', 'depth', 'two', 'three', 'dimension'],
          model: 'A shape is flat, with only length and width, like a circle drawn on paper. A form has depth too, like a sphere or a cube, drawn with shading or in space.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. For homework you will go hunting. Once you see these elements, you will notice them in every ad you pass.' },
    ],
    recap: [
      'The elements of design are line, shape, form, space, color, value and texture.',
      'Lines carry feeling: straight is calm, jagged is tense, diagonals move. Implied lines lead the eye.',
      'A shape is flat; a form has depth. Shapes are geometric or organic.',
      'Texture is actual (you can feel it) or visual (it only looks that way). Contrast makes each stand out.',
    ],
    words: [
      { term: 'element of design', means: 'a basic ingredient of a picture: line, shape, form, space, color, value, texture' },
      { term: 'implied line', means: 'a line the eye follows that is not actually drawn' },
      { term: 'geometric shape', means: 'a regular shape like a circle, square or triangle' },
      { term: 'organic shape', means: 'an irregular, natural shape like a leaf or a cloud' },
      { term: 'form', means: 'a shape with depth, like a sphere or a cube' },
      { term: 'visual texture', means: 'texture that looks rough or smooth but can’t be felt' },
    ],
    homework: {
      deed: 'Find all seven elements of design in one image and label them',
      how: 'Choose one poster, magazine page, package or website you like. Print it, photograph it, or sketch it. Circle an example of each of the seven elements (line, shape, form, space, color, value, texture) and write its name beside it. Then write one sentence about which element the designer leaned on most.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'art102-2',
    title: 'Composition: balance, contrast and focal point',
    minutes: 13,
    goals: [
      'Recognize symmetrical, asymmetrical and radial balance',
      'Use contrast to create a focal point',
      'Place a subject using the rule of thirds as a starting guide',
    ],
    steps: [
      {
        say: 'You have the ingredients. Composition is how you arrange them inside the edges of the page.',
        board: {
          title: 'ART 102 · Lesson 2: Composition',
          lines: [
            'Balance: where the visual weight sits',
            'Contrast: differences that grab the eye',
            'Focal point: the one place the eye goes first',
            'The rule of thirds as a starting guide',
          ],
        },
      },
      { say: 'Look at any good poster for three seconds, then look away. What do you remember? That one thing is the focal point, and it was planned.' },
      {
        say: 'Start with balance. Every element has visual weight: big, dark, bright or complicated things feel heavy.',
        board: {
          title: 'Three kinds of balance',
          lines: [
            'Symmetrical: both halves mirror each other. Formal, calm',
            'Asymmetrical: different things that weigh the same. Lively',
            'Radial: everything spreads from a center, like a flower',
            'Weight comes from size, darkness, color and detail',
          ],
        },
      },
      { say: 'A seesaw is the picture to hold in mind. A big child close to the middle can balance a small child far out at the end.' },
      { say: 'Balance is a feeling in the eye, not a number. Squint at your picture: if one side seems to tip or fall, add weight to the other.' },
      {
        check: {
          ask: 'A poster has one large pale circle on the left, and on the right one tiny, very dark, spiky shape. Could it feel balanced?',
          replies: [
            'Yes: a small dark detailed shape can match a large pale one',
            'No: only mirror images can balance',
            'No: the left side is always heavier because it is bigger',
          ],
          right: 0,
          why: 'Visual weight is not only size. Dark, sharp and busy elements weigh a lot per inch. This is asymmetrical balance, and designers use it constantly.',
        },
      },
      {
        say: 'Next, contrast: a difference that makes something stand out. Big against small, dark against light, smooth against rough, warm against cool.',
        board: {
          title: 'Contrast and focal point',
          lines: [
            'The eye goes to what is different',
            'One strong contrast makes a focal point',
            'Too many contrasts = no focal point, only noise',
            'Everything else supports it, quietly',
          ],
        },
      },
      { say: 'Contrast can also come from texture, shape or size. One round shape among squares is a focal point, with no color needed.' },
      { say: 'A red apple in a field of green stands out. A red apple in a basket of red apples does not. Contrast only works if the rest is calm.' },
      {
        say: 'A famous placement guide is the rule of thirds. Divide the page into three columns and three rows, and put your subject on a line or crossing.',
        board: {
          title: 'The rule of thirds',
          lines: [
            'Two vertical lines divide the width in three equal parts',
            'Two horizontal lines divide the height in three',
            'Four crossings: strong spots for a focal point',
            'A guide, not a law: break it on purpose',
          ],
        },
      },
      {
        solve: {
          title: 'Finding the thirds',
          prompt: 'A poster is 18 inches wide and 24 inches tall. How many inches from the left edge is the right-hand vertical thirds line?',
          answer: 12,
          unit: 'inches',
          hints: [
            'Divide the width into three equal parts: 18 ÷ 3 = ?',
            'The first line is at 6 inches. The second line is at 2 × 6.',
          ],
          solution: 'The width splits into 18 ÷ 3 = 6-inch columns. The vertical lines sit at 6 and 12 inches from the left edge. The right-hand one is at 12 inches. (The horizontal lines are at 8 and 16 inches down the 24-inch height.)',
          after: 'Most cameras and phones can show this grid for a reason. It is a quick way to avoid dead-center placement.',
        },
      },
      { say: 'Why does it work? A subject dead in the center is stable, but static. Off center, the empty space gives the eye something to do.' },
      {
        lab: {
          title: 'Three thumbnails of one pose',
          at: 1,
          intro: 'Come to the model’s stand. Cosmo is seated and looking to the left. We will sketch three tiny compositions of him.',
          steps: [
            {
              do: 'Thumbnail 1: Cosmo small, in the center',
              see: 'You draw a small box and put a tiny Cosmo in the middle, lots of empty space around him. It feels still, quiet, maybe a little lost.',
            },
            {
              do: 'Thumbnail 2: Cosmo on the right third, looking left',
              see: 'You put him on the right vertical third, with open space ahead of his gaze. The picture feels like it is going somewhere, as if he is about to say something.',
            },
            {
              do: 'Thumbnail 3: crop tight on his face',
              ask: 'The third thumbnail fills the frame with Cosmo’s face. What does it do?',
              replies: [
                'Feels close and intense, with no breathing room',
                'Feels calm and distant',
                'Feels exactly like the first one',
              ],
              right: 0,
              why: 'Cropping close removes empty space and puts the viewer nose to nose with the subject. Space around a subject creates distance; less space creates intensity.',
            },
            {
              do: 'Compare the three side by side',
              see: 'Same model, same pose, three different moods. The only thing you changed was where he stands in the box and how much room he has.',
            },
          ],
          record: 'In your own words: which thumbnail would you use for a poster about loneliness, and why?',
          after: 'Professional designers make dozens of these little thumbnails before they commit to one. They cost nothing.',
        },
      },
      { say: 'One more tool: white space, also called negative space. Empty room is not wasted. It lets the focal point breathe.' },
      {
        check: {
          ask: 'A flyer feels cramped. Text and pictures touch every edge. What is the simplest first fix?',
          replies: [
            'Remove something and leave more empty space',
            'Make every element larger',
            'Add a border to hold it all in',
          ],
          right: 0,
          why: 'Crowded designs lose their focal point. Cutting an element or two and leaving open space gives the remaining ones room to speak. More size makes it worse.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a focal point, and how would you make one on a page?',
          example: 'It is the first place the eye goes. I make one by making one thing different (bigger, brighter or darker) and leaving the rest quiet.',
        },
      },
      { pause: PAUSE },
      { say: 'Balance, contrast, a clear focal point, and room to breathe. Next we add color, the loudest element of all.' },
    ],
    recap: [
      'Balance can be symmetrical, asymmetrical or radial, and weight comes from size, darkness, color and detail.',
      'The eye goes to what is different: contrast builds the focal point, and calm elsewhere protects it.',
      'The rule of thirds is a starting guide: put the subject on a line or crossing, not always dead center.',
      'White space is not wasted. It lets the focal point breathe.',
    ],
    words: [
      { term: 'composition', means: 'how the elements are arranged within the edges of a picture' },
      { term: 'visual weight', means: 'how strongly an element pulls the eye: big, dark, bright or busy things weigh more' },
      { term: 'asymmetrical balance', means: 'unlike elements that still feel equal in weight' },
      { term: 'focal point', means: 'the place the eye goes first' },
      { term: 'rule of thirds', means: 'a guide that divides the page in thirds and places the subject on a line or crossing' },
      { term: 'white space', means: 'empty area around elements; also called negative space' },
    ],
    homework: {
      deed: 'Make three thumbnail sketches of one subject and pick the best',
      how: 'Choose a simple subject (a mug, a pet, a friend). Draw three small rectangles, about 2 × 3 inches each. In each, place the subject differently: centered, on a third, and cropped tight. Under each write the feeling it gives. Show them to someone and ask which feels most like a story. Circle the winner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'art102-3',
    title: 'Color theory: hue, value, saturation and harmony',
    minutes: 13,
    goals: [
      'Describe any color by its hue, value and saturation',
      'Build harmonies from the color wheel: complementary, analogous and triadic',
      'Predict what a mix will look like and why it goes muddy',
    ],
    steps: [
      {
        say: 'Color is the loudest element in design. Used with care it sets a mood in a glance. Used carelessly it makes a mess. Let’s learn the controls.',
        board: {
          title: 'ART 102 · Lesson 3: Color theory',
          lines: [
            'Three dials: hue, value, saturation',
            'The color wheel and its harmonies',
            'Warm and cool; tints, shades and tones',
            'Light mixes differently from paint',
          ],
        },
      },
      {
        say: 'Any color can be described with three properties. Name all three and someone else could mix it.',
        board: {
          title: 'The three dials',
          lines: [
            'Hue: which color it is: red, yellow, green, blue…',
            'Value: how light or dark it is',
            'Saturation: how pure and intense, versus gray and dull',
            'Pink = red hue, high value. Brick = red, low value, less pure',
          ],
        },
      },
      { say: 'Saturation is also called chroma or intensity. A tomato is highly saturated. Mix gray into that same red and you get a dull, dusty red.' },
      {
        say: 'Painters arrange hues on a wheel. The primaries are red, yellow and blue. Mix two and you get a secondary: orange, green or violet.',
        board: {
          title: 'The painter’s color wheel',
          lines: [
            'Primary: red, yellow, blue',
            'Secondary: orange, green, violet (each mixes two primaries)',
            'Tertiary: in-between hues, like red-orange or blue-green',
            'Opposite across the wheel = complement',
          ],
        },
      },
      { say: 'The wheel is the map. Now harmonies: ways to pick colors that look good together because of where they sit on it.' },
      {
        say: 'Three classic harmonies. Complementary uses opposites. Analogous uses neighbors. Triadic uses three evenly spaced.',
        board: {
          title: 'Harmonies',
          lines: [
            'Complementary: opposites (blue+orange, red+green, yellow+violet)',
            'Analogous: neighbors (yellow, yellow-green, green)',
            'Triadic: three evenly spaced (red, yellow, blue)',
            'Complements give the strongest contrast of hue',
          ],
        },
      },
      { say: 'Black, white and gray have no hue at all. Designers call them neutrals, and they are the calm background that lets a color shine.' },
      {
        check: {
          ask: 'You want a calm, soothing poster for a spa. Which scheme is the most natural fit?',
          replies: [
            'Analogous: blues and blue-greens',
            'Complementary: strong red and green',
            'Triadic: full red, yellow and blue',
          ],
          right: 0,
          why: 'Neighboring hues sit quietly together and feel harmonious. Complements and full triads are lively and loud: great for a circus, less so for a spa.',
        },
      },
      {
        say: 'Colors also have temperature. Reds, oranges and yellows feel warm. Blues, greens and violets feel cool. Warm colors seem to come forward.',
        board: {
          title: 'Tint, shade, tone, temperature',
          lines: [
            'Tint = hue + white (lighter)',
            'Shade = hue + black (darker)',
            'Tone = hue + gray (duller)',
            'Warm advance, cool recede: a depth cue',
          ],
        },
      },
      {
        lab: {
          title: 'Mixing paint on the palette',
          at: 0,
          intro: 'Come to the demonstration table. Tubes of red, yellow, blue and white sit by a palette. Let’s see what theory predicts.',
          steps: [
            {
              do: 'Mix blue and yellow',
              see: 'A green appears. A cool lemon yellow with a blue gives a bright green; a warm golden yellow gives a duller, olive green. The primaries you choose matter.',
            },
            {
              do: 'Mix some orange, then stir a bit into the blue',
              see: 'Red and yellow make orange. Stirred into blue, it dulls the blue to a grayer, muted blue. Orange is blue’s complement; complements cancel each other’s intensity.',
            },
            {
              do: 'Dull a pure red',
              ask: 'You want a muted, earthy red-brown. What do you add a little of?',
              replies: [
                'Green, red’s complement',
                'White',
                'More red',
              ],
              right: 0,
              why: 'A touch of the complement lowers saturation without changing the basic hue. White would give you pink, a tint, which is lighter, not duller.',
            },
            {
              do: 'Add white to the pure red',
              see: 'Pink. The hue is still red, but the value is higher. That is a tint.',
            },
            {
              do: 'Mix red, yellow and blue together',
              see: 'A dull brownish-gray mud. Too many hues cancel each other out. Mixing with a plan beats stirring everything together.',
            },
          ],
          record: 'In your own words: how would you make a darker, duller green that still looks green?',
          after: 'Painters mix with a purpose. Your handy rule: to dull a color, add a little of its complement.',
        },
      },
      { say: 'Screens work differently. A screen starts dark and adds light. Red, green and blue light together make white, the opposite of paint.' },
      { say: 'Screens have their own wheel, too: there, red’s opposite is cyan, not green. The complements in this lesson belong to the painter’s wheel.' },
      {
        say: 'On a screen, a color is usually three numbers from 0 to 255: how much red, green and blue light. Web pages write them as six-digit hex codes.',
        board: {
          title: 'Light versus paint',
          lines: [
            'Light (screens): add red + green + blue = white',
            'Paint, ink: mix pigments = darker, duller',
            'RGB: 3 numbers, each 0–255; hex: two digits a channel',
            '#FF0000 = full red; #FFFFFF = all three full, so white',
          ],
        },
      },
      { say: 'Hex is base 16. Its digits run 0 to 9, then A to F for ten to fifteen. In a pair, the first digit counts sixteens: FF is 15 × 16 + 15 = 255.' },
      {
        solve: {
          title: 'Reading a hex code',
          prompt: 'A web color is `#FF8000`. Each pair of digits is one channel in base 16, in the order red, green, blue, and `FF` is 255. How much green light is in it, from 0 to 255?',
          answer: 128,
          accept: ['0x80'],
          hints: [
            'The code splits into three pairs: FF, 80, 00. Green is the middle pair.',
            'The middle pair is 80 in base 16: 8 × 16 + 0 = ?',
          ],
          solution: 'FF 80 00 means red 255, green 128, blue 0. In base 16, 80 = 8 × 16 + 0 = 128. Full red plus half green makes an orange.',
          after: 'Now you can read any hex code you meet in a web page’s style sheet or a design app’s color picker.',
        },
      },
      {
        check: {
          ask: 'Two gray squares are identical. One sits on a dark background, the other on a light one. What do you see?',
          replies: [
            'The one on dark looks lighter, because of the contrast around it',
            'They look the same, because they are the same',
            'The one on dark looks darker',
          ],
          right: 0,
          why: 'This is simultaneous contrast: surroundings change how we see a color. It is why you always judge a color in its context, not alone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a tint, a shade and a tone?',
          look: ['white', 'black', 'gray', 'lighter', 'darker', 'duller'],
          model: 'A tint is a hue with white added, so it is lighter. A shade is a hue with black added, so it is darker. A tone is a hue with gray added, so it is duller.',
        },
      },
      { pause: PAUSE },
      { say: 'A common rule of thumb for a palette: about sixty percent one color, thirty percent a second, and a ten percent accent.' },
      { say: 'Color is a tool. Pick a harmony on purpose, vary the value, and keep one color the star. Next lesson you use it all.' },
    ],
    recap: [
      'Every color has a hue (which), a value (light or dark) and a saturation (pure or dull).',
      'Complementary, analogous and triadic harmonies come from where hues sit on the wheel.',
      'Tints add white, shades add black, tones add gray. A touch of the complement dulls a color.',
      'Light mixes toward white, pigment toward mud. Surroundings change how a color looks.',
    ],
    words: [
      { term: 'hue', means: 'which color it is, such as red or blue' },
      { term: 'saturation', means: 'how pure and intense a color is, as opposed to grayed' },
      { term: 'complementary colors', means: 'colors opposite each other on the wheel' },
      { term: 'analogous colors', means: 'colors next to each other on the wheel' },
      { term: 'tint, shade, tone', means: 'a hue with white, black or gray added' },
      { term: 'RGB', means: 'red, green and blue light: how screens make color' },
    ],
    homework: {
      deed: 'Build a twelve-color wheel from three primaries',
      how: 'Use paint, markers or colored pencils with a warm and a cool version of red, yellow and blue if you have them. On paper, draw a circle split into twelve wedges. Place the primaries evenly, mix the secondaries between them, then mix the tertiaries. Label each. Pick one complementary pair and mix them to see the dull middle.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'art102-4',
    title: 'Designing a poster from sketch to finish',
    minutes: 14,
    goals: [
      'Plan a poster around one clear message and one focal point',
      'Build a hierarchy: headline, image and details',
      'Test a draft and revise it before it is final',
    ],
    steps: [
      {
        say: 'Today you put it all to work. We take a poster from a blank page to done, and I will show you the steps a working designer actually follows.',
        board: {
          title: 'ART 102 · Lesson 4: A poster from sketch to finish',
          lines: [
            '1. Message and audience',
            '2. Thumbnails: many, small, fast',
            '3. Hierarchy, type, color',
            '4. Test, get feedback, revise',
          ],
        },
      },
      { say: 'The biggest mistake is starting at the keyboard or the paint. Start with a sentence: what is this poster for, and who is it for?' },
      {
        say: 'Good posters say one thing. Designers call it the single-minded message. If you need “and” to describe it, you have two posters.',
        board: {
          title: 'Step 1: the message',
          lines: [
            'What is it? (a bake sale, a concert, a lost cat)',
            'Who must see it? (students, neighbors)',
            'What must they do? (come, call, vote)',
            'Must-haves: what, when, where, how to learn more',
          ],
        },
      },
      {
        say: 'Step two, thumbnails. Draw six to nine tiny boxes and sketch a different layout in each. Do not erase and do not fall in love.',
        board: {
          title: 'Step 2: thumbnails',
          lines: [
            'Small: about 2 inches wide, in pencil',
            'Different on purpose: vary where the focal point sits',
            'Pick the best two, then mock up one at full size',
            'Squint: can you still see the focal point?',
          ],
        },
      },
      { say: 'A poster also has a format: the shape of the sheet. Tall suits a person or a tower, wide suits a landscape. Choose it on purpose.' },
      {
        check: {
          ask: 'You have drawn one layout and you like it. What does a good designer do next?',
          replies: [
            'Draw several more different ones before choosing',
            'Start the final version right away',
            'Add more detail to the one layout',
          ],
          right: 0,
          why: 'The first idea is rarely the best. Cheap thumbnails let you test many ideas in minutes. Pick after you have compared, not before.',
        },
      },
      {
        say: 'Step three: hierarchy. Viewers read in an order you set with size and contrast. A poster needs about three levels.',
        board: {
          title: 'Step 3: hierarchy and type',
          lines: [
            'Level 1: headline or image, seen first, from far away',
            'Level 2: what, when, where, in a medium size',
            'Level 3: fine print: website, price, sponsors',
            'Use two typefaces at most; keep text high-contrast',
          ],
        },
      },
      { say: 'Type is also design. A typeface has a mood. Pair one for headlines and one for details, and vary only size and weight beyond that.' },
      { say: 'Leave margins. Text and pictures too near the edge look cramped and can be cut off in printing. Half an inch is a sensible minimum.' },
      { say: 'Color: pick a small palette, such as three colors plus black and white. Make text strongly different in value from what is behind it.' },
      {
        check: {
          ask: 'A poster has light yellow text on a white background. What is the problem?',
          replies: [
            'The values are too close, so the text is hard to read',
            'Yellow is not allowed on posters',
            'The text needs a larger font only',
          ],
          right: 0,
          why: 'Readability comes from value contrast, not just hue. Light on light fades away. Dark on light, or light on dark, reads from across a room.',
        },
      },
      {
        lab: {
          title: 'Critiquing three posters',
          at: 0,
          intro: 'Come to the demonstration table. Three posters for the same concert are pinned up. Let’s see which works, and why.',
          steps: [
            {
              do: 'Step back ten feet and squint at Poster A',
              see: 'Poster A has six fonts, five colors and a picture in each corner. From ten feet it is a blur. You cannot tell what it is for.',
            },
            {
              do: 'Squint at Poster B',
              see: 'Poster B has one huge shape in red on a dark ground, the band’s name in white beneath it. Even from ten feet you can read it, and your eye goes straight to the shape.',
            },
            {
              do: 'Find the date on Poster C',
              ask: 'Poster C has great art but the date and place are tiny and in pale gray. What is wrong?',
              replies: [
                'The must-have information is too weak in the hierarchy',
                'The art is too good',
                'Gray is the wrong hue',
              ],
              right: 0,
              why: 'A poster that does not tell you when and where has failed, however good it looks. The must-haves belong at level 2: clear and readable.',
            },
            {
              do: 'Rank them for the concert',
              see: 'You choose B, then C, then A. B gets across the message quickly. C needs only a stronger date. A needs half its elements removed.',
            },
          ],
          record: 'In your own words: what would you change on Poster A first, and why?',
          after: 'You just did what designers do every day: compare, squint, and cut. Critiquing other work sharpens your own.',
        },
      },
      { say: 'Step four: test and revise. Pin it up, step back ten feet and squint. Ask a stranger what it is for. Their first guess tells you if it works.' },
      {
        say: 'Now you try one piece of the job: the words. Words are part of the poster and they have a hierarchy too.',
        board: {
          title: 'Poster copy',
          lines: [
            'Headline: six words or fewer',
            'When: day, date, time',
            'Where: place, so a stranger can find it',
            'Cut every other word that you can',
          ],
        },
      },
      {
        code: {
          title: 'Write the poster’s words',
          kind: 'write',
          prompt: 'Write the words for a school bake sale poster. Put the headline (six words or fewer) alone on the first line. Then give the day, the time and the place, each on its own line.',
          starter: 'Come to our bake sale at some point somewhere.',
          tests: [
            { name: 'A headline of six words or fewer on its own first line', uses: '^\\s*(?:\\S+[ \\t]+){0,5}\\S+[ \\t]*\\n' },
            { name: 'A day of the week', uses: '\\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b', flags: 'i' },
            { name: 'A time, such as 10 AM', uses: '\\b(?:\\d{1,2}(?::\\d\\d)?\\s?(?:am|pm|a\\.m\\.|p\\.m\\.)|noon\\b)', flags: 'i' },
            { name: 'A place, below the headline', uses: '\\n[^\\n]*\\b(?:room|classroom|hall|library|gym|gymnasium|cafeteria|cafe|lobby|lounge|office|lawn|quad|field|stadium|track|church|auditorium|plaza|square|garden|steps|entrance|porch|yard|driveway|lot|center|centre|building|commons|campus|school|store|market|street|st|avenue|ave|road|rd|lane|drive|boulevard|blvd|park|courtyard|pavilion|corner)\\b', flags: 'i' },
            { name: 'Short: 40 words or fewer', words: [null, 40] },
          ],
          hints: [
            'Make the first line short and catchy: for example, the name of the event.',
            'Put each must-have on its own line: a day like Saturday, a time like 10 AM, and a place like the library or the lawn.',
          ],
          solution: 'Fall Bake Sale\nSaturday, October 12\n10 AM to 2 PM\nHighstrand Commons lawn\nHomemade treats, all under $3',
          review: 'Look for a short headline alone on line one, then the day, the time and the place in a clear order, with nothing extra that would crowd the poster.',
          after: 'Short, ordered, and complete. A stranger could act on that in three seconds.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the four steps of making a poster, in order.',
          example: 'Message first, then thumbnails, then hierarchy and type and color, then test it with a squint and a stranger and revise.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have the whole grammar: elements, composition, color and process. Use it on every flyer, slide or screen you make.' },
    ],
    recap: [
      'Start with one message and one audience, and list the must-haves: what, when, where.',
      'Draw many small thumbnails before choosing, and pick after comparing.',
      'Build a hierarchy in three levels. Use two typefaces at most, a small palette and strong value contrast for text.',
      'Test from ten feet away and with a stranger, then revise. Cutting usually helps most.',
    ],
    words: [
      { term: 'thumbnail', means: 'a very small quick sketch used to test a layout' },
      { term: 'hierarchy', means: 'the order in which a viewer reads things, set by size and contrast' },
      { term: 'typeface', means: 'a family of letter designs, such as a serif or a sans serif' },
      { term: 'palette', means: 'the small set of colors chosen for a design' },
      { term: 'critique', means: 'a careful look at work, naming what works and what to change' },
    ],
    homework: {
      deed: 'Design and test a real poster for something you care about',
      how: 'Pick a real event or cause (a club meeting, a garage sale, a lost-pet notice). Write the one-sentence message. Draw six thumbnails, choose one, and make it full size on paper or in a free tool like Canva. Pin it up, step back ten feet, and ask two people what it is for and what it says. Change one thing based on their answers.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A designer draws a square, then adds shading so it looks like a cube sitting on a table. The element that changed from a shape to something else is now a…',
    replies: ['Line', 'Form', 'Texture', 'Tone'],
    right: 1,
    why: 'A shape is flat. Shading or perspective gives it depth, and a shape with depth is a form. A cube is a form; a square is a shape.',
  },
  {
    ask: 'A photograph of rough tree bark is printed on smooth paper as a poster background. What kind of texture does it have?',
    replies: ['Actual', 'Implied line', 'None at all', 'Visual'],
    right: 3,
    why: 'You cannot feel bark on smooth paper, so the texture is only seen: visual texture. Actual texture is one you could touch.',
  },
  {
    ask: 'The left half of a page shows one huge pale shape. The right shows one small, very dark, jagged shape, and the two sides feel equally heavy. How would a designer describe the balance?',
    replies: [
      'Symmetrical, because there are two shapes',
      'Radial, because they are opposite',
      'Asymmetrical, with unlike elements of similar weight',
      'Unbalanced, because the sizes differ',
    ],
    right: 2,
    why: 'Visual weight depends on darkness and sharpness as well as size. Different elements that feel equally heavy give asymmetrical balance.',
  },
  {
    ask: 'Which would make the strongest focal point on a calm, mostly blue poster?',
    replies: [
      'One small orange shape',
      'Three more blue shapes',
      'A pale blue border',
      'A slightly darker blue background',
    ],
    right: 0,
    why: 'Contrast draws the eye. Orange is blue’s complement, so a small orange shape in a quiet blue field is the one thing that is different.',
  },
  {
    ask: 'A banner is 30 inches wide. Where does its left vertical thirds line sit?',
    replies: ['3 inches', '15 inches', '10 inches', '20 inches'],
    right: 2,
    why: 'Thirds divide the width into three equal parts: 30 ÷ 3 = 10 inches. The lines are at 10 and 20 inches, measured from the left edge.',
  },
  {
    ask: 'You mix a bright red with a little green paint. What is the likely result?',
    replies: [
      'A brighter, more saturated red',
      'A duller red heading toward brown',
      'A bright orange',
      'A pink tint',
    ],
    right: 1,
    why: 'Green is red’s complement. A little of it lowers the saturation and the value slightly, giving a muted, earthy red-brown. Pink would need white.',
  },
  {
    ask: 'A designer wants a quiet, harmonious cover in neighboring colors. Which set is analogous?',
    replies: [
      'Red, blue and yellow',
      'Blue and orange',
      'Yellow, yellow-green and green',
      'Violet and yellow',
    ],
    right: 2,
    why: 'Analogous colors sit next to each other on the wheel. Red, blue and yellow are a triad; blue and orange, and violet and yellow, are complementary pairs.',
  },
  {
    ask: 'A website’s color is `#00FF00`, in order red, green, blue. Which light is at full strength?',
    replies: ['Green', 'Red', 'Blue', 'All three'],
    right: 0,
    why: 'The pairs read 00 for red, FF (255) for green and 00 for blue. Only green is at full strength, so the color is pure bright green.',
  },
  {
    ask: 'You are about to start the final art for a poster. What should you already have done?',
    replies: [
      'Chosen the typeface and finished all the artwork',
      'Written the message and compared several thumbnails',
      'Printed copies for everyone',
      'Added every detail you could fit',
    ],
    right: 1,
    why: 'The final art comes last. First the single message, then many cheap thumbnails to compare. Decisions are cheap on a thumbnail and costly in a finished piece.',
  },
  {
    ask: 'From ten feet away a poster is a blur of text, images and colors, and no one can say what it is for. What should you do first?',
    replies: [
      'Make the fonts smaller',
      'Add more images to explain it',
      'Add a border',
      'Cut elements and strengthen one focal point',
    ],
    right: 3,
    why: 'A poster that fails the ten-foot squint has too many competing elements. Cutting and strengthening one focal point fixes it faster than adding anything.',
  },
];
