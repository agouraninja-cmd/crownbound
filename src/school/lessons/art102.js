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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'art102-5',
    title: 'Fixing a weak layout, step by step',
    minutes: 13,
    goals: [
      'Diagnose a weak layout by asking three questions in order',
      'Fix it with grouping, alignment and space, in that order',
      'Spot the common slips: tangents, thin margins and equal emphasis',
    ],
    steps: [
      {
        say: 'Unit one gave you the grammar. Now we practice on messy, realistic work. Today we rescue a bad flyer, because fixing is how you learn what good is.',
        board: {
          title: 'ART 102 · Lesson 5: Fixing a weak layout',
          lines: [
            'Diagnose first, then fix, in a set order',
            'Group related things · align them · give them room',
            'Watch for tangents, thin margins and equal emphasis',
            'Check your own work with a squint',
          ],
        },
      },
      { say: 'Here is the patient. A yard sale flyer. Everything is centered. Six text sizes, five typefaces, and words running right to the paper’s edge.' },
      { say: 'Beginners reach for the mouse and start changing things. Don’t. Look first. A doctor who prescribes before examining is guessing.' },
      {
        say: 'Ask four questions, in this order. Each one tells you what to do next.',
        board: {
          title: 'Diagnose in order',
          lines: [
            '1. What do I see first? Is that the right thing?',
            '2. Can a stranger find the day, time and place?',
            '3. Is anything fighting for attention for no reason?',
            '4. Do the edges feel crowded or cramped?',
          ],
        },
      },
      { say: 'On our flyer: the eye lands on a clip-art sun, not the sale. The place is buried, four items shout at once, and text hugs the edges.' },
      { say: 'Step one of every fix is the same: cut. Remove the clip art, two typefaces and the line that says nothing. Weak layouts rarely lack things.' },
      {
        say: 'After cutting, three tools do most of the work: proximity, alignment and space.',
        board: {
          title: 'Group, align, space',
          lines: [
            'Proximity: things that belong together sit close together',
            'Alignment: pick a shared edge and stick to it',
            'Space: margins and gaps are part of the design',
            'Do them in this order: group, align, then space',
          ],
        },
      },
      { say: 'Proximity first. Day, time and place are one idea, “when and where,” so they become one block. The price and rain plan get groups of their own.' },
      {
        check: {
          ask: 'On a flyer, the date is at the top, the time in the middle and the address at the bottom. What is the best first fix?',
          replies: [
            'Group date, time and place into one block',
            'Make all three the same giant size',
            'Center each one on its own',
          ],
          right: 0,
          why: 'Things that belong together should sit together. One block tells the reader “this is the when and where,” and the scattered version makes them hunt for it.',
        },
      },
      { say: 'Alignment next. Choose one left edge and line everything up to it. Mixed alignment looks accidental, and viewers feel it without knowing why.' },
      { say: 'Centering is not wrong for a short formal line, like an invitation. A centered paragraph is hard to read, because every line starts somewhere new.' },
      {
        say: 'Now the common slips. You will make these, and so does everyone, so learn to spot them.',
        board: {
          title: 'Four common slips',
          lines: [
            'Tangent: two edges just kiss. Overlap them or separate them',
            'Thin margins: text crowding the edge looks cut off',
            'Equal emphasis: if all is loud, nothing is heard',
            'Stretched or squashed images: always scale in proportion',
          ],
        },
      },
      { say: 'Margins are measurable, so let’s measure one. A common starting point on letter paper is a three-quarter-inch margin on every side.' },
      {
        solve: {
          title: 'The live area',
          prompt: 'A letter flyer is 8.5 inches wide and 11 inches tall. You keep a 0.75-inch margin on all four sides. How wide is the live area, where text may go?',
          answer: 7,
          unit: 'inches',
          hints: [
            'There is a margin on the left and on the right, so subtract it twice.',
            '8.5 − 0.75 − 0.75 = ?',
          ],
          solution: 'The margin takes 0.75 from each side, 1.5 in all. 8.5 − 1.5 = 7 inches wide. The height is 11 − 1.5 = 9.5 inches, so the live area is 7 by 9.5.',
          after: 'Seven inches wide. Write numbers like that down once, and every flyer you make starts tidy.',
        },
      },
      {
        lab: {
          title: 'Redlining the yard sale flyer',
          at: 0,
          intro: 'Come to the demonstration table. The bad flyer is pinned up beside a blank copy and a red pencil. We fix it in order.',
          steps: [
            {
              do: 'Squint at the original',
              see: 'It blurs into one gray block with a bright spot where the clip-art sun sits. The sale itself is invisible.',
            },
            {
              do: 'Cut the sun and two typefaces',
              see: 'The flyer relaxes at once. Two typefaces remain, one for the headline and one for details, and the empty space already helps.',
            },
            {
              do: 'Group the when and where into one block',
              ask: 'Which belong in the same block as the date?',
              replies: [
                'The time and the address',
                'The line about parking rules',
                'The decorative border',
              ],
              right: 0,
              why: 'Date, time and address are what a stranger needs to show up. Parking and decoration are extras and belong apart, or out.',
            },
            {
              do: 'Left-align the blocks to one edge',
              see: 'A clean vertical line appears down the left side. Your eye now moves from the headline down through the blocks without bumping.',
            },
            {
              do: 'Push every block in from the paper’s edge',
              see: 'The margins return and the page looks finished. The same words, with nothing added, now read as professional.',
            },
          ],
          record: 'In your own words: which one change helped the flyer most, and what did it make easier for the reader?',
          after: 'Cut, group, align, space. That order will fix most layouts you ever meet.',
        },
      },
      {
        check: {
          ask: 'A photo is wider than its space, so you squeeze it narrower until it fits. What went wrong?',
          replies: [
            'Nothing: stretching is fine if it fits',
            'It is distorted: scale in proportion and crop instead',
            'It needs a border to hide the squeeze',
          ],
          right: 1,
          why: 'Squeezing distorts faces and circles. Hold the proportions while you resize, then crop away what does not fit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the four diagnosing questions, and the four fixing steps in order.',
          example: 'See first, find the facts, anything fighting, crowded edges. Then cut, group, align, space.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework, find a real flyer in the wild and fix it on paper. Your eyes are about to get picky, and that is the point.' },
    ],
    recap: [
      'Diagnose before you fix: what is seen first, can the facts be found, what is fighting, what is crowded.',
      'Fix in order: cut, group related things, align to a shared edge, then give everything room.',
      'Watch for tangents, thin margins, equal emphasis and stretched images.',
      'A margin is a number you can plan: on letter paper, 0.75 inch leaves a live area 7 by 9.5.',
    ],
    words: [
      { term: 'proximity', means: 'placing related things close together so they read as one group' },
      { term: 'alignment', means: 'lining things up along a shared edge or center line' },
      { term: 'margin', means: 'the empty border between the content and the paper’s edge' },
      { term: 'live area', means: 'the part of the page inside the margins where content is safe' },
      { term: 'tangent', means: 'two edges that just touch, which looks accidental' },
    ],
    homework: {
      deed: 'Redline a real flyer: diagnose it, then sketch the fixed version',
      how: '1. Take a flyer, notice-board poster or sign you find around town (a photo of it is fine). 2. Squint at it and write the four diagnosing answers: first thing seen, are the facts findable, what fights, what is crowded. 3. Sketch a fixed version by hand: cut, group, align, space. 4. Write one sentence saying what changed most.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'art102-6',
    title: 'Palettes you can trust: the 60-30-10 plan',
    minutes: 13,
    goals: [
      'Build a three-part palette with a dominant, a support and an accent',
      'Mute a color on purpose instead of mixing mud',
      'Read the red, green and blue values in a hex code',
    ],
    steps: [
      {
        say: 'Color theory told you what colors do. Practice is choosing a handful that work together, every time. Beginners use too many, so we start with a plan.',
        board: {
          title: 'ART 102 · Lesson 6: Palettes you can trust',
          lines: [
            'A palette is a small chosen set, not a rainbow',
            'The 60-30-10 plan: dominant, support, accent',
            'Mute colors with the complement, not mud',
            'Read hex codes: two digits each for red, green, blue',
          ],
        },
      },
      { say: 'Think of an outfit. One main color, one that supports it, and one small pop, like a scarf. People get dressed this way without thinking.' },
      {
        say: 'Designers call it the 60-30-10 plan. It is a handy rule of thumb, not a law of nature.',
        board: {
          title: 'The 60-30-10 plan',
          lines: [
            '60%: the dominant color, usually calm. Sets the mood',
            '30%: the support color. Adds interest to the dominant',
            '10%: the accent. Small, strong, and used for the focal point',
            'Neutrals (white, black, gray, cream) are extra',
          ],
        },
      },
      { say: 'The accent is the key idea. It is the thing you want seen, so it must be rare. If the accent covers half the poster, it stops being an accent.' },
      { say: 'The dominant should usually be the quietest color, because it covers the most. A loud dominant tires the eye within seconds.' },
      {
        solve: {
          title: 'How much accent?',
          prompt: 'A poster is 24 inches wide and 36 inches tall. You follow the 60-30-10 plan. How many square inches should the accent color cover?',
          answer: 86.4,
          unit: 'square inches',
          hints: [
            'First find the poster’s whole area: width times height.',
            '24 × 36 = 864. The accent is 10 percent of that.',
          ],
          solution: 'The area is 24 × 36 = 864 square inches. Ten percent of 864 is 86.4 square inches, about the size of a sheet of notebook paper. That is the accent’s budget.',
          after: 'About one sheet of notebook paper on a big poster. Small, and that is why it works.',
        },
      },
      {
        check: {
          ask: 'You are designing a calm blue and cream poster with a single red call-to-action button. Which part is the accent?',
          replies: [
            'The blue background',
            'The cream text area',
            'The red button',
          ],
          right: 2,
          why: 'The accent is the small, strong note you want noticed. The blue is the dominant, the cream the support, and the button the accent that wins attention.',
        },
      },
      { say: 'Raw colors from a tube or a screen are loud. Professional palettes lean on muted, slightly dull versions, with a few pure ones for the accent.' },
      { say: 'A common mistake is picking five favorite colors and using them all at once. Three colors in proportion beat five at equal weight.' },
      {
        say: 'You learned that a little complement dulls a color. Here are the three safe ways to adjust one.',
        board: {
          title: 'Three ways to adjust a color',
          lines: [
            'Add white: a tint, lighter. Add black: a shade, darker',
            'Add the complement: a duller tone, same hue family',
            'Add gray: also duller, and easy to control on screen',
            'Avoid stirring in many hues. That makes mud',
          ],
        },
      },
      {
        lab: {
          title: 'Building a palette on the table',
          at: 0,
          intro: 'Come to the demonstration table. Paint, cards and a clean palette are laid out. We will build one palette for a bakery flyer, from nothing.',
          steps: [
            {
              do: 'Pick the dominant: mix a warm cream',
              see: 'Yellow, a speck of red and plenty of white give a soft cream. It is calm and fills a lot of space without tiring the eye.',
            },
            {
              do: 'Pick the support: mix a muted brown',
              see: 'Orange with a little blue turns toward a warm brown. It sits well with the cream because both come from the warm side of the wheel.',
            },
            {
              do: 'Choose the accent',
              ask: 'The bakery wants one color to make its “fresh today” label pop. What is best?',
              replies: [
                'A small patch of strong blue, the complement of the warm browns',
                'More cream, since it already works',
                'A second brown, a little darker',
              ],
              right: 0,
              why: 'A complement is the biggest possible contrast with the warm family, so a little blue is seen at once. More cream or brown gives no contrast at all.',
            },
            {
              do: 'Paint three swatches in proportion on a card',
              see: 'Mostly cream, a band of brown, and a small blue square. Even before there is any lettering, it already feels like a bakery.',
            },
          ],
          record: 'In your own words: why did the blue work as the accent, and what would have happened if it covered half the card?',
          after: 'Palettes are decisions you make once, then use. Write the colors down so they stay the same next time.',
        },
      },
      { say: 'On a screen you save colors as hex codes, six characters after a pound sign. Once you write one down, you can reuse the exact color for years.' },
      { say: 'Neutrals are free. White, black, gray and cream do not count against your three, which is why most designs feel calm.' },
      {
        say: 'A hex code is three pairs: red, green and blue light. Each pair counts from 00 to FF, which means 0 to 255.',
        board: {
          title: 'Reading a hex code',
          lines: [
            '#RRGGBB: red pair, green pair, blue pair',
            '00 is none of that light · FF is all of it (255)',
            '80 is about halfway: 8 × 16 = 128',
            '#FFFFFF is white · #000000 is black · equal pairs are gray',
          ],
        },
      },
      {
        solve: {
          title: 'Half-strength light',
          prompt: 'A gray on a web page is written `#808080`. In decimal, how strong is the red light in it? The scale runs from 0 to 255, and each hex digit counts in sixteens.',
          answer: 128,
          hints: [
            'The red pair is the first two digits: 80. The first digit counts sixteens.',
            '8 × 16 = 128, and the second digit, 0, adds nothing.',
          ],
          solution: 'The pair 80 is 8 sixteens plus 0 ones: 8 × 16 + 0 = 128. Red, green and blue are all 80, so all three lights are about half strength, which makes a middle gray.',
          after: 'Equal pairs always give a gray. A quick trick for spotting a gray in code.',
        },
      },
      {
        check: {
          ask: 'A color on a website is `#FF0000`. What do you expect to see?',
          replies: [
            'A pure bright red',
            'Pure white',
            'A dark gray',
          ],
          right: 0,
          why: 'FF for red is full strength, and 00 for green and blue means none. Only red light is on, so it is the brightest pure red a screen can show.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the three parts of the 60-30-10 plan, and why must the accent stay small?',
          look: ['dominant', 'support', 'accent', 'small', 'focal'],
          model: 'The dominant color covers about sixty percent and sets the mood, the support covers about thirty and adds interest, and the accent is around ten. It stays small so it stands out and draws the eye to the focal point.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework you will pull a palette out of the world. Real designers do this all the time, and a free tool does the sorting.' },
    ],
    recap: [
      'Use the 60-30-10 plan: a calm dominant, a supporting color and a small strong accent.',
      'Adjust colors with white, black, the complement or gray, never by stirring in many hues.',
      'A hex code is red, green and blue pairs from 00 to FF, which means 0 to 255.',
      'Write your palette down once so every piece you make uses the same colors.',
    ],
    words: [
      { term: 'palette', means: 'the small set of colors chosen for one design' },
      { term: 'dominant color', means: 'the main color, covering most of the design' },
      { term: 'accent color', means: 'a small, strong color used to draw the eye' },
      { term: 'tone', means: 'a color made duller by adding gray or its complement' },
      { term: 'hex code', means: 'a six-character code that names a screen color' },
    ],
    homework: {
      deed: 'Pull a 60-30-10 palette from a photo and save its hex codes',
      how: '1. Choose a photo you took that you love, such as a sunset, a market or a room. 2. Open a free palette tool (link below) and upload it, or pick colors by eye. 3. Choose one dominant, one support and one accent, and write down their hex codes. 4. Make a simple strip of three blocks sized 60, 30 and 10 percent, and keep it as a screenshot or on paper.',
      link: 'https://color.adobe.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'art102-7',
    title: 'Type that works: size, hierarchy and spacing',
    minutes: 13,
    goals: [
      'Choose a size scale that makes a clear three-level hierarchy',
      'Pair typefaces safely, with at most two',
      'Set line length and spacing so text is easy to read',
    ],
    steps: [
      {
        say: 'Letters are shapes too, but they carry words. Many layouts fail in the type. Today we make type work, with numbers you can reuse.',
        board: {
          title: 'ART 102 · Lesson 7: Type that works',
          lines: [
            'Hierarchy: headline, subhead, body',
            'A size scale: sizes that grow by a steady ratio',
            'Two typefaces at most',
            'Line length and spacing for easy reading',
          ],
        },
      },
      { say: 'Recall lesson four’s hierarchy: three levels, read in order. Today’s question is how big each one should be. Guessing gives you six sizes.' },
      {
        say: 'A size scale fixes that. Pick a body size, then multiply by a steady ratio to get each step up.',
        board: {
          title: 'A simple size scale',
          lines: [
            'Start with the body size, such as 16 pt on a handout',
            'Multiply by 1.5 for the next level up',
            'Multiply again for the headline',
            'Three sizes, clearly different, all related',
          ],
        },
      },
      { say: 'Differences must be obvious. Fourteen against sixteen point looks like a mistake. Sixteen against twenty-four looks like a decision.' },
      {
        solve: {
          title: 'Build the scale',
          prompt: 'Body text is 12 pt. You multiply by 1.5 for the subhead, then multiply that by 1.5 again for the headline. What is the headline size?',
          answer: 27,
          unit: 'pt',
          hints: [
            'Subhead first: 12 × 1.5 = 18 pt.',
            'Headline: 18 × 1.5 = ?',
          ],
          solution: 'Subhead: 12 × 1.5 = 18 pt. Headline: 18 × 1.5 = 27 pt. The three sizes, 12, 18 and 27, are clearly different and in steady proportion. In practice you could round to 28.',
          after: 'Twelve, eighteen, twenty-seven. Nobody will mistake which is which.',
        },
      },
      {
        say: 'Pairing typefaces trips people up. Two safe rules: use two at most, and make them clearly different, not almost the same.',
        board: {
          title: 'Pairing type',
          lines: [
            'One serif and one sans serif is the classic safe pair',
            'Or use one family in two weights, regular and bold',
            'Two similar faces look like a mistake',
            'Use each for a job, and keep it every time',
          ],
        },
      },
      { say: 'A serif has small feet on its letters, like a printed book. A sans serif has none. Neither is better; the pair gives contrast.' },
      {
        check: {
          ask: 'A poster uses two different serif typefaces that look nearly alike, one for the headline and one for the body. What is the problem?',
          replies: [
            'They are too similar, so the difference looks accidental',
            'You can never use serifs for a headline',
            'Two typefaces are too many; it should have four',
          ],
          right: 0,
          why: 'Contrast should be obvious or absent. Almost the same reads as a mistake. Switch to one serif and one sans, or use one family in two weights.',
        },
      },
      { say: 'Now readability for longer text. Two numbers do most of it. Line length, and the space between lines, called leading.' },
      {
        say: 'Keep lines to roughly forty-five to seventy-five characters. Set leading around one and a quarter to one and a half times the size.',
        board: {
          title: 'Reading comfort',
          lines: [
            'Line length: about 45–75 characters, spaces included',
            'Too long: the eye loses its place on the next line',
            'Leading: line spacing about 1.25–1.5 × the type size',
            'Left-aligned text reads best for paragraphs',
          ],
        },
      },
      { say: 'These are widely used guidelines, not rules to obey blindly. They are a starting point you adjust by looking, as you do everything else.' },
      { say: 'Type also has a mood. A heavy bold feels loud and a thin light face feels quiet, so choose weights to match the message.' },
      { say: 'And never use a decorative script for body text. Scripts are fine for a single short name, but a paragraph in one is exhausting.' },
      {
        lab: {
          title: 'Sorting type samples',
          at: 0,
          intro: 'Come to the demonstration table. Five printed samples of one paragraph are pinned in a row, each set a different way.',
          steps: [
            {
              do: 'Read sample A: lines that run the whole page width',
              see: 'You lose your place at the start of every new line, and your eyes tire quickly. The lines are far too long.',
            },
            {
              do: 'Read sample B: tight line spacing',
              see: 'The lines feel crowded, with the tails of letters touching the line below. It looks like a dense, hard brick.',
            },
            {
              do: 'Read sample C: a narrow column and generous spacing',
              ask: 'Which setting makes sample C the easiest to read?',
              replies: [
                'Medium line length and open leading',
                'The smallest size that fits',
                'All capital letters',
              ],
              right: 0,
              why: 'A column of about 45 to 75 characters with open spacing lets the eye move down smoothly. Capitals and tiny sizes slow readers down.',
            },
            {
              do: 'Read sample D: a long paragraph in capital letters',
              see: 'It takes noticeably longer, because capitals share the same height and the words lose their shape. Keep capitals for short labels.',
            },
          ],
          record: 'In your own words: which sample would you want to read for ten minutes, and what made it easy?',
          after: 'Readability is mostly spacing. The best type designers are the ones nobody notices.',
        },
      },
      {
        code: {
          title: 'Write a short hierarchy',
          kind: 'write',
          prompt: 'Write the text for a library reading-night flyer: a headline of five words or fewer on line one, a subhead on line two, and then two short lines of details on their own lines.',
          starter: 'Reading night at the library is going to happen soon with books and snacks.',
          tests: [
            { name: 'Four or more lines', uses: '^[^\\n]+\\n[^\\n]+\\n[^\\n]+\\n[^\\n]+' },
            { name: 'A headline of five words or fewer on line one', uses: '^\\s*(?:\\S+[ \\t]+){0,4}\\S+[ \\t]*\\n' },
            { name: 'Short: 35 words or fewer', words: [null, 35] },
          ],
          hints: [
            'Line one is your headline: short and catchy, like “Reading Night.”',
            'Line two is a subhead that says what it is, then put the day and the place on their own lines.',
          ],
          solution: 'Reading Night\nBooks, quiet and snacks for all ages\nFriday, 6 PM to 8 PM\nMaple Street Library, back room',
          review: 'Look for a very short headline, a subhead that explains it, and details broken into short lines a reader can scan.',
          after: 'Four lines, three levels. A stranger could read it in three seconds.',
        },
      },
      {
        check: {
          ask: 'You set a flyer’s paragraph at 10 pt, but lines run 110 characters wide. What is the best fix?',
          replies: [
            'Set it all in capitals',
            'Narrow the column to about 45–75 characters',
            'Make the text a different color',
          ],
          right: 1,
          why: 'Very long lines make the eye lose its place. A narrower column, with leading around 1.25 to 1.5 times the size, is the standard fix.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own size scale for body text of 14 pt using a ratio of 1.5, and say why you chose it.',
          example: 'Body 14, subhead 21, headline 31.5 or 32. The ratio makes each level obviously bigger.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework you will fix real type. Pick something you read every day and make it better.' },
    ],
    recap: [
      'Build a size scale from a body size times a steady ratio, such as 1.5, to get a clear hierarchy.',
      'Use two typefaces at most, clearly different, or one family in two weights.',
      'Aim for 45–75 characters a line and leading around 1.25–1.5 times the size.',
      'Capitals suit short labels. Paragraphs read best left-aligned in mixed case.',
    ],
    words: [
      { term: 'size scale', means: 'a set of type sizes that grow by a steady ratio' },
      { term: 'serif', means: 'a typeface with small feet on its letters' },
      { term: 'sans serif', means: 'a typeface without those small feet' },
      { term: 'leading', means: 'the space from one line of text to the next' },
      { term: 'line length', means: 'how many characters fit across one line of text' },
    ],
    homework: {
      deed: 'Restyle one page of text with a size scale and better spacing',
      how: '1. Take a page of plain text, such as a recipe, a club notice or your own résumé. 2. Choose a body size and make a scale by multiplying by 1.5 for the subhead and headline. 3. Pick a pair of free fonts, one serif and one sans, from the link below, and narrow the lines to about 45–75 characters. 4. Print or save the before and after and write one line about the biggest improvement.',
      link: 'https://fonts.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'art102-8',
    title: 'Checking your own work: the five-test routine',
    minutes: 12,
    goals: [
      'Run five quick tests on any design before showing it',
      'Use a grayscale check to judge value and contrast',
      'Estimate a safe type size for a viewing distance',
    ],
    steps: [
      {
        say: 'You can’t trust your first look at your own work. You’ve stared at it too long. Pros use a routine of quick tests, and so will you.',
        board: {
          title: 'ART 102 · Lesson 8: Checking your own work',
          lines: [
            'The five tests: squint, gray, distance, stranger, sleep',
            'Each test catches a different kind of mistake',
            'Run them before you show anyone',
            'Fix one thing, then test again',
          ],
        },
      },
      { say: 'Think of proofreading. You read your own essay and miss typos because your brain fills in what you meant. Design has the same blind spot.' },
      { say: 'So the routine is a habit, like checking your mirrors before a turn. It costs a few minutes and saves an embarrassing print run.' },
      {
        say: 'Here are the five tests. Each takes under a minute, except the last, which takes a night.',
        board: {
          title: 'The five tests',
          lines: [
            '1. Squint: is there one clear focal point?',
            '2. Gray: does it still work with no color?',
            '3. Distance: can it be read from where it will be seen?',
            '4. Stranger: can a new person say what it is for?',
            '5. Sleep: look again tomorrow with fresh eyes',
          ],
        },
      },
      { say: 'The squint you know. It blurs detail so only the big shapes and values remain. If two things compete, the squint shows it.' },
      { say: 'Tape the design to a wall and walk away from it. Distance is a free blur, and you see the design the way a passer-by will.' },
      {
        say: 'The gray test is the second one. Turn your design to grayscale, in a program or by taking a black-and-white photo of it. Color often hides weak value.',
        board: {
          title: 'The grayscale test',
          lines: [
            'Convert to black and white, or photograph in mono mode',
            'Is the focal point still the darkest or lightest thing?',
            'Is text clearly lighter or darker than its background?',
            'Red text on green can vanish in gray',
          ],
        },
      },
      { say: 'Two colors can differ in hue yet share a value. In color they seem to vibrate. In gray they melt together, and text on them is unreadable.' },
      {
        check: {
          ask: 'In grayscale, your orange headline and its green background become almost the same gray. What does this tell you?',
          replies: [
            'The value contrast is too low, so change one color’s lightness',
            'The hues are fine, so leave them',
            'The printer is broken',
          ],
          right: 0,
          why: 'Hue difference is not enough; readers need value contrast as well. Make one color clearly lighter or darker and the text will hold in gray and in color.',
        },
      },
      { say: 'The distance test is about size. Most posters are read from far away. A sign-maker’s rule of thumb is one inch of letter height per ten feet.' },
      {
        solve: {
          title: 'Letters for a hallway',
          prompt: 'A poster headline must be read from 30 feet away down a hallway. Using about one inch of letter height for every ten feet, how tall should its letters be?',
          answer: 3,
          unit: 'inches',
          hints: [
            'How many ten-foot steps are there in 30 feet?',
            '30 ÷ 10 = 3 steps, at one inch each.',
          ],
          solution: 'The rule of thumb is 1 inch of letter height per 10 feet. 30 feet is three tens, so the letters should be about 3 inches tall at least. It is a minimum, so go larger for a headline.',
          after: 'Three inches, at minimum. Most people guess far too small.',
        },
      },
      {
        say: 'Before the stranger test, one more thing to remember about all five.',
        board: {
          title: 'Using the tests well',
          lines: [
            'Test early on thumbnails, not only at the end',
            'Change one thing at a time, then test again',
            'Write each problem down so you do not forget it',
            'Fix the biggest problem first',
          ],
        },
      },
      { say: 'The stranger test is the best one. Ask someone who has never seen it what it is for. A wrong or slow answer is information, so just listen.' },
      {
        lab: {
          title: 'Running the five tests',
          at: 0,
          intro: 'Come to the demonstration table. A concert poster sits under the lamp with a gray copy beside it. Run the tests on it.',
          steps: [
            {
              do: 'Squint at the poster',
              see: 'A bright banner stripe and a glowing guitar fight for first place. Neither wins, which is the first problem.',
            },
            {
              do: 'Look at the gray copy',
              ask: 'The date is pale yellow on a light-pink band. In gray, what do you see?',
              replies: [
                'The date nearly disappears: the two have the same value',
                'The date stands out more than in color',
                'No change at all',
              ],
              right: 0,
              why: 'Pale yellow and light pink are both light. With no hue difference to help, the date has almost no contrast. Darken the type or the band.',
            },
            {
              do: 'Step back to the far wall and read the date',
              see: 'The headline reads fine at that distance. The date and the ticket price do not; they are too small for the room.',
            },
            {
              do: 'Ask a passer-by what the poster is for',
              see: 'They guess “a guitar shop.” It is a concert. The poster never said the word “concert” clearly, and now you know what to add.',
            },
          ],
          record: 'In your own words: which test found the most serious problem, and what would you change first?',
          after: 'Four tests, four different problems. The fifth, sleep, costs nothing and finds the rest.',
        },
      },
      {
        check: {
          ask: 'You finish a poster at midnight and feel it is perfect. Which test do you still need?',
          replies: [
            'None; you are the best judge',
            'Sleep: look again with fresh eyes tomorrow',
            'Another hour staring at it',
          ],
          right: 1,
          why: 'Tired and close to the work, you miss things. A night away resets your eyes. The test is free, and problems appear that you could not see before.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name three of the five tests and say what kind of mistake each one catches.',
          look: ['squint', 'gray', 'distance', 'stranger', 'sleep'],
          model: 'The squint shows whether there is one clear focal point. The gray test shows weak value contrast. The stranger test shows whether people understand the message. The distance test checks size, and sleep resets tired eyes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework, test something you have already made. You will find at least one thing to fix. Everyone does.' },
    ],
    recap: [
      'Run five tests before you show a design: squint, gray, distance, stranger and sleep.',
      'The gray test reveals weak value contrast that bright hues can hide.',
      'A rule of thumb for signs: about one inch of letter height for every ten feet of viewing distance.',
      'Do not explain your design to the stranger. Listen to what they say it is for.',
    ],
    words: [
      { term: 'grayscale', means: 'a version of an image with no color, only light and dark' },
      { term: 'value contrast', means: 'the difference in lightness between two areas' },
      { term: 'legibility', means: 'how easily letters can be told apart and read' },
      { term: 'proof', means: 'a test copy checked for mistakes before the final' },
    ],
    homework: {
      deed: 'Run the five tests on one of your designs and fix the worst problem',
      how: '1. Take any design you made, such as the poster from lesson four. 2. Squint at it, make a grayscale copy (a phone photo in mono mode works), and read it from across the room. 3. Show it to one person and ask what it is for, without explaining. 4. Write down every problem found, fix the worst one, and keep the before and after.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'art102-9',
    title: 'The client brief: what they ask for and what they need',
    minutes: 13,
    goals: [
      'Turn a vague request into a written one-page design brief',
      'Ask the questions that prevent redesigns later',
      'Work backward from a deadline to a start date',
    ],
    steps: [
      {
        say: 'From today we visit the working world. Designers get paid to solve someone else’s problem, so the first skill is not drawing. It is listening.',
        board: {
          title: 'ART 102 · Lesson 9: The client brief',
          lines: [
            'A client asks for a thing; they usually need a result',
            'A brief is one page: goal, audience, must-haves, limits',
            'Ask questions before you open any software',
            'Work backward from the deadline',
          ],
        },
      },
      { say: 'Meet Dolores, who runs a small bakery called Rye and Rise. She writes: “Can you make me a flyer? Something nice. For the market.” That is all.' },
      { say: 'Start designing now and you will guess the size, the message, the audience, even the date. Every wrong guess costs an hour later.' },
      {
        say: 'Professionals ask a standard set of questions first. Many studios put them in a short form the client fills in.',
        board: {
          title: 'Questions for the client',
          lines: [
            'Goal: what should people do after seeing it?',
            'Audience: who are they, and where will they see it?',
            'Must-haves: words, logo, date, price, web address',
            'Limits: size, budget, deadline, colors, what to avoid',
          ],
        },
      },
      { say: 'Dolores answers. Goal: sell out of cinnamon rolls at the Saturday market. Audience: families walking by. She has a logo and a brown and cream look.' },
      {
        say: 'Notice what changed. “Something nice” became “get walkers to stop at a table.” That is a problem a designer can solve, and test.',
        board: {
          title: 'From request to goal',
          lines: [
            'Request: “Something nice, for the market”',
            'Goal: families stop at the table and try a roll',
            'Test: do people stop? Can they read it from four feet?',
            'A goal can be tested. A feeling cannot',
          ],
        },
      },
      { say: 'Good clients are not hiding anything. They just have not thought it through yet, and your questions help them do that.' },
      {
        check: {
          ask: 'A client says, “Make it pop.” What is the best next move?',
          replies: [
            'Ask what the design should make people do, and who they are',
            'Make everything brighter and bigger',
            'Wait for the client to figure it out',
          ],
          right: 0,
          why: '“Pop” is a feeling, not a goal. Asking what people should do and who they are turns it into something you can design and measure.',
        },
      },
      {
        say: 'Next, write the answers on one page. Writing it down protects both of you, because you can point to it when memory fades.',
        board: {
          title: 'A one-page design brief',
          lines: [
            'Project: bakery flyer, market table, one Saturday',
            'Goal: people stop at the table and buy a roll',
            'Audience: families walking by, reading from a few feet',
            'Must-have: logo, name, “fresh today,” price, location',
            'Limits: letter size, brown and cream, ready in a week',
          ],
        },
      },
      { say: 'Send the brief back by email and ask the client to reply “yes, that is right.” Projects often fail because two people pictured different things.' },
      {
        code: {
          title: 'Confirm the brief by email',
          kind: 'write',
          prompt: 'Write a short email to Dolores confirming the brief. Greet her by name, state the goal in one sentence, list the deadline, and ask her to reply to confirm.',
          starter: 'Hi, I got your message and I will make a flyer soon.',
          tests: [
            { name: 'Greets Dolores by name', uses: '\\bDolores\\b' },
            { name: 'Mentions the goal: the market or selling', uses: '\\b(?:market|sell|sale|buy|customers?)\\b', flags: 'i' },
            { name: 'Gives a deadline or a day', uses: '\\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|deadline|by|week)\\b', flags: 'i' },
            { name: 'Asks her to confirm', uses: '\\b(?:confirm|reply|let me know|correct|right)\\b', flags: 'i' },
            { name: 'Short: 90 words or fewer', words: [null, 90] },
          ],
          hints: [
            'Start with “Hi Dolores,” then say what you understood in one sentence.',
            'Add the day you will deliver, and end with a line asking her to reply and confirm it is right.',
          ],
          solution: 'Hi Dolores,\n\nThanks for the details. Here is what I understood: a letter-size flyer in your brown and cream look, so families stop at your market table and buy a cinnamon roll. It needs your logo, “fresh today,” the price and your table’s location.\n\nI can deliver a draft by Wednesday. Please reply to confirm this is right, or tell me what to change.\n\nThanks,\nSam',
          review: 'Look for her name, the goal in one clear sentence, the deadline, and a clear request to confirm. It should be short and friendly.',
          after: 'Short, clear and easy to answer. That one email can save you a week.',
        },
      },
      { say: 'Keep every answer in writing, even a text message. When a client later says “I never asked for that,” the page is your friend.' },
      { say: 'Now the clock. Designs have deadlines, and the work is rarely just design. Printing, approval and your own time all take days.' },
      {
        solve: {
          title: 'Count backward',
          prompt: 'The market is on day 0. The print shop needs 2 days, Dolores needs 1 day to approve, and you need 3 days to design. How many days before the market must you start?',
          answer: 6,
          unit: 'days',
          hints: [
            'Add up the steps that must happen before the market, one after another.',
            '3 days to design + 1 day to approve + 2 days to print = ?',
          ],
          solution: 'The steps run in a row: design (3), approval (1), printing (2). That is 3 + 1 + 2 = 6 days. To be safe, add a spare day or two for a change of plan.',
          after: 'Six days, plus a spare. Working backward is how professionals avoid last-minute panic.',
        },
      },
      {
        lab: {
          title: 'Interviewing the client',
          at: 0,
          intro: 'Come to the demonstration table. Cosmo is playing Dolores today, and a blank brief form lies ready. You ask, and write it down.',
          steps: [
            {
              do: 'Ask: what should people do when they see it?',
              see: 'Dolores pauses, then says: “Stop at the table. Honestly, I just want them to try a roll.” Her goal is much clearer than the request.',
            },
            {
              do: 'Ask who sees it and from how far away',
              ask: 'She says people read it from about four feet, walking past. What does that tell you?',
              replies: [
                'The headline must be big and short',
                'You can use tiny, detailed text',
                'Color does not matter',
              ],
              right: 0,
              why: 'A passer-by gives a flyer two seconds. A big, short headline is read at that distance, and small details go lower down.',
            },
            {
              do: 'Ask what she wants to avoid',
              see: 'She says: “No clip art, and I hate bright pink.” A single question just ruled out two likely mistakes.',
            },
            {
              do: 'Read the brief back to her',
              see: 'She nods, then adds one more must-have: the allergy note, “contains wheat, milk and eggs.” That would have been missed.',
            },
          ],
          record: 'In your own words: which question changed the design the most, and why?',
          after: 'Reading it back is the step people skip. It is the cheapest insurance in design.',
        },
      },
      {
        check: {
          ask: 'Halfway through, a client asks for a second flyer in a different size, not in the brief. What is the professional response?',
          replies: [
            'Do it free and say nothing',
            'Refuse and stop working',
            'Note it as a change, and agree time and cost before starting',
          ],
          right: 2,
          why: 'New work beyond the brief is a change. Naming it politely and agreeing on time and cost protects the relationship and your time.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the four parts of a design brief and one question you would ask for each.',
          example: 'Goal: what should people do? Audience: who and where? Must-haves: what words? Limits: size, budget, deadline?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework you will interview a real person and write their brief. A friend, relative or club will do, and it is good practice.' },
    ],
    recap: [
      'A request is not a goal. Ask what people should do, who they are, what must appear, and the limits.',
      'Write a one-page brief and send it back for the client to confirm in writing.',
      'Work backward from the deadline, adding design, approval and printing days, plus a spare.',
      'Work not in the brief is a change: name it, and agree time and cost first.',
    ],
    words: [
      { term: 'brief', means: 'a short document stating a design job’s goal, audience, must-haves and limits' },
      { term: 'audience', means: 'the people the design is meant to reach' },
      { term: 'deliverable', means: 'a finished item the designer promises to hand over' },
      { term: 'scope', means: 'everything the job includes, and no more' },
      { term: 'approval', means: 'the client’s agreement that a stage is right to continue' },
    ],
    homework: {
      deed: 'Interview a real person about a poster they need and write the brief',
      how: '1. Choose a friend, family member, club or small business who could use a flyer. 2. Ask the four question groups: goal, audience, must-haves, limits. 3. Write a one-page brief with a line for each. 4. Send it back by message or email and ask them to confirm it. Keep the reply.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'art102-10',
    title: 'Print-ready files: size, bleed, resolution and color',
    minutes: 13,
    goals: [
      'Set up a file with the right size, bleed and safe margin',
      'Work out the pixel size needed for a print',
      'Choose RGB or CMYK and export a proper PDF',
    ],
    steps: [
      {
        say: 'Dolores approved the flyer. Now it must be printed, and a lovely design can be ruined by a bad file. Print has rules, and print shops are strict.',
        board: {
          title: 'ART 102 · Lesson 10: Print-ready files',
          lines: [
            'Size, bleed and the safe margin',
            'Resolution: enough pixels for the paper size',
            'RGB for screens, CMYK for most printing',
            'Export a PDF and check the proof',
          ],
        },
      },
      { say: 'Think of dough in a sheet pan, filling it to the edges. Printing is the same: color must run past the cut line, or a white sliver can show.' },
      {
        say: 'That extra color is called bleed. Printed sheets are trimmed by a machine, and the blade is never perfect.',
        board: {
          title: 'Bleed and safe zone',
          lines: [
            'Trim line: where the paper is cut, the finished size',
            'Bleed: art that runs past the trim line, often 0.125 inch',
            'Safe zone: keep text about 0.25 inch inside the trim',
            'Ask the print shop for their exact numbers',
          ],
        },
      },
      { say: 'Shops publish their own specs. 0.125 inch of bleed is common in the U.S., but you check with the shop first. Their numbers win.' },
      { say: 'Keep text inside the safe zone for the opposite reason: a blade that drifts inward can slice a letter in half at the edge.' },
      {
        check: {
          ask: 'A flyer has a brown background that stops exactly at the trim line, with no bleed. After cutting, what might you see?',
          replies: [
            'A thin white edge where the blade drifted',
            'Nothing; the cut is always perfect',
            'The colors turn to gray',
          ],
          right: 0,
          why: 'Cutting machines shift slightly. Without art running past the trim, a hairline of white paper can show. Bleed prevents it.',
        },
      },
      { say: 'Next is resolution. A screen image is dots of light. Print needs far more dots per inch, or it looks soft and blocky.' },
      {
        say: 'A standard target for print is 300 pixels per inch at the final size. Screens are fine with much less.',
        board: {
          title: 'Resolution for print',
          lines: [
            'Photos for print: about 300 pixels per inch (ppi) at size',
            'Screen images: about 72–150 ppi is plenty',
            'Enlarging a small image blurs it. You cannot add detail back',
            'Pixels needed = inches × ppi',
          ],
        },
      },
      {
        solve: {
          title: 'Pixels for a poster',
          prompt: 'A poster is 18 inches wide with 0.125 inch of bleed on each side. At 300 pixels per inch, how many pixels wide must the file be, bleed included?',
          answer: 5475,
          unit: 'pixels',
          hints: [
            'The width with bleed is 18 plus 0.125 on the left and 0.125 on the right.',
            '18.25 inches × 300 = ?',
          ],
          solution: 'Width with bleed: 18 + 0.125 + 0.125 = 18.25 inches. At 300 ppi: 18.25 × 300 = 5,475 pixels. (The height works the same way.)',
          after: 'Over five thousand pixels. That is why a phone thumbnail never prints well on a poster.',
        },
      },
      { say: 'Color has a second rule. Screens mix red, green and blue light. Most printers mix cyan, magenta, yellow and black ink, called CMYK.' },
      { say: 'Home printers and big print shops both use these ink colors. Your design program may offer a CMYK mode, or a proof setting.' },
      {
        say: 'Some bright screen colors, such as vivid blues and greens, cannot be printed with those inks, so printed color often looks a little duller.',
        board: {
          title: 'RGB and CMYK',
          lines: [
            'RGB: light, for screens. Large range of bright colors',
            'CMYK: ink, for most printing. Smaller range',
            'Very bright RGB colors print duller',
            'Design for print in CMYK, or check a printed proof',
          ],
        },
      },
      {
        lab: {
          title: 'Preflight at the proof table',
          at: 0,
          intro: 'Come to the demonstration table. A test print of the bakery flyer lies beside its file notes, and Lena’s checklist is taped to the wall.',
          steps: [
            {
              do: 'Check the page size and the bleed marks',
              see: 'The file is exactly letter size, but it has no bleed. A pencil mark shows where the white sliver would appear.',
            },
            {
              do: 'Check the image sizes',
              ask: 'A logo is 300 pixels wide and is placed 6 inches wide. How does it print?',
              replies: [
                'Soft and blocky: only 50 pixels per inch',
                'Sharp, because 300 is a big number',
                'Perfect, since it is a logo',
              ],
              right: 0,
              why: '300 pixels over 6 inches is 50 pixels per inch, far under 300. It prints soft. A vector logo, or a larger file, would stay sharp.',
            },
            {
              do: 'Check the fonts',
              see: 'Two fonts will not travel with the file. A PDF export that embeds fonts keeps them from being replaced by plain ones.',
            },
            {
              do: 'Compare the proof with the screen',
              see: 'The bright orange on the screen prints a warmer, duller orange. Dolores should see the proof, not just the screen.',
            },
          ],
          record: 'In your own words: which problem would you have missed if you had only looked at the screen?',
          after: 'Preflight means checking before you send. It takes five minutes and saves a reprint.',
        },
      },
      { say: 'Most print shops also publish a short file guide. Read it once, and keep a note of their bleed, resolution and file type for next time.' },
      {
        check: {
          ask: 'You are sending a finished flyer to a print shop. Which file type is the usual safe choice?',
          replies: [
            'A screenshot of the design',
            'A PDF with fonts embedded and bleed included',
            'A low-quality web image',
          ],
          right: 1,
          why: 'A press-ready PDF keeps layout, fonts and images together at full quality. Screenshots and web images are too small and low in quality.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are bleed and a safe zone, and why do printers ask for both?',
          look: ['bleed', 'trim', 'cut', 'safe', 'text', 'edge'],
          model: 'Bleed is art that runs past the trim line so a slightly off cut does not leave a white edge. The safe zone is a margin inside the trim where text stays, so the cut cannot slice into it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework you will make a print-ready file and test it at home. Your home printer will show you most of the problems.' },
    ],
    recap: [
      'Add bleed, often 0.125 inch, and keep text inside a safe margin. Always ask the shop for their numbers.',
      'For print, aim for about 300 pixels per inch at final size. Pixels needed equal inches times ppi.',
      'Screens use RGB light and most printers use CMYK ink, so bright screen colors can print duller.',
      'Export a PDF with fonts embedded, and look at a printed proof before a big run.',
    ],
    words: [
      { term: 'bleed', means: 'art extended past the trim line so cutting leaves no white edge' },
      { term: 'trim line', means: 'the line where the printed sheet is cut to final size' },
      { term: 'safe zone', means: 'a margin inside the trim where text is kept' },
      { term: 'ppi', means: 'pixels per inch, how finely an image is sampled' },
      { term: 'CMYK', means: 'cyan, magenta, yellow and black, the inks of most printing' },
      { term: 'proof', means: 'a test print made before the full run' },
    ],
    homework: {
      deed: 'Make a print-ready PDF and print a proof on your home printer',
      how: '1. Open a free tool such as Canva and start a design the size of a letter page. 2. Add a background color that reaches the edges, and keep text well inside the margins. 3. Download it as a PDF for print, with crop marks and bleed if the tool offers them. 4. Print it on your home printer, hold it beside the screen, and write down every difference you see.',
      link: 'https://www.canva.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'art102-11',
    title: 'Design everyone can read: contrast and accessibility',
    minutes: 13,
    goals: [
      'Check text contrast against a standard ratio',
      'Avoid using color alone to carry meaning',
      'Write useful alt text for a picture',
    ],
    steps: [
      {
        say: 'A design is only good if its people can use it. That includes weak eyesight, color blindness and screen glare. Employers expect you to know this.',
        board: {
          title: 'ART 102 · Lesson 11: Design everyone can read',
          lines: [
            'Contrast ratios for text',
            'Never use color alone to carry meaning',
            'Readable sizes and clear shapes',
            'Alt text for images online',
          ],
        },
      },
      { say: 'This is called accessibility. It is not a favor to a small group. Most of us have squinted at a phone in sunlight, and that is the same problem.' },
      {
        say: 'Contrast is measured. A widely used standard, the Web Content Accessibility Guidelines, sets a ratio between text color and background.',
        board: {
          title: 'The contrast standard',
          lines: [
            'Ratios run from 1:1 (no contrast) to 21:1 (black on white)',
            'Normal text should reach at least 4.5:1',
            'Large text, about 18 pt or 14 pt bold, at least 3:1',
            'Free checkers calculate the ratio for any two colors',
          ],
        },
      },
      { say: 'Do not memorize how the ratio is calculated. Use a free checker: type in two hex codes and it tells you pass or fail. Professionals do exactly that.' },
      {
        check: {
          ask: 'A checker says your gray body text on white has a ratio of 3.1:1. What should you do?',
          replies: [
            'Leave it; it looks fine to you',
            'Darken the text until it reaches at least 4.5:1',
            'Make the text smaller',
          ],
          right: 1,
          why: 'Normal body text should reach 4.5:1. Your eyes are good and your screen is bright, but your readers’ may not be. Darken the text.',
        },
      },
      { say: 'Light gray text on white is the most common failure in the real world. It looks elegant on a designer’s screen and unreadable on a bus stop.' },
      {
        say: 'The second rule: never let color alone carry meaning. About one in twelve men, and far fewer women, have some form of color vision deficiency.',
        board: {
          title: 'Color is not enough',
          lines: [
            'About 1 in 12 men have a color vision deficiency',
            'Red and green are the most commonly confused pair',
            'Add a second signal: a word, an icon, a pattern',
            '“Sold out” in red only fails some readers',
          ],
        },
      },
      {
        solve: {
          title: 'How many readers?',
          prompt: 'A club has 240 male members. Using about 1 in 12, roughly how many of them may have a color vision deficiency?',
          answer: 20,
          hints: [
            'One in twelve means divide by 12.',
            '240 ÷ 12 = ?',
          ],
          solution: '240 ÷ 12 = 20. So about 20 of the 240 men may see some colors differently. In any real audience, someone will, which is why a second signal matters.',
          after: 'Twenty people in one club. Design for them and you design better for everyone.',
        },
      },
      { say: 'A chart with a red line and a green line can look identical to those readers. Label the lines directly, or give one a dashed pattern.' },
      { say: 'Size matters too. Body text under about 10 or 11 points on paper is hard for many readers, and crowded small print helps nobody.' },
      { say: 'None of this limits your style. A bold, high-contrast design is usually the most striking one in the room.' },
      {
        lab: {
          title: 'Testing the sale poster',
          at: 0,
          intro: 'Come to the demonstration table. A school sale poster is up on the screen beside a grayscale copy and a color-blindness filter.',
          steps: [
            {
              do: 'Check the headline’s contrast',
              see: 'Dark navy on cream is far above 4.5 to 1 on the checker. It passes easily, and it is readable from across the room.',
            },
            {
              do: 'Check the price tags',
              ask: 'The price tags are pale green text on white, at 2:1. What is the verdict?',
              replies: [
                'Fail: far under 4.5:1, so darken the green',
                'Pass: green is a friendly color',
                'Pass, because the text is bold',
              ],
              right: 0,
              why: 'A ratio of 2:1 is far below even the 3:1 allowed for large text. Darken the green a lot, or use a dark text on a pale band.',
            },
            {
              do: 'Switch on the red-green filter',
              see: '“Sale” in red and “sold out” in green now look nearly the same. Nothing but color told them apart, so a second signal is needed.',
            },
            {
              do: 'Add a word and a shape to each status',
              see: 'With a bold “SOLD OUT” label and a crossed-out tag, the meaning survives in any filter. The fix cost one extra word.',
            },
          ],
          record: 'In your own words: how did you make the poster work for readers who see colors differently?',
          after: 'A pass in every filter means the design carries its meaning in more than one way.',
        },
      },
      { say: 'Online there is a third part. Screen reader software reads a page aloud for blind users, and it cannot see pictures unless you describe them.' },
      {
        say: 'That description is alt text, a short sentence attached to the image. Write what matters about the picture, in plain words.',
        board: {
          title: 'Writing alt text',
          lines: [
            'Describe what the image shows and why it is there',
            'Keep it short: one sentence, about 125 characters',
            'No need to start with “image of” or “picture of”',
            'Decorative images can have empty alt text',
          ],
        },
      },
      {
        code: {
          title: 'Write alt text',
          kind: 'write',
          prompt: 'A photo shows a table of cinnamon rolls under a sign reading “Fresh today,” with a smiling baker handing one to a child. Write the alt text in one sentence, 25 words or fewer.',
          starter: 'Image of a photo of some food.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Mentions the rolls or the baker', uses: '\\b(?:rolls?|baker|pastr(?:y|ies)|bread)\\b', flags: 'i' },
            { name: 'Mentions the child or handing one over', uses: '\\b(?:child|kid|girl|boy|hands?|handing|gives?|giving)\\b', flags: 'i' },
            { name: 'Does not start with “image of” or “picture of”', lacks: '^\\s*(?:an?\\s+)?(?:image|picture|photo)\\s+of', flags: 'i' },
            { name: 'Short: 25 words or fewer', words: [null, 25] },
          ],
          hints: [
            'Say who is doing what: the baker, the rolls and the child.',
            'Skip “image of.” Start with the action, like “A baker hands…”',
          ],
          solution: 'A smiling baker hands a cinnamon roll to a child at a market table under a “Fresh today” sign.',
          review: 'Look for one sentence that says who, what and where in plain words, without “image of,” and short enough to be heard comfortably.',
          after: 'A blind visitor now knows what your sighted visitors see. That is the whole job of alt text.',
        },
      },
      {
        check: {
          ask: 'A chart marks “on time” in green and “late” in red and nothing else. How do you make it accessible?',
          replies: [
            'Make the colors brighter',
            'Remove the chart',
            'Add labels or different shapes beside the colors',
          ],
          right: 2,
          why: 'Brighter colors do not help someone who cannot tell them apart. A word or shape on each item carries the meaning without color.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a designer never use color alone to carry meaning, and what can be added instead?',
          look: ['color', 'blind', 'second', 'label', 'icon', 'pattern'],
          model: 'Some readers cannot tell certain colors apart, so color alone may lose the message. Add a second signal such as a word, an icon or a pattern so the meaning survives.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework you will audit a real design for accessibility. Your own phone and a free checker are all the tools you need.' },
    ],
    recap: [
      'Aim for contrast of at least 4.5:1 for normal text and 3:1 for large text, and use a free checker.',
      'Never let color alone carry meaning. Add a word, an icon or a pattern.',
      'About one in twelve men have a color vision deficiency, so every audience has such readers.',
      'Write alt text as one short sentence saying what the image shows and why it is there.',
    ],
    words: [
      { term: 'accessibility', means: 'designing so people with different abilities can use something' },
      { term: 'contrast ratio', means: 'a number from 1 to 21 rating the difference between two colors' },
      { term: 'color vision deficiency', means: 'difficulty telling certain colors apart; often called color blindness' },
      { term: 'alt text', means: 'a short written description of an image for screen readers' },
      { term: 'screen reader', means: 'software that reads a screen aloud for people who cannot see it' },
    ],
    homework: {
      deed: 'Audit one real page or poster for contrast and color-only meaning',
      how: '1. Pick a web page, app screen or poster you see every day. 2. Use the free contrast checker (link below) on its main text and one button, and write down the ratios and whether they pass. 3. Look for any meaning shown only by color, and write one fix for it. 4. Write alt text for one image on it. Save your notes as a page.',
      link: 'https://webaim.org/resources/contrastchecker/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'art102-12',
    title: 'Brand kits, image licenses and handing off the work',
    minutes: 13,
    goals: [
      'Build a one-page brand kit a client can reuse',
      'Tell which images and fonts you may legally use',
      'Write a clear handoff email with the files',
    ],
    steps: [
      {
        say: 'The flyer is printed and Dolores is happy. She wants the same look on a sign, a sticker and a social post. That is where a brand kit comes in.',
        board: {
          title: 'ART 102 · Lesson 12: Brand kits and handoff',
          lines: [
            'A brand kit keeps every piece looking alike',
            'Licenses: what you may legally use',
            'Presenting options and taking feedback',
            'A clear handoff: files, notes and a quote',
          ],
        },
      },
      { say: 'A brand kit is a short page of decisions you have already made. Anyone who picks it up can make something that looks like it belongs to the bakery.' },
      {
        say: 'Keep it to one page. Most kits for small businesses have the same five parts.',
        board: {
          title: 'A one-page brand kit',
          lines: [
            'Logo: the file, and how much space to leave around it',
            'Palette: the 60-30-10 colors with their hex codes',
            'Type: the two typefaces and what each is used for',
            'Voice: three words for how it sounds, such as warm',
            'Do and don’t: stretch the logo? Never',
          ],
        },
      },
      { say: 'Everything in the kit is something you decided earlier in this class. Palette, type pair, hierarchy. The kit just writes it down.' },
      {
        check: {
          ask: 'Dolores asks a friend to make a sticker. What in the brand kit prevents the friend from using a random bright pink?',
          replies: [
            'The voice words',
            'The palette with exact hex codes',
            'The logo’s file name',
          ],
          right: 1,
          why: 'The palette names the exact colors by hex code, so anyone can match them. Voice words help with tone, but the palette fixes the color.',
        },
      },
      {
        say: 'Now a legal matter. A picture online is not free for anyone to use. Most images belong to someone, and using one without permission can cost you.',
        board: {
          title: 'What you may use',
          lines: [
            'Your own photos and drawings: yours to use',
            'Public domain: no known copyright, free to use',
            'Creative Commons: free with conditions. Read the license',
            'Stock and fonts: check the license for commercial use',
          ],
        },
      },
      { say: 'Fonts have licenses too. Many free fonts are for personal use only. A business flyer is commercial use, so check before you publish.' },
      { say: 'Safe habits: use your own photos, use fonts and images whose license you have read, and keep a note of where each one came from.' },
      { say: 'Credit matters when a license asks for it. If you are unsure about a picture, leave it out. There is almost always another one that is clearly free.' },
      {
        check: {
          ask: 'You find a lovely photo of cinnamon rolls through a web search, with no license shown. Can you use it on Dolores’s paid flyer?',
          replies: [
            'Yes; anything online is free',
            'Not safely; find one with a clear license or take your own',
            'Yes, if you make it smaller',
          ],
          right: 1,
          why: 'Being online does not make a picture free. With no license shown, assume it is protected, and use your own photo or one with a clear license.',
        },
      },
      {
        say: 'Next, presenting. Show the client two or three options, not ten, and say why each is different. Too many choices makes decisions harder.',
        board: {
          title: 'Presenting and feedback',
          lines: [
            'Show two or three options, each with a reason',
            'Tie your choices to the goal in the brief',
            'Ask: what is working? what is not working?',
            'Agree how many revision rounds are included',
          ],
        },
      },
      {
        lab: {
          title: 'Presenting two options',
          at: 0,
          intro: 'Come to the demonstration table. Two bakery flyer drafts hang side by side, and Cosmo sits down as a slightly nervous client.',
          steps: [
            {
              do: 'Introduce the goal before you show anything',
              see: 'Cosmo nods. By restating “get walkers to stop,” you give him a way to judge the drafts, instead of just liking colors.',
            },
            {
              do: 'Show draft A and say why it is different',
              see: 'You explain: “A uses a big photo, so people see the rolls first.” Cosmo leans in. A reason makes the draft easier to judge.',
            },
            {
              do: 'Ask for feedback',
              ask: 'Cosmo says, “I just don’t like it.” What is your best next question?',
              replies: [
                'What specifically feels off, the color, the words or the layout?',
                'Do you have any design training?',
                'Fine, I will do whatever you want.',
              ],
              right: 0,
              why: 'A specific question turns a feeling into something you can fix. Arguing or giving in both lose information.',
            },
            {
              do: 'Write down what was decided',
              see: 'Cosmo picks draft A with a darker headline. You note it, and send it in an email that same day, so memory cannot change it.',
            },
          ],
          record: 'In your own words: why is it useful to connect each design choice back to the goal when presenting?',
          after: 'Feedback is not rejection. It is the client telling you what they could not say in the brief.',
        },
      },
      { say: 'The last step is the handoff, when the work becomes the client’s. Done well, it ends with thanks. Done badly, with a call asking where the file is.' },
      {
        say: 'A handoff email says what is attached, which version is final, what fonts and colors were used, and how to ask for changes.',
        board: {
          title: 'The handoff email',
          lines: [
            'Clear subject: “Rye and Rise flyer: final files”',
            'List each file and what it is for',
            'Name files plainly: ryerise_flyer_final.pdf',
            'Give the fonts, hex codes and who to contact',
          ],
        },
      },
      {
        code: {
          title: 'Write a handoff email',
          kind: 'write',
          prompt: 'Write a short handoff email to Dolores. Greet her, say the final flyer PDF and the brand kit are attached, and tell her how to reach you for changes.',
          starter: 'Here is the stuff.',
          tests: [
            { name: 'Greets Dolores by name', uses: '\\bDolores\\b' },
            { name: 'Says what is attached: flyer and brand kit', uses: '\\battached\\b', flags: 'i' },
            { name: 'Mentions the PDF or the flyer', uses: '\\b(?:pdf|flyer)\\b', flags: 'i' },
            { name: 'Mentions the brand kit', uses: '\\bbrand kit\\b', flags: 'i' },
            { name: 'Says how to reach you for changes', uses: '\\b(?:reply|email me|contact|reach|let me know)\\b', flags: 'i' },
            { name: 'Short: 80 words or fewer', words: [null, 80] },
          ],
          hints: [
            'Open with “Hi Dolores,” then name what is attached: the flyer PDF and the brand kit.',
            'End by saying she can reply to this email if she needs any changes.',
          ],
          solution: 'Hi Dolores,\n\nAttached are the final flyer as a print-ready PDF and your one-page brand kit with the colors and fonts. Use the kit for any future signs or stickers.\n\nIf you need any changes, just reply to this email and I will get back to you within two days.\n\nThanks again,\nSam',
          review: 'Look for her name, a clear list of what is attached, and a plain way to ask for changes. It should be short and friendly.',
          after: 'Clear, complete and polite. Clients remember a good handoff and come back.',
        },
      },
      {
        solve: {
          title: 'Quote a small job',
          prompt: 'You estimate 8 hours of design plus one 2-hour revision round for Dolores’s flyer. At $20 an hour, what total do you quote?',
          answer: 200,
          unit: 'dollars',
          hints: [
            'Add the hours first: design plus the revision round.',
            '(8 + 2) hours × $20 = ?',
          ],
          solution: 'Hours: 8 + 2 = 10. Cost: 10 × $20 = $200. State what is included, such as one revision round, so a second round can be priced separately. Rates vary a great deal; this is only an example.',
          after: 'Two hundred dollars, with the included rounds written down. Clear scope keeps everyone friendly.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the five parts of a one-page brand kit, and one image or font rule you will follow.',
          example: 'Logo, palette, type, voice, do and don’t. I will only use my own photos or ones with a clear license.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson begins your own project. For homework today, you will make a brand kit for something real.' },
    ],
    recap: [
      'A brand kit is one page: logo, palette with hex codes, two typefaces, voice words, and do and don’t.',
      'Only use images and fonts you own or whose license you have read. Online does not mean free.',
      'Present two or three options tied to the goal, ask specific questions, and record what is decided.',
      'Hand off with a clear email: what is attached, which version is final, and how to ask for changes.',
    ],
    words: [
      { term: 'brand kit', means: 'a short guide to the logo, colors, fonts and voice of a brand' },
      { term: 'license', means: 'the written permission that says how a picture or font may be used' },
      { term: 'public domain', means: 'creative work with no copyright left, free for anyone to use' },
      { term: 'Creative Commons', means: 'a set of free licenses that allow use under stated conditions' },
      { term: 'revision round', means: 'one set of changes made after the client’s feedback' },
      { term: 'handoff', means: 'delivering finished work with the files and notes needed to use it' },
    ],
    homework: {
      deed: 'Make a one-page brand kit for a real club, shop or cause',
      how: '1. Pick a real small group or project: a club, a family business, your own side project. 2. On one page, list a logo or name in text, a three-color palette with hex codes, two free fonts and three voice words. 3. Add two don’ts, such as “never stretch the logo.” 4. Write a three-line handoff note and keep both pages together.',
      link: 'https://creativecommons.org/licenses/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'art102-13',
    title: 'Project: plan a poster set for a real event',
    minutes: 13,
    goals: [
      'Choose a real event and write its one-page brief',
      'Plan one palette and one type pair for three pieces',
      'Size a social post from the poster’s shape',
    ],
    steps: [
      {
        say: 'This is your project, four lessons long. You will design a small poster set for a real event, and you will finish it and keep it. Today is planning.',
        board: {
          title: 'ART 102 · Lesson 13: Plan your project',
          lines: [
            'The project: a poster, a social post and a style sheet',
            'For a real event you can actually promote',
            'Four steps: plan, make, check and improve, show',
            'Today: brief, palette, type and thumbnails',
          ],
        },
      },
      { say: 'Choose a real event, even a small one: a club meeting, bake sale, cleanup, recital or game night. Real stakes make you try harder.' },
      { say: 'Small is fine. A poster that really gets ten neighbors to a cleanup teaches more than a grand poster for an event that does not exist.' },
      { say: 'You need it to be yours, or for someone who agrees. If it is a friend’s event, ask first, and tell them you are practicing. Most people say yes.' },
      {
        say: 'Write the brief from lesson nine, in one page. Do not skip it. A plan on paper beats a plan in your head every time.',
        board: {
          title: 'Your brief, in five lines',
          lines: [
            'Event: what, when and where, with real details',
            'Goal: what should a person do after seeing it?',
            'Audience: who are they, and where will they see it?',
            'Must-haves: words, logo, web address or contact',
            'Limits: sizes, colors to avoid, the date it is needed',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says her event is “for everyone.” What is the best response while writing the brief?',
          replies: [
            'Great, design for everyone',
            'Ask who is most likely to come, and design for them',
            'Skip the audience line in the brief',
          ],
          right: 1,
          why: 'A design for everyone tends to speak to no one. Picking the likeliest visitors, such as families or students, tells you what to show and say.',
        },
      },
      { say: 'Beginners sometimes plan the poster and think about the post last. Plan the shapes together, and you will not have to rebuild.' },
      { say: 'Next, one palette and one type pair for all three pieces. The reason is consistency: a poster and its social post should look like siblings.' },
      {
        say: 'Use what you learned. Choose a 60-30-10 palette with hex codes and a serif and sans pair, and write them at the top of your plan.',
        board: {
          title: 'Decisions you make once',
          lines: [
            'Dominant, support and accent colors, with hex codes',
            'One headline typeface and one body typeface',
            'A size scale: body size times 1.5, times 1.5 again',
            'One logo or lettering style, if you have one',
          ],
        },
      },
      { say: 'Write the plan where you can find it again, on paper or in one document. You will open it in every lesson from here on.' },
      { say: 'The accent is for the call to action: the date, the button or the word “free.” Whatever you want seen is the accent’s job.' },
      {
        say: 'Now shape. A poster and a social post are not the same rectangle. You will resize, and a quick calculation keeps proportions honest.',
        board: {
          title: 'Three pieces, three shapes',
          lines: [
            'Poster: such as 18 × 24 inches, a 3:4 shape',
            'Social post: usually a square or a 4:5 rectangle',
            'Style sheet: one letter page with your decisions',
            'Check each platform’s current size guide',
          ],
        },
      },
      {
        solve: {
          title: 'Resize by ratio',
          prompt: 'Your poster is 3:4, wider side to taller side. A social post 1080 pixels wide keeps that same shape. How many pixels tall is it?',
          answer: 1440,
          unit: 'pixels',
          hints: [
            'The shape 3:4 means the height is four-thirds of the width.',
            '1080 ÷ 3 = 360, and 360 × 4 = ?',
          ],
          solution: 'Each “3” part of the width is 1080 ÷ 3 = 360 pixels. The height is 4 parts: 4 × 360 = 1,440 pixels. Platforms often prefer other shapes, such as 4:5, so you may crop instead.',
          after: 'Fourteen forty tall. Keep the ratio and nothing stretches, even when the size changes.',
        },
      },
      {
        lab: {
          title: 'Thumbnails for your event',
          at: 1,
          intro: 'Come to the model’s stand. Cosmo has sat down with a pad as your “event organizer,” and we sketch your poster’s thumbnails together.',
          steps: [
            {
              do: 'Draw six tiny poster boxes, all the same shape',
              see: 'Six small rectangles in a row, each the size of a stamp. Small boxes make you sketch big ideas, not details.',
            },
            {
              do: 'Put the focal point in a different place in each',
              see: 'One has the headline top left, one a big shape on the right third, one a centered title. Each feels different, and one already looks promising.',
            },
            {
              do: 'Squint and rank them',
              ask: 'Two thumbnails look equally good. What is the best way to choose?',
              replies: [
                'Which one lets a stranger find the date and place fastest?',
                'Which one has the most decoration?',
                'Pick the first one you drew',
              ],
              right: 0,
              why: 'The brief says the poster must work for a viewer. The thumbnail that delivers the must-haves fastest serves the goal better than decoration.',
            },
            {
              do: 'Redraw your winner as a square',
              see: 'The layout needs changes. The date moves under the headline, and a side element has to shrink or go. Planning now saves surprises later.',
            },
          ],
          record: 'In your own words: which thumbnail did you pick, and why does it serve the event’s goal?',
          after: 'Six cheap sketches beat one expensive guess. Keep the winner; you build it next time.',
        },
      },
      {
        check: {
          ask: 'You plan to use five colors and three typefaces so each piece feels fresh. What is the problem?',
          replies: [
            'None; variety is always better',
            'The three pieces will look unrelated; limit the palette and type',
            'You need even more typefaces',
          ],
          right: 1,
          why: 'A set must feel like one family. A small palette and two typefaces, reused everywhere, make three pieces look planned instead of random.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your event, your goal in one sentence, and your palette’s three hex codes.',
          example: 'Neighborhood cleanup, Saturday. Goal: neighbors sign up to help. Colors: #2F5D50, #F2E8CF, #D9531E.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Homework today is the real planning: the brief, the palette and the thumbnails. Next lesson you start building.' },
    ],
    recap: [
      'Pick a real event and write its one-page brief: event, goal, audience, must-haves, limits.',
      'Choose one palette and one type pair once, and reuse them across the poster, post and style sheet.',
      'Keep proportions when you resize: height equals width times the ratio.',
      'Draw several thumbnails in each shape, squint at them, and choose the one that serves the goal.',
    ],
    words: [
      { term: 'project brief', means: 'the one page that states your event, goal, audience and limits' },
      { term: 'style sheet', means: 'a one-page record of the colors, fonts and rules a set follows' },
      { term: 'aspect ratio', means: 'the proportion of a shape’s width to its height' },
      { term: 'call to action', means: 'the words that tell the viewer what to do next' },
    ],
    homework: {
      deed: 'Plan your project: brief, palette, type pair and six thumbnails',
      how: '1. Choose a real event and write the one-page brief: event, goal, audience, must-haves, limits. 2. Pick a 60-30-10 palette with hex codes and a serif and sans pair; write them on a page. 3. Draw six thumbnails of the poster, squint and choose one, then redraw it as a social post shape. 4. Keep the brief and the sketches together for the next lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'art102-14',
    title: 'Project: build the poster and its social post',
    minutes: 13,
    goals: [
      'Build the poster at full size with bleed and a hierarchy',
      'Adapt it into a square post without starting over',
      'Keep the accent small and the margins safe',
    ],
    steps: [
      {
        say: 'Your plan is done, so today you build. This is the part everyone wants to jump to, and now you have a plan to follow instead of a blank page.',
        board: {
          title: 'ART 102 · Lesson 14: Build it',
          lines: [
            'Set up the file first: size, bleed, margins',
            'Build the hierarchy: headline, subhead, details',
            'Place the accent where the eye should go',
            'Then adapt the poster to a square post',
          ],
        },
      },
      { say: 'Open your free tool. Make the poster file the full size from your plan, add bleed if the tool offers it, and draw guide lines for your margins.' },
      {
        say: 'Build in layers of decision. Do the big things first, because small ones never rescue a weak big one.',
        board: {
          title: 'Build order',
          lines: [
            '1. Background color and any big image or shape',
            '2. Headline in your size scale’s largest size',
            '3. Subhead, then the date, time and place block',
            '4. Accent, logo and finishing details last',
          ],
        },
      },
      { say: 'Start the headline at the biggest size on your scale. It is easier to shrink a headline than to find the courage to enlarge it later.' },
      { say: 'Put the date, time and place together in one block, aligned to one edge, as you did in lesson five. Keep at least a quarter inch inside the trim.' },
      {
        check: {
          ask: 'While building, you add the accent color to the headline, the border, the logo and the date. What is wrong?',
          replies: [
            'Nothing; more accent is more attention',
            'The accent is spread so thin that it no longer marks anything',
            'The accent should only be used on borders',
          ],
          right: 1,
          why: 'An accent works because it is rare. Used everywhere, nothing stands out. Choose the one thing you want seen and keep the accent there.',
        },
      },
      {
        solve: {
          title: 'The accent budget',
          prompt: 'Your poster is 18 inches by 24 inches. Following the 60-30-10 plan, about how many square inches should the accent color cover?',
          answer: 43.2,
          unit: 'square inches',
          hints: [
            'Find the poster’s area first: 18 × 24.',
            '18 × 24 = 432, and the accent is 10 percent of it.',
          ],
          solution: 'Area: 18 × 24 = 432 square inches. Ten percent of 432 is 43.2 square inches, about half a sheet of notebook paper. The accent should be that small.',
          after: 'Not much, and that is why it works. Check your own poster against that number.',
        },
      },
      { say: 'Do not worry about being perfect. A rough but complete poster is worth more than a polished corner of a blank one.' },
      { say: 'Now write the poster’s words. Short beats clever. A passer-by gives you about two seconds, so every word has to earn its place.' },
      {
        code: {
          title: 'Write your poster’s words',
          kind: 'write',
          prompt: 'Write the words for a poster for a real event. Put a headline of six words or fewer alone on line one. Then give the day, the time and the place, each on its own line.',
          starter: 'Come to our event at some point somewhere.',
          tests: [
            { name: 'A headline of six words or fewer on its own first line', uses: '^\\s*(?:\\S+[ \\t]+){0,5}\\S+[ \\t]*\\n' },
            { name: 'A day of the week or a date', uses: '\\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\b', flags: 'i' },
            { name: 'A time, such as 10 AM', uses: '\\b(?:\\d{1,2}(?::\\d\\d)?\\s?(?:am|pm|a\\.m\\.|p\\.m\\.)|noon\\b)', flags: 'i' },
            { name: 'A line after the headline with a place', uses: '\\n[^\\n]*\\b(?:room|hall|library|gym|park|center|centre|school|church|cafe|lot|street|st|avenue|ave|road|rd|field|garden|lawn|plaza|building|store|market)\\b', flags: 'i' },
            { name: 'Short: 40 words or fewer', words: [null, 40] },
          ],
          hints: [
            'Line one is short and clear, like the name of the event.',
            'Each must-have gets its own line: a day, a time and a place, such as a park or a hall.',
          ],
          solution: 'Neighborhood Cleanup\nSaturday, May 10\n9 AM to noon\nElm Street Park, by the gazebo\nGloves and snacks provided',
          review: 'Look for a very short headline on its own line, then the day, time and place in a clear order, with nothing extra that would crowd the poster.',
          after: 'These are the words you will place in your poster. Short, ordered and complete.',
        },
      },
      { say: 'Place the words into your layout, then step back. Squint. If one thing leads the eye, you are on track. If two fight, cut something.' },
      {
        say: 'Now the social post. Do not start from zero. Copy the poster, change the shape, and rearrange only what the new shape forces.',
        board: {
          title: 'From poster to social post',
          lines: [
            'Keep the palette, the type pair and the headline',
            'Drop details that will not be read on a phone',
            'Make the headline bigger relative to the frame',
            'Keep text away from the edges, which can be cropped',
          ],
        },
      },
      { say: 'People see a post at thumbnail size on a phone, and often for under a second. A long address will not be read, so point them to the poster or a link.' },
      {
        say: 'Before you call a draft complete, run down this short list. It catches the slips that cost the most to fix later.',
        board: {
          title: 'Draft checklist',
          lines: [
            'Is every must-have from the brief on the page?',
            'Is the date, time and place in one aligned block?',
            'Is the accent used in one place, and small?',
            'Is text inside the margins, with bleed on the art?',
          ],
        },
      },
      {
        lab: {
          title: 'Checking the build at the table',
          at: 0,
          intro: 'Come to the demonstration table. A sample cleanup poster and its social post are propped side by side with a ruler and a red pencil.',
          steps: [
            {
              do: 'Measure the margins on the poster',
              see: 'The text sits a quarter inch from the trim on the right, but only an eighth on the left. It would risk being cut. Move it in.',
            },
            {
              do: 'Compare the poster with its social post',
              see: 'They share the dark green, the cream and the same two typefaces, so they read as one family even in different shapes.',
            },
            {
              do: 'Shrink the post to a phone-sized thumbnail',
              ask: 'At thumbnail size the small address line is unreadable. What do you do?',
              replies: [
                'Cut it from the post and keep the date and headline large',
                'Make everything smaller to fit more words',
                'Leave it; nobody reads posts',
              ],
              right: 0,
              why: 'A post is read at tiny size, so it carries the headline and one key fact. The address belongs on the poster and a link.',
            },
            {
              do: 'Check where the accent appears',
              see: 'The orange is used on the date only. It is a small patch, and the eye goes straight to it. That is the plan working.',
            },
          ],
          record: 'In your own words: what did you remove from the social post, and why was it safe to remove?',
          after: 'Two pieces, one family. Next lesson you test them on real people and make them better.',
        },
      },
      {
        check: {
          ask: 'You place a long street address in small type on your social post. It is unreadable in a phone feed. What is the best fix?',
          replies: [
            'Cut it from the post and point to the poster or a link',
            'Shrink the whole post to fit it',
            'Move it to the very edge',
          ],
          right: 0,
          why: 'A post is read at thumbnail size, so it carries the headline and one key fact. Details live on the poster or behind a link.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you build the headline and big shapes first and the small details last?',
          look: ['big', 'first', 'details', 'hierarchy', 'weak', 'last'],
          model: 'The big decisions decide whether the design works, and small details cannot rescue a weak layout. Building the headline and big shapes first, and details last, saves time and keeps the hierarchy clear.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework you build both pieces in real life. Do not polish forever. Get to a complete draft, because a complete draft can be tested.' },
    ],
    recap: [
      'Set up the file first with the real size, bleed and margins, then build big to small.',
      'Keep the accent to about ten percent, on the one thing you want seen.',
      'Adapt the poster into the social post by keeping the palette and type and cutting small details.',
      'Aim for a complete draft of both pieces, because only a finished draft can be tested.',
    ],
    words: [
      { term: 'draft', means: 'a complete early version made to be tested and improved' },
      { term: 'layer', means: 'a separate level in a design file that can be moved or hidden' },
      { term: 'thumbnail size', means: 'how small a post appears in a phone feed' },
      { term: 'guides', means: 'non-printing lines in a design tool that mark margins' },
    ],
    homework: {
      deed: 'Build a full draft of your poster and its social post',
      how: '1. Open a free tool such as Canva and make the poster at your planned size, with margins marked. 2. Build in order: background, headline, subhead, date-time-place block, then the accent and logo. 3. Duplicate it and adapt it to your social post shape, cutting small details. 4. Export both as images or PDFs and save them. A complete draft is the goal.',
      link: 'https://www.canva.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'art102-15',
    title: 'Project: test it on real people and improve it',
    minutes: 13,
    goals: [
      'Run a quick test with three real people',
      'Turn what they say into specific changes',
      'Keep a revision log of what changed and why',
    ],
    steps: [
      {
        say: 'You have a complete draft. Now comes what separates beginners from working designers: showing it to real people and changing it by what happens.',
        board: {
          title: 'ART 102 · Lesson 15: Test and improve',
          lines: [
            'Run the five tests on your own draft first',
            'Show it to three people, one at a time',
            'Watch and listen, and do not explain',
            'Change one thing at a time and log it',
          ],
        },
      },
      { say: 'Start alone. Run your five tests: squint, gray, distance, stranger and sleep. Write down every problem, even small ones, before anyone else sees it.' },
      {
        say: 'Then the real test. Three people is enough to spot most big problems. Use the same questions for each, so you can compare.',
        board: {
          title: 'A three-person test',
          lines: [
            'Show it for three seconds, then take it away',
            'Ask: what is this for? What do you remember?',
            'Ask: when and where is it? Would you go?',
            'Write down their words exactly, without arguing',
          ],
        },
      },
      { say: 'The three-second look is the key. It copies how a passer-by sees a poster. If they cannot say what it is for in three seconds, you have work to do.' },
      { say: 'Choose testers who are not in on the plan: a neighbor, a classmate, a cousin. Friends who helped you will see what you meant, not what is there.' },
      { say: 'Do not defend your design. If someone says it is confusing, thank them. Their confusion is data, and arguing with data helps no one.' },
      {
        check: {
          ask: 'A tester looks at your poster for three seconds and says, “A concert?” Your poster is for a cleanup. What does this tell you?',
          replies: [
            'The tester is wrong; ignore them',
            'The poster’s message is unclear; fix the headline or image',
            'Nothing; one person means nothing',
          ],
          right: 1,
          why: 'A viewer’s first guess shows what the design says. If it says the wrong thing, adjust the headline or image, then test again with someone new.',
        },
      },
      {
        solve: {
          title: 'How many understood it?',
          prompt: 'You tested 5 people for three seconds each. 3 of them correctly named the event and its day. What percent understood it?',
          answer: 60,
          unit: 'percent',
          hints: [
            'Divide the number who understood by the number tested.',
            '3 ÷ 5 = 0.6, which is the same as ? percent.',
          ],
          solution: '3 out of 5 is 3 ÷ 5 = 0.6, or 60 percent. If your goal was 4 out of 5, you still have work to do. Change one thing and test again with new people.',
          after: 'Sixty percent. A useful number, because next time you can try to beat it.',
        },
      },
      { say: 'Notice how few testers you used. You are not running a study. You are catching big problems cheaply, and a handful of people catch most of them.' },
      { say: 'If every tester trips on the same thing, that is a fact. If only one does, note it and wait for a second voice.' },
      {
        say: 'Next, turn comments into changes. People describe feelings, and you decide the fix. Sort what you hear into three buckets.',
        board: {
          title: 'Sorting feedback',
          lines: [
            'Clarity: they could not find or understand something',
            'Attention: they looked at the wrong thing first',
            'Taste: they like or dislike a style. Weigh it lightly',
            'Fix clarity first, then attention, then taste',
          ],
        },
      },
      {
        lab: {
          title: 'Critique and revise',
          at: 0,
          intro: 'Come to the demonstration table. A draft cleanup poster has three sticky notes on it from three testers, and a fresh sheet waits for the revision.',
          steps: [
            {
              do: 'Read the first note: “I didn’t see the time.”',
              see: 'The time is small and gray under the place. That is a clarity problem, and the fix is to group it with the date and darken it.',
            },
            {
              do: 'Read the second note: “My eye went to the leaf picture.”',
              ask: 'The goal is to get people to sign up. What do you do about the leaf?',
              replies: [
                'Shrink the leaf and make the sign-up line the focal point',
                'Make the leaf bigger and brighter',
                'Remove all pictures from every poster',
              ],
              right: 0,
              why: 'The eye must go to what the poster is asking for. Quiet the competing picture, and give the call to action the strongest contrast.',
            },
            {
              do: 'Read the third note: “I don’t like green.”',
              see: 'This is taste, and it came from one person. Weigh it lightly, and do not change the whole palette over one dislike.',
            },
            {
              do: 'Make just the first two changes and test again',
              see: 'Two changes, then a fresh viewer reads it in three seconds: “A cleanup, Saturday.” The revision worked, and you know exactly why.',
            },
          ],
          record: 'In your own words: which comment would you act on first, and which would you weigh lightly?',
          after: 'Change a little, test again. If you change everything at once, you never learn what worked.',
        },
      },
      {
        say: 'Know when to stop. A design is finished when the goal is met and each new change helps less than the last one did.',
        board: {
          title: 'When to stop revising',
          lines: [
            'Most testers name the event and its day in three seconds',
            'The must-haves are all findable',
            'New changes are small and taste-based',
            'Deadline close? Ship the tested version',
          ],
        },
      },
      { say: 'Keep a revision log, one short line a change. What you changed, and what you saw that made you change it. It is how you explain your work later.' },
      {
        check: {
          ask: 'After the first test you change the colors, the headline, the image and the layout all at once. What is the problem?',
          replies: [
            'None; fast change is good',
            'You can’t tell which change helped or hurt',
            'You should have changed nothing',
          ],
          right: 1,
          why: 'Changing one thing at a time shows what each change did. Change everything and the next test tells you nothing about why it got better or worse.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your first two revision log lines, in the form “Changed X because Y.”',
          example: 'Changed the time to dark navy and moved it under the date because two testers missed it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'For homework you test and revise in real life. People are generous with a few seconds, and you will learn more than in an hour alone.' },
    ],
    recap: [
      'Run your own five tests first, then show the draft to three real people for three seconds each.',
      'Ask what it is for, what they remember and when and where it is. Do not explain or argue.',
      'Sort feedback into clarity, attention and taste, and fix them in that order.',
      'Change one thing at a time, test again with new people, and keep a revision log.',
    ],
    words: [
      { term: 'user test', means: 'watching real people use or read a design to see what goes wrong' },
      { term: 'feedback', means: 'what people tell you about your work' },
      { term: 'revision', means: 'a changed version of a design made after feedback' },
      { term: 'revision log', means: 'a short list of what you changed and why' },
    ],
    homework: {
      deed: 'Test your draft with three people and revise it, with a log',
      how: '1. Run your own five tests on both pieces and write down every problem. 2. Show the poster to three people for three seconds each, then ask what it is for, what they remember and when and where it is. Write down their words. 3. Make the two most important changes, one at a time, and test with one new person. 4. Keep a revision log with before and after images.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'art102-16',
    title: 'Project: finish, show it, and talk about it at work',
    minutes: 12,
    goals: [
      'Export and package the finished set properly',
      'Present the project in a portfolio page and on a résumé',
      'Explain it in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Your set is tested and revised. Today we finish it, and then you learn how to show it, because work nobody sees cannot get you a job or a client.',
        board: {
          title: 'ART 102 · Lesson 16: Finish and show it',
          lines: [
            'Export the right files and name them clearly',
            'A portfolio page: problem, process, result',
            'A résumé line with a verb and a number',
            'A thirty-second interview answer, and what next',
          ],
        },
      },
      { say: 'First, finishing. Export the poster as a print-ready PDF with bleed and the post as an image. Open the files to check them, not just save them.' },
      { say: 'Keep an editable copy of the original design file too. When the client wants a change next year, you will need more than the PDF.' },
      { say: 'Name files plainly: eventname_poster_final.pdf, eventname_post_final.png. Never “final_FINAL2.” Three months from now, you will thank yourself.' },
      {
        say: 'Now the portfolio. A portfolio is a small page that shows your work and your thinking. Hiring people look for the thinking as much as the picture.',
        board: {
          title: 'One portfolio entry',
          lines: [
            'The goal in one sentence, from your brief',
            'Two or three process shots: thumbnails, drafts',
            'The final pieces, shown big and clean',
            'What testing changed, with the result you saw',
          ],
        },
      },
      { say: 'If the work was for a real group, ask permission before posting it, and thank them. A kind note often becomes your first reference.' },
      { say: 'Showing the thumbnails and the revision log proves you did not get lucky. It shows you plan, test and improve, which is what employers actually hire.' },
      {
        check: {
          ask: 'Which portfolio entry is strongest for a poster?',
          replies: [
            'A single final image with no words',
            'Ten finished posters with no explanation',
            'The final piece, its goal, a sketch or two, and what testing changed',
          ],
          right: 2,
          why: 'A picture shows the result, but the goal, the sketches and the changes show your thinking. That mix is what makes a viewer trust you.',
        },
      },
      {
        say: 'Next, the résumé. One line can hold a project. Start with a strong verb, say what you made and for whom, and add a number if you honestly have one.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: designed, created, produced, led',
            'Say what and for whom, in plain words',
            'Add a real number: people, days, pieces, percent',
            'Never invent or round up a result',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line about your project, 12 to 30 words. Start with a verb such as Designed or Created, say what you made for what event, and include at least one real number.',
          starter: 'I did a poster for a thing.',
          tests: [
            { name: 'Starts with a strong verb', uses: '^\\s*(?:[•\\-*]\\s*)?(?:designed|created|produced|built|planned|led|made|developed|organized|launched)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions a poster, flyer or post', uses: '\\b(?:poster|flyer|post|style sheet|set)\\b', flags: 'i' },
            { name: 'Between 12 and 30 words', words: [12, 30] },
            { name: 'Does not start with I', lacks: '^\\s*I\\b' },
          ],
          hints: [
            'Begin with a verb like “Designed” and name the pieces: a poster, a post and a style sheet.',
            'Add a number you really have, such as the number of pieces, testers or people who came.',
          ],
          solution: 'Designed a poster, social post and style sheet for a neighborhood cleanup, revising after testing with 5 people.',
          review: 'Look for a strong opening verb, what was made and for whom, an honest number, and a length of one line.',
          after: 'One line, a verb and a number. Use your own real numbers, and never an invented one.',
        },
      },
      { say: 'Now the interview. Someone says, “Tell me about a project you’re proud of.” You have thirty seconds. A simple shape keeps you clear.' },
      {
        say: 'Use four beats: the problem, what you did, what you learned from testing, and the result. Practice it out loud, because words feel different spoken.',
        board: {
          title: 'The thirty-second answer',
          lines: [
            'Problem: what the event needed',
            'Action: what you designed and why',
            'Learning: what testing showed and what you changed',
            'Result: what happened, honestly told',
          ],
        },
      },
      {
        lab: {
          title: 'Present the set aloud',
          at: 0,
          intro: 'Come to the demonstration table. Your poster, post and style sheet are laid in a row, and Lena sits as a friendly interviewer.',
          steps: [
            {
              do: 'Say the goal before you show anything',
              see: 'Lena nods. Starting with the goal gives her a way to judge, and shows you design for a reason and not only for looks.',
            },
            {
              do: 'Point to your revision log and tell one change',
              ask: 'Which sentence best tells what testing taught you?',
              replies: [
                'Two testers missed the time, so I darkened it and grouped it with the date',
                'I tried lots of things until it looked nicer',
                'People said it was fine',
              ],
              right: 0,
              why: 'A specific problem, a specific fix and the reason are what an interviewer remembers. Vague answers show no thinking.',
            },
            {
              do: 'Answer: “What would you do differently?”',
              see: 'You say you would test earlier, on thumbnails. Lena smiles. Naming a real lesson is a strength, not a weakness.',
            },
            {
              do: 'Close with what you want to learn next',
              see: 'You mention digital illustration. Lena says that is a good fit. A clear next step shows you are growing.',
            },
          ],
          record: 'In your own words: how would you tell the story of your project in four sentences?',
          after: 'Telling it out loud is a skill too. Say it to a mirror once, and it gets easy.',
        },
      },
      { say: 'What next? This class gave you the grammar. Drawing I trains your eye, Painting I deepens color, and Digital Art puts it in real job software.' },
      {
        check: {
          ask: 'An interviewer asks what you would change about your project. What is the best kind of answer?',
          replies: [
            'Nothing; it was perfect',
            'A specific, honest lesson, like testing earlier on thumbnails',
            'Blame the testers for unclear feedback',
          ],
          right: 1,
          why: 'Naming a real, specific lesson shows you reflect and improve. Claiming perfection or blaming others suggests the opposite.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a portfolio entry show the goal, the process and the changes, not just the final picture?',
          look: ['goal', 'process', 'thinking', 'testing', 'changes', 'trust'],
          model: 'The final picture shows the result, but the goal, process and changes show your thinking. Employers want to see that you plan, test and improve, so they can trust you with real work.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Well done. You started with seven elements and finish with a real set you can show anyone. Keep making things, because practice is everything.' },
    ],
    recap: [
      'Export print-ready PDFs and images, open them to check, and name files plainly.',
      'A portfolio entry shows the goal, the process, the final work and what testing changed.',
      'A résumé line starts with a verb, says what and for whom, and uses a real number.',
      'Tell the story in thirty seconds: problem, action, learning, result. Then choose your next class.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your best work and how you made it' },
      { term: 'case study', means: 'a short write-up of one project: goal, process and result' },
      { term: 'résumé', means: 'a one-page summary of your work, skills and education' },
      { term: 'export', means: 'saving a design in a file type others can open or print' },
      { term: 'pitch', means: 'a short spoken summary meant to interest someone' },
    ],
    homework: {
      deed: 'Finish the set, make a one-page portfolio entry and a résumé line',
      how: '1. Export your poster as a print-ready PDF and your post as an image, named plainly, and open each to check. 2. Make a one-page portfolio entry: the goal, two process shots, the finished pieces and what testing changed. 3. Write one résumé line with a verb and a real number. 4. Practice the thirty-second answer aloud once, and send the entry to one person for comment.',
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
  {
    ask: 'A cluttered flyer has scattered facts, mixed alignment and a decorative clip-art picture. In which order should you fix it?',
    replies: [
      'Align, then add more color, then cut',
      'Cut, group, align, then give it room',
      'Resize the type, then add a border, then group',
      'Group, then add clip art, then cut',
    ],
    right: 1,
    why: 'Cutting comes first because weak layouts rarely lack things. Then group related items, align them to a shared edge, and finally give everything room.',
  },
  {
    ask: 'A poster is 20 inches by 30 inches. About how much of it should the accent color cover under the 60-30-10 plan?',
    replies: ['About 6 square inches', 'About 360 square inches', 'About 180 square inches', 'About 60 square inches'],
    right: 3,
    why: 'The area is 20 × 30 = 600 square inches. Ten percent of 600 is 60 square inches. The accent must stay small, or it stops standing out.',
  },
  {
    ask: 'Body text is 10 pt. Using a ratio of 1.5 twice, one step for the subhead and another for the headline, what is the headline size?',
    replies: ['22.5 pt', '15 pt', '30 pt', '17.5 pt'],
    right: 0,
    why: 'The subhead is 10 × 1.5 = 15 pt, and the headline is 15 × 1.5 = 22.5 pt. The steady ratio makes the three levels clearly different.',
  },
  {
    ask: 'In grayscale, your orange headline nearly disappears against its green background. What is the best conclusion?',
    replies: [
      'The hues are too similar',
      'The paper is the wrong color',
      'The value contrast is too low; make one color lighter or darker',
      'Green should never be used with orange',
    ],
    right: 2,
    why: 'Colors with different hues can share a value, and in gray they merge. Change the lightness of one so the text holds in color and in gray.',
  },
  {
    ask: 'A banner’s headline must be read from 50 feet away. Using about one inch of letter height per ten feet, how tall should the letters be at least?',
    replies: ['1 inch', '10 inches', '5 inches', '50 inches'],
    right: 2,
    why: 'Fifty feet is five tens, so the letters should be at least about 5 inches tall. It is a rule of thumb and a minimum, not an exact limit.',
  },
  {
    ask: 'A client writes, “Make my flyer pop.” What should you do before opening any software?',
    replies: [
      'Ask what people should do after seeing it, and who they are',
      'Choose the brightest colors you can find',
      'Add more pictures and effects',
      'Send three finished designs and see which one they pick',
    ],
    right: 0,
    why: '“Pop” is a feeling, not a goal. Asking what the viewer should do and who they are gives you something to design for and to test.',
  },
  {
    ask: 'A finished flyer will be 8.5 inches wide, with 0.125 inch of bleed on each side. At 300 pixels per inch, how wide should the file be?',
    replies: ['2,550 pixels', '2,625 pixels', '2,588 pixels', '8.75 pixels'],
    right: 1,
    why: 'With bleed the width is 8.5 + 0.125 + 0.125 = 8.75 inches. At 300 ppi, 8.75 × 300 = 2,625 pixels. 2,550 forgets the bleed.',
  },
  {
    ask: 'A contrast checker gives your gray body text on a white page a ratio of 3.1:1. What is the best step?',
    replies: [
      'Leave it, because it looks fine to you',
      'Make it a little smaller to sharpen it',
      'Change the background to light gray',
      'Darken the text until it reaches at least 4.5:1',
    ],
    right: 3,
    why: 'Normal body text should reach at least 4.5:1. Your own screen and eyes may be good, but readers’ conditions vary, so darken the text.',
  },
  {
    ask: 'You find a photo of a bakery through a web search with no license shown, and you want it on a paid flyer. What is the safest choice?',
    replies: [
      'Use it, since it is on the internet',
      'Use your own photo, or one with a clear license that allows it',
      'Use it but shrink it so it is hard to notice',
      'Use it if you credit “the internet”',
    ],
    right: 1,
    why: 'Being online does not make an image free. With no license shown, assume it is protected, and use your own photo or one with a clear license.',
  },
  {
    ask: 'Which portfolio entry for a class poster project is the strongest?',
    replies: [
      'Only the final poster, filling the page',
      'Ten posters in a row with no words',
      'A paragraph about how you feel about art',
      'The final set, its goal, a sketch or two, and what testing changed',
    ],
    right: 3,
    why: 'The final work shows the result, while the goal, sketches and changes show your thinking. That combination is what a client or employer can trust.',
  },
];
