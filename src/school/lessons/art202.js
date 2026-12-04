// ART 202 — Sculpture & Ceramics. Professor Nilufar Barzegar, the Art Studio (the Great Theater,
// Highstrand Commons). Armatures and building up form, hand-building (pinch, coil, slab), throwing
// on the wheel and trimming, and glazes, firing and the kiln. Its stations: 0 the demonstration
// table (the wire armature and clay, the coil pot, the potter’s wheel wheeled up beside it), 1 the
// model’s stand (not used here), 2 the kiln (Lena, the kiln technician: loading, cones, unloading).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'art202-1',
    title: 'Armatures, clay and building up form',
    minutes: 13,
    goals: [
      'Tell modeling from carving, and name the main kinds of clay',
      'Build a form over an armature, from big masses to small details',
      'Join clay with score and slip, and plan for shrinkage',
    ],
    steps: [
      {
        say: 'Welcome to the other half of the studio. Drawing makes the world flat. Today you make it solid, and a solid thing has to be right from every side.',
        board: {
          title: 'ART 202 · Lesson 1: Armatures and clay',
          lines: [
            'Modeling builds up; carving takes away',
            'Kinds of clay',
            'The armature: a skeleton for the form',
            'Joining clay, hollow walls and shrinkage',
          ],
        },
      },
      { say: 'Sculptors mostly work in two ways. Additive means building up with clay or wax. Subtractive means carving away, as with marble, wood or stone.' },
      {
        check: {
          ask: 'A sculptor starts with a block of marble and chips away until a figure appears. What kind of sculpture is that?',
          replies: ['Subtractive: material is taken away', 'Additive: material is built up', 'Casting: material is poured in'],
          right: 0,
          why: 'Carving removes material from a block, so it is subtractive. Modeling in clay adds material, so it is additive. Casting pours liquid metal or plaster into a mold.',
        },
      },
      {
        say: 'Clay is the friendliest additive material, because you can change your mind. Not all clay fires in a kiln, though.',
        board: {
          title: 'Kinds of clay',
          lines: [
            'Earthenware: fires at lower heat; porous, often red-brown',
            'Stoneware: fires hotter; dense and strong, gray to brown',
            'Porcelain: white, fine, fired hot; can be thin and bright',
            'Oil-based clay (plasticine): never dries, never fires',
            'Air-dry clay: hardens in the air, not kiln-hard',
          ],
        },
      },
      { say: 'Oil-based clay is what sculptors use for studies, because it never dries out. Water-based clay is what potters fire. Today we work with both.' },
      {
        say: 'A big form made of soft material needs a skeleton. That is an armature: wire, pipe or wood that holds the shape up while you build.',
        board: {
          title: 'The armature',
          lines: [
            'Twist aluminum armature wire into spine, legs and arms',
            'Fix the feet to a base so the figure stands',
            'Pose it first; change the pose now, not later',
            'Pack the first mass on: chest, hips, head as simple lumps',
            'Water clay shrinks and cracks on a fixed wire',
          ],
        },
      },
      { say: 'That last line matters. Water-based clay shrinks as it dries. Clay wrapped round a rigid wire has nowhere to go, and it cracks.' },
      {
        check: {
          ask: 'You model a figure in water-based clay on a rigid wire armature and leave it to dry. What often happens?',
          replies: [
            'The wire rusts and stains the clay',
            'The wire melts as the clay dries',
            'The clay shrinks onto the wire and cracks',
          ],
          right: 2,
          why: 'Clay shrinks as it dries, and the wire does not. The clay is held and splits. That is why fired clay figures are hollowed and the armature taken out, or why a sculptor uses a clay that never dries.',
        },
      },
      {
        say: 'How do you build up a form? The way you drew it in Drawing I: big to small. Masses first, then planes, then details.',
        board: {
          title: 'Building up form',
          lines: [
            'First: the big masses (head, chest, hips) as simple lumps',
            'Next: planes, where the form turns',
            'Last: details, such as eyes and fingers',
            'Turn it round: check front, side, back, top',
            'Squint: a form must read as a clean silhouette',
          ],
        },
      },
      { say: 'Sculpture has no front. The viewer walks round it. Turn your work every few minutes: what looks good from the front can be flat from the side.' },
      {
        say: 'Now the potter’s basic joint. To join two pieces of water clay you score and slip. Without it, joins open as the clay dries.',
        board: {
          title: 'Score and slip',
          lines: [
            'Score: scratch both surfaces in a crosshatch',
            'Slip: clay thinned with water, brushed on as glue',
            'Press the two pieces together and work the seam in',
            'Wedge new clay first: no air bubbles',
          ],
        },
      },
      { say: 'Wedging is kneading the clay like dough to remove air pockets and even out the moisture. Air trapped in clay can burst in the kiln.' },
      {
        lab: {
          title: 'Armature, masses and a joint',
          at: 0,
          intro: 'Come to the demonstration table. Wire, a wooden base, and oil-based and water-based clay are laid out. Let’s build a little figure.',
          steps: [
            {
              do: 'Twist the wire into a standing figure',
              see: 'You twist two lengths into a spine with legs and arms, and fix the feet to the base. It looks like a stick figure, which is right. Its pose is decided here.',
            },
            {
              do: 'Pack on chest, hips and head as lumps',
              see: 'The clay goes on in big, rough lumps. The figure looks like a snowman, and that is what a first stage should look like: nothing is detailed yet.',
            },
            {
              do: 'Turn the base a quarter turn',
              ask: 'From the side, the figure looks flat and thin. What is the most likely cause?',
              replies: [
                'You only worked from the front',
                'The clay is too wet',
                'The wire is too thin',
              ],
              right: 0,
              why: 'A sculpture is seen from all sides. If you only build from the front, the depth is missing. Turn the piece every few minutes and keep all sides moving together.',
            },
            {
              do: 'Score two lumps of water clay and join them with slip',
              ask: 'Why not just press two smooth surfaces together?',
              replies: [
                'Smooth joins can crack apart as the clay dries and shrinks',
                'Smooth joins stick better',
                'Scoring is just for decoration',
              ],
              right: 0,
              why: 'Scratching gives the slip something to grip, and the slip carries wet clay into both sides. A smooth press-together looks joined and then splits in the drying.',
            },
            {
              do: 'Slice a fist-sized solid clay ball in half',
              ask: 'A solid ball like this is headed for the kiln. What should you do first?',
              replies: [
                'Hollow it and rejoin it, leaving thin even walls',
                'Fire it as it is',
                'Wrap it in foil',
              ],
              right: 0,
              why: 'Thick clay dries unevenly and traps moisture, and it can burst in the kiln. Pieces are hollowed to walls of roughly half an inch to an inch, with a small vent hole.',
            },
          ],
          record: 'In your own words: why did we start with big lumps, and why did we keep turning the figure?',
          after: 'A clean silhouette from every side, built from masses first. That is how sculptors have started for thousands of years.',
        },
      },
      {
        say: 'One fact will save you heartbreak. Clay shrinks as it dries and fires, about ten percent in all. A vase shaped 10 inches tall fires to about 9.',
        board: {
          title: 'Shrinkage',
          lines: [
            'Total shrinkage: about 10 percent from wet clay to fired',
            'Fired size = wet size × 0.90',
            'Wet vase 10 in tall: 10 × 0.90 = 9 in fired',
            'To hit a fired size: wet size = fired size ÷ 0.90',
            'Clay bodies differ: check the clay’s label',
          ],
        },
      },
      {
        solve: {
          title: 'How tall to make the mug',
          prompt: 'You want a mug that is 4 inches tall after firing. Your clay shrinks about 10 percent from wet to fired. How tall should you make it, in inches?',
          answer: 4.44,
          tolerance: 0.02,
          unit: 'inches',
          hints: [
            'Fired size is 90 percent of the wet size, so wet × 0.90 = 4.',
            'Divide: 4 ÷ 0.90.',
          ],
          solution: 'Fired size = wet size × 0.90, so wet size = fired size ÷ 0.90. 4 ÷ 0.90 = 4.44 inches. Do not add 10 percent to 4 (4.4): that mug would fire to only 3.96 inches.',
          after: 'A potter plans every lid and every mug in wet inches. Hold on to that 0.90.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the steps for building a small animal on an armature, from first to last.',
          example: 'Twist the wire to the pose. Pack on big masses. Turn it and check every side. Refine planes. Add details last.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: build big masses on a good armature, turn it constantly, join clay with score and slip, and plan for shrinkage.' },
    ],
    recap: [
      'Modeling adds material; carving takes it away. Water clay is for firing; oil-based and air-dry clays are not.',
      'An armature holds a form up, but water clay shrinks and cracks on a fixed wire, so fired work is hollowed.',
      'Build masses first, then planes, then details, and turn the piece so every side works.',
      'Join with score and slip, wedge to remove air, and remember clay shrinks about 10 percent: wet size = fired size ÷ 0.90.',
    ],
    words: [
      { term: 'additive', means: 'building a sculpture by adding material, such as modeling clay' },
      { term: 'subtractive', means: 'making a sculpture by taking material away, such as carving' },
      { term: 'armature', means: 'a skeleton of wire, pipe or wood that holds up a sculpture' },
      { term: 'wedging', means: 'kneading clay to remove air pockets and even out moisture' },
      { term: 'slip', means: 'clay thinned with water, used as glue' },
      { term: 'score', means: 'scratching clay surfaces so that they will join' },
      { term: 'shrinkage', means: 'the loss of size as clay dries and fires, about 10 percent' },
    ],
    homework: {
      deed: 'Build a 4-inch animal on a wire armature',
      how: 'Get aluminum armature wire (or soft craft wire) and any modeling clay: oil-based clay or air-dry clay both work. Twist a small armature, fix it to a scrap of wood, and pack on big masses first. Turn it after every few minutes and look from four sides. Photograph the front and the side and write one line on what you would fix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'art202-2',
    title: 'Hand-building pots: coil, slab and pinch',
    minutes: 13,
    goals: [
      'Make a pinch pot, a coil pot and a slab box in the right order',
      'Name the stages of clay and the work done at each',
      'Dry work evenly so it does not warp or crack',
    ],
    steps: [
      {
        say: 'Before the wheel there were hands. Hand-made pots are at least twenty thousand years old. Today you make three kinds, and the clay teaches the rest.',
        board: {
          title: 'ART 202 · Lesson 2: Hand-building',
          lines: [
            'Pinch, coil and slab',
            'The stages of clay: wet to bone dry',
            'Handles, joins and drying evenly',
            'Why a good potter is patient',
          ],
        },
      },
      {
        say: 'Three methods. They are not rivals. Each has a shape it makes best.',
        board: {
          title: 'Three ways',
          lines: [
            'Pinch: a ball of clay opened with the thumb; small bowls',
            'Coil: ropes of clay stacked and blended; tall or round forms',
            'Slab: rolled sheets cut and joined; boxes, tiles, flat things',
            'Combine them: a slab base with a coil wall',
          ],
        },
      },
      { say: 'A pinch pot starts as a ball in your palm. Press your thumb in, leaving a floor about a quarter inch thick, then pinch the wall evenly as you turn it.' },
      { say: 'Coils are ropes rolled under your palm, from the middle out, kept one width. Stack them, score and slip each, and blend the seams inside and out.' },
      {
        say: 'Slabs are rolled flat between two wooden guide strips, so the sheet is the same thickness everywhere.',
        board: {
          title: 'Building with slabs',
          lines: [
            'Roll between guide strips, about 1/4 to 3/8 inch thick',
            'Let the slab stiffen a bit so walls will stand',
            'Cut the shapes with a template and a knife',
            'Bevel the edges that meet, then score and slip them',
            'Press together and add a thin coil to the inside seam',
          ],
        },
      },
      { say: 'Whatever the method, aim for even walls, about a quarter to a half inch thick. Thick spots dry slowly and crack, and thin spots slump or break.' },
      { say: 'A rib, a flat tool of wood or rubber, smooths the wall and tightens the clay. A damp sponge softens the rim. Smooth work glazes better.' },
      {
        check: {
          ask: 'You want to make a square box with sharp corners. Which method fits best?',
          replies: ['Pinch, from one ball', 'Coil, stacked in a ring', 'Slab, cut and joined'],
          right: 2,
          why: 'Flat sheets with straight edges make flat sides and sharp corners easily. Pinch and coil build curves; making a clean corner from either would be a long job.',
        },
      },
      {
        say: 'Clay changes character as it dries, and a potter works by the stage it is in. Learn these five.',
        board: {
          title: 'The stages of clay',
          lines: [
            'Plastic: soft and bendable; for forming',
            'Leather-hard: firm but cool and carvable; join and trim now',
            'Bone dry: pale, light, no longer cool; ready for the kiln',
            'Bisque: first-fired; hard but still porous',
            'Glaze-fired: finished, glassy, waterproof',
          ],
        },
      },
      { say: 'Here is a potter’s test for bone dry. Hold a piece against your cheek. If it feels cool, it still holds water, because evaporation chills the surface.' },
      { say: 'Handles go on at leather-hard, with body and handle equally damp. A wet handle on a dry body shrinks more than the body and tears away.' },
      { say: 'Dry work slowly and evenly. Thin parts such as rims and handles dry first, so cover those with plastic. Uneven drying warps and cracks pots.' },
      {
        check: {
          ask: 'The rim and handle of your mug feel dry, but the body is still damp. What do you do?',
          replies: [
            'Cover the rim and handle in plastic so the body can catch up',
            'Put it near a heater to speed it up',
            'Leave it uncovered in a draft',
          ],
          right: 0,
          why: 'Cover what dries first, and the whole piece dries at the same pace. Heat and drafts speed up the uneven drying that warps and cracks pots.',
        },
      },
      {
        lab: {
          title: 'Building a small coil pot',
          at: 0,
          intro: 'Come to the demonstration table. There is a board, a bowl of slip and a pile of damp clay. Let’s build a small coil pot.',
          steps: [
            {
              do: 'Roll a coil, working from the center out',
              see: 'The rope starts thick in the middle and evens out as you roll with spread fingers. It ends up the width of a pencil. It cracks if you roll it too dry.',
            },
            {
              do: 'Score and slip the base, then press on the first coil',
              see: 'You scratch the edge of the flat clay base, brush on slip and lay the coil on its edge. The first ring closes with a bevel so there is no hump.',
            },
            {
              do: 'Blend the coils together inside the wall',
              ask: 'Why blend the coils together rather than leave the lines?',
              replies: [
                'Unblended seams can crack open as the pot dries',
                'Blended coils make the pot heavier',
                'Coils never need blending',
              ],
              right: 0,
              why: 'The joint between coils is where the pot is weakest. Dragging clay across it turns many pieces into one wall. Visible coils on the outside are fine if the inside is well joined.',
            },
            {
              do: 'Let the pot stiffen overnight',
              see: 'You cover it loosely for the first hours, then let the air at it. By the next day it is firm and no longer slumps. It is leather-hard now. A fingernail leaves a clean mark instead of sinking in.',
            },
            {
              do: 'Hold the dried pot to your cheek',
              ask: 'It is a week later. The pot feels cool against your cheek. Is it bone dry?',
              replies: [
                'No: cool means water is still evaporating from it',
                'Yes: cool clay is dry clay',
                'Only if it is still gray',
              ],
              right: 0,
              why: 'Evaporation cools the surface, so a cool pot still holds water. Bone dry clay feels the same temperature as the room and is paler. Wait until it feels neutral.',
            },
          ],
          record: 'In your own words: how does a coil pot go from a pile of clay to a firm wall, and what is the test for bone dry?',
          after: 'Patient, even, and covered while you wait. That is the whole secret of hand-building.',
        },
      },
      {
        solve: {
          title: 'Which stage?',
          prompt: 'A mug’s body is firm and holds its shape. A knife or a fingernail cuts it cleanly, and it is still cool and a little damp. You want to attach a handle. What stage is the clay in?',
          answer: 'leather-hard',
          accept: ['leatherhard', 'leather hard'],
          hints: [
            'It is no longer soft and bendable (plastic), and not yet pale and dry.',
            'The stage name is two words joined by a hyphen, and it is the same stage you trim in.',
          ],
          solution: 'Soft clay is plastic. Fully dry clay is bone dry. Firm, cool, cuttable clay, the right stage for handles, trimming and carving, is leather-hard.',
          after: 'Most hand-building mistakes are simply a right job at the wrong stage.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe how you would make a mug by hand, and which method you would use for the body and the handle.',
          example: 'A pinch or coil body, a pulled or rolled handle added at leather-hard with score and slip, then slow even drying under plastic.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: pick the method that suits the form, work at the right stage, and let it dry evenly and slowly.' },
    ],
    recap: [
      'Pinch makes small bowls, coil makes tall or round forms, slab makes boxes and flat things, and they can combine.',
      'Always score and slip joins, and blend coil seams so the wall is one piece.',
      'Clay goes plastic, leather-hard, bone dry, bisque, then glaze-fired. Join and trim at leather-hard.',
      'Bone dry clay is no longer cool against your cheek. Dry slowly, and cover thin parts that dry first.',
    ],
    words: [
      { term: 'pinch pot', means: 'a pot made by pressing a thumb into a ball of clay and pinching the wall' },
      { term: 'coil', means: 'a rope of clay rolled by hand and stacked to build a wall' },
      { term: 'slab', means: 'a flat sheet of clay rolled to an even thickness' },
      { term: 'leather-hard', means: 'clay firm enough to hold its shape but still damp enough to join and carve' },
      { term: 'bone dry', means: 'clay with no water left, pale and ready to fire' },
      { term: 'bisque', means: 'clay fired once at low heat; hard but porous, before glazing' },
    ],
    homework: {
      deed: 'Make a pinch pot and a coil pot',
      how: 'Use air-dry clay or any ceramic clay you can get. Make a small pinch pot with walls of even thickness. Then build a coil pot with three or more rings, scoring, slipping and blending each one. Cover them loosely with plastic for a day, then let them dry. Note which one has the more even walls and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'art202-3',
    title: 'Throwing on the wheel and trimming',
    minutes: 13,
    goals: [
      'Say the order of throwing: wedge, center, open, pull, shape, cut off',
      'Trim a thrown pot at the leather-hard stage',
      'Explain the usual causes of a wobbling, collapsed or cracked pot',
    ],
    steps: [
      {
        say: 'Today you meet the wheel, the potter’s most famous tool. Throwing looks like magic. It is not. It is a strict order of steps and a lot of practice.',
        board: {
          title: 'ART 202 · Lesson 3: The wheel',
          lines: [
            'Wedge, center, open, pull, shape, cut off',
            'Centering is the hard part',
            'Trimming at leather-hard',
            'What goes wrong, and why',
          ],
        },
      },
      { say: 'Step one is wedging, as you learned in lesson 1. A ball of clay with an air pocket will wobble and sometimes tear on the wheel. Weigh your balls, too.' },
      { say: 'A mug is usually thrown from a ball of about one to one and a quarter pounds. A bowl takes more. Weighing means every mug in a set is the same size.' },
      {
        say: 'Centering is the step every beginner fights. The clay has to sit exactly on the middle of the wheel head, so that it spins without wobble.',
        board: {
          title: 'Centering',
          lines: [
            'Slap the ball on the center of the wheel head',
            'Wet your hands; run the wheel fast',
            'Brace your elbows against your body or legs',
            'Press the clay up into a cone, then down into a dome',
            'Centered = it feels still under your hands',
          ],
        },
      },
      { say: 'The power comes from your braced arms, not your hands. Lock your elbows against your thighs so that the clay cannot push you around.' },
      {
        check: {
          ask: 'How do you know the clay is centered?',
          replies: [
            'It feels still under your hands, with no wobble as it spins',
            'It looks like a perfect cone',
            'The wheel is running at its top speed',
          ],
          right: 0,
          why: 'Centered clay turns in the middle of the wheel, so your braced hands feel nothing moving. A shape or a speed does not tell you that. Feel, not sight, is the test.',
        },
      },
      {
        say: 'Once it is centered, you open it, pull the walls up and shape them. Each step is slower and more careful than the one before.',
        board: {
          title: 'Opening and pulling',
          lines: [
            'Open: press down with your thumb, leaving a floor about 1/2 inch',
            'Widen the floor; press it flat to compress the base',
            'Pull: one hand inside, one outside, and lift in one slow motion',
            'Slow the wheel as the walls get thinner',
            'Use only a little water; puddles weaken the wall',
          ],
        },
      },
      { say: 'Two or three pulls is typical. Each one thins and raises the wall a little. Then you shape it: push from inside for a belly, and tuck in for a neck.' },
      {
        check: {
          ask: 'Halfway up, your cylinder suddenly slumps and collapses. The walls were thin and slick with puddled water. What is the likeliest cause?',
          replies: [
            'The wheel was spinning too slowly',
            'There was too much water and the walls were too thin',
            'The clay was bone dry',
          ],
          right: 1,
          why: 'Water turns clay to slip and the wall loses strength. Thin walls cannot hold their own weight. Use little water, slow the wheel as you thin, and stop pulling before the wall is too thin.',
        },
      },
      { say: 'To cut the pot off, run a wire under it, with the wheel turning slowly and the wire pulled tight. Then slide it off on a board to dry.' },
      {
        say: 'Throwing leaves the pot with a thick, rough base. Trimming fixes that. You trim at leather-hard, when the clay is firm but not brittle.',
        board: {
          title: 'Trimming',
          lines: [
            'Wait for leather-hard: firm, cool, still cuttable',
            'Turn the pot upside down, centered on the wheel',
            'Hold it with a few clay lumps or a chuck',
            'Cut away the excess clay at the bottom',
            'Carve a foot ring so it stands steady and looks light',
          ],
        },
      },
      { say: 'The foot ring is the small ridge a pot stands on. It lifts the glazed pot off the table, gives the bottom a clean line and keeps it from rocking.' },
      {
        say: 'A safety word every studio repeats. Dried clay dust contains fine silica and is hard on your lungs. So we wipe with a wet sponge and never sweep dry.',
        board: {
          title: 'Wheel-room habits',
          lines: [
            'Wet-wipe surfaces; never dry-sweep clay dust',
            'Remove rings; keep sleeves short and hair tied back',
            'Slow the wheel before you take your hands away',
            'Cover unfinished pots so they dry evenly',
          ],
        },
      },
      {
        lab: {
          title: 'Throwing a small cylinder',
          at: 0,
          intro: 'Come to the demonstration table. The potter’s wheel has been rolled up beside it. A wedged ball sits ready, and a bucket of water.',
          steps: [
            {
              do: 'Slap the clay on the wheel head and wet your hands',
              see: 'The ball lands slightly off center and wobbles as the wheel turns. Your wet hands touch it and you feel it bump against them each turn.',
            },
            {
              do: 'Cone the clay up and press it down',
              ask: 'The clay is moving in your hands. How do you know when it is centered?',
              replies: [
                'It feels still under your braced hands as it spins',
                'It is exactly the same height all around',
                'It looks like a cone',
              ],
              right: 0,
              why: 'A centered lump spins on the wheel’s axis, so your steady hands feel no bump. Looks can mislead; feel is the test.',
            },
            {
              do: 'Open the clay with your thumb',
              ask: 'You push your thumb all the way down to the wheel head. What do you get?',
              replies: [
                'No floor: the pot has no base and will be weak or leak',
                'A stronger pot',
                'Nothing different',
              ],
              right: 0,
              why: 'A floor of about half an inch gives the pot a base. If you open to the wheel head, the pot has no bottom, or one so thin that it cracks in drying or firing.',
            },
            {
              do: 'Pull the wall up with a finger inside and a knuckle outside',
              see: 'You lift in one slow, steady motion, and the wheel runs slower than for centering. The wall rises and thins. Rushing makes it spiral and wobble.',
            },
            {
              do: 'Cut it off with the wire and set it aside',
              ask: 'A day later the cylinder is firm and cool. You want to trim the foot. When is the time?',
              replies: [
                'Now, at leather-hard',
                'While it is still wet',
                'After it has been fired',
              ],
              right: 0,
              why: 'Leather-hard clay holds its shape and cuts cleanly. Wet clay would squash. Fired clay is too hard to trim with these tools.',
            },
          ],
          record: 'In your own words: what are the six steps of throwing, and which one do you expect to be hardest?',
          after: 'Many people need weeks to center reliably. Everyone starts on the same wobble.',
        },
      },
      {
        say: 'Potters plan clay like cooks plan flour. A common box holds 25 pounds. Four mugs at 1.25 pounds each take 5 pounds, so a box makes 20 mugs.',
      },
      {
        solve: {
          title: 'How much clay is left?',
          prompt: 'From a 25-pound box of clay you throw 4 mugs of 1.25 pounds each and 4 bowls of 2 pounds each. How many pounds of clay are left in the box?',
          answer: 12,
          unit: 'pounds',
          hints: [
            'The mugs use 4 × 1.25 pounds. The bowls use 4 × 2 pounds.',
            'Add them: 5 + 8 = 13 pounds used. Subtract from 25.',
          ],
          solution: 'Mugs: 4 × 1.25 = 5 lb. Bowls: 4 × 2 = 8 lb. Used: 13 lb. Left: 25 − 13 = 12 lb. (In practice, trimmings are recycled, so even more is saved.)',
          after: 'Potters recycle every scrap. Trimmings go in a bucket, dry out, and get wedged back to life.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we trim a pot at leather-hard, and what is the foot ring for?',
          look: ['leather-hard', 'foot', 'base', 'stands'],
          model: 'At leather-hard the clay is firm enough to hold its shape but soft enough to cut cleanly. Trimming removes the thick, rough base. The foot ring lets the pot stand steady, lifts the glazed base off the table and gives the form a clean line.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: wedge, center first, open with a floor, pull slowly with little water, and trim at leather-hard.' },
    ],
    recap: [
      'Throwing goes wedge, center, open, pull, shape, cut off, then trim at leather-hard.',
      'Centered clay feels still under your braced hands. Keep water to a minimum so the wall keeps its strength.',
      'Leave a floor of about half an inch when opening; compress the base so it does not crack.',
      'Wet-wipe clay dust, never sweep it dry, and plan your clay by weight.',
    ],
    words: [
      { term: 'centering', means: 'pressing clay until it spins in the exact middle of the wheel head' },
      { term: 'pulling', means: 'lifting and thinning a wall with a hand inside and a hand outside' },
      { term: 'throwing', means: 'making a pot on the spinning potter’s wheel' },
      { term: 'trimming', means: 'cutting away excess clay from a leather-hard pot, usually at the foot' },
      { term: 'foot ring', means: 'the small ridge on the base of a pot that it stands on' },
      { term: 'wheel head', means: 'the flat disk of the potter’s wheel that holds the clay' },
    ],
    homework: {
      deed: 'Watch a potter throw and write the six steps',
      how: 'Find a video of a potter throwing a cylinder (a 10-minute video on throwing basics is enough; search for “beginner throwing a cylinder”). As you watch, write the six steps of throwing in order. Note when the potter slows the wheel, and when the potter uses the least water, and say why. If a studio near you offers a drop-in class, write down its price.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'art202-4',
    title: 'Glazes, firing and the kiln',
    minutes: 13,
    goals: [
      'Say why clay must be bone dry, and what happens in a bisque and a glaze firing',
      'Say what a glaze is made of and apply one to a bisque pot',
      'Load, fire and unload a kiln safely',
    ],
    steps: [
      {
        say: 'Today is the kiln. Lena runs it, and she is the person you must listen to. Today you learn what happens to your pots when the door closes.',
        board: {
          title: 'ART 202 · Lesson 4: Glazes and the kiln',
          lines: [
            'Bone dry first; then a bisque firing',
            'What a glaze is made of',
            'Applying glaze; loading the kiln',
            'Cones, cooling and safety',
          ],
        },
      },
      {
        say: 'Pots are fired twice. The first firing is the bisque. The second, after you glaze them, makes the glassy finish.',
        board: {
          title: 'Two firings',
          lines: [
            'Bisque: about 1,830 to 1,945°F; hard but porous',
            'Glaze firing: about 1,800 to 2,350°F; the glaze melts to glass',
            'Clay must be bone dry before either firing',
            'Heat rises slowly at first, over many hours',
          ],
        },
      },
      { say: 'Why bone dry? Water turns to steam at 212 degrees Fahrenheit, and steam expands. Trapped water or an air pocket has nowhere to go, and the pot bursts.' },
      { say: 'Slow heating matters too. Clay contains quartz that changes size near 1,060 degrees. Rush through that, and pots crack. So the kiln climbs gradually.' },
      {
        check: {
          ask: 'A pot feels cool and a little heavy when you hold it to your cheek. It goes in the bisque firing anyway. What is the risk?',
          replies: [
            'Nothing: the kiln dries everything first',
            'Trapped water turns to steam and can burst the pot',
            'The clay will stay soft',
          ],
          right: 1,
          why: 'A cool pot still holds water. Heated, it becomes steam, expands and can shatter the pot, and a burst pot can damage others on the shelf. Always fire bone dry.',
        },
      },
      {
        say: 'After the bisque comes glaze. A glaze is a thin coat of glass fused onto the pot. Its recipe has three main parts, plus color.',
        board: {
          title: 'What a glaze is',
          lines: [
            'Silica: the glass-former, like sand',
            'Flux: lowers the melting point so it flows in the kiln',
            'Alumina: stiffens it so it stays on and does not run',
            'Metal oxides add color: iron, cobalt, copper',
            'Fired result can look nothing like the raw glaze',
          ],
        },
      },
      { say: 'Raw glaze is usually dull and chalky, and its color can differ from the fired result. So potters fire test tiles before trusting a color.' },
      {
        say: 'You can apply glaze several ways: dip, pour, brush or spray. Thickness matters. Too thin looks pale and dry. Too thick runs, cracks or peels.',
        board: {
          title: 'Applying glaze',
          lines: [
            'Dip: about three seconds in a stirred bucket',
            'Brush: two or three even coats, drying between',
            'Wipe the foot completely clean, or use wax resist',
            'Glaze on the foot will weld the pot to the shelf',
          ],
        },
      },
      {
        check: {
          ask: 'You glazed a bowl all over, including the foot ring. What happens in the kiln?',
          replies: [
            'The pot stays safe: glaze never melts onto the shelf',
            'The foot glaze melts and fuses the bowl to the kiln shelf',
            'The bowl turns black',
          ],
          right: 1,
          why: 'Glaze becomes liquid glass at peak heat. On the foot, it fuses the pot to the shelf, ruining both. Always wipe the foot clean.',
        },
      },
      { say: 'Lena loads the kiln with space around every pot, so the heat reaches each one evenly. Pots that touch can fuse together when the glaze melts.' },
      {
        say: 'How do you know a firing is done? Cones. A cone is a small clay pyramid that bends at a set amount of heat over time. Potters trust cones.',
        board: {
          title: 'Cones',
          lines: [
            'Cone 06: about 1,830°F (low-fire bisque and glaze)',
            'Cone 6: about 2,230°F (common mid-range glaze)',
            'Cone 10: about 2,350°F (high-fire stoneware)',
            'Exact temperatures shift with how fast the kiln climbs',
          ],
        },
      },
      { say: 'Then the hardest part: waiting. Never open a hot kiln. Cold air can crack glaze and pots, and hot air can burn you. Cooling takes a day or two.' },
      {
        say: 'Safety, because kilns and glazes are real chemistry. Lena’s rules are short, and they are not optional.',
        board: {
          title: 'Kiln and glaze safety',
          lines: [
            'Ventilate the kiln: firing gives off fumes',
            'Mask for dry glaze powder; it contains fine silica',
            'Eye protection when you look into a hot kiln',
            'Use glazes labeled food-safe for dishes',
          ],
        },
      },
      {
        lab: {
          title: 'Loading and unloading the kiln',
          at: 2,
          intro: 'Come over to the kiln. Lena is loading the shelves. She has bone-dry pots on one table and glazed ones on another.',
          steps: [
            {
              do: 'Check each pot for dampness before loading',
              see: 'Lena holds each pot to her cheek. Two feel cool, so those go back on the drying shelf. “Never gamble on a damp pot,” she says.',
            },
            {
              do: 'Place the pots on the kiln shelf, with gaps between them',
              ask: 'Why does Lena leave space around every pot?',
              replies: [
                'So that the heat reaches each pot evenly and glazed pots do not fuse',
                'To save glaze',
                'So she can see the labels',
              ],
              right: 0,
              why: 'Heat circulates round pots that have room. Glaze turns to liquid glass at peak heat, and touching glazed pots can weld together.',
            },
            {
              do: 'Set a cone pack where the peep hole can see it',
              see: 'Three small cones lean in a clay pad: one below the target, one at it, and one above. Lena checks through the peep hole with dark glasses, and sees the middle one begin to bend.',
            },
            {
              do: 'Read the cone pack at the end of the firing',
              ask: 'Through the peep hole, the lower cone is bent flat, the target cone is bent over, and the highest cone still stands. What does that mean?',
              replies: [
                'The kiln reached the right temperature',
                'The kiln was far too hot',
                'The kiln did not get hot enough',
              ],
              right: 0,
              why: 'The target cone bending over at its tip shows it received the heat work it was made for. The higher cone standing shows that the kiln did not overshoot.',
            },
            {
              do: 'Wait for the kiln to cool, then open it',
              see: 'Lena checks the kiln’s temperature readout first: still hot, so she waits a day. When it is cool she opens the door. The glazed pots are shiny and hard, and the colors differ from the chalky raw glaze.',
            },
          ],
          record: 'In your own words: why does Lena check each pot for dampness, and what are the cones for?',
          after: 'Kilns need patience, from the first dry hour to the last cooling one. That patience is part of the craft.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the steps from wet clay to a finished glazed mug, in order.',
          example: 'Form it, dry it slowly to bone dry, bisque fire, glaze it (foot wiped clean), glaze fire, cool, unload.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: fire only bone-dry clay, glaze thin and clean at the foot, load with space around each pot, and let the kiln cool.' },
    ],
    recap: [
      'Clay must be bone dry before firing, or trapped water becomes steam and breaks the pot.',
      'A bisque firing makes clay hard but porous; a glaze firing melts a coat of silica, flux and alumina into glass.',
      'Wipe the foot clean, leave space round every pot, and test any glaze on a tile first.',
      'Cones show when the right heat was reached. Open the kiln only after it has cooled, and follow ventilation, mask and food-safe rules.',
    ],
    words: [
      { term: 'bisque firing', means: 'the first firing, which makes clay hard but still porous' },
      { term: 'glaze', means: 'a thin coat of glass fused onto a pot in the kiln' },
      { term: 'flux', means: 'an ingredient that lowers the melting point of a glaze' },
      { term: 'cone', means: 'a small clay pyramid that bends at a set amount of heat, used to judge a firing' },
      { term: 'kiln', means: 'an oven that fires clay to very high temperatures' },
      { term: 'wax resist', means: 'wax painted on a pot so that glaze will not stick there' },
    ],
    homework: {
      deed: 'Find a kiln you could use and write what it costs',
      how: 'Search for a community pottery studio, college art department or craft center near you. Look up or call to learn how they fire (bisque and glaze temperatures), what a firing costs per piece or per shelf, and whether they offer classes. Write the answers on a card. Also check one commercial glaze label for the words “food safe” and the cone range.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which method is subtractive?',
    replies: [
      'Modeling a figure in clay',
      'Carving a figure from a block of stone',
      'Building up a figure with coils',
      'Casting a figure in plaster',
    ],
    right: 1,
    why: 'Carving takes material away from a block. Modeling and coil-building add material, and casting pours it into a mold.',
  },
  {
    ask: 'A clay figure is modeled on a rigid wire armature and left to dry. Why does it often crack?',
    replies: [
      'The wire expands in the air',
      'The wire rusts',
      'Water clay shrinks as it dries, but the wire does not',
      'The clay is too oily',
    ],
    right: 2,
    why: 'Drying clay shrinks, and the wire holds it. The clay splits. That is why fired figures are hollowed and why clays that never dry suit armatures.',
  },
  {
    ask: 'Your clay shrinks about 10 percent. You want a vase 18 inches tall after firing. About how tall should you make it wet?',
    replies: ['16.2 inches', '19.8 inches', '18 inches', '20 inches'],
    right: 3,
    why: 'Fired size is 90 percent of wet size, so wet = 18 ÷ 0.90 = 20 inches. Adding 10 percent to 18 (19.8) gives a vase that is too small.',
  },
  {
    ask: 'Why do you score and slip two pieces of water clay when joining them?',
    replies: [
      'So the joint grips and does not open as the clay dries',
      'To give the joint a pretty pattern',
      'To make the clay wetter',
      'Because slip is a kind of glaze',
    ],
    right: 0,
    why: 'Scratching roughens both faces, and slip carries wet clay into the join so the pieces become one. Smooth joins often split during drying.',
  },
  {
    ask: 'Which method suits a box with straight sides and sharp corners best?',
    replies: ['Slab building', 'Pinching', 'Coil building', 'Throwing on the wheel'],
    right: 0,
    why: 'Flat slabs cut with straight edges make flat sides and sharp corners. Pinching, coiling and throwing make rounded forms more naturally.',
  },
  {
    ask: 'You want to attach a handle to a mug. At what stage should the clay be?',
    replies: [
      'Bone dry',
      'Bisque-fired',
      'Soft, wet clay',
      'Leather-hard, with body and handle equally damp',
    ],
    right: 3,
    why: 'At leather-hard both parts hold their shape and score and slip works. A dry handle on a wet body, or the reverse, shrinks unevenly and tears away.',
  },
  {
    ask: 'On the wheel, what is the best sign that clay is centered?',
    replies: [
      'It feels still under your braced hands as it spins',
      'It looks like a cone',
      'It is the exact height you want',
      'It spins at the top speed of the wheel',
    ],
    right: 0,
    why: 'Centered clay turns on the wheel’s axis, so your hands feel no bump. Shape and speed do not tell you that. Feel is the test.',
  },
  {
    ask: 'A thrown pot collapses while you are pulling the wall. What is the most likely cause?',
    replies: [
      'The wheel was turning too fast to center',
      'The clay was bone dry',
      'The clay was not wedged enough',
      'Too much water and walls that were too thin',
    ],
    right: 3,
    why: 'Too much water weakens the clay into slip, and thin walls cannot carry their weight. Use little water and stop thinning before the wall is too thin.',
  },
  {
    ask: 'Why must a pot be bone dry before it is fired?',
    replies: [
      'So the glaze will stick',
      'So it fires a darker color',
      'Trapped water turns to steam and can burst the pot',
      'Dry clay shrinks less',
    ],
    right: 2,
    why: 'Water becomes steam at 212°F and expands. Trapped inside clay, it can shatter the pot. A cool-feeling pot still holds water.',
  },
  {
    ask: 'A potter glazes the foot ring of a bowl and fires it. What probably happens?',
    replies: [
      'Nothing, because the glaze stays where it is put',
      'The glaze melts into the shelf and fuses the bowl to it',
      'The foot ring becomes stronger',
      'The glaze burns away',
    ],
    right: 1,
    why: 'Glaze is liquid glass at peak heat, so glaze on the foot welds the pot to the kiln shelf. Wipe the foot clean or use wax resist.',
  },
];
