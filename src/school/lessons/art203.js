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
  {
    "id": "art203-5",
    "title": "Practice: flat color, shading and clean edges",
    "minutes": 13,
    "goals": [
      "Build a shaded illustration where every part sits on its own layer",
      "Keep shading inside a shape with a clipping mask",
      "Check your own picture by flipping it and shrinking it"
    ],
    "steps": [
      {
        "say": "Unit one gave you the tools. Now we practice until your hands are sure. Today we paint one clean, shaded mug, built so every part can be changed.",
        "board": {
          "title": "Practice 1: Flat color and shading",
          "lines": [
            "Flat colors under the line art",
            "Shading clipped to each shape",
            "One light, one direction",
            "Check it flipped and zoomed out"
          ]
        }
      },
      {
        "say": "Worked case. Start with a sketch of a mug on a table."
      },
      {
        "say": "Ink the line art on a layer of its own, then put a layer of flat colors beneath it for each object."
      },
      {
        "say": "One layer for the mug, one for the handle, one for the coffee, one for the table. Name them as you go."
      },
      {
        "say": "Twenty layers named well beat five named “Layer 7.”"
      },
      {
        "say": "Now shading. Never paint shadow on the color layer itself. Make a new layer above it and clip it, so shade can only land where the color already is.",
        "board": {
          "title": "Keeping shade inside the shape",
          "lines": [
            "Clipping mask: Krita calls it “inherit alpha”",
            "Procreate and Photoshop call it a clipping mask",
            "Alpha lock does the same job on a single layer",
            "Set the shade layer to Multiply",
            "Erase the shade without touching the color"
          ]
        }
      },
      {
        "say": "Choose the light first. Say it comes from the upper left."
      },
      {
        "say": "Then every object is shaded on its lower right, and the mug throws a shadow across the table to the right."
      },
      {
        "check": {
          "ask": "The light comes from the upper left. Where does the mug throw its shadow on the table?",
          "replies": [
            "Up and to the left, toward the light",
            "Down and to the right, away from the light",
            "Only straight under the mug"
          ],
          "right": 1,
          "why": "A shadow falls on the side away from the light. With light from the upper left, shade sits on the lower right of every object and the cast shadow runs to the right."
        }
      },
      {
        "say": "Color matters in shadow. Pure black on a Multiply layer turns colors gray and dead. A deep blue or purple keeps the shade alive next to warm light.",
        "board": {
          "title": "Shade and highlight colors",
          "lines": [
            "Shade: a darker, cooler version of the color",
            "Avoid pure black for shadows",
            "Highlights: a small bright shape on its own layer",
            "One or two highlights beat a glow everywhere",
            "Screen mode lifts the color below"
          ]
        }
      },
      {
        "say": "Highlights get their own layer too. Put a small bright shape where the light hits the rim of the mug. A tiny shine sells a glossy glaze."
      },
      {
        "say": "Here are the mistakes people really make, and you will make them too. Knowing them in advance lets you catch each one in seconds.",
        "board": {
          "title": "Mistakes people really make",
          "lines": [
            "A gap in the line lets a fill flood the page",
            "Shading with pure black",
            "Two light directions in one picture",
            "Flattening the layers before the client says yes",
            "Starting too small, then enlarging"
          ]
        }
      },
      {
        "say": "The gap is the classic. You pour orange into the mug and it floods the whole page, because the outline has a break one pixel wide."
      },
      {
        "say": "Zoom in, close it, fill again."
      },
      {
        "solve": {
          "title": "Is the canvas big enough?",
          "prompt": "You painted a mug sticker 900 pixels wide. The shop will print it 4 inches wide. At how many pixels per inch will it print?",
          "answer": 225,
          "tolerance": 1,
          "unit": "ppi",
          "hints": [
            "Pixels per inch = pixels ÷ inches.",
            "Divide 900 pixels by 4 inches."
          ],
          "solution": "ppi = pixels ÷ inches = 900 ÷ 4 = 225 ppi. That is below the 300 ppi target, but fine for a small sticker. For a poster it would look soft.",
          "after": "A few seconds of arithmetic before printing saves a reorder."
        }
      },
      {
        "check": {
          "ask": "You finished a drawing and feel sure it is right. Which check best finds mistakes you can no longer see?",
          "replies": [
            "Zoom in to 800 percent and study one corner",
            "Flip the canvas horizontally and look at it fresh",
            "Add more layers"
          ],
          "right": 1,
          "why": "Your eye gets used to a drawing and stops seeing a crooked mug or a lopsided face. Flipping it shows it as a stranger would, and wrong proportions jump out."
        }
      },
      {
        "say": "Two more checks. Zoom out until the picture is thumbnail size: if the mug stops reading as a mug, your values are too close."
      },
      {
        "say": "Then hide the line art and look at the colors alone."
      },
      {
        "lab": {
          "title": "Shading a mug on the tablet",
          "at": 0,
          "intro": "Come to the demonstration table. The mug sketch is already on the big display. We will color it and shade it, layer by layer.",
          "steps": [
            {
              "do": "Pour flat colors on a layer under the lines",
              "see": "The mug fills with cream, the coffee with brown, the handle with cream. You hide the line art and see clean flat shapes with no white gaps."
            },
            {
              "do": "Fill the coffee and watch it leak",
              "ask": "The brown floods the whole page. What is the cause?",
              "replies": [
                "A tiny gap in the outline",
                "The brush is too soft",
                "The canvas is too large"
              ],
              "right": 0,
              "why": "A fill spreads until it meets a closed boundary. One missing pixel in the line lets it escape. Zoom in, close the gap, and fill again."
            },
            {
              "do": "Clip a new layer to the mug and set it to Multiply",
              "see": "You paint blue-gray along the lower right of the mug. It darkens the cream and stays inside the mug edge, even where you brush past it."
            },
            {
              "do": "Check the light direction",
              "ask": "The mug is shaded lower right, but the table shadow falls left. What is wrong?",
              "replies": [
                "The shadow should fall to the right",
                "The mug should be blue",
                "Nothing is wrong"
              ],
              "right": 0,
              "why": "One light means one direction. The shade on the mug says the light is upper left, so the cast shadow must run down and to the right."
            },
            {
              "do": "Flip the canvas and zoom out to thumbnail size",
              "see": "The handle is clearly bigger than it looked. At thumbnail size the mug still reads, so the values are strong enough. You shrink the handle a little."
            }
          ],
          "record": "In your own words: what are the three checks you ran, and what did each one find?",
          "after": "Layers, one light and fresh-eyes checks are how professionals finish clean work."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write your own five-step checklist for finishing a shaded illustration, in order.",
          "example": "Close gaps, flat colors, clipped shade, one light, flip and thumbnail check"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: flat color first, shade clipped on its own layer, one light direction, and check it flipped and small."
      }
    ],
    "recap": [
      "Build flat colors on layers under the line art, one layer per object, and name them.",
      "Clip a Multiply shade layer to each shape, with one light direction and a cool, dark color instead of black.",
      "Close gaps in the line before filling, and keep the layered file until the client approves.",
      "Check your work flipped horizontally, zoomed out to thumbnail, and with the line art hidden."
    ],
    "words": [
      {
        "term": "clipping mask",
        "means": "a layer that only shows where the layer below it has paint"
      },
      {
        "term": "alpha lock",
        "means": "a setting that lets you paint only where a layer already has paint"
      },
      {
        "term": "cast shadow",
        "means": "the shadow an object throws onto another surface"
      },
      {
        "term": "flat colors",
        "means": "solid fills of each shape before any shading"
      },
      {
        "term": "thumbnail check",
        "means": "viewing the picture very small to see whether it still reads"
      }
    ],
    "homework": {
      "deed": "Paint one shaded object on clean layers and run three checks",
      "how": "Pick a simple object at home, such as a mug, a shoe or a plant pot. In any art program (Krita is free at krita.org) do this: 1. Ink the outline on its own layer. 2. Put flat colors on a separate layer below it. 3. Add a clipped Multiply layer for shade, with one light direction, and a highlight layer. 4. Flip the canvas, then shrink it to thumbnail size, and fix one thing each check shows. 5. Save the layered file and export a PNG.",
      "link": "https://krita.org"
    }
  },
  {
    "id": "art203-6",
    "title": "Practice: a consistent icon set on a grid",
    "minutes": 12,
    "goals": [
      "Draw vector icons on a grid with one stroke width and one corner style",
      "Work out how a stroke looks when an icon is scaled",
      "Export an icon as an SVG and read what is inside it"
    ],
    "steps": [
      {
        "say": "Vector work is about being exact. Today you build a small set of icons, the kind on every phone, and learn what makes a set look like one family.",
        "board": {
          "title": "Practice 2: Icons on a grid",
          "lines": [
            "A grid keeps every icon the same size",
            "One stroke width, one corner style",
            "Round shapes need a little overshoot",
            "Export as SVG and test it small"
          ]
        }
      },
      {
        "say": "Worked case. We make three icons: a house, a magnifying glass and a heart."
      },
      {
        "say": "Each starts on a square artboard, 24 units on a side, with a 2 unit margin all round."
      },
      {
        "say": "That margin leaves a 20 by 20 live area. Everything sits inside it."
      },
      {
        "say": "Any icon you drop in beside another will then line up and carry the same visual weight."
      },
      {
        "say": "Next, the rules that make them a family. Pick them once and apply them to every icon.",
        "board": {
          "title": "The rules of a set",
          "lines": [
            "One stroke width, for example 2 units",
            "One cap and corner style: all round or all square",
            "Same level of detail in every icon",
            "Same live area and the same margin",
            "Points sit on the grid, not between lines"
          ]
        }
      },
      {
        "say": "A set that follows no rules looks like icons borrowed from five apps."
      },
      {
        "check": {
          "ask": "Your house icon has a 2 unit stroke and your heart icon has a 3 unit stroke. What is the main problem?",
          "replies": [
            "They will not look like one family",
            "The heart is too large",
            "SVG cannot hold two strokes"
          ],
          "right": 0,
          "why": "Strokes of different weights make icons look as if they came from different sets. Pick one width and use it everywhere."
        }
      },
      {
        "say": "Circles and squares need different sizes to look equal. A circle the same width as a square looks smaller, so designers make circles a hair larger.",
        "board": {
          "title": "Overshoot and whole numbers",
          "lines": [
            "Round shapes look smaller than square ones",
            "Make circles a hair larger: overshoot",
            "Keep points on whole grid numbers",
            "A 1 unit line on a pixel edge blurs gray"
          ]
        }
      },
      {
        "say": "This is called overshoot."
      },
      {
        "say": "Also keep points on whole numbers. A 1 unit line centered on the edge between two pixels spreads across both and looks gray."
      },
      {
        "say": "A 2 unit line centered on that edge covers exactly two whole pixels, so it stays crisp."
      },
      {
        "say": "Think about scaling too. An icon may be drawn at 24 units but shown at 16 or at 48.",
        "board": {
          "title": "Stroke at other sizes",
          "lines": [
            "New stroke = stroke × (shown size ÷ grid size)",
            "2 units on a 24 grid, shown at 48 → 4",
            "Shown at 16 → about 1.33, which can blur",
            "Check the smallest size you will use"
          ]
        }
      },
      {
        "say": "If the stroke scales with it, its thickness changes in the same proportion."
      },
      {
        "solve": {
          "title": "Stroke at a small size",
          "prompt": "An icon is drawn on a 24 unit grid with a 2 unit stroke. It is shown at 16 pixels wide, scaled evenly. How wide is the stroke, in pixels? Round to two decimals.",
          "answer": 1.33,
          "tolerance": 0.02,
          "unit": "pixels",
          "hints": [
            "New stroke = 2 × (16 ÷ 24).",
            "16 ÷ 24 is two thirds."
          ],
          "solution": "Scale = 16 ÷ 24 = 0.667. Stroke = 2 × 0.667 = 1.33 pixels. A stroke that is not a whole pixel can look soft, so some designers draw a separate small version.",
          "after": "Now you know why app icons often come in more than one size."
        }
      },
      {
        "check": {
          "ask": "Which export would you hand a web developer for an icon that must stay sharp at every size?",
          "replies": [
            "A 24 pixel JPEG",
            "An SVG file",
            "A screenshot"
          ],
          "right": 1,
          "why": "An SVG is a vector file, so it stays sharp at any size and is tiny in file size. A JPEG or a screenshot is a fixed grid of pixels and blurs when enlarged."
        }
      },
      {
        "say": "One more mistake: keeping a stroke as a stroke. Some programs, and some developers, want shapes, not lines."
      },
      {
        "say": "Expand the stroke to a filled path before handing the file off."
      },
      {
        "say": "And keep the point count low. A heart with six clean points edits easily."
      },
      {
        "say": "A heart with sixty wobbly points is a headache for you and for anyone who inherits the file."
      },
      {
        "lab": {
          "title": "Building three icons",
          "at": 0,
          "intro": "Come to the demonstration table. The display shows a 24 unit artboard with a grid. We will build the set one icon at a time.",
          "steps": [
            {
              "do": "Draw the house with a 2 unit stroke",
              "see": "You build the house from a square and a triangle, all points on whole grid numbers. The corners are rounded and the icon stays inside its margin."
            },
            {
              "do": "Draw the magnifying glass",
              "ask": "You draw the lens circle and the handle. The circle looks smaller than the house. What is the usual fix?",
              "replies": [
                "Make the circle a little larger",
                "Make the stroke thinner",
                "Delete the margin"
              ],
              "right": 0,
              "why": "Round shapes look smaller than square ones at equal width. A small overshoot makes them feel the same size."
            },
            {
              "do": "Draw the heart with a 3 unit stroke by mistake",
              "see": "Beside the other two, the heart looks heavy and from another set. You set the stroke back to 2 units and it joins the family."
            },
            {
              "do": "Export the set",
              "ask": "What do you export so a developer can use the icons at any size?",
              "replies": [
                "SVG files, one per icon",
                "One blurry JPEG of all three",
                "A photo of the screen"
              ],
              "right": 0,
              "why": "SVG keeps the shapes as math. Name each file clearly, such as icon-house.svg."
            },
            {
              "do": "Open the SVG in a text editor",
              "see": "The file is text. It holds a path with numbers after the letter d. Those numbers are the points and curves, exactly what you drew."
            }
          ],
          "record": "In your own words: what makes three icons look like one family?",
          "after": "Rules chosen once and followed every time are what make a set look professional."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why do designers use a grid, one stroke width and SVG for icons?",
          "look": [
            "grid",
            "stroke",
            "family",
            "svg"
          ],
          "model": "A grid keeps every icon the same size and aligned. One stroke width and one corner style make separate icons look like a family. SVG keeps them sharp at any size and gives developers one small file each."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: draw on a grid, keep one stroke and one style, check it small, and export clean SVGs."
      }
    ],
    "recap": [
      "Draw icons on a square artboard with a margin, so every icon has the same live area.",
      "Use one stroke width, one corner style and the same detail in every icon, with points on the grid.",
      "A scaled stroke is stroke × (shown size ÷ grid size). Check the smallest size you will use.",
      "Expand strokes if asked, keep point counts low and export each icon as a clearly named SVG."
    ],
    "words": [
      {
        "term": "artboard",
        "means": "the fixed-size drawing area of a vector file"
      },
      {
        "term": "live area",
        "means": "the part of the artboard inside the margin where the drawing sits"
      },
      {
        "term": "overshoot",
        "means": "making round shapes slightly larger so they look the same size as square ones"
      },
      {
        "term": "stroke",
        "means": "the outline of a shape, with a width"
      },
      {
        "term": "expand",
        "means": "turning a stroke into a filled shape"
      },
      {
        "term": "SVG",
        "means": "a vector image file that stays sharp at any size"
      }
    ],
    "homework": {
      "deed": "Draw a set of three icons on a grid and export them as SVG",
      "how": "Open Inkscape (free, inkscape.org) or another vector program. 1. Make a square artboard 24 units wide and add guides for a 2 unit margin. 2. Draw three simple icons, such as a house, a cup and a star. 3. Use one stroke width and one corner style for all three, with points on whole numbers. 4. Check each at 16 pixels wide. 5. Export each as its own SVG with a clear name, and open one in a text editor to see the path.",
      "link": "https://inkscape.org"
    }
  },
  {
    "id": "art203-7",
    "title": "Practice: a character model sheet",
    "minutes": 13,
    "goals": [
      "Draw a character from the front and the side at the same proportions",
      "Work out a figure height and head count from measurements",
      "Draw expressions that keep the face recognizable"
    ],
    "steps": [
      {
        "say": "Working artists do not redraw a character from memory each time.",
        "board": {
          "title": "Practice 3: The model sheet",
          "lines": [
            "Front, side and back views",
            "Same height and same landmarks in each",
            "A row of expressions",
            "A palette with named colors"
          ]
        }
      },
      {
        "say": "They make a model sheet, one page that shows the character from several sides, so every drawing matches."
      },
      {
        "say": "Worked case. Our character is a baker named Pip, five and a half heads tall.",
        "board": {
          "title": "Pip the baker",
          "lines": [
            "Five and a half heads tall",
            "Guide lines: top of head, chin, shoulders, waist, feet",
            "Side view drawn between the same lines",
            "Same height from every angle"
          ]
        }
      },
      {
        "say": "First draw the front view, with lines across the page at the top of the head and the feet."
      },
      {
        "say": "Add lines at the chin, the shoulders, the waist, the knees."
      },
      {
        "say": "Now the side view is drawn between those same lines, so Pip does not grow taller or shorter as she turns."
      },
      {
        "check": {
          "ask": "You draw Pip from the side and her head is clearly smaller than in the front view. What did you skip?",
          "replies": [
            "Shared guide lines for head and height",
            "A color palette",
            "A thicker brush"
          ],
          "right": 0,
          "why": "Guide lines carried across the views keep the head, shoulders and feet at the same heights. Without them, each view slowly becomes its own character."
        }
      },
      {
        "solve": {
          "title": "Figure height",
          "prompt": "Pip is 5.5 heads tall. On the model sheet her head is 2 inches high. How tall is the whole figure, in inches?",
          "answer": 11,
          "tolerance": 0.1,
          "unit": "inches",
          "hints": [
            "Height = number of heads × head height.",
            "Multiply 5.5 by 2."
          ],
          "solution": "Height = 5.5 × 2 = 11 inches. If you need a taller page of the same character, scale the head and the rest follows.",
          "after": "Heads are the measuring stick of every figure."
        }
      },
      {
        "say": "Now expressions. The face changes mostly in the eyebrows, the eyelids and the mouth."
      },
      {
        "say": "The eyes stay in the same place and the same size, or the face stops looking like her."
      },
      {
        "say": "Draw at least four: neutral, happy, surprised and annoyed. Exaggerate.",
        "board": {
          "title": "Expressions that still look like her",
          "lines": [
            "Eye spacing and size stay fixed",
            "Move eyebrows, lids and mouth",
            "Neutral first, then push it",
            "Test at small size: can you read the mood?",
            "Draw each on the same head shape"
          ]
        }
      },
      {
        "say": "A subtle expression on a small drawing disappears, so push it until the feeling is obvious."
      },
      {
        "check": {
          "ask": "Pip’s surprised face has eyes of a different size and spacing than her neutral face. What is the likely result?",
          "replies": [
            "It reads as a different character",
            "It looks more surprised",
            "Nothing; faces vary"
          ],
          "right": 0,
          "why": "Fixed landmarks make a face recognizable. Changing eye size and spacing between drawings makes viewers feel that this is somebody else."
        }
      },
      {
        "say": "Color goes on the sheet too. Paint a swatch for each main color and write its name and its hex code, such as #D9822B."
      },
      {
        "say": "Anyone can then match it exactly."
      },
      {
        "say": "A hex code is six digits: two for red, two for green, two for blue, each from 00 to FF. #FF0000 is full red. #000000 is black. #FFFFFF is white.",
        "board": {
          "title": "Reading a hex code",
          "lines": [
            "#RRGGBB: red, green, blue",
            "00 is none of that light, FF is all of it",
            "#00FF00 is pure green",
            "Equal values, like #808080, give gray",
            "Name each swatch: “apron cream”"
          ]
        }
      },
      {
        "say": "Last, the silhouette test from unit one, applied to the whole sheet. Fill each view solid black."
      },
      {
        "say": "If Pip is not clearly Pip as a shadow, change her shape, not her details."
      },
      {
        "lab": {
          "title": "Gesture and silhouette at the model’s stand",
          "at": 1,
          "intro": "Come to the model’s stand. Cosmo is going to hold a pose. We will turn it into character shapes and test them.",
          "steps": [
            {
              "do": "Draw a 30 second gesture line",
              "see": "Cosmo leans with his weight on one leg. You catch it in one long curved line from head to foot, before any detail. It already has energy."
            },
            {
              "do": "Block in a silhouette",
              "ask": "You fill the pose with solid black. His hands disappear into his coat. What do you do?",
              "replies": [
                "Move the hands away from the body so they read",
                "Add more buttons",
                "Make the coat lighter"
              ],
              "right": 0,
              "why": "A silhouette shows what reads at a glance. Hands lost in the body vanish, so pose them out into open space."
            },
            {
              "do": "Make a front and a side drawing between shared guide lines",
              "see": "You rule lines at the top of the head, chin, waist and feet and draw both views between them. The two views now match in height."
            },
            {
              "do": "Compare the views",
              "ask": "The front figure is 6 heads tall. The side figure measures 5. What is wrong?",
              "replies": [
                "The side view broke the proportions",
                "The front view is fine and the side is a different person",
                "Nothing; side views are shorter"
              ],
              "right": 0,
              "why": "The same character has the same height from every angle. Redraw the side view against the shared lines."
            },
            {
              "do": "Sketch four expressions on one head shape",
              "see": "Neutral, happy, surprised, annoyed. The eyes stay put and the brows and mouth do the work. Shrunk to thumbnails, you can still tell each mood."
            }
          ],
          "record": "In your own words: how did the shared guide lines keep your drawings consistent?",
          "after": "A model sheet is the quiet tool behind every animated show and every comic."
        }
      },
      {
        "note": {
          "prompt": "In your own words: list what belongs on a model sheet for a character, and why each part is there.",
          "example": "Views, shared lines, expressions, palette with names"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: guide lines across views, fixed landmarks in the face, and a named palette, all on one sheet."
      }
    ],
    "recap": [
      "A model sheet shows a character from several sides, drawn between shared guide lines so proportions match.",
      "Figure height = heads × head height. Keep the same number of heads in every view.",
      "Expressions change brows, lids and mouth, not eye size or spacing. Exaggerate, then test small.",
      "Record named colors with hex codes: #RRGGBB, two digits each for red, green and blue."
    ],
    "words": [
      {
        "term": "model sheet",
        "means": "a page showing a character from several views so every drawing matches"
      },
      {
        "term": "turnaround",
        "means": "front, side and back views of a character in a row"
      },
      {
        "term": "landmarks",
        "means": "fixed features such as eye spacing that keep a face recognizable"
      },
      {
        "term": "hex code",
        "means": "a six-digit color code such as #D9822B"
      },
      {
        "term": "swatch",
        "means": "a small patch of a named color"
      }
    ],
    "homework": {
      "deed": "Make a one-page model sheet for a character you invent",
      "how": "Invent a simple character, a person or an animal. On paper or in an art program: 1. Choose a height in heads. 2. Draw the front and the side view between shared guide lines. 3. Draw four expressions on the same head. 4. Fill each view with black to test the silhouette and fix what does not read. 5. Add three color swatches with names and hex codes (a free color picker tool works). Photograph or export the sheet."
    }
  },
  {
    "id": "art203-8",
    "title": "Practice: preparing and checking files before they leave",
    "minutes": 12,
    "goals": [
      "Calculate pixel sizes for screens, including high-density displays",
      "Estimate a file’s uncompressed size and choose a format",
      "Run a preflight checklist on a file before sending it"
    ],
    "steps": [
      {
        "say": "The best illustration still fails if the file arrives wrong.",
        "board": {
          "title": "Practice 4: Preflight",
          "lines": [
            "Right pixel size for the screen",
            "Right format for the content",
            "File size and speed",
            "A written checklist, run every time"
          ]
        }
      },
      {
        "say": "Today you practice the last step: checking and packaging, the part that stops phone calls from clients."
      },
      {
        "say": "Start with screens. A web page may show your image 600 units wide, but many phones and laptops pack two or three pixels into each unit.",
        "board": {
          "title": "Pixels for screens",
          "lines": [
            "Display units are not always pixels",
            "2x screens pack 2 pixels into each unit",
            "3x screens pack 3",
            "Pixels needed = display width × pixels per unit"
          ]
        }
      },
      {
        "say": "Those screens call for more pixels."
      },
      {
        "say": "A display with two pixels per unit is often called 2x, or retina. An image shown 600 units wide needs 1,200 pixels across to look sharp there."
      },
      {
        "solve": {
          "title": "Pixels for a phone screen",
          "prompt": "A banner is shown 400 units wide on a page. Phones that pack three pixels into each unit are common. How many pixels wide should the file be to look sharp on them?",
          "answer": 1200,
          "tolerance": 1,
          "unit": "pixels",
          "hints": [
            "Pixels needed = display width × pixels per unit.",
            "Multiply 400 by 3."
          ],
          "solution": "400 × 3 = 1,200 pixels. Many designers export 1x, 2x and 3x versions, or one large version scaled by the page.",
          "after": "Sharp on a phone costs more pixels, so size for the screens you expect."
        }
      },
      {
        "check": {
          "ask": "You export a flat logo with large areas of solid color and a transparent background. Which format fits?",
          "replies": [
            "JPEG, because it is the smallest",
            "PNG, which keeps flat color sharp and supports transparency",
            "GIF with fifty colors"
          ],
          "right": 1,
          "why": "PNG keeps flat color clean and supports transparency. JPEG smudges sharp edges and has no transparency. SVG would be even better for a logo."
        }
      },
      {
        "say": "File size matters because slow pages lose visitors. An uncompressed image uses three bytes for each pixel, one each for red, green and blue.",
        "board": {
          "title": "Size of an uncompressed image",
          "lines": [
            "Pixels = width × height",
            "Bytes = pixels × 3",
            "1,000,000 bytes ≈ 1 megabyte (MB)",
            "JPEG and PNG compress it, often by a lot",
            "Photos: JPEG. Flat art: PNG or SVG"
          ]
        }
      },
      {
        "solve": {
          "title": "Size before compression",
          "prompt": "An image is 1,200 pixels wide and 800 tall. How many megabytes would it take uncompressed, at 3 bytes a pixel, counting a million bytes as a megabyte?",
          "answer": 2.88,
          "tolerance": 0.05,
          "unit": "MB",
          "hints": [
            "First multiply width by height for the pixel count.",
            "Multiply the pixels by 3, then divide by 1,000,000."
          ],
          "solution": "1,200 × 800 = 960,000 pixels. × 3 = 2,880,000 bytes = 2.88 MB. Saved as a JPEG it might be a few hundred kilobytes.",
          "after": "Compression is why a web page of photos can load at all."
        }
      },
      {
        "say": "Now names. Name files so a stranger can use them: hillside-logo-color.svg, hillside-logo-black.svg. No spaces, no “final-final2.”"
      },
      {
        "say": "Put the date or a version number if it changes."
      },
      {
        "say": "Finally the preflight. A pilot runs a checklist every flight, however many flights. Do the same with every file, in the same order, every time.",
        "board": {
          "title": "The preflight checklist",
          "lines": [
            "Size and ppi right for where it goes",
            "Color mode right: RGB screen, CMYK print if asked",
            "Fonts outlined or embedded",
            "Format and file size right",
            "Names clear, master saved"
          ]
        }
      },
      {
        "say": "Read the text out loud. Check every name, date and price against what the client sent."
      },
      {
        "say": "A perfect picture with a wrong phone number goes straight to the trash."
      },
      {
        "check": {
          "ask": "A client sends a date for a flyer. After you finish, what is the best last check on the text?",
          "replies": [
            "Trust your memory",
            "Compare each name, date and number against the client’s own message",
            "Make the date larger"
          ],
          "right": 1,
          "why": "Errors in text are the most expensive kind, because they reach print. Compare each fact to the source, not to your memory of it."
        }
      },
      {
        "say": "Keep a master. Even after exporting five files, keep the layered original in a folder you can find, so a change next month is minutes, not days."
      },
      {
        "lab": {
          "title": "Preflight a flyer at the table",
          "at": 0,
          "intro": "Come to the demonstration table. A flyer file for a school bake sale is on the display. We will check it the way a print shop would.",
          "steps": [
            {
              "do": "Open the file’s properties",
              "see": "The flyer is 8.5 by 11 inches at 72 ppi, so only 612 by 792 pixels. A photo inside it is 640 pixels wide, stretched to six inches."
            },
            {
              "do": "Decide what 72 ppi means for print",
              "ask": "What is the problem with a flyer at 72 ppi?",
              "replies": [
                "It will print soft; it needs about 300 ppi",
                "Nothing; paper is forgiving",
                "It is too large"
              ],
              "right": 0,
              "why": "At 300 ppi an 8.5 by 11 page needs 2,550 by 3,300 pixels. At 72 ppi the print looks blurry and blocky."
            },
            {
              "do": "Check the margins and the bleed",
              "see": "The red banner stops right at the edge with no bleed, and the date sits only a few millimeters from the cut line. Both are risky."
            },
            {
              "do": "Check the text",
              "ask": "The flyer says “Saturday, March 9” but the client’s email says March 8. What do you do?",
              "replies": [
                "Ask the client which is right and fix it",
                "Leave it; they will not notice",
                "Change it to match the poster in your head"
              ],
              "right": 0,
              "why": "Never guess at facts. Ask the client, correct the file, and keep their reply so you can show what was approved."
            },
            {
              "do": "Fix, outline the fonts and export a PDF",
              "see": "You rebuild at 2,550 by 3,300 pixels plus bleed, move the date inward, outline the type and export a PDF. The checklist is complete."
            }
          ],
          "record": "In your own words: write the preflight checklist you used, in order.",
          "after": "A checklist run every time beats memory, however good the artist."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write your own preflight checklist for a file that is going to a web page and for one going to print.",
          "example": "Web: pixel size, format, file size, name. Print: size, ppi, bleed, fonts, color mode."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: size for the screen or the press, pick the format, name it clearly, and run the checklist."
      }
    ],
    "recap": [
      "Screens often pack 2 or 3 pixels into each display unit, so a file may need 2x or 3x the pixels.",
      "Uncompressed size is width × height × 3 bytes. JPEG suits photos, PNG flat art, SVG logos.",
      "Name files so a stranger can use them, and keep the layered master.",
      "Run the same preflight every time: size, ppi, color mode, fonts, format, names, and check every fact against the client."
    ],
    "words": [
      {
        "term": "retina display",
        "means": "a screen with extra pixels in each display unit, so it needs larger images"
      },
      {
        "term": "2x",
        "means": "an image with twice the pixels across for a high-density screen"
      },
      {
        "term": "compression",
        "means": "making a file smaller by storing its data more cleverly"
      },
      {
        "term": "preflight",
        "means": "checking a file against a list before it leaves your hands"
      },
      {
        "term": "master file",
        "means": "your layered original, kept for later changes"
      }
    ],
    "homework": {
      "deed": "Export one picture for the web, check it, and write a preflight list",
      "how": "Take any picture you made in this class. 1. Decide where it will be shown and how wide, then work out the pixel width for 2x. 2. Export a web copy in the right format and note its file size. 3. Rename it clearly, with no spaces. 4. Write a preflight checklist of at least five items and tick each one. 5. Keep the checklist and the files together in one folder."
    }
  },
  {
    "id": "art203-9",
    "title": "On the job: from client brief to first concepts",
    "minutes": 13,
    "goals": [
      "Ask a client the questions that make a design job clear",
      "Write a simple estimate from hours, rate and costs",
      "Present concepts and answer vague feedback"
    ],
    "steps": [
      {
        "say": "Now the work as people are paid to do it. Say Maya runs a small bakery, Hillside Bakery, and wants a logo.",
        "board": {
          "title": "On the job 1: The client brief",
          "lines": [
            "Ask questions before drawing",
            "Agree on deliverables, rounds and a deadline",
            "Show a few concepts, not ten",
            "Take feedback as information"
          ]
        }
      },
      {
        "say": "A designer’s job starts long before the first sketch."
      },
      {
        "say": "Maya says, “Just make it look nice.” That is not a brief."
      },
      {
        "say": "A brief says who the work is for, what it must do, where it will be used, and what it must not look like."
      },
      {
        "say": "So you ask. A short list of questions, in an email or a shared document, saves days of redoing work later. Keep the answers in writing.",
        "board": {
          "title": "Questions for a design brief",
          "lines": [
            "Who are your customers?",
            "What should people feel when they see it?",
            "Where will it be used: sign, bag, web, shirt?",
            "What do you like and dislike? Examples please",
            "What is the deadline and the budget?"
          ]
        }
      },
      {
        "check": {
          "ask": "A client says, “Make it look nice.” What is your best first move?",
          "replies": [
            "Start drawing and hope",
            "Send a short list of questions about audience, use and examples",
            "Pick the style you like best"
          ],
          "right": 1,
          "why": "“Nice” means something different to everyone. Questions about audience, use and examples turn a vague wish into something you can design and the client can judge."
        }
      },
      {
        "say": "Next, the scope. Write down what you will deliver: a logo in color and black, as SVG and PNG, plus two rounds of changes.",
        "board": {
          "title": "Scope and revisions",
          "lines": [
            "Deliver: logo in color and black, SVG and PNG",
            "Two rounds of changes, agreed up front",
            "Anything more is extra work, priced extra",
            "Put it in writing before you start"
          ]
        }
      },
      {
        "say": "Anything beyond that is extra work, priced extra."
      },
      {
        "say": "Rounds of revision protect both of you. Without a limit, a job never ends. With one, the client knows when to give all their comments at once."
      },
      {
        "say": "Quoting. Estimate your hours honestly, multiply by your hourly rate, then add real costs such as a font license.",
        "board": {
          "title": "A simple estimate",
          "lines": [
            "Hours × hourly rate = design fee",
            "Add costs: fonts, stock, printing if you buy it",
            "Say what is included and how many rounds",
            "Give a date the quote is good until",
            "Ask for the client’s yes in writing"
          ]
        }
      },
      {
        "say": "Many designers add time for emails and revisions."
      },
      {
        "solve": {
          "title": "A quote for the logo",
          "prompt": "You estimate 15 hours of work at $40 an hour. You also need a font license that costs $25. What is the total quote, in dollars?",
          "answer": 625,
          "tolerance": 1,
          "unit": "dollars",
          "hints": [
            "Find the design fee first: hours times rate.",
            "Then add the license cost."
          ],
          "solution": "Design fee = 15 × 40 = $600. Add the $25 license: $625. Put both lines in the quote so Maya sees what she pays for.",
          "after": "A quote with its parts shown is easy to trust and easy to talk about."
        }
      },
      {
        "say": "Now concepts. Show three, no more. Each should be a real idea, with a sentence on why it fits the bakery."
      },
      {
        "say": "Ten options only make the client dizzy and the decision harder."
      },
      {
        "say": "Present the work in context. Put each logo on a mock bag, a sign and a phone screen. People judge a logo far better on a bag than floating on white."
      },
      {
        "say": "A designer is not a lawyer. Look for marks that are too close to others, and tell the client to check the name and mark before they rely on them."
      },
      {
        "say": "The U.S. trademark office has a free search."
      },
      {
        "check": {
          "ask": "Maya says, “It needs more pop.” What is a good reply?",
          "replies": [
            "Make everything brighter and bigger",
            "Ask what feels flat and what she would like people to notice first",
            "Say it is finished"
          ],
          "right": 1,
          "why": "Feedback words like “pop” are feelings, not instructions. Ask what she is seeing and what she wants noticed, and then you can fix the real problem."
        }
      },
      {
        "lab": {
          "title": "Reading a client’s feedback at the table",
          "at": 0,
          "intro": "Come to the demonstration table. A mock bag with three logo concepts is on the display, and Maya’s email is beside it.",
          "steps": [
            {
              "do": "Read the email",
              "see": "Maya writes: “Love the second one but it feels too serious, and could it be more like my grandmother’s kitchen? Also make the logo bigger.”"
            },
            {
              "do": "Sort the comments",
              "ask": "Which part of her feedback is a clear request?",
              "replies": [
                "“Make the logo bigger”",
                "“More like my grandmother’s kitchen”",
                "“Feels too serious”"
              ],
              "right": 0,
              "why": "“Bigger” can be done at once. The other two are feelings, so ask for examples, such as a photo, a color or a cookbook she loves."
            },
            {
              "do": "Ask a follow-up question",
              "see": "You reply asking for two pictures that feel like her grandmother’s kitchen. She sends a faded floral tablecloth and a blue enamel pot."
            },
            {
              "do": "Turn the pictures into a change",
              "ask": "What do you take from the tablecloth and the pot?",
              "replies": [
                "A softer palette and a hand-drawn feel",
                "Nothing; they are just pictures",
                "A brand-new name"
              ],
              "right": 0,
              "why": "Reference images turn feelings into design choices: warm cream, faded blue, a rounder hand-drawn line."
            },
            {
              "do": "Send the second round",
              "see": "You send the revised concept with a note saying what changed and why, and ask Maya to confirm that this is round one of two."
            }
          ],
          "record": "In your own words: how did you turn a feeling like “too serious” into something you could design?",
          "after": "Good designers ask the second question. It is half the job."
        }
      },
      {
        "code": {
          "title": "Present three concepts",
          "kind": "write",
          "prompt": "Write a short email to a client presenting three logo concepts. In four to six sentences, name the three ideas in a line each, say which you recommend and why, and ask for feedback by a date.",
          "starter": "Here are some logos. Let me know.",
          "tests": [
            {
              "name": "Four to six sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Mentions the three concepts",
              "uses": "\\b(?:three|3)\\b",
              "flags": "i"
            },
            {
              "name": "Recommends one",
              "uses": "\\b(?:recommend|suggest|my favorite|my pick|prefer)\\w*",
              "flags": "i"
            },
            {
              "name": "Says why it fits the client",
              "uses": "\\b(?:because|since|so that|which)\\b",
              "flags": "i"
            },
            {
              "name": "Asks for feedback by a date",
              "uses": "\\b(?:by|before|until)\\b",
              "flags": "i"
            },
            {
              "name": "Between 50 and 130 words",
              "words": [
                50,
                130
              ]
            }
          ],
          "hints": [
            "Start by naming the three concepts, one short line each.",
            "Then say which one you recommend, why it suits their customers, and the date you need comments by."
          ],
          "solution": "Hi Maya, I have three concepts for the Hillside Bakery logo. The first is a wheat sprig, the second a hand-drawn loaf under a hill, and the third a simple sunrise over a bun. I recommend the loaf under a hill, because it is friendly, easy to read on a bag and still clear at a small size. I have put each one on a mock bag and a sign so you can see them in use. Could you send your comments by Friday? I will then make round one of two changes.",
          "review": "Look for a clear recommendation tied to the client’s needs, a polite tone and a specific date.",
          "after": "A clear email with a recommendation makes it easy for a client to say yes."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write the questions you would always ask a new client before you draw anything.",
          "example": "Audience, feeling, where used, likes and dislikes, deadline, budget"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: ask, write the scope, quote with parts shown, show three concepts and turn feelings into questions."
      }
    ],
    "recap": [
      "A brief answers who the work is for, what it must do, where it is used and what the client likes and dislikes.",
      "A quote is hours × rate plus real costs, with deliverables, rounds of revision and a date.",
      "Show about three concepts in context, with a sentence on why each fits.",
      "Vague feedback is a feeling: ask questions and ask for examples, then change the design."
    ],
    "words": [
      {
        "term": "brief",
        "means": "a short document saying what a design job is for and must do"
      },
      {
        "term": "scope",
        "means": "what you agree to deliver and what is outside the job"
      },
      {
        "term": "deliverables",
        "means": "the files and items the client receives at the end"
      },
      {
        "term": "round of revision",
        "means": "one set of changes after the client comments"
      },
      {
        "term": "mockup",
        "means": "a picture showing a design on a real object, such as a bag"
      }
    ],
    "homework": {
      "deed": "Write a client brief questionnaire and a quote for an imaginary job",
      "how": "Pick a real small business near you, such as a cafe or a barber, as an imaginary client. Do not contact them. 1. Write eight brief questions in a document. 2. Invent plausible answers. 3. Write a one-page quote: deliverables, two rounds of revision, hours, an hourly rate you choose and one real cost. 4. Show the total and a date the quote is good until. 5. Save it as a PDF.",
      "link": "https://www.uspto.gov/trademarks"
    }
  },
  {
    "id": "art203-10",
    "title": "On the job: graphics for social media and the web",
    "minutes": 12,
    "goals": [
      "Set up one design in the sizes several places need",
      "Check text contrast and write useful alt text",
      "Keep a small brand kit so every piece matches"
    ],
    "steps": [
      {
        "say": "Most small clients need pictures for screens: a post, a story, a banner.",
        "board": {
          "title": "On the job 2: Graphics for screens",
          "lines": [
            "One message, several sizes",
            "Brand kit: colors, fonts, logo rules",
            "Readable text with enough contrast",
            "Alt text so everyone can use it"
          ]
        }
      },
      {
        "say": "Say Hillside Bakery wants to announce a Saturday cinnamon bun special in three places at once."
      },
      {
        "say": "Start with a brand kit.",
        "board": {
          "title": "The brand kit",
          "lines": [
            "The logo and its clear space",
            "Two or three colors, with hex codes",
            "Fonts for headings and for text",
            "One or two rules, such as no stretching"
          ]
        }
      },
      {
        "say": "A short page with the logo, the two or three brand colors with hex codes, the fonts, and a rule or two, such as “keep clear space around the logo.”"
      },
      {
        "say": "With a kit, every post looks like it came from the same place, and a new person can work on it without asking. Without one, every piece drifts."
      },
      {
        "say": "Sizes. A square post is commonly 1,080 by 1,080 pixels. A story or vertical video is 1,080 by 1,920, which is the shape 9 to 16.",
        "board": {
          "title": "Common starting sizes",
          "lines": [
            "Square post: 1,080 × 1,080 pixels",
            "Story: 1,080 × 1,920, ratio 9:16",
            "Wide banner: 1,600 × 400, ratio 4:1",
            "Platforms change: check their current size guide",
            "Keep key text away from the edges"
          ]
        }
      },
      {
        "say": "A web banner is much wider."
      },
      {
        "say": "Platforms change their sizes and what they cover with buttons."
      },
      {
        "say": "Before every job, look up the platform’s current guide, and keep the important text well inside the edges."
      },
      {
        "solve": {
          "title": "Height of a story",
          "prompt": "A story image is 1,080 pixels wide and must be shaped 9 to 16, width to height. How many pixels tall is it?",
          "answer": 1920,
          "tolerance": 1,
          "unit": "pixels",
          "hints": [
            "Height = width × 16 ÷ 9.",
            "1,080 ÷ 9 is 120. Then multiply by 16."
          ],
          "solution": "1,080 ÷ 9 = 120. 120 × 16 = 1,920. So the story is 1,080 × 1,920 pixels.",
          "after": "Ratios let you set up any new size in a minute."
        }
      },
      {
        "say": "Now readability. Light gray text on a white background looks pretty and cannot be read in sunlight."
      },
      {
        "say": "Accessibility guidelines ask for a contrast ratio of at least 4.5 to 1 for normal text."
      },
      {
        "say": "You do not calculate it by hand. A free contrast checker, such as the one at WebAIM, takes two colors and says whether they pass."
      },
      {
        "say": "Check every text color."
      },
      {
        "check": {
          "ask": "Your headline is light yellow on a white background and looks faint. What do you do?",
          "replies": [
            "Make the headline thinner",
            "Darken the text or the background until a contrast checker passes",
            "Add a drop shadow and move on"
          ],
          "right": 1,
          "why": "Faint text fails many viewers, including people in bright light or with low vision. Change the colors until the ratio passes, rather than relying on tricks."
        }
      },
      {
        "say": "Also keep the text small in amount. A post is seen for a second. A headline, one detail and the logo beat a paragraph."
      },
      {
        "say": "Alt text is a short description for people who cannot see the picture, such as someone using a screen reader.",
        "board": {
          "title": "Writing alt text",
          "lines": [
            "Describe what matters, in one or two sentences",
            "Say what is in the image and why it is there",
            "Do not start with “image of”",
            "Put important text from the image in the alt text",
            "Leave out decoration"
          ]
        }
      },
      {
        "say": "Many platforms let you add it when you post."
      },
      {
        "check": {
          "ask": "Which alt text is best for a post showing a cinnamon bun and the words “Saturday only”?",
          "replies": [
            "Image of food",
            "Warm cinnamon bun with icing on a plate, with the words “Saturday only”",
            "Bun"
          ],
          "right": 1,
          "why": "Good alt text says what is shown and carries the words that are in the picture, so a person who cannot see it gets the same message."
        }
      },
      {
        "code": {
          "title": "Write alt text",
          "kind": "write",
          "prompt": "Write alt text for a social post showing a golden cinnamon bun with white icing on a blue plate, with the headline “Fresh Saturday, 8 AM” on top. Use one or two sentences.",
          "starter": "Image of a bun.",
          "tests": [
            {
              "name": "One or two sentences",
              "sentences": [
                1,
                2
              ]
            },
            {
              "name": "Names the bun",
              "uses": "\\b(?:cinnamon|bun|roll)\\b",
              "flags": "i"
            },
            {
              "name": "Includes the headline words",
              "uses": "Saturday",
              "flags": "i"
            },
            {
              "name": "Does not begin with “image of”",
              "lacks": "^\\s*(?:image|picture|photo) of",
              "flags": "i"
            },
            {
              "name": "Between 12 and 40 words",
              "words": [
                12,
                40
              ]
            }
          ],
          "hints": [
            "Say what is in the picture: the bun, its icing and the plate.",
            "Then include the words that appear on it."
          ],
          "solution": "A golden cinnamon bun with white icing on a blue plate, with the headline “Fresh Saturday, 8 AM” above it.",
          "review": "Look for the key facts: the subject and the words on the picture.",
          "after": "Alt text takes a minute and opens your work to everyone."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write the pieces of a brand kit and why a small business needs one.",
          "example": "Logo, colors with hex, fonts, a few rules"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: brand kit first, right sizes, contrast that passes, and alt text on every picture."
      }
    ],
    "recap": [
      "A brand kit lists the logo, hex colors, fonts and a few rules so every piece matches.",
      "Start from common sizes, such as 1,080 × 1,080 and 1,080 × 1,920 (9:16), and check each platform’s current guide.",
      "Normal text needs a contrast ratio of at least 4.5 to 1: check it with a free tool.",
      "Write alt text that says what is shown and includes any words in the picture."
    ],
    "words": [
      {
        "term": "brand kit",
        "means": "a short page of a brand’s logo, colors, fonts and rules"
      },
      {
        "term": "aspect ratio",
        "means": "the shape of an image as width to height, such as 9:16"
      },
      {
        "term": "contrast ratio",
        "means": "a number measuring how different a text color is from its background"
      },
      {
        "term": "alt text",
        "means": "a written description of an image for people who cannot see it"
      },
      {
        "term": "safe area",
        "means": "the part of an image away from the edges where key content stays"
      }
    ],
    "homework": {
      "deed": "Make one announcement in two sizes with a passing contrast and alt text",
      "how": "Choose a real or imagined event. 1. Write a one-page brand kit with a logo mark, two colors with hex codes and one font. 2. Design the announcement as a 1,080 × 1,080 post. 3. Make a 1,080 × 1,920 story version of it. 4. Check the text color against its background in a free contrast checker and note the ratio. 5. Write alt text. Save both PNGs, the kit and the alt text together.",
      "link": "https://webaim.org/resources/contrastchecker/"
    }
  },
  {
    "id": "art203-11",
    "title": "On the job: working with a print shop",
    "minutes": 13,
    "goals": [
      "Write a clear request for a print quote",
      "Work out cost per piece and sheets needed",
      "Read a proof and approve it with care"
    ],
    "steps": [
      {
        "say": "Print is where mistakes cost money. Say Hillside Bakery wants 200 flyers for a school fundraiser.",
        "board": {
          "title": "On the job 3: The print shop",
          "lines": [
            "Give the shop exact specifications",
            "Ask for a quote and a turnaround time",
            "Check the proof carefully",
            "Approving a proof is your responsibility"
          ]
        }
      },
      {
        "say": "You will talk to a print shop, and the details decide the result."
      },
      {
        "say": "A print shop needs to know the finished size, how many, the paper, the finish, the colors, and when you need it. Say all of it in your first message."
      },
      {
        "say": "Paper has a weight and a finish. Cardstock feels sturdy and thin text paper feels floppy. Gloss shines and matte does not.",
        "board": {
          "title": "What to tell a print shop",
          "lines": [
            "Finished size, such as 5.5 × 8.5 inches",
            "Quantity: 200",
            "Paper type and weight, and finish: gloss or matte",
            "Color: full color on one side or both",
            "Date needed, and pickup or delivery"
          ]
        }
      },
      {
        "say": "Ask the shop for samples if you can."
      },
      {
        "check": {
          "ask": "You email a print shop, “I need flyers.” What is likely to happen?",
          "replies": [
            "They print exactly what you imagine",
            "They must ask you many questions, and the job is delayed",
            "They guess and it turns out fine"
          ],
          "right": 1,
          "why": "A shop cannot guess your size, count or paper. Say it all at once and you get an accurate quote and fewer delays."
        }
      },
      {
        "say": "A shop usually asks for a PDF at the finished size, with bleed, at 300 ppi for images, fonts outlined or embedded.",
        "board": {
          "title": "What a shop wants in the file",
          "lines": [
            "PDF at the finished size",
            "Bleed, often 0.125 inch",
            "Images at 300 ppi",
            "Fonts outlined or embedded",
            "Ask for the shop’s spec sheet"
          ]
        }
      },
      {
        "say": "Some shops want a particular PDF setting, so ask for their spec sheet."
      },
      {
        "say": "One tip from the pros: small black text should use only black ink, not a mix of four inks."
      },
      {
        "say": "A mix can blur at small sizes if the plates are slightly off."
      },
      {
        "solve": {
          "title": "Cost for each flyer",
          "prompt": "A shop quotes $84 for 200 flyers. What does each flyer cost, in dollars?",
          "answer": 0.42,
          "tolerance": 0.005,
          "unit": "dollars",
          "hints": [
            "Cost each = total ÷ number of flyers.",
            "Divide 84 by 200."
          ],
          "solution": "84 ÷ 200 = 0.42. Each flyer costs 42 cents. Ask for the price at 500 too: larger runs usually cost less each.",
          "after": "Quantity tiers are worth asking about, because the second hundred is often cheap."
        }
      },
      {
        "solve": {
          "title": "Sheets for a run",
          "prompt": "A flyer is 5.5 by 8.5 inches, which is half of an 8.5 by 11 inch sheet. For this exercise, ignore bleed and say two flyers fit on each sheet. How many sheets do 200 flyers need?",
          "answer": 100,
          "tolerance": 0,
          "unit": "sheets",
          "hints": [
            "Divide the number of flyers by the number that fit on a sheet.",
            "200 ÷ 2."
          ],
          "solution": "200 ÷ 2 = 100 sheets. Real shops print on larger parent sheets to make room for bleed, and add spares for setup, so their count differs. Ask the shop.",
          "after": "Knowing how sheets work helps you see why sizes change the price."
        }
      },
      {
        "say": "Before the full run, you will get a proof. A proof is a look at the final file, on a screen or on paper, before printing."
      },
      {
        "say": "It is your last chance to catch a mistake."
      },
      {
        "say": "When you approve a proof you are saying it is right. If an error is printed after you approved it, the shop may not reprint it for free.",
        "board": {
          "title": "Reading a proof",
          "lines": [
            "Names, dates, prices and phone numbers",
            "Spelling, read aloud and backward",
            "Images sharp, nothing cut off at the edges",
            "Colors close to what you expect",
            "Do not rush: approve only when sure"
          ]
        }
      },
      {
        "say": "Read every word."
      },
      {
        "check": {
          "ask": "The proof shows the right design, but you notice the phone number has a wrong digit. When should you speak up?",
          "replies": [
            "Before approving the proof",
            "After the flyers are printed",
            "Only if the client complains"
          ],
          "right": 0,
          "why": "Approval means “print this.” Anything caught before approval costs a few minutes to fix, and anything caught after can mean paying for a new run."
        }
      },
      {
        "lab": {
          "title": "Reading a proof at the table",
          "at": 0,
          "intro": "Come to the demonstration table. A printed proof of the flyer is on the display, with the shop’s notes pinned to the side.",
          "steps": [
            {
              "do": "Check the size and bleed",
              "see": "The proof says 5.5 by 8.5 inches. Red lines mark the cut and the margin. The color at the edge runs past the cut, as it should."
            },
            {
              "do": "Check the facts",
              "ask": "The proof says “Saturday, March 8.” The client’s email says March 9. What now?",
              "replies": [
                "Stop and ask the client before approving",
                "Approve and mention it later",
                "Change the date yourself"
              ],
              "right": 0,
              "why": "Never guess a fact. Hold the proof, ask the client, and fix the file before approving."
            },
            {
              "do": "Look at the small black text",
              "see": "The phone number is set small in black. The shop notes that it is a mix of four inks and suggests black only. You change it and send a new file."
            },
            {
              "do": "Decide what the shop’s note about color means",
              "ask": "The note says the red may print slightly warmer than your screen. What do you do?",
              "replies": [
                "Accept it, or ask for a color proof if it matters",
                "Ignore it; screens and print always match",
                "Make the file brighter"
              ],
              "right": 0,
              "why": "Screens and press never match exactly. If a color is critical, such as a brand red, ask for a printed color proof."
            },
            {
              "do": "Approve in writing",
              "see": "You answer the shop: “Approved: Hillside flyer, 200 copies, version 3, 5.5 by 8.5 inches.” You keep the email."
            }
          ],
          "record": "In your own words: what must you check before approving a proof, and why does it matter?",
          "after": "A careful proof check is cheap. A reprint is not."
        }
      },
      {
        "code": {
          "title": "Ask a print shop for a quote",
          "kind": "write",
          "prompt": "Write a short email asking a print shop for a quote. In three to five sentences, give the finished size, the quantity, the paper and finish, and the date you need the flyers.",
          "starter": "Hi, I need some flyers printed. Thanks.",
          "tests": [
            {
              "name": "Three to five sentences",
              "sentences": [
                3,
                5
              ]
            },
            {
              "name": "Gives a size",
              "uses": "\\b\\d+(?:\\.\\d+)?\\s*(?:x|×|by)\\s*\\d+(?:\\.\\d+)?\\b",
              "flags": "i"
            },
            {
              "name": "Gives a quantity",
              "uses": "\\b\\d{2,5}\\b"
            },
            {
              "name": "Names paper or finish",
              "uses": "\\b(?:gloss|matte|cardstock|paper|lb|pound)\\b",
              "flags": "i"
            },
            {
              "name": "Gives a date",
              "uses": "\\b(?:by|before|on)\\b",
              "flags": "i"
            },
            {
              "name": "Between 35 and 100 words",
              "words": [
                35,
                100
              ]
            }
          ],
          "hints": [
            "Give the finished size as two numbers, then the quantity.",
            "Name the paper, such as 100 lb gloss, and the date you need them by."
          ],
          "solution": "Hello, I would like a quote for 200 flyers at 5.5 × 8.5 inches, printed in full color on one side. We would like a matte paper, about 100 lb text weight. I can send a PDF with 0.125 inch bleed. We need them by Friday, March 7. Could you tell me the price, and the turnaround after I approve a proof?",
          "review": "Look for exact numbers, a paper, a date and a question about the proof.",
          "after": "A precise message gets a precise quote."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write the facts a print shop needs from you and the checks you make before approving a proof.",
          "example": "Size, quantity, paper, color, date, file; proof: facts, spelling, edges"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: give exact specs, ask for the quantity prices, and read the proof as if the money were yours."
      }
    ],
    "recap": [
      "Tell a print shop the finished size, quantity, paper, finish, colors and date, and send a PDF to their specs.",
      "Cost each = total ÷ quantity; sheets needed = pieces ÷ pieces per sheet, plus a few spares at the shop.",
      "Small black text should be black ink only; ask for a printed color proof if a color is critical.",
      "A proof is your last check: read names, dates and numbers, because approving it says the job is right."
    ],
    "words": [
      {
        "term": "proof",
        "means": "a look at the final file before the full print run"
      },
      {
        "term": "finish",
        "means": "the surface of the paper, such as gloss or matte"
      },
      {
        "term": "paper weight",
        "means": "how heavy and thick the paper is, often in pounds"
      },
      {
        "term": "turnaround",
        "means": "how long the shop takes after you approve"
      },
      {
        "term": "spec sheet",
        "means": "a shop’s list of the file settings it needs"
      }
    ],
    "homework": {
      "deed": "Write a print request, work out its cost, and proofread a flyer",
      "how": "Make or reuse a simple flyer for a real or imagined event. 1. Write the email to a print shop with size, quantity, paper, finish and date (do not send it). 2. Pick a made-up price and work out the cost each and the sheets needed. 3. Print the flyer at home at 100 percent. 4. Proofread it aloud and then backward, checking every number against your source. 5. Keep the email, the numbers and the marked-up page."
    }
  },
  {
    "id": "art203-12",
    "title": "On the job: rights, invoices and handing over files",
    "minutes": 12,
    "goals": [
      "Explain who owns a design and what a license is",
      "Write an invoice with a deposit and a balance",
      "Pack the final files so a client can use them"
    ],
    "steps": [
      {
        "say": "The job is not finished when the art is. A freelancer also handles rights, money and handing over. Say you finished the Hillside logo.",
        "board": {
          "title": "On the job 4: Rights, money, handoff",
          "lines": [
            "Who owns the design?",
            "What the client is allowed to do",
            "An invoice that is clear",
            "A tidy folder of final files"
          ]
        }
      },
      {
        "say": "Here is what comes next."
      },
      {
        "say": "In the U.S., the creator usually owns the copyright unless it is work made for hire (usually by an employee) or rights are transferred in writing."
      },
      {
        "say": "Most clients want to own or fully use the logo."
      },
      {
        "say": "So agree in writing: either the rights are assigned to them, or they get a license that says how they may use it."
      },
      {
        "say": "I am a teacher, not a lawyer. For a large job, a real contract matters."
      },
      {
        "say": "For small ones, use a clear written agreement from a reputable source and keep it."
      },
      {
        "check": {
          "ask": "You finish a logo and the client pays. If nothing was written about rights, who usually owns the copyright in the U.S.?",
          "replies": [
            "The client, automatically",
            "The designer, unless rights were transferred in writing or it was work made for hire",
            "The printer"
          ],
          "right": 1,
          "why": "By default, the creator owns the work. That is why a written agreement matters: it says whether the client gets ownership or a license."
        }
      },
      {
        "say": "Parts of the job may come from others: fonts, stock photos, brushes, templates.",
        "board": {
          "title": "Licenses for pieces you did not make",
          "lines": [
            "Read the license before using a font or photo",
            "Some licenses allow web but not print, or the reverse",
            "Logos often need a broader license",
            "Keep the license with the files",
            "AI-made images: copyright is limited; check the tool’s terms"
          ]
        }
      },
      {
        "say": "Each has a license that says what you may do with it, and it may not cover logos."
      },
      {
        "say": "If a project used a licensed font, tell the client, and include the license or tell them what to buy."
      },
      {
        "say": "A logo that cannot legally be used is a problem for them later."
      },
      {
        "say": "An invoice is a bill. It names who is billing whom, the job, each charge, the total, the due date and how to pay.",
        "board": {
          "title": "What an invoice shows",
          "lines": [
            "Your name and the client’s, with a date",
            "An invoice number",
            "Each charge on its own line",
            "Total, due date, how to pay",
            "Deposits already paid are subtracted"
          ]
        }
      },
      {
        "say": "Terms like “net 30” mean payment is due in 30 days."
      },
      {
        "solve": {
          "title": "Deposit and balance",
          "prompt": "A job totals $600. The agreement asks for a 40 percent deposit up front. After the deposit is paid, how much is left to pay, in dollars?",
          "answer": 360,
          "tolerance": 0.5,
          "unit": "dollars",
          "hints": [
            "The deposit is 40 percent of 600.",
            "Subtract the deposit from the total."
          ],
          "solution": "Deposit = 0.40 × 600 = $240. Balance = 600 − 240 = $360. The final invoice shows the total, the deposit received and the balance due.",
          "after": "A deposit protects both sides: the client is serious, and you are paid for time spent."
        }
      },
      {
        "say": "Now the handoff. Put what the client needs in one tidy folder, and nothing they do not. Name it clearly, such as Hillside-Logo-Final.",
        "board": {
          "title": "The handoff folder",
          "lines": [
            "Final: SVG and PNG, color and black",
            "Source: the layered master, if included",
            "Licenses: fonts and stock, or notes on them",
            "A short readme: colors, fonts, where each file is used"
          ]
        }
      },
      {
        "check": {
          "ask": "Which folder is the best handoff for a logo?",
          "replies": [
            "Everything, including all drafts, unnamed",
            "Final files in clear folders by use, plus a short readme",
            "Only a screenshot"
          ],
          "right": 1,
          "why": "The client needs final files they can use, labeled by purpose, with a note on fonts and colors. Drafts and clutter confuse them."
        }
      },
      {
        "lab": {
          "title": "Packing the final files",
          "at": 0,
          "intro": "Come to the demonstration table. The finished logo is on the display, with a messy folder of drafts beside it.",
          "steps": [
            {
              "do": "Sort the folder",
              "see": "You find twelve files: drafts, test exports, a font file and the final logo. You separate them into Final, Source and Licenses folders."
            },
            {
              "do": "Choose the files for the Final folder",
              "ask": "Which files belong in Final?",
              "replies": [
                "The logo as SVG and PNG, in color and in black",
                "Every draft",
                "The layered master only"
              ],
              "right": 0,
              "why": "Final holds ready-to-use files: SVG for scaling, PNG for general use, in color and black. The layered source goes in its own folder if they get it."
            },
            {
              "do": "Write a short readme",
              "see": "You add a text file listing the colors with hex codes, the font names and where each file type is used."
            },
            {
              "do": "Handle the font",
              "ask": "The logo uses a font with a paid license. What goes in the Licenses folder?",
              "replies": [
                "The license, or a note on where to buy it",
                "Nothing; the client will work it out",
                "A copy of the font for anyone to share"
              ],
              "right": 0,
              "why": "Include the license, or tell the client what to buy, and never hand out fonts you do not have the right to share."
            },
            {
              "do": "Send the handoff email",
              "see": "You email the folder link with a summary, the final invoice and a thank-you. You keep a copy of everything."
            }
          ],
          "record": "In your own words: what goes into a client’s final folder, and what stays out?",
          "after": "A clean handoff makes clients come back and send friends."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why write down rights and use an invoice with a deposit?",
          "look": [
            "rights",
            "written",
            "deposit",
            "license"
          ],
          "model": "A written agreement says who owns the design and how it may be used, so no one is surprised later. A deposit and a clear invoice show what is owed and when, and protect both the client and the designer."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: rights in writing, licenses checked, an invoice that is clear, and a handoff folder a stranger can use."
      }
    ],
    "recap": [
      "In the U.S., the creator usually owns the design unless it is work for hire or rights are transferred in writing: put it in an agreement.",
      "Check licenses for fonts and stock, and give the client the license or say what to buy.",
      "An invoice lists each charge, the total, any deposit paid, the balance and the due date.",
      "Hand over final files in clear folders with a short readme, and keep your own copies."
    ],
    "words": [
      {
        "term": "copyright",
        "means": "the legal right of the creator to control copies of a work"
      },
      {
        "term": "license",
        "means": "permission to use something in stated ways"
      },
      {
        "term": "work made for hire",
        "means": "work by an employee on the job, or certain commissioned work under a signed agreement, owned by the one who hires"
      },
      {
        "term": "invoice",
        "means": "a bill that lists the work, the amount and when it is due"
      },
      {
        "term": "deposit",
        "means": "part of the payment made before the work begins"
      },
      {
        "term": "handoff",
        "means": "delivering final files and notes to the client"
      }
    ],
    "homework": {
      "deed": "Write a one-page agreement outline, an invoice and a handoff folder",
      "how": "Use a design you made in this class. 1. Write a one-page outline of what you would agree with a client: deliverables, rounds, price, deposit, who owns the rights. 2. Make an invoice for it with a number, date, line items, deposit and balance (a spreadsheet or document works). 3. Build a folder with Final, Source and Licenses, and a readme. 4. Check the license of every font you used. 5. Zip the folder. This is practice, not legal advice: a real contract should come from a reputable source or a lawyer.",
      "link": "https://www.copyright.gov"
    }
  },
  {
    "id": "art203-13",
    "title": "Project: plan your brand kit and poster",
    "minutes": 13,
    "goals": [
      "Choose a real subject and write a brief for it",
      "Set the size, pixels and bleed for your poster",
      "Sketch three thumbnails and pick one"
    ],
    "steps": [
      {
        "say": "Now it is your turn.",
        "board": {
          "title": "Your project: a brand kit and poster",
          "lines": [
            "Lesson 13: plan it",
            "Lesson 14: build it",
            "Lesson 15: check and improve it",
            "Lesson 16: finish it and show it"
          ]
        }
      },
      {
        "say": "Over four lessons you will make one real thing: a small brand kit, a logo, one illustration and a poster, for a subject in your own life."
      },
      {
        "say": "Pick a real subject you care about: a club, a friend’s side business, a family event, a team, a cause."
      },
      {
        "say": "Real people and a real date make a project that is worth finishing."
      },
      {
        "say": "Ask the person it is for, if there is one. If it is for you, pretend you are the client and write the answers honestly."
      },
      {
        "say": "Either way, write everything down."
      },
      {
        "say": "First, the brief, using what you learned on the job. Five answers make a design job clear. Write them in a few sentences before you draw anything.",
        "board": {
          "title": "Your brief",
          "lines": [
            "Who is it for, and who will see the poster?",
            "What should it make people feel and do?",
            "Where will it be seen: wall, window, phone?",
            "What must it include: name, date, place?",
            "What are two things it must not look like?"
          ]
        }
      },
      {
        "check": {
          "ask": "Which is the best subject for a first project?",
          "replies": [
            "A real club or event you can talk to people about",
            "A huge brand with no real use",
            "Something with no deadline or audience"
          ],
          "right": 0,
          "why": "A real subject gives you a real audience, real details and a date to meet. Those make the choices easier and the finished piece worth showing."
        }
      },
      {
        "say": "Then the deliverables. Mine are: a logo mark in color and black as SVG, one illustration, and a poster as a print-ready PDF and a web PNG.",
        "board": {
          "title": "Deliverables and specs",
          "lines": [
            "Logo mark: SVG, in color and in black",
            "One illustration, layered master kept",
            "Poster: print-ready PDF and a web PNG",
            "Specs: size, 300 ppi, bleed, color mode"
          ]
        }
      },
      {
        "say": "Write the specs for the poster now. Choose the finished size, the printing resolution and the bleed."
      },
      {
        "say": "A decision made today saves rebuilding the file later."
      },
      {
        "solve": {
          "title": "Canvas with bleed",
          "prompt": "Your poster is 8.5 by 11 inches when trimmed. The printer wants 0.125 inch of bleed on every side and 300 ppi. How many pixels wide must the canvas be?",
          "answer": 2625,
          "tolerance": 1,
          "unit": "pixels",
          "hints": [
            "Add bleed to both sides: 8.5 + 0.125 + 0.125.",
            "Multiply the width in inches by 300."
          ],
          "solution": "Width with bleed = 8.5 + 0.25 = 8.75 inches. At 300 ppi that is 8.75 × 300 = 2,625 pixels. The height is 11.25 × 300 = 3,375 pixels.",
          "after": "Set the canvas to this size before drawing a single line."
        }
      },
      {
        "say": "Next, a mood board and thumbnails. Collect five or six images of colors, shapes and type you like, for feeling only, never to copy.",
        "board": {
          "title": "Moods and thumbnails",
          "lines": [
            "Mood board: feeling, color and type, not copying",
            "Six thumbnails, each about the size of a stamp",
            "Try different layouts and focal points",
            "Pick one, or combine two",
            "Check each in grayscale for contrast"
          ]
        }
      },
      {
        "say": "Then sketch small and quickly."
      },
      {
        "say": "Thumbnails are small and fast, so you throw them away without regret. Draw six different ways to arrange the headline, the picture and the details."
      },
      {
        "say": "Then choose."
      },
      {
        "check": {
          "ask": "You have one detailed sketch and you love it. A friend suggests drawing five more tiny layouts first. What is the benefit?",
          "replies": [
            "You find a stronger layout before investing hours",
            "It wastes time",
            "It makes the first one worse"
          ],
          "right": 0,
          "why": "Fast thumbnails let you test layouts cheaply. The first idea is rarely the best, and it is much easier to change a stamp-size sketch than a finished file."
        }
      },
      {
        "say": "Plan your four sittings, too. Plan today, build next, check and improve in the third, finish and show in the fourth."
      },
      {
        "say": "Put them in a calendar with times."
      },
      {
        "code": {
          "title": "Write your project brief",
          "kind": "write",
          "prompt": "Write the brief for your project in four to six sentences. Say who it is for, what feeling it should give, what the poster must include, and where it will be seen.",
          "starter": "My project is a poster.",
          "tests": [
            {
              "name": "Four to six sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Says who it is for",
              "uses": "\\b(?:for|audience|customers?|members?|families|students|neighbors|friends|team|club)\\b",
              "flags": "i"
            },
            {
              "name": "Names a feeling",
              "uses": "\\b(?:friendly|warm|bold|fun|calm|energetic|welcoming|trust\\w*|exciting|clean|playful|cozy)\\b",
              "flags": "i"
            },
            {
              "name": "Says what it must include",
              "uses": "\\b(?:name|date|time|place|address|website|logo)\\b",
              "flags": "i"
            },
            {
              "name": "Says where it will be seen",
              "uses": "\\b(?:wall|window|board|phone|school|library|cafe|online|hallway|door)\\b",
              "flags": "i"
            },
            {
              "name": "Between 45 and 120 words",
              "words": [
                45,
                120
              ]
            }
          ],
          "hints": [
            "Start with the subject and who it is for.",
            "Then say the feeling, what must be on the poster, and where it will hang."
          ],
          "solution": "My project is a poster and a small brand kit for the Maple Street Chess Club, which meets on Thursday evenings at the library. It is for teenagers and adults who have never played in a club. The feeling should be friendly and a little playful, not stuffy. The poster must include the club name, the day and time, the address and a simple logo. It will hang on the library board and on the school hallway wall, and also appear as a post on my phone.",
          "review": "Look for a real audience, a clear feeling and the facts the poster must carry.",
          "after": "A brief you wrote is a promise you can check your finished work against."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write your four-sitting plan, with what you will finish in each and when.",
          "example": "Sitting 1: brief and thumbnails. 2: build. 3: check. 4: finish and show."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: a real subject, a written brief, the pixel sizes decided and a thumbnail chosen."
      }
    ],
    "recap": [
      "Choose a real subject with a real audience and date, and write a brief of five answers before drawing.",
      "List the deliverables and set the specs now: finished size, 300 ppi and bleed, such as 2,625 × 3,375 pixels for 8.5 × 11 inches.",
      "Make a mood board for feeling, never to copy, and sketch six small thumbnails.",
      "Plan four sittings: plan, build, check and improve, finish and show."
    ],
    "words": [
      {
        "term": "mood board",
        "means": "a collection of images that capture the feeling you want"
      },
      {
        "term": "thumbnail",
        "means": "a very small, quick sketch of a layout"
      },
      {
        "term": "deliverable",
        "means": "a file or item you promise to produce"
      },
      {
        "term": "spec",
        "means": "a stated setting such as size, resolution or color mode"
      },
      {
        "term": "focal point",
        "means": "the first thing the eye lands on"
      }
    ],
    "homework": {
      "deed": "Project step 1: write a brief, set the specs and sketch six thumbnails",
      "how": "Choose your real subject. 1. Write a brief of four to six sentences. 2. List your deliverables: a logo mark, one illustration, a poster as PDF and PNG. 3. Work out the pixel size of your poster with bleed at 300 ppi. 4. Collect five or six mood-board images in a folder and sketch six thumbnails. 5. Circle the best and write your four sitting times in a calendar. Keep it all in one project folder."
    }
  },
  {
    "id": "art203-14",
    "title": "Project: build the logo, illustration and poster",
    "minutes": 14,
    "goals": [
      "Build a layered poster with a clear order of what is read",
      "Place a vector logo and a raster illustration together",
      "Save versions and name layers as you work"
    ],
    "steps": [
      {
        "say": "Today you build. Take the chosen thumbnail and make the real files. Work in order: the logo, the illustration, then the poster that holds them.",
        "board": {
          "title": "Project step 2: Build",
          "lines": [
            "Logo mark: vector, two or three shapes",
            "Illustration: layered, flat color then shade",
            "Poster: headline, picture, details, logo",
            "Save a new version at each stage"
          ]
        }
      },
      {
        "say": "Open a new file at the size from your plan. Create the layers you will need and name them right now.",
        "board": {
          "title": "Set up the file once",
          "lines": [
            "Canvas at the planned size, with bleed",
            "Named layers: sketch, line, color, shade, type",
            "Palette swatches from the brand kit",
            "Guides for the trim and the safe margin"
          ]
        }
      },
      {
        "say": "Set up the file once. Bring your logo in as a large PNG, or place the SVG as a layer, and every later step gets easier."
      },
      {
        "say": "Start with the logo mark in a vector program. Use two or three simple shapes, a clean typeface and one Boolean operation."
      },
      {
        "say": "Test it small before you go on."
      },
      {
        "check": {
          "ask": "You have built a logo with fine details. At 16 pixels wide it turns into a smudge. What do you do?",
          "replies": [
            "Keep it; people will zoom in",
            "Simplify it with bolder, fewer shapes",
            "Use a smaller canvas"
          ],
          "right": 1,
          "why": "A logo has to read very small, like in a browser tab. If detail disappears, thicken shapes and remove what you do not need."
        }
      },
      {
        "say": "Now the illustration. Use what you practiced: sketch, line art, flat colors below it, clipped shade above, one light direction."
      },
      {
        "say": "Work large and name every layer."
      },
      {
        "say": "Keep a limited palette, three or four colors plus neutrals. Take the hex codes from your brand kit so the logo and illustration belong together."
      },
      {
        "say": "Then the poster. A viewer decides in a few seconds whether to read it. Give the eye a path: one big thing first, then the picture, then the details.",
        "board": {
          "title": "Order of reading on a poster",
          "lines": [
            "1. Headline: biggest and highest contrast",
            "2. Picture or illustration: the feeling",
            "3. Details: date, time and place, clear and grouped",
            "4. Logo: smaller, in a corner or the bottom",
            "Leave empty space; it helps reading"
          ]
        }
      },
      {
        "solve": {
          "title": "Letter size for a distance",
          "prompt": "A common rule of thumb for signs is about 1 inch of letter height for every 10 feet of reading distance. How tall should letters be to read from 30 feet, in inches?",
          "answer": 3,
          "tolerance": 0.1,
          "unit": "inches",
          "hints": [
            "Divide the distance by 10 feet per inch.",
            "30 ÷ 10."
          ],
          "solution": "30 feet ÷ 10 feet per inch = 3 inches. It is a rule of thumb, so test your own poster at the distance it will be read.",
          "after": "A poster on a wall is read from across a hall, so the headline must be big."
        }
      },
      {
        "check": {
          "ask": "Your poster’s date, time and place are in three different corners. What is the best fix?",
          "replies": [
            "Leave them; corners are balanced",
            "Group them in one block so a reader finds all three together",
            "Make each one a different color"
          ],
          "right": 1,
          "why": "Related facts should sit together so one glance gets them all. Scattered details make people hunt, and many give up before they find the date."
        }
      },
      {
        "say": "Group details together. Put date, time and place as one block, not three scattered lines. People who find one fact should find the others beside it.",
        "board": {
          "title": "Grouping and contrast",
          "lines": [
            "Date, time and place: one block",
            "Related things sit close together",
            "Text and background must pass the contrast check",
            "Light on dark, or dark on light: never gray on gray"
          ]
        }
      },
      {
        "say": "Check the text color against the background with a contrast checker, as you learned. Use a light color on dark, or the reverse, never gray on gray."
      },
      {
        "say": "Save a new version after each stage: poster-v1, poster-v2. If the next idea ruins the layout, you can step back in seconds."
      },
      {
        "lab": {
          "title": "Laying out the poster at the table",
          "at": 0,
          "intro": "Come to the demonstration table. The poster layout is on the big display, with the headline and picture placed but unfinished.",
          "steps": [
            {
              "do": "Look at the poster from across the room",
              "see": "Standing back, the first thing you notice is the picture, not the headline. The club name is tiny and gray, so it is hard to read."
            },
            {
              "do": "Fix the order of reading",
              "ask": "What change makes the headline the first thing seen?",
              "replies": [
                "Make it bigger and darker than anything else",
                "Make the picture smaller than the margin",
                "Add a second headline"
              ],
              "right": 0,
              "why": "The eye goes to the largest, highest-contrast shape first. Make the headline win that contest and the picture will be second."
            },
            {
              "do": "Group the details",
              "see": "You gather the day, time and place into one block of three lines beside the picture, and push the logo into the bottom corner."
            },
            {
              "do": "Check the margins",
              "ask": "The address is a few millimeters from the trim edge. What is the risk?",
              "replies": [
                "It could be cut off, so move it inward",
                "None; cutters are exact",
                "It will print blue"
              ],
              "right": 0,
              "why": "Cutting is not perfect. Keep text well inside a safe margin, and let only the background run into the bleed."
            },
            {
              "do": "Export a proof and flip it",
              "see": "You export a PNG and flip the canvas. A tilted line of text shows up at once. You straighten it and save as poster-v2."
            }
          ],
          "record": "In your own words: what is the path your eye follows across your poster?",
          "after": "A clear order of reading is why some posters work from across a room."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write the order of reading of your own poster, and what you will do if the first thing seen is wrong.",
          "example": "Headline, picture, details, logo; if wrong, resize and re-contrast"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: logo first, illustration on layers, a clear reading order on the poster, and a new version at every stage."
      }
    ],
    "recap": [
      "Set up the file at the planned size with named layers, and build the logo, the illustration and then the poster.",
      "Use a limited palette from your brand kit, with the same hex codes in every piece.",
      "A poster has a reading order: headline, picture, grouped details, then the logo.",
      "Keep text inside a safe margin, check contrast, and save a new version at each stage."
    ],
    "words": [
      {
        "term": "reading order",
        "means": "the sequence in which the eye takes in a design"
      },
      {
        "term": "safe margin",
        "means": "space inside the trim edge where text stays"
      },
      {
        "term": "palette",
        "means": "the small set of colors used in a project"
      },
      {
        "term": "grouping",
        "means": "placing related items close together so they read as one"
      },
      {
        "term": "version",
        "means": "a saved copy of the file at one stage of the work"
      }
    ],
    "homework": {
      "deed": "Project step 2: build the logo, the illustration and a first poster",
      "how": "Work from your thumbnail and brief. 1. Build the logo mark in a vector program and test it at 16 pixels. 2. Make the illustration on layers with flat color, clipped shade and one light direction. 3. Build the poster at your planned size with bleed: headline, picture, grouped details, logo. 4. Check the text contrast in a free checker. 5. Save as poster-v1 and keep the layered file.",
      "link": "https://inkscape.org"
    }
  },
  {
    "id": "art203-15",
    "title": "Project: check it, test it and improve it",
    "minutes": 13,
    "goals": [
      "Test a design with real people using specific questions",
      "Turn feedback into a short change list",
      "Run the small, one-color and printout tests"
    ],
    "steps": [
      {
        "say": "Good work is rarely right the first time.",
        "board": {
          "title": "Project step 3: Check and improve",
          "lines": [
            "Test with real people",
            "Turn feedback into a change list",
            "Small, one-color and printout tests",
            "Fix the biggest problems first"
          ]
        }
      },
      {
        "say": "Today you test your poster the way professionals do, then improve it, with changes that are calm, planned and few."
      },
      {
        "say": "Do not ask people, “Do you like it?” They will say yes to be polite. Ask something they can answer honestly, with a fact about what they saw."
      },
      {
        "say": "Try the five-second test. Show the poster for five seconds, then hide it and ask what they remember.",
        "board": {
          "title": "Questions that give real answers",
          "lines": [
            "What is this poster for?",
            "What is the first thing you looked at?",
            "When and where is it?",
            "What would you change first?",
            "Ask three to five people, not one"
          ]
        }
      },
      {
        "say": "What they remember is what the poster actually says."
      },
      {
        "check": {
          "ask": "You show your poster for five seconds and a friend says, “It’s pretty.” What is the better follow-up?",
          "replies": [
            "“Great, I’m done.”",
            "“What is it for, and when is it?”",
            "“Do you like the colors?”"
          ],
          "right": 1,
          "why": "Whether they can say what it is for and when it happens tells you if the poster works. “Pretty” says nothing about whether it communicates."
        }
      },
      {
        "say": "Listen without defending. If three people miss the date, the date is hard to see."
      },
      {
        "say": "Your idea of what the poster says does not matter, only what they got."
      },
      {
        "solve": {
          "title": "Reading the results",
          "prompt": "You tested five people. Three could not find the date. What percent of the people had trouble?",
          "answer": 60,
          "tolerance": 0.5,
          "unit": "percent",
          "hints": [
            "Percent = people with trouble ÷ people tested × 100.",
            "3 ÷ 5."
          ],
          "solution": "3 ÷ 5 = 0.6, or 60 percent. More than half of the people missed the date, so it is the first thing to fix.",
          "after": "Counts show what matters more than one loud opinion."
        }
      },
      {
        "say": "Now your own tests. Shrink the poster to thumbnail size. Does the headline still read? Does the picture still read?"
      },
      {
        "say": "If not, both need more contrast or size."
      },
      {
        "say": "Convert a copy to black and white. A strong design still holds together with no color, because it depends on value and shape, not hue.",
        "board": {
          "title": "Tests on your own work",
          "lines": [
            "Thumbnail: does the headline still read?",
            "Grayscale: does it hold without color?",
            "One color: does the logo still work?",
            "Printout at 100 percent, held at a distance"
          ]
        }
      },
      {
        "say": "Check the logo in one color on a plain background. If it only works in full color, simplify it. A shop stamp or a photocopy will not keep your colors."
      },
      {
        "say": "Print it at home at 100 percent, on ordinary paper. Hold it at arm’s length and then from across the room.",
        "board": {
          "title": "The printout test",
          "lines": [
            "Print at 100 percent, no fit to page",
            "Hold it at arm’s length, then across the room",
            "Check text size and the edges",
            "Look at colors beside your screen",
            "Mark every problem with a pen"
          ]
        }
      },
      {
        "say": "A screen hides problems that paper shows right away."
      },
      {
        "check": {
          "ask": "On the printout, your text near the edge was cut off by your home printer. What does it teach about the real print?",
          "replies": [
            "Keep text well inside the margins",
            "Make the text brighter",
            "Nothing; home printers differ"
          ],
          "right": 0,
          "why": "Printers cannot print to the very edge and cutters are not exact. Keeping text inside a safe margin avoids both problems."
        }
      },
      {
        "say": "Write a change list: the problems found, in order of importance. Fix the top ones, run the tests again and stop."
      },
      {
        "say": "Perfecting every detail is how projects never end."
      },
      {
        "lab": {
          "title": "A critique at the table",
          "at": 0,
          "intro": "Come to the demonstration table. Your poster is pinned up, and five people’s notes lie beside it.",
          "steps": [
            {
              "do": "Read the notes",
              "see": "Two people say the date is hard to find. One says the picture is great. One says “maybe more blue.” One says the headline is too small."
            },
            {
              "do": "Rank the problems",
              "ask": "Which note do you act on first?",
              "replies": [
                "The date, because several people missed it",
                "More blue, because one person asked",
                "The picture, because it was praised"
              ],
              "right": 0,
              "why": "The date is the thing viewers must get, and several people struggled with it. Fix what is common and important first."
            },
            {
              "do": "Make the date block bigger and darker",
              "see": "You enlarge the details block and give it more contrast against the background. The poster’s layout still holds together."
            },
            {
              "do": "Run the five-second test again",
              "ask": "After the change, two of three new testers can say the date. What does that tell you?",
              "replies": [
                "It improved; check the third and the headline",
                "It is perfect now",
                "The test is useless"
              ],
              "right": 0,
              "why": "Progress, not perfection. Look at why the third person still missed it, fix that, then stop."
            },
            {
              "do": "Save the new version",
              "see": "You save poster-v3 and a short note: what changed, why, and what was left alone on purpose."
            }
          ],
          "record": "In your own words: how did you decide what to change first, and what did you leave alone?",
          "after": "Tests with real people beat guesses every time."
        }
      },
      {
        "code": {
          "title": "Write your change list",
          "kind": "write",
          "prompt": "Write your own change list for your poster in four to six sentences. Name the problems found, put them in order of importance, and say how you will test the fix.",
          "starter": "I will fix some things.",
          "tests": [
            {
              "name": "Four to six sentences",
              "sentences": [
                4,
                6
              ]
            },
            {
              "name": "Names a problem found",
              "uses": "\\b(?:problem|too small|hard to|missed|unclear|faint|cut off|low contrast|confus\\w*)\\b",
              "flags": "i"
            },
            {
              "name": "Puts them in order",
              "uses": "\\b(?:first|second|then|next|last|finally)\\b",
              "flags": "i"
            },
            {
              "name": "Says how it will be tested",
              "uses": "\\b(?:test|ask|show|print|check)\\b",
              "flags": "i"
            },
            {
              "name": "Between 40 and 110 words",
              "words": [
                40,
                110
              ]
            }
          ],
          "hints": [
            "Name what testers missed or what failed a test.",
            "Put the problems in order with words like first and next, and say how you will test the fix."
          ],
          "solution": "First, three of five people missed the date, so I will make that block larger and darker. Next, the headline is too small in the thumbnail test, so I will enlarge it. Then the logo is faint in one color, so I will thicken its lines. After these changes I will show the poster for five seconds to three new people and print a copy at full size to check the edges.",
          "review": "Look for problems found by real tests, a sensible order and a plan to test again.",
          "after": "A written change list keeps you calm and finishing."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write the three tests you will run on your own poster and what each one is meant to catch.",
          "example": "Thumbnail: weak headline. One color: weak logo. Printout: edges and text size"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: test with real people, run your own small, one-color and printout checks, fix the biggest problems first and stop."
      }
    ],
    "recap": [
      "Ask testers questions with factual answers, such as what the poster is for and when it is, using a five-second test with several people.",
      "Fix what several people miss before what one person prefers, and write a change list in order of importance.",
      "Run the thumbnail, one-color and 100 percent printout tests on your own work.",
      "Fix the top problems, test again and stop; keep each version with a note on what changed."
    ],
    "words": [
      {
        "term": "five-second test",
        "means": "showing a design briefly and asking what people remember"
      },
      {
        "term": "critique",
        "means": "a structured discussion of what works and what to change"
      },
      {
        "term": "change list",
        "means": "a ranked list of fixes to make"
      },
      {
        "term": "grayscale",
        "means": "a version of an image with no color, only light and dark"
      },
      {
        "term": "printout test",
        "means": "printing at full size to check the design on paper"
      }
    ],
    "homework": {
      "deed": "Project step 3: test your poster with people and improve it",
      "how": "Use poster-v1. 1. Show it for five seconds to three or more people and ask: what is this for, what did you notice first, when and where is it? 2. Record the answers. 3. Run the thumbnail, black-and-white and one-color tests, and print it at 100 percent. 4. Write a change list in order of importance. 5. Make the top fixes, save poster-v2 and note what changed."
    }
  },
  {
    "id": "art203-16",
    "title": "Project: finish it, show it and use it",
    "minutes": 13,
    "goals": [
      "Export and package a finished project",
      "Describe your project for a portfolio, résumé and interview",
      "Choose what to learn next"
    ],
    "steps": [
      {
        "say": "Today you finish. A finished project has the right files, a way to show it, and words to describe it.",
        "board": {
          "title": "Project step 4: Finish and show",
          "lines": [
            "Export and package the final files",
            "Show it: a portfolio page or PDF",
            "Say it: résumé line and interview story",
            "Choose what to learn next"
          ]
        }
      },
      {
        "say": "Most students skip the last two, and that is a mistake."
      },
      {
        "say": "Export from your final version. The poster as a print-ready PDF at the right size and a web PNG. The logo as SVG, in color and in black.",
        "board": {
          "title": "Final files",
          "lines": [
            "Poster: print-ready PDF and a web PNG",
            "Logo: SVG in color and in black",
            "A readme: colors, fonts, where each file is used",
            "Master layered file kept in its own folder"
          ]
        }
      },
      {
        "say": "Run the preflight checklist from unit two one last time: size, bleed, color mode, fonts, names and every fact against your source."
      },
      {
        "say": "If your art program cannot save a PDF, place the full-size PNG on a same-size page in a free layout program. Then package the folder."
      },
      {
        "solve": {
          "title": "Pixels for your portfolio",
          "prompt": "Your portfolio page shows an image 800 units wide, and phones pack two pixels into each unit. How many pixels wide should the image file be to look sharp?",
          "answer": 1600,
          "tolerance": 1,
          "unit": "pixels",
          "hints": [
            "Pixels = display width × pixels per unit.",
            "800 × 2."
          ],
          "solution": "800 × 2 = 1,600 pixels. A high-density screen shows a smaller file as soft, and a much larger file only slows the page.",
          "after": "Sizing it right means it looks good and loads quickly."
        }
      },
      {
        "say": "Now show it. A portfolio is a small, easy collection of your best work. For one project, a page or a PDF that tells the story is enough to start.",
        "board": {
          "title": "A one-project case study",
          "lines": [
            "Title and one sentence: what and for whom",
            "The brief: the problem it solved",
            "Process: thumbnails, versions, a test",
            "Final work, shown in use on a mockup",
            "What you learned or would change"
          ]
        }
      },
      {
        "check": {
          "ask": "You are building a portfolio page for this project. Which is the best order?",
          "replies": [
            "Final image only, no words",
            "Problem, process, final work in use, what you learned",
            "A long essay and no pictures"
          ],
          "right": 1,
          "why": "People hiring want to see how you think, not only the end. A short story from problem to process to result shows both skill and judgment."
        }
      },
      {
        "say": "Show it in use: your poster on a wall, your logo on a bag. A mockup, a photo of the real printed poster, or your logo on a phone makes work feel real."
      },
      {
        "say": "Now the résumé. One line, specific and true: what you made, for whom, with what tools and what happened. Never invent numbers, only use real ones."
      },
      {
        "say": "A good bullet starts with a verb and says the result in plain words. If you have a real number, use it.",
        "board": {
          "title": "A résumé bullet",
          "lines": [
            "Start with a strong verb: designed, built, illustrated",
            "Say what, and for whom",
            "Name the tools: Krita, Inkscape",
            "Add a real result if there is one",
            "Never exaggerate or invent"
          ]
        }
      },
      {
        "say": "If you do not, say what was true and leave the number out."
      },
      {
        "check": {
          "ask": "Which résumé bullet is best, if the poster was real and 30 were printed?",
          "replies": [
            "Did art stuff for a club",
            "Designed a logo and poster in Inkscape for a chess club; 30 copies printed",
            "Made the club world famous"
          ],
          "right": 1,
          "why": "It starts with a verb, names the tools and the client, and gives a true detail. The vague one says nothing and the last one is not believable."
        }
      },
      {
        "say": "In an interview, tell the project as a one-minute story: the problem, what you tried, what testing showed, what you changed, and what is next."
      },
      {
        "say": "Practice it aloud. Start with the testing story: “Three of five people missed the date, so I made it bigger.” It proves that you listen and improve."
      },
      {
        "code": {
          "title": "Write your résumé bullet",
          "kind": "write",
          "prompt": "Write one résumé bullet for your project in one or two sentences. Start with a verb, name what you made and for whom, and name at least one tool. Use only true facts.",
          "starter": "Did a poster.",
          "tests": [
            {
              "name": "One or two sentences",
              "sentences": [
                1,
                2
              ]
            },
            {
              "name": "Starts with a verb",
              "uses": "^\\s*(?:Designed|Created|Built|Illustrated|Made|Produced|Developed|Drew)\\b"
            },
            {
              "name": "Names a tool",
              "uses": "\\b(?:Krita|Inkscape|Photoshop|Illustrator|Canva|Figma|Procreate|Affinity|GIMP|paper|pencil)\\b",
              "flags": "i"
            },
            {
              "name": "Says for whom",
              "uses": "\\bfor\\b",
              "flags": "i"
            },
            {
              "name": "Between 12 and 40 words",
              "words": [
                12,
                40
              ]
            }
          ],
          "hints": [
            "Start with a verb such as Designed, then name what you made.",
            "Add the tool and who it was for."
          ],
          "solution": "Designed a logo, illustration and poster in Inkscape and Krita for a neighborhood chess club, and tested the layout with five people before printing.",
          "review": "Look for a strong verb, a specific subject, a tool and no invented numbers.",
          "after": "One true, specific line beats a paragraph of vague ones."
        }
      },
      {
        "note": {
          "prompt": "In your own words: write what you will learn or make next, and one step you will take this week.",
          "example": "Next: a second project, a typography course, a portfolio site; this week…"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "So today in one line: export it, package it, show it with its story, and say it in one true line. Then make the next one."
      }
    ],
    "recap": [
      "Export from your final version, run the preflight checklist and package the folder with a readme.",
      "A one-project case study shows the problem, the process, the final work in use and what you learned.",
      "A résumé bullet starts with a verb, names the work, the client and the tools, and uses only true facts.",
      "In an interview, tell the project as a story, including what testing taught you and what you changed."
    ],
    "words": [
      {
        "term": "portfolio",
        "means": "a collection of your best work for others to see"
      },
      {
        "term": "case study",
        "means": "a short story of a project from problem to result"
      },
      {
        "term": "mockup",
        "means": "a picture of a design in use on a real object"
      },
      {
        "term": "résumé bullet",
        "means": "one line describing something you did, with a verb and a result"
      },
      {
        "term": "package",
        "means": "gather final files into a tidy folder with a readme"
      }
    ],
    "homework": {
      "deed": "Project step 4: package, show and describe your finished project",
      "how": "Use your final version. 1. Export the poster as a PDF and PNG and the logo as SVG. 2. Run the preflight checklist and put the files in one folder with a readme. 3. Make a one-page case study (PDF or web page): problem, process, final work in use, what you learned. 4. Write one true résumé bullet and a one-minute spoken story, and say it aloud twice. 5. Send the case study to one person and ask what they remember.",
      "link": "https://krita.org"
    }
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
  {
    "ask": "You finish a mug illustration and cannot see any errors, but suspect some are hidden. Which single check is most likely to reveal them?",
    "replies": [
      "Flip the canvas horizontally and look again",
      "Add one more highlight layer",
      "Raise the opacity of the line art",
      "Export it as a smaller JPEG"
    ],
    "right": 0,
    "why": "Your eye adapts to a drawing and misses crooked shapes. A flipped canvas shows it as a stranger would, so errors in proportion jump out."
  },
  {
    "ask": "An icon is drawn on a 24 unit grid with a 2 unit stroke and shown at 12 pixels. How wide is the stroke, in pixels?",
    "replies": [
      "2",
      "0.5",
      "4",
      "1"
    ],
    "right": 3,
    "why": "The scale is 12 ÷ 24 = 0.5, so the stroke is 2 × 0.5 = 1 pixel. Always check the smallest size an icon will be shown."
  },
  {
    "ask": "A character is 6 heads tall on the front view. On the side view her head is the same size but she is only 5 heads tall. What went wrong?",
    "replies": [
      "Side views are always shorter",
      "She was drawn without shared guide lines, so the proportions drifted",
      "The eyes are the wrong color",
      "Nothing; the figure is fine"
    ],
    "right": 1,
    "why": "Guide lines carried across the views keep height and landmarks the same. Without them, each drawing slowly becomes a different character."
  },
  {
    "ask": "A banner is shown 500 units wide on a page. Phones that pack three pixels into each unit are common. How wide should the file be to look sharp on them?",
    "replies": [
      "500 pixels",
      "1,000 pixels",
      "1,500 pixels",
      "3,000 pixels"
    ],
    "right": 2,
    "why": "Pixels needed = display width × pixels per unit = 500 × 3 = 1,500. Smaller files look soft on high-density screens."
  },
  {
    "ask": "A new client says, “Just make it feel friendly.” What is the best next step?",
    "replies": [
      "Pick your favorite style and send one logo",
      "Ask about audience, where it will be used and examples they like or dislike",
      "Send ten different logos at once",
      "Wait for them to give more details on their own"
    ],
    "right": 1,
    "why": "“Friendly” is a feeling, not instructions. Questions about audience, use and examples turn it into choices you can design and the client can judge."
  },
  {
    "ask": "You estimate 10 hours at $50 an hour, plus a $30 font license. What is the quote?",
    "replies": [
      "$500",
      "$530",
      "$80",
      "$550"
    ],
    "right": 1,
    "why": "The design fee is 10 × 50 = $500, and the license is $30, so the total is $530. Showing the parts makes a quote easy to trust."
  },
  {
    "ask": "A proof of your flyer shows a wrong phone digit. When is the cheapest time to fix it?",
    "replies": [
      "After the flyers are delivered",
      "After the client complains",
      "When the shop starts printing",
      "Before you approve the proof"
    ],
    "right": 3,
    "why": "Approving a proof says “print this.” Fixing a mistake before approval costs minutes, while after printing it may mean paying for a new run."
  },
  {
    "ask": "In the U.S., who usually owns the copyright in a logo if nothing was written about rights?",
    "replies": [
      "The client",
      "The designer, unless rights are transferred in writing or it is work for hire",
      "The print shop",
      "Whoever pays first"
    ],
    "right": 1,
    "why": "By default the creator owns the work. A written agreement is how a client gets ownership or a license, so rights should be agreed in writing."
  },
  {
    "ask": "You tested a poster on five people and four could not find the date. What do you do first?",
    "replies": [
      "Make the date block larger and higher in contrast, then test again",
      "Change the colors of the whole poster",
      "Ignore it; people are just in a hurry",
      "Add three more paragraphs of text"
    ],
    "right": 0,
    "why": "Four of five is 80 percent, a clear sign the date is hard to see. Fix what many people miss first, then run the test again."
  },
  {
    "ask": "Which résumé bullet for a school poster project is best?",
    "replies": [
      "Did some design work",
      "Designed and illustrated a poster in Krita for a school club and tested it with five students before printing",
      "Created the best poster ever made",
      "Worked with art programs"
    ],
    "right": 1,
    "why": "It starts with a verb and names the work, the client, the tool and the testing. The others are vague or not believable."
  },
];
