// ART 203 — Digital Art & Illustration. Professor Nilufar Barzegar, the Art Studio (the Great
// Theater, Highstrand Commons). The digital canvas (layers, brushes, resolution), vector shapes,
// type and logos, illustrating a character and a story, and exporting, color modes and preparing
// for print — in whatever program a student has (Krita and Inkscape are free). Its stations: 0 the
// demonstration table (a drawing tablet and its big display, the proofs of a poster), 1 the model’s
// stand (Cosmo: gesture and silhouette for a character), 2 the kiln (not used here). The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'art203-1',
    title: 'The digital canvas: layers, brushes and resolution',
    minutes: 13,
    goals: [
      'Work out the pixel size a print needs from its size and ppi',
      'Build a drawing on separate layers and use opacity and blend modes',
      'Choose a brush and its settings for a job',
    ],
    steps: [
      {
        say: 'Welcome to the digital side of the studio. The tablet on this table is a pencil with an undo button and far more room to make mistakes.',
        board: {
          title: 'ART 203 · Lesson 1: The digital canvas',
          lines: [
            'Pixels and resolution: how big is big enough?',
            'Layers: sheets of clear acetate',
            'Opacity and blend modes',
            'Brushes and good habits',
          ],
        },
      },
      {
        say: 'A raster image is a grid of tiny squares, pixels, each one a single color. Zoom in far enough and you see them. Photos and paintings are raster.',
        board: {
          title: 'Pixels and resolution',
          lines: [
            'Pixels: the squares that make an image',
            'ppi = pixels per inch, how densely they print',
            'Print size (in) = pixels ÷ ppi',
            'Photo-quality print: 300 ppi at the final size',
            'Screens care about pixel size only, not ppi',
          ],
        },
      },
      { say: 'Say a canvas is 1,800 pixels wide. At 300 ppi that prints 1,800 ÷ 300 = 6 inches. Stretch it to 12 inches and every pixel is twice as wide.' },
      { say: 'Stretching makes an image soft and blocky. So start larger than you need. A big image shrinks cleanly; a small one cannot truly grow.' },
      {
        check: {
          ask: 'You find a 640 × 480 pixel image online and want an 8 × 10 inch print at 300 ppi. What is the problem?',
          replies: [
            'None: all images print at any size',
            'It has too few pixels and will look blurry; it needs 2400 × 3000',
            'It is the wrong color',
          ],
          right: 1,
          why: 'At 300 ppi, 8 × 10 inches needs 2,400 × 3,000 pixels. With 640 × 480 each pixel has to be stretched to several times its size, and the print looks soft.',
        },
      },
      {
        solve: {
          title: 'Canvas for a print',
          prompt: 'You plan an 8 × 10 inch print at 300 ppi. How many pixels long must the 10 inch side of the canvas be?',
          answer: 3000,
          tolerance: 1,
          unit: 'pixels',
          hints: [
            'Pixels = inches × ppi.',
            'Multiply 10 inches by 300 pixels per inch.',
          ],
          solution: 'Pixels = inches × ppi. 10 × 300 = 3,000 pixels. The 8 inch side is 8 × 300 = 2,400 pixels, so the canvas is 2,400 × 3,000.',
          after: 'Do that sum before you start. A canvas that is too small cannot be fixed afterward.',
        },
      },
      {
        say: 'Now layers. Think of clear acetate sheets stacked on one another. You draw on one without touching the others.',
        board: {
          title: 'Layers',
          lines: [
            'Each layer is a separate transparent sheet',
            'Top layers cover the ones below them',
            'Typical stack: sketch, line art, flat colors, shading, light',
            'Hide, move, lock or delete a layer without harming others',
            'Name your layers; future you will say thanks',
          ],
        },
      },
      { say: 'The reward is freedom. Want the dress red instead of blue? Change the color layer. If you drew everything on one layer, you would be repainting.' },
      {
        check: {
          ask: 'A client says: “Love it, but can the jacket be green?” You drew the whole picture on one layer. What is the likely result?',
          replies: [
            'You can recolor the jacket in a click',
            'You must carefully repaint or select the jacket, and may hurt what is around it',
            'The program will fix it by itself',
          ],
          right: 1,
          why: 'A single layer holds everything together. Separate layers for line art and each flat color let you change one thing without touching the rest.',
        },
      },
      {
        say: 'Layers also have opacity and blend modes. Opacity is how see-through a layer is. A blend mode sets how its colors combine with the ones below.',
        board: {
          title: 'Opacity and blend modes',
          lines: [
            'Opacity: 100% solid · 50% see-through · 0% invisible',
            'Multiply: darkens; white vanishes. Good for shadows',
            'Screen: lightens; black vanishes. Good for glows',
            'Overlay: adds contrast and punch to what is below',
            'Normal: the layer simply covers what is under it',
          ],
        },
      },
      { say: 'Shadows on a Multiply layer are easy: paint soft gray or purple, and the colors below darken like real shadows. Light and glows go on Screen.' },
      { say: 'Brushes have settings. Hardness is how sharp the edge is. Opacity is the strength of a mark; flow is how fast paint builds up as you drag.' },
      { say: 'A stylus is pressure-sensitive: press harder and the line gets bigger or darker. A stabilizer smooths a wobbly line. Serious programs have both.' },
      { say: 'Two habits save careers. Save the layered file often, and save a new version, such as cat-v2, before any big change. Undo has limits; versions do not.' },
      {
        lab: {
          title: 'Layers and blend modes on the tablet',
          at: 0,
          intro: 'Come to the demonstration table. The big display is showing a blank canvas, and a stylus lies beside it. Let’s see what layers do.',
          steps: [
            {
              do: 'Draw a simple cat outline on a new layer',
              see: 'The line sits on its own transparent sheet. You hide the background layer and the cat remains, floating on a checkerboard that means “nothing here.”',
            },
            {
              do: 'Add a layer and flood it with orange',
              ask: 'The orange fills everything and the cat’s outline disappears. What is the fix?',
              replies: [
                'Drag the orange layer below the line art layer',
                'Erase the cat outline',
                'Turn the orange to black',
              ],
              right: 0,
              why: 'Layers stack from the top down. Anything above covers what is below. Putting color under the line art keeps the lines visible.',
            },
            {
              do: 'Make a layer for shadow and set it to Multiply',
              see: 'You paint soft purple-gray under the cat’s chin. It darkens the orange beneath and keeps the lines visible. Where the layer is white, nothing changes.',
            },
            {
              do: 'Zoom in to 800 percent on the cat’s ear',
              see: 'The smooth line turns into a staircase of squares: the pixels. At normal size you cannot see them. This is why print needs so many.',
            },
            {
              do: 'Check the file’s canvas size',
              ask: 'This canvas is 1,200 × 900 pixels. At 300 ppi, how big is the print?',
              replies: ['4 × 3 inches', '12 × 9 inches', '1,200 × 900 inches'],
              right: 0,
              why: 'Inches = pixels ÷ ppi. 1,200 ÷ 300 = 4 and 900 ÷ 300 = 3. So it prints 4 × 3 inches at full quality, and larger only by spreading the pixels out.',
            },
          ],
          record: 'In your own words: why did the orange layer hide the lines, and what did the Multiply layer do instead?',
          after: 'Layers make mistakes cheap. Every digital artist works that way, from comics to movies.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own layer stack for a drawing, from the bottom to the top, and say what each layer is for.',
          example: 'Background, flat colors, shadows (Multiply), line art on top, a highlight layer (Screen) at the very top.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: start big enough for the print, draw on separate named layers, and let blend modes do the shading.' },
    ],
    recap: [
      'Print size in inches is pixels divided by ppi. For a sharp print, use 300 ppi at the final size, and start big.',
      'Layers are stacked transparent sheets: separate line art, flat colors, shadows and highlights so each can change alone.',
      'Multiply darkens (shadows); Screen lightens (glows); Overlay adds contrast. Opacity sets how strong a layer is.',
      'Brush settings: size, hardness, opacity and flow. A stylus adds pressure; a stabilizer smooths the line.',
    ],
    words: [
      { term: 'pixel', means: 'one colored square of a raster image' },
      { term: 'ppi', means: 'pixels per inch: how densely a print packs the pixels' },
      { term: 'layer', means: 'a transparent sheet in a digital file that holds part of the image' },
      { term: 'opacity', means: 'how see-through a layer or brush mark is' },
      { term: 'blend mode', means: 'a rule for how a layer’s color combines with the layers below' },
      { term: 'raster', means: 'an image made of a grid of pixels' },
    ],
    homework: {
      deed: 'Draw a simple picture on at least four named layers',
      how: 'Open a free painting program: Krita (krita.org) on a computer, or Photopea in a web browser. Make a canvas 2,400 × 3,000 pixels at 300 ppi. Draw a simple animal or object using four layers: flat color, shadow set to Multiply, line art and highlight set to Screen. Name each layer. Save the layered file, then hide each layer in turn to see what it does.',
      link: 'https://krita.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'art203-2',
    title: 'Vector shapes, type and logos',
    minutes: 13,
    goals: [
      'Say how a vector drawing differs from a raster one and when to use each',
      'Build a shape with paths and Boolean operations',
      'Set type well and test a logo at a small size and in one color',
    ],
    steps: [
      {
        say: 'Last time you made pictures from pixels. Today you make them from math, which sounds worse than it is. It is how logos and icons are made.',
        board: {
          title: 'ART 203 · Lesson 2: Vector, type and logos',
          lines: [
            'Vector: shapes made of points and curves',
            'Paths, anchors and Boolean operations',
            'Type: kerning, tracking and leading',
            'What makes a logo work',
          ],
        },
      },
      {
        say: 'A vector image stores shapes as instructions: points, curves and fills. Zoom in as far as you like and the edges stay perfectly sharp.',
        board: {
          title: 'Vector or raster?',
          lines: [
            'Vector: points and curves; sharp at any size, small files',
            'Raster: pixels; best for photos and painted texture',
            'Logos, icons and type: vector',
            'Paintings and photographs: raster',
            'Programs: Illustrator, Inkscape (free), Figma, Affinity',
          ],
        },
      },
      { say: 'A vector shape is a path: anchor points joined by segments. A curve has handles on each point, which set its direction and how hard it bends.' },
      { say: 'With the pen tool, click to place a corner point; click and drag to pull out a smooth curve. Use as few points as you can: fewer make smoother curves.' },
      {
        check: {
          ask: 'Two artists draw the same circle. One uses four anchor points and the other uses thirty. Which has the smoother, easier shape?',
          replies: [
            'Thirty points, since more control is better',
            'Four points, one at the top, bottom, left and right',
            'They are exactly the same',
          ],
          right: 1,
          why: 'Extra points create tiny bumps and make a shape hard to edit. A circle needs only four anchors at its extremes, with the handles pulled out along the curve.',
        },
      },
      {
        say: 'Most vector work is not drawing at all. It is combining simple shapes. Boolean operations merge or cut shapes with each other.',
        board: {
          title: 'Boolean operations',
          lines: [
            'Unite: two shapes become one outline',
            'Subtract: the front shape cuts a hole in the one behind',
            'Intersect: only the overlap is kept',
            'Exclude: everything except the overlap is kept',
            'Crescent moon = a circle minus a shifted circle',
          ],
        },
      },
      { say: 'Fills and strokes are separate. A fill is the color inside a shape; a stroke is the line around it. Either can be none. Many logos use fills only.' },
      {
        say: 'Now type. A letter is just a vector shape, and spacing is a design choice. Three words you will hear constantly.',
        board: {
          title: 'Type vocabulary',
          lines: [
            'Typeface: a design (Garamond). Font: one style of it',
            'Kerning: space between one pair of letters',
            'Tracking: space between all letters in a word',
            'Leading: space between lines',
            'Serif has little feet; sans serif does not',
          ],
        },
      },
      { say: 'Some pairs, like A and V, look too far apart because their diagonals leave a gap. Kerning pulls them together until the space looks even.' },
      {
        check: {
          ask: 'In a logo the letters A and V look too far apart, but every other pair looks fine. What do you adjust?',
          replies: [
            'The leading',
            'Kerning for that pair',
            'The tracking for the entire word',
          ],
          right: 1,
          why: 'Kerning is the space between one pair of letters. Tracking would move all letters, and leading is space between lines, so neither fixes a single gap.',
        },
      },
      { say: 'Align and space shapes exactly, using guides and the align tools. Crisp vector work is mostly equal gaps and shared centers, not steady hands.' },
      {
        say: 'And logos. A logo is a small piece of design that must work everywhere, from a billboard to a phone screen. That is a harsh test.',
        board: {
          title: 'What makes a logo work',
          lines: [
            'Simple: few shapes, few colors (usually one to three)',
            'Memorable: one clear idea',
            'Scalable: still readable when tiny',
            'Works in one color, in black and white, on dark or light',
            'Two typefaces at most; outline the type before sending',
          ],
        },
      },
      { say: 'Outlining type turns letters into shapes, so a logo looks the same on a computer without your font. Check the font’s license first.' },
      {
        lab: {
          title: 'Building a crescent logo',
          at: 0,
          intro: 'Come to the demonstration table. The display shows a blank artboard. We will build a small logo for a night market, and test it.',
          steps: [
            {
              do: 'Draw a circle with the ellipse tool',
              see: 'The circle has four anchor points: top, bottom, left and right. Each has two handles that lie along the curve. Move a handle and the curve bends.',
            },
            {
              do: 'Copy the circle and shift the copy up and right',
              see: 'The copy sits on top of the original, overlapping most of it. In a different color you can see the original showing at the lower left.',
            },
            {
              do: 'Choose a Boolean operation to make a crescent',
              ask: 'Which operation gives a crescent from two overlapping circles?',
              replies: [
                'Unite',
                'Subtract the front circle from the back one',
                'Intersect',
              ],
              right: 1,
              why: 'Subtract cuts the front shape out of the one behind it, leaving the crescent. Unite makes a blob, and Intersect keeps only the lens in the middle.',
            },
            {
              do: 'Set the name beside the crescent and kern a pair',
              see: 'You type NIGHT MARKET in a clean sans serif. The A and the R in MARKET look a little loose, so you nudge the pair together until the spaces look even. You convert the type to outlines.',
            },
            {
              do: 'Shrink the logo to 16 pixels wide',
              ask: 'At 16 pixels the thin lines vanish and it looks like a smudge. What do you do?',
              replies: [
                'Simplify: bolder shapes, fewer details',
                'Add more detail',
                'Make the file larger',
              ],
              right: 0,
              why: 'A logo has to survive at tiny sizes, like a browser tab. If detail disappears, the design is too fine. Thicken the shapes and drop what you do not need.',
            },
          ],
          record: 'In your own words: how does a vector crescent get made from two circles, and what does the 16-pixel test tell you?',
          after: 'Two circles and one operation. Most good logos are that simple.',
        },
      },
      {
        code: {
          title: 'Write a logo brief',
          kind: 'write',
          prompt: 'Write a short brief for a logo for a small business you could start. In three to five sentences say who it is for, what feeling the logo should give, and how it must work, such as small, or in one color.',
          starter: 'A logo for my business.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says who it is for', uses: '\\b(?:customers?|clients?|owners?|families|students|neighbors|neighbours|people|parents|kids|children|riders|walkers|commuters|shoppers|readers)\\b', flags: 'i' },
            { name: 'Names the feeling it should give', uses: '\\b(?:friendly|warm|trust\\w*|calm|bold|playful|fresh|modern|reliable|professional|cozy|energetic|honest|fun|clean|simple|strong)\\b', flags: 'i' },
            { name: 'Says how it must work', uses: '\\b(?:small|one color|one-color|black and white|favicon|sign|website|shirt|print|dark|background)\\b', flags: 'i' },
            { name: 'Between 35 and 110 words', words: [35, 110] },
          ],
          hints: [
            'Name the business and who uses it: for example, a dog-walking service for busy families.',
            'Add the feeling you want, such as friendly and trustworthy, then one way it must work, such as readable when small.',
          ],
          solution: 'The logo is for Pawsitive Walks, a dog-walking service for busy families in my neighborhood. It should feel friendly and trustworthy, not corporate. It has to stay readable when it is small on a phone screen and work in one color on a shirt. The mark will be a simple paw made from rounded circles, with the name in a clean sans serif.',
          review: 'Look for a real audience, a feeling chosen on purpose, and a practical need such as small size or one color. A good brief makes the design choices easier.',
          after: 'A designer with that brief knows what to try first. A brief is half the work.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a logo be vector, and why test it small and in one color?',
          look: ['vector', 'scale', 'small', 'one color'],
          model: 'A vector logo stays sharp at any size, from a business card to a billboard. Testing it small and in one color shows whether it still works on a phone tab, a stamp or a fax-like printout. If it only works large and in full color, the idea is not strong enough.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: vector for logos, build from simple shapes, kern by eye, and test small, in one color.' },
    ],
    recap: [
      'Vector images are points and curves, sharp at any size; use them for logos, icons and type. Raster is for photos and paintings.',
      'A path is anchor points and handles. Use few points. Boolean operations such as Subtract build shapes from simple ones.',
      'Kerning is the space of one pair of letters, tracking is all letters, and leading is the space between lines.',
      'A logo must be simple, memorable and scalable, and work small and in one color. Outline the type before sending.',
    ],
    words: [
      { term: 'vector', means: 'an image made of points, curves and fills, sharp at any size' },
      { term: 'path', means: 'a line or shape made of anchor points joined by segments' },
      { term: 'Boolean operation', means: 'combining shapes by uniting, subtracting, intersecting or excluding' },
      { term: 'kerning', means: 'adjusting the space between one pair of letters' },
      { term: 'tracking', means: 'adjusting the space between all letters in a piece of text' },
      { term: 'leading', means: 'the space between lines of text' },
      { term: 'serif', means: 'a letter style with small strokes (feet) at the ends of its lines' },
    ],
    homework: {
      deed: 'Make a simple logo and test it at 16 pixels',
      how: 'Open Inkscape (free; inkscape.org) or any vector program, including a free online one. Build a mark from two or three simple shapes, using at least one Boolean operation such as Subtract. Add a name in one typeface and kern one pair by eye. Convert the type to outlines. Export it as SVG, then shrink a copy to 16 pixels wide and check that it still reads. Try it in black and white.',
      link: 'https://inkscape.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'art203-3',
    title: 'Illustration: character and storytelling',
    minutes: 13,
    goals: [
      'Design a character with shape language, a silhouette and clear proportions',
      'Plan an illustration with thumbnails, then a value check',
      'Tell a story in a single image with pose, props and setting',
    ],
    steps: [
      {
        say: 'Illustration is drawing with a job. A picture for a book, game or poster has to say something. Today you design a character and tell a story.',
        board: {
          title: 'ART 203 · Lesson 3: Character and story',
          lines: [
            'Shape language and the silhouette test',
            'Proportion, pose and expression',
            'Thumbnails, then values, then color',
            'One image, one story',
          ],
        },
      },
      {
        say: 'Start with shapes. Designers use a simple rule: circles feel friendly and soft, squares feel solid and steady, triangles feel sharp and dynamic.',
        board: {
          title: 'Shape language',
          lines: [
            'Circles and ovals: friendly, soft, safe',
            'Squares and rectangles: strong, steady, stubborn',
            'Triangles: sharp, quick, sometimes dangerous',
            'Mix them: a round hero, a pointy villain, a boxy guard',
            'These are habits, not laws; break them on purpose',
          ],
        },
      },
      { say: 'Picture a cuddly mascot: round head, round body. Now a scheming wizard with a pointed hat and sharp shoulders. You know who is who without a word.' },
      {
        check: {
          ask: 'You are designing a gentle, trustworthy baker for a children’s book. Which shapes should dominate?',
          replies: [
            'Rounded shapes: circles and ovals',
            'Sharp triangles',
            'Hard, rigid squares only',
          ],
          right: 0,
          why: 'Round forms read as soft and friendly. Triangles would make the baker seem sharp or sly, and rigid squares look stern. Mixing in a few squares for steadiness is fine.',
        },
      },
      {
        say: 'Now the silhouette test. Fill your character solid black. If you can still tell who it is and what they are doing, the design is strong.',
        board: {
          title: 'The silhouette test',
          lines: [
            'Fill the whole character with solid black',
            'Can you tell who it is? What they hold? What they do?',
            'Arms crossed over the chest vanish in a silhouette',
            'Spread limbs and props so each shape reads alone',
            'A strong silhouette is also easy to draw again',
          ],
        },
      },
      { say: 'Proportion is a choice. Realistic adults are about seven and a half heads tall. A cartoon hero might be six. A cute sidekick might be three.' },
      {
        say: 'Heads are your measuring unit. If a character is 5 heads tall and the head is 1 inch on your page, the whole figure is 5 inches.',
        board: {
          title: 'Figure in heads',
          lines: [
            'Realistic adult: about 7½ heads tall',
            'Heroic: 8 or more · Cartoon hero: about 6',
            'Cute or childlike: 3 to 5 heads; the big head reads as young',
            'Height = number of heads × head height',
          ],
        },
      },
      {
        solve: {
          title: 'How tall is the figure?',
          prompt: 'You draw a heroic character 8 heads tall. On your page the head measures 0.75 inch from chin to top. How tall is the figure, in inches?',
          answer: 6,
          unit: 'inches',
          hints: [
            'Height = number of heads × the height of one head.',
            'Multiply 8 by 0.75.',
          ],
          solution: 'Height = 8 heads × 0.75 inch = 6 inches. A 5 head figure with the same head would be 3.75 inches, shorter and more childlike.',
          after: 'Change the number of heads and you change the character’s age and feel.',
        },
      },
      { say: 'Pose and expression carry the personality. A pose needs a line of action: one curve that runs through the whole body and gives it energy.' },
      { say: 'A model sheet, or turnaround, shows the character from the front, side and back, so you can draw them the same way every time. Most studios use one.' },
      {
        lab: {
          title: 'Gesture and silhouette',
          at: 1,
          intro: 'Come over to the model’s stand. Cosmo is going to take a pose for us, and we will turn him into a character.',
          steps: [
            {
              do: 'Draw Cosmo in thirty seconds, with one curved line',
              see: 'You skip the details and draw a single sweeping curve from his head down through his hips: the line of action. Even a thirty-second drawing already feels alive.',
            },
            {
              do: 'Fill the figure with solid black',
              see: 'Cosmo’s arm hangs in front of his body, so in the silhouette it vanishes into the torso. His head and legs read well, but you cannot tell what his hands are doing.',
            },
            {
              do: 'Fix the pose',
              ask: 'His arm vanished in the silhouette. What is the best fix?',
              replies: [
                'Pose the arm out from the body, so its shape stands alone',
                'Add more detail to the arm',
                'Draw the silhouette in white',
              ],
              right: 0,
              why: 'A silhouette shows only outline. Details do not help if the arm is lost inside the body’s shape. Moving it out gives it a shape of its own.',
            },
            {
              do: 'Give him a prop: a long-handled brush held up high',
              see: 'The silhouette now has a clear new shape above his head. Anyone can tell, even in solid black, that this is a painter.',
            },
            {
              do: 'Choose shapes for a cheerful innkeeper',
              ask: 'You are redesigning Cosmo as a cheerful innkeeper. Which shapes?',
              replies: [
                'Round, soft shapes with a big, warm silhouette',
                'Narrow triangles',
                'Rigid, stiff rectangles',
              ],
              right: 0,
              why: 'Rounded shapes read as welcoming. Triangles suggest sharpness, and rigid rectangles feel stern. Shape language does the work before anyone sees a face.',
            },
          ],
          record: 'In your own words: what did the silhouette test show about the first pose, and how did you fix it?',
          after: 'Gesture first, then silhouette, then details. That order has produced almost every great character.',
        },
      },
      {
        say: 'Now the story. A single illustration answers three questions: who is this, where are they, and what is happening? Props and setting do most of that.',
        board: {
          title: 'One image, one story',
          lines: [
            'Who: pose, face, clothes, shape language',
            'Where: setting, light, a few clear details',
            'What is happening: one clear moment, caught mid-action',
            'Props tell about a life without a word',
            'Use foreground, middle and background for depth',
          ],
        },
      },
      {
        check: {
          ask: 'Which single image tells the strongest story?',
          replies: [
            'A knight standing straight and facing us in an empty field',
            'A knight caught mid-stride on a rickety bridge, glancing back at a dragon’s shadow',
            'A close-up of a plain sword on white',
          ],
          right: 1,
          why: 'A moment in action implies a before and an after. The bridge, the glance and the shadow each add a question. A pose facing us and a plain object suggest no story.',
        },
      },
      { say: 'Work in stages: thumbnails, a rough, clean line art, flat colors, then shading and light. Check the values in grayscale before adding color.' },
      { say: 'A grayscale check shows whether the focal point stands out. If it fades into the background in black and white, color will not save it.' },
      {
        note: {
          prompt: 'In your own words: design a character in three lines. Say the shape language, one prop and the story the picture tells.',
          example: 'A round, warm lighthouse keeper with a lantern; he is climbing the stairs toward a storm window; the light shows he is the hero.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: choose shapes on purpose, test the silhouette, and show one moment with a pose, a prop and a place.' },
    ],
    recap: [
      'Shape language: circles feel friendly, squares steady, triangles sharp. Use it on purpose.',
      'The silhouette test: fill the figure black. If the pose and props still read, the design is strong.',
      'Figure height is heads × head height. Fewer heads reads younger and cuter; more heads reads heroic.',
      'One image tells who, where and what is happening. Work from thumbnails to line, flats and light, and check values in grayscale.',
    ],
    words: [
      { term: 'shape language', means: 'using circles, squares and triangles to suggest a character’s personality' },
      { term: 'silhouette', means: 'the solid outline of a figure with all details removed' },
      { term: 'line of action', means: 'one flowing curve through a pose that gives it energy' },
      { term: 'model sheet', means: 'a drawing of a character from the front, side and back for reference' },
      { term: 'thumbnail', means: 'a very small, quick sketch used to test an idea' },
      { term: 'prop', means: 'an object a character holds or uses that tells about them' },
    ],
    homework: {
      deed: 'Draw ten silhouettes for one character in 15 minutes',
      how: 'Choose a simple character idea, such as a baker, a traveler or a robot gardener. On paper or in a program, draw ten small thumbnail silhouettes of them, each with a different pose or prop, filled solid black, in 15 minutes. Pick the one that reads best. Write one line on why, and sketch it a little larger with one prop.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'art203-4',
    title: 'Exporting, color modes and preparing for print',
    minutes: 13,
    goals: [
      'Choose RGB or CMYK and the right file format for web or print',
      'Set up a print file with bleed and the right resolution',
      'Work out the pixel size of a print file with bleed',
    ],
    steps: [
      {
        say: 'You made the picture. Now it has to leave your screen: onto a website, a poster or a T-shirt. This last step is where good work often goes wrong.',
        board: {
          title: 'ART 203 · Lesson 4: Export and print',
          lines: [
            'RGB for screens, CMYK for ink',
            'File formats: which one, and why',
            'Resolution, bleed and safe margins',
            'A checklist before you send a file',
          ],
        },
      },
      {
        say: 'Screens make color from light: red, green and blue (RGB). Printers use ink: cyan, magenta, yellow and black (CMYK). They rarely match exactly.',
        board: {
          title: 'Color modes',
          lines: [
            'RGB: mixes light; screens, web, video. Use sRGB for web',
            'CMYK: mixes ink; printed pages',
            'The CMYK range (gamut) is smaller than RGB’s',
            'Neon and very vivid colors print duller',
            'Ask your printer which mode they want; many convert for you',
          ],
        },
      },
      { say: 'The practical rule: work in RGB, check a CMYK preview, and convert near the end if your printer asks. Many online printers convert RGB themselves.' },
      {
        check: {
          ask: 'You are making an illustration that will be seen only on phone screens. Which color mode is right?',
          replies: [
            'CMYK, because it is the professional mode',
            'RGB, usually sRGB',
            'Grayscale only',
          ],
          right: 1,
          why: 'Screens create color from light, so RGB (sRGB for the web) is the native mode. CMYK is for ink on paper, and converting to it would only dull your colors for no reason.',
        },
      },
      {
        say: 'Now file formats. The right one depends on what the image is and where it is going.',
        board: {
          title: 'Which file format?',
          lines: [
            'JPEG: photos on the web; small, loses detail, no transparency',
            'PNG: flat art, screenshots; lossless; allows transparency',
            'SVG: vector logos and icons; sharp at any size',
            'PDF: print; keeps vectors and fonts; the printer’s favorite',
            'PSD, KRA, layered files: your working master',
          ],
        },
      },
      { say: 'Always keep the layered master file. An exported JPEG or PNG is a flat copy. If you lose the layers, you lose your ability to change anything.' },
      { say: 'On the web, resolution means pixel size. Many screens are high-density, so export at twice the display size: 2,400 pixels for a 1,200 pixel space.' },
      { say: 'A color profile is a tag in the file that tells each device how to read its colors. For the web, embed sRGB, the standard every browser knows.' },
      {
        check: {
          ask: 'You need your logo, flat colors on a transparent background, on a website, and it must stay sharp on any screen. Best choice?',
          replies: [
            'JPEG, because it is the smallest',
            'GIF, because it is the oldest',
            'SVG, a vector that stays sharp at any size',
          ],
          right: 2,
          why: 'SVG is vector, so it never blurs and it supports transparency. JPEG has no transparency and adds blur around edges. GIF has only 256 colors.',
        },
      },
      { say: 'Name your exports so nobody guesses: poster_11x17_print.pdf and poster_web_1200.png. Future you, and your printer, will be grateful.' },
      {
        say: 'Now print. The key is bleed. A cutting machine is never perfect, so artwork that touches the edge must run past it, or a sliver of white paper shows.',
        board: {
          title: 'Print setup',
          lines: [
            'Resolution: 300 ppi at the final printed size',
            'Bleed: extend art past the trim edge; 0.125 in is typical',
            'Safe zone: keep text about 0.25 in inside the trim',
            'Trim size + bleed on every side = the file size',
            'Embed fonts or convert type to outlines; export as PDF',
          ],
        },
      },
      { say: 'Check with your printer, because requirements vary. Many print shops publish a template with the trim, bleed and safe lines already drawn for you.' },
      {
        say: 'Here is the arithmetic. A postcard is 5 × 7 inches, with 0.125 inch of bleed on every side. That adds 0.25 to each dimension: 5.25 by 7.25 inches.',
        board: {
          title: 'File size with bleed',
          lines: [
            'Postcard 5 × 7 in, bleed 0.125 in on all sides',
            'File = (5 + 0.25) × (7 + 0.25) = 5.25 × 7.25 in',
            'At 300 ppi: 5.25 × 300 = 1,575 px',
            '7.25 × 300 = 2,175 px',
            'So the canvas is 1,575 × 2,175 pixels',
          ],
        },
      },
      {
        solve: {
          title: 'A poster file with bleed',
          prompt: 'A poster is 11 × 17 inches when trimmed. The printer asks for 0.125 inch of bleed on every side and 300 ppi. How many pixels wide must your file be?',
          answer: 3375,
          tolerance: 1,
          unit: 'pixels',
          hints: [
            'Bleed is on both the left and the right: add 0.125 twice to the 11 inches.',
            'The width is 11.25 inches. Multiply by 300 pixels per inch.',
          ],
          solution: 'Width with bleed: 11 + 0.125 + 0.125 = 11.25 in. At 300 ppi: 11.25 × 300 = 3,375 pixels. The height is 17.25 × 300 = 5,175 pixels.',
          after: 'Do that sum before you start. Adding bleed afterwards often means stretching or rebuilding your artwork.',
        },
      },
      {
        lab: {
          title: 'Checking a poster file before printing',
          at: 0,
          intro: 'Come to the demonstration table. A poster’s proof sheet is on the display. We will go through it the way a print shop would.',
          steps: [
            {
              do: 'Look at the document size and the bleed lines',
              see: 'The file is exactly trim size, 11 × 17 inches. The background color stops right at the edge, with no bleed beyond it. A thin red line marks where the paper would be cut.',
            },
            {
              do: 'Predict what happens at the cutting machine',
              ask: 'The artwork has no bleed, and the cutter is off by a hair. What shows up?',
              replies: [
                'A thin white sliver along the edge of the poster',
                'Nothing: the cutter is always exact',
                'The whole poster prints blurry',
              ],
              right: 0,
              why: 'A cutter can be off by a fraction of an inch. Without bleed, the missing sliver is bare paper. Extending the color past the trim line hides that error.',
            },
            {
              do: 'Switch the preview to CMYK',
              see: 'The neon green headline drops from electric to a duller green. A gamut warning triangle appears next to it. Everything else barely changes.',
            },
            {
              do: 'Understand the dull green',
              ask: 'Why does the neon green look duller in the CMYK preview?',
              replies: [
                'CMYK inks cannot reproduce every vivid screen color',
                'The monitor is broken',
                'The paper is too white',
              ],
              right: 0,
              why: 'CMYK has a smaller gamut than RGB. Some very bright colors on a screen simply cannot be made from four inks. A designer picks a printable green early.',
            },
            {
              do: 'Convert the type to outlines and export a PDF',
              see: 'The fonts become shapes, so nothing can change at the printer. You export a PDF with the bleed and crop marks, and keep the layered master file in a safe folder.',
            },
          ],
          record: 'In your own words: write the four things you would check on any file before sending it to a printer.',
          after: 'Size, bleed, color and fonts: four checks that save a poster run. Print shops see mistakes there every day.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own print checklist, in order, for any artwork you send to be printed.',
          example: 'Trim size and 300 ppi; bleed 0.125 in; text inside the safe zone; color mode asked of the printer; fonts outlined; PDF; keep the layered master.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: RGB for screens, mind the gamut for print, pick the format to suit the job, and always add bleed.' },
    ],
    recap: [
      'RGB is for screens (sRGB for web); CMYK is for ink. Vivid screen colors can print duller, so check a CMYK preview.',
      'JPEG for photos, PNG for flat art with transparency, SVG for vector logos, PDF for print. Keep the layered master.',
      'Print at 300 ppi at final size, with about 0.125 inch of bleed and text well inside the trim.',
      'File size with bleed = (trim + bleed on both sides) × ppi. Embed fonts or outline type before sending.',
    ],
    words: [
      { term: 'RGB', means: 'red, green and blue light: the color mode of screens' },
      { term: 'CMYK', means: 'cyan, magenta, yellow and black ink: the color mode of printing' },
      { term: 'gamut', means: 'the range of colors a device or process can show' },
      { term: 'bleed', means: 'artwork that extends past the trim edge so that no white shows after cutting' },
      { term: 'trim size', means: 'the final size of a printed piece after it is cut' },
      { term: 'safe zone', means: 'the area inside the trim where text and key details are kept' },
      { term: 'lossless', means: 'a file format that keeps every pixel exactly, like PNG' },
    ],
    homework: {
      deed: 'Prepare one picture as a web file and a print-ready PDF',
      how: 'Take a piece of your own artwork, or the picture from lesson 1. Export a web copy: a JPEG or PNG about 1,200 pixels wide in sRGB. Then make a print version for a 5 × 7 inch card: a canvas of 1,575 × 2,175 pixels at 300 ppi, with bleed, and export it as a PDF. Write down the size of each file and one thing you would check with a printer before sending it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You want an 8 × 10 inch print at 300 ppi. How many pixels does the canvas need, wide × tall?',
    replies: ['800 × 1000', '2,400 × 3,000', '300 × 300', '8 × 10'],
    right: 1,
    why: 'Pixels = inches × ppi. 8 × 300 = 2,400 and 10 × 300 = 3,000. Fewer pixels than that and the print comes out soft.',
  },
  {
    ask: 'A 1,500 × 1,500 pixel image is printed at 300 ppi. How big is the print?',
    replies: ['1,500 inches square', '300 inches square', '15 inches square', '5 inches square'],
    right: 3,
    why: 'Inches = pixels ÷ ppi, so 1,500 ÷ 300 = 5. The print is 5 × 5 inches at full quality.',
  },
  {
    ask: 'Why do digital artists draw on separate layers?',
    replies: [
      'So the file takes up less memory',
      'So each part can be changed, hidden or moved without touching the rest',
      'Because a program only allows one color a layer',
      'To force the picture to be vector',
    ],
    right: 1,
    why: 'Layers keep line art, colors, shadows and highlights apart, so a change to one does not harm the others. That makes revisions cheap.',
  },
  {
    ask: 'Which blend mode darkens the layers below and makes white vanish, so it is good for painting shadows?',
    replies: ['Multiply', 'Screen', 'Normal', 'Exclude'],
    right: 0,
    why: 'Multiply darkens, and white has no effect. Screen does the opposite: it lightens, and black vanishes. That makes Screen good for glows and highlights.',
  },
  {
    ask: 'What is the main advantage of a vector logo over a raster logo?',
    replies: [
      'It looks more like a painting',
      'It captures photographs better',
      'It stays sharp at any size, from a button to a billboard',
      'It always has fewer colors',
    ],
    right: 2,
    why: 'A vector is made of points and curves, not pixels, so it can be scaled without blur. A raster logo blurs when it is enlarged.',
  },
  {
    ask: 'Two overlapping circles must become a crescent. Which Boolean operation do you use?',
    replies: ['Intersect', 'Unite', 'Exclude', 'Subtract the front circle from the back one'],
    right: 3,
    why: 'Subtract cuts the front shape out of the shape behind. Unite makes one blob, and Intersect keeps only the overlap lens.',
  },
  {
    ask: 'In a word, the A and V look too far apart, and the rest of the letters are fine. What adjustment fixes it?',
    replies: [
      'Kerning for that pair',
      'Tracking for the whole word',
      'Leading',
      'A heavier stroke',
    ],
    right: 0,
    why: 'Kerning is the spacing of a single pair of letters. Tracking changes all letters, and leading is the distance between lines of text.',
  },
  {
    ask: 'A character’s silhouette is filled solid black and you cannot tell what the character is holding. What does that mean?',
    replies: [
      'The character is a success',
      'The prop is lost in the body’s shape; pose it out so its shape reads',
      'The color is wrong',
      'The character needs more detail',
    ],
    right: 1,
    why: 'The silhouette test shows whether the shapes read on their own. A prop hidden against the body disappears, and extra detail does not help.',
  },
  {
    ask: 'A figure is 6 heads tall and its head is 1.5 inches high on the page. How tall is the figure?',
    replies: ['4 inches', '7.5 inches', '9 inches', '12 inches'],
    right: 2,
    why: 'Height = heads × head height = 6 × 1.5 = 9 inches. Fewer heads would make the figure younger and cuter.',
  },
  {
    ask: 'A trimmed poster is 18 × 24 inches. The printer wants 0.125 inch of bleed on every side. What is the file size to supply?',
    replies: ['18.125 × 24.125 inches', '18 × 24 inches', '17.75 × 23.75 inches', '18.25 × 24.25 inches'],
    right: 3,
    why: 'Bleed goes on both sides of each dimension: 18 + 0.125 + 0.125 = 18.25 and 24 + 0.25 = 24.25 inches.',
  },
];
