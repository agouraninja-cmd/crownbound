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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'art202-5',
    title: 'Planning a pot in wet inches',
    minutes: 11,
    goals: [
      'Turn a fired size into the wet size to make, and check it back',
      'Plan the inside and the walls of a form separately',
      'Measure your own clay’s shrinkage with a test bar',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know clay shrinks. Today you plan with that fact the way a working potter does, before a hand touches the clay.',
        board: {
          title: 'ART 202 · Lesson 5: Planning in wet inches',
          lines: [
            'The 0.90 rule on real pieces',
            'Walls count: inside size, then outside',
            'Test bars: measure your own clay',
            'Always check your plan backward',
          ],
        },
      },
      { say: 'From Lesson 1: fired size is wet size times 0.90, so wet size is fired size divided by 0.90. We will use it on every piece today.' },
      {
        say: 'A worked case. A bowl should be 6 inches across after firing. Divide by 0.90 and you get 6.67 wet. In practice, round to 6 3/4.',
        board: {
          title: 'Worked case: a bowl',
          lines: [
            'Goal: 6 in across, fired',
            'Wet = 6 ÷ 0.90 = 6.67 in',
            'Round to something you can measure: 6 3/4 in',
            'Check back: 6.75 × 0.90 = 6.08 in fired',
          ],
        },
      },
      { say: 'Always do that last line. Multiply back. If the answer lands near your goal, the plan is sound.' },
      { say: 'If it is far off, you probably multiplied when you should have divided, or the other way round.' },
      {
        check: {
          ask: 'A fired plate must be 10 inches across. About how wide should you make it wet, with a 10 percent shrink?',
          replies: ['9.0 inches', '11.1 inches', '11.5 inches'],
          right: 1,
          why: 'Wet = 10 ÷ 0.90 = 11.1 inches. Taking 10 percent off (9.0) goes the wrong way, because the plate must start bigger than it ends.',
        },
      },
      {
        say: 'Now walls. Many plans fail here. A planter has an inside size you need, and its walls add to the outside. Plan the inside first, then add the walls.',
        board: {
          title: 'Inside, walls, outside',
          lines: [
            'Start with the fired inside size you need',
            'Wet inside = fired inside ÷ 0.90',
            'Wet outside = wet inside + 2 × wet wall',
            'Check: wet outside × 0.90 = fired outside',
          ],
        },
      },
      { say: 'A worked case. A candle must fit a 3 inch opening after firing, and the walls are 3/8 inch wet.' },
      { say: 'Wet inside is 3 ÷ 0.90, or 3.33. Add two walls, 0.75 in all, and the wet outside is 4.08 inches.' },
      { say: 'The usual mistake is to forget the walls, or to add them to the fired size.' },
      { say: 'Walls start wet too. Do the inside first, then add the walls wet.' },
      {
        solve: {
          title: 'The planter',
          prompt: 'A round planter must be 8 inches across on the inside after firing. Its walls will be 3/8 inch (0.375) thick wet, and the clay shrinks 10 percent. What outside diameter do you make it wet, in inches?',
          answer: 9.64,
          tolerance: 0.03,
          unit: 'inches',
          hints: [
            'Plan the inside first: wet inside = 8 ÷ 0.90.',
            'Then add the wall on each side: two walls of 0.375 is 0.75.',
          ],
          solution: 'Wet inside = 8 ÷ 0.90 = 8.89. Add two walls: 8.89 + 0.75 = 9.64 inches wet outside. Check: 9.64 − 0.75 = 8.89, and 8.89 × 0.90 = 8.0 inside.',
          after: 'That is the whole method: inside, then walls, then check back.',
        },
      },
      {
        say: 'Your clay is not a number from a book. Clays differ, and the only sure answer comes from a test bar made from the clay you will use.',
        board: {
          title: 'The test bar',
          lines: [
            'Roll a slab and cut a strip about 6 in long',
            'Scratch two marks exactly 5 in apart while wet',
            'Dry it, then fire it with a batch',
            'Measure the marks again after firing',
            'Shrinkage % = (wet − fired) ÷ wet × 100',
          ],
        },
      },
      { say: 'The supplier’s data sheet usually lists a range, and many stonewares shrink more than ten percent.' },
      { say: 'The bar tells you your number, with your clay, in your firing.' },
      {
        solve: {
          title: 'Read the bar',
          prompt: 'Your marks were 5.00 inches apart when wet. After the glaze firing they are 4.35 inches apart. What is the total shrinkage, in percent?',
          answer: 13,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Find how much it lost: 5.00 − 4.35.',
            'Divide the loss by the wet length, then multiply by 100.',
          ],
          solution: 'Loss = 5.00 − 4.35 = 0.65 inch. 0.65 ÷ 5.00 = 0.13, or 13 percent. For planning, the factor is 1 − 0.13 = 0.87.',
          after: 'Thirteen percent is normal for many stonewares. Now plan with 0.87 instead of 0.90.',
        },
      },
      {
        check: {
          ask: 'Your own bar shows 13 percent shrinkage, so the factor is 0.87. For an 8 inch fired width, what wet width do you make?',
          replies: ['9.0 inches, which is 8 plus 13 percent', '10.4 inches', '9.2 inches'],
          right: 2,
          why: 'Wet = 8 ÷ 0.87 = 9.2 inches. Adding 13 percent to 8 (9.0) is the common slip: the shrink is 13 percent of the wet size, not of the fired size.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the steps for planning a pot so it fires to the size you want. Include walls and a check.',
          example: 'Decide the fired size. Divide by the factor for the wet size. Add wet walls for an outside size. Multiply back to check.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: divide to go wet, multiply to check, plan the inside before the walls, and trust a test bar over a book.' },
    ],
    recap: [
      'Wet size = fired size ÷ the shrink factor (0.90 for ten percent). Always multiply back to check.',
      'Plan the inside first, then add two wet walls to get the outside size.',
      'A test bar measures your own clay: shrinkage = (wet − fired) ÷ wet × 100.',
      'Adding the shrink percent to the fired size is the classic mistake. Divide by the factor instead.',
    ],
    words: [
      { term: 'shrink factor', means: 'what fired size is multiplied by to get from wet size, such as 0.90' },
      { term: 'test bar', means: 'a marked strip of clay fired to measure how much that clay shrinks' },
      { term: 'wall thickness', means: 'how thick the side of a pot is; it adds to the outside size' },
      { term: 'tolerance', means: 'how far a piece may be from its planned size and still be fine' },
    ],
    homework: {
      deed: 'Make a test bar and plan a bowl in wet inches',
      how: '1. Roll a slab of any clay you have (air-dry clay is fine for practice) and cut a strip about 6 inches long.\n2. Scratch two marks exactly 5 inches apart and photograph it with a ruler.\n3. Let it dry fully and measure again.\n4. Work out the shrinkage percent and the factor.\n5. Choose a fired bowl width and write the wet width you would make, with the check line.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'art202-6',
    title: 'Diagnosing cracks, slumps and warps',
    minutes: 12,
    goals: [
      'Name the common clay faults and their usual causes',
      'Read a failed pot to find what was uneven',
      'Tell what can be mended and what cannot',
    ],
    steps: [
      {
        say: 'Every potter loses pots. The skill is reading the loss. Today each failed pot tells you what happened, and how to stop it next time.',
        board: {
          title: 'ART 202 · Lesson 6: Reading faults',
          lines: [
            'A crack has a cause; find it',
            'Faults while drying',
            'Faults while forming',
            'Faults in the kiln',
          ],
        },
      },
      { say: 'Here is the rule that solves most faults: uneven walls, uneven moisture, uneven heat. Find what was uneven and you usually find the cause.' },
      {
        say: 'Start with drying. Most faults start here, because clay can only shrink so evenly.',
        board: {
          title: 'Faults while drying',
          lines: [
            'Rim cracks: the rim dried faster than the body',
            'Handle pulls away: handle and body at different dampness',
            'Plate curls up: the top face dried faster than the base',
            'S-crack in a thrown base: the floor was not compressed',
          ],
        },
      },
      { say: 'The cure for a curling plate is slow, even drying between boards, turned over now and then so both faces lose water together.' },
      { say: 'A rim that cracks is cured by covering it with plastic for the first day.' },
      { say: 'An S-crack means the base was never compressed. Before you pull walls on the wheel, press the floor flat with a rib, working outward from the center.' },
      {
        check: {
          ask: 'A thrown bowl dries with an S-shaped crack across its bottom. What most likely went wrong?',
          replies: ['The kiln was fired too fast', 'The floor was not compressed when thrown', 'The glaze was too thick'],
          right: 1,
          why: 'The floor’s clay was left loosely stacked, so it pulled apart as it shrank. The bowl has not been fired or glazed yet, so the kiln and glaze are not the cause.',
        },
      },
      {
        say: 'Now forming. These faults happen at the wheel or the table, and they show up later.',
        board: {
          title: 'Faults while forming',
          lines: [
            'Slumped wall: too wet, or too tall for the clay',
            'Wobbly rim: uneven wall or an off-center start',
            'Crack at a coil seam: seams left unblended',
            'Thin spot: one side pulled harder than the other',
          ],
        },
      },
      { say: 'Slumping fools beginners. The wall looks good, then sags. When the clay gets soft, stop. Let it stiffen, then build on. Adding water makes it worse.' },
      {
        say: 'Last, the kiln. These are the faults that cost the most, because the work is almost done.',
        board: {
          title: 'Faults in the kiln',
          lines: [
            'Burst pot: damp clay; trapped water turned to steam',
            'Cooling crack: the kiln was opened or cooled too fast',
            'Fused to the shelf: glaze left on the foot',
            'Warped: walls too thin or too tall for the heat',
          ],
        },
      },
      { say: 'A burst pot is bad news beyond that one pot, because pieces can fly into the ones beside it.' },
      { say: 'If you lose one to bursting, tell the kiln tech and ask how dry the whole load was.' },
      {
        check: {
          ask: 'A glazed bowl has a clean crack right through wall and glaze. The kiln door was opened while it was still hot. What is the likely cause?',
          replies: ['Too much slip on the join', 'The bowl was wedged too long', 'It cooled too quickly after the firing'],
          right: 2,
          why: 'Clay and glaze are stressed by fast temperature change. Opening a hot kiln is a classic cause of cooling cracks. Let the kiln cool until it is safe to open.',
        },
      },
      {
        lab: {
          title: 'The shelf of failed pots',
          at: 0,
          intro: 'Come to the demonstration table. Lena has laid out a shelf of failures from last term. Read each one and say what was uneven.',
          steps: [
            {
              do: 'Pick up the bowl with the S-shaped crack',
              see: 'The crack curls across the floor like the letter S, and the wall is whole. Lena says the floor was never compressed before the walls were pulled.',
            },
            {
              do: 'Look at the plate that rocks on the table',
              ask: 'This plate dried face up on a bench and was never turned. Why does it rock?',
              replies: [
                'The top face dried faster and shrank more, so the edges lifted',
                'The kiln melted one edge',
                'The glaze was too thick',
              ],
              right: 0,
              why: 'The exposed face lost water faster and shrank more, curling the plate toward it. Slow drying between boards, turned over, keeps both faces even.',
            },
            {
              do: 'Look at the burst bowl from the kiln',
              see: 'The wall has blown outward from a pocket. Water trapped in the clay turned to steam and burst it. A bone dry pot, and no air pockets from careful wedging, prevent it.',
            },
            {
              do: 'Check the coil pot that split at a seam',
              ask: 'Which habit would have prevented the split?',
              replies: [
                'Blending every coil seam inside and out',
                'Making the walls thicker at the top',
                'Drying it in the sun',
              ],
              right: 0,
              why: 'An unblended coil seam is a line of weakness that opens as the clay shrinks. Blending the clay across the seam turns the coils into one wall.',
            },
          ],
          record: 'In your own words: pick one pot from the shelf and say what was uneven and how you would stop it.',
          after: 'Every one of those was uneven walls, moisture or heat. Name the uneven thing, and the cure is usually plain.',
        },
      },
      { say: 'What can be mended? In leather-hard clay, a hairline crack can be scored and slipped shut. Once fired, a crack cannot be made sound.' },
      { say: 'A fired pot with a crack should not hold food or hot liquid, even if glue hides the line.' },
      { say: 'Keep it as a display piece, or let it go, and write down what you learned.' },
      {
        note: {
          prompt: 'In your own words: which fault are you most likely to make, and what is the habit that stops it?',
          example: 'Rim cracks, because I leave pots uncovered. I will cover every rim with plastic for the first day.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Most faults come from something uneven: walls, moisture or heat.',
      'Cover the parts that dry first, dry flat work slowly between boards, and compress every thrown floor.',
      'Burst pots come from damp clay, where trapped water turns to steam; cooling cracks from an opened or hurried kiln.',
      'Raw clay can sometimes be mended. A cracked fired pot is for display, not food.',
    ],
    words: [
      { term: 's-crack', means: 'a curved crack in a thrown base where the floor was not compressed' },
      { term: 'slump', means: 'a soft wall sagging under its own weight' },
      { term: 'warp', means: 'a piece bending out of shape as it dries or fires' },
      { term: 'cooling crack', means: 'a crack from a kiln cooling or being opened too fast' },
    ],
    homework: {
      deed: 'Inspect five pots and name what was uneven in each',
      how: '1. Find five pots or dishes: a cabinet, a thrift store, or a craft fair. Ask the owner first if they are not yours.\n2. Look for a fault: a chip, a crack, a rocking base, an uneven wall, glaze that has run.\n3. Photograph each fault.\n4. For each one write the likely cause in one sentence, using “uneven walls, moisture or heat”.\n5. Write one habit that would have prevented it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'art202-7',
    title: 'Lids, handles and sets that match',
    minutes: 11,
    goals: [
      'Make a lid that fits, using the wet-to-wet method',
      'Make handles that match by pulling them from one lump',
      'Make a set of pieces that match by measuring, not by eye',
    ],
    steps: [
      {
        say: 'One pot is a pot. Four that match are a set, and sets are what people buy and use. Today is about repeating yourself on purpose.',
        board: {
          title: 'ART 202 · Lesson 7: Sets that match',
          lines: [
            'Lids: the gallery and the flange',
            'Handles that match',
            'Measure to match, never by eye',
            'Weighed clay, calipers and a template',
          ],
        },
      },
      { say: 'A lid sits in a gallery, a step cut into the pot’s rim, or it has a flange, a lip that drops inside.' },
      { say: 'Either way, you measure the lid from the pot. You never guess.' },
      {
        say: 'Here is the method. Measure the opening wet, make the lid from the same clay at the same dampness, and dry and fire them together.',
        board: {
          title: 'Making a lid that fits',
          lines: [
            'Measure the opening with calipers while it is wet',
            'Make the flange a hair smaller: about 1/16 in',
            'Same clay, same dampness as the pot',
            'Dry them together, lid on the pot',
            'Glaze the rims bare where lid and pot touch',
          ],
        },
      },
      { say: 'Lid and pot shrink by the same percent if they are made alike and dried together, so the fit you measure wet is the fit you get fired.' },
      {
        check: {
          ask: 'You make a lid from much damper clay than the pot and dry them in different rooms. What probably happens?',
          replies: ['The lid shrinks more, so it ends up loose', 'The lid grows and sticks', 'Nothing: shrinkage always cancels out'],
          right: 0,
          why: 'Damper clay holds more water and shrinks more. The lid would end up smaller than planned. Same clay, same dampness and drying together keep the fit.',
        },
      },
      {
        solve: {
          title: 'The lid’s flange',
          prompt: 'A jar’s opening measures 4.50 inches wet. You make the lid’s flange 1/16 inch (0.0625) smaller, from the same clay, and dry them together. After a 10 percent shrink, how wide is the fired flange, in inches?',
          answer: 3.99,
          tolerance: 0.02,
          unit: 'inches',
          hints: [
            'First the wet flange: 4.50 minus 0.0625.',
            'Then multiply by 0.90 for the fired size.',
          ],
          solution: 'Wet flange = 4.50 − 0.0625 = 4.4375. Fired = 4.4375 × 0.90 = 3.99 inches. The fired opening is 4.05, so the fit has the same small gap.',
          after: 'The gap shrinks with the pot, so a lid that fits wet fits fired.',
        },
      },
      { say: 'Handles are the same story. You met them in Lesson 2. Now make four you could mix up.' },
      { say: 'Pull them one after another from one lump, and cut each to one length against a ruler.' },
      {
        say: 'Lay each handle across a curved form to stiffen, so they all hold the same arc. Attach them at leather-hard, as you learned, with score and slip.',
        board: {
          title: 'Matching handles',
          lines: [
            'Pull four strips from one lump, one after another',
            'Cut each to the same length against a ruler',
            'Stiffen them on one curved form',
            'Attach at leather-hard with score and slip',
            'Test the finger space with your own hand',
          ],
        },
      },
      { say: 'To match a set, stop trusting your eye. By the fourth piece your hands remember the third piece, not the first, and the whole set drifts. Measure.' },
      {
        say: 'You need a few cheap tools. None of them are fancy.',
        board: {
          title: 'Tools for matching',
          lines: [
            'A kitchen scale: weigh equal balls of clay',
            'Calipers: width, depth and wall thickness',
            'A card template of the profile',
            'Pencil marks on the board to place each piece',
          ],
        },
      },
      { say: 'Weigh the clay into equal balls before you start. Six cups, six balls of one pound each, each wedged.' },
      { say: 'It is the cheapest way to make a set that matches.' },
      {
        check: {
          ask: 'You will make six matching cups on the wheel. What is the best first step?',
          replies: [
            'Make one perfect cup and copy it by eye',
            'Throw them as fast as you can',
            'Weigh six equal balls of clay',
          ],
          right: 2,
          why: 'Equal clay gives you equal size to start from. Eyes drift, speed hides mistakes, and one cup copied by eye becomes six different cups.',
        },
      },
      { say: 'Check yourself at the end of drying. Set the lid on the pot and turn it. It should turn with a little play and not rock.' },
      {
        note: {
          prompt: 'In your own words: write a measuring plan for four matching cups. What do you measure at each stage?',
          example: 'Weigh the clay balls. Measure width and height wet with calipers. Compare each to a card template. Measure again when dry.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: lids fit because you measure wet and dry together, and sets match because you weigh, measure and use a template.' },
    ],
    recap: [
      'Make a lid from the same clay at the same dampness, measured from the pot’s opening, and dry them together.',
      'A pot and its lid shrink alike if made alike, so the wet fit becomes the fired fit.',
      'Pull handles from one lump, cut them to one length and stiffen them on one curve.',
      'Weigh equal balls of clay and use calipers and a template. Your eye drifts.',
    ],
    words: [
      { term: 'gallery', means: 'a step cut in a pot’s rim for a lid to sit in' },
      { term: 'flange', means: 'a lip on a lid that drops inside a pot’s opening' },
      { term: 'calipers', means: 'a tool for measuring width and thickness' },
      { term: 'template', means: 'a cut shape you hold against a piece to check its profile' },
    ],
    homework: {
      deed: 'Make and compare three matching test pieces',
      how: '1. Weigh three equal balls of any clay on a kitchen scale and write down the weight.\n2. Make three small pinch pots, one after another.\n3. Cut a card template of the profile of the first and hold it against the other two.\n4. Measure each width with a ruler and weigh each when dry.\n5. Write which one is farthest from the others and why you think so.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'art202-8',
    title: 'Glaze tests and reading a firing',
    minutes: 12,
    goals: [
      'Make and log a glaze test tile',
      'Scale a glaze recipe to a batch size by weight',
      'Read a fired tile and choose one change',
    ],
    steps: [
      {
        say: 'Glaze is chemistry you can see. Today you test before you trust, and you learn to read a tile the way Lena reads a kiln log.',
        board: {
          title: 'ART 202 · Lesson 8: Glaze tests',
          lines: [
            'Test tiles: small, labeled, logged',
            'Recipes by weight; scaling a batch',
            'Reading a fired tile',
            'Crazing, running and crawling',
          ],
        },
      },
      { say: 'A test tile is a small piece of the same clay, glazed the way the pot will be. It is cheap, it fits in a corner of the kiln, and it saves whole pots.' },
      {
        say: 'A tile is only useful if you know what it is. Number it, glaze it exactly like the pot, and write it all down.',
        board: {
          title: 'A good test tile',
          lines: [
            'Same clay as the pot, bisque-fired',
            'Scratch a number into the back',
            'Dip or brush it exactly like the pot',
            'Fire it where the pot will sit',
            'Log: glaze, coats, cone, shelf',
          ],
        },
      },
      { say: 'Without a log a tile is just a pretty tile. In a month you will not remember which of three blues was number two.' },
      {
        say: 'Glaze recipes are written by weight, in parts that add up to 100. That makes scaling easy: a 500 gram batch is five times a 100 gram batch.',
        board: {
          title: 'Scaling a recipe',
          lines: [
            'Practice recipe, not a tested glaze (parts by weight):',
            'Feldspar 40 · Silica 25 · Whiting 20 · Kaolin 15 = 100',
            '500 g batch: multiply each part by 5',
            'Feldspar 200 · Silica 125 · Whiting 100 · Kaolin 75',
          ],
        },
      },
      { say: 'Weigh on a digital scale, never by eye. And one safety point: dry glaze powder throws fine silica dust.' },
      { say: 'Studios mix it with a respirator and wet cleanup. At home, buy glaze premixed.' },
      {
        check: {
          ask: 'A recipe is written in parts that total 100, with 40 parts of feldspar. How much feldspar is in a 250 gram batch?',
          replies: ['40 g', '25 g', '100 g'],
          right: 2,
          why: 'A 250 gram batch is 2.5 times the 100 part recipe, so 40 × 2.5 = 100 grams. Using 40 g is the common slip: that is only the 100 g batch.',
        },
      },
      {
        solve: {
          title: 'A bigger batch',
          prompt: 'Use the practice recipe: feldspar 40, silica 25, whiting 20, kaolin 15, total 100. You mix a 750 gram batch. How many grams of whiting do you weigh out?',
          answer: 150,
          tolerance: 1,
          unit: 'grams',
          hints: [
            'A 750 gram batch is 7.5 times the 100 part recipe.',
            'Whiting is 20 parts, so 20 × 7.5.',
          ],
          solution: '750 ÷ 100 = 7.5. Whiting is 20 parts: 20 × 7.5 = 150 grams. As a check, all four add up: 300 + 187.5 + 150 + 112.5 = 750 grams.',
          after: 'That is every batch of glaze ever mixed: a multiplier and a scale.',
        },
      },
      { say: 'Now read a fired tile. Look at four things: color, surface, thickness and whether the glaze fits the clay.' },
      {
        say: 'Here are the faults and what they usually mean. Learn to name them.',
        board: {
          title: 'Reading a fired tile',
          lines: [
            'Running: glaze pooled at the foot; too thick or too hot',
            'Crawling: glaze beaded up, bare clay showing',
            'Crazing: a web of fine cracks; the glaze shrank more',
            'Pinholes: tiny craters where gas escaped',
          ],
        },
      },
      { say: 'Crazing matters for dishes. A crazed surface can hold stains and bacteria, so it is a poor choice for food.' },
      { say: 'Potters adjust the glaze or the clay until the two fit.' },
      { say: 'Fix one thing at a time and log it. Glaze too thick? Dip for a shorter time.' },
      { say: 'Crawling? Wipe the bisque with a damp sponge to clear the dust, and keep oily hands off it.' },
      {
        check: {
          ask: 'A tile has glaze pooled thick along its bottom edge, dripping toward the shelf. What is a sensible first change?',
          replies: ['Fire it hotter', 'Add another coat', 'Skip the test tile next time', 'Apply it thinner'],
          right: 3,
          why: 'Pooling at the foot usually means too much glaze. Thinner glaze is the one-step change. Hotter firing or more coats would make it run more.',
        },
      },
      {
        lab: {
          title: 'Reading the tiles at the kiln',
          at: 2,
          intro: 'Come to the kiln. Lena has opened it after a day of cooling, and laid four test tiles on the table beside her log.',
          steps: [
            {
              do: 'Read the first tile beside its log entry',
              see: 'Tile 1: two coats, glossy blue, smooth to the touch. The log says cone 6, middle shelf. Nothing to change. This is the one to use.',
            },
            {
              do: 'Look at the second tile',
              ask: 'Tile 2 is glossy with a web of fine cracks all over. What is the fault called?',
              replies: ['Crawling', 'Crazing', 'Pinholing'],
              right: 1,
              why: 'A web of fine cracks is crazing. The glaze shrank more than the clay as it cooled. It is a poor choice for food dishes.',
            },
            {
              do: 'Look at the third tile',
              ask: 'Tile 3 has beads of glaze with bare clay between them. A common cause?',
              replies: ['Dust or oil on the bisque', 'The kiln was too cold', 'The tile was too small'],
              right: 0,
              why: 'Glaze cannot grip a dusty or oily surface, so it pulls into beads. Wipe bisque with a damp sponge before glazing.',
            },
            {
              do: 'Look for the fourth tile’s log',
              see: 'There is no entry. Lena shrugs: it could be any of three glazes, so it goes in the bin. No record means nothing learned.',
            },
          ],
          record: 'In your own words: what four facts go in the log for every test tile?',
          after: 'A tile you can read is worth ten you cannot. Log first, fire second.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write one line of a glaze log for a tile you might make. Include the four facts.',
          example: 'Tile 7: blue glaze, two dipped coats, cone 6, middle shelf. Result: glossy, no crazing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A good test tile is the same clay, numbered, glazed like the pot, fired where the pot will sit and logged.',
      'Recipes are parts by weight that total 100. Scale a batch by multiplying each part.',
      'Read a tile for running, crawling, crazing and pinholes, and change one thing at a time.',
      'Crazed glaze is a poor choice for food dishes. Dry glaze powder needs a respirator and wet cleanup.',
    ],
    words: [
      { term: 'test tile', means: 'a small glazed piece of the same clay, fired to try a glaze' },
      { term: 'batch', means: 'the total weight of glaze mixed at one time' },
      { term: 'crazing', means: 'a web of fine cracks in glaze from it shrinking more than the clay' },
      { term: 'crawling', means: 'glaze pulling into beads and leaving bare clay' },
      { term: 'pinhole', means: 'a tiny crater in glaze where gas escaped' },
    ],
    homework: {
      deed: 'Write a test-tile log and scale a recipe by hand',
      how: '1. In a notebook or spreadsheet make a log page with columns: tile number, glaze, coats, cone, shelf, result.\n2. Scale the practice recipe (feldspar 40, silica 25, whiting 20, kaolin 15) to a 600 gram batch and write each weight.\n3. Look up the safety data sheet for any ceramic glaze online and find its dust warning.\n4. Do not mix dry glaze at home. Write one sentence on what you would wear in a studio.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'art202-9',
    title: 'A commission: quoting a custom set',
    minutes: 13,
    goals: [
      'Turn a client’s request into a short written brief',
      'Price a job from materials, time, kiln share and losses',
      'Write a clear quote email with a deposit and a date',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Studio potters and makers work for people who pay. Today a client emails you, and you answer the way a professional does.',
        board: {
          title: 'ART 202 · Lesson 9: A commission',
          lines: [
            'The case: a café wants six soup bowls',
            'The brief: use, size, look, number, date',
            'The price: materials, time, kiln, losses',
            'The quote email and the deposit',
          ],
        },
      },
      { say: 'Here is the email. Dana owns a café. She wants six matching soup bowls with a small leaf stamp, in five weeks, safe for food and the dishwasher.' },
      {
        say: 'Before any price, a professional asks questions. Not to be difficult, but because the answers change the work.',
        board: {
          title: 'Questions for the brief',
          lines: [
            'Use: food, dishwasher, oven? It changes the glaze',
            'Size: how much soup should one bowl hold?',
            'Look: color, finish, the stamp',
            'Number: how many, and any spares?',
            'Date: the day she needs them, not the day you hope',
          ],
        },
      },
      { say: 'Dishwasher and food use set your choices: a glaze made for food, fired fully to its proper cone.' },
      { say: 'The clay must be fired hard and dense too, so it does not soak up water.' },
      {
        check: {
          ask: 'Dana wants the bowls dishwasher safe. Which fact should shape your plan?',
          replies: [
            'Use a glaze made for food, fired fully to its cone',
            'Use air-dry clay to save money',
            'Skip the glaze to keep the clay natural',
          ],
          right: 0,
          why: 'Dishes need a durable, fully melted, food-appropriate glaze on fired clay. Air-dry clay is not waterproof, and bare clay can stain and absorb water.',
        },
      },
      {
        say: 'Now the price. Do not guess from what you would pay. Add up what the job really costs you.',
        board: {
          title: 'Pricing a job',
          lines: [
            'Materials: clay, glaze, stamp supplies',
            'Time: your hours at a fair hourly rate',
            'Kiln: your share of each firing’s cost',
            'Losses: some pieces crack or flaw; make extra',
            'Margin: profit and risk on top',
          ],
        },
      },
      { say: 'Losses are not pessimism. Even careful potters lose pieces. If you promise six, plan to make seven or eight, and price all of them.' },
      {
        solve: {
          title: 'Cost per delivered bowl',
          prompt: 'Each bowl costs $4 in materials, 1.5 hours of your time at $20 an hour, and $3 of kiln share. You make 8 bowls to deliver 6. What does each delivered bowl cost you, before profit, in dollars?',
          answer: 49.33,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Cost to make one bowl: 4 + (1.5 × 20) + 3.',
            'Multiply by the 8 you make, then divide by the 6 you deliver.',
          ],
          solution: 'One bowl: 4 + 30 + 3 = $37. Eight bowls: 8 × 37 = $296. Divide by the 6 delivered: 296 ÷ 6 = $49.33 each, before profit.',
          after: 'The spares are a cost of the six, not a gift. Price them in.',
        },
      },
      { say: 'Then add your margin. Twenty percent on $49.33 is about $59 a bowl, or $355 for six. Round to a clean number, because clients like clean numbers.' },
      {
        say: 'Put the deal in writing. A good quote is short, and it says the things people forget to say out loud.',
        board: {
          title: 'A one-page quote',
          lines: [
            'What: six soup bowls, size, glaze color, leaf stamp',
            'Price: the total, and the price per bowl',
            'Deposit: often a third to a half before you begin',
            'Date: pickup or delivery, with a note on kiln delays',
            'Terms: breakage, changes and how to pay',
          ],
        },
      },
      {
        check: {
          ask: 'Why ask for a deposit before starting a custom job?',
          replies: [
            'The law requires one in every state',
            'It covers your materials and shows the client is committed',
            'It lets you raise the price later',
          ],
          right: 1,
          why: 'A deposit pays for clay and glaze up front and shows the client means it. No law demands one, and raising the price later is the opposite of a clear quote.',
        },
      },
      { say: 'Your tools are plain. A spreadsheet, in Google Sheets or Excel, with a row for each cost, and an email. The formulas are only adding and multiplying.' },
      { say: 'Be honest about time. Clay and kilns have delays. Promise five weeks and deliver in four, never the reverse.' },
      { say: 'Honesty about limits is part of the craft, and clients remember who kept their word.' },
      {
        code: {
          title: 'Write the quote email',
          kind: 'write',
          prompt: 'Write the quote email to Dana for six soup bowls: say what you will make, the price, the deposit and the delivery date.',
          starter: 'Hi Dana, thanks for reaching out.',
          tests: [
            { name: '60 to 170 words', words: [60, 170] },
            { name: 'Two or three short paragraphs', paragraphs: [2, 3] },
            { name: 'Gives a price with a dollar sign', uses: '\\$\\s?\\d' },
            { name: 'Asks for a deposit', uses: 'deposit', flags: 'i' },
            { name: 'Says when it will be ready', uses: '(weeks|by [A-Z]|ready|delivery|pickup)', flags: 'i' },
          ],
          hints: [
            'Open with what you will make: six soup bowls with the leaf stamp.',
            'Give the price for the set, and the deposit that starts the work.',
            'Close with when they will be ready and how Dana can say yes.',
          ],
          solution: 'Hi Dana, thanks for reaching out. I can make six matching stoneware soup bowls with the leaf stamp, in a glaze made for food use, fired fully to its cone.\n\nThe price is $355 for the set of six. I would ask for a deposit of $150 to start, and the rest when you collect them.\n\nThe bowls will be ready in five weeks, and I will tell you at once if the kiln causes a delay. Let me know if this works.',
          review: 'The professor looks for what, price, deposit and date in plain words, no fuss and no promises that cannot be kept.',
          after: 'That is an email a client can answer with one word: yes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you make eight bowls to deliver six, and how does that change your price?',
          example: 'Pieces can crack or flaw, so I make spares and add their cost to the price of the six that I deliver.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Ask the client about use, size, look, number and date before you price anything.',
      'Price from materials, time, kiln share and losses, then add a margin. Make spares and price them in.',
      'A quote says what, price, deposit, date and terms in plain words.',
      'Promise less than you can deliver. Honesty about delays is part of the craft.',
    ],
    words: [
      { term: 'commission', means: 'a piece or set made to order for a client who pays' },
      { term: 'brief', means: 'a short written description of what the client wants' },
      { term: 'quote', means: 'a written price and terms for a job, given before it starts' },
      { term: 'deposit', means: 'part of the price paid before work begins' },
      { term: 'margin', means: 'the profit added on top of what a job costs' },
    ],
    homework: {
      deed: 'Write a brief and a costed quote for six bowls',
      how: '1. Imagine a client wants six matching soup bowls.\n2. Write a brief: use, size, look, number and date.\n3. In a spreadsheet or on paper, list your cost per bowl: materials, your time at an hourly rate, and kiln share. Use real prices from a ceramic supply store site.\n4. Plan to make eight to deliver six, and find the cost per delivered bowl.\n5. Add 20 percent and write a quote email like the one you wrote in class. Save it as a file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'art202-10',
    title: 'Studio shifts: kiln logs and safety sheets',
    minutes: 13,
    goals: [
      'Find the facts you need on a safety data sheet',
      'Fill in a kiln log that a manager can use',
      'Clean a clay studio without making dust',
    ],
    steps: [
      {
        say: 'Let us go to work in a community studio. You are the new assistant on your first shift, and the manager, Priya, has three jobs for you.',
        board: {
          title: 'ART 202 · Lesson 10: Studio shifts',
          lines: [
            'The case: your first shift at a studio',
            'Safety data sheets: the hazards, written down',
            'The kiln log: a record of every firing',
            'Clean studio, clean lungs',
          ],
        },
      },
      { say: 'Priya wants you to read a safety sheet, log a firing and clean up. All three are real jobs, and each one is how a studio stays safe and trusted.' },
      { say: 'A safety data sheet, or SDS, comes with chemical products.' },
      { say: 'In the U.S., workplaces must keep the SDS for the hazardous chemicals they use, in a binder or online.' },
      {
        say: 'An SDS has sixteen numbered sections in a standard order. You will not read them all each shift. You learn where to look.',
        board: {
          title: 'Where to look on an SDS',
          lines: [
            'Section 1: what it is and who makes it',
            'Section 2: the hazards, with warning words',
            'Section 4: first aid, if someone is hurt',
            'Section 7: handling and storage',
            'Section 8: protection; Section 13: disposal',
          ],
        },
      },
      {
        check: {
          ask: 'You need to know what protection to wear when you stir a glaze. Where on its SDS do you look?',
          replies: [
            'Section 8, exposure controls and protection',
            'Section 1, the product name',
            'Section 13, disposal',
          ],
          right: 0,
          why: 'Section 8 lists the controls and protective equipment. Section 2 warns of the hazards, but Section 8 says what to do about them.',
        },
      },
      { say: 'The big hazard in clay is dust. Dry clay and many glaze materials contain silica.' },
      { say: 'Breathing the fine dust for years can scar the lungs, and that harm is permanent.' },
      {
        say: 'U.S. federal rules limit workers’ exposure to this dust, and good studios build habits that go beyond the rules.',
        board: {
          title: 'Working without dust',
          lines: [
            'Wet-clean: damp sponge and mop; never dry-sweep',
            'Wipe tables at the end of every session',
            'A HEPA vacuum, never a household one',
            'Powders only with a fitted, approved respirator',
            'Dry clay is sanded outside or not at all',
          ],
        },
      },
      {
        check: {
          ask: 'At the end of a session the floor is dusty with dried clay. What is the safest way to clean it?',
          replies: ['Sweep it fast with a broom', 'Wet-mop it', 'Blow it off with a fan'],
          right: 1,
          why: 'Sweeping and blowing throw the fine dust into the air where you breathe it. A wet mop traps it. Wet cleaning is the standard in clay studios.',
        },
      },
      { say: 'Now the kiln log, a clipboard or sheet beside the kiln. If a firing goes wrong, the log is how anyone finds out why.' },
      {
        say: 'A good log entry is short. It is also complete enough that a stranger could act on it.',
        board: {
          title: 'A kiln log entry',
          lines: [
            'Date; who loaded; who started it',
            'Firing type: bisque or glaze; target cone',
            'What was inside: shelves, pieces, test tiles',
            'Start and stop times; which cones bent',
            'Notes: odd smells, delays, what to change',
          ],
        },
      },
      { say: 'Kilns reach over 2,000 degrees Fahrenheit. They need clearance from walls set by the maker, a proper electrical supply and ventilation.' },
      { say: 'You never run one alone until you are trained.' },
      {
        lab: {
          title: 'The first shift at the kiln',
          at: 2,
          intro: 'Come to the kiln. Priya has the log on a clipboard, a binder of safety sheets and a shelf of pots ready to load. Let us do what an assistant does.',
          steps: [
            {
              do: 'Open the binder to the blue glaze',
              see: 'Section 2 warns about dust and says to avoid breathing it. Section 8 says to use a respirator when mixing powder. You put the binder back where everyone can find it.',
            },
            {
              do: 'Check each pot before it goes in',
              ask: 'One pot feels cool against your cheek. What do you do?',
              replies: [
                'Put it on the drying shelf and tell Priya',
                'Load it on the bottom shelf',
                'Load it last, so it dries first',
              ],
              right: 0,
              why: 'A cool pot still holds water, which becomes steam in the kiln and can burst it. A damp pot never goes in the firing, wherever you put it.',
            },
            {
              do: 'Set the glazed bowls on the shelf',
              ask: 'The bowls are glazed, with clean feet. How do you place them?',
              replies: [
                'With a little space so none touch',
                'Touching, to save room',
                'Stacked, with the glaze between them',
              ],
              right: 0,
              why: 'Glaze melts to liquid glass at peak heat. Touching pieces fuse together, and so does stacked glaze. Space also lets the heat reach every piece.',
            },
            {
              do: 'Fill in the log',
              see: 'You write today’s date, glaze firing, cone 6, 14 pieces and 3 test tiles, and your initials. Priya adds the start time when she switches it on.',
            },
          ],
          record: 'In your own words: which three facts in a log would a stranger need if the firing failed?',
          after: 'The best assistant is the one a manager never has to ask twice.',
        },
      },
      { say: 'End the shift with a handoff note, so the next person or the manager knows. Short, in order, in plain words.' },
      {
        say: 'A handoff note is not a diary. It lists what you did, what you saw, and what needs a decision from someone else.',
        board: {
          title: 'A handoff note',
          lines: [
            'Did: what you finished',
            'Noticed: anything odd, with the time',
            'Needs: the one decision someone else must make',
            'Next shift: what to start first',
          ],
        },
      },
      {
        note: {
          prompt: 'Write a short handoff note for the end of your first studio shift: what you did, what you noticed and what needs a decision.',
          example: 'Did: loaded and logged the glaze firing. Noticed: two damp pots, set aside. Needs: Priya to decide when to start the kiln.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'An SDS has sixteen sections in a standard order: look at Section 2 for hazards and Section 8 for protection.',
      'Clay and glaze dust contain silica. Clean wet, wipe tables, and use a respirator for powders.',
      'A kiln log records who, what, which cone, when and anything odd, so a stranger can act on it.',
      'End a shift with a handoff note: did, noticed, needs.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: the standard sheet of facts and hazards for a chemical product' },
      { term: 'silica', means: 'a mineral in clay and glaze dust that harms the lungs if the fine dust is breathed' },
      { term: 'respirator', means: 'a fitted mask that filters the air; a basic dust mask is not enough for powders' },
      { term: 'kiln log', means: 'a record kept beside the kiln of every firing' },
      { term: 'handoff', means: 'a short note passing work and news to the next person' },
    ],
    homework: {
      deed: 'Read an SDS and write a kiln log line and a handoff note',
      how: '1. Search online for the safety data sheet of any ceramic glaze or a product like “kaolin” or “silica flour”. Many suppliers post them.\n2. Write down what Section 2 and Section 8 say.\n3. Make a kiln log sheet with the columns from class and fill in one pretend firing.\n4. Write a four-line handoff note for a studio shift.\n5. Do not handle powders or run any kiln at home.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'art202-11',
    title: 'The craft fair: pricing, tags and sales',
    minutes: 12,
    goals: [
      'Price a piece from cost to retail and wholesale',
      'Work out profit and break-even for a booth',
      'Label work honestly, and know the money rules to check',
    ],
    steps: [
      {
        say: 'Let us go to a weekend craft fair. You have a booth, a table of mugs and a cash box. Today is how makers actually earn a living.',
        board: {
          title: 'ART 202 · Lesson 11: The craft fair',
          lines: [
            'Pricing: cost, time and margin',
            'Retail and wholesale',
            'Booth costs and break-even',
            'Tags, honesty and sales tax',
          ],
        },
      },
      { say: 'Makers sell at fairs, markets, studio sales and online. The skill is the same everywhere.' },
      { say: 'Know what a piece costs, then price it so you can afford to keep making.' },
      {
        say: 'Start with the cost of one mug. Count everything, even your time.',
        board: {
          title: 'The cost of one mug',
          lines: [
            'Clay and glaze: materials for one mug',
            'Time: forming, trimming, glazing, loading',
            'Firing: your share of bisque and glaze firings',
            'Selling: fair fee, packing, card fees',
            'Margin: money to replace tools and grow',
          ],
        },
      },
      { say: 'Most beginners price from what they would pay. Then a mug that took three hours sells for a coffee’s price.' },
      { say: 'Count your time, even at a modest rate.' },
      { say: 'A shop that buys from you pays wholesale. A common rule is that its retail price is about double that.' },
      { say: 'The doubling lets the shop cover its own costs.' },
      { say: 'Your own fair price should be close to what shops charge for the same work. If you sell far below, you hurt yourself and the shops that carry you.' },
      {
        check: {
          ask: 'A shop buys your mug at $14 wholesale. About what retail price will it put on the mug?',
          replies: ['$7', '$14', '$21', '$28'],
          right: 3,
          why: 'Shops commonly double the wholesale price. $14 doubled is $28. Selling at $14 retail would leave the shop with no profit.',
        },
      },
      {
        solve: {
          title: 'A weekend’s profit',
          prompt: 'The booth costs $60. Each mug costs you $12 to make, and you sell 18 mugs at $30 each. What is your profit after the booth fee, in dollars?',
          answer: 264,
          unit: 'dollars',
          hints: [
            'Sales: 18 × 30. Costs: 18 × 12.',
            'Profit = sales − mug costs − booth fee.',
          ],
          solution: 'Sales = 18 × $30 = $540. Mug costs = 18 × $12 = $216. Profit = 540 − 216 − 60 = $264.',
          after: 'Do not forget the fee. Profit is what is left after all the costs.',
        },
      },
      {
        check: {
          ask: 'With a $60 booth fee, mugs costing $12 each and selling at $30, how many mugs must you sell to cover the fee?',
          replies: ['2', '4', '6'],
          right: 1,
          why: 'Each mug earns $30 − $12 = $18 toward the fee. 60 ÷ 18 is 3.3, so you need to sell 4 mugs to cover it. Three would leave you $6 short.',
        },
      },
      { say: 'Every piece should carry its story. A card or sticker tells a stranger who made it and how to care for it.' },
      { say: 'That is how a stranger comes to trust it.' },
      {
        say: 'Honesty is the standard on a tag. Say only what you know.',
        board: {
          title: 'A good tag',
          lines: [
            'Your name or studio mark, on the piece and the card',
            'Clay, glaze and firing: stoneware, cone 6',
            'Use: say only what you have checked',
            'Care: when unsure, hand-wash',
            'Price clearly marked',
          ],
        },
      },
      { say: 'Do not write food safe or microwave safe unless you know. In the U.S., the FDA limits the lead and cadmium that can come out of ceramic dishes.' },
      { say: 'Use glazes labeled for food, fired as the label says.' },
      {
        check: {
          ask: 'A buyer asks if your mug is microwave safe, and you have never tested it. What is the honest answer?',
          replies: [
            'Yes, it will be fine',
            'No, none of my mugs is safe for anything',
            'I have not tested that, so I can only say what I know',
          ],
          right: 2,
          why: 'Honest sellers say what they know: the clay, the glaze, the firing. A false yes can hurt someone, and a false no loses a sale for no reason.',
        },
      },
      {
        say: 'Money rules differ by state. Many places want a seller’s permit and charge sales tax. Check your state’s tax website first.',
        board: {
          title: 'Before your first sale',
          lines: [
            'Check your state for a seller’s permit and sales tax',
            'Ask the fair organizer what they require',
            'Keep receipts for booth fees and supplies',
            'Record every sale: date, item, price',
            'Keep business money apart from your own',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: write a price tag card for one mug, saying what you would put on it and what you would leave off.',
          example: 'Name and studio, stoneware cone 6, hand-wash, $30. I would not claim microwave safe unless I had tested it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Price from materials, time, firing and selling costs, plus a margin. Count your time.',
      'Shops buy wholesale and commonly sell at about double. Keep your prices close to theirs.',
      'Profit = sales − costs − booth fee. Break-even is the fee divided by profit per piece, rounded up.',
      'Tag work honestly, say only what you know, and check your state for permits and sales tax.',
    ],
    words: [
      { term: 'wholesale', means: 'the price a shop pays a maker for work to resell' },
      { term: 'retail', means: 'the price a customer pays for a piece' },
      { term: 'break-even', means: 'the sales needed to cover costs, with no profit and no loss' },
      { term: 'margin', means: 'the profit added on top of a piece’s cost' },
      { term: 'seller’s permit', means: 'a license many states require before selling goods' },
    ],
    homework: {
      deed: 'Price three pieces and design a tag and a break-even sheet',
      how: '1. Choose three things you could make (a mug, a bowl, a planter).\n2. Estimate the cost of each: materials, time at an hourly rate, firing share.\n3. Set a retail price and the wholesale price (about half).\n4. Find a local craft fair’s booth fee online, and work out how many pieces cover it.\n5. Design a tag card on paper or a computer.\n6. Look up your state’s rules on sales tax for small sellers and note the web address.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'art202-12',
    title: 'From maquette to full size',
    minutes: 13,
    goals: [
      'Scale a model up, and know that weight grows far faster than height',
      'Photograph and dimension a maquette for a fabricator',
      'Name what a professional must check on big work',
    ],
    steps: [
      {
        say: 'A garden center wants a heron sculpture three feet tall. You will not make it full size first. You will make a maquette, a small model.',
        board: {
          title: 'ART 202 · Lesson 12: Maquette to full size',
          lines: [
            'The case: a heron for a garden center',
            'Scale: 1:4 means one inch is four',
            'Weight grows by the cube',
            'The handoff: drawings, photos, notes',
          ],
        },
      },
      { say: 'A maquette lets the client approve the idea. It also lets you solve problems cheaply.' },
      { say: 'Is the neck too thin? Will it tip? Fix it in clay today, not in metal in spring.' },
      {
        say: 'To enlarge, you use a scale. A scale of 1:4 means every inch on the model is four inches on the finished piece.',
        board: {
          title: 'Scale',
          lines: [
            'Scale 1:4: one model inch is four real inches',
            'Full size = model size × 4',
            'A 9 in model → 36 in, which is 3 feet',
            'Use the same scale for every dimension',
            'Write the scale on every drawing',
          ],
        },
      },
      {
        check: {
          ask: 'A maquette at 1:6 is 5 inches tall. How tall is the full-size piece?',
          replies: ['11 inches', '30 inches', '60 inches'],
          right: 1,
          why: 'Multiply by the scale: 5 × 6 = 30 inches. Adding 6 gives 11, which treats the scale as an amount rather than a multiplier.',
        },
      },
      { say: 'Now the part that surprises people. Double every length and the volume is eight times as much, not two.' },
      { say: 'Weight follows volume, so weight grows very fast.' },
      {
        say: 'The rule: lengths grow by the scale, but volume and weight grow by the scale cubed.',
        board: {
          title: 'Scale and weight',
          lines: [
            'Lengths grow by the scale: ×4',
            'Weight grows by the scale cubed: 4 × 4 × 4 = 64',
            'A 3 lb solid model becomes 192 lb at full size',
            'That is for the same solid material',
            'A hollow piece changes the math: ask an expert',
          ],
        },
      },
      {
        solve: {
          title: 'How heavy at full size',
          prompt: 'A solid clay maquette at 1:4 weighs 3 pounds. If the full-size piece were solid in the same material, how heavy would it be, in pounds?',
          answer: 192,
          unit: 'pounds',
          hints: [
            'Weight grows by the scale cubed, so find 4 × 4 × 4.',
            'Multiply the 3 pounds by that number.',
          ],
          solution: 'Scale cubed = 4³ = 64. Weight = 3 × 64 = 192 pounds, which is why large sculpture is hollow, or built on a frame.',
          after: 'A small model tells you nothing about weight. The cube takes over fast.',
        },
      },
      {
        check: {
          ask: 'You make every length of a solid model twice as big, in the same material. How many times heavier is it?',
          replies: ['2 times', '4 times', '8 times', '16 times'],
          right: 2,
          why: 'Doubling each of length, width and height gives 2 × 2 × 2 = 8 times the volume, so 8 times the weight.',
        },
      },
      { say: 'This is why big work is engineering. A large piece, an outdoor one or one people can climb needs a professional.' },
      { say: 'You need a structural engineer, proper anchors and a foundation. Never guess.' },
      { say: 'Your job is to hand the fabricator what they need. A fabricator is the foundry, mold maker or shop that builds the full-size piece from your model.' },
      {
        say: 'Send a package, not a snapshot. They must be able to measure from it, and trust it.',
        board: {
          title: 'The handoff package',
          lines: [
            'Photos: front, side, back, top, on a plain backdrop',
            'A ruler or scale card in the photographs',
            'Drawings with dimensions at the stated scale',
            'Material, finish and color named; where it will stand',
            'Contact, dates and who approves changes',
          ],
        },
      },
      { say: 'Put it in an email with files attached and a three line summary at the top. A busy fabricator reads the summary first and the files second.' },
      {
        lab: {
          title: 'Measuring the heron maquette',
          at: 0,
          intro: 'Come to the demonstration table. A small clay heron stands on a board, with a ruler and calipers beside it. Let us measure it for the handoff.',
          steps: [
            {
              do: 'Measure the maquette’s height with the ruler',
              see: 'It is 9 inches from base to head. You write 9 in, scale 1:4 on the drawing, so the full-size heron is 36 inches.',
            },
            {
              do: 'Photograph it from the side with the ruler in the frame',
              see: 'The ruler sits in the same plane as the bird, so the fabricator can check the size and proportion from the photograph alone.',
            },
            {
              do: 'Work out the full-size neck width',
              ask: 'The neck is 3/4 inch thick on the maquette. How thick is it at 1:4?',
              replies: ['3 inches', '1 1/2 inches', '3/16 inch'],
              right: 0,
              why: 'Multiply by the scale: 3/4 × 4 = 3 inches. Dividing would give 3/16, which is the wrong way round.',
            },
            {
              do: 'Look at the two thin legs',
              ask: 'Two thin legs carry the whole bird. What should you do?',
              replies: [
                'Ask an engineer to check the legs at full size',
                'Make them thinner for style',
                'Nothing: they held up in clay',
              ],
              right: 0,
              why: 'The weight grows by the cube but the legs’ strength does not keep pace. A small model standing proves little about a large piece, so an engineer must check.',
            },
          ],
          record: 'In your own words: why does a small model standing up not prove that the large piece will?',
          after: 'A maquette answers some questions and raises others. Experts answer the rest.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a sculpture ten times as tall is far more than ten times as heavy.',
          look: ['volume', 'cube', 'weight', 'times'],
          model: 'Height is only one direction. Making it ten times as tall in every direction makes it 10 × 10 × 10 = 1,000 times the volume, so the weight is 1,000 times as much.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A maquette is a small model. A scale like 1:4 means multiply every length by 4.',
      'Weight grows by the scale cubed: doubling every length makes a solid piece eight times as heavy.',
      'Big, outdoor or climbable work needs a structural engineer, anchors and a foundation.',
      'Hand a fabricator photos with a ruler, dimensioned drawings, materials, finish and a three line summary.',
    ],
    words: [
      { term: 'maquette', means: 'a small model of a larger sculpture, made to plan and approve it' },
      { term: 'scale', means: 'the ratio of the model to the finished piece, such as 1:4' },
      { term: 'fabricator', means: 'a foundry or shop that builds the full-size piece' },
      { term: 'handoff package', means: 'the photos, drawings and notes sent to the people who build it' },
    ],
    homework: {
      deed: 'Make a small maquette and a handoff package',
      how: '1. Make a small maquette (3 to 6 inches) of any simple animal or object in any clay you have.\n2. Choose a scale (1:4 or 1:5) and write the full-size height and width.\n3. Photograph it from front, side, back and top with a ruler in the frame.\n4. Write a three line summary and the dimensions.\n5. Estimate the full-size weight with the cube rule if it were solid, and note who you would ask to check it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'art202-13',
    title: 'Project: plan a matched set of four',
    minutes: 12,
    goals: [
      'Choose a project you can finish: four matched small bowls',
      'Write a one-page brief with size, shrinkage plan and budget',
      'Build a schedule that works backward from the show date',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. You will make one thing from start to finish and keep it: a matched set of four small bowls.',
        board: {
          title: 'ART 202 · Lesson 13: Plan the set',
          lines: [
            'The project: four matching small bowls',
            'Two routes: studio-fired or air-dry clay',
            'The brief: use, size, look, budget, date',
            'A schedule that works backward',
          ],
        },
      },
      { say: 'Four, because four is a set. Small, because small is cheap and can be done in four sittings. Bowls, because every skill in this class is in a bowl.' },
      { say: 'You have two routes. Route A: make them in real clay and have a community studio, a class or a kiln service fire and glaze them.' },
      { say: 'Route B: air-dry clay at home, painted and sealed. It needs no kiln, and it is perfect if no studio is near you.' },
      {
        say: 'Be honest about which route you choose, because it decides what the bowls can do.',
        board: {
          title: 'The two routes',
          lines: [
            'A: pottery clay, fired and glazed by a studio',
            'B: air-dry clay, painted and sealed; display only',
            'Food use only for fired, food-glazed pieces (A)',
            'Never fire pottery clay in a kitchen oven',
            'Either route: four pieces, one design, one log',
          ],
        },
      },
      {
        check: {
          ask: 'You choose air-dry clay for your set. Which use is safe for the finished bowls?',
          replies: ['Serving soup', 'Holding keys and small things on a shelf', 'Serving cereal to a child'],
          right: 1,
          why: 'Air-dry clay is not waterproof and is not food safe, however it is painted. It suits display and dry storage. Food needs fired clay with a food-appropriate glaze.',
        },
      },
      { say: 'Write the brief first. It is a short page that says what the thing is for, how big, how it should look, and what it should cost.' },
      {
        say: 'You write it for yourself and for anyone who helps. A studio will ask you the same questions.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Use: who holds it, and what goes in it',
            'Fired size: width and height of each bowl',
            'Look: shape, texture, glaze or paint colors',
            'Budget: clay, glaze or paint, firing fee, tools',
            'Date: when the finished set will be photographed',
          ],
        },
      },
      { say: 'Now the size plan from Lesson 5. If a fired bowl is 4.5 inches across, divide by 0.90: the wet bowl is 5 inches. Check your clay’s own number first.' },
      {
        solve: {
          title: 'The wet height',
          prompt: 'Each fired bowl should be 4.5 inches across and 2.25 inches tall. Your clay shrinks 10 percent. What height do you make each bowl wet, in inches?',
          answer: 2.5,
          tolerance: 0.02,
          unit: 'inches',
          hints: [
            'Wet = fired ÷ 0.90.',
            'Divide 2.25 by 0.90.',
          ],
          solution: 'Wet height = 2.25 ÷ 0.90 = 2.5 inches. The width is 4.5 ÷ 0.90 = 5 inches wet. Check back: 2.5 × 0.90 = 2.25.',
          after: 'Put both wet sizes in your brief, so you can measure against them.',
        },
      },
      { say: 'Next, schedules. A schedule works backward from the date you want the finished set. Start there and subtract.' },
      {
        say: 'Kilns fire when they are full, drying cannot be hurried, and studios have queues. So the real timeline is longer than the making.',
        board: {
          title: 'A backward schedule (Route A)',
          lines: [
            'Week 1: make the four bowls and cover them',
            'Week 2: dry slowly to bone dry',
            'Week 3: bisque firing at the studio',
            'Week 4: glaze test, then the glaze firing',
            'Week 5: pick up, photograph, show',
          ],
        },
      },
      {
        check: {
          ask: 'Why plan a schedule backward from the finish date?',
          replies: [
            'It makes the clay dry faster',
            'It lets you skip the making log',
            'Drying and firing set the pace, so you find the real start date',
          ],
          right: 2,
          why: 'Drying and kilns cannot be rushed, so the finish date decides when you must begin. Starting from today and hoping tends to run out of time.',
        },
      },
      { say: 'Add one week of slack. Kilns break, studios close for holidays, a bowl cracks and needs replacing. A schedule with no slack is a wish.' },
      { say: 'Pick your studio now. Search for a community pottery studio, a continuing-education class or a ceramics supply shop that fires outside work.' },
      { say: 'Ask three questions: do you fire outside work, what do you charge, and how long does it take? Write down what they say in your brief.' },
      {
        explain: {
          ask: 'Explain in your own words what your project is, which route you chose, and what you will have at the end.',
          look: ['four', 'bowls', 'route', 'studio', 'set'],
          model: 'I am making a matched set of four small bowls. I chose the studio route, so a studio will fire them, and at the end I will have the set, a log and photographs.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a matched set of four small bowls, by route A (studio-fired) or route B (air-dry, display only).',
      'A one-page brief states use, fired size, look, budget and date, with the wet sizes worked out.',
      'Plan backward from the finish date, and add a week of slack.',
      'Air-dry clay is never food safe; never fire pottery clay in a kitchen oven.',
    ],
    words: [
      { term: 'route', means: 'the way you will finish the project: studio firing or air-dry clay' },
      { term: 'brief', means: 'a one-page description of what you will make and why' },
      { term: 'slack', means: 'extra time kept in a schedule for delays' },
      { term: 'milestone', means: 'a dated step in a schedule, such as bisque firing' },
    ],
    homework: {
      deed: 'Project step 1: write the brief, size plan and schedule',
      how: '1. Choose route A or B and say why.\n2. Write the one-page brief: use, fired size, look, budget and date.\n3. Work out the wet width and height with the shrink factor and the check line (air-dry clay: read the package; if it gives no number, make a test bar).\n4. Write a five-week backward schedule plus one slack week.\n5. For route A, message or call one studio or class and write down what they say about firing outside work, price and time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'art202-14',
    title: 'Project: make the set and keep a log',
    minutes: 12,
    goals: [
      'Make four pieces that match by weight and measurement',
      'Keep a making log that records each decision',
      'Dry the set evenly and slowly',
    ],
    steps: [
      {
        say: 'Today the plan meets clay. You use everything from Unit 2: wet inches, equal balls, a template, and slow even drying.',
        board: {
          title: 'ART 202 · Lesson 14: Make the set',
          lines: [
            'Four bowls, one design',
            'Weigh, measure, compare',
            'The making log',
            'Drying: where most sets are lost',
          ],
        },
      },
      { say: 'Start with a prototype. Make one bowl, look hard at it, change what you do not like, and only then make the set. The first bowl is a question.' },
      {
        say: 'Here is the order of work. Keep to it, and the set will match.',
        board: {
          title: 'Making the set',
          lines: [
            'Weigh four equal balls of clay; wedge each',
            'Make the first bowl; judge it against the brief',
            'Cut a card template of its profile',
            'Make the other three; compare each with the card',
            'Mark 1 to 4 under each base; cover loosely',
          ],
        },
      },
      { say: 'Pinch or coil is the easiest way to begin, since no wheel is needed. For very even sizes, press a slab over a form, with plastic wrap between.' },
      {
        check: {
          ask: 'Three bowls are 5 inches across. The fourth is 4.5 inches, and already leather-hard. What is the cleanest fix?',
          replies: [
            'Press it outward until it is 5 inches',
            'Remake the fourth bowl',
            'Trim the other three down to 4.5',
          ],
          right: 1,
          why: 'Leather-hard clay cannot be stretched without cracking, and you cannot trim width. Make a fresh bowl, which is why you weighed spare clay.',
        },
      },
      { say: 'Keep a making log from the first minute. A log is a notebook page with a line for each step: date, what you did, what you changed, what you noticed.' },
      {
        say: 'A log is not a diary. It is evidence of what happened, and it is how you stop making the same mistake.',
        board: {
          title: 'The making log',
          lines: [
            'Date and time; clay used and its weight',
            'What you did: method, tool, wall thickness',
            'What went wrong, and what you changed',
            'Photos: front and top of every piece',
            'Dryness: plastic, leather-hard or bone dry',
          ],
        },
      },
      { say: 'In a job, the log is how you show a boss, a client or a teacher what happened. In your life, it is how you learn from your own work.' },
      {
        solve: {
          title: 'The clay budget',
          prompt: 'You weigh four balls of clay, each 1 pound 4 ounces (1.25 pounds). Clay costs $2.40 a pound. What do the four balls cost, in dollars?',
          answer: 12,
          unit: 'dollars',
          hints: [
            'Four balls of 1.25 pounds is how many pounds?',
            'Multiply that by $2.40.',
          ],
          solution: '4 × 1.25 = 5 pounds. 5 × $2.40 = $12.00. Add a spare ball and the clay comes to $15.',
          after: 'Write the real cost in your budget. Spare clay is worth the money.',
        },
      },
      { say: 'Now drying, where most sets are lost. Cover each bowl loosely for the first day, then uncover a little more each day.' },
      {
        say: 'Turn each bowl over once, when it is leather-hard, so the base dries as well as the rim.',
        board: {
          title: 'Drying the set',
          lines: [
            'Day 1: loosely covered; check the rims',
            'Days 2 and 3: uncover more each day',
            'Turn each bowl over once when leather-hard',
            'Keep away from heaters, windows and drafts',
            'Bone dry: not cool on your cheek; about a week',
          ],
        },
      },
      {
        check: {
          ask: 'One bowl sits by a sunny window, and its rim starts to lift on that side. What caused it?',
          replies: [
            'Uneven drying: one side lost water faster',
            'Too much slip on the foot',
            'The clay was too fresh',
          ],
          right: 0,
          why: 'Sun dries one side faster than the other, so it shrinks more and lifts. Move the bowl to even light, and turn it every day.',
        },
      },
      { say: 'If a bowl cracks, do not hide it. Write it in the log, name what was uneven and make a replacement from your spare clay.' },
      { say: 'A log with a failure in it is more useful, and more honest, than one without. A reader trusts the maker who tells what went wrong.' },
      { say: 'Route B follows the same plan: even walls, equal sizes, slow drying away from heat. Air-dry clay cracks as easily as pottery clay.' },
      {
        note: {
          prompt: 'In your own words: write today’s log entry for making one bowl. Include the weight, what you did and what you noticed.',
          example: 'Clay 1.25 lb. Pinched the first bowl, walls about 3/8 inch, rim a bit thin on one side. Changed: pinched slower.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Make a prototype, then weigh four equal balls and check each bowl against a card template.',
      'Keep a making log: date, what you did, what went wrong, what you changed, dryness and photos.',
      'Cover loosely on day 1, uncover gradually, turn each bowl once, and keep it out of sun and drafts.',
      'If a bowl cracks, log it and remake it from your spare clay.',
    ],
    words: [
      { term: 'prototype', means: 'a first trial piece made to test a plan before the real set' },
      { term: 'profile', means: 'the outline of a piece seen from the side' },
      { term: 'making log', means: 'a dated record of what you did, changed and noticed' },
      { term: 'spare', means: 'an extra piece or lump of clay kept in case one is lost' },
    ],
    homework: {
      deed: 'Project step 2: make the set of four and start the log',
      how: '1. Weigh five equal balls of clay (one spare) and write the weight.\n2. Make one bowl first, judge it against your brief and change what you do not like.\n3. Cut a card template and make the other three, comparing each with the card.\n4. Scratch or write 1 to 4 under each base.\n5. Keep the log: one line for each step, with photos.\n6. Cover the bowls loosely and start drying them slowly, away from heat.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'art202-15',
    title: 'Project: measure, fix and glaze-test',
    minutes: 13,
    goals: [
      'Measure the set against the brief and find the piece that is off',
      'Make test tiles before glazing or painting the set',
      'Ask for a useful critique and choose one or two changes',
    ],
    steps: [
      {
        say: 'Your bowls are nearly bone dry. Before they meet a kiln or paint, check them. Fixes are cheap now and impossible after the glaze firing.',
        board: {
          title: 'ART 202 · Lesson 15: Check and improve',
          lines: [
            'Measure: size, weight, wall, rim',
            'Test tiles before the real glaze',
            'Critique: ask a specific question',
            'Choose one or two changes',
          ],
        },
      },
      { say: 'Compare each bowl with your brief and the template. Measure width and height, and weigh each one.' },
      { say: 'A big difference in weight is a big difference in wall thickness.' },
      {
        say: 'Use the same spot on each bowl every time, so that the numbers can be compared.',
        board: {
          title: 'Checking the set',
          lines: [
            'Width and height: same spot on every bowl',
            'Weight: dry weight on a kitchen scale',
            'Rim: sits level on a flat table; no rocking',
            'Foot: smooth, no sharp or rough edges',
            'Cracks: look from the side in raking lamp light',
          ],
        },
      },
      {
        check: {
          ask: 'One bowl, all four bone dry and equal in width, weighs 40 percent more than the others. What does that suggest?',
          replies: [
            'It was glazed too thickly',
            'Its walls or base are much thicker',
            'It has more air inside',
          ],
          right: 1,
          why: 'Equal size and unequal weight means unequal clay in the walls or the base. Thick clay dries slowly and is more likely to crack in the kiln.',
        },
      },
      {
        solve: {
          title: 'How well do they match',
          prompt: 'Your four bowls measure 5.0, 4.9, 5.1 and 5.0 inches across. The difference between the largest and the smallest is what percent of the average width of 5.0 inches?',
          answer: 4,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Largest minus smallest: 5.1 − 4.9.',
            'Divide that by 5.0 and multiply by 100.',
          ],
          solution: '5.1 − 4.9 = 0.2 inch. 0.2 ÷ 5.0 = 0.04, which is 4 percent. As a rule of thumb, under about 5 percent looks matched to the eye.',
          after: 'Now you have a number to put on a résumé line, not just a feeling.',
        },
      },
      { say: 'Next, test tiles. Make tiles from the same clay, and ask the studio to fire them with your bowls.' },
      { say: 'For paint, test the colors on a scrap of dried clay instead.' },
      {
        say: 'Never trust a color on the label. Raw glaze looks different from fired glaze, and paint differs on clay.',
        board: {
          title: 'Test before the real thing',
          lines: [
            'Glaze: a tile fired with your bowls',
            'Brush-on: two or three even coats, as the label says',
            'Paint: test on dried scrap, then seal',
            'Wipe the foot clean of glaze before firing',
            'Log: number each tile and its coats',
          ],
        },
      },
      { say: 'Pick one color plan for all four. A set is as much sameness of method as of shape.' },
      { say: 'Use the same glaze, the same number of coats, applied the same way.' },
      {
        check: {
          ask: 'A studio tells you to wipe the foot of every bowl before the glaze firing. Why?',
          replies: [
            'Glaze on the foot melts and fuses the bowl to the shelf',
            'It makes the bowl lighter',
            'It dries the clay faster',
          ],
          right: 0,
          why: 'Glaze is liquid glass at peak heat. Glaze on the foot welds the bowl to the kiln shelf and ruins both.',
        },
      },
      {
        lab: {
          title: 'Judging the set',
          at: 0,
          intro: 'Come to the demonstration table. Four bone dry bowls stand in a row, with a ruler, calipers, a kitchen scale and the card template.',
          steps: [
            {
              do: 'Lay the template against each bowl’s profile',
              see: 'Bowls 1, 2 and 4 follow the card. Bowl 3 is a little steep at the wall. You note it in the log and decide to leave it, since it is within the match.',
            },
            {
              do: 'Weigh the four bowls',
              ask: 'All four are bone dry. They weigh 200, 205, 198 and 310 grams. What does the 310 tell you?',
              replies: [
                'Its walls or base are thicker than the others',
                'It is the only one that is dry',
                'The scale is wrong for that bowl only',
              ],
              right: 0,
              why: 'Dry bowls of the same size should weigh nearly the same. A heavy one has more clay in it, so thicker walls or a thick base, which risks cracking in the kiln.',
            },
            {
              do: 'Set each bowl on the flat table and press the rim',
              ask: 'Bowl 2 rocks on the table. What is the likely cause?',
              replies: [
                'The foot is uneven or the base warped in drying',
                'The glaze is too thick',
                'The clay is too cold',
              ],
              right: 0,
              why: 'A rocking bowl has a foot that is not flat. The base warped as it dried. A slightly rough foot can be sanded gently outdoors with a mask, or trimmed when leather-hard.',
            },
            {
              do: 'Brush a test tile with the chosen glaze',
              see: 'You number the tile 1, note three coats in the log and set it on the shelf to go with the bowls.',
            },
          ],
          record: 'In your own words: which bowl is farthest from the brief, and what would you change?',
          after: 'Measure first, decide second. That is how a studio improves its work.',
        },
      },
      { say: 'Ask for a critique. Show your set to one person who will be honest.' },
      { say: 'Ask a specific question, not just do you like it.' },
      {
        say: 'Good questions: do these look like a set, which one would you pick up first, is anything awkward in the hand?',
        board: {
          title: 'Taking a critique',
          lines: [
            'Ask a specific question, not “do you like it?”',
            'Listen without defending; write down what is said',
            'Separate taste from fact: a rocking bowl is a fact',
            'Choose one or two changes, not twelve',
            'Thank them; it is a gift',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: list the one or two changes you will make to the set, and the evidence for each.',
          example: 'Remake bowl 4 (too heavy, 310 g) and flatten the foot of bowl 2. Evidence: the scale and the rocking test.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Measure width, height, dry weight, rim and foot at the same spots on every piece, and compare with the brief.',
      'Heavy and equal in size means thicker walls; a rocking bowl has an uneven foot.',
      'Make test tiles and log them before glazing the real set. One color plan, applied the same way.',
      'Ask a specific critique question, then choose one or two changes with evidence.',
    ],
    words: [
      { term: 'critique', means: 'an honest look at a work to say what works and what to change' },
      { term: 'test tile', means: 'a small glazed piece used to try a glaze before the real work' },
      { term: 'tolerance', means: 'how much a piece may differ from the plan and still match' },
      { term: 'foot', means: 'the base ring a pot stands on' },
    ],
    homework: {
      deed: 'Project step 3: measure the set, test, and get a critique',
      how: '1. Measure each bowl’s width and height at the same spots, and weigh each one when bone dry. Put the numbers in a table.\n2. Work out the percent difference between the largest and smallest width.\n3. Check each rim and foot on a flat table.\n4. Make a test tile (or a painted test on scrap) and log it.\n5. Show the set to one honest person with a specific question and write down their answer.\n6. Write the one or two changes you will make and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'art202-16',
    title: 'Project: finish, photograph and show it',
    minutes: 13,
    goals: [
      'Finish the set and photograph it with true size and color',
      'Describe the project for a résumé, a portfolio and an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'The set is nearly done. The last steps decide whether people see a finished project or a pile of pots.',
        board: {
          title: 'ART 202 · Lesson 16: Finish and show',
          lines: [
            'Finish: glaze or paint, fire or seal',
            'Photograph: clean, true color, with scale',
            'Say it: résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Finish by your plan. Route A: glaze all four the same way and let the studio fire them. Route B: paint and seal all four the same way.' },
      { say: 'When the bowls come back, check each for cracks, rough feet and glaze flaws. Write down every flaw in your log, even small ones.' },
      {
        check: {
          ask: 'A fired bowl comes back with a hairline crack through the glaze. Should it hold soup?',
          replies: [
            'Yes, if you wash it well',
            'No: cracks hold bacteria and the bowl can break',
            'Yes, if the soup is cool',
          ],
          right: 1,
          why: 'A crack in a fired bowl holds food and germs where washing cannot reach, and it can split under heat. Keep a cracked bowl for display.',
        },
      },
      {
        say: 'A good photograph is half the project. Do it before you wash or use the bowls, in plain light.',
        board: {
          title: 'Photographing a set',
          lines: [
            'Plain background: white or gray paper',
            'Soft daylight by a window; no flash',
            'All four in one frame, then a close-up of each',
            'One photo with a ruler to show the size',
            'A shot of the log and a test tile',
          ],
        },
      },
      { say: 'Shoot straight down from above, then again from a low angle at table height. Check that the screen color matches the real thing.' },
      {
        say: 'Now the words. A résumé or portfolio line says what you did, how, and the result. It does not say I like pottery.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: designed, built, tested, fired',
            'Say what: a matched set of four hand-built bowls',
            'Say how: wet-inch plan, test tiles, a making log',
            'Say the result: widths within 5 percent',
            'One or two lines; never more',
          ],
        },
      },
      { say: 'Be exact and honest. If a studio fired the work, say studio-fired. If it was air-dry clay, say so. Employers and clients notice, and they check.' },
      { say: 'A portfolio page is short: a title, the photos, a paragraph on the brief, a line on what went wrong and what you changed, and the size and materials.' },
      { say: 'In an interview someone may say, tell me about a project. Use three beats: the problem, what you did, and what you learned. Thirty seconds, then stop.' },
      {
        say: 'Practice it aloud until it sounds like you, not like a script.',
        board: {
          title: 'The thirty-second story',
          lines: [
            'Problem: I wanted a matched set on a small budget',
            'Action: planned in wet inches, weighed clay, kept a log',
            'Result: four bowls within 5 percent; one remade',
            'Lesson: measure early and dry slowly',
            'Stop. Let them ask.',
          ],
        },
      },
      {
        check: {
          ask: 'In a thirty-second project story, what belongs in the last beat?',
          replies: [
            'A list of every tool you used',
            'The price of the kiln',
            'What you learned or would do differently',
          ],
          right: 2,
          why: 'The last beat shows that you learn from your work. Tool lists and kiln prices are detail, and details belong in the middle.',
        },
      },
      {
        code: {
          title: 'Write your project’s two blurbs',
          kind: 'write',
          prompt: 'Write two short paragraphs: a one-line résumé entry for the bowl set, then a portfolio paragraph about the brief, what went wrong and what you changed.',
          starter: 'I like pottery and made some bowls.',
          tests: [
            { name: '45 to 130 words', words: [45, 130] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Says the number of pieces', uses: '\\bfour\\b', flags: 'i' },
            { name: 'Names the bowls or the set', uses: '\\b(bowls?|set)\\b', flags: 'i' },
            { name: 'Gives a measure, plan or log', uses: '\\b(percent|inches|inch|log|test|tile|brief)\\b', flags: 'i' },
          ],
          hints: [
            'Start the first paragraph with a verb such as designed, built or fired.',
            'In the second paragraph, say what went wrong and what you changed.',
            'Use a number: how many pieces, or how close the sizes were.',
          ],
          solution: 'Designed, hand-built and glazed a matched set of four small bowls, planned in wet inches and made to within 5 percent of one width.\n\nThe brief was four bowls for small things on a shelf, on a small budget. I weighed equal clay, kept a making log and used a card template. One bowl was too heavy, so I remade it. Next time I will check wall thickness earlier.',
          review: 'The professor looks for a verb first, a real number, honest detail on the one thing that went wrong and what was changed.',
          after: 'That is a project an employer or a gallery can read in thirty seconds.',
        },
      },
      { say: 'What next? Learn the wheel and throw the same set. Learn glaze testing and make your own colors. Or use clay to prototype designs for products.' },
      {
        say: 'Any of these builds on what you now know, and your making log tells you which problem you want to solve next.',
        board: {
          title: 'What to learn next',
          lines: [
            'A wheel class: throw a matching set of cups',
            'Glaze testing: line blends and your own colors',
            'Molds and slip casting for repeat work',
            'Figure sculpture and a maquette-to-metal project',
            'ART 301 Senior Studio for a body of work',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: name one thing you will make next, one skill you need for it and one person you will ask for help.',
          example: 'A set of four cups on the wheel. I need to center clay. I will ask the studio’s teacher for a drop-in lesson.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Finish all four the same way, then check each for cracks and flaws. A cracked fired bowl is for display only.',
      'Photograph in plain, soft light, from above and at an angle, with a ruler in one shot.',
      'A résumé line is a verb, what, how and a number. Be exact about studio firing and clay type.',
      'A thirty-second story has three beats: the problem, what you did, what you learned.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your best work, with photos and short notes' },
      { term: 'résumé', means: 'a one-page summary of your work, skills and projects' },
      { term: 'studio-fired', means: 'fired and glazed in a studio’s kiln rather than your own' },
      { term: 'blurb', means: 'a short written description of a project, for a résumé or portfolio' },
    ],
    homework: {
      deed: 'Project step 4: finish, photograph and write your two blurbs',
      how: '1. Finish the set: glaze or paint all four the same way, using your test tile, and have the studio fire them (route A), or seal them (route B).\n2. Check each piece for cracks and flaws and log every one.\n3. Photograph the set on plain paper in soft daylight, with one ruler photo.\n4. Write a one-line résumé entry and a short portfolio paragraph.\n5. Practice your thirty-second story aloud and record it on your phone, or write it out.\n6. Save the photos, log and blurbs in one folder.',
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
  {
    ask: 'A mug must be 3.6 inches tall after firing, and the clay shrinks 10 percent. How tall should you make it wet?',
    replies: ['3.24 inches', '4.0 inches', '3.96 inches', '4.4 inches'],
    right: 1,
    why: 'Wet = fired ÷ 0.90, so 3.6 ÷ 0.90 = 4.0 inches. Subtracting 10 percent goes the wrong way, and adding 10 percent (3.96) is the common slip.',
  },
  {
    ask: 'A plate dried face up on a bench and its edges curled upward. What would prevent it next time?',
    replies: [
      'Dry it in direct sun to speed it up',
      'Glaze it thickly before it dries',
      'Wedge the clay for longer',
      'Dry it slowly between boards and turn it over',
    ],
    right: 3,
    why: 'The exposed face dried and shrank first, curling the plate. Slow drying between boards, turned over, lets both faces lose water together.',
  },
  {
    ask: 'Why should a pot and its lid be made from the same clay and dried together?',
    replies: [
      'They shrink alike, so the fit measured wet stays when fired',
      'It makes the lid heavier',
      'It lets you skip the bisque firing',
      'It stops the glaze running',
    ],
    right: 0,
    why: 'Clay of the same dampness shrinks by the same percent. Lid and pot then keep their fit through drying and firing.',
  },
  {
    ask: 'A glaze recipe has 30 parts of whiting in a total of 100 parts. How much whiting goes in a 400 gram batch?',
    replies: ['30 g', '75 g', '120 g', '300 g'],
    right: 2,
    why: 'A 400 gram batch is 4 times the 100 part recipe, so 30 × 4 = 120 grams. Using 30 g is the common slip.',
  },
  {
    ask: 'Someone is hurt by a glaze chemical. Which section of its safety data sheet gives first-aid steps?',
    replies: ['Section 1, the product name', 'Section 4, first-aid measures', 'Section 7, storage', 'Section 13, disposal'],
    right: 1,
    why: 'Section 4 lists first-aid measures. Section 2 gives hazards and Section 8 gives protection, but first aid is Section 4.',
  },
  {
    ask: 'A shop buys your bowl at $18 wholesale. About what retail price will the shop charge?',
    replies: ['$9', '$18', '$27', '$36'],
    right: 3,
    why: 'A common rule is that retail is about double wholesale, so $18 becomes $36. Selling at the wholesale price would leave the shop no profit.',
  },
  {
    ask: 'You double the height, width and depth of a solid clay model and keep the material. How much heavier is the new piece?',
    replies: ['2 times', '4 times', '8 times', '6 times'],
    right: 2,
    why: 'Weight follows volume, and doubling all three lengths gives 2 × 2 × 2 = 8 times the volume, so 8 times the weight.',
  },
  {
    ask: 'You are planning a five-week project with a kiln firing in the middle. Why add a week of slack?',
    replies: [
      'Kilns, studios and clay cause delays, and a bowl may crack and need remaking',
      'It makes the clay stronger',
      'Studios charge less for slower work',
      'It lets you skip the test tile',
    ],
    right: 0,
    why: 'Real projects meet delays and failures. A week of slack means one setback does not ruin the date. A schedule with no slack is only a wish.',
  },
  {
    ask: 'Which résumé line best describes a finished clay project?',
    replies: [
      'Likes pottery and has made a few bowls',
      'Designed and hand-built a matched set of four bowls, with sizes within 5 percent',
      'Pottery projects, many',
      'Worked very hard on bowls for months',
    ],
    right: 1,
    why: 'A good line starts with a verb and says what, how many and a measured result. The other lines are vague, and vague lines do not persuade.',
  },
  {
    ask: 'You paint four air-dry clay bowls and a friend wants to serve soup in them. What is the honest advice?',
    replies: [
      'Fine if you wash them well afterwards',
      'Fine if the soup is only warm',
      'Use them for display, not food: air-dry clay is not waterproof or food safe',
      'Fine if a coat of glue is added inside',
    ],
    right: 2,
    why: 'Air-dry clay is not waterproof, and paint and sealer do not make it food safe. Food needs fired clay with a food-appropriate glaze.',
  },
];
