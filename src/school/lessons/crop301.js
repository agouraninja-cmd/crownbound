// CROP 301 — Integrated Pest Management. Professor Adaeze Obiora, the Soil & Seed Room (the
// Glasshouse, Greenmantle). Weeds, insects and diseases told apart; scouting and thresholds;
// cultural, biological and chemical control; and pesticide safety, labels and resistance.
// Its stations: 0 the demonstration table (the scouting cards, a pesticide label — a made-up
// product), 1 the soil pit (Bram: corn roots and rootworm injury), 2 the seed trays (Zuri:
// seedlings and leaves to sort). Thresholds quoted are the published Upper Midwest ones and
// each lesson says to check the state's extension; the label in lesson 4 is a made-up product.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'crop301-1',
    title: 'Weeds, insects and diseases: telling them apart',
    minutes: 13,
    goals: [
      'Sort a weed as a grass, broadleaf or sedge, and annual or perennial',
      'Tell chewing, sucking and boring insect damage apart',
      'Explain the disease triangle and read a pattern in a field',
    ],
    steps: [
      {
        say: "Welcome to Integrated Pest Management. I'm Professor Obiora. Before you can manage a pest, you have to know which kind you are looking at.",
        board: {
          title: 'CROP 301 · Lesson 1: Telling pests apart',
          lines: [
            'A pest is anything that cuts yield or quality',
            'Weeds · insects · diseases (and nematodes)',
            'Each has different habits and different controls',
            'A wrong ID means wasted money and a failed spray',
          ],
        },
      },
      { say: 'Farmers lose billions of dollars a year to pests. Many of those losses come from treating the wrong thing, or from treating at the wrong time.' },
      {
        say: 'Weeds first. A weed is just a plant growing where you do not want it. Most fall into three groups, and you can tell them by hand.',
        board: {
          title: 'Three groups of weeds',
          lines: [
            'Grasses: narrow leaves, parallel veins, one seed leaf',
            '  foxtail, crabgrass, quackgrass',
            'Broadleaves: wide leaves, net veins, two seed leaves',
            '  waterhemp, velvetleaf, giant ragweed',
            'Sedges: triangular stem. "Sedges have edges."',
          ],
        },
      },
      { say: 'Group matters because many herbicides work on only one group. A grass killer will not touch a broadleaf, and the reverse.' },
      { say: 'Next, life cycle. An annual makes seed and dies within a year. A perennial lives on, and regrows each year from roots or rhizomes.' },
      { say: 'Killing the top of a perennial like Canada thistle or quackgrass leaves the roots alive. It comes back. Annuals are stopped by stopping their seed.' },
      {
        check: {
          ask: 'You roll a weed stem between your fingers. It has three distinct edges and feels solid. It grows in a wet patch. What is it most likely?',
          replies: ['A grass', 'A broadleaf', 'A sedge, such as nutsedge', 'A vine'],
          right: 2,
          why: 'A stem with three edges is the sedge test. Sedges look like grass but are not, and many grass herbicides miss them. Yellow nutsedge likes wet spots.',
        },
      },
      {
        say: 'Insects next. You can often tell what ate your crop from the damage, even if the insect has gone. It comes down to mouthparts.',
        board: {
          title: 'Insect damage by mouthparts',
          lines: [
            'Chewing: holes, ragged edges, dark droppings (frass)',
            '  beetles, caterpillars, rootworm larvae on roots',
            'Piercing-sucking: curled, speckled, sticky (honeydew)',
            '  aphids, leafhoppers, stink bugs',
            'Boring: tunnels in stalks or ears (corn borer)',
          ],
        },
      },
      { say: 'Life stage matters too. In a beetle or moth, the larva usually does the eating. The adult may only sip nectar or lay eggs.' },
      { say: 'Aphids and stink bugs are different. Their young, called nymphs, look like small adults, and every stage feeds. Know who does the damage.' },
      {
        say: 'Diseases are caused by living things too, mostly fungi, but also bacteria, viruses and microscopic roundworms called nematodes.',
        board: {
          title: 'The disease triangle',
          lines: [
            'A susceptible HOST plant',
            'A PATHOGEN that is present',
            'A favorable ENVIRONMENT (and enough time)',
            'Take away any one side and there is no disease',
          ],
        },
      },
      { say: 'Gray leaf spot of corn is a fungus that likes warm, humid weather and old corn residue. White mold likes cool, wet, dense soybean canopies.' },
      { say: 'Goss’s wilt is a bacterium that enters corn through wounds like hail. Soybean cyst nematode feeds on roots and can stunt a field without leaf spots.' },
      {
        check: {
          ask: 'A grower plants a susceptible corn hybrid into residue carrying gray leaf spot spores, but the whole summer is hot and dry. What do you expect?',
          replies: ['Severe disease, since the host and the spores are there', 'Little disease, since the environment is not favorable', 'Disease only on the lower leaves', 'A bacterial disease takes over'],
          right: 1,
          why: 'All three sides of the triangle are needed. With the host and the pathogen but no humid weather, the fungus does not spread much. Weather is the side farmers cannot change.',
        },
      },
      {
        say: 'Last clue: the pattern in the field. Where the trouble sits often tells you its cause before you see a single pest.',
        board: {
          title: 'What a pattern suggests',
          lines: [
            'Whole field even: weather, nutrition, or hybrid problem',
            'Patches that spread: weeds, soil-borne disease, insects',
            'Straight bands or sprayer width: equipment or herbicide',
            'Low wet spots only: drowning, root rots',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting leaves and seedlings',
          at: 2,
          intro: 'Come over to the seed trays. Zuri has laid out weed seedlings and leaves with problems. Your job is to say what each one is.',
          steps: [
            {
              do: 'Look at the first seedling',
              ask: 'One seed leaf, a narrow blade, and fine parallel veins. Which group is it?',
              replies: ['A grass', 'A broadleaf', 'A sedge'],
              right: 0,
              why: 'One seed leaf with parallel veins makes it a grass, a monocot. Foxtail and crabgrass seedlings look just like this.',
            },
            {
              do: 'Look at the second seedling',
              see: 'It has two paddle-shaped seed leaves, then true leaves with a net of veins. It is a broadleaf, a dicot, such as waterhemp or velvetleaf.',
            },
            {
              do: 'Ask why the group matters',
              ask: 'Why does Zuri bother sorting a seedling into grass or broadleaf?',
              replies: ['Many herbicides work on only one group, so the wrong guess fails', 'Grasses are always the worse weed', 'It only matters for naming it'],
              right: 0,
              why: 'Herbicides are often selective. Choosing one for the wrong group wastes the spray and lets the weeds grow bigger while you wait.',
            },
            {
              do: 'Look at the leaf with holes',
              ask: 'The leaf has ragged holes and small dark green droppings, but no bug in sight. What made it?',
              replies: ['A sucking insect such as an aphid', 'A chewing insect such as a caterpillar', 'A fungus'],
              right: 1,
              why: 'Holes and frass, which is insect droppings, are the signs of a chewing insect. A sucker would leave curled, speckled leaves and sticky honeydew instead.',
            },
            {
              do: 'Look at the leaf with tan lesions',
              see: 'Long tan rectangles run between the veins of a corn leaf, with no insect anywhere. The lesions are stopped by the veins. That points to a fungal leaf disease like gray leaf spot.',
            },
          ],
          record: 'In your own words: how would you tell insect damage from disease damage on a leaf?',
          after: 'Good eyes. Always confirm with an ID guide or your extension office, because look-alikes are everywhere.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write one clue for telling a grass from a broadleaf, and one for chewing damage versus a disease.',
          example: 'Grass: parallel veins, one seed leaf. Chewing: holes and droppings.',
        },
      },
      { pause: PAUSE },
      { say: 'Name the pest first, then the stage, then the cause. The control follows from that, and we start on it in the next lesson.' },
    ],
    recap: [
      'Weeds sort into grasses, broadleaves and sedges, and into annuals and perennials. Perennials regrow from roots.',
      'Chewing, sucking and boring insects leave different damage. The larva is often the stage that eats.',
      'Disease needs a susceptible host, a pathogen and a favorable environment. Remove one side and it stops.',
      'The pattern in a field, even, patchy or in bands, narrows the cause before you find any pest.',
    ],
    words: [
      { term: 'pest', means: 'any weed, insect, disease or other organism that reduces yield or quality' },
      { term: 'broadleaf', means: 'a plant with wide, net-veined leaves and two seed leaves' },
      { term: 'perennial', means: 'a plant that lives more than two years and regrows from roots' },
      { term: 'frass', means: 'the droppings of a chewing insect' },
      { term: 'pathogen', means: 'an organism that causes disease, such as a fungus or bacterium' },
      { term: 'disease triangle', means: 'host, pathogen and environment: all three must be present' },
    ],
    homework: {
      deed: 'Identify three weeds near you and sort each one',
      how: 'Take a 15-minute walk around a yard, park or garden. Pick three weeds and identify them with a field guide, extension weed ID page or a plant ID app. Write each one as grass, broadleaf or sedge, and annual or perennial, and which part you used to tell.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'crop301-2',
    title: 'Scouting fields and economic thresholds',
    minutes: 13,
    goals: [
      'Scout a field with a fair route and a record',
      'Explain the economic injury level and the action threshold',
      'Decide whether to treat from a count and a break-even',
    ],
    steps: [
      {
        say: 'Now that you can name a pest, you need to know how many there are. Scouting turns a worry into a number.',
        board: {
          title: 'CROP 301 · Lesson 2: Scouting and thresholds',
          lines: [
            'How to scout a field fairly',
            'What a threshold is, and why it exists',
            'Break-even: when does spraying pay?',
            'A real example: soybean aphids',
          ],
        },
      },
      { say: 'Scouting means walking a field on a schedule, looking and counting. You cannot manage what you do not measure, and a drive-by is not scouting.' },
      {
        say: 'Walk a W or a zigzag, and stop at several places that spread across the field. Look at the edges, but also the middle.',
        board: {
          title: 'How to scout',
          lines: [
            'Walk a zigzag or W through the field',
            'Five or more stops; at each, check about 20 plants',
            'Check edges and interior, since pests often start at edges',
            'Same method each visit; write down date, stage, counts',
            'Mark any hot spot so you can find it again',
          ],
        },
      },
      { say: 'Scout weekly in season, and more often when a pest is climbing. Counts from last week do not tell you about today.' },
      { say: 'But not every pest matters. A plant can lose some leaf or carry a few insects with no loss in yield. The question is how many it takes to hurt.' },
      {
        say: 'There are two numbers to know. The first is the economic injury level, the point where the damage costs as much as controlling it.',
        board: {
          title: 'Two numbers',
          lines: [
            'Economic injury level (EIL): loss = cost of control',
            '  EIL = control cost ÷ (crop price × loss per pest)',
            'Action threshold (ET): the count where you act',
            '  set BELOW the EIL, to leave time to spray',
          ],
        },
      },
      { say: 'Why below? A spray takes days to arrange, and pests keep growing in the meantime. If you wait for the EIL, you arrive after the damage starts.' },
      {
        check: {
          ask: 'Why is the action threshold set lower than the economic injury level?',
          replies: ['Pests do not matter below the injury level', 'It gives time to arrange and apply control before damage costs money', 'Chemicals work better at low counts', 'Thresholds are set by the dealer'],
          right: 1,
          why: 'The threshold is a warning line. Arranging and applying a treatment takes days, and the population keeps growing, so acting at the threshold keeps it from reaching the EIL.',
        },
      },
      {
        say: 'Here is a real one. Upper Midwest universities use a soybean aphid threshold based on research. Check your own state for its numbers.',
        board: {
          title: 'Soybean aphid threshold (Upper Midwest)',
          lines: [
            'Action threshold: 250 aphids per plant',
            'On 80% or more of the plants, and rising',
            'Applies roughly R1 through R5 growth stages',
            'EIL is about 650 per plant: a few days of lead time',
          ],
        },
      },
      { say: 'The aphids can double in just a few days in warm weather, so the day you cross the line matters. Scout again in three or four days when you are close.' },
      {
        lab: {
          title: 'Scouting a soybean field',
          at: 0,
          intro: 'Come to the demonstration table. Bram has laid out scouting cards for a soybean field at R3, with aphid counts from five stops.',
          steps: [
            {
              do: 'Plan the route on the field map',
              see: 'You mark a zigzag with five stops, two near edges and three inside. At each stop you will check 20 plants and write down the average aphids per plant.',
            },
            {
              do: 'Average the five stops',
              ask: 'Stop averages: 120, 180, 90, 210 and 150 aphids per plant. What is the field average?',
              replies: ['75 per plant', '150 per plant', '210 per plant', '750 per plant'],
              right: 1,
              why: 'Add them: 120 + 180 + 90 + 210 + 150 = 750, then divide by the five stops. The average is 150. The sum, 750, is not a per-plant number.',
            },
            {
              do: 'Compare with the threshold',
              ask: 'The threshold is 250 per plant on 80% of plants, rising. What do you do today?',
              replies: ['Spray today, to be safe', 'Do nothing for the rest of the season', 'Not yet: rescout in three or four days'],
              right: 2,
              why: '150 is under 250, so spraying now throws away money and any natural enemies. But the aphids are rising, so look again in three or four days.',
            },
            {
              do: 'Rescout four days later',
              see: 'The new counts are 210, 290, 180, 330 and 240. That averages 250 per plant, nearly every plant has aphids, and the numbers are still climbing.',
            },
            {
              do: 'Make the call',
              ask: 'At 250 per plant and rising, what is the best move?',
              replies: ['Wait until it reaches 650', 'Plan a treatment now, to be done in a few days', 'Ignore it, since soybeans compensate'],
              right: 1,
              why: 'The threshold exists so you act before the EIL. Choose a product, check the label and spray within a few days, then scout again to confirm that it worked.',
            },
            {
              do: 'Write up the record',
              see: 'You note the date, field, growth stage R3, stops, average counts, weather and the decision. Next season those notes show which fields get hit first.',
            },
          ],
          record: 'In your own words: why do we wait until a threshold instead of spraying at the first aphid?',
          after: 'That is a real scouting trip. Pest managers do it all summer, and their notes are as valuable as their eyes.',
        },
      },
      { say: 'The other half is the arithmetic of whether spraying pays. The cost of the spray divided by the crop price gives the break-even yield.' },
      {
        solve: {
          title: 'The break-even yield',
          prompt: 'An insecticide costs $12/acre and the sprayer costs $6/acre to apply. Soybeans sell for $10 per bushel. How many bushels per acre of loss must the spray prevent to break even?',
          answer: 1.8,
          tolerance: 0.05,
          unit: 'bu per acre',
          hints: [
            'Add the product and the application first. That is the total cost per acre.',
            '$18 total ÷ $10 per bushel. If the spray saves more than that, it pays.',
          ],
          solution: 'Total cost = $12 + $6 = $18 per acre. Break-even yield = $18 ÷ $10 per bu = 1.8 bu per acre. A spray that saves more than 1.8 bu per acre pays for itself.',
          after: 'Weeds are different: waterhemp can set hundreds of thousands of seeds per plant, so many managers tolerate almost none of it.',
        },
      },
      { say: 'Disease scouting works on risk. Watch first symptoms, weather and crop stage together. Your state gives rules for when a fungicide pays.' },
      {
        check: {
          ask: 'A scout counts only on the field edge, where aphids are heaviest, and sprays the whole field. What is the likely error?',
          replies: ['The count overstates the field, so the spray may not pay', 'The count understates the field', 'There is no error if the stop is flagged', 'Edges never have pests'],
          right: 0,
          why: 'Pests often start at edges, so an edge-only count runs high. A fair route samples edge and interior, and sometimes only the edge needs treatment.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is an action threshold, and why not just spray whenever you find the pest?',
          look: ['threshold', 'cost', 'damage', 'timing'],
          model: 'An action threshold is the count at which you should treat to stop the pest from reaching the economic injury level. Below it the damage does not pay for the spray, so treating wastes money and hurts natural enemies.',
        },
      },
      { pause: PAUSE },
      { say: 'Count, compare, then decide. That is the whole rhythm of IPM, and the notes you keep make you better each year.' },
    ],
    recap: [
      'Scout on a zigzag with five or more stops, about 20 plants each, edges and interior, with written records.',
      'The economic injury level is where damage equals control cost. The action threshold sits below it, to leave time to act.',
      'Soybean aphid example: 250 per plant on 80% of plants and rising, about R1 to R5. Check your state.',
      'Break-even yield = cost per acre ÷ crop price. Treat only when the pest will cost more than that.',
    ],
    words: [
      { term: 'scouting', means: 'walking a field on a schedule to count pests and damage' },
      { term: 'economic injury level', means: 'the pest level at which crop loss costs as much as control' },
      { term: 'action threshold', means: 'the count at which you treat to stop the pest reaching the injury level' },
      { term: 'break-even yield', means: 'the yield a treatment must save to pay for itself' },
      { term: 'growth stage', means: 'a labeled step in a crop’s life, such as R3 in soybeans' },
    ],
    homework: {
      deed: 'Scout a garden or lawn plot and keep a record',
      how: 'Pick a garden bed, lawn patch or a few houseplants. Walk a zigzag with five stops, and at each look at ten plants for one pest or kind of damage. Write the date, stops and counts, work out the average per plant, and say whether you would treat if you had a threshold of 3.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'crop301-3',
    title: 'Cultural, biological and chemical controls',
    minutes: 13,
    goals: [
      'Name the layers of an IPM program from prevention to suppression',
      'Give an example of a cultural, a biological and a chemical control',
      'Rate rootworm root injury and choose a control for it',
    ],
    steps: [
      {
        say: 'IPM does not mean no chemicals. It means picking the cheapest, safest tool that works, and using several kinds together.',
        board: {
          title: 'CROP 301 · Lesson 3: The controls',
          lines: [
            'The IPM ladder: prevent, avoid, monitor, suppress',
            'Cultural controls: change how you farm',
            'Biological controls: let helpers do the work',
            'Chemical controls: targeted, and not first',
          ],
        },
      },
      {
        say: 'Think of a ladder. You start at the bottom with the cheap and quiet moves, and only climb when the lower rungs are not enough.',
        board: {
          title: 'The IPM ladder',
          lines: [
            '1. Prevention: clean seed, clean equipment',
            '2. Avoidance: rotation, resistant varieties, timing',
            '3. Monitoring: scouting and thresholds',
            '4. Suppression: biological, mechanical, then chemical',
          ],
        },
      },
      { say: 'Cultural controls are changes in how you farm that make the field a worse home for pests. They are often free, and they work before the pest arrives.' },
      { say: 'Crop rotation is the classic. A pest that feeds on one crop starves when you plant another. It also helps with disease, weeds and nematodes.' },
      { say: 'Rootworm beetles lay eggs in cornfields in late summer. The eggs hatch next spring. If soybeans stand there, the larvae have no corn root to eat.' },
      { say: 'Watch for exceptions. In parts of the Corn Belt, some western corn rootworm beetles now lay eggs in soybeans. Rotation then stops working there.' },
      {
        check: {
          ask: 'Which of these is a cultural control?',
          replies: ['Spraying an insecticide at the threshold', 'Releasing lady beetles into the field', 'Rotating from corn to soybeans to break a pest cycle', 'Counting aphids on twenty plants'],
          right: 2,
          why: 'Rotation changes the farming system so the pest has no host. Spraying is chemical, lady beetles are biological, and counting is monitoring, which is a step, not a control.',
        },
      },
      { say: 'Other cultural tools: resistant varieties, a planting date that dodges a pest, and narrower soybean rows that shade out late weeds.' },
      {
        say: 'Biological control uses living helpers. In field crops the main idea is to protect the ones already there.',
        board: {
          title: 'Natural enemies',
          lines: [
            'Predators: lady beetles, lacewings, ground beetles',
            'Parasitoids: tiny wasps that lay eggs inside a pest',
            '  parasitized aphids turn into tan "mummies"',
            'Pathogens: fungi and Bt, a bacterium that kills larvae',
          ],
        },
      },
      { say: 'A broad-spectrum spray kills helpers as well as pests. Then the pest can rebound faster, with no enemies left to hold it down.' },
      { say: 'Mechanical control is part of the toolkit too: cultivating between rows, mowing, or hand-pulling a few escapes before they set seed.' },
      {
        lab: {
          title: 'Rootworm injury in the soil pit',
          at: 1,
          intro: 'Come over to the soil pit. Bram dug up corn plants from two fields last week, one after soybeans and one corn after corn.',
          steps: [
            {
              do: 'Look at the roots from corn after soybeans',
              see: 'The root ball is full, white and fibrous, with only a few small scars. The plant stands straight. Rotation left the larvae with nothing to eat last spring.',
            },
            {
              do: 'Look at the roots from corn after corn',
              see: 'Whole rings of roots are chewed to stubs near the stalk. Some plants lean over and curve back up at the base. Bram calls them goosenecks.',
            },
            {
              do: 'Rate the damage on the node-injury scale',
              ask: 'The scale counts nodes, rings of roots, pruned back. Two full nodes are eaten to within an inch and a half of the stalk. What is the rating?',
              replies: ['0', '1', '2', '3'],
              right: 2,
              why: 'The Iowa State scale runs 0 to 3 and counts the nodes pruned: 0 none, 1 one node, 2 two nodes, 3 three or more. Two nodes pruned is a rating of 2.',
            },
            {
              do: 'Choose a control for next year',
              ask: 'This field had heavy injury. What is the best next-year plan to start with?',
              replies: ['Plant corn again, since the damage is done', 'Add extra nitrogen to make up for the roots', 'Rotate to soybeans, and scout adults in late summer'],
              right: 2,
              why: 'Rotation is the cheapest and strongest cultural control. Scouting adults tells you whether your local beetles lay eggs in soybeans, so you know if rotation will hold.',
            },
          ],
          record: 'In your own words: why was the corn-after-soybean field in better shape than the corn-after-corn one?',
          after: 'You just rated roots like an entomologist. A tractor driver may never see this, but the yield monitor does.',
        },
      },
      {
        say: 'Chemical control is the last step, and you choose among several kinds of chemical. Each choice changes the risk to the helpers and to the future.',
        board: {
          title: 'Chemical choices',
          lines: [
            'Herbicides: pre-emergence (residual) or post-emergence',
            '  selective (one group) or non-selective',
            'Insecticides: narrow or broad spectrum; seed treatments',
            'Fungicides: protect before disease, or work in the plant',
            'Choose the narrowest product that will do the job',
          ],
        },
      },
      {
        check: {
          ask: 'Aphids are just under the threshold, and the field is full of lady beetles and tan aphid mummies. What is the best move?',
          replies: ['Spray a broad-spectrum insecticide now', 'Wait and rescout, because helpers may knock the aphids back', 'Plow the field under', 'Add extra fertilizer'],
          right: 1,
          why: 'Lady beetles and parasitized mummies are free control. A broad-spectrum spray would kill them and could make a later outbreak worse. Rescout in a few days.',
        },
      },
      {
        note: {
          prompt: 'Pick one pest and write one cultural, one biological and one chemical control you could use against it.',
          example: 'Corn rootworm: rotate to soybeans; protect ground beetles; use a soil insecticide only where scouting shows adults.',
        },
      },
      { pause: PAUSE },
      { say: 'Use the quiet tools first and the loud ones last, and you will keep your yields, your helpers and your options.' },
    ],
    recap: [
      'The IPM ladder: prevention, avoidance, monitoring, then suppression. Chemicals sit at the top, not the bottom.',
      'Cultural controls, such as rotation and resistant varieties, change the system. Rotation can fail where pests have adapted.',
      'Biological control means natural enemies: predators, parasitoids and pathogens. Broad-spectrum sprays can kill them.',
      'Choose the narrowest chemical that works, and scout again after to check that it did.',
    ],
    words: [
      { term: 'cultural control', means: 'changing how a crop is grown to make the field worse for pests' },
      { term: 'crop rotation', means: 'growing different crops in a planned order on the same field' },
      { term: 'natural enemy', means: 'a predator, parasite or pathogen that attacks a pest' },
      { term: 'parasitoid', means: 'an insect whose young develop inside and kill a single host, like a tiny wasp in an aphid' },
      { term: 'broad-spectrum', means: 'a pesticide that kills many kinds of organisms, including helpful ones' },
      { term: 'residual', means: 'a herbicide that stays active in the soil and stops new weeds sprouting' },
    ],
    homework: {
      deed: 'Plan a three-tool IPM program for one pest',
      how: 'Choose a pest of a crop or garden plant you know, such as aphids on tomatoes or foxtail in a lawn. Look up its management in your state extension guide. Write one cultural, one biological and one chemical option, and when you would start each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'crop301-4',
    title: 'Pesticide safety, labels and resistance',
    minutes: 14,
    goals: [
      'Find the key facts on a pesticide label and follow them',
      'Explain how resistance develops and how to slow it',
      'Calibrate a sprayer in gallons per acre',
    ],
    steps: [
      {
        say: 'You will sometimes need a pesticide. Three things protect you, your neighbors and your future: the label, the safety rules and resistance management.',
        board: {
          title: 'CROP 301 · Lesson 4: Labels and resistance',
          lines: [
            'The label is the law',
            'Protecting people, pollinators and water',
            'How resistance starts and how to slow it',
            'Calibrating a sprayer',
          ],
        },
      },
      { say: 'In the U.S., using a pesticide in a way the label does not allow is a violation of federal law. So it is not a suggestion. It is the law.' },
      {
        say: 'A label is long, but it has a layout. Learn where things are, and you can read any of them in minutes.',
        board: {
          title: 'Parts of a label',
          lines: [
            'Signal word: CAUTION · WARNING · DANGER (most hazardous)',
            'Active ingredient, EPA registration number, group number',
            'PPE: gloves, eyewear, clothing you must wear',
            'Directions: crops, rate, timing, maximum per season',
            'REI and PHI · environmental hazards · storage, disposal',
          ],
        },
      },
      { say: 'REI is the restricted-entry interval: how long before people may go back into a treated field. PHI is the pre-harvest interval: the wait to harvest.' },
      { say: 'The most dangerous moment is mixing and loading the concentrate, so wear the full PPE there. Keep a poison control number handy: 1-800-222-1222.' },
      { say: 'Some products are restricted use. Only a certified applicator, someone trained and licensed by the state, may buy or apply them.' },
      {
        lab: {
          title: 'Reading a pesticide label',
          at: 0,
          intro: 'Come to the demonstration table. This label for "Fieldguard 4SC" is made up for class, but it has the parts of a real one.',
          steps: [
            {
              do: 'Find the signal word and PPE',
              see: 'At the top it says CAUTION, the lowest level. The PPE line reads long sleeves, long pants, shoes and socks, and chemical-resistant gloves for mixing.',
            },
            {
              do: 'Check which crops are listed',
              ask: 'The label lists field corn only. You have soybeans with weeds. May you use it?',
              replies: ['Yes, soybeans are close to corn', 'No: soybeans are not on the label', 'Yes, at half the rate'],
              right: 1,
              why: 'You may only use a product on the sites the label lists. A different crop may be hurt by it, and it would also be illegal. The law does not accept halving the rate.',
            },
            {
              do: 'Find the REI and the PHI',
              ask: 'REI is 12 hours, PHI is 45 days. You spray at 8 AM Monday. When may a worker walk in unprotected?',
              replies: ['Right away, once it looks dry', 'After 8 PM Monday', 'After 45 days'],
              right: 1,
              why: 'The REI is the wait before people may re-enter without PPE, so 12 hours later, at 8 PM. The 45 days is the PHI, which is about harvest, not about walking in.',
            },
            {
              do: 'Read the environmental hazards',
              see: 'It says to keep it out of water, that it is toxic to fish, and not to spray when wind may carry it off the field. Another line warns about groundwater on sandy soil.',
            },
            {
              do: 'Find the group number',
              ask: 'The label says "Group 5". A neighbor’s waterhemp survived years of Group 5 sprays. What helps most?',
              replies: ['The same product again, at a higher rate than labeled', 'Rotate or tank-mix with a product that works in another group', 'Spray more often with the same group'],
              right: 1,
              why: 'The group number names the mode of action. Waterhemp that survives one group needs a different, effective mode of action. Over-rate use is illegal and breeds more resistance.',
            },
          ],
          record: 'In your own words: which three label items matter most to you before you ever open the jug?',
          after: 'Read the label before you buy, again before you mix, and again before you apply. Pros do all three, every time.',
        },
      },
      {
        say: 'Now resistance. In any big population of weeds or insects, a few individuals can survive a chemical by chance. That is natural variation.',
        board: {
          title: 'How resistance develops',
          lines: [
            'A few individuals already survive the chemical',
            'Spraying kills the susceptible ones',
            'The survivors reproduce and pass it on',
            'Repeat with the same mode of action: resistant population',
          ],
        },
      },
      { say: 'Waterhemp is now resistant to several herbicide groups in many fields. Glyphosate is Group 9, atrazine is Group 5. Some plants resist both.' },
      {
        check: {
          ask: 'A grower sprays the same insecticide group three times a season for eight seasons, and it works less each year. What is the best explanation?',
          replies: ['The chemical wears out in the jug', 'Survivors carrying resistance have been reproducing each year', 'Insects learn to avoid it', 'The label is out of date'],
          right: 1,
          why: 'Each spray kills the susceptible insects and spares the resistant ones, which breed. After a few generations the resistant ones are most of the population.',
        },
      },
      {
        say: 'The defense is variety and force: many tools, at the right rates, with different modes of action.',
        board: {
          title: 'Slowing resistance',
          lines: [
            'Rotate AND mix modes of action (group numbers)',
            'Use the full labeled rate, never half',
            'Add cultural and mechanical controls',
            'Scout after spraying; stop escapes setting seed',
            'Clean equipment; use refuge where it is required',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice does the most to slow resistance in waterhemp?',
          replies: ['Spraying one cheap product at a half rate to save money', 'Using several effective modes of action plus cultural controls', 'Spraying only after the weeds are waist high', 'Switching brands but staying in the same group'],
          right: 1,
          why: 'Pressure from many different tactics makes it hard for any one trait to survive. Half rates leave survivors, and a new brand in the same group is the same mode of action.',
        },
      },
      { say: 'One last skill: calibration. Too little spray fails; too much wastes product and breaks the label. Gallons per acre is the key number.' },
      {
        say: 'Here is the standard formula, with a worked example.',
        board: {
          title: 'Sprayer output in gallons per acre',
          lines: [
            'GPA = (GPM × 5,940) ÷ (MPH × nozzle spacing in inches)',
            'GPM = gallons per minute per nozzle',
            'Example: 0.5 GPM, 6 mph, 20-inch spacing',
            '0.5 × 5,940 = 2,970 · 6 × 20 = 120',
            '2,970 ÷ 120 = 24.75 gallons per acre',
          ],
        },
      },
      {
        solve: {
          title: 'Calibrate the sprayer',
          prompt: 'Each nozzle puts out 0.4 gallons per minute. You drive 5 mph with nozzles 20 inches apart. Using GPA = (GPM × 5,940) ÷ (MPH × spacing), what is the output in gallons per acre?',
          answer: 23.76,
          tolerance: 0.2,
          unit: 'gal per acre',
          hints: [
            'Multiply the nozzle output by 5,940 first, then multiply speed by spacing.',
            '0.4 × 5,940 = 2,376, and 5 × 20 = 100.',
          ],
          solution: 'GPA = (0.4 × 5,940) ÷ (5 × 20) = 2,376 ÷ 100 = 23.76 gallons per acre.',
          after: 'Check it with a catch test too. A worn nozzle can change the output, and the formula does not know.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does using the same pesticide group again and again create a resistant pest population?',
          look: ['survive', 'resistant', 'reproduce', 'mode of action'],
          model: 'In a big population a few pests survive by chance. Each spray kills the susceptible ones and the survivors reproduce, so resistant ones become most of the population. Rotating and mixing modes of action keeps that from happening.',
        },
      },
      { pause: PAUSE },
      { say: 'IPM comes down to this: know the pest, count it, use quiet tools first, and when you spray, follow the label every time.' },
    ],
    recap: [
      'The label is the law. Find the signal word, PPE, crops and rate, REI, PHI, group number and environmental cautions.',
      'The REI is the wait before people re-enter; the PHI is the wait before harvest. Restricted-use products need a certified applicator.',
      'Resistance is selection: survivors reproduce. Slow it by rotating and mixing modes of action, full rates and cultural controls.',
      'GPA = (GPM × 5,940) ÷ (MPH × nozzle spacing in inches).',
    ],
    words: [
      { term: 'signal word', means: 'CAUTION, WARNING or DANGER on a label: the product’s hazard level' },
      { term: 'REI', means: 'restricted-entry interval: time before people may re-enter a treated field' },
      { term: 'PHI', means: 'pre-harvest interval: the wait between the last spray and harvest' },
      { term: 'PPE', means: 'personal protective equipment, such as gloves, eyewear and coveralls' },
      { term: 'mode of action', means: 'how a pesticide kills; shown by a group number on the label' },
      { term: 'resistance', means: 'a heritable ability of a pest population to survive a chemical that once killed it' },
    ],
    homework: {
      deed: 'Read a real pesticide label and find eight things',
      how: "Find a label for a common garden or farm pesticide in a free label database. Locate and write down: signal word, active ingredient, EPA registration number, PPE, a rate, the REI, the PHI or days to harvest, and one environmental caution. Then say whether you would be allowed to use it on a crop you choose.",
      link: 'https://www.cdms.net',
    },
  },
];

export const EXAM = [
  {
    ask: 'A weed seedling has one seed leaf, a narrow blade and parallel veins. Which herbicide choice makes sense?',
    replies: ['One that controls grasses', 'One that controls broadleaves', 'None, since it is a sedge', 'Any one will do'],
    right: 0,
    why: 'One seed leaf and parallel veins identify a grass. Many herbicides are selective, so choose one labeled for grasses. A broadleaf product would miss it.',
  },
  {
    ask: 'A perennial weed such as Canada thistle is cut off at the ground and comes back in two weeks. Why?',
    replies: ['Its seeds had already sprouted', 'It regrows from living roots', 'It is actually an annual', 'The cut spread it by wind'],
    right: 1,
    why: 'A perennial stores energy in its roots, so killing the top does not kill the plant. It regrows from the roots. That is why perennials need repeated control.',
  },
  {
    ask: 'A field has ragged holes in leaves, small dark droppings on the leaves and no insects in sight. Which type of pest made it?',
    replies: ['A piercing-sucking insect', 'A viral disease', 'A chewing insect', 'A nutrient shortage'],
    right: 2,
    why: 'Ragged holes and frass are the signs of a chewing insect, usually a caterpillar or beetle. A sucking insect would leave stippling, curling or sticky honeydew.',
  },
  {
    ask: 'A susceptible crop and the pathogen are both present, but the weather stays dry and the disease never develops. Which idea explains it?',
    replies: ['The pathogen mutated', 'The pest threshold was low', 'The crop was resistant', 'The disease triangle was missing a favorable environment'],
    right: 3,
    why: 'Disease needs a host, a pathogen and a favorable environment together. Take one side away, in this case the weather, and the disease stays small.',
  },
  {
    ask: 'Counts at five stops in a soybean field average 150 aphids per plant. The action threshold is 250 and rising. What should the scout do?',
    replies: ['Spray at once', 'Skip scouting for two weeks', 'Rescout in three or four days', 'Replant the field'],
    right: 2,
    why: 'The count is under the threshold, so spraying now wastes money. But aphids are rising, so scout again in three or four days to catch the crossing.',
  },
  {
    ask: 'A spray costs $20 per acre, all in. Soybeans are worth $10 per bushel. About how many bushels per acre must it save to break even?',
    replies: ['0.5 bu', '2 bu', '20 bu', '200 bu'],
    right: 1,
    why: 'Break-even yield is the cost divided by the price: $20 ÷ $10 = 2 bu per acre. A spray that saves more than that pays for itself.',
  },
  {
    ask: 'Why is the action threshold set below the economic injury level?',
    replies: ['Treatments work only at low pest counts', 'The law requires it', 'Pests are harmless above the injury level', 'It leaves time to arrange and apply control before losses start'],
    right: 3,
    why: 'Spraying takes days, and pests keep growing. If you waited for the injury level, damage would already be costing money by the time the treatment worked.',
  },
  {
    ask: 'Which is a biological control?',
    replies: ['Protecting lady beetles and parasitic wasps', 'Narrowing the soybean rows', 'Rotating corn with soybeans', 'Applying a herbicide in spring'],
    right: 0,
    why: 'Biological control uses living natural enemies, such as predators and parasitoids. Rotation and row spacing are cultural, and herbicides are chemical.',
  },
  {
    ask: 'On a pesticide label, the REI is 24 hours and the PHI is 30 days. You spray at noon on Tuesday. When can a worker re-enter without PPE?',
    replies: ['Thirty days later', 'Noon Thursday', 'Noon Wednesday', 'As soon as the spray has dried'],
    right: 2,
    why: 'The REI is the wait before people may re-enter, so 24 hours: noon Wednesday. The 30-day PHI governs how long you wait before harvest.',
  },
  {
    ask: 'Which plan best slows herbicide resistance in a waterhemp field?',
    replies: ['Rotating and mixing modes of action, with cultural controls', 'Using the same effective product every year at half rate', 'Spraying only once the weeds are very large', 'Switching brands within the same group'],
    right: 0,
    why: 'Different modes of action, full labeled rates and cultural controls together leave few survivors. Half rates and same-group brand swaps keep selecting for resistance.',
  },
];
