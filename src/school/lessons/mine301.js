// MINE 301 — Geology for Engineers. Professor Odalys Quintanar, the Bedrock Lab
// (the Survey Hall, Ironhold). Minerals, rocks and the rock cycle; faults, folds
// and the geologic map; ore deposits; exploration, drilling and sampling. Its
// stations: 0 the demonstration table (the clay fold, the maps), 1 the core
// samples (Luz: hand samples, the drill core of an ore body), 2 the drill model
// (Wendell: a core run). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mine301-1',
    title: 'Minerals, rocks and the rock cycle',
    minutes: 14,
    goals: [
      'Tell a mineral from a rock, and identify common minerals by simple tests',
      'Name the three rock families and what each one says about how it formed',
      'Follow a rock around the rock cycle and say why it matters to an engineer',
    ],
    steps: [
      {
        say: 'Welcome to Geology for Engineers. I am Professor Quintanar. Every mine and tunnel starts when a geologist and an engineer agree what the ground is.',
        board: {
          title: 'MINE 301 · Lesson 1: Minerals and rocks',
          lines: [
            'Minerals: the building blocks',
            'Tests you can do with a pocket kit',
            'Three families of rock',
            'The rock cycle, and why engineers care',
          ],
        },
      },
      {
        say: 'You know chemistry, so start there. A mineral is a natural solid with a set chemical makeup and an orderly crystal structure. It is not made by life.',
        board: {
          title: 'What is a mineral?',
          lines: [
            'Natural (not made in a factory)',
            'Solid, and inorganic',
            'A definite chemical composition, quartz = SiO₂',
            'Atoms in an orderly crystal structure',
            'A rock is a mix of minerals (or one mineral in bulk)',
          ],
        },
      },
      { say: 'Most of Earth’s crust is made of silicates, minerals built on silicon and oxygen. Quartz and feldspar are the two you will meet most.' },
      {
        say: 'In the field you cannot run a lab. You scratch it, rub it, look at it, and weigh it. Hardness first, on the Mohs scale of ten reference minerals.',
        board: {
          title: 'Mohs hardness',
          lines: [
            '1 talc · 2 gypsum · 3 calcite · 4 fluorite · 5 apatite',
            '6 orthoclase (feldspar) · 7 quartz · 8 topaz',
            '9 corundum · 10 diamond',
            'Fingernail about 2.5 · copper coin about 3.5',
            'Steel knife or glass about 5.5',
          ],
        },
      },
      { say: 'A harder mineral scratches a softer one. So if a sample scratches glass and your knife cannot scratch it, its hardness is above about 5.5.' },
      {
        check: {
          ask: 'A mineral is scratched by a copper coin but not by your fingernail. What is its hardness, roughly?',
          replies: ['Between 2.5 and 3.5', 'Between 3.5 and 5.5', 'Above 5.5', 'Below 2.5'],
          right: 0,
          why: 'Your fingernail (2.5) cannot scratch it, so it is harder than 2.5. The coin (3.5) can, so it is softer than 3.5. Calcite, at 3, fits.',
        },
      },
      { say: 'Other tests: streak, the color of the powder it leaves on a plate. Luster, whether it shines like metal or glass. And how it breaks.' },
      { say: 'Calcite splits along flat faces, called cleavage. Quartz breaks along curved, shell-like surfaces, called fracture. Mica peels into sheets.' },
      {
        lab: {
          title: 'Hand samples at the core table',
          at: 1,
          intro: 'Come over to the core samples. Luz has laid out hand samples and a pocket kit: nail, coin, glass, streak plate and a bottle of dilute acid.',
          steps: [
            {
              do: 'Test the clear glassy sample on glass',
              see: 'It scratches the glass easily, and your steel knife skates over it without a mark. It breaks in curved, shell-like chips. The streak is white. This is quartz.',
            },
            {
              do: 'Test the white soft sample with the coin and acid',
              ask: 'A copper coin scratches it, and a drop of dilute acid makes it fizz. What is it?',
              replies: ['Quartz', 'Calcite', 'Pyrite'],
              right: 1,
              why: 'Calcite is CaCO₃, hardness 3, so a coin scratches it. It fizzes in dilute acid as carbon dioxide escapes. Quartz would not fizz and could not be scratched.',
            },
            {
              do: 'Look at the brassy cubes',
              see: 'Shiny, brass-yellow cubes in a gray rock. Luz scrapes one on the streak plate: it leaves a greenish-black powder. The knife barely marks it.',
            },
            {
              do: 'Tell it from gold',
              ask: 'Which one test best separates this pyrite (fool’s gold) from real gold?',
              replies: ['Streak: gold leaves a yellow streak, pyrite greenish-black', 'Color: gold is yellower', 'Shape: gold forms cubes'],
              right: 0,
              why: 'Pyrite and gold can look alike by color. But the streak differs, and gold is soft (about 2.5 to 3) while pyrite is hard enough to resist a knife.',
            },
            {
              do: 'Pick up the pink-and-gray speckled rock',
              see: 'Coarse interlocking crystals you can see by eye: pink feldspar, gray glassy quartz and black flecks of mica. Luz names it granite, a rock, because it holds three minerals.',
            },
          ],
          record: 'In your own words: which two tests would you do first in the field, and why?',
          after: 'Hardness, streak, acid and a hand lens carry a geologist a long way. Keep the kit in your pocket.',
        },
      },
      {
        say: 'One more test uses numbers: density. Specific gravity compares a sample’s weight with the same volume of water. Weigh it in air, then in water.',
        board: {
          title: 'Specific gravity',
          lines: [
            'SG = W(air) ÷ ( W(air) − W(in water) )',
            'W(air) − W(water) = the weight of water it pushes aside',
            'Quartz about 2.65 · galena (lead ore) about 7.5',
            'Pyrite about 5.0 · gold about 19.3',
            'Heavy for its size often means metal',
          ],
        },
      },
      {
        solve: {
          title: 'Specific gravity of a sample',
          prompt: 'A rock sample weighs 78 g in air and 48 g when hung in water. Using `SG = W(air) ÷ (W(air) − W(water))`, what is its specific gravity?',
          answer: 2.6,
          tolerance: 0.05,
          hints: [
            'The water it pushes aside weighs 78 − 48 grams.',
            '78 − 48 = 30 g. Now divide 78 by 30.',
          ],
          solution: 'Weight of displaced water = 78 − 48 = 30 g. SG = 78 ÷ 30 = 2.6. That is close to quartz (2.65), so a quartz-rich rock is a good guess.',
          after: 'A number a student can measure with a scale and a bucket.',
        },
      },
      {
        say: 'Now rocks. Every rock belongs to one of three families, named for how it formed. The family tells you a lot about how it will behave.',
        board: {
          title: 'Three rock families',
          lines: [
            'Igneous: cooled from melt (granite, basalt)',
            'Sedimentary: grains or minerals laid down in layers',
            '   sandstone, shale, limestone, coal',
            'Metamorphic: changed by heat and pressure, never melted',
            '   marble, quartzite, slate, schist, gneiss',
          ],
        },
      },
      { say: 'Grain size shows cooling time. Slow cooling deep down makes coarse crystals, like granite. Fast cooling at the surface makes fine ones, like basalt.' },
      {
        check: {
          ask: 'A rock is made of tiny rounded sand grains cemented in flat layers, with a fossil shell in one layer. Which family?',
          replies: ['Igneous', 'Metamorphic', 'Sedimentary', 'It could be any of the three'],
          right: 2,
          why: 'Grains laid down in layers, and a fossil, point to sedimentary rock. Heat would have destroyed the fossil in igneous rock and distorted it in a metamorphic one.',
        },
      },
      {
        say: 'Rocks do not stay in one family. Weather breaks them, rivers carry the pieces, burial turns them to rock, heat changes them, and melting starts over.',
        board: {
          title: 'The rock cycle',
          lines: [
            'Magma cools → igneous rock',
            'Weathering and erosion → sediment',
            'Burial and cementing → sedimentary rock',
            'Heat and pressure → metamorphic rock',
            'Melting → magma. Any rock can take a shortcut.',
          ],
        },
      },
      { say: 'The cycle is why a limestone can become marble, and a shale slate. It also explains why one mountain can hold all three families side by side.' },
      {
        say: 'Why care, as an engineer? Granite is strong and abrasive on bits. Shale splits along its beds. Limestone dissolves, so it hides caves and sinkholes.',
      },
      {
        explain: {
          ask: 'In your own words: how does a rock’s grain size tell you how an igneous rock cooled?',
          look: ['slow', 'fast', 'crystal', 'coarse', 'fine', 'deep', 'surface'],
          model: 'Crystals need time to grow. Magma that cools slowly, deep underground, grows large coarse crystals, like granite. Magma that cools quickly at the surface has no time to grow them, so it is fine-grained, like basalt.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A mineral is a natural, inorganic solid with a set chemistry and crystal structure. A rock is a mix of minerals.',
      'Field tests: hardness (Mohs), streak, luster, cleavage or fracture, acid fizz, and specific gravity = W(air) ÷ (W(air) − W(water)).',
      'The three rock families are igneous, sedimentary and metamorphic, named for how they formed.',
      'The rock cycle links them. Rock type governs strength, abrasiveness, layering and caves, so it matters to every engineer.',
    ],
    words: [
      { term: 'mineral', means: 'a natural inorganic solid with a definite chemistry and an orderly crystal structure' },
      { term: 'Mohs scale', means: 'the ten-step scale of mineral hardness, from talc (1) to diamond (10)' },
      { term: 'streak', means: 'the color of a mineral’s powder, rubbed on an unglazed plate' },
      { term: 'cleavage', means: 'the way a mineral splits along flat faces' },
      { term: 'specific gravity', means: 'a sample’s weight compared with the same volume of water' },
      { term: 'igneous', means: 'rock that formed from cooled melt' },
      { term: 'sedimentary', means: 'rock formed from grains or minerals laid down and cemented, often in layers' },
      { term: 'metamorphic', means: 'rock changed by heat and pressure without melting' },
    ],
    homework: {
      deed: 'Identify five rocks or minerals near you with the pocket tests',
      how: 'Collect five different stones from a yard, a creek or a roadcut (leave private land alone). Test each: scratch it with a coin and a steel nail, check its streak on the back of a tile, note its color and grain, and put a drop of vinegar on it. Write what you found and guess the rock family. Check your guesses against a free mineral guide, such as Mindat or the USGS pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mine301-2',
    title: 'Structure: faults, folds and reading a map',
    minutes: 14,
    goals: [
      'Describe a layer’s attitude with strike and dip',
      'Tell normal, reverse and strike-slip faults, and anticlines from synclines',
      'Read a simple geologic map and compute a bed’s thickness and depth',
    ],
    steps: [
      {
        say: 'Rock layers start flat. They do not stay that way. Today is about how the ground gets tilted, folded and broken, and how you read it on a map.',
        board: {
          title: 'MINE 301 · Lesson 2: Structure',
          lines: [
            'Which layer is older? Two simple rules',
            'Strike and dip: a layer’s attitude',
            'Faults and folds',
            'The geologic map, and two calculations',
          ],
        },
      },
      {
        say: 'Two rules first. Superposition: in undisturbed layers, the oldest is at the bottom. Cross-cutting: whatever cuts across a rock is younger.',
        board: {
          title: 'Two rules for reading time',
          lines: [
            'Superposition: older layers lie beneath younger',
            'Cross-cutting: a fault or intrusion is younger than',
            '   the rock it cuts',
            'Unconformity: a gap in the record, where rock was',
            '   eroded away before newer layers were laid on',
          ],
        },
      },
      {
        say: 'A tilted layer takes two numbers. Strike is the compass direction of a level line along it. Dip is how steeply it tilts, at right angles to strike.',
        board: {
          title: 'Strike and dip',
          lines: [
            'Strike: direction of a horizontal line on the layer',
            'Dip: steepest angle down from horizontal',
            'Dip direction is 90° from the strike line',
            'Written N30°E, 45°SE: strike 30° east of north,',
            '   tilting down 45° toward the southeast',
          ],
        },
      },
      { say: 'Picture a roof. The ridge line is the strike. Water runs down the slope at right angles to it, and that slope’s steepness is the dip.' },
      {
        check: {
          ask: 'A layer strikes due north–south. Which directions can it dip?',
          replies: ['North or south', 'East or west', 'Any direction at all', 'Only up'],
          right: 1,
          why: 'Dip is at right angles to strike. A north–south strike means the dip direction is east or west. A layer cannot dip along its own strike line.',
        },
      },
      {
        say: 'Now faults, cracks along which rock has slipped. The block above an inclined fault is the hanging wall. The block below is the footwall.',
        board: {
          title: 'Three kinds of fault',
          lines: [
            'Normal: hanging wall moves DOWN (pulling apart)',
            'Reverse: hanging wall moves UP (squeezing together)',
            '   a low-angle reverse fault is a thrust',
            'Strike-slip: blocks slide sideways past each other',
            'The San Andreas is a strike-slip fault',
          ],
        },
      },
      { say: 'The names come from the mines. A miner could hang a lamp on the roof side, the hanging wall, and walk on the floor side, the footwall.' },
      {
        check: {
          ask: 'Rock on both sides is being squeezed by compression. The block above the fault slides up over the block below. What fault?',
          replies: ['Normal fault', 'Strike-slip fault', 'Reverse fault', 'No fault: this is a fold'],
          right: 2,
          why: 'Compression pushes the hanging wall up and over the footwall: a reverse fault. A normal fault comes from pulling apart, with the hanging wall dropping down.',
        },
      },
      {
        say: 'Squeezed rock can also bend without breaking. That is a fold. An arch is an anticline. A trough is a syncline.',
        board: {
          title: 'Folds',
          lines: [
            'Anticline: arch. Limbs dip AWAY from the axis.',
            '   oldest rock in the middle once eroded',
            'Syncline: trough. Limbs dip TOWARD the axis.',
            '   youngest rock in the middle',
            'Axis: the line along the fold’s crest or trough',
          ],
        },
      },
      { say: 'Folds and faults matter underground. A fault is often a weak, wet zone, and a tunnel that crosses one needs extra care.' },
      {
        lab: {
          title: 'Squeeze a clay mountain',
          at: 0,
          intro: 'Back to the demonstration table. Luz has colored modeling clay, a clear box and a wire. We will fold rock the slow way.',
          steps: [
            {
              do: 'Stack four colored layers, flat',
              see: 'Red goes down first, then yellow, green and blue on top. Flat layers in a clear box: the oldest is at the bottom, the youngest on top.',
            },
            {
              do: 'Squeeze it from both ends',
              see: 'The layers buckle into a wave: an arch where they bulge up, and a trough beside it where they sag. The layers stay connected, just bent.',
            },
            {
              do: 'Slice the top flat with the wire',
              see: 'This is erosion. Looking down on the flat cut you see stripes: red in the middle of the arch, then yellow, then green, then blue at both outer edges.',
            },
            {
              do: 'Read the arch',
              ask: 'Oldest rock, red, is in the middle, and the layers dip away from it. What kind of fold is this?',
              replies: ['Anticline', 'Syncline', 'Normal fault'],
              right: 0,
              why: 'Old rock in the core with limbs dipping away from the axis is an anticline. A syncline is the opposite: young rock in the core, limbs dipping inward.',
            },
            {
              do: 'Read the trough',
              ask: 'Over in the trough, blue (youngest) is in the middle and layers dip toward it. What is it?',
              replies: ['Anticline', 'Syncline', 'Unconformity'],
              right: 1,
              why: 'Youngest rock in the core, with limbs dipping toward the axis, is a syncline. Both folds came from the same squeeze.',
            },
          ],
          record: 'In your own words: how can stripes of rock on a flat map show you an arch or a trough?',
          after: 'That is how geologists see folds that are too big to see from the ground. The pattern gives it away.',
        },
      },
      {
        say: 'A geologic map is the ground seen from above, soil stripped off. Colors are rock units, lines are contacts, and small symbols give strike and dip.',
        board: {
          title: 'Reading a geologic map',
          lines: [
            'Color = rock unit · line = contact · symbol = strike and dip',
            'Flat beds: contacts follow the contour lines',
            'Vertical beds: contacts run straight, ignoring hills',
            'Tilted beds: contacts make V shapes across valleys,',
            '   the V usually pointing the way the beds dip',
          ],
        },
      },
      { say: 'Geologists also draw a cross-section: a slice straight down through the map, with each layer drawn to depth. Maps show the top, sections the below.' },
      { say: 'For an engineer the map answers practical questions. Where will the tunnel cross the fault? How deep is the coal seam under that farm?' },
      {
        solve: {
          title: 'True thickness of a bed',
          prompt: 'On flat ground, a sandstone bed dipping 30° crops out across a width of 120 m, measured at right angles to strike. Use `thickness = width × sin(dip)`. What is the true thickness?',
          answer: 60,
          tolerance: 0.5,
          unit: 'meters',
          hints: [
            'The sine of 30° is 0.5.',
            'Multiply the width, 120 m, by 0.5.',
          ],
          solution: 'sin 30° = 0.5. Thickness = 120 × 0.5 = 60 m. The outcrop looks 120 m wide, but because the bed is tilted, it is only 60 m thick.',
          after: 'The map width always overstates the thickness unless the bed is vertical.',
        },
      },
      { say: 'The same bed lets you ask depth. If you stand a known distance downdip from where it crops out, tan of the dip tells you how deep it lies below you.' },
      {
        solve: {
          title: 'Depth to a bed',
          prompt: 'A coal seam crops out at a hillside and dips 20° into the ground. How deep is it directly below a point 500 m from the outcrop, measured downdip on flat ground? Use `depth = distance × tan(dip)`; tan 20° = 0.364.',
          answer: 182,
          tolerance: 1,
          unit: 'meters',
          hints: [
            'Distance is 500 m, measured along the dip direction.',
            '500 × 0.364 = ?',
          ],
          solution: 'depth = 500 × tan 20° = 500 × 0.364 = 182 m. That is how a map and a protractor tell you how deep to drill for the seam.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you tell, from rocks on the map alone, whether you are looking at an anticline or a syncline?',
          look: ['oldest', 'youngest', 'dip', 'center', 'away', 'toward'],
          model: 'Look at which rocks are in the middle and which way the beds dip. Oldest rock in the middle with beds dipping away is an anticline. Youngest rock in the middle with beds dipping toward the center is a syncline.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Older layers lie below younger ones (superposition), and anything that cuts a rock is younger than it (cross-cutting).',
      'Strike and dip give a layer’s attitude. Dip is at right angles to strike, as in N30°E, 45°SE.',
      'Normal faults drop the hanging wall, reverse faults raise it, strike-slip faults slide sideways. Anticlines are arches, synclines are troughs.',
      'A bed’s true thickness is width × sin(dip) on flat ground. Its depth downdip is distance × tan(dip).',
    ],
    words: [
      { term: 'superposition', means: 'in undisturbed layers the oldest is at the bottom' },
      { term: 'strike', means: 'the compass direction of a horizontal line on a tilted layer' },
      { term: 'dip', means: 'how steeply a layer tilts down from horizontal, at right angles to strike' },
      { term: 'hanging wall', means: 'the block of rock above an inclined fault' },
      { term: 'footwall', means: 'the block of rock below an inclined fault' },
      { term: 'anticline', means: 'an arch-shaped fold with the oldest rock in its core' },
      { term: 'syncline', means: 'a trough-shaped fold with the youngest rock in its core' },
      { term: 'contact', means: 'the boundary between two rock units on a map' },
    ],
    homework: {
      deed: 'Find and sketch a rock structure in a roadcut or photo',
      how: 'Look for a roadcut, quarry wall or cliff near you, or search for a photo of one. Sketch it, mark the oldest layer, and note any tilting, folds or faults. If you can, measure the strike and dip with a phone compass app (hold the phone flat on the layer for the dip). Write one sentence that says which rule, superposition or cross-cutting, tells you the order of events.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mine301-3',
    title: 'Ore deposits and how they form',
    minutes: 14,
    goals: [
      'Define ore, grade and cutoff grade, and calculate contained metal',
      'Name the main kinds of ore deposit and how each one formed',
      'Read a drill core through an enriched copper deposit',
    ],
    steps: [
      {
        say: 'There is gold in seawater and copper in ordinary soil. So why do we not mine them? Because ore is not a kind of rock. It is an economic idea.',
        board: {
          title: 'MINE 301 · Lesson 3: Ore deposits',
          lines: [
            'Ore: rock that pays to mine',
            'Grade and cutoff grade',
            'How metal gets concentrated',
            'Reading a drill core',
          ],
        },
      },
      {
        say: 'Ore is rock that can be mined and processed at a profit. The valuable part is the ore mineral, the rest is gangue, and grade says how much there is.',
        board: {
          title: 'The words of ore',
          lines: [
            'Ore mineral: the part you want (chalcopyrite, CuFeS₂)',
            'Gangue: the worthless rock around it',
            'Grade: % for copper, grams per tonne (g/t) for gold',
            'Contained metal = tonnes of ore × grade',
            'Copper ore at 0.5% is ~80 times the crust’s average',
          ],
        },
      },
      { say: 'Many big copper mines run well under one percent. For every tonne of rock, you get a few kilograms of metal, and the other 995 kilograms is waste.' },
      {
        solve: {
          title: 'Contained metal',
          prompt: 'A deposit holds 10 million tonnes of ore at a grade of 0.5% copper. How many tonnes of copper does it contain? (0.5% = 0.005.)',
          answer: 50000,
          unit: 'tonnes of copper',
          accept: ['50,000 tonnes', '50000 t'],
          hints: [
            'Contained metal = tonnes of ore × grade, with the grade as a fraction.',
            '10,000,000 × 0.005 = ?',
          ],
          solution: '0.5% is 0.005. 10,000,000 t × 0.005 = 50,000 tonnes of contained copper. A mine recovers only part of it, so the real yield is smaller.',
        },
      },
      {
        say: 'Whether rock counts as ore depends on cost and price. The cutoff grade is the lowest grade that still pays for itself. Here is how to find it.',
        board: {
          title: 'Cutoff grade',
          lines: [
            'cutoff = cost per tonne ÷ (price × recovery)',
            'Cost $30 per tonne of rock mined and processed',
            'Copper $9,000 per tonne of metal · recovery 90%',
            'cutoff = 30 ÷ (9,000 × 0.9) = 0.0037 = 0.37%',
            'Price up → cutoff down → more rock becomes ore',
          ],
        },
      },
      {
        check: {
          ask: 'The price of copper falls and costs stay the same. What happens to the cutoff grade and to the ore?',
          replies: [
            'Cutoff falls, so there is more ore',
            'Cutoff rises, so some ore becomes waste',
            'Neither changes: ore is fixed by geology',
            'Cutoff rises, so there is more ore',
          ],
          right: 1,
          why: 'The cutoff is cost divided by price times recovery. A lower price makes the cutoff higher. Rock below it no longer pays, so it is waste. Same rock, changed economics.',
        },
      },
      {
        say: 'Now, how does metal get concentrated 80 times over? A deposit needs a source of metal, a way to move it, and a trap that drops it in one place.',
      },
      {
        say: 'There are a few main families. Learn the main ones, and you can guess the deposit from the setting.',
        board: {
          title: 'Families of ore deposit',
          lines: [
            'Magmatic: heavy crystals sink (chromite, platinum)',
            'Hydrothermal: hot water drops metal (veins, porphyry copper)',
            'Sedimentary: placers, banded iron, salt, coal',
            'Weathering: rain strips rock and leaves aluminum or nickel',
            'Each has a shape, and the shape sets how it is mined',
          ],
        },
      },
      { say: 'Magmatic deposits form as a big body of magma cools. Heavy minerals like chromite crystallize early and sink into layers, like sand in water.' },
      { say: 'Hydrothermal is the big one. Hot water, heated by magma, carries dissolved metals through cracks. As it cools or reacts, the metals fall out as veins.' },
      { say: 'A porphyry copper deposit is a giant version: thousands of tiny veinlets through a huge volume of rock. The grade is low, but the size is enormous.' },
      { say: 'Weathering makes deposits too. In warm, wet climates rain strips out soluble elements and leaves aluminum. That residue is bauxite, its main ore.' },
      { say: 'Placers: gold and other heavy grains settle where a stream slows. Banded iron formations settled in ancient seas, mostly over two billion years ago.' },
      { say: 'Shape sets the mining. Veins are narrow and steep, so they are mined underground. A big low-grade porphyry is mined from an open pit.' },
      {
        check: {
          ask: 'Heavy gold grains are found concentrated in the gravel of an old river bend, with no veins nearby. What kind of deposit?',
          replies: ['Magmatic', 'Placer', 'Porphyry copper', 'Banded iron formation'],
          right: 1,
          why: 'Heavy grains settle out where flowing water slows, so a river bend is a classic trap. This is a placer, a sedimentary concentration, not a vein.',
        },
      },
      {
        lab: {
          title: 'Reading a copper drill core',
          at: 1,
          intro: 'Come to the core samples. Luz has pulled the boxes from one hole through a copper deposit, top to bottom. We will read it like a book.',
          steps: [
            {
              do: 'Read the top boxes, down to 20 m',
              see: 'The rock is stained rusty red and brown, honeycombed with cavities where sulfide crystals once sat. Almost no copper remains. This is a leached cap: air and water dissolved the metal.',
            },
            {
              do: 'Read the boxes from 20 to 60 m',
              see: 'Fractures coated with a sooty blue-black mineral, chalcocite. The assays here are the richest in the hole, about 1.2% copper.',
            },
            {
              do: 'Trace the metal’s path',
              ask: 'Where did the copper in this rich zone come from?',
              replies: [
                'Dissolved from the cap above and carried down to be redeposited',
                'It rose from the magma far below',
                'It was there at the start, and the cap just never had any',
              ],
              right: 0,
              why: 'Rain and air oxidized the sulfides at the top, making acid that dissolved copper. It trickled down and dropped out below. Geologists call this supergene enrichment.',
            },
            {
              do: 'Read the boxes below 60 m',
              see: 'Thin veinlets of brassy, yellow chalcopyrite cut gray rock, with fresh unweathered sulfide throughout. The grade is lower, about 0.5%. This is the original ore.',
            },
            {
              do: 'Compute the first 60 m',
              ask: 'The leached cap, 0 to 20 m, assays 0.2% copper. The rich zone, 20 to 60 m, assays 1.2%. What is the average over the 60 m?',
              replies: [
                '0.70%, the simple average of 0.2 and 1.2',
                '0.87%, weighted by length',
                '1.20%, the best zone only',
              ],
              right: 1,
              why: 'Weight by length: (20 × 0.2 + 40 × 1.2) ÷ 60 = 52 ÷ 60 = 0.87%. A longer interval counts for more, so a simple average of the two is wrong.',
            },
          ],
          record: 'In your own words: why might an engineer pay more attention to the 20–60 m zone than to the original ore below it?',
          after: 'Three zones from one hole. Real porphyry coppers show exactly this pattern, so reading the core tells you where the money is.',
        },
      },
      {
        solve: {
          title: 'A cutoff grade of your own',
          prompt: 'It costs $24 to mine and process one tonne of rock. Copper sells for $8,000 per tonne of metal, and the plant recovers 90% of it. What is the cutoff grade as a percent? Use `cutoff = cost ÷ (price × recovery)`.',
          answer: 0.33,
          tolerance: 0.005,
          unit: '%',
          hints: [
            'Price × recovery = 8,000 × 0.9 = 7,200 dollars per tonne of copper in the rock.',
            '24 ÷ 7,200 = 0.00333. Convert to a percent.',
          ],
          solution: '8,000 × 0.9 = 7,200. 24 ÷ 7,200 = 0.00333, which is 0.33%. Rock grading below 0.33% costs more to treat than its copper brings.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “ore” an economic word rather than a geologic one?',
          look: ['price', 'cost', 'profit', 'cutoff', 'mine', 'same rock'],
          model: 'Ore is rock that can be mined at a profit, and that depends on metal prices and costs. If the price rises or costs fall, the cutoff grade drops and the same rock becomes ore. The geology did not change, only the economics.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ore is rock that can be mined at a profit. Contained metal = tonnes of ore × grade.',
      'Cutoff grade = cost per tonne ÷ (price × recovery). A falling price raises it and turns some ore into waste.',
      'Deposits need a source, a transport and a trap. The main families are magmatic, hydrothermal, sedimentary and weathering.',
      'A porphyry copper core often shows a leached cap, a rich enriched zone and lower-grade primary ore beneath.',
    ],
    words: [
      { term: 'ore', means: 'rock that can be mined and processed at a profit' },
      { term: 'gangue', means: 'the worthless rock and minerals mixed with the ore mineral' },
      { term: 'grade', means: 'the amount of valuable metal in ore: a percent, or grams per tonne for gold' },
      { term: 'cutoff grade', means: 'the lowest grade that still pays the cost of mining and processing' },
      { term: 'hydrothermal', means: 'formed by hot water carrying dissolved minerals through rock' },
      { term: 'placer', means: 'a deposit of heavy grains, such as gold, concentrated by flowing water' },
      { term: 'supergene enrichment', means: 'copper dissolved near the surface and redeposited lower down, making a richer zone' },
    ],
    homework: {
      deed: 'Compute the cutoff grade for a real metal from today’s price',
      how: 'Look up the current price of copper or gold from a free source (the USGS Mineral Commodity Summaries list prices and uses). Assume it costs $25 per tonne to mine and process rock and recovery is 90%. Work out the cutoff grade with the formula from class. Then see what happens to it if the price falls by 20%.',
      link: 'https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mine301-4',
    title: 'Exploration, drilling and sampling',
    minutes: 14,
    goals: [
      'Describe the stages of exploration, from map to drill hole',
      'Compare reverse-circulation and diamond core drilling',
      'Plan a drilling grid, compute core recovery and true width, and name the resource categories',
    ],
    steps: [
      {
        say: 'Most prospects never become mines. So exploration starts with the cheapest steps, and spends more only if the signs hold.',
        board: {
          title: 'MINE 301 · Lesson 4: Exploration',
          lines: [
            'Cheap steps first: maps, samples, surveys',
            'Drilling: chips or core',
            'Sampling and checking the assays',
            'How many holes, and how sure are we?',
          ],
        },
      },
      {
        say: 'It runs in stages. At each one, the money goes up and the area shrinks. At any stage the answer may be: stop.',
        board: {
          title: 'Stages of exploration',
          lines: [
            '1. Desk study: old maps, satellite data, known deposits',
            '2. Mapping and sampling soil and stream sediment',
            '3. Geophysical surveys over the best ground',
            '4. First drill holes, then closer-spaced drilling',
            '5. A resource estimate, then studies for a mine',
          ],
        },
      },
      { say: 'Geochemistry means sampling soil or stream sediment on a grid and assaying it. A patch with high metal is an anomaly, worth a second look.' },
      {
        say: 'Geophysics senses what is under the ground without digging. Each method responds to a different property of the rock.',
        board: {
          title: 'Geophysical methods',
          lines: [
            'Magnetics: magnetic minerals (magnetite, iron ore)',
            'Gravity: dense bodies, heavier than the rock around',
            'Induced polarization (IP): disseminated sulfide grains',
            'Electromagnetics: conductive massive sulfides',
            'Seismic: layers and structure',
          ],
        },
      },
      {
        check: {
          ask: 'You are looking for a body of magnetite, a strongly magnetic iron mineral, under thin cover. Which survey fits best?',
          replies: ['Seismic', 'Stream-sediment sampling', 'Magnetics', 'Induced polarization'],
          right: 2,
          why: 'A magnetic survey measures small changes in Earth’s field over the ground, and magnetite creates strong ones. IP is for sulfides that are spread through the rock.',
        },
      },
      {
        say: 'Then you drill, because only drilling shows what is down there. Reverse circulation, RC, blows broken chips up the middle of the rods.',
        board: {
          title: 'Two ways to drill',
          lines: [
            'RC: air hammer, chips blown up the rods. Fast, cheap.',
            '   You get a bag of chips every meter.',
            'Diamond core: a ring bit with diamonds cuts a solid',
            '   cylinder. Slower, costlier, shows structure.',
            'Core sizes: NQ 47.6 mm across, HQ 63.5 mm',
          ],
        },
      },
      { say: 'Chips tell you what rock and how much metal. Core tells you more: the veins, their angle, the cracks, how strong the rock is. Many programs use both.' },
      {
        lab: {
          title: 'A core run at the drill model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has set up a core barrel. We will drill a run, lay it out, and see how much came back.',
          steps: [
            {
              do: 'Lower the barrel and drill 3 m',
              see: 'The ring bit grinds down, and a cylinder of rock slides up inside a tube called the inner barrel. Water carries the cuttings out of the hole.',
            },
            {
              do: 'Raise it and lay the core in the tray',
              see: 'Wendell slides the core into a tray: a few long pieces, some broken bits, and a gap where it ground to powder. Wood blocks mark each meter of depth.',
            },
            {
              do: 'Measure what came back',
              ask: 'The run was 3.0 m. The pieces, fitted end to end, measure 2.7 m. What is the core recovery?',
              replies: ['10%', '27%', '90%'],
              right: 2,
              why: 'Recovery = core recovered ÷ length drilled = 2.7 ÷ 3.0 = 0.90, or 90%. Poor recovery can mean broken ground, and can bias the assays.',
            },
            {
              do: 'Cut the core lengthwise',
              see: 'A diamond saw splits each piece in half. One half goes in a bag to the lab. The other half stays in the tray, labeled with its depth, as a permanent record.',
            },
            {
              do: 'Ask why one half stays behind',
              ask: 'Why keep the other half of the core instead of sending it all to the lab?',
              replies: [
                'To re-check, re-log and repeat the assay if needed',
                'To save money on assays only',
                'The lab can only accept half',
              ],
              right: 0,
              why: 'The kept half is the record. If an assay looks wrong, or a new geologist asks a question years later, the rock is still there to look at.',
            },
          ],
          record: 'In your own words: what could go wrong if only 50% of the core in a rich zone was recovered?',
          after: 'Sampling is where a lot of mistakes begin. Good drillers and good logging are worth their cost.',
        },
      },
      {
        say: 'Samples go to a lab for assay. A good program slips in controls: standards of known grade, blanks with nothing in them, and duplicates.',
      },
      { say: 'If a blank comes back with gold in it, samples are being contaminated. If a standard reads wrong, the lab’s results are off. Never skip them.' },
      { say: 'Every meter of core is logged: rock type, veins, breaks and alteration, and a photo of each tray. Do it the same day, while the rock is fresh.' },
      {
        say: 'One more trap. Drill holes are rarely at right angles to a vein, so the length in the hole is longer than the real width of the ore. Correct for it.',
        board: {
          title: 'True width',
          lines: [
            'Downhole length = how much hole is in the ore',
            'β = angle between the hole and the vein’s plane',
            'True width = downhole length × sin β',
            'β = 90° (hole square to the vein): no correction',
            'Smaller β: the hole runs more along the vein',
          ],
        },
      },
      {
        solve: {
          title: 'True width of a vein',
          prompt: 'A drill hole passes through a vein for 8.0 m of hole. The hole meets the vein’s plane at 30°. Using `true width = downhole length × sin β`, what is the true width of the vein?',
          answer: 4,
          tolerance: 0.05,
          unit: 'meters',
          hints: [
            'β is 30°, and sin 30° = 0.5.',
            '8.0 × 0.5 = ?',
          ],
          solution: 'sin 30° = 0.5. True width = 8.0 × 0.5 = 4.0 m. Reporting 8 m would double the thickness of the ore.',
          after: 'This is why a drill hole is planned to meet the vein as squarely as it can.',
        },
      },
      {
        say: 'How many holes? It depends on how sure you must be. Wide spacing gives a rough picture, closer spacing a firmer one. Categories reflect that.',
        board: {
          title: 'Resource categories',
          lines: [
            'Inferred: wide spacing, the least confidence',
            'Indicated: closer, enough to plan a mine',
            'Measured: closest, the most confidence',
            'Reported under rules (e.g. SEC S-K 1300 in the U.S.)',
            'Reserves: the part shown to be mineable at a profit',
          ],
        },
      },
      { say: 'A resource is not a promise. Only when mining, processing, cost and law have been studied does part of it become a reserve.' },
      {
        check: {
          ask: 'Holes are drilled 400 m apart in a first pass, then 50 m apart in the best part. How do the resource categories change?',
          replies: [
            'Nothing changes: category depends on the ore’s grade',
            'The tightly drilled part can rise from inferred to indicated or measured',
            'The tightly drilled part drops to inferred',
            'The whole deposit becomes a reserve',
          ],
          right: 1,
          why: 'Categories follow confidence in the geology, which grows as holes get closer. A grade does not set the category. Reserves also need an economic study.',
        },
      },
      {
        solve: {
          title: 'Budget a drilling grid',
          prompt: 'You plan holes on a square grid, 100 m apart, covering 800 m by 400 m, with a hole on each grid point (both edges included). Each hole is 300 m deep and drilling costs $120 per meter. What is the total drilling cost in dollars?',
          answer: 1620000,
          unit: 'dollars',
          accept: ['$1.62 million', '1.62 million'],
          hints: [
            'Holes along 800 m at 100 m apart: 800 ÷ 100 + 1 = 9. Across 400 m: 400 ÷ 100 + 1 = 5.',
            '9 × 5 = 45 holes. 45 × 300 m = 13,500 m of drilling. Now multiply by $120.',
          ],
          solution: 'Grid points: (800 ÷ 100 + 1) × (400 ÷ 100 + 1) = 9 × 5 = 45 holes. Total meters = 45 × 300 = 13,500 m. Cost = 13,500 × $120 = $1,620,000.',
          after: 'Over a million and a half. Now you see why exploration programs start with fewer holes, and spend more only as hope grows.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the exploration stages in order, and say why the cheapest ones come first.',
          example: 'Desk study, soil samples, geophysics, drilling. The cheap steps narrow the area before the costly ones.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Exploration runs from cheap to costly: desk study, mapping and sampling, geophysics, then drilling. At any stage the answer may be to stop.',
      'RC drilling gives chips fast and cheap. Diamond core is costlier but shows structure. Core recovery = recovered ÷ drilled.',
      'Control samples (standards, blanks, duplicates) check the lab. True width = downhole length × sin β.',
      'Closer drilling raises confidence: inferred, then indicated, then measured resources. Reserves also need an economic study.',
    ],
    words: [
      { term: 'anomaly', means: 'a reading well above the background, worth a closer look' },
      { term: 'assay', means: 'a lab measurement of how much metal a sample contains' },
      { term: 'reverse circulation (RC)', means: 'drilling that blows rock chips up the center of the rods to the surface' },
      { term: 'diamond core drilling', means: 'drilling that cuts a solid cylinder of rock with a diamond ring bit' },
      { term: 'core recovery', means: 'the length of core recovered divided by the length drilled' },
      { term: 'true width', means: 'the real thickness of a vein or bed, corrected for the angle of the hole' },
      { term: 'resource', means: 'a mineral deposit estimated with confidence, ranked inferred, indicated or measured' },
    ],
    homework: {
      deed: 'Plan a drilling grid for a fictional deposit and cost it',
      how: 'Sketch a deposit 600 m by 300 m on graph paper. Choose a grid spacing, a hole depth and a price per meter (use $100 to $150). Count the holes, total meters and total cost. Then redo it at half the spacing. How much more does it cost, and what would you gain in confidence?',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mine301-5',
    title: 'Identify rocks and minerals with a field key',
    minutes: 13,
    goals: [
      'Work from luster, hardness and cleavage to a mineral’s name, one test at a time',
      'Name a common rock from its texture, grain and layering',
      'Avoid the usual mistakes: weathered faces, aggregates and color alone',
    ],
    steps: [
      {
        say: 'Unit one gave you the tests. Unit two is practice, until they are second nature. Today you identify unknown samples the way a field geologist does.',
        board: {
          title: 'MINE 301 · Lesson 5: A field key',
          lines: [
            'One mineral, or several? Decide first',
            'Test in a sensible order, narrowing each time',
            'Name the rock from texture and grain',
            'Three mistakes, and how to check yourself',
          ],
        },
      },
      { say: 'First question, always: is this one mineral or several? If you can see different grains with a hand lens, it is a rock, and you name the rock.' },
      {
        say: 'For a single mineral, go in order. Luster splits the pile at once. Then hardness, then cleavage or fracture, then streak, then acid.',
        board: {
          title: 'A key for five common minerals',
          lines: [
            'Metallic, soft, cubes, very heavy: galena',
            'Metallic, brassy, hard, greenish-black streak: pyrite',
            'Glassy, hardness 7, no cleavage: quartz',
            'Hardness 3, fizzes in acid: calcite',
            'Hardness 6, two cleavages near 90°: feldspar',
          ],
        },
      },
      { say: 'Color comes last, because it lies. Quartz can be clear, white, pink or purple. Streak and hardness do not change nearly so much.' },
      {
        check: {
          ask: 'A gray, metallic mineral breaks into cubes, is soft enough for a coin and feels very heavy for its size. Which is it?',
          replies: ['Pyrite', 'Quartz', 'Calcite', 'Galena'],
          right: 3,
          why: 'Soft, metallic, cubic cleavage and a specific gravity near 7.5 make galena, the main lead ore. Pyrite is brassy and hard enough to resist a knife.',
        },
      },
      {
        say: 'Rocks ask about texture first. Interlocking crystals, no layers: igneous. Cemented grains: sedimentary. Bands or aligned sheets: metamorphic.',
        board: {
          title: 'Naming a rock',
          lines: [
            'Coarse crystals, pale: granite · dark: gabbro',
            'Fine, dense, dark, no visible grains: basalt',
            'Cemented sand grains: sandstone',
            'Soft, splits in thin layers: shale · harder, rings: slate',
            'Light and dark bands: gneiss · fizzes: limestone',
          ],
        },
      },
      {
        say: 'Three mistakes spoil most identifications. Mistake one: testing a weathered surface. Rock grows a rind of rust and crust. Break a fresh face first.',
        board: {
          title: 'Three common mistakes',
          lines: [
            '1. Testing a weathered rind, not a fresh face',
            '2. Scratching a rock when you should test one grain',
            '3. Naming by color alone',
            'Safety glasses on, bystanders clear, when you break rock',
          ],
        },
      },
      { say: 'Many parks forbid hammering and collecting. Obey the signs. Where you may not break rock, look at a natural fresh break, or a creek-washed surface.' },
      { say: 'Mistake two: scratching a rock instead of a grain. A rock made of loose grains can crumble under a nail and fool you. Test one single crystal.' },
      { say: 'Mistake three: naming by color. Granite can be pink or gray. Limestone can be nearly black. Color is a clue, never the answer.' },
      {
        lab: {
          title: 'Four unknown trays',
          at: 1,
          intro: 'Come over to the core samples. Luz has four unlabeled trays, a hand lens, a nail, a coin, glass and a dropper of dilute acid. Name each one.',
          steps: [
            {
              do: 'Tray A: break a fresh face and look',
              see: 'A brown rind comes away. Inside, a speckled gray rock of interlocking white, gray and black crystals, no layers, no fizz. Igneous, coarse: granite family.',
            },
            {
              do: 'Tray B: scratch it and add acid',
              ask: 'Fine gray rock, scratched by a nail, fizzes in acid, holds shell fragments. Which rock?',
              replies: ['Basalt', 'Limestone', 'Quartzite'],
              right: 1,
              why: 'Fizzing means carbonate, and shells say sedimentary. Fine-grained, soft carbonate rock with shells is limestone. Basalt and quartzite would not fizz.',
            },
            {
              do: 'Tray C: look for layers and tap it',
              see: 'Dark rock that splits into thin flat sheets and rings faintly when tapped. A fingernail cannot scratch it. Luz calls it slate: metamorphosed shale.',
            },
            {
              do: 'Tray D: apply the key to a vein mineral',
              ask: 'White, glassy, no cleavage, scratches the glass, no fizz. Which mineral?',
              replies: ['Calcite', 'Gypsum', 'Quartz'],
              right: 2,
              why: 'Scratching glass means hardness above 5.5, and no fizz rules out calcite. Glassy, hard, with no cleavage is quartz. Gypsum is far too soft.',
            },
          ],
          record: 'In your own words: which test settled each tray, and which test would you not trust alone?',
          after: 'Break fresh, test a grain, use two tests that agree. That is the whole method.',
        },
      },
      {
        check: {
          ask: 'You scratch a crumbly sandstone with a nail and it leaves a groove. Does that mean its minerals are soft?',
          replies: ['Yes, sandstone is a soft mineral', 'No: you scraped loose grains, so test one single grain', 'Yes, because rocks have a hardness', 'No: nails cannot scratch anything'],
          right: 1,
          why: 'A rock is many grains held together. A nail can pry grains loose even when each grain is hard quartz. Test hardness on one crystal, not on the aggregate.',
        },
      },
      {
        say: 'Density settles close calls. Galena and pyrite can both look metallic, but their specific gravities are far apart. Weigh it in air, then in water.',
      },
      {
        solve: {
          title: 'Identify by specific gravity',
          prompt: 'A metallic gray mineral weighs 90 g in air and 78 g in water. Using `SG = W(air) ÷ (W(air) − W(water))`, what is its specific gravity? (Galena is about 7.5.)',
          answer: 7.5,
          tolerance: 0.1,
          hints: [
            'Displaced water weighs 90 − 78 grams.',
            '90 − 78 = 12 g. Divide 90 by 12.',
          ],
          solution: 'Displaced water = 90 − 78 = 12 g. SG = 90 ÷ 12 = 7.5. That matches galena, the lead ore, and is far above pyrite at about 5.',
          after: 'Two independent tests that agree. That is a confident call.',
        },
      },
      { say: 'Check your own work this way: if two tests disagree, do not average them. Retest on a fresh face. One test that disagrees is telling you something.' },
      { say: 'Label as you go: sample number, place, depth, your tests, your name. Luz throws out unlabeled samples. A rock with no place is just a rock.' },
      { say: 'It matters to engineers. Quartz-rich rock wears out drill bits. Clay-rich shale can swell when wet. Naming the rock is the first step of a risk list.' },
      {
        note: {
          prompt: 'Write the order you would test an unknown mineral in, and why color comes last.',
          example: 'Luster, hardness, cleavage, streak, acid, specific gravity. Color varies too much within one mineral, so it only supports the other tests.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Decide first whether it is one mineral or a rock. Then test in order: luster, hardness, cleavage or fracture, streak, acid.',
      'Name a rock from texture and grain: interlocking crystals, cemented grains, or bands and sheets.',
      'Break a fresh face, test a single grain, and never name a rock by color alone.',
      'Two independent tests that agree make a confident call. If two disagree, retest.',
    ],
    words: [
      { term: 'luster', means: 'how a mineral’s surface shines: metallic, glassy, dull or earthy' },
      { term: 'hand lens', means: 'a small magnifier, usually 10×, that every field geologist carries' },
      { term: 'texture', means: 'the size, shape and arrangement of the grains or crystals in a rock' },
      { term: 'fresh face', means: 'a newly broken surface, free of weathering' },
      { term: 'aggregate', means: 'many grains held together, as in a rock' },
    ],
    homework: {
      deed: 'Write a one-page rock key and test it on three unknown stones',
      how: '1. On a page, draw a flowchart key for five rocks or minerals you can find nearby (for example quartz, calcite, granite, sandstone, shale). Use tests only: hardness with a coin and nail, vinegar on a pinch of scratched powder (it fizzes calcite only weakly), grain, layers.\n2. Ask a family member or friend to pick three stones from a place where collecting is allowed, such as their own yard, without telling you anything.\n3. Run each through your key on a fresh face or a natural fresh break, and write your answer, your tests, and how sure you are.\n4. Fix the key where it failed. Keep the page and the three notes.',
      link: 'https://www.mindat.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mine301-6',
    title: 'Three-point problems and apparent dip',
    minutes: 13,
    goals: [
      'Find strike and dip of a layer from three drill-hole elevations',
      'Convert true dip to the apparent dip a slanted cross-section shows',
      'Catch the usual slips: collar versus contact elevation, units and sketches',
    ],
    steps: [
      {
        say: 'At work you seldom put a compass on the layer. You get three drill holes that hit it at different elevations, and from those you find the plane.',
        board: {
          title: 'MINE 301 · Lesson 6: Three points',
          lines: [
            'Three holes, one layer, one plane',
            'Strike from a level line, dip from rise over run',
            'Apparent dip in a slanted section',
            'The slips that spoil the answer',
          ],
        },
      },
      { say: 'Three points not in a line define exactly one plane. If three holes each hit the top of a coal seam, you know the seam’s elevation at three places.' },
      {
        say: 'The method is the same every time. Find a level line along the layer. That is the strike. Then measure how fast it drops at right angles.',
        board: {
          title: 'The three-point method',
          lines: [
            '1. Rank the holes by contact elevation: high, middle, low',
            '2. Find the point on the high–low line at the middle height',
            '3. Join it to the middle hole: that is the strike line',
            '4. Dip direction: toward the low side, square to strike',
            '5. tan(dip) = drop ÷ distance square to strike',
          ],
        },
      },
      { say: 'Here is a case. Holes A and B hit the seam at 300 m elevation, 200 m apart east to west. Hole C hits it at 240 m, 120 m south of that line.' },
      {
        say: 'A and B are at the same height, so the line AB is level: strike runs east–west. C is lower by 60 m, over 120 m at right angles to strike.',
        board: {
          title: 'Worked case',
          lines: [
            'A 300 m · B 300 m · C 240 m (elevation of the seam)',
            'AB is level: strike east–west',
            'C is 60 m lower, 120 m south of AB',
            'tan(dip) = 60 ÷ 120 = 0.5 → dip = 26.6°',
            'Result: strike E–W, dip 26.6° south',
          ],
        },
      },
      {
        check: {
          ask: 'Two holes hit the same seam at the same elevation, 500 m apart east–west. What does the line between them show?',
          replies: ['The strike direction', 'The dip direction', 'The true thickness', 'Nothing without a third hole'],
          right: 0,
          why: 'Two points at the same elevation on one plane make a level line, and a level line is the strike. The third hole is needed only for the dip.',
        },
      },
      {
        solve: {
          title: 'Dip from three holes',
          prompt: 'Holes A and B hit a seam at 500 m elevation. Hole C hits it at 440 m, 150 m from line AB, measured at right angles. Use `tan(dip) = drop ÷ distance`. What is the dip in degrees?',
          answer: 21.8,
          tolerance: 0.3,
          unit: 'degrees',
          hints: [
            'The drop is 500 − 440 = 60 m, over 150 m.',
            '60 ÷ 150 = 0.4. Now take the arctangent (tan⁻¹ on a calculator).',
          ],
          solution: 'Drop = 60 m. tan(dip) = 60 ÷ 150 = 0.4. dip = arctan 0.4 = 21.8°.',
          after: 'Three numbers from a drill log gave you the layer’s tilt.',
        },
      },
      { say: 'Often no two holes match, so you interpolate. Take heights of 400, 300 and 200 m. The middle one is exactly halfway between high and low in height.' },
      {
        check: {
          ask: 'High hole 400 m, low hole 200 m, 600 m apart. Where on that line is the 300 m elevation point?',
          replies: ['150 m from the high hole', '300 m from the high hole', '450 m from the high hole', '300 m from the low hole only'],
          right: 1,
          why: '300 m is halfway between 400 and 200 in height, so on a flat plane it is halfway along the line: 300 m from either end. The strike line runs from there to the middle hole.',
        },
      },
      {
        say: 'Now a section. It rarely runs square to strike. Cut at a slant and the layers look flatter than they are. That flatter number is the apparent dip.',
        board: {
          title: 'Apparent dip',
          lines: [
            'True dip: the steepest tilt, square to strike',
            'α = angle between the section line and the strike',
            'tan(apparent) = tan(true) × sin(α)',
            'α = 90°: apparent = true · α = 0°: layers look flat',
            'Draw sections square to strike when you can',
          ],
        },
      },
      { say: 'Why it matters: an engineer drawing a tunnel profile along a diagonal road line would otherwise draw the beds flatter than they really are.' },
      {
        solve: {
          title: 'Apparent dip',
          prompt: 'Beds dip 40° true. A section line meets the strike at 30°. Use `tan(apparent) = tan(true) × sin(α)`, with tan 40° = 0.839. What is the apparent dip in degrees?',
          answer: 22.8,
          tolerance: 0.3,
          unit: 'degrees',
          hints: [
            'sin 30° = 0.5. Multiply 0.839 by 0.5.',
            '0.839 × 0.5 = 0.4195. Take the arctangent of that.',
          ],
          solution: 'tan(apparent) = 0.839 × 0.5 = 0.4195. apparent = arctan 0.4195 = 22.8°. The section shows 22.8° where the true dip is 40°.',
        },
      },
      {
        check: {
          ask: 'A section line runs exactly along the strike of the beds. What apparent dip does it show?',
          replies: ['Equal to the true dip', '90°', '0°: the beds look flat', 'Half the true dip'],
          right: 2,
          why: 'Along strike the layer is level, so α = 0° and sin α = 0. A section along strike shows flat beds, however steeply they truly dip.',
        },
      },
      { say: 'Slip one: holes report depth to the contact, not elevation. Elevation of the contact is the collar elevation minus the depth, for a vertical hole.' },
      { say: 'Slip two: degrees against percent grade, and a calculator left in radians. Slip three: a fault between the holes breaks the one-plane assumption.' },
      { say: 'The sketch check: draw the holes in section. A dip over 90° or a negative one means something is wrong. Find it before you report.' },
      { say: 'And keep your units straight: elevations and distances in the same unit, meters with meters. Mixing feet and meters wrecks a dip.' },
      {
        note: {
          prompt: 'Write the steps of the three-point method in your own words, and the slip you are most likely to make.',
          example: 'Rank by contact elevation, find the level line, drop square to it, take the arctangent. My slip: using collar elevation.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Three holes on one layer give a plane. Two equal contact elevations make the strike line.',
      'tan(dip) = drop ÷ distance square to strike. Elevation of a contact is collar elevation minus depth.',
      'In a slanted section, tan(apparent) = tan(true) × sin(α). Along strike the beds look flat.',
      'Sketch every answer. A dip over 90°, or a fault between holes, means the method does not apply.',
    ],
    words: [
      { term: 'collar', means: 'the point where a drill hole starts at the surface' },
      { term: 'contact elevation', means: 'the height above sea level where a hole meets a layer’s boundary' },
      { term: 'interpolate', means: 'to estimate a value between two known ones' },
      { term: 'apparent dip', means: 'the tilt a layer shows in a section not square to strike' },
      { term: 'arctangent', means: 'the angle whose tangent is a given number (tan⁻¹)' },
    ],
    homework: {
      deed: 'Solve three three-point problems from a topographic map or your own data',
      how: '1. Open a free topographic map of your area (the USGS TopoView or any map app with contour lines).\n2. Pick three points that are not in a line, and write down each one’s elevation. Pretend each is where a drill hole hit one tilted layer.\n3. Find the strike line and the dip with the three-point method. Repeat for two more sets of three points.\n4. Sketch each result and check that no dip is over 90°. Save the page with your working.',
      link: 'https://ngmdb.usgs.gov/topoview/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mine301-7',
    title: 'Faults in drill holes and cross-sections',
    minutes: 14,
    goals: [
      'Work out the throw, heave and slip of a dip-slip fault',
      'Predict what a vertical drill hole shows crossing a normal or reverse fault',
      'Draw a simple cross-section and check that it makes sense',
    ],
    steps: [
      {
        say: 'In unit one, faults were pictures. At work they arrive as numbers: a seam that suddenly lies 20 meters lower, or a hole that crosses one layer twice.',
        board: {
          title: 'MINE 301 · Lesson 7: Faults as numbers',
          lines: [
            'Slip, throw and heave',
            'What a drill hole sees at a fault',
            'Drawing a cross-section',
            'Checks that catch drawing errors',
          ],
        },
      },
      {
        say: 'Slip is the movement along the fault plane. Throw is its vertical part. Heave is its horizontal part. Together they make a right triangle.',
        board: {
          title: 'Slip, throw and heave',
          lines: [
            'Slip: movement along the fault plane',
            'Throw = slip × sin(fault dip)',
            'Heave = slip × cos(fault dip)',
            'Throw² + heave² = slip²',
            'Throw is the offset a seam or drill hole shows',
          ],
        },
      },
      { say: 'Suppose a flat seam is 20 m lower across a fault that dips 60°. The throw is 20 m. The slip is 20 ÷ sin 60° = 23.1 m. The heave is 11.5 m.' },
      {
        check: {
          ask: 'A fault dips 45° and its slip is 10 m. How much throw does it have?',
          replies: ['14.1 m', '10 m', '5 m', '7.1 m'],
          right: 3,
          why: 'Throw = slip × sin 45° = 10 × 0.707 = 7.1 m. Dividing by the sine instead, 14.1 m, runs the formula backward from slip to throw.',
        },
      },
      {
        solve: {
          title: 'Slip from throw',
          prompt: 'A flat coal seam is 15 m lower on one side of a normal fault that dips 70°. Use `slip = throw ÷ sin(dip)`, with sin 70° = 0.940. What is the slip?',
          answer: 16,
          tolerance: 0.3,
          unit: 'meters',
          hints: [
            'The throw is 15 m and the fault dip is 70°.',
            '15 ÷ 0.940 = ?',
          ],
          solution: 'slip = throw ÷ sin(dip) = 15 ÷ 0.940 = 16.0 m. Rock on one side moved 16 m along the fault plane to drop the seam 15 m.',
        },
      },
      {
        say: 'Now the drill hole. A vertical hole through a normal fault skips part of the layers. Through a reverse fault, it meets some of them twice.',
        board: {
          title: 'What a vertical hole sees',
          lines: [
            'Normal fault: part of the sequence is missing',
            'Reverse fault: part of the sequence repeats',
            'A missing or repeated layer in a log: look for a fault',
            'Compare the log with the regional order of layers',
            'The fault zone itself: broken rock, clay and water',
          ],
        },
      },
      { say: 'The fault zone is trouble underground. Broken rock, clay gouge and water make weak, wet ground, so an engineer wants to know where it is.' },
      {
        lab: {
          title: 'Cut a faulted clay model',
          at: 0,
          intro: 'Back to the demonstration table. Luz has a block of four colored clay layers, a knife and a straw for drilling. We will make faults and drill them.',
          steps: [
            {
              do: 'Stack four layers and cut a normal fault',
              see: 'Luz stacks red, yellow, green and blue, then slices the block at about 60°. She slides the upper block down a thumb’s width. That cut face is the fault.',
            },
            {
              do: 'Push the straw straight down through the upper block',
              ask: 'The straw goes down through the fault into the lower block. What does the core in the straw show?',
              replies: ['A layer repeated', 'A layer missing', 'Nothing unusual'],
              right: 1,
              why: 'The block beneath the cut was left higher, so at the fault the straw jumps to deeper layers and a stretch of the sequence is skipped. Normal faults take layers away.',
            },
            {
              do: 'Slide the upper block up over the lower one',
              see: 'Luz pushes the upper block back up and beyond where it started. Now it laps over the lower block, and the same layers stack twice.',
            },
            {
              do: 'Drill it again and read the core',
              ask: 'The straw core reads red, yellow, fault, yellow, green. What does it mean?',
              replies: ['A normal fault removed green', 'An unconformity', 'A reverse fault repeated yellow'],
              right: 2,
              why: 'Yellow twice, with the fault between, means rock was stacked over itself: a reverse fault. A normal fault would have removed a layer instead.',
            },
            {
              do: 'Measure the offset of the yellow top',
              see: 'Across the cut, the yellow top sits 3 cm higher on one side. That offset is the throw: a number you can put on a map and in a report.',
            },
          ],
          record: 'In your own words: how does a repeated layer in a drill log tell you the fault type?',
          after: 'Missing layers say normal. Repeated layers say reverse. A log tells you a lot before any map is drawn.',
        },
      },
      {
        check: {
          ask: 'The region’s column has a coal seam between shale and limestone. A vertical hole meets shale, then limestone directly. Which fits a fault?',
          replies: ['A normal fault removed a section', 'A reverse fault repeated layers', 'A strike-slip fault bent the hole', 'A syncline thickened the shale'],
          right: 0,
          why: 'The coal is missing, so part of the sequence was cut out. That is what a normal fault does to a vertical hole. A reverse fault would repeat layers instead.',
        },
      },
      {
        say: 'To draw a section, work in steps. Start with the ground surface, add the contacts where they meet it, then bring in the holes and the dips.',
        board: {
          title: 'Drawing a cross-section',
          lines: [
            '1. Draw the ground surface from the map contours',
            '2. Mark each contact where it meets the surface',
            '3. Add dips (apparent dip if not square to strike)',
            '4. Project the holes in and draw contacts through them',
            '5. Break the layers where the log shows a fault',
          ],
        },
      },
      { say: 'A check on your drawing: a bed keeps about the same thickness across the section unless you can say why. A sudden thickening is a question.' },
      {
        solve: {
          title: 'Heave of a fault',
          prompt: 'A fault dips 50° and its dip-slip is 20 m. Use `heave = slip × cos(dip)`, with cos 50° = 0.643. How far is a seam’s outcrop shifted sideways on the map?',
          answer: 12.9,
          tolerance: 0.2,
          unit: 'meters',
          hints: [
            'The horizontal part of the slip is the heave.',
            '20 × 0.643 = ?',
          ],
          solution: 'heave = 20 × cos 50° = 20 × 0.643 = 12.9 m. The seam’s outcrop on a flat map is shifted about 12.9 m across the fault.',
        },
      },
      { say: 'Slip one: mixing up throw and slip. Slip two: assuming a hole is vertical. Use its survey, not its collar. Slip three: trusting a single hole.' },
      { say: 'Another check: if your section needs a fault the map does not show, recheck your holes before you invent one.' },
      { say: 'Faults also carry water and cut off ore. A mine geologist marks every fault, its dip and its throw, on the plan before any tunnel is laid out.' },
      { say: 'You now have three tools for a fault: a formula for its size, a log pattern that finds it, and a section that shows it. Use all three together.' },
      {
        explain: {
          ask: 'In your own words: how can a drill log tell you whether a fault is normal or reverse?',
          look: ['missing', 'repeated', 'normal', 'reverse', 'sequence', 'layers'],
          model: 'Compare the log with the usual order of layers. If part of the sequence is missing, a normal fault removed it. If part is repeated, a reverse fault stacked it twice.',
        },
      },
      { say: 'On a mine plan, a fault is a line to respect: ore offset, water to expect, weak ground to support. You have just learned to find it from numbers.' },
      { pause: PAUSE },
    ],
    recap: [
      'Throw = slip × sin(dip); heave = slip × cos(dip). Throw is the vertical offset, heave the horizontal.',
      'A vertical hole through a normal fault skips part of the sequence; through a reverse fault it repeats part.',
      'Draw sections in order: surface, contacts, dips, holes, faults. A bed should keep its thickness unless you can say why.',
      'Use the hole’s survey, not just its collar, and never trust one hole alone.',
    ],
    words: [
      { term: 'slip', means: 'the movement of one side of a fault past the other, along the fault plane' },
      { term: 'throw', means: 'the vertical part of a fault’s slip, seen as the offset of a layer' },
      { term: 'heave', means: 'the horizontal part of a fault’s slip' },
      { term: 'gouge', means: 'the crushed, clay-like rock along a fault' },
      { term: 'cross-section', means: 'a vertical slice through the ground drawn to depth' },
    ],
    homework: {
      deed: 'Draw a cross-section across a fault from a free geologic map',
      how: '1. Open a free geologic map that shows a fault (the USGS National Geologic Map Database, or Macrostrat, which shows the map of anywhere you click).\n2. Draw a straight line across the fault and note the rock units along it and their dips.\n3. Draw a ground profile from the topographic contours, then add the contacts and the fault as a cross-section.\n4. Mark which side moved up and which down, and say normal or reverse. Keep the sketch.',
      link: 'https://macrostrat.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mine301-8',
    title: 'Ore grade arithmetic you can check',
    minutes: 14,
    goals: [
      'Composite assay intervals into a length-weighted grade',
      'Convert between g/t, ppm, percent and ounces per ton',
      'Check a result with a rough estimate before you report it',
    ],
    steps: [
      {
        say: 'Money in a mine follows from a few numbers. Today is about getting them right, and about knowing at a glance when one is wrong.',
        board: {
          title: 'MINE 301 · Lesson 8: Grade arithmetic',
          lines: [
            'Length-weighted composites',
            'Units: percent, ppm, g/t, ounces per ton',
            'Gold cutoff, from price per ounce',
            'An estimate to catch slips',
          ],
        },
      },
      {
        say: 'A lab reports grade for each interval of core. To describe a zone, composite the intervals, weighting each grade by its length.',
        board: {
          title: 'Composite grade',
          lines: [
            'Composite = Σ(length × grade) ÷ Σ(length)',
            'It is not the simple average of the grades',
            '0–2 m at 0.3 g/t · 2–5 m at 1.2 g/t',
            '(2 × 0.3 + 3 × 1.2) ÷ 5 = 4.2 ÷ 5 = 0.84 g/t',
            'The simple average, 0.75 g/t, is too low',
          ],
        },
      },
      { say: 'Good practice also weights by density, so you are averaging mass, not just length. For one rock type the difference is small.' },
      {
        check: {
          ask: 'Intervals: 4 m at 0.5 g/t and 1 m at 3.0 g/t. What is the composite grade?',
          replies: ['1.75 g/t', '0.5 g/t', '1.0 g/t', '3.0 g/t'],
          right: 2,
          why: '(4 × 0.5 + 1 × 3.0) ÷ 5 = 5.0 ÷ 5 = 1.0 g/t. The simple average, 1.75 g/t, ignores that the rich interval is only 1 m long.',
        },
      },
      {
        say: 'Units next. A part per million and a gram per tonne are the same thing, because a tonne is a million grams. A percent is one part in a hundred.',
        board: {
          title: 'Units for grade',
          lines: [
            '1 g/t = 1 ppm',
            '1% = 10,000 ppm = 10,000 g/t',
            '1 troy ounce = 31.1035 g',
            '1 ounce per short ton ≈ 34.29 g/t',
            'Tonne (1,000 kg) is not ton (2,000 lb)',
          ],
        },
      },
      { say: 'U.S. reports often use short tons and ounces per ton. Most of the world uses tonnes and g/t. Mixing them is a classic error worth about ten percent.' },
      {
        solve: {
          title: 'Ounces per ton to g/t',
          prompt: 'A gold grade is 0.05 ounces per short ton. Using 1 oz/ton = 34.29 g/t, what is the grade in g/t?',
          answer: 1.71,
          tolerance: 0.02,
          unit: 'g/t',
          hints: [
            'Multiply the grade in oz/ton by 34.29.',
            '0.05 × 34.29 = ?',
          ],
          solution: '0.05 × 34.29 = 1.71 g/t. (A troy ounce is 31.1035 g and a short ton is 0.9072 tonne, so 1 oz/ton is 31.1035 ÷ 0.9072 = 34.29 g/t.)',
        },
      },
      {
        say: 'Gold prices are quoted per troy ounce, but costs are per tonne. Convert the price to dollars per gram first, then the cutoff comes out in g/t.',
        board: {
          title: 'Gold cutoff (an example price, not a forecast)',
          lines: [
            'Price $2,000 per oz ÷ 31.1035 = $64.30 per gram',
            'Cost $60 per tonne · recovery 90%',
            'cutoff = cost ÷ (price per g × recovery)',
            '= 60 ÷ (64.30 × 0.9) = 1.04 g/t',
            'Check: 1.04 g × $64.30 × 0.9 = about $60',
          ],
        },
      },
      {
        check: {
          ask: 'Gold is $1,500 per ounce (31.1 g). Cost is $45 per tonne, recovery 100%. What is the cutoff grade?',
          replies: ['45 g/t', '0.93 g/t', '30 g/t', '1.5 g/t'],
          right: 1,
          why: '$1,500 ÷ 31.1 = $48.2 per gram. Cutoff = 45 ÷ 48.2 = 0.93 g/t. Forgetting to convert the price per ounce to per gram gives wild numbers.',
        },
      },
      {
        say: 'The estimate check works every time. Round the numbers, do the sum in your head, and see if the answer is in the right neighborhood.',
        board: {
          title: 'Check your own work',
          lines: [
            'Estimate first, with round numbers',
            'Do the units come out right?',
            'A composite must lie between the lowest and highest grade',
            'Redo it a second way',
            'Would a mine planner believe it?',
          ],
        },
      },
      {
        lab: {
          title: 'Composite a core log',
          at: 1,
          intro: 'Back at the core samples. Luz hands you the assay sheet for hole DH-12. Composite the zone the way a company reports it.',
          steps: [
            {
              do: 'Read the assay sheet for DH-12',
              see: 'Gold in g/t: 0–3 m at 0.2; 3–5 m at 2.4; 5–6 m at 6.0; 6–10 m at 0.1. Luz says to pick the zone before averaging anything.',
            },
            {
              do: 'Apply a 1.0 g/t cutoff to pick the zone',
              ask: 'Which intervals make up the zone above the 1.0 g/t cutoff?',
              replies: ['0–10 m, the whole hole', '3–5 m and 5–6 m, 3 m in all', '5–6 m only'],
              right: 1,
              why: 'The 3–5 m and 5–6 m intervals grade above 1.0 g/t and sit side by side, so the zone is 3 m long. The other intervals are below the cutoff.',
            },
            {
              do: 'Composite the 3 m zone',
              ask: 'What is the length-weighted grade of 3–6 m?',
              replies: ['4.2 g/t', '2.4 g/t', '3.6 g/t'],
              right: 2,
              why: '(2 × 2.4 + 1 × 6.0) ÷ 3 = 10.8 ÷ 3 = 3.6 g/t. The simple average of 2.4 and 6.0, which is 4.2, would overstate it.',
            },
            {
              do: 'Write the intercept the way companies do',
              see: 'Luz writes "3 m at 3.6 g/t gold from 3 m", and the product 10.8 g/t·m, the figure used to compare one drill hole with another.',
            },
            {
              do: 'Composite the whole 10 m',
              ask: 'Composite all four intervals: (3×0.2 + 2×2.4 + 1×6.0 + 4×0.1) ÷ 10.',
              replies: ['3.6 g/t', '1.18 g/t', '2.2 g/t'],
              right: 1,
              why: '(0.6 + 4.8 + 6.0 + 0.4) ÷ 10 = 11.8 ÷ 10 = 1.18 g/t. The whole hole grades far lower than the zone, and an honest report gives both.',
            },
          ],
          record: 'In your own words: why did the zone’s grade differ so much from the whole hole’s?',
          after: 'Say the cutoff, the interval and the length. The reader can then judge for themselves.',
        },
      },
      { say: 'A word on honesty. Choosing intervals to flatter the average, or leaving out the low ones, is cherry-picking. Always report the cutoff.' },
      { say: 'Why composites matter: the lab assays every meter, but a mine plan is built on zones. The composite turns many small numbers into one planning number.' },
      { say: 'A few very high assays can pull an average way up. Companies cap or check them, so one lucky sample does not make a whole zone look rich.' },
      { say: 'Round at the end, not in the middle. Carry extra digits through the sum, then report a sensible number of figures, such as 3.6 g/t, not 3.5999.' },
      { say: 'Two more habits: label every number with its unit, and write the formula beside every answer so a colleague can check it in ten seconds.' },
      {
        solve: {
          title: 'Composite three intervals',
          prompt: 'Copper in one hole: 6 m at 0.8%, 4 m at 0.3% and 10 m at 0.5%. What is the length-weighted composite grade over the 20 m?',
          answer: 0.55,
          tolerance: 0.01,
          unit: '% Cu',
          hints: [
            'Multiply each length by its grade, then add the three products.',
            '4.8 + 1.2 + 5.0 = 11.0. Divide by 20 m.',
          ],
          solution: '(6 × 0.8 + 4 × 0.3 + 10 × 0.5) ÷ 20 = (4.8 + 1.2 + 5.0) ÷ 20 = 11.0 ÷ 20 = 0.55% Cu. It lies between 0.3 and 0.8, as it must.',
        },
      },
      {
        solve: {
          title: 'Ounces in the ground',
          prompt: 'A deposit holds 2 million tonnes at 1.5 g/t gold. How many troy ounces of gold is that? (1 oz = 31.1035 g.)',
          answer: 96450,
          tolerance: 500,
          unit: 'ounces',
          hints: [
            'Grams of gold = 2,000,000 t × 1.5 g/t.',
            '3,000,000 g ÷ 31.1035 g per ounce = ?',
          ],
          solution: '2,000,000 × 1.5 = 3,000,000 g. 3,000,000 ÷ 31.1035 = about 96,450 troy ounces contained, before any recovery loss.',
        },
      },
      {
        note: {
          prompt: 'Write the steps to composite a list of assay intervals, and one check you will always make.',
          example: 'Multiply each length by its grade, add, divide by total length. Check that the answer lies between the lowest and highest grade.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Composite grade = Σ(length × grade) ÷ Σ(length). It is never a simple average of the grades.',
      '1 g/t = 1 ppm, 1% = 10,000 g/t, 1 troy ounce = 31.1035 g. Do not mix tonnes with short tons.',
      'Gold cutoff = cost ÷ (price per gram × recovery). Convert the price per ounce to per gram first.',
      'Estimate first, check units, and report the cutoff and interval used. Never cherry-pick.',
    ],
    words: [
      { term: 'composite', means: 'a single grade for several intervals, weighted by their lengths' },
      { term: 'assay', means: 'a laboratory measurement of how much metal a sample holds' },
      { term: 'ppm', means: 'parts per million; the same as grams per tonne' },
      { term: 'troy ounce', means: 'the unit of precious metal weight, 31.1035 grams' },
      { term: 'intercept', means: 'the stretch of a drill hole that crosses mineralization, reported with its grade' },
      { term: 'cherry-picking', means: 'choosing only favorable results to report' },
    ],
    homework: {
      deed: 'Composite a fictional assay table and check it by estimate',
      how: '1. Make a table of eight core intervals with different lengths (1 to 4 m) and gold grades (0.1 to 8 g/t). Invent the numbers.\n2. Pick a cutoff of 1.0 g/t and mark the intervals above it that sit side by side.\n3. Composite the zone by hand, then in a spreadsheet with SUMPRODUCT divided by SUM of the lengths.\n4. Write the estimate you made first and whether the two agree. Save the sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mine301-9',
    title: 'On the job: logging core on a drilling shift',
    minutes: 14,
    goals: [
      'Log core by depth, rock, alteration and structure, and compute recovery and RQD',
      'Name the safety rules of a core shed and a drill site',
      'Write a shift handoff the next geologist can act on',
    ],
    steps: [
      {
        say: 'Your first day on a drilling project. The rig has pulled 54 meters of core since midnight, and the core shed is waiting. You are on shift.',
        board: {
          title: 'MINE 301 · Lesson 9: A drilling shift',
          lines: [
            'The core shed: boxes, blocks and labels',
            'What goes in a log',
            'Recovery and RQD',
            'Safety at the shed and the rig',
            'The handoff to the next shift',
          ],
        },
      },
      { say: 'Core arrives in boxes, with a wooden block at each run’s end marking its depth. Before logging any rock, check the blocks against the driller’s sheet.' },
      {
        say: 'A log has the same columns every time, so any geologist can read any hole. Depth first, then what you see, then what you think it means.',
        board: {
          title: 'A core log, column by column',
          lines: [
            'From–To depth in meters, and run recovery',
            'Lithology: rock, color, grain',
            'Alteration and minerals: what changed the rock',
            'Structure: fractures, veins, faults, angle to the core axis',
            'Sample intervals and sample numbers',
          ],
        },
      },
      { say: 'Photograph every box, wet and dry, before cutting. Wet core shows colors best. Then log into a spreadsheet or logging software with fixed pick lists.' },
      { say: 'Lay the pieces end to end in order, shallow end at the top left, reading left to right, row by row. Every geologist expects that.' },
      {
        say: 'Two numbers tell engineers about the rock. Recovery you know. RQD, rock quality designation, adds up the solid pieces of core 10 cm or longer.',
        board: {
          title: 'RQD',
          lines: [
            'RQD = (sum of pieces ≥ 10 cm) ÷ run length × 100',
            'Count natural breaks only, not breaks from handling',
            'Run of 3.0 m: pieces 40, 25, 8, 55, 12, 30 cm',
            'Pieces ≥ 10 cm: 40+25+55+12+30 = 162 cm',
            'RQD = 162 ÷ 300 = 54%',
          ],
        },
      },
      { say: 'Fresh breaks you made while handling the core do not count against the rock. Fit the pieces back together and treat them as one piece.' },
      { say: 'Low recovery deserves a note. Lost core is often the soft, broken or rich rock, so what you did not get may be the part that matters.' },
      {
        check: {
          ask: 'A 2.0 m run has pieces of 50, 8, 30, 12 and 60 cm. What is the RQD?',
          replies: ['80%', '60%', '76%', '38%'],
          right: 2,
          why: 'Pieces of 10 cm or more: 50 + 30 + 12 + 60 = 152 cm. 152 ÷ 200 = 76%. The 8 cm piece does not count. Adding every piece would give 80%.',
        },
      },
      {
        lab: {
          title: 'Log a core box',
          at: 1,
          intro: 'Come over to the core samples. Luz has box 9 of hole DH-07 open, with the driller’s sheet beside it. Log it as you would on shift.',
          steps: [
            {
              do: 'Check the depth blocks against the sheet',
              see: 'The block at the end of box 8 reads 27.0 m and the sheet says 27.0 m. In box 9 a block reads 31.5 m but the sheet says 31.0 m. Luz flags it to the driller before you go on.',
            },
            {
              do: 'Write the first run’s description',
              ask: 'Hard gray rock, fine grained, thin steep quartz veins. Which log entry is best?',
              replies: ['Fine-grained gray rock, hard, thin steep quartz veins', 'Ore body, high grade', 'Granite'],
              right: 0,
              why: 'Log what you see first. Calling it ore or naming a rock you cannot support goes into a separate interpretation column, if anywhere.',
            },
            {
              do: 'Measure recovery on run 2',
              ask: 'Run 2 drilled 3.0 m. The tray holds 2.55 m of core. What is the recovery?',
              replies: ['15%', '2.55%', '85%'],
              right: 2,
              why: '2.55 ÷ 3.0 = 0.85, so 85%. Anything much lower than that deserves a note: lost core is often soft, broken or rich rock.',
            },
            {
              do: 'Find the mineralized zone',
              see: 'Between 33.2 and 35.0 m, brassy specks of pyrite and chalcopyrite sit in veins. Luz marks sample intervals of 1 m that do not cross a change in rock or a vein.',
            },
            {
              do: 'Write a number on every sample bag',
              ask: 'Why does each sample bag carry a number that is never reused?',
              replies: ['To save paper', 'So the assay ties back to the exact interval', 'So the lab can skip its checks'],
              right: 1,
              why: 'The assay certificate lists numbers, not depths. A unique number is the only link back to the interval, so a reused one would ruin the record.',
            },
          ],
          record: 'In your own words: which two checks come before any geology in the shed, and why?',
          after: 'Depth blocks and labels first. A perfect description of core with the wrong depth is worse than none.',
        },
      },
      {
        say: 'Now safety. Core sheds and drill sites have their own rules, and a rig does not forgive carelessness. Training first, then the right gear.',
        board: {
          title: 'Safety at the shed and the rig',
          lines: [
            'Hard hat, safety glasses, steel-toe boots, gloves',
            'Hearing protection near the rig',
            'Cut core wet or with ventilation: silica dust',
            'Stay out of the rig’s work area unless the driller waves you in',
            'Tell someone where you are. Anyone can stop work.',
          ],
        },
      },
      {
        check: {
          ask: 'A core saw throws off fine dust that is mostly quartz. Which control is right?',
          replies: ['Hold your breath while cutting', 'Cut wet or with ventilation, and wear the required respirator', 'Sweep it dry afterward', 'Open one window'],
          right: 1,
          why: 'Fine silica dust can scar the lungs over years. Wet cutting and ventilation keep it from becoming airborne, and a respirator covers what is left.',
        },
      },
      {
        solve: {
          title: 'RQD of a short run',
          prompt: 'A 1.5 m run has pieces of 30, 20, 6, 45, 14 and 9 cm. Using `RQD = (sum of pieces of 10 cm or more) ÷ run length × 100`, what is the RQD in percent?',
          answer: 72.7,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Leave out the pieces shorter than 10 cm: the 6 and the 9.',
            '30 + 20 + 45 + 14 = 109 cm. Divide by 150 cm.',
          ],
          solution: 'Pieces of 10 cm or more: 30 + 20 + 45 + 14 = 109 cm. RQD = 109 ÷ 150 × 100 = 72.7%.',
        },
      },
      {
        say: 'Now the handoff. When your shift ends, the next geologist walks in cold. A good note gives the facts they need, with numbers, in a minute.',
        board: {
          title: 'A shift handoff note',
          lines: [
            'Hole, depth reached and time',
            'What the core showed, with depths',
            'Recovery and RQD, and any problems',
            'Samples cut, and where they are',
            'What to watch for next shift',
          ],
        },
      },
      { say: 'For example: "DH-07 at 54.0 m, 06:00. Veined zone 33.2 to 35.0 m with pyrite and chalcopyrite. Recovery 93%, lost run 39 to 42 m. 14 samples bagged."' },
      { say: 'Ethics of the log: write what you see, not what the company hopes to see. Interpretation has its own column. Never change a number without a note.' },
      {
        note: {
          prompt: 'Write the handoff note for hole DH-07: depth, what the core showed, one problem, and one thing to watch.',
          example: 'DH-07 at 54 m. Veined zone 33.2 to 35.0 m. Run 39 to 42 m lost. Watch for the contact near 60 m.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check depth blocks and labels against the driller’s sheet before logging anything. Log what you see, in fixed columns.',
      'Recovery = recovered ÷ drilled. RQD = (sum of natural pieces of 10 cm or more) ÷ run length × 100.',
      'Wear the gear, cut core wet, stay clear of the rig, and tell someone where you are.',
      'A handoff states depth, findings with depths, recovery and problems, samples, and what to watch.',
    ],
    words: [
      { term: 'core shed', means: 'the building where drill core is laid out, logged, photographed and cut' },
      { term: 'log', means: 'the written record of what the core shows, interval by interval' },
      { term: 'recovery', means: 'the share of a drilled run that came back as core' },
      { term: 'RQD', means: 'rock quality designation: the share of a run in solid pieces of 10 cm or more' },
      { term: 'handoff', means: 'the note one shift leaves for the next' },
    ],
    homework: {
      deed: 'Log a stack of household materials like core and write a handoff',
      how: '1. Lay out a "core" at home: stack or line up 6 to 8 layers of different things, such as books, folded fabrics or sheets of colored paper, each with its own thickness.\n2. Make a log with columns for from and to depth in centimeters, material, color and a note. Measure with a ruler or tape.\n3. Snap a stick of chalk or a breadstick into pieces and compute the RQD for it using only pieces of 10 cm or more.\n4. Write a five-line handoff note for the "next shift". Save the log and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mine301-10',
    title: 'On the job: the ground along a route',
    minutes: 14,
    goals: [
      'Plan a desk study from free public geologic data before any drilling',
      'Name the main ground hazards on a route and what each means for design',
      'Write a short, clear email telling a manager what the geology means',
    ],
    steps: [
      {
        say: 'A county wants a road cut through a ridge, with a short tunnel under the crest. The project manager asks: what is the ground, and what could go wrong?',
        board: {
          title: 'MINE 301 · Lesson 10: The ground along a route',
          lines: [
            'A desk study before any drilling',
            'Hazards: faults, caves, clay, sliding, water',
            'What to drill, and why there',
            'Telling the manager in an email',
          ],
        },
      },
      {
        say: 'Start at your desk. Free public data answers a surprising amount before any rig is hired, and it makes the drilling cheaper and better aimed.',
        board: {
          title: 'Desk study sources (all free)',
          lines: [
            'USGS National Geologic Map Database: mapped rock units',
            'Your state geological survey: maps, reports, well logs',
            'USDA Web Soil Survey: the soil over the rock',
            'USGS 3DEP lidar and topographic maps: slopes and landforms',
            'Old borehole logs from the highway department or county',
          ],
        },
      },
      { say: 'Read the map along the route: the units you cross, their ages and rock types, and any fault or fold. Then draw a quick section, as in unit two.' },
      {
        say: 'Now hazards. Each kind of ground fails in its own way, and each one changes the design. A good list is short and specific to the site.',
        board: {
          title: 'Ground hazards and what they mean',
          lines: [
            'Fault zone: broken rock, water inflow, extra support',
            'Limestone (karst): hidden caves and sinkholes',
            'Clay-rich shale: swells when wet, heaves or slides',
            'Beds dipping out of a cut face: blocks slide on bedding',
            'Weathered rock: flatter slopes, more support',
          ],
        },
      },
      {
        check: {
          ask: 'A road cut slices layered rock, and the layers dip out of the cut face at 30°. What is the main concern?',
          replies: ['Blocks can slide down along the bedding', 'The rock will be too hard to excavate', 'Dip direction does not matter', 'Water cannot drain'],
          right: 0,
          why: 'Layers dipping out of a slope give blocks a smooth surface to slide on, especially when wet. That is why a geologist checks dip direction against the cut face.',
        },
      },
      { say: 'For the tunnel, the best crossing meets beds and faults at a high angle. A tunnel that runs along a fault spends its whole length in bad ground.' },
      {
        solve: {
          title: 'Tunnel length in a fault zone',
          prompt: 'A fault zone is 12 m thick. The tunnel meets it at 40° between the tunnel axis and the fault plane. Use `length = thickness ÷ sin(angle)`, with sin 40° = 0.643. How long is the tunnel in the zone?',
          answer: 18.7,
          tolerance: 0.2,
          unit: 'meters',
          hints: [
            'The angle is small, so the tunnel cuts the zone on a slant and is longer than 12 m.',
            '12 ÷ 0.643 = ?',
          ],
          solution: 'length = 12 ÷ sin 40° = 12 ÷ 0.643 = 18.7 m. A steeper crossing, near 90°, would keep the tunnel in the weak ground for only 12 m.',
        },
      },
      {
        say: 'Then the drilling plan. Holes go where uncertainty and the cost of a surprise are highest: fault crossings, portals and the deepest cover.',
        board: {
          title: 'What the drilling should tell you',
          lines: [
            'Rock type and weathering at tunnel level',
            'Fractured and faulted zones (RQD)',
            'Rock strength: crush tests of core in the lab',
            'Groundwater level and inflow',
            'Samples for chemistry: acid, sulfate, salts',
          ],
        },
      },
      {
        check: {
          ask: 'Why drill at the fault crossing instead of spacing holes evenly along the route?',
          replies: ['Faults are easy to drill', 'Uncertainty and the cost of a surprise are highest there', 'Maps cannot show rock types', 'The contract requires it'],
          right: 1,
          why: 'Holes are expensive, so they go where they reduce risk most. A hole at the fault crossing tells you how wide and how wet the bad ground is.',
        },
      },
      { say: 'Standards and responsibility. In the U.S., a geotechnical report is signed and sealed by a licensed engineer or geologist. Check your state.' },
      { say: 'You may gather data and draft. The license holder takes responsibility for the conclusions. Never present your call as a stamped design.' },
      {
        say: 'Honest uncertainty is part of the job. The ground between holes is interpolated, so say what is known, what is inferred and what is unknown.',
      },
      { say: 'Cost matters to the reader. A hole at a fault costs a few days of drilling. A surprise in the tunnel can cost months. Say so plainly.' },
      { say: 'Speak in the manager’s units: days, dollars and risk, not only meters and degrees. A recommendation they cannot act on is only a lecture.' },
      {
        say: 'The email is where it all lands. A manager reads on a phone between meetings, so lead with your recommendation and keep it to a few short paragraphs.',
        board: {
          title: 'A short email that gets read',
          lines: [
            'Subject line: the point, in a few words',
            'First line: your recommendation',
            'Then three facts, with numbers',
            'Then what you do not know',
            'End with the decision you need, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Email to the project manager',
          kind: 'write',
          prompt: 'Write a short email to Dana, the project manager. Recommend two boreholes at the fault crossing, say what the map shows, name one number, and name what you do not know.',
          starter: 'Hi Dana, the geology there is complicated and there could be issues. Let me know what you think.',
          tests: [
            { name: 'About 80 to 180 words', words: [80, 180] },
            { name: 'Opens with a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Mentions the fault', uses: 'fault', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Says what is not known', uses: '(uncertain|unknown|not sure|do not know|don.t know)', flags: 'i' },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
          ],
          hints: [
            'Start with: "I recommend two boreholes at the fault crossing." Then give the reason in a sentence.',
            'Add a short paragraph of facts: what the map shows, the fault’s thickness, how far the tunnel runs in it. Use numbers.',
            'Close with what is uncertain, for example how wide the fault zone really is, and the decision you need from Dana.',
          ],
          solution: 'Dana,\nI recommend two boreholes at the fault crossing before we finalize the tunnel alignment.\n\nThe state geologic map shows a fault crossing the ridge about 400 m east of the west portal. If it is 12 m thick and the tunnel meets it at 40 degrees, the tunnel spends about 19 m in broken, wet ground. That is where most of our support cost and delay risk sits.\n\nWhat is uncertain is the real width of the fault zone and how much water it carries. The map cannot tell us either. Two holes would. Can you approve the drilling quote by Friday so the rig can start in the new month?\n\nThanks,\nSam',
          review: 'The professor looks for the recommendation first, a few numbers, an honest line on uncertainty, and a clear request at the end.',
          after: 'That email would be understood in thirty seconds. That is the whole job of an email.',
        },
      },
      {
        note: {
          prompt: 'List three public sources you would check first for a site, and what each one gives you.',
          example: 'USGS geologic map: rock units and faults. Web Soil Survey: the soil cover. State survey well logs: depth to rock.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start with a desk study: USGS and state geologic maps, soil surveys, lidar and old borehole logs, all free.',
      'Faults, karst, swelling clay, beds dipping out of a slope and weathered rock each change the design.',
      'Tunnel length in a fault zone = thickness ÷ sin(angle). Drill where uncertainty and the cost of a surprise are highest.',
      'A licensed professional signs the report. Your email leads with the recommendation, gives numbers and names what is unknown.',
    ],
    words: [
      { term: 'desk study', means: 'a review of existing maps, records and data before any fieldwork or drilling' },
      { term: 'karst', means: 'a landscape of caves and sinkholes formed where limestone dissolves' },
      { term: 'portal', means: 'the mouth of a tunnel' },
      { term: 'geotechnical', means: 'to do with how soil and rock behave under loads and in construction' },
      { term: 'alignment', means: 'the planned line of a road, tunnel or pipeline' },
    ],
    homework: {
      deed: 'Do a one-page desk study of a hill or ridge near you',
      how: '1. Pick a hill, ridge or road cut near you and note its location.\n2. Look it up in the USGS National Geologic Map Database or Macrostrat. Write down the rock units, their ages and any fault nearby.\n3. Check the USDA Web Soil Survey for the soil, and note anything about slope or depth to rock.\n4. List the three ground hazards most likely there, and write a four-sentence email to a pretend manager with your recommendation first. Save the page.',
      link: 'https://websoilsurvey.nrcs.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mine301-11',
    title: 'On the job: samples, assays and honest reporting',
    minutes: 14,
    goals: [
      'Follow a sample from core shed to lab with its chain of custody',
      'Judge a standard, a blank and a duplicate from an assay batch',
      'Report results honestly, within the rules that bind public companies',
    ],
    steps: [
      {
        say: 'An exploration company drills its first holes. The lab’s certificate comes back, and one control looks wrong. You must decide what to do.',
        board: {
          title: 'MINE 301 · Lesson 11: Samples and honest reports',
          lines: [
            'Chain of custody: from shed to lab',
            'Standards, blanks and duplicates',
            'Reading the assay certificate',
            'Reporting rules and honesty',
          ],
        },
      },
      {
        say: 'First, chain of custody. Every sample is tracked from the core shed to the lab, so no one can say a sample was swapped, lost or tampered with.',
        board: {
          title: 'Chain of custody',
          lines: [
            'Tag and bag at the core shed, with a number never reused',
            'Seal the shipment and list the numbers',
            'Sign at each handoff, with date and time',
            'The lab confirms the count on arrival',
            'Keep rejects and pulps for re-checks',
          ],
        },
      },
      { say: 'At the lab the sample is crushed, split and ground to pulp. Gold is often measured by fire assay, other elements by acid digestion and ICP.' },
      {
        say: 'Controls tell you if the lab can be trusted. You slip them into the batch yourself with ordinary numbers, so the lab treats them like any sample.',
        board: {
          title: 'Three kinds of control',
          lines: [
            'Standard: known grade, certified. Tests accuracy',
            'Blank: barren rock. Should read near zero. Tests contamination',
            'Duplicate: a second split of one sample. Tests precision',
            'Insert them throughout, every few samples',
          ],
        },
      },
      {
        say: 'A standard comes with a certified value and a standard deviation. A common rule accepts a result within two SDs of the certified value.',
        board: {
          title: 'Judging a standard',
          lines: [
            'Certified 2.50 g/t, standard deviation 0.10',
            'Accept within ±2 SD: 2.30 to 2.70',
            'Result 2.61: pass · Result 2.72: FAIL',
            'A fail means re-assay the batch around it',
            'Several in a row on one side: the lab is drifting',
          ],
        },
      },
      {
        check: {
          ask: 'A standard is certified at 1.20 g/t with SD 0.05. The lab reports 1.33. Pass or fail by the ±2 SD rule?',
          replies: ['Fail: it is above 1.30, so re-assay the batch', 'Pass: it is within 10%', 'Pass: 1.33 is close enough', 'Fail only if it is below 1.10'],
          right: 0,
          why: 'Two SD is 0.10, so the limits are 1.10 to 1.30. A result of 1.33 is outside them, so the batch around it needs re-assaying.',
        },
      },
      { say: 'A blank that reads high, especially after a very rich sample, points to carry-over: gold left in the crusher from the sample before.' },
      {
        say: 'Duplicates show how well the lab repeats itself. Compare each pair as a percent difference. Coarse gold scatters more than fine copper.',
      },
      {
        solve: {
          title: 'Duplicate difference',
          prompt: 'A sample assays 1.8 g/t and its duplicate 2.2 g/t. Using `difference = |A − B| ÷ mean × 100`, what is the relative difference in percent?',
          answer: 20,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The mean of 1.8 and 2.2 is 2.0. The gap between them is 0.4.',
            '0.4 ÷ 2.0 × 100 = ?',
          ],
          solution: '|1.8 − 2.2| = 0.4. Mean = 2.0. 0.4 ÷ 2.0 × 100 = 20%. Whether that is acceptable depends on the deposit, so compare it with the rest of the pairs.',
        },
      },
      {
        lab: {
          title: 'Run a sampling batch',
          at: 2,
          intro: 'Over to the drill model, where Wendell is bagging a batch. Slip in the controls the way a project would, then read the results.',
          steps: [
            {
              do: 'Lay out 30 bags and slip in the controls',
              see: 'Wendell lays out 30 numbered bags. You tuck in two standards, two blanks and two duplicate splits at scattered, ordinary-looking numbers.',
            },
            {
              do: 'Think about the numbers on the controls',
              ask: 'Why give controls ordinary sample numbers?',
              replies: ['To save on shipping', 'So the lab treats them as real and the test is honest', 'So the lab charges less'],
              right: 1,
              why: 'If the lab could tell which samples were controls, it could treat them with extra care. Hidden controls test the lab’s ordinary performance.',
            },
            {
              do: 'Open the certificate for the controls',
              see: 'Standard 1 reads 2.54, standard 2 reads 2.78 (certified 2.50, SD 0.10). Blank 1 is below detection. Blank 2 reads 0.31 g/t, right after a sample of 28 g/t.',
            },
            {
              do: 'Judge standard 2',
              ask: 'Standard 2 reads 2.78 against limits of 2.30 to 2.70. What is the verdict?',
              replies: ['Pass', 'Ignore it: the other standard passed', 'Fail: re-assay the batch around it'],
              right: 2,
              why: '2.78 is outside the 2.70 limit. One good standard does not excuse a failed one, because the failed one may reflect the same trouble in nearby samples.',
            },
            {
              do: 'Judge blank 2',
              ask: 'Blank 2 read 0.31 g/t right after a 28 g/t sample. What does it point to?',
              replies: ['Carry-over contamination in sample preparation', 'Gold in the blank rock', 'A real discovery'],
              right: 0,
              why: 'A barren blank should read near zero. A bump straight after a rich sample is the classic sign of carry-over in the crusher or pulverizer.',
            },
          ],
          record: 'In your own words: what does a blank tell you that a standard does not?',
          after: 'A standard tests accuracy. A blank tests cleanliness. You need both.',
        },
      },
      {
        say: 'Your note on the batch: "Batch 14 results in. Standard S2 read 2.78 (limit 2.70) and blank B2 0.31 g/t. We request re-assay." Facts first.',
      },
      { say: 'Insist on the paper trail. Keep the certificate, the sample list and the shipping form together, so anyone can rebuild how a number was made.' },
      { say: 'Pulps and coarse rejects are kept after assay, often for years, so another lab can re-check a surprising result. Never throw them out early.' },
      { say: 'Some results are material: they could move a company’s share price. Anyone who knows them early must not trade or tip. That is insider trading.' },
      {
        say: 'Public miners follow national codes: SEC S-K 1300 in the U.S., NI 43-101 in Canada and the JORC Code in Australia, which says competent person.',
        board: {
          title: 'Report it straight',
          lines: [
            'Say the cutoff and the true width, not only downhole',
            'Report the poor holes as well as the good ones',
            'Mention failed controls and the re-assay',
            'A qualified person signs the technical report',
            'Never trade on results before they are public',
          ],
        },
      },
      {
        check: {
          ask: 'A company announces only its best three holes out of twenty. What is the problem?',
          replies: ['It saves time and is standard practice', 'It only matters for gold', 'It is fine if the numbers are right', 'It misleads readers about the whole deposit'],
          right: 3,
          why: 'True numbers can still mislead if the bad ones are left out. The codes ask for balanced reporting, and misleading investors can be illegal.',
        },
      },
      {
        solve: {
          title: 'True width of an intercept',
          prompt: 'A hole cuts 12 m at 2.5 g/t, meeting the zone at 40°. Using `true width = downhole length × sin β`, with sin 40° = 0.643, what is the true width?',
          answer: 7.7,
          tolerance: 0.1,
          unit: 'meters',
          hints: [
            'β is 40° and the downhole length is 12 m.',
            '12 × 0.643 = ?',
          ],
          solution: 'true width = 12 × sin 40° = 12 × 0.643 = 7.7 m. A press release saying "12 m at 2.5 g/t" would overstate the zone by more than half.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a blank tell you, what does a standard tell you, and why hide them in the batch?',
          look: ['blank', 'standard', 'contamination', 'accuracy', 'known', 'hidden'],
          model: 'A standard has a known grade, so it shows whether the lab’s answers are accurate. A blank is barren rock, so it shows contamination. They are hidden so the lab handles them like ordinary samples.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Chain of custody ties every result back to one sample: unique numbers, sealed shipments, signed handoffs.',
      'Standards test accuracy (within ±2 SD), blanks test contamination, duplicates test precision. Hide them in the batch.',
      'A failed control means re-assay. A blank reading high after a rich sample points to carry-over.',
      'Report true widths, cutoffs and failures, let a qualified person sign, and never trade on unreleased results.',
    ],
    words: [
      { term: 'chain of custody', means: 'the signed record of who held a sample from shed to lab' },
      { term: 'standard', means: 'a control sample of certified, known grade' },
      { term: 'blank', means: 'a control of barren rock that should assay near zero' },
      { term: 'pulp', means: 'sample rock crushed and ground to fine powder for analysis' },
      { term: 'qualified person', means: 'the expert who signs a mining company’s technical report' },
      { term: 'carry-over', means: 'contamination of one sample by the one prepared before it' },
    ],
    homework: {
      deed: 'Run a mock sampling batch on kitchen materials and judge the controls',
      how: '1. Weigh out 10 small bags of a measured material such as rice or sugar, each marked with a unique number. Treat one bag type as your "standard" by weighing it with great care to a known value.\n2. Add two blanks (an empty bag or a different material) and one duplicate split from a bag.\n3. Have a family member re-weigh all the bags without being told which are controls. Record their numbers.\n4. Judge the standard against a limit you choose, check the blanks read zero, compute the duplicate’s percent difference, and write a three-line note on the batch. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mine301-12',
    title: 'On the job: permits, acid rock and safe sites',
    minutes: 14,
    goals: [
      'List what a drilling project needs before the rig moves in',
      'Explain acid rock drainage and compute an acid-base account',
      'Describe basic mine-site safety training and how to brief a crew',
    ],
    steps: [
      {
        say: 'Your company wants ten holes on a mountain slope, and the waste rock will be piled nearby. The manager asks: what permits, and what water risk?',
        board: {
          title: 'MINE 301 · Lesson 12: Permits, water and safety',
          lines: [
            'Land and permits before the rig moves',
            'Acid rock drainage and how to test for it',
            'Safety training and hazards on site',
            'The toolbox talk',
          ],
        },
      },
      {
        say: 'Land comes first. The person who owns the surface and the one who owns the minerals can be different people. Talk to the surface owner either way.',
      },
      { say: 'On U.S. federal land, small exploration usually needs a notice to the BLM, and bigger work a plan of operations. States add rules. Check current ones.' },
      { say: 'Reclamation means leaving the ground safe. Drill holes are plugged, pads reshaped and reseeded, and the money to do it is held back until it is done.' },
      { say: 'Water permits matter because a drill hole can connect layers of groundwater. A hole through an aquifer is sealed, often with cement or bentonite clay.' },
      {
        say: 'Then permits and promises. Drilling and water permits, surveys for wildlife and cultural sites, and a reclamation plan backed by money held as a bond.',
        board: {
          title: 'Before the rig moves in',
          lines: [
            'Surface owner agreement, or a public-land filing',
            'State drilling and water permits',
            'Surveys for wildlife and cultural sites',
            'Reclamation plan, with a bond',
            'Safety plan and a trained crew',
          ],
        },
      },
      {
        check: {
          ask: 'Your company owns the mineral rights on private land. Whom must you talk to before drilling?',
          replies: ['No one: mineral rights allow any access', 'Only the neighbors', 'The surface owner, and follow state law', 'Only the state geologist'],
          right: 2,
          why: 'Access rights vary by state, but in practice you reach an agreement with the surface owner and follow the state’s rules and permits. Never assume you can just arrive.',
        },
      },
      {
        say: 'Now the water. Many ores hold sulfides like pyrite. In air and water, pyrite oxidizes and makes sulfuric acid: acid rock drainage.',
        board: {
          title: 'Acid rock drainage',
          lines: [
            'Pyrite + oxygen + water → sulfuric acid + dissolved iron',
            'Acid dissolves copper, zinc, lead and arsenic',
            'Limestone and some silicates neutralize acid',
            'Test waste rock before piling it',
            'Acid-base accounting compares what makes acid to what stops it',
          ],
        },
      },
      {
        say: 'Acid potential (AP) comes from the rock’s sulfide sulfur. Neutralization potential (NP) is measured in a lab. Both are kg of CaCO₃ per tonne.',
        board: {
          title: 'Acid-base accounting',
          lines: [
            'AP = 31.25 × percent sulfide sulfur',
            'NP measured in a lab, same units',
            'Net NP = NP − AP · NPR = NP ÷ AP',
            'NPR below 1: likely acid generating',
            'NPR above 2: unlikely · between: more testing',
          ],
        },
      },
      { say: 'The cutoffs on the board are common screening rules. Your regulator may set its own, so check before relying on them.' },
      { say: 'The 31.25 comes from chemistry you know: one percent sulfur is 10 kg per tonne, and each sulfur needs one calcium carbonate at 100 over 32 in weight.' },
      {
        solve: {
          title: 'Neutralization potential ratio',
          prompt: 'A waste rock has 2.0% sulfide sulfur and an NP of 40 kg CaCO₃ per tonne. Using `AP = 31.25 × %S` and `NPR = NP ÷ AP`, what is its NPR?',
          answer: 0.64,
          tolerance: 0.01,
          hints: [
            'AP = 31.25 × 2.0 = 62.5 kg CaCO₃ per tonne.',
            'NPR = 40 ÷ 62.5 = ?',
          ],
          solution: 'AP = 31.25 × 2.0 = 62.5. NPR = 40 ÷ 62.5 = 0.64. That is well below 1, so the rock is likely acid generating.',
          after: 'Two numbers from a lab, and the waste pile’s fate is clearer.',
        },
      },
      {
        check: {
          ask: 'A waste rock has an NPR of 0.64. What is the sensible plan?',
          replies: ['Pile it on the creek bank', 'Call it safe because sulfur is low', 'Treat it as potentially acid generating: test more, isolate or cover it', 'Take no action: it will neutralize itself'],
          right: 2,
          why: 'An NPR under 1 means more acid potential than neutralizing power. Plans use further tests, blending with limestone, covers or liners to keep it away from water.',
        },
      },
      {
        lab: {
          title: 'Acid-generating, or not?',
          at: 0,
          intro: 'Back at the demonstration table. Luz has crushed samples in cups and hydrogen peroxide, which speeds up what a pile would take years to do.',
          steps: [
            {
              do: 'Add peroxide to the pyrite-rich sample',
              see: 'It fizzes and warms. After an hour the cup’s pH meter reads 2.8: strongly acidic. Pyrite oxidized and made acid in minutes.',
            },
            {
              do: 'Add peroxide to the limestone-rich sample',
              see: 'It bubbles a little. After an hour the pH reads 7.6, slightly basic. The limestone stayed neutral.',
            },
            {
              do: 'Interpret the first cup',
              ask: 'What does the pyrite sample’s reading say about a waste pile of that rock?',
              replies: ['Nothing: a cup is meaningless', 'It could make acid in the rain, so it needs managing', 'It will neutralize its own water'],
              right: 1,
              why: 'The test speeds up what rain and air would do slowly. A pH of 2.8 warns that the pile could leach acid, so plan for it before building the pile.',
            },
            {
              do: 'Mix one part pyrite with three parts limestone',
              see: 'After an hour the pH holds near neutral. The limestone neutralizes the acid. Mine planners blend or layer waste rock this way on purpose.',
            },
            {
              do: 'Clean up',
              ask: 'Where do the cup contents go?',
              replies: ['Down the sink', 'Back to the creek', 'Into the lab’s labeled waste container'],
              right: 2,
              why: 'Even a lab demonstration produces acidic waste. It goes in a labeled container for proper disposal, never down a drain or into a stream.',
            },
          ],
          record: 'In your own words: how can limestone protect a stream from a waste pile?',
          after: 'Test first, then blend or cover. That is how a site stays safe long after the work ends.',
        },
      },
      {
        say: 'Now safety training. At a U.S. mine, MSHA-approved training comes first, with a yearly refresher. Other U.S. sites follow OSHA.',
        board: {
          title: 'Safety on a mine or drill site',
          lines: [
            'Training before you start: MSHA at a mine, an induction anywhere',
            'PPE: hard hat, glasses, boots, hearing protection, high-vis',
            'Hazards: moving equipment, falling rock, dust, heat',
            'A safety data sheet (SDS) for every chemical on site',
            'Anyone may stop work they think is unsafe',
          ],
        },
      },
      {
        check: {
          ask: 'What is a safety data sheet for?',
          replies: ['It lists the tonnes of ore', 'It is the drilling permit', 'It certifies a worker’s training', 'It tells a chemical’s hazards, handling, first aid and spill steps'],
          right: 3,
          why: 'Every chemical on site, from drilling mud additives to fuel, has an SDS. It is the page you read before use, and the one the first aider reaches for.',
        },
      },
      { say: 'Before each shift a crew holds a toolbox talk, a five-minute huddle: the work, the hazards, the controls, and who to call if something goes wrong.' },
      { say: 'Keep the language plain and the list short. Three hazards people remember beat ten they do not. Ask the crew what you missed.' },
      {
        note: {
          prompt: 'Write a five-line toolbox talk for a day of drilling on a slope: the work, two hazards, controls and who to call.',
          example: 'Today we drill holes 4 and 5. Hazards: loose rock above, and dust. Controls: stay clear of the slope, wet the cuttings. Call the site lead.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Before drilling: surface access, state and federal permits, wildlife and cultural surveys, and a bonded reclamation plan.',
      'Pyrite plus air and water makes sulfuric acid. AP = 31.25 × %S, NPR = NP ÷ AP; below 1 likely makes acid, above 2 unlikely.',
      'Blend, cover or isolate acid-generating rock, and keep lab waste out of drains and streams.',
      'Get trained before you start, wear the gear, read the SDS, and run a short toolbox talk each shift.',
    ],
    words: [
      { term: 'acid rock drainage', means: 'acidic, metal-rich water made when sulfide rock reacts with air and water' },
      { term: 'neutralization potential', means: 'the lab-measured ability of rock to neutralize acid' },
      { term: 'reclamation', means: 'restoring land after drilling or mining' },
      { term: 'bond', means: 'money a company posts to guarantee it will clean up' },
      { term: 'toolbox talk', means: 'a short pre-shift safety huddle' },
      { term: 'SDS', means: 'safety data sheet: the hazard and handling page for a chemical' },
    ],
    homework: {
      deed: 'Write a permit checklist and a toolbox talk for a pretend drilling job',
      how: '1. Choose a pretend site on public land near you. Look up your state’s geological or environmental agency and the BLM or land manager for the area.\n2. List the permits or notices you would need and who issues each. Note where you could not find an answer and who you would call.\n3. Write a five-line toolbox talk for the first day of drilling there: the work, two hazards, the controls and who to call.\n4. Save both pages. This is practice only: do not start any real fieldwork or drilling.',
      link: 'https://www.msha.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mine301-13',
    title: 'Your project: plan a one-site geologic study',
    minutes: 13,
    goals: [
      'Choose a safe, legal site and a question the site can answer',
      'Pull the published geologic map and write down what you expect to see',
      'Plan five stations, a field kit and a safety plan',
    ],
    steps: [
      {
        say: 'Unit four is yours: one project across four lessons. You will study one real place near you and write a field report you can show anyone.',
        board: {
          title: 'MINE 301 · Lesson 13: Plan the study',
          lines: [
            'The project: a field report on one site',
            'Pick a site that is safe and open to you',
            'Ask one question the site can answer',
            'Pull the map, plan stations and safety',
          ],
        },
      },
      {
        say: 'The finished piece is a two-page field report: location map, five stations, a cross-section and a short conclusion. Geologists write these weekly.',
        board: {
          title: 'The four sittings',
          lines: [
            'Lesson 13: a plan: site, question, map, route',
            'Lesson 14: field data at five stations',
            'Lesson 15: checks, and a cross-section',
            'Lesson 16: the report, and showing it',
            'You keep it: portfolio, résumé, interview',
          ],
        },
      },
      {
        say: 'Choose the site well. It must show rock, be safe, be open to you, and be near enough to visit twice. A park creek or a public overlook works.',
        board: {
          title: 'Choose your site',
          lines: [
            'Open to you: park, trail, public land, or by permission',
            'Safe: no climbing, no highway shoulders, no unstable faces',
            'Shows rock: an outcrop, roadcut, creek bed or cliff',
            'Close: you can visit it twice',
            'Mapped: a published geologic map covers it',
          ],
        },
      },
      {
        check: {
          ask: 'Which site is the best choice for your project?',
          replies: ['The face of an active quarry', 'A cliff you plan to scramble up', 'A creek bank in a public park, with rock showing and a trail', 'A highway cut, standing on the shoulder'],
          right: 2,
          why: 'It is open to you, safe, and shows rock. Active quarries need permission and training, climbing is dangerous, and highway shoulders put you in traffic.',
        },
      },
      { say: 'Stay well back from steep faces. Rock falls from the top and lands at the base. Look from a distance, and never stand under an overhang.' },
      {
        say: 'Now your question. A good one can be answered with what you can see and measure on the site. It is small and specific, not "how old is the Earth".',
        board: {
          title: 'Good questions for a site',
          lines: [
            'Which rock units are here, and how are they tilted?',
            'Is this structure a fold or a fault?',
            'Which way do the beds dip, and what does that mean for a cut?',
            'Does what I see match the published map?',
          ],
        },
      },
      {
        say: 'Next, background. The USGS map database, your state survey and Macrostrat show the mapped units, ages and structures of any place.',
        board: {
          title: 'Read the map before the field',
          lines: [
            'Name, age and rock type of each unit at your site',
            'Any fault or fold nearby',
            'Strike-and-dip symbols, and their values',
            'Contacts: where one unit meets the next',
            'Write three things you expect to see',
          ],
        },
      },
      { say: 'Write your predictions down. If your notes later disagree with the map, that is the interesting part, and you only notice it if you wrote them first.' },
      { say: 'Plan stations. A station is a numbered spot where you stop, look, measure and photograph. Five along a line across the beds tell you most.' },
      {
        solve: {
          title: 'Map distance to ground distance',
          prompt: 'Your planned traverse measures 3.0 cm on a 1:24,000 map. How long is it on the ground, in meters? (1:24,000 means 1 cm on the map is 24,000 cm on the ground.)',
          answer: 720,
          tolerance: 5,
          unit: 'meters',
          hints: [
            '3.0 cm × 24,000 = ground distance in centimeters.',
            '72,000 cm ÷ 100 = ? meters.',
          ],
          solution: '3.0 × 24,000 = 72,000 cm. Divide by 100 to get meters: 720 m. That is roughly a ten to fifteen minute walk, plus stops.',
          after: 'Now you know how big your day is before you leave the house.',
        },
      },
      { say: 'Go in the right season and daylight. Check the forecast, wear boots and plan to be back before dark. Rain makes rock slick and stream banks unstable.' },
      { say: 'Respect the place. Take photos and notes, leave rocks where they are unless collecting is allowed, and pack out everything you bring.' },
      { say: 'Check access too. Public land is not always open to collecting, and private land needs the owner’s permission. If in doubt, ask or pick another site.' },
      {
        say: 'Pack light and pack the same kit every time. Safety goes on the list as firmly as the hand lens does.',
        board: {
          title: 'Field kit',
          lines: [
            'Phone: GPS, compass and clinometer app, camera',
            'Notebook and pencil (ink runs in the rain)',
            'Hand lens, coin, steel nail, vinegar for scratched powder',
            'A scale in every photo: coin, pen or hammer',
            'Water, first aid, and someone who knows where you are',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in your safety plan before you go?',
          replies: ['Go alone so no one distracts you', 'Tell someone where you are going and when you will be back', 'Take the steepest route for the best view', 'Skip checking the weather'],
          right: 1,
          why: 'If something goes wrong, someone must know where to look. Add the weather forecast, the trail you will stay on, and a buddy if you can.',
        },
      },
      {
        lab: {
          title: 'Plan a traverse on the map table',
          at: 0,
          intro: 'Back at the demonstration table. Luz has unrolled a map of a practice creek valley. Plan a traverse for it as you would for your own site.',
          steps: [
            {
              do: 'Read the practice map',
              see: 'Sandstone lies in the west, shale in the middle and limestone in the east. A dip symbol reads 25° east. A creek runs north to south along the shale.',
            },
            {
              do: 'Choose the direction of the walk',
              ask: 'Which traverse crosses the most units in the shortest walk?',
              replies: ['North to south along the creek', 'West to east, across the beds', 'Around the edge of the hill'],
              right: 1,
              why: 'Beds strike roughly north–south here, so a west–east line cuts across all of them. A line along strike stays in one unit.',
            },
            {
              do: 'Mark five stations',
              see: 'You place one in each unit and one at each contact. Luz notes you steered clear of the steep cliff at the creek’s bend.',
            },
            {
              do: 'Predict the oldest rock',
              ask: 'The beds dip east. Which end of your walk should have the oldest rock?',
              replies: ['The east end', 'It is impossible to tell', 'The west end'],
              right: 2,
              why: 'With beds dipping east in an undisturbed sequence, older layers lie to the west and younger ones to the east. Write that down as a prediction.',
            },
            {
              do: 'Write the safety line',
              see: 'In the notebook: "Mill Creek Park, 10 to noon, with Sam, back by 1. Staying on the trail." Luz says: "No safety line, no fieldwork."',
            },
          ],
          record: 'In your own words: why does the traverse cross the beds instead of following them?',
          after: 'Site, question, map, stations, safety. That is a field plan. Do the same for yours.',
        },
      },
      {
        note: {
          prompt: 'Write your site, your question, and why the site can answer it.',
          example: 'Site: the creek bank at the park. Question: which way do the beds tilt, and does it match the map? I can measure strike and dip at five stations.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a site that shows rock, is safe, is open to you, and is close enough to visit twice.',
      'Ask one question the site can answer, and write down what you expect before you read the map.',
      'Plan five stations along a line that crosses the beds. Ground distance = map distance × scale.',
      'Pack the same kit every time, and tell someone where you are going and when you will be back.',
    ],
    words: [
      { term: 'traverse', means: 'a planned line walked across an area, with stations along it' },
      { term: 'station', means: 'a numbered spot where you observe, measure and photograph' },
      { term: 'outcrop', means: 'a place where bedrock shows at the surface' },
      { term: 'map scale', means: 'the ratio of distance on a map to distance on the ground' },
    ],
    homework: {
      deed: 'Choose your site, pull its geologic map and write a one-page plan',
      how: '1. Pick a safe site near you that shows rock and is open to the public (a park creek, a trail cut, an overlook). Do not choose a cliff, a quarry or a highway shoulder.\n2. Find it on the USGS National Geologic Map Database or Macrostrat. Write the names, ages and rock types of the units, and any dip symbols.\n3. Write your question and three things you expect to see.\n4. Sketch a route with five stations on paper, work out its ground length from the map scale, and write a safety line. Text it to someone you trust.',
      link: 'https://ngmdb.usgs.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mine301-14',
    title: 'Your project: collect field data at five stations',
    minutes: 14,
    goals: [
      'Take a complete station record: place, rock, measurements and photo',
      'Measure strike and dip with a compass or phone and correct for declination',
      'Keep notes that separate what you see from what you think',
    ],
    steps: [
      {
        say: 'Today you walk it. At each station you do the same few things in the same order, so your data from station one and station five can be compared.',
        board: {
          title: 'MINE 301 · Lesson 14: Field data',
          lines: [
            'The station record',
            'Measuring strike and dip, and declination',
            'Photographs with a scale',
            'Observation versus interpretation',
          ],
        },
      },
      {
        say: 'A station record has five parts. Learn them and every stop takes a few minutes. Skip one, and you will wish you had it when you write up.',
        board: {
          title: 'A station record',
          lines: [
            'Number, date, time, GPS position',
            'Rock: color on a fresh surface, grain, minerals, tests',
            'Structure: bedding strike and dip, fractures, veins',
            'Photo numbers, and a quick sketch',
            'One line: what this station tells you',
          ],
        },
      },
      { say: 'Many parks forbid hammering or collecting. Obey the signs. Where you cannot break rock, look for a natural fresh break or a creek-washed face.' },
      {
        say: 'Now strike and dip. Lay the edge of a compass or your phone flat on a bedding surface. Level edge gives strike. The tilt at right angles gives dip.',
        board: {
          title: 'Compass work',
          lines: [
            'Lay the edge flat on the bedding surface',
            'Dip: read the tilt, 0° flat to 90° upright',
            'Strike: hold the edge level and read the heading',
            'Magnetic north is not true north: apply declination',
            'True = magnetic + east declination (subtract if west)',
          ],
        },
      },
      { say: 'Magnetic declination is the angle between magnetic north and true north. It varies by place and changes slowly. NOAA has a free calculator.' },
      { say: 'Some phone compass apps already show true north. Check the setting, so you do not correct twice.' },
      {
        solve: {
          title: 'Correct for declination',
          prompt: 'Your compass gives a strike bearing of 205° magnetic. The declination is 10° west. What is the true bearing in degrees?',
          answer: 195,
          tolerance: 1,
          unit: 'degrees',
          hints: [
            'West declination means true north lies west of magnetic north, so you subtract.',
            '205 − 10 = ?',
          ],
          solution: 'With a west declination you subtract: 205 − 10 = 195° true. With an east declination you would add instead.',
        },
      },
      {
        check: {
          ask: 'Three dip readings on one bedding surface: 24°, 31° and 27°. What do you record?',
          replies: ['31°, the largest', '27°, the middle value, and note the spread', '24°, the first', 'Any one, they are the same'],
          right: 1,
          why: 'Readings scatter because surfaces are rough. Record the middle or the average, about 27°, and note the range. Keep all three in your notes.',
        },
      },
      {
        say: 'Pitfalls. Measure on the bedding, not a joint or the cut face. Loose blocks give false dips, and metal swings a compass: cars, rebar, steel rails.',
      },
      {
        check: {
          ask: 'Your compass reads strangely next to a steel guardrail. What do you do?',
          replies: ['Use the reading anyway', 'Add 10° to the bearing', 'Throw the compass away', 'Move well away from the metal and take the reading again'],
          right: 3,
          why: 'Steel pulls a compass needle off magnetic north. Move away from it and retake the reading, and note in your book that you did.',
        },
      },
      {
        say: 'Photograph each station twice: once wide with a person or pen for scale, and once close up with a coin beside the feature. Add a number card.',
      },
      { say: 'Work in a steady order at every station: position, photo, rock, structure, notes. A routine means you do not forget the thing you needed.' },
      {
        say: 'Keep what you see apart from what you think. A reader needs to know which is which, and you will need it yourself when you check your work.',
        board: {
          title: 'Observation versus interpretation',
          lines: [
            'Observation: "Gray layers, 10 to 30 cm thick, tilted east"',
            'Interpretation: "Sandstone, probably a river deposit"',
            'Write them on separate lines',
            'Write down your doubts and your questions',
            'Never erase: cross out and write again',
          ],
        },
      },
      {
        lab: {
          title: 'Practice a station on a model outcrop',
          at: 1,
          intro: 'Over to the core samples, where Luz has a tilted slab with a smooth bedding surface and a phone-style clinometer. Run one full station.',
          steps: [
            {
              do: 'Lay the clinometer on the slab’s bedding surface',
              see: 'It reads 32°. Luz points out you laid it on the smooth bedding surface, not on the saw-cut side, which would have given you the wrong plane.',
            },
            {
              do: 'Find the strike',
              see: 'Turn the phone until its edge reads level, 0°. The compass heading along that edge is 118° magnetic. That edge is the strike line.',
            },
            {
              do: 'Convert to true',
              ask: 'Declination here is 6° east. What is the true strike?',
              replies: ['112°', '118°', '124°'],
              right: 2,
              why: 'East declination is added to a magnetic reading: 118° + 6° = 124° true.',
            },
            {
              do: 'Give the dip direction',
              ask: 'Strike is 124°, and the slab slopes toward the southwest. What is the dip direction?',
              replies: ['34°, northeast', '214°, southwest', '124°'],
              right: 1,
              why: 'Dip is 90° from strike. 124° ± 90° gives 34° or 214°. Southwest is 214°. Written out: strike 124°, dip 32° SW.',
            },
            {
              do: 'Photograph the slab with a scale',
              see: 'Luz sets a coin on the bedding and shoots from the side with a north arrow and a number card. "No scale, no photo," she says.',
            },
          ],
          record: 'In your own words: write the station record for this slab in the five-part format.',
          after: 'Place, rock, structure, photo, one line. That is a station. Do it five times and you have a dataset.',
        },
      },
      {
        say: 'After the visit, type your notes the same day, while you remember them. Put them in a spreadsheet, one row per station.',
        board: {
          title: 'Field notes to a spreadsheet',
          lines: [
            'Columns: station, date, lat, lon, rock, strike, dip, photo',
            'Add columns for notes and for doubts',
            'Do it the same day',
            'Back up the photos with the sheet',
            'Keep the original notebook pages',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is an observation, not an interpretation?',
          replies: ['Gray layers 10 to 30 cm thick tilt east at 27°', 'The beds are part of an anticline limb', 'This was a river about 300 million years ago', 'The cliff will fail soon'],
          right: 0,
          why: 'An observation is something you can see or measure. The other three are conclusions, and they need evidence beyond a single outcrop.',
        },
      },
      { say: 'Safety stays on the whole time. Watch your footing near water, keep clear of steep faces, and stop if the weather turns or the light fades.' },
      { say: 'If dips change from station to station, do not smooth them out. A change can mean a fold or a fault. It is data: report it as found.' },
      {
        note: {
          prompt: 'Write one station record for a place you know, using the five parts on the board.',
          example: 'Station 1. Park creek, 10:15. Gray layered rock, fine grain. Beds 28° SW. Photos 1 and 2. Layers tilt toward the creek.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A station record: number and position, rock on a fresh surface, structure, photos and a sketch, and one line of meaning.',
      'Lay the compass on a bedding surface. True bearing = magnetic + east declination, or minus west declination.',
      'Retake any reading near steel, record the middle of three, and keep every reading in your notes.',
      'Separate observations from interpretations, and type your notes the same day.',
    ],
    words: [
      { term: 'declination', means: 'the angle between magnetic north and true north at a place' },
      { term: 'clinometer', means: 'a tool or app that measures an angle of slope or dip' },
      { term: 'observation', means: 'what you directly see or measure' },
      { term: 'interpretation', means: 'what you conclude from your observations' },
      { term: 'bedding', means: 'the layering in sedimentary rock' },
    ],
    homework: {
      deed: 'Visit your site and record five stations in a spreadsheet',
      how: '1. Go to your site (tell someone first, and stay on trails and off steep faces).\n2. At each of five stations, write the five-part record: number and GPS position, rock description, strike and dip measured on a bedding surface (three readings, middle value), photos with a scale, and one line of meaning.\n3. Look up your declination (search NOAA’s magnetic field calculator) and correct each strike to true north.\n4. The same day, type the records into a spreadsheet with a column for observations and one for interpretations. Save the sheet and the photos.',
      link: 'https://www.ncei.noaa.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mine301-15',
    title: 'Your project: check your data and draw a section',
    minutes: 14,
    goals: [
      'Check field data for errors and compare it with the published map',
      'Draw a to-scale cross-section using apparent dip and true thickness',
      'Mark what you inferred and list what you do not know',
    ],
    steps: [
      {
        say: 'You have data. Now you test it. A good geologist checks the numbers before drawing a picture, because a clean drawing can hide a bad number.',
        board: {
          title: 'MINE 301 · Lesson 15: Check and draw',
          lines: [
            'Three checks on your data',
            'Compare with the published map',
            'A to-scale cross-section',
            'Mark what you inferred, list what you do not know',
          ],
        },
      },
      {
        say: 'Run three checks. Look for impossible values. Compare with the map. Sketch it and see whether the stations tell one story.',
        board: {
          title: 'Three checks',
          lines: [
            'Impossible values: dip over 90°, bearing over 360°',
            'Units and declination applied the same way every time',
            'Rock type and structure agree with the mapped unit',
            'Strike and dip agree with the map symbol, within a few degrees',
            'A rough sketch: do the stations tell one story?',
          ],
        },
      },
      { say: 'When your data and the map disagree, keep both. Maps are interpretations. Yours may be better, or wrong. Check it, then note both views.' },
      {
        check: {
          ask: 'One station reads 74° dip while the others read near 25°, and the map says 25°. What is the first step?',
          replies: ['Delete it', 'Average all five readings', 'Change it to 25° to match the map', 'Check for a loose block or a joint surface, and retake it'],
          right: 3,
          why: 'A single steep reading may be a loose block or a joint. Retake it on solid bedding. If it holds, it is data: perhaps a local fold, to be noted.',
        },
      },
      { say: 'First, check your arithmetic. Redo each strike correction and each average on a second pass. A slip in one station can bend the whole section.' },
      {
        say: 'Now the section. Draw the traverse line, plot the ground from the contours, mark contacts and add dips. Keep the same scale across and up.',
        board: {
          title: 'Cross-section steps',
          lines: [
            'Draw the traverse line and mark each station',
            'Plot the ground surface from the contours',
            'Mark each contact where it crosses the line',
            'Draw the beds at their apparent dip along the line',
            'Use the same scale across and up',
          ],
        },
      },
      { say: 'Choose a section scale that fits your page, such as 1 cm to 10 m, and write it on the drawing. Without a scale a section is only a cartoon.' },
      {
        say: 'Your traverse rarely crosses strike at exactly 90°. So use apparent dip from unit two: tan(apparent) = tan(true) × sin of the angle to strike.',
      },
      {
        solve: {
          title: 'Apparent dip for your section',
          prompt: 'Beds dip 30° true, and your traverse crosses the strike at 60°. Use `tan(apparent) = tan(true) × sin(α)`, with tan 30° = 0.577 and sin 60° = 0.866. What is the apparent dip in degrees?',
          answer: 26.6,
          tolerance: 0.3,
          unit: 'degrees',
          hints: [
            'Multiply 0.577 by 0.866.',
            '0.577 × 0.866 = 0.5. Take the arctangent of 0.5.',
          ],
          solution: 'tan(apparent) = 0.577 × 0.866 = 0.5. apparent = arctan 0.5 = 26.6°. Draw the beds at 26.6° in your section, not 30°.',
        },
      },
      { say: 'Draw thickness from your numbers, not by eye. Use width times the sine of the dip for each bed, and see whether it agrees with the map.' },
      {
        say: 'Vertical exaggeration is a trap. If the vertical scale is larger than the horizontal, every dip looks steeper. A true-scale section is honest.',
      },
      {
        check: {
          ask: 'A section is drawn with the vertical scale twice the horizontal. How do the beds look?',
          replies: ['The same as in the field', 'Flatter than they really are', 'Thinner, but with the correct dip', 'Steeper than they really are'],
          right: 3,
          why: 'Stretching the vertical axis makes every dip steeper. A 20° dip at twice the vertical scale would look about 36°. Draw at true scale, or label the exaggeration.',
        },
      },
      {
        solve: {
          title: 'Thickness from a map width',
          prompt: 'Two contacts are 40 m apart on level ground, along a section square to strike. The beds dip 25°. Use `thickness = width × sin(dip)`, with sin 25° = 0.423. What is the true thickness?',
          answer: 16.9,
          tolerance: 0.2,
          unit: 'meters',
          hints: [
            'The width along a section square to strike is 40 m.',
            '40 × 0.423 = ?',
          ],
          solution: 'thickness = 40 × sin 25° = 40 × 0.423 = 16.9 m. The section looks 40 m wide, but the bed is only about 17 m thick.',
        },
      },
      {
        lab: {
          title: 'Build the section in clay',
          at: 0,
          intro: 'Back to the demonstration table. Luz has a clay model with three tilted layers. Draw its section, then slice it to see if you were right.',
          steps: [
            {
              do: 'Lay a string across the model as the traverse',
              see: 'Luz stretches a string along the traverse. The three layers show along its length, and the strike meets the string at 60°.',
            },
            {
              do: 'Mark the contacts and measure spacing',
              see: 'Contacts fall at 0, 12 and 30 cm along the string. The layers dip 30° true on the model.',
            },
            {
              do: 'Compute the apparent dip',
              ask: 'True dip 30°, string at 60° to strike. What is the apparent dip?',
              replies: ['30°', '26.6°', '60°'],
              right: 1,
              why: 'tan(apparent) = tan 30° × sin 60° = 0.5, so about 26.6°. The slanted string shows a flatter dip than the true 30°.',
            },
            {
              do: 'Slice the clay down along the string',
              see: 'The cut face shows the layers tilting about 27°, matching your computed apparent dip rather than the full 30°.',
            },
            {
              do: 'Compare the slice with your drawing',
              ask: 'The slice shows a layer 6 cm thicker on the right than you drew. What is the best response?',
              replies: ['Shrink the layer in the drawing to match your first guess', 'Ignore it: sections are only rough', 'Find out why: a fold hinge, a fault or a drawing error'],
              right: 2,
              why: 'A mismatch is information. It may be a real thickening at a fold, or a mistake in your drawing. Either way you want to know, and say so in the report.',
            },
          ],
          record: 'In your own words: how did slicing the model tell you whether your section was right?',
          after: 'A section is a prediction. Slicing, or drilling, tests it. Without that, mark the unknowns plainly.',
        },
      },
      {
        say: 'Mark what you saw apart from what you guessed. Seen contacts are solid lines, inferred ones dashed. Every figure needs a title, scale and legend.',
        board: {
          title: 'Draw what you know, mark what you infer',
          lines: [
            'Solid lines: contacts you actually saw',
            'Dashed lines: contacts you inferred',
            'Question marks where you cannot tell',
            'Title, north arrow, scale and legend on every figure',
            'List what you do not know beside the section',
          ],
        },
      },
      { say: 'It is fine to find that your section has holes. Real sections do. The skill is showing exactly which parts are data and which parts are a good guess.' },
      { say: 'Ask someone with training to look it over: a geology teacher, a mineral club member or a state survey office. Note what they say.' },
      {
        explain: {
          ask: 'In your own words: why does your section need apparent dip, and what could be wrong with it?',
          look: ['apparent', 'strike', 'scale', 'inferred', 'dashed', 'true'],
          model: 'The traverse rarely crosses strike at a right angle, so beds look flatter in the section than their true dip, and apparent dip corrects that. It could be wrong where contacts are inferred, so those are dashed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check for impossible values, units and declination, agreement with the map, and a story that holds together. Retake odd readings.',
      'Draw the section at true scale with apparent dip: tan(apparent) = tan(true) × sin α. Thickness = width × sin(dip).',
      'Vertical exaggeration makes dips look steeper. Label it or avoid it.',
      'Solid lines are what you saw, dashed lines what you inferred. Say what you do not know, and ask someone to review.',
    ],
    words: [
      { term: 'vertical exaggeration', means: 'a section drawn with the vertical scale larger than the horizontal' },
      { term: 'inferred', means: 'worked out by reasoning, not seen directly' },
      { term: 'legend', means: 'the key that explains the symbols and colors in a figure' },
      { term: 'outlier', means: 'a reading far from the others' },
    ],
    homework: {
      deed: 'Check your five stations and draw a to-scale cross-section',
      how: '1. Look over your spreadsheet for impossible values, missing units or declination mistakes. Retake or flag any odd reading.\n2. Compare each station with the published map: rock type, structure, strike and dip. Note every disagreement and your best explanation.\n3. Draw a cross-section along your traverse at true scale on graph paper: ground profile from the contours, contacts, and beds at apparent dip. Use solid lines for what you saw and dashed for what you inferred.\n4. Add a title, scale, legend and a short list of what you do not know. If you can, show it to a teacher or club member and note their comments.',
      link: 'https://macrostrat.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mine301-16',
    title: 'Your project: write it up and show it',
    minutes: 13,
    goals: [
      'Assemble a clear two-page field report from your own data',
      'Turn the project into a résumé line, a portfolio piece and an interview answer',
      'Name sensible next steps for learning more geology and mining',
    ],
    steps: [
      {
        say: 'The last step is to finish and show it. A report nobody reads is half a project. Today you write it up and learn how to talk about it.',
        board: {
          title: 'MINE 301 · Lesson 16: Write it up',
          lines: [
            'The two-page field report',
            'A résumé line and a portfolio piece',
            'Saying it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report has a fixed shape, so a reader always knows where to look. Two pages is plenty. Short is a skill.',
        board: {
          title: 'Field report, page by page',
          lines: [
            'Title, your name, date, site and location map',
            'Question and method in three sentences',
            'Findings: the station table and the section',
            'Conclusion: the answer, in two or three sentences',
            'What I do not know, and what I would do next',
          ],
        },
      },
      { say: 'Your conclusion answers the question from lesson 13. If you did not get an answer, say so and why. That is honest science, and employers respect it.' },
      { say: 'Write with numbers and units, short sentences and captions on every figure. Cite your sources: the name of the map, who published it, and the year.' },
      {
        check: {
          ask: 'Which conclusion sentence is best for a field report?',
          replies: ['I learned a lot and the creek was nice.', 'The rocks tilt.', 'Beds at three stations strike near 120° and dip 27° SW, matching the map’s 25°.', 'Geology is a fascinating field.'],
          right: 2,
          why: 'It states what you found, with numbers, and compares it with the map. The others say nothing a reader could check.',
        },
      },
      {
        say: 'Now write the conclusion itself. It is the paragraph people read first. Make it specific, give two numbers, compare with the map and admit one doubt.',
      },
      {
        code: {
          title: 'Write your conclusion',
          kind: 'write',
          prompt: 'Write the conclusion of your field report in three to six sentences: the answer to your question with two numbers, how it compares with the map, and one thing you are unsure of.',
          starter: 'The site was interesting.',
          tests: [
            { name: 'About 45 to 130 words', words: [45, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives at least two numbers', count: '\\d+', min: 2 },
            { name: 'Compares with the map', uses: 'map', flags: 'i' },
            { name: 'Admits what is uncertain', uses: '(unsure|uncertain|not sure|could not|did not know|do not know)', flags: 'i' },
            { name: 'Avoids vague praise', lacks: '\\b(very|really|interesting|cool|nice)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the finding: what the beds do at your site, with a strike and a dip.',
            'Next, compare with the published map: does its dip symbol agree with yours, and by how many degrees?',
            'Finish with one honest doubt, such as a contact you inferred because gravel covered the creek bed.',
          ],
          solution: 'At the creek site, the sandstone beds strike about 120° and dip 27° to the southwest, based on three readings. The state survey map shows a 25° dip symbol nearby, so my data agree with it within 2 degrees. The beds young toward the southwest, which fits the mapped order of units. I am unsure about the contact between the sandstone and the shale, which I inferred because gravel covered the stream bed.',
          review: 'The professor looks for specific numbers, a comparison with the published map, and one honest limit, without vague words.',
          after: 'That paragraph could open any real field report. Now you know the shape.',
        },
      },
      { say: 'Before you send it, read it aloud once. Where you stumble, a reader will too. Cut every sentence that does not carry a fact or a number.' },
      {
        say: 'Next, the résumé. One line, built from a verb, what you did, how, and what came out. Be exact about what it was: an independent field study.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + method + result',
            'Mapped a creek-bank outcrop: 5 stations, strike and dip, section',
            'Name the tools: phone compass, USGS map, spreadsheet',
            'Put it under Projects, with a link to the PDF',
            'Be exact: do not claim a job you did not hold',
          ],
        },
      },
      { say: 'For a portfolio, save the report as a PDF with two figures and clean photos. Keep it in a shared folder or on a simple web page you can link.' },
      {
        say: 'In an interview, give the project in sixty seconds, in four beats. Practice it aloud once. It answers “tell me about something you built”.',
        board: {
          title: 'Sixty seconds, four beats',
          lines: [
            'The question: why this site',
            'What I did: stations, tools, a section',
            'What I found: one number and one surprise',
            'What I would do differently',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a weakness in your project. What is the best answer?',
          replies: ['Say there were none', 'Blame the weather', 'Say the published map was wrong', 'Name a real limit, such as inferred contacts, and what you would do next'],
          right: 3,
          why: 'Naming a real limit and a next step shows judgment. Claiming perfection, or blaming others, is a red flag to anyone who has done fieldwork.',
        },
      },
      {
        say: 'Where next? The next two classes, MINE 302 on rock mechanics and MINE 303 on mine design, put numbers on what you just sketched.',
        board: {
          title: 'Where this can go next',
          lines: [
            'MINE 302: rock mechanics and ground control',
            'MINE 303: mine design and operations',
            'QGIS: free mapping software, for a digital map',
            'Field camp, and your local geology or mineral club',
            'Licensure later: FE or FG exam, then PE or PG (check your state)',
          ],
        },
      },
      { say: 'Keep your notebook, spreadsheet and photos. If anyone asks how you got a number, you can show them. That habit is what makes a geologist trusted.' },
      { say: 'Last, share it. Send the report to someone who knows geology and ask for one comment. Use only your own photos, and respect any landowner request.' },
      {
        note: {
          prompt: 'Write the one-sentence version of your project, as you would say it to a friend.',
          example: 'I walked a creek in the park, measured how the rock layers tilt at five spots, and drew a cross-section that matched the state map.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A field report has five parts: title and location, question and method, findings, a specific conclusion, and what you do not know.',
      'Use numbers, units, captions and citations. A good conclusion states a finding, a number and a comparison with the map.',
      'Name the project on a résumé with a verb, the method and the result, and in an interview in four beats within a minute.',
      'Keep learning: MINE 302 and 303, QGIS, field camp, and a licensure path later.',
    ],
    words: [
      { term: 'field report', means: 'a short written account of what was observed and concluded at a site' },
      { term: 'portfolio', means: 'a collection of your work you can show to others' },
      { term: 'citation', means: 'the note that says where information came from' },
      { term: 'licensure', means: 'the legal license, such as a PE or PG, needed for certain professional work' },
    ],
    homework: {
      deed: 'Finish the two-page report, add a résumé line and send it to one reader',
      how: '1. Assemble the report: title and location map, question and method, your station table and cross-section, a conclusion with numbers, and what you do not know. Cite the map you used.\n2. Check that every figure has a title, scale and legend, and that every number has a unit.\n3. Save it as a PDF. Write one résumé line for it under Projects, and rehearse your sixty-second interview answer out loud once.\n4. Send the PDF to one person who knows geology, or a teacher, and ask for a single comment. Keep their answer with the report.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A mineral scratches calcite, but fluorite scratches it. Which hardness range fits?',
    replies: ['Below 3', 'Between 4 and 5', 'Above 5', 'Between 3 and 4'],
    right: 3,
    why: 'It scratches calcite (3), so it is harder than 3. Fluorite (4) scratches it, so it is softer than 4. Its hardness lies between 3 and 4.',
  },
  {
    ask: 'A sample weighs 100 g in air and 60 g in water. What is its specific gravity?',
    replies: ['2.5', '0.6', '1.67', '4.0'],
    right: 0,
    why: 'Displaced water weighs 100 − 60 = 40 g. SG = 100 ÷ 40 = 2.5. Dividing by the weight in water, 1.67, is a common slip.',
  },
  {
    ask: 'A rock has large, visible, interlocking crystals and no layers. Where did it most likely cool?',
    replies: [
      'On the surface, in a lava flow',
      'Slowly, deep underground',
      'In a river bed, settling slowly',
      'In a cave, from dripping water',
    ],
    right: 1,
    why: 'Large crystals take time to grow, so slow cooling deep down made them. Lava on the surface cools fast and makes fine-grained rock.',
  },
  {
    ask: 'A bed strikes east–west. Which dip direction is possible?',
    replies: ['East', 'West', 'North', 'Northeast and southwest only'],
    right: 2,
    why: 'Dip is at right angles to strike. An east–west strike dips north or south. North is possible; east and west would lie along the strike.',
  },
  {
    ask: 'On a flat map, the oldest rock lies in the middle of a pattern and the beds dip away from it on both sides. What structure is it?',
    replies: ['A syncline', 'An anticline', 'A normal fault', 'An unconformity'],
    right: 1,
    why: 'Old rock in the core, with limbs dipping away from the axis, is an anticline. A syncline has the youngest rock in the core and limbs dipping inward.',
  },
  {
    ask: 'A bed dips 40°. It crops out in a belt 200 m wide on flat ground, measured perpendicular to strike. About how thick is it? (sin 40° = 0.64)',
    replies: ['200 m', '64 m', '128 m', '156 m'],
    right: 2,
    why: 'Thickness = width × sin(dip) = 200 × 0.64 = 128 m. The outcrop always looks wider than the bed is thick unless the bed is vertical.',
  },
  {
    ask: 'A mine has 2 million tonnes of ore at 1.5 g/t gold. How much gold does it contain?',
    replies: ['3 tonnes of gold', '30 tonnes of gold', '1.33 tonnes of gold', '300 kilograms of gold'],
    right: 0,
    why: '2,000,000 t × 1.5 g/t = 3,000,000 g = 3,000 kg = 3 tonnes of gold. A tonne of rock yields only a pinch.',
  },
  {
    ask: 'Costs at a copper mine rise, and the price and recovery stay the same. What happens to the cutoff grade and the amount of ore?',
    replies: [
      'The cutoff falls, so there is more ore',
      'Nothing: ore is set by geology',
      'The cutoff rises, so some ore becomes waste',
      'The cutoff rises, so there is more ore',
    ],
    right: 2,
    why: 'Cutoff = cost ÷ (price × recovery), so higher costs raise it. Rock below the new cutoff no longer pays and becomes waste.',
  },
  {
    ask: 'A drill core run of 3.0 m returns 1.8 m of core. What is the recovery, and why does it matter?',
    replies: [
      '60%; lost core can bias the assays',
      '1.2%; it does not matter',
      '60%; it only affects the cost',
      '40%; lost core is always waste rock',
    ],
    right: 0,
    why: 'Recovery = 1.8 ÷ 3.0 = 60%. Lost core is often the soft, broken or rich rock, so the part you did not recover can bias the assay.',
  },
  {
    ask: 'A hole cuts a vein for 10 m of hole. It meets the vein’s plane at 30°. What is the true width of the vein?',
    replies: ['10 m', '8.7 m', '20 m', '5 m'],
    right: 3,
    why: 'True width = 10 × sin 30° = 10 × 0.5 = 5 m. The hole ran at a low angle to the vein, so the hole length overstates the thickness.',
  },
  {
    ask: 'Three holes hit the top of a seam at 400 m, 400 m and 340 m elevation. The third is 120 m from the line joining the first two, square to it. What is the dip?',
    replies: ['45°', '63.4°', '26.6°', '30°'],
    right: 2,
    why: 'The drop is 60 m over 120 m, so tan(dip) = 0.5 and the dip is 26.6°. The 63.4° answer turns the ratio upside down.',
  },
  {
    ask: 'A magnetic strike reading is 130°. The declination is 8° east. What is the true bearing?',
    replies: ['122°', '130°', '148°', '138°'],
    right: 3,
    why: 'East declination is added to a magnetic bearing: 130° + 8° = 138° true. Subtracting it, 122°, is the rule for a west declination.',
  },
  {
    ask: 'The regional column has a coal seam between shale and limestone, but a vertical hole meets shale, then limestone directly. Which fits a fault?',
    replies: ['A reverse fault repeated the layers', 'A normal fault removed a section', 'A syncline thickened the shale', 'A strike-slip fault bent the hole'],
    right: 1,
    why: 'The coal seam is missing, so part of the sequence was cut out. That is what a normal fault does to a vertical hole. A reverse fault repeats layers instead.',
  },
  {
    ask: 'Core intervals: 2 m at 4.0 g/t and 8 m at 0.5 g/t. What is the length-weighted composite grade over the 10 m?',
    replies: ['2.25 g/t', '1.2 g/t', '4.5 g/t', '0.9 g/t'],
    right: 1,
    why: '(2 × 4.0 + 8 × 0.5) ÷ 10 = 12 ÷ 10 = 1.2 g/t. The simple average, 2.25 g/t, ignores that the rich interval is short.',
  },
  {
    ask: 'Gold is $1,800 per ounce (31.1 g). Cost is $50 per tonne and recovery is 90%. What is the cutoff grade?',
    replies: ['1.60 g/t', '50 g/t', '0.86 g/t', '0.96 g/t'],
    right: 3,
    why: '$1,800 ÷ 31.1 = $57.9 per gram. Cutoff = 50 ÷ (57.9 × 0.9) = 0.96 g/t. Leaving out the recovery gives 0.86 g/t.',
  },
  {
    ask: 'A 3.0 m core run has natural pieces of 60, 8, 45, 25, 12 and 50 cm. What is the RQD?',
    replies: ['66.7%', '64%', '38%', '96%'],
    right: 1,
    why: 'Pieces of 10 cm or more: 60 + 45 + 25 + 12 + 50 = 192 cm. 192 ÷ 300 = 64%. Counting the 8 cm piece too would give 66.7%.',
  },
  {
    ask: 'A cross-section is drawn with the vertical scale twice the horizontal. What does it do to the beds?',
    replies: ['Makes them look flatter', 'Leaves them unchanged', 'Makes them look steeper than they are', 'Makes them look thinner only'],
    right: 2,
    why: 'Stretching the vertical axis exaggerates every dip. Draw sections at true scale, or label the vertical exaggeration clearly.',
  },
  {
    ask: 'A fault zone is 15 m thick. A tunnel meets it at 30° between the tunnel axis and the fault plane. How long is the tunnel in the zone?',
    replies: ['30 m', '7.5 m', '15 m', '26 m'],
    right: 0,
    why: 'length = thickness ÷ sin(angle) = 15 ÷ 0.5 = 30 m. A shallow crossing keeps the tunnel in the weak ground for twice the zone’s thickness.',
  },
  {
    ask: 'A standard is certified at 0.80% Cu with SD 0.02. The lab reports 0.85%. By a ±2 SD rule, what is the verdict?',
    replies: ['Pass: it is within 10%', 'Fail: re-assay the batch', 'Pass: it is close enough', 'Fail only if it is below 0.76%'],
    right: 1,
    why: 'Two SD is 0.04, so the limits are 0.76 to 0.84. A result of 0.85% is outside them, so the batch around it needs re-assaying.',
  },
  {
    ask: 'A rock has 1.0% sulfide sulfur and an NP of 50 kg CaCO₃ per tonne. Using AP = 31.25 × %S, what is its NPR?',
    replies: ['0.63', '50', '31.25', '1.6'],
    right: 3,
    why: 'AP = 31.25 × 1.0 = 31.25. NPR = 50 ÷ 31.25 = 1.6, between 1 and 2, so more testing is needed. Inverting the ratio gives 0.63.',
  },
];
