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
      how: 'Collect five different stones from a yard, a creek or a roadcut (leave private land alone). Test each: scratch it with a coin and a steel nail, check its streak on the back of a tile, note its color and grain, and put a drop of vinegar on it. Write what you found and guess the rock family. Check your guesses against the free USGS minerals pages.',
      link: 'https://www.usgs.gov/educational-resources/minerals-rocks-and-the-rock-cycle',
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
      { say: 'Magmatic deposits form as a big body of magma cools. Heavy minerals like chromite crystallize early and sink, forming layers, like cream settling.' },
      { say: 'Hydrothermal is the big one. Hot water, heated by magma, carries dissolved metals through cracks. As it cools or reacts, the metals fall out as veins.' },
      { say: 'A porphyry copper deposit is a giant version: thousands of tiny veinlets through a huge volume of rock. The grade is low, but the size is enormous.' },
      { say: 'Weathering makes deposits too. In warm, wet climates rain strips out soluble elements and leaves aluminum. That residue is bauxite, its main ore.' },
      { say: 'Placers: gold and other heavy grains settle where a stream slows. Banded iron formations are iron laid down in seas over two billion years ago.' },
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
      { say: 'If a blank comes back with gold in it, the lab is contaminating samples. If a standard reads wrong, the lab’s machine is off. Never skip them.' },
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
];
